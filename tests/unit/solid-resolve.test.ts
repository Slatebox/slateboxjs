/** resolveSolids: every fixture (tests/fixtures/solid), the rules beside them one by one, and any order of the notes. */
import { readdirSync, readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ArtworkPiece } from "../../src/solid/artwork";
import { regionArea } from "../../src/solid/geom";
import { slateLineLayout } from "../../src/core/slateLines";
import { resolveSolids } from "../../src/solid/resolve";
import type { Region, Solid, SolidModel } from "../../src/solid/types";
import { box, circle, note, region, slate as made } from "../fixtures/solid/build.mjs";
import { compareModels, compareRegions, solidFixtures, unresolvedModel } from "../fixtures/solid/index.mjs";

// Cuts with no exact answer, and a drawing's pieces, are other files' work; here they are what the test says.
const other = vi.hoisted(() => ({ cuts: true, pieces: null as null | ((id: string) => unknown[]) }));
vi.mock("../../src/solid/boolean2d", async (actual) => { const real = await actual<typeof import("../../src/solid/boolean2d")>(); return { ...real, boolean2d: (...a: Parameters<typeof real.boolean2d>) => (other.cuts ? real.boolean2d(...a) : null) }; });
vi.mock("../../src/solid/artwork", async (actual) => { const real = await actual<typeof import("../../src/solid/artwork")>(); return { ...real, artworkPieces: (n: any) => (other.pieces ? other.pieces(n.options.id) : real.artworkPieces(n)) }; });
beforeEach(() => { other.cuts = true; other.pieces = null; });

const SPACE = { v: 1, mmPerUnit: 1, unit: "mm" };
const slate = (notes: any[], space: any = SPACE): any => made(notes, space);
const solids = (model: SolidModel) => Object.fromEntries(model.solids.map((s) => [s.id, s])) as Record<string, Solid>;
const area = (regions: Region[]) => regions.reduce((sum, each) => sum + regionArea(each), 0);
const reasons = (model: SolidModel) => Object.fromEntries(model.flats.map(({ noteId, reason }) => [noteId, reason]));

it("makes nothing else of what is only for a presentation: a pose, and every body but a cylinder and a box (solid-standing.test.ts)", () => {
  const notes = (form?: string) => [note("a", 0, 0, 100, 80, form ? { solidForm: form } : {}), circle("b", 200, 40, 30, { solidKind: "cut", ...(form ? { solidForm: form } : {}) })];
  for (const [form, surface] of [["ball glass", "glass"], ["slab", undefined], ["panel stands", undefined], ["glass", "glass"], ["matte", undefined]] as const) {
    const model = resolveSolids(slate(notes(form)));
    // What it is made of goes with the solid, and changes nothing else of it.
    expect(model.solids[0].surface).toBe(surface);
    delete model.solids[0].surface;
    expect(model).toEqual(resolveSolids(slate(notes())));
  }
  // Beside the view, only what decides on a body knows the word.
  const files = readdirSync("src/solid", { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".ts") && !file.startsWith("view"));
  expect(files.length).toBeGreaterThan(20);
  expect(files.filter((file) => /options\??\.solidForm/.test(readFileSync(`src/solid/${file}`, "utf8"))).sort()).toEqual(["resolve.ts"]);
});

it("a line that ends at a bare point is for a view that asks, and is in no file's model", () => {
  const from = note("a", 0, 0, 100, 80), one: any = { ...from, relationships: { associations: [{ id: "l", parentId: "a", childId: "__free_1", targetPoint: { x: 300, y: 40 }, lineType: "straight", lineWidth: 2, lineColor: "#112233", showChildArrow: true }] } };
  expect(resolveSolids(slate([one])).lines).toEqual([]);
  const { lines: [line], ...rest } = resolveSolids(slate([one]), { free: true }), tip = line.heads[0][0];
  expect(line).toMatchObject({ id: "l", z: 0, width: 2 });
  expect("ends" in line).toBe(false);
  expect([tip[0], tip[1]]).toEqual([expect.closeTo(299.5, 1), expect.closeTo(-40, 1)]);
  expect({ ...rest, lines: [] }).toEqual(resolveSolids(slate([one])));
});

