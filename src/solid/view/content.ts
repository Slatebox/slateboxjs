/**
 * What there is to draw, put together from the engine's answers and the stored notes: parts, flat notes, waiting
 * suggestions, lines and words, and where each of them is now (drags and layers apart included). It knows nothing of the
 * camera, the pointer or the page.
 */
import { GROUND_LAYER as GROUND } from "../ground";
import type { Cut, Flat, SolidBuild, SolidGhost, SolidLayer, SolidLine, SolidModel, StoredNode, StoredSlate, ViewPart } from "../types";
import { flattenLoop } from "../geom";
import type { P } from "../types";
import { Atlas, type Picture } from "./atlas";
import { onLevel, type V3 } from "./camera";
import { inked, inkOf, Pictures, paintBoard, paintFlat, paintTop, pictureUrls, strokeOf } from "./fills";
import { goesRound, isBeside, kept, lidOf, outlineOf, settled, touches, under, type Aim, type Kept, type Lid, type Plan } from "./drop";
import { cssColor } from "./look";
import { SOLID_LIMITS } from "../units";
import { coverOf, Near, type Box4 } from "./near";
import { drawWords, isCustom, layWords, readNote, type NoteLook, type Words } from "./notes";
import { insidePolygon, pick, type Hit, type Target } from "./pick";
import { lidRooms, namePlaces, wordsPlace, type Place } from "./places";
import { alongPath, flatPath, makeRibbons } from "./ribbons";
import type { Item, LineItem, SolidScene, Sticker } from "./scene";
import { makeShape, type Shape } from "./shape";

export type Part = Omit<ViewPart, "shape" | "mesh"> & { shape: Shape };
/** One thing in the drawing. key is `p:<part>`, `f:<flat note>`, `g:<suggestion>:<part>` or `l:<line>`. */
export interface Entry { key: string; part?: Part; flat?: Flat; ghost?: string; note?: NoteLook; at: V3; layer: string }
export interface Change { thickness?: number; base?: number; dx?: number; dy?: number; color?: ArrayLike<number> }
/** What a person has hold of, or points at. */
export interface Found { ids: string[]; part?: Part; cut?: Cut; flat?: Flat; point: V3; key: string }

export interface ToDraw { words: Picture[]; fills: Picture[]; stickers: Array<{ sticker: Omit<Sticker, "uv">; key: string; from: "words" | "fills" }> }

const WAITING = 0.42;
/** How much higher than what it is painted over, at the same height, a thing is: more on a wide slate, so that no edge under it shows through from afar. In a pile each step is smaller than the one under it, and all of them together are less than `all`. */
const STEP = { least: 2, most: 8, share: 1 / 320, all: 32 };
/** Pixels past the screen that a name may be asked about. */
const PAST = 240;
/** Of a very large slate: the least height of a line of words that are drawn, in pixels. */
const READABLE = 14;
export const GHOST_COLOR = { light: "#6d28d9", dark: "#a78bfa" };

