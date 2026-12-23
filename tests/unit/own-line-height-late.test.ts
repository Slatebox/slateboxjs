// The code that measures a note with its own line height (core/ownLines.ts) comes a while after the note is drawn: what
// happens meanwhile stands, the later fit is nobody's step, and its words stay where they are aligned.
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
let arrive: () => void = () => {};
const arrives = new Promise<void>((resolve) => (arrive = resolve));
vi.mock("../../src/core/ownLines", async (original) => (await arrives, original()));

// A face 1.21 of its size tall (ascent 0.969, descent 0.241); the text 100 px; a line box lineHeight x 100.
const SIZE = 100;
const FACE = 121;
const elementProto = (window as any).Element.prototype;
const canvasProto = (window as any).HTMLCanvasElement.prototype;
const had = { bbox: Object.prototype.hasOwnProperty.call(elementProto, "getBBox"), bboxFn: elementProto.getBBox, context: canvasProto.getContext };
let metrics = true;

beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  metrics = true;
  // Each line's box is the face's height, one line step (lineHeight x size, or 1.3 x size) below the last.
  elementProto.getBBox = function (this: Element) {
    const text = this.tagName === "tspan" ? this.closest("text") : this.tagName === "text" ? this : null;
    if (!text) return { x: 0, y: 0, width: 80, height: 60 };
    const step = (Number(text.closest("[data-step]")?.getAttribute("data-step")) || 1.3) * SIZE;
    const lines = Array.from(text.querySelectorAll("tspan"));
    // the box follows the text's own y and baseline, as in a browser (central: the box's middle; hanging: its cap top; else the alphabetic line)
    const base = text.getAttribute("dominant-baseline"), y0 = (Number(text.getAttribute("y")) || 0) - (base === "central" ? 60.5 : base === "hanging" ? 20 : 96.9);
    if (this.tagName === "tspan") return { x: 0, y: y0 + lines.indexOf(this as any) * step, width: 300, height: FACE };
    return { x: 0, y: y0, width: 300, height: (Math.max(1, lines.length) - 1) * step + FACE };
  };
  // The letters' ink: capitals and figures up to 0.73, an accented capital to 0.95, descenders to 0.21 below.
  canvasProto.getContext = function () {
    return {
      font: "",
      textBaseline: "alphabetic",
      measureText: (s: string) => ({
        width: s.length * 40,
        ...(metrics && {
          fontBoundingBoxAscent: 96.9,
          fontBoundingBoxDescent: 24.1,
          actualBoundingBoxAscent: /[ÅÉÖ]/.test(s) ? 95 : 73,
          actualBoundingBoxDescent: /[gjpqy]/.test(s) ? 21 : 0,
        }),
      }),
    };
  };
});
afterAll(() => {
  if (had.bbox) elementProto.getBBox = had.bboxFn;
  else delete elementProto.getBBox;
  canvasProto.getContext = had.context;
});


const wait = (ms = 30) => new Promise((resolve) => setTimeout(resolve, ms));
const note = (id: string, more: Record<string, any> = {}) => ({
  options: { id, text: "Ten", xPos: 0, yPos: 0, width: 1400, height: 40, fontSize: SIZE, lineHeight: 0.95, textYAlign: "top", shape: "rectangle", vectorPath: "rectangle", ...more },
  relationships: { associations: [] },
});

describe("the code that fits a note with its own line height comes later", () => {
  it("a size given meanwhile stands, undo brings no grown height back, and centred words stay centred", async () => {
    const el = document.createElement("div");
    el.id = "late";
    el.setAttribute("data-step", "0.95");
    document.body.appendChild(el);
    const onNotesSettled = vi.fn();
    const slate: any = new Slate(el, { events: { onNotesSettled } } as any);
    await slate.loadJSON(JSON.stringify({ _id: "s", shareId: "s", options: { name: "Late" }, nodes: [note("short"), note("sized", { yPos: 400 }), note("other", { yPos: 900, height: 200, lineHeight: undefined })] }));
    const height = (id: string) => slate.nodes.one(id).options.height;
    expect(height("short")).toBe(FACE + 14); // (by its text's box, until the code is there)
    slate.invoker.onNodeResized({ type: "onNodeResized", data: { id: "sized", width: 1400, height: 300 } });
    // a note this person adds, a step of their own, on another slate of the page
    const second = document.createElement("div");
    second.id = "added";
    second.setAttribute("data-step", "0.95");
    document.body.appendChild(second);
    const mine: any = new Slate(second, {} as any);
    await mine.loadJSON(JSON.stringify({ _id: "m", shareId: "m", options: { name: "Mine" }, nodes: [note("there", { height: 200, lineHeight: undefined })] }));
    await mine.addNode({ ...note("new").options, x: 0, y: 400 }).ready;
    mine.undoRedo.snap();
    mine.undoRedo.flushPending();
    arrive();
    await vi.waitFor(() => expect(height("short")).toBe(109));
    await wait();
    expect(height("sized")).toBe(300);
    expect(onNotesSettled.mock.calls.flatMap(([notes]) => notes).filter((n) => n.id === "short")).toEqual([{ id: "short", width: 1400, height: 109, before: { width: 1400, height: 40 } }]);
    // the later fit is no step of anyone's
    expect(slate.canUndo()).toBe(false);
    slate.nodes.one("other").setText("Changed");
    slate.undoRedo.flushPending();
    slate.undo();
    await vi.waitFor(() => expect(slate.nodes.one("other").options.text).toBe("Ten"));
    await wait();
    expect(height("short")).toBe(109);

    // an undo still takes the added note away, and a redo brings it at its fitted height
    expect(mine.nodes.one("new").options.height).toBe(109);
    mine.undo();
    await vi.waitFor(() => expect(mine.nodes.one("new")).toBeFalsy());
    await wait();
    expect(mine.nodes.one("new")).toBeFalsy();
    mine.redo();
    await vi.waitFor(() => expect(mine.nodes.one("new")).toBeTruthy());
    await wait();
    expect(mine.nodes.one("new").options.height).toBe(109);
    mine.destroy();

    // sized right after it is drawn, with the code there
    const added = slate.addNode({ ...note("added").options, x: 0, y: 0 });
    await added.ready;
    added.setSize(1400, 300);
    await wait();
    expect(added.options.height).toBe(300);

    // in a shape with less room than its box, and in a note too low for its words
    const middle = slate.addNode({ ...note("middle", { shape: "ellipse", vectorPath: "ellipse", textYAlign: "middle" }).options, x: 0, y: 0 });
    await middle.ready;
    middle.setText("Ten\nTen"); // (it grows: its words are laid out again while they are being measured)
    const grownAs = middle.textElement.node.getAttribute("transform");
    expect(grownAs).toMatch(/scale/);
    middle.centerText();
    expect(middle.textElement.node.getAttribute("transform")).toBe(grownAs);
    middle.setText("Ten");
    middle.setSize(1400, 60);
    expect(Number(/translate\(\S+ ([-\d.]+)\)/.exec(middle.textElement.node.getAttribute("transform"))![1])).toBeCloseTo(30, 0);
    slate.destroy();
  });
});
