/**
 * A stored slate's lines as the canvas draws them, without a canvas (slateboxjs/lines: pure, no DOM,
 * safe on a server).
 *
 * Owner bug 2026-12-02: in the presenter the connecting lines of the Living architecture's Containers
 * view ran over the notes and through the App server box and the Keycloak octagon, while the canvas
 * drew them under the notes and around the boxes. Every picture of a slate that is not the live canvas
 * (the server's SVG and PNG export, the agents' slate view, an attestation's picture) drew its own lines:
 * straight or bowed between the notes' middles, all of them under every note or over all of them.
 * They now take both from here:
 *
 * - where the lines sit in the paint order (core/lineLayer.ts): over the frames at the back (a
 *   boundary, a lane; a note's own icon does not make it a frame) and under every other note;
 * - each line's path (vendor utils/connectorPath.js, the very function the canvas draws with): its ends
 *   on the notes' real outlines, an orthogonal line's elbows routed around the notes in its way
 *   (utils/orthoRoute.js), a curved line's bow, the arrowheads, and where its label sits.
 *
 * The notes are read as stored (x/y as the canvas holds them, else the v1 xPos/yPos), in the order the canvas
 * paints them (the slate's list order).
 */
import { firstNoteOverLines } from "./lineLayer";
import { notePos } from "./notePos";
import { resolveShapePath, shapePathAt } from "./ShapeRegistry";
import { edgeSamples, pathBBox } from "./PathGeometry";
// @ts-ignore: plain JS vendor module
import { connectorPath, markerSize } from "../vendor/svg-connectable/utils/connectorPath.js";

type Pt = [number, number];
export interface LineBox { x: number; y: number; width: number; height: number }

/** A note as the lines read it. */
export interface LineNote extends LineBox {
  id: string;
  groupId?: string;
  /** Turned this many degrees about its middle. */
  rotate: number;
  /** Left out of the obstacles (a comment, a hidden note). */
  ignored: boolean;
  /** The outline the canvas draws it with (its path's edge points, in the path's own space), or null for a plain box. */
  outline: Pt[][] | null;
  /** The outline's own box (what the canvas's nested <svg> maps onto the note's box). */
  outlineBox: LineBox | null;
  /** The path data the canvas draws the outline with, which its lines' edge points come from. */
  outlinePath?: string | null;
  /** A circle keeps its aspect (the canvas's preserveAspectRatio meet). */
  keepAspect: boolean;
  /** Its words when they sit at its top (a frame's title), which the router measures and lines go around. */
  words?: { text: string; fontSize?: unknown; lineHeight?: unknown; textXAlign?: unknown; textYAlign: "top" };
}

/** One line, drawn. Points are in canvas units. */
export interface SlateLine {
  id: string;
  from: string;
  to: string;
  type: "curved" | "orthogonal" | "straight";
  /** The path data, exactly as the canvas draws it (stopped at each arrowhead's base). */
  d: string;
  /** The path's commands ([["M", x, y], ["L", x, y] | ["C", …] | ["Q", …]]). */
  commands: Array<[string, ...number[]]>;
  /** Each arrowhead: its tip (on the note's edge), its length and the direction it points (radians). */
  arrowStart: { tip: Pt; size: number; angle: number } | null;
  arrowEnd: { tip: Pt; size: number; angle: number } | null;
  /** The line's width, and its label with the point it is centred on (the canvas's Arial chip). */
  width: number;
  label: string | null;
  labelAt: Pt | null;
  /** The label's size in px, as the canvas draws it: the line's labelFontSize (8 to 72) or 13. */
  labelSize: number;
}

export interface SlateLineLayout {
  /** The notes painted under the lines (the frames at the back), in paint order. Every other note paints over them. */
  under: string[];
  lines: SlateLine[];
}

const finite = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);
/** A line's label size in px: the canvas's rule (vendor svg.connectable labelFontSizeOf), its labelFontSize (8 to 72) or 13. */
export const labelFontSizeOf = (size: unknown): number => (finite(size) ? Math.min(72, Math.max(8, size)) : 13);
const num = (v: unknown, fallback = 0) => (finite(Number(v)) && v !== null && v !== "" ? Number(v) : fallback);

/** The canvas's line types (core/Connector.ts typeMap); a line that names none is curved. */
const TYPES: Record<string, SlateLine["type"]> = { bezier: "curved", curved: "curved", orthogonal: "orthogonal", straight: "straight", linear: "straight" };
export const lineTypeOf = (association: any): SlateLine["type"] =>
  association?.lineType ? TYPES[String(association.lineType)] || "curved" : "curved";

