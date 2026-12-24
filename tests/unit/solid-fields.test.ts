// What a slate stores for 3D: the four note fields, space3d, and every place that lists the fields it knows
// (keys/solidRules.ts). A place left out loses the field quietly: on save, on undo, in a copy, or for the next person.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as Y from "yjs";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import {
  applyPlanToJSON, describeOperations, DOCUMENT_OPTION_KEYS, NODE_KEYS, readSlate, SLATE_KEYS, slateOperationPlanSchema,
  solidDiff, summarizeSlate, toSlateDocument, validatePlan,
} from "../../src/operations";
import { FORM_WORDS, formInOrder } from "../../src/operations/keys/solid";
import { mergeSpace3d, SOLID_OPTIONS } from "../../src/operations/keys/solidRules";
import { v1NodeToV2, v2NodeToV1 } from "../../src/core/compat";
import { Collab } from "../../src/core/Collab";
import { KNOWN_FIELDS } from "../../src/core/collabRoom";
import { exportSVG } from "../../src/core/Export";
import { Invoker } from "../../src/core/Invoker";
import { Keyboard } from "../../src/core/Keyboard";
import { Slate } from "../../src/core/Slate";
import { applySlateOperations } from "../../src/core/SlateOperations";
import * as keeper from "../../src/core/solidKeep";
import { stepMethods } from "../../src/core/ownSteps";
import { heldMethods } from "../../src/core/heldEdits";

const { KEPT_OPTIONS } = keeper;

const say = { userMessage: "change the slate" };
const plan = (...operations: any[]) => ({ message: "Done.", operations });
const set = (id: string, changes: any) => plan({ kind: "update_nodes", target: { ids: [id] }, changes });
const note = (id: string, extra: Record<string, any> = {}, x = 0) => ({
  options: { id, text: id, shape: "rectangle", vectorPath: "rectangle", xPos: x, yPos: 0, width: 120, height: 80, ...extra },
  relationships: { associations: [] as any[] },
});
const slate = (...nodes: any[]) => ({ options: { id: "s1", name: "Bracket" } as Record<string, any>, nodes });
const HOLE = { solidKind: "cut", solidDepth: 6 };
const ALL = { solidKind: "add", solidThickness: 12, solidDepth: 5, solidBase: -4 };
const fieldsOf = (options: any) => Object.fromEntries(Object.keys(SOLID_OPTIONS).filter((key) => options[key] !== undefined).map((key) => [key, options[key]]));

beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
});
describe("plan key solid", () => {
  it("stores each field flat, and leaves the ones it does not name", () => {
    const one = applyPlanToJSON(slate(note("a")), set("a", { solid: { kind: "add", thickness: 12, depth: 5, base: -4 } }), say).slate;
    expect(fieldsOf(one.nodes[0].options)).toEqual(ALL);
    const two = applyPlanToJSON(one, set("a", { solid: { kind: "cut", base: null } }), say).slate;
    expect(fieldsOf(two.nodes[0].options)).toEqual({ solidKind: "cut", solidThickness: 12, solidDepth: 5 });
    expect("solidBase" in two.nodes[0].options).toBe(false);
    expect(readSlate(two).nodes[0].solid).toEqual({ kind: "cut", thickness: 12, depth: 5 });
  });

  it("null puts every field back to automatic, and a read says null", () => {
    const cleared = applyPlanToJSON(slate(note("a", ALL)), set("a", { solid: null }), say).slate;
    expect(fieldsOf(cleared.nodes[0].options)).toEqual({});
    expect(readSlate(cleared).nodes[0].solid).toBeNull();
  });

  it("refuses values it cannot store, with a sentence that says what it takes", () => {
    const cases: Array<[any, RegExp]> = [
      [{ kind: "hole" }, /solid\.kind must be one of: add, cut, flat\./],
      [{ thickness: 0 }, /solid\.thickness must be a number from 0\.01 to 5000\./],
      [{ thickness: "12" }, /solid\.thickness must be a number/],
      [{ depth: 5001 }, /solid\.depth must be a number from 0\.01 to 5000\./],
      [{ base: Number.NaN }, /solid\.base must be a number from -5000 to 5000\./],
      [{ height: 4 }, /solid has an unknown field: height\./],
      [{ constructor: 4 }, /solid has an unknown field: constructor\./],
      ["cut", /solid must be an object \{kind\?, thickness\?, depth\?, base\?, form\?\}, or null\./],
    ];
    for (const [solid, sentence] of cases) {
      const checked = validatePlan(set("a", { solid }), say);
      expect(checked.valid, JSON.stringify(solid)).toBe(false);
      expect(checked.errors.join(" ")).toMatch(sentence);
    }
    expect(validatePlan(set("a", { solid: {} }), say).valid).toBe(true);
  });

  it("goes in a new note's style; copies keep it, and a note joined to one does not take it", () => {
    const made = applyPlanToJSON(slate(), plan({ kind: "add_nodes", count: 1, ids: ["n"], shape: "ellipse", width: 2, height: 2, style: { solid: { kind: "cut" } } }), say).slate;
    expect(made.nodes[0].options).toMatchObject({ solidKind: "cut", width: 2, height: 2 });
    const copied = applyPlanToJSON(slate(note("a", ALL)), plan({ kind: "duplicate_nodes", target: { ids: ["a"] }, ids: ["b"] }), say).slate;
    expect(fieldsOf(copied.nodes.find((n: any) => n.options.id === "b")!.options)).toEqual(ALL);
    const joined = applyPlanToJSON(slate(note("a", ALL)), plan({ kind: "add_nodes", count: 1, ids: ["c"], placement: { relativeTo: "a", connect: true, direction: "right" } }), say).slate;
    expect(fieldsOf(joined.nodes.find((n: any) => n.options.id === "c")!.options)).toEqual({});
  });

  it("is told to models and to REST, with null allowed for each field", () => {
    const described = describeOperations() as any;
    const inTool = (slateOperationPlanSchema({}, { modelTool: true }) as any).properties.operations.items.properties;
    for (const schema of [described.noteKeys.solid, inTool.changes.properties.solid, inTool.style.properties.solid]) {
      expect(schema.type).toEqual(["object", "null"]);
      expect(schema.additionalProperties).toBe(false);
      expect(schema.properties.kind).toEqual({ type: ["string", "null"], enum: ["add", "cut", "flat", null] });
      expect(schema.properties.base).toEqual({ type: ["number", "null"], minimum: -5000, maximum: 5000 });
    }
    expect(described.slateKeys.space3d.properties.unit.enum).toEqual(["mm", "cm", "m", "in", "ft", null]);
    expect(inTool.changes.properties.space3d.properties.mmPerUnit).toMatchObject({ minimum: 0.0001, maximum: 100000 });
  });

  it("the summary a model works from says it only for a note that has it", () => {
    const [a, b] = summarizeSlate(slate(note("a", HOLE), note("b"))).nodes;
    expect(a.solid).toEqual({ kind: "cut", depth: 6 });
    expect("solid" in b).toBe(false);
  });
});

