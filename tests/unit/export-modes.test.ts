// E5 export modes (docs/infographics-engine-contract.md section 5): canvas (as today), portable
// (fonts embedded, a11y, real filters, no cruft) and designTools (no CSS, filters flattened,
// markers as paths), with fontsUsed and the report's warnings.
import { describe, expect, it, vi } from "vitest";
import { exportSVG, exportSVGReport, exportSVGFile, fontsUsed, exportPNG } from "../../src/core/Export";
import { pathEnds } from "../../src/core/exportModes";
import "../../src/core/mainParts";
import { DESIGN_TOOLS_MAX_BYTES } from "../../src/operations/infographic";

const CANVAS = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:svgjs="http://svgjs.dev/svgjs" width="800" height="600" viewBox="0 0 800 600">
  <defs>
    <filter id="sb-elev-e2"><feDropShadow dx="0" dy="2" stdDeviation="2"/><feDropShadow dx="0" dy="8" stdDeviation="12"/></filter>
    <filter id="sb-grain"><feTurbulence type="fractalNoise" baseFrequency="0.9"/></filter>
    <linearGradient id="sb-g-card"><stop offset="0" stop-color="#123"/><stop offset="1" stop-color="#456"/></linearGradient>
    <marker id="target-triangle-1" markerWidth="12" markerHeight="9.6" viewBox="0 0 12 9.6" refX="0" refY="4.8" orient="auto" markerUnits="userSpaceOnUse"><path d="M 0 0 L 0 9.6 L 12 4.8 z" fill="#333"/></marker>
  </defs>
  <style>.x{fill:red}</style>
  <rect data-grain="" width="800" height="600" filter="url(#sb-grain)" opacity="0.08"/>
  <g data-node-id="title" tabindex="0" role="button" aria-label="Revenue" data-sb-role="title" data-sb-section="head" data-sb-slot="title" svgjs:data="{}">
    <rect width="300" height="80" fill="url(#sb-g-card)" filter="url(#sb-elev-e2)" class="node-shape"/>
    <text font-family="Inter, sans-serif" font-weight="800" letter-spacing="0.12em" style="font-variant-numeric: tabular-nums; cursor: text; mix-blend-mode: multiply">REVENUE 2026</text>
  </g>
  <g data-node-id="body" data-sb-role="body">
    <rect width="300" height="80" fill="#fff" style="fill: #fafafa; filter: url(https://evil.test/f.svg#x)"/>
    <text font-family="'Source Serif 4'" font-style="italic">Up 12%</text>
  </g>
  <path d="M 100 300 L 300 300" stroke="#333" stroke-width="2" marker-end="url(#target-triangle-1)" data-connector=""/>
  <image href="https://pics.test/a.png" width="10" height="10"/>
  <foreignObject width="10" height="10"><div xmlns="http://www.w3.org/1999/xhtml">x</div></foreignObject>
