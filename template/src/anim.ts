import { interpolate, spring } from "remotion";
import { cueSeconds } from "./cues";
import type { Cue, Word } from "./types";

/** Fade and rise in, starting at `start` frames. */
export const enter = (frame: number, fps: number, start: number) => {
  const progress = spring({ frame: frame - start, fps, config: { damping: 200 }, durationInFrames: 12 });
  return {
    opacity: progress,
    transform: `translateY(${interpolate(progress, [0, 1], [40, 0])}px)`,
  };
};

/** Spread `count` entrances across the first part of a scene. Only for scenes without cues. */
const staggerStarts = (count: number, sceneFrames: number, leadIn = 6) => {
  const window = sceneFrames * 0.65;
  return Array.from({ length: count }, (_, i) => Math.round(leadIn + (window * i) / Math.max(count, 1)));
};

/** The frame each of `count` items enters: when it's spoken if there are cues, else spread out. */
export const itemStarts = (count: number, sceneFrames: number, fps: number, words: Word[], cues?: Cue[]) => {
  if (!cues) return staggerStarts(count, sceneFrames);
  if (cues.length !== count) throw new Error(`Expected ${count} cues, one per item, but got ${cues.length}`);
  return cues.map((cue) => Math.round(cueSeconds(cue, words) * fps));
};
