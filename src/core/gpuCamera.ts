/**
 * gpuCamera.ts - a composited camera for a slate that is only looked at (a presenter, a course, a view-only page).
 *
 * Every viewbox write makes the browser lay out and paint the whole visible SVG again, and Chromium re-shapes every SVG
 * text when the zoom changes (course-perf 2026-12-07, gpt-from-scratch at 4x CPU: about 7 ms of layout, 4 ms of paint and
 * 3.7 ms of pre-paint a frame with the view cull on; flights between stops at 19-31 fps). While the view moves (a camera
 * flight, a wheel or touch pan, a pinch, a mouse pan) this keeps the viewBox where it was and moves one HTML layer
 * around the <svg> with a CSS transform (translate3d + scale, `will-change: transform`): the compositor moves the picture
 * it already has, nothing is laid out or painted again, and SVG text keeps its shaping (its scale is read inside the
 * SVG, never from an HTML ancestor's transform). Measured against an SVG transform on one root group with the viewBox
 * fixed (the other way to try): that one still re-shapes every text on each zoom frame (30 fps against 55, 4x CPU).
 *
 * - A move: the first write while a flight runs or a gesture is under way (wheel, pointer, touch on the canvas). A lone
 *   write (a fit, a cut, a resize, the camera's bounds) goes straight to the viewBox, as before.
 * - Settle: a flight's end (the next frame, so a flight of several legs moves as one), or `settle` ms after a gesture's
 *   last write that moved the view. The viewBox takes the view, the transform is cleared, and the text is drawn sharp at
 *   its new size. A write that changes nothing (a wheel held at the camera's bounds, a pan of 0) and a wheel event that
 *   writes nothing never put the settle off: a trackpad's momentum sends wheel events for 1-3 s after the fingers lift,
 *   and each used to restart the timer, so a flight that landed under them stayed stretched by the layer (blurry) for
 *   as long (camera-sharpen 2026-12-08).
 * - The zoom between the drawn view and the view shown is held within `maxScale` either way: past it the view is drawn
 *   again where it is (one layout), so the picture is never stretched far (blurry text) or shrunk far (a huge layer).
 * - The view cull (core/viewCull.ts) keeps laid out, from the start of a move, what the move will show: a flight's whole
 *   path (sampled from its arc), a gesture's view and margin as it goes. Nothing pops in mid-flight; it culls again at
 *   settle. Through the cull's pin, joined with the host's own pin, which is kept and given back.
 * - Reads of the viewbox answer the view shown (a flight starts where the view is, a pan adds to it). Pointer maths
 *   stays right: the browser maps events and getScreenCTM through the transform; the canvas's own
 *   getBoundingClientRect answers its untransformed box while moving (the pan and zoom handlers scale by it).
 *
 * It is a host's choice (`gpuCamera(slate)` from the main entry fetches this module): a slate that never asks is
 * untouched and loads none of it. Attach it before the slate loads (it moves the <svg> into its layer).
 */
import { cameraBetween, viewboxFor, type CameraArc, type CameraState, type CameraViewport } from "./Camera";

export interface Box { x: number; y: number; width: number; height: number }
export interface LayerTransform { s: number; tx: number; ty: number }

export interface GpuCameraOptions {
  /** Ms after a gesture's last write before the view is committed to the viewBox. Default 120. */
  settle?: number;
  /** The most the shown view may be zoomed from the drawn one, either way, before it is drawn again. Default 4. */
  maxScale?: number;
}

export interface GpuCamera {
  /** Whether a move is under way (the layer is transformed). */
  moving(): boolean;
  /** Commit the move now (the viewBox takes the view shown). */
  settle(): void;
  /** Counts for hosts and tests: moves, frames moved on the compositor, redraws mid-move, commits. */
  stats(): { moves: number; frames: number; redraws: number; commits: number };
  /** Put everything back as it was (the <svg> where it was, the viewBox at the view shown). */
  destroy(): void;
}

/** The share of the view's shorter side the cull keeps laid out around a gesture's view (core/viewCull.ts keep). */
const KEEP = 0.75;
const MARGIN = 0.35;