/** The canvas's least elbow for an orthogonal line (core/Connector.ts default curveRadius). */
const CURVE_RADIUS = 30;
function outlineOf(o: any): { outline: Pt[][] | null; outlineBox: LineBox | null; outlinePath: string | null; keepAspect: boolean } {
  const none = { outline: null, outlineBox: null, outlinePath: null, keepAspect: false };
  // A note drawn from its own artwork (svgContent) or a picture: its box.
  if (o.svgContent || o.image) return none;
  const def = resolveShapePath(o.shape, o.vectorPath);
  if (!def) return none;
  const width = num(o.width), height = num(o.height);
  const sized = shapePathAt(def, width, height);
  const path = sized ? sized.path : def.path;
  // The canvas's rule (core/Node.ts, utils/geometry.js): the drawn path's own bounds are its box (the nested <svg>'s
  // viewBox, wherever the path sits) and its edge points are the outline; a path with no points is a plain box. A path
  // an older writer stored in canvas coordinates (around 10000, the v1 quick-add sticky notes) was read here with the
  // shape checker's parser, which takes no number past 10000, so such a note was a box and its lines ended on the box
  // (TEST /canvas/55d34d54ef 2026-12-15: 16 of 20 lines, up to 21.9 px from the canvas, the exports and Present).
  let samples: Pt[];
  let box: LineBox = { x: 0, y: 0, width, height };
  try {
    samples = edgeSamplesOf(path).map((p) => [p.x, p.y] as Pt);
    if (!sized) {
      const bb = pathBBox(path);
      box = { x: bb.x, y: bb.y, width: bb.width, height: bb.height };
    }
  } catch {
    return none;
  }
  if (!samples.length || !(box.width > 0) || !(box.height > 0) || !finite(box.x) || !finite(box.y)) return none;
  return { outline: [samples], outlineBox: box, outlinePath: path, keepAspect: String(o.vectorPath || o.shape || "").toLowerCase() === "circle" };
}

/** The notes of a stored slate (or of a canvas's options), in the order the canvas paints them. */
export function lineNotesOf(slate: any): LineNote[] {
  const out: LineNote[] = [];
  for (const node of Array.isArray(slate?.nodes) ? slate.nodes : []) {
    const o = node?.options ?? node;
    if (!o || o.id === undefined || o.id === null) continue;
    const rotate = num(typeof o.rotate === "object" && o.rotate ? o.rotate.rotationAngle : o.rotate, 0);
    out.push({
      id: String(o.id),
      // x/y before the v1 xPos/yPos (notePos), as the engine reads them (compat.ts v1NodeToV2): a note that
      // holds both (a live canvas's options after a move) has its fresh place in x/y and a stale v1 copy in xPos.
      ...notePos(o, 0),
      width: num(o.width),
      height: num(o.height),
      ...(o.groupId ? { groupId: String(o.groupId) } : {}),
      rotate,
      ignored: Boolean(o.isComment || o.hidden),
      ...(o.textYAlign === "top" && o.text ? { words: { text: String(o.text), fontSize: o.fontSize, lineHeight: o.lineHeight, textXAlign: o.textXAlign, textYAlign: "top" as const } } : {}),
      ...outlineOf(o),
    });
  }
  return out;
}

