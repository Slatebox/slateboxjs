import { describe, it, expect, vi, beforeEach } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { Collab } from "../../src/core/Collab";
import { loadGuard } from "../../src/index";
import { applySlateOperations } from "../../src/core/SlateOperations";
import { Color } from "@svgdotjs/svg.js";

// One note the canvas can't draw stops nothing else and is never left out of what the page saves (2026-12-22): a
// colour this canvas can't read made a note's drawing fail, and the load stopped before any line was drawn, so the
// page held no lines and its next save removed every line of the slate, for everyone. Each case is a page loading a
// slate (opening it, someone else's Undo arriving, its own undo, loading it again in place), and what its save then
// sends: the difference between the slate it had and the slate it holds.

beforeEach(() => {
  for (const k of ["log", "warn", "error"] as const) vi.spyOn(console, k).mockImplementation(() => {});
  (window as any).Element.prototype.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
// a note whose drawing fails rejects its own ready; nothing else waits on it
process.on("unhandledRejection", () => {});

// What stops a note's drawing, and a colour the canvas is made unable to read (load-guard-roads.test.ts says more).
const MARK = "#0a0b0c";
const readColour = (Color.prototype as any).init;
(Color.prototype as any).init = function (a: unknown, ...rest: unknown[]) {
  if (typeof a === "string" && a.toLowerCase() === MARK) throw new TypeError("a colour this canvas can't read");
  return readColour.call(this, a, ...rest);
};
const UNDRAWN: Record<string, Record<string, unknown>> = {
  "no fill": { backgroundColor: null },
  "a gradient without stops": { fillGradient: { type: "linear" } },
  "a gradient with an empty stop": { fillGradient: { type: "linear", stops: [{ offset: 0, color: "#ffffff" }, null] } },
  "a path that isn't text": { vectorPath: 5 },
  ...Object.fromEntries(["backgroundColor", "borderColor", "foregroundColor"].map((f) => [`${f} a colour this canvas cannot read`, { [f]: MARK }])),
};

const note = (id: string, extra: Record<string, unknown> = {}, to: string[] = []) => ({
  options: { id, text: "words of " + id, shape: "rectangle", vectorPath: "rectangle", xPos: 10 + 250 * "abcd".indexOf(id), yPos: 10, width: 200, height: 80, backgroundColor: "#ffffff", ...extra },
  relationships: { associations: to.map((c) => ({ id: id + c, parentId: id, childId: c, lineColor: "#333333", lineWidth: 2 })) },
});
// four notes in a ring of four lines; b painted with `paint`
const ring = (paint: Record<string, unknown> = {}) => ({
  options: { id: "s", name: "S" },
  shareId: "x",
  nodes: [note("a", {}, ["b"]), note("b", paint, ["c"]), note("c", {}, ["d"]), note("d", {}, ["a"])],
});

const settle = (ms = 60) => new Promise((r) => setTimeout(r, ms));
const exported = (s: any) => JSON.parse(s.exportJSON());
const lines = (doc: any) => Object.fromEntries(doc.nodes.map((n: any) => [n.options.id, n.relationships.associations.map((a: any) => a.childId)]));

/** What a save sends: each note property ("options.text", "relationships") that differs, and the notes added or gone. */
function sent(before: any, after: any): string[] {
  const props = (n: any) => {
    const out: Record<string, string> = { relationships: JSON.stringify(n.relationships ?? null) };
    for (const [k, v] of Object.entries(n.options ?? {})) out["options." + k] = JSON.stringify(v ?? null);
    return out;
  };
  const was = new Map(before.nodes.map((n: any) => [n.options.id, props(n)]));
  const out: string[] = [];
  for (const n of after.nodes) {
    const id = n.options.id, then = was.get(id) as Record<string, string> | undefined;
    if (!then) { out.push(`${id} added`); continue; }
    const now = props(n);
    for (const k of new Set([...Object.keys(then), ...Object.keys(now)])) if (then[k] !== now[k]) out.push(`${id} ${k}`);
    was.delete(id);
  }
  for (const id of was.keys()) out.push(`${id} removed`);
  return out.sort();
}

async function page(doc?: any) {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const s: any = new Slate(el as any, { id: "s" } as any);
  s.collab = s.collab ?? new Collab(s);
  if (doc) { await s.loadJSON(JSON.stringify(doc), false, true); await settle(); }
  return s;
}

const RING = { a: ["b"], b: ["c"], c: ["d"], d: ["a"] };

describe("a note this canvas can't draw stops nothing else and is kept in the save", () => {
  for (const [cause, paint] of Object.entries(UNDRAWN)) {
    it(`opening a slate with ${cause} on one note: the load ends, every note and line is there`, async () => {
      const s = await page();
      const documentLoaded = vi.spyOn(s.collab, "documentLoaded");
      const snap = vi.spyOn(s.undoRedo, "snap");
      await expect(s.loadJSON(JSON.stringify(ring(paint)), false, true)).resolves.toBeUndefined();
      await settle();
      expect(s.getNode("b")._initFailed).toBe(true);
      const doc = exported(s);
      expect(lines(doc)).toEqual(RING);
      expect(doc.nodes.find((n: any) => n.options.id === "b").options).toMatchObject(paint);
      // the load finished: the room was told, and the undo history starts here
      expect(documentLoaded).toHaveBeenCalled();
      expect(snap).toHaveBeenCalledWith(true);
      // opened again from its own save, it saves nothing
      const again = await page(doc);
      expect(sent(doc, exported(again))).toEqual([]);
    });
  }

  it("someone else's Undo arriving with such a note: the page takes the room's slate and its save sends only that note's colour", async () => {
    const s = await page(ring());
    const before = exported(s);
    await s.collab.exe({ type: "onSlateReplaced", data: { snapshot: JSON.stringify(ring({ vectorPath: 5 })) } });
    await settle();
    expect(s.getNode("b")._initFailed).toBe(true);
    await settle();
    expect(lines(exported(s))).toEqual(RING);
    expect(sent(before, exported(s))).toEqual(["b options.vectorPath"]);
  });

  it("its own undo on a slate with such a note: back to what it was, nothing else sent", async () => {
    const s = await page(ring({ vectorPath: 5 }));
    expect(s.getNode("b")._initFailed).toBe(true);
    s.undoRedo.clear();
    s.undoRedo.snap(true);
    await settle(400);
    const before = exported(s);
    await applySlateOperations(s, { message: "Renamed.", operations: [{ kind: "update_nodes", target: { ids: ["a"] }, changes: { text: "mine" } }] }, { userMessage: "rename a to mine" }).applied;
    await settle(400);
    expect(sent(before, exported(s))).toEqual(["a options.text"]);
    s.undoRedo.undo();
    await s.undoRedo.whenRestored();
    await settle();
    expect(lines(exported(s))).toEqual(RING);
    expect(sent(before, exported(s))).toEqual([]);
  });

  it("the same slate loaded again in place: nothing changes, nothing is sent", async () => {
    const s = await page(ring({ fillGradient: { type: "linear" } }));
    expect(s.getNode("b")._initFailed).toBe(true);
    const before = exported(s);
    await s.loadJSON(JSON.stringify(before), true, true);
    await settle();
    expect(sent(before, exported(s))).toEqual([]);
  });

  it("two pages: one whose slate holds such a note presses Undo; the other takes its slate and loses no line", async () => {
    const a = await page(ring({ backgroundColor: null }));
    expect(a.getNode("b")._initFailed).toBe(true);
    const b = await page(ring());
    a.undoRedo.clear();
    a.undoRedo.snap(true);
    await settle(400);
    const snapshots: string[] = [];
    a.broadcast = (type: string, data: any) => { if (type === "onSlateReplaced") snapshots.push(data.snapshot); };
    await applySlateOperations(a, { message: "Renamed.", operations: [{ kind: "update_nodes", target: { ids: ["c"] }, changes: { text: "theirs" } }] }, { userMessage: "rename c to theirs" }).applied;
    await settle(400);
    a.undoRedo.undo();
    await a.undoRedo.whenRestored();
    await settle();
    expect(snapshots.length).toBeGreaterThan(0);
    await b.collab.exe({ type: "onSlateReplaced", data: { snapshot: snapshots.at(-1) } });
    await settle();
    // it holds what the room sent, all of it: its save sends nothing of its own
    expect(lines(exported(b))).toEqual(RING);
    expect(sent(JSON.parse(snapshots.at(-1)!), exported(b))).toEqual([]);
    expect(exported(b).nodes.find((n: any) => n.options.id === "c").options.text).toBe("words of c");
  });

  it("a note that can't even be made is kept as it was read: the others load, and the save holds it", async () => {
    const s = await page();
    const add = s.addNode.bind(s);
    s.addNode = (o: any) => { if (o.id === "b") throw new Error("can't make it"); return add(o); };
    const doc = ring();
    await expect(s.loadJSON(JSON.stringify(doc), false, true)).resolves.toBeUndefined();
    await settle();
    const out = exported(s);
    expect(out.nodes.map((n: any) => n.options.id).sort()).toEqual(["a", "b", "c", "d"]);
    expect(out.nodes.find((n: any) => n.options.id === "b")).toEqual(doc.nodes[1]);
    expect(lines(out)).toEqual(RING);
    // read again in place, it is still there once
    await s.loadJSON(JSON.stringify(doc), true, true);
    await settle();
    expect(sent(out, exported(s))).toEqual([]);
    // made at last (the same document, read where it can be made): the note made, nothing kept twice
    s.addNode = add;
    await s.loadJSON(JSON.stringify(doc), true, true);
    await settle();
    expect(exported(s).nodes.filter((n: any) => n.options.id === "b").length).toBe(1);
    expect(lines(exported(s))).toEqual(RING);
    // a new document read in its place takes it away
    await s.loadJSON(JSON.stringify({ options: { id: "s" }, nodes: [note("a")] }), false, true);
    await settle();
    expect(exported(s).nodes.map((n: any) => n.options.id)).toEqual(["a"]);
  });
});

it("the engine says it has the load guard: the app sends it with each save", () => {
  expect(loadGuard).toBe(1);
});
