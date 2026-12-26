// Presenting in 3D as it is drawn (src/solid/view/solid-stage.ts), on the real engine in a worker, with the clock in the test's hands.
import { expect, test, type Page } from "@playwright/test";

// One pixel to a pixel of the page: places are read from pictures of it.
test.use({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 1, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });

const open = async (page: Page, query: string) => {
  page.on("console", (message) => { if (/shader|webgl/i.test(message.text()) && message.type() !== "info") wrong.push(message.text().slice(0, 300)); });
  await page.goto(`/tests/harness/solid-view/index.html?bare&present&wait&${query}`);
  await page.waitForFunction(() => (window as any).harness?.ready);
  await page.evaluate((dark) => { const { harness } = window as any; if (dark) harness.slate = { ...harness.slate, options: { ...harness.slate.options, containerStyle: { backgroundColor: "#0b1030" } } }; harness.mount().invalidate = () => {}; }, /&dark/.test(query));
};
let wrong: string[] = [];
test.beforeEach(() => { wrong = []; });
test.afterEach(() => { expect(wrong).toEqual([]); });
type Rgb = [number, number, number];
/** Two pictures of the page: how many of their pixels are within 8 of 255 and more than 48 apart, and more than 16; and the colors of one at some places. */
const against = (page: Page, a: Buffer, b: Buffer, places: Array<[number, number]> = []) => page.evaluate(async ({ one, two, places }) => {
  const read = async (data: string) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); return pen.getImageData(0, 0, c.width, c.height); };
  const x = await read(one), y = await read(two), off = (i: number) => Math.max(Math.abs(x.data[i] - y.data[i]), Math.abs(x.data[i + 1] - y.data[i + 1]), Math.abs(x.data[i + 2] - y.data[i + 2])), count = { near: 0, moved: 0, far: 0 };
  for (let i = 0; i < x.data.length; i += 4) { const d = off(i); if (d <= 8) count.near++; if (d > 16) count.moved++; if (d > 48) count.far++; }
  // The mean color of a patch, 21 across: a note that is missing, or its words, changes it; how the edge of one letter is smoothed does not.
  const patch = ([px, py]: number[]) => { const sum = [0, 0, 0, 0, 0, 0]; let n = 0; for (let j = Math.max(0, Math.round(py) - 10); j <= Math.min(x.height - 1, Math.round(py) + 10); j++) for (let i = Math.max(0, Math.round(px) - 10); i <= Math.min(x.width - 1, Math.round(px) + 10); i++) { const o = (j * x.width + i) * 4; n++; for (const k of [0, 1, 2]) { sum[k] += x.data[o + k]; sum[k + 3] += y.data[o + k]; } } return Math.max(...[0, 1, 2].map((k) => Math.abs(sum[k] - sum[k + 3]) / n)); };
  const all = x.data.length / 4, at = ([px, py]: number[]) => (Math.round(py) * x.width + Math.round(px)) * 4;
  return { near: count.near / all, moved: count.moved / all, far: count.far / all, places: places.map((p) => ({ off: off(at(p)), is: [...x.data.slice(at(p), at(p) + 3)], patch: patch(p) })) };
}, { one: a.toString("base64"), two: b.toString("base64"), places });

