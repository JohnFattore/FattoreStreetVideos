"""Read a video's final-script.md and write one WAV per segment with Qwen3-TTS.

Usage: uv run --project voice python voice/generate_speech.py videos/001-sqs-vs-sns
Writes <video>/audio/01.wav, 02.wav, ... and prints each file's length. Beside each WAV it writes
01.words.json: when each word is spoken, for captions and visual cues.
Only the **Say:** lines are spoken. See videos/README.md for the script format.
"""

import argparse
import json
import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

VOICE_MODEL = "mlx-community/Qwen3-TTS-12Hz-1.7B-CustomVoice-8bit"
ALIGNER_MODEL = "mlx-community/Qwen3-ForcedAligner-0.6B-8bit"
CHECKER_MODEL = "mlx-community/whisper-large-v3-turbo-asr-fp16"
STYLE = "Speak in a calm, even, matter-of-fact tone at a steady pace, like a clear technical narrator."
TEMPERATURE = 0.6  # below the model's 0.9, so readings vary less from line to line
SAMPLE_RATE = 24000  # Qwen3-TTS's native rate
LISTENER_RATE = 16000  # what the aligner and the checker expect
SCENE_GAP_SECONDS = 0.45  # silence at the end of each WAV, before the next scene starts
MAX_GAP_SECONDS = 0.35  # longest silence the voice may leave inside a line; [pause] markers are separate
SPEED = 1.5  # how much faster than the voice's own pace; scripted pauses and scene gaps keep their length
LEVEL_DB = -20.0  # loudness every stretch of speech is brought to (RMS, relative to full scale)
LEVEL_SECONDS = 0.5  # how far around each moment loudness is averaged: shorter flattens emphasis, longer lets drift through
MAX_BOOST_DB = 12.0  # most a quiet stretch is raised, so breaths and noise aren't blown up
PEAK = 0.89  # about -1 dB: the loudest a sample may be
MAX_TAKES = 4  # readings of a line before giving up on a match
MAX_TOKENS = 4096  # longest reading, over five minutes; the voice makes about 12 tokens a second
EDGE_SECONDS = 0.04  # kept on each side of trimmed speech, so soft consonants aren't clipped
SEGMENT = re.compile(r"^## (\d+) (\S+)\s*$", re.MULTILINE)
PAUSE = re.compile(r"\[pause (\d+(?:\.\d+)?)\]")  # "[pause 0.4]": seconds of added silence
TAKE = re.compile(r"^\[take ([1-9]\d*)\]\s*")  # "[take 6]" before a line: which reading of it to start from
SPELLED = re.compile(r"\b[A-Z](?: [A-Z])* [A-Z]s?\b")  # "S Q S", or the plural "V P Cs"
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split()
# Whisper writes "30" for "thirty". Spacing is dropped when comparing, so 21 is "twentyone".
DIGITS = {str(n): ONES[n] if n < 20 else TENS[n // 10 - 2] + (ONES[n % 10] if n % 10 else "") for n in range(100)}
SPOKEN_NAMES = {  # names the script spells for the ear
    "EC two": "EC2", "S three": "S3", "Dynamo DB": "DynamoDB", "Private Link": "PrivateLink",
    "My SQL": "MySQL", "Maria DB": "MariaDB", "DB two": "Db2",
}
SOUNDS_LIKE = {"rights": "writes"}  # Whisper's spelling of words that sound exactly like the script's
CAPTIONED = {"cider": "CIDR"}  # words respelled so the voice says them right; captions show the real spelling
ADDRESS = re.compile(r"\b\d{1,3}(?:\.\d{1,3}){3}\b")  # "10.0.0.0"
SAY = re.compile(r"^\*\*Say:\*\*\s*(.+)$", re.MULTILINE)


def parse_segments(script: str) -> list[tuple[int, str]]:
    """Return (number, spoken text) for each segment, in order."""
    headings = list(SEGMENT.finditer(script))
    if not headings:
        sys.exit("error: no '## N scene-type' segments found")
    segments = []
    for index, heading in enumerate(headings):
        end = headings[index + 1].start() if index + 1 < len(headings) else len(script)
        body = script[heading.end():end]
        say = SAY.findall(body)
        if len(say) != 1:
            sys.exit(f"error: segment {heading.group(1)} needs exactly one **Say:** line, found {len(say)}")
        lines = [TAKE.sub("", part.strip()) for part in PAUSE.split(say[0])]
        if any(re.search(r"[\[\]]", line) for line in lines):
            sys.exit(f"error: segment {heading.group(1)} has a bad marker in its **Say:** line. Use [pause 0.4], or [take 2] at the start of a line")
        segments.append((int(heading.group(1)), say[0].strip()))
    numbers = [number for number, _ in segments]
    if numbers != list(range(1, len(numbers) + 1)):
        sys.exit(f"error: segments must be numbered 1..N in order, got {numbers}")
    return segments


def written(text: str) -> str:
    """Turn the script's spelled-out names back into written ones: "E C S" to "ECS", "E C two" to "EC2".

    Qwen reads the written form correctly, and captions show it.
    """
    text = SPELLED.sub(lambda match: match.group().replace(" ", ""), text)
    for spoken, name in SPOKEN_NAMES.items():
        text = re.sub(rf"\b{spoken}\b", name, text)
    return text


def comparable(text: str) -> str:
    """Reduce text to its bare letters, so only a real difference in what was said counts.

    Spacing is dropped because nobody can hear it: Whisper writes "onto" for "on to".
    It also writes "10.0.0.0/16" for "ten dot zero dot zero dot zero, slash sixteen", and "CIDR" for "cider".
    """
    text = ADDRESS.sub(lambda match: match.group().replace(".", " dot "), text.lower())
    text = re.sub(r"/(?=\d)", " slash ", text)
    for respelled, name in CAPTIONED.items():
        text = re.sub(rf"\b{name.lower()}\b", respelled, text)
    words = re.sub(r"[^a-z0-9 ]", "", re.sub(r"[-\u2013\u2014]", " ", text)).split()
    return "".join(DIGITS.get(word, SOUNDS_LIKE.get(word, word)) for word in words)


def resample(audio: np.ndarray) -> np.ndarray:
    times = np.arange(len(audio) * LISTENER_RATE // SAMPLE_RATE) / LISTENER_RATE
    return np.interp(times, np.arange(len(audio)) / SAMPLE_RATE, audio).astype(np.float32)


def trim(audio: np.ndarray) -> np.ndarray:
    """Cut the silence the model leaves before and after speech, and shorten long gaps inside it."""
    frame = SAMPLE_RATE // 100
    frames = audio[: len(audio) // frame * frame].reshape(-1, frame)
    loudness = np.sqrt((frames**2).mean(axis=1))
    loud = np.flatnonzero(loudness > loudness.max() * 0.02)
    if len(loud) == 0:
        sys.exit("error: the voice produced only silence")
    edge = int(SAMPLE_RATE * EDGE_SECONDS)
    keep = np.ones(len(audio), dtype=bool)
    keep[: max(0, loud[0] * frame - edge)] = False
    keep[(loud[-1] + 1) * frame + edge :] = False
    half = int(SAMPLE_RATE * MAX_GAP_SECONDS / 2)
    voiced = np.flatnonzero(loudness > loudness.max() * 0.05)  # higher than above, so a breath counts as a gap
    for before, after in zip(voiced, voiced[1:]):
        start, end = (before + 1) * frame + half, after * frame - half
        if end > start:
            keep[start:end] = False  # from the middle, so the word on each side fades naturally
    return audio[keep]


def speed_up(audio: np.ndarray, rate: float) -> np.ndarray:
    """Play speech faster at the same pitch, by overlapping short slices that line up (WSOLA)."""
    size, reach = SAMPLE_RATE * 3 // 100, SAMPLE_RATE // 100  # 30 ms slices, moved up to 10 ms to line up
    hop = size // 2
    window = 0.5 - 0.5 * np.cos(2 * np.pi * np.arange(size) / size)
    count = int(len(audio) / rate) // hop
    source = np.pad(audio, (reach, 2 * size + 2 * reach))
    result, weight = np.zeros((count + 1) * hop), np.zeros((count + 1) * hop)
    start = reach
    for index in range(count):
        if index:
            follows = source[start + hop : start + hop + size]  # what would come next at normal speed
            first = int(index * hop * rate)
            nearby = source[first : first + size + 2 * reach]
            energy = np.convolve(nearby**2, np.ones(size), "valid")
            start = first + int(np.argmax(np.correlate(nearby, follows, "valid") / np.sqrt(energy + 1e-8)))
        result[index * hop : index * hop + size] += source[start : start + size] * window
        weight[index * hop : index * hop + size] += window
    return (result / np.maximum(weight, 0.1)).astype(np.float32)


def level(audio: np.ndarray) -> np.ndarray:
    """Bring speech to one loudness, so the voice never drops toward a whisper or jumps between lines."""
    frame = SAMPLE_RATE // 100
    frames = np.pad(audio, (0, -len(audio) % frame)).reshape(-1, frame)
    power = (frames**2).mean(axis=1)
    speech = (power > power.max() * 0.05**2).astype(float)  # silence mustn't count as quiet speech
    reach = np.arange(-300, 301) / 100
    nearby = np.exp(-0.5 * (reach / LEVEL_SECONDS) ** 2)
    spread = lambda values: np.convolve(np.pad(values, 300), nearby, "valid")
    loudness = 10 * np.log10(spread(power * speech) / np.maximum(spread(speech), 1e-6) + 1e-10)
    gain = 10 ** (np.minimum(LEVEL_DB - loudness, MAX_BOOST_DB) / 20)
    centers = (np.arange(len(gain)) + 0.5) * frame
    result = audio * np.interp(np.arange(len(audio)), centers, gain)
    # Turn down only the moments around a peak that would clip, easing in and out.
    peaks = np.abs(np.pad(result, (0, -len(result) % frame)).reshape(-1, frame)).max(axis=1)
    limit = np.minimum(1, PEAK / np.maximum(peaks, 1e-6))
    lowest = np.lib.stride_tricks.sliding_window_view(np.pad(limit, 4, constant_values=1), 9).min(axis=1)
    eased = np.convolve(np.pad(lowest, 3, mode="edge"), np.ones(7) / 7, "valid")
    return (result * np.interp(np.arange(len(result)), centers, eased)).astype(np.float32)


def cut(audio: np.ndarray, lines: list[str], words: list[dict]) -> list[np.ndarray]:
    """Split one reading of the whole script into its lines, at the quietest moment between each pair."""
    frame = SAMPLE_RATE // 100
    power = (audio[: len(audio) // frame * frame].reshape(-1, frame) ** 2).mean(axis=1)
    power = np.convolve(np.pad(power, 2, mode="edge"), np.ones(5) / 5, "valid")  # a lone quiet frame isn't a gap
    cuts, count = [0], 0
    for line in lines[:-1]:
        count += len(line.split())
        first = max(0, int(words[count - 1]["end"] * 100) - 10)
        last = max(first + 1, int(words[count]["start"] * 100) + 10)
        cuts.append((first + int(np.argmin(power[first:last]))) * frame)
    return [audio[start:end] for start, end in zip(cuts, [*cuts[1:], len(audio)])]


def captioned(word: str) -> str:
    """The spelling a caption shows for a spoken word: "cider" becomes "CIDR"."""
    return re.sub(r"\w+", lambda match: CAPTIONED.get(match.group(), match.group()), word)


def align(aligner, audio: np.ndarray, text: str, offset: float) -> list[dict]:
    """Find when each word is spoken: {text, start, end} in seconds, with the script's punctuation."""
    length = len(audio) / SAMPLE_RATE
    found = list(aligner.generate(audio=resample(audio), text=text, language="English"))
    words = text.split()
    plain = [re.sub(r"[^\w']", "", word) for word in words]
    if plain != [item.text for item in found]:
        sys.exit(f"error: the aligner split {text!r} into different words: {[item.text for item in found]}")
    return [
        {
            "text": captioned(word),
            "start": round(min(item.start_time, length) + offset, 3),
            "end": round(min(item.end_time, length) + offset, 3),
        }
        for word, item in zip(words, found)
    ]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("video_dir", type=Path, help="the video's folder, containing final-script.md")
    parser.add_argument("--voice", default="ryan", help="Qwen3-TTS voice (default: ryan)")
    args = parser.parse_args()

    script_path = args.video_dir / "final-script.md"
    if not script_path.exists():
        sys.exit(f"error: {script_path} not found")
    segments = parse_segments(script_path.read_text(encoding="utf-8"))

    import mlx.core as mx  # slow imports; only after the script parses
    from mlx_audio.stt.utils import load_model as load_listener
    from mlx_audio.tts.utils import load_model as load_voice

    # Each segment is a list of pieces: seconds of silence, or a line to say.
    # Splitting on a pattern with one group alternates text, pause, text, pause, ..., text.
    planned = [
        (number, [float(part) if index % 2 else written(part.strip()) for index, part in enumerate(PAUSE.split(text)) if part.strip()])
        for number, text in segments
    ]
    first_take = {}
    for number, pieces in planned:
        for index, piece in enumerate(pieces):
            if isinstance(piece, str) and (marker := TAKE.match(piece)):
                first_take[number, index] = int(marker.group(1)) - 1
                pieces[index] = piece[marker.end() :]
    lines = {(number, index): piece for number, pieces in planned for index, piece in enumerate(pieces) if isinstance(piece, str)}
    silent = {number for number, _ in planned} - {number for number, _ in lines}
    if silent:
        sys.exit(f"error: segments with nothing to say: {sorted(silent)}")

    # Every reading is of the whole script, because the voice changes its delivery each time it starts.
    # It sometimes adds or drops words, so each line is heard back, and taken from a later reading until it matches.
    # The models take turns, because together they don't fit in 8 GB.
    spoken: dict = {}
    tries = dict.fromkeys(lines, 0)
    while waiting := [key for key in lines if key not in spoken]:
        if max(tries.values()) == MAX_TAKES:
            sys.exit(f"error: {len(waiting)} line(s) not matched to the script in {MAX_TAKES} takes. No audio was replaced.")
        reading = min(first_take.get(key, 0) + tries[key] for key in waiting)
        voice = load_voice(VOICE_MODEL)
        mx.random.seed(reading * 10000 + 1)  # the same script gives the same reading
        script = " ".join(lines.values())
        results = voice.generate(text=script, voice=args.voice, lang_code="English", instruct=STYLE, temperature=TEMPERATURE, max_tokens=MAX_TOKENS)
        audio = np.concatenate([np.asarray(result.audio, dtype=np.float32).reshape(-1) for result in results])
        del voice
        mx.clear_cache()
        aligner = load_listener(ALIGNER_MODEL)
        clips = dict(zip(lines, cut(audio, list(lines.values()), align(aligner, audio, script, 0.0))))
        del aligner
        mx.clear_cache()
        checker = load_listener(CHECKER_MODEL)
        for key in waiting:
            if first_take.get(key, 0) + tries[key] != reading:
                continue  # the script asked for a later reading of this line
            tries[key] += 1
            clip = level(speed_up(trim(clips[key]), SPEED))
            heard = checker.generate(resample(clip), language="en").text.strip()
            if comparable(heard) == comparable(lines[key]):
                spoken[key] = clip
            else:
                print(f"take {reading + 1}, segment {key[0]}: expected {lines[key]!r}, heard {heard!r}")
        del checker
        mx.clear_cache()

    recorded = [
        (number, [(piece, spoken[number, index]) if isinstance(piece, str) else piece for index, piece in enumerate(pieces)])
        for number, pieces in planned
    ]
    aligner = load_listener(ALIGNER_MODEL)

    finished = []
    for number, pieces in recorded:
        chunks, words = [], []
        for piece in [*pieces, SCENE_GAP_SECONDS]:
            if isinstance(piece, float):
                chunks.append(np.zeros(round(SAMPLE_RATE * piece), dtype=np.float32))
            else:
                line, audio = piece
                words += align(aligner, audio, line, sum(len(chunk) for chunk in chunks) / SAMPLE_RATE)
                chunks.append(audio)
        finished.append((number, np.concatenate(chunks), words))

    # Old audio is replaced only once all the new audio exists.
    audio_dir = args.video_dir / "audio"
    audio_dir.mkdir(exist_ok=True)
    for stale in [*audio_dir.glob("*.wav"), *audio_dir.glob("*.words.json")]:
        stale.unlink()
    total = 0.0
    for number, audio, words in finished:
        path = audio_dir / f"{number:02d}.wav"
        sf.write(path, audio, SAMPLE_RATE, subtype="PCM_16")
        (audio_dir / f"{number:02d}.words.json").write_text(json.dumps(words, indent=1) + "\n", encoding="utf-8")
        seconds = len(audio) / SAMPLE_RATE
        total += seconds
        print(f"{path.name}  {seconds:6.2f}s  {len(words):3d} words")
    print(f"total     {total:6.2f}s  {len(finished)} segments")


if __name__ == "__main__":
    main()
