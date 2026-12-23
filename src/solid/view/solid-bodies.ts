/**
 * The bodies of a presentation: every note made into something that stands (bodies/forms.ts, bodies/relief.ts), what it
 * wears (bodies/wear.ts) and how it is lit (bodies/glsl.ts), for the stage (solid-stage.ts), which fetches this file when
 * somebody presents. Opening 3D to edit never does, and shows the exact parts, which are what files hold.
 *
 * It works on the page and not in the engine's worker: drawings are read and cut out with the page's own canvas, which a
 * worker does not have everywhere, and the worker's answers stay as they are, byte for byte. So that nothing waits for it,
 * all of it is done in small turns (make() is a generator) while a step gets ready, and kept from one build to the next.
 */
import type { BufferAttribute, BufferGeometry, Mesh, ShaderMaterial } from "three";
import { PathArray } from "@svgdotjs/svg.js";
import type { P, SolidLine } from "../types";
import type { V3 } from "./camera";
import type { Entry, ToDraw } from "./content";
import type { NoteLook } from "./notes";
import type { Kit } from "./solid-stage";
import { laidOver, painted as inOrder, pile, wordsWith, type Laid, type Thing } from "./stage/pile";
import type { View } from "./view";
import { asIs, askedOf, flapsOf, formOf, LEAN, linesInside, MATERIAL, wordsOnly, type Body, type Facts } from "./bodies/forms";
import { LINES, SKIN, STICKS } from "./bodies/glsl";
import { coverOf, cutOut, linesOf, relief, type Rib } from "./bodies/relief";
import { area, boxOf, flatPath, inset, ringsOfShape, type Commands } from "./bodies/rings";
import { Sheet, type Skin } from "./bodies/sheet";
import { dashOf, drawnAt, effectOf, haloOf, paintHalo, paintWhole, screenWide, shadesOf, spillOf } from "./bodies/wear";

/** How many notes have all their detail, and how many some of it. */
const FULL = 60, SOME = 250;
/** The most triangles of one drawing at each of these. */
const DRAWING = [6000, 2400, 700];
/** Triangles for all of them: past that they are made again with fewer. */
const ALL = 150_000;
/** Turned further than this, a note stays lying: it would get up askew. */
const ASKEW = 25;
/** The share of its height a thing has while the slate lies flat, as the stage has it. */
const LEAST = 2e-3;
const RAD = Math.PI / 180;

/** A body in its note's place: how the note's own frame lies from where its item stands. */
export interface Worn { body: Body; angle: number; /** The note's middle, from the item's place. */ x: number; y: number; w: number; h: number; /** Raised so much, on something that has got up and takes it along: thinner there than on its own. */ on: number; high: number; thin?: number }

export class Bodies {
  worn: Array<Worn | null> = [];
  /** The moves of a step. The stage asks when all of this is here, and it need not carry them itself. */
  /** Whether all are made, for the slate as it is. */
  ready = false;
  private known = new Map<string, Body>();
  /** Gives a body the side nobody sees from above (./solid-scenes.ts). */
  close: ((body: Body) => Body) | null = null;
  private level = 0;

