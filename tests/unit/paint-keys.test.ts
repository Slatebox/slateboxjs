// Paint keys (E1 gradients, E2 elevation and glow; docs/infographics-engine-contract.md §2): every
// key is accepted, refused, stored, read back and sent live through the one operations path, and
// survives save and load.
import { describe, expect, it } from "vitest";
import { applyPlanToJSON, describeOperations, readSlate, slateOperationPlanSchema, validatePlan } from "../../src/operations";
import { NODE_KEYS } from "../../src/operations/keys/node";
import {
  checkNoteGradient,
  checkNoteGlow,
  colorToRgb,
  linearGradientLine,
  meanGradientColor,
  paintPackages,
  PAINT_KEYS,
} from "../../src/operations/keys/paint";
import { packagesForOperation } from "../../src/core/SlateOperations";
import { v1NodeToV2, v2NodeToV1 } from "../../src/core/compat";

const say = { userMessage: "paint the card" };
function slate() {
  return {
    _id: "s1",
    shareId: "share",
    options: { name: "Demo", containerStyle: { backgroundColor: "#ffffff" } },
    nodes: [{ options: { id: "a", text: "Alpha", xPos: 0, yPos: 0, width: 240, height: 140, backgroundColor: "#1e3a8a" }, relationships: { associations: [] as any[] } }],
  };
}
const update = (changes: Record<string, unknown>) => ({ message: "Done.", operations: [{ kind: "update_nodes", target: { ids: ["a"] }, changes }] }) as any;
const gradient = { type: "linear", angle: 135, stops: [{ offset: 0, color: "#0ea5e9" }, { offset: 0.6, color: "#2563eb", opacity: 0.95 }, { offset: 1, color: "#1e3a8a" }] };
const radial = { type: "radial", center: { x: 0.3, y: 0.25 }, radius: 0.9, stops: [{ offset: 0, color: "#fde68a" }, { offset: 1, color: "#f59e0b" }] };
const glow = { color: "#38bdf8", radius: 24, opacity: 0.55 };

describe("paint keys: accept and refuse", () => {
  it("accepts gradients, levels, shadow colors and glows (and null for each)", () => {
    for (const changes of [{ fillGradient: gradient }, { fillGradient: radial }, { fillGradient: null }, { elevation: "e3" }, { elevation: null }, { shadowColor: "#123456" }, { shadowColor: null }, { glow }, { glow: null }]) {
      const result = validatePlan(update(changes));
      expect(result.valid, JSON.stringify(changes) + " " + JSON.stringify((result as any).errors)).toBe(true);
    }
  });

  it("refuses bad gradients with a sentence that names the problem", () => {
    const stops = gradient.stops;
    const cases: Array<[unknown, RegExp]> = [
      ["#ff0000", /must be a gradient/],
      [{ type: "conic", stops }, /type must be one of: linear, radial/],
      [{ type: "linear", stops: [stops[0]] }, /must list 2 to 8 stops/],
      [{ type: "linear", stops: Array(9).fill(stops[0]) }, /must list 2 to 8 stops/],
      [{ type: "linear", stops: [stops[2], { ...stops[0], offset: 0.5 }] }, /ascending offset order/],
      [{ type: "linear", stops: [{ offset: 1.2, color: "#000" }, stops[2]] }, /offset must be a number from 0 to 1/],
      [{ type: "linear", stops: [{ offset: 0, color: "url(#x)" }, stops[2]] }, /must be a colou?r/],
      [{ type: "linear", stops: [{ offset: 0, color: "#000", opacity: 2 }, stops[2]] }, /opacity must be a number from 0 to 1/],
      [{ type: "linear", stops: [{ offset: 0, color: "#000", href: "x" }, stops[2]] }, /unknown field: href/],
      [{ type: "linear", angle: 360, stops }, /whole number of degrees from 0 to 359/],
      [{ type: "linear", angle: 12.5, stops }, /whole number/],
      [{ type: "linear", radius: 0.5, stops }, /radial gradient only/],
      [{ type: "radial", angle: 10, stops }, /linear gradient only/],
      [{ type: "radial", center: { x: 2, y: 0 }, stops }, /center must be/],
      [{ type: "radial", radius: 3, stops }, /radius must be a number from 0.05 to 1.5/],
      [{ ...gradient, spread: "pad" }, /unknown field: spread/],
    ];
    for (const [value, message] of cases) {
      expect(checkNoteGradient(value, "fillGradient"), JSON.stringify(value)).toMatch(message);
      expect(validatePlan(update({ fillGradient: value })).valid).toBe(false);
    }
  });

  it("refuses bad levels, shadow colors and glows", () => {
    expect(validatePlan(update({ elevation: "e5" })).valid).toBe(false);
    expect(validatePlan(update({ shadowColor: "url(#evil)" })).valid).toBe(false);
    expect(checkNoteGlow({ ...glow, radius: 0 }, "glow")).toMatch(/radius must be a number from 1 to 60/);
    expect(checkNoteGlow({ ...glow, radius: 61 }, "glow")).toMatch(/from 1 to 60/);
    expect(checkNoteGlow({ ...glow, opacity: -0.1 }, "glow")).toMatch(/opacity must be/);
    expect(checkNoteGlow({ ...glow, blur: 2 }, "glow")).toMatch(/unknown field: blur/);
    expect(checkNoteGlow({ ...glow, color: "javascript:alert(1)" }, "glow")).toMatch(/colou?r/);
    expect(validatePlan(update({ glow: "big" })).valid).toBe(false);
  });
});

