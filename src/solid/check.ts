/**
 * What a slate's solids measure, and everything that stops or changes a file made of them. Every sentence names the notes
 * and says what to do. The shop limits (a hole as wide as the sheet is thick, 0.8 mm of plastic) are common defaults and
 * are worded so; none of them stops a file.
 */
import { flattenLoop, loopBounds } from "./geom";
import { boxesMeet, boxOf, holds, joins, relate, type Relation } from "./loops";
import type { CheckedPart, CheckOptions, CheckResult, FileStop, Flat, FlatReason, Issue, Loop, P, Region, Solid, SolidFormat, SolidModel, SolidPurpose, StopCode, WarnCode } from "./types";
import { cutsFlat, terrace } from "./terrace";
import { fromMm, MM_PER, numberText, SOLID_LIMITS } from "./units";
import { isLoose, sizeOf, volumeOf } from "./volume";
import { within } from "./work";
import { count, list, say, sentence, TOO_MANY } from "./words";
import { SOLID_FORMATS } from "./write/formats";

const EVEN = 1e-6;
/** The thinnest wall a common 0.4 mm nozzle prints well, in mm. */
const PRINT_MIN = 0.8;
/** In a flat file, how far a short line may be from the curve it stands for, in mm. */
export const CURVE_MM = 0.01;
/** Why no flat file is made. */
export const noFlat = (name: string) => `A hole or a join in ${name} cannot be worked out here: edges lie too close to each other. Move the hole a little, or make a 3MF file.`;
/** Past this many pairs of overlapping solids, the rest are counted. */
const PAIRS_MAX = 20;

const FILES: Record<SolidPurpose, readonly SolidFormat[]> = { cut: ["dxf", "svg"], cad: ["step"], print: ["3mf", "stl"], game: ["glb"], any: [] };
const EVERY = Object.keys(SOLID_FORMATS) as SolidFormat[], FLAT: readonly SolidFormat[] = ["dxf", "svg"], EXACT: readonly SolidFormat[] = ["step", ...FLAT];
/** What stops a file, by the formats it stops: each format's first reason. */
const stopped = (reasons: Array<[formats: readonly SolidFormat[], reason: Pick<Issue, "code" | "noteIds" | "message">]>): FileStop[] => EVERY.flatMap((format) => {
  const found = reasons.find(([formats]) => formats.includes(format));
  return found ? [{ format, code: found[1].code as FileStop["code"], noteIds: found[1].noteIds, message: found[1].message }] : [];
});

/** Solids whose places in height share more than a face, or (meet) at least a face. */
const heights = (a: Solid, b: Solid) => {
  const shared = Math.min(a.base + a.thickness, b.base + b.thickness) - Math.max(a.base, b.base);
  return { share: shared > EVEN, meet: shared >= -EVEN };
};

/** Whether b sits in a pocket of a, clear of its floor and its walls. */
const seated = (a: Solid, b: Solid) => a.pockets.some(({ region, depth }) => b.base >= a.base + a.thickness - depth - EVEN && holds([region], b.regions));

/** Every pair of solids whose outlines meet, each once. */
function pairs(solids: Solid[], visit: (a: number, b: number, how: Relation) => void): void {
  const left = solids.map((solid, i) => ({ i, box: boxOf(solid.regions) })).sort((a, b) => a.box[0] - b.box[0]);
  left.forEach(({ i, box }, n) => {
    for (let k = n + 1; k < left.length && left[k].box[0] <= box[2] + 1; k++) {
      if (!boxesMeet(box, left[k].box)) continue;
      const how = relate(solids[i].regions, solids[left[k].i].regions);
      if (how.overlap || !how.clear) visit(Math.min(i, left[k].i), Math.max(i, left[k].i), how);
    }
  });
}

/** How many separate pieces the solids make: the regions of each, taken together where they are one in plan and touch in height. */
function piecesOf(solids: Solid[]): number {
  const bits = solids.flatMap((solid) => solid.regions.map((region) => ({ ...solid, regions: [region] }))), parent = bits.map((_, i) => i);
  const root = (i: number): number => (parent[i] === i ? i : (parent[i] = root(parent[i])));
  pairs(bits, (a, b) => { if (root(a) !== root(b) && heights(bits[a], bits[b]).meet && joins(bits[a].regions, bits[b].regions)) parent[root(a)] = root(b); });
  return parent.filter((p, i) => p === i).length;
}

/** Smaller by more than a thousandth: widths of curves are measured on short lines. */
const less = (mm: number, than: number) => mm < than * 0.999;

