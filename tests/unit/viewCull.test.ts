import { describe, it, expect, vi, afterEach } from "vitest";
import { ViewCull, CULLED } from "../../src/core/viewCull";
import { Camera } from "../../src/core/Camera";

const SVGNS = "http://www.w3.org/2000/svg";

// A slate of `n` notes in a row (100 wide, 200 apart), drawn as groups in a real (jsdom) <svg>, with a viewbox the
// canvas keeps as an attribute (as svg.js does), so the cull's MutationObserver sees every write.
function fakeSlate(n = 200, view = { w: 1000, h: 600 }) {
  const svg = document.createElementNS(SVGNS, "svg");
  document.body.appendChild(svg);
  const allNodes: any[] = [];
  for (let i = 0; i < n; i++) {
    const g = document.createElementNS(SVGNS, "g");
    g.setAttribute("data-node-id", `n${i}`);
    svg.appendChild(g);
    allNodes.push({ options: { id: `n${i}`, x: i * 200, y: 0, width: 100, height: 100 }, svgGroup: { node: g } });
  }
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
  canvas.viewbox(0, 0, view.w, view.h);
  const line = (a: number, b: number) => {
    const p = document.createElementNS(SVGNS, "path");
    p.setAttribute("data-source-node-id", `n${a}`);
    p.setAttribute("data-target-node-id", `n${b}`);
    svg.appendChild(p);
    return p;
  };
  return { canvas, nodes: { allNodes }, panZoom: { getViewportSize: () => view }, element: { getBoundingClientRect: () => ({ width: view.w, height: view.h }) }, svg, line };
}

const culled = (s: ReturnType<typeof fakeSlate>) => s.nodes.allNodes.filter((n) => n.svgGroup.node.hasAttribute(CULLED)).map((n) => n.options.id);
const tick = () => new Promise((r) => setTimeout(r, 0));

afterEach(() => {
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ViewCull", () => {
  it("does nothing until enabled, and nothing on a slate below minNotes", () => {
    const s = fakeSlate(100);
    const cull = new ViewCull(s);
    expect(culled(s)).toEqual([]);
    cull.enable(); // 100 < 150
    expect(culled(s)).toEqual([]);
    expect(cull.stats().total).toBe(0);
  });

  it("sets aside the notes beyond the margin (a share of the view's shorter side), keeps those within it", () => {
    const s = fakeSlate(200);
    const cull = new ViewCull(s);
    cull.enable({ margin: 0.5, keep: 1 });
    // view 1000x600, margin 0.5 of the shorter side (300) -> -300..1300: notes at x 0..1200 (n0..n6) shown
    const hidden = culled(s);
    expect(hidden).not.toContain("n0");
    expect(hidden).not.toContain("n6");
    expect(hidden).toContain("n7");
    expect(hidden).toContain("n199");
    expect(cull.stats()).toEqual({ culled: 193, total: 200 });
  });

  it("follows the view through the viewBox attribute, with a keep band so edge notes do not flicker", async () => {
    const s = fakeSlate(200);
    const cull = new ViewCull(s);
    cull.enable({ margin: 0.5, keep: 1 });
    // Move right by 600: the margin band is 300..1900; n0 (0..100) is outside it but inside keep (0..2200).
    s.canvas.viewbox(600, 0, 1000, 600);
    await tick();
    expect(culled(s)).not.toContain("n0");
    expect(culled(s)).not.toContain("n9"); // 1800..1900 comes in
    expect(culled(s)).toContain("n10");
    // Far away: n0 goes.
    s.canvas.viewbox(20000, 0, 1000, 600);
    await tick();
    expect(culled(s)).toContain("n0");
    expect(culled(s)).not.toContain("n100");
  });

  it("culls a connector with its notes, and disable shows everything again", () => {
    const s = fakeSlate(200);
    const near = s.line(0, 1);
    const far = s.line(150, 151);
    const cull = new ViewCull(s);
    cull.enable();
    expect(near.hasAttribute(CULLED)).toBe(false);
    expect(far.hasAttribute(CULLED)).toBe(true);
    cull.disable();
    expect(far.hasAttribute(CULLED)).toBe(false);
    expect(culled(s)).toEqual([]);
  });

  it("a note added later is indexed (and shown) at the next view change", async () => {
    const s = fakeSlate(200);
    const cull = new ViewCull(s);
    cull.enable();
    const g = document.createElementNS(SVGNS, "g");
    s.svg.appendChild(g);
    s.nodes.allNodes.push({ options: { id: "late", x: 50, y: 50, width: 10, height: 10 }, svgGroup: { node: g } });
    s.canvas.viewbox(1, 0, 1000, 600);
    await tick();
    expect(g.hasAttribute(CULLED)).toBe(false);
    expect(cull.stats().total).toBe(201);
  });
});

describe("Camera with a view cull", () => {
  it("a flight is culled frame by frame: every frame shows every note in its view", async () => {
    let now = 0;
    const queue: FrameRequestCallback[] = [];
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => { queue.push(cb); return queue.length; });
    vi.stubGlobal("cancelAnimationFrame", () => {});
    const s: any = fakeSlate(300);
    s.viewCull = new ViewCull(s);
    s.viewCull.enable();
    const camera = new Camera(s);
    const flight = camera.flyTo({ bbox: { x: 40000, y: 0, width: 300, height: 180 } }, { duration: 600 });
    let frames = 0;
    let missing = 0;
    let culledAtSomeFrame = 0;
    while (queue.length) {
      now += 16;
      queue.shift()!(now);
      await Promise.resolve(); // the observer runs before the frame would be drawn
      await Promise.resolve();
      frames++;
      const vb = s.canvas.viewbox();
      for (const n of s.nodes.allNodes) {
        const o = n.options;
        const inView = o.x < vb.x + vb.width && o.x + o.width > vb.x && o.y < vb.y + vb.height && o.y + o.height > vb.y;
        if (inView && n.svgGroup.node.hasAttribute(CULLED)) missing++;
      }
      culledAtSomeFrame = Math.max(culledAtSomeFrame, s.viewCull.stats().culled);
    }
    await flight;
    expect(frames).toBeGreaterThan(20);
    expect(missing).toBe(0);
    expect(culledAtSomeFrame).toBeGreaterThan(0);
  });
});

describe("slate.viewCull (fetched on first use)", () => {
  it("enable fetches the cull and runs it; a disable before it arrives wins; destroy stops it", async () => {
    const { viewCullHandle } = await import("../../src/core/viewCullHandle");
    const s = fakeSlate(200);
    const h = viewCullHandle(s);
    expect(h.enabled()).toBe(false);
    expect(h.stats()).toEqual({ culled: 0, total: 0 });
    await h.enable({ margin: 0.5, keep: 1 });
    expect(h.enabled()).toBe(true);
    expect(h.stats()).toEqual({ culled: 193, total: 200 });
    h.disable();
    expect(culled(s)).toEqual([]);

    const s2 = fakeSlate(200);
    const h2 = viewCullHandle(s2);
    const pending = h2.enable();
    h2.disable();
    await pending;
    expect(h2.enabled()).toBe(false);
    expect(culled(s2)).toEqual([]);

    h.destroy();
    await h.enable();
    expect(h.enabled()).toBe(false);
  });
});
