/**
 * The ink tool: draw freehand on the canvas with a pen or a highlighter, or
 * rub strokes out with the eraser.
 *
 * Turned on by the host (startInkTool, from the main entry; the canvas-only
 * entry leaves it out), it stays on until the host stops it (the handle's
 * stop), Escape is pressed, or the slate goes away. The host hears every change
 * through the handle it gets back and events.onInkToolChanged (null when off). While it is on, a press
 * on the canvas draws instead of selecting, dragging or panning: each stroke
 * is made when the pointer lifts, as a note whose outline is the stroke
 * (operations/ink.ts), so it is saved, shared live, undone (one step per
 * stroke), grouped and exported like any note. A pen's pressure widens its
 * line. Once a pen has drawn, fingers pan and pinch as usual (pen draws,
 * finger moves the canvas); before that a single finger draws, and a second
 * finger lets the stroke go. The eraser removes every stroke it passes over
 * (a pen's eraser end does too, with any tool).
 */
import { type InkTool } from "../operations/ink";
export interface InkToolOptions {
    tool: InkTool | "eraser";
    color?: string;
    size?: number;
}
export interface InkToolHandle {
    options: InkToolOptions;
    update(options: Partial<InkToolOptions>): void;
    stop(): void;
}
export declare function startInkTool(slate: any, given: InkToolOptions): InkToolHandle | null;
/**
 * Tidy the ink on a live slate: each pen stroke that looks like a box, oval,
 * triangle, diamond or straight line becomes that shape, where it was. One
 * undo step. Returns how many strokes were tidied and the new notes' ids.
 */
export declare function tidyInk(slate: any, nodes?: any[]): {
    tidied: number;
    ids: string[];
};
