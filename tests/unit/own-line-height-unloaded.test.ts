// The code that measures a note with its own line height (core/ownLines.ts) cannot be fetched (offline, or a page left
// open across a release): the note keeps the height its text's box gave it, the host is told that size, nothing throws.
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
vi.mock("../../src/core/ownLines", () => {
  throw new Error("Failed to fetch dynamically imported module");
});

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

describe("the code that fits a note with its own line height cannot be fetched", () => {
  it("the note keeps its text's box, and the host is told that size, as before that code", async () => {
    const el = document.createElement("div");
    document.body.appendChild(el);
    const onNotesSettled = vi.fn();
    const slate: any = new Slate(el, { events: { onNotesSettled } } as any);
    await slate.loadJSON(JSON.stringify({ _id: "s", shareId: "s", options: { name: "Offline" }, nodes: [note("short")] }));
    await vi.waitFor(() => expect(onNotesSettled).toHaveBeenCalled());
    await wait();
    expect(slate.nodes.one("short").options.height).toBe(FACE + 14);
    expect(onNotesSettled.mock.calls.flatMap(([notes]) => notes).filter((n: any) => n.id === "short")).toEqual([
      { id: "short", width: 1400, height: FACE + 14, before: { width: 1400, height: 40 } },
    ]);
    slate.destroy?.();
  });
});
