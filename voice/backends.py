"""The voice step's three models, on whichever runtime this machine has.

- An Apple Silicon Mac runs them on MLX, in 8-bit copies small enough for 8 GB of memory.
- Linux runs the original models on PyTorch: in half precision on an NVIDIA card (the author's PC has a
  6 GB GTX 980 Ti), or in full precision on the CPU when there's no card.

Only loading and running the models lives here. Everything else the voice step does is in
generate_speech.py and is the same on both. One model is loaded at a time, and freed before the next,
because together they don't fit on either machine.

A seed gives the same reading every time on the same runtime, but a different one on the other, so a
[take N] chosen on the Mac means nothing on Linux, and the other way round.
"""

import contextlib
import gc
import io
import logging
import os
import sys
from collections.abc import Callable, Iterator
from typing import NamedTuple

import numpy as np

SAMPLE_RATE = 24000  # Qwen3-TTS's native rate
LISTENER_RATE = 16000  # what the aligner and the checker expect


class Word(NamedTuple):
    text: str  # as the aligner splits it: punctuation dropped
    start: float  # seconds
    end: float


Speak = Callable[[str, int], np.ndarray]  # (text, seed) -> audio at SAMPLE_RATE
Align = Callable[[np.ndarray, str], list[Word]]  # (audio at LISTENER_RATE, its text) -> when each word is said
Listen = Callable[[np.ndarray], str]  # audio at LISTENER_RATE -> what Whisper heard


class MLX:
    """Apple Silicon. Calls mlx-audio exactly as the voice step did before Linux support, so the Mac's readings
    and the [take N] markers chosen on it stay the same."""

    name = "MLX"
    VOICE_MODEL = "mlx-community/Qwen3-TTS-12Hz-1.7B-CustomVoice-8bit"
    ALIGNER_MODEL = "mlx-community/Qwen3-ForcedAligner-0.6B-8bit"
    CHECKER_MODEL = "mlx-community/whisper-large-v3-turbo-asr-fp16"

    def __init__(self) -> None:
        import mlx.core as mx
        from mlx_audio.stt.utils import load_model as load_listener
        from mlx_audio.tts.utils import load_model as load_voice

        self.mx, self.load_listener, self.load_voice = mx, load_listener, load_voice

    @contextlib.contextmanager
    def _loaded(self, load: Callable, name: str) -> Iterator[list]:
        held = [load(name)]  # in a list, so the model is freed on exit even if the caller keeps the function
        try:
            yield held
        finally:
            held.clear()
            gc.collect()
            self.mx.clear_cache()

    @contextlib.contextmanager
    def voice(self, speaker: str, style: str, temperature: float, max_tokens: int) -> Iterator[Speak]:
        with self._loaded(self.load_voice, self.VOICE_MODEL) as held:

            def speak(text: str, seed: int) -> np.ndarray:
                self.mx.random.seed(seed)
                results = held[0].generate(
                    text=text, voice=speaker, lang_code="English", instruct=style, temperature=temperature, max_tokens=max_tokens
                )
                return np.concatenate([np.asarray(result.audio, dtype=np.float32).reshape(-1) for result in results])

            yield speak

    @contextlib.contextmanager
    def aligner(self) -> Iterator[Align]:
        with self._loaded(self.load_listener, self.ALIGNER_MODEL) as held:

            def align(audio: np.ndarray, text: str) -> list[Word]:
                found = held[0].generate(audio=audio, text=text, language="English")
                return [Word(item.text, item.start_time, item.end_time) for item in found]

            yield align

    @contextlib.contextmanager
    def listener(self) -> Iterator[Listen]:
        with self._loaded(self.load_listener, self.CHECKER_MODEL) as held:
            yield lambda audio: held[0].generate(audio, language="en").text


