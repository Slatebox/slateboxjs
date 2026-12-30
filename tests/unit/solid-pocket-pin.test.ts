/**
 * A pin in a pocket: both come out as drawn, in every file and in the check. STEP is read back by OpenCascade, STL and 3MF by a
 * plain reading of what is in them, never by the engine.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { unzipSync } from "fflate";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { OcctKernel } from "occt-wasm";
import { loadKernel, solidEngine } from "../../src/solid";
import { resolveSolids } from "../../src/solid/resolve";
import type { SolidFormat, StoredSlate } from "../../src/solid/types";
import { note, slate as made } from "../fixtures/solid/build.mjs";

let occt: OcctKernel;
beforeAll(async () => { occt = await OcctKernel.init({ wasm: resolve("node_modules/occt-wasm/dist/occt-wasm.wasm") }); });
afterAll(() => occt[Symbol.dispose]());
const wasm = readFileSync(resolve("node_modules/manifold-3d/manifold.wasm"));
const engine = solidEngine({ kernel: () => loadKernel(wasm.buffer.slice(wasm.byteOffset, wasm.byteOffset + wasm.byteLength) as ArrayBuffer) });
const text = (bytes: Uint8Array) => new TextDecoder().decode(bytes), file = async (slate: StoredSlate, format: SolidFormat) => (await engine.write({ slate, format, name: "Part" })).bytes;
const volume = (p: number[][], t: number[]) => { let six = 0; for (let i = 0; i < t.length; i += 3) { const [a, b, c] = [p[t[i]], p[t[i + 1]], p[t[i + 2]]]; six += a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); } return six / 6; };

type Box = [number, number, number, number];
const mm = (v: number) => v * 10;
const at = (id: string, [x, y, w, h]: Box, own: Record<string, unknown> = {}, group = false) => note(id, mm(x), mm(y), mm(w), mm(h), { backgroundColor: "#3f6fb5", ...(group && { groupId: "g" }), ...own });
const plate = (group = false) => at("plate", [0, 0, 40, 40], { solidBase: 0, solidThickness: mm(10) }, group);
const pocket = (deep: number, box: Box = [10, 10, 20, 20], group = false, id = "pocket") => at(id, box, { solidKind: "cut", solidDepth: mm(deep) }, group);
const pin = (own: Record<string, unknown>, group = false, box: Box = [17, 17, 6, 6], id = "pin") => at(id, box, own, group);
const high = (v: number) => ({ solidThickness: mm(v) });
/** Each solid of the STEP file by its volume, foot and top in mm; and all the mm3 in STL, 3MF and the check. */
async function read(nodes: unknown[]) {
  const slate = made(nodes as never) as StoredSlate, shape = occt.importStep(text(await file(slate, "step")));
  expect(occt.isValid(shape)).toBe(true);
  const solids = occt.getSubShapes(shape, "solid").map((one) => { const { zmin, zmax } = occt.getBoundingBox(one); return [occt.getVolume(one), zmin, zmax].map((v) => +v.toFixed(2)); }).sort((a, b) => b[0] - a[0]);
  occt.releaseAll();
  const bytes = await file(slate, "stl"), view = new DataView(bytes.buffer, bytes.byteOffset), p = Array.from({ length: view.getUint32(80, true) * 3 }, (_, i) => [0, 4, 8].map((k) => view.getFloat32(96 + Math.floor(i / 3) * 50 + (i % 3) * 12 + k, true)));
  const three = [...text(unzipSync(await file(slate, "3mf"))["3D/3dmodel.model"]).matchAll(/<object [\s\S]*?<\/object>/g)].reduce((sum, [one]) => sum + volume([...one.matchAll(/<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"/g)].map((m) => m.slice(1).map(Number)), [...one.matchAll(/<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"/g)].flatMap((m) => m.slice(1).map(Number))), 0);
  const { parts, issues } = await engine.check({ slate, for: "cad" });
  for (const all of [volume(p, p.map((_, i) => i)), three, parts.reduce((sum, one) => sum + one.volume, 0)]) expect(all).toBeCloseTo(solids.reduce((sum, [v]) => sum + v, 0), 1);
  return { solids, said: issues.map(({ code }) => code) };
}