describe("form, how a note stands up when it is presented", () => {
  const form = (value: any) => applyPlanToJSON(slate(note("a")), set("a", { solid: { form: value } }), say).slate.nodes[0].options.solidForm;
  it("is stored in one order whatever order it is said in, beside the other fields, and null takes it off", () => {
    expect([form("glass ball"), form("ball glass"), form("lies metal drum"), form("stands")]).toEqual(["ball glass", "ball glass", "drum metal lies", "stands"]);
    const has = slate(note("a", { ...ALL, solidForm: "gem" }));
    expect(readSlate(has).nodes[0].solid).toEqual({ kind: "add", thickness: 12, depth: 5, base: -4, form: "gem" });
    expect(fieldsOf(applyPlanToJSON(has, set("a", { solid: { form: null } }), say).slate.nodes[0].options)).toEqual(ALL);
  });
  it("refuses a word it does not know, two of a kind, and what is no words at all", () => {
    for (const value of ["melted", "ball gem", "ball ball", "ball  glass", "", " ball", "Ball", 7, ["ball"], {}, true]) {
      expect(formInOrder(value), JSON.stringify(value)).toBeNull();
      expect(validatePlan(set("a", { solid: { form: value } }), say).errors.join(" "), JSON.stringify(value)).toMatch(/solid\.form must be at most one word of each: slab, dome, .*; matte, .*; stands, lies; or null\./);
    }
    expect(formInOrder("glow puff")).toBe("puff glow");
  });
  it("is told to models with its words", () => {
    const { form: told } = (describeOperations() as any).noteKeys.solid.properties;
    expect(told.type).toEqual(["string", "null"]);
    for (const word of FORM_WORDS.join(", ").split(", ")) expect(told.description).toContain(word);
  });
});

describe("slate key space3d", () => {
  const change = (space3d: any) => plan({ kind: "update_slate", changes: { space3d } });

  it("merges a change into the record it stores, and reads back what a plan takes", () => {
    const one = applyPlanToJSON(slate(), change({ mmPerUnit: 0.5, unit: "in" }), say).slate;
    expect(one.options.space3d).toEqual({ v: 1, mmPerUnit: 0.5, unit: "in" });
    const two = applyPlanToJSON(one, change({ thickness: 18, unit: null }), say).slate;
    expect(two.options.space3d).toEqual({ v: 1, mmPerUnit: 0.5, thickness: 18 });
    expect(readSlate(two).space3d).toEqual({ mmPerUnit: 0.5, thickness: 18 });
    expect(summarizeSlate(two).space3d).toEqual({ mmPerUnit: 0.5, thickness: 18 });
    expect(validatePlan(change(readSlate(two).space3d), say).valid).toBe(true);
    // The slate it came from keeps its own.
    expect(one.options.space3d).toEqual({ v: 1, mmPerUnit: 0.5, unit: "in" });
  });

  it("null, or the last field taken off, leaves no record", () => {
    const has = { ...slate(), options: { id: "s1", space3d: { v: 1, unit: "ft" } } };
    for (const value of [null, { unit: null }]) expect("space3d" in applyPlanToJSON(has, change(value), say).slate.options).toBe(false);
    expect(readSlate(slate()).space3d).toBeNull();
    expect("space3d" in summarizeSlate(slate())).toBe(false);
  });

  it("refuses values it cannot store", () => {
    for (const [value, sentence] of [
      [{ mmPerUnit: 0 }, /space3d\.mmPerUnit must be a number from 0\.0001 to 100000\./],
      [{ unit: "yd" }, /space3d\.unit must be one of: mm, cm, m, in, ft\./],
      [{ v: 1 }, /space3d has an unknown field: v\./],
      [7, /space3d must be an object \{mmPerUnit\?, unit\?, thickness\?\}, or null\./],
    ] as Array<[any, RegExp]>) {
      expect(validatePlan(change(value), say).errors.join(" ")).toMatch(sentence);
    }
  });

  it("is in the document a saved slate is read as", () => {
    expect(DOCUMENT_OPTION_KEYS).toContain("space3d");
    expect(toSlateDocument({ ...slate(note("a", ALL)), options: { id: "s1", space3d: { v: 1, unit: "ft" } } }).options.space3d).toEqual({ v: 1, unit: "ft" });
  });
});

describe("solidDiff", () => {
  it("names the fields that differ, null for one that went away, and nothing when none does", () => {
    expect(solidDiff(null, { kind: "cut", depth: 6 })).toEqual({ kind: "cut", depth: 6 });
    expect(solidDiff({ kind: "cut", depth: 6 }, null)).toEqual({ kind: null, depth: null });
    expect(solidDiff({ kind: "cut", depth: 6, base: 1 }, { kind: "cut", depth: 7 })).toEqual({ depth: 7, base: null });
    expect(solidDiff({ kind: "cut" }, { kind: "cut" })).toBeNull();
    expect(solidDiff(undefined, null)).toBeNull();
  });

  it("the other way round, it is the change that undoes it", () => {
    const states = [{}, HOLE, ALL, { solidBase: 0 }, { solidKind: "flat", solidThickness: 3 }];
    for (const was of states) {
      for (const is of states) {
        const [before, after] = [was, is].map((options) => NODE_KEYS.solid.read(options) as any);
        const options: any = { ...is };
        const undo = solidDiff(after, before);
        if (undo) NODE_KEYS.solid.store(options, undo);
        expect(options).toEqual(was);
      }
    }
  });
});

describe("a note of 2 units", () => {
  it("may be made and sized by a plan; one of 1 may not", () => {
    expect(validatePlan(set("a", { width: 2, height: 2 }), say).valid).toBe(true);
    expect(validatePlan(set("a", { width: 1 }), say).errors.join(" ")).toMatch(/width must be a number from 2 to 5000/);
    expect(validatePlan(set("a", { height: 1.9 }), say).errors.join(" ")).toMatch(/height must be a number from 2 to 5000/);
  });

  it("a shape that keeps its proportions goes down to 2 on its short side, not 20", () => {
    const start = slate(note("a", { width: 200, height: 40 }));
    const shape = { name: "Bar", d: "M0 0H100V10H0Z" };
    const made = applyPlanToJSON(start, set("a", { shape, width: 50 }), say).slate.nodes[0].options as any;
    expect([made.width, made.height]).toEqual([50, 5]);
  });
});

describe("the lists agree", () => {
  it("solidKeep, which cannot import the rules without a chunk of its own, holds the same options", () => {
    expect(KEPT_OPTIONS.slice(0, 2).flatMap((each) => each.note)).toEqual(Object.keys(SOLID_OPTIONS));
    expect(SLATE_KEYS[KEPT_OPTIONS[0].slate[0]]).toBeDefined();
    expect(KNOWN_FIELDS).toBe(KEPT_OPTIONS.length);
  });

  it("the plan names each option without its solid", () => {
    expect(NODE_KEYS.solid.read(ALL)).toEqual({ kind: "add", thickness: 12, depth: 5, base: -4 });
  });

  it("the v1 shape carries them both ways", () => {
    expect(fieldsOf(v1NodeToV2(v2NodeToV1(v1NodeToV2(note("a", ALL).options as any)) as any))).toEqual(ALL);
  });
});

// ─── On a canvas ─────────────────────────────────────────────────────

const proto = (window as any).Element.prototype;
const made: Slate[] = [];
async function canvas(json?: any): Promise<any> {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const live = new Slate(el, { id: "s1" } as any);
  made.push(live);
  if (json) {
    await live.loadJSON(JSON.stringify(json), false, true);
    await built(live);
  }
  return live;
}
const built = async (live: any) => {
  for (let i = 0; i < 6; i++) {
    await live.whenBuilt?.();
    await new Promise((done) => setTimeout(done, 5));
  }
};
const saved = (live: any) => JSON.parse(live.exportJSON());
const savedNote = (live: any, id: string) => saved(live).nodes.find((n: any) => n.options.id === id)?.options;
const markOf = (live: any, id: string) => live.nodes.one(id).svgGroup.node.getAttribute("data-sb-solid");

