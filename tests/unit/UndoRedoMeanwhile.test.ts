import { beforeEach, describe, expect, it, vi } from "vitest";

// What this person does while a host is still being asked to take a step back, or while the part that asks it is still being
// fetched: no step is lost from either side, none is brought back twice, and each keeps its number.
const line = { up: true, hold: null as Promise<void> | null };
const note = (id: string) => ({ options: { id, text: id, x: 0, y: 0 } });
let ur: any, slate: any, answer: (label: string) => any;
const step = (label: string) => ({ label, undo: async () => answer(label), redo: async () => answer(label) });
const draw = (...ids: string[]) => { slate.nodes.allNodes = ids.map(note); ur.snap(true); };
const labels = (side: "undo" | "redo") => ur.lists(side)[2].map((one: any) => one?.label ?? "-");
const numbers = (side: "undo" | "redo") => ur.lists(side)[3];
const soon = () => new Promise((done) => setTimeout(done, 20));
const waiting = () => { let go!: (value?: any) => void; return [new Promise<any>((done) => { go = done; }), go] as const; };

beforeEach(async () => {
  vi.resetModules();
  Object.assign(line, { up: true, hold: null });
  vi.doMock("../../src/core/hostSteps", async (original) => {
    await line.hold;
    if (!line.up) throw new Error("offline");
    return (await original()) as object;
  });
  const { UndoRedo } = await import("../../src/core/UndoRedo");
  slate = { options: { id: "s", name: "S", shareId: "", events: {} }, nodes: { allNodes: [], clear: vi.fn(), one: vi.fn() }, addNode: vi.fn(), broadcast: vi.fn() };
  answer = () => true;
  ur = new UndoRedo(slate);
  ur.snap(true);
});

describe("the part that asks the host can't be fetched", () => {
  beforeEach(() => { line.up = false; });

  it("a move older than the drawing's step stays older than the moves that waited", async () => {
    ur.recordHostStep(step("H0"));
    draw("a");
    ur.recordHostStep(step("H1"));
    ur.recordHostStep(step("H2"));
    for (let i = 0; i < 2; i++) { ur.undo(); await ur.whenRestored(); }
    expect(labels("undo")).toEqual(["-", "H0", "H1", "H2", "-"]);
    expect(numbers("undo")).toEqual([0, 1, 3, 4, 2]);
  });

  it("another move meanwhile, and two more undos: nothing is lost from either side", async () => {
    draw("a");
    ur.recordHostStep(step("A"));
    const [held, go] = waiting();
    line.hold = held;
    ur.undo();
    await soon();
    ur.recordHostStep(step("B"));
    ur.undo();
    ur.undo();
    go();
    await ur.whenRestored();
    expect(labels("undo").sort()).toEqual(["-", "A", "B"]);
    expect([labels("redo"), numbers("redo")]).toEqual([["-"], [1]]); // (the note comes back with a redo)
    expect(numbers("undo").sort()).toEqual([0, 2, 3]);
  });

  it("another move meanwhile: the undone one stays, beneath it", async () => {
    ur.recordHostStep(step("A"));
    const [held, go] = waiting();
    line.hold = held;
    ur.undo();
    await soon();
    ur.recordHostStep(step("B"));
    go();
    await ur.whenRestored();
    expect([labels("undo"), numbers("undo"), labels("redo")]).toEqual([["-", "A", "B"], [0, 1, 2], []]);
  });

  it("the history was cleared meanwhile: a step of the old one doesn't come into the new one", async () => {
    ur.recordHostStep(step("A"));
    const [held, go] = waiting();
    line.hold = held;
    ur.undo();
    await soon();
    ur.clear();
    ur.forceSnapshot();
    ur.undoStack.length || ur.takeSnapshot(); // (a slate that opens takes its first record)
    go();
    await ur.whenRestored();
    expect([labels("undo"), labels("redo")]).toEqual([["-"], []]);
  });
});

describe("the host refuses for now (keep)", () => {
  it.each(["undo", "redo"] as const)("another move while it was asked for an %s: the refused one is still there", async (action) => {
    await ur.hostSteps();
    ur.recordHostStep(step("A"));
    if (action === "redo") { ur.undo(); await ur.whenRestored(); }
    const [asked, go] = waiting();
    answer = () => asked;
    ur[action]();
    await soon();
    ur.recordHostStep(step("B"));
    go({ ok: false, keep: true, message: "A stays." });
    await ur.whenRestored();
    expect([labels("undo"), labels("redo")]).toEqual(action === "undo" ? [["-", "A", "B"], []] : [["-", "B"], ["A"]]);
    expect([...numbers("undo"), ...numbers("redo")].sort()).toEqual([0, 1, 2]);
  });
});

// (draw-runner's case, and the same one offline)
describe("the opposite is pressed before the answer is there", () => {
  it.each([["undo", "refused"], ["undo", "offline"], ["redo", "refused"], ["redo", "offline"]] as const)(
    "%s, %s: the step stands once, where it was, and the opposite asks nothing", async (action, why) => {
      const opposite = action === "undo" ? "redo" : "undo";
      ur.recordHostStep(step("A"));
      if (action === "redo") { ur.undo(); await ur.whenRestored(); }
      const was = [labels("undo"), numbers("undo"), labels("redo"), numbers("redo")];
      const [held, go] = waiting();
      let asked = 0;
      answer = () => { asked += 1; return held; };
      if (why === "offline") { vi.spyOn(ur, "hostSteps").mockImplementation(() => held.then(() => null)); }
      ur[action]();
      await soon();
      ur[opposite]();
      go({ ok: false, keep: true, message: "A stays." });
      await ur.whenRestored();
      expect([labels("undo"), numbers("undo"), labels("redo"), numbers("redo")]).toEqual(was);
      expect(asked).toBe(why === "offline" ? 0 : 1);
      // and the same press later asks again, and does it
      vi.restoreAllMocks();
      answer = () => { asked += 1; return true; };
      ur[action]();
      await ur.whenRestored();
      expect(asked).toBe(why === "offline" ? 1 : 2);
      expect(labels(opposite)).toEqual(action === "undo" ? ["A"] : ["-", "A"]);
      ur[opposite]();
      await ur.whenRestored();
      expect([labels("undo"), numbers("undo"), labels("redo"), numbers("redo")]).toEqual(was);
    });
});
