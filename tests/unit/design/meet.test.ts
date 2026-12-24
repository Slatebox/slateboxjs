// Which notes the design part draws again when it meets them (link.ts meetNote), and which are stacked as notes on a page.
import { describe, expect, it } from "vitest";
import { redraw } from "../../../src/design/content";
import { Slate } from "../../../src/core/Slate";

describe("a note met beside a page", () => {
  it("is drawn again when a design lays it out or just stopped to, and left as it is drawn when it is an ordinary note", () => {
    const drawn = (options: any, changed?: boolean) => { let times = 0; redraw({ slate: {}, svgGroup: {}, textElement: {}, options, applyTextStyle: () => void (times += 1) }, changed); return times; };
    expect(drawn({ text: "Plain" })).toBe(0);
    expect(drawn({ text: "Plain", image: "a.png" })).toBe(0);
    for (const mine of [{ pageId: "p" }, { textFit: "fill" }, { slot: "picture" }, { imageCrop: { x: 0, y: 0, w: 1, h: 1 } }, { page: { v: 1, unit: "px", w: 1, h: 1 } }]) expect(drawn({ text: "Mine", ...mine }), JSON.stringify(mine)).toBe(1);
    expect(drawn({ text: "Was on a page" }, true)).toBe(1);
  });
});

describe("the order of a slate as it is loaded", () => {
  const size = { v: 1, unit: "px", w: 400, h: 300 };
  const settled = (...notes: any[]) => {
    let order = notes.map(({ id }) => id);
    const allNodes = notes.map((options, i) => ({ options: { x: i * 1000, y: 0, width: 400, height: 300, ...options } }));
    const nodes = { allNodes, one: (id: string) => allNodes.find((node) => node.options.id === id), setOrder: (ids: string[]) => void (order = ids) };
    Slate.prototype.keepFramesBehind.call({ nodes, keepLinesUnderNotes() {} } as any);
    return order;
  };
  it("puts a page behind the notes on it", () => expect(settled({ id: "n", pageId: "P" }, { id: "P", page: size })).toEqual(["P", "n"]));
  it("leaves two pages where they are when one names the other as its page: a page is on none", () => expect(settled({ id: "Q", pageId: "P", page: size }, { id: "P", page: size })).toEqual(["Q", "P"]));
});
