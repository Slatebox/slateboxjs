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
import { parseArtwork } from "../../operations/artwork-sanitize";
import type { P, SolidLine } from "../types";
import type { V3 } from "./camera";
import type { Entry, ToDraw } from "./content";
import type { NoteLook } from "./notes";
import type { Kit } from "./solid-stage";
import type { View } from "./view";
import { asIs, askedOf, formOf, LEAN, linesInside, MATERIAL, wordsOnly, type Body, type Facts } from "./bodies/forms";
import { LINES, SKIN, STICKS } from "./bodies/glsl";
import { cutOut, linesOf, relief, type Rib } from "./bodies/relief";
import { area, boxOf, flatPath, ringsOfShape, type Commands } from "./bodies/rings";
import { Sheet } from "./bodies/sheet";
import { dashOf, haloOf, paintHalo, paintWhole, shadesOf, spillOf } from "./bodies/wear";
import { planMove } from "./stage/moves";

/** How many notes have all their detail, and how many some of it. */
const FULL = 60, SOME = 250;
/** The most triangles of one drawing at each of these. */
const DRAWING = [6000, 2400, 700];
/** Triangles for all of them: past that they are made again with fewer. */
const ALL = 150_000;
/** Turned further than this, a note stays lying: it would get up askew. */
const ASKEW = 25;
const RAD = Math.PI / 180;

/** A body in its note's place: how the note's own frame lies from where its item stands. */
export interface Worn { body: Body; angle: number; /** The note's middle, from the item's place. */ x: number; y: number; w: number; h: number; /** Raised so much, on something that has got up and takes it along. */ on: number; high: number }

