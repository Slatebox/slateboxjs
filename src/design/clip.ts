/**
 * Where a page's edge cuts a note on it. No DOM.
 *
 * Each note that crosses its page's edge is clipped on its own group; the notes stay children of the canvas root, so the
 * order, the lines and the view cull know nothing of it. The clip is the page's box carried back into the space the note
 * is drawn in, so it stands still while the note moves or turns.
 */
import type { Frame, Point } from "./along";
import { rules } from "./rules";

type Options = Record<string, any>;

/** How far a note's drawing reaches past its box: half its border, and the room a shadow or a glow takes. */
const spill = (options: Options) =>
  (Number(options.borderWidth) || 0) / 2 + ((options.elevation && options.elevation !== "e0") || options.glow || options.filters?.vect ? 60 : 0);

/** A hair of difference that comes from turning a box and back. */
const HAIR = 0.01;
const reaches = (frame: Frame, points: Point[]) => {
  const box = rules.boundsOf(points.map((point) => rules.into(frame, point)));
  return box.r > HAIR && box.l < frame.width - HAIR && box.b > HAIR && box.t < frame.height - HAIR;
};
/** Whether two boxes, turned or not, have any of the slate in common: neither has a side with the other wholly past it. */
export const meets = (one: Options, other: Options) => {
  const a = rules.frameOf(one), b = rules.frameOf(other);
  return reaches(a, rules.cornersOf(b)) && reaches(b, rules.cornersOf(a));
};

/**
 * Whether the page's edge cuts this note. One that lies wholly on the page needs no cut, and one that no longer touches
 * its page is drawn whole, so nothing can vanish.
 */
export function isCut(note: Options, page: Options): boolean {
  const on = rules.frameOf(page), box = rules.boundsOf(rules.cornersOf(rules.frameOf(note), spill(note)).map((point) => rules.into(on, point)));
  const within = box.l >= -HAIR && box.t >= -HAIR && box.r <= on.width + HAIR && box.b <= on.height + HAIR;
  return !within && meets(note, page);
}

/** The frame a note's group is drawn in now, from the transform the engine wrote on it (Node.applyPositionAndRotation). */
export function drawnIn(transform: string | null): Frame {
  const [x = 0, y = 0, angle = 0, cx = 0, cy = 0] = (transform?.match(/-?[\d.]+(?:e[-+]?\d+)?/gi) ?? []).map(Number);
  return { x, y, angle, width: cx * 2, height: cy * 2 };
}

const short = (n: number) => String(Math.round(n * 1000) / 1000);
/** The page's box as a path in that frame. */
export const cutPath = (frame: Frame, page: Options) => `M${rules.cornersOf(rules.frameOf(page)).map((corner) => rules.into(frame, corner).map(short).join(" ")).join("L")}Z`;
