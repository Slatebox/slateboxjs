// The lines one works against in 3D (src/solid/view/grid.ts), drawn with a pen that writes down what it is told.
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FLAT, project, type CameraState, type V3 } from "../../src/solid/view/camera";
import { contrast, Grid, roundStep, strength } from "../../src/solid/view/grid";
import { slate } from "../harness/solid-view/slates";
import type { SolidModel } from "../../src/solid/types";

const screen = { width: 1200, height: 800 };
interface Drawn { lines: Array<{ from: number[]; to: number[]; much: number }>; words: Array<{ text: string; x: number; y: number; much: number }>; clears: number }
let drawn: Drawn;
/** Lines and words, each with how much of it there is; a fading line has its strongest. */
function pen() {
  let path: number[][][] = [];
  const it: any = {
    globalAlpha: 1, strokeStyle: "", fillStyle: "", globalCompositeOperation: "source-over",
    setTransform() {}, fillRect() {}, clearRect() { drawn = { lines: [], words: [], clears: drawn.clears + 1 }; },
    createLinearGradient: () => { const g = { most: 0, addColorStop(_: number, color: string) { g.most = Math.max(g.most, Number(color.split(",")[3].replace(")", ""))); } }; return g; },
    beginPath() { path = []; }, moveTo(x: number, y: number) { path.push([[x, y]]); }, lineTo(x: number, y: number) { path[path.length - 1].push([x, y]); },
    stroke() { for (const p of path) drawn.lines.push({ from: p[0], to: p[p.length - 1], much: it.globalAlpha * (it.strokeStyle.most ?? 1) }); },
    measureText: (text: string) => ({ width: text.length * 6 }), fillText(text: string, x: number, y: number) { drawn.words.push({ text, x: x + text.length * 3, y: y - 0.5, much: it.globalAlpha }); },
  };
  return it as CanvasRenderingContext2D;
}
beforeEach(() => { drawn = { lines: [], words: [], clears: 0 }; vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(pen as any); });

const box = (x0: number, x1: number, y0: number, y1: number, top: number): V3[] => [0, top].flatMap((z) => [x0, x1].flatMap((x) => [y0, y1].map((y): V3 => [x, y, z])));
const units: SolidModel["space"] = { mmPerUnit: null, unit: "mm", thickness: null };
const look = (more: Partial<CameraState> = {}): CameraState => ({ ...FLAT, x: 300, y: -200, half: 400, light: 1, turn: 27, tilt: 60, ...more });
function made({ points = box(0, 600, -400, 0, 190), space = units, on = true, phone = false, software = false, color = "#ffffff", held = null as { id: string; corners: V3[] } | null } = {}) {
  const now = { points, space, held }, grid = new Grid(phone, software, on, () => now.points, () => now.space, () => now.held);
  grid.dress(slate([]), color);
  return { grid, now, draw: (s = look(), ms = 16, calm = true) => grid.draw(s, screen, 1, ms, calm) };
}
const heights = () => drawn.words.filter(({ text }) => /\d/.test(text)), signs = () => drawn.words.filter(({ text }) => /^[xyz]$/.test(text));

