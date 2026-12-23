/**
 * Drawings in relief. Every filled piece stands on what it is drawn over and out from it by its own size, lines run over
 * them as rounded ribs, and all of it wears the one picture the flat slate shows. What cannot be read piece by piece (a
 * reused symbol, a mask, words in a drawing), a pen stroke, an outline that crosses itself: those are cut out of their
 * own picture and rise as one crisp piece. The heights are worked out on a grid of numbers. Pure but for cutOut's canvas.
 */
import type { P } from "../../types";
import { area, boxOf, flatPath, INNER, simpler, thinned, within, type Commands, type Matrix } from "./rings";
import { plate, Sheet } from "./sheet";

/** Heights over a note, in its own frame. */
export class Ground {
  readonly wide: number; readonly tall: number; readonly at: Float32Array;
  constructor(readonly w: number, readonly h: number, readonly cell = Math.max(0.75, Math.max(w, h) / 150)) { this.wide = Math.ceil(w / cell) + 1; this.tall = Math.ceil(h / cell) + 1; this.at = new Float32Array(this.wide * this.tall); }
  /** Every cell inside a ring. */
  each(ring: P[], what: (i: number) => void) {
    const { w, h, cell, wide } = this, [, y, , y2] = boxOf(ring), row = (v: number) => (v + h / 2) / cell - 0.5;
    for (let j = Math.max(0, Math.ceil(row(y))); j <= Math.min(this.tall - 1, row(y2)); j++) {
      const v = (j + 0.5) * cell - h / 2, xs: number[] = [];
      for (let i = 0, k = ring.length - 1; i < ring.length; k = i++) { const a = ring[i], b = ring[k]; if (a[1] > v !== b[1] > v) xs.push(((b[0] - a[0]) * (v - a[1])) / (b[1] - a[1]) + a[0]); }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) for (let i = Math.max(0, Math.ceil((xs[k] + w / 2) / cell - 0.5)); i <= Math.min(wide - 1, (xs[k + 1] + w / 2) / cell - 0.5); i++) what(j * wide + i);
    }
  }
  /** The height that at least `share` of a ring lies on. */
  under(ring: P[], share = 0.4): number {
    const found: number[] = [];
    this.each(ring, (i) => found.push(this.at[i]));
    return found.length ? found.sort((a, b) => b - a)[Math.floor((found.length - 1) * share)] : this.high(ring[0]);
  }
  /** The height round most of a ring. What it lies on may have been cut away right where it lies (../../resolve.ts), and is then only beside it. */
  round(ring: P[]): number {
    const found: number[] = [], step = this.cell * 2;
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length], dx = b[0] - a[0], dy = b[1] - a[1], long = Math.hypot(dx, dy), n = Math.max(1, Math.round(long / step));
      if (long) for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; found.push(this.high([a[0] + dx * t + (dy / long) * step, a[1] + dy * t - (dx / long) * step])); }
    });
    return found.sort((a, b) => b - a)[Math.floor(found.length * 0.6)] ?? 0;
  }
  high([x, y]: P): number { const i = Math.round((x + this.w / 2) / this.cell - 0.5), j = Math.round((y + this.h / 2) / this.cell - 0.5); return i < 0 || j < 0 || i >= this.wide || j >= this.tall ? 0 : this.at[j * this.wide + i]; }
  raise(ring: P[], to: number) { this.each(ring, (i) => { this.at[i] = to; }); }
}