class Torch:
    """Linux, on an NVIDIA card if there is one. The same models as the Mac's, at their original precision."""

    VOICE_MODEL = "Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice"
    ALIGNER_MODEL = "Qwen/Qwen3-ForcedAligner-0.6B"
    CHECKER_MODEL = "openai/whisper-large-v3-turbo"
    WHISPER_SECONDS = 30  # Whisper hears 30 seconds at a time; longer audio needs its long-form mode

    def __init__(self) -> None:
        # On import, the packages announce extras this step doesn't use (SoX, flash-attn), some of it from a
        # shell command, so only silencing the process's own output hides it. An import error still raises.
        logging.getLogger("sox").addFilter(lambda record: False)
        with _silenced():
            import torch
            import transformers
            from qwen_asr import Qwen3ForcedAligner
            from qwen_tts import Qwen3TTSModel
        transformers.logging.set_verbosity_error()
        for package in ("qwen_tts", "qwen_asr"):  # their loggers aren't under transformers', so it doesn't quiet them
            logging.getLogger(package).setLevel(logging.WARNING)

        self.torch, self.transformers = torch, transformers
        self.Qwen3TTSModel, self.Qwen3ForcedAligner = Qwen3TTSModel, Qwen3ForcedAligner
        if torch.cuda.is_available():
            # Half precision fits the PC's 6 GB card. The card predates bfloat16, the models' own precision.
            self.device, self.dtype = "cuda:0", torch.float16
            self.name = f"PyTorch, {torch.cuda.get_device_name(0)}"
            # Without this a seed gives the same reading with tiny differences; with it, the same bytes.
            torch.backends.cudnn.deterministic = True
            torch.backends.cudnn.benchmark = False
        else:
            self.device, self.dtype = "cpu", torch.float32
            self.name = "PyTorch, CPU (slow)"

    @contextlib.contextmanager
    def _loaded(self, load: Callable) -> Iterator[list]:
        held = [load()]
        try:
            with self.torch.inference_mode():
                yield held
        finally:
            held.clear()
            gc.collect()
            if self.device != "cpu":
                self.torch.cuda.empty_cache()

    @contextlib.contextmanager
    def voice(self, speaker: str, style: str, temperature: float, max_tokens: int) -> Iterator[Speak]:
        load = lambda: self.Qwen3TTSModel.from_pretrained(self.VOICE_MODEL, dtype=self.dtype, device_map=self.device)
        with self._loaded(load) as held:

            def speak(text: str, seed: int) -> np.ndarray:
                self.torch.manual_seed(seed)
                # MLX samples the second stage (the code predictor) with the same temperature; qwen-tts keeps it separate.
                wavs, rate = held[0].generate_custom_voice(
                    text=text,
                    speaker=speaker,
                    language="English",
                    instruct=style,
                    temperature=temperature,
                    subtalker_temperature=temperature,
                    max_new_tokens=max_tokens,
                )
                if rate != SAMPLE_RATE:
                    sys.exit(f"error: the voice made {rate} Hz audio, expected {SAMPLE_RATE}")
                return np.concatenate([np.asarray(wav, dtype=np.float32).reshape(-1) for wav in wavs])

            yield speak

    @contextlib.contextmanager
    def aligner(self) -> Iterator[Align]:
        load = lambda: self.Qwen3ForcedAligner.from_pretrained(self.ALIGNER_MODEL, dtype=self.dtype, device_map=self.device)
        with self._loaded(load) as held:

            def align(audio: np.ndarray, text: str) -> list[Word]:
                (found,) = held[0].align(audio=(audio, LISTENER_RATE), text=text, language="English")
                return [Word(item.text, item.start_time, item.end_time) for item in found]

            yield align

    @contextlib.contextmanager
    def listener(self) -> Iterator[Listen]:
        load = lambda: self.transformers.pipeline(
            "automatic-speech-recognition", model=self.CHECKER_MODEL, dtype=self.dtype, device=self.device
        )
        with self._loaded(load) as held:

            def listen(audio: np.ndarray) -> str:
                long_form = len(audio) > self.WHISPER_SECONDS * LISTENER_RATE
                heard = held[0](
                    {"raw": audio, "sampling_rate": LISTENER_RATE},
                    return_timestamps=long_form,
                    generate_kwargs={"language": "en", "task": "transcribe"},
                )
                return heard["text"]

            yield listen


@contextlib.contextmanager
def _silenced() -> Iterator[None]:
    """Send everything the process prints, including from commands it runs, nowhere."""
    sys.stdout.flush()
    sys.stderr.flush()
    saved = [os.dup(1), os.dup(2)]
    with open(os.devnull, "w") as nowhere:
        os.dup2(nowhere.fileno(), 1)
        os.dup2(nowhere.fileno(), 2)
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                yield
        finally:
            sys.stdout.flush()
            os.dup2(saved[0], 1)
            os.dup2(saved[1], 2)
            for descriptor in saved:
                os.close(descriptor)


def load() -> MLX | Torch:
    """The runtime for this machine: MLX on a Mac, PyTorch on Linux."""
    if sys.platform == "darwin":
        return MLX()
    if sys.platform == "linux":
        return Torch()
    sys.exit(f"error: the voice runs on an Apple Silicon Mac or on Linux, not {sys.platform}")
