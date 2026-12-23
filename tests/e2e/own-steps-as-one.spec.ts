// A Keep all in Ask Slatebox reaches the page as several saved runs, drawn one after another as this person's own
// (Slate.ownStep). They are one step: one Undo puts every note back exactly where it was.
import { test, expect, type Page } from "@playwright/test";

const at = (page: Page) => page.evaluate(() => Object.fromEntries((window as any).slate.nodes.allNodes.map((n: any) => [n.options.id, n.options.x])));

test.beforeEach(async ({ page }) => {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async () => {
    const w = window as any, container = document.createElement("div");
    container.id = "slateCanvas";
    container.style.cssText = "position:fixed;left:0;top:0;z-index:9;width:1000px;height:720px;background:#fff";
    document.body.prepend(container);
    const facade = await new w.Slatebox.slate({ container: "slateCanvas", id: "s" }, {}).init();
    const note = (id: string, xPos: number, yPos: number) => ({ options: { id, text: id, shape: "rectangle", vectorPath: "rectangle", xPos, yPos, width: 120, height: 80 }, relationships: { associations: [] } });
    await facade.loadJSON(JSON.stringify({ options: { id: "s", name: "Two" }, nodes: [note("a", 0, 0), note("b", 300, 0), note("c", 0, 300)] }));
    w.facade = facade;
    w.slate = facade.v2;
    await w.slate.whenBuilt?.();
    w.slate.undoRedo.clear();
    w.slate.undoRedo.forceSnapshot();
    const { applySlateOperations } = await import(/* @vite-ignore */ "/src/core/SlateOperations.ts" as string);
    w.run = (id: string, x: number) => applySlateOperations(facade, { message: "Moved.", operations: [{ kind: "update_nodes", target: { ids: [id] }, changes: { x } }] }, { as: "own", replay: true, send: false }).applied;
  });
});

test("runs drawn one after another are one step, undone to exactly what was there", async ({ page }) => {
  await page.evaluate(async () => { const w = window as any; await w.run("a", 900); await new Promise(requestAnimationFrame); await w.run("b", 0); });
  await expect.poll(() => at(page)).toEqual({ a: 900, b: 0, c: 0 });
  await page.waitForTimeout(700);
  await page.evaluate(() => (window as any).slate.undo());
  await expect.poll(() => at(page)).toEqual({ a: 0, b: 300, c: 0 });
  await page.waitForTimeout(700);
  expect(await at(page)).toEqual({ a: 0, b: 300, c: 0 });
  await page.evaluate(() => (window as any).slate.redo());
  await expect.poll(() => at(page)).toEqual({ a: 900, b: 0, c: 0 });
});

test("a pause between two of them, or an edit by hand, still makes a step of its own", async ({ page }) => {
  await page.evaluate(async () => { const w = window as any; await w.run("a", 900); await new Promise((r) => setTimeout(r, 1200)); await w.run("b", 0); });
  await page.waitForTimeout(1000);
  await page.evaluate(() => (window as any).slate.undo());
  await expect.poll(() => at(page)).toEqual({ a: 900, b: 300, c: 0 });
  // By hand, then a run at once: the hand's change is its own step.
  await page.evaluate(async () => {
    const w = window as any, node = w.slate.nodes.one("c");
    node.setText?.("Mine");
    w.slate.broadcast("onNodeTextChanged", { id: "c", text: "Mine" });
    await w.run("b", 100);
  });
  await page.waitForTimeout(1000);
  await page.evaluate(() => (window as any).slate.undo());
  await expect.poll(() => at(page)).toEqual({ a: 900, b: 300, c: 0 });
  expect(await page.evaluate(() => (window as any).slate.nodes.one("c").options.text)).toBe("Mine");
});
