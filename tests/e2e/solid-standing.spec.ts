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
  expect(db.body).toEqual({ kind: "cylinder", chosen: false });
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
  expect((await drawn(page, "db")).body?.kind).toBe("cylinder");
  await page.mouse.up(); await still(page);
  const all = await edits(page), high = all[0].operations[0].changes.solid.thickness;
  expect(all).toEqual([{ message: "Set the height", operations: [{ kind: "update_nodes", target: { ids: ["db"] }, changes: { solid: { thickness: expect.any(Number), form: "cylinder" } } }] }]);
  expect(high).toBeGreaterThan(110);
  expect(await drawn(page, "db")).toMatchObject({ body: { kind: "cylinder", chosen: true }, thickness: high });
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
  expect(JSON.stringify(plan)).toContain('"form":"cylinder"');
  expect(await drawn(page, "db")).toMatchObject({ body: { kind: "cylinder", chosen: true }, thickness: expect.closeTo(93.03, 1) });
});

test("the parts of an architecture stand, their icons on their lids, and everything else is as it was", async ({ page }) => {
  const errors = await open(page, "arch");
  const kinds = await page.evaluate(() => Object.fromEntries([...(window as any).harness.view.content.parts].map(([id, part]: any) => [id, part.body?.kind ?? "-"])));
  expect(kinds).toMatchObject({ pg: "cylinder", redis: "cylinder", svc: "-", cdn: "-", s3: "-" });
  const pg = await drawn(page, "pg"), on = await page.evaluate(() => { const { base, restsOn } = (window as any).harness.view.content.parts.get("pg-icon"); return { base, restsOn }; });
  expect(on.base).toBeCloseTo(pg.base + pg.thickness, 1);
  expect(errors).toEqual([]);
});

test("a real size keeps the outline of a drawn cylinder, a chosen one stands, and a box is a box", async ({ page }) => {
  await open(page, "bracket");
  expect([(await drawn(page, "pin")).body, (await drawn(page, "post")).body]).toEqual([undefined, { kind: "cylinder", chosen: true }]);
  await open(page, "chosen");
  const crate = await drawn(page, "crate"), flat = await drawn(page, "flat"), post = await drawn(page, "post");
  expect([crate.body?.kind, crate.size[0], crate.size[1], crate.thickness]).toEqual(["box", expect.closeTo(160, 0), expect.closeTo(140, 0), expect.closeTo(112, 1)]);
  expect(flat.body).toBeUndefined();
  expect([post.body?.kind, post.size[0], post.thickness]).toEqual(["cylinder", expect.closeTo(160, 0), 60]);
});

