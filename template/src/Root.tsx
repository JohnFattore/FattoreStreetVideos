import { Composition, type CalculateMetadataFunction } from "remotion";
import { SCENE_TYPES, type VideoProps } from "./types";
import { Video, sceneFrames } from "./Video";

// Placeholder shown in the studio when no video's scenes.json is passed in.
const sample: VideoProps = {
  fps: 30,
  width: 1080,
  height: 1920,
  scenes: [
    { type: "hook-title", audio: "audio/01.wav", durationSeconds: 3, props: { title: "SQS vs SNS", subtitle: "Queue or broadcast?" } },
    {
      type: "side-by-side",
      audio: "audio/02.wav",
      durationSeconds: 6,
      props: { left: { heading: "SQS", points: ["Consumer pulls"] }, right: { heading: "SNS", points: ["Pushed to everyone"] } },
    },
    { type: "recap", audio: "audio/03.wav", durationSeconds: 5, props: { points: ["Queue: do it once", "Topic: tell everyone"] } },
  ],
};

const calculateMetadata: CalculateMetadataFunction<VideoProps> = ({ props }) => {
  for (const [i, scene] of props.scenes.entries()) {
    if (!SCENE_TYPES.includes(scene.type)) {
      throw new Error(`Scene ${i + 1} has unknown type "${scene.type}". Available: ${SCENE_TYPES.join(", ")}`);
    }
  }
  return {
    fps: props.fps,
    width: props.width,
    height: props.height,
    durationInFrames: props.scenes.reduce((sum, scene) => sum + sceneFrames(scene, props.fps), 0),
  };
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="FattoreVideo"
    component={Video}
    defaultProps={sample}
    calculateMetadata={calculateMetadata}
    fps={30}
    width={1080}
    height={1920}
    durationInFrames={1}
  />
);
