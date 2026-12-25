/** Small tools over a parsed drawing (operations/artwork-sanitize.ts): build, find, measure, write back. No DOM. */
import type { ArtworkElement } from "../operations/artwork-sanitize";
import { type Box } from "../draw/geometry";
export type { ArtworkElement, Box };
export type Child = ArtworkElement | {
    text: string;
};
export declare const isElement: (child: Child) => child is ArtworkElement;
export declare const attr: (element: ArtworkElement, name: string) => string | undefined;
export declare const elements: (element: ArtworkElement) => ArtworkElement[];
export declare const make: (name: string, attrs: Record<string, string | number>, children?: Child[]) => ArtworkElement;
export declare const copy: (element: ArtworkElement) => ArtworkElement;
export declare function setAttr(element: ArtworkElement, name: string, value: string): void;
export declare const dropAttr: (element: ArtworkElement, ...names: string[]) => void;
export declare function each(element: ArtworkElement, visit: (element: ArtworkElement) => void): void;
export declare const count: (element: ArtworkElement) => number;
/** Markup of a tree. What it returns is sanitized again before anything keeps it. */
export declare function write(element: ArtworkElement): string;
export declare const round: (n: number, places?: number) => number;
/** Drawn only where something points at them. */
export declare const DEFINITIONS: Set<string>;
/**
 * Every definition moved into one list, and percentages of the frame written as numbers, so that a part can be moved,
 * repeated or measured on its own. A definition keeps its meaning wherever it stands: its units are those of the part
 * that points at it. Changes `root`; returns the definitions.
 */
export declare function gather(root: ArtworkElement, frame: Box): ArtworkElement[];
/** The ids a part points at. */
export declare function refs(element: ArtworkElement): Set<string>;
/** The definitions a part needs, those they need in turn included. */
export declare function needed(element: ArtworkElement, definitions: ArtworkElement[]): ArtworkElement[];
/** Where a part is, its line's width included, under the groups around it (outermost first). Null when it shows nothing. */
export declare function boxOf(element: ArtworkElement, around?: ArtworkElement[]): Box | null;
/** No ids left on what is drawn: a part drawn more than once would repeat them. */
export declare function withoutIds(element: ArtworkElement): ArtworkElement;
/** What every <title> and <desc> inside a drawing says is said once, by its root. */
export declare function withoutWords(element: ArtworkElement): ArtworkElement;
/** An id no definition has. */
export declare function freeId(base: string, definitions: ArtworkElement[]): string;
