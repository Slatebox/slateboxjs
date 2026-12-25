// What a person sees in 3D never changes by itself (src/solid/view/drop.ts): a note that is let go changes its own place,
// and nothing it goes over, under or away from gets another height. Asked of the engine's own rules (resolveSolids), with
// what the view writes put into the slate as it is stored.
import { describe, expect, it } from "vitest";
import { note, slate as slateOf } from "../fixtures/solid/build.mjs";
import { DRAWN } from "../fixtures/solid/drawings";
import { line } from "../harness/solid-view/slates";
import { dice } from "../harness/solid-view/playbook.mjs";
import { createStubEngine } from "../harness/solid-view/stubEngine";
import { flattenLoop } from "../../src/solid/geom";
import { resolveSolids } from "../../src/solid/resolve";
import { Mirror } from "../../src/solid/view/content";
import { kept, settled, type Aim, type Kept } from "../../src/solid/view/drop";
import { readNote } from "../../src/solid/view/notes";
import { applyPlanToJSON } from "../../src/operations";
import type { StoredSlate } from "../../src/solid/types";

const WORDS = { text: "Words" }, BARE = { text: "" };
const plain = (...notes: any[]) => slateOf(notes, null) as StoredSlate;
/** Lets notes go so far away (y down, as stored). → what is written beside their place, and the slate with it */
async function drop(slate: StoredSlate, ids: string[], x: number, y: number, to?: Map<string, number>, aim?: Aim) {
  const build = await createStubEngine(resolveSolids).build({ slate }), notes = new Map(slate.nodes.map((node) => [String(node.options.id), readNote(node)])), linked = new Set(slate.nodes.flatMap((node) => (node.relationships?.associations ?? []).flatMap((a: any) => [String(a.parentId), String(a.childId)])));
  const written = kept({ parts: new Mirror().take(build).values(), flats: build.flats, noteOf: (id) => notes.get(id), cuts: build.cuts.map(({ noteId, regions }) => [noteId, regions.map(({ outer }) => flattenLoop(outer, 0.25))]), linked, even: build.space.thickness !== null }, ids, x, -y, to, aim), after = structuredClone(slate);
  for (const { options } of after.nodes) {
    const own: Kept = { ...written.get(String(options.id)), ...(to?.has(options.id) && { base: to.get(options.id) }) };
    if (ids.includes(options.id)) { options.xPos += x; options.yPos += y; }
    if (own.base === null) delete options.solidBase; else if (own.base !== undefined) options.solidBase = own.base;
    if (own.thickness !== undefined) options.solidThickness = own.thickness;
    if (own.form !== undefined) options.solidForm = own.form;
  }
  return { written: Object.fromEntries(written), after };
}
/** By note: how high it stands and how thick it is. */
const heights = (slate: StoredSlate) => { const { solids, flats } = resolveSolids(slate); return Object.fromEntries([...solids.flatMap(({ noteIds, base, thickness }) => noteIds.map((id) => [id, [base, thickness]])), ...flats.map(({ noteId, z }) => [noteId, [z, 0]])]); };

describe("a raised note that is let go over others", () => {
  it("leaves a small one on the floor where it is, with one number", async () => {
    const { written, after } = await drop(plain(note("small", 0, 0, 100, 100, BARE), note("high", 400, 0, 400, 300, { ...BARE, solidBase: 159 })), ["high"], -550, -100);
    expect(written).toEqual({ small: { base: 0 } });
    expect(heights(after)).toEqual({ small: [0, 40], high: [159, 40] });
  });
  it("leaves those on a frame there, and words that lie on the floor", async () => {
    const slate = plain(note("frame", 0, 0, 500, 400, WORDS), note("web", 50, 50, 80, 60, WORDS), note("words", 250, 50, 90, 30, { ...WORDS, backgroundColor: "transparent" }), note("high", 900, 0, 440, 300, { ...BARE, solidBase: 200 })), { after, written } = await drop(slate, ["high"], -880, 10);
    expect(heights(slate)).toMatchObject({ frame: [0, 8], web: [8, 40], words: [8, 0] });
    expect(written).toEqual({ web: { base: 8 }, words: { base: 8 }, high: { thickness: 40 } });
    expect(heights(after)).toEqual({ ...heights(slate), high: [200, 40] });
  });
  it("says nothing of what it does not go all the way round, nor of what has a height of its own", async () => {
    const slate = plain(note("half", 0, 0, 100, 100, BARE), note("own", 0, 200, 60, 60, { ...BARE, solidBase: 30 }), note("high", 400, 0, 400, 300, { ...BARE, solidBase: 159 }));
    expect((await drop(slate, ["high"], -350, 0)).written).toEqual({});
  });
  it("lets it be: what stands on it already goes on standing on it", async () => {
    const slate = plain(note("high", 0, 0, 400, 300, { ...BARE, solidBase: 159 }), note("on", 50, 50, 60, 60, BARE));
    expect((await drop(slate, ["high"], 20, 0)).written).toEqual({});
    expect((await drop(slate, ["high", "on"], 900, 0)).written).toEqual({});
  });
});

