/** Colors as notes store them. Pure. */
import type { Rgba } from "./types";
/** "#rgb", "#rrggbb(aa)", rgb(), hsl() or a name; null for none ("none", "transparent"). */
export declare function readColor(value: unknown): Rgba | null;
/** A note's fill as one color: a gradient is the mean of its colors. null: it is not filled. */
export declare function noteFill(options: Record<string, any>): Rgba | null;
