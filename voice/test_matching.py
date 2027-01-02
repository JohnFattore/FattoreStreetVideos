"""Run with: python3 -m unittest discover voice"""

import unittest

from matching import comparable


class Matching(unittest.TestCase):
    def same(self, script: str, heard: str) -> None:
        self.assertEqual(comparable(script), comparable(heard))

    def different(self, script: str, heard: str) -> None:
        self.assertNotEqual(comparable(script), comparable(heard))

    def test_numbers_written_as_digits(self):
        self.same("after thirty days, or twenty-one", "after 30 days or 21")
        self.same("ninety, ninety, and a hundred and eighty days.", "90, 90, and 180 days.")
        self.same("one hundred twenty-eight kilobytes", "128 kilobytes")
        self.same("a hundred copies", "100 copies")
        self.same("a thousand requests", "1,000 requests")
        self.same("two hundred and fifty thousand", "250,000")
        self.same("three thousand dollars", "$3,000")

    def test_wrong_numbers_still_fail(self):
        self.different("a hundred and eighty days", "118 days")
        self.different("a hundred and eighty days", "80 days")
        self.different("a hundred and eighty days", "1,080 days")

    def test_and_counts_outside_a_number(self):
        self.different("a hundred and more", "a hundred more")
        self.different("queues and topics", "queues topics")

    def test_spellings_that_sound_the_same(self):
        self.same("ten dot zero dot zero dot zero, slash sixteen", "10.0.0.0/16")
        self.same("a cider block holds on to it", "a CIDR block holds onto it")

    def test_wrong_words_fail(self):
        self.different("In Intelligent Tiering", "In intelligent hearing")


if __name__ == "__main__":
    unittest.main()