const fitOf = (b: Box, w: number, h: number, slice: boolean) => {
  const k = slice ? Math.max(w / b.width, h / b.height) : Math.min(w / b.width, h / b.height);
  return { k, tx: (w - b.width * k) / 2 - b.x * k, ty: (h - b.height * k) / 2 - b.y * k };
};

/**
 * The CSS transform (origin at the element's top left) that shows `logical` on an element `w` x `h` drawn at the
 * viewBox `base` (preserveAspectRatio xMidYMid, `slice` or meet): screen = t + s * (the base's own mapping).
 */
export function layerTransform(base: Box, logical: Box, w: number, h: number, slice = false): LayerTransform {
  const a = fitOf(base, w, h, slice);
  const b = fitOf(logical, w, h, slice);
  const s = b.k / a.k;
  return { s, tx: b.tx - s * a.tx, ty: b.ty - s * a.ty };
}

/** Where world point `p` shows (element pixels) with the viewBox at `base` and the layer at `t`. */
export function shownAt(p: { x: number; y: number }, base: Box, t: LayerTransform, w: number, h: number, slice = false): { x: number; y: number } {
  const a = fitOf(base, w, h, slice);
  return { x: t.tx + t.s * (a.k * p.x + a.tx), y: t.ty + t.s * (a.k * p.y + a.ty) };
}

export const unionBox = (a: Box, b: Box): Box => {
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  return { x, y, width: Math.max(a.x + a.width, b.x + b.width) - x, height: Math.max(a.y + a.height, b.y + b.height) - y };
};

export const growBox = (b: Box, f: number): Box => {
  const p = Math.min(b.width, b.height) * f;
  return { x: b.x - p, y: b.y - p, width: b.width + 2 * p, height: b.height + 2 * p };
};

export const insideBox = (outer: Box, inner: Box): boolean =>
  inner.x >= outer.x && inner.y >= outer.y && inner.x + inner.width <= outer.x + outer.width && inner.y + inner.height <= outer.y + outer.height;

/** Every view a flight from `from` to `to` shows (its arc sampled `samples` times), as one box. */
export function flightCover(from: CameraState, to: CameraState, view: CameraViewport, arc: CameraArc, ease?: (t: number) => number, side?: number, samples = 32): Box {
  let box: Box = viewboxFor(from, view, side);
  for (let i = 1; i <= samples; i++) box = unionBox(box, viewboxFor(cameraBetween(from, to, i / samples, view, arc, ease), view, side));
  return box;
}

/** A viewbox as svg.js takes it (x, y, width, height; a box; an array or a string of four), else null. */
function boxOf(args: any[]): Box | null {
  let v: any = args;
  if (args.length === 1) {
    const a = args[0];
    if (typeof a === "string") v = a.trim().split(/[\s,]+/);
    else if (Array.isArray(a)) v = a;
    else if (a && typeof a === "object") v = [a.x, a.y, a.width, a.height];
  }
  if (!v || v.length < 4) return null;
  const n = [0, 1, 2, 3].map((i) => Number(v[i]));
  return n.every(Number.isFinite) && n[2] > 0 && n[3] > 0 ? { x: n[0], y: n[1], width: n[2], height: n[3] } : null;
}

/** What a viewbox read answers (svg.js's Box fields). */
const asRead = (b: Box) => ({ ...b, w: b.width, h: b.height, x2: b.x + b.width, y2: b.y + b.height, cx: b.x + b.width / 2, cy: b.y + b.height / 2 });

export interface MoveIO {
  /** Write the viewBox (the real one). */
  draw(b: Box): void;
  /** Read the viewBox (the real one). */
  drawn(): Box | null;
  /** Show `logical` with the viewBox at `base` (transform the layer). */
  show(base: Box, logical: Box): LayerTransform;
  /** Clear the layer's transform. */
  clear(): void;
  /** Keep `box` laid out (the cull's cover), or let go (null). */
  cover(box: Box | null): void;
}

/**
 * The move as a state machine, without the page (tested on its own): idle, then moving from the first write in a
 * motion (the viewBox stays at `base`, the layer shows `logical`), then committed on settle.
 */