describe("on a canvas", () => {
  const had = Object.getOwnPropertyDescriptor(proto, "getBBox");
  beforeEach(() => {
    vi.spyOn(console, "warn").mockImplementation(() => {});
    proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
  });
  afterEach(() => {
    for (const live of made.splice(0)) live.destroy?.();
    document.body.innerHTML = "";
    if (had) Object.defineProperty(proto, "getBBox", had);
    else delete proto.getBBox;
  });
  const start = () => ({ ...slate(note("a", ALL), note("b", HOLE, 300), note("c", {}, 600)), options: { id: "s1", name: "Bracket", space3d: { v: 1, mmPerUnit: 0.1 } } });

  it("load, then save: every field comes back, and a plain note gains none", async () => {
    const live = await canvas(start());
    expect(fieldsOf(savedNote(live, "a"))).toEqual(ALL);
    expect(fieldsOf(savedNote(live, "b"))).toEqual(HOLE);
    expect(Object.keys(savedNote(live, "c")).filter((key) => key.startsWith("solid"))).toEqual([]);
    expect(saved(live).options.space3d).toEqual({ v: 1, mmPerUnit: 0.1 });
  });

  it("a slate loaded without space3d has none, whatever the slate before it had", async () => {
    const live = await canvas(start());
    await live.loadJSON(JSON.stringify(slate(note("a"))), false, true);
    await built(live);
    expect("space3d" in saved(live).options).toBe(false);
  });

  it("a hole's note is marked for its dashed edge, as it is drawn and as it changes; an export has no mark", async () => {
    const live = await canvas(start());
    expect([markOf(live, "a"), markOf(live, "b"), markOf(live, "c")]).toEqual([null, "cut", null]);
    const invoker = new Invoker(live);
    invoker.onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id: "c", options: { solidKind: "cut" } } } as any);
    invoker.onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id: "b", options: { solidKind: null } } } as any);
    expect([markOf(live, "b"), markOf(live, "c")]).toEqual([null, "cut"]);
    const svg = exportSVG(live) as string;
    expect(svg).toContain("<svg");
    expect(svg).not.toContain("data-sb-solid");
    expect(markOf(live, "c")).toBe("cut");
  });

  it("a room's package sets only the fields it names, null takes one off, and a value it cannot hold changes nothing", async () => {
    const live = await canvas(start());
    const invoker = new Invoker(live);
    const send = (options: any) => invoker.onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id: "a", options } } as any);
    send({ solidThickness: 30, solidBase: null });
    send({ solidKind: "melt", solidDepth: "9", solidThickness: -1 });
    expect(fieldsOf(live.nodes.one("a").options)).toEqual({ solidKind: "add", solidThickness: 30, solidDepth: 5 });
    const space = (space3d: any) => invoker.onSlateSpace3dChanged({ type: "onSlateSpace3dChanged", data: { space3d } } as any);
    space({ unit: "in" });
    space({ mmPerUnit: "big", unit: 4 });
    expect(live.options.space3d).toEqual({ v: 1, mmPerUnit: 0.1, unit: "in" });
    space(undefined);
    expect(live.options.space3d).toEqual({ v: 1, mmPerUnit: 0.1, unit: "in" });
    space(null);
    expect("space3d" in live.options).toBe(false);
  });

  it("a plan draws here and sends one package for each note, with only what changed", async () => {
    const live = await canvas(start());
    const sent: any[] = [];
    const { collab } = live;
    live.collab = { invoke: (pkg: any) => (live.invoker ?? new Invoker(live))[pkg.type]?.(pkg), send: (pkg: any) => sent.push(...[pkg].flat()), exe: vi.fn() };
    const { applied } = applySlateOperations(live, plan(
      { kind: "update_nodes", target: { ids: ["a"] }, changes: { solid: { thickness: 20, depth: null } } },
      { kind: "update_nodes", target: { ids: ["b"] }, changes: { solid: null } },
      { kind: "update_slate", changes: { space3d: { unit: "cm" } } },
    ), say);
    await applied;
    live.collab = collab;
    expect(sent).toEqual([
      { type: "onNodeOptionsChanged", data: { id: "a", options: { solidThickness: 20, solidDepth: null } } },
      { type: "onNodeOptionsChanged", data: { id: "b", options: { solidKind: null, solidThickness: null, solidDepth: null, solidBase: null, solidForm: null } } },
      { type: "onSlateSpace3dChanged", data: { space3d: { unit: "cm" } } },
    ]);
  });

  it("a form from the room is taken as it is, words a newer page knows with it, and what is no words changes nothing; undo brings it back", async () => {
    const live = await canvas(start()), send = (options: any) => new Invoker(live).onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id: "c", options } } as any);
    send({ solidForm: "ball glass" });
    for (const odd of ["Ball", "", 7, ["ball"], "<b>", "url(#a)", "x".repeat(41)]) send({ solidForm: odd });
    expect(savedNote(live, "c").solidForm).toBe("ball glass");
    send({ solidForm: "jelly" });
    expect(savedNote(live, "c").solidForm).toBe("jelly");
    expect(NODE_KEYS.solid.read({ solidForm: "jelly" })).toBeNull();
    send({ solidForm: "ball glass" });
    const history = live.undoRedo;
    history.clear();
    history.snap(true);
    await applySlateOperations(live, plan({ kind: "update_nodes", target: { ids: ["c"] }, changes: { solid: { form: "gem" } } }), say).applied;
    expect(savedNote(live, "c").solidForm).toBe("gem");
    history.undo();
    await built(live);
    expect(savedNote(live, "c").solidForm).toBe("ball glass");
  });

  it("two people's changes to one note both stand, whichever comes first", async () => {
    const pkgs = [{ solidThickness: 7 }, { solidBase: 9 }].map((options) => ({ type: "onNodeOptionsChanged", data: { id: "a", options } }) as any);
    for (const order of [pkgs, [...pkgs].reverse()]) {
      const live = await canvas(start());
      for (const pkg of order) new Invoker(live).onNodeOptionsChanged(pkg);
      expect(fieldsOf(live.nodes.one("a").options)).toEqual({ solidKind: "add", solidThickness: 7, solidDepth: 5, solidBase: 9 });
    }
  });

  it("undo and redo take a hole and the slate's real size off and put them back", async () => {
    const live = await canvas(start());
    const history = live.undoRedo;
    history.clear();
    history.snap(true);
    const { applied } = applySlateOperations(live, plan(
      { kind: "update_nodes", target: { ids: ["c"] }, changes: { solid: { kind: "cut", depth: 3 } } },
      { kind: "update_slate", changes: { space3d: { unit: "ft", mmPerUnit: null } } },
    ), say);
    await applied;
    expect(fieldsOf(savedNote(live, "c"))).toEqual({ solidKind: "cut", solidDepth: 3 });
    history.undo();
    await built(live);
    expect(fieldsOf(savedNote(live, "c"))).toEqual({});
    expect(markOf(live, "c")).toBeNull();
    expect(saved(live).options.space3d).toEqual({ v: 1, mmPerUnit: 0.1 });
    expect(fieldsOf(savedNote(live, "a"))).toEqual(ALL);
    history.redo();
    await built(live);
    expect(fieldsOf(savedNote(live, "c"))).toEqual({ solidKind: "cut", solidDepth: 3 });
    expect(markOf(live, "c")).toBe("cut");
    expect(saved(live).options.space3d).toEqual({ v: 1, unit: "ft" });
  });

  it("copy and paste keeps them", async () => {
    const live = await canvas(start());
    live.selectNodes?.([live.nodes.one("a")], false);
    live.getSelectedNodes = () => [live.nodes.one("a")];
    const keyboard: any = Object.assign(Object.create(Keyboard.prototype), { slate: live, clipboard: [], clipboardEdges: [], pasteCount: 0, caps: () => ({}), governed: () => false });
    const key = { preventDefault() {} };
    keyboard.copySelected(key);
    keyboard.pasteClipboard(key);
    await built(live);
    const copies = saved(live).nodes.filter((n: any) => !["a", "b", "c"].includes(n.options.id));
    expect(copies).toHaveLength(1);
    expect(fieldsOf(copies[0].options)).toEqual(ALL);
  });
});

// ─── In a room with an older page ────────────────────────────────────

