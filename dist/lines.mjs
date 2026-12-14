import { f as F, c as V, m as W } from "./connectorPath-Bx1yE8EO.mjs";
import { n as Z, r as q, s as G } from "./ShapeRegistry-B_fxo3iZ.mjs";
import { parseShapePath as J, flattenShape as K } from "./shapes.mjs";
const D = (t) => typeof t == "number" && Number.isFinite(t), P = (t, r = 0) => D(Number(t)) && t !== null && t !== "" ? Number(t) : r, tt = { bezier: "curved", curved: "curved", orthogonal: "orthogonal", straight: "straight", linear: "straight" }, et = (t) => t?.lineType && tt[String(t.lineType)] || "curved", ot = 30, U = 96;
function nt(t) {
  const r = { outline: null, outlineBox: null, keepAspect: !1 };
  if (t.svgContent || t.image) return r;
  const e = q(t.shape, t.vectorPath);
  if (!e) return r;
  const o = P(t.width), s = P(t.height), l = G(e, o, s);
  let h;
  try {
    const i = J(l ? l.path : e.path);
    h = K(i).map((u, a) => i[a]?.[i[a].length - 1]?.c === "Z" && u.length > 1 ? [...u, u[0]] : u);
  } catch {
    return r;
  }
  if (!h.length) return r;
  let n;
  if (l) n = { x: 0, y: 0, width: o, height: s };
  else {
    const i = h.flat().map((d) => d[0]), u = h.flat().map((d) => d[1]), a = Math.min(...i), c = Math.min(...u);
    if (n = { x: a, y: c, width: Math.max(...i) - a, height: Math.max(...u) - c }, !(n.width > 0) || !(n.height > 0)) return r;
  }
  return { outline: h, outlineBox: n, keepAspect: String(t.vectorPath || t.shape || "").toLowerCase() === "circle" };
}
function it(t) {
  const r = [];
  for (const e of Array.isArray(t?.nodes) ? t.nodes : []) {
    const o = e?.options ?? e;
    if (!o || o.id === void 0 || o.id === null) continue;
    const s = P(typeof o.rotate == "object" && o.rotate ? o.rotate.rotationAngle : o.rotate, 0);
    r.push({
      id: String(o.id),
      ...Z(o, 0),
      width: P(o.width),
      height: P(o.height),
      ...o.groupId ? { groupId: String(o.groupId) } : {},
      rotate: s,
      ignored: !!(o.isComment || o.hidden),
      ...o.textYAlign === "top" && o.text ? { words: { text: String(o.text), fontSize: o.fontSize, lineHeight: o.lineHeight, textXAlign: o.textXAlign, textYAlign: "top" } } : {},
      ...nt(o)
    });
  }
  return r;
}
function rt(t) {
  const r = /* @__PURE__ */ new Set(), e = [];
  for (const o of Array.isArray(t?.nodes) ? t.nodes : [])
    for (const s of o?.relationships?.associations ?? []) {
      if (!s || s.parentId == null || s.childId == null) continue;
      const l = s.id ? `id:${s.id}` : `${s.parentId}->${s.childId}`;
      r.has(l) || (r.add(l), e.push(s));
    }
  return e;
}
const k = (t, r, e) => {
  if (!e) return t;
  const o = e * Math.PI / 180, s = Math.cos(o), l = Math.sin(o), h = t[0] - r[0], n = t[1] - r[1];
  return [r[0] + h * s - n * l, r[1] + h * l + n * s];
}, I = (t) => [t.x + t.width / 2, t.y + t.height / 2];
function Y(t) {
  if (!t.rotate) return { x: t.x, y: t.y, width: t.width, height: t.height };
  const r = I(t), e = [[t.x, t.y], [t.x + t.width, t.y], [t.x, t.y + t.height], [t.x + t.width, t.y + t.height]].map((n) => k(n, r, t.rotate)), o = e.map((n) => n[0]), s = e.map((n) => n[1]), l = Math.min(...o), h = Math.min(...s);
  return { x: l, y: h, width: Math.max(...o) - l, height: Math.max(...s) - h };
}
function st(t) {
  const r = t.outlineBox;
  let e = t.width / r.width, o = t.height / r.height, s = t.x, l = t.y;
  if (t.keepAspect) {
    const d = Math.min(e, o);
    s += (t.width - r.width * d) / 2, l += (t.height - r.height * d) / 2, e = o = d;
  }
  const h = [], n = [];
  let i = 0;
  for (const d of t.outline) for (let p = 1; p < d.length; p++) {
    const f = Math.hypot(d[p][0] - d[p - 1][0], d[p][1] - d[p - 1][1]);
    n.push([d[p - 1], d[p], f]), i += f;
  }
  if (!(i > 0)) return [];
  let u = 0, a = 0;
  for (let d = 0; d < U; d++) {
    const p = d / U * i;
    for (; u < n.length - 1 && a + n[u][2] < p; ) a += n[u++][2];
    const [f, m, x] = n[u], M = x ? Math.min(1, Math.max(0, (p - a) / x)) : 0;
    h.push([f[0] + (m[0] - f[0]) * M, f[1] + (m[1] - f[1]) * M]);
  }
  const c = I(t);
  return h.map(([d, p]) => k([s + (d - r.x) * e, l + (p - r.y) * o], c, t.rotate));
}
function z(t, r) {
  const e = I(t);
  if (t.outline && t.outlineBox) {
    const f = st(t), m = r[0] - e[0], x = r[1] - e[1], M = Math.hypot(m, x) || 1, B = m / M, b = x / M;
    let S = null, O = -1 / 0;
    for (const [w, C] of f) {
      const v = w - e[0], y = C - e[1], A = v * B + y * b - Math.abs(v * b - y * B) * 1.5;
      A > O && (O = A, S = [w, C]);
    }
    if (S) return S;
  }
  const o = k(r, e, -t.rotate), s = o[0] - e[0], l = o[1] - e[1], h = Math.hypot(s, l);
  if (!h) return e;
  const n = s / h, i = l / h, u = [], a = t.x, c = t.x + t.width, d = t.y, p = t.y + t.height;
  if (n) for (const f of [a, c]) {
    const m = (f - e[0]) / n, x = e[1] + m * i;
    x >= d && x <= p && m > 0 && u.push([f, x, m]);
  }
  if (i) for (const f of [d, p]) {
    const m = (f - e[1]) / i, x = e[0] + m * n;
    x >= a && x <= c && m > 0 && u.push([x, f, m]);
  }
  return u.length ? (u.sort((f, m) => f[2] - m[2]), k([u[0][0], u[0][1]], e, t.rotate)) : e;
}
const j = (t, r) => k([t.x + (r.x ?? 0.5) * t.width, t.y + (r.y ?? 0.5) * t.height], I(t), t.rotate);
function R(t, r) {
  if (!t.width || !t.height) return null;
  const e = I(t), o = k(r, e, -t.rotate), s = (o[0] - t.x) / t.width, l = (o[1] - t.y) / t.height, h = Math.min(s, 1 - s, l, 1 - l), n = h === s ? [-1, 0] : h === 1 - s ? [1, 0] : h === l ? [0, -1] : [0, 1], i = t.rotate * Math.PI / 180;
  return [n[0] * Math.cos(i) - n[1] * Math.sin(i), n[0] * Math.sin(i) + n[1] * Math.cos(i)];
}
const X = (t, r) => t === "left" ? [r[0] - 1e5, r[1]] : t === "right" ? [r[0] + 1e5, r[1]] : t === "top" ? [r[0], r[1] - 1e5] : [r[0], r[1] + 1e5], ht = (t) => String(Math.round(t * 100) / 100), at = (t) => t.map(([r, ...e]) => r + e.map(ht).join(" ")).join(" ");
function ct(t, r) {
  const e = [];
  let o = [0, 0];
  for (const [h, ...n] of t) {
    if (h === "M" || h === "L") {
      o = [n[0], n[1]], e.push(o);
      continue;
    }
    const i = 32;
    for (let u = 1; u <= i; u++) {
      const a = u / i, c = 1 - a;
      h === "C" ? e.push([c * c * c * o[0] + 3 * c * c * a * n[0] + 3 * c * a * a * n[2] + a * a * a * n[4], c * c * c * o[1] + 3 * c * c * a * n[1] + 3 * c * a * a * n[3] + a * a * a * n[5]]) : h === "Q" && e.push([c * c * o[0] + 2 * c * a * n[0] + a * a * n[2], c * c * o[1] + 2 * c * a * n[1] + a * a * n[3]]);
    }
    o = [n[n.length - 2], n[n.length - 1]];
  }
  const s = e.slice(1).map((h, n) => Math.hypot(h[0] - e[n][0], h[1] - e[n][1]));
  let l = s.reduce((h, n) => h + n, 0) * r;
  for (let h = 0; h < s.length; h++) {
    if (l <= s[h] || h === s.length - 1) {
      const n = s[h] ? Math.min(1, l / s[h]) : 0;
      return [e[h][0] + (e[h + 1][0] - e[h][0]) * n, e[h][1] + (e[h + 1][1] - e[h][1]) * n];
    }
    l -= s[h];
  }
  return e[0] ?? [0, 0];
}
function lt(t, r) {
  const e = t.map((s) => ({ x: s.x, y: s.y, width: s.width, height: s.height, id: s.id, groupId: s.groupId, linked: r.has(s.id) })), o = F(e);
  return (o ? e.slice(0, e.indexOf(o)) : e).map((s) => s.id);
}
function ft(t, { only: r } = {}) {
  const e = it(t), o = new Map(e.map((i) => [i.id, i])), s = rt(t), l = /* @__PURE__ */ new Set();
  for (const i of s)
    l.add(String(i.parentId)), l.add(String(i.childId));
  const h = r ? new Set(Array.from(r, String)) : null, n = [];
  for (const i of s) {
    const u = String(i.id ?? `${i.parentId}->${i.childId}`);
    if (h && !h.has(u) && !h.has(`${i.parentId}->${i.childId}`)) continue;
    const a = o.get(String(i.parentId)), c = o.get(String(i.childId));
    if (!a || !c || i.targetPoint) continue;
    const d = et(i), p = P(i.lineWidth, 0) || 3, f = I(a), m = I(c), x = i.sourceAnchor ? j(a, i.sourceAnchor) : z(a, m), M = i.targetAnchor ? j(c, i.targetAnchor) : z(c, f), B = i.showParentArrow === !0, b = i.showChildArrow !== !1, S = W(p), O = d === "orthogonal" ? e.filter((g) => g !== a && g !== c && !g.ignored && g.width > 0 && g.height > 0).map((g) => ({ x: g.x, y: g.y, width: g.width, height: g.height, ...g.groupId && { group: g.groupId }, ...g.groupId && l.has(g.id) && { linked: !0 }, ...g.words })) : null, w = V({
      type: d,
      p1: x,
      p2: M,
      c1: f,
      c2: m,
      sourceAnchored: !!i.sourceAnchor,
      targetAnchored: !!i.targetAnchor,
      sourceNormal: () => R(a, x),
      targetNormal: () => R(c, M),
      lineCurviness: i.lineCurviness,
      lineCurveType: i.lineCurveType,
      curveRadius: ot,
      obstacles: O,
      sourceBox: Y(a),
      targetBox: Y(c),
      startPinned: !!i.sourceAnchor,
      endPinned: !!i.targetAnchor,
      settle: (g, T) => g === "source" ? z(a, X(T, f)) : z(c, X(T, m)),
      markerSourceSize: B ? S : 0,
      markerTargetSize: b ? S : 0
    }), C = w[0], v = w[1], y = w[w.length - 1];
    C[1], C[2];
    const A = [y[y.length - 2], y[y.length - 1]], L = x, E = b ? M : A, N = (g, T) => Math.atan2(T[1] - g[1], T[0] - g[0]), H = y[0] === "C" ? [y[3], y[4]] : y[0] === "Q" ? [y[1], y[2]] : (() => {
      const g = w[w.length - 2];
      return [g[g.length - 2], g[g.length - 1]];
    })(), Q = v ? [v[1], v[2]] : A, $ = i.label ? String(i.label) : null, _ = D(i.labelPosition) ? Math.min(0.95, Math.max(0.05, i.labelPosition)) : 0.5;
    n.push({
      id: u,
      from: a.id,
      to: c.id,
      type: d,
      d: at(w),
      commands: w,
      width: p,
      arrowStart: B ? { tip: L, size: S, angle: N(Q, L) } : null,
      arrowEnd: b ? { tip: E, size: S, angle: N(Math.hypot(E[0] - A[0], E[1] - A[1]) > 0.01 ? A : H, E) } : null,
      label: $,
      labelAt: $ ? ct(w, _) : null
    });
  }
  return { under: lt(e, l), lines: n };
}
export {
  rt as associationsOf,
  z as edgeToward,
  it as lineNotesOf,
  et as lineTypeOf,
  lt as notesUnderLines,
  at as pathData,
  ft as slateLineLayout,
  Y as turnedBox
};
//# sourceMappingURL=lines.mjs.map
