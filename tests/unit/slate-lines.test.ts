import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { slateLineLayout, edgeToward, lineNotesOf } from "../../src/core/slateLines";
// @ts-ignore: plain JS vendor module
import { pathThrough, orthogonalPoints } from "../../src/vendor/svg-connectable/utils/orthoRoute.js";

// A stored slate's lines without a canvas (core/slateLines.ts, slateboxjs/lines): the presenter, the server's
// export and the agents' view drew their own lines over or through the notes (owner bug 2026-12-02).

const containers = JSON.parse(readFileSync(join(__dirname, "../fixtures/containers-slate.json"), "utf8"));

const note = (id: string, x: number, y: number, width: number, height: number, extra: any = {}, associations: any[] = []) => ({
  options: { id, xPos: x, yPos: y, width, height, text: id, ...extra },
  relationships: { associations },
});
const line = (parentId: string, childId: string, extra: any = {}) => ({ id: `${parentId}->${childId}`, parentId, childId, lineType: "orthogonal", lineWidth: 2, showChildArrow: true, ...extra });

/** The polyline of an orthogonal line's commands. */
const pointsOf = (commands: any[]) => commands.map((c) => [c[1], c[2]] as [number, number]);

describe("slateLineLayout: paint order", () => {
  it("paints the frames at the back under the lines and every other note over them", () => {
    const slate = {
      nodes: [
        note("boundary", 0, 0, 800, 600),
        note("app", 100, 100, 200, 120, { groupId: "g-app" }, [line("app", "db")]),
        note("app-icon", 180, 110, 30, 30, { groupId: "g-app" }),
        note("db", 100, 400, 200, 120),
      ],
    };
    const { under } = slateLineLayout(slate);
    // the boundary holds the parts: a frame. A part's own icon (its group, no line) does not make it a frame.
    expect(under).toEqual(["boundary"]);
  });

  it("keeps a grouped lane under the lines when a line reaches a card in it", () => {
    const slate = {
      nodes: [
        note("lane", 0, 0, 400, 400, { groupId: "g" }),
        note("a", 20, 20, 100, 60, { groupId: "g" }, [line("a", "b")]),
        note("b", 20, 200, 100, 60, { groupId: "g" }),
      ],
    };
    expect(slateLineLayout(slate).under).toEqual(["lane"]);
  });

  it("puts every note over the lines when nothing frames another", () => {
    const slate = { nodes: [note("a", 0, 0, 100, 60, {}, [line("a", "b")]), note("b", 300, 0, 100, 60)] };
    expect(slateLineLayout(slate).under).toEqual([]);
  });
});

