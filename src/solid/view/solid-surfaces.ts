/**
 * What notes are made of in the working view: glossy, glass, metal or a lamp (`solidForm`). A file of its own, fetched by
 * the first slate where somebody chose one (view.ts): until then, and where nobody does, the view draws with the programs
 * and the numbers it always had. Nothing here changes a shape, a place, or what the pointer finds.
 *
 * Solid things keep their mesh and get other programs. Glass is taken out of all of the view's own drawing and drawn here,
 * a note at a time from the back to the front: what stands behind it is there already, other glass and its words with it.
 * So is every other note one sees through while there is any, or one of the two would be missing behind the other.
 */
import type { BufferGeometry, IUniform, Mesh, ShaderMaterial } from "three";
import type { V3 } from "./camera";
import type { Item, SolidScene, Sticker, Surfaces } from "./scene";
import type { Shape } from "./shape";
import { glassOnly, HALO, lampless, skinned } from "./surfaces/glsl";

/** As three has them: this file takes nothing from three but its types, or it would hold a second copy. */
const LESS_EQUAL_DEPTH = 3, MAX_OF_BOTH = 104, WHERE_NOT_AFTER = 518, BOTH_SIDES = 2;
export const MADE = { plain: 1, glossy: 2, glass: 3, metal: 4, glow: 5 } as const;
/** As solid as glass is told to be to the view's shaders: under it they take a thing for a see-through one, and its words are still full. */
const GLASS = 0.98;
/** Past so many notes of glass all of them are drawn at once: what is glass behind glass is not seen then. */
const MOST = 120;
const TEXELS = 3;
/** What a picture lying on a note is to the view's shader (SolidScene.stickerSheet); words are 0. */
const KIND: Record<string, number> = { print: 0.5, fill: 1, stands: 2 };

type Named = Record<string, Float32Array | Int8Array>;
const like = (from: ShaderMaterial, vertexShader: string, uniforms: Record<string, IUniform> = {}, more: Partial<ShaderMaterial> = {}): ShaderMaterial =>
  Object.assign(from.clone(), { uniforms: { ...from.uniforms, ...uniforms }, vertexShader }, more);
/** Not drawn where something was painted that comes after the first `n` in a plane they share. */
const before = (n: number) => ({ stencilWrite: true, stencilFunc: WHERE_NOT_AFTER as never, stencilFuncMask: 255, stencilRef: 2 * n + 1, stencilWriteMask: 0 });

/** The middle of words along one side of their note, and half of how far they reach. */
const ends = (words: Sticker[], at: "x" | "y", size: "w" | "h"): number[] => {
  const all = words.flatMap((s) => [s[at] - s[size] / 2, s[at] + s[size] / 2]), low = Math.min(...all), high = Math.max(...all);
  return [(low + high) / 2, (high - low) / 2];
};

export class Made implements Surfaces {
  /** The table (surfaces/glsl.ts). */
  private readonly table: IUniform = { value: null };
  /** The view's own programs, and those that know a surface. */
  private readonly own: Array<[mesh: Mesh, key: "material" | "customDepthMaterial", was: ShaderMaterial, now: ShaderMaterial]>;
  /** Glass: its bodies and its words in one, note by note. The dark round the foot of what is seen through and is no glass, which its own body hides behind it. And the light round lamps. */
  readonly panes: Mesh; readonly feet: Mesh; readonly halo: Mesh;
  /** The borders and the edges, for each time tops that share a plane are painted (SolidScene.show); the first: all at once. */
  private readonly drawn: Mesh[][] = [];
  /** The programs of glass: for its words, its depth and its body; at -1. Of a note with another over it, as high as it is: not drawn where that one is. By how many are under it. */
  private readonly under = new Map<number, ShaderMaterial[]>();
  private on = false;
  private taken = (_: Item) => false;
  private built = ""; private laid: Sticker[] | null = null;
  /** The notes of glass: which, where their corners in the geometry are, and those each stands on or before. */
  private each: Array<{ item: number; body: [start: number, count: number]; below: [number, number]; above: [number, number]; middle: V3; over: number[]; pens: number }> = [];
  /** All pictures under glass, all glass, all words on it: where each is among the corners. */
  private runs: Array<[start: number, count: number]> = [];
  private eye: V3 = [0, 0, 1];

