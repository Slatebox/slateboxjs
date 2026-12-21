// The code that takes an unused new note away comes on demand. When Escape is pressed before it is here, the note stays,
// whatever is done to it before the code arrives: nobody's words or changes are ever taken with it.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";

const proto = (window as any).Element.prototype;
const realBBox = Object.getOwnPropertyDescriptor(proto, "getBBox");
const realInner = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "innerText");
let slate: any = null;
let arrive: () => void;

beforeEach(async () => {
  vi.resetModules();
  vi.spyOn(console, "warn").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
  Object.defineProperty(HTMLElement.prototype, "innerText", { configurable: true, get() { return this.textContent; } });
  const gate = new Promise<void>((done) => { arrive = done; });
  vi.doMock("../../src/core/freshNote", async (real) => { await gate; return await real(); });
  await import("../../src/vendor/svg-connectable/svg.connectable.js");
  await import("../../src/core/mainParts");
  const { Slate } = await import("../../src/core/Slate");
  slate = new Slate(document.body.appendChild(document.createElement("div")), {} as any);
  for (const [i, note] of [{ id: "A", text: "First" }, { id: "new", text: "" }].entries()) {
    await slate.addNode({ ...note, x: 100 + i * 300, y: 100, width: 160, height: 80 }).ready;
  }
  slate.undoRedo.forceSnapshot();
});
afterEach(() => {
  vi.doUnmock("../../src/core/freshNote");
  try { slate?.destroy(); } catch { /* already gone */ }
  slate = null;
  document.body.innerHTML = "";
  if (realBBox) Object.defineProperty(proto, "getBBox", realBBox); else delete proto.getBBox;
  if (realInner) Object.defineProperty(HTMLElement.prototype, "innerText", realInner); else delete (HTMLElement.prototype as any).innerText;
});

const note = () => slate.nodes.one("new");
const box = () => document.querySelector(".sb-inline-editor") as HTMLElement | null;
const escape = () => box()!.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
const here = async () => {
  arrive();
  await import("../../src/core/freshNote");
  await new Promise((done) => setTimeout(done, 20));
};
const reload = async (text: string) => {
  const json = JSON.parse(await slate.exportJSON());
  for (const n of json.nodes) if (n.options.id === "new") n.options.text = text;
  await slate.loadJSON(JSON.stringify(json));
};

describe("Escape on an empty new note before the code that takes it away is here", () => {
  const meanwhile: Record<string, [() => unknown, string]> = {
    "nothing": [() => {}, ""],
    "someone writes in it": [() => slate.collab.invoke({ type: "onNodeTextChanged", data: { id: "new", text: "Bo" } }), "Bo"],
    "it is colored": [() => slate.collab.invoke({ type: "onNodeColorChanged", data: { id: "new", color: "#ff0000", opacity: 1 } }), ""],
    "it is moved": [() => note().position(900, 300), ""],
    "the slate loads again with someone's words in it": [() => reload("Bo's words"), "Bo's words"],
    "the slate loads again": [() => reload(""), ""],
  };
  for (const [what, [act, text]] of Object.entries(meanwhile)) {
    it(`meanwhile ${what}: the note stays`, async () => {
      note().editor.startInline({ fresh: true });
      escape();
      expect(box()).toBeNull();
      await act();
      const sent = vi.spyOn(slate, "removeNode");
      await here();
      expect(note()?.options.text).toBe(text);
      expect(sent).not.toHaveBeenCalled();
    });
  }

  it("the next new note, with the code here, goes as usual", async () => {
    note().editor.startInline({ fresh: true });
    escape();
    await here();
    note().editor.startInline({ fresh: true });
    escape();
    expect(note()).toBeFalsy();
  });
});