it("a line that does not name the note it starts at starts at the note that holds it, as the canvas reads it", () => {
  const holds = (line: any): any => slate([{ ...note("a", 0, 0, 100, 80), relationships: { associations: [line] } }, note("b", 300, 0, 100, 80)]);
  const bare = holds({ id: "l", childId: "b" }), named = holds({ id: "l", parentId: "a", childId: "b" });
  expect(resolveSolids(bare).lines).toHaveLength(1);
  expect(resolveSolids(bare)).toEqual(resolveSolids(named));
  expect(slateLineLayout(bare)).toEqual(slateLineLayout(named));
  // no line without an end, nor one kept on the note it ends at
  for (const line of [{ id: "l" }, { id: "l", childId: "a" }]) expect(resolveSolids(holds(line)).lines).toEqual([]);
});

it("a path with a space before it is a path, as on the canvas", () => {
  const d = "M 0.3 0 L 0.7 0 L 1 0.3 L 1 0.7 L 0.7 1 L 0.3 1 L 0 0.7 L 0 0.3 Z", as = (path: string) => resolveSolids(slate([note("o", 0, 0, 100, 100, { shape: path, vectorPath: path })]));
  expect(as(` ${d}`).solids).toHaveLength(1);
  expect(as(` ${d}`)).toEqual(as(d));
});

/** The same order every run. */
const shuffled = <T>(items: T[], seed: number): T[] => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) { seed = (seed * 48271) % 2147483647; const k = seed % (i + 1); [out[i], out[k]] = [out[k], out[i]]; }
  return out;
};
/** A model with its lists in one order: what a slate's own order may decide is only the order of the answer. */
const settled = (model: SolidModel) => {
  const by = (key: (each: any) => string) => (a: any, b: any) => (key(a) < key(b) ? -1 : 1);
  return { ...model, solids: [...model.solids].sort(by((s) => s.id)), cuts: [...model.cuts].sort(by((c) => c.noteId)), flats: [...model.flats].sort(by((f) => f.noteId)), lines: [...model.lines].sort(by((l) => l.id)), issues: [...model.issues].sort(by((i) => i.code + i.noteIds.join())) };
};
const paint = (f: any) => (id: string): ArtworkPiece[] => f.model.solids.filter((s: Solid) => s.noteIds[0] === id && s.id.includes("#")).map((s: Solid) => ({ n: Number(s.id.split("#")[1]), color: s.color, regions: s.regions, exact: true, under: [] }));

describe("every fixture", () => {
  for (const f of solidFixtures()) {
    it(f.id, () => {
      if (f.id.startsWith("artwork")) other.pieces = paint(f);
      expect(compareModels(resolveSolids(f.slate), f.model)).toEqual([]);
    });
    if (f.unresolved) it(`${f.id} where outlines cannot be cut exactly`, () => {
      other.cuts = false;
      expect(compareModels(resolveSolids(f.slate), unresolvedModel(f))).toEqual([]);
    });
  }
  it("the same whatever the order of the notes, to the last bit", () => {
    for (const f of solidFixtures()) {
      if (f.id.startsWith("artwork")) other.pieces = paint(f);
      const first = settled(resolveSolids(f.slate));
      for (const seed of f.slate.nodes.length > 400 ? [7] : [7, 11, 13]) expect(settled(resolveSolids({ ...f.slate, nodes: shuffled(f.slate.nodes, seed) })), f.id).toEqual(first);
      other.pieces = null;
    }
  });
  it("and so with many notes of one size in one place, groups, holes and stacks", () => {
    let seed = 5;
    const next = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
    for (let round = 0; round < 12; round++) {
      const s = slate(Array.from({ length: 60 }, (_, i) => note(`n${next(1e9)}${i}`, next(8) * 60, next(8) * 60, [60, 120, 240][next(3)], [60, 120][next(2)], {
        ...(next(3) ? {} : { groupId: `g${next(3)}` }), ...(next(4) ? {} : { solidKind: "cut", ...(next(2) ? { solidDepth: 3 + next(4) } : {}) }), ...(next(6) ? {} : { solidBase: next(3) * 10 }), ...(next(4) ? {} : { shape: "ellipse" }),
      })));
      const first = settled(resolveSolids(s));
      expect(settled(resolveSolids({ ...s, nodes: shuffled(s.nodes, round + 2) }))).toEqual(first);
    }
  });
  it("leaves the slate as it was", () => {
    for (const f of solidFixtures().filter(({ slate }) => slate.nodes.length < 400)) { const before = JSON.stringify(f.slate); if (f.id.startsWith("artwork")) other.pieces = paint(f); resolveSolids(f.slate); expect(JSON.stringify(f.slate)).toBe(before); other.pieces = null; }
  });
});

