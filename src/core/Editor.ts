/**
 * Editor.ts - Text editing integration for nodes
 *
 * Following the isolated class pattern:
 * - Constructor takes node
 * - Has set(), get() methods
 * - Manages text content, font, alignment, and auto text offset
 */

import { threw } from "./DragPolicy";
import { drawnFamily, loadFont } from "./FontLoader";
import type { Node } from "./Node";
import { contentNow } from "../design/link";
import { hearIn } from "./hearIn";

/** How an inline edit opens. With no options it is the rename gesture: all text selected. */
export interface InlineEditOptions {
  /**
   * "all" (default) selects the existing text so typing replaces it.
   * "end" keeps the text and puts the caret after it, so typing appends.
   */
  caret?: "all" | "end";
  /** Text appended as the edit opens: the key press that started a type-to-edit. */
  insert?: string;
  /** A key that is physically down as the edit opens and should keep auto-repeating into it. */
  heldKey?: string;
  /** Focus without letting the browser scroll (the caller has already put the note in view). */
  preventScroll?: boolean;
  /**
   * The editor's starting text, in place of the note's own text (and `insert`): a
   * draft carried across a load that replaced the note (see {@link draft}).
   */
  text?: string;
  /** Where the caret or selection goes, as offsets into the text. Overrides `caret`. */
  selection?: { start: number; end: number };
  /**
   * Whether Enter/Escape hand keyboard focus back to the note. Defaults to true only
   * when the note itself had focus as the edit opened, so pointer edits leave focus
   * where it was.
   */
  returnFocus?: boolean;
  /** The note was just made for this edit: left with Escape and nothing in it, it goes away. */
  fresh?: boolean;
  /** What the edit started from, when a draft is opened again (see {@link draft}). */
  since?: InlineStart;
}

/**
 * The note as an edit found it. Someone else may change the note while the box is open: the edit saves
 * only what was typed since, and a new note is taken away only while nobody else has used it.
 */
export interface InlineStart {
  text: string;
  /** When a note made for this edit was opened (InlineEditOptions.fresh). */
  fresh?: number;
  /** The lines such a note was made with (freshNote.ts). */
  lines?: string[];
}

/** An inline edit in progress: what has been typed so far and where the caret is. */
export interface InlineDraft {
  text: string;
  selection: { start: number; end: number } | null;
  returnFocus: boolean;
  since: InlineStart;
}

/** The words in the editing box; the last line's own break is no word. */
const wordsIn = (div: HTMLElement): string => (div.innerText || div.textContent || "").replace(/\n+$/, "");

// The code that takes an unused new note away (freshNote.ts), fetched the first time one opens. Escape never waits for
// it: a note taken away later could hold someone's words by then, so without it the note stays.
type FreshNote = typeof import("./freshNote");
let freshNote: FreshNote | undefined;

/**
 * Where the inline editor's text sits in the note: the note's own alignment (Left, Centre, Right;
 * Top, Middle, Bottom), as the drawn text has it, so it stays put while it is edited.
 */
export function inlineEditorAlignment(options: { textXAlign?: string; textYAlign?: string }): string[] {
  const x = options.textXAlign === "left" ? "left" : options.textXAlign === "right" ? "right" : "center";
  const flex = (side?: string) => (side === "left" || side === "top" ? "flex-start" : side === "right" || side === "bottom" ? "flex-end" : "center");
  return [
    "display:flex",
    `justify-content:${flex(x)}`,
    `align-items:${flex(options.textYAlign)}`,
    `text-align:${x}`,
  ];
}

/**
 * The words a governed note shows only to invite writing, while it shows exactly them: its policy's
 * placeholderOf (DragPolicy). Null for an ordinary note, or once the note holds words of its own.
 */
function inlinePlaceholderOf(node: Node): string | null {
  try {
    const governance = (node.slate as any)?.governanceOf?.(node);
    const words = governance?.policy?.placeholderOf?.(node);
    return words && words === node.options.text ? words : null;
  } catch {
    return null;
  }
}

export class Editor {
  private node: Node;
  private _inlineFO: SVGForeignObjectElement | null = null;
  private _inlineDiv: HTMLDivElement | null = null;
  /** What a draft carries besides its words (see {@link draft}). */
  private _kept!: Pick<InlineDraft, "returnFocus" | "since">;
  /** Stops listening for a press elsewhere on the slate (see startInline). */
  private _unpress?: () => void;