/** A page on the room: a slate that is only its options and notes, and the parts of Collab that keep the room. */
function page(room: Y.Doc, clientID: number, state: { options?: any; notes?: Record<string, any>; readOnly?: boolean; joins?: boolean } = {}) {
  const doc = new Y.Doc();
  doc.clientID = clientID;
  const map = doc.getMap<any>("collabPackages");
  let notes: Record<string, any> = Object.fromEntries(Object.entries(state.notes ?? {}).map(([id, options]) => [id, { options: { id, ...options }, relationships: { associations: [] } }]));
  const stored = Object.keys(notes); // (what the server handed over: every note of a page that has just opened the slate)
  const host: any = {
    options: { id: "s1", events: { onStoredNotes: () => stored }, ...state.options },
    nodes: { one: (id: string) => notes[id], get allNodes() { return Object.values(notes); } },
    exportJSON: () => JSON.stringify({ options: { ...host.options, events: undefined }, nodes: Object.values(notes) }),
    isReadOnly: () => !!state.readOnly,
    emitSlateChange: vi.fn(),
    // (what heldEdits puts back is drawn by the slate itself)
    invoker: { onNodeAdded: ({ data }: any) => [data.nodeOptions].flat().forEach((options: any) => (notes[options.id] = { options, relationships: { associations: [] } })) },
    undoRedo: { beforeRemote: vi.fn(() => JSON.parse(host.exportJSON())), absorbRemote: vi.fn() },
  };
  const collab: any = new Collab(host);
  // `joins`: it has just opened a stored slate, and the room as it is reaches it now (collabRoom.joinRoom).
  Object.assign(collab, stepMethods, heldMethods, { doc, collabMap: map, clientID, keeper, joined: !state.joins, holding: !!state.joins, synced: true });
  collab.handleRemotePackage = (pkg: any) => {
    if (pkg.type === "onNodeOptionsChanged") Object.assign(notes[pkg.data.id].options, pkg.data.options);
    if (pkg.type === "onNodeResized") Object.assign(notes[pkg.data.id].options, { width: pkg.data.width, height: pkg.data.height });
    if (pkg.type === "onNodeDeleted") delete notes[pkg.data.id];
    if (pkg.type === "onSlateSpace3dChanged") mergeSpace3d(host.options, pkg.data.space3d);
    if (pkg.type !== "onSlateReplaced") return;
    const { options, nodes } = JSON.parse(pkg.data.snapshot);
    for (const key of Object.keys(host.options)) if (key !== "events" && key !== "id") delete host.options[key];
    Object.assign(host.options, options);
    notes = Object.fromEntries(nodes.map((n: any) => [n.options.id, n]));
  };
  map.observe((event: any) => {
    if (!event.transaction.local) collab.applyRemoteChanges(event.keysChanged);
  });
  return {
    collab, host, map,
    sync: async () => {
      Y.applyUpdate(room, Y.encodeStateAsUpdate(doc, Y.encodeStateVector(room)));
      Y.applyUpdate(doc, Y.encodeStateAsUpdate(room, Y.encodeStateVector(doc)));
      for (let i = 0; i < 20; i++) await new Promise((done) => setTimeout(done, 0));
      if (!collab.joined) {
        collab.joined = true;
        collab.roomIsHere();
      }
    },
    solid: (id: string) => fieldsOf(notes[id].options),
    has: (id: string) => id in notes,
    ids: () => Object.keys(notes).sort(),
    /** A note this page took off: from its own slate, and for the room. */
    remove: (id: string) => {
      delete notes[id];
      collab.send({ type: "onNodeDeleted", data: { id } });
    },
    /** A run an agent saved, as every page draws it on its own: nothing of it goes to the room. */
    drawn: (id: string, options: any = {}) => {
      notes[id] = { options: { id, ...options }, relationships: { associations: [] } };
    },
    replacement: () => [...map.values()].find((pkg: any) => pkg.type === "onSlateReplaced"),
  };
}
/** An undo as a page sends it; `older` puts it in the room as an engine from before 3D writes it, with no mark. */
const undoFrom = (from: ReturnType<typeof page>, notes: any[], options: any = {}, older = false, removed?: string[], removedInFull?: boolean) => {
  const pkg = { type: "onSlateReplaced", data: { action: "undo", ...(removed && { removed }), ...(removedInFull !== undefined && { removedInFull }), snapshot: JSON.stringify({ options: { id: "s1", ...options }, nodes: notes }) } };
  if (!older) return from.collab.send(pkg);
  for (const key of [...from.map.keys()]) from.map.delete(key);
  from.map.set("old-undo", { ...pkg, clientID: from.collab.clientID, timestamp: 5_000_000_000_000 });
};

