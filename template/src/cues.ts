import type { Cue, Scene, Word } from "./types";

const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Seconds into the scene for a cue. Throws if the narration never says it. */
export const cueSeconds = (cue: Cue, words: Word[]): number => {
  if (typeof cue === "number") return cue;
  const parts = /^(.*?)(?:#(\d+))?([+-]\d+(?:\.\d+)?)?$/.exec(cue);
  const phrase = (parts?.[1] ?? "").split(/\s+/).map(plain).filter(Boolean);
  const nth = Number(parts?.[2] ?? 1);
  const offset = Number(parts?.[3] ?? 0);
  if (phrase.length === 0) throw new Error(`Cue "${cue}" has no words`);
  let seen = 0;
  for (let i = 0; i + phrase.length <= words.length; i++) {
    if (phrase.every((word, j) => plain(words[i + j].text) === word) && ++seen === nth) {
      return Math.max(0, words[i].start + offset);
    }
  }
  throw new Error(`Cue "${cue}" isn't in the narration: "${words.map((w) => w.text).join(" ")}"`);
};

/** Resolve every cue in a scene, so a bad one stops the render before it starts. */
export const checkCues = (scene: Scene) => {
  const words = scene.words ?? [];
  const at = (cue: Cue | undefined) => cue !== undefined && cueSeconds(cue, words);
  if ("cues" in scene.props) scene.props.cues?.forEach(at);
  const diagram = "diagram" in scene.props ? scene.props.diagram : undefined;
  if (!diagram) return;
  const ids = new Set(diagram.nodes.map((n) => n.id));
  const known = (id: string) => {
    if (!ids.has(id)) throw new Error(`Diagram refers to unknown node "${id}"`);
  };
  diagram.nodes.forEach((n) => [n.at, ...(n.states ?? []).map((s) => s.at), ...(n.renames ?? []).map((r) => r.at)].forEach(at));
  diagram.edges?.forEach((e) => (known(e.from), known(e.to), at(e.at), at(e.until)));
  diagram.notes?.forEach((n) => (at(n.at), at(n.until)));
  diagram.messages?.forEach((m) => {
    known(m.from);
    let last = cueSeconds(m.at, words);
    m.steps?.forEach((s) => {
      if (s.to) known(s.to);
      const time = cueSeconds(s.at, words);
      if (time < last) throw new Error(`Message from "${m.from}": step at "${s.at}" is before the step above it`);
      last = time;
    });
  });
};
