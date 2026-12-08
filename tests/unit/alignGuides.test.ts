import { describe, expect, it } from "vitest";
import {
  GUIDE_TOLERANCE_PX,
  buildGuideIndex,
  end,
  guideLines,
  hide,
  nearestStop,
  place,
  rotatedBox,
  snapBox,
} from "../../src/core/alignGuides";

// Alignment guides while notes are dragged (core/alignGuides.ts): the candidate stops, the snap in screen pixels at any
// zoom, rotated notes by their bounding boxes, a selection moved as one box, and the drawing (local only, gone on end).

const box = (x: number, y: number, w: number, h: number) => rotatedBox(x, y, w, h);

describe("candidate stops", () => {
  it("indexes every box's start, center and end on each axis, sorted", () => {
    const index = buildGuideIndex([box(300, 0, 100, 50), box(0, 200, 40, 20)]);
    expect(Array.from(index.x.v)).toEqual([0, 20, 40, 300, 350, 400]);
    expect(Array.from(index.x.box)).toEqual([1, 1, 1, 0, 0, 0]);
    expect(Array.from(index.y.v)).toEqual([0, 25, 50, 200, 210, 220]);
  });

  it("finds the nearest stop strictly within the tolerance, by binary search", () => {
    const index = buildGuideIndex([box(100, 100, 100, 60)]); // x stops 100, 150, 200
    expect(nearestStop(index.x, [104], 6)).toBe(-4);
    expect(nearestStop(index.x, [97, 152], 6)).toBe(-2); // 152 → 150 beats 97 → 100
    expect(nearestStop(index.x, [97, 153], 6)).toBe(3); // a tie keeps the first found
    expect(nearestStop(index.x, [106], 6)).toBeNull(); // exactly at the tolerance is out
    expect(nearestStop(index.x, [500], 6)).toBeNull();
  });

  it("scales to a big slate: a thousand boxes, one search per moving value", () => {
    const boxes = Array.from({ length: 1000 }, (_, i) => box((i % 40) * 137, Math.floor(i / 40) * 91, 120, 60));
    const index = buildGuideIndex(boxes);
    expect(index.x.v.length).toBe(3000);
    for (let i = 1; i < index.x.v.length; i++) expect(index.x.v[i]).toBeGreaterThanOrEqual(index.x.v[i - 1]);
    // 137 * 7 = 959: a left edge at 962 is 3 away.
    expect(nearestStop(index.x, [962], 4)).toBe(-3);
  });
});

describe("rotated notes", () => {
  it("measures a rotated note by its bounding box", () => {
    const r = rotatedBox(0, 0, 100, 40, 90);
    expect(r.l).toBeCloseTo(30);
    expect(r.r).toBeCloseTo(70);
    expect(r.t).toBeCloseTo(-30);
    expect(r.b).toBeCloseTo(70);
    const d = rotatedBox(0, 0, 100, 100, 45);
    expect(d.r - d.l).toBeCloseTo(100 * Math.SQRT2);
    expect((d.l + d.r) / 2).toBeCloseTo(50);
  });

  it("snaps to a rotated neighbor's bounding edge, not its unrotated one", () => {
    const index = buildGuideIndex([rotatedBox(0, 0, 100, 40, 90)]); // spans x 30..70
    const s = snapBox(index, box(73, 300, 50, 50), 6); // left edge 73 → 70
    expect(s.snappedX).toBe(true);
    expect(s.dx).toBeCloseTo(-3);
  });
});

describe("guide lines", () => {
  it("draws one line per aligned value, from the box to the farthest note it lines up with", () => {
    const index = buildGuideIndex([box(100, 0, 100, 50), box(100, 500, 60, 40)]);
    const lines = guideLines(index, box(100, 200, 80, 40), 0.01);
    // Left edges at x 100: one vertical line spanning y 0..540.
    expect(lines).toContainEqual({ x1: 100, y1: 0, x2: 100, y2: 540 });
    expect(lines.filter((l) => l.x1 === l.x2)).toHaveLength(1);
  });

  it("draws nothing when nothing lines up", () => {
    const index = buildGuideIndex([box(0, 0, 10, 10)]);
    expect(guideLines(index, box(500, 500, 10, 10), 0.01)).toEqual([]);
  });
});