describe("a note let go under a raised one", () => {
  it("stays where it is, and is not lost in what it is let go on afterwards", async () => {
    const first = await drop(plain(note("high", 0, 0, 420, 300, { ...BARE, solidBase: 300 }), note("card", 0, 600, 400, 300, { ...BARE, solidThickness: 90 }), note("db", 900, 50, 100, 100, BARE)), ["db"], -800, 0);
    expect(first.written).toEqual({ db: { base: 0 } });
    expect(heights(first.after).db).toEqual([0, 40]);
    const second = await drop(first.after, ["db"], 0, 600);
    expect(second.written).toEqual({ db: { base: null } });
    expect(heights(second.after).db).toEqual([90, 40]);
  });
  it("goes on top of one that stands on another as high as it is: there is no room under that", async () => {
    const slate = plain(note("card", 0, 0, 600, 400, BARE), note("inner", 50, 50, 300, 200, BARE), note("dot", 900, 60, 50, 50, BARE)), { written, after } = await drop(slate, ["dot"], -800, 0);
    expect(written).toEqual({});
    expect(heights(after).dot).toEqual([80, 40]);
  });
  it("keeps a height that a person gave it, wherever it is let go", async () => {
    const slate = plain(note("card", 0, 600, 400, 300, { ...BARE, solidThickness: 90 }), note("up", 900, 50, 100, 100, { ...BARE, solidBase: 70 }));
    expect((await drop(slate, ["up"], -800, 600)).written).toEqual({});
  });
  it("lies on a frame on the floor, words too", async () => {
    const slate = plain(note("frame", 0, 0, 500, 400, { ...WORDS, solidThickness: 8 }), note("words", 900, 50, 90, 30, { ...WORDS, backgroundColor: "transparent" })), { written, after } = await drop(slate, ["words"], -800, 0);
    expect(written).toEqual({});
    expect(heights(after).words).toEqual([8, 0]);
  });
});

describe("a thickness that nobody gave", () => {
  it("stays as it was seen when the last note with words is pulled out, and when the first is let go on it", async () => {
    const frame = plain(note("frame", 0, 0, 500, 400, BARE), note("web", 50, 50, 80, 60, WORDS)), out = await drop(frame, ["web"], 900, 0);
    expect(out.written).toEqual({ frame: { thickness: 8 } });
    expect(heights(out.after)).toEqual({ frame: [0, 8], web: [0, 40] });
    const cylinder = plain(note("db", 0, 0, 200, 200, BARE), note("web", 900, 50, 80, 60, WORDS)), on = await drop(cylinder, ["web"], -850, 0);
    expect(on.written).toEqual({ db: { thickness: 40 } });
    expect(heights(on.after)).toEqual({ db: [0, 40], web: [40, 40] });
  });
  it("is written only where it would change: not while others with words stay, nor for one without", async () => {
    const two = plain(note("frame", 0, 0, 500, 400, BARE), note("a", 50, 50, 80, 60, WORDS), note("b", 200, 50, 80, 60, WORDS), note("dot", 300, 200, 20, 20, BARE));
    expect((await drop(two, ["a"], 900, 0)).written).toEqual({});
    expect((await drop(two, ["dot"], 900, 0)).written).toEqual({});
    expect((await drop(two, ["frame", "a", "b", "dot"], 900, 0)).written).toEqual({});
    const even = slateOf([note("frame", 0, 0, 500, 400, BARE), note("web", 50, 50, 80, 60, WORDS)]) as StoredSlate;
    expect((await drop(even, ["web"], 900, 0)).written).toEqual({});
  });
  it("counts a line as words, and every level", async () => {
    const slate = plain(note("frame", 0, 0, 500, 400, BARE), note("inner", 20, 20, 200, 200, BARE), note("dot", 900, 50, 40, 40, { ...BARE, lines: [line("dot", "far")] }), note("far", 1200, 50, 40, 40, BARE)), { written, after } = await drop(slate, ["dot"], -850, 0);
    expect(written).toEqual({ frame: { thickness: 40 }, inner: { thickness: 40 } });
    expect(heights(after)).toMatchObject({ frame: [0, 40], inner: [40, 40], dot: [80, 40] });
  });
});

