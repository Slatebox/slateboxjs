/**
 * A stored slate as solids: the one place that decides what a note is in 3D, how thick it is, what it stands on, what a
 * hole cuts and which notes are one part. The view, the checks, the files and the agents' answers all read its answer.
 *
 * THE RULES (the 3D plan, "automatic values")
 * - Kind: hidden notes and those kept out of exports are always flat. With nothing set, so are comments, ink, pictures,
 *   notes that are not filled and boards; a drawing (SVG artwork) is one solid per filled path; the rest are solid.
 * - Holding: a note stands on the smallest larger solid whose outline goes all the way round its own. Paint order never
 *   matters. A group whose notes make one part holds as one outline. A note is a card, and thin, when a note that says
 *   something stands on it, at any level: a solid with words or a line, or words alone beside another solid (a page). A
 *   bare shape (an icon, a dot, a bar) changes nothing, whatever its size, so notes that match come out alike.
 * - Thickness: the note's own, else the slate's, else 40 units: a fifth of it for what holds other solids, a tenth for a
 *   note without a line in its holder's group, and never more than the note's shorter side.
 * - Base: the note's own, else the top of what holds it, else the floor. What lies wholly in a pocket of that stands on the
 *   pocket's floor, and the pocket is measured from the part round it.
 * - Body (standing.ts): a note alone whose drawing shows a cylinder or a box stands as one, as high as the drawing says.
 *   Not with a thickness (its own or the slate's), a real size, a hole over it, or as a card: then it keeps its outline,
 *   unless someone chose the body. What lies on what is worked out from the outlines, before any body takes its place.
 * - A hole cuts the topmost solid that it lies wholly inside, and what it is partly over above that one. Inside none, it
 *   cuts the topmost it is over and what that one stands on. In a group with solids it cuts each of them it is over. A
 *   deep one is measured down from the highest of them, and one that leaves something uncut under it says so.
 * - Notes of one group that overlap or share a border at the same base and thickness are one part.
 */
import { isInkNote } from "../operations/ink-note";
import { slateBoards } from "../boards/still";
import { associationsOf, slateLineLayout } from "../core/slateLines";
import { artworkPieces, countOf, type ArtworkPiece } from "./artwork";
import { bodyWord, isBody, surfaceOf, withBody } from "./body";
import { noteFill, readColor } from "./color";
import { boxLoop, loopBounds } from "./geom";
import { before } from "./layers";
import { combine, flatArea, holds, joins, loopLength, loopsOf, meets, relate, together, windingAt } from "./loops";
import { noteBox, noteOutline, ownPath, regionsArea } from "./profile";
import type { Picture } from "./pictured";
import { standingOf } from "./standing";
import type { Cut, Flat, FlatReason, Issue, Loop, P, Region, ResolveOptions, Rgba, Solid, SolidBody, SolidLine, SolidModel, Space3d, StoredSlate } from "./types";
import { hasRealSize, isUnit, SOLID_LIMITS } from "./units";
import { list, oneLine, partName, say, sentence, TOO_MANY, tooMuchIn } from "./words";
import { extentOf } from "./volume";
import { sharing, TOO_MUCH, within as limited } from "./work";

/** The automatic thickness, in slate units, before the rules above take from it. */
export const AUTO_THICKNESS = 40;
const EVEN = 1e-6;
const even = (a: number, b: number) => Math.abs(a - b) <= EVEN;
/** The box a host says a board fills, if it does. */
const boxOn = ({ box }: Record<string, any> = {}): Flat["box"] => { const { x, y, width, height } = box ?? {}; return [x, y, width, height].every(Number.isFinite) && width > 0 && height > 0 ? { x, y, width, height } : undefined; };

interface Note {
  id: string;
  options: Record<string, any>;
  words: string;
  kind: "add" | "cut" | "flat";
  reason?: FlatReason;
  /** Whether a person chose the kind. */
  set: boolean;
  group?: string;
  linked: boolean;
  thickness?: number;
  base?: number;
  /** Its outline; for a flat note its box. */
  regions: Region[];
  pieces?: ArtworkPiece[];
  /** The body its drawing shows, */
  picture?: Picture;
  /** the one it stands as, */
  body?: SolidBody;
  /** or, where its drawing shows one, this is why it keeps its outline. */
  keeps?: Solid["keeps"];
  area: number;
  error: number;
  unit?: Unit;
}

/** Notes that take their thickness and base together: one note, or a group's notes that make one part. */
interface Unit {
  id: string;
  notes: Note[];
  regions: Region[];
  area: number;
  holder?: Unit;
  /** The pockets it stands in: they don't cut it. */
  pockets?: Note[];
  holding: boolean;
  thickness?: number;
  base?: number;
}

const byId = (a: { id: string }, b: { id: string }) => before(a.id, b.id);
const largestFirst = (a: { id: string; area: number }, b: { id: string; area: number }) => b.area - a.area || byId(a, b);

const within = (value: unknown, { min, max }: { min: number; max: number }) => (typeof value === "number" && value >= min && value <= max ? value : undefined);

function spaceOf(slate: StoredSlate, over: Partial<Space3d> = {}): SolidModel["space"] {
  const space = { ...slate.options?.space3d, ...over };
  return { mmPerUnit: hasRealSize(space) ? space.mmPerUnit! : null, unit: isUnit(space.unit) ? space.unit : "mm", thickness: within(space.thickness, SOLID_LIMITS.thickness) ?? null };
}

