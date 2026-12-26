/**
 * Scenes: a camera that is free, all the way round and from below, light and a space to set, and moving all of it by
 * hand. A file of its own, fetched by the stage (solid-stage.ts) when a shot asks for any of it; until then, and for every
 * talk without it, nothing here is there. What moves is numbers on the stage's own curve (stage/windows.ts), so one scene
 * glides into the next, also when Next is pressed on the way.
 */
import type { BufferAttribute, BufferGeometry, Mesh, ShaderMaterial } from "three";
import type { Margins, SolidScenes, SolidShot, ViewBox } from "../types";
import type { Body } from "./bodies/forms";
import type { CameraState, V3 } from "./camera";
import type { Stage } from "./solid-stage";
import type { StageLook } from "./stage/looks";
import type { Moving } from "./stage/windows";
import { closed, even } from "./scenes/back";
import { depth, everyVertex, floor, SPACE, surface, words } from "./scenes/glsl";

const RAD = Math.PI / 180;
/** After the stage's own numbers: how high the target is, the turn at which words turn round, strength, warmth, how much of the space there is, of the ground in it, its two colors, and how much of each pattern. */
const M = { high: 0, edge: 1, dark: 2, warmth: 3, space: 4, paper: 5, top: 6, low: 9, kind: 12 } as const;
const KINDS = ["stars", "grain", "grid"] as const;
const WINDOW: Moving[] = ["travel", "angle", "shadow", "shadow"];
/** Words turn round as the camera passes the side, over so many degrees; a scene that rests so near to it keeps them whole. */
const SIDE = 95, BAND = 5, CLEAR = 12;
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v)), smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const share = (v: unknown, otherwise: number, min = 0, max = 1) => (typeof v === "number" && Number.isFinite(v) ? clamp(v, min, max) : otherwise);
/** How far from straight ahead a turn is, 0 to 180. */
const round = (turn: number) => ((turn % 360) + 360) % 360, away = (turn: number) => Math.abs(round(turn + 180) - 180);
const WARM: V3 = [1, 0.8, 0.54], COOL: V3 = [0.72, 0.87, 1.06];
/** From warm to cool is one curve too: each comes in from white with no corner. */
const tinge = (v: number) => (v > 0 ? v * v * (2 - v) : 0);

/** A state with what its shot says of the light and the space. */
type Scene = CameraState & Pick<SolidShot, "light" | "space">;

export class Scenes implements SolidScenes {
  private readonly from: number;
  private readonly back: Mesh;
  private readonly bodies = new WeakMap<Body, Body>();
  private readonly evens = new WeakMap<Body, ReturnType<typeof even>>();

  constructor(private readonly stage: Stage) {
    const { scene } = stage.view, { u } = scene;
    this.from = stage.order.WHOLE;
    const numbers = { uSeen: { value: 1 }, uThrough: { value: 1 }, uSpace: { value: 0 }, uPaper: { value: 1 }, uSpaceTop: { value: [1, 1, 1] }, uSpaceLow: { value: [1, 1, 1] }, uKind: { value: [0, 0, 0] }, uSky: { value: [0, 0, 1] }, uFace: { value: 0 }, uTint: { value: [1, 1, 1] }, uHigh: { value: 0 } };
    Object.assign(u, numbers);
    const solids = [scene.solid, scene.glass] as Mesh[], stuck = [scene.stickers, scene.glassStickers] as Mesh[];
    // Worked out first: if one of them does not fit, none is changed and the talk goes on as it was.
    const made = (scene.scene.children as Mesh[]).flatMap((mesh) => ([mesh.material, mesh.customDepthMaterial] as ShaderMaterial[]).filter(Boolean).map((material) => {
      let { vertexShader: vertex, fragmentShader: fragment } = material;
      if (vertex.includes("uniform sampler2D uNotes")) vertex = everyVertex(vertex);
      if (material === mesh.material) {
        if (mesh === scene.glassDepth) vertex = depth(vertex);
        else if (solids.includes(mesh)) { vertex = surface.vertex(vertex); fragment = surface.fragment(fragment); }
        if (stuck.includes(mesh)) vertex = words(vertex);
        if (mesh === scene.floor) fragment = floor(fragment);
      }
      return { material, vertex, fragment };
    }));
    for (const { material, vertex, fragment } of made) { material.vertexShader = vertex; material.fragmentShader = fragment; Object.assign(material.uniforms, numbers); material.needsUpdate = true; }
    this.back = scene.mesh(scene.material(SPACE.vertex, SPACE.fragment, 0, { transparent: true, depthWrite: false }), -1, scene.floor.geometry);
    this.put(M.edge, SIDE); this.put(M.dark, 1); this.put(M.paper, 1);
    stage.bodies!.close = (body) => { let one = this.bodies.get(body); if (!one) { this.bodies.set(body, (one = closed(body))); this.bodies.set(one, one); } return one; };
  }
  private put(k: number, value: number) { this.stage.whole.set(this.from + k, value); }

