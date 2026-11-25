// ---------------------------------------------------------------------------
// A slate's background on its canvas, on a card drawn from it, and in its export.
//
// A host opens a slate on a background of its choosing (the app: the team's style) and loads the
// stored document into it. A document that keeps its own containerStyle replaces the host's; one
// stored without any (a slate made on a server) stays on the host's. The app's My slates cards rely
// on this to draw such a slate on the same background its canvas shows (2026-11-25: a first-run
// "Pipeline" board showed on white while its canvas was the team's gold radial gradient).
// ---------------------------------------------------------------------------
import { describe, it, expect, vi } from "vitest";
import { Slate } from "../../src/core/Slate";
import { deserialize } from "../../src/core/Serialization";
import { exportSVG } from "../../src/core/Export";

const GOLD = ["#fbcc87", "#ecc07f", "#ddb477", "#cfa86f", "#c09c67", "#b1905f", "#a28457", "#94784f"];
const goldStyle = () => ({
  backgroundColor: "#FBCC87",
  backgroundImage: null,
  backgroundColorAsGradient: true,
  backgroundGradientType: "radial",
  backgroundGradientColors: [...GOLD],
  backgroundGradientStrategy: "shades",
});

/** The real applyContainerStyle on a stand-in slate: its options and its container element. */
function hostSlate(containerStyle: Record<string, any>) {
  const element = document.createElement("div");
  const slate: any = {
    element,
    options: { containerStyle },
    nodes: { clear: vi.fn(), one: vi.fn(() => null), allNodes: [] },
    addNode: vi.fn(() => null),
    getZoom: () => 1,
  };
  slate.applyContainerStyle = () => (Slate.prototype as any).applyContainerStyle.call(slate);
  slate.applyContainerStyle();
  return slate;
}

const shown = (el: HTMLElement) => ({ image: el.style.backgroundImage, color: el.style.backgroundColor });

describe("a slate's background", () => {
  it("paints a radial gradient on the canvas element, through every shade", () => {
    const { element } = hostSlate(goldStyle());
    expect(element.style.backgroundImage).toBe(`radial-gradient(circle, ${GOLD.join(", ")})`);
    expect(element.style.backgroundColor).toBe("rgb(251, 204, 135)");
  });

  it("paints a linear gradient, a solid colour, and a picture", () => {
    expect(shown(hostSlate({ ...goldStyle(), backgroundGradientType: "linear" }).element).image).toMatch(/^linear-gradient\(/);
    expect(shown(hostSlate({ backgroundColor: "#0b0016", backgroundColorAsGradient: false }).element)).toEqual({ image: "", color: "rgb(11, 0, 22)" });
    expect(shown(hostSlate({ backgroundColor: "#ffffff", backgroundImage: "https://example.com/a.png", backgroundSize: "cover" }).element).image).toContain("a.png");
  });

  it("a document stored without a background stays on the host's: the team's gold, not white", async () => {
    const slate = hostSlate(goldStyle());
    await deserialize({ options: { name: "Pipeline" }, nodes: [] } as any, slate, false, true);
    expect(slate.options.containerStyle.backgroundGradientColors).toEqual(GOLD);
    expect(slate.element.style.backgroundImage).toBe(`radial-gradient(circle, ${GOLD.join(", ")})`);
  });

  it("a document with its own background replaces the host's whole style (a worn style's solid colour)", async () => {
    const slate = hostSlate(goldStyle());
    await deserialize({ options: { containerStyle: { backgroundColor: "#0b0016", backgroundColorAsGradient: false } }, nodes: [] } as any, slate, false, true);
    expect(slate.options.containerStyle).toEqual({ backgroundColor: "#0b0016", backgroundColorAsGradient: false });
    expect(shown(slate.element)).toEqual({ image: "", color: "rgb(11, 0, 22)" });
  });
});

/** A canvas with one note, for exportSVG. */
function exportable(containerStyle: Record<string, any>) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 800 600");
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("data-node-id", "n1");
  svg.appendChild(g);
  return { canvas: { node: svg, viewbox: () => ({ x: 0, y: 0, width: 800, height: 600 }) }, options: { containerStyle } };
}

describe("a slate's background in its export", () => {
  it("carries the default gold radial gradient, every stop, painted before the notes", () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    const out = exportSVG(exportable(goldStyle()) as any);
    const doc = new DOMParser().parseFromString(out.replace(/^<\?xml[^>]*>/, ""), "image/svg+xml");
    const grad = doc.querySelector("radialGradient#sb-export-background");
    expect(grad).not.toBeNull();
    expect([...grad!.querySelectorAll("stop")].map((s) => s.getAttribute("stop-color"))).toEqual(GOLD);
    const rect = doc.querySelector("rect[data-background]")!;
    expect(rect.getAttribute("fill")).toBe("url(#sb-export-background)");
    // Painted first: before the note in document order.
    const note = doc.querySelector('[data-node-id="n1"]')!;
    expect(rect.compareDocumentPosition(note) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("carries a solid colour, and leaves white (the background nobody chose) transparent", () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    expect(exportSVG(exportable({ backgroundColor: "#0b0016" }) as any)).toMatch(/<rect[^>]*data-background[^>]*fill="#0b0016"/);
    expect(exportSVG(exportable({ backgroundColor: "#ffffff" }) as any)).not.toContain("data-background");
  });
});
