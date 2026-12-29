import { useCurrentFrame, useVideoConfig } from "remotion";
import { captionBand, colors, font, safe } from "./theme";
import type { Word } from "./types";

const MAX_CHARS = 26;

const chars = (words: Word[]) => words.map((w) => w.text).join(" ").length;

/** Split one phrase into lines of similar length, so no line is left with a single stray word. */
const balance = (phrase: Word[]): Word[][] => {
  if (phrase.length < 2 || chars(phrase) <= MAX_CHARS) return [phrase];
  let best = 1;
  for (let i = 1; i < phrase.length; i++) {
    const longer = (cut: number) => Math.max(chars(phrase.slice(0, cut)), chars(phrase.slice(cut)));
    if (longer(i) < longer(best)) best = i;
  }
  return [...balance(phrase.slice(0, best)), ...balance(phrase.slice(best))];
};

/** Group words into short lines, breaking at punctuation and wherever a phrase is too long. */
export const captionLines = (words: Word[]) => {
  const phrases: Word[][] = [[]];
  for (const word of words) {
    phrases.at(-1)!.push(word);
    if (/[.,?!:]$/.test(word.text)) phrases.push([]);
  }
  return phrases.filter((p) => p.length > 0).flatMap(balance);
};

export const Captions: React.FC<{ words: Word[] }> = ({ words }) => {
  const seconds = useCurrentFrame() / useVideoConfig().fps;
  // A line stays up until the next one starts, so the caption never flickers off mid-sentence.
  const line = captionLines(words).filter((l) => l[0].start <= seconds).at(-1);
  if (!line) return null;
  const current = line.filter((w) => w.start <= seconds).at(-1);
  return (
    <div
      style={{
        position: "absolute",
        left: safe.side,
        right: safe.side,
        bottom: safe.bottom,
        height: captionBand,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
        fontFamily: font,
        fontSize: 60,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {line.map((word, i) => (
        <span key={i} style={{ color: word === current ? colors.accent : colors.text, opacity: word.start <= seconds ? 1 : 0.45 }}>
          {word.text}
        </span>
      ))}
    </div>
  );
};
