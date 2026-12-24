/**
 * Which body a note stands as, in the working view and in files. A drawing of a body is that body: the usual cylinder of a
 * database, the box of a deployment node. A flat figure stays a slab. It is known by the drawing's own lines, never by a
 * name, so saved slates, imports and described shapes have it too. Pure.
 *
 * A body stands inside its note's box: a cylinder is round, as wide as the short side, middle on middle. So from the top
 * it lies where the note lies in 2D, and nothing it stands beside is touched.
 */
import { getShape, resolveShapePath } from "../core/ShapeRegistry";
import { type BodyKind, bodyWord, isLid } from "./body";
import { boxLoop, flattenLoop, loopArea, loopBounds } from "./geom";
import { noteBox, noteMatrix, placeAll, readPath } from "./profile";
import type { Loop, P, Region } from "./types";

export interface Standing { kind: BodyKind; /** Its foot, in the note's place. */ regions: Region[]; high: number }
/** What a drawing shows. lid: half the height of a cylinder's lid; front: where the front of a box begins. Both shares of the drawing's height. */
type Picture = { kind: "drum"; lid: number } | { kind: "box"; front: number };

/** Lying wider than this many times its height, a drawing keeps its outline: a round foot in it would be tiny. */
const WIDEST = 2.5;
/** The most a drawn cylinder is higher than wide. */
const TALLEST = 1.5;

const known = new Map<string, Picture | null>();
function pictureIn(path: string): Picture | null {
  let found = known.get(path);
  if (found !== undefined) return found;
  try { found = look(path); } catch { found = null; }
  if (known.size > 400) known.clear();
  if (path.length < 20_000) known.set(path, found);
  return found;
}

function look(path: string): Picture | null {
  const { loops: all, box, segments } = readPath(path.trimStart());
  if (!box || segments > 60) return null;
  const [x, y] = box.min, w = box.max[0] - x, h = box.max[1] - y, near = (a: number, b: number) => Math.abs(a - b) < 0.02;
  if (!(w > 0 && h > 0)) return null;
  const loops = all.map((loop) => { const { min, max } = loopBounds([loop])!, area = Math.abs(loopArea(loop)); return { loop, left: (min[0] - x) / w, top: (min[1] - y) / h, right: (max[0] - x) / w, bottom: (max[1] - y) / h, area: area / (w * h), filled: area / ((max[0] - min[0]) * (max[1] - min[1])) }; }).filter(({ area }) => area > 1e-3);
  const round = loops.find(({ left, top, right, bottom, area }) => near(left, 0) && near(top, 0) && near(right, 1) && near(bottom, 1) && area < 0.99);
  if (round) for (const each of loops) {
    // Straight walls between two halves of the lid: that is how much of its box a cylinder's outline fills. A bucket's is less.
    const lid = (each.bottom - each.top) / 2;
    if (each !== round && isLid(each.left, each.top, each.right, each.bottom, each.filled) && near(round.area, 1 - lid * (2 - Math.PI / 2)) && round.loop.filter((seg) => seg.k === "L").every(({ a, b }) => Math.abs(a[0] - b[0]) < 0.01 * w)) return { kind: "drum", lid };
  }
  // A box seen from a corner: its front, and two sides that slant away from it, over it and beside it.
  if (loops.length !== 3 || loops.some(({ loop }) => loop.length !== 4 || loop.some((seg) => seg.k !== "L"))) return null;
  const front = loops.find(({ filled, bottom, left, right, top }) => filled > 0.999 && near(bottom, 1) && near(left, 0) !== near(right, 1) && top > 0.05 && top < 0.5 && right - left > 0.5);
  if (!front) return null;
  const over = loops.some(({ left, top, right, bottom, filled }) => filled < 0.95 && near(left, 0) && near(right, 1) && near(top, 0) && near(bottom, front.top));
  const beside = loops.some(({ left, top, right, bottom, filled }) => filled < 0.95 && near(top, 0) && near(bottom, 1) && (near(front.left, 0) ? near(left, front.right) && near(right, 1) : near(left, 0) && near(right, front.left)));
  return over && beside ? { kind: "box", front: front.top } : null;
}

/** What a note's drawing shows, whatever it stands as. */
export function pictured(options: Record<string, any>): Picture | null {
  if (options.fillRule === "evenodd") return null;
  const name = String(options.shape ?? options.shapeHint ?? "rectangle"), def = resolveShapePath(name, options.vectorPath ? String(options.vectorPath) : undefined);
  return def?.path && def !== getShape("rectangle") && def !== getShape("roundedrectangle") ? pictureIn(def.path) : null;
}

/** The body a person or an agent chose; null for the flat outline, or a word that is only for a talk. undefined: nobody chose. */
export function chosenBody(options: Record<string, any>): BodyKind | null | undefined {
  const word = bodyWord(options.solidForm);
  return word === undefined ? undefined : word === "drum" || word === "box" ? word : null;
}

/** Whether an outline is one figure that never turns inwards: a cylinder can stand for it. A gear's teeth and a star's points are the thing itself, and a word an older talk gave it does not take them away. */
function isPlain(regions: Region[]): boolean {
  if (regions.length !== 1 || regions[0].holes.length) return false;
  const points = flattenLoop(regions[0].outer, 0.5).sort((a, b) => a[0] - b[0] || a[1] - b[1]), side = (all: P[]) => all.reduce<P[]>((hull, p) => { while (hull.length > 1 && turn(hull[hull.length - 2], hull[hull.length - 1], p) <= 0) hull.pop(); hull.push(p); return hull; }, []);
  const hull = [...side(points).slice(0, -1), ...side([...points].reverse()).slice(0, -1)];
  return Math.abs(loopArea(regions[0].outer)) > 0.97 * Math.abs(hull.reduce((sum, [x, y], i) => { const [u, v] = hull[(i + 1) % hull.length]; return sum + (x * v - u * y) / 2; }, 0));
}
const turn = (a: P, b: P, c: P) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);

/** The body that a drawing shows, for one that lies no wider than WIDEST; or `chosen`, on its outline. */
export function standingOf(options: Record<string, any>, chosen?: BodyKind, outline: Region[] = []): Standing | null {
  const { width: w, height: h } = noteBox(options), picture = pictured(options), kind = chosen ?? picture?.kind;
  if (!kind || !(w > 0 && h > 0) || (!chosen && w > WIDEST * h)) return null;
  if (chosen === "drum" && picture?.kind !== "drum" && !isPlain(outline)) return null;
  const short = Math.min(w, h), m = noteMatrix(options), put = (outer: Loop) => placeAll([{ outer, holes: [] }], m);
  if (kind === "box") return { kind, regions: put(boxLoop(0, 0, w, h)), high: picture?.kind === "box" ? h * (1 - picture.front) : short };
  const r = short / 2, x = w / 2, y = h / 2, regions = put([{ k: "A", a: [x + r, y], b: [x - r, y], c: [x, y], r, ccw: true }, { k: "A", a: [x - r, y], b: [x + r, y], c: [x, y], r, ccw: true }]);
  if (picture?.kind !== "drum") return { kind, regions, high: short };
  // The drawing says how high it is: half its lid against half its width is the angle it is seen from.
  const lid = picture.lid * h, sin = Math.min(0.95, (2 * lid) / w);
  return { kind, regions, high: Math.min(TALLEST * w, (h - 2 * lid) / Math.sqrt(1 - sin * sin)) };
}
