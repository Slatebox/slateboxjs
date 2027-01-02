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
  await heard(); // (and for the part the keyboard fetches)
  expect(slate.holdFocus).toBeDefined();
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

  it("an Undo that did nothing, because a colleague changed it since, is not said as done", async () => {
    const { slate, said } = await make();
    slate.undoRedo.notify({ action: "undo", done: false });
    expect(said).toEqual([]);
    slate.undoRedo.notify({ action: "undo", done: true });
    expect(said).toEqual(["Undone."]);
  });
});

const press = (el: Element, key: string, how: KeyboardEventInit = {}) => el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...how }));
const group = (slate: any, id: string) => slate.nodes.one(id).svgGroup.node as SVGGElement;
const chosen = (slate: any) => slate.getSelectedNodes().map((n: any) => n.options.text);
const writing = (slate: any) => slate.nodes.allNodes.filter((n: any) => n.editor?.isInlineEditing?.()).map((n: any) => n.options.text);

describe("Enter acts on the note that has the focus", () => {
  it("one note selected, the focus on another: Enter selects the other, and writes in it when pressed again", async () => {
    const { slate } = await make();
    slate.selectNodes([slate.nodes.one("n2")], false);
    group(slate, "n0").focus();
    press(group(slate, "n0"), "Enter");
    expect([chosen(slate), writing(slate)]).toEqual([["Request arrives"], []]);
    press(group(slate, "n0"), "Enter");
    expect(writing(slate)).toEqual(["Request arrives"]);
  });

  it("a whole group selected, the focus on a note outside it: Enter selects that note", async () => {
    const { slate } = await make();
    const two = [slate.nodes.one("n2"), slate.nodes.one("n3")];
    for (const node of two) node.options.groupId = "g";
    slate.selectNodes(two, false);
    group(slate, "n0").focus();
    press(group(slate, "n0"), "Enter");
    expect([chosen(slate), slate.getEnteredGroupId()]).toEqual([["Request arrives"], null]);
  });

  it("as before with the focus on the canvas: Enter writes in the selected note", async () => {
    const { slate } = await make();
    slate.selectNodes([slate.nodes.one("n2")], false);
    slate.canvas.node.focus();
    press(slate.canvas.node, "Enter");
    expect(writing(slate)).toEqual(["Approve it"]);
  });

  it("as before with the focus on one of a selected group: Enter goes into the group", async () => {
    const { slate } = await make();
    const two = [slate.nodes.one("n2"), slate.nodes.one("n3")];
    for (const node of two) node.options.groupId = "g";
    slate.selectNodes(two, false);
    group(slate, "n3").focus();
    press(group(slate, "n3"), "Enter");
    expect(slate.getEnteredGroupId()).toBe("g");
  });

  it("with nothing selected it selects the note it is on", async () => {
    const { slate } = await make();
    group(slate, "n0").focus();
    press(group(slate, "n0"), "Enter");
    expect([chosen(slate), writing(slate)]).toEqual([["Request arrives"], []]);
  });
});

