/** Every solid of a model as a mesh that keeps its own place where they overlap: for files, which 3D on the screen never fetches (files.ts). */
import { auditMesh } from "./audit";
import { boxesMeet, boxOf, relation } from "./loops";
import { finish, inTime, LEVEL, made, meshTolerance, MOST_CUTS, named, noKernel, slack, tooClose, tooMany, type Made } from "./mesh";
import { snap } from "./rings";
import type { MeshOptions, SolidMesh, SolidModel } from "./types";
import { volumeOf } from "./volume";
import { spend } from "./work";

/** Pairs of solids, by their place in the list, that share some space; with `touching`, also those that only touch (false). */
function meeting(parts: Made[], tolerance: number, touching = false): Array<[a: number, b: number, share: boolean]> {
  const out: ReturnType<typeof meeting> = [], sorted = parts.map(({ solid, bent }, i) => ({ i, solid, bent, box: boxOf(solid.regions) })).filter(({ solid }) => solid.regions.length).sort((a, b) => a.box[0] - b.box[0]);
  sorted.forEach(({ i, solid: a, bent, box }, n) => {
    for (let k = n + 1; k < sorted.length && sorted[k].box[0] <= box[2] + LEVEL; k++) {
      const { i: j, solid: b, bent: other, box: next } = sorted[k], shared = Math.min(a.base + a.thickness, b.base + b.thickness) - Math.max(a.base, b.base);
      if ((touching ? shared < -LEVEL : shared <= LEVEL) || !boxesMeet(box, next, LEVEL)) continue;
      spend(1000);
      // Sides of one curve cut in two ways run over each other a little.
      const share = shared > LEVEL && relation(a.regions, b.regions, bent || other ? tolerance * 1.5 : LEVEL).overlap;
      if (share || (touching && (({ overlap, clear }) => overlap || !clear)(relation(a.regions, b.regions, LEVEL)))) out.push([Math.min(i, j), Math.max(i, j), share]);
    }
  });
  return out;
}

/** Every solid, and for each the later ones that take some of its place, with what its volume then is. */
export function laid(model: SolidModel, options: MeshOptions, touching = false) {
  const parts = model.solids.map((solid) => made(model, solid, options)), later = new Map<number, Made[]>();
  return inTime(model.solids, () => {
    const pairs = meeting(parts, meshTolerance(model.space, options.toleranceMm), touching);
    if (pairs.length > MOST_CUTS) tooMany(model.solids);
    for (const [i, j, share] of pairs) if (share) later.set(i, [...(later.get(i) ?? []), parts[j]]);
    if (pairs.length && !options.kernel) throw noKernel(model.solids[pairs[0][0]].name);
    return {
      meets: pairs.length > 0,
      parts: parts.map((part, i) => {
        const over = later.get(i) ?? [], want = over.length ? volumeOf(part.solid, over.map(({ solid }) => solid)) : part.volume;
        return { ...part, over, want, off: [part, ...over].reduce((sum, { solid, off }) => sum + off + slack(solid), 0) };
      }),
    };
  });
}

/**
 * One closed mesh per solid, in the order of model.solids. Throws when the model needs a kernel and none is given. Where
 * solids overlap, the one painted later keeps the place; one with nothing left has no triangles.
 */
export const meshSolids = (model: SolidModel, options: MeshOptions = {}): SolidMesh[] => laid(model, options).parts.map(({ mesh, solid, over, want, off }) => {
  const left = over.length ? finish(options.kernel!.subtract(mesh, over.map((other) => other.mesh)), snap(solid.base + solid.thickness)) : mesh, { ok, volume } = auditMesh(left);
  if ((left.indices.length && !ok) || !(Math.abs(volume - want) <= off)) tooClose(solid);
  return named(solid, left);
});
