/**
 * backgroundGrain.ts: a slate background's paper grain as a CSS layer, laid over its other layers
 * (containerBackground.ts). The canvas entry fetches it with the note paint (Paint.ts), so a page with no grain never does.
 */
import type { ContainerBackground } from "./containerBackground";
/** The side of one grain tile, in CSS px. */
export declare const GRAIN_TILE = 240;
/**
 * Paper grain as a CSS layer: one tile of feTurbulence fractal noise (grey, stitched so tiles
 * meet without a seam) at the grain's opacity, repeated. No blend mode. Only numbers go into it.
 */
export declare function grainLayer(grain: unknown): string;
/** Lay the grain over a background's layers (or over its plain color). */
export declare function withGrain(paint: ContainerBackground, grain: unknown): ContainerBackground;