  /** Its programs are made out of sight; then what is on screen is drawn with them, the same picture. */
  async begin(): Promise<this> {
    const { stage } = this, { view } = stage, { scene } = view;
    stage.compiled = false;
    this.back.visible = true;
    if (scene.renderer) await scene.programs([scene.scene]);
    this.back.visible = false;
    if (view.gone || !stage.bodies) return this;
    stage.more = this;
    stage.bodies.ready = false;
    if (stage.opened) stage.refit(stage.goal);
    return this;
  }

  // ─── What the stage asks ───────────────────────────────────────────

  /** A shot's state, where the camera may go anywhere. Flat is flat: straight above, the right way up. */
  state(to: SolidShot, at: CameraState): CameraState {
    if (at.rise <= 0) return { ...at, tilt: 0, lens: 0, spread: 0 };
    return { ...at, z: share(to.frame.z, 0, -1e5, 1e5), tilt: share(to.tilt, 0, 0, 180), ...((to.light || to.space) && { light: at.light, scene: { light: to.light, space: to.space } }) } as CameraState;
  }

  /** The whole picture's numbers with the scene's own after them. */
  whole(all: number[], at: CameraState, look: StageLook) {
    const { stage, from } = this, { N } = stage.order, { kit, view, whole } = stage, { light, space } = (at as unknown as { scene?: Pick<Scene, "light" | "space"> }).scene ?? {}, on = at.rise > 0, was = (k: number) => whole.b[from + k];
    if (on && light) {
      all[N.from] = share(light.from, all[N.from], -1e4, 1e4);
      all[N.off] = 90 - share(light.high, 90 - all[N.off], 25, 86);
    }
    // The short way round, as the camera's turn has it.
    if (on) all[N.from] = kit.nearestTurn(stage.opened ? whole.at(N.from, stage.clock) : all[N.from], all[N.from]);
    const turn = away(at.turn), edge = !on || Math.abs(turn - SIDE) >= CLEAR ? SIDE : turn < SIDE ? turn + CLEAR : turn - CLEAR;
    const linear = (color: string) => kit.cssColor(color, [...(view.scene.u.uGround.value as V3), 1]).slice(0, 3).map((c) => c ** 2.2);
    // With none asked for, a camera that sees past the end of the floor finds the floor's own color there.
    const past = on && (space || at.tilt + 17.5 * at.lens > 63), top = past ? (space ? linear(String(space.top)) : linear("").map((c, k) => Math.min(1, c * look.floor[k]))) : [0, 1, 2].map((k) => was(M.top + k)), low = past ? (space?.low ? linear(String(space.low)) : top) : [0, 1, 2].map((k) => was(M.low + k));
    const kinds = KINDS.map((name, k) => (past ? Number(space?.pattern === name) : was(M.kind + k)));
    if (past && !(whole.at(from + M.space, stage.clock) > 0.002)) [...top, ...low, ...kinds].forEach((c, k) => this.put(M.top + k, c));
    all.push(at.z, edge, on ? share(light?.strength, 1, 0, 2) : was(M.dark), on ? share(light?.warmth, 0, -1, 1) : was(M.warmth), past ? 1 : 0, past ? share(space?.floor, 1) : was(M.paper), ...top, ...low, ...kinds);
  }
  window = (i: number): Moving | undefined => WINDOW[i - this.from];
  private n = (k: number) => this.stage.whole.at(this.from + k, this.stage.clock);
  high = () => this.n(M.high);

