const Dt = (t, n) => !!t.groupId && n.groupId === t.groupId && !n.linked, Pt = (t, n) => t !== n && !Dt(t, n) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height;
function Rt(t) {
for (let n = 0; n < t.length; n++) {
let e = !1;
for (let o = n + 1; o < t.length && !e; o++) e = Pt(t[n], t[o]);
if (!e) return t[n];
}
return null;
}
function Vt(t, n, e) {
if (n.parentNode !== t) return !1;
const o = /* @__PURE__ */ new Map();
for (const a of e) a.element.parentNode === t && o.set(a.element, a);
const i = [];
for (const a of Array.from(t.children)) {
const m = o.get(a);
m && i.push(m);
}
const c = Rt(i), h = c ? i.slice(0, i.indexOf(c)) : i, l = h[h.length - 1] ?? null, u = (a) => Array.prototype.indexOf.call(t.children, a), r = u(n), f = !l || u(l.element) < r, g = !c || r < u(c.element);
return f && g ? !1 : (c ? t.insertBefore(n, c.element) : t.insertBefore(n, l ? l.element.nextSibling : t.firstChild), !0);
}
const E = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function Ht(t, n, e, o, i = 20) {
const c = n[0] - t[0], h = n[1] - t[1], l = t[0] < e[0], u = t[1] < e[1], r = n[0] < o[0], f = n[1] < o[1];
if (Math.abs(c) <= E.snap && Math.abs(h) > E.snap) {
const a = (t[0] + n[0]) / 2;
return [[a, t[1]], [a, n[1]]];
}
if (Math.abs(h) <= E.snap && Math.abs(c) > E.snap) {
const a = (t[1] + n[1]) / 2;
return [[t[0], a], [n[0], a]];
}
if (Math.abs(c) > Math.abs(h)) {
if (l === r) {
const m = Math.max(i, Math.abs(h) / 2), w = t[1] + (h > 0 ? -m : m);
return [[t[0], t[1]], [t[0], w], [n[0], w], [n[0], n[1]]];
}
const a = t[0] + c / 2;
return [[t[0], t[1]], [a, t[1]], [a, n[1]], [n[0], n[1]]];
}
if (u === f) {
const a = Math.max(i, Math.abs(c) / 2), m = t[0] + (c > 0 ? -a : a);
return [[t[0], t[1]], [m, t[1]], [m, n[1]], [n[0], n[1]]];
}
const g = t[1] + h / 2;
return [[t[0], t[1]], [t[0], g], [n[0], g], [n[0], n[1]]];
}
const ct = (t, n) => ({ x: t.x - n, y: t.y - n, width: t.width + 2 * n, height: t.height + 2 * n }), Q = (t, n) => t.x < n.x + n.width && n.x < t.x + t.width && t.y < n.y + n.height && n.y < t.y + t.height, yt = (t, n) => t !== n && !t.band && !n.band && !(t.group && t.group === n.group && !n.linked) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height, ot = (t, n, e) => n > t.x + 1e-6 && n < t.x + t.width - 1e-6 && e > t.y + 1e-6 && e < t.y + t.height - 1e-6;
function Lt(t, n, e, o) {
const i = ct(e, -o);
if (i.width <= 0 || i.height <= 0) return !1;
const c = n[0] - t[0], h = n[1] - t[1];
let l = 0, u = 1;
const r = [[-c, t[0] - i.x], [c, i.x + i.width - t[0]], [-h, t[1] - i.y], [h, i.y + i.height - t[1]]];
for (const [f, g] of r)
if (f === 0) {
if (g <= 0) return !1;
} else {
const a = g / f;
if (f < 0 ? l = Math.max(l, a) : u = Math.min(u, a), l >= u) return !1;
}
return u - l > 1e-6;
}
const U = 28, it = U + 12, bt = 3, Xt = 24;
function Yt(t) {
if (!t || t.textYAlign !== "top") return null;
const n = String(t.text ?? "").trim(), e = Number(t.width), o = Number(t.height);
if (!n || !(e > 0) || !(o > 0)) return null;
const i = Number(t.fontSize) > 0 ? Number(t.fontSize) : 14, c = Number(t.lineHeight) >= 0.8 && Number(t.lineHeight) <= 3 ? Number(t.lineHeight) : 1.3, h = Math.max(i, e - 10), l = i * 0.6;
let u = 0, r = 0;
for (const m of n.split(`
`)) {
const w = m.trim().length * l;
u += Math.max(1, Math.ceil(w / h)), r = Math.max(r, Math.min(h, w));
}
const f = Math.min(e, r + 10), g = Math.min(o, 5 + u * i * c + 4);
return { x: t.textXAlign === "left" ? t.x : t.textXAlign === "right" ? t.x + e - f : t.x + (e - f) / 2, y: t.y, width: f, height: g };
}
const Gt = (t) => {
const n = t && (t.title || (t.textYAlign === "top" ? Yt(t) : null));
return n && n.width > 0 && n.height > 0 ? { x: n.x, y: n.y, width: n.width, height: n.height, band: !0 } : null;
};
function wt(t, n, e) {
if (Math.abs(t[1] - n[1]) < 1e-6) {
const o = Math.min(Math.max(t[0], n[0]), e.x + e.width) - Math.max(Math.min(t[0], n[0]), e.x);
return o > 0 ? (Math.abs(t[1] - e.y) < U ? o : 0) + (Math.abs(t[1] - e.y - e.height) < U ? o : 0) : 0;
}
if (Math.abs(t[0] - n[0]) < 1e-6) {
const o = Math.min(Math.max(t[1], n[1]), e.y + e.height) - Math.max(Math.min(t[1], n[1]), e.y);
return o > 0 ? (Math.abs(t[0] - e.x) < U ? o : 0) + (Math.abs(t[0] - e.x - e.width) < U ? o : 0) : 0;
}
return 0;
}
function mt(t, n) {
let e = 0;
for (let o = 0; o + 1 < t.length; o++) e += wt(t[o], t[o + 1], n);
return e > Xt;
}
function rt(t, n, e = 2) {
for (let o = 0; o + 1 < t.length; o++) if (Lt(t[o], t[o + 1], n, e)) return !0;
return !1;
}
function Wt(t, n) {
return (e) => !Q(e, t) && !Q(e, n);
}
function qt(t, n, e) {
const o = [...t, n, e];
return (i) => !!i && i.width > 0 && i.height > 0 && !Q(i, n) && !Q(i, e) && !o.some((c) => yt(i, c));
}
function Qt(t) {
const n = Math.min(...t.map((o) => o.x)), e = Math.min(...t.map((o) => o.y));
return { x: n, y: e, width: Math.max(...t.map((o) => o.x + o.width)) - n, height: Math.max(...t.map((o) => o.y + o.height)) - e };
}
const q = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, vt = [[1, 0], [-1, 0], [0, 1], [0, -1]], It = (t) => t[0] > 0 ? 0 : t[0] < 0 ? 1 : t[1] > 0 ? 2 : 3, Mt = (t) => t ^ 1;
function V(t, n) {
const e = { left: Math.abs(n[0] - t.x), right: Math.abs(t.x + t.width - n[0]), top: Math.abs(n[1] - t.y), bottom: Math.abs(t.y + t.height - n[1]) };
return Object.keys(e).reduce((o, i) => e[i] < e[o] ? i : o);
}
function xt(t, n) {
const e = V(t, n), o = e === "left" || e === "right" ? [n[1] - t.y, t.y + t.height - n[1]] : [n[0] - t.x, t.x + t.width - n[0]], i = e === "left" || e === "right" ? t.height : t.width;
return Math.min(...o) < Math.min(12, i / 4);
}
const Tt = (t, n, e, o) => {
const [i, c] = q[n];
return [i ? i < 0 ? t.x - o : t.x + t.width + o : e[0], c ? c < 0 ? t.y - o : t.y + t.height + o : e[1]];
}, jt = (t, n) => Tt(t, n, [t.x + t.width / 2, t.y + t.height / 2], 0);
function kt(t) {
const n = [];
for (const e of t) {
const o = n[n.length - 1];
if (!(o && Math.abs(o[0] - e[0]) < 1e-6 && Math.abs(o[1] - e[1]) < 1e-6)) {
if (n.length >= 2) {
const i = n[n.length - 2], c = o;
(Math.abs(i[0] - c[0]) < 1e-6 && Math.abs(c[0] - e[0]) < 1e-6 || Math.abs(i[1] - c[1]) < 1e-6 && Math.abs(c[1] - e[1]) < 1e-6) && n.pop();
}
n.push(e);
}
}
return n;
}
function _t() {
let t = new Float64Array(512), n = 0;
const e = (i, c) => t[2 * i] < t[2 * c] || t[2 * i] === t[2 * c] && t[2 * i + 1] < t[2 * c + 1], o = (i, c) => {
const h = t[2 * i], l = t[2 * i + 1];
t[2 * i] = t[2 * c], t[2 * i + 1] = t[2 * c + 1], t[2 * c] = h, t[2 * c + 1] = l;
};
return {
get size() {
return n;
},
push(i, c) {
if (2 * n === t.length) {
const h = new Float64Array(4 * n);
h.set(t), t = h;
}
t[2 * n] = i, t[2 * n + 1] = c;
for (let h = n++; h > 0 && e(h, h - 1 >> 1); h = h - 1 >> 1) o(h, h - 1 >> 1);
},
pop() {
this.lastCost = t[0];
const i = t[1];
o(0, --n);
for (let c = 0, h, l; h = c, l = 2 * c + 1, l < n && e(l, h) && (h = l), l + 1 < n && e(l + 1, h) && (h = l + 1), h !== c; c = h)
o(c, h);
return i;
},
lastCost: 0
};
}
const Ft = (t, n, e) => {
const o = (i) => Math.hypot(i.x + i.width / 2 - (n[0] + e[0]) / 2, i.y + i.height / 2 - (n[1] + e[1]) / 2);
return [...t].sort((i, c) => o(i) - o(c));
}, Bt = (t) => [...new Set(t)].sort((n, e) => n - e), pt = (t) => {
const n = [];
for (let e = 0; e < t.length; e++)
n.push(t[e]), e + 1 < t.length && n.push((t[e] + t[e + 1]) / 2);
return n;
}, T = (t, n) => {
let e = 0, o = t.length;
for (; e < o; ) {
const i = e + o >> 1;
t[i] < n ? e = i + 1 : o = i;
}
return e;
};
function $t({ source: t, target: n, start: e, end: o, obstacles: i, frames: c = [], startPinned: h = !1, endPinned: l = !1, margin: u = E.margin, bend: r = E.bend, exhaustive: f = !1, stats: g = null }) {
let a = i || [];
a.length > E.maxObstacles && (a = Ft(a, e, o).slice(0, E.maxObstacles));
const m = [...a, t, n].map((s) => ct(s, u)), w = (s) => !m.some((C) => ot(C, s[0], s[1])), O = (s, C, b) => {
const p = V(s, C), z = b || !xt(s, C) ? [{ side: p, point: C, moved: !1 }] : [{ side: p, point: jt(s, p), moved: !0 }];
if (!b) for (const d of Object.keys(q)) d !== p && z.push({ side: d, point: jt(s, d), moved: !0 });
return z.map((d) => ({ ...d, stub: Tt(s, d.side, d.point, u) })).filter((d) => w(d.stub) && !a.some((M) => Lt(d.point, d.stub, ct(M, u), 0.5)));
}, N = (s) => Math.hypot(s.stub[0] - s.point[0], s.stub[1] - s.point[1]) + (s.moved ? 1 : 0), v = O(t, e, h), B = O(n, o, l);
if (!v.length || !B.length) return null;
const F = (c || []).filter((s) => s && s.width > 0 && s.height > 0), k = pt(Bt([...m.flatMap((s) => [s.x, s.x + s.width]), ...F.flatMap((s) => [s.x - it, s.x + s.width + it]), ...v.map((s) => s.stub[0]), ...B.map((s) => s.stub[0])])), x = pt(Bt([...m.flatMap((s) => [s.y, s.y + s.height]), ...F.flatMap((s) => [s.y - it, s.y + s.height + it]), ...v.map((s) => s.stub[1]), ...B.map((s) => s.stub[1])])), A = k.length, I = x.length, L = (s, C) => C * A + s, G = new Uint8Array(A * I), y = new Uint8Array(A * I), S = new Uint8Array(A * I);
for (const s of m) {
const C = T(k, s.x), b = T(k, s.x + s.width), p = T(x, s.y), z = T(x, s.y + s.height);
for (let d = p; d <= z && d < I; d++)
for (let M = C; M <= b && M < A; M++)
ot(s, k[M], x[d]) && (G[L(M, d)] = 1), M + 1 < A && ot(s, (k[M] + k[M + 1]) / 2, x[d]) && (y[L(M, d)] = 1), d + 1 < I && ot(s, k[M], (x[d] + x[d + 1]) / 2) && (S[L(M, d)] = 1);
}
const ht = F.length ? new Float64Array(A * I) : null, At = F.length ? new Float64Array(A * I) : null;
for (const s of F) {
const C = Math.max(0, T(k, s.x) - 1), b = Math.min(A - 1, T(k, s.x + s.width)), p = Math.max(0, T(x, s.y) - 1), z = Math.min(I - 1, T(x, s.y + s.height));
for (const d of [s.y, s.y + s.height])
for (let M = T(x, d - U); M < I && x[M] < d + U; M++)
if (!(x[M] <= d - U))
for (let j = C; j < b; j++) ht[L(j, M)] += bt * wt([k[j], x[M]], [k[j + 1], x[M]], s);
for (const d of [s.x, s.x + s.width])
for (let M = T(k, d - U); M < A && k[M] < d + U; M++)
if (!(k[M] <= d - U))
for (let j = p; j < z; j++) At[L(M, j)] += bt * wt([k[M], x[j]], [k[M], x[j + 1]], s);
}
const Ot = (s) => {
const C = T(k, s[0]), b = T(x, s[1]);
return C < A && b < I && k[C] === s[0] && x[b] === s[1] ? L(C, b) : -1;
}, X = /* @__PURE__ */ new Map();
if (B.forEach((s, C) => {
const b = Ot(s.stub);
b >= 0 && !X.has(b) && X.set(b, []), b >= 0 && X.get(b).push(C);
}), !X.size) return null;
const at = A * I * 4, St = B.map(N), Ut = [...X.values()].flat(), Z = new Float64Array(A * I);
for (let s = 0; s < I; s++)
for (let C = 0; C < A; C++) {
let b = 1 / 0;
for (const p of Ut) {
const z = Math.abs(k[C] - B[p].stub[0]) + Math.abs(x[s] - B[p].stub[1]) + St[p];
z < b && (b = z);
}
Z[L(C, s)] = b;
}
let Ct = 0;
const W = new Float64Array(at), lt = new Int32Array(at), _ = new Int32Array(at), Nt = (s, C) => {
W.fill(1 / 0), lt.fill(-1), _.fill(-1);
const b = (d, M) => s ? d + Z[M] : d, p = _t();
v.forEach((d, M) => {
const j = Ot(d.stub);
if (j < 0) return;
const D = j * 4 + It(q[d.side]), P = N(d);
P + Z[j] > C || P < W[D] && (W[D] = P, _[D] = M, p.push(b(P, j), D));
});
let z = null;
for (; p.size; ) {
const d = p.pop(), M = p.lastCost, j = W[d], D = d >> 2;
if (M > b(j, D)) continue;
if (z && M >= z.cost) break;
Ct++;
const P = d & 3;
if (X.has(D))
for (const H of X.get(D)) {
const Y = B[H], R = Mt(It(q[Y.side]));
if (P === Mt(R)) continue;
const J = j + (P === R ? 0 : r) + St[H];
(!z || J < z.cost) && (z = { cost: J, state: d, end: H });
}
const $ = D % A, nt = (D - $) / A;
for (let H = 0; H < 4; H++) {
if (H === Mt(P)) continue;
const Y = $ + vt[H][0], R = nt + vt[H][1];
if (Y < 0 || Y >= A || R < 0 || R >= I) continue;
const J = H < 2 ? L(Math.min($, Y), nt) : L($, Math.min(nt, R));
if ((H < 2 ? y : S)[J]) continue;
const et = L(Y, R);
if (G[et]) continue;
const K = et * 4 + H, Et = ht ? (H < 2 ? ht : At)[J] : 0, st = j + Math.abs(k[Y] - k[$]) + Math.abs(x[R] - x[nt]) + (H === P ? 0 : r) + Et;
st + Z[et] > C || st < W[K] && (W[K] = st, lt[K] = d, _[K] = _[d], p.push(b(st, et), K));
}
}
return z;
}, ft = f ? { cost: 1 / 0 } : Nt(!0, 1 / 0), tt = ft && Nt(!1, ft.cost + 1e-6 * (1 + Math.abs(ft.cost)));
if (g && (g.visited = Ct), !tt) return null;
const ut = [];
for (let s = tt.state; s >= 0; s = lt[s]) ut.push([k[(s >> 2) % A], x[Math.floor((s >> 2) / A)]]);
ut.reverse();
const gt = v[_[tt.state]], dt = B[tt.end];
return {
points: kt([gt.point, ...ut, dt.point]),
startSide: gt.side,
endSide: dt.side,
startMoved: gt.moved,
endMoved: dt.moved
};
}
function zt(t, n, e, o = !1, i = !1) {
if (t.length < 2) return !0;
const c = (r, f, g) => {
const a = V(r, f), m = Math.abs(f[1] - g[1]) < 1e-6;
return a === "left" || a === "right" ? m : !m || Math.abs(f[0] - g[0]) < 1e-6;
}, h = t[0], l = t[t.length - 1];
if (!o && (!c(n, h, t[1]) || xt(n, h)) || !i && (!c(e, l, t[t.length - 2]) || xt(e, l))) return !1;
const u = t.slice(1, -1);
return !(u.length >= 2 && (rt(u, n) || rt(u, e)));
}
function Jt(t, n, e, o, i = E.margin) {
const c = q[e], h = q[o], l = (w, O, N) => (N[0] - w[0]) * O[0] + (N[1] - w[1]) * O[1] > 1e-6, u = c[0] === 0;
if (u !== (h[0] === 0)) {
const w = u ? [t[0], n[1]] : [n[0], t[1]];
return l(t, c, w) && l(n, h, w) ? kt([t, w, n]) : null;
}
const r = u ? 1 : 0, f = c[r], g = f !== h[r] ? (t[r] + n[r]) / 2 : f < 0 ? Math.min(t[r], n[r]) - i : Math.max(t[r], n[r]) + i, a = u ? [t[0], g] : [g, t[1]], m = u ? [n[0], g] : [g, n[1]];
return !l(t, c, a) || !l(n, h, m) ? null : kt([t, a, m, n]);
}
function Kt({ source: t, target: n, start: e, end: o, c1: i, c2: c, curveRadius: h = 20, boxes: l = [], frames: u = null, startPinned: r = !1, endPinned: f = !1 }) {
const g = Ht(e, o, i, c, h), a = qt(l, t, n), m = Wt(t, n), w = [];
for (const y of l) {
const S = Gt(y);
S && m(S) && w.push(S);
}
const O = [...l, t, n], N = /* @__PURE__ */ new Map(), v = (y) => (N.has(y) || N.set(y, y !== t && y !== n && y.width > 0 && y.height > 0 && O.some((S) => yt(y, S))), N.get(y)), B = u ? [] : [t, n].filter((y) => l.some((S) => S && yt(y, S))), F = u ? (y) => u.some((S) => mt(y, S)) : (y) => B.some((S) => mt(y, S)) || l.some((S) => S && mt(y, S) && v(S)), k = (y) => !l.some((S) => S && rt(y, S) && a(S)) && !w.some((S) => rt(y, S)) && !F(y);
if (k(g) && zt(g, t, n, r, f)) return { points: g, routed: null };
const x = Jt(e, o, V(t, e), V(n, o));
if (x && k(x) && zt(x, t, n, r, f)) return { points: x, routed: null };
const A = [];
for (const y of Ft(l.filter(Boolean), e, o))
if (a(y) && (A.push(y), A.length >= E.maxObstacles))
break;
A.push(...w);
const I = ct(Qt([t, n, ...A]), 2 * E.margin), L = u ? u.filter((y) => Q(y, I)) : [...l.filter((y) => y && Q(y, I) && v(y)), ...B], G = $t({ source: t, target: n, start: e, end: o, obstacles: A, frames: L, startPinned: r, endPinned: f });
return G ? { points: G.points, routed: G } : { points: g, routed: null };
}
function Zt(t) {
const n = t.p1, e = t.p2, o = t.c1, i = t.c2;
let c;
if (t.type === "curved") {
const u = e[0] - n[0], r = e[1] - n[1], f = Math.sqrt(u * u + r * r);
if (f < 1)
return [["M", n[0], n[1]], ["L", e[0], e[1]]];
const g = (B, F, k, x) => {
const A = Math.sqrt(B * B + F * F);
if (A > 1e-4) return [B / A, F / A];
const I = Math.sqrt(k * k + x * x) || 1;
return [k / I, x / I];
}, a = t.sourceAnchored && t.sourceNormal && t.sourceNormal() || g(n[0] - o[0], n[1] - o[1], u, r), m = t.targetAnchored && t.targetNormal && t.targetNormal() || g(e[0] - i[0], e[1] - i[1], -u, -r), w = typeof t.lineCurviness == "number" ? t.lineCurviness : 0.3, O = Math.max(20, f * (0.12 + w * 0.55)), N = [n[0] + a[0] * O, n[1] + a[1] * O], v = [e[0] + m[0] * O, e[1] + m[1] * O];
if (t.lineCurveType === "quadratic") {
const B = [(N[0] + v[0]) / 2, (N[1] + v[1]) / 2];
c = [
["M", n[0], n[1]],
["Q", B[0], B[1], e[0], e[1]]
];
} else
c = [
["M", n[0], n[1]],
["C", N[0], N[1], v[0], v[1], e[0], e[1]]
];
} else if (t.type === "orthogonal") {
const u = t.obstacles;
let r = { points: Ht(n, e, o, i, t.curveRadius), routed: null };
u && t.sourceBox && t.targetBox && (r = Kt({
source: t.sourceBox,
target: t.targetBox,
start: n,
end: e,
c1: o,
c2: i,
curveRadius: t.curveRadius,
boxes: u,
startPinned: !!t.startPinned,
endPinned: !!t.endPinned
}));
const f = r.points.map((g) => [g[0], g[1]]);
if (r.routed && t.settle) {
const g = (a, m, w, O) => {
const N = t.settle(w, O);
if (!N || !isFinite(N[0]) || !isFinite(N[1])) return;
const v = O === "left" || O === "right";
f[a] = v ? [N[0], f[m][1]] : [f[m][0], N[1]];
};
r.routed.startMoved && f.length > 1 && g(0, 1, "source", r.routed.startSide), r.routed.endMoved && f.length > 1 && g(f.length - 1, f.length - 2, "target", r.routed.endSide);
}
c = f.map((g, a) => [a === 0 ? "M" : "L", g[0], g[1]]);
} else
c = [
["M", n[0], n[1]],
["L", e[0], e[1]]
];
const h = t.markerSourceSize;
if (h && c && c.length >= 2 && Math.hypot(e[0] - n[0], e[1] - n[1]) > h * 1.5) {
const r = c[0], f = c[1], g = r[r.length - 2], a = r[r.length - 1];
let m = f[1] - g, w = f[2] - a;
const O = Math.hypot(m, w);
O > 1e-3 && (m /= O, w /= O, r[r.length - 2] = g + m * h, r[r.length - 1] = a + w * h, (f[0] === "C" || f[0] === "Q") && (f[1] += m * h, f[2] += w * h));
}
const l = t.markerTargetSize;
if (l && c && c.length >= 2 && Math.hypot(e[0] - n[0], e[1] - n[1]) > l * 1.5) {
const r = c[c.length - 1], f = r[r.length - 2], g = r[r.length - 1];
let a, m;
if (r[0] === "C")
a = r[3], m = r[4];
else {
const v = c[c.length - 2];
a = v[v.length - 2], m = v[v.length - 1];
}
let w = f - a, O = g - m;
const N = Math.hypot(w, O);
N > 1e-3 && (w /= N, O /= N, r[r.length - 2] = f - w * l, r[r.length - 1] = g - O * l, r[0] === "C" && (r[3] -= w * l, r[4] -= O * l));
}
return c;
}
const tn = (t) => Math.max(12, (Number(t) || 0) * 3 + 6);
export {
Zt as c,
Rt as f,
tn as m,
Vt as s
};
//# sourceMappingURL=connectorPath-CV0540Wg.mjs.map
