// Every kind of note as it stands up when it is presented (src/solid/view/solid-bodies.ts): its first frame is the flat
// slate, it gets up, and the way back ends on the same picture. The kinds are those of tests/harness/solid-view/kinds.ts.
import { expect, test, type Page } from "@playwright/test";
import { GRAPHICS_REMARK } from "../harness/solid-view/graphics-remark";

test.use({ viewport: { width: 1440, height: 900 }, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--font-render-hinting=none", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });

let wrong: string[] = [];
test.beforeEach(() => { wrong = []; });
test.afterEach(() => { expect(wrong).toEqual([]); });
const open = async (page: Page, query: string) => {
  page.on("pageerror", (error) => wrong.push(error.message.slice(0, 300)));
  page.on("console", (message) => { if (/shader|webgl/i.test(message.text()) && message.type() !== "info" && !GRAPHICS_REMARK.test(message.text())) wrong.push(message.text().slice(0, 300)); });
  await page.goto(`/tests/harness/solid-view/index.html?bare&present&wait&${query}`);
  await page.waitForFunction(() => (window as any).harness?.ready);
};
/** The slate from straight above, every kind lit, and the shot of all of it standing; prepared, and the flat one shown. */
const lift = (page: Page) => page.evaluate(async () => {
  const w = window as any, { harness } = w, view = harness.mount(), { boxes, nodes } = harness.slate;
  view.invalidate = () => {};
  const right = Math.max(...boxes.map((b: any) => b.x + b.width)), foot = Math.max(...boxes.map((b: any) => b.y + b.height)), k = Math.max((right + 60) / innerWidth, (foot + 60) / innerHeight);
  w.flat = { x: -60, y: -60, width: innerWidth * k, height: innerHeight * k };
  const cast = { lit: nodes.map((node: any) => String(node.options.id)) }, to = { turn: 13, tilt: 34, lens: 0.5, rise: 1, spread: 0 };
  w.cast = cast;
  // What is framed is what stands, so all of it has to be there.
  await view.prepare({ frame: w.flat, rise: 0 }, cast);
  await view.shot({ frame: w.flat, rise: 0 }, { ms: 0 });
  w.shot = { ...to, frame: view.frameFor(to, cast, { top: 30, right: 30, bottom: 30, left: 30 }) };
  const ready = await view.prepare(w.shot, cast);
  await view.shot({ frame: w.flat, rise: 0 }, { ms: 0 });
  w.play = (shot: object) => { const { stage } = view; stage.last = 0; void view.shot(shot); w.began = stage.moving.start; w.long = stage.moving.ms; };
  w.at = (u: number) => view.stage.draw(w.began + u * w.long);
  await new Promise((done) => requestAnimationFrame(done));
  return ready;
});
/** For each kind's own box: how much of the two pictures is within 8 of 255, and how much is more than 48 apart. */
const compare = (page: Page, a: Buffer, b: Buffer) => page.evaluate(async ({ one, two }) => {
  const read = async (data: string) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d", { willReadFrequently: true })!; pen.drawImage(image, 0, 0); return pen.getImageData(0, 0, c.width, c.height); };
  const x = await read(one), y = await read(two), { flat, harness } = window as any, k = x.width / flat.width;
  return harness.slate.boxes.map((box: any) => {
    let near = 0, far = 0, all = 0;
    for (let j = Math.max(0, Math.round((box.y - flat.y) * k)); j < Math.min(x.height, Math.round((box.y + box.height - flat.y) * k)); j++) for (let i = Math.max(0, Math.round((box.x - flat.x) * k)); i < Math.min(x.width, Math.round((box.x + box.width - flat.x) * k)); i++) {
      const o = (j * x.width + i) * 4, d = Math.max(...[0, 1, 2].map((c) => Math.abs(x.data[o + c] - y.data[o + c])));
      all++; if (d <= 8) near++; if (d > 48) far++;
    }
    return { label: box.label, near: near / all, far: far / all };
  });
}, { one: a.toString("base64"), two: b.toString("base64") });

for (const group of ["registry", "menu", "outlines", "paths", "drawings", "pictures", "looks", "lines", "forms", "made"]) for (const dark of [false, true]) test(`${group}, ${dark ? "night" : "day"}: the first frame is the flat slate, every one gets up, and the way back ends where it began`, async ({ page, browserName }) => {
  await open(page, `slate=kinds-${group}&two${dark ? "&dark" : ""}`);
  expect(await lift(page)).toBe(true);
  const first = await page.screenshot({ path: test.info().outputPath("first.png") });
  await page.evaluate(() => { const { harness, flat } = window as any; harness.two.canvas.viewbox(flat.x, flat.y, flat.width, flat.height); document.getElementById("two")!.style.visibility = "visible"; document.getElementById("host")!.style.visibility = "hidden"; harness.view.root.style.visibility = "hidden"; });
  const flat = await page.screenshot({ path: test.info().outputPath("flat.png") });
  await page.evaluate(() => { document.getElementById("two")!.style.visibility = "hidden"; document.getElementById("host")!.style.visibility = "visible"; (window as any).harness.view.root.style.visibility = ""; });
  const each = await compare(page, first, flat);
  console.log(`${group}, ${dark ? "night" : "day"}`, each.map((e: any) => `${e.label} ${(e.near * 100).toFixed(1)}/${(e.far * 100).toFixed(1)}`).join(", "));
  // Up: every kind that has anything to see is seen to change.
  await page.evaluate(() => { const w = window as any; w.harness.view.cast(w.cast); w.play(w.shot); w.at(0); });
  const pressed = await page.screenshot();
  await page.evaluate(() => (window as any).at(1));
  const up = await page.screenshot({ path: test.info().outputPath("up.png") });
  expect((await compare(page, pressed, up)).filter((e: any) => e.near > 0.995).map((e: any) => e.label).filter((label: string) => !/nothing in it|refuses|no path at all/.test(label))).toEqual([]);
  // And back, exactly.
  await page.evaluate(() => { const w = window as any; w.play({ frame: w.flat, rise: 0 }); w.at(0.5); w.at(1); });
  const back = await page.screenshot({ path: test.info().outputPath("back.png") });
  // Once it lies, its pictures are drawn again for lying flat: then it is the frame before the lift was asked for, to the pixel.
  const [asPressed, asFirst] = [await compare(page, pressed, back), await compare(page, first, back)];
  expect(asPressed.filter((e: any, i: number) => e.near < 1 && asFirst[i].near < 1).map((e: any) => e.label)).toEqual([]);
  // The whole picture within the limits there are for it, and no kind of note much worse than the rest: one that is missing or doubled is.
  await page.evaluate(() => { const { flat, harness } = window as any; harness.slate.boxes = [{ label: "all", ...flat }]; });
  const [all] = await compare(page, first, flat);
  expect(all.near).toBeGreaterThanOrEqual(0.96);
  expect(all.far).toBeLessThan(0.01);
  // Safari steps a pattern by whole pixels, and by others in a picture than on the page: the edges of its 48 dots are up to one off.
  expect(each.filter((e: any) => e.near < 0.9 || e.far > (browserName === "webkit" && e.label === "pattern" ? 0.04 : 0.03))).toEqual([]);
});

for (const look of ["day", "dusk", "night"]) test(`words out of the light can still be read, ${look}`, async ({ page }) => {
  await open(page, `slate=kinds-inks${look === "night" ? "&dark" : ""}`);
  expect(await lift(page)).toBe(true);
  const read = async (lit: string[]) => {
    const places = await page.evaluate(async ({ lit, look }) => {
      const w = window as any, { view } = w.harness, { project } = await import("/src/solid/view/camera.ts" as any), shot = { ...w.shot, turn: 0, tilt: 26, look };
      await view.prepare(shot, { lit }); view.cast({ lit }); await view.shot(shot, { ms: 0 });
      return view.content.entries.filter((e: any) => !e.key.startsWith("l:")).map((e: any) => { const p = project(view.camera, { width: innerWidth, height: innerHeight }, view.stage.topOf(e.key)); return [p.x, p.y]; });
    }, { lit, look });
    const shown = (await page.screenshot({ path: test.info().outputPath(`${lit.length ? "dim" : "all"}.png`) })).toString("base64");
    return page.evaluate(async ({ shown, places }) => {
      const image = new Image(); image.src = `data:image/png;base64,${shown}`; await image.decode();
      const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); const dense = image.width / innerWidth;
      const light = (d: Uint8ClampedArray, i: number) => [0.2126, 0.7152, 0.0722].reduce((sum, k, j) => { const v = d[i + j] / 255; return sum + k * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); }, 0);
      return places.map(([x, y]: number[]) => {
        const { data } = pen.getImageData(Math.round((x - 40) * dense), Math.round((y - 12) * dense), Math.round(80 * dense), Math.round(24 * dense)), all = Array.from({ length: data.length / 4 }, (_, i) => light(data, i * 4)), count = new Map<number, number>();
        for (const v of all) { const k = Math.round(v * 200); count.set(k, (count.get(k) ?? 0) + 1); }
        // Bold capitals: their fill and the note's are the two commonest shades.
        const [a, b] = [...count].sort((p, q) => q[1] - p[1]).reduce<number[]>((two, [k]) => (two.length === 0 || (two.length === 1 && Math.abs(k - two[0]) > 6) ? [...two, k] : two), []).map((k) => { const like = all.filter((v) => Math.round(v * 200) === k); return like.reduce((sum, v) => sum + v, 0) / like.length; });
        return b === undefined ? 1 : (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      });
    }, { shown, places });
  };
  const slate = await page.evaluate(() => (window as any).harness.slate.nodes.map((n: any) => `${n.options.backgroundColor} ${n.options.fontColor}`)), dim = await read(["k0"]);
  console.log(`out of the light, ${look}`, slate.map((name: string, i: number) => `${name} ${dim[i].toFixed(1)}`).join(", "));
  // By day nothing is dimmed: a pair that its author made hard to read is as it is on the slate.
  const own = slate.map((pair: string) => { const [a, b] = pair.split(" ").map((hex) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((sum, v, k) => sum + v * [0.2126, 0.7152, 0.0722][k], 0)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); });
  expect(slate.filter((_: string, i: number) => dim[i] < Math.min(4.5, own[i] - 0.3))).toEqual([]);
});

test("a move of every kind sends the graphics card a few numbers and nothing else", async ({ page }) => {
  await open(page, "slate=kinds-many&n=48");
  const sent = await page.evaluate(async () => {
    const w = window as any, view = w.harness.mount(), flat = view.frame2d(), cast = { lit: w.harness.slate.nodes.map((n: any) => n.options.id) }, to = { turn: 13, tilt: 34, lens: 0.5, rise: 1 };
    view.invalidate = () => {};
    await view.prepare({ frame: flat, rise: 0 }, cast);
    const shot = { ...to, frame: view.frameFor(to, cast, { top: 30, right: 30, bottom: 30, left: 30 }) };
    await view.prepare(shot, cast);
    await view.shot({ frame: flat, rise: 0 }, { ms: 0 });
    const gl = view.scene.renderer.getContext(), sent: string[] = [], begin = (to: object) => { const { stage } = view; stage.last = 0; void view.shot(to); }, run = (to = 1) => { const { start, ms } = view.stage.moving ?? { start: 0, ms: 1 }; for (let u = 0; u <= to + 0.001; u += 0.02) view.stage.draw(start + u * ms); };
    for (const name of ["texImage2D", "texSubImage2D", "texStorage2D", "bufferData", "bufferSubData", "createTexture", "createBuffer", "createProgram", "compileShader", "linkProgram", "createFramebuffer", "renderbufferStorageMultisample"]) { const own = gl[name].bind(gl); gl[name] = (...args: any[]) => { sent.push(name); return own(...args); }; }
    const done = (await import("/tests/harness/solid-view/spare.ts" as any)).spare(gl);
    view.cast(cast);
    begin(shot);
    // At the press a table of numbers goes over, and the shadow gets its place; from there on nothing does. (Steps longer than this are a machine that cannot keep up, which gets a smaller shadow.)
    run(0); sent.splice(0); run();
    const up = sent.splice(0);
    begin({ frame: flat, rise: 0 });
    run(0); sent.splice(0); run();
    done();
    return { up, back: sent };
  });
  expect(sent).toEqual({ up: [], back: [] });
});

test("the bodies are fetched by a view that presents, and by no other", async ({ page }) => {
  const asked: string[] = [];
  page.on("request", (request) => { if (/solid-(stage|bodies)/.test(request.url())) asked.push(/solid-(stage|bodies)/.exec(request.url())![0]); });
  await page.goto("/tests/harness/solid-view/index.html?bare&slate=system");
  await page.waitForFunction(() => (window as any).harness?.view?.content.entries.length > 0);
  expect(asked).toEqual([]);
  await page.goto("/tests/harness/solid-view/index.html?bare&present&slate=system");
  await page.waitForFunction(() => (window as any).harness?.view?.filled);
  await expect.poll(() => [...new Set(asked)].sort()).toEqual(["solid-bodies", "solid-stage"]);
});

test("a form chosen while the talk is open is seen at the next frame that is prepared, and taken off again", async ({ page }) => {
  await open(page, "slate=kinds-looks");
  expect(await lift(page)).toBe(true);
  const up = async () => { await page.evaluate(async () => { const w = window as any, { view } = w.harness; await view.prepare(w.shot, w.cast); view.cast(w.cast); await view.shot(w.shot, { ms: 0 }); }); return page.screenshot(); };
  const say = (form: string | null) => page.evaluate(async (form) => { const { harness } = window as any; harness.apply({ operations: [{ target: { ids: ["k0"] }, changes: { solid: { form } } }] }); await new Promise((done) => setTimeout(done, 700)); }, form);
  const plain = await up();
  await say("ball metal");
  const ball = await up();
  expect(ball.equals(plain)).toBe(false);
  await say(null);
  expect((await up()).equals(plain)).toBe(true);
});

test("a note whose outline, drawing or picture cannot be read stays as it is, and the slate gets up all the same", async ({ page }) => {
  await open(page, "slate=kinds-broken");
  // Lines from a good note to some of them, and to one that is nowhere.
  await page.evaluate(() => { const { nodes } = (window as any).harness.slate; nodes[0].relationships.associations = [2, 5, 9, nodes.length - 3].map((k) => ({ id: `to${k}`, parentId: nodes[0].options.id, childId: nodes[k].options.id, lineColor: "#000000", lineWidth: 2, showChildArrow: true })); });
  expect(await lift(page)).toBe(true);
  const said = await page.evaluate(async () => {
    const w = window as any, { harness } = w, { view, slate } = harness, { stage, content } = view, { fills } = stage.front, pen = fills.canvas.getContext("2d");
    await view.shot(w.shot, { ms: 0 });
    // From all round it, too: a talk that moves freely asks for the backs of them.
    const round = { ...w.shot, turn: 170, tilt: 70 };
    const free = await view.prepare(round, w.cast); await view.shot(round, { ms: 0 });
    const bodyOf = (id: string) => stage.bodies.worn[content.entries.findIndex((entry: any) => entry.note?.id === id)]?.body, whole = (each: any) => ["positions", "pic", "rim"].every((name) => Array.from(each[name] as Float32Array).every(Number.isFinite));
    const good = slate.boxes.filter((box: any) => /^good/.test(box.label)), slot = fills.slots.get(`p:${good[1].id}`), paint = slot && pen.getImageData(slot.x + slot.w / 2, slot.y + slot.h / 2, 1, 1).data[3];
    return {
      free, problems: harness.calls.filter(([what]: [string]) => what === "problem"), good: good.map((box: any) => Boolean(bodyOf(box.id) && !bodyOf(box.id).raw)), paint,
      broken: stage.bodies.worn.flatMap((one: any, i: number) => (one && !whole(one.body) ? content.entries[i].key : [])),
      reach: [...stage.reach.min, ...stage.reach.max, ...stage.notes.b, ...Object.values(view.camera)].filter((n) => typeof n === "number" && !Number.isFinite(n)).length,
    };
  });
  expect(said).toEqual({ free: true, problems: [], good: [true, true, true], paint: 255, broken: [], reach: 0 });
  // And they are there to be seen.
  const seen = await page.screenshot({ path: test.info().outputPath("broken.png") });
  expect(new Set(seen).size).toBeGreaterThan(200);
});
