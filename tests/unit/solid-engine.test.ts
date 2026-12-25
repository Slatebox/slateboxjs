/** solidEngine: the real thing behind the view, asked the way the view asks it. */
import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { isSolidRefusal, loadKernel, solidEngine } from "../../src/solid";
import { resolveSolids, solidLayers } from "../../src/solid/core";
import { auditMesh } from "../../src/solid/audit";
import { meshTolerance } from "../../src/solid/mesh";
import type { Kernel, SolidBuild, SolidEngine, StoredSlate, ViewPart } from "../../src/solid/types";
import { Mirror } from "../../src/solid/view/content";
import { fixture, solidFixtures } from "../fixtures/solid/index.mjs";

const wasm = () => { const file = readFileSync("node_modules/manifold-3d/manifold.wasm"); return file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer; };
const real = () => loadKernel(wasm());
const move = (slate: StoredSlate, id: string, x: number): StoredSlate => { const next = structuredClone(slate), o = next.nodes.find((n) => n.options.id === id)!.options; if (o.x !== undefined) o.x += x; else o.xPos += x; return next; };
const set = (slate: StoredSlate, id: string, more: Record<string, any>): StoredSlate => { const next = structuredClone(slate); Object.assign(next.nodes.find((n) => n.options.id === id)!.options, more); return next; };
const ids = (parts: ViewPart[]) => parts.map((part) => part.id);
/** Notes that cross: a cut no exact answer is kept for, which only the mesh kernel can take. */
const crossing = () => solidFixtures().find((f) => f.id === "oval-across-edge") ?? solidFixtures().find((f) => f.model.solids.some((s) => s.crossCuts.length))!;

