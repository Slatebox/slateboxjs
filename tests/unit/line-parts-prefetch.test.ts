// The canvas entry starts fetching a line's lazy parts once the page has painted and gone idle (linePartsPrefetch.js):
// never before the first paint, once only, and nothing at all without a window.
import { describe, expect, it, vi } from "vitest";
import { schedulePrefetch } from "../../src/vendor/svg-connectable/utils/linePartsPrefetch.js";

function fakeWindow({ idle = true } = {}) {
  const frames: Array<() => void> = [];
  const idles: Array<() => void> = [];
  const timers: Array<() => void> = [];
  const win: any = {
    document: {},
    requestAnimationFrame: (fn: () => void) => frames.push(fn),
    setTimeout: (fn: () => void) => timers.push(fn),
  };
  if (idle) win.requestIdleCallback = (fn: () => void, opts: { timeout: number }) => { expect(opts.timeout).toBeGreaterThan(0); idles.push(fn); };
  const flush = (list: Array<() => void>) => { const now = list.splice(0); now.forEach((fn) => fn()); };
  return { win, frames, idles, timers, flush };
}

describe("schedulePrefetch", () => {
  it("loads only after two frames (the first paint) and then an idle callback, once", () => {
    const { win, frames, idles, flush } = fakeWindow();
    const load = vi.fn();
    expect(schedulePrefetch(win, load)).toBe(true);
    expect(load).not.toHaveBeenCalled();
    flush(frames); // first frame: not painted yet
    expect(load).not.toHaveBeenCalled();
    expect(idles).toHaveLength(0);
    flush(frames); // after the first paint: waits for idle
    expect(load).not.toHaveBeenCalled();
    expect(idles).toHaveLength(1);
    flush(idles);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it("falls back to a short timeout where the browser has no requestIdleCallback", () => {
    const { win, frames, timers, flush } = fakeWindow({ idle: false });
    const load = vi.fn();
    schedulePrefetch(win, load);
    flush(frames); flush(frames);
    expect(load).not.toHaveBeenCalled();
    flush(timers);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it("does nothing without a window (server, worker)", () => {
    const load = vi.fn();
    expect(schedulePrefetch(undefined, load)).toBe(false);
    expect(schedulePrefetch({ setTimeout } as any, load)).toBe(false);
    expect(load).not.toHaveBeenCalled();
  });

  it("a load that throws only warns", () => {
    const { win, frames, idles, flush } = fakeWindow();
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    schedulePrefetch(win, () => { throw new Error("offline"); });
    flush(frames); flush(frames); flush(idles);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });
});
