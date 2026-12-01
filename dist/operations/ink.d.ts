/**
 * Freehand ink: a pen or highlighter stroke, drawn as a note whose outline is
 * the stroke. This module is the one place an ink value is read: what a stroke
 * may hold, the outline drawn for it (wider where the pen pressed harder), how
 * the note stores it, how it reads back, and what shape a stroke looks like
 * (tidy ink). It has no DOM, so the pen tool on the canvas, the app server and
 * an agent's plan make and read a stroke the same way.
 *
 * A stroke is a note: it is saved, shared live, undone, grouped, exported and
 * deleted like any note, with no part of its own in the slate's format. Its
 * points are kept on the note (options.ink), in the note's own box, so a
 * stroke moved or resized still reads back where it is drawn.
 */
import { INK_TOOLS, isInkNote, type InkTool } from "./ink-note";
export { INK_TOOLS, isInkNote, type InkTool };
export declare const INK_LIMITS: Readonly<{
    points: 2000;
    minSize: 1;
    maxSize: 64;
    coordinate: 1000000;
}>;
export declare const INK_DEFAULTS: Readonly<{
    color: "#1f2937";
    penSize: 4;
    highlighterSize: 18;
    highlighterOpacity: 0.35;
}>;
/** A point: x, y and, from a pen, how hard it pressed (0 to 1; 0.5 when not known). */
export type InkPoint = [number, number, number];
/** A stroke as an operation (or the pen tool) gives it, in canvas coordinates. */
export interface InkValue {
    tool: InkTool;
    color: string;
    size: number;
    points: InkPoint[];
}
/** What an ink note stores (options.ink): points in the note's box as it was drawn (w by h). */
export interface StoredInk {
    tool: InkTool;
    size: number;
    /** x, y, pressure, x, y, pressure, ... from the box's top left. */
    points: number[];
    w: number;
    h: number;
}
/**
 * A stroke value ({points, tool?, color?, size?}) read into a stroke, or a
 * sentence saying why it cannot be. points is a list of [x, y] or [x, y, pressure].
 */
export declare function readInkValue(value: unknown): {
    ok: true;
    ink: InkValue;
} | {
    ok: false;
    message: string;
};
/** Drop points closer than `min` to the one kept before them (the last point is always kept). */
export declare function thinInkPoints(points: InkPoint[], min?: number): InkPoint[];
/** The polygon around a stroke: its left side, a round end, its right side back, a round start. */
export declare function inkOutline(points: InkPoint[], size: number, tool?: InkTool): Array<[number, number]>;
/** A closed path through a polygon, smoothed with quadratic curves through the midpoints of its sides. */
export declare function smoothClosedPath(polygon: Array<[number, number]>, dx?: number, dy?: number): string;
/**
 * The note a stroke is drawn as: its box (where it sits on the canvas) and
 * the options it stores. The outline is drawn from the box's top left, so the
 * note's box is exactly the ink.
 */
export declare function inkNote(ink: InkValue): {
    x: number;
    y: number;
    width: number;
    height: number;
    options: Record<string, any>;
};
/** The stored note options a stroke sets: a filled outline in the ink's color, no border, no text. */
export declare function storeInk(options: Record<string, any>, ink: InkValue, box: {
    x: number;
    y: number;
    width: number;
    height: number;
}, path: string): void;
/** How a stroke reads back: its tool, color, size and points where they are drawn now (the note moved or resized). */
export declare function readInk(options: Record<string, any>): {
    tool: InkTool;
    color: string;
    size: number;
    points: InkPoint[];
} | null;
/** The shapes tidy ink turns a stroke into. */
export type InkShape = "rectangle" | "ellipse" | "triangle" | "diamond" | "line";
/**
 * What a stroke looks like: a line (nearly straight), or a closed rectangle,
 * ellipse, triangle or diamond, with the box it fills; null when it looks
 * like none of them (handwriting, a squiggle), so tidy leaves it as it is.
 */
export declare function recognizeInk(points: InkPoint[]): {
    shape: InkShape;
    x: number;
    y: number;
    width: number;
    height: number;
    from?: [number, number];
    to?: [number, number];
} | null;
/**
 * Tidy ink: the note a pen stroke becomes when it looks like a shape. A closed
 * box, oval, triangle or diamond becomes a real note of that shape where the
 * stroke was (white, bordered in the ink's color, ready to type in); a nearly
 * straight stroke becomes a straight stroke. Null when the stroke looks like
 * none of them (handwriting, a squiggle) or is a highlighter's, which marks
 * rather than draws: tidy leaves those as they are.
 */
export declare function tidyInkOptions(options: Record<string, any>): Record<string, any> | null;
