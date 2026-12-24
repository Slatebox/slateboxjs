/**
 * The rotate knob drawn by svg.select.js for one selected note, and the angle maths
 * behind it.
 *
 * The knob sits just outside the note's top-right corner, so it stays clear of the
 * four connect dots (edge midpoints) and the note's action pill (centred above).
 * When something of the host covers that corner (a side panel such as Ask Slatebox
 * over the canvas's right edge) or it is off screen, the knob goes to the top-left
 * corner instead, so it can always be seen and grabbed.
 * Every size here is in screen pixels: the overlay lives in the root SVG, whose
 * viewBox carries the zoom, so sizes are divided by the root's screen scale and the
 * knob looks the same at every zoom.
 *
 * What a turn shows and what two clicks on the knob do (guides, the angle beside the pointer, straightening) is
 * turning.ts, a chunk of its own that the knob fetches the first time a pointer or the keyboard comes to it.
 */

type Pt = [number, number];
type XY = { x: number; y: number };

// The knob's size table and the zoom relayout live in knobBasics.ts: the slate reads them from the start, while this
// module waits with a selected note's handles (core/resizeRotateLazy.ts in slateboxjs/canvas).
import { KNOB_HIDE_BELOW, KNOB_HIT, KNOB_HIT_SMALL, KNOB_OFFSET, KNOB_OFFSET_SMALL, KNOB_SIZE, KNOB_SIZE_SMALL, KNOB_SMALL_BELOW } from "./knobBasics";
export { KNOB_HIDE_BELOW, KNOB_HIT, KNOB_HIT_SMALL, KNOB_OFFSET, KNOB_OFFSET_SMALL, KNOB_SIZE, KNOB_SIZE_SMALL, KNOB_SMALL_BELOW, relayoutRotateKnobs } from "./knobBasics";

type Turning = typeof import("./turning");
let turning: Turning | null = null;
/** Run `fn` with turning.ts: now when it is here, else once it lands. Without it a note still turns, with no guides. */
export function withTurning(fn?: (m: Turning) => void): void {
  if (turning) return fn?.(turning);
  import("./turning").then((m) => fn?.((turning = m)), () => {});
}

/** Whether this person may turn `node` now: not on a view-only slate, not a locked note, nor one its host holds. */
export const mayTurn = (slate: any, node: any): boolean =>
  !slate?.isReadOnly?.() && !slate?.isCommentOnly?.() && !node.options?.isLocked && slate?.capabilitiesOf?.(node)?.canRotate !== false;

/**
 * Notes are turned or sized by hand, `node` first of them: from the first real move on, no note shows its plug dots. They
 * stand on the slate, not in the note, and would stay where they were (Node.inMotion; a drag does the same).
 */
export function plugsAway(node: any): void {
  const { slate } = node;
  if (!slate || slate._moving === node) return;
  slate._moving = node;
  node.disableConnectionHandles?.();
  node.hideNodeCog?.();
  slate._connHoverOwner?.hideConnectionHandles?.();
}

/**
 * That is over: the selection may draw its dots again, and after it a note still under the pointer gets its own back.
 * `alone`: a turn that ran on its own is; if a hand has taken the note meanwhile, they stay away until that one ends.
 */
export function plugsBack(node: any, alone = false): void {
  const { slate } = node;
  if (alone && (node.isDragging || node.resizeRotate?._interacting)) return;
  if (slate?._moving === node) slate._moving = null;
  queueMicrotask(() => slate?._destroyed || slate?._connHoverOwner?.settleHover?.());
}

/** Say a knob's angle to a screen reader: a slider that has the focus reads out its value when it changes. */
export function sayAngle(el: Element, angle: number): void {
  const a = Math.round(normalizeAngle(angle));
  el.setAttribute("aria-valuemin", "-180");
  el.setAttribute("aria-valuemax", "180");
  el.setAttribute("aria-valuenow", String(a));
  el.setAttribute("aria-valuetext", `${a} degrees`);
}

/** Shift snaps to this step (tldraw, Excalidraw and FigJam all use 15°). */
export const SHIFT_STEP = 15;
/** On touch the angle sticks to a right angle when this close to it. */
export const TOUCH_STICK = 4;

const ICON_D = "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5";
const BLUE = "#2d6cdf";
const BLUE_ACTIVE = "#1f56b8";
const RING = "#c7ccd4";

// A circular arrow with a white halo, so the cursor reads on light and dark canvases.
const CURSOR_SVG =
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
  `<path d="${ICON_D}" stroke="#fff" stroke-width="5"/>` +
  `<path d="${ICON_D}" stroke="#1b1f1d" stroke-width="2"/></svg>`;