describe("a pin in a pocket", () => {
  for (const group of [false, true]) it(`stands on the pocket's floor and leaves it as deep as drawn, ${group ? "in a group" : "loose"}`, async () => {
    // over the surface, and under it; with its base set to the floor by hand it is the same
    expect(await read([plate(group), pocket(4, undefined, group), pin(high(12), group)])).toEqual({ solids: [[14400, 0, 10], [432, 6, 18]], said: [] });
    expect(await read([plate(group), pocket(4, undefined, group), pin(high(3), group)])).toEqual({ solids: [[14400, 0, 10], [108, 6, 9]], said: [] });
    expect(await read([plate(group), pocket(4, undefined, group), pin({ ...high(12), solidBase: mm(6) }, group)])).toEqual({ solids: [[14400, 0, 10], [432, 6, 18]], said: [] });
  });
  it("in a pocket in a pocket stands on the deeper floor, whichever was drawn first", async () => {
    const wide = pocket(4, [8, 8, 24, 24], true, "wide"), inner = pocket(7, [13, 13, 14, 14], true, "inner");
    for (const nodes of [[plate(true), wide, inner, pin(high(12), true)], [pin(high(12), true), inner, wide, plate(true)]]) expect(await read(nodes)).toEqual({ solids: [[13108, 0, 10], [432, 3, 15]], said: [] });
  });
  it("with another on it, or beside another: each keeps its height", async () => {
    expect((await read([plate(), pocket(4), pin(high(5), false, [15, 15, 10, 10]), pin(high(8), false, [17, 17, 6, 6], "top")])).solids).toEqual([[14400, 0, 10], [500, 6, 11], [288, 11, 19]]);
    expect((await read([plate(), pocket(4), pin(high(5), false, [12, 12, 5, 5]), pin(high(8), false, [20, 20, 6, 6], "other")])).solids).toEqual([[14400, 0, 10], [288, 6, 14], [125, 6, 11]]);
  });
  it("in a pocket of a part that stands in a pocket", async () => {
    // plate 10, a 4 deep pocket; in it a block 8 high with a 3 deep pocket of its own, and a pin in that
    expect((await read([plate(), pocket(4, [6, 6, 28, 28]), pin(high(8), false, [10, 10, 20, 20], "block"), pocket(3, [14, 14, 12, 12], false, "own"), pin(high(6))])).solids).toEqual([[16000 - 784 * 4, 0, 10], [3200 - 144 * 3, 6, 14], [216, 11, 17]]);
  });
  it("on a loose sheet over the pocket of a group it lies on the sheet: the pocket is not cut into that", async () => {
    // a cover over a plate with blind holes: what lies on the cover stays over it, and the plate keeps its pocket
    const cover = at("cover", [1, 1, 38, 38], high(2));
    expect((await read([plate(true), pocket(4, undefined, true), cover, pin(high(12))])).solids).toEqual([[14400, 0, 10], [2888, 10, 12], [432, 12, 24]]);
    const { solids } = await read([plate(true), pocket(6, undefined, true), cover, pin(high(3))]);
    expect(solids.map(([, foot, top]) => [foot, top])).toEqual([[0, 10], [10, 12], [12, 15]]);
  });
  it("a thousand pins in a pocket, or hundreds in pockets in each other, take no longer than on a bare plate", () => {
    const time = (nodes: unknown[]) => { const slate = made(nodes as never) as StoredSlate, from = performance.now(); expect(resolveSolids(slate).solids.length).toBeGreaterThan(400); return performance.now() - from; };
    const pins = (count: number) => Array.from({ length: count }, (_, i) => pin({ ...high(12), shape: "circle" }, false, [5 + (i % 40) * 0.7, 5 + Math.floor(i / 40) * 0.7, 0.5, 0.5], `pin${i}`));
    for (const [count, holes] of [[1000, [pocket(4, [3, 3, 34, 34])]], [500, Array.from({ length: 30 }, (_, i) => pocket(1 + i * 0.2, [4.9 - i * 0.1, 4.9 - i * 0.1, 30 + i * 0.2, 30 + i * 0.2], false, `pocket${i}`))]] as const) expect(time([plate(), ...holes, ...pins(count)])).toBeLessThan(4000);
  });
  it("what a hole is meant for is cut as before", () => {
    const seen = (nodes: unknown[]) => { const { solids, cuts } = resolveSolids(made(nodes as never) as StoredSlate); return [Object.fromEntries(solids.map(({ id, base, thickness }) => [id, [base, base + thickness]])), ...cuts.map(({ solidIds }) => solidIds)]; };
    // a hole in a boss; one that goes through; one grouped with the boss alone; the seat for a lid over a wall and the post beside it
    expect(seen([plate(), at("boss", [10, 10, 20, 20], high(8)), pocket(4, [15, 15, 5, 5])])).toEqual([{ plate: [0, 100], boss: [100, 180] }, ["boss"]]);
    expect(seen([plate(true), at("through", [10, 10, 20, 20], { solidKind: "cut" }, true), pin(high(12), true)])).toEqual([{ plate: [0, 100] }, ["pin", "plate"]]);
    expect(seen([plate(), pocket(4, undefined, true), pin(high(12), true)])).toEqual([{ plate: [0, 100], pin: [100, 220] }, ["pin"]]);
    expect(seen([plate(true), at("wall", [0, 0, 40, 3], high(20), true), pocket(3, [1, 1, 38, 38], true), pin(high(19), true)])).toEqual([{ plate: [0, 100], wall: [100, 300], pin: [100, 290] }, ["pin", "wall"]]);
  });
});
