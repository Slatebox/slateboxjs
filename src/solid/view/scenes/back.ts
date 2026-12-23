/**
 * The side of a body nobody sees from straight above. Bodies are height fields (../bodies/sheet.ts), open or plain
 * underneath; seen from behind or below each gets a flat back in its own outline, painted as its top is, and a drum the
 * other half of its wall. Lying flat, all of it is under what was there before. Pure.
 */
import type { Body } from "../bodies/forms";

export function closed(body: Body): Body {
  const { positions: at, normals: way, pic, rim, indices, kind, bend, hinge } = body;
  if (body.raw || !indices.length) return body;
  const more = { at: [] as number[], way: [] as number[], pic: [] as number[], rim: [] as number[], tri: [] as number[] }, count = at.length / 3;
  // A drum's own border, drawn round its picture, is not on its far side nor under it.
  const inner = (i: number, k: 0 | 1, by: number) => pic[2 * i + k] * by;
  const add = (i: number, x: number, y: number, z: number, n: number[], by = 1) => { more.at.push(x, y, z); more.way.push(...n); more.pic.push(inner(i, 0, by), inner(i, 1, by)); more.rim.push(rim[2 * i], rim[2 * i + 1]); return count + more.at.length / 3 - 1; };
  const twins = new Map<number, number>(), twin = (i: number, make: () => number) => { let there = twins.get(i); if (there === undefined) twins.set(i, (there = make())); return there; };
  const keep: number[] = [], drum = bend > 0 && hinge > 0, sin = Math.cos(hinge), cos = Math.sin(hinge);
  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [indices[t], indices[t + 1], indices[t + 2]];
    if (!drum && [a, b, c].every((i) => way[4 * i + 2] < -114)) continue;
    keep.push(a, b, c);
    if (drum) {
      // The wall is what runs along the drum, not across it.
      if ([a, b, c].some((i) => Math.abs((way[4 * i + 1] * cos + way[4 * i + 2] * sin) / 127) > 0.7)) continue;
      const other = (i: number) => twin(i, () => add(i, at[3 * i], at[3 * i + 1] + (2 * at[3 * i + 2] * sin) / cos, -at[3 * i + 2], [way[4 * i], -way[4 * i + 1], -way[4 * i + 2], way[4 * i + 3]], 0.88));
      more.tri.push(other(a), other(c), other(b));
      continue;
    }
    const area = (at[3 * b] - at[3 * a]) * (at[3 * c + 1] - at[3 * a + 1]) - (at[3 * c] - at[3 * a]) * (at[3 * b + 1] - at[3 * a + 1]);
    if (area < 1e-6) continue;
    const under = (i: number) => twin(i, () => {
      const one = add(i, at[3 * i], at[3 * i + 1], kind === "paper" ? Math.max(0, at[3 * i + 2] - 2.4) : kind === "relief" ? -0.1 : 0, [0, 0, -127, 127]), o = 2 * (one - count);
      // Just clear of the foot of every piece of a drawing, whose edges would show on it.
      // The steps of a drawing take their color from beside them; on its back, which is flat, each point has its own.
      if (kind === "relief") for (const k of [0, 1]) { more.pic[o + k] = at[3 * i + k] * 0.99; more.rim[o + k] = k ? 0 : 1e3; }
      return one;
    });
    more.tri.push(under(a), under(c), under(b));
  }
  if (drum) {
    // What it stands on: the lowest ring of its wall, all the way round.
    const ring: Array<[number, number, number, number]> = [];
    const heightOf = (i: number) => at[3 * i + 1] + (at[3 * i + 2] * sin) / cos;
    for (let i = 0; i < count; i++) if (Math.abs(heightOf(i) - body.foot) < 0.05 && Math.abs((way[4 * i + 1] * cos + way[4 * i + 2] * sin) / 127) < 0.7) ring.push([at[3 * i], at[3 * i + 1], at[3 * i + 2], i]);
    ring.sort((p, q) => p[0] - q[0]);
    const n = [0, Math.round(-cos * 127), Math.round(-sin * 127), 127], front = ring.map(([x, y, z, i]) => add(i, x, y, z, n, 0.8)), rear = ring.map(([x, y, z, i]) => add(i, x, y + (2 * z * sin) / cos, -z, n, 0.8));
    for (let i = 0; i + 1 < ring.length; i++) more.tri.push(front[i], rear[i], rear[i + 1], front[i], rear[i + 1], front[i + 1]);
  }
  // Seen from the side, the border at both edges of its picture would be a dark stripe down it.
  const own = pic.slice();
  if (drum) for (let i = 0; i < count; i++) if (Math.abs((way[4 * i + 1] * cos + way[4 * i + 2] * sin) / 127) < 0.7) own[2 * i] = inner(i, 0, 0.9);
  const join = <T extends Float32Array | Int8Array>(Kind: new (n: number) => T, a: T, b: number[]): T => { const out = new Kind(a.length + b.length); out.set(a); out.set(b, a.length); return out; };
  return { ...body, positions: join(Float32Array, at, more.at), normals: join(Int8Array, way, more.way), pic: join(Float32Array, own, more.pic), rim: join(Float32Array, rim, more.rim), indices: new Uint32Array([...keep, ...more.tri]) };
}

/**
 * Whether what a body covers is the same when it is turned over left for right, and top for bottom: then its words and its
 * picture may be turned over with it, about the note's middle. Looked at in a grid, whatever pieces it is made of.
 */
export function even({ positions: at, indices, min, max, kind, raw }: Body): { across: boolean; down: boolean } {
  if (raw || kind === "title" || kind === "drum") return { across: false, down: false };
  const n = 48, there = new Uint8Array(n * n), [w, h] = [0, 1].map((k) => 2 * Math.max(-min[k], max[k]) || 1), u = (i: number) => (at[3 * i] / w + 0.5) * n - 0.5, v = (i: number) => (at[3 * i + 1] / h + 0.5) * n - 0.5;
  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [indices[t], indices[t + 1], indices[t + 2]], x = [u(a), u(b), u(c)], y = [v(a), v(b), v(c)], area = (x[1] - x[0]) * (y[2] - y[0]) - (x[2] - x[0]) * (y[1] - y[0]);
    if (area < 1e-6) continue;
    for (let q = Math.max(0, Math.ceil(Math.min(...y))); q <= Math.min(n - 1, Math.max(...y)); q++) for (let p = Math.max(0, Math.ceil(Math.min(...x))); p <= Math.min(n - 1, Math.max(...x)); p++)
      if ([0, 1, 2].every((k) => { const m = (k + 1) % 3; return (x[m] - x[k]) * (q - y[k]) - (p - x[k]) * (y[m] - y[k]) >= -1e-6; })) there[q * n + p] = 1;
  }
  let all = 0, across = 0, down = 0;
  for (let q = 0; q < n; q++) for (let p = 0; p < n; p++) if (there[q * n + p]) { all++; if (!there[q * n + n - 1 - p]) across++; if (!there[(n - 1 - q) * n + p]) down++; }
  return { across: all > 0 && across < 0.025 * all, down: all > 0 && down < 0.025 * all };
}