/** A slate with an SVG stand-in that records the guide lines drawn. */
function harness(opts: { zoom?: number; snapToObjects?: boolean; readOnly?: boolean; presenting?: boolean; alignmentGuides?: boolean; grid?: number; others?: any[]; bg?: string } = {}) {
  const drawn: any[] = [];
  let removed = 0;
  const group: any = {
    attr: () => group,
    front: () => group,
    line: () => {
      const el: any = { a: {} as Record<string, any> };
      el.attr = (k: any, v?: any) => {
        if (typeof k === "string") el.a[k] = v;
        else Object.assign(el.a, k);
        return el;
      };
      drawn.push(el);
      return el;
    },
    remove: () => {
      removed++;
    },
  };
  const others = (opts.others ?? []).map((o) => ({ options: o }));
  const slate: any = {
    options: {
      viewPort: { snapToObjects: opts.snapToObjects ?? true, alignmentGuides: opts.alignmentGuides },
      containerStyle: { backgroundColor: opts.bg ?? "#ffffff" },
    },
    grid: opts.grid ? { snapPoint: (x: number, y: number) => ({ x: Math.round(x / opts.grid!) * opts.grid!, y: Math.round(y / opts.grid!) * opts.grid! }) } : undefined,
    getZoom: () => opts.zoom ?? 1,
    isReadOnly: () => !!opts.readOnly,
    presentation: { isPresenting: () => !!opts.presenting },
    canvas: { group: () => group, viewbox: () => ({ x: -2000, y: -2000, width: 4000, height: 4000 }) },
    nodes: { allNodes: others },
  };
  const node: any = { slate, options: { x: 0, y: 300, width: 80, height: 40 }, preDragPosition: { x: 0, y: 300 }, _groupDragSiblings: [] };
  slate.nodes.allNodes.push(node);
  const visible = () => drawn.filter((el) => el.a.display !== "none");
  return { slate, node, drawn, visible, removed: () => removed };
}

