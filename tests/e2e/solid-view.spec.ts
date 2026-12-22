// The 3D view as it is drawn, on its own page (tests/harness/solid-view) on the real engine in a worker.
import { expect, test, type Page } from "@playwright/test";
import { fixture, solidFixtures } from "../fixtures/solid/index.mjs";

test.use({ viewport: { width: 1200, height: 800 }, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });

const open = async (page: Page, query: string) => {
  await page.goto(`/tests/harness/solid-view/index.html?bare&${query}`);
  await page.waitForFunction(() => (window as any).harness?.ready);
};
// The first frame says "still" for a moment before the camera sets off, so the camera is asked too.
const still = (page: Page) => page.waitForFunction(() => { const { engine, view } = (window as any).harness; return document.querySelector<HTMLElement>(".sbv")?.dataset.state === "still" && engine.builds > 0 && view.opened && !view.anim; });

/** How far apart two pictures are: the share of pixels that differ by more than 24 of 255 in any color, and the mean difference. */
const compare = (page: Page, a: Buffer, b: Buffer) => page.evaluate(async ([one, two]) => {
  const pixels = async (data: string) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); return pen.getImageData(0, 0, c.width, c.height).data; };
  const x = await pixels(one), y = await pixels(two);
  let far = 0, sum = 0;
  for (let i = 0; i < x.length; i += 4) { const d = Math.max(Math.abs(x[i] - y[i]), Math.abs(x[i + 1] - y[i + 1]), Math.abs(x[i + 2] - y[i + 2])); sum += d; if (d > 24) far++; }
  return { share: far / (x.length / 4), mean: sum / (x.length / 4) };
}, [a.toString("base64"), b.toString("base64")]);

for (const [name, query, most] of [["a system map", "slate=system", 0.012], ["a dark one", "slate=system&dark", 0.012], ["a diagram", "slate=diagram", 0.012], ["one of each kind of note", "slate=mixed", 0.012]] as const) {
  test(`the first frame of ${name} is the 2D canvas`, async ({ page }) => {
    await open(page, `${query}&two&wait`);
    // Frames are held back, so the picture stays at the very first one.
    const box = await page.evaluate(async () => {
      const { harness } = window as any, real = window.requestAnimationFrame;
      await new Promise((done) => setTimeout(done, 400));
      const view = harness.two.canvas.viewbox();
      window.requestAnimationFrame = () => 0;
      harness.mount({ x: view.x, y: view.y, width: view.width, height: view.height });
      // However long the worker takes to start; then a moment for any frame that should not come.
      for (const until = performance.now() + 15_000; !harness.view.scene.frames && performance.now() < until;) await new Promise((done) => setTimeout(done, 20));
      await new Promise((done) => setTimeout(done, 200));
      window.requestAnimationFrame = real;
      return { frames: harness.view.scene.frames, tilt: harness.view.camera.tilt };
    });
    expect(box).toEqual({ frames: 1, tilt: 0 });
    const three = await page.screenshot();
    await page.evaluate(() => { document.getElementById("two")!.style.visibility = "visible"; document.getElementById("host")!.style.visibility = "hidden"; document.querySelector("canvas")!.style.visibility = "hidden"; });
    const two = await page.screenshot(), apart = await compare(page, three, two);
    test.info().annotations.push({ type: "difference", description: JSON.stringify(apart) });
    console.log(name, apart);
    expect(apart.share).toBeLessThan(most);
  });
}

test("no frame is drawn while nothing happens, and what is there is really drawn", async ({ page }) => {
  await open(page, "slate=system");
  await still(page);
  await page.waitForTimeout(400);
  const frames = () => page.evaluate(() => (window as any).harness.view.scene.frames), before = await frames();
  await page.waitForTimeout(1200);
  expect(await frames()).toBe(before);
  const shown = await page.screenshot(), colors = await page.evaluate(async (data) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); const d = pen.getImageData(0, 0, c.width, c.height).data; let teal = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 18) < 6 && Math.abs(d[i + 1] - 165) < 6 && Math.abs(d[i + 2] - 148) < 6) teal++; return teal; }, shown.toString("base64"));
  // The top of a note has exactly the color the note has in 2D (#12a594), light or not.
  expect(colors).toBeGreaterThan(4000);
});