export const ROTATE_CURSOR = `url("data:image/svg+xml,${encodeURIComponent(CURSOR_SVG)}") 12 12, grab`;

/** Normalise an angle in degrees to (-180, 180]. */
export function normalizeAngle(deg: number): number {
  let a = deg % 360;
  if (a <= -180) a += 360;
  if (a > 180) a -= 360;
  return a === 0 ? 0 : a; // no -0
}

export interface RotationSnap {
  /** Shift held: snap to multiples of 15°. */
  shift?: boolean;
  /** Coarse pointer (touch): stick to the nearest right angle within 4°. */
  coarse?: boolean;
}

/** The angle a rotate gesture's pointer asks for, before any snap (see rotationFromPointer). */
export function pointerAngle(startAngle: number, centre: XY, grab: XY, p: XY): number {
  const from = Math.atan2(grab.y - centre.y, grab.x - centre.x);
  const to = Math.atan2(p.y - centre.y, p.x - centre.x);
  return startAngle + ((to - from) * 180) / Math.PI;
}

/**
 * The note's absolute angle for a pointer position during a rotate gesture.
 *
 * @param startAngle - the note's angle when the gesture began (degrees)
 * @param centre     - the note's centre, in the same space as `grab` and `p`
 * @param grab       - the pointer where the gesture began
 * @param p          - the pointer now
 */
export function rotationFromPointer(
  startAngle: number,
  centre: XY,
  grab: XY,
  p: XY,
  snap: RotationSnap = {},
): number {
  return snapAngle(pointerAngle(startAngle, centre, grab, p), snap);
}

/** Apply the snap rules to a raw angle, and normalise it. */
export function snapAngle(raw: number, snap: RotationSnap = {}): number {
  let a = raw;
  if (snap.shift) {
    a = Math.round(a / SHIFT_STEP) * SHIFT_STEP;
  } else {
    const right = Math.round(a / 90) * 90;
    a = snap.coarse && Math.abs(a - right) <= TOUCH_STICK ? right : Math.round(a);
  }
  return normalizeAngle(a);
}

/**
 * Where the knob goes, in overlay units: outside the top-right corner, offset
 * along the note's own top edge and its outward normal, so it turns with the note.
 *
 * @param points - svg.select's eight handle points (lt, t, rt, r, rb, b, lb, l)
 * @param scale  - screen px per overlay unit
 * @param side   - "right" (the default) for the top-right corner, "left" for the
 *                 top-left one (where the right corner is covered)
 */
export function rotateKnobPosition(points: Pt[], scale: number, offset = KNOB_OFFSET, side: KnobSide = "right"): Pt | null {
  const lt = points?.[0], rt = points?.[2], rb = points?.[4];
  if (!lt || !rt || !rb) return null;
  const s = scale > 0 && Number.isFinite(scale) ? scale : 1;
  const unit = (a: Pt, b: Pt): Pt => {
    const dx = a[0] - b[0], dy = a[1] - b[1];
    const len = Math.hypot(dx, dy);
    return len > 1e-9 ? [dx / len, dy / len] : [0, 0];
  };
  let along = unit(rt, lt);
  let up = unit(rt, rb);
  // A collapsed box (zero width or height): fall back to screen axes.
  if (!along[0] && !along[1]) along = [1, 0];
  if (!up[0] && !up[1]) up = [-along[1], along[0]] as Pt;
  const d = offset / s;
  const pos: Pt =
    side === "left"
      ? [lt[0] + (up[0] - along[0]) * d, lt[1] + (up[1] - along[1]) * d]
      : [rt[0] + (along[0] + up[0]) * d, rt[1] + (along[1] + up[1]) * d];
  return Number.isFinite(pos[0]) && Number.isFinite(pos[1]) ? pos : null;
}

/** Which top corner of the note the knob sits outside. */
export type KnobSide = "right" | "left";

/**
 * The corner for the knob: the top-right one unless something covers it there
 * (or it is off screen) and the top-left one is clear. `clearAt(side)` says how
 * many of the knob's sample points are clear on that side, out of `of`; when
 * neither side is wholly clear, the side with more clear points wins, the right
 * one on a tie.
 */
export function chooseKnobSide(clearAt: (side: KnobSide) => number, of: number): KnobSide {
  const right = clearAt("right");
  if (right >= of) return "right";
  const left = clearAt("left");
  return left > right ? "left" : "right";
}

/**
 * How many of the points (client px) show the slate itself, not something laid
 * over it: inside the window, and the topmost element there is inside `canvas`
 * (the slate's own drawing). A host panel over the canvas, the bird's-eye view, or
 * the canvas clipped under a panel beside it, makes a point not clear.
 */
