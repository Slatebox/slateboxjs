/**
 * What a note turns into when it stands up while presenting, worked out from its own outline: a round one a pebble or a
 * ball, a star or a diamond a cut stone, a cloud a cushion, a cylinder a drum that gets up, a card a card. Nobody has to
 * choose, and `solidForm` is for who wants another. The exact part never changes: this is only how it is shown. (A cylinder
 * and a box are that in the exact part, too: standing.ts.) Sizes are in slate units, in the note's own frame: from its middle, y up, before its turn. Pure.
 */
import { BODIES, isBody, isLid } from "../../body";
import type { P } from "../../types";
import type { Shape } from "../shape";
import { area, bends, boxOf, boxy, cornersOf, curved, finer, flatPath, INNER, inset, middleOf, nearest, simpler, starred, toward, within, type Commands, type Matrix, type V } from "./rings";
import { plate, Sheet, type Skin } from "./sheet";

export const MATERIAL = { matte: 1, glossy: 2, glass: 3, metal: 4, glow: 5 } as const;
/** A note's `solidForm`, read. */
export interface Asked { body?: string; material?: keyof typeof MATERIAL; pose?: string }
export function askedOf(form: unknown): Asked {
  const words = typeof form === "string" ? form.split(" ") : [], one = (list: readonly string[]) => words.find((word) => list.includes(word)), body = one(BODIES);
  // (a cylinder or a box somebody chose is the one the slate has (../solid-bodies.ts); where it has none, it is the outline there too)
  return { body: isBody(body) ? "slab" : body, material: one(Object.keys(MATERIAL)) as Asked["material"], pose: one(["stands", "lies"]) };
}

/** How far a body swings up about its foot when it stands: a title, a picture. */
export const LEAN = { title: 0.96, card: 1.02, bar: 1.22 };

export interface Body extends Skin {
  kind: string;
  /** MATERIAL; 0: the exact part as it is. */
  material: number;
  /** Radians it swings up about the line y = foot, and how far up its place it moves as it does. */
  hinge: number; foot: number; shift: number;
  /** Words bend round a drum of this radius, whose middle is at x = mid. */
  bend: number; mid: number;
  /** How high its words lie. */
  seat: number;
  /** What it wears: nothing but its color, the fill of its top, or the whole note as the canvas draws it. */
  picture: "none" | "top" | "whole";
  /** Its picture has places where nothing is: they show the page, and it is not there while the picture lies on it. */
  hollow?: boolean;
  /** In the part's own frame, not the note's. */
  raw?: boolean;
  /** While the slate lies flat the note's own picture is there in its place: it is no picture of this body. */
  begins?: boolean;
  /** A drum: how high it stands. */
  high?: number;
}

export interface Facts {
  /** The outline, holes with it. */
  rings: P[][];
  /** The exact part's thickness. */
  tall: number;
  /** It stands as a cylinder so wide and high (../../standing.ts), and its drawing shows one: share is half its lid's height, of the drawing's. */
  round?: { r: number; high: number; share: number };
  w: number; h: number;
  name: string;
  /** The outline as drawn, for the lines inside it. */
  path: Commands | null;
  /** Where the words' ink is: its middle and its size. */
  words: { x: number; y: number; w: number; h: number } | null;
  linked: boolean;
  /** Other notes stand on it. */
  holding: boolean;
  /** What stands on it is small, and in the middle of its front. */
  carries?: boolean;
  /** One of a row of bars on one foot line: a chart. */
  bar?: boolean;
  /** It may stand up: nothing is joined to it, and there is room behind it. */
  free: boolean;
  image: boolean;
  border: number;
  /** How far inside the outline what is drawn along it ends: a wall takes its color from there. */
  dip?: number;
  picture: Body["picture"];
  asked: Asked;
  /** The note glows on the slate. */
  glows: boolean;
  /** 0 full, 1 plain, 2 a few faces: by how many notes the slate has. */
  level: number;
}

