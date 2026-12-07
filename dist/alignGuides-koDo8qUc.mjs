import { w as k } from "./slateboxjs.mjs";
const _ = 6, A = 10;
function b(n, t, e, r, o = 0) {
  if (!o) return { l: n, t, r: n + e, b: t + r };
  const i = o * Math.PI / 180, c = Math.abs(Math.cos(i)), s = Math.abs(Math.sin(i)), l = (e * c + r * s) / 2, f = (e * s + r * c) / 2, a = n + e / 2, u = t + r / 2;
  return { l: a - l, t: u - f, r: a + l, b: u + f };
}
const w = (n, t, e) => {
  const r = [];
  return n.forEach((o, i) => r.push([o[t], i], [(o[t] + o[e]) / 2, i], [o[e], i])), r.sort((o, i) => o[0] - i[0]), { v: Float64Array.from(r, (o) => o[0]), box: Int32Array.from(r, (o) => o[1]) };
};
function E(n) {
  return { boxes: n, x: w(n, "l", "r"), y: w(n, "t", "b") };
}
const O = (n, t) => {
  let e = 0, r = n.length;
  for (; e < r; ) {
    const o = e + r >> 1;
    n[o] < t ? e = o + 1 : r = o;
  }
  return e;
};
function M(n, t, e) {
  let r = null, o = e;
  for (const i of t)
    for (let c = O(n.v, i - e); c < n.v.length && n.v[c] < i + e; c++) {
      const s = Math.abs(n.v[c] - i);
      s < o && (o = s, r = n.v[c] - i);
    }
  return r;
}
function D(n, t, e) {
  const r = [], o = (i, c, s) => {
    for (const l of c) {
      let f = s ? t.t : t.l, a = s ? t.b : t.r, u = !1;
      for (let p = O(i.v, l - e); p < i.v.length && i.v[p] <= l + e; p++) {
        const h = n.boxes[i.box[p]];
        u = !0, f = Math.min(f, s ? h.t : h.l), a = Math.max(a, s ? h.b : h.r);
      }
      u && r.push(s ? { x1: l, y1: f, x2: l, y2: a } : { x1: f, y1: l, x2: a, y2: l });
    }
  };
  return o(n.x, [t.l, (t.l + t.r) / 2, t.r], !0), o(n.y, [t.t, (t.t + t.b) / 2, t.b], !1), r;
}
function P(n, t, e) {
  const r = M(n.x, [t.l, (t.l + t.r) / 2, t.r], e), o = M(n.y, [t.t, (t.t + t.b) / 2, t.b], e);
  return { dx: r ?? 0, dy: o ?? 0, snappedX: r !== null, snappedY: o !== null };
}
function B(n, t, e = 8) {
  const r = E(t.map((i) => b(i.x, i.y, i.width, i.height))), o = P(r, b(n.x, n.y, n.width, n.height), e);
  return { x: n.x + o.dx, y: n.y + o.dy };
}
const y = /* @__PURE__ */ new WeakMap(), m = (n, t = n.options?.x ?? 0, e = n.options?.y ?? 0) => b(t, e, n.options?.width || 0, n.options?.height || 0, n.options?.rotate?.rotationAngle || 0);
function I(n) {
  const t = n.slate, r = (t.options?.viewPort ?? {}).alignmentGuides !== !1 && !t.isReadOnly?.() && !t.presentation?.isPresenting?.(), o = n.preDragPosition ?? { x: n.options.x ?? 0, y: n.options.y ?? 0 }, i = /* @__PURE__ */ new Set([n]), c = m(n, o.x, o.y), s = { l: c.l - o.x, t: c.t - o.y, r: c.r - o.x, b: c.b - o.y };
  for (const a of n._groupDragSiblings ?? []) {
    i.add(a.node);
    const u = m(a.node, a.x, a.y);
    s.l = Math.min(s.l, u.l - o.x), s.t = Math.min(s.t, u.t - o.y), s.r = Math.max(s.r, u.r - o.x), s.b = Math.max(s.b, u.b - o.y);
  }
  const l = [];
  if (r) {
    let a = null;
    try {
      a = t.canvas?.viewbox?.();
    } catch {
    }
    const u = a ? Math.max(a.width, a.height) : 0;
    for (const p of t.nodes?.allNodes ?? []) {
      if (i.has(p) || !p?.options) continue;
      const h = m(p);
      a && (h.r < a.x - u || h.l > a.x + a.width + u || h.b < a.y - u || h.t > a.y + a.height + u) || l.push(h);
    }
  }
  const f = { on: r, index: E(l), off: s, group: null, lines: [] };
  return y.set(n, f), f;
}
function x(n, t, e, r) {
  if (!e.length && !t.group) return;
  if (!t.group) {
    const s = n.canvas;
    if (!s?.group) return;
    t.group = s.group().attr({ "pointer-events": "none", "data-sb-guides": "" });
  }
  t.group.front?.();
  const o = n.options?.containerStyle?.backgroundColor, i = /^#[0-9a-f]{3,6}$/i.test(o || "") && k(o) === "#ffffff" ? "#ff6fae" : "#e5177b", c = 1 / r;
  e.slice(0, 6).forEach((s, l) => {
    let f = t.lines[l];
    f || (f = t.lines[l] = t.group.line(0, 0, 0, 0).attr({ "data-sb-guide": "" })), f.attr({
      x1: s.x1,
      y1: s.y1,
      x2: s.x2,
      y2: s.y2,
      stroke: i,
      "stroke-width": c,
      "stroke-dasharray": `${4 * c} ${3 * c}`,
      display: null
    });
  });
  for (let s = e.length; s < t.lines.length; s++) t.lines[s].attr("display", "none");
}
function C(n, t, e, r) {
  const o = n.slate, i = o.grid?.snapPoint?.(t, e) ?? { x: t, y: e }, c = y.get(n) ?? I(n), s = r?.detail?.event ?? r;
  if (!c.on || s?.altKey)
    return x(o, c, [], 1), i;
  const l = o.getZoom?.() || 1, f = !!o.options?.viewPort?.snapToObjects, u = (typeof s?.type == "string" && s.type.indexOf("touch") === 0 ? A : _) / l, p = (g, v) => ({ l: g + c.off.l, t: v + c.off.t, r: g + c.off.r, b: v + c.off.b });
  let h = i.x, d = i.y;
  if (f) {
    const g = P(c.index, p(t, e), u);
    g.snappedX && (h = t + g.dx), g.snappedY && (d = e + g.dy);
  }
  return x(o, c, D(c.index, p(h, d), f ? 0.01 : 0.5 / l), l), { x: h, y: d };
}
function G(n) {
  const t = y.get(n);
  t && x(n.slate, t, [], 1);
}
function N(n) {
  const t = y.get(n);
  y.delete(n), t?.group?.remove?.();
}
export {
  _ as GUIDE_TOLERANCE_PX,
  A as GUIDE_TOLERANCE_TOUCH_PX,
  E as buildGuideIndex,
  N as end,
  D as guideLines,
  G as hide,
  M as nearestStop,
  C as place,
  b as rotatedBox,
  P as snapBox,
  B as snapRectToNeighbors
};
//# sourceMappingURL=alignGuides-koDo8qUc.mjs.map