describe("slateLineLayout: the canvas's paths", () => {
  it("draws the router's elbows from where each end leaves its note", () => {
    const slate = { nodes: [note("a", 0, 0, 100, 60, { vectorPath: "rectangle" }, [line("a", "b", { showChildArrow: false })]), note("b", 300, 100, 100, 60, { vectorPath: "rectangle" })] };
    const [l] = slateLineLayout(slate).lines;
    // The ray from a's middle (50, 30) to b's (350, 130) leaves a at (100, 46.67) and reaches b at (300, 113.33).
    // Each end is the outline point the shared sampler (PathGeometry edgeSamples, what the canvas takes too) gives
    // nearest that ray: on the right side, within one sample's spacing (60 / 48 = 1.25) of the exact exit. This test
    // used to pin the exact exit that 96 points by length happened to hit; the invariant is the outline + parity
    // with the canvas (lines-shared-sampler.test.ts, e2e slate-lines-parity), not one sampling's spacing.
    const [na, nb] = lineNotesOf(slate);
    const start = edgeToward(na, [350, 130]), end = edgeToward(nb, [50, 30]);
    expect(start[0]).toBeCloseTo(100, 5);
    expect(Math.abs(start[1] - (30 + 50 / 3))).toBeLessThanOrEqual(1.25);
    expect(end[0]).toBeCloseTo(300, 5);
    expect(Math.abs(end[1] - (130 - 50 / 3))).toBeLessThanOrEqual(1.25);
    const route = orthogonalPoints({ source: { x: 0, y: 0, width: 100, height: 60 }, target: { x: 300, y: 100, width: 100, height: 60 }, start, end, c1: [50, 30], c2: [350, 130], curveRadius: 30, boxes: [] });
    const got = pointsOf(l.commands);
    expect(got.length).toBe(route.points.length);
    got.forEach((p, i) => { expect(p[0]).toBeCloseTo(route.points[i][0], 1); expect(p[1]).toBeCloseTo(route.points[i][1], 1); });
  });

  it("goes around a note in its way", () => {
    const slate = {
      nodes: [
        note("a", 0, 0, 100, 60, {}, [line("a", "c")]),
        note("b", 0, 150, 100, 60),
        note("c", 0, 300, 100, 60),
      ],
    };
    const [l] = slateLineLayout(slate).lines;
    expect(pathThrough(pointsOf(l.commands), { x: 0, y: 150, width: 100, height: 60 })).toBe(false);
  });

  it("stops the line at the arrowhead's base and puts the tip on the note's edge", () => {
    const slate = { nodes: [note("a", 0, 0, 100, 60, {}, [line("a", "b", { lineType: "straight", lineWidth: 2 })]), note("b", 300, 0, 100, 60)] };
    const [l] = slateLineLayout(slate).lines;
    expect(l.arrowEnd?.tip).toEqual([300, 30]);
    expect(l.arrowEnd?.size).toBe(12);
    const last = l.commands[l.commands.length - 1];
    expect([last[1], last[2]]).toEqual([288, 30]);
    expect(l.arrowEnd?.angle).toBeCloseTo(0);
  });

  it("keeps the arrowhead on the end of a line that is routed to another side of the note", () => {
    // Stored notes the first guess would join corner to corner; the way round "b" enters "c" from another side.
    const slate = {
      nodes: [
        note("a", 0, 0, 160, 60, {}, [line("a", "c", { showParentArrow: true })]),
        note("b", 200, 60, 160, 160),
        note("c", 400, 240, 160, 60),
      ],
    };
    const [l] = slateLineLayout(slate).lines;
    const onEdge = ([x, y]: any, n: any) => {
      const { xPos, yPos, width, height } = n.options;
      const inX = x >= xPos - 0.5 && x <= xPos + width + 0.5, inY = y >= yPos - 0.5 && y <= yPos + height + 0.5;
      return inX && inY && (Math.min(Math.abs(x - xPos), Math.abs(x - xPos - width)) < 0.5 || Math.min(Math.abs(y - yPos), Math.abs(y - yPos - height)) < 0.5);
    };
    const pts = pointsOf(l.commands);
    for (const [tip, end, noteAt] of [[l.arrowEnd!.tip, pts[pts.length - 1], slate.nodes[2]], [l.arrowStart!.tip, pts[0], slate.nodes[0]]] as any[]) {
      expect(onEdge(tip, noteAt)).toBe(true);
      // straight on from the line's last run, and as far as the arrowhead is long
      expect(Math.min(Math.abs(tip[0] - end[0]), Math.abs(tip[1] - end[1]))).toBeLessThan(0.01);
      expect(Math.hypot(tip[0] - end[0], tip[1] - end[1])).toBeCloseTo(12, 3);
    }
  });

  it("meets an ellipse on its outline, not its box's corner", () => {
    const [n] = lineNotesOf({ nodes: [note("e", 0, 0, 100, 100, { vectorPath: "ellipse" })] });
    const p = edgeToward(n, [1000, 1000]);
    // the circle's edge toward the corner is ~35 from each side of the box's corner, not on it
    expect(Math.hypot(p[0] - 85.36, p[1] - 85.36)).toBeLessThan(4);
  });

  it("places the label where the line names (labelPosition), on the drawn path", () => {
    const slate = { nodes: [note("a", 0, 0, 100, 60, {}, [line("a", "b", { lineType: "straight", showChildArrow: false, label: "calls", labelPosition: 0.25 })]), note("b", 500, 0, 100, 60)] };
    const [l] = slateLineLayout(slate).lines;
    expect(l.labelAt?.[0]).toBeCloseTo(200);
    expect(l.labelAt?.[1]).toBeCloseTo(30);
  });
});