export class Bodies {
  worn: Array<Worn | null> = [];
  /** The moves of a step. The stage asks when all of this is here, and it need not carry them itself. */
  readonly plan = planMove;
  /** Whether all are made, for the slate as it is. */
  ready = false;
  private known = new Map<string, Body>();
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
    const o = note.options, found = this.kit.resolveShapePath(o.shape ?? "rectangle", o.vectorPath);
    return this.kit.shapePathAt(found, note.w, note.h)?.path ?? found?.path ?? null;
  }
  private read = (d: string): Commands => new PathArray(d.trim()) as unknown as Commands;

  private refusals = new WeakMap<object, boolean>();
  /** Whether the canvas draws none of a note's drawing (core/ArtworkDraw.ts): then this does not either. */
  private refused({ options: o }: NoteLook): boolean {
    if (!o.svgContent) return false;
    let no = this.refusals.get(o);
    if (no === undefined) this.refusals.set(o, (no = !Array.isArray(o.artwork?.viewBox) || !parseArtwork(String(o.svgContent))));
    return no;
  }
  /** What a note wears. */
  private pictureOf(note: NoteLook, lines: boolean): Body["picture"] {
    const o = note.options;
    if (o.svgContent || (o.image && !note.rich)) return "whole";
    if (note.border && (dashOf(o) || lines)) return "whole";
    if (this.level < 2 && (shadesOf(o).length || o.effect === "blur")) return "whole";
    return note.rich ? "top" : "none";
  }

  /** Works in turns: after each the page may go on. Everything there already is stays. */
  *make(least = 0): Generator<void> {
    const { content } = this.view, { entries, notes, ends } = content, real = entries.filter((entry) => !entry.key.startsWith("l:") && !this.isArt(entry)).length + new Set(entries.filter(this.isArt).map((entry) => entry.note!.id)).size;
    this.ready = false;
    this.level = Math.max(least, real <= FULL ? 0 : real <= SOME ? 1 : 2);
    this.dashes = new Map(this.view.options.slate.nodes.flatMap((node) => (node.relationships?.associations ?? []).map((a) => [String(a.id ?? `${a.parentId ?? node.options.id}->${a.childId}`), String(a.lineDash)] as const)));
    const linked = new Set<string>(), used = new Map<string, Body>(), worn: Array<Worn | null> = [], first = new Set<string>();
    for (const { from, to } of ends.values()) { linked.add(from); linked.add(to); }
    const boxes = entries.map((entry) => { const { min, max } = content.boxOf(entry); return [entry.at[0] + min[0], entry.at[1] + min[1], entry.at[0] + max[0], entry.at[1] + max[1]]; });
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i], { part, flat, note } = entry;
      worn.push(null);
      if (entry.key.startsWith("l:") || !note || flat?.reason === "set" || flat?.reason === "comment") continue;
      if (this.refused(note)) { worn[i] = { body: { ...wordsOnly(0, 0, false), kind: "refused" }, angle: 0, x: 0, y: 0, w: 1, h: 1, on: -1, high: 0 }; continue; }
      const o = note.options, id = note.id, art = this.isArt(entry), several = part ? part.noteIds.length > 1 : false;
      if (several && part) { worn[i] = { body: this.keep(used, `several|${part.shape.key}|${this.level}`, () => this.together(entry)), angle: 0, x: (part.shape.min[0] + part.shape.max[0]) / 2, y: (part.shape.min[1] + part.shape.max[1]) / 2, w: part.shape.max[0] - part.shape.min[0], h: part.shape.max[1] - part.shape.min[1], on: -1, high: 0 }; yield; continue; }
      const place = { angle: note.angle * RAD, x: note.x + note.w / 2 - entry.at[0], y: -(note.y + note.h / 2) - entry.at[1], w: note.w, h: note.h, on: -1, high: 0 };
      // A drawing is one body: its first piece has it, and the others are drawn with it.
      if (art && first.has(id)) { worn[i] = { ...place, body: { ...wordsOnly(0, 0, false), kind: "piece" } }; continue; }
      if (art) first.add(id);
      const resting = Boolean((part ?? flat)?.restsOn), asked = askedOf(o.solidForm), upright = Math.abs(((note.angle + 540) % 360) - 180) <= ASKEW;
      const room = () => { const mine = boxes[i], deep = (mine[3] - mine[1]) * 0.1; return !boxes.some((box, k) => k !== i && !entries[k].key.startsWith("l:") && entries[k].note?.id !== id && box[2] > mine[0] + 1 && box[0] < mine[2] - 1 && box[1] < mine[3] + deep && box[3] > mine[3] + 1 && !(box[1] <= mine[1] && box[0] <= mine[0] && box[2] >= mine[2])); };
      const stands = asked.pose !== "lies" && upright && !resting && !linked.has(id) && (asked.pose === "stands" || (note.w > 60 && room()));
      const said = notes.get(id)?.words, ready = this.kit.pictureUrls(note).map((url) => content.pictures.ready(url)).join(), key = JSON.stringify([part?.shape.key, flat?.reason, linked.has(id), stands, resting, part ? content.holdsOthers(part) : 0, this.level, ready, said?.box, note.w, note.h, note.fill, note.border, art ? 0 : note.angle, [o.shape, o.vectorPath, o.fillRule, o.svgContent, o.artwork, o.image, o.solidForm, o.opacity, o.borderStyle, o.effect, o.elevation, o.glow, o.text ? o.fontSize : 0]]);
      let body = this.known.get(key);
      if (!body) {
        const how = { linked: linked.has(id), stands, resting, asked };
        let made: Body | null = null;
        try { made = art || (!part && o.svgContent) ? yield* this.drawing(entry, how) : part ? this.solid(entry, how) : this.lying(entry, how); } catch (problem) { console.warn("[slatebox] a note is shown as its exact part:", problem); }
        body = made ?? (part ? asIs(part.shape) : undefined);
        yield;
      }
      if (body) { used.set(key, body); worn[i] = { ...place, body }; }
    }
    if (this.level < 2 && worn.reduce((sum, one) => sum + (one?.body.indices.length ?? 0) / 3, 0) > ALL) { yield* this.make(this.level + 1); return; }
    // What stands on something that gets up goes with it, on its front.
    entries.forEach(({ part, flat }, i) => { const under = content.parts.get((part ?? flat)?.restsOn ?? ""), on = under && content.index.get(`p:${under.id}`), mine = worn[i]; if (on !== undefined && worn[on]?.body.hinge && mine) { mine.on = on; mine.high = worn[on]!.body.seat * 0.96; } });
    this.known = used;
    this.worn = worn;
    yield* this.join();
    this.ready = true;
  }
  private keep(used: Map<string, Body>, key: string, make: () => Body): Body { const body = this.known.get(key) ?? used.get(key) ?? make(); used.set(key, body); return body; }

  /** Notes that are one part. */
  private together({ part }: Entry): Body {
    const { shape, thickness } = part!, x = (shape.min[0] + shape.max[0]) / 2, y = (shape.min[1] + shape.max[1]) / 2;
    if (this.pocketed(part!)) return asIs(shape);
    return formOf({ rings: ringsOfShape(shape).map((ring) => ring.map(([u, v]): P => [u - x, v - y])), tall: thickness, w: 2 * x, h: 2 * y, name: "", path: null, words: null, linked: true, holding: false, free: false, image: false, border: 0, picture: "none", asked: {}, glows: false, level: this.level }) ?? asIs(shape);
  }
  /** A hole that does not go through, or a cut below the top: only the exact part has it. */
  private pocketed({ shape: { normals, positions, max } }: NonNullable<Entry["part"]>): boolean { for (let i = 0; i * 3 < positions.length; i++) if (normals[4 * i + 2] > 120 && positions[3 * i + 2] < max[2] - 0.01) return true; return false; }

  private facts(entry: Entry, how: { linked: boolean; stands: boolean; asked: Facts["asked"] }, rings: P[][], tall: number): Facts {
    const note = entry.note!, o = note.options, d = this.path(note), path = d && d.length < 40000 ? this.read(d) : null, said = this.view.content.notes.get(note.id)?.words, base = { path, w: note.w, h: note.h, rings };
    const lines = Boolean(note.border) && linesInside(base).length > 0;
    return {
      ...base, tall, name: String(o.shape ?? o.vectorPath ?? "").toLowerCase(), words: said ? { x: said.box.x + said.box.w / 2 - note.w / 2, y: note.h / 2 - said.box.y - said.box.h / 2, w: said.box.w + 6, h: said.box.h } : null,
      linked: how.linked, holding: entry.part ? this.view.content.holdsOthers(entry.part) : false, free: how.stands, image: Boolean(o.image), border: note.border && !dashOf(o) && !lines ? note.border.inside + note.border.outside : 0, picture: this.pictureOf(note, lines), asked: how.asked, glows: Boolean(o.glow), level: this.level,
    };
  }
  /** A filled note. */
  private solid(entry: Entry, how: Parameters<Bodies["facts"]>[1]): Body | null {
    const { part, note } = entry, { shape, thickness } = part!, angle = note!.angle * RAD, cos = Math.cos(angle), sin = Math.sin(angle), mx = note!.x + note!.w / 2 - entry.at[0], my = -(note!.y + note!.h / 2) - entry.at[1];
    if (this.pocketed(part!)) return { ...asIs(shape), picture: this.pictureOf(note!, false) };
    // Out of its turn: a tilted cylinder is a cylinder.
    const rings = ringsOfShape(shape).map((ring) => ring.map(([x, y]): P => { const u = x - mx, v = y - my; return [u * cos - v * sin, u * sin + v * cos]; }));
    return rings.length ? formOf(this.facts(entry, how, rings, thickness)) : null;
  }
  /** One the exact parts leave out: a photo, an outline with no fill, a pen stroke, an outline that crosses itself, words alone. */
  private lying(entry: Entry, how: Parameters<Bodies["facts"]>[1]): Body | null {
    const note = entry.note!, o = note.options, { w, h } = note, reason = entry.flat!.reason, paint = (pen: CanvasRenderingContext2D) => paintWhole(pen, { ...note, options: { ...o, glow: undefined, elevation: undefined, effect: undefined } }, this.view.content.pictures, this.kit);
    if (Number(o.opacity ?? 1) <= 0 || o.effect === "blur") return null;
    const shown = o.image || note.border || !/^(none|transparent)?$/.test(note.fill);
    if (!shown) return note.text.trim() ? wordsOnly(w, h, how.stands && Number(o.fontSize) >= 28) : null;
    // Ink that marks other things lies on them.
    if (o.ink?.tool === "highlighter" || Number(o.opacity ?? 1) < 0.6) return null;
    const thin = reason === "ink" || reason === "no_fill", wide = note.border ? note.border.inside + note.border.outside : 4;
    if (o.image || o.media) {
      const d = this.path(note), flat = d ? flatPath(this.read(d)).filter(({ points }) => points.length > 2) : [], all = boxOf(flat.flatMap(({ points }) => points)), box = this.kit.shapePathAt(this.kit.resolveShapePath(o.shape ?? "rectangle", o.vectorPath), w, h) ? [0, 0, w, h] : all;
      const rings = flat.length === 1 ? [flat[0].points.map(([x, y]): P => [((x - box[0]) / (box[2] - box[0]) - 0.5) * w, (0.5 - (y - box[1]) / (box[3] - box[1])) * h])] : [[[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]] as P[]];
      return formOf({ ...this.facts(entry, how, rings.map((ring) => (area(ring) < 0 ? ring.reverse() : ring)), 10), image: true, picture: "whole", border: 0 });
    }
    const rings = cutOut(paint, w, h, Math.ceil(wide) + 1, thin);
    if (!rings) return null;
    if (!thin) return formOf({ ...this.facts(entry, how, rings, Math.min(40, w, h)), path: null, picture: "whole", border: 0 });
    const made = formOf({ ...this.facts(entry, how, rings, Math.min(10, Math.max(2.5, wide * 1.4))), path: null, picture: "whole", border: 0, words: null, free: false, asked: { body: "slab", material: how.asked.material } });
    return made && { ...made, kind: "rib", seat: 0 };
  }

  /** A drawing: its pieces, its lines, and what neither of them is. */
  private *drawing(entry: Entry, { stands, resting, asked, linked }: Parameters<Bodies["facts"]>[1] & { resting: boolean }): Generator<void, Body | null> {
    const { content } = this.view, note = entry.note!, { w, h } = note, [url] = this.kit.pictureUrls(note).slice(-1), image = url && content.pictures.get(url);
    if (!image) return null;
    const all = content.entries.filter((each) => this.isArt(each) && each.note!.id === note.id), cos = Math.cos(note.angle * RAD), sin = Math.sin(note.angle * RAD), mx = note.x + w / 2, my = -(note.y + h / 2);
    const pieces = all.map(({ part, at }) => ringsOfShape(part!.shape).map((ring) => ring.map(([x, y]): P => { const u = x + at[0] - mx, v = y + at[1] - my; return [u * cos - v * sin, u * sin + v * cos]; }))).filter((rings) => rings.length && area(rings[0]) > 0);
    yield;
    const base = cutOut((pen) => pen.drawImage(image, 0, 0, w, h), w, h) ?? [];
    yield;
    let ribs: Rib[] = [];
    if (this.level < 2) { const text = decodeURIComponent(url.slice(url.indexOf(",") + 1)); if (text.length < 200_000 && /stroke/.test(text)) ribs = linesOf(new DOMParser().parseFromString(text, "image/svg+xml").documentElement, w, h, this.read); yield; }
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
    const vertices = sum((b) => b.positions.length / 3), triangles = sum((b) => b.indices.length), lines = sum((b) => b.edges.length / 9);
    const position = new Float32Array(vertices * 3), way = new Int8Array(vertices * 4), item = new Float32Array(vertices), pic = new Float32Array(vertices * 2), rim = new Float32Array(vertices * 2), index = new Uint32Array(triangles), a = new Float32Array(lines * 3), b = new Float32Array(lines * 3), out = new Float32Array(lines * 4);
    let v = 0, t = 0, e = 0, since = 0;
    for (let n = 0; n < this.worn.length; n++) {
      const one = this.worn[n];
      if (!one) continue;
      const { body, x, y, w, h, high } = one, turned = body.raw ? 0 : one.angle, c = Math.cos(turned), s = Math.sin(turned), mx = body.raw ? 0 : x, my = body.raw ? 0 : y, count = body.positions.length / 3, own = Math.cos(one.angle), side = Math.sin(one.angle);
      for (let i = 0; i < count; i++) {
        const p = body.positions[3 * i], q = body.positions[3 * i + 1], o = v + i, nx = body.normals[4 * i], ny = body.normals[4 * i + 1];
        position[3 * o] = p * c + q * s + mx; position[3 * o + 1] = q * c - p * s + my; position[3 * o + 2] = body.positions[3 * i + 2] + high;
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
        for (const [to, k] of [[a, 0], [b, 3]] as const) { to[3 * e] = E[i + k] * c + E[i + k + 1] * s + mx; to[3 * e + 1] = E[i + k + 1] * c - E[i + k] * s + my; to[3 * e + 2] = E[i + k + 2] + high; }
        out[4 * e] = E[i + 6] * c + E[i + 7] * s; out[4 * e + 1] = E[i + 7] * c - E[i + 6] * s; out[4 * e + 2] = E[i + 8]; out[4 * e + 3] = n;
      }
      v += count;
      if ((since += count) > 12000) { since = 0; yield; }
    }
    const from = scene.solid.geometry, lined = scene.edges.geometry;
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
    const strip = lined.clone() as BufferGeometry & { instanceCount: number }, S = kind(lined.attributes.a);
    strip.setAttribute("a", new S(a, 3)); strip.setAttribute("b", new S(b, 3)); strip.setAttribute("out4", new S(out, 4));
    strip.instanceCount = lines;
    scene.swap([scene.solid, scene.glass, scene.glassDepth], solids);
    scene.swap([scene.edges, scene.glassEdges, scene.border], strip);
    scene.moveItems();
  }

  // ─── What the stage asks ───────────────────────────────────────────

  /** Whether a note is drawn through its glass, or in it: such a slate has a second pass. */
  get glassy(): boolean { return this.worn.some((one) => one?.body.material === MATERIAL.glass); }
  /** For the shaders: how it gets up, and what it is made of. */
  numbers(i: number): number[] {
    const one = this.worn[i];
    if (!one) return [0, 0, 0, 0, 0, 0, 1];
    const { body, angle, x, y } = one.on < 0 ? one : this.carried(one), up = x * Math.sin(angle) + y * Math.cos(angle), along = x * Math.cos(angle) - y * Math.sin(angle);
    return [body.hinge, up + body.foot, body.shift, one.on < 0 ? body.bend : 0, angle, along + body.mid, one.body.material + (one.body.picture === "whole" ? 10 : 0)];
  }
  /** One that rides along swings about the foot of what carries it. */
  private carried(one: Worn): Worn { const { entries } = this.view.content, on = this.worn[one.on]!, a = entries[one.on].at, b = entries[this.worn.indexOf(one)].at; return { ...on, x: on.x + a[0] - b[0], y: on.y + a[1] - b[1] }; }
  rides = (i: number) => (this.worn[i]?.on ?? -1) >= 0;

  private dashes = new Map<string, string>();
  /** A line's dashes, as the canvas has them (Connector.lineDashArray), between its arrowheads; and how far each end goes in to reach a drum that has got up. */
  link(line: SolidLine, a: number, b: number): number[] {
    const dash = this.dashes.get(line.id), wide = Math.max(1, line.width), points = this.view.content.path(line), long = points.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) : 0), 0);
    const head = (at: P) => Math.max(0, ...line.heads.filter((each) => [points[0], points[points.length - 1]].every((end) => Math.hypot(each[0][0] - at[0], each[0][1] - at[1]) <= Math.hypot(each[0][0] - end[0], each[0][1] - end[1]))).map((each) => Math.hypot(each[0][0] - at[0], each[0][1] - at[1]))), from = head(points[0]);
    const into = (i: number, at: P): number[] => {
      const one = this.worn[i];
      if (!one?.body.bend) return [0, 0];
      const { at: [x, y] } = this.view.content.entries[i], dx = x + one.x - at[0], dy = y + one.y - at[1], far = Math.hypot(dx, dy), by = Math.max(0, far - from - one.body.bend) / (far || 1);
      return [dx * by, dy * by];
    };
    return [...(dash === "dashed" ? [wide * 4, wide * 3] : dash === "dotted" ? [0.1, wide * 2.5] : [0, 0]), from, from + long, ...into(a, points[0]), ...into(b, points[points.length - 1])];
  }

  /** The corners of a thing as it stands, from its place: `tall` is the share of its height it has. null: it has no body. */
  corners(i: number, tall: number): V3[] | null {
    const one = this.worn[i];
    if (!one || /piece|refused/.test(one.body.kind)) return one ? [] : null;
    const { min, max, raw } = one.body, [hinge, foot, shift, , angle] = this.numbers(i), k = Math.min(1, tall), cos = Math.cos(hinge * k), sin = Math.sin(hinge * k), ux = Math.sin(angle), uy = Math.cos(angle), c = raw ? 1 : Math.cos(one.angle), s = raw ? 0 : Math.sin(one.angle), out: V3[] = [];
    for (const u of [min[0], max[0]]) for (const v of [min[1], max[1]]) for (const z of [0, max[2]]) {
      const x = u * c + v * s + (raw ? 0 : one.x), y = v * c - u * s + (raw ? 0 : one.y), h = (z + one.high) * tall;
      if (!hinge) { out.push([x, y, h]); continue; }
      const t = x * ux + y * uy, r = t - foot, to = r * cos - h * sin + foot + shift * k;
      out.push([x + ux * (to - t), y + uy * (to - t), r * sin + h * cos]);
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
    const { content } = this.view, { entries, pictures } = content, fonts = content["fonts"], todo = content.toDraw(size), whole = new Map<number, Worn>();
    this.worn.forEach((one, i) => { if (one?.body.picture === "whole") whole.set(i, one); });
    const keys = new Set([...whole.keys(), ...this.worn.flatMap((one, i) => (one?.body.kind === "refused" ? i : []))].map((i) => entries[i].key)), fills = todo.fills.filter(({ key }) => !keys.has(key)), stickers: ToDraw["stickers"] = todo.stickers.filter(({ key }) => !keys.has(key)).map((each) => {
      const one = this.worn[each.sticker.item];
      return one && each.sticker.kind === "words" ? { ...each, sticker: { ...each.sticker, z: one.body.seat + one.high } } : each;
    });
    const front: ToDraw["stickers"] = [];
    for (const [i, one] of whole) {
      const entry = entries[i], note = entry.note!, pad = spillOf(note), w = note.w + 2 * pad, h = note.h + 2 * pad, loaded = this.kit.pictureUrls(note).map((url) => { pictures.get(url); return pictures.ready(url); }).join(), at = { item: i, x: one.x, y: one.y, w, h, angle: note.angle };
      fills.push({ key: entry.key, mark: `whole${fonts}${loaded}${content.notes.get(note.id)?.source}`, w, h, scale: size(entry, i, note.w + note.h), paint: (pen) => { pen.translate(pad, pad); paintWhole(pen, note, pictures, this.kit); } });
      front.push({ key: entry.key, from: "fills", sticker: { ...at, z: one.body.max[2] + one.high, kind: "cover" as never } });
    }
    this.worn.forEach((one, i) => {
      if (one?.body.material !== MATERIAL.glow || this.level > 1) return;
      const entry = entries[i], note = entry.note!, pad = haloOf(note) * 1.6, w = note.w + 2 * pad, h = note.h + 2 * pad, key = `${entry.key}\nhalo`, color = String(note.options.glow?.color ?? (note.fill.startsWith("#") ? note.fill.slice(0, 7) : "#ffffff"));
      fills.push({ key, mark: `${color}${content.notes.get(note.id)?.source}`, w, h, scale: size(entry, i, w + h) * 0.5, paint: (pen) => { pen.translate(pad, pad); paintHalo(pen, note, pictures, this.kit, color); } });
      front.push({ key, from: "fills", sticker: { item: i, x: one.x, y: one.y, z: 0, w, h, angle: note.angle, kind: "halo" as never } });
    });
    return { words: todo.words, fills, stickers: [...front, ...stickers] };
  }
  /** Where on the sheet of fills a note's own box is. */
  uv(i: number, slot: { x: number; y: number; w: number; h: number }): number[] {
    const one = this.worn[i], [x, y, w, h] = this.view.content.uv(slot);
    if (one?.body.picture !== "whole") return [x, y, w, h];
    const pad = spillOf(this.view.content.entries[i].note!), sw = one.w + 2 * pad, sh = one.h + 2 * pad;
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
