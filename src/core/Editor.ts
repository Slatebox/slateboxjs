/**
 * Editor.ts - Text editing integration for nodes
 *
 * Following the isolated class pattern:
 * - Constructor takes node
 * - Has set(), get() methods
 * - Manages text content, font, alignment, and auto text offset
 */

import { threw } from "./DragPolicy";
import { loadFont } from "./FontLoader";
import type { Node } from "./Node";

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
  lines: string[];
}

/** An inline edit in progress: what has been typed so far and where the caret is. */
export interface InlineDraft {
  text: string;
  selection: { start: number; end: number } | null;
  returnFocus: boolean;
  fresh?: boolean;
  since?: InlineStart;
}

/** The words in the editing box; the last line's own break is no word. */
const wordsIn = (div: HTMLElement): string => (div.innerText || div.textContent || "").replace(/\n+$/, "");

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
 * Where the inline editor's text sits in the note: the note's own alignment (Left, Centre, Right;
 * Top, Middle, Bottom), as the drawn text has it, so it stays put while it is edited.
 */
export function inlineEditorAlignment(options: { textXAlign?: string; textYAlign?: string }): string[] {
  const x = options.textXAlign === "left" ? "left" : options.textXAlign === "right" ? "right" : "center";
  const y = options.textYAlign === "top" ? "flex-start" : options.textYAlign === "bottom" ? "flex-end" : "center";
  return [
    "display:flex",
    `justify-content:${x === "left" ? "flex-start" : x === "right" ? "flex-end" : "center"}`,
    `align-items:${y}`,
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
    if (typeof words !== "string" || !words) return null;
    return (node.options.text || "") === words ? words : null;
  } catch {
    return null;
  }
}

export class Editor {
  private node: Node;
  private _inlineEditing = false;
  private _inlineFO: SVGForeignObjectElement | null = null;
  private _inlineDiv: HTMLDivElement | null = null;
  private _returnFocus = false;
  private _fresh = false;
  private _since: InlineStart = { text: "", lines: [] };

  constructor(node: Node) {
    this.node = node;
  }

  /** Destroy the editor, clearing all references */
  public destroy(): void {
    if (this._inlineEditing) this.cancelInline();
    (this as any).node = null;
  }

  /** Whether an inline (on-canvas) edit is currently active. */
  public isInlineEditing(): boolean {
    return this._inlineEditing;
  }

