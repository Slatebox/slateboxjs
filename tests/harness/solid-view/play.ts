/**
 * What a person would call wonky, looked for in every frame that is drawn while tests/e2e/solid-play.spec.ts plays.
 * It reads what the graphics card is given (the table of places and heights, the triangles, the camera's and the light's
 * own matrices) and never the view's idea of it. Only the harness page loads it: nothing of it is in a shipped file.
 */
import { prepareShape, storeCustomShape } from "../../../src/shapes";
import { coverOf } from "../../../src/solid/view/near";
import { createWorkerEngine } from "./workerEngine";
import { SHAPES } from "./playbook.mjs";
import { line, note, slate as slateWith } from "./slates";

type P3 = [number, number, number];
interface Body { id: string; ids: string[]; kind: "solid" | "flat" | "hole"; at: P3; low: P3; high: P3; tall: number; alpha: number; points: Float32Array | null; stretch: number }
interface Cam { x: number; y: number; z: number; half: number; turn: number; tilt: number; lens: number; rise: number; spread: number }
interface Frame { bodies: Map<string, Body>; lines: Array<{ id: string; from: string; to: string; a: P3; b: P3 }>; cam: Cam; m: number[]; sun: number[] | null; /** How far a shadow lies beside what throws it, for each unit up. */ slant: [number, number]; label: string; labelOf: string }
export interface Wonky { check: string; /** The note it is about. */ about: string; what: string; size: number; step?: number }

const page = window as any, { harness } = page;
/** The small step by which the view has a flat overlap painted over what is under it (content.ts, STEP.most), for each note underneath. More than that is a height nobody asked for. */
const PAINT_STEP = 8;
/** From this tilt on the floor is seen nearly edge-on: a pixel is five units of it and more, and no note follows a hand out there. */
const EDGE_ON = 78;
const near = (a: number, b: number, by: number) => Math.abs(a - b) <= by;
const say = (v: number) => String(Math.round(v * 10) / 10);

let found = new Map<string, Wonky>(), soft = new Map<string, Wonky>();
/** (one for each check and thing: the worst of it) */
const wonky = (check: string, size: number, what: string, into = found) => { const about = /\b(?:[cf]:)?(?:n\d+|frame|hole|raised|other|thick|db|a|b)\b/.exec(what)?.[0] ?? "", key = `${check} ${about}`, known = into.get(key); if (!known) into.set(key, { check, about, what, size }); else if (size > known.size) Object.assign(known, { size, what }); };

// ─── The slate ───────────────────────────────────────────────────────

export function storedSlate(spec: any) {
  const nodes = spec.notes.map((each: any) => {
    const d = (SHAPES as any)[each.shape], shape: Record<string, any> = { shape: each.shape, vectorPath: each.shape };
    if (d) { const made: any = prepareShape({ name: each.shape, d, fillRule: "nonzero" }); if (made.ok) storeCustomShape(shape as any, made.shape); else Object.assign(shape, { shape: d, vectorPath: d }); }
    return note(each.id, each.x, each.y, each.w, each.h, {
      ...shape, text: each.text ?? "", backgroundColor: each.fill, fontColor: each.ink, fontSize: 15, ...(each.top && { textYAlign: "top" }), ...(each.group && { groupId: each.group }), ...(each.locked && { isLocked: true }),
      ...(each.border && { borderWidth: each.border, borderColor: "#1f3b2d" }), ...(each.angle && { rotate: { rotationAngle: each.angle } }), ...(each.base !== undefined && { solidBase: each.base }), ...(each.thickness !== undefined && { solidThickness: each.thickness }), ...(each.form && { solidForm: each.form }),
      ...(each.cut && { solidKind: "cut", solidDepth: null }), lines: spec.lines.filter((l: any) => l.from === each.id).map((l: any, i: number) => ({ ...line(l.from, l.to, { lineType: l.type, ...(l.label && { label: l.label }) }), id: `${l.from}-${l.to}-${i}` })),
    });
  });
  return slateWith(nodes, { viewPort: { gridSize: spec.grid ?? 10, snapToGrid: Boolean(spec.grid) }, containerStyle: { backgroundColor: "#f7f8fb" } });
}

// ─── Reading a frame ─────────────────────────────────────────────────

const shapes = new WeakMap<object, Map<number, { min: P3; max: P3; points: Float32Array }>>();
/** The triangles that are drawn, by thing: their box, and some of their corners. */
function shapesOf(geometry: any) {
  let all = shapes.get(geometry);
  if (all) return all;
  shapes.set(geometry, (all = new Map()));
  const at = geometry.attributes.position, item = geometry.attributes.item;
  if (!item) return all;
  const lists = new Map<number, number[]>();
  for (let i = 0; i < item.count; i++) { const n = item.getX(i); let list = lists.get(n); if (!list) lists.set(n, (list = [])); list.push(i); }
  for (const [n, list] of lists) {
    const min: P3 = [Infinity, Infinity, Infinity], max: P3 = [-Infinity, -Infinity, -Infinity], every = Math.max(1, Math.floor(list.length / 40)), some: number[] = [];
    list.forEach((i, k) => { const p: P3 = [at.getX(i), at.getY(i), at.getZ(i)]; for (let a = 0; a < 3; a++) { min[a] = Math.min(min[a], p[a]); max[a] = Math.max(max[a], p[a]); } if (k % every === 0) some.push(...p); });
    all.set(n, { min, max, points: new Float32Array(some) });
  }
  return all;
}
const times = (camera: any): number[] => camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse).elements.slice();
const through = (m: number[], [x, y, z]: P3): P3 => { const w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w, (m[2] * x + m[6] * y + m[10] * z + m[14]) / w]; };
/** Where the view is in the window. */
const middle = () => ({ x: (room.left + room.right) / 2, y: (room.top + room.bottom) / 2 }), part = (a: number, b: number) => ({ x: Math.round(room.left + a * room.width), y: Math.round(room.top + b * room.height) });
let room = { left: 0, top: 0, right: innerWidth, bottom: innerHeight, width: innerWidth, height: innerHeight };
const sight = (p: { x: number; y: number }) => harness.view.sight({ x: p.x - room.left, y: p.y - room.top });
/** What a hand would meet there: the view, and none of the buttons over it. */
const bare = (x: number, y: number) => { const el = document.elementFromPoint(x, y); return Boolean(el?.closest(".sbv")) && !el!.closest(".sbv-handles, button"); };
/** Where a place is on the screen, by the camera that drew it. */
const onScreen = (f: Frame, [x, y, z]: P3) => { const [a, b, depth] = through(f.m, [x, y, z * f.cam.rise]); return { x: room.left + ((a + 1) / 2) * room.width, y: room.top + ((1 - b) / 2) * room.height, depth }; };
const seenThere = (p: { x: number; y: number }, more = 0) => p.x >= room.left - more && p.y >= room.top - more && p.x <= room.right + more && p.y <= room.bottom + more;

