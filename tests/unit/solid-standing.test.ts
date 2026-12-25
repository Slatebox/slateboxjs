// A note stands as the body its drawing shows, or as the one somebody chose, in the view's model and in every file alike
// (src/solid/standing.ts). The numbers are worked out here by hand: a cylinder's volume is pi r r h.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { applyPlanToJSON } from "../../src/operations";
import { getShapeNames } from "../../src/core/ShapeRegistry";
import { checkSolids } from "../../src/solid/check";
import { loopBounds, regionArea } from "../../src/solid/geom";
import { meshSolid } from "../../src/solid/mesh";
import { resolveSolids } from "../../src/solid/resolve";
import type { Solid, SolidMesh, StoredSlate } from "../../src/solid/types";
import { volumeOf } from "../../src/solid/volume";
import { rescaleOperations } from "../../src/solid/write/rescale";
import { writeSolids } from "../../src/solid/write";
import { note, slate as slateOf } from "../fixtures/solid/build.mjs";
import { DRAWN, FLAT } from "../fixtures/solid/drawings";
import { CASES, filesOf, ROUND } from "../fixtures/solid/released.mjs";
import released from "../fixtures/solid/released.json";
import { line } from "../harness/solid-view/slates";

const free = (...notes: any[]) => slateOf(notes, null) as StoredSlate, MM = { v: 1, mmPerUnit: 1, unit: "mm" };
const real = (...notes: any[]) => slateOf(notes, MM) as StoredSlate;
const solid = (slate: StoredSlate, id = "a") => resolveSolids(slate).solids.find((each) => each.id === id)!;
const box = ({ regions }: Solid) => { const { min, max } = loopBounds(regions.map(({ outer }) => outer))!; return [...min, ...max]; };
const cylinder = (id = "a", x = 0, y = 0, w = 100, h = 130, more = {}) => note(id, x, y, w, h, { shape: DRAWN.cylinder, ...more });
/** How high the drawing says it is: seen from the angle its lid is drawn at. */
const drawnHigh = (w: number, h: number, lid: number) => (h - 2 * lid * h) / Math.cos(Math.asin((lid * h) / (w / 2)));
/** Volume of a closed mesh; fails when an edge is not in two triangles, once each way. */
function volume({ positions: at, indices }: SolidMesh) {
  const edges = new Map<string, number>();
  let sum = 0;
  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [indices[t], indices[t + 1], indices[t + 2]], p = (i: number) => [at[3 * i], at[3 * i + 1], at[3 * i + 2]], [u, v, w] = [p(a), p(b), p(c)];
    for (const [i, k] of [[a, b], [b, c], [c, a]]) edges.set(`${i} ${k}`, (edges.get(`${i} ${k}`) ?? 0) + 1);
    sum += (u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0])) / 6;
  }
  for (const [key, count] of edges) { expect(count).toBe(1); expect(edges.get(key.split(" ").reverse().join(" "))).toBe(1); }
  return sum;
}

