// A rounded rectangle's corners are quarter circles of one fixed radius at every
// size: drawn in the note's own pixel space, never stretched from a 100 x 60 path
// (owner, 2026-11-30: a wide note's corners were long ellipses).
import { beforeAll, describe, expect, it, vi } from "vitest";
import { SVG } from "@svgdotjs/svg.js";
import { Node } from "../../src/core/Node";
import { BirdsEye } from "../../src/core/BirdsEye";
import { transformPath } from "../../src/core/PathGeometry";
import {
  getShape,
  isPickerRoundedRect,
  resolveShapePath,
  roundedRectPath,
  shapePathAt,
  ROUNDED_RECT_RADIUS,
} from "../../src/core/ShapeRegistry";

beforeAll(() => {
  const box = function () {
    return { x: 0, y: 0, width: 60, height: 20 };
  };
  for (const proto of [window.Element.prototype, window.SVGElement.prototype] as any[]) {
    if (typeof proto.getBBox !== "function") proto.getBBox = box;
  }
});

/** Every arc command in a path: its two radii and its end point. */
function arcs(d: string) {
  return [...d.matchAll(/A\s*([\d.]+)[ ,]+([\d.]+)[ ,]+[\d.]+[ ,]+[01][ ,]+[01][ ,]+([-\d.]+)[ ,]+([-\d.]+)/g)].map(
    (m) => ({ rx: Number(m[1]), ry: Number(m[2]), x: Number(m[3]), y: Number(m[4]) })
  );
}

const SIZES: [number, number][] = [
  [100, 60],
  [160, 68],
  [732, 76],
  [1600, 90],
  [90, 400],
  [300, 300],
];

describe("roundedRectPath", () => {
  for (const [w, h] of SIZES) {
    it(`draws four ${ROUNDED_RECT_RADIUS}px quarter circles at ${w} x ${h}`, () => {
      const found = arcs(roundedRectPath(w, h));
      expect(found).toHaveLength(4);
      for (const a of found) {
        expect(a.rx).toBe(ROUNDED_RECT_RADIUS);
        expect(a.ry).toBe(ROUNDED_RECT_RADIUS);
      }
      const r = ROUNDED_RECT_RADIUS;
      expect(found.map((a) => [a.x, a.y])).toEqual([
        [w, r],
        [w - r, h],
        [0, h - r],
        [r, 0],
      ]);
    });
  }

  it("clamps the radius to half the shorter side", () => {
    for (const a of arcs(roundedRectPath(400, 12))) {
      expect(a.rx).toBe(6);
      expect(a.ry).toBe(6);
    }
    for (const a of arcs(roundedRectPath(400, 200, 30))) expect(a.rx).toBe(30);
  });

  it("is a plain box at radius 0", () => {
    expect(roundedRectPath(50, 40, 0)).toBe("M 0 0 H 50 V 40 H 0 Z");
  });

  it("keeps the registered shape the same at its default size", () => {
    const def = getShape("roundedrectangle")!;
    expect(def.path).toBe(roundedRectPath(100, 60));
    expect(shapePathAt(def, 732, 76)).toEqual({ path: roundedRectPath(732, 76), viewBox: "0 0 732 76" });
    // Other shapes still stretch their own path.
    expect(shapePathAt(getShape("star"), 732, 76)).toBeNull();
  });
});

function slateMock() {
  const draw = SVG().addTo(document.body).size(1200, 800);
  return {
    canvas: draw,
    options: { viewPort: { originalWidth: 1200, originalHeight: 800 }, containerStyle: { backgroundColor: "#fff" }, autoEnableDefaultFilters: false },
    getViewportAsync: vi.fn().mockResolvedValue(draw.group()),
    getSelectedNodes: () => [],
    updateSelectionResizeRotate: vi.fn(),
    undoRedo: { saveSnapshot: vi.fn() },
    collab: { isCollabConnected: () => false },
    broadcast: vi.fn(),
  } as any;
}

async function note(width: number, height: number, extra: Record<string, any> = {}) {
  const node = new Node(
    { id: "q", x: 0, y: 0, width, height, text: "Which two sounds ring longest?", shape: "roundedrectangle", borderWidth: 1, ...extra },
    slateMock()
  );
  await node.ready;
  return node;
}