export class Move {
  public base: Box | null = null;
  public logical: Box | null = null;
  public counts = { moves: 0, frames: 0, redraws: 0, commits: 0 };
  private covered: Box | null = null;

  constructor(private io: MoveIO, private maxScale = 4) {}

  public get moving(): boolean {
    return this.logical !== null;
  }

  /** What a read of the viewbox answers: the view shown. */
  public read(): Box | null {
    return this.logical ? { ...this.logical } : this.io.drawn();
  }

  /** A write: a move's (motion) is shown by the layer, anything else goes to the viewBox. */
  public write(b: Box, motion: boolean): void {
    if (!motion && !this.logical) {
      this.io.draw(b);
      return;
    }
    if (!this.logical) {
      this.base = this.io.drawn() ?? b;
      this.counts.moves++;
    }
    this.logical = { ...b };
    // A gesture's view and margin stay laid out; the cover grows (with the keep band) only when the view leaves it.
    const want = growBox(b, MARGIN);
    if (!this.covered || !insideBox(this.covered, want)) this.coverWith(growBox(b, KEEP), this.base!);
    const t = this.io.show(this.base!, this.logical);
    if (!(t.s <= this.maxScale && t.s >= 1 / this.maxScale) || !Number.isFinite(t.tx + t.ty)) {
      // Zoomed far from what was drawn: draw it again here (one layout) rather than stretch or shrink the picture.
      this.io.clear();
      this.io.draw(this.logical);
      this.base = { ...this.logical };
      this.counts.redraws++;
    } else this.counts.frames++;
  }

  /** Keep `box` laid out for this move (a flight's path) from now until it settles. */
  public coverWith(box: Box, also?: Box): void {
    let c = this.covered ? unionBox(this.covered, box) : box;
    if (also) c = unionBox(c, growBox(also, MARGIN));
    this.covered = c;
    this.io.cover(c);
  }

  /** Commit: the viewBox takes the view shown, the layer is cleared, the cover let go. */
  public settle(): void {
    const at = this.logical;
    this.logical = null;
    this.base = null;
    if (at) {
      this.io.clear();
      this.io.draw(at);
      this.counts.commits++;
    }
    if (this.covered) {
      this.covered = null;
      this.io.cover(null);
    }
  }
}

const GPU = "data-gpu-camera";