describe("whatever is let go wherever", () => {
  it("nothing gets another height by itself", async () => {
    const wrong: string[] = [];
    let numbers = 0;
    for (let seed = 1; seed <= 400; seed++) {
      const { between, whole, chance, one } = dice(seed * 31 + 5), count = whole(2, 9), notes = Array.from({ length: count }, (_, i) => {
        const w = whole(30, chance(0.3) ? 500 : 200), shape = one(["rectangle", "roundedrectangle", "ellipse", "circle", "diamond"]);
        return note(`n${i}`, whole(0, 700), whole(0, 500), w, shape === "circle" ? w : Math.max(24, Math.round(w * between(0.5, 1.1))), { shape, text: chance(0.5) ? "Words" : "", ...(chance(0.25) && { solidBase: whole(0, 300) }), ...(chance(0.2) && { solidThickness: whole(5, 200) }), ...(chance(0.15) && { turn: whole(-60, 60) }), ...(chance(0.1) && { backgroundColor: "transparent", text: "Words" }) });
      });
      let slate = plain(...notes);
      for (let step = 0; step < 4; step++) {
        const hand = one(slate.nodes).options, to = one(slate.nodes).options, many = [hand.id, ...(chance(0.2) ? [one(slate.nodes).options.id] : [])], ids = [...new Set<string>(many)], before = heights(slate);
        // Over the middle of another, beside it, or right on its edge.
        const x = chance(0.2) ? to.xPos - hand.xPos : to.xPos + to.width / 2 - hand.xPos - hand.width / 2 + whole(-80, 80), y = to.yPos + to.height / 2 - hand.yPos - hand.height / 2 + whole(-60, 60);
        const { after, written } = await drop(slate, ids, x, y), is = heights(after), was = new Map(resolveSolids(slate).solids.map((s) => [s.id, s])), now = new Map(resolveSolids(after).solids.map((s) => [s.id, s])), flat = new Map(resolveSolids(after).flats.map((f) => [f.noteId, f])), flatWas = new Map(resolveSolids(slate).flats.map((f) => [f.noteId, f]));
        numbers += Object.keys(written).length;
        for (const id of Object.keys(before)) {
          const [base, thick] = before[id], held = ids.includes(id), on = (now.get(id) ?? flat.get(id))?.restsOn, stood = (was.get(id) ?? flatWas.get(id))?.restsOn, say = `seed ${seed}, step ${step}, ${ids} by ${x}, ${y}: ${id}`;
          if (is[id][1] !== thick) wrong.push(`${say} was ${thick} thick and is ${is[id][1]}`);
          if (Math.abs(is[id][0] - base) < 0.01) continue;
          // It may stand on what it was let go on, or what was let go at its own level; and it comes down when that is pulled away.
          const level = on !== undefined && !held && ids.includes(on) && is[on][0] <= base + 0.01, down = stood !== undefined && ids.includes(stood) !== held && is[id][0] < base;
          // (what it stands on went up or down with it on it)
          if (on !== undefined && on === stood) continue;
          if (held ? on !== undefined && now.get(on)!.restsOn === undefined && is[on][0] > base + thick : !level && !down && !(stood !== undefined && ids.includes(stood))) wrong.push(`${say} stood at ${base} and is at ${is[id][0]}, on ${on}`);
        }
        slate = after;
      }
    }
    expect(numbers).toBeGreaterThan(100);
    expect(wrong).toEqual([]);
  });
});

it("is taken by the plans as it is written: the notes' places and the others' numbers in one", async () => {
  const slate = plain(note("small", 0, 0, 100, 100, BARE), note("high", 400, 0, 400, 300, { ...BARE, solidBase: 159 }));
  const result = applyPlanToJSON(slate, { message: "Move the note", operations: [{ kind: "update_nodes", target: { ids: ["high"] }, changes: { x: -150, y: -100 } }, { kind: "update_nodes", target: { ids: ["small"] }, changes: { solid: { base: 0, thickness: 40 } } }] } as any) as any;
  expect(result.slate.nodes[0].options).toMatchObject({ solidBase: 0, solidThickness: 40 });
});

