// Scenes (src/solid/view/solid-scenes.ts), as they are drawn: a camera that goes all the way round and under the slate,
// both sides of a note, light and space, and one scene gliding into the next. The clock is in the test's hands.
import { expect, test, type Page } from "@playwright/test";

test.use({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, launchOptions: async ({ browserName }, use) => { await use(browserName === "chromium" ? { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", ...(process.platform === "darwin" ? ["--use-angle=metal"] : [])] } : {}); } });

let wrong: string[] = [];
test.beforeEach(() => { wrong = []; });
test.afterEach(() => { expect(wrong).toEqual([]); });
/** Notes in place of the page's own slate, if any are given. */
const open = async (page: Page, query: string, notes?: Array<Record<string, any>>, ground?: string) => {
  page.on("pageerror", (error) => wrong.push(error.message.slice(0, 300)));
  page.on("console", (message) => { if (/shader|webgl/i.test(message.text()) && message.type() !== "info") wrong.push(message.text().slice(0, 300)); });
  await page.goto(`/tests/harness/solid-view/index.html?bare&present&wait&${query}`);
  await page.waitForFunction(() => (window as any).harness?.ready);
  await page.evaluate(async ({ notes, ground }) => {
    const w = window as any, { harness } = w;
    if (notes) { const { note, slate } = await import("/tests/harness/solid-view/slates.ts" as any); harness.slate = slate(notes.map(({ id, x, y, w: width, h, ...more }: any) => note(id, x, y, width, h, more))); }
    if (ground) harness.slate.options = { ...harness.slate.options, containerStyle: { backgroundColor: ground } };
    const view = harness.mount();
    view.invalidate = () => {};
    w.show = async (shot: any, cast: any = {}) => { const ready = await view.prepare(shot, cast); view.cast(cast); await view.shot(shot, { ms: 0 }); return ready; };
    w.whole = (shot: any, cast: any = {}) => ({ ...shot, frame: view.frameFor(shot, cast, { top: 30, right: 30, bottom: 30, left: 30 }) });
    w.play = (shot: object) => { const { stage } = view; stage.last = 0; void view.shot(shot); w.began = stage.moving.start; w.long = stage.moving.ms; };
    w.at = (u: number) => view.stage.draw(w.began + u * w.long);
  }, { notes, ground });
};
const show = (page: Page, shot: object, cast: object = {}) => page.evaluate(([shot, cast]) => (window as any).show(shot, cast), [shot, cast]);
const ANGLE = { turn: 200, tilt: 128, lens: 0.5, rise: 1 };
/** Two pictures, in a box of them if one is given, the second turned as told: how many pixels are within 2 and 8 of 255 and how many more than 48 apart, and the mean difference. */
const against = (page: Page, a: Buffer, b: Buffer, box: { x: number; y: number; width: number; height: number } | null = null, flip = 0) => page.evaluate(async ({ one, two, box, flip }) => {
  const read = async (data: string) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d", { willReadFrequently: true })!; pen.drawImage(image, 0, 0); const { x, y, width, height } = box ?? { x: 0, y: 0, width: image.width, height: image.height }; return pen.getImageData(x, y, width, height); };
  const x = await read(one), y = await read(two), out = { same: 0, near: 0, far: 0, mean: 0 }, all = x.width * x.height;
  for (let j = 0; j < x.height; j++) for (let i = 0; i < x.width; i++) { const p = (j * x.width + i) * 4, q = (j * x.width + (flip ? x.width - 1 - i : i)) * 4, d = Math.max(...[0, 1, 2].map((k) => Math.abs(x.data[p + k] - y.data[q + k]))); if (d <= 2) out.same++; if (d <= 8) out.near++; if (d > 48) out.far++; out.mean += d; }
  return { same: out.same / all, near: out.near / all, far: out.far / all, mean: out.mean / all };
}, { one: a.toString("base64"), two: b.toString("base64"), box, flip });

for (const slate of ["kinds-registry", "kinds-looks", "kinds-drawings", "kinds-forms", "talk-system"]) test(`a shot any talk could have is the same picture with scenes there: ${slate}`, async ({ page }) => {
  await open(page, `slate=${slate}`);
  const cast = await page.evaluate((slate) => (slate === "talk-system" ? { lit: (window as any).harness.slate.nodes.slice(3, 9).map((n: any) => String(n.options.id)) } : {}), slate);
  const shot = await page.evaluate(async (cast) => { const w = window as any, to = { turn: 13, tilt: 34, lens: 0.5, rise: 1 }; await w.show({ frame: { x: 0, y: 0, width: 1600, height: 1000 }, ...to }, cast); const shot = w.whole(to, cast); await w.show(shot, cast); return shot; }, cast);
  expect(await page.evaluate(() => (window as any).harness.view.stage.more)).toBeNull();
  const before = await page.screenshot({ path: test.info().outputPath("before.png") });
  await page.evaluate(() => (window as any).harness.view.scenes());
  const loaded = await page.screenshot({ path: test.info().outputPath("loaded.png") });
  await show(page, shot, cast);
  const after = await page.screenshot({ path: test.info().outputPath("after.png") });
  const [one, two] = [await against(page, before, loaded), await against(page, before, after)];
  console.log(slate, "with scenes there", one, two);
  for (const { same, far } of [one, two]) { // Where an edge is smoothed a pixel may round another way.
    expect(same).toBeGreaterThan(0.997); expect(far).toBeLessThan(0.0005); }
});

// The build takes the comments out of the shaders, which are put into each other by their text (scripts/vite-lean-build.mjs, leanShaders).
test("the built files (npm run build) draw what their source draws, in a talk and in a scene", async ({ page }) => {
  const seen: Buffer[][] = [];
  for (const from of ["", "&built"]) {
    await open(page, `slate=kinds-forms${from}`);
    seen.push([]);
    for (const more of [{ turn: 13, tilt: 34, lens: 0.5, rise: 1, look: "night" }, { ...ANGLE, light: { from: 20, high: 35, warmth: 0.8 }, space: { top: "#0b1030", low: "#3a2a5c", pattern: "stars" } }]) {
      await page.evaluate(async (to) => { const w = window as any; await w.show({ frame: { x: 0, y: 0, width: 1600, height: 1000 }, ...to }); await w.show(w.whole(to)); }, more);
      seen.at(-1)!.push(await page.screenshot());
    }
  }
  expect(seen[0][0].equals(seen[0][1])).toBe(false);
  for (const i of [0, 1]) { const { same, far } = await against(page, seen[0][i], seen[1][i]); expect(same).toBeGreaterThan(0.997); expect(far).toBeLessThan(0.0005); }
});

test("with scenes there a drawing gets up with everything else, and lies flat before and after", async ({ page }) => {
  await open(page, "slate=kinds-drawings");
  const shots = await page.evaluate(async () => { const w = window as any, to = { turn: 13, tilt: 34, lens: 0.5, rise: 1 }; await w.show({ frame: { x: 0, y: 0, width: 1600, height: 1000 }, ...to }); const up = w.whole(to); return [{ frame: up.frame, rise: 0 }, { ...up, rise: 0.3 }]; });
  const before: Buffer[] = [];
  for (const shot of shots) { await show(page, shot); before.push(await page.screenshot()); }
  // Drawings that are the same from both sides, which is what a scene's back is told of.
  expect(await page.evaluate(async () => { const { harness } = window as any, { more } = await harness.view.scenes().then(() => harness.view.stage); return harness.view.content.entries.filter((_: any, i: number) => more.turns(i) > 1).length; })).toBeGreaterThan(3);
  for (const [i, shot] of shots.entries()) { await show(page, shot); const { same, far } = await against(page, before[i], await page.screenshot()); expect(same).toBeGreaterThan(0.997); expect(far).toBeLessThan(0.0005); }
});

for (const dark of [false, true]) test(`from flat to under and behind the slate and back, ${dark ? "night" : "day"}: both ends are the flat slate, and nothing jumps on the way`, async ({ page }) => {
  await open(page, "slate=talk-system", undefined, dark ? "#141a28" : undefined);
  expect(await page.evaluate(() => (window as any).harness.view.content.dark)).toBe(dark);
  await page.evaluate(async (angle) => { const w = window as any; w.flat = { frame: { x: 20, y: -10, width: 1600, height: 1000 }, rise: 0 }; await w.show({ ...angle, frame: w.flat.frame }); w.there = { ...w.whole(angle), space: { top: "#0b1030", low: "#3a2a5c" }, light: { from: 20, high: 35, warmth: 0.8 } }; await w.show(w.there); await w.show(w.flat); await w.harness.view.prepare(w.there, {}); }, ANGLE);
  const first = await page.screenshot({ path: test.info().outputPath("flat.png") }), steps: number[] = [];
  await page.evaluate(() => { const w = window as any; w.play(w.there); w.at(0); });
  let last = await page.screenshot();
  const start = await against(page, first, last);
  expect(start.near).toBeGreaterThan(0.96); expect(start.far).toBeLessThan(0.01);
  const go = async (name: string) => { for (let k = 1; k <= 30; k++) { await page.evaluate((u) => (window as any).at(u), k / 30); const now = await page.screenshot(k % 6 ? {} : { path: test.info().outputPath(`${name}-${k}.png`) }); steps.push((await against(page, last, now)).mean); last = now; } };
  await go("there");
  await page.evaluate(() => { const w = window as any; w.play(w.flat); w.at(0); });
  await go("back");
  const end = await against(page, first, last);
  console.log("flat, there and back", start, end, "each step", steps.map((s) => s.toFixed(1)).join(" "));
  expect(end.near).toBeGreaterThan(0.96); expect(end.far).toBeLessThan(0.01);
  // It stands still at both ends of each way, so its last steps are next to nothing.
  for (const k of [29, 59]) expect(steps[k]).toBeLessThan(1.5);
  // Drawn again for lying flat it is the first picture.
  await page.evaluate(() => (window as any).show((window as any).flat));
  expect((await against(page, first, await page.screenshot())).near).toBe(1);
});

const NOTE = { id: "n", x: 0, y: 0, w: 300, h: 180, fontSize: 30, backgroundColor: "#2f6fed", fontColor: "#ffffff" };
/** Where the note is on the screen when it is looked at squarely, a little inside its edges. */
const FACE = { x: 350, y: 240, width: 740, height: 420 }, SQUARE = { x: -120, y: -78.75, width: 540, height: 337.5 };
for (const [name, more] of Object.entries({
  "Latin": { text: "Read me\nboth sides" }, "Hebrew": { text: "\u05e9\u05dc\u05d5\u05dd \u05e2\u05d5\u05dc\u05dd" }, "Arabic": { text: "\u0645\u0631\u062d\u0628\u0627 123" }, "in a corner": { text: "Top left", textXAlign: "left", textYAlign: "top" },
  "see-through": { text: "Half there", opacity: 0.5 }, "a border": { text: "Border", borderWidth: 10, borderColor: "#e5484d", backgroundColor: "#ffffff", fontColor: "#182033" }, "nothing under them": { text: "Only words", backgroundColor: "transparent", fontColor: "#182033" },
} as Record<string, any>)) test(`from straight below a note is what it is from straight above, not its mirror image: ${name}`, async ({ page }) => {
  await open(page, "slate=system", [{ ...NOTE, solidForm: "lies", ...more }]);
  await show(page, { frame: SQUARE, turn: 0, tilt: 0.01, rise: 1, look: "day" });
  const above = await page.screenshot({ path: test.info().outputPath("above.png") });
  await show(page, { frame: SQUARE, turn: 0, tilt: 180, rise: 1, look: "day" });
  const below = await page.screenshot({ path: test.info().outputPath("below.png") });
  await show(page, { frame: SQUARE, turn: 180, tilt: 0.01, rise: 1, look: "day" });
  const behind = await page.screenshot({ path: test.info().outputPath("behind.png") });
  const [same, mirrored, round] = [await against(page, above, below, FACE), await against(page, above, below, FACE, 1), await against(page, above, behind, FACE)];
  console.log(name, "below", same, "mirrored", mirrored, "behind", round);
  for (const each of [same, round]) { expect(each.near).toBeGreaterThan(0.97); expect(each.far).toBeLessThan(0.01); }
  expect(mirrored.mean).toBeGreaterThan(0.2 + 3 * same.mean);
});

test("a card that stands has its words on its back, the right way round, in its own color", async ({ page }) => {
  await open(page, "slate=system", [{ ...NOTE, text: "Standing", solidForm: "panel stands" }]);
  const lean = await page.evaluate(async (shot) => { const w = window as any; await w.show(shot); return (w.harness.view.stage.bodies.worn[0].body.hinge * 180) / Math.PI; }, { frame: SQUARE, turn: 180, tilt: 100, rise: 1 });
  expect(lean).toBeGreaterThan(40);
  const pictures: Buffer[] = [], color: number[][] = [];
  for (const [name, to] of [["front", { turn: 0, tilt: lean }], ["back", { turn: 180, tilt: 180 - lean }]] as const) {
    await page.evaluate(async (to) => { const w = window as any; await w.show(w.whole({ ...to, rise: 1, look: "day" })); }, to);
    pictures.push(await page.screenshot({ path: test.info().outputPath(`${name}.png`) }));
    color.push([...(await page.evaluate(async (data) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); return [...pen.getImageData(720, 620, 1, 1).data].slice(0, 3); }, pictures.at(-1)!.toString("base64")))]);
  }
  const box = { x: 300, y: 250, width: 840, height: 400 }, same = await against(page, pictures[0], pictures[1], box), mirrored = await against(page, pictures[0], pictures[1], box, 1);
  console.log("standing: its back against its front", same, "mirrored", mirrored, color);
  expect(same.near).toBeGreaterThan(0.96); expect(same.far).toBeLessThan(0.02); expect(mirrored.mean).toBeGreaterThan(same.mean * 2);
  for (const c of color) for (const [k, want] of [0x2f, 0x6f, 0xed].entries()) expect(Math.abs(c[k] - want)).toBeLessThanOrEqual(2);
});

for (const [name, tilts] of Object.entries({ behind: [46], "behind, high up and low": [30, 70] })) test(`a title with nothing under it stands to be read from ${name}, as from the front`, async ({ page }) => {
  await open(page, "slate=system", [{ ...NOTE, h: 90, text: "Quarterly plan", fontSize: 48, backgroundColor: "transparent", fontColor: "#182033" }]);
  await page.evaluate(() => (window as any).harness.view.scenes());
  for (const tilt of tilts) {
    const pictures: Buffer[] = [], frames: number[] = [];
    for (const turn of [0, 180]) {
      frames.push(await page.evaluate(async (to) => { const w = window as any; await w.show(w.whole({ ...to, rise: 1, look: "day" })); const shot = w.whole({ ...to, rise: 1, look: "day" }); await w.show(shot); return shot.frame.height; }, { turn, tilt }));
      pictures.push(await page.screenshot({ path: test.info().outputPath(`${turn}-${tilt}.png`) }));
    }
    const same = await against(page, pictures[0], pictures[1]), mirrored = await against(page, pictures[0], pictures[1], null, 1);
    console.log("a title from behind, tilt", tilt, same, "mirrored", mirrored, frames);
    expect(Math.abs(frames[1] / frames[0] - 1)).toBeLessThan(0.02);
    expect(same.near).toBeGreaterThan(0.95); expect(same.far).toBeLessThan(0.02); expect(mirrored.far).toBeGreaterThan(same.far * 3);
  }
});

test("a title changes over to the other side while none of its words are there", async ({ page }) => {
  await open(page, "slate=system", [{ ...NOTE, h: 90, text: "Quarterly plan", fontSize: 48, backgroundColor: "transparent", fontColor: "#182033" }]);
  await page.evaluate(async () => { const w = window as any, to = { frame: { x: -200, y: -150, width: 800, height: 500 }, tilt: 46, rise: 1, look: "day" }; w.front = { ...to, turn: 0 }; w.rear = { ...to, turn: 180 }; await w.show(w.rear); await w.show(w.front); w.play(w.rear); });
  const faces: number[] = [], seen: number[] = [];
  for (let k = 0; k <= 60; k++) {
    faces.push(await page.evaluate((u) => { const w = window as any; w.at(u); return w.harness.view.scene.u.uFace.value; }, k / 60));
    const picture = (await page.screenshot(k % 10 ? {} : { path: test.info().outputPath(`${k}.png`) })).toString("base64");
    seen.push(await page.evaluate(async (data) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); const d = pen.getImageData(0, 0, c.width, c.height).data; let dark = 0; for (let i = 0; i < d.length; i += 4) if (d[i] < 110) dark++; return dark; }, picture));
  }
  console.log("a title turning round: face", faces.map((f) => f.toFixed(2)).join(" "), "dark pixels", seen.join(" "));
  expect(seen[0]).toBeGreaterThan(1000); expect(seen[60]).toBeGreaterThan(seen[0] * 0.8);
  faces.forEach((face, k) => { if (Math.abs(face - 0.5) < 0.05) expect(seen[k]).toBe(0); });
});

test("from below, what lies in a frame is seen through it, with its words", async ({ page }) => {
  const at = { x: 480, y: 270, width: 480, height: 360 }, pictures: Buffer[] = [];
  for (const text of ["One", ""]) {
    await open(page, "slate=system", [{ ...NOTE, id: "frame", x: -60, y: -60, w: 420, h: 300, text: "", backgroundColor: "#e6ecfa" }, { ...NOTE, text, fontSize: 60 }]);
    await show(page, { frame: SQUARE, turn: 0, tilt: 180, rise: 1, look: "day" });
    pictures.push(await page.screenshot({ path: test.info().outputPath(`below${text}.png`) }));
  }
  const words = await against(page, pictures[0], pictures[1], at), mirrored = await against(page, pictures[0], pictures[0], at, 1);
  console.log("in a frame, from below: its words", words, "mirrored", mirrored);
  expect(words.far).toBeGreaterThan(0.01);
});

test("whatever the light, the place of a lit note's words keeps its color, from the front and from below", async ({ page }) => {
  await open(page, "slate=system", [{ ...NOTE, text: "Lit" }, { ...NOTE, id: "m", x: 420, text: "Dim" }]);
  const seen: Record<string, number[]> = {};
  for (const light of [undefined, { from: 200, high: 25, strength: 2, warmth: 1 }, { from: 20, high: 30, strength: 0, warmth: -1 }, { from: 90, high: 90, strength: 1, warmth: 0.5 }]) for (const look of ["day", "dusk", "night"]) for (const tilt of [20, 160]) {
    await show(page, { frame: SQUARE, turn: 0, tilt, rise: 1, look, light, space: { top: "#0b1030" } }, { lit: ["n"] });
    const data = (await page.screenshot()).toString("base64");
    seen[`${JSON.stringify(light)} ${look} ${tilt}`] = await page.evaluate(async (data) => {
      const { view } = (window as any).harness, { project } = await import("/src/solid/view/camera.ts" as any), image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode();
      const below = view.camera.tilt > 90, p = project(view.camera, { width: innerWidth, height: innerHeight }, [150 + 100, -90, below ? 0 : view.stage.topOf(view.content.entries[0].key)[2]]), c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0); return [...pen.getImageData(Math.round(p.x), Math.round(p.y), 1, 1).data].slice(0, 3);
    }, data);
  }
  console.log(seen);
  for (const [name, c] of Object.entries(seen)) for (const [k, want] of [0x2f, 0x6f, 0xed].entries()) expect(Math.abs(c[k] - want), name).toBeLessThanOrEqual(2);
});

