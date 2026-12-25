// What stands once an undo or a redo is drawn, on a real slate: what others changed while it waited or was drawn, and what
// its person changed after pressing, stay on top of it; the room is told the slate as it then is, once.
import { describe, it, expect, vi, beforeEach } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { Collab } from "../../src/core/Collab";
import { stepMethods } from "../../src/core/ownSteps";

beforeEach(() => {
  for (const k of ["log", "warn", "error"] as const) vi.spyOn(console, k).mockImplementation(() => {});
  (window as any).Element.prototype.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});

const note = (id: string, xPos: number) => ({
  options: { id, text: id, shape: "rectangle", vectorPath: "rectangle", xPos, yPos: 10, width: 200, height: 80, backgroundColor: "#ffffff" },
  relationships: { associations: [] },
});
const settle = (ms = 30) => new Promise((r) => setTimeout(r, ms));
const doc = (s: any) => JSON.parse(s.exportJSON());
const said = (json: any) => Object.fromEntries(json.nodes.map((n: any) => [n.options.id, `${n.options.text}@${n.options.xPos}`]));

/** A slate with a, b and c, on which its person has reworded a ("one", then "two"). */
async function start() {
  const box = document.createElement("div");
  document.body.appendChild(box);
  const s: any = new Slate(box, { id: "s", name: "S" } as any);
  await s.loadJSON(JSON.stringify({ options: { id: "s", name: "S" }, shareId: "x", nodes: [note("a", 0), note("b", 300), note("c", 600)] }));
  await settle();
  s.undoRedo.clear();
  s.undoRedo.snap(true);
  for (const words of ["one", "two"]) {
    s.getNode("a").options.text = words;
    s.undoRedo.snap(true);
  }
  const sent: any[] = [];
  const was = s.broadcast.bind(s);
  s.broadcast = (type: string, data: any) => {
    if (type === "onSlateReplaced") sent.push(JSON.parse(data.snapshot));
    return was(type, data);
  };
  return { s, sent, history: s.undoRedo };
}
/** The person changes a note by hand. */
const mine = (s: any, id: string, options: Record<string, unknown>) => {
  Object.assign(s.getNode(id).options, options);
  s.recordUndoFor("onNodeOptionsChanged");
};
/** The room's changes are being laid for a while (Collab.ts run). */
const roomIsBusy = (s: any) => {
  s.collab ??= new Collab(s);
  s.collab.run(() => settle());
  return s.collab.whenApplied();
};
/** Runs `then` while the next undo is drawn: it has begun, and is not done. */
const whileDrawn = (history: any, then: () => void) => new Promise<void>((done) => {
  let drawing: Promise<void> | null = null;
  Object.defineProperty(history, "drawing", {
    configurable: true,
    get: () => drawing,
    set: (now) => {
      drawing = now;
      if (!now) return;
      Object.defineProperty(history, "drawing", { configurable: true, writable: true, value: now });
      then();
      done();
    },
  });
});

