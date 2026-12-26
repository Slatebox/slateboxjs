/**
 * Presenting in 3D: what the view (view.ts) does only when `presenting` is set. A slate lies flat, exactly as in 2D;
 * light comes down on it, its notes rise and the camera leans over them. It is a file of its own, fetched by the first
 * view that presents, so that opening 3D to edit costs nothing more. It imports only types from the rest of the view and
 * is handed what it uses (Kit), or the two files would have to share a third.
 *
 * While something moves, the graphics card does the moving: each note's numbers were sent once, at the press, as where
 * they were, how fast, where they go and when (stage/windows.ts), and the shaders work out the rest from the time.
 */
import type { BufferGeometry, CanvasTexture, DataTexture, Mesh, ShaderMaterial } from "three";
import type { Margins, SolidCast, SolidShot, ViewBox } from "../types";
import type { Atlas } from "./atlas";
import type { CameraState, V3 } from "./camera";
import type { Entry, ToDraw } from "./content";
import type { View } from "./view";
import type { Bodies, Worn } from "./solid-bodies";
import type { Scenes } from "./solid-scenes";
import { Cast, type Role } from "./stage/cast";
import { frameFor } from "./stage/frame";
import { GLOW, LINE_TEXELS, NOTE_TEXELS, STAGE_FLOOR, STAGE_WORDS, stageAnswers, stageUnder } from "./stage/glsl";
import { LOOK_AT, LOOK_SIZE, lookFor, numbersOf } from "./stage/looks";
import { dataUrl, still } from "./stage/still";
import { back, backSpeed, HOPS, LENGTH, pace, rate, REACHED, STAGGER, Tracks, WAITING_LIGHT, WINDOWS, type Feel, type Kind, type Moving } from "./stage/windows";

/** What the view hands over (KIT in view.ts). */
export type Kit = typeof import("./view").KIT;

/** The same material with other shaders. */
const like = (from: ShaderMaterial, vertexShader: string, fragmentShader: string): ShaderMaterial => Object.assign(from.clone(), { uniforms: from.uniforms, vertexShader, fragmentShader });

/** The least height a note keeps, as a share of its own: a flat one still lies on what holds it, not in it. */
const LEAST = 2e-3;
/** three's DoubleSide: this file takes nothing from three but its types, or it would hold a second copy. */
const BOTH_SIDES = 2;
/** The pool of light against the box of the lit notes, and how high up a note its lines meet it: lower down the note itself would hide their ends. */
const WIDE = 1.7, MEET = 0.7;
/** The longest prepare() waits for pictures and fonts: after that a step has stayed flat anyway. */
const WAIT_MS = 4000;
/** Work out of sight comes in slices this long, so that whatever plays meanwhile goes on evenly. */
const SLICE_MS = 9;
/** Frames this slow, so many in a row, and the picture is made coarser once things are still; slow after that too, and the talk stays flat. */
const SLOW = { frames: 10, ms: 33, drawn: 50 };
const FOREVER = 1e7, RAD = Math.PI / 180;

/** The numbers that are the same for the whole picture, in the order they are kept in; the look's come after them. */
const N = { x: 0, y: 1, half: 2, turn: 3, tilt: 4, lens: 5, spread: 6, shadow: 7, room: 8, pool: 9, px: 10, py: 11, prx: 12, pry: 13, from: 14, off: 15, rise: 16, look: 17 } as const;
const WHOLE = N.look + LOOK_SIZE;
/** Room for the numbers of ./solid-scenes.ts, and what asks for that file: a view from behind, from near the floor or from below, a light or a space of its own. */
const MORE = 15, free = (to: SolidShot) => Boolean(to.light || to.space) || (to.tilt ?? 0) > 50 || Math.cos((to.turn ?? 0) * RAD) < 0.05;
const WINDOW_OF: Moving[] = ["travel", "travel", "travel", "angle", "angle", "angle", "angle", "shadow", "room", "pool", "pool", "pool", "pool", "pool", "shadow", "shadow", "height"];
/** To a note: its foot, its height, its light and how much of it is seen; to a line: how far the light has run and how strong it is. */
const NOTE = 4, LINK = 2;

/** Words, pictures and their places, drawn for one view of the slate. There are two, so that the next step is drawn while this one shows. */
interface Sheets { words: Atlas; fills: Atlas; wordsMap: CanvasTexture | null; fillsMap: CanvasTexture | null; places: BufferGeometry | null; key: string; /** Pixels to a unit in the flat picture it begins or ends with. */ px?: number }
/** Where everything stands with a cast: a foot and a height for each note at full height, and what it says of each. */
interface Standing { role: Role; foot: number; tall: number }

export class Stage {
  readonly whole = new Tracks(WHOLE + MORE);
  readonly order = { N, LOOK_AT, WHOLE };
  notes = new Tracks(0); private links = new Tracks(0);
  /** By note: when a link's light wakes it (0: it does not) and how long that takes. By line: the way the light runs. */
  private wakes = new Float64Array(0); private wakeLong = new Float64Array(0); private ways: number[] = [];
  private notesTable: DataTexture | null = null; private linksTable: DataTexture | null = null;
  private readonly glow: Mesh; private readonly under: Mesh;
  /** On screen, and for the next step; `on` is the one being drawn. */
  private front: Sheets; private back: Sheets; private on: Sheets;

  goal: CameraState; cast = new Cast(); private wanted: SolidCast | null = null;
  moving: { start: number; ms: number; feel?: Feel; /** The share of its time that has gone. */ gone: number; done: () => void; /** The page's own: how long it has been on its way, in ms. */ clock?: () => number } | null = null;
  /** How far the picture is pulled back in the middle of the move, as a share of its size. */
  swoop = 0;
  /** Laid on the camera by a page that plays by a clock: degrees round and up, and how much nearer. No part of any move. */
  sway?: () => readonly number[];
  private timed = false;
  clock = FOREVER; private last = 0; private shots = 0; opened = false; lookName: string | undefined;
  private readonly keeping: InstanceType<Kit["Pace"]>; private tired = 0; private measured = false; compiled = false; private queue: Promise<unknown> = Promise.resolve(); private counted = 0;
  private reach = { min: [0, 0, 0] as V3, max: [1, 1, 1] as V3 };

