// Freehand ink: what a stroke may hold, the outline drawn for it, the add_nodes
// ink field and tidy_ink (validate, apply, read), and how a stroke is recognized.
// operations/ink.ts has no DOM.
import { describe, expect, it } from "vitest";
import {
  applyPlanToJSON,
  validatePlan,
  readNote,
  summarizeSlate,
  slateOperationPlanSchema,
  SLATE_OPERATION_TOOL,
  NOTE_READ_KEYS,
  readInkValue,
  inkOutline,
  inkNote,
  isInkNote,
  readInk,
  recognizeInk,
  tidyInkOptions,
  INK_LIMITS,
} from "../../src/operations";
import * as engine from "../../src/index";
import { pathBBox } from "../../src/core/PathGeometry";

const slate = () => ({ _id: "s1", shareId: "share", options: { name: "Demo" }, nodes: [] as any[] });
const plan = (...operations: any[]) => ({ message: "Drew it.", operations });

// A closed outline drawn by hand: points along a polygon's sides, a little wobble, ending near the start.
const around = (corners: Array<[number, number]>, perSide = 20, wobble = 1.5): number[][] => {
  const points: number[][] = [];
  corners.forEach((corner, i) => {
    const next = corners[(i + 1) % corners.length];
    for (let k = 0; k < perSide; k += 1) {
      const t = k / perSide;
      const jitter = Math.sin((i * perSide + k) * 1.7) * wobble;
      points.push([corner[0] + (next[0] - corner[0]) * t + jitter, corner[1] + (next[1] - corner[1]) * t - jitter]);
    }
  });
  points.push([corners[0][0] + 3, corners[0][1] + 2]);
  return points;
};
const oval = (cx: number, cy: number, rx: number, ry: number, n = 60): number[][] =>
  Array.from({ length: n + 1 }, (_, k) => [cx + rx * Math.cos((2 * Math.PI * k) / n), cy + ry * Math.sin((2 * Math.PI * k) / n)]);
const squiggle = (): number[][] => Array.from({ length: 80 }, (_, k) => [k * 4, Math.sin(k / 2) * 30]);

describe("readInkValue: what a stroke may hold", () => {
  it("reads points with pressure, and fills in the tool, color and size", () => {
    expect(readInkValue({ points: [[0, 0], [10, 5, 0.9]] })).toEqual({
      ok: true,
      ink: { tool: "pen", color: "#1f2937", size: 4, points: [[0, 0, 0.5], [10, 5, 0.9]] },
    });
    expect(readInkValue({ points: [[0, 0]], tool: "highlighter", color: "#FFD400" })).toMatchObject({ ok: true, ink: { tool: "highlighter", color: "#ffd400", size: 18 } });
  });

  it("refuses anything else", () => {
    expect(readInkValue(null).ok).toBe(false);
    expect(readInkValue({ points: [] }).ok).toBe(false);
    expect(readInkValue({ points: [[0]] }).ok).toBe(false);
    expect(readInkValue({ points: [[0, "1"]] }).ok).toBe(false);
    expect(readInkValue({ points: [[0, 0, 2]] }).ok).toBe(false);
    expect(readInkValue({ points: [[2000000, 0]] }).ok).toBe(false);
    expect(readInkValue({ points: [[0, 0]], tool: "marker" }).ok).toBe(false);
    expect(readInkValue({ points: [[0, 0]], color: "red" }).ok).toBe(false);
    expect(readInkValue({ points: [[0, 0]], size: 0 }).ok).toBe(false);
    expect(readInkValue({ points: [[0, 0]], size: INK_LIMITS.maxSize + 1 }).ok).toBe(false);
    expect(readInkValue({ points: Array.from({ length: INK_LIMITS.points + 1 }, () => [0, 0]) }).ok).toBe(false);
    expect(readInkValue({ points: [[0, 0]], width: 3 })).toEqual({ ok: false, message: "has fields it does not take: width." });
  });
});