describe("an undo and what happens after it is pressed", () => {
  it("someone else's change under way as it is pressed stays", async () => {
    const { s, sent, history } = await start();
    const theirs = s.othersChange(async () => {
      await settle();
      s.getNode("b").options.x = 350;
      await settle();
    });
    history.undo();
    await theirs;
    await history.whenRestored();
    expect(said(doc(s))).toEqual({ a: "one@0", b: "b@350", c: "c@600" });
    expect(sent.map(said)).toEqual([{ a: "one@0", b: "b@350", c: "c@600" }]);
    history.redo();
    await history.whenRestored();
    expect(said(doc(s))).toEqual({ a: "two@0", b: "b@350", c: "c@600" });
  });

  it("someone else's change that begins while it is drawn waits, and stays", async () => {
    const { s, sent, history } = await start();
    let theirs: Promise<void> | undefined;
    history.undo();
    await whileDrawn(history, () => { theirs = s.othersChange(() => { s.getNode("b").options.x = 350; }); });
    await history.whenRestored();
    await theirs;
    expect(said(doc(s))).toEqual({ a: "one@0", b: "b@350", c: "c@600" });
    expect(said(sent[0]).a).toBe("one@0");
    history.undo();
    await history.whenRestored();
    expect(said(doc(s))).toEqual({ a: "a@0", b: "b@350", c: "c@600" });
  });

  it("two pressed one after the other go back two steps, a redo comes forward one, others' change in all", async () => {
    const { s, sent, history } = await start();
    const theirs = s.othersChange(async () => { await settle(); s.getNode("b").options.x = 350; });
    history.undo();
    history.undo();
    await theirs;
    await history.whenRestored();
    expect(sent.map((each) => said(each).a)).toEqual(["one@0", "a@0"]);
    expect(said(doc(s))).toEqual({ a: "a@0", b: "b@350", c: "c@600" });
    history.redo();
    await history.whenRestored();
    expect(said(doc(s))).toEqual({ a: "one@0", b: "b@350", c: "c@600" });
  });

  for (const [when, press] of [
    ["while it waits", async (_: any, change: () => void) => change()],
    ["while it is drawn", whileDrawn],
  ] as const) {
    it(`the person's own move ${when} stays, and the room is told`, async () => {
      const { s, sent, history } = await start();
      const theirs = roomIsBusy(s);
      history.undo();
      await press(history, () => mine(s, "c", { x: 650 }));
      await theirs;
      await history.whenRestored();
      expect(said(doc(s))).toEqual({ a: "one@0", b: "b@300", c: "c@650" });
      expect(said(sent.at(-1))).toEqual({ a: "one@0", b: "b@300", c: "c@650" });
      // it is a step of its own
      history.undo();
      await history.whenRestored();
      expect(said(doc(s))).toEqual({ a: "one@0", b: "b@300", c: "c@600" });
    });

    it(`new words of theirs in the very note it takes back, ${when}, win over it`, async () => {
      const { s, sent, history } = await start();
      const theirs = roomIsBusy(s);
      history.undo();
      await press(history, () => mine(s, "a", { text: "three" }));
      await theirs;
      await history.whenRestored();
      expect(said(doc(s)).a).toBe("three@0");
      expect(said(sent.at(-1)).a).toBe("three@0");
    });

    it(`a note they delete ${when} stays deleted`, async () => {
      const { s, sent, history } = await start();
      const theirs = roomIsBusy(s);
      history.undo();
      await press(history, () => s.removeNode("c"));
      await theirs;
      await history.whenRestored();
      expect(Object.keys(said(doc(s)))).toEqual(["a", "b"]);
      expect(Object.keys(said(sent.at(-1)))).toEqual(["a", "b"]);
    });
  }

  describe("a teammate's whole slate, sent before they heard of the undo, laid as soon as it is drawn", () => {
    /** Ben undid something of his own: his slate is `was` with what he changed. */
    const bens = (s: any, was: any, change: (notes: Record<string, any>) => void) => {
      change(Object.fromEntries(was.nodes.map((n: any) => [n.options.id, n.options])));
      s.collab ??= new Collab(s);
      s.collab.run(async () => {
        await s.whenBuilt();
        const before = s.undoRedo.beforeRemote();
        await s.collab.handleRemotePackage({ type: "onSlateReplaced", data: { snapshot: JSON.stringify(was) } });
        s.undoRedo.absorbRemote(before);
      });
    };

    it("does not take the undo back, and what he changed stays", async () => {
      const { s, sent, history } = await start();
      const was = doc(s);
      history.undo();
      await whileDrawn(history, () => bens(s, was, ({ b }) => { b.x = b.xPos = 350; }));
      await history.whenRestored();
      expect(said(doc(s))).toEqual({ a: "one@0", b: "b@350", c: "c@600" });
      expect(sent.map(said)).toEqual([{ a: "one@0", b: "b@350", c: "c@600" }]);
      history.redo();
      await history.whenRestored();
      expect(said(doc(s))).toEqual({ a: "two@0", b: "b@350", c: "c@600" });
    });

    it("where he changed the very words the undo takes back, his stay", async () => {
      const { s, sent, history } = await start();
      const was = doc(s);
      history.undo();
      await whileDrawn(history, () => bens(s, was, ({ a }) => { a.text = "his"; }));
      await history.whenRestored();
      expect(said(doc(s)).a).toBe("his@0");
      expect(said(sent.at(-1)).a).toBe("his@0");
    });

    it("a deleted note the undo brings back is there, and one it takes away is not", async () => {
      const { s, sent, history } = await start();
      s.removeNode("c");
      history.forceSnapshot();
      const was = doc(s);
      history.undo();
      await whileDrawn(history, () => bens(s, was, ({ b }) => { b.x = b.xPos = 350; }));
      await history.whenRestored();
      expect(said(doc(s))).toEqual({ a: "two@0", b: "b@350", c: "c@600" });
      expect(said(sent.at(-1))).toEqual({ a: "two@0", b: "b@350", c: "c@600" });
      const now = doc(s);
      history.redo();
      await whileDrawn(history, () => bens(s, now, ({ b }) => { b.x = b.xPos = 400; }));
      await history.whenRestored();
      expect(said(doc(s))).toEqual({ a: "two@0", b: "b@400" });
      expect(said(sent.at(-1))).toEqual({ a: "two@0", b: "b@400" });
    });

    it("the person's own move meanwhile stays too", async () => {
      const { s, sent, history } = await start();
      const was = doc(s);
      history.undo();
      await whileDrawn(history, () => { mine(s, "c", { x: 650 }); bens(s, was, ({ b }) => { b.x = b.xPos = 350; }); });
      await history.whenRestored();
      expect(said(doc(s))).toEqual({ a: "one@0", b: "b@350", c: "c@650" });
      expect(said(sent.at(-1))).toEqual({ a: "one@0", b: "b@350", c: "c@650" });
    });
  });

  // (The field itself: waiting for a change that never ends would hold the whole run.)
  it("a fault as someone else's change is recorded leaves nothing to wait for", async () => {
    const { s, history } = await start();
    history.absorbRemote = () => { throw new Error("not recorded"); };
    await expect(s.othersChange(() => settle())).rejects.toThrow("not recorded");
    await settle();
    expect(s.othersDrawing).toBe(null);
  });

  it("nothing done meanwhile: it is one message, and the redo is still there", async () => {
    const { s, sent, history } = await start();
    history.undo();
    await history.whenRestored();
    await settle(600);
    expect(sent.map(said)).toEqual([{ a: "one@0", b: "b@300", c: "c@600" }]);
    expect(history.canRedo()).toBe(true);
    history.redo();
    await history.whenRestored();
    expect(said(doc(s)).a).toBe("two@0");
  });

  it("one that changes nothing tells the room nothing; one that only changes which note lies in front does", async () => {
    const { s, sent, history } = await start();
    s.collab = Object.assign(new Collab(s), stepMethods); // as in a live room (collabRoom.ts)
    history.restore(history.beforeRemote(), "undo");
    await history.whenRestored();
    expect(sent).toEqual([]);
    const now = history.beforeRemote();
    history.restore({ ...now, nodes: [...now.nodes].reverse() }, "undo");
    await history.whenRestored();
    expect(sent.map((json) => json.nodes.map((n: any) => n.options.id))).toEqual([["c", "b", "a"]]);
  });
});
