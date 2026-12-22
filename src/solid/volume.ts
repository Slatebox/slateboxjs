/** What a solid's outlines say it holds. The check tells it, and every mesh is held to it (mesh.ts). Slate units, cubed. */
import { regionArea } from "./geom";
import { flatArea, relate } from "./loops";
import { regionsArea } from "./profile";
import type { CrossCut, Region, Solid } from "./types";

const EVEN = 1e-6;
const unjoined = new WeakMap<Solid, boolean>();
/** Whether some regions of one solid cover each other: a group whose notes could not be joined exactly. */
export function isLoose(solid: Solid): boolean {
  const { regions } = solid;
  let loose = unjoined.get(solid);
  if (loose === undefined) unjoined.set(solid, (loose = solid.unjoined || regions.length > 1 && regions.some((region, i) => regions.slice(i + 1).some((other) => relate([region], [other]).overlap))));
  return loose;
}

/** Everything that is cut from a solid, by the heights it is cut between. */
const cutsOf = ({ crossCuts, pockets, base, thickness }: Solid): Array<Pick<CrossCut, "region" | "z0" | "z1">> =>
  [...crossCuts, ...pockets.map(({ region, depth }) => ({ region, z0: base + thickness - depth, z1: base + thickness }))];
const at = (cuts: ReturnType<typeof cutsOf>, low: number, high: number): Region[] => cuts.filter((cut) => cut.z0 <= low + EVEN && cut.z1 >= high - EVEN).map(({ region }) => region);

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