test("one scene glides into the next, also when Next is pressed on the way: place, speed, light and space, the short way round", async ({ page }) => {
  await open(page, "slate=talk-system");
  const { jumps, turned, sent, ends } = await page.evaluate(async () => {
    const w = window as any, { view } = w.harness, frame = { x: 20, y: -10, width: 1600, height: 1000 };
    const scenes = [{ turn: 170, tilt: 60, light: { from: 350, high: 40, warmth: 1 }, space: { top: "#8fd3f4", low: "#fbe3c8" } }, { turn: 200, tilt: 130, light: { from: 10, high: 70, warmth: -1 }, space: { top: "#0b1030" }, look: "night" }, { turn: -20, tilt: 40 }].map((s) => ({ frame, lens: 0.5, rise: 1, ...s }));
    for (const s of scenes) await w.show(s);
    await w.show(scenes[0]);
    const { u } = view.scene, numbers = () => { const c = view.camera, k = c.half / 450; return [c.x / k, c.y / k, c.turn, c.tilt, 100 * Math.log(c.half), 100 * c.lens, ...[...u.uSpaceTop.value, ...u.uSpaceLow.value, u.uSpace.value, ...u.uTint.value, ...u.uKey3.value].map((v: number) => v * 100)]; };
    const jumps = { place: 0, speed: 0, color: 0 }, turned: number[] = [], kinds: string[] = [], gl = view.scene.renderer.getContext();
    for (const name of ["texImage2D", "texStorage2D", "bufferData", "createTexture", "createBuffer", "createProgram", "compileShader", "linkProgram", "createFramebuffer"]) { const own = gl[name].bind(gl); gl[name] = (...args: any[]) => { kinds.push(name); return own(...args); }; }
    let at: number[] = numbers(), speed: number[] | null = null;
    const step = (u: number) => { w.at(u); const now = numbers(), fast = now.map((v, i) => v - at[i]); fast.forEach((v, i) => { jumps.place = Math.max(jumps.place, Math.abs(v)); const what = i > 5 && i < 12 ? "color" : "speed"; if (speed) jumps[what] = Math.max(jumps[what], Math.abs(v - speed[i])); }); at = now; speed = fast; turned.push(now[2]); };
    // 1000 steps in a whole move, and Next in the middle of each.
    w.play(scenes[1]); kinds.length = 0;
    for (let k = 0; k <= 400; k++) step(k / 1000);
    const one = [...kinds];
    w.play(scenes[2]);
    for (let k = 1; k <= 300; k++) step(k / 1000);
    w.play(scenes[0]);
    for (let k = 1; k <= 1000; k++) step(k / 1000);
    const { turn, tilt } = view.camera;
    return { jumps, turned: [Math.min(...turned), Math.max(...turned)], sent: one, ends: [turn, tilt, u.uFace.value] };
  });
  console.log("gliding, by a thousandth of a move:", jumps, "turned", turned, "sent", sent);
  // The fastest thing on the curve does 1.9 of its way in a unit of time, over .76 of the move; of 220 at most, that is .55 in a step.
  expect(jumps.place).toBeLessThan(1.2); expect(jumps.speed).toBeLessThan(0.03);
  // A color on its way that reaches black stops there.
  expect(jumps.color).toBeLessThan(0.15);
  expect(sent).toEqual([]);
  expect(turned[1] - turned[0]).toBeLessThan(200);
  expect(ends[0]).toBeCloseTo(170, 3); expect(ends[1]).toBeCloseTo(60, 3); expect(ends[2]).toBe(1);
});

