const T = ["launch-plan", "hiring-plan", "pipeline", "budget", "nest", "grid", "axis"], P = {
fontFamily: "Manrope",
fontSize: 18,
laneFontSize: 20,
captionFontSize: 14,
textColor: "#1d2b2a",
borderColor: "#c5ccc4",
borderWidth: 1,
cornerRadius: 10
}, W = 244, w = (t) => Number.isFinite(t);
function j(t, o) {
const n = o?.lanes?.length ?? 0;
if (!n || o.lanes[0].station) return;
if (t < 600) return 1;
const a = Math.floor(t / (W * 0.7));
return a >= n ? void 0 : Math.max(2, a);
}
function z(t, o) {
const n = t?.workshopOrigin;
if (w(n?.x) && w(n?.y)) return { x: n.x, y: n.y };
const a = (o ?? []).filter((c) => w(c?.options?.xPos) && w(c?.options?.yPos));
if (!a.length) return { x: 40, y: 40 };
const i = Math.max(...a.map(({ options: c }) => c.xPos + (Number(c.width) || 0))), e = Math.min(...a.map(({ options: c }) => c.yPos));
return { x: Math.round(i + 80), y: Math.round(e) };
}
function K(t) {
if (typeof t == "number") return t;
const o = /^([\d.]+)\s*(pt|px)?$/.exec(String(t ?? "").trim());
if (o)
return Math.round(Number(o[1]) * (o[2] === "pt" ? 4 / 3 : 1));
}
function H(t, o, n = P, { plainCards: a } = {}) {
const i = E(t);
if (!i) {
const s = o.DEFAULT_CARD_LOOK;
if (s && !a) return { ...s, fontFamily: n.fontFamily, fontSize: n.fontSize };
const r = o.DEFAULT_NOTE_STYLE;
return {
backgroundColor: r.backgroundColor,
textColor: r.fontColor,
fontFamily: r.fontFamily,
fontSize: n.fontSize,
borderColor: r.borderColor,
borderWidth: r.borderWidth,
cornerRadius: 0
};
}
const e = [i.vectorPath, i.shape, i.shapeHint].some((s) => /rounded/i.test(String(s ?? ""))), c = o.workshopCardLookOf({
backgroundColor: i.backgroundColor,
textColor: i.fontColor ?? i.foregroundColor,
fontFamily: i.fontFamily,
fontSize: K(i.fontSize),
borderColor: i.borderColor,
borderWidth: i.borderWidth
}), y = i.filters?.vect;
return c || e ? { ...c, cornerRadius: e ? n.cornerRadius : 0, ...!a && U.includes(y) && { effect: y } } : void 0;
}
const E = (t) => (t ?? []).map((o) => o?.options ?? {}).find((o) => String(o.text ?? "").trim() && !o.isComment && !o.image), U = ["postItNote", "dropShadow"];
function R(t, o, n = P, { plainCards: a } = {}) {
return { ...n, card: H(t, o, n, { plainCards: a }), plainCards: a, cardDefault: !E(t) };
}
const $ = /^[a-z0-9]{1,12}$/, A = (t) => t?.model?.kind === "workshop" && !!t.model.workshop, B = (t) => Number(/^b(\d+)$/.exec(t)?.[1] ?? 1 / 0);
function D(t) {
const o = [];
A(t?.creative) && o.push({ id: "main", workshop: t.creative.model.workshop, origin: z(t.options, t.nodes) });
const n = t?.boards && typeof t.boards == "object" && !Array.isArray(t.boards) ? t.boards : {}, a = Object.entries(n).filter(([i, e]) => $.test(i) && i !== "main" && A(e)).sort(([i], [e]) => B(i) - B(e) || (i < e ? -1 : i > e ? 1 : 0));
for (const [i, e] of a)
o.push({ id: i, workshop: e.model.workshop, origin: w(e.origin?.x) && w(e.origin?.y) ? { x: e.origin.x, y: e.origin.y } : null });
return o;
}
const X = (t) => D(t).length > 0;
function J(t, o) {
return { options: { name: o ?? t?.title ?? "Board", workshopOrigin: { x: 40, y: 40 } }, nodes: [], creative: { model: { kind: "workshop", workshop: t } } };
}
function q(t) {
const o = (t ?? []).map((n) => n?.options ?? {}).filter((n) => w(n.xPos) && w(n.yPos) && n.opacity !== 0 && Number(n.width) > 0 && Number(n.height) > 0).map((n) => ({ x: n.xPos, y: n.yPos, width: Number(n.width), height: Number(n.height) }));
return _(o);
}
function _(t) {
if (!t.length) return null;
const o = Math.min(...t.map((e) => e.x)), n = Math.min(...t.map((e) => e.y)), a = Math.max(...t.map((e) => e.x + e.width)), i = Math.max(...t.map((e) => e.y + e.height));
return { x: o, y: n, width: a - o, height: i - n };
}
const G = "defs, marker, clipPath, clippath, mask, pattern, symbol, linearGradient, radialGradient, filter";
function Z(t) {
const o = t.querySelector("svg"), n = o?.getScreenCTM?.()?.inverse?.();
if (!n || typeof DOMPoint > "u") return null;
let a = 1 / 0, i = 1 / 0, e = -1 / 0, c = -1 / 0;
for (const y of o.querySelectorAll("rect, text, path, image, circle, ellipse, line, polygon, polyline, foreignObject")) {
if (y.closest(G)) continue;
let s, r;
try {
s = y.getBBox(), r = y.getScreenCTM();
} catch {
continue;
}
if (!r || !s.width && !s.height || y.closest('[display="none"], [visibility="hidden"]')) continue;
const d = n.multiply(r);
for (const [f, l] of [[s.x, s.y], [s.x + s.width, s.y], [s.x, s.y + s.height], [s.x + s.width, s.y + s.height]]) {
const h = new DOMPoint(f, l).matrixTransform(d);
a = Math.min(a, h.x), i = Math.min(i, h.y), e = Math.max(e, h.x), c = Math.max(c, h.y);
}
}
return Number.isFinite(a) && e > a && c > i ? { x: a, y: i, width: e - a, height: c - i } : null;
}
function V(t, o, n, a = 24) {
const i = t.width + a * 2, e = t.height + a * 2, c = Math.min(o / i, n / e), y = o / c, s = n / c;
return { x: t.x - a + (i - y) / 2, y: t.y - a + (e - s) / 2, width: y, height: s };
}
function Y() {
const t = globalThis.scheduler;
return typeof t?.yield == "function" ? t.yield() : new Promise((o) => setTimeout(o, 0));
}
function Q(t, o) {
const { creative: n, boards: a, nodes: i, ...e } = t ?? {}, c = Array.isArray(t?.nodes) ? t.nodes : [];
if (!(o > 0) || c.length <= o) return [{ ...e, nodes: c }];
const { options: y, ...s } = e, r = (l) => Array.from({ length: Math.ceil(l.length / o) }, (h, m) => l.slice(m * o, (m + 1) * o)), d = c.filter((l) => l?.relationships?.associations?.length), f = c.map((l) => l?.relationships?.associations?.length ? { ...l, relationships: { ...l.relationships, associations: [] } } : l);
return [...r(f), ...r(d)].map((l, h) => ({ ...h === 0 ? e : s, nodes: l }));
}
function tt(t) {
let o = null;
const n = () => o ?? (o = t.model()), a = { ...P, ...t.noteStyle };
function i(r) {
const d = r.boardChromeStyles;
if (!d || typeof document > "u" || document.getElementById("sb-board-chrome")) return;
const f = document.createElement("style");
f.id = "sb-board-chrome", f.textContent = d, document.head.appendChild(f);
}
async function e(r) {
const d = T.includes(r?.kind), f = await n(), [l] = await Promise.all([
d ? t.boards() : null,
r?.kind === "nest" ? t.nest() : null,
r?.kind === "grid" ? t.grid ? t.grid() : Promise.reject(new Error("Pass a grid loader (slateboxjs/boards/grid) to draw a grid sheet.")) : null,
r?.kind === "axis" ? t.axis ? t.axis() : Promise.reject(new Error("Pass an axis loader (slateboxjs/boards/axis) to draw a timeline, an estimate or a spectrum.")) : null,
(d || r?.look || r?.rank || r?.behaviour) && !f.rulebookLoaded() && t.behaviour()
]);
return l ? { kit: l.kitFor(r.kind), layoutFor: l.boardLayoutFor } : { kit: void 0, layoutFor: (h) => ({ lanesPerRow: j(h, r) }) };
}
async function c(r, d, { how: f = "still", origin: l, scope: h, width: m = 1440, style: b } = {}) {
const g = await n();
i(g);
const { kit: u, layoutFor: x } = await e(d);
return g.attachWorkshop(r, d, {
readOnly: !0,
origin: l,
layout: x(m),
style: b ?? R(r.freeNodes?.() ?? [], g, a),
...f === "draft" ? { draft: !0 } : { still: !0 },
...(h || f === "draft") && { scope: h ?? "pv" },
...u ? { kit: u } : {}
});
}
async function y(r, d, { width: f = 1440, plainCards: l, yieldTo: h } = {}) {
const m = Array.isArray(d?.nodes) ? d.nodes : [], b = R(m, await n(), a, { plainCards: l }), g = [];
for (const u of D(d)) {
if (!u.origin) continue;
h && await h();
const x = u.id === "main";
try {
const S = await c(r, u.workshop, { how: "still", origin: u.origin, scope: x ? void 0 : u.id, width: f, style: b });
await S.whenDrawn?.(), g.push(S);
} catch (S) {
console.warn("A board on this slate could not be drawn on its picture.", S);
}
}
return g;
}
async function s(r, d, { frame: f, width: l = 1440, plainCards: h, slice: m = 0, yieldTo: b = Y } = {}) {
if (!t.Slate) throw new Error("renderStill needs the canvas: pass a Slate loader to createStillRenderer.");
const g = await t.Slate(), u = new g(r, {
name: d?.options?.name,
enabled: !1,
showMultiSelect: !1,
showUndoRedo: !1,
showZoom: !1,
showbirdsEye: !1,
viewPort: { showCoordinates: !1, allowDrag: !1 },
panZoom: { enabled: !1 },
events: { isReadOnly: () => !0 }
}), x = Q(d, m), S = x.length > 1 || m > 0, F = x.length > 1 && typeof u.settleLoad == "function", I = Math.ceil((d?.nodes?.length ?? 0) / m);
for (const [p, v] of x.entries())
p > 0 && await b(), await (F ? u.loadJSON(v, p > 0, !0, void 0, { partial: !0, linesOnly: p >= I, history: !1 }) : u.loadJSON(v, p > 0, !0));
F && u.settleLoad({ history: !1 });
const C = await y(u, d, { width: l, plainCards: h, ...S && { yieldTo: b } });
S && await b();
const L = _([q(d?.nodes), ...C.map((p) => p.frame ?? p.bounds)].filter(Boolean)), O = f ?? Z(r) ?? L ?? { x: 0, y: 0, width: 800, height: 450 }, M = () => {
const p = r.clientWidth, v = r.clientHeight;
if (!p || !v) return;
const k = V(O, p, v);
u.canvas?.viewbox?.(k.x, k.y, k.width, k.height);
};
M();
const N = typeof ResizeObserver > "u" ? null : new ResizeObserver(M);
return N?.observe(r), r.dataset.stillDrawn = "true", {
slate: u,
boards: C,
frame: O,
fit: M,
destroy() {
N?.disconnect();
for (const p of C)
try {
p.destroy();
} catch {
}
try {
u.destroy?.();
} catch {
}
r.replaceChildren(), delete r.dataset.stillDrawn;
}
};
}
return { loadBoardKit: e, drawBoard: c, drawSlateBoards: y, renderStill: s };
}
export {
T as KIT_KINDS,
J as componentSlate,
tt as createStillRenderer,
Z as drawnBox,
V as fitViewbox,
X as holdsBoards,
j as lanesPerRow,
q as notesBox,
D as slateBoards,
Q as stillSlices,
H as workshopCardLook,
P as workshopNoteStyle,
z as workshopOrigin,
R as workshopStyle,
Y as yieldToPage
};