export interface Rib { points: P[]; closed: boolean; wide: number }
const ONE: Matrix = [1, 0, 0, 1, 0, 0];
const times = ([a, b, c, d, e, f]: Matrix, [g, h, i, j, k, l]: Matrix): Matrix => [a * g + c * h, b * g + d * h, a * i + c * j, b * i + d * j, a * k + c * l + e, b * k + d * l + f];
function placed(text: string | null): Matrix {
  let out = ONE;
  for (const [, name, said] of (text ?? "").matchAll(/(\w+)\s*\(([^)]*)\)/g)) {
    const v = said.split(/[\s,]+/).filter(Boolean).map(Number), r = ((v[0] || 0) * Math.PI) / 180, cos = Math.cos(r), sin = Math.sin(r);
    const next: Matrix = name === "matrix" && v.length === 6 ? (v as Matrix) : name === "translate" ? [1, 0, 0, 1, v[0] || 0, v[1] || 0] : name === "scale" ? [v[0], 0, 0, v[1] ?? v[0], 0, 0] : name === "rotate" ? times(times([1, 0, 0, 1, v[1] || 0, v[2] || 0], [cos, sin, -sin, cos, 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]) : name === "skewX" ? [1, 0, Math.tan(r), 1, 0, 0] : name === "skewY" ? [1, Math.tan(r), 0, 1, 0, 0] : ONE;
    out = times(out, next.every(Number.isFinite) ? next : ONE);
  }
  return out;
}
/** A shape's outline as path data. */
function dataOf(el: Element): string | null {
  const n = (name: string, other = 0) => { const v = parseFloat(el.getAttribute(name) ?? ""); return Number.isFinite(v) ? v : other; };
  switch (el.nodeName.toLowerCase()) {
    case "path": return el.getAttribute("d");
    case "line": return `M${n("x1")} ${n("y1")}L${n("x2")} ${n("y2")}`;
    case "polyline": case "polygon": return `M${el.getAttribute("points") ?? ""}${el.nodeName === "polygon" ? "Z" : ""}`;
    case "circle": case "ellipse": { const x = n("cx"), y = n("cy"), rx = n("rx", n("r")), ry = n("ry", n("r")); return rx > 0 && ry > 0 ? `M${x - rx} ${y}A${rx} ${ry} 0 1 1 ${x + rx} ${y}A${rx} ${ry} 0 1 1 ${x - rx} ${y}Z` : null; }
    case "rect": { const x = n("x"), y = n("y"), w = n("width"), h = n("height"), rx = Math.min(w / 2, n("rx", n("ry"))), ry = Math.min(h / 2, n("ry", n("rx"))); return !(w > 0 && h > 0) ? null : rx > 0 && ry > 0 ? `M${x + rx} ${y}H${x + w - rx}A${rx} ${ry} 0 0 1 ${x + w} ${y + ry}V${y + h - ry}A${rx} ${ry} 0 0 1 ${x + w - rx} ${y + h}H${x + rx}A${rx} ${ry} 0 0 1 ${x} ${y + h - ry}V${y + ry}A${rx} ${ry} 0 0 1 ${x + rx} ${y}Z` : `M${x} ${y}H${x + w}V${y + h}H${x}Z`; }
  }
  return null;
}

/**
 * The lines of a drawing: their middles in the note's frame, and how wide each is. Read from the drawing's own text and
 * never put on the page. Lines in a part that is masked, clipped, reused or styled by rules are left to the picture.
 */
