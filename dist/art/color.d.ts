export interface DesignColor {
    /** A token's name: "accent", "ink". */
    name: string;
    hex: string;
}
/** A color as #rrggbb, or null when it is none this reads. */
export declare function hexOf(value: unknown): string | null;
/** The design's colors that can be used, by name, the first of each name kept. */
export declare function cleanColors(colors: unknown): DesignColor[];
/** The color a token name stands for in a design, or null when the design has no such color. */
export declare function tokenColor(token: string, colors: DesignColor[]): string | null;
/** The same drawing in other colors: its tokens worked out again from the design's. Tokens the design does not name stay as they are. */
export declare function recolorTokens(tokens: Record<string, string>, colors: unknown): Record<string, string>;
/**
 * The drawing with the design's colors as token slots, painted in exactly those colors. → { svg, tokens }, or null when
 * the markup is not acceptable artwork. With no colors to wear it comes back as it is, with no tokens.
 */
export declare function wearColors(svg: string, colors: unknown): {
    svg: string;
    tokens: Record<string, string>;
} | null;
/** A worn drawing as plain markup, its tokens' colors painted in: what a model is given to change, and what a file holds. */
export declare function paintedSvg(svg: string, tokens?: Record<string, string>): string | null;
