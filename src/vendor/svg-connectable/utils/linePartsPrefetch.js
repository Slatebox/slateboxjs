// The canvas entry fetches a line's lazy parts (the routing around notes, a selected line's end handles) on its own
// once the page has painted and gone idle, not on the first line that needs them. A line drawn before then shows the
// usual elbows and draws again when the routing lands: that happens once, early, never in the middle of a drag or a
// presentation. The first load stays as small as before: the parts still arrive as their own chunks.

/**
 * After the first paint (two animation frames), when the browser is idle (requestIdleCallback, or a short timeout
 * where it has none), call load once. Does nothing without a window (server, workers, tests that do not ask).
 * win: the global object to read requestAnimationFrame / requestIdleCallback / setTimeout from. → whether it scheduled.
 */
export function schedulePrefetch(win, load, { idleTimeout = 3000, fallbackDelay = 200 } = {}) {
  if (!win || typeof win.requestAnimationFrame !== "function" || typeof win.document === "undefined") return false;
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    try {
      load();
    } catch (error) {
      console.warn("[slatebox] a line's parts could not start loading", error);
    }
  };
  const whenIdle = () => {
    if (typeof win.requestIdleCallback === "function") win.requestIdleCallback(run, { timeout: idleTimeout });
    else win.setTimeout(run, fallbackDelay);
  };
  // The first frame paints after the first callback; the second callback runs once it has.
  win.requestAnimationFrame(() => win.requestAnimationFrame(whenIdle));
  return true;
}
