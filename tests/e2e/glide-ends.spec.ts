import { test, expect, type Page } from "@playwright/test";

// A note may be moved again while it glides: by a teammate, another layout, an arrow key or a hand. The newest move
// wins, and everyone who waited for the note is told once.
async function open(page: Page) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async () => {
    const w = window as any, div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:1000px;height:700px;position:fixed;left:0;top:0;background:#fff;z-index:99";
    document.body.append(div);
    const slate = await new w.Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    w.v = slate.v2;
    for (const [id, x] of [["A", 100], ["B", 300]]) slate.nodes.add(new w.Slatebox.node({ id, xPos: x, yPos: 100, width: 120, height: 60, text: id }));
    w.told = [];
    w.at = (id: string) => { const o = w.v.nodes.one(id).options; return [Math.round(o.x), Math.round(o.y)]; };
    w.glides = (id: string) => Boolean(w.v.nodes.one(id)._glide);
    // Resolves once the note is drawn 15 or more from where its glide began.
    w.onTheWay = (id: string) => new Promise<void>((resolve) => requestAnimationFrame(() => {
      const [x, y] = w.at(id);
      const look = () => { const [nx, ny] = w.at(id); if (Math.hypot(nx - x, ny - y) > 15) resolve(); else requestAnimationFrame(look); };
      look();
    }));
  });
}
/** Presses at `at`, which must hit note A, still gliding there (or at rest): it goes on gliding while the hand comes to it. */
async function press(page: Page, at: { x: number; y: number }, gliding = true) {
  await page.evaluate(() => window.addEventListener("pointerdown", (e) => { (window as any).hit = [(e.target as Element).closest("[data-node-id]")?.getAttribute("data-node-id"), (window as any).glides("A")]; }, { capture: true, once: true }));
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  expect(await page.evaluate(() => (window as any).hit), "the note pressed, and whether it glides").toEqual(["A", gliding]);
}
const state = (page: Page) => page.evaluate(() => { const w = window as any; return { A: w.at("A"), B: w.at("B"), told: w.told, gliding: w.glides("A") || w.glides("B") }; });

test("a layout tells its caller once, though a teammate moves one of its notes on the way", async ({ page }) => {
  await open(page);
  await page.evaluate(async () => {
    const w = window as any;
    w.v.applyLayout([{ id: "A", x: 100, y: 400 }, { id: "B", x: 300, y: 400 }], () => w.told.push("layout"));
    await w.onTheWay("A");
    w.v.nodes.one("A").position(500, 300, undefined, undefined, 300);
  });
  await expect.poll(() => state(page)).toEqual({ A: [500, 300], B: [300, 400], told: ["layout"], gliding: false });
});

test("a layout replaced by another: both callers are told, the notes rest where the second put them", async ({ page }) => {
  await open(page);
  await page.evaluate(async () => {
    const w = window as any;
    w.v.applyLayout([{ id: "A", x: 100, y: 400 }, { id: "B", x: 300, y: 400 }], () => w.told.push("first"));
    await w.onTheWay("A");
    w.v.applyLayout([{ id: "A", x: 100, y: 200 }, { id: "B", x: 300, y: 200 }], () => w.told.push("second"));
  });
  await expect.poll(() => state(page)).toEqual({ A: [100, 200], B: [300, 200], told: ["first", "second"], gliding: false });
});

test("an instant move ends the glide; one to where the note is already going lets it glide on", async ({ page }) => {
  await open(page);
  const after = await page.evaluate(async () => {
    const w = window as any, a = w.v.nodes.one("A"), b = w.v.nodes.one("B");
    a.position(500, 100, () => w.told.push("glide"), undefined, 1500);
    await w.onTheWay("A");
    a.position(100, 500, () => w.told.push("move"));
    const moved = { at: w.at("A"), told: [...w.told], gliding: w.glides("A") };
    b.position(700, 100, () => w.told.push("arrived"), undefined, 400);
    await w.onTheWay("B");
    b.position(700, 100);
    return { moved, goesOn: w.glides("B"), told: [...w.told] };
  });
  expect(after).toEqual({ moved: { at: [100, 500], told: ["glide", "move"], gliding: false }, goesOn: true, told: ["glide", "move"] });
  await expect.poll(() => state(page)).toEqual({ A: [100, 500], B: [700, 100], told: ["glide", "move", "arrived"], gliding: false });
});

test("an arrow key during a glide leaves the note where everyone else is told it is", async ({ page }) => {
  await open(page);
  await page.evaluate(async () => {
    const w = window as any, send = w.v.broadcast.bind(w.v);
    w.v.broadcast = (type: string, data: any) => { if (type === "onNodesMove") w.sent = data.nodeOptions.map((n: any) => [Math.round(n.xPos), Math.round(n.yPos)]); return send(type, data); };
    w.v.selectNodes([w.v.nodes.one("A")]);
    w.v.nodes.one("A").position(500, 100, undefined, undefined, 3000);
    await w.onTheWay("A");
  });
  await page.keyboard.press("ArrowDown");
  await expect.poll(() => page.evaluate(() => Boolean((window as any).sent))).toBe(true);
  const { A, gliding } = await state(page);
  expect(gliding).toBe(false);
  expect(A[1]).toBe(105);
  expect(A[0]).toBeLessThan(500);
  expect(await page.evaluate(() => (window as any).sent)).toEqual([A]);
});