const slantOf = ({ position: a, target: { position: b } }: any): [number, number] => [-(a.x - b.x) / (a.z - b.z || 1), -(a.y - b.y) / (a.z - b.z || 1)];
function read(): Frame {
  const { view } = harness, { content, scene, camera } = view, data = scene.u.uItems.value.image.data, geometry = shapesOf(scene.solid.geometry), bodies = new Map<string, Body>();
  content.entries.forEach((entry: any, n: number) => {
    if (entry.ghost || entry.key.startsWith("l:")) return;
    const o = n * 32, at: P3 = [data[o], data[o + 1], data[o + 2]], stretch = data[o + 3], alpha = data[o + 7];
    if (entry.part) {
      const s = geometry.get(n);
      if (!s) return;
      bodies.set(entry.part.id, { id: entry.part.id, ids: entry.part.noteIds, kind: "solid", at, low: [at[0] + s.min[0], at[1] + s.min[1], at[2] + s.min[2] * stretch], high: [at[0] + s.max[0], at[1] + s.max[1], at[2] + s.max[2] * stretch], tall: (s.max[2] - s.min[2]) * stretch, alpha, points: s.points, stretch });
    } else if (entry.flat) {
      const { min, max } = content.boxOf(entry);
      bodies.set(`f:${entry.flat.noteId}`, { id: `f:${entry.flat.noteId}`, ids: [entry.flat.noteId], kind: "flat", at, low: [at[0] + min[0], at[1] + min[1], at[2]], high: [at[0] + max[0], at[1] + max[1], at[2]], tall: 0, alpha: 1, points: null, stretch: 1 });
    }
  });
  const rows = scene.u.uLines.value?.image.data, lines: Frame["lines"] = [];
  content.drawnLines.forEach(({ line: l, cut, ghost }: any, n: number) => {
    const o = n * 12, from: P3 = [rows[o], rows[o + 1], rows[o + 2]], to: P3 = [rows[o + 4], rows[o + 5], rows[o + 6]], first = l.path[0]?.a, last = l.path[l.path.length - 1]?.b;
    if (!first || ghost) return;
    if (cut) { const xs = l.path.map((s: any) => s.a[0]), ys = l.path.map((s: any) => s.a[1]); const at: P3 = [(Math.min(...xs) + Math.max(...xs)) / 2 + from[0], (Math.min(...ys) + Math.max(...ys)) / 2 + from[1], from[2]]; bodies.set(`c:${cut.noteId}`, { id: `c:${cut.noteId}`, ids: [cut.noteId], kind: "hole", at, low: [Math.min(...xs) + from[0], Math.min(...ys) + from[1], from[2]], high: [Math.max(...xs) + from[0], Math.max(...ys) + from[1], from[2]], tall: 0, alpha: 1, points: null, stretch: 1 }); return; }
    if (l.ends) lines.push({ id: l.id, from: l.ends[0], to: l.ends[1], a: [first[0] + from[0], first[1] + from[1], from[2]], b: [last[0] + to[0], last[1] + to[1], to[2]] });
  });
  const box = view.root.querySelector(".sbv-handles"), number = box?.querySelector("button.sbv-number"), shown = box && !box.classList.contains("sbv-hide") && number && !number.classList.contains("sbv-hide");
  const { x, y, z, half, turn, tilt, lens, rise, spread } = camera, { sun, floor } = scene;
  return { bodies, lines, cam: { x, y, z, half, turn, tilt, lens, rise, spread }, m: times(scene.camera), sun: floor.visible && sun.castShadow ? times(sun.shadow.camera) : null, slant: slantOf(sun), label: shown ? number.textContent : "", labelOf: shown ? [...content.selected].join() : "" };
}

/** How far a thing has gone over the floor. What is only cut open or closed on one side (a hole goes from its edge) has not. */
const moved = (was: Body, is: Body) => Math.hypot(...[0, 1].map((k) => { const a = is.low[k] - was.low[k], b = is.high[k] - was.high[k]; return a * b > 0 ? Math.min(Math.abs(a), Math.abs(b)) : 0; }));

/** Corners of a thing, and places between them and its middle: a cut near a large note's middle shows there. */
function* placesOf(b: Body): Generator<P3> {
  const { low, high, at, points } = b;
  if (!points) { for (const x of [low[0], high[0]]) for (const y of [low[1], high[1]]) yield [x, y, low[2]]; return; }
  const mx = (low[0] + high[0]) / 2, my = (low[1] + high[1]) / 2;
  for (let i = 0; i < points.length; i += 3) for (const k of [1, 0.5]) { const x = at[0] + points[i], y = at[1] + points[i + 1]; yield [mx + (x - mx) * k, my + (y - my) * k, at[2] + points[i + 2] * b.stretch]; }
}

/**
 * Two tops of different colors that lie in one plane, with nothing over them: the graphics card can't tell which is in
 * front, and tears the place in stripes of both. Read from the picture: all of the place they share has the color of one
 * of them, of what is in the hand or else of what is painted later. `held`: only what is in the hand against the rest.
 */
function stripes(f: Frame, how: string, held?: Set<string>, every?: Array<{ front: string; back: string; one: number; two: number; torn: number[][] }>) {
  const { parts } = harness.view.content, all = [...f.bodies.values()].filter((b) => b.kind === "solid" && b.alpha > 0.95 && parts.has(b.id)), many = every ? 41 : held ? 9 : 15;
  const covers = (b: Body, x: number, y: number) => x > b.low[0] && x < b.high[0] && y > b.low[1] && y < b.high[1] && coverOf(parts.get(b.id).shape)(x - b.at[0], y - b.at[1]);
  const inHand = (b: Body) => Boolean(held && b.ids.some((id) => held.has(id))), painted = (b: Body) => harness.slate.nodes.findIndex((n: any) => b.ids.includes(String(n.options.id)));
  let picture: { data: Uint8ClampedArray; flat: HTMLCanvasElement } | null = null;
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
    const a = all[i], b = all[j];
    if (Math.abs(a.high[2] - b.high[2]) > 0.02 || (held && inHand(a) === inHand(b))) continue;
    const [front, back] = (held ? inHand(a) : painted(a) > painted(b)) ? [a, b] : [b, a], colors = [front, back].map((one) => parts.get(one.id).color as number[]);
    if (colors[0].every((c, k) => Math.abs(c - colors[1][k]) < 0.02)) continue;
    const x0 = Math.max(a.low[0], b.low[0]), y0 = Math.max(a.low[1], b.low[1]), w = Math.min(a.high[0], b.high[0]) - x0, h = Math.min(a.high[1], b.high[1]) - y0;
    if (w <= 0 || h <= 0) continue;
    // (a shade or the light makes a color darker, not another one)
    const plain = (c: ArrayLike<number>) => { const size = Math.hypot(c[0], c[1], c[2]) || 1; return [c[0] / size, c[1] / size, c[2] / size]; }, [ours, other] = colors.map(plain);
    if (Math.hypot(...ours.map((c, k) => c - other[k])) < 0.15) continue;
    let one = 0, two = 0;
    const torn: number[][] = [];
    for (let k = 0; k < many * many; k++) {
      const x = x0 + (w * ((k % many) + 0.5)) / many, y = y0 + (h * (Math.floor(k / many) + 0.5)) / many, s = onScreen(f, [x, y, a.high[2]]);
      if (!covers(a, x, y) || !covers(b, x, y) || !seenThere(s) || all.some((c) => c !== a && c !== b && c.high[2] > a.high[2] + 0.02 && covers(c, x, y))) continue;
      // (the line round what is chosen has a color of its own, which may be the other note's)
      const rim = (6 * unitsPerPixel(f.cam)) / Math.max(0.2, Math.cos((f.cam.tilt * Math.PI) / 180));
      if (front.ids.some((id) => harness.view.content.selected.has(id)) && ![[rim, 0], [-rim, 0], [0, rim], [0, -rim]].every(([dx, dy]) => covers(front, x + dx, y + dy))) continue;
      const hit = harness.view.content.hit(sight(s), 1);
      if (!hit || Math.abs(hit.point[2] - a.high[2]) > 0.05) continue;
      if (!picture) { const { canvas } = harness.view.scene, flat = document.createElement("canvas"); flat.width = canvas.width; flat.height = canvas.height; const paper = flat.getContext("2d", { willReadFrequently: true })!; paper.drawImage(canvas, 0, 0); picture = { flat, data: paper.getImageData(0, 0, flat.width, flat.height).data }; if (!picture.data.some((v) => v)) wonky("the picture could not be read", 1, `the canvas is blank ${held ? "during" : "after"} "${how}"`); }
      const n = pixelOf(picture.flat, s), is = plain(picture.data.subarray(n, n + 3)), [near, far] = [ours, other].map((c) => Math.hypot(...is.map((v, k) => v - c[k])));
      // (letters, a rim and an arrow have colors of their own)
      if (near < 0.06 && near < far) one++; else if (far < 0.06 && far < near) { two++; torn.push([Math.round(s.x), Math.round(s.y)]); }
    }
    every?.push({ front: front.id, back: back.id, one, two, torn });
    const px = Math.sqrt((two * w * h) / (many * many)) / unitsPerPixel(f.cam);
    if (px > 6 && two > 0.04 * (one + two)) wonky("two colors in one place", px, `${front.id} and ${back.id} are both ${say(a.high[2])} up and lie over each other, and ${back.id} shows through ${front.id} on ${two} of ${one + two} places ${held ? "during" : "after"} "${how}"`);
  }
}