/** The narrowest an outline is across, any way it is turned (of its hull). */
function widthOf(loop: Loop): number {
  const box = loopBounds([loop])!, size = Math.max(box.max[0] - box.min[0], box.max[1] - box.min[1]);
  const points = flattenLoop(loop, size / 20_000).sort((a, b) => a[0] - b[0] || a[1] - b[1]), hull: P[] = [];
  const side = (o: P, a: P, b: P) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  for (const way of [points, [...points].reverse()]) {
    const from = hull.length;
    for (const p of way) {
      while (hull.length >= from + 2 && side(hull[hull.length - 2], hull[hull.length - 1], p) <= 0) hull.pop();
      hull.push(p);
    }
    hull.pop();
  }
  return hull.reduce((least, a, i) => {
    const b = hull[(i + 1) % hull.length], long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return long ? Math.min(least, Math.max(...hull.map((p) => side(a, b, p))) / long) : least;
  }, size);
}

/** What a check may take (work.ts), some seconds. */
const MOST_WORK = 1e8;

const WHY = { size: "the slate has a real size", thickness: "its thickness is set", hole: "a hole is over it", card: "it holds other notes, or lies on its own group's note" };
/** A drawn cylinder or box that keeps its outline: why, and what makes it stand. */
function standsAs({ keeps, noteIds }: Solid): CheckedPart["stands"] {
  const { kind, why, form } = keeps!;
  return { shape: kind, message: `It is drawn as a ${kind}, but keeps its flat outline because ${WHY[why]}.`, operations: [{ kind: "update_nodes", target: { ids: noteIds }, changes: { solid: { form } } }] };
}

/** The real size, each part, and everything that stops or changes a file made for this purpose or in this format. */
export function checkSolids(model: SolidModel, options: CheckOptions): CheckResult {
  const all = within(MOST_WORK, () => checked(model, options));
  if (all) return all;
  const stop: Issue = { code: "too_complex", level: "stop", noteIds: [...new Set(model.solids.flatMap(({ noteIds }) => noteIds))], message: TOO_MANY };
  return { ok: false, size: null, parts: [], bodies: 0, issues: [...model.issues, stop], cannot: stopped([[EVERY, stop]]) };
}