describe("in a room with a page from before 3D", () => {
  let room: Y.Doc;
  beforeEach(() => {
    room = new Y.Doc();
  });
  const mine = () => ({ options: { space3d: { v: 1, unit: "in" } }, notes: { a: { ...ALL }, b: {} } });

  it("its undo does not clear or bring back anything here: what it changed is taken, 3D stays", async () => {
    const [here, old] = [page(room, 10, mine()), page(room, 20)];
    // It still has b's old hole, and has lost a's fields and the size. It moved a, and brings c back.
    undoFrom(old, [note("a", {}, 77), note("b", HOLE), note("c", HOLE)], { name: "Renamed" }, true);
    await old.sync();
    await here.sync();
    expect(here.solid("a")).toEqual(ALL);
    expect(here.solid("b")).toEqual({});
    expect(here.host.options.space3d).toEqual({ v: 1, unit: "in" });
    expect(here.host.options.name).toBe("Renamed");
    expect(here.host.nodes.one("a").options.xPos).toBe(77);
    // A note this page did not have comes as the older page has it.
    expect(here.solid("c")).toEqual(HOLE);
  });

  it("one from before the bodies of a presentation knows the other fields: its undo clears those it means to, and no choice of body", async () => {
    const chosen = () => ({ options: {}, notes: { a: { ...ALL, solidForm: "ball glass" }, b: { solidForm: "gem" } } }), [here, old] = [page(room, 10, chosen()), page(room, 20)];
    old.map.set("old-undo", { type: "onSlateReplaced", clientID: 20, timestamp: 5_000_000_000_000, data: { action: "undo", solid: 1, snapshot: JSON.stringify({ options: { id: "s1" }, nodes: [note("a", HOLE), note("b")] }) } });
    await old.sync();
    await here.sync();
    expect(here.solid("a")).toEqual({ ...HOLE, solidForm: "ball glass" });
    expect(here.solid("b")).toEqual({ solidForm: "gem" });
    await here.sync();
    expect(here.replacement().data.solid).toBe(KNOWN_FIELDS);
  });

  it("the page that kept them puts them in the room, once, so someone who joins later has them; its host saves again", async () => {
    const [here, other, old] = [page(room, 10, mine()), page(room, 11, mine()), page(room, 20)];
    undoFrom(old, [note("a"), note("b", HOLE)], {}, true);
    await old.sync();
    await here.sync();
    await here.sync();
    expect(here.host.emitSlateChange).toHaveBeenCalledTimes(1);
    expect(here.replacement().data.solid).toBe(KNOWN_FIELDS);
    expect(here.replacement().timestamp).toBe(5_000_000_000_000);
    // Everyone who has the older page's undo already sees nothing new in the room's better copy of it.
    await other.sync();
    await here.sync();
    expect(here.host.emitSlateChange).toHaveBeenCalledTimes(1);
    expect(other.solid("a")).toEqual(ALL);

    // This one loaded what the older page saved.
    const newcomer = page(room, 30, { notes: { a: {}, b: { ...HOLE } } });
    await newcomer.sync();
    expect(newcomer.solid("a")).toEqual(ALL);
    expect(newcomer.solid("b")).toEqual({});
    expect(newcomer.host.options.space3d).toEqual({ v: 1, unit: "in" });
  });

  /** What `from` holds, as a document that says it holds the room's replacement, and without what an older page loses. */
  const savedFrom = (from: ReturnType<typeof page>, { notes, space3d }: any) => {
    const { timestamp: t, clientID: c } = from.replacement();
    const [k] = [...from.map.entries()].find(([, pkg]: any) => pkg.type === "onSlateReplaced")!;
    return { notes, options: { collabBaseline: { id: "s1", t, c, k }, ...(space3d && { space3d }) } };
  };

  it.each([["with a real size", { v: 1, unit: "in" }], ["with only notes to put back", undefined]])("someone who opens what the older page saved after its undo gets them from the room all the same, %s", async (_, space3d) => {
    const [here, old] = [page(room, 10, { ...mine(), options: { space3d } }), page(room, 20)];
    undoFrom(old, [note("a"), note("b", HOLE)], {}, true);
    await old.sync();
    await here.sync();
    await here.sync();
    here.collab.send({ type: "onNodeOptionsChanged", data: { id: "a", options: { solidThickness: 77 } } });
    await here.sync();
    const newcomer = page(room, 30, savedFrom(here, { notes: { a: {}, b: HOLE } }));
    await newcomer.sync();
    expect(newcomer.solid("a")).toEqual({ ...ALL, solidThickness: 77 });
    expect(newcomer.solid("b")).toEqual({});
    expect(newcomer.host.options.space3d).toEqual(space3d);
  });

  it("the size an older page's save left out comes back from the room's replacement; a whole document is left as it is", async () => {
    const here = page(room, 10, mine());
    const space3d = { v: 1, unit: "in" };
    undoFrom(here, [note("a", ALL), note("b")], { space3d });
    await here.sync();
    const without = page(room, 30, savedFrom(here, { notes: { a: ALL, b: {} } }));
    await without.sync();
    expect(without.host.options.space3d).toEqual(space3d);
    const whole = page(room, 31, savedFrom(here, { notes: { a: ALL, b: {}, typedSince: {} }, space3d }));
    await whole.sync();
    expect(whole.has("typedSince")).toBe(true);
    // Someone cleared it since: it stays cleared.
    here.collab.send({ type: "onSlateSpace3dChanged", data: { space3d: null } });
    await here.sync();
    const cleared = page(room, 32, savedFrom(here, { notes: { a: ALL, b: {} } }));
    await cleared.sync();
    expect(cleared.host.options.space3d).toBeUndefined();
  });

  it("two pages that keep the same values at the same moment leave one replacement, and both keep them", async () => {
    const [one, two, old] = [page(room, 10, mine()), page(room, 11, mine()), page(room, 20)];
    undoFrom(old, [note("a"), note("b")], {}, true);
    await old.sync();
    await Promise.all([one.sync(), two.sync()]);
    await Promise.all([one.sync(), two.sync()]);
    await Promise.all([one.sync(), two.sync()]);
    for (const each of [one, two]) {
      expect(each.solid("a")).toEqual(ALL);
      expect([...each.map.values()].filter((pkg: any) => pkg.type === "onSlateReplaced")).toHaveLength(1);
    }
  });

  it("someone with a read role keeps them on their own screen and writes nothing", async () => {
    const [reader, old] = [page(room, 10, { ...mine(), readOnly: true }), page(room, 20)];
    undoFrom(old, [note("a"), note("b")], {}, true);
    await old.sync();
    await reader.sync();
    expect(reader.solid("a")).toEqual(ALL);
    expect(reader.host.emitSlateChange).not.toHaveBeenCalled();
  });

  it("an undo from a page that knows 3D clears them, for everyone", async () => {
    const [here, other] = [page(room, 10, mine()), page(room, 11, mine())];
    undoFrom(other, [note("a"), note("b")]);
    expect(other.replacement().data.solid).toBe(KNOWN_FIELDS);
    await other.sync();
    await here.sync();
    expect(here.solid("a")).toEqual({});
    expect("space3d" in here.host.options).toBe(false);
    expect(here.host.emitSlateChange).not.toHaveBeenCalled();
  });

  it("what people did after the older page's undo still comes on top", async () => {
    const [here, other, old] = [page(room, 10, mine()), page(room, 11, mine()), page(room, 20)];
    undoFrom(old, [note("a"), note("b")], {}, true);
    await old.sync();
    await other.sync();
    other.collab.send({ type: "onNodeOptionsChanged", data: { id: "a", options: { solidThickness: 99 } } });
    await other.sync();
    await here.sync();
    expect(here.solid("a")).toEqual({ ...ALL, solidThickness: 99 });
  });
});

describe("notes an undo does not know of", () => {
  let room: Y.Doc;
  beforeEach(() => {
    room = new Y.Doc();
  });
  const two = () => ({ notes: { a: {}, b: {} } });
  /** The marker of the replacement in the room, as a saved document holds it. */
  const marker = (from: ReturnType<typeof page>) => {
    const { timestamp: t, clientID: c } = from.replacement();
    return { id: "s1", t, c, k: [...from.map.entries()].find(([, pkg]: any) => pkg.type === "onSlateReplaced")![0] };
  };

  it("someone who joins keeps the note an agent saved after the room's last undo, and not the notes undos took away", async () => {
    const here = page(room, 10, two());
    here.remove("b");
    undoFrom(here, [note("a")], {}, false, ["c"]);
    undoFrom(here, [note("a")], {}, false, []);
    await here.sync();
    expect([...here.replacement().data.removed].sort()).toEqual(["b", "c"]);
    const late = page(room, 30, { notes: { a: {}, b: {}, c: {}, agents: {} }, joins: true });
    await late.sync();
    expect(late.ids()).toEqual(["a", "agents"]);
    expect(late.host.emitSlateChange).not.toHaveBeenCalled();
    // A note an undo brings back is not one it took away.
    undoFrom(here, [note("a"), note("b")], {}, false, []);
    expect(here.replacement().data.removed).toEqual(["c"]);
  });

  it("a page before 3D that could not draw a run does not take its notes away by an undo that says all it takes away, for those here and those who join; nor a note typed here it had not had", async () => {
    const [here, old] = [page(room, 10, two()), page(room, 20)];
    here.drawn("bore", { ...HOLE, width: 10, height: 10 });
    here.collab.send({ type: "onNodeAdded", data: { id: "typed" } });
    here.drawn("typed");
    await here.sync();
    await old.sync();
    undoFrom(old, [note("a"), note("b")], {}, true, [], true);
    await old.sync();
    await here.sync();
    await here.sync();
    expect(here.ids()).toEqual(["a", "b", "bore", "typed"]);
    expect(here.replacement().data.kept).toEqual(["bore", "typed"]);
    const late = page(room, 30, { ...two(), joins: true });
    await late.sync();
    expect(late.ids()).toEqual(["a", "b", "bore", "typed"]);
    expect(late.solid("bore")).toEqual(HOLE);
  });

  it.each([["no list", undefined, undefined], ["a list that is not all there is", [], false]])("an undo with %s puts no note back here or for those who join: nobody can tell one that is gone from one its page never had", async (_what, removed, full) => {
    const [here, old] = [page(room, 10, two()), page(room, 20)];
    here.drawn("agents", { ...HOLE });
    await here.sync();
    await old.sync();
    undoFrom(old, [note("a"), note("b", ALL)], {}, true, removed as any, full);
    await old.sync();
    await here.sync();
    await here.sync();
    expect(here.ids()).toEqual(["a", "b"]);
    // (what it does not know of is kept all the same)
    expect(here.solid("a")).toEqual(fieldsOf(two().notes.a));
    const late = page(room, 30, { notes: { ...two().notes, agents: { ...HOLE } }, joins: true });
    await late.sync();
    expect(late.ids()).toEqual(["a", "b"]);
  });

  it("a hole it deletes and takes back is a hole again, here and for someone who joined between", async () => {
    const [here, old] = [page(room, 10, { notes: { a: {}, b: { ...HOLE } } }), page(room, 20)];
    old.map.set("gone", { type: "onNodeDeleted", data: { id: "b" }, clientID: 20, timestamp: 1 });
    await old.sync();
    await here.sync();
    expect(here.ids()).toEqual(["a"]);
    const between = page(room, 11, { notes: { a: { ...ALL } } });
    await between.sync();
    undoFrom(old, [note("a"), note("b")], {}, true);
    await old.sync();
    for (let i = 0; i < 5; i++) for (const each of [between, here]) await each.sync();
    for (const each of [here, between]) expect(each.solid("b")).toEqual(HOLE);
    expect(between.solid("a")).toEqual(ALL);
  });

  it("a hole of 10 units it sends at 20 stays 10", async () => {
    const [here, old] = [page(room, 10, { notes: { a: { width: 10, height: 10 }, b: { width: 10, height: 10 } } }), page(room, 20)];
    undoFrom(old, [note("a", { width: 20, height: 20 }), note("b", { width: 60, height: 60 })], {}, true);
    await old.sync();
    await here.sync();
    const size = (id: string) => [here.host.nodes.one(id).options.width, here.host.nodes.one(id).options.height];
    // One it made larger is larger.
    expect([size("a"), size("b")]).toEqual([[10, 10], [60, 60]]);
  });

  it("after the host puts an earlier version back, nothing in the room from before it is applied", async () => {
    const here = page(room, 10, two());
    undoFrom(here, [note("a", ALL)], { space3d: { v: 1, unit: "in" } });
    here.collab.send({ type: "onNodeOptionsChanged", data: { id: "a", options: { solidThickness: 77 } } });
    await here.sync();
    const at = here.replacement().timestamp + 1000;
    const late = page(room, 30, { options: { space3d: null, collabBaseline: { id: "s1", t: at, c: 0, k: `restored_${at}`, all: at } }, notes: { a: {}, old: {} }, joins: true });
    await late.sync();
    expect(late.ids()).toEqual(["a", "old"]);
    expect(late.solid("a")).toEqual({});
    expect(late.host.options.space3d).toBeNull();
    // What anyone does next is taken.
    late.collab.send({ type: "onNodeOptionsChanged", data: { id: "a", options: { solidThickness: 5 } } });
    await late.sync();
    const later = page(room, 31, { options: { collabBaseline: { id: "s1", t: at, c: 0, k: `restored_${at}`, all: at } }, notes: { a: {}, old: {} }, joins: true });
    await later.sync();
    expect(later.solid("a")).toEqual({ solidThickness: 5 });
    expect(marker(here).t).toBeLessThan(at);
  });
});

