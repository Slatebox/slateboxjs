/** The seam itself: what slateboxjs/solid offers, and that the libraries beside it are the ones that were chosen. */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import * as solid from "../../src/solid";
import { loadManifold } from "../../src/solid/manifoldModule";
import { fixture } from "../fixtures/solid/index.mjs";

const pkg = (path: string) => JSON.parse(readFileSync(path, "utf8"));

describe("slateboxjs/solid", () => {
  it("offers every function the plan names, and fetches the ones that do the work on first use", async () => {
    const work = await solid.loadSolids();
    for (const name of ["resolveSolids", "checkSolids", "meshSolids", "writeSolids", "drawSolids", "rescaleOperations", "solidLayers", "outlineSolids"]) {
      expect(typeof (work as any)[name], name).toBe("function");
      expect(solid).not.toHaveProperty(name);
    }
    for (const name of ["loadKernel", "solidEngine", "formatLength", "safeFileName"]) expect(typeof (solid as any)[name], name).toBe("function");
  });

  it("describes all eight file types, and which need a real size", () => {
    expect(Object.keys(solid.SOLID_FORMATS)).toEqual(["step", "dxf", "svg", "3mf", "stl", "glb", "obj", "usdz"]);
    expect(Object.entries(solid.SOLID_FORMATS).filter(([, f]) => !f.needsScale).map(([id]) => id)).toEqual(["glb", "obj", "usdz"]);
    for (const [id, f] of Object.entries(solid.SOLID_FORMATS)) expect(Object.keys(fixture("empty").refuses)).toContain(id), expect(f.mimeType).toMatch(/^[a-z]+\/[\w.+-]+$/);
  });

  it("knows a refusal again after it came through a worker", () => {
    const issues: solid.Issue[] = [{ code: "scale_needed", level: "stop", noteIds: [], message: "Set a real size first." }, { code: "thin_part", level: "warn", noteIds: ["a"], message: "Thin." }];
    const refusal = new solid.SolidRefusal(issues);
    expect(refusal).toBeInstanceOf(Error);
    expect(refusal.message).toBe("Set a real size first.");
    expect(solid.isSolidRefusal(refusal)).toBe(true);
    expect(solid.isSolidRefusal(JSON.parse(JSON.stringify({ name: refusal.name, issues })))).toBe(true);
    for (const other of [new Error("x"), null, { name: "SolidRefusal" }]) expect(solid.isSolidRefusal(other)).toBe(false);
  });

  it("starts manifold from bytes it is given", async () => {
    const file = readFileSync("node_modules/manifold-3d/manifold.wasm");
    const m = await loadManifold(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer);
    const a = m.Manifold.cube([10, 10, 10]), b = a.translate([5, 5, 5]), both = a.add(b);
    expect(both.volume()).toBeCloseTo(1875, 6);
    for (const made of [a, b, both]) made.delete();
  });

  it("ships its libraries inside the build at pinned versions, and never OpenCascade", () => {
    const { dependencies, devDependencies } = pkg("package.json");
    expect(["earcut", "fflate", "manifold-3d", "three", "gltf-validator", "occt-wasm"].map((name) => devDependencies[name])).toEqual(["3.2.5", "0.8.4", "4.0.0", "0.188.0", "2.0.0-dev.3.10", "5.28.0"]);
    for (const [name, license, file] of [["earcut", "ISC", "earcut-ISC"], ["fflate", "MIT", "fflate-MIT"], ["manifold-3d", "Apache-2.0", "manifold-3d-Apache-2.0"], ["three", "MIT", "three-MIT"]]) {
      expect(dependencies[name]).toBeUndefined();
      expect(pkg(`node_modules/${name}/package.json`).license).toBe(license);
      expect(readFileSync(`licenses/${file}.txt`, "utf8")).toBe(readFileSync(`node_modules/${name}/LICENSE`, "utf8"));
    }
  });
});
