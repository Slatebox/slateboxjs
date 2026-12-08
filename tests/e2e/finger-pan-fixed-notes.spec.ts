import { test, expect, Page } from "@playwright/test";

// One finger pans the slate from a note that never moves (locked, or drawn with allowDrag off), as it does
// from empty canvas. A course stop is art baked in as such notes, so on a phone a finger nearly always
// lands on one: the slate did not move under it (TEST, 2026-12-08), though the course player paused its
// path for the pan it saw. A note that moves still moves under the finger, and the canvas still pans.
test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
// Real touch input comes through Chromium (CDP Input.dispatchTouchEvent); other engines have no such channel.
test.skip(({ browserName }) => browserName !== "chromium", "Uses Chromium device input for real touch events");

async function boot(page: Page) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async () => {
    const sb = (window as any).Slatebox;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:390px;height:844px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    (window as any).__s = s;
    s.nodes.add(new sb.node({ id: "ART", xPos: 40, yPos: 120, width: 300, height: 200, text: "Course art", allowDrag: false }));
    s.nodes.add(new sb.node({ id: "LOCK", xPos: 40, yPos: 360, width: 300, height: 120, text: "Locked", isLocked: true }));
    s.nodes.add(new sb.node({ id: "FREE", xPos: 40, yPos: 520, width: 300, height: 120, text: "Free" }));
    await new Promise((r) => setTimeout(r, 300));
  });
}

async function fingerDrag(page: Page, x: number, y: number, dx: number, dy: number) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
  for (let k = 1; k <= 10; k++) {
    await page.waitForTimeout(16);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + (dx * k) / 10, y: y + (dy * k) / 10 }] });
  }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await cdp.detach();
  await page.waitForTimeout(300);
}

const view = (page: Page) => page.evaluate(() => { const vb = (window as any).__s.v2.canvas.viewbox(); return { x: vb.x, y: vb.y } });
const rectOf = (page: Page, id: string) =>
  page.evaluate((id) => {
    const r = document.querySelector(`#slateCanvas [data-node-id="${id}"]`)!.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  }, id);
const worldX = (page: Page, id: string) => page.evaluate((id) => (window as any).__s.v2.nodes.one(id).options.x ?? (window as any).__s.v2.nodes.one(id).options.xPos, id);

test.describe("one finger pans from a note that never moves", () => {
  for (const id of ["ART", "LOCK"]) {
    test(`a drag that starts on ${id} pans the slate, and ${id} stays where it is`, async ({ page }) => {
      await boot(page);
      const at = await rectOf(page, id);
      const before = await view(page), x0 = await worldX(page, id);
      await fingerDrag(page, at.x, at.y, -100, -60);
      const after = await view(page);
      expect(after.x - before.x).toBeGreaterThan(20);
      expect(after.y - before.y).toBeGreaterThan(10);
      expect(await worldX(page, id)).toBe(x0);
    });
  }

  test("a drag on a note that moves still moves the note, not the slate", async ({ page }) => {
    await boot(page);
    const at = await rectOf(page, "FREE");
    const before = await view(page), x0 = await worldX(page, "FREE");
    await fingerDrag(page, at.x, at.y, -80, 0);
    const after = await view(page);
    expect(Math.abs(after.x - before.x)).toBeLessThan(1);
    expect(Math.abs((await worldX(page, "FREE")) - x0)).toBeGreaterThan(20);
  });

  test("a tap on a note that never moves is still a tap (selects it, no pan)", async ({ page }) => {
    await boot(page);
    const at = await rectOf(page, "ART");
    const before = await view(page);
    await page.touchscreen.tap(at.x, at.y);
    await page.waitForTimeout(300);
    expect(await view(page)).toEqual(before);
    expect(await page.evaluate(() => (window as any).__s.v2.getSelectedNodes().map((n: any) => n.id))).toEqual(["ART"]);
  });

  test("a drag on empty canvas still pans", async ({ page }) => {
    await boot(page);
    const before = await view(page);
    await fingerDrag(page, 380, 820, -100, -60);
    expect((await view(page)).x - before.x).toBeGreaterThan(20);
  });
});