describe("the outline: a filled shape around the stroke", () => {
  it("is wider where a pen pressed harder, even for a highlighter", () => {
    const soft = inkOutline([[0, 0, 0.1], [100, 0, 0.1]], 8, "pen");
    const hard = inkOutline([[0, 0, 1], [100, 0, 1]], 8, "pen");
    const height = (polygon: Array<[number, number]>) => Math.max(...polygon.map((p) => p[1])) - Math.min(...polygon.map((p) => p[1]));
    expect(height(hard)).toBeGreaterThan(height(soft) * 2);
    expect(height(inkOutline([[0, 0, 0.1], [100, 0, 0.1]], 8, "highlighter"))).toBeCloseTo(8, 0);
  });

  it("draws a dot for a single point", () => {
    const dot = inkOutline([[50, 50, 0.5]], 10, "pen");
    expect(dot.length).toBeGreaterThan(10);
    for (const [x, y] of dot) expect(Math.hypot(x - 50, y - 50)).toBeCloseTo(5, 1);
  });

  it("makes a note whose box is exactly the ink, its path drawn from the box's top left", () => {
    const note = inkNote({ tool: "pen", color: "#1f2937", size: 4, points: [[100, 200, 0.5], [160, 230, 0.5], [220, 210, 0.5]] });
    // The pen's radius is 2 at this pressure: the box starts just left of the first point.
    expect(note.x).toBeGreaterThan(97);
    expect(note.x).toBeLessThan(100);
    const bb = pathBBox(note.options.vectorPath);
    expect(bb.x).toBeGreaterThan(-0.5);
    expect(bb.y).toBeGreaterThan(-0.5);
    expect(bb.width).toBeCloseTo(note.width, 0);
    expect(bb.height).toBeCloseTo(note.height, 0);
    expect(note.options).toMatchObject({ shape: "custom", fillRule: "nonzero", textBox: null, text: "", backgroundColor: "#1f2937", borderWidth: 0, opacity: 1, showTextTab: false });
    expect(isInkNote(note.options)).toBe(true);
  });
});