  constructor(private readonly view: View, private readonly kit: Kit) {
    const { scene } = view, change = (mesh: Mesh, vertex?: (own: string) => string, fragment?: (own: string) => string) => { const material = mesh.material as ShaderMaterial; if (vertex) material.vertexShader = vertex(material.vertexShader); if (fragment && /gl_FragColor = vec4\(gl/.test(material.fragmentShader)) material.fragmentShader = fragment(material.fragmentShader); };
    for (const mesh of [scene.solid, scene.glass]) change(mesh, SKIN.vertex, SKIN.fragment);
    change(scene.glassDepth, SKIN.vertex);
    for (const mesh of [scene.stickers, scene.glassStickers]) { change(mesh, STICKS.vertex); const material = mesh.material as ShaderMaterial; material.fragmentShader = STICKS.fragment(material.fragmentShader); }
    for (const mesh of [scene.edges, scene.glassEdges]) change(mesh, LINES.edges);
    change(scene.border, LINES.border);
  }

  /** Asks for every picture its notes need: a drawing is made from its own. */
  ask() { const { entries, pictures } = this.view.content; for (const { note } of entries) if (note) this.kit.pictureUrls(note).forEach((url) => pictures.get(url)); }

  // ─── Making them ───────────────────────────────────────────────────

  private isArt = ({ part, note }: Entry) => Boolean(part && note?.options.svgContent && /#\d+$/.test(part.id));
  private path(note: NoteLook): string | null {
    const o = note.options, found = this.kit.shapeOf(o);
    return this.kit.shapePathAt(found, note.w, note.h)?.path ?? found?.path ?? null;
  }
  private read = (d: string): Commands => new PathArray(d.trim()) as unknown as Commands;
  /** An outline as points, and none of it when it cannot be read (svg.js throws on some of those): the note then has no body, and the slate gets up. */
  private runs(d: string): P[][] { try { return flatPath(this.read(d), undefined, 0.5).map(({ points }) => points).filter((run) => run.length > 2); } catch { return []; } }

  private refusals = new WeakMap<object, boolean>();
  /** Whether the canvas draws none of a note's drawing (core/ArtworkDraw.ts): then this does not either. */
  private refused({ options: o }: NoteLook): boolean {
    if (!o.svgContent) return false;
    let no = this.refusals.get(o);
    if (no === undefined) { try { no = !Array.isArray(o.artwork?.viewBox) || !this.kit.parseArtwork(String(o.svgContent)); } catch { no = true; } this.refusals.set(o, no); }
    return no;
  }
  private measured = new Set<string>();
  /** Whether a thing's height is a number (`presenting.exact`). */
  private exact({ part, flat }: Entry): boolean { return this.measured.size > 0 && (part?.noteIds ?? [flat?.noteId ?? ""]).some((id) => this.measured.has(id)); }
  /** The notes that are holes in a note, as they are seen while it lies flat. */
  private holes = new Map<string, NoteLook[]>();
  private cutters = (id: string): NoteLook[] => this.holes.get(id) ?? [];
  private findHoles() {
    const { content, options: { slate } } = this.view;
    this.holes = new Map();
    for (const { options: { id, solidKind } } of slate.nodes) {
      const look = solidKind === "cut" ? content.noteOf(String(id)) : null;
      if (look && !/^(none|transparent)?$/.test(look.fill)) for (const solid of content.cutOf(look.id)?.solidIds ?? []) this.holes.set(solid, [...this.cutters(solid), look]);
    }
  }
  /** Pixels to a unit where the slate lies flat, before or after this step. */
  px = 1;
  /** What a note wears. */
  private pictureOf(note: NoteLook, lines: boolean): Body["picture"] {
    const o = note.options;
    if (o.svgContent || (o.image && !note.rich)) return "whole";
    if (note.border && (dashOf(o) || lines)) return "whole";
    if (this.cutters(note.id).length) return "whole";
    if (this.level < 2 && (shadesOf(o).length || effectOf(o) === "blur")) return "whole";
    return note.rich ? "top" : "none";
  }

  /** Works in turns: after each the page may go on. Everything there already is stays. */
  *make(least = 0): Generator<void> {
    const { content } = this.view, { entries, notes, ends } = content, real = entries.filter((entry) => !entry.key.startsWith("l:") && !this.isArt(entry)).length + new Set(entries.filter(this.isArt).map((entry) => entry.note!.id)).size;
    this.ready = false;
    this.findHoles();
    this.measured = new Set(this.view.options.presenting?.exact);
    // What holds one is one too: its top is where that height begins.
    for (const entry of entries) if (this.exact(entry)) for (let on = content.parts.get((entry.part ?? entry.flat)?.restsOn ?? ""); on && !on.noteIds.every((id) => this.measured.has(id)); on = content.parts.get(on.restsOn ?? "")) on.noteIds.forEach((id) => this.measured.add(id));
    this.level = Math.max(least, real <= FULL ? 0 : real <= SOME ? 1 : 2);
    this.dashes = new Map(this.view.options.slate.nodes.flatMap((node) => (node.relationships?.associations ?? []).map((a) => [String(a.id ?? `${a.parentId ?? node.options.id}->${a.childId}`), String(a.lineDash)] as const)));
    const linked = new Set<string>(), used = new Map<string, Body>(), worn: Array<Worn | null> = [], first = new Set<string>();
    for (const { from, to } of ends.values()) { linked.add(from); linked.add(to); }
    const boxes = entries.map((entry) => { if (this.isArt(entry)) { const { x, y, w, h } = entry.note!; return [x, -y - h, x + w, -y]; } const { min, max } = content.boxOf(entry); return [entry.at[0] + min[0], entry.at[1] + min[1], entry.at[0] + max[0], entry.at[1] + max[1]]; });
    const clear = (i: number) => { const mine = boxes[i], deep = (mine[3] - mine[1]) * 0.1; return !boxes.some((box, k) => k !== i && !entries[k].key.startsWith("l:") && entries[k].note?.id !== entries[i].note?.id && box[2] > mine[0] + 1 && box[0] < mine[2] - 1 && box[1] < mine[3] + deep && box[3] > mine[3] + 1 && !(box[1] <= mine[1] && box[0] <= mine[0] && box[2] >= mine[2])); };
    // Three notes or more of one width and many heights, side by side on one line: a chart, and its bars get up.
    const bars = new Set<number>(), rows = new Map<string, number[]>();
    entries.forEach(({ part, note }, i) => {
      if (!part || !note || note.angle || part.noteIds.length > 1 || linked.has(note.id) || content.holdsOthers(part) || !/^(rounded)?rectangle$/i.test(String(note.options.shape ?? note.options.vectorPath ?? "rectangle"))) return;
      const key = `${Math.round(boxes[i][1])} ${Math.round(note.w)} ${part.restsOn ?? ""}`;
      rows.set(key, [...(rows.get(key) ?? []), i]);
    });
    for (const row of rows.values()) {
      const tall = row.map((i) => entries[i].note!.h), wide = entries[row[0]].note!.w, side = row.map((i) => boxes[i][0]).sort((a, b) => a - b);
      if (row.length > 2 && new Set(tall).size > 2 && Math.max(...tall) > 1.3 * wide && side.every((x, k) => !k || (x - side[k - 1] >= wide && x - side[k - 1] < 3 * wide)) && row.every(clear)) row.forEach((i) => bars.add(i));
    }
    // Words laid over a round thing are its words: it stays a pebble with a flat place for them.
    this.said = laidOver(entries, notes);
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i], { part, flat, note } = entry;
      worn.push(null);
      if (entry.key.startsWith("l:") || !note || flat?.reason === "set" || flat?.reason === "comment") continue;
      if (this.refused(note)) { worn[i] = { body: { ...wordsOnly(0, 0, false), kind: "refused" }, angle: 0, x: 0, y: 0, w: 1, h: 1, on: -1, high: 0 }; continue; }
      const o = note.options, id = note.id, art = this.isArt(entry), several = part ? part.noteIds.length > 1 : false;
      if (several && part && !this.exact(entry)) { worn[i] = { body: this.keep(used, `several|${part.shape.key}|${this.level}`, () => { try { return this.together(entry); } catch { return asIs(part.shape); } }), angle: 0, x: (part.shape.min[0] + part.shape.max[0]) / 2, y: (part.shape.min[1] + part.shape.max[1]) / 2, w: part.shape.max[0] - part.shape.min[0], h: part.shape.max[1] - part.shape.min[1], on: -1, high: 0 }; yield; continue; }
      const place = { angle: note.angle * RAD, x: note.x + note.w / 2 - entry.at[0], y: -(note.y + note.h / 2) - entry.at[1], w: note.w, h: note.h, on: -1, high: 0 };
      // One whose height is a number is its exact part: no dome over it, no edge taken off, and it does not get up. What has no height gets none.
      if (this.exact(entry)) { if (part) worn[i] = { ...place, body: { ...asIs(part.shape), picture: art || several ? "none" : this.pictureOf(note, false) } }; continue; }
      // A drawing is one body: its first piece has it, and the others are drawn with it.
      if (art && first.has(id)) { worn[i] = { ...place, body: { ...wordsOnly(0, 0, false), kind: "piece" } }; continue; }
      if (art) first.add(id);
      const resting = Boolean((part ?? flat)?.restsOn), asked = askedOf(o.solidForm), upright = Math.abs(((note.angle + 540) % 360) - 180) <= ASKEW;
      const stands = asked.pose !== "lies" && upright && !resting && !linked.has(id) && (asked.pose === "stands" || (note.w > 60 && clear(i))), bar = bars.has(i) && asked.pose !== "lies";
      // Small things in the middle of its front can go up with it.
      const carries = Boolean(part) && content.holdsOthers(part!) && entries.every((each, k) => (each.part ?? each.flat)?.restsOn !== part!.id || (Math.abs(boxes[k][0] + boxes[k][2] - boxes[i][0] - boxes[i][2]) < 0.2 * note.w && boxes[k][2] - boxes[k][0] < 0.5 * note.w));
      const said = this.wordsOf(id), ready = this.kit.pictureUrls(note).map((url) => content.pictures.ready(url)).join(), key = JSON.stringify([part?.shape.key, flat?.reason, linked.has(id), stands, bar, carries, resting, part ? content.holdsOthers(part) : 0, this.level, ready, said, note.w, note.h, note.fill, note.border, art ? 0 : note.angle, [o.shape, o.vectorPath, o.fillRule, o.svgContent, o.artwork, o.image, o.solidForm, o.opacity, o.borderStyle, effectOf(o), o.elevation, o.glow, o.text ? o.fontSize : 0]]);
      let body = this.known.get(key);
      if (!body) {
        const how = { linked: linked.has(id), stands, bar, carries, resting, asked };
        let made: Body | null = null;
        try { made = art || (!part && o.svgContent) ? yield* this.drawing(entry, how) : part ? this.solid(entry, how) : this.lying(entry, how); } catch (problem) { console.warn("[slatebox] a note is shown as its exact part:", problem); }
        body = made ?? (part ? asIs(part.shape) : undefined);
        yield;
      }
      if (body) { used.set(key, body); worn[i] = { ...place, body }; }
    }
    if (this.level < 2 && worn.reduce((sum, one) => sum + (one?.body.indices.length ?? 0) / 3, 0) > ALL) { yield* this.make(this.level + 1); return; }
    // What stands on something that gets up goes with it, on its front.
    entries.forEach(({ part, flat }, i) => { const under = content.parts.get((part ?? flat)?.restsOn ?? ""), on = under && content.index.get(`p:${under.id}`), mine = worn[i]; if (on !== undefined && worn[on]?.body.hinge && mine) { mine.on = on; mine.high = worn[on]!.body.seat * 0.96; mine.thin = Math.min(1, 9 / mine.body.max[2]); } });
    this.known = used;
    this.worn = worn;
    this.standing = new Set(worn.flatMap((one, i) => (one?.body.hinge ? entries[i].note?.id ?? [] : [])));
    yield* this.pile();
    yield;
    yield* this.join();
    this.ready = true;
  }
  private keep(used: Map<string, Body>, key: string, make: () => Body): Body { const body = this.known.get(key) ?? used.get(key) ?? make(); used.set(key, body); return body; }

