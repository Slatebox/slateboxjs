/**
 * alignGuides.ts - alignment guides ("smart guides") while notes are dragged.
 *
 * While a note (or a selection of notes) is dragged, thin dashed lines show where its left, center or right lines up
 * with another note's left, center or right, and likewise its top, middle or bottom. With the slate's snap to objects
 * on (viewPort.snapToObjects, "Snap to neighbors"), the drag also snaps to that line when it is within a few screen
 * pixels; with it off, the same guides show within that reach but the note is not pulled over. Holding Alt (Option) while dragging
 * turns both off for that move. viewPort.alignmentGuides: false turns the guides off for a slate (they are on unless
 * a host says otherwise). The guides are local drawing only: never broadcast, saved or undone.
 *
 * Slatebox v1 drew the same thing (src/node/gridLines.js: dashed lines on a note's outer edges, shown within 100 units
 * and snapped within 20, stroke contrasted with the background). This one also lines up centers, works in screen
 * pixels at any zoom, measures rotated notes by their bounding boxes and moves a whole selection as one box.
 *
 * Its own chunk, fetched on a note's first drag (Node.ts), so a slate's first load carries none of it. Until it has
 * arrived the drag snaps to the grid only. Per drag, the other notes near the view are measured once, into sorted
 * stops; each move then binary-searches them, and at most six lines are drawn (reused, never re-created per move).
 */
import { whiteOrBlack } from "../utils";

/** How close, in screen pixels, a dragged note snaps to (or shows) a guide. A finger gets a little more. */
export const GUIDE_TOLERANCE_PX = 6;
export const GUIDE_TOLERANCE_TOUCH_PX = 10;

/** An axis-aligned box: left, top, right, bottom, in world units. */
export interface GuideBox { l: number; t: number; r: number; b: number }

/** The stops along one axis (every box's start, center and end), sorted, with the box each came from. */
export interface GuideAxis { v: Float64Array; box: Int32Array }
export interface GuideIndex { boxes: GuideBox[]; x: GuideAxis; y: GuideAxis }

/** One guide line in world units: vertical lines have x1 === x2, horizontal ones y1 === y2. */
export interface GuideLine { x1: number; y1: number; x2: number; y2: number }

/** The bounding box of a note drawn at (x, y), w by h, rotated `angle` degrees about its center. */
export function rotatedBox(x: number, y: number, w: number, h: number, angle = 0): GuideBox {
  if (!angle) return { l: x, t: y, r: x + w, b: y + h };
  const a = (angle * Math.PI) / 180;
  const c = Math.abs(Math.cos(a));
  const s = Math.abs(Math.sin(a));
  const hx = (w * c + h * s) / 2;
  const hy = (w * s + h * c) / 2;
  const cx = x + w / 2;
  const cy = y + h / 2;
  return { l: cx - hx, t: cy - hy, r: cx + hx, b: cy + hy };
}

const axis = (boxes: GuideBox[], lo: "l" | "t", hi: "r" | "b"): GuideAxis => {
  const stops: Array<[number, number]> = [];
  boxes.forEach((bx, i) => stops.push([bx[lo], i], [(bx[lo] + bx[hi]) / 2, i], [bx[hi], i]));
  stops.sort((p, q) => p[0] - q[0]);
  return { v: Float64Array.from(stops, (p) => p[0]), box: Int32Array.from(stops, (p) => p[1]) };
};

/** Index boxes for the guide search: each one's left, center and right (top, middle, bottom), sorted. */
export function buildGuideIndex(boxes: GuideBox[]): GuideIndex {
  return { boxes, x: axis(boxes, "l", "r"), y: axis(boxes, "t", "b") };
}

/** The first stop at or above `v` (binary search). */
export const lowerBound = (stops: Float64Array, v: number): number => {
  let lo = 0;
  let hi = stops.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (stops[mid] < v) lo = mid + 1;
    else hi = mid;
  }
  return lo;
};

/**
 * The nearest stop to any of `mine` (a moving box's three values on one axis) strictly within `tol`: the shift that
 * lines them up, or null when nothing is that close.
 */
export function nearestStop(ax: GuideAxis, mine: number[], tol: number): number | null {
  let best: number | null = null;
  let bestD = tol;
  for (const m of mine) {
    for (let i = lowerBound(ax.v, m - tol); i < ax.v.length && ax.v[i] < m + tol; i++) {
      const d = Math.abs(ax.v[i] - m);
      if (d < bestD) {
        bestD = d;
        best = ax.v[i] - m;
      }
    }
  }
  return best;
}