describe("what a note is", () => {
  it("is itself whatever another holds where its shape, its outline or its colors should be", () => {
    const alone = solids(resolveSolids(slate([note("good", 0, 0, 100, 80)]))).good, line = { id: "l", parentId: "good", childId: "bad" };
    for (const more of [{ vectorPath: 5 }, { vectorPath: { d: "M0 0" } }, { vectorPath: ["M0 0"] }, { vectorPath: { toString: 5, valueOf: 5 } }, { shape: 7, vectorPath: null }, { shape: {}, vectorPath: null }, { shape: "custom", vectorPath: "M0 0L10 10X5 5Z" }, { fillGradient: { stops: [null, null] } }]) {
      const good = note("good", 0, 0, 100, 80), model = resolveSolids(slate([{ ...good, relationships: { associations: [line] } }, note("bad", 300, 0, 100, 80, more)]));
      expect([more, solids(model).good]).toEqual([more, alone]);
      expect(model.lines.length).toBe(1);
    }
  });
  it("only a filled note is solid by itself, and a set kind wins over all but hidden and not exported", () => {
    const kinds: Record<string, any> = {
      filled: {}, clear: { backgroundColor: "transparent" }, none: { backgroundColor: "none" }, "see-through": { opacity: 0 }, "clear color": { backgroundColor: "rgba(10,20,30,0)" },
      hidden: { hidden: true, solidKind: "add" }, kept: { exportable: false, solidKind: "add" }, comment: { isComment: true }, picture: { image: "https://example.com/a.png" }, flat: { solidKind: "flat" },
      "clear, set": { backgroundColor: "transparent", solidKind: "add" }, "picture, set": { image: "https://example.com/a.png", solidKind: "add" }, "comment, set": { isComment: true, solidKind: "add" },
    };
    const model = resolveSolids(slate(Object.entries(kinds).map(([id, more], i) => note(id, i * 200, 0, 100, 100, more))));
    expect(model.solids.map(({ id }) => id)).toEqual(["filled", "clear, set", "picture, set", "comment, set"]);
    expect(reasons(model)).toEqual({ clear: "no_fill", none: "no_fill", "see-through": "no_fill", "clear color": "no_fill", hidden: "hidden", kept: "not_exportable", comment: "comment", picture: "picture", flat: "set" });
    expect(solids(model)["filled"].auto).toEqual({ kind: true, base: true, thickness: true });
    expect(solids(model)["picture, set"].auto.kind).toBe(false);
  });
  it("a drawing gives a solid for each filled path, and its box only when a person made it solid", () => {
    const drawn = (more = {}) => slate([note("d", 0, 0, 100, 100, { svgContent: "<svg/>", ...more })]);
    other.pieces = () => [];
    expect(reasons(resolveSolids(drawn()))).toEqual({ d: "artwork" });
    expect(area(resolveSolids(drawn({ solidKind: "add" })).solids[0].regions)).toBe(10_000);
    other.pieces = () => [{ n: 2, color: [1, 0, 0, 1], regions: [region(box(0, 0, 50, 50))], exact: true, under: [] }, { n: 3, color: [0, 0, 1, 1], regions: [region(box(20, 20, 60, 60))], exact: false, under: [region(circle(70, 70, 9))] }];
    const model = resolveSolids(drawn());
    expect(model.solids.map(({ id, noteIds, thickness }) => [id, noteIds, thickness])).toEqual([["d#2", ["d"], 40], ["d#3", ["d"], 40]]);
    // Later paint that no exact cut takes off is a hole through the piece.
    expect(model.solids[1].crossCuts.map(({ noteId, z0, z1 }) => [noteId, z0, z1])).toEqual([["d", 0, 40]]);
  });
});

