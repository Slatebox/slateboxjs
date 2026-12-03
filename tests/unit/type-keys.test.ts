// E3 typography keys (docs/infographics-engine-contract.md section 3): fontWeight 100-900,
// fontStyle, letterSpacing, lineHeight, textTransform and numeric go through the one operations
// path (validatePlan -> applyPlanToJSON -> packages -> Invoker) and read back as set.
import { describe, expect, it, vi } from "vitest";
import {
  applyPlanToJSON, describeOperations, NODE_KEYS, readSlate, SLATE_OPERATION_TOOL, slateOperationPlanSchema, validatePlan,
} from "../../src/operations";
import { applySlateOperations } from "../../src/core/SlateOperations";
import { readFontWeight, typePackages, TYPE_KEYS } from "../../src/operations/keys/type";
import { canvasFont, displayText, lineHeightOf, svgFontWeight } from "../../src/core/Typography";
import { applyTypePackage } from "../../src/core/typePackage";
import { v1NodeToV2, v2NodeToV1 } from "../../src/core/compat";

const plan = (...operations: any[]) => ({ message: "Done.", operations });
const note = (id: string, extra: Record<string, any> = {}) => ({
  options: { id, text: "Revenue grew", shape: "rectangle", vectorPath: "rectangle", xPos: 0, yPos: 0, width: 300, height: 80, ...extra },
  relationships: { associations: [] as any[] },
});
const slate = () => ({ _id: "s", shareId: "s", options: { name: "Type" }, nodes: [note("a"), note("b", { fontWeight: "bold" })] });
const optionsOf = (result: any, id: string) => result.slate.nodes.find((n: any) => n.options.id === id).options;
const TYPE = { fontWeight: 800, fontStyle: "italic", letterSpacing: 0.12, lineHeight: 1.1, textTransform: "uppercase", numeric: "tabular" };

describe("type keys: accept, store, read", () => {
  it("are note keys, described for chat and exec, with combinator-free schemas", () => {
    for (const key of Object.keys(TYPE)) expect(NODE_KEYS[key], key).toBeDefined();
    const described = describeOperations() as any;
    for (const key of Object.keys(TYPE)) expect(described.noteKeys[key].description, key).toBeTruthy();
    expect(described.noteKeys.fontWeight.enum).toEqual([100, 200, 300, 400, 500, 600, 700, 800, 900]);
    const tool = JSON.stringify(SLATE_OPERATION_TOOL.parameters);
    for (const word of ["oneOf", "anyOf", "uniqueItems"]) expect(tool).not.toContain(word);
    const changes = slateOperationPlanSchema({}, { modelTool: true }).properties.operations.items.properties.changes.properties;
    for (const key of Object.keys(TYPE)) expect(changes[key], key).toBeDefined();
  });

  it("update_nodes stores every value where the loader reads it", () => {
    const result = applyPlanToJSON(slate(), plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: TYPE }));
    expect(optionsOf(result, "a")).toMatchObject(TYPE);
    // The stored text never changes: the transform is drawn, not written.
    expect(optionsOf(result, "a").text).toBe("Revenue grew");
    expect(readSlate(result.slate, { ids: ["a"] }).nodes[0]).toMatchObject({ ...TYPE, text: "Revenue grew" });
  });

  it("add_nodes takes them in style", () => {
    const result = applyPlanToJSON(slate(), plan({ kind: "add_nodes", count: 1, ids: ["c"], shape: "rectangle", text: "42%", style: { fontWeight: 900, numeric: "tabular" } }));
    expect(optionsOf(result, "c")).toMatchObject({ fontWeight: 900, numeric: "tabular" });
  });

  it("reads defaults for a note with none, and legacy bold as 700", () => {
    const read = readSlate(slate(), {}).nodes;
    expect(read[0]).toMatchObject({ fontWeight: 400, fontStyle: "normal", letterSpacing: 0, lineHeight: 1.3, textTransform: "none", numeric: "proportional" });
    expect(read[1].fontWeight).toBe(700);
    expect(readFontWeight("normal")).toBe(400);
    expect(readFontWeight("600")).toBe(600);
    expect(readFontWeight(650)).toBe(400);
  });

  it("refuses values out of range or of the wrong kind", () => {
    const bad: Array<[string, unknown]> = [
      ["fontWeight", 450], ["fontWeight", "bold"], ["fontWeight", 1000], ["fontStyle", "oblique"],
      ["letterSpacing", 2], ["letterSpacing", -0.5], ["lineHeight", 0.5], ["lineHeight", 4],
      ["textTransform", "smallcaps"], ["numeric", "oldstyle"],
    ];
    for (const [key, value] of bad) {
      const checked = validatePlan(plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { [key]: value } }), { userMessage: "x" });
      expect(checked.valid, `${key}=${value}`).toBe(false);
      expect(checked.errors.join(" ")).toContain(key);
    }
  });

  it("survives the v1 JSON round trip (save and load)", () => {
    const stored = { ...note("a").options, ...TYPE };
    const back = v2NodeToV1(v1NodeToV2(JSON.parse(JSON.stringify(stored))));
    expect(back).toMatchObject(TYPE);
  });
});

