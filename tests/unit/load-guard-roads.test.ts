import { describe, it, expect, vi, beforeEach } from "vitest";
import * as vm from "node:vm";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { Collab } from "../../src/core/Collab";
import { applySlateOperations } from "../../src/core/SlateOperations";
import { applyPlanToJSON } from "../../src/operations";
import { Color } from "@svgdotjs/svg.js";
import { Relationships } from "../../src/core/Relationships";

// What stops a note's drawing, measured (each case first asserts the note isn't drawn): no fill, a gradient without its
// list of stops or with an empty one, a path or a shape that isn't text. Teammates' and agents' changes recolour a note
// that is drawn, and only a colour the canvas can't read reaches that path, so here the colour MARK can't be read, and
// a line whose colour is MARK throws as it is drawn.
const MARK = "#0a0b0c";
const readColour = (Color.prototype as any).init;
(Color.prototype as any).init = function (a: unknown, ...rest: unknown[]) {
  if (typeof a === "string" && a.toLowerCase() === MARK) throw new TypeError("a colour this canvas can't read");
  return readColour.call(this, a, ...rest);
};
let linesThatThrew = 0;
const drawLine = (Relationships.prototype as any).renderAssociation;
(Relationships.prototype as any).renderAssociation = function (assoc: any, child: unknown) {
  if (assoc?.lineColor === MARK) { linesThatThrew += 1; throw new TypeError("a line this canvas can't draw"); }
  return drawLine.call(this, assoc, child);
};
beforeEach(() => { linesThatThrew = 0; });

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
  "a note": [{ vectorPath: 5 }, null],
  "a line": [null, { lineColor: MARK }],
  "both": [{ fillGradient: { type: "linear" } }, { lineColor: MARK }],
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
      if (badLine) expect(linesThatThrew).toBeGreaterThan(0);
      // what the page now sends, against the slate it was given: nothing of its own but the words it wrote
      const own = road.startsWith("its own") ? ["n3 options.text"] : [];
      const theirs = out(await start(doc));
      expect(sent(theirs, out(s)).filter((p) => !own.includes(p))).toEqual([]);
    }, 20000);
  }
});

// What stops a note's drawing (see MARK above).
const CAUSES: Record<string, Record<string, unknown>> = {
  ...Object.fromEntries(["backgroundColor", "borderColor", "foregroundColor"].flatMap((field) =>
    [[`${field} a colour this canvas cannot read`, { [field]: MARK }]])),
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
      for (const badNote of [null, { borderColor: MARK }]) {
        const s = await start(chain(5, badNote));
        const before = out(s);
        try { await s.collab.exe({ type, data: JSON.parse(JSON.stringify(data)) }); } catch { /* the same for both */ }
        await settle(800);
        const after = out(s), n1 = after.nodes.find((n: any) => n.options.id === id);
        const changed = sent(before, after).filter((p) => p.startsWith(id + " "));
        held.push({ changed, values: changed.map((p) => p.endsWith("relationships") ? n1.relationships.associations.map((a: any) => [a.id, a.lineWidth, a.lineColor]) : n1.options[p.split(" options.")[1]]) });
      }
      const [drawn, undrawn] = held;
      // the border colour itself is the one difference: the note that couldn't be drawn has MARK
      expect(undrawn).toEqual(drawn);
    }, 10000);
  }
});

