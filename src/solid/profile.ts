/**
 * A note's outline as the canvas draws it, as exact regions in the frame of types.ts. The only place y is turned round.
 *
 * A path is read and sorted into regions once, where it was drawn (its own units, y down), and kept: moving, stretching
 * or turning a note only places those regions again.
 */
import { readSegments } from "../core/PathGeometry";
import { getShape, resolveShapePath, ROUNDED_RECT_RADIUS, type ShapeDefinition } from "../core/ShapeRegistry";
import { notePos } from "../core/notePos";
import { arcAngles, loopBounds, regionArea, reverseLoop, same } from "./geom";
import { fillLoops, SPECK } from "./loops";
import { pictureOf, type Picture } from "./pictured";
import type { Loop, P, Region, Seg } from "./types";
import { SOLID_LIMITS } from "./units";

export type OutlineProblem = "no_outline" | "outline_crosses" | "too_complex";
export interface Outline {
  regions: Region[];
  /** Solid.outlineError's part of this outline. */
  error: number;
  segments: number;
  /** An open end was joined to its start with a straight line, as the canvas fills it. */
  closed: boolean;
  problem?: OutlineProblem;
  /** The body its drawing shows. */
  picture?: Picture;
}

/** x' = a x + c y + e, y' = b x + d y + f */
export type Matrix = [a: number, b: number, c: number, d: number, e: number, f: number];
const TAU = 2 * Math.PI;

const put = ([a, b, c, d, e, f]: Matrix, [x, y]: P): P => [a * x + c * y + e, b * x + d * y + f];

/** Part of the curve c + u cos t + v sin t: a circle's arc where it is one, else an oval's. */
function conic(a: P, b: P, c: P, u: P, v: P, t0: number, t1: number): Seg {
  const long = Math.hypot(...u), wide = Math.hypot(...v), dot = u[0] * v[0] + u[1] * v[1], left = u[0] * v[1] - u[1] * v[0] > 0;
  if (Math.abs(dot) <= 1e-9 * long * wide) {
    if (Math.abs(long - wide) <= 1e-9 * long) return { k: "A", a, b, c, r: (Math.hypot(a[0] - c[0], a[1] - c[1]) + Math.hypot(b[0] - c[0], b[1] - c[1])) / 2, ccw: left === t1 > t0 };
    const way = left ? 1 : -1;
    return { k: "E", a, b, c, rx: long, ry: wide, phi: Math.atan2(u[1], u[0]), t0: way * t0, t1: way * t1 };
  }
  // Two sides of the oval's box that are not its axes: turned by `by`, they are.
  const by = Math.atan2(2 * dot, long * long - wide * wide) / 2, cos = Math.cos(by), sin = Math.sin(by);
  const major: P = [u[0] * cos + v[0] * sin, u[1] * cos + v[1] * sin], minor: P = [v[0] * cos - u[0] * sin, v[1] * cos - u[1] * sin], way = left ? 1 : -1;
  return { k: "E", a, b, c, rx: Math.hypot(...major), ry: Math.hypot(...minor), phi: Math.atan2(major[1], major[0]), t0: way * (t0 - by), t1: way * (t1 - by) };
}

function place(seg: Seg, m: Matrix): Seg {
  const a = put(m, seg.a), b = put(m, seg.b);
  if (seg.k === "L") return { k: "L", a, b };
  if (seg.k === "C") return { k: "C", a, c1: put(m, seg.c1), c2: put(m, seg.c2), b };
  const turn = (x: number, y: number): P => [m[0] * x + m[2] * y, m[1] * x + m[3] * y];
  if (seg.k === "A") {
    const { from, turn: by } = arcAngles(seg);
    return conic(a, b, put(m, seg.c), turn(seg.r, 0), turn(0, seg.r), from, from + by);
  }
  const cos = Math.cos(seg.phi), sin = Math.sin(seg.phi);
  return conic(a, b, put(m, seg.c), turn(seg.rx * cos, seg.rx * sin), turn(-seg.ry * sin, seg.ry * cos), seg.t0, seg.t1);
}

/** Regions moved by a matrix. One that turns y round makes every loop turn the other way, so it is run backwards. */
export const placeAll = (regions: Region[], m: Matrix): Region[] => {
  const round = m[0] * m[3] < m[1] * m[2];
  const loop = (each: Loop) => { const moved = each.map((seg) => place(seg, m)); return round ? reverseLoop(moved) : moved; };
  return regions.map(({ outer, holes }) => ({ outer: loop(outer), holes: holes.map(loop) }));
};

// ─── Paths ───────────────────────────────────────────────────────────

const at = ({ x, y }: { x: number; y: number }): P => [x, y];
const mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

