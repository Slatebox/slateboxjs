import { test, expect, type Page } from "@playwright/test";

// Camera bounds and the arrow keys a host takes over (course slates, 2026-12-03): a course is a slate played with the
// presentation camera, and while the learner explores a stop the camera stays inside the stop's box. The presenter's
// Next and Back use the arrow keys, so a host can take them over from the canvas. An editor slate sets neither and
// behaves exactly as before.
//
// SHOTS=<dir> saves the screenshots (the editor's is compared with one taken before the change).
const SHOTS = process.env.SHOTS || "";
const shot = async (page: Page, name: string) => {
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name}.png` });
};

// A slate 1000×600 at the top left, with notes spread wide and a dashed frame drawn round the box the camera keeps to.
async function mount(page: Page, opts: { frame?: boolean } = {}) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async ({ frame }) => {
    const sb = (window as any).Slatebox;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:1000px;height:600px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    const colors = ["#fde68a", "#bfdbfe", "#bbf7d0", "#fecaca", "#e9d5ff"];
    let i = 0;
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 5; col += 1) {
        s.nodes.add(new sb.node({ id: `N${row}${col}`, xPos: col * 600, yPos: row * 450, width: 220, height: 110, text: `Note ${row}${col}`, backgroundColor: colors[i++ % colors.length] }));
      }
    }
    if (frame) {
      // The box the camera keeps to (x 1100-2500, y 400-1300), drawn so the screenshots show it.
      s.nodes.add(new sb.node({ id: "FRAME", xPos: 1100, yPos: 400, width: 1400, height: 900, text: "", backgroundColor: "transparent", borderColor: "#e11d48", borderWidth: 6, borderStyle: "dashed" }));
      s.v2.nodes.one("FRAME")?.svgGroup?.back?.();
    }
    await new Promise((r) => setTimeout(r, 300));
    (window as any).__s = s;
  }, { frame: Boolean(opts.frame) });
}

const view = (page: Page) => page.evaluate(() => {
  const vb = (window as any).__s.v2.canvas.viewbox();
  return { x: vb.x, y: vb.y, width: vb.width, height: vb.height };
});

const BOX = { x: 1100, y: 400, width: 1400, height: 900 };
const inside = (vb: { x: number; y: number; width: number; height: number }, box = BOX, e = 0.75) =>
  vb.x >= box.x - e && vb.y >= box.y - e && vb.x + vb.width <= box.x + box.width + e && vb.y + vb.height <= box.y + box.height + e;

test.describe("camera bounds", () => {
  test.use({ viewport: { width: 1000, height: 600 } });

  test("an editor slate is unchanged: no bounds, the arrows and the view as before", async ({ page }) => {
    await mount(page);
    const start = await page.evaluate(() => {
      const s = (window as any).__s;
      const cam = s.v2.camera;
      s.v2.canvas.viewbox(0, 0, 1000, 600);
      return {
        bounds: typeof cam.bounds === "function" ? cam.bounds() : null,
        ownViewbox: Object.prototype.hasOwnProperty.call(s.v2.canvas, "viewbox"),
      };
    });
    expect(start.bounds).toBeNull();
    expect(start.ownViewbox).toBe(false);
    await shot(page, "editor-rest");
    // A pan by the wheel and a zoom out by Ctrl+wheel go wherever they are taken: nothing holds them.
    await page.mouse.move(500, 300);
    for (let i = 0; i < 10; i += 1) await page.mouse.wheel(400, 300);
    await page.waitForTimeout(120);
    const panned = await view(page);
    expect(panned.x).toBeGreaterThan(3500);
    expect(panned.y).toBeGreaterThan(2500);
    await page.evaluate(() => (window as any).__s.v2.canvas.viewbox(0, 0, 1000, 600));
    await page.keyboard.down("Control");
    for (let i = 0; i < 4; i += 1) await page.mouse.wheel(0, 200);
    await page.keyboard.up("Control");
    await page.waitForTimeout(120);
    const zoomed = await view(page);
    expect(zoomed.width).toBeGreaterThan(2500);
    await page.evaluate(() => (window as any).__s.v2.canvas.viewbox(0, 0, 1000, 600));
    // With nothing selected the arrows walk the keyboard focus through the notes, as before.
    await page.evaluate(() => (document.activeElement as HTMLElement)?.blur?.());
    await page.keyboard.press("ArrowRight");
    const focused = await page.evaluate(() => (document.activeElement as Element)?.getAttribute?.("data-node-id") ?? null);
    expect(focused).toBe("N00");
    await page.evaluate(() => (document.activeElement as HTMLElement)?.blur?.());
    await page.waitForTimeout(200);
    await shot(page, "editor-after-gestures");
  });

  test("pans and zooms stay inside the box, a flight is the host's own, and null restores free movement", async ({ page }) => {
    await mount(page, { frame: true });
    // The camera frames the middle of the box, then the box is set.
    const set = await page.evaluate(async (box) => {
      const s = (window as any).__s;
      const cam = s.v2.camera;
      await cam.flyTo({ bbox: { x: 1500, y: 650, width: 600, height: 360 } }, { arc: "cut" });
      const kept = cam.bounds(box);
      return { kept, own: Object.prototype.hasOwnProperty.call(s.v2.canvas, "viewbox") };
    }, BOX);
    expect(set.kept).toEqual(BOX);
    expect(set.own).toBe(true);
    await shot(page, "bounds-1-stop");

    // A long wheel pan to the right and down stops at the box's edges.
    await page.mouse.move(500, 300);
    for (let i = 0; i < 12; i += 1) await page.mouse.wheel(400, 300);
    await page.waitForTimeout(150);
    const panned = await view(page);
    expect(inside(panned)).toBe(true);
    expect(panned.x + panned.width).toBeCloseTo(BOX.x + BOX.width, 0);
    expect(panned.y + panned.height).toBeCloseTo(BOX.y + BOX.height, 0);
    await shot(page, "bounds-2-wheel-pan-stops-at-edge");

    // A drag pan with the middle button (the panzoom plugin) toward the top left stops there too.
    // (in two drags, each inside the page: WebKit sends no moves from outside it)
    for (let drag = 0; drag < 2; drag += 1) {
      await page.mouse.move(200, 100);
      await page.mouse.down({ button: "middle" });
      for (let i = 1; i <= 10; i += 1) await page.mouse.move(200 + i * 100, 100 + i * 60);
      await page.mouse.up({ button: "middle" });
    }
    await page.waitForTimeout(150);
    const dragged = await view(page);
    expect(inside(dragged)).toBe(true);
    expect(dragged.x).toBeCloseTo(BOX.x, 0);
    expect(dragged.y).toBeCloseTo(BOX.y, 0);
    await shot(page, "bounds-3-drag-pan-stops-at-corner");

    // Zooming out by Ctrl+wheel goes no further than the whole box.
    await page.mouse.move(500, 300);
    await page.keyboard.down("Control");
    for (let i = 0; i < 10; i += 1) await page.mouse.wheel(0, 300);
    await page.keyboard.up("Control");
    await page.waitForTimeout(150);
    const out = await view(page);
    // 1000×600 shows the 1400×900 box height-bound: 1500×900, centred across it.
    expect(out.height).toBeCloseTo(BOX.height, 0);
    expect(out.y).toBeCloseTo(BOX.y, 0);
    expect(out.x + out.width / 2).toBeCloseTo(BOX.x + BOX.width / 2, 0);
    await shot(page, "bounds-4-zoom-out-limit");

    // The zoom calls (the zoom slider, the bird's eye) are held the same way.
    const called = await page.evaluate(() => {
      const s = (window as any).__s;
      s.v2.canvas.zoom(0.05);
      return s.v2.canvas.viewbox();
    });
    expect(called.height).toBeCloseTo(BOX.height, 0);

    // Zooming in is free; panning while zoomed in still stops at the edge.
    await page.keyboard.down("Control");
    for (let i = 0; i < 6; i += 1) await page.mouse.wheel(0, -300);
    await page.keyboard.up("Control");
    for (let i = 0; i < 20; i += 1) await page.mouse.wheel(-400, -300);
    await page.waitForTimeout(150);
    const zin = await view(page);
    expect(zin.width).toBeLessThan(700);
    expect(zin.x).toBeCloseTo(BOX.x, 0);
    expect(zin.y).toBeCloseTo(BOX.y, 0);

    // A camera flight is the host's (the presenter moving to the next stop): it is not held.
    const flown = await page.evaluate(async () => {
      const cam = (window as any).__s.v2.camera;
      await cam.flyTo({ bbox: { x: 0, y: 0, width: 220, height: 110 } }, { duration: 200, arc: "direct" });
      return (window as any).__s.v2.canvas.viewbox();
    });
    expect(flown.x).toBeLessThan(BOX.x - 500);

    // Setting the box again brings the view inside at once.
    const again = await page.evaluate((box) => {
      (window as any).__s.v2.camera.bounds(box);
      return (window as any).__s.v2.canvas.viewbox();
    }, BOX);
    expect(inside(again)).toBe(true);

    // null: free again, and the canvas's own viewbox is back.
    const freed = await page.evaluate(() => {
      const s = (window as any).__s;
      const after = s.v2.camera.bounds(null);
      // Back to the stop's own zoom, so the pan below covers the same ground as the held one above.
      s.v2.canvas.viewbox(1500, 650, 1000, 600);
      return { after, own: Object.prototype.hasOwnProperty.call(s.v2.canvas, "viewbox") };
    });
    expect(freed.after).toBeNull();
    expect(freed.own).toBe(false);
    await page.mouse.move(500, 300);
    for (let i = 0; i < 12; i += 1) await page.mouse.wheel(400, 300);
    await page.waitForTimeout(150);
    const free = await view(page);
    expect(free.x + free.width).toBeGreaterThan(BOX.x + BOX.width + 1000);
    await shot(page, "bounds-5-null-free-again");
  });

  test("the presenter's square roll host: the screen, not the square canvas, stays inside", async ({ page }) => {
    await mount(page, { frame: true });
    const res = await page.evaluate(async (box) => {
      const s = (window as any).__s;
      const cam = s.v2.camera;
      // As livePresenter does: the canvas is the viewport's diagonal square and the screen shows its middle.
      const side = Math.ceil(Math.hypot(1000, 600)) + 4;
      cam.configure({ viewport: () => ({ w: 1000, h: 600 }), hostSide: side });
      await cam.flyTo({ bbox: { x: 1500, y: 650, width: 600, height: 360 } }, { arc: "cut" });
      cam.bounds(box);
      s.v2.canvas.viewbox(5000, 5000, side * 4, side * 4);
      const vb = s.v2.canvas.viewbox();
      const scale = side / vb.width;
      const w = 1000 / scale, h = 600 / scale;
      const cx = vb.x + vb.width / 2, cy = vb.y + vb.height / 2;
      cam.bounds(null);
      return { x: cx - w / 2, y: cy - h / 2, width: w, height: h };
    }, BOX);
    expect(res.height).toBeCloseTo(BOX.height, 0);
    expect(res.y).toBeCloseTo(BOX.y, 0);
  });
});

test.describe("arrow keys a host takes over", () => {
  test.use({ viewport: { width: 1000, height: 600 } });

  test("the host's handler gets the arrows first; false leaves them to the canvas; null gives them back", async ({ page }) => {
    await mount(page);
    await page.evaluate(() => {
      const s = (window as any).__s;
      (window as any).__keys = [];
      s.claimArrowKeys((event: KeyboardEvent) => {
        (window as any).__keys.push(event.key);
        return event.key !== "ArrowUp";
      });
      (document.activeElement as HTMLElement)?.blur?.();
    });
    const focusedId = () => page.evaluate(() => (document.activeElement as Element)?.getAttribute?.("data-node-id") ?? null);
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowLeft");
    expect(await page.evaluate(() => (window as any).__keys)).toEqual(["ArrowRight", "ArrowLeft"]);
    // Taken: the canvas did not move the keyboard focus to a note.
    expect(await focusedId()).toBeNull();

    // A selected note is not nudged while the host has the arrows.
    const before = await page.evaluate(() => {
      const s = (window as any).__s;
      const n = s.v2.nodes.one("N11");
      s.v2.selectNodes([n], false);
      return { x: n.options.x, y: n.options.y };
    });
    await page.keyboard.press("ArrowRight");
    const after = await page.evaluate(() => {
      const n = (window as any).__s.v2.nodes.one("N11");
      return { x: n.options.x, y: n.options.y };
    });
    expect(after).toEqual(before);

    // The handler says false (here for ArrowUp): the canvas does what it always does, a nudge.
    await page.keyboard.press("ArrowUp");
    const nudged = await page.evaluate(() => (window as any).__s.v2.nodes.one("N11").options.y);
    expect(nudged).toBeLessThan(before.y);

    // null: the canvas has the arrows again.
    await page.evaluate(() => {
      const s = (window as any).__s;
      s.claimArrowKeys(null);
      s.v2.clearSelection?.();
      (window as any).__keys = [];
      (document.activeElement as HTMLElement)?.blur?.();
    });
    await page.keyboard.press("ArrowRight");
    expect(await page.evaluate(() => (window as any).__keys)).toEqual([]);
    expect(await focusedId()).toBe("N00");
  });
});
