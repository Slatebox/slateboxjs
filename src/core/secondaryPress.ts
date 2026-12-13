/**
 * A secondary press belongs to the context menu, never to a click or a drag: any button but the primary one (a
 * mouse's right or middle button, a pen's barrel button) and, on a Mac, a Control-press, which the browser reports
 * as button 0 with ctrlKey. Elsewhere Control-press is a primary press that adds to the selection.
 */
export function isSecondaryPress(event: any): boolean {
  if (!event) return false;
  if (typeof event.button === "number" && event.button > 0) return true;
  return Boolean(event.ctrlKey) && typeof navigator !== "undefined" && /^Mac/.test(navigator.platform || "");
}