/** A cubic whose controls lie on its line, in order, is that line. */
function straight(a: P, c1: P, c2: P, b: P): boolean {
  const x = b[0] - a[0], y = b[1] - a[1], long = x * x + y * y;
  const along = [c1, c2].map((p) => ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / long), off = [c1, c2].map((p) => Math.abs((p[0] - a[0]) * y - (p[1] - a[1]) * x) / long);
  return long > 0 && Math.max(...off) <= 1e-9 && along[0] >= 0 && along[1] >= along[0] && along[1] <= 1;
}

/** gap: the longest line that had to be added to close a subpath. */
interface Drawn { loops: Loop[]; segments: number; gap: number; box: NonNullable<ReturnType<typeof loopBounds>> | null }

/** A path's subpaths, each closed as a fill closes it. */
export function readPath(path: string): Drawn {
  const loops: Loop[] = [], everything: Loop = [];
  let open: Loop = [], start: P = [0, 0], segments = 0, gap = 0;
  const add = (...segs: Loop) => { open.push(...segs); everything.push(...segs); };
  const end = () => {
    const last = open[open.length - 1];
    if (last && !same(last.b, start)) {
      open.push({ k: "L", a: last.b, b: start });
      if (open.length > 2) gap = Math.max(gap, Math.hypot(last.b[0] - start[0], last.b[1] - start[1]));
    }
    if (open.length) loops.push(open);
    open = [];
  };
  for (const part of readSegments(path)) {
    if (part.kind === "move") { end(); start = at(part.end); continue; }
    segments++;
    const a = at(part.start), b = at(part.end);
    if (part.kind === "arc") add(conic(a, b, at(part.center), at(part.axisX), at(part.axisY), part.angle, part.angle + part.sweep));
    else {
      const c1 = at(part.first), c2 = at(part.second);
      if ((same(a, c1) && same(c2, b)) || straight(a, c1, c2, b)) add({ k: "L", a, b });
      else if (!same(a, b)) add({ k: "C", a, c1, c2, b });
      else {
        // A loop in one curve: two halves, so that no segment starts where it ends.
        const p = mid(a, c1), q = mid(c1, c2), r = mid(c2, b), pq = mid(p, q), qr = mid(q, r), half = mid(pq, qr);
        add({ k: "C", a, c1: p, c2: pq, b: half }, { k: "C", a: half, c1: qr, c2: r, b });
      }
    }
    if (same(b, start)) end();
  }
  end();
  // The canvas fits the note to the box of all that is drawn, its open lines too.
  return { loops, segments, gap, box: loopBounds([everything]) };
}

/** A path sorted out. error: how far tidying may have moved its outline. */
interface Read { picture?: Picture; /** How many of its units one of the path's own is. */ scale: number; error: number; problem?: OutlineProblem; regions: Region[]; segments: number; closed: boolean; box: [x: number, y: number, width: number, height: number] }
const reads = new Map<string, Read>();
const READS_MAX = 400;

export function regionsOf(path: string, rule: "nonzero" | "evenodd"): Read {
  const key = rule + path;
  let read = reads.get(key);
  if (read) return read;
  const none: Read = { problem: "no_outline", regions: [], segments: 0, closed: false, box: [0, 0, 0, 0], error: 0, scale: 1 };
  try {
    const { loops, segments, gap, box } = readPath(path);
    // A path may be drawn 1 unit wide or 10,000, and touching is told in units: each is read near 1,000 wide. A power of
    // two moves no digit.
    const long = box ? Math.max(box.max[0] - box.min[0], box.max[1] - box.min[1]) : 0, scale = long > 0 && Number.isFinite(long) ? 2 ** Math.round(Math.log2(1000 / long)) : 1;
    const [x, y] = (box?.min ?? [0, 0]).map((v) => v * scale), width = (box?.max[0] ?? 0) * scale - x, height = (box?.max[1] ?? 0) * scale - y;
    if (!(width > 0 && height > 0 && Number.isFinite(width + height))) read = none;
    else if (segments > SOLID_LIMITS.segmentsPerNote) read = { ...none, segments, problem: "too_complex" };
    else {
      const size = Math.max(width, height), filled = fillLoops(loops.map((loop) => loop.map((seg) => place(seg, [scale, 0, 0, scale, 0, 0]))), rule, size), regions = filled?.regions;
      read = { regions: regions ?? [], error: filled?.tidied ? (size * SPECK) / 2 : 0, segments, scale, closed: gap * scale > 1e-3 * size, box: [x, y, width, height], picture: rule === "nonzero" && segments < 60 ? pictureOf(loops, box!) : undefined, ...(regions?.length ? {} : { problem: regions ? "no_outline" : "outline_crosses" }) };
    }
  } catch {
    // svg.js throws on some broken paths; the canvas then draws nothing to lift.
    read = none;
  }
  if (reads.size >= READS_MAX) reads.clear();
  if (key.length < 20_000) reads.set(key, read);
  return read;
}

