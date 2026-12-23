import { expect, test, type Page } from "@playwright/test";

// A note's plug dots are made when it first shows them, under the ends of the lines: an end that has the keyboard keeps
// it, and the ends of the slate's lines are not drawn again for it.
async function boot(page: Page) {
  await page.setViewportSize({ width: 1000, height: 700 });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async () => {
    const w = window as any, host = document.createElement("div");
    host.id = "slateCanvas";
    host.style.cssText = "width:1000px;height:700px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(host);
    w.slate = (await new w.Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init()).v2;
    for (const [id, x, y] of [["A", 80, 80], ["B", 460, 80], ["C", 80, 400], ["D", 460, 400]]) await w.slate.addNode({ id, x, y, width: 160, height: 100, text: id }).ready;
    w.slate.getNode("A").relationships.addAssociation(w.slate.getNode("B"), { id: "A->B" });
    await new Promise((r) => setTimeout(r, 400));
  });
}

test("an end that has the keyboard keeps it while the mouse crosses notes that never showed their dots", async ({ page }) => {
  await boot(page);
  await page.evaluate(() => {
    const w = window as any, ends = w.slate.markersContainer.node as SVGGElement;
    const end = (ends.querySelector("[tabindex]") ?? ends.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "g"))) as SVGElement;
    end.setAttribute("tabindex", "0");
    end.focus();
    w.end = end;
    w.moved = 0;
    new MutationObserver((list) => { for (const m of list) for (const n of m.removedNodes) if (n === ends) w.moved++; }).observe(ends.parentNode!, { childList: true });
  });
  expect(await page.evaluate(() => document.activeElement === (window as any).end)).toBe(true);
  for (const id of ["C", "D"]) {
    const at = await page.evaluate((id) => { const r = (window as any).slate.getNode(id).svgGroup.node.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, id);
    await page.mouse.move(at.x, at.y, { steps: 4 });
    await page.waitForTimeout(150);
    expect(await page.evaluate((id) => (window as any).slate.getNode(id).connectionHandlesVisible, id), `${id} shows its dots`).toBe(true);
    expect(await page.evaluate(() => document.activeElement === (window as any).end), `after ${id}`).toBe(true);
  }
  const seen = await page.evaluate(() => {
    const w = window as any, dots = w.slate.getNode("D").connectionHandles.container.node as Node;
    return { moved: w.moved, endsOver: !!(dots.compareDocumentPosition(w.slate.markersContainer.node) & 4) };
  });
  expect(seen).toEqual({ moved: 0, endsOver: true });
});
