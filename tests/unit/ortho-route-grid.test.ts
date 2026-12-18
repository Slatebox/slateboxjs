import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { slateLineLayout, lineNotesOf, associationsOf, edgeToward, turnedBox, lineTypeOf } from "../../src/core/slateLines";
// @ts-ignore: plain JS vendor module
import { connectorPath } from "../../src/vendor/svg-connectable/utils/connectorPath.js";

// PROD /canvas/4a3f28d306 2026-12-18, after the owner moved its notes (revisions 141-143): the canvas read the line
// "publishes" from "Publish to npm" into the npm registry through the page's transforms, 395.99999999999994 for 396 at
// zoom 0.8, and the router chose another route of the same cost on that number: 68.5 px higher than slateboxjs/lines
// draws it (the server's first paint, Present), and another again at each zoom. An orthogonal line's numbers go on one
// grid before its route is chosen (connectorPath.js onGrid, the path both draw with), so a route no longer turns on a
// few 1e-13 of a canvas unit.

const slate = JSON.parse(readFileSync(join(__dirname, "../fixtures/real-slates/prod-zoom-noise-lines.json"), "utf8"));
type Pt = [number, number];
type Box = { x: number; y: number; width: number; height: number };

/** Each orthogonal line's ends, middles and boxes, as slateboxjs/lines reads them from the stored notes (exact). */
function routerInputs() {
  const notes = lineNotesOf(slate);
  const byId = new Map(notes.map((n) => [n.id, n]));
  const linked = new Set<string>();
  for (const a of associationsOf(slate)) { linked.add(String(a.parentId)); linked.add(String(a.childId)); }
  const out: Array<{ id: string; args: any }> = [];
  for (const a of associationsOf(slate)) {
    if (lineTypeOf(a) !== "orthogonal") continue;
    const s = byId.get(String(a.parentId))!, t = byId.get(String(a.childId))!;
    const c1: Pt = [s.x + s.width / 2, s.y + s.height / 2], c2: Pt = [t.x + t.width / 2, t.y + t.height / 2];
    const boxes = notes.filter((n) => n !== s && n !== t && !n.ignored && n.width > 0 && n.height > 0)
      .map((n) => ({ x: n.x, y: n.y, width: n.width, height: n.height, ...(n.groupId && { group: n.groupId }), ...(n.groupId && linked.has(n.id) && { linked: true }), ...n.words }));
    out.push({ id: String(a.id), args: { type: "orthogonal", sourceBox: turnedBox(s), targetBox: turnedBox(t), p1: edgeToward(s, c2), p2: edgeToward(t, c1), c1, c2, curveRadius: 30, obstacles: boxes, markerTargetSize: 15 } });
  }
  return out;
}

/** A number through a view's scale and pan and back, as the canvas's screen transforms hand it over. */
const viewed = (v: number, scale: number, pan: number) => ((v * scale + pan) - pan) / scale;
const point = (p: Pt, s: number, e: number, f: number): Pt => [viewed(p[0], s, e), viewed(p[1], s, f)];
function box(b: Box, s: number, e: number, f: number): Box {
  const [x, y] = point([b.x, b.y], s, e, f);
  const [r, w] = point([b.x + b.width, b.y + b.height], s, e, f);
  return { x, y, width: r - x, height: w - y };
}

/** The polyline of a path's commands (M and L), in canvas units. */
const route = (args: any): Pt[] => connectorPath(args).map((c: any[]) => [c[1], c[2]] as Pt);
const same = (a: Pt[], b: Pt[]) => a.length === b.length && a.every((p, i) => Math.abs(p[0] - b[i][0]) < 1e-9 && Math.abs(p[1] - b[i][1]) < 1e-9);

