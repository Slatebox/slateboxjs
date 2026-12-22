/** Outlines: exact where the canvas's shape is, fill rules, crossings and the rounding of drawing programs. */
import { describe, expect, it, vi } from "vitest";
import { getShapeNames } from "../../src/core/ShapeRegistry";
import { loopBounds, regionArea } from "../../src/solid/geom";
import { combine, flatArea, holds, relate } from "../../src/solid/loops";
import { noteOutline } from "../../src/solid/profile";
import type { Region } from "../../src/solid/types";
import { box, circle, oval, region, turned } from "../fixtures/solid/build.mjs";
import { compareRegions } from "../fixtures/solid/index.mjs";

const other = vi.hoisted(() => ({ cuts: true }));
vi.mock("../../src/solid/boolean2d", async (actual) => { const real = await actual<typeof import("../../src/solid/boolean2d")>(); return { ...real, boolean2d: (...a: Parameters<typeof real.boolean2d>) => (other.cuts ? real.boolean2d(...a) : null) }; });
vi.mock("../../src/solid/arrange", async (actual) => { const real = await actual<typeof import("../../src/solid/arrange")>(); return { ...real, wound: (...a: Parameters<typeof real.wound>) => (other.cuts ? real.wound(...a) : null) }; });
const without = <T>(run: () => T): T => { other.cuts = false; try { return run(); } finally { other.cuts = true; } };

const outline = (path: string, fillRule = "nonzero", size = 1000) => noteOutline({ width: size, height: size, xPos: 0, yPos: 0, vectorPath: path, fillRule });
const area = (regions: Region[]) => regions.reduce((sum, each) => sum + regionArea(each), 0);

describe("the canvas's shapes", () => {
  // tests/e2e/solid-outlines.spec.ts measures them against what a browser draws.
  it("every one of them has an outline that is whole and fills its box", () => {
    for (const shape of getShapeNames()) for (const [width, height] of [[200, 200], [300, 80]]) {
      const { regions, problem, error } = noteOutline({ width, height, xPos: 10, yPos: 20, shape });
      expect([shape, problem, error]).toEqual([shape, undefined, 0]);
      for (const { outer, holes } of regions) for (const loop of [outer, ...holes]) loop.forEach((seg, i) => expect(seg.b).toEqual(loop[(i + 1) % loop.length].a));
      const { min, max } = loopBounds(regions.map(({ outer }) => outer))!, side = shape === "circle" ? Math.min(width, height) : 0;
      [max[0] - min[0], max[1] - min[1]].forEach((long, i) => expect(long, shape).toBeCloseTo(side || [width, height][i], 9));
      expect((min[0] + max[0]) / 2).toBeCloseTo(10 + width / 2, 9);
      expect((min[1] + max[1]) / 2).toBeCloseTo(-20 - height / 2, 9);
    }
  });
  it("a circle is true arcs, a stretched ellipse true ovals, and a box four lines, turned or not", () => {
    const at = { xPos: 100, yPos: 200 }, kinds = (o: any) => noteOutline({ ...at, ...o }).regions.map(({ outer }) => [...new Set(outer.map(({ k }) => k))].join())[0];
    expect(kinds({ shape: "circle", width: 80, height: 80 })).toBe("A");
    // A circle stays one in a box that is not square.
    expect(kinds({ shape: "circle", width: 200, height: 80 })).toBe("A");
    expect(kinds({ shape: "ellipse", width: 80, height: 80 })).toBe("A");
    for (const rotationAngle of [0, 37]) {
      expect(kinds({ shape: "ellipse", width: 200, height: 80, rotate: { rotationAngle } })).toBe("E");
      expect(kinds({ shape: "rectangle", width: 200, height: 80, rotate: { rotationAngle } })).toBe("L");
    }
    expect(compareRegions(noteOutline({ ...at, shape: "ellipse", width: 200, height: 80 }).regions, [region(oval(200, 240, 100, 40))])).toBe(true);
    const { regions: [turnedBox] } = noteOutline({ ...at, shape: "rectangle", width: 200, height: 80, rotate: { rotationAngle: 30 } }), corner = turned(200, 240, 30)(-100, -40);
    expect(turnedBox.outer.some(({ a }) => Math.hypot(a[0] - corner[0], a[1] - corner[1]) < 1e-9)).toBe(true);
  });
  it("a quarter turn is exact to the last bit", () => {
    for (const rotationAngle of [90, 180, 270, -90]) for (const { a } of noteOutline({ xPos: 100, yPos: 200, width: 200, height: 80, shape: "rectangle", rotate: { rotationAngle } }).regions[0].outer) for (const n of a) expect(Number.isInteger(n)).toBe(true);
  });
  it("round corners never grow past half the box", () => {
    const { regions: [{ outer }] } = noteOutline({ xPos: 0, yPos: 0, width: 200, height: 12, shape: "roundedrectangle" });
    expect(outer.filter(({ k }) => k === "A").every((seg: any) => seg.r === 6)).toBe(true);
    expect(regionArea({ outer, holes: [] })).toBeCloseTo(188 * 12 + Math.PI * 36, 9);
  });
});

