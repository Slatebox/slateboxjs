/**
 * How the things of a slate lie on one another while presenting, from the bodies they have turned into: a dome is not as
 * high as the exact part it stands for, and a hill in relief is higher in its middle than at its side. Lying flat they are
 * in the order they are painted in, everything over what comes before it. Raised, a thing sits on what is really there under
 * it, and what lies over a part of something else is over it, as it is on the canvas. Pure.
 */
import { framesBehind } from "../../../core/frameLayer";
import { firstNoteOverLines } from "../../../core/lineLayer";
import type { Entry } from "../content";
import type { NoteLook, Words } from "../notes";

type Numbers = ArrayLike<number>;
export interface Thing {
  /** In its own frame: from its middle, y up. Without triangles it is as flat as paper, all over its box. */
  body: { positions: Numbers; indices: Numbers; min: Numbers; max: Numbers };
  /** Its turn, and where its middle is on the slate. */
  cos: number; sin: number; x: number; y: number;
  /** The exact part: its foot over the slate, and its thickness. */
  foot: number; tall: number;
  /** The thing it stands on, by its place in the list; -1: none. */
  on: number;
  /** Somebody gave it its height: it is over what it is higher than, and stays under the rest. */
  placed: boolean;
  /** It gets up, or goes along with what does; or its height is a number and is not touched. */
  stands: boolean; exact: boolean;
}
export interface Pile {
  /** The foot of each lying flat. */
  flat: number[];
  /** How high over the foot of what it stands on, instead of that one's thickness; and how much more it goes up. */
  sits: number[]; over: number[];
  /** How high the slate's lines are while it lies flat: over what is painted before them, under the rest. */
  lines: number;
}

/** Cells across a body, and the gap between what is over something and that. */
const CELLS = 36, GAP = 1.5, APART = 0.05;
/** Less of a thing than this over another one does not count. */
const LITTLE = 0.04;

interface Field { x: number; y: number; dx: number; dy: number; nx: number; ny: number; z: Float32Array; /** How much of the slate it covers. */ covers: number }
const fields = new WeakMap<object, Field>();
/** How high a body is, cell by cell; -1 where there is nothing of it. */
function fieldOf({ positions: p, indices: t, min, max }: Thing["body"]): Field {
  const known = fields.get(p as object);
  if (known && t.length) return known;
  const w = Math.max(1e-6, max[0] - min[0]), h = Math.max(1e-6, max[1] - min[1]), nx = Math.max(1, Math.min(CELLS, Math.ceil(w))), ny = Math.max(1, Math.min(CELLS, Math.ceil(h))), dx = w / nx, dy = h / ny, z = new Float32Array(nx * ny).fill(t.length ? -1 : 0);
  const cell = (v: number, from: number, size: number, n: number) => Math.max(0, Math.min(n - 1, Math.floor((v - from) / size)));
  for (let i = 0; i < t.length; i += 3) {
    const [a, b, c] = [3 * t[i], 3 * t[i + 1], 3 * t[i + 2]], ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], d = ux * vy - uy * vx;
    // From above: a wall or an underside is not its top.
    if (d <= 1e-9) continue;
    for (const k of [a, b, c]) { const at = cell(p[k + 1], min[1], dy, ny) * nx + cell(p[k], min[0], dx, nx); if (p[k + 2] > z[at]) z[at] = p[k + 2]; }
    const j2 = cell(Math.max(p[a + 1], p[b + 1], p[c + 1]), min[1], dy, ny), i0 = cell(Math.min(p[a], p[b], p[c]), min[0], dx, nx), i2 = cell(Math.max(p[a], p[b], p[c]), min[0], dx, nx);
    for (let j = cell(Math.min(p[a + 1], p[b + 1], p[c + 1]), min[1], dy, ny); j <= j2; j++) for (let k = i0; k <= i2; k++) {
      const x = min[0] + (k + 0.5) * dx - p[a], y = min[1] + (j + 0.5) * dy - p[a + 1], u = (x * vy - y * vx) / d, v = (ux * y - uy * x) / d;
      if (u >= 0 && v >= 0 && u + v <= 1) { const high = p[a + 2] + u * (p[b + 2] - p[a + 2]) + v * (p[c + 2] - p[a + 2]), at = j * nx + k; if (high > z[at]) z[at] = high; }
    }
  }
  const field = { x: min[0], y: min[1], dx, dy, nx, ny, z, covers: z.reduce((sum, high) => sum + (high >= 0 ? dx * dy : 0), 0) };
  if (t.length) fields.set(p as object, field);
  return field;
}