  private said = new Map<string, Laid>();
  /** Where the words on a note are, its own and those laid over it, in its box. */
  /** lid: on the top of its cylinder, not where the note has them. */
  private wordsOf(id: string, lid = false) { const { content } = this.view, one = content.notes.get(id), words = one?.words && lid && content.moved(content.parts.get(id), one.look) ? content.onLid(id, one.look, one.words) : one?.words; return wordsWith(words?.box, this.said.get(id)); }
  /** The notes that get up: what is dark at the feet of their pieces goes. */
  private standing = new Set<string>();
  /** How everything lies on everything else (stage/pile.ts), by thing. */
  private lies: Array<{ on: number; high: number; from: number; over: number } | undefined> = [];
  /** How high the lines are while the slate lies flat: the canvas paints them all in one place. */
  lines = 0;
  /** What a thing stands on, and how high up that. */
  under(i: number): { on: number; high: number } | null { const at = this.lies[i]; return at && at.on >= 0 ? at : null; }
  /** How much higher than there it is, at this rise. */
  lift(i: number, rise: number): number { const at = this.lies[i]; return at ? at.from + (at.over - at.from) * rise : 0; }
  /** What stays as flat as paper, cut out. */
  private paper(note?: NoteLook): Skin | null {
    const d = note && !note.angle && note.options.shape === "custom" && this.path(note), runs = d && d.length < 4000 ? this.runs(d) : [], [x, y, x2, y2] = boxOf(runs.flat()), sheet = new Sheet();
    if (!(x2 > x && y2 > y && x2 - x + y2 - y < Infinity)) return null;
    for (const run of runs) { const ring = run.map(([a, b]): P => [((a - x) / (x2 - x) - 0.5) * note!.w, (0.5 - (b - y) / (y2 - y)) * note!.h]), left = area(ring) < 0 ? ring.reverse() : ring; sheet.cap([sheet.row(left, 0)], [left]); }
    return sheet.tri.length ? sheet.skin(1) : null;
  }
  private *pile(): Generator<void> {
    const { content, options: { slate } } = this.view, { entries, index, parts, notes } = content, { order, overLines: lines } = inOrder(slate.nodes), rank = new Map(order.map((id, i) => [id, i])), painted = (i: number) => rank.get(entries[i].note?.id ?? entries[i].flat?.noteId ?? "") ?? -1;
    // A drawing is one thing, whichever of its pieces something lies on.
    const placeOf = (id?: string) => { const i = index.get(`p:${id}`) ?? -1, one = entries[i]; return one && this.isArt(one) ? entries.findIndex(({ note }) => note?.id === one.note!.id) : i; };
    const all = entries.flatMap(({ key }, i) => (key.startsWith("l:") || /piece|refused/.test(this.worn[i]?.body.kind ?? "") ? [] : i)).sort((a, b) => painted(a) - painted(b)), at = new Map(all.map((i, n) => [i, n]));
    const things = all.map((i): Thing => {
      const { part, flat, note, at: place } = entries[i], one = this.worn[i], raw = !one || one.body.raw, nothing: number[] = [], box = content.boxOf(entries[i]), said = notes.get(note?.id ?? "")?.words?.box, ink = said && (one ? one.body.kind === "title" : /^(none|transparent)?$/.test(note!.fill));
      const { angle, x, y } = raw ? { angle: 0, x: 0, y: 0 } : one!, body = ink ? { positions: nothing, indices: nothing, min: [said.x - note!.w / 2, note!.h / 2 - said.y - said.h, 0], max: [said.x + said.w - note!.w / 2, note!.h / 2 - said.y, 0] } : one?.body ?? this.paper(note) ?? { positions: nothing, indices: nothing, ...box };
      // On top of what it is just as high as: somebody put it there.
      const over = parts.get(part?.over ?? ""), on = (part ?? flat)?.restsOn ?? (over && Math.abs(over.base + over.thickness - place[2]) < 1.5 ? over.id : undefined);
      return { body, cos: Math.cos(angle), sin: Math.sin(angle), x: place[0] + x, y: place[1] + y, foot: place[2], tall: part?.thickness ?? 0, on: at.get(placeOf(on)) ?? -1, placed: Number.isFinite(note?.options.solidBase), stands: Boolean(one && (one.on >= 0 || one.body.hinge)), exact: this.exact(entries[i]) };
    });
    const { flat, sits, over, lines: level } = yield* pile(things, LEAST, lines === null ? -1 : all.findIndex((i) => painted(i) >= rank.get(lines)!));
    this.lines = level;
    this.lies = [];
    all.forEach((i, n) => {
      const { on, foot } = things[n];
      this.lies[i] = { on: on < 0 ? -1 : all[on], high: sits[n], over: over[n], from: flat[n] - (on < 0 ? foot : flat[on] / LEAST + sits[n]) * LEAST };
    });
  }

