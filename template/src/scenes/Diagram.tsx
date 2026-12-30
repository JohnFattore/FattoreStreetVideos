import { Easing, interpolate, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import { enter } from "../anim";
import { cueSeconds } from "../cues";
import { colors, font } from "../theme";
import type { Cue, DiagramMessage, DiagramNode, DiagramSpec, MessageLook, Word } from "../types";
import { Icon } from "./Icon";

const WIDTH = 900;
const SLOT = 84;
const MESSAGE = 56;
const BOX = { width: 250, height: 140 };
const QUEUE_HEIGHT = 104;
const TOPIC_RADIUS = 78;
const MOVE_SECONDS = 0.6;
const RENAME_SECONDS = 0.4;

const slotsOf = (node: DiagramNode) => node.slots ?? 5;
const queueWidth = (node: DiagramNode) => slotsOf(node) * SLOT + 24;

/** Where a message rests at a node. On a box it sits on the top edge, clear of the label. */
const restingPoint = (node: DiagramNode, slot = 0) => {
  if (node.kind === "queue") return { x: node.x + (slotsOf(node) / 2 - 0.5 - slot) * SLOT, y: node.y };
  if (node.kind === "box") return { x: node.x, y: node.y - BOX.height / 2 };
  return { x: node.x, y: node.y };
};

const looks: Record<MessageLook, { opacity: number; scale: number }> = {
  normal: { opacity: 1, scale: 1 },
  hidden: { opacity: 0.25, scale: 1 },
  gone: { opacity: 0, scale: 0.3 },
  lost: { opacity: 0, scale: 1.5 },
};

const Message: React.FC<{ message: DiagramMessage; nodes: Map<string, DiagramNode>; at: (cue: Cue) => number }> = ({ message, nodes, at }) => {
  const seconds = useCurrentFrame() / useVideoConfig().fps;
  const born = at(message.at);
  if (seconds < born) return null;

  const origin = nodes.get(message.from)!;
  let place = restingPoint(origin, message.slot);
  if (origin.kind === "box") place = { x: origin.x, y: origin.y + BOX.height / 2 };
  let look = looks.normal;
  let lost = 0;
  for (const step of message.steps ?? []) {
    const start = at(step.at);
    if (seconds < start) break;
    const progress = interpolate(seconds, [start, start + (step.seconds ?? MOVE_SECONDS)], [0, 1], {
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    const mix = (a: number, b: number) => a + (b - a) * progress;
    if (step.to) {
      const target = restingPoint(nodes.get(step.to)!, step.slot);
      place = { x: mix(place.x, target.x), y: mix(place.y, target.y) };
    }
    if (step.look) {
      const target = looks[step.look];
      look = { opacity: mix(look.opacity, target.opacity), scale: mix(look.scale, target.scale) };
      lost = mix(lost, step.look === "lost" ? 1 : 0);
    }
  }
  const pop = interpolate(seconds, [born, born + 0.2], [0, 1], { extrapolateRight: "clamp" });
  const base = message.tone === "other" ? colors.line : colors.text;
  return (
    <div
      style={{
        position: "absolute",
        left: place.x - MESSAGE / 2,
        top: place.y - MESSAGE / 2,
        width: MESSAGE,
        height: MESSAGE,
        borderRadius: 14,
        background: interpolateColors(lost, [0, 1], [base, colors.problem]),
        opacity: look.opacity * pop,
        transform: `scale(${look.scale * (0.5 + 0.5 * pop)})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon name={message.icon ?? "email"} color={colors.background} size={36} />
    </div>
  );
};

const label: React.CSSProperties = { fontFamily: font, fontWeight: 700, color: colors.text, textAlign: "center", whiteSpace: "nowrap" };

const Node: React.FC<{ node: DiagramNode; at: (cue: Cue) => number }> = ({ node, at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  const current = (node.states ?? []).filter((s) => at(s.at) <= seconds).at(-1);
  const state = current?.state ?? "ok";
  const since = current ? seconds - at(current.at) : 0;
  const shake = state === "down" && since < 0.4 ? Math.sin(since * 50) * 10 * (1 - since / 0.4) : 0;
  const entrance = enter(frame, fps, Math.round(at(node.at ?? 0) * fps));

  // The old name fades out before the new one fades in, so the two never overlap.
  let name = node.label;
  let nameOpacity = 1;
  for (const rename of node.renames ?? []) {
    const progress = (seconds - at(rename.at)) / RENAME_SECONDS;
    if (progress < 0) break;
    if (progress >= 0.5) name = rename.label;
    nameOpacity = Math.min(1, Math.abs(progress - 0.5) * 2);
  }

  let body: React.ReactNode;
  let size: { width: number; height: number };
  if (node.kind === "queue") {
    const color = node.tone === "problem" ? colors.problem : colors.accent;
    size = { width: queueWidth(node), height: QUEUE_HEIGHT };
    body = (
      <>
        {name && (
          <div style={{ position: "absolute", bottom: QUEUE_HEIGHT + 10, width: "100%", display: "flex", justifyContent: "center" }}>
            <div style={{ ...label, fontSize: 38, color, opacity: nameOpacity, background: colors.background, padding: "0 14px" }}>{name}</div>
          </div>
        )}
        <div style={{ height: "100%", boxSizing: "border-box", border: `5px solid ${color}`, borderRadius: 24, background: colors.panel, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {Array.from({ length: slotsOf(node) }, (_, i) => (
            <div key={i} style={{ width: MESSAGE, height: MESSAGE, margin: (SLOT - MESSAGE) / 2, borderRadius: 14, boxSizing: "border-box", border: `2px dashed ${colors.line}`, flexShrink: 0 }} />
          ))}
        </div>
      </>
    );
  } else if (node.kind === "topic") {
    size = { width: TOPIC_RADIUS * 2, height: TOPIC_RADIUS * 2 };
    body = (
      <>
        <div style={{ height: "100%", boxSizing: "border-box", border: `6px solid ${colors.topic}`, borderRadius: "50%", background: colors.panel }} />
        <div style={{ ...label, position: "absolute", left: TOPIC_RADIUS * 2 + 24, top: TOPIC_RADIUS - 26, fontSize: 38, opacity: nameOpacity, color: colors.topic }}>{name}</div>
      </>
    );
  } else if (node.kind === "point") {
    size = { width: 26, height: 26 };
    body = <div style={{ height: "100%", borderRadius: "50%", background: colors.line }} />;
  } else {
    const color = state === "down" ? colors.problem : state === "busy" ? colors.accent : colors.line;
    size = BOX;
    body = (
      <div style={{ height: "100%", boxSizing: "border-box", border: `5px solid ${color}`, borderRadius: 24, background: colors.panel, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", paddingBottom: 12 }}>
        {node.icon && (
          <div style={{ height: 48, transform: node.icon === "worker" && state === "busy" ? `rotate(${since * 120}deg)` : undefined, width: 48 }}>
            <Icon name={node.icon} color={state === "down" ? colors.problem : colors.text} size={48} />
          </div>
        )}
        <div style={{ ...label, fontSize: 34, opacity: nameOpacity, color: state === "down" ? colors.problem : colors.text }}>{name}</div>
        {state === "down" && (
          <div style={{ position: "absolute", right: -20, top: -20, width: 56, height: 56, borderRadius: "50%", background: colors.problem, color: colors.background, fontFamily: font, fontSize: 44, fontWeight: 800, lineHeight: "54px", textAlign: "center" }}>×</div>
        )}
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", left: node.x - size.width / 2 + shake, top: node.y - size.height / 2, ...size, ...entrance }}>{body}</div>
  );
};

/** Nodes, lines and messages that act out the narration. Everything is placed by the scene list. */
export const Diagram: React.FC<{ spec: DiagramSpec; words: Word[] }> = ({ spec, words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (cue: Cue) => cueSeconds(cue, words);
  const nodes = new Map(spec.nodes.map((n) => [n.id, n]));
  const height = spec.height ?? 880;
  return (
    <div style={{ position: "relative", width: WIDTH, height, flexShrink: 0 }}>
      <svg width={WIDTH} height={height} style={{ position: "absolute", overflow: "visible" }}>
        {spec.edges?.map((edge, i) => {
          const from = nodes.get(edge.from)!;
          const to = nodes.get(edge.to)!;
          const start = Math.max(at(edge.at ?? 0), at(from.at ?? 0), at(to.at ?? 0));
          const drawn = interpolate(frame / fps, [start, start + 0.35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const end = edge.until === undefined ? Infinity : at(edge.until);
          const opacity = Math.min(1, Math.max(0, 1 - (frame / fps - end) / 0.35));
          return drawn > 0 && opacity > 0 && (
            <line key={i} opacity={opacity} x1={from.x} y1={from.y} x2={from.x + (to.x - from.x) * drawn} y2={from.y + (to.y - from.y) * drawn} stroke={colors.line} strokeWidth={5} />
          );
        })}
      </svg>
      {spec.nodes.map((node) => <Node key={node.id} node={node} at={at} />)}
      {spec.messages?.map((message, i) => <Message key={i} message={message} nodes={nodes} at={at} />)}
      {spec.notes?.map((note, i) => {
        if (note.until !== undefined && frame / fps >= at(note.until)) return null;
        const color = note.tone === "problem" ? colors.problem : note.tone === "good" ? colors.topic : colors.muted;
        return (
          <div key={i} style={{ position: "absolute", left: note.x, top: note.y, width: 0, display: "flex", justifyContent: "center" }}>
            <div style={{ ...label, ...enter(frame, fps, Math.round(at(note.at) * fps)), fontSize: 40, color, background: colors.background, padding: "0 14px" }}>{note.text}</div>
          </div>
        );
      })}
    </div>
  );
};
