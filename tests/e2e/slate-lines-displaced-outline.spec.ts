import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// One set of lines for every picture (TEST 2026-12-15, public slate /canvas/55d34d54ef,
// tests/fixtures/real-slates/test-overlapping-notes-lines.json): its sticky notes carry outline paths an older writer
// stored in canvas coordinates (around 10000). The canvas draws each moved to its own origin (core/vectorPath.ts) and
// ends lines on that outline; slateboxjs/lines (the server's first paint, the SVG export, Present) could not read the
// path and ended them on the note's box: 16 of 20 lines off, up to 21.9 px (category_reneng01->note_solar001).
// Every line the canvas draws must be the line slateboxjs/lines draws from the stored slate, within 1 px.

const fixture = readFileSync(join(__dirname, "../fixtures/real-slates/test-overlapping-notes-lines.json"), "utf8");

test("notes with paths stored in canvas coordinates: the canvas draws every line as slateboxjs/lines does", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  await page.evaluate(async (json) => {
    const host = document.createElement("div");
    host.id = "slateCanvas";
    host.style.cssText = "width:1440px;height:900px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(host);
    const w = window as any;
    const facade = await new w.Slatebox.slate({ container: "slateCanvas", allowCollaboration: false }, {}).init();
    w.slate = facade.v2;
    await facade.loadJSON(json);
  }, fixture);
  await page.waitForFunction(() => document.querySelectorAll('#slateCanvas path[connectortype="default"]').length >= 20);
  await page.waitForTimeout(600);

  const result = await page.evaluate(async (json) => {
    const { slateLineLayout } = await import("/src/core/slateLines.ts" as any);
    const slate = (window as any).slate;
    const numbers = (d: string) => (d.match(/-?\d+(\.\d+)?(e-?\d+)?/g) || []).map(Number);
    const stored = JSON.parse(json);
    const sizes = Object.fromEntries(stored.nodes.map((n: any) => [n.options.id, [n.options.width, n.options.height]]));
    // the canvas drew every note at its stored size (so a gap is the outline, not the size)
    const resized = slate.nodes.allNodes
      .filter((n: any) => sizes[n.options.id] && (Math.abs(n.options.width - sizes[n.options.id][0]) > 0.01 || Math.abs(n.options.height - sizes[n.options.id][1]) > 0.01))
      .map((n: any) => n.options.id);
    const drawn = new Map<string, string>();
    for (const p of Array.from((slate.canvas.node as Element).querySelectorAll('path[connectortype="default"]'))) drawn.set(p.getAttribute("data-connection-id")!, p.getAttribute("d") || "");
    const layout = slateLineLayout(stored);
    const paths = layout.lines.map((l: any) => {
      const a = numbers(drawn.get(l.id) ?? ""), b = numbers(l.d);
      const worst = a.length === b.length ? Math.max(...a.map((v, i) => Math.abs(v - b[i]))) : Infinity;
      return { id: l.id, worst, canvas: drawn.get(l.id) ?? "(none)", lines: l.d };
    });
    return { resized, drawnCount: drawn.size, paths };
  }, fixture);

  expect(result.resized).toEqual([]);
  expect(result.drawnCount).toBe(20);
  expect(result.paths.length).toBe(20);
  const off = result.paths.filter((p: any) => !(p.worst <= 1)).map((p: any) => `${p.id} (${p.worst.toFixed(2)} px): canvas ${p.canvas} | lines ${p.lines}`);
  expect(off).toEqual([]);
});