function drawn(node: Node) {
  const path = (node as any).contentPath.node as SVGPathElement;
  const nested = path.closest("svg")!;
  return { path, nested, d: path.getAttribute("d") || "" };
}

describe("a rounded rectangle note", () => {
  it("draws exact corners at a wide size, in the note's pixel space", async () => {
    const node = await note(732, 76);
    const { nested, d } = drawn(node);
    expect(nested.getAttribute("viewBox")).toBe("0 0 732 76");
    expect(Number(nested.getAttribute("width"))).toBe(732);
    expect(nested.getAttribute("overflow")).toBe("visible");
    const found = arcs(d);
    expect(found).toHaveLength(4);
    for (const a of found) expect([a.rx, a.ry]).toEqual([10, 10]);
    expect(found[0]).toMatchObject({ x: 732, y: 10 });
  });

  it("redraws its corners on a resize instead of stretching them", async () => {
    const node = await note(160, 68);
    const { path } = drawn(node);
    (path as any).__outlineSamples = [[0, 0]];
    (path as any).__outlineLen = 1;
    node.setSize(1200, 90);
    const after = drawn(node);
    expect(after.nested.getAttribute("viewBox")).toBe("0 0 1200 90");
    for (const a of arcs(after.d)) expect([a.rx, a.ry]).toEqual([10, 10]);
    expect(arcs(after.d)[0]).toMatchObject({ x: 1200, y: 10 });
    // The connector's cached outline belongs to the old size.
    expect((path as any).__outlineSamples).toBeUndefined();
    node.setSize(80, 300);
    expect(drawn(node).nested.getAttribute("viewBox")).toBe("0 0 80 300");
    for (const a of arcs(drawn(node).d)) expect(a.rx).toBe(10);
  });

  it("keeps exact corners when the shape is chosen after the note is made", async () => {
    const node = await note(500, 60, { shape: "rectangle" });
    node.setShape("roundedrectangle");
    const { nested, d } = drawn(node);
    expect(nested.getAttribute("viewBox")).toBe("0 0 500 60");
    for (const a of arcs(d)) expect(a.rx).toBe(10);
  });

  it("leaves other named shapes stretched from their own path", async () => {
    const node = await note(400, 100, { shape: "diamond", vectorPath: "diamond" });
    const { nested } = drawn(node);
    expect(nested.getAttribute("preserveAspectRatio")).toBe("none");
    expect(nested.getAttribute("viewBox")).not.toBe("0 0 400 100");
  });
});

describe("the minimap", () => {
  it("draws a rounded rectangle with even corners", () => {
    const layer = SVG().addTo(document.body).size(200, 200);
    const fake = { options: { shape: "roundedrectangle", width: 732, height: 76 } } as any;
    const el = (BirdsEye.prototype as any).drawShape.call({}, layer, fake, 0, 0, 73.2, 7.6);
    const d = el.attr("d") as string;
    // Arcs become cubics; the first corner's end sits 1px (10 x 0.1) from each edge.
    const nums = d.match(/-?[\d.]+/g)!.map(Number);
    expect(nums[0]).toBeCloseTo(1, 3);
    expect(nums[1]).toBeCloseTo(0, 3);
    expect(d).toContain("C");
    // The top-right corner bends from (72.2, 0) to (73.2, 1): as tall as it is wide.
    const ends = d.split("C").slice(1).map((c) => c.split(",").slice(4).map(Number));
    expect(ends.some(([x, y]) => Math.abs(x - 73.2) < 1e-6 && Math.abs(y - 1) < 1e-6)).toBe(true);
    expect(ends.some(([x, y]) => Math.abs(x - 72.2) < 1e-6 && Math.abs(y) < 1e-6)).toBe(true);
  });
});

// The app's pickers (note toolbar, Add, shape pane) give a rounded rectangle as
// their 24px icon's path scaled to the note, stored as a raw vectorPath (owner,
// 2026-11-30, on prod with 4.0.1: a wide "hey" note still had stretched corners).
const PICKER_ICON = "M7 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7z";
// What the note toolbar stores (the icon scaled by 10 on the server, as test.slatebox.com saved it).
const PICKER_TOOLBAR = "M70 40a30 30 0 0 0 -30 30v100a30 30 0 0 0 30 30h100a30 30 0 0 0 30 -30V70a30 30 0 0 0 -30 -30H70z";
// What Add stores: the icon moved and scaled with arcs converted to cubics.
const PICKER_ADD = transformPath(PICKER_ICON, "T500,300s10,10");

