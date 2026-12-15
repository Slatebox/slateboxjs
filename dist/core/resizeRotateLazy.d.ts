/**
 * resizeRotateLazy.ts: the canvas entry's stand-in for ResizeRotate.ts (vite.canvas.config.ts swaps it in for the
 * note's "./ResizeRotate" import). A selected note's resize and rotate handles, with the select and resize plugins
 * they draw with, are for changing a note, so they arrive as a chunk of their own: fetched once the page has painted
 * and gone idle (linePartsPrefetch.js), or the first time a note is selected sooner, and that note shows its handles
 * the moment they land. Every other build (the main entry, the unit tests) imports ResizeRotate.ts itself, so nothing
 * changes there. Keeps the homepage first load within its budget (tests/unit/canvas-first-load.test.ts).
 */
import type { Node } from "./Node";
import type { ResizeRotateOptions } from "./ResizeRotate";
export type { ResizeRotateOptions };
type HandlesModule = typeof import("./ResizeRotate");
/** Fetch the handles (once; again after a failed try). Resolves with the module. */
export declare function loadResizeRotate(): Promise<HandlesModule>;
export declare class ResizeRotate {
    private node;
    private options;
    private real;
    /** What enable() and disable() last asked for while the handles were on their way. */
    private wanted;
    constructor(node: Node, options?: ResizeRotateOptions);
    /** The real handles, made on first use once their code is here (null before, and once destroyed). */
    private here;
    /** Run fn on the handles now, or once they land (unless the note is gone by then). */
    private whenHere;
    enable(): void;
    disable(): void;
    /** Until the handles land: whether they were asked for (a later disable() then takes the ask back). */
    isEnabled(): boolean;
    /** No knob is drawn before the handles land: the caller does what it does without one. */
    focusKnob(): boolean;
    rotateTo(angle: number): void;
    syncOverlay(): void;
    updateOptions(options: Partial<ResizeRotateOptions>): void;
    refresh(): void;
    destroy(): void;
}
