/**
 * Where the lines sit in the canvas's paint order (owner bug 2026-11-30: opening a slate drew the
 * connecting lines over the notes).
 *
 * The canvas paints, back to front:
 *
 *   background (grid) → frames → lines → notes, pictures and board cards → handles and other chrome
 *
 * Lines live in one group (slate.linesContainer: paths, hit areas, labels; an arrowhead is a marker
 * the path paints with). Notes are groups of their own on the canvas root, in the slate's list
 * order. The lines group is made lazily, when the first line is drawn, and a slate loads its notes
 * first and its lines after them, so on every load the group was appended after every note and
 * painted over them. This keeps the group in its place instead.
 *
 * A frame is a note at the back of the canvas that holds another note drawn above it (a board's
 * lane, a note sent behind others to frame them, an agent's background note): the lines paint over
 * frames, so a line between two cards in a lane stays visible, and under everything else. Frames are
 * the run of notes before the first note that holds nothing above it; a note that frames others but
 * sits higher than that note paints over the lines like any other note.
 *
 * A note's own decorations do not make it a frame (owner bug 2026-12-02: Living architecture drew its
 * lines through the App server box and the Keycloak octagon). A decoration is a note in the same group
 * that no line reaches: a part's icon, the rows of a legend card. A part drawn with its icon after it
 * held that icon, so every part counted as a frame and the lines painted over all of them. A note in
 * the same group that a line reaches (a card in a grouped lane) still makes its holder a frame, so that
 * line stays visible.
 *
 * The handles (a line's end handles, the plug dots, the selection's outline) live in their own groups
 * after the notes and stay on top.
 */

/** A note as the paint order reads it: its box, its group and whether a line reaches it. */
export interface LineLayerBox {
  /** Its box in canvas units (rotation aside). */
  x: number;
  y: number;
  width: number;
  height: number;
  /** The note's group, if any (options.groupId). */
  groupId?: string;
  /** Whether a line starts or ends at the note. */
  linked?: boolean;
}

export interface LineLayerNote extends LineLayerBox {
  /** The note's group on the canvas root. */
  element: Element;
}

/** A note in the outer note's own group that no line reaches: drawn on it, not framed by it. */
const decorates = (outer: LineLayerBox, inner: LineLayerBox): boolean =>
  Boolean(outer.groupId) && inner.groupId === outer.groupId && !inner.linked;

const holds = (outer: LineLayerBox, inner: LineLayerBox): boolean =>
  outer !== inner &&
  !decorates(outer, inner) &&
  outer.width * outer.height > inner.width * inner.height &&
  outer.x <= inner.x &&
  outer.y <= inner.y &&
  outer.x + outer.width >= inner.x + inner.width &&
  outer.y + outer.height >= inner.y + inner.height;

/**
 * The note the lines must sit just under: the first note in paint order that is not a frame (holds
 * no note drawn after it, its own decorations aside). Null when there is none (no notes, or only frames): the lines then go
 * after the last note. Pure (boxes in, a note out): a picture drawn without a canvas (core/slateLines.ts)
 * paints its lines in the same place.
 */
export function firstNoteOverLines<T extends LineLayerBox>(notes: T[]): T | null {
  for (let i = 0; i < notes.length; i++) {
    let frame = false;
    for (let j = i + 1; j < notes.length && !frame; j++) frame = holds(notes[i], notes[j]);
    if (!frame) return notes[i];
  }
  return null;
}

/**
 * Put the lines group in its place among the canvas root's children. `notes` are the notes on the
 * root, in any order (they are read in paint order here). Moves nothing when it is already in place
 * (a group in between that is not a note, such as a board's layer, can stay between). Returns
 * whether it moved.
 */
export function settleLineLayer(root: Element, lines: Element, notes: LineLayerNote[]): boolean {
  if (lines.parentNode !== root) return false;
  const byElement = new Map<Element, LineLayerNote>();
  for (const note of notes) if (note.element.parentNode === root) byElement.set(note.element, note);
  const ordered: LineLayerNote[] = [];
  for (const child of Array.from(root.children)) {
    const note = byElement.get(child);
    if (note) ordered.push(note);
  }
  const over = firstNoteOverLines(ordered);
  const under = over ? ordered.slice(0, ordered.indexOf(over)) : ordered;
  const last = under[under.length - 1] ?? null;
  // In place: after every note under the lines and before the first note over them.
  const position = (el: Element) => Array.prototype.indexOf.call(root.children, el) as number;
  const at = position(lines);
  const okAfter = !last || position(last.element) < at;
  const okBefore = !over || at < position(over.element);
  if (okAfter && okBefore) return false;
  if (over) root.insertBefore(lines, over.element);
  else root.insertBefore(lines, last ? last.element.nextSibling : root.firstChild);
  return true;
}
