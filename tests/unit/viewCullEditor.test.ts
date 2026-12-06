// The view cull in an editor (core/viewCull.ts `editor: true`, `keyboard: 'hold'`): the selection and the focused note
// are held, the index follows a pointer gesture every frame and a poll besides, a Tab keeps the cull on and lays out
// the note it goes to, and measures through unculled/unculledAll see a set-aside note laid out.
import { describe, it, expect, vi, afterEach } from "vitest";
import { ViewCull, CULLED, CULL_RULE_ID } from "../../src/core/viewCull";
import { culling, unculled, unculledAll, viewCullHandle } from "../../src/core/viewCullHandle";

const SVGNS = "http://www.w3.org/2000/svg";

function editorSlate(n = 400) {
  const host = document.createElement("div");
  document.body.appendChild(host);
  const svg = document.createElementNS(SVGNS, "svg");
  host.appendChild(svg);
  const allNodes: any[] = [];
  for (let i = 0; i < n; i++) {
    const g = document.createElementNS(SVGNS, "g");
    g.setAttribute("data-node-id", `n${i}`);
    g.setAttribute("tabindex", "0");
    const shape = document.createElementNS(SVGNS, "rect");
    g.appendChild(shape);
    svg.appendChild(g);
    allNodes.push({ id: `n${i}`, options: { id: `n${i}`, x: i * 200, y: 0, width: 100, height: 100 }, svgGroup: { node: g } });
  }
  let selected: any[] = [];
  const canvas = {
    node: svg,
    viewbox(...args: number[]) {
      if (!args.length) {
        const v = (svg.getAttribute("viewBox") || "0 0 1000 600").split(" ").map(Number);
        return { x: v[0], y: v[1], width: v[2], height: v[3] };
      }
      svg.setAttribute("viewBox", args.join(" "));
      return canvas;
    },
  };
  canvas.viewbox(0, 0, 1000, 600);
  return {
    canvas, svg, element: host, nodes: { allNodes },
    getSelectedNodes: () => selected,
    select: (...ids: number[]) => { selected = ids.map((i) => allNodes[i]); },
    note: (i: number) => allNodes[i],
  };
}
const isCulled = (s: any, i: number) => s.note(i).svgGroup.node.hasAttribute(CULLED);

afterEach(() => {
  document.body.innerHTML = "";
  document.getElementById(CULL_RULE_ID)?.remove();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  culling.active = 0;
});

describe("unculled / unculledAll", () => {
  it("lay out the set-aside note an element is drawn in for the measure only, and touch nothing while no cull runs", () => {
    const s = editorSlate(200);
    const g = s.note(150).svgGroup.node as Element;
    const shape = g.firstElementChild!;
    g.setAttribute(CULLED, "");
    // No cull running: the fast path (nothing on the page can carry the attribute from a cull).
    expect(unculled(shape, () => g.hasAttribute(CULLED))).toBe(true);
    culling.active = 1;
    expect(unculled(shape, () => g.hasAttribute(CULLED))).toBe(false); // a descendant lays its note out
    expect(g.hasAttribute(CULLED)).toBe(true); // and it goes back
    const other = s.note(151).svgGroup.node as Element;
    other.setAttribute(CULLED, "");
    expect(unculledAll([shape, other, null, g], () => [g.hasAttribute(CULLED), other.hasAttribute(CULLED)])).toEqual([false, false]);
    expect([g.hasAttribute(CULLED), other.hasAttribute(CULLED)]).toEqual([true, true]);
    // A throw still puts the note back.
    expect(() => unculled(shape, () => { throw new Error("x"); })).toThrow();
    expect(g.hasAttribute(CULLED)).toBe(true);
  });

  it("a running cull is counted in and out", () => {
    const s = editorSlate(200);
    const cull = new ViewCull(s);
    cull.enable({ editor: true });
    expect(culling.active).toBe(1);
    cull.disable();
    expect(culling.active).toBe(0);
    cull.disable();
    expect(culling.active).toBe(0);
  });
});

