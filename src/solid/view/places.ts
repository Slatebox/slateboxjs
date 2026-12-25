/**
 * Where words and names can be: words on a part of their note that is still there, and a name where it stands on its own
 * part and not in front of another. Pure.
 */
import type { P } from "../types";
import type { V3 } from "./camera";
import { insidePolygon } from "./pick";

/** A box by its middle and half its sides, in a note's own frame (from the note's middle, y down). */
interface Half { x: number; y: number; w: number; h: number }

/** Whether a box and the inside of an outline share a place. */
function covers(outline: P[], { x, y, w, h }: Half): boolean {
  return insidePolygon(outline, x, y) || outline.some(([x0, y0], i) => {
    // The part of this side that is inside the box, cut down one edge of the box at a time.
    const [x1, y1] = outline[(i + 1) % outline.length], dx = x1 - x0, dy = y1 - y0;
    let from = 0, to = 1;
    for (const [way, room] of [[-dx, x0 - x + w], [dx, x + w - x0], [-dy, y0 - y + h], [dy, y + h - y0]]) {
      if (!way) { if (room <= 0) return false; } else if (way < 0) from = Math.max(from, room / way); else to = Math.min(to, room / way);
    }
    return from < to;
  });
}

const SMALLER = [1, 0.8, 0.6, 0.45], STEPS = 8;
/**
 * Where a note's words lie clear of what is cut from it (and of what stands on it): where they are, else the nearest
 * place on the note at the largest size that fits. null: nowhere.
 * size: the note's; holes, standing: outlines; solid: whether the note's top is there at a point. All in the note's frame.
 */
export function wordsPlace(words: Half, size: { w: number; h: number }, holes: P[][], standing: P[][], solid: (x: number, y: number) => boolean): { x: number; y: number; k: number } | null {
  if (!holes.some((hole) => covers(hole, words))) return { x: words.x, y: words.y, k: 1 };
  const taken = [...holes, ...standing];
  for (const k of SMALLER) {
    const w = words.w * k, h = words.h * k, wide = size.w / 2 - w, tall = size.h / 2 - h, spots: P[] = [[words.x, words.y]];
    if (wide < 0 || tall < 0) continue;
    for (let i = 0; i <= STEPS; i++) for (let n = 0; n <= STEPS; n++) spots.push([wide * (2 * i / STEPS - 1), tall * (2 * n / STEPS - 1)]);
    const far = ([x, y]: P) => Math.hypot(x - words.x, y - words.y);
    const found = spots.sort((a, b) => far(a) - far(b)).find(([x, y]) => !taken.some((each) => covers(each, { x, y, w, h })) && [-1, 1].every((a) => [-1, 1].every((b) => solid(x + a * w, y + b * h))));
    if (found) return { x: found[0], y: found[1], k };
  }
  return null;
}

/**
 * Boxes for words on a round top of radius `r` about (0, 0) that something lies on already (`taken`, each left, top, right,
 * bottom; y down): beside it on each side, the side first where the words are in 2D (`x`, `y`: their middle). With nothing
 * on it, about its middle: wide for a few long lines, or high for more short ones.
 */
export function lidRooms(r: number, taken: Side[], x: number, y: number): Side[][] {
  if (!taken.length) return [[[-0.8, -0.5, 0.8, 0.5], [-0.65, -0.675, 0.65, 0.675]].map((room) => room.map((v) => v * r) as Side)];
  const [left, top, right, bottom] = [0, 1, 2, 3].map((i) => (i < 2 ? Math.min : Math.max)(...taken.map((box) => box[i])));
  // (from the edge of what lies there on, so far towards the rim, and as wide as the round is there)
  const beside = (from: number): Side[] => (from < r ? [0.4, 0.6, 0.8].map((share) => { const to = from + (r - from) * share, half = Math.sqrt(Math.max(0, r * r - Math.max(from * from, to * to))); return [-half, from, half, to]; }) : []);
  return ([[y - bottom, beside(bottom)], [top - y, beside(-top).map(([a, b, c, d]) => [a, -d, c, -b])], [x - right, beside(right).map(([a, b, c, d]) => [b, a, d, c])], [left - x, beside(-left).map(([a, b, c, d]) => [-d, a, -b, c])]] as Array<[number, Side[]]>)
    .sort((a, b) => b[0] - a[0]).map(([, rooms]) => rooms);
}
type Side = [number, number, number, number];

/** A place a name may stand at. under: it hangs below, from the part's foot. */
export interface Place { at: V3; under?: boolean }

/**
 * The places for a part's name, the first the one it has by default: over the middle, or for a part that holds others at
 * its back; then round its top, and last hung from the foot of the side that faces the reader.
 * low, high: the part's box; eye: the way to the reader, in plan.
 */
export function namePlaces(low: V3, high: V3, holds: boolean, eye: P): Place[] {
  const middle = [(low[0] + high[0]) / 2, (low[1] + high[1]) / 2], half = [(high[0] - low[0]) / 2, (high[1] - low[1]) / 2];
  // A little in from the edge, so that a line of sight to it meets the part.
  const spot = (x: number, y: number, z = high[2]): V3 => [middle[0] + x * half[0] * 0.97, middle[1] + y * half[1] * 0.97, z];
  const round: V3[] = [spot(0, 0), ...[1, 0, -1].flatMap((y) => [0, 1, -1, 0.5, -0.5].filter((x) => x || y).map((x) => spot(x, y)))];
  const first: V3 = holds ? [middle[0], high[1], high[2]] : round[0], side = Math.abs(eye[0]) * half[1] > Math.abs(eye[1]) * half[0];
  return [{ at: first }, ...round.map((at) => ({ at })), { at: side ? spot(Math.sign(eye[0]), 0, low[2]) : spot(0, Math.sign(eye[1]), low[2]), under: true }];
}
