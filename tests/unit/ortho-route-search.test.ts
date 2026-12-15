import { describe, it, expect } from "vitest";
import { routeAround } from "../../src/vendor/svg-connectable/utils/orthoRoute.js";

/**
 * A line routed around many notes is one task on the page (the canvas draws one line per load piece): the search
 * looks only where a route as cheap as the shortest can run, not over nearly the whole grid (PROD canvas traces
 * 2026-12-15: six 63-78 ms tasks were the router's search). The route itself is the one the whole-grid search finds,
 * ties included: the app's copy (ortho-route.mjs) and the golden routes pin the same numbers.
 */
type Box = { x: number; y: number; width: number; height: number };

function scenes(count: number, seed: number) {
  let s = seed;
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const ri = (a: number, b: number) => a + Math.floor(rnd() * (b - a + 1));
  const on = (b: Box, side: number): [number, number] =>
    side === 0 ? [b.x, b.y + ri(0, b.height)] : side === 1 ? [b.x + b.width, b.y + ri(0, b.height)] : side === 2 ? [b.x + ri(0, b.width), b.y] : [b.x + ri(0, b.width), b.y + b.height];
  const out = [];
  for (let t = 0; t < count; t++) {
    const span = ri(400, 3600);
    const obstacles: Box[] = [];
    for (let k = ri(1, 48); k > 0; k--) obstacles.push({ x: ri(0, span), y: ri(0, span * 0.7), width: ri(20, 260), height: ri(20, 140) });
    const frames: Box[] = [];
    if (rnd() < 0.3) frames.push({ x: ri(0, span), y: ri(0, span), width: ri(300, 1200), height: ri(300, 1200) });
    const source = { x: ri(-400, span), y: ri(-300, span), width: ri(40, 200), height: ri(30, 120) };
    const target = { x: ri(-400, span), y: ri(-300, span), width: ri(40, 200), height: ri(30, 120) };
    out.push({ source, target, start: on(source, ri(0, 3)), end: on(target, ri(0, 3)), obstacles, frames, startPinned: rnd() < 0.3, endPinned: rnd() < 0.3 });
  }
  return out;
}

// A long line across a field of notes: the far end is past all of them.
function field() {
  const obstacles: Box[] = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) obstacles.push({ x: 200 + c * 360 + (r % 2) * 120, y: r * 300, width: 180, height: 90 });
  const source = { x: -300, y: 760, width: 160, height: 80 };
  const target = { x: 3200, y: 820, width: 160, height: 80 };
  return { source, target, start: [-140, 800] as [number, number], end: [3200, 860] as [number, number], obstacles };
}

describe("routeAround's search", () => {
  it("finds the very route the whole-grid search finds, ties included", () => {
    let routed = 0;
    for (const scene of scenes(400, 20261215)) {
      const quick = routeAround(scene);
      const whole = routeAround({ ...scene, exhaustive: true });
      expect(quick).toEqual(whole);
      if (whole) routed++;
    }
    expect(routed).toBeGreaterThan(300);
  });

  it("looks at a small part of the grid for a long line across many notes", () => {
    const scene = field();
    const quick = { visited: 0 };
    const whole = { visited: 0 };
    const route = routeAround({ ...scene, stats: quick });
    routeAround({ ...scene, exhaustive: true, stats: whole });
    expect(route).not.toBeNull();
    expect(whole.visited).toBeGreaterThan(5000);
    // both searches together take up less than a quarter of what the whole-grid search does
    expect(quick.visited).toBeLessThan(whole.visited / 4);
  });
});