describe("paths", () => {
  it("the same shape at any size of path, down to a unit wide", () => {
    const twin = (s: number, turn = "") => `M0 0H${100 * s}V${100 * s}H0ZM${20 * s} ${20 * s}${turn || `H${80 * s}V${80 * s}H${20 * s}Z`}`;
    for (const scale of [0.001, 0.01, 1, 40, 1000]) {
      expect(area(outline(twin(scale), "evenodd").regions), `evenodd ${scale}`).toBeCloseTo(1e6 - 36e4, 3);
      expect(area(outline(twin(scale), "nonzero").regions), `nonzero ${scale}`).toBeCloseTo(1e6, 3);
      expect(area(outline(twin(scale, `V${80 * scale}H${80 * scale}V${20 * scale}Z`), "nonzero").regions), `turned ${scale}`).toBeCloseTo(1e6 - 36e4, 3);
    }
  });
  it("three rings in each other, by both rules and either way round", () => {
    const ring = (from: number, back = false) => (back ? `M${from} ${from}V${100 - from}H${100 - from}V${from}Z` : `M${from} ${from}H${100 - from}V${100 - from}H${from}Z`);
    const [a, b, c] = [1e6, 36e4, 4e4];
    expect(area(outline(ring(0) + ring(20) + ring(40), "evenodd").regions)).toBeCloseTo(a - b + c, 6);
    expect(area(outline(ring(0) + ring(20) + ring(40)).regions)).toBeCloseTo(a, 6);
    expect(area(outline(ring(0) + ring(20, true) + ring(40)).regions)).toBeCloseTo(a - b + c, 6);
    expect(area(outline(ring(0) + ring(20) + ring(40, true)).regions)).toBeCloseTo(a, 6);
    // Whichever way the outer one runs.
    expect(area(outline(ring(0, true) + ring(20)).regions)).toBeCloseTo(a - b, 6);
  });
  it("a cubic drawn straight is a line, and an arc of a circle stays an arc", () => {
    expect(outline("M0 0C10 0 90 0 100 0V100H0Z").regions[0].outer.map(({ k }) => k)).toEqual(["L", "L", "L", "L"]);
    expect(outline("M0 50A50 50 0 0 1 100 50A50 50 0 0 1 0 50Z").regions[0].outer.map(({ k }) => k)).toEqual(["A", "A"]);
  });
  it("overlapping loops: joined, cut or left out by the rule, as a browser fills them", () => {
    const lens = "M0 0H60V60H0ZM40 40H100V100H40Z", folded = "M0 0L78 0L100 22L100 100L0 100ZM78 0L78 22L100 22Z";
    expect(area(outline(lens).regions)).toBeCloseTo((3600 * 2 - 400) * 100, 6);
    expect(area(outline(lens, "evenodd").regions)).toBeCloseTo((3600 * 2 - 800) * 100, 6);
    // Drawn the other way round, the second square takes the shared place away and fills the rest itself.
    expect(area(outline("M0 0H60V60H0ZM40 40V100H100V40Z").regions)).toBeCloseTo((3600 * 2 - 800) * 100, 6);
    // Two of those over one: 0 times round is empty, once or twice either way is filled.
    expect(area(outline("M0 0H60V60H0ZM50 0V20H100V0ZM55 5V25H100V5ZM0 100H1V99H0Z").regions)).toBeCloseTo((3600 - 150 + 1000 + 1) * 100, 6);
    // The folded corner runs the other way round over the page's edge: it is cut out of it.
    expect(outline(folded).regions).toHaveLength(1);
    expect(area(outline(folded).regions)).toBeCloseTo((10_000 - 22 * 22) * 100, 6);
  });
  it("where such a cut has no exact answer: left as outlines that overlap, or refused, never guessed", () => {
    const lens = "M0 0H60V60H0ZM40 40H100V100H40Z", ring = `${lens}M10 10V30H30V10Z`;
    expect(without(() => outline(`${lens}M0 0Z`).regions)).toHaveLength(2);
    // A hole clear of all else is still a hole.
    const loose = without(() => outline(ring));
    expect([loose.problem, loose.regions.map(({ holes }) => holes.length)]).toEqual([undefined, [1, 0]]);
    expect(flatArea(loose.regions, [])).toBeCloseTo((3600 * 2 - 400 - 400) * 100, 3);
    // The same drawn a unit wide: 0.1 of a unit is no longer near.
    expect(without(() => outline("M0 0H.6V.6H0ZM.4 .4H1V1H.4ZM.015 .015V.3H.3V.015Z")).regions.map(({ holes }) => holes.length)).toEqual([1, 0]);
    expect(without(() => outline(`${lens} `, "evenodd").problem)).toBe("outline_crosses");
    expect(without(() => outline(`${lens}M30 10V50H50V10Z`).problem)).toBe("outline_crosses");
  });
  it("an outline that crosses itself is refused by both rules; one that touches itself is two parts, or a hole with a slit", () => {
    for (const rule of ["nonzero", "evenodd"]) for (const crossed of ["M0 0L100 100V0L0 100Z", "M0 0H100V100H40V-20H60V60H0Z", "M0 0C120 100 -20 100 100 0V120H0Z"]) expect(outline(crossed, rule).problem, crossed).toBe("outline_crosses");
    expect(outline("M0 0H50V50H100V100H50V50H0Z").regions).toHaveLength(2);
    const slit = outline("M0 0H100V100H0V50H30V70H70V30H30V50H0Z");
    expect([slit.problem, slit.regions.length, slit.regions[0].holes.length]).toEqual([undefined, 1, 1]);
    expect(area(slit.regions)).toBeCloseTo((10_000 - 1600) * 100, 6);
  });
  it("a speck where rounding made an outline cross itself is dropped and counted in its error; a real crossing is not", () => {
    // The end of a curve overshoots its start by a tenth in a hundred, as icons kept to one decimal do.
    const speck = outline("M20 0H100V100H0V20L20.1 -0.1L20 0.1Z"), clean = outline("M20 0H100V100H0V20Z");
    expect(speck.problem).toBeUndefined();
    expect(Math.abs(area(speck.regions) - area(clean.regions))).toBeLessThan(1500);
    expect(speck.error).toBeGreaterThan(clean.error);
    expect(outline("M20 0H100V100H0V20L25 -5L20 5Z").problem).toBe("outline_crosses");
  });
  it("lines alone, and paths no one can read, have no outline", () => {
    for (const path of ["M0 0L10 10", "M0 0H100", "M0 0", "M0 0H50H0Z", "MNaN,NaNL1 1Z", "M0 0L10 10L20 20Z"]) expect(outline(path).problem, path).toBe("no_outline");
  });
  it("an open outline is closed as the canvas fills it, and says so only when there was a gap", () => {
    expect(outline("M0 0H100V100")).toMatchObject({ closed: true });
    expect(outline("M0 0H100V100L0.01 0")).toMatchObject({ closed: false });
    expect(outline("M0 0H100V100Z")).toMatchObject({ closed: false });
  });
});