const LEVELS = [{ steps: 4, rings: 9, fine: 24, round: 28, off: 0 }, { steps: 2, rings: 4, fine: 14, round: 18, off: 0.12 }, { steps: 1, rings: 2, fine: 9, round: 10, off: 0.35 }];
const NOTHING = (): Skin => ({ positions: new Float32Array(), normals: new Int8Array(), pic: new Float32Array(), rim: new Float32Array(), indices: new Uint32Array(), edges: new Float32Array(), min: [0, 0, 0], max: [0, 0, 0] });
const PLAIN = { hinge: 0, foot: 0, shift: 0, bend: 0, mid: 0, seat: 0, picture: "none" as const };

/** Words with nothing under them: large ones lean up as a title does. */
export const wordsOnly = (w: number, h: number, stands: boolean): Body => ({ ...NOTHING(), ...PLAIN, min: [-w / 2, -h / 2, 0], max: [w / 2, h / 2, 1e-6], kind: "title", material: MATERIAL.matte, hinge: stands ? LEAN.title : 0, foot: -h / 2 });

/** The exact part as it is: one with a pocket in it, or an outline no other body could be made of. */
export function asIs(shape: Shape, material = 0): Body {
  const n = shape.positions.length / 3, rim = new Float32Array(2 * n).fill(1e3), pic = new Float32Array(2 * n);
  for (let i = 0; i < n; i++) { pic[2 * i] = shape.positions[3 * i]; pic[2 * i + 1] = shape.positions[3 * i + 1]; rim[2 * i + 1] = shape.normals[4 * i + 2] > 126 && shape.normals[4 * i + 3] > 126 ? 1 : 0; }
  return { ...PLAIN, positions: shape.positions, normals: shape.normals, pic, rim, indices: shape.indices, edges: shape.edges, min: [...shape.min], max: [...shape.max], kind: "exact", material, seat: shape.max[2], raw: true };
}

/** How far out from `c` the words reach, as a share of the way to the outline. */
function reachOf(ring: P[], c: P, words: Facts["words"]): number {
  if (!words) return 0;
  let most = 0;
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const x = words.x + (a * words.w) / 2 - c[0], y = words.y + (b * words.h) / 2 - c[1];
    for (let i = 0; i < ring.length; i++) {
      const p = ring[i], q = ring[(i + 1) % ring.length], ux = p[0] - c[0], uy = p[1] - c[1], vx = q[0] - c[0], vy = q[1] - c[1], d = ux * vy - uy * vx, u = (x * vy - y * vx) / d, v = (ux * y - uy * x) / d;
      if (u >= -1e-6 && v >= -1e-6) { most = Math.max(most, u + v); break; }
    }
  }
  return most;
}

interface Rise { dip: number; c: P; high: number; seat: number; foot: number; rings: number; border: number; words: boolean; /** The way up: round, or straight as a cut stone's. */ straight?: boolean }
/** From the outline up to a flat seat for the words, or to a point of rest at its middle. */
function rise(sheet: Sheet, ring: P[], { c, dip: deep, high, seat, foot, rings, border, words, straight }: Rise) {
  const wall = high * foot, up = (share: number) => { const t = Math.min(1, Math.max(0, (1 - share) / (1 - seat))); return wall + (high - wall) * (straight ? t : Math.sqrt(1 - (1 - t) ** 2)); };
  const dip = toward(ring, c, Math.max(0.6, Math.min(0.985, 1 - deep / Math.max(1, nearest([ring], c)))));
  let row = sheet.row(ring, wall, 0, 0, dip), from = 1;
  sheet.loft(sheet.row(ring, 0, 0, 0, dip), row);
  const lined = border ? inset(ring, border) : null;
  if (lined) {
    const shares = lined.map((p, i) => Math.hypot(p[0] - c[0], p[1] - c[1]) / Math.max(1e-6, Math.hypot(ring[i][0] - c[0], ring[i][1] - c[1])));
    from = Math.min(...shares) - 0.01;
    if (from > seat + 0.02) { const next = sheet.row(lined, (_, i) => up(shares[i]), border); sheet.loft(row, next); row = next; } else from = 1;
  }
  let points = ring;
  for (let k = 1; k <= rings; k++) {
    const share = k === rings ? Math.max(seat, 0.02) : straight ? 1 - (k / rings) * (1 - seat) : seat + (1 - seat) * Math.cos((k / rings) * (Math.PI / 2));
    if (share >= from) continue;
    points = toward(ring, c, share);
    const next = sheet.row(points, up(share), lined ? Math.max(border, nearest([ring], points[0])) : 1e3);
    sheet.loft(row, next);
    row = next;
  }
  const last = words ? sheet.row(points, high, 1e3, 1) : row;
  sheet.cap([last], [points]);
  sheet.line(ring, () => wall);
}

