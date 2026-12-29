import { Composition, staticFile, type CalculateMetadataFunction } from "remotion";
import { checkCues } from "./cues";
import { SCENE_TYPES, type Scene, type VideoProps, type Word } from "./types";
import { Thumbnail } from "./Thumbnail";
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

/** The word timings the voice step wrote beside this scene's audio. */
const loadWords = async (scene: Scene): Promise<Word[]> => {
  const path = scene.audio.replace(/\.wav$/, ".words.json");
  const response = await fetch(staticFile(path));
  if (!response.ok) throw new Error(`${path} not found. Run the voice step again.`);
  return response.json();
};

const calculateMetadata: CalculateMetadataFunction<VideoProps> = async ({ props }) => {
  for (const [i, scene] of props.scenes.entries()) {
    if (!SCENE_TYPES.includes(scene.type)) {
      throw new Error(`Scene ${i + 1} has unknown type "${scene.type}". Available: ${SCENE_TYPES.join(", ")}`);
    }
  }
  // The studio's placeholder has no audio files, so it has no words either.
  const isSample = JSON.stringify(props.scenes) === JSON.stringify(sample.scenes);
  const scenes = isSample
    ? props.scenes
    : await Promise.all(props.scenes.map(async (scene) => ({ ...scene, words: await loadWords(scene) }) as Scene));
  for (const [i, scene] of scenes.entries()) {
    try {
      checkCues(scene);
    } catch (error) {
      throw new Error(`Scene ${i + 1}: ${(error as Error).message}`);
    }
  }
  return {
    props: { ...props, scenes },
    fps: props.fps,
    width: props.width,
    height: props.height,
    durationInFrames: props.scenes.reduce((sum, scene) => sum + sceneFrames(scene, props.fps), 0),
  };
};

export const RemotionRoot: React.FC = () => (
  <>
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
    <Composition
      id="FattoreThumbnail"
      component={Thumbnail}
      defaultProps={sample}
      calculateMetadata={calculateMetadata}
      fps={30}
      width={1080}
      height={1920}
      durationInFrames={1}
    />
  </>
);