describe("add_nodes ink: one stroke, placed and sized by its points", () => {
  it("validates: count 1 and nothing that places or styles a note", () => {
    expect(validatePlan(plan({ kind: "add_nodes", count: 1, ink: { points: [[0, 0], [10, 10]] } })).valid).toBe(true);
    const bad = validatePlan(plan({ kind: "add_nodes", count: 2, x: 1, y: 2, text: "x", ink: { points: [] } }));
    const errors = bad.errors.join(" ");
    expect(errors).toMatch(/one ink stroke at a time/);
    expect(errors).toMatch(/ink stroke, so it takes no x/);
    expect(errors).toMatch(/ink stroke, so it takes no text/);
    expect(errors).toMatch(/ink points must be a list/);
  });

  it("stores the stroke as a note and reads its points back where it is drawn, after a move and a resize", () => {
    const points = [[100, 100, 0.5], [150, 120, 0.7], [200, 100, 0.5]];
    const added = applyPlanToJSON(slate(), plan({ kind: "add_nodes", count: 1, ids: ["s1"], ink: { points, color: "#d03030" } }));
    expect(added.report.created).toEqual(["s1"]);
    const stored = added.slate.nodes[0].options;
    expect(stored.xPos).toBeGreaterThan(90);
    expect(stored.x).toBeUndefined();
    const read = readNote(added.slate.nodes[0] as any);
    expect(read.ink.tool).toBe("pen");
    expect(read.ink.color).toBe("#d03030");
    expect(read.ink.points.map((p: number[]) => [Math.round(p[0]), Math.round(p[1])])).toEqual([[100, 100], [150, 120], [200, 100]]);
    expect(NOTE_READ_KEYS).toContain("ink");
    expect(readNote({ options: { id: "n", text: "x" }, relationships: { associations: [] } } as any).ink).toBeNull();

    const moved = applyPlanToJSON(added.slate, plan({ kind: "update_nodes", target: { ids: ["s1"] }, changes: { x: stored.xPos + 50, width: stored.width * 2 } }));
    const after = readNote(moved.slate.nodes[0] as any).ink.points;
    // Each point keeps its place in the note's box: x = the new left + (its old offset) x 2.
    const at = (old: number) => stored.xPos + 50 + (old - stored.xPos) * 2;
    expect(after[0][0]).toBeCloseTo(at(100), 0);
    expect(after[2][0]).toBeCloseTo(at(200), 0);
    expect(Math.round(after[1][1])).toBe(120);
  });

  it("is said to be ink in the summary a model reads", () => {
    const added = applyPlanToJSON(slate(), plan({ kind: "add_nodes", count: 1, ids: ["h"], ink: { points: [[0, 0], [80, 0]], tool: "highlighter" } }));
    expect(summarizeSlate(added.slate).nodes[0]).toMatchObject({ id: "h", ink: "highlighter" });
  });

  it("refuses a taken id, and replays a carried-out plan", () => {
    const added = applyPlanToJSON(slate(), plan({ kind: "add_nodes", count: 1, ids: ["s1"], ink: { points: [[0, 0], [10, 0]] } }));
    expect(() => applyPlanToJSON(added.slate, plan({ kind: "add_nodes", count: 1, ids: ["s1"], ink: { points: [[0, 0], [10, 0]] } }))).toThrow(/already in use/);
    const again = applyPlanToJSON(added.slate, added.materializedPlan, { replay: true });
    expect(again.slate.nodes).toHaveLength(1);
  });

  it("is in the published plan schema, not in a model's tool (a model tidies ink but does not draw it point by point)", () => {
    const item = slateOperationPlanSchema().properties.operations.items;
    expect(item.properties.ink.required).toEqual(["points"]);
    expect(item.properties.kind.enum).toContain("tidy_ink");
    expect(SLATE_OPERATION_TOOL.parameters.properties.operations.items.properties.ink).toBeUndefined();
    expect(SLATE_OPERATION_TOOL.parameters.properties.operations.items.properties.kind.enum).toContain("tidy_ink");
  });
});

describe("recognizeInk: what a stroke looks like", () => {
  it("knows a box, an oval, a triangle, a diamond and a straight line", () => {
    const as = (points: number[][]) => recognizeInk(points.map((p) => [p[0], p[1], 0.5]))?.shape ?? null;
    expect(as(around([[0, 0], [200, 0], [200, 120], [0, 120]]))).toBe("rectangle");
    expect(as(oval(100, 100, 90, 50))).toBe("ellipse");
    expect(as(around([[100, 0], [200, 170], [0, 170]], 25))).toBe("triangle");
    expect(as(around([[100, 0], [200, 80], [100, 160], [0, 80]], 25))).toBe("diamond");
    expect(as([[0, 0], [50, 2], [100, 1], [150, 3], [200, 2]])).toBe("line");
  });

  it("leaves handwriting, squiggles and dots alone", () => {
    const as = (points: number[][]) => recognizeInk(points.map((p) => [p[0], p[1], 0.5]));
    expect(as(squiggle())).toBeNull();
    expect(as([[0, 0], [2, 2], [3, 1]])).toBeNull();
    // An open hook: the end is far from the start.
    expect(as([[0, 0], [100, 0], [100, 100], [60, 100]])).toBeNull();
  });
});