describe("a teammate rewords a note that couldn't be drawn and takes away its line; this person then undoes something of their own", () => {
  for (const badNote of [null, { borderColor: MARK }, { vectorPath: 5 }, { backgroundColor: null }, { fillGradient: { type: "linear" } }]) {
    it(`with ${JSON.stringify(badNote)}: the Undo sends the room the teammate's words and no line they took away, and a page that joins later sees the same`, async () => {
      const s = await start(chain(5, badNote));
      expect(failed(s)).toBe(Boolean(badNote));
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

/** This person's own step, then `then`, then their Undo: the slate the Undo sends the room (null: none sent). */
async function ownStepThenUndo(s: any, then: () => Promise<void>) {
  s.undoRedo.clear();
  s.undoRedo.snap(true);
  await settle(300);
  await applySlateOperations(s, { message: "Renamed.", operations: [{ kind: "update_nodes", target: { ids: ["n3"] }, changes: { text: "mine" } }] }, { userMessage: "rename n3 to mine" }).applied;
  await settle(700);
  await then();
  let snapshot: any = null;
  const was = s.broadcast.bind(s);
  s.broadcast = (t: string, d: any) => { if (t === "onSlateReplaced") snapshot = JSON.parse(d.snapshot); return was(t, d); };
  s.undoRedo.undo();
  await s.undoRedo.whenRestored();
  await settle();
  return snapshot;
}
/** A teammate's packages, taken into this page's history as theirs. */
async function fromTeammate(s: any, packages: any[]) {
  const theirs = s.undoRedo.beforeRemote();
  for (const pkg of packages) {
    try { await s.collab.exe(JSON.parse(JSON.stringify(pkg))); } catch { /* as the room's packages are */ }
  }
  s.undoRedo.absorbRemote(theirs);
  await settle(100);
}
const texts = (doc: any) => Object.fromEntries(doc.nodes.map((n: any) => [n.options.id, n.options.text]));

describe("an agent's change that holds a note this canvas can't draw", () => {
  for (const color of ["#336699", MARK]) {
    it(`with ${color}: the page draws all of it as stored, and this person's next Undo sends the room what is stored`, async () => {
      const s = await start(chain(5));
      const plan: any = { message: "Made.", operations: [
        { kind: "add_nodes", count: 1, ids: ["x1"], shape: "rectangle", text: "one", x: 1500, y: 10, style: { backgroundColor: color } },
        { kind: "add_nodes", count: 1, ids: ["x2"], shape: "rectangle", text: "two", x: 1500, y: 300 },
        { kind: "connect_nodes", from: { ids: ["x1"] }, to: { ids: ["x2"] } },
        { kind: "update_nodes", target: { ids: ["n0"] }, changes: { text: "agent wrote this" } },
      ] };
      let stored: any;
      const room = await ownStepThenUndo(s, async () => {
        stored = applyPlanToJSON(out(s), plan, { userMessage: "make" }).slate;
        await applySlateOperations(s, plan, { userMessage: "make", replay: true, send: false, as: "others" } as any).applied;
        await settle(400);
        expect(texts(out(s))).toEqual(texts(stored));
        expect(lineIds(out(s))).toEqual(lineIds(stored));
      });
      expect(room).not.toBeNull();
      expect({ ...texts(room), n3: "mine" }).toEqual(texts(stored));
      expect(lineIds(room)).toEqual(lineIds(stored));
    }, 20000);
  }
});

describe("an agent's change that recolours a note with a colour this canvas can't draw, then adds and rewords others", () => {
  for (const field of ["", "backgroundColor", "borderColor", "foregroundColor"]) {
    it(field ? `${field}: the rest of the change is drawn, and this person's next Undo sends the room what is stored` : "a colour it draws: the same", async () => {
      const s = await start(chain(5));
      const plan: any = { message: "Made.", operations: [
        { kind: "update_nodes", target: { ids: ["n1"] }, changes: field ? { [field]: MARK } : { backgroundColor: "#336699" } },
        { kind: "add_nodes", count: 1, ids: ["x2"], shape: "rectangle", text: "two", x: 1500, y: 300 },
        { kind: "connect_nodes", from: { ids: ["n4"] }, to: { ids: ["x2"] } },
        { kind: "update_nodes", target: { ids: ["n0"] }, changes: { text: "agent wrote this" } },
      ] };
      let stored: any;
      const room = await ownStepThenUndo(s, async () => {
        stored = applyPlanToJSON(out(s), plan, { userMessage: "make" }).slate;
        await applySlateOperations(s, plan, { userMessage: "make", replay: true, send: false, as: "others" } as any).applied;
        await settle(400);
        expect(out(s).nodes.find((n: any) => n.options.id === "n1").options[field || "backgroundColor"]).toBe(field ? MARK : "#336699");
        expect(texts(out(s))).toEqual(texts(stored));
        expect(lineIds(out(s))).toEqual(lineIds(stored));
      });
      expect(room).not.toBeNull();
      expect({ ...texts(room), n3: "mine" }).toEqual(texts(stored));
      expect(lineIds(room)).toEqual(lineIds(stored));
    }, 20000);
  }
});

describe("entries in a slate's list that aren't notes, or a note that can't be made", () => {
  const ODD: unknown[] = [null, {}, { options: null }, { options: {} }, "x", { options: { id: null, text: "a" } }, { options: { id: "q" } },
    { options: { id: "q" }, relationships: { associations: [null] } }, { options: { id: "q" }, relationships: { associations: "x" } }, { options: { id: "q" }, relationships: { associations: [{}] } }];
  for (const odd of ODD) {
    it(`${JSON.stringify(odd)} among the notes: the load ends, every note and line kept, and every saved note can be named by its id`, async () => {
      const good = chain(5), doc: any = chain(5);
      doc.nodes.splice(2, 0, odd);
      const s = make();
      await expect(s.loadJSON(JSON.stringify(doc), false, true)).resolves.toBeUndefined();
      await settle(30);
      expect(lost(good, s)).toEqual({ notes: [], lines: [] });
      const saved = out(s);
      expect(saved.nodes.every((n: any) => typeof n?.options?.id === "string" && n.options.id)).toBe(true);
      expect(new Set(saved.nodes.map((n: any) => n.options.id)).size).toBe(saved.nodes.length);
    });
  }

  const unmade = async () => {
    const s = make();
    const add = s.addNode.bind(s);
    s.addNode = (o: any) => { if (o.id === "n1") throw new Error("can't make it"); return add(o); };
    await s.loadJSON(JSON.stringify(chain(5)), false, true);
    await settle(30);
    return s;
  };
  it("a note that can't be made is kept, with its lines and the line to it; a teammate deletes it, and this person's Undo doesn't bring it back", async () => {
    const s = await unmade();
    expect(lost(chain(5), s)).toEqual({ notes: [], lines: [] });
    const room = await ownStepThenUndo(s, () => fromTeammate(s, [{ type: "onNodeDeleted", data: { id: "n1" } }]));
    expect(room.nodes.map((n: any) => n.options.id)).not.toContain("n1");
    expect(out(s).nodes.map((n: any) => n.options.id)).not.toContain("n1");
  });

  it("a note that couldn't be drawn loses its line when a teammate deletes the note at its other end", async () => {
    const s = await start(chain(5, { vectorPath: 5 }));
    expect(failed(s)).toBe(true);
    await fromTeammate(s, [{ type: "onNodeDeleted", data: { id: "n2" } }]);
    expect(out(s).nodes.find((n: any) => n.options.id === "n1").relationships.associations).toEqual([]);
  });
});

// A teammate's change with a colour this canvas can't read, then this person's own Undo and Redo: the page's lines stay.
const ODD_PACKAGES: Record<string, any[]> = {
  onNodeAdded: [{ type: "onNodeAdded", data: { id: "z", nodeOptions: { id: "z", text: "z", xPos: 1500, yPos: 10, width: 160, height: 80, backgroundColor: MARK } } }],
  onNodeResized: [{ type: "onNodeResized", data: { id: "n2", width: 220, height: 90, backgroundColor: MARK } }],
  onNodeColorChanged: [{ type: "onNodeColorChanged", data: { id: "n2", color: MARK } }],
  onNodeTextChanged: [{ type: "onNodeTextChanged", data: { id: "n2", text: "theirs", fontColor: MARK, foregroundColor: MARK } }],
  onNodeBorderPropertiesChanged: [{ type: "onNodeBorderPropertiesChanged", data: { id: "n2", prop: "borderColor", val: MARK } }],
  onLinePropertiesChanged: [{ type: "onLinePropertiesChanged", data: [{ id: "n2", associationId: "n2n3", prop: "lineColor", val: MARK }] }],
};
describe(`a teammate's change with ${MARK}, then this person's own Undo and Redo`, () => {
  for (const [kind, packages] of Object.entries(ODD_PACKAGES)) {
    it(`${kind}: every line stays through the Undo and the Redo`, async () => {
      const s = await start(chain(5));
      const all = lineIds(out(s));
      const room = await ownStepThenUndo(s, () => fromTeammate(s, packages));
      expect(lineIds(out(s))).toEqual(all);
      if (room) expect(lineIds(room)).toEqual(all);
      s.undoRedo.redo();
      await s.undoRedo.whenRestored();
      await settle();
      expect(lineIds(out(s))).toEqual(all);
      expect(out(s).nodes.find((n: any) => n.options.id === "n3").options.text).toBe("mine");
    }, 20000);
  }
});

describe("a teammate's new words on a note this canvas couldn't draw", () => {
  for (const paint of [{ vectorPath: 5 }, { backgroundColor: null }, { fillGradient: { type: "linear" } }]) {
    it(`${JSON.stringify(paint)}: the page holds their words and saves them, and a later page opens with them`, async () => {
      const s = await start(chain(5, paint));
      expect(failed(s)).toBe(true);
      await fromTeammate(s, [{ type: "onNodeTextChanged", data: { id: "n1", text: "their words" } }]);
      const saved = out(s);
      expect(texts(saved).n1).toBe("their words");
      expect(texts(out(await start(saved))).n1).toBe("their words");
    });
  }
});

describe("an agent's change to several notes, one of which this canvas couldn't draw", () => {
  const brief = (doc: any) => doc.nodes.map((n: any) => [n.options.id, n.options.text, n.options.backgroundColor, n.options.shapeHint ?? "", n.relationships.associations.map((a: any) => a.childId).sort()]).sort((a: any, b: any) => (a[0] < b[0] ? -1 : 1));
  // every note but n3, which this person's own step rewords (what their Undo does to a note the agent changed after
  // them is the history's own matter, the same whether a note is drawn or not)
  const all = { ids: ["n0", "n1", "n2", "n4"] };
  const PLANS: Record<string, any[]> = {
    "recolour all": [{ kind: "update_nodes", target: all, changes: { backgroundColor: "#336699" } }],
    "recolour and reword all": [{ kind: "update_nodes", target: all, changes: { backgroundColor: "#336699", text: "agent" } }],
    "reshape all": [{ kind: "update_nodes", target: all, changes: { shape: "ellipse" } }],
    "recolour it, then add a note and a line to it": [{ kind: "update_nodes", target: { ids: ["n1"] }, changes: { backgroundColor: "#336699" } },
      { kind: "add_nodes", count: 1, ids: ["x1"], shape: "rectangle", text: "one", x: 1500, y: 10 }, { kind: "connect_nodes", from: { ids: ["x1"] }, to: { ids: ["n1"] } }],
  };
  const CAUSES: Record<string, Record<string, unknown> | null> = { "none (every note drawn)": null, "no fill": { backgroundColor: null },
    "a gradient without stops": { fillGradient: { type: "linear" } }, "a gradient with an empty stop": { fillGradient: { type: "linear", stops: [null] } }, "a path that isn't text": { vectorPath: 5 } };
  for (const [cause, paint] of Object.entries(CAUSES)) for (const [name, operations] of Object.entries(PLANS)) {
    it(`${name}, the undrawn note having ${cause}: the page holds what is stored, and this person's next Undo sends the room that`, async () => {
      const s = await start(chain(5, paint));
      expect(failed(s)).toBe(Boolean(paint));
      const plan: any = { message: "Made.", operations };
      let stored: any;
      const room = await ownStepThenUndo(s, async () => {
        stored = applyPlanToJSON(out(s), plan, { userMessage: "make" }).slate;
        await applySlateOperations(s, plan, { userMessage: "make", replay: true, send: false, as: "others" } as any).applied;
        await settle(400);
        expect(brief(out(s))).toEqual(brief(stored));
      });
      expect(room).not.toBeNull();
      // the Undo takes back this person's own words on n3, and nothing of the agent's
      const undone = (n: any) => (n.options.id === "n3" && n.options.text === "mine" ? { ...n, options: { ...n.options, text: "words of n3" } } : n);
      expect(brief(room)).toEqual(brief({ nodes: stored.nodes.map(undone) }));
    }, 20000);
  }
});

describe("a slate handed over as objects rather than text", () => {
  const CASES: Record<string, () => any> = {
    "made in another window (a frame)": () => vm.runInNewContext("JSON.parse(t)", { t: JSON.stringify(chain(4)) }),
    "with options that have no prototype": () => { const d: any = chain(4); for (const n of d.nodes) n.options = Object.assign(Object.create(null), n.options); return d; },
  };
  for (const [name, doc] of Object.entries(CASES)) {
    it(`${name}: every note and line is drawn and kept`, async () => {
      const s = make();
      await s.loadJSON(doc(), false, true);
      await settle(30);
      expect(lost(chain(4), s)).toEqual({ notes: [], lines: [] });
    });
  }
});
