import { test, expect } from "@playwright/test";

// Infographic paint on a real canvas (docs/infographics-engine-contract.md §2): a gradient card with
// e2 elevation, a glowing stat, a slate background with stops, grain and glows. Applied live through
// the operations path and loaded from stored JSON, both canvases draw the same real defs; the paint
// survives a resize, a shape change and the export, and a deleted note leaves no defs behind. Each canvas names its
// defs in its own scope (data-sb-ids, src/core/defsScope.ts): the two slates on this page never share one.
// SB_PAINT_SHOTS=<dir> writes the canvas and the exported SVG as PNGs to look at.

const SHOTS = process.env.SB_PAINT_SHOTS;

test("gradients, elevation, glow and the grained background draw live, after a reload and in the export", async ({ page }) => {
  await page.setViewportSize({ width: 1300, height: 760 });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  const result = await page.evaluate(async () => {
    const sb = (window as any).Slatebox;
    const ops = await import("/src/operations/index.ts");
    const { applySlateOperations } = await import("/src/core/SlateOperations.ts");
    const { exportSVG } = await import("/src/core/Export.ts");
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const make = async (id: string, left: number) => {
      const div = document.createElement("div");
      div.id = id;
      div.style.cssText = `width:640px;height:740px;position:fixed;top:0;left:${left}px;z-index:1000;background:#fff`;
      document.body.appendChild(div);
      return new sb.slate({ container: id, allowCollaboration: false, viewPort: { originalWidth: 640, originalHeight: 740 } }, {}).init();
    };
    const live = await make("liveCanvas", 0);
    live.nodes.add(new sb.node({ id: "card", xPos: 40, yPos: 150, width: 260, height: 150, text: "Remote work 2026", backgroundColor: "#1e3a8a", fontSize: 22 }));
    live.nodes.add(new sb.node({ id: "stat", xPos: 340, yPos: 150, width: 220, height: 150, text: "58%", backgroundColor: "#ffffff", fontSize: 44 }));
    live.nodes.add(new sb.node({ id: "pill", xPos: 40, yPos: 360, width: 520, height: 90, text: "Hybrid is the default", backgroundColor: "#fde68a", fontSize: 22 }));
    live.nodes.add(new sb.node({ id: "gone", xPos: 40, yPos: 500, width: 200, height: 90, text: "Deleted", backgroundColor: "#cccccc" }));
    await wait(500);

    const plan = {
      message: "Done.",
      operations: [
        { kind: "update_nodes", target: { ids: ["card"] }, changes: { fillGradient: { type: "linear", angle: 135, stops: [{ offset: 0, color: "#0ea5e9" }, { offset: 0.55, color: "#2563eb" }, { offset: 1, color: "#1e1b4b" }] }, elevation: "e2", foregroundColor: "#ffffff" } },
        { kind: "update_nodes", target: { ids: ["stat"] }, changes: { glow: { color: "#38bdf8", radius: 22, opacity: 0.7 }, elevation: "e3", shadowColor: "#1e293b" } },
        { kind: "update_nodes", target: { ids: ["pill"] }, changes: { fillGradient: { type: "radial", center: { x: 0.2, y: 0.3 }, radius: 1.1, stops: [{ offset: 0, color: "#fef3c7" }, { offset: 1, color: "#f59e0b" }] }, elevation: "e1" } },
        { kind: "update_nodes", target: { ids: ["gone"] }, changes: { fillGradient: { type: "linear", stops: [{ offset: 0, color: "#000000" }, { offset: 1, color: "#ff0000" }] }, glow: { color: "#ff0000", radius: 8, opacity: 1 } } },
        {
          kind: "update_slate",
          changes: {
            background: {
              color: "#f8fafc",
              gradient: { type: "linear", angle: 180, stops: [{ offset: 0, color: "#f8fafc" }, { offset: 0.8, color: "#e0f2fe" }, { offset: 1, color: "#bae6fd" }] },
              grain: { opacity: 0.12, frequency: 0.9, seed: 4 },
              glows: [{ x: 520, y: 120, radius: 260, color: "#a78bfa", opacity: 0.45 }, { x: 60, y: 620, radius: 220, color: "#34d399", opacity: 0.35 }],
            },
          },
        },
      ],
    };
    const userMessage = "make it an infographic with a soft background";
    const stored = JSON.parse(live.exportJSON());
    const applied = ops.applyPlanToJSON(stored, plan, { userMessage });
    applySlateOperations(live, applied.materializedPlan, { userMessage, replay: true });
    await wait(600);

    const reloaded = await make("reloadCanvas", 650);
    await reloaded.loadJSON(JSON.stringify(applied.slate));
    await wait(900);

    const look = (slate: any, root: string) => {
      const svg = document.querySelector(`#${root} svg`)!;
      const scope = svg.getAttribute("data-sb-ids") ?? "";
      const shapeOf = (id: string) => {
        const node = slate.v2.nodes.one(id);
        const fillEl = (node.contentPath ?? node.backgroundRect).node as Element;
        return { fill: fillEl.getAttribute("fill"), filter: (node.backgroundRect.node as Element).getAttribute("filter"), font: node.options.fontColor };
      };
      return {
        scope,
        card: shapeOf("card"),
        stat: shapeOf("stat"),
        pill: shapeOf("pill"),
        defs: Array.from(svg.querySelectorAll("defs [id^='sb-']")).map((el) => el.id).sort(),
        backdrop: svg.querySelectorAll("g[data-sb-backdrop] circle").length,
        backgroundImage: (document.querySelector(`#${root}`) as HTMLElement).style.backgroundImage.slice(0, 40),
        // As the browser resolves url(#id): the first element in the page with that id.
        cardStopColors: Array.from(document.getElementById(`sb-g-${scope}-card`)?.querySelectorAll("stop") ?? []).map((s) => s.getAttribute("stop-color")),
      };
    };
    const liveLook = look(live, "liveCanvas");
    const reloadLook = look(reloaded, "reloadCanvas");

    // Delete a note: its defs go.
    applySlateOperations(live, { message: "x", operations: [{ kind: "delete_nodes", target: { ids: ["gone"] } }] } as any, { userMessage: "delete it", replay: true });
    await wait(300);
    const liveSvg = document.querySelector("#liveCanvas svg")!;
    const goneDefs = Array.from(liveSvg.querySelectorAll(`[id='sb-g-${liveLook.scope}-gone'], [id='sb-glow-${liveLook.scope}-gone']`)).length;

    // A resize and a shape change keep the paint.
    const card = live.v2.nodes.one("card");
    card.setSize(300, 170);
    card.setShape("roundedrectangle");
    await wait(200);
    const afterShape = { fill: (card.contentPath ?? card.backgroundRect).node.getAttribute("fill"), filter: card.backgroundRect.node.getAttribute("filter") };

    const exported = exportSVG(reloaded.v2);
    const ids = Array.from(document.querySelectorAll("[id]")).map((el) => el.id);
    const repeatedIds = ids.filter((id, i) => ids.indexOf(id) !== i);
    return { liveLook, reloadLook, goneDefs, afterShape, exported, repeatedIds };
  });

  expect(result.liveLook.scope).toMatch(/^s[a-z0-9]+$/);
  expect(result.reloadLook.scope).toMatch(/^s[a-z0-9]+$/);
  expect(result.liveLook.scope).not.toBe(result.reloadLook.scope);
  expect(result.repeatedIds).toEqual([]);
  for (const look of [result.liveLook, result.reloadLook]) {
    const id = (base: string, of: string | number) => `${base}-${look.scope}-${of}`;
    expect(look.card).toMatchObject({ fill: `url(#${id("sb-g", "card")})`, filter: `url(#${id("sb-elev", "card")})`, font: "#ffffff" });
    expect(look.stat).toMatchObject({ filter: `url(#${id("sb-glow", "stat")})` });
    expect(look.pill).toMatchObject({ fill: `url(#${id("sb-g", "pill")})`, filter: `url(#${id("sb-elev", "pill")})` });
    expect(look.defs).toEqual(expect.arrayContaining([id("sb-g", "card"), id("sb-g", "pill"), id("sb-glow", "stat"), id("sb-elev", "card"), id("sb-elev", "pill"), id("sb-bg-glow", 0), id("sb-bg-glow", 1)]));
    expect(look.backdrop).toBe(2);
    expect(look.backgroundImage).toContain('url("data:image/svg+xml');
    expect(look.cardStopColors).toEqual(["#0ea5e9", "#2563eb", "#1e1b4b"]);
  }
  expect(result.goneDefs).toBe(0);
  const live = result.liveLook.scope;
  const reload = result.reloadLook.scope;
  expect(result.afterShape).toEqual({ fill: `url(#sb-g-${live}-card)`, filter: `url(#sb-elev-${live}-card)` });
  // The export carries the real defs, the stops, the grain and the glows, with no blend mode.
  expect(result.exported).toContain(`id="sb-elev-${reload}-card"`);
  expect(result.exported).toContain(`id="sb-glow-${reload}-stat"`);
  expect(result.exported).toContain('id="sb-export-grain"');
  expect(result.exported).toContain("data-sb-backdrop");
  expect(result.exported).toMatch(/<stop offset="0\.8" stop-color="#e0f2fe"/);
  expect(result.exported).not.toContain("mix-blend-mode");

  if (SHOTS) {
    await page.screenshot({ path: `${SHOTS}/paint-canvas.png` });
    const shot = await page.context().newPage();
    await shot.setViewportSize({ width: 700, height: 700 });
    await shot.setContent(`<html><body style="margin:0;background:#fff">${result.exported.replace(/^<\?xml[^>]*>/, "")}</body></html>`);
    await shot.waitForTimeout(300);
    await shot.screenshot({ path: `${SHOTS}/paint-export.png`, fullPage: true });
    await shot.close();
  }
});

