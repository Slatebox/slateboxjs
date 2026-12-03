/**
 * exportFonts.ts (owner: engine builder Y; E5): the font faces a picture draws, read from the
 * picture itself. Light, so fontsUsed works in the canvas's first load without the export modes.
 */
import type { UsedFont } from "../operations/infographic";
/**
 * Every font face the picture draws, and the characters each needs (after text transforms, which
 * the canvas has already drawn as characters). Read from the picture itself, so line labels and
 * anything else a note draws are counted.
 */
export declare function facesIn(svgNode: Element): UsedFont[];
