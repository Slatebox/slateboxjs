import { describe, it, expect, vi, afterEach } from "vitest";
import { Camera } from "../../src/core/Camera";
import { Move, attachGpuCamera, flightCover, growBox, insideBox, layerTransform, shownAt, type Box, type MoveIO } from "../../src/core/gpuCamera";

// The element mapping of a viewBox (preserveAspectRatio xMidYMid meet or slice): world point -> element pixels.
const mapped = (p: { x: number; y: number }, b: Box, w: number, h: number, slice = false) => {
  const k = slice ? Math.max(w / b.width, h / b.height) : Math.min(w / b.width, h / b.height);
  return { x: (w - b.width * k) / 2 + (p.x - b.x) * k, y: (h - b.height * k) / 2 + (p.y - b.y) * k };
};

describe("gpuCamera: the layer's transform", () => {
  const cases: Array<[Box, Box, number, number]> = [
    [{ x: 0, y: 0, width: 1000, height: 600 }, { x: 250, y: -80, width: 500, height: 300 }, 1000, 600],
    [{ x: 21578, y: -665, width: 6183, height: 6183 }, { x: 20000, y: -2000, width: 12000, height: 12000 }, 1703, 1703],
    [{ x: -50, y: 40, width: 800, height: 800 }, { x: 300, y: 10, width: 90, height: 140 }, 1440, 900],
  ];
  for (const slice of [false, true]) {
    it(`shows the logical view's mapping for every point (${slice ? "slice" : "meet"})`, () => {
      for (const [base, logical, w, h] of cases) {
        const t = layerTransform(base, logical, w, h, slice);
        for (const p of [{ x: base.x, y: base.y }, { x: logical.x + logical.width, y: logical.y + 3 }, { x: 123.5, y: -77 }]) {
          const got = shownAt(p, base, t, w, h, slice);
          const want = mapped(p, logical, w, h, slice);
          expect(got.x).toBeCloseTo(want.x, 6);
          expect(got.y).toBeCloseTo(want.y, 6);
        }
      }
    });
  }
  it("is the identity when nothing moved", () => {
    const b = { x: 10, y: 20, width: 300, height: 200 };
    expect(layerTransform(b, b, 900, 600)).toEqual({ s: 1, tx: 0, ty: 0 });
  });
  it("a pointer maps back through the layer to the view shown (the inverse)", () => {
    const [base, logical, w, h] = cases[1];
    const t = layerTransform(base, logical, w, h, true);
    const screen = { x: 400, y: 1200 };
    // Through the layer back to the drawn mapping, then through the drawn viewBox to the world.
    const k = Math.max(w / base.width, h / base.height);
    const local = { x: (screen.x - t.tx) / t.s, y: (screen.y - t.ty) / t.s };
    const world = { x: base.x + (local.x - (w - base.width * k) / 2) / k, y: base.y + (local.y - (h - base.height * k) / 2) / k };
    const again = mapped(world, logical, w, h, true);
    expect(again.x).toBeCloseTo(screen.x, 6);
    expect(again.y).toBeCloseTo(screen.y, 6);
  });
});

function fakeIO(start: Box) {
  const log: string[] = [];
  let drawn = { ...start };
  const io: MoveIO & { covered: Box | null } = {
    covered: null,
    draw: (b) => { drawn = { ...b }; log.push(`draw ${b.x},${b.y},${b.width}`); },
    drawn: () => ({ ...drawn }),
    show: (base, logical) => { log.push(`show ${logical.x},${logical.y},${logical.width}`); return layerTransform(base, logical, 1000, 1000); },
    clear: () => { log.push("clear"); },
    cover: (b) => { io.covered = b; log.push(b ? "cover" : "uncover"); },
  };
  return { io, log, drawn: () => drawn };
}

