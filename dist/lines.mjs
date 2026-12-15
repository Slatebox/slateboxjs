import { f as F, c as G, m as V } from "./connectorPath-C3qJT6a6.mjs";
import { n as W, r as Z, s as q, e as J } from "./ShapeRegistry-a23FQktT.mjs";
import { parseShapePath as K, flattenShape as tt } from "./shapes.mjs";
const X = (t) => typeof t == "number" && Number.isFinite(t), P = (t, n = 0) => X(Number(t)) && t !== null && t !== "" ? Number(t) : n, et = { bezier: "curved", curved: "curved", orthogonal: "orthogonal", straight: "straight", linear: "straight" }, ot = (t) => t?.lineType && et[String(t.lineType)] || "curved", nt = 30;
function it(t) {
  const n = { outline: null, outlineBox: null, outlinePath: null, keepAspect: !1 };
  if (t.svgContent || t.image) return n;
  const e = Z(t.shape, t.vectorPath);
  if (!e) return n;
  const i = P(t.width), s = P(t.height), l = q(e, i, s);
  let a;
  try {
    const o = K(l ? l.path : e.path);
    a = tt(o).map((u, h) => o[h]?.[o[h].length - 1]?.c === "Z" && u.length > 1 ? [...u, u[0]] : u);
  } catch {
    return n;
  }
  if (!a.length) return n;
  let r;
  if (l) r = { x: 0, y: 0, width: i, height: s };
  else {
    const o = a.flat().map((y) => y[0]), u = a.flat().map((y) => y[1]), h = Math.min(...o), c = Math.min(...u);
    if (r = { x: h, y: c, width: Math.max(...o) - h, height: Math.max(...u) - c }, !(r.width > 0) || !(r.height > 0)) return n;
  }
  return { outline: a, outlineBox: r, outlinePath: l ? l.path : e.path, keepAspect: String(t.vectorPath || t.shape || "").toLowerCase() === "circle" };
}
function rt(t) {
  const n = [];
  for (const e of Array.isArray(t?.nodes) ? t.nodes : []) {
    const i = e?.options ?? e;
    if (!i || i.id === void 0 || i.id === null) continue;
    const s = P(typeof i.rotate == "object" && i.rotate ? i.rotate.rotationAngle : i.rotate, 0);
    n.push({
      id: String(i.id),
      ...W(i, 0),
      width: P(i.width),
      height: P(i.height),
      ...i.groupId ? { groupId: String(i.groupId) } : {},
      rotate: s,
      ignored: !!(i.isComment || i.hidden),
      ...i.textYAlign === "top" && i.text ? { words: { text: String(i.text), fontSize: i.fontSize, lineHeight: i.lineHeight, textXAlign: i.textXAlign, textYAlign: "top" } } : {},
      ...it(i)
    });
  }
  return n;
}
function st(t) {
  const n = /* @__PURE__ */ new Set(), e = [];
  for (const i of Array.isArray(t?.nodes) ? t.nodes : [])
    for (const s of i?.relationships?.associations ?? []) {
      if (!s || s.parentId == null || s.childId == null) continue;
      const l = s.id ? `id:${s.id}` : `${s.parentId}->${s.childId}`;
      n.has(l) || (n.add(l), e.push(s));
    }
  return e;
}
const v = (t, n, e) => {
  if (!e) return t;
  const i = e * Math.PI / 180, s = Math.cos(i), l = Math.sin(i), a = t[0] - n[0], r = t[1] - n[1];
  return [n[0] + a * s - r * l, n[1] + a * l + r * s];
}, A = (t) => [t.x + t.width / 2, t.y + t.height / 2];
function Y(t) {
  if (!t.rotate) return { x: t.x, y: t.y, width: t.width, height: t.height };
  const n = A(t), e = [[t.x, t.y], [t.x + t.width, t.y], [t.x, t.y + t.height], [t.x + t.width, t.y + t.height]].map((r) => v(r, n, t.rotate)), i = e.map((r) => r[0]), s = e.map((r) => r[1]), l = Math.min(...i), a = Math.min(...s);
  return { x: l, y: a, width: Math.max(...i) - l, height: Math.max(...s) - a };
}
const T = /* @__PURE__ */ new Map(), at = 64;
function ht(t) {
  if (!t) return [];
  let n = T.get(t);
  return n || (n = J(t), T.size >= at && T.delete(T.keys().next().value), T.set(t, n)), n;
}
function ct(t) {
  const n = t.outlineBox;
  let e = t.width / n.width, i = t.height / n.height, s = t.x, l = t.y;
  if (t.keepAspect) {
    const o = Math.min(e, i);
    s += (t.width - n.width * o) / 2, l += (t.height - n.height * o) / 2, e = i = o;
  }
  const a = ht(t.outlinePath).map((o) => [o.x, o.y]), r = A(t);
  return a.map(([o, u]) => v([s + (o - n.x) * e, l + (u - n.y) * i], r, t.rotate));
}
function N(t, n) {
  const e = A(t);
  if (t.outline && t.outlineBox) {
    const p = ct(t), g = n[0] - e[0], f = n[1] - e[1], M = Math.hypot(g, f) || 1, k = g / M, I = f / M;
    let w = null, O = -1 / 0;
    for (const [x, B] of p) {
      const b = x - e[0], m = B - e[1], S = b * k + m * I - Math.abs(b * I - m * k) * 1.5;
      S > O && (O = S, w = [x, B]);
    }
    if (w) return w;
  }
  const i = v(n, e, -t.rotate), s = i[0] - e[0], l = i[1] - e[1], a = Math.hypot(s, l);
  if (!a) return e;
  const r = s / a, o = l / a, u = [], h = t.x, c = t.x + t.width, y = t.y, E = t.y + t.height;
  if (r) for (const p of [h, c]) {
    const g = (p - e[0]) / r, f = e[1] + g * o;
    f >= y && f <= E && g > 0 && u.push([p, f, g]);
  }
  if (o) for (const p of [y, E]) {
    const g = (p - e[1]) / o, f = e[0] + g * r;
    f >= h && f <= c && g > 0 && u.push([f, p, g]);
  }
  return u.length ? (u.sort((p, g) => p[2] - g[2]), v([u[0][0], u[0][1]], e, t.rotate)) : e;
}
const j = (t, n) => v([t.x + (n.x ?? 0.5) * t.width, t.y + (n.y ?? 0.5) * t.height], A(t), t.rotate);
function D(t, n) {
  if (!t.width || !t.height) return null;
  const e = A(t), i = v(n, e, -t.rotate), s = (i[0] - t.x) / t.width, l = (i[1] - t.y) / t.height, a = Math.min(s, 1 - s, l, 1 - l), r = a === s ? [-1, 0] : a === 1 - s ? [1, 0] : a === l ? [0, -1] : [0, 1], o = t.rotate * Math.PI / 180;
  return [r[0] * Math.cos(o) - r[1] * Math.sin(o), r[0] * Math.sin(o) + r[1] * Math.cos(o)];
}
const U = (t, n) => t === "left" ? [n[0] - 1e5, n[1]] : t === "right" ? [n[0] + 1e5, n[1]] : t === "top" ? [n[0], n[1] - 1e5] : [n[0], n[1] + 1e5], lt = (t) => String(Math.round(t * 100) / 100), dt = (t) => t.map(([n, ...e]) => n + e.map(lt).join(" ")).join(" ");
function ut(t, n) {
  const e = [];
  let i = [0, 0];
  for (const [a, ...r] of t) {
    if (a === "M" || a === "L") {
      i = [r[0], r[1]], e.push(i);
      continue;
    }
    const o = 32;
    for (let u = 1; u <= o; u++) {
      const h = u / o, c = 1 - h;
      a === "C" ? e.push([c * c * c * i[0] + 3 * c * c * h * r[0] + 3 * c * h * h * r[2] + h * h * h * r[4], c * c * c * i[1] + 3 * c * c * h * r[1] + 3 * c * h * h * r[3] + h * h * h * r[5]]) : a === "Q" && e.push([c * c * i[0] + 2 * c * h * r[0] + h * h * r[2], c * c * i[1] + 2 * c * h * r[1] + h * h * r[3]]);
    }
    i = [r[r.length - 2], r[r.length - 1]];
  }
  const s = e.slice(1).map((a, r) => Math.hypot(a[0] - e[r][0], a[1] - e[r][1]));
  let l = s.reduce((a, r) => a + r, 0) * n;
  for (let a = 0; a < s.length; a++) {
    if (l <= s[a] || a === s.length - 1) {
      const r = s[a] ? Math.min(1, l / s[a]) : 0;
      return [e[a][0] + (e[a + 1][0] - e[a][0]) * r, e[a][1] + (e[a + 1][1] - e[a][1]) * r];
    }
    l -= s[a];
  }
  return e[0] ?? [0, 0];
}
function gt(t, n) {
  const e = t.map((s) => ({ x: s.x, y: s.y, width: s.width, height: s.height, id: s.id, groupId: s.groupId, linked: n.has(s.id) })), i = F(e);
  return (i ? e.slice(0, e.indexOf(i)) : e).map((s) => s.id);
}
function xt(t, { only: n } = {}) {
  const e = rt(t), i = new Map(e.map((o) => [o.id, o])), s = st(t), l = /* @__PURE__ */ new Set();
  for (const o of s)
    l.add(String(o.parentId)), l.add(String(o.childId));
  const a = n ? new Set(Array.from(n, String)) : null, r = [];
  for (const o of s) {
    const u = String(o.id ?? `${o.parentId}->${o.childId}`);
    if (a && !a.has(u) && !a.has(`${o.parentId}->${o.childId}`)) continue;
    const h = i.get(String(o.parentId)), c = i.get(String(o.childId));
    if (!h || !c || o.targetPoint) continue;
    const y = ot(o), E = P(o.lineWidth, 0) || 3, p = A(h), g = A(c), f = o.sourceAnchor ? j(h, o.sourceAnchor) : N(h, g), M = o.targetAnchor ? j(c, o.targetAnchor) : N(c, p), k = o.showParentArrow === !0, I = o.showChildArrow !== !1, w = V(E), O = y === "orthogonal" ? e.filter((d) => d !== h && d !== c && !d.ignored && d.width > 0 && d.height > 0).map((d) => ({ x: d.x, y: d.y, width: d.width, height: d.height, ...d.groupId && { group: d.groupId }, ...d.groupId && l.has(d.id) && { linked: !0 }, ...d.words })) : null, x = G({
      type: y,
      p1: f,
      p2: M,
      c1: p,
      c2: g,
      sourceAnchored: !!o.sourceAnchor,
      targetAnchored: !!o.targetAnchor,
      sourceNormal: () => D(h, f),
      targetNormal: () => D(c, M),
      lineCurviness: o.lineCurviness,
      lineCurveType: o.lineCurveType,
      curveRadius: nt,
      obstacles: O,
      sourceBox: Y(h),
      targetBox: Y(c),
      startPinned: !!o.sourceAnchor,
      endPinned: !!o.targetAnchor,
      settle: (d, C) => d === "source" ? N(h, U(C, p)) : N(c, U(C, g)),
      markerSourceSize: k ? w : 0,
      markerTargetSize: I ? w : 0
    }), B = x[0], b = x[1], m = x[x.length - 1];
    B[1], B[2];
    const S = [m[m.length - 2], m[m.length - 1]], L = f, z = I ? M : S, $ = (d, C) => Math.atan2(C[1] - d[1], C[0] - d[0]), _ = m[0] === "C" ? [m[3], m[4]] : m[0] === "Q" ? [m[1], m[2]] : (() => {
      const d = x[x.length - 2];
      return [d[d.length - 2], d[d.length - 1]];
    })(), H = b ? [b[1], b[2]] : S, R = o.label ? String(o.label) : null, Q = X(o.labelPosition) ? Math.min(0.95, Math.max(0.05, o.labelPosition)) : 0.5;
    r.push({
      id: u,
      from: h.id,
      to: c.id,
      type: y,
      d: dt(x),
      commands: x,
      width: E,
      arrowStart: k ? { tip: L, size: w, angle: $(H, L) } : null,
      arrowEnd: I ? { tip: z, size: w, angle: $(Math.hypot(z[0] - S[0], z[1] - S[1]) > 0.01 ? S : _, z) } : null,
      label: R,
      labelAt: R ? ut(x, Q) : null
    });
  }
  return { under: gt(e, l), lines: r };
}
export {
  st as associationsOf,
  N as edgeToward,
  rt as lineNotesOf,
  ot as lineTypeOf,
  gt as notesUnderLines,
  dt as pathData,
  xt as slateLineLayout,
  Y as turnedBox
};
//# sourceMappingURL=lines.mjs.map
