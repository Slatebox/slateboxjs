import { describe, it, expect, vi, beforeEach } from "vitest";
import { Camera, cameraBetween, cameraFor, viewboxFor, viewboxWithin } from "../../src/core/Camera";
import { Images } from "../../src/core/Images";

// A slate whose canvas records every viewbox write, in a 1000×600 host.
function fakeSlate(w = 1000, h = 600) {
  const writes: number[][] = [];
  let vb = { x: 0, y: 0, width: w, height: h };
  const canvas = {
    viewbox(...args: number[]) {
      if (!args.length) return vb;
      writes.push(args);
      vb = { x: args[0], y: args[1], width: args[2], height: args[3] };
      return canvas;
    },
  };
  const element = { getBoundingClientRect: () => ({ width: w, height: h }), style: {} as Record<string, string> };
  return { canvas, element, panZoom: { getViewportSize: () => ({ w, h }) }, writes };
}

// Run requestAnimationFrame by hand: each call advances the clock by `step` ms.
function manualFrames(step = 16) {
  let now = 0;
  const queue: FrameRequestCallback[] = [];
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => { queue.push(cb); return queue.length; });
  vi.stubGlobal("cancelAnimationFrame", () => {});
  vi.spyOn(performance, "now").mockImplementation(() => now);
  return {
    run(limit = 1000) {
      let n = 0;
      while (queue.length && n < limit) { now += step; queue.shift()!(now); n += 1; }
      return n;
    },
  };
}

describe("Camera maths", () => {
  it("frames a box in the room left above a caption band", () => {
    const c = cameraFor({ x: 0, y: 0, width: 200, height: 100 }, { w: 1000, h: 600 }, { fill: 1, bottom: 100 });
    // 1000×500 of room: the box is height-bound (500/100 = 5) and width-bound (1000/200 = 5).
    expect(c.scale).toBeCloseTo(5);
    expect(c.cx).toBe(100);
    expect(c.cy).toBe(50);
    expect(c.dy).toBeCloseTo(-50);
  });

  it("cover fills the viewport (crops), fit leaves margins", () => {
    const box = { x: 0, y: 0, width: 400, height: 100 };
    const fit = cameraFor(box, { w: 1000, h: 1000 }, { fill: 1 });
    const cover = cameraFor(box, { w: 1000, h: 1000 }, { cover: true });
    expect(fit.scale).toBeCloseTo(2.5);
    expect(cover.scale).toBeCloseTo(10);
  });

  it("a rolled frame is fitted by its rotated extent, so its corners stay on screen", () => {
    const box = { x: 0, y: 0, width: 400, height: 400 };
    const level = cameraFor(box, { w: 1000, h: 1000 }, { fill: 1 });
    const rolled = cameraFor(box, { w: 1000, h: 1000 }, { fill: 1, roll: 12 });
    const r = (12 * Math.PI) / 180;
    expect(rolled.scale).toBeCloseTo(1000 / (400 * Math.cos(r) + 400 * Math.sin(r)));
    expect(rolled.scale).toBeLessThan(level.scale);
  });

  it("a prezi arc pulls back mid-flight when the travel is longer than a viewport", () => {
    const view = { w: 1000, h: 600 };
    const a = { cx: 0, cy: 0, scale: 2, roll: 0, dy: 0 };
    const b = { cx: 3000, cy: 0, scale: 2, roll: 8, dy: 0 };
    const mid = cameraBetween(a, b, 0.5, view, "prezi");
    expect(mid.scale).toBeLessThan(a.scale);
    expect(mid.scale).toBeLessThan(b.scale);
    expect(mid.roll).toBeCloseTo(4, 0);
    const direct = cameraBetween(a, b, 0.5, view, "direct");
    expect(direct.scale).toBeCloseTo(2);
    expect(cameraBetween(a, b, 1, view, "prezi")).toMatchObject({ cx: 3000, scale: 2, roll: 8 });
  });

  it("the viewbox maps the screen offset through the roll", () => {
    const level = viewboxFor({ cx: 100, cy: 100, scale: 2, roll: 0, dy: 0 }, { w: 1000, h: 600 }, 1000);
    expect(level).toEqual({ x: -150, y: -150, width: 500, height: 500 });
    // Rolled 90°: a screen offset down is a canvas offset sideways.
    const rolled = viewboxFor({ cx: 0, cy: 0, scale: 1, roll: 90, dy: 100 }, { w: 1000, h: 1000 }, 1000);
    expect(rolled.x + rolled.width / 2).toBeCloseTo(-100);
    expect(rolled.y + rolled.height / 2).toBeCloseTo(0);
  });
});

