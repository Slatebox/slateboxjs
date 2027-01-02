// The canvas by keyboard and by ear: what Keyboard.ts fetches once it listens, so the first load does not wait for it.
import type { LineToolResult } from "./LineTool";

/** From here on `slate` keeps the keyboard's place, says an undo once, and marks the selected notes as such. */
export function keysAndEars(slate: any): void {
  if (!slate?.onSelectionChange || slate._destroyed || slate.holdFocus) return;
  slate.holdFocus = () => holdFocus(slate);
  slate.tabFromLeft = (back: boolean) => tabFromLeft(slate, back);
  slate.onAnotherNote = (target: Element) => onAnotherNote(slate, target);
  slate.lineByKeys = () => lineByKeys(slate, slate._lineTool);
  slate.onUndoRedo((_: unknown, outcome?: { action: string; done: boolean }) => {
    if (outcome?.done) slate.announce(outcome.action === "undo" ? "Undone." : "Redone.");
  });
  focusOrder(slate);
  copiesTakeFocus(slate);
  const mark = (selected: any[]) => {
    if (!selected.length) slate.chosenAtFocus?.clear();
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

const noteAt = (el: any): string | null => el?.closest?.(`[${ID}]`)?.getAttribute(ID) ?? null;

/** Keeps which notes were selected as the focus came to a note: one that isn't among them was chosen after that. */
function focusOrder(slate: any): void {
  let away: EventTarget | null = null;
  const canvas: Element = slate.canvas.node;
  // (the window left: its note is the active element still, and gets the focus again when the window does)
  canvas.addEventListener("focusout", (e) => { away = document.activeElement === e.target ? e.target : null; });
  canvas.addEventListener("focusin", (e) => {
    if (e.target !== away && noteAt(e.target)) slate.chosenAtFocus = new Set(slate.getSelectedNodes().map((node: any) => node.id));
    away = null;
  });
}

/** Whether the keys come from a note that isn't selected, and the focus came to it after the last choice. */
function onAnotherNote(slate: any, target: Element): boolean {
  const id = noteAt(target), selected: any[] = slate.getSelectedNodes();
  return !!id && selected.every((node) => node.id !== id && slate.chosenAtFocus?.has(node.id));
}

/** Paste and Duplicate: a focus on the note that was copied, or on the copy before, goes on to the copy. */
function copiesTakeFocus(slate: any): void {
  const from = new Map<string, string>(), add = slate.addCopies.bind(slate);
  slate.addCopies = (sources: any[], ...rest: any[]) => {
    const on = document.activeElement, id = noteAt(on);
    const made: any[] = add(sources, ...rest);
    if (made.length !== sources.length) return made;
    const copyOf = (source?: string | null) => made[sources.findIndex((one) => one.id === source)];
    const copy = copyOf(id) ?? copyOf(from.get(id!));
    made.forEach((node, i) => from.set(node.id, sources[i].id));
    // (once they are drawn and selected)
    if (copy) Promise.all(made.map((node) => node.ready)).then(() => { if (document.activeElement === on) focusNote(slate, copy.id); }, () => {});
    return made;
  };
}

/** The line tool while it draws (LineTool.ts). */
interface LineByHand { nodeId: string; cancel(): void; finish(result: LineToolResult): void }

/** A line being drawn from a note, by keyboard: Enter or Space on another note joins them, and that is said once. */
function lineByKeys(slate: any, tool: LineByHand): void {
  const node = slate.nodes.one(tool.nodeId), name = (one: any) => one.options.text || "(unnamed)";
  const key = (e: KeyboardEvent) => {
    if (slate._lineTool !== tool) return window.removeEventListener("keydown", key, true);
    const at = e.target as Element;
    // (a button beside the canvas, or a field on it, keeps its keys)
    if (!slate.element.contains(at) || at.closest("input,textarea,[contenteditable=true]")) return;
    // Tab is the browser's now: on to the next note, not to the lines of the one selected (Keyboard.ts).
    if (e.key === "Tab") return e.stopPropagation();
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    e.stopPropagation();
    if (e.repeat) return; // (the key that began the line, still held)
    const note = slate.nodes.one(at.closest(`[${ID}]`)?.getAttribute(ID));
    if (note === node || slate.nodes.one(tool.nodeId) !== node) return tool.cancel();
    if (!note) return;
    if (slate.capabilitiesOf?.(note)?.canConnect === false) return slate.announce("This note takes no lines");
    const line = node.relationships.addAssociation(note);
    if (!node.relationships.hasAssociationId(line?.id)) return tool.cancel();
    // (the line is selected, and the note it starts from with it: that is not said as well)
    slate.withoutAnnouncements(() => tool.finish({ result: "connected", associationId: line.id, nodeId: node.id }));
    slate.announce(`Line from ${name(node)} to ${name(note)}`);
  };
  window.addEventListener("keydown", key, true);
  // Begun by keyboard, from a button beside the canvas: the keyboard is on the note then, and the others are a Tab away.
  const at = document.activeElement;
  if (at && at !== document.body && !slate.element?.contains(at) && at.matches(":focus-visible")) focusNote(slate, tool.nodeId);
}
