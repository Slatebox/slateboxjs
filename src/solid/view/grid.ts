/**
 * The paper a slate stands on while one works in 3D: lines on the floor, two walls behind what is on it with its height
 * in numbers, and a small sign that says which way x, y and z go. It is drawn with a pen of its own on a canvas that
 * lies under the picture: notes and their shadows are over it, the pointer never meets it, and the scene, its light and
 * how near and far the camera sees know nothing of it. A presentation has none (view.ts), nor has any picture or file.
 *
 * Editing has no perspective, so lines that run side by side on the slate do so on the screen, and a line that fades
 * along its way takes one gradient. A step is 1, 2 or 5 of the slate's own units, times ten. The next one comes in as
 * this one goes, and lines too close together to be told apart are not there: nothing jumps and nothing shimmers.
 *
 * Seen low, a number is read straight across, and a wall behind a note has other heights there than the note. So the wall
 * that faces the eye comes to the note that is chosen or in the hand, and its numbers are that note's; with none there are none.
 */
import { plainContainerBackground } from "../../core/containerBackground";
import { hasRealSize, MM_PER, numberText } from "../units";
import type { SolidModel, StoredSlate } from "../types";
import { axes, eyeDistance, unitsPerPixel, type CameraState, type Screen, type V3 } from "./camera";
import { cssColor, toLinear, type Rgb } from "./look";

type P2 = [number, number];
/** How much there is of something at places along a way, in order; between two of them it goes evenly. */
export type Along = Array<[at: number, share: number]>;

/** Pixels between lines at the least, and before every line has a number, not every other one; how tall those are; how long the arrows of the sign. */
const LEAST = { laptop: 34, phone: 27 }, ROOM = 46, TYPE = 11, ARROW = 30;
/** How much a line, every fifth line, the sign's arrows and a number stand out from what is behind them (1: not at all). */
const SEEN = { line: 1.2, fifth: 1.42, arrow: 2.6, number: 5.6 };
/** Nobody can tell more lines apart than this; a slate this far away has none. */
const MOST = 700;
/** Tilted further than this, a wall is one to read heights off. */
const LOW = 64;
const RAD = Math.PI / 180;

