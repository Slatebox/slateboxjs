// What a slate stores for pages and designs, and every place that must carry it: the plan keys, the plan as carried out,
// copies, the live package, save and load, undo and redo, and an older page's undo. A place left out loses it quietly.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../../src/vendor/svg-connectable/svg.connectable.js";
import "../../../src/core/mainParts";
import { DESIGN_FIELDS, designDiff, freshTextSet, wordsKey } from "../../../src/design";
import { applyPlanToJSON, describeOperations, NODE_KEYS, slateOperationPlanSchema, summarizeSlate, tidyInkOptions, validatePlan } from "../../../src/operations";
import { v1NodeToV2, v2NodeToV1 } from "../../../src/core/compat";
import { KNOWN_FIELDS } from "../../../src/core/collabRoom";
import { ContextMenu } from "../../../src/core/ContextMenu";
import { Invoker } from "../../../src/core/Invoker";
import { Keyboard } from "../../../src/core/Keyboard";
import { Slate } from "../../../src/core/Slate";
import { applySlateOperations } from "../../../src/core/SlateOperations";
import { keepSolid, KEPT_OPTIONS } from "../../../src/core/solidKeep";
import { designFixtures, fixture } from "../../fixtures/design/index.mjs";

const plan = (...operations: any[]) => ({ message: "Done.", operations });
const set = (id: string, changes: any) => plan({ kind: "update_nodes", target: { ids: [id] }, changes });
const note = (id: string, extra: Record<string, any> = {}, x = 0) => ({
  options: { id, text: id, shape: "rectangle", vectorPath: "rectangle", xPos: x, yPos: 0, width: 120, height: 80, backgroundColor: "#ffffff", ...extra },
  relationships: { associations: [] as any[] },
});
const slate = (...nodes: any[]) => ({ options: { id: "s1", name: "Design" } as Record<string, any>, nodes });
const get = (from: any, id: string) => from.nodes.find((n: any) => n.options.id === id).options;
const fieldsOf = (options: any) => Object.fromEntries(DESIGN_FIELDS.filter((key) => options[key] !== undefined).map((key) => [key, options[key]]));
const errors = (changes: any) => validatePlan(set("a", changes)).errors.join(" ");
const LOOK = { v: 1, name: "Day", tokens: { paper: "#fffaf0", ink: "#223344", headFont: "Lora" } };
/** Every field on one note, which no real note has: what a copy of the options must not lose. */
const ALL = {
  page: { v: 1, unit: "px", w: 120, h: 80, margin: 4, safe: "story" }, pageName: "Cover", pageIndex: 1.5, pageSet: "menu", set: { v: 1, purpose: "Posts" }, look: LOOK, pageId: "p", partName: "Vase",
  slot: "picture", imageCrop: { x: 0.1, y: 0.2, w: 0.5, h: 0.5, rotate: 12, flipX: true }, textFit: "shrink", textSet: { k: "abc", size: 20, lines: ["a\n", "b"] }, styleRefs: { fill: "paper", font: "headFont" },
};

beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
});

