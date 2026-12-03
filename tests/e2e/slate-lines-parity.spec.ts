import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// One set of lines for every picture of a slate (owner bug 2026-12-02: in the presenter the Living architecture's
// Containers view had its lines over the notes and through the App server box and the Keycloak octagon, while the
// canvas drew them under the notes and around the boxes). The Containers view (tests/fixtures/containers-slate.json, as
// the architecture recipe stores it: boundaries, parts each with its icon note in its group, labelled orthogonal lines)
// is opened on the canvas, and:
// - the canvas's lines match slateboxjs/lines (core/slateLines.ts), the pure layout every picture drawn without a
//   canvas uses: the same notes under the lines, and every line's path the same, point for point;
// - the canvas's SVG export (what the presenter plays and a published presentation keeps) paints no line over a
//   note that is not a frame, and runs no line through a box that is not one of its ends.

const fixture = readFileSync(join(__dirname, "../fixtures/containers-slate.json"), "utf8");

test("the canvas, its export and slateboxjs/lines draw the same lines, under the notes and around the boxes", async ({ page }) => {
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
  await page.waitForFunction(() => document.querySelectorAll('#slateCanvas path[connectortype="default"]').length >= 12);
  await page.waitForTimeout(600);
  await page.screenshot({ path: test.info().outputPath("slate-lines-canvas.png") });

  const result = await page.evaluate(async (json) => {
    const { slateLineLayout } = await import("/src/core/slateLines.ts" as any);
    const slate = (window as any).slate;
    const layout = slateLineLayout(JSON.parse(json));
    const root = slate.canvas.node as SVGSVGElement;
    const FOLLOWING = 4;
    const after = (a: Element, b: Element) => Boolean(b.compareDocumentPosition(a) & FOLLOWING);
    const numbers = (d: string) => (d.match(/-?\d+(\.\d+)?(e-?\d+)?/g) || []).map(Number);

    // 1. The same notes under the lines.
    const lines = slate.linesContainer.node as Element;
    const notes = Array.from(root.querySelectorAll(":scope > [data-node-id]"));
    const canvasUnder = notes.filter((n) => after(lines, n)).map((n) => n.getAttribute("data-node-id"));

    // 2. Every line's path, point for point (a curve's control points too).
    const drawn = new Map<string, string>();
    for (const p of Array.from(root.querySelectorAll('path[connectortype="default"]'))) drawn.set(p.getAttribute("data-connection-id")!, p.getAttribute("d") || "");
    const paths: Array<{ id: string; worst: number; canvas: string; lines: string }> = [];
    for (const l of layout.lines) {
      const a = numbers(drawn.get(l.id) ?? ""), b = numbers(l.d);
      const worst = a.length === b.length ? Math.max(...a.map((v, i) => Math.abs(v - b[i]))) : Infinity;
      paths.push({ id: l.id, worst, canvas: drawn.get(l.id) ?? "(none)", lines: l.d });
    }

    // 3. The export: lines painted over no note but the frames, and through no box but their ends.
    const svgText: string = slate.svg({});
    const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
    const exported = doc.documentElement;
    const boxOf = new Map<string, any>();
    for (const n of slate.nodes.allNodes) boxOf.set(n.options.id, n.options);
    const under = new Set(layout.under);
    const exportedNotes = Array.from(exported.querySelectorAll(":scope > [data-node-id]"));
    const exportedLines = Array.from(exported.querySelectorAll('path[connectortype="default"]'));
    const linesOver: string[] = [];
    for (const p of exportedLines) for (const n of exportedNotes) {
      const id = n.getAttribute("data-node-id")!;
      if (!under.has(id) && after(p, n)) linesOver.push(`${p.getAttribute("data-connection-id")} over ${id}`);
    }
    const linked = new Set(layout.lines.flatMap((l: any) => [l.from, l.to]));
    const through: string[] = [];
    for (const p of exportedLines) {
      const src = p.getAttribute("data-source-node-id")!, dst = p.getAttribute("data-target-node-id")!;
      const n = numbers(p.getAttribute("d") || "");
      const pts: [number, number][] = [];
      for (let i = 0; i + 1 < n.length; i += 2) pts.push([n[i], n[i + 1]]);
      const ends = [boxOf.get(src), boxOf.get(dst)];
      for (const [id, o] of boxOf) {
        if (id === src || id === dst || under.has(id)) continue;
        // an end's own icon (its group, no line) is part of that end
        if (o.groupId && ends.some((e) => e?.groupId === o.groupId) && !linked.has(id)) continue;
        const x0 = o.x + 2, x1 = o.x + o.width - 2, y0 = o.y + 2, y1 = o.y + o.height - 2;
        for (let i = 0; i + 1 < pts.length; i++) {
          // the segment clipped to the box (Liang-Barsky): any length left inside is through it
          const [a, b] = [pts[i], pts[i + 1]];
          const dx = b[0] - a[0], dy = b[1] - a[1];
          let t0 = 0, t1 = 1, out = false;
          for (const [pp, qq] of [[-dx, a[0] - x0], [dx, x1 - a[0]], [-dy, a[1] - y0], [dy, y1 - a[1]]]) {
            if (pp === 0) { if (qq <= 0) out = true; }
            else if (pp < 0) t0 = Math.max(t0, qq / pp);
            else t1 = Math.min(t1, qq / pp);
          }
          if (!out && t1 - t0 > 1e-6) { through.push(`${src}->${dst} through ${id}`); break; }
        }
      }
    }
    return { canvasUnder, layoutUnder: layout.under, paths, exportedLines: exportedLines.length, linesOver, through };
  }, fixture);

  expect(result.canvasUnder).toEqual(result.layoutUnder);
  expect(result.paths.length).toBe(12);
  // The same path to within a pixel (the canvas reads a note's middle and box off its drawn group).
  const off = result.paths.filter((p) => !(p.worst <= 1.5)).map((p) => `${p.id}: canvas ${p.canvas} | lines ${p.lines}`);
  expect(off).toEqual([]);
  expect(result.exportedLines).toBe(12);
  expect(result.linesOver).toEqual([]);
  expect(result.through).toEqual([]);
});