test("a note is chosen, dragged and made thicker by hand", async ({ page }) => {
  await open(page, "slate=system");
  await still(page);
  const spot = (id: string) => page.evaluate((note) => { const { view } = (window as any).harness, part = view.content.parts.get(note), s = view.camera, [x, y, z] = part.origin, m = part.shape.max; const t = (s.turn * Math.PI) / 180, k = (s.tilt * Math.PI) / 180, p = [x + m[0] / 2 - s.x, y + m[1] / 2 - s.y, z + m[2] - s.z], scale = innerHeight / 2 / s.half; return { x: innerWidth / 2 + (p[0] * Math.cos(t) + p[1] * Math.sin(t)) * scale, y: innerHeight / 2 - (-p[0] * Math.sin(t) * Math.cos(k) + p[1] * Math.cos(t) * Math.cos(k) + p[2] * Math.sin(k)) * scale }; }, id);
  const at = await spot("live"), calls = () => page.evaluate(() => (window as any).harness.calls.filter(([what]: [string]) => what !== "drag"));
  await page.mouse.click(at.x, at.y);
  expect(await calls()).toEqual([["select", ["live"]]]);
  await page.mouse.move(at.x, at.y);
  await page.mouse.down();
  await page.mouse.move(at.x + 30, at.y + 25, { steps: 5 });
  await page.mouse.up();
  await still(page);
  const [, edit] = await calls();
  expect(edit[0]).toBe("edit");
  expect(edit[1][0].operations).toHaveLength(1);
  // The slate snaps to 10.
  expect([edit[1][0].operations[0].changes.x % 10, edit[1][0].operations[0].changes.y % 10]).toEqual([0, 0]);
  const knob = page.getByRole("slider", { name: "Thickness of Live room" }), box = (await knob.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2, box.y - 25, { steps: 5 });
  await page.mouse.up();
  await still(page);
  expect(await page.evaluate(() => (window as any).harness.slate.nodes.find((n: any) => n.options.id === "live").options.solidThickness)).toBeGreaterThan(50);
  expect(await knob.getAttribute("aria-valuetext")).toMatch(/^\d+ units$/);
});

test("the graphics are lost once and come back; lost twice, the view says so", async ({ page }) => {
  await open(page, "slate=diagram");
  await still(page);
  const before = await page.screenshot();
  await page.evaluate(async () => { const lose = (window as any).harness.view.scene.renderer.getContext().getExtension("WEBGL_lose_context"); (window as any).lose = lose; lose.loseContext(); await new Promise((done) => setTimeout(done, 200)); lose.restoreContext(); });
  await page.waitForTimeout(600);
  expect((await compare(page, before, await page.screenshot())).share).toBeLessThan(0.001);
  expect(await page.evaluate(() => (window as any).harness.calls)).toEqual([]);
  await page.evaluate(() => (window as any).lose.loseContext());
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => (window as any).harness.calls)).toEqual([["problem", "context_lost"]]);
});

test.describe("with less motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });
  test("the view is in 3D at once", async ({ page }) => {
    await open(page, "slate=system");
    await still(page);
    expect(await page.evaluate(() => (window as any).harness.view.camera.tilt)).toBe(50);
    expect(await page.evaluate(() => (window as any).harness.view.scene.frames)).toBeLessThan(12);
  });
});

// Nothing here is a stand-in: the stored slate goes to the worker, and what is on screen is what it answered.
test("every fixture opens on the real engine, and only a cut with no exact answer fetches the mesh kernel", async ({ page }) => {
  test.setTimeout(120_000);
  const wasm: string[] = [], wrong: string[] = [];
  page.on("request", (request) => { if (/manifold.*\.wasm$/.test(request.url())) wasm.push(request.url()); });
  page.on("console", (message) => { if (["error", "warning"].includes(message.type()) && /3D|solid|worker/i.test(message.text())) wrong.push(message.text()); });
  const seen: Record<string, number> = {};
  for (const { id, parts } of solidFixtures().map((f) => ({ id: f.id, parts: f.model.solids.length }))) {
    wasm.length = 0;
    await open(page, `slate=${id}`);
    await page.waitForFunction(() => (window as any).harness.engine.builds > 0, null, { timeout: 30_000 });
    expect([id, await page.evaluate(() => (window as any).harness.view.content.parts.size)]).toEqual([id, parts]);
    expect([id, await page.evaluate(() => (window as any).harness.calls.filter(([what]: [string]) => what === "problem"))]).toEqual([id, []]);
    seen[id] = wasm.length;
  }
  expect(Object.keys(seen).filter((id) => seen[id])).toEqual(solidFixtures().filter((f) => f.model.solids.some((s) => s.crossCuts.length)).map((f) => f.id));
  expect(wrong).toEqual([]);
});

