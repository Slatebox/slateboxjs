// What the 3D view works out before anything is drawn (src/solid/view): the camera, a part's edges and shading, picking,
// lines that slope, words, the sheet of pictures, and names that stand up.
import { describe, expect, it, vi } from "vitest";
import { solidFixtures } from "../fixtures/solid/index.mjs";
import { Atlas, Shelves, type Picture } from "../../src/solid/view/atlas";
import * as camera from "../../src/solid/view/camera";
import { frameFor } from "../../src/solid/view/stage/frame";
import { angleOf, axes, between, fitPoints, FLAT, frameOf, lookAt, onLevel, orbit, pan, pivotOn, project, ray, TILT_MAX, zoomAt, type CameraState, type V3, onWall, pivotBy, straight } from "../../src/solid/view/camera";
import { layWords, readNote } from "../../src/solid/view/notes";
import { pick } from "../../src/solid/view/pick";
import { lidRooms, namePlaces, wordsPlace } from "../../src/solid/view/places";
import { alongPath, makeRibbons, RIBBON_SIZE } from "../../src/solid/view/ribbons";
import { EDGE, EDGE_SIZE, makeShape } from "../../src/solid/view/shape";
import { placeSigns, type Sign } from "../../src/solid/view/signs";
import { meshSolid } from "../harness/solid-view/stubEngine";
import { note } from "../fixtures/solid/build.mjs";

// jsdom has no canvas to draw on.
vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

const screen = { width: 1200, height: 800 };
const model = (id: string) => solidFixtures().find((f) => f.id === id)!.model;
const solidOf = (fixture: string, id: string) => model(fixture).solids.find((s) => s.id === id)!;
const near = (a: ArrayLike<number>, b: ArrayLike<number>, digits = 6) => Array.from(b).forEach((v, i) => expect(a[i]).toBeCloseTo(v, digits));

