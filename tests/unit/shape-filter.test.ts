// A path shape wears its filter on a <g> inside its nested <svg> (src/core/shapeFilter.ts): on the <svg> itself Firefox
// cut the shape off at its viewBox's size and Safari cut its shadow off at the note's box.
// tests/e2e/shape-filter-whole.spec.ts looks at the pictures.
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { exportSVG } from "../../src/core/Export";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
let slates: Slate[] = [];
beforeEach(() => {
  for (const level of ["log", "warn", "error"] as const) vi.spyOn(console, level).mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
afterEach(() => {
  for (const slate of slates) slate.destroy();
  slates = [];
  document.body.innerHTML = "";
});
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox;
  else delete proto.getBBox;
});

async function noteOf(extra: Record<string, any>) {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const slate = new Slate(el, {} as any);
  slates.push(slate);
  const options = { id: "n", text: "n", shape: "star", xPos: 0, yPos: 0, width: 240, height: 160, borderWidth: 2, ...extra };
  await slate.loadJSON(JSON.stringify({ options: { name: "S" }, nodes: [{ options, relationships: { associations: [] } }] }) as any);
  await new Promise((resolve) => setTimeout(resolve, 100));
  return { slate, note: slate.nodes.one("n") as any };
}
const svgOf = (note: any) => note.backgroundRect.node as SVGSVGElement;

describe("a path shape's filter", () => {
  for (const [name, paint] of Object.entries({
    effect: { filters: { vect: "dropShadow" } },
    elevation: { elevation: "e2" },
    glow: { glow: { color: "#0088ff", radius: 10, opacity: 0.8 } },
  })) {
    it(`${name}: never on a <svg> with a viewBox, always round the shape`, async () => {
      const { note } = await noteOf(paint);
      const svg = svgOf(note);
      expect(svg.hasAttribute("viewBox")).toBe(true);
      expect(document.querySelectorAll("svg[viewBox][filter]").length).toBe(0);
      const worn = note.contentPath.node.closest("[filter]");
      expect(worn.parentElement).toBe(svg);
      expect(worn.getAttribute("filter")).toMatch(/^url\(#sb-/);
      expect(note.backgroundRect.attr("filter")).toBe(worn.getAttribute("filter"));
      // nothing cuts the shadow, or the border
      expect(svg.getAttribute("overflow")).toBe("visible");
      for (let el = note.contentPath.node.parentElement; el !== svg; el = el.parentElement) if (el.tagName === "svg") expect(el.getAttribute("overflow")).toBe("visible");
    });
  }

  it("taken off: no filter is left, and the border is cut at the viewBox again", async () => {
    const { note } = await noteOf({ filters: { vect: "postItNote" } });
    note.filters.remove("postItNote");
    expect(note.backgroundRect.attr("filter")).toBeFalsy();
    expect(svgOf(note).querySelectorAll("[filter]").length).toBe(0);
    expect(svgOf(note).getAttribute("overflow")).not.toBe("visible");
    note.filters.apply("dropShadow", "vect");
    expect(note.backgroundRect.attr("filter")).toMatch(/drop-shadow/);
    expect(svgOf(note).getAttribute("overflow")).toBe("visible");
  });

  it("a see-through shape keeps its border cut at the viewBox under its filter, as Chromium draws it", async () => {
    const { note } = await noteOf({ filters: { vect: "dropShadow" }, opacity: 0.4 });
    const cut = note.contentPath.node.parentElement as SVGSVGElement;
    expect(cut.tagName).toBe("svg");
    expect(cut.getAttribute("viewBox")).toBe(svgOf(note).getAttribute("viewBox"));
    expect(cut.getAttribute("overflow")).not.toBe("visible");
    note.options.opacity = 1;
    note.applyOpacity();
    expect(cut.getAttribute("overflow")).toBe("visible");
    note.options.opacity = 0.5;
    note.applyOpacity();
    expect(cut.getAttribute("overflow")).not.toBe("visible");
  });

  it("a shape drawn anew keeps its filter, and one shape", async () => {
    const { note } = await noteOf({ filters: { vect: "dropShadow" } });
    const before = note.backgroundRect.attr("filter");
    note.setShape("diamond");
    expect(note.backgroundRect.attr("filter")).toBe(before);
    expect(svgOf(note).querySelectorAll("path").length).toBe(1);
    expect(document.querySelectorAll("svg[viewBox][filter]").length).toBe(0);
  });

  it("a shape with no filter is drawn as it always was", async () => {
    const { note } = await noteOf({});
    expect(note.contentPath.node.parentElement).toBe(svgOf(note));
    expect(svgOf(note).querySelector("g")).toBeNull();
  });

  it("an SVG file wears it inside too; a design tools file has neither the filter nor the group", async () => {
    const { slate } = await noteOf({ filters: { vect: "dropShadow" } });
    // (as HTML: jsdom writes the xmlns twice, which XML refuses)
    const parse = (svg: string) => new DOMParser().parseFromString(svg, "text/html");
    const file = parse(exportSVG(slate as any));
    expect(file.querySelectorAll("[data-sb-filtered][filter]").length).toBe(1);
    expect(file.querySelectorAll("svg[viewBox][filter]").length).toBe(0);
    const design = parse(exportSVG(slate as any, { mode: "designTools" } as any));
    expect(design.querySelectorAll("[data-sb-filtered], [filter]").length).toBe(0);
    expect(design.querySelectorAll("path").length).toBeGreaterThan(0);
  });
});
