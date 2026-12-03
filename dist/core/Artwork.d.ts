/**
 * Artwork.ts (owner: engine builder Y): the first-class artwork note and the role and part
 * attributes on a note's group. See docs/infographics-engine-contract.md section 4.
 *
 * This module is light, and always in the canvas: the role attributes, and the calls that draw an
 * artwork through ArtworkDraw.ts, which reads markup and is fetched the first time an artwork note
 * is drawn (slateParts.ts; the main entry has it from the start).
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
/** Draw (or redraw) a note's artwork into its nested <svg>. A removed note is left alone. */
export declare function drawArtwork(node: any): void;
/**
 * The markup a drag or resize ghost of a note with svgContent may draw: an artwork note's markup rebuilt from its
 * sanitized tree (null until the drawing part is here, or when the stored markup is not acceptable artwork), and a
 * legacy shape's markup only when nothing in it could run (a script, an event attribute, foreignObject, animation,
 * an entity or a javascript: address). null draws the ghost's outline alone.
 */
export declare function previewMarkup(node: any): string | null;
/** Whether a legacy shape's markup holds nothing that could run (it is drawn as it is; an unsafe one is not drawn). */
export declare function legacySvgDrawable(svg: string): boolean;
/** Write a note's role, part and accent as attributes on its group (data-sb-role, -section, -slot, -accent). */
export declare function applyRoleAttributes(node: any): void;
/**
 * onNodeArtworkChanged {id, svgContent, artwork}: the markup is sanitized again here (a package can
 * come from anyone in the room), stored, and drawn. null for both takes the artwork off.
 */
/**
 * onNodeArtworkChanged {id, svgContent, artwork}: sanitized again, stored and drawn (ArtworkDraw.ts).
 * null for both takes the artwork off.
 */
export declare function applyArtworkPackage(slate: Slate, pkg: SlatePackage): void;
