// What turning a note by its rotate knob shows and does (core/turning.ts): the guides and their pull, the angle beside
// the pointer, back to 0 degrees by two clicks, and what a teammate sees of notes turned as one.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import {
  STICK, Turn, detent, grabGroup, indexOthers, nearestGuide, readoutPlace, sharedAngle, straighten, tapped, turnLines, uprightPlaces,
  type TurnedNote,
} from "../../src/core/turning";
import { serializeNode } from "../../src/core/Serialization";
import { guideColor } from "../../src/core/alignGuides";

const note = (x: number, y: number, angle = 0, width = 100, height = 60): TurnedNote => ({ x, y, width, height, angle });

describe("the angles with a guide", () => {
  const others = indexOthers([note(0, 0, 20), note(300, 0, 90), note(600, 0, -38)]);

  it("are the multiples of 45, and those parallel or square to a turned neighbor", () => {
    for (const [raw, at] of [[2, 0], [-3, 0], [43, 45], [92, 90], [-134, -135], [179, 180], [18, 20], [111, 110], [-68, -70], [51, 52], [-36, -38]])
      expect([raw, nearestGuide(others, raw) + 0]).toEqual([raw, at]);
  });

  it("reach round the end of the quarter turn, and an upright neighbor adds none", () => {
    const near = indexOthers([note(0, 0, 89)]);
    expect(nearestGuide(near, 0)).toBe(0);
    expect(nearestGuide(near, -0.8)).toBeCloseTo(-1);
    expect(indexOthers([note(0, 0, 90), note(9, 9, 0), note(9, 9, -179.8)]).turned).toEqual([]);
  });

  it("hold a pointer at speed within a few degrees; a slow one reaches every whole degree", () => {
    expect(detent(null, 42.5, 45, true, STICK)?.at).toBe(45);
    expect(detent(null, 41.5, 45, true, STICK)).toBeNull();
    let held = null;
    const reached = new Set<number>();
    for (let raw = 40; raw <= 50; raw += 0.25) {
      held = detent(held, raw, nearestGuide(others, raw), false, STICK);
      reached.add(held ? held.at : Math.round(raw));
    }
    for (let d = 40; d <= 50; d++) expect(reached.has(d)).toBe(true);
    // Held at speed: it lets go only past the reach, however slow the pointer goes on.
    held = detent(null, 43, 45, true, STICK);
    held = detent(held, 47.9, 45, false, STICK);
    expect(held?.at).toBe(45);
    expect(detent(held, 48.6, 45, false, STICK)).toBeNull();
  });
});

describe("the lines of a turn", () => {
  const lines = (others: TurnedNote[], n: TurnedNote, step = 45) => {
    const c = { x: n.x + n.width / 2, y: n.y + n.height / 2 };
    const a = (n.angle * Math.PI) / 180;
    const w = Math.abs(Math.cos(a)) * n.width + Math.abs(Math.sin(a)) * n.height, h = Math.abs(Math.sin(a)) * n.width + Math.abs(Math.cos(a)) * n.height;
    return turnLines(indexOthers(others), { angle: n.angle, box: { l: c.x - w / 2, r: c.x + w / 2, t: c.y - h / 2, b: c.y + h / 2 }, pivot: c, step, px: 1, one: true });
  };
  const slope = (l: { x1: number; y1: number; x2: number; y2: number }) => (Math.atan2(l.y2 - l.y1, l.x2 - l.x1) * 180) / Math.PI;

  it("one through the middle at each 45 degrees, out past the box; none between", () => {
    const [line, ...more] = lines([], note(100, 100, 45));
    expect(more).toEqual([]);
    expect(slope(line)).toBeCloseTo(45);
    expect((line.x1 + line.x2) / 2).toBeCloseTo(150);
    expect((line.y1 + line.y2) / 2).toBeCloseTo(130);
    expect(line.x2).toBeGreaterThan(150 + 57);
    expect(lines([], note(100, 100, 44))).toEqual([]);
    expect(lines([], note(100, 100, 30))).toEqual([]);
    expect(lines([], note(100, 100, 30), 15)).toHaveLength(1);
  });

  it("two for a note parallel or square to a turned neighbor: the nearest one carries the other", () => {
    const [mine, theirs, ...more] = lines([note(900, 700, 25), note(400, 330, 25)], note(100, 100, 115));
    expect(more).toEqual([]);
    expect(slope(mine)).toBeCloseTo(115);
    expect(slope(theirs)).toBeCloseTo(25);
    expect((theirs.x1 + theirs.x2) / 2).toBeCloseTo(450);
  });

  it("the drag guides' own line where an edge lines up; the resting middle has none while the note is askew", () => {
    // Turned by 90 its box is 60 by 100, from 120 to 180 across: the neighbor's left edge is at 120, and their middles are level.
    const level = lines([note(120, 400)], note(100, 100, 90));
    expect(level.some((l) => l.x1 === 120 && l.x2 === 120)).toBe(true);
    expect(lines([note(500, 100)], note(100, 100, 20))).toEqual([]);
    // Square to the page, the line at 0 degrees and the one between the middles are one line.
    const flat = lines([note(500, 90, 0, 100, 80)], note(100, 100));
    expect(flat).toHaveLength(1);
    expect(flat[0].x2).toBeGreaterThanOrEqual(600);
  });
});

