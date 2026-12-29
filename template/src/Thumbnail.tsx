import { AbsoluteFill, Freeze, useVideoConfig } from "remotion";
import { Logo } from "./Logo";
import { captionBand, colors, safe } from "./theme";
import type { VideoProps } from "./types";
import { SceneBody, sceneFrames } from "./Video";

// Scenes sit high to leave room for captions. The thumbnail has none, so it's moved down to the
// middle, which also keeps it whole when a profile grid crops the top and bottom.
const shift = (safe.bottom + captionBand - safe.top) / 2;

/** The opening scene once everything has arrived, without captions. */
export const Thumbnail: React.FC<VideoProps> = ({ scenes }) => {
  const frames = sceneFrames(scenes[0], useVideoConfig().fps);
  return (
    <AbsoluteFill style={{ backgroundColor: colors.background }}>
      <AbsoluteFill style={{ transform: `translateY(${shift}px)` }}>
        <Freeze frame={frames - 1}>
          <SceneBody scene={scenes[0]} frames={frames} />
        </Freeze>
        <Logo />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
