/** The 3D view itself: what the pointer and the keys do, how the camera moves, and when a frame is drawn. */
import { plainContainerBackground } from "../../core/containerBackground";
import { formatLength, hasRealSize, parseLength, SOLID_LIMITS } from "../units";
import type { Cut, Margins, SlateOperation, SolidCast, SolidGhost, SolidPeer, SolidShot, SolidView, SolidViewOptions, ViewBox, ViewName, ViewProblem } from "../types";
import {
  angleOf, between, dot, axes, EDGE_TILT, fitPoints, FLAT, frameOf, lookAt, nearestTurn, onLevel, onWall, orbit, pan, pivotBy, pivotOn, project, ray, SIDE_TILT, straight, unitsPerPixel, ZOOM, zoomAt, type CameraState, type Screen, type V3,
} from "./camera";
import { shapePathAt } from "../../core/ShapeRegistry";
import { shapeOf } from "./notes";
import { Atlas } from "./atlas";
import { Content, GHOST_COLOR, Mirror, type Change, type Found, type Part } from "./content";
import { CSS, make, put } from "./css";
import { paintFlat, pictureUrls } from "./fills";
import { parseArtwork } from "../../operations/artwork-sanitize";
import { olderFill } from "../../operations/older-fill";
import { Grid } from "./grid";
import type { Aim, Kept } from "./drop";
import { Handles, type HandleKind } from "./handles";
import { cssColor, lightness, lookOf } from "./look";
import { Peers } from "./peers";
import { Pace } from "./pace";
import { EVERYDAY, ROW, SHADOW_F, SHADOW_V, SolidScene } from "./scene";
import type { Place } from "./places";
import { SIGN, Signs, type Sign, type Spot } from "./signs";
import type { Stage } from "./solid-stage";

/** What a presentation uses of the view (solid-stage.ts, a file of its own). */
export const KIT = { angleOf, axes, FLAT, frameOf, lookAt, nearestTurn, project, unitsPerPixel, ZOOM, Atlas, cssColor, olderFill, pictureUrls, paintFlat, shapeOf, shapePathAt, EVERYDAY, ROW, SHADOW_V, SHADOW_F, Pace, parseArtwork };

/** What a presentation answers where there is no 3D to be had. */
export const NO_STAGE = { shot: async (): Promise<void> => {}, prepare: async () => false, snapshot: async (): Promise<Blob> => { throw new Error("no_webgl"); } };

/** The angles of the buttons. Front and Side look a little down, so that the floor is still a floor. */
export const ANGLES: Record<ViewName, { turn: number; tilt: number }> = { top: { turn: 0, tilt: 0 }, front: { turn: 0, tilt: 80 }, side: { turn: 90, tilt: 80 }, corner: { turn: 27, tilt: 50 } };
/** Layers apart: from the side enough that none covers the next, and turned little, since frames are wide. */
const APART = { turn: 14, tilt: 66 };
/** The longest the first frame waits for pictures. */
const PICTURES_MS = 500;
/** The shadow map of a machine that is slow, or has no graphics card: a sixteenth of the pixels, a little softer. */
const SMALL_SHADOW = 512;
/** How long the page is held at a time by work that can wait. */
const TURN_MS = 24;
const OPEN_MS = 450, MOVE_MS = 380, SLOP = 4, STEP_UNITS = 5, /** Pixels a hand may stray from straight up, or straight across. */ STRAY = 9;
/** Past so many solids, edges are left out, and words that are too small to read. */
export const MOST = { laptop: 1500, phone: 500 };
/** Milliseconds: a frame that takes longer than the first is slow, and longer than the second still is with fewer pixels; and how long it stands still before it is sharp again. */
const SLOW = { ms: 33, still: 50, rest: 160 };

/** Two taps on a note are one that opens it: so long after each other at most, and so far apart. */
export const TWICE = { ms: 500, px: 24 };

