import { O as Q, d as Et } from "./canvas-canvas-BQ9ldImn.mjs";
function Jt(t) {
}
const rt = (t, n) => ({ x: t.x - n, y: t.y - n, width: t.width + 2 * n, height: t.height + 2 * n }), P = (t, n) => t.x < n.x + n.width && n.x < t.x + t.width && t.y < n.y + n.height && n.y < t.y + t.height, ot = (t, n) => t !== n && !t.band && !n.band && !(t.group && t.group === n.group && !n.linked) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height, ct = (t, n, e) => n > t.x + 1e-6 && n < t.x + t.width - 1e-6 && e > t.y + 1e-6 && e < t.y + t.height - 1e-6;
function Bt(t, n, e, o) {
  const i = rt(e, -o);
  if (i.width <= 0 || i.height <= 0) return !1;
  const h = n[0] - t[0], a = n[1] - t[1];
  let l = 0, r = 1;
  const y = [[-h, t[0] - i.x], [h, i.x + i.width - t[0]], [-a, t[1] - i.y], [a, i.y + i.height - t[1]]];
  for (const [x, A] of y)
    if (x === 0) {
      if (A <= 0) return !1;
    } else {
      const j = A / x;
      if (x < 0 ? l = Math.max(l, j) : r = Math.min(r, j), l >= r) return !1;
    }
  return r - l > 1e-6;
}
const X = 28, lt = X + 12, pt = 3, Xt = 24;
function Yt(t) {
  if (!t || t.textYAlign !== "top") return null;
  const n = String(t.text ?? "").trim(), e = Number(t.width), o = Number(t.height);
  if (!n || !(e > 0) || !(o > 0)) return null;
  const i = Number(t.fontSize) > 0 ? Number(t.fontSize) : 14, h = Number(t.lineHeight) >= 0.8 && Number(t.lineHeight) <= 3 ? Number(t.lineHeight) : 1.3, a = Math.max(i, e - 10), l = i * 0.6;
  let r = 0, y = 0;
  for (const B of n.split(`
`)) {
    const N = B.trim().length * l;
    r += Math.max(1, Math.ceil(N / a)), y = Math.max(y, Math.min(a, N));
  }
  const x = Math.min(e, y + 10), A = Math.min(o, 5 + r * i * h + 4);
  return { x: t.textXAlign === "left" ? t.x : t.textXAlign === "right" ? t.x + e - x : t.x + (e - x) / 2, y: t.y, width: x, height: A };
}
const vt = (t) => {
  const n = t && (t.title || (t.textYAlign === "top" ? Yt(t) : null));
  return n && n.width > 0 && n.height > 0 ? { x: n.x, y: n.y, width: n.width, height: n.height, band: !0 } : null;
};
function wt(t, n, e) {
  if (Math.abs(t[1] - n[1]) < 1e-6) {
    const o = Math.min(Math.max(t[0], n[0]), e.x + e.width) - Math.max(Math.min(t[0], n[0]), e.x);
    return o > 0 ? (Math.abs(t[1] - e.y) < X ? o : 0) + (Math.abs(t[1] - e.y - e.height) < X ? o : 0) : 0;
  }
  if (Math.abs(t[0] - n[0]) < 1e-6) {
    const o = Math.min(Math.max(t[1], n[1]), e.y + e.height) - Math.max(Math.min(t[1], n[1]), e.y);
    return o > 0 ? (Math.abs(t[0] - e.x) < X ? o : 0) + (Math.abs(t[0] - e.x - e.width) < X ? o : 0) : 0;
  }
  return 0;
}
function yt(t, n) {
  let e = 0;
  for (let o = 0; o + 1 < t.length; o++) e += wt(t[o], t[o + 1], n);
  return e > Xt;
}
function ft(t, n, e = 2) {
  for (let o = 0; o + 1 < t.length; o++) if (Bt(t[o], t[o + 1], n, e)) return !0;
  return !1;
}
function Kt(t, n, e) {
  const o = zt(t, n, e), i = Ct(n, e), h = t.filter(o);
  for (const a of t) {
    const l = vt(a);
    l && i(l) && h.push(l);
  }
  return h;
}
function Ct(t, n) {
  return (e) => !P(e, t) && !P(e, n);
}
function Qt(t, n, e) {
  const o = [...t, n, e], i = t.filter((h) => h && h !== n && h !== e && h.width > 0 && h.height > 0 && o.some((a) => ot(h, a)));
  for (const h of [n, e]) t.some((a) => a && ot(h, a)) && i.push(h);
  return i;
}
function zt(t, n, e) {
  const o = [...t, n, e];
  return (i) => !!i && i.width > 0 && i.height > 0 && !P(i, n) && !P(i, e) && !o.some((h) => ot(i, h));
}
function Gt(t) {
  const n = Math.min(...t.map((o) => o.x)), e = Math.min(...t.map((o) => o.y));
  return { x: n, y: e, width: Math.max(...t.map((o) => o.x + o.width)) - n, height: Math.max(...t.map((o) => o.y + o.height)) - e };
}
const st = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, jt = (t) => t[0] > 0 ? 0 : t[0] < 0 ? 1 : t[1] > 0 ? 2 : 3, Mt = (t) => t ^ 1;
function it(t, n) {
  const e = { left: Math.abs(n[0] - t.x), right: Math.abs(t.x + t.width - n[0]), top: Math.abs(n[1] - t.y), bottom: Math.abs(t.y + t.height - n[1]) };
  return Object.keys(e).reduce((o, i) => e[i] < e[o] ? i : o);
}
function xt(t, n) {
  const e = it(t, n), o = e === "left" || e === "right" ? [n[1] - t.y, t.y + t.height - n[1]] : [n[0] - t.x, t.x + t.width - n[0]], i = e === "left" || e === "right" ? t.height : t.width;
  return Math.min(...o) < Math.min(12, i / 4);
}
const It = (t, n) => n === "left" ? [t.x, t.y + t.height / 2] : n === "right" ? [t.x + t.width, t.y + t.height / 2] : n === "top" ? [t.x + t.width / 2, t.y] : [t.x + t.width / 2, t.y + t.height];
function Rt(t, n, e, o) {
  return n === "left" ? [t.x - o, e[1]] : n === "right" ? [t.x + t.width + o, e[1]] : n === "top" ? [e[0], t.y - o] : [e[0], t.y + t.height + o];
}
function Ot(t) {
  const n = [];
  for (const e of t) {
    const o = n[n.length - 1];
    if (!(o && Math.abs(o[0] - e[0]) < 1e-6 && Math.abs(o[1] - e[1]) < 1e-6)) {
      if (n.length >= 2) {
        const i = n[n.length - 2], h = o;
        (Math.abs(i[0] - h[0]) < 1e-6 && Math.abs(h[0] - e[0]) < 1e-6 || Math.abs(i[1] - h[1]) < 1e-6 && Math.abs(h[1] - e[1]) < 1e-6) && n.pop();
      }
      n.push(e);
    }
  }
  return n;
}
function Wt() {
  let t = new Float64Array(256), n = new Int32Array(256), e = 0;
  const o = (i, h) => t[i] < t[h] || t[i] === t[h] && n[i] < n[h];
  return {
    get size() {
      return e;
    },
    push(i, h) {
      if (e === t.length) {
        const l = new Float64Array(e * 2);
        l.set(t), t = l;
        const r = new Int32Array(e * 2);
        r.set(n), n = r;
      }
      let a = e++;
      for (; a > 0; ) {
        const l = a - 1 >> 1;
        if (t[l] < i || t[l] === i && n[l] <= h) break;
        t[a] = t[l], n[a] = n[l], a = l;
      }
      t[a] = i, n[a] = h;
    },
    pop() {
      const i = n[0];
      if (this.lastCost = t[0], e--, e > 0) {
        t[0] = t[e], n[0] = n[e];
        let h = 0;
        for (; ; ) {
          const a = 2 * h + 1, l = a + 1;
          let r = h;
          if (a < e && o(a, r) && (r = a), l < e && o(l, r) && (r = l), r === h) break;
          const y = t[r], x = n[r];
          t[r] = t[h], n[r] = n[h], t[h] = y, n[h] = x, h = r;
        }
      }
      return i;
    },
    lastCost: 0
  };
}
const St = (t) => [...new Set(t)].sort((n, e) => n - e), Ht = (t) => {
  const n = [];
  for (let e = 0; e < t.length; e++)
    n.push(t[e]), e + 1 < t.length && n.push((t[e] + t[e + 1]) / 2);
  return n;
}, E = (t, n) => {
  let e = 0, o = t.length;
  for (; e < o; ) {
    const i = e + o >> 1;
    t[i] < n ? e = i + 1 : o = i;
  }
  return e;
};
function _t({ source: t, target: n, start: e, end: o, obstacles: i, frames: h = [], startPinned: a = !1, endPinned: l = !1, margin: r = Q.margin, bend: y = Q.bend, exhaustive: x = !1, stats: A = null }) {
  let j = i || [];
  if (j.length > Q.maxObstacles) {
    const s = (e[0] + o[0]) / 2, m = (e[1] + o[1]) / 2, g = (w) => Math.hypot(w.x + w.width / 2 - s, w.y + w.height / 2 - m);
    j = [...j].sort((w, S) => g(w) - g(S)).slice(0, Q.maxObstacles);
  }
  const B = [...j, t, n].map((s) => rt(s, r)), N = (s) => !B.some((m) => ct(m, s[0], s[1])), D = (s, m, g) => {
    const w = it(s, m), S = g || !xt(s, m) ? [{ side: w, point: m, moved: !1 }] : [{ side: w, point: It(s, w), moved: !0 }];
    if (!g) for (const c of Object.keys(st)) c !== w && S.push({ side: c, point: It(s, c), moved: !0 });
    return S.map((c) => ({ ...c, stub: Rt(s, c.side, c.point, r) })).filter((c) => N(c.stub) && !j.some((u) => Bt(c.point, c.stub, rt(u, r), 0.5)));
  }, U = D(t, e, a), F = D(n, o, l);
  if (!U.length || !F.length) return null;
  const W = (h || []).filter((s) => s && s.width > 0 && s.height > 0), O = Ht(St([...B.flatMap((s) => [s.x, s.x + s.width]), ...W.flatMap((s) => [s.x - lt, s.x + s.width + lt]), ...U.map((s) => s.stub[0]), ...F.map((s) => s.stub[0])])), M = Ht(St([...B.flatMap((s) => [s.y, s.y + s.height]), ...W.flatMap((s) => [s.y - lt, s.y + s.height + lt]), ...U.map((s) => s.stub[1]), ...F.map((s) => s.stub[1])])), k = O.length, H = M.length, I = (s, m) => m * k + s, q = new Uint8Array(k * H), G = new Uint8Array(k * H), V = new Uint8Array(k * H);
  for (const s of B) {
    const m = E(O, s.x), g = E(O, s.x + s.width), w = E(M, s.y), S = E(M, s.y + s.height);
    for (let c = w; c <= S && c < H; c++)
      for (let u = m; u <= g && u < k; u++)
        ct(s, O[u], M[c]) && (q[I(u, c)] = 1), u + 1 < k && ct(s, (O[u] + O[u + 1]) / 2, M[c]) && (G[I(u, c)] = 1), c + 1 < H && ct(s, O[u], (M[c] + M[c + 1]) / 2) && (V[I(u, c)] = 1);
  }
  const Z = W.length ? new Float64Array(k * H) : null, L = W.length ? new Float64Array(k * H) : null;
  for (const s of W) {
    const m = Math.max(0, E(O, s.x) - 1), g = Math.min(k - 1, E(O, s.x + s.width)), w = Math.max(0, E(M, s.y) - 1), S = Math.min(H - 1, E(M, s.y + s.height));
    for (const c of [s.y, s.y + s.height])
      for (let u = E(M, c - X); u < H && M[u] < c + X; u++)
        if (!(M[u] <= c - X))
          for (let p = m; p < g; p++) Z[I(p, u)] += pt * wt([O[p], M[u]], [O[p + 1], M[u]], s);
    for (const c of [s.x, s.x + s.width])
      for (let u = E(O, c - X); u < k && O[u] < c + X; u++)
        if (!(O[u] <= c - X))
          for (let p = w; p < S; p++) L[I(u, p)] += pt * wt([O[u], M[p]], [O[u], M[p + 1]], s);
  }
  const f = (s) => {
    const m = E(O, s[0]), g = E(M, s[1]);
    return m < k && g < H && O[m] === s[0] && M[g] === s[1] ? I(m, g) : -1;
  }, d = /* @__PURE__ */ new Map();
  if (F.forEach((s, m) => {
    const g = f(s.stub);
    g >= 0 && !d.has(g) && d.set(g, []), g >= 0 && d.get(g).push(m);
  }), !d.size)
    return A && (A.visited = 0), null;
  const $ = k * H * 4, Ut = F.map((s) => Math.hypot(s.stub[0] - s.point[0], s.stub[1] - s.point[1]) + (s.moved ? 1 : 0)), Ft = [...d.values()].flat(), b = new Float64Array(k * H);
  for (let s = 0; s < H; s++)
    for (let m = 0; m < k; m++) {
      let g = 1 / 0;
      for (const w of Ft) {
        const S = Math.abs(O[m] - F[w].stub[0]) + Math.abs(M[s] - F[w].stub[1]) + Ut[w];
        S < g && (g = S);
      }
      b[I(m, s)] = g;
    }
  let kt = 0;
  const J = new Float64Array($), at = new Int32Array($), tt = new Int32Array($), At = (s, m) => {
    J.fill(1 / 0), at.fill(-1), tt.fill(-1);
    const g = s ? new Uint8Array($) : null, w = Wt();
    U.forEach((c, u) => {
      const p = f(c.stub);
      if (p < 0) return;
      const R = p * 4 + jt(st[c.side]), Y = Math.hypot(c.stub[0] - c.point[0], c.stub[1] - c.point[1]) + (c.moved ? 1 : 0);
      Y + b[p] > m || Y < J[R] && (J[R] = Y, tt[R] = u, w.push(s ? Y + b[p] : Y, R));
    });
    let S = null;
    for (; w.size; ) {
      const c = w.pop(), u = w.lastCost;
      if (s) {
        if (g[c]) continue;
        g[c] = 1;
      } else if (u > J[c]) continue;
      if (S && u >= S.cost) break;
      kt++;
      const p = J[c], R = c >> 2, Y = c & 3;
      if (d.has(R))
        for (const C of d.get(R)) {
          const T = F[C], _ = Mt(jt(st[T.side]));
          if (Y === Mt(_)) continue;
          const K = p + (Y === _ ? 0 : y) + Math.hypot(T.stub[0] - T.point[0], T.stub[1] - T.point[1]) + (T.moved ? 1 : 0);
          (!S || K < S.cost) && (S = { cost: K, state: c, end: C });
        }
      const v = R % k, z = (R - v) / k;
      for (let C = 0; C < 4; C++) {
        if (C === Mt(Y)) continue;
        let T = v, _ = z;
        if (C === 0) {
          if (v + 1 >= k || G[I(v, z)]) continue;
          T = v + 1;
        } else if (C === 1) {
          if (v === 0 || G[I(v - 1, z)]) continue;
          T = v - 1;
        } else if (C === 2) {
          if (z + 1 >= H || V[I(v, z)]) continue;
          _ = z + 1;
        } else {
          if (z === 0 || V[I(v, z - 1)]) continue;
          _ = z - 1;
        }
        const K = I(T, _);
        if (q[K]) continue;
        const nt = K * 4 + C, Tt = Z ? C === 0 ? Z[I(v, z)] : C === 1 ? Z[I(T, z)] : C === 2 ? L[I(v, z)] : L[I(v, _)] : 0, et = p + Math.abs(O[T] - O[v]) + Math.abs(M[_] - M[z]) + (C === Y ? 0 : y) + Tt;
        et + b[K] > m || et < J[nt] && (J[nt] = et, at[nt] = c, tt[nt] = tt[c], w.push(s ? et + b[K] : et, nt));
      }
    }
    return S;
  }, ut = x ? null : At(!0, 1 / 0), ht = x || ut ? At(!1, x ? 1 / 0 : ut.cost + 1e-6 * (1 + Math.abs(ut.cost))) : null;
  if (A && (A.visited = kt), !ht) return null;
  const dt = [];
  for (let s = ht.state; s >= 0; s = at[s]) dt.push([O[(s >> 2) % k], M[Math.floor((s >> 2) / k)]]);
  dt.reverse();
  const mt = U[tt[ht.state]], gt = F[ht.end];
  return {
    points: Ot([mt.point, ...dt, gt.point]),
    startSide: mt.side,
    endSide: gt.side,
    startMoved: mt.moved,
    endMoved: gt.moved
  };
}
function Nt(t, n, e, o = !1, i = !1) {
  if (t.length < 2) return !0;
  const h = (y, x, A) => {
    const j = it(y, x), B = Math.abs(x[1] - A[1]) < 1e-6;
    return j === "left" || j === "right" ? B : !B || Math.abs(x[0] - A[0]) < 1e-6;
  }, a = t[0], l = t[t.length - 1];
  if (!o && (!h(n, a, t[1]) || xt(n, a)) || !i && (!h(e, l, t[t.length - 2]) || xt(e, l))) return !1;
  const r = t.slice(1, -1);
  return !(r.length >= 2 && (ft(r, n) || ft(r, e)));
}
function Dt(t, n, e, o, i = Q.margin) {
  const h = st[e], a = st[o], l = (N, D, U) => (U[0] - N[0]) * D[0] + (U[1] - N[1]) * D[1] > 1e-6, r = h[0] === 0;
  if (r !== (a[0] === 0)) {
    const N = r ? [t[0], n[1]] : [n[0], t[1]];
    return l(t, h, N) && l(n, a, N) ? Ot([t, N, n]) : null;
  }
  const y = r ? 1 : 0, x = h[y], A = x !== a[y] ? (t[y] + n[y]) / 2 : x < 0 ? Math.min(t[y], n[y]) - i : Math.max(t[y], n[y]) + i, j = r ? [t[0], A] : [A, t[1]], B = r ? [n[0], A] : [A, n[1]];
  return !l(t, h, j) || !l(n, a, B) ? null : Ot([t, j, B, n]);
}
function Vt({ source: t, target: n, start: e, end: o, c1: i, c2: h, curveRadius: a = 20, boxes: l = [], frames: r = null, startPinned: y = !1, endPinned: x = !1 }) {
  const A = Et(e, o, i, h, a), j = zt(l, t, n), B = Ct(t, n), N = [];
  for (const f of l) {
    const d = vt(f);
    d && B(d) && N.push(d);
  }
  const D = [...l, t, n], U = /* @__PURE__ */ new Map(), F = (f) => (U.has(f) || U.set(f, f !== t && f !== n && f.width > 0 && f.height > 0 && D.some((d) => ot(f, d))), U.get(f)), W = r ? [] : [t, n].filter((f) => l.some((d) => d && ot(f, d))), O = r ? (f) => r.some((d) => yt(f, d)) : (f) => W.some((d) => yt(f, d)) || l.some((d) => d && yt(f, d) && F(d)), M = (f) => !l.some((d) => d && ft(f, d) && j(d)) && !N.some((d) => ft(f, d)) && !O(f);
  if (M(A) && Nt(A, t, n, y, x)) return { points: A, routed: null };
  const k = Dt(e, o, it(t, e), it(n, o));
  if (k && M(k) && Nt(k, t, n, y, x)) return { points: k, routed: null };
  const H = (e[0] + o[0]) / 2, I = (e[1] + o[1]) / 2, q = (f) => Math.hypot(f.x + f.width / 2 - H, f.y + f.height / 2 - I), G = [];
  for (const f of l.filter(Boolean).sort((d, $) => q(d) - q($)))
    if (j(f) && (G.push(f), G.length >= Q.maxObstacles))
      break;
  G.push(...N);
  const V = rt(Gt([t, n, ...G]), 2 * Q.margin), Z = r ? r.filter((f) => P(f, V)) : [...l.filter((f) => f && P(f, V) && F(f)), ...W], L = _t({ source: t, target: n, start: e, end: o, obstacles: G, frames: Z, startPinned: y, endPinned: x });
  return L ? { points: L.points, routed: L } : { points: A, routed: null };
}
export {
  X as HUG,
  Q as ORTHO,
  Kt as blockingBoxes,
  Et as defaultOrthogonal,
  Qt as framesOf,
  Nt as hugsNoEnd,
  xt as nearCorner,
  Jt as onOrthoRouteReady,
  Vt as orthogonalPoints,
  ft as pathThrough,
  _t as routeAround,
  yt as runsAlong,
  it as sideOf,
  Dt as squareFromSides,
  Yt as titleBandOf
};
