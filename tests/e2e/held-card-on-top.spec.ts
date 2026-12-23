import { expect, test, type Page } from "@playwright/test";

// A workshop card is placed by the engine, not by the drag library (Node.beginGovernedDrag): held over other cards it is
// drawn on top of them, as an ordinary note is (drag-lift.spec.ts), and is back in its own place however the drag ends.

const boards = [
  { name: "columns", url: "/tests/fixtures/native-workshop.html", card: "card-alpha" },
  { name: "pipeline", url: "/tests/fixtures/native-boards.html?board=pipeline", card: "card-northwind" },
  { name: "budget", url: "/tests/fixtures/native-boards.html?board=budget", card: "card-contractor" },
  { name: "tree", url: "/tests/fixtures/native-boards.html?board=nest", card: "card-templates" },
  { name: "timeline", url: "/tests/fixtures/axis-boards.html?board=timeline", card: "card-watson" },
];

/** The notes in the order they are drawn, and as the slate keeps them. */
const order = (page: Page) =>
  page.evaluate(() => {
    const w = window as any, list = [w.native, w.boards, w.axis].find((api) => api?.slate).slate.getAllNodes();
    const drawn = [...list].sort((a: any, b: any) => (a.svgGroup.node.compareDocumentPosition(b.svgGroup.node) & 4 ? -1 : 1));
    return { drawn: drawn.map((n: any) => n.id), kept: list.map((n: any) => n.id) };
  });
const middle = (page: Page, id: string) =>
  page.evaluate((id) => {
    const r = document.querySelector(`[data-node-id="${id}"]`)!.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  }, id);
const noteAt = (page: Page, at: { x: number; y: number }) =>
  page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest("[data-node-id]")?.getAttribute("data-node-id"), at);

for (const board of boards) {
  test(`${board.name}: a held card is on top of the cards it is held over, and back in place after`, async ({ page }) => {
    await page.goto(board.url);
    await page.waitForFunction(() => { const w = window as any; return [w.native, w.boards, w.axis].some((api) => api?.ready === true); });
    await page.waitForTimeout(500);
    const before = await order(page);
    // the last card drawn, on screen: it was over every other
    const over = await page.evaluate((card) => {
      const all = [...document.querySelectorAll('[data-node-id^="card-"]')].filter((el) => {
        const r = el.getBoundingClientRect();
        return el.getAttribute("data-node-id") !== card && r.width && r.top > 0 && r.left > 0 && r.bottom < innerHeight && r.right < innerWidth;
      });
      return all[all.length - 1].getAttribute("data-node-id")!;
    }, board.card);
    expect(before.drawn.indexOf(over)).toBeGreaterThan(before.drawn.indexOf(board.card));
    const from = await middle(page, board.card), to = await middle(page, over);
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.waitForTimeout(100);
    expect((await order(page)).drawn, "pressed").toEqual(before.drawn);
    await page.mouse.move(to.x, to.y, { steps: 12 });
    await page.waitForTimeout(100);
    const held = await order(page);
    const cards = held.drawn.filter((id) => id.startsWith("card-")); // (a board may keep its own handles over its cards)
    expect(cards[cards.length - 1], "held").toBe(board.card);
    expect(held.kept, "held").toEqual(before.kept);
    expect(await noteAt(page, to), `over ${over}`).toBe(board.card);
    // the board puts its frames back behind their cards while the card is still held (as it does when it settles late)
    await page.evaluate(() => { const w = window as any; [w.native, w.boards, w.axis].find((api) => api?.slate).slate.keepFramesBehind({ list: false }); });
    expect((await order(page)).drawn, "held while the board settles").toEqual(held.drawn);
    await page.keyboard.press("Escape");
    await page.mouse.up();
    await page.waitForTimeout(500);
    expect(await order(page), "put back").toEqual(before);
    // ... and so it is after a drop, whatever the board makes of it
    const again = await middle(page, board.card);
    await page.mouse.move(again.x, again.y);
    await page.mouse.down();
    await page.mouse.move(to.x, to.y, { steps: 12 });
    await page.mouse.up();
    await page.waitForTimeout(700);
    expect(await order(page), "dropped").toEqual(before);
  });
}
