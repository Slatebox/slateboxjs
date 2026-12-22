/**
 * STEP files, read back by OpenCascade (a test tool only; it is never shipped) and, for what a reader may quietly mend,
 * by a plain reading of the text: every edge of a body is used once each way.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { OcctKernel, XCAFDocument, type ShapeHandle } from "occt-wasm";
import { regionArea } from "../../src/solid/geom";
import { loadManifold } from "../../src/solid/manifoldModule";
import { isSolidRefusal } from "../../src/solid/refusal";
import type { Region, Solid, SolidModel } from "../../src/solid/types";
import { writeStep } from "../../src/solid/write/step";
import { box, circle, model, oval, poly, region, rgba, solid } from "../fixtures/solid/build.mjs";
import { fixture, solidFixtures, unresolvedModel } from "../fixtures/solid/index.mjs";
import { merged, seeded, shape } from "../fixtures/solid/shapes";

let occt: OcctKernel;
beforeAll(async () => { occt = await OcctKernel.init({ wasm: resolve("node_modules/occt-wasm/dist/occt-wasm.wasm") }); });
afterAll(() => occt[Symbol.dispose]());

const write = async (m: SolidModel, name = "Fixture") => {
  const { bytes, bodies, warnings } = await writeStep(m, { format: "step", name });
  return { text: new TextDecoder().decode(bytes), bodies, warnings };
};
const refusal = async (m: SolidModel) => write(m).then(() => null, (error) => { if (!isSolidRefusal(error)) throw error; return error.issues[0]; });

interface Read { name: string; color: number[] | null; solids: Array<{ volume: number; faces: Record<string, number>; edges: Record<string, number>; box: { min: number[]; max: number[] } }> }
/** Every part, as OpenCascade has it. */
function read(text: string): { title: string; parts: Read[] } {
  const doc = XCAFDocument.fromSTEP(occt.getRawKernel() as any, text);
  const count = (kinds: string[]) => kinds.reduce<Record<string, number>>((sum, kind) => ({ ...sum, [kind]: (sum[kind] ?? 0) + 1 }), {});
  const part = (label: any, name: string): Read => {
    const info = doc.getLabelInfo(label), shape = info.shapeHandle as ShapeHandle;
    expect(occt.isValid(shape), `${name} is valid`).toBe(true);
    const inner = doc.getSubShapes(label).map((sub: any) => doc.getLabelInfo(sub)).find((sub) => sub.hasColor);
    const color = info.hasColor ? info.color : inner?.color ?? null;
    return {
      name, color: color && (Array.isArray(color) ? color : Object.values(color)) as number[],
      solids: occt.getSubShapes(shape, "solid").map((one) => {
        const b = occt.getBoundingBox(one, { useTriangulation: false } as any) as any;
        return {
          volume: occt.getVolume(one), faces: count(occt.getSubShapes(one, "face").map((face) => occt.surfaceType(face))), edges: count(occt.getSubShapes(one, "edge").map((edge) => occt.curveType(edge))),
          box: { min: [b.xmin, b.ymin, b.zmin], max: [b.xmax, b.ymax, b.zmax] },
        };
      }),
    };
  };
  const roots = doc.getRoots();
  expect(roots).toHaveLength(1);
  const top = doc.getLabelInfo(roots[0]);
  const parts = top.isAssembly
    ? doc.getChildren(roots[0]).map((child: any) => { expect(doc.getLocation(child)).toEqual([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]); return part(doc.getReferredLabel(child), doc.getLabelInfo(child).name); })
    : [part(roots[0], top.name)];
  doc.close();
  occt.releaseAll();
  return { title: top.name, parts };
}

/**
 * Whether a face says which way it looks the way its edges go round it (counter-clockwise from outside). OpenCascade
 * turns a wrong one round without a word; another reader may not.
 */
