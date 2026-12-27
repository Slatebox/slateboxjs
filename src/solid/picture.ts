/**
 * The model as a picture, drawn in plain code: for a server, and for a page with no graphics card. The camera is the 3D
 * view's (view/camera.ts), so the same shot shows the same place. As there, a face that looks straight up has exactly
 * the color its note has in 2D. It has no words: there is no font here.
 */
import type { SurfaceKind } from "./body";
import { flattenLoop } from "./geom";
import { solidLayers } from "./layers";
import { layerShifts } from "./write/outline";
import { lineMesh } from "./lineMesh";
import { meshSolid } from "./mesh";
import { pngOf } from "./png";
import type { Loop, P, PictureOptions, PictureView, SolidLine, SolidModel, SolidPicture } from "./types";
import { shade } from "./write/parts";

type V3 = [number, number, number];
const ANGLES: Record<PictureView, [turn: number, tilt: number]> = { top: [0, 0], front: [0, 80], side: [90, 80], corner: [27, 50] };
const RAD = Math.PI / 180, WIDE = Math.tan(17.5 * RAD), LENS_NONE = 0.01, TILT_MAX = 86;
const KEY = [-0.93, 0.36], WALL = [0.42, 0.76], FOOT = 0.86, PAPER = [244, 246, 250], SHADE = 0.13;
/** Drawn at this many times the size, then taken down: smooth edges. */
const FINE = 2;
/** Pixels a side at the most: past this the work would take a server's memory. */
const MOST = 2000;
const SHEEN: Record<SurfaceKind, [least: number, more: number]> = { glossy: [0.92, 0.3], metal: [0.62, 0.68], glass: [0.95, 0.2], glow: [1.08, 0] };
const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));

/** Something to draw: corners in slate units, what each is lit by (0 to 1), and its color. */
interface Item { at: V3[]; light: number[]; color: ArrayLike<number>; triangles: ArrayLike<number>; edges: ArrayLike<number> }

/** A line whose two ends move with what they stand on, the rest of it evenly between. */
function movedLine(line: SolidLine, from: V3, to: V3, rise: number, tolerance: number): SolidLine {
  const way = line.path.length ? [...flattenLoop(line.path, tolerance), line.path[line.path.length - 1].b] : [], along = [0];
  for (let i = 1; i < way.length; i++) along.push(along[i - 1] + Math.hypot(way[i][0] - way[i - 1][0], way[i][1] - way[i - 1][1]));
  const long = along[along.length - 1] || 1, ends = line.zEnds ?? [line.z, line.z];
  const move = ([x, y]: P, share: number): P => [x + from[0] + (to[0] - from[0]) * share, y + from[1] + (to[1] - from[1]) * share];
  const points = way.map((p, i) => move(p, along[i] / long)), far = (p: P, q: P) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  return {
    ...line, path: points.slice(1).map((b, i): Loop[number] => ({ k: "L", a: points[i], b })),
    zEnds: [(ends[0] + from[2]) * rise, (ends[1] + to[2]) * rise],
    heads: line.heads.map((head) => { const share = way.length && far(head[0], way[0]) < far(head[0], way[way.length - 1]) ? 0 : 1; return head.map((p) => move(p, share)); }),
  };
}

