// What the 3D view gives a graphics card to do, counted as work (triangles, pixels, uploads) and never as time, on the
// real scene with only the card left out. tests/harness/solid-view/speed.mjs says what it comes to on slow devices.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EDGE, EDGE_SIZE, makeShape } from "../../src/solid/view/shape";
import type { Item } from "../../src/solid/view/scene";

vi.mock("three", async (original) => ({
  ...(await original<typeof import("three")>()),
  WebGLRenderer: class {
    shadowMap = {}; capabilities = { getMaxAnisotropy: () => 1 }; drawn = 0; size = [0, 0]; ratio = 1;
    setClearColor() {} setPixelRatio(ratio: number) { this.ratio = ratio; } setSize(width: number, height: number) { this.size = [width, height]; }
    getContext() { return {}; } render() { this.drawn++; } dispose() {} forceContextLoss() {}
  },
}));
const { SolidScene } = await import("../../src/solid/view/scene");
beforeEach(() => { vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({} as any); });
afterEach(() => { vi.restoreAllMocks(); });

/** A block of 1 by 1 by 1: four rims, four corners and four feet. */
const block = makeShape("block", {
  positions: new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1]), top: [0, 0],
  indices: new Uint32Array([4, 5, 6, 4, 6, 7, 0, 2, 1, 0, 3, 2, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7]),
  edges: new Uint32Array([4, 5, 5, 6, 6, 7, 7, 4, 0, 1, 1, 2, 2, 3, 3, 0, 0, 4, 1, 5, 2, 6, 3, 7]),
} as any);
const item = (more: Partial<Item> = {}): Item => ({ shape: block, at: [0, 0, 0], tall: 1, color: [1, 1, 1], alpha: 1, mark: null, marked: 0, border: null, fill: null, ...more });
/** Triangles in a frame, for the meshes that are drawn. */
const triangles = (scene: InstanceType<typeof SolidScene>) => Object.fromEntries((["solid", "hem", "edges", "border"] as const).map((name) => {
  const { visible, geometry } = scene[name], times = (geometry as { instanceCount?: number }).instanceCount;
  return [name, visible ? ((geometry.index?.count ?? 0) / 3) * (times ?? 1) : 0];
}));

describe("the triangles of a frame", () => {
  it("has the four kinds of edge a block has", () => {
    const kinds = Array.from({ length: block.edges.length / EDGE_SIZE }, (_, i) => block.edges[i * EDGE_SIZE + 8]);
    expect([EDGE.rim, EDGE.corner, EDGE.foot].map((kind) => kinds.filter((k) => k === kind).length)).toEqual([4, 4, 4]);
  });
  it("leaves out the edges nobody can see: a part's feet until it is chosen, and all but rims for borders", () => {
    const scene = new SolidScene({ shadows: 0 }), border = { color: [0, 0, 0], opacity: 1, inside: 1, outside: 1 };
    const items = Array.from({ length: 100 }, () => item({ border }));
    scene.setItems(items);
    // Two triangles to an edge. All twelve edges of each went to both: 4,800.
    expect(triangles(scene)).toEqual({ solid: 1200, hem: 800, edges: 1600, border: 800 });
    // Pointed at is not chosen.
    items[3] = item({ border, mark: [1, 0, 0], marked: 0.5 });
    scene.moveItems(items);
    expect(triangles(scene).edges).toBe(1600);
    items[3] = item({ border, mark: [1, 0, 0], marked: 1 });
    scene.moveItems(items);
    expect(triangles(scene).edges).toBe(2400);
    scene.moveItems(items.map(() => item()));
    expect(triangles(scene)).toEqual({ solid: 1200, hem: 800, edges: 1600, border: 0 });
  });
  it("leaves a talk's bodies their edges, whatever is chosen, until the parts are set again", () => {
    const scene = new SolidScene({ shadows: 0 }), border = { color: [0, 0, 0], opacity: 1, inside: 1, outside: 1 }, items = [item({ border }), item()];
    scene.setItems(items);
    const own = [scene.edges.geometry, scene.border.geometry], freed: unknown[] = [];
    for (const each of own) each.addEventListener("dispose", () => freed.push(each));
    const worn = scene.edges.geometry.clone();
    let gone = 0;
    worn.addEventListener("dispose", () => gone++);
    // As solid-bodies.ts does it: one strip for all three.
    scene.swap([scene.edges, scene.glassEdges, scene.border], worn);
    expect(freed).toEqual(own);
    scene.moveItems();
    scene.moveItems([item({ border, mark: [1, 0, 0], marked: 1 }), item()]);
    scene.moveItems(items);
    expect([scene.edges.geometry, scene.glassEdges.geometry, scene.border.geometry].every((each) => each === worn)).toBe(true);
    expect(gone).toBe(0);
    scene.setItems(items);
    expect([scene.edges.geometry, scene.glassEdges.geometry, scene.border.geometry].some((each) => each === worn)).toBe(false);
    expect(triangles(scene)).toMatchObject({ edges: 32, border: 16 });
  });
  it("sends no edges again for a move", () => {
    const scene = new SolidScene({ shadows: 0 });
    scene.setItems([item(), item()]);
    const { edges, border } = scene, sent = [edges.geometry, border.geometry];
    scene.moveItems([item({ at: [5, 0, 0] }), item()]);
    expect([edges.geometry, border.geometry]).toEqual(sent);
    expect(edges.geometry).toBe(sent[0]);
  });
});
