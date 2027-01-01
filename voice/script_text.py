"""Read the spoken lines out of a script.md or final-script.md."""

import re
import sys

SEGMENT = re.compile(r"^## (\d+) (\S+)\s*$", re.MULTILINE)
PAUSE = re.compile(r"\[pause (\d+(?:\.\d+)?)\]")  # "[pause 0.4]": seconds of added silence
TAKE = re.compile(r"^\[take ([1-9]\d*)\]\s*")  # "[take 6]" before a line: which reading of it to start from
SPELLED = re.compile(r"\b[A-Z](?: [A-Z])* [A-Z]s?\b")  # "S Q S", or the plural "V P Cs"
SPOKEN_NAMES = {  # names the script spells for the ear
    "EC two": "EC2", "S three": "S3", "Dynamo DB": "DynamoDB", "Private Link": "PrivateLink",
    "My SQL": "MySQL", "Maria DB": "MariaDB", "DB two": "Db2",
}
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
