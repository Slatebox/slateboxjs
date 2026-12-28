// A note in the hand, seen from the side: it is never cut open by the camera, and a hand that goes up raises it.
import { expect, test, type Page } from "@playwright/test";

test.use({ viewport: { width: 1200, height: 800 }, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--font-render-hinting=none", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });

const still = (page: Page) => page.waitForFunction(() => { const { engine, view } = (window as any).harness; return document.querySelector<HTMLElement>(".sbv")?.dataset.state === "still" && engine.builds > 0 && view.opened && !view.anim; });
/** Two yellow notes joined by a line, as a new slate has them, one of them raised; looked at from low down. */
const open = async (page: Page, camera: { tilt: number; turn: number; half?: number; x?: number; y?: number; z?: number }) => {
  await page.goto("/tests/harness/solid-view/index.html?bare&wait");
  await page.waitForFunction(() => (window as any).harness?.ready);
  await page.evaluate(() => {
    const { harness } = window as any, note = (id: string, xPos: number, yPos: number, more = {}, associations: any[] = []) => ({ options: { id, text: id === "low" ? "Low" : "High", xPos, yPos, width: 200, height: 136, shape: "roundedrectangle", vectorPath: "roundedrectangle", backgroundColor: "#f9efa8", borderWidth: 0, borderColor: "#cccccc", opacity: 1, fontSize: 15, fontFamily: "Arial, sans-serif", fontColor: "#182033", textXAlign: "middle", textYAlign: "middle", rotate: { rotationAngle: 0 }, ...more }, relationships: { associations } });
    harness.slate = { options: { id: "two", name: "Two", containerStyle: { backgroundColor: "#ffffff" }, viewPort: { gridSize: 10, snapToGrid: false } }, nodes: [note("low", 0, 300, {}, [{ id: "l", parentId: "low", childId: "high", lineType: "straight", lineColor: "#5b5b5b", lineWidth: 5, showChildArrow: false, showParentArrow: false }]), note("high", 260, 0, { solidBase: 120 })] };
    harness.mount();
  });
  await still(page);
  await page.evaluate((to) => { const { view } = (window as any).harness; view.camera = { ...view.camera, x: 230, y: -220, z: 80, half: 420, ...to }; view.invalidate(); return new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(null)))); }, camera);
  await still(page);
};
/** How much of the two walls of a note that can be seen is there: the share of places on them, as it stands now, that are yellow on the screen. */
const whole = async (page: Page, id: string) => {
  const shown = (await page.screenshot()).toString("base64");
  return page.evaluate(async ({ id, shown }) => {
    const { view } = (window as any).harness, s = view.camera, image = new Image();
    image.src = `data:image/png;base64,${shown}`; await image.decode();
    const c = document.createElement("canvas"); c.width = image.width; c.height = image.height;
    const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0);
    const t = (s.turn * Math.PI) / 180, k = (s.tilt * Math.PI) / 180, scale = innerHeight / 2 / s.half;
    const on = ([x, y, z]: number[]) => { const p = [x - s.x, y - s.y, z - s.z]; return [innerWidth / 2 + (p[0] * Math.cos(t) + p[1] * Math.sin(t)) * scale, innerHeight / 2 - (-p[0] * Math.sin(t) * Math.cos(k) + p[1] * Math.cos(t) * Math.cos(k) + p[2] * Math.sin(k)) * scale]; };
    const box = view.content.corners(new Set([id])) as number[][], low = [0, 1, 2].map((i) => Math.min(...box.map((p) => p[i]))), high = [0, 1, 2].map((i) => Math.max(...box.map((p) => p[i])));
    // The eye is on the side of these two walls.
    const wallY = Math.cos(t) > 0 ? low[1] : high[1], wallX = Math.sin(t) > 0 ? high[0] : low[0];
    const places: number[][] = [];
    for (let i = 1; i < 10; i++) for (const up of [0.3, 0.5, 0.7]) {
      const z = low[2] + (high[2] - low[2]) * up, along = (n: number) => low[n] + 24 + ((high[n] - low[n] - 48) * i) / 10;
      if (Math.abs(Math.cos(t)) > 0.3) places.push([along(0), wallY, z]);
      if (Math.abs(Math.sin(t)) > 0.3) places.push([wallX, along(1), z]);
    }
    let seen = 0, there = 0;
    for (const place of places) {
      const [x, y] = on(place);
      if (x < 2 || y < 2 || x > innerWidth - 2 || y > innerHeight - 2) continue;
      seen++;
      const [r, , b] = pen.getImageData(Math.round(x), Math.round(y), 1, 1).data;
      if (r - b > 30) there++;
    }
    return { seen, share: there / Math.max(1, seen) };
  }, { id, shown });
};
const place = (page: Page, id: string) => page.evaluate((id) => { const { view } = (window as any).harness, part = view.content.parts.get(id), s = view.camera, t = (s.turn * Math.PI) / 180, k = (s.tilt * Math.PI) / 180, [x, y, z] = part.origin, m = part.shape.max, p = [x + m[0] / 2 - s.x, y + m[1] / 2 - s.y, z + m[2] / 2 - s.z], scale = innerHeight / 2 / s.half; return { x: innerWidth / 2 + (p[0] * Math.cos(t) + p[1] * Math.sin(t)) * scale, y: innerHeight / 2 - (-p[0] * Math.sin(t) * Math.cos(k) + p[1] * Math.cos(t) * Math.cos(k) + p[2] * Math.sin(k)) * scale }; }, id);

