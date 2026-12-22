import type { Manifold } from "manifold-3d";
import { loadManifold } from "./manifoldModule";
import type { Kernel, KernelMesh } from "./types";

/** The mesh kernel, from manifold.wasm (its bytes, or an address to fetch it from). Load it once and keep it. */
export async function loadKernel(wasm: ArrayBuffer | string): Promise<Kernel> {
  const { Manifold, Mesh64 } = await loadManifold(wasm);
  // What the kernel makes stays in its own memory until it is told to let go; nothing is freed for us.
  const made = new Set<Manifold>();
  const refuse = (why: unknown): never => { throw new Error(`The 3D kernel could not work with this shape (${why}).`); };
  const keep = (one: Manifold) => {
    made.add(one);
    const status = one.status();
    return status === "NoError" ? one : refuse(status);
  };
  const load = ({ positions, indices }: KernelMesh) => {
    let one: Manifold;
    // Given a mesh that is not closed it throws, and lets go of what it had begun.
    try { one = new Manifold(new Mesh64({ numProp: 3, vertProperties: positions, triVerts: indices })); }
    catch (error) { return refuse((error as Error)?.message ?? error); }
    return keep(one);
  };
  const run = (work: () => Manifold): KernelMesh => {
    try {
      const { numProp, vertProperties, triVerts, mergeFromVert, mergeToVert } = work().getMesh64();
      // No property but a place, so nothing is split; if a later version splits, its own list puts the halves back.
      if (numProp !== 3) throw new Error("The 3D kernel answered with more than places.");
      const indices = Uint32Array.from(triVerts);
      if (mergeFromVert?.length) {
        const to = new Map(Array.from(mergeFromVert, (from, i) => [from, mergeToVert[i]]));
        for (let i = 0; i < indices.length; i++) indices[i] = to.get(indices[i]) ?? indices[i];
      }
      return { positions: Float64Array.from(vertProperties), indices };
    } finally {
      for (const one of made) { made.delete(one); one.delete(); }
    }
  };
  return {
    union: (meshes) => run(() => keep(Manifold.union(meshes.map(load)))),
    subtract: (from, cut) => run(() => {
      const whole = load(from);
      return cut.length ? keep(Manifold.difference([whole, ...cut.map(load)])) : whole;
    }),
    live: () => made.size,
  };
}
