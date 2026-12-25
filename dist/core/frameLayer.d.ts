/**
 * A frame stays behind the notes it holds (owner bug 2026-12-03: dragging the "verify" frame on a
 * Living architecture slate raised it over the routes it held, which then could not be seen or
 * clicked).
 *
 * A frame is a note that wholly holds another, smaller note: a lane, a group box, a note sent behind
 * others to frame them, a part with its icon on it. Whatever moved last, the holder paints first.
 * The rule is pure geometry, read the same way everywhere (the line layer, lineLayer.ts, and the
 * Mermaid export, which reads a frame as a note that wholly holds later notes), so the stored order
 * and the drawing agree with what a reader of the slate sees.
 *
 * Every other note keeps its place: only a holder that sits above a note it holds moves, to just
 * before the first such note. Containment is strict on area, so it never loops.
 */
/** A note's box in canvas units (rotation aside, as the line layer reads it). */
export interface FrameBox {
    x: number;
    y: number;
    width: number;
    height: number;
    id?: string;
    /** The page of a design this note is on (design/pages.ts): it is in front of that page, and in the order it was stacked in with the others there. */
    pageId?: string | false;
}
/** Whether `outer` wholly holds `inner` (and is larger, so two equal boxes never hold each other). */
export declare const holdsBox: (outer: FrameBox, inner: FrameBox) => boolean;
/**
 * The notes in paint order (back first) with every frame behind every note it holds. Returns the
 * same array when nothing has to move. Stable: notes that hold nothing above them keep their order.
 */
export declare function framesBehind<T extends FrameBox>(notes: T[]): T[];
/** A note on the canvas: its box and its group on the canvas root. */
export interface FrameLayerNote extends FrameBox {
    element: Element;
}
/**
 * Put the notes' groups on the canvas root in frames-behind order, in the places notes hold now:
 * anything between them that is not a note (the lines, a board's layer, the handles) stays where it
 * is. `notes` may come in any order: the drawing's own order is read here. Returns whether any moved.
 */
export declare function settleFrameLayer(root: Element, notes: FrameLayerNote[]): boolean;
