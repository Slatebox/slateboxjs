// Presenting in 3D, the parts that need no screen: the curve every number moves by and when each sets out, who a cast
// lights, the looks, what a move makes of a step, and that the stage's shaders still fit the view's.
import { describe, expect, it } from "vitest";
import { Cast } from "../../src/solid/view/stage/cast";
import { GLOW, STAGE_FLOOR, stageAnswers, stageSides, stageUnder } from "../../src/solid/view/stage/glsl";
import { LOOK_AT, LOOK_SIZE, LOOKS, lookFor, numbersOf } from "../../src/solid/view/stage/looks";
import { hopsOf, planMove, type Box, type StepFacts } from "../../src/solid/view/stage/moves";
import { LENGTH, place, speed, Tracks, WINDOWS, type Kind } from "../../src/solid/view/stage/windows";
import { FLOOR_F, FLOOR_V, HEM_V, LINE_V, SOLID_V } from "../../src/solid/view/scene";

describe("the curve", () => {
  it("sets out from a place at a speed, lands with none, and its speed is the slope it has", () => {
    for (const [a, b, v] of [[0, 1, 0], [3, -8, 40], [5, 5, -12]]) {
      expect([place(a, b, v, 0), place(a, b, v, 1), place(a, b, v, -1), place(a, b, v, 2)]).toEqual([a, b, a, b]);
      expect(speed(a, b, v, 0)).toBeCloseTo(v); expect(speed(a, b, v, 1)).toBe(0);
      for (let u = 0.05; u < 1; u += 0.05) expect(speed(a, b, v, u)).toBeCloseTo((place(a, b, v, u + 1e-5) - place(a, b, v, u - 1e-5)) / 2e-5, 3);
    }
    // With no speed to begin with it never goes past where it is going.
    for (let u = 0; u <= 1; u += 0.01) expect(place(0, 1, 0, u)).toBeLessThanOrEqual(1);
  });
  it("bends to a new goal from the place and speed it has, and does not wait when it is moving", () => {
    for (let press = 0; press <= 1450; press += 50) {
      const track = new Tracks(1);
      track.go(0, 0, 0, 34, 0.14 * 1450, 0.76 * 1450);
      const at = track.at(0, press), v = track.speedAt(0, press);
      track.bend(0, press, -12, 0.2 * 1250, 0.86 * 1250);
      expect(track.at(0, 0)).toBeCloseTo(at, 9);
      if (track.from[0]) expect(Math.abs(v)).toBeLessThan(1e-4); else expect(track.speedAt(0, 0)).toBeCloseTo(v, 9);
      if (!v) expect(track.from[0]).toBe(250);
      expect(track.at(0, 1250)).toBe(-12);
    }
  });
});

describe("the windows", () => {
  it("has light first, then height, then travel on the way up, and the light last to go", () => {
    const { lift, settle } = WINDOWS;
    expect(lift.shadow[0]).toBeLessThan(lift.height[0]); expect(lift.height[0]).toBeLessThan(lift.angle[0]);
    expect(settle.angle[1]).toBeLessThan(settle.height[1]); expect(settle.height[1]).toBeLessThan(settle.shadow[1]);
    // A shadow is there while the camera has yet to lean.
    expect(place(0, 1, 0, (0.15 - lift.shadow[0]) / (lift.shadow[1] - lift.shadow[0]))).toBeGreaterThan(0.1);
  });
  it("is flat again by .93 of a settle, when the 2D slate comes back, and never moves longer than it says", () => {
    for (const [from, to] of Object.values(WINDOWS.settle)) { expect(to).toBeLessThanOrEqual(0.93); expect(from).toBeLessThan(to); }
    for (const kind of Object.keys(WINDOWS) as Kind[]) { for (const [, to] of Object.values(WINDOWS[kind])) expect(to).toBeLessThanOrEqual(1); expect(1500 + 250 + LENGTH[kind]).toBeLessThanOrEqual(3200); }
  });
});