  /** Notes that are one part. */
  private together({ part }: Entry): Body {
    const { shape, thickness } = part!, x = (shape.min[0] + shape.max[0]) / 2, y = (shape.min[1] + shape.max[1]) / 2;
    if (this.pocketed(part!)) return asIs(shape);
    return formOf({ rings: ringsOfShape(shape).map((ring) => ring.map(([u, v]): P => [u - x, v - y])), tall: thickness, w: 2 * x, h: 2 * y, name: "", path: null, words: null, linked: true, holding: false, free: false, image: false, border: 0, picture: "none", asked: {}, glows: false, level: this.level }) ?? asIs(shape);
  }
  /** A hole that does not go through, or a cut below the top: only the exact part has it. */
  private pocketed({ shape: { normals, positions, max } }: NonNullable<Entry["part"]>): boolean { for (let i = 0; i * 3 < positions.length; i++) if (normals[4 * i + 2] > 120 && positions[3 * i + 2] < max[2] - 0.01) return true; return false; }

  /** own: a body of its own, with nothing of the note's drawing on it but its color and its border. */
  private facts(entry: Entry, how: { linked: boolean; stands: boolean; bar?: boolean; carries?: boolean; asked: Facts["asked"] }, rings: P[][], tall: number, own = false): Facts {
    const note = entry.note!, o = note.options, d = own ? null : this.path(note), path = d && d.length < 40000 && (note.border || o.shape !== "custom") ? this.read(d) : null, said = this.wordsOf(note.id, own), base = { path, w: note.w, h: note.h, rings };
    const wide = note.border ? note.border.inside + note.border.outside : 0, room = screenWide(note) ? 3 * wide : wide;
    // Lines inside its outline, or a place too narrow for a border on both sides of it: both are painted as the canvas has them.
    const lines = wide > 0 && (linesInside(base).length + flapsOf(base).length > 0 || rings.some((ring) => !inset(ring, wide)));
    return {
      ...base, tall, name: String(o.shape ?? o.vectorPath ?? "").toLowerCase(), words: said ? { x: said.x + said.w / 2 - note.w / 2, y: note.h / 2 - said.y - said.h / 2, w: said.w + 6, h: said.h } : null,
      linked: how.linked, holding: entry.part ? this.view.content.holdsOthers(entry.part) : false, carries: how.carries, bar: how.bar, free: how.stands, image: Boolean(o.image), border: (dashOf(o) && !own) || lines ? 0 : room, dip: this.pictureOf(note, lines) === "whole" ? 1.2 + Math.min(room, 0.2 * Math.min(note.w, note.h)) : undefined, picture: own ? (note.rich ? "top" : "none") : this.pictureOf(note, lines), asked: how.asked, glows: Boolean(o.glow), level: this.level,
    };
  }
  /** A filled note. */
  private solid(entry: Entry, how: Parameters<Bodies["facts"]>[1]): Body | null {
    const { part, note } = entry, { shape, thickness } = part!, angle = note!.angle * RAD, cos = Math.cos(angle), sin = Math.sin(angle), mx = note!.x + note!.w / 2 - entry.at[0], my = -(note!.y + note!.h / 2) - entry.at[1];
    if (this.pocketed(part!)) return { ...asIs(shape), picture: this.pictureOf(note!, false) };
    // Out of its turn: a tilted cylinder is a cylinder.
    const own = (loops: P[][]) => loops.map((ring) => ring.map(([x, y]): P => { const u = x - mx, v = y - my; return [u * cos - v * sin, u * sin + v * cos]; })), { body } = part!, rings = own(ringsOfShape(shape));
    if (!rings.length) return null;
    if (!body) return formOf(this.facts(entry, how, rings, thickness));
    // Which body it is, how wide and how high, is what the slate and the files have (../standing.ts). A cylinder that is
    // drawn as one gets up from its picture, with its words and what is small on it on its front, where they have room.
    const { share } = body, r = Math.min(note!.w, note!.h) / 2, facts = this.facts(entry, how, own(body.outline), body.flat), { words, holding, carries } = facts, free = thickness > 0.7 * note!.h * (1 - 2 * (share ?? 0));
    // (from how low to how high its front is there, in its drawing)
    const lean = share === undefined ? 0 : Math.min(0.95, (2 * share * note!.h) / note!.w), tall = (thickness * Math.sqrt(1 - lean * lean)) / 2, front = -r * lean, room = words && words.w < 1.9 * r && words.y + words.h / 2 < front + tall + 3 && words.y - words.h / 2 > front - tall - 3;
    if (body.kind === "cylinder" && share !== undefined && rings.length < 2 && (!holding || (carries && free)) && (!words || (free && room))) return formOf({ ...facts, round: { r, high: thickness, share } });
    // Any other rises where it stands, and takes the place of the note's picture as it does.
    const made = formOf(this.facts(entry, { ...how, bar: false, asked: { ...how.asked, body: "slab" } }, rings, thickness, true));
    return made && { ...made, kind: body.kind, begins: share !== undefined || Math.abs(body.area / area(rings[0]) - 1) > 0.01 };
  }
  /** One the exact parts leave out: a photo, an outline with no fill, a pen stroke, an outline that crosses itself, words alone. */
  private lying(entry: Entry, how: Parameters<Bodies["facts"]>[1]): Body | null {
    const note = entry.note!, o = note.options, { w, h } = note, reason = entry.flat!.reason, d = this.path(note) ?? "", paint = (pen: CanvasRenderingContext2D) => paintWhole(pen, { ...note, options: { ...o, glow: undefined, elevation: undefined, filters: undefined } }, this.view.content.pictures, this.kit);
    if (Number(o.opacity ?? 1) <= 0 || effectOf(o) === "blur") return null;
    const shown = o.image || note.border || !/^(none|transparent)?$/.test(note.fill);
    if (!shown) return note.text.trim() ? wordsOnly(w, h, how.stands && Number(o.fontSize) >= 28) : null;
    // Ink that marks other things lies on them.
    if (o.ink?.tool === "highlighter" || Number(o.opacity ?? 1) < 0.6 || d.length > 5e5) return null;
    const thin = reason === "ink" || reason === "no_fill", wide = note.border ? note.border.inside + note.border.outside : 4;
    if (o.image || o.media) {
      const flat = d && d.length < 2e5 ? flatPath(this.read(d)).filter(({ points }) => points.length > 2) : [], all = boxOf(flat.flatMap(({ points }) => points)), box = this.kit.shapePathAt(this.kit.shapeOf(o), w, h) ? [0, 0, w, h] : all;
      // One that fits inside its box has nothing round it.
      const own = o.imageFit === "contain" && !note.border && !o.media ? cutOut(paint, w, h) : null, rings = own ?? (flat.length === 1 ? [flat[0].points.map(([x, y]): P => [((x - box[0]) / (box[2] - box[0]) - 0.5) * w, (0.5 - (y - box[1]) / (box[3] - box[1])) * h])] : [[[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]] as P[]]);
      return formOf({ ...this.facts(entry, how, rings.map((ring) => (area(ring) < 0 ? ring.reverse() : ring)), 10), image: true, picture: "whole", border: 0 });
    }
    const rings = cutOut(paint, w, h, Math.ceil(wide) + 1, thin);
    if (!rings) return null;
    const [left, low, right, top] = boxOf(rings.flat()), narrow = Math.min(right - left, top - low);
    if (!thin) return formOf({ ...this.facts(entry, how, rings, Math.max(2, Math.min(40, narrow))), path: null, picture: "whole", border: 0, dip: note.border ? Math.max(0.5, 0.4 * wide) : undefined });
    const made = formOf({ ...this.facts(entry, how, rings, Math.min(10, Math.max(2.5, wide * 1.4))), path: null, picture: "whole", border: 0, words: null, free: false, asked: { body: "slab", material: how.asked.material } });
    return made && { ...made, kind: "rib", seat: 0 };
  }

