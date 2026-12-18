const Pt = (t, n) => !!t.groupId && n.groupId === t.groupId && !n.linked, Rt = (t, n) => t !== n && !Pt(t, n) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height;
function Xt(t) {
for (let n = 0; n < t.length; n++) {
let s = !1;
for (let e = n + 1; e < t.length && !s; e++) s = Rt(t[n], t[e]);
if (!s) return t[n];
}
return null;
}
function tn(t, n, s) {
if (n.parentNode !== t) return !1;
const e = /* @__PURE__ */ new Map();
for (const h of s) h.element.parentNode === t && e.set(h.element, h);
const i = [];
for (const h of Array.from(t.children)) {
const x = e.get(h);
x && i.push(x);
}
const c = Xt(i), r = c ? i.slice(0, i.indexOf(c)) : i, a = r[r.length - 1] ?? null, f = (h) => Array.prototype.indexOf.call(t.children, h), d = f(n), w = !a || f(a.element) < d, O = !c || d < f(c.element);
return w && O ? !1 : (c ? t.insertBefore(n, c.element) : t.insertBefore(n, a ? a.element.nextSibling : t.firstChild), !0);
}
const E = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function Ft(t, n, s, e, i = 20) {
const c = n[0] - t[0], r = n[1] - t[1], a = t[0] < s[0], f = t[1] < s[1], d = n[0] < e[0], w = n[1] < e[1];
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
const rt = (t, n) => ({ x: t.x - n, y: t.y - n, width: t.width + 2 * n, height: t.height + 2 * n }), $ = (t, n) => t.x < n.x + n.width && n.x < t.x + t.width && t.y < n.y + n.height && n.y < t.y + t.height, wt = (t, n) => t !== n && !t.band && !n.band && !(t.group && t.group === n.group && !n.linked) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height, it = (t, n, s) => n > t.x + 1e-6 && n < t.x + t.width - 1e-6 && s > t.y + 1e-6 && s < t.y + t.height - 1e-6;
function Lt(t, n, s, e) {
const i = rt(s, -e);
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
const n = String(t.text ?? "").trim(), s = Number(t.width), e = Number(t.height);
if (!n || !(s > 0) || !(e > 0)) return null;
const i = Number(t.fontSize) > 0 ? Number(t.fontSize) : 14, c = Number(t.lineHeight) >= 0.8 && Number(t.lineHeight) <= 3 ? Number(t.lineHeight) : 1.3, r = Math.max(i, s - 10), a = i * 0.6;
let f = 0, d = 0;
for (const x of n.split(`
`)) {
const b = x.trim().length * a;
f += Math.max(1, Math.ceil(b / r)), d = Math.max(d, Math.min(r, b));
}
const w = Math.min(s, d + 10), O = Math.min(e, 5 + f * i * c + 4);
return { x: t.textXAlign === "left" ? t.x : t.textXAlign === "right" ? t.x + s - w : t.x + (s - w) / 2, y: t.y, width: w, height: O };
}
const Wt = (t) => {
const n = t && (t.title || (t.textYAlign === "top" ? Qt(t) : null));
return n && n.width > 0 && n.height > 0 ? { x: n.x, y: n.y, width: n.width, height: n.height, band: !0 } : null;
};
function xt(t, n, s) {
if (Math.abs(t[1] - n[1]) < 1e-6) {
const e = Math.min(Math.max(t[0], n[0]), s.x + s.width) - Math.max(Math.min(t[0], n[0]), s.x);
return e > 0 ? (Math.abs(t[1] - s.y) < U ? e : 0) + (Math.abs(t[1] - s.y - s.height) < U ? e : 0) : 0;
}
if (Math.abs(t[0] - n[0]) < 1e-6) {
const e = Math.min(Math.max(t[1], n[1]), s.y + s.height) - Math.max(Math.min(t[1], n[1]), s.y);
return e > 0 ? (Math.abs(t[0] - s.x) < U ? e : 0) + (Math.abs(t[0] - s.x - s.width) < U ? e : 0) : 0;
}
return 0;
}
function Mt(t, n) {
let s = 0;
for (let e = 0; e + 1 < t.length; e++) s += xt(t[e], t[e + 1], n);
return s > Yt;
}
function ht(t, n, s = 2) {
for (let e = 0; e + 1 < t.length; e++) if (Lt(t[e], t[e + 1], n, s)) return !0;
return !1;
}
function _t(t, n) {
return (s) => !$(s, t) && !$(s, n);
}
function $t(t, n, s) {
const e = [...t, n, s];
return (i) => !!i && i.width > 0 && i.height > 0 && !$(i, n) && !$(i, s) && !e.some((c) => wt(i, c));
}
function qt(t) {
const n = Math.min(...t.map((e) => e.x)), s = Math.min(...t.map((e) => e.y));
return { x: n, y: s, width: Math.max(...t.map((e) => e.x + e.width)) - n, height: Math.max(...t.map((e) => e.y + e.height)) - s };
}
const _ = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, jt = [[1, 0], [-1, 0], [0, 1], [0, -1]], Bt = (t) => t[0] > 0 ? 0 : t[0] < 0 ? 1 : t[1] > 0 ? 2 : 3, yt = (t) => t ^ 1;
function Z(t, n) {
const s = { left: Math.abs(n[0] - t.x), right: Math.abs(t.x + t.width - n[0]), top: Math.abs(n[1] - t.y), bottom: Math.abs(t.y + t.height - n[1]) };
return Object.keys(s).reduce((e, i) => s[i] < s[e] ? i : e);
}
function kt(t, n) {
const s = Z(t, n), e = s === "left" || s === "right" ? [n[1] - t.y, t.y + t.height - n[1]] : [n[0] - t.x, t.x + t.width - n[0]], i = s === "left" || s === "right" ? t.height : t.width;
return Math.min(...e) < Math.min(12, i / 4);
}
const Ut = (t, n, s, e) => {
const [i, c] = _[n];
return [i ? i < 0 ? t.x - e : t.x + t.width + e : s[0], c ? c < 0 ? t.y - e : t.y + t.height + e : s[1]];
}, pt = (t, n) => Ut(t, n, [t.x + t.width / 2, t.y + t.height / 2], 0);
function Ot(t) {
const n = [];
for (const s of t) {
const e = n[n.length - 1];
if (!(e && Math.abs(e[0] - s[0]) < 1e-6 && Math.abs(e[1] - s[1]) < 1e-6)) {
if (n.length >= 2) {
const i = n[n.length - 2], c = e;
(Math.abs(i[0] - c[0]) < 1e-6 && Math.abs(c[0] - s[0]) < 1e-6 || Math.abs(i[1] - c[1]) < 1e-6 && Math.abs(c[1] - s[1]) < 1e-6) && n.pop();
}
n.push(s);
}
}
return n;
}
function Jt() {
let t = new Float64Array(512), n = 0;
const s = (i, c) => t[2 * i] < t[2 * c] || t[2 * i] === t[2 * c] && t[2 * i + 1] < t[2 * c + 1], e = (i, c) => {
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
for (let r = n++; r > 0 && s(r, r - 1 >> 1); r = r - 1 >> 1) e(r, r - 1 >> 1);
},
pop() {
this.lastCost = t[0];
const i = t[1];
e(0, --n);
for (let c = 0, r, a; r = c, a = 2 * c + 1, a < n && s(a, r) && (r = a), a + 1 < n && s(a + 1, r) && (r = a + 1), r !== c; c = r)
e(c, r);
return i;
},
lastCost: 0
};
}
const Et = (t, n, s) => {
const e = (i) => Math.hypot(i.x + i.width / 2 - (n[0] + s[0]) / 2, i.y + i.height / 2 - (n[1] + s[1]) / 2);
return [...t].sort((i, c) => e(i) - e(c));
}, vt = (t) => [...new Set(t)].sort((n, s) => n - s), Ht = (t) => {
const n = [];
for (let s = 0; s < t.length; s++)
n.push(t[s]), s + 1 < t.length && n.push((t[s] + t[s + 1]) / 2);
return n;
}, L = (t, n) => {
let s = 0, e = t.length;
for (; s < e; ) {
const i = s + e >> 1;
t[i] < n ? s = i + 1 : e = i;
}
return s;
};
function Kt({ source: t, target: n, start: s, end: e, obstacles: i, frames: c = [], startPinned: r = !1, endPinned: a = !1, margin: f = E.margin, bend: d = E.bend, exhaustive: w = !1, stats: O = null }) {
let h = i || [];
h.length > E.maxObstacles && (h = Et(h, s, e).slice(0, E.maxObstacles));
const x = [...h, t, n].map((o) => rt(o, f)), b = (o) => !x.some((S) => it(S, o[0], o[1])), F = (o, S, N) => {
const j = Z(o, S), v = N || !kt(o, S) ? [{ side: j, point: S, moved: !1 }] : [{ side: j, point: pt(o, j), moved: !0 }];
if (!N) for (const l of Object.keys(_)) l !== j && v.push({ side: l, point: pt(o, l), moved: !0 });
return v.map((l) => ({ ...l, stub: Ut(o, l.side, l.point, f) })).filter((l) => b(l.stub) && !h.some((m) => Lt(l.point, l.stub, rt(m, f), 0.5)));
}, B = (o) => Math.hypot(o.stub[0] - o.point[0], o.stub[1] - o.point[1]) + (o.moved ? 1 : 0), p = F(t, s, r), C = F(n, e, a);
if (!p.length || !C.length) return null;
const T = (c || []).filter((o) => o && o.width > 0 && o.height > 0), u = Ht(vt([...x.flatMap((o) => [o.x, o.x + o.width]), ...T.flatMap((o) => [o.x - ct, o.x + o.width + ct]), ...p.map((o) => o.stub[0]), ...C.map((o) => o.stub[0])])), M = Ht(vt([...x.flatMap((o) => [o.y, o.y + o.height]), ...T.flatMap((o) => [o.y - ct, o.y + o.height + ct]), ...p.map((o) => o.stub[1]), ...C.map((o) => o.stub[1])])), y = u.length, A = M.length, H = (o, S) => S * y + o, P = new Uint8Array(y * A), g = new Uint8Array(y * A), k = new Uint8Array(y * A);
for (const o of x) {
const S = L(u, o.x), N = L(u, o.x + o.width), j = L(M, o.y), v = L(M, o.y + o.height);
for (let l = j; l <= v && l < A; l++)
for (let m = S; m <= N && m < y; m++)
it(o, u[m], M[l]) && (P[H(m, l)] = 1), m + 1 < y && it(o, (u[m] + u[m + 1]) / 2, M[l]) && (g[H(m, l)] = 1), l + 1 < A && it(o, u[m], (M[l] + M[l + 1]) / 2) && (k[H(m, l)] = 1);
}
const at = T.length ? new Float64Array(y * A) : null, At = T.length ? new Float64Array(y * A) : null;
for (const o of T) {
const S = Math.max(0, L(u, o.x) - 1), N = Math.min(y - 1, L(u, o.x + o.width)), j = Math.max(0, L(M, o.y) - 1), v = Math.min(A - 1, L(M, o.y + o.height));
for (const l of [o.y, o.y + o.height])
for (let m = L(M, l - U); m < A && M[m] < l + U; m++)
if (!(M[m] <= l - U))
for (let I = S; I < N; I++) at[H(I, m)] += It * xt([u[I], M[m]], [u[I + 1], M[m]], o);
for (const l of [o.x, o.x + o.width])
for (let m = L(u, l - U); m < y && u[m] < l + U; m++)
if (!(u[m] <= l - U))
for (let I = j; I < v; I++) At[H(m, I)] += It * xt([u[m], M[I]], [u[m], M[I + 1]], o);
}
const St = (o) => {
const S = L(u, o[0]), N = L(M, o[1]);
return S < y && N < A && u[S] === o[0] && M[N] === o[1] ? H(S, N) : -1;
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
const v = Math.abs(u[S] - C[j].stub[0]) + Math.abs(M[o] - C[j].stub[1]) + bt[j];
v < N && (N = v);
}
tt[H(S, o)] = N;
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
let v = null;
for (; j.size; ) {
const l = j.pop(), m = j.lastCost, I = Q[l], D = l >> 2;
if (m > N(I, D)) continue;
if (v && m >= v.cost) break;
Nt++;
const G = l & 3;
if (X.has(D))
for (const z of X.get(D)) {
const Y = C[z], R = yt(Bt(_[Y.side]));
if (G === yt(R)) continue;
const K = I + (G === R ? 0 : d) + bt[z];
(!v || K < v.cost) && (v = { cost: K, state: l, end: z });
}
const J = D % y, st = (D - J) / y;
for (let z = 0; z < 4; z++) {
if (z === yt(G)) continue;
const Y = J + jt[z][0], R = st + jt[z][1];
if (Y < 0 || Y >= y || R < 0 || R >= A) continue;
const K = z < 2 ? H(Math.min(J, Y), st) : H(J, Math.min(st, R));
if ((z < 2 ? g : k)[K]) continue;
const et = H(Y, R);
if (P[et]) continue;
const V = et * 4 + z, Gt = at ? (z < 2 ? at : At)[K] : 0, ot = I + Math.abs(u[Y] - u[J]) + Math.abs(M[R] - M[st]) + (z === G ? 0 : d) + Gt;
ot + tt[et] > S || ot < Q[V] && (Q[V] = ot, ft[V] = l, q[V] = q[l], j.push(N(ot, et), V));
}
}
return v;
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
function Tt(t, n, s, e = !1, i = !1) {
if (t.length < 2) return !0;
const c = (d, w, O) => {
const h = Z(d, w), x = Math.abs(w[1] - O[1]) < 1e-6;
return h === "left" || h === "right" ? x : !x || Math.abs(w[0] - O[0]) < 1e-6;
}, r = t[0], a = t[t.length - 1];
if (!e && (!c(n, r, t[1]) || kt(n, r)) || !i && (!c(s, a, t[t.length - 2]) || kt(s, a))) return !1;
const f = t.slice(1, -1);
return !(f.length >= 2 && (ht(f, n) || ht(f, s)));
}
function Vt(t, n, s, e, i = E.margin) {
const c = _[s], r = _[e], a = (b, F, B) => (B[0] - b[0]) * F[0] + (B[1] - b[1]) * F[1] > 1e-6, f = c[0] === 0;
if (f !== (r[0] === 0)) {
const b = f ? [t[0], n[1]] : [n[0], t[1]];
return a(t, c, b) && a(n, r, b) ? Ot([t, b, n]) : null;
}
const d = f ? 1 : 0, w = c[d], O = w !== r[d] ? (t[d] + n[d]) / 2 : w < 0 ? Math.min(t[d], n[d]) - i : Math.max(t[d], n[d]) + i, h = f ? [t[0], O] : [O, t[1]], x = f ? [n[0], O] : [O, n[1]];
return !a(t, c, h) || !a(n, r, x) ? null : Ot([t, h, x, n]);
}
function Zt({ source: t, target: n, start: s, end: e, c1: i, c2: c, curveRadius: r = 20, boxes: a = [], frames: f = null, startPinned: d = !1, endPinned: w = !1 }) {
const O = Ft(s, e, i, c, r), h = $t(a, t, n), x = _t(t, n), b = [];
for (const g of a) {
const k = Wt(g);
k && x(k) && b.push(k);
}
const F = [...a, t, n], B = /* @__PURE__ */ new Map(), p = (g) => (B.has(g) || B.set(g, g !== t && g !== n && g.width > 0 && g.height > 0 && F.some((k) => wt(g, k))), B.get(g)), C = f ? [] : [t, n].filter((g) => a.some((k) => k && wt(g, k))), T = f ? (g) => f.some((k) => Mt(g, k)) : (g) => C.some((k) => Mt(g, k)) || a.some((k) => k && Mt(g, k) && p(k)), u = (g) => !a.some((k) => k && ht(g, k) && h(k)) && !b.some((k) => ht(g, k)) && !T(g);
if (u(O) && Tt(O, t, n, d, w)) return { points: O, routed: null };
const M = Vt(s, e, Z(t, s), Z(n, e));
if (M && u(M) && Tt(M, t, n, d, w)) return { points: M, routed: null };
const y = [];
for (const g of Et(a.filter(Boolean), s, e))
if (h(g) && (y.push(g), y.length >= E.maxObstacles))
break;
y.push(...b);
const A = rt(qt([t, n, ...y]), 2 * E.margin), H = f ? f.filter((g) => $(g, A)) : [...a.filter((g) => g && $(g, A) && p(g)), ...C], P = Kt({ source: t, target: n, start: s, end: e, obstacles: y, frames: H, startPinned: d, endPinned: w });
return P ? { points: P.points, routed: P } : { points: O, routed: null };
}
const W = (t) => typeof t == "number" ? Math.round(t * 65536) / 65536 : t && (t.map ? t.map(W) : { x: W(t.x), y: W(t.y), width: W(t.width), height: W(t.height) });
function nn(t) {
const n = t.p1, s = t.p2, e = t.c1, i = t.c2;
let c;
const r = s[0] - n[0], a = s[1] - n[1], f = Math.sqrt(r * r + a * a);
if (t.type === "curved" && f >= 1) {
const h = (T, u, M, y) => {
const A = Math.sqrt(T * T + u * u);
return A > 1e-4 ? [T / A, u / A] : h(M, y);
}, x = t.sourceAnchored && t.sourceNormal && t.sourceNormal() || h(n[0] - e[0], n[1] - e[1], r, a), b = t.targetAnchored && t.targetNormal && t.targetNormal() || h(s[0] - i[0], s[1] - i[1], -r, -a), F = typeof t.lineCurviness == "number" ? t.lineCurviness : 0.3, B = Math.max(20, f * (0.12 + F * 0.55)), p = [n[0] + x[0] * B, n[1] + x[1] * B], C = [s[0] + b[0] * B, s[1] + b[1] * B];
c = [
["M", n[0], n[1]],
t.lineCurveType === "quadratic" ? ["Q", (p[0] + C[0]) / 2, (p[1] + C[1]) / 2, s[0], s[1]] : ["C", p[0], p[1], C[0], C[1], s[0], s[1]]
];
} else if (t.type === "orthogonal") {
const h = t.obstacles, [x, b, F, B, p, C] = [n, s, e, i, t.sourceBox, t.targetBox].map(W), T = h && p && C ? Zt({ source: p, target: C, start: x, end: b, c1: F, c2: B, curveRadius: t.curveRadius, boxes: h, startPinned: t.startPinned, endPinned: t.endPinned }) : { points: Ft(x, b, F, B, t.curveRadius) }, u = T.points.slice(), M = T.routed;
if (M && t.settle && u.length > 1) {
const y = (A, H, P, g) => {
const k = t.settle(P, g);
k && isFinite(k[0]) && isFinite(k[1]) && (u[A] = g === "left" || g === "right" ? [k[0], u[H][1]] : [u[H][0], k[1]]);
};
M.startMoved && y(0, 1, "source", M.startSide), M.endMoved && y(u.length - 1, u.length - 2, "target", M.endSide);
}
c = u.map((y, A) => [A === 0 ? "M" : "L", y[0], y[1]]);
} else
c = [
["M", n[0], n[1]],
["L", s[0], s[1]]
];
const d = Math.hypot(s[0] - n[0], s[1] - n[1]), w = t.markerSourceSize, O = t.markerTargetSize;
if (w && c.length > 1 && d > w * 1.5) {
const h = c[1];
zt(c[0], [h[1], h[2]], w, (h[0] === "C" || h[0] === "Q") && h, 1);
}
if (O && c.length > 1 && d > O * 1.5) {
const h = c[c.length - 1], x = h[0] === "C";
zt(h, x ? [h[3], h[4]] : c[c.length - 2].slice(-2), O, x && h, 3);
}
return c;
}
function zt(t, n, s, e, i) {
const c = t.length, r = t[c - 2], a = t[c - 1];
let f = n[0] - r, d = n[1] - a;
const w = Math.hypot(f, d);
w > 1e-3 && (f /= w, d /= w, t[c - 2] = r + f * s, t[c - 1] = a + d * s, e && (e[i] += f * s, e[i + 1] += d * s));
}
const sn = (t) => Math.max(12, (Number(t) || 0) * 3 + 6);
export {
nn as c,
Xt as f,
sn as m,
tn as s
};
//# sourceMappingURL=connectorPath-Di8-5glT.mjs.map
