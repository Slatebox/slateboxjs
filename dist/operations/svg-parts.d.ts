/**
 * How much a browser draws for a drawing: its elements, and again those of every pattern, mask, clip, filter and marker for
 * each element painted with it, and of every part for each <use>. A real drawing comes to a few times its own size.
 *
 * Each part is counted once and then known, so it is linear in the drawing's length. What the markup leaves open counts as
 * more, never as less: a definition where it stands, and a group's paint for everything in the group. A part that names
 * itself is not drawn there, as in a browser; parts drawn with each other in a circle come to Infinity. A gradient costs
 * nothing. Pure.
 */
export interface SvgPart {
    name: string;
    attrs: Array<[string, string]>;
    children: Iterable<SvgPart | {
        text: string;
    }>;
    /** (an element of the page's has its words here) */
    textContent?: string | null;
}
/** The ids a value's url()s point at, or a link's (as written, and as a browser reads it). spend: what each costs to read. */
export declare const idsIn: (value: string, spend: (cost: number) => void, link?: boolean) => string[][];
/**
 * [what is drawn, the drawing's own elements]. missing: gets the ids the drawing points at and does not hold. work: what
 * the count may still do (characters, parts, attributes and ids to read and visit): many times what the busiest real
 * drawing takes. Past it, it comes to 1e9.
 */
export declare function drawnParts(root: SvgPart, missing?: Set<string>, work?: {
    left: number;
}): [drawn: number, own: number];
/** Whether a drawing comes to more than a browser draws at once: 50,000 parts, and five times its own elements, of which it has 100,000 at most. */
export declare const drawsTooMuch: ([drawn, own]: [number, number]) => boolean;
