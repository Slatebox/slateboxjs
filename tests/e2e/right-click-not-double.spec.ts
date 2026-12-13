import { test, expect, type Page } from "@playwright/test";

// A right click is not a click: a left click then a right click on the same note, quickly, used to count as a
// double click and open the note's text editor (Node.ts setupSelectionBehavior took any mouse button). Now only
// the primary button counts, the right click opens the context menu, and the note still drags afterwards.
async function bootNote(page: Page) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async () => {
    const sb = (window as any).Slatebox;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:700px;height:500px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    const A = s.nodes.add(new sb.node({ id: "A", xPos: 120, yPos: 120, width: 160, height: 80, text: "Note" }));
    await new Promise((r) => setTimeout(r, 300));
    (window as any).__A = A.v2;
  });
}

const center = (page: Page) =>
  page.evaluate(() => {
    const r = (document.querySelector('#slateCanvas [data-node-id="A"]') as SVGGraphicsElement).getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });

test.describe("a right click never counts toward a double click", () => {
  test("left click, then right click within 200 ms: no editor, the menu opens, and the note still drags", async ({ page }) => {
    await bootNote(page);
    const c = await center(page);
    const started = Date.now();
    await page.mouse.click(c.x, c.y);
    await page.mouse.click(c.x, c.y, { button: "right" });
    expect(Date.now() - started).toBeLessThan(200);
    // Give a would-be double click time to open its editor.
    await page.waitForTimeout(300);
    await expect(page.locator(".sb-inline-editor")).toHaveCount(0);
    await expect(page.locator(".sb-context-menu")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.mouse.click(600, 450);
    await expect(page.locator(".sb-context-menu")).toHaveCount(0);

    // The note still drags 80 px.
    const before = await page.evaluate(() => ({ x: (window as any).__A.options.x, y: (window as any).__A.options.y }));
    const from = await center(page);
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    for (let step = 1; step <= 8; step++) await page.mouse.move(from.x + step * 10, from.y);
    await page.mouse.up();
    await expect
      .poll(() => page.evaluate(() => (window as any).__A.options.x))
      .toBeGreaterThan(before.x + 60);
    const after = await page.evaluate(() => ({ x: (window as any).__A.options.x, y: (window as any).__A.options.y }));
    expect(Math.abs(after.x - before.x - 80)).toBeLessThan(20);
    expect(Math.abs(after.y - before.y)).toBeLessThan(5);
    await expect(page.locator(".sb-inline-editor")).toHaveCount(0);
  });

  test("right click, then left click within 200 ms: no editor", async ({ page }) => {
    await bootNote(page);
    const c = await center(page);
    await page.mouse.click(c.x, c.y, { button: "right" });
    await page.mouse.click(c.x, c.y);
    await page.waitForTimeout(300);
    await expect(page.locator(".sb-inline-editor")).toHaveCount(0);
  });

  // A Mac's Control-click is its right click: the browser reports button 0 with ctrlKey, on press and on release.
  test("on a Mac, left click then Control-click within 200 ms: no editor", async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(Navigator.prototype, "platform", { configurable: true, get: () => "MacIntel" });
    });
    await bootNote(page);
    const c = await center(page);
    const started = Date.now();
    await page.mouse.click(c.x, c.y);
    await page.keyboard.down("Control");
    await page.mouse.click(c.x, c.y);
    await page.keyboard.up("Control");
    expect(Date.now() - started).toBeLessThan(200);
    await page.waitForTimeout(300);
    await expect(page.locator(".sb-inline-editor")).toHaveCount(0);
    // Then a plain click: still no editor (the Control-click was not the first click of a pair). Wait past the
    // double-click window first, so the first click above cannot pair with it.
    await page.waitForTimeout(500);
    await page.keyboard.down("Control");
    await page.mouse.click(c.x, c.y);
    await page.keyboard.up("Control");
    await page.mouse.click(c.x, c.y);
    await page.waitForTimeout(300);
    await expect(page.locator(".sb-inline-editor")).toHaveCount(0);
  });

  test("two left clicks still open the editor", async ({ page }) => {
    await bootNote(page);
    const c = await center(page);
    await page.mouse.click(c.x, c.y);
    await page.mouse.click(c.x, c.y);
    await expect(page.locator(".sb-inline-editor")).toBeVisible();
  });
});
