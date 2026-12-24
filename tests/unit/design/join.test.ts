// Pages, crops and words together, where a plan is carried out and where a layout is worked out: plans at random carried
// out twice, values no field can hold, and pictures and boxes of any size.
import { describe, expect, it } from "vitest";
import { applyPlanToJSON } from "../../../src/operations";
import { framesBehind } from "../../../src/core/frameLayer";
import { checkPage } from "../../../src/design/check";
import { coverCrop, cropIn, cropOf, flip, moveBy, turnTo, viewOf, zoomBy } from "../../../src/design/crop";
import { fieldTakes } from "../../../src/design/fields";
import { layWords } from "../../../src/design/fit";
import { wordsChange } from "../../../src/design/textSet";
import { freshTextSet, wordsKey } from "../../../src/design/wordsKey";
import { restyle, wear } from "../../../src/design/look";
import * as along from "../../../src/design/along";
import { designFixtures, fixture, measure } from "../../fixtures/design/index.mjs";

const dice = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const ids = (slate: any) => slate.nodes.map((node: any) => node.options.id);

describe("a plan on a slate with pages", () => {
  it("carried out again from its own account of itself gives the same slate, whatever it did", () => {
    let ran = 0;
    for (let seed = 1; seed <= 250; seed += 1) {
      const roll = dice(seed), pick = <T>(list: T[]) => list[Math.floor(roll() * list.length)], start = pick(designFixtures()).slate;
      const some = () => { const all = ids(start), n = 1 + Math.floor(roll() * 3); return { ids: [...new Set(Array.from({ length: n }, () => pick(all)))] }; };
      const at = () => Math.round((roll() - 0.5) * 3000);
      const makers = [
        () => ({ kind: "update_nodes", target: some(), changes: { x: at() } }),
        () => ({ kind: "update_nodes", target: some(), changes: { x: at(), y: at(), order: pick(["front", "back"]) } }),
        () => ({ kind: "update_nodes", target: some(), changes: { width: 50 + Math.round(roll() * 900) } }),
        () => ({ kind: "update_nodes", target: some(), changes: { design: { page: pick(ids(start)) } } }),
        () => ({ kind: "update_nodes", target: some(), changes: { page: { unit: "px", w: 200 + Math.round(roll() * 800), h: 300 } } }),
        () => ({ kind: "update_nodes", target: some(), changes: { page: null } }),
        () => ({ kind: "update_nodes", target: some(), changes: { locked: roll() < 0.5 } }),
        () => ({ kind: "duplicate_nodes", target: some() }),
        () => ({ kind: "delete_nodes", target: { ids: [pick(ids(start))] } }),
        () => ({ kind: "arrange_nodes", target: { ids: ids(start) }, layout: pick(["row", "grid", "tidy", "align-left", "distribute-horizontal"]) }),
      ];
      const plan: any = { message: "Done.", operations: Array.from({ length: 1 + Math.floor(roll() * 4) }, () => pick(makers)()) };
      let done: any;
      let n = 0;
      try {
        done = applyPlanToJSON(structuredClone(start), plan, { userMessage: "delete it", idFactory: () => `made-${seed}-${(n += 1)}` } as any);
      } catch {
        continue; // (a note the plan itself had deleted, or a page too small for its margin: refused whole)
      }
      ran += 1;
      const again: any = applyPlanToJSON(structuredClone(start), done.materializedPlan, { replay: true, userMessage: "delete it" } as any);
      expect(again.slate.nodes, `seed ${seed}: ${JSON.stringify(plan.operations)}`).toEqual(done.slate.nodes);
      for (const { options } of done.slate.nodes) for (const key of ["xPos", "yPos", "width", "height"]) if (options[key] !== undefined) expect(Number.isFinite(options[key]), `${seed} ${options.id}.${key}`).toBe(true);
      expect(new Set(ids(done.slate)).size).toBe(done.slate.nodes.length);
    }
    expect(ran).toBeGreaterThan(150);
  });

  it("a copied page's groups are its own, one for each it had", () => {
    const { slate } = fixture("later"), n = [0];
    const done: any = applyPlanToJSON(slate, { message: "Done.", operations: [{ kind: "duplicate_nodes", target: { ids: ["p"] } }] } as any, { idFactory: () => `c${(n[0] += 1)}` } as any);
    const groups = done.slate.nodes.filter(({ options }: any) => /^c\d/.test(options.id) && options.groupId).map(({ options }: any) => options.groupId);
    expect(groups.length).toBe(2);
    expect(groups[0]).toBe(groups[1]);
    expect(groups[0]).not.toBe("g1");
    expect(done.slate.nodes.filter(({ options }: any) => options.groupId === "g1").length).toBe(2);
  });
});