export function drawSolids(model: SolidModel, options: PictureOptions): SolidPicture {
  const { shot, kernel } = options, side = (value: number | undefined, usual: number) => clamp(Math.round(value || usual), 16, MOST);
  const width = side(options.width, 1200), height = side(options.height, 900), wide = width * FINE, high = height * FINE;
  const spread = clamp(options.spread ?? shot?.spread ?? 0, 0, 1), rise = clamp(shot?.rise ?? 1, 0, 1), shifts = spread ? layerShifts(solidLayers(model), spread) : new Map<string, V3>();
  const [turn, tilt] = shot ? [shot.turn ?? 0, clamp(shot.tilt ?? 0, 0, TILT_MAX)] : ANGLES[options.view] ?? ANGLES.corner;
  const st = Math.sin(turn * RAD), ct = Math.cos(turn * RAD), sk = Math.sin(tilt * RAD), ck = Math.cos(tilt * RAD);
  /** To the right on the picture, up on it, and towards the eye. */
  const seen = ([x, y, z]: ArrayLike<number> & Iterable<number>): V3 => [ct * x + st * y, -st * ck * x + ct * ck * y + sk * z, st * sk * x - ct * sk * y + ck * z];
  const { min, max } = model.bounds, reach = Math.max(1, ...[0, 1, 2].map((k) => max[k] - min[k]).filter(Number.isFinite));

  // Curves in sides no longer than the picture can tell from curves.
  const unit = shot ? Math.max(shot.frame.width / width, shot.frame.height / height, 1e-6) : reach / Math.max(width, height), fine = unit * 0.2;
  const items: Item[] = [];
  for (const solid of model.solids) {
    const mesh = meshSolid(model, solid, { kernel, toleranceMm: fine * (model.space.mmPerUnit ?? 1) }), { positions, indices, edges } = mesh, { normals, corners } = shade(mesh);
    const [dx, dy, dz] = shifts.get(solid.id) ?? [0, 0, 0], at: V3[] = [], light: number[] = [];
    // A corner is lit by each face it is on.
    indices.forEach((v, c) => {
      const [x, y, z] = [positions[v * 3], positions[v * 3 + 1], positions[v * 3 + 2]], [nx, ny, nz] = [0, 1, 2].map((k) => normals[corners[c] * 3 + k]);
      const wall = (WALL[0] + (WALL[1] - WALL[0]) * (0.5 + (nx * KEY[0] + ny * KEY[1]) / 2)) * (FOOT + (1 - FOOT) * clamp((z - solid.base) / solid.thickness, 0, 1));
      at.push([x + dx, y + dy, (z + dz) * rise]);
      light.push(wall + (1 - wall) * clamp(nz, 0, 1));
    });
    // What it is made of: a sheen from its near corner to its far one, light that needs no lamp, a color one sees through.
    const { surface, color } = solid;
    if (surface) {
      const [least, more] = SHEEN[surface], across = at.map(([x, y]) => x + y), from = across.reduce((a, b) => Math.min(a, b)), wide = across.reduce((a, b) => Math.max(a, b)) - from;
      light.forEach((l, i) => { light[i] = (surface === "glow" ? 1 : l) * (least + (more * (across[i] - from)) / wide); });
    }
    const first = at.length;
    for (let v = 0; v < positions.length; v += 3) { at.push([positions[v] + dx, positions[v + 1] + dy, (positions[v + 2] + dz) * rise]); light.push(1); }
    items.push({ at, light, color: surface === "glass" ? [color[0], color[1], color[2], color[3] * 0.45] : color, triangles: indices.map((_, c) => c), edges: rise ? edges.map((v) => v + first) : [] });
  }
  for (const { box, z, noteId } of model.flats) if (box) {
    const [dx, dy, dz] = shifts.get(noteId) ?? [0, 0, 0], corner = (x: number, y: number): V3 => [box.x + x * box.width + dx, -box.y - y * box.height + dy, (z + dz) * rise];
    items.push({ at: [corner(0, 1), corner(1, 1), corner(1, 0), corner(0, 0)], light: [1, 1, 1, 1], color: [1, 1, 1, 1], triangles: [0, 1, 2, 0, 2, 3], edges: [0, 1, 1, 2, 2, 3, 3, 0] });
  }
  for (const line of model.lines) {
    const [from, to] = (line.ends ?? []).map((id) => shifts.get(id)), { positions, indices } = lineMesh(movedLine(line, from ?? [0, 0, 0], to ?? [0, 0, 0], rise, fine), fine), at: V3[] = [];
    for (let v = 0; v < positions.length; v += 3) at.push([positions[v], positions[v + 1], positions[v + 2]]);
    items.push({ at, light: at.map(() => 1), color: line.color, triangles: indices, edges: [] });
  }

  // The camera: all of it in sight with some air, or the shot's frame.
  const frame = shot?.frame, target = frame ? seen([frame.x + frame.width / 2, -(frame.y + frame.height / 2), 0]) : [0, 0, 0] as V3;
  let half = frame ? Math.max(frame.height, (frame.width * height) / width, 1e-3) / 2 : 1;
  if (!frame) {
    const low = [Infinity, Infinity], top = [-Infinity, -Infinity];
    for (const { at } of items) for (const p of at) { const v = seen(p); for (const k of [0, 1]) { if (v[k] < low[k]) low[k] = v[k]; if (v[k] > top[k]) top[k] = v[k]; } }
    if (low[0] <= top[0]) {
      target[0] = (low[0] + top[0]) / 2; target[1] = (low[1] + top[1]) / 2;
      half = Math.max(((top[0] - low[0]) * height) / width, top[1] - low[1], reach * 1e-3) / 2 / 0.86;
    }
  }
  const lens = clamp(shot?.lens ?? 0, 0, 1), far = lens < LENS_NONE ? Infinity : half / (WIDE * lens), scale = high / 2 / half, near = far * 0.02;

  const depth = new Float32Array(wide * high).fill(-Infinity), rgb = new Uint8ClampedArray(wide * high * 3);
  for (let i = 0; i < rgb.length; i++) rgb[i] = PAPER[i % 3];
  /** What lies in one plane: the one painted later wins. In the numbers `depth` holds, which are even across the picture. */
  const same = far === Infinity ? 2e-5 * reach : (2e-5 * reach) / (far * far);
  /** To the picture: x, y, and a depth that grows towards the eye; `nearer` moves it that far towards the eye. */
  const put = ([u, v, w]: V3, nearer = 0): V3 => {
    const back = far - w, grow = far === Infinity ? 1 : far / back;
    return [wide / 2 + u * scale * grow, high / 2 - v * scale * grow, far === Infinity ? w + nearer : 1 / Math.max(near / 2, back - nearer)];
  };
  const look = (p: V3): V3 => { const v = seen(p); return [v[0] - target[0], v[1] - target[1], v[2] - target[2]]; };

  type Paint = (i: number, light: number, w: number) => void;
  const triangle = (a: V3, b: V3, c: V3, la: number, lb: number, lc: number, paint: Paint, both = false) => {
    let area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    // y runs down on the picture, so a face turned to the eye goes round the other way.
    if (area > 0) { if (!both) return; [b, c, lb, lc] = [c, b, lc, lb]; area = -area; }
    if (!(area < -1e-9)) return;
    const y0 = Math.max(0, Math.ceil(Math.min(a[1], b[1], c[1]) - 0.5)), y1 = Math.min(high - 1, Math.ceil(Math.max(a[1], b[1], c[1]) - 0.5) - 1), ring = [a, b, c];
    for (let y = y0; y <= y1; y++) {
      const py = y + 0.5;
      let left = Infinity, right = -Infinity;
      for (let k = 0; k < 3; k++) {
        const p = ring[k], q = ring[(k + 1) % 3];
        if (p[1] <= py === q[1] <= py) continue;
        const x = p[1] < q[1] ? p[0] + ((q[0] - p[0]) * (py - p[1])) / (q[1] - p[1]) : q[0] + ((p[0] - q[0]) * (py - q[1])) / (p[1] - q[1]);
        if (x < left) left = x;
        if (x > right) right = x;
      }
      for (let x = Math.max(0, Math.ceil(left - 0.5)), end = Math.min(wide - 1, Math.ceil(right - 0.5) - 1); x <= end; x++) {
        const px = x + 0.5, sb = ((px - a[0]) * (c[1] - a[1]) - (py - a[1]) * (c[0] - a[0])) / area, sc = ((b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0])) / area, sa = 1 - sb - sc;
        paint(y * wide + x, sa * la + sb * lb + sc * lc, sa * a[2] + sb * b[2] + sc * c[2]);
      }
    }
  };
  /** A triangle as the camera sees it, cut where it passes the eye. */
  const face = (points: V3[], lights: number[], paint: Paint, both = false) => {
    let ring = points.map((p, i) => ({ p, l: lights[i] }));
    if (points.some((p) => far - p[2] < near)) {
      ring = ring.flatMap((one, i) => {
        const next = ring[(i + 1) % ring.length], a = far - near - one.p[2], b = far - near - next.p[2], t = a / (a - b);
        const cut = a > 0 !== b > 0 ? [{ p: one.p.map((v, k) => v + (next.p[k] - v) * t) as V3, l: one.l + (next.l - one.l) * t }] : [];
        return a > 0 ? [one, ...cut] : cut;
      });
    }
    const flat = ring.map(({ p }) => put(p));
    for (let i = 2; i < ring.length; i++) triangle(flat[0], flat[i - 1], flat[i], ring[0].l, ring[i - 1].l, ring[i].l, paint, both);
  };

  // The shadow on the ground, soft: where the light is held off the lowest level. Layers far apart have none.
  const placed = items.map((item) => ({ ...item, v: item.at.map(look) })), floor = items.reduce((low, { at }) => at.reduce((least, p) => Math.min(least, p[2]), low), Infinity);
  const shadow = SHADE * (1 - 3 * spread);
  if (rise && shadow > 0 && ck > 0.05) {
    const dark = new Float32Array(wide * high), radius = Math.max(1, Math.round(high / 200));
    for (const { at, triangles } of items) {
      const fallen = at.map(([x, y, z]) => look([x + (z - floor) * 0.6, y - (z - floor) * 0.35, floor]));
      for (let t = 0; t < triangles.length; t += 3) face([0, 1, 2].map((k) => fallen[triangles[t + k]]), [1, 1, 1], (i) => { dark[i] = 1; }, true);
    }
    for (const [step, count, across, many] of [[1, wide, wide, high], [wide, high, 1, wide], [1, wide, wide, high], [wide, high, 1, wide]]) {
      const row = new Float32Array(count);
      for (let r = 0; r < many; r++) {
        let sum = 0;
        for (let i = 0; i < count; i++) row[i] = dark[r * across + i * step];
        for (let i = -radius; i < count; i++) { sum += (row[i + radius] ?? 0) - (row[i - radius - 1] ?? 0); if (i >= 0) dark[r * across + i * step] = sum / (2 * radius + 1); }
      }
    }
    for (let i = 0; i < dark.length; i++) if (dark[i] > 1e-4) for (let k = 0; k < 3; k++) rgb[i * 3 + k] *= 1 - dark[i] * shadow * [1, 0.95, 0.8][k];
  }

  // What can be seen through comes last, over what is behind it.
  for (const clear of [false, true]) for (const { v, light, color, triangles, edges } of placed) {
    const alpha = color[3] ?? 1;
    if (alpha < 0.999 !== clear || !(alpha > 0)) continue;
    const mix = (i: number, r: number, g: number, b: number, by: number) => { i *= 3; rgb[i] += (r * 255 - rgb[i]) * by; rgb[i + 1] += (g * 255 - rgb[i + 1]) * by; rgb[i + 2] += (b * 255 - rgb[i + 2]) * by; };
    const paint: Paint = (i, l, w) => {
      if (w < depth[i] - same) return;
      depth[i] = Math.max(w, depth[i]);
      mix(i, color[0] * l, color[1] * l, color[2] * l, alpha);
    };
    for (let t = 0; t < triangles.length; t += 3) { const [a, b, c] = [triangles[t], triangles[t + 1], triangles[t + 2]]; face([v[a], v[b], v[c]], [light[a], light[b], light[c]], paint); }
    // Edges: darker than the part, just in front of it. A dark part's are lighter.
    const bright = color[0] * 0.3 + color[1] * 0.59 + color[2] * 0.11, ink = [0, 1, 2].map((k) => (bright < 0.25 ? color[k] + (1 - color[k]) * 0.35 : color[k] * 0.55)), lift = 1.6 / scale, thick = 0.6 * FINE;
    for (let e = 0; e < edges.length; e += 2) {
      const from = v[edges[e]], to = v[edges[e + 1]];
      if (Math.max(from[2], to[2]) > far - near) continue;
      const a = put(from, lift), b = put(to, lift), long = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (long < 1e-6) continue;
      const nx = ((a[1] - b[1]) / long) * thick, ny = ((b[0] - a[0]) / long) * thick, draw: Paint = (i, _l, w) => { if (w >= depth[i] - same) mix(i, ink[0], ink[1], ink[2], 0.8 * alpha); };
      const at = (p: V3, by: number): V3 => [p[0] + nx * by, p[1] + ny * by, p[2]];
      triangle(at(a, 1), at(b, 1), at(b, -1), 1, 1, 1, draw, true);
      triangle(at(a, 1), at(b, -1), at(a, -1), 1, 1, 1, draw, true);
    }
  }

  const out = new Uint8Array(width * height * 3), all = FINE * FINE;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) for (let k = 0; k < 3; k++) {
    let sum = 0;
    for (let j = 0; j < FINE; j++) for (let i = 0; i < FINE; i++) sum += rgb[((y * FINE + j) * wide + x * FINE + i) * 3 + k];
    out[(y * width + x) * 3 + k] = Math.round(sum / all);
  }
  return { png: pngOf(out, width, height), width, height };
}
