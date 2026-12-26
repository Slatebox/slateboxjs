// Presenting in 3D, the parts that need no screen: the curve every number moves by and when each sets out, who a cast
// lights, the looks, and that the stage's shaders still fit the view's.
import { describe, expect, it } from "vitest";
import { Cast } from "../../src/solid/view/stage/cast";
import { GLOW, STAGE_FLOOR, stageAnswers, stageUnder } from "../../src/solid/view/stage/glsl";
import { LOOK_AT, LOOK_SIZE, LOOKS, lookFor, numbersOf } from "../../src/solid/view/stage/looks";
import { back, backSpeed, LENGTH, pace, place, rate, speed, Tracks, WINDOWS, type Kind } from "../../src/solid/view/stage/windows";
import { paced } from "../../src/solid/view/solid-timed";
import { LINES, SKIN, STICKS } from "../../src/solid/view/bodies/glsl";
import { BORDER_V, EDGE_V, FLOOR_F, FLOOR_V, HEM_V, LINE_V, SOLID_F, SOLID_V, STICKER_F, STICKER_V } from "../../src/solid/view/scene";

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

describe("how a move feels", () => {
  it("starts at the start and ends at the end, and never goes back in time", () => {
    for (const feel of [undefined, "smooth", "soft", "swoop"] as const) {
      expect(pace(feel, 0)).toBe(0); expect(pace(feel, 1)).toBe(1);
      for (let u = 0; u < 1; u += 0.01) { expect(pace(feel, u + 0.01)).toBeGreaterThan(pace(feel, u)); expect((pace(feel, u + 1e-6) - pace(feel, u)) / 1e-6).toBeCloseTo(rate(feel, u), 3); }
    }
    expect(pace("soft", 0.3)).toBeGreaterThan(0.45);
  });
  it("goes back in the middle of a swoop only, with no jump at either end", () => {
    for (const u of [-1, 0, 1, 2]) { expect(back(u)).toBe(0); expect(backSpeed(u)).toBe(0); }
    expect(back(0.5)).toBe(1);
    for (let u = 0.01; u < 1; u += 0.01) expect((back(u + 1e-6) - back(u - 1e-6)) / 2e-6).toBeCloseTo(backSpeed(u), 3);
    expect(Math.abs(backSpeed(0.001))).toBeLessThan(0.05);
  });
  it("hands on the speed that is seen, whichever clock it was on", () => {
    const track = new Tracks(1); track.go(0, 0, 0, 100, 0, 1000);
    const t = pace("soft", 0.3) * 1000, slow = track.speedAt(0, t);
    track.pace = rate("soft", 0.3) / rate("smooth", 0);
    expect(track.speedAt(0, t)).toBeCloseTo(slow * rate("soft", 0.3), 9);
  });
});

describe("a cast", () => {
  it("listens to nothing that would change a height when heights are numbers", () => {
    const cast = new Cast({ lit: ["a"], hidden: ["c"], flat: ["d"], low: ["b"], up: { a: 160 }, exact: true });
    expect(cast.role([["a"]])).toEqual({ dim: 0, tall: 1, up: 0, seen: 1 });
    expect(cast.role([["b"], ["a"]])).toEqual({ dim: 1, tall: 1, up: 0, seen: 1 });
    // Style art stays on the ground, and what is hidden is not drawn.
    expect([cast.role([["d"]]).tall, cast.role([["c"]]).seen]).toEqual([0, 0]);
  });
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

describe("the stage's shaders", () => {
  it("fit the view's, whose text they change", () => {
    expect(GLOW.vertex(LINE_V)).toContain("uWide"); expect(STAGE_FLOOR.vertex(FLOOR_V)).toContain("vOn = p.xyz"); expect(STAGE_FLOOR.fragment(FLOOR_F)).toContain("uGround");
    expect(stageUnder(`uniform float uMark;${HEM_V}`)).toMatch(/^\s*uniform float uMark;[^]*way\.z > -\.5/);
    expect(SKIN.vertex(SOLID_V)).toContain("attribute vec2 pic, rim;"); expect(SKIN.fragment(SOLID_F)).toContain("vec3 studio("); expect(STICKS.vertex(STICKER_V)).toContain("kind == 3."); expect(STICKS.fragment(STICKER_F)).toContain("LIT_WORDS(c)"); expect(LINES.edges(EDGE_V)).toContain("noteAt(item, 9)"); expect(LINES.border(BORDER_V)).toContain("1. - uLight : 1.");
    expect(() => GLOW.vertex("void main() {}")).toThrow(/does not fit/);
    for (const name of ["placeAt", "inkAt", "fillAt", "hemAt", "endsOf", "litAt", "edgeAt", "LIT_V", "LINE_LIT"]) expect(stageAnswers(1024).vertex).toMatch(new RegExp(`(\\bvec[34]|void|#define) ${name}\\(`));
  });
});

describe("a page's own clock", () => {
  it("knows a soft move's time as the stage has it", () => {
    for (const at of [0, 100, 450, 999, 1000]) expect(paced(1000, true, at)).toBeCloseTo(1000 * pace("soft", at / 1000), 9);
    expect(paced(1000, false, 450)).toBe(450);
    expect(paced(1000, true, 1800)).toBe(1800);
  });
});
