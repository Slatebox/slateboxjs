// The canvas by keyboard and by ear: what Keyboard.ts fetches once it listens, so the first load does not wait for it.
import type { LineToolResult } from "./LineTool";

/** The note the focus was on when it went, and the notes after and before it in the tab order then (ids). */
export interface FocusLeft { id: string; beside: (string | undefined)[] }
/** The line tool while it draws (LineTool.ts). */
interface LineByHand { nodeId: string; cancel(): void; finish(result: LineToolResult): void }

const ID = "data-node-id";
const focused = (): any => document.activeElement;
/** The note an element lies in. */
const noteAt = (el: any): string | undefined => el?.closest?.(`[${ID}]`)?.getAttribute(ID);

/** From here on `slate` keeps the keyboard's place, says an undo once, and marks the selected notes as such. */
export function keysAndEars(slate: any): void {
  if (!slate?.onSelectionChange || slate._destroyed || slate.holdFocus) return;
  const canvas: HTMLElement = slate.canvas.node;
  const inside = (el: any): boolean => slate.element?.contains(el);
  const selection = (): any[] => slate.getSelectedNodes(), ids = (nodes: any[]): string[] => nodes.map((node) => node.id);
  const note = (id?: string): any => slate.nodes?.one(id);
  const focusNote = (id?: string): boolean => {
    const group = note(id)?.svgGroup?.node;
    group?.focus({ preventScroll: true });
    return focused() === group;
  };

  /**
   * The focus when the note it is on goes or is drawn again: a delete, an undo or a load, one's own or a colleague's. Call
   * this before, and what it returns after. The focus is then on that note where the slate has it (again), else on the
   * canvas, never on the page behind, where a screen reader begins anew. A focus that is anywhere else stays there.
   */
  slate.holdFocus = () => {
    const at = focused(), onCanvas = at === canvas;
    let place: FocusLeft | null = slate.focusLeft = onCanvas ? slate.focusLeft : null;
    if (!inside(at)) return () => {};
    if (!onCanvas) {
      // (a handle of the selected note, or the field its words are typed in, lies outside the note's own group)
      const chosen = ids(selection()), id = noteAt(at) ?? (chosen[1] ? undefined : chosen[0]), group: Element | undefined = note(id)?.svgGroup?.node;
      if (id && group) place = { id, beside: (["nextElementSibling", "previousElementSibling"] as const).map((way) => {
        let next = group[way];
        while (next && !next.matches(`[${ID}][tabindex="0"]`)) next = next[way];
        return noteAt(next);
      }) };
    }
    return () => {
      const now = focused();
      if ((now !== document.body && now !== canvas) || (!onCanvas && at.isConnected)) return;
      slate.focusLeft = null;
      if (focusNote(place?.id)) return;
      canvas.focus({ preventScroll: true });
      slate.focusLeft = place;
    };
  };

  /** Tab on the canvas just after that: on to the note beside the one that went, as the browser itself would. */
  slate.tabFromLeft = (back: boolean): boolean => {
    const left = slate.focusLeft;
    slate.focusLeft = null;
    return focused() === canvas && !!left && focusNote(left.beside[+back]);
  };

  // Which notes were selected as the focus came to a note: one that isn't among them was chosen after that.
  let before = new Set<string>(), away: EventTarget | null = null;
  // (the window left: its note is the active element still, and gets the focus again when the window does)
  canvas.addEventListener("focusout", ({ target }) => { away = focused() === target ? target : null; });
  canvas.addEventListener("focusin", ({ target }) => {
    if (target !== away && noteAt(target)) before = new Set(ids(selection()));
    away = null;
  });
  /** Whether the keys come from a note that isn't selected, and the focus came to it after the last choice. */
  slate.onAnotherNote = (target: Element): boolean => {
    const id = noteAt(target);
    return !!id && ids(selection()).every((one) => one !== id && before.has(one));
  };

  // Paste and Duplicate: a focus on the note that was copied, or on the copy before, goes on to the copy.
  const from = new Map<string, string>(), add = slate.addCopies.bind(slate);
  slate.addCopies = (sources: any[], ...rest: any[]) => {
    const on = focused(), id = noteAt(on), made: any[] = add(sources, ...rest);
    if (made.length !== sources.length) return made;
    const copyOf = (source?: string) => made.find((_, i) => sources[i].id === source);
    const copy = copyOf(id) ?? copyOf(from.get(id!));
    made.forEach((node, i) => from.set(node.id, sources[i].id));
    // (once it is drawn)
    copy?.ready.then(() => { if (focused() === on) focusNote(copy.id); }, () => {});
    return made;
  };

  /** A line being drawn from a note, by keyboard: Enter or Space on another note joins them, and that is said once. */
  slate.lineByKeys = () => {
    const tool: LineByHand = slate._lineTool, node = note(tool.nodeId);
    const name = (one: any) => one.options.text || "(unnamed)";
    const key = (e: KeyboardEvent) => {
      if (slate._lineTool !== tool) return window.removeEventListener("keydown", key, true);
      const at = e.target as Element;
      // (a button beside the canvas, or a field on it, keeps its keys)
      if (!inside(at) || at.closest("input,textarea,[contenteditable=true]")) return;
      const tab = e.key === "Tab";
      if (!tab && e.key !== "Enter" && e.key !== " ") return;
      // Tab is the browser's now: on to the next note, not to the lines of the one selected (Keyboard.ts).
      e.stopPropagation();
      if (tab) return;
      e.preventDefault();
      if (e.repeat) return; // (the key that began the line, still held)
      const other = note(noteAt(at));
      if (other === node || note(tool.nodeId) !== node) return tool.cancel();
      if (!other) return;
      if (slate.capabilitiesOf(other).canConnect === false) return slate.announce("This note takes no lines");
      const line = node.relationships.addAssociation(other);
      if (!node.relationships.hasAssociationId(line?.id)) return tool.cancel();
      // (the line is selected, and the note it starts from with it: that is not said as well)
      slate.withoutAnnouncements(() => tool.finish({ result: "connected", associationId: line.id, nodeId: node.id }));
      slate.announce(`Line from ${name(node)} to ${name(other)}`);
    };
    window.addEventListener("keydown", key, true);
    // Begun by keyboard, from a button beside the canvas: the keyboard is on the note then, and the others are a Tab away.
    const at = focused();
    if (!inside(at) && at?.matches(":focus-visible")) focusNote(tool.nodeId);
  };

  slate.onUndoRedo((_: unknown, outcome?: { action: string; done: boolean }) => {
    if (outcome?.done) slate.announce(outcome.action === "undo" ? "Undone." : "Redone.");
  });
  const mark = (selected: any[]) => {
    before = new Set(ids(selected).filter((id) => before.has(id))); // (let go and chosen again is chosen anew)
    const chosen = new Set<Element>();
    for (const { svgGroup, ready } of selected) {
      if (svgGroup?.node) chosen.add(svgGroup.node);
      else ready?.then(() => mark(selection()), () => {}); // (one selected as it comes is not drawn yet)
    }
    for (const el of canvas.querySelectorAll(`[${ID}]`)) chosen.has(el) ? el.setAttribute("aria-pressed", "true") : el.removeAttribute("aria-pressed");
  };
  slate.onSelectionChange(mark);
  mark(selection());
}
