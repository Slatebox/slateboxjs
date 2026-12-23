import { describe, expect, it } from "vitest";
import { meets, painted, pile, type Thing } from "../../src/solid/view/stage/pile";
import { formOf, type Facts } from "../../src/solid/view/bodies/forms";
import type { P } from "../../src/solid/types";

const LEAST = 2e-3;
const facts = (rings: P[][], more: Partial<Facts> = {}): Facts => ({ rings, tall: 12, w: 100, h: 100, name: "", path: null, words: null, linked: false, holding: false, free: false, image: false, border: 0, picture: "none", asked: {}, glows: false, level: 0, ...more });
const circle = (r: number): P[] => Array.from({ length: 48 }, (_, i): P => [r * Math.cos((i / 48) * 2 * Math.PI), r * Math.sin((i / 48) * 2 * Math.PI)]);
const box = (w: number, h: number): P[] => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
const thing = (body: Thing["body"], more: Partial<Thing> = {}): Thing => ({ body, cos: 1, sin: 0, x: 0, y: 0, foot: 0, tall: 12, on: -1, placed: false, stands: false, exact: false, ...more });
const ball = formOf(facts([circle(50)], { asked: { body: "ball" } }))!, slab = formOf(facts([box(100, 100)], { name: "rectangle" }))!;
const paper = (w: number, h: number): Thing["body"] => ({ positions: [], indices: [], min: [-w / 2, -h / 2, 0], max: [w / 2, h / 2, 0] });
const run = (things: Thing[]) => { const turns = pile(things, LEAST); for (;;) { const next = turns.next(); if (next.done) return next.value; } };

describe("How things lie on one another in a presentation", () => {
  it("words on a ball are on top of the ball, not in it: the exact part under them is 12 high and the ball 50", () => {
    const { sits } = run([thing(ball), thing(paper(40, 12), { on: 0, tall: 0 })]);
    expect(ball.kind).toBe("ball");
    expect(sits[1]).toBeGreaterThan(49);
  });
  it("a thing at the side of a hill sits at that height, not at the top's", () => {
    const { sits } = run([thing(ball), thing(paper(8, 8), { on: 0, tall: 0, x: 42 })]);
    expect(sits[1]).toBeGreaterThan(15);
    expect(sits[1]).toBeLessThan(36);
  });
  it("what lies over a part of something else is over it there, and beside it nothing is lifted", () => {
    const at = (x: number, more: Partial<Thing> = {}) => run([thing(slab), thing(paper(60, 20), { x, tall: 0, ...more })]).over[1];
    expect(at(60)).toBeCloseTo(12.3, 1);
    expect(at(90)).toBe(0);
    // Its box reaches over the ball's, but not the thing itself.
    expect(run([thing(ball), thing(paper(20, 20), { x: 48, y: 48, tall: 0 })]).over[1]).toBe(0);
    // Turned by a quarter it does not reach.
    expect(at(70, { cos: 0, sin: 1 })).toBe(0);
  });
  it("somebody's own height is kept: under what is higher, and over what it was put over", () => {
    const placed = (foot: number) => run([thing(ball, { tall: 30 }), thing(paper(30, 30), { placed: true, foot, tall: 0 })]).over[1];
    expect(placed(10)).toBe(0);
    expect(placed(31)).toBeCloseTo(50.3 - 31, 0);
    expect(run([thing(ball), thing(paper(30, 30), { exact: true, tall: 0 })]).over[1]).toBe(0);
  });
  it("lying flat, all of each is over whatever was painted before it there, also over the one it stands on", () => {
    const things = [thing(ball), thing(ball, { on: 0 }), thing(slab, { x: 40 }), thing(paper(9, 9), { on: 1 })], { flat } = run(things);
    const top = (n: number) => flat[n] + things[n].body.max[2] * LEAST;
    expect(flat[1]).toBeCloseTo(top(0), 6);
    expect(flat[2]).toBeGreaterThan(top(1) + 0.01);
    expect(flat[3]).toBeGreaterThan(top(2) + 0.01);
  });
  it("lying flat, a thing is not over what it lies nowhere near: many high ones side by side add up to nothing", () => {
    const tall = { ...ball, max: [50, 50, 1000] as [number, number, number] }, row = (more: Partial<Thing>) => run(Array.from({ length: 30 }, (_, i) => thing(tall, { x: 200 * i, ...more }))).flat;
    expect(row({})).toEqual(Array(30).fill(0));
    // A height that is a number is the same number on every frame of the way up.
    expect(row({ exact: true, foot: 4000 })).toEqual(Array(30).fill(4000 * LEAST));
  });
  it("one that stands on something painted after it has its place, and the other is over it", () => {
    const { flat, lines } = run([thing(slab, { on: 1 }), thing(slab)]);
    expect(flat[0]).toBe(0);
    expect(flat[1]).toBeGreaterThan(12 * LEAST);
    expect(lines).toBeGreaterThan(flat[1] + 12 * LEAST);
  });
  it("lying flat, what sits low at the side of a hill is over all of the hill: a star on a drawing is not under its picture", () => {
    const { flat, sits } = run([thing(ball), thing(paper(8, 8), { on: 0, tall: 0, x: 42 })]);
    expect(sits[1]).toBeLessThan(36);
    expect(flat[1]).toBeGreaterThanOrEqual(ball.max[2] * LEAST);
  });
  it("the lines lie flat over what is painted before them and under the rest, wherever that is", () => {
    const things = [thing(slab), thing(paper(60, 20), { on: 0 }), thing(slab, { on: 0 }), thing(paper(60, 20), { x: 900 }), thing(slab, { x: 900 })], turns = pile(things, LEAST, 1);
    let next = turns.next(); while (!next.done) next = turns.next();
    const { flat, lines } = next.value, thick = 12 * LEAST;
    expect(lines).toBeGreaterThan(thick + 0.005);
    for (const n of [1, 3, 4]) expect(flat[n]).toBeGreaterThan(lines + 0.005);
    // Right on the slab it keeps that height, and is over the lines from half its own on.
    expect(flat[2] + thick).toBeGreaterThan(lines + 0.005);
    expect(run([thing(slab)]).lines).toBeGreaterThan(thick);
  });
  it("a body is measured where it is: its ground, its top, and nothing in its corners", () => {
    expect(meets(thing(paper(2, 2), { x: 49, y: 49 }), thing(ball))).toBeNull();
    expect(meets(thing(slab), thing(ball))!.high).toBeCloseTo(50, 0);
    // A slab is lower than the ball's middle by what the ball is higher than it.
    expect(meets(thing(slab), thing(ball))!.need).toBeCloseTo(50 - 12, 0);
  });
  it("the order is the canvas's: a frame behind what it holds, whatever was stored, and the lines over the frames", () => {
    const node = (id: string, xPos: number, width: number, associations: any[] = []) => ({ options: { id, xPos, yPos: 0, width, height: width }, relationships: { associations } });
    expect(painted([node("card", 10, 50), node("frame", 0, 200), node("other", 300, 50, [{ childId: "card" }])])).toEqual({ order: ["frame", "card", "other"], overLines: "card" });
    expect(painted([node("a", 0, 50), node("small", 2, 40)])).toEqual({ order: ["a", "small"], overLines: "small" });
    expect(painted([])).toEqual({ order: [], overLines: null });
  });
});
