import { useCurrentFrame, useVideoConfig } from "remotion";
import { enter } from "../anim";
import { colors, font } from "../theme";
import { Frame } from "./Frame";

export const HookTitle: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Frame>
      <div style={{ ...enter(frame, fps, 0), fontFamily: font, fontSize: 150, fontWeight: 800, color: colors.text, textAlign: "center", lineHeight: 1.05 }}>
        {title}
      </div>
      {subtitle && (
        <div style={{ ...enter(frame, fps, 12), fontFamily: font, fontSize: 64, fontWeight: 600, color: colors.accent, textAlign: "center" }}>
          {subtitle}
        </div>
      )}
    </Frame>
  );
};
