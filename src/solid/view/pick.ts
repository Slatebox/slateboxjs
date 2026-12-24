/** What is under a point of the screen: the line of sight against every part, in plain numbers. Pure. */
import type { V3 } from "./camera";
import type { Shape } from "./shape";

export interface Target {
  id: string;
  shape: Shape;
  at: V3;
  tall: number;
  /** Of tops in one plane the one with the most is seen, and picked. */
  front?: number;
  /** A part that cannot be seen cannot be picked. */
  hidden?: boolean;
}
export interface Hit { id: string; point: V3; distance: number; /** Which way the face looks. */ up: boolean }

type Sight = { from: V3; way: V3 };

/** The nearest part along a line of sight. `rise` scales every height, as the picture has it. */
export function pick(targets: Iterable<Target>, sight: Sight, rise = 1): Hit | null {
  let best: Hit | null = null, front = 0;
  /** So near to each other two tops in one plane are along this line. */
  const level = 0.03 / Math.max(0.05, Math.abs(sight.way[2]));
  for (const target of targets) {
    if (target.hidden) continue;
    const k = Math.max(1e-6, target.tall * rise), { shape, at } = target;
    // Into the part's own frame, where its mesh is as it was made.
    const from: V3 = [sight.from[0] - at[0], sight.from[1] - at[1], (sight.from[2] - at[2] * rise) / k], way: V3 = [sight.way[0], sight.way[1], sight.way[2] / k];
    const own = target.front ?? 0, limit = (best?.distance ?? Infinity) + Math.sign(own - front) * level;
    if (!throughBox(from, way, shape.min, shape.max, limit)) continue;
    const found = throughMesh(from, way, shape, limit);
    if (found) front = own;
    if (found) best = { id: target.id, distance: found.t, up: found.up, point: [sight.from[0] + sight.way[0] * found.t, sight.from[1] + sight.way[1] * found.t, sight.from[2] + sight.way[2] * found.t] };
  }
  return best;
}

function throughBox(from: V3, way: V3, min: V3, max: V3, limit: number): boolean {
  let near = 0, far = limit;
  for (let i = 0; i < 3; i++) {
    if (Math.abs(way[i]) < 1e-12) { if (from[i] < min[i] - 1e-6 || from[i] > max[i] + 1e-6) return false; continue; }
    const a = (min[i] - 1e-6 - from[i]) / way[i], b = (max[i] + 1e-6 - from[i]) / way[i];
    near = Math.max(near, Math.min(a, b));
    far = Math.min(far, Math.max(a, b));
    if (near > far) return false;
  }
  return true;
}

function throughMesh(from: V3, way: V3, { positions: p, indices, normals }: Shape, limit: number): { t: number; up: boolean } | null {
  let found: { t: number; up: boolean } | null = null, best = limit;
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i] * 3, b = indices[i + 1] * 3, c = indices[i + 2] * 3;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    const px = way[1] * vz - way[2] * vy, py = way[2] * vx - way[0] * vz, pz = way[0] * vy - way[1] * vx, det = ux * px + uy * py + uz * pz;
    // A face seen from behind is not hit: from outside a closed part there is always one in front of it.
    if (det < 1e-12) continue;
    const x = from[0] - p[a], y = from[1] - p[a + 1], z = from[2] - p[a + 2], u = (x * px + y * py + z * pz) / det;
    if (u < -1e-9 || u > 1 + 1e-9) continue;
    const qx = y * uz - z * uy, qy = z * ux - x * uz, qz = x * uy - y * ux, v = (way[0] * qx + way[1] * qy + way[2] * qz) / det;
    if (v < -1e-9 || u + v > 1 + 1e-9) continue;
    const t = (vx * qx + vy * qy + vz * qz) / det;
    if (t >= 0 && t < best) { best = t; found = { t, up: normals[indices[i] * 4 + 2] > 100 }; }
  }
  return found;
}

/** Whether a point (in the part's own frame) is inside a loop of segments' flat picture: for flat notes and holes. */
export function insidePolygon(points: ArrayLike<ArrayLike<number>>, x: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, ay] = [points[i][0], points[i][1]], [bx, by] = [points[j][0], points[j][1]];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside;
}
