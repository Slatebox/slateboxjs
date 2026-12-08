import { w as k } from "./slateboxjs.mjs";
const D = 6, I = 10;
function v(n, t, i, r, o = 0) {
  if (!o) return { l: n, t, r: n + i, b: t + r };
  const s = o * Math.PI / 180, c = Math.abs(Math.cos(s)), e = Math.abs(Math.sin(s)), h = (i * c + r * e) / 2, a = (i * e + r * c) / 2, l = n + i / 2, f = t + r / 2;
  return { l: l - h, t: f - a, r: l + h, b: f + a };
}
const x = (n, t, i) => {
  const r = [];
  return n.forEach((o, s) => r.push([o[t], s], [(o[t] + o[i]) / 2, s], [o[i], s])), r.sort((o, s) => o[0] - s[0]), { v: Float64Array.from(r, (o) => o[0]), box: Int32Array.from(r, (o) => o[1]) };
};
function O(n) {
  return { boxes: n, x: x(n, "l", "r"), y: x(n, "t", "b") };
}
const b = (n, t) => {
  let i = 0, r = n.length;
  for (; i < r; ) {
    const o = i + r >> 1;
    n[o] < t ? i = o + 1 : r = o;
  }
  return i;
};
function E(n, t, i) {
  let r = null, o = i;
  for (const s of t)
    for (let c = b(n.v, s - i); c < n.v.length && n.v[c] < s + i; c++) {
      const e = Math.abs(n.v[c] - s);
      e < o && (o = e, r = n.v[c] - s);
    }
  return r;
}
function _(n, t, i) {
  const r = [], o = (s, c, e) => {
    for (const h of c) {
      let a = null, l = 1 / 0;
      for (let u = b(s.v, h - i); u < s.v.length && s.v[u] <= h + i; u++) {
        const g = Math.abs(s.v[u] - h);
        g < l && (l = g, a = s.v[u]);
      }
      if (a === null) continue;
      let f = e ? t.t : t.l, p = e ? t.b : t.r;
      for (let u = b(s.v, a - 0.01); u < s.v.length && s.v[u] <= a + 0.01; u++) {
        const g = n.boxes[s.box[u]];
        f = Math.min(f, e ? g.t : g.l), p = Math.max(p, e ? g.b : g.r);
      }
      r.push(e ? { x1: a, y1: f, x2: a, y2: p } : { x1: f, y1: a, x2: p, y2: a });
    }
  };
  return o(n.x, [t.l, (t.l + t.r) / 2, t.r], !0), o(n.y, [t.t, (t.t + t.b) / 2, t.b], !1), r;
}
function P(n, t, i) {
  const r = E(n.x, [t.l, (t.l + t.r) / 2, t.r], i), o = E(n.y, [t.t, (t.t + t.b) / 2, t.b], i);
  return { dx: r ?? 0, dy: o ?? 0, snappedX: r !== null, snappedY: o !== null };
}
function B(n, t, i = 8) {
  const r = O(t.map((s) => v(s.x, s.y, s.width, s.height))), o = P(r, v(n.x, n.y, n.width, n.height), i);
  return { x: n.x + o.dx, y: n.y + o.dy };
}
const d = /* @__PURE__ */ new WeakMap(), m = (n, t = n.options?.x ?? 0, i = n.options?.y ?? 0) => v(t, i, n.options?.width || 0, n.options?.height || 0, n.options?.rotate?.rotationAngle || 0);
function A(n) {
  const t = n.slate, r = (t.options?.viewPort ?? {}).alignmentGuides !== !1 && !t.isReadOnly?.() && !t.presentation?.isPresenting?.(), o = n.preDragPosition ?? { x: n.options.x ?? 0, y: n.options.y ?? 0 }, s = /* @__PURE__ */ new Set([n]), c = m(n, o.x, o.y), e = { l: c.l - o.x, t: c.t - o.y, r: c.r - o.x, b: c.b - o.y };
  for (const l of n._groupDragSiblings ?? []) {
    s.add(l.node);
    const f = m(l.node, l.x, l.y);
    e.l = Math.min(e.l, f.l - o.x), e.t = Math.min(e.t, f.t - o.y), e.r = Math.max(e.r, f.r - o.x), e.b = Math.max(e.b, f.b - o.y);
  }
  const h = [];
  if (r) {
    let l = null;
    try {
      l = t.canvas?.viewbox?.();
    } catch {
    }
    const f = l ? Math.max(l.width, l.height) : 0;
    for (const p of t.nodes?.allNodes ?? []) {
      if (s.has(p) || !p?.options) continue;
      const u = m(p);
      l && (u.r < l.x - f || u.l > l.x + l.width + f || u.b < l.y - f || u.t > l.y + l.height + f) || h.push(u);
    }
  }
  const a = { on: r, index: O(h), off: e, group: null, lines: [] };
  return d.set(n, a), a;
}
function w(n, t, i, r) {
  if (!i.length && !t.group) return;
  if (!t.group) {
    const e = n.canvas;
    if (!e?.group) return;
    t.group = e.group().attr({ "pointer-events": "none", "data-sb-guides": "" });
  }
  t.group.front?.();
  const o = n.options?.containerStyle?.backgroundColor, s = /^#[0-9a-f]{3,6}$/i.test(o || "") && k(o) === "#ffffff" ? "#ff6fae" : "#e5177b", c = 1 / r;
  i.slice(0, 6).forEach((e, h) => {
    let a = t.lines[h];
    a || (a = t.lines[h] = t.group.line(0, 0, 0, 0).attr({ "data-sb-guide": "" })), a.attr({
      x1: e.x1,
      y1: e.y1,
      x2: e.x2,
      y2: e.y2,
      stroke: s,
      "stroke-width": c,
      "stroke-dasharray": `${4 * c} ${3 * c}`,
      display: null
    });
  });
  for (let e = i.length; e < t.lines.length; e++) t.lines[e].attr("display", "none");
}
function C(n, t, i, r) {
  const o = n.slate, s = o.grid?.snapPoint?.(t, i) ?? { x: t, y: i }, c = d.get(n) ?? A(n), e = r?.detail?.event ?? r;
  if (!c.on || e?.altKey)
    return w(o, c, [], 1), s;
  const h = o.getZoom?.() || 1, a = !!o.options?.viewPort?.snapToObjects, f = (typeof e?.type == "string" && e.type.indexOf("touch") === 0 ? I : D) / h, p = (y, M) => ({ l: y + c.off.l, t: M + c.off.t, r: y + c.off.r, b: M + c.off.b });
  let u = s.x, g = s.y;
  if (a) {
    const y = P(c.index, p(t, i), f);
    y.snappedX && (u = t + y.dx), y.snappedY && (g = i + y.dy);
  }
  return w(o, c, _(c.index, p(u, g), a ? 0.01 : f), h), { x: u, y: g };
}
function G(n) {
  const t = d.get(n);
  t && w(n.slate, t, [], 1);
}
function N(n) {
  const t = d.get(n);
  d.delete(n), t?.group?.remove?.();
}
export {
  D as GUIDE_TOLERANCE_PX,
  I as GUIDE_TOLERANCE_TOUCH_PX,
  O as buildGuideIndex,
  N as end,
  _ as guideLines,
  G as hide,
  E as nearestStop,
  C as place,
  v as rotatedBox,
  P as snapBox,
  B as snapRectToNeighbors
};
//# sourceMappingURL=alignGuides-C1mnOd_V.mjs.map