/** The subpaths of a note's own path that its outline has swallowed, in its frame: the lines drawn inside it. */
export const linesInside = (facts: Pick<Facts, "path" | "w" | "h" | "rings">): P[][] => runsOf(facts, true);
/** Pieces of an outline that its own fill rule leaves empty, though a border runs round them: a page's folded corner. */
export const flapsOf = (facts: Pick<Facts, "path" | "w" | "h" | "rings">): P[][] => runsOf(facts, false);
function runsOf({ path, w, h, rings }: Pick<Facts, "path" | "w" | "h" | "rings">, inside: boolean): P[][] {
  if (!path || path.length > 4000 || path.filter(([letter]) => letter === "M").length < 2) return [];
  const flat = flatPath(path, undefined, 0.05).filter(({ points }) => points.length > 1), [x, y, x2, y2] = boxOf(flat.flatMap(({ points }) => points)), sx = w / (x2 - x), sy = h / (y2 - y);
  if (!(sx > 0 && sy > 0 && Number.isFinite(sx * sy)) || flat.length > 24) return [];
  const place: Matrix = [sx, 0, 0, -sy, -w / 2 - x * sx, h / 2 + y * sy], all = flatPath(path, place, 0.15).filter(({ points }) => points.length > 2).map(({ points }) => points), size = Math.max(...all.map((ring) => Math.abs(area(ring))));
  const same = (a: P[], b: P[]) => { const p = middleOf(a), q = middleOf(b); return Math.abs(Math.abs(area(a)) / Math.abs(area(b)) - 1) < 0.04 && Math.hypot(p[0] - q[0], p[1] - q[1]) < 2; };
  return all.filter((ring) => Math.abs(area(ring)) < size * 0.97 && Math.abs(area(ring)) > size * 0.002)
    .filter((ring) => { const c = middleOf(ring); return rings.some((outer) => area(outer) > 0 && within(outer, c)) === inside && !rings.some((other) => area(other) < 0 && same(other, ring)); })
    .map((ring) => (area(ring) > 0 ? ring : [...ring].reverse()));
}

/** The left and right end of an outline at a height. */
function spanAt(ring: P[], y: number): [number, number] | null {
  const xs: number[] = [];
  ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length]; if (a[1] > y !== b[1] > y) xs.push(a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])); });
  return xs.length > 1 ? [Math.min(...xs), Math.max(...xs)] : null;
}

