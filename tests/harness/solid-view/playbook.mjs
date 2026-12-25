/**
 * Random play for the 3D view, as data: a slate and a list of steps out of one number (the seed), the same every time.
 * No page and no browser here. tests/e2e/solid-play.spec.ts plays it on the harness page.
 */

/** Numbers that look random and are the same for a seed. */
export function dice(seed) {
  let a = seed >>> 0;
  const roll = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const between = (low, high) => low + (high - low) * roll(), whole = (low, high) => Math.floor(between(low, high + 1)), chance = (share) => roll() < share, one = (list) => list[Math.floor(roll() * list.length)];
  /** One of several, each with its weight. */
  const weighed = (table) => { const all = Object.values(table).reduce((sum, n) => sum + n, 0); let left = roll() * all; for (const [name, n] of Object.entries(table)) { left -= n; if (left < 0) return name; } return Object.keys(table)[0]; };
  return { roll, between, whole, chance, one, weighed };
}

/** Outlines from the shape picker: names the canvas knows, and paths as the picker and the architecture views store them. */
export const SHAPES = {
  rectangle: null, roundedrectangle: null, ellipse: null, circle: null, diamond: null, triangle: null, star: null, octagon: null, hexagon: null, sticky: null,
  cylinder: "M0 14A50 14 0 0 1 100 14V86A50 14 0 0 1 0 86ZM0 14A50 14 0 0 1 100 14A50 14 0 0 1 0 14Z",
  disk: "M0 12A50 12 0 0 1 100 12V48A50 12 0 0 1 0 48ZM0 12A50 12 0 0 1 100 12A50 12 0 0 1 0 12Z",
  node: "M0 20L80 20L80 100L0 100ZM0 20L20 0L100 0L80 20ZM80 20L100 0L100 80L80 100Z",
  bucket: "M0 10A50 10 0 0 1 100 10L86 90A36 10 0 0 1 14 90ZM0 10A50 10 0 0 1 100 10A50 10 0 0 1 0 10Z",
  cloud: "M18 84H82A18 18 0 0 0 88 49A24 24 0 0 0 58 22A26 26 0 0 0 16 42A21 21 0 0 0 18 84Z",
  gateway: "M0 16H74V0L100 50L74 100V84H0Z",
  folded: "M0 0H78L100 22V100H0ZM78 0V22H100Z",
  arrow: "M13 4.828V8H4v8h9v3.172L21.172 12 13 4.828z",
};
const PAPERS = [["#2f6fed", "#ffffff"], ["#12a594", "#ffffff"], ["#ffc53d", "#33260a"], ["#f2715a", "#ffffff"], ["#7c5cf0", "#ffffff"], ["#8fd3f4", "#182033"], ["#f7b7d2", "#3b1230"]];

/** The same slate, with half of its notes standing as cylinders and boxes: as they are drawn, or chosen for any outline (solidForm). What is not so stays as the seed has it. */
export function standing(seed, slate) {
  const { chance, one } = dice(seed * 6007 + 3);
  return { ...slate, notes: slate.notes.map((each) => {
    if (each.id === "frame" || each.cut || each.fill === "transparent" || !chance(0.55)) return each;
    const { thickness, ...rest } = each, own = chance(0.25) && thickness !== undefined ? { thickness } : {};
    return chance(0.7) ? { ...rest, ...own, shape: one(["cylinder", "cylinder", "disk", "node"]) } : { ...rest, ...own, form: one(["cylinder", "box", "cylinder glass"]) };
  }) };
}