export function clearPoints(points: XY[], canvas: Element | null | undefined): number {
  if (typeof document === "undefined" || typeof document.elementFromPoint !== "function" || !canvas) return points.length;
  const vw = window.innerWidth || 0;
  const vh = window.innerHeight || 0;
  let clear = 0;
  for (const p of points) {
    if (!(p.x >= 0 && p.y >= 0 && p.x <= vw && p.y <= vh)) continue;
    const top = document.elementFromPoint(p.x, p.y);
    if (top && canvas.contains(top)) clear += 1;
  }
  return clear;
}

export interface KnobMetrics {
  visible: boolean;
  size: number;
  hit: number;
  offset: number;
}

/**
 * How big the knob is for a note whose shorter side is `shortSidePx` on screen: none
 * under 24px (the knob would be bigger than the note), the small knob under 48px,
 * otherwise the full 28px knob. With a finger (`coarse`) the knob keeps its full
 * size and 44px target until it goes, so it stays easy to hit.
 */
export function knobMetrics(shortSidePx: number, coarse = false): KnobMetrics {
  const side = Number.isFinite(shortSidePx) ? shortSidePx : Infinity;
  if (side < KNOB_HIDE_BELOW) return { visible: false, size: 0, hit: 0, offset: 0 };
  if (side < KNOB_SMALL_BELOW && !coarse)
    return { visible: true, size: KNOB_SIZE_SMALL, hit: KNOB_HIT_SMALL, offset: KNOB_OFFSET_SMALL };
  return { visible: true, size: KNOB_SIZE, hit: KNOB_HIT, offset: KNOB_OFFSET };
}

/** The shorter side of the box, in screen px, from svg.select's handle points. */
export function shortSidePx(points: Pt[], scale: number): number {
  const lt = points?.[0], rt = points?.[2], rb = points?.[4];
  if (!lt || !rt || !rb) return Infinity;
  const s = scale > 0 && Number.isFinite(scale) ? scale : 1;
  return Math.min(Math.hypot(rt[0] - lt[0], rt[1] - lt[1]), Math.hypot(rb[0] - rt[0], rb[1] - rt[1])) * s;
}

/** True when the device's main pointer is a finger. */
function coarsePointer(): boolean {
  try {
    return typeof window !== "undefined" && !!window.matchMedia?.("(pointer: coarse)").matches;
  } catch {
    return false;
  }
}

/** Screen px per overlay unit for an svg.select handler (the root SVG's zoom). */
function overlayScale(handler: any): number {
  try {
    const m = handler?.el?.root?.()?.screenCTM?.();
    const s = m ? Math.hypot(m.a, m.b) : 1;
    return s > 0 && Number.isFinite(s) ? s : 1;
  } catch {
    return 1;
  }
}

/**
 * svg.select `createRot`: a transparent 44px hit target (a rect, so the group still
 * holds exactly one circle), the 28px white knob and a circular-arrow icon. Styles
 * are inline because the host may load the JS without slateboxjs.css.
 */
export function createRotateKnob(group: any) {
  group.rect(KNOB_HIT, KNOB_HIT).addClass("svg_select_handle_rot_hit").attr({
    fill: "#fff",
    "fill-opacity": 0.001,
    stroke: "none",
    "pointer-events": "all",
  });
  group.circle(KNOB_SIZE).addClass("svg_select_handle_rot_knob").attr({
    fill: "#fff",
    stroke: RING,
    "stroke-width": 1,
    "pointer-events": "all",
  });
  group.path(ICON_D).addClass("svg_select_handle_rot_icon").attr({
    fill: "none",
    stroke: BLUE,
    "stroke-width": 2.6,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "pointer-events": "none",
  });
  const el = group.node as SVGGElement;
  el.style.cursor = ROTATE_CURSOR;
  el.style.filter = "drop-shadow(0 1px 2px rgba(0,0,0,.28))";
  el.setAttribute("data-rotate-knob", "");
  el.setAttribute("aria-label", "Rotate");
  el.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "title")).textContent = "Drag to rotate. Double-click to straighten.";
  const paint = () => {
    const state = el.getAttribute("data-state");
    const knob = el.querySelector("circle");
    const icon = el.querySelector("path");
    knob?.setAttribute("fill", state === "active" ? BLUE_ACTIVE : state === "hover" ? BLUE : "#fff");
    knob?.setAttribute("stroke", state ? BLUE_ACTIVE : RING);
    icon?.setAttribute("stroke", state ? "#fff" : BLUE);
  };
  (el as any).__paintKnob = paint;
  // The system's own double click counts too, for a person whose clicks are set slower than ours (tapped, turning.ts).
  // Nothing under the knob hears of it.
  el.addEventListener("dblclick", (e) => {
    e.stopPropagation();
    (el as any).__twice = true;
  });
  el.addEventListener("focus", () => withTurning());
  el.addEventListener("pointerenter", () => {
    withTurning();
    if (el.getAttribute("data-state") !== "active") el.setAttribute("data-state", "hover");
    paint();
    (group as any).__relayout?.();
  });
  el.addEventListener("pointerleave", () => {
    if (el.getAttribute("data-state") !== "active") el.removeAttribute("data-state");
    paint();
    (group as any).__relayout?.();
  });
}