  constructor(readonly view: View, readonly kit: Kit) {
    const { scene, content } = view, { u } = scene;
    this.goal = { ...view.camera };
    this.keeping = new kit.Pace(SLOW.frames);
    const answers = stageAnswers(kit.ROW), numbers = {
      uNotes: { value: null }, uLinks: { value: null }, uT: { value: FOREVER }, uSpread: { value: 0 }, uRoom: { value: 0 }, uDim: { value: [1, 1, 1] }, uKey3: { value: [0, 0, 1] }, uPool: { value: [0, 0, 1, 1] }, uPoolOn: { value: 0 },
      uBack: { value: 0 }, uRimColor: { value: [1, 1, 1] }, uLineColor: { value: [1, 1, 1] }, uDrawn: { value: 0 }, uFire: { value: [1, 1, 1] }, uWordLight: { value: 0 }, uAdded: { value: 0 }, uGlow: { value: 0 }, uWide: { value: 7 },
      uFloorDim: { value: [1, 1, 1] }, uFloorPool: { value: [1, 1, 1] }, uGround: { value: [1, 1, 1] },
    };
    // Before the first frame: its own answers in every shader, and the numbers they need.
    Object.assign(u, numbers);
    for (const { material, customDepthMaterial } of scene.scene.children as Mesh[]) for (const each of [material, customDepthMaterial] as ShaderMaterial[]) if (each) {
      each.vertexShader = each.vertexShader.replace(kit.EVERYDAY.vertex, answers.vertex);
      each.fragmentShader = each.fragmentShader.replace(kit.EVERYDAY.fragment, answers.fragment);
      Object.assign(each.uniforms, numbers);
    }
    const floor = scene.floor.material as ShaderMaterial, line = scene.glassLines.material as ShaderMaterial;
    floor.vertexShader = STAGE_FLOOR.vertex(floor.vertexShader);
    floor.fragmentShader = STAGE_FLOOR.fragment(floor.fragmentShader);
    for (const mesh of [scene.stickers, scene.glassStickers]) {
      const words = mesh.material as ShaderMaterial;
      words.vertexShader = STAGE_WORDS.vertex(words.vertexShader, kit.SHADOW_V);
      words.fragmentShader = STAGE_WORDS.fragment(words.fragmentShader, kit.SHADOW_F);
      // The lamp's numbers are the floor's.
      words.uniforms = { ...floor.uniforms, ...words.uniforms };
      words.lights = mesh.receiveShadow = true;
    }
    const hem = scene.hem.material as ShaderMaterial, under = like(hem, stageUnder(hem.vertexShader), hem.fragmentShader);
    under.side = BOTH_SIDES;
    this.under = scene.mesh(under, 2);
    this.glow = scene.mesh(like(line, GLOW.vertex(line.vertexShader), answers.fragment + GLOW.fragment), 4.6);
    // A look's numbers that never change here; what lies in shadow keeps a little blue.
    u.uShade.value.set(0.03, 0.045, 0.1);
    scene.sun.castShadow = true;
    scene.sun.shadow.blurSamples = 14;
    const { Atlas } = kit, phone = view.options.phone;
    this.front = { words: content.words, fills: content.fills, wordsMap: null, fillsMap: null, places: null, key: "" };
    this.back = { words: new Atlas(2048, phone ? 768 : 1024), fills: new Atlas(2048, 1024), wordsMap: null, fillsMap: null, places: null, key: "" };
    this.on = this.front;
    // On the page, unseen: words on a canvas are as heavy as the page's own only where the page's rules for type reach it.
    for (const { canvas } of [content.words, this.back.words]) { canvas.style.display = "none"; view.root.append(canvas); }
    view.back.style.display = "none";
    // What its notes are made into is a file of its own, for a page that only ever shows a talk flat.
    this.file = import("./solid-bodies").then(({ Bodies }) => { if (!view.gone) { this.bodies = new Bodies(view, kit); this.overGlass(); if (view.filled) void this.dressed(); } });
    this.file.catch(() => { view.problem("load_failed"); this.tell(false); });
    if (view.filled) this.changed();
  }
  bodies: Bodies | null = null;
  /** Words on a note of glass come after the glass, which would lie over them: from its first rise on they are drawn with what one sees through. */
  private overGlass() {
    const { stickers, glassStickers } = this.view.scene, first = "if (!passes(color.a)";
    for (const { material } of [stickers, glassStickers] as unknown as Array<{ material: { vertexShader: string } }>) material.vertexShader = material.vertexShader.replace(first, () => `if (mod(gMore.z, 10.) == 3.) color.a -= .02 * smoothstep(.01, .09, where.w);\n  ${first}`);
  }
  /** Scenes the camera is free in, once a shot has asked for one. Without the file a shot is what it was before there were any. */
  more: Scenes | null = null; private asked = false; private coming: Promise<Scenes | null> | null = null;
  scenes(): Promise<Scenes | null> { return (this.coming ??= this.file.then(() => import("./solid-scenes")).then(({ Scenes }) => (this.view.gone ? null : new Scenes(this).begin()), () => null).then((more) => { this.asked = true; return more; })); }
  private readonly file: Promise<void>;
  /** All of its notes' bodies now, for a shot nobody prepared. */
  private dress() { if (this.view.filled && this.bodies && !this.bodies.ready) for (const turn of this.bodies.make()) void turn; }
  private dressing: Promise<boolean> | null = null;
  /** The same a few at a time, so that whatever plays meanwhile goes on evenly. It begins with the first build. */
  private dressed(): Promise<boolean> {
    const { view, bodies } = this, work = async () => {
      while (bodies && !bodies.ready) {
        bodies.ask();
        await this.pictures();
        const now = this.counted;
        let until = 0;
        for (const turn of bodies.make()) { void turn; if (performance.now() < until) continue; await this.moment(); if (view.gone || view.dead) return false; if (now !== this.counted || bodies.ready) break; until = performance.now() + SLICE_MS; }
      }
      return Boolean(bodies);
    };
    return (this.dressing ??= work().finally(() => { this.dressing = null; }));
  }
  /** Until they are here, but not for ever. */
  private pictures = () => Promise.race([Promise.all([this.view.content.pictures.settled(), document.fonts?.ready]), new Promise((done) => setTimeout(done, WAIT_MS))]);

  // ─── Where everything stands ───────────────────────────────────────

  /** The notes of a thing, then of what it stands on, down to the floor. */
  private chain(i: number): string[][] {
    const { entries } = this.view.content, out: string[][] = [];
    for (let at = i; at >= 0 && out.length < 50; at = this.ground(at)) { const { part, flat } = entries[at]; if (part || flat) out.push(part ? part.noteIds : [flat!.noteId]); }
    return out.length ? out : [[""]];
  }

  /** What a thing stands on, by its place in the list; -1: the floor. */
  private ground(i: number): number {
    const { entries, index } = this.view.content, { part, flat } = entries[i];
    return this.bodies?.under(i)?.on ?? index.get(`p:${(part ?? flat)?.restsOn}`) ?? -1;
  }

  /** Every note's place with a cast, at a rise. */
  private stand(cast: Cast, rise: number): Standing[] {
    const { entries, parts, index } = this.view.content, out: Standing[] = [], found = new Map<number, Standing>();
    const at = (i: number, depth = 0): Standing => {
      const known = found.get(i);
      if (known) return known;
      const entry = entries[i], { part, flat } = entry, role = cast.role(this.chain(i)); let tall = LEAST + (1 - LEAST) * role.tall * (cast.to.exact ? 1 : role.seen) * rise;
      const under = parts.get((part ? part.restsOn : flat?.restsOn) ?? ""), sits = this.bodies?.under(i) ?? (under && { on: index.get(`p:${under.id}`) ?? -1, high: under.thickness });
      let foot = entry.at[2] * (LEAST + (1 - LEAST) * rise);
      // What is on the front of a thing that gets up does so just as far, or it is left inside it.
      if (sits && sits.on >= 0 && depth < 50) { const below = at(sits.on, depth + 1), rides = this.bodies?.rides(i); foot = below.foot - below.role.up * rise + (rides ? 0 : sits.high * below.tall); if (rides && below.role.seen) tall = below.tall; }
      const stands = { role, tall, foot: foot + role.up * rise + (this.bodies?.lift(i, rise) ?? 0) };
      found.set(i, stands);
      return stands;
    };
    for (let i = 0; i < entries.length; i++) out.push(at(i));
    return out;
  }

  private shift = (entry: Entry): V3 => this.view.content.moves.get(entry.layer) ?? [0, 0, 0];

  /** Words alone, standing up: they lean to the side they are read from. */
  leans = ({ body, on }: Worn) => body.kind === "title" && body.hinge > 0 && on < 0;
  /** The corners asked for are for a look from behind. */
  private behind = false;
  /** The corners of notes as they will stand with a cast. */
  private corners(cast: Cast, { rise, spread }: { rise: number; spread: number }, ids?: Set<string>): V3[] {
    const { content } = this.view, out: V3[] = [], all = this.stand(cast, rise);
    content.entries.forEach((entry, i) => {
      if (entry.key.startsWith("l:") || !all[i].role.seen || (ids && !(entry.part ? entry.part.noteIds : [entry.flat!.noteId]).some((id) => ids.has(id)))) return;
      const { min, max } = content.boxOf(entry), [dx, dy, dz] = this.shift(entry), { foot, tall } = all[i];
      const one = this.behind && this.bodies?.worn[i], round = one && this.leans(one) ? this.bodies!.numbers(i) : undefined;
      if (round) { round[1] = -round[1] - (one as Worn).h; round[4] += Math.PI; }
      const own = this.bodies?.corners(i, tall, round) ?? [min[0], max[0]].flatMap((a) => [min[1], max[1]].flatMap((b) => [min[2], max[2]].map((c): V3 => [a, b, c * tall])));
      for (const [a, b, c] of own) out.push([entry.at[0] + a + dx * spread, entry.at[1] + b + dy * spread, foot + c + dz * spread]);
    });
    return out;
  }

