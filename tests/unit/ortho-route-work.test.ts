import { describe, expect, it } from "vitest";
import { blockingBoxes, framesOf, orthogonalPoints } from "../../src/vendor/svg-connectable/utils/orthoRoute.js";

/**
 * What a line on a large slate costs. Opening a slate of 1,000 notes in 3D took 1.9 s on a fast computer, 1.2 s of it
 * comparing every note with every other, again for each line, to tell the frames. A box now looks only at those that
 * begin within its width. Counted here as work (how often a box's width is read), never as time.
 */
type Box = { x: number; y: number; width: number; height: number; group?: string; linked?: true };
let reads = 0;
const counted = ({ width, ...box }: Box): Box => Object.defineProperty({ ...box }, "width", { enumerable: true, get: () => { reads++; return width; } }) as Box;
/** `count` notes in rows, some of them in frames, a few in groups; the same ones every time. */
const slate = (count: number, seed = 1): Box[] => {
  let s = seed;
  const next = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: count }, (_, i): Box => {
    const at = { x: (i % 40) * 220 + next() * 40, y: Math.floor(i / 40) * 180 + next() * 30 };
    if (i % 23 === 0) return { ...at, width: 640 + next() * 200, height: 400 };
    return { ...at, width: 60 + next() * 100, height: 40 + next() * 60, ...(i % 11 === 0 && { group: `g${i % 5}` }), ...(i % 22 === 0 && { linked: true as const }) };
  });
};
const middle = (b: Box): [number, number] => [b.x + b.width / 2, b.y + b.height / 2];
const line = (boxes: Box[], a: number, b: number) => {
  const source = boxes[a], target = boxes[b], c1 = middle(source), c2 = middle(target);
  return { source, target, boxes: boxes.filter((_, i) => i !== a && i !== b), start: [c1[0], source.y + source.height] as [number, number], end: [c2[0], target.y] as [number, number], c1, c2 };
};

describe("an orthogonal line on a large slate", () => {
  it("costs a small number of looks at each note, not one for every pair", () => {
    const cost = (count: number) => { const ask = line(slate(count).map(counted), Math.floor(count * 0.3), Math.floor(count * 0.8)); reads = 0; orthogonalPoints(ask); return reads / count; };
    expect(cost(1000)).toBeLessThan(150);
    // Twice the notes, about twice the work: it was four times.
    expect(cost(2000)).toBeLessThan(2.2 * cost(1000));
  });
  it("finds the same frames, and the same notes in its way, as comparing them all", () => {
    const holds = (o: Box, i: Box) => o !== i && !(o.group && o.group === i.group && !i.linked) && o.width * o.height > i.width * i.height && o.x <= i.x && o.y <= i.y && o.x + o.width >= i.x + i.width && o.y + o.height >= i.y + i.height;
    const apart = (a: Box, b: Box) => a.x >= b.x + b.width || b.x >= a.x + a.width || a.y >= b.y + b.height || b.y >= a.y + a.height;
    let frames = 0;
    for (let seed = 1; seed <= 12; seed++) {
      const { source, target, boxes } = line(slate(160, seed * 7919), seed * 5, 159 - seed * 3), all = [...boxes, source, target];
      const found = framesOf(boxes, source, target);
      frames += found.length;
      expect(found).toEqual([...boxes.filter((b) => all.some((i) => holds(b, i))), ...[source, target].filter((end) => boxes.some((i) => holds(end, i)))]);
      expect(blockingBoxes(boxes, source, target)).toEqual(boxes.filter((b) => apart(b, source) && apart(b, target) && !all.some((i) => holds(b, i))));
    }
    expect(frames).toBeGreaterThan(20);
  });
});
