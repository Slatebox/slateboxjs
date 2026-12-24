// The rules of a page (src/design/{along,pages,clip,guides,label}.ts and the order rule in core/frameLayer.ts), and the same rules
// where a plan is carried out (operations/apply-json.ts).
import { describe, expect, it } from "vitest";
import { applyPlanToJSON } from "../../../src/operations";
import { framesBehind } from "../../../src/core/frameLayer";
import { packagesForOperation } from "../../../src/core/SlateOperations";
import { cutPath, drawnIn, isCut, meets } from "../../../src/design/clip";
import { distance, equalGaps, pageLines } from "../../../src/design/guides";
import * as along from "../../../src/design/along";
import { homesOf, pageUnder } from "../../../src/design/pages";
import { useRules } from "../../../src/design/rules";
import { fixture } from "../../fixtures/design/index.mjs";

const { beside, frameOf, withParts } = along;
useRules(along);

const note = (id: string, x: number, y: number, width: number, height: number, more: any = {}) => ({ options: { id, x, y, width, height, ...more } });
const page = (id: string, x: number, y: number, w = 400, h = 300, more: any = {}) => note(id, x, y, w, h, { page: { v: 1, unit: "px", w, h }, ...more });
const ids = (notes: any[]) => notes.map(({ options }) => options.id);

describe("what is in front of what", () => {
  const box = (id: string, x: number, y: number, width: number, height: number, pageId?: string) => ({ id, x, y, width, height, pageId });

  it("notes on one page keep the order they were stacked in, a larger one over a smaller one it holds too", () => {
    const poster = [box("p", 0, 0, 400, 300), box("leaf", 20, 20, 50, 50, "p"), box("headline", 0, 0, 300, 200, "p"), box("photo", -50, -50, 600, 500, "p")];
    expect(framesBehind(poster)).toBe(poster);
    // The same four with no page: the larger go behind, as they always have.
    expect(framesBehind(poster.map(({ pageId, ...each }) => each)).map(({ id }) => id)).toEqual(["photo", "p", "headline", "leaf"]);
  });

  it("a page is behind what is on it, wherever that lies and whatever its size", () => {
    expect(framesBehind([box("off", 900, 0, 50, 50, "p"), box("p", 0, 0, 400, 300)]).map(({ id }) => id)).toEqual(["p", "off"]);
    expect(framesBehind([box("photo", -50, -50, 600, 500, "p"), box("p", 0, 0, 400, 300), box("leaf", 20, 20, 50, 50, "p")]).map(({ id }) => id)).toEqual(["p", "photo", "leaf"]);
  });

  it("a note on a page stays in front of it where it goes behind a note of no page", () => {
    const now = framesBehind([box("loose", 10, 10, 20, 20), box("p", 0, 0, 400, 300), box("panel", 0, 0, 390, 290, "p")]);
    expect(now.map(({ id }) => id)).toEqual(["p", "panel", "loose"]);
  });
});

describe("where a page's edge cuts a note", () => {
  const on = page("p", 100, 50).options;

  it("only a note that crosses the edge is cut: not one inside, not one that has left", () => {
    expect(isCut(note("in", 110, 60, 50, 50).options, on)).toBe(false);
    expect(isCut(note("flush", 100, 50, 400, 300).options, on)).toBe(false);
    expect(isCut(note("over", 80, 60, 50, 50).options, on)).toBe(true);
    expect(isCut(note("left", 0, 60, 50, 50).options, on)).toBe(false);
    // Its border is on the edge.
    expect(isCut(note("border", 100, 60, 50, 50, { borderWidth: 4 }).options, on)).toBe(true);
  });

  it("a turned note is cut by where its corners are, and one near a corner without touching is not", () => {
    const turned = (x: number, y: number, rotationAngle: number) => note("t", x, y, 200, 20, { rotate: { rotationAngle } }).options;
    expect(isCut(turned(105, 100, 0), on)).toBe(false);
    expect(isCut(turned(105, 60, 90), on)).toBe(true);
    // Its upright box covers the page's corner; the note itself passes it by.
    expect(meets(turned(-50, 0, -45), on)).toBe(false);
  });

  it("the cut is the page's box in the note's own space, for turned notes and turned pages", () => {
    expect(cutPath(frameOf(note("a", 80, 60, 50, 50).options), on)).toBe("M20 -10L420 -10L420 290L20 290Z");
    // Turned a quarter about its middle (105, 85): the page's left edge (x 100) is 5 above the middle's row.
    const points = cutPath(frameOf(note("a", 80, 60, 50, 50, { rotate: { rotationAngle: 90 } }).options), on).match(/-?[\d.]+/g)!.map(Number);
    expect(points).toEqual([-10, 30, -10, -370, 290, -370, 290, 30]);
    // Both turned the same way about one middle: as if neither were.
    const both = { rotate: { rotationAngle: 30 } };
    expect(cutPath(frameOf({ ...note("a", 50, 25, 500, 350).options, ...both }), { ...on, ...both })).toBe("M50 25L450 25L450 325L50 325Z");
  });

  it("reads the frame a note's group is drawn in from the transform the engine wrote", () => {
    expect(drawnIn("translate(10.5 -20) rotate(30 60 40)")).toEqual({ x: 10.5, y: -20, angle: 30, width: 120, height: 80 });
    expect(drawnIn("translate(1e-7 5)")).toEqual({ x: 1e-7, y: 5, angle: 0, width: 0, height: 0 });
    expect(drawnIn(null)).toEqual({ x: 0, y: 0, angle: 0, width: 0, height: 0 });
  });
});

