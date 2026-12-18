import { f as G, c as V, m as W } from "./connectorPath-7xPN4E5v.mjs";
import { n as q, r as J, s as K, p as Z, e as tt } from "./ShapeRegistry-a23FQktT.mjs";
const O = (t) => typeof t == "number" && Number.isFinite(t), et = (t) => O(t) ? Math.min(72, Math.max(8, t)) : 13, P = (t, n = 0) => O(Number(t)) && t !== null && t !== "" ? Number(t) : n, ot = { bezier: "curved", curved: "curved", orthogonal: "orthogonal", straight: "straight", linear: "straight" }, nt = (t) => t?.lineType && ot[String(t.lineType)] || "curved", it = 30;
function rt(t) {
const n = { outline: null, outlineBox: null, outlinePath: null, keepAspect: !1 };
if (t.svgContent || t.image) return n;
const e = J(t.shape, t.vectorPath);
if (!e) return n;
const i = P(t.width), r = P(t.height), c = K(e, i, r), h = c ? c.path : e.path;
let s, o = { x: 0, y: 0, width: i, height: r };
try {
if (s = X(h).map((u) => [u.x, u.y]), !c) {
const u = Z(h);
o = { x: u.x, y: u.y, width: u.width, height: u.height };
}
} catch {
return n;
}
return !s.length || !(o.width > 0) || !(o.height > 0) || !O(o.x) || !O(o.y) ? n : { outline: [s], outlineBox: o, outlinePath: h, keepAspect: String(t.vectorPath || t.shape || "").toLowerCase() === "circle" };
}
function st(t) {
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
...rt(i)
});
}
return n;
}
function ht(t) {
const n = /* @__PURE__ */ new Set(), e = [];
for (const i of Array.isArray(t?.nodes) ? t.nodes : [])
for (const r of i?.relationships?.associations ?? []) {
if (!r || r.parentId == null || r.childId == null) continue;
const c = r.id ? `id:${r.id}` : `${r.parentId}->${r.childId}`;
n.has(c) || (n.add(c), e.push(r));
}
return e;
}
const v = (t, n, e) => {
if (!e) return t;
const i = e * Math.PI / 180, r = Math.cos(i), c = Math.sin(i), h = t[0] - n[0], s = t[1] - n[1];
return [n[0] + h * r - s * c, n[1] + h * c + s * r];
}, S = (t) => [t.x + t.width / 2, t.y + t.height / 2];
function j(t) {
if (!t.rotate) return { x: t.x, y: t.y, width: t.width, height: t.height };
const n = S(t), e = [[t.x, t.y], [t.x + t.width, t.y], [t.x, t.y + t.height], [t.x + t.width, t.y + t.height]].map((s) => v(s, n, t.rotate)), i = e.map((s) => s[0]), r = e.map((s) => s[1]), c = Math.min(...i), h = Math.min(...r);
return { x: c, y: h, width: Math.max(...i) - c, height: Math.max(...r) - h };
}
const z = /* @__PURE__ */ new Map(), at = 64;
function X(t) {
if (!t) return [];
let n = z.get(t);
return n || (n = tt(t), z.size >= at && z.delete(z.keys().next().value), z.set(t, n)), n;
}
function ct(t) {
const n = t.outlineBox;
let e = t.width / n.width, i = t.height / n.height, r = t.x, c = t.y;
if (t.keepAspect) {
const o = Math.min(e, i);
r += (t.width - n.width * o) / 2, c += (t.height - n.height * o) / 2, e = i = o;
}
const h = X(t.outlinePath).map((o) => [o.x, o.y]), s = S(t);
return h.map(([o, u]) => v([r + (o - n.x) * e, c + (u - n.y) * i], s, t.rotate));
}
function L(t, n) {
const e = S(t);
if (t.outline && t.outlineBox) {
const p = ct(t), g = n[0] - e[0], f = n[1] - e[1], M = Math.hypot(g, f) || 1, E = g / M, b = f / M;
let m = null, T = -1 / 0;
for (const [y, k] of p) {
const I = y - e[0], x = k - e[1], w = I * E + x * b - Math.abs(I * b - x * E) * 1.5;
w > T && (T = w, m = [y, k]);
}
if (m) return m;
}
const i = v(n, e, -t.rotate), r = i[0] - e[0], c = i[1] - e[1], h = Math.hypot(r, c);
if (!h) return e;
const s = r / h, o = c / h, u = [], a = t.x, l = t.x + t.width, A = t.y, B = t.y + t.height;
if (s) for (const p of [a, l]) {
const g = (p - e[0]) / s, f = e[1] + g * o;
f >= A && f <= B && g > 0 && u.push([p, f, g]);
}
if (o) for (const p of [A, B]) {
const g = (p - e[1]) / o, f = e[0] + g * s;
f >= a && f <= l && g > 0 && u.push([f, p, g]);
}
return u.length ? (u.sort((p, g) => p[2] - g[2]), v([u[0][0], u[0][1]], e, t.rotate)) : e;
}
const D = (t, n) => v([t.x + (n.x ?? 0.5) * t.width, t.y + (n.y ?? 0.5) * t.height], S(t), t.rotate);
function F(t, n) {
if (!t.width || !t.height) return null;
const e = S(t), i = v(n, e, -t.rotate), r = (i[0] - t.x) / t.width, c = (i[1] - t.y) / t.height, h = Math.min(r, 1 - r, c, 1 - c), s = h === r ? [-1, 0] : h === 1 - r ? [1, 0] : h === c ? [0, -1] : [0, 1], o = t.rotate * Math.PI / 180;
return [s[0] * Math.cos(o) - s[1] * Math.sin(o), s[0] * Math.sin(o) + s[1] * Math.cos(o)];
}
const U = (t, n) => t === "left" ? [n[0] - 1e5, n[1]] : t === "right" ? [n[0] + 1e5, n[1]] : t === "top" ? [n[0], n[1] - 1e5] : [n[0], n[1] + 1e5], lt = (t) => String(Math.round(t * 100) / 100), dt = (t) => t.map(([n, ...e]) => n + e.map(lt).join(" ")).join(" ");
function ut(t, n) {
const e = [];
let i = [0, 0];
for (const [h, ...s] of t) {
if (h === "M" || h === "L") {
i = [s[0], s[1]], e.push(i);
continue;
}
const o = 32;
for (let u = 1; u <= o; u++) {
const a = u / o, l = 1 - a;
h === "C" ? e.push([l * l * l * i[0] + 3 * l * l * a * s[0] + 3 * l * a * a * s[2] + a * a * a * s[4], l * l * l * i[1] + 3 * l * l * a * s[1] + 3 * l * a * a * s[3] + a * a * a * s[5]]) : h === "Q" && e.push([l * l * i[0] + 2 * l * a * s[0] + a * a * s[2], l * l * i[1] + 2 * l * a * s[1] + a * a * s[3]]);
}
i = [s[s.length - 2], s[s.length - 1]];
}
const r = e.slice(1).map((h, s) => Math.hypot(h[0] - e[s][0], h[1] - e[s][1]));
let c = r.reduce((h, s) => h + s, 0) * n;
for (let h = 0; h < r.length; h++) {
if (c <= r[h] || h === r.length - 1) {
const s = r[h] ? Math.min(1, c / r[h]) : 0;
return [e[h][0] + (e[h + 1][0] - e[h][0]) * s, e[h][1] + (e[h + 1][1] - e[h][1]) * s];
}
c -= r[h];
}
return e[0] ?? [0, 0];
}
function gt(t, n) {
const e = t.map((r) => ({ x: r.x, y: r.y, width: r.width, height: r.height, id: r.id, groupId: r.groupId, linked: n.has(r.id) })), i = G(e);
return (i ? e.slice(0, e.indexOf(i)) : e).map((r) => r.id);
}
function xt(t, { only: n } = {}) {
const e = st(t), i = new Map(e.map((o) => [o.id, o])), r = ht(t), c = /* @__PURE__ */ new Set();
for (const o of r)
c.add(String(o.parentId)), c.add(String(o.childId));
const h = n ? new Set(Array.from(n, String)) : null, s = [];
for (const o of r) {
const u = String(o.id ?? `${o.parentId}->${o.childId}`);
if (h && !h.has(u) && !h.has(`${o.parentId}->${o.childId}`)) continue;
const a = i.get(String(o.parentId)), l = i.get(String(o.childId));
if (!a || !l || o.targetPoint) continue;
const A = nt(o), B = P(o.lineWidth, 0) || 3, p = S(a), g = S(l), f = o.sourceAnchor ? D(a, o.sourceAnchor) : L(a, g), M = o.targetAnchor ? D(l, o.targetAnchor) : L(l, p), E = o.showParentArrow === !0, b = o.showChildArrow !== !1, m = W(B), T = A === "orthogonal" ? e.filter((d) => d !== a && d !== l && !d.ignored && d.width > 0 && d.height > 0).map((d) => ({ x: d.x, y: d.y, width: d.width, height: d.height, ...d.groupId && { group: d.groupId }, ...d.groupId && c.has(d.id) && { linked: !0 }, ...d.words })) : null, y = V({
type: A,
p1: f,
p2: M,
c1: p,
c2: g,
sourceAnchored: !!o.sourceAnchor,
targetAnchored: !!o.targetAnchor,
sourceNormal: () => F(a, f),
targetNormal: () => F(l, M),
lineCurviness: o.lineCurviness,
lineCurveType: o.lineCurveType,
curveRadius: it,
obstacles: T,
sourceBox: j(a),
targetBox: j(l),
startPinned: !!o.sourceAnchor,
endPinned: !!o.targetAnchor,
settle: (d, C) => d === "source" ? L(a, U(C, p)) : L(l, U(C, g)),
markerSourceSize: E ? m : 0,
markerTargetSize: b ? m : 0
}), k = y[0], I = y[1], x = y[y.length - 1];
k[1], k[2];
const w = [x[x.length - 2], x[x.length - 1]], $ = f, N = b ? M : w, R = (d, C) => Math.atan2(C[1] - d[1], C[0] - d[0]), _ = x[0] === "C" ? [x[3], x[4]] : x[0] === "Q" ? [x[1], x[2]] : (() => {
const d = y[y.length - 2];
return [d[d.length - 2], d[d.length - 1]];
})(), H = I ? [I[1], I[2]] : w, Y = o.label ? String(o.label) : null, Q = O(o.labelPosition) ? Math.min(0.95, Math.max(0.05, o.labelPosition)) : 0.5;
s.push({
id: u,
from: a.id,
to: l.id,
type: A,
d: dt(y),
commands: y,
width: B,
arrowStart: E ? { tip: $, size: m, angle: R(H, $) } : null,
arrowEnd: b ? { tip: N, size: m, angle: R(Math.hypot(N[0] - w[0], N[1] - w[1]) > 0.01 ? w : _, N) } : null,
label: Y,
labelAt: Y ? ut(y, Q) : null,
labelSize: et(o.labelFontSize)
});
}
return { under: gt(e, c), lines: s };
}
export {
ht as associationsOf,
L as edgeToward,
et as labelFontSizeOf,
st as lineNotesOf,
nt as lineTypeOf,
gt as notesUnderLines,
dt as pathData,
xt as slateLineLayout,
j as turnedBox
};
//# sourceMappingURL=lines.mjs.map