test("a thickness set in the view comes back from the engine, and the note on top rises with it", async ({ page }) => {
  await open(page, "slate=boss-on-plate");
  await still(page);
  const [boss, plate] = fixture("boss-on-plate").model.solids.map((s) => s.id), top = () => page.evaluate((id) => (window as any).harness.view.content.parts.get(id).origin[2], boss), builds = await page.evaluate(() => (window as any).harness.engine.builds);
  const before = await top();
  await page.evaluate((id) => (window as any).harness.apply({ message: "x", operations: [{ kind: "update_nodes", target: { ids: [id] }, changes: { solid: { thickness: 77 } } }] }), plate);
  await page.waitForFunction((n) => (window as any).harness.engine.builds > n, builds);
  await still(page);
  expect(await top()).toBe(77);
  expect(before).not.toBe(77);
});

test("layers apart are the engine's own layers, one clear above another, and lines go between them", async ({ page }) => {
  await open(page, "slate=system-in-layers");
  await still(page);
  const flat = await page.screenshot();
  await page.evaluate(() => (window as any).harness.view.setLayers({ spread: 1 }));
  await page.waitForTimeout(300);
  await still(page);
  const tops = await page.evaluate(async () => {
    const { harness } = window as any, build = await harness.engine.build({ slate: harness.slate }), { content } = harness.view;
    return build.layers.map((layer: any) => { const parts = layer.solidIds.map((id: string) => content.parts.get(id)); return { low: Math.min(...parts.map((p: any) => p.origin[2])) + layer.apart[2], high: Math.max(...parts.map((p: any) => p.origin[2] + p.shape.max[2])) + layer.apart[2], shown: layer.solidIds.map((id: string) => content.moves.get(content.layerOfPart.get(id))?.[2] ?? 0) }; });
  });
  expect(tops.length).toBeGreaterThanOrEqual(3);
  for (let i = 1; i < tops.length; i++) expect(tops[i].low).toBeGreaterThan(tops[i - 1].high + 50);
  expect((await compare(page, flat, await page.screenshot())).share).toBeGreaterThan(0.05);
});

