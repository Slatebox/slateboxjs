/** Every fixture as closed meshes whose volumes are the calculated ones, and the kernel that lets go of what it made. */
import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import { auditMesh } from "../../src/solid/audit";
import { countBodies } from "../../src/solid/write/bodies";
import { loadKernel } from "../../src/solid/kernel";
import { meshSolid } from "../../src/solid/mesh";
import { meshSolids } from "../../src/solid/meshes";
import { mergeSolids, needsKernel } from "../../src/solid/write/merge";
import { triangulate } from "../../src/solid/triangulate";
import type { Kernel, Loop, P, SolidModel } from "../../src/solid/types";
import { box, circle, model as modelOf, oval, region, solid } from "../fixtures/solid/build.mjs";
import { fixture, solidFixtures, unresolvedModel } from "../fixtures/solid/index.mjs";

let kernel: Kernel;
/** The kernel's own memory, seen from outside: the one honest witness that its objects are freed. */
const memories: WebAssembly.Memory[] = [];
beforeAll(async () => {
  const start = WebAssembly.instantiate;
  (WebAssembly as any).instantiate = async (...args: any[]) => {
    const made: any = await (start as any)(...args);
    for (const one of Object.values((made.instance ?? made).exports)) if (one instanceof WebAssembly.Memory) memories.push(one);
    return made;
  };
  try {
    const file = readFileSync("node_modules/manifold-3d/manifold.wasm");
    kernel = await loadKernel(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer);
  } finally { WebAssembly.instantiate = start; }
});

const MM = 0.02;
/** The most a mesh's volume may be off: every curve's length, times how far a side may be from it, times the height. */
function slack(model: SolidModel, id: string): number {
  const one = model.solids.find((s) => s.id === id)!, tolerance = MM / (model.space.mmPerUnit ?? 0.2);
  const length = (loop: Loop) => loop.reduce((sum, s) => sum + (s.k === "L" ? 0 : s.k === "A" ? 2 * Math.PI * s.r : s.k === "E" ? 2 * Math.PI * Math.max(s.rx, s.ry) : 3000), 0);
  const curved = [...one.regions, ...one.pockets.map((p) => p.region), ...one.crossCuts.map((c) => c.region)].reduce((sum, r) => sum + [r.outer, ...r.holes].reduce((all, loop) => all + length(loop), 0), 0);
  return curved * tolerance * one.thickness + 1e-6 * one.thickness * 1e3;
}