/**
 * The guide lines for a box where it is: one per value of the box (start, center, end on each axis) that a stop meets
 * within `eps`, drawn on that nearest stop (the other note's own line) and reaching from the box to the farthest note
 * that lines up on it. At most three a direction.
 */
export function guideLines(index: GuideIndex, box: GuideBox, eps: number): GuideLine[] {
  const lines: GuideLine[] = [];
  const along = (ax: GuideAxis, mine: number[], vertical: boolean) => {
    for (const m of mine) {
      let at: number | null = null;
      let bestD = Infinity;
      for (let i = lowerBound(ax.v, m - eps); i < ax.v.length && ax.v[i] <= m + eps; i++) {
        const d = Math.abs(ax.v[i] - m);
        if (d < bestD) {
          bestD = d;
          at = ax.v[i];
        }
      }
      if (at === null) continue;
      let lo = vertical ? box.t : box.l;
      let hi = vertical ? box.b : box.r;
      for (let i = lowerBound(ax.v, at - 0.01); i < ax.v.length && ax.v[i] <= at + 0.01; i++) {
        const o = index.boxes[ax.box[i]];
        lo = Math.min(lo, vertical ? o.t : o.l);
        hi = Math.max(hi, vertical ? o.b : o.r);
      }
      lines.push(vertical ? { x1: at, y1: lo, x2: at, y2: hi } : { x1: lo, y1: at, x2: hi, y2: at });
    }
  };
  along(index.x, [box.l, (box.l + box.r) / 2, box.r], true);
  along(index.y, [box.t, (box.t + box.b) / 2, box.b], false);
  return lines;
}

/**
 * Where a box dragged to `box` goes: shifted on each axis to the nearest guide within `tol` (world units), and the
 * shift taken (0 where nothing was close). `snapped` says, per axis, whether a guide took it.
 */
export function snapBox(index: GuideIndex, box: GuideBox, tol: number): { dx: number; dy: number; snappedX: boolean; snappedY: boolean } {
  const sx = nearestStop(index.x, [box.l, (box.l + box.r) / 2, box.r], tol);
  const sy = nearestStop(index.y, [box.t, (box.t + box.b) / 2, box.b], tol);
  return { dx: sx ?? 0, dy: sy ?? 0, snappedX: sx !== null, snappedY: sy !== null };
}

interface SnapRect { x: number; y: number; width: number; height: number }

/**
 * Smart-align a rect to a set of neighbor rects: the position where the rect's nearest edge or center lines up with a
 * neighbor's, within `threshold` units; unchanged when nothing is close. (The drag's own snap is snapBox, in screen
 * pixels; this keeps the plain form.)
 */
export function snapRectToNeighbors(rect: SnapRect, others: SnapRect[], threshold = 8): { x: number; y: number } {
  const index = buildGuideIndex(others.map((o) => rotatedBox(o.x, o.y, o.width, o.height)));
  const s = snapBox(index, rotatedBox(rect.x, rect.y, rect.width, rect.height), threshold);
  return { x: rect.x + s.dx, y: rect.y + s.dy };
}

// ─── The drag session ───────────────────────────────────────────────

interface Session {
  /** Off for this drag: a view-only slate, a presentation, or a host that turned the guides off. */
  on: boolean;
  index: GuideIndex;
  /** The moving notes' joint box, relative to the dragged note's own (x, y). */
  off: GuideBox;
  group: any;
  lines: any[];
}

const sessions = new WeakMap<object, Session>();

const boxOf = (n: any, x = n.options?.x ?? 0, y = n.options?.y ?? 0): GuideBox =>
  rotatedBox(x, y, n.options?.width || 0, n.options?.height || 0, n.options?.rotate?.rotationAngle || 0);

function begin(node: any): Session {
  const slate = node.slate;
  const vp = slate.options?.viewPort ?? {};
  const on =
    vp.alignmentGuides !== false && !slate.isReadOnly?.() && !slate.presentation?.isPresenting?.();
  const from = node.preDragPosition ?? { x: node.options.x ?? 0, y: node.options.y ?? 0 };
  const moving = new Set<any>([node]);
  const own = boxOf(node, from.x, from.y);
  const off = { l: own.l - from.x, t: own.t - from.y, r: own.r - from.x, b: own.b - from.y };
  for (const sib of node._groupDragSiblings ?? []) {
    moving.add(sib.node);
    const bx = boxOf(sib.node, sib.x, sib.y);
    off.l = Math.min(off.l, bx.l - from.x);
    off.t = Math.min(off.t, bx.t - from.y);
    off.r = Math.max(off.r, bx.r - from.x);
    off.b = Math.max(off.b, bx.b - from.y);
  }
  const boxes: GuideBox[] = [];
  if (on) {
    // Only the notes in or near the view: a guide to a note far off screen helps no one, and a course has hundreds.
    let vb: any = null;
    try {
      vb = slate.canvas?.viewbox?.();
    } catch {
      /* no view yet: every note counts */
    }
    const m = vb ? Math.max(vb.width, vb.height) : 0;
    for (const n of slate.nodes?.allNodes ?? []) {
      if (moving.has(n) || !n?.options) continue;
      const bx = boxOf(n);
      if (vb && (bx.r < vb.x - m || bx.l > vb.x + vb.width + m || bx.b < vb.y - m || bx.t > vb.y + vb.height + m)) continue;
      boxes.push(bx);
    }
  }
  const s: Session = { on, index: buildGuideIndex(boxes), off, group: null, lines: [] };
  sessions.set(node, s);
  return s;
}