describe("a cylinder that stands by itself", () => {
  const cylinder = (id: string, x: number, more = {}) => note(id, x, 0, 200, 260, { ...BARE, shape: DRAWN.cylinder, ...more }), high = resolveSolids(plain(cylinder("db", 0))).solids[0].thickness;
  const body = (slate: StoredSlate) => { const { body: is, thickness } = resolveSolids(slate).solids.find(({ id }) => id === "db")!; return [is?.kind, thickness]; };
  it("still stands, and as high, when a note with words is let go on it, or a hole", async () => {
    for (const other of [note("in", 500, 100, 60, 40, WORDS), note("in", 500, 100, 60, 40, { ...BARE, solidKind: "cut" })]) {
      const { written, after } = await drop(plain(cylinder("db", 0, { solidForm: "metal" }), other), ["in"], -430, 0);
      expect(written.db).toMatchObject({ form: "cylinder metal" });
      expect(body(after)).toEqual(["cylinder", high]);
    }
  });
  it("still stands when it is let go under a hole", async () => {
    expect(body((await drop(plain(cylinder("db", 0), note("in", 570, 100, 60, 40, { ...BARE, solidKind: "cut" })), ["db"], 500, 0)).after)).toEqual(["cylinder", high]);
  });
  it("lies as flat as it was seen when a hole past its foot and it part, and stays so", async () => {
    const holed = plain(cylinder("db", 0), note("in", 85, 8, 30, 16, { ...BARE, solidKind: "cut" }));
    expect(body(holed)).toEqual([undefined, 40]);
    for (const [ids, x] of [[["in"], 500], [["db"], 500]] as const) {
      const { written, after } = await drop(holed, [...ids], x, 0);
      expect(written).toEqual({ db: { form: "slab" } });
      expect(body(after)).toEqual([undefined, 40]);
    }
    // Let go where its foot could hold the hole, it does not get up either.
    expect(body((await drop(holed, ["in"], 0, 100)).after)).toEqual([undefined, 40]);
    // Together, or while the hole stays over it, nothing is written.
    expect((await drop(holed, ["in", "db"], 500, 0)).written).toEqual({});
    expect((await drop(plain(cylinder("db", 0), note("in", 85, 8, 30, 16, { ...BARE, solidKind: "cut" }), note("b", 500, 0, 100, 100, WORDS)), ["b"], 40, 0)).written).toEqual({});
  });
  it("is as it was seen, with a thickness of its own or the slate's too, wherever a card or a hole on it goes", async () => {
    const card = note("in", 70, 100, 60, 40, WORDS), cut = note("in", 70, 100, 60, 40, { ...BARE, solidKind: "cut" });
    for (const other of [card, cut]) for (const set of [{}, { solidThickness: 60 }]) for (const [dx, dy] of [[0, -98], [0, -20], [500, 0], [-500, 0]]) {
      const slate = plain(cylinder("db", 0, set), other), was = body(slate);
      expect(was).toEqual(["cylinder", (set as any).solidThickness ?? high]);
      expect(body((await drop(slate, ["in"], dx, dy)).after)).toEqual(was);
      // The same the other way: from past its foot onto it, and off it.
      const low = plain(cylinder("db", 0, set), { ...other, options: { ...other.options, yPos: 4 } }), lay = body(low);
      expect(lay[0]).toBeUndefined();
      expect(body((await drop(low, ["in"], dx, -dy)).after)).toEqual(lay);
    }
    const even = { ...plain(cylinder("db", 0), note("in", 570, 4, 60, 40, WORDS)), options: { id: "s", space3d: { v: 1, thickness: 25 } } } as any;
    expect(body((await drop(even, ["in"], -500, 0)).after)).toEqual(["cylinder", 25]);
  });
  it("is written nothing when it is moved beside others, and a chosen one never", async () => {
    expect((await drop(plain(cylinder("db", 0), note("b", 500, 0, 100, 100, WORDS)), ["db"], 100, 30)).written).toEqual({});
    expect((await drop(plain(cylinder("db", 0, { solidForm: "cylinder" }), note("in", 500, 100, 60, 40, WORDS)), ["in"], -430, 0)).written.db).toBeUndefined();
  });
  it("goes by its outline, not by its foot: what is let go on its corner is on it as in 2D", async () => {
    const { after } = await drop(plain(cylinder("db", 0), note("in", 500, 60, 24, 24, BARE)), ["in"], -494, 0);
    expect(heights(after).in[0]).toBeCloseTo(high, 6);
  });
});