/** What a note is before its outline is looked at. */
function kindOf(o: Record<string, any>): Pick<Note, "kind" | "reason" | "set"> {
  const flat = (reason: FlatReason, set = false) => ({ kind: "flat" as const, reason, set });
  if (o.hidden) return flat("hidden");
  if (o.exportable === false) return flat("not_exportable");
  if (o.solidKind === "flat") return flat("set", true);
  if (o.solidKind === "add" || o.solidKind === "cut") return { kind: o.solidKind, set: true };
  if (o.isComment) return flat("comment");
  if (isInkNote(o)) return flat("ink");
  if (Number(o.opacity ?? 1) <= 0) return flat("no_fill");
  if (o.image || o.media) return flat("picture");
  return o.svgContent || o.svgString || noteFill(o) ? { kind: "add", set: false } : flat("no_fill");
}

/** Sets joined wherever `meet` says two belong together. */
function clusters<T>(items: T[], meet: (a: T, b: T) => boolean): T[][] {
  const sets: T[][] = [];
  for (const item of items) {
    const own = sets.filter((set) => set.some((other) => meet(item, other)));
    for (const set of own) sets.splice(sets.indexOf(set), 1);
    sets.push([...own.flat(), item]);
  }
  return sets;
}
const groupedBy = <T>(items: T[], key: (item: T) => string) => {
  const sets = new Map<string, T[]>();
  for (const item of items) sets.set(key(item), [...(sets.get(key(item)) ?? []), item]);
  return [...sets.values()];
};

/** Whether outlines made from others cover `want`, but for what the curves of those differ from the short sides that was counted on. Asked of everything worked out here, so a fault in that is never drawn. */
function agrees(regions: Region[], from: Region[], want: number): boolean {
  // (an arc of nearly a whole turn is long between two ends that are close)
  const room = loopsOf(from).reduce((sum, loop) => {
    const { min, max } = loopBounds([loop])!, bent = loop.some(({ k }) => k !== "L");
    return sum + (max[0] - min[0] + max[1] - min[1] + loopLength(loop)) * (bent ? 0.02 : 1e-5);
  }, EVEN);
  return Math.abs(regionsArea(regions) - want) <= room;
}

// ─── Notes ───────────────────────────────────────────────────────────

function readNotes(slate: StoredSlate, issues: Map<string, Issue[]>): Note[] {
  const notes: Note[] = [], seen = new Set<string>(), linked = new Set<string>();
  for (const line of associationsOf(slate)) { linked.add(String(line.parentId)); linked.add(String(line.childId)); }
  for (const node of Array.isArray(slate.nodes) ? slate.nodes : []) {
    const options = node?.options, id = String(options?.id ?? "");
    if (!options || !id || seen.has(id)) continue;
    seen.add(id);
    notes.push({
      id, options, words: oneLine(options.text), ...kindOf(options), linked: linked.has(id), regions: [], area: 0, error: 0,
      ...(options.groupId ? { group: String(options.groupId) } : {}), thickness: within(options.solidThickness, SOLID_LIMITS.thickness), base: within(options.solidBase, SOLID_LIMITS.base),
    });
  }
  const lay = (note: Note, reason?: FlatReason) => {
    if (reason) { note.kind = "flat"; note.reason = reason; }
    delete note.pieces;
    note.regions = noteOutline(note.options, true).regions;
    note.area = regionsArea(note.regions);
  };
  const problem = (note: Note, code: "outline_crosses" | "too_complex", message: string) => {
    lay(note, code);
    issues.set(note.id, [{ code, level: "stop", noteIds: [note.id], message, fix: { label: "Leave it out", operations: [{ kind: "update_nodes", target: { ids: [note.id] }, changes: { solid: { kind: "flat" } } }] } }]);
  };
  const named = (note: Note) => sentence(say("the note", note.id, note.words));
  const tooMuch = (note: Note) => problem(note, "too_complex", `${named(note)} is left out: this slate has more detail than 3D can work out at once. ${simpler("shape")}`);
  const simpler = (what: string) => `Use a simpler ${what}, or leave it flat.`;
  const tooLong = (note: Note, what: string, segments: number) => problem(note, "too_complex", `${named(note)} has ${what} of ${segments} lines and curves; 3D takes up to ${SOLID_LIMITS.segmentsPerNote}. ${simpler("shape")}`);

  // Long outlines are refused before they are read, the longest first, so which ones is the same in any order.
  const markup = (note: Note) => String(note.options.svgContent ?? note.options.svgString ?? "") || ownPath({ ...note.options, shape: note.options.shape ?? note.options.shapeHint }) || "";
  const shortest = (a: string, b: string) => a.length - b.length || before(a, b);
  const lifted = notes.filter((note) => note.kind !== "flat").map((note) => ({ note, text: markup(note) })).sort((a, b) => shortest(a.text, b.text) || byId(a.note, b.note)), texts = [...new Set(lifted.map(({ text }) => text))];
  let characters = 0;
  const refused = new Set(texts.filter((text) => (characters += text.length) > SOLID_LIMITS.pathCharactersPerSlate));
  const read: Array<{ id: string; note: Note; segments: number }> = [];
  for (const { note, text } of lifted) {
    if (refused.has(text)) { tooMuch(note); continue; }
    const drawing = Boolean(note.options.svgContent || note.options.svgString), name = say("the note", note.id, note.words);
    if (drawing) {
      // The simplest drawings first, each with at most half the work that is left: a wild one takes nothing from them.
      const pieces = sharing(() => { try { return artworkPieces(note); } catch (error) { if (error === TOO_MUCH) throw error; return []; } });
      if (!pieces) { problem(note, "too_complex", `${named(note)} has a drawing with more shapes over each other than 3D can work out at once. ${simpler("drawing")}`); continue; }
      note.pieces = pieces.filter((piece) => piece.regions.length);
      if (!note.pieces.length) delete note.pieces;
      else {
        note.regions = note.pieces.flatMap((piece) => piece.regions);
        const segments = countOf(note.regions);
        if (segments > SOLID_LIMITS.segmentsPerNote) { tooLong(note, "a drawing", segments); continue; }
        note.area = note.pieces.every((piece) => piece.exact) ? regionsArea(note.regions) : flatArea(note.regions, []);
        read.push({ id: note.id, note, segments });
        continue;
      }
      // A drawing with nothing filled in it is its box only when a person made it solid.
      if (!note.set) { lay(note, "artwork"); continue; }
    }
    const outline = noteOutline(note.options, drawing);
    if (outline.problem === "too_complex") tooLong(note, "an outline", outline.segments);
    else if (outline.problem === "outline_crosses") problem(note, "outline_crosses", `The outline of ${name} crosses itself, so it has no clear inside. ${simpler("shape")}`);
    else if (outline.problem) lay(note, "no_outline");
    else {
      Object.assign(note, { regions: outline.regions, error: outline.error, picture: outline.picture, area: regionsArea(outline.regions) });
      read.push({ id: note.id, note, segments: outline.segments });
      if (outline.closed) issues.set(note.id, [{ code: "outline_closed", level: "warn", noteIds: [note.id], message: `The outline of ${name} was open. It is closed with a straight line.` }]);
    }
  }
  let segments = 0;
  for (const { note, segments: own } of read.sort((a, b) => a.segments - b.segments || byId(a, b))) if ((segments += own) > SOLID_LIMITS.segmentsPerSlate) tooMuch(note);
  for (const note of notes) if (note.kind === "flat" && !note.regions.length) lay(note);
  return notes;
}

