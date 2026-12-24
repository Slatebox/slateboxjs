import { describe, expect, it } from "vitest";
import { applyPlanToJSON, DEFAULT_FONTS, describeOperations, validatePlan } from "../../../src/operations";

const plan: any = { message: "Set.", operations: [{ kind: "add_nodes", count: 1, ids: ["a"], shape: "rectangle", text: "A", style: { fontFamily: "bebas neue" } }] };

describe("more fonts on one instance (DEFAULT_FONTS)", () => {
  it("a font is refused until the instance offers it; then plans take it, by any case, and descriptions name it once", () => {
    expect(validatePlan(plan).valid).toBe(false);
    DEFAULT_FONTS.push("Bebas Neue");
    expect(applyPlanToJSON({ options: {}, nodes: [] }, plan).slate.nodes[0].options.fontFamily).toBe("Bebas Neue");
    expect(describeOperations().fonts.filter((name: string) => name === "Bebas Neue")).toEqual(["Bebas Neue"]);
  });
});
