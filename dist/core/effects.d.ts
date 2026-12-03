export type NodeEffectKind = "ripple" | "pulse" | "glow" | "shake";
export interface NodeEffectOptions {
    /** The effect's color (any CSS color). Defaults: ripple and pulse a soft blue, glow green, shake none. */
    color?: string;
    /** How long it plays, in milliseconds (clamped 120 to 2400). */
    duration?: number;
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
export declare const EFFECT_COLORS: Readonly<{
    ripple: "#2d6cdf";
    pulse: "#2d6cdf";
    glow: "#2e7d32";
    shake: "#c62828";
}>;
/** The marker every effect element carries, so exports and readers of the canvas can leave them out. */
export declare const EFFECT_ATTR = "data-sb-effect";
/**
 * Play one effect on a note. Answers whether anything was drawn: false for a note with no SVG group (the legacy
 * shape, a note already gone), or a shake when motion is reduced.
 */
export declare function playNodeEffect(node: EffectTarget | null | undefined, kind: NodeEffectKind, opts?: NodeEffectOptions): boolean;