/** The note a part is of: a drawing is several parts of one. */
const plainId = (id: string) => id.replace(/#\d+$/, "");
/** A part's box on the slate, and the corners of one. */
const boxOnSlate = ({ origin: [x, y], shape: { min, max } }: Pick<Part, "origin" | "shape">): Box4 => [x + min[0], y + min[1], x + max[0], y + max[1]];
const cornersOf = ([a, b, c, d]: Box4): P[] => [[a, b], [c, b], [c, d], [a, d]];
/** Places on the slate as a note has them: about its middle, turned with it, y down. */
const inNote = ({ x, y, w, h, angle }: NoteLook) => { const r = (angle * Math.PI) / 180, cos = Math.cos(r), sin = Math.sin(r), mx = x + w / 2, my = -(y + h / 2); return (points: P[]) => points.map(([px, py]): P => [(px - mx) * cos - (py - my) * sin, -(px - mx) * sin - (py - my) * cos]); };
type Written = { look: NoteLook; words: Words | null };
const sameWords = (a: Written | undefined, b: Written) => Boolean(a) && [a!, b].map(({ look: { x, y, w, h, angle }, words }) => JSON.stringify([x, y, w, h, angle, words])).every((one, _, all) => one === all[0]);

export class Content {
  parts = new Map<string, Part>();
  cuts: Cut[] = [];
  flats: Flat[] = [];
  lines: SolidLine[] = [];
  space: SolidModel["space"] = { mmPerUnit: null, unit: "mm", thickness: null };
  ghosts = new Map<string, { ghost: SolidGhost; parts: Part[]; lines: SolidLine[] }>();
  dark = false;
  accent: ArrayLike<number> = [0.18, 0.44, 0.93];
  /** 0 to 1, by note id: what is being dragged. */
  changes = new Map<string, Change>();
  selected = new Set<string>();
  hover = "";
  hidden = new Set<string>();
  faded = new Set<string>();
  spread = 0;
  /** A very large slate: its edges are left out, and the words that are too small to read or out of sight. */
  plain = false;
  /** For a presentation, which has its own way with drawings and with what lies on what (solid-bodies.ts). */
  talk = false;

  notes = new Map<string, { look: NoteLook; words: Words | null; source: string }>();
  entries: Entry[] = [];
  index = new Map<string, number>();
  moves = new Map<string, V3>();
  layerOfPart = new Map<string, string>();
  layerOfNote = new Map<string, string>();
  partOfNote = new Map<string, Part>();
  private flatOf = new Map<string, Flat>();
  private restingOn = new Map<string, Part[]>();
  /** What lies only partly on the top of a body, by the height it was given there. */
  private partlyOn = new Map<string, Part[]>();
  private alphas = new Map<string, number>();
  ends = new Map<string, { from: string; to: string; label?: string; share: number; size: number; /** 1: dashes, 2: dots. */ dash?: number }>();
  drawnLines: Array<{ line: SolidLine; ghost: boolean; cut?: Cut; length: number; dash?: number }> = [];
  private readonly polygons = new WeakMap<object, P[]>();
  /** Notes whose words the page writes itself (cast's quiet): they are left out. */
  quiet?: readonly string[];
  readonly words: Atlas;
  readonly fills: Atlas;
  readonly pictures: Pictures;
  private readonly pen = document.createElement("canvas").getContext("2d");
  private shapesNow = "";
  /** Counts up when web fonts arrive: words are measured and drawn again. */
  private fonts = 0;

  constructor(private readonly scene: SolidScene, phone: boolean, onPicture: () => void) {
    this.words = new Atlas(2048, phone ? 768 : 1024);
    this.fills = new Atlas(2048, 1024);
    this.pictures = new Pictures(onPicture);
  }

  fontsArrived() { this.fonts++; for (const note of this.notes.values()) note.source = ""; }

  /** The slate's notes as they are drawn, those in `changed` (or all) read again. */
  read(slate: StoredSlate, changed?: string[]) {
    this.ranks = new Map(slate.nodes.map((node, i) => [String(node.options.id), i]));
    const only = changed && new Set(changed), seen = new Set<string>();
    for (const node of slate.nodes) {
      const id = String(node.options.id);
      seen.add(id);
      if (only && !only.has(id) && this.notes.has(id)) continue;
      this.readOne(id, node);
    }
    for (const id of this.notes.keys()) if (!seen.has(id) && !id.startsWith("ghost\n")) this.notes.delete(id);
    this.ends.clear();
    this.readEnds(slate);
  }

  /** The same reading, a note at a time and before there is a build: what read() then finds done it does not do again. Its pictures are asked for now, so that they are there when they are wanted. */
  *reading(slate: StoredSlate) {
    for (const node of slate.nodes) {
      const id = String(node.options.id);
      yield this.readOne(id, node);
      const look = this.notes.get(id)?.look;
      if (look && !this.talk && (look.options.image || inked(look.options))) for (const url of pictureUrls(look)) this.pictures.get(url);
    }
  }

  private readOne(key: string, node: StoredNode) {
    const source = JSON.stringify(node.options);
    if (this.notes.get(key)?.source === source) return;
    // One that cannot be read is a plain box where it lies: the others are none the worse for it.
    let look: NoteLook, words: Words | null = null;
    try { look = readNote(node); } catch { const { id, xPos, yPos, width, height } = node.options; look = readNote({ ...node, options: { id, xPos, yPos, width, height, backgroundColor: "transparent", borderWidth: 0 } }); }
    try { words = layWords(look, this.pen); } catch { /* its words cannot be laid out: it is there without them */ }
    this.notes.set(key, { look, words, source });
  }

  private readEnds(slate: StoredSlate) {
    for (const node of slate.nodes) for (const a of node.relationships?.associations ?? []) {
      const from = String(a.parentId ?? node.options.id), to = String(a.targetPoint ? from : a.childId);
      this.ends.set(String(a.id ?? `${from}->${to}`), { from, to, label: a.label ? String(a.label) : undefined, share: Number.isFinite(a.labelPosition) ? a.labelPosition : 0.5, size: Number.isFinite(a.labelFontSize) ? a.labelFontSize : 13, dash: a.lineDash === "dashed" ? 1 : a.lineDash === "dotted" ? 2 : 0 });
    }
  }

  /** Who is chosen has changed: a chosen hole is drawn round. */
  setSelection() { this.setLines(); this.place(); }
  /** How far a part is from where the slate has it, layers apart. */
  surfaceOffset = (part: Part): V3 => this.moveOf(this.layerOfPart.get(part.id) ?? GROUND, part.noteIds[0]);

  noteOf = (id: string) => this.notes.get(id)?.look;
  partOf = (noteId: string) => this.partOfNote.get(noteId);
  cutOf = (noteId: string) => this.cuts.find((c) => c.noteId === noteId);

  /** A whole build of the slate itself: every part it has. */
  setBuild(parts: Map<string, Part>, build: Pick<SolidBuild, "cuts" | "flats" | "lines" | "space" | "layers">) {
    this.parts = parts;
    // A hole over the whole of a solid leaves nothing of it: what the view asks a hole about is only what is still there.
    this.cuts = build.cuts.map((cut) => ({ ...cut, solidIds: cut.solidIds.filter((id) => parts.has(id)) }));
    this.flats = build.flats.filter((f) => f.reason !== "hidden" && f.reason !== "comment");
    this.lines = build.lines;
    this.space = build.space;
    this.partOfNote.clear();
    this.flatOf = new Map(this.flats.filter((flat) => flat.reason !== "board").map((flat) => [flat.noteId, flat]));
    this.restingOn.clear();
    this.cleared = new WeakMap();
    this.homeless.clear();
    for (const part of parts.values()) {
      for (const id of part.noteIds) this.partOfNote.set(id, part);
      if (part.restsOn) this.restingOn.set(part.restsOn, [...(this.restingOn.get(part.restsOn) ?? []), part]);
    }
    this.partlyOn.clear();
    const raised = [...parts.values()].filter((part) => !part.restsOn && part.base > 0);
    if (raised.length) for (const { id, body, base, thickness, ...at } of parts.values()) if (body) {
      const [a, b, c, d] = boxOnSlate(at), on = raised.filter((part) => { const [x0, y0, x1, y1] = boxOnSlate(part); return part.id !== id && Math.abs(part.base - base - thickness) < 0.01 && x0 < c && x1 > a && y0 < d && y1 > b; });
      if (on.length) this.partlyOn.set(id, on);
    }
    this.setLayers(build.layers ?? []);
    this.unpiled = !this.talk;
    this.piles++;
    if (this.shown) this.pileUp();
    this.compose();
  }

  private layers: SolidLayer[] = [];
  /** How far each note's layer is moved when layers are apart. While they are, it stays: whatever is moved, by whomever, no other note goes anywhere, and the note itself is where the hand let go of it. */
  private stays = new Map<string, V3>();
  /** Layers are about to come apart: from where the slate has them now. */
  partLayers() { this.stays.clear(); this.setLayers(this.layers); }
  private setLayers(layers: SolidLayer[]) {
    this.layers = layers;
    if (!this.spread || this.talk) this.stays.clear();
    this.moves = new Map(layers.map(({ id, apart, noteIds }) => {
      // (what is new goes with those of its layer that are there)
      const to = this.stays.get(noteIds.find((note) => this.stays.has(note)) ?? "") ?? apart;
      for (const note of noteIds) if (!this.stays.has(note)) this.stays.set(note, to);
      return [id, to];
    }));
    this.layerOfPart = new Map(layers.flatMap((l) => l.solidIds.map((id) => [id, l.id] as const)));
    this.layerOfNote = new Map(layers.flatMap((l) => l.noteIds.map((id) => [id, l.id] as const)));
  }

  private corner = (p: Part, c: V3): V3 => [p.origin[0] + c[0], p.origin[1] + c[1], p.origin[2] + c[2]];

  setGhost(ghost: SolidGhost, parts: Part[], lines: SolidLine[]) {
    const mine = new Set(ghost.noteIds);
    for (const node of ghost.slate.nodes) if (mine.has(String(node.options.id))) this.readOne(`ghost\n${ghost.id}\n${node.options.id}`, node);
    const known = new Set(this.lines.map((l) => l.id));
    this.ghosts.set(ghost.id, { ghost, parts: parts.filter((p) => p.noteIds.some((id) => mine.has(id))), lines: lines.filter((l) => !known.has(l.id)) });
    this.readEnds(ghost.slate);
    this.compose();
  }

  dropGhosts(keep: Set<string>) {
    for (const id of this.ghosts.keys()) if (!keep.has(id)) { this.ghosts.delete(id); for (const key of this.notes.keys()) if (key.startsWith(`ghost\n${id}\n`)) this.notes.delete(key); }
    this.compose();
  }

  /** The list of things to draw. */
  private compose() {
    const entries: Entry[] = [];
    for (const part of this.parts.values()) entries.push({ key: `p:${part.id}`, part, note: this.noteOf(plainId(part.id)), at: part.origin, layer: this.layerOfPart.get(part.id) ?? GROUND });
    for (const [id, { parts }] of this.ghosts) for (const part of parts) {
      const on = this.parts.get(part.restsOn ?? "");
      entries.push({ key: `g:${id}:${part.id}`, part, ghost: id, note: this.notes.get(`ghost\n${id}\n${plainId(part.id)}`)?.look, at: part.origin, layer: (on && this.layerOfPart.get(on.id)) ?? this.layerOfPart.get(part.id) ?? GROUND });
    }
    for (const flat of this.flats) {
      const note = this.noteOf(flat.noteId), box = note ?? this.boardBox(flat);
      if (box) entries.push({ key: `f:${flat.noteId}`, flat, note, at: [box.x + box.w / 2, -(box.y + box.h / 2), flat.z], layer: this.layerOfNote.get(flat.noteId) ?? GROUND });
    }
    for (const line of this.lines) { const end = this.ends.get(line.id); if (end?.label) entries.push({ key: `l:${line.id}`, at: [0, 0, 0], layer: GROUND }); }
    this.entries = entries;
    this.index = new Map(entries.map((e, i) => [e.key, i]));
    for (const key of this.alphas.keys()) if (!this.index.has(key)) this.alphas.delete(key);
    const shapes = entries.map((e) => `${e.key}\n${e.part?.shape.key ?? ""}`).join("\n\n");
    this.setLines();
    if (shapes !== this.shapesNow) { this.shapesNow = shapes; this.scene.setItems(this.placed()); this.keepWritten(); } else this.scene.moveItems(this.placed());
  }

  /** Other parts are there: the words and pictures that are still theirs stay on them, and the rest go now and not with the next paint, which waits until the view is still. */
  private keepWritten() {
    if (!this.stuck) return;
    const { words, fills, stickers } = this.toDraw(() => 0), marks = new Map([...words, ...fills].map(({ key, mark }) => [key, mark]));
    this.stick(stickers.filter(({ key, from }) => this[from].slots.get(key)?.mark === marks.get(key)));
  }

  private slate: StoredSlate | null = null;
  readBoards(slate: StoredSlate) { this.slate = slate; }
  /** What the slate says of a board, which is no note: its first one has a place of its own in it. */
  private boardOf({ noteId }: Flat): { title: string; at?: { x: number; y: number } } {
    const main = noteId === "main", record = main ? this.slate?.creative : this.slate?.boards?.[noteId];
    return { title: String(record?.model?.workshop?.title || "Smart component"), at: main ? this.slate?.options.workshopOrigin : record?.origin };
  }
  boardBox = (flat: Flat) => {
    if (flat.box) return { x: flat.box.x, y: flat.box.y, w: flat.box.width, h: flat.box.height };
    const at = flat.reason === "board" ? this.boardOf(flat).at : undefined;
    return Number.isFinite(at?.x) && Number.isFinite(at?.y) ? { x: at!.x, y: at!.y, w: 640, h: 400 } : null;
  };

  // ─── Where everything is now ───────────────────────────────────────

  /** How much higher a part stands because what holds it is being changed. */
  private lift(part: Part, depth = 0): number {
    const own = this.changeOf(part);
    if (own?.base !== undefined) return own.base - part.base;
    const under = part.restsOn ? this.parts.get(part.restsOn) : undefined;
    if (!under || depth > 50) return 0;
    const change = this.changeOf(under);
    return this.lift(under, depth + 1) + (change?.thickness !== undefined ? change.thickness - under.thickness : 0);
  }
  /** The same for one that lies flat. */
  private liftFlat(flat: Flat): number {
    const base = this.changes.get(flat.noteId)?.base, under = this.parts.get(flat.restsOn ?? "");
    if (base !== undefined) return base - flat.z;
    return under && this.noteOf(flat.noteId)?.options.solidBase === undefined ? this.lift(under) + ((this.changeOf(under)?.thickness ?? under.thickness) - under.thickness) + this.stepOf(under) : 0;
  }
  /** What stands or lies on the floor or on another: a hole and a board have no height of their own. */
  standing = (noteId: string): Part | Flat | undefined => this.partOfNote.get(noteId) ?? this.flatOf.get(noteId);
  baseOf = (noteId: string): number | undefined => { const one = this.standing(noteId); return one && ("base" in one ? one.base : one.z); };
  /** The heights of notes that go up or down together, when the first of them is to have `base`. What rests on another of them comes along by itself, and none goes under the floor. */
  heights(ids: string[], base: number): Map<string, number> {
    const mine = new Set(ids), up = base - (this.baseOf(ids[0]) ?? base), to = new Map<string, number>();
    for (const id of ids) {
      const is = this.baseOf(id);
      if (is !== undefined && !this.carrier(id, mine)) to.set(id, Math.min(SOLID_LIMITS.base.max, Math.max(0, Math.round((is + up) * 10000) / 10000)));
    }
    return to;
  }
  /** Of some notes, the lowest one that this one rests on, one on the other. */
  carrier(id: string, of: Set<string>): string | undefined {
    const one = this.standing(id);
    let found: string | undefined;
    if (one && !("base" in one) && this.noteOf(id)?.options.solidBase !== undefined) return found;
    for (let on = this.parts.get(one?.restsOn ?? ""), i = 0; on && i < 50; on = this.parts.get(on.restsOn ?? ""), i++) found = on.noteIds.find((each) => of.has(each)) ?? found;
    return found;
  }
  /** What the slate must be told when notes are let go so far from where they were, or it would change more than their place (drop.ts). `to`: the heights a hand gave them. */
  kept = (ids: string[], dx: number, dy: number, to?: Map<string, number>, aim?: Aim, feet?: Map<string, number>): Map<string, Kept> =>
    kept({ parts: this.parts.values(), flats: this.flats, noteOf: this.noteOf, cuts: this.cuts.map((cut) => [cut.noteId, cut.regions.map((r) => this.polygon(r.outer))]), linked: new Set([...this.ends.values()].flatMap(({ from, to }) => [from, to])), even: this.space.thickness !== null }, ids, dx, dy, to, aim, feet);
  /** The bodies that notes in a hand can go on: not those in it, nor what stands on them. With layers apart every note stays in its own. */
  private lidsFor(ids: string[]): Lid[] {
    const hand = new Set(ids);
    return this.spread ? [] : [...this.parts.values()].filter((part) => part.body && !part.noteIds.some((id) => hand.has(id)) && !this.carrier(part.noteIds[0], hand)).map(lidOf);
  }
  /** A note's outline on the slate, how much that holds, and whether anything stands on it. */
  private planOn(id: string): Plan {
    const part = this.partOf(id), note = this.noteOf(id)!, shape = part?.shape;
    return { outline: part ? outlineOf(part) : [cornersOf([note.x, -note.y - note.h, note.x + note.w, -note.y])], area: part?.body?.area ?? (shape ? (shape.max[0] - shape.min[0]) * (shape.max[1] - shape.min[1]) * 0.7 : note.w * note.h), thick: part?.thickness ?? 0, frame: Boolean(part && (this.holdsOthers(part) || this.flats.some(({ restsOn }) => restsOn === part.id))) };
  }
  /** The body that a note is over, so far from where it is, if it is `high` and would be inside it. */
  lidUnder(ids: string[], lead: string, dx: number, dy: number, high: number): string | undefined {
    const lids = this.lidsFor(ids);
    return lids.length ? under(lids, this.planOn(lead), dx, dy, high)?.id : undefined;
  }
  /**
   * Where a hand brings notes when it points at a body, when the note would be inside one, or when it takes them from one's
   * top: by their level over the floor they would be in it or behind it. `from`: where the first of them, `lead`, was taken
   * hold of; `go`: how far they go when the hand goes so far (the grid, a straight way); `loose`: just so far, and nothing is
   * pulled onto a top. → how far, and onto which body; null: there is none near.
   */
  onto(ids: string[], lead: string, sight: { from: V3; way: V3 }, rise: number, from: V3, go: (x: number, y: number) => P, loose: boolean): { by: P; on?: string } | null {
    const all = this.lidsFor(ids);
    if (!all.length) return null;
    const plan = this.planOn(lead), { outline } = plan, base = this.baseOf(lead) ?? 0, hand = new Set(ids);
    const to = (z: number) => { const at = onLevel(sight, from[2] + (z - base) * rise); return at && go(at[0] - from[0], at[1] - from[1]); };
    const lay = all.find((lid) => Math.abs(lid.top - base) < 0.01 && touches(lid, outline, 0, 0)), stand = lay ? 0 : base, floor = to(stand), lids = all.filter((lid) => lid.top > stand + 0.01);
    // What lies on a body is over its top, too.
    let at = this.entries[this.index.get(pick([...this.targets()].filter(({ id }) => !this.entries[this.index.get(id)!].part!.noteIds.some((each) => hand.has(each))), sight, rise)?.id ?? "") ?? -1]?.part;
    while (at && !lids.some(({ id }) => id === at!.id)) at = this.parts.get(at.restsOn ?? "");
    const aimed = lids.find((lid) => lid.id === at?.id && (plan.area <= lid.area || (floor && isBeside(lid, plan, stand) && touches(lid, outline, ...floor) && !goesRound(lid, plan, ...floor))));
    for (const lid of [aimed, lay, floor && under(lids, plan, ...floor, stand)]) {
      const by = lid && to(lid.top);
      if (by && !goesRound(lid, plan, ...by) && ((lid !== lay || lid === aimed) && !loose || touches(lid, outline, ...by))) return { by: loose ? by : settled(lid, outline, by, [from[0], from[1]]), on: lid.id };
    }
    return lay && floor ? { by: floor } : null;
  }
  private changeOf(part: Part): Change | undefined {
    if (this.changes.size) for (const id of part.noteIds) { const change = this.changes.get(id); if (change) return change; }
    return undefined;
  }

  private moveOf(layer: string, noteId = ""): V3 {
    const to = this.stays.get(noteId) ?? this.moves.get(layer);
    return to && this.spread ? [to[0] * this.spread, to[1] * this.spread, to[2] * this.spread] : [0, 0, 0];
  }

  private moveOfEntry = ({ part, flat, ghost, layer }: Entry): V3 => this.moveOf(layer, ghost ? undefined : part?.noteIds[0] ?? flat?.noteId);
  private placeOf(entry: Entry): V3 {
    const move = this.moveOfEntry(entry);
    let [x, y, z] = entry.at;
    if (entry.part && !entry.ghost) {
      const change = this.changeOf(entry.part);
      x += change?.dx ?? 0; y += change?.dy ?? 0; z += this.lift(entry.part);
    } else if (entry.flat) {
      const change = this.changes.get(entry.flat.noteId);
      x += change?.dx ?? 0; y += change?.dy ?? 0; z += this.liftFlat(entry.flat) + (this.raised.get(entry.key) ?? 0);
    }
    return [x + move[0], y + move[1], z + move[2]];
  }

  // ─── What is painted over what ─────────────────────────────────────

  /** Where each note comes in the slate's order of painting. */
  private ranks = new Map<string, number>();
  private rankOf = ({ part, flat }: Entry) => this.ranks.get(part ? plainId(part.id) : flat?.noteId ?? "") ?? Infinity;
  /** How much higher than its number says a thing is drawn, by part, flat entry or sheet: what the canvas paints over another is over it here, too, and never lost inside it. */
  private raised = new Map<string, number>();
  /** The small step of a solid over what it is painted over; none while a hand gives it a thickness of its own. */
  private stepOf = (part: Part) => (this.changeOf(part)?.thickness === undefined ? this.raised.get(part.id) ?? 0 : 0);
  /** The slate has changed since, or a drawing's picture was not there yet. */
  private unpiled = false;
  /** The dashes of a border that is painted on the solid's top (strokeOf). */
  private dashed = ({ part, note }: Entry) => (part && note?.border && !this.talk && strokeOf(note)?.length ? strokeOf(note) : null);
  /** The sheet of a drawing whose lines, words and shades lie on its pieces and round them; and of a shape with lines inside its outline, or past its pieces: a can's rim, a page's fold. */
  private sheetOf = ({ part, note, key }: Entry) => (part && note && !this.talk && !part.body && (inked(note.options) || (part.noteIds.length === 1 && strokeOf(note)?.length === 0)) ? plainId(key) : "");

  /**
   * Has everything over what it is painted over, where that would lie in one plane with it: a solid whose thickness is
   * nobody's number is a small step taller (STEP). What is higher, or was raised, stays higher: no solid grows past it.
   * Words, pictures and what a drawing has beside its pieces lie on the highest thing under them that has no room below it.
   */
  *piling() {
    if (!this.unpiled) return;
    const mine = ++this.piles;
    const own: Entry[] = [...[...this.parts.values()].map((part): Entry => ({ key: `p:${part.id}`, part, note: this.noteOf(plainId(part.id)), at: part.origin, layer: "" })), ...this.flats.map((flat): Entry => ({ key: `f:${flat.noteId}`, flat, note: this.noteOf(flat.noteId), at: [0, 0, flat.z], layer: "" }))];
    const things = new Map<number, Entry[]>();
    for (const entry of own) { const rank = this.rankOf(entry); if (entry.note && rank < Infinity) { const same = things.get(rank); if (same) same.push(entry); else things.set(rank, [entry]); } }
    // Once all the drawings it needs can be looked at: until then things lie as they did.
    const inks = new Map<NoteLook, P[]>();
    let there = true;
    for (const { note, flat, part } of own) if (note && !inks.has(note) && (flat ? note.options.svgContent : part && inked(note.options))) { const ink = inkOf(note, this.pictures); if (ink) inks.set(note, ink); else there = false; yield; }
    if (!there || mine !== this.piles) return;
    this.unpiled = false;
    this.raised.clear();
    const boxOf = boxOnSlate;
    const says = (part: Part) => part.base + part.thickness + this.lift(part), topOf = (part: Part) => says(part) + (this.raised.get(part.id) ?? 0);
    const boxes = [...this.parts.values()].map(boxOf), wide = (i: 0 | 1) => boxes.reduce((most, box) => Math.max(most, box[i + 2]), -Infinity) - boxes.reduce((least, box) => Math.min(least, box[i]), Infinity);
    const over = Math.min(STEP.most, Math.max(STEP.least, Math.max(wide(0), wide(1)) * STEP.share));
    const covers = (part: Part, x: number, y: number) => {
      const [x0, y0, x1, y1] = boxOf(part);
      return x >= x0 && x <= x1 && y >= y0 && y <= y1 && coverOf(part.shape)(x - part.origin[0], y - part.origin[1]);
    };
    const stands = (part: Part, on: Part): boolean => { for (let at: Part | undefined = part, i = 0; at && i < 50; at = this.parts.get(at.restsOn ?? ""), i++) if (at.restsOn === on.id) return true; return false; };
    const under = new Near<Part>(Math.max(40, Math.sqrt(boxes.reduce((sum, [x0, y0, x1, y1]) => sum + (x1 - x0) * (y1 - y0), 0) / Math.max(1, boxes.length))));
    /** On top of what is there from `foot` up, one on the other: under a thing with room below it, it stays. */
    const climb = (all: Iterable<Part>, foot: number): number => [...all].sort((a, b) => a.base + this.lift(a) - b.base - this.lift(b)).reduce((high, part) => (part.base + this.lift(part) < high + 0.01 ? Math.max(high, topOf(part)) : high), foot);
    /** The highest of what is there already at some places; `least`: nothing lower matters. */
    const highest = (places: P[], least: number): number => {
      if (!places.length) return least;
      const xs = places.map((p) => p[0]), ys = places.map((p) => p[1]);
      return climb([...under.round([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)])].filter((part) => topOf(part) > least && places.some(([x, y]) => covers(part, x, y))), least);
    };
    /** Places all over a box in a note's own frame (from its top left, y down), where they are on the slate; `ink`: the shares of the box that hold something. */
    const spread = (note: NoteLook, box: { x: number; y: number; w: number; h: number }, ink?: P[]): P[] => {
      const nx = Math.min(24, Math.ceil(box.w / 10) + 1), ny = Math.min(16, Math.ceil(box.h / 10) + 1), r = (note.angle * Math.PI) / 180, mx = note.w / 2, my = note.h / 2;
      return (ink ?? Array.from({ length: nx * ny }, (_, i): P => [(i % nx) / (nx - 1), Math.floor(i / nx) / (ny - 1)])).map(([a, b]) => { const x = box.x + a * box.w - mx, y = box.y + b * box.h - my; return [note.x + mx + x * Math.cos(r) - y * Math.sin(r), -(note.y + my + x * Math.sin(r) + y * Math.cos(r))]; });
    };
    /** The blank over and under the letters of a line. */
    const room = ({ box, lines }: Words) => (0.18 * box.h) / Math.max(1, lines.length);
    for (const [, same] of [...things].sort((a, b) => a[0] - b[0])) {
      yield;
      if (mine !== this.piles) return;
      const parts = same.flatMap(({ part }) => part ?? []), [{ note, flat, key }] = same, whole = { x: 0, y: 0, w: note!.w, h: note!.h };
      const ink = inks.get(note!);
      if (flat) {
        const words = this.notes.get(flat.noteId)?.words, { options: o, border } = note!, rest = this.parts.get(flat.restsOn ?? ""), foot = flat.z + (rest ? this.lift(rest) + (this.raised.get(rest.id) ?? 0) : 0);
        const painted = o.svgContent ? spread(note!, whole, ink) : border || (Number(o.opacity ?? 1) > 0 && (o.image || note!.rich || !/^(none|transparent)?$/.test(note!.fill))) ? spread(note!, whole) : [];
        const high = highest([...painted, ...(words ? spread(note!, { ...words.box, y: words.box.y + room(words), h: words.box.h - 2 * room(words) }) : [])], foot);
        if (high > foot) this.raised.set(key, high - foot);
        continue;
      }
      const sheet = this.sheetOf(same[0]);
      // (a person's number, or the slate's, is the height it has)
      if (this.space.thickness === null && parts.every(({ auto }) => auto.thickness)) {
        let up = 0;
        for (const part of parts) for (const low of under.round(boxOf(part))) {
          // (what is higher by its own number stays higher)
          if (says(low) > says(part) + 0.01 || stands(low, part)) continue;
          // (of one color with it, it lies level: nobody sees where it ends)
          const by = topOf(low) - says(part), need = Math.min(STEP.all, by + (!note!.border && !sheet && low.color.every((c, i) => Math.abs(c - part.color[i]) < 0.004) ? 0 : over * (1 - Math.max(0, by) / STEP.all)));
          if (need <= up) continue;
          const [a, b, c, d] = boxOf(part), [e, f, g, h] = boxOf(low), x0 = Math.max(a, e), y0 = Math.max(b, f), w = Math.min(c, g) - x0, t = Math.min(d, h) - y0;
          if (w > 0.5 && t > 0.5 && Array.from({ length: 64 }, (_, i): P => [x0 + (w * ((i % 8) + 0.5)) / 8, y0 + (t * (Math.floor(i / 8) + 0.5)) / 8]).some(([x, y]) => covers(low, x, y) && covers(part, x, y))) up = need;
        }
        if (up) for (const part of parts) this.raised.set(part.id, up);
      }
      if (sheet) { const foot = parts[0].base + this.lift(parts[0]), high = highest(spread(note!, whole, ink).filter(([x, y]) => !parts.some((part) => covers(part, x, y))), foot); if (high > foot) this.raised.set(sheet, high - foot); }
      for (const part of parts) under.add(part, boxOf(part));
    }
    // A board is drawn over the notes, whatever their order: it lies on what is under most of it, and a small note in its place stands through it.
    for (const { flat, note, key } of own) {
      const box = flat && !note && this.boardBox(flat);
      if (!box) continue;
      const places = Array.from({ length: 81 }, (_, i): P => [box.x + (box.w * ((i % 9) + 0.5)) / 9, -(box.y + (box.h * (Math.floor(i / 9) + 0.5)) / 9)]);
      const high = climb([...under.round([box.x, -box.y - box.h, box.x + box.w, -box.y])].filter((part) => places.filter(([x, y]) => covers(part, x, y)).length > 40), flat.z);
      if (high > flat.z) this.raised.set(key, high - flat.z);
    }
  }

  private pileUp() { for (const _ of this.piling()) { /* all in one go */ } }
  private piles = 0;
  /** Someone sees it. The first picture is flat, where no height shows: they are worked out after it (View.open). */
  shown = false;

  private tallOf = ({ part, ghost }: Entry) => {
    if (!part || ghost) return 1;
    const own = part.thickness, is = (this.changeOf(part)?.thickness ?? own) + this.stepOf(part);
    return is === own ? 1 : is / Math.max(1e-6, own);
  };
  private wantedAlpha = (entry: Entry) => (entry.ghost ? WAITING : 1) * (this.hidden.has(entry.layer) ? 0 : this.faded.has(entry.layer) ? 0.16 : 1);
  private alphaOf(entry: Entry): number {
    let alpha = this.alphas.get(entry.key);
    if (alpha === undefined) this.alphas.set(entry.key, (alpha = this.wantedAlpha(entry)));
    return alpha;
  }

  /** Brings every see-through value nearer to where it is going. → whether any is still on its way */
  fade(elapsed: number): boolean {
    let moving = false;
    for (const entry of this.entries) {
      const want = this.wantedAlpha(entry), is = this.alphaOf(entry);
      if (is === want) continue;
      const next = Math.abs(want - is) <= elapsed / 220 ? want : is + Math.sign(want - is) * (elapsed / 220);
      this.alphas.set(entry.key, next);
      moving = true;
    }
    return moving;
  }

  /** The dark round a foot says that it stands there: less of it with the first two units it is above what is under it, and none in the air. */
  private afloat({ part, ghost }: Entry, z: number): number {
    if (!part || this.talk || z <= 0) return 0;
    const under = this.parts.get(part.restsOn ?? part.over ?? "");
    let gap = z;
    if (under) {
      const own = ghost ? undefined : this.changeOf(part), its = this.changeOf(under), top = under.base + (its?.thickness ?? under.thickness) + this.lift(under) + this.surfaceOffset(under)[2];
      const x = part.origin[0] - under.origin[0] + (own?.dx ?? 0) - (its?.dx ?? 0), y = part.origin[1] - under.origin[1] + (own?.dy ?? 0) - (its?.dy ?? 0), { min, max } = part.shape;
      // (a hand may have carried it off, or taken away what it stood on)
      const on = !(own?.dx || own?.dy || its?.dx || its?.dy) || this.planOf(part.shape).every(([a, b]) => coverOf(under.shape)(x + min[0] + (0.02 + 0.96 * a) * (max[0] - min[0]), y + min[1] + (0.02 + 0.96 * b) * (max[1] - min[1])));
      if (on && z > top - 0.01) gap = Math.max(0, z - top);
    }
    return Math.min(1, gap / 2);
  }

  /** Before how many others each entry is, of those whose tops lie in one plane with its own. */
  private front: ArrayLike<number> = [];
  /**
   * Of tops in one plane the graphics card cannot tell which is in front, and tears the place they share. No height is
   * changed for it: what the canvas paints later is painted later here, too (scene.ts, show), and what is in somebody's
   * hand last. What lies higher over one of them comes with it. Boxes are enough to go by: a number too many does no harm.
   * `over`, `under`: whether an entry itself lies over another in its plane, or under one.
   */
  private fronts(places: V3[]) {
    const { entries } = this, many = entries.length, front = new Uint8Array(many), over = new Uint8Array(many), under = new Uint8Array(many), out = { front, over, under };
    if (this.talk) return out;
    const box = new Float64Array(many * 4), top = new Float64Array(many), order = new Float64Array(many), all: number[] = [];
    entries.forEach((entry, i) => {
      const { part, flat, ghost } = entry, [x, y, z] = places[i];
      if (!part && !flat) return;
      const { min, max } = this.boxOf(entry), change = ghost ? undefined : part ? this.changeOf(part) : this.changes.get(flat!.noteId), rank = this.rankOf(entry);
      box.set([x + min[0], y + min[1], x + max[0], y + max[1]], 4 * i);
      top[i] = Math.round((z + (part ? part.thickness * this.tallOf(entry) : 0)) * 50);
      order[i] = (flat ? 4e9 : 0) + (change?.dx !== undefined || change?.dy !== undefined ? 2e9 : 0) + Math.min(rank, 1e9);
      all.push(i);
    });
    // Pairs that share a place, from left to right; each is kept with the one in front.
    const before = (a: number, b: number) => top[a] - top[b] || order[a] - order[b] || a - b, pairs = new Map<number, number[]>();
    all.sort((a, b) => box[4 * a] - box[4 * b]);
    for (let i = 0; i < all.length; i++) {
      const a = all[i], right = box[4 * a + 2], low = box[4 * a + 1], high = box[4 * a + 3];
      for (let j = i + 1; j < all.length && box[4 * all[j]] < right; j++) {
        const b = all[j];
        if (box[4 * b + 1] >= high || box[4 * b + 3] <= low) continue;
        const [behind, ahead] = before(a, b) < 0 ? [a, b] : [b, a], list = pairs.get(ahead);
        if (list) list.push(behind); else pairs.set(ahead, [behind]);
      }
    }
    for (const i of [...pairs.keys()].sort(before)) for (const low of pairs.get(i)!) {
      const level = top[low] === top[i] && !entries[i].flat && !entries[low].flat;
      if (level) over[i] = under[low] = 1;
      front[i] = Math.max(front[i], Math.min(250, front[low] + (level ? 1 : 0)));
    }
    return out;
  }

  private items(): Item[] {
    const ghost = cssColor(this.dark ? GHOST_COLOR.dark : GHOST_COLOR.light);
    const places = this.entries.map((entry) => this.placeOf(entry)), { front, over, under } = this.fronts(places);
    this.front = front;
    return this.entries.map((entry, i) => {
      const { part, note } = entry, chosen = Boolean(part && !entry.ghost && part.noteIds.some((id) => this.selected.has(id)));
      const change = part && !entry.ghost ? this.changeOf(part) : undefined, sheet = this.sheetOf(entry), dashed = this.dashed(entry), painted = part && (sheet || dashed || note?.rich), slot = painted ? this.fills.slots.get(sheet || entry.key) : undefined;
      const at = places[i];
      return {
        shape: part?.shape ?? null, at, afloat: this.afloat(entry, at[2]), front: front[i], over: over[i] > 0, under: under[i] > 0, tall: this.tallOf(entry), made: entry.ghost ? undefined : part?.surface, color: part?.color ?? [0, 0, 0], alpha: this.alphaOf(entry) * (part?.color[3] ?? 1),
        mark: change?.color ?? (chosen ? this.accent : entry.ghost ? ghost : entry.key === this.hover ? this.accent : null), marked: change?.color || chosen ? 1 : 0.5,
        border: part && note?.border && !dashed && part.noteIds.length === 1 && !/#\d+$/.test(part.id) ? { ...note.border, color: cssColor(note.border.color) } : null,
        fill: painted && note ? { uv: slot ? this.fills.uv(slot) : [0, 0, 0, 0], x: note.x + note.w / 2 - entry.at[0], y: -(note.y + note.h / 2) - entry.at[1], w: note.w, h: note.h, angle: note.angle, bare: Boolean(sheet) } : null,
      };
    });
  }

  /** A few numbers changed: nothing is meshed again. */
  place() { this.scene.moveItems(this.placed()); }
  /** The items, with the words on lines where their lines are now. */
  private placed(): Item[] {
    const items = this.items();
    this.placeLines(items);
    return items;
  }

  // ─── Lines ─────────────────────────────────────────────────────────

  private setLines() {
    const chosen = this.cuts.filter((c) => this.selected.has(c.noteId));
    this.drawnLines = [
      ...this.lines.map((line) => ({ line, ghost: false, length: 1, dash: this.talk ? 0 : this.ends.get(line.id)?.dash })),
      ...[...this.ghosts.values()].flatMap((g) => g.lines.map((line) => ({ line, ghost: true, length: 1 }))),
      // A chosen hole is drawn round, on the top of what it cuts.
      ...chosen.flatMap((cut) => cut.regions.flatMap((r) => [r.outer, ...r.holes]).map((path) => ({ line: { id: `cut:${cut.noteId}`, path, width: 3, z: this.cutLevel(cut), color: Array.from(this.accent), heads: [] }, ghost: false, cut, length: 1 }))),
    ];
    const ribbons = makeRibbons(this.drawnLines.map((d) => d.line));
    this.drawnLines.forEach((d, i) => { d.length = ribbons.lengths[i]; });
    this.scene.setRibbons(ribbons);
  }

  private cutLevel(cut: Cut): number {
    const under = cut.solidIds.map((id) => this.parts.get(id)).filter((p): p is Part => Boolean(p));
    return under.length ? Math.max(...under.map((p) => p.base + p.thickness + (this.raised.get(p.id) ?? 0))) + 0.2 : 0.2;
  }

  /** How far a note is from where its line was drawn to it. */
  private endMove(noteId: string | undefined, layer: string): V3 {
    const part = noteId !== undefined ? this.partOfNote.get(noteId) : undefined, change = noteId !== undefined ? this.changes.get(noteId) : undefined;
    const flat = part || noteId === undefined ? undefined : this.flatOf.get(noteId), move = this.moveOf(this.layerOfNote.get(noteId ?? "") ?? layer, noteId);
    return [move[0] + (change?.dx ?? 0), move[1] + (change?.dy ?? 0), move[2] + (part ? this.lift(part) : flat ? this.liftFlat(flat) : 0)];
  }
  private heightOf(noteId: string | undefined): number {
    const part = noteId !== undefined ? this.partOfNote.get(noteId) : undefined;
    return part ? this.changeOf(part)?.thickness ?? part.thickness : 0;
  }
  private alphaOfNote(noteId: string | undefined): number {
    const part = noteId !== undefined ? this.partOfNote.get(noteId) : undefined, i = part ? this.index.get(`p:${part.id}`) : undefined;
    return i === undefined ? 1 : this.alphaOf(this.entries[i]);
  }

  private placeLines(items: Item[]) {
    const placed: LineItem[] = this.drawnLines.map(({ line, ghost, cut, length, dash }) => {
      const end = cut ? { from: cut.noteId, to: cut.noteId } : this.ends.get(line.id), [z0, z1] = line.zEnds ?? [line.z, line.z];
      const under = cut?.solidIds[0], part = under ? this.parts.get(under) : undefined, layer = this.layerOfPart.get(under ?? "") ?? GROUND;
      const lift = part ? this.lift(part) + ((this.changeOf(part)?.thickness ?? part.thickness) - part.thickness) + this.stepOf(part) : 0;
      const a = this.endMove(end?.from, layer), b = this.endMove(end?.to, layer), over = z0 + a[2] - z1 - b[2];
      // Between layers a line comes down onto the top of the lower note, not behind it.
      if (!cut && this.spread && this.stays.get(end?.from ?? "") !== this.stays.get(end?.to ?? "")) (over > 0 ? b : a)[2] += this.spread * this.heightOf(over > 0 ? end?.to : end?.from);
      // Joined with a waiting note, a line is as see-through as the note.
      return { from: [a[0], a[1], z0 + a[2] + lift], to: [b[0], b[1], z1 + b[2] + lift], color: line.color, half: Math.max(0.25, line.width / 2), dash, length, alpha: (ghost ? WAITING + 0.2 : 1) * (line.color[3] ?? 1) * Math.min(this.alphaOfNote(end?.from), this.alphaOfNote(end?.to)) };
    });
    this.lines.forEach((line, i) => {
      const at = this.index.get(`l:${line.id}`), end = this.ends.get(line.id);
      if (at === undefined || !end) return;
      const share = Math.min(0.95, Math.max(0.05, end.share)), p = alongPath(this.path(line), share), { from, to, alpha } = placed[i];
      items[at].at = [p[0] + from[0] + (to[0] - from[0]) * share, p[1] + from[1] + (to[1] - from[1]) * share, from[2] + (to[2] - from[2]) * share];
      items[at].alpha = alpha;
    });
    this.scene.moveLines(placed);
  }

  path(line: SolidLine): P[] {
    let points = this.polygons.get(line);
    if (!points) this.polygons.set(line, (points = flatPath(line)));
    return points;
  }

  // ─── Words, pictures ───────────────────────────────────────────────

  /**
   * Draws words and pictures at the size they have on screen. `scale`: pixels to a unit; `seen`: whether a place is in
   * sight. → whether anything was drawn
   */
  paint(scale: number, seen: (p: V3, reach: number) => boolean): boolean {
    if (this.unpiled && this.shown) { this.pileUp(); this.place(); }
    const todo = this.toDraw((entry, _, reach) => (entry.key.startsWith("l:") || seen(this.placeOf(entry), reach) ? scale : this.plain ? 0 : Math.min(scale, 1) * 0.4));
    const a = this.words.update(todo.words), b = this.fills.update(todo.fills);
    if (a) this.scene.sheet("uWordSheet", this.words.canvas);
    if (b) this.scene.sheet("uFills", this.fills.canvas);
    if (!this.stick(todo.stickers) && !a && !b) return false;
    this.place();
    return true;
  }
  /** Lays them on the parts. → whether that changed anything */
  private stick(stickers: ToDraw["stickers"]): boolean {
    this.laid = stickers.filter(({ from }) => from === "words").map(({ sticker }) => sticker);
    const drawn = this.stickersOf({ stickers }, this.words, this.fills), now = JSON.stringify(drawn);
    if (now === this.stuck) return false;
    this.stuck = now;
    this.scene.setStickers(drawn);
    return true;
  }
  private stuck = "";

  /** What was drawn, each with its place on its sheet. */
  stickersOf({ stickers }: Pick<ToDraw, "stickers">, words: Atlas, fills: Atlas): Sticker[] {
    return stickers.flatMap(({ sticker, key, from }) => { const sheet = from === "words" ? words : fills, slot = sheet.slots.get(key); return slot ? [{ ...sticker, uv: sheet.uv(slot) }] : []; });
  }

  /** Every note's words and pictures. `size`: the pixels to a unit it would like, for a thing (and its number) and how far it reaches. */
  toDraw(size: (entry: Entry, item: number, reach: number) => number): ToDraw {
    const words: Picture[] = [], fills: Picture[] = [], stickers: ToDraw["stickers"] = [], under = this.dark ? 1 : 0, sheets = new Map<string, { sticker: Omit<Sticker, "uv">; alpha: number }>();
    this.entries.forEach((entry, item) => {
      const { part, flat, note } = entry, top = part ? part.shape.max[2] : 0, near = (reach: number) => size(entry, item, reach);
      if (entry.key.startsWith("l:")) { this.label(entry, item, near(100), words, stickers); return; }
      if (flat && !note) {
        const box = this.boardBox(flat);
        if (!box) return;
        const { key } = entry, { title } = this.boardOf(flat);
        fills.push({ key, mark: `${title}${under}${box.w}x${box.h}`, w: box.w, h: box.h, scale: near(box.w + box.h), paint: (pen) => paintBoard(pen, box.w, box.h, title, this.dark) });
        stickers.push({ key, from: "fills", sticker: { item, x: 0, y: 0, z: 0, w: box.w, h: box.h, angle: 0, kind: "fill" } });
        return;
      }
      const sheet = this.sheetOf(entry);
      if (sheet && note) {
        // Under the pieces and past them, on what the drawing stands on; hung on the piece that is the least see-through.
        const lies = { item, x: note.x + note.w / 2 - entry.at[0], y: -(note.y + note.h / 2) - entry.at[1], z: (this.raised.get(sheet) ?? 0) / this.tallOf(entry) }, alpha = part!.color[3] ?? 1, one = sheets.get(sheet);
        if (one) { if (alpha > one.alpha) { one.alpha = alpha; Object.assign(one.sticker, lies); } }
        else {
          const loaded = pictureUrls(note).map((url) => { this.pictures.get(url); return this.pictures.ready(url); }).join(), sticker = { ...lies, w: note.w, h: note.h, angle: note.angle, kind: "fill" as const };
          fills.push({ key: sheet, mark: `${loaded}${JSON.stringify(note.options.artwork ?? 0)}${note.w}x${note.h}${note.options.svgContent ?? this.sourceOf(entry)}`, w: note.w, h: note.h, scale: near(note.w + note.h), paint: (pen) => paintFlat(pen, note, this.pictures) });
          stickers.push({ key: sheet, from: "fills", sticker });
          sheets.set(sheet, { sticker, alpha });
        }
      }
      const dashed = this.dashed(entry);
      if (note && !sheet && (note.rich || flat || dashed)) {
        const pad = flat && note.border ? note.border.outside + 1 : 0, w = note.w + 2 * pad, h = note.h + 2 * pad, loaded = pictureUrls(note).map((url) => { this.pictures.get(url); return this.pictures.ready(url); }).join();
        const plain = part ? `rgb(${part.color.slice(0, 3).map((c) => Math.round(c * 255)).join()})` : "";
        fills.push({
          key: entry.key, mark: `${this.fonts}${loaded}${this.sourceOf(entry)}`, w, h, scale: near(note.w + note.h),
          paint: (pen) => { pen.translate(pad, pad); if (part) paintTop(pen, note, this.pictures, plain, dashed, part.body?.kind); else paintFlat(pen, note, this.pictures); },
        });
        if (flat) stickers.push({ key: entry.key, from: "fills", sticker: { item, x: 0, y: 0, z: 0, w, h, angle: note.angle, kind: "fill" } });
      }
      if (this.plain && this.talk) return;
      const ids = part ? (/#\d+$/.test(part.id) ? [] : part.noteIds) : [flat!.noteId];
      for (const id of ids) {
        const key = entry.ghost ? `ghost\n${entry.ghost}\n${id}` : id, one = this.notes.get(key), said = one?.words && this.moved(part, one.look) && !this.upright.has(id) ? this.onLid(id, one.look, one.words, entry.ghost) : one?.words;
        if (one?.words && !said && id === part?.id) this.homeless.add(id);
        if (!one || !said) continue;
        // A suggestion that leaves a note's face as it is: the note has its words already, clear of the holes.
        if (entry.ghost && sameWords(this.notes.get(id), one)) continue;
        const { look } = one, pad = 3, w = said.box.w + 2 * pad, h = said.box.h + 2 * pad, name = `${entry.key}\n${id}`, scale = near(w + h);
        if (this.plain && (said.box.h / said.lines.length) * scale < READABLE) continue;
        if (!this.quiet?.includes(id)) words.push({ key: name, mark: `${this.fonts}${JSON.stringify(said)}`, w, h, scale, paint: (pen) => { pen.translate(pad - said.box.x, pad - said.box.y); drawWords(pen, said); } });
        // The middle of the words, turned with the note about the note's own middle.
        const dx = said.box.x + said.box.w / 2 - look.w / 2, dy = said.box.y + said.box.h / 2 - look.h / 2, r = (look.angle * Math.PI) / 180;
        const lies = part && !entry.ghost ? this.clear(part, look, { x: dx, y: dy, w: w / 2, h: h / 2 }) : { x: dx, y: dy, k: 1 };
        if (id === part?.id) this.homeless[lies ? "delete" : "add"](id);
        if (!lies) continue;
        const x = look.x + look.w / 2 + lies.x * Math.cos(r) - lies.y * Math.sin(r), y = -(look.y + look.h / 2 + lies.x * Math.sin(r) + lies.y * Math.cos(r));
        stickers.push({ key: name, from: "words", sticker: { item, x: x - entry.at[0], y: y - entry.at[1], z: top, w: w * lies.k, h: h * lies.k, angle: look.angle, kind: "words" } });
      }
    });
    // Nothing of these hides another by its height: the last painted is the one on top, as on the canvas.
    if (!this.talk) { const rank = (item: number) => this.rankOf(this.entries[item]); stickers.sort((a, b) => { const [p, q] = [rank(a.sticker.item), rank(b.sticker.item)]; return p < q ? -1 : p > q ? 1 : 0; }); }
    return { words, fills, stickers };
  }
  private lids = new WeakMap<Words, { key: string; own: Words | null }>();
  /** What lies on the top of a part, as boxes about its note's middle, turned as the note is, y down. */
  private lying(id: string, look: NoteLook, ghost = ""): Box4[] {
    const own = inNote(look);
    return [
      ...[...(this.restingOn.get(id) ?? []), ...(this.partlyOn.get(id) ?? []), ...(this.ghosts.get(ghost)?.parts.filter((part) => part.restsOn === id) ?? [])].map(boxOnSlate),
      ...this.flats.flatMap((flat): Box4[] => { const note = flat.restsOn === id && this.noteOf(flat.noteId); return note ? [[note.x, -note.y - note.h, note.x + note.w, -note.y]] : []; }),
    ].map((box) => { const at = own(cornersOf(box)), [xs, ys] = [0, 1].map((i) => at.map((p) => p[i])); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; });
  }
  /** Whether a part's words may lie elsewhere on its top than in 2D: on a cylinder, and on a box that is drawn with its words in one face. */
  moved = (part: Part | undefined, look: NoteLook) => part?.body?.kind === "cylinder" || (part?.body?.kind === "box" && isCustom(look.options));
  /**
   * A note's words on the top of its cylinder, clear of what lies there (its icon, another note): as in 2D where they have
   * room there, else wrapped to the room that is left on that side, or on another, and as much smaller as they must be; null
   * when they would be too small to read. Then the note's name stands over it.
   */
  onLid(id: string, look: NoteLook, words: Words, ghost?: string): Words | null {
    const taken = this.lying(id, look, ghost), key = JSON.stringify(taken), known = this.lids.get(words);
    if (known?.key === key) return known.own;
    // A drawn box has its words in the face that is drawn; one that stands has all of its top for them.
    if (this.parts.get(id)?.body?.kind === "box") { const own = taken.length ? words : layWords(look, this.pen, { x: 0, y: 0, w: look.w, h: look.h }); this.lids.set(words, { key, own }); return own; }
    const { w, h } = look, r = 0.96 * (Math.min(w, h) / 2), line = ({ box, lines }: Words) => box.h / lines.length, size = Number(look.options.fontSize) || 14, count = (texts: string[]) => texts.join(" ").trim().split(/\s+/).length, { textLines } = look.options;
    const fits = ({ box, lines }: Words) => {
      // (over and under its letters a line is blank)
      const x = box.x - w / 2, y = box.y - h / 2, blank = (0.18 * box.h) / lines.length;
      return Math.hypot(Math.max(-x, x + box.w), Math.max(-y, y + box.h)) <= r && !taken.some(([a, b, c, d]) => x < c && x + box.w > a && y + blank < d && y + box.h - blank > b);
    };
    let own: Words | null = fits(words) ? words : null;
    for (const rooms of own ? [] : lidRooms(r, taken, words.box.x + words.box.w / 2 - w / 2, words.box.y + words.box.h / 2 - h / 2)) {
      for (const by of [1, 0.8, 0.65, 0.5, 0.4, 0.3, 0.2]) for (const [a, b, c, d] of rooms) {
        // (layWords leaves some of its place free on every side; the rim and what lies there are asked about here)
        const pad = taken.length ? 6 : 0, laid = layWords({ ...look, options: { ...look.options, fontSize: size * by, ...(Array.isArray(textLines) && { textLines: textLines.map((each) => (each?.fontSize ? { ...each, fontSize: each.fontSize * by } : each)) }), textXAlign: 0, textYAlign: 0, textOffset: 0 } }, this.pen, { x: w / 2 + a - pad, y: h / 2 + b - pad, w: c - a + 2 * pad, h: d - b + 2 * pad });
        // (a word that is broken is not a name to read)
        if (laid && fits(laid) && count(laid.lines.map(({ text }) => text)) <= count([look.text]) && line(laid) >= Math.min(9, 0.6 * line(words)) && (!own || line(laid) > 1.02 * line(own))) own = laid;
      }
      if (own) break;
    }
    this.lids.set(words, { key, own });
    return own;
  }

  private laid: Array<Omit<Sticker, "uv">> = [];
  /** The corners of all words that lie on notes, where they are now. */
  wordCorners = (rise: number): V3[][] => this.laid.flatMap(({ item, x, y, z, w, h, angle }) => {
    const entry = this.entries[item];
    if (!entry || this.alphaOf(entry) < 0.5) return [];
    const [ox, oy, oz] = this.placeOf(entry), r = (angle * Math.PI) / 180, cos = Math.cos(r), sin = Math.sin(r);
    return [[-1, -1, 1, -1, 1, 1, -1, 1]].map((c) => [0, 2, 4, 6].map((i): V3 => { const dx = (c[i] * w) / 2, dy = (c[i + 1] * h) / 2; return [ox + x + dx * cos - dy * sin, oy + y - dx * sin - dy * cos, (oz + z * this.tallOf(entry)) * rise]; }));
  });
  /** Parts whose words have nowhere to lie: holes take the place. Their names stand up at every angle. */
  private homeless = new Set<string>();
  /** In a talk: cylinders with their words on their front, where the note has them. */
  upright = new Set<string>();

  private cleared = new WeakMap<NoteLook, ReturnType<typeof wordsPlace>>();
  /** Where a note's words lie clear of the holes in it (places.ts), worked out once for a note in a build. */
  private clear(part: Part, look: NoteLook, words: { x: number; y: number; w: number; h: number }) {
    let lies = this.cleared.get(look);
    if (lies === undefined) this.cleared.set(look, (lies = this.findClear(part, look, words)));
    return lies;
  }
  private findClear(part: Part, look: NoteLook, words: { x: number; y: number; w: number; h: number }) {
    const holes = this.cuts.filter((c) => c.solidIds.includes(part.id)).flatMap((c) => c.regions.map((r) => this.polygon(r.outer)));
    if (!holes.length) return { x: words.x, y: words.y, k: 1 };
    const r = (look.angle * Math.PI) / 180, cos = Math.cos(r), sin = Math.sin(r), mx = look.x + look.w / 2, my = -(look.y + look.h / 2);
    const own = inNote(look), standing = (this.restingOn.get(part.id) ?? []).map((on) => own(cornersOf(boxOnSlate(on))));
    const target = [{ id: "", shape: part.shape, at: [mx - part.origin[0], my - part.origin[1], 0].map((v) => -v) as V3, tall: 1 }];
    return wordsPlace(words, look, holes.map(own), standing, (x, y) => (pick(target, { from: [x * cos - y * sin, -x * sin - y * cos, 1e6], way: [0, 0, -1] })?.point[2] ?? -1) > part.shape.max[2] - 1e-3);
  }
  private sourceOf = (entry: Entry) => this.notes.get(entry.ghost ? `ghost\n${entry.ghost}\n${entry.part!.id}` : entry.note!.id)?.source ?? "";

  /** The words on a line: a small plate in the background's color that faces the reader. */
  private label(entry: Entry, item: number, scale: number, words: Picture[], stickers: ToDraw["stickers"]) {
    const end = this.ends.get(entry.key.slice(2));
    if (!end?.label || !this.pen || this.plain) return;
    const font = `${end.size}px Manrope, Arial, sans-serif`, text = end.label.replace(/\s+/g, " ").slice(0, 120);
    this.pen.font = font;
    const w = this.pen.measureText(text).width + end.size * 0.9, h = end.size * 1.5, paper = this.dark ? "rgba(27,33,48,.94)" : "rgba(255,255,255,.94)", ink = this.dark ? "#e6ebf6" : "#29324a";
    words.push({ key: entry.key, mark: `${this.fonts}${text}${end.size}${this.dark}`, w, h, scale, paint: (pen) => {
      pen.fillStyle = paper; pen.beginPath(); pen.roundRect?.(0, 0, w, h, h / 3.4); pen.fill();
      pen.font = font; pen.fillStyle = ink; pen.textAlign = "center"; pen.textBaseline = "middle"; pen.fillText(text, w / 2, h * 0.53);
    } });
    stickers.push({ key: entry.key, from: "words", sticker: { item, x: 0, y: 0, z: 0, w, h, angle: 0, kind: "stands" } });
  }

  // ─── Finding things ────────────────────────────────────────────────

  /** What stands in the way now: → the nearest solid along the line of sight through a place on the screen, for many of them in one picture. `on`: where a point is on it. */
  sights(rise: number, on: (p: V3) => { x: number; y: number }, { width, height }: { width: number; height: number }) {
    let near: Near<Target> | undefined;
    const all = () => {
      near = new Near<Target>(48);
      for (const target of this.targets()) {
        const { at: [x, y, z], shape: { min, max }, tall } = target, xs: number[] = [], ys: number[] = [];
        for (const a of [min[0], max[0]]) for (const b of [min[1], max[1]]) for (const c of [min[2], max[2]]) { const p = on([x + a, y + b, (z + c * tall) * rise]); xs.push(p.x); ys.push(p.y); }
        const box: Box4 = [Math.max(-PAST, Math.min(...xs) - 1), Math.max(-PAST, Math.min(...ys) - 1), Math.min(width + PAST, Math.max(...xs) + 1), Math.min(height + PAST, Math.max(...ys) + 1)];
        if (box[0] <= box[2] && box[1] <= box[3]) near.add(target, box);
      }
      return near;
    };
    return (x: number, y: number, sight: { from: V3; way: V3 }) => pick((near ?? all()).at(x, y), sight, rise);
  }
  private *targets(): Generator<Target> {
    for (const [i, entry] of this.entries.entries()) if (entry.part && !entry.ghost) yield { id: entry.key, shape: entry.part.shape, at: this.placeOf(entry), tall: this.tallOf(entry), front: this.front[i], hidden: this.alphaOf(entry) < 0.1 };
  }

  /** The nearest solid along a line of sight. */
  hit = (sight: { from: V3; way: V3 }, rise = 1): Hit | null => pick(this.targets(), sight, rise);

  /** What a person points at: a hole, a part, a flat note or a board. */
  find(sight: { from: V3; way: V3 }, rise = 1): Found | null {
    const hit = this.hit(sight, rise);
    const level = (z: number): { x: number; y: number; t: number } | null => {
      const t = (z * rise - sight.from[2]) / sight.way[2];
      return Math.abs(sight.way[2]) > 1e-3 && t > 0 && t < (hit?.distance ?? Infinity) + 0.5 ? { x: sight.from[0] + sight.way[0] * t, y: sight.from[1] + sight.way[1] * t, t } : null;
    };
    for (const cut of this.cuts) {
      const under = cut.solidIds[0], part = this.parts.get(under);
      if (!part || this.hidden.has(this.layerOfPart.get(under) ?? GROUND)) continue;
      const move = this.surfaceOffset(part), at = level(part.base + part.thickness + move[2]);
      if (at && cut.regions.some((r) => insidePolygon(this.polygon(r.outer), at.x - move[0], at.y - move[1]))) return { ids: [cut.noteId], cut, point: [at.x, at.y, (part.base + part.thickness + move[2]) * rise], key: `c:${cut.noteId}` };
    }
    let flat: Found | null = null;
    for (const entry of this.entries) {
      const size = entry.flat && (entry.note ?? this.boardBox(entry.flat));
      if (!entry.flat || !size || this.hidden.has(entry.layer)) continue;
      const place = this.placeOf(entry), at = level(place[2]);
      if (!at) continue;
      const r = ((entry.note?.angle ?? 0) * Math.PI) / 180, x = at.x - place[0], y = -(at.y - place[1]), u = x * Math.cos(r) + y * Math.sin(r), v = -x * Math.sin(r) + y * Math.cos(r);
      if (Math.abs(u) <= size.w / 2 && Math.abs(v) <= size.h / 2) flat = { ids: [entry.flat.noteId], flat: entry.flat, point: [at.x, at.y, place[2] * rise], key: entry.key };
    }
    if (flat) return flat;
    const entry = hit && this.entries[this.index.get(hit.id) ?? -1];
    return entry?.part ? { ids: entry.part.noteIds, part: entry.part, point: hit!.point, key: entry.key } : null;
  }
  private polygon(loop: SolidLine["path"]): P[] {
    let points = this.polygons.get(loop);
    if (!points) this.polygons.set(loop, (points = flattenLoop(loop, 0.5)));
    return points;
  }

  /** The highest surface at a place on the slate (as it is drawn in 2D), and where that surface is now. */
  surfaceAt(x: number, y: number, rise = 1): V3 {
    let best: V3 = [x, y, 0], high = -Infinity;
    for (const entry of this.entries) {
      if (!entry.part || entry.ghost || this.alphaOf(entry) < 0.1) continue;
      const place = this.placeOf(entry), move = this.moveOfEntry(entry);
      const found = pick([{ id: "", shape: entry.part.shape, at: place, tall: this.tallOf(entry) }], { from: [x + move[0], y + move[1], 1e6], way: [0, 0, -1] });
      if (found && entry.at[2] + found.point[2] - place[2] > high) { high = entry.at[2] + found.point[2] - place[2]; best = [x + move[0], y + move[1], found.point[2] * rise]; }
    }
    return best;
  }

  /** Back from where a thing is drawn (layers apart) to its place on the slate. */
  onSlate(found: Found): { x: number; y: number } {
    const under = found.part ?? this.parts.get(found.cut?.solidIds[0] ?? ""), move = under ? this.surfaceOffset(under) : this.moveOf(this.layerOfNote.get(found.ids[0]) ?? GROUND, found.ids[0]);
    return { x: found.point[0] - move[0], y: -(found.point[1] - move[1]) };
  }

  holdsOthers = (part: Part) => this.restingOn.has(part.id);

  /** The corners of one thing, from its place. */
  boxOf({ part, flat, note }: Entry): { min: ArrayLike<number>; max: ArrayLike<number> } {
    if (part) return part.shape;
    const { w, h } = (note ?? (flat && this.boardBox(flat))) || { w: 0, h: 0 };
    return { min: [-w / 2, -h / 2, 0], max: [w / 2, h / 2, 0] };
  }

  /** The corners of everything (or of some notes), as it is drawn now or would be at another spread. */
  corners(ids?: Set<string>, spread = this.spread, rise = 1): V3[] {
    const was = this.spread, out: V3[] = [];
    this.spread = spread;
    for (const entry of this.entries) {
      if (entry.key.startsWith("l:") || this.hidden.has(entry.layer)) continue;
      const mine = entry.part ? entry.part.noteIds : [entry.flat!.noteId];
      if (ids && !mine.some((id) => ids.has(id))) continue;
      const [x, y, z] = this.placeOf(entry), { min, max } = this.boxOf(entry), tall = this.tallOf(entry);
      for (const a of [min[0], max[0]]) for (const b of [min[1], max[1]]) for (const c of [min[2], max[2]]) out.push([x + a, y + b, (z + c * tall) * rise]);
    }
    this.spread = was;
    return out;
  }

  /** The middle of the note for which `far` is least. */
  nearest(far: (p: V3) => number): V3 | null {
    let best: V3 | null = null, least = Infinity;
    for (const entry of this.entries) {
      if (!entry.part && !entry.flat || this.hidden.has(entry.layer)) continue;
      const at = this.placeOf(entry), { min, max } = this.boxOf(entry), tall = this.tallOf(entry), p: V3 = [at[0] + (min[0] + max[0]) / 2, at[1] + (min[1] + max[1]) / 2, at[2] + ((min[2] + max[2]) / 2) * tall], is = far(p);
      if (is < least) { least = is; best = p; }
    }
    return best;
  }

  /** The box of all that is drawn, layers hidden or fading too; `moving`: only of what a change has moved, or null when nothing has. */
  room(spread = this.spread, moving = false): { min: V3; max: V3 } | null {
    if (moving && !this.changes.size) return null;
    const was = this.spread, min: V3 = [Infinity, Infinity, Infinity], max: V3 = [-Infinity, -Infinity, -Infinity];
    this.spread = spread;
    for (const entry of this.entries) {
      const { part, flat } = entry;
      if (!part && !flat) continue;
      if (moving && (entry.ghost || !(part ? this.changeOf(part) || this.lift(part) : this.changes.has(flat!.noteId) || this.liftFlat(flat!)))) continue;
      const at = this.placeOf(entry), box = this.boxOf(entry), tall = this.tallOf(entry);
      for (let i = 0; i < 3; i++) { const k = i === 2 ? tall : 1; min[i] = Math.min(min[i], at[i] + box.min[i] * k); max[i] = Math.max(max[i], at[i] + box.max[i] * k); }
    }
    this.spread = was;
    return min[0] <= max[0] ? { min, max } : null;
  }

  private readonly plans = new WeakMap<Shape, P[]>();
  /** Where the part has something, low and high, as it stands now: an L has nothing at one corner of its box (corners). */
  rim(part: Part): V3[] {
    const { shape } = part, box = this.corners(new Set(part.noteIds));
    const [low, high] = [Math.min, Math.max].map((most) => [0, 1, 2].map((i) => most(...box.map((p) => p[i]))));
    return this.planOf(shape).flatMap(([x, y]) => [low[2], high[2]].map((z): V3 => [low[0] + x * (high[0] - low[0]), low[1] + y * (high[1] - low[1]), z]));
  }
  private planOf(shape: Shape): P[] {
    const { min, max, positions: at } = shape;
    let plan = this.plans.get(shape);
    if (!plan) {
      // Each corner once, as shares of the box: the part may be on its way to another place or size.
      const seen = new Map<string, P>(), share = (i: number, axis: 0 | 1) => (at[i + axis] - min[axis]) / (max[axis] - min[axis] || 1);
      for (let i = 0; i < at.length; i += 3) seen.set(`${at[i]} ${at[i + 1]}`, [share(i, 0), share(i, 1)]);
      this.plans.set(shape, (plan = [...seen.values()]));
    }
    return plan;
  }

  /**
   * Every name that may stand up, and the places for it (places.ts). own: the entries it is the name of. stays: it stands
   * at every angle, because there is no top for its words to lie on: a hole's, and a part's that holes leave no room on.
   */
  *names(rise: number, eye: P): Generator<{ id: string; name: string; color: string; /** The first of its places. */ first: V3; places: () => Place[]; own: string[]; chosen: boolean; stays: boolean }> {
    for (const entry of this.entries) {
      const { part } = entry;
      if (!part || entry.ghost || this.alphaOf(entry) < 0.5 || /^Part /.test(part.name)) continue;
      const [x, y, z] = this.placeOf(entry), { min, max } = part.shape, c = part.color, low: V3 = [x + min[0], y + min[1], z * rise], high: V3 = [x + max[0], y + max[1], (z + max[2] * this.tallOf(entry)) * rise], holds = this.holdsOthers(part);
      yield {
        id: part.id, name: part.name, color: `rgb(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)})`, own: [entry.key], chosen: part.noteIds.some((id) => this.selected.has(id)), stays: this.homeless.has(part.id),
        first: [(low[0] + high[0]) / 2, holds ? high[1] : (low[1] + high[1]) / 2, high[2]], places: () => namePlaces(low, high, holds, eye),
      };
    }
    for (const cut of this.cuts) {
      const under = this.parts.get(cut.solidIds[0]), entry = under && this.entries[this.index.get(`p:${under.id}`) ?? -1];
      if (!cut.name || !entry || this.alphaOf(entry) < 0.5) continue;
      const [a, b, c] = this.moveOfEntry(entry), z = (this.cutLevel(cut) + c) * rise, rim = cut.regions.flatMap((r) => this.polygon(r.outer)), change = this.changes.get(cut.noteId);
      const x = rim.map((p) => p[0] + a + (change?.dx ?? 0)), y = rim.map((p) => p[1] + b + (change?.dy ?? 0)), low: V3 = [Math.min(...x), Math.min(...y), z], high: V3 = [Math.max(...x), Math.max(...y), z];
      // On the rim: the back of it, then its sides, then the front.
      const [mx, my] = [(low[0] + high[0]) / 2, (low[1] + high[1]) / 2], places: Place[] = [{ at: [mx, high[1], z] }, { at: [high[0], my, z] }, { at: [low[0], my, z] }, { at: [mx, low[1], z] }];
      yield { id: `c:${cut.noteId}`, name: cut.name, color: "var(--sbv-soft)", first: places[0].at, places: () => places, own: cut.solidIds.map((id) => `p:${id}`), chosen: this.selected.has(cut.noteId), stays: true };
    }
  }
}

/** The parts of the engine's last build, kept whole: it only ever sends what differs from the build before. */
export class Mirror {
  private readonly parts = new Map<string, Part>();
  private shapes = new Map<string, Shape>();
  /** For a presentation, whose bodies have a light of their own. */
  talk = false;

  private shapeOf({ shape: key, mesh }: SolidBuild["parts"][number]): Shape | undefined {
    const known = this.shapes.get(key);
    if (known || !mesh) return known;
    const made = makeShape(key, mesh, !this.talk);
    this.shapes.set(key, made);
    return made;
  }
  /** The shapes of a build, one at a time: take() then finds them made. */
  *shaping(build: SolidBuild) { for (const part of build.parts) yield this.shapeOf(part); }

  /** → every part of the slate that was built, in the order they were first seen */
  take(build: SolidBuild): Map<string, Part> {
    for (const id of build.removed) this.parts.delete(id);
    for (const sent of build.parts) {
      const { mesh: _, shape: key, ...rest } = sent, shape = this.shapeOf(sent);
      if (shape) this.parts.set(sent.id, { ...rest, shape });
    }
    // A shape nobody has now is kept a little while: an undo brings it back.
    if (this.shapes.size > 400 + 2 * this.parts.size) { const used = new Set([...this.parts.values()].map((p) => p.shape.key)); for (const key of this.shapes.keys()) if (!used.has(key)) this.shapes.delete(key); }
    return new Map(this.parts);
  }
}
