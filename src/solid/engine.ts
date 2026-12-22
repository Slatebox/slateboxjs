/**
 * The engine behind the view (types.ts SolidEngine), run where it is called. A page runs it in a worker, a server in a
 * thread, and a test as it is; none of them meshes, checks or writes a slate in its own way.
 *
 * The work is in two parts, each fetched by the first call that needs it: core.ts (a slate as solids, and their meshes)
 * and files.ts (the check, the files and the picture). Opening 3D fetches the first only.
 */
import type { Kernel, SolidEngine } from "./types";

const core = () => import("./core"), files = () => import("./files");

/** Everything that works on a slate or a model at once, without a promise, for a worker or a server that does more than solidEngine does. */
export const loadSolids = async () => ({ ...(await core()), ...(await files()) });

/** kernel: how to get the mesh kernel (loadKernel). It is asked for once, by the first slate that needs it. */
export function solidEngine({ kernel }: { kernel?: () => Promise<Kernel> } = {}): SolidEngine {
  let loading: Promise<Kernel> | undefined, turn: Promise<unknown> = Promise.resolve(), builder: SolidEngine["build"] | undefined;
  /** The kernel, loaded once. Not kept when it did not load: the next slate asks again. */
  const load = kernel && (() => (loading ??= kernel().catch((problem) => { loading = undefined; throw problem; })));
  /** Tried without the kernel, and again with it only when some shape turns out to need it. */
  const kernelled = async <T>(work: (kernel?: Kernel) => T | Promise<T>): Promise<T> => {
    try { return await work(); } catch (error) { if (!load || !(await core()).needsMeshKernel(error)) throw error; }
    return work(await load());
  };
  return {
    // One at a time: each is told as what differs from the one before.
    build: (request) => {
      const next = turn.then(async () => (builder ??= (await core()).solidBuilder(load))(request));
      turn = next.catch(() => {});
      return next;
    },
    check: async ({ slate, ids, space, ...options }) => {
      const [{ resolveSolids }, { checkSolids }] = await Promise.all([core(), files()]);
      return checkSolids(resolveSolids(slate, { ids, space }), options);
    },
    write: async ({ slate, ids, space, ...options }) => {
      const [{ resolveSolids }, { writeSolids }] = await Promise.all([core(), files()]);
      return kernelled((ready) => writeSolids(resolveSolids(slate, { ids, space }), { ...options, kernel: ready }));
    },
    picture: async ({ slate, ids, space, ...options }) => {
      const [{ resolveSolids }, { drawSolids }] = await Promise.all([core(), files()]);
      return kernelled((ready) => drawSolids(resolveSolids(slate, { ids, space }), { ...options, kernel: ready }));
    },
    destroy() { builder = undefined; },
  };
}
