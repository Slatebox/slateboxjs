import { O as G, d as At } from "./canvas-canvas-Djr8ioO8.mjs";
function Ct(t) {
}
const nt = (t, n) => ({ x: t.x - n, y: t.y - n, width: t.width + 2 * n, height: t.height + 2 * n }), _ = (t, n) => t.x < n.x + n.width && n.x < t.x + t.width && t.y < n.y + n.height && n.y < t.y + t.height, V = (t, n) => t !== n && !t.band && !n.band && !(t.group && t.group === n.group && !n.linked) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height, b = (t, n, e) => n > t.x + 1e-6 && n < t.x + t.width - 1e-6 && e > t.y + 1e-6 && e < t.y + t.height - 1e-6;
function wt(t, n, e, o) {
  const i = nt(e, -o);
  if (i.width <= 0 || i.height <= 0) return !1;
  const r = n[0] - t[0], f = n[1] - t[1];
  let a = 0, u = 1;
  const g = [[-r, t[0] - i.x], [r, i.x + i.width - t[0]], [-f, t[1] - i.y], [f, i.y + i.height - t[1]]];
  for (const [x, A] of g)
    if (x === 0) {
      if (A <= 0) return !1;
    } else {
      const B = A / x;
      if (x < 0 ? a = Math.max(a, B) : u = Math.min(u, B), a >= u) return !1;
    }
  return u - a > 1e-6;
}
const T = 28, tt = T + 12, ut = 3, jt = 24;
function St(t) {
  if (!t || t.textYAlign !== "top") return null;
  const n = String(t.text ?? "").trim(), e = Number(t.width), o = Number(t.height);
  if (!n || !(e > 0) || !(o > 0)) return null;
  const i = Number(t.fontSize) > 0 ? Number(t.fontSize) : 14, r = Number(t.lineHeight) >= 0.8 && Number(t.lineHeight) <= 3 ? Number(t.lineHeight) : 1.3, f = Math.max(i, e - 10), a = i * 0.6;
  let u = 0, g = 0;
  for (const I of n.split(`
`)) {
    const S = I.trim().length * a;
    u += Math.max(1, Math.ceil(S / f)), g = Math.max(g, Math.min(f, S));
  }
  const x = Math.min(e, g + 10), A = Math.min(o, 5 + u * i * r + 4);
  return { x: t.textXAlign === "left" ? t.x : t.textXAlign === "right" ? t.x + e - x : t.x + (e - x) / 2, y: t.y, width: x, height: A };
}
const xt = (t) => {
  const n = t && (t.title || (t.textYAlign === "top" ? St(t) : null));
  return n && n.width > 0 && n.height > 0 ? { x: n.x, y: n.y, width: n.width, height: n.height, band: !0 } : null;
};
function rt(t, n, e) {
  if (Math.abs(t[1] - n[1]) < 1e-6) {
    const o = Math.min(Math.max(t[0], n[0]), e.x + e.width) - Math.max(Math.min(t[0], n[0]), e.x);
    return o > 0 ? (Math.abs(t[1] - e.y) < T ? o : 0) + (Math.abs(t[1] - e.y - e.height) < T ? o : 0) : 0;
  }
  if (Math.abs(t[0] - n[0]) < 1e-6) {
    const o = Math.min(Math.max(t[1], n[1]), e.y + e.height) - Math.max(Math.min(t[1], n[1]), e.y);
    return o > 0 ? (Math.abs(t[0] - e.x) < T ? o : 0) + (Math.abs(t[0] - e.x - e.width) < T ? o : 0) : 0;
  }
  return 0;
}
function ct(t, n) {
  let e = 0;
  for (let o = 0; o + 1 < t.length; o++) e += rt(t[o], t[o + 1], n);
  return e > jt;
}
function et(t, n, e = 2) {
  for (let o = 0; o + 1 < t.length; o++) if (wt(t[o], t[o + 1], n, e)) return !0;
  return !1;
}
function Tt(t, n, e) {
  const o = kt(t, n, e), i = Ot(n, e), r = t.filter(o);
  for (const f of t) {
    const a = xt(f);
    a && i(a) && r.push(a);
  }
  return r;
}
function Ot(t, n) {
  return (e) => !_(e, t) && !_(e, n);
}
function vt(t, n, e) {
  const o = [...t, n, e], i = t.filter((r) => r && r !== n && r !== e && r.width > 0 && r.height > 0 && o.some((f) => V(r, f)));
  for (const r of [n, e]) t.some((f) => f && V(r, f)) && i.push(r);
  return i;
}
function kt(t, n, e) {
  const o = [...t, n, e];
  return (i) => !!i && i.width > 0 && i.height > 0 && !_(i, n) && !_(i, e) && !o.some((r) => V(i, r));
}
function Ht(t) {
  const n = Math.min(...t.map((o) => o.x)), e = Math.min(...t.map((o) => o.y));
  return { x: n, y: e, width: Math.max(...t.map((o) => o.x + o.width)) - n, height: Math.max(...t.map((o) => o.y + o.height)) - e };
}
const Q = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, dt = (t) => t[0] > 0 ? 0 : t[0] < 0 ? 1 : t[1] > 0 ? 2 : 3, lt = (t) => t ^ 1;
function Z(t, n) {
  const e = { left: Math.abs(n[0] - t.x), right: Math.abs(t.x + t.width - n[0]), top: Math.abs(n[1] - t.y), bottom: Math.abs(t.y + t.height - n[1]) };
  return Object.keys(e).reduce((o, i) => e[i] < e[o] ? i : o);
}
function ft(t, n) {
  const e = Z(t, n), o = e === "left" || e === "right" ? [n[1] - t.y, t.y + t.height - n[1]] : [n[0] - t.x, t.x + t.width - n[0]], i = e === "left" || e === "right" ? t.height : t.width;
  return Math.min(...o) < Math.min(12, i / 4);
}
const gt = (t, n) => n === "left" ? [t.x, t.y + t.height / 2] : n === "right" ? [t.x + t.width, t.y + t.height / 2] : n === "top" ? [t.x + t.width / 2, t.y] : [t.x + t.width / 2, t.y + t.height];
function Nt(t, n, e, o) {
  return n === "left" ? [t.x - o, e[1]] : n === "right" ? [t.x + t.width + o, e[1]] : n === "top" ? [e[0], t.y - o] : [e[0], t.y + t.height + o];
}
function at(t) {
  const n = [];
  for (const e of t) {
    const o = n[n.length - 1];
    if (!(o && Math.abs(o[0] - e[0]) < 1e-6 && Math.abs(o[1] - e[1]) < 1e-6)) {
      if (n.length >= 2) {
        const i = n[n.length - 2], r = o;
        (Math.abs(i[0] - r[0]) < 1e-6 && Math.abs(r[0] - e[0]) < 1e-6 || Math.abs(i[1] - r[1]) < 1e-6 && Math.abs(r[1] - e[1]) < 1e-6) && n.pop();
      }
      n.push(e);
    }
  }
  return n;
}
function Bt() {
  const t = [];
  return {
    get size() {
      return t.length;
    },
    push(n, e) {
      t.push([n, e]);
      let o = t.length - 1;
      for (; o > 0; ) {
        const i = o - 1 >> 1;
        if (t[i][0] < t[o][0] || t[i][0] === t[o][0] && t[i][1] <= t[o][1]) break;
        [t[i], t[o]] = [t[o], t[i]], o = i;
      }
    },
    pop() {
      const n = t[0], e = t.pop();
      if (t.length) {
        t[0] = e;
        let o = 0;
        for (; ; ) {
          const i = 2 * o + 1, r = i + 1;
          let f = o;
          const a = (u, g) => t[u][0] < t[g][0] || t[u][0] === t[g][0] && t[u][1] < t[g][1];
          if (i < t.length && a(i, f) && (f = i), r < t.length && a(r, f) && (f = r), f === o) break;
          [t[f], t[o]] = [t[o], t[f]], o = f;
        }
      }
      return n;
    }
  };
}
const mt = (t) => [...new Set(t)].sort((n, e) => n - e), yt = (t) => {
  const n = [];
  for (let e = 0; e < t.length; e++)
    n.push(t[e]), e + 1 < t.length && n.push((t[e] + t[e + 1]) / 2);
  return n;
}, U = (t, n) => {
  let e = 0, o = t.length;
  for (; e < o; ) {
    const i = e + o >> 1;
    t[i] < n ? e = i + 1 : o = i;
  }
  return e;
};
function It({ source: t, target: n, start: e, end: o, obstacles: i, frames: r = [], startPinned: f = !1, endPinned: a = !1, margin: u = G.margin, bend: g = G.bend }) {
  let x = i || [];
  if (x.length > G.maxObstacles) {
    const s = (e[0] + o[0]) / 2, d = (e[1] + o[1]) / 2, y = (w) => Math.hypot(w.x + w.width / 2 - s, w.y + w.height / 2 - d);
    x = [...x].sort((w, M) => y(w) - y(M)).slice(0, G.maxObstacles);
  }
  const A = [...x, t, n].map((s) => nt(s, u)), B = (s) => !A.some((d) => b(d, s[0], s[1])), I = (s, d, y) => {
    const w = Z(s, d), M = y || !ft(s, d) ? [{ side: w, point: d, moved: !1 }] : [{ side: w, point: gt(s, w), moved: !0 }];
    if (!y) for (const h of Object.keys(Q)) h !== w && M.push({ side: h, point: gt(s, h), moved: !0 });
    return M.map((h) => ({ ...h, stub: Nt(s, h.side, h.point, u) })).filter((h) => B(h.stub) && !x.some((c) => wt(h.point, h.stub, nt(c, u), 0.5)));
  }, S = I(t, e, f), C = I(n, o, a);
  if (!S.length || !C.length) return null;
  const z = (r || []).filter((s) => s && s.width > 0 && s.height > 0), O = yt(mt([...A.flatMap((s) => [s.x, s.x + s.width]), ...z.flatMap((s) => [s.x - tt, s.x + s.width + tt]), ...S.map((s) => s.stub[0]), ...C.map((s) => s.stub[0])])), k = yt(mt([...A.flatMap((s) => [s.y, s.y + s.height]), ...z.flatMap((s) => [s.y - tt, s.y + s.height + tt]), ...S.map((s) => s.stub[1]), ...C.map((s) => s.stub[1])])), H = O.length, N = k.length, j = (s, d) => d * H + s, $ = new Uint8Array(H * N), D = new Uint8Array(H * N), R = new Uint8Array(H * N);
  for (const s of A) {
    const d = U(O, s.x), y = U(O, s.x + s.width), w = U(k, s.y), M = U(k, s.y + s.height);
    for (let h = w; h <= M && h < N; h++)
      for (let c = d; c <= y && c < H; c++)
        b(s, O[c], k[h]) && ($[j(c, h)] = 1), c + 1 < H && b(s, (O[c] + O[c + 1]) / 2, k[h]) && (D[j(c, h)] = 1), h + 1 < N && b(s, O[c], (k[h] + k[h + 1]) / 2) && (R[j(c, h)] = 1);
  }
  const v = z.length ? new Float64Array(H * N) : null, F = z.length ? new Float64Array(H * N) : null;
  for (const s of z) {
    const d = Math.max(0, U(O, s.x) - 1), y = Math.min(H - 1, U(O, s.x + s.width)), w = Math.max(0, U(k, s.y) - 1), M = Math.min(N - 1, U(k, s.y + s.height));
    for (const h of [s.y, s.y + s.height])
      for (let c = U(k, h - T); c < N && k[c] < h + T; c++)
        if (!(k[c] <= h - T))
          for (let p = d; p < y; p++) v[j(p, c)] += ut * rt([O[p], k[c]], [O[p + 1], k[c]], s);
    for (const h of [s.x, s.x + s.width])
      for (let c = U(O, h - T); c < H && O[c] < h + T; c++)
        if (!(O[c] <= h - T))
          for (let p = w; p < M; p++) F[j(c, p)] += ut * rt([O[c], k[p]], [O[c], k[p + 1]], s);
  }
  const P = (s) => {
    const d = U(O, s[0]), y = U(k, s[1]);
    return d < H && y < N && O[d] === s[0] && k[y] === s[1] ? j(d, y) : -1;
  }, Y = H * N * 4, l = new Float64Array(Y).fill(1 / 0), m = new Int32Array(Y).fill(-1), W = new Int32Array(Y).fill(-1), q = Bt();
  S.forEach((s, d) => {
    const y = P(s.stub);
    if (y < 0) return;
    const w = y * 4 + dt(Q[s.side]), M = Math.hypot(s.stub[0] - s.point[0], s.stub[1] - s.point[1]) + (s.moved ? 1 : 0);
    M < l[w] && (l[w] = M, W[w] = d, q.push(M, w));
  });
  const L = /* @__PURE__ */ new Map();
  C.forEach((s, d) => {
    const y = P(s.stub);
    y >= 0 && !L.has(y) && L.set(y, []), y >= 0 && L.get(y).push(d);
  });
  let E = null;
  for (; q.size; ) {
    const [s, d] = q.pop();
    if (s > l[d]) continue;
    if (E && s >= E.cost) break;
    const y = d >> 2, w = d & 3;
    if (L.has(y))
      for (const c of L.get(y)) {
        const p = C[c], X = lt(dt(Q[p.side]));
        if (w === lt(X)) continue;
        const J = s + (w === X ? 0 : g) + Math.hypot(p.stub[0] - p.point[0], p.stub[1] - p.point[1]) + (p.moved ? 1 : 0);
        (!E || J < E.cost) && (E = { cost: J, state: d, end: c });
      }
    const M = y % H, h = (y - M) / H;
    for (let c = 0; c < 4; c++) {
      if (c === lt(w)) continue;
      let p = M, X = h;
      if (c === 0) {
        if (M + 1 >= H || D[j(M, h)]) continue;
        p = M + 1;
      } else if (c === 1) {
        if (M === 0 || D[j(M - 1, h)]) continue;
        p = M - 1;
      } else if (c === 2) {
        if (h + 1 >= N || R[j(M, h)]) continue;
        X = h + 1;
      } else {
        if (h === 0 || R[j(M, h - 1)]) continue;
        X = h - 1;
      }
      const J = j(p, X);
      if ($[J]) continue;
      const K = J * 4 + c, pt = v ? c === 0 ? v[j(M, h)] : c === 1 ? v[j(p, h)] : c === 2 ? F[j(M, h)] : F[j(M, X)] : 0, ht = s + Math.abs(O[p] - O[M]) + Math.abs(k[X] - k[h]) + (c === w ? 0 : g) + pt;
      ht < l[K] && (l[K] = ht, m[K] = d, W[K] = W[d], q.push(ht, K));
    }
  }
  if (!E) return null;
  const st = [];
  for (let s = E.state; s >= 0; s = m[s]) st.push([O[(s >> 2) % H], k[Math.floor((s >> 2) / H)]]);
  st.reverse();
  const ot = S[W[E.state]], it = C[E.end];
  return {
    points: at([ot.point, ...st, it.point]),
    startSide: ot.side,
    endSide: it.side,
    startMoved: ot.moved,
    endMoved: it.moved
  };
}
function Mt(t, n, e, o = !1, i = !1) {
  if (t.length < 2) return !0;
  const r = (g, x, A) => {
    const B = Z(g, x), I = Math.abs(x[1] - A[1]) < 1e-6;
    return B === "left" || B === "right" ? I : !I || Math.abs(x[0] - A[0]) < 1e-6;
  }, f = t[0], a = t[t.length - 1];
  if (!o && (!r(n, f, t[1]) || ft(n, f)) || !i && (!r(e, a, t[t.length - 2]) || ft(e, a))) return !1;
  const u = t.slice(1, -1);
  return !(u.length >= 2 && (et(u, n) || et(u, e)));
}
function zt(t, n, e, o, i = G.margin) {
  const r = Q[e], f = Q[o], a = (S, C, z) => (z[0] - S[0]) * C[0] + (z[1] - S[1]) * C[1] > 1e-6, u = r[0] === 0;
  if (u !== (f[0] === 0)) {
    const S = u ? [t[0], n[1]] : [n[0], t[1]];
    return a(t, r, S) && a(n, f, S) ? at([t, S, n]) : null;
  }
  const g = u ? 1 : 0, x = r[g], A = x !== f[g] ? (t[g] + n[g]) / 2 : x < 0 ? Math.min(t[g], n[g]) - i : Math.max(t[g], n[g]) + i, B = u ? [t[0], A] : [A, t[1]], I = u ? [n[0], A] : [A, n[1]];
  return !a(t, r, B) || !a(n, f, I) ? null : at([t, B, I, n]);
}
function Et({ source: t, target: n, start: e, end: o, c1: i, c2: r, curveRadius: f = 20, boxes: a = [], frames: u = null, startPinned: g = !1, endPinned: x = !1 }) {
  const A = At(e, o, i, r, f), B = kt(a, t, n), I = Ot(t, n), S = [];
  for (const l of a) {
    const m = xt(l);
    m && I(m) && S.push(m);
  }
  const C = [...a, t, n], z = /* @__PURE__ */ new Map(), O = (l) => (z.has(l) || z.set(l, l !== t && l !== n && l.width > 0 && l.height > 0 && C.some((m) => V(l, m))), z.get(l)), k = u ? [] : [t, n].filter((l) => a.some((m) => m && V(l, m))), H = u ? (l) => u.some((m) => ct(l, m)) : (l) => k.some((m) => ct(l, m)) || a.some((m) => m && ct(l, m) && O(m)), N = (l) => !a.some((m) => m && et(l, m) && B(m)) && !S.some((m) => et(l, m)) && !H(l);
  if (N(A) && Mt(A, t, n, g, x)) return { points: A, routed: null };
  const j = zt(e, o, Z(t, e), Z(n, o));
  if (j && N(j) && Mt(j, t, n, g, x)) return { points: j, routed: null };
  const $ = (e[0] + o[0]) / 2, D = (e[1] + o[1]) / 2, R = (l) => Math.hypot(l.x + l.width / 2 - $, l.y + l.height / 2 - D), v = [];
  for (const l of a.filter(Boolean).sort((m, W) => R(m) - R(W)))
    if (B(l) && (v.push(l), v.length >= G.maxObstacles))
      break;
  v.push(...S);
  const F = nt(Ht([t, n, ...v]), 2 * G.margin), P = u ? u.filter((l) => _(l, F)) : [...a.filter((l) => l && _(l, F) && O(l)), ...k], Y = It({ source: t, target: n, start: e, end: o, obstacles: v, frames: P, startPinned: g, endPinned: x });
  return Y ? { points: Y.points, routed: Y } : { points: A, routed: null };
}
export {
  T as HUG,
  G as ORTHO,
  Tt as blockingBoxes,
  At as defaultOrthogonal,
  vt as framesOf,
  Mt as hugsNoEnd,
  ft as nearCorner,
  Ct as onOrthoRouteReady,
  Et as orthogonalPoints,
  et as pathThrough,
  It as routeAround,
  ct as runsAlong,
  Z as sideOf,
  zt as squareFromSides,
  St as titleBandOf
};
