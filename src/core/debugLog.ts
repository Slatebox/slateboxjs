/**
 * The engine's trace lines (NODE_DEBUG, DRAG_DEBUG, CONNECTOR_DEBUG...) print only when a developer turns them on:
 * `globalThis.SLATEBOX_DEBUG = true` in the console (or before the slate loads). Off by default, so a session's
 * console carries none of them. The canvas entry leaves every call out (vite.canvas.config.ts, esbuild pure).
 */
export function debugLog(...args: unknown[]): void {
  if ((globalThis as any).SLATEBOX_DEBUG === true) console.log(...args);
}