/**
 * A slate whose host put an earlier version back while people had it open. Whose clock is slow or fast must not matter:
 * what was in the room before stays away from the version, and what anyone does after is there, on every screen.
 */
describe("a version put back, whatever people's clocks say", () => {
  let room: Y.Doc;
  let clock: { mockRestore: () => void } | undefined;
  const real = Date.now;
  beforeEach(() => {
    room = new Y.Doc();
  });
  afterEach(() => clock?.mockRestore());
  /** Do `step` on a computer whose clock is `off` ms off, `later` ms from now. */
  const on = <T>(off: number, step: () => T, later = 0): T => {
    clock = vi.spyOn(Date, "now").mockImplementation(() => real() + off + later);
    try {
      return step();
    } finally {
      clock.mockRestore();
    }
  };
  const words = (from: ReturnType<typeof page>, value: any) => from.collab.send({ type: "onNodeOptionsChanged", data: { id: "a", options: { text: value } } });
  const textOf = (from: ReturnType<typeof page>, id = "a") => from.host.nodes.one(id)?.options.text;
  const start = () => ({ notes: { a: { text: "first" } } });
  /** What the server writes on the slate as it puts the version back (server/slate-versions/core.mjs), and someone opening it. */
  const putBack = (seen?: number, before = 0) => {
    const at = Math.max(real(), before + 1);
    return { id: "s1", t: at, c: 0, k: `restored_${at}`, all: at, ...(seen !== undefined && { seen }) };
  };
  const opens = (id: number, collabBaseline: any, text = "version") => page(room, id, { options: { collabBaseline }, notes: { a: { text } }, joins: true });
  const sync = async (...pages: Array<ReturnType<typeof page>>) => {
    for (let i = 0; i < 2; i++) for (const each of pages) await each.sync();
  };

  describe.each([[-120_000], [-4_000], [0], [4_000], [120_000]])("a teammate's clock %i ms off", (off) => {
    it("what the room held before stays away; what they type after is there, for those who are here and those who join", async () => {
      const mate = page(room, 10, start());
      on(off, () => words(mate, "before"));
      await sync(mate);
      const marker = putBack(mate.collab.roomTime?.());
      const here = opens(20, marker);
      await sync(here, mate);
      expect(textOf(here)).toBe("version");
      on(off, () => words(mate, "typed since"), 1000);
      await sync(mate, here);
      expect(textOf(here)).toBe("typed since");
      // Someone opens the slate before that has been saved: the document they get does not have it yet.
      const late = opens(30, marker);
      await sync(late);
      expect(textOf(late)).toBe("typed since");
      expect(late.host.emitSlateChange).not.toHaveBeenCalled();
    });

    it("their undo from before it stays away, and so does the whole old slate their page sends after it", async () => {
      const mate = page(room, 10, start());
      on(off, () => undoFrom(mate, [note("a", { text: "old" }), note("gone")], {}, false, []));
      await sync(mate);
      const marker = putBack(mate.collab.roomTime?.());
      const here = opens(20, marker);
      await sync(here, mate);
      expect([textOf(here), here.has("gone")]).toEqual(["version", false]);
      on(off, () => undoFrom(mate, [note("a", { text: "old" }), note("gone")], {}, false, []), 1000);
      await sync(mate, here);
      expect([textOf(here), here.has("gone")]).toEqual(["version", false]);
      const late = opens(30, marker);
      await sync(late);
      expect([textOf(late), late.has("gone")]).toEqual(["version", false]);
      // An undo by someone who has the version is everyone's, the teammate's page too; from then on it has the version.
      undoFrom(here, [note("a", { text: "undone" })], {}, false, []);
      await sync(here, mate, late);
      for (const each of [mate, late]) expect([textOf(each), each.has("gone")]).toEqual(["undone", false]);
      on(off, () => undoFrom(mate, [note("a", { text: "theirs" })], {}, false, []), 2000);
      await sync(mate, here, late);
      for (const each of [here, late]) expect(textOf(each)).toBe("theirs");
      expect(here.host.options.collabBaseline).toMatchObject({ all: marker.all, seen: marker.seen });
    });

    it("an older version is put back twice: only what was done after the second is there", async () => {
      const mate = page(room, 10, start());
      on(off, () => words(mate, "before"));
      await sync(mate);
      const first = putBack(mate.collab.roomTime?.());
      const between = opens(20, first);
      await sync(between, mate);
      words(between, "between");
      undoFrom(between, [note("a", { text: "between, undone" })], {}, false, []);
      on(off, () => words(mate, "between, typed"), 500);
      await sync(between, mate);
      const second = putBack(Math.max(mate.collab.roomTime?.(), between.collab.roomTime?.()) || undefined, first.all);
      const here = opens(30, second);
      await sync(here);
      expect(textOf(here)).toBe("version");
      on(off, () => undoFrom(between, [note("a", { text: "of the first" })], {}, false, []), 1000);
      await sync(between, here);
      expect(textOf(here)).toBe("version");
      on(off, () => words(mate, "typed since"), 1500);
      await sync(mate, here);
      expect(textOf(here)).toBe("typed since");
    });

    it("the relay restarts: a page that comes back brings nothing from before it, and what was typed since", async () => {
      const mate = page(room, 10, start());
      on(off, () => words(mate, "before"));
      mate.collab.send({ type: "onNodeAdded", data: { id: "x" } });
      await sync(mate);
      const marker = putBack(mate.collab.roomTime?.());
      on(off, () => mate.collab.send({ type: "onNodeOptionsChanged", data: { id: "b", options: { text: "typed since" } } }), 1000);
      room = new Y.Doc();
      const here = page(room, 20, { options: { collabBaseline: marker }, notes: { a: { text: "version" }, b: {} }, joins: true });
      await sync(here);
      Y.applyUpdate(room, Y.encodeStateAsUpdate(mate.collab.doc));
      await sync(here);
      expect([textOf(here), textOf(here, "b")]).toEqual(["version", "typed since"]);
    });
  });

  it("what someone typed while their connection was away is taken when it comes back, older than the room's last change or not", async () => {
    const [mate, other] = [page(room, 10, start()), page(room, 11, start())];
    await sync(mate, other);
    mate.collab.synced = false;
    on(-120_000, () => words(mate, "typed away"));
    other.collab.send({ type: "onNodeOptionsChanged", data: { id: "a", options: { width: 200 } } });
    await sync(other);
    const here = opens(20, putBack(other.collab.roomTime()));
    await sync(here);
    expect(textOf(here)).toBe("version");
    await sync(mate, here);
    expect(textOf(here)).toBe("typed away");
  });

  it("a page says how far the room goes only once it has it, and leaves out what it could not send", async () => {
    const mate = page(room, 10, { ...start(), joins: true });
    expect(mate.collab.roomTime()).toBeUndefined();
    await mate.sync();
    expect(mate.collab.roomTime()).toBe(0);
    mate.collab.synced = true;
    words(mate, "sent");
    const sent = mate.collab.roomTime();
    expect(sent).toBeGreaterThan(real() - 1000);
    mate.collab.synced = false;
    words(mate, "not sent");
    expect(mate.collab.roomTime()).toBe(sent);
    mate.collab.synced = true;
    expect(mate.collab.roomTime()).toBeGreaterThan(sent);
  });

  // Someone whose clock ran ahead was here, and the relay dropped the room once nobody was: only the slate still says how
  // far the room had gone.
  it.each([["the marker", 0], ["the marker, stamped before its own `seen`", 120_000]])("the relay forgot the room, and its last stamp was ahead: what people type after the restore is there for all (%s)", async (_, ahead) => {
    const seen = real() + 120_000;
    const at = seen + 1 - ahead;
    const marker = { id: "s1", t: at, c: 0, k: `restored_${at}`, all: at, seen };
    const [ben, cara] = [opens(20, marker), opens(30, marker)];
    await sync(ben, cara);
    words(ben, "Ben, since");
    await sync(ben, cara);
    expect(textOf(cara)).toBe("Ben, since");
    undoFrom(cara, [note("a", { text: "Ben, since" })], {}, false, []);
    await sync(cara, ben);
    for (const each of [ben, cara, await (async () => { const late = opens(40, marker); await sync(late); return late; })()]) expect(textOf(each)).toBe("Ben, since");
  });

  it("so it is for a page that was open before the restore, once its host said how far the room had gone", async () => {
    const seen = real() + 120_000;
    const ben = page(room, 20, { ...start(), joins: true });
    ben.collab.sawTime(seen);
    await sync(ben);
    const cara = opens(30, { id: "s1", t: seen + 1, c: 0, k: `restored_${seen + 1}`, all: seen + 1, seen });
    await sync(cara);
    words(ben, "Ben, since");
    await sync(ben, cara);
    expect(textOf(cara)).toBe("Ben, since");
  });

  it("a marker that says only that it is a restore names it by its time", async () => {
    const mate = page(room, 10, start());
    words(mate, "before");
    await sync(mate);
    const at = mate.collab.roomTime() + 1;
    const marker = { id: "s1", t: at, c: 0, k: `restored_${at}` };
    const here = opens(20, marker);
    await sync(here, mate);
    expect(textOf(here)).toBe("version");
    undoFrom(mate, [note("a", { text: "old" })], {}, false, []);
    await sync(mate, here);
    expect(textOf(here)).toBe("version");
    undoFrom(here, [note("a", { text: "undone" })], {}, false, []);
    expect(here.replacement().data.restored).toEqual({ all: at });
    // (an undo's own marker is none)
    const undone = opens(30, { id: "s1", t: at + 1, c: 7, k: "onSlateReplaced_1" });
    await sync(undone);
    expect(undone.collab.restored).toBeUndefined();
  });

  // A page that was open when the version was put back holds the slate from before it. Its undo sends all of that, and names
  // what it changed itself (UndoRedo.restore): that is its person's own change since, which their host stores.
  describe("the undo of a page that was open before it", () => {
    const old = (a: any, ...more: any[]) => [note("a", a), note("b", { text: "b, before" }), ...more];
    const undoes = (from: ReturnType<typeof page>, notes: any[], did: any, removed: string[] = []) =>
      from.collab.send({ type: "onSlateReplaced", data: { action: "undo", removed, did: { added: [], removed: [], changed: [], options: [], ...did }, snapshot: JSON.stringify({ options: { id: "s1", name: "Before" }, nodes: notes }) } });
    const texts = (from: ReturnType<typeof page>) => Object.fromEntries(from.ids().map((id) => [id, textOf(from, id)]));
    const world = async () => {
      const mate = page(room, 10, { notes: { a: { text: "first" }, b: { text: "b, before" }, old: { text: "old" } } });
      words(mate, "before");
      await sync(mate);
      const marker = putBack(mate.collab.roomTime());
      const opened = (id: number, more: any = {}) => page(room, id, { options: { collabBaseline: marker, name: "Version" }, notes: { a: { text: "version" }, b: { text: "b, version" }, c: { text: "c" } }, joins: true, ...more });
      const here = opened(20);
      await sync(here, mate);
      return { mate, here, opened, marker };
    };

    it("puts back what it took back for everyone who has the version, and nothing else it holds", async () => {
      const { mate, here, opened } = await world();
      words(mate, "by mistake");
      await sync(mate, here);
      expect(texts(here)).toEqual({ a: "by mistake", b: "b, version", c: "c" });
      undoes(mate, old({ text: "before", width: 7 }), { changed: [{ id: "a", keys: ["text"], lines: [] }] });
      await sync(mate, here);
      const now = { a: "before", b: "b, version", c: "c" };
      expect([texts(here), here.host.nodes.one("a").options.width, here.host.options.name]).toEqual([now, undefined, "Version"]);
      expect(here.host.options.collabBaseline).toMatchObject({ k: expect.stringMatching(/^restored_/) });
      expect(here.host.undoRedo.absorbRemote).toHaveBeenCalled();
      expect(here.host.emitSlateChange).not.toHaveBeenCalled();
      // Someone opens the slate before that undo is saved.
      const late = opened(30);
      await sync(late);
      expect(texts(late)).toEqual(now);
    });

    it("a note it deleted comes back, with its lines; one it made goes; and its redo does the same again", async () => {
      const { mate, here } = await world();
      const line = { id: "l", parentId: "c", childId: "b" };
      const withLine = { ...note("c", { text: "c, before" }), relationships: { associations: [line, { id: "other", parentId: "c", childId: "a" }] } };
      mate.collab.send({ type: "onNodeDeleted", data: { id: "b" } });
      await sync(mate, here);
      expect(here.ids()).toEqual(["a", "c"]);
      undoes(mate, [...old({ text: "before" }), withLine], { added: ["b"], changed: [{ id: "c", keys: [], lines: ["l"] }] });
      await sync(mate, here);
      expect(texts(here)).toEqual({ a: "version", b: "b, before", c: "c" });
      expect(here.host.nodes.one("c").relationships.associations).toEqual([line]);
      undoes(mate, [note("a", { text: "before" }), note("c")], { removed: ["b"] }, ["b"]);
      await sync(mate, here);
      expect(here.ids()).toEqual(["a", "c"]);
    });

    it("a note the version does not have comes whole, a setting of the slate and an order as they are there", async () => {
      const { mate, here } = await world();
      undoes(mate, [note("b", { text: "b, before" }), note("a", { text: "before" }), note("old", { text: "old", xPos: 5 })],
        { changed: [{ id: "old", keys: ["xPos", "yPos"], lines: [] }], options: ["name", "description"], order: 1 });
      await sync(mate, here);
      expect(texts(here)).toEqual({ a: "version", b: "b, version", c: "c", old: "old" });
      expect(here.host.nodes.allNodes.map((each: any) => each.options.id)).toEqual(["b", "a", "old", "c"]);
      expect(here.host.options.name).toBe("Before");
    });

    it("someone who opens the slate once it is saved does not draw it again over what an agent changed since", async () => {
      const { mate, here, opened, marker } = await world();
      undoes(mate, old({ text: "undone" }), { changed: [{ id: "a", keys: ["text"], lines: [] }] });
      await sync(mate, here);
      const { t, c, k } = mate.host.options.collabBaseline;
      const late = page(room, 30, { options: { collabBaseline: { id: "s1", t, c, k, all: marker.all, seen: marker.seen } }, notes: { a: { text: "an agent's" } }, joins: true });
      await sync(late);
      expect(textOf(late)).toBe("an agent's");
      // One with a later undo beside it, made without sight of it, has both.
      here.map.forEach((pkg: any, key: string) => pkg.type === "onSlateReplaced" && here.map.set(key, { ...pkg, timestamp: pkg.timestamp + 5000 }));
      undoFrom(here, [note("a", { text: "version" }), note("b", { text: "undone here" })], {}, false, []);
      const beside = page(room, 40, { options: { collabBaseline: marker }, notes: { a: { text: "version" }, b: { text: "b, version" } } });
      undoes(mate, old({ text: "undone again" }), { changed: [{ id: "a", keys: ["text"], lines: [] }] });
      Y.applyUpdate(room, Y.encodeStateAsUpdate(here.collab.doc));
      await sync(beside, mate, beside);
      expect(texts(beside)).toEqual({ a: "undone again", b: "undone here" });
    });

    it("made away from the room, it says all its person did since it was lost", async () => {
      const { mate, here } = await world();
      const all = { added: [], removed: [], changed: [{ id: "a", keys: ["text"], lines: [] }, { id: "b", keys: ["text"], lines: [] }], options: [] };
      const before = { nodes: [] };
      mate.host.undoRedo.beforeRemote.mockReturnValue(before);
      mate.host.undoRedo.changesSince = vi.fn(() => all);
      mate.collab.roomSynced(false);
      words(mate, "typed away");
      const at = here.collab.roomTime();
      on(-300_000, () => undoes(mate, [note("a", { text: "typed away" }), note("b", { text: "undone away" })], { changed: [{ id: "b", keys: ["text"], lines: [] }] }));
      expect(mate.host.undoRedo.changesSince).toHaveBeenCalledWith(before);
      expect(mate.collab.roomTime()).toBeLessThanOrEqual(at);
      // (what the host is handed is that step alone)
      expect(mate.host.emitSlateChange.mock.calls.at(-1)[1].did.changed.map(({ id }: any) => id)).toEqual(["b"]);
      mate.collab.roomSynced(true);
      await sync(mate, here);
      expect(texts(here)).toEqual({ a: "typed away", b: "undone away", c: "c" });
      undoes(mate, [note("a", { text: "back" }), note("b", { text: "undone away" })], { changed: [{ id: "a", keys: ["text"], lines: [] }] });
      expect(mate.host.undoRedo.changesSince).toHaveBeenCalledTimes(1);
      await sync(mate, here);
      expect(textOf(here)).toBe("back");
    });

    it("says anything at all of what it changed: nothing breaks, and the version stays", async () => {
      const { mate, here } = await world();
      const warned = vi.spyOn(console, "warn").mockImplementation(() => {});
      for (const did of [true, "x", { added: 5, changed: {}, options: "name" }, { changed: [{ id: "zz", keys: ["text"] }, { id: "a", keys: ["id", "collabBaseline", 4], lines: 7 }], removed: ["b"], added: ["nobody"], options: ["collabBaseline", "id"] }]) {
        mate.collab.send({ type: "onSlateReplaced", data: { action: "undo", removed: [], did, snapshot: JSON.stringify({ options: { id: "other", collabBaseline: null }, nodes: old({ text: "before" }) }) } });
        await sync(mate, here);
        expect(texts(here)).toEqual({ a: "version", b: "b, version", c: "c" });
        expect([here.host.options.id, here.host.options.collabBaseline.k.slice(0, 9)]).toEqual(["s1", "restored_"]);
      }
      warned.mockRestore();
    });
  });

  // An older page's save says nothing of the room, so the server cannot say where the room stood (no `seen`).
  it.each([[-120_000], [-4_000], [0]])("where older pages save too, a teammate %i ms off is still heard by those who are here", async (off) => {
    const mate = page(room, 10, start());
    on(off, () => words(mate, "before"), -200);
    await sync(mate);
    const here = opens(20, putBack());
    await sync(here, mate);
    expect(textOf(here)).toBe("version");
    on(off, () => words(mate, "typed since"), 1000);
    await sync(mate, here);
    expect(textOf(here)).toBe("typed since");
  });
});