// ─── What is being done ──────────────────────────────────────────────

interface Now {
  step: any; start: Frame; before: any; held: Set<string>; grabbed?: string; hold?: P3; down?: { x: number; y: number }; at?: { x: number; y: number }; away: number; going: boolean; last: Frame; touched: Set<string>; aim?: { id: string; hold: P3 } | null; unit: number; /** The hand has let go: what falls or settles now is judged once it is at rest. */ released?: boolean;
  /** What was in the hand when it let go. */ inHand?: Frame;
}
let now: Now | null = null, truthNow = new Map<string, any>();
const past: Array<{ edits: Array<{ id: string; was: any; is: any }>; bodies: Map<string, Body>; clean: boolean }> = [], undone: typeof past = [];
const optionsOf = (id: string) => harness.slate.nodes.find((n: any) => String(n.options.id) === id)?.options;
const unitsPerPixel = (cam: Cam) => (2 * cam.half) / room.height;

/** Every frame, as soon as it is drawn. */
function look(f: Frame) {
  const upp = unitsPerPixel(f.cam);
  for (const v of [...Object.values(f.cam), ...f.m, ...[...f.bodies.values()].flatMap((b) => [...b.low, ...b.high])]) if (!Number.isFinite(v)) { wonky("not a number", 1, `a number that is none is drawn: ${JSON.stringify(f.cam)}`); return; }
  for (const b of f.bodies.values()) {
    if (b.alpha < 0.05) continue;
    let cut = 0, dark = 0, seen = 0, all = 0;
    for (const p of placesOf(b)) { all++; const s = onScreen(f, p); if (!seenThere(s)) continue; seen++; if (Math.abs(s.depth) > 1.0001) cut++; else if (f.sun && b.kind === "solid") { const q = through(f.sun, [p[0], p[1], p[2] * f.cam.rise]); if (Math.max(...q.map(Math.abs)) > 1.02 && seenThere(onScreen(f, [p[0] + f.slant[0] * p[2], p[1] + f.slant[1] * p[2], 0]))) dark++; } }
    if (cut) wonky("cut open", cut / seen, `${b.id}: ${Math.round((100 * cut) / seen)}% of it is cut away by the camera (tilt ${say(f.cam.tilt)}, it stands at ${b.at.map(Math.round)})`);
    // (of a corner of it in sight nobody misses the shadow, nor where its place on the floor is out of sight)
    if (dark && seen >= all / 2) wonky("without its shadow", dark / seen, `${b.id}: ${Math.round((100 * dark) / seen)}% of it is outside the light that draws the shadows (it stands at ${b.at.map(Math.round)})`);
  }
  if (!now) return;
  const { start, step, last } = now, camera = (check: string, what: string) => { for (const key of ["x", "y", "z", "half", "turn", "tilt"] as const) { const by = Math.abs(f.cam[key] - start.cam[key]); if (by > (key === "turn" || key === "tilt" ? 0.01 : 0.01 * upp + 1e-6)) wonky(check, by, `${what}: ${key} went from ${say(start.cam[key])} to ${say(f.cam[key])}`); } };
  const lookingOnly = /^(turn|pan|scroll|zoom|pinch|view|fit|layers)$/.test(step.do) || now.held.size === 0;
  if (!/^(turn|pan|scroll|zoom|pinch|view|fit|layers|keys|reload)$/.test(step.do)) camera("the camera jumps", `the camera moved while a person did "${step.do}"`);
  // Nobody has hold of these, so they stay as they were.
  for (const [id, was] of start.bodies) {
    const is = f.bodies.get(id), mine = was.ids.some((one) => now!.held.has(one)), theirs = now.touched.size > 0;
    // (notes of a group that come to touch are one part from then on, under one of their names; the ring of a hole that
    // cuts nothing is only there while it is chosen)
    if (!is) { if (!theirs && was.kind !== "hole" && !was.ids.every((one) => [...f.bodies.values()].some((b) => b.ids.includes(one)))) wonky("gone", 1, `${id} is not drawn any more during "${step.do}"`); continue; }
    if (mine && !lookingOnly) continue;
    // (an undo is held to the picture there was before: end)
    if (theirs || /^(layers|keys|undo|redo)$/.test(step.do)) continue;
    const by = moved(was, is), up = Math.abs(is.low[2] - was.low[2]), grew = Math.abs(is.tall - was.tall);
    // What stands on a note whose height is in the hand goes up and down with it.
    const rides = /^(thick|raise)$/.test(step.do) || f.cam.tilt >= EDGE_ON;
    if (by > 0.05 || (up > 0.05 && !rides && !now.released)) wonky("others move", Math.max(by, up), `${id} moved by ${say(by)} (up ${say(up)}) during "${step.do}", nobody has hold of it`);
    if (grew > 0.05 && !now.released) wonky("height changes unasked", grew, `${id} went from ${say(was.tall)} to ${say(is.tall)} high during "${step.do}", nobody has hold of it`);
  }
  if (now.going && now.at && now.down) { inHand(f, upp); if (step.do === "drag") stripes(f, "drag", now.held); }
  if (/^(turn|pan|zoom|pinch)$/.test(step.do) && now.aim && (step.do !== "pan" || (now.at && now.down))) {
    const s = onScreen(f, now.aim.hold), want = step.do === "turn" ? middle() : step.do === "zoom" ? now.down! : { x: now.aim ? (now as any).from.x + (now.at!.x - now.down!.x) : 0, y: (now as any).from.y + (now.at!.y - now.down!.y) };
    const { first } = now as any, kept = first && onScreen(f, first.hold), off = Math.min(Math.hypot(s.x - want.x, s.y - want.y), first ? Math.hypot(kept.x - first.at.x, kept.y - first.at.y) : Infinity);
    if (step.do !== "pinch" && off > 6) wonky("the slate slips", off, `what was ${step.do === "turn" ? "in the middle" : "under the pointer"} is ${Math.round(off)} px away from it during "${step.do}"`);
  }
  if (step.do === "turn" && Math.abs(f.cam.half - start.cam.half) > 1e-6 * start.cam.half) wonky("the camera jumps", Math.abs(f.cam.half - start.cam.half), "turning changed how near the slate is");
  now.last = f;
}

