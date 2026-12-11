import { test, expect, type Page, type Browser } from "@playwright/test";
import { needsRelay } from "./relay.shared";

// The view cull in an EDITOR (core/viewCull.ts editor: true, keyboard: 'hold'; the app turns it on behind
// Meteor.settings.public.editorViewCull). A 400-note slate at 1440 in Chromium, the cull on, each editor path that
// measures the page checked against what the slate's model says (or against the same path with the cull off):
// connectors to set-aside notes (line plugs), a mouse drag of a note with a line to a set-aside note, a collaborator's
// text change on a set-aside note, a selection reaching off screen (drag, rotate, resize, align, distribute), undo and
// redo, export, Tab, and the rest invariant (everything in the view is laid out after each gesture).

const CULLED = "data-sb-culled";
const COLS = 25, GX = 300, GY = 180, W = 160, H = 80;
test.use({ viewport: { width: 1440, height: 900 } });

async function bigSlate(page: Page, { n = 400, cull = true, collab = null as null | { room: string; name: string } } = {}) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async ({ n, cull, collab, COLS, GX, GY, W, H }) => {
    const sb = (window as any).Slatebox;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:1440px;height:900px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const events: any = collab ? {
      onInitCollaboration: async () => ({ websocketUrl: "ws://localhost:1234", websocketParams: {}, userName: collab.name, color: "#3366ff" }),
    } : {};
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: Boolean(collab), ...(collab ? { id: collab.room } : {}) }, events).init();
    (window as any).slate = s;
    const v2 = s.v2;
    if (collab) v2.beginRemoteApply?.();
    for (let i = 0; i < n; i++) {
      v2.addNode({ id: `n${i}`, x: (i % COLS) * GX, y: Math.floor(i / COLS) * GY, width: W, height: H, text: `Note ${i}` });
    }
    await new Promise((r) => setTimeout(r, 600));
    const one = (id: string) => v2.nodes.one(id);
    one("n0").relationships.addAssociation(one("n24"));
    one("n1").relationships.addAssociation(one(`n${n - 1}`));
    one("n26").relationships.addAssociation(one("n27"));
    if (collab) v2.endRemoteApply?.();
    await new Promise((r) => setTimeout(r, 400));
    v2.canvas.viewbox(0, 0, 1440, 900);
    if (cull) await v2.viewCull.enable({ editor: true, keyboard: "hold" });
  }, { n, cull, collab, COLS, GX, GY, W, H });
  if (collab) {
    await page.waitForFunction(() => (window as any).slate.v2.collab.isCollabConnected(), undefined, { timeout: 20_000 });
  }
}

const culledIds = (page: Page) => page.evaluate((C) =>
  Array.from(document.querySelectorAll(`#slateCanvas [data-node-id][${C}]`)).map((g) => g.getAttribute("data-node-id")), CULLED);

/** The last point of the line from `a` to `b`, and `b`'s model box. */
const lineEnd = (page: Page, a: string, b: string) => page.evaluate(([a, b]) => {
  const v2 = (window as any).slate.v2;
  const host = document.querySelector(`#slateCanvas [data-source-node-id="${a}"][data-target-node-id="${b}"]`);
  const path = (host?.matches('path[connectortype="default"]') ? host : host?.querySelector('path[connectortype="default"]'))
    ?? Array.from(document.querySelectorAll('#slateCanvas path[connectortype="default"]')).find((p) =>
      p.closest(`[data-source-node-id="${a}"]`) || p.getAttribute("data-source-node-id") === a);
  const nums = (path?.getAttribute("d") || "").match(/-?\d+(\.\d+)?(e-?\d+)?/g)?.map(Number) ?? [];
  const o = v2.nodes.one(b).options;
  return { end: { x: nums[nums.length - 2], y: nums[nums.length - 1] }, box: { x: o.x, y: o.y, w: o.width, h: o.height }, d: path?.getAttribute("d") ?? null };
}, [a, b]);

// A line stops short of its note by its arrow's gap (15 at the default width).
const onBox = (r: { end: { x: number; y: number }; box: { x: number; y: number; w: number; h: number } }, pad = 20) =>
  r.end.x >= r.box.x - pad && r.end.x <= r.box.x + r.box.w + pad && r.end.y >= r.box.y - pad && r.end.y <= r.box.y + r.box.h + pad;

