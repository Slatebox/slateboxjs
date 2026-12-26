import { describe, expect, it, vi } from "vitest";
import { settleNotes, withContent } from "../../../src/design/content";

vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

describe("a page color that also changes the ink of its labels", () => {
  const ink = { type: "onNodeTextChanged", data: { id: "label", fontColor: "#ffffff" } };
  const words = { type: "onNodeTextChanged", data: { ...ink.data, text: "New title" } };

  function fixture() {
    const measured: string[] = [];
    const slate: any = { nodes: { one: (id: string) => id === "label" ? node : undefined } };
    const node: any = {
      id: "label", slate, svgGroup: {}, textElement: {},
      options: { id: "label", pageId: "p", text: "New title", fontFamily: "serif", width: 240, height: 72, fontSize: 16 },
      textArea() { measured.push("now"); return { width: 240, height: 72 }; },
      centerText() {},
      get ready() { measured.push("later"); return new Promise<void>(() => {}); },
    };
    return { measured, slate, node };
  }

  it("does not write a missing text layout on a color change, even after the plan draws", () => {
    const { measured, slate, node } = fixture();
    expect(withContent(slate, [ink])).toEqual([ink]);
    settleNotes(slate, [ink], [node]);
    expect(measured).toEqual([]);
    expect(node.options.textSet).toBeUndefined();
  });

  it("does lay out a text edit in the same batch, regardless of order", () => {
    for (const batch of [[ink, words], [words, ink]]) {
      const { measured, slate, node } = fixture();
      expect(withContent(slate, batch)).toHaveLength(3);
      settleNotes(slate, batch, [node]);
      expect(measured).toEqual(["now", "later"]);
      expect(node.options.textSet.lines).toEqual(["New title"]);
    }
  });
});
