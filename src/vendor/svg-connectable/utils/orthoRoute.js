/**
 * Orthogonal lines that go around the notes in their way (owner bug 2026-12-02: on the Living
 * architecture's Containers view the elbowed lines ran straight through the App server box and the
 * Keycloak octagon).
 *
 * Pure: boxes and points in, points out (no DOM), so the app's architecture views place labels and
 * score layouts on the very path drawn here (app.slatebox.com web/app/imports/api/common/architecture/
 * ortho-route.mjs is a copy of this file; the golden routes in tests/unit/ortho-route.test.ts and the
 * app's architecture-routing test pin both to the same numbers).
 *
 * A line first takes the router's usual elbows (defaultOrthogonal: the route every orthogonal line has
 * always had). Only when those run through a note that is not one of its ends, and not a frame around
 * notes (a boundary, a lane: lines cross frames, core/lineLayer.ts), it is routed around them
 * (routeAround): a shortest path on the grid made of every blocking note's sides kept a margin away,
 * with each elbow costing as much as a short detour, leaving each end straight out of a side. An end
 * the person pinned keeps its place; a free end may leave from another side when that is shorter.
 */

/** The router's numbers: a run this close to straight is drawn straight; the margin kept around a note; an elbow's cost; the most notes considered. */
export const ORTHO = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });

/** The usual elbows from p1 (on the source, centered at c1) to p2 (on the target, centered at c2). */
export function defaultOrthogonal(p1, p2, c1, c2, curveRadius = 20) {
  const dx = p2[0] - p1[0];
  const dy = p2[1] - p1[1];
  const sourceIsLeft = p1[0] < c1[0];
  const sourceIsTop = p1[1] < c1[1];
  const targetIsLeft = p2[0] < c2[0];
  const targetIsTop = p2[1] < c2[1];
  // Nearly co-linear anchors: one straight run on the shared middle, each end still on its note's edge.
  if (Math.abs(dx) <= ORTHO.snap && Math.abs(dy) > ORTHO.snap) {
    const x = (p1[0] + p2[0]) / 2;
    return [[x, p1[1]], [x, p2[1]]];
  }
  if (Math.abs(dy) <= ORTHO.snap && Math.abs(dx) > ORTHO.snap) {
    const y = (p1[1] + p2[1]) / 2;
    return [[p1[0], y], [p2[0], y]];
  }
  if (Math.abs(dx) > Math.abs(dy)) {
    if (sourceIsLeft === targetIsLeft) {
      const offset = Math.max(curveRadius, Math.abs(dy) / 2);
      const y = p1[1] + (dy > 0 ? -offset : offset);
      return [[p1[0], p1[1]], [p1[0], y], [p2[0], y], [p2[0], p2[1]]];
    }
    const x = p1[0] + dx / 2;
    return [[p1[0], p1[1]], [x, p1[1]], [x, p2[1]], [p2[0], p2[1]]];
  }
  if (sourceIsTop === targetIsTop) {
    const offset = Math.max(curveRadius, Math.abs(dx) / 2);
    const x = p1[0] + (dx > 0 ? -offset : offset);
    return [[p1[0], p1[1]], [x, p1[1]], [x, p2[1]], [p2[0], p2[1]]];
  }
  const y = p1[1] + dy / 2;
  return [[p1[0], p1[1]], [p1[0], y], [p2[0], y], [p2[0], p2[1]]];
}

const grow = (b, by) => ({ x: b.x - by, y: b.y - by, width: b.width + 2 * by, height: b.height + 2 * by });
const overlaps = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
// a box holds another (frames it) unless the other is its decoration: a note in its own group that no
// line reaches (an icon on it). A grouped lane's linked cards still make it a frame (core/lineLayer.ts).
const holds = (o, i) =>
  o !== i && !(o.group && o.group === i.group && !i.linked) && o.width * o.height > i.width * i.height && o.x <= i.x && o.y <= i.y && o.x + o.width >= i.x + i.width && o.y + o.height >= i.y + i.height;
const strictlyIn = (b, x, y) => x > b.x + 1e-6 && x < b.x + b.width - 1e-6 && y > b.y + 1e-6 && y < b.y + b.height - 1e-6;

