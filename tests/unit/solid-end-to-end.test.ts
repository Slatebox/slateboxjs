/**
 * From the slate as it is stored to every file, in one go: resolver, check, meshes or exact outlines, writer, and then
 * someone else's reader. Each writer's own tests start from the model a fixture expects; this starts where a person does,
 * and what each file holds is measured against the fixture's size and volume.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { unzipSync } from "fflate";
import validator from "gltf-validator";
import { OcctKernel, XCAFDocument, type ShapeHandle } from "occt-wasm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { isSolidRefusal, loadKernel, solidEngine, SOLID_FORMATS } from "../../src/solid";
import { auditMesh } from "../../src/solid/audit";
import { regionArea } from "../../src/solid/geom";
import type { SolidFile, SolidFormat } from "../../src/solid/types";
import { solidFixtures } from "../fixtures/solid/index.mjs";

const wasm = () => { const file = readFileSync("node_modules/manifold-3d/manifold.wasm"); return file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer; };
const engine = solidEngine({ kernel: () => loadKernel(wasm()) }), fixtures = solidFixtures();
const text = (bytes: Uint8Array) => new TextDecoder().decode(bytes), buffer = (bytes: Uint8Array) => bytes.slice().buffer as ArrayBuffer;
const python = process.env.SLATEBOX_EZDXF, usdchecker = "/usr/bin/usdchecker", folder = mkdtempSync(join(tmpdir(), "slatebox-end-"));
let occt: OcctKernel;
beforeAll(async () => { occt = await OcctKernel.init({ wasm: resolve("node_modules/occt-wasm/dist/occt-wasm.wasm") }); });
afterAll(() => { occt[Symbol.dispose](); rmSync(folder, { recursive: true, force: true }); });

/** Vertices at one place made one, for a file that has no numbers for them. */
function weld(places: number[]) {
  const number = new Map<string, number>(), positions: number[] = [], indices: number[] = [];
  for (let i = 0; i < places.length; i += 3) {
    const key = places.slice(i, i + 3).join();
    if (!number.has(key)) { number.set(key, positions.length / 3); positions.push(...places.slice(i, i + 3)); }
    indices.push(number.get(key)!);
  }
  return { positions: Float64Array.from(positions), indices: Uint32Array.from(indices) };
}
interface Held { solids: number; volume: number; size: number[] }
const sizeOf = (places: number[]) => [0, 1, 2].map((axis) => { let low = Infinity, high = -Infinity; for (let i = axis; i < places.length; i += 3) { low = Math.min(low, places[i]); high = Math.max(high, places[i]); } return high - low; });
const meshed = (list: Array<{ positions: Float64Array; indices: Uint32Array }>): Held => {
  const audits = list.map((mesh) => auditMesh(mesh)), all: number[] = [];
  expect(audits.map((audit) => audit.badEdges)).toEqual(list.map(() => 0));
  for (const { positions } of list) for (const v of positions) all.push(v);
  return { solids: list.length, volume: audits.reduce((sum, audit) => sum + audit.volume, 0), size: sizeOf(all) };
};

