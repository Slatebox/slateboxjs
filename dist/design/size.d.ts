/** Page sizes: units, the box a page takes on the slate, and the safe lines of the places it is posted in. Pure. */
import type { PageSize, PageUnit } from "./types";
/** Slate units in one of the page's own units. 96 to the inch, as the printable sheet has it (workshops/gridGeometry.ts). */
export declare const UNITS_PER: Record<PageUnit, number>;
/** The least and most units a note may be (keys/node.ts width). */
export declare const NOTE_UNITS: {
    least: number;
    most: number;
};
/** Three decimals: finer than a printer. */
export declare const tidy: (n: number, decimals?: number) => number;
export declare const toUnits: (n: number, unit: PageUnit) => number;
/** Slate units in the page's unit, with as few decimals as lead back to the same number of units. */
export declare function fromUnits(n: number, unit: PageUnit): number;
/** The width and height of the page's note. */
export declare const pageBox: ({ unit, w, h }: Pick<PageSize, "unit" | "w" | "h">) => {
    width: number;
    height: number;
};
export interface SafeLines {
    /** The page these were measured on, in px. On another size they keep their share of the width and height. */
    on: {
        w: number;
        h: number;
    };
    top: number;
    right: number;
    bottom: number;
    left: number;
    /** Where the numbers come from, and the day they were read. */
    source: string;
    read: string;
}
/** What the place a page is posted in covers with its own words and buttons, by the id `page.safe` holds. */
export declare const SAFE_LINES: Record<string, SafeLines>;
export type Sides = Record<"top" | "right" | "bottom" | "left", number>;
/** How far in from each edge of the page (in slate units) words must stay: the larger of its margin and its safe lines. */
export declare function keepIn(page: PageSize): Sides;
