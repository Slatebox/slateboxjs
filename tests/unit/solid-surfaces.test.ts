// What a note is made of (glossy, glass, metal, glow): from its words to the view, the picture and the files. Files to
// print or to cut are the same bytes with it and without it; GLB and USDZ carry it.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { unzipSync } from "fflate";
import validator from "gltf-validator";
import { beforeAll, describe, expect, it } from "vitest";
import { SURFACES, surfaceOf } from "../../src/solid/body";
import { checkSolids } from "../../src/solid/check";
import { solidEngine } from "../../src/solid/engine";
import { loadKernel } from "../../src/solid/kernel";
import { drawSolids } from "../../src/solid/picture";
import { resolveSolids } from "../../src/solid/resolve";
import type { Kernel, SolidFormat, StoredSlate } from "../../src/solid/types";
import { writeSolids } from "../../src/solid/write";
import { note, slate } from "../fixtures/solid/build.mjs";

let kernel: Kernel;
beforeAll(async () => {
  const file = readFileSync("node_modules/manifold-3d/manifold.wasm");
  kernel = await loadKernel(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer);
});

/** A plate with a post and a hole, and a round one beside it, a ball when it is presented; every solid note of `surface`. */
const things = (surface?: string, scale: Parameters<typeof slate>[1] = undefined) => {
  const form = (body = "") => { const words = [body, surface].filter(Boolean).join(" "); return words ? { solidForm: words } : {}; };
  return slate([
    note("plate", 0, 0, 400, 300, { text: "Plate", backgroundColor: "#2f6fed", ...form() }), note("post", 40, 40, 80, 80, { text: "Post", backgroundColor: "#f97316", ...form("box") }),
    note("bore", 250, 150, 60, 60, { shape: "circle", vectorPath: "circle", solidKind: "cut" }), note("ball", 500, 0, 120, 120, { shape: "circle", vectorPath: "circle", text: "Ball", ...form("ball") }),
  ], scale) as StoredSlate;
};
const flatThings = (surface?: string) => { const all = things(surface); return { ...all, nodes: all.nodes.filter(({ options }: any) => !["ball", "post"].includes(options.id)) } as StoredSlate; };
const write = (from: StoredSlate, format: SolidFormat) => writeSolids(resolveSolids(from), { format, name: "Test slate", savedAt: "2026-12-27T00:00:00Z", kernel } as any);
const hash = (bytes: Uint8Array) => createHash("sha256").update(bytes).digest("hex");
const gltf = (bytes: Uint8Array) => JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + new DataView(bytes.buffer, bytes.byteOffset).getUint32(12, true))));

describe("the word", () => {
  it("is the surface among the words of a form; matte and anything unknown is plain", () => {
    expect(SURFACES.map((word) => surfaceOf(`sphere ${word} stands`))).toEqual(["glossy", "glass", "metal", "glow"]);
    for (const none of [undefined, null, 7, "", "matte", "slab matte", "melted", "glassy"]) expect(surfaceOf(none as any), String(none)).toBeUndefined();
  });
  it("goes with the solid and with the part the view draws, and is on neither where nobody chose one", async () => {
    const engine = solidEngine({});
    for (const surface of [undefined, "matte", ...SURFACES]) {
      const wanted = surface === "matte" ? undefined : surface, { solids } = resolveSolids(things(surface)), built = await engine.build({ slate: things(surface) });
      expect(solids.map((each) => each.surface), String(surface)).toEqual(solids.map(() => wanted));
      expect(built.parts.map((each) => each.surface), String(surface)).toEqual(built.parts.map(() => wanted));
      if (!wanted) expect([...solids, ...built.parts].some((each) => "surface" in each && each.surface !== undefined)).toBe(false);
    }
    engine.destroy();
  });
});