/** The cylinder or box whose top something lies on that is not in the hand: a note brought over one goes onto it, and comes down when it leaves it. */
const lidUnder = (f: Frame, one: Body, held: Set<string>) => [...f.bodies.values()].find((b) => harness.view.content.parts.get(b.id)?.body && !b.ids.some((id) => held.has(id)) && near(one.low[2], b.high[2], 0.05) && one.low[0] < b.high[0] && one.high[0] > b.low[0] && one.low[1] < b.high[1] && one.high[1] > b.low[1]);
/** What is in the hand. */
function inHand(f: Frame, upp: number) {
  const { start, step, held, grabbed, hold, at, down } = now!, hand = Math.hypot(at!.x - down!.x, at!.y - down!.y), farthest = now!.away;
  if (step.do === "drag") {
    let lead: P3 | null = null, lid: Body | undefined;
    // How far those go up or down that a lid holds, or held: what stands on them goes with them.
    const lifts: number[] = [];
    for (const [id, was] of start.bodies) {
      const is = f.bodies.get(id), on = is && was.ids.some((one) => held.has(one)) ? lidUnder(f, is, held) : undefined;
      lid ??= on;
      if (is && (on || lidUnder(start, was, held))) lifts.push(is.low[2] - was.low[2]);
    }
    // One that is brought onto a lid is all on it, if there is room: from the pointer it is no farther than the two are large.
    const spans = (b: Body) => { const all = [...placesOf(b)].map((p) => onScreen(f, p)), [x, y] = [all.map((p) => p.x), all.map((p) => p.y)]; return Math.hypot(Math.max(...x) - Math.min(...x), Math.max(...y) - Math.min(...y)); };
    const pulled = (b: Body) => (lid ? spans(lid) + spans(b) : 0);
    for (const [id, was] of start.bodies) {
      const is = f.bodies.get(id);
      if (!is || !was.ids.some((one) => held.has(one))) continue;
      if (was.ids.some((one) => now!.touched.has(one))) return;
      const by: P3 = [is.at[0] - was.at[0], is.at[1] - was.at[1], is.low[2] - was.low[2]], grew = Math.abs(is.tall - was.tall);
      if (grew > 0.05) wonky("height changes unasked", grew, `${id} went from ${say(was.tall)} to ${say(is.tall)} high while it was dragged`);
      // (what stands on a note goes up and down with it, also when somebody else raises that note, or takes it away)
      const carried = [start, f].some((one) => [...now!.touched].some((id) => { const b = [...one.bodies.values()].find((x) => x.ids.includes(id)); return b && b.low[0] < was.high[0] && b.high[0] > was.low[0] && b.low[1] < was.high[1] && b.high[1] > was.low[1]; }));
      if (carried) return;
      if (Math.abs(by[2]) > 0.05 && f.cam.tilt < EDGE_ON && !lifts.some((lift) => near(lift, by[2], 0.05))) wonky("goes up unasked", Math.abs(by[2]), `${id} went ${say(by[2])} up while it was dragged over the floor (tilt ${say(f.cam.tilt)})`);
      const over = Math.hypot(by[0], by[1]), port = harness.slate.options.viewPort, most = 5.2 * upp * Math.max(farthest, 1) + 30 * upp + (port?.snapToGrid ? port.gridSize : 0) + 5.2 * upp * pulled(is); // (from close by, one step of the grid is many pixels)
      if (over > most) wonky("runs away", over / (upp * Math.max(hand, 1)), `${id} is ${Math.round(over)} units (${Math.round(over / upp)} px of slate) from where it was, the hand went ${Math.round(hand)} px (tilt ${say(f.cam.tilt)})`);
      if (!lead) lead = by; else if (Math.hypot(by[0] - lead[0], by[1] - lead[1]) > 0.05) wonky("do not stay together", Math.hypot(by[0] - lead[0], by[1] - lead[1]), `${id} and the others in the hand do not move by the same`);
      if (is.id === grabbed && hold && f.cam.tilt < EDGE_ON) {
        const s = onScreen(f, [hold[0] + by[0], hold[1] + by[1], hold[2] + by[2]]), off = Math.hypot(s.x - at!.x, s.y - at!.y), port = harness.slate.options.viewPort, loose = port?.snapToGrid ? (0.75 * port.gridSize) / upp : 0;
        if (off > 4 + loose + pulled(is)) wonky("not under the pointer", off, `the place where ${id} was taken is ${Math.round(off)} px from the pointer (tilt ${say(f.cam.tilt)})`);
      }
    }
    return;
  }
  // An arrow: only that height, and the arrow stays with the hand.
  const kind = step.do === "raise" ? "base" : "thickness", was = start.bodies.get(grabbed ?? ""), is = f.bodies.get(grabbed ?? "");
  if (!was || !is || now!.touched.size) return;
  const over = Math.hypot(is.at[0] - was.at[0], is.at[1] - was.at[1]);
  if (over > 0.05) wonky("others move", over, `${grabbed} moved over the floor by ${say(over)} while its arrow was dragged`);
  if (kind === "base" && Math.abs(is.tall - was.tall) > 0.05) wonky("height changes unasked", Math.abs(is.tall - was.tall), `${grabbed} went from ${say(was.tall)} to ${say(is.tall)} high while it was raised`);
  if (kind === "thickness" && Math.abs(is.low[2] - was.low[2]) > 0.05) wonky("goes up unasked", Math.abs(is.low[2] - was.low[2]), `${grabbed} went up by ${say(is.low[2] - was.low[2])} while it was made thicker`);
  const drawn = kind === "base" ? is.low[2] : is.tall, says = Number(/-?[\d.]+/.exec(f.label)?.[0]);
  if (f.label && !near(drawn, says, 0.51)) wonky(near(drawn, says, 0.51 + allowed(f, is)) ? "a step more than the label" : "the label is wrong", Math.abs(drawn - says), `${grabbed} is drawn ${kind === "base" ? "raised" : ""} ${say(drawn)}, its label says "${f.label}"`, near(drawn, says, 0.51 + allowed(f, is)) ? soft : found);
  const tilt = (f.cam.tilt * Math.PI) / 180, edge = (b: Body) => (kind === "base" ? b.low[2] : b.high[2]) * Math.sin(tilt) / upp, went = edge(is) - edge(was), wanted = down!.y - at!.y;
  const atEnd = drawn <= (kind === "base" ? 0.01 : 5.01) || drawn >= 4999, step5 = (5 * Math.sin(tilt)) / upp;
  if (f.cam.tilt > 20 && !atEnd && Math.abs(went - wanted) > step5 + 4) wonky("the arrow slips", Math.abs(went - wanted), `the hand went ${Math.round(wanted)} px, the ${kind === "base" ? "underside" : "top"} of ${grabbed} ${Math.round(went)} px`);
}

/** How much taller than its number a thing may be drawn: a step for each note it is painted over. */
function allowed(f: Frame, b: Body): number {
  const order = harness.slate.nodes.map((n: any) => String(n.options.id)), rank = (one: Body) => Math.max(...one.ids.map((id) => order.indexOf(id))), all = [...f.bodies.values()].filter((one) => one.kind === "solid"), under = new Set<Body>(), todo = [b];
  for (let one = todo.pop(); one; one = todo.pop()) for (const other of all) if (!under.has(other) && other !== b && rank(other) <= rank(one) && other.low[0] < one.high[0] && other.high[0] > one.low[0] && other.low[1] < one.high[1] && other.high[1] > one.low[1]) { under.add(other); todo.push(other); }
  return under.size * PAINT_STEP;
}

// ─── At rest ─────────────────────────────────────────────────────────

const frame = () => new Promise((done) => requestAnimationFrame(() => done(null)));
async function idle(most = 8000) {
  const until = performance.now() + most;
  let calm = 0;
  while (performance.now() < until) {
    const { view } = harness;
    if (view.opened && !view.work.busy && !view.work.main && !view.work.ghosts && !view.waiting && !view.anim && !view.request && view.root.dataset.state === "still" && harness.engine.builds > 0) { if (++calm > 1) return true; } else calm = 0;
    await frame();
  }
  wonky("never comes to rest", 1, `the view still says "${harness.view.root.dataset.state}" ${most / 1000} s after "${now?.step.do}"`);
  return false;
}
const second = harness.second ?? createWorkerEngine(), mirror = new Map<string, any>();
/** The slate as it is stored, worked out from nothing, as somebody has it who opens it now. */
async function truth() {
  const build: any = await second.build({ slate: harness.slate });
  for (const id of build.removed) mirror.delete(id);
  for (const { mesh, ...part } of build.parts) mirror.set(part.id, part);
  return { parts: new Map(mirror), flats: build.flats as any[], cuts: build.cuts as any[] };
}

