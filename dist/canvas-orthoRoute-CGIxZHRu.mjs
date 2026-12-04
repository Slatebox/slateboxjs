import { O as T, d as lt } from "./canvas-canvas-D_cAe69p.mjs";
function wt(t) {
}
const _ = (t, n) => ({ x: t.x - n, y: t.y - n, width: t.width + 2 * n, height: t.height + 2 * n }), et = (t, n) => t.x < n.x + n.width && n.x < t.x + t.width && t.y < n.y + n.height && n.y < t.y + t.height, ut = (t, n) => t !== n && !(t.group && t.group === n.group && !n.linked) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height, Y = (t, n, e) => n > t.x + 1e-6 && n < t.x + t.width - 1e-6 && e > t.y + 1e-6 && e < t.y + t.height - 1e-6;
function rt(t, n, e, o) {
  const i = _(e, -o);
  if (i.width <= 0 || i.height <= 0) return !1;
  const f = n[0] - t[0], d = n[1] - t[1];
  let g = 0, l = 1;
  const h = [[-f, t[0] - i.x], [f, i.x + i.width - t[0]], [-d, t[1] - i.y], [d, i.y + i.height - t[1]]];
  for (const [w, v] of h)
    if (w === 0) {
      if (v <= 0) return !1;
    } else {
      const I = v / w;
      if (w < 0 ? g = Math.max(g, I) : l = Math.min(l, I), g >= l) return !1;
    }
  return l - g > 1e-6;
}
function $(t, n, e = 2) {
  for (let o = 0; o + 1 < t.length; o++) if (rt(t[o], t[o + 1], n, e)) return !0;
  return !1;
}
function Mt(t, n, e) {
  const o = ft(t, n, e);
  return t.filter(o);
}
function ft(t, n, e) {
  const o = [...t, n, e];
  return (i) => !!i && i.width > 0 && i.height > 0 && !et(i, n) && !et(i, e) && !o.some((f) => ut(i, f));
}
const C = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, st = (t) => t[0] > 0 ? 0 : t[0] < 0 ? 1 : t[1] > 0 ? 2 : 3, Z = (t) => t ^ 1;
function D(t, n) {
  const e = { left: Math.abs(n[0] - t.x), right: Math.abs(t.x + t.width - n[0]), top: Math.abs(n[1] - t.y), bottom: Math.abs(t.y + t.height - n[1]) };
  return Object.keys(e).reduce((o, i) => e[i] < e[o] ? i : o);
}
function P(t, n) {
  const e = D(t, n), o = e === "left" || e === "right" ? [n[1] - t.y, t.y + t.height - n[1]] : [n[0] - t.x, t.x + t.width - n[0]], i = e === "left" || e === "right" ? t.height : t.width;
  return Math.min(...o) < Math.min(12, i / 4);
}
const ot = (t, n) => n === "left" ? [t.x, t.y + t.height / 2] : n === "right" ? [t.x + t.width, t.y + t.height / 2] : n === "top" ? [t.x + t.width / 2, t.y] : [t.x + t.width / 2, t.y + t.height];
function at(t, n, e, o) {
  return n === "left" ? [t.x - o, e[1]] : n === "right" ? [t.x + t.width + o, e[1]] : n === "top" ? [e[0], t.y - o] : [e[0], t.y + t.height + o];
}
function b(t) {
  const n = [];
  for (const e of t) {
    const o = n[n.length - 1];
    if (!(o && Math.abs(o[0] - e[0]) < 1e-6 && Math.abs(o[1] - e[1]) < 1e-6)) {
      if (n.length >= 2) {
        const i = n[n.length - 2], f = o;
        (Math.abs(i[0] - f[0]) < 1e-6 && Math.abs(f[0] - e[0]) < 1e-6 || Math.abs(i[1] - f[1]) < 1e-6 && Math.abs(f[1] - e[1]) < 1e-6) && n.pop();
      }
      n.push(e);
    }
  }
  return n;
}
function dt() {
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
          const i = 2 * o + 1, f = i + 1;
          let d = o;
          const g = (l, h) => t[l][0] < t[h][0] || t[l][0] === t[h][0] && t[l][1] < t[h][1];
          if (i < t.length && g(i, d) && (d = i), f < t.length && g(f, d) && (d = f), d === o) break;
          [t[d], t[o]] = [t[o], t[d]], o = d;
        }
      }
      return n;
    }
  };
}
const it = (t) => [...new Set(t)].sort((n, e) => n - e), ct = (t) => {
  const n = [];
  for (let e = 0; e < t.length; e++)
    n.push(t[e]), e + 1 < t.length && n.push((t[e] + t[e + 1]) / 2);
  return n;
}, R = (t, n) => {
  let e = 0, o = t.length;
  for (; e < o; ) {
    const i = e + o >> 1;
    t[i] < n ? e = i + 1 : o = i;
  }
  return e;
};
function gt({ source: t, target: n, start: e, end: o, obstacles: i, startPinned: f = !1, endPinned: d = !1, margin: g = T.margin, bend: l = T.bend }) {
  let h = i || [];
  if (h.length > T.maxObstacles) {
    const s = (e[0] + o[0]) / 2, r = (e[1] + o[1]) / 2, u = (y) => Math.hypot(y.x + y.width / 2 - s, y.y + y.height / 2 - r);
    h = [...h].sort((y, m) => u(y) - u(m)).slice(0, T.maxObstacles);
  }
  const w = [...h, t, n].map((s) => _(s, g)), v = (s) => !w.some((r) => Y(r, s[0], s[1])), I = (s, r, u) => {
    const y = D(s, r), m = u || !P(s, r) ? [{ side: y, point: r, moved: !1 }] : [{ side: y, point: ot(s, y), moved: !0 }];
    if (!u) for (const c of Object.keys(C)) c !== y && m.push({ side: c, point: ot(s, c), moved: !0 });
    return m.map((c) => ({ ...c, stub: at(s, c.side, c.point, g) })).filter((c) => v(c.stub) && !h.some((a) => rt(c.point, c.stub, _(a, g), 0.5)));
  }, j = I(t, e, f), A = I(n, o, d);
  if (!j.length || !A.length) return null;
  const O = ct(it([...w.flatMap((s) => [s.x, s.x + s.width]), ...j.map((s) => s.stub[0]), ...A.map((s) => s.stub[0])])), k = ct(it([...w.flatMap((s) => [s.y, s.y + s.height]), ...j.map((s) => s.stub[1]), ...A.map((s) => s.stub[1])])), p = O.length, S = k.length, M = (s, r) => r * p + s, x = new Uint8Array(p * S), U = new Uint8Array(p * S), G = new Uint8Array(p * S);
  for (const s of w) {
    const r = R(O, s.x), u = R(O, s.x + s.width), y = R(k, s.y), m = R(k, s.y + s.height);
    for (let c = y; c <= m && c < S; c++)
      for (let a = r; a <= u && a < p; a++)
        Y(s, O[a], k[c]) && (x[M(a, c)] = 1), a + 1 < p && Y(s, (O[a] + O[a + 1]) / 2, k[c]) && (U[M(a, c)] = 1), c + 1 < S && Y(s, O[a], (k[c] + k[c + 1]) / 2) && (G[M(a, c)] = 1);
  }
  const tt = (s) => {
    const r = R(O, s[0]), u = R(k, s[1]);
    return r < p && u < S && O[r] === s[0] && k[u] === s[1] ? M(r, u) : -1;
  }, J = p * S * 4, q = new Float64Array(J).fill(1 / 0), nt = new Int32Array(J).fill(-1), W = new Int32Array(J).fill(-1), X = dt();
  j.forEach((s, r) => {
    const u = tt(s.stub);
    if (u < 0) return;
    const y = u * 4 + st(C[s.side]), m = Math.hypot(s.stub[0] - s.point[0], s.stub[1] - s.point[1]) + (s.moved ? 1 : 0);
    m < q[y] && (q[y] = m, W[y] = r, X.push(m, y));
  });
  const F = /* @__PURE__ */ new Map();
  A.forEach((s, r) => {
    const u = tt(s.stub);
    u >= 0 && !F.has(u) && F.set(u, []), u >= 0 && F.get(u).push(r);
  });
  let E = null;
  for (; X.size; ) {
    const [s, r] = X.pop();
    if (s > q[r]) continue;
    if (E && s >= E.cost) break;
    const u = r >> 2, y = r & 3;
    if (F.has(u))
      for (const a of F.get(u)) {
        const B = A[a], z = Z(st(C[B.side]));
        if (y === Z(z)) continue;
        const H = s + (y === z ? 0 : l) + Math.hypot(B.stub[0] - B.point[0], B.stub[1] - B.point[1]) + (B.moved ? 1 : 0);
        (!E || H < E.cost) && (E = { cost: H, state: r, end: a });
      }
    const m = u % p, c = (u - m) / p;
    for (let a = 0; a < 4; a++) {
      if (a === Z(y)) continue;
      let B = m, z = c;
      if (a === 0) {
        if (m + 1 >= p || U[M(m, c)]) continue;
        B = m + 1;
      } else if (a === 1) {
        if (m === 0 || U[M(m - 1, c)]) continue;
        B = m - 1;
      } else if (a === 2) {
        if (c + 1 >= S || G[M(m, c)]) continue;
        z = c + 1;
      } else {
        if (c === 0 || G[M(m, c - 1)]) continue;
        z = c - 1;
      }
      const H = M(B, z);
      if (x[H]) continue;
      const N = H * 4 + a, V = s + Math.abs(O[B] - O[m]) + Math.abs(k[z] - k[c]) + (a === y ? 0 : l);
      V < q[N] && (q[N] = V, nt[N] = r, W[N] = W[r], X.push(V, N));
    }
  }
  if (!E) return null;
  const K = [];
  for (let s = E.state; s >= 0; s = nt[s]) K.push([O[(s >> 2) % p], k[Math.floor((s >> 2) / p)]]);
  K.reverse();
  const L = j[W[E.state]], Q = A[E.end];
  return {
    points: b([L.point, ...K, Q.point]),
    startSide: L.side,
    endSide: Q.side,
    startMoved: L.moved,
    endMoved: Q.moved
  };
}
function ht(t, n, e, o = !1, i = !1) {
  if (t.length < 2) return !0;
  const f = (h, w, v) => {
    const I = D(h, w), j = Math.abs(w[1] - v[1]) < 1e-6;
    return I === "left" || I === "right" ? j : !j || Math.abs(w[0] - v[0]) < 1e-6;
  }, d = t[0], g = t[t.length - 1];
  if (!o && (!f(n, d, t[1]) || P(n, d)) || !i && (!f(e, g, t[t.length - 2]) || P(e, g))) return !1;
  const l = t.slice(1, -1);
  return !(l.length >= 2 && ($(l, n) || $(l, e)));
}
function yt(t, n, e, o, i = T.margin) {
  const f = C[e], d = C[o], g = (A, O, k) => (k[0] - A[0]) * O[0] + (k[1] - A[1]) * O[1] > 1e-6, l = f[0] === 0;
  if (l !== (d[0] === 0)) {
    const A = l ? [t[0], n[1]] : [n[0], t[1]];
    return g(t, f, A) && g(n, d, A) ? b([t, A, n]) : null;
  }
  const h = l ? 1 : 0, w = f[h], v = w !== d[h] ? (t[h] + n[h]) / 2 : w < 0 ? Math.min(t[h], n[h]) - i : Math.max(t[h], n[h]) + i, I = l ? [t[0], v] : [v, t[1]], j = l ? [n[0], v] : [v, n[1]];
  return !g(t, f, I) || !g(n, d, j) ? null : b([t, I, j, n]);
}
function kt({ source: t, target: n, start: e, end: o, c1: i, c2: f, curveRadius: d = 20, boxes: g = [], startPinned: l = !1, endPinned: h = !1 }) {
  const w = lt(e, o, i, f, d), v = ft(g, t, n), I = (M) => !g.some((x) => x && $(M, x) && v(x));
  if (I(w) && ht(w, t, n, l, h)) return { points: w, routed: null };
  const j = yt(e, o, D(t, e), D(n, o));
  if (j && I(j) && ht(j, t, n, l, h)) return { points: j, routed: null };
  const A = (e[0] + o[0]) / 2, O = (e[1] + o[1]) / 2, k = (M) => Math.hypot(M.x + M.width / 2 - A, M.y + M.height / 2 - O), p = [];
  for (const M of g.filter(Boolean).sort((x, U) => k(x) - k(U)))
    if (v(M) && (p.push(M), p.length >= T.maxObstacles))
      break;
  const S = gt({ source: t, target: n, start: e, end: o, obstacles: p, startPinned: l, endPinned: h });
  return S ? { points: S.points, routed: S } : { points: w, routed: null };
}
export {
  T as ORTHO,
  Mt as blockingBoxes,
  lt as defaultOrthogonal,
  ht as hugsNoEnd,
  P as nearCorner,
  wt as onOrthoRouteReady,
  kt as orthogonalPoints,
  $ as pathThrough,
  gt as routeAround,
  D as sideOf,
  yt as squareFromSides
};
