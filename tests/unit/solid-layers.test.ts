/** Layers, how far they move apart, and the slate told in words. */
import { describe, expect, it } from "vitest";
import { GROUND_LAYER, solidLayers } from "../../src/solid/layers";
import { layerShifts, outlineSolids } from "../../src/solid/write/outline";
import { resolveSolids } from "../../src/solid/resolve";
import type { SolidLayer } from "../../src/solid/types";
import { note, slate as made } from "../fixtures/solid/build.mjs";
import { fixture } from "../fixtures/solid/index.mjs";

const NONE = { v: 1, unit: "mm" };
const slate = (nodes: any[], space: any = NONE): any => made(nodes, space);
const link = (from: string, to: string, label?: string) => ({ id: `${from}->${to}`, parentId: from, childId: to, lineType: "straight", lineWidth: 2, lineColor: "#475569", ...(label ? { label } : {}) });
const names = (layers: SolidLayer[]) => layers.map(({ name }) => name);
/** Frames across the slate, a note in each, linked as told. `at`: where each frame is. */
const frames = (at: Record<string, [number, number]>, links: Array<[string, string]>) => slate(Object.entries(at).flatMap(([id, [x, y]]) => [
  note(id, x, y, 600, 300, { text: id }), note(`${id}1`, x + 20, y + 100, 100, 60, { text: `${id} one`, lines: links.filter(([from]) => from === id).map(([, to]) => link(`${id}1`, `${to}1`)) }), note(`${id}2`, x + 200, y + 100, 100, 60),
]));

describe("layers", () => {
  const { slate: map } = fixture("system-in-layers"), layers = solidLayers(resolveSolids(map));
  it("a system map: data under services under people, the rest the ground, every note in one of them", () => {
    expect(names(layers)).toEqual(["Ground", "Data", "Services", "People"]);
    expect(layers.map(({ id }) => id)).toEqual([GROUND_LAYER, "data", "services", "people"]);
    expect(layers[1].solidIds).toEqual(["data", "orders", "users", "search", "files"]);
    expect(layers[0].noteIds.sort()).toEqual(["email", "payments", "remark", "title"]);
    expect(layers.flatMap(({ noteIds }) => noteIds).sort()).toEqual(map.nodes.map((n: any) => n.options.id).sort());
  });
  it("in any order of the notes, the same layers in the same order", () => {
    const nodes = [...map.nodes], seen = solidLayers(resolveSolids({ ...map, nodes: nodes.reverse() }));
    expect(seen.map(({ id, noteIds, apart }) => [id, [...noteIds].sort(), apart])).toEqual(layers.map(({ id, noteIds, apart }) => [id, [...noteIds].sort(), apart]));
  });
  it("links decide the order, not where a frame is drawn", () => {
    // Drawn with the data on top.
    const at: Record<string, [number, number]> = { data: [0, 0], services: [0, 400], people: [0, 800] };
    expect(names(solidLayers(resolveSolids(frames(at, [["people", "services"], ["services", "data"]]))))).toEqual(["data", "services", "people"]);
    expect(names(solidLayers(resolveSolids(frames(at, [["people", "data"], ["services", "data"], ["people", "services"]]))))).toEqual(["data", "services", "people"]);
  });
  it("with no links, the one higher on the slate is higher; in a ring of links every frame still comes once", () => {
    const at: Record<string, [number, number]> = { a: [0, 800], b: [0, 0], c: [0, 400] };
    expect(names(solidLayers(resolveSolids(frames(at, []))))).toEqual(["a", "c", "b"]);
    expect(names(solidLayers(resolveSolids(frames(at, [["a", "b"], ["b", "c"], ["c", "a"]])))).sort()).toEqual(["a", "b", "c"]);
  });
  it("what stands in a frame in a frame is of the outer one, and so is what a person raised there", () => {
    const model = resolveSolids(slate([note("outer", 0, 0, 900, 900), note("inner", 100, 100, 500, 500), note("leaf", 200, 200, 50, 50), note("raised", 650, 650, 100, 100, { solidBase: 300 }), note("hole", 700, 100, 50, 50, { solidKind: "cut" }), note("words", 210, 400, 100, 40, { backgroundColor: "transparent" }), note("out", 1000, 0, 50, 50)]));
    const [ground, outer] = solidLayers(model);
    expect([ground.noteIds, outer.id]).toEqual([["out"], "outer"]);
    expect([...outer.noteIds].sort()).toEqual(["hole", "inner", "leaf", "outer", "raised", "words"]);
  });
  it("a slate with nothing in frames is one layer and does not move; an empty one has none", () => {
    const flat = solidLayers(resolveSolids(slate([note("a", 0, 0, 50, 50), note("b", 100, 0, 50, 50)])));
    expect(flat.map(({ id, apart }) => [id, apart])).toEqual([[GROUND_LAYER, [0, 0, 0]]]);
    expect(solidLayers(resolveSolids(slate([])))).toEqual([]);
  });
  it("apart: each over the same middle, with clear air between, and nothing moves at 0", () => {
    const model = resolveSolids(map), at = new Map(model.solids.map((s) => [s.id, s]));
    for (const each of layerShifts(layers, 0).values()) expect(each.map(Math.abs)).toEqual([0, 0, 0]);
    const shifts = layerShifts(layers, 1), spans = layers.map((layer) => {
      const own = layer.solidIds.map((id) => ({ solid: at.get(id)!, by: shifts.get(id)! }));
      expect(new Set(own.map(({ by }) => by.join())).size).toBe(1);
      return [Math.min(...own.map(({ solid, by }) => solid.base + by[2])), Math.max(...own.map(({ solid, by }) => solid.base + solid.thickness + by[2]))];
    });
    spans.slice(1).forEach(([low], i) => expect(low - spans[i][1]).toBeGreaterThan(80));
    const half = layerShifts(layers, 0.5).get("people")!;
    half.forEach((move, i) => expect(move).toBeCloseTo(shifts.get("people")![i] / 2, 9));
    expect(layerShifts(layers, 7).get("people")).toEqual(shifts.get("people"));
  });
});

