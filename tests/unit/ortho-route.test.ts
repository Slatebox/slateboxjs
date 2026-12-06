import { describe, it, expect } from "vitest";
import {
  defaultOrthogonal,
  orthogonalPoints,
  routeAround,
  blockingBoxes,
  pathThrough,
  hugsNoEnd,
  nearCorner,
  squareFromSides,
  framesOf,
} from "../../src/vendor/svg-connectable/utils/orthoRoute.js";

/**
 * Orthogonal lines go around the notes in their way (owner bug 2026-12-02: on the Containers view of
 * the Living architecture the elbowed lines ran straight through the App server box and the Keycloak
 * octagon). The app's architecture views copy this router (ortho-route.mjs) to place labels and score
 * layouts: the golden route at the end is pinned there too.
 */

type Box = { x: number; y: number; width: number; height: number };
const box = (x: number, y: number, width = 160, height = 90): Box => ({ x, y, width, height });
const center = (b: Box): [number, number] => [b.x + b.width / 2, b.y + b.height / 2];
/** Where the line from a box's middle toward a point leaves the box (the engine's rectangle ends). */
const edge = (b: Box, toward: [number, number]): [number, number] => {
  const [cx, cy] = center(b);
  const dx = toward[0] - cx;
  const dy = toward[1] - cy;
  const t = Math.min(dx ? b.width / 2 / Math.abs(dx) : Infinity, dy ? b.height / 2 / Math.abs(dy) : Infinity);
  return [cx + dx * t, cy + dy * t];
};
const line = (a: Box, b: Box, boxes: Box[], pinned = false) =>
  orthogonalPoints({ source: a, target: b, start: edge(a, center(b)), end: edge(b, center(a)), c1: center(a), c2: center(b), boxes, startPinned: pinned, endPinned: pinned });
const square = (points: number[][]) =>
  points.slice(1).every((p, i) => Math.abs(p[0] - points[i][0]) < 1e-6 || Math.abs(p[1] - points[i][1]) < 1e-6);

/** The owner's Containers view, in its shape: boxes in rows inside a boundary, lines between rows. */
const boundary = box(0, 0, 900, 620);
const router = box(60, 40);
const browser = box(400, 40);
const live = box(60, 260);
const app = box(400, 260);
const mongo = box(400, 480);
const keycloak = box(640, 480, 120, 110);
const users = box(400, -260);
const outside = box(1100, 800);
const all = [boundary, router, browser, live, app, mongo, keycloak, users, outside];
const others = (...ends: Box[]) => all.filter((b) => !ends.includes(b));