describe("the angle beside the pointer", () => {
  const size = { w: 44, h: 22 }, view = { w: 390, h: 600 };
  it("is inside the window and never under the pointer or finger", () => {
    for (const coarse of [false, true])
      for (let x = 0; x <= view.w; x += 13)
        for (let y = 0; y <= view.h; y += 12) {
          const p = readoutPlace({ x, y }, size, view, coarse);
          expect(p.x >= 4 && p.y >= 4 && p.x + size.w <= view.w - 3 && p.y + size.h <= view.h - 3).toBe(true);
          const clear = coarse ? 20 : 8;
          expect(x > p.x - clear && x < p.x + size.w + clear && y > p.y - clear && y < p.y + size.h + clear).toBe(false);
        }
  });
});

describe("a selection set to 0 degrees", () => {
  it("shares the angle more than half of its notes have", () => {
    expect(sharedAngle([30, 30, 30.2, 5])).toBeCloseTo(30, 0);
    expect(sharedAngle([30, 5])).toBe(0);
    expect(sharedAngle([30, 390])).toBe(30);
    expect(sharedAngle([])).toBe(0);
  });

  const turnedBy = (notes: TurnedNote[], c: { x: number; y: number }, deg: number) =>
    notes.map((n) => {
      const a = (deg * Math.PI) / 180, x = n.x + n.width / 2 - c.x, y = n.y + n.height / 2 - c.y;
      return { ...n, x: c.x + x * Math.cos(a) - y * Math.sin(a) - n.width / 2, y: c.y + x * Math.sin(a) + y * Math.cos(a) - n.height / 2, angle: n.angle + deg };
    });

  it("a row turned together is a row again", () => {
    const row = [note(0, 0), note(140, 0), note(280, 0)], c = { x: 190, y: 30 };
    const plan = uprightPlaces(turnedBy(row, c, 30), c)!;
    expect(plan.by).toBeCloseTo(-30);
    plan.places.forEach((p, i) => {
      expect(p.x).toBeCloseTo(row[i].x);
      expect(p.y).toBeCloseTo(row[i].y);
    });
  });

  it("notes tilted one by one are set upright where they stand, alike or not", () => {
    const row = [note(0, 0, 12), note(140, 0, 12), note(280, 0, 12)];
    expect(uprightPlaces(row, { x: 190, y: 30 })).toEqual({ by: 0, places: row.map(({ x, y }) => ({ x, y })) });
    const mixed = [note(0, 0, 12), note(150, 40, -7)];
    expect(uprightPlaces(mixed, { x: 100, y: 50 })?.by).toBe(0);
  });

  it("a note that was not turned with the others keeps its place, and so do they: upright, or leaning another way", () => {
    const c = { x: 330, y: 210 };
    const pair = turnedBy([note(200, 180, 0, 120), note(340, 180, 0, 120)], c, 25);
    const spots = (notes: TurnedNote[]) => notes.map(({ x, y }) => ({ x, y }));
    expect(uprightPlaces(pair, c)!.by).toBeCloseTo(-25);
    for (const lone of [note(560, 180, 0, 120), note(520, 340, 0, 120), note(60, 350, 0, 120), note(560, 180, 10, 120)]) {
      const all = [...pair, lone];
      expect(uprightPlaces(all, { x: 400, y: 200 })).toEqual({ by: 0, places: spots(all) });
    }
  });

  it("two notes each turned to the same angle by hand stay where they are: alike is not together", () => {
    for (const deg of [20, 45, 90, -135]) {
      const two = [note(80, 120, deg, 120), note(560, 350, deg, 120)];
      expect(uprightPlaces(two, { x: 380, y: 265 })).toEqual({ by: 0, places: two.map(({ x, y }) => ({ x, y })) });
    }
  });

  it("nothing for notes that are there already", () => {
    expect(uprightPlaces([note(0, 0), note(5, 5, 360)], { x: 0, y: 0 })).toBeNull();
  });
});

