import { d as Yt, O as _ } from "./canvas-canvas-cNAMbT88.mjs";
const ht = (t, n) => ({ x: t.x - n, y: t.y - n, width: t.width + 2 * n, height: t.height + 2 * n }), K = (t, n) => t.x < n.x + n.width && n.x < t.x + t.width && t.y < n.y + n.height && n.y < t.y + t.height, yt = (t, n) => t !== n && !t.band && !n.band && !(t.group && t.group === n.group && !n.linked) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height, ot = (t, n, s) => n > t.x + 1e-6 && n < t.x + t.width - 1e-6 && s > t.y + 1e-6 && s < t.y + t.height - 1e-6;
function Ft(t, n, s, o) {
const i = ht(s, -o);
if (i.width <= 0 || i.height <= 0) return !1;
const h = n[0] - t[0], r = n[1] - t[1];
let l = 0, u = 1;
const x = [[-h, t[0] - i.x], [h, i.x + i.width - t[0]], [-r, t[1] - i.y], [r, i.y + i.height - t[1]]];
for (const [O, k] of x)
if (O === 0) {
if (k <= 0) return !1;
} else {
const S = k / O;
if (O < 0 ? l = Math.max(l, S) : u = Math.min(u, S), l >= u) return !1;
}
return u - l > 1e-6;
}
const F = 28, it = F + 12, It = 3, Gt = 24;
function Dt(t) {
if (!t || t.textYAlign !== "top") return null;
const n = String(t.text ?? "").trim(), s = Number(t.width), o = Number(t.height);
if (!n || !(s > 0) || !(o > 0)) return null;
const i = Number(t.fontSize) > 0 ? Number(t.fontSize) : 14, h = Number(t.lineHeight) >= 0.8 && Number(t.lineHeight) <= 3 ? Number(t.lineHeight) : 1.3, r = Math.max(i, s - 10), l = i * 0.6;
let u = 0, x = 0;
for (const N of n.split(`
`)) {
const H = N.trim().length * l;
u += Math.max(1, Math.ceil(H / r)), x = Math.max(x, Math.min(r, H));
}
const O = Math.min(s, x + 10), k = Math.min(o, 5 + u * i * h + 4);
return { x: t.textXAlign === "left" ? t.x : t.textXAlign === "right" ? t.x + s - O : t.x + (s - O) / 2, y: t.y, width: O, height: k };
}
const Rt = (t) => {
const n = t && (t.title || (t.textYAlign === "top" ? Dt(t) : null));
return n && n.width > 0 && n.height > 0 ? { x: n.x, y: n.y, width: n.width, height: n.height, band: !0 } : null;
};
function wt(t, n, s) {
if (Math.abs(t[1] - n[1]) < 1e-6) {
const o = Math.min(Math.max(t[0], n[0]), s.x + s.width) - Math.max(Math.min(t[0], n[0]), s.x);
return o > 0 ? (Math.abs(t[1] - s.y) < F ? o : 0) + (Math.abs(t[1] - s.y - s.height) < F ? o : 0) : 0;
}
if (Math.abs(t[0] - n[0]) < 1e-6) {
const o = Math.min(Math.max(t[1], n[1]), s.y + s.height) - Math.max(Math.min(t[1], n[1]), s.y);
return o > 0 ? (Math.abs(t[0] - s.x) < F ? o : 0) + (Math.abs(t[0] - s.x - s.width) < F ? o : 0) : 0;
}
return 0;
}
function mt(t, n) {
let s = 0;
for (let o = 0; o + 1 < t.length; o++) s += wt(t[o], t[o + 1], n);
return s > Gt;
}
function ct(t, n, s = 2) {
for (let o = 0; o + 1 < t.length; o++) if (Ft(t[o], t[o + 1], n, s)) return !0;
return !1;
}
function Wt(t, n) {
return (s) => !K(s, t) && !K(s, n);
}
function _t(t, n, s) {
const o = [...t, n, s];
return (i) => !!i && i.width > 0 && i.height > 0 && !K(i, n) && !K(i, s) && !o.some((h) => yt(i, h));
}
function Lt(t) {
const n = Math.min(...t.map((o) => o.x)), s = Math.min(...t.map((o) => o.y));
return { x: n, y: s, width: Math.max(...t.map((o) => o.x + o.width)) - n, height: Math.max(...t.map((o) => o.y + o.height)) - s };
}
const J = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, Ht = [[1, 0], [-1, 0], [0, 1], [0, -1]], Nt = (t) => t[0] > 0 ? 0 : t[0] < 0 ? 1 : t[1] > 0 ? 2 : 3, Mt = (t) => t ^ 1;
function P(t, n) {
const s = { left: Math.abs(n[0] - t.x), right: Math.abs(t.x + t.width - n[0]), top: Math.abs(n[1] - t.y), bottom: Math.abs(t.y + t.height - n[1]) };
return Object.keys(s).reduce((o, i) => s[i] < s[o] ? i : o);
}
function xt(t, n) {
const s = P(t, n), o = s === "left" || s === "right" ? [n[1] - t.y, t.y + t.height - n[1]] : [n[0] - t.x, t.x + t.width - n[0]], i = s === "left" || s === "right" ? t.height : t.width;
return Math.min(...o) < Math.min(12, i / 4);
}
const Ut = (t, n, s, o) => {
const [i, h] = J[n];
return [i ? i < 0 ? t.x - o : t.x + t.width + o : s[0], h ? h < 0 ? t.y - o : t.y + t.height + o : s[1]];
}, vt = (t, n) => Ut(t, n, [t.x + t.width / 2, t.y + t.height / 2], 0);
function Ot(t) {
const n = [];
for (const s of t) {
const o = n[n.length - 1];
if (!(o && Math.abs(o[0] - s[0]) < 1e-6 && Math.abs(o[1] - s[1]) < 1e-6)) {
if (n.length >= 2) {
const i = n[n.length - 2], h = o;
(Math.abs(i[0] - h[0]) < 1e-6 && Math.abs(h[0] - s[0]) < 1e-6 || Math.abs(i[1] - h[1]) < 1e-6 && Math.abs(h[1] - s[1]) < 1e-6) && n.pop();
}
n.push(s);
}
}
return n;
}
function bt() {
let t = new Float64Array(512), n = 0;
const s = (i, h) => t[2 * i] < t[2 * h] || t[2 * i] === t[2 * h] && t[2 * i + 1] < t[2 * h + 1], o = (i, h) => {
const r = t[2 * i], l = t[2 * i + 1];
t[2 * i] = t[2 * h], t[2 * i + 1] = t[2 * h + 1], t[2 * h] = r, t[2 * h + 1] = l;
};
return {
get size() {
return n;
},
push(i, h) {
if (2 * n === t.length) {
const r = new Float64Array(4 * n);
r.set(t), t = r;
}
t[2 * n] = i, t[2 * n + 1] = h;
for (let r = n++; r > 0 && s(r, r - 1 >> 1); r = r - 1 >> 1) o(r, r - 1 >> 1);
},
pop() {
this.lastCost = t[0];
const i = t[1];
o(0, --n);
for (let h = 0, r, l; r = h, l = 2 * h + 1, l < n && s(l, r) && (r = l), l + 1 < n && s(l + 1, r) && (r = l + 1), r !== h; h = r)
o(h, r);
return i;
},
lastCost: 0
};
}
const Tt = (t, n, s) => {
const o = (i) => Math.hypot(i.x + i.width / 2 - (n[0] + s[0]) / 2, i.y + i.height / 2 - (n[1] + s[1]) / 2);
return [...t].sort((i, h) => o(i) - o(h));
}, Ct = (t) => [...new Set(t)].sort((n, s) => n - s), zt = (t) => {
const n = [];
for (let s = 0; s < t.length; s++)
n.push(t[s]), s + 1 < t.length && n.push((t[s] + t[s + 1]) / 2);
return n;
}, B = (t, n) => {
let s = 0, o = t.length;
for (; s < o; ) {
const i = s + o >> 1;
t[i] < n ? s = i + 1 : o = i;
}
return s;
};
function Jt({ source: t, target: n, start: s, end: o, obstacles: i, frames: h = [], startPinned: r = !1, endPinned: l = !1, margin: u = _.margin, bend: x = _.bend, exhaustive: O = !1, stats: k = null }) {
let S = i || [];
S.length > _.maxObstacles && (S = Tt(S, s, o).slice(0, _.maxObstacles));
const N = [...S, t, n].map((e) => ht(e, u)), H = (e) => !N.some((y) => ot(y, e[0], e[1])), G = (e, y, w) => {
const j = P(e, y), I = w || !xt(e, y) ? [{ side: j, point: y, moved: !1 }] : [{ side: j, point: vt(e, j), moved: !0 }];
if (!w) for (const c of Object.keys(J)) c !== j && I.push({ side: c, point: vt(e, c), moved: !0 });
return I.map((c) => ({ ...c, stub: Ut(e, c.side, c.point, u) })).filter((c) => H(c.stub) && !S.some((a) => Ft(c.point, c.stub, ht(a, u), 0.5)));
}, T = (e) => Math.hypot(e.stub[0] - e.point[0], e.stub[1] - e.point[1]) + (e.moved ? 1 : 0), X = G(t, s, r), C = G(n, o, l);
if (!X.length || !C.length) return null;
const D = (h || []).filter((e) => e && e.width > 0 && e.height > 0), g = zt(Ct([...N.flatMap((e) => [e.x, e.x + e.width]), ...D.flatMap((e) => [e.x - it, e.x + e.width + it]), ...X.map((e) => e.stub[0]), ...C.map((e) => e.stub[0])])), d = zt(Ct([...N.flatMap((e) => [e.y, e.y + e.height]), ...D.flatMap((e) => [e.y - it, e.y + e.height + it]), ...X.map((e) => e.stub[1]), ...C.map((e) => e.stub[1])])), m = g.length, p = d.length, z = (e, y) => y * m + e, L = new Uint8Array(m * p), f = new Uint8Array(m * p), M = new Uint8Array(m * p);
for (const e of N) {
const y = B(g, e.x), w = B(g, e.x + e.width), j = B(d, e.y), I = B(d, e.y + e.height);
for (let c = j; c <= I && c < p; c++)
for (let a = y; a <= w && a < m; a++)
ot(e, g[a], d[c]) && (L[z(a, c)] = 1), a + 1 < m && ot(e, (g[a] + g[a + 1]) / 2, d[c]) && (f[z(a, c)] = 1), c + 1 < p && ot(e, g[a], (d[c] + d[c + 1]) / 2) && (M[z(a, c)] = 1);
}
const rt = D.length ? new Float64Array(m * p) : null, kt = D.length ? new Float64Array(m * p) : null;
for (const e of D) {
const y = Math.max(0, B(g, e.x) - 1), w = Math.min(m - 1, B(g, e.x + e.width)), j = Math.max(0, B(d, e.y) - 1), I = Math.min(p - 1, B(d, e.y + e.height));
for (const c of [e.y, e.y + e.height])
for (let a = B(d, c - F); a < p && d[a] < c + F; a++)
if (!(d[a] <= c - F))
for (let A = y; A < w; A++) rt[z(A, a)] += It * wt([g[A], d[a]], [g[A + 1], d[a]], e);
for (const c of [e.x, e.x + e.width])
for (let a = B(g, c - F); a < m && g[a] < c + F; a++)
if (!(g[a] <= c - F))
for (let A = j; A < I; A++) kt[z(a, A)] += It * wt([g[a], d[A]], [g[a], d[A + 1]], e);
}
const At = (e) => {
const y = B(g, e[0]), w = B(d, e[1]);
return y < m && w < p && g[y] === e[0] && d[w] === e[1] ? z(y, w) : -1;
}, R = /* @__PURE__ */ new Map();
if (C.forEach((e, y) => {
const w = At(e.stub);
w >= 0 && !R.has(w) && R.set(w, []), w >= 0 && R.get(w).push(y);
}), !R.size) return null;
const at = m * p * 4, St = C.map(T), Et = [...R.values()].flat(), q = new Float64Array(m * p);
for (let e = 0; e < p; e++)
for (let y = 0; y < m; y++) {
let w = 1 / 0;
for (const j of Et) {
const I = Math.abs(g[y] - C[j].stub[0]) + Math.abs(d[e] - C[j].stub[1]) + St[j];
I < w && (w = I);
}
q[z(y, e)] = w;
}
let jt = 0;
const b = new Float64Array(at), lt = new Int32Array(at), Q = new Int32Array(at), pt = (e, y) => {
b.fill(1 / 0), lt.fill(-1), Q.fill(-1);
const w = (c, a) => e ? c + q[a] : c, j = bt();
X.forEach((c, a) => {
const A = At(c.stub);
if (A < 0) return;
const U = A * 4 + Nt(J[c.side]), E = T(c);
E + q[A] > y || E < b[U] && (b[U] = E, Q[U] = a, j.push(w(E, A), U));
});
let I = null;
for (; j.size; ) {
const c = j.pop(), a = j.lastCost, A = b[c], U = c >> 2;
if (a > w(A, U)) continue;
if (I && a >= I.cost) break;
jt++;
const E = c & 3;
if (R.has(U))
for (const v of R.get(U)) {
const W = C[v], Y = Mt(Nt(J[W.side]));
if (E === Mt(Y)) continue;
const Z = A + (E === Y ? 0 : x) + St[v];
(!I || Z < I.cost) && (I = { cost: Z, state: c, end: v });
}
const V = U % m, nt = (U - V) / m;
for (let v = 0; v < 4; v++) {
if (v === Mt(E)) continue;
const W = V + Ht[v][0], Y = nt + Ht[v][1];
if (W < 0 || W >= m || Y < 0 || Y >= p) continue;
const Z = v < 2 ? z(Math.min(V, W), nt) : z(V, Math.min(nt, Y));
if ((v < 2 ? f : M)[Z]) continue;
const st = z(W, Y);
if (L[st]) continue;
const $ = st * 4 + v, Xt = rt ? (v < 2 ? rt : kt)[Z] : 0, et = A + Math.abs(g[W] - g[V]) + Math.abs(d[Y] - d[nt]) + (v === E ? 0 : x) + Xt;
et + q[st] > y || et < b[$] && (b[$] = et, lt[$] = c, Q[$] = Q[c], j.push(w(et, st), $));
}
}
return I;
}, ft = O ? { cost: 1 / 0 } : pt(!0, 1 / 0), tt = ft && pt(!1, ft.cost + 1e-6 * (1 + Math.abs(ft.cost)));
if (k && (k.visited = jt), !tt) return null;
const ut = [];
for (let e = tt.state; e >= 0; e = lt[e]) ut.push([g[(e >> 2) % m], d[Math.floor((e >> 2) / m)]]);
ut.reverse();
const dt = X[Q[tt.state]], gt = C[tt.end];
return {
points: Ot([dt.point, ...ut, gt.point]),
startSide: dt.side,
endSide: gt.side,
startMoved: dt.moved,
endMoved: gt.moved
};
}
function Bt(t, n, s, o = !1, i = !1) {
if (t.length < 2) return !0;
const h = (x, O, k) => {
const S = P(x, O), N = Math.abs(O[1] - k[1]) < 1e-6;
return S === "left" || S === "right" ? N : !N || Math.abs(O[0] - k[0]) < 1e-6;
}, r = t[0], l = t[t.length - 1];
if (!o && (!h(n, r, t[1]) || xt(n, r)) || !i && (!h(s, l, t[t.length - 2]) || xt(s, l))) return !1;
const u = t.slice(1, -1);
return !(u.length >= 2 && (ct(u, n) || ct(u, s)));
}
function Kt(t, n, s, o, i = _.margin) {
const h = J[s], r = J[o], l = (H, G, T) => (T[0] - H[0]) * G[0] + (T[1] - H[1]) * G[1] > 1e-6, u = h[0] === 0;
if (u !== (r[0] === 0)) {
const H = u ? [t[0], n[1]] : [n[0], t[1]];
return l(t, h, H) && l(n, r, H) ? Ot([t, H, n]) : null;
}
const x = u ? 1 : 0, O = h[x], k = O !== r[x] ? (t[x] + n[x]) / 2 : O < 0 ? Math.min(t[x], n[x]) - i : Math.max(t[x], n[x]) + i, S = u ? [t[0], k] : [k, t[1]], N = u ? [n[0], k] : [k, n[1]];
return !l(t, h, S) || !l(n, r, N) ? null : Ot([t, S, N, n]);
}
function Vt({ source: t, target: n, start: s, end: o, c1: i, c2: h, curveRadius: r = 20, boxes: l = [], frames: u = null, startPinned: x = !1, endPinned: O = !1 }) {
const k = Yt(s, o, i, h, r), S = _t(l, t, n), N = Wt(t, n), H = [];
for (const f of l) {
const M = Rt(f);
M && N(M) && H.push(M);
}
const G = [...l, t, n], T = /* @__PURE__ */ new Map(), X = (f) => (T.has(f) || T.set(f, f !== t && f !== n && f.width > 0 && f.height > 0 && G.some((M) => yt(f, M))), T.get(f)), C = u ? [] : [t, n].filter((f) => l.some((M) => M && yt(f, M))), D = u ? (f) => u.some((M) => mt(f, M)) : (f) => C.some((M) => mt(f, M)) || l.some((M) => M && mt(f, M) && X(M)), g = (f) => !l.some((M) => M && ct(f, M) && S(M)) && !H.some((M) => ct(f, M)) && !D(f);
if (g(k) && Bt(k, t, n, x, O)) return { points: k, routed: null };
const d = Kt(s, o, P(t, s), P(n, o));
if (d && g(d) && Bt(d, t, n, x, O)) return { points: d, routed: null };
const m = [];
for (const f of Tt(l.filter(Boolean), s, o))
if (S(f) && (m.push(f), m.length >= _.maxObstacles))
break;
m.push(...H);
const p = ht(Lt([t, n, ...m]), 2 * _.margin), z = u ? u.filter((f) => K(f, p)) : [...l.filter((f) => f && K(f, p) && X(f)), ...C], L = Jt({ source: t, target: n, start: s, end: o, obstacles: m, frames: z, startPinned: x, endPinned: O });
return L ? { points: L.points, routed: L } : { points: k, routed: null };
}
export {
Vt as orthogonalPoints
};
