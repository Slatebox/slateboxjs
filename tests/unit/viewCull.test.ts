import { describe, it, expect, vi, afterEach } from "vitest";
import { ViewCull, CULLED, CULL_RULE_ID } from "../../src/core/viewCull";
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
  document.getElementById(CULL_RULE_ID)?.remove();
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
    expect(cull.stats()).toEqual({ culled: 0, total: 0 });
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

describe("ViewCull for hosts that measure (pin, measure, unculled), keyboard users and room changes", () => {
  it("a pinned region stays laid out wherever the view goes; null lets it go", async () => {
    const s = fakeSlate(200);
    const cull = new ViewCull(s);
    cull.enable();
    cull.pin({ x: 20000, y: 0, width: 500, height: 100 }); // n100..n102
    expect(culled(s)).not.toContain("n100");
    expect(culled(s)).not.toContain("n102");
    expect(culled(s)).toContain("n99");
    s.canvas.viewbox(35000, 0, 1000, 600);
    await tick();
    expect(culled(s)).not.toContain("n101");
    cull.pin(null);
    expect(culled(s)).toContain("n101");
  });

  it("measure lays every note out for the measure, then sets aside again what is far from the view", () => {
    const s = fakeSlate(200);
    const cull = new ViewCull(s);
    cull.enable();
    const far = s.nodes.allNodes[150].svgGroup.node;
    expect(far.hasAttribute(CULLED)).toBe(true);
    const seen = cull.measure(() => far.hasAttribute(CULLED));
    expect(seen).toBe(false);
    expect(far.hasAttribute(CULLED)).toBe(true);
    // off, it just runs
    cull.disable();
    expect(cull.measure(() => 7)).toBe(7);
  });

  it("unculled lays one set-aside note out for its own measure and puts it back", async () => {
    const { unculled } = await import("../../src/core/viewCullHandle");
    const g = document.createElementNS(SVGNS, "g");
    g.setAttribute(CULLED, "");
    expect(unculled(g, () => g.hasAttribute(CULLED))).toBe(false);
    expect(g.hasAttribute(CULLED)).toBe(true);
    const plain = document.createElementNS(SVGNS, "g");
    expect(unculled(plain, () => plain.hasAttribute(CULLED))).toBe(false);
    expect(plain.hasAttribute(CULLED)).toBe(false);
  });

  it("a Tab in the canvas turns the cull off for good: every note can take focus", () => {
    const s: any = fakeSlate(200);
    const host = document.createElement("div");
    document.body.appendChild(host);
    s.element = host;
    const cull = new ViewCull(s);
    cull.enable();
    expect(cull.stats().culled).toBeGreaterThan(0);
    host.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(cull.enabled()).toBe(true);
    host.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    expect(cull.enabled()).toBe(false);
    expect(culled(s)).toEqual([]);
    cull.enable();
    expect(cull.enabled()).toBe(false);
    // keyboard: false keeps it on
    const s2: any = fakeSlate(200);
    s2.element = host;
    const c2 = new ViewCull(s2);
    c2.enable({ keyboard: false });
    host.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    expect(c2.enabled()).toBe(true);
  });

  it("refresh after notes moved (a room change) indexes them again without laying the whole slate out", () => {
    const s = fakeSlate(200);
    const cull = new ViewCull(s);
    cull.enable();
    const far = s.nodes.allNodes[150];
    const other = s.nodes.allNodes[160].svgGroup.node;
    expect(far.svgGroup.node.hasAttribute(CULLED)).toBe(true);
    const writes = vi.spyOn(other, "removeAttribute");
    // someone else moves n150 into the view: shown at the refresh, with no view change
    far.options.x = 300;
    cull.refresh();
    expect(far.svgGroup.node.hasAttribute(CULLED)).toBe(false);
    // a note still far away was never shown in between
    expect(writes).not.toHaveBeenCalled();
    expect(other.hasAttribute(CULLED)).toBe(true);
  });

  it("a note moved or resized with no refresh (a learner's drag, a card growing) is followed at the next view change", async () => {
    const s = fakeSlate(200);
    const cull = new ViewCull(s);
    cull.enable({ margin: 0.5, keep: 1 });
    // n2 (400..500) is in view; dragged to x 3000 with no refresh, then the view goes there
    const dragged = s.nodes.allNodes[2];
    expect(dragged.svgGroup.node.hasAttribute(CULLED)).toBe(false);
    dragged.options.x = 3000;
    s.canvas.viewbox(2600, 0, 1000, 600);
    await tick();
    expect(dragged.svgGroup.node.hasAttribute(CULLED)).toBe(false);
    // a card in view grows tall: still shown after the view moves to its new lower part
    const card = s.nodes.allNodes[14]; // 2800..2900
    card.options.height = 5000;
    s.canvas.viewbox(2600, 4000, 1000, 600);
    await tick();
    expect(card.svgGroup.node.hasAttribute(CULLED)).toBe(false);
    expect(dragged.svgGroup.node.hasAttribute(CULLED)).toBe(true);
  });

  it("a note drawn again (a new group) is indexed by its new group", async () => {
    const s = fakeSlate(200);
    const cull = new ViewCull(s);
    cull.enable({ margin: 0.5, keep: 1 });
    const n = s.nodes.allNodes[1];
    const g = document.createElementNS(SVGNS, "g");
    s.svg.appendChild(g);
    n.svgGroup.node.remove();
    n.svgGroup = { node: g };
    s.canvas.viewbox(20000, 0, 1000, 600);
    await tick();
    expect(g.hasAttribute(CULLED)).toBe(true);
    s.canvas.viewbox(0, 0, 1000, 600);
    await tick();
    expect(g.hasAttribute(CULLED)).toBe(false);
  });

  it("a note that leaves the index (removed, or no longer drawable) does not stay hidden", () => {
    const s = fakeSlate(200);
    const cull = new ViewCull(s);
    cull.enable();
    const far = s.nodes.allNodes[150];
    expect(far.svgGroup.node.hasAttribute(CULLED)).toBe(true);
    far.options.width = NaN;
    cull.refresh();
    expect(far.svgGroup.node.hasAttribute(CULLED)).toBe(false);
  });
});

describe("ViewCull's own rule", () => {
  it("puts the rule that hides a set-aside note in the page once, for hosts without slateboxjs.css", () => {
    expect(document.getElementById(CULL_RULE_ID)).toBeNull();
    const a = new ViewCull(fakeSlate(200));
    a.enable();
    const b = new ViewCull(fakeSlate(200));
    b.enable();
    const rules = document.querySelectorAll(`#${CULL_RULE_ID}`);
    expect(rules.length).toBe(1);
    expect(rules[0].parentNode).toBe(document.head);
    expect(rules[0].textContent).toBe(`svg [${CULLED}], svg [${CULLED}] * { display: none !important; }`);
  });

  it("inside a shadow root it goes in that root", () => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const shadow = host.attachShadow({ mode: "open" });
    const s = fakeSlate(200);
    shadow.appendChild(s.svg);
    new ViewCull(s).enable();
    expect(shadow.querySelector(`#${CULL_RULE_ID}`)).not.toBeNull();
    expect(document.getElementById(CULL_RULE_ID)).toBeNull();
  });
});
