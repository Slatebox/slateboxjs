// E1: the cite key (the facts a note shows and their sources, stored as options.cite) and the backdrop role
// (an infographic's page, an ordinary unlocked note at the back). App: docs/infographics-contract.md E1.
import { describe, expect, it } from "vitest";
import { applyPlanToJSON, NODE_KEYS, NOTE_ROLES, readSlate, validatePlan } from "../../src/operations";
import { artworkPackages } from "../../src/operations/keys/artwork";
import { checkCite, isNoteCite } from "../../src/operations/keys/cite";
import { applyNoteRoleOptions } from "../../src/core/noteExtras";

const plan = (...operations: any[]) => ({ message: "Done.", operations });
const note = (id: string, extra: Record<string, any> = {}) => ({
  options: { id, text: "62%", shape: "rectangle", vectorPath: "rectangle", xPos: 0, yPos: 0, width: 300, height: 150, ...extra },
  relationships: { associations: [] as any[] },
});
const slate = () => ({ _id: "s", shareId: "s", options: { name: "Facts" }, nodes: [note("a"), note("b")] });
const optionsOf = (result: any, id: string) => result.slate.nodes.find((n: any) => n.options.id === id).options;
const CITE = { facts: [{ id: "f-hybrid", text: "Share of knowledge workers who work hybrid", display: "62%", value: 62, status: "sourced", source: { kind: "url", ref: "https://example.org/report", title: "The report" } }] };

describe("cite key", () => {
  it("stores a copy as options.cite, reads it back, and null takes it off", () => {
    const given = structuredClone(CITE);
    const result = applyPlanToJSON(slate(), plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { cite: given } }));
    expect(optionsOf(result, "a").cite).toEqual(CITE);
    given.facts[0].display = "70%";
    expect(optionsOf(result, "a").cite.facts[0].display).toBe("62%");
    expect(readSlate(result.slate, { ids: ["a"] }).nodes[0]).toMatchObject({ cite: CITE });
    const cleared = applyPlanToJSON(result.slate, plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { cite: null } }));
    expect(optionsOf(cleared, "a").cite).toBeUndefined();
    expect(NODE_KEYS.cite.description).toMatch(/facts/);
  });

  it("add_nodes takes it in style", () => {
    const added = applyPlanToJSON(slate(), plan({ kind: "add_nodes", count: 1, ids: ["c"], shape: "rectangle", text: "62%", style: { cite: CITE, role: "stat", part: { section: "model", slot: "value" } } }));
    expect(optionsOf(added, "c")).toMatchObject({ cite: CITE, sbRole: "stat", sbPart: { section: "model", slot: "value" } });
  });

  it("refuses what is not a cite", () => {
    const bad = [
      { facts: [] },
      { facts: [{ id: "f", display: "1", status: "maybe" }] },
      { facts: [{ id: "f g", display: "1", status: "sourced" }] },
      { facts: [{ id: "f", display: "", status: "sourced" }] },
      { facts: [{ id: "f", display: "1", status: "sourced", extra: 1 }] },
      { facts: [{ id: "f", display: "1", status: "sourced", source: { kind: "ftp" } }] },
      { facts: Array.from({ length: 13 }, (_, i) => ({ id: `f${i}`, display: "1", status: "sourced" })) },
      { facts: [{ id: "f", display: "1", status: "sourced" }], more: true },
      "62%",
    ];
    for (const cite of bad) {
      expect(checkCite(cite, "cite"), JSON.stringify(cite)).not.toBeNull();
      expect(validatePlan(plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { cite } }), { userMessage: "x" }).valid, JSON.stringify(cite)).toBe(false);
    }
    expect(isNoteCite(CITE)).toBe(true);
    expect(checkCite(null, "cite")).toBeNull();
  });

  it("goes out as onNodeOptionsChanged, which a room's note takes only when it checks", () => {
    expect(artworkPackages("a", { cite: CITE }, { cite: CITE })).toEqual([{ type: "onNodeOptionsChanged", data: { id: "a", options: { cite: CITE } } }]);
    expect(artworkPackages("a", { cite: null }, {})).toEqual([{ type: "onNodeOptionsChanged", data: { id: "a", options: { cite: null } } }]);
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const node: any = { options: {}, svgGroup: { node: group } };
    applyNoteRoleOptions(node, { cite: CITE });
    expect(node.options.cite).toEqual(CITE);
    applyNoteRoleOptions(node, { cite: { facts: "no" } });
    expect(node.options.cite).toEqual(CITE);
    applyNoteRoleOptions(node, { cite: null });
    expect(node.options.cite).toBeUndefined();
  });
});

describe("backdrop role", () => {
  it("is a role a note may take, stored and read like the others", () => {
    expect(NOTE_ROLES).toContain("backdrop");
    const result = applyPlanToJSON(slate(), plan({ kind: "update_nodes", target: { ids: ["a"] }, changes: { role: "backdrop", part: { section: "page", slot: "backdrop", index: 0 } } }));
    expect(optionsOf(result, "a")).toMatchObject({ sbRole: "backdrop", sbPart: { section: "page", slot: "backdrop", index: 0 } });
    expect(optionsOf(result, "a").isLocked).toBeFalsy();
    expect(readSlate(result.slate, { ids: ["a"] }).nodes[0]).toMatchObject({ role: "backdrop" });
  });
});

describe("an infographic's page", () => {
  it("is known by its role or its part, and nothing else is", async () => {
    const { isPageBackdrop } = await import("../../src/core/Slate");
    expect(isPageBackdrop({ options: { sbRole: "backdrop" } })).toBe(true);
    expect(isPageBackdrop({ options: { sbRole: "background", sbPart: { section: "page", slot: "backdrop", index: 0 } } })).toBe(true);
    expect(isPageBackdrop({ options: { sbRole: "background", sbPart: { section: "page", slot: "glow", index: 1 } } })).toBe(true);
    expect(isPageBackdrop({ options: { sbRole: "card", sbPart: { section: "steps", slot: "card" } } })).toBe(false);
    expect(isPageBackdrop({ options: { sbRole: "background" } })).toBe(false);
    expect(isPageBackdrop(null)).toBe(false);
  });
});
