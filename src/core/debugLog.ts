/**
 * The engine's trace lines (NODE_DEBUG, DRAG_DEBUG, CONNECTOR_DEBUG...) print only when a developer turns them on:
 * `globalThis.SLATEBOX_DEBUG = true` in the console (or before the slate loads). Off by default, so a session's
 * console carries none of them.
 */
export function debugEnabled(): boolean {
  return (globalThis as any).SLATEBOX_DEBUG === true;
}

export function debugLog(...args: unknown[]): void {
  if (debugEnabled()) console.log(...args);
}