describe("camera", () => {
  const box = { x: 130, y: 70, width: 600, height: 400 };
  it("starts exactly as an <svg> shows the same view box, at every height", () => {
    const s = { ...FLAT, ...lookAt(box, screen) };
    for (const [x, y, z] of [[130, 70, 0], [730, 470, 40], [300, 200, 900]]) {
      const at = project(s, screen, [x, -y, z]);
      expect(at.x).toBeCloseTo((x - 130) * 2, 6);
      expect(at.y).toBeCloseTo((y - 70) * 2, 6);
    }
    expect(frameOf(s, screen)).toEqual(box);
  });
  it("sees along the same line it draws on, with a lens and without", () => {
    for (const lens of [0, 0.6]) {
      const s: CameraState = { ...FLAT, ...lookAt(box, screen), turn: 35, tilt: 52, lens }, point: V3 = [400, -260, 30], at = project(s, screen, point);
      near(onLevel(ray(s, screen, at.x, at.y), 30)!, point, 5);
    }
  });
  it("keeps the slate under the hand and the pointer", () => {
    const s: CameraState = { ...FLAT, ...lookAt(box, screen), turn: -20, tilt: 40 }, point: V3 = onLevel(ray(s, screen, 900, 150), 0)!;
    const moved = project(pan(s, screen, 33, -21), screen, point);
    near([moved.x, moved.y], [933, 129]);
    const flat = { ...s, turn: 0, tilt: 0 }, held = onLevel(ray(flat, screen, 900, 150), 0)!, closer = zoomAt(flat, screen, 900, 150, 1.7), after = project(closer, screen, held);
    near([after.x, after.y], [900, 150]);
    expect(closer.half).toBeCloseTo(flat.half / 1.7);
  });
  it("turns about what it is put on, without a jump, and never goes under the floor", () => {
    const s: CameraState = { ...FLAT, ...lookAt(box, screen), turn: 10, tilt: 45 }, on = pivotOn(s, 60);
    near(Object.values(project(on, screen, [300, -200, 10])).slice(0, 2), Object.values(project(s, screen, [300, -200, 10])).slice(0, 2));
    expect(on.z).toBe(60);
    expect(orbit(s, 0, -5000).tilt).toBe(TILT_MAX);
    expect(orbit(s, 0, 5000).tilt).toBe(0);
  });
  it("turns about a point from low down too, where the floor is far behind it", () => {
    for (const tilt of [50, 80, TILT_MAX]) {
      const s: CameraState = { ...FLAT, ...lookAt(box, screen), turn: 20, tilt, z: 150 }, middle: V3 = [430, -270, 170], on = pivotBy(s, middle), place = project(s, screen, middle);
      near(Object.values(project(on, screen, middle)), [place.x, place.y, 0], 6);
      // What it turns about stays where it is on the screen, within what it was beside the middle.
      const turned = project(orbit(on, 200, 0), screen, middle);
      expect(Math.hypot(turned.x - 600, turned.y - 400)).toBeLessThanOrEqual(Math.hypot(place.x - 600, place.y - 400) + 1e-6);
    }
  });
  it("finds how far along and up a wall that faces it a hand has gone, at every tilt that is a side", () => {
    for (const lens of [0, 0.5]) for (const tilt of [67, 80, TILT_MAX]) for (const turn of [0, 27, 90, 200]) {
      const s: CameraState = { ...FLAT, ...lookAt(box, screen), turn, tilt, lens }, along = axes(s).right, held: V3 = [420, -260, 40], to: V3 = [held[0] + along[0] * 70, held[1] + along[1] * 70, 125], at = project(s, screen, to);
      const { across, up } = onWall(ray(s, screen, at.x, at.y), held, along)!;
      near([across, up], [70, 85], 4);
    }
    expect(onWall({ from: [0, 0, 500], way: [1, 0, 0] }, [0, 0, 0], [1, 0, 0])).toBeNull();
  });
  it("takes an almost straight way as straight, a slant as it is, and never jumps between", () => {
    expect(straight(6, 200, 9)).toEqual([0, 200]);
    expect(straight(-300, 20, 9)).toEqual([-300, 0]);
    expect(straight(100, 100, 9)).toEqual([100, 100]);
    for (const long of [12, 60, 400]) {
      let before = straight(0, long, 9)[0];
      for (let v = 0.5; v <= 2 * long; v += 0.5) { const [is] = straight(v, long, 9); expect(is).toBeGreaterThanOrEqual(before); expect(is - before).toBeLessThan(1.4); before = is; }
      expect(before).toBeCloseTo(2 * long);
    }
  });
  it("fits every point inside the margins", () => {
    const points: V3[] = [[0, 0, 0], [900, -500, 0], [900, 0, 80], [0, -500, 80]], margin = { top: 70, right: 20, bottom: 90, left: 40 };
    const s = fitPoints({ ...FLAT, turn: 30, tilt: 55 }, screen, points, margin), seen = points.map((p) => project(s, screen, p));
    const x = seen.map((p) => p.x), y = seen.map((p) => p.y);
    expect(Math.min(...x)).toBeGreaterThanOrEqual(39.99); expect(Math.max(...x)).toBeLessThanOrEqual(1180.01);
    expect(Math.min(...y)).toBeGreaterThanOrEqual(69.99); expect(Math.max(...y)).toBeLessThanOrEqual(710.01);
    expect(Math.min(Math.min(...x) - 40, Math.min(...y) - 70)).toBeLessThan(0.01);
  });
  it("goes the short way round, and light is up before height and gone after it", () => {
    const a = { ...FLAT, turn: 350 }, b = { ...FLAT, turn: 10, tilt: 50, light: 1, rise: 1 };
    expect(between(a, b, 0)).toBe(a);
    expect(between(a, b, 1)).toBe(b);
    expect(between(a, b, 0.5).turn).toBeCloseTo(360);
    expect(between({ ...a, rise: 0 }, b, 0.3).light).toBeGreaterThan(between({ ...a, rise: 0 }, b, 0.3).rise);
    expect(between(b, { ...a, rise: 0 }, 0.7).light).toBeGreaterThan(between(b, { ...a, rise: 0 }, 0.7).rise);
  });
  it("keeps the place it goes to in the picture all the way there", () => {
    const a = { ...FLAT, x: 0, half: 800 }, b = { ...FLAT, x: 600, half: 50 };
    for (let t = 0; t <= 1; t += 0.05) { const s = between(a, b, t); expect(Math.abs(project(s, screen, [600, 0, 0]).x - 600)).toBeLessThan(500); }
  });
  it("has the slate's x to the right and its top at the top", () => {
    const { right, up, eye } = axes(FLAT);
    near(right, [1, 0, 0]); near(up, [0, 1, 0]); near(eye, [0, 0, 1]);
  });
});