  /** The middle of a note's top now, for tests and for whoever puts something on it. */
  topOf(key: string): V3 | null {
    const { content } = this.view, i = content.index.get(key), entry = content.entries[i ?? -1];
    if (i === undefined || !entry) return null;
    const [dx, dy, dz] = this.shift(entry), spread = this.number(N.spread), { min, max } = content.boxOf(entry), t = this.clock, tall = this.notes.at(NOTE * i + 1, t), [x, y, z] = this.bodies?.top(i, tall) ?? [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, max[2] * tall];
    return [entry.at[0] + x + dx * spread, entry.at[1] + y + dy * spread, this.notes.at(NOTE * i, t) + z + dz * spread];
  }
  /** What a note is now, as the shaders have it: its foot, the share of its height, its light, and how much of it is seen. */
  noteNow(key: string) {
    const i = this.view.content.index.get(key) ?? 0, t = this.clock, at = (k: number) => this.notes.at(NOTE * i + k, t);
    return { foot: at(0), tall: at(1), light: this.lightAt(i, t), seen: at(3) };
  }
  /** What a line is now: its two heights (layers together), its light, how much of it is seen, how far the light has run along it, which way, and how strong it is. */
  linkNow(id: string) {
    const i = this.view.content.lines.findIndex((line) => line.id === id), t = this.clock, { a, b, over } = this.joins[i], at = (n: number, k: number) => (n < 0 ? 0 : this.notes.at(NOTE * n + k, t));
    return { from: at(a, 0) + over[0] * at(a, 1), to: at(b, 0) + over[1] * at(b, 1), light: Math.min(...[a, b].map((n) => (n < 0 ? 1 : this.lightAt(n, t)))), seen: (a < 0 ? 1 : at(a, 3)) * (b < 0 ? 1 : at(b, 3)), run: this.links.at(LINK * i, t), glow: this.links.at(LINK * i + 1, t), way: this.ways[i] };
  }
  /** By line: its two notes, and its heights over them. */
  private joins: Array<{ a: number; b: number; over: number[]; drawn: number[] }> = [];

  private lightAt(i: number, t: number) { const own = this.notes.at(NOTE * i + 2, t); return own + (1 - own) * this.woken(i, t); }
  private wake = new Tracks(1);
  private woken(i: number, t: number, how: "at" | "speedAt" = "at") { if (!this.wakes[i]) return 0; this.wake.go(0, 0, 0, 1, this.wakes[i], this.wakes[i] + this.wakeLong[i]); return this.wake[how](0, t); }

  private number = (i: number) => this.whole.at(i, this.clock);

  // ─── A shot ────────────────────────────────────────────────────────

  stateOf = (to: SolidShot): CameraState => { const at = { ...this.kit.FLAT, ...this.kit.lookAt(to.frame, this.view.screen), ...this.kit.angleOf(to), ...(to.shadow === false && { share: 0 }) }; return this.more?.state(to, at) ?? at; };
  private flatOf = (at: CameraState): CameraState => ({ ...at, turn: 0, tilt: 0, lens: 0, rise: 0, light: 0, spread: 0 });
  private calm = () => Boolean(this.view.options.presenting?.calm);
  private keyOf = (to: SolidShot, cast: SolidCast) => JSON.stringify([this.counted, to.frame, to.tilt ?? 0, to.lens ?? 0, to.spread ?? 0, to.rise ?? 1, cast.up, cast.hidden, cast.quiet, this.view.screen, this.more && to.turn]);

  setCast(to: SolidCast) { this.wanted = { ...to }; }

  shot(to: SolidShot, how: { ms?: number; feel?: Feel; clock?: () => number; sway?: () => readonly number[] } = {}): Promise<void> {
    const { view } = this, turn = ++this.shots;
    if (view.gone || view.dead) return Promise.resolve();
    // There is nothing to see before the first build.
    if (!view.filled || !this.bodies) return this.ready().then((there) => (there && turn === this.shots ? this.shot(to, how) : undefined));
    if (free(to) && !this.asked) return this.scenes().then(() => (turn === this.shots ? this.shot(to, how) : undefined));
    this.dress();
    const at = this.stateOf(to), first = !this.opened, kind: Kind = at.rise <= 0 ? "settle" : this.goal.rise <= 0 || first ? "lift" : "move", ms = this.calm() ? 0 : how.ms ?? LENGTH[kind];
    const cast = this.wanted ? new Cast(this.wanted) : this.cast, before = first ? this.flatOf(at) : this.goal;
    this.wanted = null;
    const was = this.moving, { whole } = this, { feel } = how;
    if (this.swoop && was) {
      // What a swoop has put on is a part of where the picture is now, and of how fast it goes.
      const i = N.half, t = this.clock, half = whole.at(i, t), speed = whole.speedAt(i, t), [much, fast] = this.far();
      whole.a[i] = whole.b[i] = half * much; whole.v[i] = speed * much + half * fast; whole.from[i] = t; whole.long[i] = 1;
    }
    this.swoop = 0;
    this.moving?.done();
    this.moving = null;
    this.lookName = to.look;
    this.sway = how.sway;
    this.timed = Boolean(how.clock);
    // The first one sets out from its own frame, flat.
    if (first) { this.goal = before; this.seat(before, new Cast()); }
    const key = this.keyOf(to, cast.to);
    if (this.back.key === key) [this.front, this.back] = [this.back, this.front];
    else if (this.front.key !== key) this.paint(this.front, key, [at, ...(first ? [] : [this.now()])], cast);
    this.show(this.front);
    this.opened = true;
    this.cast = cast;
    this.goal = at;
    if (ms <= 0) this.seat(at, cast); else {
      // Each feel runs its clock in its own way: what is on its way goes on as fast as it is seen to go.
      const all = [whole, this.notes, this.links, this.wake], s = view.camera;
      for (const track of all) track.pace = was ? rate(was.feel, was.gone) / rate(feel, 0) : 1;
      this.set(at, cast, kind, ms, before);
      for (const track of all) track.pace = 1;
      if (feel === "swoop" && kind !== "settle") this.swoop = 0.35 * Math.min(1, Math.abs(Math.log2(at.half / s.half)) + (0.6 * Math.hypot(at.x - s.x, at.y - s.y)) / s.half + (Math.abs(whole.b[N.turn] - s.turn) + Math.abs(at.tilt - s.tilt)) / 120);
    }
    this.measureReach();
    // The page never shows the view before it is drawn.
    const going = ms <= 0 ? Promise.resolve() : new Promise<void>((done) => { this.moving = { start: 0, ms, feel, gone: 0, done, clock: how.clock }; });
    this.clock = ms <= 0 ? FOREVER : 0;
    this.draw(this.last || performance.now());
    view.root.style.visibility = "";
    return going;
  }

  /** What the swoop does to the size of the picture now, and how fast it changes that. */
  private far(): [much: number, fast: number] { const { moving, swoop } = this, long = 0.8 * (moving?.ms ?? 0), u = long ? this.clock / long : 1; return [1 + swoop * back(u), (swoop * backSpeed(u)) / Math.max(1, long)]; }

  /** Everything where it belongs, at once. */
  private seat(at: CameraState, cast: Cast) { this.set(at, cast, "move", 0, at); this.clock = FOREVER; }

  /** The numbers that are the same for the whole picture. */
  private wholeOf(at: CameraState, cast: Cast): number[] {
    const { kit, view } = this, { to } = cast, on = at.rise > 0 ? 1 : 0, highest = Math.max(0, ...Object.values(to.up ?? {}).filter(Number.isFinite)), held = highest >= 60, singled = Boolean(to.lit?.length);
    const lit = this.corners(cast, { rise: 0, spread: at.spread }, singled ? new Set(to.lit) : undefined), box = lit.length ? lit : [[at.x - at.half, at.y - at.half, 0], [at.x + at.half, at.y + at.half, 0]] as V3[];
    const [x, x2, y, y2] = [0, 1].flatMap((i) => [Math.min(...box.map((p) => p[i])), Math.max(...box.map((p) => p[i]))]), least = at.half * 0.35;
    const [from, off] = at.spread > 0 ? [120, 24] : held ? [98, 33] : to.hops?.length ? [128, 34] : [135, 30], look = lookFor(this.lookName, view.content.dark, { singled, held }), { share = look.share } = at;
    // The pool goes on from where it is when the light goes out, and so does the look.
    const lights = on ? [(x + x2) / 2, (y + y2) / 2, Math.max(least, ((x2 - x) / 2) * WIDE + 40), Math.max(least, ((y2 - y) / 2) * WIDE + 40), from, off] : [N.px, N.py, N.prx, N.pry, N.from, N.off].map((i) => this.whole.b[i] || 1);
    const all = [at.x, at.y, at.half, kit.nearestTurn(this.opened ? this.number(N.turn) : at.turn, at.turn), at.tilt, at.lens, at.spread, on, on, on, ...lights, at.rise, ...(on || !this.whole.b[N.look] ? numbersOf({ ...look, share }) : Array.from(this.whole.b.subarray(N.look, WHOLE)))];
    this.more?.whole(all, at, look);
    return all;
  }