/** The picture against the stored slate. */
async function compare(f: Frame, how: string) {
  const { parts, flats } = await truth(), apart = f.cam.spread > 0;
  // (drawn again: the canvas keeps its picture only until the task that drew it ends)
  harness.view.draw(performance.now());
  stripes(f, how);
  for (const [id, t] of parts) {
    const b = f.bodies.get(id);
    if (!b) { wonky("picture and slate differ", 1, `${id} is stored and not drawn after "${how}"`); continue; }
    if (!apart) {
      const over = Math.hypot(b.at[0] - t.origin[0], b.at[1] - t.origin[1]), up = Math.abs(b.at[2] - t.origin[2]);
      if (over > 0.6 || up > 0.6) wonky("picture and slate differ", Math.max(over, up), `${id} is drawn at ${b.at.map(say)}, stored at ${t.origin.map(say)} after "${how}"`);
    }
    const more = b.tall - t.thickness;
    if (Math.abs(more) > 0.51) { const step = allowed(f, b); if (more > 0 && more <= step + 0.51) wonky("a step more than the label", more, `${id} is drawn ${say(b.tall)} high, its number is ${say(t.thickness)} (painted over what is under it)`, soft); else wonky("drawn height is not its number", Math.abs(more), `${id} is drawn ${say(b.tall)} high, its number is ${say(t.thickness)} after "${how}"`); }
    for (const one of t.noteIds) { const o = optionsOf(one); if (o?.solidThickness !== undefined && !near(o.solidThickness, t.thickness, 0.01)) wonky("picture and slate differ", 1, `${one} is stored ${o.solidThickness} thick, the engine has ${t.thickness}`); if (o?.solidBase !== undefined && !near(o.solidBase, t.base, 0.01) && !parts.size) wonky("picture and slate differ", 1, `${one}`); }
  }
  for (const b of f.bodies.values()) if (b.kind === "solid" && !parts.has(b.id)) wonky("picture and slate differ", 1, `${b.id} is drawn and not in the slate after "${how}"`);
  if (!apart) for (const { noteId, reason } of flats) { const b = f.bodies.get(`f:${noteId}`), o = optionsOf(noteId); if (b && o && reason !== "board") { const over = Math.hypot(b.at[0] - (o.xPos + o.width / 2), b.at[1] + o.yPos + o.height / 2); if (over > 0.6) wonky("picture and slate differ", over, `the words ${noteId} are ${say(over)} from where they are stored after "${how}"`); } }
  // The label beside a chosen note.
  if (f.label && !/Through/.test(f.label)) { const part = [...parts.values()].find((t) => t.noteIds.some((id: string) => f.labelOf.split(",").includes(id))), says = Number(/-?[\d.]+/.exec(f.label)?.[0]); if (part && !f.bodies.has(`c:${f.labelOf}`) && !near(says, /Raised/.test(f.label) ? part.base : part.thickness, 0.51)) wonky("the label is wrong", Math.abs(says - part.thickness), `the label of ${part.id} says "${f.label}", stored are ${say(part.thickness)} thick and ${say(part.base)} high`); }
  if (!apart) for (const l of f.lines) for (const [id, p] of [[l.from, l.a], [l.to, l.b]] as Array<[string, P3]>) {
    const b = [...f.bodies.values()].find((one) => one.kind !== "hole" && one.ids.includes(id));
    if (!b) continue;
    const over = Math.hypot(Math.max(b.low[0] - p[0], 0, p[0] - b.high[0]), Math.max(b.low[1] - p[1], 0, p[1] - b.high[1])), up = Math.max(b.low[2] - 1 - p[2], 0, p[2] - b.high[2] - 1);
    if (over > 16 || up > 1) wonky("a line does not end at its note", Math.max(over, up), `the line ${l.id} ends ${say(over)} beside and ${say(up)} over or under ${id} after "${how}"`);
  }
  return parts;
}

/** What a gesture has done to the numbers themselves. */
function numbers(before: Map<string, any>, after: Map<string, any>) {
  const { step, held, touched, start, inHand: hand } = now!, asked = /^(thick|raise|undo|redo|theirs|reload)$/.test(step.do) || (step.do === "keys" && /Page/.test(step.key)) || touched.size > 0;
  for (const [id, t] of after) {
    const was = before.get(id), mine = t.noteIds.some((one: string) => held.has(one));
    if (!was) continue;
    if (!asked && !near(was.thickness, t.thickness, 0.01)) wonky("its number changes unasked", Math.abs(was.thickness - t.thickness), `${id} was ${say(was.thickness)} thick and is ${say(t.thickness)} after "${step.do}"${mine ? "" : ", nobody touched it"}`);
    if (!asked && !near(was.base, t.base, 0.01) && optionsOf(id)?.solidBase === undefined) {
      const on = after.get(t.restsOn ?? ""), top = was.base + was.thickness;
      const theirs = [was.restsOn, t.restsOn].some((one) => (before.get(one) ?? after.get(one))?.noteIds.some((id: string) => held.has(id)));
      if (!mine && !theirs) wonky("others move", Math.abs(t.base - was.base), `${id} went from ${say(was.base)} to ${say(t.base)} up after "${step.do}", and nothing under it was touched`);
      if (on && was.restsOn !== t.restsOn && on.base >= top - 0.01) wonky("jumps up when let go", Math.abs(t.base - was.base), `${id} was let go under ${on.id}, which is raised ${say(on.base)}, and now stands on top of it at ${say(t.base)}`);
    }
  }
  if (step.do === "drag" && hand && !touched.size) for (const [id, was] of hand.bodies) {
    const is = now!.last.bodies.get(id);
    if (!is) { if (!/^c:/.test(id)) wonky("jumps when let go", 1, `${id} is gone or another part once it was let go`, soft); continue; }
    const by = moved(was, is), grew = is.tall - was.tall, first = start.bodies.get(id)!;
    if (by > 0.6) wonky("jumps when let go", by, `${id} jumps by ${say(by)} when the hand lets go`);
    if (Math.abs(grew) > 0.51 && before.get(id)?.thickness === after.get(id)?.thickness) { const step8 = allowed(now!.last, is) + 0.51; wonky(Math.abs(grew) <= Math.max(step8, allowed(start, first) + 0.51) ? "a step taller when let go" : "grows when let go", Math.abs(grew), `${id} was ${say(was.tall)} high in the hand and is ${say(is.tall)} once let go`, Math.abs(grew) <= Math.max(step8, allowed(start, first) + 0.51) ? soft : found); }
  }
}

// ─── What the test calls ─────────────────────────────────────────────

let shown: Frame | null = null;
/** What the slate is being turned about, until somebody looks elsewhere. */
let turned: P3 | "somewhere" | null = null;
/** Hears every frame of the view that is there now. */
function listen() {
  const { scene } = harness.view, { show } = scene;
  scene.show = () => { show.call(scene); if (harness.view.scene !== scene) return; shown = read(); if (harness.view.opened) look(shown); };
}
const pointer = (event: PointerEvent) => { if (!now) return; now.at = { x: event.clientX, y: event.clientY }; if (event.type === "pointerdown") { now.down ??= now.at; return; } if (now.down && event.type === "pointermove") { const by = Math.hypot(now.at.x - now.down.x, now.at.y - now.down.y); now.away = Math.max(now.away, by); if (by >= 5 && event.buttons) now.going = true; } if (event.type === "pointerup") { now.inHand ??= now.going ? now.last : undefined; now.going = false; now.released = true; } };
for (const name of ["pointerdown", "pointermove", "pointerup"]) addEventListener(name, pointer as any, { capture: true });
// (what is let go ends before the view has heard of it, so that no frame is held to a hand that is gone)
addEventListener("error", (event) => wonky("an error", 1, String(event.message)));
addEventListener("unhandledrejection", (event) => wonky("an error", 1, String(event.reason)));

/** The picture as it is, and without one of its things (the camera looks at layer 0): what that thing adds to it. */
function apart(thing: any): [Uint8ClampedArray, Uint8ClampedArray, HTMLCanvasElement] {
  const { view } = harness, canvas = view.scene.canvas as HTMLCanvasElement, flat = document.createElement("canvas"); flat.width = canvas.width; flat.height = canvas.height;
  const paper = flat.getContext("2d", { willReadFrequently: true })!, taken = () => { view.draw(performance.now()); paper.clearRect(0, 0, flat.width, flat.height); paper.drawImage(canvas, 0, 0); return paper.getImageData(0, 0, flat.width, flat.height).data; };
  const withIt = taken();
  thing.layers.set(9);
  const without = taken();
  thing.layers.set(0);
  view.draw(performance.now());
  return [withIt, without, flat];
}
/** How dark a pixel is: the canvas lies clear over its paper, a shade is dark and covers. */
const lum = (d: Uint8ClampedArray, i: number) => d[i + 3] - (d[i] + d[i + 1] + d[i + 2]) / 3;
const pixelOf = (flat: HTMLCanvasElement, s: { x: number; y: number }) => 4 * (Math.floor(((s.y - room.top) / room.height) * flat.height) * flat.width + Math.floor(((s.x - room.left) / room.width) * flat.width));

