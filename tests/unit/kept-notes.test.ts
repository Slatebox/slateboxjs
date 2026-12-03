import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Slate } from "../../src/core/Slate";
import { Keyboard } from "../../src/core/Keyboard";
import { removeLayoutOverlaps } from "../../src/core/Layout";

/**
 * What a person may not move or delete (owner 2026-12-03: notes a recipe keeps up to date were
 * dragged out of place). A locked note, and a note its host keeps (events.nodeCapabilities canMove
 * or canDelete false), stay put under the Delete key, a nudge and tidy. The host's canDelete answer
 * stops people only: capabilitiesOf still leaves removal alone, so the host's own code can remove it.
 */

const slateWith = (nodeCapabilities?: (node: any) => any, extra: Record<string, unknown> = {}) => {
  const slate: any = Object.create(Slate.prototype);
  Object.assign(slate, { _dragPolicies: [], _policyAuthority: 0, options: { events: { nodeCapabilities } }, ...extra });
  return slate;
};
const note = (id: string, options: Record<string, unknown> = {}) => ({ id, options: { id, x: 0, y: 0, width: 100, height: 60, ...options }, position: vi.fn() });

describe("Slate.mayDelete and Slate.mayMove", () => {
  it("a free note may be moved and deleted", () => {
    const slate = slateWith(() => null);
    expect(slate.mayDelete(note("a"))).toBe(true);
    expect(slate.mayMove(note("a"))).toBe(true);
  });

  it("a locked note may be neither", () => {
    const slate = slateWith(() => null);
    expect(slate.mayDelete(note("a", { isLocked: true }))).toBe(false);
    expect(slate.mayMove(note("a", { isLocked: true }))).toBe(false);
  });

  it("a note its host keeps may be neither, yet the host may still remove it", () => {
    const slate = slateWith((n: any) => (n.id === "kept" ? { canMove: false, canDelete: false } : null));
    expect(slate.mayDelete(note("kept"))).toBe(false);
    expect(slate.mayMove(note("kept"))).toBe(false);
    expect(slate.capabilitiesOf(note("kept")).canDelete).toBe(true);
    expect(slate.mayDelete(note("other"))).toBe(true);
    // The host's own changes are free.
    expect(slateWith(() => ({ canDelete: false }), { _policyAuthority: 1 }).mayDelete(note("kept"))).toBe(true);
    // A hook that throws keeps nothing.
    expect(slateWith(() => { throw new Error("x"); }).mayDelete(note("kept"))).toBe(true);
  });
});

describe("Keyboard: Delete and nudge leave kept notes alone", () => {
  let host: HTMLElement;
  let keyboard: Keyboard;
  let slate: any;
  const free = note("free");
  const locked = note("locked", { isLocked: true, x: 300 });
  const kept = note("kept", { x: 500 });

  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    host = document.createElement("div");
    document.body.appendChild(host);
    slate = slateWith((n: any) => (n.id === "kept" ? { canMove: false, canDelete: false } : null), {
      element: host,
      getSelectedNodes: vi.fn().mockReturnValue([free, locked, kept]),
      clearSelection: vi.fn(),
      removeNode: vi.fn(),
      isReadOnly: () => false,
      isCommentOnly: () => false,
      governanceOf: () => null,
      nodes: { allNodes: [free, locked, kept] },
    });
    keyboard = new Keyboard(slate);
    keyboard.bindGlobal();
  });
  afterEach(() => {
    keyboard.unbindGlobal();
    host.remove();
  });

  it("the Delete key removes only the free note", () => {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Delete", bubbles: true }));
    expect(slate.removeNode).toHaveBeenCalledTimes(1);
    expect(slate.removeNode).toHaveBeenCalledWith("free");
  });

  it("an arrow key nudges only the free note", () => {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(free.position).toHaveBeenCalled();
    expect(locked.position).not.toHaveBeenCalled();
    expect(kept.position).not.toHaveBeenCalled();
  });
});

describe("tidy leaves a note its host holds still where it is", () => {
  it("moves the free overlapping note, never the held one", () => {
    const a = note("a", { x: 0, y: 0 });
    const held = note("held", { x: 10, y: 10 });
    const moved: string[] = [];
    for (const n of [a, held]) (n as any).position = vi.fn(() => moved.push(n.id));
    const slate: any = slateWith((n: any) => (n.id === "held" ? { canMove: false } : null), {
      nodes: { allNodes: [a, held] },
      broadcast: vi.fn(),
    });
    try {
      removeLayoutOverlaps(slate, 20);
    } catch (e) {
      /* the stand-in slate lacks the drawing; only who moved matters */
    }
    expect(moved).toEqual(["a"]);
  });
});

describe("align and distribute leave a note its host holds still, and a locked one, where they are", () => {
  const arrange = () => {
    const a = note("a", { x: 0, y: 0 });
    const b = note("b", { x: 200, y: 40 });
    const c = note("c", { x: 500, y: 90 });
    const kept = note("kept", { x: 300, y: 300 });
    const locked = note("locked", { x: 900, y: 500, isLocked: true });
    const all = [a, b, c, kept, locked];
    const slate: any = slateWith((n: any) => (n.id === "kept" ? { canMove: false, canDelete: false } : null), {
      nodes: { allNodes: all },
      getSelectedNodes: () => all,
      broadcast: vi.fn(),
      updateSelectionResizeRotate: vi.fn(),
    });
    return { slate, all, kept, locked };
  };

  it("align moves only the free notes", () => {
    const { slate, all, kept, locked } = arrange();
    slate.alignNodes("left");
    const moved = all.filter((n: any) => n.position.mock.calls.length > 0).map((n: any) => n.id);
    expect(moved).toEqual(["a", "b", "c"]);
    expect(kept.position).not.toHaveBeenCalled();
    expect(locked.position).not.toHaveBeenCalled();
  });

  it("distribute moves only the free notes", () => {
    const { slate, kept, locked } = arrange();
    slate.distributeNodes("horizontal");
    expect(kept.position).not.toHaveBeenCalled();
    expect(locked.position).not.toHaveBeenCalled();
    const sent = slate.broadcast.mock.calls.find((c: any[]) => c[0] === "onNodesMove");
    expect(sent[1].nodeOptions.map((o: any) => o.id)).toEqual(["a", "b", "c"]);
  });
});
