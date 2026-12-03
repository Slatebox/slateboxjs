/**
 * exportModes.ts (owner: engine builder Y; E5): what the portable and designTools exports do to
 * the cloned canvas before it is written out. See docs/infographics-engine-contract.md section 5.
 *
 * portable: fonts embedded (woff2 the app's server subsets), real filters kept, a11y title and
 *   desc, editor cruft gone (every data-* but the role attributes), no mix-blend-mode, no url()
 *   to anything outside the file.
 * designTools (Canva, Illustrator, Figma): no <style> and no CSS, presentation attributes only;
 *   filters flattened to plain translucent shapes; line markers drawn as plain paths; text
 *   transforms are already characters (the canvas draws them so); fonts named, not embedded.
 *
 * Everything that had to be left out or changed is said in a warning sentence, never done
 * silently.
 */
import { type EmbeddedFont, type ExportA11y, type ExportMode } from "../operations/infographic";
/** The role attributes portable and designTools keep (keepRoles), and the app relies on. */
export declare const ROLE_ATTRIBUTES: readonly ["data-sb-role", "data-sb-section", "data-sb-slot", "data-sb-accent"];
export interface ModeOptions {
    mode: ExportMode;
    embedFonts?: EmbeddedFont[];
    a11y?: ExportA11y;
    keepRoles?: boolean;
}
type Point = {
    x: number;
    y: number;
};
interface PathEnds {
    start: Point;
    startAngle: number;
    end: Point;
    endAngle: number;
}
/**
 * Where a path starts and ends, and the direction it runs at each (what orient="auto" turns a
 * marker by). Reads M, L, H, V, C, S, Q, T, A and Z, absolute and relative.
 */
export declare function pathEnds(d: string): PathEnds | null;
/**
 * Finish a cloned canvas for its mode. Runs before serialization, on the clone only. Returns the
 * warnings it produced (appended to `warnings`).
 */
export declare function finishForMode(slate: any, svgNode: Element, opts: ModeOptions, warnings: string[]): void;
export {};