describe("what holds a note", () => {
  it("the smallest larger outline around it, however deep; what overhangs stands on the floor", () => {
    const model = resolveSolids(slate([note("in", 120, 120, 40, 40, { text: "In" }), note("frame", 0, 0, 800, 400), note("card", 100, 100, 200, 200), note("over", 780, 100, 100, 100), note("edge", 0, 300, 100, 100)]));
    expect(model.solids.map(({ id, restsOn, base, thickness }) => [id, restsOn, base, thickness])).toEqual([["in", "card", 16, 40], ["frame", undefined, 0, 8], ["card", "frame", 8, 8], ["over", undefined, 0, 40], ["edge", "frame", 8, 40]]);
  });
  it("two notes of one size at one place stand side by side, neither on the other", () => {
    expect(resolveSolids(slate([note("a", 0, 0, 100, 100), note("b", 0, 0, 100, 100)])).solids.map(({ base, restsOn }) => [base, restsOn])).toEqual([[0, undefined], [0, undefined]]);
  });
  it("a hole in the holder: a note over it and wider stands on the rim, one wholly in it falls through", () => {
    const ring = { shape: "M0 0H100V100H0ZM30 30V70H70V30Z" };
    const model = resolveSolids(slate([note("ring", 0, 0, 1000, 1000, ring), note("cap", 250, 250, 500, 500), note("inside", 400, 400, 200, 200)]));
    expect(model.solids.map(({ id, restsOn }) => [id, restsOn])).toEqual([["ring", undefined], ["cap", "ring"], ["inside", "cap"]]);
    expect(resolveSolids(slate([note("ring", 0, 0, 1000, 1000, ring), note("inside", 400, 400, 200, 200)])).solids[1].restsOn).toBeUndefined();
  });
  it("a group's notes that make one part hold as one outline", () => {
    const g = { groupId: "g" }, model = resolveSolids(slate([note("a", 0, 0, 300, 200, g), note("b", 300, 0, 300, 200, g), note("across", 250, 50, 100, 100, { text: "Across" })]));
    expect(solids(model).across).toMatchObject({ restsOn: "a", base: 8 });
    expect(solids(model).a).toMatchObject({ noteIds: ["a", "b"], thickness: 8 });
    // Not grouped, neither goes round it.
    expect(solids(resolveSolids(slate([note("a", 0, 0, 300, 200), note("b", 300, 0, 300, 200), note("across", 250, 50, 100, 100)]))).across.restsOn).toBeUndefined();
  });
});

