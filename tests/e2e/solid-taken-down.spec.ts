// 3D that is closed lets go of all it had on the graphics card, whatever its notes are made of: a page may open and close it
// all day, and a browser keeps only so many contexts (about 16), then takes the oldest from whoever has it.
import { expect, test, type Page } from "@playwright/test";

test.use({ launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"] } : {}); } });
test.setTimeout(240000);
const TIMES = 20;
const note = (id: string, x: number, form?: string, more = {}) => ({ options: { id, text: "Word", xPos: x, yPos: 0, width: 200, height: 130, shape: "roundedrectangle", vectorPath: "roundedrectangle", backgroundColor: "#dbe4f0", fontColor: "#1f2a44", borderWidth: 2, borderColor: "#1f2a44", solidThickness: 24, ...(form && { solidForm: form }), ...more }, relationships: { associations: [] } });
const slate = (nodes: object[]) => ({ options: { id: "s", name: "S", containerStyle: { backgroundColor: "#ffffff" } }, nodes });
const still = (page: Page, surfaces: boolean) => page.waitForFunction((wanted) => { const { engine, view } = (window as any).harness; return document.querySelector<HTMLElement>(".sbv")?.dataset.state === "still" && engine.builds > 0 && view.opened && (!wanted || view.scene.surfaces); }, surfaces, { timeout: 60000 });

/**
 * From here on it is counted what the renderer takes up, and what is let go of (three's own events for both). Not counted is what
 * three makes for itself to draw a soft shadow, once for each renderer, and gives nobody a hold of: its plain depth material, the
 * two that blur, and the triangle they are drawn on. That goes with the context, whose loss is counted.
 */
const count = (page: Page) => page.evaluate(() => {
  const w = window as any, { solid } = w.harness.view.scene;
  let proto = Object.getPrototypeOf(solid.material);
  while (!Object.hasOwn(proto, "dispatchEvent")) proto = Object.getPrototypeOf(proto);
  const { addEventListener, dispatchEvent } = proto, kind = (o: any) => (o.isMaterial ? "material" : o.isBufferGeometry ? "geometry" : o.isTexture ? "texture" : ""), gone = new WeakSet();
  const threes = (o: any) => (o.isMaterial ? o.type === "MeshDepthMaterial" || /squared_mean/.test(o.fragmentShader) : o.isBufferGeometry && Object.keys(o.attributes).join() === "position" && o.attributes.position.count === 3 && !o.index);
  const told = (w.told = { living: new Set<any>(), twice: [] as string[], contexts: [] as any[], errors: [] as string[], kind });
  proto.addEventListener = function (type: string, heard: unknown) { if (type === "dispose" && kind(this) && !threes(this)) told.living.add(this); return addEventListener.call(this, type, heard); };
  proto.dispatchEvent = function (event: any) { if (event.type === "dispose" && kind(this)) { if (gone.has(this)) told.twice.push(kind(this)); gone.add(this); told.living.delete(this); } return dispatchEvent.call(this, event); };
});
/** Opened anew and closed; `during`: what happens to it while it is open. */
const once = async (page: Page, surfaces: boolean, during: () => Promise<unknown> = async () => {}) => {
  await page.evaluate(() => { const { harness, told } = window as any; harness.mount(); told.contexts.push(harness.view.scene.renderer.getContext()); });
  await still(page, surfaces);
  await during();
};
const close = (page: Page) => page.evaluate(() => { const { harness, told } = window as any; try { harness.view.destroy(); } catch (error) { told.errors.push(String(error)); } });
/** What is left: contexts not lost, and what the renderer still holds, by its kind. */
const left = (page: Page) => page.evaluate(async () => {
  await new Promise((done) => setTimeout(done, 300));
  const { told } = window as any, by: Record<string, number> = {};
  for (const one of told.living) by[told.kind(one)] = (by[told.kind(one)] ?? 0) + 1;
  return { errors: [...new Set(told.errors)], contexts: told.contexts.filter((gl: any) => !gl.isContextLost()).length, twice: told.twice.length, by };
});
const start = async (page: Page, nodes: object[]) => {
  await page.goto("/tests/harness/solid-view/index.html?bare&wait");
  await page.waitForFunction(() => (window as any).harness?.ready);
  await page.evaluate((slate) => { const { harness } = window as any; harness.slate = slate; harness.mount(); }, slate(nodes));
  await still(page, false);
  await count(page);
  await close(page);
  await page.evaluate(() => { const { told } = window as any; told.twice.length = 0; told.living.clear(); }); // (that one was opened before the counting)
};
const show = (page: Page, nodes: object[]) => page.evaluate((next) => { const { harness } = window as any; harness.slate = { ...harness.slate, nodes: next }; harness.view.refresh(); }, nodes);

const plain = [note("a", 0), note("b", 260)];
const cases: Record<string, object[]> = {
  "plain notes": plain,
  "metal": [note("a", 0, "metal"), note("b", 260)],
  "glow": [note("a", 0, "glow"), note("b", 260)],
  "glossy": [note("a", 0, "glossy"), note("b", 260)],
  "glass": [note("a", 0, "glass"), note("b", 260)],
  "glass, metal and glow": [note("a", 0, "glass"), note("b", 260, "metal"), note("c", 520, "glow")],
};
const none = { errors: [], contexts: 0, twice: 0, by: {} };
for (const [name, nodes] of Object.entries(cases)) test(`closed ${TIMES} times, nothing is left: ${name}`, async ({ page }) => {
  await start(page, nodes);
  for (let i = 0; i < TIMES; i++) { await once(page, name !== "plain notes"); await close(page); }
  expect(await left(page)).toEqual(none);
});

test(`closed ${TIMES} times, nothing is left: glass that comes while it is open, and goes again`, async ({ page }) => {
  await start(page, plain);
  for (let i = 0; i < TIMES; i++) {
    await page.evaluate((next) => { const { harness } = window as any; harness.slate = { ...harness.slate, nodes: next }; }, plain);
    await once(page, false, async () => {
      await show(page, [note("a", 0, "glass"), note("b", 260), note("over", 40, "glass", { solidBase: 40 })]);
      await still(page, true);
      await page.waitForFunction(() => (window as any).harness.view.scene.surfaces.panes.visible);
      await show(page, [note("a", 0, "metal")]);
      await page.waitForFunction(() => !(window as any).harness.view.scene.surfaces.panes.visible);
      await still(page, true);
    });
    await close(page);
  }
  expect(await left(page)).toEqual(none);
});

test("closed while what draws metal and glass is still on its way, nothing is left", async ({ page }) => {
  await start(page, cases["glass, metal and glow"]);
  for (let i = 0; i < TIMES; i++) {
    await page.evaluate(() => { const { harness, told } = window as any; harness.mount(); told.contexts.push(harness.view.scene.renderer.getContext()); });
    await page.waitForTimeout(i * 15);
    await close(page);
  }
  await page.waitForTimeout(1500); // (a driver that never says it is done is waited for that long)
  expect(await left(page)).toEqual(none);
});
