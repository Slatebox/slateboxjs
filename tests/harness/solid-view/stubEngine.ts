/**
 * A stand-in for the engine behind the 3D view (src/solid/types.ts SolidEngine), for its tests and its page. It meshes a
 * model plainly (flat walls, earcut caps, pockets; no crossing cuts) and answers with what changed, as the real one
 * does. The model is a fixture's own expected one, or `simpleModel`: a small resolver for boxes, rounded boxes, circles,
 * ovals and diamonds, so that a page can be edited. Never shipped.
 */
import earcut from "earcut";
import { flattenLoop, loopArea, loopBounds, pointAt, reverseLoop } from "../../../src/solid/geom";
import { slateLineLayout } from "../../../src/core/slateLines";
import { notePos } from "../../../src/core/notePos";
import { solidLayers } from "../../../src/solid/layers";
import { cssColor } from "../../../src/solid/view/look";
import type { Cut, Loop, P, Region, Seg, Solid, SolidBuild, SolidEngine, SolidLine, SolidModel, StoredSlate, ViewPart } from "../../../src/solid/types";

type Mesh = NonNullable<ViewPart["mesh"]>;

/** Where a loop turns a sharp corner: only there is a wall's edge drawn. */
function corners(loop: Loop, count: number, tolerance: number): boolean[] {
  const flat = loop.map((seg) => flattenLoop([seg], tolerance).length), sharp = new Array(count).fill(false);
  let at = 0;
  loop.forEach((seg, i) => {
    const before = loop[(i + loop.length - 1) % loop.length], a = pointAt(before, 0.999), b = seg.a, c = pointAt(seg, 0.001);
    const turn = Math.abs(Math.atan2((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])));
    sharp[at] = turn > 0.35;
    at += flat[i];
  });
  return sharp;
}

export function meshSolid(solid: Solid, tolerance = 0.1): { origin: [number, number, number]; mesh: Mesh } {
  const box = loopBounds(solid.regions.map((r) => r.outer))!, origin: [number, number, number] = [box.min[0], box.min[1], solid.base], h = solid.thickness;
  const positions: number[] = [], indices: number[] = [], edges: number[] = [], bottoms: number[] = [];
  const ring = (points: P[], z: number) => points.map(([x, y]) => positions.push(x - origin[0], y - origin[1], z) / 3 - 1);
  const cap = (loops: number[][], up: boolean, to: number[]) => {
    const flat: number[] = [], holes: number[] = [], ids = loops.flat();
    loops.forEach((loop, i) => { if (i) holes.push(flat.length / 2); for (const v of loop) flat.push(positions[3 * v], positions[3 * v + 1]); });
    const found = earcut(flat, holes);
    for (let i = 0; i < found.length; i += 3) {
      const [a, b, c] = [ids[found[i]], ids[found[i + 1]], ids[found[i + 2]]];
      const turn = (positions[3 * b] - positions[3 * a]) * (positions[3 * c + 1] - positions[3 * a + 1]) - (positions[3 * b + 1] - positions[3 * a + 1]) * (positions[3 * c] - positions[3 * a]);
      if (turn > 0 === up) to.push(a, b, c); else to.push(a, c, b);
    }
  };
  const loopEdges = (loop: number[]) => loop.forEach((v, i) => edges.push(v, loop[(i + 1) % loop.length]));
  const walls: number[] = [], floors: number[] = [];
  /** Walls from a lower ring to an upper one; the loop runs with the part on its left. */
  const wall = (low: number[], high: number[], sharp: boolean[]) => low.forEach((v, i) => {
    const j = (i + 1) % low.length;
    walls.push(v, low[j], high[j], v, high[j], high[i]);
    if (sharp[i]) edges.push(v, high[i]);
  });
  for (const region of solid.regions) {
    const tops: number[][] = [], lows: number[][] = [];
    for (const loop of [region.outer, ...region.holes]) {
      const points = flattenLoop(loop, tolerance), low = ring(points, 0), high = ring(points, h);
      wall(low, high, corners(loop, points.length, tolerance));
      lows.push(low); tops.push(high); loopEdges(low); loopEdges(high);
    }
    for (const pocket of solid.pockets) {
      const loop = reverseLoop(pocket.region.outer), points = flattenLoop(loop, tolerance), low = ring(points, h - pocket.depth), high = ring(points, h);
      wall(low, high, corners(loop, points.length, tolerance));
      tops.push(high); cap([[...low].reverse()], true, floors); loopEdges(low); loopEdges(high);
    }
    cap(tops, true, indices);
    cap(lows, false, bottoms);
  }
  const top = indices.length;
  indices.push(...floors, ...walls, ...bottoms);
  return { origin, mesh: { positions: new Float32Array(positions), indices: new Uint32Array(indices), edges: new Uint32Array(edges), top: [0, top] } };
}

