import { f as G, c as V, m as W } from "./connectorPath-CV0540Wg.mjs";
import { n as q, r as J, s as K, p as Z, e as tt } from "./ShapeRegistry-a23FQktT.mjs";
const L = (t) => typeof t == "number" && Number.isFinite(t), P = (t, n = 0) => L(Number(t)) && t !== null && t !== "" ? Number(t) : n, et = { bezier: "curved", curved: "curved", orthogonal: "orthogonal", straight: "straight", linear: "straight" }, ot = (t) => t?.lineType && et[String(t.lineType)] || "curved", nt = 30;
function it(t) {
const n = { outline: null, outlineBox: null, outlinePath: null, keepAspect: !1 };
if (t.svgContent || t.image) return n;
const e = J(t.shape, t.vectorPath);
if (!e) return n;
const i = P(t.width), r = P(t.height), a = K(e, i, r), h = a ? a.path : e.path;
let s, o = { x: 0, y: 0, width: i, height: r };
try {
if (s = _(h).map((u) => [u.x, u.y]), !a) {
const u = Z(h);
o = { x: u.x, y: u.y, width: u.width, height: u.height };
}
} catch {
return n;
}
return !s.length || !(o.width > 0) || !(o.height > 0) || !L(o.x) || !L(o.y) ? n : { outline: [s], outlineBox: o, outlinePath: h, keepAspect: String(t.vectorPath || t.shape || "").toLowerCase() === "circle" };
}
function rt(t) {
const n = [];
for (const e of Array.isArray(t?.nodes) ? t.nodes : []) {
const i = e?.options ?? e;
if (!i || i.id === void 0 || i.id === null) continue;
const r = P(typeof i.rotate == "object" && i.rotate ? i.rotate.rotationAngle : i.rotate, 0);
n.push({
id: String(i.id),
...q(i, 0),
width: P(i.width),
height: P(i.height),
...i.groupId ? { groupId: String(i.groupId) } : {},
rotate: r,
ignored: !!(i.isComment || i.hidden),
...i.textYAlign === "top" && i.text ? { words: { text: String(i.text), fontSize: i.fontSize, lineHeight: i.lineHeight, textXAlign: i.textXAlign, textYAlign: "top" } } : {},
...it(i)
});
}
return n;
}
function st(t) {
const n = /* @__PURE__ */ new Set(), e = [];
for (const i of Array.isArray(t?.nodes) ? t.nodes : [])
for (const r of i?.relationships?.associations ?? []) {
if (!r || r.parentId == null || r.childId == null) continue;
const a = r.id ? `id:${r.id}` : `${r.parentId}->${r.childId}`;
n.has(a) || (n.add(a), e.push(r));
}
return e;
}
const v = (t, n, e) => {
if (!e) return t;
const i = e * Math.PI / 180, r = Math.cos(i), a = Math.sin(i), h = t[0] - n[0], s = t[1] - n[1];
return [n[0] + h * r - s * a, n[1] + h * a + s * r];
}, S = (t) => [t.x + t.width / 2, t.y + t.height / 2];
function j(t) {
if (!t.rotate) return { x: t.x, y: t.y, width: t.width, height: t.height };
const n = S(t), e = [[t.x, t.y], [t.x + t.width, t.y], [t.x, t.y + t.height], [t.x + t.width, t.y + t.height]].map((s) => v(s, n, t.rotate)), i = e.map((s) => s[0]), r = e.map((s) => s[1]), a = Math.min(...i), h = Math.min(...r);
return { x: a, y: h, width: Math.max(...i) - a, height: Math.max(...r) - h };
}
const T = /* @__PURE__ */ new Map(), ht = 64;
function _(t) {
if (!t) return [];
let n = T.get(t);
return n || (n = tt(t), T.size >= ht && T.delete(T.keys().next().value), T.set(t, n)), n;
}
function ct(t) {
const n = t.outlineBox;
let e = t.width / n.width, i = t.height / n.height, r = t.x, a = t.y;
if (t.keepAspect) {
const o = Math.min(e, i);
r += (t.width - n.width * o) / 2, a += (t.height - n.height * o) / 2, e = i = o;
}
const h = _(t.outlinePath).map((o) => [o.x, o.y]), s = S(t);
return h.map(([o, u]) => v([r + (o - n.x) * e, a + (u - n.y) * i], s, t.rotate));
}
function N(t, n) {
const e = S(t);
if (t.outline && t.outlineBox) {
const p = ct(t), g = n[0] - e[0], f = n[1] - e[1], M = Math.hypot(g, f) || 1, E = g / M, I = f / M;
let m = null, O = -1 / 0;
for (const [y, k] of p) {
const b = y - e[0], x = k - e[1], w = b * E + x * I - Math.abs(b * I - x * E) * 1.5;
w > O && (O = w, m = [y, k]);
}
if (m) return m;
}
const i = v(n, e, -t.rotate), r = i[0] - e[0], a = i[1] - e[1], h = Math.hypot(r, a);
if (!h) return e;
const s = r / h, o = a / h, u = [], c = t.x, l = t.x + t.width, A = t.y, B = t.y + t.height;
if (s) for (const p of [c, l]) {
const g = (p - e[0]) / s, f = e[1] + g * o;
f >= A && f <= B && g > 0 && u.push([p, f, g]);
}
if (o) for (const p of [A, B]) {
const g = (p - e[1]) / o, f = e[0] + g * s;
f >= c && f <= l && g > 0 && u.push([f, p, g]);
}
return u.length ? (u.sort((p, g) => p[2] - g[2]), v([u[0][0], u[0][1]], e, t.rotate)) : e;
}
const D = (t, n) => v([t.x + (n.x ?? 0.5) * t.width, t.y + (n.y ?? 0.5) * t.height], S(t), t.rotate);
function U(t, n) {
if (!t.width || !t.height) return null;
const e = S(t), i = v(n, e, -t.rotate), r = (i[0] - t.x) / t.width, a = (i[1] - t.y) / t.height, h = Math.min(r, 1 - r, a, 1 - a), s = h === r ? [-1, 0] : h === 1 - r ? [1, 0] : h === a ? [0, -1] : [0, 1], o = t.rotate * Math.PI / 180;
return [s[0] * Math.cos(o) - s[1] * Math.sin(o), s[0] * Math.sin(o) + s[1] * Math.cos(o)];
}
const X = (t, n) => t === "left" ? [n[0] - 1e5, n[1]] : t === "right" ? [n[0] + 1e5, n[1]] : t === "top" ? [n[0], n[1] - 1e5] : [n[0], n[1] + 1e5], at = (t) => String(Math.round(t * 100) / 100), lt = (t) => t.map(([n, ...e]) => n + e.map(at).join(" ")).join(" ");
function dt(t, n) {
const e = [];
let i = [0, 0];
for (const [h, ...s] of t) {
if (h === "M" || h === "L") {
i = [s[0], s[1]], e.push(i);
continue;
}
const o = 32;
for (let u = 1; u <= o; u++) {
const c = u / o, l = 1 - c;
h === "C" ? e.push([l * l * l * i[0] + 3 * l * l * c * s[0] + 3 * l * c * c * s[2] + c * c * c * s[4], l * l * l * i[1] + 3 * l * l * c * s[1] + 3 * l * c * c * s[3] + c * c * c * s[5]]) : h === "Q" && e.push([l * l * i[0] + 2 * l * c * s[0] + c * c * s[2], l * l * i[1] + 2 * l * c * s[1] + c * c * s[3]]);
}
i = [s[s.length - 2], s[s.length - 1]];
}
const r = e.slice(1).map((h, s) => Math.hypot(h[0] - e[s][0], h[1] - e[s][1]));
let a = r.reduce((h, s) => h + s, 0) * n;
for (let h = 0; h < r.length; h++) {
if (a <= r[h] || h === r.length - 1) {
const s = r[h] ? Math.min(1, a / r[h]) : 0;
return [e[h][0] + (e[h + 1][0] - e[h][0]) * s, e[h][1] + (e[h + 1][1] - e[h][1]) * s];
}
a -= r[h];
}
return e[0] ?? [0, 0];
}
function ut(t, n) {
const e = t.map((r) => ({ x: r.x, y: r.y, width: r.width, height: r.height, id: r.id, groupId: r.groupId, linked: n.has(r.id) })), i = G(e);
return (i ? e.slice(0, e.indexOf(i)) : e).map((r) => r.id);
}
function pt(t, { only: n } = {}) {
const e = rt(t), i = new Map(e.map((o) => [o.id, o])), r = st(t), a = /* @__PURE__ */ new Set();
for (const o of r)
a.add(String(o.parentId)), a.add(String(o.childId));
const h = n ? new Set(Array.from(n, String)) : null, s = [];
for (const o of r) {
const u = String(o.id ?? `${o.parentId}->${o.childId}`);
if (h && !h.has(u) && !h.has(`${o.parentId}->${o.childId}`)) continue;
const c = i.get(String(o.parentId)), l = i.get(String(o.childId));
if (!c || !l || o.targetPoint) continue;
const A = ot(o), B = P(o.lineWidth, 0) || 3, p = S(c), g = S(l), f = o.sourceAnchor ? D(c, o.sourceAnchor) : N(c, g), M = o.targetAnchor ? D(l, o.targetAnchor) : N(l, p), E = o.showParentArrow === !0, I = o.showChildArrow !== !1, m = W(B), O = A === "orthogonal" ? e.filter((d) => d !== c && d !== l && !d.ignored && d.width > 0 && d.height > 0).map((d) => ({ x: d.x, y: d.y, width: d.width, height: d.height, ...d.groupId && { group: d.groupId }, ...d.groupId && a.has(d.id) && { linked: !0 }, ...d.words })) : null, y = V({
type: A,
p1: f,
p2: M,
c1: p,
c2: g,
sourceAnchored: !!o.sourceAnchor,
targetAnchored: !!o.targetAnchor,
sourceNormal: () => U(c, f),
targetNormal: () => U(l, M),
lineCurviness: o.lineCurviness,
lineCurveType: o.lineCurveType,
curveRadius: nt,
obstacles: O,
sourceBox: j(c),
targetBox: j(l),
startPinned: !!o.sourceAnchor,
endPinned: !!o.targetAnchor,
settle: (d, C) => d === "source" ? N(c, X(C, p)) : N(l, X(C, g)),
markerSourceSize: E ? m : 0,
markerTargetSize: I ? m : 0
}), k = y[0], b = y[1], x = y[y.length - 1];
k[1], k[2];
const w = [x[x.length - 2], x[x.length - 1]], $ = f, z = I ? M : w, R = (d, C) => Math.atan2(C[1] - d[1], C[0] - d[0]), H = x[0] === "C" ? [x[3], x[4]] : x[0] === "Q" ? [x[1], x[2]] : (() => {
const d = y[y.length - 2];
return [d[d.length - 2], d[d.length - 1]];
})(), Q = b ? [b[1], b[2]] : w, Y = o.label ? String(o.label) : null, F = L(o.labelPosition) ? Math.min(0.95, Math.max(0.05, o.labelPosition)) : 0.5;
s.push({
id: u,
from: c.id,
to: l.id,
type: A,
d: lt(y),
commands: y,
width: B,
arrowStart: E ? { tip: $, size: m, angle: R(Q, $) } : null,
arrowEnd: I ? { tip: z, size: m, angle: R(Math.hypot(z[0] - w[0], z[1] - w[1]) > 0.01 ? w : H, z) } : null,
label: Y,
labelAt: Y ? dt(y, F) : null
});
}
return { under: ut(e, a), lines: s };
}
export {
st as associationsOf,
N as edgeToward,
rt as lineNotesOf,
ot as lineTypeOf,
ut as notesUnderLines,
lt as pathData,
pt as slateLineLayout,
j as turnedBox
};
//# sourceMappingURL=lines.mjs.map