describe("a cast", () => {
  it("says who is lit, hidden, flat, low and raised; what stands on a raised note goes up with it", () => {
    const cast = new Cast({ lit: ["a", "b"], hidden: ["c"], flat: ["d"], low: ["e"], up: { a: 160, top: 20 }, hops: [["l1"], ["l2"]] });
    expect(cast.role([["a"]])).toEqual({ dim: 0, tall: 1, up: 160, seen: 1 });
    expect(cast.role([["c"]])).toEqual({ dim: 1, tall: 1, up: 0, seen: 0 });
    expect(cast.role([["d"]]).tall).toBe(0);
    expect(cast.role([["e"]]).tall).toBe(0.12);
    expect(cast.role([["x", "b"]]).dim).toBe(0);
    expect(cast.role([["on"], ["a"]]).up).toBe(160);
    expect(cast.role([["top"], ["a"]]).up).toBe(20);
    expect(new Cast().role([["a"]])).toEqual({ dim: 0, tall: 1, up: 0, seen: 1 });
  });
});

describe("the looks", () => {
  it("are five, for light and dark slates, all with the same numbers in the same places", () => {
    expect(Object.keys(LOOKS)).toEqual(["day", "dusk", "night", "paper", "drafting"]);
    for (const { light, dark } of Object.values(LOOKS)) for (const look of [light, dark]) {
      const all = numbersOf(look);
      expect(all.length).toBe(LOOK_SIZE); expect(all.every(Number.isFinite)).toBe(true);
      expect(all[LOOK_AT.share]).toBe(look.share); expect(all.slice(LOOK_AT.fire, LOOK_AT.fire + 3)).toEqual(look.fire); expect(all[LOOK_AT.glow]).toBe(look.glow);
    }
  });
  it("dims nothing by day, picks by the slate when nobody asks, and takes an unknown name for day", () => {
    const some = { singled: true, held: false };
    expect(LOOKS.day.light.dim).toEqual([1, 1, 1]);
    expect(lookFor(undefined, false, some)).toBe(LOOKS.dusk.light); expect(lookFor(undefined, true, some)).toBe(LOOKS.night.dark);
    expect(lookFor(undefined, true, { singled: false, held: false })).toBe(LOOKS.day.dark);
    for (const name of ["neon-noir", "constructor", "__proto__"]) expect(lookFor(name, false, some)).toBe(LOOKS.day.light);
    expect([lookFor("night", false, { singled: true, held: true }).share, lookFor("night", true, some).share]).toEqual([0.74, 0.6]);
  });
});

