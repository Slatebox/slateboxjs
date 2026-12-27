import { beforeEach, describe, expect, it, vi } from "vitest";
import type { UndoRedoOutcome } from "../../src/core/UndoRedo";

// The part that undoes a host's step is fetched on its own (src/core/hostSteps.ts): what an undo does where it can't be fetched.
const line = { up: false, asked: 0 };
const note = (id: string) => ({ options: { id, text: id, x: 0, y: 0 } });

describe("a host's step whose part is not here", () => {
  let ur: any, slate: any, outcomes: UndoRedoOutcome[], log: string[];
  const step = (label: string) => ({ label, undo: async () => { log.push("undo " + label); return true; }, redo: async () => { log.push("redo " + label); return true; } });
  const press = async (action: "undo" | "redo" = "undo") => { const did = ur[action](); await ur.whenRestored(); return did; };
  const missing = { action: "undo", done: false, skipped: 0, message: null, reason: "not-loaded" };

  beforeEach(async () => {
    vi.resetModules();
    Object.assign(line, { up: false, asked: 0 });
    vi.doMock("../../src/core/hostSteps", async (original) => {
      line.asked += 1;
      if (!line.up) throw new Error("offline");
      return (await original()) as object;
    });
    const { UndoRedo } = await import("../../src/core/UndoRedo");
    slate = { options: { id: "s", name: "S", shareId: "", events: {} }, nodes: { allNodes: [], clear: vi.fn(), one: vi.fn() }, addNode: vi.fn(), broadcast: vi.fn() };
    outcomes = []; log = [];
    ur = new UndoRedo(slate);
    ur.subscribe((_state: unknown, outcome?: UndoRedoOutcome) => outcome && outcomes.push(outcome));
    ur.snap(true);
  });
  /** The connection is back: the part can be fetched from now on. */
  const back = async () => { line.up = true; vi.doUnmock("../../src/core/hostSteps"); expect(await ur.hostSteps()).toBeTruthy(); };

  it("undo says so and keeps the step; pressed again once the line is back, the step is undone", async () => {
    ur.recordHostStep(step("Move"));
    expect(await press()).toBe(true);
    expect(outcomes).toEqual([missing]);
    expect(ur.state()).toEqual({ canUndo: true, canRedo: false, undoLabel: "Move", redoLabel: null });
    expect(log).toEqual([]);
    await back();
    await press();
    expect(log).toEqual(["undo Move"]);
    expect(outcomes.at(-1)).toMatchObject({ done: true });
    expect(ur.state()).toMatchObject({ canUndo: false, canRedo: true, redoLabel: "Move" });
  });

  it("holds up no other undo: each press says so once, then the note before the moves is undone, and the moves keep their order", async () => {
    slate.nodes.allNodes = [note("a")];
    ur.snap(true);
    ur.recordHostStep(step("One"));
    ur.recordHostStep(step("Two"));
    await press(); await press();
    expect(outcomes).toEqual([missing, missing]);
    // (each keeps its own number, by which the room is told what an undo takes back)
    expect(ur.lists("undo")[2].map((one: any, i: number) => [one?.label ?? null, ur.lists("undo")[3][i]])).toEqual([[null, 0], ["One", 2], ["Two", 3], [null, 1]]);
    expect(slate.broadcast).not.toHaveBeenCalled();
    await press();
    expect(JSON.parse(slate.broadcast.mock.calls.at(-1)[1].snapshot).nodes).toEqual([]);
    slate.nodes.allNodes = [];
    expect(ur.state().undoLabel).toBe("Two");
    await back();
    await press(); await press();
    expect(log).toEqual(["undo Two", "undo One"]);
    expect(ur.canUndo()).toBe(false);
  });

  it("a page that has it before the line goes needs nothing more, and one that is asked again fetches it again", async () => {
    expect(await ur.hostSteps()).toBeNull();
    await back();
    line.up = false;
    ur.recordHostStep(step("Move"));
    await press(); await press("redo");
    expect(log).toEqual(["undo Move", "redo Move"]);
  });

  it("a redo is kept the same way, and the drawing's own redo is not held up", async () => {
    ur.recordHostStep(step("Move"));
    slate.nodes.allNodes = [note("a")];
    ur.snap(true);
    await press();
    slate.nodes.allNodes = [];
    await back();
    await press();
    expect(ur.state()).toMatchObject({ canUndo: false, redoLabel: "Move" });
    // the same history on a page that never had the part
    vi.resetModules();
    vi.doMock("../../src/core/hostSteps", async () => { throw new Error("offline"); });
    const { UndoRedo } = await import("../../src/core/UndoRedo");
    ur = Object.assign(new UndoRedo(slate) as any, { ...ur, restoreQueue: Promise.resolve() });
    outcomes.length = 0;
    await press("redo");
    expect(outcomes).toEqual([{ ...missing, action: "redo" }]);
    expect(ur.state()).toEqual({ canUndo: false, canRedo: true, undoLabel: null, redoLabel: null });
    await press("redo");
    expect(JSON.parse(slate.broadcast.mock.calls.at(-1)[1].snapshot).nodes.map((n: any) => n.options.id)).toEqual(["a"]);
    expect(ur.state()).toMatchObject({ canUndo: true, canRedo: true, redoLabel: "Move" });
    expect(log).toEqual(["undo Move"]);
  });

  it("pressed twice at once: said once, and the note before the move is undone", async () => {
    slate.nodes.allNodes = [note("a")];
    ur.snap(true);
    ur.recordHostStep(step("Move"));
    ur.undo(); ur.undo();
    await ur.whenRestored();
    expect(outcomes.map(({ done, reason }) => [done, reason])).toEqual([[false, "not-loaded"], [true, undefined]]);
    expect(JSON.parse(slate.broadcast.mock.calls.at(-1)[1].snapshot).nodes).toEqual([]);
    expect(ur.state()).toMatchObject({ canUndo: true, canRedo: true, undoLabel: "Move" });
    expect(log).toEqual([]);
  });
});