describe("paint keys: store, read, package", () => {
  it("stores on the note's options, reads back equal, and null takes it off", () => {
    const painted = applyPlanToJSON(slate(), update({ fillGradient: gradient, elevation: "e2", shadowColor: "#1e293b", glow }), say).slate;
    const options = painted.nodes[0].options;
    expect(options).toMatchObject({ fillGradient: gradient, elevation: "e2", shadowColor: "#1e293b", glow });
    // backgroundColor stays the plain fallback.
    expect(options.backgroundColor).toBe("#1e3a8a");
    const read = readSlate(painted).nodes[0];
    expect(read).toMatchObject({ fillGradient: gradient, elevation: "e2", shadowColor: "#1e293b", glow });

    const cleared = applyPlanToJSON(painted, update({ fillGradient: null, elevation: null, shadowColor: null, glow: null }), say).slate;
    for (const key of Object.keys(PAINT_KEYS)) expect(key in cleared.nodes[0].options, key).toBe(false);
    expect(readSlate(cleared).nodes[0]).toMatchObject({ fillGradient: null, elevation: null, shadowColor: null, glow: null });
  });

  it("an add_nodes style takes them too", () => {
    const plan = { message: "Done.", operations: [{ kind: "add_nodes", count: 1, ids: ["n1"], text: "Stat", shape: "rectangle", x: 0, y: 0, width: 200, height: 120, style: { fillGradient: radial, elevation: "e4" } }] } as any;
    const checked = validatePlan(plan);
    expect(checked.valid, JSON.stringify((checked as any).errors)).toBe(true);
    const out = applyPlanToJSON(slate(), plan, say).slate;
    const added = out.nodes.find((n: any) => n.options.id === "n1")!;
    expect(added.options).toMatchObject({ fillGradient: radial, elevation: "e4" });
  });

  it("sends exactly one onNodePaintChanged with every paint value as stored", () => {
    const before = slate();
    const operation = update({ fillGradient: gradient, elevation: "e1" }).operations[0];
    const after = applyPlanToJSON(before, update({ fillGradient: gradient, elevation: "e1" }), say).slate;
    const packages = packagesForOperation(operation, before as any, after as any);
    const paint = packages.filter((p: any) => p.type === "onNodePaintChanged");
    expect(paint).toEqual([{ type: "onNodePaintChanged", data: { id: "a", fillGradient: gradient, elevation: "e1", shadowColor: null, glow: null } }]);
    // No paint key: no package.
    expect(paintPackages("a", { text: "x" }, {})).toEqual([]);
    // A text change does not send paint.
    const textOp = update({ text: "Beta" }).operations[0];
    expect(packagesForOperation(textOp, before as any, applyPlanToJSON(before, update({ text: "Beta" }), say).slate as any).some((p: any) => p.type === "onNodePaintChanged")).toBe(false);
  });

  it("survives save and load (v1NodeToV2 then v2NodeToV1)", () => {
    const stored = { id: "a", xPos: 10, yPos: 20, backgroundColor: "#1e3a8a", fillGradient: gradient, elevation: "e3", shadowColor: "#0f172a", glow };
    const back = v2NodeToV1(v1NodeToV2(JSON.parse(JSON.stringify(stored))) as any) as any;
    expect(back).toMatchObject({ fillGradient: gradient, elevation: "e3", shadowColor: "#0f172a", glow });
  });
});

describe("paint keys: described to callers", () => {
  it("describeOperations lists them with descriptions", () => {
    const described = JSON.stringify(describeOperations());
    for (const key of ["fillGradient", "elevation", "shadowColor", "glow"]) expect(described).toContain(key);
    for (const key of Object.keys(PAINT_KEYS)) expect(NODE_KEYS[key].description.length).toBeGreaterThan(20);
  });

  it("the model tool's schema has no combinators in the paint keys", () => {
    const schema = JSON.stringify(slateOperationPlanSchema({}, { modelTool: true }));
    expect(schema).toContain("fillGradient");
    for (const key of Object.keys(PAINT_KEYS)) {
      const spec = NODE_KEYS[key].spec({ shapes: [], fonts: [], animations: [], effects: [] });
      const text = JSON.stringify(spec.type === "custom" ? spec.schema : spec);
      expect(text).not.toMatch(/"(oneOf|anyOf|allOf|uniqueItems)"/);
    }
  });
});

describe("paint helpers", () => {
  it("reads colors and takes a gradient's mean color", () => {
    expect(colorToRgb("#fff")).toEqual([255, 255, 255]);
    expect(colorToRgb("#0ea5e9cc")).toEqual([14, 165, 233]);
    expect(colorToRgb("rgb(10, 20, 30)")).toEqual([10, 20, 30]);
    expect(colorToRgb("hsl(10, 20%, 30%)")).toBeNull();
    expect(meanGradientColor({ stops: [{ offset: 0, color: "#000000" }, { offset: 1, color: "#ffffff" }] })).toBe("#808080");
    expect(meanGradientColor({ stops: [{ offset: 0, color: "hsl(1,2%,3%)" }, { offset: 1, color: "#204060" }] })).toBe("#204060");
    expect(meanGradientColor(null)).toBeNull();
  });

  it("draws a linear angle clockwise from left to right, reaching the corners as CSS does", () => {
    expect(linearGradientLine(0)).toEqual({ x1: 0, y1: 0.5, x2: 1, y2: 0.5 });
    expect(linearGradientLine(90)).toEqual({ x1: 0.5, y1: 0, x2: 0.5, y2: 1 });
    expect(linearGradientLine(180)).toEqual({ x1: 1, y1: 0.5, x2: 0, y2: 0.5 });
    // 45 degrees runs corner to corner.
    expect(linearGradientLine(45)).toEqual({ x1: 0, y1: 0, x2: 1, y2: 1 });
  });
});