  /** Whether what stands with nothing round it leans the other way there. */
  behind = ({ turn = 0 }: Omit<SolidShot, "frame">) => away(turn) > SIDE;
  /** What a note shows on its back (surface in scenes/glsl.ts); below zero, a title that leans to whoever reads it, by its height. */
  turns(i: number): number {
    const one = this.stage.bodies?.worn[i];
    if (one && this.stage.leans(one)) return -one.h;
    const is = one && this.evenOf(one.body);
    return is?.across ? (is.down ? 0.25 : 0.15) + (one!.body.kind === "relief" ? 1 : 0) : 0;
  }
  private evenOf(body: Body) { let is = this.evens.get(body); if (!is) this.evens.set(body, (is = even(body))); return is; }

  /** The middle each note's words turn over about: the note's, where its outline allows it, or their own; a title that leans the other way turns with all of its place, wherever its words are in it. What holds others keeps its title in the margin it has. */
  places(places: BufferGeometry, stickers: ReadonlyArray<{ item: number; x: number; y: number }>) {
    const { box } = places.attributes, mid = new Float32Array(2 * stickers.length), { bodies, view: { content } } = this.stage;
    stickers.forEach(({ item, x, y }, i) => {
      const one = bodies?.worn[item], { part } = content.entries[item], is = one && !(part && content.holdsOthers(part)) && this.evenOf(one.body);
      mid.set(one && this.stage.leans(one) ? [one.x, one.y] : is && is.across ? [one.x, is.down ? one.y : y] : [x, y], 2 * i);
    });
    places.setAttribute("mid", new (box.constructor as new (array: ArrayLike<number>, size: number) => BufferAttribute)(mid, 2));
  }

  /** Last of all, before a frame is drawn. */
  pose(s: CameraState) {
    const { n, stage } = this, { scene } = stage.view, { u } = scene, up = Math.cos(s.tilt * RAD), strength = n(M.dark), warmth = n(M.warmth), color = (k: number) => [n(k), n(k + 1), n(k + 2)].map((c) => Math.max(0, c));
    const edge = n(M.edge), tint = WARM.map((c, k) => 1 + (c - 1) * tinge(warmth) + (COOL[k] - 1) * tinge(-warmth));
    u.uFace.value = smooth(edge - BAND, edge + BAND, away(s.turn));
    u.uSeen.value = smooth(0, 0.069, up);
    const through = 1 - 0.75 * smooth(0.03, 0.35, -up); u.uThrough.value = through;
    if (through < 1 && scene.solid.visible) for (const mesh of [scene.glass, scene.glassDepth, scene.glassStickers]) mesh.visible = true;
    u.uHigh.value = -0.35 * up;
    u.uTint.value = tint;
    u.uFloorPool.value = u.uFloorPool.value.map((c: number, k: number) => c * tint[k]);
    if (strength !== 1) {
      for (const name of ["uShadow", "uFloor"]) u[name].value = Math.min(0.92 * s.light, u[name].value * strength);
      const { x, y } = u.uWall.value, less = (wall: number) => 1 - (1 - wall) * Math.min(1.4, 0.35 + 0.65 * strength);
      u.uWall.value.set(Math.max(0.08, less(x)), less(y)); u.uRim.value.x *= strength; u.uHem.value *= Math.min(1, 0.4 + 0.6 * strength);
    }
    u.uSpace.value = clamp(n(M.space), 0, 1); u.uPaper.value = n(M.paper); u.uSpaceTop.value = color(M.top); u.uSpaceLow.value = color(M.low); u.uKind.value = color(M.kind);
    u.uSky.value = [s.turn / 360, s.tilt / 600, stage.view.screen.width / Math.max(1, stage.view.screen.height)];
    this.back.visible = u.uSpace.value > 0.001;
    scene.floor.visible &&= u.uSeen.value > 0;
  }

