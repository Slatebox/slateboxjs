// slateboxjs/solid against the canvas itself: every built-in shape, stretched and turned, and custom paths with both fill
// rules, each measured on the outline the browser draws. Files are made from these outlines, so built-in shapes are held to
// what the browser's own curves are off by, and every outline to within a twentieth of a unit of where the fill ends.
import { expect, test } from "@playwright/test";
import { getShapeNames } from "../../src/core/ShapeRegistry";
import { flattenLoop } from "../../src/solid/geom";
import { noteOutline } from "../../src/solid/profile";
import type { P } from "../../src/solid/types";

const RINGS = "M10 10H90V90H10ZM30 30H70V70H30Z", RINGS_BACK = "M10 10H90V90H10ZM30 30V70H70V30Z", LENS = "M0 0H60V60H0ZM40 40H100V100H40Z";
const BLOB = "M50 0C80 0 100 20 100 50S80 100 50 100 0 80 0 50 20 0 50 0ZM50 25A25 25 0 1 0 50 75A25 25 0 1 0 50 25Z";
const ROCKET = "M50,0 C64,10 72,28 72,50 L72,74 L88,90 L88,100 L70,92 L30,92 L12,100 L12,90 L28,74 L28,50 C28,28 36,10 50,0 Z M41,34 A9,9 0 1 1 59,34 A9,9 0 1 1 41,34 Z M40,92 L50,100 L60,92 Z";
const CUSTOM = [RINGS, RINGS_BACK, LENS, BLOB, ROCKET, "m0 0.2q0.3 -0.4 0.6 0t0.4 0.1v0.5h-1z", "M0 0L78 0L100 22L100 100L0 100ZM78 0L78 22L100 22Z", "M 3 12 a 9.4 9.4 90 1 1 18.8 0 a 9.4 9.4 90 1 1 -18.8 0", "M-20 -5L300 -5L300 90Z"];

const boxes = [[120, 120, 0], [260, 90, 0], [90, 260, 90], [213.4, 77.7, 33], [71, 189, 211.5]];
const notes = [
  ...getShapeNames().map((shape) => ({ shape })),
  ...CUSTOM.flatMap((vectorPath) => ["nonzero", "evenodd"].map((fillRule) => ({ shape: "custom", vectorPath, fillRule }))),
].flatMap((shape) => boxes.map(([width, height, turn]) => ({ ...shape, width, height, rotate: { rotationAngle: turn } })))
  .map((options, i) => ({ ...options, id: `n${i}`, xPos: (i % 15) * 300 + 0.25, yPos: Math.floor(i / 15) * 300 + 0.5, text: "", backgroundColor: "#93c5fd", borderWidth: 1 }));

/** Pairs of points a twentieth of a unit either side of a solid's outline, in the middle of each short piece of it. */
const either = notes.map((note) => noteOutline(note).regions.flatMap(({ outer, holes }) => [outer, ...holes]).flatMap((loop) => {
  const points = flattenLoop(loop, 0.005);
  return points.flatMap((a, k) => {
    const b = points[(k + 1) % points.length], dx = b[0] - a[0], dy = b[1] - a[1], long = Math.hypot(dx, dy), x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
    return long < 0.5 ? [] : [[x - (dy / long) * 0.05, -(y + (dx / long) * 0.05), x + (dy / long) * 0.05, -(y - (dx / long) * 0.05)]];
  });
}));

