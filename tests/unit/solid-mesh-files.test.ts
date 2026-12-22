/**
 * The five mesh files, read back by other people's code: the Khronos validator for GLB, Apple's usdchecker for USDZ (on a
 * Mac), three's loaders for the rest, and a reader of our own that checks edges and volume from the bytes.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { unzipSync, zipSync } from "fflate";
import validator from "gltf-validator";
import { Box3, Mesh, type Object3D } from "three";
import { ThreeMFLoader } from "three/examples/jsm/loaders/3MFLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { beforeAll, describe, expect, it } from "vitest";
import { auditMesh } from "../../src/solid/audit";
import { resolveSolids } from "../../src/solid/resolve";
import { writeSolids } from "../../src/solid/write";
import { countBodies } from "../../src/solid/write/bodies";
import { loadKernel } from "../../src/solid/kernel";
import { lineMesh } from "../../src/solid/lineMesh";
import type { Kernel, KernelMesh, SolidModel, SolidWriter, WrittenBytes } from "../../src/solid/types";
import { writeGlb } from "../../src/solid/write/glb";
import { writeObj } from "../../src/solid/write/obj";
import { writeStl } from "../../src/solid/write/stl";
import { write3mf } from "../../src/solid/write/threemf";
import { writeUsdz } from "../../src/solid/write/usdz";
import { box, model as modelOf, region, solid } from "../fixtures/solid/build.mjs";
import { fixture, solidFixtures } from "../fixtures/solid/index.mjs";

let kernel: Kernel;
beforeAll(async () => {
  const file = readFileSync("node_modules/manifold-3d/manifold.wasm");
  kernel = await loadKernel(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer);
});
const write = (writer: SolidWriter, model: SolidModel, format: any, more = {}): Promise<WrittenBytes> => writer(model, { format, name: "Test slate", kernel, ...more });
const text = (bytes: Uint8Array) => new TextDecoder("utf-8", { fatal: true }).decode(bytes);
const buffer = (bytes: Uint8Array) => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;

/** Vertices at one place made one: what a program that has no vertex numbers sees. */
function weld(places: number[]): KernelMesh {
  const number = new Map<string, number>(), positions: number[] = [], indices: number[] = [];
  for (let i = 0; i < places.length; i += 3) {
    const key = places.slice(i, i + 3).join();
    if (!number.has(key)) { number.set(key, positions.length / 3); positions.push(...places.slice(i, i + 3)); }
    indices.push(number.get(key)!);
  }
  return { positions: Float64Array.from(positions), indices: Uint32Array.from(indices) };
}
const trianglesOf = (mesh: Mesh): number[] => {
  const place = mesh.geometry.getAttribute("position"), index = mesh.geometry.getIndex(), out: number[] = [];
  mesh.updateWorldMatrix(true, false);
  const count = index ? index.count : place.count, m = mesh.matrixWorld.elements;
  for (let i = 0; i < count; i++) {
    const v = index ? index.getX(i) : i, [x, y, z] = [place.getX(v), place.getY(v), place.getZ(v)];
    out.push(m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]);
  }
  return out;
};
const meshesIn = (root: Object3D): Mesh[] => { const out: Mesh[] = []; root.traverse((one) => { if ((one as Mesh).isMesh) out.push(one as Mesh); }); return out; };
const sizeOf = (places: ArrayLike<number>) => [0, 1, 2].map((axis) => { let low = Infinity, high = -Infinity; for (let i = axis; i < places.length; i += 3) { low = Math.min(low, places[i]); high = Math.max(high, places[i]); } return high - low; });

/** mm in a unit, the size the file must have in mm, and how far a volume may be off by its curves. */
function wanted(f: ReturnType<typeof fixture>) {
  const scale = f.model.space.mmPerUnit ?? 1, { min, max } = f.model.bounds;
  return { scale, size: min.map((v, i) => (max[i] - v) * scale), volume: f.volume * scale ** 3 };
}
const files = solidFixtures().filter((f) => f.model.solids.length);