describe("a drawing of a body", () => {
  it("is a cylinder as high as it is drawn, round, with the short side across, in the middle of the note", () => {
    for (const [w, h] of [[100, 130], [170, 130], [93.5, 120.5]]) {
      const s = solid(free(cylinder("a", 40, 20, w, h))), d = Math.min(w, h);
      expect(s.body).toMatchObject({ kind: "cylinder", chosen: false });
      expect(s.thickness).toBeCloseTo(drawnHigh(w, h, 0.14), 6);
      expect(regionArea(s.regions[0])).toBeCloseTo((Math.PI * d * d) / 4, 6);
      const [x0, , x1] = box(s);
      expect([x0, x1]).toEqual([expect.closeTo(40 + (w - d) / 2, 6), expect.closeTo(40 + (w + d) / 2, 6)]);
      expect(s.regions[0].outer.every(({ k }) => k === "A")).toBe(true);
    }
  });
  it("is a low cylinder for a cache, and a box for a deployment node", () => {
    const low = solid(free(note("a", 0, 0, 190, 110, { shape: DRAWN.disk })));
    expect(low.body?.kind).toBe("cylinder");
    expect(low.thickness).toBeCloseTo(drawnHigh(190, 110, 0.2), 6);
    const node = solid(free(note("a", 10, 20, 140, 120, { shape: DRAWN.node })));
    expect(node).toMatchObject({ body: { kind: "box", chosen: false }, base: 0 });
    expect(node.thickness).toBeCloseTo(96, 6);
    expect(box(node)).toEqual([10, -140, 150, -20]);
  });
  it("is the same turned, stretched and with a space before its path", () => {
    const turned = solid(free(cylinder("a", 0, 0, 100, 130, { turn: 90 }))), plain = solid(free(cylinder()));
    expect(turned.thickness).toBeCloseTo(plain.thickness, 6);
    expect(box(turned).map((v) => +v.toFixed(6))).toEqual(box(plain).map((v) => +v.toFixed(6)));
    expect(solid(free(note("a", 0, 0, 100, 130, { shape: ` ${DRAWN.cylinder}` }))).body?.kind).toBe("cylinder");
  });
  it("is not what a flat figure is, nor what comes in a later step, nor any shape of the engine's own", () => {
    for (const [name, shape] of Object.entries(FLAT)) expect([name, solid(free(note("a", 0, 0, 120, 100, { shape }))).body]).toEqual([name, undefined]);
    const names = getShapeNames();
    expect(names.length).toBeGreaterThan(12);
    for (const shape of names) expect([shape, solid(free(note("a", 0, 0, 120, 100, { shape })))?.body]).toEqual([shape, undefined]);
  });
  it("is round however wide it lies", () => {
    for (const w of [250, 260, 500]) {
      const s = solid(free(cylinder("a", 0, 0, w, 100)));
      expect(s.body?.kind).toBe("cylinder");
      expect(box(s)).toEqual([w / 2 - 50, -100, w / 2 + 50, 0].map((v) => expect.closeTo(v, 6)));
      expect(s.thickness).toBeCloseTo(drawnHigh(w, 100, 0.14), 6);
    }
  });
});

describe("what keeps the outline", () => {
  const kept = (slate: StoredSlate) => { const s = solid(slate); return [s.body?.kind, s.keeps?.why, s.thickness]; };
  it("a real size; a hole or words that go past its round foot; an icon on its own group's note", () => {
    expect(kept(real(cylinder()))).toEqual([undefined, "size", 40]);
    expect(kept(free(cylinder(), note("hole", 40, 4, 20, 20, { solidKind: "cut" })))).toEqual([undefined, "hole", 40]);
    expect(kept(free(cylinder(), note("on", 30, 4, 40, 30, { text: "Hi" })))).toEqual([undefined, "card", 8]);
    expect(kept(free(note("frame", -50, -50, 300, 300, { groupId: "g" }), cylinder("a", 0, 0, 100, 130, { groupId: "g" })))).toEqual([undefined, "card", 4]);
  });
  it("nothing else on a slate without a real size: with a thickness of its own or the slate's it is a round body that high", () => {
    for (const [slate, high] of [[free(cylinder("a", 0, 0, 170, 130, { solidThickness: 12 })), 12], [slateOf([cylinder("a", 0, 0, 170, 130)], { v: 1, thickness: 25 }) as StoredSlate, 25]] as const) {
      const s = solid(slate);
      expect([s.body?.kind, s.body?.chosen, s.keeps, s.thickness]).toEqual(["cylinder", false, undefined, high]);
      expect(volumeOf(s)).toBeCloseTo(Math.PI * 65 * 65 * high, 3);
    }
  });
  it("nor a hole or words that its foot can hold: the one goes through it, the others lie on its lid", () => {
    const high = drawnHigh(100, 130, 0.14), holed = solid(free(cylinder(), note("hole", 40, 55, 20, 20, { solidKind: "cut", shape: "circle" })));
    expect(holed.body?.kind).toBe("cylinder");
    expect(volumeOf(holed)).toBeCloseTo((Math.PI * 2500 - Math.PI * 100) * high, 3);
    const { solids } = resolveSolids(free(cylinder(), note("on", 30, 50, 40, 30, { text: "Hi" })));
    expect(solids.map(({ id, body, base }) => [id, body?.kind, base])).toEqual([["a", "cylinder", 0], ["on", undefined, solids[0].thickness]]);
  });
  it("but a bare icon on it does not, and lies on its lid", () => {
    const { solids } = resolveSolids(free(cylinder("a", 0, 0, 100, 130, { groupId: "g" }), note("icon", 40, 50, 20, 20, { groupId: "g" })));
    expect(solids.map(({ id, body, base }) => [id, body?.kind, base])).toEqual([["a", "cylinder", 0], ["icon", undefined, solids[0].thickness]]);
  });
  it("not a real size that is only asked about: the file is what is seen", () => {
    expect(resolveSolids(free(cylinder()), { space: { mmPerUnit: 1 } }).solids[0]).toMatchObject({ body: { kind: "cylinder" }, thickness: solid(free(cylinder())).thickness });
  });
  it("a real size leaves the slate's model as it was before there were bodies", () => {
    const { keeps, ...rest } = solid(real(cylinder()));
    expect(keeps?.form).toBe("cylinder");
    expect(rest.regions[0].outer.some(({ k }) => k === "L")).toBe(true);
    expect(rest.thickness).toBe(40);
  });
});

