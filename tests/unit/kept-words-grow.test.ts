// A note's letters made larger by a plan (a Keep in Ask Slatebox, an agent's edit) stand at once as they do once the slate is loaded
// again: the note grows to its words, as a note does when it is drawn. Before, they were drawn shrunk into the box of the smaller
// letters until a reload (2026-12-27: a title 446 wide in the preview, 393 once kept, 446 again after Undo and Redo).
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { applySlateOperations } from "../../src/core/SlateOperations";

const proto = (window as any).Element.prototype, had = Object.prototype.hasOwnProperty.call(proto, "getBBox") ? proto.getBBox : null;
beforeEach(() => {
  for (const kind of ["log", "warn", "error"] as const) vi.spyOn(console, kind).mockImplementation(() => {});
  // A line of words is as tall as 1.15 of its letters, and 0.5 of them wide for each letter.
  proto.getBBox = function (this: Element) {
    const text = this.closest("text");
    if (!text) return { x: 0, y: 0, width: 80, height: 60 };
    const size = parseFloat(text.getAttribute("font-size") || "16"), lines = Math.max(1, text.querySelectorAll("tspan").length);
    return { x: 0, y: 0, width: 0.5 * size * (text.textContent || "").length, height: 1.15 * size * lines };
  };
});
afterAll(() => { if (had) proto.getBBox = had; else delete proto.getBBox; });

describe("words made larger by a plan", () => {
  const made: Slate[] = [];
  afterEach(() => { for (const slate of made.splice(0)) try { slate.destroy(); } catch { /* gone */ } document.body.innerHTML = ""; });
  const wait = () => new Promise((done) => setTimeout(done, 20));
  async function slateOf(options: Record<string, any>) {
    const el = document.createElement("div");
    el.id = `s${made.length}`;
    document.body.appendChild(el);
    const slate: any = new Slate(el, {} as any);
    made.push(slate);
    const node = slate.addNode({ id: "t", text: "Certificate", x: 0, y: 0, width: 900, height: 110, fontSize: 84, ...options });
    await node.ready;
    await wait();
    return { slate, node };
  }
  const shown = (node: any) => ({ transform: node.textElement.node.getAttribute("transform"), height: node.options.height });
  async function kept(options: Record<string, any>, changes: Record<string, any>, how = {}) {
    const { slate, node } = await slateOf(options);
    await applySlateOperations(slate, { message: "Larger", operations: [{ kind: "update_nodes", target: { ids: ["t"] }, changes }] } as any, how).applied;
    await wait();
    const fresh = await slateOf({ ...options, ...changes });
    return { now: shown(node), fresh: shown(fresh.node) };
  }

  for (const [name, how] of [["this person's edit", {}], ["a Keep the server holds", { send: false, as: "own" }], ["a run somebody else saved", { send: false, replay: true }]] as const)
    it(`${name}: as after a reload, at full size`, async () => {
      const { now, fresh } = await kept({}, { fontSize: 118 }, how);
      expect(fresh.transform).toBeNull();
      expect(now).toEqual(fresh);
      expect(now.height).toBeGreaterThan(130);
    });
  it("a lower box alone keeps its words whole too", async () => {
    const { now, fresh } = await kept({ height: 160 }, { height: 70 });
    expect(now).toEqual(fresh);
  });
  it("Undo gives the note its letters and its height again, and Redo what was kept", async () => {
    const { slate, node } = await slateOf({});
    await applySlateOperations(slate, { message: "Larger", operations: [{ kind: "update_nodes", target: { ids: ["t"] }, changes: { fontSize: 118 } }] } as any, { send: false, as: "own" }).applied;
    await wait();
    const now = shown(node), at = () => slate.nodes.one("t"), history = slate.undoRedo;
    history.undo();
    await history.whenRestored();
    await wait();
    expect([at().options.fontSize, shown(at())]).toEqual([84, { transform: null, height: 110 }]);
    history.redo();
    await history.whenRestored();
    await wait();
    expect([at().options.fontSize, shown(at())]).toEqual([118, now]);
  });
  it("a box larger than its words stays as it was given", async () => {
    const { now } = await kept({}, { fontSize: 90, height: 300 });
    expect(now.height).toBe(300);
  });
  it("smaller letters never make a note lower", async () => {
    const { now } = await kept({}, { fontSize: 40 });
    expect(now.height).toBe(110);
  });
});
