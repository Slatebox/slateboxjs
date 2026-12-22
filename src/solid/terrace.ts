/**
 * A solid as what its outline bounds at each height. Seen from above, a part with holes and pockets is a terrace: every
 * place has one height, 0 where a hole goes through. Where the height changes there is a wall.
 */
import { arrange, boundary, CLEAR, join, NEAR, regionsOf, settled, turnRound, type Directed } from "./arrange";
import { flattenLoop, loopBounds } from "./geom";
import type { P, Region, Seg, Solid, SolidModel } from "./types";

/** Up from the solid's own base, in slate units. The higher side is on the wall's left. */
export interface Wall extends Directed {
  low: number;
  high: number;
}
/** A side of a wall in use: turned round, its u is the wall's v. */
export interface Side extends Directed {
  wall: Wall;
}

/** What takes material off, by the height it leaves; a cut that does not start at the top has no place here. */
function floors(solid: Solid, blind: boolean): Map<number, Region[]> | null {
  const { base, thickness } = solid, found = new Map<number, Region[]>();
  const cuts = [
    ...solid.pockets.map((pocket) => ({ region: pocket.region, floor: thickness - pocket.depth })),
    ...solid.crossCuts.map((cut) => ({ region: cut.region, floor: cut.z1 < base + thickness - NEAR ? NaN : cut.z0 - base })),
  ];
  for (const { region, floor } of cuts) {
    if (Number.isNaN(floor)) return null;
    const through = floor <= NEAR;
    if (!through && !blind) continue;
    const at = through ? 0 : [...found.keys()].find((z) => z && Math.abs(z - floor) <= NEAR) ?? floor;
    found.set(at, [...(found.get(at) ?? []), region]);
  }
  return found;
}

/**
 * The walls of a solid, or null when its outlines cannot be worked out exactly. blind: false leaves out what does not
 * go through.
 */
export function terrace(solid: Solid, blind = true): Wall[] | null {
  const cut = floors(solid, blind);
  if (!cut) return null;
  const heights = [...cut.keys()], laid = arrange([solid.regions, ...cut.values()]);
  if (!laid) return null;
  return settled(() => {
    const height = (cover: number[]) => cover[0] ? heights.reduce((low, z, i) => (cover[i + 1] ? Math.min(low, z) : low), solid.thickness) : 0;
    const walls: Array<Wall & { dropped: P[]; gone?: boolean }> = [], at = new Map<number, typeof walls>();
    for (const edge of laid.edges) {
      const left = height(edge.left), right = height(edge.right);
      if (left === right) continue;
      const wall = { ...(left > right ? edge : turnRound<Directed>(edge)), low: Math.min(left, right), high: Math.max(left, right), dropped: [] };
      walls.push(wall);
      for (const v of [wall.u, wall.v]) { const list = at.get(v); if (list) list.push(wall); else at.set(v, [wall]); }
    }
    // One wall for two that were only cut apart: along one line, or round one circle. A whole circle stays two halves.
    for (const most of [Math.PI, 2 * Math.PI - 1e-6]) for (const [v, list] of at) {
      if (list.length !== 2) continue;
      const [p, q] = list[0].v === v ? list : [list[1], list[0]];
      if (p.v !== v || q.u !== v || p.u === q.v || p.low !== q.low || p.high !== q.high) continue;
      const dropped = [...p.dropped, p.seg.b, ...q.dropped], seg = join(p.seg, q.seg, most, dropped);
      if (!seg) continue;
      Object.assign(p, { seg, v: q.v, dropped });
      q.gone = true;
      const end = at.get(q.v)!;
      end[end.indexOf(q)] = p;
    }
    return walls.filter((wall) => !wall.gone).map(({ seg, u, v, low, high }) => ({ seg, u, v, low, high }));
  });
}

/** The edges round everything that is exactly `z` high, or, with `over`, higher than that; on their left. */
export const sidesAt = (walls: Wall[], z: number, over = false): Side[] => walls.flatMap((wall): Side[] => {
  const left = over ? wall.high > z : wall.high === z, right = over ? wall.low > z : wall.low === z;
  const side = { seg: wall.seg, u: wall.u, v: wall.v, wall };
  return left === right ? [] : [left ? side : turnRound(side)];
});
export const regionsAt = (walls: Wall[], z: number, over = false): Region[] | null => settled(() => regionsOf(sidesAt(walls, z, over)));

