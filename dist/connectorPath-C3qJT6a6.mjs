const Lt = (t, n) => !!t.groupId && n.groupId === t.groupId && !n.linked, Tt = (t, n) => t !== n && !Lt(t, n) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height;
function Ft(t) {
  for (let n = 0; n < t.length; n++) {
    let e = !1;
    for (let o = n + 1; o < t.length && !e; o++) e = Tt(t[n], t[o]);
    if (!e) return t[n];
  }
  return null;
}
function _t(t, n, e) {
  if (n.parentNode !== t) return !1;
  const o = /* @__PURE__ */ new Map();
  for (const a of e) a.element.parentNode === t && o.set(a.element, a);
  const r = [];
  for (const a of Array.from(t.children)) {
    const m = o.get(a);
    m && r.push(m);
  }
  const i = Ft(r), g = i ? r.slice(0, r.indexOf(i)) : r, l = g[g.length - 1] ?? null, h = (a) => Array.prototype.indexOf.call(t.children, a), c = h(n), f = !l || h(l.element) < c, d = !i || c < h(i.element);
  return f && d ? !1 : (i ? t.insertBefore(n, i.element) : t.insertBefore(n, l ? l.element.nextSibling : t.firstChild), !0);
}
const X = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function Bt(t, n, e, o, r = 20) {
  const i = n[0] - t[0], g = n[1] - t[1], l = t[0] < e[0], h = t[1] < e[1], c = n[0] < o[0], f = n[1] < o[1];
  if (Math.abs(i) <= X.snap && Math.abs(g) > X.snap) {
    const a = (t[0] + n[0]) / 2;
    return [[a, t[1]], [a, n[1]]];
  }
  if (Math.abs(g) <= X.snap && Math.abs(i) > X.snap) {
    const a = (t[1] + n[1]) / 2;
    return [[t[0], a], [n[0], a]];
  }
  if (Math.abs(i) > Math.abs(g)) {
    if (l === c) {
      const m = Math.max(r, Math.abs(g) / 2), w = t[1] + (g > 0 ? -m : m);
      return [[t[0], t[1]], [t[0], w], [n[0], w], [n[0], n[1]]];
    }
    const a = t[0] + i / 2;
    return [[t[0], t[1]], [a, t[1]], [a, n[1]], [n[0], n[1]]];
  }
  if (h === f) {
    const a = Math.max(r, Math.abs(i) / 2), m = t[0] + (i > 0 ? -a : a);
    return [[t[0], t[1]], [m, t[1]], [m, n[1]], [n[0], n[1]]];
  }
  const d = t[1] + g / 2;
  return [[t[0], t[1]], [t[0], d], [n[0], d], [n[0], n[1]]];
}
const ht = (t, n) => ({ x: t.x - n, y: t.y - n, width: t.width + 2 * n, height: t.height + 2 * n }), K = (t, n) => t.x < n.x + n.width && n.x < t.x + t.width && t.y < n.y + n.height && n.y < t.y + t.height, Mt = (t, n) => t !== n && !t.band && !n.band && !(t.group && t.group === n.group && !n.linked) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height, ct = (t, n, e) => n > t.x + 1e-6 && n < t.x + t.width - 1e-6 && e > t.y + 1e-6 && e < t.y + t.height - 1e-6;
function pt(t, n, e, o) {
  const r = ht(e, -o);
  if (r.width <= 0 || r.height <= 0) return !1;
  const i = n[0] - t[0], g = n[1] - t[1];
  let l = 0, h = 1;
  const c = [[-i, t[0] - r.x], [i, r.x + r.width - t[0]], [-g, t[1] - r.y], [g, r.y + r.height - t[1]]];
  for (const [f, d] of c)
    if (f === 0) {
      if (d <= 0) return !1;
    } else {
      const a = d / f;
      if (f < 0 ? l = Math.max(l, a) : h = Math.min(h, a), l >= h) return !1;
    }
  return h - l > 1e-6;
}
const P = 28, rt = P + 12, St = 3, Ut = 24;
function Et(t) {
  if (!t || t.textYAlign !== "top") return null;
  const n = String(t.text ?? "").trim(), e = Number(t.width), o = Number(t.height);
  if (!n || !(e > 0) || !(o > 0)) return null;
  const r = Number(t.fontSize) > 0 ? Number(t.fontSize) : 14, i = Number(t.lineHeight) >= 0.8 && Number(t.lineHeight) <= 3 ? Number(t.lineHeight) : 1.3, g = Math.max(r, e - 10), l = r * 0.6;
  let h = 0, c = 0;
  for (const m of n.split(`
`)) {
    const w = m.trim().length * l;
    h += Math.max(1, Math.ceil(w / g)), c = Math.max(c, Math.min(g, w));
  }
  const f = Math.min(e, c + 10), d = Math.min(o, 5 + h * r * i + 4);
  return { x: t.textXAlign === "left" ? t.x : t.textXAlign === "right" ? t.x + e - f : t.x + (e - f) / 2, y: t.y, width: f, height: d };
}
const Pt = (t) => {
  const n = t && (t.title || (t.textYAlign === "top" ? Et(t) : null));
  return n && n.width > 0 && n.height > 0 ? { x: n.x, y: n.y, width: n.width, height: n.height, band: !0 } : null;
};
function wt(t, n, e) {
  if (Math.abs(t[1] - n[1]) < 1e-6) {
    const o = Math.min(Math.max(t[0], n[0]), e.x + e.width) - Math.max(Math.min(t[0], n[0]), e.x);
    return o > 0 ? (Math.abs(t[1] - e.y) < P ? o : 0) + (Math.abs(t[1] - e.y - e.height) < P ? o : 0) : 0;
  }
  if (Math.abs(t[0] - n[0]) < 1e-6) {
    const o = Math.min(Math.max(t[1], n[1]), e.y + e.height) - Math.max(Math.min(t[1], n[1]), e.y);
    return o > 0 ? (Math.abs(t[0] - e.x) < P ? o : 0) + (Math.abs(t[0] - e.x - e.width) < P ? o : 0) : 0;
  }
  return 0;
}
function mt(t, n) {
  let e = 0;
  for (let o = 0; o + 1 < t.length; o++) e += wt(t[o], t[o + 1], n);
  return e > Ut;
}
function lt(t, n, e = 2) {
  for (let o = 0; o + 1 < t.length; o++) if (pt(t[o], t[o + 1], n, e)) return !0;
  return !1;
}
function Xt(t, n) {
  return (e) => !K(e, t) && !K(e, n);
}
function Yt(t, n, e) {
  const o = [...t, n, e];
  return (r) => !!r && r.width > 0 && r.height > 0 && !K(r, n) && !K(r, e) && !o.some((i) => Mt(r, i));
}
function Dt(t) {
  const n = Math.min(...t.map((o) => o.x)), e = Math.min(...t.map((o) => o.y));
  return { x: n, y: e, width: Math.max(...t.map((o) => o.x + o.width)) - n, height: Math.max(...t.map((o) => o.y + o.height)) - e };
}
const st = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, Ct = (t) => t[0] > 0 ? 0 : t[0] < 0 ? 1 : t[1] > 0 ? 2 : 3, yt = (t) => t ^ 1;
function ot(t, n) {
  const e = { left: Math.abs(n[0] - t.x), right: Math.abs(t.x + t.width - n[0]), top: Math.abs(n[1] - t.y), bottom: Math.abs(t.y + t.height - n[1]) };
  return Object.keys(e).reduce((o, r) => e[r] < e[o] ? r : o);
}
function xt(t, n) {
  const e = ot(t, n), o = e === "left" || e === "right" ? [n[1] - t.y, t.y + t.height - n[1]] : [n[0] - t.x, t.x + t.width - n[0]], r = e === "left" || e === "right" ? t.height : t.width;
  return Math.min(...o) < Math.min(12, r / 4);
}
const It = (t, n) => n === "left" ? [t.x, t.y + t.height / 2] : n === "right" ? [t.x + t.width, t.y + t.height / 2] : n === "top" ? [t.x + t.width / 2, t.y] : [t.x + t.width / 2, t.y + t.height];
function Gt(t, n, e, o) {
  return n === "left" ? [t.x - o, e[1]] : n === "right" ? [t.x + t.width + o, e[1]] : n === "top" ? [e[0], t.y - o] : [e[0], t.y + t.height + o];
}
function At(t) {
  const n = [];
  for (const e of t) {
    const o = n[n.length - 1];
    if (!(o && Math.abs(o[0] - e[0]) < 1e-6 && Math.abs(o[1] - e[1]) < 1e-6)) {
      if (n.length >= 2) {
        const r = n[n.length - 2], i = o;
        (Math.abs(r[0] - i[0]) < 1e-6 && Math.abs(i[0] - e[0]) < 1e-6 || Math.abs(r[1] - i[1]) < 1e-6 && Math.abs(i[1] - e[1]) < 1e-6) && n.pop();
      }
      n.push(e);
    }
  }
  return n;
}
function Rt() {
  let t = new Float64Array(256), n = new Int32Array(256), e = 0;
  const o = (r, i) => t[r] < t[i] || t[r] === t[i] && n[r] < n[i];
  return {
    get size() {
      return e;
    },
    push(r, i) {
      if (e === t.length) {
        const l = new Float64Array(e * 2);
        l.set(t), t = l;
        const h = new Int32Array(e * 2);
        h.set(n), n = h;
      }
      let g = e++;
      for (; g > 0; ) {
        const l = g - 1 >> 1;
        if (t[l] < r || t[l] === r && n[l] <= i) break;
        t[g] = t[l], n[g] = n[l], g = l;
      }
      t[g] = r, n[g] = i;
    },
    pop() {
      const r = n[0];
      if (this.lastCost = t[0], e--, e > 0) {
        t[0] = t[e], n[0] = n[e];
        let i = 0;
        for (; ; ) {
          const g = 2 * i + 1, l = g + 1;
          let h = i;
          if (g < e && o(g, h) && (h = g), l < e && o(l, h) && (h = l), h === i) break;
          const c = t[h], f = n[h];
          t[h] = t[i], n[h] = n[i], t[i] = c, n[i] = f, i = h;
        }
      }
      return r;
    },
    lastCost: 0
  };
}
const Nt = (t) => [...new Set(t)].sort((n, e) => n - e), vt = (t) => {
  const n = [];
  for (let e = 0; e < t.length; e++)
    n.push(t[e]), e + 1 < t.length && n.push((t[e] + t[e + 1]) / 2);
  return n;
}, E = (t, n) => {
  let e = 0, o = t.length;
  for (; e < o; ) {
    const r = e + o >> 1;
    t[r] < n ? e = r + 1 : o = r;
  }
  return e;
};
function Wt({ source: t, target: n, start: e, end: o, obstacles: r, frames: i = [], startPinned: g = !1, endPinned: l = !1, margin: h = X.margin, bend: c = X.bend, exhaustive: f = !1, stats: d = null }) {
  let a = r || [];
  if (a.length > X.maxObstacles) {
    const s = (e[0] + o[0]) / 2, C = (e[1] + o[1]) / 2, I = (v) => Math.hypot(v.x + v.width / 2 - s, v.y + v.height / 2 - C);
    a = [...a].sort((v, b) => I(v) - I(b)).slice(0, X.maxObstacles);
  }
  const m = [...a, t, n].map((s) => ht(s, h)), w = (s) => !m.some((C) => ct(C, s[0], s[1])), N = (s, C, I) => {
    const v = ot(s, C), b = I || !xt(s, C) ? [{ side: v, point: C, moved: !1 }] : [{ side: v, point: It(s, v), moved: !0 }];
    if (!I) for (const u of Object.keys(st)) u !== v && b.push({ side: u, point: It(s, u), moved: !0 });
    return b.map((u) => ({ ...u, stub: Gt(s, u.side, u.point, h) })).filter((u) => w(u.stub) && !a.some((M) => pt(u.point, u.stub, ht(M, h), 0.5)));
  }, S = N(t, e, g), j = N(n, o, l);
  if (!S.length || !j.length) return null;
  const H = (i || []).filter((s) => s && s.width > 0 && s.height > 0), k = vt(Nt([...m.flatMap((s) => [s.x, s.x + s.width]), ...H.flatMap((s) => [s.x - rt, s.x + s.width + rt]), ...S.map((s) => s.stub[0]), ...j.map((s) => s.stub[0])])), A = vt(Nt([...m.flatMap((s) => [s.y, s.y + s.height]), ...H.flatMap((s) => [s.y - rt, s.y + s.height + rt]), ...S.map((s) => s.stub[1]), ...j.map((s) => s.stub[1])])), O = k.length, p = A.length, B = (s, C) => C * O + s, V = new Uint8Array(O * p), D = new Uint8Array(O * p), _ = new Uint8Array(O * p);
  for (const s of m) {
    const C = E(k, s.x), I = E(k, s.x + s.width), v = E(A, s.y), b = E(A, s.y + s.height);
    for (let u = v; u <= b && u < p; u++)
      for (let M = C; M <= I && M < O; M++)
        ct(s, k[M], A[u]) && (V[B(M, u)] = 1), M + 1 < O && ct(s, (k[M] + k[M + 1]) / 2, A[u]) && (D[B(M, u)] = 1), u + 1 < p && ct(s, k[M], (A[u] + A[u + 1]) / 2) && (_[B(M, u)] = 1);
  }
  const $ = H.length ? new Float64Array(O * p) : null, W = H.length ? new Float64Array(O * p) : null;
  for (const s of H) {
    const C = Math.max(0, E(k, s.x) - 1), I = Math.min(O - 1, E(k, s.x + s.width)), v = Math.max(0, E(A, s.y) - 1), b = Math.min(p - 1, E(A, s.y + s.height));
    for (const u of [s.y, s.y + s.height])
      for (let M = E(A, u - P); M < p && A[M] < u + P; M++)
        if (!(A[M] <= u - P))
          for (let z = C; z < I; z++) $[B(z, M)] += St * wt([k[z], A[M]], [k[z + 1], A[M]], s);
    for (const u of [s.x, s.x + s.width])
      for (let M = E(k, u - P); M < O && k[M] < u + P; M++)
        if (!(k[M] <= u - P))
          for (let z = v; z < b; z++) W[B(M, z)] += St * wt([k[M], A[z]], [k[M], A[z + 1]], s);
  }
  const y = (s) => {
    const C = E(k, s[0]), I = E(A, s[1]);
    return C < O && I < p && k[C] === s[0] && A[I] === s[1] ? B(C, I) : -1;
  }, x = /* @__PURE__ */ new Map();
  if (j.forEach((s, C) => {
    const I = y(s.stub);
    I >= 0 && !x.has(I) && x.set(I, []), I >= 0 && x.get(I).push(C);
  }), !x.size)
    return d && (d.visited = 0), null;
  const J = O * p * 4, zt = j.map((s) => Math.hypot(s.stub[0] - s.point[0], s.stub[1] - s.point[1]) + (s.moved ? 1 : 0)), bt = [...x.values()].flat(), Z = new Float64Array(O * p);
  for (let s = 0; s < p; s++)
    for (let C = 0; C < O; C++) {
      let I = 1 / 0;
      for (const v of bt) {
        const b = Math.abs(k[C] - j[v].stub[0]) + Math.abs(A[s] - j[v].stub[1]) + zt[v];
        b < I && (I = b);
      }
      Z[B(C, s)] = I;
    }
  let kt = 0;
  const q = new Float64Array(J), at = new Int32Array(J), tt = new Int32Array(J), Ot = (s, C) => {
    q.fill(1 / 0), at.fill(-1), tt.fill(-1);
    const I = s ? new Uint8Array(J) : null, v = Rt();
    S.forEach((u, M) => {
      const z = y(u.stub);
      if (z < 0) return;
      const G = z * 4 + Ct(st[u.side]), Y = Math.hypot(u.stub[0] - u.point[0], u.stub[1] - u.point[1]) + (u.moved ? 1 : 0);
      Y + Z[z] > C || Y < q[G] && (q[G] = Y, tt[G] = M, v.push(s ? Y + Z[z] : Y, G));
    });
    let b = null;
    for (; v.size; ) {
      const u = v.pop(), M = v.lastCost;
      if (s) {
        if (I[u]) continue;
        I[u] = 1;
      } else if (M > q[u]) continue;
      if (b && M >= b.cost) break;
      kt++;
      const z = q[u], G = u >> 2, Y = u & 3;
      if (x.has(G))
        for (const T of x.get(G)) {
          const U = j[T], R = yt(Ct(st[U.side]));
          if (Y === yt(R)) continue;
          const Q = z + (Y === R ? 0 : c) + Math.hypot(U.stub[0] - U.point[0], U.stub[1] - U.point[1]) + (U.moved ? 1 : 0);
          (!b || Q < b.cost) && (b = { cost: Q, state: u, end: T });
        }
      const L = G % O, F = (G - L) / O;
      for (let T = 0; T < 4; T++) {
        if (T === yt(Y)) continue;
        let U = L, R = F;
        if (T === 0) {
          if (L + 1 >= O || D[B(L, F)]) continue;
          U = L + 1;
        } else if (T === 1) {
          if (L === 0 || D[B(L - 1, F)]) continue;
          U = L - 1;
        } else if (T === 2) {
          if (F + 1 >= p || _[B(L, F)]) continue;
          R = F + 1;
        } else {
          if (F === 0 || _[B(L, F - 1)]) continue;
          R = F - 1;
        }
        const Q = B(U, R);
        if (V[Q]) continue;
        const nt = Q * 4 + T, Ht = $ ? T === 0 ? $[B(L, F)] : T === 1 ? $[B(U, F)] : T === 2 ? W[B(L, F)] : W[B(L, R)] : 0, et = z + Math.abs(k[U] - k[L]) + Math.abs(A[R] - A[F]) + (T === Y ? 0 : c) + Ht;
        et + Z[Q] > C || et < q[nt] && (q[nt] = et, at[nt] = u, tt[nt] = tt[u], v.push(s ? et + Z[Q] : et, nt));
      }
    }
    return b;
  }, ft = f ? null : Ot(!0, 1 / 0), it = f || ft ? Ot(!1, f ? 1 / 0 : ft.cost + 1e-6 * (1 + Math.abs(ft.cost))) : null;
  if (d && (d.visited = kt), !it) return null;
  const ut = [];
  for (let s = it.state; s >= 0; s = at[s]) ut.push([k[(s >> 2) % O], A[Math.floor((s >> 2) / O)]]);
  ut.reverse();
  const gt = S[tt[it.state]], dt = j[it.end];
  return {
    points: At([gt.point, ...ut, dt.point]),
    startSide: gt.side,
    endSide: dt.side,
    startMoved: gt.moved,
    endMoved: dt.moved
  };
}
function jt(t, n, e, o = !1, r = !1) {
  if (t.length < 2) return !0;
  const i = (c, f, d) => {
    const a = ot(c, f), m = Math.abs(f[1] - d[1]) < 1e-6;
    return a === "left" || a === "right" ? m : !m || Math.abs(f[0] - d[0]) < 1e-6;
  }, g = t[0], l = t[t.length - 1];
  if (!o && (!i(n, g, t[1]) || xt(n, g)) || !r && (!i(e, l, t[t.length - 2]) || xt(e, l))) return !1;
  const h = t.slice(1, -1);
  return !(h.length >= 2 && (lt(h, n) || lt(h, e)));
}
function qt(t, n, e, o, r = X.margin) {
  const i = st[e], g = st[o], l = (w, N, S) => (S[0] - w[0]) * N[0] + (S[1] - w[1]) * N[1] > 1e-6, h = i[0] === 0;
  if (h !== (g[0] === 0)) {
    const w = h ? [t[0], n[1]] : [n[0], t[1]];
    return l(t, i, w) && l(n, g, w) ? At([t, w, n]) : null;
  }
  const c = h ? 1 : 0, f = i[c], d = f !== g[c] ? (t[c] + n[c]) / 2 : f < 0 ? Math.min(t[c], n[c]) - r : Math.max(t[c], n[c]) + r, a = h ? [t[0], d] : [d, t[1]], m = h ? [n[0], d] : [d, n[1]];
  return !l(t, i, a) || !l(n, g, m) ? null : At([t, a, m, n]);
}
function Qt({ source: t, target: n, start: e, end: o, c1: r, c2: i, curveRadius: g = 20, boxes: l = [], frames: h = null, startPinned: c = !1, endPinned: f = !1 }) {
  const d = Bt(e, o, r, i, g), a = Yt(l, t, n), m = Xt(t, n), w = [];
  for (const y of l) {
    const x = Pt(y);
    x && m(x) && w.push(x);
  }
  const N = [...l, t, n], S = /* @__PURE__ */ new Map(), j = (y) => (S.has(y) || S.set(y, y !== t && y !== n && y.width > 0 && y.height > 0 && N.some((x) => Mt(y, x))), S.get(y)), H = h ? [] : [t, n].filter((y) => l.some((x) => x && Mt(y, x))), k = h ? (y) => h.some((x) => mt(y, x)) : (y) => H.some((x) => mt(y, x)) || l.some((x) => x && mt(y, x) && j(x)), A = (y) => !l.some((x) => x && lt(y, x) && a(x)) && !w.some((x) => lt(y, x)) && !k(y);
  if (A(d) && jt(d, t, n, c, f)) return { points: d, routed: null };
  const O = qt(e, o, ot(t, e), ot(n, o));
  if (O && A(O) && jt(O, t, n, c, f)) return { points: O, routed: null };
  const p = (e[0] + o[0]) / 2, B = (e[1] + o[1]) / 2, V = (y) => Math.hypot(y.x + y.width / 2 - p, y.y + y.height / 2 - B), D = [];
  for (const y of l.filter(Boolean).sort((x, J) => V(x) - V(J)))
    if (a(y) && (D.push(y), D.length >= X.maxObstacles))
      break;
  D.push(...w);
  const _ = ht(Dt([t, n, ...D]), 2 * X.margin), $ = h ? h.filter((y) => K(y, _)) : [...l.filter((y) => y && K(y, _) && j(y)), ...H], W = Wt({ source: t, target: n, start: e, end: o, obstacles: D, frames: $, startPinned: c, endPinned: f });
  return W ? { points: W.points, routed: W } : { points: d, routed: null };
}
function $t(t) {
  const n = t.p1, e = t.p2, o = t.c1, r = t.c2;
  let i;
  if (t.type === "curved") {
    const h = e[0] - n[0], c = e[1] - n[1], f = Math.sqrt(h * h + c * c);
    if (f < 1)
      return [["M", n[0], n[1]], ["L", e[0], e[1]]];
    const d = (H, k, A, O) => {
      const p = Math.sqrt(H * H + k * k);
      if (p > 1e-4) return [H / p, k / p];
      const B = Math.sqrt(A * A + O * O) || 1;
      return [A / B, O / B];
    }, a = t.sourceAnchored && t.sourceNormal && t.sourceNormal() || d(n[0] - o[0], n[1] - o[1], h, c), m = t.targetAnchored && t.targetNormal && t.targetNormal() || d(e[0] - r[0], e[1] - r[1], -h, -c), w = typeof t.lineCurviness == "number" ? t.lineCurviness : 0.3, N = Math.max(20, f * (0.12 + w * 0.55)), S = [n[0] + a[0] * N, n[1] + a[1] * N], j = [e[0] + m[0] * N, e[1] + m[1] * N];
    if (t.lineCurveType === "quadratic") {
      const H = [(S[0] + j[0]) / 2, (S[1] + j[1]) / 2];
      i = [
        ["M", n[0], n[1]],
        ["Q", H[0], H[1], e[0], e[1]]
      ];
    } else
      i = [
        ["M", n[0], n[1]],
        ["C", S[0], S[1], j[0], j[1], e[0], e[1]]
      ];
  } else if (t.type === "orthogonal") {
    const h = t.obstacles;
    let c = { points: Bt(n, e, o, r, t.curveRadius), routed: null };
    h && t.sourceBox && t.targetBox && (c = Qt({
      source: t.sourceBox,
      target: t.targetBox,
      start: n,
      end: e,
      c1: o,
      c2: r,
      curveRadius: t.curveRadius,
      boxes: h,
      startPinned: !!t.startPinned,
      endPinned: !!t.endPinned
    }));
    const f = c.points.map((d) => [d[0], d[1]]);
    if (c.routed && t.settle) {
      const d = (a, m, w, N) => {
        const S = t.settle(w, N);
        if (!S || !isFinite(S[0]) || !isFinite(S[1])) return;
        const j = N === "left" || N === "right";
        f[a] = j ? [S[0], f[m][1]] : [f[m][0], S[1]];
      };
      c.routed.startMoved && f.length > 1 && d(0, 1, "source", c.routed.startSide), c.routed.endMoved && f.length > 1 && d(f.length - 1, f.length - 2, "target", c.routed.endSide);
    }
    i = f.map((d, a) => [a === 0 ? "M" : "L", d[0], d[1]]);
  } else
    i = [
      ["M", n[0], n[1]],
      ["L", e[0], e[1]]
    ];
  const g = t.markerSourceSize;
  if (g && i && i.length >= 2 && Math.hypot(e[0] - n[0], e[1] - n[1]) > g * 1.5) {
    const c = i[0], f = i[1], d = c[c.length - 2], a = c[c.length - 1];
    let m = f[1] - d, w = f[2] - a;
    const N = Math.hypot(m, w);
    N > 1e-3 && (m /= N, w /= N, c[c.length - 2] = d + m * g, c[c.length - 1] = a + w * g, (f[0] === "C" || f[0] === "Q") && (f[1] += m * g, f[2] += w * g));
  }
  const l = t.markerTargetSize;
  if (l && i && i.length >= 2 && Math.hypot(e[0] - n[0], e[1] - n[1]) > l * 1.5) {
    const c = i[i.length - 1], f = c[c.length - 2], d = c[c.length - 1];
    let a, m;
    if (c[0] === "C")
      a = c[3], m = c[4];
    else {
      const j = i[i.length - 2];
      a = j[j.length - 2], m = j[j.length - 1];
    }
    let w = f - a, N = d - m;
    const S = Math.hypot(w, N);
    S > 1e-3 && (w /= S, N /= S, c[c.length - 2] = f - w * l, c[c.length - 1] = d - N * l, c[0] === "C" && (c[3] -= w * l, c[4] -= N * l));
  }
  return i;
}
const Jt = (t) => Math.max(12, (Number(t) || 0) * 3 + 6);
export {
  $t as c,
  Ft as f,
  Jt as m,
  _t as s
};
//# sourceMappingURL=connectorPath-C3qJT6a6.mjs.map