// ─── Thickness and base ──────────────────────────────────────────────

/** The smallest unit whose outline goes round `regions`. sorted: smallest first. */
const holderOf = (regions: Region[], area: number, sorted: Unit[], self?: Unit) => sorted.find((unit) => unit !== self && unit.area > area && holds(unit.regions, regions));

/** sized: the slate has a real size of its own. One that is only asked about lays nothing flat that is seen standing. */
function stack(solids: Note[], slateThickness: number | null, sized: boolean, texts: Note[], cuts: Note[]): Unit[] {
  const alone = (notes: Note[]): Unit => {
    const [first, more] = notes, regions = more ? notes.flatMap((note) => note.regions) : first.regions;
    return { id: first.id, notes, regions, area: more ? flatArea(regions, []) : first.area, holding: false };
  };
  const smallest = (units: Unit[]) => [...units].sort((a, b) => a.area - b.area || byId(a, b));
  const put = (units: Unit[]) => { const sorted = smallest(units); for (const unit of units) unit.holder = holderOf(unit.regions, unit.area * (1 + 1e-9), sorted, unit); };
  let units = solids.map((note) => alone([note]));
  put(units);
  // A group's notes that will be one part stand, hold and take their thickness as one.
  const key = ({ notes: [note], holder }: Unit) => [note.group, holder?.id, note.base, note.thickness ?? slateThickness].join("\n");
  const groups = groupedBy(units.filter(({ notes: [note] }) => note.group && !note.pieces), key);
  // (drawn bodies that only stand side by side are each their own)
  const made = groups.flatMap((group) => clusters(group, (a, b) => joins(a.regions, b.regions, !sized && a.notes[0].picture && b.notes[0].picture))).filter((set) => set.length > 1);
  if (made.length) {
    const taken = new Set(made.flat());
    units = [...units.filter((unit) => !taken.has(unit)), ...made.map((set) => alone(set.flatMap((unit) => unit.notes).sort(largestFirst)))];
    put(units);
  }
  // The pieces of one drawing are all as thick as each other.
  const holding = (on?: Unit) => { for (; on; on = on.holder) on.holding = !on.notes[0].pieces; };
  for (const unit of units) {
    for (const note of unit.notes) note.unit = unit;
    if (unit.notes.some(({ words, linked }) => words || linked)) holding(unit.holder);
  }
  // Words of their own beside a shape: a page.
  const carries = new Set(units.map(({ holder }) => holder)), sorted = smallest(units);
  for (const note of texts) {
    const on = holderOf(note.regions, note.area * (1 - 1e-9), sorted);
    if (carries.has(on)) holding(on);
  }
  const partOfHolder = (unit: Unit) => unit.notes.every(({ linked, group }) => !linked && group && unit.holder?.notes.some((other) => other.group === group));
  /** How thick it is; and, for a note alone that stands as a body, that body. */
  const thicknessOf = (unit: Unit): number => {
    const [note] = unit.notes, { options, picture } = note, { width, height } = noteBox(options), set = note.thickness ?? slateThickness;
    const flat = set ?? (unit.holding ? 0.2 * AUTO_THICKNESS : partOfHolder(unit) ? 0.1 * AUTO_THICKNESS : Math.min(AUTO_THICKNESS, width, height));
    const word = bodyWord(options.solidForm), chosen = isBody(word), kind = chosen ? word : !word || (word === "drum" && picture?.kind === "cylinder") ? picture?.kind : undefined;
    // (the other words are the flat outline, and what is only for a talk: "drum" leaves a drawn cylinder what it is by itself)
    if (unit.notes.length > 1 || note.pieces || options.svgContent || options.svgString || options.image || !kind) return flat;
    const form = withBody(kind, options.solidForm);
    // On a slate without a real size a drawn body stands. What would have no hold on its foot keeps the outline: a hole beside it would be gone, and a note beside it in the air.
    const stands = standingOf(options, kind, picture, note.regions), off = ({ regions }: { regions: Region[] }) => !stands || !holds(stands.foot, regions);
    const why = chosen ? undefined : sized ? "size" : cuts.some((cut) => relate(note.regions, cut.regions).overlap && off(cut)) ? "hole" : partOfHolder(unit) || (unit.holding && units.some((on) => on.holder === unit && off(on))) ? "card" : undefined;
    if (why) { note.keeps = { kind, why, form }; return flat; }
    if (!stands) return flat;
    note.body = { kind, chosen, outline: note.regions, area: note.area, flat, ...stands, ...(chosen ? { lays: withBody("slab", options.solidForm) } : { form }) };
    return set ?? stands.high;
  };
  for (const unit of units) unit.thickness = thicknessOf(unit);
  // A holder is larger than what it holds, so this ends.
  const topAt = (unit: Unit): number => baseOf(unit) + unit.thickness!, depthOf = (hole: Note) => within(hole.options.solidDepth, SOLID_LIMITS.thickness) ?? 0;
  /** What a hole is over and doesn't go all the way round, and whether it cuts its own group alone. Worked out once for each. */
  const known = new Map<Note, { across: Unit[]; own: boolean }>(), overOf = (hole: Note) => {
    let seen = known.get(hole);
    if (!seen) {
      const over = units.filter((each) => relate(each.regions, hole.regions).overlap);
      known.set(hole, (seen = { across: over.filter((each) => !holds(hole.regions, each.regions)), own: over.some(({ notes: [{ group }] }) => group && group === hole.group) }));
    }
    return seen;
  };
  /**
   * What lies wholly in a pocket stands on its floor, on the deepest where there are several: only where the pocket is cut into what
   * it lies on, and nothing else is there but what is under that. With a base of its own it stands in them when it starts at a floor
   * or over it.
   */
  const baseOf = (unit: Unit): number => {
    if (unit.base !== undefined) return unit.base;
    const { holder, notes: [{ base }] } = unit, below: Unit[] = [];
    for (let on = holder; on; on = on.holder) below.push(on);
    const floors = !holder ? [] : cuts.flatMap((hole) => {
      if (!depthOf(hole) || !holds(hole.regions, unit.regions)) return [];
      const { across, own } = overOf(hole), on = below.find((each) => across.includes(each));
      return !on || (own && hole.group !== on.notes[0].group) || across.some((each) => !below.includes(each)) ? [] : [{ hole, on, floor: topAt(on) - depthOf(hole) }];
    });
    const near = floors.filter(({ on }) => on === holder), lowest = Math.min(...(near[0] ? near : floors).map(({ floor }) => floor));
    if (floors[0] && (base === undefined || base > lowest - EVEN)) unit.pockets = floors.map(({ hole }) => hole);
    return (unit.base = base ?? (near[0] ? lowest : holder ? topAt(holder) : 0));
  };
  units.forEach(baseOf);
  for (const { notes: [note] } of units) if (note.body) { note.regions = note.body.foot; note.area = regionsArea(note.regions); note.error = 0; }
  return units;
}