/** Whether the slate's own color is a dark one. */
export const darkSlate = (slate: any): boolean => {
  const bg = slate.options?.containerStyle?.backgroundColor;
  return /^#[0-9a-f]{3,6}$/i.test(bg || "") && whiteOrBlack(bg) === "#ffffff";
};

/** A guide reads on any background: magenta on a light slate (apart from the selection's blue), pink on a dark one. */
export const guideColor = (dark: boolean): string => (dark ? "#ff6fae" : "#e5177b");

function draw(slate: any, s: Session, lines: GuideLine[], zoom: number): void {
  if (!lines.length && !s.group) return;
  if (!s.group) {
    const canvas = slate.canvas;
    if (!canvas?.group) return;
    s.group = canvas.group().attr({ "pointer-events": "none", "data-sb-guides": "" });
  }
  s.group.front?.();
  const color = guideColor(darkSlate(slate));
  const w = 1 / zoom;
  lines.slice(0, 6).forEach((ln, i) => {
    let el = s.lines[i];
    if (!el) el = s.lines[i] = s.group.line(0, 0, 0, 0).attr({ "data-sb-guide": "" });
    el.attr({
      x1: ln.x1,
      y1: ln.y1,
      x2: ln.x2,
      y2: ln.y2,
      stroke: color,
      "stroke-width": w,
      "stroke-dasharray": `${4 * w} ${3 * w}`,
      display: null,
    });
  });
  for (let i = lines.length; i < s.lines.length; i++) s.lines[i].attr("display", "none");
}

/**
 * Where the dragged note goes for a pointer that would put it at (x, y): snapped to a guide on each axis that is within
 * a few screen pixels (when the slate snaps to objects), else to the grid (when it snaps to the grid), and the guides
 * within that reach of where it lands drawn (whether or not it snaps). A session starts with the first move of a drag and ends with end().
 */
export function place(node: any, x: number, y: number, event?: any): { x: number; y: number } {
  const slate = node.slate;
  const grid = slate.grid?.snapPoint?.(x, y) ?? { x, y };
  const s = sessions.get(node) ?? begin(node);
  const src = event?.detail?.event ?? event;
  if (!s.on || src?.altKey) {
    draw(slate, s, [], 1);
    return grid;
  }
  const zoom = slate.getZoom?.() || 1;
  const snap = !!slate.options?.viewPort?.snapToObjects;
  const touch = typeof src?.type === "string" && src.type.indexOf("touch") === 0;
  const tol = (touch ? GUIDE_TOLERANCE_TOUCH_PX : GUIDE_TOLERANCE_PX) / zoom;
  const at = (px: number, py: number): GuideBox => ({ l: px + s.off.l, t: py + s.off.t, r: px + s.off.r, b: py + s.off.b });
  let px = grid.x;
  let py = grid.y;
  if (snap) {
    // A guide within reach wins on its axis; elsewhere the grid (if it snaps) decides.
    const hit = snapBox(s.index, at(x, y), tol);
    if (hit.snappedX) px = x + hit.dx;
    if (hit.snappedY) py = y + hit.dy;
  }
  // Without snapping, the guides still show within the same reach (on the other note's line, as v1 did), so a slate
  // with snap to objects off (agent-built ones, the engine default) gets them too; the note just is not pulled over.
  draw(slate, s, guideLines(s.index, at(px, py), snap ? 0.01 : tol), zoom);
  return { x: px, y: py };
}

/** Hide the guides (a drag back within the click slop) without ending the drag. */
export function hide(node: any): void {
  const s = sessions.get(node);
  if (s) draw(node.slate, s, [], 1);
}

/** The drag is over: the guides go, and the next drag measures again. */
export function end(node: any): void {
  const s = sessions.get(node);
  sessions.delete(node);
  s?.group?.remove?.();
}
