// Pictures of scenes to look at, not a test: SCENES_LOOK=1 npx playwright test solid-scenes-look
import { test } from "@playwright/test";
test.skip(!process.env.SCENES_LOOK);
test.use({ viewport: { width: 1440, height: 900 }, launchOptions: { args: ["--ignore-gpu-blocklist", "--enable-unsafe-swiftshader", "--font-render-hinting=none"] } });
const angles: Record<string, any> = {
  front: { turn: 0, tilt: 30 }, behind: { turn: 180, tilt: 45 }, "behind-low": { turn: 160, tilt: 78, lens: 0.6 }, below: { turn: 0, tilt: 140 }, "below-behind": { turn: 180, tilt: 130 }, side: { turn: 90, tilt: 60 },
  "straight-below": { turn: 0, tilt: 180 }, level: { turn: 30, tilt: 90, lens: 0.7 },
  warm: { turn: -20, tilt: 50, lens: 0.5, light: { from: 200, high: 35, strength: 1.5, warmth: 1 } }, cool: { turn: 20, tilt: 60, lens: 0.6, look: "dusk", light: { from: 20, high: 30, warmth: -1 }, space: { top: "#0b1030", low: "#3a2a5c" } },
  space: { turn: -20, tilt: 68, lens: 0.7, space: { top: "#8fd3f4", low: "#fbe3c8" } }, "space-below": { turn: 30, tilt: 125, lens: 0.7, space: { top: "#0b1030", low: "#24306b" }, look: "night" },
};
for (const slate of (process.env.SCENES_LOOK_SLATES ?? "kinds-backs,talk-system,kinds-drawings,kinds-forms").split(",")) test(slate, async ({ page }) => {
  test.setTimeout(600000);
  page.on("console", (m) => { if (/shader|webgl|error|warn/i.test(m.text())) console.log(m.text().slice(0, 600)); }); page.on("pageerror", (e) => console.log("PAGE", e.message));
  await page.goto(`/tests/harness/solid-view/index.html?bare&present&wait&slate=${slate}`);
  await page.waitForFunction(() => (window as any).harness?.ready);
  await page.evaluate(() => { const { harness } = window as any; harness.mount(); });
  for (const [name, to] of Object.entries(angles)) {
    if (process.env.SCENES_LOOK_ONLY && !process.env.SCENES_LOOK_ONLY.split(",").includes(name)) continue;
    const said = await page.evaluate(async (to) => {
      const { view, slate } = (window as any).harness, cast = to.lit ? { lit: slate.nodes.slice(0, 4).map((n: any) => String(n.options.id)) } : {}, margins = { top: 30, right: 30, bottom: 30, left: 30 }, shot = { lens: 0.4, rise: 1, ...to };
      const first = { frame: { x: 0, y: 0, width: 1000, height: 600 }, ...shot };
      const a = await view.prepare(first, cast);
      const real = { ...shot, frame: view.frameFor(shot, cast, margins) }, ok = await view.prepare(real, cast);
      view.cast(cast); await view.shot(real, { ms: 0 });
      return [a, ok, Boolean(view.stage?.more), JSON.stringify(real.frame)];
    }, to);
    console.log(slate, name, said.join(" "));
    await page.screenshot({ path: test.info().outputPath(`${name}.jpg`), type: "jpeg", quality: 85 });
  }
});
