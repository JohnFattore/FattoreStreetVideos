// The scene list a video renders from. Keep in step with videos/README.md.

/** One spoken word, written by the voice step beside each WAV. Times are seconds into the scene. */
export type Word = { text: string; start: number; end: number };

/**
 * When something happens: seconds into the scene, or a phrase from the narration, meaning the
 * moment it's spoken. "queue#2" is its second mention, "crash+0.4" is 0.4 s after it.
 */
export type Cue = string | number;

export type Column = { heading: string; points: string[] };

export type IconName = "worker" | "function" | "email" | "shipping" | "analytics" | "app" | "container" | "database" | "read" | "write" | "file" | "bucket" | "building" | "routes" | "gateway" | "plug" | "receipt" | "globe" | "lock" | "rack" | "request" | "computer" | "photo" | "bank" | "disk" | "folder" | "link";
export type NodeState = "ok" | "busy" | "down";

export type DiagramNode = {
  id: string;
  /** A "point" is a joint on a line, such as the subscription between a topic and a subscriber. */
  kind: "box" | "queue" | "topic" | "point";
  label?: string;
  /** Center, in px, on a canvas 900 wide. */
  x: number;
  y: number;
  icon?: IconName;
  /** Queues only: how many message slots. Slot 0 is the front, on the right. */
  slots?: number;
  /** "problem" colors a dead-letter queue. */
  tone?: "problem";
  at?: Cue;
  states?: { at: Cue; state: NodeState }[];
  /** New names, in time order, for a node whose role changes: a standby that becomes the primary. */
  renames?: { at: Cue; label: string }[];
};

/** `until` fades the line out, for a connection that ends. */
export type DiagramEdge = { from: string; to: string; at?: Cue; until?: Cue };

export type MessageLook = "normal" | "hidden" | "gone" | "lost";

export type DiagramMessage = {
  /** Node it appears at, and its slot if that's a queue. */
  from: string;
  slot?: number;
  at: Cue;
  tone?: "other";
  /** What the moving thing is. An envelope ("email") unless set. */
  icon?: IconName;
  /** In time order. `to` moves it, `look` changes it. Seconds default to 0.6. */
  steps?: { at: Cue; to?: string; slot?: number; look?: MessageLook; seconds?: number }[];
};

export type DiagramNote = { text: string; x: number; y: number; at: Cue; until?: Cue; tone?: "problem" | "good" };

export type DiagramSpec = {
  height?: number;
  nodes: DiagramNode[];
  edges?: DiagramEdge[];
  messages?: DiagramMessage[];
  notes?: DiagramNote[];
};

export type RecapIcon = "queue" | "topic" | "topic-to-queues";
export type RecapPoint = string | { text: string; icon: RecapIcon };
/** A situation and what to choose for it. */
export type RecapPick = { when: string; use: string; icon?: IconName };

type SceneOf<Type extends string, Props> = {
  type: Type;
  audio: string;
  durationSeconds: number;
  props: Props;
  /** Loaded from the audio's .words.json when the video opens, never written by hand. */
  words?: Word[];
};

// `cues` says when each item enters, in reading order. Without it items are spread evenly.
export type Scene =
  | SceneOf<"hook-title", { title: string; subtitle?: string; diagram?: DiagramSpec; cues?: Cue[] }>
  | SceneOf<"diagram", { title: string; diagram: DiagramSpec }>
  | SceneOf<"side-by-side", { left: Column; right: Column; cues?: Cue[] }>
  // `picks` takes two cues each, for the situation and then the answer. `points` is the older list.
  | SceneOf<"recap", { title?: string; picks: RecapPick[]; points?: undefined; cues?: Cue[] } | { points: RecapPoint[]; picks?: undefined; cues?: Cue[] }>;

export type VideoProps = {
  fps: number;
  width: number;
  height: number;
  scenes: Scene[];
};

export const SCENE_TYPES = ["hook-title", "diagram", "side-by-side", "recap"] as const;