  constructor(node: Node) {
    this.node = node;
  }

  /** Destroy the editor, clearing all references */
  public destroy(): void {
    this.cancelInline();
    (this as any).node = null;
  }

  /** Whether an inline (on-canvas) edit is currently active. */
  public isInlineEditing(): boolean {
    return !!this._inlineDiv;
  }

  /**
   * The edit in progress, or null. A load that replaces the slate's notes (an
   * undo or redo by someone else on the slate) destroys this note and its open
   * editor; the slate takes the draft first and opens it again on the note's new
   * copy (Slate.takeInlineDraft), so what the person was typing is not lost.
   */
  public draft(): InlineDraft | null {
    const div = this._inlineDiv;
    if (!div) return null;
    let selection: InlineDraft["selection"] = null;
    try {
      const sel = window.getSelection();
      if (sel?.rangeCount && div.contains(sel.anchorNode)) {
        const range = sel.getRangeAt(0);
        const before = range.cloneRange();
        before.selectNodeContents(div);
        before.setEnd(range.startContainer, range.startOffset);
        const start = before.toString().length;
        selection = { start, end: start + range.toString().length };
      }
    } catch {
      /* no selection to keep */
    }
    return { text: wordsIn(div), selection, ...this._kept };
  }

  /**
   * Start inline (on-canvas) text editing — Miro-style. Overlays a
   * contenteditable box exactly on the node (inside its group so it tracks
   * pan/zoom/position), pre-filled + all-selected. Enter commits, Shift+Enter
   * inserts a newline, Escape, blur and a press anywhere else on the slate commit too: what was typed is never lost, and
   * a box left as it opened saves nothing, whatever others did to the note meanwhile
   * (undo brings the old words back). Escape on an emptied box keeps the old words, and a
   * `fresh` note left empty with Escape goes away.
   *
   * Commit routes through collab.invoke + collab.send (the same persist/sync path
   * the drawer uses via onNodeTextChanged), so the edit survives reload and syncs
   * to collaborators. SVG-content nodes (no textElement) are skipped.
   *
   * Opening the editor is local only: nothing is broadcast until a commit changes
   * the text. Returns true when an editor was opened by this call.
   */
  public startInline(options: InlineEditOptions = {}): boolean {
    const node = this.node;
    if (this._inlineDiv || !node || node.nestedSvg) return false;
    // A freehand stroke is drawing, not a note to type in.
    if ((node.options as any).ink) return false;
    // A governed note is edited only when its host's policy allows it.
    if ((node.slate as any)?.capabilitiesOf?.(node).canEditText === false) return false;
    const group = (node.svgGroup as any)?.node as SVGGElement | undefined;
    if (!group) return false;
    const returnFocus = options.returnFocus ?? document.activeElement === group;

    const w = node.options.width || 100;
    const h = node.options.height || 60;
    const SVGNS = "http://www.w3.org/2000/svg";
    const fo = document.createElementNS(
      SVGNS,
      "foreignObject"
    ) as SVGForeignObjectElement;
    for (const [name, value] of Object.entries({ width: w, height: h, style: "overflow:visible" })) fo.setAttribute(name, String(value));

    // A governed note may show words that only invite writing (a learner's unwritten reflection card): the
    // editor opens empty with those words shown faintly behind it, and the first input of any kind (a key,
    // an IME composition, a paste or a drop) is the answer, never added after them.
    const placeholder = options.text === undefined ? inlinePlaceholderOf(node) : null;
    const div = document.createElement("div");
    div.setAttribute("contenteditable", "true");
    div.setAttribute("role", "textbox");
    div.setAttribute("aria-multiline", "true");
    div.setAttribute("aria-label", "Words of the note");
    div.className = "sb-inline-editor";
    const { fontFamily, fontSize, fontColor } = this.get();
    const words = placeholder ? "" : node.options.text || "";
    div.textContent = options.text ?? words + (options.insert ?? "");
    if (placeholder) div.setAttribute("aria-placeholder", placeholder);
    div.style.cssText = [
      `width:${w}px`,
      `height:${h}px`,
      "box-sizing:border-box",
      // The box sits where the note draws its text, so typing never jumps to the centre.
      ...inlineEditorAlignment(node.options),
      "outline:none",
      "padding:4px",
      "cursor:text",
      "word-break:break-word",
      "overflow:hidden",
      "white-space:pre-wrap",
      `font-family:${drawnFamily(fontFamily)}`,
      `font-size:${fontSize}px`,
      `font-weight:${node.options.fontWeight === "bold" ? "bold" : "normal"}`,
      `color:${fontColor}`,
      // One declaration each, whatever a stored value holds.
    ].map((rule) => rule.split(";")[0]).join(";");
    contentNow()?.matchEditor(node, div);
    let box = div;
    if (placeholder) {
      // The invitation sits under the editable box, the same size, type and alignment, and goes the moment
      // the box holds anything (input fires for typing, composition and paste alike).
      const wrap = document.createElement("div");
      wrap.style.cssText = `position:relative;width:${w}px;height:${h}px`;
      const hint = document.createElement("div");
      hint.className = "sb-inline-placeholder";
      hint.setAttribute("aria-hidden", "true");
      hint.textContent = placeholder;
      hint.style.cssText = div.style.cssText + ";position:absolute;left:0;top:0;pointer-events:none;opacity:0.62";
      div.style.position = "relative";
      const sync = (ev?: Event) => {
        hint.style.display = div.textContent || ev?.type === "compositionstart" ? "none" : "";
      };
      for (const type of ["input", "compositionstart", "compositionend"]) div.addEventListener(type, sync);
      sync();
      wrap.append(hint, div);
      box = wrap;
    }
    fo.appendChild(box);
    group.appendChild(fo);
    this._inlineFO = fo;
    this._inlineDiv = div;
    const since: InlineStart = options.since ?? { text: (options.text ?? words).replace(/\n+$/, ""), fresh: options.fresh ? Date.now() : 0 };
    this._kept = { returnFocus, since };
    if (since.fresh) {
      if (freshNote) freshNote.openedFresh(node, since);
      else import("./freshNote").then((m) => (freshNote = m).openedFresh(node, since)).catch(() => {});
    }
    // Hide the rendered SVG text while the editor box is showing.
    (node.textElement as any)?.hide?.();

    const finish = (save: boolean, fromKeyboard = false) => {
      if (this._inlineDiv !== div) return;
      const newText = wordsIn(div);
      const previous = node.options.text || "";
      // Nothing typed: the note keeps what it holds now, someone else's newer words included.
      if (newText === since.text || newText === previous) save = false;
      // Removing the focused editor drops focus to the page. After Enter/Escape a
      // keyboard user gets the note back instead of losing their place.
      const refocusNote = fromKeyboard && returnFocus && document.activeElement === div;
      this.cancelInline();
      // (some headless pages have no focus on an SVG group)
      if (refocusNote) group.focus?.({ preventScroll: true });
      if (!save) return;
      const governance = (node.slate as any)?.governanceOf?.(node);
      if (governance) {
        // The host owns this note's text: its policy accepts, corrects or refuses
        // the edit, and nothing is broadcast or recorded for undo.
        let ruling: boolean | string | void;
        try {
          ruling = governance.policy.onTextCommit?.(node, newText, previous);
        } catch (error) {
          threw("onTextCommit", error);
          ruling = false;
        }
        if (ruling === false) return;
        const accepted = typeof ruling === "string" ? ruling : newText;
        // The policy may already have redrawn the note with the accepted label.
        if ((node.options.text || "") !== accepted) (node as any).setText?.(accepted);
        return;
      }
      const pkg = {
        type: "onNodeTextChanged",
        data: { id: node.id, text: newText },
      };
      const slate = node.slate as any;
      const collab = slate?.collab;
      if (collab?.invoke) {
        // Apply locally, then broadcast + record ONE undo checkpoint.
        // broadcast() does collab.send AND undoRedo.snap(), so the edit syncs to
        // collaborators and becomes its own undo step. (A plain click no longer
        // snaps — see toFront(false) — so this yields clean stepwise undo.)
        collab.invoke(pkg);
        if (typeof slate.broadcast === "function") {
          slate.broadcast("onNodeTextChanged", pkg.data);
        } else {
          collab.send?.(pkg);
        }
      } else {
        // No collab layer (e.g. standalone) — apply directly.
        (node as any).setText?.(newText);
      }
      // A host may act on where a note with new words is (a note typed on a workshop's
      // lane becomes a card there).
      slate?.offerFreeTextCommit?.(node);
      // Closed by a press on the slate: the words are a step of their own, not part of what that press goes on to do.
      if (slate?.undoRedo?.inGesture?.()) slate.undoRedo.flushPending();
    };

    // A key that was already down when the editor opened (the Enter or Space that
    // created this note from a connector, say) keeps auto-repeating into whatever has
    // focus. Those repeats must not commit the edit or type into it; only keys pressed
    // inside the editor count.
    const pressedHere = new Set<string>(options.heldKey ? [options.heldKey] : []);
    div.addEventListener("keydown", (ev) => {
      ev.stopPropagation();
      // Keys that belong to an input method (Japanese, Chinese, Korean…): Enter and Escape there choose or drop its words.
      if (ev.isComposing || ev.keyCode === 229) return;
      if (ev.repeat && !pressedHere.has(ev.key)) return ev.preventDefault();
      pressedHere.add(ev.key);
      const escape = ev.key === "Escape";
      if (escape || (ev.key === "Enter" && !ev.shiftKey)) {
        ev.preventDefault();
        // Escape on an empty box: there is nothing to keep, so the note stays as it was, or goes when it was only just made.
        const empty = escape && !wordsIn(div).trim();
        finish(!empty, true);
        if (empty && since.fresh) freshNote?.leftFresh(node, since, returnFocus);
      }
    });
    // A phone's keyboard composes nearly every word, so its Enter can look like an input method's own key above. The
    // new paragraph it then asks for is that Enter: it saves. (An input method taking its words asks for none.
    // Shift+Enter asks for a line break, or in Safari for a paragraph too: with Shift down it is a new line.)
    div.addEventListener("beforeinput", (ev) => {
      if ((ev as InputEvent).inputType !== "insertParagraph" || pressedHere.has("Shift")) return;
      ev.preventDefault();
      finish(true, true);
    });
    div.addEventListener("keyup", (ev) => pressedHere.delete(ev.key));
    div.addEventListener("blur", () => finish(true));
    // A press elsewhere on the slate saves too, before it does its own work: a note cancels it as a drag may begin with it
    // (so do a line and a handle), the box keeps its focus, and its words would reach nobody. What a host puts around the
    // slate goes by the browser's own rule: a button that keeps the focus works on the note being written in. Heard on the window,
    // before a tool (a line, a pen) takes the press for itself. Moving the slate leaves the box open: the middle button, a finger on
    // the bare canvas, two fingers (one finger on a note may be the first of two: it counts as it moves or lifts).
    const slate = node.slate as any;
    const board = slate?.element ?? document;
    let due = false;
    const pressed = (ev: any) => {
      const at = ev.target;
      if (ev.type === "pointerdown") {
        due = ev.button !== 1 && board.contains(at) && !div.contains(at);
        if (ev.pointerType === "touch") {
          due &&= ev.isPrimary && at !== slate?.canvas?.node;
          return;
        }
      }
      if (due) finish(true);
    };
    this._unpress = hearIn(div, ["pointerdown", "pointermove", "pointerup"], pressed);
    // A press inside the editor places the caret or selects text. It must not reach
    // the note underneath: there a press starts a drag, which re-stacks the note in
    // the DOM, and that blurs (and so closes) the editor the person just clicked into.
    for (const type of ["pointerdown", "mousedown", "touchstart"]) {
      div.addEventListener(type, (ev) => ev.stopPropagation());
    }

    // Take focus now, inside the gesture that opened the editor, so the very next key
    // press lands in it (and touch browsers still treat it as user-initiated).
    const focusEditor = () => {
      try {
        if (!div.isConnected) return;
        div.focus(options.preventScroll ? { preventScroll: true } : undefined);
        const range = document.createRange();
        range.selectNodeContents(div);
        const text = div.firstChild;
        const at = options.selection;
        if (at && text?.nodeType === 3) {
          const length = (text.textContent || "").length;
          range.setStart(text, Math.min(at.start, length));
          range.setEnd(text, Math.min(Math.max(at.end, at.start), length));
        } else if (at || options.caret === "end") range.collapse(false);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      } catch {
        /* headless */
      }
    };
    focusEditor();
    // Safety net: something in the opening gesture may have moved focus straight after.
    setTimeout(() => {
      if (this._inlineDiv === div && document.activeElement !== div) focusEditor();
    }, 0);
    return true;
  }