describe("plan key page", () => {
  it("makes a page of the size it says, in px, inches and millimeters", () => {
    for (const [page, width, height] of [
      [{ w: 1080, h: 1350 }, 1080, 1350],
      [{ unit: "in", w: 8.5, h: 11 }, 816, 1056],
      [{ unit: "mm", w: 210, h: 297 }, 793.701, 1122.52],
    ] as const) {
      const { slate: after, materializedPlan } = applyPlanToJSON(slate(note("a")), set("a", { page }));
      expect(get(after, "a")).toMatchObject({ width, height, page: { v: 1, unit: "px", ...page } });
      // The plan as carried out says the plain size too, for a page that does not know this key.
      expect(materializedPlan.operations[0].changes).toMatchObject({ page, width, height });
    }
  });

  it("a new note takes it, whatever size is sent beside it, and others are placed clear of it", () => {
    const { slate: after, materializedPlan } = applyPlanToJSON(slate(note("a")), plan({ kind: "add_nodes", count: 2, ids: ["p", "q"], shape: "rectangle", width: 50, height: 50, style: { page: { unit: "in", w: 4, h: 6, name: "Card" } } }));
    expect(get(after, "p")).toMatchObject({ width: 384, height: 576, pageName: "Card" });
    expect(get(after, "q").yPos - get(after, "p").yPos).toBeGreaterThanOrEqual(576);
    expect(materializedPlan.operations[0]).toMatchObject({ width: 384, height: 576 });
  });

  it("a note takes the size it has; another unit alone is the same size said another way", () => {
    const made = applyPlanToJSON(slate(note("a", { width: 960, height: 480 })), set("a", { page: { unit: "in" } })).slate;
    expect(get(made, "a").page).toEqual({ v: 1, unit: "in", w: 10, h: 5 });
    const mm = applyPlanToJSON(made, set("a", { page: { unit: "mm" } })).slate;
    expect(get(mm, "a").page).toEqual({ v: 1, unit: "mm", w: 254, h: 127 });
    expect([get(mm, "a").width, get(mm, "a").height]).toEqual([960, 480]);
  });

  it("follows its note when that is sized instead, and drops an edge it has no room for", () => {
    const start = applyPlanToJSON(slate(note("a")), set("a", { page: { unit: "in", w: 10, h: 5, margin: 1 } })).slate;
    const { slate: after, materializedPlan } = applyPlanToJSON(start, set("a", { width: 480, height: 144 }));
    expect(get(after, "a").page).toEqual({ v: 1, unit: "in", w: 5, h: 1.5 });
    expect(materializedPlan.operations[0].changes.page).toEqual({ w: 5, h: 1.5, margin: null });
  });

  it("a field left out stays, null takes it off, and null for the whole makes it an ordinary note", () => {
    const start = applyPlanToJSON(slate(note("a")), set("a", { page: { w: 500, h: 400, margin: 10, name: "One", index: 2, set: "s", look: { name: "Day", tokens: LOOK.tokens } } })).slate;
    const next = applyPlanToJSON(start, set("a", { page: { margin: null, name: "Two" } })).slate;
    expect(fieldsOf(get(next, "a"))).toEqual({ page: { v: 1, unit: "px", w: 500, h: 400 }, pageName: "Two", pageIndex: 2, pageSet: "s", look: LOOK });
    const plain = applyPlanToJSON(next, set("a", { page: null })).slate;
    expect(fieldsOf(get(plain, "a"))).toEqual({});
    expect(NODE_KEYS.page.read(get(plain, "a"))).toBeNull();
    expect(get(plain, "a").width).toBe(500);
  });

  it("is a set note with {purpose?}, and in one with its id", () => {
    const start = applyPlanToJSON(slate(note("a", { pageSet: "x" })), set("a", { page: { set: { purpose: "Posts" } } })).slate;
    expect(fieldsOf(get(start, "a"))).toEqual({ set: { v: 1, purpose: "Posts" } });
    expect(NODE_KEYS.page.read(get(start, "a"))).toEqual({ set: { purpose: "Posts" } });
    expect(fieldsOf(get(applyPlanToJSON(start, set("a", { page: { set: "b" } })).slate, "a"))).toEqual({ pageSet: "b" });
  });

  it("refuses what it cannot hold, in a sentence", () => {
    expect(errors({ page: { unit: "cm" } })).toMatch(/page\.unit must be one of: px, in, mm\./);
    expect(errors({ page: { safe: "billboard" } })).toMatch(/page\.safe must be one of: story\./);
    expect(errors({ page: { sheet: 1 } })).toMatch(/page has an unknown field: sheet\./);
    expect(errors({ page: { set: { size: 2 } } })).toMatch(/page\.set has an unknown field: size\./);
    expect(errors({ page: { look: { name: "x", tokens: { ink: "blue" } } } })).toMatch(/tokens\.ink must be a color as #rrggbb\./);
    expect(errors({ page: { look: { name: "x", tokens: { headFont: "Nothing Sans" } } } })).toMatch(/must be a font this instance offers\./);
    const apply = (page: any) => () => applyPlanToJSON(slate(note("a")), set("a", { page }));
    expect(apply({ unit: "in", w: 60, h: 40 })).toThrow(/page\.w is 60 in; a page is at most 52\.08 in/);
    expect(apply({ w: 100, h: 100, margin: 50 })).toThrow(/page\.margin must be less than half/);
  });
});

describe("plan key design", () => {
  it("stores each field flat, leaves the ones it does not name, and reads back what a plan takes", () => {
    const design = { page: "p", part: "Vase", slot: "picture", crop: ALL.imageCrop, fit: "fill", wears: { fill: "paper" } };
    const one = applyPlanToJSON(slate(note("a")), set("a", { design })).slate;
    const { pageId, partName, slot, imageCrop } = ALL;
    expect(fieldsOf(get(one, "a"))).toEqual({ pageId, partName, slot, imageCrop, textFit: "fill", styleRefs: { fill: "paper" } });
    expect(NODE_KEYS.design.read(get(one, "a"))).toEqual(design);
    expect(fieldsOf(get(applyPlanToJSON(one, set("a", { design: { slot: null, crop: null, fit: "fixed" } })).slate, "a"))).toEqual({ pageId, partName, textFit: "fixed", styleRefs: { fill: "paper" } });
    expect(fieldsOf(get(applyPlanToJSON(slate(note("a", { ...ALL })), set("a", { design: null })).slate, "a"))).toEqual(fieldsOf({ ...ALL, pageId: undefined, partName: undefined, slot: undefined, imageCrop: undefined, textFit: undefined, textSet: undefined, styleRefs: undefined }));
  });

  it("refuses what it cannot hold", () => {
    expect(errors({ design: { crop: { x: 0.6, y: 0, w: 0.5, h: 1 } } })).toMatch(/design\.crop must lie inside the picture/);
    expect(errors({ design: { wears: { fill: "headFont" } } })).toMatch(/wears\.fill must be one of: paper/);
    expect(errors({ design: { textSet: {} } })).toMatch(/design has an unknown field: textSet\./);
  });

  it("a token gives the note its value, and the plan as carried out says both", () => {
    const start = slate(note("menu", { set: { v: 1 }, look: LOOK }), note("p", { page: { v: 1, unit: "px", w: 120, h: 80 }, pageSet: "menu" }), note("a", { pageId: "p" }));
    const wears = { fill: "paper", text: "ink", border: "accent", font: "headFont" };
    const { slate: after, materializedPlan } = applyPlanToJSON(start, set("a", { design: { wears }, foregroundColor: "#ff0000" }));
    // A color given in the same change stands, and a token the look does not have gives none.
    expect(get(after, "a")).toMatchObject({ backgroundColor: "#fffaf0", fontColor: "#ff0000", fontFamily: "Lora", styleRefs: wears });
    expect(get(after, "a").borderColor).toBeUndefined();
    expect(materializedPlan.operations[0].changes).toEqual({ design: { wears }, foregroundColor: "#ff0000", backgroundColor: "#fffaf0", fontFamily: "Lora" });
    const made = applyPlanToJSON(start, plan({ kind: "add_nodes", count: 1, ids: ["n"], shape: "rectangle", style: { design: { page: "p", wears } } }));
    expect(get(made.slate, "n")).toMatchObject({ backgroundColor: "#fffaf0", fontColor: "#223344" });
    expect(made.materializedPlan.operations[0].style).toMatchObject({ foregroundColor: "#223344", fontFamily: "Lora" });
  });

  it("notes that come to different values are carried out apart, and done again give the same slate", () => {
    const other = { ...LOOK, tokens: { paper: "#000000" } };
    const start = slate(
      note("m1", { set: { v: 1 }, look: LOOK }), note("m2", { set: { v: 1 }, look: other }),
      note("p1", { page: { v: 1, unit: "px", w: 120, h: 80 }, pageSet: "m1" }), note("p2", { page: { v: 1, unit: "px", w: 120, h: 80 }, pageSet: "m2" }),
      note("a", { pageId: "p1" }), note("b", { pageId: "p2" }), note("c", { pageId: "p1" }),
    );
    const change = plan({ kind: "update_nodes", target: { ids: ["a", "b", "c"] }, changes: { design: { wears: { fill: "paper" } }, order: "back" } });
    const { slate: after, materializedPlan } = applyPlanToJSON(start, change);
    expect(materializedPlan.operations.map((o: any) => [o.target.ids, o.changes.backgroundColor, o.changes.order])).toEqual([[["a", "c"], "#fffaf0", undefined], [["b"], "#000000", undefined], [["a", "b", "c"], undefined, "back"]]);
    expect(applyPlanToJSON(start, materializedPlan, { replay: true }).slate).toEqual(after);
  });

  it("a saved run may hold more operations than a new plan", () => {
    const many = plan(...Array.from({ length: 60 }, (_, i) => ({ kind: "update_nodes", target: { ids: ["a"] }, changes: { x: i } })));
    expect(validatePlan(many).errors.join(" ")).toMatch(/more than 50 operations/);
    expect(validatePlan(many, { replay: true }).valid).toBe(true);
  });
});

describe("both keys", () => {
  it("are told to models and to REST", () => {
    const described = describeOperations() as any;
    const { changes, style } = (slateOperationPlanSchema({}, { modelTool: true }) as any).properties.operations.items.properties;
    for (const key of ["page", "design"]) {
      expect(described.noteKeys[key].description.length).toBeGreaterThan(100);
      for (const schema of [described.noteKeys[key], changes.properties[key], style.properties[key]]) expect(schema).toMatchObject({ type: ["object", "null"], additionalProperties: false });
    }
    expect(changes.properties.page.properties.safe).toMatchObject({ type: ["string", "null"], enum: ["story", null] });
    expect(changes.properties.design.properties.slot.enum).toEqual(["words", "picture", "logo", null]);
  });

  it("a summary says them only for a note that has them", () => {
    const [a, b] = summarizeSlate(slate(note("a", { pageId: "p" }), note("b"))).nodes as any[];
    expect(a.design).toEqual({ page: "p" });
    expect("design" in b || "page" in b || "page" in a).toBe(false);
  });

  it("designDiff gives the change that undoes one", () => {
    const states: any[] = [{}, ...designFixtures().flatMap((each) => each.slate.nodes.map((n: any) => n.options))];
    for (const key of ["page", "design"] as const) {
      for (const was of states) {
        for (const is of [states[0], states[1], states[5], states.at(-1)]) {
          const [before, after] = [was, is].map((options) => NODE_KEYS[key].read(options));
          const options = structuredClone({ width: 100, height: 100, ...is }), undo = designDiff(after, before);
          if (undo) NODE_KEYS[key].store(options, undo, {} as any);
          expect(NODE_KEYS[key].read(options)).toEqual(before);
        }
      }
    }
  });

  it("a stroke tidied into a shape stays on its page", () => {
    const { slate: made } = applyPlanToJSON(slate(), plan({ kind: "add_nodes", count: 1, ids: ["i"], ink: { points: [[0, 0], [50, 0], [100, 0], [100, 50], [100, 100], [50, 100], [0, 100], [0, 50], [0, 0]] } }));
    expect(tidyInkOptions({ ...get(made, "i"), pageId: "p", partName: "Box" })).toMatchObject({ pageId: "p", partName: "Box" });
  });
});

describe("copies", () => {
  const pages = () => slate(note("menu", { set: { v: 1 } }), note("p", { page: { v: 1, unit: "px", w: 120, h: 80 }, pageSet: "menu" }), note("a", { pageId: "p", partName: "Vase" }));

  it("made together are on the copy of their page, in the copy of its set; one made alone stays where it was", () => {
    const all = applyPlanToJSON(pages(), plan({ kind: "duplicate_nodes", target: { ids: ["menu", "p", "a"] }, ids: ["menu2", "p2", "a2"] })).slate;
    expect([get(all, "p2").pageSet, get(all, "a2").pageId, get(all, "a2").partName]).toEqual(["menu2", "p2", "Vase"]);
    expect([get(all, "p").pageSet, get(all, "a").pageId]).toEqual(["menu", "p"]);
    const one = applyPlanToJSON(pages(), plan({ kind: "duplicate_nodes", target: { ids: ["a"] }, ids: ["a2"] })).slate;
    expect(get(one, "a2").pageId).toBe("p");
  });

  it("keep every field; a note grown from another by its handle takes only the page it is on, how it fits and what it wears", () => {
    const copied = applyPlanToJSON(slate(note("a", ALL)), plan({ kind: "duplicate_nodes", target: { ids: ["a"] }, ids: ["b"] })).slate;
    expect(fieldsOf(get(copied, "b"))).toEqual(ALL);
    const joined = applyPlanToJSON(slate(note("a", ALL)), plan({ kind: "add_nodes", count: 1, ids: ["c"], placement: { relativeTo: "a", connect: true } })).slate;
    expect(Object.keys(fieldsOf(get(joined, "c"))).sort()).toEqual(["imageCrop", "pageId", "styleRefs", "textFit"]);
  });

  it("the v1 form carries every field both ways", () => {
    expect(fieldsOf(v1NodeToV2(v2NodeToV1(v1NodeToV2(note("a", ALL).options as any)) as any))).toEqual(ALL);
  });
});

describe("an older page's undo", () => {
  it("the list of kept fields is the list of stored ones", () => {
    expect([...KEPT_OPTIONS[2].note].sort()).toEqual([...DESIGN_FIELDS].sort());
    expect(KNOWN_FIELDS).toBe(KEPT_OPTIONS.length);
  });

  it.each([[undefined, "from before 3D"], [1, "that knows 3D only"], [2, "that knows the bodies of a presentation too"], [3, "that knows designs"]])("sent with solid %s, by a page %s", (solid, _) => {
    const here = { a: { options: { id: "a", ...ALL, solidKind: "add" } } } as any, map = new Map<string, any>();
    const entry: any = { key: "k", stamp: { t: 1, c: 1 }, pkg: { type: "onSlateReplaced", data: { solid, snapshot: JSON.stringify(slate(note("a", { solidKind: "cut" }))) } } };
    map.set("k", entry.pkg);
    const kept = keepSolid({ slate: { options: {}, nodes: { one: (id: string) => here[id] }, isReadOnly: () => false }, collabMap: map }, entry);
    const after = get(JSON.parse(map.get("k").data.snapshot), "a");
    expect(kept).toBe(solid !== 3);
    expect(fieldsOf(after)).toEqual(solid === 3 ? {} : ALL);
    expect(after.solidKind).toBe(solid ? "cut" : "add");
  });
});

// ─── On a canvas ─────────────────────────────────────────────────────

const proto = (window as any).Element.prototype;
const made: Slate[] = [];
const built = async (live: any) => {
  for (let i = 0; i < 6; i++) {
    await live.whenBuilt?.();
    await new Promise((done) => setTimeout(done, 5));
  }
};
async function canvas(json: any): Promise<any> {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const live = new Slate(el, { id: "s1" } as any);
  made.push(live);
  await live.loadJSON(JSON.stringify(json), false, true);
  await built(live);
  return live;
}
const saved = (live: any) => JSON.parse(live.exportJSON());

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

  it("load, save, reload: every field of every fixture comes back, a later version's too, and no other note gains one", async () => {
    for (const { id, slate: json } of designFixtures()) {
      // By note: the canvas still puts a wide note behind a smaller one it holds (frameLayer.ts), on a page too.
      const byId = (from: any) => Object.fromEntries(from.nodes.map((n: any) => [n.options.id, fieldsOf(n.options)]));
      const want = byId(json);
      const once = saved(await canvas(json)), twice = saved(await canvas(once));
      for (const each of [once, twice]) expect(byId(each), id).toEqual(want);
    }
    const { textSet } = fixture("long-words").slate.nodes.find((n: any) => n.options.id === "laid").options;
    const live = await canvas(fixture("long-words").slate);
    // Laid-out words stay true through a load: the live note makes the same key.
    expect(freshTextSet(live.nodes.one("laid").options)).toEqual(textSet);
    // So does one that leaves the canvas to give it its size and font.
    const bare = { options: { id: "bare", text: "Bare", xPos: 0, yPos: 0 }, relationships: { associations: [] } };
    expect(wordsKey((await canvas(slate(bare))).nodes.one("bare").options)).toBe(wordsKey(bare.options));
  });

  const page = { v: 1, unit: "px", w: 200, h: 100 };
  const start = () => slate(note("menu", { set: { v: 1 }, look: LOOK }), note("p", { page, pageSet: "menu", width: 200, height: 100 }, 200), note("a", { pageId: "p", partName: "Vase" }, 500), note("b", {}, 700));

  it("a plan draws here, sends each field, and undo and redo take it off and put it back", async () => {
    const live = await canvas(start()), sent: any[] = [], history = live.undoRedo;
    history.clear();
    history.snap(true);
    const { collab } = live;
    live.collab = { invoke: (pkgs: any) => [pkgs].flat().forEach((pkg) => (live.invoker ?? new Invoker(live))[pkg.type]?.(pkg)), send: (pkg: any) => sent.push(...[pkg].flat()), exe: vi.fn() };
    await applySlateOperations(live, plan(
      { kind: "update_nodes", target: { ids: ["p"] }, changes: { page: { unit: "in", w: 2, h: 3, name: "Cover" } } },
      { kind: "update_nodes", target: { ids: ["b"] }, changes: { design: { page: "p", slot: "words", wears: { fill: "paper" } } } },
      { kind: "update_nodes", target: { ids: ["a"] }, changes: { design: null } },
    )).applied;
    live.collab = collab;
    const optionsSent = sent.filter((pkg) => pkg.type === "onNodeOptionsChanged").map((pkg) => pkg.data);
    expect(optionsSent).toEqual([
      { id: "p", options: { page: { v: 1, unit: "in", w: 2, h: 3 }, pageName: "Cover" } },
      { id: "b", options: { pageId: "p", slot: "words", styleRefs: { fill: "paper" } } },
      { id: "a", options: { pageId: null, partName: null, slot: null, imageCrop: null, textFit: null, styleRefs: null, textSet: null } },
    ]);
    expect(sent).toContainEqual({ type: "onNodeResized", data: { id: "p", width: 192, height: 288 } });
    const after = saved(live);
    expect(fieldsOf(get(after, "p"))).toEqual({ page: { v: 1, unit: "in", w: 2, h: 3 }, pageName: "Cover", pageSet: "menu" });
    expect(get(after, "b")).toMatchObject({ pageId: "p", slot: "words", backgroundColor: "#fffaf0" });
    expect(fieldsOf(get(after, "a"))).toEqual({});
    history.undo();
    await built(live);
    for (const id of ["p", "a", "b"]) expect(fieldsOf(get(saved(live), id)), id).toEqual(fieldsOf(get(start(), id)));
    history.redo();
    await built(live);
    for (const id of ["p", "a", "b"]) expect(fieldsOf(get(saved(live), id)), id).toEqual(fieldsOf(get(after, id)));
  });

  it("a room's package sets only what it names, null takes one off, and a value a field cannot hold changes nothing", async () => {
    const live = await canvas(start());
    const send = (options: any) => new Invoker(live).onNodeOptionsChanged({ type: "onNodeOptionsChanged", data: { id: "a", options } } as any);
    send({ partName: "Bowl", slot: "melt", imageCrop: { x: 2 }, pageId: null, pageColor: "#fff" });
    await built(live);
    expect(fieldsOf(live.nodes.one("a").options)).toEqual({ partName: "Bowl" });
    expect("pageColor" in live.nodes.one("a").options).toBe(false);
    // A field inside a record that a later version wrote is kept.
    send({ imageCrop: { x: 0, y: 0, w: 1, h: 1, blur: 3 } });
    await built(live);
    expect(live.nodes.one("a").options.imageCrop).toEqual({ x: 0, y: 0, w: 1, h: 1, blur: 3 });
  });

  it("copy and paste, and Duplicate, put copies on the copy of their page", async () => {
    for (const how of ["paste", "menu"]) {
      const live = await canvas(start()), picked = ["menu", "p", "a"].map((id) => live.nodes.one(id));
      if (how === "paste") {
        live.getSelectedNodes = () => picked;
        const keyboard: any = Object.assign(Object.create(Keyboard.prototype), { slate: live, clipboard: [], clipboardEdges: [], pasteCount: 0, caps: () => ({}), governed: () => false });
        keyboard.copySelected({ preventDefault() {} });
        keyboard.pasteClipboard({ preventDefault() {} });
      } else (Object.assign(Object.create(ContextMenu.prototype), { slate: live, targetNodes: picked }) as any).duplicateTargets();
      await built(live);
      const copies = saved(live).nodes.slice(4).map((n: any) => n.options);
      const by = (key: string) => copies.find((options: any) => options[key]);
      expect(copies, how).toHaveLength(3);
      expect([by("page").pageSet, by("pageId").pageId, by("pageId").partName], how).toEqual([by("set").id, by("page").id, "Vase"]);
      expect(new Set(copies.map((options: any) => options.id)).size).toBe(3);
    }
  });

  it("a note made from a page by its handle is no page", async () => {
    const live = await canvas(slate(note("a", ALL)));
    const options = (live.nodes.one("a") as any).cloneNodeOptions(10, 10);
    expect(Object.keys(fieldsOf(options)).sort()).toEqual(["imageCrop", "pageId", "styleRefs", "textFit"]);
    expect(fieldsOf(live.nodes.one("a").options)).toEqual(ALL);
  });
});