describe("STL", () => {
  for (const f of files) it(f.id, async () => {
    const { bytes, bodies } = await write(writeStl, f.model, "stl"), { size, volume } = wanted(f), view = new DataView(buffer(bytes));
    expect(text(bytes.subarray(0, 5))).not.toBe("solid");
    expect(bytes.length).toBe(84 + 50 * view.getUint32(80, true));
    const places = Array.from(new STLLoader().parse(buffer(bytes)).getAttribute("position").array), mesh = weld(places), audit = auditMesh(mesh);
    expect(audit.badEdges).toBe(0);
    expect(Math.abs(audit.volume - volume) / volume).toBeLessThan(2e-3);
    sizeOf(places).forEach((side, i) => expect(Math.abs(side - size[i])).toBeLessThan(0.045));
    expect(Math.min(...mesh.positions.filter((_, i) => i % 3 === 2))).toBe(0);
    expect(bodies).toBe(f.bodies);
    // The normal written is the one the triangle has.
    for (let at = 84; at < Math.min(bytes.length, 84 + 50 * 400); at += 50) {
      const v = Array.from({ length: 12 }, (_, i) => view.getFloat32(at + 4 * i, true)), u = [v[6] - v[3], v[7] - v[4], v[8] - v[5]], w = [v[9] - v[3], v[10] - v[4], v[11] - v[5]];
      expect(v[0] * (u[1] * w[2] - u[2] * w[1]) + v[1] * (u[2] * w[0] - u[0] * w[2]) + v[2] * (u[0] * w[1] - u[1] * w[0])).toBeGreaterThan(0);
    }
  }, 30_000);
});