  /** Sends everything on its way to a state and a cast. With no time it is there. */
  set(at: CameraState, cast: Cast, kind: Kind, ms: number, before: CameraState) {
    const { content } = this.view, { entries } = content, windows = WINDOWS[kind], t = this.clock, whole = this.wholeOf(at, cast), now = ms <= 0;
    // A long way in is one swoop with the lift: the travel does not wait for the light.
    const far = kind === "lift" && Math.max(Math.abs(Math.log2(at.half / before.half)), Math.hypot(at.x - before.x, at.y - before.y) / before.half) > 0.3;
    // The last step's shadows do not come back for a moment on the way up to a step without any.
    const bare = at.share === 0 && !this.number(N.shadow);
    // By a clock any second is the same however it is come to: the light on the way up is this step's from the start, not where the last one left it.
    const dark = this.timed && kind === "lift" && !this.number(N.pool) && !this.number(N.shadow), shone = (i: number) => (i >= N.px && i <= N.off) || (i >= N.look && i < WHOLE && i !== N.look + LOOK_AT.share);
    whole.forEach((goal, i) => {
      const what = WINDOW_OF[i] ?? this.more?.window(i) ?? "room", [from, to] = what === "travel" && far ? [0, windows.travel[1]] : windows[what];
      if (now || (bare && i === N.look + LOOK_AT.share) || (dark && shone(i))) this.whole.set(i, goal); else this.whole.bend(i, t, goal, from * ms, to * ms);
    });
    if (now) this.whole.set(N.turn, ((at.turn % 360) + 360) % 360);

    const all = this.stand(cast, at.rise), lit = entries.map((_, i) => i).filter((i) => !entries[i].key.startsWith("l:") && all[i].role.seen && !all[i].role.dim), span = [0, 1].map((k) => lit.reduce((sum, i) => sum + entries[i].at[k], 0) / Math.max(1, lit.length));
    const reach = Math.max(1, ...entries.map(({ at: p }) => Math.hypot(p[0] - span[0], p[1] - span[1])));
    // What holds others keeps their time, or they would sink into it. Heights that are numbers all keep one time.
    const { exact } = cast.to, roots = entries.map((_, i) => (exact ? "" : this.chain(i).at(-1)!.join("\n"))), holding = new Set(entries.map((_, i) => this.ground(i))), holds = (i: number) => exact || holding.has(i) || this.bodies?.rides(i);
    const wait = (i: number) => (cast.to.lit && all[i].role.dim && kind === "lift" ? STAGGER * Math.min(1, Math.hypot(entries[i].at[0] - span[0], entries[i].at[1] - span[1]) / reach) : 0);
    const rootWait = new Map<string, number>(), rootMoves = new Set<string>();
    entries.forEach((_, i) => {
      rootWait.set(roots[i], Math.min(rootWait.get(roots[i]) ?? Infinity, wait(i)));
      if (!now && (this.notes.speedAt(NOTE * i, t) || (holds(i) && this.notes.speedAt(NOTE * i + 1, t)))) rootMoves.add(roots[i]);
    });

    const { hopOf, reached, long } = this.hops(cast.to, ms * (windows.links[1] - windows.links[0])), hopStart = ms * windows.links[0];
    const wakes = new Float64Array(entries.length), wakeLong = new Float64Array(entries.length), span2 = (what: Moving, late = 0) => [windows[what][0] * ms + late, windows[what][1] * ms + late * 0.5] as const;
    const lights = entries.map((entry, i) => {
      if (entry.key.startsWith("l:")) return 0;
      const { role } = all[i], hop = Math.min(...(entry.part?.noteIds ?? [entry.flat!.noteId]).map((id) => reached.get(id) ?? Infinity));
      if (role.dim || now || at.rise <= 0 || !Number.isFinite(hop) || (before.rise > 0 && this.lightAt(i, t) > 0.9)) return 1 - role.dim;
      wakes[i] = hopStart + (hop + REACHED) * long; wakeLong[i] = Math.max(120, long * 0.7);
      return WAITING_LIGHT;
    });
    const go = (track: Tracks, k: number, value: number, speed: number, goal: number, from: number, to: number) => { if (now) track.set(k, goal); else track.go(k, value, speed, goal, from, to); };
    entries.forEach((_, i) => {
      const o = NOTE * i, held = rootMoves.has(roots[i]), root = held ? [0, windows.height[1] * ms] : span2("height", rootWait.get(roots[i])), own = holds(i) ? root : span2("height", wait(i));
      const value = this.lightAt(i, t), speed = this.notes.speedAt(o + 2, t) * (1 - this.woken(i, t)) + (1 - this.notes.at(o + 2, t)) * this.woken(i, t, "speedAt");
      go(this.notes, o, this.notes.at(o, t), this.notes.speedAt(o, t), all[i].foot, root[0], root[1]);
      go(this.notes, o + 1, this.notes.at(o + 1, t), this.notes.speedAt(o + 1, t), all[i].tall, own[0], own[1]);
      go(this.notes, o + 2, value, speed, lights[i], ...span2("notes"));
      go(this.notes, o + 3, this.notes.at(o + 3, t), 0, all[i].role.seen, ...span2("notes"));
    });
    this.wakes = wakes;
    this.wakeLong = wakeLong;

    content.lines.forEach(({ id }, i) => {
      const o = LINK * i, hop = at.rise > 0 ? hopOf.get(id) : undefined, run = this.links.at(o, t), glow = this.links.at(o + 1, t);
      if (!hop) { go(this.links, o, run, 0, this.links.b[o], 0, 0.3 * ms); go(this.links, o + 1, glow, this.links.speedAt(o + 1, t), 0, 0, 0.3 * ms); return; }
      const from = hopStart + hop.at * long, fresh = glow < 0.02;
      if (fresh) this.ways[i] = hop.way;
      go(this.links, o, fresh ? 0 : run, fresh ? 0 : this.links.speedAt(o, t), 1, from, from + long);
      go(this.links, o + 1, fresh ? 0 : glow, fresh ? 0 : this.links.speedAt(o + 1, t), 1, from, from + long * 0.35);
    });
    this.send();
  }

  /** Which hop each link is in, which way the light runs, and in which hop it reaches a note. */
  private hops({ hops = [] }: SolidCast, ms: number) {
    const { ends } = this.view.content, count = Math.max(1, Math.min(HOPS, hops.length)), hopOf = new Map<string, { at: number; way: number }>(), reached = new Map<string, number>(), been = new Set<string>();
    hops.forEach((ids, n) => {
      const at = Math.min(n, HOPS - 1), next: string[] = [];
      for (const said of ids) {
        const back = said.startsWith("<") && !ends.has(said), id = back ? said.slice(1) : said, end = ends.get(id);
        if (!end) continue;
        const way = back || (been.has(end.to) && !been.has(end.from)) ? -1 : 1, [from, to] = way > 0 ? [end.from, end.to] : [end.to, end.from];
        hopOf.set(id, { at, way });
        been.add(from);
        if (!been.has(to)) { reached.set(to, at); next.push(to); }
      }
      next.forEach((id) => been.add(id));
    });
    return { hopOf, reached, long: ms / count };
  }

