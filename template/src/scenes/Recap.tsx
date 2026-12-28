import { useCurrentFrame, useVideoConfig } from "remotion";
import { enter, staggerStarts } from "../anim";
import { colors, font } from "../theme";
import { Frame } from "./Frame";

export const Recap: React.FC<{ points: string[]; durationInFrames: number }> = ({ points, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const starts = staggerStarts(points.length + 1, durationInFrames);
  return (
    <Frame>
      <div style={{ ...enter(frame, fps, starts[0]), fontFamily: font, fontSize: 64, fontWeight: 800, letterSpacing: 6, color: colors.accent }}>RECAP</div>
      {points.map((point, i) => (
        <div key={i} style={{ ...enter(frame, fps, starts[i + 1]), display: "flex", gap: 32, alignItems: "baseline" }}>
          <div style={{ fontFamily: font, fontSize: 64, fontWeight: 800, color: colors.accent }}>{i + 1}</div>
          <div style={{ fontFamily: font, fontSize: 60, fontWeight: 600, color: colors.text, lineHeight: 1.25 }}>{point}</div>
        </div>
      ))}
    </Frame>
  );
};