  constructor(private readonly scene: SolidScene) {
    const table = { uMade: this.table }, now = (mesh: Mesh) => mesh.material as ShaderMaterial, always = { ...table, uLayer: { value: -1 } };
    const { solid, hem, glass, glassDepth, glassStickers, border } = scene, depth = solid.customDepthMaterial as ShaderMaterial;
    this.own = [
      [solid, "material", now(solid), like(now(solid), skinned.vertex(now(solid).vertexShader), table, { fragmentShader: skinned.fragment(now(solid).fragmentShader) })],
      [solid, "customDepthMaterial", depth, like(depth, lampless(depth.vertexShader), table)],
      [hem, "material", now(hem), like(now(hem), lampless(now(hem).vertexShader), table)],
    ];
    this.under.set(-1, [
      like(now(glassStickers), glassOnly(now(glassStickers).vertexShader), always),
      like(now(glassDepth), glassOnly(now(glassDepth).vertexShader), always, { transparent: true }),
      like(now(glass), skinned.vertex(glassOnly(now(glass).vertexShader)), always, { fragmentShader: skinned.fragment(now(glass).fragmentShader), depthFunc: LESS_EQUAL_DEPTH }),
    ]);
    this.panes = scene.mesh(this.pens(-1) as unknown as ShaderMaterial, 8.2);
    this.feet = scene.mesh(like(now(hem), lampless(glassOnly(now(hem).vertexShader)), always), 8.3);
    this.halo = scene.mesh(like(now(border), HALO.vertex(now(border).vertexShader), always, { fragmentShader: HALO.fragment, side: BOTH_SIDES, blendEquation: MAX_OF_BOTH }), 2.4);
  }

  /** The programs for all of it, made beside the page: what is on the slate is drawn as it was until they are there. */
  async ready(): Promise<this> {
    const { scene, own } = this, solid = own.filter(([, key]) => key === "material");
    for (const [mesh, key, , now] of solid) mesh[key] = now;
    const made = scene.programs([this.panes, this.feet, ...this.edging(-1), this.halo, ...solid.map(([mesh]) => mesh)]);
    for (const [mesh, key, was] of solid) mesh[key] = was;
    // A driver that never says it is done is not waited for (SolidScene.ready).
    await Promise.race([made, new Promise((done) => setTimeout(done, 1000))]);
    return this;
  }

  /** The three programs of glass, for notes that lie before `front` others in their own plane; -1: nothing is asked. */
  private pens(front: number): ShaderMaterial[] {
    let pens = this.under.get(front);
    if (!pens) this.under.set(front, (pens = this.pens(-1).map((pen) => like(pen, pen.vertexShader, {}, before(front)))));
    return pens;
  }

  /** Borders and edges of what is painted at a time, not over what is painted after it in the same plane; -1: of all. */
  private edging(time: number): Mesh[] {
    const { scene } = this;
    return (this.drawn[time + 1] ??= [scene.border, scene.glassEdges].map((own, k) => {
      const pen = own.material as ShaderMaterial, mesh = scene.mesh(like(pen, glassOnly(pen.vertexShader), { uMade: this.table, uLayer: { value: time } }), 8.4 + 0.2 * k);
      // (said at each draw: the view puts numbers of its own on all it draws in turns)
      if (time >= 0) mesh.onBeforeRender = () => void Object.assign(mesh.material, before(time));
      return mesh;
    }));
  }

  takes(items: Item[]) {
    const through = ({ made, alpha }: Item) => made === "glass" || alpha <= 0.996, any = items.some((it) => it.made && through(it));
    return (this.taken = (it) => any && Boolean(it.shape) && through(it));
  }

  /** After the view's own numbers were written (SolidScene.moveItems). */
  sync(items: Item[], stickers: Sticker[]): void {
    const on = items.some(({ made }) => made);
    if (on !== this.on) { this.on = on; for (const [mesh, key, was, now] of this.own) mesh[key] = on ? now : was; }
    for (const mesh of [this.panes, this.feet, this.halo, ...this.drawn.flat()]) mesh.visible = false;
    if (on) this.fill(items, stickers);
  }