describe("which page a note is on", () => {
  const p = page("p", 0, 0), q = page("q", 500, 0);

  it("its middle decides, and the page on top where two overlap", () => {
    expect(pageUnder(note("n", -40, 100, 100, 50).options, [p, q])).toBe("p");
    expect(pageUnder(note("n", -60, 100, 100, 50).options, [p, q])).toBeUndefined();
    expect(pageUnder(note("n", 100, 100, 50, 50).options, [p, page("over", 50, 50)])).toBe("over");
  });

  it("a page, a set's card, a comment, and a frame behind a page or round several are on none", () => {
    expect(pageUnder(page("n", 10, 10, 50, 50).options, [p])).toBeUndefined();
    expect(pageUnder(note("n", 10, 10, 50, 50, { set: { v: 1 } }).options, [p])).toBeUndefined();
    expect(pageUnder(note("n", 10, 10, 50, 50, { isComment: true }).options, [p])).toBeUndefined();
    const frame = note("frame", -20, -20, 440, 340), wide = note("wide", -20, -20, 1000, 400, { image: "a.jpg" });
    expect(pageUnder(frame.options, [frame, p])).toBeUndefined();
    expect(pageUnder(frame.options, [p, frame])).toBe("p");
    expect(pageUnder(wide.options, [p, q, wide])).toBeUndefined();
  });

  it("a drop joins, leaves and changes pages; what came with its page and what did not cross stays", () => {
    const joins = note("joins", 10, 10, 50, 50), leaves = note("leaves", 420, 10, 50, 50, { pageId: "p" }), changes = note("changes", 510, 10, 50, 50, { pageId: "p" });
    const stays = note("stays", 20, 20, 50, 50, { pageId: "p" }), all = [p, q, joins, leaves, changes, stays];
    expect([...homesOf([joins, leaves, changes, stays], all)]).toEqual([["joins", "p"], ["leaves", undefined], ["changes", "q"]]);
    // Dragged with its page, a note hanging off it still belongs to it.
    expect([...homesOf([p, leaves], all)]).toEqual([]);
  });

  it("notes grouped together go together, by the middle of them all", () => {
    const a = note("a", 300, 0, 80, 50, { groupId: "g" }), b = note("b", 410, 0, 40, 50, { groupId: "g" });
    expect([...homesOf([a, b], [p, a, b])]).toEqual([["a", "p"], ["b", "p"]]);
  });

  it("what goes along with a page is what names it, in stacking order", () => {
    const all = [note("under", 0, 0, 10, 10, { pageId: "p" }), p, note("far", 9000, 0, 10, 10, { pageId: "p" }), note("on it", 10, 10, 10, 10), q];
    expect(ids(withParts([p], all))).toEqual(["under", "p", "far"]);
    expect(withParts([all[3]], all)).toEqual([all[3]]);
  });

  it("a copy of a page goes beside it, clear of the pages there", () => {
    const row = [page("a", 0, 0, 400, 300, { pageIndex: 0 }), page("b", 440, 0, 400, 300, { pageIndex: 1 }), page("below", 880, 400)];
    expect(beside([row[0].options], row)).toEqual({ x: 880, y: 0 });
    expect(beside([note("n", 0, 0, 10, 10).options], row)).toBeUndefined();
  });
});