describe("the outline in words", () => {
  it("tells every layer from the bottom up: names, sizes, what stands on what and what is linked", () => {
    const text = outlineSolids(resolveSolids(fixture("system-in-layers").slate)), lines = text.split("\n");
    expect(lines[0]).toBe("18 parts in 4 layers, 1260 x 1000 x 48 units over all. No real size yet.");
    expect(lines.filter((line) => line.startsWith("Layer"))).toEqual(["Layer 1, the lowest: the ground", "Layer 2: Data", "Layer 3: Services", "Layer 4, the highest: People"]);
    expect(text).toContain("- Web app: 160 x 80 x 40 units, on Services; links to API, Orders; linked from Customer");
    expect(text).toContain("- How an order moves: flat");
    expect(text).not.toMatch(/undefined|NaN|\bAI\b/);
  });
  it("real sizes, holes, raised parts, line labels and names on one line", () => {
    const text = outlineSolids(resolveSolids(slate([
      note("plate", 0, 0, 1000, 500, { solidThickness: 60, text: "Base\nplate" }), note("a", 100, 100, 40, 40, { solidKind: "cut" }), note("b", 200, 100, 40, 40, { solidKind: "cut", solidDepth: 20 }),
      note("arm", 1200, 0, 100, 100, { solidBase: 30, solidThickness: 10, text: "Arm", lines: [link("arm", "plate", "holds up")] }),
    ], { v: 1, mmPerUnit: 0.1, unit: "mm" })));
    expect(text).toContain("- Base plate: 100 x 50 x 6 mm, 2 holes (1 not all the way through); linked from Arm (holds up)");
    expect(text).toContain("- Arm: 10 x 10 x 1 mm, raised 3 mm; links to Base plate (holds up)");
  });
  it("says so when nothing is solid", () => { expect(outlineSolids(resolveSolids(slate([])))).toBe("Nothing on this slate is solid."); });
});
