"""Check a script for wording the voice reads awkwardly, before spending minutes recording it.

Usage: python3 voice/check_script.py videos/001-sqs-vs-sns
Checks final-script.md, or the script file given. Errors must be reworded, and the voice tool refuses
to record until they are. Warnings are risks to reword if a natural alternative exists.
"""

import argparse
import re
import sys
from pathlib import Path

from script_text import PAUSE, TAKE, parse_segments, written

SENTENCE_END = re.compile(r"(?<=[.?!])\s+")
OR_QUESTION = re.compile(r"\bor\b.*\?$", re.IGNORECASE)
# "the primary's zone": the 's runs into the next word and goes missing. Contractions ("it's so") are fine.
LOST_POSSESSIVE = re.compile(r"\b(?!(?:it|that|there|here|what|who|he|she|let)'s)\w+'s [sz]\w*", re.IGNORECASE)
ENDS_ON_AZ = re.compile(r"\bAZs?[.?!]$")  # the voice left a gap between the A and the Z here


def sentences(say: str) -> list[tuple[str, bool]]:
    """Return each sentence as the voice is given it, and whether a [pause] comes right before it."""
    found = []
    for index, part in enumerate(PAUSE.split(say)[::2]):  # the odd items are the pause lengths
        text = written(TAKE.sub("", part.strip()))
        for position, sentence in enumerate(filter(None, SENTENCE_END.split(text))):
            found.append((sentence, index > 0 and position == 0))
    return found


def check(segments: list[tuple[int, str]]) -> tuple[list[str], list[str]]:
    """Return (errors, warnings) for the script's spoken lines."""
    errors, warnings = [], []
    for number, say in segments:
        spoken = sentences(say)
        for (before, _), (after, paused) in zip(spoken, spoken[1:]):
            if OR_QUESTION.search(before) and after.endswith("?"):
                errors.append(f"segment {number}: {before!r} then {after!r} is two questions in a row. Make the first a statement")
            last, first = re.findall(r"[\w']+", before)[-1:], re.findall(r"[\w']+", after)[:1]
            # After a question the voice marks the break by itself: "RDS, or Aurora? Aurora is..." sounds fine.
            if last and first and last[0].lower() == first[0].lower() and not before.endswith("?"):
                problem = f"segment {number}: {last[0]!r} ends one sentence and starts the next: {before!r} {after!r}"
                is_name = last[0] != last[0].lower()  # a long, stressed word, so the repeat stands out
                (errors if is_name and not paused else warnings).append(problem)
        for sentence, _ in spoken:
            for match in LOST_POSSESSIVE.finditer(sentence):
                warnings.append(f"segment {number}: the 's in {match.group()!r} may not be heard")
            if ENDS_ON_AZ.search(sentence):
                warnings.append(f"segment {number}: {sentence!r} ends on 'AZ', which can come out with a gap inside it")
    return errors, warnings


def report(errors: list[str], warnings: list[str]) -> None:
    for kind, problems in (("error", errors), ("warning", warnings)):
        for problem in problems:
            print(f"{kind}: {problem}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("script", type=Path, help="the video's folder, or a script file")
    path = parser.parse_args().script
    if path.is_dir():
        path = path / "final-script.md"
    if not path.exists():
        sys.exit(f"error: {path} not found")
    errors, warnings = check(parse_segments(path.read_text(encoding="utf-8")))
    report(errors, warnings)
    if errors:
        sys.exit(1)
    print(f"ok: {path} has no wording that must change")


if __name__ == "__main__":
    main()