  /** A drawing: its pieces, its lines, and what neither of them is. */
  private *drawing(entry: Entry, { stands, resting, asked, linked }: Parameters<Bodies["facts"]>[1] & { resting: boolean }): Generator<void, Body | null> {
    const { content } = this.view, note = entry.note!, { w, h } = note, [url] = this.kit.pictureUrls(note).slice(-1), image = url && content.pictures.get(url);
    if (!image) return null;
    const all = content.entries.filter((each) => this.isArt(each) && each.note!.id === note.id), cos = Math.cos(note.angle * RAD), sin = Math.sin(note.angle * RAD), mx = note.x + w / 2, my = -(note.y + h / 2);
    let pieces = all.filter(({ part }) => part!.color[3] > 0.5).map(({ part, at }) => ringsOfShape(part!.shape).map((ring) => ring.map(([x, y]): P => { const u = x + at[0] - mx, v = y + at[1] - my; return [u * cos - v * sin, u * sin + v * cos]; }))).filter((rings) => rings.length && area(rings[0]) > 0);
    yield;
    const base = cutOut((pen) => pen.drawImage(image, 0, 0, w, h), w, h) ?? [];
    yield;
    // A mask or a clip has taken a piece of it away: only the picture knows where.
    const covered = coverOf(pieces, base, w, h);
    if (covered < 0.97) pieces = [];
    yield;
    let ribs: Rib[] = [];
    if (this.level < 2 && covered >= 0.97) { const text = decodeURIComponent(url.slice(url.indexOf(",") + 1)); if (text.length < 200_000 && /stroke/.test(text)) ribs = linesOf(new DOMParser().parseFromString(text, "image/svg+xml").documentElement, w, h, this.read); yield; }
    if (!base.length && !pieces.length) return null;
    const sheet = new Sheet(), s = Math.min(w, h), panel = asked.body === "panel" || (!pieces.length && !ribs.length), most = resting ? Math.min(14, s * 0.08) : Math.min(56, s * 0.24);
    // Nothing in it can be read piece by piece: all of it is one piece, cut out and stood up.
    if (panel && base.length) yield* relief(sheet, { pieces: [base.filter((ring) => ring.length > 2)], ribs: [], base: [], w, h, most: Math.min(most, 12), steps: 2, cap: DRAWING[this.level] });
    else yield* relief(sheet, { pieces, ribs, base, w, h, most, steps: this.level ? 1 : 3, cap: DRAWING[this.level] });
    const skin = sheet.skin(40);
    if (!skin.indices.length) return null;
    yield;
    return { ...skin, kind: panel ? "panel" : "relief", material: MATERIAL[asked.material ?? "matte"], hinge: stands && !linked ? LEAN.card : 0, foot: Math.max(-h / 2, skin.min[1]), shift: 0, bend: 0, mid: 0, seat: skin.max[2], picture: "whole" };
  }