/** Where two things meet, seen from above: the highest place of the lower one there, and the most it is higher than the upper one's top. null: too little to count. */
export function meets(upper: Thing, lower: Thing): { high: number; need: number } | null {
  const a = fieldOf(upper.body), b = fieldOf(lower.body), fine = a.dx * a.dy <= b.dx * b.dy, [f, g, F, G] = fine ? [a, b, upper, lower] : [b, a, lower, upper];
  let high = -1, need = -Infinity, cells = 0;
  for (let j = 0; j < f.ny; j++) for (let i = 0; i < f.nx; i++) {
    const own = f.z[j * f.nx + i];
    if (own < 0) continue;
    const u = f.x + (i + 0.5) * f.dx, v = f.y + (j + 0.5) * f.dy, x = u * F.cos + v * F.sin + F.x - G.x, y = v * F.cos - u * F.sin + F.y - G.y, k = Math.floor((x * G.cos - y * G.sin - g.x) / g.dx), l = Math.floor((x * G.sin + y * G.cos - g.y) / g.dy), other = k < 0 || l < 0 || k >= g.nx || l >= g.ny ? -1 : g.z[l * g.nx + k];
    if (other < 0) continue;
    const [mine, its] = fine ? [own, other] : [other, own];
    cells++; high = Math.max(high, its); need = Math.max(need, its - mine);
  }
  return cells && cells * f.dx * f.dy >= LITTLE * Math.min(a.covers, b.covers) ? { high, need } : null;
}

/** `things` in the order they are painted; `least`: the share of its height a thing has lying flat; `first`: the first one the slate's lines are painted under (-1: they are over all). Works in turns. */
export function* pile(things: Thing[], least: number, first = -1): Generator<void, Pile> {
  const flat: number[] = [], sits: number[] = [], over: number[] = [], feet: number[] = [], thick = (n: number) => things[n].body.max[2] * least;
  const boxes = things.map(({ body: { min, max }, cos, sin, x, y }) => { const us = [min[0], max[0]].flatMap((a) => [a * cos - min[1] * sin, a * cos - max[1] * sin]), vs = [min[0], max[0]].flatMap((a) => [a * sin + min[1] * cos, a * sin + max[1] * cos]); return [x + Math.min(...us), y + Math.min(...vs), x + Math.max(...us), y + Math.max(...vs)]; });
  let top = 0, room = 0.02, work = 0;
  for (let n = 0; n < things.length; n++) {
    const mine = things[n], on = things[mine.on], box = boxes[n], near = (k: number) => { const other = boxes[k]; return other[0] <= box[2] && other[2] >= box[0] && other[1] <= box[3] && other[3] >= box[1]; };
    if (n % 60 === 59) yield;
    sits.push(on ? on.tall : 0);
    over.push(0);
    if (on && !mine.stands && !mine.exact) { const found = meets(mine, on); if (found) sits[n] = found.high; }
    // Lying flat: a hair over what it lies on and what comes before it there. Only what is on top of it has to be that of a height that is a number.
    let level = on && mine.on < n ? flat[mine.on] + sits[n] * least + (on.body.max[2] < 1 ? APART : 0) : mine.foot * least;
    // Also where that is low, beside a hill: its colors are painted over all of it.
    if (on && mine.on < n && !mine.exact) level = Math.max(level, flat[mine.on] + thick(mine.on));
    for (let k = 0; k < n; k++) if (k !== mine.on && near(k)) level = Math.max(level, flat[k] + thick(k) + (mine.exact ? 2 * APART - thick(n) : APART));
    // The lines are all in one place, over whatever comes before `first`. What stands right on that has its own height to be seen over them.
    if (first > 0 && n >= first) {
      if (on && mine.on < first && thick(n) > 0.008) { room = Math.min(room, thick(n) / 2); level = Math.max(level, top); } else level = Math.max(level, top + APART);
    } else top = Math.max(top, level + thick(n));
    flat.push(level);
    let foot = on ? (feet[mine.on] ?? on.foot) + sits[n] : mine.foot;
    if (!mine.stands && !mine.exact) for (let k = 0; k < n; k++) {
      const other = things[k];
      if (k === mine.on || other.on === n || other.stands || feet[k] + other.body.max[2] <= foot || (mine.placed && mine.foot + mine.tall <= other.foot + other.tall + 0.01) || !near(k)) continue;
      if (++work % 60 === 0) yield;
      const found = meets(mine, other), up = found ? feet[k] + found.need + (mine.body.indices.length ? GAP : 0.3) - foot : 0;
      if (up > 0) { over[n] += up; foot += up; }
    }
    feet.push(foot);
  }
  return { flat, sits, over, lines: first ? top + room : -0.02 };
}

