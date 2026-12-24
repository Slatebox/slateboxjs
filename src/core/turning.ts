/**
 * turning.ts - what turning notes by their rotate knob (RotateKnob.ts) shows and does beyond the turn itself:
 *
 * - Guides, in the look of the drag guides (alignGuides.ts). A thin dashed line runs through the middle of what turns
 *   when its angle is 0, 45, 90, 135 … degrees (with Shift: at each 15 degree step), and when it is parallel or square to
 *   another turned note in view, which then carries the same line along its own angle. The drag guides' own lines show
 *   where an edge of the turned box lines up with a neighbor. While one note turns its middle stays put, so a middle that
 *   lines up with a neighbor's says nothing about the angle, and its line would lie where the line of 0 degrees goes: it
 *   is drawn only once the note is square to the page.
 * - A gentle pull to those angles, with the slate's snap to objects on (viewPort.snapToObjects). Only a pointer that
 *   comes by at speed is held (detent), so going slowly reaches every whole degree. With it off the lines show and
 *   nothing pulls; Alt (Option) turns lines and pull off for the moment; viewPort.alignmentGuides: false for the slate.
 *   (A finger keeps the pull to right angles it always had, whatever the switches say.)
 * - The live angle beside the pointer.
 * - Two clicks or taps on the knob, 0 or Home: back to 0 degrees (straighten).
 * - The turn of several notes as one, by pointer and by keyboard. The knob itself is drawn by groupRotate.ts.
 *
 * All of it is this person's own screen only: never sent, saved, exported or undone. Its own chunk, fetched the first time
 * a pointer or the keyboard comes to a knob. The other notes are measured once per turn, into sorted stops and angles;
 * each frame then binary-searches them and draws at most nine lines.
 */
import { buildGuideIndex, darkSlate, guideColor, guideLines, lowerBound, rotatedBox, type GuideBox, type GuideIndex, type GuideLine } from "./alignGuides";
import { v2NodeToV1 } from "./compat";
import { ROTATE_CURSOR, SHIFT_STEP, TOUCH_STICK, clientPoint, mayTurn, normalizeAngle, plugsAway, plugsBack, sayAngle, snapAngle } from "./RotateKnob";

type Pt = { x: number; y: number };
/** A note's own box (before its turn) and its angle. */
export interface TurnedNote extends Pt { width: number; height: number; angle: number }

/** A pointer at speed is held at a guide this many degrees to either side. */
export const STICK = 3;
/** At speed: over this many screen px per millisecond. */
const QUICK = 0.09;
/** An edge of the turned box lines up with a neighbor's within this many screen px (whole degrees rarely meet it dead on). */
const EDGE_PX = 2;
/** How far a line through a note's middle reaches past its box, in screen px. */
const REACH_PX = 36;
/** How long a note takes to straighten. */
const STRAIGHTEN_MS = 240;

const noteOf = ({ options: o }: any): TurnedNote => ({ x: o.x || 0, y: o.y || 0, width: o.width || 0, height: o.height || 0, angle: o.rotate?.rotationAngle || 0 });
const boxOf = (n: TurnedNote): GuideBox => rotatedBox(n.x, n.y, n.width, n.height, n.angle);
const middle = (b: GuideBox): Pt => ({ x: (b.l + b.r) / 2, y: (b.t + b.b) / 2 });
const around = (boxes: GuideBox[]): GuideBox =>
  boxes.reduce((a, b) => ({ l: Math.min(a.l, b.l), t: Math.min(a.t, b.t), r: Math.max(a.r, b.r), b: Math.max(a.b, b.b) }));
/** `p` turned by `deg` about `c`. */
const revolve = (p: Pt, c: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a), dx = p.x - c.x, dy = p.y - c.y;
  return { x: c.x + dx * cos - dy * sin, y: c.y + dx * sin + dy * cos };
};
/** An angle's place within a quarter turn, 0 to 90: two notes there alike are parallel or square to each other. */
const quarter = (deg: number): number => ((deg % 90) + 90) % 90;
const off = (a: number, b: number): number => Math.abs(normalizeAngle(a - b));

// ─── The other notes, measured once per turn ────────────────────────

/** The other notes: their edges and middles (as for a drag), and the turned ones by their angle within a quarter turn. */
export interface Others { edges: GuideIndex; angles: Float64Array; turned: TurnedNote[] }

