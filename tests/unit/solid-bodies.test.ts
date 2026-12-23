// What a note turns into when it stands up while presenting (src/solid/view/bodies): which body each outline gets, and that it is whole.
import { describe, expect, it } from "vitest";
import { getShapeNames, resolveShapePath, shapePathAt } from "../../src/core/ShapeRegistry";
import "../../src/shapes";
import { PathArray } from "../../src/solid/svgPath";
import type { P } from "../../src/solid/types";
import { askedOf, formOf, linesInside, MATERIAL, type Body, type Facts } from "../../src/solid/view/bodies/forms";
import { coverOf, cutOut, Ground, linesOf, relief, traced } from "../../src/solid/view/bodies/relief";
import { area, boxOf, flatPath, inset, simpler, within, type Commands } from "../../src/solid/view/bodies/rings";
import { plate, Sheet } from "../../src/solid/view/bodies/sheet";

const read = (d: string) => new PathArray(d.trim()) as unknown as Commands;
/** A path as a note of this size would have it: its largest outline, and holes in it. */
function facts(d: string, w = 200, h = 150, more: Partial<Facts> = {}, holes = false): Facts {
  const runs = flatPath(read(d), undefined, 0.1).map(({ points }) => points).filter((p) => p.length > 2), [x, y, x2, y2] = boxOf(runs.flat());
  const placed = runs.map((run) => run.map(([a, b]): P => [((a - x) / (x2 - x) - 0.5) * w, (0.5 - (b - y) / (y2 - y)) * h]).filter((p, i, all) => { const q = all[(i + 1) % all.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.02; })).map((run) => (area(run) > 0 ? run : run.reverse())).sort((a, b) => area(b) - area(a));
  const rings = holes ? placed.map((ring, i) => (i ? [...ring].reverse() : ring)) : [placed[0]];
  return { rings, tall: 24, w, h, name: "", path: read(d), words: { x: 0, y: 0, w: 60, h: 22 }, linked: false, holding: false, free: false, image: false, border: 0, picture: "none", asked: {}, glows: false, level: 0, ...more };
}
/** Whole, on the ground, and nothing of it past its outline. */
function sound(body: Body | null, { rings }: Facts) {
  expect(body).not.toBeNull();
  const { positions, normals, indices, rim, pic, min, max } = body!, n = positions.length / 3;
  expect([...positions].every(Number.isFinite) && [...pic].every((v) => Number.isFinite(v))).toBe(true);
  expect(Math.max(...indices)).toBeLessThan(n);
  expect([normals.length, rim.length, pic.length]).toEqual([4 * n, 2 * n, 2 * n]);
  expect(min[2]).toBeGreaterThanOrEqual(0);
  const [x, y, x2, y2] = boxOf(rings.flat());
  for (const [got, want] of [[min[0], x], [min[1], y], [max[0], x2], [max[1], y2]]) expect(Math.abs(got - want)).toBeLessThan(0.8);
  // Every face looks up or out: from above there is no hole to see through and nothing hangs over.
  let down = 0;
  for (let i = 0; i < indices.length; i += 3) { const [a, b, c] = [0, 1, 2].map((k) => indices[i + k] * 3), z = (positions[b] - positions[a]) * (positions[c + 1] - positions[a + 1]) - (positions[c] - positions[a]) * (positions[b + 1] - positions[a + 1]); if (z < -0.01 && normals[4 * indices[i] + 2] > 0) down++; }
  expect(down).toBe(0);
}

describe("a border stays at the edge", () => {
  /** The share of a body's top that is painted as border: where a point is less far inside the outline than the border is wide. */
  const painted = ({ positions: p, normals, indices, rim }: Body, border: number) => {
    let all = 0, edge = 0;
    for (let i = 0; i < indices.length; i += 3) {
      const t = [0, 1, 2].map((k) => indices[i + k]), [a, b, c] = t.map((v) => 3 * v), z = (p[b] - p[a]) * (p[c + 1] - p[a + 1]) - (p[c] - p[a]) * (p[b + 1] - p[a + 1]);
      if (z <= 0 || normals[4 * t[0] + 2] < 120) continue;
      all += z; if (t.every((v) => rim[2 * v] < border - 1e-3)) edge += z;
    }
    return edge / all;
  };
  // A window with a bar thinner than two borders, a comb, a frame, and an outline whose hole nearly touches its side.
  const TIGHT: Record<string, string> = {
    window: "M0 0H100V70H0ZM5 10V30H40V10Z", comb: "M0 0H100V100H90V20H80V100H74V20H70V100H60V20H0Z", frame: "M0 0H100V100H0ZM4 4V96H96V4Z", notch: "M0 0H100V100H52V3H48V100H0Z",
  };
  for (const [name, d] of Object.entries(TIGHT)) for (const words of [true, false]) it(`${name}${words ? ", with words" : ""}: its top is not painted with it`, () => {
    const f = facts(d, 180, 180, { border: 8, ...(!words && { words: null }), asked: { body: "slab" } }, /ZM/.test(d)), body = formOf(f)!;
    sound(body, f);
    expect(painted(body, 8)).toBeLessThan(0.35);
  });
});

describe("every outline gets a body that is whole", () => {
  for (const name of getShapeNames()) for (const [size, w, h] of [["wide", 210, 150], ["square", 170, 170], ["small", 44, 30], ["long", 600, 60]] as const) for (const words of [true, false]) it(`${name}, ${size}${words ? "" : ", no words"}`, () => {
    const def = resolveShapePath(name, name), d = shapePathAt(def, w, h)?.path ?? def!.path, f = facts(d, w, h, { name, ...(words ? { words: { x: 0, y: 0, w: w * 0.4, h: Math.min(20, h * 0.4) } } : { words: null }) }), body = formOf(f);
    sound(body, f);
    if (words) expect(body!.seat).toBeGreaterThan(0);
  });
});

describe("which one", () => {
  const C = "M50 0A50 50 0 1 1 50 100A50 50 0 1 1 50 0Z", STAR = "M50 0L61 35L98 35L68 57L79 91L50 70L21 91L32 57L2 35L39 35Z", CLOUD = "M25 60A20 20 0 0 1 25 20A25 25 0 0 1 70 15A22 22 0 0 1 80 60Z", kind = (f: Facts) => formOf(f)!.kind;
  it("round with words is a pebble, without them a ball", () => { expect(kind(facts(C, 150, 150))).toBe("pebble"); expect(kind(facts(C, 150, 150, { words: null }))).toBe("ball"); });
  it("a star and a diamond are cut stones", () => { expect(kind(facts(STAR, 150, 150))).toBe("gem"); expect(kind(facts("M50 0L100 50L50 100L0 50Z"))).toBe("gem"); });
  it("a cloud is a cushion", () => expect(["puff", "cushion"]).toContain(kind(facts(CLOUD))));
  it("a box stays a card", () => { expect(kind(facts("M0 0H10V10H0Z"))).toBe("slab"); });
  it("whatever holds others stays flat enough to stand on", () => expect(kind(facts(C, 150, 150, { holding: true }))).toBe("tray"));
  it("a cylinder is a drum that gets up, and its lid is as wide as it was drawn", () => {
    const f = facts("M0 12.5V87.5A50 12.5 0 0 0 100 87.5V12.5A50 12.5 0 0 0 0 12.5ZM0 12.5A50 12.5 0 0 0 100 12.5A50 12.5 0 0 0 0 12.5Z", 160, 160), body = formOf(f)!;
    expect(body.kind).toBe("drum");
    expect(body.bend).toBeCloseTo(80, 0);
    expect(body.hinge).toBeCloseTo(Math.PI / 2 - Math.asin(0.25), 1);
  });
  it("a wide, shallow one is a drum too", () => { for (const [w, h] of [[200, 120], [300, 120], [120, 200]]) expect(kind(facts("M0 12A50 12 0 0 1 100 12V48A50 12 0 0 1 0 48ZM0 12A50 12 0 0 1 100 12A50 12 0 0 1 0 12Z", w, h))).toBe("drum"); });
  it("the bands round a drum go above and below its words", () => {
    const d = "M0 12.5V87.5A50 12.5 0 0 0 100 87.5V12.5A50 12.5 0 0 0 0 12.5ZM0 12.5A50 12.5 0 0 0 100 12.5A50 12.5 0 0 0 0 12.5Z";
    // Down its front a band is a dent: nearer the middle than the wall is.
    const bands = (y: number) => { const { positions } = formOf(facts(d, 160, 160, { words: { x: 0, y, w: 60, h: 22 } }))!, dents: number[] = []; for (let i = 0; i < positions.length; i += 3) { const [x, up, z] = positions.subarray(i, i + 3); if (Math.abs(x) < 0.5 && z > 70 && z < 75.5 && up < 30) dents.push(up); } return dents; };
    for (const y of [-30, -12, 0]) { expect(bands(y).length, String(y)).toBeGreaterThan(0); expect(bands(y).filter((up) => up > y - 11 && up < y + 11), String(y)).toEqual([]); }
  });
  it("a page with a folded corner keeps the corner, lower than the page", () => {
    // What is left of the page by the canvas's own fill rule: all but the corner.
    const page = facts("M0 0H75L100 25V100H0ZM75 0V25H100Z", 100, 100, { picture: "whole", rings: [[[-50, -50], [50, -50], [50, 25], [25, 25], [25, 50], [-50, 50]]] }), body = formOf(page)!;
    sound(body, page);
    expect(body.hollow).toBe(true);
    const flap: number[] = [];
    for (let i = 0; i < body.positions.length; i += 3) { const [x, y, z] = body.positions.subarray(i, i + 3); if (x > 26 && y > 26 && z > 0) flap.push(z); }
    expect(Math.min(...flap)).toBeLessThan(body.max[2] - 0.5);
  });
  it("a bar of a chart gets up on its foot line", () => { const f = facts("M0 0H10V10H0Z", 40, 120, { bar: true }), body = formOf(f)!; expect(body).toMatchObject({ kind: "bar", foot: -60 }); expect(body.hinge).toBeGreaterThan(1); });
  it("a chosen body and material win, and a word nobody knows is none", () => {
    const ask = (form: string) => formOf(facts(C, 150, 150, { asked: askedOf(form) }))!;
    expect(ask("slab metal")).toMatchObject({ kind: "slab", material: MATERIAL.metal });
    expect(ask("ball glass")).toMatchObject({ kind: "ball", material: MATERIAL.glass });
    expect(askedOf("melted")).toEqual({ body: undefined, material: undefined, pose: undefined });
    expect(askedOf(7)).toEqual({ body: undefined, material: undefined, pose: undefined });
  });
  it("each body can be asked of any outline", () => { for (const d of [C, STAR, CLOUD, "M0 0H10V10H0Z"]) for (const body of ["slab", "dome", "ball", "gem", "drum", "puff", "paper", "panel", "relief"]) { const f = facts(d, 180, 140, { asked: { body } }); sound(formOf(f), f); } });
  it("fewer faces when there are many notes", () => { const count = (level: number) => formOf(facts(C, 150, 150, { level }))!.indices.length / 3; expect(count(0)).toBeLessThanOrEqual(3400); expect(count(1)).toBeLessThanOrEqual(700); expect(count(2)).toBeLessThanOrEqual(400); });
  it("a ring keeps its hole", () => { const f = facts(`${C}M50 25A25 25 0 1 1 50 75A25 25 0 1 1 50 25Z`, 150, 150, {}, true), body = formOf(f)!; sound(body, f); expect(["plate", "wheel"]).toContain(body.kind); });
});

describe("rings", () => {
  it("one moved in is never folded", () => { const box: P[] = [[0, 0], [10, 0], [10, 10], [0, 10]]; expect(area(inset(box, 2)!)).toBeCloseTo(36); expect(inset(box, 6)).toBeNull(); });
  it("the lines inside an outline are found, and a hole is not one of them", () => {
    const box = "M0 0H100V80H0Z", f = facts(`${box}M10 10H90V20H10Z`);
    expect(linesInside(f)).toHaveLength(1);
    expect(linesInside(facts(`${box}M10 10H90V20H10Z`, 200, 150, {}, true))).toHaveLength(0);
  });
});

describe("a plate", () => {
  const box = (x: number, y: number, s: number): P[] => [[x - s, y - s], [x + s, y - s], [x + s, y + s], [x - s, y + s]], back = (ring: P[]) => [...ring].reverse();
  it("covers its outline and nothing else, however thin its frame is", () => {
    for (const thin of [1, 3, 8, 30]) {
      const sheet = new Sheet(), rings = [box(0, 0, 50), back(box(0, 0, 50 - thin)), ...(thin < 30 ? [box(0, 0, 6)] : [])];
      expect(plate(sheet, rings, { to: 20, round: 6, steps: 4 })).not.toBeNull();
      expect(sheet.covers()).toBeCloseTo(rings.reduce((sum, ring) => sum + area(ring), 0), 0);
    }
  });
  it("has a wall colored from inside what is drawn along its edge", () => {
    const sheet = new Sheet();
    plate(sheet, [box(0, 0, 50)], { to: 20, round: 0, steps: 1, dip: 7 });
    for (let i = 0; i < 8; i++) expect(Math.max(Math.abs(sheet.pic[2 * i]), Math.abs(sheet.pic[2 * i + 1]))).toBeCloseTo(43);
  });
  it("has it even where its outline has steps too small to be moved in, as one read from a picture has", () => {
    const sheet = new Sheet(), ring: P[] = box(0, 0, 50);
    ring.splice(1, 0, [0, -50], [0, -50.3], [0.3, -50.3], [0.3, -50]);
    expect(inset(ring, 1.2, false)).toBeNull();
    plate(sheet, [ring], { to: 20, round: 0, steps: 1, dip: 0.8 });
    for (let i = 0; i < 2 * ring.length; i++) expect(Math.max(Math.abs(sheet.pic[2 * i]), Math.abs(sheet.pic[2 * i + 1]))).toBeLessThan(49.6);
  });
});

describe("drawings", () => {
  it("a frame with dots that run into it has a top, all of it", () => {
    // Read from a picture; moved in for a round edge, it crosses itself and can not be cut.
    const w = 40, h = 30, wide = w * 4 + 8, tall = h * 4 + 8, alpha = new Uint8Array(wide * tall), near = [0.25, 0.75];
    for (let j = 0; j < tall; j++) for (let i = 0; i < wide; i++) for (const u of near) for (const v of near) {
      const x = (i + u) / 4 - 1, y = (j + v) / 4 - 1, edge = Math.min(x, y, w - x, h - y);
      if (edge > -0.5 && (edge < 0.5 || Math.hypot(((x + 6) % 7) - 3.5, ((y + 6) % 7) - 3.5) < 2.6)) alpha[j * wide + i] += 63;
    }
    const rings = traced(alpha, wide, tall).map((ring) => ring.map(([x, y]): P => [x / 2, (tall - y) / 2])), signed = rings.map((ring) => ((rings.filter((other) => other !== ring && within(other, ring[0])).length % 2 ? -1 : 1) * area(ring) < 0 ? [...ring].reverse() : ring)), sheet = new Sheet();
    expect(rings.length).toBeGreaterThan(15);
    expect(plate(sheet, signed, { to: 3, round: 1, steps: 1, careful: false })).not.toBeNull();
    expect(sheet.covers()).toBeCloseTo(signed.reduce((sum, ring) => sum + area(ring), 0), 0);
  });
  it("a piece that a mask took away is noticed", () => {
    const box = (x: number, s: number): P[] => [[x - s, -s], [x + s, -s], [x + s, s], [x - s, s]];
    expect(coverOf([[box(0, 20)]], [box(0, 20)], 100, 100)).toBeGreaterThan(0.97);
    expect(coverOf([[box(0, 20)]], [box(-20, 20)], 100, 100)).toBeLessThan(0.6);
  });
  it("a picture of thousands of dots keeps its largest, and is traced before anybody waits", () => {
    const wide = 1200, alpha = new Uint8Array(wide * wide);
    for (let j = 0; j < wide; j++) for (let i = 0; i < wide; i++) { const r = i < 600 && j < 600 ? 290 : 0; alpha[j * wide + i] = (r ? Math.hypot(i - 300, j - 300) < r : Math.hypot((i % 8) - 4, (j % 8) - 4) < 3) ? 255 : 0; }
    const from = performance.now(), rings = traced(alpha, wide, wide), size = (ring: P[]) => Math.abs(ring.reduce((sum, [x, y], i) => { const [u, v] = ring[(i + 1) % ring.length]; return sum + (x * v - u * y) / 2; }, 0));
    expect(rings).toHaveLength(160);
    expect(size(rings[0])).toBeGreaterThan(0.97 * Math.PI * 290 ** 2);
    // Every one of the others was worked out before they were chosen from: 14,000 outlines, and seconds.
    expect(performance.now() - from).toBeLessThan(2500);
  });
  it("a picture with no width has no outline", () => { expect(cutOut(() => {}, -4, 20)).toBeNull(); expect(cutOut(() => {}, 20, 0)).toBeNull(); });
  it("a blob of alpha is traced as an outline, and what is not in it as a hole", () => {
    const wide = 40, alpha = Array.from({ length: wide * wide }, (_, i) => { const d = Math.hypot((i % wide) - 20, Math.floor(i / wide) - 20); return d < 15 && d > 6 ? 255 : 0; }), rings = traced(alpha, wide, wide).sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)));
    expect(rings).toHaveLength(2);
    expect(Math.abs(area(rings[0]))).toBeGreaterThan(600);
    expect(Math.abs(area(rings[1]))).toBeLessThan(140);
  });
  it("its lines are read in their places, whatever moves them", () => {
    const svg = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g transform="translate(50 50)" stroke="#000" stroke-width="4" fill="none"><path d="M0 0H40"/><circle r="20"/></g><g mask="url(#m)"><path stroke="#000" d="M0 0L9 9"/></g></svg>', "image/svg+xml").documentElement, ribs = linesOf(svg, 200, 200, read);
    expect(ribs).toHaveLength(2);
    expect(ribs[0]).toMatchObject({ wide: 8, closed: false });
    expect(ribs[0].points[0]).toEqual([0, 0]);
    expect(ribs[0].points[1][0]).toBeCloseTo(80);
    expect(ribs[1].closed).toBe(true);
  });
  it("what is drawn on something stands on it", () => {
    const box = (x: number, y: number, s: number): P[] => [[x - s, y - s], [x + s, y - s], [x + s, y + s], [x - s, y + s]], ground = new Ground(100, 100);
    ground.raise(box(0, 0, 40), 6);
    expect(ground.under(box(0, 0, 10))).toBe(6);
    expect(ground.under(box(48, 48, 2))).toBe(0);
    const sheet = new Sheet();
    for (const turn of relief(sheet, { pieces: [[box(0, 0, 40)], [box(0, 0, 10)]], ribs: [{ points: [[-30, 20], [30, 20]], closed: false, wide: 4 }], base: [box(0, 0, 45)], w: 100, h: 100, most: 24, steps: 3, cap: 6000 })) void turn;
    const skin = sheet.skin(40);
    expect(skin.max[2]).toBeGreaterThan(12);
    expect(skin.max[2]).toBeLessThanOrEqual(26);
  });
  it("a piece in a place that was cut out for it stands on what is round it, and one beside another does not", () => {
    const ground = new Ground(100, 100), door: P[] = [[-8, -40], [8, -40], [8, -10], [-8, -10]];
    ground.raise([[-40, -40], [-8, -40], [-8, -10], [8, -10], [8, -40], [40, -40], [40, 40], [-40, 40]], 9);
    expect(ground.under(door)).toBe(0);
    expect(ground.round(door)).toBe(9);
    expect(ground.round([[40, -40], [48, -40], [48, 40], [40, 40]])).toBe(0);
  });
  it("a simpler ring is never further off than was said", () => { const ring = Array.from({ length: 200 }, (_, i): P => [50 * Math.cos((i / 100) * Math.PI), 50 * Math.sin((i / 100) * Math.PI)]), less = simpler(ring, 0.2); expect(less.length).toBeLessThan(80); expect(Math.abs(area(less) / area(ring) - 1)).toBeLessThan(0.01); });
});
