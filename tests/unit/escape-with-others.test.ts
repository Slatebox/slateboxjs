// Escape while someone else works on the same note, on a real Slate: their words and their lines are never lost.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
const realInner = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "innerText");
let slate: any = null;

beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
  Object.defineProperty(HTMLElement.prototype, "innerText", { configurable: true, get() { return this.textContent; } });
});
afterEach(() => {
  try { slate?.destroy(); } catch { /* already gone */ }
  slate = null;
  document.body.innerHTML = "";
});
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox; else delete proto.getBBox;
  if (realInner) Object.defineProperty(HTMLElement.prototype, "innerText", realInner); else delete (HTMLElement.prototype as any).innerText;
});

const make = async (...notes: Array<{ id: string; text: string }>) => {
  slate = new Slate(document.body.appendChild(document.createElement("div")), {} as any);
  for (const [i, note] of notes.entries()) await slate.addNode({ ...note, x: 100 + i * 300, y: 100, width: 160, height: 80 }).ready;
  slate.undoRedo.forceSnapshot();
};
const box = () => document.querySelector(".sb-inline-editor") as HTMLElement;
const escape = () => box().dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
/** Bo's change, as it arrives: applied here, never sent from here. */
const fromBo = (id: string, text: string) => slate.collab.invoke({ type: "onNodeTextChanged", data: { id, text } });

describe("Escape with someone else on the note", () => {
  it("nothing typed: their words stay and nothing is sent", async () => {
    await make({ id: "A", text: "Mine" });
    slate.nodes.one("A").editor.startInline();
    fromBo("A", "Bo rewrote this");
    const sent = vi.spyOn(slate, "broadcast");
    escape();
    expect(slate.nodes.one("A").options.text).toBe("Bo rewrote this");
    expect(sent.mock.calls.filter(([type]) => type === "onNodeTextChanged")).toEqual([]);
  });

  it("both typed: the words finished last are on the note", async () => {
    await make({ id: "A", text: "Mine" });
    slate.nodes.one("A").editor.startInline();
    box().textContent = "Mine, longer";
    fromBo("A", "Bo rewrote this");
    escape();
    expect(slate.nodes.one("A").options.text).toBe("Mine, longer");
  });

  it("a new empty note stays once they wrote in it or drew a line to it, and goes when nobody used it", async () => {
    await make({ id: "A", text: "First" }, { id: "words", text: "" }, { id: "line", text: "" }, { id: "unused", text: "" });
    slate.nodes.one("A").relationships.addAssociation(slate.nodes.one("unused"));
    const leave = async (id: string, meanwhile: () => void) => {
      slate.nodes.one(id).editor.startInline({ fresh: true });
      await import("../../src/core/freshNote").then(() => new Promise((done) => setTimeout(done)));
      meanwhile();
      escape();
      return Boolean(slate.nodes.one(id));
    };
    expect(await leave("words", () => fromBo("words", "Bo's words"))).toBe(true);
    expect(slate.nodes.one("words").options.text).toBe("Bo's words");
    expect(await leave("line", () => slate.nodes.one("A").relationships.addAssociation(slate.nodes.one("line")))).toBe(true);
    // the line it was made with is no use by someone else
    expect(await leave("unused", () => {})).toBe(false);
  });

  it("the note it was made from is selected again; one made on its own leaves nothing selected", async () => {
    const { openedFresh, leftFresh } = await import("../../src/core/freshNote");
    await make({ id: "A", text: "First" }, { id: "from-A", text: "" }, { id: "to-A", text: "" }, { id: "alone", text: "" });
    slate.nodes.one("A").relationships.addAssociation(slate.nodes.one("from-A"));
    slate.nodes.one("to-A").relationships.addAssociation(slate.nodes.one("A"));
    for (const [id, selected] of [["from-A", ["A"]], ["to-A", ["A"]], ["alone", []]] as Array<[string, string[]]>) {
      const node = slate.nodes.one(id);
      slate.selectNodes([node]);
      const since = { text: "", fresh: Date.now() };
      openedFresh(node, since);
      leftFresh(node, since, true);
      expect(slate.nodes.one(id)).toBeFalsy();
      expect(slate.getSelectedNodes().map((n: any) => n.id)).toEqual(selected);
    }
  });

  it("when the code that takes it away came late, a note with a line stays and one without goes", async () => {
    const { openedFresh, leftFresh } = await import("../../src/core/freshNote");
    await make({ id: "A", text: "First" }, { id: "lined", text: "" }, { id: "alone", text: "" });
    slate.nodes.one("A").relationships.addAssociation(slate.nodes.one("lined"));
    for (const [id, stays] of [["lined", true], ["alone", false]] as Array<[string, boolean]>) {
      const node = slate.nodes.one(id);
      const since = { text: "", fresh: Date.now() - 5000 };
      openedFresh(node, since);
      leftFresh(node, since, false);
      expect(Boolean(slate.nodes.one(id))).toBe(stays);
    }
  });
});