describe("gpuCamera: the move (move, settle, commit)", () => {
  it("a lone write goes straight to the viewBox", () => {
    const { io, log } = fakeIO({ x: 0, y: 0, width: 1000, height: 1000 });
    const m = new Move(io);
    m.write({ x: 5, y: 5, width: 1000, height: 1000 }, false);
    expect(log).toEqual(["draw 5,5,1000"]);
    expect(m.moving).toBe(false);
  });
  it("a move's writes transform the layer only, reads answer the view shown, settle commits once", () => {
    const { io, log, drawn } = fakeIO({ x: 0, y: 0, width: 1000, height: 1000 });
    const m = new Move(io);
    for (let i = 1; i <= 5; i++) m.write({ x: i * 10, y: 0, width: 1000 - i * 20, height: 1000 - i * 20 }, true);
    expect(m.moving).toBe(true);
    expect(log.filter((l) => l.startsWith("draw"))).toEqual([]);
    expect(drawn()).toEqual({ x: 0, y: 0, width: 1000, height: 1000 });
    expect(m.read()).toEqual({ x: 50, y: 0, width: 900, height: 900 });
    expect(m.counts).toMatchObject({ moves: 1, frames: 5, redraws: 0, commits: 0 });
    m.settle();
    expect(log.slice(-3)).toEqual(["clear", "draw 50,0,900", "uncover"]);
    expect(m.moving).toBe(false);
    expect(m.read()).toEqual({ x: 50, y: 0, width: 900, height: 900 });
    expect(m.counts.commits).toBe(1);
    // settling again does nothing
    m.settle();
    expect(m.counts.commits).toBe(1);
  });
  it("keeps the view and its margin covered from the move's start, growing only when the view leaves it", () => {
    const { io, log } = fakeIO({ x: 0, y: 0, width: 1000, height: 1000 });
    const m = new Move(io);
    m.write({ x: 10, y: 0, width: 1000, height: 1000 }, true);
    expect(io.covered && insideBox(io.covered, growBox({ x: 0, y: 0, width: 1000, height: 1000 }, 0.35))).toBe(true);
    const covers = () => log.filter((l) => l === "cover").length;
    const before = covers();
    m.write({ x: 20, y: 0, width: 1000, height: 1000 }, true);
    expect(covers()).toBe(before);
    m.write({ x: 5000, y: 0, width: 1000, height: 1000 }, true);
    expect(covers()).toBe(before + 1);
    expect(insideBox(io.covered!, growBox({ x: 5000, y: 0, width: 1000, height: 1000 }, 0.35))).toBe(true);
  });
  it("draws the view again mid-move when the zoom from what was drawn passes maxScale", () => {
    const { io, log } = fakeIO({ x: 0, y: 0, width: 1000, height: 1000 });
    const m = new Move(io, 4);
    m.write({ x: 0, y: 0, width: 400, height: 400 }, true); // 2.5x: the layer
    m.write({ x: 0, y: 0, width: 200, height: 200 }, true); // 5x: drawn again
    expect(m.counts).toMatchObject({ frames: 1, redraws: 1 });
    expect(log).toContain("draw 0,0,200");
    expect(m.base).toEqual({ x: 0, y: 0, width: 200, height: 200 });
    m.write({ x: 0, y: 0, width: 100, height: 100 }, true); // 2x from the new drawing: the layer again
    expect(m.counts.frames).toBe(2);
  });
});

