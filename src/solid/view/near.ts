/** Things by where their boxes are: what is near a place is found without a look at every one of them. Pure. */
import type { Shape } from "./shape";

export type Box4 = [x0: number, y0: number, x1: number, y1: number];

const covers = new WeakMap<Shape, (x: number, y: number) => boolean>();
/** Whether a shape's top is over a place, in the shape's own frame: known for small squares of it, so that asking often costs little. */
export function coverOf(shape: Shape): (x: number, y: number) => boolean {
  let known = covers.get(shape);
  if (!known) {
    const { positions: p, normals, indices, min, max } = shape, cell = Math.max(1.5, Math.max(max[0] - min[0], max[1] - min[1]) / 128);
    const wide = Math.ceil((max[0] - min[0]) / cell) + 1, tall = Math.ceil((max[1] - min[1]) / cell) + 1, at = new Uint8Array(wide * tall);
    for (let i = 0; i < indices.length; i += 3) {
      if (normals[indices[i] * 4 + 2] < 100) continue;
      const corner = [0, 1, 2].map((k) => { const v = indices[i + k] * 3; return [(p[v] - min[0]) / cell - 0.5, (p[v + 1] - min[1]) / cell - 0.5]; }), ys = corner.map((c) => c[1]);
      for (let y = Math.max(0, Math.ceil(Math.min(...ys))); y <= Math.max(...ys); y++) {
        let from = Infinity, to = -Infinity;
        for (let k = 0; k < 3; k++) {
          const [ax, ay] = corner[k], [bx, by] = corner[(k + 1) % 3];
          if (Math.min(ay, by) > y || Math.max(ay, by) < y) continue;
          const x = ay === by ? ax : ax + ((bx - ax) * (y - ay)) / (by - ay);
          from = Math.min(from, x, ay === by ? bx : x); to = Math.max(to, x, ay === by ? bx : x);
        }
        if (from <= to) at.fill(1, y * wide + Math.max(0, Math.ceil(from)), y * wide + Math.floor(to) + 1);
      }
    }
    covers.set(shape, (known = (x, y) => at[Math.floor((y - min[1]) / cell) * wide + Math.floor((x - min[0]) / cell)] === 1));
  }
  return known;
}

/** One that lies over more squares than this is looked at for every place. */
const WIDE = 600;

export class Near<T> {
  private readonly squares = new Map<string, T[]>();
  private readonly wide: T[] = [];
  constructor(private readonly size: number) {}
  private *over([x0, y0, x1, y1]: Box4) {
    const { size } = this, at = (v: number) => Math.floor(v / size);
    for (let x = at(x0); x <= at(x1); x++) for (let y = at(y0); y <= at(y1); y++) yield `${x} ${y}`;
  }
  add(one: T, box: Box4) {
    if (((box[2] - box[0]) / this.size + 1) * ((box[3] - box[1]) / this.size + 1) > WIDE) { this.wide.push(one); return; }
    for (const key of this.over(box)) { const square = this.squares.get(key); if (square) square.push(one); else this.squares.set(key, [one]); }
  }
  at = (x: number, y: number): T[] => { const here = this.squares.get(`${Math.floor(x / this.size)} ${Math.floor(y / this.size)}`) ?? []; return this.wide.length ? [...this.wide, ...here] : here; };
  /** All that may share a place with a box, each once. */
  round(box: Box4): Set<T> {
    const found = new Set(this.wide);
    if (((box[2] - box[0]) / this.size + 1) * ((box[3] - box[1]) / this.size + 1) > this.squares.size) for (const square of this.squares.values()) square.forEach((one) => found.add(one));
    else for (const key of this.over(box)) this.squares.get(key)?.forEach((one) => found.add(one));
    return found;
  }
}