  /** As the stage's (stage/frame.ts), for any angle: the target may be anywhere, not only on the slate. */
  frameFor(points: V3[], to: Omit<SolidShot, "frame">, margin: Margins): ViewBox & { z: number } {
    const { kit, view: { screen } } = this.stage, { axes, FLAT, project, unitsPerPixel, ZOOM } = kit, wide = Math.max(1, screen.width - margin.left - margin.right), tall = Math.max(1, screen.height - margin.top - margin.bottom);
    const span = [0, 1, 2].map((k) => [Math.min(...points.map((p) => p[k])), Math.max(...points.map((p) => p[k]))]), least = screen.height / 2 / ZOOM.max;
    let s = { ...FLAT, ...kit.angleOf(to), tilt: share(to.tilt, 0, 0, 180), x: (span[0][0] + span[0][1]) / 2, y: (span[1][0] + span[1][1]) / 2, z: (span[2][0] + span[2][1]) / 2, half: Math.max(least, 2 * Math.hypot(...span.map(([a, b]) => b - a))) } as CameraState, best: CameraState | null = null;
    const { right, up } = axes(s);
    for (let round = 0; round < 80; round++) {
      let l = Infinity, r = -Infinity, t = Infinity, b = -Infinity;
      for (const p of points) { const at = project(s, screen, p); l = Math.min(l, at.x); r = Math.max(r, at.x); t = Math.min(t, at.y); b = Math.max(b, at.y); }
      const k = Math.max((r - l) / wide, (b - t) / tall), dx = (l + r) / 2 - margin.left - wide / 2, dy = (t + b) / 2 - margin.top - tall / 2;
      if (k <= 1 + 1e-4 && Math.abs(dx) + (r - l) / 2 <= wide / 2 + 0.1 && Math.abs(dy) + (b - t) / 2 <= tall / 2 + 0.1 && (!best || s.half < best.half)) best = s;
      if (Math.abs(k - 1) < 1e-5 && Math.abs(dx) + Math.abs(dy) < 0.01) break;
      const units = unitsPerPixel(s, screen);
      s = { ...s, x: s.x + right[0] * dx * units - up[0] * dy * units, y: s.y + right[1] * dx * units - up[1] * dy * units, z: s.z - up[2] * dy * units, half: Math.max(s.half * clamp(k, 0.6, 1.8), least) };
    }
    return this.frame(best ?? s);
  }
  private frame(s: CameraState) { const { width, height } = this.stage.view.screen, tall = 2 * s.half, wide = (tall * width) / Math.max(1, height); return { x: s.x - wide / 2, y: -s.y - tall / 2, width: wide, height: tall, z: s.z }; }

  /** For a page with a clock of its own: a file of its own. */
  timed() { return import("./solid-timed").then(({ Timed }) => new Timed(this.stage).begin(), () => null); }

  // ─── By hand ───────────────────────────────────────────────────────

  now(): SolidShot {
    const { stage } = this, { N } = stage.order, s = stage.view.camera;
    const { space } = (stage.goal as unknown as { scene?: Pick<Scene, "space"> }).scene ?? {}, at = (i: number) => stage.whole.at(i, stage.clock);
    return { frame: this.frame(s), turn: s.turn, tilt: s.tilt, lens: s.lens, rise: stage.goal.rise, spread: stage.goal.spread, look: stage.lookName, light: { from: round(at(N.from)), high: 90 - at(N.off), strength: this.n(M.dark), warmth: this.n(M.warmth) }, ...(space && { space }) };
  }

  hand(to: SolidShot) {
    const { stage } = this, { N, LOOK_AT, WHOLE } = stage.order, { whole, view } = stage;
    if (!stage.opened || !stage.bodies?.ready || stage.goal.rise <= 0) return;
    // How high things stand and which look it is are a shot's to change.
    const at = stage.stateOf({ ...to, rise: stage.goal.rise, spread: stage.goal.spread }), all = Array.from(whole.b.subarray(0, WHOLE)), k = N.look + LOOK_AT.floor;
    [at.x, at.y, at.half, at.turn, at.tilt, at.lens].forEach((value, i) => { all[i] = value; });
    this.whole(all, at, { floor: all.slice(k, k + 3) } as unknown as StageLook);
    stage.goal = at; stage.swoop = 0; stage.sway = undefined;
    all.forEach((value, i) => { if (i < N.spread || i === N.from || i === N.off || i >= WHOLE) whole.set(i, value); });
    this.put(M.edge, SIDE);
    view.invalidate();
  }
}
