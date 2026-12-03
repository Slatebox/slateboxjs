import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { SVG } from "@svgdotjs/svg.js";
import { Camera, viewboxFor } from "../../src/core/Camera";
import { Node } from "../../src/core/Node";
import { cameraIntoBox, drillPlan, linkStackRects, middleOf, screenBoxOf, DRILL_MS, STACK_STEP } from "../../src/core/drillNav";

/**
 * Going into and out of a slate a note opens (owner 2026-12-03: "it would be cool if the slates stacked on each
 * other, and we kept using the zoom effect for drilling in and out between the stacks"): a drill-in note is the
 * top card of a pile, and the camera zooms from the note into the slate it opens and back.
 */

const view = { w: 1000, h: 600 };
const close = (a: { x: number; y: number; width: number; height: number }, b: typeof a) => {
  expect(a.x).toBeCloseTo(b.x, 6);
  expect(a.y).toBeCloseTo(b.y, 6);
  expect(a.width).toBeCloseTo(b.width, 6);
  expect(a.height).toBeCloseTo(b.height, 6);
};

describe("the drill's frames", () => {
  const content = { x: 100, y: 200, width: 800, height: 400 };
  const note = { x: 600, y: 120, width: 160, height: 80 };
  const rest = { cx: 500, cy: 400, scale: 1.1, roll: 0, dy: 0 };

  it("cameraIntoBox shows the contents whole inside the note's box on screen", () => {
    const cam = cameraIntoBox(content, note, view);
    // Same aspect: the contents fill the note's box exactly.
    close(screenBoxOf(content, cam, view), note);
    // Taller contents fit by height, centered in the box.
    const tall = { x: 0, y: 0, width: 100, height: 400 };
    const shown = screenBoxOf(tall, cameraIntoBox(tall, note, view), view);
    expect(shown.height).toBeCloseTo(80);
    expect(shown.x + shown.width / 2).toBeCloseTo(note.x + note.width / 2);
  });

  it("enter: the child starts inside the note's box and lands at its own view", () => {
    const plan = drillPlan({ kind: "enter", box: content, screen: note, rest, view });
    close(screenBoxOf(content, plan.from, view), note);
    expect(plan.to).toEqual(rest);
    expect(plan.arc).toBe("direct");
    expect(plan.duration).toBe(DRILL_MS);
  });

  it("exit: the child shrinks back into the note's box (the middle of the view when it is not known)", () => {
    const plan = drillPlan({ kind: "exit", box: content, screen: note, rest, view });
    expect(plan.from).toEqual(rest);
    close(screenBoxOf(content, plan.to, view), note);
    const blind = drillPlan({ kind: "exit", box: content, screen: null, rest, view });
    const mid = screenBoxOf(content, blind.to, view);
    const m = middleOf(view);
    expect(mid.x + mid.width / 2).toBeCloseTo(m.x + m.width / 2);
    expect(mid.y + mid.height / 2).toBeCloseTo(m.y + m.height / 2);
    expect(mid.width).toBeLessThanOrEqual(m.width + 1e-6);
  });

  it("dive and return: the note covers the view at the far end, the slate's own view at the other", () => {
    const box = { x: 40, y: 60, width: 200, height: 100 };
    const dive = drillPlan({ kind: "dive", box, rest, view });
    expect(dive.from).toEqual(rest);
    const covered = screenBoxOf(box, dive.to, view);
    // Cover: the note reaches past every edge of the view.
    expect(covered.x).toBeLessThanOrEqual(1e-6);
    expect(covered.y).toBeLessThanOrEqual(1e-6);
    expect(covered.x + covered.width).toBeGreaterThanOrEqual(view.w - 1e-6);
    expect(covered.y + covered.height).toBeGreaterThanOrEqual(view.h - 1e-6);
    const back = drillPlan({ kind: "return", box, rest, view });
    expect(back.from).toEqual(dive.to);
    expect(back.to).toEqual(rest);
  });

  it("reduced motion: no zoom, the view is set at once at rest", () => {
    for (const kind of ["dive", "enter", "exit", "return"] as const) {
      const plan = drillPlan({ kind, box: content, screen: note, rest, view, reduced: true });
      expect(plan).toEqual({ from: rest, to: rest, arc: "cut", duration: 0 });
    }
  });
});