describe("thickness and base", () => {
  it("the note's own, else the slate's, else the rule; the automatic ones say so", () => {
    const notes = [note("own", 0, 0, 100, 100, { solidThickness: 3 }), note("auto", 200, 0, 100, 100), note("strip", 400, 0, 200, 12)];
    expect(resolveSolids(slate(notes)).solids.map(({ thickness, auto }) => [thickness, auto.thickness])).toEqual([[3, false], [40, true], [12, true]]);
    expect(resolveSolids(slate(notes, { ...SPACE, thickness: 6 })).solids.map(({ thickness, auto }) => [thickness, auto.thickness])).toEqual([[3, false], [6, true], [6, true]]);
  });
  it("a note is a thin card when one that says something stands on it, at any level; a bare shape of any size changes nothing", () => {
    const thick = (...on: any[]) => solids(resolveSolids(slate([note("card", 0, 0, 1000, 1000), ...on]))).card.thickness;
    expect(thick()).toBe(40);
    for (const size of [10, 190, 210, 900]) expect([size, thick(note("on", 50, 50, size, size, { shape: "circle" }))]).toEqual([size, 40]);
    for (const size of [10, 190, 210, 900]) expect([size, thick(note("on", 50, 50, size, size, { text: "On" }))]).toEqual([size, 8]);
    const line = { id: "l", parentId: "on", childId: "off", lineType: "straight" };
    expect(thick(note("on", 50, 50, 100, 100, { lines: [line] }), note("off", 2000, 0, 100, 100))).toBe(8);
    expect(thick(note("inner", 50, 50, 500, 500), note("on", 100, 100, 50, 50, { text: "On" }))).toBe(8);
    // Words alone, on no fill of their own, are a page's when another solid stands beside them; on a bare plate they are a label.
    const words = note("words", 50, 50, 300, 60, { text: "Words", backgroundColor: "transparent" }), dot2 = note("dot", 500, 500, 50, 50, { shape: "circle" });
    expect(thick(words)).toBe(40);
    expect(thick(words, dot2)).toBe(8);
    expect(thick({ ...words, options: { ...words.options, exportable: false } }, dot2)).toBe(40);
    // The review's bracket: a circle on each of two notes that overlap, 2.7% of one and 4.1% of the other.
    const dot = (id: string, x: number, y: number) => note(id, x, y, 50, 50, { shape: "circle" });
    const model = solids(resolveSolids(slate([note("foot", 0, 400, 600, 120, { text: "Foot" }), note("arm", 0, 60, 120, 400, { text: "Arm" }), dot("a", 500, 435), dot("b", 35, 100)])));
    expect([model.foot.thickness, model.arm.thickness]).toEqual([40, 40]);
  });
  it("a label is a note without a line in its holder's group; with a line it is a node", () => {
    const g = { groupId: "g" }, frame = note("frame", 0, 0, 600, 300, g), other = note("other", 800, 0, 100, 100);
    expect(solids(resolveSolids(slate([frame, note("tag", 20, 20, 100, 40, g)]))).tag.thickness).toBe(4);
    expect(solids(resolveSolids(slate([frame, note("tag", 20, 20, 100, 60)]))).tag.thickness).toBe(40);
    const line = { id: "l", parentId: "tag", childId: "other", lineType: "straight" };
    expect(solids(resolveSolids(slate([frame, note("tag", 20, 20, 100, 60, { ...g, lines: [line] }), other]))).tag.thickness).toBe(40);
  });
  it("a set base lifts the note and all that stands on it, and it keeps its place in the layers", () => {
    const model = resolveSolids(slate([note("plate", 0, 0, 500, 500), note("shelf", 100, 100, 300, 300, { solidBase: 200 }), note("cup", 150, 150, 100, 50, { text: "Cup" })]));
    expect(solids(model).shelf).toMatchObject({ base: 200, over: "plate", auto: { base: false } });
    expect(solids(model).shelf.restsOn).toBeUndefined();
    expect(solids(model).cup).toMatchObject({ base: 208, restsOn: "shelf" });
  });
  it("numbers out of range, or no numbers, are as if they were not set", () => {
    for (const bad of [0, -5, 200_001, NaN, Infinity, "12", null, {}]) expect(resolveSolids(slate([note("a", 0, 0, 100, 100, { solidThickness: bad, solidBase: bad === -5 || bad === 0 ? -200_001 : bad })], { ...SPACE, thickness: bad })).solids[0]).toMatchObject({ base: 0, thickness: 40, auto: { thickness: true, base: true } });
  });
});

