/** What a cutter follows: each solid seen from above, for the DXF and the SVG writer. */
import { CURVE_MM, noFlat } from "../check";
import { loopArea, loopBounds, pieces } from "../geom";
import { TOUCH } from "../loops";
import { hasRealSize, numberText } from "../units";
import { SolidRefusal } from "../refusal";
import { isStraight, overlaps, regionsAt, straightened, straightSolid, terrace } from "../terrace";
import type { Issue, Loop, P, Region, Solid, SolidModel, StopCode, WarnCode } from "../types";
import { extentOf } from "../volume";

/** Past this many points a file helps nobody. */
const MOST_POINTS = 400_000;

export const stop = (code: StopCode, solids: Solid[], message: string): never => {
  throw new SolidRefusal([{ code, level: "stop", noteIds: [...new Set(solids.flatMap((solid) => solid.noteIds))], message }]);
};
export const warn = (code: WarnCode, solids: Solid[], message: string, mm?: number): Issue =>
  ({ code, level: "warn", noteIds: [...new Set(solids.flatMap((solid) => solid.noteIds))], message, ...(mm === undefined ? {} : { mm }) });
/** "Arm", "Arm and Leg", "Arm, Leg and 3 more" */
export function named(solids: Solid[]): string {
  const names = solids.map((solid) => solid.name);
  if (names.length > 3) return `${names.slice(0, 2).join(", ")} and ${names.length - 2} more`;
  return names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/** An edge, a height or a hole too short to write. units: how long it is on the slate. Only one that shows there, or in the part's own size, is short for the real size's sake. */
export const tooShort = (solids: Solid[], units: number): never => {
  const name = named(solids.slice(0, 1)), size = Math.max(...solids.flatMap(({ regions }) => regions.map(({ outer }) => across(outer))));
  return units >= Math.min(TOUCH, size / 1000) ? stop("scale_needed", solids, `${name} is too small to write at this real size. Check the real size.`)
    : stop("edges_nearly_meet", solids, `${name} has two edges or two depths a hair apart, too close to write in this file. Move a hole or a note there a little, give the holes one depth, or make a 3MF file.`);
};
/** How far across a loop is on the slate. */
export const across = (loop: Loop): number => { const { min, max } = loopBounds([loop])!; return Math.max(max[0] - min[0], max[1] - min[1]); };

/** What every fabrication file needs before it is begun. → mm in a slate unit */
export function readyToMake(model: SolidModel): number {
  if (!hasRealSize({ mmPerUnit: model.space.mmPerUnit ?? undefined })) stop("scale_needed", [], "Set a real size first: say how wide one note is in real life.");
  if (!model.solids.length) stop("nothing_solid", [], "Nothing on this slate is solid.");
  return model.space.mmPerUnit!;
}

/** The first two solids that overlap, or nothing. */
export const firstOverlap = (model: SolidModel, plan = false): [Solid, Solid] | undefined =>
  (overlaps(model, plan) ?? stop("too_complex", model.solids, "Too many notes lie within each other to check them all. Export fewer at once."))[0];

export const overlapping = (a: Solid, b: Solid): string => `${a.name} and ${b.name} overlap. ${!a.groupId || a.groupId !== b.groupId ? "Group them to make one part."
  : Math.abs(a.base - b.base) > 1e-6 || Math.abs(a.thickness - b.thickness) > 1e-6 ? "They are in one group: give them the same thickness and height to make one part, or move them apart."
  : "They are in one group, but by so little that they do not join: move one so that they overlap by more, or not at all."}`;

export interface FlatPart {
  solid: Solid;
  /** The outline and what goes through it. */
  outline: Region[];
  /** Areas that are cut only part of the way, by depth in mm, shallowest first. */
  pockets: Array<{ mm: number; regions: Region[] }>;
}
export interface FlatDrawing {
  parts: FlatPart[];
  /** mm in a slate unit. */
  scale: number;
  /** Slate units: the lowest x and y of everything that is cut, and the highest. */
  min: P;
  max: P;
  /** Separate outlines. */
  bodies: number;
  warnings: Issue[];
}

/** The regions without slivers: what is left between two curves that touch, once each is short lines of its own, is no part of the note. */
const whole = (regions: Region[], tolerance: number): Region[] => {
  const wide = (loop: Loop) => Math.abs(loopArea(loop)) > tolerance * across(loop);
  return regions.filter(({ outer }) => wide(outer)).map(({ outer, holes }) => ({ outer, holes: holes.filter(wide) }));
};

/** Whether a part is as long and as wide as the check says. */
function reaches({ solid, outline }: FlatPart, room: number): boolean {
  const is = extentOf(solid), has = loopBounds(outline.map(({ outer }) => outer));
  return !is || !has || [0, 1].every((k) => Math.abs(is.min[k] - has.min[k]) <= room && Math.abs(is.max[k] - has.max[k]) <= room);
}
/** A part by the heights it has, or null when they cannot be worked out from `shape`, the solid as it is or in short lines. */
function seenFromAbove(solid: Solid, shape: Solid, blind: boolean, scale: number): FlatPart | null {
  const walls = terrace(shape, blind), outline = walls && regionsAt(walls, 0, true);
  if (!walls || !outline) return null;
  const pockets: FlatPart["pockets"] = [], heights = new Set(walls.flatMap((wall) => [wall.low, wall.high]));
  for (const z of [...heights].filter((one) => one > 0 && one < solid.thickness).sort((a, b) => b - a)) {
    const regions = regionsAt(walls, z);
    if (!regions) return null;
    pockets.push({ mm: (solid.thickness - z) * scale, regions });
  }
  return { solid, outline, pockets };
}

/**
 * The parts side by side. pockets: with what is cut only part of the way. straight: the file has no ovals or Bezier
 * curves, so all are short lines; otherwise only those that a cut or a join runs through.
 */
export function flatDrawing(model: SolidModel, { pockets: wanted, straight }: { pockets: boolean; straight: boolean }): FlatDrawing {
  const scale = readyToMake(model), tolerance = CURVE_MM / scale;
  const stacked = firstOverlap(model, true);
  if (stacked) {
    const [a, b] = stacked, [low, high] = a.base <= b.base ? [a, b] : [b, a];
    stop("solids_overlap", stacked, high.base >= low.base + low.thickness - 1e-7
      ? `${high.name} is above ${low.name}. A flat file holds parts that lie side by side: export each on its own.`
      : overlapping(a, b));
  }
  let points = 0;
  for (const solid of model.solids) for (const region of [...solid.regions, ...solid.pockets.map((p) => p.region), ...solid.crossCuts.map((c) => c.region)]) {
    for (const loop of [region.outer, ...region.holes]) for (const seg of loop) points += seg.k === "E" || seg.k === "C" ? pieces(seg, tolerance) : 1;
  }
  if (points > MOST_POINTS) stop("too_complex", model.solids, "The curves need too many short lines at this size. Export fewer notes at once.");

  const rounded: Solid[] = [], left: Solid[] = [], parts: FlatPart[] = [], drawn: Loop[] = [];
  for (const solid of model.solids) {
    const through = (depth: number) => depth >= solid.thickness - 1e-7;
    const shallow = [...solid.pockets.filter((p) => !through(p.depth)), ...solid.crossCuts.filter((c) => !through(solid.base + solid.thickness - c.z0))].length > 0;
    if (shallow && !wanted) left.push(solid);
    const plain = solid.regions.length === 1 && (!shallow || !wanted) && !solid.crossCuts.some((c) => through(solid.base + solid.thickness - c.z0)) && !solid.pockets.some((p) => through(p.depth));
    let part = plain ? { solid, outline: solid.regions, pockets: [] } : seenFromAbove(solid, solid, wanted, scale);
    // Where curves meet at a narrow angle, their short lines meet before them or past them: closer ones do it nearer, and tell
    // a thin piece from a sliver between two of them.
    if (!part) for (const close of [tolerance, tolerance / 16, tolerance / 256]) {
      const next = seenFromAbove(solid, straightSolid(solid, close), wanted, scale);
      if (next) part = { solid, outline: whole(next.outline, close), pockets: next.pockets.map(({ mm, regions }) => ({ mm, regions: whole(regions, close) })) };
      if (close === tolerance) rounded.push(solid);
      if (!part || reaches(part, 2 * tolerance)) break;
    }
    if (!part) { stop("curve_cut_not_exact", [solid], noFlat(solid.name)); continue; }
    // Before any curve becomes lines: the size is the shape's own, not the polygon's.
    drawn.push(...part.outline.map((one) => one.outer));
    if (straight && ![part.outline, ...part.pockets.map((level) => level.regions)].flat().every(isStraight)) {
      if (!rounded.includes(solid)) rounded.push(solid);
      part.outline = part.outline.map((one) => straightened(one, tolerance));
      for (const level of part.pockets) level.regions = level.regions.map((one) => straightened(one, tolerance));
    }
    if (part.outline.length) parts.push(part);
  }

  const box = loopBounds(drawn) ?? stop("nothing_solid", model.solids, "The holes leave nothing of these notes.");
  const bodies = parts.reduce((sum, part) => sum + part.outline.length, 0), warnings: Issue[] = [];
  if (rounded.length) warnings.push(warn("curve_approximated", rounded, `Some curves of ${named(rounded)} are short lines in this file, within ${numberText(CURVE_MM)} mm.`, CURVE_MM));
  if (left.length) warnings.push(warn("pockets_left_out", left, `Holes that do not go through ${named(left)} are not in this file.`));
  if (bodies > 1) warnings.push(warn("several_bodies", model.solids, `This file holds ${bodies} separate parts.`));
  return { parts, scale, min: box.min, max: box.max, bodies, warnings };
}

/** The circle a loop is, if it is one. */
export function circleOf(loop: Loop): { c: P; r: number } | null {
  const first = loop[0];
  return first?.k === "A" && loop.every((seg) => seg.k === "A" && seg.ccw === first.ccw && Math.hypot(seg.c[0] - first.c[0], seg.c[1] - first.c[1]) < 1e-9 && Math.abs(seg.r - first.r) < 1e-9)
    ? { c: first.c, r: first.r } : null;
}
