/**
 * Where a page's edge cuts a note on it. No DOM.
 *
 * Each note that crosses its page's edge is clipped on its own group; the notes stay children of the canvas root, so the
 * order, the lines and the view cull know nothing of it. The clip is the page's box carried back into the space the note
 * is drawn in, so it stands still while the note moves or turns.
 */
import type { Frame } from "./along";
type Options = Record<string, any>;
/** Whether two boxes, turned or not, have any of the slate in common: neither has a side with the other wholly past it. */
export declare const meets: (one: Options, other: Options) => boolean;
/**
 * Whether the page's edge cuts this note. One that lies wholly on the page needs no cut, and one that no longer touches
 * its page is drawn whole, so nothing can vanish.
 */
export declare function isCut(note: Options, page: Options): boolean;
/** The frame a note's group is drawn in now, from the transform the engine wrote on it (Node.applyPositionAndRotation). */
export declare function drawnIn(transform: string | null): Frame;
/** The page's box as a path in that frame. */
export declare const cutPath: (frame: Frame, page: Options) => string;
export {};