describe("a drag with the guides", () => {
  it("snaps within six screen pixels at 100%, and draws the guide", () => {
    const h = harness({ others: [{ x: 100, y: 0, width: 100, height: 50 }] });
    const at = place(h.node, 105, 300); // left 105 is 5 px from 100
    expect(at).toEqual({ x: 100, y: 300 });
    expect(h.visible()).toHaveLength(1);
    expect(h.visible()[0].a).toMatchObject({ x1: 100, x2: 100, y1: 0, y2: 340, "stroke-width": 1 });
    end(h.node);
    expect(h.removed()).toBe(1);
  });

  it("the tolerance is in screen pixels: at 4x zoom, 5 world units (20 px) is too far; 1 unit (4 px) snaps", () => {
    const h = harness({ zoom: 4, others: [{ x: 100, y: 0, width: 100, height: 50 }] });
    expect(place(h.node, 105, 300)).toEqual({ x: 105, y: 300 });
    expect(h.visible()).toHaveLength(0);
    expect(place(h.node, 101, 300)).toEqual({ x: 100, y: 300 });
    // A line one screen pixel wide, dashed 4 and 3 screen pixels, whatever the zoom.
    expect(h.visible()[0].a["stroke-width"]).toBe(0.25);
    expect(h.visible()[0].a["stroke-dasharray"]).toBe("1 0.75");
    end(h.node);
  });

  it("at 25% zoom, 20 world units (5 px) still snaps", () => {
    const h = harness({ zoom: 0.25, others: [{ x: 100, y: 0, width: 300, height: 50 }] });
    expect(place(h.node, 120, 300)).toEqual({ x: 100, y: 300 });
    // 4 world units at 25% is one screen pixel.
    expect(h.visible()[0].a["stroke-width"]).toBe(4);
    end(h.node);
    expect(GUIDE_TOLERANCE_PX).toBe(6);
  });

  it("moves a selection as one box: the group's right edge lines up", () => {
    const h = harness({ others: [{ x: 400, y: 0, width: 100, height: 50 }] });
    const sib = { node: { options: { x: 200, y: 300, width: 100, height: 40 } }, x: 200, y: 300 };
    h.node._groupDragSiblings = [sib];
    h.slate.nodes.allNodes.push(sib.node);
    // The group spans x 0..300 from the dragged note's x; at x 197 its right edge is 497, 3 from 500.
    expect(place(h.node, 197, 300)).toEqual({ x: 200, y: 300 });
    // The sibling is moving too: it is never a candidate (else the group would snap to itself).
    const lines = h.visible().map((el) => el.a.x1);
    expect(lines).toContain(500);
    end(h.node);
  });

  it("a guide within reach wins over the grid on its axis; the other axis takes the grid", () => {
    const h = harness({ grid: 20, others: [{ x: 103, y: 0, width: 100, height: 50 }] });
    expect(place(h.node, 105, 307)).toEqual({ x: 103, y: 300 });
    end(h.node);
    const far = harness({ grid: 20, others: [{ x: 500, y: 0, width: 100, height: 50 }] });
    expect(place(far.node, 105, 307)).toEqual({ x: 100, y: 300 });
    end(far.node);
  });

  it("Alt holds the snap and the guides off for that move", () => {
    const h = harness({ others: [{ x: 100, y: 0, width: 100, height: 50 }] });
    expect(place(h.node, 105, 300, { detail: { event: { altKey: true } } })).toEqual({ x: 105, y: 300 });
    expect(h.visible()).toHaveLength(0);
    expect(place(h.node, 105, 300, { detail: { event: { altKey: false } } })).toEqual({ x: 100, y: 300 });
    expect(h.visible()).toHaveLength(1);
    end(h.node);
  });

  it("a finger gets a wider reach (10 px)", () => {
    const h = harness({ others: [{ x: 100, y: 0, width: 300, height: 50 }] });
    expect(place(h.node, 108, 300, { detail: { event: { type: "touchmove" } } })).toEqual({ x: 100, y: 300 });
    end(h.node);
    // A mouse 8 px off does not snap.
    expect(place(h.node, 108, 300)).toEqual({ x: 108, y: 300 });
    end(h.node);
  });

  it("with snap to objects off, it does not snap, but the guide still shows within reach, on the other note's line", () => {
    // A wide neighbor (stops 100, 250, 400), so only the left edges come near each other.
    const h = harness({ snapToObjects: false, others: [{ x: 100, y: 0, width: 300, height: 50 }] });
    expect(place(h.node, 105, 300)).toEqual({ x: 105, y: 300 });
    expect(h.visible()).toHaveLength(1);
    expect(h.visible()[0].a).toMatchObject({ x1: 100, x2: 100, y1: 0, y2: 340 });
    expect(place(h.node, 100, 300)).toEqual({ x: 100, y: 300 });
    expect(h.visible()).toHaveLength(1);
    // Out of reach (8 px with a mouse): no guide.
    expect(place(h.node, 108, 300)).toEqual({ x: 108, y: 300 });
    expect(h.visible()).toHaveLength(0);
    end(h.node);
  });

  it("with snap to objects off at 50% zoom, a note that can only land on odd x still shows the even-x guide", () => {
    // Each screen pixel is 2 world units here, so the note never lands exactly on 100: the guide must not need it to.
    const h = harness({ zoom: 0.5, snapToObjects: false, others: [{ x: 100, y: 0, width: 300, height: 50 }] });
    for (const x of [105, 103, 101, 99, 97]) {
      expect(place(h.node, x, 300)).toEqual({ x, y: 300 });
      expect(h.visible().some((el) => el.a.x1 === 100 && el.a.x2 === 100)).toBe(true);
    }
    end(h.node);
  });

  it("draws nothing on a view-only slate, in a presentation, or when the host turns the guides off", () => {
    for (const o of [{ readOnly: true }, { presenting: true }, { alignmentGuides: false }]) {
      const h = harness({ ...o, others: [{ x: 100, y: 0, width: 100, height: 50 }] });
      expect(place(h.node, 105, 300)).toEqual({ x: 105, y: 300 });
      expect(h.drawn).toHaveLength(0);
      end(h.node);
    }
  });

  it("ignores notes far outside the view", () => {
    const h = harness({ others: [{ x: 100, y: 90000, width: 100, height: 50 }] });
    expect(place(h.node, 105, 300)).toEqual({ x: 105, y: 300 });
    end(h.node);
  });

  it("reuses its lines (at most six), hides them within the click slop, and measures again on the next drag", () => {
    const h = harness({ others: [{ x: 0, y: 300, width: 80, height: 40 }] });
    place(h.node, 2, 302); // every edge and center lines up: three vertical, three horizontal
    expect(h.visible()).toHaveLength(6);
    place(h.node, 3, 301);
    expect(h.drawn).toHaveLength(6);
    hide(h.node);
    expect(h.visible()).toHaveLength(0);
    end(h.node);
    // The neighbor moved between drags: the next drag sees where it is now.
    h.slate.nodes.allNodes[0].options.x = 300;
    expect(place(h.node, 2, 302)).toEqual({ x: 2, y: 300 });
    end(h.node);
  });

  it("is never saved or broadcast: it only draws (no slate events touched)", () => {
    const h = harness({ others: [{ x: 100, y: 0, width: 100, height: 50 }] });
    const calls: string[] = [];
    h.slate.broadcast = (name: string) => calls.push(name);
    h.slate.collab = { send: () => calls.push("collab") };
    place(h.node, 105, 300);
    end(h.node);
    expect(calls).toEqual([]);
  });
});