/** Whether a segment crosses the inside of a box (Liang-Barsky; the box shrunk by inset, so touching an edge is not through). */
function segmentThrough(p, q, box, inset) {
  const b = grow(box, -inset);
  if (b.width <= 0 || b.height <= 0) return false;
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  let t0 = 0;
  let t1 = 1;
  const checks = [[-dx, p[0] - b.x], [dx, b.x + b.width - p[0]], [-dy, p[1] - b.y], [dy, b.y + b.height - p[1]]];
  for (const [pp, qq] of checks) {
    if (pp === 0) {
      if (qq <= 0) return false;
    } else {
      const r = qq / pp;
      if (pp < 0) t0 = Math.max(t0, r);
      else t1 = Math.min(t1, r);
      if (t0 >= t1) return false;
    }
  }
  return t1 - t0 > 1e-6;
}

/** Whether a path's segments run through a box (not just touch its edge). */
export function pathThrough(points, box, inset = 2) {
  for (let i = 0; i + 1 < points.length; i++) if (segmentThrough(points[i], points[i + 1], box, inset)) return true;
  return false;
}

/**
 * The notes a line between source and target must go around: every box but those touching either end
 * (a note's own icon, the frame it sits in) and frames (a box holding another box: a boundary, a lane).
 * A box may name its group (Node options.groupId) and whether a line reaches it (linked): a box holding
 * only its own group's unlinked boxes (a box and the icon on it) is a note, not a frame.
 */
export function blockingBoxes(boxes, source, target) {
  const blocks = blockerOf(boxes, source, target);
  return boxes.filter(blocks);
}

/** The test blockingBoxes applies to each box, for checking a few boxes without filtering them all. */
function blockerOf(boxes, source, target) {
  const all = [...boxes, source, target];
  return (b) => !!b && b.width > 0 && b.height > 0 && !overlaps(b, source) && !overlaps(b, target) && !all.some((i) => holds(b, i));
}

const SIDES = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] };
/** Directions on the grid: 0 +x, 1 -x, 2 +y, 3 -y. */
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const dirOf = (v) => (v[0] > 0 ? 0 : v[0] < 0 ? 1 : v[1] > 0 ? 2 : 3);
const opposite = (d) => d ^ 1;

/** The side of a box a point on its edge is on (the nearest). */
export function sideOf(box, p) {
  const d = { left: Math.abs(p[0] - box.x), right: Math.abs(box.x + box.width - p[0]), top: Math.abs(p[1] - box.y), bottom: Math.abs(box.y + box.height - p[1]) };
  return Object.keys(d).reduce((a, b) => (d[b] < d[a] ? b : a));
}

/** Whether a point on a box's edge is at (or very near) a corner, where no line should leave from. */
export function nearCorner(box, p) {
  const side = sideOf(box, p);
  const along = side === "left" || side === "right" ? [p[1] - box.y, box.y + box.height - p[1]] : [p[0] - box.x, box.x + box.width - p[0]];
  const span = side === "left" || side === "right" ? box.height : box.width;
  return Math.min(...along) < Math.min(12, span / 4);
}

const midOf = (box, side) =>
  side === "left" ? [box.x, box.y + box.height / 2] :
  side === "right" ? [box.x + box.width, box.y + box.height / 2] :
  side === "top" ? [box.x + box.width / 2, box.y] : [box.x + box.width / 2, box.y + box.height];

/** A port's stub: straight out of its side to just past the margin kept around its box. */
function stubOf(box, side, p, margin) {
  if (side === "left") return [box.x - margin, p[1]];
  if (side === "right") return [box.x + box.width + margin, p[1]];
  if (side === "top") return [p[0], box.y - margin];
  return [p[0], box.y + box.height + margin];
}

/** The fewest points: drop repeats and points in the middle of a straight run. */
function simplify(points) {
  const out = [];
  for (const p of points) {
    const last = out[out.length - 1];
    if (last && Math.abs(last[0] - p[0]) < 1e-6 && Math.abs(last[1] - p[1]) < 1e-6) continue;
    if (out.length >= 2) {
      const a = out[out.length - 2];
      const b = last;
      if ((Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(b[0] - p[0]) < 1e-6) || (Math.abs(a[1] - b[1]) < 1e-6 && Math.abs(b[1] - p[1]) < 1e-6)) out.pop();
    }
    out.push(p);
  }
  return out;
}

