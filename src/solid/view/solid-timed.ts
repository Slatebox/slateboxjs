/**
 * A page that plays by a clock of its own (shot's `clock`): what comes inside a shot, words the page writes, and light
 * that is seen. A file of its own, fetched when a page asks for it (SolidScenes.timed), so a presentation without a
 * clock is what it was. Nothing here keeps time: a moment is the page's clock and nothing else, so any second is one
 * picture however it is come to.
 */
import type { BufferGeometry, Mesh, Object3D, ShaderMaterial } from "three";
import type { SolidComing, SolidLamp, SolidTimed } from "../types";
import type { Stage } from "./solid-stage";

type V3 = readonly [number, number, number];
/** The stage's clock where nothing moves (FOREVER there). */
const REST = 1e7;
/** To a note: its foot, its height, its light and how much of it is seen (NOTE in ./solid-stage.ts). */
const NOTE = 4, TALL = 1, LIGHT = 2, SEEN = 3;
/** One that gets up goes a little past its height and back. */
const SPRING = 3.4, UP_MS = 620;
/** Texels of an item and of a line in the view's tables, and the numbers in one (./scene.ts). */
const ITEM = 8 * 4, LINE = 3 * 4;
/** A soft move's own clock (pace in stage/windows.ts; a test holds the two together). */
export const paced = (ms: number, soft: boolean, at: number) => (soft && at < ms ? ms * (1 - (1 - at / ms) ** 1.8) : at);

// ─── The programs of the light ───────────────────────────────────────
const HEAD = /* glsl */ `uniform vec3 uAt, uTo; uniform vec2 uWide; uniform float uPower; varying vec2 vAt; varying float vFace;`;
const OUT = /* glsl */ `gl_FragColor = vec4(vec3(1., .86, .52) * p * uPower, 0.); }`;
/** From one point to another, turned about itself to whoever looks. */
const SHAFT = [/* glsl */ `${HEAD} void main() {
  vAt = position.xy;
  vec3 a = (viewMatrix * vec4(uAt, 1.)).xyz, b = (viewMatrix * vec4(uTo, 1.)).xyz, on = mix(a, b, position.x), eye = isOrthographic ? vec3(0., 0., 1.) : -normalize(on), way = normalize(b - a), side = cross(way, eye);
  float s = length(side); vFace = max(0., dot(way, eye));
  on += (s > 1e-4 ? side / s : vec3(1., 0., 0.)) * position.y * mix(uWide.x, uWide.y, position.x);
  gl_Position = projectionMatrix * vec4(on, 1.);
}`, /* glsl */ `${HEAD} void main() { float v = vAt.y, u = vAt.x, across = exp(-v * v * 4.2) * (1. - smoothstep(.72, 1., abs(v))), core = exp(-v * v * 26.) * .55, along = pow(1. - u, 1.35) * smoothstep(0., .012, u) + .16 * (1. - u) * exp(-u * 14.), p = (across * .5 + core) * along * (1. + 1.6 * pow(vFace, 6.)); ${OUT}`];
const GLOW = [/* glsl */ `${HEAD} void main() { vAt = vec2(position.x * 2. - 1., position.y); vFace = 0.; vec4 p = viewMatrix * vec4(uAt, 1.); p.xy += vAt * uWide.x; gl_Position = projectionMatrix * p; }`,
  /* glsl */ `${HEAD} void main() { float d = length(vAt), p = pow(max(0., 1. - d), 2.6) * .55 + exp(-d * d * 60.) * .9; ${OUT}`];
/** What a beam does to the ground it crosses. */
const POOL = [/* glsl */ `${HEAD} void main() { vAt = position.xy; vFace = 0.; vec3 way = uTo - uAt; vec2 on = normalize(way.xy), side = vec2(-on.y, on.x); gl_Position = projectionMatrix * viewMatrix * vec4(uAt.xy + on * position.x * length(way.xy) * 1.12 + side * position.y * uWide.y * 1.7, 21., 1.); }`,
  /* glsl */ `${HEAD} void main() { float u = vAt.x, v = vAt.y / max(.12, u), p = exp(-v * v * 5.) * smoothstep(.16, .5, u) * (1. - smoothstep(.72, 1., u)) * .42; ${OUT}`];
type Kind = "glow" | "fire" | "shaft" | "pool";
const CODE: Record<Kind, string[]> = { glow: GLOW, fire: GLOW, shaft: SHAFT, pool: POOL };
/** three's own numbers for adding light and for both sides: this file takes nothing from three but its types. */
const ADD = 2, BOTH_SIDES = 2;
const RAD = Math.PI / 180;