const text = (n: number) => String(Math.round(n * 1000) / 1000);

export function partOf(solid: Solid): ViewPart {
  const { origin, mesh } = meshSolid(solid);
  const shape = `${text(solid.thickness)}|${Array.from(mesh.positions, text).join()}`;
  const { id, noteIds, groupId, name, color, base, thickness, auto, restsOn, over, body, keeps } = solid;
  return { id, noteIds, groupId, name, color, base, thickness, auto, restsOn, ...(over && { over }), ...(keeps?.why === "hole" && { holed: true }), ...(body && { body: { kind: body.kind, chosen: body.chosen, flat: body.flat, form: body.form, area: body.area, outline: body.outline.map(({ outer }) => flattenLoop(outer, 0.25).map(([x, y]): [number, number] => [x - origin[0], y - origin[1]])) } }), origin, shape, mesh };
}

export interface StubEngine extends SolidEngine { builds: number }

export function createStubEngine(resolve: (slate: StoredSlate) => SolidModel, { delay = 0 } = {}): StubEngine {
  let rev = 0, before = new Map<string, ViewPart>();
  const none = async (): Promise<never> => { throw new Error("The stand-in engine only builds."); };
  const engine: StubEngine = {
    builds: 0,
    async build({ slate }) {
      const mine = ++rev, model = resolve(slate);
      engine.builds++;
      const parts = model.solids.map(partOf), now = new Map(parts.map((p) => [p.id, p])), sent: ViewPart[] = [];
      for (const part of parts) {
        const old = before.get(part.id), { mesh, ...rest } = part, same = old?.shape === part.shape;
        if (old && same && JSON.stringify({ ...old, mesh: 0 }) === JSON.stringify({ ...rest, mesh: 0 })) continue;
        sent.push(same ? rest : part);
      }
      const removed = [...before.keys()].filter((id) => !now.has(id));
      before = now;
      if (delay) await new Promise((done) => setTimeout(done, delay));
      const { cuts, flats, lines, issues, space, bounds } = model;
      return { rev: mine, parts: sent, removed, cuts, flats, lines, layers: solidLayers(model), issues, space, bounds } satisfies SolidBuild;
    },
    check: none, write: none, picture: none, destroy() { before = new Map(); },
  };
  return engine;
}

// ─── A small resolver ────────────────────────────────────────────────

const L = (a: P, b: P): Seg => ({ k: "L", a, b });

