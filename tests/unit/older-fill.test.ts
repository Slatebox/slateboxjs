// A first slate's fill of several colors as text ("90-#fff-#000"): how it is taken apart, and every place that reads one.
// What it looks like is measured in pixels (tests/e2e/angled-fill.spec.ts).
import { afterEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { linearGradientLine, olderFill } from "../../src/operations/older-fill";
import { noteFill } from "../../src/solid/color";
import { cssColor } from "../../src/solid/view/look";
import { Stage } from "../../src/solid/view/solid-stage";

const read = (fill: string) => { const { angle, stops } = olderFill(fill); return [angle, ...stops.map(({ offset, color }) => `${color} ${Number(offset.toFixed(4))}`)]; };

describe("a fill of several colors as text", () => {
  it("a host reads one by the same rule (slateboxjs/operations)", async () => {
    expect((await import("../../src/operations")).olderFill).toBe(olderFill);
    expect((await import("../../src/operations/light")).olderFill).toBe(olderFill); // (what a browser's bundler takes)
  });
  it("its angle is counterclockwise, as Slatebox 1 drew it; without one it runs from left to right", () => {
    expect(read("90-#031634-#2D579A")).toEqual([270, "#031634 0", "#2D579A 1"]);
    expect(linearGradientLine(270)).toEqual({ x1: 0.5, y1: 1, x2: 0.5, y2: 0 }); // from the bottom up
    expect(read("0-#fff-#000")).toEqual([0, "#fff 0", "#000 1"]);
    expect(read("405-#fff-#000")).toEqual([315, "#fff 0", "#000 1"]);
    expect(read("12.5-#fff-#000")).toEqual([347.5, "#fff 0", "#000 1"]);
    expect(read("#fff-#000")).toEqual([0, "#fff 0", "#000 1"]);
  });
  it("a color stands where it says, the others evenly between, never before the one ahead of it", () => {
    expect(read("90-red-lime-blue")).toEqual([270, "red 0", "lime 0.5", "blue 1"]);
    expect(read("90-red-lime:20-blue")).toEqual([270, "red 0", "lime 0.2", "blue 1"]);
    expect(read("0-red-lime-blue:80-white")).toEqual([0, "red 0", "lime 0.4", "blue 0.8", "white 1"]);
    expect(read("0-red:60-lime:20-blue:900")).toEqual([0, "red 0.6", "lime 0.6", "blue 1"]);
    expect(read("0-red:1.2.3-lime:-blue")).toEqual([0, "red:1.2.3 0", "lime: 0.5", "blue 1"]);
  });
  it("a dash inside a color's brackets is part of it, and one color is one color", () => {
    expect(read("rgb(1,2,3)-hsl(-10 50% 50%)")).toEqual([0, "rgb(1,2,3) 0", "hsl(-10 50% 50%) 1"]);
    for (const one of ["#fff", "transparent", "rgba(1,2,3,.5)", "color(display-p3 1 0 0)"]) expect(read(one)).toEqual([0, `${one} 0`]);
    expect(read("90-#fff")).toEqual([270, "#fff 0"]);
    expect(read("")).toEqual([0]);
    expect(read("--")).toEqual([0]);
  });
  it("of a long text only the first color is read", () => {
    expect(read(`90-${"rgba(10,20,30,0.5)-".repeat(6)}#fff`)).toEqual([270, "rgba(10,20,30,0.5) 0"]);
    const start = performance.now();
    olderFill("-".repeat(500_000) + "(");
    expect(performance.now() - start).toBeLessThan(500);
  });
});

describe("who reads one", () => {
  let slate: any = null;
  afterEach(() => { try { slate?.destroy(); } catch { /* already gone */ } slate = null; document.body.innerHTML = ""; });

  it("a solid is the mean of its colors: the angle is none of them", () => {
    expect(noteFill({ backgroundColor: "90-#ff0000-#0000ff" })).toEqual([0.5, 0, 0.5, 1]);
    expect(noteFill({ backgroundColor: "#ff0000-#0000ff" })).toEqual([0.5, 0, 0.5, 1]);
    expect(noteFill({ backgroundColor: "transparent" })).toBeNull();
    expect(noteFill({})).toEqual([240 / 255, 240 / 255, 240 / 255, 1]);
  });
  it("in a 3D presentation the words lie on its colors, not on what is under the note", () => {
    const shine = (fill: string, options = {}) => (Stage.prototype as any).shineOf.call({ kit: { cssColor, olderFill } }, { note: { fill, options } });
    expect(shine("90-#031634-#031634")).toBeCloseTo(shine("#031634"), 6);
    expect(shine("90-#000000-#ffffff")).toBeCloseTo(0.5, 6);
    expect(shine("transparent")).toBe(-1);
    expect(shine("90-#000000-#ffffff", { fillGradient: { type: "linear", stops: [] } })).toBeCloseTo(0.5, 6); // (a gradient without colors is none)
  });
  it("the overview map shows its first color", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    slate = new Slate(document.body.appendChild(document.createElement("div")), { birdsEye: { enabled: true } } as any);
    await slate.addNode({ id: "A", text: "", x: 100, y: 100, width: 160, height: 80, backgroundColor: "90-#031634-#2D579A" }).ready;
    slate.birdsEye.enable();
    await new Promise((done) => setTimeout(done, 450));
    expect(slate.birdsEye.nodeShapes.get("A").attr("fill")).toBe("#031634");
  });
});
