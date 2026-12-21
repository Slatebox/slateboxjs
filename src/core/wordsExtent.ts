/**
 * The words on a line can stand outside the box its notes make (a line that curves round beside them), where a fit or an
 * export framed on the notes cut them off. A frame grows for words only when they would pass the room it leaves round
 * the notes, so every other slate is framed as it always was.
 */
export type Box = { x: number; y: number; width: number; height: number };

/** The boxes of the words on the lines between these notes, as last drawn. Read from what is drawn; nothing is measured. */
export function lineWords(nodes: any[]): Box[] {
  const ids = new Set(nodes.map((node) => node.id));
  const boxes: Box[] = [];
  const seen = new Set<unknown>();
  for (const node of nodes) {
    for (const connection of node.connector?.getConnections?.() ?? []) {
      const chip = connection?.connectable?.labelBg?.node;
      if (!chip || seen.has(chip)) continue;
      seen.add(chip);
      const ends = [connection.source?.id, connection.target?.id];
      if (ends.some((id) => id !== undefined && !ids.has(id) && !`${id}`.startsWith("__free_"))) continue;
      const [x, y, width, height] = ["x", "y", "width", "height"].map((key) => Number(chip.getAttribute(key)));
      if ([x, y, width, height].every(Number.isFinite) && width > 0 && height > 0) boxes.push({ x, y, width, height });
    }
  }
  return boxes;
}

/** `box`, grown so that words reach no further than `room` past it. */
export function withWords(box: Box, words: Box[], room: number): Box {
  let [left, top, right, bottom] = [box.x, box.y, box.x + box.width, box.y + box.height];
  for (const w of words) {
    left = Math.min(left, w.x + room);
    top = Math.min(top, w.y + room);
    right = Math.max(right, w.x + w.width - room);
    bottom = Math.max(bottom, w.y + w.height - room);
  }
  return { x: left, y: top, width: right - left, height: bottom - top };
}