  private fill(items: Item[], stickers: Sticker[]): void {
    const { scene, table } = this, rows = Math.max(1, Math.ceil((items.length * TEXELS) / 1024)), words = new Map<number, Sticker[]>();
    if (!table.value || table.value.image.height < rows) { table.value?.dispose(); table.value = scene.numbers(rows); }
    const to = table.value.image.data as Float32Array;
    for (const sticker of stickers) if (items[sticker.item]?.made || this.taken(items[sticker.item])) words.set(sticker.item, [...(words.get(sticker.item) ?? []), sticker]);
    items.forEach((it, n) => {
      const o = n * TEXELS * 4, { shape } = it, taken = this.taken(it), made = shape ? MADE[it.made as keyof typeof MADE] ?? (taken ? MADE.plain : 0) : 0;
      to[o] = made; to[o + 1] = 0;
      if (!made) return;
      const { min, max } = shape!, said = (words.get(n) ?? []).filter(({ kind }) => !(KIND[kind] >= 1)), turn = ((said[0]?.angle ?? 0) * Math.PI) / 180;
      const [x, w] = ends(said, "x", "w"), [y, h] = ends(said, "y", "h");
      to.set([made, taken ? (made === MADE.glass ? GLASS : 1) * it.alpha : 0, (max[0] - min[0]) / 2, (max[1] - min[1]) / 2, ...(said[0] ? [x, y, w, h] : [0, 0, 0, 0]), Math.cos(turn), Math.sin(turn), (min[0] + max[0]) / 2, (min[1] + max[1]) / 2], o);
    });
    table.value.needsUpdate = true;

    const built = items.map((it, n) => (this.taken(it) || it.made === "glow" ? `${n}${it.made}${it.shape?.key}${this.taken(it)}` : "")).join();
    if (built !== this.built || stickers !== this.laid) { this.built = built; this.laid = stickers; this.build(items, words); }
    // Its borders and its edges are the view's own, drawn by programs that leave out all but glass.
    const { panes, feet, halo, each } = this;
    panes.visible = feet.visible = each.length > 0;
    feet.geometry = scene.hem.geometry;
    if (panes.visible) for (let time = scene.times ? 0 : -1; time <= (scene.times || -1); time++) {
      const [rims, lines] = this.edging(time);
      rims.geometry = scene.border.geometry; lines.geometry = scene.edges.geometry;
      rims.visible = items.some((it) => this.taken(it) && it.border);
      lines.visible = scene.drawEdges;
    }
    halo.visible = items.some(({ made }) => made === "glow");
    if (panes.visible) this.stand(items);
  }

  /** The corners of all glass and of its words, and the light round lamps: again only when a shape or a word has changed. */
  private build(items: Item[], words: Map<number, Sticker[]>): void {
    const { scene } = this, glass = items.flatMap((it, n) => (this.taken(it) ? [{ n, shape: it.shape!, under: it.made === "glass" ? "fill" : "" }] : []));
    const pictures = glass.flatMap(({ n }) => words.get(n) ?? []), corners = glass.reduce((sum, { shape }) => sum + shape.positions.length / 3, 0), all = corners + 4 * pictures.length;
    const at: Named = { position: new Float32Array(3 * all), way: new Int8Array(4 * all), item: new Float32Array(all), box: new Float32Array(4 * all), uv4: new Float32Array(4 * all), more: new Float32Array(4 * all), kind: new Float32Array(all) };
    const under: number[] = [], bodies: number[] = [], over: number[] = [];
    let v = 0;
    const put = (list: Sticker[], index: number[]): [number, number] => {
      const start = index.length;
      for (const s of list) {
        const r = (s.angle * Math.PI) / 180;
        [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].forEach(([x, y], k) => {
          at.position.set([x, y, 0], 3 * (v + k)); at.box.set([s.x, s.y, s.w, s.h], 4 * (v + k)); at.uv4.set(s.uv, 4 * (v + k)); at.more.set([s.z, s.item, Math.cos(r), Math.sin(r)], 4 * (v + k));
          at.kind[v + k] = KIND[s.kind] ?? 0;
        });
        index.push(v, v + 1, v + 2, v, v + 2, v + 3);
        v += 4;
      }
      return [start, index.length - start];
    };
    this.each = glass.map(({ n, shape, under: first }) => {
      const own = words.get(n) ?? [], below = put(own.filter(({ kind }) => kind === first), under), start = bodies.length;
      at.position.set(shape.positions, 3 * v); at.way.set(shape.normals, 4 * v); at.item.fill(n, v, v + shape.positions.length / 3);
      for (const i of shape.indices) bodies.push(i + v);
      v += shape.positions.length / 3;
      return { item: n, below, body: [start, bodies.length - start], above: put(own.filter(({ kind }) => kind !== first), over), middle: [0, 0, 0], over: [], pens: 0 };
    });
    for (const { body, above } of this.each) { body[0] += under.length; above[0] += under.length + bodies.length; }
    this.runs = [[0, under.length], [under.length, bodies.length], [under.length + bodies.length, over.length]];
    // (three's own makers, taken from what the view made with them)
    const like = scene.solid.geometry, make = (from: object) => from.constructor as new (...with_: unknown[]) => never, geometry = new (make(like))() as BufferGeometry, floats = make(like.getAttribute("position"));
    for (const [name, values] of Object.entries(at)) geometry.setAttribute(name, name === "way" ? new (make(like.getAttribute("way")))(values, 4, true) : new floats(values, values.length / all));
    geometry.setIndex(new (make(like.getIndex()!))(Uint32Array.from([...under, ...bodies, ...over]), 1));
    scene.swap([this.panes], geometry);
    const lamps = items.flatMap(({ made, shape }, n) => (made === "glow" && shape ? [round(shape, n)] : [])), join = (k: 0 | 1 | 2) => lamps.flatMap((lamp) => lamp[k]);
    scene.swap([this.halo], scene.strips(join(0), join(1), join(2)));
  }

