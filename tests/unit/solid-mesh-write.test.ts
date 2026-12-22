/** From the slate as it is stored to a mesh file, the way a download goes: refused by name, or closed and the right size. */
import { readFileSync } from "node:fs";
import { beforeAll, describe, expect, it } from "vitest";
import { isSolidRefusal, loadKernel } from "../../src/solid";
import { resolveSolids } from "../../src/solid/core";
import { needsKernel } from "../../src/solid/write/merge";
import { writeSolids } from "../../src/solid/files";
import type { Kernel, SolidFormat } from "../../src/solid/types";
import { solidFixtures } from "../fixtures/solid/index.mjs";

const MESH: SolidFormat[] = ["3mf", "stl", "glb", "obj", "usdz"];
let kernel: Kernel;
beforeAll(async () => {
  const file = readFileSync("node_modules/manifold-3d/manifold.wasm");
  kernel = await loadKernel(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer);
});

describe("a stored slate as a mesh file", () => {
  for (const f of solidFixtures()) it(f.id, async () => {
    const model = resolveSolids(f.slate);
    for (const format of MESH) {
      const codes: string[] | undefined = f.refuses[format];
      if (codes) {
        const refused = await writeSolids(model, { format, name: "x", kernel }).then(() => null, (error) => error);
        expect(isSolidRefusal(refused), format).toBe(true);
        expect(refused.issues.filter((issue: any) => issue.level === "stop").map((issue: any) => issue.code).sort(), format).toEqual([...codes].sort());
        continue;
      }
      // With no kernel only where needsKernel says there is no need for one.
      const file = await writeSolids(model, { format, name: "x", ...(needsKernel(model, { format }) ? { kernel } : {}) });
      expect(file.bytes.length, format).toBeGreaterThan(100);
      expect(file.extension).toBe(format === "obj" ? "zip" : format);
      expect(file.bodies, format).toBeGreaterThan(0);
      if (format !== "stl") continue;
      // The volume of the triangles in the file itself.
      const view = new DataView(file.bytes.buffer, file.bytes.byteOffset), count = view.getUint32(80, true);
      let volume = 0;
      for (let i = 0; i < count; i++) {
        const p = Array.from({ length: 9 }, (_, k) => view.getFloat32(84 + i * 50 + 12 + k * 4, true));
        volume += (p[0] * (p[4] * p[8] - p[5] * p[7]) - p[1] * (p[3] * p[8] - p[5] * p[6]) + p[2] * (p[3] * p[7] - p[4] * p[6])) / 6;
      }
      expect(Math.abs(volume / f.volumeMm3! - 1)).toBeLessThan(3e-3);
      expect(file.bodies).toBe(f.bodies);
    }
  }, 60_000);
});
