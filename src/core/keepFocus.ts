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
export function holdFocus(slate: any): () => void {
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
export function tabFromLeft(slate: any, back: boolean): boolean {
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
