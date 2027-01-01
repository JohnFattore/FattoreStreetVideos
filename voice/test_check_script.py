"""Run with: python3 -m unittest discover voice"""

import unittest

from check_script import check


class CheckScript(unittest.TestCase):
    def found(self, say: str) -> tuple[int, int]:
        errors, warnings = check([(1, say)])
        return len(errors), len(warnings)

    def test_either_or_question_before_another_question(self):
        self.assertEqual(self.found("Aurora Multi A Z, or read replicas? Do you need both?"), (1, 0))
        self.assertEqual(self.found("Aurora Multi A Z and read replicas. Do you need both?"), (0, 0))
        self.assertEqual(self.found("S Q S, or S N S? One is a queue."), (0, 0))

    def test_word_repeated_across_a_full_stop(self):
        self.assertEqual(self.found("E K S is managed Kubernetes. Kubernetes is open source."), (1, 0))
        self.assertEqual(self.found("It runs on A W S. A W S bills you."), (1, 0))
        self.assertEqual(self.found("E K S is managed Kubernetes. [pause 0.4] [take 2] Kubernetes is open source."), (0, 1))
        self.assertEqual(self.found("It won't fail over for you. You can promote one."), (0, 1))
        self.assertEqual(self.found("R D S, or Aurora? Aurora is an engine."), (0, 0))
        self.assertEqual(self.found("Kubernetes runs pods. Each pod is small."), (0, 0))

    def test_possessive_swallowed_by_the_next_word(self):
        self.assertEqual(self.found("Put it outside the primary's zone today."), (0, 1))
        self.assertEqual(self.found("It's separate, and that's so for the database's limit."), (0, 0))

    def test_sentence_ending_on_az(self):
        self.assertEqual(self.found("That's Aurora Multi A Z."), (0, 1))
        self.assertEqual(self.found("Multi A Z is about placement."), (0, 0))


if __name__ == "__main__":
    unittest.main()
