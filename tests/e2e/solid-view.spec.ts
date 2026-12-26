// The 3D view as it is drawn, on its own page (tests/harness/solid-view) on the real engine in a worker.
import { expect, test, type Page } from "@playwright/test";
import { fixture, solidFixtures } from "../fixtures/solid/index.mjs";

test.use({ viewport: { width: 1200, height: 800 }, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--font-render-hinting=none", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });

const open = async (page: Page, query: string) => {
  await page.goto(`/tests/harness/solid-view/index.html?bare&${query}`);
  await page.waitForFunction(() => (window as any).harness?.ready);
};
// The first frame says "still" for a moment before the camera sets off, so the camera is asked too.
const still = (page: Page) => page.waitForFunction(() => { const { engine, view } = (window as any).harness; return document.querySelector<HTMLElement>(".sbv")?.dataset.state === "still" && engine.builds > 0 && (view.stage ? !view.stage.moving : view.opened && !view.anim); });

/** How far apart two pictures are: the share of pixels that differ by more than 24 of 255 in any color, and the mean difference. */
const compare = (page: Page, a: Buffer, b: Buffer) => page.evaluate(async ([one, two]) => {
  const pixels = async (data: string) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); return pen.getImageData(0, 0, c.width, c.height).data; };
  const x = await pixels(one), y = await pixels(two);
  let far = 0, sum = 0;
  for (let i = 0; i < x.length; i += 4) { const d = Math.max(Math.abs(x[i] - y[i]), Math.abs(x[i + 1] - y[i + 1]), Math.abs(x[i + 2] - y[i + 2])); sum += d; if (d > 24) far++; }
  return { share: far / (x.length / 4), mean: sum / (x.length / 4) };
}, [a.toString("base64"), b.toString("base64")]);

for (const [name, query, most] of [["a system map", "slate=system", 0.012], ["a dark one", "slate=system&dark", 0.012], ["a diagram", "slate=diagram", 0.012], ["one of each kind of note", "slate=mixed", 0.012], ["one with the grid on", "slate=system&grid", 0.012]] as const) {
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

test("the grid lies under the picture and leaves it as it was, and rests when nothing happens", async ({ page }) => {
  await open(page, "slate=system&grid");
  await still(page);
  await page.waitForTimeout(400);
  /** What the scene itself draws, and how much there is on the canvas under it. */
  const both = () => page.evaluate(() => {
    const { view } = (window as any).harness, scene = view.scene.canvas as HTMLCanvasElement, under = view.back.nextElementSibling as HTMLCanvasElement;
    view.scene.draw(view.camera, view.reach, 0);
    const data = under.getContext("2d")!.getImageData(0, 0, under.width, under.height).data;
    let lines = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i]) lines++;
    return { scene: scene.toDataURL(), lines, under: Boolean(under.compareDocumentPosition(scene) & Node.DOCUMENT_POSITION_FOLLOWING) };
  });
  const frames = () => page.evaluate(() => (window as any).harness.view.scene.frames), on = await both(), before = await frames();
  expect(on.lines).toBeGreaterThan(4000);
  expect(on.under).toBe(true);
  await page.waitForTimeout(800);
  expect(await frames()).toBe(before);
  await page.evaluate(() => (window as any).harness.view.setGrid(false));
  await page.waitForTimeout(500);
  await still(page);
  const off = await both();
  expect(off.lines).toBe(0);
  expect(off.scene === on.scene).toBe(true);
});