describe("a body somebody chose", () => {
  it("stands with a real size, a thickness, a hole and a card's load", () => {
    const form = { solidForm: "cylinder" }, high = drawnHigh(100, 130, 0.14);
    expect(solid(real(cylinder("a", 0, 0, 100, 130, form)))).toMatchObject({ body: { kind: "cylinder", chosen: true }, thickness: expect.closeTo(high, 6) });
    expect(solid(real(cylinder("a", 0, 0, 100, 130, { ...form, solidThickness: 12 })))).toMatchObject({ body: { kind: "cylinder" }, thickness: 12 });
    expect(solid(free(cylinder("a", 0, 0, 100, 130, form), note("on", 30, 50, 40, 30, { text: "Hi" })))).toMatchObject({ body: { kind: "cylinder" }, thickness: expect.closeTo(high, 6) });
    const holed = solid(real(cylinder("a", 0, 0, 100, 130, form), note("hole", 40, 55, 20, 20, { solidKind: "cut", shape: "circle" })));
    expect(volumeOf(holed)).toBeCloseTo((Math.PI * 2500 - Math.PI * 100) * high, 3);
  });
  it("leaves a gear its teeth and a star its points: a talk's word for them does not make them a round post", () => {
    const gear = `M${Array.from({ length: 32 }, (_, i) => { const r = i % 4 < 2 ? 50 : 38, t = (i * Math.PI) / 16; return `${50 + r * Math.cos(t)} ${50 + r * Math.sin(t)}`; }).join("L")}Z`;
    for (const shape of [gear, "star", FLAT.cloud]) {
      const plain = solid(free(note("a", 0, 0, 120, 120, { shape }))), talk = solid(free(note("a", 0, 0, 120, 120, { shape, solidForm: "cylinder metal" })));
      expect([talk.body, talk.thickness, talk.regions]).toEqual([undefined, plain.thickness, plain.regions]);
    }
    for (const shape of ["circle", "ellipse", "hexagon", "roundedrectangle"]) expect([shape, solid(free(note("a", 0, 0, 120, 120, { shape, solidForm: "cylinder" }))).body?.kind]).toEqual([shape, "cylinder"]);
  });
  it("is a cylinder or a box on a plain outline, and slab is the flat outline of a drawn one", () => {
    expect(solid(free(note("a", 0, 0, 160, 90, { solidForm: "cylinder glass" })))).toMatchObject({ body: { kind: "cylinder", chosen: true }, thickness: 90 });
    expect(solid(free(note("a", 0, 0, 160, 90, { shape: "triangle", solidForm: "box" })))).toMatchObject({ body: { kind: "box", chosen: true }, thickness: 90 });
    for (const solidForm of ["slab", "ball", "slab glass"]) { const s = solid(free(cylinder("a", 0, 0, 100, 130, { solidForm }))); expect([s.body, s.keeps, s.thickness]).toEqual([undefined, undefined, 40]); }
    expect(solid(free(cylinder("a", 0, 0, 100, 130, { solidForm: "glass" }))).body).toMatchObject({ chosen: false });
  });
});

