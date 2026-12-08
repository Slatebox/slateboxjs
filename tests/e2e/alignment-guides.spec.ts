import { test, expect, type Page } from "@playwright/test";

// Alignment guides (core/alignGuides.ts, fetched on a note's first drag): a note dragged near another's edge shows a
// dashed guide and snaps to it; let go, the guides are gone; on a view-only slate there are none (the note does not
// move either).
async function setup(page: Page, readOnly = false, snapToObjects = true) {
  await page.goto("/test.html");
  await page.evaluate(async ([readOnly, snapToObjects]) => {
    const { Slate } = await import("/src/index.ts");
    const host = document.createElement("div");
    host.id = "slateCanvas";
    host.style.cssText = "width:800px;height:600px;position:fixed;top:0;left:0;background:#fff";
    document.body.replaceChildren(host);
    const board = new Slate(host, {
      viewPort: { originalWidth: 800, originalHeight: 600, snapToObjects },
      showBirdsEye: false,
      showZoom: false,
      events: { isReadOnly: () => readOnly },
    });
    (window as any).__board = board;
    const a = board.addNode({ id: "A", x: 100, y: 100, width: 100, height: 60, text: "A" });
    const b = board.addNode({ id: "B", x: 300, y: 300, width: 100, height: 60, text: "B" });
    await Promise.all([a.ready, b.ready]);
  }, [readOnly, snapToObjects] as const);
  return page.evaluate(() => {
    const board = (window as any).__board;
    const r = (document.querySelector('#slateCanvas [data-node-id="B"]') as SVGGraphicsElement).getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2, zoom: board.getZoom() as number };
  });
}

/** Drag B's middle to (x, y) on screen in uneven steps (svg.draggable drops a move that repeats the last one exactly). */
async function dragTo(page: Page, from: { x: number; y: number }, dx: number) {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.waitForTimeout(60);
  for (const f of [0.1, 0.25, 0.45, 0.7, 0.85, 0.93, 0.97, 1]) {
    await page.mouse.move(from.x + dx * f, from.y);
    await page.waitForTimeout(30);
  }
}

const bx = (page: Page) => page.evaluate(() => (window as any).__board.nodes.one("B").options.x as number);

const guides = (page: Page) =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll("#slateCanvas [data-sb-guide]"))
      .filter((el) => el.getAttribute("display") !== "none")
      .map((el) => ({
        x1: Number(el.getAttribute("x1")),
        x2: Number(el.getAttribute("x2")),
        dash: el.getAttribute("stroke-dasharray"),
        width: Number(el.getAttribute("stroke-width")),
      }))
  );

test.describe("alignment guides", () => {
  test("a note dragged near another's left edge shows a dashed guide and snaps; release clears it", async ({ page }) => {
    const c = await setup(page);
    // B's left goes from 300 to 2 screen pixels right of A's left (100): inside the 6 px reach.
    const dx = (100 + 2 / c.zoom - 300) * c.zoom;
    await dragTo(page, c, dx);
    // The guides' chunk is fetched on the first drag: once it has arrived, a little more travel shows them.
    await page.waitForTimeout(150);
    await page.mouse.move(c.x + dx + 1, c.y);
    await page.waitForTimeout(30);
    await page.mouse.move(c.x + dx - 0.5, c.y);
    await page.waitForTimeout(30);
    await page.mouse.move(c.x + dx, c.y);
    await page.waitForTimeout(50);

    const during = await guides(page);
    expect(during.length).toBeGreaterThan(0);
    const vertical = during.find((g) => g.x1 === g.x2 && Math.abs(g.x1 - 100) < 0.01);
    expect(vertical).toBeTruthy();
    expect(vertical!.dash).toBeTruthy();
    // One screen pixel wide at any zoom.
    expect(vertical!.width * c.zoom).toBeCloseTo(1, 5);
    expect(await bx(page)).toBe(100);

    await page.mouse.up();
    await page.waitForTimeout(300);
    expect(await page.locator("#slateCanvas [data-sb-guides]").count()).toBe(0);
    expect(await bx(page)).toBe(100);
  });

  test("with snap to objects off (agent-built slates), a guide still shows near another's edge, without a snap", async ({ page }) => {
    const c = await setup(page, false, false);
    // 3 screen pixels right of A's left: never exactly aligned, but within reach.
    const dx = (100 + 3 / c.zoom - 300) * c.zoom;
    await dragTo(page, c, dx);
    await page.waitForTimeout(150);
    await page.mouse.move(c.x + dx + 1, c.y);
    await page.waitForTimeout(30);
    await page.mouse.move(c.x + dx, c.y);
    await page.waitForTimeout(50);

    const during = await guides(page);
    expect(during.find((g) => g.x1 === g.x2 && Math.abs(g.x1 - 100) < 0.01)).toBeTruthy();
    // Not pulled over: B stays where the pointer put it.
    expect(Math.abs((await bx(page)) - 100)).toBeGreaterThan(1);

    await page.mouse.up();
    await page.waitForTimeout(300);
    expect(await page.locator("#slateCanvas [data-sb-guides]").count()).toBe(0);
  });

  test("a view-only slate shows no guides (and the note stays put)", async ({ page }) => {
    const c = await setup(page, true);
    const dx = (100 + 2 / c.zoom - 300) * c.zoom;
    await dragTo(page, c, dx);
    await page.waitForTimeout(200);
    expect(await page.locator("#slateCanvas [data-sb-guide]").count()).toBe(0);
    await page.mouse.up();
    await page.waitForTimeout(200);
    expect(await bx(page)).toBe(300);
  });
});
