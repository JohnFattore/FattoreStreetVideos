import { useCurrentFrame, useVideoConfig } from "remotion";
import { enter, itemStarts } from "../anim";
import { colors, font } from "../theme";
import type { Cue, RecapIcon, RecapPoint, Word } from "../types";
import { Frame } from "./Frame";

const Bar: React.FC<{ x: number; y: number; width: number }> = ({ x, y, width }) => (
  <rect x={x} y={y} width={width} height={26} rx={7} fill={colors.panel} stroke={colors.accent} strokeWidth={5} />
);

const icons: Record<RecapIcon, React.ReactNode> = {
  queue: (
    <>
      <rect x={6} y={42} width={148} height={56} rx={14} fill={colors.panel} stroke={colors.accent} strokeWidth={6} />
      {[24, 66, 108].map((x) => <rect key={x} x={x} y={56} width={28} height={28} rx={7} fill={colors.text} />)}
    </>
  ),
  topic: (
    <>
      {[25, 70, 115].map((y) => <path key={y} d={`M40 70 L128 ${y}`} stroke={colors.line} strokeWidth={5} />)}
      <circle cx={36} cy={70} r={26} fill={colors.panel} stroke={colors.topic} strokeWidth={6} />
      {[25, 70, 115].map((y) => <rect key={y} x={120} y={y - 14} width={28} height={28} rx={7} fill={colors.text} />)}
    </>
  ),
  "topic-to-queues": (
    <>
      {[25, 70, 115].map((y) => <path key={y} d={`M36 70 L100 ${y}`} stroke={colors.line} strokeWidth={5} />)}
      <circle cx={34} cy={70} r={24} fill={colors.panel} stroke={colors.topic} strokeWidth={6} />
      {[25, 70, 115].map((y) => <Bar key={y} x={88} y={y - 13} width={66} />)}
    </>
  ),
};

type Props = { points: RecapPoint[]; cues?: Cue[]; words: Word[]; durationInFrames: number };

export const Recap: React.FC<Props> = ({ points, cues, words, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const starts = itemStarts(points.length, durationInFrames, fps, words, cues);
  return (
    <Frame>
      <div style={{ ...enter(frame, fps, 0), fontFamily: font, fontSize: 64, fontWeight: 800, letterSpacing: 6, color: colors.accent }}>RECAP</div>
      {points.map((point, i) => (
        <div key={i} style={{ ...enter(frame, fps, starts[i]), display: "flex", gap: 40, alignItems: "center" }}>
          {typeof point === "string" ? (
            <div style={{ fontFamily: font, fontSize: 64, fontWeight: 800, color: colors.accent }}>{i + 1}</div>
          ) : (
            <svg width={160} height={140} style={{ flexShrink: 0 }}>{icons[point.icon]}</svg>
          )}
          <div style={{ fontFamily: font, fontSize: 60, fontWeight: 600, color: colors.text, lineHeight: 1.25 }}>{typeof point === "string" ? point : point.text}</div>
        </div>
      ))}
    </Frame>
  );
};
