"""Read a video's final-script.md and write one WAV per segment with Kokoro.

Usage: uv run --project voice python voice/generate_speech.py videos/001-sqs-vs-sns
Writes <video>/audio/01.wav, 02.wav, ... and prints each file's length.
Only the **Say:** lines are spoken. See videos/README.md for the script format.
"""

import argparse
import re
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

SAMPLE_RATE = 24000  # Kokoro's native rate
TAIL_SILENCE_SECONDS = 0.35  # breathing room before the next scene starts
SEGMENT = re.compile(r"^## (\d+) (\S+)\s*$", re.MULTILINE)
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
        segments.append((int(heading.group(1)), say[0].strip()))
    numbers = [number for number, _ in segments]
    if numbers != list(range(1, len(numbers) + 1)):
        sys.exit(f"error: segments must be numbered 1..N in order, got {numbers}")
    return segments


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("video_dir", type=Path, help="the video's folder, containing final-script.md")
    parser.add_argument("--voice", default="af_heart", help="Kokoro voice ID (default: af_heart)")
    parser.add_argument("--lang", default="a", help="Kokoro language code (default: a, American English)")
    args = parser.parse_args()

    script_path = args.video_dir / "final-script.md"
    if not script_path.exists():
        sys.exit(f"error: {script_path} not found")
    segments = parse_segments(script_path.read_text(encoding="utf-8"))

    from kokoro import KPipeline  # slow import; only after the script parses

    pipeline = KPipeline(lang_code=args.lang, repo_id="hexgrad/Kokoro-82M", device="cpu")

    audio_dir = args.video_dir / "audio"
    audio_dir.mkdir(exist_ok=True)
    for stale in audio_dir.glob("*.wav"):
        stale.unlink()

    tail = np.zeros(int(SAMPLE_RATE * TAIL_SILENCE_SECONDS), dtype=np.float32)
    total = 0.0
    for number, text in segments:
        chunks = [np.asarray(audio, dtype=np.float32) for _, _, audio in pipeline(text, voice=args.voice)]
        if not chunks:
            sys.exit(f"error: Kokoro produced no audio for segment {number}")
        audio = np.concatenate([*chunks, tail])
        path = audio_dir / f"{number:02d}.wav"
        sf.write(path, audio, SAMPLE_RATE, subtype="PCM_16")
        seconds = len(audio) / SAMPLE_RATE
        total += seconds
        words = len(text.split())
        print(f"{path.name}  {seconds:6.2f}s  {words:3d} words")
    print(f"total     {total:6.2f}s  {len(segments)} segments")


if __name__ == "__main__":
    main()
