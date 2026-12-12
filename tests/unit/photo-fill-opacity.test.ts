// A photo note keeps its picture when its fill changes: a see-through photo note (opacity under 1) came in as
// { color, opacity } (Invoker.onNodeColorChanged → setColors), and setColors painted the plain color over the picture's
// pattern, so the note showed as a colored box until a reload drew the picture again. Now any new fill on a note that
// holds a picture draws the picture again instead (Node.applyShapeFill); the color is still kept in the options.
// Checked on both engine shapes (Slate, and the Raphael-era Slatebox.slate over it), for a rectangle note and a path
// note (whose fill sits on its inner <path>).
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../src/vendor/svg-connectable/svg.connectable.js";
import "../../src/core/mainParts";
import { Slate } from "../../src/core/Slate";
import { Slatebox } from "../../src/compat-facade";

const proto = (window as any).Element.prototype;
const hadBBox = Object.prototype.hasOwnProperty.call(proto, "getBBox");
const realBBox = proto.getBBox;
beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  proto.getBBox = () => ({ x: 0, y: 0, width: 100, height: 20 });
});
afterAll(() => {
  if (hadBBox) proto.getBBox = realBBox;
  else delete proto.getBBox;
});

const PHOTO = "https://files.example/2026/12/12/u_1_team.jpg";

function template() {
  const note = (id: string, extra: Record<string, any>) => ({
    options: {
      id, text: "", xPos: 0, yPos: 0, width: 240, height: 180,
      backgroundColor: "#3b82f6", image: PHOTO, imageOrigWidth: 240, imageOrigHeight: 180, ...extra,
    },
    relationships: { associations: [] },
  });
  return {
    _id: "t", shareId: "t", options: { name: "Photos" },
    nodes: [
      note("rect", { shape: "rectangle", vectorPath: "rectangle" }),
      note("path", { shape: "star", vectorPath: "star", xPos: 400 }),
    ],
  };
}

/** The element that carries the note's fill, and the pattern its fill points at (if any). */
function fillOf(node: any) {
  const el: SVGElement = (node.contentPath ?? node.backgroundRect).node;
  const fill = el.getAttribute("fill") ?? "";
  const id = fill.match(/^url\(#([^)]+)\)$/)?.[1];
  const target = id ? el.ownerDocument.getElementById(id) : null;
  return { el, fill, target };
}

function expectPicture(node: any) {
  const { fill, target } = fillOf(node);
  expect(fill, `${node.id} is filled with its picture, not a plain color`).toMatch(/^url\(#/);
  expect(target?.tagName.toLowerCase()).toBe("pattern");
  const image = target!.querySelector("image");
  expect(image?.getAttribute("href") ?? image?.getAttribute("xlink:href")).toBe(PHOTO);
}

function host(id: string) {
  const el = document.createElement("div");
  el.id = id;
  document.body.appendChild(el);
  return el;
}

describe("a photo note keeps its picture when its fill or opacity changes", () => {
  let made: Slate[] = [];
  afterEach(() => {
    for (const slate of made) {
      try { slate.destroy(); } catch {}
    }
    made = [];
    document.body.innerHTML = "";
  });

  it("svgEngine: a see-through photo note's { color, opacity } package keeps the picture, at the new opacity", async () => {
    const slate = new Slate(host("photo-v2"), {} as any);
    made.push(slate);
    await slate.loadJSON(JSON.stringify(template()) as any);
    for (const id of ["rect", "path"]) {
      const node: any = slate.nodes.one(id);
      expectPicture(node);
      slate.invoker.onNodeColorChanged({ type: "onNodeColorChanged", data: { id, color: "#3b82f6", opacity: 0.5 } } as any);
      expectPicture(node);
      expect(fillOf(node).el.getAttribute("opacity")).toBe("0.5");
      expect(node.options.opacity).toBe(0.5);
    }
  });

  it("svgEngine: setColors keeps the picture and the new color (which the note shows once its picture is taken away)", async () => {
    const slate = new Slate(host("photo-colors"), {} as any);
    made.push(slate);
    await slate.loadJSON(JSON.stringify(template()) as any);
    for (const id of ["rect", "path"]) {
      const node: any = slate.nodes.one(id);
      const patterns = document.querySelectorAll("pattern").length;
      node.setColors("#ef4444", "#111111");
      expectPicture(node);
      expect(node.options.backgroundColor).toBe("#ef4444");
      // Only one pattern per note: the picture is drawn again, not stacked.
      expect(document.querySelectorAll("pattern").length).toBe(patterns);
      node.images.clear();
      expect(fillOf(node).fill).toBe("#ef4444");
    }
  });

  it("the Raphael-era shape (Slatebox.slate over the same engine) keeps the picture too", async () => {
    host("photo-legacy");
    const legacy = await new (Slatebox as any).slate({ container: "photo-legacy" }, {}).init();
    await legacy.loadJSON(JSON.stringify(template()));
    made.push(legacy.v2);
    for (const id of ["rect", "path"]) {
      const node: any = legacy.v2.nodes.one(id);
      expectPicture(node);
      legacy.v2.invoker.onNodeColorChanged({ type: "onNodeColorChanged", data: { id, color: "#3b82f6", opacity: 0.4 } });
      expectPicture(node);
      expect(fillOf(node).el.getAttribute("opacity")).toBe("0.4");
    }
  });
});