describe("ViewCull in an editor", () => {
  it("holds the selection laid out wherever the view goes (a drag, rotation or resize of notes off screen)", () => {
    const s = editorSlate();
    const cull = new ViewCull(s);
    cull.enable({ editor: true });
    expect(isCulled(s, 300)).toBe(true);
    s.select(0, 300);
    cull.update();
    expect(isCulled(s, 300)).toBe(false);
    expect(cull.held().sort()).toEqual(["n0", "n300"]);
    s.select();
    cull.update();
    expect(isCulled(s, 300)).toBe(true);
    cull.disable();
  });

  it("refreshes the index every frame while a pointer is down, and once more after the release", () => {
    let next = 0;
    const frames = new Map<number, FrameRequestCallback>();
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => { frames.set(++next, cb); return next; });
    vi.stubGlobal("cancelAnimationFrame", (id: number) => { frames.delete(id); });
    const run = () => { const q = [...frames.values()]; frames.clear(); for (const f of q) f(0); };
    const s = editorSlate();
    const cull = new ViewCull(s);
    cull.enable({ editor: true, poll: 100000 });
    expect(isCulled(s, 300)).toBe(true);
    s.element.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    // A note dragged (by a collaborator, or a group drag) into the view mid-gesture, no viewBox write.
    s.note(300).options.x = 400;
    run();
    expect(isCulled(s, 300)).toBe(false);
    s.note(5).options.x = 90000; // dragged far away: set aside on a frame
    run();
    expect(isCulled(s, 5)).toBe(true);
    window.dispatchEvent(new Event("pointerup"));
    s.note(301).options.x = 600;
    run();
    expect(isCulled(s, 301)).toBe(false);
    // Released: no more frames.
    s.note(302).options.x = 800;
    run();
    expect(isCulled(s, 302)).toBe(true);
    cull.disable();
  });

  it("polls for notes moved some way it did not see (an undo, an agent, a collaborator), and stops when disabled", () => {
    vi.useFakeTimers();
    const s = editorSlate();
    const cull = new ViewCull(s);
    cull.enable({ editor: true, poll: 250 });
    s.note(300).options.x = 300;
    expect(isCulled(s, 300)).toBe(true);
    vi.advanceTimersByTime(260);
    expect(isCulled(s, 300)).toBe(false);
    cull.disable();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("keyboard 'hold': a Tab keeps the cull on, lays out the note it goes to, and the focused note is held", () => {
    const s = editorSlate();
    const cull = new ViewCull(s);
    cull.enable({ editor: true, keyboard: "hold", poll: 100000 });
    // Focus the last note on screen; the next in tab order is set aside.
    const shownIds = s.nodes.allNodes.filter((n: any) => !n.svgGroup.node.hasAttribute(CULLED)).map((n: any) => n.options.id);
    const last = Number(shownIds.at(-1).slice(1));
    expect(isCulled(s, last + 1)).toBe(true);
    (s.note(last).svgGroup.node as any).focus();
    s.note(last).svgGroup.node.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    expect(cull.enabled()).toBe(true);
    expect(isCulled(s, last + 1)).toBe(false);
    // Focus lands there (as the browser's Tab does): it stays laid out through later passes and view changes.
    (s.note(last + 1).svgGroup.node as any).focus();
    s.canvas.viewbox(50000, 0, 1000, 600);
    cull.update();
    expect(isCulled(s, last + 1)).toBe(false);
    expect(cull.held()).toEqual([`n${last + 1}`]);
    // Shift+Tab from the first note goes back past the start: nothing to lay out, nothing breaks.
    (s.note(0).svgGroup.node as any).focus();
    s.note(0).svgGroup.node.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", shiftKey: true, bubbles: true }));
    expect(cull.enabled()).toBe(true);
    cull.disable();
  });

  it("the default keyboard still turns the cull off for good on a Tab (the view-only surfaces, unchanged)", () => {
    const s = editorSlate();
    const cull = new ViewCull(s);
    cull.enable();
    s.svg.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    expect(cull.enabled()).toBe(false);
    expect(culling.active).toBe(0);
  });

  it("without editor, nothing follows pointers or polls (the view-only surfaces, unchanged)", () => {
    vi.useFakeTimers();
    const s = editorSlate();
    const cull = new ViewCull(s);
    cull.enable();
    expect(vi.getTimerCount()).toBe(0);
    s.select(300);
    cull.update();
    expect(isCulled(s, 300)).toBe(true);
    cull.disable();
  });

  it("the mode is the caller's each time: editing, then view only (a phone's Done), culls as a viewer", () => {
    vi.useFakeTimers();
    const s = editorSlate();
    const cull = new ViewCull(s);
    cull.enable({ editor: true, keyboard: "hold" });
    expect(vi.getTimerCount()).toBe(1);
    cull.enable({ minNotes: 150 });
    expect(cull.enabled()).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
    expect(culling.active).toBe(1);
    s.select(300);
    cull.update();
    expect(isCulled(s, 300)).toBe(true);
    s.svg.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    expect(cull.enabled()).toBe(false);
    // Editing again after a viewer's Tab: the editor's cull runs (it holds instead of turning off).
    cull.enable({ editor: true, keyboard: "hold" });
    expect(cull.enabled()).toBe(true);
    cull.disable();
    expect(culling.active).toBe(0);
  });

  it("a pass asked for during a measure waits until the measure has set its notes aside again", () => {
    const s = editorSlate();
    const cull = new ViewCull(s);
    cull.enable({ editor: true, poll: 100000 });
    const g = s.note(300).svgGroup.node as Element;
    expect(g.hasAttribute(CULLED)).toBe(true);
    // A measure of n300 that moves it into the view and refreshes the cull (a fit that edits the slate).
    unculled(g, () => {
      s.note(300).options.x = 200;
      cull.refresh();
      expect(g.hasAttribute(CULLED)).toBe(false);
    });
    // The pass ran after the measure ended: n300 is in the view now, so it stays laid out.
    expect(g.hasAttribute(CULLED)).toBe(false);
    expect(culling.measuring).toBe(0);
    expect(culling.deferred.size).toBe(0);
    cull.disable();
  });

  it("a note object replaced on the same element (a collaborator's rebuild) is still followed", () => {
    const s = editorSlate();
    const cull = new ViewCull(s);
    cull.enable({ editor: true, poll: 100000 });
    const old = s.note(300);
    const fresh = { ...old, options: { ...old.options, x: 400 } };
    s.nodes.allNodes[300] = fresh;
    cull.update();
    expect(fresh.svgGroup.node.hasAttribute(CULLED)).toBe(false);
    cull.disable();
  });

  it("an element that comes back with the attribute is read as set aside, and laid out when wanted", () => {
    const s = editorSlate();
    const cull = new ViewCull(s);
    cull.enable({ editor: true, poll: 100000 });
    const g = s.note(1).svgGroup.node as Element;
    expect(g.hasAttribute(CULLED)).toBe(false);
    g.setAttribute(CULLED, ""); // stale attribute from a redraw
    cull.refresh();
    expect(g.hasAttribute(CULLED)).toBe(false);
    cull.disable();
  });

  it("the handle passes editor options through and reports what it holds", async () => {
    const s: any = editorSlate();
    const handle = viewCullHandle(s);
    expect(handle.held()).toEqual([]);
    await handle.enable({ editor: true, keyboard: "hold" });
    s.select(250);
    handle.refresh();
    expect(handle.held()).toEqual(["n250"]);
    expect(isCulled(s, 250)).toBe(false);
    handle.destroy();
    expect(culling.active).toBe(0);
  });
});