/** → its body, or null when none could be made: then the exact part is drawn. */
export function formOf(facts: Facts): Body | null {
  const { tall: T, words, linked, holding, asked, border, name, dip } = facts, level = LEVELS[facts.level] ?? LEVELS[2];
  const rings = level.off ? facts.rings.map((ring) => simpler(ring, level.off)) : facts.rings, outs = rings.filter((ring) => area(ring) > 0), ring = outs[0];
  if (!ring || T <= 0) return null;
  const [x0, y0, x1, y1] = boxOf(outs.flat()), w = x1 - x0, h = y1 - y0, s = Math.min(w, h), long = Math.max(w, h), c = middleOf(ring), seat = words ? 1 : 0;
  const whole = rings.reduce((sum, each) => sum + area(each), 0);
  const make = (kind: string, crease: number, build: (sheet: Sheet) => boolean | void, more: Partial<Body> = {}, off = 0.004): Body | null => {
    const sheet = new Sheet();
    if (build(sheet) === false || !(Math.abs(sheet.covers() / whole - 1) < off)) return null;
    const skin = sheet.skin(crease), material = MATERIAL[asked.material ?? (facts.glows ? "glow" : "matte")];
    return { ...skin, ...PLAIN, kind, material, seat: skin.max[2], picture: facts.picture, ...more, ...(asked.material && { material }) };
  };
  const slab = (kind = "slab", round = Math.min(7, s * 0.08), to = T, more: Partial<Body> = {}) => make(kind, 40, (sheet) => Boolean(plate(sheet, rings, { to, round, steps: level.steps, border, seat, dip, under: true })), more) ?? make(kind, 40, (sheet) => Boolean(plate(sheet, rings, { to, round: 0, steps: 1, seat, dip, under: true })), more, 0.02);
  const glossy = { material: MATERIAL.glossy }, drawn = (share: number, up?: Facts["round"]) => { const at = measured(ring, share, up); return make("drum", 50, (sheet) => { drum(sheet, ring, at, level.round, h > 0.5 * w, words); }, { ...glossy, ...drumOf(at), ...(!at.same && { picture: "whole" }) }, at.same ? 0.15 : 99); };
  // What it is on the slate and in files is settled there.
  if (facts.round) return drawn(facts.round.share, facts.round);
  const stands = facts.free && asked.pose !== "lies" ? LEAN.card : 0;

  const inner = outs.length === 1 && (!holding || facts.carries) ? linesInside(facts) : [], ellipse = (r: P[]) => { const [a, b, d, e] = boxOf(r); return Math.abs(area(r) / ((d - a) * (e - b)) - Math.PI / 4) < 0.03; };
  const auto = !asked.body, lid = auto || asked.body === "drum" ? inner.find((r) => { const [a, b, d, e] = boxOf(r); return curved(r) > 0.5 && isLid((a - x0) / w, (y1 - e) / h, (d - x0) / w, (y1 - b) / h, Math.abs(area(r) / ((d - a) * (e - b)))); }) : undefined;
  if (holding && !lid) return slab("tray", Math.min(5, T / 2));
  if (facts.bar && auto) return slab("bar", Math.min(5, s * 0.07), Math.min(T, s * 0.8), { hinge: LEAN.bar, foot: y0 });
  if (asked.body === "slab") return slab();
  if (facts.image || asked.body === "panel") return slab("panel", 2.5, 10, { hinge: stands, foot: y0 });
  const plainBox = /^(rounded)?rectangle$/.test(name);
  if (plainBox && !asked.body) return slab();

  if (auto || asked.body === "drum") {
    if (lid) { const made = drawn((y1 - boxOf(lid)[1]) / 2 / h); if (made) return made; }
    if (holding) return slab("tray", Math.min(5, T / 2));
    const end = inner.find((r) => { const [a, b, d, e] = boxOf(r); return Math.abs(b - y0) < 0.03 * h && Math.abs(e - y1) < 0.03 * h && (Math.abs(a - x0) < 0.02 * w || Math.abs(d - x1) < 0.02 * w) && d - a < 0.5 * w && ellipse(r); });
    if (end) { const made = make("pipe", 50, (sheet) => pipe(sheet, ring, end, level.round), { ...glossy, seat: h / 2 }, 0.02); if (made) return made; }
  }
  const flaps = facts.picture === "whole" && outs.length === 1 ? flapsOf(facts) : [];
  if ((inner.length || flaps.length) && auto) {
    // What is drawn inside an outline stands a little higher than what is round it.
    const made = make("layers", 40, (sheet) => {
      if (!plate(sheet, rings, { to: T, round: 4, steps: level.steps, border, seat, dip, under: true })) return false;
      for (const r of inner.sort((a, b) => area(b) - area(a))) { const smaller = inset(r, 0.8) ?? r, before = sheet.tri.length; if (!plate(sheet, [smaller], { from: T - 1, to: T + 5, round: 2.5, steps: Math.min(2, level.steps), rim: INNER, seat, dip })) sheet.tri.length = before; }
      for (const r of flaps) plate(sheet, [r], { from: T - 6, to: T - 1, round: 1.5, steps: 1, rim: INNER, under: true });
    }, { seat: inner.length ? T + 5 : T, hollow: flaps.length > 0 }, 9);
    if (made) return made;
  }
  if ((auto && /^stickynote$/.test(name)) || asked.body === "paper") {
    const lift = ([x, y]: P) => { const d = Math.max(0, ((x - x0) / w + (1 - (y - y0) / h) - 1.2) / 0.8); return 3 + 54 * d * d * Math.min(1, s / 160); }, fine = finer(ring, s / (level.fine / 3)), rows = Math.max(2, Math.round(level.rings / 2));
    const made = starred(ring, c) && make("paper", 40, (sheet) => {
      const dip = toward(fine, c, 0.985);
      let row = sheet.row(fine, lift, 0, 0, dip), points = fine;
      sheet.loft(sheet.row(fine, (p) => Math.max(0, lift(p) - 2.4), 0, 0, dip), row);
      for (let k = 1; k <= rows; k++) { points = toward(fine, c, k === rows ? 0.02 : 1 - k / rows); const next = sheet.row(points, lift, 1e3, seat); sheet.loft(row, next); row = next; }
      sheet.cap([row], [points]);
      sheet.line(fine, (i) => lift(fine[i]));
    }, { seat: 3.2 });
    if (made) return made;
  }
  const corners = cornersOf(ring), low = corners[0];
  if (auto && !words && corners.length === 1 && low[1] < y0 + h * 0.02 && h > w) return slab("pin", Math.min(9, s * 0.09), Math.min(T, s * 0.22), { ...glossy, hinge: stands, foot: y0 });

  const seen = starred(ring, c);
  if (rings.length > 1 || !seen) {
    if (auto && rings.length === 1 && soft(ring)) { const made = slab("cushion", Math.min(T * 0.6, s * 0.16)); if (made) return made; }
    const hole = rings.filter((r) => area(r) < 0), hub = auto && hole.length === 1 && cornersOf(hole[0]).length <= 1 && corners.length > 12 && Math.hypot(middleOf(hole[0])[0] - c[0], middleOf(hole[0])[1] - c[1]) < s * 0.03 ? inset(hole[0], Math.sqrt(-area(hole[0]) / Math.PI) * 0.45) : null;
    const made = hub && make("wheel", 40, (sheet) => Boolean(plate(sheet, rings, { to: T, round: Math.min(5, s * 0.05), steps: level.steps, border, seat, dip, under: true }) && plate(sheet, [[...hub].reverse(), hole[0]], { from: T - 0.5, to: T * 1.35, round: 3, steps: Math.min(2, level.steps), rim: INNER })), {}, 0.2);
    return made || slab("plate", Math.min(5, s * 0.05));
  }
  const round = corners.length <= 1 && ring.length > 12 && !boxy(ring), up = { c, dip: dip ?? 0, border, words: Boolean(words), rings: level.rings };
  const ball = () => make("ball", 60, (sheet) => rise(sheet, finer(ring, (long * 3) / level.fine), { ...up, high: s * 0.5, seat: 0, foot: 0 }), glossy);
  const dome = () => make("pebble", 60, (sheet) => rise(sheet, ring, { ...up, high: T * 1.15, seat: Math.min(0.9, reachOf(ring, c, words) * 1.05), foot: linked ? 0.62 : 0.25 }));
  if (asked.body === "ball" || (auto && round && !words)) return ball() ?? slab();
  if (asked.body === "dome" || (auto && round)) return dome() ?? slab();
  const turn = bends(corners).map((t) => t > 0), straight = corners.length > 2 && Math.abs(area(corners) / whole - 1) < 0.004, star = corners.length >= 6 && corners.length % 2 === 0 && turn.every((t, i) => t !== turn[(i + 1) % turn.length]);
  const upright = corners.length === 4 && corners.every((p) => [x0, x1].some((x) => Math.abs(p[0] - x) < 1) && [y0, y1].some((y) => Math.abs(p[1] - y) < 1));
  if (asked.body === "gem" || (auto && straight && !upright && corners.length <= 24 && (star || turn.every(Boolean)))) {
    const stone = straight ? corners : ring, most = Math.min(0.88, reachOf(stone, c, words) * 1.04 || (star || corners.length <= 4 ? 0 : 0.5)), high = Math.max(T * 0.6, Math.min(words ? T : T * 1.4, T * 0.35 + nearest([stone], c) * 0.8));
    return make("gem", 4, (sheet) => rise(sheet, stone, { ...up, high, seat: most, foot: linked ? 0.7 : 0.35, rings: 1, straight: true })) ?? slab();
  }
  if (asked.body === "puff" || (auto && !straight && soft(ring))) return make("puff", 34, (sheet) => rise(sheet, finer(ring, long / level.fine), { ...up, high: T * 1.5, seat: Math.min(0.86, reachOf(ring, c, words) * 1.02), foot: linked ? 0.62 : 0.18 })) ?? slab();
  return slab();
}
/** More than half of it runs in curves, and it is no box with round corners. */
const soft = (ring: P[]) => !boxy(ring) && curved(ring) > 0.5;

