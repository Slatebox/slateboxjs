/**
 * What a drop would change by itself, and the numbers that keep it as it was seen. What a note stands on, and how thick
 * one is that nobody gave a thickness, follow from which note lies inside which (resolve.ts, THE RULES), so letting one go
 * may turn others into something else. Pure.
 */
import type { Flat, P } from "../types";
import type { Part } from "./content";
import type { NoteLook } from "./notes";
import { insidePolygon } from "./pick";
import type { Shape } from "./shape";
import { oneLine } from "../words";

/** For one note: the numbers it is to have from now on; null takes its own height away. */
export interface Kept { base?: number | null; thickness?: number; /** The body that stands there, now by choice: by itself it would be its outline again. */ form?: string }
export interface Slate {
  parts: Iterable<Part>;
  flats: Flat[];
  /** Each hole's note and its outlines. */
  cuts?: Array<[string, P[][]]>;
  noteOf(id: string): NoteLook | undefined;
  /** Whether a line begins or ends at a note. */
  linked: Set<string>;
  /** The slate gives a thickness to every note without its own. */
  even: boolean;
}

const rings = new WeakMap<Shape, { loops: P[][]; area: number }>();
/** The outlines of a part's foot, without its holes, and what they hold: the soft strip round the foot follows them (shape.ts). */
function ringOf(shape: Shape) {
  let ring = rings.get(shape);
  if (ring) return ring;
  const { hem, hemIndices: strip } = shape, next = new Map<number, number>();
  for (let i = 0; i < strip.length; i += 6) next.set(strip[i], strip[i + 5]);
  ring = { loops: [], area: 0 };
  while (next.size) {
    const loop: P[] = [];
    for (let [at] = next.keys(), to = next.get(at); to !== undefined; to = next.get(at)) { loop.push([hem[4 * at], hem[4 * at + 1]]); next.delete(at); at = to; }
    const area = loop.reduce((sum, [x, y], i) => { const [a, b] = loop[(i + 1) % loop.length]; return sum + (x * b - a * y) / 2; }, 0);
    if (area > 0) { ring.loops.push(loop); ring.area += area; }
  }
  rings.set(shape, ring);
  return ring;
}

// ─── The tops of bodies ──────────────────────────────────────────────
// A cylinder or a box is higher than what is let go on it, so nothing may be left at the floor there: it would be inside it,
// or out of sight behind it. What lies wholly inside its outline stands on it by the rules; the rest gets its height here.