/** Attach the composited camera to `slate` (a v2 Slate). Attaching twice returns the first. */
export function attachGpuCamera(slate: any, options: GpuCameraOptions = {}): GpuCamera {
  if (slate?.__gpuCamera) return slate.__gpuCamera;
  const canvas = slate?.canvas;
  const svg: SVGSVGElement | undefined = canvas?.node;
  const parent = svg?.parentNode as HTMLElement | null;
  const doc = svg?.ownerDocument;
  const win: any = doc?.defaultView;
  if (!canvas || !svg || !parent || !doc || !win || typeof canvas.viewbox !== "function") {
    // Nothing to move (no page): a camera that does nothing.
    return { moving: () => false, settle() {}, stats: () => ({ moves: 0, frames: 0, redraws: 0, commits: 0 }), destroy() {} };
  }
  const settleMs = Math.max(0, options.settle ?? 120);
  const camera = slate.camera;
  // The camera's bounds hold wraps the viewbox: lift it while ours goes underneath, then put it back over ours.
  const held = camera?.bounds?.() ?? null;
  if (held) camera.bounds(null);
  const own = Object.prototype.hasOwnProperty.call(canvas, "viewbox");
  const prev = canvas.viewbox;

  // The layer: an HTML div around the <svg>, the one thing a move transforms.
  const layer = doc.createElement("div");
  layer.className = "sb-gpu-camera";
  layer.style.cssText = "display:block;width:100%;height:100%;transform-origin:0 0;will-change:transform";
  parent.insertBefore(layer, svg);
  layer.appendChild(svg);
  const svgOverflow = svg.style.overflow;
  // Moving, the layer shows the slate around the drawn view: the svg paints past its box, the host clips.
  svg.style.overflow = "visible";
  const parentOverflow = parent.style.overflow;
  if (win.getComputedStyle?.(parent)?.overflow === "visible") parent.style.overflow = "hidden";
  svg.setAttribute(GPU, "");

  let size: { w: number; h: number } | null = null;
  const sizeNow = () => size || (size = { w: svg.clientWidth || 1, h: svg.clientHeight || 1 });
  const slice = () => /slice/.test(svg.getAttribute("preserveAspectRatio") || "");
  let shown: LayerTransform | null = null;

  // The cull's pin: the host's own box, joined with the move's cover while one runs.
  const cull = slate.viewCull;
  const pin0 = cull?.pin;
  let hostPin: Box | null = null;
  let cover: Box | null = null;
  const pinNow = () => pin0?.call(cull, cover && hostPin ? unionBox(cover, hostPin) : cover ?? hostPin);
  if (cull && pin0) {
    cull.pin = (box: Box | null) => {
      hostPin = box;
      pinNow();
    };
  }

  const move = new Move({
    draw: (b) => prev.call(canvas, b.x, b.y, b.width, b.height),
    drawn: () => {
      try {
        const v = prev.call(canvas);
        return v && v.width > 0 && v.height > 0 ? { x: v.x, y: v.y, width: v.width, height: v.height } : null;
      } catch {
        return null;
      }
    },
    show: (base, logical) => {
      const { w, h } = sizeNow();
      const t = layerTransform(base, logical, w, h, slice());
      shown = t;
      layer.style.transform = `translate3d(${t.tx}px,${t.ty}px,0) scale(${t.s})`;
      return t;
    },
    clear: () => {
      shown = null;
      layer.style.transform = "";
    },
    cover: (box) => {
      cover = box;
      if (pin0) pinNow();
    },
  }, options.maxScale ?? 4);

  // What moves: a flight under way, a pointer or finger down on the canvas, or a wheel gesture (until it settles).
  let flights = 0;
  let down = false;
  let gesture = false;
  let timer: any = 0;
  let frame = 0;
  const settle = () => {
    win.clearTimeout(timer);
    timer = 0;
    if (frame) win.cancelAnimationFrame?.(frame);
    frame = 0;
    gesture = false;
    move.settle();
  };
  const later = () => {
    win.clearTimeout(timer);
    timer = win.setTimeout(() => {
      timer = 0;
      if (!flights && !down) settle();
      // A wheel during a flight: the flight's own landing settles the view (its writes would have set the timer again).
      else if (flights) gesture = false;
    }, settleMs);
  };
  // Within 2e-5 of the view's width (a thirtieth of a pixel on a 1,440 px canvas): a write that shows nothing new.
  const same = (a: Box | null, b: Box) => {
    if (!a) return false;
    const e = b.width * 2e-5;
    return Math.abs(a.x - b.x) <= e && Math.abs(a.y - b.y) <= e && Math.abs(a.width - b.width) <= e && Math.abs(a.height - b.height) <= e;
  };

  const ours = function (this: any, ...args: any[]) {
    if (!args.length || args[0] == null) {
      if (!move.moving) return prev.apply(this, args);
      return asRead(move.read()!);
    }
    const b = boxOf(args);
    if (!b) return prev.apply(this, args);
    const motion = flights > 0 || down || gesture;
    // A gesture's write that moves nothing (held at the bounds, a pan of 0): no move starts, the settle is not put off.
    if (motion && !flights && same(move.moving ? move.logical : move.read(), b)) return this;
    move.write(b, motion);
    if (move.moving && !flights) later();
    return this;
  };
  canvas.viewbox = ours;
  if (held) camera.bounds(held);

  // The pan and zoom handlers scale by the canvas's box: while moving, its box as laid out, not as transformed.
  const rect0 = Object.prototype.hasOwnProperty.call(svg, "getBoundingClientRect") ? svg.getBoundingClientRect : null;
  svg.getBoundingClientRect = function (this: SVGSVGElement) {
    const r = (rect0 ?? Object.getPrototypeOf(this).getBoundingClientRect).call(this);
    if (!shown) return r;
    const t = shown;
    const x = r.left - t.tx;
    const y = r.top - t.ty;
    const width = r.width / t.s;
    const height = r.height / t.s;
    return { x, y, left: x, top: y, width, height, right: x + width, bottom: y + height, toJSON() { return this; } } as DOMRect;
  };

  // A gesture starts on the canvas (captured before the canvas's own handlers) and settles after its last write.
  const start = () => {
    down = true;
  };
  // A wheel has no end: its gesture settles `settle` ms after its last write that moved the view (each such write sets
  // the timer again). The event alone never puts the settle off: momentum keeps sending them after the view stops.
  const wheel = () => {
    gesture = true;
    if (!timer) later();
  };
  const end = () => {
    if (!down) return;
    down = false;
    if (move.moving) later();
  };
  const listeners: Array<[EventTarget, string, EventListener, boolean]> = [
    [parent, "wheel", wheel, true],
    [parent, "pointerdown", start, true],
    [parent, "touchstart", start, true],
    [win, "pointerup", end, true],
    [win, "pointercancel", end, true],
    [win, "touchend", end, true],
  ];
  for (const [el, name, fn, capture] of listeners) el.addEventListener(name, fn, { capture, passive: true });

  // A resize mid-move commits (the transform was for the old size); the next write starts again.
  const sizer = typeof win.ResizeObserver === "function" ? new win.ResizeObserver(() => {
    size = null;
    if (move.moving) settle();
  }) : null;
  sizer?.observe?.(svg);

  // A flight: its whole path laid out from its start. A cut (or reduced motion) is a lone write.
  const fly0 = camera?.flyTo;
  if (camera && typeof fly0 === "function") {
    camera.flyTo = function (target: any, opts: any = {}) {
      let from: CameraState | null = null;
      let to: CameraState | null = null;
      try {
        from = camera.current();
        to = camera.resolve(target, Boolean(opts.reduced));
      } catch {
        /* no camera yet */
      }
      const arc: CameraArc = opts.reduced || !from ? "cut" : opts.arc ?? "prezi";
      if (!from || !to || arc === "cut" || (opts.duration ?? 1) <= 0 || typeof win.requestAnimationFrame !== "function") return fly0.call(camera, target, opts);
      if (frame) win.cancelAnimationFrame(frame);
      frame = 0;
      flights++;
      try {
        move.coverWith(flightCover(from, to, camera.viewport(), arc, opts.ease, camera.hostSide));
      } catch {
        /* the cull keeps following the view at settle */
      }
      const flight = fly0.call(camera, target, opts);
      const done = () => {
        flights = Math.max(0, flights - 1);
        if (flights) return;
        // A wheel or a press during the flight (its own settle timer found the flight still running): it settles after
        // the gesture, never leaving the view drawn at the old viewBox and stretched by the layer once the camera lands.
        if (down || gesture) {
          later();
          return;
        }
        // The next frame: a flight of several legs (out, across, in) moves as one.
        if (frame) win.cancelAnimationFrame(frame);
        frame = win.requestAnimationFrame(() => {
          frame = 0;
          if (!flights && !down && !gesture) settle();
        });
      };
      Promise.resolve(flight).then(done, done);
      return flight;
    };
  }

  const api: GpuCamera = {
    moving: () => move.moving,
    settle,
    stats: () => ({ ...move.counts }),
    destroy() {
      settle();
      for (const [el, name, fn, capture] of listeners) el.removeEventListener(name, fn, { capture } as any);
      sizer?.disconnect?.();
      if (camera && fly0) camera.flyTo = fly0;
      if (cull && pin0) {
        cull.pin = pin0;
        pin0.call(cull, hostPin);
      }
      const hold = camera?.bounds?.() ?? null;
      if (hold) camera.bounds(null);
      if (canvas.viewbox === ours) {
        if (own) canvas.viewbox = prev;
        else delete canvas.viewbox;
      }
      if (hold) camera.bounds(hold);
      if (rect0) svg.getBoundingClientRect = rect0;
      else delete (svg as any).getBoundingClientRect;
      svg.removeAttribute(GPU);
      svg.style.overflow = svgOverflow;
      parent.style.overflow = parentOverflow;
      if (layer.parentNode === parent) {
        parent.insertBefore(svg, layer);
        layer.remove();
      }
      delete slate.__gpuCamera;
    },
  };
  slate.__gpuCamera = api;
  return api;
}
