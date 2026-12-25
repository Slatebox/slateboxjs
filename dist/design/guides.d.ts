import type { PageSize, PageUnit } from "./types";
/** left, top, right, bottom, in slate units (alignGuides.ts GuideBox). */
export interface Box {
    l: number;
    t: number;
    r: number;
    b: number;
}
export type Axis = "x" | "y";
/** A page's own lines, each as a box with no width (or no height): its margin, then its safe lines where they differ. */
export declare function pageLines(page: PageSize, at: Box): Box[];
/** A place where a moving box leaves equal gaps: how far it is from there, and each gap as it is now. */
export interface EqualGap {
    shift: number;
    gaps: Array<[from: number, to: number]>;
}
/**
 * Every place along an axis, within `reach`, where the box would leave equal gaps: midway between its two neighbors, or
 * as far from one as that one is from the next. `walls` are the page's two edges, which count as neighbors.
 */
export declare function equalGaps(axis: Axis, box: Box, others: readonly Box[], walls: readonly [number, number] | null, reach: number): EqualGap[];
/** A distance as a person reads it: whole pixels, hundredths of an inch, tenths of a millimeter. */
export declare const DECIMALS: Record<PageUnit, number>;
export declare const distance: (units: number, unit: PageUnit) => string;
/** The guides as a drag calls them (core/alignGuides.ts). */
interface Guides {
    GUIDE_TOLERANCE_PX: number;
    GUIDE_TOLERANCE_TOUCH_PX: number;
    place(node: any, x: number, y: number, event?: any): {
        x: number;
        y: number;
    };
    hide(node: any): void;
    end(node: any): void;
}
/**
 * The guides on a slate with a page: the same ones, asked about a stand-in for the slate that also has the page's lines as
 * notes to line up with, and the notes a dragged page takes along left out. Over that come equal gaps and distances.
 */
export declare function withPages(guides: Guides): Guides;
export {};