describe("Camera.flyTo", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("cut writes the viewbox once and resolves", async () => {
    const slate = fakeSlate();
    const camera = new Camera(slate as any);
    await camera.flyTo({ bbox: { x: 0, y: 0, width: 100, height: 100 } }, { arc: "cut" });
    expect(slate.writes.length).toBe(1);
    expect(camera.current()?.cx).toBe(50);
  });

  it("a flight writes the viewbox over many frames, zooming out mid-way", async () => {
    const frames = manualFrames(16);
    const slate = fakeSlate();
    const camera = new Camera(slate as any);
    await camera.flyTo({ bbox: { x: 0, y: 0, width: 100, height: 100 } }, { arc: "cut" });
    const widths: number[] = [];
    const flight = camera.flyTo({ bbox: { x: 4000, y: 0, width: 100, height: 100 } }, { duration: 800, onFrame: () => widths.push(slate.canvas.viewbox().width) });
    frames.run();
    await flight;
    expect(widths.length).toBeGreaterThan(10);
    // The viewbox is widest (zoomed out) somewhere in the middle of the flight.
    const widest = Math.max(...widths);
    expect(widest).toBeGreaterThan(widths[0]);
    expect(widest).toBeGreaterThan(widths.at(-1)!);
  });

  it("an abort signal stops a flight and rejects", async () => {
    manualFrames(16);
    const slate = fakeSlate();
    const camera = new Camera(slate as any);
    const controller = new AbortController();
    const flight = camera.flyTo({ bbox: { x: 2000, y: 0, width: 50, height: 50 } }, { duration: 800, signal: controller.signal });
    controller.abort();
    await expect(flight).rejects.toThrow(/abort/i);
  });

  it("a newer flight cancels the one in progress", async () => {
    const frames = manualFrames(16);
    const slate = fakeSlate();
    const camera = new Camera(slate as any);
    const first = camera.flyTo({ bbox: { x: 2000, y: 0, width: 50, height: 50 } }, { duration: 800 });
    const second = camera.flyTo({ bbox: { x: 0, y: 0, width: 50, height: 50 } }, { duration: 300 });
    frames.run();
    await expect(first).rejects.toThrow(/abort/i);
    await second;
    expect(camera.current()?.cx).toBe(25);
  });

  it("roll is applied to the roll host and forced level when reduced", async () => {
    const slate = fakeSlate();
    const camera = new Camera(slate as any);
    const host = { style: { transform: "" } };
    camera.setRollHost(host as any);
    await camera.flyTo({ bbox: { x: 0, y: 0, width: 100, height: 100 }, roll: 8 }, { arc: "cut" });
    expect(host.style.transform).toBe("rotate(8deg)");
    await camera.flyTo({ bbox: { x: 0, y: 0, width: 100, height: 100 }, roll: 8 }, { arc: "cut", reduced: true });
    expect(host.style.transform).toBe("rotate(0deg)");
  });
});