function outline(o: Record<string, any>): Loop {
  const { x, y } = notePos(o, 0), w = Number(o.width), h = Number(o.height), cx = x + w / 2, cy = y + h / 2, turn = (Number(o.rotate?.rotationAngle) || 0) * (Math.PI / 180), c = Math.cos(turn), s = Math.sin(turn);
  const at = (dx: number, dy: number): P => [cx + dx * c - dy * s, -(cy + dx * s + dy * c)];
  const shape = String(o.shape), a = w / 2, b = h / 2;
  if (shape === "circle" || shape === "ellipse") {
    const rx = shape === "circle" ? Math.min(a, b) : a, ry = shape === "circle" ? rx : b, e = at(rx, 0), west = at(-rx, 0), mid: P = [cx, -cy];
    return [0, 1].map((i) => ({ k: "E", a: i ? west : e, b: i ? e : west, c: mid, rx, ry, phi: -turn, t0: i * Math.PI, t1: (i + 1) * Math.PI }));
  }
  if (shape === "diamond") { const p = [at(0, b), at(a, 0), at(0, -b), at(-a, 0)]; return p.map((q, i) => L(q, p[(i + 1) % 4])); }
  if (shape === "roundedrectangle") {
    const r = Math.min(10, a, b), arcs: Seg[] = [[a - r, b - r, a - r, b, a, b - r], [a - r, r - b, a, r - b, a - r, -b], [r - a, r - b, r - a, -b, -a, r - b], [r - a, b - r, -a, b - r, r - a, b]]
      .map(([px, py, ax, ay, bx, by]) => ({ k: "A", c: at(px, py), a: at(ax, ay), b: at(bx, by), r, ccw: true }));
    return arcs.flatMap((arc, i) => [arc, L(arc.b, arcs[(i + 1) % 4].a)]);
  }
  const p = [at(-a, b), at(a, b), at(a, -b), at(-a, -b)];
  return p.map((q, i) => L(q, p[(i + 1) % 4]));
}

const inside = (points: P[], [x, y]: P) => {
  let found = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) if (points[i][1] > y !== points[j][1] > y && x < ((points[j][0] - points[i][0]) * (y - points[i][1])) / (points[j][1] - points[i][1]) + points[i][0]) found = !found;
  return found;
};

function linePath(commands: Array<[string, ...number[]]>): Loop {
  const out: Loop = [];
  let at: P = [0, 0];
  for (const [kind, ...n] of commands) {
    const end: P = [n[n.length - 2], -n[n.length - 1]];
    if (kind === "L") out.push(L(at, end));
    else if (kind === "C") out.push({ k: "C", a: at, c1: [n[0], -n[1]], c2: [n[2], -n[3]], b: end });
    else if (kind === "Q") { const q: P = [n[0], -n[1]], two = (p: P): P => [p[0] + ((q[0] - p[0]) * 2) / 3, p[1] + ((q[1] - p[1]) * 2) / 3]; out.push({ k: "C", a: at, c1: two(at), c2: two(end), b: end }); }
    at = end;
  }
  return out;
}

