// A line's label size is a connector key like its place along the line: a plan can set it
// (labelFontSize, 8 to 72 px; the canvas's 13 px when unset), the slate stores it on the line, a save
// keeps it, a read returns it, and every picture of the line draws it at that size: the canvas
// (vendor svg.connectable) and slateboxjs/lines (the presenter, published presentations, the
// server's exports) read it with one rule. The generated architecture slates set it so their labels
// read beside 20 px notes (PROD /canvas/4a3f28d306 drew them at 13 px).
import { describe, expect, it } from "vitest";
import {
  applyPlanToJSON,
  validatePlan,
  readSlate,
  CONNECTOR_KEYS,
  CONNECTOR_STYLE_KEYS,
} from "../../../src/operations";
import { v1AssociationToV2, v2AssociationToV1 } from "../../../src/core/compat";
import { labelFontSizeOf as linesRule, slateLineLayout } from "../../../src/core/slateLines";
// @ts-ignore: plain JS vendor module
import { labelFontSizeOf as canvasRule } from "../../../src/vendor/svg-connectable/svg.connectable.js";

function note(id: string, xPos: number, associations: any[] = []) {
  return {
    options: { id, text: id, shape: "rectangle", vectorPath: "rectangle", xPos, yPos: 100, width: 200, height: 100 },
    relationships: { associations },
  };
}
const slate = () => ({ options: { name: "Lines" }, nodes: [note("a", 100), note("b", 400)] });
const plan = (...operations: any[]) => ({ message: "Done.", operations });
const association = (result: any, id: string) =>
  result.slate.nodes.flatMap((node: any) => node.relationships.associations).find((a: any) => a.id === id);

describe("labelFontSize is a connector key", () => {
  it("is offered for new connectors and changes, between 8 and 72", () => {
    expect(CONNECTOR_KEYS.labelFontSize.spec).toEqual({ type: "number", min: 8, max: 72 });
    expect(CONNECTOR_STYLE_KEYS).toContain("labelFontSize");
  });

  it("sizes a new line's label and stores it on the line", () => {
    const result = applyPlanToJSON(
      slate(),
      plan({ kind: "connect_nodes", from: { ids: ["a"] }, to: { ids: ["b"] }, ids: ["a-b"], style: { label: "publishes", labelFontSize: 16 } }),
    );
    expect(association(result, "a-b")).toMatchObject({ label: "publishes", labelFontSize: 16 });
  });

  it("resizes an existing label", () => {
    const first = applyPlanToJSON(slate(), plan({ kind: "connect_nodes", from: { ids: ["a"] }, to: { ids: ["b"] }, ids: ["a-b"], style: { label: "x" } }));
    const result = applyPlanToJSON(first.slate, plan({ kind: "update_connections", connectionIds: ["a-b"], changes: { labelFontSize: 18 } }));
    expect(association(result, "a-b").labelFontSize).toBe(18);
  });

  it("refuses a size out of range or not a number", () => {
    for (const value of [0, 7, 73, -1, "big"]) {
      const check = validatePlan(plan({ kind: "connect_nodes", from: { ids: ["a"] }, to: { ids: ["b"] }, style: { labelFontSize: value } }));
      expect(check.valid, String(value)).toBe(false);
      expect(check.errors.join(" ")).toMatch(/labelFontSize/);
    }
  });

  it("is returned by a read, null when a line never set it", () => {
    const made = applyPlanToJSON(
      slate(),
      plan(
        { kind: "connect_nodes", from: { ids: ["a"] }, to: { ids: ["b"] }, ids: ["a-b"], style: { labelFontSize: 16 } },
        { kind: "connect_nodes", from: { ids: ["b"] }, to: { ids: ["a"] }, ids: ["b-a"] },
      ),
    );
    const byId = Object.fromEntries(readSlate(made.slate).connections.map((c: any) => [c.id, c]));
    expect(byId["a-b"].labelFontSize).toBe(16);
    expect(byId["b-a"].labelFontSize).toBeNull();
  });

  it("survives a save and a load (v2 to v1 and back), and a line without one stays without one", () => {
    const sized = v1AssociationToV2({ parentId: "a", childId: "b", label: "x", labelFontSize: 16 });
    expect(sized.labelFontSize).toBe(16);
    expect(v2AssociationToV1(sized).labelFontSize).toBe(16);
    const plain = v1AssociationToV2({ parentId: "a", childId: "b", label: "x" });
    expect("labelFontSize" in plain).toBe(false);
    expect("labelFontSize" in v2AssociationToV1(plain)).toBe(false);
  });
});

describe("one size rule for the canvas and slateboxjs/lines", () => {
  it("reads a line's labelFontSize the same way on both: 13 when unset, kept within 8 to 72", () => {
    const cases: Array<[unknown, number]> = [
      [undefined, 13], [null, 13], ["16", 13], [Number.NaN, 13], [Infinity, 13],
      [16, 16], [13, 13], [20.5, 20.5], [8, 8], [72, 72], [2, 8], [500, 72],
    ];
    for (const [value, size] of cases) {
      expect([value, linesRule(value)]).toEqual([value, size]);
      expect([value, canvasRule(value)]).toEqual([value, size]);
    }
  });

  it("slateLineLayout gives each line its label size (13 by default)", () => {
    const lines = [
      { id: "a->b", parentId: "a", childId: "b", lineType: "straight", label: "big", labelFontSize: 18 },
      { id: "a->c", parentId: "a", childId: "c", lineType: "straight", label: "plain" },
    ];
    const s = { nodes: [note("a", 0, lines), note("b", 600), { ...note("c", 300), options: { ...note("c", 300).options, yPos: 500 } }] };
    const byId = Object.fromEntries(slateLineLayout(s).lines.map((l) => [l.id, l]));
    expect(byId["a->b"].labelSize).toBe(18);
    expect(byId["a->c"].labelSize).toBe(13);
  });
});