/**
 * The lines' ends as drawn with the cull on, then drawn again with every note laid out (the cull off, each line's
 * notes told they moved): the largest gap between the two, in slate units.
 */
async function gapToLaidOut(page: Page, pairs: [string, string][]) {
  const on = [] as { x: number; y: number }[];
  for (const [a, b] of pairs) on.push((await lineEnd(page, a, b)).end);
  await page.evaluate((pairs) => {
    const v2 = (window as any).slate.v2;
    v2.viewCull.disable();
    for (const [a, b] of pairs) { v2.nodes.one(a).svgGroup.fire("dragmove"); v2.nodes.one(b).svgGroup.fire("dragmove"); }
  }, pairs);
  let gap = 0;
  for (let i = 0; i < pairs.length; i++) {
    const off = (await lineEnd(page, pairs[i][0], pairs[i][1])).end;
    gap = Math.max(gap, Math.hypot(off.x - on[i].x, off.y - on[i].y));
  }
  return gap;
}

/** Every note whose model box meets the view is laid out (not set aside, a nonzero box): what the pointer can reach. */
const viewWhole = (page: Page) => page.evaluate((C) => {
  const v2 = (window as any).slate.v2;
  const vb = v2.canvas.viewbox();
  const bad: string[] = [];
  for (const n of v2.nodes.allNodes) {
    const o = n.options;
    const meets = o.x < vb.x + vb.width && o.x + o.width > vb.x && o.y < vb.y + vb.height && o.y + o.height > vb.y;
    if (!meets) continue;
    const g = n.svgGroup.node as SVGGElement;
    if (g.hasAttribute(C) || !(g.getBoundingClientRect().width > 0)) bad.push(o.id);
  }
  return bad;
}, CULLED);