for (const together of [false, true]) {
  test(`${together ? "two selected notes" : "a note"} caught by the hand on the way ${together ? "follow" : "follows"} it`, async ({ page }) => {
    await open(page);
    const start = await page.evaluate(async (together) => {
      const w = window as any, a = w.v.nodes.one("A"), b = w.v.nodes.one("B");
      if (together) w.v.selectNodes([a, b]);
      a.position(400, 100, () => w.told.push("A"), undefined, 12000);
      if (together) b.position(600, 100, () => w.told.push("B"), undefined, 12000);
      await w.onTheWay("A");
      const box = document.querySelector('#slateCanvas [data-node-id="A"]')!.getBoundingClientRect();
      return { x: box.right - 10, y: box.y + 30 };
    }, together);
    await press(page, start);
    await page.mouse.move(start.x, start.y + 150, { steps: 5 });
    const held = await state(page);
    expect([held.gliding, held.told]).toEqual([false, together ? ["A", "B"] : ["A"]]);
    // Someone else's move of a note in the hand does not take it away.
    await page.evaluate(() => (window as any).v.nodes.one("A").position(700, 600, undefined, undefined, 300));
    await page.mouse.move(start.x, start.y + 290, { steps: 5 });
    await page.mouse.move(start.x, start.y + 300);
    await page.mouse.up();
    await page.waitForTimeout(500);
    // It went where the hand did, from the place it was caught, and stays there.
    const end = await state(page), y = 100 + Math.round(300 / (await page.evaluate(() => (window as any).v.getZoom())));
    expect(held.A[0]).toBeGreaterThan(110);
    expect(held.A[0]).toBeLessThan(400);
    expect(end).toEqual({ ...held, A: [held.A[0], y], B: together ? [held.B[0], y] : [300, 100] });
  });
}

for (const how of ["clicked on the way", "held still until it arrived", "held still while a teammate moves it", "held still while a teammate moves it at once"]) {
  test(`a note ${how} rests where the move put it, and nothing is sent`, async ({ page }) => {
    await open(page);
    const start = await page.evaluate(async (how) => {
      const w = window as any, a = w.v.nodes.one("A"), send = w.v.broadcast.bind(w.v);
      w.sent = [];
      w.v.broadcast = (type: string, data: any) => { if (type === "onNodesMove") w.sent.push(type); return send(type, data); };
      if (!how.includes("teammate")) { a.position(160, 120, undefined, undefined, 3000); await w.onTheWay("A"); }
      const box = document.querySelector('#slateCanvas [data-node-id="A"]')!.getBoundingClientRect();
      return { x: box.x + 60, y: box.y + 30 };
    }, how);
    await press(page, start, !how.includes("teammate"));
    if (how.includes("teammate")) await page.evaluate((glide) => (window as any).v.nodes.one("A").position(160, 120, undefined, undefined, glide), how.endsWith("once") ? 0 : 200);
    if (how !== "clicked on the way") await expect.poll(async () => (await state(page)).gliding).toBe(false);
    await page.mouse.up();
    await expect.poll(async () => (await state(page)).gliding).toBe(false);
    await page.waitForTimeout(100);
    // Drawn there too, not only stored there.
    const drawn = await page.evaluate(() => { const t = (window as any).v.nodes.one("A").svgGroup.transform(); return [Math.round(t.translateX), Math.round(t.translateY)]; });
    expect({ A: (await state(page)).A, drawn, sent: await page.evaluate(() => (window as any).sent) }).toEqual({ A: [160, 120], drawn: [160, 120], sent: [] });
  });
}

test("two selected notes pressed on the way and let go once they arrived rest where they were going", async ({ page }) => {
  await open(page);
  const start = await page.evaluate(async () => {
    const w = window as any, a = w.v.nodes.one("A"), b = w.v.nodes.one("B");
    w.v.selectNodes([a, b]);
    a.position(160, 120, undefined, undefined, 3000);
    b.position(360, 120, undefined, undefined, 3000);
    await w.onTheWay("A");
    const box = document.querySelector('#slateCanvas [data-node-id="A"]')!.getBoundingClientRect();
    return { x: box.x + 60, y: box.y + 30 };
  });
  await press(page, start);
  await expect.poll(async () => (await state(page)).gliding).toBe(false);
  await page.mouse.up();
  await page.waitForTimeout(100);
  expect(await state(page)).toEqual({ A: [160, 120], B: [360, 120], told: [], gliding: false });
});
