/**
 * zoomSliderLazy.ts: the canvas entry's stand-in for ZoomSlider.ts (vite.canvas.config.ts swaps it in for the slate's
 * "./ZoomSlider" import). A page that only draws slates does not wait on the zoom control: it is fetched as the slate
 * starts and drawn when it lands, with whatever show() or hide() asked for meanwhile. Every other build (the main
 * entry, the unit tests) imports ZoomSlider.ts itself. Keeps the homepage first load within its budget
 * (tests/unit/canvas-first-load.test.ts).
 */
import type { ZoomSliderOptions } from "./ZoomSlider";
export declare class ZoomSlider {
    private control;
    private gone;
    private shown;
    constructor(slate: any, options?: ZoomSliderOptions);
    show(): void;
    hide(): void;
    update(): void;
    destroy(): void;
}