/** The slate opened anew shows what it showed before. */
const again = (bodies: Map<string, Body>, f: Frame) => { for (const [id, was] of bodies) { const is = f.bodies.get(id); if (/^c:/.test(id)) continue; if (!is) wonky("another picture after a reload", 1, `${id} is gone after a reload`); else { const off = Math.max(...[0, 1, 2].flatMap((i) => [Math.abs(is.low[i] - was.low[i]), Math.abs(is.high[i] - was.high[i])])); if (off > 0.6) wonky("another picture after a reload", off, `${id} was ${say(was.tall)} high at ${was.at.map(say)} and is ${say(is.tall)} at ${is.at.map(say)} after a reload`); } } };

const play = {
  async open(spec: any) {
    harness.view?.destroy();
    now = turned = null; found = new Map(); soft = new Map(); past.length = undone.length = 0; mirror.clear();
    harness.slate = storedSlate(spec);
    harness.calls.length = 0;
    harness.mount();
    listen();
    await idle();
    truthNow = await compare(shown!, "open");
    return play.told();
  },
  /** The view that is there already, looked at from here on (a page that mounts its own). */
  async adopt(before?: Array<[string, Body]>) {
    now = turned = null; past.length = undone.length = 0; mirror.clear();
    listen();
    harness.view.draw(performance.now());
    await idle();
    play.room();
    truthNow = await compare((shown = read()), before ? "reload" : "open");
    if (before) again(new Map(before), shown);
    return play.told();
  },
  /**
   * Where the shadows really lie, from the pixels: what the shadow adds to the picture, looked for on the floor along four
   * ways out of the middle of each note's shadow. The light comes in along `key`, so the shadow of a box is known: its
   * outline moved by the height, at the note's underside, its top and all between.
   * → for each note and way how far the edge is from where it belongs, in units, and how much a pixel is there, and a
   * step of the light's own picture (`grain`: 512 across with no graphics card, as in a test, 2048 with one)
   */
  shadows(ids: string[]) {
    const { view } = harness, { scene } = view, canvas = scene.canvas as HTMLCanvasElement, sun = scene.sun, side = slantOf(sun);
    const [withIt, without, flat] = apart(scene.floor);
    const f = (shown = read()), out: Array<{ id: string; way: string; off: number; pixel: number; dark: number; grain: number }> = [], level = scene.floor.position.z;
    // How far the edge of a shadow is soft, in units: that is no fault, its middle is the edge.
    const { shadow } = sun, blur = (2.2 * shadow.radius * (shadow.camera.right - shadow.camera.left)) / shadow.mapSize.x;
    /** How dark the shadow is at a place on the floor; null where the floor is not seen. */
    const dark = (x: number, y: number) => {
      const s = onScreen(f, [x, y, level]), hit = seenThere(s, -2) && view.content.hit(sight(s), 1);
      if (!seenThere(s, -2) || (hit && hit.point[2] > 0.5) || !bare(s.x, s.y)) return null;
      const i = pixelOf(flat, s);
      // (something else lies over the floor there)
      if (without[i + 3] > 40) return null;
      return (lum(withIt, i) - lum(without, i)) / 255;
    };
    const within = (b: Body, x: number, y: number, more = 0) => { for (let k = 0; k <= 40; k++) { const z = b.low[2] + ((b.high[2] - b.low[2]) * k) / 40; if (x > b.low[0] + side[0] * z - more && x < b.high[0] + side[0] * z + more && y > b.low[1] + side[1] * z - more && y < b.high[1] + side[1] * z + more) return true; } return false; };
    for (const id of ids) {
      const b = [...f.bodies.values()].find((one) => one.ids.includes(id))!, inside = (x: number, y: number) => within(b, x, y);
      const z = (b.low[2] + b.high[2]) / 2, cx = (b.low[0] + b.high[0]) / 2 + side[0] * z, cy = (b.low[1] + b.high[1]) / 2 + side[1] * z;
      for (const [name, dx, dy] of [["right", 1, 0], ["left", -1, 0], ["up", 0, 1], ["down", 0, -1]] as const) {
        let edge = 0;
        while (inside(cx + dx * edge, cy + dy * edge) && edge < 5000) edge += 0.25;
        const p = onScreen(f, [cx + dx * edge, cy + dy * edge, level]), q = onScreen(f, [cx + dx * (edge + 10), cy + dy * (edge + 10), level]), pixel = 10 / Math.max(1e-6, Math.hypot(p.x - q.x, p.y - q.y)), soft = blur + 2 + 3 * pixel;
        const at = (s: number) => dark(cx + dx * s, cy + dy * s), full = at(edge - soft), none = at(edge + soft);
        // (nothing to be read where another note's shadow lies, or where a pixel is as large as what is looked for)
        if (full === null || none === null || pixel > 3 || [-soft, 0, soft].some((s) => [...f.bodies.values()].some((one) => one !== b && within(one, cx + dx * (edge + s), cy + dy * (edge + s), blur)))) continue;
        let last = -soft, whole = true;
        for (let s = -soft; s <= soft; s += 0.25) { const v = at(edge + s); if (v === null) { whole = false; break; } if (v > (full + none) / 2) last = s; }
        if (whole) out.push({ id, way: name, off: full - none < 0.02 ? NaN : last, pixel, dark: full - none, grain: (shadow.camera.right - shadow.camera.left) / shadow.mapSize.x });
      }
    }
    return out;
  },
  /** The soft shade round the foot of a note, that says it stands on something: the darkest of it, 0 to 1, a few units beside its foot. */
  footShade(id: string) {
    const [withIt, without, flat] = apart(harness.view.scene.hem), f = (shown = read()), b = [...f.bodies.values()].find((one) => one.ids.includes(id))!;
    let most = 0;
    for (let k = 0; k <= 20; k++) for (const by of [1.5, 3, 5]) for (const [x, y] of [[b.low[0] - by, b.low[1] + ((b.high[1] - b.low[1]) * k) / 20], [b.high[0] + by, b.low[1] + ((b.high[1] - b.low[1]) * k) / 20], [b.low[0] + ((b.high[0] - b.low[0]) * k) / 20, b.low[1] - by]]) {
      const s = onScreen(f, [x, y, b.low[2]]), i = pixelOf(flat, s);
      if (seenThere(s, -2)) most = Math.max(most, (lum(withIt, i) - lum(without, i)) / 255);
    }
    return most;
  },
  /** Of tops in one plane that share a place: how many places there show the one in front, and how many the other. */
  torn(held?: string[]) { const out: any[] = []; harness.view.draw(performance.now()); stripes(read(), "look", held && new Set(held), out); found.delete("two colors in one place"); return out; },
  /** What is drawn, to be held against what the page shows after it was opened anew. */
  memory: () => { const f = read(); return f.cam.spread === 0 ? [...f.bodies].map(([id, b]) => [id, { ...b, points: null }]) : []; },
  /** Where the picture has the color of another note than the one a click there takes, which is the nearest. Not close by an edge. */
  strangers() {
    harness.view.draw(performance.now());
    const { canvas } = harness.view.scene, { content } = harness.view, flat = document.createElement("canvas"); flat.width = canvas.width; flat.height = canvas.height;
    const paper = flat.getContext("2d", { willReadFrequently: true })!; paper.drawImage(canvas, 0, 0);
    const { data } = paper.getImageData(0, 0, flat.width, flat.height), hue = (c: ArrayLike<number>) => { const size = Math.hypot(c[0], c[1], c[2]) || 1; return [c[0] / size, c[1] / size, c[2] / size]; };
    const colors = new Map<string, number[]>([...content.parts].map(([id, part]: any) => [id, hue(part.color)])), out: Record<string, number> = {}, at = (x: number, y: number) => content.hit(sight({ x, y }), 1)?.id.slice(2);
    let read = 0;
    for (let x = room.left + 8; x < room.right - 8; x += 5) for (let y = room.top + 8; y < room.bottom - 8; y += 5) {
      const id = at(x, y);
      if (!id || [[4, 0], [-4, 0], [0, 4], [0, -4]].some(([dx, dy]) => at(x + dx, y + dy) !== id)) continue;
      const n = pixelOf(flat, { x, y }), is = hue(data.subarray(n, n + 3)), off = (c: number[]) => Math.hypot(...is.map((v, k) => v - c[k])), own = off(colors.get(id)!);
      read++;
      for (const [other, color] of colors) if (other !== id && off(color) < 0.06 && off(color) < own) out[`${other} through ${id}`] = (out[`${other} through ${id}`] ?? 0) + 1;
    }
    return { read, out };
  },
  /** The share of the pixels down a line across the top of a note, away from its words and its rim, that are not its own color. */
  across(id: string, x: number, y: readonly [number, number]) {
    harness.view.draw(performance.now());
    const { canvas } = harness.view.scene, flat = document.createElement("canvas"), f = read(), top = f.bodies.get(id)!.high[2]; flat.width = canvas.width; flat.height = canvas.height;
    const paper = flat.getContext("2d", { willReadFrequently: true })!; paper.drawImage(canvas, 0, 0);
    const { data } = paper.getImageData(0, 0, flat.width, flat.height), [a, b] = y.map((at) => onScreen(f, [x, at, top])), many = Math.ceil(2 * Math.hypot(b.x - a.x, b.y - a.y) * (flat.width / room.width)), first = pixelOf(flat, a), own = data.slice(first, first + 3);
    let other = 0;
    for (let i = 0; i <= many; i++) { const n = pixelOf(flat, { x: a.x + ((b.x - a.x) * i) / many, y: a.y + ((b.y - a.y) * i) / many }); if (Math.max(...[0, 1, 2].map((k) => Math.abs(data[n + k] - own[k]))) > 24) other++; }
    return { many, other };
  },
  room() { if (!harness.view) return room; const { left, top, right, bottom, width, height } = harness.view.root.getBoundingClientRect(); return (room = { left, top, right, bottom, width, height }); },
  storedSlate,
  told() { const out = { wonky: [...found.values()], soft: [...soft.values()] }; found = new Map(); soft = new Map(); return out; },
  frame,
  /** Where things are: for the hand of the test. */
  begin(step: any): any {
    const { view } = harness, f = (shown = read()), { content } = view, begun = (more: object = {}) => { now = { step, start: f, before: harness.slate, held: new Set(), away: 0, going: false, last: f, touched: new Set(), unit: unitsPerPixel(f.cam), ...more }; };
    if (/^(pan|scroll|zoom|pinch|view|fit|layers|reload)$/.test(step.do)) turned = null;
    const spotOn = (id: string, share: number): { x: number; y: number } | null => {
      const b = [...f.bodies.values()].find((one) => one.kind !== "hole" && one.ids.includes(id)) ?? null, cut = content.cutOf(id), spots: Array<{ x: number; y: number }> = [];
      const under = cut && content.parts.get(cut.solidIds[0]), box = b ?? (cut && under ? (() => { const xs = cut.regions.flatMap((r: any) => r.outer.map((s: any) => s.a[0])), ys = cut.regions.flatMap((r: any) => r.outer.map((s: any) => s.a[1])), z = under.base + under.thickness; return { low: [Math.min(...xs), Math.min(...ys), z], high: [Math.max(...xs), Math.max(...ys), z] }; })() : null);
      if (!box) return null;
      const corners = [0, 1].flatMap((i) => [0, 1].flatMap((j) => [0, 1].map((k) => onScreen(f, [[box.low, box.high][i][0], [box.low, box.high][j][1], [box.low, box.high][k][2]])))), xs = corners.map((c) => c.x), ys = corners.map((c) => c.y);
      const x0 = Math.max(room.left + 6, Math.min(...xs)), x1 = Math.min(room.right - 6, Math.max(...xs)), y0 = Math.max(room.top + 6, Math.min(...ys)), y1 = Math.min(room.bottom - 6, Math.max(...ys));
      for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) {
        const x = Math.round(x0 + ((x1 - x0) * (i + 0.5)) / 13), y = Math.round(y0 + ((y1 - y0) * (j + 0.5)) / 13);
        if (x1 < x0 || y1 < y0 || !content.find(sight({ x, y }), view.camera.rise)?.ids.includes(id)) continue;
        if (bare(x, y)) spots.push({ x, y });
      }
      return spots.length ? spots[Math.min(spots.length - 1, Math.floor(share * spots.length))] : null;
    };
    const empty = () => { for (const [a, b] of [[0.5, 0.5], [0.2, 0.2], [0.8, 0.8], [0.2, 0.8], [0.8, 0.2], [0.05, 0.5], [0.5, 0.05]]) { const { x, y } = part(a, b); if (!content.find(sight({ x, y }), 1) && bare(x, y)) return { x, y }; } return null; };
    const together = (ids: string[]) => { const nodes = harness.slate.nodes, groups = new Set(ids.map((id) => optionsOf(id)?.groupId).filter(Boolean)); return new Set<string>([...ids, ...nodes.filter((n: any) => groups.has(n.options.groupId)).map((n: any) => String(n.options.id))].filter((id) => !optionsOf(id)?.isLocked)); };
    const under = (x: number, y: number) => { const hit = content.hit(sight({ x, y }), 1); return hit ? { id: hit.id, hold: [...hit.point] as P3 } : null; };
    if (step.do === "drag") {
      const chosen = content.selected.has(step.id), at = spotOn(step.id, step.spot);
      if (!at || !optionsOf(step.id) || optionsOf(step.id).isLocked) return { skip: true };
      const got = content.find(sight(at), 1), body = got.part ? got.part.id : got.cut ? `c:${step.id}` : `f:${step.id}`, held = together(chosen ? [...content.selected, ...got.ids] : got.ids);
      begun({ held, grabbed: body, hold: got.point });
      // (so far over the slate, wherever that is on the screen)
      const over = step.over && step.over.map(([x, y]: number[]) => { const p = onScreen(f, [got.point[0] + x, got.point[1] - y, got.point[2]]); return [p.x - at.x, p.y - at.y]; });
      return { at, over };
    }
    if (step.do === "tap" || step.do === "choose") { const at = step.empty ? empty() : spotOn(step.id, step.spot ?? 0.5); begun(); return at ? { at, chosen: content.selected.has(step.id), holds: Boolean(content.partOf(step.id) && content.holdsOthers(content.partOf(step.id))), size: content.selected.size } : { skip: true }; }
    if (step.do === "thick" || step.do === "raise") {
      const knobs = [...view.root.querySelectorAll(".sbv-handles:not(.sbv-hide) .sbv-knob:not(.sbv-hide)")] as HTMLElement[], hole = optionsOf(step.id)?.solidKind === "cut", knob = hole ? knobs[knobs.length - 1] : step.do === "thick" ? knobs.find((k) => /^Thickness/.test(k.getAttribute("aria-label") ?? "")) : knobs.find((k) => /^Height/.test(k.getAttribute("aria-label") ?? ""));
      if (!knob || !content.selected.has(step.id)) return { skip: true };
      const box = knob.getBoundingClientRect(), at = { x: Math.round(box.x + box.width / 2), y: Math.round(box.y + box.height / 2) }, part = content.partOf(step.id);
      if (!knob.contains(document.elementFromPoint(at.x, at.y))) return { skip: true };
      begun({ held: new Set(part ? part.noteIds : [step.id]), grabbed: hole ? undefined : part?.id });
      return { at };
    }
    if (step.do === "turn") {
      // (from stroke to stroke it may go on about the place where the first one began: then that one stays where it is)
      const aim = under(middle().x, middle().y), at = empty();
      begun({ aim: turned === "somewhere" ? null : aim, first: turned && turned !== "somewhere" ? { hold: turned, at: onScreen(f, turned) } : null });
      turned ??= aim?.hold ?? "somewhere";
      const to = ((step.turn - f.cam.turn) % 360 + 540) % 360 - 180;
      return { at: at ?? part(0.5, 0.5), right: !at, dx: Math.round(-to / 0.35), dy: Math.round((f.cam.tilt - step.tilt) / 0.35) };
    }
    if (step.do === "pan" || step.do === "zoom" || step.do === "pinch") { const at = step.at ? part(step.at[0], step.at[1]) : middle(), aim = under(at.x, at.y); begun({ aim, ...(step.do === "zoom" && { down: at, at }), from: at }); return { at }; }
    if (step.do === "undo" || step.do === "redo") { if (!(step.do === "undo" ? past : undone).length) return { skip: true }; begun(); return {}; }
    if (step.do === "theirs") { if (!optionsOf(step.id)) return { skip: true }; begun({ touched: new Set([step.id]) }); return {}; }
    if (step.do === "keys") { if (!content.selected.has(step.id)) return { skip: true }; begun({ held: together([...content.selected]) }); return {}; }
    begun();
    return {};
  },
  mark({ id, what }: { id: string; what: string }) { play.touched(id, what); },
  /** Somebody else has this note in hand. */
  touched(id: string, what: string) {
    now?.touched.add(id);
    if (what !== "move" && what !== "remove") for (const [one, b] of now?.start.bodies ?? []) if (b.ids.includes(id)) now!.touched.add(one);
    for (const one of [...past, ...undone]) one.clean = false;
  },
  /** A second person: seen as they drag, or all at once. */
  async theirs({ id, what, dx = 0, dy = 0, value, live }: any) {
    const o = optionsOf(id);
    if (!o) return;
    play.touched(id, what);
    if (live && /move|base|thickness/.test(what)) {
      for (const share of [0.3, 0.7, 1]) { harness.view.setPeers([{ id: "ana", name: "Ana", color: "#e5484d", view: "3d", drag: { ids: [id], ...(what === "move" ? { dx: dx * share, dy: -dy * share } : what === "base" ? { base: (o.solidBase ?? 0) + (value - (o.solidBase ?? 0)) * share } : { thickness: value * share || 1 }) } }]); await frame(); }
    }
    const next = structuredClone(harness.slate), to = next.nodes.find((n: any) => String(n.options.id) === id)!.options;
    if (what === "remove") { next.nodes = next.nodes.filter((n: any) => String(n.options.id) !== id); for (const n of next.nodes) n.relationships.associations = n.relationships.associations.filter((a: any) => a.childId !== id); }
    if (what === "move") { to.xPos += dx; to.yPos += dy; }
    if (what === "size") { to.width = Math.max(20, to.width + dx); to.height = Math.max(20, to.height + dy); }
    if (what === "base") to.solidBase = value;
    if (what === "thickness") to.solidThickness = value;
    if (what === "words") to.text = "Somebody else's words";
    harness.slate = next;
    harness.view.refresh(what === "remove" ? undefined : [id]);
    if (live) { await frame(); harness.view.setPeers([]); }
  },
  /** An undo or a redo begins, whoever carries it out: what it must give back is known from here on. */
  going(again: boolean) {
    const from = again ? undone : past, to = again ? past : undone, one = from.pop()!;
    to.push({ edits: one.edits, bodies: new Map(read().bodies), clean: one.clean });
    (now as any).back = one;
    return one;
  },
  back(again: boolean) {
    const one = play.going(again), next = structuredClone(harness.slate), ids: string[] = [];
    for (const { id, was, is } of one.edits) { const o = next.nodes.find((n: any) => String(n.options.id) === id)?.options, put = again ? is : was; if (!o) continue; for (const key of new Set([...Object.keys(was), ...Object.keys(is)])) if (JSON.stringify(was[key]) !== JSON.stringify(is[key])) { if (put[key] === undefined) delete o[key]; else o[key] = structuredClone(put[key]); } ids.push(id); }
    harness.slate = next;
    harness.view.refresh(ids);
  },
  async end() {
    const { step, before, held } = now!;
    now!.going = false;
    const hold = now!;
    // From here on what was in the hand may settle, everything else may not.
    await idle();
    const f = (shown = read());
    look(f);
    hold.last = f;
    const parts = await compare(f, step.do);
    numbers(truthNow, parts);
    if ((step.do === "view" || (step.do === "fit" && !harness.view.content.selected.size))) for (const b of f.bodies.values()) for (const x of [b.low[0], b.high[0]]) for (const y of [b.low[1], b.high[1]]) for (const z of [b.low[2], b.high[2]]) { const s = onScreen(f, [x, y, z]); if (!seenThere(s, 3) && b.kind !== "hole") wonky("not all in sight", 1, `${b.id} is not wholly on the screen after "${step.name ?? step.do}"`); }
    const { back } = hold as any;
    if (back?.clean) for (const [id, was] of back.bodies as Map<string, Body>) { const is = f.bodies.get(id); if (/^c:/.test(id)) continue; if (!is) wonky("undo is not exact", 1, `${id} is not there after ${step.do}`); else { const off = Math.max(...[0, 1, 2].flatMap((i) => [Math.abs(is.low[i] - was.low[i]), Math.abs(is.high[i] - was.high[i])])); if (off > 0.6 && f.cam.spread === 0) wonky("undo is not exact", off, `${id} is ${say(off)} off from what it was before, after ${step.do} (was ${say(was.tall)} high at ${was.at.map(say)}, is ${say(is.tall)} at ${is.at.map(say)})`); } }
    // What this person changed can be undone.
    if (!/^(undo|redo|theirs|reload)$/.test(step.do) && before !== harness.slate) {
      const edits = before.nodes.flatMap((n: any) => { const id = String(n.options.id), is = optionsOf(id); return is && !hold.touched.has(id) && JSON.stringify(is) !== JSON.stringify(n.options) ? [{ id, was: n.options, is }] : []; });
      if (edits.length) { past.push({ edits, bodies: hold.start.bodies, clean: !hold.touched.size && hold.start.cam.spread === 0 }); undone.length = 0; }
      // (a note that nobody touched may be given the height and the thickness it showed as its numbers, and the body or the outline it showed as its form: then what a person sees stays)
      const kept = ({ id, was, is }: any) => {
        const { solidThickness: a, solidBase: c, solidForm: e, ...rest } = was, { solidThickness: b, solidBase: d, solidForm: f, ...now } = is, of = (all: Map<string, any>) => [...all.values()].find((t) => t.noteIds.includes(id)), part = of(truthNow), shown = part?.body?.form ?? part?.keeps?.form.replace(part.keeps.kind, "slab"), stays = (old: any, now: any, shown?: number) => old === now || (old === undefined && shown !== undefined && near(now, shown, 0.01));
        return stays(a, b, part?.thickness) && stays(c, d, part?.base) && (e === f || (f === shown && part?.body?.kind === of(parts)?.body?.kind)) && JSON.stringify(rest) === JSON.stringify(now);
      };
      const strangers = edits.filter((one: any) => !held.has(one.id) && !kept(one));
      if (strangers.length) wonky("others move", 1, `"${step.do}" also changed ${strangers.map(({ id }: any) => id)}`);
    }
    truthNow = parts;
    now = null;
    return play.told();
  },
  async reload() {
    const before = read();
    harness.view.destroy();
    now = null;
    harness.mount();
    listen();
    await idle();
    const f = shown!;
    truthNow = await compare(f, "reload");
    if (before.cam.spread === 0) again(before.bodies, f);
    return play.told();
  },
  layers(spread: number) { harness.view.setLayers({ spread }); },
  view(name: string) { harness.view.view(name); },
  fit() { harness.view.fit(); },
  read, onScreen: (p: P3) => onScreen(shown!, p), seen: (p: P3) => onScreen(read(), p), get now() { return now; }, get slate() { return harness.slate; },
};
page.play = play;
export default play;