export class Timed implements SolidTimed {
  private how: { ms?: number; feel?: string; clock?: () => number } = {};
  private asked: () => readonly SolidLamp[] = () => [];
  private called: () => void = () => {};
  private readonly own: Object3D; private readonly made = new Map<Kind, Mesh[]>(); private sheet: BufferGeometry;
  /** What is out of its place now, to be put back. */
  private away: Array<{ data: Float32Array; at: number; was: number; is: number }> = [];

  constructor(private readonly stage: Stage) {
    const { scene } = stage.view, set = stage.set.bind(stage), shot = stage.shot.bind(stage), pose = stage.pose.bind(stage), show = scene.show.bind(scene);
    this.own = new (scene.scene.constructor as new () => Object3D)();
    // Strips from 0 to 1, enough of them that a wide angle bends none.
    const { position } = scene.solid.geometry.attributes, list: number[] = [], many = 96;
    for (let k = 0; k < many; k++) for (const [a, b] of [[0, -1], [1, -1], [1, 1], [0, -1], [1, 1], [0, 1]]) list.push((k + a) / many, b, 0);
    let Plain = scene.solid.geometry.constructor as new () => BufferGeometry;
    // (a geometry of any kind is a BufferGeometry at the bottom)
    for (let up = Object.getPrototypeOf(Plain); up?.prototype?.isBufferGeometry; up = Object.getPrototypeOf(up)) Plain = up;
    this.sheet = new Plain();
    this.sheet.setAttribute("position", new (position.constructor as new (list: number[], size: number) => typeof position)(list, 3));
    stage.shot = (to, how = {}) => { this.how = how; return shot(to, how); };
    stage.set = (...what) => { set(...what); this.come(what[1].to.comes, what[3]); };
    stage.pose = () => this.during(() => { this.move(); pose(); });
    scene.show = () => { show(); if (stage.kept || !stage.opened) return; this.shine(); this.called(); };
    // (what is on screen may have been set before there was anyone to bring what comes)
    if (stage.opened) stage.refit(stage.goal);
  }

  /** The programs are made before the first light is seen. */
  async begin(): Promise<this | null> {
    const { scene } = this.stage.view;
    for (const kind of Object.keys(CODE) as Kind[]) this.next(kind, 0);
    if (scene.renderer) await scene.programs([this.own as never]);
    return this.stage.view.gone ? null : this;
  }

  // ─── Time ──────────────────────────────────────────────────────────

  /** The clock goes on while a shot stands, and a picture made out of sight is one at rest. */
  private during<T>(call: () => T): T {
    const { stage, how } = this, was = stage.clock;
    if (was >= REST && how.clock && !stage.kept) stage.clock = Math.max((how.ms ?? 0) + 1, how.clock());
    try { return call(); } finally { stage.clock = was; }
  }
  private who(ids: readonly string[]) {
    const wanted = new Set(ids), out: number[] = [];
    this.stage.view.content.entries.forEach(({ part, flat }, i) => { if ((part?.noteIds ?? (flat ? [flat.noteId] : [])).some((id) => wanted.has(id))) out.push(i); });
    return out;
  }
  private come(comes: readonly SolidComing[] | undefined, ms: number) {
    if (!comes?.length) return;
    const { stage, how } = this, { notes } = stage, when = (at: number) => paced(ms || (how.ms ?? 0), how.feel === "soft", at);
    for (const { ids, at, ms: long, how: way } of comes) {
      const from = when(at), to = Math.max(from + 1, when(at + long)), put = (k: number, a: number, b: number, v = 0, end = to) => { notes.a[k] = a; notes.b[k] = b; notes.v[k] = v; notes.from[k] = from; notes.long[k] = end - from; };
      if (way !== "move") for (const i of this.who(ids)) {
        const o = NOTE * i, tall = notes.b[o + TALL];
        // (one that is out of sight here stays so)
        if (!notes.b[o + SEEN]) continue;
        if (way === "light") { put(o + LIGHT, notes.a[o + LIGHT], 1); continue; }
        notes.set(o, notes.b[o]);
        // (the shader has one length for a note's light and for how much of it is seen)
        put(o + SEEN, 0, 1); put(o + LIGHT, notes.b[o + LIGHT], notes.b[o + LIGHT]);
        if (way === "stand") put(o + TALL, 0.02 * tall, tall, SPRING * tall, when(at + UP_MS)); else notes.set(o + TALL, tall);
      }
    }
    stage.send();
  }