test("the elevation ladder: e0 is flat, e1 to e4 rise, each note wears its own filter, small notes too", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 420 });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  const worn = await page.evaluate(async () => {
    const sb = (window as any).Slatebox;
    const { applySlateOperations } = await import("/src/core/SlateOperations.ts");
    const ops = await import("/src/operations/index.ts");
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const div = document.createElement("div");
    div.id = "ladder";
    div.style.cssText = "width:1200px;height:420px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const slate = await new sb.slate({ container: "ladder", allowCollaboration: false, viewPort: { originalWidth: 1200, originalHeight: 420 } }, {}).init();
    const levels = ["e0", "e1", "e2", "e3", "e4"];
    levels.forEach((level, i) => slate.nodes.add(new sb.node({ id: level, xPos: 40 + i * 230, yPos: 60, width: 180, height: 140, text: level, backgroundColor: "#ffffff", borderWidth: 0 })));
    levels.forEach((level, i) => slate.nodes.add(new sb.node({ id: "s" + level, xPos: 90 + i * 230, yPos: 280, width: 60, height: 30, text: level, backgroundColor: "#ffffff", borderWidth: 0 })));
    await wait(500);
    const stored = JSON.parse(slate.exportJSON());
    const plan = { message: "Done.", operations: levels.map((level) => ({ kind: "update_nodes", target: { ids: [level, "s" + level] }, changes: { elevation: level } })) };
    const applied = ops.applyPlanToJSON(stored, plan, { userMessage: "lift the cards" });
    applySlateOperations(slate, applied.materializedPlan, { userMessage: "lift the cards", replay: true });
    await wait(400);
    const scope = slate.v2.canvas.node.getAttribute("data-sb-ids");
    return levels.map((level) => slate.v2.nodes.one(level).backgroundRect.node.getAttribute("filter")?.replace(`-${scope}-`, "-") ?? null);
  });
  // The filter ids are in the slate's scope (sb-elev-<scope>-e1); read here without it.
  expect(worn).toEqual([null, "url(#sb-elev-e1)", "url(#sb-elev-e2)", "url(#sb-elev-e3)", "url(#sb-elev-e4)"]);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/paint-ladder.png` });
});
