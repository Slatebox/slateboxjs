/**
 * Artwork.ts (owner: engine builder Y): the first-class artwork note (sanitized svgContent drawn
 * with preserveAspectRatio from its fit, token recolour, per-note id rewriting).
 * See docs/infographics-engine-contract.md.
 *
 * Stub from the contract commit: Invoker.onNodeArtworkChanged calls applyArtworkPackage.
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
export declare function applyArtworkPackage(_slate: Slate, _pkg: SlatePackage): void;
