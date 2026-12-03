/**
 * Paint keys (owner: engine builder X; E1 gradients, E2 elevation and glow).
 * See docs/infographics-engine-contract.md for the keys, their values and their live package.
 *
 * NODE_KEYS (keys/node.ts) spreads PAINT_KEYS; SlateOperations.nodePackages calls paintPackages.
 * Pure: no DOM, so the app's server checks and stores these values too.
 */
import type { NodeKey } from "./node";
import { type NoteGradient } from "../infographic";
/** The shadow color a note's elevation uses when it sets none. */
export declare const DEFAULT_SHADOW_COLOR = "#0b1220";
export declare const GLOW_LIMITS: Readonly<{
    minRadius: 1;
    maxRadius: 60;
}>;
/** One gradient stop {offset, color, opacity?}: the error sentence, or null. */
export declare function checkGradientStop(stop: unknown, label: string): string | null;
/** A list of 2 to 8 stops in ascending offset order: the first error sentence, or null. */
export declare function checkGradientStops(stops: unknown, label: string): string | null;
/** A note gradient (or null, which takes it off): the error sentence, or null when it is acceptable. */
export declare function checkNoteGradient(value: unknown, label: string): string | null;
/** A glow (or null): the error sentence, or null when it is acceptable. */
export declare function checkNoteGlow(value: unknown, label: string): string | null;
/** A gradient stop's JSON Schema (shared with the slate background's gradient.stops). */
export declare function gradientStopSchema(): Record<string, any>;
/** fillGradient, elevation, shadowColor, glow. */
export declare const PAINT_KEYS: Record<string, NodeKey>;
export declare const PAINT_KEY_NAMES: string[];
/**
 * The live packages for a paint change: one onNodePaintChanged
 * {id, fillGradient, elevation, shadowColor, glow} when any paint key changed.
 */
export declare function paintPackages(id: string, changes: Record<string, any>, options: Record<string, any>): any[];
/** A color as [r, g, b] (0 to 255), or null when it is not one this reads (hex, rgb(), a few names). */
export declare function colorToRgb(color: unknown): [number, number, number] | null;
export declare function rgbToHex([r, g, b]: [number, number, number]): string;
/**
 * The mean of a gradient's stop colors as #rrggbb (what text contrast reads on a gradient note),
 * or null when none of its colors can be read.
 */
export declare function meanGradientColor(gradient: Pick<NoteGradient, "stops"> | null | undefined): string | null;
/**
 * A linear gradient's line across the unit box for an angle (degrees clockwise from left to
 * right), long enough that the first and last stop reach the box's corners, as CSS draws it.
 */
export declare function linearGradientLine(angle?: number): {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
};