describe("a note chosen after the focus came is the one Enter writes in", () => {
  const copy = (slate: any) => slate.nodes.allNodes.find((n: any) => !/^n\d$/.test(n.id));
  const ways: Record<string, (on: Element) => void> = {
    "Control+D": (on) => press(on, "d", { ctrlKey: true }),
    "Control+C and Control+V": (on) => { press(on, "c", { ctrlKey: true }); press(on, "v", { ctrlKey: true }); },
  };
  for (const [name, keys] of Object.entries(ways)) {
    it(`${name}: the copy gets the words, and the focus`, async () => {
      const { slate } = await make();
      group(slate, "n0").focus();
      press(group(slate, "n0"), "Enter");
      keys(group(slate, "n0"));
      await heard();
      const made = copy(slate);
      expect(slate.getSelectedNodes()).toEqual([made]);
      expect(document.activeElement).toBe(made.svgGroup.node);
      press(document.activeElement!, "Enter");
      expect([made.editor.isInlineEditing(), slate.nodes.one("n0").editor.isInlineEditing()]).toEqual([true, false]);
    });

    it(`${name} with the focus moved on meanwhile: it stays there, and Enter is for the copy`, async () => {
      const { slate } = await make();
      group(slate, "n0").focus();
      press(group(slate, "n0"), "Enter");
      keys(group(slate, "n0"));
      group(slate, "n1").focus();
      await heard();
      expect(focus(slate)).toBe("n1");
      press(group(slate, "n1"), "Enter");
      expect(copy(slate).editor.isInlineEditing()).toBe(true);
    });
  }

  it("pasted twice, the focus goes on to the second copy; of two notes copied, to the copy of the one it was on", async () => {
    const { slate } = await make();
    slate.selectNodes([slate.nodes.one("n0"), slate.nodes.one("n1")], false);
    group(slate, "n1").focus();
    press(group(slate, "n1"), "c", { ctrlKey: true });
    const at: Element[] = [];
    for (let n = 0; n < 2; n += 1) {
      press(document.activeElement!, "v", { ctrlKey: true });
      await heard();
      at.push(document.activeElement!);
    }
    const second = slate.nodes.allNodes.filter((n: any) => n.options.text === "Check reply").map((n: any) => n.svgGroup.node);
    expect(second.length).toBe(3);
    expect(at).toEqual(second.slice(1));
  });

  it("Control+D twice: the focus goes on to the copy of the copy", async () => {
    const { slate } = await make();
    group(slate, "n0").focus();
    press(group(slate, "n0"), "Enter");
    for (let n = 0; n < 2; n += 1) {
      press(document.activeElement!, "d", { ctrlKey: true });
      await heard();
    }
    expect(document.activeElement).toBe(slate.getSelectedNodes()[0].svgGroup.node);
    expect(slate.nodes.allNodes.length).toBe(NAMES.length + 2);
  });

  it("a note the page itself chooses: Enter is for that one, and the focus is not moved", async () => {
    const { slate } = await make();
    group(slate, "n0").focus();
    slate.selectNodes([slate.nodes.one("n2")], false);
    await heard();
    expect(focus(slate)).toBe("n0");
    press(group(slate, "n0"), "Enter");
    expect(writing(slate)).toEqual(["Approve it"]);
  });

  it("chosen again after nothing was: that is a choice too", async () => {
    const { slate } = await make();
    slate.selectNodes([slate.nodes.one("n2")], false);
    group(slate, "n0").focus();
    slate.clearSelection();
    await heard();
    slate.selectNodes([slate.nodes.one("n2")], false);
    press(group(slate, "n0"), "Enter");
    expect(writing(slate)).toEqual(["Approve it"]);
  });

  it("let go for another note and chosen again: a choice too, with no moment where nothing was chosen", async () => {
    const { slate } = await make();
    slate.selectNodes([slate.nodes.one("n2")], false);
    group(slate, "n0").focus();
    for (const id of ["n1", "n2"]) {
      slate.selectNodes([slate.nodes.one(id)], false);
      await heard();
    }
    press(group(slate, "n0"), "Enter");
    expect(writing(slate)).toEqual(["Approve it"]);
  });

  it("the window left and come back to doesn't make the focus newer", async () => {
    const { slate } = await make();
    const on = group(slate, "n0");
    on.focus();
    slate.selectNodes([slate.nodes.one("n2")], false);
    on.dispatchEvent(new FocusEvent("focusout", { bubbles: true })); // (the browser says so with the note still the active element)
    on.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    press(on, "Enter");
    expect(writing(slate)).toEqual(["Approve it"]);
  });

  it("nor does a slate drawn again under it; and a focus that did come last still wins after that", async () => {
    const { slate } = await make();
    slate.removeNode("n4");
    slate.undoRedo.forceSnapshot();
    const choose = (id: string) => slate.selectNodes([slate.nodes.one(id)], false);
    group(slate, "n0").focus();
    choose("n2");
    await undo(slate);
    expect(focus(slate)).toBe("n0");
    if (!chosen(slate).length) choose("n2");
    press(group(slate, "n0"), "Enter");
    expect(writing(slate)).toEqual(["Approve it"]);
  });
});

/** Where the focus is: "page", "canvas", a note's id, or "writing in" one. */
const focus = (slate: any) => {
  const at = document.activeElement as Element;
  if (at === document.body) return "page";
  if (at === slate.canvas.node) return "canvas";
  const writer = slate.nodes.allNodes.find((n: any) => n.editor?.isInlineEditing?.());
  if (writer && at.matches(".sb-inline-editor")) return `writing in ${writer.id}`;
  return at.closest("[data-node-id]")?.getAttribute("data-node-id") ?? at.tagName;
};

