// The overview map follows the slate however a note came or went: a plan, another person's change, an undo. It heard
// only of changes made by hand on that canvas, so notes an agent added never showed in it.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { applySlateOperations } from "../../src/core/SlateOperations";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
let slate: any = null;

beforeEach(async () => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
  slate = new Slate(document.body.appendChild(document.createElement("div")), { birdsEye: { enabled: true } } as any);
  await slate.addNode({ id: "A", text: "First", x: 100, y: 100, width: 160, height: 80, backgroundColor: "#ffffff" }).ready;
  slate.undoRedo.forceSnapshot();
  slate.birdsEye.enable();
  await settled();
  expect(drawn()).toEqual(["A"]);
});
afterEach(() => {
  try { slate?.destroy(); } catch { /* already gone */ }
  slate = null;
  document.body.innerHTML = "";
});
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox; else delete proto.getBBox;
});

/** The map draws once changes have settled (300 ms). */
const settled = () => new Promise((done) => setTimeout(done, 450));
const shapes = (): Map<string, any> => slate.birdsEye.nodeShapes;
const drawn = () => [...shapes().keys()].sort();
const plan = (...operations: any[]): any => ({ message: "Done.", operations });
const add = plan({ kind: "add_nodes", count: 1, shape: "rectangle", text: "New", x: 900, y: 600, ids: ["B"] });

describe("the overview map", () => {
  it("shows the notes a plan adds, their new color, and not the ones it takes away", async () => {
    await applySlateOperations(slate, add).applied;
    await settled();
    expect(drawn()).toEqual(["A", "B"]);
    await applySlateOperations(slate, plan({ kind: "update_nodes", target: { ids: ["B"] }, changes: { backgroundColor: "#cc0000" } })).applied;
    await settled();
    expect(shapes().get("B").attr("fill")).toBe("#cc0000");
    await applySlateOperations(slate, plan({ kind: "delete_nodes", target: { ids: ["A"] } }), { userMessage: "delete the first note" }).applied;
    await settled();
    expect(drawn()).toEqual(["B"]);
  });

  it("shows a run someone else saved", async () => {
    await applySlateOperations(slate, add, { send: false }).applied;
    await settled();
    expect(drawn()).toEqual(["A", "B"]);
  });

  it("shows a note that comes from another person", async () => {
    slate.collab.exe({ type: "onNodeAdded", data: { nodeOptions: { id: "C", xPos: 500, yPos: 100, width: 100, height: 60, text: "Hers" } } });
    await settled();
    expect(drawn()).toEqual(["A", "C"]);
  });

  it("follows an undo", async () => {
    await applySlateOperations(slate, add).applied;
    await settled();
    expect(drawn()).toEqual(["A", "B"]);
    await slate.undoRedo.undo();
    await settled();
    expect(slate.getAllNodes().map((node: any) => node.id)).toEqual(["A"]);
    expect(drawn()).toEqual(["A"]);
  });

  it("draws once for many changes, and not at all when it is off", async () => {
    const refresh = vi.spyOn(slate.birdsEye, "refresh");
    for (let i = 0; i < 20; i++) slate.collab.exe({ type: "onNodeColorChanged", data: { id: "A", color: "#00ff00" } });
    await settled();
    expect(refresh).toHaveBeenCalledTimes(1);
    slate.birdsEye.disable();
    slate.collab.exe({ type: "onNodeColorChanged", data: { id: "A", color: "#0000ff" } });
    await settled();
    expect(refresh).toHaveBeenCalledTimes(1);
  });
});