describe("holes", () => {
  const plate = note("plate", 0, 0, 1000, 1000, { solidThickness: 30 }), hole = (id: string, x: number, y: number, size: number, more = {}) => note(id, x, y, size, size, { shape: "circle", solidKind: "cut", ...more });
  it("cuts the topmost solid under it, and only that one", () => {
    const model = resolveSolids(slate([plate, note("boss", 100, 100, 300, 300, { solidThickness: 10 }), hole("h", 200, 200, 50)]));
    expect(model.cuts[0]).toMatchObject({ noteId: "h", depth: null, solidIds: ["boss"] });
    expect(area(solids(model).plate.regions)).toBeCloseTo(1e6, 6);
    expect(area(solids(model).boss.regions)).toBeCloseTo(300 * 300 - Math.PI * 625, 6);
  });
  it("one that is only partly over a boss is wholly in the plate under it, and cuts both", () => {
    const model = resolveSolids(slate([plate, note("boss", 100, 100, 300, 300, { solidThickness: 10 }), hole("h", 375, 200, 50)]));
    expect(model.cuts[0].solidIds).toEqual(["boss", "plate"]);
    expect(model.issues).toEqual([]);
  });
  it("one that no solid goes all the way round cuts the topmost and what that stands on", () => {
    const model = resolveSolids(slate([plate, note("boss", 700, 100, 300, 300, { solidThickness: 10 }), hole("h", 975, 200, 50)]));
    expect(model.cuts[0].solidIds).toEqual(["boss", "plate"]);
  });
  it("says so where it goes through one and not through what is under it, and grouping them cuts both", () => {
    const notes = [plate, note("boss", 100, 100, 300, 300, { text: "Boss", solidThickness: 10 }), hole("h", 200, 200, 50)], [issue, ...more] = resolveSolids(slate(notes)).issues;
    expect(more).toEqual([]);
    expect(issue).toMatchObject({ code: "hole_stops_short", level: "warn", noteIds: ["h", "plate"], fix: { label: "Group them" } });
    expect(issue.message).toBe("The hole h cuts “Boss”, but not the part plate, which it is also over. Group them to cut them all.");
    const [{ target, changes }] = issue.fix!.operations as any;
    expect([...target.ids].sort()).toEqual(["boss", "h", "plate"]);
    const grouped = resolveSolids(slate(notes.map((one) => ({ ...one, options: { ...one.options, groupId: changes.groupId } }))));
    expect(grouped.cuts[0].solidIds).toEqual(["boss", "plate"]);
    expect(grouped.issues).toEqual([]);
    expect(resolveSolids(slate([plate, note("boss", 100, 100, 300, 300, { solidThickness: 10 }), hole("h", 200, 200, 50, { solidDepth: 5 })])).issues).toEqual([]);
  });
  it("in a group with solids it cuts each of them it is over, a deep one measured down from the highest", () => {
    const g = { groupId: "g" }, stack = [{ ...plate, options: { ...plate.options, ...g } }, note("boss", 100, 100, 300, 300, { solidThickness: 10, ...g })];
    const through = resolveSolids(slate([...stack, hole("h", 200, 200, 50, g)]));
    expect(through.cuts[0].solidIds).toEqual(["boss", "plate"]);
    const deep = solids(resolveSolids(slate([...stack, hole("h", 200, 200, 50, { ...g, solidDepth: 18 })])));
    expect(area(deep.boss.regions)).toBeCloseTo(300 * 300 - Math.PI * 625, 6);
    expect(deep.plate.pockets.map(({ depth }) => depth)).toEqual([8]);
    const shallow = resolveSolids(slate([...stack, hole("h", 200, 200, 50, { ...g, solidDepth: 10 })]));
    expect(shallow.cuts[0].solidIds).toEqual(["boss"]);
  });
  it("a counterbore: the wide shallow hole goes round the through one, whatever comes first", () => {
    const wide = hole("wide", 400, 400, 200, { solidDepth: 10 }), narrow = hole("narrow", 450, 450, 100);
    for (const notes of [[plate, wide, narrow], [narrow, wide, plate]]) {
      const { plate: part } = solids(resolveSolids(slate(notes)));
      expect(area(part.regions)).toBeCloseTo(1e6 - Math.PI * 2500, 6);
      expect(part.pockets).toHaveLength(1);
      expect(compareRegions([part.pockets[0].region], [region(circle(500, 500, 100), circle(500, 500, 50))])).toBe(true);
    }
  });
  it("a deeper pocket in a pocket is left out of the wider one", () => {
    const { plate: part } = solids(resolveSolids(slate([plate, hole("a", 400, 400, 200, { solidDepth: 5 }), hole("b", 450, 450, 100, { solidDepth: 20 })])));
    expect(part.pockets.map(({ noteId, depth, region: r }) => [noteId, depth, Math.round(regionArea(r))])).toEqual([["b", 20, Math.round(Math.PI * 2500)], ["a", 5, Math.round(Math.PI * 7500)]]);
  });
  it("a pocket over the edge is cut off at the edge, and one over nothing but the first hole is none", () => {
    const { plate: part } = solids(resolveSolids(slate([plate, note("slot", 900, 400, 200, 100, { solidKind: "cut", solidDepth: 5 })])));
    expect(compareRegions([part.pockets[0].region], [region(box(900, 400, 100, 100))])).toBe(true);
    expect(area(part.regions)).toBeCloseTo(1e6, 6);
  });
  it("a hole wide enough to cut a plate in two leaves two pieces of one part", () => {
    const { plate: part } = solids(resolveSolids(slate([plate, note("saw", 450, -50, 100, 1100, { solidKind: "cut" })])));
    expect(part.regions).toHaveLength(2);
    expect(area(part.regions)).toBeCloseTo(9e5, 6);
  });
  it("says in words what is wrong and how to put it right, with an operation that does", () => {
    const deep = slate([note("base", 0, 0, 200, 200, { solidThickness: 6, text: "Base plate" }), hole("h", 50, 50, 50, { solidDepth: 9, text: "Screw" })], { v: 1, mmPerUnit: 0.5, unit: "mm" });
    const [issue] = resolveSolids(deep).issues;
    expect(issue).toMatchObject({ code: "depth_too_deep", level: "stop", noteIds: ["h"], mm: 3 });
    expect(issue.message).toBe("“Screw” is 4.5 mm deep, but “Base plate” is only 3 mm thick. Make the hole shallower, or cut it all the way through.");
    expect(issue.fix).toEqual({ label: "Cut all the way through", operations: [{ kind: "update_nodes", target: { ids: ["h"] }, changes: { solid: { depth: null } } }] });
    const [nothing] = resolveSolids(slate([plate, hole("lost", 2000, 0, 50)])).issues;
    expect(nothing).toMatchObject({ code: "hole_cuts_nothing", level: "warn", noteIds: ["lost"] });
    expect(nothing.message).toBe("The hole lost cuts nothing: no solid is under it. Move it onto the part it should cut, or make it solid.");
  });
  it("a hole over all of a part says nothing is left of it", () => {
    const model = resolveSolids(slate([note("coin", 100, 100, 50, 50, { text: "Coin" }), note("big", 0, 0, 300, 300, { solidKind: "cut" })]));
    expect(model.solids).toEqual([]);
    expect(model.flats).toMatchObject([{ noteId: "coin", reason: "no_outline" }]);
    expect(model.issues[0]).toMatchObject({ code: "nothing_solid", level: "warn", noteIds: ["coin", "big"], message: "Nothing is left of “Coin”: the hole on it covers all of it. Make it smaller, or make it solid." });
  });
});

