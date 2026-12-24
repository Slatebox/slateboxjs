/**
 * A frame stays behind the notes it holds (owner bug 2026-12-03: dragging the "verify" frame on a
 * Living architecture slate raised it over the routes it held, which then could not be seen or
 * clicked).
 *
 * A frame is a note that wholly holds another, smaller note: a lane, a group box, a note sent behind
 * others to frame them, a part with its icon on it. Whatever moved last, the holder paints first.
 * The rule is pure geometry, read the same way everywhere (the line layer, lineLayer.ts, and the
 * Mermaid export, which reads a frame as a note that wholly holds later notes), so the stored order
 * and the drawing agree with what a reader of the slate sees.
 *
 * Every other note keeps its place: only a holder that sits above a note it holds moves, to just
 * before the first such note. Containment is strict on area, so it never loops.
 */

/** A note's box in canvas units (rotation aside, as the line layer reads it). */
export interface FrameBox {
  x: number;
  y: number;
  width: number;
  height: number;
  id?: string;
  /** The page of a design this note is on (design/pages.ts): it is in front of that page, and in the order it was stacked in with the others there. */
  pageId?: string | false;
}

/** Whether `outer` wholly holds `inner` (and is larger, so two equal boxes never hold each other). */
export const holdsBox = (outer: FrameBox, inner: FrameBox): boolean =>
  outer !== inner &&
  (!outer.pageId || outer.pageId !== inner.pageId) &&
  outer.width * outer.height > inner.width * inner.height &&
  outer.x <= inner.x &&
  outer.y <= inner.y &&
  outer.x + outer.width >= inner.x + inner.width &&
  outer.y + outer.height >= inner.y + inner.height;

/**
 * The notes in paint order (back first) with every frame behind every note it holds. Returns the
 * same array when nothing has to move. Stable: notes that hold nothing above them keep their order.
 */
export function framesBehind<T extends FrameBox>(notes: T[]): T[] {
  const out: T[] = [];
  let moved = false;
  for (const note of notes) {
    // Before the first note already placed that it holds; at the end when it holds none of them. Never before its page.
    let at = out.length;
    for (let i = note.pageId ? out.findIndex((other) => other.id === note.pageId) + 1 : 0; i < out.length; i++) {
      if (holdsBox(note, out[i]) || (note.id && out[i].pageId === note.id)) {
        at = i;
        break;
      }
    }
    if (at < out.length) moved = true;
    out.splice(at, 0, note);
  }
  return moved ? out : notes;
}

/** A note on the canvas: its box and its group on the canvas root. */
export interface FrameLayerNote extends FrameBox {
  element: Element;
}

/**
 * Put the notes' groups on the canvas root in frames-behind order, in the places notes hold now:
 * anything between them that is not a note (the lines, a board's layer, the handles) stays where it
 * is. `notes` may come in any order: the drawing's own order is read here. Returns whether any moved.
 */
export function settleFrameLayer(root: Element, notes: FrameLayerNote[]): boolean {
  const byElement = new Map<Element, FrameLayerNote>();
  for (const note of notes) if (note.element.parentNode === root) byElement.set(note.element, note);
  const drawn: FrameLayerNote[] = [];
  for (const child of Array.from(root.children)) {
    const note = byElement.get(child);
    if (note) drawn.push(note);
  }
  const wanted = framesBehind(drawn);
  if (wanted === drawn) return false;
  // Only the frames that must go back move, each to just before the note now in its place: every
  // other note stays in the document where it is (a note being pressed keeps its press and focus).
  const now = drawn.slice();
  for (let i = 0; i < wanted.length; i++) {
    if (now[i] === wanted[i]) continue;
    root.insertBefore(wanted[i].element, now[i].element);
    now.splice(now.indexOf(wanted[i]), 1);
    now.splice(i, 0, wanted[i]);
  }
  return true;
}
