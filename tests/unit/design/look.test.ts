import { describe, expect, it } from "vitest";
import { restyle, wear } from "../../../src/design";
import { applyPlanToJSON } from "../../../src/operations";
import { fixture } from "../../fixtures/design/index.mjs";

const NIGHT = { name: "Night", tokens: { paper: "#101820", ink: "#f8f9fa", accent: "#ffb703", accent2: "#8ecae6", soft: "#1b263b", headFont: "Lora", textFont: "Manrope", corner: 8 } };
const get = (slate: any, id: string) => slate.nodes.find((n: any) => n.options.id === id).options;

describe("wear", () => {
  it("gives the values of the tokens a note names, and only those the look has", () => {
    const { slate } = fixture("carousel");
    expect(wear(slate.nodes.find((n: any) => n.options.id === "b1"), NIGHT)).toEqual({ backgroundColor: "#ffb703", borderColor: "#8ecae6" });
    expect(wear({ options: {} }, NIGHT)).toEqual({});
    expect(wear({ options: {} }, { tokens: { ink: "#000000" } }, { text: "ink", font: "headFont" })).toEqual({ design: { wears: { text: "ink", font: "headFont" } }, foregroundColor: "#000000" });
  });
});

describe("restyle", () => {
  it("puts a look on every page of a set at once, but for what a person changed and what is locked", () => {
    const { slate } = fixture("carousel"), was = structuredClone(slate);
    const { operations, kept } = restyle(slate, "menu", NIGHT);
    expect(slate).toEqual(was);
    expect(kept).toEqual([
      { noteId: "t2", part: "text", why: "changed" },
      { noteId: "b3", part: "fill", why: "locked" },
      { noteId: "b3", part: "border", why: "locked" },
    ]);
    const { slate: after } = applyPlanToJSON(slate, { message: "Night.", operations }, {});
    expect(["p1", "p2", "p3"].map((id) => get(after, id).backgroundColor)).toEqual(["#101820", "#101820", "#101820"]);
    expect(["t1", "t2", "t3"].map((id) => [get(after, id).fontColor, get(after, id).fontFamily])).toEqual([["#f8f9fa", "Lora"], ["#d00000", "Lora"], ["#f8f9fa", "Lora"]]);
    expect([get(after, "b1").backgroundColor, get(after, "b3").backgroundColor]).toEqual(["#ffb703", "#b5179e"]);
    expect(get(after, "menu").look).toEqual({ v: 1, ...NIGHT });
    // Put on again it changes nothing.
    expect(restyle(after, "menu", NIGHT).operations).toEqual([]);
    expect(restyle(slate, "nothing", NIGHT)).toEqual({ operations: [], kept: [] });
  });

  it("takes at most 18 changes, however many notes wear it", () => {
    const { slate } = fixture("carousel");
    const colors = ["paper", "ink", "accent", "accent2", "soft"], base = slate.nodes[0].options.look.tokens;
    for (let i = 0; i < 400; i += 1) {
      const token = colors[i % 5], font = i % 2 ? "headFont" : "textFont";
      slate.nodes.push({ options: { id: `n${i}`, pageId: "p1", backgroundColor: base[token], fontColor: base[token], borderColor: base[token], fontFamily: base[font], styleRefs: { fill: token, text: token, border: token, font } }, relationships: { associations: [] } });
    }
    const { operations } = restyle(slate, "menu", { ...NIGHT, tokens: { ...NIGHT.tokens, textFont: "Roboto" } });
    expect(operations).toHaveLength(18);
    expect(applyPlanToJSON(slate, { message: "Night.", operations }, {}).report.skipped).toEqual([]);
  });
});