  // ─── One surface ───────────────────────────────────────────────────

  /** All of them in one mesh, as the view has its parts. */
  private *join(): Generator<void> {
    const { scene, content } = this.view, { entries } = content, sum = (what: (body: Body) => number) => this.worn.reduce((all, one) => all + (one ? what(one.body) : 0), 0);
    // A part nobody made a body for is there as it is.
    this.worn.forEach((one, i) => { const { part, note } = entries[i]; if (!one && part) this.worn[i] = { body: asIs(part.shape), angle: 0, x: 0, y: 0, w: note?.w ?? 1, h: note?.h ?? 1, on: -1, high: 0 }; });
    if (this.close) for (const one of this.worn) if (one) one.body = this.close(one.body);
    const vertices = sum((b) => b.positions.length / 3), triangles = sum((b) => b.indices.length), lines = sum((b) => b.edges.length / 9);
    const position = new Float32Array(vertices * 3), way = new Int8Array(vertices * 4), item = new Float32Array(vertices), pic = new Float32Array(vertices * 2), rim = new Float32Array(vertices * 2), index = new Uint32Array(triangles), a = new Float32Array(lines * 3), b = new Float32Array(lines * 3), out = new Float32Array(lines * 4);
    let v = 0, t = 0, e = 0, since = 0;
    for (let n = 0; n < this.worn.length; n++) {
      const one = this.worn[n];
      if (!one) continue;
      const { body, x, y, w, h, high, thin = 1 } = one, turned = body.raw ? 0 : one.angle, c = Math.cos(turned), s = Math.sin(turned), mx = body.raw ? 0 : x, my = body.raw ? 0 : y, count = body.positions.length / 3, own = Math.cos(one.angle), side = Math.sin(one.angle);
      for (let i = 0; i < count; i++) {
        const p = body.positions[3 * i], q = body.positions[3 * i + 1], o = v + i, nx = body.normals[4 * i], ny = body.normals[4 * i + 1];
        position[3 * o] = p * c + q * s + mx; position[3 * o + 1] = q * c - p * s + my; position[3 * o + 2] = body.positions[3 * i + 2] * thin + high;
        way[4 * o] = Math.round(nx * c + ny * s); way[4 * o + 1] = Math.round(ny * c - nx * s); way[4 * o + 2] = body.normals[4 * i + 2]; way[4 * o + 3] = body.normals[4 * i + 3];
        let u = body.pic[2 * i], f = body.pic[2 * i + 1];
        if (body.raw) { const g = u - x, k = f - y; u = g * own - k * side; f = g * side + k * own; }
        pic[2 * o] = u / w + 0.5; pic[2 * o + 1] = 0.5 - f / h;
      }
      item.fill(n, v, v + count);
      rim.set(body.rim, 2 * v);
      for (let i = 0; i < body.indices.length; i++) index[t++] = body.indices[i] + v;
      for (let i = 0; i < body.edges.length; i += 9, e++) {
        const E = body.edges;
        for (const [to, k] of [[a, 0], [b, 3]] as const) { to[3 * e] = E[i + k] * c + E[i + k + 1] * s + mx; to[3 * e + 1] = E[i + k + 1] * c - E[i + k] * s + my; to[3 * e + 2] = E[i + k + 2] * thin + high; }
        out[4 * e] = E[i + 6] * c + E[i + 7] * s; out[4 * e + 1] = E[i + 7] * c - E[i + 6] * s; out[4 * e + 2] = E[i + 8]; out[4 * e + 3] = n;
      }
      v += count;
      if ((since += count) > 12000) { since = 0; yield; }
    }
    const from = scene.solid.geometry;
    if (!from.index || !vertices) return;
    // Made with the view's own classes: a second copy of three is never fetched.
    const kind = (attribute: unknown) => (attribute as BufferAttribute).constructor as new (array: ArrayLike<number>, size: number, normalized?: boolean) => BufferAttribute, F = kind(from.attributes.position), solids = new (from.constructor as new () => BufferGeometry)();
    solids.setAttribute("position", new F(position, 3));
    solids.setAttribute("way", new (kind(from.attributes.way))(way, 4, true));
    solids.setAttribute("item", new F(item, 1));
    solids.setAttribute("pic", new F(pic, 2));
    solids.setAttribute("rim", new F(rim, 2));
    solids.setIndex(new (kind(from.index))(index, 1));
    yield;
    scene.swap([scene.solid, scene.glass, scene.glassDepth], solids);
    scene.swap([scene.edges, scene.glassEdges, scene.border], scene.strips(a, b, out));
    scene.moveItems();
  }

