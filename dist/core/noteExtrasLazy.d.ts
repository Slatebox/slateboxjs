/**
 * noteExtrasLazy.ts: the canvas entry's stand-in for noteExtras.ts (vite.canvas.config.ts swaps it in for the
 * core's "./noteExtras" imports). A page that only draws plain notes never fetches the infographic note code (role
 * and part attributes, artwork, the type and artwork packages): it arrives the first time a note or a package asks
 * for it, and what was asked is done then, in the order it was asked. Every other build imports noteExtras.ts
 * itself, so nothing changes there. Keeps the homepage first load within its budget
 * (tests/unit/canvas-first-load.test.ts).
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
/** Nothing was written before the code arrived, so a note with no role has nothing to take off until then. */
export declare function applyRoleAttributes(node: any): void;
/** An artwork is drawn once its code is here (Artwork.ts draws it asynchronously in every build). */
export declare function drawArtwork(node: any): void;
/**
 * A ghost's markup: an artwork note's is null until its code is here (as Artwork.ts answers before its drawing part
 * arrives); a legacy shape's is answered at once by the same rule (legacySvg.ts).
 */
export declare function previewMarkup(node: any): string | null;
export declare function applyTypePackage(slate: Slate, pkg: SlatePackage): void;
export declare function applyArtworkPackage(slate: Slate, pkg: SlatePackage): void;
export declare function applyNoteRoleOptions(node: any, data: Record<string, unknown>): void;
