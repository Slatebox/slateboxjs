/**
 * freshNote.ts: a note just made for an edit, left with Escape and nothing in it, goes away and leaves no undo step.
 * A chunk of its own, fetched as such a note opens (Editor.startInline): a page that only shows slates never loads it.
 */
import type { InlineStart } from "./Editor";
import type { Node } from "./Node";

/** The ids of the lines on a note, from it or to it (a line is kept only by the note it starts from). */
const linesOf = (node: Node): string[] => {
  const ids: string[] = [];
  for (const other of ((node.slate as any)?.nodes?.allNodes ?? []) as any[]) {
    for (const line of other?.relationships?.getAssociations?.() ?? []) {
      if (line.parentId === node.id || line.childId === node.id) ids.push(String(line.id));
    }
  }
  return ids;
};

/**
 * The lines the new note was made with. When this code took more than a second to come, a line may be someone else's
 * already: none is taken for its own then, and a note with a line stays.
 */
export function openedFresh(node: Node, since: InlineStart): void {
  since.lines ??= Date.now() - since.fresh! < 1000 ? linesOf(node) : [];
}

/** Escape on the empty note: it goes, unless someone else has written in it or drawn a line to it meanwhile. */
export function leftFresh(node: Node, since: InlineStart, returnFocus: boolean): void {
  const slate = node.slate as any;
  // This code may only just have come: the note may be gone, or open again.
  if (!slate || node.editor?.isInlineEditing?.() || (node.options.text || "").trim() || slate.governanceOf?.(node)) return;
  if (linesOf(node).some((id) => !since.lines?.includes(id))) return;
  const at = document.activeElement;
  const focus = returnFocus && (!at || at === document.body || Boolean((node.svgGroup as any)?.node?.contains?.(at)));
  if (!slate.removeNode?.(node.id)) return;
  if (slate.undoRedo) forgetUnused(slate.undoRedo, node.id);
  try {
    if (focus) slate.canvas?.node?.focus?.({ preventScroll: true });
  } catch {
    /* headless */
  }
}

/**
 * A note was made and taken away again unused: neither is a step, so undo goes to what this person did before.
 * Steps are only forgotten when nothing else changed meanwhile. `undoRedo`: the slate's UndoRedo.
 */
export function forgetUnused(undoRedo: any, id: string): void {
  if (!undoRedo.options?.enabled || !undoRedo.slate) return;
  undoRedo.flushPending();
  const { undoStack, undoHost, undoSteps, undoTouched } = undoRedo;
  const top = undoStack.length - 1;
  const between = (list: any[]) => [list[at], list[top]];
  let at = top - 1;
  while (at >= 0 && undoStack[at]?.nodes?.some((node: any) => node?.options?.id === id)) at -= 1;
  if (at < 0 || undoSteps.slice(at + 1).some(Boolean) || !undoRedo.sameAsBefore.call({ undoStack: between(undoStack), undoHost: between(undoHost) }, 1)) return;
  for (const list of [undoStack, undoHost, undoSteps, undoTouched]) list.length = at + 1;
  undoRedo.notify();
}