describe("orthogonal routing: the same route from numbers a few 1e-13 apart (PROD 4a3f28d306)", () => {
  const LINE = "gi_xz6nfs24kmhn->gi_omlsqqdbek25";

  it("draws 'publishes' into the npm registry as slateboxjs/lines does, from the canvas's own numbers at zoom 0.8 and 0.259", () => {
    const exact = routerInputs().find((l) => l.id === LINE)!.args;
    const drawn = route(exact);
    // slateboxjs/lines (the server's first paint and Present on PROD): across under the publish lanes at y 1120
    expect(drawn.map((p) => p.map((v) => Math.round(v * 100) / 100))).toEqual([[396, 663.56], [488, 663.56], [488, 1120], [1896, 1120], [1896, 1164.19], [1911, 1164.19]]);
    expect(slateLineLayout(slate, { only: [LINE] }).lines[0].d).toBe("M396 663.56 L488 663.56 L488 1120 L1896 1120 L1896 1164.19 L1911 1164.19");
    // what the canvas handed connectorPath at zoom 0.8 (the engine harness, utils/geometry.js): it went across at y 1051.5
    const zoom08 = { ...exact, p1: [395.99999999999994, 663.5555555555555], sourceBox: { x: 106, y: 548, width: 289.99999999999994, height: 133.9999999999999 }, targetBox: { x: 1926, y: 1131, width: 180, height: 127.99999999999977 } };
    expect(same(route(zoom08), drawn)).toBe(true);
    // at PROD's first view (zoom 0.259): across at y 1111
    const zoom026 = { ...exact, p1: [395.9999999999997, 663.5555555555558], p2: [1925.9999999999995, 1164.1851851851854], c1: [250.99999999999977, 615], c2: [2015.9999999999995, 1195.0000000000002],
      sourceBox: { x: 105.99999999999977, y: 548.0000000000002, width: 290.0000000000002, height: 134 }, targetBox: { x: 1925.9999999999995, y: 1131.0000000000002, width: 180.00000000000045, height: 128.00000000000045 } };
    expect(route(zoom026)).toHaveLength(6);
    expect(same(route(zoom026), drawn)).toBe(true);
  });

  it("every orthogonal line of the slate keeps its route at every zoom and pan the canvas reads it through", () => {
    const lines = routerInputs();
    expect(lines.length).toBeGreaterThanOrEqual(20);
    const views = [[0.8, 272.25, 294.0884893163114], [0.37, 101.3, -57.7], [0.25903939557474365, 272.2504047490556, 294.0884893163114], [1.3, -411.9, 18.3], [0.5, 33.33, 66.67], [0.1, 0.7, 0.3]];
    const off: string[] = [];
    for (const { id, args } of lines) {
      const want = route(args);
      for (const [s, e, f] of views) {
        const seen = { ...args, sourceBox: box(args.sourceBox, s, e, f), targetBox: box(args.targetBox, s, e, f), p1: point(args.p1, s, e, f), p2: point(args.p2, s, e, f), c1: point(args.c1, s, e, f), c2: point(args.c2, s, e, f) };
        const got = route(seen);
        if (!same(got, want)) off.push(`${id} at zoom ${s}: ${JSON.stringify(got)} vs ${JSON.stringify(want)}`);
      }
    }
    expect(off).toEqual([]);
  });

  it("notes that share a fraction (a group dragged to x .3) still line up: the line takes the way round it took before", () => {
    // Only the line's own notes on the grid, the note between them not: the gap beside it read a hair too narrow, and
    // the line left the source's bottom instead of its right side, here, in Present and on the server.
    const node = (id: string, x: number, y: number, width: number, height: number, associations: any[] = []) => ({ options: { id, x, y, width, height }, relationships: { associations } });
    const drawn = (f: number) => slateLineLayout({ nodes: [
      node("source", 220 + f, f, 180, 120, [{ id: "line", parentId: "source", childId: "target", lineType: "orthogonal", showChildArrow: false }]),
      node("target", 880 + f, 280 + f, 180, 60),
      node("between", 440 + f, f, 120, 80),
    ] }).lines[0].d;
    expect(drawn(0.3)).toBe("M400.3 94.39 L420.3 94.39 L420.3 310.3 L880.3 310.3");
    expect(drawn(0)).toBe("M400 94.09 L420 94.09 L420 310 L880 310");
  });
});
