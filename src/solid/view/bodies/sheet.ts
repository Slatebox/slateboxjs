/**
 * A surface in the making. Every body is a height field: seen from straight above it covers its note's outline and
 * nothing else, so a slate at rest is the flat slate, whatever its notes turn into. Rows of points are joined in loops,
 * tops are cut into triangles, and faces that meet softly share a normal. Pure.
 */
import { triangulate } from "../../triangulate";
import type { P } from "../../types";
import { area, inset, RIM, shifted, within, type V } from "./rings";

/** A finished surface, in the note's own frame: from its middle, y up, before its turn. */
export interface Skin {
  positions: Float32Array;
  /** Normal as three bytes, then how high up the body it is, 0 to 127. */
  normals: Int8Array;
  /** Where in the note's picture each point takes its color from. */
  pic: Float32Array;
  /** How far inside the outline, and 1 where words or a picture lie: that place keeps the exact color it has in 2D. */
  rim: Float32Array;
  indices: Uint32Array;
  /** As Shape's (../shape.ts). */
  edges: Float32Array;
  min: V; max: V;
}

const DEEP = 1e3;

export class Sheet {
  readonly at: number[] = []; readonly pic: number[] = []; readonly rim: number[] = []; readonly tri: number[] = []; readonly edges: number[] = [];
  /** inn: how far inside the outline; seat: 1 where words lie; px, py: where its color comes from. */
  add(x: number, y: number, z: number, inn = DEEP, seat = 0, px = x, py = y): number { this.at.push(x, y, z); this.pic.push(px, py); this.rim.push(inn, seat); return this.at.length / 3 - 1; }
  /** `from`: where those points take their color. */
  row(points: P[], z: number | ((p: P, i: number) => number), inn = DEEP, seat = 0, from: P[] = points): number[] {
    return points.map((p, i) => this.add(p[0], p[1], typeof z === "number" ? z : z(p, i), inn, seat, from[i][0], from[i][1]));
  }
  /** Between two rows of as many points, the outer (lower) one first. */
  loft(a: number[], b: number[], open = false) { const n = a.length; for (let i = 0; i < (open ? n - 1 : n); i++) { const j = (i + 1) % n; this.tri.push(a[i], a[j], b[j], a[i], b[j], b[i]); } }
  /** A flat face. down: seen from below. */
  cap(rows: number[][], points: P[][], down = false): boolean {
    const cut = triangulate(points), all = rows.flat();
    if (cut) for (let i = 0; i < cut.length; i += 3) this.tri.push(all[cut[i]], all[cut[i + (down ? 2 : 1)]], all[cut[i + (down ? 1 : 2)]]);
    return Boolean(cut);
  }
  /** An outline as an edge to draw. rim: it carries the border. */
  line(points: P[], z: (i: number) => number, kind = RIM) {
    const n = points.length;
    for (let i = 0; i < n; i++) { const p = points[i], q = points[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], s = Math.hypot(dx, dy) || 1; this.edges.push(p[0], p[1], z(i), q[0], q[1], z((i + 1) % n), dy / s, -dx / s, kind); }
  }

  /** The area it covers, seen from above. */
  covers(): number {
    const { at, tri } = this;
    let sum = 0;
    for (let i = 0; i < tri.length; i += 3) { const a = tri[i] * 3, b = tri[i + 1] * 3, c = tri[i + 2] * 3, z = (at[b] - at[a]) * (at[c + 1] - at[a + 1]) - (at[c] - at[a]) * (at[b + 1] - at[a + 1]); if (z > 0) sum += z; }
    return sum / 2;
  }