describe("guides", () => {
  const box = (l: number, t: number, r: number, b: number) => ({ l, t, r, b });

  it("a page's margin and safe lines are lines to meet", () => {
    const at = box(100, 0, 1180, 1920), lines = pageLines({ v: 1, unit: "px", w: 1080, h: 1920, margin: 40, safe: "story" }, at);
    expect(lines).toContainEqual(box(140, 0, 140, 1920));
    expect(lines.length).toBeGreaterThan(4);
    expect(pageLines({ v: 1, unit: "px", w: 1080, h: 1920 }, at)).toEqual([]);
  });

  it("a box between two others is held where both gaps are the same", () => {
    const [gap] = equalGaps("x", box(143, 0, 193, 50), [box(0, 0, 100, 50), box(240, 0, 300, 50)], null, 6);
    expect(gap).toEqual({ shift: 2, gaps: [[100, 143], [193, 240]] });
  });

  it("and past a row, as far from the last as that is from the one before it; one off the row does not count", () => {
    const row = [box(0, 0, 50, 50), box(80, 0, 130, 50), box(134, 300, 150, 350)];
    expect(equalGaps("x", box(157, 10, 207, 40), row, null, 6)[0]).toEqual({ shift: 3, gaps: [[50, 80], [130, 157]] });
    expect(equalGaps("x", box(170, 10, 220, 40), row, null, 6)).toEqual([]);
  });

  it("the page's edge is a neighbor, but two edges alone are its middle, which has a guide already", () => {
    expect(equalGaps("x", box(58, 0, 108, 50), [box(160, 0, 200, 50)], [0, 400], 6)[0].shift).toBe(-3);
    expect(equalGaps("x", box(173, 0, 223, 50), [], [0, 400], 6)).toEqual([]);
  });

  it("a distance is said in the page's unit", () => {
    expect([distance(48, "px"), distance(48, "in"), distance(48, "mm")]).toEqual(["48", "0.5 in", "12.7 mm"]);
  });

  it("a label says the page's name and its finished size", () => {
    expect(along.labelWords({ page: { v: 1, unit: "in", w: 8.5, h: 11 }, pageName: "Cover" })).toEqual(["Cover", "8.5 × 11 in"]);
    expect(along.labelWords({ page: { v: 1, unit: "px", w: 1080, h: 1350 }, pageName: " " })).toEqual(["Page", "1080 × 1350 px"]);
  });
});