describe("the focus is never lost", () => {
  it("Delete leaves it on the canvas; Undo brings it back to the note, Redo to the canvas again", async () => {
    const { slate } = await make();
    const node = slate.nodes.one("n4");
    slate.selectNodes([node], false);
    group(slate, "n4").focus();
    press(group(slate, "n4"), "Delete");
    expect([texts(slate).includes("Archive"), focus(slate)]).toEqual([false, "canvas"]);
    slate.undoRedo.forceSnapshot();
    await undo(slate);
    expect([texts(slate).includes("Archive"), focus(slate)]).toEqual([true, "n4"]);
    await undo(slate, "redo");
    expect([texts(slate).includes("Archive"), focus(slate)]).toEqual([false, "canvas"]);
  });

  it("Undo of another note's change leaves it on the note it was on", async () => {
    const { slate } = await make();
    slate.removeNode("n4");
    slate.undoRedo.forceSnapshot();
    group(slate, "n1").focus();
    await undo(slate);
    expect(focus(slate)).toBe("n1");
  });

  it("a colleague deletes the note it is on: the canvas; their Undo brings it back", async () => {
    const { mine, theirs, settled } = await together();
    group(theirs.slate, "n4").focus();
    mine.slate.removeNode("n4");
    mine.slate.undoRedo.forceSnapshot();
    await settled();
    expect(focus(theirs.slate)).toBe("canvas");
    await undo(mine.slate);
    await settled();
    expect(focus(theirs.slate)).toBe("n4");
  });

  it("somebody writing in one note stays there while a colleague deletes another, and undoes that", async () => {
    const { mine, theirs, settled } = await together();
    theirs.slate.nodes.one("n1").editor.startInline();
    const words = () => document.querySelector(".sb-inline-editor") as HTMLElement;
    words().textContent = "Check the reply tw";
    expect(focus(theirs.slate)).toBe("writing in n1");
    mine.slate.removeNode("n4");
    mine.slate.undoRedo.forceSnapshot();
    await settled();
    expect(focus(theirs.slate)).toBe("writing in n1");
    await undo(mine.slate);
    await settled();
    expect([focus(theirs.slate), words().textContent]).toEqual(["writing in n1", "Check the reply tw"]);
  });

  it("a field beside the canvas keeps it, whatever is deleted or undone", async () => {
    const { slate } = await make();
    const field = document.body.appendChild(document.createElement("input"));
    group(slate, "n4").focus();
    field.focus();
    slate.removeNode("n4");
    slate.undoRedo.forceSnapshot();
    expect(document.activeElement).toBe(field);
    await undo(slate);
    expect(document.activeElement).toBe(field);
  });

  it("with the focus on the page, as after a click, nothing takes it", async () => {
    const { slate } = await make();
    slate.removeNode("n4");
    slate.undoRedo.forceSnapshot();
    await undo(slate);
    expect(focus(slate)).toBe("page");
  });

  it("let go of while its note is still there, it isn't taken back", async () => {
    const { slate } = await make();
    group(slate, "n1").focus();
    const after = slate.holdFocus();
    group(slate, "n1").blur();
    after();
    expect(focus(slate)).toBe("page");
  });

  it("a field beside the canvas that goes too leaves it to the page, not to the selected note", async () => {
    const { slate } = await make();
    slate.selectNodes([slate.nodes.one("n1")], false);
    const field = document.body.appendChild(document.createElement("input"));
    field.focus();
    const after = slate.holdFocus();
    field.remove();
    after();
    expect(focus(slate)).toBe("page");
  });

  it("a tool on the canvas that goes while several notes are selected: the canvas, not one of them", async () => {
    const { slate } = await make();
    slate.selectNodes([slate.nodes.one("n1"), slate.nodes.one("n2")], false);
    const tool = slate.element.appendChild(document.createElement("button"));
    tool.focus();
    const after = slate.holdFocus();
    tool.remove();
    after();
    expect(focus(slate)).toBe("canvas");
  });

  it("the place of a note that went is used once", async () => {
    const { slate } = await make();
    group(slate, "n1").focus();
    slate.removeNode("n1");
    expect(focus(slate)).toBe("canvas");
    press(slate.canvas.node, "Tab");
    expect(focus(slate)).toBe("n2");
    slate.canvas.node.focus();
    press(slate.canvas.node, "Tab");
    expect(focus(slate)).toBe("canvas"); // (the browser's own Tab from here, which jsdom has not)
  });

  it("Shift+Tab goes back from there, to the note before the one that went", async () => {
    const { slate } = await make();
    group(slate, "n2").focus();
    slate.removeNode("n2");
    expect(focus(slate)).toBe("canvas");
    press(slate.canvas.node, "Tab", { shiftKey: true });
    expect(focus(slate)).toBe("n1");
  });

  it("a note deleted long ago doesn't call it back", async () => {
    const { slate } = await make();
    group(slate, "n4").focus();
    slate.removeNode("n4");
    slate.undoRedo.forceSnapshot();
    group(slate, "n0").focus();
    slate.removeNode("n3");
    slate.undoRedo.forceSnapshot();
    slate.canvas.node.focus();
    await undo(slate);
    await undo(slate);
    expect([texts(slate).length, focus(slate)]).toEqual([5, "canvas"]);
  });
});

