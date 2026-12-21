/**
 * freshNote.ts: a note just made for an edit, left with Escape and nothing in it, goes away and leaves no undo step.
 * A chunk of its own, fetched as such a note opens (Editor.startInline): a page that only shows slates never loads it.
 */
import type { InlineStart } from "./Editor";
import type { Node } from "./Node";

/** The lines on a note, from it or to it (a line is kept only by the note it starts from): each one's id and other note. */
const linesOf = (node: Node): Array<{ id: string; to: string }> => {
  const lines: Array<{ id: string; to: string }> = [];
  for (const other of ((node.slate as any)?.nodes?.allNodes ?? []) as any[]) {
    for (const line of other?.relationships?.getAssociations?.() ?? []) {
      if (line.parentId === node.id) lines.push({ id: String(line.id), to: line.childId });
      else if (line.childId === node.id) lines.push({ id: String(line.id), to: line.parentId });
    }
  }
  return lines;
};

/**
 * The lines the new note was made with. When this code took more than a second to come, a line may be someone else's
 * already: none is taken for its own then, and a note with a line stays.
 */
export function openedFresh(node: Node, since: InlineStart): void {
  since.lines ??= Date.now() - since.fresh! < 1000 ? linesOf(node).map((line) => line.id) : [];
}

/**
 * Escape on the empty note, just now: it goes, unless someone else has written in it or drawn a line to it meanwhile.
 * The note it was made from is selected again, and a keyboard user is back on it (on the canvas, when there was none).
 */
export function leftFresh(node: Node, since: InlineStart, returnFocus: boolean): void {
  const slate = node.slate as any;
  if (!slate || (node.options.text || "").trim() || slate.governanceOf?.(node)) return;
  const lines = linesOf(node);
  if (lines.some((line) => !since.lines?.includes(line.id))) return;
  if (!slate.removeNode?.(node.id)) return;
  if (slate.undoRedo) forgetUnused(slate.undoRedo, node.id);
  const from = lines.length ? slate.nodes?.one?.(lines[0].to) : null;
  if (from) slate.selectNodes?.([from]);
  try {
    if (returnFocus) (from?.svgGroup ?? slate.canvas)?.node?.focus?.({ preventScroll: true });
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