describe("3MF", () => {
  for (const f of files) it(f.id, async () => {
    const { bytes, bodies } = await write(write3mf, f.model, "3mf"), { size, volume } = wanted(f), inside = unzipSync(bytes);
    expect(Object.keys(inside)).toEqual(["[Content_Types].xml", "_rels/.rels", "3D/3dmodel.model"]);
    const xml = text(inside["3D/3dmodel.model"]);
    expect(xml).toContain('<model unit="millimeter"');
    const document = new DOMParser().parseFromString(xml, "application/xml");
    expect(document.getElementsByTagName("parsererror").length).toBe(0);
    const objects = Array.from(document.getElementsByTagName("object")), colors = new Map(Array.from(document.getElementsByTagName("m:colorgroup"), (g) => [g.getAttribute("id"), Array.from(g.children, (c) => c.getAttribute("color"))]));
    expect(Array.from(document.getElementsByTagName("item"), (item) => item.getAttribute("objectid"))).toEqual(objects.map((o) => o.getAttribute("id")));
    expect(objects.map((o) => o.getAttribute("name"))).toEqual(f.model.solids.map((s) => s.name));
    expect(objects.map((o) => colors.get(o.getAttribute("pid")))).toEqual(f.model.solids.map((s) => ["#" + s.color.slice(0, 3).map((v: number) => Math.round(v * 255).toString(16).padStart(2, "0")).join("").toUpperCase() + "FF"]));
    let sum = 0, count = 0;
    const all: number[] = [];
    // The numbers from the text: jsdom takes a minute over 20,000 elements.
    for (const object of xml.split("<object ").slice(1)) {
      const read = (tag: string, names: string[]) => Array.from(object.matchAll(new RegExp(`<${tag} ${names.map((n) => `${n}="([^"]+)"`).join(" ")}/>`, "g")), (m) => m.slice(1).map(Number)).flat();
      const mesh = { positions: Float64Array.from(read("vertex", ["x", "y", "z"])), indices: Uint32Array.from(read("triangle", ["v1", "v2", "v3"])) }, audit = auditMesh(mesh);
      expect(audit).toMatchObject({ ok: true, badEdges: 0 });
      sum += audit.volume;
      count += countBodies(mesh);
      for (const v of mesh.positions) all.push(v);
    }
    expect(Math.abs(sum - volume) / volume).toBeLessThan(2e-3);
    sizeOf(all).forEach((side, i) => expect(Math.abs(side - size[i])).toBeLessThan(0.045));
    expect(count).toBe(bodies);
  }, 60_000);

  it("three's own reader finds each part", async () => {
    const { model } = fixture("boss-on-plate"), inside = unzipSync((await write(write3mf, model, "3mf")).bytes);
    // A browser finds <m:colorgroup> by its own name; jsdom only with no prefix.
    inside["3D/3dmodel.model"] = new TextEncoder().encode(text(inside["3D/3dmodel.model"]).replace(/<(\/?)m:/g, "<$1"));
    const root = new ThreeMFLoader().parse(buffer(zipSync(inside))), meshes = meshesIn(root);
    expect(meshes.length).toBe(2);
    expect(meshes.map((m) => Array.from(m.geometry.getAttribute("color").array.slice(0, 3), (v) => Math.round((v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055) * 255)))).toEqual(model.solids.map((one) => one.color.slice(0, 3).map((v: number) => Math.round(v * 255))));
    const size = new Box3().setFromObject(root), sides = [size.max.x - size.min.x, size.max.y - size.min.y, size.max.z - size.min.z];
    [100, 80, 7].forEach((side, i) => expect(sides[i]).toBeCloseTo(side, 4));
  });
});

describe("GLB", () => {
  for (const f of files) it(f.id, async () => {
    const { bytes } = await write(writeGlb, f.model, "glb"), { size, volume } = wanted(f);
    const { issues } = await validator.validateBytes(bytes, { maxIssues: 20 });
    expect(issues.messages.filter((m: any) => m.severity < 2)).toEqual([]);
    expect([issues.numErrors, issues.numWarnings]).toEqual([0, 0]);
    const { scene, parser } = await new GLTFLoader().parseAsync(buffer(bytes), ""), nodes = parser.json.nodes;
    const parts = nodes.filter((n: any) => n.extras);
    expect(parts.map((n: any) => [n.name, n.extras.noteIds])).toEqual(f.model.solids.map((s) => [s.name, s.noteIds]));
    expect(nodes.length).toBe(parts.length + (f.model.lines.length ? 1 : 0));
    let sum = 0;
    const all: number[] = [], shown = scene.children;
    f.model.solids.forEach((one, i) => {
      const [mesh] = meshesIn(shown[i]), places = trianglesOf(mesh), audit = auditMesh(weld(mesh.geometry.getIndex()!.count ? Array.from(mesh.geometry.getIndex()!.array, (v) => [0, 1, 2].map((k) => mesh.geometry.getAttribute("position").array[v * 3 + k])).flat() : []));
      expect([one.id, audit.badEdges]).toEqual([one.id, 0]);
      sum += audit.volume * 1e9;
      for (const v of places) all.push(v * 1000);
      // Linear light, so the color on screen is the note's own.
      const { color } = mesh.material as any;
      [color.r, color.g, color.b].forEach((v: number, k: number) => expect(v).toBeCloseTo(one.color[k] <= 0.04045 ? one.color[k] / 12.92 : ((one.color[k] + 0.055) / 1.055) ** 2.4, 6));
    });
    expect(Math.abs(sum - volume) / volume).toBeLessThan(2e-3);
    const [x, up, y] = sizeOf(all);
    [x, y, up].forEach((side, i) => expect(Math.abs(side - size[i])).toBeLessThan(0.21));
  }, 30_000);

  it("faces and shades: up is up, nothing is mirrored, a curve is smooth and an edge is sharp", async () => {
    const { scene } = await new GLTFLoader().parseAsync(buffer((await write(writeGlb, fixture("l-plate").model, "glb")).bytes), "");
    const places = trianglesOf(meshesIn(scene)[0]), tops: Array<[number, number]> = [];
    for (let i = 0; i < places.length; i += 3) if (places[i + 1] > 0.0029) tops.push([places[i], places[i + 2]]);
    // The L's short leg is at the left and toward the viewer (larger z: down on the slate).
    expect(tops.some(([x, z]) => x < -0.05 && z > 0.03)).toBe(true);
    expect(tops.some(([x, z]) => x > 0.05 && z > 0.03)).toBe(false);
    const boss = (await new GLTFLoader().parseAsync(buffer((await write(writeGlb, fixture("boss-on-plate").model, "glb")).bytes), "")).scene.children[0] as Mesh;
    const place = boss.geometry.getAttribute("position"), normal = boss.geometry.getAttribute("normal");
    for (let v = 0; v < place.count; v++) {
      const [nx, ny, nz] = [normal.getX(v), normal.getY(v), normal.getZ(v)], out = Math.hypot(place.getX(v), place.getZ(v));
      if (Math.abs(ny) > 0.5) expect(Math.abs(ny)).toBeCloseTo(1, 5);
      else expect((nx * place.getX(v) + nz * place.getZ(v)) / out).toBeGreaterThan(0.999);
    }
  });

  it("lines are in unless they are asked out, and slope between two heights with their heads", async () => {
    const { model } = fixture("diagram");
    const names = async (more: any, of = model) => (await new GLTFLoader().parseAsync(buffer((await write(writeGlb, of, "glb", more)).bytes), "")).parser.json.nodes.map((n: any) => n.name);
    expect(await names({})).toContain("Lines");
    expect(await names({ lines: false })).not.toContain("Lines");
    const line = { ...model.lines[0], zEnds: [8, 48] as [number, number], z: 48 }, mesh = lineMesh(line);
    expect(auditMesh(mesh)).toMatchObject({ badEdges: 0, empty: 0 });
    const lowest = (x: number) => { let z = Infinity; for (let i = 0; i < mesh.positions.length; i += 3) if (Math.abs(mesh.positions[i] - x) < 1e-6) z = Math.min(z, mesh.positions[i + 2]); return z; };
    expect(lowest(350)).toBeCloseTo(8, 6);
    expect(lowest(632)).toBeCloseTo(48, 6);
    // The head goes on at the line's own slope, past its end.
    expect(lowest(650)).toBeCloseTo(48 + (40 / 282) * 18, 6);
    const flat = lineMesh(model.lines[0]);
    expect(Math.min(...flat.positions.filter((_, i) => i % 3 === 2))).toBe(8);
  });

  it("a see-through part stays see-through", async () => {
    const model = modelOf({ solids: [solid("p", [region(box(0, 0, 10, 10))], { color: [1, 0, 0, 0.5] })] }), bytes = (await write(writeGlb, model, "glb")).bytes;
    expect((await new GLTFLoader().parseAsync(buffer(bytes), "")).parser.json.materials).toEqual([{ pbrMetallicRoughness: { baseColorFactor: [1, 0, 0, 0.5], metallicFactor: 0, roughnessFactor: 0.8 }, alphaMode: "BLEND" }]);
  });
});

describe("OBJ", () => {
  for (const f of files) it(f.id, async () => {
    const inside = unzipSync((await write(writeObj, f.model, "obj")).bytes), { size, volume } = wanted(f);
    expect(Object.keys(inside)).toEqual(["Test_slate.obj", "Test_slate.mtl"]);
    const obj = text(inside["Test_slate.obj"]), mtl = text(inside["Test_slate.mtl"]);
    expect(obj).toContain("\nmtllib Test_slate.mtl\n");
    expect(obj + mtl).toMatch(/^[\n\x20-\x7e]*$/);
    const meshes = meshesIn(new OBJLoader().parse(obj)), names = obj.match(/^o .+$/gm)!.map((l) => l.slice(2));
    expect(meshes.map((m) => m.name)).toEqual(names);
    expect(new Set(names).size).toBe(f.model.solids.length);
    expect(obj.match(/^usemtl .+$/gm)!.map((l) => l.slice(7))).toEqual(mtl.match(/^newmtl .+$/gm)!.map((l) => l.slice(7)));
    expect(mtl.match(/^Kd .+$/gm)!.map((l) => l.slice(3).split(" ").map((v) => +Number(v).toFixed(4)))).toEqual(f.model.solids.map((s) => s.color.slice(0, 3).map((v: number) => +v.toFixed(4))));
    let sum = 0;
    const all: number[] = [];
    for (const mesh of meshes) {
      const places = trianglesOf(mesh).map((v) => v * 1000), audit = auditMesh(weld(places));
      expect(audit.badEdges).toBe(0);
      sum += audit.volume;
      for (const v of places) all.push(v);
    }
    expect(Math.abs(sum - volume) / volume).toBeLessThan(2e-3);
    const [x, up, y] = sizeOf(all);
    [x, y, up].forEach((side, i) => expect(Math.abs(side - size[i])).toBeLessThan(0.21));
  }, 30_000);
});

describe("USDZ", () => {
  const checker = "/usr/bin/usdchecker", folder = mkdtempSync(join(tmpdir(), "solid-usdz-"));
  const start = (bytes: Uint8Array) => { const view = new DataView(buffer(bytes)); return 30 + view.getUint16(26, true) + view.getUint16(28, true); };
  for (const f of files) it(f.id, async () => {
    const { bytes } = await write(writeUsdz, f.model, "usdz"), { size, volume } = wanted(f), view = new DataView(buffer(bytes));
    expect(view.getUint16(8, true)).toBe(0);
    expect(start(bytes) % 64).toBe(0);
    const usda = text(unzipSync(bytes)["slate.usda"]);
    expect(text(bytes.subarray(start(bytes), start(bytes) + 10))).toBe("#usda 1.0\n");
    const list = (kind: string) => Array.from(usda.matchAll(new RegExp(`${kind} = \\[(.*)\\]`, "g")), (m) => m[1].match(/-?[\d.]+/g)!.map(Number));
    const points = list("points"), faces = list("faceVertexIndices"), extents = list("extent"), normals = list("normals");
    let sum = 0;
    points.forEach((positions, i) => {
      const audit = auditMesh({ positions: Float64Array.from(positions), indices: Uint32Array.from(faces[i]) });
      expect(audit.badEdges).toBe(0);
      expect(normals[i].length).toBe(faces[i].length * 3);
      sum += audit.volume * 1e9;
      [0, 1, 2].forEach((axis) => {
        const along = positions.filter((_, k) => k % 3 === axis);
        expect([Math.min(...along), Math.max(...along)]).toEqual([extents[i][axis], extents[i][axis + 3]]);
      });
    });
    expect(points.length).toBe(f.model.solids.length);
    expect(Math.abs(sum - volume) / volume).toBeLessThan(2e-3);
    const [x, up, y] = sizeOf(points.flat());
    [x, y, up].forEach((side, i) => expect(Math.abs(side * 1000 - size[i])).toBeLessThan(0.21));
    if (!existsSync(checker)) return;
    const file = join(folder, `${f.id}.usdz`);
    writeFileSync(file, bytes);
    expect(execFileSync(checker, ["--arkit", file], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })).toContain("Success!");
  }, 60_000);
});

