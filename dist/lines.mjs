import { r as xt, s as St } from "./ShapeRegistry-BvIK7gSF.mjs";
import { parseShapePath as At, flattenShape as It } from "./shapes.mjs";
const kt = (t, e) => !!t.groupId && e.groupId === t.groupId && !e.linked, vt = (t, e) => t !== e && !kt(t, e) && t.width * t.height > e.width * e.height && t.x <= e.x && t.y <= e.y && t.x + t.width >= e.x + e.width && t.y + t.height >= e.y + e.height;
function Ot(t) {
  for (let e = 0; e < t.length; e++) {
    let n = !1;
    for (let o = e + 1; o < t.length && !n; o++) n = vt(t[e], t[o]);
    if (!n) return t[e];
  }
  return null;
}
const L = Object.freeze({ snap: 32, margin: 20, bend: 48, maxObstacles: 48 });
function pt(t, e, n, o, s = 20) {
  const u = e[0] - t[0], a = e[1] - t[1], h = t[0] < n[0], i = t[1] < n[1], r = e[0] < o[0], l = e[1] < o[1];
  if (Math.abs(u) <= L.snap && Math.abs(a) > L.snap) {
    const d = (t[0] + e[0]) / 2;
    return [[d, t[1]], [d, e[1]]];
  }
  if (Math.abs(a) <= L.snap && Math.abs(u) > L.snap) {
    const d = (t[1] + e[1]) / 2;
    return [[t[0], d], [e[0], d]];
  }
  if (Math.abs(u) > Math.abs(a)) {
    if (h === r) {
      const g = Math.max(s, Math.abs(a) / 2), m = t[1] + (a > 0 ? -g : g);
      return [[t[0], t[1]], [t[0], m], [e[0], m], [e[0], e[1]]];
    }
    const d = t[0] + u / 2;
    return [[t[0], t[1]], [d, t[1]], [d, e[1]], [e[0], e[1]]];
  }
  if (i === l) {
    const d = Math.max(s, Math.abs(u) / 2), g = t[0] + (u > 0 ? -d : d);
    return [[t[0], t[1]], [g, t[1]], [g, e[1]], [e[0], e[1]]];
  }
  const f = t[1] + a / 2;
  return [[t[0], t[1]], [t[0], f], [e[0], f], [e[0], e[1]]];
}
const nt = (t, e) => ({ x: t.x - e, y: t.y - e, width: t.width + 2 * e, height: t.height + 2 * e }), rt = (t, e) => t.x < e.x + e.width && e.x < t.x + t.width && t.y < e.y + e.height && e.y < t.y + t.height, Bt = (t, e) => t !== e && !(t.group && t.group === e.group && !e.linked) && t.width * t.height > e.width * e.height && t.x <= e.x && t.y <= e.y && t.x + t.width >= e.x + e.width && t.y + t.height >= e.y + e.height, J = (t, e, n) => e > t.x + 1e-6 && e < t.x + t.width - 1e-6 && n > t.y + 1e-6 && n < t.y + t.height - 1e-6;
function Mt(t, e, n, o) {
  const s = nt(n, -o);
  if (s.width <= 0 || s.height <= 0) return !1;
  const u = e[0] - t[0], a = e[1] - t[1];
  let h = 0, i = 1;
  const r = [[-u, t[0] - s.x], [u, s.x + s.width - t[0]], [-a, t[1] - s.y], [a, s.y + s.height - t[1]]];
  for (const [l, f] of r)
    if (l === 0) {
      if (f <= 0) return !1;
    } else {
      const d = f / l;
      if (l < 0 ? h = Math.max(h, d) : i = Math.min(i, d), h >= i) return !1;
    }
  return i - h > 1e-6;
}
function ot(t, e, n = 2) {
  for (let o = 0; o + 1 < t.length; o++) if (Mt(t[o], t[o + 1], e, n)) return !0;
  return !1;
}
function Ct(t, e, n) {
  const o = [...t, e, n];
  return (s) => !!s && s.width > 0 && s.height > 0 && !rt(s, e) && !rt(s, n) && !o.some((u) => Bt(s, u));
}
const Z = { left: [-1, 0], right: [1, 0], top: [0, -1], bottom: [0, 1] }, ct = (t) => t[0] > 0 ? 0 : t[0] < 0 ? 1 : t[1] > 0 ? 2 : 3, et = (t) => t ^ 1;
function G(t, e) {
  const n = { left: Math.abs(e[0] - t.x), right: Math.abs(t.x + t.width - e[0]), top: Math.abs(e[1] - t.y), bottom: Math.abs(t.y + t.height - e[1]) };
  return Object.keys(n).reduce((o, s) => n[s] < n[o] ? s : o);
}
function st(t, e) {
  const n = G(t, e), o = n === "left" || n === "right" ? [e[1] - t.y, t.y + t.height - e[1]] : [e[0] - t.x, t.x + t.width - e[0]], s = n === "left" || n === "right" ? t.height : t.width;
  return Math.min(...o) < Math.min(12, s / 4);
}
const ht = (t, e) => e === "left" ? [t.x, t.y + t.height / 2] : e === "right" ? [t.x + t.width, t.y + t.height / 2] : e === "top" ? [t.x + t.width / 2, t.y] : [t.x + t.width / 2, t.y + t.height];
function Pt(t, e, n, o) {
  return e === "left" ? [t.x - o, n[1]] : e === "right" ? [t.x + t.width + o, n[1]] : e === "top" ? [n[0], t.y - o] : [n[0], t.y + t.height + o];
}
function it(t) {
  const e = [];
  for (const n of t) {
    const o = e[e.length - 1];
    if (!(o && Math.abs(o[0] - n[0]) < 1e-6 && Math.abs(o[1] - n[1]) < 1e-6)) {
      if (e.length >= 2) {
        const s = e[e.length - 2], u = o;
        (Math.abs(s[0] - u[0]) < 1e-6 && Math.abs(u[0] - n[0]) < 1e-6 || Math.abs(s[1] - u[1]) < 1e-6 && Math.abs(u[1] - n[1]) < 1e-6) && e.pop();
      }
      e.push(n);
    }
  }
  return e;
}
function bt() {
  const t = [];
  return {
    get size() {
      return t.length;
    },
    push(e, n) {
      t.push([e, n]);
      let o = t.length - 1;
      for (; o > 0; ) {
        const s = o - 1 >> 1;
        if (t[s][0] < t[o][0] || t[s][0] === t[o][0] && t[s][1] <= t[o][1]) break;
        [t[s], t[o]] = [t[o], t[s]], o = s;
      }
    },
    pop() {
      const e = t[0], n = t.pop();
      if (t.length) {
        t[0] = n;
        let o = 0;
        for (; ; ) {
          const s = 2 * o + 1, u = s + 1;
          let a = o;
          const h = (i, r) => t[i][0] < t[r][0] || t[i][0] === t[r][0] && t[i][1] < t[r][1];
          if (s < t.length && h(s, a) && (a = s), u < t.length && h(u, a) && (a = u), a === o) break;
          [t[a], t[o]] = [t[o], t[a]], o = a;
        }
      }
      return e;
    }
  };
}
const at = (t) => [...new Set(t)].sort((e, n) => e - n), lt = (t) => {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t[n]), n + 1 < t.length && e.push((t[n] + t[n + 1]) / 2);
  return e;
}, W = (t, e) => {
  let n = 0, o = t.length;
  for (; n < o; ) {
    const s = n + o >> 1;
    t[s] < e ? n = s + 1 : o = s;
  }
  return n;
};
function Tt({ source: t, target: e, start: n, end: o, obstacles: s, startPinned: u = !1, endPinned: a = !1, margin: h = L.margin, bend: i = L.bend }) {
  let r = s || [];
  if (r.length > L.maxObstacles) {
    const c = (n[0] + o[0]) / 2, x = (n[1] + o[1]) / 2, I = (v) => Math.hypot(v.x + v.width / 2 - c, v.y + v.height / 2 - x);
    r = [...r].sort((v, O) => I(v) - I(O)).slice(0, L.maxObstacles);
  }
  const l = [...r, t, e].map((c) => nt(c, h)), f = (c) => !l.some((x) => J(x, c[0], c[1])), d = (c, x, I) => {
    const v = G(c, x), O = I || !st(c, x) ? [{ side: v, point: x, moved: !1 }] : [{ side: v, point: ht(c, v), moved: !0 }];
    if (!I) for (const w of Object.keys(Z)) w !== v && O.push({ side: w, point: ht(c, w), moved: !0 });
    return O.map((w) => ({ ...w, stub: Pt(c, w.side, w.point, h) })).filter((w) => f(w.stub) && !r.some((k) => Mt(w.point, w.stub, nt(k, h), 0.5)));
  }, g = d(t, n, u), m = d(e, o, a);
  if (!g.length || !m.length) return null;
  const y = lt(at([...l.flatMap((c) => [c.x, c.x + c.width]), ...g.map((c) => c.stub[0]), ...m.map((c) => c.stub[0])])), p = lt(at([...l.flatMap((c) => [c.y, c.y + c.height]), ...g.map((c) => c.stub[1]), ...m.map((c) => c.stub[1])])), M = y.length, A = p.length, S = (c, x) => x * M + c, B = new Uint8Array(M * A), b = new Uint8Array(M * A), C = new Uint8Array(M * A);
  for (const c of l) {
    const x = W(y, c.x), I = W(y, c.x + c.width), v = W(p, c.y), O = W(p, c.y + c.height);
    for (let w = v; w <= O && w < A; w++)
      for (let k = x; k <= I && k < M; k++)
        J(c, y[k], p[w]) && (B[S(k, w)] = 1), k + 1 < M && J(c, (y[k] + y[k + 1]) / 2, p[w]) && (b[S(k, w)] = 1), w + 1 < A && J(c, y[k], (p[w] + p[w + 1]) / 2) && (C[S(k, w)] = 1);
  }
  const T = (c) => {
    const x = W(y, c[0]), I = W(p, c[1]);
    return x < M && I < A && y[x] === c[0] && p[I] === c[1] ? S(x, I) : -1;
  }, E = M * A * 4, P = new Float64Array(E).fill(1 / 0), N = new Int32Array(E).fill(-1), R = new Int32Array(E).fill(-1), $ = bt();
  g.forEach((c, x) => {
    const I = T(c.stub);
    if (I < 0) return;
    const v = I * 4 + ct(Z[c.side]), O = Math.hypot(c.stub[0] - c.point[0], c.stub[1] - c.point[1]) + (c.moved ? 1 : 0);
    O < P[v] && (P[v] = O, R[v] = x, $.push(O, v));
  });
  const q = /* @__PURE__ */ new Map();
  m.forEach((c, x) => {
    const I = T(c.stub);
    I >= 0 && !q.has(I) && q.set(I, []), I >= 0 && q.get(I).push(x);
  });
  let j = null;
  for (; $.size; ) {
    const [c, x] = $.pop();
    if (c > P[x]) continue;
    if (j && c >= j.cost) break;
    const I = x >> 2, v = x & 3;
    if (q.has(I))
      for (const k of q.get(I)) {
        const z = m[k], D = et(ct(Z[z.side]));
        if (v === et(D)) continue;
        const _ = c + (v === D ? 0 : i) + Math.hypot(z.stub[0] - z.point[0], z.stub[1] - z.point[1]) + (z.moved ? 1 : 0);
        (!j || _ < j.cost) && (j = { cost: _, state: x, end: k });
      }
    const O = I % M, w = (I - O) / M;
    for (let k = 0; k < 4; k++) {
      if (k === et(v)) continue;
      let z = O, D = w;
      if (k === 0) {
        if (O + 1 >= M || b[S(O, w)]) continue;
        z = O + 1;
      } else if (k === 1) {
        if (O === 0 || b[S(O - 1, w)]) continue;
        z = O - 1;
      } else if (k === 2) {
        if (w + 1 >= A || C[S(O, w)]) continue;
        D = w + 1;
      } else {
        if (w === 0 || C[S(O, w - 1)]) continue;
        D = w - 1;
      }
      const _ = S(z, D);
      if (B[_]) continue;
      const V = _ * 4 + k, tt = c + Math.abs(y[z] - y[O]) + Math.abs(p[D] - p[w]) + (k === v ? 0 : i);
      tt < P[V] && (P[V] = tt, N[V] = x, R[V] = R[x], $.push(tt, V));
    }
  }
  if (!j) return null;
  const H = [];
  for (let c = j.state; c >= 0; c = N[c]) H.push([y[(c >> 2) % M], p[Math.floor((c >> 2) / M)]]);
  H.reverse();
  const Q = g[R[j.state]], X = m[j.end];
  return {
    points: it([Q.point, ...H, X.point]),
    startSide: Q.side,
    endSide: X.side,
    startMoved: Q.moved,
    endMoved: X.moved
  };
}
function ut(t, e, n, o = !1, s = !1) {
  if (t.length < 2) return !0;
  const u = (r, l, f) => {
    const d = G(r, l), g = Math.abs(l[1] - f[1]) < 1e-6;
    return d === "left" || d === "right" ? g : !g || Math.abs(l[0] - f[0]) < 1e-6;
  }, a = t[0], h = t[t.length - 1];
  if (!o && (!u(e, a, t[1]) || st(e, a)) || !s && (!u(n, h, t[t.length - 2]) || st(n, h))) return !1;
  const i = t.slice(1, -1);
  return !(i.length >= 2 && (ot(i, e) || ot(i, n)));
}
function Nt(t, e, n, o, s = L.margin) {
  const u = Z[n], a = Z[o], h = (m, y, p) => (p[0] - m[0]) * y[0] + (p[1] - m[1]) * y[1] > 1e-6, i = u[0] === 0;
  if (i !== (a[0] === 0)) {
    const m = i ? [t[0], e[1]] : [e[0], t[1]];
    return h(t, u, m) && h(e, a, m) ? it([t, m, e]) : null;
  }
  const r = i ? 1 : 0, l = u[r], f = l !== a[r] ? (t[r] + e[r]) / 2 : l < 0 ? Math.min(t[r], e[r]) - s : Math.max(t[r], e[r]) + s, d = i ? [t[0], f] : [f, t[1]], g = i ? [e[0], f] : [f, e[1]];
  return !h(t, u, d) || !h(e, a, g) ? null : it([t, d, g, e]);
}
function jt({ source: t, target: e, start: n, end: o, c1: s, c2: u, curveRadius: a = 20, boxes: h = [], startPinned: i = !1, endPinned: r = !1 }) {
  const l = pt(n, o, s, u, a), f = Ct(h, t, e), d = (S) => !h.some((B) => B && ot(S, B) && f(B));
  if (d(l) && ut(l, t, e, i, r)) return { points: l, routed: null };
  const g = Nt(n, o, G(t, n), G(e, o));
  if (g && d(g) && ut(g, t, e, i, r)) return { points: g, routed: null };
  const m = (n[0] + o[0]) / 2, y = (n[1] + o[1]) / 2, p = (S) => Math.hypot(S.x + S.width / 2 - m, S.y + S.height / 2 - y), M = [];
  for (const S of h.filter(Boolean).sort((B, b) => p(B) - p(b)))
    if (f(S) && (M.push(S), M.length >= L.maxObstacles))
      break;
  const A = Tt({ source: t, target: e, start: n, end: o, obstacles: M, startPinned: i, endPinned: r });
  return A ? { points: A.points, routed: A } : { points: l, routed: null };
}
function zt(t) {
  const e = t.p1, n = t.p2, o = t.c1, s = t.c2;
  let u;
  if (t.type === "curved") {
    const i = n[0] - e[0], r = n[1] - e[1], l = Math.sqrt(i * i + r * r);
    if (l < 1)
      return [["M", e[0], e[1]], ["L", n[0], n[1]]];
    const f = (A, S, B, b) => {
      const C = Math.sqrt(A * A + S * S);
      if (C > 1e-4) return [A / C, S / C];
      const T = Math.sqrt(B * B + b * b) || 1;
      return [B / T, b / T];
    }, d = t.sourceAnchored && t.sourceNormal && t.sourceNormal() || f(e[0] - o[0], e[1] - o[1], i, r), g = t.targetAnchored && t.targetNormal && t.targetNormal() || f(n[0] - s[0], n[1] - s[1], -i, -r), m = typeof t.lineCurviness == "number" ? t.lineCurviness : 0.3, y = Math.max(20, l * (0.12 + m * 0.55)), p = [e[0] + d[0] * y, e[1] + d[1] * y], M = [n[0] + g[0] * y, n[1] + g[1] * y];
    if (t.lineCurveType === "quadratic") {
      const A = [(p[0] + M[0]) / 2, (p[1] + M[1]) / 2];
      u = [
        ["M", e[0], e[1]],
        ["Q", A[0], A[1], n[0], n[1]]
      ];
    } else
      u = [
        ["M", e[0], e[1]],
        ["C", p[0], p[1], M[0], M[1], n[0], n[1]]
      ];
  } else if (t.type === "orthogonal") {
    const i = t.obstacles;
    let r = { points: pt(e, n, o, s, t.curveRadius), routed: null };
    i && t.sourceBox && t.targetBox && (r = jt({
      source: t.sourceBox,
      target: t.targetBox,
      start: e,
      end: n,
      c1: o,
      c2: s,
      curveRadius: t.curveRadius,
      boxes: i,
      startPinned: !!t.startPinned,
      endPinned: !!t.endPinned
    }));
    const l = r.points.map((f) => [f[0], f[1]]);
    if (r.routed && t.settle) {
      const f = (d, g, m, y) => {
        const p = t.settle(m, y);
        if (!p || !isFinite(p[0]) || !isFinite(p[1])) return;
        const M = y === "left" || y === "right";
        l[d] = M ? [p[0], l[g][1]] : [l[g][0], p[1]];
      };
      r.routed.startMoved && l.length > 1 && f(0, 1, "source", r.routed.startSide), r.routed.endMoved && l.length > 1 && f(l.length - 1, l.length - 2, "target", r.routed.endSide);
    }
    u = l.map((f, d) => [d === 0 ? "M" : "L", f[0], f[1]]);
  } else
    u = [
      ["M", e[0], e[1]],
      ["L", n[0], n[1]]
    ];
  const a = t.markerSourceSize;
  if (a && u && u.length >= 2 && Math.hypot(n[0] - e[0], n[1] - e[1]) > a * 1.5) {
    const r = u[0], l = u[1], f = r[r.length - 2], d = r[r.length - 1];
    let g = l[1] - f, m = l[2] - d;
    const y = Math.hypot(g, m);
    y > 1e-3 && (g /= y, m /= y, r[r.length - 2] = f + g * a, r[r.length - 1] = d + m * a, (l[0] === "C" || l[0] === "Q") && (l[1] += g * a, l[2] += m * a));
  }
  const h = t.markerTargetSize;
  if (h && u && u.length >= 2 && Math.hypot(n[0] - e[0], n[1] - e[1]) > h * 1.5) {
    const r = u[u.length - 1], l = r[r.length - 2], f = r[r.length - 1];
    let d, g;
    if (r[0] === "C")
      d = r[3], g = r[4];
    else {
      const M = u[u.length - 2];
      d = M[M.length - 2], g = M[M.length - 1];
    }
    let m = l - d, y = f - g;
    const p = Math.hypot(m, y);
    p > 1e-3 && (m /= p, y /= p, r[r.length - 2] = l - m * h, r[r.length - 1] = f - y * h, r[0] === "C" && (r[3] -= m * h, r[4] -= y * h));
  }
  return u;
}
const Et = (t) => Math.max(12, (Number(t) || 0) * 3 + 6), wt = (t) => typeof t == "number" && Number.isFinite(t), U = (t, e = 0) => wt(Number(t)) && t !== null && t !== "" ? Number(t) : e, Lt = { bezier: "curved", curved: "curved", orthogonal: "orthogonal", straight: "straight", linear: "straight" }, $t = (t) => t?.lineType && Lt[String(t.lineType)] || "curved", qt = 30, ft = 96;
function Ut(t) {
  const e = { outline: null, outlineBox: null, keepAspect: !1 };
  if (t.svgContent || t.image) return e;
  const n = xt(t.shape, t.vectorPath);
  if (!n) return e;
  const o = U(t.width), s = U(t.height), u = St(n, o, s);
  let a;
  try {
    const i = At(u ? u.path : n.path);
    a = It(i).map((r, l) => i[l]?.[i[l].length - 1]?.c === "Z" && r.length > 1 ? [...r, r[0]] : r);
  } catch {
    return e;
  }
  if (!a.length) return e;
  let h;
  if (u) h = { x: 0, y: 0, width: o, height: s };
  else {
    const i = a.flat().map((d) => d[0]), r = a.flat().map((d) => d[1]), l = Math.min(...i), f = Math.min(...r);
    if (h = { x: l, y: f, width: Math.max(...i) - l, height: Math.max(...r) - f }, !(h.width > 0) || !(h.height > 0)) return e;
  }
  return { outline: a, outlineBox: h, keepAspect: String(t.vectorPath || t.shape || "").toLowerCase() === "circle" };
}
function Rt(t) {
  const e = [];
  for (const n of Array.isArray(t?.nodes) ? t.nodes : []) {
    const o = n?.options ?? n;
    if (!o || o.id === void 0 || o.id === null) continue;
    const s = U(typeof o.rotate == "object" && o.rotate ? o.rotate.rotationAngle : o.rotate, 0);
    e.push({
      id: String(o.id),
      x: U(o.xPos ?? o.x),
      y: U(o.yPos ?? o.y),
      width: U(o.width),
      height: U(o.height),
      ...o.groupId ? { groupId: String(o.groupId) } : {},
      rotate: s,
      ignored: !!(o.isComment || o.hidden),
      ...Ut(o)
    });
  }
  return e;
}
function Dt(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const o of Array.isArray(t?.nodes) ? t.nodes : [])
    for (const s of o?.relationships?.associations ?? []) {
      if (!s || s.parentId == null || s.childId == null) continue;
      const u = s.id ? `id:${s.id}` : `${s.parentId}->${s.childId}`;
      e.has(u) || (e.add(u), n.push(s));
    }
  return n;
}
const Y = (t, e, n) => {
  if (!n) return t;
  const o = n * Math.PI / 180, s = Math.cos(o), u = Math.sin(o), a = t[0] - e[0], h = t[1] - e[1];
  return [e[0] + a * s - h * u, e[1] + a * u + h * s];
}, F = (t) => [t.x + t.width / 2, t.y + t.height / 2];
function dt(t) {
  if (!t.rotate) return { x: t.x, y: t.y, width: t.width, height: t.height };
  const e = F(t), n = [[t.x, t.y], [t.x + t.width, t.y], [t.x, t.y + t.height], [t.x + t.width, t.y + t.height]].map((h) => Y(h, e, t.rotate)), o = n.map((h) => h[0]), s = n.map((h) => h[1]), u = Math.min(...o), a = Math.min(...s);
  return { x: u, y: a, width: Math.max(...o) - u, height: Math.max(...s) - a };
}
function Ft(t) {
  const e = t.outlineBox;
  let n = t.width / e.width, o = t.height / e.height, s = t.x, u = t.y;
  if (t.keepAspect) {
    const d = Math.min(n, o);
    s += (t.width - e.width * d) / 2, u += (t.height - e.height * d) / 2, n = o = d;
  }
  const a = [], h = [];
  let i = 0;
  for (const d of t.outline) for (let g = 1; g < d.length; g++) {
    const m = Math.hypot(d[g][0] - d[g - 1][0], d[g][1] - d[g - 1][1]);
    h.push([d[g - 1], d[g], m]), i += m;
  }
  if (!(i > 0)) return [];
  let r = 0, l = 0;
  for (let d = 0; d < ft; d++) {
    const g = d / ft * i;
    for (; r < h.length - 1 && l + h[r][2] < g; ) l += h[r++][2];
    const [m, y, p] = h[r], M = p ? Math.min(1, Math.max(0, (g - l) / p)) : 0;
    a.push([m[0] + (y[0] - m[0]) * M, m[1] + (y[1] - m[1]) * M]);
  }
  const f = F(t);
  return a.map(([d, g]) => Y([s + (d - e.x) * n, u + (g - e.y) * o], f, t.rotate));
}
function K(t, e) {
  const n = F(t);
  if (t.outline && t.outlineBox) {
    const m = Ft(t), y = e[0] - n[0], p = e[1] - n[1], M = Math.hypot(y, p) || 1, A = y / M, S = p / M;
    let B = null, b = -1 / 0;
    for (const [C, T] of m) {
      const E = C - n[0], P = T - n[1], N = E * A + P * S - Math.abs(E * S - P * A) * 1.5;
      N > b && (b = N, B = [C, T]);
    }
    if (B) return B;
  }
  const o = Y(e, n, -t.rotate), s = o[0] - n[0], u = o[1] - n[1], a = Math.hypot(s, u);
  if (!a) return n;
  const h = s / a, i = u / a, r = [], l = t.x, f = t.x + t.width, d = t.y, g = t.y + t.height;
  if (h) for (const m of [l, f]) {
    const y = (m - n[0]) / h, p = n[1] + y * i;
    p >= d && p <= g && y > 0 && r.push([m, p, y]);
  }
  if (i) for (const m of [d, g]) {
    const y = (m - n[1]) / i, p = n[0] + y * h;
    p >= l && p <= f && y > 0 && r.push([p, m, y]);
  }
  return r.length ? (r.sort((m, y) => m[2] - y[2]), Y([r[0][0], r[0][1]], n, t.rotate)) : n;
}
const gt = (t, e) => Y([t.x + (e.x ?? 0.5) * t.width, t.y + (e.y ?? 0.5) * t.height], F(t), t.rotate);
function yt(t, e) {
  if (!t.width || !t.height) return null;
  const n = F(t), o = Y(e, n, -t.rotate), s = (o[0] - t.x) / t.width, u = (o[1] - t.y) / t.height, a = Math.min(s, 1 - s, u, 1 - u), h = a === s ? [-1, 0] : a === 1 - s ? [1, 0] : a === u ? [0, -1] : [0, 1], i = t.rotate * Math.PI / 180;
  return [h[0] * Math.cos(i) - h[1] * Math.sin(i), h[0] * Math.sin(i) + h[1] * Math.cos(i)];
}
const mt = (t, e) => t === "left" ? [e[0] - 1e5, e[1]] : t === "right" ? [e[0] + 1e5, e[1]] : t === "top" ? [e[0], e[1] - 1e5] : [e[0], e[1] + 1e5], Qt = (t) => String(Math.round(t * 100) / 100), Wt = (t) => t.map(([e, ...n]) => e + n.map(Qt).join(" ")).join(" ");
function Yt(t, e) {
  const n = [];
  let o = [0, 0];
  for (const [a, ...h] of t) {
    if (a === "M" || a === "L") {
      o = [h[0], h[1]], n.push(o);
      continue;
    }
    const i = 32;
    for (let r = 1; r <= i; r++) {
      const l = r / i, f = 1 - l;
      a === "C" ? n.push([f * f * f * o[0] + 3 * f * f * l * h[0] + 3 * f * l * l * h[2] + l * l * l * h[4], f * f * f * o[1] + 3 * f * f * l * h[1] + 3 * f * l * l * h[3] + l * l * l * h[5]]) : a === "Q" && n.push([f * f * o[0] + 2 * f * l * h[0] + l * l * h[2], f * f * o[1] + 2 * f * l * h[1] + l * l * h[3]]);
    }
    o = [h[h.length - 2], h[h.length - 1]];
  }
  const s = n.slice(1).map((a, h) => Math.hypot(a[0] - n[h][0], a[1] - n[h][1]));
  let u = s.reduce((a, h) => a + h, 0) * e;
  for (let a = 0; a < s.length; a++) {
    if (u <= s[a] || a === s.length - 1) {
      const h = s[a] ? Math.min(1, u / s[a]) : 0;
      return [n[a][0] + (n[a + 1][0] - n[a][0]) * h, n[a][1] + (n[a + 1][1] - n[a][1]) * h];
    }
    u -= s[a];
  }
  return n[0] ?? [0, 0];
}
function Ht(t, e) {
  const n = t.map((s) => ({ x: s.x, y: s.y, width: s.width, height: s.height, id: s.id, groupId: s.groupId, linked: e.has(s.id) })), o = Ot(n);
  return (o ? n.slice(0, n.indexOf(o)) : n).map((s) => s.id);
}
function Vt(t, { only: e } = {}) {
  const n = Rt(t), o = new Map(n.map((i) => [i.id, i])), s = Dt(t), u = /* @__PURE__ */ new Set();
  for (const i of s)
    u.add(String(i.parentId)), u.add(String(i.childId));
  const a = e ? new Set(Array.from(e, String)) : null, h = [];
  for (const i of s) {
    const r = String(i.id ?? `${i.parentId}->${i.childId}`);
    if (a && !a.has(r) && !a.has(`${i.parentId}->${i.childId}`)) continue;
    const l = o.get(String(i.parentId)), f = o.get(String(i.childId));
    if (!l || !f || i.targetPoint) continue;
    const d = $t(i), g = U(i.lineWidth, 0) || 3, m = F(l), y = F(f), p = i.sourceAnchor ? gt(l, i.sourceAnchor) : K(l, y), M = i.targetAnchor ? gt(f, i.targetAnchor) : K(f, m), A = i.showParentArrow === !0, S = i.showChildArrow !== !1, B = Et(g), b = d === "orthogonal" ? n.filter((c) => c !== l && c !== f && !c.ignored && c.width > 0 && c.height > 0).map((c) => ({ x: c.x, y: c.y, width: c.width, height: c.height, ...c.groupId && { group: c.groupId }, ...c.groupId && u.has(c.id) && { linked: !0 } })) : null, C = zt({
      type: d,
      p1: p,
      p2: M,
      c1: m,
      c2: y,
      sourceAnchored: !!i.sourceAnchor,
      targetAnchored: !!i.targetAnchor,
      sourceNormal: () => yt(l, p),
      targetNormal: () => yt(f, M),
      lineCurviness: i.lineCurviness,
      lineCurveType: i.lineCurveType,
      curveRadius: qt,
      obstacles: b,
      sourceBox: dt(l),
      targetBox: dt(f),
      startPinned: !!i.sourceAnchor,
      endPinned: !!i.targetAnchor,
      settle: (c, x) => c === "source" ? K(l, mt(x, m)) : K(f, mt(x, y)),
      markerSourceSize: A ? B : 0,
      markerTargetSize: S ? B : 0
    }), T = C[0], E = C[1], P = C[C.length - 1];
    T[1], T[2];
    const N = [P[P.length - 2], P[P.length - 1]], R = p, $ = S ? M : N, q = (c, x) => Math.atan2(x[1] - c[1], x[0] - c[0]), j = P[0] === "C" ? [P[3], P[4]] : P[0] === "Q" ? [P[1], P[2]] : (() => {
      const c = C[C.length - 2];
      return [c[c.length - 2], c[c.length - 1]];
    })(), H = E ? [E[1], E[2]] : N, Q = i.label ? String(i.label) : null, X = wt(i.labelPosition) ? Math.min(0.95, Math.max(0.05, i.labelPosition)) : 0.5;
    h.push({
      id: r,
      from: l.id,
      to: f.id,
      type: d,
      d: Wt(C),
      commands: C,
      width: g,
      arrowStart: A ? { tip: R, size: B, angle: q(H, R) } : null,
      arrowEnd: S ? { tip: $, size: B, angle: q(Math.hypot($[0] - N[0], $[1] - N[1]) > 0.01 ? N : j, $) } : null,
      label: Q,
      labelAt: Q ? Yt(C, X) : null
    });
  }
  return { under: Ht(n, u), lines: h };
}
export {
  Dt as associationsOf,
  K as edgeToward,
  Rt as lineNotesOf,
  $t as lineTypeOf,
  Ht as notesUnderLines,
  Wt as pathData,
  Vt as slateLineLayout,
  dt as turnedBox
};