describe("the frame of a shot", () => {
  const points: V3[] = [[0, 0, 0], [900, -500, 0], [900, 0, 80], [0, -500, 80], [300, -200, 260]], margins = { top: 64, right: 30, bottom: 150, left: 50 };
  it("holds every point inside the margins, and wastes no room, at every angle and lens a step may have", () => {
    for (const screen of [{ width: 1440, height: 810 }, { width: 390, height: 844 }]) for (const tilt of [0, 34, 45, 60]) for (const turn of [0, -25, 13]) for (const lens of [0, 0.5, 1]) for (const rise of [0, 1]) {
      const to = { turn, tilt, lens, rise }, frame = frameFor(camera, points, to, screen, margins), s: CameraState = { ...FLAT, ...lookAt(frame, screen), ...angleOf(to) };
      const seen = points.map(([x, y, z]) => project(s, screen, [x, y, z * rise])), x = seen.map((p) => p.x), y = seen.map((p) => p.y), room = [screen.width - 80, screen.height - 214], used = [Math.max(...x) - Math.min(...x), Math.max(...y) - Math.min(...y)];
      expect(Math.min(...x)).toBeGreaterThan(49.5); expect(Math.max(...x)).toBeLessThan(screen.width - 29.5);
      expect(Math.min(...y)).toBeGreaterThan(63.5); expect(Math.max(...y)).toBeLessThan(screen.height - 149.5);
      expect(Math.max(used[0] / room[0], used[1] / room[1])).toBeGreaterThan(0.98);
      expect(frame.width / frame.height).toBeCloseTo(screen.width / screen.height, 6);
    }
  });
  it("never comes nearer than the 2D canvas can, and has an answer for one point", () => {
    expect(frameFor(camera, [[5, -5, 0]], {}, screen, margins).height).toBeCloseTo(40, 6);
  });
});

const kinds = (edges: Float32Array) => { const count = [0, 0, 0, 0]; for (let i = 8; i < edges.length; i += EDGE_SIZE) count[edges[i]]++; return count; };
const shapeOf = (fixture: string, id: string) => makeShape(id, meshSolid(solidOf(fixture, id)).mesh);

describe("a part made ready to draw", () => {
  it("knows a box's rim, corners and foot, and which way each looks", () => {
    const box = shapeOf("diagram", "web");
    expect(kinds(box.edges)).toEqual([4, 4, 4, 0]);
    for (let i = 0; i < box.edges.length; i += EDGE_SIZE) {
      const e = box.edges.slice(i, i + EDGE_SIZE), x = (e[0] + e[3]) / 2 - 100, y = (e[1] + e[4]) / 2 - 50;
      // Out is away from the middle of the note.
      expect(x * e[6] + y * e[7]).toBeGreaterThan(0);
      if (e[8] === EDGE.rim) expect(e[2]).toBe(40);
      if (e[8] === EDGE.foot) expect(e[2]).toBe(0);
    }
  });
  it("shades a round wall smoothly and a square one flat", () => {
    const round = shapeOf("diagram", "queue"), flat = shapeOf("diagram", "web");
    expect(kinds(round.edges)[EDGE.corner]).toBe(0);
    let walls = 0;
    for (let i = 0; i < round.positions.length / 3; i++) {
      if (Math.abs(round.normals[4 * i + 2]) > 5) continue;
      walls++;
      const x = round.positions[3 * i] - 80, y = round.positions[3 * i + 1] - 80, size = Math.hypot(x, y);
      expect((round.normals[4 * i] * x + round.normals[4 * i + 1] * y) / size / 127).toBeGreaterThan(0.995);
    }
    expect(walls).toBeGreaterThan(20);
    for (let i = 0; i < flat.normals.length; i += 4) expect([0, 127].map((n) => [flat.normals[i], flat.normals[i + 1], flat.normals[i + 2]].filter((v) => Math.abs(v) === n).length)).toEqual([2, 1]);
  });
  it("finds the floor of a pocket and the soft hem round a hole's foot", () => {
    const plate = shapeOf("turned-rounded-plate", solidOf("turned-rounded-plate", model("turned-rounded-plate").solids[0].id).id), count = kinds(plate.edges);
    expect(count[EDGE.inner]).toBeGreaterThan(3);
    expect(plate.hem.length).toBeGreaterThan(0);
    for (let i = 3; i < plate.hem.length; i += 4) expect([0, 1]).toContain(plate.hem[i]);
  });
});