for (const turn of [0, 45, 200]) test(`a note that is dragged toward the viewer, seen from low down at ${turn} degrees, is never cut open`, async ({ page }) => {
  await open(page, { tilt: 84, turn });
  expect(await whole(page, "low")).toMatchObject({ share: 1 });
  for (const far of [300, 700, 1500, 3000]) {
    // A teammate has it: toward the eye, over the floor.
    await page.evaluate(({ far, turn }) => { const t = (turn * Math.PI) / 180; (window as any).harness.view.setPeers([{ id: "p", name: "Ada", color: "#e11d48", drag: { ids: ["low"], dx: Math.sin(t) * far, dy: -Math.cos(t) * far } }]); }, { far, turn });
    await still(page);
    const { seen, share } = await whole(page, "low");
    expect(seen, `at ${far}`).toBeGreaterThan(15);
    expect(share, `at ${far}`).toBe(1);
  }
});

test("a note that a hand pulls far toward the viewer, seen from a little higher, is never cut open", async ({ page }) => {
  await open(page, { tilt: 64, turn: 0, half: 800 });
  const at = await place(page, "low");
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  await page.mouse.move(at.x, 740, { steps: 8 });
  await page.waitForTimeout(100);
  expect(await page.evaluate(() => (window as any).harness.view.content.changes.get("low").dy)).toBeLessThan(-1000);
  expect(await whole(page, "low")).toMatchObject({ share: 1 });
  await page.mouse.up();
});

test("seen from low down, a hand raises a note and lets it down again: it stays whole, stays in sight and keeps its place", async ({ page }) => {
  await open(page, { tilt: 84, turn: 27 });
  const at = await place(page, "low"), now = () => page.evaluate(() => { const { view } = (window as any).harness, part = view.content.parts.get("low"); return [part.origin[0], part.origin[1], part.base]; }), before = await now();
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  await page.mouse.move(at.x + 3, at.y - 150, { steps: 6 });
  await page.waitForTimeout(100);
  expect(await whole(page, "low")).toMatchObject({ share: 1 });
  await expect(page.locator(".sbv-number")).toHaveText(/^Raised 1[56]\d units$/);
  await expect(page.locator(".sbv-plumb")).toBeVisible();
  // The line goes from the note down to the floor.
  const line = (await page.locator(".sbv-plumb").boundingBox())!;
  expect(line.height).toBeGreaterThan(140);
  await page.mouse.up();
  await still(page);
  const [x, y, base] = await now();
  expect([x, y]).toEqual(before.slice(0, 2));
  expect(base).toBeGreaterThan(140);
  // Down, past the floor: it rests on it, and does not come flying at the viewer.
  const high = await place(page, "low");
  await page.mouse.move(high.x, high.y);
  await page.mouse.down();
  await page.mouse.move(high.x, high.y + 260, { steps: 8 });
  await page.waitForTimeout(100);
  expect(await whole(page, "low")).toMatchObject({ share: 1 });
  await page.mouse.up();
  await still(page);
  expect(await now()).toEqual([x, y, 0]);
});

test("seen from the side the shadows are there for all that is in the picture, high or far back", async ({ page }) => {
  for (const [tilt, far] of [[60, 160], [76, 500], [86, 1000]]) for (const turn of [0, 142, 250]) {
    // The lower note is so far behind the place that is looked at, still in the picture.
    const t = (turn * Math.PI) / 180;
    await open(page, { tilt, turn, half: 160, x: 100 + Math.sin(t) * far, y: -368 - Math.cos(t) * far, z: 0 });
    const out = await page.evaluate(() => {
      const { view } = (window as any).harness, { scene, content } = view, { shadow } = scene.sun, seen: number[] = [];
      const through = (camera: any, [x, y, z]: number[]) => { const m = camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse).elements, w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [0, 1, 2].map((i) => (m[i] * x + m[i + 4] * y + m[i + 8] * z + m[i + 12]) / w); };
      for (const p of content.corners() as number[][]) if (through(scene.camera, p).every((v) => Math.abs(v) < 1)) seen.push(Math.max(...through(shadow.camera, p).map(Math.abs)));
      return { seen: seen.length, most: Math.max(0, ...seen) };
    });
    expect(out.seen).toBeGreaterThan(1);
    expect(out.most, `tilt ${tilt}, turn ${turn}, ${out.seen} corners in sight`).toBeLessThanOrEqual(1);
  }
});
