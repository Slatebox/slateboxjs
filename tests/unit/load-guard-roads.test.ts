import { describe, it, expect, vi, beforeEach } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { Collab } from "../../src/core/Collab";

// Every road a slate is read by, with a note or a line this canvas can't draw (load-guard.test.ts has why): each keeps
// every note and line, and what its save would then send holds only what the person or the incoming slate changed. A
// note that couldn't be drawn takes a teammate's changes as a drawn one does, so this person's next Undo never puts a
// teammate's older words, or a line they took away, back in the room.

beforeEach(() => {
  for (const k of ["log", "warn", "error"] as const) vi.spyOn(console, k).mockImplementation(() => {});
  (window as any).Element.prototype.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
process.on("unhandledRejection", () => {});

const note = (id: string, extra: Record<string, unknown> = {}, to: string[] = []) => ({
  options: { id, text: "words of " + id, shape: "rectangle", vectorPath: "rectangle", xPos: 10, yPos: 10, width: 200, height: 80, backgroundColor: "#ffffff", ...extra },
  relationships: { associations: to.map((c) => ({ id: id + c, parentId: id, childId: c, lineColor: "#333333", lineWidth: 2 })) },
});
/** count notes n0.., each with a line to the next (the last to n0); n1, or its line, painted with what is given. */
const chain = (count: number, badNote: Record<string, unknown> | null = null, badLine: Record<string, unknown> | null = null) => ({
  options: { id: "s", name: "S" },
  shareId: "x",
  nodes: Array.from({ length: count }, (_, i) => {
    const one: any = note("n" + i, i === 1 && badNote ? badNote : {}, ["n" + ((i + 1) % count)]);
    if (i === 1 && badLine) Object.assign(one.relationships.associations[0], badLine);
    one.options.xPos = 250 * (i % 8);
    one.options.yPos = 120 * Math.floor(i / 8);
    return one;
  }),
});

const settle = (ms = 60) => new Promise((r) => setTimeout(r, ms));
const out = (s: any) => JSON.parse(s.exportJSON());
const lineIds = (doc: any) => new Set<string>(doc.nodes.flatMap((n: any) => n.relationships.associations.map((a: any) => a.id)));
/** The notes and lines of `want` the page no longer holds. */
const lost = (want: any, s: any) => {
  const doc = out(s), notes = new Set(doc.nodes.map((n: any) => n.options.id)), lines = lineIds(doc);
  return { notes: want.nodes.filter((n: any) => !notes.has(n.options.id)).map((n: any) => n.options.id), lines: [...lineIds(want)].filter((id) => !lines.has(id)) };
};
/** What a save sends: each note property that differs, and the notes added or gone. */
function sent(before: any, after: any): string[] {
  const props = (n: any) => {
    const p: Record<string, string> = { relationships: JSON.stringify(n.relationships ?? null) };
    for (const [k, v] of Object.entries(n.options ?? {})) p["options." + k] = JSON.stringify(v ?? null);
    return p;
  };
  const was = new Map(before.nodes.map((n: any) => [n.options.id, props(n)]));
  const diff: string[] = [];
  for (const n of after.nodes) {
    const then = was.get(n.options.id) as Record<string, string> | undefined;
    if (!then) { diff.push(`${n.options.id} added`); continue; }
    const now = props(n);
    for (const k of new Set([...Object.keys(then), ...Object.keys(now)])) if (then[k] !== now[k]) diff.push(`${n.options.id} ${k}`);
    was.delete(n.options.id);
  }
  for (const id of was.keys()) diff.push(`${id} removed`);
  return diff.sort();
}
const make = () => {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const s: any = new Slate(el as any, { id: "s" } as any);
  s.collab = s.collab ?? new Collab(s);
  return s;
};
const start = async (doc: any) => { const s = make(); await s.loadJSON(JSON.stringify(doc), false, true); await settle(20); return s; };
const failed = (s: any, id = "n1") => Boolean(s.getNode(id)?._initFailed);

const KINDS: Record<string, [Record<string, unknown> | null, Record<string, unknown> | null]> = {
  "a note": [{ backgroundColor: "rgb(1 2 3)" }, null],
  "a line": [null, { lineColor: "rgb(1 2 3)" }],
  "both": [{ foregroundColor: "rgb(1 2 3)" }, { lineColor: "rgb(1 2 3)" }],
};
// how a page comes to hold the slate `doc`, from `good` (the same slate, every note and line drawable)
const ROADS: Record<string, (doc: any, good: any) => Promise<any>> = {
  "opened": async (doc) => { const s = make(); await s.loadJSON(JSON.stringify(doc), false, true); return s; },
  "someone else's Undo, or a style they put on, changed or took off": async (doc, good) => {
    const s = await start(good);
    await s.collab.exe({ type: "onSlateReplaced", data: { snapshot: JSON.stringify(doc) } });
    return s;
  },
  "a style put on, changed or taken off here, or coming back online with a redraw": async (doc, good) => {
    const s = await start(good);
    await s.ownStep(() => s.invoker.onSlateReplaced({ type: "onSlateReplaced", data: { snapshot: JSON.stringify(doc) } }));
    return s;
  },
  "an older version restored in place": async (doc, good) => { const s = await start(good); await s.loadJSON(JSON.stringify(doc)); return s; },
  "read over the slate it has (merged)": async (doc, good) => {
    const s = await start({ ...good, nodes: good.nodes.filter((n: any) => n.options.id !== "n1") });
    await s.loadJSON(JSON.stringify(doc), true, true);
    return s;
  },
  "its own undo, then redo": async (doc) => {
    const s = await start(doc);
    s.undoRedo.clear();
    s.undoRedo.snap(true);
    s.getNode("n3").setText("mine");
    s.undoRedo.snap(true);
    s.undoRedo.undo();
    await s.undoRedo.whenRestored();
    s.undoRedo.redo();
    await s.undoRedo.whenRestored();
    return s;
  },
};

describe("every road a slate is read by keeps a note or line this canvas can't draw", () => {
  for (const [road, go] of Object.entries(ROADS)) for (const [kind, [badNote, badLine]] of Object.entries(KINDS)) {
    it(`${road}, with ${kind} it can't draw: every note and line kept, nothing else sent`, async () => {
      const good = chain(23), doc = chain(23, badNote, badLine);
      const s = await go(doc, good);
      await settle(30);
      expect(lost(doc, s)).toEqual({ notes: [], lines: [] });
      if (badNote) expect(failed(s)).toBe(true);
      // what the page now sends, against the slate it was given: nothing of its own but the words it wrote
      const own = road.startsWith("its own") ? ["n3 options.text"] : [];
      const theirs = out(await start(doc));
      expect(sent(theirs, out(s)).filter((p) => !own.includes(p))).toEqual([]);
    }, 20000);
  }
});

// What stops a note's drawing on this canvas (svg.js 3.2.8), measured: a colour that starts with rgb( and isn't three
// whole numbers, as a note's fill, border or words; no fill; a gradient without its list of stops, or with an empty
// one; a path or a shape that isn't text.
const CAUSES: Record<string, Record<string, unknown>> = {
  ...Object.fromEntries(["backgroundColor", "borderColor", "foregroundColor"].flatMap((field) =>
    ["rgb(1 2 3)", "rgb(10%,20%,30%)", "rgb(1.5,2,3)", "rgb(1,2,3,0.5)", "rgb(-1,2,3)", "rgb(1,2,3"].map((c) => [`${field} ${c}`, { [field]: c }]))),
  "backgroundColor null": { backgroundColor: null },
  "a gradient without stops": { fillGradient: { type: "linear" } },
  "a gradient with an empty stop": { fillGradient: { type: "linear", stops: [{ offset: 0, color: "#fff" }, null] } },
  "a path that isn't text": { vectorPath: 5 },
  ...Object.fromEntries([5, true, {}, []].map((v) => [`a shape ${JSON.stringify(v)} that isn't text, with no path`, { shape: v, vectorPath: undefined }])),
};

describe("each thing that stops a note's drawing: the note isn't drawn, and the slate keeps it and every line", () => {
  for (const [cause, paint] of Object.entries(CAUSES)) {
    it(cause, async () => {
      const doc = chain(5, paint);
      const s = make();
      await expect(s.loadJSON(JSON.stringify(doc), false, true)).resolves.toBeUndefined();
      await settle(30);
      expect(failed(s)).toBe(true);
      expect(lost(doc, s)).toEqual({ notes: [], lines: [] });
      const again = await start(out(s));
      expect(sent(out(s), out(again))).toEqual([]);
    });
  }
});

// A teammate's change of each kind, to the note that couldn't be drawn: it holds what a drawn note holds afterwards.
const id = "n1";
const CHANGES: Record<string, any> = {
  onNodeTextChanged: { id, text: "new words", fontSize: 30 },
  onNodesMove: { nodeOptions: [{ id, xPos: 900, yPos: 700 }], dur: 0 },
  onNodePositioned: { id, location: { x: 900, y: 700 }, duration: 0 },
  onNodeResized: { id, width: 333, height: 222, x: 5, y: 6 },
  onNodeRotated: { id, rotate: { rotationAngle: 45 } },
  onNodeColorChanged: { id, color: "#00ff00" },
  onNodeBorderPropertiesChanged: { id, prop: "borderWidth", val: 7 },
  onNodeShapeChanged: { id, shape: "ellipse" },
  onNodeImageChanged: { id, img: "https://x.test/a.png", w: 5, h: 5 },
  onNodeLinkAdded: { id, link: { type: "url", data: "https://x.test" } },
  onNodeLocked: { id },
  onNodeOptionsChanged: { id, options: { isCategory: true } },
  onNodeAITextChanged: { id, ai: { a: 1 } },
  onNodeEffectChanged: { id, filter: { apply: "vect", id: "dropShadow" } },
  onNodePaintChanged: { id, elevation: "e2" },
  onNodeTypeChanged: { id, letterSpacing: 2 },
  addRelationship: { id: "new", parentId: id, childId: "n4", lineColor: "#111", lineWidth: 1 },
  removeRelationship: { id: "n1n2", parentId: id, childId: "n2" },
  onLinePropertiesChanged: [{ id, associationId: "n1n2", prop: "lineWidth", val: 9 }],
  onLineColorChanged: { color: "#abcdef" },
  onNodeToFront: { id },
};

describe("a teammate's change to a note that couldn't be drawn is taken as a drawn note takes it", () => {
  for (const [type, data] of Object.entries(CHANGES)) {
    it(type, async () => {
      const held: any[] = [];
      for (const badNote of [null, { borderColor: "rgb(1 2 3)" }]) {
        const s = await start(chain(5, badNote));
        const before = out(s);
        try { await s.collab.exe({ type, data: JSON.parse(JSON.stringify(data)) }); } catch { /* the same for both */ }
        await settle(800);
        const after = out(s), n1 = after.nodes.find((n: any) => n.options.id === id);
        const changed = sent(before, after).filter((p) => p.startsWith(id + " "));
        held.push({ changed, values: changed.map((p) => p.endsWith("relationships") ? n1.relationships.associations.map((a: any) => [a.id, a.lineWidth, a.lineColor]) : n1.options[p.split(" options.")[1]]) });
      }
      const [drawn, undrawn] = held;
      // the border colour itself is the one difference: the note that couldn't be drawn has rgb(1 2 3)
      expect(undrawn).toEqual(drawn);
    }, 10000);
  }
});

describe("a teammate rewords a note that couldn't be drawn and takes away its line; this person then undoes something of their own", () => {
  for (const badNote of [null, { borderColor: "rgb(1 2 3)" }, { backgroundColor: "rgb(1 2 3)" }, { foregroundColor: "rgb(1 2 3)" }]) {
    it(`with ${JSON.stringify(badNote)}: the Undo sends the room the teammate's words and no line they took away, and a page that joins later sees the same`, async () => {
      const s = await start(chain(5, badNote));
      s.undoRedo.clear();
      s.undoRedo.snap(true);
      s.getNode("n3").setText("mine");
      s.undoRedo.snap(true);
      // the teammate's changes, taken into this page's history as theirs (as the room's packages are)
      const theirs = s.undoRedo.beforeRemote();
      await s.collab.exe({ type: "onNodeTextChanged", data: { id: "n1", text: "TEAMMATE" } });
      await s.collab.exe({ type: "removeRelationship", data: { id: "n1n2", parentId: "n1", childId: "n2" } });
      s.undoRedo.absorbRemote(theirs);
      await settle(100);
      let snapshot: any = null;
      const was = s.broadcast.bind(s);
      s.broadcast = (t: string, d: any) => { if (t === "onSlateReplaced") snapshot = d.snapshot; return was(t, d); };
      s.undoRedo.undo();
      await s.undoRedo.whenRestored();
      await settle();
      expect(snapshot).not.toBeNull();
      const room = JSON.parse(snapshot), n1 = room.nodes.find((n: any) => n.options.id === "n1");
      expect(n1.options.text).toBe("TEAMMATE");
      expect(n1.relationships.associations).toEqual([]);
      expect(lineIds(room).size).toBe(4);
      // and a page that joins later
      const later = await start(room);
      expect(out(later).nodes.find((n: any) => n.options.id === "n1").options.text).toBe("TEAMMATE");
      expect(lineIds(out(later)).size).toBe(4);
    }, 10000);
  }
});