/** The notes as the canvas paints them, a frame behind what it holds, and the first one that is over the slate's lines (null: the lines are over all of them). */
export function painted(nodes: ReadonlyArray<{ options: Record<string, any>; relationships?: any }>): { order: string[]; overLines: string | null } {
  const linked = new Set(nodes.flatMap(({ options, relationships }) => (relationships?.associations ?? []).flatMap((a: any) => [String(a.parentId ?? options.id), String(a.childId)])));
  const all = framesBehind(nodes.map(({ options: o }) => ({ id: String(o.id), x: Number(o.x ?? o.xPos ?? 0), y: Number(o.y ?? o.yPos ?? 0), width: Number(o.width ?? 100), height: Number(o.height ?? 60), groupId: o.groupId, linked: linked.has(String(o.id)) })));
  return { order: all.map(({ id }) => id), overLines: firstNoteOverLines(all)?.id ?? null };
}

export interface Laid { x: number; y: number; x2: number; y2: number }
type Room = { x: number; y: number; w: number; h: number };
const hasNoFill = ({ fill }: NoteLook) => /^(none|transparent)?$/.test(fill);
/** By note: where words of others lie on it, in its box. They are its words: the smallest note under their middle has them. */
export function laidOver(entries: Entry[], notes: Map<string, { words?: Words | null }>): Map<string, Laid> {
  const said = new Map<string, Laid>();
  for (const { flat, note } of entries) {
    const box = notes.get(note?.id ?? "")?.words?.box;
    if (!flat || !box || note!.angle || note!.border || note!.options.image || note!.options.svgContent || !hasNoFill(note!)) continue;
    const mx = note!.x + box.x + box.w / 2, my = note!.y + box.y + box.h / 2, under = entries.reduce<NoteLook | null>((best, { part, note: on }) => (part && on && !on.angle && !on.options.svgContent && mx > on.x && mx < on.x + on.w && my > on.y && my < on.y + on.h && (!best || on.w * on.h < best.w * best.h) ? on : best), null);
    if (!under) continue;
    const x = note!.x + box.x - under.x, y = note!.y + box.y - under.y, was = said.get(under.id) ?? { x, y, x2: x, y2: y };
    said.set(under.id, { x: Math.min(was.x, x), y: Math.min(was.y, y), x2: Math.max(was.x2, x + box.w), y2: Math.max(was.y2, y + box.h) });
  }
  return said;
}
/** A note's own words and those laid over it, as one place. */
export function wordsWith(own: Room | undefined, laid: Laid | undefined): Room | undefined {
  if (!laid) return own;
  const x = Math.min(own?.x ?? laid.x, laid.x), y = Math.min(own?.y ?? laid.y, laid.y);
  return { x, y, w: Math.max(own ? own.x + own.w : laid.x2, laid.x2) - x, h: Math.max(own ? own.y + own.h : laid.y2, laid.y2) - y };
}
