/**
 * viewCullHandle.ts - `slate.viewCull`: the view cull (core/viewCull.ts) is fetched the first time a host enables it,
 * so a slate that never culls loads none of it (the canvas entry's first load stays in its budget).
 */
import type { ViewCullOptions } from "./viewCull";
/** The attribute a set-aside note carries (slateboxjs.css hides it and everything in it). */
export declare const CULLED = "data-sb-culled";
export interface ViewCullHandle {
    /** Leave notes far outside the view out of layout and paint; resolves once the cull runs. */
    enable(options?: ViewCullOptions): Promise<void>;
    /** Show every note again and stop following the view. */
    disable(): void;
    enabled(): boolean;
    /** The notes moved, came or went some way the cull did not see: rebuild its index. */
    refresh(): void;
    /** How many notes are set aside now, of how many indexed. */
    stats(): {
        culled: number;
        total: number;
    };
    destroy(): void;
}
export declare function viewCullHandle(slate: any): ViewCullHandle;
