// The canvas by keyboard and by ear, on a real Slate: what is announced, what Enter acts on, and where the focus is.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
const open: any[] = [];

beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
afterEach(() => {
  for (const slate of open.splice(0)) try { slate.destroy(); } catch { /* already gone */ }
  document.body.innerHTML = "";
});
afterAll(() => { if (hadBBox) proto.getBBox = realBBox; else delete proto.getBBox; });

/** Longer than a new note waits to be announced (100 ms) and the live region to be filled (50 ms). */
const heard = () => new Promise((done) => setTimeout(done, 220));
const NAMES = ["Request arrives", "Check reply", "Approve it", "Send reply", "Archive"];

/** A slate with these notes, its history begun, and everything it hands over from now on in `said`. */
const make = async (names = NAMES) => {
  const slate: any = new Slate(document.body.appendChild(document.createElement("div")), {} as any);
  open.push(slate);
  for (const [i, text] of names.entries()) await slate.addNode({ id: `n${i}`, text, x: 100 + i * 300, y: 100, width: 160, height: 80 }).ready;
  await heard();
  slate.undoRedo.forceSnapshot();
  const said: string[] = [];
  const announce = slate.announce.bind(slate);
  slate.announce = (text: string, ...rest: any[]) => { said.push(text); announce(text, ...rest); };
  return { slate, said };
};
/** Two people on one slate: what `mine` sends is laid on `theirs`. */
const together = async () => {
  const mine = await make(), theirs = await make();
  const sends: Promise<unknown>[] = [];
  const broadcast = mine.slate.broadcast.bind(mine.slate);
  mine.slate.broadcast = (type: string, data: any) => {
    broadcast(type, data);
    sends.push(Promise.resolve(theirs.slate.collab.invoke({ type, data: JSON.parse(JSON.stringify(data)) })));
  };
  return { mine, theirs, settled: async () => { await Promise.all(sends); await heard(); } };
};
const undo = async (slate: any, step: "undo" | "redo" = "undo") => { slate[step](); await slate.undoRedo.whenRestored(); };
const texts = (slate: any) => slate.nodes.allNodes.map((n: any) => n.options.text).sort();

describe("what is announced", () => {
  it("opening a slate announces none of its notes; adding one still does", async () => {
    const { slate } = await make();
    const json = slate.exportJSON();
    const other = await make([]);
    await other.slate.loadJSON(json);
    await heard();
    expect(texts(other.slate)).toEqual([...NAMES].sort());
    expect(other.said).toEqual([]);
    await other.slate.addNode({ id: "new", text: "Ask the manager", x: 0, y: 400, width: 160, height: 80 }).ready;
    await heard();
    expect(other.said).toEqual(["Node added: Ask the manager"]);
  });

  it("Undo and Redo say so once, to the one who pressed them, and nothing to a colleague", async () => {
    const { mine, theirs, settled } = await together();
    mine.slate.removeNode("n4");
    mine.slate.undoRedo.forceSnapshot();
    await settled();
    mine.said.length = theirs.said.length = 0;
    await undo(mine.slate);
    await settled();
    expect(texts(mine.slate)).toEqual([...NAMES].sort());
    expect(texts(theirs.slate)).toEqual([...NAMES].sort());
    expect(mine.said).toEqual(["Undone."]);
    expect(theirs.said).toEqual([]);
    await undo(mine.slate, "redo");
    await settled();
    expect(mine.said).toEqual(["Undone.", "Redone."]);
    expect(theirs.said).toEqual([]);
    expect(texts(theirs.slate)).toEqual(texts(mine.slate));
  });

  it("an Undo with nothing left to undo says nothing", async () => {
    const { slate, said } = await make();
    while (slate.undoRedoState().canUndo) await undo(slate);
    said.length = 0;
    await undo(slate);
    await heard();
    expect(said).toEqual([]);
  });
});