describe("meshes of the fixtures", () => {
  for (const f of solidFixtures()) for (const [kind, model] of [["", f.model], ...(f.unresolved ? [[", unresolved", unresolvedModel(f)]] : [])] as Array<[string, SolidModel]>) {
    it(f.id + kind, () => {
      const meshes = model.solids.map((one) => meshSolid(model, one, { toleranceMm: MM, kernel }));
      expect(meshes.map((mesh) => [mesh.id, mesh.name, mesh.color])).toEqual(model.solids.map((one) => [one.id, one.name, one.color]));
      const { min, max } = model.bounds, seen = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
      meshes.forEach((mesh, i) => {
        const audit = auditMesh(mesh), { base, thickness } = model.solids[i];
        expect([mesh.id, audit.ok, audit.badEdges]).toEqual([mesh.id, true, 0]);
        expect(Math.abs(audit.volume - f.volumes[mesh.id]), mesh.id).toBeLessThanOrEqual(slack(model, mesh.id));
        for (let v = 0; v < mesh.positions.length; v++) { seen.min[v % 3] = Math.min(seen.min[v % 3], mesh.positions[v]); seen.max[v % 3] = Math.max(seen.max[v % 3], mesh.positions[v]); }
        expect(mesh.top[1]).toBeGreaterThan(0);
        for (let t = mesh.top[0]; t < mesh.top[0] + mesh.top[1]; t++) expect(mesh.positions[mesh.indices[t] * 3 + 2]).toBeCloseTo(base + thickness, 6);
        expect(mesh.edges.length % 2).toBe(0);
      });
      if (meshes.length) for (let axis = 0; axis < 3; axis++) {
        expect(Math.abs(seen.min[axis] - min[axis])).toBeLessThanOrEqual(0.21);
        expect(Math.abs(seen.max[axis] - max[axis])).toBeLessThanOrEqual(0.21);
      }
      // Together: nothing counted twice, however the solids overlap.
      const together = meshSolids(model, { toleranceMm: MM, kernel }), sum = together.reduce((all, mesh) => all + (mesh.indices.length ? auditMesh(mesh).volume : 0), 0);
      const room = model.solids.reduce((all, one) => all + slack(model, one.id), 0);
      expect(Math.abs(sum - f.volume)).toBeLessThanOrEqual(room);
      if (model.solids.length) {
        const merged = mergeSolids(model, { toleranceMm: MM, kernel });
        expect(auditMesh(merged)).toMatchObject({ ok: true, badEdges: 0 });
        expect(Math.abs(auditMesh(merged).volume - f.volume)).toBeLessThanOrEqual(room);
        expect(countBodies(merged)).toBe(f.bodies);
      }
      expect(kernel.live()).toBe(0);
    }, 30_000);
  }

  it("asks for the kernel exactly when a model needs it", () => {
    const needing = solidFixtures().filter((f) => needsKernel(f.model)).map((f) => f.id);
    expect(needing).toEqual(["l-from-two-ungrouped", "oval-hole-across-edge"]);
    for (const f of solidFixtures().filter((one) => one.unresolved)) expect(needsKernel(unresolvedModel(f)), f.id).toBe(true);
    for (const f of solidFixtures()) if (needsKernel(f.model)) expect(() => meshSolids(f.model)).toThrow(/needs the 3D kernel/); else meshSolids(f.model);
    expect(needsKernel(fixture("boss-on-plate").model, { format: "stl" })).toBe(true);
    expect(needsKernel(fixture("artwork-two-colors").model, { format: "stl" })).toBe(true);
    expect(needsKernel(fixture("notes-1500").model, { format: "stl" })).toBe(false);
  });

  it("gives the place two solids share to the one painted later", () => {
    const { model, volumes } = fixture("l-from-two-ungrouped"), [arm, leg] = meshSolids(model, { kernel });
    expect(auditMesh(arm).volume).toBeCloseTo((1200 * 300 - 300 * 200) * 30, 3);
    expect(auditMesh(leg).volume).toBeCloseTo(volumes.leg, 3);
  });

  it("comes closer to a curve as the tolerance falls", () => {
    const { model, volume } = fixture("bezier-blob"), off = [1, 0.1, 0.01].map((toleranceMm) => Math.abs(auditMesh(meshSolids(model, { toleranceMm })[0]).volume - volume) / volume);
    expect(off[0]).toBeLessThan(0.05);
    expect(off[1]).toBeLessThan(off[0] / 5);
    expect(off[2]).toBeLessThan(off[1] / 5);
    // Two thirds of the outline's length times the tolerance.
    expect(off[2]).toBeLessThan(3e-4);
  });

  it("draws a line where faces meet and not along a curve", () => {
    const [mesh] = meshSolids(fixture("boss-on-plate").model), upright = [];
    for (let e = 0; e < mesh.edges.length; e += 2) if (mesh.positions[mesh.edges[e] * 3 + 2] !== mesh.positions[mesh.edges[e + 1] * 3 + 2]) upright.push(e);
    expect(upright).toEqual([]);
    const plate = meshSolids(fixture("boss-on-plate").model)[1];
    expect(plate.edges.length / 2).toBe(12);
  });
});

describe("solids that overlap", () => {
  it("counts no place twice when a part's own outlines overlap too", () => {
    // Where both outlines of `a` lie, `b` lies as well: taken together they are one square.
    const a = [region(box(0, 0, 100, 100)), region(box(20, 20, 100, 60))], b = [region(box(30, 30, 40, 40))];
    const model = modelOf({ solids: [solid("a", a), solid("b", b, { base: 10 })] });
    expect(needsKernel(model)).toBe(true);
    const [left, own] = meshSolids(model, { kernel }).map((mesh) => auditMesh(mesh).volume);
    expect(own).toBeCloseTo(1600 * 30, 3);
    expect(left).toBeCloseTo((10000 + 20 * 60) * 30 - 1600 * 20, 3);
  });
});