// A slate whose canvas records every viewbox write, in a 1000×600 host.
function fakeSlate() {
  const writes: number[][] = [];
  let vb = { x: 0, y: 0, width: view.w, height: view.h };
  const canvas = {
    viewbox(...args: number[]) {
      if (!args.length) return vb;
      writes.push(args);
      vb = { x: args[0], y: args[1], width: args[2], height: args[3] };
      return canvas;
    },
  };
  return { canvas, panZoom: { getViewportSize: () => ({ ...view }) }, writes };
}

describe("Camera.drill", () => {
  let now = 0;
  let queue: FrameRequestCallback[] = [];
  beforeEach(() => {
    now = 0;
    queue = [];
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => { queue.push(cb); return queue.length; });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    vi.spyOn(performance, "now").mockImplementation(() => now);
  });
  afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });
  const run = async () => {
    // let the lazy module load and the flight start
    for (let i = 0; i < 20 && !queue.length; i++) await new Promise((r) => setTimeout(r, 0));
    while (queue.length) { now += 16; queue.shift()!(now); }
  };

  it("shows the first frame at once, then flies to the last", async () => {
    const slate = fakeSlate();
    const camera = new Camera(slate);
    const content = { x: 0, y: 0, width: 500, height: 300 };
    const note = { x: 700, y: 50, width: 100, height: 60 };
    const rest = { cx: 250, cy: 150, scale: 1.8, roll: 0, dy: 0 };
    const landing = camera.drill({ kind: "enter", box: content, screen: note, rest });
    await run();
    const cam = await landing;
    expect(cam).toMatchObject({ cx: 250, cy: 150, scale: 1.8 });
    const first = slate.writes[0];
    const start = viewboxFor(cameraIntoBox(content, note, view), view);
    expect(first[0]).toBeCloseTo(start.x);
    expect(first[2]).toBeCloseTo(start.width);
    expect(slate.writes.length).toBeGreaterThan(3);
    const last = slate.writes[slate.writes.length - 1];
    const end = viewboxFor(rest, view);
    expect(last[0]).toBeCloseTo(end.x);
    expect(last[2]).toBeCloseTo(end.width);
  });

  it("reduced motion: one write, at rest", async () => {
    const slate = fakeSlate();
    const camera = new Camera(slate);
    const rest = { cx: 10, cy: 20, scale: 2, roll: 0, dy: 0 };
    const cam = await camera.drill({ kind: "enter", box: { x: 0, y: 0, width: 50, height: 50 }, screen: { x: 0, y: 0, width: 10, height: 10 }, rest, reduced: true });
    expect(cam).toMatchObject(rest);
    const end = viewboxFor(rest, view);
    for (const w of slate.writes) expect(w).toEqual([end.x, end.y, end.width, end.height]);
    expect(queue.length).toBe(0);
  });

  it("a view panned or fitted since the last flight: the camera starts from the view, not the old flight", () => {
    const slate = fakeSlate();
    const camera = new Camera(slate);
    camera.apply({ cx: 500, cy: 300, scale: 2, roll: 0, dy: 0 });
    expect(camera.current()).toMatchObject({ cx: 500, cy: 300, scale: 2 });
    // someone pans and zooms: the engine writes the viewbox itself
    slate.canvas.viewbox(1000, 1000, 500, 300);
    expect(camera.current()).toMatchObject({ cx: 1250, cy: 1150, scale: 2 });
  });

  it("an aborted drill rejects and moves nothing", async () => {
    const slate = fakeSlate();
    const camera = new Camera(slate);
    const controller = new AbortController();
    controller.abort();
    await expect(camera.drill({ kind: "exit", box: { x: 0, y: 0, width: 50, height: 50 }, rest: { cx: 0, cy: 0, scale: 1, roll: 0, dy: 0 } }, { signal: controller.signal })).rejects.toMatchObject({ name: "AbortError" });
    expect(slate.writes.length).toBe(0);
  });
});

