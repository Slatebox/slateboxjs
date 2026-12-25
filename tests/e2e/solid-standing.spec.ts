// Notes that stand as cylinders and boxes, on the page: what is drawn, what a hand does to them, and the way back to flat.
import { expect, test, type Page } from "@playwright/test";

test.use({ viewport: { width: 1200, height: 800 }, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });

const still = (page: Page) => page.waitForFunction(() => { const { engine, view } = (window as any).harness; return document.querySelector<HTMLElement>(".sbv")?.dataset.state === "still" && engine.builds > 0 && view.opened && !view.anim && !view.wantsPaint; });
const open = async (page: Page, slate: string) => { const errors: string[] = []; page.on("pageerror", (e) => errors.push(e.message)); await page.goto(`/tests/harness/solid-view/index.html?bare&slate=standing-${slate}`); await page.waitForFunction(() => (window as any).harness?.view); await still(page); return errors; };
/** What the graphics card is given for a note: how far each point of its triangles is from its middle, and how high it goes. */
const drawn = (page: Page, id: string) => page.evaluate((id) => {
  const { view } = (window as any).harness, n = [...view.content.parts.keys()].indexOf(id), part = view.content.parts.get(id), geometry = view.scene.solid.geometry, at = geometry.attributes.position, item = geometry.attributes.item, all: number[][] = [];
  for (let i = 0; i < item.count; i++) if (item.getX(i) === n) all.push([at.getX(i), at.getY(i), at.getZ(i)]);
  const [low, high] = [Math.min, Math.max].map((f) => [0, 1, 2].map((a) => all.reduce((sum, p) => f(sum, p[a]), all[0][a]))), mid = low.map((v, i) => (v + high[i]) / 2);
  return { size: high.map((v, i) => v - low[i]), reach: Math.max(...all.map((p) => Math.hypot(p[0] - mid[0], p[1] - mid[1]))), thickness: part.thickness, body: part.body && { kind: part.body.kind, chosen: part.body.chosen }, base: part.base };
}, id);
const edits = (page: Page) => page.evaluate(() => (window as any).harness.calls.filter(([what]: any) => what === "edit").map(([, plan]: any) => plan[0]));

test("a cylinder that is drawn is a round body in the view, as wide as its short side and as high as it is drawn", async ({ page }) => {
  const errors = await open(page, "owner"), db = await drawn(page, "db");
  expect(db.body).toEqual({ kind: "drum", chosen: false });
  expect(db.size[0]).toBeCloseTo(93.5, 0);
  expect(db.size[1]).toBeCloseTo(93.5, 0);
  expect(db.reach).toBeLessThan(47.3);
  expect(db.thickness).toBeCloseTo(93.03, 1);
  expect(errors).toEqual([]);
});

test("a hand gives a cylinder a height: it stays round, one undo is enough, and flat is one word away", async ({ page }) => {
  await open(page, "owner");
  const before = await page.evaluate(() => JSON.stringify((window as any).harness.slate));
  await page.evaluate(() => (window as any).harness.view.select(["db"]));
  // (the arrows take their place with the next picture)
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  await still(page);
  const box = (await page.locator(".sbv-knob").first().boundingBox())!, x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y); await page.mouse.down();
  for (let i = 1; i <= 8; i++) await page.mouse.move(x, y - i * 8);
  expect((await drawn(page, "db")).body?.kind).toBe("drum");
  await page.mouse.up(); await still(page);
  const all = await edits(page), high = all[0].operations[0].changes.solid.thickness;
  expect(all).toEqual([{ message: "Set the height", operations: [{ kind: "update_nodes", target: { ids: ["db"] }, changes: { solid: { thickness: expect.any(Number), form: "drum" } } }] }]);
  expect(high).toBeGreaterThan(110);
  expect(await drawn(page, "db")).toMatchObject({ body: { kind: "drum", chosen: true }, thickness: high });
  expect((await drawn(page, "db")).reach).toBeLessThan(47.3);
  // Back, and then flat by its word.
  await page.evaluate((was) => { const { harness } = window as any; harness.slate = JSON.parse(was); harness.view.refresh(["db"]); }, before);
  await still(page);
  expect(await drawn(page, "db")).toMatchObject({ body: { chosen: false }, thickness: expect.closeTo(93.03, 1) });
  await page.evaluate(() => (window as any).harness.apply({ operations: [{ kind: "update_nodes", target: { ids: ["db"] }, changes: { solid: { form: "slab" } } }] }));
  await still(page);
  const flat = await drawn(page, "db");
  expect([flat.body, flat.thickness]).toEqual([undefined, 40]);
  expect(flat.size[1]).toBeCloseTo(120.5, 0);
});