describe("the arrows, with no note selected", () => {
  it("go from note to note and stop at the ends; with none focused, on to the first, or back to the last", async () => {
    const { slate } = await make();
    const order = slate.getAllNodes().map((n: any) => n.id), last = order.length - 1;
    for (const [from, key, to] of [[-1, "ArrowRight", 0], [-1, "ArrowDown", 0], [-1, "ArrowLeft", last], [-1, "ArrowUp", last], [0, "ArrowLeft", 0], [0, "ArrowRight", 1], [1, "ArrowDown", 2], [2, "ArrowUp", 1], [last, "ArrowRight", last], [last, "ArrowLeft", last - 1]] as const) {
      const at = from < 0 ? slate.canvas.node : group(slate, order[from]);
      at.focus();
      press(at, key);
      expect(focus(slate), `${key} from ${from}`).toBe(order[to]);
    }
  });
});

describe("the keys, told by ?", () => {
  it("are said; when their words can't be fetched, that is said instead", async () => {
    const { slate, said } = await make();
    press(slate.canvas.node, "?");
    await vi.waitFor(() => expect(said.length).toBe(1));
    expect(said[0]).toMatch(/^Keys: Tab to the next note/);
    vi.doMock("../../src/core/keys", () => { throw new Error("no network"); });
    vi.resetModules();
    try {
      press(slate.canvas.node, "?");
      await vi.waitFor(() => expect(said.length).toBe(2));
      expect(said[1]).toBe("The keys can't be read out right now.");
    } finally { vi.doUnmock("../../src/core/keys"); vi.resetModules(); }
  });
});

describe("what a note, its words and its lines say they are", () => {
  it("the field a note's words are typed in is a text field with a name", async () => {
    const { slate } = await make();
    slate.nodes.one("n1").editor.startInline();
    const field = document.querySelector(".sb-inline-editor")!;
    expect(["role", "aria-label", "aria-multiline"].map((name) => field.getAttribute(name))).toEqual(["textbox", "Words of the note", "true"]);
  });
});

describe("a line", () => {
  it("is a drawing for the eye only; its words stay, and its two ends have names while it is selected", async () => {
    const { slate } = await make();
    slate.nodes.one("n0").relationships.addAssociation(slate.nodes.one("n1"), { label: "yes" });
    await heard();
    const drawn = [...slate.canvas.node.querySelectorAll("[connectortype]")] as Element[];
    expect(drawn.length).toBeGreaterThan(1);
    expect(drawn.filter((el) => el.getAttribute("aria-hidden") !== "true")).toEqual([]);
    const words = [...slate.canvas.node.querySelectorAll("text")].find((el: any) => el.textContent === "yes") as Element;
    expect(words.closest("[aria-hidden]")).toBe(null);
    const ends = [...slate.canvas.node.querySelectorAll(".connector-handle")] as Element[];
    const heardEnds = () => ends.filter((el) => !el.closest("[aria-hidden]")).map((el) => el.getAttribute("aria-label"));
    const tabs = () => ends.filter((el) => el.getAttribute("tabindex") === "0").length;
    expect([ends.length, heardEnds(), tabs()]).toEqual([2, [], 0]);
    slate.selectLine("n0", slate.nodes.one("n0").relationships.getAssociations()[0].id);
    expect([heardEnds(), tabs()]).toEqual([["Start of the line: follows “Request arrives”", "End of the line: follows “Check reply”"], 2]);
    slate.clearSelection();
    slate.clearLineCog();
    expect([heardEnds(), tabs()]).toEqual([[], 0]);
  });
});