for (const view of ["side", "front"] as const) test(`from the ${view} the numbers of the grid are the heights of the note that is chosen, and of the one in the hand`, async ({ page }) => {
  await page.addInitScript(() => {
    const { fillText, clearRect } = CanvasRenderingContext2D.prototype, words = new Map<HTMLCanvasElement, Array<{ text: string; y: number }>>();
    CanvasRenderingContext2D.prototype.clearRect = function (...args) { words.set(this.canvas, []); return clearRect.apply(this, args); };
    CanvasRenderingContext2D.prototype.fillText = function (text, x, y, ...rest) { words.get(this.canvas)?.push({ text, y }); return fillText.call(this, text, x, y, ...rest); };
    (window as any).written = words;
  });
  await open(page, "wait&grid");
  await page.evaluate(() => {
    const { harness } = window as any, note = (id: string, xPos: number, yPos: number, associations: any[] = []) => ({ options: { id, text: id, xPos, yPos, width: 202, height: 137, shape: "roundedrectangle", vectorPath: "roundedrectangle", backgroundColor: "#f9efa8", borderWidth: 0, borderColor: "#cccccc", opacity: 1, fontSize: 15, fontFamily: "Arial, sans-serif", fontColor: "#182033", textXAlign: "middle", textYAlign: "middle", rotate: { rotationAngle: 0 } }, relationships: { associations } });
    harness.slate = { options: { id: "two", name: "Two", containerStyle: { backgroundColor: "#ffffff" }, viewPort: { gridSize: 10, snapToGrid: false } }, nodes: [note("What is up", 520, 120, [{ id: "l", parentId: "What is up", childId: "Not much", lineType: "straight", lineColor: "#5b5b5b", lineWidth: 5, showChildArrow: true, showParentArrow: false }]), note("Not much", 180, 300)] };
    harness.mount();
  });
  await still(page);
  await page.evaluate((name) => (window as any).harness.view.view(name), view);
  await page.waitForTimeout(500); await still(page);
  /** The note's foot and top as the picture has them, read off the numbers beside the wall. */
  const read = (id: string) => page.evaluate((id) => {
    const { view } = (window as any).harness, s = view.camera, t = (s.turn * Math.PI) / 180, k = (s.tilt * Math.PI) / 180, scale = innerHeight / 2 / s.half;
    const y = ([a, b, c]: number[]) => innerHeight / 2 - (-(a - s.x) * Math.sin(t) * Math.cos(k) + (b - s.y) * Math.cos(t) * Math.cos(k) + (c - s.z) * Math.sin(k)) * scale;
    const all = view.content.corners(new Set([id])) as number[][], zs = all.map((p) => p[2]), edge = (z: number) => Math.max(...all.filter((p) => p[2] === z).map(y));
    const numbers = ((window as any).written.get(view.grid.canvas) ?? []).filter(({ text }: any) => /^\d+$/.test(text)).map((w: any) => ({ n: Number(w.text), y: w.y })).sort((a: any, b: any) => a.n - b.n), [a] = numbers;
    const value = (at: number) => a.n + (a.y - at) / scale / Math.sin(k);
    return { base: Math.min(...zs), label: document.querySelector(".sbv-number")!.textContent, ...(a && { foot: value(edge(Math.min(...zs))), top: value(edge(Math.max(...zs))), step: view.grid.step }) };
  }, id);
  const middle = (id: string) => page.evaluate((id) => {
    const { view } = (window as any).harness, s = view.camera, t = (s.turn * Math.PI) / 180, k = (s.tilt * Math.PI) / 180, scale = innerHeight / 2 / s.half, all = view.content.corners(new Set([id])) as number[][], [a, b, c] = [0, 1, 2].map((i) => all.reduce((sum, p) => sum + p[i], 0) / all.length);
    return { x: innerWidth / 2 + ((a - s.x) * Math.cos(t) + (b - s.y) * Math.sin(t)) * scale, y: innerHeight / 2 - (-(a - s.x) * Math.sin(t) * Math.cos(k) + (b - s.y) * Math.cos(t) * Math.cos(k) + (c - s.z) * Math.sin(k)) * scale };
  }, id);
  // No note is chosen: there are the lines, and no number that would be no note's.
  expect((await read("Not much")).step).toBeUndefined();
  for (const id of ["Not much", "What is up"]) {
    const at = await middle(id);
    await page.mouse.click(at.x, at.y);
    await page.waitForTimeout(600); await still(page);
    const is = await read(id);
    expect(Math.abs(is.foot! - is.base), `${id}: ${JSON.stringify(is)}`).toBeLessThan(is.step! / 2);
    expect(Math.abs(is.top! - is.base - 40), `${id}: ${JSON.stringify(is)}`).toBeLessThan(is.step! / 2);
  }
  // Up it goes, and all the way the number beside it is the number at the wall.
  const from = await middle("What is up");
  await page.mouse.move(from.x, from.y); await page.mouse.down();
  for (const up of [40, 90, 150, 180]) {
    await page.mouse.move(from.x, from.y - up, { steps: 6 });
    await page.waitForTimeout(400);
    const is = await read("What is up");
    expect(is.label).toBe(`Raised ${is.base} units`);
    expect(is.base).toBeGreaterThan(5);
    expect(Math.abs(is.foot! - is.base), JSON.stringify(is)).toBeLessThan(is.step! / 2);
  }
  await page.screenshot({ path: test.info().outputPath(`held-${view}.png`) });
  await page.mouse.up();
  await still(page);
});