export function simpleModel(slate: StoredSlate): SolidModel {
  const space = slate.options.space3d ?? {}, D = 40;
  const notes = slate.nodes.map((node) => {
    const o = node.options, loop = outline(o), clear = o.opacity === 0 || ["transparent", "none"].includes(o.backgroundColor);
    const kind = o.solidKind ?? (clear || o.image || o.svgContent || o.ink ? "flat" : "add");
    return { o, id: String(o.id), loop, points: flattenLoop(loop, 1), area: Math.abs(loopArea(loop)), kind: kind as "add" | "cut" | "flat", clear };
  });
  const adds = notes.filter((n) => n.kind === "add"), holder = (n: (typeof notes)[number]) => adds.filter((a) => a !== n && a.area > n.area && n.points.every((p) => inside(a.points, p))).sort((a, b) => a.area - b.area)[0];
  const holds = new Set(adds.map((n) => holder(n)?.id)), made = new Map<string, Solid>();
  const resolve = (n: (typeof notes)[number]): Solid => {
    const known = made.get(n.id);
    if (known) return known;
    const under = holder(n), on = under && resolve(under), { o } = n;
    const color = cssColor(String(o.backgroundColor ?? "#f0f0f0"));
    const thickness = o.solidThickness ?? space.thickness ?? (holds.has(n.id) ? 0.2 * D : under?.o.groupId && under.o.groupId === o.groupId ? 0.1 * D : Math.min(D, o.width, o.height));
    const solid: Solid = {
      id: n.id, noteIds: [n.id], ...(o.groupId && { groupId: o.groupId }), name: String(o.text || "").replace(/\s+/g, " ").trim().slice(0, 80) || `Part ${n.id}`, color: [color[0], color[1], color[2], 1],
      regions: [{ outer: n.loop, holes: [] }], pockets: [], crossCuts: [], base: o.solidBase ?? (on ? on.base + on.thickness : 0), thickness,
      auto: { kind: o.solidKind === undefined, base: o.solidBase === undefined, thickness: o.solidThickness === undefined }, ...(on && o.solidBase === undefined && { restsOn: on.id }), outlineError: 0,
    };
    made.set(n.id, solid);
    return solid;
  };
  const solids = adds.map(resolve), cuts: Cut[] = [];
  for (const n of notes) if (n.kind === "cut") {
    const under = adds.filter((a) => a.area > n.area && n.points.every((p) => inside(a.points, p))).map((a) => made.get(a.id)!).sort((a, b) => b.base + b.thickness - a.base - a.thickness)[0];
    const depth = n.o.solidDepth ?? null, region: Region = { outer: n.loop, holes: [] };
    if (under) { if (depth === null || depth >= under.thickness) under.regions[0].holes.push(reverseLoop(n.loop)); else under.pockets.push({ noteId: n.id, region, depth }); }
    cuts.push({ noteId: n.id, regions: [region], depth, solidIds: under ? [under.id] : [] });
  }
  /** What a flat note lies on: the highest solid under its middle. */
  const lies = (o: Record<string, any>) => { const { x, y } = notePos(o, 0), top = (s: Solid) => s.base + s.thickness, on = adds.filter((a) => inside(a.points, [x + o.width / 2, -(y + o.height / 2)])).map((a) => made.get(a.id)!).sort((a, b) => top(b) - top(a))[0]; return on ? { z: top(on), restsOn: on.id } : { z: 0 }; };
  const baseOf = (id: string) => made.get(id)?.base ?? 0;
  const lines: SolidLine[] = slateLineLayout(slate).lines.map((line) => {
    const stored = slate.nodes.flatMap((n) => n.relationships.associations).find((a) => a.id === line.id), color = cssColor(String(stored?.lineColor ?? "#64748b")), a = baseOf(line.from), b = baseOf(line.to);
    const heads = [line.arrowStart, line.arrowEnd].filter(Boolean).map((head) => { const { tip, size, angle } = head!, c = Math.cos(angle), s = Math.sin(angle); return [[0, 0], [-size, 0.4 * size], [-size, -0.4 * size]].map(([u, v]): P => [tip[0] + u * c - v * s, -(tip[1] + u * s + v * c)]); });
    return { id: line.id, ends: [line.from, line.to], path: linePath(line.commands), width: line.width, z: Math.max(a, b), ...(a !== b && { zEnds: [a, b] as [number, number] }), color: color.slice(0, 3), heads };
  });
  const box = loopBounds(solids.flatMap((s) => s.regions.map((r) => r.outer)));
  return {
    v: 1, space: { mmPerUnit: space.mmPerUnit ?? null, unit: space.unit ?? "mm", thickness: space.thickness ?? null }, solids, cuts,
    flats: notes.filter((n) => n.kind === "flat").map((n) => ({ noteId: n.id, reason: n.o.solidKind === "flat" ? "set" : n.o.image ? "picture" : n.o.svgContent ? "artwork" : n.o.ink ? "ink" : "no_fill", ...lies(n.o) })),
    lines, issues: [], bounds: box ? { min: [...box.min, Math.min(...solids.map((s) => s.base))], max: [...box.max, Math.max(...solids.map((s) => s.base + s.thickness))] } : { min: [0, 0, 0], max: [0, 0, 0] },
  };
}
