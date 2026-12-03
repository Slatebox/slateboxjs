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
import { meanGradientColor } from "../operations/keys/paint";

type PaintModule = typeof import("./Paint");
let paint: PaintModule | null = null;
let loading: Promise<PaintModule> | null = null;

function load(): Promise<PaintModule> {
  loading ??= import("./Paint").then(
    (m) => (paint = m),
    (error) => {
      loading = null;
      console.warn("[slatebox] could not load note paint", error);
      throw error;
    },
  );
  return loading;
}
const later = (fn: (m: PaintModule) => void) => void load().then(fn, () => {});
/** Whether a note asks for paint the plain drawing does not do (a gradient, an elevation above e0, a glow). */
export const asksForPaint = (o: Record<string, any> | null | undefined) => Boolean(o && (o.fillGradient || o.glow || (o.elevation && o.elevation !== "e0")));

/** The color text contrast reads on a note: its gradient's mean color, else its plain fill (Paint.ts's rule). */
export function contrastColorOf(options: Record<string, any>): string | undefined {
  return meanGradientColor(options?.fillGradient) ?? options?.backgroundColor;
}
export function refreshNotePaint(node: any): void {
  if (paint) return paint.refreshNotePaint(node);
  if (asksForPaint(node?.options)) later((m) => m.refreshNotePaint(node));
}
/** Nothing was painted before the code arrived, so there is nothing to take away until then. */
export function removeNotePaint(node: any): void {
  paint?.removeNotePaint(node);
}
export function resizeNotePaint(node: any): void {
  if (paint) return paint.resizeNotePaint(node);
  if (asksForPaint(node?.options)) later((m) => m.resizeNotePaint(node));
}
/** false until the code is here: the note takes its plain fill now and its gradient when the code lands. */
export function paintGradientFill(node: any, el?: any): boolean {
  if (paint) return paint.paintGradientFill(node, el);
  if (node?.options?.fillGradient) later((m) => m.refreshNotePaint(node));
  return false;
}
export function paintShapeFilter(node: any): void {
  if (paint) return paint.paintShapeFilter(node);
  later((m) => m.paintShapeFilter(node));
}
export function applyPaintPackage(slate: Slate, pkg: SlatePackage): void {
  if (paint) return paint.applyPaintPackage(slate, pkg);
  later((m) => m.applyPaintPackage(slate, pkg));
}
export function paintBackdrop(canvas: any, glows: BackgroundGlow[] | undefined | null): void {
  if (paint) return paint.paintBackdrop(canvas, glows);
  if (Array.isArray(glows) && glows.length) later((m) => m.paintBackdrop(canvas, glows));
}