for (const feel of ["smooth", "soft", "swoop"]) test(`a glide that is ${feel} has no jump in it, in place or in speed, also when Next is pressed on the way`, async ({ page }) => {
  await open(page, "slate=talk-system");
  const out = await page.evaluate(async (feel) => {
    const w = window as any, { view } = w.harness, frame = { x: 20, y: -10, width: 1600, height: 1000 };
    const scenes = [{ turn: 20, tilt: 40 }, { turn: -60, tilt: 62, frame: { x: 300, y: 100, width: 800, height: 500, z: 20 } }, { turn: 120, tilt: 30 }].map((s) => ({ frame, lens: 0.5, rise: 1, ...s }));
    for (const s of scenes) await w.show(s);
    await w.show(scenes[0]);
    const play = (to: object, feel: string) => { view.stage.last = 0; void view.shot(to, { ms: 1400, feel }); w.began = view.stage.moving.start; w.long = 1400; };
    const numbers = () => { const c = view.camera; return [c.turn, c.tilt, 100 * Math.log(c.half), (100 * c.x) / 500, 100 * c.lens]; };
    let at = numbers(), speed: number[] | null = null, place = 0, change = 0, half: number[] = [], turned: number[] = [];
    // A whole turn more is the same place: the stage counts from 0 again once it is there.
    const short = (turn: number) => ((((turn + 180) % 360) + 360) % 360) - 180;
    const step = (u: number) => { w.at(u); const now = numbers(), fast = now.map((v, i) => (i ? v - at[i] : short(v - at[i]))); fast.forEach((v, i) => { place = Math.max(place, Math.abs(v)); if (speed) change = Math.max(change, Math.abs(v - speed[i])); }); at = now; speed = fast; half.push(view.camera.half); turned.push((turned.at(-1) ?? 0) + (turned.length ? fast[0] : 0)); };
    play(scenes[1], feel); for (let k = 0; k <= 400; k++) step(k / 1000);
    // Another feel takes over from it, and then it from that one.
    play(scenes[2], feel === "soft" ? "swoop" : "soft"); for (let k = 1; k <= 300; k++) step(k / 1000);
    play(scenes[1], feel); for (let k = 1; k <= 1000; k++) step(k / 1000);
    const end = [view.camera.turn, view.camera.tilt, view.camera.half, view.stage.goal.half];
    await w.show(scenes[0]); half = []; turned = []; at = numbers(); speed = null;
    play(scenes[1], feel); for (let k = 0; k <= 1000; k++) step(k / 1000);
    return { place, change, end, most: Math.max(...half) / Math.max(half[0], half.at(-1)!), middle: (turned[350] - turned[0]) / (turned.at(-1)! - turned[0]), late: (turned[650] - turned[0]) / (turned.at(-1)! - turned[0]) };
  }, feel);
  console.log(feel, out);
  expect(out.place).toBeLessThan(1.2); expect(out.change).toBeLessThan(0.05);
  expect(((out.end[0] + 540) % 360) - 180).toBeCloseTo(-60, 3); expect(out.end[1]).toBeCloseTo(62, 3); expect(out.end[2]).toBeCloseTo(out.end[3], 6);
  // A swoop is seen from further back on the way than at either end; a soft one has done most of its way early.
  if (feel === "swoop") expect(out.most).toBeGreaterThan(1.1); else expect(out.most).toBeLessThan(1.001);
  if (feel === "soft") expect(out.middle).toBeGreaterThan(0.75); else expect(out.middle).toBeLessThan(0.6);
});