describe("picking", () => {
  const parts = model("diagram").solids.map((s) => { const { origin, mesh } = meshSolid(s); return { id: s.id, shape: makeShape(s.id, mesh), at: origin, tall: 1 }; });
  const down = (x: number, y: number) => ({ from: [x, -y, 1e6] as V3, way: [0, 0, -1] as V3 });
  it("takes the part nearest the eye, from above and from the side", () => {
    expect(pick(parts, down(200, 300))).toMatchObject({ id: "web", up: true, point: [200, -300, 48] });
    expect(pick(parts, down(500, 520))).toMatchObject({ id: "frame", point: [500, -520, 8] });
    // The corner of the circle's box is not the circle.
    expect(pick(parts, down(1205, 225))).toBeNull();
    expect(pick(parts, { from: [-500, -300, 30], way: [1, 0, 0] })).toMatchObject({ id: "web", up: false, point: [150, -300, 30] });
    expect(pick(parts, { from: [-500, -300, 4], way: [1, 0, 0] })).toMatchObject({ id: "frame" });
  });
  it("has no use for a part that is hidden, and follows a move and a height", () => {
    const but = parts.map((p) => (p.id === "web" ? { ...p, hidden: true } : p));
    expect(pick(but, down(200, 300))?.id).toBe("frame");
    const moved = parts.map((p) => (p.id === "web" ? { ...p, at: [p.at[0] + 300, p.at[1], p.at[2]] as V3, tall: 2 } : p));
    expect(pick(moved, down(500, 300))).toMatchObject({ id: "web", point: [500, -300, 88] });
    expect(pick(moved, down(500, 300), 0.5)?.point[2]).toBeCloseTo(44);
  });
});

describe("lines", () => {
  const straight = { id: "a", path: [{ k: "L" as const, a: [0, 0] as [number, number], b: [82, 0] as [number, number] }], width: 4, z: 8, color: [0, 0, 0], heads: [[[100, 0], [82, 7], [82, -7]]] as [number, number][][] };
  it("runs from the first end to the arrow's point, and the head stands at the point", () => {
    const { vertices, lengths } = makeRibbons([straight]);
    expect(lengths[0]).toBeCloseTo(100);
    const rows = Array.from({ length: vertices.length / RIBBON_SIZE }, (_, i) => vertices.slice(i * RIBBON_SIZE, (i + 1) * RIBBON_SIZE));
    expect(rows[0][2]).toBe(0);
    const head = rows.filter((r) => r[7] === 1);
    // Every point of the head is measured from its tip, at the far end's height.
    for (const r of head) { near([r[0], r[1], r[2]], [100, 0, 1]); expect(r[5]).toBeLessThanOrEqual(0); }
    expect(Math.min(...head.map((r) => r[5]))).toBeCloseTo(-18);
    expect(Math.max(...head.map((r) => r[6]))).toBeCloseTo(7);
  });
  it("finds the middle of a bent line by its length", () => near(alongPath([[0, 0], [30, 0], [30, 90]], 0.5), [30, 30]));
});

