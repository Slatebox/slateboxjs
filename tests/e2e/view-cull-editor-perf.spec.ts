import { test, type Page } from "@playwright/test";

// Before/after numbers for the editor's view cull (not a gate: runs only with SLATEBOX_PERF=1). A 400- and a 1000-note
// slate (a line from each note to the next in its row), 1440x900 in Chromium, the cull off and on (editor mode), at
// 1x and 4x CPU throttling: frames a second over 150 frames of pan and 150 of zoom (each frame writes the viewBox, as
// a wheel or a drag does), and the long-task time (PerformanceObserver longtask) over both.
//   SLATEBOX_PERF=1 npx playwright test --project=chromium tests/e2e/view-cull-editor-perf.spec.ts
test.skip(process.env.SLATEBOX_PERF !== "1", "perf numbers only on demand");
test.use({ viewport: { width: 1440, height: 900 } });
test.setTimeout(600_000);

async function build(page: Page, n: number, cull: boolean) {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async ({ n, cull }) => {
    const sb = (window as any).Slatebox;
    const div = document.createElement("div");
    div.id = "slateCanvas";
    div.style.cssText = "width:1440px;height:900px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const s = await new sb.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    (window as any).slate = s;
    const v2 = s.v2;
    const cols = Math.ceil(Math.sqrt(n * 1.6));
    for (let i = 0; i < n; i++) {
      v2.addNode({ id: `n${i}`, x: (i % cols) * 300, y: Math.floor(i / cols) * 180, width: 160, height: 80, text: `Note ${i}: a few words to lay out` });
    }
    await new Promise((r) => setTimeout(r, 800));
    for (let i = 0; i < n - 1; i++) if ((i + 1) % cols) v2.nodes.one(`n${i}`).relationships.addAssociation(v2.nodes.one(`n${i + 1}`));
    await new Promise((r) => setTimeout(r, 800));
    v2.canvas.viewbox(0, 0, 1440, 900);
    if (cull) await v2.viewCull.enable({ editor: true, keyboard: "hold" });
    await new Promise((r) => setTimeout(r, 500));
  }, { n, cull });
}

async function measure(page: Page) {
  return page.evaluate(async () => {
    const v2 = (window as any).slate.v2;
    let longMs = 0, longN = 0;
    const po = new PerformanceObserver((list) => { for (const e of list.getEntries()) { longMs += e.duration; longN++; } });
    po.observe({ type: "longtask", buffered: false } as any);
    const run = (frames: number, step: (i: number) => void) => new Promise<number>((resolve) => {
      let i = 0; const t0 = performance.now();
      const tick = () => { step(i); if (++i < frames) requestAnimationFrame(tick); else requestAnimationFrame(() => resolve((frames / (performance.now() - t0)) * 1000)); };
      requestAnimationFrame(tick);
    });
    const vb0 = v2.canvas.viewbox();
    const panFps = await run(150, (i) => v2.canvas.viewbox(vb0.x + i * 24, vb0.y + i * 8, 1440, 900));
    v2.canvas.viewbox(0, 0, 1440, 900);
    const zoomFps = await run(150, (i) => {
      const k = i < 75 ? Math.pow(1.025, i) : Math.pow(1.025, 150 - i); // out to ~6x the area, then back
      const w = 1440 * k, h = 900 * k;
      v2.canvas.viewbox(720 - w / 2 + 600, 450 - h / 2 + 400, w, h);
    });
    await new Promise((r) => setTimeout(r, 100));
    po.disconnect();
    const stats = v2.viewCull.stats();
    return { panFps: Math.round(panFps * 10) / 10, zoomFps: Math.round(zoomFps * 10) / 10, longTaskMs: Math.round(longMs), longTasks: longN, culled: stats.culled, indexed: stats.total };
  });
}

for (const n of [400, 1000]) {
  for (const rate of [1, 4]) {
    test(`pan/zoom ${n} notes at ${rate}x CPU: cull off vs on`, async ({ page }) => {
      const out: any = {};
      for (const cull of [false, true]) {
        await build(page, n, cull);
        const cdp = await page.context().newCDPSession(page);
        await cdp.send("Emulation.setCPUThrottlingRate", { rate });
        out[cull ? "on" : "off"] = await measure(page);
        await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
      }
      console.log(`PERF ${JSON.stringify({ notes: n, cpu: `${rate}x`, ...out })}`);
    });
  }
}

// A mouse drag of a note (the cull refreshes its index every frame while the pointer is down): frames a second and
// long-task time over 60 pointer moves, off vs on.
for (const n of [400, 1000]) {
  test(`drag a note, ${n} notes at 4x CPU: cull off vs on`, async ({ page }) => {
    const out: any = {};
    for (const cull of [false, true]) {
      await build(page, n, cull);
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.evaluate(() => {
        const w = window as any;
        w.__f = 0; w.__long = 0;
        w.__po = new PerformanceObserver((l) => { for (const e of l.getEntries()) w.__long += e.duration; });
        w.__po.observe({ type: "longtask" });
        const tick = () => { w.__f++; w.__raf = requestAnimationFrame(tick); };
        w.__raf = requestAnimationFrame(tick);
        w.__t0 = performance.now();
      });
      const box = (await page.locator('#slateCanvas [data-node-id="n0"]').boundingBox())!;
      await page.mouse.move(box.x + 40, box.y + 40);
      await page.mouse.down();
      for (let i = 1; i <= 60; i++) await page.mouse.move(box.x + 40 + i * 8, box.y + 40 + i * 5);
      await page.mouse.up();
      out[cull ? "on" : "off"] = await page.evaluate(() => {
        const w = window as any;
        cancelAnimationFrame(w.__raf); w.__po.disconnect();
        return { fps: Math.round((w.__f / (performance.now() - w.__t0)) * 10000) / 10, longTaskMs: Math.round(w.__long) };
      });
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
    }
    console.log(`PERF ${JSON.stringify({ notes: n, cpu: "4x", gesture: "drag", ...out })}`);
  });
}