  /** The notes' and lines' numbers, to the graphics card: once at a press, a few thousand bytes. */
  send() {
    if (this.bodies) this.bodies.px = this.on.px ?? 1;
    const { view, kit, notes, links } = this, { content, scene } = view, { entries, index } = content, rows = (count: number) => Math.max(1, Math.ceil(count / kit.ROW));
    const table = (old: DataTexture | null, count: number) => { if (old && old.image.height >= rows(count)) return old; old?.dispose(); return scene.numbers(rows(count)); };
    this.notesTable = table(this.notesTable, entries.length * NOTE_TEXELS);
    this.linksTable = table(this.linksTable, content.lines.length * LINE_TEXELS);
    scene.u.uNotes.value = this.notesTable;
    scene.u.uLinks.value = this.linksTable;
    const at = this.notesTable.image.data as unknown as Float32Array, to = this.linksTable.image.data as unknown as Float32Array, holds = new Set(entries.flatMap(({ part, flat }) => part?.restsOn ?? flat?.restsOn ?? []));
    const itemOf = (id: string | undefined) => { const part = content.partOf(id ?? "") ?? content.parts.get(content.cutOf(id ?? "")?.solidIds[0] ?? ""); return index.get(part ? `p:${part.id}` : `f:${id}`) ?? -1; };
    const thick = (n: number) => entries[n]?.part?.thickness ?? 0;
    const own = (line: (typeof content.lines)[number]) => { const end = content.ends.get(line.id), a = itemOf(end?.from), b = itemOf(end?.to), [z0, z1] = line.zEnds ?? [line.z, line.z]; const drawn = [[a, z0], [b, z1]].map(([n, z]) => z - (entries[n]?.at[2] ?? 0));
      return { a, b, drawn, over: drawn.map((z, k) => Math.max(z, (k && a === b) || holds.has(entries[k ? b : a]?.part?.id ?? "") ? 0 : MEET * thick(k ? b : a))) }; };
    this.joins = content.lines.map(own);
    entries.forEach((entry, i) => {
      const o = i * NOTE_TEXELS * 4, k = NOTE * i, { part, flat } = entry, put = (n: number, a: number, b: number, c: number, d: number) => { at[o + 4 * n] = a; at[o + 4 * n + 1] = b; at[o + 4 * n + 2] = c; at[o + 4 * n + 3] = d; };
      const worn = this.bodies?.worn[i]?.body.picture, slot = worn === "whole" || (part && entry.note?.rich) ? this.on.fills.slots.get(entry.key) : undefined, uv = slot ? this.bodies?.uv(i, this.on.fills.uv(slot)) ?? this.on.fills.uv(slot) : [0, 0, 0, 0], [hinge, foot, shift, bend, angle, middle, made, thin] = this.bodies?.numbers(i) ?? [0, 0, 0, 0, 0, 0, 0, 0];
      const under = content.parts.get((part ? part.restsOn : flat?.restsOn) ?? ""), on = this.bodies?.under(i);
      for (const n of [0, 1, 2]) put(n, notes.a[k + n], notes.b[k + n], notes.v[k + n], notes.from[k + n]);
      put(3, notes.long[k], notes.long[k + 1], notes.long[k + 2], this.wakes[i] || FOREVER * 2);
      put(4, this.wakeLong[i] || 1, notes.a[k + 3], notes.b[k + 3], notes.from[k + 3]);
      put(5, ...this.shift(entry), part && holds.has(part.id) ? 1 : 0);
      put(6, on?.on ?? (under ? index.get(`p:${under.id}`) ?? -1 : -1), on?.high ?? under?.thickness ?? 0, this.shineOf(entry), this.more?.turns(i) ?? 0);
      put(7, uv[0], uv[1], uv[2], uv[3]);
      put(8, hinge, foot, shift, bend);
      put(9, angle, middle, made, thin);
    });
    content.lines.forEach((line, i) => {
      const o = i * LINE_TEXELS * 4, k = LINK * i, { a, b, over, drawn } = this.joins[i], [za, zb] = [a, b].map((n) => (entries[n] ? this.shift(entries[n])[2] : 0)), apart = a >= 0 && b >= 0 && entries[a].layer !== entries[b].layer;
      to.set([a, b, over[0], over[1], links.a[k], links.b[k], links.v[k], links.from[k], links.a[k + 1], links.b[k + 1], links.v[k + 1], links.from[k + 1]], o);
      // Between layers a line leaves from under the higher note and comes down onto the top of the lower one.
      to.set([(this.ways[i] || 1) * links.long[k], apart ? (za < zb ? thick(a) : drawn[0]) - over[0] : 0, apart ? (zb < za ? thick(b) : drawn[1]) - over[1] : 0, (this.colorful(line.color) ? -1 : 1) * links.long[k + 1], ...(this.bodies?.link(line, a, b) ?? [0, 0, 0, 0, 0, 0, 0, 0]), this.bodies?.lines ?? 0], o + 12);
      const label = index.get(`l:${line.id}`);
      if (label === undefined || a < 0 || b < 0) return;
      // Its words go with it, as dark as the darker of its two notes unless the light runs there.
      const p = label * NOTE_TEXELS * 4, dark = links.b[k + 1] ? (links.b[k] ? 1 : 0) : Math.min(notes.b[NOTE * a + 2], notes.b[NOTE * b + 2]), share = Math.min(0.95, Math.max(0.05, content.ends.get(line.id)!.share)), n = NOTE * label;
      at.set([over[0], over[1], this.bodies?.lines ?? 0, 0], p);
      at.set([notes.a[n + 2], dark, 0, notes.from[n + 2]], p + 8);
      notes.b[n + 2] = dark;
      at.set([Math.min(notes.a[NOTE * a + 3], notes.a[NOTE * b + 3]), Math.min(notes.b[NOTE * a + 3], notes.b[NOTE * b + 3])], p + 17);
      // 2: the words on a line. Less is what a note shows on its back (turns() in ./solid-scenes.ts).
      at.set([a, b, share, 2], p + 24);
    });
    this.notesTable.needsUpdate = this.linksTable.needsUpdate = true;
    this.fading = Boolean(entries.some((_, i) => notes.a[NOTE * i + 3] !== notes.b[NOTE * i + 3]) || this.bodies?.glassy || entries.some(({ part }) => part && part.color[3] < 0.996) || this.view.content.lines.some(({ color }) => color[3] < 0.996));
  }
  private fading = false;
  /** How light a note's own color is, as linear light, for its words (wordsOn in stage/glsl.ts); -1: it has none, and they lie on what is under it. */
  private shineOf({ part, note }: Entry): number {
    const given = note?.options.fillGradient?.stops, stops: Array<{ color: string } | null> = given?.length || !note ? given : this.kit.olderFill(note.fill).stops, colors = Array.isArray(stops) && stops.length > 1 ? stops.map((stop) => this.kit.cssColor(String(stop?.color))) : part ? [part.color] : note ? [this.kit.cssColor(note.fill, [0, 0, 0, 0])] : [];
    return colors.some((color) => color[3] < 0.5) || !colors.length ? -1 : colors.reduce((sum, color) => sum + [0.2126, 0.7152, 0.0722].reduce((all, share, k) => all + share * color[k] ** 2.2, 0), 0) / colors.length;
  }
  private colorful = (c: ArrayLike<number>) => Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) > 0.28;

  /** What the camera has to have in its depth, now and where it goes. */
  private measureReach() {
    const { content } = this.view, min: V3 = [Infinity, Infinity, 0], max: V3 = [-Infinity, -Infinity, 1], spread = Math.max(this.whole.a[N.spread], this.whole.b[N.spread]);
    content.entries.forEach((entry, i) => {
      if (entry.key.startsWith("l:")) return;
      const own = this.bodies?.corners(i, 1), all = own?.length ? own : null, flat = content.boxOf(entry), box = all ? { min: [0, 1].map((k) => Math.min(flat.min[k], ...all.map((p) => p[k]))), max: [0, 1, 2].map((k) => Math.max(flat.max[k], ...all.map((p) => p[k]))) } : flat, move = this.shift(entry), o = NOTE * i, high = Math.max(this.notes.a[o], this.notes.b[o]) + box.max[2] * Math.max(this.notes.a[o + 1], this.notes.b[o + 1]);
      for (const s of spread ? [0, spread] : [0]) {
        for (const k of [0, 1]) { min[k] = Math.min(min[k], entry.at[k] + box.min[k] + move[k] * s); max[k] = Math.max(max[k], entry.at[k] + box.max[k] + move[k] * s); }
        min[2] = Math.min(min[2], move[2] * s); max[2] = Math.max(max[2], high + move[2] * s);
      }
    });
    if (min[0] > max[0]) { min[0] = min[1] = 0; max[0] = max[1] = 1; }
    const past = Math.max(max[0] - min[0], max[1] - min[1]) * 0.3 + 100;
    this.reach = { min: [min[0] - past, min[1] - past, min[2]], max: [max[0] + past, max[1] + past, max[2]] };
  }

  // ─── Words and pictures ────────────────────────────────────────────

  private now(): CameraState { return { ...this.view.camera }; }

  /** The pixels to a unit each note would like in the nearest of some views of the slate, and less for one that is in none of them. */
  private sizes(states: CameraState[], casts: Cast[], ratio = this.view.ratio) {
    const { kit, view } = this, { content, screen } = view, stands = states.map((s, n) => this.stand(casts[n] ?? casts[0], s.rise));
    return (entry: Entry, item: number, reach: number) => {
      let best = 0, any = 0;
      states.forEach((s, n) => {
        const k = 1 / kit.unitsPerPixel(s, screen), move = this.shift(entry), { foot, tall } = stands[n][item];
        const top = this.bodies?.top(item, tall) ?? [0, 0, (entry.part?.thickness ?? 0) * tall], p = kit.project(s, screen, [entry.at[0] + top[0] + move[0] * s.spread, entry.at[1] + top[1] + move[1] * s.spread, foot + top[2] + move[2] * s.spread]), r = reach * k * 1.3;
        any = Math.max(any, k);
        // With a lens what is near is larger than the slate itself.
        const near = s.lens ? Math.min(1.6, 1 / Math.max(0.4, 1 - (p.depth * Math.tan(17.5 * RAD) * s.lens) / s.half)) : 1;
        if (p.x > -r && p.y > -r && p.x < screen.width + r && p.y < screen.height + r) best = Math.max(best, k * near);
      });
      return ratio * (best || Math.min(any, 1 / ratio) * 0.4) * (content.plain ? 0.5 : 1);
    };
  }

  /** Draws a sheet for some views. `late`: when to stop and let the page go on; then it is called again. → whether it is done */
  private fill(sheets: Sheets, todo: ToDraw, late?: () => boolean): boolean {
    const { scene } = this.view, words = sheets.words.update(todo.words, late), fills = !sheets.words.more && sheets.fills.update(todo.fills, late);
    const map = (old: CanvasTexture | null, drawn: boolean, atlas: Atlas) => { if (!atlas.slots.size) return old; const map = scene.picture(atlas.canvas, old); if (drawn || !old) map.needsUpdate = true; return map; };
    sheets.wordsMap = map(sheets.wordsMap, words, sheets.words);
    sheets.fillsMap = map(sheets.fillsMap, Boolean(fills), sheets.fills);
    return !sheets.words.more && !sheets.fills.more;
  }
  private lay(sheets: Sheets, todo: ToDraw, key: string) {
    sheets.places?.dispose();
    const stickers = this.view.content.stickersOf(todo, sheets.words, sheets.fills);
    sheets.places = this.view.scene.stickerSheet(stickers);
    this.bodies?.finish(sheets.places, stickers);
    this.more?.places(sheets.places, stickers);
    sheets.key = key;
  }
  /** Words the page writes itself (quiet) are left out. */
  private toDraw = (size: Parameters<Bodies["toDraw"]>[0], { to: { quiet } }: Cast): ToDraw => { const todo = (this.bodies ?? this.view.content).toDraw(size); return quiet ? { ...todo, words: todo.words.filter(({ key }) => !quiet.includes(key.split("\n")[1])) } : todo; };
  /** Where the slate lies flat before or after this. */
  private lies(at: CameraState): number { const flat = at.rise > 0 && this.opened && !this.goal.rise ? this.goal : at, px = 1 / this.kit.unitsPerPixel(flat, this.view.screen); if (this.bodies && (!flat.rise || !this.opened)) this.bodies.px = px; return this.bodies?.px ?? px; }
  /** All of it now, for a shot nobody prepared. */
  private paint(sheets: Sheets, key: string, states: CameraState[], cast: Cast, ratio?: number) {
    sheets.px = this.lies(states[0]);
    const todo = this.toDraw(this.sizes(states, [cast, this.cast], ratio), cast);
    this.fill(sheets, todo);
    this.lay(sheets, todo, key);
  }
  private show(sheets: Sheets) {
    this.on = sheets;
    const { scene, content } = this.view, { u } = scene;
    u.uWordSheet.value = sheets.wordsMap; u.uFills.value = sheets.fillsMap; u.uWords.value = content.plain ? 0 : 1;
    if (sheets.places) scene.stickers.geometry = scene.glassStickers.geometry = sheets.places;
    scene.stickers.visible = (sheets.places as { instanceCount?: number } | null)?.instanceCount !== 0;
  }

  // ─── Drawing ───────────────────────────────────────────────────────

  /** Puts every number where it is at the clock, and the light and the camera with them. */
  pose() {
    const { view, kit, whole, clock } = this, { scene, content } = view, { u } = scene, n = (i: number) => whole.at(i, clock), L = N.look, three = (name: keyof typeof LOOK_AT, into: number[]) => { for (const k of [0, 1, 2]) into[k] = n(L + LOOK_AT[name] + k); };
    const [round, up, near] = this.sway?.() ?? [0, 0, 0];
    const s = view.camera = { x: n(N.x), y: n(N.y), z: this.more?.high() ?? 0, half: n(N.half) * this.far()[0] * Math.exp(-near), turn: n(N.turn) + round, tilt: Math.max(0, n(N.tilt) + up), lens: Math.max(0, n(N.lens)), rise: n(N.rise), light: n(N.shadow), spread: n(N.spread) };
    const light = s.light, share = n(L + LOOK_AT.share), key: V3 = [Math.sin(n(N.off) * RAD) * Math.cos(n(N.from) * RAD), Math.sin(n(N.off) * RAD) * Math.sin(n(N.from) * RAD), Math.cos(n(N.off) * RAD)];
    u.uT.value = clock; u.uRise.value = 1; u.uSpread.value = s.spread;
    u.uLight.value = light; u.uRoom.value = n(N.room); u.uPoolOn.value = n(N.pool);
    u.uShadow.value = u.uFloor.value = share * Math.max(0, 1 - 2.5 * s.spread);
    u.uFloor.value *= light;
    u.uHem.value = n(L + LOOK_AT.contact);
    u.uKey.value.set(...key); u.uKey3.value = key;
    u.uWall.value.set(n(L + LOOK_AT.wall), n(L + LOOK_AT.wall + 1)); u.uFoot.value = n(L + LOOK_AT.foot); u.uPocket.value = n(L + LOOK_AT.pocket); u.uRim.value.set(n(L + LOOK_AT.shine), 0.24);
    u.uPool.value = [n(N.px), n(N.py), Math.max(1, n(N.prx)), Math.max(1, n(N.pry))];
    three("dim", u.uDim.value); three("floor", u.uFloorDim.value); three("pool", u.uFloorPool.value); three("rim", u.uRimColor.value); three("line", u.uLineColor.value); three("fire", u.uFire.value);
    u.uBack.value = n(L + LOOK_AT.back); u.uDrawn.value = n(L + LOOK_AT.drawn); u.uWordLight.value = n(L + LOOK_AT.words); u.uAdded.value = n(L + LOOK_AT.added); u.uGlow.value = n(L + LOOK_AT.glow);
    scene.aim(s, this.reach);
    const { min, max } = this.reach, size = Math.min(s.half * Math.max(1, view.screen.width / view.screen.height) * 1.5, Math.max(max[0] - min[0], max[1] - min[1]) * 0.75 + max[2]);
    // The square the light falls on goes with the camera, a little further than it sees.
    const y = s.y + Math.sin(s.tilt * RAD) * s.half * 0.2;
    if (light > 0.001) scene.shine(key, s.x, y, size, Math.max(1, max[2]), min[2]);
    scene.floor.visible = light > 0.001 || n(N.room) > 0.001;
    scene.floor.position.set(s.x, s.y, min[2] - 0.05);
    scene.floor.scale.set(s.half * 40, s.half * 40, 1);
    scene.glass.visible = scene.glassDepth.visible = scene.glassLines.visible = scene.glassEdges.visible = scene.glassStickers.visible = this.fading && scene.solid.visible;
    scene.edges.visible = scene.solid.visible && scene.drawEdges;
    scene.lines.visible = content.lines.length > 0;
    scene.behind.visible = false;
    this.under.geometry = scene.solid.geometry;
    this.under.visible = scene.hem.visible;
    this.glow.geometry = scene.lines.geometry;
    this.glow.visible = scene.lines.visible && this.links.b.some((_, i) => i % LINK === 1 && this.links.a[i] + this.links.b[i] > 0) && !(view.options.phone && this.tired > 0);
    this.more?.pose(s);
  }

  draw(now: number) {
    const { view } = this;
    if (view.gone || view.dead || !this.opened) return;
    const { moving } = this;
    let done: (() => void) | null = null;
    if (moving) {
      moving.start ||= now;
      moving.gone = Math.max(0, moving.clock ? moving.clock() : now - moving.start) / moving.ms;
      this.clock = moving.ms * pace(moving.feel, moving.gone);
      if (moving.gone >= 1) { this.moving = null; this.clock = FOREVER; done = moving.done; }
    }
    this.pose();
    view.scene.show();
    if (moving && this.last && now > this.last) this.keeping.add(now - this.last);
    this.last = this.moving ? now : 0;
    const { dataset } = view.root;
    dataset.state = this.moving ? "moving" : "still";
    dataset.tilt = String(Math.round(view.camera.tilt));
    // (a page with a clock says when it has gone on)
    if (this.moving) { if (!this.timed) view.invalidate(); } else if (moving) this.landed();
    done?.();
  }

  /** The turn is kept inside one round, and a machine that could not keep up is given less to do. */
  private landed() {
    this.whole.set(N.turn, ((this.goal.turn % 360) + 360) % 360);
    this.view.camera.turn = this.whole.b[N.turn];
    const { view } = this;
    if ((this.keeping.frame ?? 0) <= SLOW.ms) return;
    this.keeping.clear();
    if (++this.tired === 1) view.scene.shadowSize(512);
    if (this.tired === 2) { view.ratio = 1; view.scene.resize(view.screen, 1); }
    if (this.tired < 3) { this.draw(performance.now()); view.problem("slow"); }
  }

  // ─── Getting ready ─────────────────────────────────────────────────

  /** One at a time: a newer one waits its turn. */
  prepare(to: SolidShot, cast: SolidCast): Promise<boolean> {
    const mine = this.queue.then(() => this.getReady(to, new Cast({ ...cast })));
    this.queue = mine.catch(() => {});
    return mine;
  }

  /** The page has a moment, and nothing here moves. */
  private async moment() {
    do await new Promise<void>((done) => { if (typeof requestIdleCallback === "function") requestIdleCallback(() => done(), { timeout: 100 }); else setTimeout(done, 0); }); while (this.moving && !this.view.gone && !this.view.dead);
  }

  private async getReady(to: SolidShot, cast: Cast): Promise<boolean> {
    const { view, kit } = this, { content, scene } = view, { renderer } = scene, off = () => view.gone || view.dead;
    if (!(await this.ready()) || off() || this.tired > 2) return false;
    if (free(to)) { await this.scenes(); if (off()) return false; }
    // Asking for them is what fetches them.
    const at = this.stateOf(to), flat = this.flatOf(at), all = () => this.toDraw(this.sizes([at, flat, ...(this.opened ? [this.goal] : [])], [cast, cast, this.cast]), cast);
    all();
    await this.pictures();
    if (off()) return false;
    if (!(await this.dressed()) || off()) return false;
    const key = this.keyOf(to, cast.to), pictures = this.picturesReady(cast, at);
    if (!pictures) return false;
    const sheets = this.front.key === key ? this.front : this.back;
    if (sheets.key !== key) {
      sheets.px = this.lies(at);
      const todo = all();
      sheets.key = "";
      for (let done = false; !done;) { await this.moment(); if (off()) return false; const until = performance.now() + SLICE_MS; done = this.fill(sheets, todo, () => performance.now() > until); }
      this.lay(sheets, todo, key);
      for (const map of [sheets.wordsMap, sheets.fillsMap]) if (map) { await this.moment(); if (off()) return false; renderer?.initTexture(map); }
    }
    if (!this.compiled) {
      if (renderer && !view.options.presenting?.still && scene.software) return false;
      this.rehearse(at, cast, sheets, false);
      if (renderer) await scene.programs([scene.scene]);
      if (off()) return false;
      this.compiled = true;
    }
    await this.moment();
    if (off()) return false;
    // Drawn once flat and once as it will be, so that the first frame of the move finds everything made. Each in a moment of its own.
    this.rehearse(flat, new Cast(), sheets);
    this.restore();
    await this.moment();
    if (off()) return false;
    this.rehearse(at, cast, sheets);
    // A graphics driver that will not take one of the programs draws nothing of what it is for: the talk stays flat.
    if (renderer?.info.programs?.some((made) => (made as { diagnostics?: { runnable: boolean } }).diagnostics?.runnable === false)) { this.tired = 3; this.restore(); return false; }
    if (!this.measured && renderer) {
      this.restore();
      await this.moment();
      if (off()) return false;
      this.rehearse(at, cast, sheets);
      this.measured = true;
      const took = this.time(3);
      if (took > SLOW.drawn && !view.options.presenting?.still) { this.tired = 3; this.restore(); return false; }
    }
    this.restore();
    return true;
  }

  /** What a frame takes, to the last pixel: the quickest of a few, for the first of all waits for the graphics driver to make its programs. */
  private time(frames: number) {
    const { scene } = this.view, gl = scene.renderer.getContext();
    let best = Infinity;
    for (let i = 0; i < frames; i++) { const start = performance.now(); scene.renderer.shadowMap.needsUpdate = true; scene.show(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); best = Math.min(best, performance.now() - start); }
    return best;
  }

  kept: { whole: Tracks; notes: Tracks; links: Tracks; wakes: Float64Array; wakeLong: Float64Array; ways: number[]; goal: CameraState; cast: Cast; lookName?: string; clock: number; camera: CameraState } | null = null;
  /** Draws a state as it would be, out of sight: before the page shows any of it, restore() draws what is on screen again. */
  private rehearse(at: CameraState, cast: Cast, sheets: Sheets, show = true) {
    const { view, whole, notes, links, wakes, wakeLong, ways, goal, clock, lookName } = this;
    this.kept ??= { whole: this.copy(whole), notes: this.copy(notes), links: this.copy(links), wakes, wakeLong, ways: [...ways], goal, cast: this.cast, lookName, clock, camera: view.camera };
    this.show(sheets);
    this.goal = at;
    this.seat(at, cast);
    this.measureReach();
    // Everything that may be drawn in a move is, or its first frame would wait for it.
    this.fading = true;
    this.pose();
    this.glow.visible = view.scene.lines.visible;
    if (show) view.scene.show();
  }
  private restore() {
    const { kept, view } = this;
    if (!kept) return;
    this.kept = null;
    for (const name of ["whole", "notes", "links"] as const) for (const part of ["a", "b", "v", "from", "long"] as const) this[name][part].set(kept[name][part]);
    Object.assign(this, { wakes: kept.wakes, wakeLong: kept.wakeLong, ways: kept.ways, goal: kept.goal, cast: kept.cast, lookName: kept.lookName, clock: kept.clock });
    view.camera = kept.camera;
    if (!this.opened) return;
    this.show(this.front);
    this.send();
    this.measureReach();
    this.pose();
    view.scene.show();
  }
  private copy(from: Tracks) { const to = new Tracks(from.count); for (const part of ["a", "b", "v", "from", "long"] as const) to[part].set(from[part]); return to; }

  /** Whether every picture in sight is here and may be drawn, but for those that are nowhere. */
  private picturesReady(cast: Cast, at: CameraState): boolean {
    const { content, screen } = this.view, { kit } = this, all = this.stand(cast, at.rise), k = kit.unitsPerPixel(at, screen);
    return content.entries.every((entry, i) => {
      const { note, part } = entry;
      if (!note || !all[i].role.seen || kit.pictureUrls(note).every(content.pictures.done)) return true;
      const move = this.shift(entry), p = kit.project(at, screen, [entry.at[0] + move[0] * at.spread, entry.at[1] + move[1] * at.spread, all[i].foot + (part?.thickness ?? 0) * all[i].tall + move[2] * at.spread]), r = (note.w + note.h) / k;
      return p.x < -r || p.y < -r || p.x > screen.width + r || p.y > screen.height + r;
    });
  }

  // ─── What the view tells it ────────────────────────────────────────

  /** The slate was built, for the first time or again: everything is where it was going. */
  changed() {
    const { content } = this.view, { entries, lines } = content;
    this.counted++;
    if (this.bodies) this.bodies.ready = false;
    this.notes = new Tracks(entries.length * NOTE);
    this.links = new Tracks(lines.length * LINK);
    this.ways = lines.map(() => 1);
    this.wakes = new Float64Array(entries.length); this.wakeLong = new Float64Array(entries.length);
    this.widenHems();
    this.tell(true);
    const { root, options } = this.view, shades: unknown = options.slate.options?.containerStyle?.backgroundGradientColors, colors = (Array.isArray(shades) && options.slate.options?.containerStyle?.backgroundColorAsGradient ? shades.map(String) : [root.style.backgroundColor]).map((color) => this.kit.cssColor(color, [1, 1, 1, 1]));
    this.view.scene.u.uGround.value = [0, 1, 2].map((k) => colors.reduce((sum, color) => sum + color[k], 0) / Math.max(1, colors.length));
    if (this.opened) this.refit(this.goal); else if (this.bodies) void this.dressed();
  }
  /** The same step again, at once: another size of window, new words, pictures that have come. */
  refit(at: CameraState) {
    this.dress();
    const { moving } = this;
    this.moving = null;
    this.goal = at;
    this.seat(at, this.cast);
    this.measureReach();
    this.paint(this.front, `${++this.counted}`, [at], this.cast);
    this.show(this.front);
    this.send();
    this.draw(performance.now());
    moving?.done();
  }
  repainted() { if (this.bodies) this.bodies.ready = false; if (this.opened && !this.moving) this.refit(this.goal); else this.counted++; }
  resized(scale: number) { this.goal = { ...this.goal, half: this.goal.half * scale }; if (this.opened) this.refit(this.goal); }
  /** Nobody waits for a shot that will never be drawn. */
  stop() { const { moving } = this; this.moving = null; this.clock = FOREVER; moving?.done(); }

  private hopeful: Array<(there: boolean) => void> = [];
  /** To those who wait: whether there is a slate to show. */
  tell(there: boolean) { this.hopeful.splice(0).forEach((done) => done(there)); }
  private ready(): Promise<boolean> {
    const { view } = this;
    if (!this.bodies && !view.gone) return this.file.then(() => this.ready(), () => false);
    if (view.filled || view.gone) return Promise.resolve(!view.gone);
    const there = new Promise<boolean>((done) => { this.hopeful.push(done); });
    // An engine that could not build is asked again.
    if (!view.work.busy) view.refresh();
    return there;
  }

  /** The graphics are back, and all they held is gone. */
  revived() { this.compiled = false; for (const sheets of [this.front, this.back]) sheets.key = ""; if (this.opened) this.refit(this.goal); }

  dispose() {
    this.stop();
    this.tell(false);
    for (const sheets of [this.front, this.back]) { sheets.wordsMap?.dispose(); sheets.fillsMap?.dispose(); sheets.places?.dispose(); }
    this.notesTable?.dispose(); this.linksTable?.dispose();
  }

  private widened: unknown = null;
  /** The dark at a note's foot is wider and softer in a lit room than on a plain slate. */
  private widenHems() {
    const { geometry } = this.view.scene.hem, attribute = geometry?.getAttribute?.("hem");
    if (!attribute || geometry === this.widened) return;
    this.widened = geometry;
    const at = attribute.array as Float32Array, items = geometry.getAttribute("item"), { entries } = this.view.content;
    for (let i = 0; i + 7 < at.length; i += 8) {
      // As wide as its own was (../shape.ts), or in a small hole it would meet itself.
      const part = entries[items.getX(i / 4)]?.part, own = Math.min(16, Math.max(3, (part?.thickness ?? 0) * 0.4)), wide = Math.min(30, own * 1.8);
      const x = at[i + 4] - at[i], y = at[i + 5] - at[i + 1], size = Math.hypot(x, y);
      if (size < 1e-3) continue;
      const grow = size > own * 0.98 ? Math.max(1, wide / size) : 1;
      at[i + 4] = at[i] + x * grow; at[i + 5] = at[i + 1] + y * grow;
    }
    attribute.needsUpdate = true;
  }

  // ─── Frames, moves and stills ──────────────────────────────────────

  frameFor(to: Omit<SolidShot, "frame">, cast: SolidCast, margins: Margins): ViewBox {
    this.dress();
    const { kit, view } = this, who = new Cast(cast), { spread } = kit.angleOf(to), at = { rise: 1, spread };
    this.behind = Boolean(this.more?.behind(to));
    const lit = this.corners(who, at, cast.lit && new Set(cast.lit)), points = lit.length ? lit : this.corners(who, at);
    this.behind = false;
    return points.length ? (free(to as SolidShot) && this.more?.frameFor(points, to, margins)) || frameFor(kit, points, to, view.screen, margins) : view.frame2d();
  }

  async snapshot(width: number, height: number): Promise<Blob> {
    const { view, kit } = this, { scene, screen, ratio, content } = view, { style } = view.root;
    if (view.gone || view.dead || !this.opened) throw new Error("There is no 3D picture on screen.");
    // All that is on screen, at the size asked for: lines and edges are as thick against the notes as they are there.
    const grow = Math.min(width / screen.width, height / screen.height), size = { width: width / grow, height: height / grow }, { goal, clock } = this, scale = size.height / screen.height;
    const drawn = document.createElement("canvas"), color = style.backgroundColor;
    drawn.width = Math.round(width);
    drawn.height = Math.round(height);
    const half = [this.whole.a[N.half], this.whole.b[N.half], this.whole.v[N.half]];
    try {
      Object.assign(view, { screen: size, ratio: grow });
      scene.resize(size, grow);
      half.forEach((value, i) => { [this.whole.a, this.whole.b, this.whole.v][i][N.half] = value * scale; });
      this.back.key = "";
      this.paint(this.back, "", [{ ...this.now(), half: view.camera.half * scale }], this.cast, grow);
      [this.front, this.back] = [this.back, this.front];
      this.show(this.front);
      this.send();
      this.pose();
      scene.show();
      drawn.getContext("2d")!.drawImage(scene.canvas, 0, 0, drawn.width, drawn.height);
    } finally {
      Object.assign(view, { screen, ratio });
      half.forEach((value, i) => { [this.whole.a, this.whole.b, this.whole.v][i][N.half] = value; });
      Object.assign(this, { goal, clock });
      [this.front, this.back] = [this.back, this.front];
      scene.resize(screen, ratio);
      this.show(this.front);
      this.send();
      this.pose();
      scene.show();
    }
    let image = style.backgroundImage;
    const { backgroundSize, backgroundRepeat, backgroundPosition } = style;
    if (image.includes("url(")) {
      const address = String(view.options.slate.options?.containerStyle?.backgroundImage);
      content.pictures.get(address);
      await content.pictures.settled();
      const picture = content.pictures.get(address);
      image = image.replace(/url\((?:"(?:[^"\\]|\\.)*"|[^)]*)\)/, () => (picture ? `url("${dataUrl(picture)}")` : "none"));
    }
    return still(drawn, color, [{ "background-image": image || "none", "background-size": backgroundSize || "auto", "background-repeat": backgroundRepeat || "repeat", "background-position": backgroundPosition || "0 0" }], size);
  }
}
