// A secondary press is the context menu's, never a click (Node.ts setupSelectionBehavior). A right button was
// already kept out at pointerup; a Mac's Control-click is reported as button 0 with ctrlKey on both pointerdown and
// pointerup, so it used to select the note and count as the first or second click of a double click (a click, then
// a Control-click for the menu, opened the editor). The press is now refused on pointerdown.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
const realPlatform = Object.getOwnPropertyDescriptor(window.navigator, "platform");
function setPlatform(value: string) {
  Object.defineProperty(window.navigator, "platform", { configurable: true, get: () => value });
}
beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
afterEach(() => {
  if (realPlatform) Object.defineProperty(window.navigator, "platform", realPlatform);
  else delete (window.navigator as any).platform;
  document.body.innerHTML = "";
});
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox;
  else delete proto.getBBox;
});

describe("a note pressed with a secondary click", () => {
  let slate: Slate | null = null;
  afterEach(() => {
    try {
      slate?.destroy();
    } catch {}
    slate = null;
  });

  async function note() {
    const host = document.createElement("div");
    document.body.appendChild(host);
    slate = new Slate(host, {} as any);
    const node: any = slate.addNode({ id: "A", x: 100, y: 100, width: 160, height: 80, text: "Note" } as any);
    await node.ready;
    const edit = vi.spyOn(node, "handleDoubleClickEdit").mockImplementation(() => {});
    const select = vi.spyOn(slate, "selectNodes");
    return { node, edit, select };
  }

  /** One mouse click on the note's group: pointerdown then pointerup at the same spot. */
  function click(node: any, init: { button?: number; ctrlKey?: boolean; shiftKey?: boolean; metaKey?: boolean } = {}) {
    for (const type of ["pointerdown", "pointerup"]) {
      const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: 150, clientY: 140, button: 0, ...init });
      Object.defineProperty(event, "pointerType", { value: "mouse" });
      node.svgGroup.node.dispatchEvent(event);
    }
  }

  it("two plain clicks still ask for the editor", async () => {
    setPlatform("MacIntel");
    const { node, edit, select } = await note();
    click(node);
    click(node);
    expect(select).toHaveBeenCalledTimes(2);
    expect(edit).toHaveBeenCalledTimes(1);
  });

  it("on a Mac, a click then a Control-click opens no editor and the Control-click selects nothing", async () => {
    setPlatform("MacIntel");
    const { node, edit, select } = await note();
    click(node);
    click(node, { ctrlKey: true });
    expect(edit).not.toHaveBeenCalled();
    expect(select).toHaveBeenCalledTimes(1);
  });

  it("on a Mac, a Control-click then a click opens no editor", async () => {
    setPlatform("MacIntel");
    const { node, edit } = await note();
    click(node, { ctrlKey: true });
    click(node);
    expect(edit).not.toHaveBeenCalled();
  });

  it("a right click, either side of a click, opens no editor", async () => {
    setPlatform("Win32");
    const { node, edit } = await note();
    click(node);
    click(node, { button: 2 });
    click(node, { button: 2 });
    expect(edit).not.toHaveBeenCalled();
  });

  it("on Windows and Linux, Control-click still adds the note to the selection", async () => {
    for (const platform of ["Win32", "Linux x86_64"]) {
      setPlatform(platform);
      const { node, select } = await note();
      click(node, { ctrlKey: true });
      expect(select).toHaveBeenCalledWith([node], true);
      slate?.destroy();
      slate = null;
    }
  });

  it("on a Mac, Shift-click and Command-click still add the note to the selection", async () => {
    setPlatform("MacIntel");
    const { node, select } = await note();
    click(node, { shiftKey: true } as any);
    click(node, { metaKey: true } as any);
    expect(select.mock.calls).toEqual([[[node], true], [[node], true]]);
  });
});
