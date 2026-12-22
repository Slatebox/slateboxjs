/**
 * manifold's own module, started from bytes we are given. It never looks for its .wasm itself: the browser, a worker and
 * the server each keep that file somewhere else (dist/manifold.wasm is the one this package ships). The script around
 * the wasm is a chunk of its own, loaded only when a slate needs the kernel.
 */
import type { ManifoldToplevel } from "manifold-3d";

export async function loadManifold(wasm: ArrayBuffer | string): Promise<ManifoldToplevel> {
  let bytes: ArrayBuffer;
  if (typeof wasm === "string") {
    const answer = await fetch(wasm);
    if (!answer.ok) throw new Error(`The 3D kernel did not load (${answer.status}).`);
    bytes = await answer.arrayBuffer();
  } else bytes = wasm;
  const { default: start } = await import("manifold-3d");
  // wasmBinary is a setting of the script (Emscripten's) that its types leave out.
  const manifold = await start({ wasmBinary: bytes } as unknown as Parameters<typeof start>[0]);
  manifold.setup();
  return manifold;
}
