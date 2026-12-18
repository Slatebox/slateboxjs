const Pt = (t, n) => !!t.groupId && n.groupId === t.groupId && !n.linked, Rt = (t, n) => t !== n && !Pt(t, n) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height;
function Xt(t) {
for (let n = 0; n < t.length; n++) {
let e = !1;
for (let s = n + 1; s < t.length && !e; s++) e = Rt(t[n], t[s]);
if (!e) return t[n];
}
return null;
}
function tn(t, n, e) {
if (n.parentNode !== t) return !1;
const s = /* @__PURE__ */ new Map();
for (const h of e) h.element.parentNode === t && s.set(h.element, h);
const i = [];
for (const h of Array.from(t.children)) {
const x = s.get(h);
x && i.push(x);
}
const c = Xt(i), r = c ? i.slice(0, i.indexOf(c)) : i, a = r[r.length - 1] ?? null, f = (h) => Array.prototype.indexOf.call(t.children, h), d = f(n), w = !a || f(a.element) < d, O = !c || d < f(c.element);
return w && O ? !1 : (c ? t.insertBefore(n, c.element) : t.insertBefore(n, a ? a.element.nextSibling : t.firstChild), !0);
}
const E = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function Lt(t, n, e, s, i = 20) {
const c = n[0] - t[0], r = n[1] - t[1], a = t[0] < e[0], f = t[1] < e[1], d = n[0] < s[0], w = n[1] < s[1];
if (Math.abs(c) <= E.snap && Math.abs(r) > E.snap) {
const h = (t[0] + n[0]) / 2;
return [[h, t[1]], [h, n[1]]];
}
if (Math.abs(r) <= E.snap && Math.abs(c) > E.snap) {
const h = (t[1] + n[1]) / 2;
return [[t[0], h], [n[0], h]];
}
if (Math.abs(c) > Math.abs(r)) {
if (a === d) {
const x = Math.max(i, Math.abs(r) / 2), b = t[1] + (r > 0 ? -x : x);
return [[t[0], t[1]], [t[0], b], [n[0], b], [n[0], n[1]]];
}
const h = t[0] + c / 2;
return [[t[0], t[1]], [h, t[1]], [h, n[1]], [n[0], n[1]]];
}
if (f === w) {
const h = Math.max(i, Math.abs(c) / 2), x = t[0] + (c > 0 ? -h : h);
return [[t[0], t[1]], [x, t[1]], [x, n[1]], [n[0], n[1]]];
}
const O = t[1] + r / 2;
return [[t[0], t[1]], [t[0], O], [n[0], O], [n[0], n[1]]];
}
const rt = (t, n) => ({ x: t.x - n, y: t.y - n, width: t.width + 2 * n, height: t.height + 2 * n }), $ = (t, n) => t.x < n.x + n.width && n.x < t.x + t.width && t.y < n.y + n.height && n.y < t.y + t.height, wt = (t, n) => t !== n && !t.band && !n.band && !(t.group && t.group === n.group && !n.linked) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height, it = (t, n, e) => n > t.x + 1e-6 && n < t.x + t.width - 1e-6 && e > t.y + 1e-6 && e < t.y + t.height - 1e-6;
function vt(t, n, e, s) {
const i = rt(e, -s);
if (i.width <= 0 || i.height <= 0) return !1;
const c = n[0] - t[0], r = n[1] - t[1];
let a = 0, f = 1;
const d = [[-c, t[0] - i.x], [c, i.x + i.width - t[0]], [-r, t[1] - i.y], [r, i.y + i.height - t[1]]];
for (const [w, O] of d)
if (w === 0) {
if (O <= 0) return !1;
} else {
const h = O / w;
if (w < 0 ? a = Math.max(a, h) : f = Math.min(f, h), a >= f) return !1;
}
return f - a > 1e-6;
}
const U = 28, ct = U + 12, It = 3, Yt = 24;
function Qt(t) {
if (!t || t.textYAlign !== "top") return null;
const n = String(t.text ?? "").trim(), e = Number(t.width), s = Number(t.height);
if (!n || !(e > 0) || !(s > 0)) return null;
const i = Number(t.fontSize) > 0 ? Number(t.fontSize) : 14, c = Number(t.lineHeight) >= 0.8 && Number(t.lineHeight) <= 3 ? Number(t.lineHeight) : 1.3, r = Math.max(i, e - 10), a = i * 0.6;
let f = 0, d = 0;
for (const x of n.split(`
`)) {
const b = x.trim().length * a;
f += Math.max(1, Math.ceil(b / r)), d = Math.max(d, Math.min(r, b));
}
const w = Math.min(e, d + 10), O = Math.min(s, 5 + f * i * c + 4);
return { x: t.textXAlign === "left" ? t.x : t.textXAlign === "right" ? t.x + e - w : t.x + (e - w) / 2, y: t.y, width: w, height: O };
}
const Wt = (t) => {
const n = t && (t.title || (t.textYAlign === "top" ? Qt(t) : null));
return n && n.width > 0 && n.height > 0 ? { x: n.x, y: n.y, width: n.width, height: n.height, band: !0 } : null;
};
function xt(t, n, e) {
if (Math.abs(t[1] - n[1]) < 1e-6) {
const s = Math.min(Math.max(t[0], n[0]), e.x + e.width) - Math.max(Math.min(t[0], n[0]), e.x);
return s > 0 ? (Math.abs(t[1] - e.y) < U ? s : 0) + (Math.abs(t[1] - e.y - e.height) < U ? s : 0) : 0;
}
if (Math.abs(t[0] - n[0]) < 1e-6) {
const s = Math.min(Math.max(t[1], n[1]), e.y + e.height) - Math.max(Math.min(t[1], n[1]), e.y);
return s > 0 ? (Math.abs(t[0] - e.x) < U ? s : 0) + (Math.abs(t[0] - e.x - e.width) < U ? s : 0) : 0;
}
return 0;
}
function Mt(t, n) {
let e = 0;
for (let s = 0; s + 1 < t.length; s++) e += xt(t[s], t[s + 1], n);
return e > Yt;
}
function ht(t, n, e = 2) {
for (let s = 0; s + 1 < t.length; s++) if (vt(t[s], t[s + 1], n, e)) return !0;
return !1;
}
function _t(t, n) {
return (e) => !$(e, t) && !$(e, n);
}
function $t(t, n, e) {
const s = [...t, n, e];
return (i) => !!i && i.width > 0 && i.height > 0 && !$(i, n) && !$(i, e) && !s.some((c) => wt(i, c));
}
function qt(t) {
const n = Math.min(...t.map((s) => s.x)), e = Math.min(...t.map((s) => s.y));
return { x: n, y: e, width: Math.max(...t.map((s) => s.x + s.width)) - n, height: Math.max(...t.map((s) => s.y + s.height)) - e };
}
const _ = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, jt = [[1, 0], [-1, 0], [0, 1], [0, -1]], Bt = (t) => t[0] > 0 ? 0 : t[0] < 0 ? 1 : t[1] > 0 ? 2 : 3, yt = (t) => t ^ 1;
function Z(t, n) {
const e = { left: Math.abs(n[0] - t.x), right: Math.abs(t.x + t.width - n[0]), top: Math.abs(n[1] - t.y), bottom: Math.abs(t.y + t.height - n[1]) };
return Object.keys(e).reduce((s, i) => e[i] < e[s] ? i : s);
}
function kt(t, n) {
const e = Z(t, n), s = e === "left" || e === "right" ? [n[1] - t.y, t.y + t.height - n[1]] : [n[0] - t.x, t.x + t.width - n[0]], i = e === "left" || e === "right" ? t.height : t.width;
return Math.min(...s) < Math.min(12, i / 4);
}
const Ut = (t, n, e, s) => {
const [i, c] = _[n];
return [i ? i < 0 ? t.x - s : t.x + t.width + s : e[0], c ? c < 0 ? t.y - s : t.y + t.height + s : e[1]];
}, pt = (t, n) => Ut(t, n, [t.x + t.width / 2, t.y + t.height / 2], 0);
function Ot(t) {
const n = [];
for (const e of t) {
const s = n[n.length - 1];
if (!(s && Math.abs(s[0] - e[0]) < 1e-6 && Math.abs(s[1] - e[1]) < 1e-6)) {
if (n.length >= 2) {
const i = n[n.length - 2], c = s;
(Math.abs(i[0] - c[0]) < 1e-6 && Math.abs(c[0] - e[0]) < 1e-6 || Math.abs(i[1] - c[1]) < 1e-6 && Math.abs(c[1] - e[1]) < 1e-6) && n.pop();
}
n.push(e);
}
}
return n;
}
function Jt() {
let t = new Float64Array(512), n = 0;
const e = (i, c) => t[2 * i] < t[2 * c] || t[2 * i] === t[2 * c] && t[2 * i + 1] < t[2 * c + 1], s = (i, c) => {
const r = t[2 * i], a = t[2 * i + 1];
t[2 * i] = t[2 * c], t[2 * i + 1] = t[2 * c + 1], t[2 * c] = r, t[2 * c + 1] = a;
};
return {
get size() {
return n;
},
push(i, c) {
if (2 * n === t.length) {
const r = new Float64Array(4 * n);
r.set(t), t = r;
}
t[2 * n] = i, t[2 * n + 1] = c;
for (let r = n++; r > 0 && e(r, r - 1 >> 1); r = r - 1 >> 1) s(r, r - 1 >> 1);
},
pop() {
this.lastCost = t[0];
const i = t[1];
s(0, --n);
for (let c = 0, r, a; r = c, a = 2 * c + 1, a < n && e(a, r) && (r = a), a + 1 < n && e(a + 1, r) && (r = a + 1), r !== c; c = r)
s(c, r);
return i;
},
lastCost: 0
};
}
const Et = (t, n, e) => {
const s = (i) => Math.hypot(i.x + i.width / 2 - (n[0] + e[0]) / 2, i.y + i.height / 2 - (n[1] + e[1]) / 2);
return [...t].sort((i, c) => s(i) - s(c));
}, Ht = (t) => [...new Set(t)].sort((n, e) => n - e), Tt = (t) => {
const n = [];
for (let e = 0; e < t.length; e++)
n.push(t[e]), e + 1 < t.length && n.push((t[e] + t[e + 1]) / 2);
return n;
}, v = (t, n) => {
let e = 0, s = t.length;
for (; e < s; ) {
const i = e + s >> 1;
t[i] < n ? e = i + 1 : s = i;
}
return e;
};
function Kt({ source: t, target: n, start: e, end: s, obstacles: i, frames: c = [], startPinned: r = !1, endPinned: a = !1, margin: f = E.margin, bend: d = E.bend, exhaustive: w = !1, stats: O = null }) {
let h = i || [];
h.length > E.maxObstacles && (h = Et(h, e, s).slice(0, E.maxObstacles));
const x = [...h, t, n].map((o) => rt(o, f)), b = (o) => !x.some((S) => it(S, o[0], o[1])), L = (o, S, N) => {
const j = Z(o, S), H = N || !kt(o, S) ? [{ side: j, point: S, moved: !1 }] : [{ side: j, point: pt(o, j), moved: !0 }];
if (!N) for (const l of Object.keys(_)) l !== j && H.push({ side: l, point: pt(o, l), moved: !0 });
return H.map((l) => ({ ...l, stub: Ut(o, l.side, l.point, f) })).filter((l) => b(l.stub) && !h.some((m) => vt(l.point, l.stub, rt(m, f), 0.5)));
}, B = (o) => Math.hypot(o.stub[0] - o.point[0], o.stub[1] - o.point[1]) + (o.moved ? 1 : 0), p = L(t, e, r), C = L(n, s, a);
if (!p.length || !C.length) return null;
const z = (c || []).filter((o) => o && o.width > 0 && o.height > 0), u = Tt(Ht([...x.flatMap((o) => [o.x, o.x + o.width]), ...z.flatMap((o) => [o.x - ct, o.x + o.width + ct]), ...p.map((o) => o.stub[0]), ...C.map((o) => o.stub[0])])), M = Tt(Ht([...x.flatMap((o) => [o.y, o.y + o.height]), ...z.flatMap((o) => [o.y - ct, o.y + o.height + ct]), ...p.map((o) => o.stub[1]), ...C.map((o) => o.stub[1])])), y = u.length, A = M.length, T = (o, S) => S * y + o, P = new Uint8Array(y * A), g = new Uint8Array(y * A), k = new Uint8Array(y * A);
for (const o of x) {
const S = v(u, o.x), N = v(u, o.x + o.width), j = v(M, o.y), H = v(M, o.y + o.height);
for (let l = j; l <= H && l < A; l++)
for (let m = S; m <= N && m < y; m++)
it(o, u[m], M[l]) && (P[T(m, l)] = 1), m + 1 < y && it(o, (u[m] + u[m + 1]) / 2, M[l]) && (g[T(m, l)] = 1), l + 1 < A && it(o, u[m], (M[l] + M[l + 1]) / 2) && (k[T(m, l)] = 1);
}
const at = z.length ? new Float64Array(y * A) : null, At = z.length ? new Float64Array(y * A) : null;
for (const o of z) {
const S = Math.max(0, v(u, o.x) - 1), N = Math.min(y - 1, v(u, o.x + o.width)), j = Math.max(0, v(M, o.y) - 1), H = Math.min(A - 1, v(M, o.y + o.height));
for (const l of [o.y, o.y + o.height])
for (let m = v(M, l - U); m < A && M[m] < l + U; m++)
if (!(M[m] <= l - U))
for (let I = S; I < N; I++) at[T(I, m)] += It * xt([u[I], M[m]], [u[I + 1], M[m]], o);
for (const l of [o.x, o.x + o.width])
for (let m = v(u, l - U); m < y && u[m] < l + U; m++)
if (!(u[m] <= l - U))
for (let I = j; I < H; I++) At[T(m, I)] += It * xt([u[m], M[I]], [u[m], M[I + 1]], o);
}
const St = (o) => {
const S = v(u, o[0]), N = v(M, o[1]);
return S < y && N < A && u[S] === o[0] && M[N] === o[1] ? T(S, N) : -1;
}, X = /* @__PURE__ */ new Map();
if (C.forEach((o, S) => {
const N = St(o.stub);
N >= 0 && !X.has(N) && X.set(N, []), N >= 0 && X.get(N).push(S);
}), !X.size) return null;
const lt = y * A * 4, bt = C.map(B), Dt = [...X.values()].flat(), tt = new Float64Array(y * A);
for (let o = 0; o < A; o++)
for (let S = 0; S < y; S++) {
let N = 1 / 0;
for (const j of Dt) {
const H = Math.abs(u[S] - C[j].stub[0]) + Math.abs(M[o] - C[j].stub[1]) + bt[j];
H < N && (N = H);
}
tt[T(S, o)] = N;
}
let Nt = 0;
const Q = new Float64Array(lt), ft = new Int32Array(lt), q = new Int32Array(lt), Ct = (o, S) => {
Q.fill(1 / 0), ft.fill(-1), q.fill(-1);
const N = (l, m) => o ? l + tt[m] : l, j = Jt();
p.forEach((l, m) => {
const I = St(l.stub);
if (I < 0) return;
const D = I * 4 + Bt(_[l.side]), G = B(l);
G + tt[I] > S || G < Q[D] && (Q[D] = G, q[D] = m, j.push(N(G, I), D));
});
let H = null;
for (; j.size; ) {
const l = j.pop(), m = j.lastCost, I = Q[l], D = l >> 2;
if (m > N(I, D)) continue;
if (H && m >= H.cost) break;
Nt++;
const G = l & 3;
if (X.has(D))
for (const F of X.get(D)) {
const Y = C[F], R = yt(Bt(_[Y.side]));
if (G === yt(R)) continue;
const K = I + (G === R ? 0 : d) + bt[F];
(!H || K < H.cost) && (H = { cost: K, state: l, end: F });
}
const J = D % y, et = (D - J) / y;
for (let F = 0; F < 4; F++) {
if (F === yt(G)) continue;
const Y = J + jt[F][0], R = et + jt[F][1];
if (Y < 0 || Y >= y || R < 0 || R >= A) continue;
const K = F < 2 ? T(Math.min(J, Y), et) : T(J, Math.min(et, R));
if ((F < 2 ? g : k)[K]) continue;
const st = T(Y, R);
if (P[st]) continue;
const V = st * 4 + F, Gt = at ? (F < 2 ? at : At)[K] : 0, ot = I + Math.abs(u[Y] - u[J]) + Math.abs(M[R] - M[et]) + (F === G ? 0 : d) + Gt;
ot + tt[st] > S || ot < Q[V] && (Q[V] = ot, ft[V] = l, q[V] = q[l], j.push(N(ot, st), V));
}
}
return H;
}, ut = w ? { cost: 1 / 0 } : Ct(!0, 1 / 0), nt = ut && Ct(!1, ut.cost + 1e-6 * (1 + Math.abs(ut.cost)));
if (O && (O.visited = Nt), !nt) return null;
const gt = [];
for (let o = nt.state; o >= 0; o = ft[o]) gt.push([u[(o >> 2) % y], M[Math.floor((o >> 2) / y)]]);
gt.reverse();
const dt = p[q[nt.state]], mt = C[nt.end];
return {
points: Ot([dt.point, ...gt, mt.point]),
startSide: dt.side,
endSide: mt.side,
startMoved: dt.moved,
endMoved: mt.moved
};
}
function zt(t, n, e, s = !1, i = !1) {
if (t.length < 2) return !0;
const c = (d, w, O) => {
const h = Z(d, w), x = Math.abs(w[1] - O[1]) < 1e-6;
return h === "left" || h === "right" ? x : !x || Math.abs(w[0] - O[0]) < 1e-6;
}, r = t[0], a = t[t.length - 1];
if (!s && (!c(n, r, t[1]) || kt(n, r)) || !i && (!c(e, a, t[t.length - 2]) || kt(e, a))) return !1;
const f = t.slice(1, -1);
return !(f.length >= 2 && (ht(f, n) || ht(f, e)));
}
function Vt(t, n, e, s, i = E.margin) {
const c = _[e], r = _[s], a = (b, L, B) => (B[0] - b[0]) * L[0] + (B[1] - b[1]) * L[1] > 1e-6, f = c[0] === 0;
if (f !== (r[0] === 0)) {
const b = f ? [t[0], n[1]] : [n[0], t[1]];
return a(t, c, b) && a(n, r, b) ? Ot([t, b, n]) : null;
}
const d = f ? 1 : 0, w = c[d], O = w !== r[d] ? (t[d] + n[d]) / 2 : w < 0 ? Math.min(t[d], n[d]) - i : Math.max(t[d], n[d]) + i, h = f ? [t[0], O] : [O, t[1]], x = f ? [n[0], O] : [O, n[1]];
return !a(t, c, h) || !a(n, r, x) ? null : Ot([t, h, x, n]);
}
function Zt({ source: t, target: n, start: e, end: s, c1: i, c2: c, curveRadius: r = 20, boxes: a = [], frames: f = null, startPinned: d = !1, endPinned: w = !1 }) {
const O = Lt(e, s, i, c, r), h = $t(a, t, n), x = _t(t, n), b = [];
for (const g of a) {
const k = Wt(g);
k && x(k) && b.push(k);
}
const L = [...a, t, n], B = /* @__PURE__ */ new Map(), p = (g) => (B.has(g) || B.set(g, g !== t && g !== n && g.width > 0 && g.height > 0 && L.some((k) => wt(g, k))), B.get(g)), C = f ? [] : [t, n].filter((g) => a.some((k) => k && wt(g, k))), z = f ? (g) => f.some((k) => Mt(g, k)) : (g) => C.some((k) => Mt(g, k)) || a.some((k) => k && Mt(g, k) && p(k)), u = (g) => !a.some((k) => k && ht(g, k) && h(k)) && !b.some((k) => ht(g, k)) && !z(g);
if (u(O) && zt(O, t, n, d, w)) return { points: O, routed: null };
const M = Vt(e, s, Z(t, e), Z(n, s));
if (M && u(M) && zt(M, t, n, d, w)) return { points: M, routed: null };
const y = [];
for (const g of Et(a.filter(Boolean), e, s))
if (h(g) && (y.push(g), y.length >= E.maxObstacles))
break;
y.push(...b);
const A = rt(qt([t, n, ...y]), 2 * E.margin), T = f ? f.filter((g) => $(g, A)) : [...a.filter((g) => g && $(g, A) && p(g)), ...C], P = Kt({ source: t, target: n, start: e, end: s, obstacles: y, frames: T, startPinned: d, endPinned: w });
return P ? { points: P.points, routed: P } : { points: O, routed: null };
}
const W = (t) => {
if (typeof t == "number") return Math.round(t * 4194304) / 4194304;
if (!t || t.map) return t && t.map(W);
const n = W(t.x), e = W(t.y);
return { ...t, x: n, y: e, width: W(t.x + t.width) - n, height: W(t.y + t.height) - e };
};
function nn(t) {
const n = t.p1, e = t.p2, s = t.c1, i = t.c2;
let c;
const r = e[0] - n[0], a = e[1] - n[1], f = Math.sqrt(r * r + a * a);
if (t.type === "curved" && f >= 1) {
const h = (z, u, M, y) => {
const A = Math.sqrt(z * z + u * u);
return A > 1e-4 ? [z / A, u / A] : h(M, y);
}, x = t.sourceAnchored && t.sourceNormal && t.sourceNormal() || h(n[0] - s[0], n[1] - s[1], r, a), b = t.targetAnchored && t.targetNormal && t.targetNormal() || h(e[0] - i[0], e[1] - i[1], -r, -a), L = typeof t.lineCurviness == "number" ? t.lineCurviness : 0.3, B = Math.max(20, f * (0.12 + L * 0.55)), p = [n[0] + x[0] * B, n[1] + x[1] * B], C = [e[0] + b[0] * B, e[1] + b[1] * B];
c = [
["M", n[0], n[1]],
t.lineCurveType === "quadratic" ? ["Q", (p[0] + C[0]) / 2, (p[1] + C[1]) / 2, e[0], e[1]] : ["C", p[0], p[1], C[0], C[1], e[0], e[1]]
];
} else if (t.type === "orthogonal") {
const [h, x, b, L, B, p, C] = W([n, e, s, i, t.sourceBox, t.targetBox, t.obstacles]), z = C && B && p ? Zt({ source: B, target: p, start: h, end: x, c1: b, c2: L, curveRadius: t.curveRadius, boxes: C, startPinned: t.startPinned, endPinned: t.endPinned }) : { points: Lt(h, x, b, L, t.curveRadius) }, u = z.points.slice(), M = z.routed;
if (M && t.settle && u.length > 1) {
const y = (A, T, P, g) => {
const k = t.settle(P, g);
k && isFinite(k[0]) && isFinite(k[1]) && (u[A] = g === "left" || g === "right" ? [k[0], u[T][1]] : [u[T][0], k[1]]);
};
M.startMoved && y(0, 1, "source", M.startSide), M.endMoved && y(u.length - 1, u.length - 2, "target", M.endSide);
}
c = u.map((y, A) => [A === 0 ? "M" : "L", y[0], y[1]]);
} else
c = [
["M", n[0], n[1]],
["L", e[0], e[1]]
];
const d = Math.hypot(e[0] - n[0], e[1] - n[1]), w = t.markerSourceSize, O = t.markerTargetSize;
if (w && c.length > 1 && d > w * 1.5) {
const h = c[1];
Ft(c[0], [h[1], h[2]], w, (h[0] === "C" || h[0] === "Q") && h, 1);
}
if (O && c.length > 1 && d > O * 1.5) {
const h = c[c.length - 1], x = h[0] === "C";
Ft(h, x ? [h[3], h[4]] : c[c.length - 2].slice(-2), O, x && h, 3);
}
return c;
}
function Ft(t, n, e, s, i) {
const c = t.length, r = t[c - 2], a = t[c - 1];
let f = n[0] - r, d = n[1] - a;
const w = Math.hypot(f, d);
w > 1e-3 && (f /= w, d /= w, t[c - 2] = r + f * e, t[c - 1] = a + d * e, s && (s[i] += f * e, s[i + 1] += d * e));
}
const en = (t) => Math.max(12, (Number(t) || 0) * 3 + 6);
export {
nn as c,
Xt as f,
en as m,
tn as s
};
//# sourceMappingURL=connectorPath-7xPN4E5v.mjs.map