/**
 * svg.select `updateRot` (called with `this` = the select handler): place and size
 * the knob for the current geometry and zoom. The plugin's own rotation point
 * (20 units above top-centre) is ignored.
 */
export function updateRotateKnob(this: any, group: any, _rotPoint: Pt, points: Pt[]) {
  layoutRotateKnob(group, points, overlayScale(this));
  const relayout = () => updateRotateKnob.call(this, group, _rotPoint, points);
  (group as any).__relayout = relayout;
  (group.node as any).__relayout = relayout; // for Slate's relayoutRotateKnobs on zoom
}

/**
 * Place and size a knob (from createRotateKnob) for a box's eight handle points
 * (lt, t, rt, r, rb, b, lb, l, in the group's own units) at `s` screen px per unit.
 * Used for one note (svg.select) and for a multi-note selection (Slate).
 */
export function layoutRotateKnob(group: any, points: Pt[], s: number) {
  const el = group.node as SVGGElement;
  const m = knobMetrics(shortSidePx(points, s), coarsePointer());
  // The SVG attribute, not style.display: a governed note hides the knob through
  // style.display, and that must keep winning.
  if (!m.visible) {
    el.setAttribute("display", "none");
    el.setAttribute("data-knob-size", "0");
    return;
  }
  el.removeAttribute("display");
  el.setAttribute("data-knob-size", String(m.size));
  // The side is kept while the knob is held, so it never jumps from under the pointer.
  const held = el.getAttribute("data-state") === "active";
  const side: KnobSide = held && el.getAttribute("data-knob-side") === "left" ? "left" : held ? "right" : knobSide(el, points, s, m);
  el.setAttribute("data-knob-side", side);
  const pos = rotateKnobPosition(points, s, m.offset, side);
  if (!pos) return;
  const [cx, cy] = pos;
  const grow = el.getAttribute("data-state") ? 1.1 : 1;
  const hit = group.findOne?.("rect");
  const knob = group.findOne?.("circle");
  const icon = group.findOne?.("path");
  const h = m.hit / s;
  hit?.attr({ x: cx - h / 2, y: cy - h / 2, width: h, height: h, rx: h / 2, ry: h / 2 });
  knob?.attr({ cx, cy, r: (m.size * grow) / 2 / s, "stroke-width": 1 / s });
  // The icon is drawn in lucide's 24-unit box, at 4/7 of the knob (16px on the 28px knob).
  const k = ((m.size * 4) / 7) * grow / 24 / s;
  icon?.attr({ transform: `translate(${cx - 12 * k} ${cy - 12 * k}) scale(${k})` });
}

/**
 * The corner where the knob can be seen: its centre and the four edge points of
 * its circle, mapped to the screen, are checked against what the page draws there.
 */
function knobSide(el: SVGGElement, points: Pt[], s: number, m: KnobMetrics): KnobSide {
  try {
    const ctm = (el as any).getScreenCTM?.() as DOMMatrix | null;
    // The slate's own drawing: the outermost <svg> (notes nest their own).
    let canvas = (el as any).ownerSVGElement as SVGSVGElement | null;
    while (canvas?.ownerSVGElement) canvas = canvas.ownerSVGElement;
    if (!ctm || !canvas) return "right";
    const r = m.size / 2;
    const samples = (side: KnobSide) => {
      const pos = rotateKnobPosition(points, s, m.offset, side);
      if (!pos) return [];
      const x = ctm.a * pos[0] + ctm.c * pos[1] + ctm.e;
      const y = ctm.b * pos[0] + ctm.d * pos[1] + ctm.f;
      return [{ x, y }, { x: x - r, y }, { x: x + r, y }, { x, y: y - r }, { x, y: y + r }];
    };
    return chooseKnobSide((side) => clearPoints(samples(side), canvas), 5);
  } catch {
    return "right";
  }
}

/** Client coordinates of a mouse or touch event (touch end uses changedTouches). */
export function clientPoint(ev: any): XY | null {
  const t = ev?.touches?.[0] ?? ev?.changedTouches?.[0];
  const src = t ?? ev;
  const x = src?.clientX, y = src?.clientY;
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
}