describe("a move", () => {
  const box = (x: number, y: number, more: Partial<Box> = {}): Box => ({ x, y, x2: x + 100, y2: y + 60, solid: true, holds: false, on: [], layer: "#ground", holed: false, ...more });
  const facts = (boxes: Record<string, Box>, links: Array<[string, string]> = [], more: Partial<StepFacts> = {}): StepFacts => ({ boxes: new Map(Object.entries(boxes)), links: links.map(([from, to]) => ({ id: `${from}>${to}`, from, to })), layers: 1, upright: false, ...more });
  const margins = { top: 0, right: 0, bottom: 0, left: 0 }, three = { a: box(0, 0), b: box(0, 100), c: box(100, 200) };
  it("runs the light from the first lit note along its links, hop by hop, against a link when it has to, and only four times", () => {
    const l = (id: string, from: string, to: string) => ({ id, from, to });
    expect(hopsOf(["a", "b", "c", "d"], [l("1", "a", "b"), l("2", "c", "b"), l("3", "c", "d"), l("4", "a", "x")])).toEqual([["1"], ["<2"], ["3"]]);
    expect(hopsOf(["a", "b", "c", "d"], [l("1", "a", "b"), l("2", "c", "d")])).toEqual([["1"], ["2"]]);
    expect(hopsOf(["a", "b"], [])).toEqual([]);
    expect(hopsOf([..."abcdefg"], [..."abcdef"].map((from, i) => l(from, from, "bcdefg"[i])))).toEqual([["a"], ["b"], ["c"], ["d", "e", "f"]]);
  });
  it("is a rise when the slate cannot show what was asked: no links, one layer, nothing solid", () => {
    for (const move of ["follow", "layers", "stand", "spin", undefined]) expect(planMove({ move, lit: ["a", "b"], margins }, facts(three)).move).toBe("rise");
    expect(planMove({ move: "hold", lit: ["a"], margins }, facts({ a: box(0, 0, { solid: false }) })).move).toBe("rise");
    // Layers are framed whole, but on a phone, where only the lit ones would still be read.
    expect([false, true].map((upright) => planMove({ move: "layers", lit: ["a"], margins }, facts(three, [], { layers: 2, upright })).framed)).toEqual([["a", "b", "c"], undefined]);
    expect(planMove({ move: "layers", lit: ["a"], margins }, facts(three, [], { layers: 2 })).angle).toEqual({ tilt: 43, turn: -10, lens: 0.4, spread: 1 });
  });
  it("turns the other way at each next step, looks straight at a row, and leans less on a phone", () => {
    const turn = (nth: number) => planMove({ nth, lit: ["a", "b", "c"], margins }, facts(three)).angle.turn;
    expect([0, 1, 2].map(turn)).toEqual([13, -13, 13]);
    expect(planMove({ nth: 1, move: "layers", lit: ["a"], margins }, facts(three, [], { layers: 3 })).angle.turn).toBe(-10);
    expect(planMove({ lit: ["a", "b"], margins }, facts({ a: box(0, 0), b: box(300, 0) })).angle).toMatchObject({ turn: 0, tilt: 36 });
    const phone = planMove({ move: "follow", lit: ["a", "b", "c"], margins }, facts(three, [["a", "b"]], { upright: true })).angle;
    expect([phone.turn, phone.tilt, phone.lens]).toEqual([13 * 0.45, 28, 0.5]);
    expect(planMove({ lit: ["a"], turn: 5, look: "paper", margins }, facts(three))).toMatchObject({ angle: { turn: 5 }, look: "paper" });
  });
  it("leaves the rest low when most of what is framed is lit, and never lifts a lit note off another", () => {
    const boxes = { frame: box(0, 0, { holds: true }), a: box(0, 0, { on: ["frame"] }), b: box(0, 100, { on: ["frame"] }), c: box(0, 200, { on: ["frame"] }), no: box(0, 300) };
    expect(planMove({ lit: ["a", "b", "c"], framed: ["frame", "a", "b", "c", "no"], margins }, facts(boxes)).cast).toEqual({ lit: ["a", "b", "c"], low: ["no"], up: { a: 16, b: 16, c: 16 } });
    expect(planMove({ lit: ["a"], framed: ["b", "c", "no"], margins }, facts(boxes)).cast.low).toBeUndefined();
    expect(planMove({ lit: ["frame", "a"], margins }, facts(boxes)).cast.up).toEqual({ frame: 16 });
  });
  it("holds up the part with a hole, and what is linked to it nearly as high", () => {
    const plan = planMove({ move: "hold", lit: ["card", "part"], hidden: ["size"], margins }, facts({ part: { ...box(0, 0, { holed: true }), x2: 684 }, card: box(0, 300), size: box(0, 0) }, [["card", "part"]]));
    expect(plan.cast.up!.part).toBeCloseTo(157.3, 1); expect(plan.cast.up!.card / plan.cast.up!.part).toBeCloseTo(0.94);
    expect(plan).toMatchObject({ look: "night", cast: { hidden: ["size"], hops: [["card>part"]] } });
  });
});

describe("the stage's shaders", () => {
  it("fit the view's, whose text they change", () => {
    expect(GLOW.vertex(LINE_V)).toContain("uWide"); expect(STAGE_FLOOR.vertex(FLOOR_V)).toContain("vOn = p.xyz"); expect(STAGE_FLOOR.fragment(FLOOR_F)).toContain("uGround");
    expect(stageUnder(`uniform float uMark;${HEM_V}`)).toMatch(/^\s*uniform float uMark;[^]*way\.z > -\.5/); expect(stageSides(SOLID_V)).toContain("line.a * step(way.z");
    expect(() => GLOW.vertex("void main() {}")).toThrow(/does not fit/);
    for (const name of ["placeAt", "inkAt", "fillAt", "hemAt", "endsOf", "litAt", "edgeAt", "LIT_V", "LINE_LIT"]) expect(stageAnswers(1024).vertex).toMatch(new RegExp(`(\\bvec[34]|void|#define) ${name}\\(`));
  });
});