describe("the pickers' rounded rectangle path", () => {
  it("is recognised in every form it is stored in", () => {
    expect(PICKER_ADD).toContain("C");
    expect(PICKER_ADD).not.toContain("A");
    for (const d of [PICKER_ICON, PICKER_TOOLBAR, PICKER_ADD, transformPath(PICKER_ICON, "s3.5,3.5")]) {
      expect(isPickerRoundedRect(d)).toBe(true);
      expect(resolveShapePath(d, d)).toBe(getShape("roundedrectangle"));
      expect(resolveShapePath(d)).toBe(getShape("roundedrectangle"));
      expect(resolveShapePath(undefined, d)).toBe(getShape("roundedrectangle"));
    }
  });

  it("leaves every other outline alone", () => {
    const others = [
      "M3 3h18v18H3z", // the picker's rectangle
      "M 3 12 a 9.4 9.4 90 1 1 18.8 0 a 9.4 9.4 90 1 1 -18.8 0", // circle
      "M12 4.922L4.197 19h15.606L12 4.922z", // triangle
      "M 30 0 H 170 Q 200 0 200 30 V 30 Q 200 60 170 60 H 30 Q 0 60 0 30 V 30 Q 0 0 30 0 Z", // a pill
      "M 12 0 H 148 Q 160 0 160 12 V 56 Q 160 68 148 68 H 12 Q 0 68 0 56 V 12 Q 0 0 12 0 Z", // a workshop card (12px on 160 x 68)
      "M7 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10", // an open, partial outline
      "M7 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7z M30 30h5v5h-5z", // two outlines
      "M 10 0 L 20 0", // a line
    ];
    for (const d of others) {
      expect(isPickerRoundedRect(d)).toBe(false);
      expect(resolveShapePath(d, d)?.pathAt).toBeUndefined();
    }
  });

  for (const [label, stored] of [["the toolbar's", PICKER_TOOLBAR], ["Add's", PICKER_ADD]] as const) {
    it(`draws ${label} rounded rectangle with exact corners at every size, resized and on reload`, async () => {
      // A note saved at 160 x 160 and later stretched (the stored path never changes).
      const node = await note(160, 160, { shape: stored, vectorPath: stored });
      for (const [w, h] of SIZES) {
        node.setSize(w, h);
        const { nested, d } = drawn(node);
        expect(nested.getAttribute("viewBox")).toBe(`0 0 ${w} ${h}`);
        expect(d).toBe(roundedRectPath(w, h));
        for (const a of arcs(d)) expect([a.rx, a.ry]).toEqual([Math.min(10, w / 2, h / 2), Math.min(10, w / 2, h / 2)]);
      }
      // Drawn fresh at a wide size (a reload, another viewer, an export of the canvas).
      const wide = await note(581, 281, { shape: stored, vectorPath: stored });
      expect(drawn(wide).d).toBe(roundedRectPath(581, 281));
      // The person's choice stays their own path (moved to its origin, as every raw path is), not
      // swapped for another shape: only how its corners are drawn changes.
      for (const kept of [wide.options.vectorPath!, wide.options.shape!]) {
        expect(kept).not.toBe("roundedrectangle");
        expect(isPickerRoundedRect(kept)).toBe(true);
      }
    });
  }

  it("keeps exact corners when the toolbar sends its path as a shape change", async () => {
    const node = await note(581, 281, { shape: "rectangle" });
    node.setShape(PICKER_TOOLBAR, PICKER_TOOLBAR);
    expect(drawn(node).d).toBe(roundedRectPath(581, 281));
    node.setSize(900, 120);
    expect(drawn(node).d).toBe(roundedRectPath(900, 120));
  });

  it("draws it with even corners in the minimap", () => {
    const layer = SVG().addTo(document.body).size(200, 200);
    const fake = { options: { shape: PICKER_TOOLBAR, vectorPath: PICKER_TOOLBAR, width: 732, height: 76 } } as any;
    const el = (BirdsEye.prototype as any).drawShape.call({}, layer, fake, 0, 0, 73.2, 7.6);
    const nums = (el.attr("d") as string).match(/-?[\d.]+/g)!.map(Number);
    expect(nums[0]).toBeCloseTo(1, 3);
    expect(nums[1]).toBeCloseTo(0, 3);
  });
});