describe("every mesh file", () => {
  const writers: Array<[string, SolidWriter]> = [["stl", writeStl], ["3mf", write3mf], ["glb", writeGlb], ["obj", writeObj], ["usdz", writeUsdz]];
  it("is the same bytes each time, and carries the time it is given", async () => {
    const { model } = fixture("boss-on-plate"), later = "2026-12-21T10:00:00Z";
    for (const [format, writer] of writers) {
      const [a, b, c] = [await write(writer, model, format), await write(writer, model, format), await write(writer, model, format, { savedAt: later })];
      expect(Buffer.from(a.bytes).equals(Buffer.from(b.bytes)), format).toBe(true);
      expect(Buffer.from(a.bytes).equals(Buffer.from(c.bytes)), format).toBe(format === "stl" || format === "glb");
    }
  });
  it("moves to 0, 0 and keeps its size far from where the slate begins", async () => {
    const at = 2e6, near = modelOf({ solids: [solid("p", [region(box(0, 0, 100, 3))])] }), far = modelOf({ solids: [solid("p", [region(box(at, at, 100, 3))])] });
    for (const [format, writer] of writers) expect(Buffer.from((await write(writer, near, format)).bytes).equals(Buffer.from((await write(writer, far, format)).bytes)), format).toBe(true);
  });
  it("says which part is left out because another holds it, and refuses a slate with nothing solid", async () => {
    const model = modelOf({ solids: [solid("in", [region(box(100, 100, 50, 50))], { name: "Core" }), solid("p", [region(box(0, 0, 400, 300))])] });
    for (const [format, writer] of writers.slice(1)) {
      const { warnings, bodies } = await write(writer, model, format);
      expect([bodies, warnings.map((w) => [w.code, w.level, w.noteIds, w.message])]).toEqual([1, [["solids_overlap", "warn", ["in"], '"Core" lies wholly inside another part, so it is not in this file.']]]);
    }
    for (const [format, writer] of writers) await expect(write(writer, fixture("empty").model, format)).rejects.toThrow(/nothing solid/);
  });
});