describe("words", () => {
  it("lays words at one height in every browser: the canvas tells each line its baseline, which Safari does not hand on", async () => {
    const heights = async (handedOn: string) => {
      vi.resetModules();
      const style = vi.spyOn(window, "getComputedStyle").mockReturnValue({ getPropertyValue: () => handedOn } as any);
      const fresh = await import("../../src/solid/view/notes");
      const found = ["top", "middle", "bottom"].map((textYAlign) => fresh.layWords(fresh.readNote(note("a", 0, 0, 300, 200, { text: "Prompt chaining", fontSize: 32, textYAlign }) as any), null)!.lines[0].y);
      style.mockRestore();
      return found;
    };
    const safari = await heights("auto"), chromium = await heights("central");
    expect(safari).toEqual(chromium);
    expect(safari[0]).toBeGreaterThan(5 + 32 * 0.6);
  });

  it("wraps as the canvas does, inside the note and in its color", () => {
    const words = layWords(readNote(note("a", 0, 0, 90, 80, { text: "Where the work waits", fontSize: 14, fontColor: "#ffffff" }) as any), null)!;
    expect(words.lines.length).toBeGreaterThan(1);
    expect(words.lines.map((l) => l.text).join(" ")).toBe("Where the work waits");
    expect(words.lines[0].color).toBe("#ffffff");
    expect(layWords(readNote(note("a", 0, 0, 90, 80, { text: "  " }) as any), null)).toBeNull();
    // Words with nothing round them are as large in a low box as in a high one, as on the canvas; in a filled note they shrink.
    const size = (height: number, more: object) => { const { box } = layWords(readNote(note("a", 0, 0, 300, height, { text: "15 min", fontSize: 40, fontColor: "#111111", borderWidth: 0, ...more }) as any), null)!; return box.h; };
    expect(size(30, { backgroundColor: "transparent" })).toBeCloseTo(size(200, { backgroundColor: "transparent" }));
    expect(size(30, { backgroundColor: "#ffcc00" })).toBeLessThan(size(200, { backgroundColor: "#ffcc00" }) * 0.8);
  });
});

describe("the sheet of pictures", () => {
  const picture = (key: string, more: Partial<Picture> = {}): Picture => ({ key, mark: "1", w: 100, h: 20, scale: 1, paint: () => {}, ...more });
  it("never puts two in one place, and says when there is no room", () => {
    const shelves = new Shelves(256), placed: Array<{ x: number; y: number; w: number; h: number }> = [];
    for (let i = 0; i < 400; i++) { const w = 10 + ((i * 37) % 60), h = 8 + ((i * 13) % 20), at = shelves.place(w, h); if (at) placed.push({ ...at, w, h }); }
    expect(placed.length).toBeGreaterThan(40);
    expect(placed.length).toBeLessThan(400);
    placed.forEach((a, i) => { expect(a.x + a.w).toBeLessThanOrEqual(256); expect(a.y + a.h).toBeLessThanOrEqual(256); for (const b of placed.slice(i + 1)) expect(a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h).toBe(false); });
  });
  it("draws again only what changed or came much nearer", () => {
    const atlas = new Atlas(512, 256);
    expect(atlas.update([picture("a"), picture("b")])).toBe(true);
    expect(atlas.update([picture("a"), picture("b")])).toBe(false);
    expect(atlas.update([picture("a", { scale: 0.6 }), picture("b")])).toBe(false);
    expect(atlas.update([picture("a", { scale: 2 }), picture("b")])).toBe(true);
    expect(atlas.slots.get("a")!.w).toBe(200);
    expect(atlas.update([picture("a", { scale: 2, mark: "2" }), picture("b")])).toBe(true);
    atlas.update([picture("b")]);
    expect([...atlas.slots.keys()]).toEqual(["b"]);
  });
  it("draws the next picture in its own place after one that cannot be drawn", () => {
    let deep = 0;
    const pen = new Proxy({ save: () => { deep++; }, restore: () => { deep = Math.max(0, deep - 1); } } as any, { get: (all, name) => all[name] ?? (() => {}) }), own = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(pen), at: number[] = [];
    const atlas = new Atlas(512, 256);
    atlas.update([picture("a", { h: 40, paint: (to) => { to.save(); to.clip(); to.save(); throw new Error("a radius below nothing"); } }), picture("b", { paint: () => { at.push(deep); } })]);
    own.mockRestore();
    expect([at, deep]).toEqual([[1], 0]);
  });
  it("is no taller than its rows, since the whole of it goes to the graphics card", () => {
    const atlas = new Atlas(2048, 1024), some = (n: number) => Array.from({ length: n }, (_, i) => picture(`p${i}`));
    atlas.update(some(20));
    // A full sheet, as it always was, is eight times as much.
    expect([atlas.canvas.width, atlas.canvas.height]).toEqual([2048, 256]);
    const [first] = atlas.slots.values(), before = { ...first };
    atlas.update(some(400));
    expect(atlas.canvas.height).toBe(Math.max(256, 2 ** Math.ceil(Math.log2(Math.max(...[...atlas.slots.values()].map(({ y, h }) => y + h))))));
    expect(atlas.canvas.height).toBeGreaterThan(256);
    // What was drawn stays where it is, and its share of the sheet follows.
    expect(atlas.slots.get("p0")).toEqual(before);
    expect(atlas.uv(before)).toEqual([before.x / 2048, before.y / atlas.canvas.height, before.w / 2048, before.h / atlas.canvas.height]);
  });
  it("makes everything smaller rather than leaving something out", () => {
    const atlas = new Atlas(256, 256), all = Array.from({ length: 60 }, (_, i) => picture(`p${i}`, { scale: 1.4 }));
    atlas.update(all);
    expect(atlas.slots.size).toBe(60);
    expect(atlas.slots.get("p0")!.scale).toBeLessThan(1);
  });
});