  // ─── What the stage asks ───────────────────────────────────────────

  /** Whether a note is drawn through its glass, or in it: such a slate has a second pass. */
  get glassy(): boolean { return this.worn.some((one) => one?.body.material === MATERIAL.glass); }
  /** For the shaders: how it gets up, and what it is made of. */
  numbers(i: number): number[] {
    const one = this.worn[i];
    if (!one) return [0, 0, 0, 0, 0, 0, 1, 0];
    const entry = this.view.content.entries[i], { body, angle, x, y } = one.on < 0 ? one : this.carried(one), up = x * Math.sin(angle) + y * Math.cos(angle), along = x * Math.cos(angle) - y * Math.sin(angle);
    // One that stays lying has no use for the third: it says how high its top is there.
    return [body.hinge, up + body.foot, body.hinge ? body.shift : body.max[2] * (one.thin ?? 1) + one.high, one.on < 0 ? body.bend : -body.bend, angle, along + body.mid, one.body.kind === "refused" || (one.body.kind === "piece" && this.standing.has(entry.note!.id)) ? -1 : one.body.material + (one.body.picture !== "whole" ? (one.body.begins ? 10 : 0) : one.body.hollow || this.isArt(entry) || !entry.part || effectOf(entry.note!.options) === "blur" ? 20 : 10), entry.note && screenWide(entry.note) ? 1 : 0];
  }
  /** One that rides along swings about the foot of what carries it. */
  private carried(one: Worn): Worn { const { entries } = this.view.content, on = this.worn[one.on]!, a = entries[one.on].at, b = entries[this.worn.indexOf(one)].at; return { ...on, x: on.x + a[0] - b[0], y: on.y + a[1] - b[1] }; }
  rides = (i: number) => (this.worn[i]?.on ?? -1) >= 0;

