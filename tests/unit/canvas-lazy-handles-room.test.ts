// The canvas entry's stand-ins for a selected note's handles (resizeRotateLazy.ts) and for the room's half of Collab
// (collabRoomLinkLazy.ts): what was asked before the code landed is done once it lands, in the order asked, and what
// needs no room (handing a change to the host) works from the start. The first load leaves both out
// (canvas-first-load.test.ts).
import { describe, expect, it, vi } from "vitest";
import * as Y from "yjs";

const made: any[] = [];
vi.mock("../../src/core/ResizeRotate", () => ({
  ResizeRotate: class {
    calls: string[] = [];
    active = false;
    constructor(public node: any, public options: any) {
      made.push(this);
    }
    enable() {
      this.calls.push("enable");
      this.active = true;
    }
    disable() {
      this.calls.push("disable");
      this.active = false;
    }
    isEnabled() {
      return this.active;
    }
    focusKnob() {
      return this.active;
    }
    rotateTo(angle: number) {
      this.calls.push("rotateTo " + angle);
    }
    syncOverlay() {}
    updateOptions(options: any) {
      this.options = { ...this.options, ...options };
    }
    refresh() {}
    destroy() {
      this.calls.push("destroy");
    }
  },
}));

// Collab as slateboxjs/canvas builds it: the room's code comes with the first init().
vi.mock("../../src/core/collabRoomLink", async () => await import("../../src/core/collabRoomLinkLazy"));

import { Collab } from "../../src/core/Collab";

/** The stand-in as a page first loads it: its handles not fetched yet. */
async function fresh() {
  vi.resetModules();
  made.length = 0;
  return await import("../../src/core/resizeRotateLazy");
}

describe("resizeRotateLazy (a selected note's handles in the canvas entry)", () => {
  it("shows the handles of a note selected before they land, once they do", async () => {
    const { ResizeRotate, loadResizeRotate } = await fresh();
    const node = { id: "n1" } as any;
    const handles = new ResizeRotate(node, { rotateEnabled: false });
    handles.updateOptions({ grid: 8 });
    expect(made).toHaveLength(0);
    handles.enable();
    expect(handles.isEnabled()).toBe(true);
    expect(handles.focusKnob()).toBe(false);
    await loadResizeRotate();
    await vi.waitFor(() => expect(made).toHaveLength(1));
    const real = made[0];
    expect(real.node).toBe(node);
    expect(real.options).toEqual({ rotateEnabled: false, grid: 8 });
    await vi.waitFor(() => expect(real.calls).toEqual(["enable"]));
    expect(handles.isEnabled()).toBe(true);
    handles.rotateTo(30);
    handles.disable();
    expect(real.calls).toEqual(["enable", "rotateTo 30", "disable"]);
    expect(handles.isEnabled()).toBe(false);
  });

  it("does not show handles a note was deselected or removed from before they landed", async () => {
    const { ResizeRotate, loadResizeRotate } = await fresh();
    const deselected = new ResizeRotate({ id: "n2" } as any);
    const removed = new ResizeRotate({ id: "n3" } as any);
    deselected.enable();
    deselected.disable();
    removed.enable();
    removed.destroy();
    await loadResizeRotate();
    await new Promise((r) => setTimeout(r, 0));
    expect(made.some((h) => h.calls.includes("enable"))).toBe(false);
    expect(deselected.isEnabled()).toBe(false);
  });
});

class FakeProvider {
  static last: FakeProvider | null = null;
  handlers = new Map<string, ((...args: any[]) => void)[]>();
  awareness = { setLocalStateField: vi.fn(), on: vi.fn(), getStates: () => new Map() };
  synced = false;
  connect = vi.fn();
  disconnect = vi.fn();
  constructor(_url: string, public room: string, public doc: any, public opts: any) {
    FakeProvider.last = this;
  }
  on(name: string, fn: (...args: any[]) => void) {
    this.handlers.set(name, [...(this.handlers.get(name) || []), fn]);
  }
}

describe("collabRoomLinkLazy (the room's half of Collab in the canvas entry)", () => {
  it("hands changes to the host with no room code, and joins the room once init() has fetched it", async () => {
    const proto = Collab.prototype as any;
    expect(proto.joinRoom).toBeUndefined();
    expect(proto.writeToRoom).toBeUndefined();
    const slate: any = { options: { id: "slate-1", events: {} }, canvas: null, emitSlateChange: vi.fn() };
    const collab = new Collab(slate, { Y, WebsocketProvider: FakeProvider } as any);
    collab.send({ type: "onNodeColorChanged", data: { id: "n1", color: "#fff" } } as any);
    expect(slate.emitSlateChange).toHaveBeenCalledWith("onNodeColorChanged", { id: "n1", color: "#fff" });
    await expect(collab.accessChanged()).resolves.toBeUndefined();
    expect(collab.getCollabUsers()).toEqual([]);

    await collab.init({ roomName: "slate-1" });
    expect(typeof proto.joinRoom).toBe("function");
    expect(Object.keys(proto)).not.toContain("joinRoom");
    expect(FakeProvider.last?.room).toBe("slate-1");
    // Joined: a change now goes to the room as well as to the host, once the relay has first answered (heldEdits.ts).
    collab.send({ type: "onNodeColorChanged", data: { id: "n1", color: "#000" } } as any);
    const room = (collab as any).doc.getMap("collabPackages");
    expect(room.size).toBe(0);
    (collab as any).roomSynced(true);
    expect([...room.values()].some((pkg: any) => pkg.data?.color === "#000")).toBe(true);
    expect(slate.emitSlateChange).toHaveBeenCalledTimes(2);
    collab.destroy();
  });
});
