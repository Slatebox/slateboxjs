// Scenes, the parts that need no screen: the side of a body nobody saw before is whole, its outline knows whether it may
// be turned over, a hand never ends upside down, and the shaders still fit the ones they change.
import { describe, expect, it } from "vitest";
import { closed, even } from "../../src/solid/view/scenes/back";
import { depth, everyVertex, floor, surface, words } from "../../src/solid/view/scenes/glsl";
import { formOf, type Body, type Facts } from "../../src/solid/view/bodies/forms";
import { LINES, SKIN, STICKS } from "../../src/solid/view/bodies/glsl";
import { flatPath, type Commands } from "../../src/solid/view/bodies/rings";
import { axes, type CameraState } from "../../src/solid/view/camera";
import { BORDER_V, EDGE_V, FLOOR_F, FLOOR_V, HEM_V, LINE_V, SOLID_F, SOLID_V, STICKER_V } from "../../src/solid/view/scene";
import { STAGE_FLOOR, stageAnswers } from "../../src/solid/view/stage/glsl";
import type { P } from "../../src/solid/types";

const ring = (n: number, w = 100, h = 60, by = 0): P[] => Array.from({ length: n }, (_, i): P => [(w / 2) * Math.cos((i / n) * 2 * Math.PI + by), (h / 2) * Math.sin((i / n) * 2 * Math.PI + by)]);
const box = (w = 100, h = 60): P[] => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
const facts = (rings: P[][], more: Partial<Facts> = {}): Facts => ({ rings, tall: 20, w: 100, h: 60, name: "", path: null, words: { x: 0, y: 0, w: 30, h: 12 }, linked: false, holding: false, free: true, image: false, border: 0, picture: "none", asked: {}, glows: false, level: 0, ...more });
const CYLINDER: Commands = [["M", 0, 14], ["A", 50, 14, 0, 0, 1, 100, 14], ["L", 100, 86], ["A", 50, 14, 0, 0, 1, 0, 86], ["Z"], ["M", 0, 14], ["A", 50, 14, 0, 0, 1, 100, 14], ["A", 50, 14, 0, 0, 1, 0, 14], ["Z"]];
const drum = () => formOf(facts([flatPath(CYLINDER, [1, 0, 0, -1, -50, 50])[0].points.slice().reverse()], { path: CYLINDER, w: 100, h: 100, words: null }))!;
const bodies = (): Record<string, Body> => ({
  slab: formOf(facts([box()], { name: "rectangle" }))!, pebble: formOf(facts([ring(40)]))!, ball: formOf(facts([ring(40, 60, 60)], { words: null }))!, gem: formOf(facts([[[0, -30], [50, 0], [0, 30], [-50, 0]]]))!,
  paper: formOf(facts([box()], { name: "stickynote" }))!, panel: formOf(facts([box()], { image: true }))!, tray: formOf(facts([box()], { holding: true }))!,
});
/** The faces by their corners' places, whatever vertices they use. */
const faces = ({ positions: p, indices }: Body) => Array.from({ length: indices.length / 3 }, (_, t) => [0, 1, 2].map((k) => { const i = indices[3 * t + k]; return [p[3 * i], p[3 * i + 1], p[3 * i + 2]]; }));
const name = (p: number[]) => p.map((v) => Math.round(v * 100) + 0).join();
/** Edges with a face on one side only. */
const open = (body: Body) => { const seen = new Map<string, number>(); for (const f of faces(body)) { const n = f.map(name); if (new Set(n).size < 3) continue; for (const k of [0, 1, 2]) { const a = n[k], b = n[(k + 1) % 3]; seen.set(a < b ? `${a}|${b}` : `${b}|${a}`, (seen.get(a < b ? `${a}|${b}` : `${b}|${a}`) ?? 0) + (a < b ? 1 : -1)); } } return [...seen.values()].filter(Boolean).length; };
const above = (body: Body) => faces(body).reduce((sum, [a, b, c]) => sum + Math.max(0, (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2, 0);

describe("the back of a body", () => {
  it("closes every one of them, and from straight above nothing is added", () => {
    for (const [kind, body] of Object.entries(bodies())) {
      const whole = closed(body);
      if (kind !== "pebble") expect(body.kind, kind).toBe(kind);
      // A sheet of paper is a sheet: its rim is where its two sides meet.
      if (kind !== "paper") expect(open(whole), kind).toBe(0);
      expect(above(whole), kind).toBeCloseTo(above(body), 3);
      const under = faces(whole).reduce((sum, [a, b, c]) => sum + Math.min(0, (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2, 0);
      expect(-under / above(whole), kind).toBeCloseTo(1, 2);
      expect([whole.min, whole.max, whole.edges]).toEqual([body.min, body.max, body.edges]);
    }
  });
  it("keeps on the back the place for words, and the border's own", () => {
    const { slab } = bodies(), whole = closed(slab), n = slab.positions.length / 3;
    const back = Array.from({ length: whole.positions.length / 3 - n }, (_, i) => i + n);
    expect(back.length).toBeGreaterThan(0);
    expect(back.some((i) => whole.rim[2 * i + 1] === 1)).toBe(true); expect(back.some((i) => whole.rim[2 * i] === 0)).toBe(true);
    for (const i of back) { expect(whole.normals[4 * i + 2]).toBe(-127); expect(whole.positions[3 * i + 2]).toBe(0); }
  });
  it("gives a drum the other half of its wall and what it stands on, round the same middle", () => {
    const body = drum(), whole = closed(body), sin = Math.cos(body.hinge), cos = Math.sin(body.hinge);
    expect(body.kind).toBe("drum");
    expect(whole.indices.length).toBeGreaterThan(body.indices.length * 1.2);
    let front = 0, rear = 0;
    for (let i = 0; i < whole.positions.length / 3; i++) {
      const [x, y, z] = whole.positions.subarray(3 * i, 3 * i + 3), n = whole.normals.subarray(4 * i, 4 * i + 3), along = (n[1] * cos + n[2] * sin) / 127;
      if (Math.abs(along) > 0.7) continue;
      // Out from the axis: across it, and square to it.
      const deep = z / cos; expect(Math.hypot(x - body.mid, deep)).toBeLessThan(body.bend * 1.01); expect(Math.hypot(x - body.mid, deep)).toBeGreaterThan(body.bend * 0.93);
      const out = ((x - body.mid) * n[0] + deep * (n[2] * cos - n[1] * sin)) / 127 / body.bend; expect(out).toBeGreaterThan(0.8);
      if (z > 1) front++; if (z < -1) rear++;
      expect(y).toBeLessThan(body.max[1] + 0.1); expect(y).toBeGreaterThan(body.min[1] - 0.1);
    }
    expect(rear).toBe(front);
    // Nothing of it can be looked through: its bands, too, run all the way round.
    const ends = new Map<string, [number, number[][]]>();
    for (const face of faces(whole)) for (const k of [0, 1, 2]) { const pair = [face[k], face[(k + 1) % 3]], key = pair.map(name).sort().join("|"); if (name(pair[0]) !== name(pair[1])) ends.set(key, [(ends.get(key)?.[0] ?? 0) + 1, pair]); }
    const loose = [...ends.values()].filter(([n, pair]) => n === 1 && pair.some(([x, y, z]) => Math.hypot(x - body.mid, z / cos) > 1 && y + (z * sin) / cos < body.foot + body.high! * cos - 0.5));
    expect(loose).toEqual([]);
  });
  it("leaves an exact part as it is, and nothing as nothing", () => {
    const { slab } = bodies();
    for (const body of [{ ...slab, raw: true }, { ...slab, indices: new Uint32Array() }]) expect(closed(body)).toBe(body);
  });
});

describe("turning over", () => {
  it("is for outlines that look the same then", () => {
    const { slab, pebble, gem } = bodies();
    const of = (ring: P[]) => even(formOf(facts([ring]))!);
    for (const body of [slab, pebble, gem]) expect(even(body), body.kind).toEqual({ across: true, down: true });
    // A triangle or a house only left for right, an arrow only top for bottom, a rhomboid neither.
    expect(of([[-50, -30], [50, -30], [0, 30]])).toEqual({ across: true, down: false });
    expect(of([[-50, -30], [20, -30], [50, 0], [20, 30], [-50, 30]])).toEqual({ across: false, down: true });
    expect(of([[-50, -30], [20, -30], [50, 30], [-20, 30]])).toEqual({ across: false, down: false });
    // About the note's middle, not its own.
    expect(of([[-50, -30], [10, -30], [10, 30], [-50, 30]])).toEqual({ across: false, down: true });
    // A drum's far wall is another one: its picture has the lid in it.
    expect(even(drum())).toEqual({ across: false, down: false });
  });
});

describe("a hand", () => {
  it("sees the slate's own up never point down, from straight above to straight below", () => {
    for (let turn = -400; turn <= 400; turn += 25) for (let tilt = 0; tilt <= 180; tilt += 5) {
      const { right, up, eye } = axes({ turn, tilt } as CameraState);
      expect(up[2]).toBeGreaterThanOrEqual(-1e-9);
      expect(Math.abs(right[2])).toBe(0); expect(eye[2]).toBeCloseTo(Math.cos((tilt * Math.PI) / 180));
    }
  });
});

describe("the scenes' shaders", () => {
  it("fit the stage's and the bodies', whose text they change", () => {
    const { vertex, fragment } = stageAnswers(1024);
    for (const own of [SOLID_V, STICKER_V, EDGE_V, BORDER_V, LINE_V, HEM_V, FLOOR_V]) expect(everyVertex(vertex + own)).toContain("uniform float uSeen");
    expect(surface.vertex(SKIN.vertex(vertex + SOLID_V))).toContain("vTurns = noteAt(item, 6).w"); expect(surface.fragment(SKIN.fragment(fragment + SOLID_F))).toContain("vec4 paint(vec2 at)"); expect(everyVertex(vertex + SOLID_V)).toContain("ink.a *= uThrough"); expect(depth(SKIN.vertex(vertex + SOLID_V))).toContain("|| (uThrough < 1.");
    expect(words(STICKS.vertex(vertex + STICKER_V))).toContain("attribute vec2 mid"); expect(floor(STAGE_FLOOR.fragment(fragment + FLOOR_F))).toContain("uSeen;");
    expect(LINES.edges(EDGE_V)).toBeTruthy();
    expect(() => words("void main() {}")).toThrow(/does not fit/);
  });
  it("turns a title with nothing under it to whoever reads it, in every shader that places a note", () => {
    const { vertex } = stageAnswers(1024);
    for (const own of [SOLID_V, STICKER_V, EDGE_V, BORDER_V, LINE_V, HEM_V, FLOOR_V]) { const text = everyVertex(vertex + own); expect(text).toContain("if (on.w < -.5 && uFace > .5)"); expect(text.match(/uniform float [^;]*uFace/g)).toHaveLength(1); }
    expect(words(STICKS.vertex(vertex + STICKER_V))).not.toMatch(/uniform float uFace/);
  });
});