/** A small binary heap of [cost, state]. */
function heap() {
  const a = [];
  return {
    get size() { return a.length; },
    push(cost, state) {
      a.push([cost, state]);
      let i = a.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (a[p][0] < a[i][0] || (a[p][0] === a[i][0] && a[p][1] <= a[i][1])) break;
        [a[p], a[i]] = [a[i], a[p]];
        i = p;
      }
    },
    pop() {
      const top = a[0];
      const last = a.pop();
      if (a.length) {
        a[0] = last;
        let i = 0;
        for (;;) {
          const l = 2 * i + 1;
          const r = l + 1;
          let m = i;
          const less = (x, y) => a[x][0] < a[y][0] || (a[x][0] === a[y][0] && a[x][1] < a[y][1]);
          if (l < a.length && less(l, m)) m = l;
          if (r < a.length && less(r, m)) m = r;
          if (m === i) break;
          [a[m], a[i]] = [a[i], a[m]];
          i = m;
        }
      }
      return top;
    },
  };
}

const sorted = (values) => [...new Set(values)].sort((a, b) => a - b);
const withMiddles = (values) => {
  const out = [];
  for (let i = 0; i < values.length; i++) {
    out.push(values[i]);
    if (i + 1 < values.length) out.push((values[i] + values[i + 1]) / 2);
  }
  return out;
};
const lowerIndex = (list, v) => {
  let lo = 0;
  let hi = list.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (list[mid] < v) lo = mid + 1;
    else hi = mid;
  }
  return lo;
};

/**
 * A line from source to target around the obstacles (boxes from blockingBoxes), or null when there is
 * no way around. start/end: the ends the usual route uses (on each box's edge); a pinned end keeps its
 * place, a free one may leave from the middle of another side.
 * → { points: [[x, y], ...] from the source's edge to the target's, startSide, endSide, startMoved, endMoved } | null
 */
