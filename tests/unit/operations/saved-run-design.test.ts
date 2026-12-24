/**
 * A run the server has saved, drawn by a page that is older than the server: what the page does not know is left out of
 * it and the rest is drawn. A new plan is still refused for the same things.
 */
import { describe, expect, it } from "vitest";
import { applyPlanToJSON, OperationPlanError, validatePlan } from "../../../src/operations";

const note = (id: string) => ({ options: { id, text: id, x: 0, y: 0, width: 100, height: 60, shape: "rectangle", backgroundColor: "#ffffff" }, relationships: { associations: [] } });
const slate = () => ({ options: { id: "s", name: "S" }, nodes: [note("a"), note("b")] });
/** Everything a later version might add, each beside something this one knows. */
const run: any = {
  message: "Done.",
  madeBy: "a later version",
  operations: [
    { kind: "add_pages", ids: ["p1"] },
    { kind: "add_nodes", count: 1, ids: ["c"], shape: "rectangle", text: "C", x: 300, y: 0, pageId: "p1", placement: { arrangement: "row", gap: 48, page: 2 }, style: { backgroundColor: "#ff0000", bevel: 3, design: { part: "Photo", bevel: 2 } } },
    { kind: "update_nodes", target: { ids: ["a"] }, changes: { text: "A2", design: { part: "Headline", taper: 4 }, weave: true } },
    { kind: "update_nodes", target: { ids: ["b"] }, changes: { weave: true } },
    { kind: "connect_nodes", from: { ids: ["a"] }, to: { ids: ["b"] }, ids: ["a->b"], style: { lineColor: "#00ff00", pulse: 1 } },
    { kind: "update_connections", connectionIds: ["a->b"], changes: { lineWidth: 5, pulse: 1 } },
    { kind: "update_slate", changes: { pages: [{ id: "p1" }], name: "Later" } },
    { kind: "update_slate", changes: { pages: [] } },
  ],
};
const known = {
  message: "Done.",
  operations: [
    { ...run.operations[1], pageId: undefined, placement: { arrangement: "row", gap: 48 }, style: { backgroundColor: "#ff0000", design: { part: "Photo" } } },
    { kind: "update_nodes", target: { ids: ["a"] }, changes: { text: "A2", design: { part: "Headline" } } },
    { kind: "connect_nodes", from: { ids: ["a"] }, to: { ids: ["b"] }, ids: ["a->b"], style: { lineColor: "#00ff00" } },
    { kind: "update_connections", connectionIds: ["a->b"], changes: { lineWidth: 5 } },
    { kind: "update_slate", changes: { name: "Later" } },
  ],
};
delete known.operations[0].pageId;

describe("a saved run from a newer version", () => {
  it("is drawn without what this version does not know, and is not changed itself", () => {
    const was = structuredClone(run), drawn = applyPlanToJSON(slate(), run, { replay: true });
    expect(drawn.slate).toEqual(applyPlanToJSON(slate(), known as any, { replay: true }).slate);
    expect(drawn.slate.nodes.map((n) => [n.options.id, n.options.text, n.options.partName])).toEqual([["a", "A2", "Headline"], ["b", "b", undefined], ["c", "C", "Photo"]]);
    expect(drawn.slate.options.name).toBe("Later");
    expect(JSON.stringify(drawn.slate)).not.toMatch(/bevel|taper|weave|pulse|pages|pageId/);
    expect(run).toEqual(was);
  });

  it("goes to the canvas one operation at a time without a refusal", () => {
    // As core/SlateOperations does: each carried-out operation is applied again on its own.
    let now: any = slate();
    for (const operation of applyPlanToJSON(now, run, { replay: true }).materializedPlan.operations) now = applyPlanToJSON(now, { message: "x", operations: [operation] }, { replay: true }).slate;
    expect(now).toEqual(applyPlanToJSON(slate(), known as any, { replay: true }).slate);
  });

  it("a new plan is refused for each of them", () => {
    expect(() => applyPlanToJSON(slate(), run)).toThrow(OperationPlanError);
    const { errors } = validatePlan(run);
    for (const word of ["unsupported kind", "pageId", "bevel", "weave", "pulse", "pages", "madeBy", "page.", "taper"]) expect(errors.join(" "), word).toContain(word);
  });

  it("a value that is wrong is still refused: only what is not known is forgiven", () => {
    for (const changes of [{ backgroundColor: 7 }, { design: { fit: "wall" } }, { width: 1 }]) {
      expect(() => applyPlanToJSON(slate(), { message: "x", operations: [{ kind: "update_nodes", target: { ids: ["a"] }, changes }] } as any, { replay: true })).toThrow(OperationPlanError);
    }
  });
});
