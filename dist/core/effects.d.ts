export type NodeEffectKind = "ripple" | "pulse" | "glow" | "shake" | "flow" | "travel" | "sweep";
/** The effects that play across several notes (playPathEffect); the rest play on one (playNodeEffect). */
export declare const PATH_EFFECTS: readonly NodeEffectKind[];
export interface NodeEffectOptions {
    /** The effect's color (any CSS color). Defaults: ripple and pulse a soft blue, glow green, shake none. */
    color?: string;
    /** How long it plays, in milliseconds (clamped 120 to 2400; a travel or sweep up to 4800 for the whole path). */
    duration?: number;
    /** travel and sweep: the notes after the first, in order (ids). */
    path?: string[];
    /** flow when the id given is a note's: the note at the line's other end. */
    to?: string;
}
export interface EffectTarget {
    svgGroup?: {
        node?: Element | null;
    } | null;
    options?: {
        width?: number;
        height?: number;
        borderRadius?: number | string;
        shapeHint?: string;
    } | null;
}
export declare const SVG_NS = "http://www.w3.org/2000/svg";
export declare const EFFECT_COLORS: Readonly<{
    ripple: "#2d6cdf";
    pulse: "#2d6cdf";
    glow: "#2e7d32";
    shake: "#c62828";
}>;
/** The marker every effect element carries, so exports and readers of the canvas can leave them out. */
export declare const EFFECT_ATTR = "data-sb-effect";
/** The color an effect was asked for when it is one plain color, else its own. */
export declare const colorOf: (asked: unknown, own: string) => string;
/**
 * Play one effect on a note. Answers whether anything was drawn: false for a note with no SVG group (the legacy
 * shape, a note already gone), or a shake when motion is reduced.
 */
export declare function playNodeEffect(node: EffectTarget | null | undefined, kind: NodeEffectKind, opts?: NodeEffectOptions): boolean;