describe("values no field can hold", () => {
  it("a page whose record cannot be read is no page", () => {
    for (const page of [true, 7, "page", [], {}, { v: 1, unit: "<b>", w: 3, h: 4 }, { v: 1, unit: "constructor", w: 300, h: 400 }, { v: 1, unit: "px", w: -3, h: 4 }, { v: 2, unit: "px", w: 300, h: 400 }]) expect(along.pageIn({ page }), JSON.stringify(page)).toBeUndefined();
    const page = { v: 1, unit: "px", w: 300, h: 400, grain: 3 };
    expect(along.pageIn({ page })).toBe(page);
    const odd = { options: { id: "p", x: 0, y: 0, width: 300, height: 400, page: { v: 1, unit: "<b>" } } }, on = { options: { id: "n", x: 0, y: 0, width: 10, height: 10, pageId: "p" } };
    expect(along.withParts([odd], [odd, on])).toEqual([odd]);
    expect(along.beside([odd.options], [odd])).toBeUndefined();
  });

  it("stored lines are drawn only while they are the note's own words", () => {
    const note: any = { text: "Grand opening\non Friday", width: 200, height: 100, pageId: "p", fontSize: 20 };
    const { textSet } = wordsChange(note, measure)!;
    expect(freshTextSet({ ...note, textSet })).toEqual(textSet);
    expect(freshTextSet({ ...note, textSet: { k: wordsKey(note), size: 20, lines: ["Closed", "for good"] } })).toBeUndefined();
  });

  it("two pages that say they are on each other keep their order", () => {
    const box = (id: string, x: number, pageId?: string) => ({ id, x, y: 0, width: 100, height: 100, pageId });
    // (what Slate.boxOf hands over: a page is on no page)
    const notes = [box("p", 0), box("q", 200), box("n", 10, "p")];
    expect(framesBehind(notes)).toBe(notes);
  });
});

describe("a crop in any frame", () => {
  it("is always one a note can store, inside its picture, however it was moved, zoomed, turned and flipped", () => {
    const roll = dice(7), size = () => ({ width: Math.max(1, Math.round(10 ** (roll() * 4.6))), height: Math.max(1, Math.round(10 ** (roll() * 4.6))) }), frame = () => ({ width: 2 + roll() * 4998, height: 2 + roll() * 4998 });
    for (let i = 0; i < 3000; i += 1) {
      const picture = size(), box = frame();
      let view = viewOf(coverCrop(picture, box), picture, box);
      for (let step = 0; step < 4; step += 1) {
        view = [() => moveBy(view, picture, box, { x: (roll() - 0.5) * 9000, y: (roll() - 0.5) * 9000 }), () => zoomBy(view, picture, box, 0.05 + roll() * 30, { x: roll() * 100, y: roll() * 100 }), () => turnTo(view, picture, box, roll() * 720 - 360), () => flip(view, roll() < 0.5)][Math.floor(roll() * 4)]();
        const crop = cropOf(view, picture, box);
        expect(fieldTakes("imageCrop", crop), `${JSON.stringify([picture, box, crop])}`).toBe(true);
        expect(fieldTakes("imageCrop", cropIn(crop, picture, frame())), JSON.stringify([picture, crop])).toBe(true);
      }
    }
  });
});

describe("words in any box", () => {
  it("every way of fitting gives all the words, at a size that is one, for any box and any text", () => {
    const roll = dice(3), texts = ["", " ", "\n", "a", "\n\nx\n", "word ".repeat(400), "x".repeat(3000), "https://example.com/a/very/long/path?with=queries&and=more#end", "Zażółć gęślą jaźń", "日本語の長い文章はどこでも折り返せます".repeat(4), "👩‍👩‍👧‍👦👍🏽 ok", "a\tb\u00a0c"];
    for (const text of texts) for (const textFit of ["grow", "shrink", "fill", "fixed"]) for (let i = 0; i < 6; i += 1) {
      const options = { text, textFit, width: 2 + roll() * 900, height: 2 + roll() * 900, fontSize: 1 + roll() * 200, pageId: "p", textInset: { left: roll(), right: roll(), top: roll(), bottom: roll() } };
      const smallest = roll() < 0.5 ? 28 : 0, { size, lines } = layWords(options, measure, smallest), about = JSON.stringify([text.slice(0, 20), textFit, size]);
      expect(Number.isFinite(size) && size > 0, about).toBe(true);
      expect(lines.join("").replace(/\s/g, ""), about).toBe(text.replace(/\s/g, ""));
      const change = wordsChange(options, measure, smallest);
      // (more lines than a note may store are worked out each time instead)
      if (text.trim() && lines.length <= 2000) expect(freshTextSet({ ...options, textSet: change!.textSet, ...(change!.height && { height: change!.height }) }), about).toBeDefined();
    }
  });
});

it("words stored at the smallest size that still do not fit are said not to fit, not to fit at that size", () => {
  const { slate } = fixture("long-words"), note = slate.nodes.find(({ options }: any) => options.id === "shrink")!.options;
  const { textSet } = wordsChange(note, measure, 28)!;
  expect(textSet!.size).toBe(28);
  note.textSet = textSet;
  const issue = checkPage(slate, "p", { measure }).issues.find(({ noteIds }) => noteIds[0] === "shrink")!;
  expect(issue).toMatchObject({ code: "words_too_long", level: "stop" });
  expect(issue.message).toMatch(/does not fit its box/);
});

describe("tokens a later version wears somewhere new", () => {
  it("stay on the note, and a look put on the set changes only what this version knows", () => {
    const wears = { fill: "paper", glow: "accent", constructor: "ink" } as any, tokens = { paper: "#112233", ink: "#445566", accent: "#778899" };
    const slate = { nodes: [{ options: { id: "S", set: { v: 1, purpose: "social" } } }, { options: { id: "p", pageSet: "S", page: { v: 1, unit: "px", w: 300, h: 400 } } }, { options: { id: "a", pageId: "p", styleRefs: wears } }] };
    const { operations, kept } = restyle(slate, "S", { name: "New", tokens } as any);
    expect(operations.slice(1)).toEqual([{ kind: "update_nodes", target: { ids: ["a"] }, changes: { backgroundColor: "#112233" } }]);
    expect(kept).toEqual([]);
    expect(wear(slate.nodes[2], { tokens } as any)).toEqual({ backgroundColor: "#112233" });
  });
});