describe("groups", () => {
  const g = { groupId: "g" };
  it("notes that overlap or share a side become one part named after the largest; a corner is not a side", () => {
    const one = resolveSolids(slate([note("small", 200, 0, 100, 100, { ...g, text: "Small" }), note("large", 0, 0, 200, 200, { ...g, text: "Large" })])).solids;
    expect(one).toHaveLength(1);
    expect(one[0]).toMatchObject({ id: "large", noteIds: ["large", "small"], name: "Large", groupId: "g" });
    expect(area(one[0].regions)).toBe(50_000);
    expect(one[0].regions).toHaveLength(1);
    expect(resolveSolids(slate([note("a", 0, 0, 100, 100, g), note("b", 100, 100, 100, 100, g)])).solids).toHaveLength(2);
  });
  it("another thickness or height keeps them apart", () => {
    expect(resolveSolids(slate([note("a", 0, 0, 100, 100, { ...g, solidThickness: 5 }), note("b", 50, 0, 100, 100, { ...g, solidThickness: 6 })])).solids).toHaveLength(2);
    expect(resolveSolids(slate([note("a", 0, 0, 100, 100, g), note("b", 50, 0, 100, 100, { ...g, solidBase: 6 })])).solids).toHaveLength(2);
  });
});

describe("some of the notes", () => {
  it("keep their size and stand on the floor", () => {
    const s = slate([note("frame", 0, 0, 800, 800), note("card", 100, 100, 200, 200), note("hole", 150, 150, 50, 50, { solidKind: "cut", solidDepth: 5 })]);
    const model = resolveSolids(s, { ids: ["card", "hole"] });
    expect(model.solids).toHaveLength(1);
    expect(model.solids[0]).toMatchObject({ id: "card", base: 0, thickness: 40 });
    expect(model.solids[0].restsOn).toBeUndefined();
    expect(model.solids[0].pockets).toHaveLength(1);
    expect(model.bounds.min[2]).toBe(0);
  });
});

