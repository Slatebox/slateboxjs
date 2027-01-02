// The canvas by keyboard and by ear: what Keyboard.ts fetches once it listens, so the first load does not wait for it.

/** From here on `slate` keeps the keyboard's place, says an undo once, and marks the selected notes as such. */
export function keysAndEars(slate: any): void {
  if (!slate?.onSelectionChange || slate._destroyed || slate.holdFocus) return;
  slate.holdFocus = () => holdFocus(slate);
  slate.tabFromLeft = (back: boolean) => tabFromLeft(slate, back);
  slate.onUndoRedo((_: unknown, outcome?: { action: string; done: boolean }) => {
    if (outcome?.done) slate.announce(outcome.action === "undo" ? "Undone." : "Redone.");
  });
  const mark = (selected: any[]) => {
    const chosen = new Set<Element>(selected.map((node) => node.svgGroup?.node));
    for (const el of slate.canvas.node.querySelectorAll("[data-node-id][aria-pressed]")) if (!chosen.has(el)) el.removeAttribute("aria-pressed");
    for (const el of chosen) el?.setAttribute("aria-pressed", "true");
    // (one selected as it comes is not drawn yet)
    for (const node of selected) if (!node.svgGroup?.node) node.ready?.then(() => mark(slate.getSelectedNodes()), () => {});
  };
  slate.onSelectionChange(mark);
  mark(slate.getSelectedNodes());
}

/** The "?" key: the keys in the console, and said to who listens. */
export function sayKeys(slate: any): void {
  console.log(
    "SlateboxJS Keyboard Shortcuts:\n" +
    "  Delete/Backspace — remove selected\n" +
    "  Ctrl+Z — undo\n" +
    "  Ctrl+Shift+Z or Ctrl+Y — redo\n" +
    "  Ctrl+A — select all\n" +
    "  Ctrl+C / Ctrl+V — copy / paste\n" +
    "  Ctrl+D — duplicate\n" +
    "  Ctrl+] / Ctrl+[ — bring to front / send to back\n" +
    "  Escape — deselect\n" +
    "  Arrow keys — nudge selected (Shift = larger step)\n" +
    "  Tab — focus next node\n" +
    "  Enter/Space — select focused node\n" +
    "  ? — show this help"
  );
  slate.announce?.("Keys: Tab to the next note, Enter to select it and again to write in it, arrows to move it, Delete to remove it, Control or Command and Z to undo.");
}

/** The note the focus was on when it went, and its neighbors in the tab order then (ids). */
export interface FocusLeft { id: string; after?: string; before?: string }

const ID = "data-node-id";
const beside = (group: Element, way: "nextElementSibling" | "previousElementSibling"): string | undefined => {
  let at = group[way];
  while (at && !(at.hasAttribute(ID) && at.getAttribute("tabindex") === "0")) at = at[way];
  return at?.getAttribute(ID) ?? undefined;
};

/**
 * The focus when the note it is on goes or is drawn again: a delete, an undo or a load, one's own or a colleague's. Call
 * this before, and what it returns after. The focus is then on that note where the slate has it (again), else on the
 * canvas, never on the page behind, where a screen reader begins anew. A focus that is anywhere else stays there.
 */
function holdFocus(slate: any): () => void {
  const canvas = slate?.canvas?.node, at = typeof document === "undefined" ? null : document.activeElement;
  const left: FocusLeft | null = at && at === canvas ? slate.focusLeft ?? null : null;
  if (slate) slate.focusLeft = left;
  if (!at || !canvas || !slate.element?.contains?.(at)) return () => {};
  // (a handle of the selected note, or the field its words are typed in, lies outside the note's own group)
  const chosen = slate.selectedNodes?.length === 1 ? slate.selectedNodes[0].svgGroup?.node : null;
  const group: Element | null = at === canvas ? null : at.closest(`[${ID}]`) ?? chosen;
  const id = group?.getAttribute(ID);
  const place = left ?? (group && id ? { id, after: beside(group, "nextElementSibling"), before: beside(group, "previousElementSibling") } : null);
  return () => {
    const now = document.activeElement;
    if ((now !== document.body && now !== canvas) || (at !== canvas && at.isConnected)) return;
    slate.focusLeft = null;
    if (place && focusNote(slate, place.id)) return;
    canvas.focus?.({ preventScroll: true });
    slate.focusLeft = place;
  };
}

/** Tab on the canvas just after that: on to the note beside the one that went, as the browser itself would. */
function tabFromLeft(slate: any, back: boolean): boolean {
  const left: FocusLeft | null = document.activeElement === slate?.canvas?.node ? slate.focusLeft : null;
  if (!left) return false;
  slate.focusLeft = null;
  return focusNote(slate, back ? left.before : left.after);
}

function focusNote(slate: any, id?: string): boolean {
  const group = id && slate.nodes?.one?.(id)?.svgGroup?.node;
  if (!group) return false;
  group.focus({ preventScroll: true });
  return document.activeElement === group;
}