function faces(all: Map<string, { type: string; body: string }>, face: string) {
  const refs = (id: string): string[] => all.get(id)!.body.match(/#\d+/g) ?? [], flag = (id: string) => /\.T\.\)$/.test(all.get(id)!.body);
  const numbers = (id: string) => /\(([^()]*)\)\)$/.exec(all.get(id)!.body)![1].split(",").map(Number), corner = (id: string) => numbers(refs(id)[0]);
  const list = refs(face), surface = list[list.length - 1], { type } = all.get(surface)!, sense = flag(face);
  const loops = list.slice(0, -1).map((bound) => refs(refs(bound)[0]).map((oriented) => {
    const [edge] = refs(oriented), [from, to, curve] = refs(edge), forward = flag(oriented);
    expect(flag(edge)).toBe(true);
    return { curve, forward, start: corner(forward ? from : to), end: corner(forward ? to : from) };
  }));
  if (type === "PLANE") {
    const normal = numbers(refs(refs(surface)[0])[1]).map((v) => (sense ? v : -v));
    loops.forEach((loop, n) => {
      // The loop as a polygon, an arc with its middle: the way round it is the way it looks.
      const points = loop.flatMap(({ curve, forward, start, end }) => {
        const kind = all.get(curve)!.type;
        if (kind === "B_SPLINE_CURVE_WITH_KNOTS") { const [, b, c] = refs(curve).map((id) => numbers(id)); return forward ? [start, b, c] : [start, c, b]; }
        if (kind !== "CIRCLE" && kind !== "ELLIPSE") return [start];
        const [middle, , east] = refs(refs(curve)[0]).map(numbers), [r1, r2 = r1] = all.get(curve)!.body.replace(/#\d+/g, "").match(/[\d.]+/g)!.map(Number);
        const at = (p: number[]) => { const x = p[0] - middle[0], y = p[1] - middle[1]; return Math.atan2((y * east[0] - x * east[1]) / r2, (x * east[0] + y * east[1]) / r1); };
        const [a, b] = forward ? [at(start), at(end)] : [at(end), at(start)], half = a + (((b - a) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI)) / 2;
        return [start, [middle[0] + Math.cos(half) * r1 * east[0] - Math.sin(half) * r2 * east[1], middle[1] + Math.cos(half) * r1 * east[1] + Math.sin(half) * r2 * east[0], start[2]]];
      });
      const o = points[0], sum = [0, 0, 0];
      points.forEach((p, i) => { const q = points[(i + 1) % points.length], [x, y, z] = [0, 1, 2].map((k) => p[k] - o[k]), [u, v, w] = [0, 1, 2].map((k) => q[k] - o[k]); sum[0] += y * w - z * v; sum[1] += z * u - x * w; sum[2] += x * v - y * u; });
      expect(sum.reduce((dot, v, k) => dot + v * normal[k], 0) > 0, `${face} loop ${n}`).toBe(n === 0);
    });
    return normal;
  }
  // A wall round a curve: along its foot, then up. The curve goes counter-clockwise, and the surface looks to its right.
  const [foot, next] = loops[0];
  expect(next.end[2]).toBeGreaterThan(next.start[2]);
  expect(foot.forward, face).toBe(sense);
  if (type === "SURFACE_OF_LINEAR_EXTRUSION") expect(refs(surface)[0]).toBe(foot.curve);
  else expect(type).toBe("CYLINDRICAL_SURFACE");
  return null;
}

/** The text itself: every reference is there, and each body closes. → how many bodies */
function audit(text: string): number {
  const all = new Map<string, { type: string; body: string }>();
  const plain = text.replace(/'(?:[^']|'')*'/g, "''");
  for (const [, id, type, body] of plain.matchAll(/^(#\d+)=\s*([A-Z0-9_]*)(\([\s\S]*?\));$/gm)) { expect(all.has(id)).toBe(false); all.set(id, { type, body }); }
  const refs = (id: string): string[] => all.get(id)!.body.match(/#\d+/g) ?? [];
  for (const [id, { body }] of all) for (const to of body.match(/#\d+/g) ?? []) expect(all.has(to), `${id} names ${to}`).toBe(true);
  expect(text).toMatch(/^[\x20-\x7e\n]*$/);
  let bodies = 0;
  const seen = new Set<string>();
  for (const [id, { type }] of all) {
    if (type !== "MANIFOLD_SOLID_BREP") continue;
    bodies++;
    const uses = new Map<string, string[]>(), corners = new Set<string>(), sides = refs(refs(id)[0]);
    // The underside looks down; with every edge used once each way, all the others then look out as well.
    const low = sides.map((face) => ({ normal: faces(all, face), z: Math.min(...refs(face).slice(0, -1).flatMap((bound) => refs(refs(bound)[0]).map((oriented) => Number(/,([^,]*)\)\)$/.exec(all.get(refs(refs(refs(oriented)[0])[0])[0])!.body)![1])))) }));
    expect(low.filter((one) => one.normal?.[2] === -1).map((one) => one.z)).toContain(Math.min(...low.map((one) => one.z)));
    let rings = 0;
    for (const face of sides) for (const bound of refs(face).slice(0, -1)) {
      rings++;
      const loop = refs(refs(bound)[0]);
      let end = "";
      const ends = loop.map((oriented) => {
        const [edge] = refs(oriented), way = /\.(T|F)\.\)$/.exec(all.get(oriented)!.body)![1], [from, to] = refs(edge);
        uses.set(edge, [...(uses.get(edge) ?? []), way]);
        corners.add(from).add(to);
        return way === "T" ? [from, to] : [to, from];
      });
      end = ends[ends.length - 1][1];
      for (const [from, to] of ends) { expect(from, `loop of ${face}`).toBe(end); end = to; }
    }
    for (const [edge, ways] of uses) { expect(ways.sort(), `${edge} of ${id}`).toEqual(["F", "T"]); expect(seen.has(edge)).toBe(false); seen.add(edge); }
    // How many separate rounds of edges and faces the corners have: one each, but two where outlines touch at a point.
    let rounds = 0;
    const beside = new Map<string, string[][]>();
    for (const face of sides) for (const bound of refs(face).slice(0, -1)) {
      const loop = refs(refs(bound)[0]).map((oriented) => refs(oriented)[0]);
      loop.forEach((edge, i) => {
        const next = loop[(i + 1) % loop.length], shared = refs(edge).slice(0, 2).filter((v) => refs(next).slice(0, 2).includes(v));
        // Two edges between the same two corners: this one's end, the way the loop runs.
        const corner = shared.length === 1 ? shared[0] : refs(edge)[/\.T\.\)$/.test(all.get(refs(refs(bound)[0])[i])!.body) ? 1 : 0];
        beside.set(corner, [...(beside.get(corner) ?? []), [edge, next]]);
      });
    }
    for (const pairs of beside.values()) {
      const left = new Set(pairs.flat());
      while (left.size) {
        const [start] = left, reached = new Set([start]);
        for (let grew = true; grew;) { grew = false; for (const [a, b] of pairs) if (reached.has(a) !== reached.has(b)) { reached.add(a).add(b); grew = true; } }
        for (const edge of reached) left.delete(edge);
        rounds++;
      }
    }
    expect(rounds).toBeGreaterThanOrEqual(corners.size);
    // Euler: V - E + F - (loops beyond one a face) = 2 - 2 x (holes through).
    const euler = rounds - uses.size + sides.length - (rings - sides.length);
    expect(Math.abs(euler % 2)).toBe(0);
    expect(euler).toBeLessThanOrEqual(2);
  }
  return bodies;
}

const NOT_THE_WRITER = ["outline_crosses", "depth_too_deep", "too_complex"];

describe("STEP", () => {
  for (const f of solidFixtures()) {
    const stops = (f.refuses.step ?? []).filter((code) => !NOT_THE_WRITER.includes(code));
    if (stops.length) {
      it(`refuses ${f.id}: ${stops[0]}`, async () => {
        const issue = await refusal(f.model);
        expect(stops).toContain(issue?.code);
        expect(issue!.message).toMatch(/^[A-Z].*\.$/);
        if (!["scale_needed", "nothing_solid"].includes(issue!.code)) expect(issue!.noteIds.length).toBeGreaterThan(0);
      });
      continue;
    }
    if (!f.model.solids.length) continue;
    it(`holds ${f.id}`, async () => {
      const scale = f.model.space.mmPerUnit!, { text, bodies, warnings } = await write(f.model);
      expect(audit(text)).toBe(bodies);
      expect(warnings).toEqual([]);
      // OpenCascade takes minutes over one outline of thousands of lines (it holds each against every other), so that one is
      // read by our own audit alone, and a smaller one by both, below. It was read whole once, by hand, on 2026-12-21.
      if (f.id === "path-200000-characters") return;
      const { title, parts } = read(text);
      if (f.model.solids.length > 1) expect(title).toBe("Fixture");
      expect(parts.map((part) => part.name)).toEqual(f.model.solids.map((one) => one.name));
      expect(parts.reduce((sum, part) => sum + part.solids.length, 0)).toBe(bodies);
      let volume = 0;
      f.model.solids.forEach((one, i) => {
        const got = parts[i], want = f.volumes[one.id] * scale ** 3, is = got.solids.reduce((sum, s) => sum + s.volume, 0);
        volume += is;
        expect(Math.abs(is / want - 1), `volume of ${one.id}: ${is}, not ${want}`).toBeLessThan(1e-6);
        got.color!.slice(0, 3).forEach((value, n) => expect(Math.abs(value - one.color[n])).toBeLessThan(0.002));
      });
      expect(Math.abs(volume / f.volumeMm3! - 1)).toBeLessThan(1e-6);
      const { min, max } = f.model.bounds;
      for (const axis of [0, 1, 2]) {
        expect(Math.min(...parts.flatMap((p) => p.solids.map((s) => s.box.min[axis])))).toBeCloseTo(min[axis] * scale, 3);
        expect(Math.max(...parts.flatMap((p) => p.solids.map((s) => s.box.max[axis])))).toBeCloseTo(max[axis] * scale, 3);
      }
    }, 60_000);
  }

  it("has true faces: planes, cylinders, and ovals and Bezier curves carried up", async () => {
    const faces = async (id: string) => read((await write(fixture(id).model)).text).parts[0].solids[0];
    // Top and underside, four sides, four round corners, the hole in two halves, the pocket's floor and four sides.
    expect((await faces("turned-rounded-plate")).faces).toEqual({ plane: 11, cylinder: 6 });
    expect((await faces("l-from-two-grouped")).faces).toEqual({ plane: 8 });
    expect((await faces("hole-across-edge")).faces).toEqual({ plane: 7, cylinder: 1 });
    expect((await faces("oval-with-oval-hole")).faces).toEqual({ plane: 2, extrusion: 4 });
    expect((await faces("oval-with-oval-hole")).edges.ellipse).toBe(8);
    expect((await faces("bezier-blob")).faces).toEqual({ plane: 2, extrusion: 4 });
  });

  it("holds an outline of 600 lines with a hole", async () => {
    const n = 600, gear = poly(...Array.from({ length: n }, (_, i): [number, number] => { const r = i % 4 < 2 ? 500 : 460; return [r * Math.cos((2 * Math.PI * i) / n), r * Math.sin((2 * Math.PI * i) / n)]; }));
    const m = model({ solids: [solid("gear", [region(gear, circle(0, 0, 100))])] }), { text } = await write(m), want = regionArea(m.solids[0].regions[0]) * 30 / 1000;
    audit(text);
    const [one] = read(text).parts[0].solids;
    expect(one.volume / want).toBeCloseTo(1, 7);
    expect(one.faces).toEqual({ plane: 602, cylinder: 2 });
  }, 60_000);

  it("works out joins and cuts itself when the model still has them open, if they are lines and arcs", async () => {
    for (const id of ["l-from-two-grouped", "hole-across-edge", "holes-touching"]) {
      const f = fixture(id), { text } = await write(unresolvedModel(f));
      audit(text);
      expect(read(text).parts[0].solids[0].volume / f.volumeMm3!, id).toBeCloseTo(1, 8);
    }
  });

  const plate = (more: Partial<Solid>, regions: Region[] = [region(box(0, 0, 1000, 600))]) => model({ solids: [solid("plate", regions, { name: "Plate", ...more })] });
  const pocket = (noteId: string, outline: any, depth: number) => ({ noteId, region: region(outline), depth });
  const volumes = async (m: SolidModel) => { const { text } = await write(m); audit(text); return read(text).parts[0].solids.map((one) => one.volume * 1000).sort((a, b) => a - b); };
  const near = (got: number[], ...want: number[]) => { expect(got).toHaveLength(want.length); got.forEach((v, i) => expect(v / want[i]).toBeCloseTo(1, 7)); };

  it("holds pockets that open at an edge, step down into each other, meet a hole, and share a side", async () => {
    near(await volumes(plate({ pockets: [pocket("a", box(900, 200, 100, 100), 10)] })), 6e5 * 30 - 1e4 * 10);
    // It reaches past the edge: what is outside is nothing.
    near(await volumes(plate({ pockets: [pocket("a", box(900, 200, 300, 100), 10)] })), 6e5 * 30 - 1e4 * 10);
    near(await volumes(plate({ pockets: [pocket("a", box(100, 100, 400, 400), 10), pocket("b", box(200, 200, 100, 100), 20)] })), 6e5 * 30 - 16e4 * 10 - 1e4 * 10);
    near(await volumes(plate({ pockets: [pocket("a", box(100, 100, 200, 200), 10), pocket("b", box(200, 200, 200, 200), 20)] })), 6e5 * 30 - 3e4 * 10 - 4e4 * 20);
    near(await volumes(plate({ pockets: [pocket("a", box(100, 100, 200, 200), 10), pocket("b", box(300, 100, 200, 200), 20), pocket("c", box(500, 100, 200, 200), 10)] })), 6e5 * 30 - 4e4 * 40);
    // A counterbore: a wide round pocket round a hole.
    near(await volumes(plate({ pockets: [pocket("a", circle(300, 300, 100), 10)] }, [region(box(0, 0, 1000, 600), circle(300, 300, 50))])), (6e5 - Math.PI * 2500) * 30 - Math.PI * 7500 * 10);
    // A pocket half over a hole.
    near(await volumes(plate({ pockets: [pocket("a", box(300, 200, 200, 200), 10)] }, [region(box(0, 0, 1000, 600), box(200, 250, 200, 100))])), (6e5 - 2e4) * 30 - 3e4 * 10);
    // A blind cut and one that goes through, both still open in the model.
    near(await volumes(plate({ base: 50, crossCuts: [{ noteId: "x", region: region(circle(0, 300, 100)), z0: 70, z1: 80 }, { noteId: "y", region: region(circle(1000, 300, 100)), z0: 50, z1: 80 }] })), 6e5 * 30 - (Math.PI * 1e4 / 2) * 40);
  });

  it("makes a body of each piece a cut leaves, and closes them where holes and pieces only touch", async () => {
    near(await volumes(plate({ crossCuts: [{ noteId: "x", region: region(box(400, -50, 100, 700)), z0: 0, z1: 30 }] })), 4e2 * 600 * 30, 5e2 * 600 * 30);
    // Pieces that share one upright edge.
    near(await volumes(plate({}, [region(box(0, 0, 100, 100)), region(box(100, 100, 200, 200))])), 1e4 * 30, 4e4 * 30);
    // Round holes that touch each other, and one that touches the plate's side.
    near(await volumes(plate({}, [region(box(0, 0, 1000, 600), circle(300, 300, 100), circle(500, 300, 100))])), (6e5 - 2e4 * Math.PI) * 30);
    near(await volumes(plate({}, [region(box(0, 0, 1000, 600), circle(300, 100, 100))])), (6e5 - 1e4 * Math.PI) * 30);
    // The same where neither circle has a corner: they touch at three across and four up.
    near(await volumes(plate({}, [region(box(0, 0, 1000, 600), circle(300, 200, 125), circle(450, 400, 125))])), (6e5 - 2 * 15625 * Math.PI) * 30);
    // Square holes corner to corner.
    near(await volumes(plate({}, [region(box(0, 0, 1000, 600), box(100, 100, 100, 100), box(200, 200, 100, 100))])), (6e5 - 2e4) * 30);
  });

  it("keeps ovals beside a pocket, and refuses one that crosses", async () => {
    const f = fixture("oval-with-oval-hole").model.solids[0];
    near(await volumes(plate({ pockets: [pocket("a", box(200, 450, 100, 100), 10)] }, f.regions)), fixture("oval-with-oval-hole").volume - 1e5);
    const issue = await refusal(plate({ pockets: [pocket("a", oval(1000, 300, 100, 50), 10)] }));
    expect([issue?.code, issue?.noteIds, issue?.message.includes("Plate")]).toEqual(["curve_cut_not_exact", ["plate"], true]);
    // Taller than wide: STEP readers want the longer half first.
    near(await volumes(plate({}, [region(oval(100, 200, 50, 150))])), Math.PI * 7500 * 30);
    expect((await write(plate({}, [region(oval(100, 200, 50, 150))]))).text).toMatch(/=ELLIPSE\('',#\d+,15\.,5\.\);/);
  });

  it("refuses parts that overlap at one height, and not ones that stand on, in or beside each other", async () => {
    const two = (b: Partial<Solid>, outline: any = box(100, 100, 100, 100), a: Partial<Solid> = {}) => refusal(model({ solids: [solid("a", [region(box(0, 0, 400, 400))], { name: "Base", ...a }), solid("b", [region(outline)], { name: "Block", ...b })] }));
    expect(await two({ base: 30 })).toBeNull();
    expect((await two({ base: 20 }))?.message).toBe("Base and Block overlap. Group them to make one part.");
    expect(await two({ base: 20 }, box(110, 110, 80, 80), { pockets: [pocket("p", box(100, 100, 100, 100), 10)] })).toBeNull();
    expect((await two({ base: 19 }, box(110, 110, 80, 80), { pockets: [pocket("p", box(100, 100, 100, 100), 10)] }))?.code).toBe("solids_overlap");
    expect(await two({}, box(400, 0, 100, 100))).toBeNull();
    expect(await two({}, circle(500, 200, 100))).toBeNull();
    expect(await two({}, oval(600, 200, 200, 100))).toBeNull();
    expect((await two({}, oval(590, 200, 200, 100)))?.noteIds).toEqual(["a", "b"]);
  });

  it("closes 150 seeded parts with holes and pockets anywhere, at the volume manifold gives", async () => {
    const wasm = readFileSync("node_modules/manifold-3d/manifold.wasm"), m = await loadManifold(wasm.buffer.slice(wasm.byteOffset, wasm.byteOffset + wasm.byteLength) as ArrayBuffer);
    let written = 0, pieces = 0;
    for (let n = 0; n < 150; n++) {
      const random = seeded(77_000 + n), some = (most: number) => Array.from({ length: 1 + Math.floor(random() * most) }, () => shape(random).region);
      const regions = some(3), cuts = some(4).map((outline, i) => ({ noteId: `c${i}`, region: outline, depth: [5, 10, 20, 30][Math.floor(random() * 4)] }));
      // Down through the plate, the cuts at least that deep are gone: areas times heights.
      const body = merged(m, regions);
      let want = 0;
      for (const [from, to] of [[0, 5], [5, 10], [10, 20], [20, 30]]) {
        const gone = merged(m, cuts.filter((cut) => cut.depth >= to).map((cut) => cut.region)), left = body.subtract(gone);
        want += left.area() * (to - from);
        gone.delete(); left.delete();
      }
      const whole = body.area() * 30;
      body.delete();
      const made = await write(model({ space: { mmPerUnit: 1, unit: "mm", thickness: 30 }, solids: [solid("a", regions, { pockets: cuts })] })).catch((error) => { if (!isSolidRefusal(error)) throw error; return null; });
      // Nothing left, or two edges too close to tell apart.
      if (!made) { if (want > whole * 1e-5) expect(n, "refused with something left").toBe(-1); continue; }
      written++;
      expect(audit(made.text), `case ${n}`).toBe(made.bodies);
      const solids = read(made.text).parts[0].solids, got = solids.reduce((sum, one) => sum + one.volume, 0);
      expect(solids, `case ${n}`).toHaveLength(made.bodies);
      for (const one of solids) expect(one.volume, `case ${n}`).toBeGreaterThan(0);
      expect(Math.abs(got - want) / whole, `case ${n}: ${got}, not ${want}`).toBeLessThan(1e-5);
      if (solids.length > 1) pieces++;
    }
    expect(written).toBeGreaterThan(130);
    expect(pieces).toBeGreaterThan(10);
  }, 120_000);

  it("does not stall on 1,500 notes that lie in each other's corners", async () => {
    // Ls, each in the empty corner of the one before: every box holds the next, and nothing overlaps.
    const nested = Array.from({ length: 1500 }, (_, i) => solid(`n${i}`, [region(poly([i * 2, i * 2], [4000, i * 2], [4000, i * 2 + 1], [i * 2 + 1, i * 2 + 1], [i * 2 + 1, 4000], [i * 2, 4000]))]));
    const start = Date.now();
    expect(await refusal(model({ solids: nested.slice(0, 200) }))).toBeNull();
    expect((await refusal(model({ solids: nested })))?.code).toBe("too_complex");
    expect(Date.now() - start).toBeLessThan(10_000);
  }, 60_000);

  it("keeps hostile names, in the parts and as the file's own", async () => {
    const f = fixture("names"), name = "O'Brien\\'s');\nENDSEC;\nEND-ISO-10303-21; 底板 🚀";
    const { text } = await write(f.model, name), got = read(text);
    expect(got.title).toBe("O'Brien\\'s'); ENDSEC; END-ISO-10303-21; 底板 🚀");
    expect(got.parts.map((part) => part.name)).toEqual(f.model.solids.map((one) => one.name));
    expect(text.match(/^ENDSEC;$/gm)).toHaveLength(2);
    expect(text.match(/^END-ISO-10303-21;$/gm)).toHaveLength(1);
  });

  it("is mm whatever the slate's scale and unit, says so, and is the same file twice", async () => {
    const m = model({ space: { mmPerUnit: 25.4, unit: "in", thickness: 1 }, solids: [solid("a", [region(box(0, 0, 10, 4))], { thickness: 1, color: rgba("#ff8000") })] });
    const { text } = await write(m);
    expect(read(text).parts[0].solids[0].volume).toBeCloseTo(40 * 25.4 ** 3, 3);
    for (const has of ["SI_UNIT(.MILLI.,.METRE.)", "AUTOMOTIVE_DESIGN", "APPLICATION_PROTOCOL_DEFINITION", "2000-01-01T00:00:00"]) expect(text).toContain(has);
    expect((await write(m)).text).toBe(text);
    const dated = await writeStep(m, { format: "step", name: "x", savedAt: "2026-12-21T10:11:12.000Z" });
    expect(new TextDecoder().decode(dated.bytes)).toContain("'2026-12-21T10:11:12'");
    const bad = await writeStep(m, { format: "step", name: "x", savedAt: "');ENDSEC;" });
    expect(new TextDecoder().decode(bad.bytes)).toContain("'2000-01-01T00:00:00'");
  });

  it("refuses a part that is too small to mean anything at its real size", async () => {
    const issue = await refusal(model({ space: { mmPerUnit: 0.0001, unit: "mm", thickness: 0.1 }, solids: [solid("a", [region(poly([0, 0], [0.5, 0], [0.5, 0.5]))], { name: "Speck", thickness: 0.1 })] }));
    expect([issue?.code, issue?.noteIds]).toEqual(["scale_needed", ["a"]]);
  });
  it("says so when two edges or two depths are a hair apart, and does not blame the real size", async () => {
    const plate = box(0, 0, 1000, 500), step = poly([0, -500], [1000, -500], [1000, -200], [999.9995, -200], [999.9995, 0], [0, 0]);
    const depths = [["p", 100, 10], ["q", 300, 10.0005]].map(([noteId, x, depth]) => ({ noteId, region: region(box(x as number, 100, 200, 200)), depth })) as any;
    for (const part of [solid("a", [region(step)], { name: "Plate" }), solid("a", [region(plate)], { name: "Plate", pockets: depths })]) {
      const issue = await refusal(model({ solids: [part] }));
      expect(issue).toMatchObject({ code: "edges_nearly_meet", noteIds: ["a"] });
      expect(issue!.message).toMatch(/^Plate has two edges or two depths a hair apart/);
    }
  });
});