/** A slate of 2 to 12 notes. */
export function slateOf(seed) {
  const { between, whole, chance, one, weighed } = dice(seed * 7919 + 1), count = whole(2, 12), notes = [], wide = 260 + 110 * count * between(0.5, 1.3), tall = wide * between(0.4, 0.8), scale = weighed({ 1: 8, 0.3: 1, 3: 1 }) * 1;
  if (chance(0.35)) notes.push({ id: "frame", x: 0, y: 0, w: Math.round(wide * between(0.4, 0.75)), h: Math.round(tall * between(0.5, 0.8)), shape: "roundedrectangle", fill: "#e6ecfa", ink: "#182033", text: chance(0.5) ? "Team one" : "", top: true });
  while (notes.length < count) {
    const id = `n${notes.length}`, shape = weighed({ rectangle: 4, roundedrectangle: 6, ellipse: 3, cylinder: 4, circle: 2, diamond: 1, triangle: 1, star: 1, octagon: 1, hexagon: 1, sticky: 1, bucket: 1, cloud: 1, gateway: 1, folded: 1, arrow: 1 });
    const size = weighed({ usual: 7, small: 2, big: 1 }), w = Math.round(size === "usual" ? between(110, 220) : size === "small" ? between(24, 60) : between(300, 520)), h = Math.round(/circle|star|diamond|octagon/.test(shape) ? w : w * between(0.45, 1.1));
    const near = notes.length && chance(0.35) ? one(notes) : null, [fill, ink] = one(PAPERS);
    const made = { id, x: Math.round(near ? near.x + between(-0.5, 0.9) * near.w : between(0, wide)), y: Math.round(near ? near.y + between(-0.5, 0.9) * near.h : between(0, tall)), w, h, shape, fill, ink, text: chance(0.6) ? one(["Orders", "Plan", "A longer line of words", "Two\nlines"]) : "" };
    if (chance(0.22)) made.base = Math.round(between(20, 420));
    if (chance(0.22)) made.thickness = Math.round(between(4, 260));
    if (chance(0.12)) made.angle = Math.round(between(-60, 60));
    if (chance(0.06)) Object.assign(made, { fill: "transparent", text: "Words alone", ink: "#182033" });
    if (chance(0.12)) Object.assign(made, { border: 3 });
    if (chance(0.03)) made.locked = true;
    notes.push(made);
  }
  if (count > 3 && chance(0.3)) for (const each of notes.slice(-whole(2, 3))) each.group = "g1";
  const plate = notes.find((each) => each.w > 90 && each.h > 60 && each.fill !== "transparent" && !each.angle);
  if (plate && chance(0.2)) notes.push({ id: "hole", x: Math.round(plate.x + plate.w * 0.3), y: Math.round(plate.y + plate.h * 0.3), w: Math.round(plate.w * 0.25), h: Math.round(plate.w * 0.25), shape: "circle", cut: true, fill: "#475569", ink: "#ffffff", text: "" });
  const lines = [], solid = notes.filter((each) => !each.cut);
  for (let i = whole(0, Math.min(5, count - 1)); i > 0; i--) { const from = one(solid), to = one(solid); if (from !== to) lines.push({ from: from.id, to: to.id, type: one(["curved", "straight", "orthogonal"]), ...(chance(0.3) && { label: "asks" }) }); }
  for (const each of notes) for (const key of ["x", "y", "w", "h"]) each[key] = Math.round(each[key] * scale);
  return { notes, lines, ...(chance(0.25) && { grid: one([10, 20]) }) };
}

/** Where a hand goes, from where it took hold, in pixels. */
export function pathOf(dicey, style) {
  const { between, whole, chance } = dicey, angle = between(0, 2 * Math.PI), to = (r) => [Math.round(Math.cos(angle) * r), Math.round(Math.sin(angle) * r)];
  if (style === "jitter") return Array.from({ length: whole(4, 9) }, () => [whole(-7, 7), whole(-7, 7)]);
  if (style === "flick") return [to(between(150, 420))];
  if (style === "back") { const [x, y] = to(between(60, 260)); return [[x / 3, y / 3], [x, y], [x / 2, y / 2], [0, 0]].map((p) => p.map(Math.round)); }
  const [x, y] = to(style === "tiny" ? between(5, 14) : between(30, 320)), many = style === "slow" ? whole(10, 22) : style === "tiny" ? 3 : whole(3, 7), bend = chance(0.5) ? between(-60, 60) : 0;
  return Array.from({ length: many }, (_, i) => { const t = (i + 1) / many, side = Math.sin(t * Math.PI) * bend; return [Math.round(x * t - (y / Math.max(1, Math.hypot(x, y))) * side), Math.round(y * t + (x / Math.max(1, Math.hypot(x, y))) * side)]; });
}
const STYLES = { plain: 6, slow: 2, flick: 2, jitter: 1, tiny: 1, back: 1 };

/** What a second person changes. */
function theirs(dicey, ids) {
  const { between, whole, one, weighed } = dicey, id = one(ids), what = weighed({ move: 4, base: 3, thickness: 2, size: 1, remove: 0.4, words: 1 });
  return { id, what, ...(what === "move" || what === "size" ? { dx: whole(-160, 160), dy: whole(-120, 120) } : what === "base" ? { value: whole(0, 400) } : what === "thickness" ? { value: whole(5, 300) } : {}), live: between(0, 1) < 0.4 };
}