test("stars, a paper's grain and a drafting board's lines: in the space only, round once in a whole turn, gone with it", async ({ page }) => {
  await open(page, "slate=talk-system");
  const top = "#101a3a", shot = await page.evaluate(async () => { const w = window as any, to = { turn: 20, tilt: 40, lens: 0.5, rise: 1, look: "day" }; await w.show({ frame: { x: 0, y: 0, width: 1600, height: 1000 }, ...to }); return w.whole(to); });
  const picture = async (name: string, to: object) => { await show(page, { ...shot, ...to }); return page.screenshot({ path: test.info().outputPath(`${name}.png`) }); };
  const plain = await picture("plain", { space: { top, floor: 0 } }), corner = { x: 0, y: 0, width: 230, height: 110 }; // nothing but space there, however it is turned
  const seen: Record<string, any> = {};
  for (const pattern of ["stars", "grain", "grid"]) seen[pattern] = await against(page, plain, await picture(pattern, { space: { top, floor: 0, pattern } }));
  const stars = await picture("stars-again", { space: { top, floor: 0, pattern: "stars" } }), round = await picture("stars-round", { turn: 380, space: { top, floor: 0, pattern: "stars" } }), turned = await picture("stars-turned", { turn: 50, space: { top, floor: 0, pattern: "stars" } }), unturned = await picture("turned", { turn: 50, space: { top, floor: 0 } });
  const again = await against(page, stars, round), moved = await against(page, stars, turned, corner), still = await against(page, plain, unturned, corner);
  const out = await picture("nobody knows", { space: { top, floor: 0, pattern: "confetti" } }), unknown = await against(page, plain, out);
  console.log("patterns", seen, "a whole turn", again, "a part of one", moved, still);
  expect(seen.stars.far).toBeGreaterThan(0.0002); expect(seen.stars.near).toBeGreaterThan(0.97);
  expect(seen.grid.near).toBeLessThan(0.97); expect(seen.grid.far).toBeLessThan(0.05);
  expect(seen.grain.mean).toBeGreaterThan(0.8); expect(seen.grain.near).toBeGreaterThan(0.99);
  expect(again.near).toBe(1); expect(moved.far).toBeGreaterThan(0.0005); expect(still.near).toBe(1); expect(unknown.same).toBe(1);
  // And lying flat again there is nothing of it.
  const flat = { frame: { x: 20, y: -10, width: 1600, height: 1000 }, rise: 0 };
  await show(page, flat); const before = await page.screenshot();
  await picture("grid-again", { space: { top, floor: 0, pattern: "grid" } }); await show(page, flat);
  expect((await against(page, before, await page.screenshot())).near).toBe(1);
});