describe("areas and loops", () => {
  const square = [region(box(0, 0, 100, 100))];
  it("tell overlap, touch, a shared corner and clear apart", () => {
    const with_ = (other_: any) => relate(square, [region(other_)]);
    expect(with_(box(50, 50, 100, 100))).toEqual({ overlap: true, touch: false, clear: false });
    expect(with_(box(100, 20, 50, 50))).toEqual({ overlap: false, touch: true, clear: false });
    expect(with_(box(100, 100, 50, 50))).toMatchObject({ overlap: false, touch: false });
    expect(with_(box(100.5, 0, 50, 50))).toEqual({ overlap: false, touch: false, clear: true });
    expect(with_(box(20, 20, 50, 50))).toEqual({ overlap: true, touch: false, clear: true });
    expect(with_(box(0, 0, 100, 100))).toMatchObject({ overlap: true });
    expect(relate([region(box(0, 0, 100, 100), box(20, 20, 60, 60))], [region(box(30, 30, 40, 40))])).toEqual({ overlap: false, touch: false, clear: true });
  });
  it("holding is by outline, borders may meet, and a hole holds nothing", () => {
    expect(holds(square, [region(box(0, 0, 50, 100))])).toBe(true);
    expect(holds(square, [region(box(-1, 0, 50, 50))])).toBe(false);
    expect(holds([region(circle(50, 50, 50))], [region(box(0, 0, 10, 10))])).toBe(false);
    expect(holds([region(box(0, 0, 100, 100), box(20, 20, 60, 60))], [region(box(30, 30, 40, 40))])).toBe(false);
    expect(holds([region(box(0, 0, 100, 100), box(20, 20, 60, 60))], [region(box(10, 10, 80, 80))])).toBe(true);
  });
  it("outlines clear of each other combine without boolean2d, ovals and curves to the last bit", () => {
    const hole = oval(50, 50, 20, 10);
    const cut = without(() => combine("difference", square, [region(hole)]))!;
    expect(compareRegions(cut, [region(box(0, 0, 100, 100), hole)])).toBe(true);
    expect(cut[0].holes[0].every((seg: any) => seg.k === "E" && seg.rx === 20 && seg.ry === 10)).toBe(true);
    expect(without(() => combine("difference", square, [region(circle(100, 50, 10))]))).toBeNull();
  });
  it("flatArea agrees with exact areas, of overlapping regions and with parts taken off", () => {
    expect(flatArea([...square, region(box(50, 50, 100, 100))], [])).toBeCloseTo(17_500, 6);
    expect(flatArea(square, [region(circle(100, 50, 10))])).toBeCloseTo(10_000 - (Math.PI * 100) / 2, 0);
  });
});
