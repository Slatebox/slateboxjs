/**
 * tidyLayoutLazy.ts: the canvas entry's stand-in for tidyLayout.ts (vite.canvas.config.ts swaps it in for Layout.ts's
 * "./tidyLayout" import). Optimize Layout is a chunk of its own, fetched when someone asks for it; the notes move as it
 * lands, unless the slate was destroyed meanwhile.
 */
export function removeLayoutOverlaps(slate: any, gap?: number): void {
  import("./tidyLayout").then((m) => slate._destroyed || m.removeLayoutOverlaps(slate, gap)).catch((error) => console.warn("SLATE: Optimize Layout could not load", error));
}