// ─── On a slate ─────────────────────────────────────────────────────

const proto = (window as any).Element.prototype;
const real = { getBBox: proto.getBBox, getScreenCTM: proto.getScreenCTM };
let slates: Slate[] = [];
beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
  proto.getScreenCTM = () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 });
});
afterEach(() => {
  vi.useRealTimers();
  for (const s of slates) s.destroy();
  slates = [];
  document.body.innerHTML = "";
});
afterAll(() => {
  for (const [k, f] of Object.entries(real)) f ? (proto[k] = f) : delete proto[k];
});

const PLACES = [["A", 100, 100, 0], ["B", 300, 100, 0], ["C", 100, 400, 25]] as const;
async function board(options: any = {}, places: readonly (readonly [string, number, number, number])[] = PLACES) {
  const host = document.createElement("div");
  document.body.appendChild(host);
  const slate: any = new Slate(host, options);
  slates.push(slate);
  const nodes: any = {};
  for (const [id, x, y, rotationAngle] of places) {
    nodes[id] = slate.addNode({ id, x, y, width: 100, height: 60, text: id, rotate: { rotationAngle } } as any);
    await nodes[id].ready;
  }
  const sent: [string, any][] = [];
  const send = slate.broadcast.bind(slate);
  slate.broadcast = (type: string, data: any, ...rest: any[]) => (sent.push([type, JSON.parse(JSON.stringify(data))]), send(type, data, ...rest));
  return { slate, nodes, sent };
}
const angleOf = (n: any) => n.options.rotate?.rotationAngle ?? 0;
const settled = () => new Promise((r) => setTimeout(r, 420));