describe("limits", () => {
  const comb = (n: number) => `M0 0${Array.from({ length: n }, (_, i) => `L${i} ${i % 2 ? 0 : 50}`).join("")}L${n} 100L0 100Z`;
  it("a line to a note that hangs over a lower part's edge ends on that part, not under it", () => {
    const line = (childId: string) => ({ id: `to-${childId}`, parentId: "top", childId, lineColor: "#333333", lineWidth: 2 });
    const band = note("band", 0, 0, 600, 200, { solidThickness: 8 }), top = note("top", 200, -300, 100, 60, { solidThickness: 40, lines: [line("inside"), line("over"), line("low")] });
    const at = (more: any[]) => Object.fromEntries(resolveSolids(slate([band, top, ...more])).lines.map((l) => [l.id, l.zEnds ?? [l.z, l.z]]));
    expect(at([note("inside", 100, 80, 100, 60, { solidThickness: 40 }), note("over", 540, 80, 100, 60, { solidThickness: 40 }), note("low", 580, 80, 100, 60, { solidThickness: 4 })]))
      .toEqual({ "to-inside": [0, 8], "to-over": [0, 8], "to-low": [0, 0] });
  });

  it("one outline with too many lines is left out by name, and the fix leaves it flat", () => {
    const s = slate([note("comb", 0, 0, 500, 500, { shape: comb(5200), text: "Comb" }), note("ok", 600, 0, 100, 100)]), model = resolveSolids(s);
    expect(model.solids.map(({ id }) => id)).toEqual(["ok"]);
    expect(model.issues[0]).toMatchObject({ code: "too_complex", level: "stop", noteIds: ["comb"] });
    expect(model.issues[0].message).toMatch(/^“Comb” has an outline of 5\d{3} lines and curves; 3D takes up to 5000\./);
  });
  it("a slate with too much of it leaves out the most detailed, the same ones in any order", () => {
    const notes = Array.from({ length: 14 }, (_, i) => note(`c${i}`, i * 600, 0, 500, 500, { shape: comb(4000 + i) }));
    const left = (s: any) => resolveSolids(s).issues.map(({ noteIds }) => noteIds[0]).sort();
    const first = left(slate(notes));
    expect(first.length).toBeGreaterThan(0);
    expect(first).toContain("c13");
    expect(first).not.toContain("c0");
    expect(left(slate(shuffled(notes, 3)))).toEqual(first);
  });
  it("never throws, whatever a note holds", () => {
    const bad = [{ shape: "M" }, { shape: "M0 0L" }, { shape: "MNaN,NaNLNaN 3Z" }, { vectorPath: "M0 0A0 0 0 0 0 0 0Z" }, { shape: "M0 0L10 10Z" }, { width: 0 }, { width: "x", height: null }, { width: -5 }, { rotate: "a" }, { rotate: { rotationAngle: NaN } }, { shape: 7 }, { shape: null }, { text: { a: 1 } }, { groupId: 9 }, { backgroundColor: 12 }, { backgroundColor: "linear-gradient(" }, { shape: "M1e308 0L-1e308 5L0 1e308Z" }, { shape: "constructor" }, { shape: "__proto__" }];
    for (const more of bad) for (const model of [resolveSolids(slate([note("x", 0, 0, 100, 60, more as any), note("y", 300, 0, 100, 60)]))]) {
      expect(model.solids.map(({ id }) => id), JSON.stringify(more)).toContain("y");
      expect(JSON.stringify(model.solids)).not.toMatch(/null|NaN/);
    }
    for (const nothing of [{}, { nodes: null }, { nodes: [null, {}, { options: null }, { options: {} }] }, { options: { space3d: "no" }, nodes: [] }]) expect(resolveSolids(nothing as any).solids).toEqual([]);
  });
  it("reads gray by either spelling", () => {
    const color = (backgroundColor: string) => resolveSolids(made([note("a", 0, 0, 100, 60, { backgroundColor })]) as any).solids[0].color;
    for (const name of ["gray", "lightgray", "darkgray"]) expect(color(name.replace("gray", "grey"))).toEqual(color(name));
    expect(color("lightgrey")[0]).toBeCloseTo(0xd3 / 255, 6);
  });
});