describe("names that stand up", () => {
  const sign = (id: string, x: number, depth: number, chosen = false): Sign => ({ id, name: id, color: "#000", x, y: 200, depth, chosen });
  const wide = () => 80;
  it("never overlap, the nearest first, and a chosen one is always there", () => {
    const placed = placeSigns([sign("far", 300, 1), sign("near", 330, 9), sign("clear", 600, 0), sign("chosen", 320, 0, true), sign("also", 325, 0, true)], wide, screen);
    expect(placed.map((p) => p.id).sort()).toEqual(["also", "chosen", "clear"]);
    placed.forEach((a, i) => placed.slice(i + 1).forEach((b) => expect(a.left < b.left + 80 && b.left < a.left + 80 && a.top < b.top + 24 && b.top < a.top + 24).toBe(false)));
    expect(placeSigns([sign("far", 300, 1), sign("near", 330, 9)], wide, screen).map((p) => p.id)).toEqual(["near"]);
  });
  it("stand at their own height above a note, less on a phone", () => {
    const top = (height?: number) => placeSigns([sign("one", 300, 1)], wide, screen, height)[0].top;
    expect(top(19) - top()).toBe(5);
    expect(top()).toBe(top(24));
  });
  it("take the first of their places that is free, hang below where told to, and are left out where all are hidden", () => {
    const at = (id: string, depth: number, spots: Array<{ x: number; y: number; under?: boolean }>, chosen = false): Sign => ({ ...sign(id, 300, depth, chosen), spots: () => spots });
    const placed = placeSigns([sign("near", 300, 9), at("moves", 5, [{ x: 310, y: 200 }, { x: 500, y: 200 }]), at("hangs", 4, [{ x: 300, y: 200, under: true }]), at("hidden", 3, [])], wide, screen);
    const by = Object.fromEntries(placed.map((p) => [p.id, p]));
    expect(Object.keys(by).sort()).toEqual(["hangs", "moves", "near"]);
    expect(by.moves.left).toBe(460);
    expect(by.hangs.top).toBeGreaterThan(200);
    expect(by.near.top).toBeLessThan(200 - 24);
    // A chosen note's name is there even so.
    expect(placeSigns([at("hidden", 3, [], true)], wide, screen)).toHaveLength(1);
  });
});