describe("orthogonal lines go around the notes in their way", () => {
  it("the usual elbows are kept when nothing is in the way and they leave each end straight out (lines drawn as they always were)", () => {
    const a = router;
    const b = live;
    const usual = defaultOrthogonal(edge(a, center(b)), edge(b, center(a)), center(a), center(b), 20);
    const drawn = line(a, b, others(a, b));
    expect(drawn.routed).toBeNull();
    expect(drawn.points).toEqual(usual);
  });

  it("a line whose elbows ran through another note goes around it, square, and touches neither end's inside", () => {
    // Browser app (top middle) to Database (bottom middle): straight down through App server.
    const drawn = line(browser, mongo, others(browser, mongo));
    expect(pathThrough(defaultOrthogonal(edge(browser, center(mongo)), edge(mongo, center(browser)), center(browser), center(mongo), 20), app)).toBe(true);
    expect(drawn.routed).not.toBeNull();
    for (const b of blockingBoxes(others(browser, mongo), browser, mongo)) expect(pathThrough(drawn.points, b)).toBe(false);
    expect(pathThrough(drawn.points, browser)).toBe(false);
    expect(pathThrough(drawn.points, mongo)).toBe(false);
    expect(square(drawn.points)).toBe(true);
  });

  it("every line of the view clears every note but its ends (and crosses the boundary it sits in)", () => {
    const pairs: Array<[Box, Box]> = [[users, browser], [users, app], [router, app], [browser, mongo], [browser, keycloak], [live, mongo], [router, keycloak], [app, outside], [live, keycloak]];
    for (const [a, b] of pairs) {
      const drawn = line(a, b, others(a, b));
      for (const o of others(a, b)) if (o !== boundary) expect(pathThrough(drawn.points, o), `${JSON.stringify(a)} → ${JSON.stringify(b)} through ${JSON.stringify(o)}`).toBe(false);
      expect(square(drawn.points)).toBe(true);
    }
  });

  it("frames and the ends' own parts are crossed, not avoided", () => {
    const icon = box(app.x + 60, app.y + 10, 30, 30);
    const blocking = blockingBoxes([boundary, icon, keycloak], app, mongo);
    expect(blocking).toEqual([keycloak]);
  });

  it("a box carrying its own icon (same group) still blocks; it is not a frame", () => {
    const icon = { ...box(app.x + 65, app.y + 8, 30, 30), group: "app" };
    const appBox = { ...app, group: "app" };
    expect(blockingBoxes([boundary, appBox, icon], browser, mongo)).toEqual([appBox, icon]);
    // without the group, the box holds the icon and is taken for a frame
    expect(blockingBoxes([boundary, app, { ...icon, group: undefined }], browser, mongo)).not.toContain(app);
    const drawn = line(browser, mongo, [boundary, appBox, icon]);
    expect(pathThrough(drawn.points, app)).toBe(false);
  });

  it("a lane grouped with cards a line reaches stays a frame (crossed, as core/lineLayer.ts paints it under the lines)", () => {
    const lane = { ...box(1000, 0, 300, 600), group: "lane" };
    const card = { ...box(1020, 40, 200, 80), group: "lane", linked: true as const };
    expect(blockingBoxes([lane, card], router, outside)).toEqual([card]);
    // the same lane with an unlinked note in its group (an icon, a sticker) is a note in the way
    expect(blockingBoxes([lane, { ...card, linked: undefined }], router, outside)).toContain(lane);
  });

  it("asking only the boxes the usual route runs through draws the same lines as filtering every box first", () => {
    // orthogonalPoints skips the frame test (a pass over every box) for boxes the route never touches
    let seed = 11;
    const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (let t = 0; t < 100; t++) {
      const boxes = Array.from({ length: 3 + Math.floor(rnd() * 60) }, () => ({ ...box(rnd() * 2000, rnd() * 1500, 40 + rnd() * 200, 30 + rnd() * 150), ...(rnd() < 0.3 ? { group: `g${Math.floor(rnd() * 4)}` } : {}) }));
      if (rnd() < 0.3) boxes.push(box(0, 0, 1500, 1200));
      const [a, b, ...rest] = boxes;
      const drawn = line(a, b, rest);
      // (frames are crossed but not run along: the caller that filtered the boxes names them, framesOf)
      const filtered = orthogonalPoints({ source: a, target: b, start: edge(a, center(b)), end: edge(b, center(a)), c1: center(a), c2: center(b), boxes: blockingBoxes(rest, a, b), frames: framesOf(rest, a, b) });
      expect(drawn).toEqual(filtered);
    }
  });

  it("a free end never leaves from a corner", () => {
    // the usual end toward a box diagonally away lands on the corner when the boxes line up just so
    const a = box(100, 260);
    const b = box(440, 480);
    const corner = edge(b, center(a));
    expect(nearCorner(b, [440, 480])).toBe(true);
    const drawn = orthogonalPoints({ source: a, target: b, start: edge(a, center(b)), end: [440, 480], c1: center(a), c2: center(b), boxes: [] });
    expect(nearCorner(b, drawn.points.at(-1) as [number, number])).toBe(false);
    expect(corner).toBeDefined();
  });

  it("a pinned end keeps its place; a free end may leave from another side", () => {
    const start = edge(browser, center(mongo));
    const end = edge(mongo, center(browser));
    const obstacles = blockingBoxes(others(browser, mongo), browser, mongo);
    const pinned = routeAround({ source: browser, target: mongo, start, end, obstacles, startPinned: true, endPinned: true });
    expect(pinned).not.toBeNull();
    expect(pinned!.points[0]).toEqual(start);
    expect(pinned!.points.at(-1)).toEqual(end);
    for (const b of obstacles) expect(pathThrough(pinned!.points, b)).toBe(false);
  });

  it("an elbow that ran along its own end's edge (an end near a corner) leaves straight out of a side instead", () => {
    // Request router (top left) to App server (middle): the usual end on App server's top edge near its
    // corner, and the last run along that edge, under the label and the plug dots.
    const usual = defaultOrthogonal(edge(router, center(app)), edge(app, center(router)), center(router), center(app), 20);
    expect(usual.at(-1)![1]).toBe(app.y);
    expect(usual.at(-2)![1]).toBe(app.y);
    const drawn = line(router, app, others(router, app));
    expect(drawn.routed).not.toBeNull();
    expect(hugsNoEnd(drawn.points, router, app)).toBe(true);
    expect(square(drawn.points)).toBe(true);
  });

  it("ordinary slates: a mind map's lines keep their own places on the center note (none share a side's middle)", () => {
    // review 2026-12-02: sending every line that ran along an edge to a side's middle bundled a mind
    // map's diagonal children into one run with their labels stacked; each now leaves its own spot
    const topic = box(440, 320, 200, 90);
    const kids = [box(120, 80), box(460, 60), box(800, 80), box(860, 330), box(800, 580), box(460, 620), box(120, 580), box(60, 330)];
    const starts = kids.map((k) => {
      const drawn = line(topic, k, kids.filter((o) => o !== k));
      expect(hugsNoEnd(drawn.points, topic, k)).toBe(true);
      expect(square(drawn.points)).toBe(true);
      for (const o of kids) if (o !== k) expect(pathThrough(drawn.points, o)).toBe(false);
      return drawn.points[0].join(",");
    });
    expect(new Set(starts).size).toBe(kids.length);
  });

  it("ordinary slates: an end at a corner moves to the middle of that same side when that is shortest", () => {
    // a flowchart's loop back (Show error → Read input): both usual ends sat at corners; taking only the
    // other sides' middles ran the line into Read input's bottom, on top of the line leaving there
    const read = box(300, 140, 160, 80);
    const error = box(620, 290, 160, 80);
    const rest = [box(300, 20, 160, 60), box(310, 280, 140, 100), box(300, 450, 160, 80)];
    const start = [620, 292.5] as [number, number];
    const end = [460, 217.5] as [number, number];
    const drawn = orthogonalPoints({ source: error, target: read, start, end, c1: center(error), c2: center(read), boxes: rest });
    expect(drawn.routed?.endSide).toBe("right");
    expect(drawn.points).toEqual([[700, 290], [700, 180], [460, 180]]);
  });

  it("squareFromSides: an L across, a Z between facing sides, a U when both face one way, null when a run would turn back", () => {
    expect(squareFromSides([100, 0], [0, -50], "top", "right")).toEqual([[100, 0], [100, -50], [0, -50]]);
    expect(squareFromSides([0, 0], [100, -100], "top", "bottom")).toEqual([[0, 0], [0, -50], [100, -50], [100, -100]]);
    expect(squareFromSides([0, 0], [100, -30], "top", "top")).toEqual([[0, 0], [0, -50], [100, -50], [100, -30]]);
    expect(squareFromSides([0, 0], [100, 100], "top", "bottom")).toBeNull();
  });

  it("no way around: null, and the line keeps the usual elbows", () => {
    const a = box(0, 0, 50, 50);
    const b = box(300, 0, 50, 50);
    // walled in on every side
    const walls = [box(-100, -100, 600, 40), box(-100, 110, 600, 40), box(-100, -100, 40, 250), box(460, -100, 40, 250), box(150, -60, 40, 170)];
    const drawn = line(a, b, walls);
    expect(drawn.routed).toBeNull();
  });

  it("is deterministic and pinned to the golden route the app's copy pins too", () => {
    const one = line(browser, mongo, others(browser, mongo));
    const two = line(browser, mongo, others(browser, mongo));
    expect(one).toEqual(two);
    expect(one.points).toEqual(GOLDEN);
  });
});

// Browser app → Database in the view above (the app's scripts/architecture-routing.test.mjs pins the same).
const GOLDEN: number[][] = [[400, 85], [380, 85], [380, 525], [400, 525]];
