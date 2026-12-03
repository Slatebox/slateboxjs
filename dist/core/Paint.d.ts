/**
 * Paint.ts (owner: engine builder X): note gradients, elevation and glow filters, background
 * grain and glows, drawn as real SVG <linearGradient>/<radialGradient>/<filter> defs so they
 * survive export. See docs/infographics-engine-contract.md.
 *
 * Stub from the contract commit: Invoker.onNodePaintChanged calls applyPaintPackage.
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
export declare function applyPaintPackage(_slate: Slate, _pkg: SlatePackage): void;