/** What each file holds, in mm (the three that are in meters, times 1000), as someone who opens it finds it. */
const READ: Partial<Record<SolidFormat, (file: SolidFile, id: string) => Promise<Held>>> = {
  async step({ bytes }) {
    const doc = XCAFDocument.fromSTEP(occt.getRawKernel() as any, text(bytes)), [root] = doc.getRoots(), top = doc.getLabelInfo(root);
    const shapes = (top.isAssembly ? doc.getChildren(root).map((child: any) => doc.getReferredLabel(child)) : [root]).map((label: any) => doc.getLabelInfo(label).shapeHandle as ShapeHandle);
    const solids = shapes.flatMap((shape) => { expect(occt.isValid(shape)).toBe(true); return occt.getSubShapes(shape, "solid"); });
    const boxes = solids.map((one) => occt.getBoundingBox(one, { useTriangulation: false } as any) as any);
    const held = { solids: shapes.length, volume: solids.reduce((sum, one) => sum + occt.getVolume(one), 0), size: ["x", "y", "z"].map((axis) => Math.max(...boxes.map((b) => b[`${axis}max`])) - Math.min(...boxes.map((b) => b[`${axis}min`]))) };
    doc.close();
    occt.releaseAll();
    return held;
  },
  async "3mf"({ bytes }) {
    return meshed(text(unzipSync(bytes)["3D/3dmodel.model"]).split("<object ").slice(1).map((object) => {
      const read = (tag: string, names: string[]) => Array.from(object.matchAll(new RegExp(`<${tag} ${names.map((n) => `${n}="([^"]+)"`).join(" ")}/>`, "g")), (m) => m.slice(1).map(Number)).flat();
      return { positions: Float64Array.from(read("vertex", ["x", "y", "z"])), indices: Uint32Array.from(read("triangle", ["v1", "v2", "v3"])) };
    }));
  },
  async stl({ bytes }) {
    const view = new DataView(buffer(bytes)), places: number[] = [];
    for (let i = 0; i < view.getUint32(80, true); i++) for (let k = 0; k < 9; k++) places.push(view.getFloat32(84 + i * 50 + 12 + k * 4, true));
    return meshed([weld(places)]);
  },
  async glb({ bytes }) {
    const { issues } = await validator.validateBytes(bytes, { maxIssues: 20 });
    expect([issues.numErrors, issues.numWarnings]).toEqual([0, 0]);
    const view = new DataView(buffer(bytes)), long = view.getUint32(12, true), json = JSON.parse(text(bytes.subarray(20, 20 + long))), bin = 28 + long;
    const read = (index: number) => { const a = json.accessors[index], b = json.bufferViews[a.bufferView], n = a.count * (a.type === "VEC3" ? 3 : 1), at = bin + (b.byteOffset ?? 0) + (a.byteOffset ?? 0); return Array.from({ length: n }, (_, i) => (a.componentType === 5126 ? view.getFloat32(at + i * 4, true) : a.componentType === 5125 ? view.getUint32(at + i * 4, true) : view.getUint16(at + i * 2, true))); };
    // The lines between notes are one more node, with no notes of its own.
    return meshed(json.nodes.filter((node: any) => node.extras).map((node: any) => {
      const [primitive] = json.meshes[node.mesh].primitives, positions = read(primitive.attributes.POSITION), move = node.translation ?? [0, 0, 0];
      return weld(read(primitive.indices).flatMap((v) => { const [x, y, z] = [0, 1, 2].map((k) => (positions[v * 3 + k] + move[k]) * 1000); return [x, -z, y]; }));
    }));
  },
  async obj({ bytes }) {
    const inside = unzipSync(bytes), name = Object.keys(inside).find((file) => file.endsWith(".obj"))!, v: number[][] = [], bodies: number[][] = [];
    for (const line of text(inside[name]).split("\n")) {
      const [kind, ...rest] = line.trim().split(/\s+/);
      if (kind === "v") v.push(rest.slice(0, 3).map(Number));
      else if (kind === "o") bodies.push([]);
      else if (kind === "f") for (const corner of rest) { const [x, y, z] = v[Number(corner.split("/")[0]) - 1]; bodies[bodies.length - 1].push(x * 1000, -z * 1000, y * 1000); }
    }
    return meshed(bodies.map(weld));
  },
  async usdz({ bytes }, id) {
    if (existsSync(usdchecker)) {
      const file = join(folder, `${id}.usdz`);
      writeFileSync(file, bytes);
      expect(execFileSync(usdchecker, ["--arkit", file], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] })).toContain("Success");
    }
    const usda = text(unzipSync(bytes)["slate.usda"]), list = (kind: string) => Array.from(usda.matchAll(new RegExp(`${kind} = \\[(.*)\\]`, "g")), (m) => m[1].match(/-?[\d.]+(?:e-?\d+)?/g)!.map(Number));
    const faces = list("faceVertexIndices");
    return meshed(list("points").map((points, i) => weld(faces[i].flatMap((v) => [points[v * 3] * 1000, -points[v * 3 + 2] * 1000, points[v * 3 + 1] * 1000]))));
  },
};