describe("the older word for a cylinder", () => {
  // It was for a talk only, and what chose it said that files keep the flat outline.
  it("gives no file and no slate with a real size another body", () => {
    for (const shape of ["rectangle", "circle", DRAWN.node, DRAWN.cylinder]) for (const solidForm of ["drum", "drum metal"]) {
      const s = solid(real(note("a", 0, 0, 120, 100, { shape, solidForm }))), plain = solid(real(note("a", 0, 0, 120, 100, { shape })));
      expect([shape, s.body, s.thickness, s.regions]).toEqual([shape, undefined, plain.thickness, plain.regions]);
    }
    expect(solid(free(note("a", 0, 0, 120, 100, { solidForm: "drum" }))).body).toBeUndefined();
  });
  it("leaves a drawn cylinder what it is by itself, and gives way to a new choice", () => {
    const s = solid(free(cylinder("a", 0, 0, 100, 130, { solidForm: "drum glass" })));
    expect([s.body?.kind, s.body?.chosen, s.body?.form]).toEqual(["cylinder", false, "cylinder glass"]);
    expect(solid(real(cylinder("a", 0, 0, 100, 130, { solidForm: "drum glass" }))).keeps).toEqual({ kind: "cylinder", why: "size", form: "cylinder glass" });
  });
});

describe("files of slates people have", () => {
  it.each(Object.keys(CASES))("%s: as the released engine made them", async (name) => {
    const engine = { resolveSolids, checkSolids, writeSolids } as any;
    expect(await filesOf(engine, (CASES as any)[name])).toEqual((released as any)[name]);
  });
  it.each(Object.keys(ROUND))("%s: round, for nobody gave that slate a real size", async (name) => {
    const { parts } = await filesOf({ resolveSolids, checkSolids, writeSolids } as any, (ROUND as any)[name]);
    expect(parts).toEqual([{ name: "A", size: [100, 100, 12], volume: Math.round(Math.PI * 2500 * 12) }]);
  });
});

describe("lines", () => {
  const joined = (at: any, more: any = {}) => resolveSolids(free(at, cylinder("db", 300, 0, 170, 130), ...(more.notes ?? []))).lines[0];
  it("run on to the foot, the way they were going, and their heads with them", () => {
    const { path, heads } = joined(note("a", 0, 35, 100, 60, { lines: [line("a", "db", { lineType: "straight" })] })), end = path[path.length - 1].b, tip = heads[0][0];
    expect(Math.hypot(tip[0] - 385, tip[1] + 65)).toBeCloseTo(65, 0);
    expect(end[1]).toBeCloseTo(-65, 0);
    expect(end[0]).toBeGreaterThan(300);
  });
  it("end where they did at a note that is no body", () => {
    const slate = free(note("a", 0, 35, 100, 60, { lines: [line("a", "b")] }), note("b", 300, 0, 170, 130)), old = resolveSolids(slate).lines[0];
    expect(Math.max(...old.heads[0].map(([x]) => x))).toBeLessThanOrEqual(301);
  });
  it("from a body begin at its foot", () => {
    const { path: [first] } = resolveSolids(free(cylinder("db", 0, 0, 170, 130, { lines: [line("db", "b", { lineType: "straight" })] }), note("b", 400, 35, 100, 60))).lines[0];
    expect(Math.hypot(first.a[0] - 85, first.a[1] + 65)).toBeCloseTo(65, 0);
  });
});

