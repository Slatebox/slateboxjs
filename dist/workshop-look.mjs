const j = (r) => /^#[0-9a-f]{6}$/i.test(String(r)) ? String(r).slice(1).match(/../g).map((t) => parseInt(t, 16)) : null, A = (r, t) => r.map((h) => h * (1 - t) + 255 * t), C = (r) => "#" + r.map((t) => Math.round(t).toString(16).padStart(2, "0")).join(""), Q = 56, V = 48, Z = 8;
function W(r, t, h, n = 228, f = 22) {
const d = Math.min(84, h), c = Math.min(36, f), o = { x: r + 8, y: t + 6, width: n, height: 56 }, s = { x: o.x + n - d - 8, y: o.y + Math.round((56 - c) / 2), width: d, height: c };
return { label: o, value: s, strip: { x: r + 8, y: o.y + 48, width: n, height: 44 } };
}
const E = (r) => ({ textXAlign: "left", textInset: { left: 8 / r } });
function v(r, { cardEdge: t }) {
const h = j(r);
if (!h) return { fill: "#ffffff", edge: "#7f8a84" };
const n = h[0] * 0.21 + h[1] * 0.72 + h[2] * 0.07 < 168 ? A(h, 0.7) : h;
return { fill: C(A(n, 0.6)), edge: t(C(n)) };
}
const H = 160, B = 200, N = 14, Y = 208, y = 220, k = 88, X = 16, D = 36, q = 244, U = (r, t) => Math.max(1, Math.floor((r - t - 24) / y));
function G(r, t, h, n, f) {
const d = r.lanes.findIndex((e) => e.id === r.quiz?.tray), c = t[d], o = t.filter((e) => e !== c), s = r.lanes[0].station, M = (e) => e.height + (n ? Math.max(1, n[t.indexOf(e)]) - Math.max(1, h(t.indexOf(e))) : 0) * k;
if (s && f === 1) {
const e = (p) => p === c ? 9 : p.column, l = t.map(e);
let m = 0;
for (const p of [...new Set(l)].sort((b, _) => b - _)) {
const b = t.filter((T, I) => l[I] === p).sort((T, I) => T.row - I.row), _ = b.length > 1 ? 165 : 342;
let P = 0;
b.forEach((T, I) => {
Object.assign(T, { x: I * 177, y: m, width: _ }), P = Math.max(P, m + M(T) + D);
}), m = P;
}
t.forEach((p, b) => Object.assign(p, { column: Math.round(p.x / 177), row: [...new Set(l)].filter((_) => _ < l[b]).length }));
return;
}
if (s && [0, 1, 2].reduce((e, l) => {
const m = t.filter((p) => p.row === l);
return m.forEach((p) => {
p.y = e;
}), e + Math.max(0, ...m.map(M)) + D;
}, 0), !c || r.rank || o.length < 3 || !s && t.filter((e) => !e.row).length < o.length) return;
const u = (e) => e === d ? 1 : Math.max(1, h(e)), S = (e) => e === d || !n ? u(e) : Math.max(1, n[e]), x = (e, l) => e === c ? 0 : s ? e.y + e.height + (S(l) - u(l)) * k : 98 + S(l) * k, w = Math.max(...t.map(x)) + X;
s || o.forEach((e, l) => Object.assign(e, { x: l * e.width, y: 0, column: l, row: 0, height: 98 + Math.max(...t.map((m, p) => u(p))) * k }));
const a = s ? H : B, i = Math.min(...o.map((e) => e.x)), g = Math.max(...o.map((e) => e.x + e.width)) - i;
Object.assign(c, {
x: i,
y: w,
width: g,
height: Math.ceil(Math.max(1, h(d)) / U(g, a)) * k - 12 + 2 * N,
column: 0,
row: 1 + Math.max(...o.map((e) => e.row)),
head: a
});
}
function z(r, t, { laneId: h, width: n, head: f = 0 }, d, c) {
const o = r.get("column-" + h), s = U(n, f);
o.width = n - 4, o.vectorPath = d.box(o.width, o.height, (c.cornerRadius ?? -2) + 2), t.cards.filter((M) => M.laneId === h).forEach((M, u) => {
const S = r.get("card-" + M.id);
Object.assign(S, { xPos: o.xPos + f + 22 + u % s * y, yPos: o.yPos + N + Math.floor(u / s) * k, width: Y }), S.vectorPath = d.box(S.width, S.height, c.cornerRadius ?? 0);
});
}
function R(r, t, h, n, f, d) {
if (delete r.filters, r.borderWidth = 1, n.appearance?.palette) return;
const { fill: c, edge: o } = v(h ? r.backgroundColor : t, d);
Object.assign(r, { borderColor: o }, !h && !f.backgroundColor && { backgroundColor: c }, !h && f.textColor && { foregroundColor: f.textColor });
}
function $(r, t, h, n, f, d, c) {
if (t.lanes[0].station) return F(r, t, h, n, f, c);
const o = new Map(r.map(({ options: s }) => [s.id, s]));
for (const { id: s, label: M } of t.lanes) {
const u = o.get("lane-" + s), S = o.get("column-" + s), x = h.find((w) => w.laneId === s && w.head);
if (x && z(o, t, x, c, n), d && n.laneNames !== "wrap") {
const w = o.get("caption-" + s), a = w.foregroundColor;
w.backgroundColor === u.backgroundColor && Object.assign(w, { backgroundColor: a, foregroundColor: u.backgroundColor });
const i = (e) => c.fitName(M, e, w.xPos - u.xPos - 18 - 8, u.height - 8), g = i(f + 2);
Object.assign(u, t.appearance?.headerSize ? i(Math.min(36, Math.round(g.fontSize * 1.3))) : g, E(u.width), !t.appearance?.headers && !t.appearance?.palette && { borderWidth: 0 });
}
if (!n.card || n.cardDefault) {
for (const w of t.cards) if (w.laneId === s && !w.look) {
const a = o.get("card-" + w.id);
R(a, S.backgroundColor, !1, t, n, c), n.cornerRadius !== void 0 && (a.vectorPath = c.box(a.width, a.height, n.cornerRadius));
}
}
}
}
function F(r, t, h, n, f, d) {
const c = new Map(r.map(({ options: o }) => [o.id, o]));
for (const { id: o, label: s } of t.lanes) {
const M = h.find((i) => i.laneId === o), u = M.head && M, S = u ? 0 : M.width - q, x = c.get("lane-" + o), w = c.get("column-" + o), a = j(x.backgroundColor);
if (!t.appearance?.palette && a && (Object.assign(w, { backgroundColor: C(A(a, 0.6)), borderColor: C(A(a, 0.1)), borderStyle: "solid" }), t.appearance?.headers || (x.borderWidth = 0)), S) for (const i of [x, w, c.get("caption-" + o), ...t.cards.filter((g) => g.laneId === o).map((g) => c.get("card-" + g.id))])
i.width += S, i.vectorPath = d.box(i.width, i.height, (n.cornerRadius ?? 0) + (i === w && n.cornerRadius !== void 0 ? 2 : 0));
S && Object.assign(x, d.fitName(s, f, x.width - 16, x.height - 14)), u && (Object.assign(x, { width: u.head }, d.fitName(s, f, u.head - 16, x.height - 8)), x.vectorPath = d.box(x.width, x.height, n.cornerRadius ?? 0), z(c, t, u, d, n)), Object.assign(x, E(x.width));
for (const i of t.cards) i.laneId === o && !i.look && R(c.get("card-" + i.id), w.backgroundColor, !t.quiz, t, n, d);
}
}
function J(r, t, h, n, f) {
const d = n.cornerRadius ?? 0, c = r.map(({ options: a }, i) => {
const { name: g } = t[i], e = g.indexOf("-");
return { o: a, part: t[i], kind: g.slice(0, e), lane: g.slice(e + 1) };
}), o = (a) => c.filter((i) => i.kind === a), s = o("column"), M = o("lane"), u = o("caption");
for (const { o: a } of s)
h.kind === "axis" && !h.appearance?.palette && Object.assign(a, a.yPos === Math.min(...s.map((i) => i.o.yPos)) ? { backgroundColor: "#ecf5f2" } : { backgroundColor: "#fdf2de", borderWidth: 0 }), a.vectorPath = f.box(a.width, a.height, d + 2);
const S = M.map(({ o: a, part: i, lane: g }) => {
const { x: e, y: l, width: m, height: p } = i, b = e + m, _ = b + 48, P = s.find((O) => O.lane === g)?.part, T = u.filter((O) => O.lane === g), I = !n.lesson && P && _ <= P.x + P.width && !T.some(({ part: O }) => O.y < l + p && O.y + O.height > l && O.x < _ && O.x + O.width > b);
if (I && (a.width = h.kind === "pipeline" || h.kind === "nest" ? Math.max(_ - e, P.width - 2 * (e - P.x)) : _ - e), a.vectorPath = i.vectorPath ?? f.box(a.width, a.height, d), I)
for (const O of [{ o: a, part: i }, ...T]) O.part.textXAlign || Object.assign(O.o, E(O.o.width));
return h.kind === "axis" ? s[0].part.width - 180 : m - 12 - (I ? 8 : 0);
}), x = (a) => M.map(({ o: i }, g) => f.fitName(i.name, a, S[g], i.height - 6)), w = Math.min(...x(Math.min(...M.map(({ part: a }) => a.fontSize ?? n.fontSize ?? 14))).map((a) => a.fontSize));
if (x(w).forEach((a, i) => Object.assign(M[i].o, a)), h.kind === "axis") for (const { o: a, kind: i } of [...M, ...u]) {
const { xPos: g, width: e } = s[0].o, l = i === "lane", m = l ? e - 160 : 136;
Object.assign(a, E(m), { fontSize: w, width: m, xPos: l ? g + 12 : g + e - 148, vectorPath: f.box(m, a.height, d) }, !l && { textXAlign: "right", textInset: { right: 8 / m } });
}
if (!(n.card && !n.cardDefault))
for (const { o: a, part: i } of o("card")) {
if (i.line !== void 0 || i.image) continue;
const g = i.x + i.width / 2, e = i.y + i.height / 2, l = s.find(({ part: m }) => g >= m.x && g <= m.x + m.width && e >= m.y && e <= m.y + m.height);
R(a, l?.o.backgroundColor, i.fill && i.fill !== "#fffdf6", h, n, f), i.lineWidth !== void 0 && (a.borderWidth = i.lineWidth), !i.marker && !i.vectorPath && (a.vectorPath = f.box(a.width, a.height, d));
}
}
function K(r, t, h) {
const n = Math.floor((t - 12) / 6.959999999999999), f = Math.min(2, Math.floor((h - 4) / (12 * 1.3)));
let d = 1, c = 0;
for (const o of r.split(" ")) {
if (o.length > n) return !1;
c && c + 1 + o.length > n ? (d++, c = o.length) : c += (c ? 1 : 0) + o.length;
}
return d <= f;
}
function L(r, t) {
const h = /* @__PURE__ */ new Map();
for (const n of r) {
const f = n.text;
if (!n.name.startsWith("card-") || !f || K(f, n.width, n.height)) continue;
const d = Math.ceil(f.length * 13 * 0.58), c = n.x + n.width + 10, o = c + d <= t - 4;
h.set(n.name, { t: "text", x: o ? c : n.x - 10, y: n.y + n.height / 2 + 4, text: f, size: 13, anchor: o ? "start" : "end", past: o ? d : 0 }), n.text = "";
}
return h;
}
const tt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
__proto__: null,
STUDIO_BAR: 56,
STUDIO_NAME_INSET: 8,
STUDIO_STRIP: 48,
laneHeaderStudio: W,
layUnder: G,
shortBars: L,
studioColumns: $,
studioNotes: J,
studioPaper: v
}, Symbol.toStringTag, { value: "Module" }));
export {
Q as STUDIO_BAR,
Z as STUDIO_NAME_INSET,
V as STUDIO_STRIP,
tt as l,
W as laneHeaderStudio,
G as layUnder,
L as shortBars,
$ as studioColumns,
J as studioNotes,
v as studioPaper
};
