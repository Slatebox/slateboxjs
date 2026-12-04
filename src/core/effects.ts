// Small, transient feedback on a note (Slatebox Learn, and any smart component that takes a contribution): a ripple
// as a chip lands, a pulse on the lane it landed in, a glow on a right answer, a gentle shake on one that is not.
// Drawn inside the note's own group (its local frame: 0,0 to width,height) and gone on their own; never saved, never
// part of the slate. Someone who asks their system for less motion gets a calm, still outline for a moment instead
// (glow, ripple and pulse) and nothing for a shake.
//
// Three more play across several notes (round 2: a flow running, a packet travelling a pipeline, a branch lit up):
//   - flow: dashes run along a connector, from its first note to its second (drawn in the line's own group);
//   - travel: a dot runs from note to note along a path, and the last note glows as it arrives;
//   - sweep: a glow passes along notes one after another, root to tip.
// With less motion asked for, each is one still glow on its end note.
import { prefersReducedMotion } from "./DragPolicy";

export type NodeEffectKind = "ripple" | "pulse" | "glow" | "shake" | "flow" | "travel" | "sweep";
/** The effects that play across several notes (playPathEffect); the rest play on one (playNodeEffect). */
export const PATH_EFFECTS: readonly NodeEffectKind[] = ["flow", "travel", "sweep"];

export interface NodeEffectOptions {
  /** The effect's color (any CSS color). Defaults: ripple and pulse a soft blue, glow green, shake none. */
  color?: string;
  /** How long it plays, in milliseconds (clamped 120 to 2400; a travel or sweep up to 4800 for the whole path). */
  duration?: number;
  /** travel and sweep: the notes after the first, in order (ids). */
  path?: string[];
  /** flow when the id given is a note's: the note at the line's other end. */
  to?: string;
}

export interface EffectTarget {
  svgGroup?: { node?: Element | null } | null;
  options?: { width?: number; height?: number; borderRadius?: number | string; shapeHint?: string } | null;
}

const SVG_NS = "http://www.w3.org/2000/svg";
export const EFFECT_COLORS = Object.freeze({ ripple: "#2d6cdf", pulse: "#2d6cdf", glow: "#2e7d32", shake: "#c62828", flow: "#2d6cdf", travel: "#f59e0b", sweep: "#2e7d32" });
const DEFAULT_MS: Record<NodeEffectKind, number> = { ripple: 520, pulse: 420, glow: 1100, shake: 380, flow: 1400, travel: 1800, sweep: 1600 };
/** The marker every effect element carries, so exports and readers of the canvas can leave them out. */
export const EFFECT_ATTR = "data-sb-effect";

function overlay(group: Element, w: number, h: number, radius: number, color: string, kind: NodeEffectKind): SVGRectElement | null {
  const doc = group.ownerDocument;
  if (!doc?.createElementNS) return null;
  const rect = doc.createElementNS(SVG_NS, "rect") as SVGRectElement;
  rect.setAttribute(EFFECT_ATTR, kind);
  rect.setAttribute("x", "0");
  rect.setAttribute("y", "0");
  rect.setAttribute("width", String(Math.max(1, w)));
  rect.setAttribute("height", String(Math.max(1, h)));
  rect.setAttribute("rx", String(radius));
  rect.setAttribute("fill", kind === "glow" ? "none" : color);
  rect.setAttribute("fill-opacity", kind === "glow" ? "0" : "0.22");
  rect.setAttribute("stroke", color);
  rect.setAttribute("stroke-width", kind === "glow" ? "4" : "3");
  rect.setAttribute("pointer-events", "none");
  rect.setAttribute("aria-hidden", "true");
  (rect as any).style && Object.assign((rect as any).style, { transformBox: "fill-box", transformOrigin: "center" });
  group.appendChild(rect);
  return rect;
}

/**
 * Play one effect on a note. Answers whether anything was drawn: false for a note with no SVG group (the legacy
 * shape, a note already gone), or a shake when motion is reduced.
 */