/** A box with round corners, at its own size, y down: what the canvas rounds to a thousandth is exact here. */
function roundedBox(width: number, height: number, radius: number): Region {
  const r = Math.min(radius, width / 2, height / 2), outer: Loop = [];
  const corner = (c: P, a: P, b: P) => {
    const last = outer[outer.length - 1];
    if (last && !same(last.b, a)) outer.push({ k: "L", a: last.b, b: a });
    outer.push({ k: "A", a, b, c, r, ccw: true });
  };
  corner([width - r, r], [width - r, 0], [width, r]);
  corner([width - r, height - r], [width, height - r], [width - r, height]);
  corner([r, height - r], [r, height], [0, height - r]);
  corner([r, r], [0, r], [r, 0]);
  if (!same(outer[outer.length - 1].b, outer[0].a)) outer.push({ k: "L", a: outer[outer.length - 1].b, b: outer[0].a });
  return { outer, holes: [] };
}

// ─── Notes ───────────────────────────────────────────────────────────

const number = (value: unknown, fallback: number) => (value !== null && value !== "" && Number.isFinite(Number(value)) ? Number(value) : fallback);

/** A note's box and turn as the canvas reads them (its defaults: 100 x 60). */
export function noteBox(options: Record<string, any>) {
  const { rotate } = options;
  return {
    ...notePos(options, 50), width: number(options.width, 100), height: number(options.height, 60),
    turn: number(rotate && typeof rotate === "object" ? rotate.rotationAngle : rotate, 0) % 360,
  };
}

/** From a note's own box (0, 0 at its top left, y down) to its place, turned clockwise about its middle, y up. */
export function noteMatrix(options: Record<string, any>): Matrix {
  const { x, y, width, height, turn } = noteBox(options), quarter = turn / 90, right = Number.isInteger(quarter);
  // A quarter turn is exact, so its sides stay level and meet their neighbors'.
  const sin = right ? [0, 1, 0, -1][((quarter % 4) + 4) % 4] : Math.sin((turn * Math.PI) / 180), cos = right ? [1, 0, -1, 0][((quarter % 4) + 4) % 4] : Math.cos((turn * Math.PI) / 180);
  const w = width / 2, h = height / 2;
  return turn ? [cos, -sin, -sin, -cos, x + w - w * cos + h * sin, -(y + h - w * sin - h * cos)] : [1, 0, 0, -1, x, -y];
}

/** The path a note's shape is given as, when it is one of its own and not a built-in's name. */
export const ownPath = ({ shape, vectorPath }: Record<string, any>): string | null => {
  const isPath = (value: unknown): value is string => typeof value === "string" && /^\s*m/i.test(value);
  return isPath(vectorPath) && !getShape(vectorPath) ? vectorPath : (!vectorPath || !getShape(String(vectorPath))) && isPath(shape) && !getShape(shape) ? shape : null;
};

/** The outline a note is drawn with. `plain`: its box, for a picture or a drawing made solid as a whole. */
export function noteOutline(options: Record<string, any>, plain = false): Outline {
  const { width, height } = noteBox(options), m = noteMatrix(options);
  if (!(width > 0 && height > 0)) return { regions: [], error: 0, segments: 0, closed: false, problem: "no_outline" };
  const shape = options.shape ?? options.shapeHint ?? "rectangle", vectorPath = options.vectorPath || undefined;
  const def: ShapeDefinition | undefined = plain ? getShape("rectangle") : resolveShapePath(String(shape), vectorPath && String(vectorPath));
  // A name no copy of the engine knows is a box with corners of 4, as the canvas falls back to.
  if (!def || def === getShape("roundedrectangle")) {
    return { regions: placeAll([roundedBox(width, height, def ? ROUNDED_RECT_RADIUS : 4)], m), error: 0, segments: 8, closed: false };
  }
  const own = def !== getShape(String(vectorPath ?? "")) && def !== getShape(String(shape));
  const path = def.pathAt?.(width, height) ?? def.path;
  // A space before it is nothing to the canvas (the shape menu's octagon has one).
  const { regions, box: [left, top, wide, high], problem, segments, closed, error, scale, picture } = regionsOf(path.trimStart(), options.fillRule === "evenodd" ? "evenodd" : "nonzero");
  let sx = width / wide, sy = height / high, dx = 0, dy = 0;
  // A circle keeps its form in a box that is not square.
  if (String(vectorPath || shape).toLowerCase() === "circle" && !plain) {
    sx = sy = Math.min(sx, sy);
    dx = (width - wide * sx) / 2;
    dy = (height - high * sy) / 2;
  }
  if (problem) return { regions: [], error: 0, segments, closed, problem };
  const [a, b, c, d, e, f] = m, x = dx - left * sx, y = dy - top * sy;
  const placed = placeAll(regions, [a * sx, b * sx, c * sy, d * sy, a * x + c * y + e, b * x + d * y + f]);
  return { regions: placed, error: ((own ? 0.05 * scale : 0) + error) * Math.max(sx, sy), segments, closed, picture };
}

export const regionsArea = (regions: Region[]): number => regions.reduce((sum, region) => sum + regionArea(region), 0);
