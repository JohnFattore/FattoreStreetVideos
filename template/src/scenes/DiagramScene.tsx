import { useCurrentFrame, useVideoConfig } from "remotion";
import { enter } from "../anim";
import { colors, font } from "../theme";
import type { DiagramSpec, Word } from "../types";
import { Diagram } from "./Diagram";
import { Frame } from "./Frame";

export const DiagramScene: React.FC<{ title: string; diagram: DiagramSpec; words: Word[] }> = ({ title, diagram, words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Frame>
      <div style={{ ...enter(frame, fps, 0), fontFamily: font, fontSize: 80, fontWeight: 800, color: colors.text, textAlign: "center", lineHeight: 1.1 }}>{title}</div>
      <Diagram spec={diagram} words={words} />
    </Frame>
  );
};