describe("tidy_ink: pen strokes that look like shapes become those shapes", () => {
  const drawn = () =>
    applyPlanToJSON(
      slate(),
      plan(
        { kind: "add_nodes", count: 1, ids: ["box"], ink: { points: around([[0, 0], [200, 0], [200, 120], [0, 120]]), color: "#2050c0" } },
        { kind: "add_nodes", count: 1, ids: ["word"], ink: { points: squiggle() } },
        { kind: "add_nodes", count: 1, ids: ["mark"], ink: { points: around([[0, 300], [200, 300], [200, 420], [0, 420]]), tool: "highlighter" } },
        { kind: "add_nodes", count: 1, ids: ["plain"], shape: "rectangle", text: "A note", x: 500, y: 500 },
      ),
    ).slate;

  it("validates its target and new ids", () => {
    expect(validatePlan(plan({ kind: "tidy_ink", target: { all: true } })).valid).toBe(true);
    expect(validatePlan(plan({ kind: "tidy_ink", target: { all: true }, ids: ["__free_x"] })).valid).toBe(false);
    expect(validatePlan(plan({ kind: "tidy_ink" })).valid).toBe(false);
    expect(validatePlan(plan({ kind: "tidy_ink", target: { all: true }, text: "x" })).errors.join(" ")).toMatch(/unknown field: text/);
  });

  it("turns the box into a real rectangle note in the stroke's place, and leaves the rest", () => {
    const result = applyPlanToJSON(drawn(), plan({ kind: "tidy_ink", target: { all: true }, ids: ["tidied"] }));
    expect(result.report.deleted).toEqual(["box"]);
    expect(result.report.created).toEqual(["tidied"]);
    const ids = result.slate.nodes.map((n: any) => n.options.id);
    expect(ids).toEqual(["tidied", "word", "mark", "plain"]);
    const made = readNote(result.slate.nodes[0] as any);
    expect(made).toMatchObject({ shape: "rectangle", borderColor: "#2050c0", backgroundColor: "#ffffff", ink: null });
    expect(made.x).toBeGreaterThan(-6);
    expect(made.x).toBeLessThan(6);
    expect(made.width).toBeGreaterThan(190);
    expect(made.width).toBeLessThan(210);
    expect(result.materializedPlan.operations).toEqual([{ kind: "tidy_ink", target: { ids: ["box"] }, ids: ["tidied"] }]);
  });

  it("keeps the connectors of a stroke it tidies", () => {
    const base = drawn();
    const joined = applyPlanToJSON(base, plan({ kind: "connect_nodes", from: { ids: ["plain"] }, to: { ids: ["box"] }, ids: ["c1"] })).slate;
    const result = applyPlanToJSON(joined, plan({ kind: "tidy_ink", target: { ids: ["box"] }, ids: ["b2"] }));
    const association = result.slate.nodes.find((n: any) => n.options.id === "plain").relationships.associations[0];
    expect(association.childId).toBe("b2");
  });

  it("warns when nothing looks like a shape", () => {
    const result = applyPlanToJSON(drawn(), plan({ kind: "tidy_ink", target: { ids: ["word", "mark"] } }));
    expect(result.report.created).toEqual([]);
    expect(result.report.warnings.join(" ")).toMatch(/no stroke that looks like a shape/);
  });

  it("straightens a nearly straight stroke, still as ink", () => {
    const options = inkNote({ tool: "pen", color: "#000000", size: 4, points: [[0, 0, 0.5], [50, 3, 0.5], [100, -2, 0.5], [150, 1, 0.5]] }).options;
    const straight = tidyInkOptions({ ...options, xPos: options.x, yPos: options.y })!;
    expect(isInkNote(straight)).toBe(true);
    expect(readInk(straight)!.points).toHaveLength(2);
  });

  it("changing a stroke's shape makes it a plain note", () => {
    const result = applyPlanToJSON(drawn(), plan({ kind: "update_nodes", target: { ids: ["word"] }, changes: { shape: "ellipse" } }));
    expect(readNote(result.slate.nodes[1] as any).ink).toBeNull();
  });
});

it("is exported from the engine's main entry as well as slateboxjs/operations", () => {
  for (const name of ["readInkValue", "inkNote", "isInkNote", "readInk", "recognizeInk", "tidyInkOptions"]) expect(typeof (engine as any)[name]).toBe("function");
});