  /** Cancel an in-progress inline edit without saving. */
  public cancelInline(): void {
    const fo = this._inlineFO;
    if (!fo) return;
    this._inlineFO = this._inlineDiv = null;
    this._unpress?.();
    fo.remove();
    (this.node?.textElement as any)?.show?.();
  }

  /**
   * Set text content and properties on the node.
   * This is the primary method used by collaboration events
   * and the text editing pane.
   */
  public async set(
    text: string,
    fontSize?: number,
    fontFamily?: string,
    fontColor?: string,
    opacity?: number,
    textXAlign?: "left" | "center" | "right",
    textYAlign?: "top" | "middle" | "bottom"
  ): Promise<void> {
    // Update options
    for (const [name, value] of Object.entries({ text, fontSize, fontColor, textOpacity: opacity, textXAlign, textYAlign })) {
      if (value !== undefined) (this.node.options as any)[name] = value;
    }

    // Load font if changed
    if (fontFamily !== undefined && fontFamily !== this.node.options.fontFamily) {
      this.node.options.fontFamily = fontFamily;
      await loadFont(fontFamily);
    }

    // Apply text changes
    this.applyText();
  }

  /**
   * Get current text properties.
   */
  public get(): {
    text: string;
    fontSize: number;
    fontFamily: string;
    fontColor: string;
    textOpacity: number;
    textXAlign: string;
    textYAlign: string;
  } {
    return {
      text: this.node.options.text || "",
      fontSize: this.node.options.fontSize || 14,
      fontFamily: this.node.options.fontFamily || "Arial, sans-serif",
      fontColor: this.node.options.fontColor || "#000000",
      textOpacity: this.node.options.textOpacity ?? 1,
      textXAlign: this.node.options.textXAlign || "center",
      textYAlign: this.node.options.textYAlign || "middle",
    };
  }