/** A body where it stands: the outline of its top, the one it has in 2D, and from where to where it goes up. */
export interface Lid { id: string; foot: P[]; outline: P[][]; base: number; top: number; area: number }
export function lidOf(part: Part): Lid {
  const { origin: [x, y], id, base, thickness, body, shape } = part;
  return { id, foot: (ringOf(shape).loops[0] ?? []).map(([a, b]): P => [a + x, b + y]), outline: outlineOf(part), base, top: base + thickness, area: body!.area };
}
/** The outline of a part on the slate: of a body, the one it has in 2D. */
export const outlineOf = ({ body, shape, origin: [x, y] }: Part): P[][] => (body?.outline ?? ringOf(shape).loops).map((loop) => loop.map(([a, b]): P => [a + x, b + y]));
const spanOf = (points: P[]) => { let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity]; for (const [x, y] of points) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return [x0, y0, x1, y1]; };
const middleOf = (points: P[]): P => { const [x0, y0, x1, y1] = spanOf(points); return [(x0 + x1) / 2, (y0 + y1) / 2]; };
/** Points along the sides of an outline, not only at its corners; a hair inside, so that what only stands beside it does not touch it. */
const along = (outer: P[]) => { const [mx, my] = middleOf(outer), loop = outer.map(([x, y]): P => [mx + (x - mx) * 0.98, my + (y - my) * 0.98]); return loop.flatMap(([x, y], i): P[] => { const [a, b] = loop[(i + 1) % loop.length]; return [0, 0.25, 0.5, 0.75].map((k) => [x + (a - x) * k, y + (b - y) * k]); }); };
/** Whether an outline moved so far shares a place with a body's top. */
export const touches = ({ foot }: Lid, outline: P[][], dx: number, dy: number): boolean => {
  const [a, b, c, d] = spanOf(foot), [x0, y0, x1, y1] = spanOf(outline.flat());
  if (x0 + dx > c || x1 + dx < a || y0 + dy > d || y1 + dy < b) return false;
  return outline.some((loop) => along(loop).some(([x, y]) => insidePolygon(foot, x + dx, y + dy)) || along(foot).some(([x, y]) => insidePolygon(loop, x - dx, y - dy)));
};
/** A note as it is brought over a body: its outline, how much that holds, how thick it is, and whether anything stands on it. */
export interface Plan { outline: P[][]; area: number; thick: number; frame: boolean }
/** Whether every loop of one lies inside the other. */
const lies = (inner: P[][], outer: P[][], dx: number, dy: number) => inner.every((loop) => along(loop).every(([x, y]) => outer.some((other) => insidePolygon(other, x + dx, y + dy))));
/** Whether a note larger than a body goes all round it: that stands on it then. */
export const goesRound = (lid: Lid, { outline, area }: Plan, dx: number, dy: number): boolean => area > lid.area && lies(lid.outline, outline, -dx, -dy);
/** Whether a note that is `z` high is neither over a body nor under it. One larger than that with things on it is a frame: it stays down. */
export const isBeside = (lid: Lid, { thick, frame, area }: Plan, z: number): boolean => z < lid.top - EVEN && z + Math.max(thick, 2 * EVEN) > lid.base + EVEN && !(frame && area > lid.area);
/** The highest body a note would be in: with its middle, or as in 2D, where all of it is on that. */
export function under(lids: Lid[], plan: Plan, dx: number, dy: number, z: number): Lid | undefined {
  const [x, y] = middleOf(plan.outline.flat());
  return lids.filter((lid) => isBeside(lid, plan, z) && !goesRound(lid, plan, dx, dy) && (insidePolygon(lid.foot, x + dx, y + dy) || lies(plan.outline, lid.outline, dx, dy))).sort((a, b) => b.top - a.top)[0];
}
/** How far to move an outline that is brought onto a body's top by (dx, dy): all of it is on it, if it is small enough; else its middle or the place it is held by (`grip`) is. */
export function settled({ foot }: Lid, outline: P[][], [dx, dy]: P, grip: P): P {
  const points = outline.flat(), [x, y] = middleOf(points), [mx, my] = middleOf(foot), all = (k: number, size: number) => points.every(([a, b]) => insidePolygon(foot, x + dx + (mx - x - dx) * k + (a - x) * size, y + dy + (my - y - dy) * k + (b - y) * size));
  const nearest = (inside: (k: number) => boolean) => { let out = 0, to = 1; for (let i = 0; i < 20; i++) { const half = (out + to) / 2; if (inside(half)) to = half; else out = half; } return to; };
  if (all(0, 1)) return [dx, dy];
  // (a hair more than all of it: what lies right on the edge would be past it by a rounding)
  if (all(1, 1.02)) { const k = nearest((k) => all(k, 1.02)); return [dx + (mx - x - dx) * k, dy + (my - y - dy) * k]; }
  const [a, b] = [grip[0] + dx, grip[1] + dy], at = (k: number): P => [(mx - a) * k, (my - b) * k], [u, v] = insidePolygon(foot, a, b) || insidePolygon(foot, x + dx, y + dy) ? [0, 0] : at(nearest((k) => insidePolygon(foot, a + at(k)[0], b + at(k)[1])));
  return [dx + u, dy + v];
}
/** The body a hand has brought a note onto. None when it only leaves one, and is on the floor. */
export interface Aim { id: string; on?: string }