/** The steps of a seed. */
export function stepsOf(seed, slate, many = 14) {
  const dicey = dice(seed * 104729 + 7), { roll, between, whole, chance, one, weighed } = dicey, ids = slate.notes.map(({ id }) => id), steps = [];
  const look = () => ({ do: "turn", turn: whole(-180, 180), tilt: weighed({ low: 2, usual: 5, side: 3, edge: 2 }) });
  const tilt = (word) => ({ low: whole(0, 25), usual: whole(26, 62), side: whole(63, 77), edge: whole(78, 86) })[word];
  const turn = () => { const step = look(); return { ...step, tilt: tilt(step.tilt) }; };
  if (chance(0.75)) steps.push(turn());
  while (steps.length < many) {
    const what = weighed({ drag: 34, thick: 9, raise: 11, turn: 13, pan: 4, scroll: 3, zoom: 8, view: 5, fit: 2, tap: 3, several: 5, undo: 7, redo: 3, theirs: 6, pinch: 3, layers: 2, keys: 3, reload: 2 });
    const id = one(ids), spot = roll(), style = weighed(STYLES);
    if (what === "drag" || what === "several") steps.push({ do: "drag", id, ...(what === "several" && { with: one(ids) }), spot, style, path: pathOf(dicey, style), ...(chance(0.14) && { touch: true }), ...(chance(0.08) && { outside: one(["left", "right", "top", "bottom"]) }), ...(chance(0.18) && { theirs: theirs(dicey, ids) }) });
    else if (what === "thick" || what === "raise") steps.push({ do: what, id, path: up(between(-160, 160), whole(2, 8)), ...(chance(0.12) && { touch: true }) });
    else if (what === "turn") steps.push(turn());
    else if (what === "pan") steps.push({ do: "pan", path: pathOf(dicey, "plain") });
    else if (what === "scroll") steps.push({ do: "scroll", dx: whole(-160, 160), dy: whole(-160, 160), times: whole(1, 4) });
    else if (what === "zoom") steps.push({ do: "zoom", at: [between(0.1, 0.9), between(0.15, 0.85)], dy: whole(-240, 240), times: whole(1, 5) });
    else if (what === "view") steps.push({ do: "view", name: one(["top", "front", "side", "corner"]) });
    else if (what === "tap") steps.push({ do: "tap", id, spot });
    else if (what === "theirs") steps.push({ do: "theirs", ...theirs(dicey, ids) });
    else if (what === "pinch") steps.push({ do: "pinch", at: [between(0.3, 0.7), between(0.3, 0.7)], by: between(0.5, 2), dx: whole(-90, 90), dy: whole(-90, 90) });
    else if (what === "layers") steps.push({ do: "layers", spread: chance(0.6) ? 1 : 0 });
    else if (what === "keys") steps.push({ do: "keys", id, spot, key: one(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "PageUp", "PageDown"]), times: whole(1, 4) });
    else steps.push({ do: what });
  }
  return steps;
}
/** Up or down (up is more) in so many moves. */
const up = (by, moves) => Array.from({ length: moves }, (_, i) => [0, -Math.round((by * (i + 1)) / moves)]);

/** A step in words a person could follow. */
export function inWords(step) {
  const far = (path) => { const [x, y] = path[path.length - 1]; return `${Math.abs(x)} px ${x < 0 ? "left" : "right"} and ${Math.abs(y)} px ${y < 0 ? "up" : "down"} in ${path.length} move${path.length > 1 ? "s" : ""}`; };
  const them = (t) => `someone else: ${t.what} on ${t.id}${t.value !== undefined ? ` to ${t.value}` : t.dx !== undefined ? ` by ${t.dx}, ${t.dy}` : ""}`;
  switch (step.do) {
    case "turn": return `turn the slate to ${step.turn} degrees, tilt ${step.tilt}`;
    case "drag": return `${step.touch ? "with a finger " : ""}drag ${step.id}${step.with ? ` (chosen together with ${step.with})` : ""} ${far(step.path)}${step.outside ? `, let go outside the window (${step.outside})` : ""}${step.theirs ? `; in the middle ${them(step.theirs)}` : ""}`;
    case "thick": return `drag the upper arrow of ${step.id} ${far(step.path)}`;
    case "raise": return `drag the lower arrow of ${step.id} ${far(step.path)}`;
    case "zoom": return `${step.dy < 0 ? "zoom in" : "zoom out"} with the wheel (${step.times} x ${Math.abs(step.dy)})`;
    case "scroll": return `scroll by ${step.dx * step.times}, ${step.dy * step.times}`;
    case "pan": return `pan the slate ${far(step.path)}`;
    case "view": return `press ${step.name}`;
    case "theirs": return them(step);
    case "keys": return `${step.key} x ${step.times} on ${step.id}`;
    case "layers": return step.spread ? "layers apart" : "layers together";
    case "pinch": return `pinch by ${step.by.toFixed(2)}`;
    case "tap": return `tap ${step.id}`;
    default: return step.do;
  }
}
