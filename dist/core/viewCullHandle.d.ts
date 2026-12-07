/**
 * viewCullHandle.ts - `slate.viewCull`: the view cull (core/viewCull.ts) is fetched the first time a host enables it,
 * so a slate that never culls loads none of it (the canvas entry's first load stays in its budget).
 */
import type { ViewCullOptions } from "./viewCull";
/** The attribute a set-aside note carries (slateboxjs.css hides it and everything in it). */
export declare const CULLED = "data-sb-culled";
/**
 * How many view culls run on the page now (core/viewCull.ts counts them in and out). While none runs, nothing on the page
 * carries the attribute, so unculled and unculledAll call `fn` and touch nothing else. The rest (all: the measure
 * itself, with measuring and deferred, its bookkeeping) arrives with core/viewCull.ts, which a running cull has loaded:
 * none of it is in the canvas first load.
 */
export interface Culling {
    active: number;
    measuring: number;
    deferred: Set<() => void>;
    all?: <T>(els: Array<Element | null | undefined>, fn: () => T) => T;
}
export declare const culling: Culling;
/**
 * unculled for several elements at once (a connector measures its line and both of its notes): each set-aside note
 * (or line) an element is drawn in, or is, is laid out for `fn`, then set aside again (core/viewCull.ts layOut).
 */
export declare const unculledAll: <T>(els: Array<Element | null | undefined>, fn: () => T) => T;
/**
 * Run `fn` (a measure of note `el`, or of anything drawn in it) with the note laid out for it, if the view cull set it
 * aside. Only that note comes back into layout, for the measure: the rest of the slate stays set aside.
 */
export declare const unculled: <T>(el: Element | null | undefined, fn: () => T) => T;
export interface ViewCullHandle {
    /** Leave notes far outside the view out of layout and paint; resolves once the cull runs. */
    enable(options?: ViewCullOptions): Promise<void>;
    /** Show every note again and stop following the view. */
    disable(): void;
    enabled(): boolean;
    /** The notes moved, came or went some way the cull did not see: rebuild its index. */
    refresh(): void;
    /** Never set aside the notes meeting `box` (slate units): what the host measures on screen. null lets go. */
    pin(box: {
        x: number;
        y: number;
        width: number;
        height: number;
    } | null): void;
    /** Run `fn` with every note laid out (to measure notes), then set aside again what is far from the view. */
    measure<T>(fn: () => T): T;
    /** How many notes are set aside now, of how many indexed. */
    stats(): {
        culled: number;
        total: number;
    };
    /** The notes kept laid out whatever the view (editor mode: the selection, the focused note, a note Tab goes to). */
    held(): string[];
    destroy(): void;
}
export declare function viewCullHandle(slate: any): ViewCullHandle;
