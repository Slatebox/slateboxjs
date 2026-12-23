/**
 * manifold's own module, started from bytes we are given. It never looks for its .wasm itself: the browser, a worker and
 * the server each keep that file somewhere else (dist/manifold.wasm is the one this package ships). The script around
 * the wasm is a chunk of its own, loaded only when a slate needs the kernel.
 */
import type { ManifoldToplevel } from "manifold-3d";
export declare function loadManifold(wasm: ArrayBuffer | string): Promise<ManifoldToplevel>;
