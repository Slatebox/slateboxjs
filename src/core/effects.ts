// Small, transient feedback on a note (Slatebox Learn, and any smart component that takes a contribution): a ripple
// as a chip lands, a pulse on the lane it landed in, a glow on a right answer, a gentle shake on one that is not.
// Drawn inside the note's own group (its local frame: 0,0 to width,height) and gone on their own; never saved, never
// part of the slate. Someone who asks their system for less motion gets a calm, still outline for a moment instead
// (glow, ripple and pulse) and nothing for a shake.
//
// Three more play across several notes (flow, travel, sweep): core/pathEffects.ts, its own chunk, fetched the first
// time one plays.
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

export const SVG_NS = "http://www.w3.org/2000/svg";
export const EFFECT_COLORS = Object.freeze({ ripple: "#2d6cdf", pulse: "#2d6cdf", glow: "#2e7d32", shake: "#c62828" });
const DEFAULT_MS: Partial<Record<NodeEffectKind, number>> = { ripple: 520, pulse: 420, glow: 1100, shake: 380 };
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
  const ms = Math.min(2400, Math.max(120, opts.duration ?? DEFAULT_MS[kind]!));
  const color = opts.color ?? EFFECT_COLORS[kind as keyof typeof EFFECT_COLORS];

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