describe("pits and holes", () => {
  const plate = box(0, 0, 400, 300);
  const made = (more: any, cuts: any[] = []) => modelOf({ solids: [solid("p", [region(plate)], more)], cuts });
  const volumeOf = (model: SolidModel, use?: Kernel) => { const mesh = meshSolids(model, { kernel: use })[0], audit = auditMesh(mesh); expect(audit.ok).toBe(true); return audit.volume; };

  it("a through hole in a pocket, whether the pocket names it or not", () => {
    const hole = box(180, 130, 40, 40), pit = box(100, 100, 200, 100), volume = (400 * 300 - 1600) * 30 - (200 * 100 - 1600) * 10;
    for (const regionOfPit of [region(pit), region(pit, hole)]) {
      expect(volumeOf(made({ regions: [region(plate, hole)], pockets: [{ noteId: "q", region: regionOfPit, depth: 10 }] }))).toBeCloseTo(volume, 3);
    }
  });
  it("an island in a pocket, and a pocket in a pocket", () => {
    expect(volumeOf(made({ pockets: [{ noteId: "q", region: region(box(100, 100, 200, 100), box(150, 120, 50, 50)), depth: 10 }] }))).toBeCloseTo((400 * 300 * 30) - (200 * 100 - 2500) * 10, 3);
    expect(volumeOf(made({ pockets: [{ noteId: "q", region: region(box(100, 100, 200, 100)), depth: 10 }, { noteId: "r", region: region(box(150, 120, 50, 50)), depth: 20 }] }))).toBeCloseTo((400 * 300 * 30) - 200 * 100 * 10 - 2500 * 10, 3);
  });
  it("a pocket over the edge, cut by its whole outline and with no fin left", () => {
    const left = region(box(300, 100, 100, 100)), whole = region(box(300, 100, 200, 100));
    const model = made({ pockets: [{ noteId: "q", region: left, depth: 10 }] }, [{ noteId: "q", regions: [whole], depth: 10, solidIds: ["p"] }]);
    expect(needsKernel(model)).toBe(true);
    expect(volumeOf(model, kernel)).toBeCloseTo((400 * 300 * 30) - 100 * 100 * 10, 3);
    expect(countBodies(meshSolids(model, { kernel })[0])).toBe(1);
  });
  it("a hole that touches the outline at one point", () => {
    const model = made({ regions: [region(plate, circle(50, 150, 50))] });
    expect(Math.abs(volumeOf(model, kernel) - (400 * 300 - Math.PI * 2500) * 30)).toBeLessThan(2 * Math.PI * 50 * 0.2 * 30);
  });
  it("a part that a cut leaves in two pieces", () => {
    const model = made({ crossCuts: [{ noteId: "c", region: region(box(190, -10, 20, 320)), z0: 0, z1: 30 }] }), [mesh] = meshSolids(model, { kernel });
    expect(auditMesh(mesh).volume).toBeCloseTo((400 - 20) * 300 * 30, 3);
    expect(countBodies(mesh)).toBe(2);
  });
  it("a solid with nothing left of it has no triangles", () => {
    const model = modelOf({ solids: [solid("in", [region(box(100, 100, 50, 50))]), solid("p", [region(plate)])] }), meshes = meshSolids(model, { kernel });
    expect(meshes.map((mesh) => mesh.indices.length > 0)).toEqual([false, true]);
  });
  it("ovals that share an outline from either side leave no sliver", () => {
    const eye = oval(200, 150, 80, 40), model = modelOf({ solids: [solid("p", [region(plate, eye)]), solid("e", [region(eye)])] });
    expect(needsKernel(model)).toBe(false);
    expect(auditMesh(mergeSolids(model, { kernel })).volume).toBeCloseTo(400 * 300 * 30, 3);
    expect(countBodies(mergeSolids(model, { kernel }))).toBe(1);
  });
  it("far from 0, 0", () => {
    const at = 3e6, model = modelOf({ solids: [solid("p", [region(box(at, at, 400, 300), circle(at + 200, at + 150, 50))])] });
    expect(volumeOf(model) / 30).toBeCloseTo(400 * 300 - Math.PI * 2500, -2);
  });
});

