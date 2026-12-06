import { describe, it, expect } from "vitest";
import { orthogonalPoints, pathThrough, runsAlong, titleBandOf, blockingBoxes, framesOf, HUG } from "../../src/vendor/svg-connectable/utils/orthoRoute.js";
import { slateLineLayout } from "../../src/core/slateLines";

/**
 * Owner 2026-12-06, the Living architecture's Components views: lines crossed a frame's title
 * ("Main app service [Meteor on Node]") and ran down a frame's dashed border. A frame is still crossed
 * (lines go in and out of it), but its title is in the way like a note, and a line does not run along
 * its edge when it can cross it instead.
 */
type Box = { x: number; y: number; width: number; height: number };
const box = (x: number, y: number, width = 160, height = 90): Box => ({ x, y, width, height });
const center = (b: Box): [number, number] => [b.x + b.width / 2, b.y + b.height / 2];
const edge = (b: Box, toward: [number, number]): [number, number] => {
  const [cx, cy] = center(b);
  const dx = toward[0] - cx;
  const dy = toward[1] - cy;
  const t = Math.min(dx ? b.width / 2 / Math.abs(dx) : Infinity, dy ? b.height / 2 / Math.abs(dy) : Infinity);
  return [cx + dx * t, cy + dy * t];
};
const line = (a: Box, b: Box, boxes: Box[]) =>
  orthogonalPoints({ source: a, target: b, start: edge(a, center(b)), end: edge(b, center(a)), c1: center(a), c2: center(b), boxes });
const square = (points: number[][]) => points.slice(1).every((p, i) => Math.abs(p[0] - points[i][0]) < 1e-6 || Math.abs(p[1] - points[i][1]) < 1e-6);

// The Components view's frame, as the app stores it (reconcile.mjs FRAME_STYLE: words top left, 16px).
const TITLE = "Main app service [Meteor on Node]";
const frameNote = { x: 0, y: 0, width: 1000, height: 600, text: TITLE, fontSize: 16, textXAlign: "left", textYAlign: "top" };
const band = titleBandOf(frameNote)!;
const frame = { x: 0, y: 0, width: 1000, height: 600, title: band };
const member = box(40, 200); // under the title, inside the frame
const above = box(40, -300); // outside, straight above the member: the usual line runs up through the title

describe("titleBandOf: the box a frame's title takes", () => {
  it("words at the top: a band at the top, as wide as the words (left: from the left side)", () => {
    expect(band.x).toBe(0);
    expect(band.y).toBe(0);
    expect(band.width).toBeGreaterThan(TITLE.length * 16 * 0.5);
    expect(band.width).toBeLessThan(500);
    expect(band.height).toBeGreaterThanOrEqual(16 * 1.3);
    expect(band.height).toBeLessThan(40);
  });

  it("centered words center the band; words that wrap make it taller; none for middle words or no words", () => {
    const centered = titleBandOf({ ...frameNote, textXAlign: "center" })!;
    expect(centered.x + centered.width / 2).toBeCloseTo(500);
    const narrow = titleBandOf({ ...frameNote, width: 200 })!;
    expect(narrow.width).toBeLessThanOrEqual(200);
    expect(narrow.height).toBeGreaterThan(band.height);
    expect(titleBandOf({ ...frameNote, textYAlign: "middle" })).toBeNull();
    expect(titleBandOf({ ...frameNote, text: "  " })).toBeNull();
  });
});

describe("a line crosses a frame but not its title", () => {
  it("the usual line from a member up out of the frame ran through the title; it now goes around it, square", () => {
    const usual = line(member, above, [{ x: 0, y: 0, width: 1000, height: 600 }]).points;
    expect(pathThrough(usual, band)).toBe(true);
    const drawn = line(member, above, [frame]);
    expect(pathThrough(drawn.points, band)).toBe(false);
    expect(pathThrough(drawn.points, member)).toBe(false);
    expect(pathThrough(drawn.points, above)).toBe(false);
    expect(square(drawn.points)).toBe(true);
  });

  it("a line to the frame itself (the frame is an end) is not kept from its own title", () => {
    expect(blockingBoxes([frame], above, frame as Box)).toEqual([]);
  });

  it("a line that never meets the title keeps its usual elbows", () => {
    const left = box(40, 400);
    const right = box(700, 400);
    expect(line(left, right, [frame]).routed).toBeNull();
  });
});

describe("a line crosses a frame's border instead of running along it", () => {
  // two notes outside the frame, centered on its left edge: the usual line runs straight down that edge
  const top = box(-80, -260);
  const bottom = box(-80, 780);
  const inside = box(60, 60);
  const plain = { x: 0, y: 0, width: 1000, height: 600 };

  it("the usual line ran along the frame's left edge; the drawn one does not, and stays square", () => {
    const usual = line(top, bottom, [plain]).points;
    expect(runsAlong(usual, plain)).toBe(true);
    const drawn = line(top, bottom, [plain, inside]);
    expect(runsAlong(drawn.points, plain)).toBe(false);
    expect(pathThrough(drawn.points, inside)).toBe(false);
    expect(square(drawn.points)).toBe(true);
  });

  it("running alongside farther than HUG is not running along it (lines near a frame keep their elbows)", () => {
    const near = [[-HUG - 1, -100], [-HUG - 1, 700]];
    expect(runsAlong(near, plain)).toBe(false);
    expect(runsAlong([[-HUG + 1, -100], [-HUG + 1, 700]], plain)).toBe(true);
    // crossing it is not running along it
    expect(runsAlong([[-100, 300], [200, 300]], plain)).toBe(false);
  });

  it("only frames count: a box holding nothing is a note, which a line already goes around", () => {
    expect(framesOf([plain], top, bottom)).toEqual([]);
    expect(framesOf([plain, inside], top, bottom)).toEqual([plain]);
  });
});

describe("the lines of a stored slate (exports, the agents' view) take the same way", () => {
  it("a stored frame with its title at the top: the line between a member and a note above goes around the title", () => {
    const note = (id: string, b: Box, extra: Record<string, unknown> = {}, associations: unknown[] = []) => ({
      options: { id, xPos: b.x, yPos: b.y, width: b.width, height: b.height, text: id, ...extra },
      relationships: { associations },
    });
    const slate = {
      nodes: [
        note("frame", frame, { text: TITLE, fontSize: 16, textXAlign: "left", textYAlign: "top" }),
        note("member", member, {}, [{ parentId: "member", childId: "above", lineType: "orthogonal" }]),
        note("above", above),
      ],
    };
    const [drawn] = slateLineLayout(slate).lines;
    const points = drawn.commands.map((c) => [c[c.length - 2], c[c.length - 1]] as number[]);
    expect(pathThrough(points, band)).toBe(false);
  });
});