export function playNodeEffect(node: EffectTarget | null | undefined, kind: NodeEffectKind, opts: NodeEffectOptions = {}): boolean {
  const group = node?.svgGroup?.node;
  if (!group || typeof (group as any).appendChild !== "function") return false;
  if (!(kind in DEFAULT_MS) || PATH_EFFECTS.includes(kind)) return false;
  const still = prefersReducedMotion();
  const w = Number(node?.options?.width) || 0;
  const h = Number(node?.options?.height) || 0;
  if (w <= 0 || h <= 0) return false;
  const radius = Math.min(Number(node?.options?.borderRadius) || 6, Math.min(w, h) / 2);
  const ms = Math.min(2400, Math.max(120, opts.duration ?? DEFAULT_MS[kind]));
  const color = opts.color ?? EFFECT_COLORS[kind];

  if (kind === "shake") {
    if (still) return false;
    const el = group as any;
    if (typeof el.animate !== "function") return false;
    // The individual `translate` property composes with the group's own transform (its place on the canvas).
    try {
      el.animate(
        [{ translate: "0 0" }, { translate: "-6px 0" }, { translate: "5px 0" }, { translate: "-3px 0" }, { translate: "2px 0" }, { translate: "0 0" }],
        { duration: ms, easing: "ease-out" }
      );
    } catch {
      return false;
    }
    return true;
  }

  const rect = overlay(group, w, h, radius, color, kind);
  if (!rect) return false;
  const done = () => rect.remove();
  const animate = (rect as any).animate;
  if (still || typeof animate !== "function") {
    // A calm, still state: the outline shows for a moment and goes.
    rect.setAttribute("fill-opacity", "0");
    setTimeout(done, Math.min(ms, 900));
    return true;
  }
  const frames =
    kind === "glow"
      ? [{ opacity: 0, strokeWidth: 2 }, { opacity: 1, strokeWidth: 6, offset: 0.35 }, { opacity: 0.9, strokeWidth: 4, offset: 0.7 }, { opacity: 0, strokeWidth: 3 }]
      : kind === "pulse"
        ? [{ opacity: 0.9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.04)" }]
        : [{ opacity: 0.95, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.18)" }];
  try {
    const run = animate.call(rect, frames, { duration: ms, easing: "cubic-bezier(.2,.7,.3,1)" });
    if (run && "onfinish" in run) run.onfinish = done;
  } catch {
    /* An engine that can't animate this: the outline goes after its time. */
  }
  // Removed after its time whatever happens to the animation (a tab in the background never finishes one).
  setTimeout(done, ms + 80);
  return true;
}

/** What playPathEffect needs of a slate: its notes by id (with their place on the canvas). */
export interface PathEffectSlate {
  nodes?: { one?: (id: string) => any; allNodes?: any[] } | null;
}

const centerOf = (node: any) => ({
  x: (Number(node?.options?.x) || 0) + (Number(node?.options?.width) || 0) / 2,
  y: (Number(node?.options?.y) || 0) + (Number(node?.options?.height) || 0) / 2,
});
const drawable = (node: any) => Boolean(node?.svgGroup?.node) && Number(node?.options?.width) > 0 && Number(node?.options?.height) > 0;

/** The connector's drawn path (core/Connector marks it with data-connection-id), searched from any note's SVG root. */
function connectorPath(slate: PathEffectSlate, id: string): SVGPathElement | null {
  const nodes: any[] = slate.nodes?.allNodes ?? [];
  for (const node of nodes) {
    const root: any = node?.svgGroup?.node?.ownerSVGElement ?? node?.svgGroup?.node?.ownerDocument;
    if (!root?.querySelectorAll) continue;
    for (const el of Array.from(root.querySelectorAll("[data-connection-id]")) as Element[]) {
      if (el.getAttribute("data-connection-id") !== id) continue;
      const path = el.tagName.toLowerCase() === "path" ? el : el.querySelector("path");
      if (path) return path as SVGPathElement;
    }
    return null;
  }
  return null;
}

/**
 * Play an effect across several notes: flow along a connector (`id` is its connection id, or a note's with `to`),
 * travel along `[id, ...path]` or a sweep over them. Answers whether anything was drawn. With less motion asked for,
 * the end note shows one still glow instead. Never saved; every element carries EFFECT_ATTR and goes on its own.
 */
export function playPathEffect(slate: PathEffectSlate | null | undefined, id: string, kind: NodeEffectKind, opts: NodeEffectOptions = {}): boolean {
  if (!slate || !PATH_EFFECTS.includes(kind) || typeof id !== "string") return false;
  const one = (key: string) => slate.nodes?.one?.(key) ?? null;
  const still = prefersReducedMotion();
  const color = opts.color ?? EFFECT_COLORS[kind];

  if (kind === "flow") {
    const lineId = opts.to ? `${id}->${opts.to}` : id;
    const line = connectorPath(slate, lineId);
    const endId = opts.to ?? line?.closest?.("[data-target-node-id]")?.getAttribute("data-target-node-id") ?? line?.getAttribute?.("data-target-node-id") ?? null;
    const end = endId ? one(endId) : null;
    if (still || !line || typeof (line as any).getAttribute !== "function") return end ? playNodeEffect(end, "glow", { color }) : false;
    const d = line.getAttribute("d");
    const parent = line.parentNode as Element | null;
    if (!d || !parent?.appendChild) return end ? playNodeEffect(end, "glow", { color }) : false;
    const ms = Math.min(2400, Math.max(120, opts.duration ?? DEFAULT_MS.flow));
    const dash = line.ownerDocument!.createElementNS(SVG_NS, "path") as SVGPathElement;
    dash.setAttribute(EFFECT_ATTR, "flow");
    dash.setAttribute("d", d);
    dash.setAttribute("fill", "none");
    dash.setAttribute("stroke", color);
    dash.setAttribute("stroke-width", String(Math.max(3, Number(line.getAttribute("stroke-width")) || 3) + 1));
    dash.setAttribute("stroke-linecap", "round");
    dash.setAttribute("stroke-dasharray", "10 14");
    dash.setAttribute("pointer-events", "none");
    dash.setAttribute("aria-hidden", "true");
    parent.appendChild(dash);
    const done = () => dash.remove();
    try {
      const run = (dash as any).animate?.([{ strokeDashoffset: 96, opacity: 0.2 }, { strokeDashoffset: 48, opacity: 1, offset: 0.4 }, { strokeDashoffset: 0, opacity: 0 }], { duration: ms, easing: "linear" });
      if (run && "onfinish" in run) run.onfinish = done;
    } catch { /* the dashes stay still for their time */ }
    setTimeout(done, ms + 80);
    if (end) setTimeout(() => playNodeEffect(end, "pulse", { color }), Math.round(ms * 0.6));
    return true;
  }

  const ids = [id, ...(Array.isArray(opts.path) ? opts.path : [])];
  const notes = ids.map(one).filter(drawable);
  if (!notes.length) return false;
  const last = notes[notes.length - 1];
  // Less motion: the end of the path, lit once and still.
  if (still || notes.length === 1) return playNodeEffect(last, "glow", { color });
  const whole = Math.min(4800, Math.max(240, opts.duration ?? DEFAULT_MS[kind]));
  const step = whole / notes.length;

  if (kind === "sweep") {
    const lit = (node: any) => playNodeEffect(node, "glow", { color, duration: Math.max(400, step * 2) });
    lit(notes[0]);
    notes.slice(1).forEach((node, i) => setTimeout(() => lit(node), Math.round((i + 1) * step)));
    return true;
  }

  // travel: a dot in the canvas (the notes' own parent group, world units), from center to center.
  const host = notes[0].svgGroup.node.parentNode as Element | null;
  const doc = notes[0].svgGroup.node.ownerDocument;
  if (!host?.appendChild || !doc?.createElementNS) return playNodeEffect(last, "glow", { color });
  const points = notes.map(centerOf);
  const dot = doc.createElementNS(SVG_NS, "circle") as SVGCircleElement;
  dot.setAttribute(EFFECT_ATTR, "travel");
  dot.setAttribute("r", "11");
  dot.setAttribute("cx", String(points[0].x));
  dot.setAttribute("cy", String(points[0].y));
  dot.setAttribute("fill", color);
  dot.setAttribute("stroke", "#ffffff");
  dot.setAttribute("stroke-width", "3");
  dot.setAttribute("pointer-events", "none");
  dot.setAttribute("aria-hidden", "true");
  host.appendChild(dot);
  const done = () => dot.remove();
  const frames = points.map((p, i) => ({ transform: `translate(${p.x - points[0].x}px, ${p.y - points[0].y}px)`, offset: i / (points.length - 1) }));
  try {
    const run = (dot as any).animate?.(frames, { duration: whole, easing: "ease-in-out" });
    if (run && "onfinish" in run) run.onfinish = done;
  } catch { /* the dot shows at the start for its time */ }
  // Each note pulses as the dot passes it; the last one glows.
  notes.slice(1).forEach((node, i) => setTimeout(() => playNodeEffect(node, i === notes.length - 2 ? "glow" : "pulse", { color }), Math.round(((i + 1) / (notes.length - 1)) * whole)));
  setTimeout(done, whole + 80);
  return true;
}
