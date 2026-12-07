import { r as Pt, s as Tt } from "./ShapeRegistry-BvIK7gSF.mjs";
import { parseShapePath as zt, flattenShape as jt } from "./shapes.mjs";
const Lt = (t, n) => !!t.groupId && n.groupId === t.groupId && !n.linked, Et = (t, n) => t !== n && !Lt(t, n) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height;
function Ht(t) {
  for (let n = 0; n < t.length; n++) {
    let e = !1;
    for (let o = n + 1; o < t.length && !e; o++) e = Et(t[n], t[o]);
    if (!e) return t[n];
  }
  return null;
}
const X = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function Ct(t, n, e, o, s = 20) {
  const u = n[0] - t[0], a = n[1] - t[1], r = t[0] < e[0], i = t[1] < e[1], h = n[0] < o[0], l = n[1] < o[1];
  if (Math.abs(u) <= X.snap && Math.abs(a) > X.snap) {
    const d = (t[0] + n[0]) / 2;
    return [[d, t[1]], [d, n[1]]];
  }
  if (Math.abs(a) <= X.snap && Math.abs(u) > X.snap) {
    const d = (t[1] + n[1]) / 2;
    return [[t[0], d], [n[0], d]];
  }
  if (Math.abs(u) > Math.abs(a)) {
    if (r === h) {
      const m = Math.max(s, Math.abs(a) / 2), g = t[1] + (a > 0 ? -m : m);
      return [[t[0], t[1]], [t[0], g], [n[0], g], [n[0], n[1]]];
    }
    const d = t[0] + u / 2;
    return [[t[0], t[1]], [d, t[1]], [d, n[1]], [n[0], n[1]]];
  }
  if (i === l) {
    const d = Math.max(s, Math.abs(u) / 2), m = t[0] + (u > 0 ? -d : d);
    return [[t[0], t[1]], [m, t[1]], [m, n[1]], [n[0], n[1]]];
  }
  const f = t[1] + a / 2;
  return [[t[0], t[1]], [t[0], f], [n[0], f], [n[0], n[1]]];
}
const it = (t, n) => ({ x: t.x - n, y: t.y - n, width: t.width + 2 * n, height: t.height + 2 * n }), V = (t, n) => t.x < n.x + n.width && n.x < t.x + t.width && t.y < n.y + n.height && n.y < t.y + t.height, ft = (t, n) => t !== n && !t.band && !n.band && !(t.group && t.group === n.group && !n.linked) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height, et = (t, n, e) => n > t.x + 1e-6 && n < t.x + t.width - 1e-6 && e > t.y + 1e-6 && e < t.y + t.height - 1e-6;
function Bt(t, n, e, o) {
  const s = it(e, -o);
  if (s.width <= 0 || s.height <= 0) return !1;
  const u = n[0] - t[0], a = n[1] - t[1];
  let r = 0, i = 1;
  const h = [[-u, t[0] - s.x], [u, s.x + s.width - t[0]], [-a, t[1] - s.y], [a, s.y + s.height - t[1]]];
  for (const [l, f] of h)
    if (l === 0) {
      if (f <= 0) return !1;
    } else {
      const d = f / l;
      if (l < 0 ? r = Math.max(r, d) : i = Math.min(i, d), r >= i) return !1;
    }
  return i - r > 1e-6;
}
const $ = 28, ot = $ + 12, yt = 3, Ut = 24;
function Yt(t) {
  if (!t || t.textYAlign !== "top") return null;
  const n = String(t.text ?? "").trim(), e = Number(t.width), o = Number(t.height);
  if (!n || !(e > 0) || !(o > 0)) return null;
  const s = Number(t.fontSize) > 0 ? Number(t.fontSize) : 14, u = Number(t.lineHeight) >= 0.8 && Number(t.lineHeight) <= 3 ? Number(t.lineHeight) : 1.3, a = Math.max(s, e - 10), r = s * 0.6;
  let i = 0, h = 0;
  for (const m of n.split(`
`)) {
    const g = m.trim().length * r;
    i += Math.max(1, Math.ceil(g / a)), h = Math.max(h, Math.min(a, g));
  }
  const l = Math.min(e, h + 10), f = Math.min(o, 5 + i * s * u + 4);
  return { x: t.textXAlign === "left" ? t.x : t.textXAlign === "right" ? t.x + e - l : t.x + (e - l) / 2, y: t.y, width: l, height: f };
}
const $t = (t) => {
  const n = t && (t.title || (t.textYAlign === "top" ? Yt(t) : null));
  return n && n.width > 0 && n.height > 0 ? { x: n.x, y: n.y, width: n.width, height: n.height, band: !0 } : null;
};
function dt(t, n, e) {
  if (Math.abs(t[1] - n[1]) < 1e-6) {
    const o = Math.min(Math.max(t[0], n[0]), e.x + e.width) - Math.max(Math.min(t[0], n[0]), e.x);
    return o > 0 ? (Math.abs(t[1] - e.y) < $ ? o : 0) + (Math.abs(t[1] - e.y - e.height) < $ ? o : 0) : 0;
  }
  if (Math.abs(t[0] - n[0]) < 1e-6) {
    const o = Math.min(Math.max(t[1], n[1]), e.y + e.height) - Math.max(Math.min(t[1], n[1]), e.y);
    return o > 0 ? (Math.abs(t[0] - e.x) < $ ? o : 0) + (Math.abs(t[0] - e.x - e.width) < $ ? o : 0) : 0;
  }
  return 0;
}
function lt(t, n) {
  let e = 0;
  for (let o = 0; o + 1 < t.length; o++) e += dt(t[o], t[o + 1], n);
  return e > Ut;
}
function rt(t, n, e = 2) {
  for (let o = 0; o + 1 < t.length; o++) if (Bt(t[o], t[o + 1], n, e)) return !0;
  return !1;
}
function Xt(t, n) {
  return (e) => !V(e, t) && !V(e, n);
}
function Rt(t, n, e) {
  const o = [...t, n, e];
  return (s) => !!s && s.width > 0 && s.height > 0 && !V(s, n) && !V(s, e) && !o.some((u) => ft(s, u));
}
function Dt(t) {
  const n = Math.min(...t.map((o) => o.x)), e = Math.min(...t.map((o) => o.y));
  return { x: n, y: e, width: Math.max(...t.map((o) => o.x + o.width)) - n, height: Math.max(...t.map((o) => o.y + o.height)) - e };
}
const tt = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, Mt = (t) => t[0] > 0 ? 0 : t[0] < 0 ? 1 : t[1] > 0 ? 2 : 3, ut = (t) => t ^ 1;
function nt(t, n) {
  const e = { left: Math.abs(n[0] - t.x), right: Math.abs(t.x + t.width - n[0]), top: Math.abs(n[1] - t.y), bottom: Math.abs(t.y + t.height - n[1]) };
  return Object.keys(e).reduce((o, s) => e[s] < e[o] ? s : o);
}
function gt(t, n) {
  const e = nt(t, n), o = e === "left" || e === "right" ? [n[1] - t.y, t.y + t.height - n[1]] : [n[0] - t.x, t.x + t.width - n[0]], s = e === "left" || e === "right" ? t.height : t.width;
  return Math.min(...o) < Math.min(12, s / 4);
}
const xt = (t, n) => n === "left" ? [t.x, t.y + t.height / 2] : n === "right" ? [t.x + t.width, t.y + t.height / 2] : n === "top" ? [t.x + t.width / 2, t.y] : [t.x + t.width / 2, t.y + t.height];
function Ft(t, n, e, o) {
  return n === "left" ? [t.x - o, e[1]] : n === "right" ? [t.x + t.width + o, e[1]] : n === "top" ? [e[0], t.y - o] : [e[0], t.y + t.height + o];
}
function mt(t) {
  const n = [];
  for (const e of t) {
    const o = n[n.length - 1];
    if (!(o && Math.abs(o[0] - e[0]) < 1e-6 && Math.abs(o[1] - e[1]) < 1e-6)) {
      if (n.length >= 2) {
        const s = n[n.length - 2], u = o;
        (Math.abs(s[0] - u[0]) < 1e-6 && Math.abs(u[0] - e[0]) < 1e-6 || Math.abs(s[1] - u[1]) < 1e-6 && Math.abs(u[1] - e[1]) < 1e-6) && n.pop();
      }
      n.push(e);
    }
  }
  return n;
}
function Qt() {
  const t = [];
  return {
    get size() {
      return t.length;
    },
    push(n, e) {
      t.push([n, e]);
      let o = t.length - 1;
      for (; o > 0; ) {
        const s = o - 1 >> 1;
        if (t[s][0] < t[o][0] || t[s][0] === t[o][0] && t[s][1] <= t[o][1]) break;
        [t[s], t[o]] = [t[o], t[s]], o = s;
      }
    },
    pop() {
      const n = t[0], e = t.pop();
      if (t.length) {
        t[0] = e;
        let o = 0;
        for (; ; ) {
          const s = 2 * o + 1, u = s + 1;
          let a = o;
          const r = (i, h) => t[i][0] < t[h][0] || t[i][0] === t[h][0] && t[i][1] < t[h][1];
          if (s < t.length && r(s, a) && (a = s), u < t.length && r(u, a) && (a = u), a === o) break;
          [t[a], t[o]] = [t[o], t[a]], o = a;
        }
      }
      return n;
    }
  };
}
const wt = (t) => [...new Set(t)].sort((n, e) => n - e), pt = (t) => {
  const n = [];
  for (let e = 0; e < t.length; e++)
    n.push(t[e]), e + 1 < t.length && n.push((t[e] + t[e + 1]) / 2);
  return n;
}, Y = (t, n) => {
  let e = 0, o = t.length;
  for (; e < o; ) {
    const s = e + o >> 1;
    t[s] < n ? e = s + 1 : o = s;
  }
  return e;
};
function Wt({ source: t, target: n, start: e, end: o, obstacles: s, frames: u = [], startPinned: a = !1, endPinned: r = !1, margin: i = X.margin, bend: h = X.bend }) {
  let l = s || [];
  if (l.length > X.maxObstacles) {
    const c = (e[0] + o[0]) / 2, B = (e[1] + o[1]) / 2, N = (P) => Math.hypot(P.x + P.width / 2 - c, P.y + P.height / 2 - B);
    l = [...l].sort((P, b) => N(P) - N(b)).slice(0, X.maxObstacles);
  }
  const f = [...l, t, n].map((c) => it(c, i)), d = (c) => !f.some((B) => et(B, c[0], c[1])), m = (c, B, N) => {
    const P = nt(c, B), b = N || !gt(c, B) ? [{ side: P, point: B, moved: !1 }] : [{ side: P, point: xt(c, P), moved: !0 }];
    if (!N) for (const w of Object.keys(tt)) w !== P && b.push({ side: w, point: xt(c, w), moved: !0 });
    return b.map((w) => ({ ...w, stub: Ft(c, w.side, w.point, i) })).filter((w) => d(w.stub) && !l.some((A) => Bt(w.point, w.stub, it(A, i), 0.5)));
  }, g = m(t, e, a), y = m(n, o, r);
  if (!g.length || !y.length) return null;
  const x = (u || []).filter((c) => c && c.width > 0 && c.height > 0), M = pt(wt([...f.flatMap((c) => [c.x, c.x + c.width]), ...x.flatMap((c) => [c.x - ot, c.x + c.width + ot]), ...g.map((c) => c.stub[0]), ...y.map((c) => c.stub[0])])), S = pt(wt([...f.flatMap((c) => [c.y, c.y + c.height]), ...x.flatMap((c) => [c.y - ot, c.y + c.height + ot]), ...g.map((c) => c.stub[1]), ...y.map((c) => c.stub[1])])), k = M.length, C = S.length, O = (c, B) => B * k + c, j = new Uint8Array(k * C), E = new Uint8Array(k * C), H = new Uint8Array(k * C);
  for (const c of f) {
    const B = Y(M, c.x), N = Y(M, c.x + c.width), P = Y(S, c.y), b = Y(S, c.y + c.height);
    for (let w = P; w <= b && w < C; w++)
      for (let A = B; A <= N && A < k; A++)
        et(c, M[A], S[w]) && (j[O(A, w)] = 1), A + 1 < k && et(c, (M[A] + M[A + 1]) / 2, S[w]) && (E[O(A, w)] = 1), w + 1 < C && et(c, M[A], (S[w] + S[w + 1]) / 2) && (H[O(A, w)] = 1);
  }
  const T = x.length ? new Float64Array(k * C) : null, L = x.length ? new Float64Array(k * C) : null;
  for (const c of x) {
    const B = Math.max(0, Y(M, c.x) - 1), N = Math.min(k - 1, Y(M, c.x + c.width)), P = Math.max(0, Y(S, c.y) - 1), b = Math.min(C - 1, Y(S, c.y + c.height));
    for (const w of [c.y, c.y + c.height])
      for (let A = Y(S, w - $); A < C && S[A] < w + $; A++)
        if (!(S[A] <= w - $))
          for (let z = B; z < N; z++) T[O(z, A)] += yt * dt([M[z], S[A]], [M[z + 1], S[A]], c);
    for (const w of [c.x, c.x + c.width])
      for (let A = Y(M, w - $); A < k && M[A] < w + $; A++)
        if (!(M[A] <= w - $))
          for (let z = P; z < b; z++) L[O(A, z)] += yt * dt([M[A], S[z]], [M[A], S[z + 1]], c);
  }
  const W = (c) => {
    const B = Y(M, c[0]), N = Y(S, c[1]);
    return B < k && N < C && M[B] === c[0] && S[N] === c[1] ? O(B, N) : -1;
  }, U = k * C * 4, p = new Float64Array(U).fill(1 / 0), v = new Int32Array(U).fill(-1), D = new Int32Array(U).fill(-1), _ = Qt();
  g.forEach((c, B) => {
    const N = W(c.stub);
    if (N < 0) return;
    const P = N * 4 + Mt(tt[c.side]), b = Math.hypot(c.stub[0] - c.point[0], c.stub[1] - c.point[1]) + (c.moved ? 1 : 0);
    b < p[P] && (p[P] = b, D[P] = B, _.push(b, P));
  });
  const G = /* @__PURE__ */ new Map();
  y.forEach((c, B) => {
    const N = W(c.stub);
    N >= 0 && !G.has(N) && G.set(N, []), N >= 0 && G.get(N).push(B);
  });
  let I = null;
  for (; _.size; ) {
    const [c, B] = _.pop();
    if (c > p[B]) continue;
    if (I && c >= I.cost) break;
    const N = B >> 2, P = B & 3;
    if (G.has(N))
      for (const A of G.get(N)) {
        const z = y[A], F = ut(Mt(tt[z.side]));
        if (P === ut(F)) continue;
        const J = c + (P === F ? 0 : h) + Math.hypot(z.stub[0] - z.point[0], z.stub[1] - z.point[1]) + (z.moved ? 1 : 0);
        (!I || J < I.cost) && (I = { cost: J, state: B, end: A });
      }
    const b = N % k, w = (N - b) / k;
    for (let A = 0; A < 4; A++) {
      if (A === ut(P)) continue;
      let z = b, F = w;
      if (A === 0) {
        if (b + 1 >= k || E[O(b, w)]) continue;
        z = b + 1;
      } else if (A === 1) {
        if (b === 0 || E[O(b - 1, w)]) continue;
        z = b - 1;
      } else if (A === 2) {
        if (w + 1 >= C || H[O(b, w)]) continue;
        F = w + 1;
      } else {
        if (w === 0 || H[O(b, w - 1)]) continue;
        F = w - 1;
      }
      const J = O(z, F);
      if (j[J]) continue;
      const K = J * 4 + A, bt = T ? A === 0 ? T[O(b, w)] : A === 1 ? T[O(z, w)] : A === 2 ? L[O(b, w)] : L[O(b, F)] : 0, at = c + Math.abs(M[z] - M[b]) + Math.abs(S[F] - S[w]) + (A === P ? 0 : h) + bt;
      at < p[K] && (p[K] = at, v[K] = B, D[K] = D[B], _.push(at, K));
    }
  }
  if (!I) return null;
  const R = [];
  for (let c = I.state; c >= 0; c = v[c]) R.push([M[(c >> 2) % k], S[Math.floor((c >> 2) / k)]]);
  R.reverse();
  const ht = g[D[I.state]], ct = y[I.end];
  return {
    points: mt([ht.point, ...R, ct.point]),
    startSide: ht.side,
    endSide: ct.side,
    startMoved: ht.moved,
    endMoved: ct.moved
  };
}
function At(t, n, e, o = !1, s = !1) {
  if (t.length < 2) return !0;
  const u = (h, l, f) => {
    const d = nt(h, l), m = Math.abs(l[1] - f[1]) < 1e-6;
    return d === "left" || d === "right" ? m : !m || Math.abs(l[0] - f[0]) < 1e-6;
  }, a = t[0], r = t[t.length - 1];
  if (!o && (!u(n, a, t[1]) || gt(n, a)) || !s && (!u(e, r, t[t.length - 2]) || gt(e, r))) return !1;
  const i = t.slice(1, -1);
  return !(i.length >= 2 && (rt(i, n) || rt(i, e)));
}
function _t(t, n, e, o, s = X.margin) {
  const u = tt[e], a = tt[o], r = (g, y, x) => (x[0] - g[0]) * y[0] + (x[1] - g[1]) * y[1] > 1e-6, i = u[0] === 0;
  if (i !== (a[0] === 0)) {
    const g = i ? [t[0], n[1]] : [n[0], t[1]];
    return r(t, u, g) && r(n, a, g) ? mt([t, g, n]) : null;
  }
  const h = i ? 1 : 0, l = u[h], f = l !== a[h] ? (t[h] + n[h]) / 2 : l < 0 ? Math.min(t[h], n[h]) - s : Math.max(t[h], n[h]) + s, d = i ? [t[0], f] : [f, t[1]], m = i ? [n[0], f] : [f, n[1]];
  return !r(t, u, d) || !r(n, a, m) ? null : mt([t, d, m, n]);
}
function Gt({ source: t, target: n, start: e, end: o, c1: s, c2: u, curveRadius: a = 20, boxes: r = [], frames: i = null, startPinned: h = !1, endPinned: l = !1 }) {
  const f = Ct(e, o, s, u, a), d = Rt(r, t, n), m = Xt(t, n), g = [];
  for (const p of r) {
    const v = $t(p);
    v && m(v) && g.push(v);
  }
  const y = [...r, t, n], x = /* @__PURE__ */ new Map(), M = (p) => (x.has(p) || x.set(p, p !== t && p !== n && p.width > 0 && p.height > 0 && y.some((v) => ft(p, v))), x.get(p)), S = i ? [] : [t, n].filter((p) => r.some((v) => v && ft(p, v))), k = i ? (p) => i.some((v) => lt(p, v)) : (p) => S.some((v) => lt(p, v)) || r.some((v) => v && lt(p, v) && M(v)), C = (p) => !r.some((v) => v && rt(p, v) && d(v)) && !g.some((v) => rt(p, v)) && !k(p);
  if (C(f) && At(f, t, n, h, l)) return { points: f, routed: null };
  const O = _t(e, o, nt(t, e), nt(n, o));
  if (O && C(O) && At(O, t, n, h, l)) return { points: O, routed: null };
  const j = (e[0] + o[0]) / 2, E = (e[1] + o[1]) / 2, H = (p) => Math.hypot(p.x + p.width / 2 - j, p.y + p.height / 2 - E), T = [];
  for (const p of r.filter(Boolean).sort((v, D) => H(v) - H(D)))
    if (d(p) && (T.push(p), T.length >= X.maxObstacles))
      break;
  T.push(...g);
  const L = it(Dt([t, n, ...T]), 2 * X.margin), W = i ? i.filter((p) => V(p, L)) : [...r.filter((p) => p && V(p, L) && M(p)), ...S], U = Wt({ source: t, target: n, start: e, end: o, obstacles: T, frames: W, startPinned: h, endPinned: l });
  return U ? { points: U.points, routed: U } : { points: f, routed: null };
}
function qt(t) {
  const n = t.p1, e = t.p2, o = t.c1, s = t.c2;
  let u;
  if (t.type === "curved") {
    const i = e[0] - n[0], h = e[1] - n[1], l = Math.sqrt(i * i + h * h);
    if (l < 1)
      return [["M", n[0], n[1]], ["L", e[0], e[1]]];
    const f = (S, k, C, O) => {
      const j = Math.sqrt(S * S + k * k);
      if (j > 1e-4) return [S / j, k / j];
      const E = Math.sqrt(C * C + O * O) || 1;
      return [C / E, O / E];
    }, d = t.sourceAnchored && t.sourceNormal && t.sourceNormal() || f(n[0] - o[0], n[1] - o[1], i, h), m = t.targetAnchored && t.targetNormal && t.targetNormal() || f(e[0] - s[0], e[1] - s[1], -i, -h), g = typeof t.lineCurviness == "number" ? t.lineCurviness : 0.3, y = Math.max(20, l * (0.12 + g * 0.55)), x = [n[0] + d[0] * y, n[1] + d[1] * y], M = [e[0] + m[0] * y, e[1] + m[1] * y];
    if (t.lineCurveType === "quadratic") {
      const S = [(x[0] + M[0]) / 2, (x[1] + M[1]) / 2];
      u = [
        ["M", n[0], n[1]],
        ["Q", S[0], S[1], e[0], e[1]]
      ];
    } else
      u = [
        ["M", n[0], n[1]],
        ["C", x[0], x[1], M[0], M[1], e[0], e[1]]
      ];
  } else if (t.type === "orthogonal") {
    const i = t.obstacles;
    let h = { points: Ct(n, e, o, s, t.curveRadius), routed: null };
    i && t.sourceBox && t.targetBox && (h = Gt({
      source: t.sourceBox,
      target: t.targetBox,
      start: n,
      end: e,
      c1: o,
      c2: s,
      curveRadius: t.curveRadius,
      boxes: i,
      startPinned: !!t.startPinned,
      endPinned: !!t.endPinned
    }));
    const l = h.points.map((f) => [f[0], f[1]]);
    if (h.routed && t.settle) {
      const f = (d, m, g, y) => {
        const x = t.settle(g, y);
        if (!x || !isFinite(x[0]) || !isFinite(x[1])) return;
        const M = y === "left" || y === "right";
        l[d] = M ? [x[0], l[m][1]] : [l[m][0], x[1]];
      };
      h.routed.startMoved && l.length > 1 && f(0, 1, "source", h.routed.startSide), h.routed.endMoved && l.length > 1 && f(l.length - 1, l.length - 2, "target", h.routed.endSide);
    }
    u = l.map((f, d) => [d === 0 ? "M" : "L", f[0], f[1]]);
  } else
    u = [
      ["M", n[0], n[1]],
      ["L", e[0], e[1]]
    ];
  const a = t.markerSourceSize;
  if (a && u && u.length >= 2 && Math.hypot(e[0] - n[0], e[1] - n[1]) > a * 1.5) {
    const h = u[0], l = u[1], f = h[h.length - 2], d = h[h.length - 1];
    let m = l[1] - f, g = l[2] - d;
    const y = Math.hypot(m, g);
    y > 1e-3 && (m /= y, g /= y, h[h.length - 2] = f + m * a, h[h.length - 1] = d + g * a, (l[0] === "C" || l[0] === "Q") && (l[1] += m * a, l[2] += g * a));
  }
  const r = t.markerTargetSize;
  if (r && u && u.length >= 2 && Math.hypot(e[0] - n[0], e[1] - n[1]) > r * 1.5) {
    const h = u[u.length - 1], l = h[h.length - 2], f = h[h.length - 1];
    let d, m;
    if (h[0] === "C")
      d = h[3], m = h[4];
    else {
      const M = u[u.length - 2];
      d = M[M.length - 2], m = M[M.length - 1];
    }
    let g = l - d, y = f - m;
    const x = Math.hypot(g, y);
    x > 1e-3 && (g /= x, y /= x, h[h.length - 2] = l - g * r, h[h.length - 1] = f - y * r, h[0] === "C" && (h[3] -= g * r, h[4] -= y * r));
  }
  return u;
}
const Vt = (t) => Math.max(12, (Number(t) || 0) * 3 + 6), Nt = (t) => typeof t == "number" && Number.isFinite(t), Q = (t, n = 0) => Nt(Number(t)) && t !== null && t !== "" ? Number(t) : n, Zt = { bezier: "curved", curved: "curved", orthogonal: "orthogonal", straight: "straight", linear: "straight" }, Jt = (t) => t?.lineType && Zt[String(t.lineType)] || "curved", Kt = 30, St = 96;
function tn(t) {
  const n = { outline: null, outlineBox: null, keepAspect: !1 };
  if (t.svgContent || t.image) return n;
  const e = Pt(t.shape, t.vectorPath);
  if (!e) return n;
  const o = Q(t.width), s = Q(t.height), u = Tt(e, o, s);
  let a;
  try {
    const i = zt(u ? u.path : e.path);
    a = jt(i).map((h, l) => i[l]?.[i[l].length - 1]?.c === "Z" && h.length > 1 ? [...h, h[0]] : h);
  } catch {
    return n;
  }
  if (!a.length) return n;
  let r;
  if (u) r = { x: 0, y: 0, width: o, height: s };
  else {
    const i = a.flat().map((d) => d[0]), h = a.flat().map((d) => d[1]), l = Math.min(...i), f = Math.min(...h);
    if (r = { x: l, y: f, width: Math.max(...i) - l, height: Math.max(...h) - f }, !(r.width > 0) || !(r.height > 0)) return n;
  }
  return { outline: a, outlineBox: r, keepAspect: String(t.vectorPath || t.shape || "").toLowerCase() === "circle" };
}
function nn(t) {
  const n = [];
  for (const e of Array.isArray(t?.nodes) ? t.nodes : []) {
    const o = e?.options ?? e;
    if (!o || o.id === void 0 || o.id === null) continue;
    const s = Q(typeof o.rotate == "object" && o.rotate ? o.rotate.rotationAngle : o.rotate, 0);
    n.push({
      id: String(o.id),
      x: Q(o.xPos ?? o.x),
      y: Q(o.yPos ?? o.y),
      width: Q(o.width),
      height: Q(o.height),
      ...o.groupId ? { groupId: String(o.groupId) } : {},
      rotate: s,
      ignored: !!(o.isComment || o.hidden),
      ...o.textYAlign === "top" && o.text ? { words: { text: String(o.text), fontSize: o.fontSize, lineHeight: o.lineHeight, textXAlign: o.textXAlign, textYAlign: "top" } } : {},
      ...tn(o)
    });
  }
  return n;
}
function en(t) {
  const n = /* @__PURE__ */ new Set(), e = [];
  for (const o of Array.isArray(t?.nodes) ? t.nodes : [])
    for (const s of o?.relationships?.associations ?? []) {
      if (!s || s.parentId == null || s.childId == null) continue;
      const u = s.id ? `id:${s.id}` : `${s.parentId}->${s.childId}`;
      n.has(u) || (n.add(u), e.push(s));
    }
  return e;
}
const Z = (t, n, e) => {
  if (!e) return t;
  const o = e * Math.PI / 180, s = Math.cos(o), u = Math.sin(o), a = t[0] - n[0], r = t[1] - n[1];
  return [n[0] + a * s - r * u, n[1] + a * u + r * s];
}, q = (t) => [t.x + t.width / 2, t.y + t.height / 2];
function It(t) {
  if (!t.rotate) return { x: t.x, y: t.y, width: t.width, height: t.height };
  const n = q(t), e = [[t.x, t.y], [t.x + t.width, t.y], [t.x, t.y + t.height], [t.x + t.width, t.y + t.height]].map((r) => Z(r, n, t.rotate)), o = e.map((r) => r[0]), s = e.map((r) => r[1]), u = Math.min(...o), a = Math.min(...s);
  return { x: u, y: a, width: Math.max(...o) - u, height: Math.max(...s) - a };
}
function on(t) {
  const n = t.outlineBox;
  let e = t.width / n.width, o = t.height / n.height, s = t.x, u = t.y;
  if (t.keepAspect) {
    const d = Math.min(e, o);
    s += (t.width - n.width * d) / 2, u += (t.height - n.height * d) / 2, e = o = d;
  }
  const a = [], r = [];
  let i = 0;
  for (const d of t.outline) for (let m = 1; m < d.length; m++) {
    const g = Math.hypot(d[m][0] - d[m - 1][0], d[m][1] - d[m - 1][1]);
    r.push([d[m - 1], d[m], g]), i += g;
  }
  if (!(i > 0)) return [];
  let h = 0, l = 0;
  for (let d = 0; d < St; d++) {
    const m = d / St * i;
    for (; h < r.length - 1 && l + r[h][2] < m; ) l += r[h++][2];
    const [g, y, x] = r[h], M = x ? Math.min(1, Math.max(0, (m - l) / x)) : 0;
    a.push([g[0] + (y[0] - g[0]) * M, g[1] + (y[1] - g[1]) * M]);
  }
  const f = q(t);
  return a.map(([d, m]) => Z([s + (d - n.x) * e, u + (m - n.y) * o], f, t.rotate));
}
function st(t, n) {
  const e = q(t);
  if (t.outline && t.outlineBox) {
    const g = on(t), y = n[0] - e[0], x = n[1] - e[1], M = Math.hypot(y, x) || 1, S = y / M, k = x / M;
    let C = null, O = -1 / 0;
    for (const [j, E] of g) {
      const H = j - e[0], T = E - e[1], L = H * S + T * k - Math.abs(H * k - T * S) * 1.5;
      L > O && (O = L, C = [j, E]);
    }
    if (C) return C;
  }
  const o = Z(n, e, -t.rotate), s = o[0] - e[0], u = o[1] - e[1], a = Math.hypot(s, u);
  if (!a) return e;
  const r = s / a, i = u / a, h = [], l = t.x, f = t.x + t.width, d = t.y, m = t.y + t.height;
  if (r) for (const g of [l, f]) {
    const y = (g - e[0]) / r, x = e[1] + y * i;
    x >= d && x <= m && y > 0 && h.push([g, x, y]);
  }
  if (i) for (const g of [d, m]) {
    const y = (g - e[1]) / i, x = e[0] + y * r;
    x >= l && x <= f && y > 0 && h.push([x, g, y]);
  }
  return h.length ? (h.sort((g, y) => g[2] - y[2]), Z([h[0][0], h[0][1]], e, t.rotate)) : e;
}
const kt = (t, n) => Z([t.x + (n.x ?? 0.5) * t.width, t.y + (n.y ?? 0.5) * t.height], q(t), t.rotate);
function Ot(t, n) {
  if (!t.width || !t.height) return null;
  const e = q(t), o = Z(n, e, -t.rotate), s = (o[0] - t.x) / t.width, u = (o[1] - t.y) / t.height, a = Math.min(s, 1 - s, u, 1 - u), r = a === s ? [-1, 0] : a === 1 - s ? [1, 0] : a === u ? [0, -1] : [0, 1], i = t.rotate * Math.PI / 180;
  return [r[0] * Math.cos(i) - r[1] * Math.sin(i), r[0] * Math.sin(i) + r[1] * Math.cos(i)];
}
const vt = (t, n) => t === "left" ? [n[0] - 1e5, n[1]] : t === "right" ? [n[0] + 1e5, n[1]] : t === "top" ? [n[0], n[1] - 1e5] : [n[0], n[1] + 1e5], sn = (t) => String(Math.round(t * 100) / 100), rn = (t) => t.map(([n, ...e]) => n + e.map(sn).join(" ")).join(" ");
function hn(t, n) {
  const e = [];
  let o = [0, 0];
  for (const [a, ...r] of t) {
    if (a === "M" || a === "L") {
      o = [r[0], r[1]], e.push(o);
      continue;
    }
    const i = 32;
    for (let h = 1; h <= i; h++) {
      const l = h / i, f = 1 - l;
      a === "C" ? e.push([f * f * f * o[0] + 3 * f * f * l * r[0] + 3 * f * l * l * r[2] + l * l * l * r[4], f * f * f * o[1] + 3 * f * f * l * r[1] + 3 * f * l * l * r[3] + l * l * l * r[5]]) : a === "Q" && e.push([f * f * o[0] + 2 * f * l * r[0] + l * l * r[2], f * f * o[1] + 2 * f * l * r[1] + l * l * r[3]]);
    }
    o = [r[r.length - 2], r[r.length - 1]];
  }
  const s = e.slice(1).map((a, r) => Math.hypot(a[0] - e[r][0], a[1] - e[r][1]));
  let u = s.reduce((a, r) => a + r, 0) * n;
  for (let a = 0; a < s.length; a++) {
    if (u <= s[a] || a === s.length - 1) {
      const r = s[a] ? Math.min(1, u / s[a]) : 0;
      return [e[a][0] + (e[a + 1][0] - e[a][0]) * r, e[a][1] + (e[a + 1][1] - e[a][1]) * r];
    }
    u -= s[a];
  }
  return e[0] ?? [0, 0];
}
function cn(t, n) {
  const e = t.map((s) => ({ x: s.x, y: s.y, width: s.width, height: s.height, id: s.id, groupId: s.groupId, linked: n.has(s.id) })), o = Ht(e);
  return (o ? e.slice(0, e.indexOf(o)) : e).map((s) => s.id);
}
function un(t, { only: n } = {}) {
  const e = nn(t), o = new Map(e.map((i) => [i.id, i])), s = en(t), u = /* @__PURE__ */ new Set();
  for (const i of s)
    u.add(String(i.parentId)), u.add(String(i.childId));
  const a = n ? new Set(Array.from(n, String)) : null, r = [];
  for (const i of s) {
    const h = String(i.id ?? `${i.parentId}->${i.childId}`);
    if (a && !a.has(h) && !a.has(`${i.parentId}->${i.childId}`)) continue;
    const l = o.get(String(i.parentId)), f = o.get(String(i.childId));
    if (!l || !f || i.targetPoint) continue;
    const d = Jt(i), m = Q(i.lineWidth, 0) || 3, g = q(l), y = q(f), x = i.sourceAnchor ? kt(l, i.sourceAnchor) : st(l, y), M = i.targetAnchor ? kt(f, i.targetAnchor) : st(f, g), S = i.showParentArrow === !0, k = i.showChildArrow !== !1, C = Vt(m), O = d === "orthogonal" ? e.filter((I) => I !== l && I !== f && !I.ignored && I.width > 0 && I.height > 0).map((I) => ({ x: I.x, y: I.y, width: I.width, height: I.height, ...I.groupId && { group: I.groupId }, ...I.groupId && u.has(I.id) && { linked: !0 }, ...I.words })) : null, j = qt({
      type: d,
      p1: x,
      p2: M,
      c1: g,
      c2: y,
      sourceAnchored: !!i.sourceAnchor,
      targetAnchored: !!i.targetAnchor,
      sourceNormal: () => Ot(l, x),
      targetNormal: () => Ot(f, M),
      lineCurviness: i.lineCurviness,
      lineCurveType: i.lineCurveType,
      curveRadius: Kt,
      obstacles: O,
      sourceBox: It(l),
      targetBox: It(f),
      startPinned: !!i.sourceAnchor,
      endPinned: !!i.targetAnchor,
      settle: (I, R) => I === "source" ? st(l, vt(R, g)) : st(f, vt(R, y)),
      markerSourceSize: S ? C : 0,
      markerTargetSize: k ? C : 0
    }), E = j[0], H = j[1], T = j[j.length - 1];
    E[1], E[2];
    const L = [T[T.length - 2], T[T.length - 1]], W = x, U = k ? M : L, p = (I, R) => Math.atan2(R[1] - I[1], R[0] - I[0]), v = T[0] === "C" ? [T[3], T[4]] : T[0] === "Q" ? [T[1], T[2]] : (() => {
      const I = j[j.length - 2];
      return [I[I.length - 2], I[I.length - 1]];
    })(), D = H ? [H[1], H[2]] : L, _ = i.label ? String(i.label) : null, G = Nt(i.labelPosition) ? Math.min(0.95, Math.max(0.05, i.labelPosition)) : 0.5;
    r.push({
      id: h,
      from: l.id,
      to: f.id,
      type: d,
      d: rn(j),
      commands: j,
      width: m,
      arrowStart: S ? { tip: W, size: C, angle: p(D, W) } : null,
      arrowEnd: k ? { tip: U, size: C, angle: p(Math.hypot(U[0] - L[0], U[1] - L[1]) > 0.01 ? L : v, U) } : null,
      label: _,
      labelAt: _ ? hn(j, G) : null
    });
  }
  return { under: cn(e, u), lines: r };
}
export {
  en as associationsOf,
  st as edgeToward,
  nn as lineNotesOf,
  Jt as lineTypeOf,
  cn as notesUnderLines,
  rn as pathData,
  un as slateLineLayout,
  It as turnedBox
};
