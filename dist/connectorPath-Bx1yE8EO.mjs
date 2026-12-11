const kt = (t, n) => !!t.groupId && n.groupId === t.groupId && !n.linked, At = (t, n) => t !== n && !kt(t, n) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height;
function St(t) {
  for (let n = 0; n < t.length; n++) {
    let e = !1;
    for (let s = n + 1; s < t.length && !e; s++) e = At(t[n], t[s]);
    if (!e) return t[n];
  }
  return null;
}
function Ut(t, n, e) {
  if (n.parentNode !== t) return !1;
  const s = /* @__PURE__ */ new Map();
  for (const l of e) l.element.parentNode === t && s.set(l.element, l);
  const h = [];
  for (const l of Array.from(t.children)) {
    const y = s.get(l);
    y && h.push(y);
  }
  const c = St(h), d = c ? h.slice(0, h.indexOf(c)) : h, m = d[d.length - 1] ?? null, a = (l) => Array.prototype.indexOf.call(t.children, l), i = a(n), r = !m || a(m.element) < i, f = !c || i < a(c.element);
  return r && f ? !1 : (c ? t.insertBefore(n, c.element) : t.insertBefore(n, m ? m.element.nextSibling : t.firstChild), !0);
}
const T = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function wt(t, n, e, s, h = 20) {
  const c = n[0] - t[0], d = n[1] - t[1], m = t[0] < e[0], a = t[1] < e[1], i = n[0] < s[0], r = n[1] < s[1];
  if (Math.abs(c) <= T.snap && Math.abs(d) > T.snap) {
    const l = (t[0] + n[0]) / 2;
    return [[l, t[1]], [l, n[1]]];
  }
  if (Math.abs(d) <= T.snap && Math.abs(c) > T.snap) {
    const l = (t[1] + n[1]) / 2;
    return [[t[0], l], [n[0], l]];
  }
  if (Math.abs(c) > Math.abs(d)) {
    if (m === i) {
      const y = Math.max(h, Math.abs(d) / 2), w = t[1] + (d > 0 ? -y : y);
      return [[t[0], t[1]], [t[0], w], [n[0], w], [n[0], n[1]]];
    }
    const l = t[0] + c / 2;
    return [[t[0], t[1]], [l, t[1]], [l, n[1]], [n[0], n[1]]];
  }
  if (a === r) {
    const l = Math.max(h, Math.abs(c) / 2), y = t[0] + (c > 0 ? -l : l);
    return [[t[0], t[1]], [y, t[1]], [y, n[1]], [n[0], n[1]]];
  }
  const f = t[1] + d / 2;
  return [[t[0], t[1]], [t[0], f], [n[0], f], [n[0], n[1]]];
}
const tt = (t, n) => ({ x: t.x - n, y: t.y - n, width: t.width + 2 * n, height: t.height + 2 * n }), W = (t, n) => t.x < n.x + n.width && n.x < t.x + t.width && t.y < n.y + n.height && n.y < t.y + t.height, rt = (t, n) => t !== n && !t.band && !n.band && !(t.group && t.group === n.group && !n.linked) && t.width * t.height > n.width * n.height && t.x <= n.x && t.y <= n.y && t.x + t.width >= n.x + n.width && t.y + t.height >= n.y + n.height, V = (t, n, e) => n > t.x + 1e-6 && n < t.x + t.width - 1e-6 && e > t.y + 1e-6 && e < t.y + t.height - 1e-6;
function xt(t, n, e, s) {
  const h = tt(e, -s);
  if (h.width <= 0 || h.height <= 0) return !1;
  const c = n[0] - t[0], d = n[1] - t[1];
  let m = 0, a = 1;
  const i = [[-c, t[0] - h.x], [c, h.x + h.width - t[0]], [-d, t[1] - h.y], [d, h.y + h.height - t[1]]];
  for (const [r, f] of i)
    if (r === 0) {
      if (f <= 0) return !1;
    } else {
      const l = f / r;
      if (r < 0 ? m = Math.max(m, l) : a = Math.min(a, l), m >= a) return !1;
    }
  return a - m > 1e-6;
}
const L = 28, Z = L + 12, ut = 3, Nt = 24;
function pt(t) {
  if (!t || t.textYAlign !== "top") return null;
  const n = String(t.text ?? "").trim(), e = Number(t.width), s = Number(t.height);
  if (!n || !(e > 0) || !(s > 0)) return null;
  const h = Number(t.fontSize) > 0 ? Number(t.fontSize) : 14, c = Number(t.lineHeight) >= 0.8 && Number(t.lineHeight) <= 3 ? Number(t.lineHeight) : 1.3, d = Math.max(h, e - 10), m = h * 0.6;
  let a = 0, i = 0;
  for (const y of n.split(`
`)) {
    const w = y.trim().length * m;
    a += Math.max(1, Math.ceil(w / d)), i = Math.max(i, Math.min(d, w));
  }
  const r = Math.min(e, i + 10), f = Math.min(s, 5 + a * h * c + 4);
  return { x: t.textXAlign === "left" ? t.x : t.textXAlign === "right" ? t.x + e - r : t.x + (e - r) / 2, y: t.y, width: r, height: f };
}
const Bt = (t) => {
  const n = t && (t.title || (t.textYAlign === "top" ? pt(t) : null));
  return n && n.width > 0 && n.height > 0 ? { x: n.x, y: n.y, width: n.width, height: n.height, band: !0 } : null;
};
function at(t, n, e) {
  if (Math.abs(t[1] - n[1]) < 1e-6) {
    const s = Math.min(Math.max(t[0], n[0]), e.x + e.width) - Math.max(Math.min(t[0], n[0]), e.x);
    return s > 0 ? (Math.abs(t[1] - e.y) < L ? s : 0) + (Math.abs(t[1] - e.y - e.height) < L ? s : 0) : 0;
  }
  if (Math.abs(t[0] - n[0]) < 1e-6) {
    const s = Math.min(Math.max(t[1], n[1]), e.y + e.height) - Math.max(Math.min(t[1], n[1]), e.y);
    return s > 0 ? (Math.abs(t[0] - e.x) < L ? s : 0) + (Math.abs(t[0] - e.x - e.width) < L ? s : 0) : 0;
  }
  return 0;
}
function ht(t, n) {
  let e = 0;
  for (let s = 0; s + 1 < t.length; s++) e += at(t[s], t[s + 1], n);
  return e > Nt;
}
function nt(t, n, e = 2) {
  for (let s = 0; s + 1 < t.length; s++) if (xt(t[s], t[s + 1], n, e)) return !0;
  return !1;
}
function Ct(t, n) {
  return (e) => !W(e, t) && !W(e, n);
}
function jt(t, n, e) {
  const s = [...t, n, e];
  return (h) => !!h && h.width > 0 && h.height > 0 && !W(h, n) && !W(h, e) && !s.some((c) => rt(h, c));
}
function It(t) {
  const n = Math.min(...t.map((s) => s.x)), e = Math.min(...t.map((s) => s.y));
  return { x: n, y: e, width: Math.max(...t.map((s) => s.x + s.width)) - n, height: Math.max(...t.map((s) => s.y + s.height)) - e };
}
const $ = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, gt = (t) => t[0] > 0 ? 0 : t[0] < 0 ? 1 : t[1] > 0 ? 2 : 3, ct = (t) => t ^ 1;
function b(t, n) {
  const e = { left: Math.abs(n[0] - t.x), right: Math.abs(t.x + t.width - n[0]), top: Math.abs(n[1] - t.y), bottom: Math.abs(t.y + t.height - n[1]) };
  return Object.keys(e).reduce((s, h) => e[h] < e[s] ? h : s);
}
function lt(t, n) {
  const e = b(t, n), s = e === "left" || e === "right" ? [n[1] - t.y, t.y + t.height - n[1]] : [n[0] - t.x, t.x + t.width - n[0]], h = e === "left" || e === "right" ? t.height : t.width;
  return Math.min(...s) < Math.min(12, h / 4);
}
const dt = (t, n) => n === "left" ? [t.x, t.y + t.height / 2] : n === "right" ? [t.x + t.width, t.y + t.height / 2] : n === "top" ? [t.x + t.width / 2, t.y] : [t.x + t.width / 2, t.y + t.height];
function vt(t, n, e, s) {
  return n === "left" ? [t.x - s, e[1]] : n === "right" ? [t.x + t.width + s, e[1]] : n === "top" ? [e[0], t.y - s] : [e[0], t.y + t.height + s];
}
function ft(t) {
  const n = [];
  for (const e of t) {
    const s = n[n.length - 1];
    if (!(s && Math.abs(s[0] - e[0]) < 1e-6 && Math.abs(s[1] - e[1]) < 1e-6)) {
      if (n.length >= 2) {
        const h = n[n.length - 2], c = s;
        (Math.abs(h[0] - c[0]) < 1e-6 && Math.abs(c[0] - e[0]) < 1e-6 || Math.abs(h[1] - c[1]) < 1e-6 && Math.abs(c[1] - e[1]) < 1e-6) && n.pop();
      }
      n.push(e);
    }
  }
  return n;
}
function zt() {
  const t = [];
  return {
    get size() {
      return t.length;
    },
    push(n, e) {
      t.push([n, e]);
      let s = t.length - 1;
      for (; s > 0; ) {
        const h = s - 1 >> 1;
        if (t[h][0] < t[s][0] || t[h][0] === t[s][0] && t[h][1] <= t[s][1]) break;
        [t[h], t[s]] = [t[s], t[h]], s = h;
      }
    },
    pop() {
      const n = t[0], e = t.pop();
      if (t.length) {
        t[0] = e;
        let s = 0;
        for (; ; ) {
          const h = 2 * s + 1, c = h + 1;
          let d = s;
          const m = (a, i) => t[a][0] < t[i][0] || t[a][0] === t[i][0] && t[a][1] < t[i][1];
          if (h < t.length && m(h, d) && (d = h), c < t.length && m(c, d) && (d = c), d === s) break;
          [t[d], t[s]] = [t[s], t[d]], s = d;
        }
      }
      return n;
    }
  };
}
const mt = (t) => [...new Set(t)].sort((n, e) => n - e), Mt = (t) => {
  const n = [];
  for (let e = 0; e < t.length; e++)
    n.push(t[e]), e + 1 < t.length && n.push((t[e] + t[e + 1]) / 2);
  return n;
}, H = (t, n) => {
  let e = 0, s = t.length;
  for (; e < s; ) {
    const h = e + s >> 1;
    t[h] < n ? e = h + 1 : s = h;
  }
  return e;
};
function Ht({ source: t, target: n, start: e, end: s, obstacles: h, frames: c = [], startPinned: d = !1, endPinned: m = !1, margin: a = T.margin, bend: i = T.bend }) {
  let r = h || [];
  if (r.length > T.maxObstacles) {
    const o = (e[0] + s[0]) / 2, A = (e[1] + s[1]) / 2, p = (C) => Math.hypot(C.x + C.width / 2 - o, C.y + C.height / 2 - A);
    r = [...r].sort((C, B) => p(C) - p(B)).slice(0, T.maxObstacles);
  }
  const f = [...r, t, n].map((o) => tt(o, a)), l = (o) => !f.some((A) => V(A, o[0], o[1])), y = (o, A, p) => {
    const C = b(o, A), B = p || !lt(o, A) ? [{ side: C, point: A, moved: !1 }] : [{ side: C, point: dt(o, C), moved: !0 }];
    if (!p) for (const u of Object.keys($)) u !== C && B.push({ side: u, point: dt(o, u), moved: !0 });
    return B.map((u) => ({ ...u, stub: vt(o, u.side, u.point, a) })).filter((u) => l(u.stub) && !r.some((g) => xt(u.point, u.stub, tt(g, a), 0.5)));
  }, w = y(t, e, d), k = y(n, s, m);
  if (!w.length || !k.length) return null;
  const S = (c || []).filter((o) => o && o.width > 0 && o.height > 0), x = Mt(mt([...f.flatMap((o) => [o.x, o.x + o.width]), ...S.flatMap((o) => [o.x - Z, o.x + o.width + Z]), ...w.map((o) => o.stub[0]), ...k.map((o) => o.stub[0])])), O = Mt(mt([...f.flatMap((o) => [o.y, o.y + o.height]), ...S.flatMap((o) => [o.y - Z, o.y + o.height + Z]), ...w.map((o) => o.stub[1]), ...k.map((o) => o.stub[1])])), v = x.length, z = O.length, j = (o, A) => A * v + o, F = new Uint8Array(v * z), X = new Uint8Array(v * z), G = new Uint8Array(v * z);
  for (const o of f) {
    const A = H(x, o.x), p = H(x, o.x + o.width), C = H(O, o.y), B = H(O, o.y + o.height);
    for (let u = C; u <= B && u < z; u++)
      for (let g = A; g <= p && g < v; g++)
        V(o, x[g], O[u]) && (F[j(g, u)] = 1), g + 1 < v && V(o, (x[g] + x[g + 1]) / 2, O[u]) && (X[j(g, u)] = 1), u + 1 < z && V(o, x[g], (O[u] + O[u + 1]) / 2) && (G[j(g, u)] = 1);
  }
  const U = S.length ? new Float64Array(v * z) : null, P = S.length ? new Float64Array(v * z) : null;
  for (const o of S) {
    const A = Math.max(0, H(x, o.x) - 1), p = Math.min(v - 1, H(x, o.x + o.width)), C = Math.max(0, H(O, o.y) - 1), B = Math.min(z - 1, H(O, o.y + o.height));
    for (const u of [o.y, o.y + o.height])
      for (let g = H(O, u - L); g < z && O[g] < u + L; g++)
        if (!(O[g] <= u - L))
          for (let I = A; I < p; I++) U[j(I, g)] += ut * at([x[I], O[g]], [x[I + 1], O[g]], o);
    for (const u of [o.x, o.x + o.width])
      for (let g = H(x, u - L); g < v && x[g] < u + L; g++)
        if (!(x[g] <= u - L))
          for (let I = C; I < B; I++) P[j(g, I)] += ut * at([x[g], O[I]], [x[g], O[I + 1]], o);
  }
  const J = (o) => {
    const A = H(x, o[0]), p = H(O, o[1]);
    return A < v && p < z && x[A] === o[0] && O[p] === o[1] ? j(A, p) : -1;
  }, D = v * z * 4, M = new Float64Array(D).fill(1 / 0), N = new Int32Array(D).fill(-1), R = new Int32Array(D).fill(-1), K = zt();
  w.forEach((o, A) => {
    const p = J(o.stub);
    if (p < 0) return;
    const C = p * 4 + gt($[o.side]), B = Math.hypot(o.stub[0] - o.point[0], o.stub[1] - o.point[1]) + (o.moved ? 1 : 0);
    B < M[C] && (M[C] = B, R[C] = A, K.push(B, C));
  });
  const q = /* @__PURE__ */ new Map();
  k.forEach((o, A) => {
    const p = J(o.stub);
    p >= 0 && !q.has(p) && q.set(p, []), p >= 0 && q.get(p).push(A);
  });
  let E = null;
  for (; K.size; ) {
    const [o, A] = K.pop();
    if (o > M[A]) continue;
    if (E && o >= E.cost) break;
    const p = A >> 2, C = A & 3;
    if (q.has(p))
      for (const g of q.get(p)) {
        const I = k[g], Y = ct(gt($[I.side]));
        if (C === ct(Y)) continue;
        const Q = o + (C === Y ? 0 : i) + Math.hypot(I.stub[0] - I.point[0], I.stub[1] - I.point[1]) + (I.moved ? 1 : 0);
        (!E || Q < E.cost) && (E = { cost: Q, state: A, end: g });
      }
    const B = p % v, u = (p - B) / v;
    for (let g = 0; g < 4; g++) {
      if (g === ct(C)) continue;
      let I = B, Y = u;
      if (g === 0) {
        if (B + 1 >= v || X[j(B, u)]) continue;
        I = B + 1;
      } else if (g === 1) {
        if (B === 0 || X[j(B - 1, u)]) continue;
        I = B - 1;
      } else if (g === 2) {
        if (u + 1 >= z || G[j(B, u)]) continue;
        Y = u + 1;
      } else {
        if (u === 0 || G[j(B, u - 1)]) continue;
        Y = u - 1;
      }
      const Q = j(I, Y);
      if (F[Q]) continue;
      const _ = Q * 4 + g, Ot = U ? g === 0 ? U[j(B, u)] : g === 1 ? U[j(I, u)] : g === 2 ? P[j(B, u)] : P[j(B, Y)] : 0, it = o + Math.abs(x[I] - x[B]) + Math.abs(O[Y] - O[u]) + (g === C ? 0 : i) + Ot;
      it < M[_] && (M[_] = it, N[_] = A, R[_] = R[A], K.push(it, _));
    }
  }
  if (!E) return null;
  const et = [];
  for (let o = E.state; o >= 0; o = N[o]) et.push([x[(o >> 2) % v], O[Math.floor((o >> 2) / v)]]);
  et.reverse();
  const st = w[R[E.state]], ot = k[E.end];
  return {
    points: ft([st.point, ...et, ot.point]),
    startSide: st.side,
    endSide: ot.side,
    startMoved: st.moved,
    endMoved: ot.moved
  };
}
function yt(t, n, e, s = !1, h = !1) {
  if (t.length < 2) return !0;
  const c = (i, r, f) => {
    const l = b(i, r), y = Math.abs(r[1] - f[1]) < 1e-6;
    return l === "left" || l === "right" ? y : !y || Math.abs(r[0] - f[0]) < 1e-6;
  }, d = t[0], m = t[t.length - 1];
  if (!s && (!c(n, d, t[1]) || lt(n, d)) || !h && (!c(e, m, t[t.length - 2]) || lt(e, m))) return !1;
  const a = t.slice(1, -1);
  return !(a.length >= 2 && (nt(a, n) || nt(a, e)));
}
function Lt(t, n, e, s, h = T.margin) {
  const c = $[e], d = $[s], m = (w, k, S) => (S[0] - w[0]) * k[0] + (S[1] - w[1]) * k[1] > 1e-6, a = c[0] === 0;
  if (a !== (d[0] === 0)) {
    const w = a ? [t[0], n[1]] : [n[0], t[1]];
    return m(t, c, w) && m(n, d, w) ? ft([t, w, n]) : null;
  }
  const i = a ? 1 : 0, r = c[i], f = r !== d[i] ? (t[i] + n[i]) / 2 : r < 0 ? Math.min(t[i], n[i]) - h : Math.max(t[i], n[i]) + h, l = a ? [t[0], f] : [f, t[1]], y = a ? [n[0], f] : [f, n[1]];
  return !m(t, c, l) || !m(n, d, y) ? null : ft([t, l, y, n]);
}
function Tt({ source: t, target: n, start: e, end: s, c1: h, c2: c, curveRadius: d = 20, boxes: m = [], frames: a = null, startPinned: i = !1, endPinned: r = !1 }) {
  const f = wt(e, s, h, c, d), l = jt(m, t, n), y = Ct(t, n), w = [];
  for (const M of m) {
    const N = Bt(M);
    N && y(N) && w.push(N);
  }
  const k = [...m, t, n], S = /* @__PURE__ */ new Map(), x = (M) => (S.has(M) || S.set(M, M !== t && M !== n && M.width > 0 && M.height > 0 && k.some((N) => rt(M, N))), S.get(M)), O = a ? [] : [t, n].filter((M) => m.some((N) => N && rt(M, N))), v = a ? (M) => a.some((N) => ht(M, N)) : (M) => O.some((N) => ht(M, N)) || m.some((N) => N && ht(M, N) && x(N)), z = (M) => !m.some((N) => N && nt(M, N) && l(N)) && !w.some((N) => nt(M, N)) && !v(M);
  if (z(f) && yt(f, t, n, i, r)) return { points: f, routed: null };
  const j = Lt(e, s, b(t, e), b(n, s));
  if (j && z(j) && yt(j, t, n, i, r)) return { points: j, routed: null };
  const F = (e[0] + s[0]) / 2, X = (e[1] + s[1]) / 2, G = (M) => Math.hypot(M.x + M.width / 2 - F, M.y + M.height / 2 - X), U = [];
  for (const M of m.filter(Boolean).sort((N, R) => G(N) - G(R)))
    if (l(M) && (U.push(M), U.length >= T.maxObstacles))
      break;
  U.push(...w);
  const P = tt(It([t, n, ...U]), 2 * T.margin), J = a ? a.filter((M) => W(M, P)) : [...m.filter((M) => M && W(M, P) && x(M)), ...O], D = Ht({ source: t, target: n, start: e, end: s, obstacles: U, frames: J, startPinned: i, endPinned: r });
  return D ? { points: D.points, routed: D } : { points: f, routed: null };
}
function Et(t) {
  const n = t.p1, e = t.p2, s = t.c1, h = t.c2;
  let c;
  if (t.type === "curved") {
    const a = e[0] - n[0], i = e[1] - n[1], r = Math.sqrt(a * a + i * i);
    if (r < 1)
      return [["M", n[0], n[1]], ["L", e[0], e[1]]];
    const f = (O, v, z, j) => {
      const F = Math.sqrt(O * O + v * v);
      if (F > 1e-4) return [O / F, v / F];
      const X = Math.sqrt(z * z + j * j) || 1;
      return [z / X, j / X];
    }, l = t.sourceAnchored && t.sourceNormal && t.sourceNormal() || f(n[0] - s[0], n[1] - s[1], a, i), y = t.targetAnchored && t.targetNormal && t.targetNormal() || f(e[0] - h[0], e[1] - h[1], -a, -i), w = typeof t.lineCurviness == "number" ? t.lineCurviness : 0.3, k = Math.max(20, r * (0.12 + w * 0.55)), S = [n[0] + l[0] * k, n[1] + l[1] * k], x = [e[0] + y[0] * k, e[1] + y[1] * k];
    if (t.lineCurveType === "quadratic") {
      const O = [(S[0] + x[0]) / 2, (S[1] + x[1]) / 2];
      c = [
        ["M", n[0], n[1]],
        ["Q", O[0], O[1], e[0], e[1]]
      ];
    } else
      c = [
        ["M", n[0], n[1]],
        ["C", S[0], S[1], x[0], x[1], e[0], e[1]]
      ];
  } else if (t.type === "orthogonal") {
    const a = t.obstacles;
    let i = { points: wt(n, e, s, h, t.curveRadius), routed: null };
    a && t.sourceBox && t.targetBox && (i = Tt({
      source: t.sourceBox,
      target: t.targetBox,
      start: n,
      end: e,
      c1: s,
      c2: h,
      curveRadius: t.curveRadius,
      boxes: a,
      startPinned: !!t.startPinned,
      endPinned: !!t.endPinned
    }));
    const r = i.points.map((f) => [f[0], f[1]]);
    if (i.routed && t.settle) {
      const f = (l, y, w, k) => {
        const S = t.settle(w, k);
        if (!S || !isFinite(S[0]) || !isFinite(S[1])) return;
        const x = k === "left" || k === "right";
        r[l] = x ? [S[0], r[y][1]] : [r[y][0], S[1]];
      };
      i.routed.startMoved && r.length > 1 && f(0, 1, "source", i.routed.startSide), i.routed.endMoved && r.length > 1 && f(r.length - 1, r.length - 2, "target", i.routed.endSide);
    }
    c = r.map((f, l) => [l === 0 ? "M" : "L", f[0], f[1]]);
  } else
    c = [
      ["M", n[0], n[1]],
      ["L", e[0], e[1]]
    ];
  const d = t.markerSourceSize;
  if (d && c && c.length >= 2 && Math.hypot(e[0] - n[0], e[1] - n[1]) > d * 1.5) {
    const i = c[0], r = c[1], f = i[i.length - 2], l = i[i.length - 1];
    let y = r[1] - f, w = r[2] - l;
    const k = Math.hypot(y, w);
    k > 1e-3 && (y /= k, w /= k, i[i.length - 2] = f + y * d, i[i.length - 1] = l + w * d, (r[0] === "C" || r[0] === "Q") && (r[1] += y * d, r[2] += w * d));
  }
  const m = t.markerTargetSize;
  if (m && c && c.length >= 2 && Math.hypot(e[0] - n[0], e[1] - n[1]) > m * 1.5) {
    const i = c[c.length - 1], r = i[i.length - 2], f = i[i.length - 1];
    let l, y;
    if (i[0] === "C")
      l = i[3], y = i[4];
    else {
      const x = c[c.length - 2];
      l = x[x.length - 2], y = x[x.length - 1];
    }
    let w = r - l, k = f - y;
    const S = Math.hypot(w, k);
    S > 1e-3 && (w /= S, k /= S, i[i.length - 2] = r - w * m, i[i.length - 1] = f - k * m, i[0] === "C" && (i[3] -= w * m, i[4] -= k * m));
  }
  return c;
}
const Ft = (t) => Math.max(12, (Number(t) || 0) * 3 + 6);
export {
  Et as c,
  St as f,
  Ft as m,
  Ut as s
};
//# sourceMappingURL=connectorPath-Bx1yE8EO.mjs.map