/**
 * The usual drawing of a cylinder is what a real one looks like from a little above: half its lid's height against half
 * its width is the sine of that angle. So this is that cylinder, already in its place, and it only has to get up: swung
 * about its foot, and set upright on it as it does (../stage/glsl.ts). `up`: as wide and as high as the one on the slate,
 * which may be more or less than the drawing shows; `same`: it is not, so the drawing is a picture of it from the start.
 */
function measured(ring: P[], share: number, up?: Facts["round"]) {
  const [x0, y0, x1, y1] = boxOf(ring), R = (x1 - x0) / 2, sin = Math.min(0.95, (share * (y1 - y0)) / R), cos = Math.sqrt(1 - sin * sin), low = y0 + R * sin, top = y1 - R * sin, cx = (x0 + x1) / 2;
  const foot = ring.filter((p) => Math.abs(p[1] - low) < (y1 - y0) * 0.05).map((p) => Math.abs(p[0] - cx)), { r = R, high = (top - low) / cos } = up ?? {}, long = high * cos, mid = (y0 + y1) / 2;
  // from: its foot line in the drawing, or as far from the middle as it is high.
  return { R, R2: foot.length ? Math.max(...foot) : R, sin, cos, low, top, cx, k: r / R, long, from: mid - long / 2, mid, same: Math.abs(r / R - 1) < 0.01 && Math.abs(long / (top - low) - 1) < 0.01 };
}
const drumOf = ({ R, k, sin, cos, from, mid, cx, long }: ReturnType<typeof measured>): Partial<Body> => ({ hinge: Math.PI / 2 - Math.asin(sin), foot: from, shift: mid - from, bend: R * k, mid: cx, seat: R * k * cos, high: long / cos });
function drum(sheet: Sheet, ring: P[], { R, R2, sin, cos, low, top, cx, k, long, from }: ReturnType<typeof measured>, n: number, banded: boolean, words: Facts["words"]) {
  // t: how far up it; r, a: from its middle, as in the drawing, where its color comes from.
  const wall = (r: number, t: number, a: number): number => { const x = r * Math.cos(a), dy = r * sin * Math.sin(a); return sheet.add(cx + x * k, from + long * t - dy * k, r * k * cos * Math.sin(a), 1e3, 0, cx + x * 0.99, low + (top - low) * t - dy); };
  // Two shallow bands: a database is a stack. They go round above and below its words, not through them.
  const up = (y: number) => (y + R * k * sin - from) / long, under = words ? Math.min(0.36, up(words.y - words.h / 2) - 0.05) : 0.36, over = words ? Math.max(under + 0.3, up(words.y + words.h / 2) + 0.05) : 0.7, bands = [under, over].filter((t) => t > 0.08 && t < 0.92);
  const steps: Array<[number, number]> = banded && Math.abs(R - R2) < 1 && n > 12 ? bands.reduce((all, t) => [...all, [t - 0.018, 1], [t - 0.006, 0.955], [t + 0.006, 0.955], [t + 0.018, 1]] as Array<[number, number]>, [[0, 1]] as Array<[number, number]>).concat([[1, 1]]) : [[0, 1], [1, 1]];
  const rows = steps.map(([t, by]) => Array.from({ length: n + 1 }, (_, i) => wall((R2 + (R - R2) * t) * by, t, Math.PI - (i / n) * Math.PI)));
  for (let i = 0; i + 1 < rows.length; i++) for (let j = 0; j < n; j++) sheet.tri.push(rows[i][j], rows[i][j + 1], rows[i + 1][j + 1], rows[i][j], rows[i + 1][j + 1], rows[i + 1][j]);
  // The lid, with a low rim round it. It is painted as the drawing is inside its border, which stays on the wall.
  const disc = (r: number, up: number) => Array.from({ length: 2 * n }, (_, i) => { const a = -Math.PI + (i / n) * Math.PI, x = r * Math.cos(a), y = r * Math.sin(a); return sheet.add(cx + x * k, from + long + (y * sin + up * cos) * k, (up * sin - y * cos) * k, 1e3, 0, cx + x * 0.955, top + y * sin * 0.9); });
  const discs = [disc(R, 0), disc(R * 0.94, 0), disc(R * 0.9, -R * 0.045), disc(1e-3, -R * 0.045)];
  for (let i = 0; i < 3; i++) sheet.loft(discs[i], discs[i + 1]);
  sheet.line(ring.map(([x, y]): P => [cx + (x - cx) * k, y > top ? from + long + (y - top) * k : y < low ? from + (y - low) * k : from + ((y - low) / (top - low)) * long]), (i) => (ring[i][1] > top ? -R * k * cos * Math.min(1, (ring[i][1] - top) / (R * sin)) : 1));
}
/** A cylinder on its side. */
function pipe(sheet: Sheet, ring: P[], end: P[], n: number): boolean {
  const [, y0, , y1] = boxOf(ring), R = (y1 - y0) / 2, cy = (y0 + y1) / 2, rows: number[][] = [];
  for (let k = 0; k <= n; k++) {
    const a = Math.PI * (k / n), y = cy - R * 0.9995 * Math.cos(a), span = spanAt(ring, y);
    if (!span) return false;
    const z = R * Math.sin(a), mark = spanAt(end, y), left = mark && Math.abs(mark[0] - span[0]) < Math.abs(mark[1] - span[1]), cut = mark ? (left ? mark[1] : mark[0]) : span[0];
    // The open end is a dish: it dips a little where the drawing shows its mouth.
    rows.push([sheet.add(span[0], y, 0), sheet.add(span[0], y, z * (left ? 0.86 : 1)), sheet.add(cut, y, z * (mark ? 0.86 : 1)), sheet.add(cut, y, z), sheet.add(span[1], y, z * (mark && !left ? 0.86 : 1)), sheet.add(span[1], y, 0)]);
  }
  for (let k = 0; k < n; k++) for (let i = 0; i < 5; i++) { const [a, b] = [rows[k], rows[k + 1]]; sheet.tri.push(a[i], a[i + 1], b[i + 1], a[i], b[i + 1], b[i]); }
  sheet.line(ring, () => 1);
  return true;
}
