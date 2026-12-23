import type { Kernel, SolidEngine } from "./types";
/** kernel: how to get the mesh kernel, asked for by the first solid that needs it. Builds one at a time: each is told as what differs from the one before. */
export declare function solidBuilder(kernel?: () => Promise<Kernel>): SolidEngine["build"];