export function routeAround({ source, target, start, end, obstacles, startPinned = false, endPinned = false, margin = ORTHO.margin, bend = ORTHO.bend }) {
  let obs = obstacles || [];
  if (obs.length > ORTHO.maxObstacles) {
    const mx = (start[0] + end[0]) / 2;
    const my = (start[1] + end[1]) / 2;
    const dist = (b) => Math.hypot(b.x + b.width / 2 - mx, b.y + b.height / 2 - my);
    obs = [...obs].sort((a, b) => dist(a) - dist(b)).slice(0, ORTHO.maxObstacles);
  }
  const blocks = [...obs, source, target].map((b) => grow(b, margin));
  const free = (p) => !blocks.some((b) => strictlyIn(b, p[0], p[1]));

  // The ports each end may use: its usual one first (the middle of its side when the usual one is at a
  // corner), then the middle of each other side (a free end).
  const portsOf = (box, p, pinned) => {
    const side = sideOf(box, p);
    const ports = pinned || !nearCorner(box, p) ? [{ side, point: p, moved: false }] : [{ side, point: midOf(box, side), moved: true }];
    if (!pinned) for (const s of Object.keys(SIDES)) if (s !== side) ports.push({ side: s, point: midOf(box, s), moved: true });
    return ports
      .map((port) => ({ ...port, stub: stubOf(box, port.side, port.point, margin) }))
      .filter((port) => free(port.stub) && !obs.some((o) => segmentThrough(port.point, port.stub, grow(o, margin), 0.5)));
  };
  const starts = portsOf(source, start, startPinned);
  const ends = portsOf(target, end, endPinned);
  if (!starts.length || !ends.length) return null;

  // The grid: every block's sides and every stub, with the middles between them (lines then run down
  // the middle of a gap rather than along a note's margin when that is no longer).
  const xs = withMiddles(sorted([...blocks.flatMap((b) => [b.x, b.x + b.width]), ...starts.map((p) => p.stub[0]), ...ends.map((p) => p.stub[0])]));
  const ys = withMiddles(sorted([...blocks.flatMap((b) => [b.y, b.y + b.height]), ...starts.map((p) => p.stub[1]), ...ends.map((p) => p.stub[1])]));
  const W = xs.length;
  const H = ys.length;
  const at = (i, j) => j * W + i;
  // what is blocked: grid points strictly inside a block, and steps whose middle is inside one
  const nodeBlocked = new Uint8Array(W * H);
  const stepXBlocked = new Uint8Array(W * H); // from (i, j) to (i + 1, j)
  const stepYBlocked = new Uint8Array(W * H); // from (i, j) to (i, j + 1)
  for (const b of blocks) {
    const i0 = lowerIndex(xs, b.x);
    const i1 = lowerIndex(xs, b.x + b.width);
    const j0 = lowerIndex(ys, b.y);
    const j1 = lowerIndex(ys, b.y + b.height);
    for (let j = j0; j <= j1 && j < H; j++) {
      for (let i = i0; i <= i1 && i < W; i++) {
        if (strictlyIn(b, xs[i], ys[j])) nodeBlocked[at(i, j)] = 1;
        if (i + 1 < W && strictlyIn(b, (xs[i] + xs[i + 1]) / 2, ys[j])) stepXBlocked[at(i, j)] = 1;
        if (j + 1 < H && strictlyIn(b, xs[i], (ys[j] + ys[j + 1]) / 2)) stepYBlocked[at(i, j)] = 1;
      }
    }
  }
  const indexOf = (p) => {
    const i = lowerIndex(xs, p[0]);
    const j = lowerIndex(ys, p[1]);
    return i < W && j < H && xs[i] === p[0] && ys[j] === p[1] ? at(i, j) : -1;
  };

  // Shortest path (length, plus an elbow's cost per turn) from any start stub to any end stub.
  const N = W * H * 4;
  const cost = new Float64Array(N).fill(Infinity);
  const prev = new Int32Array(N).fill(-1);
  const startOf = new Int32Array(N).fill(-1);
  const q = heap();
  starts.forEach((port, k) => {
    const n = indexOf(port.stub);
    if (n < 0) return;
    const s = n * 4 + dirOf(SIDES[port.side]);
    const c = Math.hypot(port.stub[0] - port.point[0], port.stub[1] - port.point[1]) + (port.moved ? 1 : 0);
    if (c < cost[s]) {
      cost[s] = c;
      startOf[s] = k;
      q.push(c, s);
    }
  });
  const goals = new Map();
  ends.forEach((port, k) => {
    const n = indexOf(port.stub);
    if (n >= 0 && !goals.has(n)) goals.set(n, []);
    if (n >= 0) goals.get(n).push(k);
  });
  let best = null;
  while (q.size) {
    const [c, s] = q.pop();
    if (c > cost[s]) continue;
    if (best && c >= best.cost) break;
    const n = s >> 2;
    const d = s & 3;
    if (goals.has(n)) {
      for (const k of goals.get(n)) {
        const port = ends[k];
        const inward = opposite(dirOf(SIDES[port.side]));
        if (d === opposite(inward)) continue; // would run back over itself
        const total = c + (d === inward ? 0 : bend) + Math.hypot(port.stub[0] - port.point[0], port.stub[1] - port.point[1]) + (port.moved ? 1 : 0);
        if (!best || total < best.cost) best = { cost: total, state: s, end: k };
      }
    }
    const i = n % W;
    const j = (n - i) / W;
    for (let nd = 0; nd < 4; nd++) {
      if (nd === opposite(d)) continue;
      let ni = i;
      let nj = j;
      if (nd === 0) { if (i + 1 >= W || stepXBlocked[at(i, j)]) continue; ni = i + 1; }
      else if (nd === 1) { if (i === 0 || stepXBlocked[at(i - 1, j)]) continue; ni = i - 1; }
      else if (nd === 2) { if (j + 1 >= H || stepYBlocked[at(i, j)]) continue; nj = j + 1; }
      else { if (j === 0 || stepYBlocked[at(i, j - 1)]) continue; nj = j - 1; }
      const m = at(ni, nj);
      if (nodeBlocked[m]) continue;
      const next = m * 4 + nd;
      const nc = c + Math.abs(xs[ni] - xs[i]) + Math.abs(ys[nj] - ys[j]) + (nd === d ? 0 : bend);
      if (nc < cost[next]) {
        cost[next] = nc;
        prev[next] = s;
        startOf[next] = startOf[s];
        q.push(nc, next);
      }
    }
  }
  if (!best) return null;
  const path = [];
  for (let s = best.state; s >= 0; s = prev[s]) path.push([xs[(s >> 2) % W], ys[Math.floor((s >> 2) / W)]]);
  path.reverse();
  const first = starts[startOf[best.state]];
  const last = ends[best.end];
  return {
    points: simplify([first.point, ...path, last.point]),
    startSide: first.side,
    endSide: last.side,
    startMoved: first.moved,
    endMoved: last.moved,
  };
}

/**
 * Whether a route leaves each free end straight out of its side and never runs back over an end: its
 * first run is across the source's side (not along its edge), its last across the target's, neither
 * leaves from a corner, and no run in between enters either end. (The usual elbows from an end near a note's corner ran along that
 * note's edge, under the label and the plug dots: "routes requests to [HTTPS]", owner 2026-12-02.)
 */
