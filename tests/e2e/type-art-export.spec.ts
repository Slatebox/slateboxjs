import { test, expect } from "@playwright/test";

// E3-E5 on a real canvas (docs/infographics-engine-contract.md section 8): a tracked uppercase
// 800-weight title renders as such with its stored text unchanged; artwork keeps its aspect ratio on
// resize and survives a shape change; a token recolor repaints it; the designTools export of the
// canvas has no <style>, no filter, no mix-blend-mode and no marker, with arrowheads as paths.

const SCENE =
  `<svg viewBox="0 0 200 100"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ff" data-sb-token-stop="sky"/><stop offset="1" stop-color="#ffffff"/></linearGradient>` +
  `<clipPath id="frame"><rect width="200" height="100" rx="14"/></clipPath></defs>` +
  `<g clip-path="url(#frame)"><rect width="200" height="100" fill="url(#sky)"/>` +
  `<circle cx="160" cy="30" r="16" fill="#ffd166" data-sb-token-fill="sun"/>` +
  `<path d="M0 80 Q50 40 100 80 T200 80 V100 H0Z" fill="#2a9d8f" data-sb-token-fill="hill"/></g></svg>`;

test("type, artwork and export modes on a live canvas", async ({ page }) => {
  await page.goto("/test.html");
  await page.waitForFunction(() => (window as any).Slatebox);
  const result = await page.evaluate(async (scene) => {
    const sb = (window as any).Slatebox;
    const { applySlateOperations } = await import("/src/core/SlateOperations.ts");
    const { exportSVGReport } = await import("/src/core/Export.ts");
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const div = document.createElement("div");
    div.id = "igCanvas";
    div.style.cssText = "width:900px;height:640px;position:fixed;top:0;left:0;z-index:1000;background:#fff";
    document.body.appendChild(div);
    const live = await new sb.slate({ container: "igCanvas", allowCollaboration: false }, {}).init();
    live.nodes.add(new sb.node({ id: "t", xPos: 40, yPos: 40, width: 420, height: 70, text: "Revenue grew in 2026", fontSize: 28 }));
    live.nodes.add(new sb.node({ id: "b", xPos: 40, yPos: 140, width: 220, height: 120, text: "one two three four five six seven eight nine ten", fontSize: 16 }));
    live.nodes.add(new sb.node({ id: "art", xPos: 480, yPos: 40, width: 300, height: 150, text: "" }));
    await wait(500);
    applySlateOperations(live, {
      message: "Done.",
      operations: [
        { kind: "update_nodes", target: { ids: ["t"] }, changes: { fontWeight: 800, letterSpacing: 0.12, textTransform: "uppercase", numeric: "tabular" } },
        { kind: "update_nodes", target: { ids: ["b"] }, changes: { lineHeight: 2 } },
        { kind: "update_nodes", target: { ids: ["art"] }, changes: { artwork: { svg: scene, tokens: { sun: "#ff7a00" } }, role: "art" } },
        { kind: "connect_nodes", from: { ids: ["b"] }, to: { ids: ["art"] }, style: { showChildArrow: true } },
      ],
    }, { userMessage: "x" });
    await wait(700);

    const v2 = live.v2;
    // The line's arrowhead stays defined while artwork with its own <defs> is drawn and redrawn.
    const mk = () => {
      const ref = v2.canvas.node.querySelector("[connectortype=default]")?.getAttribute("marker-end");
      const id = ref ? /#([^)]+)/.exec(ref)?.[1] : null;
      return Boolean(id && document.getElementById(id));
    };
    (window as any).__mk = [mk()];
    const title = v2.nodes.one("t");
    const titleText = title.textElement.node;
    const body = v2.nodes.one("b");
    const tspans = Array.from(body.textElement.node.querySelectorAll("tspan")) as SVGTSpanElement[];
    const dys = tspans.slice(1).map((t) => Number(t.getAttribute("dy")));
    const art = v2.nodes.one("art");
    const inner = () => art.nestedSvg.node.querySelector("svg") as SVGSVGElement;
    const innerBox = () => {
      const r = (inner().querySelector(":scope > g > rect") as SVGRectElement).getBoundingClientRect();
      return { w: r.width, h: r.height };
    };
    const before = { aspect: inner().getAttribute("preserveAspectRatio"), box: innerBox(), sun: inner().querySelector("circle")!.getAttribute("fill"), ids: inner().querySelector("linearGradient")!.id };
    art.setSize(300, 300);
    await wait(100);
    const afterResize = innerBox();
    (window as any).__mk.push(mk());
    applySlateOperations(live, { message: "Done.", operations: [{ kind: "update_nodes", target: { ids: ["art"] }, changes: { shape: "ellipse" } }] }, { userMessage: "x" });
    await wait(200);
    (window as any).__mk.push(mk());
    const survived = Boolean(art.nestedSvg && inner() && art.options.artwork);
    applySlateOperations(live, { message: "Done.", operations: [{ kind: "update_nodes", target: { ids: ["art"] }, changes: { artwork: { svg: scene, tokens: { sun: "#e11d48", hill: "#1d4ed8" } } } }] }, { userMessage: "x" });
    await wait(200);
    const recolored = { sun: inner().querySelector("circle")!.getAttribute("fill"), hill: inner().querySelector("path")!.getAttribute("fill"), groups: v2.canvas.node.querySelectorAll("[data-sb-artwork]").length };
    art.setSize(300, 150);
    await wait(100);

    (window as any).__mk.push(mk());
    const design = exportSVGReport(v2, { mode: "designTools", a11y: { title: "Revenue", desc: "Revenue grew 12% (source: annual report)." } });
    const portable = exportSVGReport(v2, { mode: "portable" });
    return {
      stored: title.options.text,
      drawn: titleText.textContent,
      weight: titleText.getAttribute("font-weight"),
      spacing: titleText.getAttribute("letter-spacing"),
      tabular: getComputedStyle(titleText).fontVariantNumeric,
      lineDy: dys,
      fontSize: Number(body.options.fontSize),
      before,
      afterResize,
      survived,
      mk: (window as any).__mk,
      recolored,
      role: art.svgGroup.node.getAttribute("data-sb-role"),
      design,
      portable: portable.svg,
      read: JSON.parse(live.exportJSON()).nodes.find((n: any) => n.options.id === "art").options.artwork,
    };
  }, SCENE);

  // E3: drawn in capitals at 800 with tracking; the stored text is as written.
  expect(result.stored).toBe("Revenue grew in 2026");
  expect(result.drawn).toBe("REVENUE GREW IN 2026");
  expect(result.weight).toBe("800");
  expect(result.spacing).toBe("0.12em");
  expect(result.tabular).toBe("tabular-nums");
  expect(result.lineDy.length).toBeGreaterThan(0);
  for (const dy of result.lineDy) expect(dy).toBeCloseTo(result.fontSize * 2, 0);

  // E4: meet keeps the 2:1 scene at 2:1 in a square note; survives a shape change; tokens repaint.
  expect(result.before.aspect).toBe("xMidYMid meet");
  expect(result.before.sun).toBe("#ff7a00");
  // Artwork ids are the note's and its slate's own (sbart-<scope>-<noteId>-, src/core/defsScope.ts).
  expect(result.before.ids).toMatch(/^sbart-s[a-z0-9]+-art-/);
  expect(result.afterResize.w / result.afterResize.h).toBeCloseTo(2, 1);
  expect(result.survived).toBe(true);
  expect(result.recolored).toEqual({ sun: "#e11d48", hill: "#1d4ed8", groups: 1 });
  expect(result.role).toBe("art");
  expect(result.read).toMatchObject({ fit: "meet", tokens: { sun: "#e11d48", hill: "#1d4ed8" }, viewBox: [0, 0, 200, 100] });

  expect(result.mk).toEqual([true, true, true, true]);

  // E5: designTools has no CSS, filters, blend modes or markers; the arrowhead is a path.
  const svg = result.design.svg;
  for (const banned of ["<style", " style=", " filter=", "mix-blend-mode", "marker", "data-node-id"]) expect(svg, banned).not.toContain(banned);
  expect(svg).toContain("<title id=\"sb-a11y-title\">Revenue</title>");
  expect(svg).toContain('data-sb-role="art"');
  expect(svg).toMatch(/<g transform="translate\([\d.-]+ [\d.-]+\) rotate\([\d.-]+\)[^"]*"><path [^>]*d="M 0 0 L 0 [\d.]+ L [\d.]+ [\d.]+ z"/);
  expect(result.design.warnings.join(" ")).toMatch(/the tool needs/);
  expect(result.portable).not.toContain("data-node-id");
  expect(result.portable).toContain("REVENUE GREW IN 2026");
});