function checked(model: SolidModel, options: CheckOptions): CheckResult {
  const { solids, cuts, flats, lines, space, bounds } = model, { format } = options, scale = space.mmPerUnit, real = scale ?? 1;
  const files: readonly SolidFormat[] = format ? [format] : FILES[options.for], any = files.length > 0, needsScale = files.some((file) => SOLID_FORMATS[file].needsScale);
  const flatFile = files.some((file) => FLAT.includes(file)), step = files.includes("step"), shop = needsScale;
  const issues: Issue[] = [], show = (mm: number) => numberText(mm, mm < 0.1 ? 3 : 2) + (scale === null ? " units" : " mm");
  const reasons: Parameters<typeof stopped>[0] = [];
  /** What stops files of `formats`: told as an issue where one of them is asked for (or, with `else`, as a warning where none is). */
  const stop = (code: StopCode, noteIds: string[], message: string, formats: readonly SolidFormat[] = EVERY, other?: "warn", more: Partial<Issue> = {}) => {
    reasons.push([formats, { code, noteIds, message }]);
    const level = formats === EVERY || files.some((file) => formats.includes(file)) ? "stop" : other;
    if (level) issues.push({ code, level, noteIds, message, ...more });
  };
  const warn = (code: WarnCode | "scale_needed", noteIds: string[], message: string, more: Partial<Issue> = {}) => issues.push({ code, level: "warn", noteIds, message, ...more });
  const sizes = new Map(solids.map((solid) => [solid, sizeOf(solid)]));
  const hasWords = (solid: Solid) => solid.name !== `Part ${solid.id}`, named = (solid: Solid) => say("the part", solid.id, hasWords(solid) ? solid.name : "");
  const notesOf = (some: Solid[]) => [...new Set(some.flatMap(({ noteIds }) => noteIds))];

  // ── What stops a file ──
  if (!solids.length) stop("nothing_solid", [], "Nothing on this slate is solid. Add a shape with a fill, or select a note and make it solid.");
  if (scale === null) stop("scale_needed", [], "This slate has no real size yet. Say how wide one note is in real life, then make the file.", EVERY.filter((format) => SOLID_FORMATS[format].needsScale));
  if (scale === null && any && !needsScale) warn("scale_needed", [], "This slate has no real size yet, so 1 unit counts as 1 mm in this file. Say how wide one note is in real life to change that.");
  if (solids.length > SOLID_LIMITS.solidsPerFile) stop("too_complex", [], `This slate has ${solids.length} solids; one file holds up to ${SOLID_LIMITS.solidsPerFile}. Select some of the notes and export those.`);
  // First of all a body that somebody chose in place of the flat outline: without a real size only where a hole misses it.
  const lay = (label: string, some: Solid[]) => ({ fix: { label, operations: [...new Set(some.map(({ body }) => body!.lays!))].map((form) => ({ kind: "update_nodes" as const, target: { ids: notesOf(some.filter(({ body }) => body!.lays === form)) }, changes: { solid: { form } } })) } });
  const bodied = solids.filter(({ body }) => body?.chosen).map((solid) => ({ solid, missed: cuts.filter(({ regions }) => relate(solid.body!.outline, regions).overlap && !holds(solid.body!.foot, regions) && (holds(solid.body!.outline, regions) || !relate(solid.body!.foot, regions).overlap)) }));
  const whole = scale === null ? [] : bodied.filter(({ missed }) => !missed.length), spoken = bodied.filter(({ missed }) => missed.length || whole.length === 1);
  for (const { solid, missed } of spoken) {
    const { kind, outline, flat } = solid.body!, { min, max } = loopBounds(outline.map(({ outer }) => outer))!, size = (sides: number[]) => `${sides.map((side) => numberText(side * real, 2)).join(" × ")}${scale === null ? " units" : " mm"}`, holes = list(missed.map((cut) => say("the hole", cut.noteId, cut.name)));
    warn("shape_chosen", notesOf([solid]).concat(missed.map(({ noteId }) => noteId)), `${sentence(named(solid))} is a ${kind} in the file, ${size(sizes.get(solid)!)}. Its flat outline is ${size([max[0] - min[0], max[1] - min[1], flat])}.${holes && ` ${sentence(holes)} ${missed.length > 1 ? "lie" : "lies"} outside the ${kind} or across its edge.`}`, lay("Flat outline", [solid]));
  }
  if (whole.length > 1) warn("shape_chosen", notesOf(whole.map(({ solid }) => solid)), `${list(whole.map(({ solid }) => named(solid)))} are cylinders or boxes in the file, not their flat outlines.`, lay("Flat outline", whole.map(({ solid }) => solid)));
  // (a hole that its body misses is said there)
  const missing = new Set(bodied.flatMap(({ missed }) => missed.map(({ noteId }) => noteId)));
  issues.push(...model.issues.filter(({ code, noteIds }) => code !== "hole_cuts_nothing" || !missing.has(noteIds[0])));
  for (const issue of model.issues) if (issue.level === "stop") reasons.push([EVERY, issue]);

  const loose = new Set(solids.filter(isLoose)), bends = ({ regions }: Solid) => regions.some(({ outer, holes }) => [outer, ...holes].flat().some(({ k }) => k === "E" || k === "C"));
  const near = solids.filter((solid) => loose.has(solid) && !solid.crossCuts.length && !bends(solid)), curved = solids.filter((solid) => !near.includes(solid) && (solid.crossCuts.length || loose.has(solid)));
  let told = 0, hidden: SolidFormat[] = [], more = 0;
  pairs(solids, (i, k, { overlap }) => {
    const [a, b] = [solids[i], solids[k]], { share } = heights(a, b);
    // A drawing's own pieces are cut out of each other where they are made.
    if (!overlap || a.noteIds.some((id) => b.noteIds.includes(id))) return;
    // Parts one over the other, and one in the other's pocket, are only wrong seen from above.
    const beside = share && !(seated(a, b) || seated(b, a)), formats = beside ? EXACT : FLAT, wrong = files.some((file) => formats.includes(file));
    if (told >= PAIRS_MAX) { if (beside || wrong) { more++; hidden = [...hidden, ...formats]; } return; }
    if (beside || wrong) told++;
    const ids = notesOf([a, b]), names = `${sentence(named(a))} and ${named(b)}`, say2 = (message: string, fix: Partial<Issue> = {}) => stop("solids_overlap", ids, message, formats, beside ? "warn" : undefined, fix);
    if (!share) {
      const [high, low] = a.base > b.base ? [a, b] : [b, a];
      say2(`${sentence(named(high))} is above ${named(low)}. A flat file would cut its outline out of ${named(low)}. Export one part at a time, or make a STEP file.`);
      return;
    }
    const level = Math.abs(a.base - b.base) <= EVEN && Math.abs(a.thickness - b.thickness) <= EVEN, grouped = a.groupId && a.groupId === b.groupId;
    if (level && !grouped) {
      const group = a.groupId && b.groupId ? null : a.groupId ?? b.groupId ?? `part-${a.id}`.slice(0, 64);
      say2(`${names} overlap. Group them to make one part.`,
        group ? { fix: { label: "Group them", operations: [{ kind: "update_nodes", target: { ids }, changes: { groupId: group } }] } } : {});
    } else say2(`${names} overlap at different heights. Give them the same thickness and height${grouped ? "" : ", then group them"}, or move them apart.`);
  });
  if (more) stop("solids_overlap", [], `${count(more, "more pair")} of parts overlap.`, hidden, "warn");
  for (const solid of near) stop("edges_nearly_meet", notesOf([solid]), `The notes that make ${named(solid)} have edges a hair apart, too close to tell whether they join. Move one of them so that they overlap, or well clear.`, EXACT, "warn");
  // Holes that do not go through are only laid over each other for a file: asked the way STEP asks.
  const crossed = solids.filter((solid) => !curved.includes(solid) && !near.includes(solid) && solid.pockets.length && !terrace(solid));
  for (const solid of [...curved, ...crossed]) {
    const holes = solid.crossCuts.length ? solid.crossCuts : solid.pockets.filter(() => crossed.includes(solid));
    stop("curve_cut_not_exact", notesOf([solid]).concat([...new Set(holes.map(({ noteId }) => noteId))]),
      holes.length ? `A hole in ${named(solid)} crosses an edge or another hole along an oval or a free curve, and STEP cannot hold that exactly yet. Move the hole clear, use a circle or straight sides, or make a DXF or a 3MF file.`
        : `The notes that make ${named(solid)} meet along an oval or a free curve, and STEP cannot hold that exactly yet. Use circles and straight sides where they meet, or make a DXF or a 3MF file.`, ["step"]);
    const cannot = scale === null ? [] : !cutsFlat(solid, CURVE_MM / scale) ? FLAT : options.purpose === "workshop" && !cutsFlat(solid, CURVE_MM / scale, true) ? FLAT.slice(0, 1) : [];
    if (cannot.length) stop("curve_cut_not_exact", notesOf([solid]), noFlat(named(solid)), cannot);
  }

  // ── What changes it ──
  if (shop && space.thickness === null) for (const body of [false, true]) {
    const automatic = solids.filter((solid) => solid.auto.thickness && Boolean(solid.body) === body), what = body ? "height" : "thickness";
    if (!automatic.length) continue;
    const values = [...new Set(automatic.map(({ thickness }) => +(thickness * real).toFixed(4)))].sort((a, b) => a - b);
    warn("thickness_automatic", notesOf(automatic), `Nobody has set the ${what} of ${list(automatic.map(named))}. ${automatic.length > 1 ? "They are" : "It is"} ${values.length > 1 ? `${show(values[0])} to ${show(values[values.length - 1])}` : show(values[0])} ${body ? "high" : "thick"} for now. Set the ${what} you will make it in.`);
  }
  if (flatFile) {
    const bent = (region: Region) => [region.outer, ...region.holes].some((loop) => loop.some(({ k }) => k === "E" || k === "C"));
    const some = files.includes("dxf") ? solids.filter((solid) => curved.includes(solid) || solid.regions.some(bent) || solid.pockets.some(({ region }) => bent(region))) : curved;
    if (some.length) warn("curve_approximated", notesOf(some), `Ovals and free curves in ${list(some.map(named))} are written as short lines, within 0.01 mm of the curve.`, { mm: 0.01 });
  }
  const pocketed = flatFile ? solids.filter((solid) => cuts.some(({ depth, solidIds }) => depth !== null && solidIds.includes(solid.id))) : [];
  if (pocketed.length) {
    const holes = `Holes that do not go through ${list(pocketed.map(named))} are left out`;
    warn("pockets_left_out", cuts.filter(({ depth }) => depth !== null).map(({ noteId }) => noteId), files.includes("dxf") ? `${holes} of a DXF for a cutting service. Choose Workshop to keep them.` : `${holes} of this file. A DXF for a workshop keeps them.`);
  }
  const rounded = solids.filter(({ outlineError }) => outlineError * real >= 0.001);
  if (shop && scale !== null && rounded.length) {
    const mm = Math.max(...rounded.map(({ outlineError }) => outlineError)) * scale;
    warn("outline_rounded", notesOf(rounded), `The custom shape of ${list(rounded.map(named))} is kept to a tenth of a percent of its size, so its outline can be off by up to ${show(mm)}. Built-in shapes are exact.`, { mm });
  }
  if (scale !== null && options.for !== "game" && options.for !== "any") {
    const narrow = (cut: typeof cuts[number]) => Math.min(...cut.regions.map(({ outer }) => widthOf(outer))) * scale, byIds = new Map(solids.map((solid) => [solid.id, solid]));
    if (flatFile) for (const cut of cuts) {
      const thick = Math.max(0, ...cut.solidIds.map((id) => byIds.get(id)?.thickness ?? 0)) * scale, mm = thick ? narrow(cut) : Infinity;
      if (cut.depth === null && less(mm, thick)) warn("small_feature", [cut.noteId], `${sentence(say("the hole", cut.noteId, cut.name))} is ${show(mm)} across. Many cutters need a hole at least as wide as the sheet is thick, ${show(thick)} here. Ask your shop, or make it wider.`, { mm });
    }
    const least = (solid: Solid) => Math.min(...solid.regions.map(({ outer }) => widthOf(outer))) * scale;
    for (const solid of flatFile || options.for === "print" ? solids : []) {
      const print = options.for === "print", across = least(solid), thick = (print ? sizes.get(solid)![2] : solid.thickness) * scale, mm = print ? Math.min(across, thick) : across;
      if (less(mm, print ? PRINT_MIN : thick)) {
        warn("thin_part", solid.noteIds, print ? `${sentence(named(solid))} is only ${show(mm)} ${across < thick ? "wide" : "thick"} at its narrowest. Most printers need at least ${PRINT_MIN} mm. Make it ${across < thick ? "wider" : "thicker"}.`
          : `${sentence(named(solid))} is ${show(mm)} wide, less than its thickness of ${show(thick)}. It may bend or tip while it is cut. Ask your shop, or make it wider.`, { mm });
      }
    }
  }
  const bodies = piecesOf(solids);
  if (shop && bodies > 1) warn("several_bodies", notesOf(solids), `This file holds ${bodies} separate pieces. If they should be one part, let them overlap and group them.`);
  if (files.includes("stl") && new Set(solids.map(({ color }) => color.join())).size > 1) warn("colors_may_drop", notesOf(solids), "An STL file has no colors. Make a 3MF file to keep them.");
  const out = (code: WarnCode, some: Flat[], one: string, more: (n: number) => string, then: string) => {
    if (some.length) warn(code, some.map(({ noteId }) => noteId), `${some.length > 1 ? more(some.length) : one} left out of this file. ${then}`);
  };
  if (any) {
    const words = [...solids.filter(hasWords).flatMap(({ noteIds }) => noteIds), ...[...cuts, ...flats].filter((each) => each.name && !("reason" in each && (each.reason === "hidden" || each.reason === "not_exportable"))).map(({ noteId }) => noteId)];
    if (words.length) warn("words_left_out", words, `Words are not in files yet: those on ${count(words.length, "note")} are left out.`);
    const because = (...reasons: FlatReason[]) => flats.filter(({ reason }) => reasons.includes(reason));
    out("picture_left_out", because("picture", "artwork"), `${sentence(say("the picture", because("picture", "artwork")[0]?.noteId, because("picture", "artwork")[0]?.name))} is`, (n) => `${n} pictures are`, "To give one a body, make it solid.");
    out("board_left_out", because("board"), "The smart component on this slate is", (n) => `The ${n} smart components on this slate are`, "Only notes become solids.");
    if (lines.length && files.some((file) => file !== "glb")) warn("lines_left_out", [], `${lines.length > 1 ? `The ${lines.length} lines between notes are` : "The line between notes is"} left out of this file. A GLB file keeps them.`);
  }

  const measure = (mm: number) => (scale === null ? mm : fromMm(mm * scale, space.unit)), cube = scale === null ? 1 : (scale / MM_PER[space.unit]) ** 3;
  const parts: CheckedPart[] = solids.map((solid) => {
    const [x, y, z] = sizes.get(solid)!.map(measure);
    return {
      id: solid.id, name: solid.name, size: { x, y, z },
      base: measure(solid.base), thickness: measure(solid.thickness), volume: volumeOf(solid) * cube, auto: solid.auto,
      shape: solid.body?.kind ?? "outline", ...(solid.keeps && { stands: standsAs(solid) }),
    };
  });
  const [x, y, z] = [0, 1, 2].map((i) => measure(bounds.max[i] - bounds.min[i]));
  return { ok: !issues.some(({ level }) => level === "stop"), size: scale === null || !solids.length ? null : { x, y, z, unit: space.unit }, parts, bodies, issues, cannot: stopped(reasons) };
}
