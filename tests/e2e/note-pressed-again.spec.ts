import { test, expect, type Page } from "@playwright/test";

/**
 * A note pressed again in the moment after a drag, before that drag is settled (Node.settleAfterDrag waits 10 ms), is in
 * the hand until the new press ends. The wait is held open here, so the press lands in it on any machine.
 */
async function boot(page: Page) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async () => {
    const w = window as any, div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:1000px;height:700px;position:fixed;left:0;top:0;background:#fff;z-index:99";
    document.body.append(div);
    const slate = await new w.Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    w.v = slate.v2;
    for (const [id, x, y] of [["A", 100, 100], ["B", 300, 100]]) await w.v.addNode({ id, x, y, width: 120, height: 60, text: id }).ready;
    // What settles the drag waits until the note was pressed again, and then a little longer.
    const later = window.setTimeout.bind(window), clear = window.clearTimeout.bind(window), waiting = new Map<number, () => void>();
    let last = 1e9;
    w.holdWait = () => {
      w.setTimeout = (fn: any, ms?: number, ...rest: any[]) => (ms !== 10 ? later(fn, ms, ...rest) : (waiting.set(++last, fn), last));
      w.clearTimeout = (id: any) => { if (!waiting.delete(id)) clear(id); };
    };
    w.pressedAgain = () => { w.setTimeout = later; waiting.forEach((fn, id) => later(() => waiting.delete(id) && fn(), 200)); };
  });
}

const state = (page: Page) => page.evaluate(() => {
  const w = window as any, a = w.v.nodes.one("A"), seen = (el: any) => !!el?.getBoundingClientRect().width;
  return {
    dragging: a.isDragging as boolean,
    dots: ["top", "right", "bottom", "left"].filter((side) => seen(a.connectionHandles?.[side]?.node)).length,
    selected: w.v.getSelectedNodes().map((n: any) => n.id).join(),
    at: ["A", "B"].map((id) => { const o = w.v.nodes.one(id).options; return [Math.round(o.x), Math.round(o.y)]; }),
  };
});

const grab = async (page: Page, dx: number, dy: number) => {
  const p = await page.evaluate(() => {
    const r = document.querySelector('#slateCanvas [data-node-id="A"]')!.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
  await page.mouse.move(p.x, p.y);
  await page.mouse.down();
  if (dx || dy) await page.mouse.move(p.x + dx, p.y + dy, { steps: 5 });
};

for (const { how, both, dx, dy } of [
  { how: "moved again", both: false, dx: 50, dy: 60 },
  { how: "only pressed", both: false, dx: 0, dy: 0 },
  { how: "moved again with another one selected", both: true, dx: 50, dy: 60 },
])
  test(`a note pressed right after a drag and ${how} is in the hand until it is let go`, async ({ page }) => {
    await boot(page);
    if (both) await page.evaluate(() => { const { v } = window as any; v.selectNodes([v.nodes.one("A"), v.nodes.one("B")]); });
    const start = (await state(page)).at;
    // (the hand moves in screen pixels, a note in the slate's own)
    const zoom = await page.evaluate(() => document.querySelector('#slateCanvas [data-node-id="A"] rect')!.getBoundingClientRect().width / 120);
    const moved = (x: number, y: number) => start.map(([left, top], i) => (i && !both ? [left, top] : [Math.round(left + x / zoom), Math.round(top + y / zoom)]));
    await page.evaluate(() => (window as any).holdWait());
    await grab(page, 60, 80);
    await page.mouse.up();
    expect((await state(page)).dragging, "the first drag is not settled yet").toBe(true);

    await grab(page, dx, dy);
    await page.evaluate(() => (window as any).pressedAgain());
    await page.waitForTimeout(500);
    expect((await state(page)).dragging).toBe(true);
    if (dx) expect((await state(page)).dots).toBe(0);

    await page.mouse.up();
    await expect.poll(() => state(page)).toEqual({ dragging: false, dots: both ? expect.any(Number) : 4, selected: both ? "A,B" : "A", at: moved(60 + dx, 80 + dy) });
  });