export function linesOf(svg: Element, w: number, h: number, read: (d: string) => Commands): Rib[] {
  const view = (svg.getAttribute("viewBox") ?? "").split(/[\s,]+/).map(Number), [vx, vy, vw, vh] = view.length === 4 && view[2] > 0 && view[3] > 0 ? view : [0, 0, w, h], fit = svg.getAttribute("preserveAspectRatio") ?? "";
  let sx = w / vw, sy = h / vh;
  if (!/none/.test(fit)) sx = sy = /slice/.test(fit) ? Math.max(sx, sy) : Math.min(sx, sy);
  const share = (name: string) => (new RegExp(`${name}Min`).test(fit) ? 0 : new RegExp(`${name}Max`).test(fit) ? 1 : 0.5), base: Matrix = [sx, 0, 0, -sy, -w / 2 + (w - vw * sx) * share("x") - vx * sx, h / 2 - (h - vh * sy) * share("Y") + vy * sy];
  const out: Rib[] = [];
  if (svg.querySelector("style")) return out;
  const walk = (el: Element, at: Matrix, from: Record<string, string>) => {
    const name = el.nodeName.toLowerCase();
    if (/^(defs|clippath|mask|pattern|symbol|marker|text|image|use|switch|foreignobject)$/.test(name) || el.getAttribute("mask") || el.getAttribute("clip-path") || el.getAttribute("filter")) return;
    const own: Record<string, string> = { ...from, opacity: "1" };
    for (const key of ["stroke", "stroke-width", "stroke-dasharray", "stroke-opacity", "display", "visibility", "opacity"]) { const said = new RegExp(`(?:^|;)\\s*${key}\\s*:\\s*([^;]+)`).exec(el.getAttribute("style") ?? "")?.[1] ?? el.getAttribute(key); if (said) own[key] = said.trim(); }
    if (own.display === "none" || own.visibility === "hidden" || parseFloat(own.opacity) < 0.5) return;
    const m = el === svg ? at : times(at, placed(el.getAttribute("transform")));
    for (const child of el.children) walk(child, m, own);
    const d = dataOf(el), wide = parseFloat(own["stroke-width"] ?? "1") * Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2]));
    if (!d || !own.stroke || own.stroke === "none" || own.stroke === "transparent" || !(wide >= 1) || !(parseFloat(own["stroke-opacity"] ?? "1") >= 0.5) || (own["stroke-dasharray"] && own["stroke-dasharray"] !== "none")) return;
    for (const { points, closed } of flatPath(read(d), m, 0.12)) for (const run of inBox(points, w / 2 - wide * 0.4, h / 2 - wide * 0.4)) {
      const shut = run.length === points.length && (closed || Math.hypot(run[0][0] - run[run.length - 1][0], run[0][1] - run[run.length - 1][1]) < 0.05) && run.length > 3;
      const kept = thinned(shut && closed ? [...run, run[0]] : run, Math.min(0.2, wide * 0.05)).filter((p, i, all) => !i || Math.hypot(p[0] - all[i - 1][0], p[1] - all[i - 1][1]) > 0.02);
      if (shut) kept.pop();
      if (kept.length > 1) out.push({ points: kept, closed: shut && kept.length > 2, wide });
    }
  };
  walk(svg, base, {});
  return out;
}
/** The runs of a line that are inside a box about 0, 0. */
function inBox(points: P[], x: number, y: number): P[][] {
  const inside = (p: P) => Math.abs(p[0]) <= x + 0.5 && Math.abs(p[1]) <= y + 0.5;
  if (points.every(inside)) return [points];
  const runs: P[][] = [[]];
  for (const p of points) if (inside(p)) runs[runs.length - 1].push(p); else if (runs[runs.length - 1].length) runs.push([]);
  return runs.filter((run) => run.length > 1);
}

