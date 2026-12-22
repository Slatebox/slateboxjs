// The solid builds read a path with src/solid/svgPath.ts in place of svg.js (vite.solid.config.ts). The two must agree on
// every path a slate can hold, or a file would not be what the canvas draws.
import { readFileSync, readdirSync } from "node:fs";
import { PathArray as SvgJs } from "@svgdotjs/svg.js";
import { describe, expect, it } from "vitest";
import { getShape, getShapeNames, roundedRectPath } from "../../src/core/ShapeRegistry";
import { PathArray } from "../../src/solid/svgPath";
import { solidFixtures } from "../fixtures/solid/index.mjs";

const mine = (d: string) => Array.from(new PathArray(d), (c) => [...c]);
const theirs = (d: string) => Array.from(new SvgJs(d) as any, (c: any) => [...c]);
const real = readdirSync("tests/fixtures/real-slates").flatMap((file) => JSON.parse(readFileSync(`tests/fixtures/real-slates/${file}`, "utf8")).nodes ?? []);

/** Seeded, so a failure comes back. */
function randomPath(seed: number): string {
  let state = seed;
  const next = () => ((state = (state * 48271) % 2147483647) / 2147483647);
  const n = () => [(next() * 200 - 100).toFixed(Math.floor(next() * 4)), (next() * 9).toExponential(2), "-.5", ".25", "7"][Math.floor(next() * 5)];
  const gap = () => [" ", ",", " , ", "\n"][Math.floor(next() * 4)];
  let d = `${next() < 0.5 ? "M" : "m"}${n()}${gap()}${n()}`;
  for (let i = 0; i < 25; i++) {
    const kind = "MLHVCSQTAZ"[Math.floor(next() * 10)], count = ({ M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 } as any)[kind];
    d += next() < 0.5 ? kind : kind.toLowerCase();
    if (kind === "Z") { d += `M${n()} ${n()}`; continue; }
    for (let sets = 1 + Math.floor(next() * 2); sets--;) d += (kind === "A" ? [Math.abs(+n()) + 1, Math.abs(+n()) + 1, n(), next() < 0.5 ? 0 : 1, next() < 0.5 ? 0 : 1, n(), n()] : Array.from({ length: count }, n)).join(gap()) + " ";
  }
  return d;
}

describe("the solid builds' path reader", () => {
  it("reads every built-in shape, fixture and stored outline as svg.js does", () => {
    const paths = [...getShapeNames().map((name) => getShape(name)!.path), roundedRectPath(300, 90), ...[...solidFixtures().flatMap((f) => f.slate.nodes), ...real].map((n: any) => n.options.vectorPath).filter((d) => /^\s*m/i.test(d ?? ""))];
    expect(paths.length).toBeGreaterThan(40);
    // Stored by an old bug on four real notes: svg.js throws on it, this gives nothing. Either way there is no outline.
    const broken = paths.filter((d) => d.includes("NaN"));
    expect([...new Set(broken)]).toEqual(["MNaN,NaN"]);
    expect(() => theirs(broken[0])).toThrow();
    expect(mine(broken[0])).toEqual([]);
    for (const d of paths) if (!broken.includes(d)) expect(mine(d)).toEqual(theirs(d));
  });

  it("reads 300 random paths, compact arc flags and joined numbers as svg.js does", () => {
    for (let seed = 1; seed <= 300; seed++) expect(mine(randomPath(seed * 7919)), `seed ${seed}`).toEqual(theirs(randomPath(seed * 7919)));
    for (const d of ["M0 0A5 5 0 0110 10", "M0 0a5 5 0 1 0-10-10z", "M1-2L.5.5-3-4", "m1 1 2 2 3 3zl4 4", "M0,0,10,10"]) expect(mine(d), d).toEqual(theirs(d));
  });

  // On a path with a fault svg.js either stops there or throws, by the kind of fault; this always stops there.
  it("ends at what is not a path, and takes a hostile one in its stride", () => {
    expect(mine("  M 5 5 h1 0")).toEqual([["M", 5, 5], ["H", 6], ["H", 6]]);
    expect(mine("M0 0L10 10 5")).toEqual([["M", 0, 0], ["L", 10, 10]]);
    for (const d of ["", "x", "L5 5", "5 5", "M"]) expect(mine(d)).toEqual([]);
    const start = performance.now();
    for (const d of ["M0 0" + "1".repeat(400_000), "M" + " ,".repeat(200_000), "M0 0" + "L1 1".repeat(100_000), "M0 0" + ".".repeat(400_000)]) mine(d);
    expect(performance.now() - start).toBeLessThan(1500);
  });
});