test("a presentation has no grid, and its pictures are the same to the byte whether one is asked for or not", async ({ page }) => {
  const made = async (query: string) => {
    await open(page, `slate=system&present&wait${query}`);
    return page.evaluate(async () => {
      (window as any).harness.mount();
      const { view } = (window as any).harness, to = { turn: 20, tilt: 62, lens: 0 }, shot = { ...to, frame: { x: 0, y: 0, width: 1400, height: 1000 } };
      await view.prepare(shot, {});
      await view.shot(shot, { ms: 0 });
      view.setGrid(true);
      await new Promise((done) => setTimeout(done, 400));
      const hash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", await (await view.snapshot(1200, 800)).arrayBuffer()))].join();
      return { hash, grid: Boolean(view.grid) };
    });
  };
  const plain = await made("");
  expect(plain.grid).toBe(false);
  expect(await made("&grid")).toEqual(plain);
});

test("a note is chosen, dragged and made thicker by hand", async ({ page }) => {
  await open(page, "slate=system");
  await still(page);
  const spot = (id: string) => page.evaluate((note) => { const { view } = (window as any).harness, part = view.content.parts.get(note), s = view.camera, [x, y, z] = part.origin, m = part.shape.max; const t = (s.turn * Math.PI) / 180, k = (s.tilt * Math.PI) / 180, p = [x + m[0] / 2 - s.x, y + m[1] / 2 - s.y, z + m[2] - s.z], scale = innerHeight / 2 / s.half; return { x: innerWidth / 2 + (p[0] * Math.cos(t) + p[1] * Math.sin(t)) * scale, y: innerHeight / 2 - (-p[0] * Math.sin(t) * Math.cos(k) + p[1] * Math.cos(t) * Math.cos(k) + p[2] * Math.sin(k)) * scale }; }, id);
  // (a machine without a graphics card says in between that it is slow: not a word about the hand)
  const at = await spot("live"), calls = () => page.evaluate(() => (window as any).harness.calls.filter(([what, which]: string[]) => what !== "drag" && !(what === "problem" && which === "slow")));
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

// In the page itself, the browser goes through the page's rules for every name in every frame: with a host's own style
// sheets a thousand notes, seen from close by, stood still for up to a second while a hand turned them.
test("close to a thousand notes, the names follow the hand and no rule of the page is looked at for them", async ({ page }) => {
  await open(page, "slate=many&n=1000");
  await still(page);
  await page.addStyleTag({ content: "div,b,i{outline:3px solid red}.sbv-sign{display:none!important}" });
  await page.mouse.move(600, 400);
  await page.keyboard.down("Control");
  for (let i = 0; i < 25; i++) { await page.mouse.wheel(0, -40); await page.waitForTimeout(16); }
  await page.keyboard.up("Control");
  // Low, so that they stand; then by hand.
  await page.evaluate(() => { const { view } = (window as any).harness; view.camera = { ...view.camera, tilt: 68 }; view.invalidate(); });
  await page.waitForTimeout(300);
  await still(page);
  const read = () => page.evaluate(() => [...(window as any).harness.view.signs.shown as Map<string, HTMLElement>].map(([id, el]) => { const s = getComputedStyle(el), box = el.getBoundingClientRect(); return { id, at: el.style.transform, look: [s.display, s.outlineStyle, getComputedStyle(el.lastElementChild!).outlineStyle, s.borderRadius, Math.round(box.height)].join(" ") }; }));
  const before = await read();
  expect(before.length).toBeGreaterThan(20);
  expect(new Set(before.map((one) => one.look))).toEqual(new Set(["flex none none 12px 24"]));
  await page.mouse.move(100, 700);
  await page.mouse.down({ button: "right" });
  await page.mouse.move(160, 700, { steps: 6 });
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  const now = await read(), was = new Map(before.map((one) => [one.id, one.at])), both = now.filter((one) => was.has(one.id));
  await page.mouse.up({ button: "right" });
  expect(both.length).toBeGreaterThan(10);
  expect(both.filter((one) => one.at === was.get(one.id))).toEqual([]);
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

test.describe("presenting", () => {
  const margins = { top: 64, right: 40, bottom: 120, left: 40 };
  const present = async (page: Page, query: string) => { await open(page, `${query}&present`); return page.evaluate(() => getComputedStyle(document.querySelector(".sbv")!).visibility); };

  test("hidden until the first shot, whose flat frame is the 2D canvas; then the slate rises, and settles into the same frame", async ({ page }) => {
    expect(await present(page, "slate=system-in-layers&two")).toBe("hidden");
    const frame = await page.evaluate(async () => {
      const { harness } = window as any;
      await new Promise((done) => setTimeout(done, 400));
      const { x, y, width, height } = harness.two.canvas.viewbox(), frame = { x, y, width, height };
      const ready = await harness.view.prepare({ frame, turn: 13, tilt: 34, lens: 0.5 }, {});
      return { frame, ready, seen: getComputedStyle(document.querySelector(".sbv")!).visibility };
    });
    expect([frame.ready, frame.seen]).toEqual([true, "hidden"]);
    await page.evaluate((f) => (window as any).harness.view.shot({ frame: f, rise: 0 }, { ms: 0 }), frame.frame);
    const three = await page.screenshot();
    await page.evaluate((f) => (window as any).harness.view.shot({ frame: f, turn: 13, tilt: 34, lens: 0.5 }, { ms: 300 }), frame.frame);
    const risen = await page.screenshot();
    await page.evaluate((f) => (window as any).harness.view.shot({ frame: f, rise: 0 }, { ms: 300 }), frame.frame);
    const back = await page.screenshot();
    await page.evaluate(() => { document.getElementById("two")!.style.visibility = "visible"; document.getElementById("host")!.style.display = "none"; });
    const two = await page.screenshot(), first = await compare(page, three, two);
    console.log("presenting: the first frame against 2D", first);
    expect(first.share).toBeLessThan(0.012);
    expect((await compare(page, risen, three)).share).toBeGreaterThan(0.1);
    expect((await compare(page, back, three)).share).toBeLessThan(0.001);
  });

  test("a cast: what is hidden is gone, what is lit has its 2D color, what is not lit is darker", async ({ page }) => {
    await present(page, "slate=system-in-layers");
    const seen = await page.evaluate(async (margins) => {
      const { harness } = window as any, { view } = harness, to = { turn: 13, tilt: 34, lens: 0.5 }, lit = ["orders", "users"], cast = { lit, hidden: ["search"], up: { orders: 16 } };
      if (!(await view.prepare({ ...to, frame: { x: 0, y: 0, width: 100, height: 100 } }, cast))) return null;
      view.cast(cast);
      await view.shot({ ...to, frame: view.frameFor(to, { lit: ["data"] }, margins) }, { ms: 0 });
      const { project } = await import("/src/solid/view/camera.ts" as any), screen = { width: innerWidth, height: innerHeight };
      // Clear of its words: near the edge of a plate, and close under the words on a pillow (the two ellipses), which is level there and nowhere else.
      const spot = (id: string, share = lit.includes(id) ? 0.15 : 0.38) => { const part = view.content.parts.get(id), [x, y, z] = view.stage.topOf(`p:${id}`), { min, max } = part.shape; const at = project(view.camera, screen, [x, y - (max[1] - min[1]) * share, z]); return { x: Math.round(at.x), y: Math.round(at.y), color: part.color.slice(0, 3).map((c: number) => Math.round(c * 255)) }; };
      return Object.fromEntries(["orders", "users", "search", "files", "data"].map((id) => [id, spot(id)]));
    }, margins);
    expect(seen).not.toBeNull();
    const shown = await page.screenshot({ scale: "css" }), at = (id: string) => page.evaluate(async ({ data, x, y }) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); return [...pen.getImageData(x, y, 1, 1).data].slice(0, 3); }, { data: shown.toString("base64"), ...seen![id] });
    const off = (a: number[], b: number[]) => Math.max(...a.map((v, i) => Math.abs(v - b[i]))), sum = (a: number[]) => a[0] + a[1] + a[2];
    for (const id of ["orders", "users"]) expect(off(await at(id), seen![id].color)).toBeLessThanOrEqual(2);
    expect(sum(await at("files"))).toBeLessThan(sum(seen!.files.color) * 0.85);
    // Where the hidden note was is the frame it stood on, out of the light.
    expect(off(await at("search"), await at("data"))).toBeLessThan(12);
  });

  // Each of the 26 by itself, with the time a test of many frames has: drawn in software, all of them together took longer than five minutes.
  for (const { id, model } of solidFixtures()) if (model.solids.length && model.solids.length <= 600 && id !== "picture-notes") {
    test(`the notes a frame is asked for are inside the margins, layers apart too: ${id}`, async ({ page }) => {
      test.setTimeout(120_000);
      await present(page, `slate=${id}&calm`);
      const off = await page.evaluate(async (margins) => {
        const { view } = (window as any).harness, { project } = await import("/src/solid/view/camera.ts" as any), screen = { width: innerWidth, height: innerHeight }, out: any[] = [];
        for (const to of [{ turn: 13, tilt: 34, lens: 0.5 }, { turn: -10, tilt: 43, lens: 0.4, spread: 1 }]) {
          const ready = await view.prepare({ ...to, frame: { x: 0, y: 0, width: 1000, height: 700 } }, {});
          await view.shot({ ...to, frame: view.frameFor(to, {}, margins) }, { ms: 900 });
          const seen = view.stage.corners(view.stage.cast, { rise: 1, spread: to.spread ?? 0 }).map((p: any) => project(view.camera, screen, p)), x = seen.map((p: any) => p.x), y = seen.map((p: any) => p.y);
          out.push(ready, Math.max(margins.left - Math.min(...x), Math.max(...x) - (screen.width - margins.right), margins.top - Math.min(...y), Math.max(...y) - (screen.height - margins.bottom)) < 0.5);
        }
        return out;
      }, margins);
      expect([id, ...off]).toEqual([id, true, true, true, true]);
    });
  }

  test("a step with a picture its host will not share stays flat", async ({ page }) => {
    // There for the canvas to show, and without the word that lets the page read it (it names another site: with no word at all, Playwright adds one that lets everybody).
    const body = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
    await page.route("https://example.com/**", (route) => route.fulfill({ contentType: "image/png", body, headers: { "access-control-allow-origin": "https://another.example" } }));
    await present(page, "slate=picture-notes");
    const ask = (cast: object) => page.evaluate((c) => (window as any).harness.view.prepare({ frame: { x: 0, y: 0, width: 1100, height: 500 }, tilt: 34 }, c), cast);
    expect(await ask({})).toBe(false);
    expect(await ask({ hidden: ["photo", "sign"] })).toBe(true);
  });

  test("a step with a picture that is nowhere rises without it, as the canvas shows none there", async ({ page }) => {
    await page.route("https://example.com/**", (route) => route.abort());
    await present(page, "slate=picture-notes");
    expect(await page.evaluate(() => (window as any).harness.view.prepare({ frame: { x: 0, y: 0, width: 1100, height: 500 }, tilt: 34 }, {}))).toBe(true);
  });

  test("a press goes through to the page, and preparing the next step changes nothing on screen", async ({ page }) => {
    await present(page, "slate=boss-on-plate");
    await page.evaluate(async (margins) => { const { view } = (window as any).harness, to = { turn: 12, tilt: 41, lens: 0.6 }; await view.prepare({ ...to, frame: { x: 0, y: 0, width: 900, height: 600 } }, {}); await view.shot({ ...to, frame: view.frameFor(to, {}, margins) }, { ms: 0 }); }, margins);
    await still(page);
    // The page itself would scroll under the wheel.
    await page.evaluate(() => { document.documentElement.style.overflow = "hidden"; });
    const camera = () => page.evaluate(() => ({ ...(window as any).harness.view.camera })), at = await camera();
    await page.mouse.move(600, 400);
    await page.mouse.down();
    await page.mouse.move(700, 450, { steps: 4 });
    await page.mouse.up();
    await page.mouse.wheel(0, 200);
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => [(window as any).harness.calls, (window as any).harness.pointer ?? null, Boolean(document.elementFromPoint(600, 400)?.closest(".sbv"))])).toEqual([[], null, false]);
    expect(await camera()).toEqual(at);
    const before = await page.screenshot();
    expect(await page.evaluate(() => (window as any).harness.view.prepare({ frame: { x: 200, y: 200, width: 200, height: 130 }, tilt: 20, turn: -30 }, { lit: [], flat: ["plate"] }))).toBe(true);
    expect((await compare(page, before, await page.screenshot())).share).toBe(0);
  });

  test("a still is the picture on screen, its background too, at any size", async ({ page }) => {
    await open(page, "slate=system-in-layers&present&wait");
    const [same, large] = await page.evaluate(async (margins) => {
      const { harness } = window as any;
      harness.slate = { ...harness.slate, options: { ...harness.slate.options, containerStyle: { backgroundColor: "#ffffff", backgroundColorAsGradient: true, backgroundGradientColors: ["#ffe9c9", "#bcd8ff"], backgroundGradientAngle: 90 } } };
      harness.mount();
      const { view } = harness, to = { turn: 13, tilt: 34, lens: 0.5 };
      await view.prepare({ ...to, frame: { x: 0, y: 0, width: 1400, height: 1100 } }, {});
      await view.shot({ ...to, frame: view.frameFor(to, {}, margins) }, { ms: 0 });
      const text = async (blob: Blob) => new Promise<string>((done) => { const reader = new FileReader(); reader.onload = () => done(String(reader.result).split(",")[1]); reader.readAsDataURL(blob); });
      return [await text(await view.snapshot(1200, 800)), await text(await view.snapshot(1920, 1280))];
    }, margins);
    await still(page);
    const shown = await page.screenshot({ scale: "css" }), apart = await compare(page, shown, Buffer.from(same, "base64"));
    console.log("a still against the screen", apart);
    expect(apart.share).toBeLessThan(0.01);
    expect(await page.evaluate(async (data) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); return [image.width, image.height]; }, large)).toEqual([1920, 1280]);
  });
});