/** How well what is in the first picture and not in the second can be seen, in a box: the contrast of its strongest pixels, the middle one of them, with what is there without it. */
const contrast = (page: Page, a: Buffer, b: Buffer, box: { x: number; y: number; width: number; height: number }) => page.evaluate(async ({ one, two, box }) => {
  const read = async (data: string) => { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d", { willReadFrequently: true })!; pen.drawImage(image, 0, 0); return pen.getImageData(box.x, box.y, box.width, box.height).data; };
  const x = await read(one), y = await read(two), all: number[] = [];
  const light = (d: Uint8ClampedArray, i: number) => [0.2126, 0.7152, 0.0722].reduce((sum, k, n) => { const c = d[i + n] / 255; return sum + k * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); }, 0.05);
  for (let i = 0; i < x.length; i += 4) if (Math.max(...[0, 1, 2].map((k) => Math.abs(x[i + k] - y[i + k]))) > 6) { const [p, q] = [light(x, i), light(y, i)]; all.push(Math.max(p, q) / Math.min(p, q)); }
  all.sort((p, q) => q - p);
  return { pixels: all.length, is: all[Math.floor(all.length * 0.15)] ?? 1 };
}, { one: a.toString("base64"), two: b.toString("base64"), box });
const SPACES: Record<string, object> = {
  "drafting": { top: "#12468f", low: "#0f3b7a", floor: 0, pattern: "grid" }, "stars": { top: "#050816", low: "#141b3d", floor: 0, pattern: "stars" }, "paper": { top: "#f6efe0", low: "#efe5d1", floor: 0, pattern: "grain" },
  "white": { top: "#ffffff", floor: 0 }, "a middle gray": { top: "#7f7f7f", floor: 0 }, "where white and black are as good": { top: "#757575", low: "#777777", floor: 0 }, "a middle blue": { top: "#3b82f6", floor: 0 }, "dark to pale": { top: "#101a3a", low: "#f3e8d8", floor: 0 },
};
for (const [name, space] of Object.entries(SPACES)) test(`on a space somebody chose, lines, their heads and words with nothing under them can be seen, whatever their color: ${name}`, async ({ page }) => {
  const frame = { x: -120, y: -260, width: 1200, height: 750 }, bad: string[] = [], seen: Record<string, number[]> = {};
  for (const [color, opacity, ground] of [["#334155", 1], ["#64748b", 1], ["#cbd5e1", 1, "#141a28"], ["#ffffff", 1, "#141a28"], ["#ea580c", 1], ["#334155", 0.6]] as Array<[string, number, string?]>) {
    const ends = (more: Record<string, any>) => [{ id: "a", x: 0, y: 0, w: 200, h: 120, ...more }, { id: "b", x: 760, y: 0, w: 200, h: 120 }], pictures: Record<string, Buffer> = {};
    const words = (y: number, id: string) => ({ id, x: 280, y, w: 400, h: 90, text: "Quarterly plan", fontSize: 44, backgroundColor: "transparent", fontColor: color });
    for (const [what, notes] of [["with", [...ends({ lines: [{ id: "l", parentId: "a", childId: "b", lineType: "straight", lineColor: color, lineWidth: 4, lineOpacity: opacity, showChildArrow: true, showParentArrow: false }] }), words(-190, "up"), words(230, "down")]], ["without", ends({})]] as const) {
      await open(page, "slate=system", notes as any, ground);
      for (const look of ["day", "night"]) { await show(page, { frame, turn: 0, tilt: 34, rise: 1, look, space }); pictures[`${what} ${look}`] = await page.screenshot({ path: test.info().outputPath(`${color.slice(1)}-${opacity}-${what}-${look}.png`) }); }
    }
    const boxes = await page.evaluate(async () => {
      const { view } = (window as any).harness, { project } = await import("/src/solid/view/camera.ts" as any), at = (x: number, y: number) => project(view.camera, { width: innerWidth, height: innerHeight }, [x, -y, 0]);
      const box = (x: number, y: number, right: number, low: number) => { const p = at(x, y), q = at(right, low); return { x: Math.round(p.x), y: Math.round(p.y), width: Math.round(q.x - p.x), height: Math.round(q.y - p.y) }; };
      return { line: box(280, 0, 640, 120), head: box(715, 0, 752, 120), "words above": box(270, -230, 690, -80), "words below": box(270, 190, 690, 340) };
    });
    for (const look of ["day", "night"]) for (const [part, box] of Object.entries(boxes)) {
      const { is, pixels } = await contrast(page, pictures[`with ${look}`], pictures[`without ${look}`], box), least = part.startsWith("words") ? 4.5 : opacity < 1 && name.startsWith("where") ? 2.9 : 3; // (there a line of 60% can be no better in white or black)
      (seen[`${color} ${opacity} ${look}`] ??= []).push(+is.toFixed(2));
      if (!(is >= least) || pixels < 60) bad.push(`${part}, ${color} at ${opacity}, ${look}: ${is.toFixed(2)} (${pixels} pixels)`);
    }
  }
  console.log(name, "line, head, words above and below", seen);
  expect(bad).toEqual([]);
});