describe("a line from note to note, by keyboard", () => {
  const press = (key: string, more: object = {}) => {
    const e = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...more });
    (document.activeElement ?? document.body).dispatchEvent(e);
    return e;
  };
  const group = (slate: any, id: string) => slate.nodes.one(id).svgGroup.node;
  const lines = (slate: any) => slate.getAllNodes().flatMap((n: any) => n.relationships.associations.map((a: any) => `${a.parentId}>${a.childId}`));
  /** n0 is selected, and a line is being drawn from it. */
  const drawing = async (one: any) => {
    const { slate, said } = one;
    group(slate, "n0").focus();
    press("Enter");
    const result = slate.startLineFrom("n0");
    await heard();
    said.length = 0;
    return result as Promise<any>;
  };

  it("Enter on another note joins them, once, and says so once; a colleague has the line and hears nothing", async () => {
    const { mine, theirs, settled } = await together();
    const result = drawing(mine);
    await heard();
    group(mine.slate, "n1").focus();
    expect(press("Enter").defaultPrevented).toBe(true);
    expect(await result).toMatchObject({ result: "connected", nodeId: "n0" });
    await settled();
    expect(lines(mine.slate)).toEqual(["n0>n1"]);
    expect(mine.said).toEqual(["Line from Request arrives to Check reply"]);
    expect(mine.slate._liveRegion.textContent).toBe("Line from Request arrives to Check reply");
    expect(document.activeElement).toBe(group(mine.slate, "n1"));
    expect(mine.slate.isDrawingLine()).toBe(false);
    expect(lines(theirs.slate)).toEqual(["n0>n1"]);
    expect(theirs.said).toEqual([]);
  });

  it("Space does the same, and Undo takes the line away again", async () => {
    const one = await make();
    const result = drawing(one);
    await heard();
    group(one.slate, "n2").focus();
    press(" ");
    expect((await result).result).toBe("connected");
    await heard();
    expect(lines(one.slate)).toEqual(["n0>n2"]);
    await one.slate.undoRedo.undo();
    await heard();
    expect(lines(one.slate)).toEqual([]);
  });

  it("on a slate its host lets nobody change, no line begins and no key is taken", async () => {
    const one = await make();
    one.slate.isReadOnly = () => true;
    expect((await one.slate.startLineFrom("n0")).result).toBe("cancelled");
    group(one.slate, "n1").focus();
    press("Enter");
    expect(lines(one.slate)).toEqual([]);
  });

  it("Escape gives it up: no line, no word, and the focus stays where it was", async () => {
    const one = await make();
    const result = drawing(one);
    await heard();
    group(one.slate, "n1").focus();
    press("Escape");
    expect((await result).result).toBe("cancelled");
    await heard();
    expect(lines(one.slate)).toEqual([]);
    expect(one.said).toEqual([]);
    expect(document.activeElement).toBe(group(one.slate, "n1"));
  });

  it("the key that began it, still held down, doesn't end it; pressed anew on the same note it does", async () => {
    const one = await make();
    const result = drawing(one);
    await heard();
    press("Enter", { repeat: true });
    expect(one.slate.isDrawingLine()).toBe(true);
    press("Enter");
    expect((await result).result).toBe("cancelled");
    expect(one.slate.nodes.one("n0").editor?.isInlineEditing?.()).toBeFalsy();
  });

  it("a note that takes no line says so, without its name, and the line goes on to another", async () => {
    const one = await make();
    const asked = one.slate.capabilitiesOf?.bind(one.slate);
    one.slate.capabilitiesOf = (node: any) => (node?.id === "n1" ? { ...asked?.(node), canConnect: false } : asked?.(node));
    const result = drawing(one);
    await heard();
    group(one.slate, "n1").focus();
    press("Enter");
    expect(one.said).toEqual(["This note takes no lines"]);
    expect(one.slate.isDrawingLine()).toBe(true);
    group(one.slate, "n2").focus();
    press("Enter");
    expect((await result).result).toBe("connected");
    expect(lines(one.slate)).toEqual(["n0>n2"]);
  });

  it("Tab is the browser's while the line is drawn: on to the next note, not to the ends of a line the note has", async () => {
    const one = await make();
    const { slate } = one;
    slate.nodes.one("n0").relationships.addAssociation(slate.nodes.one("n1"));
    await heard();
    const ends = (slate.nodes.one("n0").focusFirstConnectionHandle = vi.fn(() => true));
    void drawing(one);
    await heard();
    expect(slate.isDrawingLine()).toBe(true);
    group(slate, "n0").focus();
    expect(press("Tab").defaultPrevented).toBe(false);
    expect(ends).not.toHaveBeenCalled();
  });

  it("a field on the canvas keeps its Enter and its space", async () => {
    const one = await make();
    void drawing(one);
    await heard();
    const field = one.slate.element.appendChild(document.createElement("input"));
    field.focus();
    for (const key of ["Enter", " "]) expect(press(key).defaultPrevented).toBe(false);
    expect(one.slate.isDrawingLine()).toBe(true);
    field.remove();
  });

  it("Enter with the focus on the canvas, or on a button beside it, makes nothing; the button keeps its key", async () => {
    const one = await make();
    const result = drawing(one);
    await heard();
    one.slate.canvas.node.focus();
    press("Enter");
    expect(one.slate.nodes.one("n0").editor?.isInlineEditing?.()).toBeFalsy();
    const button = document.body.appendChild(document.createElement("button"));
    button.focus();
    expect(press("Enter").defaultPrevented).toBe(false);
    expect(one.slate.isDrawingLine()).toBe(true);
    one.slate.cancelLineTool();
    await result;
    expect(lines(one.slate)).toEqual([]);
  });
});

