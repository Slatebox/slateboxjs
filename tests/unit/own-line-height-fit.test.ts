// A note that carries its own line height (options.lineHeight) grows to its lines as that line height sets them, as CSS
// sets a line, and never less than where the ink of its letters reaches (core/ownLines.ts wordsNeed). Every other note measures by its text's box, as before.
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";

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
    if (this.tagName === "tspan") return { x: 0, y: lines.indexOf(this as any) * step, width: 300, height: FACE };
    return { x: 0, y: 0, width: 300, height: (Math.max(1, lines.length) - 1) * step + FACE };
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

// The code that measures them (core/ownLines.ts) is its own chunk, fetched once such a note is drawn: here, once up front.
beforeAll(() => Promise.all([import("../../src/core/noteSettle"), import("../../src/core/ownLines")]));

const tick = () => new Promise((resolve) => setTimeout(resolve, 5));

describe("a note with its own line height grows to its lines, never past its ink", () => {
  let made: Slate[] = [];
  afterEach(() => {
    for (const slate of made) {
      try { slate.destroy(); } catch {}
    }
    made = [];
    document.body.innerHTML = "";
  });

  async function drawn(options: Record<string, any>) {
    const el = document.createElement("div");
    el.id = `s${made.length}`;
    if (options.lineHeight) el.setAttribute("data-step", String(options.lineHeight));
    document.body.appendChild(el);
    const slate = new Slate(el, {} as any);
    made.push(slate);
    const node: any = slate.addNode({ id: "n", x: 0, y: 0, width: 1400, height: 20, fontSize: SIZE, textYAlign: "top", ...options } as any);
    await node.ready;
    await tick();
    return node;
  }

  it("without its own line height a note measures by its text's box, as before", async () => {
    expect((await drawn({ text: "Ten" })).options.height).toBe(FACE + 14);
    expect((await drawn({ text: "Ågypj" })).options.height).toBe(FACE + 14);
  });

  it("with it: capitals take their lines (0.95 x 100 and 14), letters that reach lower take their ink and a little room", async () => {
    expect((await drawn({ text: "Ten", lineHeight: 0.95 })).options.height).toBe(95 + 14);
    // the descender's ink ends 3.1 above the face's foot: 121 - 3.1 and 2 of room
    expect((await drawn({ text: "Ågypj", lineHeight: 0.95 })).options.height).toBe(120);
  });

  it("never taller than its text's box, and a line height above the face measures as the box does", async () => {
    expect((await drawn({ text: "Ågypj", lineHeight: 1.6 })).options.height).toBe(FACE + 14);
  });

  it("typing grows it a line at a time, by its line height", async () => {
    const node = await drawn({ text: "Ten", lineHeight: 0.95 });
    node.setText("Ten\nTen");
    await tick();
    expect(node.options.height).toBe(2 * 95 + 14);
    node.setText("Ten\nTen\nTen");
    await tick();
    expect(node.options.height).toBe(3 * 95 + 14);
  });

  it("a note stored taller keeps its height", async () => {
    expect((await drawn({ text: "Ten", lineHeight: 0.95, height: 300 })).options.height).toBe(300);
  });

  it("its words are not shrunk to fit at the height it grew to", async () => {
    const node = await drawn({ text: "Ten", lineHeight: 0.95 });
    expect(node.textElement.node.getAttribute("transform")).toBeNull();
  });

  it("where letters' ink cannot be measured, or with a text inset, it measures by its text's box", async () => {
    metrics = false;
    expect((await drawn({ text: "Ten", lineHeight: 0.95 })).options.height).toBe(FACE + 14);
    metrics = true;
    expect((await drawn({ text: "Ten", lineHeight: 0.95, textInset: { top: 0.1 } })).options.height).toBe(FACE + 14);
  });
});