describe("faces cut into triangles", () => {
  it("uses every point, on straight sides too", () => {
    const ring: P[] = [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3], [2, 3], [1, 3], [0, 3], [0, 2], [0, 1]];
    const found = triangulate([ring])!;
    expect(new Set(found).size).toBe(12);
    expect(found.length / 3).toBe(10);
  });
  it("2,000 random plates of square holes on a grid, where points line up most", () => {
    let seed = 1221;
    const next = (n: number) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) % n; };
    for (let run = 0; run < 2000; run++) {
      const size = 4 + next(8), holes: P[][] = [];
      for (let x = 0; x < size; x++) for (let y = 0; y < size; y++) if (next(3) === 0) {
        const [a, b] = [x * 3 + 1, y * 3 + 1], corners: P[] = [[a, b], [a, b + 1], [a + 1, b + 1], [a + 1, b]];
        if (next(2)) corners.splice(1, 0, [a, b + 0.5]);
        holes.push(corners);
      }
      const side = size * 3, outer: P[] = [];
      for (let i = 0; i < side; i++) outer.push([i, 0]);
      for (let i = 0; i < side; i++) outer.push([side, i]);
      outer.push([side, side], [0, side]);
      expect(triangulate([outer, ...holes]), `run ${run}`).not.toBeNull();
    }
  });
});

describe("the kernel", () => {
  it("lets go of all it made, over 200 rebuilds", () => {
    const { model } = fixture("l-from-two-ungrouped"), notch = fixture("oval-hole-across-edge").model;
    const rebuild = () => { meshSolids(model, { kernel, toleranceMm: 0.002 }); meshSolids(notch, { kernel, toleranceMm: 0.0005 }); };
    expect(memories.length).toBeGreaterThan(0);
    for (let i = 0; i < 20; i++) rebuild();
    const before = memories.map((m) => m.buffer.byteLength);
    for (let i = 0; i < 200; i++) rebuild();
    expect(memories.map((m) => m.buffer.byteLength)).toEqual(before);
    expect(kernel.live()).toBe(0);
  });
  it("lets go when a shape is refused", () => {
    const open = { positions: Float64Array.from([0, 0, 0, 1, 0, 0, 0, 1, 0]), indices: Uint32Array.of(0, 1, 2) };
    const refused = () => expect(() => kernel.union([meshSolids(fixture("bezier-blob").model, { toleranceMm: 0.0005 })[0], open])).toThrow(/could not work with this shape/);
    for (let i = 0; i < 20; i++) refused();
    const before = memories.map((m) => m.buffer.byteLength);
    for (let i = 0; i < 200; i++) refused();
    expect(memories.map((m) => m.buffer.byteLength)).toEqual(before);
    expect(kernel.live()).toBe(0);
  });
});

describe("the audit", () => {
  const cube = () => meshSolids(modelOf({ solids: [solid("p", [region(box(0, 0, 10, 10))])] }))[0];
  it("finds a missing triangle, one turned round, one used twice, an empty one and a mesh inside out", () => {
    const good = cube();
    expect(auditMesh(good)).toMatchObject({ ok: true, badEdges: 0 });
    expect(auditMesh({ ...good, indices: good.indices.slice(3) })).toMatchObject({ ok: false, badEdges: 3 });
    const flipped = good.indices.slice(); [flipped[0], flipped[1]] = [flipped[1], flipped[0]];
    expect(auditMesh({ ...good, indices: flipped })).toMatchObject({ ok: false, badEdges: 3 });
    expect(auditMesh({ ...good, indices: Uint32Array.from([...good.indices, ...good.indices.slice(0, 3)]) }).ok).toBe(false);
    expect(auditMesh({ ...good, indices: Uint32Array.from([...good.indices, 0, 0, 1]) }).ok).toBe(false);
    expect(auditMesh({ ...good, indices: good.indices.slice().reverse() }).ok).toBe(false);
    expect(auditMesh({ ...good, positions: good.positions.map((v, i) => (i === 4 ? NaN : v)) }).ok).toBe(false);
    expect(auditMesh({ positions: new Float64Array(0), indices: new Uint32Array(0) }).ok).toBe(false);
  });
});