describe("type keys: live package", () => {
  it("sends one onNodeTypeChanged with the stored values, only when a type key changed", () => {
    expect(typePackages("a", { text: "x" }, {})).toEqual([]);
    expect(typePackages("a", { fontWeight: 700 }, { fontWeight: 700 })).toEqual([
      { type: "onNodeTypeChanged", data: { id: "a", fontWeight: 700, fontStyle: null, letterSpacing: null, lineHeight: null, textTransform: null, numeric: null } },
    ]);
  });

  it("goes out through applySlateOperations to the room and the canvas", () => {
    const nodes = [note("a")].map((n) => ({ id: n.options.id, ...n }));
    const live = {
      options: { name: "T", containerStyle: {} },
      nodes: { allNodes: nodes, one: (id: string) => nodes.find((n) => n.options.id === id) },
      collab: { invoke: vi.fn(), send: vi.fn() },
    };
    applySlateOperations(live, plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { letterSpacing: 0.1, textTransform: "uppercase" } }), { userMessage: "x" });
    const packages = live.collab.send.mock.calls.flatMap(([value]: any[]) => value);
    expect(packages).toContainEqual({
      type: "onNodeTypeChanged",
      data: { id: "a", fontWeight: null, fontStyle: null, letterSpacing: 0.1, lineHeight: null, textTransform: "uppercase", numeric: null },
    });
  });

  it("applyTypePackage stores valid values, takes null off, skips bad ones, and redraws", () => {
    const node: any = { options: { fontWeight: "bold", lineHeight: 1.5 }, applyTextStyle: vi.fn() };
    const slateLike: any = { nodes: { one: (id: string) => (id === "a" ? node : undefined) } };
    applyTypePackage(slateLike, { type: "onNodeTypeChanged", data: { id: "a", fontWeight: 600, lineHeight: null, letterSpacing: 9, textTransform: "uppercase" } } as any);
    expect(node.options).toEqual({ fontWeight: 600, textTransform: "uppercase" });
    expect(node.applyTextStyle).toHaveBeenCalledOnce();
  });
});

describe("type rendering helpers", () => {
  it("writes weights as numbers, keeps legacy bold, and leaves regular off", () => {
    expect(svgFontWeight(800)).toBe("800");
    expect(svgFontWeight("bold")).toBe("bold");
    expect(svgFontWeight(400)).toBeNull();
    expect(svgFontWeight("normal")).toBeNull();
    expect(svgFontWeight(undefined)).toBeNull();
  });

  it("transforms the drawn characters as CSS does", () => {
    expect(displayText("market share", "uppercase")).toBe("MARKET SHARE");
    expect(displayText("Market SHARE", "lowercase")).toBe("market share");
    expect(displayText("market share (by region) and well-being", "capitalize")).toBe("Market Share (By Region) And Well-Being");
    expect(displayText("as written", "none")).toBe("as written");
    expect(displayText("as written", undefined)).toBe("as written");
  });

  it("measures with weight and style, and spaces lines by the stored line height", () => {
    expect(canvasFont({ fontWeight: 800, fontStyle: "italic" }, 24, "Inter")).toBe("italic 800 24px Inter");
    expect(canvasFont({}, 14, "sans-serif")).toBe("14px sans-serif");
    expect(lineHeightOf({ lineHeight: 1.1 })).toBe(1.1);
    expect(lineHeightOf({ lineHeight: 9 })).toBe(1.3);
    expect(lineHeightOf({})).toBe(1.3);
  });

  it("every type key has a read, a store and a description", () => {
    for (const [key, entry] of Object.entries(TYPE_KEYS)) {
      expect(typeof entry.read, key).toBe("function");
      expect(typeof entry.store, key).toBe("function");
      expect(entry.description.length, key).toBeGreaterThan(5);
    }
  });
});