  /**
   * The edit in progress, or null. A load that replaces the slate's notes (an
   * undo or redo by someone else on the slate) destroys this note and its open
   * editor; the slate takes the draft first and opens it again on the note's new
   * copy (Slate.takeInlineDraft), so what the person was typing is not lost.
   */
  public draft(): InlineDraft | null {
    const div = this._inlineDiv;
    if (!this._inlineEditing || !div) return null;
    let selection: InlineDraft["selection"] = null;
    try {
      const sel = window.getSelection();
      if (sel && sel.rangeCount && div.contains(sel.anchorNode)) {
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
    return { text: wordsIn(div), selection, returnFocus: this._returnFocus, since: this._since, ...(this._fresh && { fresh: true }) };
  }

  /**
   * Start inline (on-canvas) text editing — Miro-style. Overlays a
   * contenteditable box exactly on the node (inside its group so it tracks
   * pan/zoom/position), pre-filled + all-selected. Enter commits, Shift+Enter
   * inserts a newline, Escape and blur commit too: what was typed is never lost, and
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
    if (this._inlineEditing || !node || node.nestedSvg) return false;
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
    fo.setAttribute("x", "0");
    fo.setAttribute("y", "0");
    fo.setAttribute("width", String(w));
    fo.setAttribute("height", String(h));
    fo.style.overflow = "visible";

    // A governed note may show words that only invite writing (a learner's unwritten reflection card): the
    // editor opens empty with those words shown faintly behind it, and the first input of any kind (a key,
    // an IME composition, a paste or a drop) is the answer, never added after them.
    const placeholder = options.text === undefined ? inlinePlaceholderOf(node) : null;
    const div = document.createElement("div");
    div.setAttribute("contenteditable", "true");
    div.className = "sb-inline-editor";
    div.textContent = options.text ?? (placeholder ? "" : node.options.text || "") + (options.insert ?? "");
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
      `font-family:${node.options.fontFamily || "Arial, sans-serif"}`,
      `font-size:${node.options.fontSize || 14}px`,
      `font-weight:${node.options.fontWeight === "bold" ? "bold" : "normal"}`,
      `color:${node.options.fontColor || "#000000"}`,
      // One declaration each, whatever a stored value holds.
    ].map((rule) => rule.split(";")[0]).join(";");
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
      const sync = () => {
        hint.style.display = (div.textContent || "") === "" ? "" : "none";
      };
      div.addEventListener("input", sync);
      div.addEventListener("compositionstart", () => { hint.style.display = "none"; });
      div.addEventListener("compositionend", sync);
      sync();
      wrap.appendChild(hint);
      wrap.appendChild(div);
      fo.appendChild(wrap);
    } else {
      fo.appendChild(div);
    }
    group.appendChild(fo);
    this._inlineFO = fo;
    this._inlineDiv = div;
    this._returnFocus = returnFocus;
    this._fresh = options.fresh === true;
    const since = options.since ?? { text: (placeholder ? "" : node.options.text || "").replace(/\n+$/, ""), lines: linesOf(node) };
    this._since = since;
    this._inlineEditing = true;
    // Hide the rendered SVG text while the editor box is showing.
    (node.textElement as any)?.hide?.();

    const finish = (save: boolean, fromKeyboard = false) => {
      if (!this._inlineEditing) return;
      this._inlineEditing = false;
      const newText = wordsIn(div);
      // Nothing typed: the note keeps what it holds now, someone else's newer words included.
      if (newText === since.text) save = false;
      // Removing the focused editor drops focus to the page. After Enter/Escape a
      // keyboard user gets the note back instead of losing their place.
      const refocusNote = fromKeyboard && returnFocus && document.activeElement === div;
      try {
        fo.remove();
      } catch {
        /* already gone */
      }
      this._inlineFO = null;
      this._inlineDiv = null;
      (node.textElement as any)?.show?.();
      if (refocusNote) {
        try {
          group.focus({ preventScroll: true });
        } catch {
          /* headless */
        }
      }
      const governance = (node.slate as any)?.governanceOf?.(node);
      if (governance) {
        // The host owns this note's text: its policy accepts, corrects or refuses
        // the edit, and nothing is broadcast or recorded for undo.
        const previous = node.options.text || "";
        if (!save || newText === previous) return;
        let ruling: boolean | string | void = undefined;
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
      if (save && newText !== (node.options.text || "")) {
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
      }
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
      if (ev.repeat && !pressedHere.has(ev.key)) {
        ev.preventDefault();
        return;
      }
      pressedHere.add(ev.key);
      if (ev.key === "Enter" && !ev.shiftKey) {
        ev.preventDefault();
        finish(true, true);
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        const slate = node.slate as any;
        // Nothing typed: there is nothing to keep, so the note stays as it was, or goes when it was only just made.
        const empty = !wordsIn(div).trim();
        // Someone else may have written in the new note, or drawn a line to it: then it is in use and stays.
        const used = (node.options.text || "").trim() !== "" || linesOf(node).some((id) => !since.lines.includes(id));
        const unused = empty && !used && options.fresh === true && !slate?.governanceOf?.(node);
        finish(!empty, true);
        if (unused && slate?.removeNode?.(node.id)) {
          slate.undoRedo?.forgetUnused?.(node.id);
          try {
            if (returnFocus) slate.canvas?.node?.focus?.({ preventScroll: true });
          } catch {
            /* headless */
          }
        }
      }
    });
    // A phone's keyboard composes nearly every word, so its Enter can look like an input method's own key above. The
    // new paragraph it then asks for is that Enter: it saves. (An input method taking its words asks for none, and
    // Shift+Enter asks for a line break.)
    div.addEventListener("beforeinput", (ev) => {
      if ((ev as InputEvent).inputType !== "insertParagraph") return;
      ev.preventDefault();
      finish(true, true);
    });
    div.addEventListener("keyup", (ev) => pressedHere.delete(ev.key));
    div.addEventListener("blur", () => finish(true));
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
        if (options.selection && text && text.nodeType === 3) {
          const length = (text.textContent || "").length;
          range.setStart(text, Math.min(options.selection.start, length));
          range.setEnd(text, Math.min(Math.max(options.selection.end, options.selection.start), length));
        } else if (options.selection) {
          range.collapse(false);
        } else if (options.caret === "end") range.collapse(false);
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
      if (this._inlineEditing && this._inlineFO === fo && document.activeElement !== div) focusEditor();
    }, 0);
    return true;
  }

  /** Cancel an in-progress inline edit without saving. */
  public cancelInline(): void {
    if (!this._inlineEditing) return;
    this._inlineEditing = false;
    try {
      this._inlineFO?.remove();
    } catch {
      /* noop */
    }
    this._inlineFO = null;
    this._inlineDiv = null;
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
    if (text !== undefined) this.node.options.text = text;
    if (fontSize !== undefined) this.node.options.fontSize = fontSize;
    if (fontColor !== undefined) this.node.options.fontColor = fontColor;
    if (opacity !== undefined) this.node.options.textOpacity = opacity;
    if (textXAlign !== undefined) this.node.options.textXAlign = textXAlign;
    if (textYAlign !== undefined) this.node.options.textYAlign = textYAlign;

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
    if (!this.node.textElement) {
      return { x: 0, y: 0 };
    }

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

    const { text, fontSize, fontFamily, fontColor, textOpacity } =
      this.node.options;

    // Update text content
    this.node.textElement.text(text || "");

    // Update font properties
    this.node.textElement.font({
      family: fontFamily || "Arial, sans-serif",
      size: fontSize || 14,
      fill: fontColor || "#000000",
      opacity: textOpacity ?? 1,
    });
    (this.node.textElement as any).attr?.("font-weight", this.node.options.fontWeight === "bold" ? "bold" : null);

    // Re-center text
    if (typeof this.node.centerText === "function") {
      this.node.centerText();
    }

    // Auto-resize if enabled
    if (this.node.slate?.options?.autoResizeNodesBasedOnText) {
      this.autoResize();
    }
  }

  private autoResize(): void {
    if (!this.node.textElement) return;

    try {
      const textBBox = this.node.textElement.bbox();
      const padding = 20; // Minimum padding around text

      const minWidth = textBBox.width + padding * 2;
      const minHeight = textBBox.height + padding * 2;

      const currentWidth = this.node.options.width || 100;
      const currentHeight = this.node.options.height || 60;

      // Only resize if text is larger than current node
      if (minWidth > currentWidth || minHeight > currentHeight) {
        const newWidth = Math.max(currentWidth, minWidth);
        const newHeight = Math.max(currentHeight, minHeight);
        this.node.setSize(newWidth, newHeight);
      }
    } catch {
      // bbox may not be available in all states
    }
  }
}