// ─── Parts and holes ─────────────────────────────────────────────────

/** A solid on its way: what it is made of and what cuts it. */
interface Draft {
  solid: Solid;
  notes: Note[];
  /** Its outline before any hole. */
  whole: Region[];
  /** Regions that could not be joined to `whole` exactly. */
  loose: Region[][];
  area: number;
  holes: Array<{ id: string; regions: Region[]; area: number; depth: number }>;
  /** Its joins or its holes take more work than there is. */
  heavy?: boolean;
  /** How far what its holes leave reaches. */
  extent?: ReturnType<typeof extentOf>;
}

function draft(notes: Note[], more: Partial<Solid> = {}, regions?: Region[]): Draft {
  const [main] = notes, lists = notes.map((note) => note.regions), joined = regions ? { whole: regions, loose: [] } : sharing(() => together(lists)), area = notes.length > 1 ? flatArea(lists.flat(), []) : regions ? regionsArea(regions) : main.area;
  const { whole, loose } = joined && (joined.loose.length || notes.length < 2 || agrees(joined.whole, lists.flat(), area)) ? joined : { whole: lists[0], loose: lists.slice(1) };
  const all = (test: (note: Note) => boolean) => notes.every(test);
  const surface = surfaceOf(main.options.solidForm);
  const paint = noteFill(main.options) ?? ([...(readColor(main.options.backgroundColor) ?? readColor(main.options.borderColor) ?? readColor(undefined)!).slice(0, 3), 1] as Rgba);
  return {
    notes, whole, loose, holes: [], area, heavy: !joined,
    solid: {
      id: main.id, noteIds: notes.map(({ id }) => id).sort(), ...(main.group ? { groupId: main.group } : {}), name: partName(main.id, main.words), color: paint, ...(surface && { surface }),
      regions: [], pockets: [], crossCuts: [], base: main.unit!.base!, thickness: main.unit!.thickness!,
      auto: { kind: all((note) => !note.set), base: all((note) => note.base === undefined), thickness: all((note) => note.thickness === undefined) },
      body: main.body, keeps: main.keeps, outlineError: Math.max(...notes.map(({ error }) => error)), ...more,
    },
  };
}