export function indexOthers(notes: TurnedNote[]): Others {
  // (a note a hair off upright is an upright one, whose angle the guides at 0 and 90 already give)
  const turned = notes.filter((n) => quarter(n.angle) > 0.5 && quarter(n.angle) < 89.5).sort((a, b) => quarter(a.angle) - quarter(b.angle));
  return { edges: buildGuideIndex(notes.map(boxOf)), angles: Float64Array.from(turned, (n) => quarter(n.angle)), turned };
}

/** The angle nearest to `raw` that has a guide: a multiple of 45, or one parallel or square to a turned neighbor. */
export function nearestGuide(others: Others, raw: number): number {
  let best = Math.round(raw / 45) * 45;
  const { angles } = others, n = angles.length, q = quarter(raw), i = lowerBound(angles, q);
  // (the nearest below and above, round the end of the quarter turn)
  for (const k of n ? [(i + n - 1) % n, i % n] : []) {
    const at = raw + quarter(angles[k] - q + 45) - 45;
    if (off(raw, at) < off(raw, best) - 0.01) best = at;
  }
  return best;
}

/** The guide a turn is held at, and how far from it the pointer still is. */
export interface Held { at: number; reach: number }

/**
 * Whether the pointer's angle `raw` is held at the guide `at`, the one nearest to it. A pointer that comes by at speed is
 * held within `reach` degrees until it has gone past them; one that goes slowly only where the guide is its whole degree.
 */
export function detent(held: Held | null, raw: number, at: number, quick: boolean, reach: number): Held | null {
  if (held && off(raw, held.at) <= held.reach) return held;
  const hold = quick ? reach : 0.5;
  return off(raw, at) <= hold ? { at, reach: hold } : null;
}

