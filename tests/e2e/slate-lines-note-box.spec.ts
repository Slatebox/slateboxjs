import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// A line meets a note's own box, not whatever its group draws past it (PROD 2026-12-15, v2.49.0, public slate
// /canvas/4a3f28d306, tests/fixtures/real-slates/prod-folded-note-lines.json: the app's canvas set the words of the
// folded "npm registry" note in Manrope, 0.3 units taller than the note, so the group's drawn box was 180 x 128.3 and
// the orthogonal line "publishes" from "Publish to npm" went into the note's top, 118.8 px from where the server's
// first paint, Present and the exports end it, on its left side, all drawn from the note's 180 x 128).
//
// The canvas read a line's ends, its notes' middles and the boxes its route leaves off each note's drawn group. Here
// each note gets a mark drawn just past its box (as words a little taller than the note, or a badge, are), and every
// line must still be the line slateboxjs/lines draws from the stored notes, point for point.

const fixture = readFileSync(join(__dirname, "../fixtures/real-slates/prod-folded-note-lines.json"), "utf8");
const LINE = "gi_r55cnjvbedla->gi_omlsqqdbek25";

test("a mark drawn past a note moves none of its lines: the canvas draws every line as slateboxjs/lines does", async ({ page }) => {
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

  const result = await page.evaluate(async ({ json, line }) => {
    const { slateLineLayout } = await import("/src/core/slateLines.ts" as any);
    const slate = (window as any).slate;
    const numbers = (d: string) => (d.match(/-?\d+(\.\d+)?(e-?\d+)?/g) || []).map(Number);
    const ns = "http://www.w3.org/2000/svg";
    // Every note with a line gets a thin mark 0.3 units under its box (the PROD folded note's words), inside its width.
    const linked = new Set<string>();
    for (const n of slate.nodes.allNodes) for (const a of n.relationships?.getAssociations?.() ?? []) { linked.add(a.parentId); linked.add(a.childId); }
    const grown: string[] = [];
    for (const n of slate.nodes.allNodes) {
      if (!linked.has(n.options.id)) continue;
      const mark = document.createElementNS(ns, "rect");
      mark.setAttribute("x", String(n.options.width * 0.25));
      mark.setAttribute("y", String(n.options.height));
      mark.setAttribute("width", String(n.options.width * 0.5));
      mark.setAttribute("height", "0.306");
      mark.setAttribute("fill", "none");
      n.svgGroup.node.appendChild(mark);
      const bb = n.svgGroup.node.getBBox();
      if (bb.height > n.options.height + 0.3) grown.push(n.options.id);
    }
    for (const n of slate.nodes.allNodes) n.relationships?.refreshOwnRelationships?.();
    const layout = slateLineLayout(JSON.parse(json));
    const drawn = new Map<string, string>();
    for (const p of Array.from((slate.canvas.node as Element).querySelectorAll('path[connectortype="default"]'))) drawn.set(p.getAttribute("data-connection-id")!, p.getAttribute("d") || "");
    const paths = layout.lines.map((l: any) => {
      const a = numbers(drawn.get(l.id) ?? ""), b = numbers(l.d);
      const worst = a.length === b.length ? Math.max(...a.map((v, i) => Math.abs(v - b[i]))) : Infinity;
      return { id: l.id, worst, canvas: drawn.get(l.id) ?? "(none)", lines: l.d };
    });
    return { grown: grown.length, linked: linked.size, paths, line: paths.find((p: any) => p.id === line) };
  }, { json: fixture, line: LINE });

  // the marks did make every linked note's drawn group taller than the note
  expect(result.grown).toBe(result.linked);
  expect(result.paths.length).toBe(26);
  // PROD's line: into the folded note's left side (1828, 1161.5), as slateboxjs/lines ends it
  const end = (result.line?.lines.match(/-?\d+(\.\d+)?(e-?\d+)?/g) || []).map(Number).slice(-2);
  expect(Math.hypot(end[0] - 1828, end[1] - 1161.5)).toBeLessThan(0.5);
  expect(result.line?.worst).toBeLessThanOrEqual(1.5);
  const off = result.paths.filter((p: any) => !(p.worst <= 1.5)).map((p: any) => `${p.id}: canvas ${p.canvas} | lines ${p.lines}`);
  expect(off).toEqual([]);
});
