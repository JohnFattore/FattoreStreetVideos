import { AbsoluteFill, Html5Audio, Series, staticFile, useVideoConfig } from "remotion";
import { Captions } from "./Captions";
import { Logo } from "./Logo";
import { DiagramScene } from "./scenes/DiagramScene";
import { HookTitle } from "./scenes/HookTitle";
import { Recap } from "./scenes/Recap";
import { SideBySide } from "./scenes/SideBySide";
import { colors } from "./theme";
import type { Scene, VideoProps } from "./types";

export const sceneFrames = (scene: Scene, fps: number) => Math.ceil(scene.durationSeconds * fps);

export const SceneBody: React.FC<{ scene: Scene; frames: number }> = ({ scene, frames }) => {
  const words = scene.words ?? [];
  switch (scene.type) {
    case "hook-title":
      return <HookTitle {...scene.props} words={words} durationInFrames={frames} />;
    case "diagram":
      return <DiagramScene {...scene.props} words={words} />;
    case "side-by-side":
      return <SideBySide {...scene.props} words={words} durationInFrames={frames} />;
    case "recap":
      return <Recap {...scene.props} words={words} durationInFrames={frames} />;
  }
};

export const Video: React.FC<VideoProps> = ({ scenes }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: colors.background }}>
      <Series>
        {scenes.map((scene, i) => {
          const frames = sceneFrames(scene, fps);
          return (
            <Series.Sequence key={i} durationInFrames={frames}>
              <SceneBody scene={scene} frames={frames} />
              <Captions words={scene.words ?? []} />
              <Html5Audio src={staticFile(scene.audio)} />
            </Series.Sequence>
          );
        })}
      </Series>
      <Logo />
    </AbsoluteFill>
  );
};
