/** The real engine in a worker, as an app runs it: from source, or with ?built the files of dist/. */
import type { SolidEngine } from "../../../src/solid/types";
import wasm from "../../../node_modules/manifold-3d/manifold.wasm?url";

const built = "/dist/solid.mjs";
const solid: typeof import("../../../src/solid") = self.location.search.includes("built") ? await import(/* @vite-ignore */ built) : await import("../../../src/solid");
let kernels = 0;
const engine = solid.solidEngine({ kernel: () => { kernels++; return solid.loadKernel(wasm); } });

self.onmessage = async ({ data: { id, op, request } }: MessageEvent<{ id: number; op: Exclude<keyof SolidEngine, "destroy">; request: any }>) => {
  const began = performance.now();
  try {
    const answer = await engine[op](request);
    self.postMessage({ id, answer, ms: performance.now() - began, kernels });
  } catch (error: any) {
    self.postMessage({ id, error: { name: error?.name, message: String(error?.message ?? error), issues: error?.issues } });
  }
};
self.postMessage({ ready: true });