describe("files", () => {
  it("to print and to cut are the same bytes with every surface and without one", async () => {
    for (const format of ["stl", "3mf", "step", "obj"] as SolidFormat[]) {
      const plain = hash((await write(things(), format)).bytes);
      for (const surface of ["matte", ...SURFACES]) expect(hash((await write(things(surface), format)).bytes), `${format} ${surface}`).toBe(plain);
    }
    for (const format of ["dxf", "svg"] as SolidFormat[]) {
      const plain = hash((await write(flatThings(), format)).bytes);
      for (const surface of ["matte", ...SURFACES]) expect(hash((await write(flatThings(surface), format)).bytes), `${format} ${surface}`).toBe(plain);
    }
  });
  it("GLB: metal is metal, glass is seen through, glossy is smooth, a lamp gives light, and it is a valid file", async () => {
    const of = async (surface?: string) => { const { bytes } = await write(things(surface), "glb"), found = await validator.validateBytes(bytes); expect(found.issues.numErrors, String(surface)).toBe(0); return gltf(bytes).materials[0]; };
    const plain = await of();
    expect([plain.pbrMetallicRoughness.metallicFactor, plain.pbrMetallicRoughness.roughnessFactor, plain.alphaMode, plain.emissiveFactor]).toEqual([0, 0.8, undefined, undefined]);
    expect(await of("matte")).toEqual(plain);
    expect((await of("metal")).pbrMetallicRoughness).toMatchObject({ metallicFactor: 1, baseColorFactor: plain.pbrMetallicRoughness.baseColorFactor });
    expect((await of("glossy")).pbrMetallicRoughness.roughnessFactor).toBeLessThan(0.3);
    const glass = await of("glass");
    expect(glass.alphaMode).toBe("BLEND");
    expect(glass.pbrMetallicRoughness.baseColorFactor[3]).toBeLessThan(0.6);
    expect((await of("glow")).emissiveFactor).toEqual(plain.pbrMetallicRoughness.baseColorFactor.slice(0, 3));
  });
  it("GLB: two notes of one color and two surfaces keep both", async () => {
    const both = slate([note("a", 0, 0, 100, 100, { backgroundColor: "#ff0000", solidForm: "metal" }), note("b", 200, 0, 100, 100, { backgroundColor: "#ff0000" }), note("c", 400, 0, 100, 100, { backgroundColor: "#ff0000", solidForm: "metal" })]) as StoredSlate;
    expect(gltf((await write(both, "glb")).bytes).materials.map((each: any) => each.pbrMetallicRoughness.metallicFactor)).toEqual([1, 0]);
  });
  it("USDZ says the same", async () => {
    const of = async (surface?: string) => { const inside = unzipSync((await write(things(surface), "usdz")).bytes); return new TextDecoder().decode(Object.values(inside)[0]); };
    const value = (text: string, name: string) => text.match(new RegExp(`inputs:${name} = ([^\\n]+)`))?.[1];
    const plain = await of(), [metal, glass, glow] = [await of("metal"), await of("glass"), await of("glow")];
    expect([value(plain, "metallic"), value(plain, "roughness"), value(plain, "opacity"), value(plain, "emissiveColor")]).toEqual(["0", "0.8", "1", undefined]);
    expect(await of("matte")).toBe(plain);
    expect([value(metal, "metallic"), Number(value(glass, "opacity")) < 0.6, value(glow, "emissiveColor")]).toEqual(["1", true, value(plain, "diffuseColor")]);
  });
  it("the check says which notes' surface a file leaves out, and nothing of it for GLB and USDZ or for a slate without one", () => {
    const said = (from: StoredSlate, format: SolidFormat) => checkSolids(resolveSolids(from), { for: "any", format }).issues.filter(({ message }) => /surface/.test(message)).map(({ code, level, noteIds, message }) => ({ code, level, noteIds, message }));
    const one = slate([note("lid", 0, 0, 100, 100, { text: "Lid", solidForm: "glass" }), note("lamp", 200, 0, 100, 100, { text: "Lamp", solidForm: "cylinder glow" }), note("x", 400, 0, 100, 100, { text: "Plain" })]) as StoredSlate;
    for (const format of ["stl", "3mf", "step"] as SolidFormat[]) expect(said(one, format), format).toEqual([{ code: "colors_may_drop", level: "warn", noteIds: ["lid", "lamp"], message: "This file holds the shape of “Lid” (glass) and “Lamp” (glowing), not its surface. GLB and USDZ files keep it." }]);
    for (const format of ["glb", "usdz"] as SolidFormat[]) expect(said(one, format), format).toEqual([]);
    for (const format of ["stl", "glb"] as SolidFormat[]) expect(said(things("matte"), format), format).toEqual([]);
  });
});

describe("the picture drawn without a graphics card", () => {
  it("shows each surface, and is the same picture as before without one", () => {
    const of = (surface?: string) => hash(drawSolids(resolveSolids(things(surface)), { view: "corner", width: 300, height: 220, kernel } as any).png), plain = of();
    expect(of("matte")).toBe(plain);
    expect(new Set([plain, ...SURFACES.map(of)]).size).toBe(5);
  });
});