describe("the stated size and the file", () => {
  it("no splinter stands where a hole's curve only touches the note", async () => {
    // The oval's left end is on the plate's left corner, 320 units from what it leaves of the rest.
    const cut = (id: string, xPos: number, yPos: number, width: number, height: number, more: any) => ({ options: { id, xPos, yPos, width, height, backgroundColor: "#3366cc", groupId: "g", ...more } });
    const model = resolveSolids({
      options: { space3d: { v: 1, mmPerUnit: 0.1, unit: "mm", thickness: 25 } }, associations: [],
      nodes: [
        cut("a", 240, 240, 400, 800, { shape: "custom", vectorPath: "M50 0L100 100L0 100Z", solidKind: "add" }),
        cut("b", 180, 240, 160, 700, { shape: "M25 0L75 0L100 50L75 100L25 100L0 50Z", rotate: { rotationAngle: 180 }, solidKind: "add" }),
        cut("hole", 180, -180, 352, 1540, { shape: "ellipse", rotate: { rotationAngle: 180 }, solidKind: "cut" }),
      ],
    } as any);
    const { bytes, size, bodies } = await writeSolids(model, { format: "stl", name: "Test slate", kernel }), box = new Box3().setFromObject(new Mesh(new STLLoader().parse(buffer(bytes))));
    expect(bodies).toBe(1);
    expect(size!.x).toBeCloseTo(14.118, 3);
    expect(Math.abs(box.max.x - box.min.x - size!.x)).toBeLessThan(0.04);
    expect(Math.abs(box.max.y - box.min.y - size!.y)).toBeLessThan(0.04);
  });
});