describe("files hold what is seen", () => {
  const post = () => real(cylinder("a", 0, 0, 100, 130, { solidForm: "cylinder" })), high = drawnHigh(100, 130, 0.14), exact = Math.PI * 2500 * high;
  it("a closed mesh and a check with pi r r h", () => {
    const model = resolveSolids(post()), [s] = model.solids;
    expect(volumeOf(s)).toBeCloseTo(exact, 3);
    expect(Math.abs(volume(meshSolid(model, s)) / exact - 1)).toBeLessThan(1e-3);
    const { parts: [part] } = checkSolids(model, { for: "cad" });
    expect(part).toMatchObject({ shape: "cylinder", size: { x: expect.closeTo(100, 6), y: expect.closeTo(100, 6), z: expect.closeTo(high, 6) } });
    expect(part.stands).toBeUndefined();
  });
  it("a STEP file with a true cylinder of radius 50, and every other format is made", async () => {
    const model = resolveSolids(post()), text = new TextDecoder().decode((await writeSolids(model, { format: "step", name: "Post" })).bytes);
    expect([...text.matchAll(/CYLINDRICAL_SURFACE\('',#\d+,([\d.]+)/g)].map(([, r]) => Number(r))).toEqual(expect.arrayContaining([50]));
    for (const format of ["dxf", "svg", "3mf", "stl", "glb", "obj", "usdz"] as const) expect((await writeSolids(model, { format, name: "Post" })).bytes.length).toBeGreaterThan(200);
  });
  it("a box with six level sides", () => {
    const model = resolveSolids(real(note("a", 0, 0, 100, 100, { shape: DRAWN.node, solidForm: "box" })));
    expect(volumeOf(model.solids[0])).toBeCloseTo(800000, 3);
    expect(volume(meshSolid(model, model.solids[0]))).toBeCloseTo(800000, 0);
  });
  it("the check says why a drawn cylinder is flat, and what it says makes it stand", () => {
    const slate = real(cylinder("a", 0, 0, 100, 130, { solidForm: "metal" })), { parts: [part] } = checkSolids(resolveSolids(slate), { for: "cad" });
    expect(part).toMatchObject({ shape: "outline", stands: { shape: "cylinder", message: "It is drawn as a cylinder, but keeps its flat outline because the slate has a real size." } });
    const { slate: after } = applyPlanToJSON(slate as any, { message: "Stand it up", operations: part.stands!.operations } as any) as any;
    expect((after ?? slate).nodes[0].options.solidForm).toBe("cylinder metal");
    expect(checkSolids(resolveSolids(after ?? slate), { for: "cad" }).parts[0].shape).toBe("cylinder");
  });
  it("nobody has set the height of a cylinder, and the thickness of a plate", () => {
    const { issues } = checkSolids(resolveSolids(real(cylinder("a", 0, 0, 100, 130, { solidForm: "cylinder", text: "Post" }), note("b", 300, 0, 80, 80, { text: "Plate" }))), { for: "cad" });
    expect(issues.filter(({ code }) => code === "thickness_automatic").map(({ message }) => message.split(".")[0])).toEqual([expect.stringMatching(/^Nobody has set the thickness of .*Plate/), expect.stringMatching(/^Nobody has set the height of .*Post/)]);
  });
});

describe("a chosen body in a file", () => {
  const look = (slate: StoredSlate) => checkSolids(resolveSolids(slate), { for: "print" }).issues.filter(({ code }) => code === "shape_chosen");
  const plate = (more: any = {}) => real(note("a", 0, 0, 300, 120, { text: "Plate", solidThickness: 10, solidForm: "cylinder metal", ...more }), note("bore", 20, 20, 20, 20, { shape: "circle", solidKind: "cut" }));
  it("is said before anything else that changes the file, with the hole that falls away and a way back", () => {
    const slate = plate(), { issues } = checkSolids(resolveSolids(slate), { for: "print" }), [said, ...more] = look(slate);
    expect(issues.find(({ level }) => level === "warn")).toEqual(said);
    expect(more).toEqual([]);
    expect(issues.filter(({ noteIds }) => noteIds.includes("bore")).map(({ message }) => message)).toEqual([expect.stringMatching(/^The hole bore cuts nothing: no solid is under it\./)]);
    expect(said.message).toBe("This file does not keep the flat outline of “Plate” (a cylinder, 120 mm × 120 mm × 10 mm).");
    // In real millimeters, whatever a unit is.
    const half = plate(); (half.options as any).space3d = { ...MM, mmPerUnit: 0.5 };
    expect(look(half)[0].message).toBe("This file does not keep the flat outline of “Plate” (a cylinder, 60 mm × 60 mm × 5 mm).");
    expect(said).toMatchObject({ level: "warn", noteIds: ["a"], fix: { label: "Flat outline", operations: [{ kind: "update_nodes", target: { ids: ["a"] }, changes: { solid: { form: "slab metal" } } }] } });
    const { slate: after } = applyPlanToJSON(slate as any, { message: "Flat outline", operations: said.fix!.operations } as any) as any;
    expect(look(after)).toEqual([]);
    expect(regionArea(resolveSolids(after).solids[0].regions[0])).toBeCloseTo(36000 - Math.PI * 100, 0);
  });
  it("is said without a hole too, and once for many", () => {
    const [one] = look(real(cylinder("a", 0, 0, 100, 130, { solidForm: "cylinder", text: "Post" })));
    expect(one.message).toBe("This file does not keep the flat outline of “Post” (a cylinder, 100 mm × 100 mm × 93.63 mm).".replace("93.63", String(+drawnHigh(100, 130, 0.14).toFixed(2))));
    const many = look(real(...["a", "b", "c"].map((id, i) => cylinder(id, 200 * i, 0, 100, 130, { solidForm: i ? "cylinder" : "cylinder metal", text: id }))));
    expect(many.map(({ message, fix }) => [message, fix!.operations.length])).toEqual([[expect.stringMatching(/^This file does not keep the flat outline of “a” \(a cylinder, .*\), “b” \(.*\) and “c” \(.*\)\.$/), 2]]);
    // One press for all of them, however many: a plan holds 50 changes.
    const [all] = look(real(...Array.from({ length: 60 }, (_, i) => cylinder(`n${i}`, 200 * i, 0, 100, 130, { solidForm: "cylinder" }))));
    expect(all.fix!.operations).toHaveLength(1);
    expect((all.fix!.operations[0] as any).target.ids).toHaveLength(60);
  });
  it("is not said of a body its drawing shows, of a flat outline, nor of the older word", () => {
    for (const slate of [free(cylinder()), real(cylinder()), plate({ solidForm: "slab" }), plate({ solidForm: "drum metal" }), free(cylinder("a", 0, 0, 100, 130, { solidForm: "cylinder" }))]) expect(look(slate)).toEqual([]);
    // A box over a note that is one already changes nothing; a plate made round does, with a real size or without.
    expect(look(real(note("a", 0, 0, 100, 60, { solidForm: "box", solidThickness: 10 })))).toEqual([]);
    const slate = plate(); (slate.options as any).space3d = null;
    expect(look(slate)).toHaveLength(1);
  });
});

describe("a first real size", () => {
  it("writes down the bodies that stand, so that none of them falls flat", () => {
    const slate = free(cylinder("a", 0, 0, 100, 130, { solidForm: "metal" }), cylinder("b", 300), note("c", 600, 0, 90, 90), cylinder("d", 800, 0, 100, 130, { solidForm: "slab" })), before = resolveSolids(slate).solids.map(({ id, thickness, body }) => [id, thickness, body?.kind]);
    const operations = rescaleOperations(slate, MM as any, { keep: "proportions" });
    expect(operations.slice(1)).toEqual([{ kind: "update_nodes", target: { ids: ["a"] }, changes: { solid: { form: "cylinder metal" } } }, { kind: "update_nodes", target: { ids: ["b"] }, changes: { solid: { form: "cylinder" } } }]);
    const after = structuredClone(slate) as any; after.options.space3d = MM; for (const { target, changes } of operations.slice(1) as any[]) for (const id of target.ids) after.nodes.find((n: any) => n.options.id === id).options.solidForm = changes.solid.form;
    expect(resolveSolids(after).solids.map(({ id, thickness, body }) => [id, thickness, body?.kind])).toEqual(before);
    // Another size later: nothing more to write.
    expect(rescaleOperations(real(cylinder()), { ...MM, mmPerUnit: 2 } as any, { keep: "proportions" })).toHaveLength(1);
  });
});

it("the words a plan takes are the ones the rules know", async () => {
  const { BODIES } = await import("../../src/solid/body"), { FORM_WORDS } = await import("../../src/operations/keys/solid");
  expect(FORM_WORDS[0].split(", ")).toEqual([...BODIES]);
  expect(readFileSync("src/solid/body.ts", "utf8")).not.toMatch(/^import/m);
});

describe("drawn bodies in one group", () => {
  const two = (x: number, y = 0) => resolveSolids(free(cylinder("a", 0, 0, 100, 130, { groupId: "g" }), cylinder("b", x, y, 100, 130, { groupId: "g" }))).solids.map(({ id, body }) => [id, body?.kind]);
  it("stand each by itself, side by side too, and are one outline only where they lie over each other", () => {
    for (const [x, y] of [[300, 0], [100, 0], [0, 130]]) expect(two(x, y)).toEqual([["a", "cylinder"], ["b", "cylinder"]]);
    expect(two(40)).toHaveLength(1);
  });
});