test.describe("view cull in an editor (400 notes, 1440)", () => {
  test("is on, sets aside most of the slate, and the view is whole", async ({ page }) => {
    await bigSlate(page);
    const culled = await culledIds(page);
    expect(culled.length).toBeGreaterThan(300);
    expect(await viewWhole(page)).toEqual([]);
  });

  test("line plugs: a line to a set-aside note ends on that note, after a mouse drag of its other end", async ({ page }) => {
    await bigSlate(page);
    expect(await culledIds(page)).toContain("n24");
    expect(await culledIds(page)).toContain("n399");
    const box = await page.locator('#slateCanvas [data-node-id="n0"]').boundingBox();
    await page.mouse.move(box!.x + 40, box!.y + 40);
    await page.mouse.down();
    for (let i = 1; i <= 12; i++) await page.mouse.move(box!.x + 40 + i * 20, box!.y + 40 + i * 12);
    await page.mouse.up();
    await page.waitForTimeout(150);
    const moved = await page.evaluate(() => (window as any).slate.v2.nodes.one("n0").options.x);
    expect(moved).toBeGreaterThan(150);
    expect(await culledIds(page)).toContain("n24"); // still set aside: measured through the cull, not shown for it
    const far = await lineEnd(page, "n0", "n24");
    expect(far.d).toBeTruthy();
    expect(onBox(far), JSON.stringify(far)).toBe(true);
    expect(await viewWhole(page)).toEqual([]);
    // The same line drawn with every note laid out ends at the same place.
    expect(await gapToLaidOut(page, [["n0", "n24"], ["n1", "n399"]])).toBeLessThan(1);
  });

  test("a line drawn to a set-aside note (connect from the API) ends on its box", async ({ page }) => {
    await bigSlate(page);
    await page.evaluate(() => {
      const v2 = (window as any).slate.v2;
      v2.nodes.one("n2").relationships.addAssociation(v2.nodes.one("n380"));
    });
    await page.waitForTimeout(100);
    expect(await culledIds(page)).toContain("n380");
    expect(onBox(await lineEnd(page, "n2", "n380"))).toBe(true);
  });

  test("selection reaching off screen: held laid out through drag, rotate, resize, align and distribute", async ({ page }) => {
    await bigSlate(page);
    await page.evaluate(() => {
      const v2 = (window as any).slate.v2;
      v2.selectNodes(["n0", "n24", "n399"].map((id) => v2.nodes.one(id)), false);
    });
    await page.waitForTimeout(350);
    const held = await culledIds(page);
    expect(held).not.toContain("n24");
    expect(held).not.toContain("n399");
    // Rotate and resize a held note off screen: its line follows its real box.
    await page.evaluate(() => {
      const v2 = (window as any).slate.v2;
      v2.nodes.one("n24").setRotation(30);
      v2.nodes.one("n399").setSize(240, 120);
    });
    await page.waitForTimeout(300);
    const rot = await page.evaluate(() => {
      const g = (window as any).slate.v2.nodes.one("n24").svgGroup.node as SVGGElement;
      return { culled: g.hasAttribute("data-sb-culled"), w: g.getBoundingClientRect().width };
    });
    expect(rot.culled).toBe(false);
    expect(rot.w).toBeGreaterThan(0);
    // Align and distribute (the model's boxes; the held notes move laid out).
    const aligned = await page.evaluate(() => {
      const v2 = (window as any).slate.v2;
      v2.alignNodes("top");
      v2.distributeNodes("horizontal");
      return ["n0", "n399"].map((id) => Math.round(v2.nodes.one(id).options.y)); // n24 is rotated: its top is a corner
    });
    expect(aligned[0]).toBe(aligned[1]);
    // A drag of the selection by the mouse, from the note on screen: every frame refreshes the index.
    const box = await page.locator('#slateCanvas [data-node-id="n0"]').boundingBox();
    await page.mouse.move(box!.x + 30, box!.y + 30);
    await page.mouse.down();
    for (let i = 1; i <= 10; i++) await page.mouse.move(box!.x + 30 + i * 15, box!.y + 30 + i * 25);
    const during = await culledIds(page);
    await page.mouse.up();
    expect(during).not.toContain("n24");
    expect(during).not.toContain("n399");
    await page.waitForTimeout(150);
    expect(await viewWhole(page)).toEqual([]);
    // Let go of the selection: the far notes are set aside again.
    await page.evaluate(() => (window as any).slate.v2.selectNodes([], false));
    await page.waitForTimeout(350);
    const after = await culledIds(page);
    expect(after.length).toBeGreaterThan(300);
    expect(after).toContain("n24");
    // The rotated, resized, moved notes' lines end where they end with every note laid out.
    expect(await gapToLaidOut(page, [["n0", "n24"], ["n1", "n399"]])).toBeLessThan(1);
  });

  test("marquee: a drag over empty canvas selects the notes in it, the view stays whole", async ({ page }) => {
    await bigSlate(page);
    // An empty spot between rows.
    await page.keyboard.down("Shift");
    await page.mouse.move(5, 170);
    await page.mouse.down();
    for (let i = 1; i <= 10; i++) await page.mouse.move(5 + i * 75, 170 + i * 20);
    await page.mouse.up();
    await page.keyboard.up("Shift");
    await page.waitForTimeout(200);
    expect(await viewWhole(page)).toEqual([]);
    const cull = await page.evaluate(() => (window as any).slate.v2.viewCull.enabled());
    expect(cull).toBe(true);
  });

  test("undo and redo of a move into and out of the view: the note shows where it lands", async ({ page }) => {
    await bigSlate(page);
    expect(await culledIds(page)).toContain("n24");
    await page.evaluate(() => {
      const v2 = (window as any).slate.v2;
      v2.alignNodes("left", [v2.nodes.one("n0"), v2.nodes.one("n24")]);
    });
    await page.waitForTimeout(400);
    expect(await culledIds(page)).not.toContain("n24"); // moved into view: shown
    await page.evaluate(() => (window as any).slate.v2.undo());
    await page.evaluate(() => (window as any).slate.v2.undoRedo?.whenRestored?.());
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => Math.round((window as any).slate.v2.nodes.one("n24").options.x))).toBe(24 * 300);
    expect(await culledIds(page)).toContain("n24");
    await page.evaluate(() => (window as any).slate.v2.redo());
    await page.evaluate(() => (window as any).slate.v2.undoRedo?.whenRestored?.());
    await page.waitForTimeout(400);
    expect(await culledIds(page)).not.toContain("n24");
    expect(await viewWhole(page)).toEqual([]);
  });

  test("export: every note and line, no culled attribute, the same as with the cull off", async ({ page }) => {
    await bigSlate(page);
    const on = await page.evaluate(() => {
      const ex = (window as any).Export;
      return ex?.exportSVG ? ex.exportSVG((window as any).slate.v2) : (window as any).slate.v2.exportSVG();
    });
    expect((on.match(/data-node-id="/g) || []).length).toBe(400);
    expect(on).not.toContain("data-sb-culled");
    await page.evaluate(() => (window as any).slate.v2.viewCull.disable());
    const off = await page.evaluate(() => {
      const ex = (window as any).Export;
      return ex?.exportSVG ? ex.exportSVG((window as any).slate.v2) : (window as any).slate.v2.exportSVG();
    });
    expect(on.length).toBe(off.length);
  });

  test("Tab: the cull stays on, the next note is laid out and focused, and held while it has focus", async ({ page }) => {
    await bigSlate(page);
    const culled = await culledIds(page);
    // The last note in DOM order still laid out, followed by a set-aside one.
    const from = await page.evaluate((C) => {
      const gs = Array.from(document.querySelectorAll("#slateCanvas g[data-node-id]"));
      const i = gs.findIndex((g, k) => !g.hasAttribute(C) && gs[k + 1]?.hasAttribute(C));
      return [gs[i].getAttribute("data-node-id"), gs[i + 1].getAttribute("data-node-id")];
    }, CULLED);
    expect(culled).toContain(from[1]);
    await page.evaluate((id) => (document.querySelector(`#slateCanvas g[data-node-id="${id}"]`) as any).focus(), from[0]);
    await page.keyboard.press("Tab");
    await page.waitForTimeout(100);
    const now = await page.evaluate(() => (document.activeElement as Element)?.closest?.("[data-node-id]")?.getAttribute("data-node-id"));
    expect(now).toBe(from[1]);
    expect(await page.evaluate(() => (window as any).slate.v2.viewCull.enabled())).toBe(true);
    expect(await culledIds(page)).not.toContain(from[1]);
    // Pan away: still held while focused.
    await page.evaluate(() => (window as any).slate.v2.canvas.viewbox(40000, 40000, 1440, 900));
    await page.waitForTimeout(50);
    expect(await culledIds(page)).not.toContain(from[1]);
  });
});

test.describe("view cull in an editor with a collaborator", () => {
  test.beforeEach(async () => { await needsRelay("ws://localhost:1234") });
  async function client(browser: Browser, room: string, name: string, cull: boolean) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await bigSlate(page, { cull, collab: { room, name } });
    return { context, page };
  }

  test("a collaborator's text change and move on a set-aside note: fitted and placed as laid out", async ({ browser }) => {
    test.setTimeout(120_000);
    const room = `cull-room-${Math.random().toString(36).slice(2)}`;
    const a = await client(browser, room, "Cull A", true);
    const b = await client(browser, room, "Cull B", false);
    try {
      expect(await culledIds(a.page)).toContain("n300");
      const long = "A much longer label that has to wrap over several lines inside the note";
      await b.page.evaluate((t) => (window as any).slate.v2.nodes.one("n300").setText(t), long);
      await a.page.waitForFunction((t) => (window as any).slate.v2.nodes.one("n300").options.text === t, long, { timeout: 15_000 });
      await a.page.waitForTimeout(300);
      const fit = (p: Page) => p.evaluate(() => {
        const n = (window as any).slate.v2.nodes.one("n300");
        return { lines: n.svgGroup.node.querySelectorAll("tspan").length, h: Math.round(n.options.height) };
      });
      const [fa, fb] = [await fit(a.page), await fit(b.page)];
      expect(fa.lines).toBeGreaterThan(1);
      expect(fa).toEqual(fb);
      expect(await culledIds(a.page)).toContain("n300");
      // B moves a set-aside note into A's view: A shows it there (index refreshed on the remote change).
      await b.page.evaluate(() => {
        const v2 = (window as any).slate.v2;
        v2.alignNodes("left", [v2.nodes.one("n0"), v2.nodes.one("n24")]);
      });
      await a.page.waitForFunction(() => Math.round((window as any).slate.v2.nodes.one("n24").options.x) === 0, undefined, { timeout: 15_000 });
      await a.page.bringToFront();
      // Shown within a poll of the cull (250 ms; a background tab's timers run once a second, and it catches up as it
      // shows): wait for it rather than a fixed time.
      await a.page.waitForFunction(() => !(window as any).slate.v2.nodes.one("n24").svgGroup.node.hasAttribute("data-sb-culled"), undefined, { timeout: 3000 });
      expect(await culledIds(a.page)).not.toContain("n24");
      expect(await viewWhole(a.page)).toEqual([]);
    } finally {
      await a.context.close();
      await b.context.close();
    }
  });
});