/** The line along `deg` through `c`, out past `box` (which `c` is in) by `past` on both sides. */
function through(c: Pt, deg: number, box: GuideBox, past: number): GuideLine {
  const a = (deg * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  const half = past + Math.min((box.r - box.l) / 2 / Math.max(Math.abs(cos), 1e-9), (box.b - box.t) / 2 / Math.max(Math.abs(sin), 1e-9));
  return { x1: c.x - cos * half, y1: c.y - sin * half, x2: c.x + cos * half, y2: c.y + sin * half };
}

/** The turned neighbor nearest to `c` that is parallel or square to `deg` (to the whole degree), if any. */
export function alikeTo(others: Others, deg: number, c: Pt): TurnedNote | null {
  const { angles, turned } = others, q = quarter(deg);
  let best: TurnedNote | null = null, near = Infinity;
  for (let i = lowerBound(angles, q - 0.5); i < angles.length && angles[i] <= q + 0.5; i++) {
    const n = turned[i], d = Math.hypot(n.x + n.width / 2 - c.x, n.y + n.height / 2 - c.y);
    if (d < near) [best, near] = [n, d];
  }
  return best;
}

/**
 * The lines to show for what is turned to `angle`: `box` is around it as it lies now, `pivot` what it turns about, `step`
 * the angles that have a line of their own, `px` one screen pixel in the slate's units. `one`: a single note turns.
 */
export function turnLines(others: Others, t: { angle: number; box: GuideBox; pivot: Pt; step: number; px: number; one: boolean }): GuideLine[] {
  const { angle, box, pivot, px } = t, reach = EDGE_PX * px, lines: GuideLine[] = [];
  const upright = off(angle, Math.round(angle / 90) * 90) < 0.01;
  const alike = alikeTo(others, angle, pivot);
  const own = alike || off(angle, Math.round(angle / t.step) * t.step) < 0.01 ? through(pivot, angle, box, REACH_PX * px) : null;
  if (own) lines.push(own);
  if (alike) {
    const b = boxOf(alike);
    lines.push(through(middle(b), alike.angle, b, REACH_PX * px));
  }
  const c = middle(box);
  for (const line of guideLines(others.edges, box, reach)) {
    const flat = line.y1 === line.y2;
    if (Math.abs(flat ? line.y1 - c.y : line.x1 - c.x) <= reach) {
      if (t.one && !upright) continue;
      // The same line as the one through the middle: one line, as long as both.
      if (own && upright && Math.abs(flat ? own.y1 - own.y2 : own.x1 - own.x2) < 0.01 && Math.abs(flat ? line.y1 - pivot.y : line.x1 - pivot.x) <= reach) {
        const [a, b]: ["x1" | "y1", "x2" | "y2"] = flat ? ["x1", "x2"] : ["y1", "y2"];
        const ends = [own[a], own[b], line[a], line[b]];
        own[a] = Math.min(...ends);
        own[b] = Math.max(...ends);
        continue;
      }
    }
    lines.push(line);
  }
  return lines;
}

// ─── The angle beside the pointer ───────────────────────────────────

/**
 * A small dark pill beside the pointer that shows the live angle. A fixed div over the slate, so it is immune to zoom,
 * never under a line and never exported.
 */
export class AngleReadout {
  private el: HTMLDivElement | null = null;
  private size = { w: 0, h: 0, for: -1 };

  /**
   * @param coarse - a finger: the pill goes above the touch point, where the hand does not cover it, or beside it where
   *                 there is no room above (a mouse: below and to the right, or to the other side at the window's edge)
   */
  show(angle: number, { x: px, y: py }: Pt, coarse = false) {
    if (!this.el) {
      this.el = document.createElement("div");
      this.el.className = "slatebox-rotate-readout";
      this.el.setAttribute("aria-hidden", "true");
      this.el.style.cssText =
        "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;" +
        "padding:3px 8px;border-radius:999px;background:#1b1f1d;color:#fff;" +
        "font:600 12px/16px system-ui,-apple-system,'Segoe UI',sans-serif;" +
        "font-variant-numeric:tabular-nums;box-shadow:0 0 0 1px rgba(255,255,255,.35),0 2px 6px rgba(0,0,0,.3);white-space:nowrap";
      document.body.appendChild(this.el);
    }
    const text = `${Math.round(angle * 10) / 10}°`;
    this.el.textContent = text;
    // (measured when the text gets longer or shorter, not on every frame)
    if (this.size.for !== text.length) this.size = { w: this.el.offsetWidth || 40, h: this.el.offsetHeight || 22, for: text.length };
    const p = readoutPlace({ x: px, y: py }, this.size, { w: window.innerWidth || 0, h: window.innerHeight || 0 }, coarse);
    this.el.style.transform = `translate(${p.x}px, ${p.y}px)`;
  }

  hide() {
    this.el?.remove();
    this.el = null;
    this.size.for = -1;
  }
}

/** Where the pill of `size` goes for a pointer at `p` in a window of `view`: inside it, and never under the pointer. */
export function readoutPlace(p: Pt, size: { w: number; h: number }, view: { w: number; h: number }, coarse: boolean): Pt {
  const { w, h } = size, away = coarse ? 56 : 24;
  const within = (v: number, max: number) => Math.round(Math.max(4, Math.min(v, max - 4)));
  if (coarse && p.y - away - h >= 4) return { x: within(p.x - w / 2, view.w - w), y: Math.round(p.y - away - h) };
  const right = p.x + away + w <= view.w - 4;
  const x = within(right ? p.x + away : p.x - away - w, view.w - w);
  if (coarse) return { x, y: within(p.y - h / 2, view.h - h) };
  return { x, y: within(p.y + away + h <= view.h - 4 ? p.y + away : p.y - away - h, view.h - h) };
}

// ─── One turn ───────────────────────────────────────────────────────

/** What a turn in progress shows on this person's screen, and the angles it is held at. */
export class Turn {
  private others: Others | null = null;
  private held: Held | null = null;
  private last: Pt & { t: number };
  private step = 45;
  private quiet = false;
  private group: any = null;
  private lines: any[] = [];
  private readout = new AngleReadout();

  /** `nodes` turn about `pivot` (the slate's units); the pointer took the knob at `at` (the screen's), at time `t`. */
  constructor(private slate: any, private nodes: any[], private pivot: Pt, at: Pt, t: number) {
    this.last = { ...at, t };
    const vp = slate.options?.viewPort ?? {};
    if (vp.alignmentGuides === false || slate.isReadOnly?.() || slate.presentation?.isPresenting?.()) return;
    // Only notes in view: a line to one nobody sees helps no one.
    let view: any = null;
    try {
      view = slate.canvas?.viewbox?.();
    } catch {
      /* no view yet: every note counts */
    }
    const moving = new Set(nodes), notes: TurnedNote[] = [];
    for (const n of slate.nodes?.allNodes ?? []) {
      if (moving.has(n) || !n?.options) continue;
      const note = noteOf(n), b = boxOf(note);
      if (view && (b.r < view.x || b.l > view.x + view.width || b.b < view.y || b.t > view.y + view.height)) continue;
      notes.push(note);
    }
    this.others = indexOthers(notes);
  }

  /** The angle for a pointer that asks for `raw`: held at a guide, else snapped as snapAngle does. */
  angle(raw: number, event: any, at: Pt, coarse: boolean): number {
    const shift = !!event?.shiftKey;
    this.step = shift ? SHIFT_STEP : 45;
    this.quiet = !!event?.altKey;
    const quick = this.quick(at, event?.timeStamp);
    if (shift || this.quiet || !this.others || !this.slate.options?.viewPort?.snapToObjects) {
      this.held = null;
      return snapAngle(raw, { shift, coarse });
    }
    this.held = detent(this.held, raw, nearestGuide(this.others, raw), quick, coarse ? TOUCH_STICK : STICK);
    return this.held ? normalizeAngle(this.held.at) : snapAngle(raw, { coarse });
  }

  /** Whether the pointer is going at speed, over the last 40 ms or more. */
  private quick(at: Pt, t = performance.now()): boolean {
    const { last } = this, dt = t - last.t;
    if (dt >= 40) this.last = { ...at, t };
    return Math.hypot(at.x - last.x, at.y - last.y) / Math.max(dt, 16) > QUICK;
  }

  /** Show the angle beside the pointer, and the lines for the notes as they lie now. */
  show(angle: number, at: Pt, coarse: boolean): void {
    this.readout.show(angle, at, coarse);
    if (!this.others) return;
    const px = 1 / (this.slate.getZoom?.() || 1);
    this.draw(
      this.quiet ? [] : turnLines(this.others, { angle, box: around(this.nodes.map((n) => boxOf(noteOf(n)))), pivot: this.pivot, step: this.step, px, one: this.nodes.length === 1 }),
      px,
    );
  }

  /** The turn is over: the lines and the angle go. */
  end(): void {
    this.readout.hide();
    this.group?.remove?.();
    this.group = null;
    this.lines = [];
  }

  private draw(lines: GuideLine[], px: number): void {
    if (!this.group) {
      if (!lines.length || !this.slate.canvas?.group) return;
      // data-export-never: drawn for the view only, so no picture of the slate shows it (Export).
      this.group = this.slate.canvas.group().attr({ "pointer-events": "none", "data-sb-guides": "", "data-export-never": "" });
    }
    // A line crosses the notes, whatever their color, and may lie over a picture: its dashes have a thin rim of the other
    // tone. A slanted one is a little wider than the drag guides' 1 px: smoothed, it would look fainter than they do.
    const cs = this.slate.options?.containerStyle ?? {};
    const dark = darkSlate(this.slate) && !cs.backgroundImage && !cs.backgroundColorAsGradient;
    lines.forEach((ln, i) => {
      const pair = (this.lines[i] ??= [this.group.line(0, 0, 0, 0).attr("data-sb-guide-rim", ""), this.group.line(0, 0, 0, 0).attr("data-sb-guide", "")]);
      const at = { x1: ln.x1, y1: ln.y1, x2: ln.x2, y2: ln.y2, display: null, "stroke-dasharray": `${4 * px} ${3 * px}` };
      const width = Math.min(Math.abs(ln.x1 - ln.x2), Math.abs(ln.y1 - ln.y2)) < 0.01 ? 1 : 1.5;
      pair[0].attr({ ...at, stroke: dark ? "#14171a" : "#fff", "stroke-opacity": 0.6, "stroke-width": (width + 1.5) * px });
      pair[1].attr({ ...at, stroke: guideColor(dark), "stroke-width": width * px });
    });
    for (let i = lines.length; i < this.lines.length; i++) for (const el of this.lines[i]) el.attr("display", "none");
  }
}

// ─── Back to 0 degrees ──────────────────────────────────────────────

/** The angle more than half of the notes share (to half a degree), else 0: what a selection as a whole is turned by. */
export function sharedAngle(angles: number[]): number {
  const sorted = angles.map(normalizeAngle).sort((a, b) => a - b);
  // (an angle more than half share is at the middle of the sorted ones)
  const at = sorted[sorted.length >> 1] ?? 0;
  return sorted.filter((a) => Math.abs(a - at) <= 0.5).length * 2 > sorted.length ? at : 0;
}

/** How many edges and middles of upright boxes at `places` line up with one another. */
function linedUp(notes: TurnedNote[], places: Pt[]): number {
  let n = 0;
  for (const [side, size] of [["x", "width"], ["y", "height"]] as const)
    for (const part of [0, 0.5, 1]) {
      const at = places.map((p, i) => p[side] + notes[i][size] * part).sort((a, b) => a - b);
      for (let i = 1; i < at.length; i++) if (at[i] - at[i - 1] < 1) n++;
    }
  return n;
}

/**
 * Where each note goes when a selection is set to 0 degrees, or null when all of it is there already.
 *
 * Every note ends at 0 degrees: that is what the button says. What a person expects of their places depends on how the
 * notes came to be turned. Notes turned together (a group, a row of cards) are one thing that was turned: setting each
 * upright where it stands would leave its arrangement slanted, the cards in a staircase. So the selection is turned back
 * as one, and what was a row is a row again. Notes tilted one by one stand where someone put them: each is set upright in
 * its place. A note that never turned with the others must not be swung about by them, so together takes proof: every note
 * has the same angle (one that is upright, or leans another way, says otherwise), and turned back they line up with one
 * another better than where they stand. Angles alone prove nothing: the guides make it easy to turn two notes alike.
 * `back`: how far, and which way, undoes the turns they are known to have had together with this very button (0: none).
 */
export function uprightPlaces(notes: TurnedNote[], pivot: Pt, back = 0): { by: number; places: Pt[] } | null {
  if (notes.every((n) => !normalizeAngle(n.angle))) return null;
  const here = notes.map(({ x, y }) => ({ x, y }));
  const turned = (by: number) => notes.map((n) => {
    const c = revolve({ x: n.x + n.width / 2, y: n.y + n.height / 2 }, pivot, by);
    return { x: c.x - n.width / 2, y: c.y - n.height / 2 };
  });
  const all = normalizeAngle(notes[0].angle);
  const by = notes.every((n) => off(n.angle, all) <= 0.5) && linedUp(notes, turned(-all)) > linedUp(notes, here) ? -all : back;
  return { by, places: by ? turned(by) : here };
}

/**
 * The last few turns of selections as one: how the notes lay when it was over, what they had turned about, and how far
 * back their turns go. It holds for as long as they lie like that, or do again after an undo: turning them back meets the
 * start.
 */
const turns = new WeakMap<object, (Pt & { back: number; key: string })[]>();
const keyOf = (nodes: any[]) =>
  nodes.map((n) => { const o = noteOf(n); return [n.id, o.x, o.y, o.angle].join(); }).sort().join(";");
const lastTurn = (slate: any, nodes: any[]) => {
  const key = keyOf(nodes);
  return turns.get(slate)?.find((t) => t.key === key);
};
const keepTurn = (slate: any, nodes: any[], { x, y }: Pt, back: number) =>
  turns.set(slate, [{ x, y, back, key: keyOf(nodes) }, ...(turns.get(slate) ?? [])].slice(0, 9));

/** Tell the room, the host and the undo history of notes turned as one: their places, then each one's angle. */
function sendTurned(slate: any, notes: { node: any; x: number; y: number; angle: number }[], moved: boolean, turned = notes): void {
  const options = ({ node, x, y, angle }: (typeof notes)[number]) => ({ ...node.options, x, y, rotate: { ...node.options.rotate, rotationAngle: angle } });
  if (moved) slate.broadcast("onNodesMove", { nodeOptions: notes.map((n) => v2NodeToV1(options(n))) });
  // (a move carries no angle on anyone else's screen)
  for (const n of turned) {
    const { id, rotate, width, height, x, y } = options(n);
    slate.broadcast("onNodeRotated", { id, rotate, width, height, x, y });
  }
}

const still = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Set the notes to 0 degrees (see uprightPlaces for several): a short calm turn on this screen, at once with reduced
 * motion or `now`; sent, saved and undone as one step that says where they end. Nothing for notes already there, for a
 * locked note or for a person who may not turn them. Returns whether there was anything to do.
 */
export function straighten(slate: any, nodes: any[], now = false): boolean {
  if (!nodes.length || slate._destroyed || !nodes.every((n) => !n._destroyed && mayTurn(slate, n))) return false;
  // (a note still on its way counts as where it is going)
  const from = nodes.map(noteOf);
  const notes = nodes.map((n, i) => ({ ...from[i], ...(n._glide && { x: n._glide.x, y: n._glide.y }), ...(n._turn && { angle: n._turn.angle }) }));
  const known = lastTurn(slate, nodes);
  const pivot = known ?? middle(around(notes.map(boxOf)));
  const plan = uprightPlaces(notes, pivot, known?.back);
  if (!plan) return false;
  const { by, places } = plan;

  const one = nodes[1] ? undefined : nodes[0];
  // Where each is heading: what a save and an undo step keep meanwhile (Serialization.serializeNode). A newer move or turn
  // of a note, by anyone, takes it over.
  const moves = nodes.map((node, i) => {
    const turn = (node._turn = { angle: 0 });
    const glide = by ? (node._glide = { ...places[i], done: node._glide?.done }) : null;
    const start = normalizeAngle(from[i].angle);
    const c = { x: from[i].x + from[i].width / 2, y: from[i].y + from[i].height / 2 };
    return { node, turn, glide, start, c, ...from[i] };
  });
  const ends = nodes.map((node, i) => ({ node, ...places[i], angle: 0 }));
  sendTurned(slate, ends, !!by, ends.filter((_, i) => normalizeAngle(notes[i].angle)));
  slate.frameGestureStart?.("straighten");
  // The selection's outline turns along as the box the notes end in; its knob is drawn again there.
  const outline = by ? slate.groupResizeRotate : null;
  if (outline) {
    const end = around(notes.map((n, i) => boxOf({ ...n, ...places[i], angle: 0 })));
    outline.first?.()?.move(end.l, end.t).size(end.r - end.l, end.b - end.t);
    outline.node.querySelector("[data-rotate-knob]")?.remove();
  }
  const frame = (e: number) => {
    for (const m of moves) {
      const { node, turn, glide } = m;
      if (node._destroyed) continue;
      if (node._turn === turn) node.options.rotate = { ...node.options.rotate, rotationAngle: e < 1 ? m.start * (1 - e) : 0 };
      if (glide && node._glide === glide) {
        // Along the arc, not straight across it. (It meets the place it is going to even if it set out from elsewhere.)
        const c = revolve(m.c, pivot, by * e), end = revolve(m.c, pivot, by);
        node.options.x = c.x - m.width / 2 + (glide.x + m.width / 2 - end.x) * e;
        node.options.y = c.y - m.height / 2 + (glide.y + m.height / 2 - end.y) * e;
        if (e === 1) [node.options.x, node.options.y] = [glide.x, glide.y];
      }
      node.applyPositionAndRotation(e === 1);
    }
    one?.resizeRotate?.syncOverlay?.();
    turnOutline(slate, outline, pivot, by * (e - 1));
  };
  const done = () => {
    plugsBack(nodes[0], true);
    for (const { node, turn, glide } of moves) {
      if (node._turn === turn) node._turn = null;
      if (glide && node._glide === glide) {
        node._glide = null;
        glide.done?.();
      }
    }
    if (slate._destroyed) return;
    if (by) keepTurn(slate, nodes, pivot, 0);
    slate.frameGestureEnd?.("straighten");
    if (nodes.some((n) => !n._destroyed && slate.selectedNodes?.includes(n))) slate.updateSelectionResizeRotate();
    slate.notifyNodeChanged?.(one);
    slate.keepFramesBehind?.({ persist: true });
  };
  if (now || still()) {
    frame(1);
    done();
    return true;
  }
  plugsAway(nodes[0]);
  const t0 = performance.now();
  const step = () => {
    const p = Math.min(1, (performance.now() - t0) / STRAIGHTEN_MS);
    frame(p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
    if (p < 1 && !slate._destroyed) requestAnimationFrame(step);
    else done();
  };
  requestAnimationFrame(step);
  return true;
}

// ─── Two clicks on the knob ─────────────────────────────────────────

let tap: { slate: any; key: string; at: Pt; t: number } | null = null;

/**
 * A press of a knob let go without a turn. The second in a row, near the first and soon after it (or a double click by the
 * system's own setting), straightens the notes.
 */
export function tapped(slate: any, nodes: any[], el: any, at: Pt, t: number, coarse: boolean): void {
  const key = nodes.map((n) => n.id).join(), was = tap;
  const twice = was && was.slate === slate && was.key === key && Math.hypot(at.x - was.at.x, at.y - was.at.y) < (coarse ? 24 : 8) &&
    (t - was.t < (coarse ? 500 : 400) || el?.__twice);
  tap = twice ? null : { slate, key, at, t };
  if (!twice || !straighten(slate, nodes)) return;
  leaveStray(at);
  slate.announce?.(nodes.length > 1 ? "Straightened the selection to 0 degrees" : "Straightened to 0 degrees");
}

/** The knob turns away from under the pointer: a third quick click there is not one on what lies below it. */
function leaveStray(at: Pt): void {
  const types = ["pointerdown", "mousedown", "touchstart", "click", "dblclick"];
  const stray = (e: Event) => {
    const p = clientPoint(e);
    if (!p || Math.hypot(p.x - at.x, p.y - at.y) > 24 || (e.target as Element)?.closest?.("[data-rotate-knob]")) return;
    e.stopPropagation();
    e.preventDefault();
  };
  for (const type of types) window.addEventListener(type, stray, { capture: true, passive: false });
  setTimeout(() => types.forEach((type) => window.removeEventListener(type, stray, true)), 400);
}

// ─── Several notes, turned as one ───────────────────────────────────

/** Turn the selection's outline with its notes, knob and all (its own box is measured again once they rest). */
function turnOutline(slate: any, g: any, c: Pt, deg: number): void {
  if (g && slate.groupResizeRotate === g) g.node.setAttribute("transform", `rotate(${deg} ${c.x} ${c.y})`);
}

/** A note still on its way is where it is going. */
export function arrive(n: any): void {
  const { _glide: glide, _turn: turn } = n;
  if (turn) n.setRotation(turn.angle);
  if (!glide) return;
  n._glide = null;
  n.position(glide.x, glide.y);
  glide.done?.();
}

/** The selection about to be turned: where each note is, and what they turn about. */
function takeGroup(slate: any, g: any) {
  const nodes: any[] = slate.selectedNodes.slice();
  if (nodes.length < 2 || !nodes.every((n) => mayTurn(slate, n))) return null;
  nodes.forEach(arrive);
  const from = nodes.map(noteOf);
  const known = lastTurn(slate, nodes);
  const pivot = known ?? middle(around(from.map(boxOf)));
  const base = sharedAngle(from.map((n) => n.angle));
  let by = 0;
  /** Turn every note by `deg` about the middle, from where it was. */
  const turn = (deg: number) => {
    plugsAway(nodes[0]);
    by = deg;
    from.forEach((n, i) => {
      const c = revolve({ x: n.x + n.width / 2, y: n.y + n.height / 2 }, pivot, deg), o = nodes[i].options;
      o.x = deg ? c.x - n.width / 2 : n.x;
      o.y = deg ? c.y - n.height / 2 : n.y;
      o.rotate = { ...o.rotate, rotationAngle: deg ? normalizeAngle(n.angle + deg) : n.angle };
      nodes[i].applyPositionAndRotation(false);
    });
    turnOutline(slate, g, pivot, deg);
  };
  /** The turn is over: sent and saved as one step, if it came to anything. */
  const settle = () => {
    for (const n of nodes) n.applyPositionAndRotation();
    if (by) {
      sendTurned(slate, nodes.map((node) => ({ node, ...noteOf(node) })), true);
      keepTurn(slate, nodes, pivot, -normalizeAngle(by - (known?.back ?? 0)));
    }
    slate.notifyNodeChanged?.();
    plugsBack(nodes[0]);
    slate.updateSelectionResizeRotate();
  };
  return { nodes, pivot, base, turn, settle, turned: () => by };
}

/** A press on the group knob `el` of outline `g`: the selection turns with the pointer until it is let go. */
export function grabGroup(slate: any, g: any, el: any, down: PointerEvent): void {
  const group = takeGroup(slate, g), grab = clientPoint(down), m = g.node.getScreenCTM?.();
  if (!group || !grab || !m) return;
  const { pivot, base } = group, coarse = down.pointerType === "touch";
  const c = { x: m.a * pivot.x + m.c * pivot.y + m.e, y: m.b * pivot.x + m.d * pivot.y + m.f };
  const start = Math.atan2(grab.y - c.y, grab.x - c.x);
  const turn = new Turn(slate, group.nodes, pivot, grab, down.timeStamp);
  let moved = false;
  el.__twice = false;

  const onMove = (e: PointerEvent) => {
    const p = clientPoint(e);
    if (!p || e.pointerId !== down.pointerId) return;
    if (!moved && Math.hypot(p.x - grab.x, p.y - grab.y) < (coarse ? 8 : 3)) return;
    if (!moved) slate.frameGestureStart("group-rotate");
    moved = true;
    const raw = base + ((Math.atan2(p.y - c.y, p.x - c.x) - start) * 180) / Math.PI;
    // The angle its notes share, or (each its own) how far they have been turned.
    const angle = turn.angle(raw, e, p, coarse);
    group.turn(normalizeAngle(angle - base));
    turn.show(angle, p, coarse);
  };
  const stop = () => {
    turn.end();
    document.documentElement.style.cursor = "";
    el.removeAttribute("data-state");
    el.__paintKnob?.();
    el.__relayout?.();
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    window.removeEventListener("keydown", onKey, true);
  };
  const onUp = (e: PointerEvent) => {
    if (e.pointerId !== down.pointerId) return;
    stop();
    if (!moved) {
      // (after the click and double click that this release still sends)
      if (e.type === "pointerup") setTimeout(() => tapped(slate, group.nodes, el, grab, e.timeStamp, coarse), 0);
      return;
    }
    const by = group.turned();
    group.settle();
    if (by) slate.announce(`Rotated the selection by ${Math.round(by)} degrees`);
    slate.frameGestureEnd("group-rotate");
  };
  // Escape while turning: every note goes back where it was, nothing is saved, and the selection stays.
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "Escape") return;
    e.preventDefault();
    e.stopImmediatePropagation();
    stop();
    if (!moved) return;
    group.turn(0);
    group.settle();
    slate.announce("Rotate cancelled");
    slate.frameGestureEnd("group-rotate");
  };

  el.setAttribute("data-state", "active");
  el.__paintKnob?.();
  el.__relayout?.();
  // Hold the rotate cursor on the whole page until release.
  document.documentElement.style.cursor = ROTATE_CURSOR;
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  window.addEventListener("keydown", onKey, true);
}

