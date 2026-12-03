/**
 * paintLazy.ts: the canvas entry's stand-in for Paint.ts (vite.canvas.config.ts swaps it in for the core's
 * "./Paint" imports). A page that only draws slates with plain notes never fetches the paint code (gradients,
 * elevation and glow filters, background glows): it arrives the first time a note or the slate asks for paint,
 * and the note is painted again when it lands. Every other build (the main entry, the unit tests) imports
 * Paint.ts itself, so nothing changes there. Keeps the homepage first load within its budget
 * (tests/unit/canvas-first-load.test.ts).
 */
import type { Slate } from "./Slate";
import type { SlatePackage } from "./SlatePackage";
import type { BackgroundGlow } from "../operations/infographic";
/** Whether a note asks for paint the plain drawing does not do (a gradient, an elevation above e0, a glow). */
export declare const asksForPaint: (o: Record<string, any> | null | undefined) => boolean;
/** The color text contrast reads on a note: its gradient's mean color, else its plain fill (Paint.ts's rule). */
export declare function contrastColorOf(options: Record<string, any>): string | undefined;
export declare function refreshNotePaint(node: any): void;
/** Nothing was painted before the code arrived, so there is nothing to take away until then. */
export declare function removeNotePaint(node: any): void;
export declare function resizeNotePaint(node: any): void;
/** false until the code is here: the note takes its plain fill now and its gradient when the code lands. */
export declare function paintGradientFill(node: any, el?: any): boolean;
export declare function paintShapeFilter(node: any): void;
export declare function applyPaintPackage(slate: Slate, pkg: SlatePackage): void;
export declare function paintBackdrop(canvas: any, glows: BackgroundGlow[] | undefined | null): void;