/** Takes a draft's holes out of it. */
function carve({ solid, whole, loose, holes }: Draft): void {
  const top = solid.base + solid.thickness, outline = (hole: { regions: Region[] }) => hole.regions;
  const leave = (hole: Draft["holes"][number]) => {
    for (const region of hole.regions) solid.crossCuts.push({ noteId: hole.id, region, z0: hole.depth === Infinity ? solid.base : top - hole.depth, z1: top });
  };
  // Holes of one depth that meet, or lie within each other, are one hole, under the largest one's name.
  const sets = groupedBy(holes.sort(largestFirst), (hole) => String(hole.depth)).flatMap((same) => clusters(same, (a, b) => meets(a.regions, b.regions)))
    .flatMap((set) => {
      const { whole: all, loose: apart } = together(set.sort(largestFirst).map(outline));
      if (!apart.length) return [{ ...set[0], regions: all, parts: set }];
      set.forEach(leave);
      return [];
    });
  let lists = [whole, ...loose];
  const take = (regions: Region[]): boolean => {
    const left = lists.map((list) => combine("difference", list, regions));
    if (left.some((list) => !list)) return false;
    lists = (left as Region[][]).filter((list) => list.length);
    return true;
  };
  const off = new Set<typeof sets[number]>(), drop = (set: typeof sets[number]) => { set.parts.forEach(leave); off.add(set); };
  // Those that cross an edge first; the ones clear of every edge then go in one step.
  const through = sets.filter((set) => set.depth === Infinity), inside = through.filter((set) => lists.every((list) => relate(list, set.regions).clear));
  for (const set of through) if (!inside.includes(set) && !take(set.regions)) drop(set);
  if (inside.length && !take(inside.flatMap(outline))) for (const set of inside) if (!take(set.regions)) drop(set);
  const taken = through.filter((set) => !off.has(set));
  if (taken.length && !loose.length && !agrees(lists.flat(), [...whole, ...taken.flatMap(outline)], flatArea(whole, taken.flatMap(outline)))) { lists = [whole]; taken.forEach(drop); }
  const deeper: Region[][] = [];
  for (const set of sets.filter(({ depth }) => depth !== Infinity).sort((a, b) => b.depth - a.depth || largestFirst(a, b))) {
    // Only what is left of the plate, and not where a deeper one already went.
    const on = lists.filter((list) => meets(list, set.regions));
    let left: Region[] | null = on.length === 1 ? combine("both", set.regions, on[0]) : on.length ? null : [];
    const met = deeper.filter((other) => meets(set.regions, other));
    for (const other of met) left = left && left.length ? combine("difference", left, other) : left;
    const cut = met.length > 0 || on.some((list) => !relate(list, set.regions).clear), under = met.flat();
    // What it covers beside the deeper ones, without the part of that which is off the plate.
    if (left && cut && on.length && !agrees(left, [...set.regions, ...on[0], ...under], flatArea(set.regions, under) - flatArea(set.regions, [...on[0], ...under]))) left = null;
    if (left) for (const region of left) solid.pockets.push({ noteId: set.id, region, depth: set.depth, ...(cut && { whole: set.regions }) });
    else set.parts.forEach(leave);
    deeper.push(set.regions);
  }
  solid.regions = lists.flat();
  if (loose.length) solid.unjoined = true;
}

// ─── Lines ───────────────────────────────────────────────────────────

/** Half an arrowhead's width, as a share of its length (the canvas's marker). */
const HEAD = 0.4;

/**
 * `meets` says how high a line meets a note at a point, or undefined when the note is not in 3D. `onTo`: how far on, the way
 * it came from `before`, it reaches the foot of the body that stands in the note's place; null where it is there already.
 */
function linesOf(slate: StoredSlate, meets: (id: string, at?: P) => number | undefined, onTo: (id: string, at: P, before: P) => P | null, free?: boolean): SolidLine[] {
  const stored = new Map(associationsOf(slate).map((line) => [String(line.id ?? `${line.parentId}->${line.childId}`), line]));
  if (!stored.size) return [];
  const up = (x: number, y: number): P => [x, 0 - y];
  // A bare point is a box of 1 round it that nothing goes round, as on the canvas (Connector.connectToPoint).
  const points = free ? [...stored.values()].filter((line) => line.targetPoint) : [];
  const drawn = !points.length ? slate : { nodes: [
    ...slate.nodes.map((node) => ({ ...node, relationships: { associations: (node.relationships?.associations ?? []).map((line: any) => (line?.targetPoint ? { ...line, targetPoint: null } : line)) } })),
    ...points.map(({ childId: id, targetPoint: { x, y } }) => ({ options: { id, xPos: x - 0.5, yPos: y - 0.5, width: 1, height: 1, isComment: true } })),
  ] };
  return slateLineLayout(drawn).lines.flatMap((line) => {
    const style = stored.get(line.id) ?? {}, loose = style.targetPoint;
    const color = readColor(style.lineColor || "#666666"), alpha = color && color[3] * Math.max(0, Math.min(1, Number(style.lineOpacity ?? 1)));
    if (!color || !alpha) return [];
    const path: Loop = [];
    let a: P = [0, 0];
    for (const [command, ...n] of line.commands) {
      const b = up(n[n.length - 2], n[n.length - 1]);
      if (command === "L" && (a[0] !== b[0] || a[1] !== b[1])) path.push({ k: "L", a, b });
      if (command === "C") path.push({ k: "C", a, c1: up(n[0], n[1]), c2: up(n[2], n[3]), b });
      if (command === "Q") {
        const q = up(n[0], n[1]), toward = (p: P): P => [p[0] + ((q[0] - p[0]) * 2) / 3, p[1] + ((q[1] - p[1]) * 2) / 3];
        path.push({ k: "C", a, c1: toward(a), c2: toward(b), b });
      }
      a = b;
    }
    // At a bare point it is as high as what it comes from stands.
    const from = meets(line.from, path[0]?.a), to = loose ? from : meets(line.to, path[path.length - 1]?.b);
    if (from === undefined || to === undefined) return [];
    const heads = [line.arrowStart, line.arrowEnd].flatMap((head) => {
      if (!head) return [];
      const { tip: [x, y], size, angle } = head, cos = Math.cos(angle) * size, sin = Math.sin(angle) * size;
      return [[up(x, y), up(x - cos + HEAD * sin, y - sin - HEAD * cos), up(x - cos - HEAD * sin, y - sin + HEAD * cos)]];
    });
    const reach = (id: string, end: boolean) => {
      // (only a curve has c1 and c2)
      const { a: first, b: last, c1 = last, c2 = first } = path[end ? path.length - 1 : 0] as any, from: P = end ? last : first, head = end ? line.arrowEnd : line.arrowStart;
      const by = onTo(id, head ? up(...(head.tip as P)) : from, end ? c2 : c1);
      if (!by) return;
      const move = (p: P): P => [p[0] + by[0], p[1] + by[1]];
      if (end) path.push({ k: "L", a: from, b: move(from) }); else path.unshift({ k: "L", a: move(from), b: from });
      if (head) { const i = end ? heads.length - 1 : 0; heads[i] = heads[i].map(move); }
    };
    if (path.length) { reach(line.from, false); if (!loose) reach(line.to, true); }
    const label = oneLine(line.label);
    return [{
      id: line.id, ...(loose ? {} : { ends: [line.from, line.to] }), ...(label && { label }), path, width: line.width, z: Math.max(from, to), ...(even(from, to) ? {} : { zEnds: [from, to] }),
      color: [color[0], color[1], color[2], alpha], heads,
    } as SolidLine];
  });
}