/**
 * The group knob from the keyboard, as one note's (ResizeRotate.wireKnobKeyboard): arrows turn the selection by 1 degree,
 * with Shift to the next 15, 0 or Home straighten it. A held arrow is one step, saved when it is let go or after a pause.
 */
export function keyGroup(slate: any, g: any, el: any): void {
  let held: ReturnType<typeof takeGroup> = null;
  let timer: ReturnType<typeof setTimeout>;
  const angle = () => sharedAngle((slate.selectedNodes ?? []).map((n: any) => noteOf(n).angle));
  sayAngle(el, angle());
  /** What follows draws the outline again, and the keyboard stays on its new knob. */
  const settle = (then?: () => unknown) => {
    clearTimeout(timer);
    const group = held, mine = document.activeElement === el;
    if (!group && !then) return;
    held = null;
    group?.settle();
    then?.();
    if (mine) slate.groupResizeRotate?.node?.querySelector?.("[data-rotate-knob]")?.focus?.();
  };
  const ring = (on: boolean) => {
    el.__paintKnob?.();
    el.style.outline = "none";
    if (!on) return el.__relayout?.();
    el.querySelector("circle")?.setAttribute("stroke", "#1f56b8");
    el.querySelector("circle")?.setAttribute("stroke-width", String(2.5 / (g.node.getScreenCTM?.()?.a || 1)));
  };
  el.addEventListener("focus", () => ring(true));
  el.addEventListener("blur", () => {
    if (!el.isConnected) return;
    settle();
    ring(false);
  });
  el.addEventListener("keyup", () => settle());
  el.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const dir = /^Arrow(Right|Up)$/.test(e.key) ? 1 : /^Arrow(Left|Down)$/.test(e.key) ? -1 : 0;
    const zero = e.key === "0" || e.key === "Home";
    if (!dir && !zero) return;
    e.preventDefault();
    e.stopPropagation();
    if (zero) return settle(() => straighten(slate, slate.selectedNodes.slice(), true));
    held ??= takeGroup(slate, g);
    if (!held) return;
    const now = held.base + held.turned();
    const next = e.shiftKey ? (dir > 0 ? Math.floor(now / SHIFT_STEP) + 1 : Math.ceil(now / SHIFT_STEP) - 1) * SHIFT_STEP : Math.round(now) + dir;
    held.turn(normalizeAngle(next - held.base));
    sayAngle(el, next);
    clearTimeout(timer);
    timer = setTimeout(settle, 700);
  });
}