/** Every line a stored slate holds (each note's associations, each once). One that doesn't name the note it starts at starts at the note that holds it, as the canvas reads it. */
export function associationsOf(slate: any): any[] {
  const seen = new Set<string>();
  const out: any[] = [];
  for (const node of Array.isArray(slate?.nodes) ? slate.nodes : []) {
    for (const a of node?.relationships?.associations ?? []) {
      const parentId = a?.parentId ?? node.options?.id;
      if (parentId == null || a?.childId == null || (a.parentId == null && String(a.childId) === String(parentId))) continue;
      const key = a.id ? `id:${a.id}` : `${parentId}->${a.childId}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(a.parentId == null ? { ...a, parentId } : a);
    }
  }
  return out;
}

const turn = (p: Pt, c: Pt, deg: number): Pt => {
  if (!deg) return p;
  const r = (deg * Math.PI) / 180, cos = Math.cos(r), sin = Math.sin(r);
  const dx = p[0] - c[0], dy = p[1] - c[1];
  return [c[0] + dx * cos - dy * sin, c[1] + dx * sin + dy * cos];
};
const middle = (n: LineBox): Pt => [n.x + n.width / 2, n.y + n.height / 2];

/** A note's box on the canvas (turned: the box around its turned corners). */
export function turnedBox(n: LineNote): LineBox {
  if (!n.rotate) return { x: n.x, y: n.y, width: n.width, height: n.height };
  const c = middle(n);
  const corners = [[n.x, n.y], [n.x + n.width, n.y], [n.x, n.y + n.height], [n.x + n.width, n.y + n.height]].map((p) => turn(p as Pt, c, n.rotate));
  const xs = corners.map((p) => p[0]), ys = corners.map((p) => p[1]);
  const x = Math.min(...xs), y = Math.min(...ys);
  return { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
}

/**
 * edgeSamples by path data, kept for the notes and line ends of a layout: every end of every line on a note reads its
 * outline points, and a custom shape's path takes about a millisecond to sample (the canvas keeps them on its path
 * element the same way). The points are read, never changed.
 */
const recentEdgeSamples = new Map<string, ReturnType<typeof edgeSamples>>();
const RECENT_EDGE_SAMPLES = 64;
function edgeSamplesOf(path: string | null | undefined): ReturnType<typeof edgeSamples> {
  if (!path) return [];
  let points = recentEdgeSamples.get(path);
  if (!points) {
    points = edgeSamples(path);
    if (recentEdgeSamples.size >= RECENT_EDGE_SAMPLES) recentEdgeSamples.delete(recentEdgeSamples.keys().next().value as string);
    recentEdgeSamples.set(path, points);
  }
  return points;
}

/** A local outline point on the canvas: the outline's box mapped onto the note's box, then turned. */
function placeOutline(n: LineNote): Pt[] {
  const ob = n.outlineBox!;
  let sx = n.width / ob.width, sy = n.height / ob.height, ox = n.x, oy = n.y;
  if (n.keepAspect) {
    const s = Math.min(sx, sy);
    ox += (n.width - ob.width * s) / 2;
    oy += (n.height - ob.height * s) / 2;
    sx = sy = s;
  }
  // The points the canvas takes (utils/geometry.js): the drawn path's data flattened, at most 2048 (edgeSamples).
  const local: Pt[] = edgeSamplesOf(n.outlinePath).map((p) => [p.x, p.y] as Pt);
  const c = middle(n);
  return local.map(([lx, ly]) => turn([ox + (lx - ob.x) * sx, oy + (ly - ob.y) * sy], c, n.rotate));
}

/**
 * Where a line from the note's middle toward `target` meets the note's edge (utils/geometry.js
 * getClosestPointOnEdge): on its drawn outline, else on its box.
 */
export function edgeToward(n: LineNote, target: Pt): Pt {
  const c = middle(n);
  if (n.outline && n.outlineBox) {
    const samples = placeOutline(n);
    const dirX = target[0] - c[0], dirY = target[1] - c[1];
    const dm = Math.hypot(dirX, dirY) || 1;
    const ux = dirX / dm, uy = dirY / dm;
    let best: Pt | null = null, bestScore = -Infinity;
    for (const [wx, wy] of samples) {
      const px = wx - c[0], py = wy - c[1];
      const score = px * ux + py * uy - Math.abs(px * uy - py * ux) * 1.5;
      if (score > bestScore) { bestScore = score; best = [wx, wy]; }
    }
    if (best) return best;
  }
  // The box: where the ray from the middle leaves it (in the note's own, unturned frame).
  const local = turn(target, c, -n.rotate);
  const dx = local[0] - c[0], dy = local[1] - c[1];
  const d = Math.hypot(dx, dy);
  if (!d) return c;
  const ux = dx / d, uy = dy / d;
  const hits: Array<[number, number, number]> = [];
  const left = n.x, right = n.x + n.width, top = n.y, bottom = n.y + n.height;
  if (ux) for (const xEdge of [left, right]) { const t = (xEdge - c[0]) / ux, y = c[1] + t * uy; if (y >= top && y <= bottom && t > 0) hits.push([xEdge, y, t]); }
  if (uy) for (const yEdge of [top, bottom]) { const t = (yEdge - c[1]) / uy, x = c[0] + t * ux; if (x >= left && x <= right && t > 0) hits.push([x, yEdge, t]); }
  if (!hits.length) return c;
  hits.sort((a, b) => a[2] - b[2]);
  return turn([hits[0][0], hits[0][1]], c, n.rotate);
}

/** A pinned end: its spot (0..1 of the note's box), turned with the note (utils/geometry.js anchorPointOnShape). */
const anchorOn = (n: LineNote, anchor: { x?: number; y?: number }): Pt =>
  turn([n.x + (anchor.x ?? 0.5) * n.width, n.y + (anchor.y ?? 0.5) * n.height], middle(n), n.rotate);

/** A pinned end's outward edge normal (utils/geometry.js edgeNormalAt). */
function normalAt(n: LineNote, p: Pt): Pt | null {
  if (!n.width || !n.height) return null;
  const c = middle(n);
  const local = turn(p, c, -n.rotate);
  const nx = (local[0] - n.x) / n.width, ny = (local[1] - n.y) / n.height;
  const m = Math.min(nx, 1 - nx, ny, 1 - ny);
  const v: Pt = m === nx ? [-1, 0] : m === 1 - nx ? [1, 0] : m === ny ? [0, -1] : [0, 1];
  const r = (n.rotate * Math.PI) / 180;
  return [v[0] * Math.cos(r) - v[1] * Math.sin(r), v[0] * Math.sin(r) + v[1] * Math.cos(r)];
}

const toward = (side: string, c: Pt): Pt =>
  side === "left" ? [c[0] - 1e5, c[1]] : side === "right" ? [c[0] + 1e5, c[1]] : side === "top" ? [c[0], c[1] - 1e5] : [c[0], c[1] + 1e5];

const fmt = (n: number) => String(Math.round(n * 100) / 100);
export const pathData = (commands: Array<[string, ...number[]]>) => commands.map(([c, ...v]) => c + v.map(fmt).join(" ")).join(" ");

/** Where along a drawn path a share (0..1) of its length lies (curves measured by their flattened length). */
function pointAlong(commands: Array<[string, ...number[]]>, share: number): Pt {
  const pts: Pt[] = [];
  let cur: Pt = [0, 0];
  for (const [c, ...v] of commands) {
    if (c === "M" || c === "L") { cur = [v[0], v[1]]; pts.push(cur); continue; }
    const steps = 32;
    for (let k = 1; k <= steps; k++) {
      const t = k / steps, u = 1 - t;
      if (c === "C") pts.push([u * u * u * cur[0] + 3 * u * u * t * v[0] + 3 * u * t * t * v[2] + t * t * t * v[4], u * u * u * cur[1] + 3 * u * u * t * v[1] + 3 * u * t * t * v[3] + t * t * t * v[5]]);
      else if (c === "Q") pts.push([u * u * cur[0] + 2 * u * t * v[0] + t * t * v[2], u * u * cur[1] + 2 * u * t * v[1] + t * t * v[3]]);
    }
    cur = [v[v.length - 2], v[v.length - 1]];
  }
  const lengths = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let left = lengths.reduce((s, l) => s + l, 0) * share;
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i] || i === lengths.length - 1) {
      const f = lengths[i] ? Math.min(1, left / lengths[i]) : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
    }
    left -= lengths[i];
  }
  return pts[0] ?? [0, 0];
}

/** The notes painted under the lines (lineLayer.ts firstNoteOverLines), given the notes in paint order. */
export function notesUnderLines(notes: LineNote[], linked: Set<string>): string[] {
  // As the canvas reads them (Slate.keepLinesUnderNotes): each note's own box, turn aside.
  const boxes = notes.map((n) => ({ x: n.x, y: n.y, width: n.width, height: n.height, id: n.id, groupId: n.groupId, linked: linked.has(n.id) }));
  const over = firstNoteOverLines(boxes);
  return (over ? boxes.slice(0, boxes.indexOf(over)) : boxes).map((b) => b.id);
}

/**
 * The lines of a stored slate, as the canvas draws them, and the notes painted under them. `slate` is a
 * slate's JSON (or anything with `nodes`: [{ options, relationships: { associations } }]); `only`: draw
 * just these lines (association ids, or "parent->child").
 */
export function slateLineLayout(slate: any, { only }: { only?: Iterable<string> } = {}): SlateLineLayout {
  const notes = lineNotesOf(slate);
  const byId = new Map(notes.map((n) => [n.id, n]));
  const associations = associationsOf(slate);
  const linked = new Set<string>();
  for (const a of associations) { linked.add(String(a.parentId)); linked.add(String(a.childId)); }
  const wanted = only ? new Set(Array.from(only, String)) : null;
  const lines: SlateLine[] = [];
  for (const a of associations) {
    const id = String(a.id ?? `${a.parentId}->${a.childId}`);
    if (wanted && !wanted.has(id) && !wanted.has(`${a.parentId}->${a.childId}`)) continue;
    const source = byId.get(String(a.parentId));
    const target = byId.get(String(a.childId));
    // A line to a bare point (targetPoint) or a missing note is not drawn here.
    if (!source || !target || a.targetPoint) continue;
    const type = lineTypeOf(a);
    const width = num(a.lineWidth, 0) || 3;
    const c1 = middle(source), c2 = middle(target);
    const p1 = a.sourceAnchor ? anchorOn(source, a.sourceAnchor) : edgeToward(source, c2);
    const p2 = a.targetAnchor ? anchorOn(target, a.targetAnchor) : edgeToward(target, c1);
    const showStart = a.showParentArrow === true;
    const showEnd = a.showChildArrow !== false;
    const size = markerSize(width);
    // The other notes, as Connector.otherNoteBoxes hands them to the router: not the ends, comments or hidden notes.
    const obstacles = type === "orthogonal"
      ? notes.filter((n) => n !== source && n !== target && !n.ignored && n.width > 0 && n.height > 0)
        .map((n) => ({ x: n.x, y: n.y, width: n.width, height: n.height, ...(n.groupId && { group: n.groupId }), ...(n.groupId && linked.has(n.id) && { linked: true }), ...n.words }))
      : null;
    const commands = connectorPath({
      type, p1, p2, c1, c2,
      sourceAnchored: Boolean(a.sourceAnchor), targetAnchored: Boolean(a.targetAnchor),
      sourceNormal: () => normalAt(source, p1), targetNormal: () => normalAt(target, p2),
      lineCurviness: a.lineCurviness, lineCurveType: a.lineCurveType, curveRadius: CURVE_RADIUS,
      obstacles, sourceBox: turnedBox(source), targetBox: turnedBox(target),
      startPinned: Boolean(a.sourceAnchor), endPinned: Boolean(a.targetAnchor),
      settle: (which: string, side: string) => (which === "source" ? edgeToward(source, toward(side, c1)) : edgeToward(target, toward(side, c2))),
      markerSourceSize: showStart ? size : 0, markerTargetSize: showEnd ? size : 0,
    }) as Array<[string, ...number[]]>;
    // Each arrowhead fills the gap the line leaves before the note's edge: from the line's end to its tip.
    // Every command (M, L, C, Q) ends with its points, so the points in a row give the line's ends and what is next to them.
    const all = commands.flatMap((c) => c.slice(1)) as number[];
    const pointAt = (i: number): Pt => [all[i], all[i + 1]];
    const startAt = pointAt(0);
    const afterStart = pointAt(2);
    const beforeEnd = pointAt(all.length - 4);
    const endAt = pointAt(all.length - 2);
    const angleOf = (from: Pt, to: Pt) => Math.atan2(to[1] - from[1], to[0] - from[0]);
    // The arrowhead goes straight on from the line's last run (or a curve's last tangent), as the canvas's marker does
    // (orient="auto"): a right-angled line may reach another side of the note than p1 or p2 (its route), and a run or a
    // curve shorter than its arrowhead ends nearer the note.
    const onFrom = (from: Pt, at: Pt): Pt => {
      const angle = angleOf(from, at);
      return [at[0] + Math.cos(angle) * size, at[1] + Math.sin(angle) * size];
    };
    const startTip: Pt = onFrom(afterStart, startAt);
    const endTip: Pt = showEnd ? onFrom(beforeEnd, endAt) : endAt;
    const label = a.label ? String(a.label) : null;
    const share = finite(a.labelPosition) ? Math.min(0.95, Math.max(0.05, a.labelPosition)) : 0.5;
    lines.push({
      id, from: source.id, to: target.id, type, d: pathData(commands), commands, width,
      arrowStart: showStart ? { tip: startTip, size, angle: angleOf(afterStart, startTip) } : null,
      arrowEnd: showEnd ? { tip: endTip, size, angle: angleOf(Math.hypot(endTip[0] - endAt[0], endTip[1] - endAt[1]) > 0.01 ? endAt : beforeEnd, endTip) } : null,
      label, labelAt: label ? pointAlong(commands, share) : null, labelSize: labelFontSizeOf(a.labelFontSize),
    });
  }
  return { under: notesUnderLines(notes, linked), lines };
}