// ─── The model ───────────────────────────────────────────────────────

/** A stored slate as solids (the rules are above, what the answer promises is in types.ts). */
export function resolveSolids(stored: StoredSlate, options: ResolveOptions = {}): SolidModel {
  const slate = legible(stored);
  let model: SolidModel | null = null, deep: any[] = [];
  const nodes = (slate.nodes ?? []).filter((node) => node?.options?.id);
  try { model = limited(MOST_WORK, () => resolved(slate, options)); } catch (error: any) {
    // Lists in lists, thousands deep, where a word or a number should be: reading it runs out of stack.
    if (!/stack|recursion/i.test(error?.message)) throw error;
    deep = nodes.filter(bottomless);
  }
  if (model) return model;
  const none = resolved({ options: { space3d: slate.options?.space3d }, nodes: [] } as any, options), found = deep.length ? deep : nodes, ids = found.map(({ options: { id } }) => (typeof id === "object" ? "" : String(id)));
  return { ...none, issues: [{ code: "too_complex", level: "stop", noteIds: ids.filter(Boolean), message: deep.length ? `${sentence(say("the note", ids[0], oneLine(deep[0].options.text)))} holds data nested thousands of levels deep, which 3D can't read. Delete it, or make it again.` : TOO_MANY }] };
}
/** A slate whose notes all name their shape in words. Where one holds something else (a number, a list, from an older file or a broken client), whoever reads it as words would throw, and no note of the slate would be in 3D. */
function legible(slate: StoredSlate): StoredSlate {
  const odd = (value: unknown) => value !== undefined && value !== null && typeof value !== "string", said = (value: unknown) => { try { return odd(value) ? String(value) : value; } catch { return ""; } };
  const wrong = (node: any) => odd(node?.options?.shape) || odd(node?.options?.vectorPath);
  return Array.isArray(slate.nodes) && slate.nodes.some(wrong) ? { ...slate, nodes: slate.nodes.map((node) => (wrong(node) ? { ...node, options: { ...node.options, shape: said(node.options.shape), vectorPath: said(node.options.vectorPath) } } : node)) } : slate;
}
/** Whether something holds more in more, level under level, than any note does. */
function bottomless(value: unknown): boolean {
  let level = [value], depth = 0;
  while (level.length && depth++ < 500) level = [...new Set(level.flatMap((each) => (each && typeof each === "object" ? Object.values(each) : [])))];
  return level.length > 0;
}

/** What a slate may take (work.ts), some seconds. */
const MOST_WORK = 1e8;

