/**
 * What the alignment guides (core/alignGuides.ts) also know when there is a page: its margins and safe lines, places with
 * equal gaps, and how far things are, said in the page's own unit. The page's edges and middle are there already, since a
 * page is a note. Drawn for the view only: never saved, sent or exported.
 */
import { rules } from "./rules";
import type { PageSize, PageUnit } from "./types";

/** left, top, right, bottom, in slate units (alignGuides.ts GuideBox). */
export interface Box { l: number; t: number; r: number; b: number }
export type Axis = "x" | "y";
/** A box's near and far side along an axis, and across it. */
const SIDES = { x: ["l", "r", "t", "b"], y: ["t", "b", "l", "r"] } as const;

/** A page's own lines, each as a box with no width (or no height): its margin, then its safe lines where they differ. */
export function pageLines(page: PageSize, at: Box): Box[] {
  const lines = new Map<string, Box>();
  for (const { top, right, bottom, left } of [rules.keepIn({ ...page, safe: undefined }), rules.keepIn({ ...page, margin: 0 })]) {
    if (left) lines.set(`x${left}`, { ...at, l: at.l + left, r: at.l + left });
    if (right) lines.set(`-x${right}`, { ...at, l: at.r - right, r: at.r - right });
    if (top) lines.set(`y${top}`, { ...at, t: at.t + top, b: at.t + top });
    if (bottom) lines.set(`-y${bottom}`, { ...at, t: at.b - bottom, b: at.b - bottom });
  }
  return [...lines.values()];
}

/** A place where a moving box leaves equal gaps: how far it is from there, and each gap as it is now. */
export interface EqualGap { shift: number; gaps: Array<[from: number, to: number]> }
/**
 * Every place along an axis, within `reach`, where the box would leave equal gaps: midway between its two neighbors, or
 * as far from one as that one is from the next. `walls` are the page's two edges, which count as neighbors.
 */
export function equalGaps(axis: Axis, box: Box, others: readonly Box[], walls: readonly [number, number] | null, reach: number): EqualGap[] {
  const [near, far, start, end] = SIDES[axis], from = box[near], to = box[far], size = to - from;
  const row = others.filter((other) => other[start] < box[end] && other[end] > box[start]).map((other) => [other[near], other[far]] as const);
  type Span = readonly [number, number];
  const before = (edge: number, slack = 0): Span | undefined =>
    row.filter(([, b]) => b <= edge + slack).sort((p, q) => q[1] - p[1])[0] ?? (walls && walls[0] <= edge + slack ? [-Infinity, walls[0]] : undefined);
  const after = (edge: number, slack = 0): Span | undefined =>
    row.filter(([a]) => a >= edge - slack).sort((p, q) => p[0] - q[0])[0] ?? (walls && walls[1] >= edge - slack ? [walls[1], Infinity] : undefined);
  const left = before(from, reach), right = after(to, reach), found: EqualGap[] = [];
  const add = (target: number, room: number, gaps: EqualGap["gaps"]) => {
    if (room > 0.5 && Math.abs(target - from) < reach) found.push({ shift: target - from, gaps });
  };
  // Between the page's two edges is its middle, which has a guide of its own.
  if (left && right && (Number.isFinite(left[0]) || Number.isFinite(right[1]))) {
    const room = (right[0] - left[1] - size) / 2;
    add(left[1] + room, room, [[left[1], from], [to, right[0]]]);
  }
  const next = left && Number.isFinite(left[0]) && before(left[0]);
  if (next) add(left[1] + left[0] - next[1], left[0] - next[1], [[next[1], left[0]], [left[1], from]]);
  const last = right && Number.isFinite(right[1]) && after(right[1]);
  if (last) add(right[0] - (last[0] - right[1]) - size, last[0] - right[1], [[to, right[0]], [right[1], last[0]]]);
  return found.sort((p, q) => Math.abs(p.shift) - Math.abs(q.shift));
}

/** A distance as a person reads it: whole pixels, hundredths of an inch, tenths of a millimeter. */
export const DECIMALS: Record<PageUnit, number> = { px: 0, in: 2, mm: 1 };
export const distance = (units: number, unit: PageUnit) => `${rules.tidy(rules.fromUnits(units, unit), DECIMALS[unit])}${unit === "px" ? "" : ` ${unit}`}`;