test.describe("the first frame is the flat slate", () => {
  const whole = { x: 0, y: 0, width: 1360, height: 765 };
  for (const [name, query, frame] of [
    ["a system map", "talk-system", { x: 20, y: -10, width: 1600, height: 900 }], ["a roadmap with drawn shapes", "talk-roadmap", { x: -200, y: -680, width: 2400, height: 1350 }], ["a part with holes", "talk-part", { x: 180, y: 30, width: 1280, height: 720 }],
    ["long words", "long-words", whole], ["pictures", "pictures", { ...whole, width: 1520, height: 855 }], ["a gradient behind it all", "gradient", whole], ["frames with notes in them", "system-in-layers", { x: -60, y: -60, width: 1920, height: 1080 }], ["a turned view", "talk-system&roll", { x: 20, y: -10, width: 1600, height: 900 }],
  ] as const) for (const [size, width, height] of [["wide", 1440, 810], ["a phone", 390, 844]] as const) test(`${name}, ${size}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page, `slate=${query}&two`);
    const roll = query.endsWith("&roll") ? 12 : 0, tall = (frame.width * height) / width, view = { ...frame, y: frame.y - (tall - frame.height) / 2, height: tall };
    const middles = await page.evaluate(async ({ view, roll }) => {
      const { harness } = window as any, shot = { frame: view, rise: 0, turn: roll };
      await harness.view.prepare({ ...shot, rise: 1, tilt: 30 }, {});
      await harness.view.shot(shot, { ms: 0 });
      const { project } = await import("/src/solid/view/camera.ts" as any), { stage, content } = harness.view;
      return content.entries.filter((e: any) => !e.key.startsWith("l:")).map((e: any) => project(harness.view.camera, { width: innerWidth, height: innerHeight }, stage.topOf(e.key))).map((p: any) => [p.x, p.y]).filter(([x, y]: number[]) => x > 3 && y > 3 && x < innerWidth - 3 && y < innerHeight - 3);
    }, { view, roll });
    const three = await page.screenshot({ path: test.info().outputPath("first.png") });
    await page.evaluate(({ view, roll }) => {
      const { harness } = window as any, two = document.getElementById("two")!;
      harness.two.canvas.viewbox(view.x, view.y, view.width, view.height);
      two.style.visibility = "visible";
      if (roll) { two.style.transform = `rotate(${roll}deg)`; }
      document.getElementById("host")!.style.visibility = "hidden";
    }, { view, roll });
    if (roll) {
      // Past the corners of the turned canvas there is nothing to compare with.
      const mask = `polygon(${[[0.3, 0.3], [0.7, 0.3], [0.7, 0.7], [0.3, 0.7]].map(([x, y]) => `${x * 100}% ${y * 100}%`).join(",")})`;
      await page.evaluate((mask) => { document.body.style.clipPath = mask; }, mask);
    }
    const keep = (name: string) => ({ path: test.info().outputPath(`${name}.png`) }), two = await page.screenshot(keep("flat"));
    let first = three;
    if (roll) { await page.evaluate(() => { document.getElementById("two")!.style.visibility = "hidden"; document.getElementById("host")!.style.visibility = "visible"; }); first = await page.screenshot(keep("first")); }
    const inside = roll ? middles.filter(([x, y]: number[]) => x > width * 0.31 && x < width * 0.69 && y > height * 0.31 && y < height * 0.69) : middles;
    const { near, far, places } = await against(page, first, two, inside);
    console.log(`first frame, ${name}, ${size}: ${(near * 100).toFixed(2)}% within 8, ${(far * 100).toFixed(2)}% over 48, ${places.filter((p) => p.patch > 8).length} of ${places.length} middles off`);
    test.info().annotations.push({ type: "difference", description: JSON.stringify({ near, far }) });
    expect(near).toBeGreaterThanOrEqual(0.96);
    expect(far).toBeLessThan(0.01);
    expect(places.filter((p) => p.patch > 8)).toEqual([]);
  });
});

test("a line as see-through as its slate has it is that in 3D too, and the words take the page's rules for type", async ({ page }) => {
  await open(page, "slate=talk-system");
  const colors = await page.evaluate(async () => {
    const { harness } = window as any, frame = { x: 20, y: -10, width: 1600, height: 900 };
    harness.slate = { ...harness.slate, nodes: harness.slate.nodes.map((node: any) => ({ ...node, relationships: { ...node.relationships, associations: node.relationships?.associations?.map((join: any) => ({ ...join, lineOpacity: 0.4 })) }, options: { ...node.options } })) };
    document.getElementById("host")!.style.setProperty("-webkit-font-smoothing", "antialiased");
    harness.view.destroy();
    harness.mount().invalidate = () => {};
    const { scene } = harness.view, place = scene.moveLines.bind(scene);
    let drawn: number[] = [];
    scene.moveLines = (lines: any[]) => { drawn = lines.map((line) => Math.round(line.alpha * 100)); place(lines); };
    await harness.view.prepare({ frame, rise: 0 }, {});
    await harness.view.shot({ frame, rise: 0 }, { ms: 0 });
    const { content } = harness.view;
    return { lines: [...new Set(drawn)], type: getComputedStyle(content.words.canvas).getPropertyValue("-webkit-font-smoothing"), shown: content.words.canvas.getBoundingClientRect().width };
  });
  expect(colors).toEqual({ lines: [40], type: process.platform === "darwin" ? "antialiased" : colors.type, shown: 0 });
});

for (const [name, slow, ready] of [["the first frame of a cold graphics driver, however long, does not make the talk flat", 1, true], ["a computer that is slow at every frame does", 99, false]] as const) test(name, async ({ page }) => {
  // strict: as in a talk, where a slow computer is told from a quick one.
  await open(page, "slate=talk-system&strict");
  test.skip(await page.evaluate(() => { const gl = (window as any).harness.view.scene.renderer.getContext(); return /swiftshader|llvmpipe|software/i.test(gl.getParameter(gl.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER)); }), "drawn in software");
  expect(await page.evaluate(async (slow) => {
    const { harness } = window as any, { view } = harness, frame = { x: 20, y: -10, width: 1600, height: 900 };
    view.destroy();
    const next = harness.mount();
    next.invalidate = () => {};
    const { scene } = next, gl = scene.renderer.getContext(), read = gl.readPixels.bind(gl);
    let reads = 0;
    gl.readPixels = (...args: any[]) => { if (reads++ < slow) { const end = performance.now() + 400; while (performance.now() < end); } read(...args); };
    const there = await next.prepare({ frame, rise: 1, tilt: 30 }, {});
    return [there, reads > 0];
  }, slow)).toEqual([ready, true]);
});

test("a graphics driver that will not take a shader keeps the talk flat", async ({ page }) => {
  await open(page, "slate=talk-system");
  expect(await page.evaluate(async () => {
    const { harness } = window as any, frame = { x: 20, y: -10, width: 1600, height: 900 };
    harness.view.destroy();
    const next = harness.mount();
    next.invalidate = () => {};
    const gl = next.scene.renderer.getContext(), read = gl.getProgramParameter.bind(gl);
    gl.getProgramParameter = (program: WebGLProgram, what: number) => (what === gl.LINK_STATUS ? false : read(program, what));
    return next.prepare({ frame, rise: 1, tilt: 30 }, {});
  })).toBe(false);
  expect(wrong.length).toBeGreaterThan(0);
  wrong = [];
});

/** The lift of the system map's third step, prepared and pressed; then `at(u)` draws the moment u of it. */
const lift = (page: Page, look?: string) => page.evaluate(async (look) => {
  const w = window as any, { view, steps } = w.harness, { lit } = steps[2], margins = { top: 64, right: 40, bottom: 96, left: 40 }, flat = { x: 60, y: 40, width: 996, height: 560 }, angle = { tilt: 32, turn: 13, lens: 0.62 };
  await view.prepare({ frame: flat, rise: 0 }, {});
  // The light runs along the links between what is lit, in the order of the slate.
  const hops = view.content.lines.map(({ id }: any) => id).filter((id: string) => { const end = view.content.ends.get(id); return lit.includes(end.from) && lit.includes(end.to); }).map((id: string) => [id]);
  const cast = { lit, up: Object.fromEntries(lit.map((id: string) => [id, 16])), hops }, made = { shot: { ...angle, ...(look && { look }), frame: view.frameFor(angle, cast, margins) }, cast };
  const ready = await view.prepare(made.shot, made.cast);
  await view.shot({ frame: flat, rise: 0 }, { ms: 0 });
  await new Promise((done) => requestAnimationFrame(done));
  w.over = false;
  w.made = made;
  w.play = (shot: object) => { const { stage } = view; stage.last = 0; void view.shot(shot).then(() => { w.over = true; }); w.began = stage.moving.start; w.long = stage.moving.ms; };
  w.flat = flat;
  w.at = (u: number) => view.stage.draw(w.began + u * w.long);
  return { ready, lit: made.cast.lit };
}, look);
const press = (page: Page) => page.evaluate(() => { const w = window as any; w.harness.view.cast(w.made.cast); w.play(w.made.shot); });
const at = (page: Page, u: number) => page.evaluate((u) => (window as any).at(u), u);

for (const query of ["talk-system", "talk-system&dark"]) for (const look of ["day", "dusk", "night", "paper", "drafting"]) test(`what is lit has exactly its own color by ${look}, ${query}`, async ({ page }) => {
  await open(page, `slate=${query}`);
  const { ready, lit } = await lift(page, look);
  expect(ready).toBe(true);
  await press(page);
  await at(page, 1);
  const seen = await page.evaluate(async (lit) => {
    const { view } = (window as any).harness, { project } = await import("/src/solid/view/camera.ts" as any);
    return lit.map((id: string) => { const part = view.content.parts.get(id), [x, y, z] = view.stage.topOf(`p:${id}`), { min, max } = part.shape, p = project(view.camera, { width: innerWidth, height: innerHeight }, [x, y - (max[1] - min[1]) * 0.34, z]); return { place: [p.x, p.y], is: part.color.slice(0, 3).map((c: number) => Math.round(c * 255)) }; });
  }, lit!);
  const shown = await page.screenshot(), { places } = await against(page, shown, shown, seen.map((s: any) => s.place));
  places.forEach((p, i) => expect(Math.max(...p.is.map((c, k) => Math.abs(c - (seen[i].is as Rgb)[k])))).toBeLessThanOrEqual(2));
});

test("something happens: the shadow first, while the camera still looks straight down, and then the whole picture", async ({ page }) => {
  await open(page, "slate=talk-system");
  await lift(page);
  await press(page);
  await at(page, 0);
  const start = await page.screenshot();
  await at(page, 0.14);
  const early = await page.evaluate(() => { const { camera } = (window as any).harness.view; return [camera.tilt, camera.turn, camera.light > 0.05]; }), shade = await against(page, start, await page.screenshot());
  expect(early).toEqual([0, 0, true]);
  expect(shade.near).toBeLessThan(0.995);
  await at(page, 1);
  expect((await against(page, start, await page.screenshot())).moved).toBeGreaterThan(0.25);
});

test("by a page's own clock, any moment of a move is one picture however it is come to, and a sway is no part of it", async ({ page }) => {
  await open(page, "slate=talk-system");
  // Up from the flat slate, and on to a second place in another light: each made from where it sets out, at its own ms.
  await page.evaluate(async () => {
    const w = window as any, { view } = w.harness, frame = { x: 20, y: -10, width: 1600, height: 900 };
    const flat = { frame, rise: 0 }, one = { frame, rise: 1, tilt: 48, turn: 24 }, two = { frame: { x: 500, y: 200, width: 700, height: 394 }, rise: 1, tilt: 30, turn: -30, look: "night" };
    await view.prepare(one, {}); await view.prepare(two, {});
    // (pictures are taken between the frames here, which looks like a slow machine, and that gets smaller shadows for good)
    view.stage.keeping.add = () => {};
    let now = 1000;
    w.byClock = (k: number, ms: number, sway = [0, 0, 0]) => { const [from, to] = [[flat, one], [one, two]][k]; view.cast({}); void view.shot(from, { ms: 0 }); void view.shot(to, { ms: 1500, clock: () => ms, sway: () => sway }); view.draw(now += 16); view.draw(now += 16); return { ...view.camera }; };
  });
  // Words are drawn again for the place they stand in, so the edges of their letters may be smoothed another way: patches are compared, all over the picture.
  const all: Array<[number, number]> = []; for (let x = 20; x < 1440; x += 40) for (let y = 15; y < 810; y += 30) all.push([x, y]);
  const off = async (a: Buffer, b: Buffer) => (await against(page, a, b, all)).places.filter((p) => p.patch > 6).length;
  const seen = new Map<string, Buffer>();
  for (const [k, ms] of [[0, 200], [0, 700], [0, 1500], [1, 400], [1, 900], [1, 1500], [1, 400], [0, 1500], [1, 900], [0, 200], [1, 1500], [0, 700]]) {
    await page.evaluate(([k, ms]) => (window as any).byClock(k, ms), [k, ms]);
    const name = `${k} ${ms}`, now = await page.screenshot(), before = seen.get(name);
    if (before) expect(await off(before, now), name).toBe(0);
    else { for (const other of seen.values()) expect(await off(other, now), name).toBeGreaterThan(40); seen.set(name, now); }
  }
  const [still, swayed, after] = await page.evaluate(() => { const w = window as any; return [w.byClock(1, 1500), w.byClock(1, 1500, [5, 2, 0.1]), w.byClock(1, 1500)]; });
  expect(swayed.turn - still.turn).toBeCloseTo(5, 6); expect(swayed.tilt - still.tilt).toBeCloseTo(2, 6); expect(swayed.half / still.half).toBeCloseTo(Math.exp(-0.1), 6);
  expect(after).toEqual(still);
});

test("a move sends the graphics card a few numbers and nothing else: no picture, no shader, no shape", async ({ page }) => {
  await open(page, "slate=talk-system");
  await lift(page);
  await press(page);
  const sent = await page.evaluate(async () => {
    const w = window as any, { view } = w.harness, gl = view.scene.renderer.getContext(), sent: string[] = [];
    for (const name of ["texImage2D", "texSubImage2D", "texStorage2D", "bufferData", "bufferSubData", "createTexture", "createBuffer", "createProgram", "compileShader", "linkProgram", "createFramebuffer", "renderbufferStorageMultisample"]) { const own = gl[name].bind(gl); gl[name] = (...args: any[]) => { sent.push(name); return own(...args); }; }
    for (let u = 0; u <= 1.001; u += 0.02) w.at(u);
    const lift = sent.splice(0);
    // The way back was drawn already as well.
    w.play({ frame: w.flat, rise: 0 });
    sent.splice(0);
    for (let u = 0; u <= 1.001; u += 0.02) w.at(u);
    return { lift, settle: sent };
  });
  expect(sent).toEqual({ lift: [], settle: [] });
});

test("a settle is flat, unlit and the same picture as the flat slate from .93 on, when the 2D one comes back", async ({ page }) => {
  await open(page, "slate=talk-system");
  await lift(page);
  const flat = await page.screenshot();
  await press(page);
  await at(page, 0);
  // The words of the lift are drawn for the nearest it comes, so their edges differ a little; nothing else does.
  const first = await against(page, flat, await page.screenshot());
  console.log("the first frame of a lift against the flat one", first);
  expect(first.near).toBeGreaterThan(0.96);
  expect(first.far).toBeLessThan(0.01);
  await at(page, 1);
  await page.evaluate(() => { const w = window as any; w.play({ frame: w.flat, rise: 0 }); });
  for (const u of [0.93, 0.96, 1]) {
    await at(page, u);
    const { near, far } = await against(page, flat, await page.screenshot()), camera = await page.evaluate(() => { const { tilt, turn, lens, spread, light } = (window as any).harness.view.camera; return [tilt, turn % 360, lens, spread, light].map((v) => Math.round(v * 1e6)); });
    expect(camera).toEqual([0, 0, 0, 0, 0]);
    expect(near).toBeGreaterThan(0.999);
    expect(far).toBeLessThan(0.0005);
  }
  expect(await page.evaluate(() => (window as any).over)).toBe(true);
});

test("nothing of what a note stands on shines through between it and the dark at its foot", async ({ page }) => {
  await open(page, "slate=talk-system");
  const at = await page.evaluate(async () => {
    const { harness } = window as any;
    harness.view.cast({ lit: ["orders"] });
    await harness.view.shot({ frame: { x: 20, y: -10, width: 1600, height: 900 }, rise: 1, tilt: 32, turn: 13, lens: 0.6, look: "day" }, { ms: 0 });
    const { project } = await import("/src/solid/view/camera.ts" as any), { stage, content } = harness.view;
    return content.entries.filter((e: any) => e.key.slice(2) !== "orders" && e.part.name && stage.topOf(e.key)[2] > 20).map((e: any) => project(harness.view.camera, { width: innerWidth, height: innerHeight }, stage.topOf(e.key)));
  });
  expect(at.length).toBeGreaterThan(8);
  /** Below each note's middle, down over its front and what it stands on: places much lighter than what is over and under them. */
  const sparks = async () => page.evaluate(async ({ shown, at }) => {
    const image = new Image(); image.src = `data:image/png;base64,${shown}`; await image.decode();
    const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0);
    let found = 0;
    for (const { x, y } of at) for (let i = -30; i <= 30; i++) {
      const { data } = pen.getImageData(Math.round(x) + i, Math.round(y) + 14, 1, 50), light = Array.from({ length: 50 }, (_, k) => 0.3 * data[4 * k] + 0.59 * data[4 * k + 1] + 0.11 * data[4 * k + 2]);
      for (let k = 2; k < 48; k++) if (light[k] - Math.max(light[k - 2], light[k + 2]) > 30) found++;
    }
    return found;
  }, { shown: (await page.screenshot()).toString("base64"), at });
  const now = await sparks();
  // As it was, to know that this sees it.
  await page.evaluate(() => { const { view } = (window as any).harness, hem = view.scene.hem.material; hem.vertexShader = hem.vertexShader.replace("at.xy -= away * 1.5 / uUnit", "vec2 none = away / uUnit"); hem.needsUpdate = true; view.stage.draw(performance.now()); });
  const was = await sparks();
  console.log("sparks at the feet of notes", { now, was });
  expect(was).toBeGreaterThan(10);
  expect(now).toBeLessThan(was / 10);
});

const FILLS = ["#ff4d8d", "#ffb627", "#ff6b35", "#ffe08a", "#f2715a", "#ffc53d", "#3ddc97", "#22bb83", "#12a594", "#0f766e", "#4cc9f0", "#cfe3ff", "#2f6fed", "#1e3a8a", "#7c5cf0", "#9b5de5", "#efeaf9", "#ffffff", "#f3efe6", "#b9b09c", "#808080", "#64748b", "#1b2333", "#0b1030", "none"];
for (const ground of ["light", "dark"] as const) test(`words on notes out of the light can be read, whatever their color, on a ${ground} slate`, async ({ page }) => {
  await open(page, `slate=system${ground === "dark" ? "&dark" : ""}`);
  const cards = await page.evaluate(({ FILLS, ground }) => {
    const { harness } = window as any, light = (hex: string) => [1, 3, 5].reduce((sum, at, k) => sum + [0.2126, 0.7152, 0.0722][k] * (parseInt(hex.slice(at, at + 2), 16) / 255) ** 2.2, 0), like = harness.slate.nodes[0], base = ground === "dark" ? "#0b1030" : "#ffffff";
    const card = (id: string, x: number, y: number, fill: string) => {
      const on = light(fill === "none" ? base : fill), ink = (on + 0.05) / 0.05 > 1.05 / (on + 0.05) ? "#101828" : "#ffffff";
      return { options: { ...like.options, id, text: "HHH", xPos: x, yPos: y, width: 180, height: 90, backgroundColor: fill, fontColor: ink, fontSize: 40, fontWeight: "bold", textXAlign: "middle", textYAlign: "middle", borderWidth: 0 }, relationships: { associations: [] } };
    };
    harness.slate = { options: { ...harness.slate.options, containerStyle: { backgroundColor: base } }, nodes: [card("lit", 460, 700, "#ffb627"), ...FILLS.map((fill, i) => card(`c${i}`, (i % 5) * 230, Math.floor(i / 5) * 130, fill))] };
    harness.view.destroy();
    harness.mount().invalidate = () => {};
    return harness.slate.nodes.slice(1).map((n: any) => ({ id: n.options.id, fill: n.options.backgroundColor, ink: n.options.fontColor }));
  }, { FILLS, ground });
  const seen: string[] = [];
  for (const [look, up] of [["dusk", 0], ["night", 0], ["night", 100], ["paper", 0], ["drafting", 0], ["day", 0]] as const) {
    const at = await page.evaluate(async ({ look, up }) => {
      const { harness } = window as any, shot = { frame: { x: -40, y: -20, width: 1240, height: 840 }, rise: 1, tilt: 24, look };
      harness.view.cast({ lit: ["lit"], ...(up && { up: { lit: up } }) });
      await harness.view.shot(shot, { ms: 0 });
      const { project } = await import("/src/solid/view/camera.ts" as any), { stage, content } = harness.view, screen = { width: innerWidth, height: innerHeight };
      return content.entries.map((e: any) => ({ id: e.key.slice(2), ...project(harness.view.camera, screen, stage.topOf(e.key)) }));
    }, { look, up });
    const shown = await page.screenshot({ path: test.info().outputPath(`${look}${up || ""}.png`) });
    const found = await page.evaluate(async ({ shown, at }) => {
      const image = new Image(); image.src = `data:image/png;base64,${shown}`; await image.decode();
      const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0);
      return at.map(({ id, x, y }: any) => {
        const { data } = pen.getImageData(Math.round(x) - 34, Math.round(y) - 13, 68, 26), lights: number[] = [];
        for (let i = 0; i < data.length; i += 4) lights.push([0.2126, 0.7152, 0.0722].reduce((sum, share, k) => sum + share * (data[i + k] / 255) ** 2.2, 0));
        lights.sort((a, b) => a - b);
        // Its letters are three thick H's: they and the note each have over a sixth of the patch, so near its darkest and its lightest are the two.
        return { id, contrast: (lights[Math.floor(lights.length * 0.92)] + 0.05) / (lights[Math.floor(lights.length * 0.08)] + 0.05) };
      });
    }, { shown: shown.toString("base64"), at });
    for (const { id, contrast } of found) {
      const card = cards.find((one: any) => one.id === id);
      if (!card) continue;
      if (contrast < 4) seen.push(`${look}${up ? " held" : ""} ${card.fill} ${card.ink} ${contrast.toFixed(2)}`);
    }
  }
  expect(seen).toEqual([]);
});

for (const width of [1440, 820]) test(`words on the floor can be read in the shadow of a part held up over them, ${width}`, async ({ page }) => {
  await page.setViewportSize({ width, height: width === 820 ? 1180 : 810 });
  await open(page, "slate=talk-part");
  // Where things are is known once the slate is built.
  await page.evaluate(() => (window as any).harness.view.prepare({ frame: { x: 160, y: 0, width: 1280, height: 720 }, rise: 0, tilt: 0 }, {}));
  const seen: string[] = [];
  for (const look of ["day", "dusk", "night", "paper", "drafting"]) {
    const at = await page.evaluate(async (look) => {
      const { harness } = window as any, shot = { frame: { x: 160, y: -20, width: 1280, height: 1280 * innerHeight / innerWidth }, rise: 1, tilt: 41, turn: 12, lens: 0.62, look };
      const all = harness.slate.nodes.map((n: any) => n.options.id);
      harness.view.cast({ lit: all, up: { flange: 170 } });
      await harness.view.shot({ ...shot, frame: harness.view.frameFor(shot, { lit: all, up: { flange: 170 } }, { top: 60, right: 40, bottom: 60, left: 40 }) }, { ms: 0 });
      const { project } = await import("/src/solid/view/camera.ts" as any), { stage, view } = { stage: harness.view.stage, view: harness.view };
      return project(view.camera, { width: innerWidth, height: innerHeight }, stage.topOf("f:size"));
    }, look);
    const shown = await page.screenshot({ path: test.info().outputPath(`${look}.png`) });
    const contrast = await page.evaluate(async ({ shown, at }) => {
      const image = new Image(); image.src = `data:image/png;base64,${shown}`; await image.decode();
      const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0);
      const { data } = pen.getImageData(Math.round(at.x) - 24, Math.round(at.y) - 8, 48, 16), lights: number[] = [];
      for (let i = 0; i < data.length; i += 4) lights.push([0.2126, 0.7152, 0.0722].reduce((sum, share, k) => sum + share * (data[i + k] / 255) ** 2.2, 0));
      lights.sort((a, b) => a - b);
      // The floor is most of the patch, the letters its darkest or its lightest.
      const part = (share: number) => lights[Math.floor((lights.length - 1) * share)] + 0.05;
      return Math.max(part(0.6) / part(0.02), part(0.98) / part(0.4));
    }, { shown: shown.toString("base64"), at });
    console.log("words in shadow", width, look, contrast.toFixed(2));
    if (contrast < 4) seen.push(`${look} ${contrast.toFixed(2)}`);
  }
  expect(seen).toEqual([]);
});
