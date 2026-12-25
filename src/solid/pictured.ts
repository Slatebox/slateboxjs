/**
 * What body a drawing shows: the usual cylinder of a database, the box of a deployment node. It is known by the drawing's
 * own lines, never by a name, so saved slates, imports and described shapes have it too. Pure.
 */
import { isLid, type BodyKind } from "./body";
import { loopArea, loopBounds } from "./geom";
import type { Loop, P } from "./types";

/** share: half the height of a cylinder's lid, or where the front of a box begins, as a share of the drawing's height. */
export interface Picture { kind: BodyKind; share: number }

const near = (a: number, b: number) => Math.abs(a - b) < 0.02;

/** The loops of a path, and the box of all that it draws. */
export function pictureOf(all: Loop[], { min, max }: { min: P; max: P }): Picture | undefined {
  const w = max[0] - min[0], h = max[1] - min[1];
  // Each with its box and its area as shares of the drawing's, counted from its top left.
  const loops = all.map((loop) => {
    const own = loopBounds([loop])!, left = (own.min[0] - min[0]) / w, top = (own.min[1] - min[1]) / h, right = (own.max[0] - min[0]) / w, bottom = (own.max[1] - min[1]) / h, area = Math.abs(loopArea(loop)) / (w * h);
    return { left, top, right, bottom, area, filled: area / ((right - left) * (bottom - top)), quad: loop.length === 4 && loop.every((seg) => seg.k === "L") };
  });
  // Straight walls between the two halves of a lid: that is how much of its box a cylinder's outline fills. A bucket's is less.
  for (const { left, top, right, bottom, filled } of loops) {
    const share = (bottom - top) / 2;
    if (isLid(left, top, right, bottom, filled) && loops.some((one) => near(one.right - one.left, 1) && near(one.bottom - one.top, 1) && near(one.area, 1 - share * (2 - Math.PI / 2)))) return { kind: "cylinder", share };
  }
  // A box seen from a corner: its front below, at one side, and what is over it and beside it, which slant. They leave two corners free.
  const front = loops.find((one) => one.filled > 0.999 && near(one.bottom, 1) && near(one.left, 0) !== near(one.right, 1) && one.top > 0.05 && one.top < 0.5 && one.right - one.left > 0.5);
  return front && loops.length === 3 && loops.every((one) => one.quad && (one === front || (near(one.top, 0) && one.filled < 0.95)))
    && near(loops.reduce((sum, { area }) => sum + area, 0), 1 - (1 - front.right + front.left) * front.top) ? { kind: "box", share: front.top } : undefined;
}