describe("where words lie on a note with holes", () => {
  const size = { w: 400, h: 200 }, words = { x: 0, y: 0, w: 60, h: 12 }, all = () => true;
  const square = (x: number, y: number, half: number): [number, number][] => [[x - half, y - half], [x + half, y - half], [x + half, y + half], [x - half, y + half]];
  const meets = (place: { x: number; y: number; k: number }, [x, y, half]: number[]) => Math.abs(place.x - x) < words.w * place.k + half - 1e-9 && Math.abs(place.y - y) < words.h * place.k + half - 1e-9;
  it("where they were, with no hole under them, even one that touches", () => {
    expect(wordsPlace(words, size, [], [], all)).toEqual({ x: 0, y: 0, k: 1 });
    expect(wordsPlace(words, size, [square(0, 50, 38)], [], all)).toEqual({ x: 0, y: 0, k: 1 });
    expect(wordsPlace(words, size, [square(150, 0, 30)], [], all)).toEqual({ x: 0, y: 0, k: 1 });
  });
  it("beside a hole in the middle, the hole small or large, or wholly inside the words", () => {
    for (const half of [2, 10, 40, 60]) {
      const place = wordsPlace(words, size, [square(0, 0, half)], [], all)!;
      expect(place.k).toBe(1);
      expect(meets(place, [0, 0, half])).toBe(false);
      expect(Math.abs(place.x) + words.w).toBeLessThanOrEqual(200);
      expect(Math.abs(place.y) + words.h).toBeLessThanOrEqual(100);
    }
  });
  it("smaller where only that fits, clear of what stands there, on what is there, else nowhere", () => {
    const tight = wordsPlace(words, size, [square(0, 0, 92)], [], all)!;
    expect(tight.k).toBeLessThan(1);
    expect(meets(tight, [0, 0, 92])).toBe(false);
    const free = wordsPlace(words, size, [square(0, 0, 20)], [], all)!, taken = wordsPlace(words, size, [square(0, 0, 20)], [square(free.x, free.y, 5)], all)!;
    expect(meets(taken, [free.x, free.y, 5])).toBe(false);
    expect(wordsPlace(words, size, [square(0, 0, 20)], [], (x) => x < 0)!.x).toBeLessThan(-59);
    expect(wordsPlace(words, size, [square(0, 0, 300)], [], all)).toBeNull();
  });
});

describe("where a part's name can stand", () => {
  it("over its middle, or at its back when it holds others; always on its own top, and last from its foot", () => {
    const low: V3 = [100, -300, 8], high: V3 = [500, -100, 48];
    const one = namePlaces(low, high, false, [0, -1]), holds = namePlaces(low, high, true, [0, -1]);
    expect(one[0].at).toEqual([300, -200, 48]);
    expect(holds[0].at).toEqual([300, -100, 48]);
    for (const { at, under } of [...one, ...holds]) {
      expect(at[0]).toBeGreaterThanOrEqual(100); expect(at[0]).toBeLessThanOrEqual(500);
      expect(at[1]).toBeGreaterThanOrEqual(-300); expect(at[1]).toBeLessThanOrEqual(-100);
      expect(at[2]).toBe(under ? 8 : 48);
    }
    // The foot of the side that faces the reader: the front, then the right.
    expect(one.at(-1)).toMatchObject({ under: true });
    expect(one.at(-1)!.at[1]).toBeLessThan(-290);
    expect(namePlaces(low, high, false, [1, 0]).at(-1)!.at[0]).toBeGreaterThan(490);
  });
});

describe("room for words on a round top", () => {
  const within = (r: number, [a, b, c, d]: number[]) => Math.hypot(Math.max(-a, c), Math.max(-b, d)) <= r + 1e-9;
  it("is beside what lies there, on the side where the words are first, and never past the rim or over it", () => {
    const icon: [number, number, number, number] = [-20, -13, 20, 27];
    for (const [x, y, side] of [[0, 45, 1], [0, -40, -1]] as const) {
      const sides = lidRooms(82, [icon], x, y);
      expect(sides).toHaveLength(4);
      for (const room of sides[0]) expect(side > 0 ? room[1] : -room[3]).toBe(side > 0 ? 27 : 13);
      for (const room of sides.flat()) {
        expect(within(82, room)).toBe(true);
        expect(room[2] <= icon[0] || room[0] >= icon[2] || room[3] <= icon[1] || room[1] >= icon[3]).toBe(true);
        expect(room[2] > room[0] && room[3] > room[1]).toBe(true);
      }
    }
    expect(lidRooms(82, [[-70, -20, -30, 20]], 30, 0)[0].every(([a]) => a === -30)).toBe(true);
  });
  it("is about the middle when nothing lies there, and none beside what covers it all", () => {
    expect(lidRooms(100, [], 0, 45)).toEqual([[[-80, -50, 80, 50], [-65, -67.5, 65, 67.5]]]);
    expect(lidRooms(50, [[-60, -60, 60, 60]], 0, 0).flat()).toEqual([]);
  });
});