  /** Where glass stands now: which of it is over which, seen from above. */
  private stand(items: Item[]): void {
    const { each } = this, box = each.map(({ item }) => { const { at, tall, shape } = items[item], { min, max } = shape!; return [at[0] + min[0], at[1] + min[1], at[0] + max[0], at[1] + max[1], at[2] + min[2] * tall, at[2] + max[2] * tall]; }), pens: ShaderMaterial[] = [], sets = new Map<number, number>();
    each.forEach((one, i) => {
      const it = items[one.item], [a, b, c, d, low, high] = box[i], front = it.under ? it.front ?? 0 : -1;
      if (!sets.has(front)) { sets.set(front, pens.length); pens.push(...this.pens(front)); }
      one.pens = sets.get(front)!;
      one.middle = [(a + c) / 2, (b + d) / 2, (low + high) / 2];
      one.over = each.length > MOST ? [] : box.flatMap(([e, f, g, h, , top], j) => (j !== i && e < c && g > a && f < d && h > b && (top < high - 0.01 || (top < high + 0.01 && (items[each[j].item].front ?? 0) < (it.front ?? 0))) ? [j] : []));
    });
    // (the view lets go of every mesh with its one material)
    this.panes.material = Object.assign(pens, { dispose() {} });
    this.order();
  }

  /** From here on it is looked at from there. */
  turn(eye: V3): void {
    if (!this.panes.visible || eye.every((v, i) => Math.abs(v - this.eye[i]) < 1e-4)) return;
    this.eye = eye;
    this.order();
  }
  /** What is furthest from the eye first, and what lies under another before that one. */
  private order(): void {
    const { each, panes, eye } = this, geometry = panes.geometry as BufferGeometry, far = each.map(({ middle }) => middle[0] * eye[0] + middle[1] * eye[1] + middle[2] * eye[2]), done = new Set<number>(), group = (run: [number, number], pen: number) => { if (run[1]) geometry.addGroup(...run, pen); };
    geometry.clearGroups();
    if (each.length > MOST) { const [under, bodies, over] = this.runs; group(under, 0); group(bodies, 1); group(bodies, 2); group(over, 0); return; }
    const draw = (i: number) => {
      if (done.has(i)) return;
      done.add(i);
      const { over, below, body, above, pens } = each[i];
      over.forEach(draw);
      group(below, pens);
      group(body, pens + 1); group(body, pens + 2);
      group(above, pens);
    };
    each.map((_, i) => i).sort((a, b) => far[a] - far[b]).forEach(draw);
  }
}

/** The way round a lamp's foot as short lines, few of them: a circle is as good as one with twenty. */
function round({ hem, hemIndices, min, max }: Shape, n: number): [a: number[], b: number[], out: number[]] {
  const a: number[] = [], b: number[] = [], out: number[] = [], reach = Math.min(46, Math.max(16, 0.34 * Math.min(max[0] - min[0], max[1] - min[1])));
  const next = new Map<number, number>(), point = (i: number) => [hem[4 * i], hem[4 * i + 1], hem[4 * i + 2]];
  for (let k = 0; k < hemIndices.length; k += 6) next.set(hemIndices[k], hemIndices[k + 2] - 1);
  const least = ((max[0] - min[0] + max[1] - min[1]) * 2) / 20;
  while (next.size) {
    const [start] = next.keys();
    let from = start, i = start, gone = 0;
    while (next.has(i)) {
      const to = next.get(i)!, [p, q] = [point(i), point(to)];
      next.delete(i);
      gone += Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (gone > least || !next.has(to)) { a.push(...point(from)); b.push(...q); out.push(reach, 0, 0, n); from = to; gone = 0; }
      i = to;
    }
  }
  return [a, b, out];
}

export const surfaces = (scene: SolidScene): Promise<Surfaces> => new Made(scene).ready();