describe("imageFit", () => {
  it("cover fills the shape (slice), the default letterboxes (meet)", () => {
    const attrs: Record<string, string>[] = [];
    const node: any = {
      id: "n",
      options: { width: 100, height: 60, imageFit: "cover" },
      backgroundRect: { fill: vi.fn() },
      svgGroup: {
        root: () => ({
          defs: () => ({
            pattern: (_w: number, _h: number, add: (a: any) => void) => {
              const image: any = { size: () => image, attr: (k: string, v: string) => { attrs.push({ [k]: v }); return image; } };
              add({ image: () => image });
              const pattern: any = { attr: () => pattern, remove: () => {} };
              return pattern;
            },
          }),
        }),
      },
    };
    vi.spyOn(console, "log").mockImplementation(() => {});
    new Images(node).set("https://example.com/a.png", 100, 60);
    expect(attrs).toContainEqual({ preserveAspectRatio: "xMidYMid slice" });
    attrs.length = 0;
    node.options.imageFit = undefined;
    new Images(node).set("https://example.com/a.png", 100, 60);
    expect(attrs).toContainEqual({ preserveAspectRatio: "xMidYMid meet" });
  });
});

describe("camera bounds", () => {
  const BOX = { x: 1000, y: 500, width: 1200, height: 800 };
  const view = { w: 1000, h: 600 };

  it("viewboxWithin: a pan stops at the box's edges, the size kept", () => {
    expect(viewboxWithin({ x: 5000, y: -900, width: 500, height: 300 }, BOX, view)).toEqual({ x: 1700, y: 500, width: 500, height: 300 });
    expect(viewboxWithin({ x: 1100, y: 600, width: 500, height: 300 }, BOX, view)).toEqual({ x: 1100, y: 600, width: 500, height: 300 });
  });

  it("viewboxWithin: zooming out stops at the whole box, centred across the axis it does not fill", () => {
    // 1000×600 shows the 1200×800 box height-bound: 1333.3×800.
    const vb = viewboxWithin({ x: -4000, y: -4000, width: 10000, height: 6000 }, BOX, view);
    expect(vb.height).toBeCloseTo(800);
    expect(vb.width).toBeCloseTo(1333.33, 1);
    expect(vb.y).toBeCloseTo(500);
    expect(vb.x + vb.width / 2).toBeCloseTo(1600);
    // A wide box is width-bound instead.
    const wide = viewboxWithin({ x: 0, y: 0, width: 9000, height: 5400 }, { x: 0, y: 0, width: 2000, height: 300 }, view);
    expect(wide.width).toBeCloseTo(2000);
    expect(wide.x).toBeCloseTo(0);
    expect(wide.y + wide.height / 2).toBeCloseTo(150);
  });

  it("viewboxWithin: in a square roll host the screen (the middle of the canvas) is what stays inside", () => {
    const side = 1200;
    // The canvas shows a side×side viewbox; the 1000×600 screen sees its middle.
    const vb = viewboxWithin({ x: 9000, y: 9000, width: 600, height: 600 }, BOX, view, side);
    const scale = side / vb.width;
    const w = view.w / scale;
    const h = view.h / scale;
    const cx = vb.x + vb.width / 2;
    const cy = vb.y + vb.height / 2;
    expect(cx + w / 2).toBeCloseTo(BOX.x + BOX.width);
    expect(cy + h / 2).toBeCloseTo(BOX.y + BOX.height);
    expect(vb.width).toBeCloseTo(600);
  });

  it("holds every viewbox write while a box is set, in each form svg.js takes, and null frees it", () => {
    const slate = fakeSlate();
    const cam = new Camera(slate);
    const canvas: any = slate.canvas;
    const original = canvas.viewbox;
    expect(cam.bounds()).toBeNull();
    expect(Object.prototype.hasOwnProperty.call(canvas, "viewbox")).toBe(true); // the fake's own method
    canvas.viewbox(1200, 600, 500, 300);
    expect(cam.bounds(BOX)).toEqual(BOX);
    expect(cam.bounds()).toEqual(BOX);
    canvas.viewbox(9000, 9000, 500, 300);
    expect(canvas.viewbox()).toEqual({ x: 1700, y: 1000, width: 500, height: 300 });
    canvas.viewbox({ x: -9000, y: -9000, width: 500, height: 300 });
    expect(canvas.viewbox()).toEqual({ x: 1000, y: 500, width: 500, height: 300 });
    canvas.viewbox([9000, -9000, 500, 300]);
    expect(canvas.viewbox()).toEqual({ x: 1700, y: 500, width: 500, height: 300 });
    canvas.viewbox("-9000 9000 500 300");
    expect(canvas.viewbox()).toEqual({ x: 1000, y: 1000, width: 500, height: 300 });
    expect(cam.bounds(null)).toBeNull();
    expect(canvas.viewbox).toBe(original);
    canvas.viewbox(9000, 9000, 500, 300);
    expect(canvas.viewbox()).toEqual({ x: 9000, y: 9000, width: 500, height: 300 });
  });

  it("removes the hold from a canvas whose viewbox is its prototype's, leaving no own property", () => {
    class Canvas { vb = { x: 0, y: 0, width: 1000, height: 600 }; viewbox(...a: any[]) { if (!a.length) return this.vb; this.vb = { x: a[0], y: a[1], width: a[2], height: a[3] }; return this; } }
    const canvas: any = new Canvas();
    const cam = new Camera({ canvas, panZoom: { getViewportSize: () => view } });
    cam.bounds(BOX);
    expect(Object.prototype.hasOwnProperty.call(canvas, "viewbox")).toBe(true);
    expect(canvas.viewbox().x).toBe(1000); // moved inside at once
    cam.bounds(null);
    expect(Object.prototype.hasOwnProperty.call(canvas, "viewbox")).toBe(false);
  });

  it("setting the box brings the present view inside at once; changing it keeps one hold", () => {
    const slate = fakeSlate();
    const cam = new Camera(slate);
    slate.canvas.viewbox(0, 0, 1000, 600);
    cam.bounds(BOX);
    expect(slate.canvas.viewbox()).toEqual({ x: 1000, y: 500, width: 1000, height: 600 });
    const held = (slate.canvas as any).viewbox;
    cam.bounds({ x: 0, y: 0, width: 4000, height: 4000 });
    expect((slate.canvas as any).viewbox).toBe(held);
    slate.canvas.viewbox(-50, 3800, 1000, 600);
    expect(slate.canvas.viewbox()).toEqual({ x: 0, y: 3400, width: 1000, height: 600 });
  });

  it("the camera's own flights and cuts are not held", () => {
    const slate = fakeSlate();
    const cam = new Camera(slate);
    cam.bounds(BOX);
    cam.apply({ cx: 0, cy: 0, scale: 1, roll: 0, dy: 0 });
    expect(slate.canvas.viewbox()).toEqual({ x: -500, y: -300, width: 1000, height: 600 });
    // A pan afterwards is held again.
    slate.canvas.viewbox(-400, -300, 1000, 600);
    expect(slate.canvas.viewbox()).toEqual({ x: 1000, y: 500, width: 1000, height: 600 });
  });

  it("refuses a box it cannot keep to", () => {
    const cam = new Camera(fakeSlate());
    expect(() => cam.bounds({ x: 0, y: 0, width: 0, height: 10 })).toThrow(RangeError);
    expect(() => cam.bounds({ x: NaN, y: 0, width: 10, height: 10 })).toThrow(RangeError);
    expect(cam.bounds()).toBeNull();
  });

  it("destroy lets the view go", () => {
    const slate = fakeSlate();
    const cam = new Camera(slate);
    const original = (slate.canvas as any).viewbox;
    cam.bounds(BOX);
    cam.destroy();
    expect((slate.canvas as any).viewbox).toBe(original);
  });

  it("a slate that never sets a box keeps its canvas's viewbox untouched", () => {
    const slate = fakeSlate();
    const original = (slate.canvas as any).viewbox;
    const cam = new Camera(slate);
    cam.apply({ cx: 0, cy: 0, scale: 2, roll: 0, dy: 0 });
    expect((slate.canvas as any).viewbox).toBe(original);
    expect(cam.bounds()).toBeNull();
  });
});