  /**
   * Calculate auto text offset based on node shape and text size.
   */
  public calculateAutoOffset(): { x: number; y: number } {
    try {
      const textBBox = this.node.textElement.bbox();
      const nodeWidth = this.node.options.width || 100;
      const nodeHeight = this.node.options.height || 60;

      return {
        x: (nodeWidth - textBBox.width) / 2,
        y: (nodeHeight - textBBox.height) / 2,
      };
    } catch {
      return { x: 0, y: 0 };
    }
  }

  // ─── Private ─────────────────────────────────────────────────────

  private applyText(): void {
    // Skip for SVG content nodes
    if (!this.node.textElement) return;

    const { text, fontSize, fontFamily, fontColor, textOpacity } = this.get();

    // Update text content
    this.node.textElement.text(text);

    // Update font properties
    this.node.textElement.font({
      family: drawnFamily(fontFamily),
      size: fontSize,
      fill: fontColor,
      opacity: textOpacity,
    });
    (this.node.textElement as any).attr?.("font-weight", this.node.options.fontWeight === "bold" ? "bold" : null);

    // Re-center text
    if (typeof this.node.centerText === "function") {
      this.node.centerText();
    }

    // Auto-resize if enabled
    if (!this.node.slate?.options?.autoResizeNodesBasedOnText || this.node.sizeMeant?.(true)) return;
    try {
      const textBBox = this.node.textElement.bbox();
      const padding = 20; // Minimum padding around text

      const currentWidth = this.node.options.width || 100;
      const currentHeight = this.node.options.height || 60;
      const newWidth = Math.max(currentWidth, textBBox.width + padding * 2);
      const newHeight = Math.max(currentHeight, textBBox.height + padding * 2);

      // Only resize if text is larger than current node
      if (newWidth > currentWidth || newHeight > currentHeight) this.node.setSize(newWidth, newHeight);
    } catch {
      // bbox may not be available in all states
    }
  }
}
