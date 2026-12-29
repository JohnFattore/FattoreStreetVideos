"""Read a video's final-script.md and write one WAV per segment with Kokoro.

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

SAMPLE_RATE = 24000  # Kokoro's native rate
TAIL_SILENCE_SECONDS = 0.35  # breathing room before the next scene starts
SEGMENT = re.compile(r"^## (\d+) (\S+)\s*$", re.MULTILINE)
PAUSE = re.compile(r"\[pause (\d+(?:\.\d+)?)\]")  # "[pause 0.4]": seconds of added silence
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
        if re.search(r"[\[\]]", PAUSE.sub("", say[0])):
            sys.exit(f"error: segment {heading.group(1)} has a bad marker in its **Say:** line. Pauses look like [pause 0.4]")
        segments.append((int(heading.group(1)), say[0].strip()))
    numbers = [number for number, _ in segments]
    if numbers != list(range(1, len(numbers) + 1)):
        sys.exit(f"error: segments must be numbered 1..N in order, got {numbers}")
    return segments


def spoken_words(tokens, offset: float) -> list[dict]:
    """Turn Kokoro's tokens into caption words: {text, start, end} in seconds.

    Tokens split punctuation and hyphens off, so they're joined until the next space. Acronyms are
    spelled out for the voice ("S Q S"), so runs of single capitals are joined back into "SQS".
    """
    words: list[dict] = []
    fresh = True
    for token in tokens:
        if fresh:
            words.append({"text": "", "start": None, "end": None})
        word = words[-1]
        word["text"] += token.text
        if token.start_ts is not None and token.end_ts is not None:
            if word["start"] is None:
                word["start"] = token.start_ts + offset
            word["end"] = token.end_ts + offset
        fresh = bool(token.whitespace)

    merged: list[dict] = []
    in_acronym = False
    for word in words:
        letter = re.match(r"^[A-Z](?![A-Za-z])", word["text"]) is not None
        if letter and in_acronym:
            merged[-1]["text"] += word["text"]
            merged[-1]["end"] = word["end"] if word["end"] is not None else merged[-1]["end"]
        else:
            merged.append(dict(word))
        in_acronym = letter and len(word["text"]) == 1

    for index, word in enumerate(merged):
        if word["start"] is None or word["end"] is None:
            sys.exit(f"error: Kokoro gave no timing for {word['text']!r} (word {index + 1})")
        word["start"], word["end"] = round(word["start"], 3), round(word["end"], 3)
    return merged


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("video_dir", type=Path, help="the video's folder, containing final-script.md")
    parser.add_argument("--voice", default="am_eric", help="Kokoro voice ID (default: am_eric)")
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
    for stale in [*audio_dir.glob("*.wav"), *audio_dir.glob("*.words.json")]:
        stale.unlink()

    tail = np.zeros(int(SAMPLE_RATE * TAIL_SILENCE_SECONDS), dtype=np.float32)
    total = 0.0
    for number, text in segments:
        chunks, spoken = [], []
        # Splitting on a pattern with one group alternates text, pause, text, pause, ..., text.
        for index, part in enumerate(PAUSE.split(text)):
            if index % 2:
                chunks.append(np.zeros(round(SAMPLE_RATE * float(part)), dtype=np.float32))
            elif part.strip():
                for result in pipeline(part.strip(), voice=args.voice):
                    offset = sum(len(chunk) for chunk in chunks) / SAMPLE_RATE
                    spoken += spoken_words(result.tokens, offset)
                    chunks.append(np.asarray(result.audio, dtype=np.float32))
        if not spoken:
            sys.exit(f"error: Kokoro produced no audio for segment {number}")
        audio = np.concatenate([*chunks, tail])
        path = audio_dir / f"{number:02d}.wav"
        sf.write(path, audio, SAMPLE_RATE, subtype="PCM_16")
        (audio_dir / f"{number:02d}.words.json").write_text(json.dumps(spoken, indent=1) + "\n", encoding="utf-8")
        seconds = len(audio) / SAMPLE_RATE
        total += seconds
        words = len(PAUSE.sub("", text).split())
        print(f"{path.name}  {seconds:6.2f}s  {words:3d} words")
    print(f"total     {total:6.2f}s  {len(segments)} segments")


if __name__ == "__main__":
    main()
