import type { Kernel } from "./types";
/** The mesh kernel, from manifold.wasm (its bytes, or an address to fetch it from). Load it once and keep it. */
export declare function loadKernel(wasm: ArrayBuffer | string): Promise<Kernel>;