const smooth = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
/** The least of 1, 2, 5, 10, 20, 50 … that is no less than this. */
export function roundStep(least: number): number {
  const ten = 10 ** Math.floor(Math.log10(least) + 1e-9);
  return ten * ([1, 2, 5].find((n) => n * ten >= least * (1 - 1e-9)) ?? 10);
}
const light = (c: ArrayLike<number>) => 0.2126 * toLinear(c[0]) + 0.7152 * toLinear(c[1]) + 0.0722 * toLinear(c[2]);
export const contrast = (a: ArrayLike<number>, b: ArrayLike<number>) => { const x = light(a), y = light(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
/** How strong this ink is to be on this ground to stand out so much. */
export function strength(ink: Rgb, ground: Rgb, wanted: number): number {
  let low = 0, high = 1;
  for (let i = 0; i < 12; i++) { const a = (low + high) / 2, mixed = ground.map((g, n) => g + (ink[n] - g) * a); if (contrast(mixed, ground) < wanted) low = a; else high = a; }
  return high;
}
const shareAt = (all: Along, v: number) => {
  let share = 0;
  for (let i = 1; i < all.length; i++) { const [a, from] = all[i - 1], [b, to] = all[i]; if (v >= a - 1e-6 && v <= b + 1e-6) share = Math.max(share, b - a < 1e-6 ? Math.max(from, to) : from + (to - from) * Math.min(1, Math.max(0, (v - a) / (b - a)))); }
  return share;
};
/** Softly from nothing to `most` and the other way round. */
const rising = (from: number, to: number, most = 1): Along => [0, 0.25, 0.5, 0.75, 1].map((t) => [from + (to - from) * t, smooth(0, 1, t) * most]);
const falling = (from: number, to: number, most = 1): Along => rising(to, from, most).reverse();

/** Something that is at one place or another: it goes from the one before it is at the next. */
class Turns { at = -1; seen = 0;
  to(want: number, ms: number, calm: boolean): boolean {
    if (calm || this.at < 0) { this.at = want; this.seen = 1; return false; }
    if (want !== this.at) { this.seen -= ms / 110; if (this.seen <= 0) { this.seen = 0; this.at = want; } return true; }
    if (this.seen >= 1) return false;
    this.seen = Math.min(1, this.seen + ms / 160);
    return true;
  }
}

export class Grid {
  readonly canvas = document.createElement("canvas");
  private readonly pen: CanvasRenderingContext2D | null;
  private wanted: boolean; private shown = 0;
  /** The box of all that is drawn, asked for again once something has moved. */
  private box: { min: V3; max: V3 } | null = null; private stale = true;
  /** Where the floor ends on each side, on its way to a line of the grid: x from and to, y from and to. */
  private sides: number[] | null = null;
  /** The step, the one before it, and how much of the new one there is. */
  private step = 0; private before = 0; private share = 1;
  private readonly numbers = new Turns(); private readonly sign = new Turns();
  private ink: Rgb = [0, 0, 0]; private strong = { line: 0, fifth: 0, arrow: 0, number: 0 };
  /** The note whose height is read, and which of `sides` is at it (-1: none), and whether it has got there. */
  private note: { id: string; min: V3; max: V3 } | null = null; private wall = -1; private there = ""; /** How much of the numbers there is: none while they are not true. */ private read = 1;
  private last = "";

  /** `software`: there is no graphics chip. Then lines are drawn in memory, twice as fast as by what stands in for one, and in as few frames as can be. */
  constructor(private readonly phone: boolean, private readonly software: boolean, on: boolean, private readonly corners: () => V3[], private readonly space: () => SolidModel["space"], private readonly held: () => { id: string; corners: V3[] } | null = () => null) {
    this.wanted = on;
    this.pen = this.canvas.getContext("2d", { willReadFrequently: software });
    this.canvas.setAttribute("aria-hidden", "true");
    this.canvas.style.pointerEvents = "none";
  }

  show(on: boolean) { this.wanted = on; }
  /** Something has moved. */
  moved() { this.stale = true; }

  /** Dark ink on a light slate, light ink on a dark one, and as much of it as that color takes. `under`: the slate's own color. */
  dress(slate: StoredSlate, under: string) {
    // A slate that is not one color is taken for the color between its own.
    const some = plainContainerBackground(slate.options?.containerStyle).image.split("url(")[0].match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi) ?? [under], all = some.map((c) => cssColor(c, [1, 1, 1, 1]));
    const ground = [0, 1, 2].map((i) => all.reduce((sum, c) => sum + c[i], 0) / all.length) as Rgb, dark = light(ground) < 0.179;
    this.ink = dark ? [0.94, 0.96, 1] : [0.05, 0.08, 0.16];
    if (contrast(this.ink, ground) < SEEN.number) this.ink = dark ? [1, 1, 1] : [0, 0, 0];
    for (const name of ["line", "fifth", "arrow", "number"] as const) this.strong[name] = strength(this.ink, ground, SEEN[name]);
  }

  /** One frame. → whether it is still on its way */
  draw(s: CameraState, screen: Screen, ratio: number, ms: number, calm: boolean): boolean {
    const { pen, canvas } = this;
    if (!pen) return false;
    calm ||= this.software;
    let more = false;
    const goal = Number(this.wanted);
    if (this.shown !== goal) { this.shown = calm ? goal : goal ? Math.min(1, this.shown + ms / 200) : Math.max(0, this.shown - ms / 140); more = this.shown !== goal; }
    // (in perspective, which editing never has, its lines would not be straight copies of each other)
    const all = this.shown * s.light * Number(eyeDistance(s) === Infinity);
    if (this.stale && all > 0) {
      this.stale = false;
      const around = (points: V3[]) => (points.length ? { min: [0, 1, 2].map((i) => points.reduce((v, p) => Math.min(v, p[i]), Infinity)) as V3, max: [0, 1, 2].map((i) => points.reduce((v, p) => Math.max(v, p[i]), -Infinity)) as V3 } : null), held = this.held(), its = held && around(held.corners);
      this.box = around(this.corners());
      this.note = its && { id: held.id, ...its };
    }
    const { box } = this, seen = Boolean(box) && all > 0.004;
    if (seen) more = this.settle(s, screen, ms, calm) || more;
    const now = seen ? JSON.stringify([s, screen, ratio, all, box, this.sides, this.step, this.before, this.share, this.read, this.numbers, this.sign, this.ink, this.strong, this.space()]) : "";
    if (now === this.last) return more;
    this.last = now;
    const wide = Math.round(screen.width * ratio), tall = Math.round(screen.height * ratio);
    if (canvas.width !== wide || canvas.height !== tall) { canvas.width = wide; canvas.height = tall; }
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.clearRect(0, 0, screen.width, screen.height);
    if (seen) this.paint(pen, s, screen, all);
    return more;
  }

  /** How many slate units one of the slate's own units is, and what a number of them is called. */
  private unit() { const { mmPerUnit, unit } = this.space(), real = hasRealSize({ mmPerUnit: mmPerUnit ?? undefined }); return { one: real ? MM_PER[unit] / mmPerUnit! : 1, name: real ? ` ${unit}` : "" }; }
  private steps(s: CameraState, screen: Screen) {
    const px = 1 / unitsPerPixel(s, screen), { one, name } = this.unit(), { step, before, share } = this;
    return { px, one, name, step, before, share, size: (before + (step - before) * share) * one };
  }
  /** Which sides are the far ones, as places in `sides`, and how much of each wall there is to see: none of one that is looked along. */
  private far(s: CameraState) {
    const st = Math.sin(s.turn * RAD), ct = Math.cos(s.turn * RAD);
    return { x: st > 0 ? 0 : 1, y: ct > 0 ? 3 : 2, xSeen: smooth(0.07, 0.3, Math.abs(st)), ySeen: smooth(0.07, 0.3, Math.abs(ct)) };
  }

  /** The floor goes out to the first line past everything, and the numbers and the sign to the corner that suits this side. */
  private settle(s: CameraState, screen: Screen, ms: number, calm: boolean): boolean {
    const { min, max } = this.box!, { one, px } = this.steps(s, screen), step = roundStep((this.phone ? LEAST.phone : LEAST.laptop) / (one * px)), size = step * one, air = 0.3;
    if (step !== this.step) { this.before = this.step || step; this.step = step; this.share = 0; }
    this.share = calm || this.before === step ? 1 : Math.min(1, this.share + ms / 180);
    const to = [Math.floor(min[0] / size - air), Math.ceil(max[0] / size + air), Math.floor(min[1] / size - air), Math.ceil(max[1] / size + air)].map((n) => n * size), was = this.sides;
    // Corners by number: 0 and 1 at the lesser y, 2 and 3 at the greater; an odd one at the greater x.
    const { x, y, xSeen, ySeen } = this.far(s), aside = s.tilt > LOW, note = aside && !s.spread ? this.note : null;
    // The wall that faces the eye more, at the note's near side; where both do as much it stays the one it was.
    const wall = (this.wall = !note ? -1 : Math.abs(Math.sin(s.turn * RAD)) > (this.wall < 0 ? 0.7 : this.wall > 1 ? 0.77 : 0.64) ? x : y);
    if (note) to[wall] = wall % 2 ? note.min[wall >> 1] : note.max[wall >> 1];
    // (it stays at one that moves)
    const mine = note ? `${wall} ${note.id}` : "", along = mine && this.there === mine;
    this.sides = !was || calm ? to : was.map((v, i) => { if (along && i === wall) return to[i]; const left = (to[i] - v) * Math.exp(-ms / 65); return Math.abs(left * px) < 0.4 ? to[i] : to[i] - left; });
    this.there = note && this.sides[wall] === to[wall] ? mine : "";
    const sure = Number(!aside || Boolean(this.there));
    this.read = calm ? sure : sure ? Math.min(1, this.read + ms / 160) : Math.max(0, this.read - ms / 110);
    let more = this.share < 1 || this.read !== sure || this.sides.some((v, i) => v !== to[i]);
    const nx = 1 - x, both = xSeen > 0.4 && ySeen > 0.4, back = x + 2 * (y - 2);
    const ends = [...(xSeen > 0.4 && !(both && wall > 1) ? [x + 2 * (3 - y)] : []), ...(ySeen > 0.4 && !(both && (wall === 0 || wall === 1)) ? [nx + 2 * (y - 2)] : []), ...(both ? [] : [back])], { right } = axes(s), across = (c: number) => { const [a, b] = this.corner(c); return a * right[0] + b * right[1]; };
    const { numbers, sign } = this, edge = ends.includes(numbers.at) ? numbers.at : ends.reduce((best, c) => (across(c) < across(best) ? c : best));
    more = numbers.to(edge, ms, calm) || more;
    // The sign stands where the numbers do, or, when that is out of the picture, at a corner that is in it.
    const at = this.eye(s, screen), low = this.low(s), inside = (c: number) => { const [px, py] = at([...this.corner(c), low]); return px > 30 && py > 40 && px < screen.width - 30 && py < screen.height - 30; };
    // Seen from one side only, the end of the wall is behind the notes: there it stands in front of them.
    const front = both || s.tilt < 40 ? edge : ySeen > 0.4 ? (edge % 2) + 2 * (3 - y) : nx + 2 * (edge >> 1);
    const places = [front, edge, nx + 2 * (3 - y), 0, 1, 2, 3];
    return sign.to(places.find(inside) ?? (sign.at < 0 ? front : sign.at), ms, calm) || more;
  }
  private corner(c: number): P2 { return [this.sides![c % 2], this.sides![2 + (c >> 1)]]; }
  private low = (s: CameraState) => Math.min(0, this.box!.min[2]) * s.rise;
  /** From the slate to the screen. */
  private eye(s: CameraState, screen: Screen) {
    const { right, up } = axes(s), k = 1 / unitsPerPixel(s, screen);
    return ([x, y, z]: V3): P2 => { const a = x - s.x, b = y - s.y; return [screen.width / 2 + (a * right[0] + b * right[1]) * k, screen.height / 2 - (a * up[0] + b * up[1] + (z - s.z) * up[2]) * k]; };
  }

  private paint(pen: CanvasRenderingContext2D, s: CameraState, screen: Screen, all: number) {
    const { px, one, name, step, before, share, size } = this.steps(s, screen), { strong } = this, rise = Math.max(1e-3, s.rise), [x0, x1, y0, y1] = this.sides!, at = this.eye(s, screen), low = this.low(s), top = this.box!.max[2] * s.rise;
    const far = this.far(s), fx = this.sides![far.x], fy = this.sides![far.y], ink = this.ink.map((v) => Math.round(v * 255)).join();
    // With the layers apart nothing is at its own height, so there are none to read.
    const up = smooth(22, 53, s.tilt) * (1 - smooth(0, 0.3, s.spread)), wx = far.xSeen * up, wy = far.ySeen * up;
    const vec = (p: V3): P2 => { const a = at(p), o = at([0, 0, 0]); return [a[0] - o[0], a[1] - o[1]]; }, X = vec([1, 0, 0]), Y = vec([0, 1, 0]), Z = vec([0, 0, rise]);
    const ways: Array<[step: number, share: number]> = [[step * one, share], [before * one, 1 - share]];

    /**
     * Lines across a level place: one at each step along u, as far along v as `v` says. `o`: where u and v are 0.
     * Every fifth is stronger. Lines close together on the screen are left out, the fifth ones later than the rest.
     */
    const lines = (o: P2, U: P2, V: P2, u: Along, v: Along, how: number) => {
      const turned = U[0] * V[1] - U[1] * V[0], long = Math.hypot(...V);
      if (how < 0.004 || Math.abs(turned) < 1e-9) return;
      // What of it is on the screen, along u.
      const on = [[0, 0], [screen.width, 0], [0, screen.height], [screen.width, screen.height]].map(([x, y]) => ((x - o[0]) * V[1] - (y - o[1]) * V[0]) / turned), from = Math.max(u[0][0], Math.min(...on)), to = Math.min(u[u.length - 1][0], Math.max(...on));
      // One gradient for them all: along v, and the same everywhere across it.
      const a = v[0][0], b = v[v.length - 1][0], g: P2 = [-U[1] / turned, U[0] / turned], k = (b - a) / (g[0] ** 2 + g[1] ** 2), start: P2 = [o[0] + V[0] * a, o[1] + V[1] * a], fade = pen.createLinearGradient(start[0], start[1], start[0] + g[0] * k, start[1] + g[1] * k);
      for (const [place, much] of v) fade.addColorStop(Math.min(1, Math.max(0, (place - a) / (b - a))), `rgba(${ink},${much.toFixed(4)})`);
      pen.strokeStyle = fade;
      const apart = Math.abs(turned) / long, clear = (every: number) => smooth(7, 14, every * apart);
      for (const [every, part] of ways) {
        const plain = strong.line * clear(every), fifth = Math.max(0, strong.fifth * clear(5 * every) - plain) / (1 - plain);
        for (const [gap, ofIt] of [[every, plain], [5 * every, fifth]]) {
          const much = ofIt * part * how, first = Math.ceil(from / gap - 1e-6), last = Math.floor(to / gap + 1e-6);
          if (much < 0.004 || last - first > MOST) continue;
          for (let n = first; n <= last; n++) {
            const place = n * gap, here = shareAt(u, place);
            if (here < 0.01) continue;
            pen.globalAlpha = much * here;
            pen.beginPath();
            pen.moveTo(o[0] + U[0] * place + V[0] * a, o[1] + U[1] * place + V[1] * a);
            pen.lineTo(o[0] + U[0] * place + V[0] * b, o[1] + U[1] * place + V[1] * b);
            pen.stroke();
          }
        }
      }
    };

    pen.lineWidth = 1;
    pen.lineCap = "butt";
    // The floor: past what is on it, it thins out, but behind a wall there is none.
    const past = Math.max(7 * size, 0.45 * Math.max(x1 - x0, y1 - y0)), side = (a: number, b: number, wall: number, seen: number): Along => [...rising(a - past, a, wall === a ? 1 - seen : 1), [a, 1], [b, 1], ...falling(b, b + past, wall === b ? 1 - seen : 1)];
    const alongX = side(x0, x1, fx, wx), alongY = side(y0, y1, fy, wy), floor = at([0, 0, low]);
    lines(floor, X, Y, alongX, alongY, all);
    lines(floor, Y, X, alongY, alongX, all);
    // The walls: a little higher than what is highest, and out.
    const height: Along = [[low / rise, 1], [top / rise + size * 0.3, 1], ...falling(top / rise + size * 0.3, top / rise + size * 2.1)];
    for (const [o, V, a, b, seen] of [[at([fx, 0, 0]), Y, y0, y1, wx], [at([0, fy, 0]), X, x0, x1, wy]] as Array<[P2, P2, number, number, number]>) {
      const wide: Along = [[a, 1], [b, 1]];
      lines(o, V, Z, wide, height, all * seen);
      lines(o, Z, V, height, wide, all * seen);
    }

    pen.font = `500 ${this.phone ? TYPE - 0.5 : TYPE}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
    pen.textBaseline = "middle";
    pen.fillStyle = pen.strokeStyle = `rgb(${ink})`;
    const word = (text: string, x: number, y: number, much: number) => {
      const w = pen.measureText(text).width;
      // The lines leave room for it.
      pen.globalAlpha = Math.min(1, much * 1.5);
      pen.globalCompositeOperation = "destination-out";
      pen.fillRect(x - w / 2 - 3, y - 7, w + 6, 14);
      pen.globalCompositeOperation = "source-over";
      pen.globalAlpha = much * strong.number;
      pen.fillText(text, x - w / 2, y + 0.5);
    };

    // The heights, at the end of a wall; where that is out of the picture, where the wall comes into it.
    const edge = this.numbers.at, end = this.corner(edge), onX = end[0] === fx && !(end[1] === fy && wx < wy), other: P2 = onX ? [fx, y0 + y1 - end[1]] : [x0 + x1 - end[0], fy], seen = (onX ? wx : wy) * this.numbers.seen * this.read * all;
    if (seen > 0.02) {
      const tall = Math.abs(Z[1]), wall = vec([other[0] - end[0], other[1] - end[1], 0]), left = wall[0] >= 0 ? -1 : 1;
      const there = (z: number) => smooth(0.3, 0.5, shareAt(height, z));
      for (const [every, part] of ways) for (let n = Math.ceil(low / rise / every - 1e-6); n * every < top / rise + 2 * size; n++) {
        const much = part * there(n * every) * smooth(28, 44, s.tilt) * seen * (n % 2 ? Math.max(smooth(ROOM, ROOM + 4, every * tall), n === 1 ? 1 - there(2 * every) : 0) : 1);
        if (!n || much < 0.02) continue;
        const text = numberText((n * every) / one) + name, half = pen.measureText(text).width / 2, [x, y] = at([...end, n * every * rise]);
        // Beside the wall; or on its line, as far along as the picture begins.
        const beside = x + left * (half + 9), cx = left < 0 ? Math.max(beside, half + 10) : Math.min(beside, screen.width - half - 10), along = Math.abs(wall[0]) < 1 ? 0 : Math.max(0, (cx - x) / wall[0]), cy = y + wall[1] * along;
        if (along > 0.9 || cx < half || cx > screen.width - half || cy < 10 || cy > screen.height - 10) continue;
        word(text, cx, cy, much);
      }
    }

    // Which way is which: x and y as the slate counts them (y goes down it), z up from the floor.
    const [cx, cy] = this.corner(this.sign.at), long = ARROW / px, from = at([cx, cy, low]);
    for (const [text, dx, dy, dz] of [["x", 1, 0, 0], ["y", 0, -1, 0], ["z", 0, 0, 1]] as const) {
      const to = at([cx + dx * long, cy + dy * long, low + dz * long]), size = Math.hypot(to[0] - from[0], to[1] - from[1]), much = smooth(7, 13, size) * all * this.sign.seen;
      if (much < 0.02) continue;
      const w: P2 = [(to[0] - from[0]) / size, (to[1] - from[1]) / size];
      pen.globalAlpha = much * strong.arrow;
      pen.lineWidth = 1.5;
      pen.lineJoin = pen.lineCap = "round";
      pen.beginPath();
      pen.moveTo(...from); pen.lineTo(...to);
      pen.moveTo(to[0] - w[0] * 4.5 - w[1] * 3, to[1] - w[1] * 4.5 + w[0] * 3); pen.lineTo(...to); pen.lineTo(to[0] - w[0] * 4.5 + w[1] * 3, to[1] - w[1] * 4.5 - w[0] * 3);
      pen.stroke();
      word(text, to[0] + w[0] * 10, to[1] + w[1] * 10, much);
    }
    pen.globalAlpha = 1;
  }
}