describe("the engine behind the 3D view", () => {
  it("needs no mesh kernel for a database, standing or as its flat outline, whose lid is drawn over its body: the kernel is 226 KB more to fetch", async () => {
    const body = "M0 14A50 14 0 0 1 100 14L100 86A50 14 0 0 1 0 86Z", lid = "M0 14A50 14 0 0 1 100 14A50 14 0 0 1 0 14Z", plain = fixture("diagram").slate;
    const drawn = (vectorPath: string, solidForm?: string) => ({ ...plain, nodes: [{ ...plain.nodes[0], options: { id: "d", xPos: 0, yPos: 0, width: 180, height: 192, shape: "custom", vectorPath, fillRule: "nonzero", text: "", solidForm } }] }) as StoredSlate;
    const kernel = vi.fn(real), engine = solidEngine({ kernel }), volume = async (path: string, form = "slab") => { const { parts } = await engine.build({ slate: drawn(path, form) }); return parts.map(({ mesh }) => auditMesh({ positions: Float64Array.from(mesh!.positions), indices: mesh!.indices })); };
    const [alone] = await volume(body);
    for (const path of [body + lid, lid + body, body + lid + lid]) expect(await volume(path)).toEqual([{ ...alone, volume: expect.closeTo(alone.volume, 0) }]);
    const [stands] = await volume(body + lid, "glass"), high = (192 - 2 * 0.14 * 192) / Math.cos(Math.asin((0.14 * 192) / 90));
    expect(stands).toMatchObject({ ok: true, badEdges: 0 });
    // (a mesh has straight sides, inside the round: with 60 of them it lacks 2 pi pi / (3 x 60 x 60) of the true volume)
    const lacks = 1 - stands.volume / (Math.PI * 90 * 90 * high);
    expect(lacks).toBeGreaterThan(0);
    expect(lacks).toBeLessThan((2 * Math.PI ** 2) / (3 * 60 ** 2));
    expect(kernel).not.toHaveBeenCalled();
    // One that lies in it and goes the other way round is still a hole.
    const [holed] = await volume(`${body}M40 40L40 60L60 60L60 40Z`);
    expect(holed.volume / alone.volume).toBeCloseTo(1 - 0.04 / ((0.72 + 2 * Math.PI * 0.5 * 0.14 / 2)), 2);
  });
  it("makes fewer sides to a curve when asked for a coarse build, and keeps the two apart", async () => {
    const slate = fixture("diagram").slate, round = structuredClone(slate);
    for (const node of round.nodes) Object.assign(node.options, { shape: "ellipse" });
    const engine = solidEngine({ kernel: real }), sides = (build: SolidBuild) => build.parts.reduce((sum, { mesh }) => sum + mesh!.indices.length / 3, 0);
    const fine = await engine.build({ slate: round }), coarse = await engine.build({ slate: round, coarse: true }), again = await engine.build({ slate: round });
    expect(ids(coarse.parts)).toEqual(ids(fine.parts));
    expect(sides(coarse)).toBeLessThan(0.7 * sides(fine));
    // Closed, and no further from the curve than a quarter of a unit.
    for (const { mesh } of coarse.parts) expect(auditMesh({ positions: Float64Array.from(mesh!.positions), indices: mesh!.indices }).badEdges).toBe(0);
    coarse.parts.forEach(({ mesh, thickness }, i) => { const area = (m: typeof mesh) => auditMesh({ positions: Float64Array.from(m!.positions), indices: m!.indices }).volume / thickness; expect(Math.abs(1 - area(mesh) / area(fine.parts[i].mesh))).toBeLessThan(0.01); });
    expect(again.parts.map((part) => part.shape)).toEqual(fine.parts.map((part) => part.shape));
  });
  it("sends every solid of every fixture as a closed mesh about its own corner", async () => {
    const engine = solidEngine({ kernel: real });
    for (const f of solidFixtures().filter(({ id }) => !/1500|200000/.test(id))) {
      const build = await engine.build({ slate: f.slate });
      expect([f.id, ids(build.parts)]).toEqual([f.id, f.model.solids.map((s) => s.id)]);
      let volume = 0;
      for (const { mesh, thickness, origin, base } of build.parts) {
        const audit = auditMesh({ positions: Float64Array.from(mesh!.positions), indices: mesh!.indices });
        expect([f.id, audit.badEdges]).toEqual([f.id, 0]);
        volume += audit.volume;
        const z = mesh!.positions.filter((_, i) => i % 3 === 2);
        expect([Math.min(...z), Math.max(...z)]).toEqual([0, expect.closeTo(thickness, 3)]);
        expect(origin[2]).toBe(base);
        // The corner is the true outline's; a curve cut into sides stays within the tolerance of it.
        expect(Math.abs(Math.min(...mesh!.positions.filter((_, i) => i % 3 === 0)))).toBeLessThan(meshTolerance(build.space) + 1e-3);
        expect(mesh!.top[1]).toBeGreaterThan(0);
      }
      // Solids that overlap are not trimmed here, so theirs is the sum of each one's own.
      if (f.volume) expect(Math.abs(volume / Object.values(f.volumes).reduce((sum, v) => sum + (v as number), 0) - 1), f.id).toBeLessThan(5e-3);
      expect(build.layers).toEqual(solidLayers(resolveSolids(f.slate)));
    }
  }, 60_000);

  it("a move sends the note without its mesh, and a new thickness sends it with one", async () => {
    const engine = solidEngine(), { slate } = fixture("system-in-layers"), first = await engine.build({ slate });
    const lone = first.parts.find((part) => part.restsOn && !first.parts.some((other) => other.restsOn === part.id))!;
    const moved = await engine.build({ slate: move(slate, lone.id, 3), changed: [lone.id] });
    expect(ids(moved.parts)).toEqual([lone.id]);
    expect(moved.parts[0]).toMatchObject({ shape: lone.shape, origin: [lone.origin[0] + 3, lone.origin[1], lone.origin[2]] });
    expect(moved.parts[0].mesh).toBeUndefined();
    const thick = await engine.build({ slate: set(move(slate, lone.id, 3), lone.id, { solidThickness: 90 }), changed: [lone.id] });
    expect(ids(thick.parts)).toEqual([lone.id]);
    expect(thick.parts[0].mesh).toBeDefined();
    expect(thick.parts[0].shape).not.toBe(lone.shape);
    expect(thick.rev).toBe(3);
    // Back as it was: the mesh it had, under the name it had.
    expect((await engine.build({ slate, changed: [lone.id] })).parts[0].shape).toBe(lone.shape);
  });

  it("says which are gone, and sends all of them again to one who asks for all", async () => {
    const engine = solidEngine(), { slate } = fixture("system-in-layers"), first = await engine.build({ slate }), gone = first.parts[first.parts.length - 1].id;
    const without = { ...slate, nodes: slate.nodes.filter((n: any) => n.options.id !== gone) }, next = await engine.build({ slate: without, changed: [gone] });
    expect(next.removed).toEqual([gone]);
    const again = await engine.build({ slate: without });
    expect(again.parts).toHaveLength(first.parts.length - 1);
    expect(again.parts.every((part) => part.mesh)).toBe(true);
    // A view that opens on this engine now, with nothing kept, has everything.
    expect(new Mirror().take(again).size).toBe(first.parts.length - 1);
  });

  it("builds asked for together are answered in turn", async () => {
    const engine = solidEngine(), { slate } = fixture("system-in-layers"), mirror = new Mirror();
    const id = fixture("system-in-layers").model.solids.find((s) => s.restsOn)!.id;
    const all: SolidBuild[] = await Promise.all([engine.build({ slate }), engine.build({ slate: move(slate, id, 1), changed: [id] }), engine.build({ slate: move(slate, id, 2), changed: [id] })]);
    expect(all.map((build) => build.rev)).toEqual([1, 2, 3]);
    let shown = new Map<string, any>();
    for (const build of all) shown = mirror.take(build);
    expect(shown.get(id).origin[0]).toBeCloseTo(all[0].parts.find((part) => part.id === id)!.origin[0] + 2, 6);
  });

  it("asks for the mesh kernel once, and only when a shape needs it", async () => {
    const kernel = vi.fn(real), engine = solidEngine({ kernel });
    await engine.build({ slate: fixture("l-plate").slate });
    await engine.write({ slate: fixture("l-plate").slate, format: "stl", name: "x" });
    expect(kernel).not.toHaveBeenCalled();
    const { slate, model } = crossing();
    expect((await engine.build({ slate })).parts).toHaveLength(model.solids.length);
    await engine.write({ slate, format: "glb", name: "x" });
    await engine.picture({ slate, view: "corner", width: 64, height: 48 });
    expect(kernel).toHaveBeenCalledTimes(1);
  });

  it("a kernel that does not load fails that build, and is asked for again by the next", async () => {
    let tries = 0;
    const engine = solidEngine({ kernel: () => (++tries === 1 ? Promise.reject(new Error("offline")) : real()) }), { slate } = crossing();
    await expect(engine.build({ slate })).rejects.toThrow("offline");
    expect((await engine.build({ slate })).parts.length).toBeGreaterThan(0);
  });

  it("a shape the kernel cannot take is left out and named, and the rest is shown", async () => {
    const refuses = { union: () => { throw new Error("no"); }, subtract: () => { throw new Error("no"); }, live: () => 0 } as unknown as Kernel;
    const engine: SolidEngine = solidEngine({ kernel: async () => refuses }), { slate, model } = crossing(), build = await engine.build({ slate });
    const cut = model.solids.filter((s) => s.crossCuts.length);
    expect(ids(build.parts)).toEqual(model.solids.filter((s) => !s.crossCuts.length).map((s) => s.id));
    expect(build.issues.find((issue) => issue.code === "too_complex")).toMatchObject({ level: "warn", noteIds: cut[0].noteIds, message: expect.stringContaining(cut[0].name) });
  });

  it("checks, refuses and draws as the functions themselves do", async () => {
    const engine = solidEngine({ kernel: real }), { slate } = fixture("l-from-two-ungrouped");
    expect((await engine.check({ slate, for: "cad", format: "step" })).ok).toBe(false);
    const refused = await engine.write({ slate, format: "step", name: "x" }).then(() => null, (error) => error);
    expect(isSolidRefusal(refused)).toBe(true);
    expect((await engine.write({ slate, ids: [slate.nodes[0].options.id], format: "step", name: "x" })).bodies).toBe(1);
    expect(String.fromCharCode(...(await engine.picture({ slate, view: "corner", width: 80, height: 60 })).png.subarray(1, 4))).toBe("PNG");
  });
});
