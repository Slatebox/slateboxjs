import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Editor } from "../../src/core/Editor";

// Mock the FontLoader module
vi.mock("../../src/core/FontLoader", async (original) => ({
  ...(await original<typeof import("../../src/core/FontLoader")>()),
  loadFont: vi.fn().mockResolvedValue(undefined),
}));

describe("Editor", () => {
  let mockNode: any;

  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});

    mockNode = {
      id: "node1",
      options: {
        text: "Initial",
        fontSize: 14,
        fontFamily: "Arial, sans-serif",
        fontColor: "#000000",
        textOpacity: 1,
        textXAlign: "center",
        textYAlign: "middle",
        width: 150,
        height: 80,
      },
      textElement: {
        text: vi.fn(),
        font: vi.fn(),
        bbox: vi.fn().mockReturnValue({ width: 50, height: 20 }),
      },
      centerText: vi.fn(),
      slate: {
        options: {},
      },
    };
  });

  describe("get", () => {
    it("should return current text properties", () => {
      const editor = new Editor(mockNode);
      const props = editor.get();

      expect(props.text).toBe("Initial");
      expect(props.fontSize).toBe(14);
      expect(props.fontFamily).toBe("Arial, sans-serif");
      expect(props.fontColor).toBe("#000000");
      expect(props.textOpacity).toBe(1);
      expect(props.textXAlign).toBe("center");
      expect(props.textYAlign).toBe("middle");
    });

    it("should return defaults for missing options", () => {
      mockNode.options = {};
      const editor = new Editor(mockNode);
      const props = editor.get();

      expect(props.text).toBe("");
      expect(props.fontSize).toBe(14);
      expect(props.fontFamily).toBe("Arial, sans-serif");
    });
  });

  describe("set", () => {
    it("should update text content", async () => {
      const editor = new Editor(mockNode);
      await editor.set("New Text");

      expect(mockNode.options.text).toBe("New Text");
      expect(mockNode.textElement.text).toHaveBeenCalledWith("New Text");
    });

    it("should update font size", async () => {
      const editor = new Editor(mockNode);
      await editor.set("Test", 20);

      expect(mockNode.options.fontSize).toBe(20);
    });

    it("should update font color", async () => {
      const editor = new Editor(mockNode);
      await editor.set("Test", undefined, undefined, "#ff0000");

      expect(mockNode.options.fontColor).toBe("#ff0000");
    });

    it("should call centerText after setting text", async () => {
      const editor = new Editor(mockNode);
      await editor.set("Centered");

      expect(mockNode.centerText).toHaveBeenCalled();
    });

    it("should skip SVG content nodes (no textElement)", async () => {
      mockNode.textElement = undefined;
      const editor = new Editor(mockNode);
      await editor.set("Test");

      // Should not throw
      expect(mockNode.options.text).toBe("Test");
    });
  });

  describe("calculateAutoOffset", () => {
    it("should calculate offset for centering text in node", () => {
      const editor = new Editor(mockNode);
      const offset = editor.calculateAutoOffset();

      // (150 - 50) / 2 = 50, (80 - 20) / 2 = 30
      expect(offset.x).toBe(50);
      expect(offset.y).toBe(30);
    });

    it("should return {0,0} when no textElement", () => {
      mockNode.textElement = undefined;
      const editor = new Editor(mockNode);
      expect(editor.calculateAutoOffset()).toEqual({ x: 0, y: 0 });
    });
  });
  describe("startInline", () => {
    let group: SVGGElement;
    let invoked: any[];
    let broadcasts: any[];

    const box = () => group.querySelector(".sb-inline-editor") as HTMLElement | null;
    const key = (target: Element, name: string, opts: KeyboardEventInit = {}, type = "keydown") => {
      const event = new KeyboardEvent(type, { key: name, bubbles: true, cancelable: true, ...opts });
      target.dispatchEvent(event);
      return event;
    };

    beforeEach(() => {
      // jsdom has no layout, so no innerText; the editor reads the edited text through it.
      Object.defineProperty(HTMLElement.prototype, "innerText", {
        configurable: true,
        get() { return this.textContent; },
      });
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      group = document.createElementNS("http://www.w3.org/2000/svg", "g");
      group.setAttribute("tabindex", "0");
      svg.appendChild(group);
      document.body.appendChild(svg);
      invoked = [];
      broadcasts = [];
      mockNode.svgGroup = { node: group };
      mockNode.textElement.hide = vi.fn();
      mockNode.textElement.show = vi.fn();
      mockNode.slate = {
        options: {},
        collab: { invoke: (pkg: any) => invoked.push(pkg), send: vi.fn() },
        broadcast: (type: string, data: any) => broadcasts.push({ type, data }),
      };
    });

    afterEach(() => {
      group.ownerSVGElement?.remove();
      delete (HTMLElement.prototype as any).innerText;
    });

    it("opens focused at once and reports that it opened; a second call does nothing", () => {
      const editor = new Editor(mockNode);
      expect(editor.startInline()).toBe(true);
      expect(document.activeElement).toBe(box());
      expect(editor.isInlineEditing()).toBe(true);
      expect(editor.startInline()).toBe(false);
      expect(group.querySelectorAll(".sb-inline-editor")).toHaveLength(1);
    });

    it("puts its text where the note draws it: Left and Bottom stay left and bottom while typing", () => {
      mockNode.options.textXAlign = "left";
      mockNode.options.textYAlign = "bottom";
      new Editor(mockNode).startInline();
      const style = box()!.style;
      expect(style.textAlign).toBe("left");
      expect(style.justifyContent).toBe("flex-start");
      expect(style.alignItems).toBe("flex-end");
    });

    it("follows each of the six alignments, and centres a note that names none", () => {
      const cases: [string | undefined, string | undefined, string, string, string][] = [
        ["right", "top", "right", "flex-end", "flex-start"],
        ["center", "middle", "center", "center", "center"],
        [undefined, undefined, "center", "center", "center"],
      ];
      for (const [x, y, textAlign, justify, align] of cases) {
        mockNode.options.textXAlign = x;
        mockNode.options.textYAlign = y;
        const editor = new Editor(mockNode);
        editor.startInline();
        const style = box()!.style;
        expect([style.textAlign, style.justifyContent, style.alignItems]).toEqual([textAlign, justify, align]);
        key(box()!, "Escape");
      }
    });

    it("selects all the text by default, the rename gesture", () => {
      new Editor(mockNode).startInline();
      const selection = window.getSelection()!;
      expect(selection.isCollapsed).toBe(false);
      expect(selection.toString()).toBe("Initial");
    });

    it("with caret 'end' keeps the text and puts a collapsed caret after it", () => {
      new Editor(mockNode).startInline({ caret: "end" });
      const selection = window.getSelection()!;
      expect(box()!.textContent).toBe("Initial");
      expect(selection.isCollapsed).toBe(true);
      const range = selection.getRangeAt(0);
      const tail = document.createRange();
      tail.selectNodeContents(box()!);
      tail.collapse(false);
      expect(range.compareBoundaryPoints(Range.START_TO_START, tail)).toBe(0);
    });

    it("appends the inserted character after the existing text", () => {
      new Editor(mockNode).startInline({ caret: "end", insert: "x" });
      expect(box()!.textContent).toBe("Initialx");
      expect(window.getSelection()!.isCollapsed).toBe(true);
    });

    it("broadcasts nothing when it opens, and nothing when closed unchanged", () => {
      const editor = new Editor(mockNode);
      editor.startInline({ caret: "end" });
      expect(invoked).toEqual([]);
      expect(broadcasts).toEqual([]);
      key(box()!, "Enter");
      expect(editor.isInlineEditing()).toBe(false);
      expect(invoked).toEqual([]);
      expect(broadcasts).toEqual([]);
    });

    it("commits a change on Enter as exactly one onNodeTextChanged", () => {
      const editor = new Editor(mockNode);
      editor.startInline({ caret: "end", insert: "x" });
      key(box()!, "Enter");
      expect(box()).toBeNull();
      expect(invoked).toEqual([{ type: "onNodeTextChanged", data: { id: "node1", text: "Initialx" } }]);
      expect(broadcasts).toEqual([{ type: "onNodeTextChanged", data: { id: "node1", text: "Initialx" } }]);
    });

    it("Escape keeps what was typed, as one change undo can take back", () => {
      const editor = new Editor(mockNode);
      editor.startInline({ caret: "end", insert: "x" });
      key(box()!, "Escape");
      expect(editor.isInlineEditing()).toBe(false);
      expect(broadcasts).toEqual([{ type: "onNodeTextChanged", data: { id: "node1", text: "Initialx" } }]);
      expect(mockNode.textElement.show).toHaveBeenCalled();
    });

    it("Escape with nothing changed saves nothing", () => {
      new Editor(mockNode).startInline({ caret: "end" });
      key(box()!, "Escape");
      expect(broadcasts).toEqual([]);
    });

    it("Escape on an emptied box keeps the old words", () => {
      new Editor(mockNode).startInline();
      box()!.textContent = "";
      key(box()!, "Escape");
      expect(broadcasts).toEqual([]);
    });

    it("a new note left empty with Escape goes away; one with words, an older empty one or Enter stays", async () => {
      const removed: string[] = [];
      mockNode.slate.removeNode = (id: string) => { removed.push(id); return true; };
      const leave = async (text: string, name: string, fresh: boolean) => {
        mockNode.options.text = "";
        const editor = new Editor(mockNode);
        editor.startInline({ fresh, text });
        if (fresh) await vi.waitFor(() => expect(editor.draft()!.since.lines).toBeDefined());
        expect(Boolean(editor.draft()?.since.fresh)).toBe(fresh);
        key(box()!, name);
        expect(editor.isInlineEditing()).toBe(false);
      };
      await leave("Kept", "Escape", true);
      await leave("", "Escape", false);
      await leave("", "Enter", true);
      expect(removed).toEqual([]);
      await leave("  ", "Escape", true);
      expect(removed).toEqual(["node1"]);
    });

    it("opened with other words than the note shows and left as it opened, it saves nothing", () => {
      const leave: Array<() => void> = [() => key(box()!, "Escape"), () => key(box()!, "Enter"), () => box()!.dispatchEvent(new FocusEvent("blur"))];
      for (const go of leave) {
        mockNode.options.text = "New task\n2 days";
        new Editor(mockNode).startInline({ text: "New task", caret: "all" });
        go();
        expect(mockNode.options.text).toBe("New task\n2 days");
      }
      expect(broadcasts).toEqual([]);
    });

    it("left as it opened, it never puts the old words back over someone else's", () => {
      const leave: Array<() => void> = [() => key(box()!, "Escape"), () => key(box()!, "Enter"), () => box()!.dispatchEvent(new FocusEvent("blur"))];
      for (const go of leave) {
        mockNode.options.text = "Mine";
        const editor = new Editor(mockNode);
        editor.startInline();
        mockNode.options.text = "Bo rewrote this";
        go();
        expect(editor.isInlineEditing()).toBe(false);
        expect(mockNode.options.text).toBe("Bo rewrote this");
      }
      expect(broadcasts).toEqual([]);
    });

    it("typed words are saved when someone else changed the note too, also after a load opened the edit again", () => {
      const editor = new Editor(mockNode);
      editor.startInline({ caret: "end", insert: "x" });
      mockNode.options.text = "Bo rewrote this";
      const draft = editor.draft()!;
      editor.cancelInline();
      const again = new Editor(mockNode);
      again.startInline(draft);
      key(box()!, "Escape");
      expect(broadcasts.map((b: any) => b.data.text)).toEqual(["Initialx"]);
      // and a draft nothing was typed in saves nothing after the load either
      broadcasts.length = 0;
      mockNode.options.text = "Mine";
      const third = new Editor(mockNode);
      third.startInline();
      const untouched = third.draft()!;
      third.cancelInline();
      mockNode.options.text = "Bo rewrote this";
      new Editor(mockNode).startInline(untouched);
      key(box()!, "Enter");
      expect(broadcasts).toEqual([]);
    });

    it("a new empty note someone else wrote in or drew a line to stays", async () => {
      const removed: string[] = [];
      mockNode.slate.removeNode = (id: string) => { removed.push(id); return true; };
      let other: any;
      const leave = async (meanwhile: () => void) => {
        mockNode.options.text = "";
        const lines = [{ id: "from->node1", parentId: "from", childId: "node1" }];
        other = { id: "from", relationships: { getAssociations: () => lines } };
        mockNode.slate.nodes = { allNodes: [other, mockNode] };
        new Editor(mockNode).startInline({ fresh: true });
        await import("../../src/core/freshNote").then(() => new Promise((done) => setTimeout(done)));
        meanwhile();
        key(box()!, "Escape");
      };
      await leave(() => { mockNode.options.text = "Bo's words"; });
      expect(mockNode.options.text).toBe("Bo's words");
      await leave(() => { other.relationships.getAssociations().push({ id: "bo->node1", parentId: "bo", childId: "node1" }); });
      expect(removed).toEqual([]);
      expect(broadcasts).toEqual([]);
      await leave(() => {});
      expect(removed).toEqual(["node1"]);
    });

    it("Enter and Escape of an input method leave the editor open and save nothing", () => {
      const editor = new Editor(mockNode);
      editor.startInline();
      box()!.textContent = "にほ";
      for (const [name, how] of [["Escape", { isComposing: true }], ["Enter", { isComposing: true }], ["Escape", { keyCode: 229 }], ["Enter", { keyCode: 229 }]] as Array<[string, KeyboardEventInit]>) {
        expect(key(box()!, name, how).defaultPrevented).toBe(false);
        expect(editor.isInlineEditing()).toBe(true);
      }
      expect(broadcasts).toEqual([]);
      key(box()!, "Escape");
      expect(broadcasts.map((b: any) => b.data.text)).toEqual(["にほ"]);
    });

    it("a phone keyboard's Enter saves, though it looks like an input method's key", () => {
      for (const how of [{ isComposing: true }, { keyCode: 229 }] as KeyboardEventInit[]) {
        broadcasts.length = 0;
        mockNode.options.text = "Initial";
        const editor = new Editor(mockNode);
        editor.startInline({ caret: "end", insert: "x" });
        key(box()!, "Enter", how);
        expect(editor.isInlineEditing()).toBe(true);
        const ask = (inputType: string) => {
          const event = new InputEvent("beforeinput", { inputType, bubbles: true, cancelable: true });
          box()!.dispatchEvent(event);
          return event.defaultPrevented;
        };
        expect(ask("insertCompositionText")).toBe(false);
        expect(ask("insertLineBreak")).toBe(false);
        expect(editor.isInlineEditing()).toBe(true);
        expect(ask("insertParagraph")).toBe(true);
        expect(editor.isInlineEditing()).toBe(false);
        expect(broadcasts.map((b: any) => b.data.text)).toEqual(["Initialx"]);
      }
    });

    it("keeps a new line made with Shift+Enter in the box, also where the browser asks for a paragraph (Safari)", () => {
      const editor = new Editor(mockNode);
      editor.startInline({ caret: "end" });
      const ask = () => {
        const event = new InputEvent("beforeinput", { inputType: "insertParagraph", bubbles: true, cancelable: true });
        box()!.dispatchEvent(event);
        return event.defaultPrevented;
      };
      key(box()!, "Shift");
      key(box()!, "Enter", { shiftKey: true });
      expect(ask()).toBe(false);
      expect(editor.isInlineEditing()).toBe(true);
      key(box()!, "Shift", {}, "keyup");
      expect(ask()).toBe(true);
      expect(editor.isInlineEditing()).toBe(false);
    });

    it("ignores the auto-repeat of a key that was already held when it opened", () => {
      const editor = new Editor(mockNode);
      mockNode.options.text = "";
      editor.startInline({ caret: "end" });
      const held = key(box()!, "Enter", { repeat: true });
      const heldSpace = key(box()!, " ", { repeat: true });
      expect(held.defaultPrevented).toBe(true);
      expect(heldSpace.defaultPrevented).toBe(true);
      expect(editor.isInlineEditing()).toBe(true);
      // Once released and pressed again it is an ordinary Enter.
      key(box()!, "Enter", {}, "keyup");
      key(box()!, "Enter");
      expect(editor.isInlineEditing()).toBe(false);
    });

    it("lets the key that started a type-to-edit keep repeating, and keys pressed inside repeat normally", () => {
      new Editor(mockNode).startInline({ caret: "end", insert: "x", heldKey: "x" });
      expect(key(box()!, "x", { repeat: true }).defaultPrevented).toBe(false);
      expect(key(box()!, "y").defaultPrevented).toBe(false);
      expect(key(box()!, "y", { repeat: true }).defaultPrevented).toBe(false);
    });

    it("keeps its keys and presses away from the canvas underneath", () => {
      new Editor(mockNode).startInline();
      const seen: string[] = [];
      for (const type of ["keydown", "pointerdown", "mousedown", "touchstart"]) {
        group.addEventListener(type, () => seen.push(type));
      }
      key(box()!, "Delete");
      for (const type of ["pointerdown", "mousedown", "touchstart"]) {
        box()!.dispatchEvent(new Event(type, { bubbles: true, cancelable: true }));
      }
      expect(seen).toEqual([]);
    });

    it("returns focus to the note after Enter or Escape when the note had it", () => {
      const editor = new Editor(mockNode);
      group.focus();
      editor.startInline();
      key(box()!, "Enter");
      expect(document.activeElement).toBe(group);
      editor.startInline();
      key(box()!, "Escape");
      expect(document.activeElement).toBe(group);
    });

    it("leaves focus alone after a pointer-started edit, unless asked to return it", () => {
      const editor = new Editor(mockNode);
      (document.activeElement as HTMLElement | null)?.blur?.();
      editor.startInline();
      key(box()!, "Enter");
      expect(document.activeElement).not.toBe(group);

      editor.startInline({ returnFocus: true });
      key(box()!, "Enter");
      expect(document.activeElement).toBe(group);
    });

    it("commits on blur without pulling focus back", () => {
      const editor = new Editor(mockNode);
      group.focus();
      editor.startInline({ caret: "end", insert: "!" });
      const elsewhere = document.createElement("input");
      document.body.appendChild(elsewhere);
      elsewhere.focus();
      expect(editor.isInlineEditing()).toBe(false);
      expect(broadcasts).toEqual([{ type: "onNodeTextChanged", data: { id: "node1", text: "Initial!" } }]);
      expect(document.activeElement).toBe(elsewhere);
      elsewhere.remove();
    });

    describe("a press elsewhere on the slate closes the box and saves its words", () => {
      const press = (target: Element) => {
        // As the canvas does: the press is cancelled, or kept to itself, so the box never loses its focus by it.
        const stay = (ev: Event) => { ev.preventDefault(); ev.stopPropagation(); };
        for (const type of ["pointerdown", "mousedown"]) {
          target.addEventListener(type, stay, { once: true });
          target.dispatchEvent(new Event(type, { bubbles: true, cancelable: true }));
        }
      };
      const svgOf = (name: string) => group.ownerSVGElement!.appendChild(document.createElementNS("http://www.w3.org/2000/svg", name));

      beforeEach(() => { mockNode.slate.element = document.body.appendChild(document.createElement("div")); mockNode.slate.element.append(group.ownerSVGElement!); });
      afterEach(() => mockNode.slate.element.remove());

      it("another note, a line, a handle, a control on the slate: once, and the box is closed before the press does its own work", () => {
        const places: Record<string, Element> = {
          "another note": svgOf("g"), "a line": svgOf("path"), "a handle": group.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "circle")),
          "a control on the slate": mockNode.slate.element.appendChild(document.createElement("button")),
        };
        for (const [name, place] of Object.entries(places)) {
          mockNode.options.text = "Initial";
          broadcasts.length = 0;
          const editor = new Editor(mockNode);
          editor.startInline({ caret: "end", insert: " more" });
          let openThen: boolean | null = null;
          place.addEventListener("pointerdown", () => { openThen = editor.isInlineEditing(); }, { once: true });
          press(place);
          expect(openThen, name).toBe(false);
          expect(broadcasts, name).toEqual([{ type: "onNodeTextChanged", data: { id: "node1", text: "Initial more" } }]);
          expect(document.activeElement, name).not.toBe(group);
          place.remove();
        }
      });

      it("a press in the box leaves it open; once it is closed, no press is listened to any more", () => {
        const editor = new Editor(mockNode);
        const other = svgOf("g");
        editor.startInline({ caret: "end", insert: "!" });
        for (const inside of [box()!, box()!.appendChild(document.createElement("br"))]) press(inside);
        expect(editor.isInlineEditing()).toBe(true);
        expect(broadcasts).toEqual([]);
        editor.cancelInline();
        press(other);
        expect(broadcasts).toEqual([]);
        // and a second editor's box closes for the press on the first note, by itself
        editor.startInline({ caret: "end", insert: "?" });
        press(other);
        expect(broadcasts.map((b: any) => b.data.text)).toEqual(["Initial?"]);
      });

      it("a button beside the slate that keeps the focus works on the note being written in: its box stays open", () => {
        const editor = new Editor(mockNode);
        editor.startInline({ caret: "end", insert: "!" });
        const bold = document.body.appendChild(document.createElement("button"));
        press(bold);
        expect(editor.isInlineEditing()).toBe(true);
        expect(broadcasts).toEqual([]);
        key(box()!, "Escape");
        expect(broadcasts.map((b: any) => b.data.text)).toEqual(["Initial!"]);
        bold.remove();
      });

      it("a press beside a box left as it opened saves nothing over someone else's newer words", () => {
        const editor = new Editor(mockNode);
        editor.startInline();
        mockNode.options.text = "Bo rewrote this";
        press(svgOf("g"));
        expect(editor.isInlineEditing()).toBe(false);
        expect(broadcasts).toEqual([]);
        expect(mockNode.options.text).toBe("Bo rewrote this");
      });
    });

    describe("a note whose words only invite writing (its policy's placeholderOf: a learner's reflection card)", () => {
      const PROMPT = "Write your answer here";
      const commits: any[] = [];
      const hint = () => group.querySelector(".sb-inline-placeholder") as HTMLElement | null;
      const typeInto = (text: string, inputType = "insertText") => {
        // what a browser does for a key, an IME commit or a paste: the words land in the box, then input fires
        box()!.textContent += text;
        box()!.dispatchEvent(new InputEvent("input", { bubbles: true, inputType, data: text }));
      };
      beforeEach(() => {
        commits.length = 0;
        mockNode.options.text = PROMPT;
        mockNode.slate.governanceOf = () => ({
          policy: {
            placeholderOf: () => PROMPT,
            onTextCommit: (_node: any, text: string, previous: string) => { commits.push({ text, previous }); return text || PROMPT; },
          },
        });
      });

      it("opens empty with the invitation shown behind it, so a typed answer replaces it", () => {
        new Editor(mockNode).startInline();
        expect(box()!.textContent).toBe("");
        expect(box()!.getAttribute("aria-placeholder")).toBe(PROMPT);
        expect(hint()!.textContent).toBe(PROMPT);
        expect(hint()!.style.display).toBe("");
        typeInto("AlphaGo surprised me most.");
        expect(hint()!.style.display).toBe("none");
        key(box()!, "Enter");
        expect(commits).toEqual([{ text: "AlphaGo surprised me most.", previous: PROMPT }]);
      });

      it("a type-to-edit key is the first letter of the answer, never added after the invitation", () => {
        new Editor(mockNode).startInline({ caret: "end", insert: "A", heldKey: "A" });
        expect(box()!.textContent).toBe("A");
        expect(hint()!.style.display).toBe("none");
      });

      it("an IME composition hides the invitation as it starts, and a paste replaces it", () => {
        new Editor(mockNode).startInline();
        box()!.dispatchEvent(new CompositionEvent("compositionstart", { bubbles: true }));
        expect(hint()!.style.display).toBe("none");
        box()!.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true }));
        expect(hint()!.style.display).toBe("");
        typeInto("答え", "insertCompositionText");
        expect(hint()!.style.display).toBe("none");
        (box()! as HTMLElement).textContent = "";
        typeInto("Pasted words.", "insertFromPaste");
        key(box()!, "Enter");
        expect(commits).toEqual([{ text: "Pasted words.", previous: PROMPT }]);
      });

      it("emptied again, the invitation comes back; words of the note's own are edited as they are", () => {
        new Editor(mockNode).startInline();
        typeInto("x");
        box()!.textContent = "";
        box()!.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "deleteContentBackward" }));
        expect(hint()!.style.display).toBe("");
        key(box()!, "Escape");
        mockNode.options.text = "My own answer";
        new Editor(mockNode).startInline({ caret: "end", insert: "!" });
        expect(box()!.textContent).toBe("My own answer!");
        expect(hint()).toBeNull();
      });
    });

    it("does not open on artwork", () => {
      mockNode.nestedSvg = {};
      expect(new Editor(mockNode).startInline({ caret: "end", insert: "x" })).toBe(false);
      expect(box()).toBeNull();
    });
  });
});
