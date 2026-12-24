import type { ResolveOptions, SolidModel, StoredSlate } from "./types";
/** The automatic thickness, in slate units, before the rules above take from it. */
export declare const AUTO_THICKNESS = 40;
/** A stored slate as solids (the rules are above, what the answer promises is in types.ts). */
export declare function resolveSolids(stored: StoredSlate, options?: ResolveOptions): SolidModel;