/** The guides as a drag calls them (core/alignGuides.ts). */
interface Guides {
  GUIDE_TOLERANCE_PX: number;
  GUIDE_TOLERANCE_TOUCH_PX: number;
  place(node: any, x: number, y: number, event?: any): { x: number; y: number };
  hide(node: any): void;
  end(node: any): void;
}

/**
 * The guides on a slate with a page: the same ones, asked about a stand-in for the slate that also has the page's lines as
 * notes to line up with, and the notes a dragged page takes along left out. Over that come equal gaps and distances.
 */
export function withPages(guides: Guides): Guides {
  const drags = new WeakMap<object, ReturnType<typeof begin>>();
  const upright = (options: any): Box => { const { x, y, width, height } = rules.frameOf(options); return { l: x, t: y, r: x + width, b: y + height }; };

  function begin(node: any) {
    const { slate } = node, page = rules.pageIn(node.options), from = node.preDragPosition ?? node.options;
    const towed: any[] = node._groupDragSiblings ?? [], moving = new Set<any>([node, ...towed.map((each) => each.node)]);
    const still: any[] = slate.nodes.allNodes.filter((note: any) => !moving.has(note) || note === node);
    const pages = still.filter((note) => note !== node && rules.pageIn(note.options) && !rules.frameOf(note.options).angle).map(({ options }) => ({ options, box: upright(options), notes: null as Box[] | null })).reverse();
    const lines = page ? [] : pages.flatMap(({ options, box }) => pageLines(rules.pageIn(options)!, box)).map(({ l, t, r, b }) => ({ options: { x: l, y: t, width: r - l, height: b - t } }));
    const nodes = { allNodes: [...still.filter((note) => note !== node), ...lines] };
    // A page lines up by its own box, not by what hangs over its edge.
    const beside = page ? towed.filter((each) => rules.pageIn(each.node.options)) : towed;
    const stand = Object.create(node, { slate: { value: Object.create(slate, { nodes: { value: nodes } }) }, _groupDragSiblings: { value: beside } });
    const boxes = [{ node, x: from.x ?? 0, y: from.y ?? 0 }, ...beside].map((each) => rules.boundsOf(rules.cornersOf(rules.frameOf({ ...each.node.options, x: each.x, y: each.y }))));
    const off = {
      l: Math.min(...boxes.map(({ l }) => l)) - (from.x ?? 0), t: Math.min(...boxes.map(({ t }) => t)) - (from.y ?? 0),
      r: Math.max(...boxes.map(({ r }) => r)) - (from.x ?? 0), b: Math.max(...boxes.map(({ b }) => b)) - (from.y ?? 0),
    };
    const on = slate.options?.viewPort?.alignmentGuides !== false && !slate.isReadOnly?.();
    return { stand, still, pages, off, on, group: undefined as any };
  }
  type Drag = ReturnType<typeof begin>;

  /** What is round the box: the page it is over and the notes there, or, for a page, the other pages. */
  const scene = ({ pages, still, stand }: Drag, box: Box) => {
    const own = rules.pageIn(stand.options);
    if (own) return { box: null, size: own, notes: pages.map((page) => page.box) };
    const x = (box.l + box.r) / 2, y = (box.t + box.b) / 2;
    const page = pages.find(({ box: at }) => at.l <= x && at.r >= x && at.t <= y && at.b >= y);
    if (!page) return null;
    page.notes ??= still.filter((note) => note.options.pageId === page.options.id && note.options.id !== stand.options.id && !rules.frameOf(note.options).angle).map(({ options }) => upright(options));
    return { box: page.box, size: rules.pageIn(page.options)!, notes: page.notes };
  };
  type Scene = NonNullable<ReturnType<typeof scene>>;
  const gapOf = (axis: Axis, box: Box, { notes, box: page }: Scene, reach: number): EqualGap | undefined => {
    const [near, far] = SIDES[axis];
    return equalGaps(axis, box, notes, page && [page[near], page[far]], reach)[0];
  };

  function draw(drag: Drag, box: Box, now: Scene | null, reach: number, zoom: number) {
    const marks: Array<{ axis: Axis; from: number; to: number }> = [];
    for (const axis of now ? (["x", "y"] as const) : []) {
      const [near, far] = SIDES[axis], { box: page, size } = now!, equal = gapOf(axis, box, now!, reach);
      if (equal) marks.push(...equal.gaps.map(([from, to]) => ({ axis, from, to })));
      else if (page) {
        // On one of the page's own lines, the note's distance from the page's edge is shown.
        const own = [page, ...pageLines(size, page)].flatMap((each) => [each[near], each[far], (page[near] + page[far]) / 2]);
        const at = (edge: number) => own.some((each) => Math.abs(each - edge) <= reach), middle = at((box[near] + box[far]) / 2);
        if (at(box[near]) || middle) marks.push({ axis, from: page[near], to: box[near] });
        if (at(box[far]) || middle) marks.push({ axis, from: box[far], to: page[far] });
      }
    }
    const shown = marks.filter(({ from, to }) => to - from > 0.5), { slate } = drag.stand;
    if (!shown.length) return clear(drag);
    drag.group ??= slate.canvas.group().attr({ "pointer-events": "none", "data-sb-guides": "", "data-export-never": "" });
    drag.group.front();
    // The guides' own two colors (core/alignGuides.ts).
    const color = rules.isDark(slate.options?.containerStyle?.backgroundColor) ? "#ff6fae" : "#e5177b";
    const px = 1 / zoom, tick = 4 * px, n = (value: number) => rules.tidy(value, 2);
    drag.group.node.innerHTML = shown.map(({ axis, from, to }) => {
      const across = axis === "x" ? (box.t + box.b) / 2 : (box.l + box.r) / 2;
      const p = (along: number, off = 0) => (axis === "x" ? [n(along), n(across + off)] : [n(across + off), n(along)]), [x, y] = p((from + to) / 2);
      const line = (one: number[], other: number[]) => `M${one.join(" ")}L${other.join(" ")}`;
      return `<path d="${line(p(from), p(to))}${line(p(from, -tick), p(from, tick))}${line(p(to, -tick), p(to, tick))}" fill="none" stroke="${color}" stroke-width="${n(px)}"/>`
        + `<text data-sb-distance="" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="${n(11 * px)}" font-weight="600" fill="${color}" stroke="#ffffff" stroke-width="${n(3 * px)}" paint-order="stroke">${distance(to - from, now!.size.unit)}</text>`;
    }).join("");
  }
  function clear(drag: Drag | undefined) {
    drag?.group?.remove();
    if (drag) drag.group = undefined;
  }

  return {
    ...guides,
    place(node, x, y, event) {
      let drag = drags.get(node);
      if (!drag) drags.set(node, (drag = begin(node)));
      const { slate } = node, source = event?.detail?.event ?? event, at = { ...guides.place(drag.stand, x, y, event) };
      if (!drag.on || source?.altKey) {
        clear(drag);
        return at;
      }
      const zoom = slate.getZoom?.() || 1, snap = Boolean(slate.options?.viewPort?.snapToObjects), touch = `${source?.type}`.startsWith("touch");
      const reach = (touch ? guides.GUIDE_TOLERANCE_TOUCH_PX : guides.GUIDE_TOLERANCE_PX) / zoom, { off } = drag;
      const boxAt = (left: number, top: number): Box => ({ l: left + off.l, t: top + off.t, r: left + off.r, b: top + off.b });
      if (snap) {
        // Equal gaps win only where nothing lines up.
        const grid = slate.grid?.snapPoint?.(x, y) ?? { x, y }, box = boxAt(x, y), now = scene(drag, box);
        for (const axis of now ? (["x", "y"] as const) : []) {
          const gap = Math.abs(at[axis] - grid[axis]) < 1e-6 ? gapOf(axis, box, now!, reach) : undefined;
          if (gap) at[axis] = (axis === "x" ? x : y) + gap.shift;
        }
      }
      const box = boxAt(at.x, at.y);
      draw(drag, box, scene(drag, box), snap ? 0.01 : reach, zoom);
      return at;
    },
    hide(node) {
      const drag = drags.get(node);
      if (drag) guides.hide(drag.stand);
      clear(drag);
    },
    end(node) {
      const drag = drags.get(node);
      drags.delete(node);
      guides.end(drag?.stand ?? node);
      clear(drag);
    },
  };
}