export interface Relief { pieces: P[][][]; ribs: Rib[]; /** Cut from the picture: what holds it all together. */ base: P[][]; w: number; h: number; /** How high it may get. */ most: number; steps: number; /** Triangles it may have. */ cap: number }
/** Works in turns, a piece at a time. */
export function* relief(sheet: Sheet, { pieces, ribs, base, w, h, most, steps, cap }: Relief): Generator<void> {
  const ground = new Ground(w, h), depth: number[] = [], own = pieces.map((rings) => { const [x, y, x2, y2] = boxOf(rings[0]); return Math.max(1.2, Math.min(12, 0.16 * Math.min(x2 - x, y2 - y))); });
  const BASE = base.length ? Math.min(3, most * 0.12) : 0;
  for (const ring of base) if (area(ring) > 0) ground.raise(ring, BASE);
  pieces.forEach((rings, i) => {
    const outer = rings.filter((ring) => area(ring) > 0), high = Math.max(...outer.map((ring) => Math.max(ground.under(ring), ground.round(ring)))) + own[i];
    depth.push(high);
    for (const ring of outer) ground.raise(ring, high);
  });
  const fit = Math.min(1, most / Math.max(1, ...depth)), high = (z: number) => Math.max(1, z * fit);
  yield;
  if (base.length) { plate(sheet, base, { to: Math.max(1, BASE * fit), round: 1, steps: 1, careful: false, rim: INNER }); yield; }
  // Many small pieces in a crowded drawing stay printed on what they lie on.
  const all = w * h, small = pieces.length > 60;
  for (let i = 0; i < pieces.length; i++) {
    const rings = pieces[i], size = rings.reduce((sum, ring) => sum + area(ring), 0);
    if ((small && size < 0.005 * all) || sheet.tri.length / 3 > cap) continue;
    const to = high(depth[i]), points = rings.reduce((sum, ring) => sum + ring.length, 0), before = sheet.tri.length, simple = points * pieces.length * 6 > cap;
    const flat = simple ? rings.map((ring) => simpler(ring, 0.25)) : rings;
    if (!plate(sheet, flat, { to, round: Math.min(2.4, to * 0.4), steps: simple ? 1 : steps, careful: points < 160, rim: INNER })) sheet.tri.length = before;
    yield;
  }
  for (const rib of ribs) { if (sheet.tri.length / 3 > cap * 1.2) break; raise(sheet, rib, ground, fit, BASE * fit, steps > 1 ? 6 : 4); yield; }
}
/** A line as a half-round rib, on top of what is under it all the way. */
function raise(sheet: Sheet, { points, closed, wide }: Rib, ground: Ground, fit: number, base: number, sides: number) {
  const n = points.length, r = wide / 2, up = Math.min(7, r * 1.1), near = points.map((p) => Math.max(base, ground.high(p) * fit)), z = near.map((_, i) => Math.max(...[-1, 0, 1].map((k) => near[closed ? (i + k + n) % n : Math.min(n - 1, Math.max(0, i + k))])));
  const across = points.map((p, i): P => { const q = points[closed ? (i + n - 1) % n : Math.max(0, i - 1)], s = points[closed ? (i + 1) % n : Math.min(n - 1, i + 1)], a = [p[0] - q[0], p[1] - q[1]], b = [s[0] - p[0], s[1] - p[1]], la = Math.hypot(a[0], a[1]), lb = Math.hypot(b[0], b[1]), x = (la ? a[0] / la : 0) + (lb ? b[0] / lb : 0), y = (la ? a[1] / la : 0) + (lb ? b[1] / lb : 0), l = Math.hypot(x, y) || 1, sharp = la && lb ? Math.max(0.6, l / 2) : 1; return [y / l / sharp, -x / l / sharp]; });
  const rows = Array.from({ length: sides + 1 }, (_, k) => { const a = Math.PI * (1 - k / sides), off = Math.cos(a) * r, high = Math.sin(a) * up; return points.map((p, i) => sheet.add(p[0] + across[i][0] * off, p[1] + across[i][1] * off, k === 0 || k === sides ? Math.max(0, z[i] - 5) : z[i] + high, 1e3, 0, p[0] + across[i][0] * off * 0.8, p[1] + across[i][1] * off * 0.8)); });
  for (let k = 0; k < sides; k++) for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n; sheet.tri.push(rows[k][i], rows[k + 1][j], rows[k][j], rows[k][i], rows[k + 1][i], rows[k + 1][j]); }
  if (!closed) for (const e of [0, n - 1]) {
    // Round ends.
    const [p, q] = [points[e], points[e ? n - 2 : 1]], l = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1, x = (p[0] - q[0]) / l, y = (p[1] - q[1]) / l, middle = sheet.add(p[0], p[1], z[e] + up, 1e3, 0);
    const tip = Array.from({ length: sides + 1 }, (_, k) => { const a = -Math.PI / 2 + (Math.PI * k) / sides, u = x * Math.cos(a) - y * Math.sin(a), v = y * Math.cos(a) + x * Math.sin(a); return sheet.add(p[0] + u * r, p[1] + v * r, Math.max(0, z[e] - 1), 1e3, 0, p[0] + u * r * 0.7, p[1] + v * r * 0.7); });
    for (let k = 0; k < sides; k++) sheet.tri.push(middle, tip[k], tip[k + 1]);
  }
}

/** How much of a drawing's pieces its picture shows, 0 to 1. */
export function coverOf(pieces: P[][][], base: P[][], w: number, h: number): number {
  const there = new Ground(w, h), mine = new Ground(w, h, there.cell);
  for (const ring of base) there.each(ring, (i) => { there.at[i] = 1 - there.at[i]; });
  for (const rings of pieces) { const own = new Map<number, number>(); for (const ring of rings) mine.each(ring, (i) => own.set(i, 1 - (own.get(i) ?? 0))); own.forEach((on, i) => { if (on) mine.at[i] = 1; }); }
  let all = 0, seen = 0;
  mine.at.forEach((on, i) => { if (on) { all++; if (there.at[i]) seen++; } });
  return all ? seen / all : 1;
}

/** Alpha at which something is there. */
const THERE = 110;
/** The most outlines of one picture. */
const MOST = 160;
/**
 * The outlines of what is drawn on a grid of alpha (0 to 255), as rings in the grid's own places, y down: outer ones and
 * holes told apart by what is round them. `off`: how far a point may be from the true edge.
 */