describe("the least a plan may make a note", () => {
  const twenty = { ...say, noteMin: 20 };
  const sized = (width: number) => plan({ kind: "add_nodes", count: 1, ids: ["n"], shape: "ellipse", width, height: 40 });
  it("is what the host says, in the check, the schema and the words a model is given; a saved plan is taken as it is", () => {
    expect(validatePlan(sized(10), say).valid).toBe(true);
    const refused = validatePlan(sized(10), twenty);
    expect(refused.valid).toBe(false);
    expect(refused.errors.join(" ")).toMatch(/width must be a number from 20 to 5000/);
    expect(validatePlan(set("a", { height: 19 }), twenty).valid).toBe(false);
    expect(validatePlan(sized(20), twenty).valid).toBe(true);
    expect(validatePlan(sized(10), { ...twenty, replay: true }).valid).toBe(true);
    expect(applyPlanToJSON(slate(), sized(10), { ...twenty, replay: true }).slate.nodes[0].options.width).toBe(10);
    const said = (options?: any) => JSON.stringify([describeOperations(options), slateOperationPlanSchema(options)]);
    expect(said({ noteMin: 2 })).toBe(said());
    expect(said({ noteMin: 20 })).not.toBe(said());
  });

  it("holds for a shape that keeps its proportions", () => {
    const shape = { name: "Bar", d: "M0 0H100V10H0Z" };
    const height = (options: any) => applyPlanToJSON(slate(note("a")), set("a", { shape, width: 50 }), options).slate.nodes[0].options.height;
    expect([height(say), height(twenty)]).toEqual([5, 20]);
  });
});

describe("who is in the room, and how", () => {
  it("a person's view and the height they drag reach the others, and nothing else they send does", () => {
    const collab: any = new Collab({ options: { events: {} } } as any);
    const drag = { ids: ["a"], thickness: 14 };
    collab.clientID = 1;
    collab.awareness = { getStates: () => new Map([[2, { user: { name: "Ann", color: "#f00", view: "3d", drag, secret: 1 } }], [3, {}]]) };
    const [ann, bare] = collab.getCollabUsers();
    expect(ann).toMatchObject({ clientID: 2, userName: "Ann", view: "3d", drag });
    expect("secret" in ann).toBe(false);
    expect(bare).toMatchObject({ clientID: 3, userName: "", view: undefined, drag: undefined });
    collab.awareness = null;
  });
});