for (const tilt of [35, 72]) test(`in a talk every body covers what the exact part of the slate and the files covers, seen from ${tilt} degrees`, async ({ page }) => {
  const errors: string[] = []; page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/tests/harness/solid-view/index.html?bare&present&wait&slate=standing-talk"); await page.waitForFunction(() => (window as any).harness?.ready);
  // Each has a color of its own kind, red, green or blue: where the shader draws it, and where the camera has the corners of its exact part.
  for (const group of [["node", "tall", "post"], ["low", "crate", "disc"]]) {
    const want = await page.evaluate(async ([group, tilt]) => {
      const { harness } = window as any, all = (harness.all ??= harness.slate); harness.slate = { ...all, nodes: all.nodes.filter(({ options }: any) => group.includes(options.id)) };
      document.getElementById("host")!.replaceChildren(); harness.mount();
      const { view } = harness, up = { frame: { x: 0, y: 0, width: 900, height: 500 }, rise: 1, tilt, turn: 12 }, out: Record<string, number[]> = {};
      await view.prepare(up, {}); view.cast({}); await view.shot(up, { ms: 0 }); await new Promise((r) => setTimeout(r, 700));
      const c = view.scene.camera, m = c.projectionMatrix.clone().multiply(c.matrixWorldInverse).elements, r = document.querySelector(".sbv")!.getBoundingClientRect();
      for (const id of group) {
        const { origin, base, shape: { positions: p, min } } = view.content.parts.get(id), xs: number[] = [], ys: number[] = [];
        for (let i = 0; i < p.length; i += 3) { const [x, y, z] = [origin[0] + p[i], origin[1] + p[i + 1], base + p[i + 2] - min[2]], w = m[3] * x + m[7] * y + m[11] * z + m[15]; xs.push(r.left + (((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) / 2) * r.width); ys.push(r.top + ((1 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w) / 2) * r.height); }
        out[id] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
      }
      return out;
    }, [group, tilt] as [string[], number]);
    const got = await page.evaluate(async (shown) => {
      const image = new Image(); image.src = `data:image/png;base64,${shown}`; await image.decode();
      const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); const { data } = pen.getImageData(0, 0, c.width, c.height), k = image.width / innerWidth;
      return [0, 1, 2].map((ch) => {
        const rows = new Map<number, number>(), cols = new Map<number, number>();
        for (let i = 0; i < data.length; i += 4) if (data[i + ch] > 1.35 * data[i + ((ch + 1) % 3)] && data[i + ch] > 1.35 * data[i + ((ch + 2) % 3)]) { const x = (i / 4) % c.width, y = Math.floor(i / 4 / c.width); rows.set(y, (rows.get(y) ?? 0) + 1); cols.set(x, (cols.get(x) ?? 0) + 1); }
        const span = (all: Map<number, number>) => { const on = [...all].filter(([, n]) => n > 3).map(([at]) => at / k); return [Math.min(...on), Math.max(...on)]; }, [x0, x1] = span(cols), [y0, y1] = span(rows);
        return [x0, y0, x1, y1];
      });
    }, (await page.screenshot({ path: test.info().outputPath(`${group[0]}.png`) })).toString("base64"));
    group.forEach((id, i) => got[i].forEach((v, k) => expect(Math.abs(v - want[id][k]), `${id}: ${got[i].map(Math.round)} for ${want[id].map(Math.round)}`).toBeLessThan(5)));
  }
  expect(errors).toEqual([]);
});

for (const role of ["low", "flat"]) test(`in a talk a note on the front of a cylinder goes up as far as it does, though the step leaves it ${role}`, async ({ page }) => {
  const errors: string[] = []; page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/tests/harness/solid-view/index.html?bare&present&wait&slate=standing-carried"); await page.waitForFunction(() => (window as any).harness?.ready);
  const way = await page.evaluate(async (role) => {
    const w = window as any, view = (w.view = w.harness.mount()), flat = { frame: view.frame2d(), rise: 0 }, up = { frame: { x: 330, y: -40, width: 330, height: 220 }, rise: 1, tilt: 42 }, cast = { lit: ["web", "db"], [role]: ["dot"] }, { stage, content } = view, at = (id: string) => 4 * content.index.get(`p:${id}`), out: number[][] = [];
    view.invalidate = () => {};
    await view.prepare(up, cast); view.cast(cast); await view.shot(flat, { ms: 0 });
    view.stage.last = 0; void view.shot(up);
    const { start, ms } = view.stage.moving;
    for (let u = 0; u <= 1.001; u += 0.1) { view.stage.draw(start + u * ms); out.push(["db", "dot"].map((id) => view.stage.notes.at(at(id) + 1, view.stage.clock))); }
    void stage;
    return out;
  }, role);
  expect(way.at(-1)![0]).toBeCloseTo(1, 3);
  for (const [db, dot] of way) expect(dot).toBeCloseTo(db, 3);
  // It is seen on the front, and nothing of it on the lid: there the picture is the same as without it.
  const reds = async () => page.evaluate(async (shown) => {
    const image = new Image(); image.src = `data:image/png;base64,${shown}`; await image.decode();
    const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); const { data } = pen.getImageData(0, 0, c.width, c.height);
    let red = 0, dark = 0; for (let i = 0; i < data.length; i += 4) { if (data[i] > data[i + 1] * 1.6) red++; if (Math.max(data[i], data[i + 1], data[i + 2]) < 90) dark++; }
    return { red, dark };
  }, (await page.screenshot({ path: test.info().outputPath("carried.png") })).toString("base64"));
  const on = await reds();
  await page.evaluate(async () => { const { view } = window as any; view.cast({ lit: ["web", "db"], hidden: ["dot"] }); view.stage.draw(performance.now() + 1e5); });
  const off = await reds();
  expect(on.red).toBeGreaterThan(1500);
  expect(on.dark - off.dark).toBeLessThan(200);
  expect(errors).toEqual([]);
});
