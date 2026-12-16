// The built entries' stand-ins for a group selection's rotate knob (groupRotateLazy.ts, slateboxjs/canvas), the
// dev-only coordinate readout (coordinateReadoutLazy.ts, both entries) and the main entry's room half of Collab
// (collabRoomLinkPrefetched.ts): each draws or installs what was asked once its code lands, and nothing for a slate or
// an outline that is gone by then. Which chunks the first loads leave out: canvas-first-load.test.ts and
// main-entry-lazy-parts.test.ts.
import { describe, expect, it, vi } from "vitest";

const knobCalls: any[] = [];
vi.mock("../../src/core/groupRotate", () => ({
  addGroupRotateHandle: (slate: any, g: any, box: any) => knobCalls.push({ slate, g, box }),
}));
const readoutCalls: any[] = [];
vi.mock("../../src/core/coordinateReadout", () => ({
  showCoordinates: (slate: any) => readoutCalls.push(slate),
}));

const settle = () => new Promise((r) => setTimeout(r, 0));

describe("groupRotateLazy (a group selection's rotate knob in slateboxjs/canvas)", () => {
  it("draws the knob on the outline once its code lands, then at once", async () => {
    vi.resetModules();
    knobCalls.length = 0;
    const { groupRotate } = await import("../../src/core/groupRotateLazy");
    const g = { id: "outline-1" };
    const slate: any = { groupResizeRotate: g };
    const box = { x: 0, y: 0, width: 100, height: 50 };
    groupRotate(slate, g, box);
    expect(knobCalls).toHaveLength(0);
    await vi.waitFor(() => expect(knobCalls).toHaveLength(1));
    expect(knobCalls[0]).toEqual({ slate, g, box });
    // Here now: the next outline gets its knob as it is drawn.
    const g2 = { id: "outline-2" };
    slate.groupResizeRotate = g2;
    groupRotate(slate, g2, box);
    expect(knobCalls).toHaveLength(2);
    expect(knobCalls[1].g).toBe(g2);
  });

  it("draws no knob on an outline the selection took away before the code landed", async () => {
    vi.resetModules();
    knobCalls.length = 0;
    const { groupRotate } = await import("../../src/core/groupRotateLazy");
    const g = { id: "outline-1" };
    const slate: any = { groupResizeRotate: g };
    groupRotate(slate, g, { x: 0, y: 0, width: 10, height: 10 });
    slate.groupResizeRotate = null; // the selection changed: Slate.disableGroupResizeRotate removed the outline
    await settle();
    await settle();
    expect(knobCalls).toHaveLength(0);
  });
});

describe("coordinateReadoutLazy (the dev-only readout in the built entries)", () => {
  it("draws the readout once its code lands, unless the slate was destroyed meanwhile", async () => {
    vi.resetModules();
    readoutCalls.length = 0;
    const { showCoordinates } = await import("../../src/core/coordinateReadoutLazy");
    const live: any = { _destroyed: false };
    showCoordinates(live);
    expect(readoutCalls).toHaveLength(0);
    await vi.waitFor(() => expect(readoutCalls).toEqual([live]));
    // A slate destroyed before the readout's code came back gets none.
    const gone: any = { _destroyed: false };
    showCoordinates(gone);
    gone._destroyed = true;
    await settle();
    await settle();
    expect(readoutCalls).toEqual([live]);
  });
});

describe("collabRoomLinkPrefetched (the room's half of Collab in the main entry)", () => {
  it("puts the room's methods on the class once the page is idle, so init() has nothing to wait for", async () => {
    vi.resetModules();
    const { roomNow, roomReady } = await import("../../src/core/collabRoomLinkPrefetched");
    class Target {}
    roomNow(Target);
    const proto = Target.prototype as any;
    expect(proto.joinRoom).toBeUndefined();
    await vi.waitFor(() => expect(typeof proto.joinRoom).toBe("function"), { timeout: 3000 });
    expect(typeof proto.writeToRoom).toBe("function");
    expect(roomReady(Target)).toBeNull();
  });

  it("lets an init() sooner than that fetch the methods itself", async () => {
    vi.resetModules();
    const { roomReady } = await import("../../src/core/collabRoomLinkPrefetched");
    class Target {}
    const ready = roomReady(Target);
    expect(ready).toBeInstanceOf(Promise);
    await ready;
    expect(typeof (Target.prototype as any).joinRoom).toBe("function");
    expect(roomReady(Target)).toBeNull();
  });
});
