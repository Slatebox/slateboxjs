/**
 * An SVG picture held in its own address (data:image/svg+xml,…), read for what it comes to when it is drawn
 * (svg-parts.ts). The picture is only counted: what is drawn, and what is stored, stays as it was written.
 *
 * It is read as a tree of parts. What a browser would add to it is added: a style sheet's paint on every element its
 * rule may fit, an animation's values on what it moves, and a picture inside it as a part it uses. What can't be told
 * counts as more, never as less. A picture that is not quite XML may be read wrong here: no browser draws one.
 * Linear in the picture's length, and it keeps no more of it than the largest drawing needs: a drawing and all it holds
 * have one budget (Budget, spend), and reading stops where it ends. Pure, for the engine and for a server, which reads a
 * long one in steps (…InSteps) and answers others in between.
 */
import { type SvgPart } from "./svg-parts";
/** The most parts a drawing may have with the pictures it holds: about ten times the busiest real drawing's. */
export declare const MOST_PARTS = 250000;
/** What there still is for what is read: its parts, the work of reading them, and that of counting them (svg-parts.ts). */
export type Budget = {
    parts: number;
    work: number;
    left: number;
};
export declare const budget: () => Budget;
/** A text's parts (tags, attributes, declarations, rules) counted roughly, before it is read: each <, =, ; and {. Past most, most + 1. */
export declare function roughParts(text: string, most?: number): number;
/** The text of an SVG held in its address; null for any other address (a browser draws no SVG under another type). */
export declare function heldSvg(address: unknown): string | null;
type Steps<T> = Generator<void, T>;
/** A drawing's markup as a tree of parts, with the pictures it holds; null when it holds no element. */
export declare const svgTree: (markup: string) => SvgPart | null;
/** Whether a drawing with the pictures it holds comes to more than a browser draws at once. What was read is taken off the budget. */
export declare function markupInSteps(markup: string, left?: Budget): Steps<boolean>;
export declare const markupDrawsTooMuch: (markup: string) => boolean;
/** Whether a picture's address holds an SVG that comes to more than a browser draws at once. */
export declare function pictureInSteps(address: unknown, budget?: Budget): Steps<boolean>;
export declare const pictureDrawsTooMuch: (address: unknown) => boolean;
export {};