  private dashes = new Map<string, string>();
  /** A line's dashes, as the canvas has them (Connector.lineDashArray), between its arrowheads; and how far each end goes in to reach a drum that has got up. */
  link(line: SolidLine, a: number, b: number): number[] {
    const dash = this.dashes.get(line.id), wide = Math.max(1, line.width), points = this.view.content.path(line), long = points.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) : 0), 0);
    // To or from a note that is nowhere.
    if (!points.length) return [0, 0, 0, 0, 0, 0, 0, 0];
    const head = (at: P) => Math.max(0, ...line.heads.filter((each) => [points[0], points[points.length - 1]].every((end) => Math.hypot(each[0][0] - at[0], each[0][1] - at[1]) <= Math.hypot(each[0][0] - end[0], each[0][1] - end[1]))).map((each) => Math.hypot(each[0][0] - at[0], each[0][1] - at[1]))), from = head(points[0]);
    const into = (i: number, at: P): number[] => {
      const one = this.worn[i];
      if (!one?.body.bend) return [0, 0];
      const { at: [x, y] } = this.view.content.entries[i], dx = x + one.x - at[0], dy = y + one.y - at[1], far = Math.hypot(dx, dy), by = Math.max(0, far - from - one.body.bend) / (far || 1);
      return [dx * by, dy * by];
    };
    return [...(dash === "dashed" ? [wide * 4, wide * 3] : dash === "dotted" ? [0.1, wide * 2.5] : [0, 0]), from, from + long, ...into(a, points[0]), ...into(b, points[points.length - 1])];
  }

  /** Words alone, standing up: they lean to the side they are read from. */
  leans = ({ body, on }: Worn) => body.kind === "title" && body.hinge > 0 && on < 0;
  /** The corners asked for are for a look from behind. */
  behind = false;
  /** The corners of a thing as it stands, from its place: `tall` is the share of its height it has. null: it has no body. */
  corners(i: number, tall: number): V3[] | null {
    const one = this.worn[i];
    if (!one || /piece|refused/.test(one.body.kind)) return one ? [] : null;
    const { min, max, raw } = one.body, [hinge, at, shift, bend, way] = this.numbers(i), round = this.behind && this.leans(one), foot = round ? -at - one.h : at, angle = round ? way + Math.PI : way, k = Math.min(1, Math.max(0, (tall - LEAST) / (1 - LEAST))), cos = Math.cos(hinge * k), sin = Math.sin(hinge * k), ux = Math.sin(angle), uy = Math.cos(angle), c = raw ? 1 : Math.cos(one.angle), s = raw ? 0 : Math.sin(one.angle), out: V3[] = [];
    for (const u of [min[0], max[0]]) for (const v of [min[1], max[1]]) for (const z of [Math.min(0, min[2]), max[2] * (one.thin ?? 1)]) {
      const x = u * c + v * s + (raw ? 0 : one.x), y = v * c - u * s + (raw ? 0 : one.y), h = (z + one.high) * tall;
      if (!hinge) { out.push([x, y, h]); continue; }
      const t = x * ux + y * uy, r = t - foot, up = bend ? h + (k * (r + h / Math.tan(hinge))) / Math.tan(hinge) : h, to = r * cos - up * sin + foot + shift * k;
      out.push([x + ux * (to - t), y + uy * (to - t), r * sin + up * cos]);
    }
    return out;
  }
  /** The middle of a thing's top as it stands. */
  top(i: number, tall: number): V3 | null {
    const all = this.corners(i, tall);
    return all?.length ? [0, 1, 2].map((k) => (k === 2 && !this.worn[i]!.body.hinge ? Math.max(...all.map((p) => p[2])) : all.reduce((sum, p) => sum + p[k], 0) / all.length)) as unknown as V3 : null;
  }

  /** Every note's words and pictures, in their places on the bodies. */
  toDraw(size: (entry: Entry, item: number, reach: number) => number): ToDraw {
    const { content } = this.view, { entries, pictures } = content, fonts = content["fonts"], whole = new Map<number, Worn>();
    content.upright = new Set(this.worn.flatMap((one, i) => (one && one.on < 0 && one.body.bend ? entries[i].note!.id : [])));
    const todo = content.toDraw(size);
    this.worn.forEach((one, i) => { if (one?.body.picture === "whole" || one?.body.begins) whole.set(i, one); });
    // (one that only begins as its picture keeps what it wears itself)
    const keys = new Set(this.worn.flatMap((one, i) => (one?.body.picture === "whole" || one?.body.kind === "refused" ? i : [])).map((i) => entries[i].key)), fills = todo.fills.filter(({ key }) => !keys.has(key)), stickers: ToDraw["stickers"] = todo.stickers.filter(({ key }) => !keys.has(key)).map((each) => {
      const one = this.worn[each.sticker.item];
      return one && each.sticker.kind === "words" ? { ...each, sticker: { ...each.sticker, z: one.body.seat * (one.thin ?? 1) + one.high } } : each;
    });
    const front: ToDraw["stickers"] = [];
    for (const [i, one] of whole) {
      const entry = entries[i], key = one.body.begins ? `${entry.key}\nbegins` : entry.key, note = drawnAt(entry.note!, this.px), pad = spillOf(note), cut = this.cutters(note.id), w = note.w + 2 * pad, h = note.h + 2 * pad, loaded = this.kit.pictureUrls(note).map((url) => { pictures.get(url); return pictures.ready(url); }).join(), at = { item: i, x: one.x, y: one.y, w, h, angle: note.angle };
      fills.push({ key, mark: `whole${fonts}${loaded}${content.notes.get(note.id)?.source}${screenWide(note) ? this.px.toPrecision(3) : ""}${cut.map((one) => content.notes.get(one.id)?.source)}`, w, h, scale: size(entry, i, note.w + note.h), paint: (pen) => { pen.translate(pad, pad); paintWhole(pen, note, pictures, this.kit); this.over(pen, note, cut); } });
      front.push({ key, from: "fills", sticker: { ...at, z: one.body.max[2] * (one.thin ?? 1) + one.high, kind: "cover" as never } });
    }
    this.worn.forEach((one, i) => {
      if (one?.body.material !== MATERIAL.glow || this.level > 1) return;
      const entry = entries[i], note = entry.note!, pad = haloOf(note) * 1.6, w = note.w + 2 * pad, h = note.h + 2 * pad, key = `${entry.key}\nhalo`, color = String(note.options.glow?.color ?? (note.fill.startsWith("#") ? note.fill.slice(0, 7) : "#ffffff"));
      fills.push({ key, mark: `${color}${content.notes.get(note.id)?.source}`, w, h, scale: size(entry, i, w + h) * 0.5, paint: (pen) => { pen.translate(pad, pad); paintHalo(pen, note, pictures, this.kit, color); } });
      front.push({ key, from: "fills", sticker: { item: i, x: one.x, y: one.y, z: 0, w, h, angle: note.angle, kind: "halo" as never } });
    });
    return { words: todo.words, fills, stickers: [...front, ...stickers] };
  }
  /** The holes of a note, painted where they lie on it. */
  private over(pen: CanvasRenderingContext2D, note: NoteLook, cut: NoteLook[]) {
    for (const each of cut) {
      pen.save();
      pen.translate(note.w / 2, note.h / 2); pen.rotate(-note.angle * RAD); pen.translate(each.x + each.w / 2 - note.x - note.w / 2, each.y + each.h / 2 - note.y - note.h / 2); pen.rotate(each.angle * RAD); pen.translate(-each.w / 2, -each.h / 2);
      paintWhole(pen, each, this.view.content.pictures, this.kit);
      pen.restore();
    }
  }
  /** Where on the sheet of fills a note's own box is, from where its picture is there. */
  uv(i: number, [x, y, w, h]: number[]): number[] {
    const one = this.worn[i];
    if (one?.body.picture !== "whole") return [x, y, w, h];
    const pad = spillOf(drawnAt(this.view.content.entries[i].note!, this.px)), sw = one.w + 2 * pad, sh = one.h + 2 * pad;
    return [x + (pad / sw) * w, y + (pad / sh) * h, (w * one.w) / sw, (h * one.h) / sh];
  }
  /** Stickers of its own kinds, and words that can bend. */
  finish(places: BufferGeometry, stickers: ReadonlyArray<{ kind: string; item: number }>) {
    const { kind, position } = places.attributes, F = position.constructor as new (array: ArrayLike<number>, size: number) => BufferAttribute;
    stickers.forEach((each, i) => { const at = ["cover", "halo"].indexOf(each.kind); if (at >= 0) (kind.array as Float32Array)[i] = 3 + at; });
    if (!this.worn.some((one) => one?.body.bend)) return;
    const n = 12, points: number[] = [], index: number[] = [];
    for (let i = 0; i <= n; i++) points.push(i / n - 0.5, -0.5, 0, i / n - 0.5, 0.5, 0);
    for (let i = 0; i < n; i++) index.push(2 * i, 2 * i + 2, 2 * i + 3, 2 * i, 2 * i + 3, 2 * i + 1);
    places.setAttribute("position", new F(points, 3));
    places.setIndex(index);
  }
}
