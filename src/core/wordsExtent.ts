export type Box = { x: number; y: number; width?: number; height?: number };

/** Whether this is a box, every side of it a number. */
export const isBox = (box?: Box | null): box is Required<Box> => !!box && [box.x, box.y, box.width, box.height].every(Number.isFinite);

/**
 * The box round some boxes or points (of none: x is Infinity), grown so that `words` (lineWords) reach no further than
 * `room` past it: the room a frame leaves round the notes.
 */
export function extent(boxes: Box[], words: Box[] = [], room = 40): Required<Box> {
  let x = Infinity, y = Infinity, x2 = -Infinity, y2 = -Infinity;
  const take = (list: Box[], by: number) => {
    for (const b of list) {
      x = Math.min(x, b.x + by); x2 = Math.max(x2, b.x + (b.width || 0) - by);
      y = Math.min(y, b.y + by); y2 = Math.max(y2, b.y + (b.height || 0) - by);
    }
  };
  take(boxes, 0);
  take(words, room);
  return { x, y, width: x2 - x, height: y2 - y };
}

/** A note's box as it is seen: turned by `angle` degrees about its middle. What is no number counts as 0. */
export function turnedBox(note: Partial<Box>, angle = 0): Required<Box> {
  const x = note.x || 0, y = note.y || 0, width = note.width || 0, height = note.height || 0;
  if (!angle) return { x, y, width, height };
  const turn = (angle * Math.PI) / 180, cos = Math.abs(Math.cos(turn)), sin = Math.abs(Math.sin(turn));
  const wide = width * cos + height * sin, high = width * sin + height * cos;
  return { x: x + (width - wide) / 2, y: y + (height - high) / 2, width: wide, height: high };
}

/** What each board draws round itself (its name and legend: workshops/boardChrome.ts), as `read` finds its box. */
export function chromeBoxes(slate: any, read: (chrome: any) => Box | null | undefined): Box[] {
  return [...(slate?.boardChromes ?? [])].flatMap((chrome: any) => {
    try {
      const box = read(chrome);
      return isBox(box) ? [box] : [];
    } catch {
      return [];
    }
  });
}

/**
 * The boxes of the words on the lines between these notes, as last drawn (nothing is measured). A line that curves round
 * beside its notes carries its words outside their box, where a fit or an export cut them off.
 */
export function lineWords(nodes: any[]): Required<Box>[] {
  return nodes.flatMap((node) => (node.connector?.getConnections?.() ?? []).flatMap((c: any) => {
    const chip = c.connectable?.labelBg;
    // (a line to a note that is not in the frame does not count; one with a loose end does)
    if (!chip || ![c.source, c.target].every((end) => !end?.connector || nodes.includes(end))) return [];
    const [x, y, width, height] = ["x", "y", "width", "height"].map((key) => +chip.attr(key));
    return width > 0 ? [{ x, y, width, height }] : [];
  }));
}
