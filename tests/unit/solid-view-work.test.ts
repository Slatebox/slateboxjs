// What the 3D view gives a graphics card to do, counted as work (triangles, pixels, uploads) and never as time, on the
// real scene with only the card left out. tests/harness/solid-view/speed.mjs says what it comes to on slow devices.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EDGE, EDGE_SIZE, makeShape } from "../../src/solid/view/shape";
import type { Item } from "../../src/solid/view/scene";
import { FLAT } from "../../src/solid/view/camera";
import { lookOf } from "../../src/solid/view/look";

vi.mock("three", async (original) => ({
  ...(await original<typeof import("three")>()),
  WebGLRenderer: class {
    shadowMap = {}; capabilities = { getMaxAnisotropy: () => 1 }; drawn = 0; size = [0, 0]; ratio = 1;
    setClearColor() {} setPixelRatio(ratio: number) { this.ratio = ratio; } setSize(width: number, height: number) { this.size = [width, height]; }
    sent = 0; getContext() { return { flush: () => { this.sent = this.made.length; } }; } render() { this.drawn++; } made: unknown[] = []; never = false; tells = true; asked = 0; extensions = { has: (name: string) => name === "KHR_parallel_shader_compile" && this.tells }; compile(mesh: unknown) { this.made.push(mesh); } async compileAsync(mesh: unknown) { this.asked++; this.made.push(mesh); if (this.never) await new Promise(() => {}); } dispose() {} forceContextLoss() {}
  },
}));
let card = "";
const { SolidScene } = await import("../../src/solid/view/scene");
beforeEach(() => { card = "A graphics card"; vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({ getExtension: () => null, getParameter: () => card } as any); });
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
  it("has a hole that is deep for its width dark inside, and no other wall", () => {
    // A ring: 10 by 10, 10 tall, with a hole of `w` by `w`.
    const ring = (w: number, deep = true) => {
      const square = (a: number, z: number) => [5 - a, 5 - a, z, 5 + a, 5 - a, z, 5 + a, 5 + a, z, 5 - a, 5 + a, z], h = w / 2, tri: number[] = [];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        tri.push(i, j, 4 + j, i, 4 + j, 4 + i, 12 + i, 12 + j, 8 + j, 12 + i, 8 + j, 8 + i, 4 + i, 4 + j, 12 + j, 4 + i, 12 + j, 12 + i, j, i, 8 + i, j, 8 + i, 8 + j);
      }
      return makeShape(`ring ${w}`, { positions: new Float32Array([...square(5, 0), ...square(5, 10), ...square(h, 0), ...square(h, 10)]), top: [0, 0], indices: new Uint32Array(tri), edges: new Uint32Array([0, 4, 1, 5, 2, 6, 3, 7, 8, 12, 9, 13, 10, 14, 11, 15]) } as any, deep);
    };
    const lit = (shape: ReturnType<typeof ring>, inside: boolean) => Array.from({ length: shape.normals.length / 4 }, (_, i) => i).filter((i) => !shape.normals[4 * i + 2] && (Math.abs(shape.positions[3 * i] - 5) < 4.9) === inside).map((i) => shape.normals[4 * i + 3]);
    const narrow = lit(ring(1), true);
    expect(narrow.length).toBeGreaterThan(0);
    const rims = (shape: ReturnType<typeof ring>) => Array.from({ length: shape.edges.length / EDGE_SIZE }, (_, i) => shape.edges[i * EDGE_SIZE + 8]).filter((kind) => kind === EDGE.rim).length;
    expect([rims(ring(1)), rims(ring(9.6)), rims(ring(1, false))]).toEqual([4, 8, 8]);
    expect(Math.max(...narrow)).toBeLessThan(0);
    expect(Math.min(...narrow)).toBeGreaterThan(-32);
    expect(Math.min(...lit(ring(1), false), ...lit(ring(9.6), false), ...lit(ring(1, false), true), ...lit(ring(9.6), true))).toBe(0);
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
    const worn = scene.strips([0, 0, 0], [1, 0, 0], [0, 0, 0, 0]);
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
  it("draws in software without instances, each of which is a draw of its own there, and as many triangles", () => {
    const of = () => { const scene = new SolidScene({ shadows: 0 }), border = { color: [0, 0, 0], opacity: 1, inside: 1, outside: 1 }; scene.setItems([item({ border }), item({ border })]); return scene; };
    const instances = ({ edges, border }: InstanceType<typeof SolidScene>) => [edges, border].map(({ geometry }) => (geometry as { instanceCount?: number }).instanceCount ?? 1);
    const chip = of();
    card = "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)))";
    const none = of();
    expect(instances(chip)).toEqual([16, 8]);
    expect(instances(none)).toEqual([1, 1]);
    expect(triangles(none)).toEqual(triangles(chip));
    // The same edge at each corner of its square as the instance has.
    for (const name of ["a", "b", "out4"]) {
      const { array, itemSize } = chip.edges.geometry.getAttribute(name), corners = none.edges.geometry.getAttribute(name).array;
      for (let i = 0; i < 16 * 4; i++) expect([...corners.slice(i * itemSize, (i + 1) * itemSize)]).toEqual([...array.slice(Math.floor(i / 4) * itemSize, (Math.floor(i / 4) + 1) * itemSize)]);
    }
    expect([...none.edges.geometry.index!.array.slice(0, 12)]).toEqual([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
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

describe("a sheet of words on the graphics card", () => {
  it("is another picture there only when the sheet has grown", () => {
    const scene = new SolidScene({ shadows: 0 }), canvas = document.createElement("canvas"), sent = () => { scene.sheet("uWordSheet", canvas); return scene.u.uWordSheet.value; };
    canvas.height = 256;
    const first = sent(), gone = vi.fn();
    first.addEventListener("dispose", gone);
    expect(sent()).toBe(first);
    expect(gone).not.toHaveBeenCalled();
    canvas.height = 512;
    expect(sent()).not.toBe(first);
    expect(gone).toHaveBeenCalledTimes(1);
  });
  it("makes its programs before the first frame, and keeps them from the first frame to the last", () => {
    // Without a shadow every lit thing has other programs, and making those holds up the move it happens in.
    const scene = new SolidScene({ shadows: 512 }), reach = { min: [0, 0, 0], max: [100, 100, 10] } as any, at = { x: 50, y: 50, z: 0, half: 60, turn: 0, tilt: 0, lens: 0, rise: 1, light: 1, spread: 0 };
    scene.setLook({ key: [0.3, 0.4, 0.9], wall: [1, 1], foot: 1, pocket: 1, hem: 1, shade: [0, 0, 0], rim: [0, 0], shadow: 1, floorShadow: 1 } as any);
    scene.setItems([item()]);
    // Before the first frame, those of what is seen and no others: nothing here is see-through.
    void scene.ready({ ...at }, reach);
    expect((scene.renderer as any).made).toEqual([scene.floor, scene.solid, scene.hem, scene.edges]);
    expect((scene.renderer as any).drawn).toBe(0);
    const lit = [1, 0, 0.5].map((light) => { scene.draw({ ...at, light }, reach, 1); return [scene.sun.castShadow, scene.floor.visible]; });
    expect(lit).toEqual([[true, true], [true, false], [true, true]]);
  });
  it("makes the one for notes that lie over others as high as they are at once where there are some, and else once the slate has risen", async () => {
    vi.useFakeTimers();
    try {
      const camera = { ...FLAT, light: 1 }, reach = { min: [0, 0, 0] as [number, number, number], max: [1, 1, 1] as [number, number, number] }, depth = (made: any[]) => made.filter((mesh) => mesh.renderOrder === 0.5).length;
      for (const [items, at] of [[[item()], 0], [[item({ under: true, front: 0 }), item({ over: true, front: 1 })], 1]] as const) {
        const scene = new SolidScene({ shadows: 0 }), renderer = scene.renderer as any;
        scene.setLook(lookOf("everyday", false));
        scene.setItems([...items]);
        await scene.ready(camera, reach);
        expect(depth(renderer.made)).toBe(at);
        scene.draw(camera, reach, 1);
        // One frame in one go, or in two: what is under, then what is over.
        expect([renderer.drawn, scene.frames]).toEqual([at + 1, 1]);
        await vi.advanceTimersByTimeAsync(1100);
        expect(depth(renderer.made)).toBe(1);
        expect([scene.solid.visible, scene.hem.visible, scene.edges.visible, (scene.solid.material as any).depthWrite]).toEqual([true, true, true, true]);
      }
    } finally { vi.useRealTimers(); }
  });
  // (three writes "KHR_parallel_shader_compile extension not supported" into the host's console when it is asked all the same)
  it("does not ask a browser when they are made that cannot say it, as one without a graphics card", async () => {
    const scene = new SolidScene({ shadows: 0 }), renderer = scene.renderer as any;
    renderer.tells = false;
    await scene.programs([scene.solid, scene.floor]);
    expect(renderer.made).toEqual([scene.solid, scene.floor]);
    expect([renderer.asked, renderer.sent]).toEqual([0, 2]);
    renderer.tells = true;
    await scene.programs([scene.solid]);
    expect(renderer.asked).toBe(1);
  });

  it("sends the programs off as it asks for them, and does not wait long for a driver that never answers", async () => {
    vi.useFakeTimers();
    try {
      const scene = new SolidScene({ shadows: 0 }), renderer = scene.renderer as any, camera = { ...FLAT, light: 1 }, reach = { min: [0, 0, 0] as [number, number, number], max: [1, 1, 1] as [number, number, number] };
      scene.setLook(lookOf("everyday", false));
      scene.setItems([item()]);
      renderer.never = true;
      let ready = false;
      void scene.ready(camera, reach).then(() => { ready = true; });
      // All of them, before anybody waits: nothing else on a quiet page would send them.
      expect(renderer.made.length).toBeGreaterThan(1);
      expect(renderer.sent).toBe(renderer.made.length);
      await vi.advanceTimersByTimeAsync(990);
      expect(ready).toBe(false);
      await vi.advanceTimersByTimeAsync(20);
      expect(ready).toBe(true);
    } finally { vi.useRealTimers(); }
  });
});