describe("the pile on a drill-in note", () => {
  beforeEach(() => vi.spyOn(console, "log").mockImplementation(() => {}));
  const slateWith = (events: Record<string, unknown>) => ({ options: { events }, collab: { isCollabConnected: () => false, send: vi.fn() } });
  const draw = (events: Record<string, unknown>, link: Record<string, unknown> = { show: true, type: "url", data: "https://app.example/canvas/abc" }) => {
    const svg = SVG().addTo(document.body).size(400, 400);
    const navigate = vi.fn();
    const self: any = Object.create(Node.prototype);
    const group = svg.group();
    group.rect(200, 100).addClass("note-background");
    Object.assign(self, { options: { width: 200, height: 100, backgroundColor: "#fde68a", borderColor: "#92400e", link }, svgGroup: group, slate: slateWith(events), links: { navigate } });
    Node.prototype.updateLinkIndicator.call(self);
    return { self, group, navigate, badge: () => group.node.querySelector(".node-link-badge") as SVGGElement };
  };
  const settle = async () => { for (let i = 0; i < 20; i++) await new Promise((r) => setTimeout(r, 0)); };

  it("lays the cards out behind the note, nearest first, 1-3 deep", () => {
    expect(linkStackRects(200, 100, 2).map((c) => [c.x, c.y, c.width, c.height])).toEqual([[STACK_STEP, STACK_STEP, 200, 100], [2 * STACK_STEP, 2 * STACK_STEP, 200, 100]]);
    expect(linkStackRects(200, 100, 9)).toHaveLength(3);
    expect(linkStackRects(200, 100, 0)).toHaveLength(1);
  });

  it("draws the pile, not the dot, where the host asks, behind the note, and it is still the link", async () => {
    const { badge, group, navigate } = draw({ linkStack: () => ({ depth: 2 }), linkLabel: () => "Open slate: Containers" });
    await settle();
    const b = badge();
    expect(b.getAttribute("data-link-stack")).toBe("2");
    expect(b.querySelectorAll(".node-link-stack-card")).toHaveLength(2);
    expect(b.querySelector("circle")).toBeNull();
    // Behind the note's own drawing: the first thing in its group.
    expect(group.node.firstElementChild).toBe(b);
    // The cards take the note's colors.
    expect(b.querySelector(".node-link-stack-card")!.getAttribute("fill")).toBe("#fde68a");
    expect(b.getAttribute("role")).toBe("link");
    expect(b.getAttribute("tabindex")).toBe("0");
    expect(b.getAttribute("aria-label")).toBe("Open slate: Containers");
    b.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    expect(navigate).toHaveBeenCalledTimes(1);
  });

  it("only on notes the host says drill in: others keep the dot, or an outlined one for a web link", async () => {
    const isSlate = (link: any) => String(link.data).includes("/canvas/");
    const events = { linkStack: (link: any) => (isSlate(link) ? 1 : null), linkBadgeLook: (link: any) => (isSlate(link) ? null : "outline") };
    const web = draw(events, { show: true, type: "url", data: "https://github.com/Slatebox/slatebox" });
    await settle();
    expect(web.badge().getAttribute("data-link-stack")).toBeNull();
    expect(web.badge().getAttribute("data-link-look")).toBe("outline");
    // Quieter, but still a 24 px target.
    expect(Number(web.badge().querySelector(".node-link-badge-hit")!.getAttribute("r"))).toBe(12);
    const plain = draw({});
    await settle();
    expect(plain.badge().getAttribute("data-link-stack")).toBeNull();
    expect(plain.badge().querySelector("circle")!.getAttribute("fill")).toBe("#2d6cdf");
    const pile = draw(events);
    await settle();
    expect(pile.badge().getAttribute("data-link-stack")).toBe("1");
  });

  it("a host hook that throws leaves the dot", async () => {
    const { badge } = draw({ linkStack: () => { throw new Error("x"); } });
    await settle();
    expect(badge().querySelector("circle")).not.toBeNull();
  });

  it("a badge replaced before the pile's code arrives is never drawn into", async () => {
    const { self, group } = draw({ linkStack: () => 3 });
    self.options.link = null;
    Node.prototype.updateLinkIndicator.call(self);
    await settle();
    expect(group.node.querySelector(".node-link-stack-card")).toBeNull();
  });
});