describe("slateLineLayout: the Living architecture's Containers view (owner bug 2026-12-02)", () => {
  const { under, lines } = slateLineLayout(containers);
  const notes = lineNotesOf(containers);
  const byId = new Map(notes.map((n) => [n.id, n]));
  const linked = new Set(lines.flatMap((l) => [l.from, l.to]));
  // a box a line must not cross: not a frame, not one of the line's ends, not an end's own icon
  const iconOf = (n: any, end: any) => n.groupId && n.groupId === end.groupId;

  it("paints only the two boundaries under the lines", () => {
    const names = under.map((id) => String((containers.nodes.find((n: any) => n.options.id === id)?.options.text ?? "")).split("\n")[0]);
    expect(names.slice(0, 2).sort()).toEqual(["Shipped to developers", "Slatebox"]);
    // every box a line reaches paints over the lines
    for (const id of linked) expect(under).not.toContain(id);
  });

  it("routes every line clear of every box but its own ends", () => {
    expect(lines.length).toBe(12);
    const through: string[] = [];
    for (const l of lines) {
      const a = byId.get(l.from)!, b = byId.get(l.to)!;
      for (const n of notes) {
        if (n === a || n === b || under.includes(n.id) || iconOf(n, a) || iconOf(n, b)) continue;
        if (pathThrough(pointsOf(l.commands), n)) through.push(`${l.id} through ${n.id}`);
      }
    }
    expect(through).toEqual([]);
  });
});

describe("lineNotesOf: x/y before the v1 xPos/yPos (as compat.ts, the canvas shell and the slate view read them)", () => {
  // A note that holds both: x/y is where the canvas put it last, xPos/yPos a stale v1 copy.
  const both = { id: "moved", x: 500, y: 300, xPos: 10, yPos: 20, width: 100, height: 60 };

  it("reads x/y first from a stored note ({ options })", () => {
    const [n] = lineNotesOf({ nodes: [{ options: { ...both }, relationships: { associations: [] } }] });
    expect([n.x, n.y]).toEqual([500, 300]);
  });

  it("reads x/y first from a canvas's bare options", () => {
    const [n] = lineNotesOf({ nodes: [{ ...both }] });
    expect([n.x, n.y]).toEqual([500, 300]);
  });

  it("falls back to xPos/yPos when x/y are absent", () => {
    const [n] = lineNotesOf({ nodes: [{ options: { id: "v1", xPos: 10, yPos: 20, width: 100, height: 60 } }] });
    expect([n.x, n.y]).toEqual([10, 20]);
  });

  it("draws a line to where x/y put the note, not the stale xPos", () => {
    const slate = {
      nodes: [
        { options: { id: "a", x: 0, y: 0, width: 100, height: 60 }, relationships: { associations: [line("a", "b", { lineType: "straight" })] } },
        { options: { ...both, id: "b" }, relationships: { associations: [] } },
      ],
    };
    const { lines } = slateLineLayout(slate);
    expect(lines).toHaveLength(1);
    // the arrow's tip sits on b's outline where x/y put it (its top-left corner, the line coming from a's
    // bottom-right), nowhere near the stale (10, 20) that would sit inside a
    expect(lines[0].arrowEnd.tip).toEqual([500, 300]);
    expect(lines[0].commands[0]).toEqual(["M", 100, 60]);
  });
});