test("a wide pool of colored light has no rings", async ({ page }) => {
  await open(page, "slate=system", [{ ...NOTE, text: "Lit" }]);
  await show(page, { frame: { x: -500, y: -320, width: 1300, height: 812 }, turn: 0, tilt: 30, rise: 1, look: "dusk", light: { warmth: 1 } }, { lit: ["n"] });
  const data = (await page.screenshot({ path: test.info().outputPath("pool.png") })).toString("base64");
  // Along a row of nothing but floor: how many neighbors have the very same color. A picture with steps has long rows of them.
  const longest = await page.evaluate(async (data) => {
    const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); const c = document.createElement("canvas"); c.width = image.width; c.height = image.height; const pen = c.getContext("2d")!; pen.drawImage(image, 0, 0);
    return [60, 90, 120].map((y) => { const d = pen.getImageData(200, y, 1040, 1).data; let most = 0, now = 0; for (let i = 4; i < d.length; i += 4) { now = [0, 1, 2].every((k) => d[i + k] === d[i - 4 + k]) ? now + 1 : 0; most = Math.max(most, now); } return most; });
  }, data);
  console.log("the longest row of one color", longest);
  for (const row of longest) expect(row).toBeLessThan(16);
});

test("a hand moves the scene at once, draws nothing again, and lets go into flat", async ({ page }) => {
  await open(page, "slate=talk-system");
  const out = await page.evaluate(async () => {
    const w = window as any, { view } = w.harness, frame = { x: 20, y: -10, width: 1600, height: 1000 };
    await w.show({ frame, turn: -20, tilt: 45, lens: 0.5, rise: 1 });
    const scenes = await view.scenes(), { stage } = view, gl = view.scene.renderer.getContext(), sent: string[] = [];
    for (const name of ["texImage2D", "texSubImage2D", "bufferData", "compileShader"]) { const own = gl[name].bind(gl); gl[name] = (...args: any[]) => { sent.push(name); return own(...args); }; }
    let to = scenes.now(), slowest = 0;
    const began = { turn: to.turn, tilt: to.tilt }, seen = [];
    for (let k = 0; k < 60; k++) { to = { ...to, turn: to.turn + 2.8, tilt: to.tilt + (k < 30 ? 2.1 : -3.15) }; const t = performance.now(); scenes.hand(to); slowest = Math.max(slowest, performance.now() - t); stage.draw(performance.now()); seen.push([view.camera.turn, view.camera.tilt]); }
    const drawn = [...sent], end = { ...to, turn: 0, tilt: 0, rise: 0 };
    await view.shot(end, { ms: 0 });
    return { began, seen: [seen[29], seen[59]], drawn, slowest, end, flat: [view.camera.turn, view.camera.tilt, view.camera.rise, view.scene.u.uSpace.value] };
  });
  console.log("by hand", out);
  expect(out.began).toEqual({ turn: 340, tilt: 45 });
  for (const [k, [turn, tilt]] of [[424, 108], [508, 13.5]].entries()) { expect(out.seen[k][0]).toBeCloseTo(turn, 3); expect(out.seen[k][1]).toBeCloseTo(tilt, 3); }
  expect(out.drawn).toEqual([]);
  expect(out.flat).toEqual([0, 0, 0, 0]);
});

test("without their file a talk goes on as far as it could before", async ({ page }) => {
  await page.route(/solid-scenes/, (route) => route.abort());
  await open(page, "slate=talk-system");
  const seen = await page.evaluate(async () => { const w = window as any, { view } = w.harness; const ready = await w.show({ frame: { x: 20, y: -10, width: 1600, height: 1000 }, turn: 10, tilt: 150, rise: 1, space: { top: "#000000" } }); return [ready, view.camera.tilt, await view.scenes()]; });
  expect(seen).toEqual([true, 86, null]);
  wrong = wrong.filter((said) => !/solid-scenes|Failed to load/.test(said));
});
