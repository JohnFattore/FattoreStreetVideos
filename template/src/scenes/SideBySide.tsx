import { useCurrentFrame, useVideoConfig } from "remotion";
import { enter, itemStarts } from "../anim";
import { colors, font } from "../theme";
import type { Column, Cue, Word } from "../types";
import { Frame } from "./Frame";

const Card: React.FC<{ column: Column; starts: number[] }> = ({ column, starts }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ ...enter(frame, fps, starts[0]), background: colors.panel, borderRadius: 32, padding: "44px 48px", borderLeft: `12px solid ${colors.accent}` }}>
      <div style={{ fontFamily: font, fontSize: 76, fontWeight: 800, color: colors.accent, marginBottom: 20 }}>{column.heading}</div>
      {column.points.map((point, i) => (
        <div key={i} style={{ ...enter(frame, fps, starts[i + 1]), fontFamily: font, fontSize: 52, fontWeight: 500, color: colors.text, lineHeight: 1.3, marginTop: 12 }}>
          {point}
        </div>
      ))}
    </div>
  );
};

// Stacked rather than literally side by side: two columns of readable text don't fit a vertical
// frame. The left column comes first, matching narration order.
export const SideBySide: React.FC<{ left: Column; right: Column; cues?: Cue[]; words: Word[]; durationInFrames: number }> = ({ left, right, cues, words, durationInFrames }) => {
  const { fps } = useVideoConfig();
  const count = 2 + left.points.length + right.points.length;
  const starts = itemStarts(count, durationInFrames, fps, words, cues);
  const leftStarts = starts.slice(0, 1 + left.points.length);
  const rightStarts = starts.slice(1 + left.points.length);
  return (
    <Frame>
      <Card column={left} starts={leftStarts} />
      <Card column={right} starts={rightStarts} />
    </Frame>
  );
};