describe("a selected note", () => {
  const pressed = (slate: any) => [...slate.canvas.node.querySelectorAll("[data-node-id][aria-pressed]")].map((el: any) => `${el.getAttribute("data-node-id")} ${el.getAttribute("aria-pressed")}`);

  it("says so, as long as it is selected", async () => {
    const { slate } = await make();
    const soon = () => new Promise((done) => setTimeout(done));
    expect(pressed(slate)).toEqual([]);
    slate.selectNodes([slate.nodes.one("n1")], false);
    await soon();
    expect(pressed(slate)).toEqual(["n1 true"]);
    slate.selectNodes([slate.nodes.one("n2")], true);
    await soon();
    expect(pressed(slate)).toEqual(["n1 true", "n2 true"]);
    slate.deselectNode(slate.nodes.one("n1"));
    await soon();
    expect(pressed(slate)).toEqual(["n2 true"]);
    slate.clearSelection();
    await soon();
    expect(pressed(slate)).toEqual([]);
  });

  it("one selected as it comes says so too, and a picture of the slate doesn't", async () => {
    const { slate } = await make();
    const node = slate.addNode({ id: "new", text: "New", x: 0, y: 400, width: 160, height: 80 });
    slate.selectNodes([node], false);
    await node.ready;
    await new Promise((done) => setTimeout(done, 20));
    expect(pressed(slate)).toEqual(["new true"]);
    const picture = slate.svg({});
    expect([picture.includes("<svg"), picture.includes("aria-pressed"), pressed(slate)]).toEqual([true, false, ["new true"]]);
  });

  it("what a host describes a note with for a reader (aria-description) is in no picture, and stays on the slate", async () => {
    const { slate } = await make();
    const before = slate.svg({});
    group(slate, "n0").setAttribute("aria-description", "leads to Check reply");
    expect(slate.svg({})).toBe(before);
    expect(group(slate, "n0").getAttribute("aria-description")).toBe("leads to Check reply");
  });

  it("one selected long before it is drawn says so once it is", async () => {
    const { slate } = await make();
    const now = slate.getViewportAsync.bind(slate);
    slate.getViewportAsync = async () => { await new Promise((done) => setTimeout(done, 30)); return now(); };
    const node = slate.addNode({ id: "late", text: "Late", x: 0, y: 400, width: 160, height: 80 });
    slate.selectNodes([node], false);
    await new Promise((done) => setTimeout(done, 0));
    expect(Boolean(node.svgGroup)).toBe(false);
    await node.ready;
    await new Promise((done) => setTimeout(done, 20));
    expect(pressed(slate)).toEqual(["late true"]);
  });

  it("a picture's lines say nothing of readers either: the file is as it was", async () => {
    const { slate } = await make();
    const before = slate.svg({});
    slate.nodes.one("n0").relationships.addAssociation(slate.nodes.one("n1"));
    await heard();
    const picture = slate.svg({});
    const paths = (svg: string) => svg.split("<path").length;
    expect(paths(picture)).toBeGreaterThan(paths(before));
    expect(picture).not.toContain("aria-hidden");
  });
});