function resolved(slate: StoredSlate, options: ResolveOptions): SolidModel {
  const space = spaceOf(slate, options.space), issues = new Map<string, Issue[]>(), wanted = options.ids && new Set(options.ids.map(String));
  const every = readNotes(slate, issues), order = new Map(every.map((note, i) => [note.id, i]));
  const sorted = [...every].sort(byId), units = stack(sorted.filter(({ kind }) => kind === "add"), space.thickness, hasRealSize(slate.options?.space3d as Space3d | undefined), sorted.filter(({ kind, words, reason }) => kind === "flat" && words && reason !== "hidden" && reason !== "not_exportable"), sorted.filter(({ kind }) => kind === "cut")).sort((a, b) => a.area - b.area || byId(a, b));
  const notes = wanted ? every.filter(({ id }) => wanted.has(id)) : every, chosen = new Set(notes);
  const solidNotes = sorted.filter((note) => note.kind === "add" && chosen.has(note));

  // Parts: a group's notes at one base and thickness that overlap or share a border.
  const plain = solidNotes.filter((note) => !note.pieces);
  const sets = [
    ...plain.filter((note) => !note.group || note.body).map((note) => [note]),
    ...groupedBy(plain.filter((note) => note.group && !note.body), (note) => note.group!).flatMap((group) =>
      clusters(group, (a, b) => even(a.unit!.base!, b.unit!.base!) && even(a.unit!.thickness!, b.unit!.thickness!) && joins(a.regions, b.regions))),
  ];
  const drafts: Draft[] = sets.map((set) => draft(set.sort(largestFirst)));
  for (const note of solidNotes) for (const piece of note.pieces ?? []) {
    const made = draft([note], { id: `${note.id}#${piece.n}`, color: piece.color }, piece.regions);
    if (!piece.exact) made.solid.crossCuts.push(...piece.under.map((region) => ({ noteId: note.id, region, z0: made.solid.base, z1: made.solid.base + made.solid.thickness })));
    drafts.push(made);
  }
  drafts.sort((a, b) => order.get(a.notes[0].id)! - order.get(b.notes[0].id)!);
  const draftsOf = new Map<string, Draft[]>();
  for (const each of drafts) for (const { id } of each.notes) draftsOf.set(id, [...(draftsOf.get(id) ?? []), each]);

  /** The id of the solid of `unit` that something with these regions stands on. */
  const standsOn = (unit: Unit | undefined, regions: Region[]): string | undefined => {
    const own = unit?.notes.flatMap((note) => draftsOf.get(note.id) ?? []) ?? [];
    return (own.find((each) => holds(each.whole, regions)) ?? own[0])?.solid.id;
  };
  for (const { solid, notes: [note], whole } of drafts) {
    const on = standsOn(note.unit!.holder, whole);
    if (on) solid[note.base === undefined ? "restsOn" : "over"] = on;
  }

  // Holes.
  const partOf = ({ solid, notes: [main] }: Draft) => say("the part", solid.id, main.words);
  const cuts: Cut[] = [], heightOf = new Map<string, number>(), topOf = ({ solid }: Draft) => solid.base + solid.thickness;
  for (const note of sorted) {
    if (note.kind !== "cut" || !chosen.has(note)) continue;
    const under = drafts.filter(({ whole, loose, notes: [{ unit }] }) => !unit!.pockets?.includes(note) && [whole, ...loose].some((regions) => relate(regions, note.regions).overlap)).sort((a, b) => byId(a.solid, b.solid));
    let targets = note.group ? under.filter(({ notes: [first] }) => first.group === note.group) : [];
    if (!targets.length && under.length) {
      // The highest first; at one height the smallest.
      const ranked = under.map((each) => ({ id: each.solid.id, main: each.notes[0], top: topOf(each), round: holds(each.whole, note.regions), area: each.area }))
        .sort((a, b) => (even(a.top, b.top) ? 0 : b.top - a.top) || a.area - b.area || byId(a, b));
      const first = ranked.find(({ round }) => round), below = ranked[0].main.unit!.holder?.notes;
      targets = under.filter((each) => { const [main] = each.notes; return first ? main === first.main || topOf(each) > first.top + EVEN : main === ranked[0].main || below?.includes(main); });
    }
    const depth = within(note.options.solidDepth, SOLID_LIMITS.thickness) ?? null, name = say("the hole", note.id, note.words);
    const high = Math.max(...targets.map(topOf)), foot = Math.min(...targets.map(({ solid }) => solid.base)), low = depth === null ? -Infinity : high - depth;
    const cut = targets.filter((each) => low < topOf(each) - EVEN);
    for (const each of cut) {
      each.holes.push({ id: note.id, regions: note.regions, area: note.area, depth: low <= each.solid.base + EVEN ? Infinity : topOf(each) - low });
      each.solid.outlineError = Math.max(each.solid.outlineError, note.error);
    }
    cuts.push({ noteId: note.id, ...(note.words && { name: note.words }), regions: note.regions, depth, solidIds: cut.map(({ solid }) => solid.id).sort() });
    heightOf.set(note.id, targets.length ? high : 0);
    const add = (issue: Issue) => issues.set(note.id, [...(issues.get(note.id) ?? []), issue]);
    const change = (solid: Record<string, any>) => [{ kind: "update_nodes" as const, target: { ids: [note.id] }, changes: { solid } }];
    if (!targets.length) {
      add({ code: "hole_cuts_nothing", level: "warn", noteIds: [note.id], message: `${sentence(name)} cuts nothing: no solid is under it. Move it onto the part it should cut, or make it solid.`, fix: { label: "Leave it out", operations: change({ kind: "flat" }) } });
    } else if (depth !== null && low < foot - EVEN) {
      const thick = high - foot, size = (value: number) => (space.mmPerUnit ? `${+(value * space.mmPerUnit).toFixed(3)} mm` : `${+value.toFixed(2)} units`);
      add({
        code: "depth_too_deep", level: "stop", noteIds: [note.id], ...(space.mmPerUnit ? { mm: thick * space.mmPerUnit } : {}),
        message: `${sentence(name)} is ${size(depth)} deep, but ${partOf(targets[0])} is only ${size(thick)} thick. Make the hole shallower, or cut it all the way through.`,
        fix: { label: "Cut all the way through", operations: change({ depth: null }) },
      });
    }
    const missed = targets.length ? under.filter((each) => !targets.includes(each) && topOf(each) > low + EVEN) : [];
    if (missed.length) {
      const grouped = [...targets, ...missed].map(({ notes: [main] }) => main).concat(note);
      add({
        code: "hole_stops_short", level: "warn", noteIds: [note.id, ...missed.map(({ notes: [main] }) => main.id)],
        message: `${sentence(name)} cuts ${list(targets.map(partOf))}, but not ${list(missed.map(partOf))}, which it is also over. Group them to cut them all.`,
        ...(grouped.some(({ group }) => group) ? {} : { fix: { label: "Group them", operations: [{ kind: "update_nodes" as const, target: { ids: [...new Set(grouped.map(({ id }) => id))] }, changes: { groupId: `part-${note.id}`.slice(0, 64) } }] } }),
      });
    }
  }
  for (const each of drafts) if (each.heavy || !sharing(() => { carve(each); return true; })) each.heavy = true;
  // An allowance of its own, so that measuring never leaves a part out.
  limited(MOST_WORK / 2, () => { for (const each of drafts) each.extent = each.heavy ? null : extentOf(each.solid); });

  // A part that its holes took all of.
  const gone = drafts.filter(({ extent }) => !extent), kept = drafts.filter(({ extent }) => extent), solids = kept.map(({ solid }) => solid), left = new Set(solids.map(({ id }) => id));
  const flats: Flat[] = [];
  for (const { notes: [note, ...others], solid, holes, heavy } of gone) {
    if (note.pieces && draftsOf.get(note.id)!.some((each) => !gone.includes(each))) continue;
    for (const each of [note, ...others]) if (!flats.some((flat) => flat.noteId === each.id)) flats.push({ noteId: each.id, reason: heavy ? "too_complex" : "no_outline", z: solid.base, ...(each.words && { name: each.words }) });
    issues.set(note.id, [...(issues.get(note.id) ?? []), heavy ? {
      code: "too_complex", level: "stop", noteIds: [note.id, ...others.map(({ id }) => id)],
      message: tooMuchIn(say("the part", note.id, note.words)),
    } : {
      code: "nothing_solid", level: "warn", noteIds: [note.id, ...holes.map(({ id }) => id)],
      message: `Nothing is left of ${say("the part", note.id, note.words)}: the ${holes.length > 1 ? "holes on it cover" : "hole on it covers"} all of it. Make ${holes.length > 1 ? "them" : "it"} smaller, or make ${holes.length > 1 ? "one of them" : "it"} solid.`,
    }]);
  }
  for (const solid of solids) for (const key of ["restsOn", "over"] as const) if (solid[key] && !left.has(solid[key]!)) delete solid[key];

  for (const note of notes) {
    if (note.kind !== "flat") continue;
    const holder = holderOf(note.regions, note.area * (1 - 1e-9), units), on = standsOn(holder, note.regions);
    const z = note.base ?? (holder ? holder.base! + holder.thickness! : 0);
    flats.push({ noteId: note.id, reason: note.reason!, z, ...(note.words && { name: note.words }), ...(on && left.has(on) ? { restsOn: on } : {}) });
  }
  flats.sort((a, b) => order.get(a.noteId)! - order.get(b.noteId)!);
  // (where a board is and how large, only the canvas that draws it knows: a host puts it on the board's record)
  if (!wanted) for (const { id } of slateBoards(slate)) { const box = boxOn(id === "main" ? slate.creative : slate.boards?.[id]); flats.push({ noteId: id, reason: "board", z: 0, ...(box && { box }) }); }

  for (const { solid, notes: own } of drafts) for (const { id } of own) heightOf.set(id, solid.base);
  for (const { noteId, reason, z } of flats) if (reason !== "hidden" && reason !== "not_exportable") heightOf.set(noteId, z);
  // A line meets a note at its foot, or on top of a lower part the note hangs over the edge of: under it, the line would be lost.
  const lines = linesOf(slate, (id, at) => {
    const foot = heightOf.get(id), own = draftsOf.get(id)?.[0];
    if (foot === undefined || !own || !at) return foot;
    const [x, y] = at, d = 0.01, spot: Region[] = [{ outer: boxLoop(x - d, y - d, x + d, y + d), holes: [] }];
    return Math.max(foot, ...drafts.filter((each) => topOf(each) > foot && topOf(each) < topOf(own) - EVEN && holds(each.whole, spot)).map(topOf));
  }, (id, at, before) => {
    const own = draftsOf.get(id)?.[0];
    if (!own?.solid.body) return null;
    const { min, max } = loopBounds([own.whole[0].outer])!, inside = (by: number) => windingAt(own.whole, [at[0] + way[0] * by, at[1] + way[1] * by]) !== 0;
    const middle: P = [(min[0] + max[0]) / 2 - at[0], (min[1] + max[1]) / 2 - at[1]];
    // One that would pass it by turns to its middle; one that ends in it goes back to its edge.
    let way: P = [at[0] - before[0], at[1] - before[1]], to = (middle[0] * way[0] + middle[1] * way[1]) / (way[0] ** 2 + way[1] ** 2);
    if (!(to > 0 && inside(to))) { way = middle; to = 1; }
    let out = inside(0) ? -1e9 : 0;
    for (let i = 0; i < 70; i++) { const half = (out + to) / 2; if (inside(half)) to = half; else out = half; }
    return Math.hypot(way[0] * to, way[1] * to) < 0.05 ? null : [way[0] * to, way[1] * to];
  }, options.free);

  // Some notes alone stand on the floor.
  const lowest = Math.min(...solids.map(({ base }) => base));
  if (wanted && solids.length && lowest) {
    for (const solid of solids) {
      solid.base -= lowest;
      for (const cross of solid.crossCuts) { cross.z0 -= lowest; cross.z1 -= lowest; }
    }
    for (const flat of flats) flat.z -= lowest;
    for (const line of lines) { line.z -= lowest; if (line.zEnds) line.zEnds = [line.zEnds[0] - lowest, line.zEnds[1] - lowest]; }
  }
  const most = (sign: 1 | -1, of: (each: Draft) => number) => sign * Math.max(...kept.map((each) => sign * of(each)));
  return {
    v: 1, space, solids, cuts: cuts.sort((a, b) => order.get(a.noteId)! - order.get(b.noteId)!), flats, lines, issues: notes.flatMap(({ id }) => issues.get(id) ?? []),
    bounds: solids.length
      ? {
        min: [most(-1, ({ extent }) => extent!.min[0]), most(-1, ({ extent }) => extent!.min[1]), most(-1, ({ solid }) => solid.base)],
        max: [most(1, ({ extent }) => extent!.max[0]), most(1, ({ extent }) => extent!.max[1]), most(1, ({ solid, extent }) => solid.base + extent!.high)],
      } : { min: [0, 0, 0], max: [0, 0, 0] },
  };
}
