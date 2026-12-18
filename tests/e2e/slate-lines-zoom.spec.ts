import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// The canvas draws every line as slateboxjs/lines does at every zoom (PROD 2026-12-18, public slate /canvas/4a3f28d306
// after its notes moved, tests/fixtures/real-slates/prod-zoom-noise-lines.json): the canvas reads a line's ends and its
// notes' boxes through the page's transforms, a few 1e-13 off at most zooms, and the router chose another route of the
// same cost on those numbers. "publishes" from "Publish to npm" ran 68.5 px higher on the canvas than in Present and the
// server's first paint (at PROD's first view, zoom 0.259), and "publishes" from "publish" 9 px; both changed with the
// zoom. The router now puts its numbers on one grid (connectorPath.js onGrid).

const fixture = readFileSync(join(__dirname, "../fixtures/real-slates/prod-zoom-noise-lines.json"), "utf8");

test("every line on the canvas is slateboxjs/lines' line at every zoom, PROD's first view among them", async ({ page }) => {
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
  await page.waitForFunction(() => document.querySelectorAll('#slateCanvas path[connectortype="default"]').length >= 26);
  await page.waitForTimeout(600);

  const result = await page.evaluate(async (json) => {
    const { slateLineLayout } = await import("/src/core/slateLines.ts" as any);
    const slate = (window as any).slate;
    const numbers = (d: string) => (d.match(/-?\d+(\.\d+)?(e-?\d+)?/g) || []).map(Number);
    const layout = slateLineLayout(JSON.parse(json));
    const off: string[] = [];
    const zooms = [1, 0.8, 0.37, 0.25903939557474365, 0.5, 1.3];
    for (const z of zooms) {
      slate.zoom(z);
      await new Promise((r) => setTimeout(r, 100));
      // every line drawn again at this zoom, as a drag or a load draws it
      for (const n of slate.nodes.allNodes) for (const c of n.connector?.getConnections?.() ?? []) c.connectable?.update?.();
      const drawn = new Map<string, string>();
      for (const p of Array.from((slate.canvas.node as Element).querySelectorAll('path[connectortype="default"]'))) drawn.set(p.getAttribute("data-connection-id")!, p.getAttribute("d") || "");
      for (const l of layout.lines) {
        const a = numbers(drawn.get(l.id) ?? ""), b = numbers(l.d);
        const worst = a.length === b.length ? Math.max(...a.map((v, i) => Math.abs(v - b[i]))) : Infinity;
        if (!(worst <= 0.01)) off.push(`zoom ${z} ${l.id}: canvas ${drawn.get(l.id)} | lines ${l.d}`);
      }
    }
    return { lines: layout.lines.length, zooms: zooms.length, off };
  }, fixture);

  expect(result.lines).toBe(26);
  expect(result.off).toEqual([]);
});