  /** A thing that is moved by hand goes there with its words; its lines are drawn when it is put down. */
  private move() {
    const { stage } = this, { scene, content } = stage.view, { uItems, uLines } = scene.u, tables = [uItems.value, uLines.value];
    for (const { data, at, was, is } of this.away.splice(0)) if (data[at] === is) data[at] = was;
    const moving = stage.kept ? [] : (stage.cast.to.comes ?? []).filter(({ how }) => how === "move");
    if (!moving.length && !this.moved) return;
    this.moved = moving.length > 0;
    const put = (data: Float32Array, at: number, value: number) => { const was = data[at]; data[at] = value; this.away.push({ data, at, was, is: data[at] }); };
    for (const { ids, at, ms, by = [0, 0] } of moving) {
      const soft = this.how.feel === "soft", long = this.how.ms ?? 0, from = paced(long, soft, at), u = Math.min(1, Math.max(0, (stage.clock - from) / Math.max(1, paced(long, soft, at + ms) - from))), left = 1 - u * u * u * (10 - 15 * u + 6 * u * u);
      if (left <= 0) continue;
      for (const i of this.who(ids)) { const data = uItems.value.image.data as Float32Array, o = ITEM * i; put(data, o, data[o] - by[0] * left); put(data, o + 1, data[o + 1] + by[1] * left); }
      if (uLines.value) content.lines.forEach(({ id }, i) => { const end = content.ends.get(id); if (end && ids.some((one) => one === end.from || one === end.to)) put(uLines.value.image.data, LINE * i + 3, 0); });
    }
    for (const table of tables) if (table) table.needsUpdate = true;
  }
  private moved = false;

  // ─── What the page asks ────────────────────────────────────────────

  lights(now: () => readonly SolidLamp[]) { this.asked = now; }
  onFrame(call: () => void) { this.called = call; }
  at(x: number, y: number, z = 0) { const { kit, view } = this.stage, { x: left, y: down } = kit.project(view.camera, view.screen, [x, -y, z]); return { x: left, y: down }; }
  top(noteId: string): number { const { stage } = this, [i] = this.who([noteId]); return i === undefined ? 0 : this.during(() => stage.topOf(stage.view.content.entries[i].key)?.[2] ?? 0); }

  // ─── Light ─────────────────────────────────────────────────────────

  private next(kind: Kind, n: number): Mesh {
    const { scene } = this.stage.view, list = this.made.get(kind) ?? [];
    this.made.set(kind, list);
    if (!list[n]) {
      const [vertexShader, fragmentShader] = CODE[kind], Material = scene.solid.material.constructor as new (o: object) => ShaderMaterial, One = scene.solid.constructor as new (g: BufferGeometry, m: ShaderMaterial) => Mesh;
      list[n] = new One(this.sheet, new Material({ vertexShader, fragmentShader, uniforms: { uAt: { value: [0, 0, 0] }, uTo: { value: [0, 0, 0] }, uWide: { value: [1, 1] }, uPower: { value: 0 } }, transparent: true, depthWrite: false, depthTest: kind !== "glow", blending: ADD, premultipliedAlpha: true, side: BOTH_SIDES }));
      list[n].frustumCulled = false;
      this.own.add(list[n]);
    }
    return list[n];
  }
  /** Over the picture there is, with its camera and its depth. */
  private shine() {
    const { scene } = this.stage.view, { renderer } = scene, used = new Map<Kind, number>();
    for (const mesh of this.own.children) mesh.visible = false;
    const put = (kind: Kind, from: V3, to: V3, wide: number[], power: number) => {
      if (!(power > 0.002)) return;
      const n = used.get(kind) ?? 0, mesh = this.next(kind, n), { uniforms } = mesh.material as ShaderMaterial;
      used.set(kind, n + 1);
      uniforms.uAt.value = from; uniforms.uTo.value = to; uniforms.uWide.value = wide; uniforms.uPower.value = power;
      mesh.visible = true;
    };
    for (const { kind, place, strength, r = 60, long = 400, wide = 120, fall = 0, turn = 0, behind } of this.asked()) {
      const [x, y, z] = [place[0], -place[1], place[2] ?? 0], c = Math.cos(turn * RAD), s = -Math.sin(turn * RAD), out = (k: number, down = 0): V3 => [x + c * k, y + s * k, z - down];
      if (kind === "glow") put(behind ? "fire" : "glow", [x, y, z], [x, y, z], [r, r], strength);
      if (kind === "shaft") put("shaft", [x, y, z], [x, y, z - long], [r, r * 2.6], strength);
      if (kind === "beam") {
        const to = out(long, fall);
        put("shaft", out(46), to, [26, wide], strength); put("pool", [x, y, z], to, [0, wide], strength);
        // A lamp shines a little the other way too.
        put("shaft", out(-46), out(-0.7 * long, 0.2 * fall), [20, wide / 2], strength * 0.28);
      }
    }
    if (!used.size || !renderer) return;
    const { shadowMap } = renderer, { needsUpdate } = shadowMap;
    renderer.autoClear = shadowMap.needsUpdate = false;
    renderer.render(this.own as never, scene.camera);
    renderer.autoClear = true; shadowMap.needsUpdate = needsUpdate;
  }
}
