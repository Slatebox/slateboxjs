/** Page sizes: units, the box a page takes on the slate, and the safe lines of the places it is posted in. Pure. */
import type { PageSize, PageUnit } from "./types";

/** Slate units in one of the page's own units. 96 to the inch, as the printable sheet has it (workshops/gridGeometry.ts). */
export const UNITS_PER: Record<PageUnit, number> = { px: 1, in: 96, mm: 96 / 25.4 };
/** The least and most units a note may be (keys/node.ts width). */
export const NOTE_UNITS = { least: 2, most: 5000 };

/** Three decimals: finer than a printer. */
export const tidy = (n: number, decimals = 3) => Math.round(n * 10 ** decimals) / 10 ** decimals;
export const toUnits = (n: number, unit: PageUnit) => tidy(n * UNITS_PER[unit]);
/** Slate units in the page's unit, with as few decimals as lead back to the same number of units. */
export function fromUnits(n: number, unit: PageUnit): number {
  for (let decimals = 0; decimals < 6; decimals += 1) {
    const length = tidy(n / UNITS_PER[unit], decimals);
    if (toUnits(length, unit) === tidy(n)) return length;
  }
  return tidy(n / UNITS_PER[unit], 6);
}

/** The width and height of the page's note. */
export const pageBox = ({ unit, w, h }: Pick<PageSize, "unit" | "w" | "h">) => ({ width: toUnits(w, unit), height: toUnits(h, unit) });

export interface SafeLines {
  /** The page these were measured on, in px. On another size they keep their share of the width and height. */
  on: { w: number; h: number };
  top: number;
  right: number;
  bottom: number;
  left: number;
  /** Where the numbers come from, and the day they were read. */
  source: string;
  read: string;
}

/** What the place a page is posted in covers with its own words and buttons, by the id `page.safe` holds. */
export const SAFE_LINES: Record<string, SafeLines> = {
  story: {
    on: { w: 1080, h: 1920 },
    top: 269,
    right: 0,
    bottom: 672,
    left: 0,
    source: "The strictest pair found for full-screen stories, given for ads. Not yet confirmed on the network's own page.",
    read: "2026-12-21",
  },
};

export type Sides = Record<"top" | "right" | "bottom" | "left", number>;

/** How far in from each edge of the page (in slate units) words must stay: the larger of its margin and its safe lines. */
export function keepIn(page: PageSize): Sides {
  const margin = toUnits(page.margin ?? 0, page.unit);
  const { width, height } = pageBox(page);
  // An id this version does not have holds no lines.
  const lines = Object.entries(SAFE_LINES).find(([id]) => id === page.safe)?.[1];
  if (!lines) return { top: margin, right: margin, bottom: margin, left: margin };
  const across = width / lines.on.w, down = height / lines.on.h;
  return {
    top: Math.max(margin, lines.top * down),
    right: Math.max(margin, lines.right * across),
    bottom: Math.max(margin, lines.bottom * down),
    left: Math.max(margin, lines.left * across),
  };
}