const smooth = (a: number, b: number, v: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const round = (v: number) => Math.round(v * 10000) / 10000;

interface Drag {
  kind: "orbit" | "pan" | "move" | HandleKind;
  pointer: number;
  x: number; y: number;
  started: boolean;
  found?: Found;
  ids: string[];
  /** The place taken hold of, on its level. */
  from?: V3;
  /** What the number was at the start, and how many units one pixel up is. */
  value?: number;
  perPixel?: number;
  next?: number | null;
  dx?: number; dy?: number;
  /** With the floor nearly edge-on: the way over the floor that is to the right on the screen, and the note whose height is told with the height it had. Its new one, once it has one. */
  side?: { along: V3; lead: string; was: number | undefined };
  base?: number;
  /** Of notes that lie one on the other, the one the others go with; and the body it is brought onto. */
  lead?: string; aim?: Aim;
}

export class View implements SolidView {
  readonly root = make("div", "sbv");
  readonly back = make("div", "sbv-back");
  private readonly over = make("div", "sbv-over");
  private readonly voice = make("div", "sbv-say");
  readonly scene: SolidScene;
  readonly content: Content;
  private readonly mirror = new Mirror();
  private readonly handles: Handles; private readonly signs: Signs; private readonly peers: Peers;
  /** The lines a person works against. A presentation has none, whatever is asked for. */
  private readonly grid: Grid | null = null;
  private readonly ghostTags = new Map<string, HTMLElement>();
  private readonly undo: Array<() => void> = [];
  /** For a presentation: only shots move it, and nothing but them is heard. The stage does what is asked of it, once its file is here. */
  private readonly presenting: boolean;
  /** A film's pictures, counted: the time between two of them says nothing of how fast it plays, so no machine is slow for one. 0: not a film. */
  private film: number;
  private stage: Stage | null = null; private staged: Promise<Stage | null> | null = null;
  private readonly calm = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;

  camera: CameraState = { ...FLAT };
  screen: Screen = { width: 1, height: 1 };
  private anim: { from: CameraState; to: CameraState; start: number; ms: number; done: () => void } | null = null;
  private request = 0; private last = 0; gone = false; opened = false;
  private wantsPlace = false; private wantsPaint = 0; /** When the wheel last turned, and when words and pictures were last drawn. */ private wheeled = -1e9; private painted = -1e9; private lost = 0; dead = false;
  private drag: Drag | null = null; private readonly touches = new Map<number, { x: number; y: number }>(); private pinch: { x: number; y: number; apart: number } | null = null;
  private held = false; private pointer: { x: number; y: number } | null = null; private lastTap = { at: 0, id: "", x: 0, y: 0 };
  private users: SolidPeer[] = []; private asked: SolidGhost[]; private told = new Set<ViewProblem>();
  private readonly moving = new Pace(); ratio: number; private slow = 0; private coarse = false; private rested: ReturnType<typeof setTimeout> | undefined; private reach = { min: [0, 0, 0] as V3, max: [1, 1, 1] as V3 };
  /** The change shown on this screen until the build that holds it arrives. */
  private waiting: { after: number; timer: ReturnType<typeof setTimeout> } | null = null;

  constructor(host: HTMLElement, readonly options: SolidViewOptions) {
    const film = options.presenting?.film;
    this.film = film ? 1 : 0;
    this.ratio = film || Math.min(globalThis.devicePixelRatio || 1, options.phone ? 1.5 : 2);
    this.presenting = Boolean(options.presenting);
    // The shadow is the first sign of the lift, so a phone has one too, a small one, while presenting.
    this.scene = new SolidScene({ shadows: !options.phone || film ? 2048 : this.presenting ? 512 : 0 });
    if (this.scene.software && !this.presenting) this.scene.shadowSize(SMALL_SHADOW);
    const style = document.createElement("style");
    style.textContent = CSS;
    const layer = () => make("div", "", this.over);
    this.root.append(style, this.back, this.scene.canvas, ...(this.presenting ? [] : [this.over, this.voice]));
    this.scene.canvas.setAttribute("aria-hidden", "true");
    // Until there is a first frame, whatever is under this (the 2D slate) stays in sight.
    this.root.style.visibility = "hidden";
    this.root.toggleAttribute("data-phone", options.phone);
    if (this.presenting) {
      this.root.setAttribute("inert", "");
      this.root.setAttribute("aria-hidden", "true");
      this.root.style.pointerEvents = "none";
    } else {
      this.root.tabIndex = 0;
      this.root.setAttribute("role", "application");
      this.root.setAttribute("aria-roledescription", "3D slate");
      this.root.setAttribute("aria-label", "Slate in 3D. Tab goes from note to note. Arrow keys move the chosen note. Page Up and Page Down change its thickness. Escape lets go of it.");
    }
    this.voice.setAttribute("role", "status");
    this.voice.setAttribute("aria-live", "polite");
    host.append(this.root);

    this.content = new Content(this.scene, options.phone, () => { if (this.opened || this.presenting) this.repaint(); });
    this.content.talk = this.mirror.talk = this.presenting;
    if (!this.presenting) this.back.after((this.grid = new Grid(options.phone, this.scene.software, Boolean(options.grid), () => this.content.corners(), () => this.content.space, () => this.measured())).canvas);
    this.signs = new Signs(layer(), options.phone ? 19 : 24);
    this.handles = new Handles(layer(), { grab: (kind, event) => this.grab(kind, event), nudge: (kind, steps, large) => this.nudge(kind, steps, large), typed: (kind, text) => this.typed(kind, text) });
    this.peers = new Peers(layer(), (x, y) => this.content.surfaceAt(x, y, this.camera.rise));
    this.asked = (!this.presenting && options.ghosts) || [];
    this.dress();
    this.measure();
    this.listen();
    this.camera = { ...FLAT, ...(options.startView ? lookAt(options.startView, this.screen) : {}) };
    if (this.presenting) this.staged = import("./solid-stage").then(({ Stage }) => (this.gone ? null : (this.stage = new Stage(this, KIT))), () => { this.problem("load_failed"); return null; });
    this.refresh();
  }
  /** What does as a presentation asks, once its file is here. */
  private async acting(): Promise<Stage | typeof NO_STAGE> { const stage = await this.staged; return stage && !this.gone ? stage : NO_STAGE; }

  // ─── What to draw ──────────────────────────────────────────────────

  readonly work: { main: string[] | "all" | null; ghosts: boolean; busy: boolean; began: number } = { main: null, ghosts: false, busy: false, began: 0 };
  private built = "";
  /** What every build is asked for: a talk comes near, so its curves are as fine as they are anywhere. */
  private get coarser() { return !this.presenting && (this.options.phone || this.scene.software) ? { coarse: true } : null; }

  refresh(noteIds?: string[]) {
    if (this.gone) return;
    this.work.main = noteIds && this.work.main !== "all" ? [...(this.work.main ?? []), ...noteIds] : "all";
    if (this.asked.length) this.work.ghosts = true;
    void this.run();
  }

  setGhosts(list: SolidGhost[]) {
    if (this.presenting) return;
    this.asked = list;
    this.work.ghosts = true;
    this.content.dropGhosts(new Set(list.map((g) => g.id)));
    this.tagGhosts();
    this.invalidate();
    void this.run();
  }

  /** One build at a time, and changes that come while it runs are gathered into the next. */
  private async run() {
    if (this.work.busy) return;
    this.work.busy = true;
    // The calls of one moment are one build.
    await Promise.resolve();
    try {
      while (!this.gone && (this.work.main || this.work.ghosts)) {
        if (this.work.main) {
          const changed = this.work.main === "all" ? undefined : [...new Set(this.work.main)], { slate, engine } = this.options, turn = ++this.work.began;
          this.work.main = null;
          this.dress();
          // After a suggestion's build the engine compares with that, so it must look at every note.
          const building = engine.build({ slate, ...(changed && this.built === "slate" && { changed }), ...this.coarser });
          // The first time there is nothing to show until it answers: the words are laid out meanwhile.
          const [build] = await Promise.all([building, this.opened ? null : this.inTurns(this.content.reading(slate))]);
          this.built = "slate";
          if (this.gone) return;
          await this.inTurns(this.mirror.shaping(build));
          if (this.gone) return;
          const parts = this.mirror.take(build);
          this.content.read(slate, changed);
          this.content.readBoards(slate);
          if (this.waiting && turn >= this.waiting.after && !this.drag?.started) this.letGo();
          this.size(parts.size);
          this.content.setBuild(parts, build);
          this.afterBuild();
        } else {
          this.work.ghosts = false;
          for (const ghost of this.asked) {
            if (this.work.main) break;
            const build = await this.options.engine.build({ slate: ghost.slate, ...this.coarser });
            this.built = ghost.id;
            if (this.gone) return;
            const parts = this.mirror.take(build);
            if (this.asked.some((g) => g.id === ghost.id)) this.content.setGhost(ghost, [...parts.values()], build.lines);
          }
          if (this.work.main) this.work.ghosts = this.asked.length > 0;
          this.tagGhosts();
          this.afterBuild();
        }
      }
    } catch (error) {
      this.built = "";
      if (!this.gone) { console.warn("Slatebox 3D: the engine could not build the slate.", error); this.problem("load_failed", true); }
    } finally {
      this.work.busy = false;
    }
    if (!this.gone && (this.work.main || this.work.ghosts)) void this.run();
  }

  /** Long work, with a turn for the page every few milliseconds: a tap is answered, and what moves goes on moving. */
  private async inTurns(work: Iterable<unknown>) {
    let until = performance.now() + TURN_MS;
    for (const _ of work) {
      if (performance.now() < until) continue;
      await new Promise((done) => setTimeout(done));
      if (this.gone) return;
      until = performance.now() + TURN_MS;
    }
  }

  private size(count: number) {
    const many = count > (this.options.phone ? MOST.phone : MOST.laptop);
    this.content.plain = many;
    this.scene.drawEdges = !many;
    if (many) this.problem("too_many");
  }

  problem(code: ViewProblem, again = false) {
    if (this.told.has(code) && !again) return;
    this.told.add(code);
    if (code === "load_failed") this.stage?.tell(false);
    this.options.onProblem(code);
  }

  private afterBuild() {
    if (this.presenting) { this.filled = true; this.stage?.changed(); return; }
    if (this.peerDrags()) this.wantsPlace = true;
    this.about = null;
    void this.shine();
    this.measureReach();
    this.peers.settle();
    this.showHandles();
    if (this.opened) this.repaint(); else void this.open();
  }

  /** The first note of glass, metal or the like fetches what draws them (solid-surfaces.ts); until it is there the note is as it was. */
  private async shine() {
    if (this.shining || ![...this.content.parts.values()].some(({ surface }) => surface)) return;
    this.shining = true;
    try {
      const { surfaces } = await import("./solid-surfaces");
      if (this.gone) return;
      const made = await surfaces(this.scene);
      // (closed while its programs were made)
      if (this.gone) return this.scene.letGo(made);
      this.scene.surfaces = made;
      this.wantsPlace = true;
      this.invalidate();
    } catch (error) { this.shining = false; console.warn("Slatebox 3D: what notes are made of could not be loaded.", error); }
  }
  private shining = false;

  /** Whether a presentation has a slate to show. */
  filled = false;

  private measureReach() {
    const boxes = [this.content.room(0), this.camera.spread || this.anim?.to.spread ? this.content.room(1) : null].flatMap((box) => box ?? []), min: V3 = [0, 0, 0], max: V3 = [1, 1, 1];
    boxes.forEach((box, n) => { for (const i of [0, 1, 2]) { min[i] = n ? Math.min(min[i], box.min[i]) : box.min[i]; max[i] = n ? Math.max(max[i], box.max[i]) : box.max[i]; } });
    // Lines can go further than any note.
    const past = (this.past = Math.max(max[0] - min[0], max[1] - min[1]) * 0.3 + 100);
    this.grid?.moved();
    this.reach = { min: [min[0] - past, min[1] - past, Math.min(0, min[2])], max: [max[0] + past, max[1] + past, max[2]] };
    this.reachOut();
  }
  private past = 100;
  /** What a hand has moved since is still inside, its lines too, or the camera would cut it open. In steps, since the shadows are drawn anew with each. */
  private reachOut() {
    const box = this.content.room(undefined, true), { past, reach } = this;
    if (!box) return;
    const over = (by: number) => Math.max(0, Math.ceil(by / past)) * past, [min, max] = [[...reach.min] as V3, [...reach.max] as V3];
    for (const i of [0, 1, 2]) { const room = i === 2 ? 0 : past / 2; min[i] -= over(min[i] - (box.min[i] - room)); max[i] += over(box.max[i] + room - max[i]); }
    this.reach = { min, max };
  }

  /** The slate's own background, and light or dark to go with it. */
  private dress(name?: string) {
    const style = this.options.slate.options?.containerStyle, paint = plainContainerBackground(style), under = String(style?.backgroundColor || this.pageColor());
    this.root.style.backgroundColor = under;
    this.root.style.backgroundImage = paint.image;
    this.root.style.backgroundSize = paint.size;
    this.root.style.backgroundRepeat = paint.repeat;
    this.root.style.backgroundPosition = paint.position;
    const dark = lightness(cssColor(under, [1, 1, 1, 1])) < 0.45;
    this.root.toggleAttribute("data-dark", dark);
    this.content.dark = dark;
    this.grid?.dress(this.options.slate, under);
    this.content.accent = cssColor(dark ? "#7fb0ff" : "#2f6fed");
    const look = lookOf(name ?? this.lookName, dark);
    if (look !== this.lookNow) { this.lookNow = look; this.scene.setLook(look); this.back.style.background = look.backdrop; }
  }
  private lookName = "everyday"; private lookNow: ReturnType<typeof lookOf> | null = null;

  /** What the page shows behind a slate that sets no background. */
  private pageColor(): string {
    for (let el = this.root.parentElement; el; el = el.parentElement) { const color = getComputedStyle(el).backgroundColor; if (color && !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(color)) return color; }
    return "#ffffff";
  }

  // ─── Camera ────────────────────────────────────────────────────────

  private margins = () => (this.options.phone || this.screen.width < 600 ? { top: 70, right: 18, bottom: 84, left: 18 } : { top: 72, right: 64, bottom: 72, left: 64 });
  private still = () => Boolean(this.calm?.matches);
  /** A narrow screen has less room to turn a wide slate in. */
  private angle = (name: ViewName) => (name === "corner" && this.screen.width < 600 ? { turn: 18, tilt: 50 } : ANGLES[name]);
  /** Where the camera is going, or is. */
  private get goal(): CameraState { return this.anim?.to ?? this.camera; }

  private opening = false;
  /** Its first picture is there, and it is about to rise: it does not stand still yet. */
  private rising = false;
  private trips = 0;
  private async open() {
    if (this.opening) return;
    this.opening = true;
    // Light and shadows are drawn once unseen, so the first frame that moves has nothing left to make ready. Nobody sees
    // this one, so it is not counted.
    this.camera.light = 1;
    await this.scene.ready(this.camera, this.reach);
    if (this.gone || this.opened) return;
    this.camera.light = 1;
    this.scene.frames--;
    this.draw(0);
    this.camera.light = 0;
    // The slate's pictures are in the browser already, since 2D shows them: a moment, and none pops in later.
    this.paint();
    await Promise.race([this.content.pictures.settled(), new Promise((done) => setTimeout(done, PICTURES_MS))]);
    if (this.gone || this.opened) return;
    this.opened = true;
    const { startView } = this.options, { content } = this;
    if (!startView) this.camera = { ...fitPoints(FLAT, this.screen, content.corners(), this.margins()) };
    const show = () => { this.paint(); this.root.style.visibility = ""; this.draw(performance.now()); }, { trips } = this;
    this.rising = true;
    // Flat, as 2D was; what lies over what is worked out while it stands there, and then it rises. With less motion asked for there is only the end.
    if (!this.still()) show();
    await this.inTurns(content.piling());
    if (this.gone) return;
    content.shown = true;
    content.place();
    this.measureReach();
    this.rising = false;
    if (this.still()) show(); else this.paint();
    // (it was sent somewhere meanwhile)
    if (this.trips !== trips) return;
    const all = content.corners(), corner = { ...this.camera, ...this.angle("corner"), light: 1 }, fitted = fitPoints(corner, this.screen, all, this.margins()), box = frameOf(this.camera, this.screen);
    // Whoever had the whole slate in sight keeps it; whoever was close to something stays there.
    const whole = all.every(([x, y]) => x >= box.x - 1 && x <= box.x + box.width + 1 && -y >= box.y - 1 && -y <= box.y + box.height + 1);
    this.go(whole ? fitted : corner, OPEN_MS);
  }

  /** On the way to another place; a newer call takes over from where this one is. */
  private go(to: CameraState, ms: number): Promise<void> {
    this.trips++;
    this.anim?.done();
    this.anim = null;
    if (this.still() || ms <= 0) {
      this.camera = { ...to };
      this.wantsPlace = true;
      this.repaint();
      return Promise.resolve();
    }
    return new Promise((done) => {
      this.anim = { from: this.camera, to, start: 0, ms, done };
      this.invalidate();
    });
  }

  view(name: ViewName) {
    const at = { ...this.goal, ...this.angle(name), lens: 0, rise: 1, light: 1 };
    void this.go(fitPoints(at, this.screen, this.content.corners(undefined, at.spread), this.margins()), MOVE_MS);
  }

  fit() {
    const ids = this.content.selected.size ? this.content.selected : undefined, points = this.content.corners(ids, this.goal.spread);
    const at = fitPoints(this.goal, this.screen, points.length ? points : this.content.corners(undefined, this.goal.spread), this.margins());
    // One small note does not fill the screen.
    void this.go({ ...at, half: Math.max(at.half, this.screen.height / 2 / 3) }, MOVE_MS);
  }

  /** Its lines, walls and heights, on or off. */
  setGrid(on: boolean) { this.grid?.show(on); this.invalidate(); }
  private covered = 0;
  setCover(bottom: number) {
    this.covered = bottom;
    if (bottom && this.content.selected.size && !this.drag) this.keepInSight(this.content.selected);
  }

  /** Where layers were looked at from before they came apart, to go back to. */
  private angleBefore: { turn: number; tilt: number } | null = null;

  frame2d(): ViewBox { return frameOf(this.goal, this.screen); }

  setLayers({ spread, hidden, faded }: { spread: number; hidden?: string[]; faded?: string[] }) {
    const to = Math.min(1, Math.max(0, spread)), { content } = this;
    content.hidden = new Set(hidden ?? []);
    content.faded = new Set(faded ?? []);
    if (this.still()) content.fade(Infinity);
    if (to && !this.camera.spread) content.partLayers();
    if (to !== this.goal.spread) {
      const { turn, tilt } = this.goal, was = this.angleBefore;
      if (to && !this.goal.spread) this.angleBefore = { turn, tilt };
      if (!to) this.angleBefore = null;
      const at = { ...this.goal, spread: to, ...(to && !this.goal.spread ? { ...APART, tilt: Math.max(tilt, APART.tilt) } : !to ? was : null) };
      void this.go(fitPoints(at, this.screen, content.corners(undefined, to), this.margins()), 620);
    }
    this.measureReach();
    this.wantsPlace = true;
    this.invalidate();
  }

  shot(to: SolidShot, how: Parameters<SolidView["shot"]>[1] = {}): Promise<void> {
    if (this.stage) return this.stage.shot(to, how);
    if (this.presenting) return this.acting().then((stage) => stage.shot(to, how));
    if (this.gone) return Promise.resolve();
    if (to.look !== undefined && to.look !== this.lookName) { this.lookName = to.look; this.dress(); }
    const { frame, ...angle } = to;
    this.opened = this.content.shown = true;
    this.root.style.visibility = "";
    const going = this.go({ ...FLAT, ...lookAt(frame, this.screen), ...angleOf(angle) }, how.ms ?? 900);
    this.measureReach();
    return going;
  }

  cast(to: SolidCast) { if (this.stage) this.stage.setCast(to); else void this.staged?.then((stage) => stage?.setCast(to)); }
  async prepare(to: SolidShot, cast: SolidCast) { return (await this.acting()).prepare(to, cast); }
  frameFor(to: Omit<SolidShot, "frame">, cast: SolidCast, margins: Margins): ViewBox { return this.stage?.frameFor(to, cast, margins) ?? this.frame2d(); }
  async scenes() { return (await this.staged)?.scenes() ?? null; }
  async snapshot(width: number, height: number) { return (await this.acting()).snapshot(width, height); }

  // ─── Frames ────────────────────────────────────────────────────────

  /** Something changed: one frame. */
  invalidate() { if (!this.request && !this.gone && !this.dead) this.request = requestAnimationFrame(this.tick); }
  /** Words or pictures may need drawing again, once things are still. */
  private repaint() { if (this.stage) { this.stage.repainted(); return; } this.wantsPaint = 1; this.invalidate(); }

  frame() {
    if (this.gone || this.dead || !(this.stage ?? this).opened) return null;
    this.draw(performance.now());
    return this.scene.canvas;
  }

  private tick = (now: number) => {
    this.request = 0;
    if (this.gone || this.dead) return;
    this.draw(now);
  };

  private paint() {
    const s = this.goal, k = 1 / unitsPerPixel(s, this.screen), { width, height } = this.screen;
    this.content.spread = this.camera.spread;
    this.content.paint(k * this.ratio, (p, reach) => { const at = project(s, this.screen, p), r = reach * k; return at.x > -r && at.y > -r && at.x < width + r && at.y < height + r; });
    this.wantsPaint = 0;
    this.painted = performance.now();
  }

  private draw(now: number) {
    if (this.stage) { this.stage.draw(this.film ? this.film++ : now); return; }
    const elapsed = this.last ? Math.min(100, now - this.last) : 16, { content } = this;
    // While the wheel turns, words and pictures are drawn again twice a second and no more: each time their whole sheet goes to the graphics card.
    const wheeling = performance.now() - this.wheeled < 120;
    let more = false, done: (() => void) | null = null;
    if (this.anim) {
      const { anim } = this;
      anim.start ||= now - (this.last ? Math.min(elapsed, 20) : 0);
      const t = (now - anim.start) / anim.ms;
      this.camera = between(anim.from, anim.to, t);
      if (t >= 1) { this.camera = { ...anim.to, turn: ((anim.to.turn % 360) + 360) % 360 }; this.anim = null; done = anim.done; this.wantsPaint = 1; } else more = true;
    }
    if (content.spread !== this.camera.spread) { content.spread = this.camera.spread; this.wantsPlace = true; }
    if (content.fade(elapsed)) { this.wantsPlace = true; more = true; }
    if (this.wantsPlace) { this.wantsPlace = false; content.place(); this.reachOut(); this.peers.settle(); this.grid?.moved(); }
    if (this.wantsPaint && !more && !this.drag?.started && !this.pinch) { if (wheeling ? now - this.painted > 500 : ++this.wantsPaint > (this.last ? 5 : 1)) this.paint(); else more = true; }

    // The words that lie on the notes are gone before the first name stands up: one never fades in over the other.
    const s = this.camera, lying = 1 - smooth(57, 61.5, s.tilt) * smooth(0, 0.5, s.rise), standing = smooth(61.5, 66, s.tilt) * smooth(0.5, 1, s.rise);
    this.sharpen(more || Boolean(this.drag?.started));
    this.scene.draw(s, this.reach, lying);
    this.back.style.opacity = String(s.light);
    this.overlay(standing, lying, !more && !this.drag?.started);
    if (this.peers.draw((p) => project(s, this.screen, p), this.still() ? 1e4 : elapsed, this.screen)) more = true;
    // (it may have a few frames more to go than the picture, which rests without waiting for them)
    const lines = this.grid?.draw(s, this.screen, this.drawnAt || this.ratio, elapsed, this.still() || this.slow > 0);
    this.root.dataset.state = more || this.rising || this.drag?.started ? "moving" : "still";
    this.root.dataset.tilt = String(Math.round(s.tilt));
    this.watchSpeed(now, more || Boolean(this.drag?.started));
    this.last = more || this.drag ? now : 0;
    if (more || lines) this.invalidate();
    done?.();
  }

  /** Slow frames while something moves: from then on fewer pixels in every move, twice at most, and a small shadow. */
  private watchSpeed(now: number, moving: boolean) {
    if (this.slow > 1 || !moving || !this.last) return;
    this.moving.add(now - this.last);
    const took = this.moving.frame;
    if (took === null) return;
    this.moving.clear();
    if (took <= (this.slow ? SLOW.still : SLOW.ms)) return;
    if (!this.slow++) this.scene.shadowSize(SMALL_SHADOW);
    this.problem("slow");
  }
  /** Before a frame: a slow machine draws fewer pixels of what moves, and all of them once it stands still. */
  private sharpen(moving: boolean) {
    if (!this.slow) return;
    clearTimeout(this.rested);
    if (!moving && this.coarse) {
      // Not at once: a wheel stops between two turns of it.
      this.rested = setTimeout(() => { this.coarse = false; this.invalidate(); }, SLOW.rest);
      return;
    }
    if (moving) this.coarse = true;
    this.resize();
  }
  private drawnAt = 0;
  private resize(again = false) {
    const { ratio, slow } = this, to = this.coarse ? (ratio > 1 ? 1 : 0.75) * (slow > 1 ? 0.7 : 1) : ratio;
    if (again || to !== this.drawnAt) this.scene.resize(this.screen, (this.drawnAt = to));
  }

  /** Which of its places each name has, kept while the picture moves. */
  private stood = new Map<string, number[]>();
  /** A name's places on the screen, the best first: those on its own part that nothing hides, and of them the ones where it is not in front of another part or of words. */
  private spots(id: string, places: Place[], own: string[], wide: number, look: ReturnType<Content["sights"]>, words: () => Array<{ x: number; y: number }[]>, free: (spot: Spot) => boolean): Spot[] {
    const { camera: s, screen } = this, all = places.map(({ at, under }) => ({ ...project(s, screen, at), under }));
    let order = this.stood.get(id);
    if (!order) {
      // Other names have all of its places: whether any of them would do makes no difference.
      if (!all.some(free)) return [];
      const over = (x: number, y: number) => { const hit = look(x, y, ray(s, screen, x, y)); return hit && !own.includes(hit.id) ? 1 : 0; };
      // A few good places are enough to choose from when names stand close.
      let good = 0;
      const wrong = all.map(({ x, y, under }) => {
        if (good > 3 || x < 0 || x > screen.width) return Infinity;
        const hit = look(x, y, ray(s, screen, x, y));
        if (hit ? !own.includes(hit.id) : !under && !id.startsWith("c:")) return Infinity;
        const row = y + (under ? 1 : -1) * (SIGN.lift + 12);
        const covers = [-0.45, 0, 0.45].reduce((sum, share) => sum + over(x + share * wide, row), 0);
        const on = words().filter((c) => { const xs = c.map((p) => p.x), ys = c.map((p) => p.y); return Math.min(...xs) < x + wide / 2 && Math.max(...xs) > x - wide / 2 && Math.min(...ys) < row + 14 && Math.max(...ys) > row - 14; }).length;
        if (!covers && !on) good++;
        return covers + on;
      });
      order = wrong.map((_, i) => i).filter((i) => wrong[i] < Infinity).sort((a, b) => wrong[a] - wrong[b] || a - b);
      this.stood.set(id, order);
    }
    return order.map((i) => all[i]);
  }

  private overlay(standing: number, lying: number, still: boolean) {
    const { content, camera: s, screen } = this, at = (p: V3) => project(s, screen, p), eye = axes(s).eye;
    // Looking past every part for every name is for a picture at rest, or a small one; on a very large slate a name comes only then.
    if (still || content.parts.size <= 60) this.stood.clear();
    let lain: Array<{ x: number; y: number }[]> | undefined;
    const look = content.sights(s.rise, at, screen), words = () => (lain ??= lying > 0.02 ? content.wordCorners(s.rise).map((corners) => corners.map(at)) : []);
    const names = [...content.names(s.rise, [eye[0], eye[1]])].filter((sign) => (sign.stays || standing > 0.02) && (still || !content.plain || sign.chosen || this.stood.has(sign.id)))
      .map(({ first, places, own, ...sign }): Sign => ({ ...sign, ...at(first), spots: (free) => this.spots(sign.id, places(), own, this.signs.width(sign.name), look, words, free) }));
    this.signs.draw(names, standing, s.rise, screen);
    this.handles.place(this.handlePlace(), screen);
    for (const [id, el] of this.ghostTags) {
      const ghost = content.ghosts.get(id), corners = ghost ? ghost.parts.flatMap((p) => { const [x, y, z] = p.origin, { min, max } = p.shape; return [[x + min[0], y + max[1]], [x + max[0], y + max[1]], [x + min[0], y + min[1]], [x + max[0], y + min[1]]].map(([a, b]) => at([a, b, (z + max[2]) * s.rise])); }) : [];
      el.classList.toggle("sbv-hide", !corners.length);
      if (!corners.length) continue;
      const wide = el.offsetWidth || 160, x = (Math.min(...corners.map((c) => c.x)) + Math.max(...corners.map((c) => c.x))) / 2, y = Math.min(...corners.map((c) => c.y));
      put(el, Math.min(screen.width - wide - 8, Math.max(8, x - wide / 2)), Math.min(screen.height - 40, Math.max(8, y - 38)));
    }
  }

  // ─── The selection and its handles ─────────────────────────────────

  select(ids: string[]) {
    const { content } = this;
    if (this.presenting) return;
    if (ids.length === content.selected.size && ids.every((id) => content.selected.has(id))) return;
    content.selected = new Set(ids);
    content.setSelection();
    this.grid?.moved();
    this.showHandles();
    this.invalidate();
  }
  private choose(ids: string[], say = false) {
    this.select(ids);
    this.options.onSelect(ids);
    if (say) this.announce(ids.length ? this.describe(ids[0]) : "Nothing chosen");
  }

  private get editable() { return !this.options.readOnly && !this.options.phone; }

  /** The one part or hole the handles are for. A hole with nothing left of what it cuts has no depth to show. */
  private subject(): { part?: Part; cut?: Cut } | null {
    const { content } = this, parts = new Set<Part>(), cuts: Cut[] = [];
    for (const id of content.selected) { const part = content.partOf(id), cut = content.cutOf(id); if (part) parts.add(part); if (cut) cuts.push(cut); }
    if (parts.size === 1 && !cuts.length) return { part: [...parts][0] };
    return cuts.length === 1 && !parts.size && cuts[0].solidIds.length ? { cut: cuts[0] } : null;
  }

  private value(kind: HandleKind): number {
    const subject = this.subject(), { content } = this;
    if (subject?.cut) return content.changes.get(subject.cut.noteId)?.thickness ?? subject.cut.depth ?? this.under(subject.cut).thickness;
    const change = content.changes.get(subject?.part?.noteIds[0] ?? "");
    return kind === "base" ? change?.base ?? subject?.part?.base ?? 0 : change?.thickness ?? subject?.part?.thickness ?? 0;
  }
  private under = (cut: Cut): Part => cut.solidIds.map((id) => this.content.parts.get(id)).filter((p): p is Part => Boolean(p)).sort((a, b) => b.base + b.thickness - a.base - a.thickness)[0];

  private length = (units: number) => { const { mmPerUnit, unit } = this.content.space; return hasRealSize({ mmPerUnit: mmPerUnit ?? undefined }) ? formatLength(units * mmPerUnit!, unit) : `${Math.round(units * 100) / 100} units`; };

  private showHandles() {
    const subject = this.editable ? this.subject() : null, held = this.drag && this.drag.kind !== "orbit" && this.drag.kind !== "pan" && this.drag.kind !== "move" ? this.drag.kind : null;
    const { drag } = this;
    if (this.editable && drag?.kind === "move" && drag.side?.was !== undefined) {
      const base = drag.base ?? drag.side.was, label = `Raised ${this.length(base)}`;
      this.handles.set({ kind: "thickness", value: 0, canRaise: true, label, name: "", baseValue: base, baseLabel: label, bare: true }, "base");
      return;
    }
    if (!subject || drag?.kind === "move") { this.handles.set(null, null); return; }
    const kind = subject.cut ? "depth" : "thickness", value = this.value(kind), base = this.value("base"), through = subject.cut && value >= this.under(subject.cut).thickness - 1e-9;
    this.handles.set({
      kind, value, canRaise: !subject.cut, label: through ? "Through" : this.length(value), baseValue: base, baseLabel: `Raised ${this.length(base)}`,
      name: subject.part?.name ?? "the hole",
    }, held);
  }

  /** The one note whose height is read off the grid: what is raised, or what is chosen. */
  private measured() {
    const { content, drag } = this, subject = this.subject(), id = drag?.side?.lead ?? subject?.part?.noteIds[0] ?? (!subject && content.selected.size === 1 ? [...content.selected][0] : undefined);
    return id === undefined ? null : { id, corners: content.corners(new Set([id])) };
  }

  /** Beside the chosen thing, on the side that is clear of it; nowhere when the camera looks almost straight down. */
  private handlePlace() {
    const { drag } = this, held = drag?.side?.was, lead = held === undefined ? undefined : drag!.side!.lead, s = this.camera;
    const subject = !this.editable ? null : lead === undefined ? this.subject() : { part: this.content.partOf(lead), cut: undefined };
    if (!subject || s.tilt < 14 || s.rise < 0.5) return null;
    let corners: V3[], low: number, high: number;
    if (lead !== undefined && !subject.part) {
      corners = this.content.corners(new Set([lead]));
      if (!corners.length) return null;
      low = high = corners[0][2];
    } else if (subject.cut) {
      const under = this.under(subject.cut), top = this.content.corners(new Set(under.noteIds)).reduce((z, p) => Math.max(z, p[2]), -Infinity), move = this.content.surfaceOffset(under), points = subject.cut.regions[0].outer.map((g) => g.a);
      corners = points.map(([x, y]) => [x + move[0], y + move[1], 0]);
      high = top; low = top - this.value("depth");
    } else {
      corners = this.content.rim(subject.part!);
      low = Math.min(...corners.map((c) => c[2])); high = Math.max(...corners.map((c) => c[2]));
    }
    // A finger can't tell a note from the arrows beside it when it is smaller than one of them.
    if (this.finger && lead === undefined) {
      const seen = corners.flatMap(([x, y]) => [low, high].map((z) => project(s, this.screen, [x, y, z]))), wide = (key: "x" | "y") => Math.max(...seen.map((p) => p[key])) - Math.min(...seen.map((p) => p[key]));
      if (Math.max(wide("x"), wide("y")) < 28) return null;
    }
    const side = (left: boolean) => corners.reduce((best, c) => { const a = dot(c, axes(s).right), b = dot(best, axes(s).right); return left ? (a < b ? c : best) : a > b ? c : best; });
    const floor = low - (lead === undefined ? subject.cut ? 0 : this.value("base") : drag!.base ?? held!);
    const spot = (left: boolean) => { const c = side(left), [a, b, under] = [low, high, floor].map((z) => project(s, this.screen, [c[0], c[1], z])); return { x: a.x, low: a.y, high: b.y, left, floor: under.y }; };
    const right = spot(false);
    return right.x > this.screen.width - 120 ? spot(true) : right;
  }

  /** A step is 5 units, or 1 mm when there is a real size. */
  private step() { const { mmPerUnit } = this.content.space; return hasRealSize({ mmPerUnit: mmPerUnit ?? undefined }) ? 1 / mmPerUnit! : STEP_UNITS; }

  /** An arrow is pressed. → false: it is not the arrow that was meant. */
  private grab(kind: HandleKind, event: PointerEvent): boolean {
    const subject = this.subject(), at = this.spot(event);
    if (!subject || !this.editable) return false;
    if (event.pointerType === "touch") {
      // The browser gives an arrow every finger that comes near it, also one that lies on the note beside it: that one is there to move the note.
      const { x, y, width, height } = (event.currentTarget as Element).getBoundingClientRect(), beside = Math.hypot(event.clientX - x - width / 2, event.clientY - y - height / 2) > width / 2 + 7;
      if (beside || this.content.find(this.sight(at), this.camera.rise)?.ids.some((id) => this.content.selected.has(id))) { this.down(event); return false; }
      if (this.fingers(event, at)) return false;
    }
    if (this.drag) return false;
    const tilt = (this.camera.tilt * Math.PI) / 180, ids = subject.cut ? [subject.cut.noteId] : subject.part!.noteIds;
    this.anim = null;
    this.drag = { kind, pointer: event.pointerId, x: event.clientX, y: event.clientY, started: false, ids, value: this.value(kind), perPixel: unitsPerPixel(this.camera, this.screen) / Math.max(0.2, Math.sin(tilt)) };
    this.capture(event);
    return true;
  }

  private limit(kind: HandleKind, value: number): number | null {
    const { min, max } = kind === "base" ? SOLID_LIMITS.base : SOLID_LIMITS.thickness, to = round(Math.min(max, Math.max(kind === "base" ? 0 : min, value)));
    if (kind !== "depth") return to;
    const cut = this.subject()?.cut;
    return cut && to >= this.under(cut).thickness - 1e-6 ? null : to;
  }

  private dragValue(drag: Drag, y: number, free: boolean) {
    const kind = drag.kind as HandleKind, way = kind === "depth" ? -1 : 1, step = this.step(), raw = drag.value! + (drag.y - y) * drag.perPixel! * way;
    const to = this.limit(kind, free ? raw : Math.max(kind === "base" ? 0 : step, Math.round(raw / step) * step));
    drag.next = to;
    const change: Change = kind === "base" ? { base: to! } : { thickness: to ?? this.under(this.subject()!.cut!).thickness };
    this.preview(drag.ids, change);
    this.options.onDrag?.({ ids: drag.ids, ...change } as SolidPeer["drag"]);
  }

  private preview(ids: string[], change: Change) {
    for (const id of ids) this.content.changes.set(id, change);
    this.wantsPlace = true;
    this.showHandles();
    this.invalidate();
  }

  /** What was shown while it was only on this screen makes way for what is stored. */
  private letGo() {
    if (this.waiting) clearTimeout(this.waiting.timer);
    this.waiting = null;
    this.content.changes.clear();
    this.peerDrags();
    this.wantsPlace = true;
    this.showHandles();
    this.invalidate();
  }

  private edit(message: string, operations: SlateOperation[], gesture: boolean) {
    if (!operations.length || !this.editable) { this.letGo(); return; }
    // Held until the build that has it; a host that says no gives it back after a moment.
    if (this.waiting) clearTimeout(this.waiting.timer);
    this.waiting = { after: this.work.began + 1, timer: setTimeout(() => this.letGo(), 2500) };
    this.options.onEdit({ message, operations }, { gesture });
  }

  private setSolid(kind: HandleKind, ids: string[], value: number | null, gesture: boolean) {
    // The first height a body gets is also the choice of it: a real size set later leaves it standing.
    const body = kind === "thickness" ? this.subject()?.part?.body : undefined, form = value === null ? undefined : body?.form;
    const words = { thickness: `Set the ${body ? "height" : "thickness"}`, depth: "Set the depth of the hole", base: "Raise the note" }[kind];
    this.edit(value === null && kind === "base" ? "Rest the note on what holds it" : words, [{ kind: "update_nodes", target: { ids }, changes: { solid: { [kind]: value, ...(form && { form }) } } }], gesture);
  }

  private nudge(kind: HandleKind, steps: number | null, large: boolean) {
    const subject = this.subject();
    if (!subject || !this.editable) return;
    const ids = subject.cut ? [subject.cut.noteId] : subject.part!.noteIds;
    if (steps === null) { this.setSolid(kind, ids, null, false); return; }
    const to = this.limit(kind, Math.max(kind === "base" ? 0 : this.step(), this.value(kind) + steps * this.step() * (large ? 10 : 1)));
    this.preview(ids, kind === "base" ? { base: to! } : { thickness: to ?? this.under(subject.cut!).thickness });
    this.setSolid(kind, ids, to, false);
    this.announce(kind === "base" ? `Raised ${this.length(to!)}` : to === null ? "All the way through" : this.length(to));
  }

  private typed(kind: HandleKind, text: string): boolean {
    const subject = this.subject(), { mmPerUnit, unit } = this.content.space, real = hasRealSize({ mmPerUnit: mmPerUnit ?? undefined });
    if (!subject) return true;
    const ids = subject.cut ? [subject.cut.noteId] : subject.part!.noteIds;
    if (!text.trim() || (kind === "depth" && /^through$/i.test(text.trim()))) { this.setSolid(kind, ids, null, false); return true; }
    if (text.trim() === (real ? this.length(this.value(kind)) : `${Math.round(this.value(kind) * 100) / 100} units`)) return true;
    const length = real ? parseLength(text, unit) : null, plain = Number(text.replace(/\s*units?$/i, "")), value = real ? length && length.mm / mmPerUnit! : Number.isFinite(plain) && plain > 0 ? plain : null;
    if (!value) return false;
    const to = this.limit(kind, value);
    this.preview(ids, kind === "base" ? { base: to! } : { thickness: to ?? this.under(subject.cut!).thickness });
    this.setSolid(kind, ids, to, false);
    return true;
  }

  // ─── Moving notes ──────────────────────────────────────────────────

  /** The notes that move with these: all that are chosen, and each one's group, but none that is locked. */
  private together(ids: string[]): string[] {
    const { content } = this, chosen = ids.some((id) => content.selected.has(id)) ? [...content.selected] : ids, groups = new Set(chosen.map((id) => content.noteOf(id)?.options.groupId).filter(Boolean));
    const all = groups.size ? [...new Set([...chosen, ...this.options.slate.nodes.filter((n) => groups.has(n.options.groupId)).map((n) => String(n.options.id))])] : chosen;
    return all.filter((id) => !content.noteOf(id)?.options.isLocked);
  }

  /** `solid`: the numbers of these notes and of others that go with it. */
  private movePlan(ids: string[], dx: number, dy: number, solid: Map<string, Kept>): SlateOperation[] {
    const plan = ids.flatMap((id) => {
      const note = this.content.noteOf(id), own = solid.get(id), changes = note && { ...((dx || dy) && { x: round(note.x + dx), y: round(note.y - dy) }), ...(own && { solid: own }) };
      return changes && Object.keys(changes).length && !note.options.isLocked ? [{ kind: "update_nodes" as const, target: { ids: [id] }, changes }] : [];
    });
    // Those that only keep what they show: all with the same numbers in one change.
    const same = new Map<string, string[]>();
    for (const [id, own] of solid) if (!ids.includes(id) && !this.content.noteOf(id)?.options.isLocked) { const key = JSON.stringify(own); same.set(key, [...(same.get(key) ?? []), id]); }
    return [...plan, ...[...same].map(([own, ids]) => ({ kind: "update_nodes" as const, target: { ids }, changes: { solid: JSON.parse(own) } }))];
  }

  private snapped(id: string, dx: number, dy: number): { dx: number; dy: number } {
    const port = this.options.slate.options?.viewPort, size = Number(port?.gridSize) || 20, note = this.content.noteOf(id);
    if (!port?.snapToGrid || !note) return { dx, dy };
    const to = (v: number) => Math.round(v / size) * size;
    return { dx: to(note.x + dx) - note.x, dy: -(to(note.y - dy) - note.y) };
  }

  private moveBy(ids: string[], dx: number, dy: number, gesture: boolean, base?: number, aim?: Aim) {
    // What is over it or under it now, and how thick each of them is, stays as it was seen.
    const high = base === undefined ? undefined : this.content.heights(ids, base), feet = new Map<string, number>(), solid = this.content.kept(ids, dx, dy, high, aim, feet);
    for (const [id, to] of high ?? []) solid.set(id, { ...solid.get(id), base: to });
    const operations = this.movePlan(ids, dx, dy, solid);
    if (operations.length) this.show(ids, dx, dy, high ?? feet);
    // A plan holds 50 changes.
    for (let i = 0; i < operations.length; i += 50) this.edit(`${dx || dy ? "Move" : "Raise"} the note${ids.length > 1 ? "s" : ""}`, operations.slice(i, i + 50), gesture);
  }
  /** Notes in the hand: so far over the floor, and how high those of them are that go up or down. */
  private show(ids: string[], dx: number, dy: number, high?: Map<string, number>) {
    for (const id of ids) this.content.changes.set(id, { dx, dy, ...(high?.has(id) && { base: high.get(id) }) });
    this.preview([], {});
  }
  /** The same while they are dragged, for everybody: with the first of them, or on top of the body it is brought onto. */
  private hold({ ids, dx, dy, base, aim }: Drag) {
    let high = base === undefined ? undefined : this.content.heights(ids, base);
    if (aim) this.content.kept(ids, dx!, dy!, undefined, aim, (high = new Map()));
    this.show(ids, dx!, dy!, high);
    const up = aim ? high!.get(aim.id) : base;
    this.options.onDrag?.({ ids: aim ? [aim.id, ...ids.filter((id) => id !== aim.id)] : ids, dx, dy, ...(up !== undefined && { base: up }) });
  }

  /** Where a hand that holds notes has brought them. */
  private carry(drag: Drag, event: PointerEvent, at: { x: number; y: number }) {
    const { side } = drag, held = drag.found!.ids[0], sight = this.sight(at);
    if (!side) {
      const go = (x: number, y: number): [number, number] => { const to = this.snapped(held, x, y); return !event.shiftKey ? [to.dx, to.dy] : Math.abs(to.dx) > Math.abs(to.dy) ? [to.dx, 0] : [0, to.dy]; };
      const onto = this.content.onto(drag.ids, drag.lead!, sight, this.camera.rise, drag.from!, go, event.shiftKey), point = onLevel(sight, drag.from![2]);
      if (!onto && !point) return;
      [drag.dx, drag.dy] = onto?.by ?? go(point![0] - drag.from![0], point![1] - drag.from![1]);
      drag.aim = onto ? { id: drag.lead!, on: onto.on } : undefined;
      this.hold(drag);
      this.tellPointer(at);
      return;
    }
    // With the floor nearly edge-on a pixel is many units over it, so a hand that goes up lifts what it holds.
    const on = onWall(sight, drag.from!, side.along);
    if (!on) return;
    let dx = 0, dy = 0, [across, up] = event.shiftKey ? (Math.abs(on.across) > Math.abs(on.up) ? [on.across, 0] : [0, on.up]) : straight(on.across, on.up, STRAY * unitsPerPixel(this.camera, this.screen));
    if (across) {
      // (what does not go along a side of the slate stays on its line of the grid)
      const [x, y] = [across * side.along[0], across * side.along[1]], to = this.snapped(held, x, y);
      dx = Math.abs(x) < 1e-6 * Math.abs(across) ? 0 : to.dx; dy = Math.abs(y) < 1e-6 * Math.abs(across) ? 0 : to.dy;
    }
    const step = this.step(), was = side.was;
    let base: number | undefined;
    // (a height between two steps goes on to the next one the hand is on its way to, never back)
    if (was !== undefined && up) { const to = event.altKey ? was + up : Math.round((was + up) / step) * step; base = this.limit("base", (to - was) * up > 0 ? to : was)!; if (base === was) base = undefined; }
    // Over a body it is on its top at the least.
    const lid = this.content.lidUnder(drag.ids, side.lead, dx, dy, base ?? was ?? 0);
    drag.dx = dx; drag.dy = dy; drag.base = lid ? undefined : base; drag.aim = lid ? { id: side.lead, on: lid } : undefined;
    this.hold(drag);
    this.tellPointer(at);
  }

  // ─── The pointer ───────────────────────────────────────────────────

  private listen() {
    const { root } = this, on = <K extends keyof HTMLElementEventMap>(to: EventTarget, name: K | string, heard: (event: any) => void, options?: AddEventListenerOptions) => { to.addEventListener(name, heard, options); this.undo.push(() => to.removeEventListener(name, heard, options)); };
    if (!this.presenting) this.hear(on);
    on(this.scene.canvas, "webglcontextlost", (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(this.request);
      this.request = 0;
      this.dead = true;
      // Nobody waits for a shot that will never be drawn.
      this.stage?.stop();
      if (++this.lost > (this.presenting ? 0 : 1)) this.problem("context_lost", this.presenting);
    });
    on(this.scene.canvas, "webglcontextrestored", () => {
      if (this.lost > 1 && !this.presenting) return;
      this.dead = false;
      this.scene.shadowsChanged();
      if (this.stage) this.stage.revived(); else this.repaint();
    });
    if (this.calm && !this.presenting) on(this.calm, "change", () => { if (this.anim && this.still()) void this.go(this.anim.to, 0); });
    if (typeof ResizeObserver !== "undefined") { const watch = new ResizeObserver(() => this.measure()); watch.observe(root); this.undo.push(() => watch.disconnect()); }
    const { fonts } = document;
    const arrived = () => { if (this.gone) return; this.content.fontsArrived(); this.content.read(this.options.slate); this.repaint(); };
    if (fonts) { void fonts.ready.then(() => { if (this.opened || this.stage) arrived(); }); if ("addEventListener" in fonts) on(fonts, "loadingdone", arrived); }
  }
  private turned = false;

  /** The pointer, the wheel and the keys. */
  private hear(on: (to: EventTarget, name: string, heard: (event: any) => void, options?: AddEventListenerOptions) => void) {
    const { root } = this;
    on(root, "pointerdown", this.down);
    on(root, "pointermove", this.move);
    on(root, "pointerup", this.up);
    on(root, "pointercancel", this.cancel);
    on(root, "lostpointercapture", (event: PointerEvent) => { if (this.drag?.pointer === event.pointerId) this.cancel(event); });
    on(root, "pointerleave", () => { this.pointer = null; this.point(null); this.options.onPointer?.(null); });
    on(root, "wheel", this.wheel, { passive: false });
    on(root, "keydown", this.key);
    on(globalThis, "keyup", (event: KeyboardEvent) => { if (event.key === " ") { this.held = false; this.hand(); } });
    on(globalThis, "blur", () => { this.held = false; });
    on(root, "contextmenu", (event: MouseEvent) => { if (this.turned) event.preventDefault(); });
  }

  private measure() {
    const width = this.root.clientWidth || 1, height = this.root.clientHeight || 1;
    if (width === this.screen.width && height === this.screen.height) return;
    // A larger window shows more of the slate, at the same size.
    const k = height / this.screen.height, grown = this.opened ? { half: this.camera.half * k } : {};
    if (this.anim) this.anim = { ...this.anim, from: { ...this.anim.from, half: this.anim.from.half * k }, to: { ...this.anim.to, half: this.anim.to.half * k } };
    this.camera = { ...this.camera, ...grown };
    this.screen = { width, height };
    this.resize(true);
    if (this.stage) this.stage.resized(k);
    else if (this.opened) { this.wantsPaint = 1; this.draw(performance.now()); }
  }

  private spot = (event: { clientX: number; clientY: number }) => { const box = this.root.getBoundingClientRect(); return { x: event.clientX - box.left, y: event.clientY - box.top }; };
  private sight = (at: { x: number; y: number }) => ray(this.camera, this.screen, at.x, at.y);
  private capture(event: PointerEvent) { try { this.root.setPointerCapture(event.pointerId); } catch { /* the pointer is gone already */ } }

  /** The place of the last turn, and how near it was looked at. */
  private about: CameraState | null = null;
  /** Before turning, the target is put on what is in the middle of the screen, so the slate turns about what is looked at. It stays there from stroke to stroke, until somebody goes elsewhere or something is moved: a whole turn ends where it began. */
  private pivot() {
    const { about, camera } = this;
    if (about && (["x", "y", "z", "half", "spread"] as const).every((key) => about[key] === camera[key])) return;
    const middle = this.content.hit(ray(this.camera, this.screen, this.screen.width / 2, this.screen.height / 2), this.camera.rise);
    if (this.camera.lens >= 0.01) return;
    // From the side the line of sight meets the floor far behind what is looked at, and all of it would swing out of the picture: it turns about the note nearest to the middle.
    const at = this.camera.tilt > SIDE_TILT ? middle?.point ?? this.content.nearest((p) => { const { x, y } = project(this.camera, this.screen, p); return Math.hypot(x - this.screen.width / 2, y - this.screen.height / 2); }) : null;
    this.about = this.camera = at ? pivotBy(this.camera, at) : pivotOn(this.camera, middle?.point[2] ?? this.reachMiddle());
  }
  private reachMiddle = () => (this.camera.spread ? ((this.reach.min[2] + this.reach.max[2]) / 2) * this.camera.spread : 0);

  private stop() { if (this.anim) { const { done } = this.anim; this.anim = null; done(); } }

  /** The last press was a finger's. */
  private finger = false;
  /** One more finger is down, wherever. → true: there are two, which move the slate and never a note: what the first one had begun is taken back. */
  private fingers(event: PointerEvent, at: { x: number; y: number }): boolean {
    this.finger = true;
    this.touches.set(event.pointerId, at);
    this.capture(event);
    if (this.touches.size === 2) { this.dropDrag(); this.stop(); this.pinch = this.spanOf(); }
    return this.touches.size > 1;
  }

  private down = (event: PointerEvent) => {
    if (this.gone || this.dead || !this.opened) return;
    const at = this.spot(event), touch = event.pointerType === "touch";
    this.turned = false;
    this.root.focus({ preventScroll: true });
    this.finger = touch;
    if (touch && this.fingers(event, at)) return;
    if (this.drag) return;
    const found = this.content.find(this.sight(at), this.camera.rise), base = { pointer: event.pointerId, x: at.x, y: at.y, started: false, ids: found?.ids ?? [], found: found ?? undefined };
    const chosen = Boolean(found?.ids.some((id) => this.content.selected.has(id)));
    // (a board is no note, and is moved in 2D)
    let kind: Drag["kind"] = "orbit"; const note = found && this.content.noteOf(found.ids[0]);
    if (event.button === 1 || (this.held && event.button === 0)) kind = "pan";
    // A frame that is not chosen is where people put the pointer to turn the slate; one that is chosen moves.
    else if (event.button === 0 && found && this.editable && note && !note.options.isLocked && (chosen || (!touch && !(found.part && this.content.holdsOthers(found.part))))) kind = "move";
    if (event.button === 1) event.preventDefault();
    this.drag = { kind, ...base };
    if (kind === "move") this.drag.from = [found!.point[0], found!.point[1], found!.point[2]];
    this.capture(event);
  };

  private move = (event: PointerEvent) => {
    const at = this.spot(event), { drag } = this;
    if (this.touches.has(event.pointerId)) this.touches.set(event.pointerId, at);
    if (this.pinch) { this.pinchMove(); return; }
    if (!drag || drag.pointer !== event.pointerId) {
      if (event.pointerType !== "touch") { this.pointer = at; this.invalidateHover(); }
      return;
    }
    const isHandle = drag.kind === "thickness" || drag.kind === "depth" || drag.kind === "base";
    if (!drag.started) {
      if (isHandle ? Math.abs(event.clientY - drag.y) < 2 : Math.hypot(at.x - drag.x, at.y - drag.y) < SLOP) return;
      drag.started = true;
      this.stop();
      if (drag.kind === "orbit") this.pivot();
      if (drag.kind === "move") this.lift(drag);
      this.hand();
    }
    if (isHandle) { this.dragValue(drag, event.clientY, event.altKey); return; }
    if (drag.kind === "move") { this.carry(drag, event, at); return; }
    const dx = at.x - drag.x, dy = at.y - drag.y;
    drag.x = at.x; drag.y = at.y;
    this.camera = drag.kind === "pan" ? pan(this.camera, this.screen, dx, dy) : orbit(this.camera, dx, dy);
    if (drag.kind === "orbit") this.turned = true;
    this.wantsPaint = 1;
    this.invalidate();
  };

  /** Takes notes in the hand. What it does with them is decided here, by how the slate is seen, and stays so until they are let go. */
  private lift(drag: Drag) {
    const { content, camera } = this;
    if (!drag.ids.some((id) => content.selected.has(id))) this.choose(drag.ids);
    drag.ids = this.together(drag.ids);
    // The camera may have gone on since the note was pressed: what is under that place now is what is held.
    const sight = this.sight(drag), from = drag.from!, held = drag.found!.ids[0], lead = drag.lead = content.carrier(held, new Set(drag.ids)) ?? held;
    if (camera.tilt < EDGE_TILT) { drag.from = onLevel(sight, from[2]) ?? from; return; }
    const along = axes(camera).right, on = onWall(sight, from, along);
    if (on) drag.from = [from[0] + along[0] * on.across, from[1] + along[1] * on.across, from[2] + on.up];
    drag.side = { along, lead, was: content.changes.get(lead)?.base ?? content.baseOf(lead) };
    drag.ids = [lead, ...drag.ids.filter((id) => id !== lead)];
  }

  private up = (event: PointerEvent) => {
    this.touches.delete(event.pointerId);
    if (this.pinch) { if (this.touches.size < 2) { this.pinch = null; this.repaint(); } return; }
    const { drag } = this;
    if (!drag || drag.pointer !== event.pointerId) return;
    this.drag = null;
    if (!drag.started) { if (event.button === 0 && !["thickness", "depth", "base", "pan"].includes(drag.kind)) this.tap(drag, event); this.hand(); return; }
    this.options.onDrag?.(null);
    if (drag.kind === "move" && (drag.dx || drag.dy || drag.base !== undefined)) this.moveBy(drag.ids, drag.dx!, drag.dy!, true, drag.base, drag.aim);
    else if (drag.next !== undefined) this.setSolid(drag.kind as HandleKind, drag.ids, drag.next, true);
    else if (drag.kind === "move") this.letGo();
    this.showHandles();
    this.hand();
    this.repaint();
  };

  private cancel = (event: PointerEvent) => {
    this.touches.delete(event.pointerId);
    if (this.touches.size < 2) this.pinch = null;
    if (this.drag?.pointer === event.pointerId) this.dropDrag();
  };
  /** Gives up what is being dragged: everything is where it was. */
  private dropDrag() {
    const { drag } = this;
    this.drag = null;
    if (drag?.started && drag.kind !== "orbit" && drag.kind !== "pan") { this.options.onDrag?.(null); this.letGo(); }
    this.hand();
    this.repaint();
  }

  private tap(drag: Drag, event: PointerEvent) {
    const { found } = drag, now = event.timeStamp, id = found?.ids[0] ?? "", again = id && this.lastTap.id === id && now - this.lastTap.at < TWICE.ms && Math.hypot(drag.x - this.lastTap.x, drag.y - this.lastTap.y) < TWICE.px;
    this.lastTap = { at: again ? 0 : now, id, x: drag.x, y: drag.y };
    if (again) { this.options.onOpenIn2D(id); return; }
    const { selected } = this.content;
    if (!found || !this.content.noteOf(id)) { if (selected.size && !event.shiftKey) this.choose([]); return; }
    if (!event.shiftKey) { this.choose(found.ids); return; }
    const all = found.ids.every((one) => selected.has(one));
    this.choose(all ? [...selected].filter((one) => !found.ids.includes(one)) : [...new Set([...selected, ...found.ids])]);
  }

  private spanOf() { const [a, b] = [...this.touches.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, apart: Math.max(10, Math.hypot(a.x - b.x, a.y - b.y)) }; }
  private pinchMove() {
    if (this.touches.size < 2) return;
    const now = this.spanOf(), was = this.pinch!;
    this.camera = zoomAt(pan(this.camera, this.screen, now.x - was.x, now.y - was.y), this.screen, now.x, now.y, now.apart / was.apart);
    this.pinch = now;
    this.wantsPaint = 1;
    this.invalidate();
  }

  /** As in 2D: scroll moves the slate; with Ctrl, Command or a pinch it comes nearer, about the pointer. */
  private wheel = (event: WheelEvent) => {
    if (!this.opened) return;
    event.preventDefault();
    this.stop();
    this.wheeled = performance.now();
    const at = this.spot(event), unit = event.deltaMode === 1 ? 17 : event.deltaMode === 2 ? 53 : 1;
    this.camera = event.ctrlKey || event.metaKey ? zoomAt(this.camera, this.screen, at.x, at.y, Math.exp(-event.deltaY * unit * 0.0025)) : pan(this.camera, this.screen, -event.deltaX * unit, -event.deltaY * unit);
    this.repaint();
  };

  private hovering = 0;
  private invalidateHover() { if (!this.hovering) { this.hovering = requestAnimationFrame(() => { this.hovering = 0; if (!this.gone && this.pointer && !this.drag) { this.point(this.pointer); this.tellPointer(this.pointer); } }); this.undoHover = () => cancelAnimationFrame(this.hovering); } }
  private undoHover = () => {};

  private point(at: { x: number; y: number } | null) {
    const found = at && this.opened ? this.content.find(this.sight(at), this.camera.rise) : null, key = found?.key ?? "";
    this.overNote = found;
    if (key !== this.content.hover) { this.content.hover = key; this.wantsPlace = true; this.invalidate(); }
    this.hand();
  }
  private overNote: Found | null = null;

  private hand() {
    const kind = this.drag?.started ? this.drag.kind : null, over = this.overNote;
    this.root.dataset.hand = kind === "move" ? "move" : kind ? "grabbing" : this.held ? "grab" : over ? (this.editable && over.ids.some((id) => this.content.selected.has(id)) ? "move" : "pointer") : "grab";
  }

  /** Others see this pointer where it is on the slate, whatever it is over. */
  private tellPointer(at: { x: number; y: number }) {
    if (!this.options.onPointer) return;
    const sight = this.sight(at), found = this.content.find(sight, this.camera.rise);
    if (found) { this.options.onPointer(this.content.onSlate(found)); return; }
    const floor = onLevel(sight, 0);
    this.options.onPointer(floor ? { x: floor[0], y: -floor[1] } : null);
  }

  // ─── The keyboard ──────────────────────────────────────────────────

  private key = (event: KeyboardEvent) => {
    if (event.target !== this.root || !this.opened) return;
    const { content } = this, taken = () => { event.preventDefault(); event.stopPropagation(); }, plain = !event.ctrlKey && !event.metaKey && !event.altKey;
    if (event.key === " " && plain) { taken(); this.held = true; this.hand(); return; }
    if (event.key === "Tab" && plain) {
      const all = [...[...content.parts.values()].map((p) => p.noteIds), ...content.cuts.map((c) => [c.noteId])], at = all.findIndex((ids) => ids.some((id) => content.selected.has(id))), next = at < 0 ? (event.shiftKey ? -1 : 0) : at + (event.shiftKey ? -1 : 1);
      // Past the last note, Tab goes on to the rest of the page.
      if (next < 0 || next >= all.length) return;
      taken();
      this.choose(all[next], true);
      this.keepInSight(new Set(all[next]));
      return;
    }
    if (event.key === "Escape") {
      if (this.drag?.started) { taken(); this.dropDrag(); return; }
      // With nothing chosen, Escape is the page's: it goes back to 2D.
      if (content.selected.size) { taken(); this.choose([], true); }
      return;
    }
    if (event.key === "Enter" && content.selected.size === 1 && plain) { taken(); this.options.onOpenIn2D([...content.selected][0]); return; }
    if (!content.selected.size || !this.editable) return;
    const arrows: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }, way = arrows[event.key];
    if (way && plain) {
      taken();
      const port = this.options.slate.options?.viewPort, size = (port?.snapToGrid ? Number(port.gridSize) || 20 : this.step()) * (event.shiftKey ? 10 : 1);
      // The arrow that points right on the screen moves to the right on the screen: to the nearest side of the slate.
      const quarter = Math.round(this.camera.turn / 90), turns = ((quarter % 4) + 4) % 4, [x, y] = [[way[0], way[1]], [-way[1], way[0]], [-way[0], -way[1]], [way[1], -way[0]]][turns], ids = this.together([...content.selected]);
      const held = content.changes.get(ids[0]);
      this.moveBy(ids, (held?.dx ?? 0) + x * size, (held?.dy ?? 0) + y * size, false);
      const note = content.noteOf(ids[0]);
      if (note) this.announce(`Moved to ${Math.round(note.x + (held?.dx ?? 0) + x * size)}, ${Math.round(note.y - (held?.dy ?? 0) - y * size)}`);
      return;
    }
    if ((event.key === "PageUp" || event.key === "PageDown") && plain) { taken(); this.nudge(this.subject()?.cut ? "depth" : "thickness", event.key === "PageUp" ? 1 : -1, event.shiftKey); }
  };

  private keepInSight(ids: Set<string>) {
    const seen = this.content.corners(ids).map((p) => project(this.goal, this.screen, p)), { width, height } = this.screen;
    if (seen.every((p) => p.x > 0 && p.y > 0 && p.x < width && p.y < height - this.covered)) return;
    const margin = this.margins(); margin.bottom = Math.max(margin.bottom, this.covered + 16);
    const at = fitPoints(this.goal, this.screen, this.content.corners(ids), margin), half = Math.max(at.half, this.goal.half);
    // (the middle of what is free, seen from as far as before)
    const { up } = axes(at), by = ((margin.top - margin.bottom) * (half - at.half)) / height;
    void this.go({ ...at, x: at.x + up[0] * by, y: at.y + up[1] * by, z: at.z + up[2] * by, half }, MOVE_MS);
  }

  private describe(id: string): string {
    const { content } = this, part = content.partOf(id), cut = content.cutOf(id);
    if (cut) return `Hole, ${cut.depth === null ? "all the way through" : `${this.length(cut.depth)} deep`}${cut.solidIds.length ? `, in ${this.under(cut).name}` : ", with nothing solid around it"}`;
    if (!part) return content.noteOf(id)?.text || "Flat note";
    const { min, max } = part.shape, on = part.restsOn && content.parts.get(part.restsOn)?.name;
    return `${part.name}, ${this.length(max[0] - min[0])} by ${this.length(max[1] - min[1])}, ${this.length(part.thickness)} ${part.body ? "high" : "thick"}, ${on ? `on top of ${on}` : part.base ? `raised ${this.length(part.base)}` : "on the floor"}`;
  }

  private announce(text: string) { this.voice.textContent = text; }

  // ─── Other people, and suggestions ─────────────────────────────────

  setPeers(users: SolidPeer[]) {
    if (this.gone || this.presenting) return;
    this.users = users;
    this.peers.set(users, this.still());
    if (this.peerDrags()) this.wantsPlace = true;
    this.invalidate();
  }

  private dragged = new Set<string>();
  /** What others are dragging now, shown as they drag it and in their color. → whether anything changed */
  private peerDrags(): boolean {
    const mine = new Set(this.drag?.started || this.waiting ? this.drag?.ids ?? [...this.content.changes.keys()].filter((id) => !this.dragged.has(id)) : []), before = this.dragged;
    for (const id of before) if (!mine.has(id)) this.content.changes.delete(id);
    this.dragged = new Set();
    for (const { drag, color } of this.users) if (Array.isArray(drag?.ids)) { const high = Number.isFinite(drag.base) ? this.content.heights(drag.ids, drag.base!) : null; for (const id of drag.ids) if (!mine.has(id)) {
      // Theirs, from the room: only what is a number is one.
      const change: Change = { color: cssColor(color) };
      for (const key of ["thickness", "dx", "dy"] as const) if (Number.isFinite(drag[key])) change[key] = drag[key];
      if (high?.has(id)) change.base = high.get(id);
      this.dragged.add(id);
      this.content.changes.set(id, change);
    } }
    return before.size + this.dragged.size > 0;
  }

  private tagGhosts() {
    const now = new Set(this.asked.map((g) => g.id));
    for (const [id, el] of this.ghostTags) if (!now.has(id)) { el.remove(); this.ghostTags.delete(id); }
    for (const ghost of this.asked) {
      const known = this.ghostTags.get(ghost.id), el = known ?? make("div", "sbv-at sbv-ghost", this.over), name = el.querySelector("b") ?? document.createElement("b");
      name.textContent = ghost.label ?? "Suggestion";
      if (known) continue;
      el.style.setProperty("--sbv-ghost", GHOST_COLOR.light);
      el.append(name);
      if (this.options.onGhost && !this.options.readOnly) for (const [answer, words] of [["keep", "Keep"], ["discard", "Discard"]] as const) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = words;
        button.addEventListener("pointerdown", (event) => event.stopPropagation());
        button.addEventListener("click", () => this.options.onGhost!(ghost.id, answer));
        el.append(button);
      }
      this.ghostTags.set(ghost.id, el);
    }
  }

  destroy() {
    if (this.gone) return;
    this.gone = true;
    this.stop();
    cancelAnimationFrame(this.request);
    this.undoHover();
    if (this.waiting) clearTimeout(this.waiting.timer);
    clearTimeout(this.rested);
    for (const undo of this.undo) undo();
    this.content.pictures.clear();
    this.root.remove();
    this.stage?.dispose();
    this.scene.dispose();
  }
}