describe("a note let go over the top of a body", () => {
  const db = (more = {}) => note("db", 0, 0, 200, 260, { ...BARE, shape: DRAWN.cylinder, ...more }), high = resolveSolids(plain(db())).solids[0].thickness;
  it("lies on it, whatever its size, and never in it or behind it", async () => {
    for (const [w, h] of [[40, 30], [120, 60], [190, 170], [260, 60]]) for (const [dx, dy] of [[0, 0], [40, 30], [-60, 50], [90, -20]]) {
      const { after } = await drop(plain(db(), note("in", 600, 130 - h / 2, w, h, BARE)), ["in"], -500 - w / 2 + dx, dy, undefined, { id: "in", on: "db" });
      expect(heights(after).in[0], `${w}x${h} at ${dx}, ${dy}`).toBeCloseTo(high, 6);
      expect(heights(after).db).toEqual([0, high]);
    }
  });
  it("lies on it by its middle when nobody points at it: an arrow key, a chat or the other hand's drag", async () => {
    expect(heights((await drop(plain(db(), note("in", 600, 100, 260, 60, BARE)), ["in"], -630, 0)).after).in[0]).toBeCloseTo(high, 6);
  });
  it("comes down again when it is taken off, and keeps a height that a person gave it", async () => {
    const { after } = await drop(plain(db(), note("in", 600, 100, 260, 60, BARE)), ["in"], -630, 0);
    expect(heights((await drop(after, ["in"], 700, 0)).after).in).toEqual([0, 40]);
    expect(heights((await drop(plain(db(), note("in", 600, 100, 60, 60, { ...BARE, solidBase: 300 })), ["in"], -530, 0)).after).in[0]).toBe(300);
  });
  it("a frame stays on the floor, round it or partly under it; a larger note with nothing on it lies on it", async () => {
    const { after } = await drop(plain(db(), note("frame", 600, -50, 500, 400, BARE)), ["frame"], -750, 0);
    expect(heights(after).frame[0]).toBe(0);
    expect(heights(after).db[0]).toBe(heights(after).frame[1]);
    const low = note("frame", 600, 30, 500, 200, BARE), on = note("on", 620, 50, 60, 60, BARE);
    expect(heights((await drop(plain(db(), low, on), ["frame", "on"], -750, 0)).after).frame[0]).toBe(0);
    expect(heights((await drop(plain(db(), low), ["frame"], -750, 0)).after).frame[0]).toBeCloseTo(high, 6);
  });
  it("lies on it with its middle over it, and on the floor beside it", async () => {
    const crate = db({ solidForm: "box" }), [box] = resolveSolids(plain(crate)).solids;
    for (const [x, on] of [[-20, true], [-40, false], [160, true], [180, false]] as const) {
      const { after } = await drop(plain(crate, note("in", 600, 100, 60, 60, BARE)), ["in"], x - 600, 0);
      expect(heights(after).in[0], `at ${x}`).toBeCloseTo(on ? box.thickness : 0, 6);
    }
  });
  it("goes under a raised one with room below it, and onto it when a hand points at it", async () => {
    const slate = plain(db({ solidBase: 300 }), note("wide", 600, 100, 260, 60, BARE));
    expect(heights((await drop(slate, ["wide"], -630, 0)).after).wide[0]).toBe(0);
    expect(heights((await drop(slate, ["wide"], -630, 0, undefined, { id: "wide", on: "db" })).after).wide[0]).toBeCloseTo(300 + high, 6);
  });
  it("brings all of it onto the top when there is room, and else the place it is held by", () => {
    const lid = { id: "db", base: 0, outline: [], foot: flattenLoop([{ k: "A", a: [100, 0], b: [-100, 0], c: [0, 0], r: 100, ccw: true }, { k: "A", a: [-100, 0], b: [100, 0], c: [0, 0], r: 100, ccw: true }] as any, 0.25), top: 90, area: 40000 };
    const box = (w: number, h: number) => [[[0, 0], [w, 0], [w, h], [0, h]]] as any, [x, y] = settled(lid, box(60, 40), [60, 40], [10, 10]);
    for (const [px, py] of box(60, 40)[0]) expect(Math.hypot(px + x, py + y)).toBeLessThan(100);
    expect(settled(lid, box(60, 40), [-30, -20], [10, 10])).toEqual([-30, -20]);
    const [a, b] = settled(lid, box(300, 40), [-110, 80], [10, 10]);
    expect(Math.hypot(a + 10, b + 10)).toBeLessThan(100.5);
  });
});