describe("the grid of the 3D view", () => {
  it("steps by 1, 2 or 5 of the slate's units, times ten", () => {
    expect([0.013, 0.1, 0.9, 1, 1.01, 2.4, 5, 7, 34, 480].map(roundStep)).toEqual([0.02, 0.1, 1, 1, 2, 5, 5, 10, 50, 500]);
  });

  it("stands out as much on a slate of any color, and no more", () => {
    for (const ground of [[1, 1, 1], [0.08, 0.1, 0.16], [0.07, 0.65, 0.58], [0.47, 0.47, 0.47], [0, 0, 0]] as Array<[number, number, number]>) {
      const ink: [number, number, number] = contrast(ground, [0, 0, 0]) > 4.6 ? [0, 0, 0] : [1, 1, 1], much = strength(ink, ground, 1.2);
      expect(contrast(ground.map((g, i) => g + (ink[i] - g) * much), ground)).toBeCloseTo(1.2, 1);
    }
  });

  it("has numbers of 4.5 to 1 and lines of about 1.3 to 1 on light, dark and colored slates", () => {
    for (const color of ["#ffffff", "#141a28", "#12a594", "#777777", "#f7b7d2", "#000000", "#6b7280"]) {
      const { grid, draw } = made({ color });
      draw();
      const ground = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255), { ink, strong } = grid as any, on = (much: number) => contrast(ground.map((g, i) => g + (ink[i] - g) * much), ground);
      expect(on(strong.number), color).toBeGreaterThan(4.5);
      for (const name of ["line", "fifth"]) { expect(on(strong[name]), color).toBeGreaterThan(1.15); expect(on(strong[name]), color).toBeLessThan(1.5); }
    }
  });

  it("is only a floor from straight above, and has both far walls and the heights from the side", () => {
    const { draw } = made();
    draw(look({ tilt: 0, turn: 0 }));
    expect(heights()).toEqual([]);
    expect(signs().map(({ text }) => text)).toEqual(["x", "y"]);
    const floor = drawn.lines.length;
    draw();
    expect(drawn.lines.length).toBeGreaterThan(floor);
    expect(heights().map(({ text }) => text)).toEqual(["100", "200"]);
    expect(signs().map(({ text }) => text)).toEqual(["x", "y", "z"]);
    // Side by side on the screen: every upright line of a wall is upright.
    expect(drawn.lines.some(({ from, to }) => Math.abs(from[0] - to[0]) < 1e-6)).toBe(true);
  });

  it("puts each number beside its own height, at the end of a wall that stands behind the slate from every side", () => {
    const { grid, draw } = made();
    for (let turn = -180; turn < 180; turn += 15) {
      const s = look({ turn });
      draw(s);
      const [x0, x1, y0, y1] = (grid as any).sides, all = heights();
      expect(all.length, String(turn)).toBeGreaterThan(0);
      for (const { text, y } of all) {
        const ends = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([a, b]) => project(s, screen, [a, b, Number(text)]).y);
        expect(Math.min(...ends.map((e) => Math.abs(e - y))), `${turn} ${text}`).toBeLessThan(0.01);
      }
      // The nearest corner has no wall.
      const near = Math.max(...[[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([a, b]) => project(s, screen, [a, b, 100]).y)), hundred = all.find(({ text }) => text === "100")!;
      if (Math.abs(turn % 90) > 1) expect(hundred.y).toBeLessThan(near - 1);
    }
  });

  it("keeps the numbers in the picture, on their own lines, when the end of the wall is outside", () => {
    const { grid, draw } = made(), s = look({ half: 200, x: 250, y: -150 });
    draw(s);
    const [x0, , y0, y1] = (grid as any).sides, all = heights();
    expect(all.length).toBeGreaterThan(1);
    for (const { text, x, y } of all) {
      expect(x).toBeGreaterThan(0);
      const a = project(s, screen, [x0, y0, Number(text)]), b = project(s, screen, [x0, y1, Number(text)]);
      expect(y).toBeCloseTo(a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x), 3);
    }
  });

  it("numbers the one line there is on a low slate seen from far", () => {
    const { draw } = made({ points: box(0, 1400, -900, 0, 60), phone: true });
    draw(look({ half: 1500, x: 700, y: -450 }));
    expect(heights().map(({ text }) => text)).toEqual(["200"]);
  });

  it("counts in the slate's own unit once it has a real size", () => {
    for (const [space, words] of [[{ mmPerUnit: 0.5, unit: "mm", thickness: null }, / mm$/], [{ mmPerUnit: 0.5, unit: "in", thickness: null }, / in$/]] as Array<[SolidModel["space"], RegExp]>) {
      const { draw } = made({ space }), s = look();
      draw(s);
      expect(heights().length).toBeGreaterThan(1);
      for (const { text } of heights()) { expect(text).toMatch(words); expect(text).toMatch(/^(\d+(\.\d+)?) /); }
    }
  });

  it("goes up with a note as it is raised, a step at a time and without a jump", () => {
    const { grid, now, draw } = made();
    draw();
    now.points = box(0, 600, -400, 0, 520);
    grid.moved();
    draw(look({ half: 600, z: 200 }));
    expect(heights().map(({ text }) => text).slice(0, 5)).toEqual(["100", "200", "300", "400", "500"]);
  });

  it("moves its walls over a few frames, at once where less motion is asked for, and then rests", () => {
    const { grid, now, draw } = made();
    draw(look(), 16, false);
    for (let i = 0; i < 40 && draw(look(), 16, false); i++);
    expect(draw(look(), 16, false)).toBe(false);
    const { clears } = drawn;
    draw(look(), 16, false);
    // Nothing has changed: nothing is drawn.
    expect(drawn.clears).toBe(clears);
    now.points = box(-900, 600, -400, 0, 190); grid.moved();
    const before = (grid as any).sides[0];
    expect(draw(look(), 16, false)).toBe(true);
    const next = (grid as any).sides[0];
    expect(next).toBeLessThan(before); expect(next).toBeGreaterThan(-900);
    draw(look(), 16, true);
    expect((grid as any).sides[0]).toBeLessThanOrEqual(-900);
    expect(draw(look(), 16, true)).toBe(false);
  });

  it("without a graphics chip draws in memory, and changes in one frame", () => {
    const { grid, now, draw } = made({ software: true });
    expect(vi.mocked(HTMLCanvasElement.prototype.getContext).mock.lastCall).toEqual(["2d", { willReadFrequently: true }]);
    draw(look(), 16, false);
    now.points = box(-900, 600, -400, 0, 190); grid.moved();
    expect(draw(look(), 16, false)).toBe(false);
    expect((grid as any).sides[0]).toBeLessThanOrEqual(-900);
    made();
    expect(vi.mocked(HTMLCanvasElement.prototype.getContext).mock.lastCall).toEqual(["2d", { willReadFrequently: false }]);
  });

  it("draws nothing without light, in perspective, on an empty slate and when it is off, and no more than a few hundred lines ever", () => {
    const { grid, now, draw } = made();
    for (const s of [look({ light: 0 }), look({ lens: 0.6 })]) { draw(); draw(s); expect(drawn.lines).toEqual([]); }
    grid.show(false); draw(); expect(drawn.lines).toEqual([]); expect(drawn.words).toEqual([]);
    grid.show(true); now.points = []; grid.moved(); draw(); expect(drawn.lines).toEqual([]);
    now.points = box(-1e6, 1e6, -1e6, 1e6, 5000); grid.moved();
    for (const half of [20, 400, 20000]) for (const tilt of [0, 40, 86]) { draw(look({ half, tilt })); expect(drawn.lines.length).toBeLessThan(900); }
  });

  it("leaves lines out that lie too close together to be told apart", () => {
    const { draw } = made();
    draw(look({ turn: 0, tilt: 86 }));
    // (those of the floor, which go on past the wall)
    const level = [...new Set(drawn.lines.filter(({ from, to }) => Math.abs(from[1] - to[1]) < 1e-6 && Math.abs(from[0] - to[0]) > 900).map(({ from }) => from[1]))].sort((a, b) => a - b);
    for (let i = 1; i < level.length; i++) expect(level[i] - level[i - 1]).toBeGreaterThan(6);
  });

  // What stood there before was the wall's own height, far behind the notes: a note raised 90 read -9 from the side and 62 from the front.
  describe("read from the side, by the note that is chosen or in the hand", () => {
    /** A note raised by 90 of two, 202 by 137 and 40 thick, and the box of both. */
    const lifted = (id = "a", x = 520, y = 120, base = 90) => ({ id, corners: box(x, x + 202, -y - 137, -y, 40).map(([a, b, z]): V3 => [a, b, z + base]) });
    const both = [...box(180, 382, -437, -300, 40), ...lifted().corners], low = (turn: number, more = {}) => look({ x: 450, y: -280, z: 40, half: 300, turn, tilt: 80, ...more });
    /** What the numbers say of a place on the screen, read straight across, and the units between two of them. */
    const reads = (y: number) => { const [a, b] = heights().map((w) => ({ n: Number(w.text), y: w.y })).sort((one, two) => one.n - two.n); return { value: a.n + ((b.n - a.n) * (a.y - y)) / (a.y - b.y), step: b.n - a.n }; };
    /** The lowest and the highest edge of the wall of the note that is looked at. */
    const edges = (s: CameraState, { corners }: { corners: V3[] }) => { const by = (z: number) => Math.max(...corners.filter((p) => p[2] === z).map((p) => project(s, screen, p).y)), all = corners.map((p) => p[2]); return [by(Math.min(...all)), by(Math.max(...all))]; };

    it("has the note's own numbers at its foot and its top, from the front, the side, the back and in between", () => {
      for (const turn of [90, 0, 180, 270]) for (const tilt of [80, 86, 68]) {
        const { draw } = made({ points: both, held: lifted() }), s = low(turn, { tilt });
        draw(s);
        const [foot, top] = edges(s, lifted()), a = reads(foot), b = reads(top);
        expect(Math.abs(a.value - 90), `foot, ${turn} ${tilt}: ${a.value}`).toBeLessThan(1);
        expect(Math.abs(b.value - 130), `top, ${turn} ${tilt}: ${b.value}`).toBeLessThan(1);
      }
    });
    it("follows the note up and to another note, and has no number while the wall is on its way there", () => {
      const { grid, now, draw } = made({ points: both, held: lifted() }), s = low(90);
      for (let i = 0; i < 60; i++) draw(s, 16, false);
      for (const base of [95, 140, 300]) {
        now.held = lifted("a", 520, 120, base); now.points = [...both, ...now.held.corners]; grid.moved();
        for (let i = 0; i < 40; i++) draw(s, 16, false);
        const foot = reads(edges(s, now.held)[0]);
        expect(Math.abs(foot.value - base), String(base)).toBeLessThan(foot.step / 2);
      }
      now.held = lifted("b", 180, 300, 0); grid.moved();
      for (let i = 0; i < 60; i++) {
        draw(s, 16, false);
        const strong = heights().filter(({ much }) => much > 0.45);
        if (strong.length > 1) { const { value, step } = reads(edges(s, now.held)[0]); if (i > 8) expect(Math.abs(value), `frame ${i}`).toBeLessThan(step / 2); }
      }
      expect(Math.abs(reads(edges(s, now.held)[0]).value)).toBeLessThan(1);
      expect(draw(s, 16, false)).toBe(false);
    });
    it("has no numbers with none chosen, but its lines, and the numbers as ever from the corner", () => {
      const { draw } = made({ points: both });
      for (const turn of [0, 90, 40]) { draw(low(turn)); expect(heights(), String(turn)).toEqual([]); expect(drawn.lines.length).toBeGreaterThan(20); }
      draw(low(27, { tilt: 50 }));
      expect(heights().length).toBeGreaterThan(1);
    });
    it("turned a little, the lines of the numbered wall run through the note's nearest edge at its own heights", () => {
      for (const turn of [20, 40, 50, 70, 130, 200, 300, 340]) {
        const { grid, draw } = made({ points: both, held: lifted() }), s = low(turn);
        draw(s);
        const [x0, x1, y0, y1] = (grid as any).sides, wall = (grid as any).wall, near = wall % 2 ? "min" : "max", at = Math[near](...lifted().corners.map((p) => p[wall >> 1]));
        expect([x0, x1, y0, y1][wall], String(turn)).toBe(at);
        expect(heights().length, String(turn)).toBeGreaterThan(1);
        for (const { text, y } of heights()) {
          const ends = (wall < 2 ? [[at, y0], [at, y1]] : [[x0, at], [x1, at]]).map(([a, b]) => project(s, screen, [a, b, Number(text)]).y);
          expect(Math.min(...ends.map((e) => Math.abs(e - y))), `${turn} ${text}`).toBeLessThan(0.01);
        }
      }
    });
  });

  it("says nothing of heights while the layers are apart", () => {
    const { draw } = made();
    draw(look({ spread: 1 }));
    expect(heights()).toEqual([]);
    expect(drawn.lines.length).toBeGreaterThan(10);
  });
});