describe("a plan", () => {
  const slate = () => {
    const post = structuredClone(fixture("post").slate);
    post.nodes.find((each: any) => each.options.id === "photo").options.isLocked = true;
    post.nodes.push({ options: { ...post.nodes[1].options, id: "loose", name: "loose", pageId: undefined, xPos: 3000, yPos: 0 }, relationships: { associations: [] } });
    return post;
  };
  const run = (...operations: any[]) => applyPlanToJSON(slate(), { message: "x", operations } as any);
  const at = (json: any, id: string) => {
    const { x, y, xPos, yPos } = json.nodes.find((each: any) => each.options.id === id).options;
    return [x ?? xPos, y ?? yPos];
  };

  it("that moves a page moves what is on it, a locked note too, and says so; carried out again it gives the same slate", () => {
    const { slate: after, materializedPlan, report } = run({ kind: "update_nodes", target: { ids: ["p"] }, changes: { x: 1100, y: 0 } });
    expect([at(after, "panel"), at(after, "photo"), at(after, "loose")]).toEqual([[1160, 60], [1160, 510], [3000, 0]]);
    expect(report.updated).toEqual(expect.arrayContaining(["p", "panel", "photo"]));
    expect(report.skipped).toEqual([]);
    expect(applyPlanToJSON(slate(), materializedPlan, { replay: true }).slate).toEqual(after);
    // The room is told of every note that moved.
    const moved = packagesForOperation(materializedPlan.operations[0], slate(), after).filter(({ type }) => type === "onNodesMove").flatMap(({ data }) => data.nodes.map(({ id }: any) => id));
    expect(moved.sort()).toEqual(["headline", "p", "panel", "photo", "when"]);
  });

  it("that gives a note its own place, before the page's or with it, has it there; one operation at a time as well", () => {
    for (const operations of [
      [{ kind: "update_nodes", target: { ids: ["panel"] }, changes: { x: 5, y: 6 } }, { kind: "update_nodes", target: { ids: ["p"] }, changes: { x: 1100 } }],
      [{ kind: "update_nodes", target: { ids: ["p"] }, changes: { x: 1100 } }, { kind: "update_nodes", target: { ids: ["panel"] }, changes: { x: 5, y: 6 } }],
    ]) {
      const { slate: after, materializedPlan } = run(...operations);
      expect(at(after, "panel")).toEqual([5, 6]);
      expect(at(after, "headline")[0]).toBe(1200);
      let step: any = slate();
      for (const operation of materializedPlan.operations) step = applyPlanToJSON(step, { message: "x", operations: [operation] }, { replay: true }).slate;
      expect(step).toEqual(after);
    }
  });

  it("that deletes a page deletes what is on it, unless the page is locked", () => {
    const { slate: after, materializedPlan } = run({ kind: "delete_nodes", target: { ids: ["p"] } });
    expect(after.nodes.map(({ options }: any) => options.id)).toEqual(["loose"]);
    expect(applyPlanToJSON(slate(), materializedPlan, { replay: true }).slate).toEqual(after);
    const held = slate();
    held.nodes[0].options.isLocked = true;
    const kept = applyPlanToJSON(held, { message: "x", operations: [{ kind: "delete_nodes", target: { ids: ["p"] } }] } as any);
    expect(kept.slate.nodes).toHaveLength(held.nodes.length);
    expect(kept.report.skipped).toEqual([{ operation: 1, id: "p", reason: "locked" }]);
  });

  it("that copies a page copies what is on it, onto the copy, clear of the page", () => {
    const { slate: after, materializedPlan } = run({ kind: "duplicate_nodes", target: { ids: ["p"] }, ids: ["copy"] });
    const copies = after.nodes.slice(slate().nodes.length);
    expect(copies[0].options).toMatchObject({ id: "copy", page: { w: 1080 } });
    expect(copies.slice(1).map(({ options }: any) => options.pageId)).toEqual(["copy", "copy", "copy", "copy"]);
    expect(at(after, "copy")).toEqual([100 + 1080 + 86, 50]);
    expect(applyPlanToJSON(slate(), materializedPlan, { replay: true }).slate).toEqual(after);
  });

  it("that copies a page grouped with what is on it makes the copy a group of its own, the page in it too", () => {
    const from = slate();
    for (const id of ["p", "panel", "photo"]) from.nodes.find(({ options }: any) => options.id === id).options.groupId = "g";
    const { slate: after, materializedPlan } = applyPlanToJSON(from, { message: "x", operations: [{ kind: "duplicate_nodes", target: { ids: ["p"] }, ids: ["copy"] }] } as any);
    const copies = after.nodes.slice(from.nodes.length).map(({ options }: any) => options), own = copies[0].groupId;
    expect(copies[0].id).toBe("copy");
    expect([own && own !== "g", copies.filter(({ groupId }: any) => groupId === own).length]).toEqual([true, 3]);
    expect(after.nodes.filter(({ options }: any) => options.groupId === "g").length).toBe(3);
    expect(applyPlanToJSON(from, materializedPlan, { replay: true }).slate).toEqual(after);
  });

  it("that lays pages out moves them whole, and a tidy leaves a page's notes on it", () => {
    const two = applyPlanToJSON(slate(), { message: "x", operations: [{ kind: "duplicate_nodes", target: { ids: ["p"] }, ids: ["q"] }] } as any).slate;
    const { slate: row, materializedPlan } = applyPlanToJSON(two, { message: "x", operations: [{ kind: "arrange_nodes", target: { all: true }, layout: "column", gap: 100 }] } as any);
    expect(at(row, "q")).toEqual([100, 2360]);
    for (const [from, to] of [["panel", "p"], ["photo", "p"]]) expect(at(row, from)[1] - at(row, to)[1]).toBe(at(two, from)[1] - at(two, to)[1]);
    expect(applyPlanToJSON(two, materializedPlan, { replay: true }).slate).toEqual(row);
    const tidied = run({ kind: "arrange_nodes", target: { ids: ["headline", "when"] }, layout: "tidy" }).slate;
    expect([at(tidied, "p"), at(tidied, "headline")[0] < 1180]).toEqual([[100, 50], true]);
  });

  it("on a slate with no page is carried out as it always was", () => {
    const plain = { options: { id: "s", name: "S" }, nodes: [note("a", 0, 0, 50, 50, { pageId: "gone" }), note("b", 10, 10, 50, 50)].map((each) => ({ ...each, relationships: { associations: [] } })) };
    const after = applyPlanToJSON(plain, { message: "x", operations: [{ kind: "duplicate_nodes", target: { ids: ["a"] }, ids: ["c"] }, { kind: "delete_nodes", target: { ids: ["b"] } }] } as any).slate;
    expect(after.nodes.map(({ options }: any) => options.id)).toEqual(["a", "c"]);
    expect(at(after, "c")).not.toEqual(at(after, "a"));
  });
});