describe("a stored slate, all the way to each file", () => {
  for (const format of Object.keys(SOLID_FORMATS) as SolidFormat[]) describe(format, () => {
    for (const f of fixtures) it(f.id, async () => {
      const file = await engine.write({ slate: f.slate, format, name: `Slate ${f.id}` }).catch((error) => { if (!isSolidRefusal(error)) throw error; return error; });
      const codes: string[] = f.refuses[format] ?? [], checked = await engine.check({ slate: f.slate, for: "any", format });
      if (isSolidRefusal(file)) {
        const stops = file.issues.filter((issue) => issue.level === "stop");
        expect(checked.ok).toBe(false);
        if (!f.open.includes(format)) expect([...new Set(stops.map((issue) => issue.code))].sort()).toEqual([...codes].sort());
        // Each says something a person can act on; what is about notes names them.
        for (const stop of stops) { expect(stop.message.length).toBeGreaterThan(20); if (!/scale_needed|nothing_solid|too_/.test(stop.code) && !/^\d+ more /.test(stop.message)) expect(stop.noteIds.length).toBeGreaterThan(0); }
        return;
      }
      expect(codes).toEqual([]);
      expect(checked.ok).toBe(true);
      expect(file.extension).toBe(format === "obj" ? "zip" : format);
      const scale = f.model.space.mmPerUnit ?? 1, { min, max } = f.model.bounds, size = min.map((low: number, i: number) => (max[i] - low) * scale), volume = f.volume * scale ** 3;
      if (format === "svg") {
        const made = text(file.bytes), [, w, h] = /<svg[^>]* width="([\d.]+)mm" height="([\d.]+)mm"/.exec(made)!;
        expect([Number(w), Number(h)]).toEqual([expect.closeTo(size[0], 3), expect.closeTo(size[1], 3)]);
        expect(made).toContain(`viewBox="0 0 ${w} ${h}"`);
        return;
      }
      if (format === "dxf") { expect(text(file.bytes)).toContain("AC1015"); return writeFileSync(join(folder, `${f.id}.dxf`), file.bytes); }
      // OpenCascade needs minutes for this one outline of 5,000 pieces; solid-step.test.ts reads its text.
      if (format === "step" && f.id.startsWith("path-200000")) return;
      const held = await READ[format]!(file, f.id), exact = format === "step";
      expect(Math.abs(held.volume / volume - 1)).toBeLessThan(exact ? 1e-4 : 3e-3);
      // STEP's box is OpenCascade's own, which it draws a hair wide.
      held.size.forEach((side, i) => expect(Math.abs(side - size[i])).toBeLessThan(exact ? 1e-3 : f.model.space.mmPerUnit ? 0.045 : 0.21));
      if (format !== "stl") expect(held.solids).toBeGreaterThanOrEqual(f.model.solids.length);
    }, 120_000);
  });

  it("is the same file, byte for byte, whatever its notes turn into when they are presented; only GLB and USDZ carry what they are made of", async () => {
    const f = fixtures.find((one) => one.slate.nodes.length > 1 && !Object.keys(one.refuses).some((format) => one.refuses[format].length))!, told = structuredClone(f.slate);
    told.nodes.forEach((node: any, i: number) => { node.options.solidForm = ["ball glass", "gem", "panel stands"][i % 3]; });
    const shaped = structuredClone(told);
    for (const node of shaped.nodes as any[]) node.options.solidForm = node.options.solidForm.replace(" glass", "");
    for (const format of Object.keys(SOLID_FORMATS) as SolidFormat[]) {
      const [plain, formed] = [await engine.write({ slate: f.slate, format, name: "Same" }), await engine.write({ slate: told, format, name: "Same" })].map(({ bytes }) => Buffer.from(bytes));
      expect(plain.length).toBeGreaterThan(100);
      const carries = format === "glb" || format === "usdz";
      expect(formed.equals(plain), format).toBe(!carries);
      if (carries) expect(Buffer.from((await engine.write({ slate: shaped, format, name: "Same" })).bytes).equals(plain), `${format} without a surface`).toBe(true);
    }
  }, 60_000);

  (python ? it : it.skip)("ezdxf finds nothing to mend in the DXF files, and the areas and sizes of the fixtures (needs SLATEBOX_EZDXF)", () => {
    const got = JSON.parse(execFileSync(python!, ["-I", "tests/fixtures/solid/dxf_audit.py", folder], { encoding: "utf8", maxBuffer: 1e8 }));
    const made = fixtures.filter((f) => got[f.id]);
    expect(made.length).toBeGreaterThan(12);
    for (const f of made) {
      const scale = f.model.space.mmPerUnit!, { min, max } = f.model.bounds;
      expect([f.id, got[f.id].errors, got[f.id].fixes, got[f.id].units]).toEqual([f.id, [], [], 4]);
      for (const axis of [0, 1]) expect(Math.abs(got[f.id].max[axis] - got[f.id].min[axis] - (max[axis] - min[axis]) * scale), f.id).toBeLessThan(0.02);
      // Every outline counts whole there, holes as well. A cut left for the writer is in no outline of the model.
      const all = f.model.solids.flatMap((s) => s.regions).reduce((sum, { outer, holes }) => sum + [outer, ...holes].reduce((each, loop) => each + Math.abs(regionArea({ outer: loop, holes: [] })), 0), 0) * scale ** 2;
      if (!f.open.includes("dxf") && !f.model.solids.some((s) => s.crossCuts.length)) expect(Math.abs(got[f.id].area / all - 1), f.id).toBeLessThan(2e-3);
    }
  }, 60_000);
});
