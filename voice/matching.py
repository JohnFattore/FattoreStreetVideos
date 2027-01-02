"""Decide whether what Whisper heard is what the script says."""

import re

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "twenty thirty forty fifty sixty seventy eighty ninety".split()
SOUNDS_LIKE = {"rights": "writes", "queue": "q", "queues": "qs", "sin": "syn"}  # Whisper's spelling of words that sound exactly like the script's
CAPTIONED = {"cider": "CIDR"}  # words respelled so the voice says them right; captions show the real spelling
ADDRESS = re.compile(r"\b\d{1,3}(?:\.\d{1,3}){3}\b")  # "10.0.0.0"
THOUSANDS = re.compile(r"\$(\d{1,3}),000\b(?!,)")  # "$3,000"
NUMBER = re.compile(r"0|[1-9]\d{0,5}")  # up to 999,999; "007" isn't read as seven
A_HUNDRED = re.compile(r"\ba (?=(?:hundred|thousand)\b)")  # "a hundred" is "one hundred"
HUNDRED_AND = re.compile(rf"\b(hundred|thousand) and (?=(?:{'|'.join(ONES + TENS)}|\d+)\b)")  # "a hundred and eighty"


def spelled(number: int) -> str:
    """180 is "onehundredeighty". There are no spaces because comparable() drops them, and no "and"."""
    if number >= 1000:
        return spelled(number // 1000) + "thousand" + (spelled(number % 1000) if number % 1000 else "")
    if number >= 100:
        return ONES[number // 100] + "hundred" + (spelled(number % 100) if number % 100 else "")
    if number >= 20:
        return TENS[number // 10 - 2] + (ONES[number % 10] if number % 10 else "")
    return ONES[number]


def comparable(text: str) -> str:
    """Reduce text to its bare letters, so only a real difference in what was said counts.

    Spacing is dropped because nobody can hear it: Whisper writes "onto" for "on to".
    It also writes "10.0.0.0/16" for "ten dot zero dot zero dot zero, slash sixteen", and "CIDR" for "cider",
    "$3,000" for "three thousand dollars", and "180" for "a hundred and eighty".
    """
    text = ADDRESS.sub(lambda match: match.group().replace(".", " dot "), text.lower())
    text = THOUSANDS.sub(r"\1 thousand dollars", text)
    text = re.sub(r"/(?=\d)", " slash ", text)
    for respelled, name in CAPTIONED.items():
        text = re.sub(rf"\b{name.lower()}\b", respelled, text)
    words = " ".join(re.sub(r"[^a-z0-9 ]", "", re.sub(r"[-\u2013\u2014]", " ", text)).split())
    words = HUNDRED_AND.sub(r"\1 ", A_HUNDRED.sub("one ", words)).split()
    return "".join(spelled(int(word)) if NUMBER.fullmatch(word) else SOUNDS_LIKE.get(word, word) for word in words)
