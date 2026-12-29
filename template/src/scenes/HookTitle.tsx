import { useCurrentFrame, useVideoConfig } from "remotion";
import { enter, itemStarts } from "../anim";
import { colors, font } from "../theme";
import type { Cue, DiagramSpec, Word } from "../types";
import { Diagram } from "./Diagram";
import { Frame } from "./Frame";

type Props = { title: string; subtitle?: string; diagram?: DiagramSpec; cues?: Cue[]; words: Word[]; durationInFrames: number };

export const HookTitle: React.FC<Props> = ({ title, subtitle, diagram, cues, words, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // The title is up from the first frame: viewers decide to stay in the first two seconds, and the
  // first frame is also the thumbnail.
  const subtitleStart = cues ? itemStarts(1, durationInFrames, fps, words, cues)[0] : 12;
  return (
    <Frame>
      <div style={{ fontFamily: font, fontSize: 150, fontWeight: 800, color: colors.text, textAlign: "center", lineHeight: 1.05 }}>{title}</div>
      {subtitle && (
        <div style={{ ...enter(frame, fps, subtitleStart), fontFamily: font, fontSize: 64, fontWeight: 600, color: colors.accent, textAlign: "center" }}>
          {subtitle}
        </div>
      )}
      {diagram && <Diagram spec={diagram} words={words} />}
    </Frame>
  );
};
