/**
 * Typography.ts (owner: engine builder Y): weight, style, letter spacing, line height, text
 * transform and tabular figures on a note's text. See docs/infographics-engine-contract.md.
 *
 * The stored text never changes. A text transform changes only the characters drawn, so the
 * canvas, its measuring (wrapText) and every export show the same letters, and reads and edits see
 * the text as written.
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
/**
 * The SVG font-weight for a note's fontWeight option: "bold" stays "bold" (legacy notes), a weight
 * from 100 to 900 is written as its number, and regular (400, "normal" or none) leaves the
 * attribute off.
 */
export declare function svgFontWeight(weight: unknown): string | null;
/** The line height multiple a note draws with (1.3 when none or an unreadable one is stored). */
export declare function lineHeightOf(options: {
    lineHeight?: unknown;
}): number;
/** Letter spacing in em (0 when none). */
export declare function letterSpacingOf(options: {
    letterSpacing?: unknown;
}): number;
/** The characters drawn for a note's text under its textTransform, as CSS text-transform draws them. */
export declare function displayText(text: string, transform: unknown): string;
/** The canvas 2D font string that measures a note's text as it is drawn. */
export declare function canvasFont(options: {
    fontWeight?: unknown;
    fontStyle?: unknown;
}, fontSize: number, fontFamily: string): string;
/**
 * Write a note's type settings onto its text element: weight, style, letter spacing, tabular
 * figures and line height (SVG.js leading). Unset values take the attribute off.
 */
export declare function applyTypeAttributes(textElement: any, options: Record<string, any>): void;
/**
 * onNodeTypeChanged {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric}:
 * store each value the package carries (null takes it off; a value of the wrong kind is skipped),
 * then redraw and refit the text.
 */
export declare function applyTypePackage(slate: Slate, pkg: SlatePackage): void;