</svg>`;

function slate(opts: { elevation?: string; glow?: any } = {}) {
  const doc = new DOMParser().parseFromString(CANVAS, "image/svg+xml");
  const root = document.importNode(doc.documentElement, true);
  const options: Record<string, any> = {
    title: { id: "title", x: 0, y: 0, width: 300, height: 80, elevation: opts.elevation ?? "e2", glow: opts.glow },
    body: { id: "body", x: 0, y: 100, width: 300, height: 80 },
  };
  return { canvas: { node: root }, nodes: { one: (id: string) => (options[id] ? { id, options: options[id] } : undefined), allNodes: [] }, options: {} };
}

const parse = (svg: string) => new DOMParser().parseFromString(svg.replace(/^<\?xml[^>]*>\s*/, ""), "image/svg+xml").documentElement;
const FONT = { family: "Inter", weight: 800, style: "normal" as const, woff2Base64: "d09GMgABAAAAAA==" };

describe("canvas mode", () => {
  it("is what exportSVG wrote before (no mode, no a11y: no changes)", () => {
    const svg = exportSVG(slate());
    expect(svg).toContain("<style>");
    expect(svg).toContain('data-node-id="title"');
    expect(svg).toContain("marker-end=");
    expect(exportSVG(slate(), { mode: "canvas" })).toBe(svg);
  });

  it("adds a11y when asked, in any mode", () => {
    const root = parse(exportSVG(slate(), { a11y: { title: "Revenue 2026", desc: "Revenue grew 12% (source: annual report).", lang: "en-US" } }));
    expect(root.getAttribute("role")).toBe("img");
    expect(root.getAttribute("aria-labelledby")).toBe("sb-a11y-title sb-a11y-desc");
    expect(root.getAttribute("lang")).toBe("en-US");
    expect(root.querySelector("title")?.textContent).toBe("Revenue 2026");
    expect(root.querySelector("desc")?.textContent).toContain("annual report");
  });
});

describe("portable mode", () => {
  const report = () => exportSVGReport(slate(), { mode: "portable", embedFonts: [FONT], a11y: { title: "T", desc: "D" } });

  it("has title, desc, @font-face and real filters, and no data- cruft", () => {
    const { svg } = report();
    const root = parse(svg);
    expect(root.querySelector("title")).not.toBeNull();
    expect(root.querySelector("desc")).not.toBeNull();
    expect(svg).toContain("@font-face{font-family:\"Inter\";font-weight:800;font-style:normal;src:url(data:font/woff2;base64,d09GMgABAAAAAA==)");
    expect(root.querySelector("filter#sb-elev-e2")).not.toBeNull();
    expect(svg).toContain('filter="url(#sb-elev-e2)"');
    for (const cruft of ["data-node-id", "data-grain", "data-connector", "svgjs:", "tabindex", 'role="button"']) expect(svg, cruft).not.toContain(cruft);
  });

  it("keeps the role attributes, unless keepRoles is false", () => {
    expect(report().svg).toContain('data-sb-role="title"');
    expect(report().svg).toContain('data-sb-section="head"');
    expect(report().svg).toContain('data-sb-slot="title"');
    const bare = exportSVGReport(slate(), { mode: "portable", keepRoles: false }).svg;
    expect(bare).not.toContain("data-sb-");
  });

  it("takes off mix-blend-mode and url() to outside files, and says so", () => {
    const { svg, warnings } = report();
    expect(svg).not.toContain("mix-blend-mode");
    expect(svg).not.toContain("evil.test");
    expect(warnings.join(" ")).toMatch(/Blend modes/);
    expect(warnings.join(" ")).toMatch(/outside the picture/);
    expect(svg).not.toContain("foreignObject");
  });

  it("warns for a face drawn but not supplied, and for a linked picture", () => {
    const { warnings } = report();
    expect(warnings.join(" ")).toMatch(/Source Serif 4 400 italic is drawn but not embedded/);
    expect(warnings.join(" ")).toMatch(/linked, not embedded/);
  });

  it("refuses a font that is not plain base64 woff2", () => {
    const { svg, warnings } = exportSVGReport(slate(), { mode: "portable", embedFonts: [{ ...FONT, woff2Base64: "x);}</style><script>" }] });
    expect(svg).not.toContain("<script");
    expect(warnings.join(" ")).toMatch(/not a usable woff2 face/);
  });
});

describe("designTools mode", () => {
  const report = () => exportSVGReport(slate(), { mode: "designTools", a11y: { title: "T", desc: "D" } });

  it("has no <style>, no style or class attributes, no filter=, no mix-blend-mode and no marker", () => {
    const { svg } = report();
    // (font-style is an attribute, so a style attribute is matched with its leading space.)
    for (const banned of ["<style", " style=", "class=", " filter=", "<filter", "mix-blend-mode", "marker", "foreignObject"]) expect(svg, banned).not.toContain(banned);
  });

  it("writes CSS presentation values as attributes", () => {
    const root = parse(report().svg);
    const bodyRect = Array.from(root.querySelectorAll("g[data-sb-role='body'] rect")).pop()!;
    expect(bodyRect.getAttribute("fill")).toBe("#fafafa");
  });

  it("flattens elevation into stacked translucent copies from ELEVATION_LAYERS", () => {
    const root = parse(report().svg);
    const title = root.querySelector("g[data-sb-role='title']")!;
    const layers = Array.from(title.querySelectorAll(":scope > g[transform^='translate(0 ']"));
    expect(layers.map((g) => g.getAttribute("transform"))).toEqual(["translate(0 2)", "translate(0 8)"]);
    expect(layers[0].querySelector("rect")?.getAttribute("fill")).toBe("#0b1220");
    expect(layers[1].querySelector("rect")?.getAttribute("fill-opacity")).toBe("0.1");
    // The card itself keeps its gradient.
    expect(title.querySelector(":scope > rect")?.getAttribute("fill")).toBe("url(#sb-g-card)");
  });

  it("flattens glow, drops grain, and says so", () => {
    const { svg, warnings } = exportSVGReport(slate({ elevation: "e0", glow: { color: "#7c3aed", radius: 24, opacity: 0.6 } }), { mode: "designTools" });
    expect(svg).toContain('stroke="#7c3aed"');
    expect(svg).toContain('stroke-width="24"');
    expect(svg).not.toContain("feTurbulence");
    expect(warnings.join(" ")).toMatch(/grain was left out/);
  });

  it("draws arrowheads as plain paths where the line ends, turned with it", () => {
    const root = parse(report().svg);
    const head = Array.from(root.querySelectorAll("g[transform^='translate(300 300)']"));
    expect(head.length).toBe(1);
    expect(head[0].getAttribute("transform")).toContain("rotate(0)");
    expect(head[0].querySelector("path")?.getAttribute("d")).toBe("M 0 0 L 0 9.6 L 12 4.8 z");
  });

  it("names the fonts the tool needs, and keeps text as drawn (transforms are characters)", () => {
    const { svg, warnings } = report();
    expect(svg).toContain(">REVENUE 2026<");
    expect(svg).toContain('letter-spacing="0.12em"');
    expect(warnings.join(" ")).toMatch(/the tool needs: Inter 800, Source Serif 4 400 italic/);
    expect(warnings.join(" ")).toMatch(/Tabular figures/);
  });

  it("warns when the file is over the design-tools limit, never cutting it", () => {
    const big = slate();
    const huge = document.createElementNS("http://www.w3.org/2000/svg", "path");
    huge.setAttribute("d", "M0 0" + " L1 1".repeat(Math.ceil(DESIGN_TOOLS_MAX_BYTES / 5) + 10));
    big.canvas.node.appendChild(huge);
    const { bytes, warnings } = exportSVGReport(big, { mode: "designTools" });
    expect(bytes).toBeGreaterThan(DESIGN_TOOLS_MAX_BYTES);
    expect(warnings.join(" ")).toMatch(/over the 3 MB/);
  });
});

describe("fontsUsed", () => {
  it("lists each face drawn with its characters", () => {
    const faces = fontsUsed(slate());
    expect(faces).toEqual([
      { family: "Inter", weight: 800, style: "normal", characters: Array.from(new Set("REVENUE 2026")).sort().join("") },
      { family: "Source Serif 4", weight: 400, style: "italic", characters: Array.from(new Set("Up 12%")).sort().join("") },
    ]);
  });
});

describe("exportSVGFile and exportPNG", () => {
  it("inlines pictures when asked and drops the linked-picture warning", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true, blob: async () => new Blob([new Uint8Array([137, 80, 78, 71])], { type: "image/png" }) });
    vi.stubGlobal("fetch", fetcher);
    try {
      const report = await exportSVGFile(slate(), { mode: "portable", inlineImages: true });
      expect(report.svg).toContain('href="data:image/png;base64,');
      expect(report.warnings.join(" ")).not.toMatch(/linked, not embedded/);
      expect(report.bytes).toBeGreaterThan(0);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("exportPNG draws from the font-embedded SVG when fonts are passed", async () => {
    const blobs: string[] = [];
    const RealBlob = Blob;
    vi.stubGlobal("Blob", class extends RealBlob {
      constructor(parts: any[], o?: any) {
        super(parts, o);
        if (o?.type?.startsWith("image/svg")) blobs.push(String(parts[0]));
      }
    });
    (URL as any).createObjectURL = vi.fn().mockReturnValue("blob:x");
    (URL as any).revokeObjectURL = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({ fillRect: vi.fn(), drawImage: vi.fn() } as any);
    const s = slate();
    // No linked picture, so the SVG is drawn at once (nothing to fetch first).
    s.canvas.node.querySelector("image")?.remove();
    (s as any).canvas.viewbox = () => ({ width: 800, height: 600 });
    try {
      void exportPNG(s, { embedFonts: [FONT] });
      await vi.waitFor(() => expect(blobs[0]).toContain("@font-face"));
    } finally {
      vi.unstubAllGlobals();
      vi.restoreAllMocks();
    }
  });
});

describe("pathEnds", () => {
  it("reads where a path starts and ends and its direction there", () => {
    expect(pathEnds("M0 0 L10 0")).toEqual({ start: { x: 0, y: 0 }, startAngle: 0, end: { x: 10, y: 0 }, endAngle: 0 });
    const curve = pathEnds("M0 0 C0 10 10 10 10 0")!;
    expect(curve.startAngle).toBe(90);
    expect(curve.endAngle).toBe(-90);
    expect(pathEnds("m5 5 h10 v10")!.end).toEqual({ x: 15, y: 15 });
    expect(pathEnds("M0 0 Q 5 5 10 0 T 20 0")!.end).toEqual({ x: 20, y: 0 });
    expect(pathEnds("garbage")).toBeNull();
    expect(pathEnds("M0 0 L")).toBeNull();
  });
});