export function hugsNoEnd(points, source, target, startPinned = false, endPinned = false) {
  if (points.length < 2) return true;
  const across = (box, p, q) => {
    const side = sideOf(box, p);
    const horizontal = Math.abs(p[1] - q[1]) < 1e-6;
    return side === "left" || side === "right" ? horizontal : !horizontal || Math.abs(p[0] - q[0]) < 1e-6;
  };
  const first = points[0];
  const last = points[points.length - 1];
  if (!startPinned && (!across(source, first, points[1]) || nearCorner(source, first))) return false;
  if (!endPinned && (!across(target, last, points[points.length - 2]) || nearCorner(target, last))) return false;
  const middle = points.slice(1, -1);
  if (middle.length >= 2 && (pathThrough(middle, source) || pathThrough(middle, target))) return false;
  return true;
}

/**
 * The same two ends, each left straight out of its side: an L when one side is upright and the other
 * flat, a Z between parallel sides that face each other, a U (a margin past the farther end) when they
 * face the same way. Null when a run would have to go back into its own note.
 */
export function squareFromSides(p1, p2, side1, side2, margin = ORTHO.margin) {
  const v1 = SIDES[side1];
  const v2 = SIDES[side2];
  const out = (p, v, q) => (q[0] - p[0]) * v[0] + (q[1] - p[1]) * v[1] > 1e-6;
  const upright1 = v1[0] === 0;
  if (upright1 !== (v2[0] === 0)) {
    const corner = upright1 ? [p1[0], p2[1]] : [p2[0], p1[1]];
    return out(p1, v1, corner) && out(p2, v2, corner) ? simplify([p1, corner, p2]) : null;
  }
  const k = upright1 ? 1 : 0;
  const v = v1[k];
  const at = v !== v2[k] ? (p1[k] + p2[k]) / 2 : v < 0 ? Math.min(p1[k], p2[k]) - margin : Math.max(p1[k], p2[k]) + margin;
  const a = upright1 ? [p1[0], at] : [at, p1[1]];
  const b = upright1 ? [p2[0], at] : [at, p2[1]];
  if (!out(p1, v1, a) || !out(p2, v2, b)) return null;
  return simplify([p1, a, b, p2]);
}

/**
 * An orthogonal line's points: the usual elbows, or a route around the notes those run through.
 * source/target: the ends' boxes; start/end: the usual ends on their edges (start/end centers c1/c2);
 * boxes: every other note's box (filtered here by blockingBoxes).
 */
export function orthogonalPoints({ source, target, start, end, c1, c2, curveRadius = 20, boxes = [], startPinned = false, endPinned = false }) {
  const usual = defaultOrthogonal(start, end, c1, c2, curveRadius);
  // Whether a box blocks costs a pass over every box (is it a frame?), so only the boxes the usual
  // route runs through are asked first, and only the nearest blocking ones when it must go around
  // (the most routeAround considers): a line on a slate of a thousand notes stays well under a
  // millisecond when its usual route is clear (it took about one before), and routing stops growing
  // with the square of the notes.
  const blocks = blockerOf(boxes, source, target);
  const clear = (points) => !boxes.some((b) => b && pathThrough(points, b) && blocks(b));
  if (clear(usual) && hugsNoEnd(usual, source, target, startPinned, endPinned)) return { points: usual, routed: null };
  // The usual elbows ran along an end's edge (or through a note): the same ends, each left straight out
  // of its side, when that is clear. Each line keeps its own place on the side, so the lines out of a
  // note with many (a mind map's center) stay apart instead of sharing one side's middle.
  const square = squareFromSides(start, end, sideOf(source, start), sideOf(target, end));
  if (square && clear(square) && hugsNoEnd(square, source, target, startPinned, endPinned)) return { points: square, routed: null };
  const mx = (start[0] + end[0]) / 2;
  const my = (start[1] + end[1]) / 2;
  const dist = (b) => Math.hypot(b.x + b.width / 2 - mx, b.y + b.height / 2 - my);
  const blocking = [];
  for (const b of boxes.filter(Boolean).sort((a, b2) => dist(a) - dist(b2))) {
    if (!blocks(b)) continue;
    blocking.push(b);
    if (blocking.length >= ORTHO.maxObstacles) break;
  }
  const routed = routeAround({ source, target, start, end, obstacles: blocking, startPinned, endPinned });
  return routed ? { points: routed.points, routed } : { points: usual, routed: null };
}