export function traced(alpha: ArrayLike<number>, wide: number, tall: number, off = 0.45): P[][] {
  const at = (i: number, j: number) => (i < 0 || j < 0 || i >= wide || j >= tall ? 0 : alpha[j * wide + i]), next = new Map<number, number>(), W = wide + 2;
  // An edge's own number: across (even) or down (odd) from the corner i, j.
  const across = (i: number, j: number) => 2 * ((j + 1) * W + i + 1), down = (i: number, j: number) => across(i, j) + 1;
  for (let j = -1; j < tall; j++) for (let i = -1; i < wide; i++) {
    const code = (at(i, j) >= THERE ? 1 : 0) | (at(i + 1, j) >= THERE ? 2 : 0) | (at(i + 1, j + 1) >= THERE ? 4 : 0) | (at(i, j + 1) >= THERE ? 8 : 0);
    if (!code || code === 15) continue;
    const top = across(i, j), bottom = across(i, j + 1), left = down(i, j), right = down(i + 1, j), go = (a: number, b: number) => next.set(a, b);
    // With what is there on the left hand, as seen with y up.
    if (code === 1) go(top, left); else if (code === 2) go(right, top); else if (code === 3) go(right, left); else if (code === 4) go(bottom, right); else if (code === 6) go(bottom, top); else if (code === 7) go(bottom, left);
    else if (code === 8) go(left, bottom); else if (code === 9) go(top, bottom); else if (code === 11) go(right, bottom); else if (code === 12) go(left, right); else if (code === 13) go(top, right); else if (code === 14) go(left, top);
    else if (code === 5) { go(top, left); go(bottom, right); } else { go(right, top); go(left, bottom); }
  }
  const place = (edge: number): P => { const c = Math.floor(edge / 2), i = (c % W) - 1, j = Math.floor(c / W) - 1, a = at(i, j), b = edge % 2 ? at(i, j + 1) : at(i + 1, j), t = (THERE - a) / (b - a || 1); return edge % 2 ? [i, j + t] : [i + t, j]; };
  const out: Array<{ ring: P[]; size: number }> = [];
  for (const first of [...next.keys()]) {
    if (!next.has(first)) continue;
    const ring: P[] = [];
    for (let edge: number | undefined = first; edge !== undefined && next.has(edge);) { const to: number = next.get(edge)!; next.delete(edge); ring.push(place(edge)); edge = to; }
    const size = Math.abs(area(ring));
    if (ring.length > 3 && size > 6) out.push({ ring, size });
  }
  // The largest only, and chosen before anything is worked out: a picture full of dots has thousands.
  return out.sort((a, b) => b.size - a.size).slice(0, MOST).map(({ ring }) => simpler(ring.length > 1200 ? thinned([...ring, ring[0]], off / 2).slice(0, -1) : ring, off)).filter((ring) => ring.length > 2);
}

/**
 * What a picture shows, as outlines in the note's frame. `paint` draws the note with its top left at 0, 0; `pad` is how
 * far round it is drawn. null: nothing is there, or the page may not read it (a picture from a site that keeps it).
 */
export function cutOut(paint: (pen: CanvasRenderingContext2D) => void, w: number, h: number, pad = 0, thin = false): P[][] | null {
  if (!(w > 0 && h > 0)) return null;
  const k = Math.min(thin ? 3 : 2, Math.max(thin ? 1 : 0.4, 400 / Math.max(w, h)), 1200 / Math.max(w, h)), wide = Math.ceil((w + 2 * pad) * k) + 2, tall = Math.ceil((h + 2 * pad) * k) + 2, canvas = document.createElement("canvas");
  canvas.width = wide; canvas.height = tall;
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  if (!pen) return null;
  let data: Uint8ClampedArray;
  try { pen.setTransform(k, 0, 0, k, 1 + pad * k, 1 + pad * k); paint(pen); data = pen.getImageData(0, 0, wide, tall).data; } catch { return null; }
  const alpha = new Uint8Array(wide * tall);
  for (let i = 0; i < alpha.length; i++) alpha[i] = data[4 * i + 3];
  // A pixel's number is at its middle.
  const rings = traced(alpha, wide, tall).map((ring) => ring.map(([x, y]): P => [(x + 0.5 - 1) / k - pad - w / 2, h / 2 + pad - (y + 0.5 - 1) / k])), signed = rings.map((ring) => (rings.filter((other) => other !== ring && within(other, ring[0])).length % 2 ? -1 : 1) * Math.sign(area(ring)) < 0 ? [...ring].reverse() : ring);
  return signed.length ? signed.sort((a, b) => Math.abs(area(b)) - Math.abs(area(a))) : null;
}