describe("gpuCamera on a page (jsdom)", () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); document.body.innerHTML = ""; });

  function page() {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg") as SVGSVGElement;
    svg.setAttribute("viewBox", "0 0 1000 600");
    host.appendChild(svg);
    const proto = {
      viewbox(this: any, ...args: any[]) {
        if (!args.length) { const [x, y, width, height] = svg.getAttribute("viewBox")!.split(" ").map(Number); return { x, y, width, height }; }
        svg.setAttribute("viewBox", args.join(" "));
        return this;
      },
    };
    const canvas = Object.create(proto);
    canvas.node = svg;
    const pins: any[] = [];
    const slate: any = { canvas, panZoom: { getViewportSize: () => ({ w: 1000, h: 600 }) }, viewCull: { pin: (b: any) => pins.push(b) } };
    slate.camera = new Camera(slate);
    return { host, svg, canvas, slate, pins };
  }
  function frames() {
    let now = 0;
    const queue: Array<[number, FrameRequestCallback]> = [];
    let id = 0;
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => { queue.push([++id, cb]); return id; });
    vi.stubGlobal("cancelAnimationFrame", (n: number) => { const i = queue.findIndex(([k]) => k === n); if (i >= 0) queue.splice(i, 1); });
    vi.spyOn(performance, "now").mockImplementation(() => now);
    return async (limit = 500) => {
      let n = 0;
      while (queue.length && n < limit) { now += 16; queue.shift()![1](now); n++; await Promise.resolve(); await Promise.resolve(); }
      return n;
    };
  }

  it("moves the layer during a flight, commits the viewBox once it lands, and covers the flight's path from its start", async () => {
    const run = frames();
    const { svg, slate, pins } = page();
    // no redraw mid-flight here (the pull-back zooms out about 4x): every frame is the layer's
    const gpu = attachGpuCamera(slate, { maxScale: 1000 });
    const layer = svg.parentNode as HTMLElement;
    expect(layer.className).toBe("sb-gpu-camera");
    expect(svg.style.overflow).toBe("visible");
    const seen: string[] = [];
    const flight = slate.camera.flyTo({ bbox: { x: 3000, y: 2000, width: 500, height: 300 } }, { duration: 400, onFrame: () => seen.push(svg.getAttribute("viewBox")! + "|" + layer.style.transform) });
    // the path is covered before the first frame
    expect(pins.length).toBe(1);
    expect(insideBox(pins[0], { x: 3000, y: 2000, width: 500, height: 300 }), JSON.stringify(pins[0])).toBe(true);
    expect(insideBox(pins[0], { x: 0, y: 0, width: 1000, height: 600 }), JSON.stringify(pins[0])).toBe(true);
    await run();
    await flight;
    // every frame of the flight left the viewBox where it was and moved the layer
    expect(seen.length).toBeGreaterThan(5);
    for (const f of seen.slice(0, -1)) expect(f.startsWith("0 0 1000 600|translate3d("), f).toBe(true);
    await run();
    // landed: the viewBox shows the stop, the layer is still, the cover let go (the host's own pin, null, back)
    const [x, y, w, h] = svg.getAttribute("viewBox")!.split(" ").map(Number);
    expect(x + w / 2).toBeCloseTo(3250, 3);
    expect(y + h / 2).toBeCloseTo(2150, 3);
    expect(layer.style.transform).toBe("");
    expect(pins[pins.length - 1]).toBe(null);
    expect(gpu.stats()).toMatchObject({ moves: 1, commits: 1 });
    expect(gpu.moving()).toBe(false);
  });

  it("joins the host's pin with the cover and gives it back", async () => {
    const run = frames();
    const { slate, pins } = page();
    attachGpuCamera(slate);
    const stop = { x: 3000, y: 2000, width: 500, height: 300 };
    slate.viewCull.pin(stop);
    expect(pins[pins.length - 1]).toEqual(stop);
    const flight = slate.camera.flyTo({ bbox: stop }, { duration: 200 });
    expect(insideBox(pins[pins.length - 1], stop)).toBe(true);
    expect(insideBox(pins[pins.length - 1], { x: 0, y: 0, width: 1000, height: 600 })).toBe(true);
    await run();
    await flight;
    await run();
    expect(pins[pins.length - 1]).toEqual(stop);
  });

  it("a cut and a lone write go straight to the viewBox", async () => {
    frames();
    const { svg, canvas, slate } = page();
    const gpu = attachGpuCamera(slate);
    canvas.viewbox(10, 20, 500, 300);
    expect(svg.getAttribute("viewBox")).toBe("10 20 500 300");
    await slate.camera.flyTo({ bbox: { x: 100, y: 100, width: 100, height: 60 } }, { arc: "cut" });
    expect(svg.getAttribute("viewBox")).not.toBe("10 20 500 300");
    expect(gpu.stats().moves).toBe(0);
  });

  it("a wheel gesture moves the layer, reads answer the view shown, the canvas's box is its laid-out box, and it settles", async () => {
    vi.useFakeTimers();
    const { host, svg, canvas, slate } = page();
    const gpu = attachGpuCamera(slate, { settle: 120 });
    const native = vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      const t = (this.parentNode as HTMLElement)?.style?.transform || "";
      const m = /translate3d\(([-\d.e]+)px,\s*([-\d.e]+)px,\s*0(?:px)?\) scale\(([-\d.e]+)\)/.exec(t);
      const [tx, ty, s] = m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [0, 0, 1];
      return { x: tx, y: ty, left: tx, top: ty, width: 1000 * s, height: 600 * s, right: tx + 1000 * s, bottom: ty + 600 * s, toJSON() {} } as DOMRect;
    });
    host.dispatchEvent(new Event("wheel"));
    canvas.viewbox(100, 0, 500, 300);
    expect(gpu.moving()).toBe(true);
    expect(svg.getAttribute("viewBox")).toBe("0 0 1000 600");
    expect(canvas.viewbox()).toMatchObject({ x: 100, y: 0, width: 500, height: 300, x2: 600 });
    const r = svg.getBoundingClientRect();
    expect(r.width).toBeCloseTo(1000, 6);
    expect(r.left).toBeCloseTo(0, 6);
    vi.advanceTimersByTime(130);
    expect(gpu.moving()).toBe(false);
    expect(svg.getAttribute("viewBox")).toBe("100 0 500 300");
    native.mockRestore();
    vi.useRealTimers();
  });

  it("a drag keeps moving on the layer while the pointer is down, however long it pauses, and settles once it is up", () => {
    vi.useFakeTimers();
    const { host, svg, canvas, slate } = page();
    const gpu = attachGpuCamera(slate, { settle: 120 });
    host.dispatchEvent(new Event("pointerdown"));
    canvas.viewbox(50, 0, 1000, 600);
    vi.advanceTimersByTime(500);
    expect(gpu.moving()).toBe(true);
    canvas.viewbox(80, 0, 1000, 600);
    expect(svg.getAttribute("viewBox")).toBe("0 0 1000 600");
    window.dispatchEvent(new Event("pointerup"));
    vi.advanceTimersByTime(130);
    expect(gpu.moving()).toBe(false);
    expect(svg.getAttribute("viewBox")).toBe("80 0 1000 600");
    // a click that moves nothing leaves the next lone write a lone write
    host.dispatchEvent(new Event("pointerdown"));
    window.dispatchEvent(new Event("pointerup"));
    canvas.viewbox(90, 0, 1000, 600);
    expect(svg.getAttribute("viewBox")).toBe("90 0 1000 600");
    vi.useRealTimers();
  });

  it("a wheel or a press during a flight still commits once the flight lands and the gesture is over", async () => {
    // review 2026-12-07: a wheel over the course during a flight (the player ignores it) set the gesture, its settle
    // timer fired while the flight still ran, and the landing skipped its settle: the view stayed stretched by the layer
    // over the old viewBox (blurry text) until the next gesture.
    const run = frames();
    const { host, svg, slate } = page();
    const gpu = attachGpuCamera(slate, { settle: 30 });
    const layer = svg.parentNode as HTMLElement;
    for (const press of [false, true]) {
      const stop = press ? { x: 0, y: 0, width: 1000, height: 600 } : { x: 3000, y: 2000, width: 500, height: 300 };
      const flight = slate.camera.flyTo({ bbox: stop }, { duration: 200 });
      await run(3);
      if (press) {
        host.dispatchEvent(new Event("pointerdown"));
        window.dispatchEvent(new Event("pointerup"));
      } else host.dispatchEvent(new Event("wheel"));
      // the gesture's own timer runs out while the flight still flies
      await new Promise((r) => setTimeout(r, 60));
      expect(gpu.moving()).toBe(true);
      await run();
      await flight;
      await run();
      await new Promise((r) => setTimeout(r, 60));
      expect(gpu.moving(), press ? "press" : "wheel").toBe(false);
      expect(layer.style.transform).toBe("");
      const [x, y, w, h] = svg.getAttribute("viewBox")!.split(" ").map(Number);
      expect(x + w / 2).toBeCloseTo(stop.x + stop.width / 2, 3);
      expect(y + h / 2).toBeCloseTo(stop.y + stop.height / 2, 3);
    }
    expect(gpu.stats().commits).toBe(2);
  });

  it("a wheel's momentum that moves nothing never puts the settle off (camera-sharpen 2026-12-08)", () => {
    // A trackpad flick sends wheel events for 1-3 s after the fingers lift. Held at the camera's bounds (a course stop)
    // each one wrote the same view and restarted the settle timer: the view stayed stretched by the layer (blurry) until
    // the momentum ran out. Now only a write that moves the view sets the timer again.
    vi.useFakeTimers();
    const { host, svg, canvas, slate } = page();
    const gpu = attachGpuCamera(slate, { settle: 120 });
    host.dispatchEvent(new Event("wheel"));
    canvas.viewbox(100, 0, 500, 300);
    expect(gpu.moving()).toBe(true);
    // 2 s of momentum, every write the same view (held), plus a sub-pixel jitter
    let settledAt = -1;
    for (let t = 16; t <= 2000; t += 16) {
      vi.advanceTimersByTime(16);
      host.dispatchEvent(new Event("wheel"));
      canvas.viewbox(100 + (t % 32 ? 0.0001 : 0), 0, 500, 300);
      if (settledAt < 0 && !gpu.moving()) settledAt = t;
    }
    expect(settledAt).toBeGreaterThan(0);
    expect(settledAt).toBeLessThanOrEqual(144);
    expect(svg.getAttribute("viewBox")).toBe("100 0 500 300");
    expect(gpu.stats()).toMatchObject({ moves: 1, commits: 1 });
    // a write that moves the view still moves the layer and puts the settle off, as before
    host.dispatchEvent(new Event("wheel"));
    canvas.viewbox(140, 0, 500, 300);
    expect(gpu.moving()).toBe(true);
    vi.advanceTimersByTime(100);
    canvas.viewbox(180, 0, 500, 300);
    vi.advanceTimersByTime(100);
    expect(gpu.moving()).toBe(true);
    vi.advanceTimersByTime(30);
    expect(gpu.moving()).toBe(false);
    expect(svg.getAttribute("viewBox")).toBe("180 0 500 300");
    vi.useRealTimers();
  });

  it("a gesture's write that moves nothing starts no move", () => {
    vi.useFakeTimers();
    const { host, svg, canvas, slate } = page();
    const gpu = attachGpuCamera(slate, { settle: 120 });
    host.dispatchEvent(new Event("wheel"));
    canvas.viewbox(0, 0, 1000, 600);
    expect(gpu.moving()).toBe(false);
    expect((svg.parentNode as HTMLElement).style.transform).toBe("");
    expect(gpu.stats().moves).toBe(0);
    vi.useRealTimers();
  });

  it("a flight that lands under a wheel's momentum settles at once, not when the momentum stops", async () => {
    const run = frames();
    const { host, svg, slate } = page();
    const gpu = attachGpuCamera(slate, { settle: 30 });
    const layer = svg.parentNode as HTMLElement;
    const stop = { x: 3000, y: 2000, width: 500, height: 300 };
    const flight = slate.camera.flyTo({ bbox: stop }, { duration: 200 });
    await run(3);
    // momentum: a wheel event every 5 ms from mid-flight until well after it lands (the player writes nothing for them)
    const wheels = setInterval(() => host.dispatchEvent(new Event("wheel")), 5);
    try {
      await new Promise((r) => setTimeout(r, 60));
      await run();
      await flight;
      await run();
      await new Promise((r) => setTimeout(r, 60));
      expect(gpu.moving()).toBe(false);
      expect(layer.style.transform).toBe("");
      const [x, y, w, h] = svg.getAttribute("viewBox")!.split(" ").map(Number);
      expect(x + w / 2).toBeCloseTo(stop.x + stop.width / 2, 3);
      expect(y + h / 2).toBeCloseTo(stop.y + stop.height / 2, 3);
    } finally {
      clearInterval(wheels);
    }
  });

  it("keeps the camera's bounds hold over its own writes", () => {
    frames();
    const { host, svg, canvas, slate } = page();
    slate.camera.bounds({ x: 0, y: 0, width: 2000, height: 1200 });
    attachGpuCamera(slate);
    host.dispatchEvent(new Event("pointerdown"));
    // a pan far past the box is held at its edge
    canvas.viewbox(5000, 0, 1000, 600);
    expect(canvas.viewbox().x).toBeLessThanOrEqual(1000);
    window.dispatchEvent(new Event("pointerup"));
    expect(svg.getAttribute("viewBox")).toBe("0 0 1000 600");
  });

  it("destroy puts the svg, the viewbox and the camera back", () => {
    frames();
    const { host, svg, canvas, slate } = page();
    const fly = slate.camera.flyTo;
    const gpu = attachGpuCamera(slate);
    expect(attachGpuCamera(slate)).toBe(gpu);
    gpu.destroy();
    expect(svg.parentNode).toBe(host);
    expect(host.querySelector(".sb-gpu-camera")).toBe(null);
    expect(Object.prototype.hasOwnProperty.call(canvas, "viewbox")).toBe(false);
    expect(slate.camera.flyTo).toBe(fly);
    expect(svg.hasAttribute("data-gpu-camera")).toBe(false);
  });

  it("covers every view of a prezi flight's arc", () => {
    const view = { w: 1000, h: 600 };
    const from = { cx: 500, cy: 300, scale: 1, roll: 0, dy: 0 };
    const to = { cx: 9000, cy: 4000, scale: 2, roll: 0, dy: 0 };
    const c = flightCover(from, to, view, "prezi");
    // the pull-back zooms out mid-flight: the cover is wider than both ends' views joined (0 to 9250)
    expect(c.x).toBeLessThan(0);
    expect(c.x + c.width).toBeGreaterThan(9250);
  });
});