test("a solid's outline is the one the canvas draws", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto("/tests/fixtures/canvas-entry.html");
  await page.waitForFunction(() => document.body.dataset.drawn === "true");
  const drawn = await page.evaluate(async ({ all, either }) => {
    const slate = (window as any).slate;
    await slate.loadJSON({ options: { name: "shapes" }, nodes: all.map((options: any) => ({ options, relationships: { associations: [] } })) }, false, true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    return all.map(({ id }: any, i: number) => {
      const note = document.querySelector(`#slate [data-node-id="${id}"]`)!, shape = [...note.querySelectorAll("path,ellipse,circle,rect,polygon")].find((each) => each.matches("[data-shape-path]") || each.tagName !== "path") as SVGGeometryElement;
      // The slate's own units: those of what holds every note.
      let holder = note as Element;
      while (!holder.querySelector('[data-node-id="n0"]') || !holder.querySelector('[data-node-id="n1"]')) holder = holder.parentElement!;
      const back = (holder as SVGGraphicsElement).getScreenCTM()!.inverse().multiply(shape.getScreenCTM()!), out = back.inverse(), at = (x: number, y: number, m: DOMMatrix) => { const p = new DOMPoint(x, y).matrixTransform(m); return [p.x, p.y]; };
      const long = shape.getTotalLength(), border = Array.from({ length: 240 }, (_, i) => { const p = shape.getPointAtLength((i / 240) * long); return at(p.x, p.y, back); });
      // The same places asked in the browser's other way: where its fill ends, on the line across the border there. (A
      // browser may walk a long flat curve in straight pieces: getPointAtLength is then off the curve it draws and fills.)
      const filled = (x: number, y: number) => shape.isPointInFill(new DOMPoint(x, y));
      const ends = Array.from({ length: 240 }, (_, i) => {
        const l = (i / 240) * long, p = shape.getPointAtLength(l), a = shape.getPointAtLength(Math.max(0, l - 0.5)), b = shape.getPointAtLength(Math.min(long, l + 0.5)), size = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = (a.y - b.y) / size, ny = (b.x - a.x) / size;
        let lo = -0.1, hi = 0.1;
        const first = filled(p.x + lo * nx, p.y + lo * ny);
        if (first === filled(p.x + hi * nx, p.y + hi * ny)) return at(p.x, p.y, back);
        for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2; if (filled(p.x + m * nx, p.y + m * ny) === first) lo = m; else hi = m; }
        return at(p.x + lo * nx, p.y + lo * ny, back);
      });
      const xs = border.map((p) => p[0]), ys = border.map((p) => p[1]), x = Math.min(...xs), y = Math.min(...ys), w = Math.max(...xs) - x, h = Math.max(...ys) - y;
      const inside = Array.from({ length: 41 * 41 }, (_, i) => { const p = [x + ((i % 41) + 0.5) / 41 * w, y + (Math.floor(i / 41) + 0.5) / 41 * h], q = at(p[0], p[1], out); return [p[0], p[1], shape.isPointInFill(new DOMPoint(q[0], q[1])) ? 1 : 0]; });
      const on = (px: number, py: number) => { const q = at(px, py, out); return shape.isPointInFill(new DOMPoint(q[0], q[1])); };
      return { border, ends, inside, astray: either[i].filter(([ix, iy, ox, oy]: number[]) => !on(ix, iy) || on(ox, oy)).length };
    });
  }, { all: notes, either });

  const worst: Record<string, number> = {}, edge: Record<string, number> = {}, wrong: string[] = [];
  notes.forEach((note: any, i) => {
    const name = `${note.vectorPath ?? note.shape} ${note.fillRule ?? ""} ${note.width}x${note.height} turned ${note.rotate.rotationAngle}`, { regions, problem } = noteOutline(note);
    if (problem) { wrong.push(`${name}: ${problem}`); return; }
    if (!either[i].length || drawn[i].astray) wrong.push(`${name}: ${drawn[i].astray} of ${either[i].length} pieces are not where the fill ends`);
    const loops = regions.flatMap(({ outer, holes }) => [outer, ...holes]).map((loop) => flattenLoop(loop, 0.001)), sides = loops.flatMap((loop) => loop.map((a, k): [P, P] => [a, loop[(k + 1) % loop.length]]));
    const off = ([x, y]: number[]) => Math.min(...sides.map(([a, b]) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1)));
      return Math.hypot(a[0] + t * dx - x, a[1] + t * dy - y);
    }));
    const winding = (x: number, y: number) => sides.reduce((sum, [a, b]) => sum + (a[1] <= y !== b[1] <= y && ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0] > x ? (b[1] > a[1] ? 1 : -1) : 0), 0);
    if (drawn[i].inside.some(([x, y, on]) => off([x, -y]) > 0.05 && (winding(x, -y) !== 0) !== Boolean(on))) wrong.push(`${name}: something is filled that is not solid, or the other way round`);
    // Where a path's own loops overlap, some of what is drawn is no border of what is filled.
    if (!note.vectorPath) drawn[i].border.forEach(([x, y]: number[], k: number) => {
      const [ex, ey] = drawn[i].ends[k];
      worst[note.shape] = Math.max(worst[note.shape] ?? 0, Math.min(off([x, -y]), off([ex, -ey])));
      // Where its fill ends is the outline of itself, however its own walk along the border came out.
      edge[note.shape] = Math.max(edge[note.shape] ?? 0, off([ex, -ey]));
    });
  });
  if (process.env.SHOW) console.log(JSON.stringify({ worst, edge }), notes.length);
  expect(wrong).toEqual([]);
  // A browser draws an arc as cubics up to 0.027 percent of its radius off: 0.035 at 130, 0.003 on a corner of 10, whose
  // path the canvas also rounds to a thousandth. A solid's arcs are true.
  for (const [name, off] of Object.entries(worst)) expect(off, name).toBeLessThan({ ellipse: 0.036, circle: 0.036, roundedrectangle: 0.005, stickynote: 0.005 }[name] ?? 0.0005);
});
