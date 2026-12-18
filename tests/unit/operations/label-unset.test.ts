// A line's label position and size may be unset (the canvas then draws the label at the middle, 13 px). An agent that
// set one on a line that had none, then undid that edit (the app's slates.undo, undo_my_edit), was told the line "had
// no value of its own to put back" and the label stayed moved or resized (2026-12-18): a plan could not take the value
// off again. An undo (ValidateOptions.unset) and a replay of the plan the server carried out may now send null for
// these two keys, and the line goes back to having none of its own. A plan an agent sends still may not (the published
// contract keeps them numbers), and no other key takes null.
import { describe, expect, it } from "vitest";
import { applyPlanToJSON, validatePlan, readSlate, CONNECTOR_UNSET_KEYS } from "../../../src/operations";

function note(id: string, xPos: number, associations: any[] = []) {
  return {
    options: { id, text: id, shape: "rectangle", vectorPath: "rectangle", xPos, yPos: 100, width: 200, height: 100 },
    relationships: { associations },
  };
}
const plan = (...operations: any[]) => ({ message: "Done.", operations });
const lined = () =>
  applyPlanToJSON(
    { options: { name: "Lines" }, nodes: [note("a", 100), note("b", 400)] },
    plan({ kind: "connect_nodes", from: { ids: ["a"] }, to: { ids: ["b"] }, ids: ["a-b"], style: { label: "publishes", labelPosition: 0.2, labelFontSize: 18 } }),
  ).slate;
const association = (slate: any, id: string) =>
  slate.nodes.flatMap((node: any) => node.relationships.associations).find((a: any) => a.id === id);
const unset = plan({ kind: "update_connections", connectionIds: ["a-b"], changes: { labelPosition: null, labelFontSize: null } });

describe("a line's label position and size can be taken off again", () => {
  it("names the two keys", () => {
    expect([...CONNECTOR_UNSET_KEYS]).toEqual(["labelPosition", "labelFontSize"]);
  });

  it("an undo takes them off: the stored line has none and a read says null", () => {
    const result = applyPlanToJSON(lined(), unset, { unset: true });
    const line = association(result.slate, "a-b");
    expect("labelPosition" in line).toBe(false);
    expect("labelFontSize" in line).toBe(false);
    expect(line.label).toBe("publishes");
    const read = readSlate(result.slate).connections.find((c: any) => c.id === "a-b");
    expect(read.labelPosition).toBeNull();
    expect(read.labelFontSize).toBeNull();
    // what open canvases draw: the carried-out plan names the nulls
    expect(result.materializedPlan.operations[0]).toMatchObject({ kind: "update_connections", changes: { labelPosition: null, labelFontSize: null } });
    expect(result.report.connectionsUpdated).toEqual(["a-b"]);
  });

  it("a replay of that carried-out plan takes them off too", () => {
    const done = applyPlanToJSON(lined(), unset, { unset: true });
    const again = applyPlanToJSON(lined(), done.materializedPlan, { replay: true });
    expect("labelFontSize" in association(again.slate, "a-b")).toBe(false);
  });

  it("a plan an agent sends may not: the contract keeps them numbers", () => {
    const check = validatePlan(unset);
    expect(check.valid).toBe(false);
    expect(check.errors.join(" ")).toMatch(/labelPosition must be a number/);
    expect(check.errors.join(" ")).toMatch(/labelFontSize must be a number/);
    expect(() => applyPlanToJSON(lined(), unset)).toThrow(/labelFontSize/);
  });

  it("no other key takes null, even from an undo", () => {
    for (const key of ["lineWidth", "lineOpacity", "lineCurviness", "label", "lineColor"]) {
      const check = validatePlan(plan({ kind: "update_connections", connectionIds: ["a-b"], changes: { [key]: null } }), { unset: true });
      expect(check.valid, key).toBe(false);
    }
  });

  it("a new line's style never takes null", () => {
    const check = validatePlan(plan({ kind: "connect_nodes", from: { ids: ["a"] }, to: { ids: ["b"] }, style: { labelFontSize: null } }), { unset: true });
    expect(check.valid).toBe(false);
  });
});