test("a cylinder is taken hold of where it is seen, and a note with words that is let go on it leaves it standing", async ({ page }) => {
  await open(page, "owner");
  await page.evaluate(() => (window as any).harness.apply({ operations: [{ kind: "update_nodes", target: { ids: ["a"] }, changes: { width: 40, height: 26 } }] })); await still(page);
  const spot = (id: string) => page.evaluate((id) => { const { view } = (window as any).harness, { x: ox, y: oy } = view.content.parts.get(id).origin, part = view.content.parts.get(id), all = view.content.corners(new Set([id])) as number[][]; void ox; void oy; const mid = [0, 1].map((i) => (Math.min(...all.map((p) => p[i])) + Math.max(...all.map((p) => p[i]))) / 2), s = view.camera, t = (s.turn * Math.PI) / 180, k = (s.tilt * Math.PI) / 180, p = [mid[0] - s.x, mid[1] - s.y, part.base + part.thickness - s.z], scale = innerHeight / 2 / s.half; return [innerWidth / 2 + (p[0] * Math.cos(t) + p[1] * Math.sin(t)) * scale, innerHeight / 2 - (-p[0] * Math.sin(t) * Math.cos(k) + p[1] * Math.cos(t) * Math.cos(k) + p[2] * Math.sin(k)) * scale]; }, id);
  await page.evaluate(() => (window as any).harness.view.view("top")); await still(page);
  const [ax, ay] = await spot("a"), [x, y] = await spot("db");
  await page.mouse.move(ax, ay); await page.mouse.down();
  for (let i = 1; i <= 10; i++) await page.mouse.move(ax + ((x - ax) * i) / 10, ay + ((y - ay) * i) / 10);
  await page.mouse.up(); await still(page);
  const [plan] = await edits(page);
  expect(JSON.stringify(plan)).toContain('"form":"drum"');
  expect(await drawn(page, "db")).toMatchObject({ body: { kind: "drum", chosen: true }, thickness: expect.closeTo(93.03, 1) });
});

test("the parts of an architecture stand, their icons on their lids, and everything else is as it was", async ({ page }) => {
  const errors = await open(page, "arch");
  const kinds = await page.evaluate(() => Object.fromEntries([...(window as any).harness.view.content.parts].map(([id, part]: any) => [id, part.body?.kind ?? "-"])));
  expect(kinds).toMatchObject({ pg: "drum", redis: "drum", svc: "-", cdn: "-", s3: "-" });
  const pg = await drawn(page, "pg"), on = await page.evaluate(() => { const { base, restsOn } = (window as any).harness.view.content.parts.get("pg-icon"); return { base, restsOn }; });
  expect(on.base).toBeCloseTo(pg.base + pg.thickness, 1);
  expect(errors).toEqual([]);
});

test("a real size keeps the outline of a drawn cylinder, a chosen one stands, and a box is a box", async ({ page }) => {
  await open(page, "bracket");
  expect([(await drawn(page, "pin")).body, (await drawn(page, "post")).body]).toEqual([undefined, { kind: "drum", chosen: true }]);
  await open(page, "chosen");
  const crate = await drawn(page, "crate"), flat = await drawn(page, "flat"), post = await drawn(page, "post");
  expect([crate.body?.kind, crate.size[0], crate.size[1], crate.thickness]).toEqual(["box", expect.closeTo(160, 0), expect.closeTo(140, 0), expect.closeTo(112, 1)]);
  expect(flat.body).toBeUndefined();
  expect([post.body?.kind, post.size[0], post.thickness]).toEqual(["drum", expect.closeTo(160, 0), 60]);
});
