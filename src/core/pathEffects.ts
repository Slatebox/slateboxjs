// Effects that play across several notes (round 2: a flow running, a packet travelling a pipeline, a branch lit up):
//   - flow: dashes run along a connector, from its first note to its second (drawn in the line's own group);
//   - travel: a dot runs from note to note along a path, and the last note glows as it arrives;
//   - sweep: a glow passes along notes one after another, root to tip.
// With less motion asked for, each is one still glow on its end note. Its own chunk, apart from the one-note effects
// (core/effects.ts): a slate fetches it the first time a path effect plays (Slate.effect), so neither a plain slate nor
// the first one-note effect carries it.
import { prefersReducedMotion } from "./DragPolicy";
import { EFFECT_ATTR, PATH_EFFECTS, SVG_NS, playNodeEffect, type NodeEffectKind, type NodeEffectOptions } from "./effects";

const DEFAULT_MS: Record<string, number> = { flow: 1400, travel: 1800, sweep: 1600 };
/** Each path effect's color when none is given. */
export const PATH_EFFECT_COLORS = Object.freeze({ flow: "#2d6cdf", travel: "#f59e0b", sweep: "#2e7d32" } as Record<string, string>);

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
  const color = opts.color ?? PATH_EFFECT_COLORS[kind];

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
