import { interpolate, spring } from "remotion";

/** Fade and rise in, starting at `start` frames. */
export const enter = (frame: number, fps: number, start: number) => {
  const progress = spring({ frame: frame - start, fps, config: { damping: 200 }, durationInFrames: 18 });
  return {
    opacity: progress,
    transform: `translateY(${interpolate(progress, [0, 1], [40, 0])}px)`,
  };
};

/**
 * Spread `count` items' entrances across the first part of a scene, so each appears roughly as
 * the narration reaches it. Rough until word-level timing exists.
 */
export const staggerStarts = (count: number, sceneFrames: number, leadIn = 6) => {
  const window = sceneFrames * 0.65;
  return Array.from({ length: count }, (_, i) => Math.round(leadIn + (window * i) / Math.max(count, 1)));
};