describe("back to 0 degrees", () => {
  it("a calm turn on this screen, one message that already says where it ends, and a save meanwhile keeps the end", async () => {
    const { slate, nodes, sent } = await board();
    expect(straighten(slate, [nodes.C])).toBe(true);
    expect(sent.map(([type, d]) => [type, d.id, d.rotate.rotationAngle, d.x, d.y])).toEqual([["onNodeRotated", "C", 0, 100, 400]]);
    const seen = new Set<number>();
    for (let i = 0; i < 6; i++) {
      await new Promise((r) => setTimeout(r, 30));
      seen.add(angleOf(nodes.C));
      expect(serializeNode(nodes.C).rotate?.rotationAngle ?? 0).toBe(0);
    }
    expect([...seen].filter((a) => a > 0 && a < 25).length).toBeGreaterThan(1);
    await settled();
    expect(angleOf(nodes.C)).toBe(0);
    expect(sent).toHaveLength(1);
  });

  it("at once with reduced motion", async () => {
    const { slate, nodes } = await board();
    vi.stubGlobal("matchMedia", (q: string) => ({ matches: q.includes("reduced-motion"), addEventListener() {}, removeEventListener() {} }));
    try {
      expect(straighten(slate, [nodes.C])).toBe(true);
      expect(angleOf(nodes.C)).toBe(0);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("nothing at 0 already, for a locked note, for people who may only view or comment, for a note its host holds", async () => {
    const { slate, nodes, sent } = await board();
    expect(straighten(slate, [nodes.A])).toBe(false);
    nodes.C.options.isLocked = true;
    expect(straighten(slate, [nodes.C])).toBe(false);
    nodes.C.options.isLocked = false;
    for (const events of [{ isReadOnly: () => true }, { isCommentOnly: () => true }]) {
      slate.options.events = events;
      expect(straighten(slate, [nodes.C])).toBe(false);
    }
    slate.options.events = {};
    slate.capabilitiesOf = () => ({ canRotate: false });
    expect(straighten(slate, [nodes.C])).toBe(false);
    expect(sent).toEqual([]);
    expect(angleOf(nodes.C)).toBe(25);
  });

  it("the second click near the first and soon after it; not a slow one, a far one, or one on another note", async () => {
    const { slate, nodes } = await board();
    const at = { x: 10, y: 10 };
    tapped(slate, [nodes.C], null, at, 1000, false);
    tapped(slate, [nodes.C], null, at, 1900, false);
    tapped(slate, [nodes.C], null, { x: 40, y: 10 }, 2000, false);
    tapped(slate, [nodes.A], null, { x: 40, y: 10 }, 2100, false);
    tapped(slate, [nodes.C], null, { x: 40, y: 10 }, 2200, false);
    expect(nodes.C._turn).toBeFalsy();
    tapped(slate, [nodes.C], null, { x: 42, y: 11 }, 2400, false);
    expect(nodes.C._turn).toEqual({ angle: 0 });
    // (a third click is the first of another two)
    tapped(slate, [nodes.C], null, at, 5000, false);
    await settled();
  });
});

describe("several notes", () => {
  const pointer = (type: string, x: number, y: number, more: any = {}) => {
    const e: any = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, ...more });
    Object.defineProperty(e, "pointerId", { value: 1 });
    Object.defineProperty(e, "pointerType", { value: "mouse" });
    return e;
  };
  /** Turn the selection by its knob, a quarter turn about (cx, cy). */
  const quarterTurn = (slate: any, cx: number, cy: number) => {
    const g = slate.groupResizeRotate;
    grabGroup(slate, g, g.node.querySelector("[data-rotate-knob]"), pointer("pointerdown", cx, cy - 100));
    for (const deg of [-60, -30, 0]) window.dispatchEvent(pointer("pointermove", cx + 100 * Math.cos((deg * Math.PI) / 180), cy + 100 * Math.sin((deg * Math.PI) / 180), { altKey: true }));
    window.dispatchEvent(pointer("pointerup", cx + 100, cy));
  };

  it("turned as one: a teammate's notes get their places and their angles, and straightening them ends where they began", async () => {
    const mine = await board(), theirs = await board();
    mine.slate.selectNodes([mine.nodes.A, mine.nodes.B], false);
    quarterTurn(mine.slate, 250, 130);
    expect([angleOf(mine.nodes.A), angleOf(mine.nodes.B)]).toEqual([90, 90]);
    expect(mine.nodes.A.options.x).toBeCloseTo(200);
    expect(mine.nodes.A.options.y).toBeCloseTo(0);
    const hear = () => {
      for (const [type, data] of mine.sent.splice(0)) (theirs.slate.invoker as any)[type]({ type, data });
    };
    hear();
    await new Promise((r) => setTimeout(r, 700));
    for (const id of ["A", "B"]) {
      expect(angleOf(theirs.nodes[id])).toBeCloseTo(90);
      expect(theirs.nodes[id].options.x).toBeCloseTo(mine.nodes[id].options.x);
      expect(theirs.nodes[id].options.y).toBeCloseTo(mine.nodes[id].options.y);
    }
    expect(angleOf(theirs.nodes.C)).toBe(25);

    expect(straighten(mine.slate, [mine.nodes.A, mine.nodes.B])).toBe(true);
    hear();
    await new Promise((r) => setTimeout(r, 700));
    for (const nodes of [mine.nodes, theirs.nodes])
      for (const [id, x, y] of PLACES.slice(0, 2)) {
        expect(angleOf(nodes[id])).toBe(0);
        expect(nodes[id].options.x).toBeCloseTo(x);
        expect(nodes[id].options.y).toBeCloseTo(y);
      }
  });

  const lie = (nodes: any) => Object.fromEntries(["A", "B", "C"].map((id) => [id, [nodes[id].options.x, nodes[id].options.y].map((v) => Math.round(v * 1e6) / 1e6)]));

  it("what the button itself turned goes back as far as it turned it, also where the notes lean apart or line up nowhere", async () => {
    // A row's two cards at 25 degrees and an upright note, then all three on by a quarter turn; and three with no order.
    for (const places of [
      [["A", 100, 100, 25], ["B", 230, 160, 25], ["C", 500, 120, 0]],
      [["A", 100, 100, 0], ["B", 330, 173, 0], ["C", 211, 390, 0]],
    ] as const) {
      const { slate, nodes } = await board({}, places);
      const start = lie(nodes), all = [nodes.A, nodes.B, nodes.C];
      slate.selectNodes(all, false);
      quarterTurn(slate, 300, 200);
      const turned = all.map((n) => ({ ...n.options })), leaning = all.map(angleOf);
      expect(lie(nodes)).not.toEqual(start);
      expect(straighten(slate, all, true)).toBe(true);
      expect(lie(nodes)).toEqual(start);
      // An undo lays them as the turn left them: two more clicks do the same again.
      all.forEach((n, i) => {
        n.options.x = turned[i].x;
        n.options.y = turned[i].y;
        n.setRotation(leaning[i]);
      });
      expect(all.map(angleOf)).toEqual(leaning);
      expect(straighten(slate, all, true)).toBe(true);
      expect(lie(nodes)).toEqual(start);
      expect(all.map(angleOf)).toEqual([0, 0, 0]);
    }
  });

  it("turned past half a turn, they go back the short way", async () => {
    const { slate, nodes } = await board({}, [["A", 100, 100, 0], ["B", 330, 173, 0]]);
    slate.selectNodes([nodes.A, nodes.B], false);
    for (let i = 0; i < 3; i++) quarterTurn(slate, 265, 166.5);
    expect(angleOf(nodes.A)).toBe(-90);
    straighten(slate, [nodes.A, nodes.B]);
    // (the long way round it would pass the far side of the circle, 241 from where it ends; the quarter turn begins at 171)
    let far = 0;
    for (let i = 0; i < 30; i++) {
      await new Promise((r) => setTimeout(r, 10));
      far = Math.max(far, Math.hypot(nodes.A.options.x - 100, nodes.A.options.y - 100));
    }
    expect(far).toBeLessThan(180);
    await settled();
    expect(nodes.A.options.x).toBeCloseTo(100);
    expect(nodes.A.options.y).toBeCloseTo(100);
  });

  it("the short way round on a teammate's screen", async () => {
    const { slate, nodes } = await board({}, [["A", 100, 100, 170]]);
    (slate.invoker as any).onNodeRotated({ type: "onNodeRotated", data: { id: "A", rotate: { rotationAngle: -170 } } });
    await new Promise((r) => setTimeout(r, 150));
    expect(Math.abs(angleOf(nodes.A))).toBeGreaterThanOrEqual(169);
    await settled();
    expect(angleOf(nodes.A)).toBe(-170);
  });

  it("Escape puts every note back, and a press let go in place turns nothing", async () => {
    const { slate, nodes, sent } = await board();
    slate.selectNodes([nodes.A, nodes.C], false);
    const g = slate.groupResizeRotate, el = g.node.querySelector("[data-rotate-knob]");
    grabGroup(slate, g, el, pointer("pointerdown", 150, 50));
    window.dispatchEvent(pointer("pointermove", 151, 51));
    window.dispatchEvent(pointer("pointerup", 151, 51));
    grabGroup(slate, g, el, pointer("pointerdown", 150, 50));
    window.dispatchEvent(pointer("pointermove", 260, 120));
    expect(angleOf(nodes.A)).not.toBe(0);
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    window.dispatchEvent(pointer("pointerup", 260, 120));
    expect([nodes.A.options.x, nodes.A.options.y, angleOf(nodes.A), angleOf(nodes.C)]).toEqual([100, 100, 0, 25]);
    expect(sent).toEqual([]);
  });
});

describe("the switches", () => {
  const shown = (slate: any) =>
    [...slate.canvas.node.querySelectorAll("[data-sb-guide]")].filter((l: any) => l.getAttribute("display") !== "none");
  /** One quick frame of a turn of A whose pointer asks for `raw` degrees. */
  const frame = async (options: any, raw: number, keys: any = {}) => {
    const { slate, nodes } = await board(options, [["A", 100, 100, 0], ["C", 733, 477, 25]]);
    const turn = new Turn(slate, [nodes.A], { x: 150, y: 130 }, { x: 0, y: 0 }, 1000);
    const at = { x: 200, y: 0 };
    const angle = turn.angle(raw, { timeStamp: 1050, ...keys }, at, false);
    nodes.A.applyInteractionRotation(angle);
    turn.show(angle, at, false);
    const lines = shown(slate).length;
    turn.end();
    expect(slate.canvas.node.querySelector("[data-sb-guides]")).toBeNull();
    expect(document.querySelector(".slatebox-rotate-readout")).toBeNull();
    return [angle, lines];
  };
  const vp = (more: any) => ({ viewPort: { originalWidth: 2000, originalHeight: 2000, ...more } });

  it("snap to objects pulls; without it the lines show and nothing pulls; Alt and alignmentGuides: false turn both off", async () => {
    expect(await frame(vp({ snapToObjects: true }), 43.4)).toEqual([45, 1]);
    expect(await frame(vp({ snapToObjects: true }), 113.2)).toEqual([115, 2]);
    expect(await frame(vp({ snapToObjects: false }), 43.4)).toEqual([43, 0]);
    expect(await frame(vp({ snapToObjects: false }), 45.2)).toEqual([45, 1]);
    expect(await frame(vp({ snapToObjects: true }), 43.4, { altKey: true })).toEqual([43, 0]);
    expect(await frame(vp({ snapToObjects: true }), 45.2, { altKey: true })).toEqual([45, 0]);
    expect(await frame(vp({ snapToObjects: true, alignmentGuides: false }), 43.4)).toEqual([43, 0]);
    expect(await frame(vp({ snapToObjects: true }), 28, { shiftKey: true })).toEqual([30, 1]);
  });

  it("the lines are in the drag guides' color, light on a dark slate, and in no picture of the slate", async () => {
    for (const [backgroundColor, dark] of [["#ffffff", false], ["#10141c", true]] as const) {
      const { slate, nodes } = await board({ ...vp({ snapToObjects: true }), containerStyle: { backgroundColor } });
      const turn = new Turn(slate, [nodes.A], { x: 150, y: 130 }, { x: 0, y: 0 }, 1000);
      turn.show(0, { x: 5, y: 5 }, false);
      expect((shown(slate)[0] as Element).getAttribute("stroke")).toBe(guideColor(dark));
      expect(slate.canvas.node.querySelector("[data-sb-guides]").hasAttribute("data-export-never")).toBe(true);
      turn.end();
    }
  });
});
