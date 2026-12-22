/** The software picture: read back by Node's own inflate, and looked at pixel by pixel. */
import { readFileSync } from "node:fs";
import { crc32, inflateSync } from "node:zlib";
import { beforeAll, describe, expect, it } from "vitest";
import { loadKernel } from "../../src/solid/kernel";
import { drawSolids } from "../../src/solid/picture";
import { resolveSolids } from "../../src/solid/resolve";
import type { Kernel, PictureOptions, PictureView, SolidModel } from "../../src/solid/types";
import { FLAT, lookAt, project } from "../../src/solid/view/camera";
import { ANGLES } from "../../src/solid/view/view";
import { box as slateBox, model, region, rgba, solid } from "../fixtures/solid/build.mjs";
import { fixture, solidFixtures } from "../fixtures/solid/index.mjs";

/** Lower left corner and size, y up. */
const box = (x: number, y: number, w: number, h: number) => slateBox(x, -y - h, w, h);

let kernel: Kernel;
beforeAll(async () => {
  const file = readFileSync("node_modules/manifold-3d/manifold.wasm");
  kernel = await loadKernel(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer);
});

function read(png: Uint8Array) {
  const bytes = Buffer.from(png), chunks: Record<string, Buffer> = {};
  expect([...bytes.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
  for (let at = 8; at < bytes.length;) {
    const size = bytes.readUInt32BE(at), name = bytes.toString("latin1", at + 4, at + 8);
    chunks[name] = bytes.subarray(at + 8, at + 8 + size);
    if (crc32) expect(bytes.readUInt32BE(at + 8 + size)).toBe(crc32(bytes.subarray(at + 4, at + 8 + size)));
    at += 12 + size;
  }
  expect(Object.keys(chunks)).toEqual(["IHDR", "IDAT", "IEND"]);
  const width = chunks.IHDR.readUInt32BE(0), height = chunks.IHDR.readUInt32BE(4), raw = inflateSync(chunks.IDAT), row = width * 3, rgb = Buffer.alloc(row * height);
  expect(raw.length).toBe((row + 1) * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < row; x++) rgb[y * row + x] = raw[y * (row + 1) + 1 + x] + (y ? rgb[(y - 1) * row + x] : 0);
  return { width, height, at: (x: number, y: number) => [...rgb.subarray((Math.floor(y) * width + Math.floor(x)) * 3, (Math.floor(y) * width + Math.floor(x)) * 3 + 3)], rgb };
}
const take = (m: SolidModel, options: Partial<PictureOptions> = {}) => read(drawSolids(m, { view: "top", width: 400, height: 300, kernel, ...options }).png);
const PAPER = [244, 246, 250], same = (a: number[], b: number[]) => a.every((v, i) => v === b[i]);
/** Looking straight down on 400 x 300 slate units, one to a pixel. */
const above = { frame: { x: 0, y: 0, width: 400, height: 300 } };
const RED = "#dc2626", BLUE = "#2563eb", bytes = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const block = (id: string, x: number, y: number, w: number, h: number, more: any = {}) => solid(id, [region(box(x, y, w, h))], { thickness: 40, ...more });
const scene = (solids: any[], more: any = {}) => {
  const corners = solids.flatMap((s) => s.regions.flatMap((r: any) => r.outer.map((seg: any) => seg.a))), xs = corners.map((p: any) => p[0]), ys = corners.map((p: any) => p[1]);
  return model({ min: [Math.min(...xs), Math.min(...ys), 0], max: [Math.max(...xs), Math.max(...ys), Math.max(...solids.map((s) => s.base + s.thickness))], solids, ...more }) as SolidModel;
};

describe("the software picture", () => {
  it("is a sound PNG of the size asked for, for every fixture from every side", () => {
    for (const f of solidFixtures()) {
      if (f.id === "notes-1500" || f.id === "path-200000-characters") continue;
      for (const view of ["corner", "top", "front", "side"] as const) {
        const png = read(drawSolids(f.model, { view, width: 120, height: 90, kernel }).png);
        expect([png.width, png.height], f.id).toEqual([120, 90]);
        // Nothing but paper only when there is nothing solid; and nothing touches the border.
        let drawn = 0;
        for (let i = 0; i < png.rgb.length; i += 3) if (!same([...png.rgb.subarray(i, i + 3)], PAPER)) drawn++;
        expect(drawn > 20, `${f.id} ${view}`).toBe(f.model.solids.length > 0);
        for (let x = 0; x < 120; x++) for (const y of [0, 89]) expect(png.at(x, y), `${f.id} ${view} border`).toEqual(PAPER);
      }
    }
  });

  it("is 1200 x 900 when no size is named, and never past what a server can hold", () => {
    const m = scene([block("a", 0, -40, 40, 40)]);
    expect(drawSolids(m, { view: "top" })).toMatchObject({ width: 1200, height: 900 });
    expect(drawSolids(m, { view: "top", width: 1e9, height: 1 })).toMatchObject({ width: 2000, height: 16 });
  });

  it("shows each part where the slate has it, in exactly its color, not mirrored", () => {
    const f = fixture("l-plate"), b = f.model.bounds, png = take(f.model, { shot: { frame: { x: b.min[0], y: -b.max[1], width: b.max[0] - b.min[0], height: b.max[1] - b.min[1] } } });
    const color = f.model.solids[0].color.slice(0, 3).map((v: number) => Math.round(v * 255)), units = Math.max((b.max[0] - b.min[0]) / 400, (b.max[1] - b.min[1]) / 300);
    const loop = f.model.solids[0].regions[0].outer.map((s: any) => s.a), inside = (x: number, y: number) => loop.reduce((odd: boolean, p: any, i: number) => { const q = loop[(i + 1) % loop.length]; return p[1] > y !== q[1] > y && x < p[0] + ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1]) ? !odd : odd; }, false);
    let on = 0, off = 0;
    for (let y = 5; y < 300; y += 10) for (let x = 5; x < 400; x += 10) {
      const sx = (b.min[0] + b.max[0]) / 2 + (x + 0.5 - 200) * units, sy = (b.min[1] + b.max[1]) / 2 - (y + 0.5 - 150) * units, near = loop.some((p: any, i: number) => { const q = loop[(i + 1) % loop.length], d = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.max(0, Math.min(1, ((sx - p[0]) * (q[0] - p[0]) + (sy - p[1]) * (q[1] - p[1])) / d / d)); return Math.hypot(sx - p[0] - (q[0] - p[0]) * t, sy - p[1] - (q[1] - p[1]) * t) < 12 * units; });
      if (near) continue;
      if (inside(sx, sy)) { on++; expect(png.at(x, y)).toEqual(color); } else { off++; expect(same(png.at(x, y), color)).toBe(false); }
    }
    expect(on).toBeGreaterThan(100);
    expect(off).toBeGreaterThan(100);
  });

  it("a hole shows what is behind it, a pocket its floor", () => {
    const plate = solid("a", [region(box(50, -250, 300, 200), box(100, -200, 50, 50))], { thickness: 40, color: rgba(RED), pockets: [{ noteId: "p", region: region(box(250, -200, 50, 50)), depth: 10 }] });
    const png = take(scene([plate]), { shot: above });
    expect(png.at(200, 100)).toEqual(bytes(RED));
    expect(png.at(275, 175)).toEqual(bytes(RED));
    // Shaded paper: the hole lets the ground be seen, and a shadow may lie on it.
    expect(Math.min(...png.at(125, 175))).toBeGreaterThan(200);
    // From the corner the pocket's walls are seen, darker than its floor.
    const corner = take(scene([plate]), { view: "corner" }), reds = new Set<number>();
    for (let i = 0; i < corner.rgb.length; i += 3) if (corner.rgb[i] > 2 * corner.rgb[i + 1]) reds.add(corner.rgb[i]);
    expect(reds.size).toBeGreaterThan(5);
  });

  it("what is nearer hides what is behind, and of two tops at one height the later painted wins", () => {
    const low = block("a", 100, -200, 200, 100, { color: rgba(RED) }), high = block("b", 150, -180, 60, 60, { color: rgba(BLUE), base: 40 });
    // The higher one is on top whatever the order.
    for (const order of [[low, high], [high, low]]) expect(take(scene(order), { shot: above }).at(180, 150)).toEqual(bytes(BLUE));
    const level = { ...high, base: 0 };
    expect(take(scene([low, level]), { shot: above }).at(180, 150)).toEqual(bytes(BLUE));
    expect(take(scene([level, low]), { shot: above }).at(180, 150)).toEqual(bytes(RED));
    // And so with a lens, and flat.
    for (const more of [{ lens: 1 }, { rise: 0 }]) expect(take(scene([low, level]), { shot: { ...above, ...more } }).at(180, 150)).toEqual(bytes(BLUE));
  });

  it("front, side and corner look from where they say", () => {
    // Red to the left and in front, blue to the right and behind.
    const m = scene([block("a", 0, -300, 60, 60, { color: rgba(RED) }), block("b", 200, -100, 60, 60, { color: rgba(BLUE) })]);
    const middle = (view: PictureOptions["view"], hex: string) => {
      const png = take(m, { view }), [r, , b] = bytes(hex); let x = 0, y = 0, n = 0;
      for (let i = 0; i < png.rgb.length; i += 3) if (r > b ? png.rgb[i] > 1.8 * png.rgb[i + 2] : png.rgb[i + 2] > 1.8 * png.rgb[i]) { x += (i / 3) % 400; y += Math.floor(i / 1200); n++; }
      expect(n, `${view} ${hex}`).toBeGreaterThan(50);
      return [x / n, y / n];
    };
    const [red, blue] = [(v: any) => middle(v, RED), (v: any) => middle(v, BLUE)];
    expect(red("top")[0]).toBeLessThan(blue("top")[0]); expect(red("top")[1]).toBeGreaterThan(blue("top")[1]);
    expect(red("front")[0]).toBeLessThan(blue("front")[0]); expect(red("front")[1]).toBeGreaterThan(blue("front")[1]);
    // From the right-hand side, what was in front is at the left, and what was at the right is nearer: lower.
    expect(red("side")[0]).toBeLessThan(blue("side")[0]); expect(red("side")[1]).toBeLessThan(blue("side")[1]);
    expect(red("corner")[0]).toBeLessThan(blue("corner")[0]); expect(red("corner")[1]).toBeGreaterThan(blue("corner")[1]);
  });

  it("a shot is the 3D view's camera: its frame, turn, tilt, lens and rise", () => {
    // The view's own (view/camera.ts), for the four top corners of a block.
    for (const { high = 50, within = 6, ...shot } of [{ ...above, turn: 30, tilt: 55, lens: 0.8 }, { ...above, turn: -140, tilt: 40 }, { ...above, turn: 10, tilt: 60, lens: 1, rise: 0.5 }, { ...above, turn: 0, tilt: 0, lens: 1, high: 150, within: 1 }]) {
      const m = scene([block("a", 120, -200, 100, 60, { thickness: high, color: rgba(RED) })]);
      const lens = (shot as any).lens ?? 0, rise = (shot as any).rise ?? 1, png = take(m, { shot }), screen = { width: 400, height: 300 };
      const at = (x: number, y: number, z: number) => { const seen = project({ ...FLAT, ...lookAt(shot.frame, screen), turn: shot.turn, tilt: shot.tilt, lens }, screen, [x, y, z]); return [seen.x, seen.y]; };
      const top = high * rise, corners = [[120, -200], [220, -200], [220, -140], [120, -140]];
      // Just inside each corner of the top is its own color; as far outside is not.
      for (const [x, y] of corners) {
        const by = (d: number) => at(x + Math.sign(170 - x) * d, y + Math.sign(-170 - y) * d, top);
        expect(png.at(...(by(within) as [number, number])), JSON.stringify(shot)).toEqual(bytes(RED));
        expect(same(png.at(...(by(-within) as [number, number])), bytes(RED))).toBe(false);
      }
    }
  });

  it("its named sides are the 3D view's", () => {
    const m = scene([block("a", 0, 0, 200, 60, { color: rgba(RED) }), block("b", 40, 100, 60, 60, { thickness: 120, color: rgba(BLUE) })]), frame = { x: -100, y: -250, width: 400, height: 300 };
    // One frame for both, so that the angle is all that can differ: a side's own picture has the colors of a shot from there.
    const tall = (png: ReturnType<typeof read>, hex: string) => { const [r, , b] = bytes(hex); let low = Infinity, high = -Infinity, left = Infinity, right = -Infinity; for (let i = 0; i < png.rgb.length; i += 3) if (r > b ? png.rgb[i] > 1.8 * png.rgb[i + 2] : png.rgb[i + 2] > 1.8 * png.rgb[i]) { const x = (i / 3) % 400, y = Math.floor(i / 1200); low = Math.min(low, y); high = Math.max(high, y); left = Math.min(left, x); right = Math.max(right, x); } return (right - left) / (high - low); };
    for (const view of Object.keys(ANGLES) as PictureView[]) for (const hex of [RED, BLUE]) {
      expect(Math.abs(tall(take(m, { view }), hex) / tall(take(m, { shot: { frame, ...ANGLES[view] } }), hex) - 1), `${view} ${hex}`).toBeLessThan(0.04);
    }
  });

  it("a shot from close by, with parts behind the eye, draws no strays", () => {
    // One long plate that runs under the eye and far behind it.
    const m = scene([block("a", 0, -4000, 400, 4000, { thickness: 2, color: rgba(RED) })]), png = take(m, { shot: { frame: { x: 190, y: 2000, width: 40, height: 30 }, tilt: 80, lens: 1 } });
    for (const x of [5, 100, 200, 300, 395]) { expect(png.at(x, 2)).toEqual(PAPER); expect(png.at(x, 298)).toEqual(bytes(RED)); }
  });

  it("lines are drawn with their arrowheads, and slope between two heights", () => {
    const line = { id: "l", path: [{ k: "L", a: [100, -150], b: [300, -150] }], width: 8, z: 100, color: rgba(BLUE), heads: [[[320, -150], [300, -140], [300, -160]]] } as any;
    const at = (m: any) => { const png = take(m, { shot: { ...above, tilt: 86 } }), rows: number[] = []; for (const x of [110, 290]) for (let y = 0; y < 300; y++) if (same(png.at(x, y), bytes(BLUE))) { rows.push(y); break; } return rows; };
    const top = take(model({ min: [100, -160, 0], max: [320, -140, 100], lines: [line] }) as any, { shot: above });
    for (const x of [105, 200, 295]) expect(top.at(x, 150)).toEqual(bytes(BLUE));
    expect([top.at(304, 156), top.at(290, 156)].map((c) => same(c, bytes(BLUE)))).toEqual([true, false]);
    const level = at(model({ min: [100, -160, 0], max: [320, -140, 100], lines: [line] })), sloped = at(model({ min: [100, -160, 0], max: [320, -140, 100], lines: [{ ...line, zEnds: [0, 100] }] }));
    expect(Math.abs(level[0] - level[1])).toBeLessThanOrEqual(1);
    expect(sloped[0] - sloped[1]).toBeGreaterThan(80);
  });

  it("spread stacks the layers over each other, and a line's ends go with their notes", () => {
    const m = resolveSolids(fixture("system-in-layers").slate), count = (png: ReturnType<typeof take>, hex: string) => { let n = 0; for (let i = 0; i < png.rgb.length; i += 3) if (same([...png.rgb.subarray(i, i + 3)], bytes(hex))) n++; return n; };
    const shot = { frame: { x: 100, y: 100, width: 1260, height: 1000 } }, plates = m.solids.filter((s) => !s.restsOn).slice(0, 3).map((s) => `#${s.color.slice(0, 3).map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("")}`);
    const drawn = take(m, { shot }), apart = take(m, { shot, spread: 1 });
    for (const hex of plates.slice(0, 3)) expect(count(drawn, hex), hex).toBeGreaterThan(1000);
    // From above, stacked plates of one size hide each other: only the highest is left.
    expect(plates.slice(0, 3).filter((hex) => count(apart, hex) > 1000).length).toBe(1);
    // In the shot itself it means the same.
    expect(Buffer.compare(take(m, { shot: { ...shot, spread: 1 } }).rgb, apart.rgb)).toBe(0);
  });

  it("a part that can be seen through shows what is behind it", () => {
    const m = scene([block("a", 100, -200, 200, 100, { color: [1, 0, 0, 0.5], base: 100 }), block("b", 150, -180, 60, 60, { color: rgba("#0000ff") })]), png = take(m, { shot: above });
    const [r, g, b] = png.at(180, 150);
    expect([Math.abs(r - 128) < 3, g, Math.abs(b - 128) < 3]).toEqual([true, 0, true]);
  });

  it("the same model gives the same bytes", () => {
    const f = fixture("diagram"), draw = () => Buffer.from(drawSolids(f.model, { view: "corner", width: 200, height: 150, kernel }).png);
    expect(draw().equals(draw())).toBe(true);
  });
});
