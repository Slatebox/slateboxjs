import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Keyboard } from "../../src/core/Keyboard";

describe("Keyboard", () => {
  let mockSlate: any;
  let keyboard: Keyboard;
  let canvasHost: HTMLElement;

  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});

    canvasHost = document.createElement("div");
    document.body.appendChild(canvasHost);

    mockSlate = {
      // The handler asks whether the key's target is inside this slate's element.
      element: canvasHost,
      getSelectedNodes: vi.fn().mockReturnValue([]),
      clearSelection: vi.fn(),
      selectNodes: vi.fn(),
      removeNode: vi.fn(),
      undoRedo: {
        undo: vi.fn(),
        redo: vi.fn(),
      },
      nodes: {
        allNodes: [
          { id: "n1", options: { x: 100, y: 200 }, position: vi.fn() },
          { id: "n2", options: { x: 300, y: 400 }, position: vi.fn() },
        ],
      },
    };

    keyboard = new Keyboard(mockSlate);
    keyboard.bindGlobal();
  });

  afterEach(() => {
    keyboard.unbindGlobal();
    canvasHost.remove();
  });

  function fireKey(key: string, opts: Partial<KeyboardEventInit> = {}) {
    const event = new KeyboardEvent("keydown", {
      key,
      bubbles: true,
      ...opts,
    });
    document.dispatchEvent(event);
  }

  describe("Delete key", () => {
    it("should delete selected nodes", () => {
      const selected = [{ id: "n1" }];
      mockSlate.getSelectedNodes.mockReturnValue(selected);

      fireKey("Delete");

      expect(mockSlate.removeNode).toHaveBeenCalledWith("n1");
      expect(mockSlate.clearSelection).toHaveBeenCalled();
    });

    it("leaves Delete and Backspace to a control outside the canvas, and to a dialog", () => {
      mockSlate.getSelectedNodes.mockReturnValue([{ id: "n1" }]);
      const outside = document.createElement("button");
      const dialog = document.createElement("div");
      dialog.setAttribute("role", "dialog");
      const inDialog = document.createElement("button");
      dialog.append(inDialog);
      document.body.append(outside, dialog);
      for (const target of [outside, inDialog]) {
        for (const key of ["Delete", "Backspace"]) {
          target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
        }
      }
      expect(mockSlate.removeNode).not.toHaveBeenCalled();
      expect(mockSlate.clearSelection).not.toHaveBeenCalled();
      outside.remove();
      dialog.remove();
    });

    it("leaves arrows and Escape to a control outside the canvas", () => {
      const node = { id: "n1", options: { x: 100, y: 200 }, position: vi.fn() };
      mockSlate.getSelectedNodes.mockReturnValue([node]);
      const outside = document.createElement("button");
      document.body.append(outside);
      for (const key of ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown", "Escape"]) {
        const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
        outside.dispatchEvent(event);
        expect(event.defaultPrevented).toBe(false);
      }
      expect(node.position).not.toHaveBeenCalled();
      expect(mockSlate.clearSelection).not.toHaveBeenCalled();
      outside.remove();
    });

    it("still takes Ctrl+Z from a toolbar button outside the canvas, but nothing from inside a dialog or a menu", () => {
      const outside = document.createElement("button");
      document.body.append(outside);
      outside.dispatchEvent(new KeyboardEvent("keydown", { key: "z", ctrlKey: true, bubbles: true, cancelable: true }));
      expect(mockSlate.undoRedo.undo).toHaveBeenCalledTimes(1);
      for (const role of ["dialog", "alertdialog", "menu", "listbox"]) {
        const modal = document.createElement("div");
        modal.setAttribute("role", role);
        const inside = document.createElement("button");
        modal.append(inside);
        document.body.append(modal);
        inside.dispatchEvent(new KeyboardEvent("keydown", { key: "z", ctrlKey: true, bubbles: true, cancelable: true }));
        inside.dispatchEvent(new KeyboardEvent("keydown", { key: "a", ctrlKey: true, bubbles: true, cancelable: true }));
        modal.remove();
      }
      expect(mockSlate.undoRedo.undo).toHaveBeenCalledTimes(1);
      expect(mockSlate.selectNodes).not.toHaveBeenCalled();
      outside.remove();
    });

    it("should do nothing with no selection", () => {
      mockSlate.getSelectedNodes.mockReturnValue([]);
      fireKey("Delete");
      expect(mockSlate.removeNode).not.toHaveBeenCalled();
    });
  });

  describe("Ctrl+Z / Ctrl+Y", () => {
    it("should undo on Ctrl+Z", () => {
      fireKey("z", { ctrlKey: true });
      expect(mockSlate.undoRedo.undo).toHaveBeenCalled();
    });

    it("should redo on Ctrl+Y", () => {
      fireKey("y", { ctrlKey: true });
      expect(mockSlate.undoRedo.redo).toHaveBeenCalled();
    });

    it("should redo on Ctrl+Shift+Z", () => {
      fireKey("z", { ctrlKey: true, shiftKey: true });
      expect(mockSlate.undoRedo.redo).toHaveBeenCalled();
    });
  });

  describe("Ctrl+A", () => {
    it("should select all nodes", () => {
      fireKey("a", { ctrlKey: true });
      expect(mockSlate.selectNodes).toHaveBeenCalledWith(
        mockSlate.nodes.allNodes,
        false
      );
    });
  });

  describe("Escape", () => {
    it("should deselect all", () => {
      fireKey("Escape");
      expect(mockSlate.clearSelection).toHaveBeenCalled();
    });
  });

  describe("Arrow keys", () => {
    it("should nudge selected nodes with arrow keys", () => {
      const node = { id: "n1", options: { x: 100, y: 200 }, position: vi.fn() };
      mockSlate.getSelectedNodes.mockReturnValue([node]);

      fireKey("ArrowUp");
      expect(node.position).toHaveBeenCalledWith(100, 195);

      fireKey("ArrowDown");
      expect(node.position).toHaveBeenCalledWith(100, 205);

      fireKey("ArrowLeft");
      expect(node.position).toHaveBeenCalledWith(95, 200);

      fireKey("ArrowRight");
      expect(node.position).toHaveBeenCalledWith(105, 200);
    });

    it("gives the arrows to a host that took them over: true keeps the key, false leaves it to the canvas", () => {
      const node = { id: "n1", options: { x: 100, y: 200 }, position: vi.fn() };
      mockSlate.getSelectedNodes.mockReturnValue([node]);
      const seen: string[] = [];
      let claim: ((e: KeyboardEvent) => boolean | void) | null = (e) => { seen.push(e.key); return e.key !== "ArrowUp"; };
      mockSlate.arrowKeysClaim = () => claim;

      fireKey("ArrowRight");
      fireKey("ArrowLeft");
      expect(seen).toEqual(["ArrowRight", "ArrowLeft"]);
      expect(node.position).not.toHaveBeenCalled();

      // false (here for ArrowUp): the canvas nudges as before
      fireKey("ArrowUp");
      expect(node.position).toHaveBeenCalledWith(100, 195);

      // given back: the canvas has every arrow again, and the handler hears nothing
      claim = null;
      seen.length = 0;
      fireKey("ArrowDown");
      expect(seen).toEqual([]);
      expect(node.position).toHaveBeenCalledWith(100, 205);
    });

    it("a claimed arrow does not move the keyboard focus between notes, and other keys are not offered", () => {
      const a = document.createElement("div");
      a.tabIndex = 0;
      canvasHost.appendChild(a);
      const nodes = [{ id: "a", svgGroup: { node: a }, options: {} }];
      mockSlate.getAllNodes = vi.fn().mockReturnValue(nodes);
      const claim = vi.fn().mockReturnValue(true);
      mockSlate.arrowKeysClaim = () => claim;

      fireKey("ArrowRight");
      expect(document.activeElement).not.toBe(a);
      fireKey("Escape");
      fireKey("Enter");
      expect(claim).toHaveBeenCalledTimes(1);
      expect(mockSlate.clearSelection).toHaveBeenCalled();
    });

    it("a host handler that throws still keeps the key from the canvas", () => {
      const node = { id: "n1", options: { x: 100, y: 200 }, position: vi.fn() };
      mockSlate.getSelectedNodes.mockReturnValue([node]);
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      mockSlate.arrowKeysClaim = () => () => { throw new Error("boom"); };
      fireKey("ArrowUp");
      expect(node.position).not.toHaveBeenCalled();
      expect(warn).toHaveBeenCalled();
    });

    it("a selected governed note's own keys still come before the host's", () => {
      const node = { id: "card", options: { x: 0, y: 0 }, position: vi.fn() };
      mockSlate.getSelectedNodes.mockReturnValue([node]);
      const onKeyDown = vi.fn().mockReturnValue(true);
      mockSlate.governanceOf = () => ({ policy: { onKeyDown } });
      const claim = vi.fn().mockReturnValue(true);
      mockSlate.arrowKeysClaim = () => claim;
      fireKey("ArrowLeft");
      expect(onKeyDown).toHaveBeenCalledTimes(1);
      expect(claim).not.toHaveBeenCalled();
    });
  });

  describe("enable/disable", () => {
    it("should ignore keys when disabled", () => {
      keyboard.disable();
      fireKey("Escape");
      expect(mockSlate.clearSelection).not.toHaveBeenCalled();
    });

    it("should process keys when re-enabled", () => {
      keyboard.disable();
      keyboard.enable();
      fireKey("Escape");
      expect(mockSlate.clearSelection).toHaveBeenCalled();
    });
  });

  describe("input fields", () => {
    it("should not intercept keys when target is an input", () => {
      const input = document.createElement("input");
      document.body.appendChild(input);
      input.focus();

      const event = new KeyboardEvent("keydown", {
        key: "Delete",
        bubbles: true,
      });
      Object.defineProperty(event, "target", { value: input });
      document.dispatchEvent(event);

      expect(mockSlate.removeNode).not.toHaveBeenCalled();
      document.body.removeChild(input);
    });
  });
  describe("typing with one note selected (type-to-edit)", () => {
    let note: any;

    /** A key press as the browser delivers it: targeted at whatever has focus. */
    function press(key: string, opts: KeyboardEventInit = {}, target: EventTarget = document.body) {
      const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...opts });
      target.dispatchEvent(event);
      return event;
    }

    beforeEach(() => {
      const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
      group.setAttribute("tabindex", "0");
      canvasHost.appendChild(group);
      note = {
        id: "n1",
        options: { x: 100, y: 200, text: "Field recording" },
        position: vi.fn(),
        svgGroup: { node: group },
        canEditTextInline: vi.fn().mockReturnValue(true),
        editor: {
          startInline: vi.fn().mockReturnValue(true),
          isInlineEditing: vi.fn().mockReturnValue(false),
        },
      };
      mockSlate.getSelectedNodes.mockReturnValue([note]);
      mockSlate.selectedNodes = [note];
      mockSlate.getAllNodes = vi.fn().mockReturnValue([note]);
    });

    it("opens the editor with the caret at the end and the typed character appended", () => {
      const event = press("x");
      expect(note.editor.startInline).toHaveBeenCalledTimes(1);
      expect(note.editor.startInline).toHaveBeenCalledWith({ caret: "end", insert: "x", heldKey: "x" });
      expect(event.defaultPrevented).toBe(true);
    });

    it("takes capitals, digits, punctuation and characters outside the basic plane", () => {
      for (const key of ["T", "7", "-", "é", "😀"]) press(key, { shiftKey: key === "T" });
      expect(note.editor.startInline.mock.calls.map((call: any[]) => call[0].insert)).toEqual(["T", "7", "-", "é", "😀"]);
    });

    it("types letters that are shortcuts only with Ctrl/Cmd, and leaves the chords alone", () => {
      for (const key of ["z", "y", "a", "c", "v", "d", "g", "[", "]"]) press(key);
      expect(note.editor.startInline).toHaveBeenCalledTimes(9);
      expect(mockSlate.undoRedo.undo).not.toHaveBeenCalled();
      expect(mockSlate.undoRedo.redo).not.toHaveBeenCalled();

      note.editor.startInline.mockClear();
      press("z", { ctrlKey: true });
      press("z", { metaKey: true, shiftKey: true });
      press("y", { ctrlKey: true });
      expect(mockSlate.undoRedo.undo).toHaveBeenCalledTimes(1);
      expect(mockSlate.undoRedo.redo).toHaveBeenCalledTimes(2);
      expect(note.editor.startInline).not.toHaveBeenCalled();
    });

    it("ignores Ctrl, Cmd and Alt chords, composition and non-character keys", () => {
      press("x", { ctrlKey: true });
      press("x", { metaKey: true });
      press("x", { altKey: true });
      press("x", { isComposing: true });
      for (const key of ["Shift", "Tab", "Dead", "Process", "F5", "PageDown", "Home"]) press(key);
      expect(note.editor.startInline).not.toHaveBeenCalled();
    });

    it("keeps '?' as the shortcuts reference", async () => {
      mockSlate.announce = vi.fn();
      press("?", { shiftKey: true });
      await vi.waitFor(() => expect(mockSlate.announce).toHaveBeenCalled());
      expect(note.editor.startInline).not.toHaveBeenCalled();
      // (who listens hears the keys themselves, never of a console)
      expect(mockSlate.announce).toHaveBeenCalledTimes(1);
      expect(mockSlate.announce.mock.calls[0][0]).toMatch(/^Keys: Tab .*Enter .*Delete .*Z/);
      expect(mockSlate.announce.mock.calls[0][0]).not.toMatch(/console/i);
      const reference = (console.log as any).mock.calls.map((call: any[]) => String(call[0])).join("\n");
      expect(reference).toContain("SlateboxJS Keyboard Shortcuts");
      expect(reference).not.toContain("F2");
    });

    it("leaves Delete, arrows and Escape doing what they did", () => {
      press("ArrowUp");
      expect(note.position).toHaveBeenCalledWith(100, 195);
      press("Escape");
      expect(mockSlate.clearSelection).toHaveBeenCalledTimes(1);
      press("Delete");
      expect(mockSlate.removeNode).toHaveBeenCalledWith("n1");
      expect(note.editor.startInline).not.toHaveBeenCalled();
    });

    it("F2 and Enter still open the editor the rename way, with no options", () => {
      press("F2");
      expect(note.editor.startInline).toHaveBeenLastCalledWith();
      press("Enter");
      expect(note.editor.startInline).toHaveBeenCalledTimes(2);
      expect(note.editor.startInline).toHaveBeenLastCalledWith();
    });

    it("never starts for a note that cannot be edited (read-only, comment-only, locked, artwork)", () => {
      note.canEditTextInline.mockReturnValue(false);
      const event = press("x");
      expect(note.editor.startInline).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    });

    it("never starts with two notes selected, or with none", () => {
      const second = { ...note, id: "n2", editor: { startInline: vi.fn(), isInlineEditing: vi.fn() } };
      mockSlate.getSelectedNodes.mockReturnValue([note, second]);
      press("x");
      mockSlate.getSelectedNodes.mockReturnValue([]);
      press("x");
      expect(note.editor.startInline).not.toHaveBeenCalled();
      expect(second.editor.startInline).not.toHaveBeenCalled();
    });

    it("does not open a second editor while one is open", () => {
      note.editor.isInlineEditing.mockReturnValue(true);
      press("x");
      expect(note.editor.startInline).not.toHaveBeenCalled();
    });

    it("leaves a key the host already handled", () => {
      const event = new KeyboardEvent("keydown", { key: "x", bubbles: true, cancelable: true });
      event.preventDefault();
      document.body.dispatchEvent(event);
      expect(note.editor.startInline).not.toHaveBeenCalled();
    });

    it("types when focus is on the selected note itself", () => {
      press("x", {}, note.svgGroup.node);
      expect(note.editor.startInline).toHaveBeenCalledWith({ caret: "end", insert: "x", heldKey: "x" });
    });

    it("leaves keys to other controls: outside the canvas, another note, a canvas button", () => {
      const outside = document.createElement("button");
      document.body.appendChild(outside);
      const otherNote = document.createElementNS("http://www.w3.org/2000/svg", "g");
      const plug = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      canvasHost.append(otherNote, plug);
      for (const target of [outside, otherNote, plug]) press("x", {}, target);
      expect(note.editor.startInline).not.toHaveBeenCalled();
      outside.remove();
    });

    it("Space types from the page, but on a focused note it still means select", () => {
      press(" ");
      expect(note.editor.startInline).toHaveBeenCalledWith({ caret: "end", insert: " ", heldKey: " " });

      note.editor.startInline.mockClear();
      note.svgGroup.node.focus();
      press(" ", {}, note.svgGroup.node);
      expect(note.editor.startInline).not.toHaveBeenCalled();
      expect(mockSlate.selectNodes).toHaveBeenCalledWith([note], false);
    });

    it("does nothing at all while keyboard handling is disabled", () => {
      keyboard.disable();
      press("x");
      expect(note.editor.startInline).not.toHaveBeenCalled();
    });
  });
});