/** Each name that is shown: what is behind the foot of its stem, and behind the tag itself, by part. */
const names = (page: Page) => page.evaluate(async () => {
  const { harness } = window as any, { view } = harness, { ray } = await import(/* @vite-ignore */ "/src/solid/view/camera.ts" as string);
  const at = (x: number, y: number) => view.content.hit(ray(view.camera, view.screen, x, y), view.camera.rise)?.id ?? null;
  return [...view.signs.shown].map(([id, el]: [string, HTMLElement]) => {
    const [, left, top] = /translate(?:3d)?\(([-\d.]+)px, ?([-\d.]+)px/.exec(el.style.transform)!.map(Number), wide = parseFloat(el.style.width), stem = parseFloat(el.style.getPropertyValue("--sbv-stem")), under = el.hasAttribute("data-under"), high = el.offsetHeight;
    const x = left + wide / 2;
    return { id, name: el.textContent, opacity: Number(el.style.opacity), foot: at(x, under ? top - stem : top + high + stem), behind: [0.05, 0.5, 0.95].map((share) => at(left + share * wide, top + high / 2)) };
  });
});

for (const angle of ["front", "side"] as const) test(`from the ${angle}, every name stands on its own part and in front of no other`, async ({ page }) => {
  await open(page, "slate=part");
  await still(page);
  await page.evaluate((to) => (window as any).harness.view.view(to), angle);
  await page.waitForTimeout(300);
  await still(page);
  const shown = await names(page);
  expect(shown.map((one) => one.name)).toContain("Mounting plate");
  expect(shown.length).toBeGreaterThanOrEqual(3);
  for (const { id, name, foot, behind } of shown) {
    expect([name, foot]).toEqual([name, `p:${id}`]);
    expect([name, behind.filter((one) => one && one !== `p:${id}`)]).toEqual([name, []]);
  }
});

test("the words on the notes are gone before the first name comes", async ({ page }) => {
  await open(page, "slate=part");
  await still(page);
  const seen = await page.evaluate(async () => {
    const { view } = (window as any).harness, scene = view.scene, real = scene.draw.bind(scene), out: Array<[number, number, number]> = [];
    let words = 0;
    scene.draw = (s: unknown, reach: unknown, opacity: number) => { words = opacity; return real(s, reach, opacity); };
    for (let tilt = 50; tilt <= 70; tilt += 0.5) { view.camera = { ...view.camera, tilt }; view.draw(performance.now()); out.push([tilt, words, Math.max(0, ...[...view.signs.shown.values()].map((el: any) => Number(el.style.opacity)))]); }
    return out;
  });
  for (const [tilt, words, name] of seen) expect([tilt, Math.min(words, name)]).toEqual([tilt, 0]);
  expect(seen[0]).toEqual([50, 1, 0]);
  expect(seen[seen.length - 1]).toEqual([70, 0, 1]);
});

test("words lie beside a hole cut through them, and a hole with a name keeps it", async ({ page }) => {
  await open(page, "slate=part&wait");
  await page.evaluate(() => {
    const { harness } = window as any, one = (id: string, x: number, y: number, width: number, height: number, more = {}) => ({ options: { id, text: id, xPos: x, yPos: y, width, height, shape: "rectangle", vectorPath: "rectangle", borderWidth: 0, backgroundColor: "#7c9cc4", fontColor: "#1b1b1b", fontSize: 28, ...more }, relationships: { associations: [] } });
    harness.slate = { options: { containerStyle: { backgroundColor: "#ffffff" }, space3d: { v: 1, unit: "mm", mmPerUnit: 0.1 } }, nodes: [one("Plate", 200, 200, 600, 400, { solidThickness: 30 }), one("pocket", 400, 300, 200, 200, { text: "Pocket", solidKind: "cut", solidDepth: 12, backgroundColor: "#ffffff" }),
      one("Ring", 900, 200, 300, 300, { solidThickness: 30 }), one("bore", 904, 204, 292, 292, { text: "", solidKind: "cut", backgroundColor: "#ffffff" })] };
    harness.mount();
  });
  await still(page);
  await page.waitForTimeout(300);
  const words = await page.evaluate(() => { const { content } = (window as any).harness.view, at = content.parts.get("Plate").origin; return JSON.parse(content.stuck).filter((s: any) => s.kind === "words").map(({ x, y, w, h }: any) => ({ x: x + at[0], y: -(y + at[1]), w, h })); });
  // The plate's words, and none for the ring, whose hole takes their place: its name stands in the corner view too.
  expect(words).toHaveLength(1);
  const [{ x, y, w, h }] = words;
  expect(x + w / 2 <= 400 || x - w / 2 >= 600 || y + h / 2 <= 300 || y - h / 2 >= 500).toBe(true);
  expect(x - w / 2 >= 200 && x + w / 2 <= 800 && y - h / 2 >= 200 && y + h / 2 <= 600).toBe(true);
  // In the corner view the pocket's name does not cover the plate's words.
  const covered = await page.evaluate(async () => {
    const { view } = (window as any).harness, { project } = await import(/* @vite-ignore */ "/src/solid/view/camera.ts" as string), tag = view.signs.shown.get("c:pocket").getBoundingClientRect();
    return view.content.wordCorners(view.camera.rise).some((corners: any[]) => { const at = corners.map((c) => project(view.camera, view.screen, c)), xs = at.map((p) => p.x), ys = at.map((p) => p.y); return Math.min(...xs) < tag.right && Math.max(...xs) > tag.left && Math.min(...ys) < tag.bottom && Math.max(...ys) > tag.top; });
  });
  expect(covered).toBe(false);
  for (const angle of ["corner", "front"]) {
    await page.evaluate((to) => (window as any).harness.view.view(to), angle);
    await page.waitForTimeout(300);
    await still(page);
    expect([angle, (await names(page)).filter((one) => one.opacity === 1).map((one) => one.name).sort()]).toEqual([angle, angle === "corner" ? ["Pocket", "Ring"] : ["Plate", "Pocket", "Ring"]]);
  }
});