  /** crease: faces that meet at less than so many degrees look like one. */
  skin(crease: number): Skin {
    const { at, tri } = this, count = at.length / 3, faces = tri.length / 3, own = new Float32Array(tri.length), size = new Float32Array(faces), start = new Uint32Array(count + 1);
    for (let i = 0; i < tri.length; i++) start[tri[i] + 1]++;
    for (let i = 0; i < count; i++) start[i + 1] += start[i];
    const by = new Uint32Array(tri.length), next = start.slice();
    for (let f = 0; f < faces; f++) {
      const o = 3 * f, a = tri[o] * 3, b = tri[o + 1] * 3, c = tri[o + 2] * 3;
      const ux = at[b] - at[a], uy = at[b + 1] - at[a + 1], uz = at[b + 2] - at[a + 2], vx = at[c] - at[a], vy = at[c + 1] - at[a + 1], vz = at[c + 2] - at[a + 2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, s = Math.hypot(x, y, z);
      size[f] = s;
      if (s) { own[o] = x / s; own[o + 1] = y / s; own[o + 2] = z / s; }
      for (let k = 0; k < 3; k++) by[next[tri[o + k]]++] = f;
    }
    const min: V = [Infinity, Infinity, 0], max: V = [-Infinity, -Infinity, 1e-6];
    for (let i = 0; i < at.length; i++) { const k = i % 3; if (at[i] < min[k]) min[k] = at[i]; if (at[i] > max[k]) max[k] = at[i]; }
    const cos = Math.cos((crease * Math.PI) / 180), from: number[] = [], normals: number[] = [], indices = new Uint32Array(tri.length), known: number[][] = [];
    for (let i = 0; i < tri.length; i++) {
      const f = 3 * Math.floor(i / 3), v = tri[i];
      let x = 0, y = 0, z = 0;
      for (let j = start[v]; j < start[v + 1]; j++) { const g = by[j], o = 3 * g; if (own[f] * own[o] + own[f + 1] * own[o + 1] + own[f + 2] * own[o + 2] >= cos) { x += own[o] * size[g]; y += own[o + 1] * size[g]; z += own[o + 2] * size[g]; } }
      const s = Math.hypot(x, y, z) || 1, nx = Math.round((x / s) * 127), ny = Math.round((y / s) * 127), nz = Math.round((z / s) * 127), same = (known[v] ??= []);
      let place = same.find((p) => normals[4 * p] === nx && normals[4 * p + 1] === ny && normals[4 * p + 2] === nz);
      if (place === undefined) { same.push((place = from.length)); from.push(v); normals.push(nx, ny, nz, Math.round((Math.max(0, at[3 * v + 2]) / max[2]) * 127)); }
      indices[i] = place;
    }
    const positions = new Float32Array(from.length * 3), pic = new Float32Array(from.length * 2), rim = new Float32Array(from.length * 2);
    from.forEach((v, i) => { for (const k of [0, 1, 2]) positions[3 * i + k] = at[3 * v + k]; for (const k of [0, 1]) { pic[2 * i + k] = this.pic[2 * v + k]; rim[2 * i + k] = this.rim[2 * v + k]; } });
    return { positions, normals: new Int8Array(normals), pic, rim, indices, edges: new Float32Array(this.edges), min, max };
  }
}

/** Where a wall takes its color from a picture: this far inside the outline, past the soft edge of what is drawn. */
const DIP = 1.2;

export interface Plate { from?: number; to: number; round: number; steps: number; rim?: number; /** The border's width: the top gets a row of points there. */ border?: number; seat?: number; /** Its underside, for the dark under a note that floats. */ under?: boolean; careful?: boolean; /** How far inside its outline a wall takes its color. */ dip?: number }
/**
 * A plate with round edges on some rings, holes with theirs. The edge is as round as fits, up to `round`: tried at half
 * and half again, and sharp in the end. → the rings of its top, or null when its top could not be cut
 */
export function plate(sheet: Sheet, rings: P[][], { from = 0, to, round, steps, rim = RIM, border = 0, seat = 0, under = false, careful = true, dip = DIP }: Plate): P[][] | null {
  let r = Math.min(round, (to - from) * 0.95), tops: P[][] | null = null;
  const before = [sheet.tri.length, sheet.edges.length];
  const lists = grouped(rings), sum = (of: P[][], list: number[]) => list.reduce((all, i) => all + area(of[i]), 0);
  // A thin frame has no room for two round edges: something of its top must be left.
  for (let tries = 0; r && tries < 5 && !tops; tries++) { const made = rings.map((ring) => inset(ring, r, careful)); if (made.every(Boolean) && lists.every((list) => list.length < 2 || sum(made as P[][], list) > 0.2 * sum(rings, list))) tops = made as P[][]; else r /= 2; }
  if (!tops) { r = 0; tops = rings; }
  let last = rings.map((ring) => {
    const dips = inset(ring, dip, careful) ?? inset(ring, DIP, careful) ?? (r ? tops![rings.indexOf(ring)] : shifted(ring, Math.min(dip, DIP))), below = sheet.row(ring, from, 0, 0, dips);
    let row = sheet.row(ring, to - r, 0, 0, dips);
    sheet.loft(below, row);
    for (let s = 1; r && s <= steps; s++) {
      const a = (s / steps) * (Math.PI / 2), by = s === steps ? r : r * (1 - Math.cos(a)), points = s === steps ? tops![rings.indexOf(ring)] : inset(ring, by, false) ?? ring;
      const next = sheet.row(points, to - r + r * Math.sin(a), by, 0, by < DIP ? inset(ring, DIP, false) ?? points : points);
      sheet.loft(row, next);
      row = next;
    }
    sheet.line(ring, () => to - r * 0.3, rim);
    return row;
  });
  if (border > r + 0.01) {
    // Where a ring has no room for all of it the border is narrower there, down to its round edge: the lid itself is never painted as border.
    const lined = [1, 0.6, 0.25, 0].map((share) => rings.map((ring, i) => inset(ring, r + (border - r) * share, careful) ?? (share ? null : tops![i]))), best = rings.map((_, i) => lined.find((each) => each[i])![i]!), wide = lists.every((list) => sum(best, list) > 0) ? best : tops;
    const rows = wide.map((points) => sheet.row(points, to, border));
    last.forEach((row, i) => sheet.loft(row, rows[i])); last = rows; tops = wide;
  }
  // The place for words is a face of its own: it keeps its color to the last bit, and the edge beside it does not.
  const seats = seat || border <= r + 0.01 ? tops.map((points, i) => sheet.row(points, to, 1e3, seat)) : last;
  for (const mine of lists) if (!sheet.cap(mine.map((i) => seats[i]), mine.map((i) => tops![i]))) {
    // Nothing without a top is left there. With a sharp edge its top is the outline itself, which can be cut where one moved in can not.
    [sheet.tri.length, sheet.edges.length] = before;
    return r ? plate(sheet, rings, { from, to, round: 0, steps, rim, seat, under, careful, dip }) : null;
  }
  if (under) for (const mine of lists) sheet.cap(mine.map((i) => sheet.row(rings[i], from, 0)), mine.map((i) => rings[i]), true);
  return tops;
}
/** Every outline with its own holes: a hole belongs to the smallest outline round it. */
export function grouped(rings: P[][]): number[][] {
  const size = rings.map(area), outs = rings.map((_, i) => i).filter((i) => size[i] > 0), lists = new Map(outs.map((i) => [i, [i]]));
  rings.forEach((ring, i) => { if (size[i] < 0) { const home = outs.filter((o) => within(rings[o], ring[0])).sort((a, b) => size[a] - size[b])[0]; if (home !== undefined) lists.get(home)!.push(i); } });
  return [...lists.values()];
}