describe("words that need more than a custom shape are shrunk about the edge they are aligned to", () => {
  let made: Slate[] = [];
  afterEach(() => {
    for (const slate of made) {
      try { slate.destroy(); } catch {}
    }
    made = [];
    document.body.innerHTML = "";
  });

  // A custom outline never grows (Node.fitHeightToText): its words shrink to fit. The shrink's pivot, from its transform.
  async function shrunk(options: Record<string, any>) {
    const el = document.createElement("div");
    el.id = `c${made.length}`;
    if (options.lineHeight) el.setAttribute("data-step", String(options.lineHeight));
    document.body.appendChild(el);
    const slate = new Slate(el, {} as any);
    made.push(slate);
    const node: any = slate.addNode({ id: "n", x: 0, y: 0, width: 1400, height: 60, fontSize: SIZE, shape: "custom", vectorPath: "M0 0L100 0L100 100L0 100Z",
      fillRule: "nonzero", textBox: { x: 0, y: 0, w: 1, h: 1 }, ...options } as any);
    await node.ready;
    await tick();
    return node;
  }
  const pivot = (node: any) => {
    const m = /^translate\(([-\d.e]+) ([-\d.e]+)\) scale\(([\d.]+)\)/.exec(node.textElement.node.getAttribute("transform") || "");
    return m ? { y: Number(m[2]), scale: Number(m[3]) } : null;
  };
  // The text's box (the mock above): its lines one step apart, each the face's height.
  const box = (lines: number, lineHeight: number) => ({ top: 0, bottom: (lines - 1) * lineHeight * SIZE + FACE });

  for (const lines of [1, 2, 5]) for (const lineHeight of [0.9, 0.95, 1.2, 1.6, 2]) for (const word of ["Ten", "Ågypj"]) {
    const text = Array(lines).fill(word).join("\n");
    it(`${lines} line(s) of ${word} at line height ${lineHeight}: bottom words keep their foot, top words their head, middle words their middle`, async () => {
      const { top, bottom } = box(lines, lineHeight);
      const at = { top, bottom, middle: (top + bottom) / 2 };
      for (const align of ["bottom", "top", "middle"] as const) {
        const node = await shrunk({ text, lineHeight, textYAlign: align });
        expect(node.options.height).toBe(60);
        const p = pivot(node);
        expect(p, align).not.toBeNull();
        expect(p!.scale).toBeLessThan(1);
        expect(p!.y, align).toBeCloseTo(at[align], 3);
      }
    });
  }

  it("a note made smaller afterwards shrinks its words again about the same edge", async () => {
    const node = await shrunk({ text: "Ten\nTen", lineHeight: 0.95, textYAlign: "bottom", height: 400 });
    expect(node.textElement.node.getAttribute("transform")).toBeNull();
    node.setSize(1400, 80);
    node.centerText();
    await tick();
    expect(pivot(node)!.y).toBeCloseTo(box(2, 0.95).bottom, 3);
  });

  it("a word longer than the note shrinks by its text's box, as before", async () => {
    const node = await shrunk({ text: "Ten", lineHeight: 0.95, textYAlign: "bottom", width: 100, height: 400 });
    expect(node.options.height).toBe(400);
    expect(pivot(node)!.y).toBeCloseTo(box(1, 0.95).bottom, 3);
  });
});

describe("the host is told the size such a note settles at, never one it passed through", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("loaded at the height its lines take: nothing is told, and it keeps that height", async () => {
    const el = document.createElement("div");
    el.id = "told";
    el.setAttribute("data-step", "0.95");
    document.body.appendChild(el);
    const onNotesSettled = vi.fn();
    const slate = new Slate(el, { events: { onNotesSettled } } as any);
    await slate.loadJSON(JSON.stringify({ _id: "s", shareId: "s", options: { name: "Told" }, nodes: [
      { options: { id: "fits", text: "Ten", xPos: 0, yPos: 0, width: 1400, height: 109, fontSize: SIZE, lineHeight: 0.95, textYAlign: "top", shape: "rectangle", vectorPath: "rectangle" }, relationships: { associations: [] } },
      { options: { id: "short", text: "Ten", xPos: 0, yPos: 300, width: 1400, height: 40, fontSize: SIZE, lineHeight: 0.95, textYAlign: "top", shape: "rectangle", vectorPath: "rectangle" }, relationships: { associations: [] } },
    ] }) as any);
    await vi.waitFor(() => expect(onNotesSettled).toHaveBeenCalled());
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect((slate.nodes.one("fits") as any).options.height).toBe(109);
    expect(onNotesSettled.mock.calls.flatMap(([notes]) => notes)).toEqual([{ id: "short", width: 1400, height: 109, before: { width: 1400, height: 40 } }]);
    slate.destroy();
  });
});
