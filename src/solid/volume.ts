/** What a solid's outlines say it holds. The check tells it, and every mesh is held to it (mesh.ts). Slate units, cubed. */
import { loopBounds, regionArea } from "./geom";
import { flatArea, reachOf, relate } from "./loops";
import { regionsArea } from "./profile";
import type { CrossCut, P, Region, Solid } from "./types";
import { sharing } from "./work";

const EVEN = 1e-6;
const unjoined = new WeakMap<Solid, boolean>();
/** Whether some regions of one solid cover each other, or may: a group whose notes could not be joined exactly. */
export function isLoose(solid: Solid): boolean {
  const { regions } = solid;
  let loose = unjoined.get(solid);
  if (loose === undefined) unjoined.set(solid, (loose = regions.length > 1 && regions.some((region, i) => regions.slice(i + 1).some((other) => { const how = relate([region], [other]); return how.overlap || solid.unjoined && !how.clear; }))));
  return loose;
}

/** Everything that is cut from a solid, by the heights it is cut between. */
const cutsOf = ({ crossCuts, pockets, base, thickness }: Solid): Array<Pick<CrossCut, "region" | "z0" | "z1">> =>
  [...crossCuts, ...pockets.map(({ region, depth }) => ({ region, z0: base + thickness - depth, z1: base + thickness }))];
const at = (cuts: Array<Pick<CrossCut, "region" | "z0" | "z1">>, low: number, high: number): Region[] => cuts.filter((cut) => cut.z0 <= low + EVEN && cut.z1 >= high - EVEN).map(({ region }) => region);

/**
 * Its volume without what `over` takes: exact for an outline worked out exactly, and for any with straight sides.
 * slices: counted slice by slice, whatever its outlines promise about each other.
 */
export function volumeOf(solid: Solid, over: Solid[] = [], slices = over.length > 0): number {
  const { regions, pockets, crossCuts, base, thickness } = solid, top = base + thickness;
  if (!slices && !crossCuts.length && !isLoose(solid)) return regionsArea(regions) * thickness - pockets.reduce((sum, pocket) => sum + regionArea(pocket.region) * pocket.depth, 0);
  // What is left at each height, slice by slice.
  const cuts = cutsOf(solid), others = over.map((other) => ({ low: other.base, high: other.base + other.thickness, regions: other.regions, cuts: cutsOf(other) }));
  const levels = [...new Set([base, top, ...[cuts, ...others.map((other) => other.cuts)].flat().flatMap(({ z0, z1 }) => [z0, z1]), ...others.flatMap(({ low, high }) => [low, high])])].filter((z) => z >= base && z <= top).sort((a, b) => a - b);
  return levels.slice(1).reduce((sum, z, i) => {
    const low = levels[i];
    if (z - low <= EVEN) return sum;
    return sum + (z - low) * flatArea(regions, at(cuts, low, z), others.filter((other) => other.low <= low + EVEN && other.high >= z - EVEN).map((other) => [other.regions, at(other.cuts, low, z)]));
  }, 0);
}

/**
 * How far what is left of a solid reaches, its holes and pockets taken out: the one answer to "how big is it" (the check,
 * every file's size and the view's all come from here). high: its top above its own underside. null: nothing is left.
 * Worked out once for a solid; where that would take too much (hundreds of curves through one part), its outline and
 * thickness stand for it.
 */
export function extentOf(solid: Solid): Extent | null {
  let extent = extents.get(solid);
  if (extent === undefined) extents.set(solid, (extent = (sharing(() => ({ is: measured(solid) })) ?? { is: { ...loopBounds(solid.regions.map(({ outer }) => outer))!, high: solid.thickness } }).is));
  return extent;
}
interface Extent { min: P; max: P; high: number }
const extents = new WeakMap<Solid, Extent | null>();
function measured(solid: Solid): Extent | null {
  const { regions, base, thickness } = solid, exact = loopBounds(regions.map(({ outer }) => outer)), cuts = cutsOf(solid), all = regionsArea(regions);
  if (!exact) return null;
  // Most cuts go all the way: what is left at the top is then what is left at the foot.
  let known: [open: Region[], left: ReturnType<typeof reachOf>] | undefined;
  const left = (open: Region[]) => {
    if (!known || known[0].length !== open.length || open.some((one, i) => one !== known![0][i])) known = [open, reachOf(regions, open)];
    return known[1];
  };
  // Every cut opens at the top, so the highest slice with anything in it is the top, and the lowest reaches as far as any.
  const high = [...new Set([thickness, ...cuts.map(({ z0 }) => z0 - base)])].sort((a, b) => b - a).find((z) => {
    const open = at(cuts, base + z - 2 * EVEN, base + z);
    return z > EVEN && (!open.length || (!isLoose(solid) && all - regionsArea(open) > EVEN * all) || left(open));
  });
  if (!high) return null;
  const through = at(solid.crossCuts, base, base);
  if (through.length) {
    const reach = left(through);
    if (!reach) return null;
    // Where a hole takes nothing off the edge, the edge itself and not the short sides it was looked at on.
    const near = (is: P, was: P) => is.map((v, k) => (Math.abs(v - was[k]) < 0.005 ? was[k] : v)) as P;
    return { min: near(reach.min, exact.min), max: near(reach.max, exact.max), high };
  }
  return { ...exact, high };
}
/** The same as its length each way. */
export function sizeOf(solid: Solid): [x: number, y: number, z: number] {
  const extent = extentOf(solid);
  return extent ? [extent.max[0] - extent.min[0], extent.max[1] - extent.min[1], extent.high] : [0, 0, 0];
}
