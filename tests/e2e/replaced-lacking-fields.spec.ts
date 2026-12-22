import { expect, test, type Browser, type Page } from "@playwright/test";
import { needsRelay, RELAY_WS } from "./relay.shared";

// A full copy from the room may name fields it leaves out (data.leftOut). A page that never had one of them (B) must
// not take it away from everyone else with its own next full copy (an undo): its copies name the fields it lacks as
// left out too, until it has them again. A deliberate revert (action "style-revert") still takes the style original
// away for all. Two people through the relay; A wears the slate's first style.

test.beforeEach(async () => { await needsRelay(RELAY_WS) });

const note = { options: { id: "a", text: "a", xPos: 100, yPos: 100, width: 140, height: 80 }, relationships: { associations: [], isLocked: false } };
const ORIGINAL = { v: 1, nodes: [{ options: { id: "first" } }] };

async function join(browser: Browser, room: string): Promise<Page> {
  const context = await browser.newContext({ viewport: { width: 900, height: 600 } });
  const page = await context.newPage();
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox?.slate);
  await page.evaluate(async ({ room, relay, json }) => {
    const host = document.createElement("div");
    host.id = "slateCanvas";
    host.style.cssText = "width:900px;height:600px;position:fixed;top:0;left:0;background:#fff";
    document.body.appendChild(host);
    const w = window as any;
    const facade = await new w.Slatebox.slate({ container: "slateCanvas", id: room, allowCollaboration: true }, {
      onInitCollaboration: async () => ({ websocketUrl: relay, websocketParams: {}, userName: "x", color: "#3366ff" }),
    }).init();
    w.facade = facade;
    w.slate = facade.v2;
    await facade.loadJSON(json);
  }, { room, relay: RELAY_WS, json: JSON.stringify({ options: { name: "Plan" }, nodes: [note] }) });
  await page.waitForFunction(() => (window as any).slate.collab.isCollabConnected(), undefined, { timeout: 20000 });
  await page.waitForTimeout(600);
  return page;
}

const original = (p: Page) => p.evaluate(() => (window as any).slate.options.styleOriginal ?? null);
const name = (p: Page) => p.evaluate(() => (window as any).slate.options.name);

/** A wears the first style: its own page keeps the original, the room's copy names it as left out. */
async function styled(browser: Browser) {
  const room = `lacking-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const A = await join(browser, room), B = await join(browser, room);
  await A.evaluate(async (first) => {
    const w = window as any, json = JSON.parse(w.facade.exportJSON());
    json.options.name = "Styled";
    const whole = { ...json, options: { ...json.options, styleOriginal: first } };
    await w.slate.ownStep(() => w.slate.invoker.onSlateReplaced({ type: "onSlateReplaced", data: { snapshot: JSON.stringify(whole) } }));
    w.slate.broadcast("onSlateReplaced", { action: "style", snapshot: JSON.stringify(json), leftOut: ["styleOriginal"] });
  }, ORIGINAL);
  await expect.poll(() => name(B)).toBe("Styled");
  expect(await original(A)).toEqual(ORIGINAL);
  expect(await original(B)).toBeNull();
  return { A, B };
}

/** B drags the note and undoes it: B's full copy goes to the room; A has it once A's note is back. */
async function dragAndUndo(A: Page, B: Page) {
  const box = await B.evaluate(() => { const r = (window as any).slate.nodes.one("a").backgroundRect.node.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  await B.mouse.move(box.x, box.y);
  await B.mouse.down();
  await B.mouse.move(box.x + 60, box.y + 30, { steps: 6 });
  await B.mouse.up();
  await expect.poll(() => A.evaluate(() => (window as any).slate.nodes.one("a").options.x)).toBeGreaterThan(130);
  await B.evaluate(() => (window as any).slate.undoRedo.undo());
  await expect.poll(() => A.evaluate(() => (window as any).slate.nodes.one("a").options.x)).toBe(100);
  await A.waitForTimeout(300);
}

test("a page without the style original undoes its own step: everyone else keeps the original", async ({ browser }) => {
  const { A, B } = await styled(browser);
  await dragAndUndo(A, B);
  expect(await original(A)).toEqual(ORIGINAL);
  expect(await original(B)).toBeNull();
  const sent = await A.evaluate(() => (window as any).slate.collab.newestReplacement()?.pkg?.data?.leftOut ?? null);
  expect(sent).toContain("styleOriginal");
});

test("once that page has the original again, its undo carries it and both keep it", async ({ browser }) => {
  const { A, B } = await styled(browser);
  // A sends a full copy that carries the original (no field left out): B has it from the room again.
  await A.evaluate(async () => {
    const w = window as any, json = JSON.parse(w.facade.exportJSON());
    json.options.name = "Carried";
    w.slate.broadcast("onSlateReplaced", { action: "style", snapshot: JSON.stringify({ ...json, options: { ...json.options, styleOriginal: w.slate.options.styleOriginal } }) });
  });
  await expect.poll(() => name(B)).toBe("Carried");
  expect(await original(B)).toEqual(ORIGINAL);
  await dragAndUndo(A, B);
  expect(await original(A)).toEqual(ORIGINAL);
  expect(await original(B)).toEqual(ORIGINAL);
});

test("a deliberate revert from that page takes the original away for both", async ({ browser }) => {
  const { A, B } = await styled(browser);
  await B.evaluate(async () => {
    const w = window as any, json = JSON.parse(w.facade.exportJSON());
    delete json.options.styleOriginal;
    json.options.name = "Reverted";
    const snapshot = JSON.stringify(json);
    await w.slate.ownStep(() => w.slate.invoker.onSlateReplaced({ type: "onSlateReplaced", data: { snapshot } }));
    w.slate.broadcast("onSlateReplaced", { action: "style-revert", snapshot });
  });
  await expect.poll(() => name(A)).toBe("Reverted");
  expect(await original(A)).toBeNull();
  expect(await original(B)).toBeNull();
});
