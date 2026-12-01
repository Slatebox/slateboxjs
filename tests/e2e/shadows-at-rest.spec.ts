import { test, expect } from "@playwright/test";

// Many shadowed shapes (a large board's cards, a slate of sticky notes) repaint every frame of a pan: their shadows are set
// aside while the view moves and come back when it rests (PanZoom.viewMoving, SHADOWS_REST_FROM 40). A slate with fewer
// keeps them throughout.
const filterOf = (page: any, id: string) => page.evaluate((nodeId: string) => {
  const shape = document.querySelector(`[data-node-id="${nodeId}"] [filter]`) as SVGElement | null;
  return shape ? getComputedStyle(shape).filter : null;
}, id);

async function slateWith(page: any, count: number) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).SlateboxJS);
  await page.evaluate(async (n: number) => {
    const s = (window as any).SlateboxJS("#app", { viewPort: { originalWidth: 1200, originalHeight: 800 } });
    (window as any).slate = s;
    const made = [];
    for (let i = 0; i < n; i++) made.push(s.addNode({ x: (i % 10) * 140, y: Math.floor(i / 10) * 100, width: 120, height: 80, text: "Deal " + i, id: "d" + i,
      filters: { vect: "dropShadow" } }));
    await Promise.all(made.map((node: any) => node.ready));
  }, count);
  await page.waitForFunction((n: number) => document.querySelectorAll('#app svg [filter*="drop-shadow"]').length >= n, count);
}
const wheel = (page: any) => page.evaluate(() => {
  document.querySelector("#app svg")!.dispatchEvent(new WheelEvent("wheel", { deltaY: 60, deltaX: 20, clientX: 600, clientY: 350, bubbles: true, cancelable: true }));
});

test("40 shadowed notes: the shadows rest while a wheel pans the view, and come back after", async ({ page }) => {
  await slateWith(page, 40);
  expect(await filterOf(page, "d0")).toContain("drop-shadow");
  await wheel(page);
  expect(await page.evaluate(() => document.querySelector("#app svg")!.hasAttribute("data-sb-moving"))).toBe(true);
  expect(await filterOf(page, "d0")).toBe("none");
  await page.waitForTimeout(400);
  expect(await page.evaluate(() => document.querySelector("#app svg")!.hasAttribute("data-sb-moving"))).toBe(false);
  expect(await filterOf(page, "d0")).toContain("drop-shadow");
  // A picture taken keeps the shadows, whenever it is taken.
  await wheel(page);
  const svg = await page.evaluate(() => {
    const s = (window as any).slate, ex = (window as any).Export;
    return ex?.exportSVG ? ex.exportSVG(s) : s.exportSVG();
  });
  expect(typeof svg).toBe("string");
  // (Its rule lives in the page, not in the picture, so the shadows show in it.)
  expect(svg).toContain("drop-shadow");
});

test("a few shadowed notes keep their shadows while the view moves", async ({ page }) => {
  await slateWith(page, 6);
  await wheel(page);
  expect(await page.evaluate(() => document.querySelector("#app svg")!.hasAttribute("data-sb-moving"))).toBe(false);
  expect(await filterOf(page, "d0")).toContain("drop-shadow");
});
