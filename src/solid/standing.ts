/**
 * The body a note stands as, in the working view and in files: the one its drawing shows (pictured.ts), or the one somebody
 * chose. A flat figure stays a slab. Pure.
 *
 * A body stands inside its note's box: a cylinder is round, as wide as the short side, middle on middle. So from the top
 * it lies where the note lies in 2D, and nothing it stands beside is touched.
 */
import type { BodyKind } from "./body";
import { boxLoop, flattenLoop } from "./geom";
import type { Picture } from "./pictured";
import { noteBox, noteMatrix, placeAll } from "./profile";
import type { Loop, Region } from "./types";

/** Lying wider than this many times its height, a drawing keeps its outline: a round foot in it would be tiny. */
const WIDEST = 2.5;
/** The most a drawn cylinder is higher than wide. */
const TALLEST = 1.5;

/** Whether an outline is one figure that never turns inwards: a cylinder can stand for it. A gear's teeth and a star's points are the thing itself, and a word an older talk gave it does not take them away. */
const isPlain = ([one, ...more]: Region[]): boolean => !more.length && !one.holes.length && flattenLoop(one.outer, 0.5).every(([x, y], i, ring) => {
  const [a, b] = ring[(i + 1) % ring.length], [c, d] = ring[(i + 2) % ring.length];
  return (a - x) * (d - b) - (b - y) * (c - a) > -1;
});

/** The foot and the height of a note's body, or null where its outline stays. */
export function standingOf(options: Record<string, any>, kind: BodyKind, chosen: boolean, picture: Picture | undefined, outline: Region[]): { foot: Region[]; high: number; share?: number } | null {
  const { width: w, height: h } = noteBox(options), short = Math.min(w, h), r = short / 2, own = picture?.kind === kind ? picture.share : undefined;
  if (chosen ? kind === "cylinder" && own === undefined && !isPlain(outline) : w > WIDEST * h) return null;
  const outer: Loop = kind === "box" ? boxLoop(0, 0, w, h) : [r, -r].map((x) => ({ k: "A", a: [w / 2 + x, h / 2], b: [w / 2 - x, h / 2], c: [w / 2, h / 2], r, ccw: true }));
  return {
    share: own,
    foot: placeAll([{ outer, holes: [] }], noteMatrix(options)),
    // The drawing says how high it is: half its lid against half its width is the angle a cylinder is seen from.
    high: own === undefined ? short : kind === "box" ? h * (1 - own) : Math.min(TALLEST * w, (h * (1 - 2 * own)) / Math.sqrt(1 - Math.min(0.95, (2 * own * h) / w) ** 2)),
  };
}