/** What stands, holds and lies as one: a part, all pieces of a drawing, or a flat note. */
interface Thing { ids: string[]; parts: Part[]; loops: P[][]; area: number; box: [number, number, number, number]; points?: P[]; on?: Thing; mine: boolean; own: boolean; foot: number; thick: number; says: boolean; tied: boolean; group?: string; /** A drawing is never a card. */ drawn: boolean }

/** How exactly a note is asked to lie inside another: a hair less than all of it, and a hair more. What is on the edge is then kept, too. */
const NEARLY = 0.98, WHOLE = 1.002, EVEN = 0.01;

/** `ids` are let go so far from where they are; `to`: the heights that a hand has given some of them. `feet` is told how high those of them stand then that stand elsewhere, where there are bodies. */
export function kept(slate: Slate, ids: string[], dx: number, dy: number, to = new Map<string, number>(), aim?: Aim, feet?: Map<string, number>): Map<string, Kept> {
  const out = new Map<string, Kept>(), hand = new Set(ids), things: Thing[] = [], byPart = new Map<string, Thing>(), drawings = new Map<string, Thing>(), { linked } = slate;
  if (!dx && !dy) return out;
  const notes = (all: string[]) => all.flatMap((id) => slate.noteOf(id)?.options ?? []);
  const thing = (all: string[], more: Pick<Thing, "parts" | "loops" | "area" | "own" | "foot" | "thick" | "says" | "drawn">): Thing => {
    const xs = more.loops.flat().map((p) => p[0]), ys = more.loops.flat().map((p) => p[1]), least = (v: number[]) => v.reduce((a, b) => Math.min(a, b), Infinity), most = (v: number[]) => v.reduce((a, b) => Math.max(a, b), -Infinity);
    const made: Thing = { ids: all, ...more, box: [least(xs), least(ys), most(xs), most(ys)], mine: all.some((id) => hand.has(id)), tied: all.some((id) => linked.has(id)), group: notes(all)[0]?.groupId || undefined };
    things.push(made);
    return made;
  };
  for (const part of slate.parts) {
    const { area } = part.body ?? ringOf(part.shape), here = outlineOf(part), drawn = /#\d+$/.test(part.id), whole = drawn && drawings.get(part.noteIds[0]);
    if (whole) {
      const { box } = whole;
      for (const [a, b] of here.flat()) { box[0] = Math.min(box[0], a); box[1] = Math.min(box[1], b); box[2] = Math.max(box[2], a); box[3] = Math.max(box[3], b); }
      whole.parts.push(part); whole.loops.push(...here); whole.area += area;
      byPart.set(part.id, whole);
      continue;
    }
    const made = thing(part.noteIds, { parts: [part], loops: here, area, own: !part.auto.base, foot: part.base, thick: part.thickness, says: notes(part.noteIds).some((o) => oneLine(o.text)), drawn });
    byPart.set(part.id, made);
    if (drawn) drawings.set(part.noteIds[0], made);
  }
  for (const flat of slate.flats) {
    const note = slate.noteOf(flat.noteId);
    if (!note) continue;
    const { x, y, w, h, angle } = note, r = (angle * Math.PI) / 180, corner = (a: number, b: number): P => [x + w / 2 + a * w * Math.cos(r) - b * h * Math.sin(r), -(y + h / 2 + a * w * Math.sin(r) + b * h * Math.cos(r))];
    const made = thing([flat.noteId], { parts: [], loops: [[corner(-0.5, -0.5), corner(0.5, -0.5), corner(0.5, 0.5), corner(-0.5, 0.5)]], area: w * h * (1 - 1e-9), own: note.options.solidBase !== undefined, foot: flat.z, thick: 0, says: Boolean(flat.name), drawn: false });
    made.on = byPart.get(flat.restsOn ?? "");
  }
  const solid = things.filter(({ parts }) => parts.length).sort((a, b) => a.area - b.area);
  for (const each of solid) each.on = byPart.get(each.parts[0].restsOn ?? each.parts[0].over ?? "");

  /** Whether one goes round the other; `then`: once they are let go. */
  const round = (outer: Thing, inner: Thing, share: number, then: boolean): boolean => {
    if (outer === inner || outer.area <= inner.area * (1 + 1e-9)) return false;
    const by = then ? +inner.mine - +outer.mine : 0, x = by * dx, y = by * dy, [a, b, c, d] = inner.box, [e, f, g, h] = outer.box, mx = (a + c) / 2, my = (b + d) / 2, slack = 0.02 * Math.max(c - a, d - b);
    if (a + x < e - slack || b + y < f - slack || c + x > g + slack || d + y > h + slack) return false;
    // (also between its corners: a straight side may run over a notch)
    inner.points ??= inner.loops.flatMap((loop) => loop.flatMap(([px, py], i): P[] => { const [qx, qy] = loop[(i + 1) % loop.length], n = Math.ceil((16 * Math.hypot(qx - px, qy - py)) / Math.max(1e-6, c - a, d - b)); return Array.from({ length: Math.max(1, n) }, (_, k) => [px + ((qx - px) * k) / n, py + ((qy - py) * k) / n]); }));
    return inner.points.every(([px, py]) => outer.loops.some((loop) => insidePolygon(loop, mx + (px - mx) * share + x, my + (py - my) * share + y)));
  };
  const hands = solid.filter(({ mine }) => mine), others = solid.filter(({ mine }) => !mine);
  const holders = (share: number) => {
    const found = new Map<Thing, Thing | undefined>();
    for (const each of things) {
      // Of two that both move, or both stay, the one is on the other as it was.
      const { on, mine } = each, still = on?.mine === mine ? on : undefined, among = on && !still ? solid : mine ? others : hands;
      found.set(each, among.find((other) => other.area < (still?.area ?? Infinity) && round(other, each, share, true)) ?? still);
    }
    return (each: Thing) => found.get(each);
  };

  // ─── What each one stands on ───────────────────────────────────────

  const after = holders(NEARLY), stood = new Map<Thing, number>(), put = (each: Thing, more: Kept) => { for (const id of each.ids) out.set(id, { ...out.get(id), ...more }); };
  /** Whether something with its foot there is under `each`, and not over it. */
  const below = (each: Thing, foot: number) => (each.thick ? foot < each.foot + each.thick - EVEN : foot <= each.foot + EVEN);
  /** The top of what it would stand on, but for what is over it. */
  const rest = (each: Thing, then: boolean) => { const on = solid.find((other) => round(other, each, NEARLY, then) && below(each, then ? footOf(other) : other.foot)); return on ? (then ? footOf(on) : on.foot) + on.thick : 0; };
  function footOf(each: Thing): number {
    let foot = stood.get(each);
    if (foot === undefined) stood.set(each, (foot = settle(each)));
    return foot;
  }
  const lids = others.flatMap((other) => (other.parts[0].body ? [{ other, lid: lidOf(other.parts[0]) }] : [])), rests = (each: Thing | undefined, on: Thing): boolean => Boolean(each) && (after(each!) === on || rests(after(each!), on));
  function settle(each: Thing): number {
    const given = each.ids.map((id) => to.get(id)).find((high) => high !== undefined), { own, mine, loops, area, foot } = each;
    if (given !== undefined) return given;
    if (!mine || !lids.length) return level(each);
    // One that lay partly on a body has its height from it, and comes down when it leaves it.
    const free = lids.filter(({ other }) => !rests(other, each)), is = level(each, own && lids.some(({ lid }) => Math.abs(lid.top - foot) < EVEN && touches(lid, loops, 0, 0)));
    const lid = free.find(({ lid }) => lid.id === aim?.on && each.ids.includes(aim.id))?.lid ?? under(free.map(({ lid }) => lid), { outline: loops, area, thick: each.thick, frame: things.some(({ on }) => on === each) }, dx, dy, is);
    if (!lid || lid.top < is + EVEN) return is;
    put(each, { base: after(each)?.parts[0].id === lid.id ? null : lid.top });
    return lid.top;
  }
  /** `lay`: its own height is only what it lay on. */
  function level(each: Thing, lay = false): number {
    const on = after(each), { foot, own, mine } = each, high = on ? footOf(on) + on.thick : 0;
    if (on === each.on && !lay) return own ? foot : high;
    // Nothing goes on top of what is let go over it, nor of a raised one that it is let go under: one with air below it, and not one that stands on others.
    const covered = Boolean(on?.mine && !mine), least = !on || covered ? foot : rest(each, true), over = on && footOf(on) > least + EVEN && (covered || !below(each, footOf(on))), is = over ? least : high;
    // One with a height of its own keeps it. But where that is only what it stood on, it is not lost inside what it is let go on.
    if (own && !lay && (!mine || is < foot + EVEN || Math.abs(rest(each, false) - foot) > EVEN)) return foot;
    if (over || own) put(each, { base: over ? is : null });
    return is;
  }
  things.forEach(footOf);
  if (feet && lids.length) for (const each of hands.concat(things.filter(({ mine, parts }) => mine && !parts.length))) if (footOf(each) !== each.foot) for (const id of each.ids) feet.set(id, footOf(each));

  // ─── How thick each one is ─────────────────────────────────────────

  /** Keeps a body that nobody chose, or the outline of a drawn one, as it is seen: by itself either may turn into the other. (body.ts stays out of this file: the view's first part would have to share it with those that come later.) */
  const stay = (each: Thing) => { const [{ body, keeps }] = each.parts, form = body ? body.form : keeps && keeps.why !== "size" ? keeps.form.replace(keeps.kind, "slab") : undefined; if (form) put(each, { form }); };
  /** A hole that moves against a note is over it once it is let go; `was`: is over it now. */
  const holed = (each: Thing, was = false) => slate.cuts?.some(([id, loops]) => {
    const off = +hand.has(id) - +each.mine, meets = (some: P[][], others: P[][], by: number) => some.some((loop) => loop.some(([x, y]) => others.some((other) => insidePolygon(other, x + by * dx, y + by * dy))));
    return off && (meets(loops, each.loops, was ? 0 : off) || meets(each.loops, loops, was ? 0 : -off));
  });
  for (const each of solid) if (each.parts[0].body ? holed(each) : each.parts[0].keeps?.why === "hole" && holed(each, true)) stay(each);

  /** 1: a card, for something that says something is on it; 2: a part of what holds it; 0: by itself. */
  const kinds = (on: (each: Thing) => Thing | undefined) => {
    const cards = new Set<Thing>(), card = (each?: Thing) => { for (; each; each = on(each)) if (!each.drawn) cards.add(each); }, holds = new Set(solid.map(on));
    for (const each of solid) if (each.says || each.tied) card(on(each));
    for (const each of things) if (!each.parts.length && each.says && holds.has(on(each))) card(on(each));
    return (each: Thing) => (cards.has(each) ? 1 : each.group && !each.tied && notes(on(each)?.ids ?? []).some(({ groupId }) => groupId === each.group) ? 2 : 0);
  };
  const was = kinds(({ on }) => on);
  /** Whether what lies on it, or did, moves against it: it may go past the foot of a body, or no longer. */
  const stirred = (each: Thing) => things.some((one) => one.mine !== each.mine && (one.on === each || after(one) === each));
  for (const now of [kinds(after), kinds(holders(WHOLE))]) for (const each of solid) {
    const changes = now(each) !== was(each), [{ body, keeps }] = each.parts;
    if (changes || (now(each) === 1 && (body || keeps) && stirred(each))) stay(each);
    if (changes && !slate.even && !body?.chosen && each.parts.every(({ auto }) => auto.thickness)) put(each, { thickness: each.thick });
  }
  return out;
}