/** The region with its ovals and Bezier curves as short lines within `tolerance` (slate units). Arcs stay arcs. */
export function straightened(region: Region, tolerance: number): Region {
  const loop = (segs: Seg[]) => segs.flatMap((seg): Seg[] => {
    if (seg.k === "L" || seg.k === "A") return [seg];
    const points = [...flattenLoop([seg], tolerance), seg.b];
    return points.slice(1).map((b, i) => ({ k: "L", a: points[i], b }));
  });
  return { outer: loop(region.outer), holes: region.holes.map(loop) };
}
export const isStraight = (region: Region): boolean => [region.outer, ...region.holes].every((loop) => loop.every((seg) => seg.k === "L" || seg.k === "A"));
export const straightSolid = (solid: Solid, tolerance: number): Solid => ({
  ...solid, regions: solid.regions.map((one) => straightened(one, tolerance)),
  pockets: solid.pockets.map((one) => ({ ...one, region: straightened(one.region, tolerance) })),
  crossCuts: solid.crossCuts.map((one) => ({ ...one, region: straightened(one.region, tolerance) })),
});

/** Whether a flat file can hold what goes through a solid (blind: and its pockets): as it is, or in short lines within `tolerance`. */
export const cutsFlat = (solid: Solid, tolerance: number, blind = false): boolean => [() => solid, () => straightSolid(solid, tolerance)].some((shape) => {
  const walls = terrace(shape(), blind);
  return walls && regionsAt(walls, 0, true);
});

/** Pairs of solids looked at closely: a few seconds. */
const MOST_LOOKS = 50_000;

/** Whether two lists of regions cover some place together; null when that cannot be settled. */
function share(a: Region[], b: Region[]): boolean | null {
  const laid = arrange([a, b]);
  return laid && boundary(laid.edges, ([x, y]) => x > 0 && y > 0).length > 0;
}

/**
 * Pairs of solids that take the same place. plan: also those that lie over each other at different heights, which a
 * flat drawing cannot hold. Solids that only touch are no pair. It stops looking after 20 pairs.
 * null: too many lie within each other's boxes to look at them all.
 */
export function overlaps(model: SolidModel, plan = false): Array<[Solid, Solid]> | null {
  const found: Array<[Solid, Solid]> = [], tolerance = 0.01;
  let looked = 0;
  const boxed = model.solids.map((solid) => ({ solid, box: loopBounds(solid.regions.map((one) => one.outer)) })).filter((one) => one.box).sort((a, b) => a.box!.min[0] - b.box!.min[0]);
  /** Where a solid has material just over height z (over the floor). */
  const material = (solid: Solid, z: number, straight: boolean): Region[] | null => {
    if (!solid.pockets.length && !solid.crossCuts.length) return solid.regions.map((one) => (straight ? straightened(one, tolerance) : one));
    const walls = terrace(straight ? straightSolid(solid, tolerance) : solid);
    return walls && regionsAt(walls, Math.max(0, z - solid.base), true);
  };
  let open: typeof boxed = [];
  for (const b of boxed) {
    open = open.filter((a) => a.box!.max[0] > b.box!.min[0] + CLEAR);
    for (const a of open) {
      if (found.length === 20) break;
      // The pieces of one drawing are cut out of each other where they are made.
      if (a.solid.noteIds.some((id) => b.solid.noteIds.includes(id))) continue;
      if (a.box!.max[1] <= b.box!.min[1] + CLEAR || b.box!.max[1] <= a.box!.min[1] + CLEAR) continue;
      const from = Math.max(a.solid.base, b.solid.base), to = Math.min(a.solid.base + a.solid.thickness, b.solid.base + b.solid.thickness), level = to - from > NEAR;
      if (!level && !plan) continue;
      if (++looked > MOST_LOOKS) return null;
      const shared = [false, true].reduce<boolean | null>((known, straight) => {
        if (known !== null) return known;
        const [p, q] = [a, b].map(({ solid }) => material(solid, plan ? solid.base : from, straight));
        return p && q && share(p, q);
      }, null);
      // Not settled either way: better to stop a file than to make one that may be wrong.
      if (shared !== false) found.push([a.solid, b.solid]);
    }
    open.push(b);
  }
  const place = new Map(model.solids.map((solid, i) => [solid, i]));
  return found.map(([a, b]): [Solid, Solid] => (place.get(a)! < place.get(b)! ? [a, b] : [b, a])).sort((p, q) => place.get(p[0])! - place.get(q[0])! || place.get(p[1])! - place.get(q[1])!);
}
