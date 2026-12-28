// The scene list a video renders from. Keep in step with videos/README.md.

export type Column = { heading: string; points: string[] };

export type Scene =
  | { type: "hook-title"; audio: string; durationSeconds: number; props: { title: string; subtitle?: string } }
  | { type: "side-by-side"; audio: string; durationSeconds: number; props: { left: Column; right: Column } }
  | { type: "recap"; audio: string; durationSeconds: number; props: { points: string[] } };

export type VideoProps = {
  fps: number;
  width: number;
  height: number;
  scenes: Scene[];
};

export const SCENE_TYPES = ["hook-title", "side-by-side", "recap"] as const;
