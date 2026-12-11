import { e as _t, E as ye, o as q, B as Ct, G as cn, a as B, M as oe, S as Is, P as Ls, b as zs, L as Gs, g as Zo, c as Bs, d as be, r as Ye, s as Ze, p as ve, t as hn, R as Fs, C as Hs, f as $s, h as Us } from "./ShapeRegistry-tOvKZKqP.mjs";
import { c as Ws, s as Ys } from "./connectorPath-Bx1yE8EO.mjs";
import { a as we, n as ie, s as Dn, f as Zs, b as Xs, N as In, c as Vs, d as js, p as Xo, m as qs, e as Ks, M as Wt, i as kt, g as Ln, h as Tt, j as Js, k as Qs, l as tr, o as er, q as nr, A as or, r as ir, t as zn, u as sr, E as It, v as Vo, w as rr, x as jo, y as ar, D as Gn, z as lr, B as cr, C as hr, T as st, F as qo, G as Ko, H as dr, I as ur, J as fr, K as pr, L as gr, O as mt, P as mr, Q as yr, R as Jo, S as Bn, U as br, V as vr, W as Qo, X as wr, Y as xr, Z as Sr, _ as Fn, $ as Ar, a0 as Xe, a1 as Cr, a2 as Er, a3 as _r, a4 as ti, a5 as kr, a6 as lt, a7 as Tr, a8 as Mr, a9 as Rr } from "./describe-DvKlwZ3i.mjs";
import { aa as Ed, ab as _d, ac as kd, ad as Td, ae as Md, af as Rd, ag as Nd, ah as Od, ai as Pd, aj as Dd, ak as Id, al as Ld } from "./describe-DvKlwZ3i.mjs";
import { shapeTextBox as Nr } from "./shapes.mjs";
var Hn = (i) => (i.changedTouches && (i = i.changedTouches[0]), {
  x: i.clientX,
  y: i.clientY
}), Or = class {
  constructor(i) {
    i.remember("_draggable", this), this.el = i, this.drag = this.drag.bind(this), this.startDrag = this.startDrag.bind(this), this.endDrag = this.endDrag.bind(this);
  }
  init(i) {
    i ? (this.el.on("mousedown.drag", this.startDrag), this.el.on("touchstart.drag", this.startDrag, { passive: !1 })) : (this.el.off("mousedown.drag"), this.el.off("touchstart.drag"));
  }
  startDrag(i) {
    const t = !i.type.indexOf("mouse");
    if (t && i.which !== 1 && i.buttons !== 0 || this.el.dispatch("beforedrag", {
      event: i,
      handler: this
    }).defaultPrevented) return;
    i.preventDefault(), i.stopPropagation(), this.init(!1), this.box = this.el.bbox(), this.lastClick = this.el.point(Hn(i));
    const e = (t ? "mousemove" : "touchmove") + ".drag", n = (t ? "mouseup" : "touchend") + ".drag";
    q(window, e, this.drag, this, { passive: !1 }), q(window, n, this.endDrag, this, { passive: !1 }), this.el.fire("dragstart", {
      event: i,
      handler: this,
      box: this.box
    });
  }
  drag(i) {
    const { box: t, lastClick: e } = this, n = this.el.point(Hn(i)), o = n.x - e.x, s = n.y - e.y;
    if (!o && !s) return t;
    const r = t.x + o, a = t.y + s;
    this.box = new Ct(r, a, t.w, t.h), this.lastClick = n, !this.el.dispatch("dragmove", {
      event: i,
      handler: this,
      box: this.box,
      dx: o,
      dy: s
    }).defaultPrevented && this.move(r, a);
  }
  move(i, t) {
    this.el.type === "svg" ? cn.prototype.move.call(this.el, i, t) : this.el.move(i, t);
  }
  endDrag(i) {
    this.drag(i), this.el.fire("dragend", {
      event: i,
      handler: this,
      box: this.box
    }), B(window, "mousemove.drag"), B(window, "touchmove.drag"), B(window, "mouseup.drag"), B(window, "touchend.drag"), this.init(!0);
  }
};
_t(ye, { draggable(i = !0) {
  return (this.remember("_draggable") || new Or(this)).init(i), this;
} });
var Mt = (i) => i.touches || [{
  clientX: i.clientX,
  clientY: i.clientY
}];
_t(Is, { panZoom(i) {
  if (this.off(".panZoom"), i === !1) return this;
  i = i ?? {};
  const t = i.zoomFactor ?? 2, e = i.zoomMin ?? Number.MIN_VALUE, n = i.zoomMax ?? Number.MAX_VALUE, o = i.wheelZoom ?? !0, s = i.pinchZoom ?? !0, r = i.panning ?? !0, a = i.panButton ?? 0, l = i.oneFingerPan ?? !1, c = i.margins ?? !1, h = i.wheelZoomDeltaModeLinePixels ?? 17, d = i.wheelZoomDeltaModeScreenPixels ?? 53;
  let u, p, f = !1;
  const g = this.viewbox(), y = (C) => {
    if (!c) return C;
    const { top: T, left: _, bottom: k, right: N } = c, { width: O, height: P } = this.attr(["width", "height"]), E = this.node.preserveAspectRatio.baseVal;
    let M = 0, R = 0, z = 0, L = 0;
    if (E.align !== E.SVG_PRESERVEASPECTRATIO_NONE) {
      const W = O / P, at = g.width / g.height;
      if (at !== W) {
        const gt = E.meetOrSlice !== E.SVG_MEETORSLICE_SLICE, K = W > at ? "width" : "height", On = K === "width", Pn = gt && On || !gt && !On, Ds = Pn ? W / at : at / W, tt = C[K] - C[K] * Ds;
        Pn ? E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMIN || E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMID || E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMAX ? (M = tt / 2, R = -tt / 2) : E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMIN || E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMID || E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMAX ? R = -tt : (E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMIN || E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMID || E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (M = tt) : E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMID || E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMID || E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMID ? (z = tt / 2, L = -tt / 2) : E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMIN || E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMIN || E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMIN ? L = -tt : (E.align === E.SVG_PRESERVEASPECTRATIO_XMINYMAX || E.align === E.SVG_PRESERVEASPECTRATIO_XMIDYMAX || E.align === E.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (z = tt);
      }
    }
    const U = g.width + g.x - _ - M, F = g.x + N - C.width - R, j = g.height + g.y - T - z, Q = g.y + k - C.height - L;
    return C.x = Math.min(U, Math.max(F, C.x)), C.y = Math.min(j, Math.max(Q, C.y)), C;
  }, m = function(C) {
    C.preventDefault();
    let T;
    switch (C.deltaMode) {
      case 1:
        T = C.deltaY * h;
        break;
      case 2:
        T = C.deltaY * d;
        break;
      default:
        T = C.deltaY;
    }
    let _ = Math.pow(1 + t, -1 * T / 100) * this.zoom();
    const k = this.point(C.clientX, C.clientY);
    if (_ > n && (_ = n), _ < e && (_ = e), this.dispatch("zoom", {
      level: _,
      focus: k
    }).defaultPrevented) return this;
    if (this.zoom(_, k), c) {
      const N = y(this.viewbox());
      this.viewbox(N);
    }
    this.dispatch("afterZoom", {
      box: this.viewbox(),
      focus: k
    });
  }, b = function(C) {
    if (p = Mt(C), p.length < 2) {
      r && l && v.call(this, C);
      return;
    }
    r && l && A.call(this, C), C.preventDefault(), !this.dispatch("pinchZoomStart", { event: C }).defaultPrevented && (this.off("touchstart.panZoom", b), f = !0, q(document, "touchmove.panZoom", x, this, { passive: !1 }), q(document, "touchend.panZoom", w, this, { passive: !1 }));
  }, w = function(C) {
    C.preventDefault();
    const T = Mt(C);
    T.length > 1 || (f = !1, this.dispatch("pinchZoomEnd", { event: C }), B(document, "touchmove.panZoom", x), B(document, "touchend.panZoom", w), this.on("touchstart.panZoom", b), T.length && r && l && v.call(this, C));
  }, x = function(C) {
    C.preventDefault();
    const T = Mt(C), _ = this.zoom();
    let k = Math.sqrt(Math.pow(p[0].clientX - p[1].clientX, 2) + Math.pow(p[0].clientY - p[1].clientY, 2)) / Math.sqrt(Math.pow(T[0].clientX - T[1].clientX, 2) + Math.pow(T[0].clientY - T[1].clientY, 2));
    (_ < e && k > 1 || _ > n && k < 1) && (k = 1);
    const N = {
      x: T[0].clientX + 0.5 * (T[1].clientX - T[0].clientX),
      y: T[0].clientY + 0.5 * (T[1].clientY - T[0].clientY)
    }, O = {
      x: p[0].clientX + 0.5 * (p[1].clientX - p[0].clientX),
      y: p[0].clientY + 0.5 * (p[1].clientY - p[0].clientY)
    }, P = this.point(N.x, N.y), E = this.point(2 * N.x - O.x, 2 * N.y - O.y), M = new Ct(this.viewbox()).transform(new oe().translate(-E.x, -E.y).scale(k, 0, 0).translate(P.x, P.y));
    y(M), this.viewbox(M), p = T, this.dispatch("zoom", {
      box: M,
      focus: E
    }), this.dispatch("afterZoom", {
      box: this.viewbox(),
      focus: E
    });
  }, v = function(C) {
    C.type.indexOf("mouse") > -1 && C.button !== a && C.which !== a + 1 || (p = Mt(C), !f && (this.dispatch("panStart", { event: C }).defaultPrevented || (C.preventDefault(), this.off("mousedown.panZoom", v), u = {
      x: p[0].clientX,
      y: p[0].clientY
    }, q(document, "touchmove.panZoom mousemove.panZoom", S, this, { passive: !1 }), q(document, "touchend.panZoom mouseup.panZoom", A, this, { passive: !1 }))));
  }, A = function(C) {
    C.preventDefault(), B(document, "touchmove.panZoom mousemove.panZoom", S), B(document, "touchend.panZoom mouseup.panZoom", A), this.on("mousedown.panZoom", v), this.dispatch("panEnd", { event: C });
  }, S = function(C) {
    C.preventDefault();
    const T = Mt(C), _ = {
      x: T[0].clientX,
      y: T[0].clientY
    }, k = this.point(_.x, _.y), N = this.point(u.x, u.y), O = [N.x - k.x, N.y - k.y];
    if (!O[0] && !O[1]) return;
    const P = new Ct(this.viewbox()).transform(new oe().translate(O[0], O[1]));
    u = _, y(P), !this.dispatch("panning", {
      box: P,
      event: C
    }).defaultPrevented && this.viewbox(P);
  };
  return o && this.on("wheel.panZoom", m, this, { passive: !1 }), s && this.on("touchstart.panZoom", b, this, { passive: !1 }), r && this.on("mousedown.panZoom", v, this, { passive: !1 }), this;
} });
function vt(i, t, e, n = null) {
  return function(o) {
    o.preventDefault(), o.stopPropagation();
    var s = o.pageX || o.touches[0].pageX, r = o.pageY || o.touches[0].pageY;
    t.fire(i, {
      x: s,
      y: r,
      event: o,
      index: n,
      points: e
    });
  };
}
function Ve([i, t], { a: e, b: n, c: o, d: s, e: r, f: a }) {
  return [i * e + t * o + r, i * n + t * s + a];
}
var ei = class {
  constructor(i) {
    this.el = i, i.remember("_selectHandler", this), this.selection = new cn(), this.order = [
      "lt",
      "t",
      "rt",
      "r",
      "rb",
      "b",
      "lb",
      "l",
      "rot"
    ], this.mutationHandler = this.mutationHandler.bind(this);
    const t = Zo();
    this.observer = new t.MutationObserver(this.mutationHandler);
  }
  init(i = {}) {
    this.createHandle = i.createHandle || this.createHandleFn, this.createRot = i.createRot || this.createRotFn, this.updateHandle = i.updateHandle || this.updateHandleFn, this.updateRot = i.updateRot || this.updateRotFn, this.handles = i.handles ? [...i.handles] : [...this.order], this.el.root().put(this.selection), this.updatePoints(), this.createSelection(), this.createResizeHandles(), this.updateResizeHandles(), this.createRotationHandle(), this.updateRotationHandle(), this.observer.observe(this.el.node, { attributes: !0 });
  }
  active(i, t) {
    if (!i) {
      this.selection.clear().remove(), this.observer.disconnect();
      return;
    }
    this.init(t);
  }
  createSelection() {
    this.selection.polygon(this.handlePoints).addClass("svg_select_shape");
  }
  updateSelection() {
    this.selection.get(0).plot(this.handlePoints);
  }
  createResizeHandles() {
    this.handlePoints.forEach((i, t, e) => {
      const n = this.order[t];
      this.handles.includes(n) && (this.createHandle.call(this, this.selection, i, t, e, n), this.selection.last().addClass("svg_select_handle svg_select_handle_" + n).on("mousedown.selection", vt(n, this.el, this.handlePoints, t)).on("touchstart.selection", vt(n, this.el, this.handlePoints, t), void 0, { passive: !1 }));
    });
  }
  createHandleFn(i) {
    i.polyline();
  }
  updateHandleFn(i, t, e, n) {
    const o = n.at(e - 1), s = n[(e + 1) % n.length], r = t, a = [r[0] - o[0], r[1] - o[1]], l = [r[0] - s[0], r[1] - s[1]], c = Math.sqrt(a[0] * a[0] + a[1] * a[1]), h = Math.sqrt(l[0] * l[0] + l[1] * l[1]), d = [a[0] / c, a[1] / c], u = [l[0] / h, l[1] / h], p = [r[0] - d[0] * 10, r[1] - d[1] * 10], f = [r[0] - u[0] * 10, r[1] - u[1] * 10];
    i.plot([
      p,
      r,
      f
    ]);
  }
  updateResizeHandles() {
    this.handlePoints.forEach((i, t, e) => {
      const n = this.order[t];
      if (!this.handles.includes(n)) return;
      const o = this.selection.findOne(".svg_select_handle_" + n);
      o && this.updateHandle.call(this, o, i, t, e, n);
    });
  }
  createRotFn(i) {
    i.line(), i.circle(5);
  }
  getPoint(i) {
    return this.handlePoints[this.order.indexOf(i)];
  }
  getPointHandle(i) {
    return this.selection.findOne(".svg_select_handle_" + i);
  }
  updateRotFn(i, t) {
    const e = this.getPoint("t");
    i.get(0).plot(e[0], e[1], t[0], t[1]), i.get(1).center(t[0], t[1]);
  }
  createRotationHandle() {
    if (!this.handles.includes("rot")) return;
    const i = this.selection.group().addClass("svg_select_handle_rot").on("mousedown.selection", vt("rot", this.el, this.handlePoints)).on("touchstart.selection", vt("rot", this.el, this.handlePoints), void 0, { passive: !1 });
    this.createRot.call(this, i);
  }
  updateRotationHandle() {
    if (!this.handles.includes("rot")) return;
    const i = this.selection.findOne("g.svg_select_handle_rot");
    i && this.updateRot(i, this.rotationPoint, this.handlePoints);
  }
  updatePoints() {
    const i = this.el.bbox(), t = this.el.root().screenCTM().inverseO().multiplyO(this.el.screenCTM());
    this.handlePoints = this.getHandlePoints(i).map((e) => Ve(e, t)), this.rotationPoint = Ve(this.getRotationPoint(i), t);
  }
  getHandlePoints({ x: i, x2: t, y: e, y2: n, cx: o, cy: s } = this.el.bbox()) {
    return [
      [i, e],
      [o, e],
      [t, e],
      [t, s],
      [t, n],
      [o, n],
      [i, n],
      [i, s]
    ];
  }
  getRotationPoint({ y: i, cx: t } = this.el.bbox()) {
    return [t, i - 20];
  }
  mutationHandler() {
    this.updatePoints(), this.updateSelection(), this.updateResizeHandles(), this.updateRotationHandle();
  }
}, Pr = class {
  constructor(i) {
    this.el = i, i.remember("_pointSelectHandler", this), this.selection = new cn(), this.order = [
      "lt",
      "t",
      "rt",
      "r",
      "rb",
      "b",
      "lb",
      "l",
      "rot"
    ], this.mutationHandler = this.mutationHandler.bind(this);
    const t = Zo();
    this.observer = new t.MutationObserver(this.mutationHandler);
  }
  init(i) {
    this.createHandle = i.createHandle || this.createHandleFn, this.updateHandle = i.updateHandle || this.updateHandleFn, this.el.root().put(this.selection), this.updatePoints(), this.createSelection(), this.createPointHandles(), this.updatePointHandles(), this.observer.observe(this.el.node, { attributes: !0 });
  }
  active(i, t) {
    if (!i) {
      this.selection.clear().remove(), this.observer.disconnect();
      return;
    }
    this.init(t);
  }
  createSelection() {
    this.selection.polygon(this.points).addClass("svg_select_shape_pointSelect");
  }
  updateSelection() {
    this.selection.get(0).plot(this.points);
  }
  createPointHandles() {
    this.points.forEach((i, t, e) => {
      this.createHandle.call(this, this.selection, i, t, e), this.selection.get(t + 1).addClass("svg_select_handle_point").on("mousedown.selection", vt("point", this.el, this.points, t)).on("touchstart.selection", vt("point", this.el, this.points, t), void 0, { passive: !1 });
    });
  }
  createHandleFn(i) {
    i.circle(5);
  }
  updateHandleFn(i, t) {
    i.center(t[0], t[1]);
  }
  updatePointHandles() {
    this.points.forEach((i, t, e) => {
      this.updateHandle.call(this, this.selection.get(t + 1), i, t, e);
    });
  }
  updatePoints() {
    const i = this.el.root().screenCTM().inverseO().multiplyO(this.el.screenCTM());
    this.points = this.el.array().map((t) => Ve(t, i));
  }
  mutationHandler() {
    this.updatePoints(), this.updateSelection(), this.updatePointHandles();
  }
}, ni = (i) => function(t = !0, e = {}) {
  typeof t == "object" && (e = t, t = !0);
  let n = this.remember("_" + i.name);
  return n || (t.prototype instanceof ei ? (n = new t(this), t = !0) : n = new i(this), this.remember("_" + i.name, n)), n.active(t, e), this;
};
_t(ye, { select: ni(ei) });
_t([
  Ls,
  zs,
  Gs
], { pointSelect: ni(Pr) });
var Yt = (i) => (i.changedTouches && (i = i.changedTouches[0]), {
  x: i.clientX,
  y: i.clientY
}), oi = (i) => {
  let t = 1 / 0, e = 1 / 0, n = -1 / 0, o = -1 / 0;
  for (let s = 0; s < i.length; s++) {
    const r = i[s];
    t = Math.min(t, r[0]), e = Math.min(e, r[1]), n = Math.max(n, r[0]), o = Math.max(o, r[1]);
  }
  return new Ct(t, e, n - t, o - e);
};
function Dr(i, t, e) {
  const n = [
    [i.x, i.y],
    [i.x + i.width, i.y],
    [i.x + i.width, i.y + i.height],
    [i.x, i.y + i.height]
  ].map(([o, s]) => {
    const r = o - t[0], a = s - t[1], l = r * e, c = a * e;
    return [l + t[0], c + t[1]];
  });
  return oi(n);
}
var $n = class {
  constructor(i) {
    this.el = i, i.remember("_ResizeHandler", this), this.lastCoordinates = null, this.eventType = "", this.lastEvent = null, this.handleResize = this.handleResize.bind(this), this.resize = this.resize.bind(this), this.endResize = this.endResize.bind(this), this.rotate = this.rotate.bind(this), this.movePoint = this.movePoint.bind(this);
  }
  active(i, t) {
    this.preserveAspectRatio = t.preserveAspectRatio ?? !1, this.aroundCenter = t.aroundCenter ?? !1, this.grid = t.grid ?? 0, this.degree = t.degree ?? 0, this.el.off(".resize"), i && (this.el.on([
      "lt.resize",
      "rt.resize",
      "rb.resize",
      "lb.resize",
      "t.resize",
      "r.resize",
      "b.resize",
      "l.resize",
      "rot.resize",
      "point.resize"
    ], this.handleResize), this.lastEvent && (this.eventType === "rot" ? this.rotate(this.lastEvent) : this.eventType === "point" ? this.movePoint(this.lastEvent) : this.resize(this.lastEvent)));
  }
  handleResize(i) {
    this.eventType = i.type;
    const { event: t, index: e, points: n } = i.detail, o = !t.type.indexOf("mouse");
    if (o && (t.which || t.buttons) !== 1 || this.el.dispatch("beforeresize", {
      event: i,
      handler: this
    }).defaultPrevented) return;
    this.box = this.el.bbox(), this.startPoint = this.el.point(Yt(t)), this.index = e, this.points = n.slice();
    const s = (o ? "mousemove" : "touchmove") + ".resize", r = (o ? "mouseup" : "touchcancel.resize touchend") + ".resize";
    i.type === "point" ? q(window, s, this.movePoint) : i.type === "rot" ? q(window, s, this.rotate) : q(window, s, this.resize), q(window, r, this.endResize);
  }
  resize(i) {
    this.lastEvent = i;
    const t = this.snapToGrid(this.el.point(Yt(i)));
    let e = t.x - this.startPoint.x, n = t.y - this.startPoint.y;
    this.preserveAspectRatio && this.aroundCenter && (e *= 2, n *= 2);
    const o = this.box.x + e, s = this.box.y + n, r = this.box.x2 + e, a = this.box.y2 + n;
    let l = new Ct(this.box);
    if (this.eventType.includes("l") && (l.x = Math.min(o, this.box.x2), l.x2 = Math.max(o, this.box.x2)), this.eventType.includes("r") && (l.x = Math.min(r, this.box.x), l.x2 = Math.max(r, this.box.x)), this.eventType.includes("t") && (l.y = Math.min(s, this.box.y2), l.y2 = Math.max(s, this.box.y2)), this.eventType.includes("b") && (l.y = Math.min(a, this.box.y), l.y2 = Math.max(a, this.box.y)), l.width = l.x2 - l.x, l.height = l.y2 - l.y, this.preserveAspectRatio) {
      const c = this.box.width ? l.width / this.box.width : 1, h = this.box.height ? l.height / this.box.height : 1, d = [
        "lt",
        "t",
        "rt",
        "r",
        "rb",
        "b",
        "lb",
        "l"
      ], u = (d.indexOf(this.eventType) + 4) % d.length, p = this.aroundCenter ? [this.box.cx, this.box.cy] : this.points[u];
      let f = this.eventType.includes("t") || this.eventType.includes("b") ? h : c;
      f = this.eventType.length === 2 ? Math.max(c, h) : f, Number.isFinite(f) || (f = 1), l = Dr(this.box, p, f);
    }
    this.el.dispatch("resize", {
      box: new Ct(l),
      angle: 0,
      eventType: this.eventType,
      event: i,
      handler: this
    }).defaultPrevented || this.el.size(l.width, l.height).move(l.x, l.y);
  }
  movePoint(i) {
    this.lastEvent = i;
    const { x: t, y: e } = this.snapToGrid(this.el.point(Yt(i))), n = this.el.array().slice();
    n[this.index] = [t, e], !this.el.dispatch("resize", {
      box: oi(n),
      angle: 0,
      eventType: this.eventType,
      event: i,
      handler: this
    }).defaultPrevented && this.el.plot(n);
  }
  rotate(i) {
    this.lastEvent = i;
    const t = this.startPoint, e = this.el.point(Yt(i)), { cx: n, cy: o } = this.box, s = t.x - n, r = t.y - o, a = e.x - n, l = e.y - o, c = Math.sqrt(s * s + r * r) * Math.sqrt(a * a + l * l);
    if (c === 0) return;
    let h = Math.acos((s * a + r * l) / c) / Math.PI * 180;
    if (!h) return;
    e.x < t.x && (h = -h);
    const d = new oe(this.el), { x: u, y: p } = new Bs(n, o).transformO(d), { rotate: f } = d.decompose(), g = this.snapToAngle(f + h) - f;
    this.el.dispatch("resize", {
      box: this.box,
      angle: g,
      eventType: this.eventType,
      event: i,
      handler: this
    }).defaultPrevented || this.el.transform(d.rotateO(g, u, p));
  }
  endResize(i) {
    this.eventType !== "rot" && this.eventType !== "point" && this.resize(i), this.lastEvent = null, this.eventType = "", B(window, "mousemove.resize touchmove.resize"), B(window, "mouseup.resize touchend.resize");
  }
  snapToGrid(i) {
    return this.grid && (i.x = Math.round(i.x / this.grid) * this.grid, i.y = Math.round(i.y / this.grid) * this.grid), i;
  }
  snapToAngle(i) {
    return this.degree && (i = Math.round(i / this.degree) * this.degree), i;
  }
};
_t(ye, { resize: function(i = !0, t = {}) {
  typeof i == "object" && (t = i, i = !0);
  let e = this.remember("_ResizeHandler");
  return e || (i.prototype instanceof $n ? (e = new i(this), i = !0) : e = new $n(this), this.remember("_resizeHandler", e)), e.active(i, t), this;
} });
function X(i, t, e) {
  try {
    const n = i.node.ownerSVGElement || i.node, o = i.node.getScreenCTM(), s = n.getScreenCTM();
    if (!o || !s)
      return [t, e];
    const r = o.a * t + o.c * e + o.e, a = o.b * t + o.d * e + o.f, l = s.a * s.d - s.b * s.c;
    if (Math.abs(l) < 1e-10)
      return [t, e];
    const c = s.d / l, h = -s.b / l, d = -s.c / l, u = s.a / l, p = (s.c * s.f - s.d * s.e) / l, f = (s.b * s.e - s.a * s.f) / l, g = c * r + d * a + p, y = h * r + u * a + f;
    return [g, y];
  } catch {
    return [t, e];
  }
}
function xe(i, t, e) {
  try {
    const n = i.node.ownerSVGElement || i.node, o = i.node.getScreenCTM(), s = n.getScreenCTM();
    if (!o || !s)
      return [t, e];
    const r = s.a * t + s.c * e + s.e, a = s.b * t + s.d * e + s.f, l = o.a * o.d - o.b * o.c;
    if (Math.abs(l) < 1e-10)
      return [t, e];
    const c = o.d / l, h = -o.b / l, d = -o.c / l, u = o.a / l, p = (o.c * o.f - o.d * o.e) / l, f = (o.b * o.e - o.a * o.f) / l, g = c * r + d * a + p, y = h * r + u * a + f;
    return [g, y];
  } catch {
    return [t, e];
  }
}
function Ht(i) {
  const t = i.bbox();
  return X(i, t.cx, t.cy);
}
function Ir(i) {
  const t = i.getScreenCTM && i.getScreenCTM();
  if (!t) return t;
  try {
    let e = i.parentNode;
    for (; e && e.nodeType === 1; ) {
      if (e.hasAttribute && e.hasAttribute("data-sb-animation-host")) {
        const n = e.getScreenCTM && e.getScreenCTM(), o = e.parentNode && e.parentNode.getScreenCTM && e.parentNode.getScreenCTM();
        return !n || !o ? t : o.multiply(n.inverse()).multiply(t);
      }
      if (e.tagName && e.tagName.toLowerCase() === "svg" && !e.ownerSVGElement) break;
      e = e.parentNode;
    }
  } catch {
  }
  return t;
}
function Lr(i, t) {
  try {
    const e = i && i.node;
    let n = e && e.querySelector && e.querySelector("path[data-shape-path]");
    if (!n && e && e.querySelectorAll) {
      let A = 0;
      e.querySelectorAll("svg path:not([data-node-background-path])").forEach((S) => {
        if (typeof S.getTotalLength == "function")
          try {
            const C = S.getBBox(), T = C.width * C.height;
            T > A && (A = T, n = S);
          } catch {
          }
      });
    }
    if (!n || typeof n.getTotalLength != "function") return null;
    const o = n.getTotalLength();
    if (!o || !isFinite(o)) return null;
    let s = n.ownerSVGElement;
    for (; s && s.ownerSVGElement; ) s = s.ownerSVGElement;
    const r = Ir(n), a = s && s.getScreenCTM && s.getScreenCTM();
    if (!s || !r || !a) return null;
    const l = a.inverse(), c = s.createSVGPoint(), h = (A, S) => {
      c.x = A, c.y = S;
      const C = c.matrixTransform(r).matrixTransform(l);
      return [C.x, C.y];
    }, [d, u] = Ht(i), p = t[0] - d, f = t[1] - u, g = Math.sqrt(p * p + f * f) || 1, y = p / g, m = f / g;
    let b = null, w = -1 / 0;
    const x = 96;
    let v = n.__outlineSamples;
    if (!v || n.__outlineLen !== o) {
      v = new Array(x);
      for (let A = 0; A < x; A++) {
        const S = n.getPointAtLength(A / x * o);
        v[A] = [S.x, S.y];
      }
      n.__outlineSamples = v, n.__outlineLen = o;
    }
    for (let A = 0; A < v.length; A++) {
      const [S, C] = h(v[A][0], v[A][1]);
      if (!isFinite(S) || !isFinite(C)) continue;
      const T = S - d, _ = C - u, k = T * y + _ * m, N = Math.abs(T * m - _ * y), O = k - N * 1.5;
      O > w && (w = O, b = [S, C]);
    }
    return b;
  } catch {
    return null;
  }
}
function wt(i, t) {
  const e = Lr(i, t);
  if (e && isFinite(e[0]) && isFinite(e[1])) {
    const y = i.bbox(), [m, b] = X(i, y.cx, y.cy), w = Math.max(y.width, y.height, 1) * 3;
    if (Math.hypot(e[0] - m, e[1] - b) <= w)
      return e;
  }
  const n = i.bbox(), [o, s] = xe(i, t[0], t[1]), r = n.cx, a = n.cy, l = o - r, c = s - a, h = Math.sqrt(l * l + c * c);
  if (h === 0)
    return X(i, r, a);
  const d = l / h, u = c / h;
  let p;
  if (i.type === "circle") {
    const y = parseFloat(i.attr("r")) || 0;
    p = [r + y * d, a + y * u];
  } else if (i.type === "ellipse") {
    const y = parseFloat(i.attr("rx")) || 0, m = parseFloat(i.attr("ry")) || 0, b = Math.atan2(u, d);
    p = [
      r + y * Math.cos(b),
      a + m * Math.sin(b)
    ];
  } else {
    const y = n.x, m = n.x + n.width, b = n.y, w = n.y + n.height, x = [];
    if (d !== 0) {
      const v = (y - r) / d, A = a + v * u;
      A >= b && A <= w && v > 0 && x.push([y, A, v]);
    }
    if (d !== 0) {
      const v = (m - r) / d, A = a + v * u;
      A >= b && A <= w && v > 0 && x.push([m, A, v]);
    }
    if (u !== 0) {
      const v = (b - a) / u, A = r + v * d;
      A >= y && A <= m && v > 0 && x.push([A, b, v]);
    }
    if (u !== 0) {
      const v = (w - a) / u, A = r + v * d;
      A >= y && A <= m && v > 0 && x.push([A, w, v]);
    }
    x.length > 0 ? (x.sort(function(v, A) {
      return v[2] - A[2];
    }), p = [x[0][0], x[0][1]]) : p = [r, a];
  }
  const [f, g] = X(i, p[0], p[1]);
  return isNaN(f) || isNaN(g) || !isFinite(f) || !isFinite(g) ? X(i, r, a) : [f, g];
}
function Un(i, t) {
  const e = i.bbox(), n = e.x + (t.x != null ? t.x : 0.5) * e.width, o = e.y + (t.y != null ? t.y : 0.5) * e.height, [s, r] = X(i, n, o);
  return isNaN(s) || isNaN(r) || !isFinite(s) || !isFinite(r) ? Ht(i) : [s, r];
}
function Wn(i, t) {
  try {
    const e = i.bbox();
    if (!e || !e.width || !e.height) return null;
    const [n, o] = xe(i, t[0], t[1]), s = (n - e.x) / e.width, r = (o - e.y) / e.height, a = s, l = 1 - s, c = r, h = 1 - r, d = Math.min(a, l, c, h);
    let u = 0, p = 0;
    d === a ? u = -1 : d === l ? u = 1 : d === c ? p = -1 : p = 1;
    const f = X(i, e.cx, e.cy), g = X(i, e.cx + u, e.cy + p), y = g[0] - f[0], m = g[1] - f[1], b = Math.hypot(y, m);
    return b > 1e-4 ? [y / b, m / b] : null;
  } catch {
    return null;
  }
}
function Yn(i) {
  try {
    const t = i.bbox();
    if (!t || !(t.width > 0) || !(t.height > 0)) return null;
    const e = [
      X(i, t.x, t.y),
      X(i, t.x + t.width, t.y),
      X(i, t.x, t.y + t.height),
      X(i, t.x + t.width, t.y + t.height)
    ], n = e.map((a) => a[0]), o = e.map((a) => a[1]), s = Math.min(...n), r = Math.min(...o);
    return [s, r].every(isFinite) ? { x: s, y: r, width: Math.max(...n) - s, height: Math.max(...o) - r } : null;
  } catch {
    return null;
  }
}
function dn(i) {
  const t = {};
  if (!i.source || !i.target)
    return [
      ["M", 0, 0],
      ["L", 50, 50]
    ];
  const e = Ht(i.source), n = Ht(i.target);
  i.sourceAnchor ? t.point1 = Un(i.source, i.sourceAnchor) : i.sourceAttach === "center" ? t.point1 = e : t.point1 = wt(i.source, n), i.targetAnchor ? t.point2 = Un(i.target, i.targetAnchor) : i.targetAttach === "center" ? t.point2 = n : t.point2 = wt(i.target, e);
  const o = t.point1, s = t.point2, r = (l, c) => l === "left" ? [c[0] - 1e5, c[1]] : l === "right" ? [c[0] + 1e5, c[1]] : l === "top" ? [c[0], c[1] - 1e5] : [c[0], c[1] + 1e5];
  let a = null;
  if (i.type === "orthogonal" && typeof i.obstacles == "function")
    try {
      a = i.obstacles() || [];
    } catch {
      a = [];
    }
  return Ws({
    type: i.type,
    p1: o,
    p2: s,
    c1: e,
    c2: n,
    sourceAnchored: !!i.sourceAnchor,
    targetAnchored: !!i.targetAnchor,
    sourceNormal: () => Wn(i.source, o),
    targetNormal: () => Wn(i.target, s),
    lineCurviness: i.lineCurviness,
    lineCurveType: i.lineCurveType,
    curveRadius: i.curveRadius,
    obstacles: a,
    sourceBox: a ? Yn(i.source) : null,
    targetBox: a ? Yn(i.target) : null,
    startPinned: !!i.sourceAnchor || i.sourceAttach === "center",
    endPinned: !!i.targetAnchor || i.targetAttach === "center",
    settle: (l, c) => l === "source" ? wt(i.source, r(c, e)) : wt(i.target, r(c, n)),
    markerSourceSize: i.markerSource && i.markerSource.size,
    markerTargetSize: i.markerTarget && i.markerTarget.size
  });
}
function Zn(i, t, e, n, o, s) {
  if (!i || i === "null") return null;
  const a = Math.max(12, n * 3 + 6), l = a, c = a * 0.8, h = (e ? "source-" : "target-") + "triangle-" + Math.random().toString(16).substr(2, 8), d = o.defs().marker(l, c);
  d.attr({
    id: h,
    viewBox: "0 0 " + l + " " + c,
    // Both ends are BASE-anchored. Geometry trims the drawn line by one marker
    // length, leaving the head to fill the gap to the node edge. The thin stroke
    // therefore never runs through the triangle or blunts its point.
    refX: e ? String(l) : "0",
    refY: c / 2,
    // Center vertically
    // userSpaceOnUse (was "strokeWidth"): with strokeWidth units the rendered
    // marker is markerWidth × strokeWidth, but markerSize ALREADY scales with
    // strokeWidth (strokeWidth*3+6) — so the arrowhead was double-scaled and grew
    // ~10× the line width (a huge triangle). In user space the arrowhead is a
    // sensible absolute size that still grows with thicker lines via markerSize,
    // matching Miro's slim proportional heads.
    markerUnits: "userSpaceOnUse",
    markerWidth: l,
    // absolute px (viewBox already 0..arrowWidth)
    markerHeight: c,
    orient: "auto"
  });
  const u = d.path(), p = c / 2;
  return e ? u.attr({
    d: "M 0 " + p + " L " + l + " 0 L " + l + " " + c + " z"
  }) : u.attr({
    d: "M 0 0 L 0 " + c + " L " + l + " " + p + " z"
  }), u.fill(s), {
    element: d,
    id: h,
    size: a
  };
}
function se(i, t, e, n) {
  return n && (i.markers = n), i.markerSourceType = t || "null", i.markerTargetType = e || "null", i.markerSource && (i.markerSource.element.remove(), i.connector.attr("marker-start", null)), i.markerTarget && (i.markerTarget.element.remove(), i.connector.attr("marker-end", null)), t && t !== "null" ? (i.markerSource = Zn(
    t,
    0,
    !0,
    i.strokeWidth,
    i.markers || n,
    i.color
  ), i.connector.attr("marker-start", "url(#" + i.markerSource.id + ")")) : i.markerSource = null, e && e !== "null" ? (i.markerTarget = Zn(
    e,
    0,
    !1,
    i.strokeWidth,
    i.markers || n,
    i.color
  ), i.connector.attr("marker-end", "url(#" + i.markerTarget.id + ")")) : i.markerTarget = null, i;
}
function zr(i, t, e) {
  return i.markerSourceType = t || "null", i.markerTargetType = e || "null", se(i, i.markerSourceType, i.markerTargetType), i;
}
function Gr(i, t) {
  return i.strokeWidth = t || 2, i.connector.attr("stroke-width", i.strokeWidth), se(i, i.markerSourceType, i.markerTargetType), i;
}
function Xn(i, t) {
  i.color = t, i.connector.stroke(t).attr("stroke-width", i.strokeWidth), i.markerSource && i.markerSource.element.children().forEach(function(e) {
    e.type === "path" && e.fill(t);
  }), i.markerTarget && i.markerTarget.element.children().forEach(function(e) {
    e.type === "path" && e.fill(t);
  });
}
function ii(i, t) {
  try {
    const [e, n] = xe(i, t[0], t[1]), o = i.bbox();
    return !o || !o.width || !o.height ? null : we((e - o.x) / o.width, (n - o.y) / o.height);
  } catch {
    return null;
  }
}
function re(i, t) {
  const e = t ? i.source : i.target;
  return e && e._isPhantomRect ? "free" : (t ? i.sourceAnchor : i.targetAnchor) ? "pinned" : "follow";
}
function $t(i, t, e) {
  const n = t && t.glyph;
  if (!n) return;
  if (t.glyphState !== e) {
    n.clear();
    const r = i.handleStroke, a = (l, c) => {
      l().fill("none").stroke({ color: "#ffffff", width: c + 3, linejoin: "round" }), l().fill("none").stroke({ color: r, width: c, linejoin: "round" });
    };
    e === "pinned" ? n.rect(10, 10).center(0, 0).fill(r).stroke({ color: "#ffffff", width: 1.5 }) : a(e === "free" ? () => n.polygon("0,-8 8,0 0,8 -8,0") : () => n.circle(13).center(0, 0), 2.5), t.glyphState = e, n.attr("data-state", e);
  }
  const [o, s] = t.position || [0, 0];
  n.attr("transform", `translate(${o},${s})`);
}
function Br(i, t) {
  return i && typeof i[t] == "function";
}
function Vn(i, t, e) {
  if (!i.showHandles) return null;
  const n = i.handleContainer || i.container, o = t ? "source" : "target", s = n.group().addClass("connector-handle-glyph").attr({ "data-end": o, "pointer-events": "none", "aria-hidden": "true" }), r = n.circle(i.handleHitRadius * 2).attr({
    cx: e[0],
    cy: e[1],
    fill: "#ffffff",
    "fill-opacity": 1e-3,
    stroke: "none",
    "pointer-events": "all"
  }).addClass("connector-handle").addClass(t ? "connector-handle-source" : "connector-handle-target");
  try {
    r.node.style.cursor = "grab", r.node.style.touchAction = "none";
  } catch {
    r.node.setAttribute("style", "cursor: grab; touch-action: none");
  }
  const a = {
    element: r,
    glyph: s,
    glyphState: null,
    isSource: t,
    position: e,
    isDetached: !1,
    originalTarget: t ? i.source : i.target
  };
  return $t(i, a, re(i, t)), Fr(i, a), a;
}
function jn(i) {
  if (i) {
    try {
      i.element && i.element.remove();
    } catch {
    }
    try {
      i.glyph && i.glyph.remove();
    } catch {
    }
  }
}
function Fr(i, t) {
  let e = null, n = !1;
  if (!Br(t.element, "draggable")) {
    console.warn(
      "svg.draggable.js plugin not available for connector handles. Install @svgdotjs/svg.draggable.js for proper drag functionality."
    );
    return;
  }
  t.element.draggable(), t.element.on("beforedrag", function(o) {
    t.element.cx(), t.element.cy();
    try {
      t.element.node.style.cursor = "grabbing";
    } catch {
      t.element.node.setAttribute("style", "cursor: grabbing");
    }
    t.element.front(), n = !1;
  }).on("dragmove", function(o) {
    n || (n = !0, Hr(i, t));
    const s = [t.element.cx(), t.element.cy()];
    t.position = s;
    const r = o.detail.event;
    e = Yr(i, r, t), Zr(e), $r(i, t, s, e);
    let a = "free";
    e && (a = ii(e, s) ? "pinned" : "follow"), $t(i, t, a);
  }).on("dragend", function(o) {
    try {
      t.element.node.style.cursor = "grab";
    } catch {
      t.element.node.setAttribute("style", "cursor: grab");
    }
    if (i.debugMode && si(i.container), !n) {
      e = null, typeof i.onLineClick == "function" && i.onLineClick();
      return;
    }
    if (n = !1, e)
      Kn(i, t, e), ri();
    else {
      const s = [t.element.cx(), t.element.cy()], r = Xr(i, s);
      t.isSource ? i._sourcePhantomRect = r : i._targetPhantomRect = r, Kn(i, t, r);
    }
    e = null;
  });
}
function Hr(i, t) {
  t.isDetached = !0, t.originalTarget || (t.originalTarget = t.isSource ? i.source : i.target), t.originalType || (t.originalType = i.type);
  const e = t.isSource ? i.source : i.target;
  e && e._isPhantomRect && (e.remove(), t.isSource ? i._sourcePhantomRect = null : i._targetPhantomRect = null), t.isSource ? i.source = null : i.target = null;
}
function $r(i, t, e, n) {
  const o = t.originalType || i.type;
  let s = null, r = null;
  n && typeof n.bbox == "function" && !n._isPhantomRect && !(n.hasClass && n.hasClass("connector-handle")) && (r = ii(n, e), s = n);
  const a = {
    bbox: function() {
      return {
        x: e[0] - 5,
        y: e[1] - 5,
        width: 10,
        height: 10,
        cx: e[0],
        cy: e[1]
      };
    },
    node: {
      getCTM: function() {
        return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
      }
    }
  }, l = i.source, c = i.target, h = i.type, d = i.sourceAnchor, u = i.targetAnchor;
  try {
    i.type = o, t.isSource ? (s ? (i.source = s, i.sourceAnchor = r) : (i.source = a, i.sourceAnchor = null), i.target || (i.target = {
      bbox: function() {
        return {
          x: e[0] + 45,
          y: e[1] - 5,
          width: 10,
          height: 10,
          cx: e[0] + 50,
          cy: e[1]
        };
      },
      node: {
        getCTM: function() {
          return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
        }
      }
    })) : (s ? (i.target = s, i.targetAnchor = r) : (i.target = a, i.targetAnchor = null), i.source || (i.source = {
      bbox: function() {
        return {
          x: e[0] - 55,
          y: e[1] - 5,
          width: 10,
          height: 10,
          cx: e[0] - 50,
          cy: e[1]
        };
      },
      node: {
        getCTM: function() {
          return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
        }
      }
    }));
    const p = dn(i);
    i.connector.plot(p), i.hitArea.plot(p);
  } finally {
    i.source = l, i.target = c, i.type = h, i.sourceAnchor = d, i.targetAnchor = u;
  }
}
const Ur = 10;
function qn(i, t, e = !1, n = 0) {
  try {
    const o = i.node.getCTM(), s = i.bbox();
    e && console.log("Hit test debug:", {
      element: i.type,
      point: t,
      bbox: s,
      ctm: o
    });
    const r = o.a * o.d - o.b * o.c;
    if (Math.abs(r) < 1e-10)
      return e && console.log("Using fallback bbox test due to singular matrix"), t[0] >= s.x && t[0] <= s.x + s.width && t[1] >= s.y && t[1] <= s.y + s.height;
    const a = o.d / r, l = -o.b / r, c = -o.c / r, h = o.a / r, d = (o.c * o.f - o.d * o.e) / r, u = (o.b * o.e - o.a * o.f) / r, p = a * t[0] + c * t[1] + d, f = l * t[0] + h * t[1] + u, g = n ? n / Math.sqrt(Math.abs(r) || 1) : 0;
    e && console.log("Local coordinates:", { localX: p, localY: f });
    let y = !1;
    if (i.type === "circle") {
      const m = parseFloat(i.attr("cx")) || s.cx, b = parseFloat(i.attr("cy")) || s.cy, w = parseFloat(i.attr("r")) || 0, x = p - m, v = f - b;
      y = x * x + v * v <= (w + g) * (w + g), e && console.log("Circle test:", {
        cx: m,
        cy: b,
        r: w,
        dx: x,
        dy: v,
        distance: Math.sqrt(x * x + v * v),
        result: y
      });
    } else if (i.type === "ellipse") {
      const m = parseFloat(i.attr("cx")) || s.cx, b = parseFloat(i.attr("cy")) || s.cy, w = parseFloat(i.attr("rx")) || 0, x = parseFloat(i.attr("ry")) || 0, v = p - m, A = f - b;
      y = v * v / ((w + g) * (w + g)) + A * A / ((x + g) * (x + g)) <= 1, e && console.log("Ellipse test:", { cx: m, cy: b, rx: w, ry: x, dx: v, dy: A, result: y });
    } else
      y = p >= s.x - g && p <= s.x + s.width + g && f >= s.y - g && f <= s.y + s.height + g, e && console.log("Rect test:", {
        localX: p,
        localY: f,
        bboxX: s.x,
        bboxY: s.y,
        bboxWidth: s.width,
        bboxHeight: s.height,
        result: y
      });
    return y;
  } catch (o) {
    e && console.log("Exception in hit test, using fallback:", o);
    const s = i.bbox();
    return t[0] >= s.x && t[0] <= s.x + s.width && t[1] >= s.y && t[1] <= s.y + s.height;
  }
}
function Wr(i, t) {
  try {
    const e = i.bbox(), n = i.node.getCTM(), o = t.group().addClass("debug-hit-zone"), s = o.rect(e.width, e.height).attr({
      x: e.x,
      y: e.y,
      fill: "none",
      stroke: "#ffcccc",
      "stroke-width": 1,
      "stroke-dasharray": "2,2"
    });
    if (n) {
      const h = [
        [e.x, e.y],
        [e.x + e.width, e.y],
        [e.x + e.width, e.y + e.height],
        [e.x, e.y + e.height]
      ].map((d) => [
        n.a * d[0] + n.c * d[1] + n.e,
        n.b * d[0] + n.d * d[1] + n.f
      ]).map(
        (d, u) => (u === 0 ? "M" : "L") + d[0] + "," + d[1]
      ).join(" ") + " Z";
      o.path(h).attr({
        fill: "rgba(255, 0, 0, 0.1)",
        stroke: "#ff0000",
        "stroke-width": 2,
        "stroke-dasharray": "5,3"
      });
    }
    let r, a;
    try {
      r = n.a * e.cx + n.c * e.cy + n.e, a = n.b * e.cx + n.d * e.cy + n.f;
    } catch {
      r = e.cx, a = e.cy;
    }
    return o.circle(4).attr({
      cx: r,
      cy: a,
      fill: "#ff0000"
    }), o;
  } catch (e) {
    return console.warn("Error creating hit zone visualization:", e), null;
  }
}
function si(i) {
  try {
    i.find(".debug-hit-zone").forEach((e) => e.remove());
  } catch (t) {
    console.warn("Error clearing hit zone visualizations:", t);
  }
}
function Yr(i, t, e) {
  const n = i.debugMode || !1;
  n && si(i.container);
  function o(f) {
    const g = [];
    function y(m) {
      s(m) && g.push(m), m.children && typeof m.children == "function" && m.children().forEach(y);
    }
    return y(f), g;
  }
  function s(f) {
    if (!["circle", "rect", "ellipse", "polygon", "path"].includes(f.type) || f.attr("connectortype") || f.hasClass && f.hasClass("connector-handle") || f._isPhantomRect || f.hasClass && f.hasClass("debug-hit-zone"))
      return !1;
    if (f.hasClass) {
      const A = f.node.classList;
      if (A && (A.contains("svg_select_boundingRect") || A.contains("svg_select_points") || A.contains("svg_select_selector") || A.contains("svg_resize_rotationPoint") || A.contains("svg_resize_handle") || A.contains("svg_resize_point") || A.contains("svg_draggable_handle") || A.contains("plugin-ui") || A.contains("ui-element")))
        return !1;
    }
    const y = f.bbox();
    if (y.width < 10 || y.height < 10)
      return !1;
    try {
      const S = window.getComputedStyle(f.node).cursor;
      if (S === "nw-resize" || S === "ne-resize" || S === "sw-resize" || S === "se-resize" || S === "ew-resize" || S === "ns-resize" || S === "crosshair")
        return !1;
    } catch {
    }
    const m = f.node.dataset;
    if (m && (m.svgjs || m.plugin || m.handle || m.ui))
      return !1;
    let b = f.parent();
    for (; b && b.type !== "svg"; ) {
      if (b.hasClass) {
        const S = b.node.classList;
        if (S && (S.contains("svg_select_group") || S.contains("svg_resize_group") || S.contains("plugin-ui-group")))
          return !1;
      }
      const A = b.attr("id");
      if (A && (A.includes("_select_") || A.includes("_resize_") || A.includes("plugin")))
        return !1;
      b = b.parent();
    }
    const w = f.attr("id");
    if (w && (w.includes("_select_") || w.includes("_resize_") || w.includes("_handle_") || w.includes("_rotation_") || w.includes("plugin") || w.startsWith("svg_")))
      return !1;
    const x = f.attr("fill"), v = f.attr("stroke");
    return !(!x && !v || (x === "transparent" || x === "none") && (!v || v === "none" || v === "transparent"));
  }
  const r = i.container.root(), a = r.node.getBoundingClientRect(), c = t && t.changedTouches && t.changedTouches[0] || t && t.touches && t.touches[0] || t;
  if (!c || !Number.isFinite(c.clientX) || !Number.isFinite(c.clientY)) return null;
  const h = c.clientX - a.left, d = c.clientY - a.top;
  n && console.log("Drop target search at:", { svgX: h, svgY: d });
  const u = o(r);
  n && (console.log("Found target shapes:", u.length), u.forEach((f, g) => {
    console.log(`Target shape ${g}:`, {
      type: f.type,
      id: f.attr("id"),
      classes: f.node.classList ? Array.from(f.node.classList) : [],
      fill: f.attr("fill"),
      stroke: f.attr("stroke"),
      bbox: f.bbox(),
      isValid: Zt(i, f, e)
    });
  }), u.forEach((f) => {
    Zt(i, f, e) && Wr(f, i.container);
  }));
  const p = [];
  return u.forEach(function(f) {
    if (Zt(i, f, e))
      try {
        if (qn(f, [h, d], n)) {
          let y, m;
          try {
            const w = f.bbox(), x = f.node.getCTM();
            y = x.a * w.cx + x.c * w.cy + x.e, m = x.b * w.cx + x.d * w.cy + x.f;
          } catch {
            const x = f.bbox();
            y = x.cx, m = x.cy;
          }
          const b = Math.sqrt(
            Math.pow(h - y, 2) + Math.pow(d - m, 2)
          );
          n && console.log("Found candidate:", {
            element: f.type,
            distance: b
          }), p.push({ element: f, distance: b });
        }
      } catch (g) {
        console.warn("Error checking element for drop target:", g);
      }
  }), p.length === 0 && u.forEach(function(f) {
    if (Zt(i, f, e))
      try {
        if (!qn(f, [h, d], !1, Ur)) return;
        const g = f.bbox(), y = f.node.getCTM(), m = y.a * g.cx + y.c * g.cy + y.e, b = y.b * g.cx + y.d * g.cy + y.f;
        p.push({ element: f, distance: Math.hypot(h - m, d - b) });
      } catch {
      }
  }), p.length > 0 ? (p.sort(function(f, g) {
    return f.distance - g.distance;
  }), n && console.log("Selected closest candidate:", p[0]), p[0].element) : (n && console.log("No drop target found"), null);
}
function Zt(i, t, e) {
  try {
    let o = t.node;
    for (; o && o.getAttribute && !o.getAttribute("data-node-id"); )
      o = o.parentNode;
    if (!(o && o.getAttribute && o.getAttribute("data-node-id")) || o.getAttribute("data-no-connect")) return !1;
  } catch {
    return !1;
  }
  if (t.attr("connectortype") || t.hasClass && t.hasClass("connector-handle") || t._isPhantomRect) return !1;
  const n = e.isSource ? i.target : i.source;
  return t !== n;
}
function Kn(i, t, e) {
  let n = null;
  try {
    n = { x: t.element.cx(), y: t.element.cy() };
  } catch {
  }
  const o = t.isSource ? i.source : i.target;
  if (o && o._isPhantomRect && (o.remove(), t.isSource ? i._sourcePhantomRect = null : i._targetPhantomRect = null), t.isSource ? i.source = e : i.target = e, t.isDetached = !1, !o || o !== e) {
    let s;
    t.isSource ? s = function(l) {
      i.update();
    } : s = function(l) {
      i.update();
    };
    const r = t.isSource ? "_sourceUpdateFunction" : "_targetUpdateFunction", a = i[r];
    if (a && o && (o.off("dragmove", a), o.off("beforedrag", a), o.off("dragstart", a), o.off("dragend", a), o.off("resize", a), o.off("rotate", a), o.off("transform", a)), t.isSource) {
      if (o && o.cons) {
        const l = o.cons.indexOf(i);
        l > -1 && o.cons.splice(l, 1);
      }
      e.cons = e.cons || [], e.cons.indexOf(i) === -1 && e.cons.push(i);
    } else {
      if (o && o.targetCons) {
        const l = o.targetCons.indexOf(i);
        l > -1 && o.targetCons.splice(l, 1);
      }
      e.targetCons = e.targetCons || [], e.targetCons.indexOf(i) === -1 && e.targetCons.push(i);
    }
    i[r] = s, e.on("dragmove", s), e.on("beforedrag", s), e.on("dragstart", s), e.on("dragend", s), e.on("resize", s), e.on("rotate", s), e.on("transform", s);
  }
  if (i.update(), i.source && i.target) {
    const s = dn(i);
    if (s && s.length >= 2) {
      let r;
      if (t.isSource)
        r = [s[0][1], s[0][2]];
      else {
        const a = s[s.length - 1];
        r = [
          a[a.length - 2],
          a[a.length - 1]
        ];
      }
      t.position = r, t.element.center(r[0], r[1]);
    }
  }
  if ($t(i, t, re(i, t.isSource)), typeof i.onEndpointChange == "function") {
    const s = !!e._isPhantomRect;
    let r = null;
    if (!s)
      try {
        let l = e.node || null;
        for (; l && l.getAttribute && !l.getAttribute("data-node-id"); )
          l = l.parentNode;
        r = l && l.getAttribute && l.getAttribute("data-node-id") || null;
      } catch {
      }
    let a = n;
    if (!a)
      try {
        a = { x: e.cx(), y: e.cy() };
      } catch {
      }
    i.onEndpointChange({
      which: t.isSource ? "source" : "target",
      targetNodeId: r,
      isPhantom: s,
      point: a
    });
  }
}
let G = null;
function Zr(i) {
  if (i !== G)
    if (ri(), i) {
      G = i, i._originalStroke = i.attr("stroke"), i._originalStrokeWidth = i.attr("stroke-width"), i._originalStrokeDasharray = i.attr("stroke-dasharray"), i._originalStrokeOpacity = i.attr("stroke-opacity"), i.attr({
        stroke: "#007cff",
        // Professional blue
        "stroke-width": 3,
        // Clean consistent width
        "stroke-dasharray": "8,4",
        // Longer dashes for cleaner look
        "stroke-opacity": 0.8
        // Slightly transparent
      });
      try {
        const t = i.node.style;
        if (t.strokeDashoffset = "0", t.animation = "connector-dash-flow 1.5s linear infinite", !document.getElementById("connector-highlight-styles")) {
          const e = document.createElement("style");
          e.id = "connector-highlight-styles", e.textContent = `
          @keyframes connector-dash-flow {
            0% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: 24; }
          }
        `, document.head.appendChild(e);
        }
      } catch (t) {
        console.warn("Could not apply highlight animation:", t);
      }
    } else
      G = null;
}
function ri() {
  if (G && G._originalStroke !== void 0) {
    G.attr({
      stroke: G._originalStroke,
      "stroke-width": G._originalStrokeWidth,
      "stroke-dasharray": G._originalStrokeDasharray,
      "stroke-opacity": G._originalStrokeOpacity
    });
    try {
      const i = G.node.style;
      i.animation = "", i.strokeDashoffset = "";
    } catch {
    }
    delete G._originalStroke, delete G._originalStrokeWidth, delete G._originalStrokeDasharray, delete G._originalStrokeOpacity;
  }
  G = null;
}
function Jn(i, t) {
  if (!i.showHandles || !t || t.length < 2) {
    i.sourceHandle && (jn(i.sourceHandle), i.sourceHandle = null), i.targetHandle && (jn(i.targetHandle), i.targetHandle = null);
    return;
  }
  const e = [t[0][1], t[0][2]], n = t[t.length - 1], o = [n[n.length - 2], n[n.length - 1]];
  i.sourceHandle ? (i.sourceHandle.element.attr({
    cx: e[0],
    cy: e[1]
  }), i.sourceHandle.position = e) : i.sourceHandle = Vn(i, !0, e), $t(i, i.sourceHandle, re(i, !0)), i.targetHandle ? (i.targetHandle.element.attr({
    cx: o[0],
    cy: o[1]
  }), i.targetHandle.position = o) : i.targetHandle = Vn(i, !1, o), $t(i, i.targetHandle, re(i, !1));
}
function Xr(i, t) {
  const e = i.container.rect(20, 20).attr({
    x: t[0] - 10,
    y: t[1] - 10,
    fill: "transparent",
    stroke: "none",
    "pointer-events": "none"
  }).addClass("connector-phantom-rect");
  return e._isPhantomRect = !0, e;
}
const ae = "data-sb-culled", Te = { active: 0 }, ai = (i, t) => Te.active && Te.all ? Te.all(i, t) : t(), Pt = (i, t) => ai([i], t);
function Vr(i) {
  let t = null, e = null, n = !1, o = !1, s = null;
  const r = () => e || (e = import("./viewCull-C2IbFq_Q.mjs").then(
    (a) => o ? null : t = new a.ViewCull(i),
    (a) => (e = null, console.warn("SLATE: the view cull could not load", a), null)
  ));
  return {
    async enable(a) {
      n = !0;
      const l = await r();
      l && n && !o && (l.pin(s), l.enable(a));
    },
    disable() {
      n = !1, t?.disable();
    },
    enabled: () => !!t?.enabled(),
    refresh: () => t?.refresh(),
    pin(a) {
      s = a, t?.pin(a);
    },
    measure: (a) => t ? t.measure(a) : a(),
    stats: () => t?.stats() ?? { culled: 0, total: 0 },
    held: () => t?.held() ?? [],
    destroy() {
      o = !0, n = !1, t?.destroy(), t = null;
    }
  };
}
function Z(i, t) {
  return i && typeof i[t] == "function";
}
function li(i, t) {
  t.current && t.current !== i && un(t.current), t.current = i, i.isSelected = !0, i.showHandles = !0, i.update();
}
function un(i) {
  i.isSelected = !1, i.showHandles = !1, i.update();
}
function jr(i, t) {
  i.isSelected ? (un(i), t.current === i && (t.current = null)) : li(i, t);
}
function qr(i, t) {
  let e = null;
  const n = 5;
  function o(r) {
    e = { x: r.clientX, y: r.clientY };
  }
  function s(r) {
    if (!e) return;
    const a = r.clientX - e.x, l = r.clientY - e.y;
    Math.sqrt(a * a + l * l) < n && typeof i.onLineClick == "function" && i.onLineClick(r), e = null;
  }
  i.hitArea.on("mousedown", o), i.hitArea.on("mouseup", s), i.connector.on("mousedown", o), i.connector.on("mouseup", s);
}
function Kr(i, t, e) {
  i[t + "Attach"] = e, i.update();
}
function Jr(i, t) {
  return i.showHandles = t, i.update(), i;
}
function Qr(i) {
  return {
    sourceHandle: i.sourceHandle,
    targetHandle: i.targetHandle
  };
}
function ta(i, t) {
  return i.clickAreaWidth = Math.max(6, t || 12), i.hitArea.attr("stroke-width", i.clickAreaWidth), i;
}
function ea(i, t) {
  t && (i.connector.remove(), t == "default" ? (i.connector = i.container.path().attr("connectortype", "default").fill("none").stroke("#000000").attr("stroke-width", 2), i.connector.stroke(i.color).attr("stroke-width", i.strokeWidth)) : i.connector = t, i.update());
}
function na(i, t) {
  ["straight", "curved", "orthogonal"].indexOf(t) != -1 && i.type != t && (i.type = t, i.update());
}
function ci(i, t) {
  return i.debugMode = t, i.hitArea.attr({
    stroke: i.debugMode ? "#ff0000" : "#000000",
    "stroke-opacity": i.debugMode ? 0.5 : 0.01
  }), i;
}
function oa(i) {
  return ci(i, !i.debugMode);
}
function hi(i, t) {
  return t = t || {}, Z(i.source, "select") ? i.source.select(t) : console.warn(
    "svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
  ), Z(i.target, "select") ? i.target.select(t) : console.warn(
    "svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
  ), i;
}
function di(i, t) {
  return Z(i.source, "draggable") ? i.source.draggable() : console.warn(
    "svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
  ), Z(i.target, "draggable") ? i.target.draggable() : console.warn(
    "svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
  ), i;
}
function ui(i, t) {
  return t = t || {}, Z(i.source, "resize") ? i.source.resize(t) : console.warn(
    "svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
  ), Z(i.target, "resize") ? i.target.resize(t) : console.warn(
    "svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
  ), i;
}
function ia(i, t, e, n, o) {
  return t = t || {}, n = n || {}, Z(i.source, "draggable") && Z(i.target, "draggable"), Z(i.source, "select") && Z(i.target, "select"), Z(i.source, "resize") && Z(i.target, "resize"), di(i), hi(i, t), ui(i, n), i;
}
/*!
 * SVG.js Connectable Plugin v2.2.0
 * =================================
 *
 * A JavaScript library for connecting SVG things - compatible with SVG.js 3.x
 *
 * svg.connectable.js 2.2.0
 * Licensed under the MIT license.
 * Copyright (c) 2014-15 jillix
 * Copyright (c) 2015-17 Loredana Cirstea
 * Copyright (c) 2015 Christian Tzurcanu - Algorithm for creating connector curves, connector paths.
 * Copyright (c) 2025 - Updated for SVG.js 3.x compatibility with optional interactive features
 *
 * */
let ct = null, Me = null;
const Xt = { current: null };
function sa(i, t) {
  const e = {};
  t === void 0 && (t = i, i = {}), ct = i.container || this.parent() || ct;
  const n = this;
  if (Me = i.markers || this.parent() || Me, e.container = ct, e.source = n, e.target = t, e.type = i.type || "straight", e.strokeWidth = i.strokeWidth || 2, e.color = i.color || "#000000", e.clickAreaWidth = i.clickAreaWidth || Math.max(12, e.strokeWidth * 3), e.debugMode = i.debugMode || !1, i.connector) {
    const d = be.find(
      "#" + i.connector.node.getAttribute("href").slice(1)
    )[0];
    if (d && d.type == "path") {
      e.connector = i.connector;
      const u = d.array();
      if (!(u[1] && u[1][0] == "M") || !(u[2] && u[2][0] == "M")) {
        const p = d.bbox();
        u.splice(
          0,
          0,
          ["M", p.x + p.width / 2, p.y],
          ["M", p.x + p.width / 2, p.y + p.height]
        ), d.plot(u);
      }
      e.connector.target = d;
    }
  }
  e.connector || (e.connector = ct.path().attr("connectortype", "default").fill("none").stroke(e.color).attr("stroke-width", e.strokeWidth)), e.hitArea = ct.path().attr({
    connectortype: "hitarea",
    fill: "none",
    stroke: e.debugMode ? "#ff0000" : "#000000",
    "stroke-width": e.clickAreaWidth,
    "stroke-opacity": e.debugMode ? 0.5 : 0.01,
    // Visible in debug mode, nearly invisible otherwise
    "pointer-events": "stroke"
  });
  try {
    e.connector.node.style.cursor = "pointer", e.hitArea.node.style.cursor = "pointer";
  } catch {
    e.connector.node.setAttribute("style", "cursor: pointer"), e.hitArea.node.setAttribute("style", "cursor: pointer");
  }
  e.hitArea.back(), e.sourceAttach = i.sourceAttach || "perifery", e.targetAttach = i.targetAttach || "perifery", e.sourceAnchor = i.sourceAnchor || null, e.targetAnchor = i.targetAnchor || null, e.curveRadius = i.curveRadius || 20, e.obstacles = typeof i.obstacles == "function" ? i.obstacles : null, e.lineCurviness = typeof i.lineCurviness == "number" ? i.lineCurviness : 0.3, e.lineCurveType = i.lineCurveType || "cubic", e.markerSourceType = i.markerSource || "null", e.markerTargetType = i.markerTarget || i.marker || "default", e.showHandles = i.showHandles || !1, e.handleRadius = i.handleRadius || 6, e.handleHitRadius = i.handleHitRadius || 14, e.handleContainer = i.handleContainer || i.markers || null, e.handleStrokeWidth = i.handleStrokeWidth || 2, e.handleStroke = i.handleStroke || "#1f6feb", e.handleFill = i.handleFill || "none", e.isSelected = !1, e.computeConnectorCoordinates = function(d) {
    return dn(d || e);
  }, n.cons = n.cons || [], n.cons.push(e), t.targetCons = t.targetCons || [], t.targetCons.push(e);
  const o = (d) => ai([e.source?.node, e.target?.node, e.connector?.node], d);
  e.update = () => o(s);
  function s() {
    if (e.connector.attr("connectortype") == "default") {
      const d = e.computeConnectorCoordinates(e);
      let u = !0;
      for (let p = 0; p < d.length; p++)
        for (let f = 1; f < d[p].length; f++)
          (isNaN(d[p][f]) || !isFinite(d[p][f])) && (console.error(
            "Invalid coordinate in path data:",
            d[p][f],
            "at",
            [p, f]
          ), u = !1);
      u ? (e.connector.plot(d), e.hitArea.plot(d), Jn(e, d), e.positionLabel && e.positionLabel()) : console.error("Skipping plot due to invalid path data");
    }
  }
  se(e, e.markerSourceType, e.markerTargetType, Me), e.sourceHandle = null, e.targetHandle = null, e.setMarker = function(d, u, p) {
    return se(e, d, u, p);
  }, e.setMarkerSettings = function(d, u) {
    return zr(e, d, u);
  }, e.positionLabel = function() {
    !e.label || !e.connector || !e.connector.node || o(r);
  };
  function r() {
    try {
      const d = e.connector.node.getTotalLength();
      if (!d || !isFinite(d)) return;
      const u = typeof e.labelAt == "number" && isFinite(e.labelAt) ? Math.min(0.95, Math.max(0.05, e.labelAt)) : 0.5, p = e.connector.node.getPointAtLength(d * u);
      if (e.label.center(p.x, p.y), e.labelBg) {
        const f = e.label.bbox();
        e.labelBg.size(f.width + 10, f.height + 4).center(p.x, p.y);
      }
    } catch {
    }
  }
  e.setLabel = function(d) {
    if (e.labelText = d == null ? "" : String(d), !e.labelText) {
      e.label && (e.label.remove(), e.label = null), e.labelBg && (e.labelBg.remove(), e.labelBg = null);
      return;
    }
    e.label ? e.label.text(e.labelText) : (e.labelBg = ct.rect(0, 0).attr({ fill: "#ffffff", "fill-opacity": 0.85, "pointer-events": "none" }).radius(3), e.label = ct.text(e.labelText).attr({
      "font-size": 13,
      "font-family": "Arial, sans-serif",
      fill: "#333333",
      "text-anchor": "middle",
      "pointer-events": "none"
    })), e.positionLabel();
  }, e.setStrokeWidth = function(d) {
    return Gr(e, d);
  }, e.setConnectorColor = function(d) {
    return Xn(e, d), e;
  }, e.remove = function() {
    const d = (u) => {
      try {
        u && u.remove && u.remove();
      } catch {
      }
    };
    return d(e.connector), d(e.hitArea), d(e.sourceHandle && e.sourceHandle.element), d(e.sourceHandle && e.sourceHandle.glyph), d(e.targetHandle && e.targetHandle.element), d(e.targetHandle && e.targetHandle.glyph), d(e.markerSource && e.markerSource.element), d(e.markerTarget && e.markerTarget.element), e.markerSource = null, e.markerTarget = null, d(e._sourcePhantomRect), d(e._targetPhantomRect), d(e.label), d(e.labelBg), e;
  }, e.getCurrentAnchor = (d) => o(() => a(d));
  function a(d) {
    const u = d === "source" ? e.source : e.target, p = d === "source" ? e.target : e.source;
    if (!u || !u.bbox || !p) return { x: 0.5, y: 0.5 };
    try {
      const f = Ht(p), g = wt(u, f), y = xe(u, g[0], g[1]), m = u.bbox();
      return !m.width || !m.height ? { x: 0.5, y: 0.5 } : {
        x: (y[0] - m.x) / m.width,
        y: (y[1] - m.y) / m.height
      };
    } catch {
      return { x: 0.5, y: 0.5 };
    }
  }
  e.setAttachmentAnchor = function(d, u) {
    return d === "source" ? e.sourceAnchor = u || null : d === "target" && (e.targetAnchor = u || null), e.update(), e;
  }, e.updateHandles = function(d) {
    Jn(e, d);
  }, e.selectConnector = function() {
    li(e, Xt);
  }, e.deselectConnector = function() {
    un(e), Xt.current === e && (Xt.current = null);
  }, e.toggleSelection = function() {
    jr(e, Xt);
  }, e.setConnectorAttachment = function(d, u) {
    Kr(e, d, u);
  }, e.setHandleVisibility = function(d) {
    return Jr(e, d);
  }, e.getHandles = function() {
    return Qr(e);
  }, e.setClickAreaWidth = function(d) {
    return ta(e, d);
  }, e.setConnector = function(d) {
    ea(e, d);
  }, e.setType = function(d) {
    na(e, d);
  }, e.setDebugMode = function(d) {
    return ci(e, d);
  }, e.toggleDebugMode = function() {
    return oa(e);
  }, e.makeSelectable = function(d) {
    return hi(e, d);
  }, e.makeDraggable = function(d) {
    return di(e);
  }, e.makeResizable = function(d) {
    return ui(e, d);
  }, e.makeInteractive = function(d, u, p) {
    return ia(e, d, u, p);
  }, qr(e), e.update(), e.obstacles;
  function l(d) {
    e.update();
  }
  function c(d) {
    e.update();
  }
  function h(d) {
    e.update();
  }
  return e._sourceUpdateFunction = c, e._targetUpdateFunction = h, n.on("dragmove", c), t.on("dragmove", h), n.on("beforedrag", c), n.on("dragstart", c), n.on("dragend", c), t.on("beforedrag", h), t.on("dragstart", h), t.on("dragend", h), n.on("resize", c), t.on("resize", h), n.on("rotate", c), t.on("rotate", h), n.on("transform", c), t.on("transform", h), e.updateConnector = l, Xn(e, e.color), e;
}
_t(ye, {
  connectable: sa,
  /**
   * makeConnectableAndInteractive
   * Creates a connection to target and makes both elements interactive
   *
   * @param {Object} connectOptions Options for the connectable plugin
   * @param {SVGElement} target The target element to connect to
   * @param {Object} selectOptions Options for the select plugin
   * @param {Object} dragOptions Options for the draggable plugin
   * @return {Connectable} The connectable instance.
   */
  makeConnectableAndInteractive: function(i, t, e, n) {
    const o = this.connectable(i, t);
    return o.makeInteractive(e, n), o;
  }
});
const fn = 28, le = 44, Se = 20, Lt = 15, ra = 4, aa = 24, la = 48, ca = 20, ha = 32, da = 15, je = "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5", Re = "#2d6cdf", Qn = "#1f56b8", to = "#c7ccd4", ua = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${je}" stroke="#fff" stroke-width="5"/><path d="${je}" stroke="#1b1f1d" stroke-width="2"/></svg>`, pn = `url("data:image/svg+xml,${encodeURIComponent(ua)}") 12 12, grab`;
function xt(i) {
  let t = i % 360;
  return t <= -180 && (t += 360), t > 180 && (t -= 360), t === 0 ? 0 : t;
}
function fa(i, t, e, n, o = {}) {
  const s = Math.atan2(e.y - t.y, e.x - t.x), r = Math.atan2(n.y - t.y, n.x - t.x);
  return gn(i + (r - s) * 180 / Math.PI, o);
}
function gn(i, t = {}) {
  let e = i;
  if (t.shift)
    e = Math.round(e / Lt) * Lt;
  else {
    const n = Math.round(e / 90) * 90;
    e = t.coarse && Math.abs(e - n) <= ra ? n : Math.round(e);
  }
  return xt(e);
}
function fi(i, t, e = Se, n = "right") {
  const o = i?.[0], s = i?.[2], r = i?.[4];
  if (!o || !s || !r) return null;
  const a = t > 0 && Number.isFinite(t) ? t : 1, l = (p, f) => {
    const g = p[0] - f[0], y = p[1] - f[1], m = Math.hypot(g, y);
    return m > 1e-9 ? [g / m, y / m] : [0, 0];
  };
  let c = l(s, o), h = l(s, r);
  !c[0] && !c[1] && (c = [1, 0]), !h[0] && !h[1] && (h = [-c[1], c[0]]);
  const d = e / a, u = n === "left" ? [o[0] + (h[0] - c[0]) * d, o[1] + (h[1] - c[1]) * d] : [s[0] + (c[0] + h[0]) * d, s[1] + (c[1] + h[1]) * d];
  return Number.isFinite(u[0]) && Number.isFinite(u[1]) ? u : null;
}
function pa(i, t) {
  const e = i("right");
  return e >= t ? "right" : i("left") > e ? "left" : "right";
}
function ga(i, t) {
  if (typeof document > "u" || typeof document.elementFromPoint != "function" || !t) return i.length;
  const e = window.innerWidth || 0, n = window.innerHeight || 0;
  let o = 0;
  for (const s of i) {
    if (!(s.x >= 0 && s.y >= 0 && s.x <= e && s.y <= n)) continue;
    const r = document.elementFromPoint(s.x, s.y);
    r && t.contains(r) && (o += 1);
  }
  return o;
}
function ma(i, t = !1) {
  const e = Number.isFinite(i) ? i : 1 / 0;
  return e < aa ? { visible: !1, size: 0, hit: 0, offset: 0 } : e < la && !t ? { visible: !0, size: ca, hit: ha, offset: da } : { visible: !0, size: fn, hit: le, offset: Se };
}
function ya(i, t) {
  const e = i?.[0], n = i?.[2], o = i?.[4];
  if (!e || !n || !o) return 1 / 0;
  const s = t > 0 && Number.isFinite(t) ? t : 1;
  return Math.min(Math.hypot(n[0] - e[0], n[1] - e[1]), Math.hypot(o[0] - n[0], o[1] - n[1])) * s;
}
function ba() {
  try {
    return typeof window < "u" && !!window.matchMedia?.("(pointer: coarse)").matches;
  } catch {
    return !1;
  }
}
function va(i) {
  try {
    const t = i?.el?.root?.()?.screenCTM?.(), e = t ? Math.hypot(t.a, t.b) : 1;
    return e > 0 && Number.isFinite(e) ? e : 1;
  } catch {
    return 1;
  }
}
function pi(i) {
  i.rect(le, le).addClass("svg_select_handle_rot_hit").attr({
    fill: "#fff",
    "fill-opacity": 1e-3,
    stroke: "none",
    "pointer-events": "all"
  }), i.circle(fn).addClass("svg_select_handle_rot_knob").attr({
    fill: "#fff",
    stroke: to,
    "stroke-width": 1,
    "pointer-events": "all"
  }), i.path(je).addClass("svg_select_handle_rot_icon").attr({
    fill: "none",
    stroke: Re,
    "stroke-width": 2.6,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "pointer-events": "none"
  });
  const t = i.node;
  t.style.cursor = pn, t.style.filter = "drop-shadow(0 1px 2px rgba(0,0,0,.28))", t.setAttribute("data-rotate-knob", ""), t.setAttribute("aria-label", "Rotate");
  const e = () => {
    const n = t.getAttribute("data-state"), o = t.querySelector("circle"), s = t.querySelector("path");
    o?.setAttribute("fill", n === "active" ? Qn : n === "hover" ? Re : "#fff"), o?.setAttribute("stroke", n ? Qn : to), s?.setAttribute("stroke", n ? "#fff" : Re);
  };
  t.__paintKnob = e, t.addEventListener("pointerenter", () => {
    t.getAttribute("data-state") !== "active" && t.setAttribute("data-state", "hover"), e(), i.__relayout?.();
  }), t.addEventListener("pointerleave", () => {
    t.getAttribute("data-state") !== "active" && t.removeAttribute("data-state"), e(), i.__relayout?.();
  });
}
function gi(i, t, e) {
  mi(i, e, va(this));
  const n = () => gi.call(this, i, t, e);
  i.__relayout = n, i.node.__relayout = n;
}
function wa(i) {
  i?.querySelectorAll?.("[data-rotate-knob]").forEach((t) => {
    try {
      t.__relayout?.();
    } catch {
    }
  });
}
function mi(i, t, e) {
  const n = i.node, o = ma(ya(t, e), ba());
  if (!o.visible) {
    n.setAttribute("display", "none"), n.setAttribute("data-knob-size", "0");
    return;
  }
  n.removeAttribute("display"), n.setAttribute("data-knob-size", String(o.size));
  const s = n.getAttribute("data-state") === "active", r = s && n.getAttribute("data-knob-side") === "left" ? "left" : s ? "right" : xa(n, t, e, o);
  n.setAttribute("data-knob-side", r);
  const a = fi(t, e, o.offset, r);
  if (!a) return;
  const [l, c] = a, h = n.getAttribute("data-state") ? 1.1 : 1, d = i.findOne?.("rect"), u = i.findOne?.("circle"), p = i.findOne?.("path"), f = o.hit / e;
  d?.attr({ x: l - f / 2, y: c - f / 2, width: f, height: f, rx: f / 2, ry: f / 2 }), u?.attr({ cx: l, cy: c, r: o.size * h / 2 / e, "stroke-width": 1 / e });
  const g = o.size * 4 / 7 * h / 24 / e;
  p?.attr({ transform: `translate(${l - 12 * g} ${c - 12 * g}) scale(${g})` });
}
function xa(i, t, e, n) {
  try {
    const o = i.getScreenCTM?.();
    let s = i.ownerSVGElement;
    for (; s?.ownerSVGElement; ) s = s.ownerSVGElement;
    if (!o || !s) return "right";
    const r = n.size / 2, a = (l) => {
      const c = fi(t, e, n.offset, l);
      if (!c) return [];
      const h = o.a * c[0] + o.c * c[1] + o.e, d = o.b * c[0] + o.d * c[1] + o.f;
      return [{ x: h, y: d }, { x: h - r, y: d }, { x: h + r, y: d }, { x: h, y: d - r }, { x: h, y: d + r }];
    };
    return pa((l) => ga(a(l), s), 5);
  } catch {
    return "right";
  }
}
class yi {
  constructor() {
    this.el = null;
  }
  /**
   * @param coarse - a finger: the pill goes above the touch point, where the hand
   *                 does not cover it (a mouse: below and to the right)
   */
  show(t, e, n, o = !1) {
    if (typeof document > "u") return;
    if (!this.el) {
      const d = document.createElement("div");
      d.className = "slatebox-rotate-readout", d.setAttribute("aria-hidden", "true"), d.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;padding:3px 8px;border-radius:999px;background:#1b1f1d;color:#fff;font:600 12px/16px system-ui,-apple-system,'Segoe UI',sans-serif;font-variant-numeric:tabular-nums;box-shadow:0 2px 6px rgba(0,0,0,.3);white-space:nowrap", document.body.appendChild(d), this.el = d;
    }
    this.el.textContent = `${Math.round(t)}°`;
    const s = this.el.offsetWidth || 40, r = this.el.offsetHeight || 22, a = window.innerWidth || 0, l = window.innerHeight || 0, c = Math.max(4, Math.min(o ? e - s / 2 : e + 24, a - s - 4)), h = Math.max(4, Math.min(o ? n - 56 - r : n + 24, l - r - 4));
    this.el.style.transform = `translate(${Math.round(c)}px, ${Math.round(h)}px)`;
  }
  hide() {
    this.el?.remove(), this.el = null;
  }
}
function qe(i) {
  const e = i?.touches?.[0] ?? i?.changedTouches?.[0] ?? i, n = e?.clientX, o = e?.clientY;
  return Number.isFinite(n) && Number.isFinite(o) ? { x: n, y: o } : null;
}
function Sa(i, t, e) {
  const n = i, o = [n[0] - t[0], n[1] - t[1]], s = [n[0] - e[0], n[1] - e[1]], r = Math.sqrt(o[0] * o[0] + o[1] * o[1]) || 1, a = Math.sqrt(s[0] * s[0] + s[1] * s[1]) || 1, l = [o[0] / r, o[1] / r], c = [s[0] / a, s[1] / a], h = [n[0] - 10 * l[0], n[1] - 10 * l[1]], d = [n[0] - 10 * c[0], n[1] - 10 * c[1]], u = [h, n, d];
  return u.every(
    (f) => Number.isFinite(f[0]) && Number.isFinite(f[1])
  ) ? u : null;
}
class bi {
  /**
   * Creates resize/rotate handle management for a node.
   *
   * @param node    - The parent Node instance
   * @param options - Resize/rotate configuration
   */
  constructor(t, e = {}) {
    this.isActive = !1, this._interacting = !1, this._didRotate = !1, this._didResize = !1, this._readout = new yi(), this._cancelled = !1, this._keyPending = !1, this.onGestureKey = (n) => {
      if (n.key !== "Escape" || !this._interacting || !this._rot) return;
      n.preventDefault(), n.stopImmediatePropagation();
      const o = this.node, s = this._rot.angle;
      this._cancelled = !0, this._didRotate = this._didResize = !1, o && (o.options.rotate?.rotationAngle ?? 0) !== s && (o.applyInteractionRotation(s), o.finalizeInteraction(), o.slate?.notifyNodeChanged(o)), this.finish(), o?.slate?.announce?.("Rotate cancelled");
    }, this.scheduleFinish = () => {
      this._cancelled && setTimeout(() => this._cancelled = !1, 0), this._interacting && (clearTimeout(this._endTimer), this._endTimer = setTimeout(() => this.finish(), 0));
    }, this.node = t, this.target = t.resizeTarget ?? t.backgroundRect, this.options = {
      resizeEnabled: !0,
      rotateEnabled: !0,
      preserveAspectRatio: !1,
      aroundCenter: !1,
      grid: 0,
      degree: 0,
      ...e
    };
  }
  /** Enable resize and rotate handles on the node. */
  enable() {
    if (this.isActive) return;
    if (this.target = this.node.resizeTarget ?? this.node.backgroundRect, !this.target) {
      console.warn(
        "RESIZE_ROTATE_DEBUG: Cannot enable — target (backgroundRect) not available on",
        this.node?.id
      );
      return;
    }
    const t = this.node.slate, e = t?.governanceOf?.(this.node) || t?.isHostNarrowed?.(this.node) ? t.capabilitiesOf(this.node) : null, n = !!this.options.resizeEnabled && e?.canResize !== !1, o = !!this.options.rotateEnabled && e?.canRotate !== !1;
    try {
      const s = this.target;
      if (typeof s.select == "function" && (s.select({
        rotationPoint: e ? o : this.options.rotateEnabled,
        // svg.select.js' default updateHandle divides by the distance between
        // adjacent handle points; when a transient/degenerate bbox makes points
        // coincide (or the screenCTM collapses), that divide-by-zero plots
        // "NaN" polyline points and floods the console (notably on multi-select
        // via the keyboard). This replicates the default L-bracket exactly but
        // guards the division and never plots non-finite points.
        updateHandle: (r, a, l, c) => {
          const h = c[(l - 1 + c.length) % c.length], d = c[(l + 1) % c.length], u = Sa(a, h, d);
          u && r.plot(u);
        },
        // A screen-sized knob with a rotate icon outside the top-right corner,
        // in place of the plugin's 5-unit dot above top-centre.
        createRot: pi,
        updateRot: gi
      }), (e ? o : this.options.rotateEnabled) && this.wireKnobKeyboard()), (e ? n || o : this.options.resizeEnabled) && typeof s.resize == "function" && s.resize({
        preserveAspectRatio: this.options.preserveAspectRatio,
        aroundCenter: this.options.aroundCenter,
        grid: this.options.grid ?? 1,
        degree: this.options.degree ?? 0.1
      }), this.styleSelectionUi(), e && this.hideHandles(!n, !o), this.node.svgGroup?.node?.querySelector?.(":scope > [data-sb-hit]")) {
        const r = s.remember?.("_selectHandler")?.selection?.node?.querySelector?.(".svg_select_shape");
        r && r.setAttribute("visibility", "hidden");
      }
      this.addEventListeners(), this.isActive = !0;
    } catch (s) {
      console.warn("Failed to enable resize/rotate:", s);
    }
  }
  /**
   * Keep svg.select.js' generated control layer non-obscuring and make the
   * L-shaped polyline handles easier to grab. These inline attributes are
   * intentional because consumers can use the built JS without loading CSS.
   */
  styleSelectionUi() {
    try {
      const t = this.target.node, e = t.ownerSVGElement || t;
      e.querySelectorAll(
        ".svg_select_shape, .svg_select_shape_pointSelect"
      ).forEach((s) => {
        s.classList.contains("svg_select_shape") && (s.setAttribute("stroke", "#4A90E2"), s.setAttribute("stroke-width", "1.5"), s.setAttribute("stroke-dasharray", "5 5"), s.setAttribute("stroke-opacity", "0.55")), s.setAttribute("fill", "none"), s.setAttribute("fill-opacity", "0"), s.setAttribute("pointer-events", "none"), s.style.fill = "none", s.style.fillOpacity = "0", s.style.pointerEvents = "none";
      }), e.querySelectorAll(".svg_select_handle").forEach((s) => {
        s.setAttribute("stroke-width", "6"), s.setAttribute("stroke", "#4A90E2"), s.style.pointerEvents = "all";
      });
    } catch (t) {
      console.warn(
        "RESIZE_ROTATE_DEBUG: Failed to widen handle hit areas:",
        t
      );
    }
  }
  /** The rotate knob's group in the overlay, if drawn. */
  knobElement() {
    try {
      return this.target?.remember?.("_selectHandler")?.selection?.node?.querySelector?.("g.svg_select_handle_rot") ?? null;
    } catch {
      return null;
    }
  }
  /**
   * The knob is a keyboard control too: Tab reaches it, arrows turn the note by 1°
   * (Shift: to the next 15°), Home puts it back to 0°. It handles its own keys so
   * the canvas's arrow-key nudge never sees them.
   */
  wireKnobKeyboard() {
    const t = this.knobElement();
    if (!t) return;
    t.setAttribute("tabindex", "-1"), t.setAttribute("role", "slider"), t.setAttribute("aria-label", "Rotate note"), t.setAttribute("aria-valuemin", "-180"), t.setAttribute("aria-valuemax", "180");
    const e = () => {
      const n = xt(this.node?.options.rotate?.rotationAngle ?? 0);
      t.setAttribute("aria-valuenow", String(Math.round(n))), t.setAttribute("aria-valuetext", `${Math.round(n)} degrees`);
    };
    e(), t.addEventListener("focus", () => {
      t.style.outline = "none", t.querySelector("circle")?.setAttribute("stroke", "#1f56b8"), t.querySelector("circle")?.setAttribute("stroke-width", String(2.5 / this.overlayScale()));
    }), t.addEventListener("blur", () => {
      this.commitKeyRotation(), t.__paintKnob?.(), t.querySelector("circle")?.setAttribute("stroke-width", String(1 / this.overlayScale()));
    }), t.addEventListener("keydown", (n) => {
      const o = this.node?.svgGroup?.node;
      if (n.key === "Tab" && !n.shiftKey) {
        o?.focus();
        return;
      }
      if (n.key === "Escape") {
        o?.focus();
        return;
      }
      if (n.key === "Tab") {
        n.preventDefault(), n.stopPropagation();
        const l = this.node?.connectionHandles?.left?.node;
        l?.isConnected && l.getBoundingClientRect().width > 0 ? (l.setAttribute("tabindex", "0"), l.focus()) : o?.focus();
        return;
      }
      const s = this.node?.options.rotate?.rotationAngle ?? 0;
      let r = null;
      const a = n.key === "ArrowRight" || n.key === "ArrowUp" ? 1 : n.key === "ArrowLeft" || n.key === "ArrowDown" ? -1 : 0;
      a ? r = n.shiftKey ? (a > 0 ? Math.floor(s / Lt) + 1 : Math.ceil(s / Lt) - 1) * Lt : Math.round(s) + a : n.key === "Home" && (r = 0), r !== null && (n.preventDefault(), n.stopPropagation(), this.previewKeyRotation(r), e());
    }), t.addEventListener("keyup", (n) => {
      /^Arrow|^Home$/.test(n.key) && this.commitKeyRotation();
    });
  }
  /** Move keyboard focus to the rotate knob, if it is drawn and usable. */
  focusKnob() {
    const t = this.isActive ? this.knobElement() : null;
    return !t || t.style.display === "none" || !(t.getBoundingClientRect().width > 0) ? !1 : (t.focus(), document.activeElement === t);
  }
  /** Turn the note from the keyboard now; save it when the key is released or after a pause. */
  previewKeyRotation(t) {
    const e = this.node;
    e && (e.applyInteractionRotation(xt(t)), e.finalizeInteraction(), e.slate?.notifyNodeChanged(e), this._keyPending = !0, clearTimeout(this._keyCommitTimer), this._keyCommitTimer = setTimeout(() => this.commitKeyRotation(), 700));
  }
  /** Save the keyboard's pending turn as one step (broadcast + announce), if there is one. */
  commitKeyRotation() {
    if (clearTimeout(this._keyCommitTimer), !this._keyPending) return;
    this._keyPending = !1;
    const t = this.node;
    t && this.rotateTo(t.options.rotate?.rotationAngle ?? 0);
  }
  /** Turn the note to an absolute angle as one finished step (keyboard). */
  rotateTo(t) {
    const e = this.node;
    if (!e) return;
    const n = xt(t);
    e.applyInteractionRotation(n), e.finalizeInteraction();
    const { id: o, options: s, slate: r } = e;
    r?.broadcast?.("onNodeRotated", {
      id: o,
      rotate: s.rotate,
      width: s.width,
      height: s.height,
      x: s.x,
      y: s.y
    }), r?.notifyNodeChanged(e), r?.announce?.(`Rotated to ${Math.round(n)} degrees`);
  }
  overlayScale() {
    try {
      const t = this.target.root().screenCTM(), e = Math.hypot(t.a, t.b);
      return e > 0 && Number.isFinite(e) ? e : 1;
    } catch {
      return 1;
    }
  }
  /** A client point in the canvas's world coordinates (the note's options space). */
  toWorld(t) {
    try {
      const e = this.node.slate?.canvas?.node?.getScreenCTM?.();
      if (!e) return null;
      const n = new DOMPoint(t.x, t.y).matrixTransform(e.inverse());
      return Number.isFinite(n.x) && Number.isFinite(n.y) ? { x: n.x, y: n.y } : null;
    } catch {
      return null;
    }
  }
  /** Keep the selection outline but remove the handles a governed note may not use. */
  hideHandles(t, e) {
    const n = [
      t ? ".svg_select_handle:not(.svg_select_handle_rot)" : "",
      e ? ".svg_select_handle_rot" : ""
    ].filter(Boolean);
    if (n.length)
      try {
        const o = this.target.node;
        (o.ownerSVGElement || o).querySelectorAll(n.join(", ")).forEach((r) => {
          r.style.display = "none", r.style.pointerEvents = "none";
        });
      } catch {
      }
  }
  /** Disable resize and rotate handles on the node. */
  disable() {
    if (this.isActive) {
      this.commitKeyRotation();
      try {
        const t = this.target;
        typeof t.select == "function" && t.select(!1), typeof t.resize == "function" && t.resize(!1), this.removeEventListeners(), this.isActive = !1;
      } catch (t) {
        console.warn("Failed to disable resize/rotate:", t);
      }
    }
  }
  addEventListeners() {
    this.target.on("beforeresize.resizerotate", (t) => {
      this.finish(), this._cancelled = !1;
      const e = t.detail.handler, n = t.detail.event.detail.event;
      e.preserveAspectRatio = !!(this.options.preserveAspectRatio || n.shiftKey);
      const o = this.node.options, s = this.target.bbox();
      if (this._start = {
        x: o.x ?? 0,
        y: o.y ?? 0,
        width: o.width ?? 0,
        height: o.height ?? 0,
        angle: o.rotate?.rotationAngle ?? 0,
        localX: s.x,
        localY: s.y
      }, this._rot = void 0, t.detail.event?.type === "rot") {
        const a = qe(n), l = a && this.toWorld(a);
        l && (this._rot = {
          angle: o.rotate?.rotationAngle ?? 0,
          centre: { x: (o.x ?? 0) + (o.width ?? 0) / 2, y: (o.y ?? 0) + (o.height ?? 0) / 2 },
          grab: l
        }), document.documentElement.style.cursor = pn, window.addEventListener("keydown", this.onGestureKey, !0), this.knobElement()?.setAttribute("data-state", "active"), this.knobElement()?.__paintKnob?.();
      }
      this._interacting = !0, this._didRotate = this._didResize = !1, this.node.disableConnectionHandles();
      const r = this.target.remember("_selectHandler")?.getHandlePoints(s);
      r && queueMicrotask(() => {
        e.points = r;
      });
    }), this.target.on("resize.resizerotate", (t) => {
      const { box: e, angle: n, eventType: o } = t.detail ?? {};
      if (this._cancelled) {
        t.preventDefault();
        return;
      }
      const s = this._start;
      if (!(!s || !e)) {
        if (t.preventDefault(), this.node.slate?.frameGestureStart?.("resize"), o === "rot") {
          const r = t.detail?.event, a = qe(r), l = a && this.toWorld(a);
          let c = null;
          if (this._rot && l ? c = fa(this._rot.angle, this._rot.centre, this._rot.grab, l, {
            shift: !!r?.shiftKey,
            coarse: typeof r?.type == "string" && r.type.startsWith("touch")
          }) : Number.isFinite(n) && n && (c = gn((this.node.options.rotate?.rotationAngle ?? 0) + n)), c === null) return;
          this._didRotate = !0, c !== (this.node.options.rotate?.rotationAngle ?? 0) && this.node.applyInteractionRotation(c), a && this._readout.show(c, a.x, a.y, typeof r?.type == "string" && r.type.startsWith("touch")), this.options.onRotate?.(t);
        } else {
          this._didResize = !0, this.node.backgroundRect.move(e.x, e.y), this.node.resizeTarget?.move(e.x, e.y), this.node.setSize(e.width, e.height);
          const r = this.node.options.width ?? e.width, a = this.node.options.height ?? e.height, l = e.x - s.localX + (r - s.width) / 2, c = e.y - s.localY + (a - s.height) / 2, h = s.angle * Math.PI / 180;
          this.node.options.x = s.x + (s.width - r) / 2 + Math.cos(h) * l - Math.sin(h) * c, this.node.options.y = s.y + (s.height - a) / 2 + Math.sin(h) * l + Math.cos(h) * c, this.node.svgGroup.fire("transform");
        }
        this.syncOverlay(), this.options.onResize?.(t), this.node.slate?.notifyNodeChanged(this.node);
      }
    }), window.addEventListener("mouseup", this.scheduleFinish), window.addEventListener("touchend", this.scheduleFinish), window.addEventListener("touchcancel", this.scheduleFinish);
  }
  finish() {
    if (clearTimeout(this._endTimer), !this._interacting) return;
    this._interacting = !1, window.removeEventListener("keydown", this.onGestureKey, !0), this._start = void 0, this._rot = void 0, this._readout.hide(), typeof document < "u" && (document.documentElement.style.cursor = "");
    const t = this.knobElement();
    t?.getAttribute("data-state") === "active" && (t.removeAttribute("data-state"), t.__paintKnob?.());
    const { id: e, options: n, slate: o } = this.node;
    (this._didRotate || this._didResize) && (this.node.finalizeInteraction(), this._didRotate && o?.announce?.(`Rotated to ${Math.round(xt(n.rotate?.rotationAngle ?? 0))} degrees`), o?.broadcast?.(this._didRotate ? "onNodeRotated" : "onNodeResized", {
      id: e,
      rotate: n.rotate,
      width: n.width,
      height: n.height,
      x: n.x,
      y: n.y,
      ...!this._didRotate && { vectorPath: n.vectorPath }
    }), o?.keepFramesBehind?.({ persist: !0 })), o?.getSelectedNodes().includes(this.node) && this.node.enableConnectionHandles(), this._didRotate = this._didResize = !1, o?.frameGestureEnd?.("resize");
  }
  removeEventListeners() {
    this.target.off(".resizerotate"), window.removeEventListener("mouseup", this.scheduleFinish), window.removeEventListener("touchend", this.scheduleFinish), window.removeEventListener("touchcancel", this.scheduleFinish), this.finish();
  }
  syncOverlay() {
    this.isActive && this.target.remember("_selectHandler")?.mutationHandler();
  }
  isEnabled() {
    return this.isActive;
  }
  /** Destroy the resize/rotate instance, disabling all plugins and clearing references */
  destroy() {
    this.disable(), this.node = null, this.target = null;
  }
  updateOptions(t) {
    this.options = { ...this.options, ...t }, this.isActive && (this.disable(), this.enable());
  }
  refresh() {
    this.isActive && (this.disable(), this.enable());
  }
}
typeof window < "u" && (window.SVG = be);
function Aa(i, t) {
  const e = Math.max(1, Number(t) || 1);
  return i === "dashed" ? `${e * 4} ${e * 3}` : i === "dotted" ? `0.1 ${e * 2.5}` : null;
}
class vi {
  /**
   * Creates a connector for a node. Manages connection lines to other nodes.
   *
   * @param node    - The parent Node instance
   * @param options - Connector configuration (line color, width, type, etc.)
   */
  constructor(t, e = {}) {
    this.connections = /* @__PURE__ */ new Map(), this.isActive = !1, this.node = t, this.slate = t.slate, this.options = {
      enabled: !1,
      padEllipse: !0,
      defaultLineColor: "#666666",
      defaultLineWidth: 2,
      // svg.connectable.js defaults as specified by user
      type: "curved",
      color: "#007cff",
      strokeWidth: 3,
      sourceAttach: "perifery",
      targetAttach: "perifery",
      markerSource: "null",
      markerTarget: "default",
      showHandles: !0,
      curveRadius: 30,
      ...e
    }, console.log("CONNECTOR_DEBUG: Created connector for node", this.node.id);
  }
  /** Enable the connector, making connection handles available. */
  enable() {
    if (!this.isActive)
      try {
        console.log("CONNECTOR_DEBUG: Enabling connector for node", this.node.id), this.node.svgGroup.connectable || (console.warn(
          "CONNECTOR_DEBUG: svg.connectable.js not available - may need SVG.js 3+ compatibility update"
        ), console.warn(
          "CONNECTOR_DEBUG: Connector functionality will be limited until svg.connectable.js is updated"
        )), this.ensureContainers(), this.isActive = !0, console.log("CONNECTOR_DEBUG: Connector enabled for node", this.node.id);
      } catch (t) {
        console.warn("CONNECTOR_DEBUG: Failed to enable connector:", t);
      }
  }
  /** Disable the connector and remove all connections. */
  disable() {
    if (this.isActive)
      try {
        console.log(
          "CONNECTOR_DEBUG: Disabling connector for node",
          this.node.id
        ), this.disconnectAll(), this.isActive = !1, console.log("CONNECTOR_DEBUG: Connector disabled for node", this.node.id);
      } catch (t) {
        console.warn("CONNECTOR_DEBUG: Failed to disable connector:", t);
      }
  }
  destroy() {
    this.disable(), this.connections.clear();
  }
  ensureContainers() {
    this.options.lineContainer || (this.slate.linesContainer || (this.slate.linesContainer = this.slate.canvas.group(), console.log("CONNECTOR_DEBUG: Created global lines container")), this.options.lineContainer = this.slate.linesContainer), this.options.markerContainer || (this.slate.markersContainer || (this.slate.markersContainer = this.slate.canvas.group(), console.log("CONNECTOR_DEBUG: Created global markers container")), this.options.markerContainer = this.slate.markersContainer);
  }
  connectTo(t, e = {}) {
    if (!this.isActive)
      return console.warn(
        "CONNECTOR_DEBUG: Connector not enabled for node",
        this.node.id
      ), null;
    try {
      console.log(
        "CONNECTOR_DEBUG: Connecting",
        this.node.id,
        "to",
        t.id
      );
      const n = e.connectionId || `${this.node.id}->${t.id}`;
      if (this.connections.has(n))
        return console.warn(
          "CONNECTOR_DEBUG: Connection already exists:",
          n
        ), this.connections.get(n);
      if (!this.node.svgGroup.connectable)
        return console.error(
          "CONNECTOR_DEBUG: svg.connectable.js not properly loaded or incompatible with SVG.js 3+"
        ), null;
      const o = e, s = {
        bezier: "curved",
        curved: "curved",
        orthogonal: "orthogonal",
        straight: "straight",
        linear: "straight"
      }, r = o.lineType ? s[o.lineType] || "curved" : this.options.type, a = o.showParentArrow != null ? o.showParentArrow ? this.options.markerSource || "arrow" : "null" : this.options.markerSource, l = o.showChildArrow != null ? o.showChildArrow ? this.options.markerTarget || "arrow" : "null" : this.options.markerTarget, c = this.node.svgGroup.connectable(
        {
          container: this.options.lineContainer,
          markers: this.options.markerContainer,
          type: r,
          color: o.lineColor || this.options.color,
          strokeWidth: o.lineWidth || this.options.strokeWidth,
          sourceAttach: this.options.sourceAttach,
          targetAttach: this.options.targetAttach,
          markerSource: a,
          markerTarget: l,
          showHandles: this.options.showHandles,
          curveRadius: this.options.curveRadius,
          lineCurviness: o.lineCurviness,
          lineCurveType: o.lineCurveType,
          // Edge-pin mode (optional): normalized local anchors {x,y} 0..1
          sourceAnchor: e.sourceAnchor,
          targetAnchor: e.targetAnchor,
          // An orthogonal line goes around the other notes in its way (vendor utils/orthoRoute.js).
          obstacles: () => this.otherNoteBoxes(t)
        },
        t.svgGroup
      );
      if (!c)
        return console.error("CONNECTOR_DEBUG: Failed to create connectable object"), null;
      c.connector?.attr?.({
        rel: `association-${this.node.id}-${t.id}`,
        "data-connection-id": n,
        "data-source-node-id": this.node.id,
        "data-target-node-id": t.id
      });
      const h = (u) => this.slate.governanceOf?.(u)?.capabilities?.canConnect === !1;
      h(this.node) && h(t) && (c.connector?.attr?.({ "pointer-events": "none", "data-governed": "line" }), c.hitArea?.attr?.({ "pointer-events": "none" }), c.hitArea?.node?.style && (c.hitArea.node.style.cursor = ""), c.setHandleVisibility?.(!1));
      const d = {
        id: n,
        source: this.node,
        target: t,
        connectable: c,
        lineColor: e.lineColor || this.options.defaultLineColor,
        lineWidth: e.lineWidth || this.options.defaultLineWidth,
        ...e
      };
      d.lineColor && c.setLineColor && c.setLineColor(d.lineColor), this.applyLineAppearance(c, d), c.labelAt = d.labelPosition, d.label && c.setLabel && c.setLabel(d.label), this.connections.set(n, d), this.slate.keepLinesUnderNotes?.();
      try {
        this.slate.markersContainer?.front?.();
      } catch {
      }
      if (c.onEndpointChange = (u) => this.handleEndpointChange(d, u), t.connector) {
        const u = `${t.id}<-${n}`;
        t.connector.connections.set(u, d);
      }
      return console.log("CONNECTOR_DEBUG: Successfully connected", n), c.onLineClick = () => {
        this.node.slate?.isReadOnly?.() || this.showLineCog(d, c, t.id);
      }, this.wireHandleReveal(c), this.options.onConnect?.(d), d;
    } catch (n) {
      return console.error("CONNECTOR_DEBUG: Failed to create connection:", n), console.error(
        "CONNECTOR_DEBUG: This might be due to SVG.js 3+ compatibility issues with svg.connectable.js"
      ), null;
    }
  }
  /**
   * Connect this node to a bare WORLD point (free-floating endpoint, L1b).
   * Backed by an invisible 1px "phantom" rect at the point so the existing
   * svg.connectable geometry (edge-solve on the target's bbox) works unchanged.
   * The synthetic id keys the connection like a normal one.
   */
  connectToPoint(t, e, n = {}) {
    this.isActive || this.enable();
    const o = this.options.lineContainer || this.slate.canvas;
    if (!o) return null;
    const s = o.rect(1, 1).move(t.x - 0.5, t.y - 0.5).fill("none").opacity(0);
    s._isPhantomRect = !0;
    const r = { id: e, svgGroup: s, _isFloating: !0 }, a = this.connectTo(r, n);
    return a && (a._phantom = s), a;
  }
  disconnectFrom(t) {
    const e = `${this.node.id}->${t.id}`, n = [...this.connections.entries()].filter(([, s]) => s.source === this.node && s.target?.id === t.id).map(([s]) => s);
    if (n.length === 0) return this.disconnectById(e);
    let o = !1;
    for (const s of n) o = this.disconnectById(s) || o;
    return o;
  }
  disconnectById(t) {
    try {
      const e = this.connections.get(t);
      if (!e)
        return console.warn("CONNECTOR_DEBUG: Connection not found:", t), !1;
      console.log("CONNECTOR_DEBUG: Disconnecting", t);
      try {
        e.connectable?.remove ? e.connectable.remove() : (e.connectable?.connector?.remove?.(), e.connectable?.hitArea?.remove?.()), e._phantom?.remove?.();
      } catch {
      }
      if (this.connections.delete(t), e.target && e.target.connector) {
        const n = `${e.target.id}<-${t}`;
        e.target.connector.connections.delete(n);
      }
      return console.log("CONNECTOR_DEBUG: Successfully disconnected", t), this.options.onDisconnect?.(e), !0;
    } catch (e) {
      return console.error("CONNECTOR_DEBUG: Failed to disconnect:", e), !1;
    }
  }
  disconnectAll() {
    console.log(
      "CONNECTOR_DEBUG: Disconnecting all connections for node",
      this.node.id
    );
    const t = Array.from(this.connections.keys());
    for (const e of t)
      this.disconnectById(e);
  }
  getConnections() {
    return Array.from(this.connections.values());
  }
  getConnection(t) {
    const e = `${this.node.id}->${t}`;
    return this.connections.get(e) || [...this.connections.values()].find((n) => n.source === this.node && n.target?.id === t) || null;
  }
  updateConnection(t, e) {
    try {
      const n = this.connections.get(t);
      if (!n)
        return console.warn(
          "CONNECTOR_DEBUG: Connection not found for update:",
          t
        ), !1;
      Object.assign(n, e);
      const o = n.connectable;
      if (o) {
        if (e.lineColor != null && o.setConnectorColor && o.setConnectorColor(e.lineColor), e.lineWidth != null && o.setStrokeWidth && o.setStrokeWidth(e.lineWidth), this.applyLineAppearance(o, n), e.label != null && o.setLabel && o.setLabel(e.label), "labelPosition" in e && (o.labelAt = e.labelPosition, o.positionLabel && o.positionLabel()), e.lineType != null && o.setType) {
          const s = {
            bezier: "curved",
            curved: "curved",
            orthogonal: "orthogonal",
            straight: "straight",
            linear: "straight"
          };
          o.setType(s[e.lineType] || "curved");
        }
        if (e.lineCurviness != null && (o.lineCurviness = e.lineCurviness), e.lineCurveType != null && (o.lineCurveType = e.lineCurveType, o.update?.()), e.showParentArrow != null || e.showChildArrow != null) {
          const s = e.showParentArrow ?? n.showParentArrow ? "arrow" : "null", r = e.showChildArrow ?? n.showChildArrow ?? !0 ? "arrow" : "null";
          o.setMarker?.(s, r);
        }
        o.update?.();
      }
      return console.log("CONNECTOR_DEBUG: Updated connection", t), !0;
    } catch (n) {
      return console.error("CONNECTOR_DEBUG: Failed to update connection:", n), !1;
    }
  }
  /**
   * The boxes of the notes other than this line's two ends (canvas units, which are the canvas's SVG
   * user units), for an orthogonal line to go around (vendor utils/orthoRoute.js decides which of them
   * block it: not the ends' own parts, not the frames around notes). A note's group and whether a line
   * reaches it tell its decorations (an icon on it) from the notes it frames (a grouped lane's linked
   * cards), as core/lineLayer.ts reads them. Comments and hidden notes are left out.
   */
  otherNoteBoxes(t) {
    const e = this.slate?.nodes?.allNodes ?? [], n = /* @__PURE__ */ new Set();
    for (const s of e)
      for (const r of s?.relationships?.getAssociations?.() ?? [])
        r?.parentId && n.add(r.parentId), r?.childId && n.add(r.childId);
    const o = [];
    for (const s of e) {
      if (!s || s === this.node || s === t) continue;
      const r = s.options || {};
      if (r.isComment || r.hidden) continue;
      const a = Number(r.width), l = Number(r.height);
      if (!(a > 0) || !(l > 0)) continue;
      const c = r.textYAlign === "top" && r.text ? { text: r.text, fontSize: r.fontSize, lineHeight: r.lineHeight, textXAlign: r.textXAlign, textYAlign: "top" } : null;
      o.push({ x: Number(r.x) || 0, y: Number(r.y) || 0, width: a, height: l, ...r.groupId && { group: String(r.groupId) }, ...r.groupId && n.has(r.id) && { linked: !0 }, ...c });
    }
    return o;
  }
  /** Apply v1 line opacity/effect fields to the visible connector path. */
  applyLineAppearance(t, e) {
    const n = t?.connector;
    if (n?.attr && (n.attr(
      "stroke-dasharray",
      Aa(e.lineDash, e.lineWidth || this.options.strokeWidth || 3)
    ), n.attr("stroke-linecap", e.lineDash === "dotted" ? "round" : null), e.lineOpacity != null && n.attr("stroke-opacity", e.lineOpacity), e.lineEffect !== void 0)) {
      const o = {
        dropShadow: "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))",
        postItNote: "drop-shadow(0 4px 2px rgba(0,0,0,0.5))",
        blur: "blur(2px)",
        pencil: "url(#sb-pencil-filter)"
      };
      n.attr("filter", o[e.lineEffect] || null);
    }
  }
  /**
   * Edge-pin mode: pin (or unpin with null) a connection's endpoint to a
   * normalized local anchor {x,y} in 0..1 on the source or target node.
   * A pinned endpoint stays on that point and rotates with the node; null
   * restores auto-flow (nearest-edge). Re-solves immediately.
   */
  setConnectionAnchor(t, e, n) {
    const o = this.getConnection(t);
    return o ? (e === "source" ? o.sourceAnchor = n : o.targetAnchor = n, o.connectable?.setAttachmentAnchor?.(e, n), !0) : !1;
  }
  // ─── A line's ends (see LineEnds.ts) ─────────────────────────────
  /** Whether an end of one of this note's lines follows its note, is pinned to a spot on its edge, or is free. */
  endState(t, e) {
    const n = this.connections.get(t), o = n?.connectable;
    return o ? (e === "source" ? o.source : o.target)?._isPhantomRect || e === "target" && n._phantom ? "free" : (e === "source" ? o.sourceAnchor : o.targetAnchor) ? "pinned" : "follow" : null;
  }
  /**
   * Where an end is on its note now, as an anchor: read from the line as drawn,
   * so pinning an end that follows keeps it exactly where it is. Null for a free end.
   */
  currentAnchor(t, e) {
    const n = this.connections.get(t);
    if (!n || this.endState(t, e) === "free") return null;
    const s = (e === "source" ? n.source : n.target)?.options || {}, r = e === "source" ? n.connectable?.sourceAnchor : n.connectable?.targetAnchor;
    if (r) return { x: r.x, y: r.y };
    try {
      const a = n.connectable?.connector?.node, l = Pt(a, () => a.getPointAtLength(e === "source" ? 0 : a.getTotalLength())), c = ie(
        { x: s.x || 0, y: s.y || 0, width: s.width || 1, height: s.height || 1, rotation: s.rotate?.rotationAngle || 0 },
        { x: l.x, y: l.y }
      );
      return Dn(c);
    } catch {
      return n.connectable?.getCurrentAnchor?.(e) ?? null;
    }
  }
  /**
   * Pin an end where it is now ("pinned"), at a given spot ({x, y}), or let it
   * follow its note ("follow"). Saved on the line, shared and undoable, like
   * every line property. False for a free end or a line this note does not hold.
   */
  setEnd(t, e, n) {
    const o = this.connections.get(t), s = o?.source;
    if (!o || s !== this.node || this.endState(t, e) === "free") return !1;
    const r = n === "follow" ? null : n === "pinned" ? this.currentAnchor(t, e) : Dn(n), a = e === "source" ? "sourceAnchor" : "targetAnchor";
    return s.relationships?.applyLineProperty(o.id, a, r), this.slate.broadcast?.("onLinePropertiesChanged", { id: s.id, associationId: o.id, prop: a, val: r }), this.describeHandles(o), this.slate.scheduleSelectionFrame?.(), !0;
  }
  /**
   * An end was dropped (the vendored lib has already moved the VIEW). The model
   * follows: on another note the end moves there, pinned to the spot when dropped
   * near the note's edge and following the note when dropped on its middle; on
   * empty canvas the end stays where it was let go, free. A line whose starting
   * end is let go belongs to the note at its far end from then on (drawn the same
   * way). The line keeps its id. Deferred a tick so the lib's dragend finishes
   * before the connection is drawn again.
   */
  handleEndpointChange(t, e) {
    const { which: n, targetNodeId: o, isPhantom: s, point: r } = e;
    setTimeout(() => {
      try {
        this.applyEndDrop(t, n, s ? null : o, r);
      } catch (a) {
        console.warn("CONNECTOR_DEBUG: endpoint change → model failed:", a);
      }
    }, 0);
  }
  applyEndDrop(t, e, n, o) {
    const s = this.slate, r = t.source, a = r?.relationships, l = a?.getAssociations?.().find((w) => w.id === t.id);
    if (!a || !l) return;
    const c = l.id, h = n ? s.nodes?.one?.(n) : null, d = () => {
      a.redraw?.(c), this.reselect(r.id, c);
    }, u = (w) => {
      if (!o) return null;
      const x = w.options || {}, v = ie(
        { x: x.x || 0, y: x.y || 0, width: x.width || 1, height: x.height || 1, rotation: x.rotate?.rotationAngle || 0 },
        o
      );
      return we(v.x, v.y);
    };
    if (h && (s.capabilitiesOf?.(h)?.canConnect === !1 || !h.relationships)) return d();
    const p = !!l.targetPoint, { parent: f, child: g, ...y } = l;
    if (e === "target") {
      if (!h)
        return o ? (a.removeAssociation(c), a.addFloatingAssociation(
          { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 },
          { ...y, childId: p ? l.childId : void 0, targetAnchor: null }
        ), this.reselect(r.id, c)) : d();
      if (h.id === r.id) return d();
      const w = u(h);
      if (!p && h.id === l.childId)
        return a.applyLineProperty(c, "targetAnchor", w), s.broadcast?.("onLinePropertiesChanged", { id: r.id, associationId: c, prop: "targetAnchor", val: w }), d();
      const { targetPoint: x, ...v } = y;
      return a.removeAssociation(c), a.addAssociation(h, { ...v, childId: h.id, targetAnchor: w }), this.reselect(r.id, c);
    }
    if (!h) {
      if (!o || p) return d();
      const w = s.nodes?.one?.(l.childId);
      return w?.relationships ? (a.removeAssociation(c), w.relationships.addFloatingAssociation(
        { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 },
        { ...Zs(y), parentId: w.id, childId: void 0 }
      ), this.reselect(w.id, c)) : d();
    }
    if (!p && h.id === l.childId) return d();
    const m = u(h);
    if (h.id === r.id)
      return a.applyLineProperty(c, "sourceAnchor", m), s.broadcast?.("onLinePropertiesChanged", { id: r.id, associationId: c, prop: "sourceAnchor", val: m }), d();
    a.removeAssociation(c);
    const b = { ...y, parentId: h.id, sourceAnchor: m };
    if (p) h.relationships.addFloatingAssociation(l.targetPoint, b);
    else {
      const w = s.nodes?.one?.(l.childId);
      if (!w) return;
      h.relationships.addAssociation(w, b);
    }
    this.reselect(h.id, c);
  }
  /** Select a line again once it has been drawn anew (after its end moved). */
  reselect(t, e) {
    setTimeout(() => this.slate.selectLine?.(t, e), 0);
  }
  /** Select one of this note's lines, as clicking it does. */
  selectConnection(t) {
    const e = this.connections.get(t);
    return !e || e.source !== this.node ? !1 : (this.showLineCog(e, e.connectable, e.target?.id), !0);
  }
  /**
   * Name each end handle of a selected line for what it is and does (a button
   * in the tab order, with a tooltip), and handle its keys: Enter or Space pins
   * an end where it is or lets it follow again; the arrow keys slide a pinned
   * end round its note's edge; Delete removes the line; Escape leaves it.
   */
  describeHandles(t, e = !0) {
    const n = t.connectable, o = (s) => {
      const r = String(s?.options?.text ?? "").replace(/\s+/g, " ").trim();
      return r ? `“${r.length > 40 ? r.slice(0, 39) + "…" : r}”` : "its note";
    };
    for (const s of ["source", "target"]) {
      const a = (s === "source" ? n?.sourceHandle : n?.targetHandle)?.element?.node;
      if (!a) continue;
      const l = this.endState(t.id, s), c = s === "source" ? "Start of the line" : "End of the line", h = o(s === "source" ? t.source : t.target), d = l === "free" ? `${c}: free, on no note` : l === "pinned" ? `${c}: pinned to a spot on ${h}` : `${c}: follows ${h}`, u = l === "free" ? "Drag it onto a note to attach it there." : l === "pinned" ? "Arrow keys move it along the edge; Enter lets it follow the note again. Drag it onto a note's middle to follow, onto empty canvas to leave it free." : "Enter pins it where it is; the arrow keys pin it and move it along the edge. Drag it onto a note's edge to pin it there, or onto empty canvas to leave it free.";
      a.setAttribute("role", "button"), a.setAttribute("tabindex", e ? "0" : "-1"), a.setAttribute("aria-label", d);
      let p = a.querySelector("title");
      p || (p = document.createElementNS("http://www.w3.org/2000/svg", "title"), a.appendChild(p)), p.textContent = `${d}. ${u}`, !a._sbEndKeys && (a._sbEndKeys = !0, a.addEventListener("keydown", (f) => {
        const g = s, y = this.connections.get(t.id);
        if (!y) return;
        const m = f.key, b = this.endState(y.id, g);
        if (m === "Enter" || m === " ") {
          if (b === "free") return;
          this.setEnd(y.id, g, b === "pinned" ? "follow" : "pinned");
        } else if (m.startsWith("Arrow")) {
          if (b === "free") return;
          const w = this.currentAnchor(y.id, g);
          if (!w) return;
          this.setEnd(y.id, g, Xs(w, m, f.shiftKey ? In / 5 : In));
        } else if (m === "Delete" || m === "Backspace")
          this.slate.removeSelectedLine?.();
        else if (m === "Escape")
          this.slate.clearLineCog?.(), a.blur?.();
        else
          return;
        f.preventDefault(), f.stopPropagation();
      }));
    }
  }
  /**
   * Miro-style hover reveal for a connection's endpoint handles. Handles are
   * hidden by default (CSS) and shown while the pointer is over the line, its
   * hit area, or a handle — then hidden again on leave, UNLESS the connection is
   * selected (`_handlesPinned`, set by showLineCog / cleared by clearLineCog).
   * Handles are created lazily by the vendored lib, so we resolve them at event
   * time rather than capturing them now.
   */
  wireHandleReveal(t) {
    const e = () => [t.sourceHandle?.element, t.targetHandle?.element].filter(
      (r) => r && r.node
    ), n = () => [t.sourceHandle?.glyph, t.targetHandle?.glyph].filter((r) => r && r.node), o = (r) => {
      [...e(), ...n()].forEach((a) => {
        r ? a.node.classList.add("connector-handle--revealed") : !t._handlesPinned && !t._handlesDragging && a.node.classList.remove("connector-handle--revealed");
      });
    };
    t._revealHandles = o;
    const s = () => e().forEach((r) => {
      r._revealArmed || (r._revealArmed = !0, r.on?.("mouseenter", () => o(!0)), r.on?.("mouseleave", () => o(!1)), r.on?.("dragstart", () => {
        t._handlesDragging = !0, o(!0);
      }), r.on?.("dragend", () => {
        t._handlesDragging = !1, t._handlesPinned || o(!1);
      }));
    });
    [t.hitArea, t.connector].forEach((r) => {
      r?.on?.("mouseenter", () => {
        o(!0), s();
      }), r?.on?.("mouseleave", () => o(!1));
    });
  }
  showLineCog(t, e, n) {
    const o = this.slate;
    o.clearLineCog?.();
    const s = e?.connector;
    let r, a;
    try {
      const w = s.bbox();
      r = w.cx, a = w.cy;
    } catch {
      return;
    }
    const l = o.markersContainer || o.canvas;
    if (!l) return;
    if (o.hostDrawsToolbar?.()) {
      this.selectLineConnectable(e), o.setSelectedLine?.(this.node, t.id, n, e), this.describeHandles(t);
      return;
    }
    const c = 15, h = 6, d = "#5b6472", u = [
      {
        key: "delete",
        color: "#e5484d",
        onClick: () => {
          this.node.relationships?.removeAssociation?.(n), o.clearLineCog?.();
        }
      }
    ];
    typeof o.options?.events?.onLineMenuRequested == "function" && u.push({
      key: "cog",
      color: d,
      onClick: () => this.openLinePane(t, e, n)
    });
    const p = u.length, f = c * 2 + h, g = p * (c * 2) + (p - 1) * h, y = r - g / 2 + c, m = l.group().addClass("line-cog").addClass("line-toolbar");
    m.rect(g + 14, c * 2 + 10).radius((c * 2 + 10) / 2).center(r, a).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 });
    const b = this.node.constructor;
    u.forEach((w, x) => {
      const v = y + x * f, A = m.group().addClass(`line-tool-${w.key}`);
      A.circle(c * 2).center(v, a).fill("#ffffff").attr("fill-opacity", 1e-3), b.drawToolIcon?.(A, w.key, v, a, w.color), A.attr("pointer-events", "all");
      try {
        A.node.style.cursor = "pointer";
      } catch {
      }
      A.on("mousedown", (S) => S.stopPropagation?.()), A.on("click", (S) => {
        S.stopPropagation?.(), w.onClick();
      });
    }), m.attr("pointer-events", "all"), o._activeLineCog = m, this.selectLineConnectable(e), o.setSelectedLine?.(this.node, t.id, n, e), this.describeHandles(t);
  }
  /**
   * Select the connector so its endpoint handles show — this is what makes the
   * endpoints draggable (L1 snap-anywhere). Tracked on the slate so
   * clearLineCog() (canvas click / node select) deselects it — no stuck state.
   */
  selectLineConnectable(t) {
    const e = this.slate;
    try {
      t.selectConnector?.(), e._activeLineConnectable = t, t._handlesPinned = !0, t._revealHandles?.(!0);
    } catch {
    }
    try {
      e.markersContainer?.front?.();
    } catch {
    }
  }
  openLinePane(t, e, n) {
    const o = this.node.slate?.options?.events;
    if (!o?.onLineMenuRequested) return;
    const s = this.node.relationships, r = s?.associations?.find((a) => a.childId === n) ?? s?.getAssociation?.(n) ?? t;
    o.onLineMenuRequested(this.node, r, (a = {}) => {
      if (r?.id && this.node.relationships)
        for (const [l, c] of Object.entries(a))
          this.node.relationships.applyLineProperty(
            r.id,
            l,
            c
          );
    });
  }
  isEnabled() {
    return this.isActive;
  }
  updateOptions(t) {
    this.options = { ...this.options, ...t }, console.log("CONNECTOR_DEBUG: Updated options for node", this.node.id);
  }
}
function Ke(i, t, e) {
  return {
    id: `${i}->${t}`,
    parentId: i,
    childId: t,
    lineColor: "#666666",
    lineOpacity: 1,
    lineEffect: "",
    lineType: "bezier",
    lineCurveType: "cubic",
    lineCurviness: 0.1,
    lineWidth: 3,
    isStraightLine: !1,
    showParentArrow: !1,
    showChildArrow: !0,
    ...e
  };
}
const Ca = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createDefaultAssociation: Ke
}, Symbol.toStringTag, { value: "Module" }));
class wi {
  constructor(t, e = {}) {
    this.assocMap = /* @__PURE__ */ new Map(), this.isActive = !1, this.node = t, this.slate = t.slate, this.isActive = e.enabled ?? !0;
  }
  /**
   * v1 contract: `.associations` is a plain ARRAY whose entries carry live
   * `parent`/`child` node references (host apps read `a.parent.options.id`
   * and PropType it as an array). The Map stays internal.
   */
  get associations() {
    const t = this.node?.slate;
    return Array.from(this.assocMap.values()).map((e) => ({
      ...e,
      parent: t?.nodes?.one?.(e.parentId) ?? (e.parentId === this.node.id ? this.node : void 0),
      child: t?.nodes?.one?.(e.childId) ?? (e.childId === this.node.id ? this.node : void 0)
    }));
  }
  // ─── Association management ──────────────────────────────────────
  /**
   * Add an association from this node (parent) to a child node.
   * Creates the visual connection via the Connector system.
   */
  addAssociation(t, e) {
    const n = Ke(this.node.id, t.id, e), o = this.node.slate;
    return !e?.id && (o?.capabilitiesOf?.(this.node).canConnect === !1 || o?.capabilitiesOf?.(t).canConnect === !1) || (e?.id || (n.id = this.unusedId(n.id)), this.assocMap.set(n.id, n), this.renderAssociation(n, t), this.node.slate?.broadcast?.("addRelationship", { ...n }), console.log(
      "RELATIONSHIP_DEBUG: Added association",
      n.id,
      "from",
      this.node.id,
      "to",
      t.id
    )), n;
  }
  /**
   * Remove a specific association by child node ID.
   */
  removeAssociation(t) {
    const e = this.assocMap.get(t), n = e ? [e] : Array.from(this.assocMap.values()).filter(
      (o) => o.childId === t
    );
    if (n.length === 0)
      return console.warn(
        "RELATIONSHIP_DEBUG: Association not found:",
        t
      ), !1;
    for (const o of n)
      this.node.connector && this.node.connector.disconnectById(o.id), this.assocMap.delete(o.id), console.log("RELATIONSHIP_DEBUG: Removed association", o.id), this.node.slate?.broadcast?.("removeRelationship", {
        parentId: this.node.id,
        childId: o.childId,
        id: o.id
      });
    return !0;
  }
  /**
   * Remove all associations from this node.
   */
  removeAll() {
    const t = Array.from(this.assocMap.keys());
    for (const e of t)
      this.removeAssociation(e);
  }
  /**
   * Apply a single line property (from the line-properties pane) to one
   * association: update the stored record (so it serializes/persists) AND
   * re-render the connector. Used by the onLinePropertiesChanged apply path
   * (local invoke + remote collab), which is why line edits now sync + persist.
   */
  applyLineProperty(t, e, n) {
    let o = this.assocMap.get(t);
    if (!o) {
      for (const r of this.assocMap.values())
        if (r.id === t) {
          o = r;
          break;
        }
    }
    if (!o) return !1;
    const s = o.id;
    if (o[e] = n, e === "sourceAnchor" || e === "targetAnchor") {
      const r = e === "sourceAnchor" ? "source" : "target";
      this.node.connector?.getConnections?.().find((l) => l.id === s)?.connectable?.setAttachmentAnchor?.(r, n);
    } else
      this.node.connector?.updateConnection(s, { [e]: n });
    return !0;
  }
  /**
   * Update all associations with new options (e.g., line color change).
   */
  updateAssociationsWith(t) {
    for (const [e, n] of this.assocMap)
      Object.assign(n, t), this.node.connector && this.node.connector.updateConnection(n.id, {
        lineColor: n.lineColor,
        lineWidth: n.lineWidth,
        lineOpacity: n.lineOpacity,
        lineEffect: n.lineEffect,
        lineDash: n.lineDash
      });
  }
  /**
   * Refresh all visual connections (e.g., after drag/move).
   * Called during node drag to update connector positions.
   */
  refresh() {
    console.log(
      "RELATIONSHIP_DEBUG: Refreshing associations for",
      this.node.id
    );
  }
  /**
   * Refresh only this node's own relationships (as parent).
   * Used by Invoker when line color changes.
   */
  refreshOwnRelationships() {
    for (const [t, e] of this.assocMap)
      if (this.slate.nodes.one(e.childId) && this.node.connector) {
        const o = `${this.node.id}->${e.childId}`;
        this.node.connector.updateConnection(o, {
          lineColor: e.lineColor,
          lineWidth: e.lineWidth,
          lineOpacity: e.lineOpacity,
          lineEffect: e.lineEffect,
          lineDash: e.lineDash
        });
      }
  }
  // ─── Query methods ───────────────────────────────────────────────
  /** Get all associations where this node is the parent */
  getAssociations() {
    return Array.from(this.assocMap.values());
  }
  /** Get a specific association by child ID (the canonical edge to that child) */
  getAssociation(t) {
    return this.assocMap.get(`${this.node.id}->${t}`);
  }
  /** True if an association with this exact id exists (parallel-edge aware). */
  hasAssociationId(t) {
    return this.assocMap.has(t);
  }
  /** Check if this node has any associations */
  hasAssociations() {
    return this.assocMap.size > 0;
  }
  /** Get count of associations */
  count() {
    return this.assocMap.size;
  }
  // ─── Serialization ───────────────────────────────────────────────
  /** Serialize all associations to JSON-compatible format */
  serialize() {
    return {
      associations: Array.from(this.assocMap.values())
    };
  }
  // ─── Lifecycle ───────────────────────────────────────────────────
  enable() {
    this.isActive = !0;
  }
  disable() {
    this.isActive = !1;
  }
  isEnabled() {
    return this.isActive;
  }
  /** Destroy the relationships, removing all associations and clearing references */
  destroy() {
    this.removeAll(), this.disable(), this.assocMap.clear(), this.node = null, this.slate = null;
  }
  // ─── Private helpers ─────────────────────────────────────────────
  /**
   * `id`, or `id~N` when a line on the slate already has it. Ids are unique across
   * the slate, not only on this note: a line keeps its id when its starting end moves
   * to another note, so `A->B` may be held by B while A connects to B again.
   */
  unusedId(t) {
    const e = this.slate?.nodes?.allNodes || [], n = (s) => this.assocMap.has(s) || e.some((r) => r && r !== this.node && r.relationships !== this && r.relationships?.hasAssociationId?.(s));
    if (!n(t)) return t;
    let o = 2;
    for (; n(`${t}~${o}`); ) o++;
    return `${t}~${o}`;
  }
  renderAssociation(t, e) {
    if (!this.node.connector) return;
    this.node.connector.isEnabled() || this.node.connector.enable();
    const n = {
      // Drive the connection identity from the association id so parallel edges
      // (`parent->child~N`) render as separate connections instead of colliding
      // on the pair-based key.
      connectionId: t.id,
      lineColor: t.lineColor,
      lineWidth: t.lineWidth,
      lineOpacity: t.lineOpacity,
      lineEffect: t.lineEffect,
      lineDash: t.lineDash,
      lineType: t.lineType,
      lineCurviness: t.lineCurviness,
      lineCurveType: t.lineCurveType,
      showParentArrow: t.showParentArrow,
      showChildArrow: t.showChildArrow,
      sourceAnchor: t.sourceAnchor,
      targetAnchor: t.targetAnchor,
      label: t.label,
      labelPosition: t.labelPosition
    };
    if (t.targetPoint) {
      this.node.connector.connectToPoint(
        t.targetPoint,
        t.childId,
        n
      );
      return;
    }
    e && this.node.connector.connectTo(e, n);
  }
  /**
   * Draw one of this note's lines again from its record (no change to the
   * model, nothing sent): puts back a line whose end was dropped somewhere it
   * cannot go, and redraws one whose end was re-pinned on its own note.
   */
  redraw(t) {
    const e = this.assocMap.get(t);
    return !e || !this.node.connector ? !1 : (this.node.connector.disconnectById(e.id), this.renderAssociation(e, e.targetPoint ? null : this.slate.nodes.one(e.childId)), !0);
  }
  /**
   * Add a free-floating association whose target is a bare world point rather
   * than a node (L1b). Backed by a phantom endpoint; broadcasts + persists like
   * a normal association (targetPoint travels in the record).
   */
  addFloatingAssociation(t, e) {
    const n = e?.childId || `__free_${Math.random().toString(36).slice(2, 10)}`, o = Ke(this.node.id, n, {
      ...e,
      parentId: this.node.id,
      childId: n,
      targetPoint: t,
      // A free end is on no note, so it is not pinned to one.
      targetAnchor: null
    });
    return e?.id || (o.id = this.unusedId(o.id)), this.assocMap.set(o.id, o), this.renderAssociation(o, null), this.node.slate?.broadcast?.("addRelationship", { ...o }), o;
  }
}
class xi {
  constructor(t) {
    this.patternElement = null, this.imageUrl = "", this.origWidth = 0, this.origHeight = 0, this.preserveAspectRatio = !0, this.node = t;
  }
  /**
   * Set an image fill on the node's background.
   *
   * Uses SVG pattern fills for proper scaling within the shape.
   */
  set(t, e, n, o = !0) {
    this.imageUrl = t, this.origWidth = e || this.node.options.width || 100, this.origHeight = n || this.node.options.height || 60, this.preserveAspectRatio = this.node.options.imageFit === "cover" ? !1 : o, this.node.options.image = t, this.node.options.imageOrigWidth = this.origWidth, this.node.options.imageOrigHeight = this.origHeight, this.render();
  }
  /**
   * Clear the image fill and restore the background color.
   */
  clear() {
    this.patternElement && (this.patternElement.remove(), this.patternElement = null), this.imageUrl = "", this.node.options.image = void 0;
    const t = this.node.contentPath ?? this.node.backgroundRect;
    t && t.fill(this.node.options.backgroundColor || "#f0f0f0");
  }
  /** Destroy the images instance, clearing all image data */
  destroy() {
    this.clear(), this.node = null;
  }
  /**
   * Update the image (e.g., after resize).
   */
  update() {
    this.imageUrl && this.render();
  }
  /** Check if an image is set */
  hasImage() {
    return !!this.imageUrl;
  }
  // ─── Private ─────────────────────────────────────────────────────
  render() {
    const t = this.node.contentPath ?? this.node.backgroundRect;
    if (!(!this.imageUrl || !t))
      try {
        this.patternElement && this.patternElement.remove();
        const e = this.origWidth || this.node.options.width || 100, n = this.origHeight || this.node.options.height || 60, o = this.node.svgGroup.root();
        if (!o) return;
        let s = o.defs();
        this.patternElement = s.pattern(e, n, (r) => {
          r.image(this.imageUrl).size(e, n).attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice");
        }).attr("patternUnits", "objectBoundingBox").attr("viewBox", `0 0 ${e} ${n}`).attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice").attr("width", "100%").attr("height", "100%"), t.fill(this.patternElement), console.log(
          "IMAGES_DEBUG: Set image fill for",
          this.node.id,
          "url:",
          this.imageUrl
        );
      } catch (e) {
        console.error("IMAGES_DEBUG: Failed to set image:", e);
      }
  }
}
const Ea = 10, Ne = (i) => {
  const t = i?.options || {};
  return { x: t.x || 0, y: t.y || 0, width: t.width || 1, height: t.height || 1, rotation: t.rotate?.rotationAngle || 0 };
};
function eo(i, t, e, n) {
  const s = document.elementFromPoint(t, e)?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
  if (s) return i.nodes?.one?.(s) ?? null;
  for (const r of i.nodes?.allNodes || []) {
    if (!r || r.id === n) continue;
    const a = i.element?.querySelector?.(`[data-node-id="${CSS.escape(r.id)}"]`)?.getBoundingClientRect?.();
    if (a && t >= a.left && t <= a.right && e >= a.top && e <= a.bottom) return r;
  }
  return null;
}
function _a(i, t) {
  i._lineTool?.cancel?.();
  const e = i.canvas;
  if (!e || !t?.relationships || i.isReadOnly?.() || i.isCommentOnly?.() || t.options?.isLocked || i.capabilitiesOf?.(t)?.canConnect === !1)
    return Promise.resolve({ result: "cancelled" });
  const n = i.markersContainer || e, o = n.path("M 0 0").fill("none").stroke({ color: "#1f6feb", width: 2.5, dasharray: "7,5", linecap: "round" }).addClass("line-tool-preview").attr("pointer-events", "none"), s = n.group().addClass("line-tool-tip").attr("pointer-events", "none");
  s.circle(20).center(0, 0).fill("#ffffff").attr("fill-opacity", 0.9), s.polygon("0,-8 8,0 0,8 -8,0").fill("#ffffff").stroke({ color: "#1f6feb", width: 2.5, linejoin: "round" }), s.hide();
  try {
    i.markersContainer?.front?.();
  } catch {
  }
  const r = i.element ?? e.node?.parentElement ?? null;
  r?.setAttribute?.("data-line-tool", "on");
  let a = null;
  const l = (c) => {
    if (a !== c) {
      try {
        a?.backgroundRect?.attr?.({ "stroke-dasharray": null });
      } catch {
      }
      a = c;
      try {
        c?.backgroundRect?.attr?.({ "stroke-dasharray": "8,4" });
      } catch {
      }
    }
  };
  return new Promise((c) => {
    let h = !1;
    const d = ["mousedown", "mouseup", "click", "pointerup", "touchstart", "touchend"];
    let u = !1, p = null;
    const f = () => {
      u = !1, p && clearTimeout(p), p = null, d.forEach((E) => window.removeEventListener(E, b, !0));
    }, g = (E) => {
      if (!h) {
        h = !0, l(null), window.removeEventListener("pointermove", x, !0), window.removeEventListener("pointerdown", T, !0), window.removeEventListener("pointerup", _, !0), window.removeEventListener("pointercancel", k, !0), window.removeEventListener("keydown", O, !0);
        try {
          o.remove(), s.remove();
        } catch {
        }
        r?.removeAttribute?.("data-line-tool"), i._lineTool === P && (i._lineTool = null), u || f(), c(E);
        try {
          E.associationId && E.nodeId && i.selectLine?.(E.nodeId, E.associationId), i.options?.events?.onLineToolChanged?.(!1);
        } catch (M) {
          console.warn("LINE_TOOL: after drawing", M);
        }
      }
    }, y = e.root?.()?.node ?? e.node ?? null, m = (E) => {
      const M = E.target;
      return !M || typeof M.nodeType != "number" ? !1 : !!y?.contains(M) || !!r?.contains(M);
    }, b = (E) => {
      u && (m(E) && (E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation?.()), E.type === "click" ? f() : (E.type === "pointerup" || E.type === "mouseup" || E.type === "touchend") && (p && clearTimeout(p), p = setTimeout(f, 350)));
    }, w = () => !i._destroyed && !t._removed && i.nodes?.one?.(t.id) === t, x = (E) => {
      if (!w()) return g({ result: "cancelled" });
      if (A && E.pointerId === A.id && Math.hypot(E.clientX - A.x, E.clientY - A.y) > Ea && (A = null), !m(E)) return;
      const M = e.point(E.clientX, E.clientY), R = eo(i, E.clientX, E.clientY, t.id), z = R && R.id !== t.id && i.capabilitiesOf?.(R)?.canConnect !== !1 ? R : null;
      l(z);
      const L = Vs(Ne(t), js(Ne(t), M));
      o.plot(`M ${L.x} ${L.y} L ${M.x} ${M.y}`), z ? s.hide() : s.show().attr("transform", `translate(${M.x},${M.y})`);
    }, v = /* @__PURE__ */ new Set();
    let A = null;
    const S = (E) => E.pointerType === "touch" || E.pointerType === "pen", C = (E) => {
      try {
        if (!w()) return g({ result: "cancelled" });
        N(E);
      } catch (M) {
        console.warn("LINE_TOOL: press failed", M), g({ result: "cancelled" });
      }
    }, T = (E) => {
      if (!S(E)) return C(E);
      m(E) && (E.isPrimary && v.clear(), v.add(E.pointerId), A = v.size === 1 ? { id: E.pointerId, x: E.clientX, y: E.clientY } : null);
    }, _ = (E) => {
      S(E) && (v.delete(E.pointerId), !(!A || A.id !== E.pointerId) && (A = null, C(E)));
    }, k = (E) => {
      v.delete(E.pointerId), A?.id === E.pointerId && (A = null);
    }, N = (E) => {
      if (!m(E) || E.button !== void 0 && E.button !== 0 && E.pointerType === "mouse") return;
      E.preventDefault(), E.stopPropagation(), E.stopImmediatePropagation(), u = !0, d.forEach((L) => window.addEventListener(L, b, !0));
      const M = e.point(E.clientX, E.clientY), R = eo(i, E.clientX, E.clientY, t.id);
      if (R && R.id === t.id) return g({ result: "cancelled" });
      if (R) {
        if (i.capabilitiesOf?.(R)?.canConnect === !1) return;
        const L = ie(Ne(R), M), U = we(L.x, L.y), F = t.relationships.addAssociation(R, U ? { targetAnchor: U } : void 0), j = t.relationships.hasAssociationId?.(F?.id);
        return g(j ? { result: "connected", associationId: F.id, nodeId: t.id } : { result: "cancelled" });
      }
      const z = t.relationships.addFloatingAssociation({ x: Math.round(M.x), y: Math.round(M.y) });
      g({ result: "free", associationId: z.id, nodeId: t.id });
    }, O = (E) => {
      E.key === "Escape" && (E.preventDefault(), E.stopPropagation(), g({ result: "cancelled" }));
    }, P = { nodeId: t.id, cancel: () => g({ result: "cancelled" }) };
    i._lineTool = P, window.addEventListener("pointermove", x, !0), window.addEventListener("pointerdown", T, !0), window.addEventListener("pointerup", _, !0), window.addEventListener("pointercancel", k, !0), window.addEventListener("keydown", O, !0), i.options?.events?.onLineToolChanged?.(!0);
  });
}
class Si {
  constructor(t, e = {}) {
    this.container = null, this.miniCanvas = null, this.viewportIndicator = null, this.nodeLayer = null, this.nodeShapes = /* @__PURE__ */ new Map(), this._enabled = !1, this.isDragging = !1, this.scale = 0.1, this.dragStartX = 0, this.dragStartY = 0, this.viewportStartX = 0, this.viewportStartY = 0, this.zoomControlsContainer = null, this.boundMouseMove = null, this.boundMouseUp = null, this.boundTouchMove = null, this.boundTouchEnd = null, this.refreshTimeoutId = null, this.pollIntervalId = null, this.zoomDisplayIntervalId = null, this.slate = t, this.options = {
      enabled: !1,
      position: "bottom-right",
      // Miro-style: bottom-right by default
      width: 200,
      height: 150,
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      // Light enough that the notes and lanes under the rectangle read through it;
      // the border carries the outline.
      viewportColor: "rgba(66, 133, 244, 0.12)",
      viewportBorderColor: "#4285f4",
      nodeColor: "#666666",
      borderRadius: 4,
      margin: 10,
      showZoomControls: !0,
      // Show zoom controls by default
      ...e
    };
  }
  enable() {
    this._enabled || (this._enabled = !0, this.createContainer(), this.createMiniCanvas(), this.renderNodes(), this.createViewportIndicator(), this.setupEventListeners(), this.updateViewport(), this.options.showZoomControls && this.createZoomControls(), console.log("BIRDSEYE_DEBUG: BirdsEye enabled"));
  }
  disable() {
    this._enabled && (this._enabled = !1, this.removeEventListeners(), this.removeZoomControls(), this.container && this.container.parentNode && this.container.parentNode.removeChild(this.container), this.container = null, this.miniCanvas = null, this.nodeLayer = null, this.viewportIndicator = null, this.nodeShapes.clear(), console.log("BIRDSEYE_DEBUG: BirdsEye disabled"));
  }
  isEnabled() {
    return this._enabled;
  }
  refresh() {
    this._enabled && (this.renderNodes(), this.updateViewport());
  }
  updateViewport() {
    if (!this._enabled || !this.viewportIndicator || !this.miniCanvas) return;
    const t = this.slate.panZoom;
    if (!t) return;
    const e = t.getZoom() || 1, n = t.getPan() || { x: 0, y: 0 }, o = this.options.width || 200, s = this.options.height || 150, r = this.calculateContentBounds(), a = Math.max(r.maxX - r.minX, 1), l = Math.max(r.maxY - r.minY, 1), c = 100, h = a + c * 2, d = l + c * 2;
    this.scale = Math.min(
      o / h,
      s / d
    );
    const u = (this.slate.options.viewPort?.originalWidth || 800) / e, p = (this.slate.options.viewPort?.originalHeight || 600) / e, f = (n.x - r.minX + c) * this.scale, g = (n.y - r.minY + c) * this.scale, y = u * this.scale, m = p * this.scale;
    this.viewportIndicator.move(f, g), this.viewportIndicator.size(Math.max(y, 10), Math.max(m, 10));
  }
  updateNodePosition(t) {
    if (!this._enabled) return;
    const e = this.nodeShapes.get(t.id);
    if (!e) return;
    const n = this.calculateContentBounds(), o = 100, s = (t.options.x - n.minX + o) * this.scale, r = (t.options.y - n.minY + o) * this.scale;
    this.animateShapeMove(e, s, r);
    const a = (t.options.width || 100) * this.scale, l = (t.options.height || 60) * this.scale;
    this.applyShapeRotation(e, t, s, r, a, l);
  }
  /**
   * Rotate a minimap shape to match the node's rotation, about its center.
   * Absolute (transform, not the relative .rotate()) so repeated updates don't
   * accumulate. Position (x/y attrs from move) is unaffected.
   */
  applyShapeRotation(t, e, n, o, s, r) {
    const a = e.options.rotate?.rotationAngle || 0;
    try {
      t.transform({ rotate: a, origin: [n + s / 2, o + r / 2] });
    } catch {
    }
  }
  /**
   * Q4: tween a minimap shape to (x,y) with a short easeInOutQuad rAF animation,
   * cancelling any in-flight tween so it retargets smoothly (e.g. during a drag).
   */
  animateShapeMove(t, e, n, o = 220) {
    if (typeof requestAnimationFrame > "u") {
      try {
        t.move(e, n);
      } catch {
      }
      return;
    }
    let s = e, r = n;
    try {
      s = t.x(), r = t.y();
    } catch {
    }
    if (t._beRaf)
      try {
        cancelAnimationFrame(t._beRaf);
      } catch {
      }
    const a = (h) => h < 0.5 ? 2 * h * h : 1 - Math.pow(-2 * h + 2, 2) / 2;
    let l = null;
    const c = (h) => {
      l === null && (l = h);
      const d = Math.min(1, (h - l) / o), u = a(d);
      try {
        t.move(s + (e - s) * u, r + (n - r) * u);
      } catch {
      }
      d < 1 ? t._beRaf = requestAnimationFrame(c) : t._beRaf = null;
    };
    t._beRaf = requestAnimationFrame(c);
  }
  /**
   * A note's silhouette in the minimap: a circle, the note's own outline for a
   * path shape (a star stays a star, here and in its connected copies), or the
   * box for a plain rectangle and anything without an outline.
   */
  drawShape(t, e, n, o, s, r) {
    if (e.options.shape === "circle") {
      const c = Math.min(s, r) / 2;
      return t.circle(c * 2).move(n, o);
    }
    const l = String(e.options.vectorPath || e.options.shape || "rectangle").toLowerCase() === "rectangle" || e.options.svgContent ? void 0 : Ye(e.options.shape, e.options.vectorPath);
    if (l)
      try {
        const c = Ze(l, e.options.width || s, e.options.height || r), h = c ? c.path : l.path, d = ve(h);
        if (d.width > 0 && d.height > 0 && [d.x, d.y].every(Number.isFinite)) {
          const u = hn(h, `m${s / d.width},0,0,${r / d.height},${n - d.x * s / d.width},${o - d.y * r / d.height}`);
          if (u) return t.path(u).attr("data-birdseye-outline", "1");
        }
      } catch {
      }
    return t.rect(s, r).move(n, o);
  }
  addNodeShape(t) {
    if (!this._enabled || !this.miniCanvas) return;
    const e = this.calculateContentBounds(), n = 100, o = (t.options.x - e.minX + n) * this.scale, s = (t.options.y - e.minY + n) * this.scale, r = (t.options.width || 100) * this.scale, a = (t.options.height || 60) * this.scale, l = this.nodeLayer ?? this.miniCanvas, c = this.drawShape(l, t, o, s, r, a);
    c.fill(t.options.backgroundColor || this.options.nodeColor), c.stroke({ width: 0 }), this.applyShapeRotation(c, t, o, s, r, a), this.nodeShapes.set(t.id, c);
    try {
      c.opacity(0), c.animate(220).opacity(1);
    } catch {
    }
    this.keepIndicatorOnTop();
  }
  /** The viewport rectangle is the last thing painted in the minimap. */
  keepIndicatorOnTop() {
    if (this.viewportIndicator)
      try {
        this.viewportIndicator.front();
      } catch {
      }
  }
  removeNodeShape(t) {
    const e = this.nodeShapes.get(t);
    if (e) {
      try {
        e._beRaf && cancelAnimationFrame(e._beRaf), e.animate(180).opacity(0).after(() => {
          try {
            e.remove();
          } catch {
          }
        });
      } catch {
        try {
          e.remove();
        } catch {
        }
      }
      this.nodeShapes.delete(t);
    }
  }
  createContainer() {
    this.container = document.createElement("div"), this.container.className = "slateboxjs-birdseye";
    const t = this.options.position || "bottom-right", e = this.options.margin || 10;
    switch (this.container.style.position = "absolute", this.container.style.width = `${this.options.width}px`, this.container.style.height = `${this.options.height}px`, this.container.style.backgroundColor = this.options.backgroundColor, this.container.style.borderRadius = `${this.options.borderRadius}px`, this.container.style.border = "1px solid #ccc", this.container.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)", this.container.style.overflow = "hidden", this.container.style.zIndex = "100", t) {
      case "top-left":
        this.container.style.top = `${e}px`, this.container.style.left = `${e}px`;
        break;
      case "top-right":
        this.container.style.top = `${e}px`, this.container.style.right = `${e}px`;
        break;
      case "bottom-left":
        this.container.style.bottom = `${e}px`, this.container.style.left = `${e}px`;
        break;
      case "bottom-right":
      default:
        this.container.style.bottom = `${e}px`, this.container.style.right = `${e}px`;
        break;
    }
    this.slate.element.appendChild(this.container);
  }
  createMiniCanvas() {
    this.container && (this.miniCanvas = be().addTo(this.container).size(this.options.width, this.options.height), this.miniCanvas.css({ "touch-action": "none" }), this.miniCanvas.rect(this.options.width, this.options.height).fill("#f8f9fa"), this.nodeLayer = this.miniCanvas.group().attr({ class: "slateboxjs-birdseye-nodes", "pointer-events": "none" }));
  }
  renderNodes() {
    if (!this.miniCanvas) return;
    this.nodeShapes.forEach((c) => c.remove()), this.nodeShapes.clear();
    const t = this.calculateContentBounds(), e = 100, n = Math.max(t.maxX - t.minX, 1), o = Math.max(t.maxY - t.minY, 1), s = n + e * 2, r = o + e * 2;
    this.scale = Math.min(
      this.options.width / s,
      this.options.height / r
    );
    const a = this.nodeLayer ?? this.miniCanvas;
    this.slate.getAllNodes().forEach((c) => {
      const h = (c.options.x - t.minX + e) * this.scale, d = (c.options.y - t.minY + e) * this.scale, u = Math.max((c.options.width || 100) * this.scale, 2), p = Math.max((c.options.height || 60) * this.scale, 2), f = this.drawShape(a, c, h, d, u, p);
      f.fill(c.options.backgroundColor || this.options.nodeColor), f.stroke({ width: 0 });
      const g = c.options.rotate?.rotationAngle || 0;
      if (g !== 0) {
        const y = h + u / 2, m = d + p / 2;
        f.rotate(g, y, m);
      }
      this.nodeShapes.set(c.id, f);
    }), this.keepIndicatorOnTop();
  }
  createViewportIndicator() {
    this.miniCanvas && (this.viewportIndicator = this.miniCanvas.rect(50, 40).attr("class", "slateboxjs-birdseye-viewport").fill(this.options.viewportColor).stroke({ color: this.options.viewportBorderColor, width: 2 }).attr("pointer-events", "all").css({ cursor: "move" }), this.viewportIndicator.on("mousedown", (t) => {
      t.preventDefault(), t.stopPropagation();
      const e = t;
      this.beginDrag(e.clientX, e.clientY), this.boundMouseMove = this.handleMouseMove.bind(this), this.boundMouseUp = this.handleMouseUp.bind(this), document.addEventListener("mousemove", this.boundMouseMove), document.addEventListener("mouseup", this.boundMouseUp);
    }), this.viewportIndicator.on(
      "touchstart",
      (t) => {
        const e = t, n = e.touches?.[0];
        n && (e.preventDefault(), e.stopPropagation(), this.beginDrag(n.clientX, n.clientY), this.removeTouchDragListeners(), this.boundTouchMove = (o) => {
          const s = o.touches?.[0] ?? o.changedTouches?.[0];
          s && (o.cancelable && o.preventDefault(), this.handleMouseMove({ clientX: s.clientX, clientY: s.clientY }));
        }, this.boundTouchEnd = () => {
          this.isDragging = !1, this.removeTouchDragListeners();
        }, document.addEventListener("touchmove", this.boundTouchMove, { passive: !1 }), document.addEventListener("touchend", this.boundTouchEnd), document.addEventListener("touchcancel", this.boundTouchEnd));
      },
      void 0,
      { passive: !1 }
    ), this.miniCanvas.on("mousedown", (t) => {
      const e = t;
      this.jumpTo(e.clientX, e.clientY);
    }), this.miniCanvas.on(
      "touchstart",
      (t) => {
        const e = t.touches?.[0];
        e && (t.preventDefault(), this.jumpTo(e.clientX, e.clientY));
      },
      void 0,
      { passive: !1 }
    ));
  }
  beginDrag(t, e) {
    this.isDragging = !0, this.dragStartX = t, this.dragStartY = e;
    const n = this.viewportIndicator.bbox();
    this.viewportStartX = n.x, this.viewportStartY = n.y;
  }
  /** Center the view on a point of the minimap. */
  jumpTo(t, e) {
    try {
      const n = this.miniCanvas.point(t, e), o = this.viewportIndicator?.bbox().width || 50, s = this.viewportIndicator?.bbox().height || 40, r = this.calculateContentBounds(), a = 100, l = (n.x - o / 2) / this.scale + r.minX - a, c = (n.y - s / 2) / this.scale + r.minY - a;
      this.slate.panZoom?.pan({ x: l, y: c });
    } catch {
    }
  }
  removeTouchDragListeners() {
    this.boundTouchMove && (document.removeEventListener("touchmove", this.boundTouchMove), this.boundTouchMove = null), this.boundTouchEnd && (document.removeEventListener("touchend", this.boundTouchEnd), document.removeEventListener("touchcancel", this.boundTouchEnd), this.boundTouchEnd = null);
  }
  handleMouseMove(t) {
    if (!this.isDragging || !this.viewportIndicator) return;
    const e = t.clientX - this.dragStartX, n = t.clientY - this.dragStartY, o = this.viewportStartX + e, s = this.viewportStartY + n;
    this.viewportIndicator.move(o, s);
    const r = this.calculateContentBounds(), a = 100, l = o / this.scale + r.minX - a, c = s / this.scale + r.minY - a;
    this.slate.panZoom?.pan({ x: l, y: c });
  }
  handleMouseUp() {
    this.isDragging = !1, this.boundMouseMove && (document.removeEventListener("mousemove", this.boundMouseMove), this.boundMouseMove = null), this.boundMouseUp && (document.removeEventListener("mouseup", this.boundMouseUp), this.boundMouseUp = null);
  }
  setupEventListeners() {
    this.slate.canvas && (this.slate.canvas.on?.("zoom.birdseye", () => {
      this.updateViewport();
    }), this.slate.canvas.on?.("panning.birdseye", () => {
      this.updateViewport();
    }), this.slate.canvas.on?.("panEnd.birdseye", () => {
      this.updateViewport();
    })), this.startPolling();
  }
  /**
   * Schedule a refresh using trailing-edge debounce.
   * Waits until events settle (300ms of no activity) before refreshing.
   * This avoids unnecessary updates during continuous operations like rotation.
   */
  scheduleRefresh() {
    this.refreshTimeoutId !== null && window.clearTimeout(this.refreshTimeoutId), this.refreshTimeoutId = window.setTimeout(() => {
      this.refresh(), this.refreshTimeoutId = null;
    }, 300);
  }
  removeEventListeners() {
    this.boundMouseMove && (document.removeEventListener("mousemove", this.boundMouseMove), this.boundMouseMove = null), this.boundMouseUp && (document.removeEventListener("mouseup", this.boundMouseUp), this.boundMouseUp = null), this.removeTouchDragListeners(), this.isDragging = !1, this.slate.canvas && this.slate.canvas.off?.(".birdseye"), this.refreshTimeoutId !== null && (window.clearTimeout(this.refreshTimeoutId), this.refreshTimeoutId = null), this.stopPolling();
  }
  startPolling() {
    this.pollIntervalId = window.setInterval(() => {
      this._enabled && this.updateViewport();
    }, 100);
  }
  stopPolling() {
    this.pollIntervalId !== null && (window.clearInterval(this.pollIntervalId), this.pollIntervalId = null);
  }
  createZoomControls() {
    if (!this.container) return;
    this.zoomControlsContainer = document.createElement("div"), this.zoomControlsContainer.className = "slateboxjs-birdseye-zoom-controls", this.zoomControlsContainer.style.cssText = `
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 4px;
      padding: 6px 8px;
      background: rgba(255, 255, 255, 0.95);
      border-top: 1px solid #e0e0e0;
      border-radius: 0 0 ${this.options.borderRadius}px ${this.options.borderRadius}px;
    `;
    const t = document.createElement("button");
    t.textContent = "−", t.title = "Zoom Out", t.style.cssText = this.getZoomButtonStyle(), t.addEventListener("click", () => this.slate.panZoom?.zoomOut()), this.zoomControlsContainer.appendChild(t);
    const e = document.createElement("span");
    e.id = "birdseye-zoom-display", e.style.cssText = `
      font-size: 12px;
      font-family: -apple-system, BlinkMacSystemFont, sans-serif;
      color: #333;
      min-width: 45px;
      text-align: center;
      cursor: pointer;
    `, e.textContent = "100%", e.title = "Reset to 100%", e.addEventListener("click", () => {
      this.slate.panZoom?.reset(), this.updateZoomDisplay();
    }), this.zoomControlsContainer.appendChild(e);
    const n = document.createElement("button");
    n.textContent = "+", n.title = "Zoom In", n.style.cssText = this.getZoomButtonStyle(), n.addEventListener("click", () => this.slate.panZoom?.zoomIn()), this.zoomControlsContainer.appendChild(n), this.container.appendChild(this.zoomControlsContainer), this.startZoomDisplayUpdates();
  }
  getZoomButtonStyle() {
    return `
      width: 28px;
      height: 28px;
      border: 1px solid #e0e0e0;
      background: #f8f9fa;
      cursor: pointer;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 500;
      color: #333;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.15s ease;
    `;
  }
  updateZoomDisplay() {
    const t = this.container?.querySelector("#birdseye-zoom-display");
    if (t && this.slate.panZoom) {
      const e = this.slate.panZoom.getZoom() || 1;
      t.textContent = `${Math.round(e * 100)}%`;
    }
  }
  startZoomDisplayUpdates() {
    this.zoomDisplayIntervalId = window.setInterval(() => {
      this._enabled && this.updateZoomDisplay();
    }, 200);
  }
  removeZoomControls() {
    this.zoomDisplayIntervalId !== null && (window.clearInterval(this.zoomDisplayIntervalId), this.zoomDisplayIntervalId = null), this.zoomControlsContainer && this.zoomControlsContainer.parentNode && (this.zoomControlsContainer.parentNode.removeChild(this.zoomControlsContainer), this.zoomControlsContainer = null);
  }
  calculateContentBounds() {
    const t = this.slate.getAllNodes();
    if (t.length === 0) {
      const r = this.slate.options.viewPort?.originalWidth || 800, a = this.slate.options.viewPort?.originalHeight || 600;
      return { minX: 0, minY: 0, maxX: r, maxY: a };
    }
    let e = 1 / 0, n = 1 / 0, o = -1 / 0, s = -1 / 0;
    return t.forEach((r) => {
      const a = r.options.x || 0, l = r.options.y || 0, c = r.options.width || 100, h = r.options.height || 60;
      e = Math.min(e, a), n = Math.min(n, l), o = Math.max(o, a + c), s = Math.max(s, l + h);
    }), { minX: e, minY: n, maxX: o, maxY: s };
  }
}
function pt(i) {
  const t = { ...i };
  return i.xPos !== void 0 && t.x === void 0 && (t.x = i.xPos, delete t.xPos), i.yPos !== void 0 && t.y === void 0 && (t.y = i.yPos, delete t.yPos), i.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = i.foregroundColor, delete t.foregroundColor), i.shapeHint !== void 0 && t.shape === void 0 && (t.shape = ka(i.shapeHint), delete t.shapeHint), i.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = i.svgString, delete t.svgString), i.blnStraight !== void 0 && (t.isStraightLine = i.blnStraight, delete t.blnStraight), mn(t), t;
}
function Ai(i) {
  if (!i || typeof i != "object") return !1;
  const t = i;
  return t.width !== void 0 || t.height !== void 0;
}
function mn(i) {
  return i && Ai(i.textOffset) && (i.textOffset = { x: 0, y: 0 }), i;
}
function D(i) {
  const t = { ...i };
  return t.xPos = i.x, t.yPos = i.y, t.foregroundColor = i.fontColor, i.shape && (t.shapeHint = i.shape), i.svgContent && (t.svgString = i.svgContent), t;
}
function yn(i) {
  const t = { ...i };
  return i.showbirdsEye !== void 0 && (t.birdsEye = {
    enabled: !!i.showbirdsEye,
    // Top-right by default so it doesn't collide with the host's bottom
    // chat/huddle panel (slatebox docks those bottom-right).
    position: "top-right",
    ...i.sizeOfbirdsEye ? { width: i.sizeOfbirdsEye, height: i.sizeOfbirdsEye } : {},
    ...i.birdsEye || {}
  }), t;
}
function Ci(i) {
  return { ...i };
}
function bn(i) {
  return {
    id: i.id || `${i.parentId}->${i.childId}`,
    childId: i.childId,
    parentId: i.parentId,
    isStraightLine: i.isStraightLine ?? i.blnStraight ?? !1,
    lineColor: i.lineColor || "#666666",
    lineEffect: i.lineEffect || "",
    lineDash: i.lineDash === "dashed" || i.lineDash === "dotted" ? i.lineDash : "solid",
    lineOpacity: i.lineOpacity ?? 1,
    lineType: i.lineType || "bezier",
    lineCurveType: i.lineCurveType || "cubic",
    lineCurviness: i.lineCurviness ?? 0.1,
    lineWidth: i.lineWidth ?? 3,
    showParentArrow: i.showParentArrow ?? !1,
    showChildArrow: i.showChildArrow ?? !0,
    sourcePoint: i.sourcePoint ?? null,
    targetPoint: i.targetPoint ?? null,
    sourceAnchor: i.sourceAnchor ?? null,
    targetAnchor: i.targetAnchor ?? null,
    label: i.label ?? "",
    ...typeof i.labelPosition == "number" && { labelPosition: i.labelPosition }
  };
}
function vn(i) {
  return {
    // Persist the association id so parallel edges (`A->B~2`) survive a save/reload
    // round-trip instead of collapsing back onto the canonical `A->B` and deduping.
    id: i.id,
    childId: i.childId,
    parentId: i.parentId,
    isStraightLine: i.isStraightLine,
    lineColor: i.lineColor,
    lineEffect: i.lineEffect,
    lineDash: i.lineDash ?? "solid",
    lineOpacity: i.lineOpacity,
    lineType: i.lineType,
    lineCurveType: i.lineCurveType,
    lineCurviness: i.lineCurviness,
    lineWidth: i.lineWidth,
    showParentArrow: i.showParentArrow,
    showChildArrow: i.showChildArrow,
    sourcePoint: i.sourcePoint ?? null,
    targetPoint: i.targetPoint ?? null,
    sourceAnchor: i.sourceAnchor ?? null,
    targetAnchor: i.targetAnchor ?? null,
    label: i.label ?? "",
    ...typeof i.labelPosition == "number" && { labelPosition: i.labelPosition }
  };
}
function ka(i) {
  return {
    rect: "rectangle",
    rectangle: "rectangle",
    roundedrectangle: "roundedrectangle",
    ellipse: "ellipse",
    circle: "circle",
    star: "star",
    trapezium: "trapezium",
    triangle: "triangle",
    pentagon: "pentagon",
    parallelogram: "parallelogram",
    octagon: "octagon",
    hexagon: "hexagon",
    rarrow: "rarrow",
    larrow: "larrow"
  }[i.toLowerCase()] || i;
}
function Ta(i) {
  const t = {
    options: yn(i.options || {}),
    nodes: [],
    shareId: i.shareId || ""
  };
  return Array.isArray(i.nodes) && (t.nodes = i.nodes.map((e) => {
    const n = pt(e.options || {}), o = { associations: [] };
    return e.relationships?.associations && (o.associations = e.relationships.associations.map(
      (s) => bn(s)
    )), {
      options: n,
      relationships: o
    };
  })), t;
}
function Ma(i) {
  const t = {
    options: Ci(i.options || {}),
    nodes: [],
    shareId: i.shareId || ""
  };
  return Array.isArray(i.nodes) && (t.nodes = i.nodes.map((e) => {
    const n = D(e.options || {}), o = { associations: [] };
    return e.relationships?.associations && (o.associations = e.relationships.associations.map(
      (s) => vn(s)
    )), {
      options: n,
      relationships: o
    };
  })), t;
}
const Ra = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  convertV1JsonToV2: Ta,
  convertV2JsonToV1: Ma,
  isLegacyTextOffset: Ai,
  normalizeLegacyTextOffset: mn,
  v1AssociationToV2: bn,
  v1NodeToV2: pt,
  v1SlateToV2: yn,
  v2AssociationToV1: vn,
  v2NodeToV1: D,
  v2SlateToV1: Ci
}, Symbol.toStringTag, { value: "Module" }));
function Ae(i, t, e) {
  const n = t || i.nodes.allNodes, s = (typeof i.isDerivedNode == "function" ? n.filter((r) => !i.isDerivedNode(r)) : n).map(
    (r) => Ei(r)
  );
  return e && s.forEach((r, a) => {
    r.options._presentationIndex = a;
  }), {
    options: Oa(i.options),
    nodes: s,
    shareId: i.options.shareId || ""
  };
}
async function Ce(i, t, e = !1, n = !1) {
  const o = typeof i == "string" ? JSON.parse(i) : i, s = e ? null : t.takeInlineDraft?.() ?? null;
  t.beginRemoteApply?.();
  let r = !1;
  try {
    const a = Na(o, t, e, n);
    await (t.holdUntilLoaded?.(a) ?? a), r = !0;
  } finally {
    if (t.endRemoteApply?.(), !r && !e)
      try {
        t.notifyNotesReplaced?.();
      } catch {
      }
  }
  e || t.notifyNotesReplaced?.(), s && t.resumeInlineDraft?.(s);
}
async function Na(i, t, e, n) {
  if (i.options) {
    const s = i.options;
    Object.assign(t.options, s), !e && !("style" in i.options) && delete t.options.style, !e && !("styleOriginal" in i.options) && delete t.options.styleOriginal, !e && !("infographic" in i.options) && delete t.options.infographic, i.shareId && (t.options.shareId = i.shareId), t.applyContainerStyle?.();
  }
  if (!e) {
    t.nodes.clear();
    try {
      t.linesContainer?.clear?.();
    } catch {
    }
  }
  const o = /* @__PURE__ */ new Map();
  if (Array.isArray(i.nodes)) {
    for (const r of i.nodes) {
      const a = _i(r.options), l = t.nodes.one(a.id);
      if (l)
        Object.assign(l.options, a), a.x !== void 0 && a.y !== void 0 && l.position(a.x, a.y), o.set(a.id, l);
      else {
        const c = t.addNode(a);
        c && o.set(c.id, c);
      }
    }
    const s = [];
    for (const r of o.values())
      r.ready && s.push(r.ready);
    s.length > 0 && await Promise.all(s);
    for (const r of i.nodes) {
      const a = r.options.id || r.options.xPos !== void 0 ? pt(r.options).id : r.options.id;
      if (!a) continue;
      const l = o.get(a) || t.nodes.one(a);
      if (!l) continue;
      const c = r.relationships?.associations;
      if (!(!Array.isArray(c) || c.length === 0))
        for (const h of c) {
          const d = bn(h);
          if (d.targetPoint && l?.relationships) {
            l.relationships.addFloatingAssociation(
              d.targetPoint,
              d
            );
            continue;
          }
          const u = o.get(d.childId) || t.nodes.one(d.childId);
          if (u && l)
            if (l.relationships)
              l.relationships.addAssociation(u, d);
            else
              try {
                l.connector.isEnabled() || l.connector.enable(), l.connector.connectTo(u, {
                  lineColor: d.lineColor,
                  lineWidth: d.lineWidth
                });
              } catch (p) {
                console.warn(
                  "SERIALIZATION_DEBUG: Failed to create connection",
                  d.parentId,
                  "->",
                  d.childId,
                  p
                );
              }
        }
    }
  }
  if (t.keepFramesBehind?.(), t.keepLinesUnderNotes?.(), !n && t.panZoom) {
    const s = () => {
      const a = t.nodes?.allNodes ?? [];
      if (!a.length) return null;
      let l = 1 / 0, c = -1 / 0;
      for (const h of a) {
        const d = h.options.x ?? 0, u = h.options.width ?? 100;
        l = Math.min(l, d), c = Math.max(c, d + u);
      }
      return (l + c) / 2;
    }, r = (a) => {
      if (t._destroyed) return;
      const l = t.element?.getBoundingClientRect?.(), c = !!l && l.width > 1 && l.height > 1, h = s();
      if (c && h !== null) {
        try {
          t.fitToContent();
        } catch {
        }
        const d = t.canvas?.viewbox?.();
        if (d && Math.abs(d.x + d.width / 2 - h) < d.width / 2) {
          typeof requestAnimationFrame < "u" && requestAnimationFrame(() => {
            try {
              t.fitToContent();
            } catch {
            }
          });
          return;
        }
      }
      a < 60 && setTimeout(() => r(a + 1), 50);
    };
    r(0);
  }
}
function Ei(i) {
  const t = D(i.options);
  if (i.svgGroup)
    try {
      const n = i.svgGroup.bbox();
      t.xPos = i.options.x ?? n.x, t.yPos = i.options.y ?? n.y;
    } catch {
      t.xPos = i.options.x ?? 0, t.yPos = i.options.y ?? 0;
    }
  if (i.getRotation) {
    const n = i.getRotation();
    n !== 0 && (t.rotate = { rotationAngle: n });
  }
  const e = [];
  if (i.relationships && typeof i.relationships.serialize == "function") {
    const n = i.relationships.serialize();
    if (n?.associations) {
      const o = i.slate, s = (r) => typeof r == "string" && typeof o?.isDerivedNode == "function" && o.isDerivedNode(o.nodes?.one?.(r));
      e.push(
        ...n.associations.filter((r) => !s(r.childId)).map((r) => vn(r))
      );
    }
  } else if (i.connector) {
    const n = i.connector.getConnections();
    for (const o of n)
      (o.source === i || o.source?.id === i.id) && e.push({
        childId: o.target?.id || o.target,
        parentId: i.id,
        isStraightLine: !1,
        lineColor: o.lineColor || "#666666",
        lineEffect: "",
        lineOpacity: 1,
        lineType: "bezier",
        lineCurviness: 0.1,
        lineCurveType: "cubic",
        lineWidth: o.lineWidth || 3
      });
  }
  return {
    options: t,
    relationships: {
      associations: e
    }
  };
}
function _i(i) {
  return pt(i);
}
function Oa(i) {
  const t = {}, e = [
    "id",
    "name",
    "description",
    "container",
    "instance",
    "shareId",
    "enabled",
    "allowDrag",
    "followMe",
    "mindMapMode",
    "autoResizeNodesBasedOnText",
    "useLayoutQuadrants",
    "autoEnableDefaultFilters",
    "showbirdsEye",
    "sizeOfbirdsEye",
    "showMultiSelect",
    "showZoom",
    "showUndoRedo",
    "showStatus",
    "showLocks",
    "isPublic",
    "isUnlisted",
    "isPrivate",
    "isTemplate",
    "basedOnTemplate",
    "allowCollaboration",
    "defaultLineColor",
    "style",
    // The infographic record (operations slate key infographic): the app's, kept as sent.
    "infographic",
    // The slate as it was before it first wore a style (the host's "Revert to original").
    "styleOriginal",
    "layoutType",
    "disableAutoLayoutOfManuallyPositionedNodes",
    "nodeOrder",
    "huddleType",
    "huddleEnabled",
    "tags",
    "templateMarkdown",
    "templatePrompt",
    "ai",
    // Which whole-slate replacement (undo/redo) this document already holds, so a
    // client that loads it does not rebuild the slate from the room's copy (Collab.ts).
    "collabBaseline"
  ];
  for (const n of e)
    i[n] !== void 0 && (t[n] = i[n]);
  return i.viewPort && (t.viewPort = { ...i.viewPort }), i.containerStyle && (t.containerStyle = { ...i.containerStyle }), t;
}
function ki(i) {
  return Ae(i);
}
const Pa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  deserialize: Ce,
  deserializeNodeOptions: _i,
  serialize: Ae,
  serializeNode: Ei,
  snapshot: ki
}, Symbol.toStringTag, { value: "Module" })), Da = /* @__PURE__ */ new Set(["collabBaseline", "viewPort"]), Je = (i, t) => i === t || JSON.stringify(i) === JSON.stringify(t), te = (i) => i?.options?.id, ce = (i) => i.relationships?.associations ?? [];
function zt(i) {
  return i.id != null && i.id !== "" ? String(i.id) : `${i.parentId}->${i.childId}`;
}
function no(i, t, e) {
  const n = {}, o = [];
  for (const s of Object.keys(t))
    e?.has(s) || (!(s in i) || !Je(i[s], t[s])) && (n[s] = t[s]);
  for (const s of Object.keys(i))
    e?.has(s) || s in t || o.push(s);
  return { set: n, unset: o };
}
const oo = (i) => Object.keys(i.set).length === 0 && i.unset.length === 0;
function io(i) {
  const t = /* @__PURE__ */ new Map();
  for (const e of i ?? []) {
    const n = te(e);
    n != null && t.set(n, e);
  }
  return t;
}
function Vt(i, t) {
  const e = no(i?.options ?? {}, t?.options ?? {}, Da), n = io(i?.nodes ?? []), o = io(t?.nodes ?? []), s = [], r = [], a = [];
  for (const [l, c] of o) {
    const h = n.get(l);
    if (!h) {
      s.push(c);
      continue;
    }
    if (Je(h, c)) continue;
    const d = no(h.options ?? {}, c.options ?? {}), u = new Map(ce(h).map((g) => [zt(g), g])), p = new Map(ce(c).map((g) => [zt(g), g])), f = { set: [], removed: [] };
    for (const [g, y] of p) Je(u.get(g), y) || f.set.push(y);
    for (const g of u.keys()) p.has(g) || f.removed.push(g);
    oo(d) && f.set.length === 0 && f.removed.length === 0 || a.push({ id: l, ...d, links: f });
  }
  for (const l of n.keys()) o.has(l) || r.push(l);
  return oo(e) && s.length === 0 && r.length === 0 && a.length === 0 ? null : { options: e, added: s, removed: r, changed: a };
}
function Ia(i, t) {
  const e = { ...i.options ?? {} };
  for (const [c, h] of Object.entries(t.options.set)) e[c] = h;
  for (const c of t.options.unset) delete e[c];
  const n = new Set(t.removed), o = new Map(t.changed.map((c) => [c.id, c])), s = new Map(t.added.map((c) => [te(c), c])), r = [];
  for (const c of i.nodes ?? []) {
    const h = te(c);
    if (h != null && n.has(h)) continue;
    if (h != null && s.has(h)) {
      r.push(s.get(h)), s.delete(h);
      continue;
    }
    const d = h != null ? o.get(h) : void 0;
    let u = c;
    if (d) {
      const p = { ...c.options ?? {} };
      for (const [g, y] of Object.entries(d.set)) p[g] = y;
      for (const g of d.unset) delete p[g];
      let f = ce(c);
      if (d.links.set.length || d.links.removed.length) {
        const g = new Set(d.links.removed), y = new Map(d.links.set.map((m) => [zt(m), m]));
        f = f.filter((m) => !g.has(zt(m))).map((m) => {
          const b = zt(m), w = y.get(b);
          return w ? (y.delete(b), w) : m;
        }), f.push(...y.values());
      }
      u = { ...c, options: p, relationships: { ...c.relationships ?? {}, associations: f } };
    }
    r.push(u);
  }
  r.push(...s.values());
  const a = new Set(r.map(te)), l = r.map((c) => {
    const h = ce(c), d = h.filter((u) => u.targetPoint || u.childId == null || a.has(u.childId));
    return d.length === h.length ? c : { ...c, relationships: { ...c.relationships, associations: d } };
  });
  return { ...i, options: e, nodes: l };
}
const jt = "Someone else changed that since, so there was nothing of yours to take back there.";
class Y {
  constructor(t, e = {}) {
    this.undoStack = [], this.redoStack = [], this.undoHost = [], this.redoHost = [], this.debounceTimer = null, this.isRestoring = !1, this.restoreQueue = Promise.resolve(), this.pendingRestores = 0, this.gestureRecordDue = !1, this.undoSteps = [], this.redoSteps = [], this.undoTouched = [], this.redoTouched = [], this.gestureDepth = 0, this.gestureChanged = !1, this.listeners = /* @__PURE__ */ new Set(), this.lastState = "", this.carried = /* @__PURE__ */ new WeakMap(), this.slate = t, this.options = {
      enabled: !0,
      maxHistory: 50,
      // Coalesce a burst of edits into one undo step, but land the snapshot soon
      // after activity stops so undo is responsive.
      debounceMs: 500,
      ...e
    };
  }
  /**
   * Take a snapshot of the current state.
   * Debounced to avoid excessive snapshots during rapid changes.
   *
   * @param init - If true, take immediately without debounce (initial state)
   */
  snap(t = !1) {
    if (!(!this.options.enabled || this.isRestoring)) {
      if (t) {
        this.takeSnapshot();
        return;
      }
      if (!this.gestureRecordDue) {
        if (this.gestureDepth > 0) {
          this.gestureChanged = !0, this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = null);
          return;
        }
        this.debounceTimer && clearTimeout(this.debounceTimer), this.debounceTimer = setTimeout(() => {
          this.debounceTimer = null, this.takeSnapshot();
        }, this.options.debounceMs);
      }
    }
  }
  /**
   * Record a step as soon as the current gesture has made all its changes,
   * without the pause that groups a burst of edits into one step.
   *
   * Deleting is one deliberate act: two notes deleted one after the other are
   * two steps, and undo brings back the last one only. (Several selected notes
   * deleted by one key press are still one step: their packages are all sent
   * before this record is taken.)
   */
  snapAfterGesture() {
    if (!(!this.options.enabled || this.isRestoring)) {
      if (this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = null), this.gestureDepth > 0) {
        this.gestureChanged = !0;
        return;
      }
      this.gestureRecordDue || (this.gestureRecordDue = !0, queueMicrotask(() => {
        this.gestureRecordDue && (this.gestureRecordDue = !1, !(!this.slate || this.isRestoring) && this.takeSnapshot());
      }));
    }
  }
  /**
   * Take an immediate snapshot, bypassing the debounce timer.
   * Useful for programmatic undo/redo sequences where you need
   * guaranteed snapshot state right now (e.g., tests, scripts).
   */
  forceSnapshot() {
    !this.options.enabled || this.isRestoring || (this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = null), this.gestureRecordDue = !1, this.gestureChanged = !1, this.takeSnapshot());
  }
  /** True while a change of this person's own waits to be recorded. */
  hasPending() {
    return !!(this.debounceTimer || this.gestureRecordDue || this.gestureChanged);
  }
  /**
   * Record a change still waiting for its pause (or its gesture) now, as a step of
   * its own. Nothing happens when nothing is waiting.
   */
  flushPending() {
    this.hasPending() && this.forceSnapshot();
  }
  /**
   * A pointer gesture began on the canvas (a drag, a resize, a rotation, a line drawn):
   * whatever it changes is one step, recorded by {@link endGesture}. An edit already
   * waiting for its pause is recorded first, as a step of its own.
   */
  beginGesture() {
    this.options.enabled && (this.gestureDepth === 0 && this.debounceTimer && this.forceSnapshot(), this.gestureDepth += 1);
  }
  /** True while a pointer gesture on the canvas is under way. */
  inGesture() {
    return this.gestureDepth > 0;
  }
  /** The gesture begun with {@link beginGesture} is over: its changes, if any, are one step. */
  endGesture() {
    this.gestureDepth !== 0 && (this.gestureDepth -= 1, !(this.gestureDepth > 0 || !this.gestureChanged) && (this.gestureChanged = !1, this.gestureRecordDue = !0, queueMicrotask(() => {
      this.gestureRecordDue && (this.gestureRecordDue = !1, !(!this.slate || this.isRestoring) && this.takeSnapshot());
    })));
  }
  /**
   * Record a step a host made in its own state (see {@link HostStep}) as the next step
   * of this person's history. A change of the drawing still waiting to be recorded is
   * recorded first, as a step of its own. Redo history is cleared, as by any new step.
   */
  recordHostStep(t) {
    !this.options.enabled || !this.slate || !t || typeof t.undo != "function" || typeof t.redo != "function" || (this.flushPending(), this.takeSnapshot(t));
  }
  /** Whether there is something to undo and to redo now. */
  state() {
    const t = this.undoSteps[this.undoStack.length - 1], e = this.redoSteps[this.redoStack.length - 1];
    return {
      canUndo: this.canUndo(),
      canRedo: this.canRedo(),
      undoLabel: this.canUndo() ? t?.label ?? null : null,
      redoLabel: this.canRedo() ? e?.label ?? null : null
    };
  }
  /**
   * Hear whenever there comes to be something, or nothing, to undo or redo, and what each
   * undo or redo did. Called at once with the state as it is. Returns a function that stops it.
   */
  subscribe(t) {
    if (typeof t != "function") return () => {
    };
    this.listeners.add(t);
    const e = this.state();
    this.lastState = JSON.stringify(e);
    try {
      t(e);
    } catch (n) {
      console.warn("UNDOREDO_DEBUG: listener threw", n);
    }
    return () => {
      this.listeners.delete(t);
    };
  }
  notify(t) {
    const e = this.state(), n = JSON.stringify(e);
    if (!(!t && n === this.lastState)) {
      this.lastState = n;
      for (const o of [...this.listeners])
        try {
          o(e, t);
        } catch (s) {
          console.warn("UNDOREDO_DEBUG: listener threw", s);
        }
      try {
        this.slate?.options?.events?.onUndoRedoChanged?.(e, t);
      } catch (o) {
        console.warn("UNDOREDO_DEBUG: onUndoRedoChanged threw", o);
      }
    }
  }
  /** Bring what the host keeps with the current record up to date (see Slate.beginHostStep). */
  refreshHostState() {
    !this.options.enabled || !this.slate || !this.undoStack.length || (this.undoHost[this.undoStack.length - 1] = this.hostState());
  }
  /** True when going back from record `index` to the one before changes nothing (drawing and host state alike). */
  sameAsBefore(t) {
    if (t < 1) return !1;
    try {
      if (Vt(this.undoStack[t - 1], this.undoStack[t]) !== null) return !1;
    } catch {
      return !1;
    }
    return Y.sameHost(this.undoHost[t - 1], this.undoHost[t]);
  }
  /** True when redoing the top redo record changes nothing from the current record. */
  redoChangesNothing() {
    const t = this.redoStack[this.redoStack.length - 1], e = this.undoStack[this.undoStack.length - 1];
    if (!t || !e) return !1;
    try {
      if (Vt(e, t) !== null) return !1;
    } catch {
      return !1;
    }
    return Y.sameHost(this.undoHost[this.undoStack.length - 1], this.redoHost[this.redoStack.length - 1]);
  }
  /** Whether two records' host states (Map of policy to state) hold the same. */
  static sameHost(t, e) {
    const n = (o) => {
      try {
        return JSON.stringify(o instanceof Map ? [...o.values()] : o ?? null);
      } catch {
        return String(Math.random());
      }
    };
    return n(t) === n(e);
  }
  /**
   * Undo this person's last step. A step someone else has since changed so that going
   * back would change nothing is passed over (and listeners are told so); the step
   * before it is undone instead. Returns false when there was nothing to undo.
   */
  undo() {
    this.hasPending() && this.forceSnapshot();
    let t = 0;
    for (; this.undoStack.length > 1; ) {
      const e = this.undoStack.length - 1, n = this.undoSteps[e];
      if (!n && this.undoTouched[e] && this.sameAsBefore(e)) {
        this.undoStack.splice(e, 1), this.undoHost.splice(e, 1), this.undoSteps.splice(e, 1), this.undoTouched.splice(e, 1), t += 1;
        continue;
      }
      this.redoStack.push(this.undoStack.pop()), this.redoHost.push(this.undoHost.pop()), this.redoSteps.push(this.undoSteps.pop() ?? null), this.redoTouched.push(this.undoTouched.pop() ?? !1);
      const o = this.undoStack[this.undoStack.length - 1], s = this.leavesTheirs(this.redoStack[this.redoStack.length - 1], o);
      return this.restore(o, "undo", this.undoHost[this.undoStack.length - 1], n ?? null, t, s), this.notify(), !0;
    }
    return t && this.notify({ action: "undo", done: !1, skipped: t, message: jt }), !1;
  }
  /**
   * Redo the last undone step. A step someone else has since changed so that redoing it
   * would change nothing is passed over. Returns false when there was nothing to redo.
   */
  redo() {
    let t = 0;
    for (; this.redoStack.length > 0; ) {
      const e = this.redoStack.length - 1, n = this.redoSteps[e];
      if (!n && this.redoTouched[e] && this.redoChangesNothing()) {
        this.redoStack.pop(), this.redoHost.pop(), this.redoSteps.pop(), this.redoTouched.pop(), t += 1;
        continue;
      }
      const o = this.leavesTheirs(this.undoStack[this.undoStack.length - 1], this.redoStack[e]), s = this.redoStack.pop(), r = this.redoHost.pop();
      this.redoSteps.pop();
      const a = this.redoTouched.pop() ?? !1;
      return this.undoStack.push(s), this.undoHost.push(r), this.undoSteps.push(n ?? null), this.undoTouched.push(a), this.restore(s, "redo", r, n ?? null, t, o), this.notify(), !0;
    }
    return t && this.notify({ action: "redo", done: !1, skipped: t, message: jt }), !1;
  }
  /**
   * The slate as it is now, taken just before other people's changes are
   * applied to it; pass it to {@link absorbRemote} once they have been. Null
   * when this slate keeps no history.
   */
  beforeRemote() {
    if (!this.options.enabled || !this.slate) return null;
    try {
      return Y.capture(this.slate);
    } catch {
      return null;
    }
  }
  /**
   * Other people's changes were applied to the slate (ordinary edits, or a
   * whole-slate replacement from their undo or redo). Records are whole slates,
   * so going back to one would put back the slate as this person recorded it and
   * take away everything the others did since, however long ago this person's
   * own step was. Their change is therefore carried into every record, undo and
   * redo alike: an undo then takes back only this person's own step.
   *
   * @param before - the slate just before those changes (see {@link beforeRemote})
   */
  absorbRemote(t) {
    if (!this.options.enabled || !this.slate) return;
    let e;
    try {
      e = Y.capture(this.slate);
    } catch {
      return;
    }
    if (t && typeof t == "object") {
      const n = Vt(t, e);
      n && (this.undoStack = this.undoStack.map((o) => this.absorbInto(o, t, n)), this.redoStack = this.redoStack.map((o) => this.absorbInto(o, t, n)), this.undoTouched = this.undoTouched.map(() => !0), this.redoTouched = this.redoTouched.map(() => !0));
    }
    this.isRestoring || this.hasPending() || this.undoStack.length === 0 || (this.undoStack[this.undoStack.length - 1] = e, this.undoHost[this.undoStack.length - 1] = this.hostState());
  }
  absorbInto(t, e, n) {
    const o = /* @__PURE__ */ new Set();
    for (const c of n.changed) {
      o.add(c.id);
      for (const h of c.links.set) typeof h.childId == "string" && o.add(h.childId);
    }
    for (const c of n.removed) o.delete(c);
    const s = Y.noteIds(t), r = (e.nodes ?? []).filter((c) => o.has(c?.options?.id) && !s.has(c.options.id)), a = Ia(r.length ? { ...t, nodes: [...t.nodes ?? [], ...JSON.parse(JSON.stringify(r))] } : t, n), l = /* @__PURE__ */ new Set([...this.carried.get(t) ?? [], ...r.map((c) => c.options.id)]);
    return l.size && this.carried.set(a, l), a;
  }
  leavesTheirs(t, e) {
    const n = e ? this.carried.get(e) : void 0;
    if (!n) return !1;
    const o = t && this.carried.get(t) || /* @__PURE__ */ new Set();
    return [...n].some((s) => !o.has(s));
  }
  /** Check if undo is available */
  canUndo() {
    return this.undoStack.length > 1;
  }
  /** Check if redo is available */
  canRedo() {
    return this.redoStack.length > 0;
  }
  /** Clear all history */
  clear() {
    this.undoStack = [], this.redoStack = [], this.undoHost = [], this.redoHost = [], this.undoSteps = [], this.redoSteps = [], this.undoTouched = [], this.redoTouched = [], this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = null), this.gestureRecordDue = !1, this.gestureChanged = !1, this.notify();
  }
  /** Destroy the undo/redo system, clearing all history and references */
  destroy() {
    this.clear(), this.listeners.clear(), this.isRestoring = !1, this.gestureDepth = 0, this.slate = null;
  }
  // ─── Private ─────────────────────────────────────────────────────
  takeSnapshot(t = null) {
    let e;
    try {
      e = Y.capture(this.slate);
    } catch {
      return;
    }
    this.redoStack = [], this.redoHost = [], this.redoSteps = [], this.redoTouched = [], this.undoStack.push(e), this.undoHost.push(this.hostState()), this.undoSteps.push(t), this.undoTouched.push(!1), this.undoStack.length > this.options.maxHistory && (this.undoStack.shift(), this.undoHost.shift(), this.undoSteps.shift(), this.undoTouched.shift(), this.undoSteps[0] = null), this.notify();
  }
  /**
   * The slate as a record: plain data, copied all the way down. A serialized note can share
   * nested objects with the live note (its `rotate` while it is not rotated), and a later
   * change to the live note would otherwise change the record with it (undoing a first
   * rotation left the note rotated).
   */
  static capture(t) {
    return JSON.parse(JSON.stringify(Ae(t)));
  }
  /** What the slate's host policies keep with a record taken now. */
  hostState() {
    try {
      return this.slate?.undoHostState?.() ?? null;
    } catch {
      return null;
    }
  }
  /** The ids of the ordinary notes a slate document holds. */
  static noteIds(t) {
    return new Set((t?.nodes ?? []).map((e) => e?.options?.id).filter((e) => typeof e == "string"));
  }
  /** A host step that did nothing is not offered the other way round. */
  dropStep(t, e) {
    const o = (e === "undo" ? this.redoSteps : this.undoSteps).lastIndexOf(t);
    if (!(o < 0))
      if (e === "undo") {
        if (o !== this.redoStack.length - 1) return;
        this.redoStack.pop(), this.redoHost.pop(), this.redoSteps.pop(), this.redoTouched.pop();
      } else {
        if (o !== this.undoStack.length - 1 || o < 1) return;
        this.undoStack.pop(), this.undoHost.pop(), this.undoSteps.pop(), this.undoTouched.pop();
      }
  }
  restore(t, e, n = null, o = null, s = 0, r = !1) {
    this.pendingRestores += 1, this.isRestoring = !0;
    let a = {
      action: e,
      done: !0,
      skipped: s,
      message: s || r ? jt : null
    };
    this.restoreQueue = this.restoreQueue.then(async () => {
      await this.slate.collab?.whenApplied?.();
      let l = null;
      try {
        l = Y.capture(this.slate);
      } catch {
        l = null;
      }
      let c = !0;
      if (o && l)
        try {
          c = Vt(l, t) !== null;
        } catch {
          c = !0;
        }
      if (c) {
        await Ce(JSON.stringify(t), this.slate, !1, !0), this.slate.viewCull?.refresh?.();
        const h = Y.noteIds(l), d = Y.noteIds(t);
        this.slate.restoreUndoHostState?.(n, {
          added: [...d].filter((p) => !h.has(p)),
          removed: [...h].filter((p) => !d.has(p))
        });
        const u = JSON.stringify(t);
        this.slate.broadcast?.("onSlateReplaced", {
          action: e,
          snapshot: u
        }), this.slate.options.events?.onTakeSnapshot?.({
          action: e,
          slateId: this.slate.options.id,
          snapshot: u
        });
      }
      if (o) {
        let h;
        try {
          h = await (e === "undo" ? o.undo() : o.redo());
        } catch (p) {
          console.warn("UNDOREDO_DEBUG: host step failed", p), h = { ok: !1, message: null };
        }
        const d = h === void 0 || h === !0 || typeof h == "object" && h !== null && h.ok !== !1, u = typeof h == "object" && h !== null && typeof h.message == "string" ? h.message : null;
        d ? u && (a = { ...a, message: u }) : (this.dropStep(o, e), a = { action: e, done: c, skipped: s, message: u ?? (s ? jt : null) });
      }
    }).catch(
      (l) => console.error("UNDOREDO_DEBUG: Restore failed", l)
    ).finally(() => {
      this.pendingRestores -= 1, this.pendingRestores === 0 && (this.isRestoring = !1), this.notify(a);
    });
  }
  /** Resolves once every undo and redo asked for so far has been carried out. */
  whenRestored() {
    return this.restoreQueue.then(() => {
    });
  }
}
function rt(i = 10) {
  const t = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let e = "";
  for (let n = 0; n < i; n++)
    e += t.charAt(Math.floor(Math.random() * t.length));
  return e;
}
function Ee(i) {
  function t(a) {
    return parseInt(a, 16) || 0;
  }
  function e(a) {
    const l = t(a) / 255;
    return l <= 0.03928 ? l / 12.92 : Math.pow((l + 0.055) / 1.055, 2.4);
  }
  function n(a) {
    return 0.2126 * e(a.substr(1, 2)) + 0.7152 * e(a.substr(3, 2)) + 0.0722 * e(a.substr(-2));
  }
  function o(a, l) {
    const c = n(a), h = n(l);
    return (Math.max(c, h) + 0.05) / (Math.min(c, h) + 0.05);
  }
  const s = o(i || "#fff", "#ffffff"), r = o(i || "#fff", "#000000");
  return s > r ? "#ffffff" : "#000000";
}
function La(i, t = "normal 10pt Arial") {
  const e = String(i).split(`
`), n = t.split(" "), o = "normal", s = n?.[0]?.includes("pt") ? parseFloat(n?.[0]?.replace(/pt/gi, "")) : 10, r = n?.slice(1).join(" ").trim();
  if (typeof document > "u")
    return {
      width: Math.max(...e.map((d) => d.length)) * s * 0.6,
      height: e.length * s * 1.4 + 10
    };
  const a = document.createElement("canvas"), l = [], c = 0.98;
  if (e.forEach((d) => {
    const u = a.getContext("2d");
    if (!u) return;
    const p = s * c;
    u.font = `${o} ${p}pt ${r}`, l.push(u.measureText(d));
  }), a.remove(), l.length === 0)
    return {
      width: Math.max(...e.map((d) => d.length)) * s * 0.6,
      height: e.length * s * 1.4 + 10
    };
  let h = 0;
  return l.forEach((d) => {
    h += (d.actualBoundingBoxAscent || s) + (d.actualBoundingBoxDescent || s * 0.3) + 5;
  }), {
    width: Math.max(...l.map((d) => d.width)),
    height: h + 10
  };
}
function wn(i, t) {
  const e = (s) => {
    const r = (s || "").replace("#", "");
    if (r.length < 6) return 0;
    const a = (d) => {
      const u = d / 255;
      return u <= 0.03928 ? u / 12.92 : Math.pow((u + 0.055) / 1.055, 2.4);
    }, l = a(parseInt(r.substr(0, 2), 16) || 0), c = a(parseInt(r.substr(2, 2), 16) || 0), h = a(parseInt(r.substr(4, 2), 16) || 0);
    return 0.2126 * l + 0.7152 * c + 0.0722 * h;
  }, n = e(i), o = e(t);
  return (Math.max(n, o) + 0.05) / (Math.min(n, o) + 0.05);
}
function za(i) {
  return i?.path ? ve(i.path) : { x: 0, y: 0, x2: 100, y2: 100, width: 100, height: 100, cx: 50, cy: 50 };
}
function Ga(i, t) {
  return hn(i, t);
}
function Ba(i, t) {
  const e = String(i).split(/ /g), o = String(i).split("").length / t, s = [];
  let r = [], a = 0;
  return e.forEach((l) => {
    a += l.length, a < o || s.length === t - 1 ? r.push(l) : (s.push(r.join(" ")), a = l.length, r = [l]);
  }), r.length > 0 && s.push(r.join(" ")), s.join(`
`);
}
function Fa(i, t) {
  return Math.floor(Math.random() * (t - i + 1)) + i;
}
function Ha(i, t, e, n, o = !0) {
  if (!o)
    return { width: e, height: n };
  const s = Math.min(
    e / i,
    n / t
  );
  return {
    width: i * s,
    height: t * s
  };
}
function $a(i) {
  return i.replace(/[^a-zA-Z0-9\s-]/g, "").replace(/\s+/g, "-").toLowerCase();
}
function Ua(i) {
  return i instanceof HTMLElement || i instanceof SVGElement;
}
function Wa(i) {
  return typeof document > "u" ? null : document.getElementById(i);
}
function Ya() {
  return typeof navigator > "u" ? !1 : /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
function Za() {
  return typeof navigator > "u" ? !1 : /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}
function Xa(i) {
  i && (i.preventDefault(), i.stopPropagation());
}
function Va(i, t) {
  const e = [];
  for (let n = 0; n < i.length; n += t)
    e.push(i.slice(n, n + t));
  return e;
}
const ja = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  _transformPath: Ga,
  chunk: Va,
  contrastRatio: wn,
  createMultiLineText: Ba,
  el: Wa,
  getBBox: za,
  getTextWidth: La,
  guid: rt,
  isElement: Ua,
  isMobile: Za,
  isSafari: Ya,
  obtainProportionateWidthAndHeightForResizing: Ha,
  randomInt: Fa,
  safeForUrls: $a,
  stopEvent: Xa,
  whiteOrBlack: Ee
}, Symbol.toStringTag, { value: "Module" })), qa = ["text/uri-list", "text/plain"], Oe = /* @__PURE__ */ new Set();
let Rt = null;
function so(i) {
  if (!i) return null;
  const t = String(i).split(/\r?\n/).map((e) => e.trim()).filter((e) => e && !e.startsWith("#"));
  return t.length !== 1 ? null : Xo(t[0]) ? t[0] : null;
}
class Ti {
  constructor(t, e = {}) {
    this.onPaste = null, this.onDragOver = null, this.onDrop = null, this.onPress = null, this.slate = t, this.options = { enabled: !0, ...e };
  }
  isEnabled() {
    return this.options.enabled && this.onPaste !== null;
  }
  updateOptions(t) {
    this.options = { ...this.options, ...t }, this.options.enabled ? this.enable() : this.disable();
  }
  /** Listen for pastes on the page and drops on this canvas. */
  enable() {
    if (this.options.enabled = !0, this.onPaste || typeof document > "u") return;
    this.onPaste = (e) => this.handlePaste(e), this.onDragOver = (e) => this.handleDragOver(e), this.onDrop = (e) => this.handleDrop(e), this.onPress = () => {
      Rt = this;
    }, document.addEventListener("paste", this.onPaste);
    const t = this.slate?.element;
    t?.addEventListener("dragover", this.onDragOver), t?.addEventListener("drop", this.onDrop), t?.addEventListener("pointerdown", this.onPress, !0), Oe.add(this);
  }
  disable() {
    this.options.enabled = !1, this.onPaste && document.removeEventListener("paste", this.onPaste);
    const t = this.slate?.element;
    this.onDragOver && t?.removeEventListener("dragover", this.onDragOver), this.onDrop && t?.removeEventListener("drop", this.onDrop), this.onPress && t?.removeEventListener("pointerdown", this.onPress, !0), this.onPaste = this.onDragOver = this.onDrop = null, this.onPress = null, Oe.delete(this), Rt === this && (Rt = null);
  }
  destroy() {
    this.disable(), this.slate = null;
  }
  /**
   * Make a media note for `url` with its centre at `at` (canvas coordinates; the
   * middle of the view when left out). False when the address is not a video a
   * note plays, or this viewer may not add notes.
   */
  add(t, e, n = "call") {
    const o = Xo(t);
    if (!o || !this.canAdd()) return !1;
    const s = e ?? this.viewCentre(), r = { url: t, media: o, x: Math.round(s.x), y: Math.round(s.y), via: n }, a = this.slate.options?.events?.onMediaRequested;
    if (typeof a == "function")
      return a(r), !0;
    const l = qs(o.provider), c = {
      id: rt(),
      x: r.x - l.width / 2,
      y: r.y - l.height / 2,
      width: l.width,
      height: l.height
    };
    Ks(c, o);
    const h = this.slate.addNode(c);
    try {
      this.slate.selectNodes?.([h], !1);
    } catch {
    }
    return !0;
  }
  // ─── Private ─────────────────────────────────────────────────────
  canAdd() {
    const t = this.slate;
    return !!t && t.options?.enabled !== !1 && !t.isReadOnly?.() && !t.isCommentOnly?.();
  }
  viewCentre() {
    const t = this.slate.element?.getBoundingClientRect?.();
    if (!t || !t.width) return { x: 0, y: 0 };
    try {
      return this.slate.clientToWorld({ x: t.left + t.width / 2, y: t.top + t.height / 2 });
    } catch {
      return { x: 0, y: 0 };
    }
  }
  /** A paste belongs to the canvas when focus is on the page itself or inside this canvas, never in a field. */
  ownsPaste(t) {
    const e = t;
    return !e || !this.slate?.element || e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable || e.closest?.('[role="dialog"], [aria-modal="true"]') ? !1 : this.slate.element.contains(e) ? !0 : e !== document.body && e !== document.documentElement ? !1 : Rt ? Rt === this : Oe.size === 1;
  }
  handlePaste(t) {
    if (!this.options.enabled || t.defaultPrevented || !this.ownsPaste(t.target) || this.slate.nodes?.allNodes?.some((n) => n?.editor?.isInlineEditing?.())) return;
    const e = so(t.clipboardData?.getData("text/plain"));
    e && this.add(e, void 0, "paste") && t.preventDefault();
  }
  dropped(t) {
    const e = t.dataTransfer;
    if (!e) return null;
    for (const n of qa) {
      const o = so(e.getData(n));
      if (o) return o;
    }
    return null;
  }
  handleDragOver(t) {
    if (!this.options.enabled || !this.canAdd()) return;
    Array.from(t.dataTransfer?.types ?? []).includes("text/uri-list") && (t.preventDefault(), t.dataTransfer && (t.dataTransfer.dropEffect = "copy"));
  }
  handleDrop(t) {
    if (!this.options.enabled || t.defaultPrevented) return;
    const e = this.dropped(t);
    if (!e) return;
    let n;
    try {
      n = this.slate.clientToWorld({ x: t.clientX, y: t.clientY });
    } catch {
      n = void 0;
    }
    this.add(e, n, "drop") && (t.preventDefault(), t.stopPropagation());
  }
}
class Mi {
  constructor(t) {
    this.el = null, this.targetNodes = [], this.boundContext = null, this.boundDismiss = null, this.boundEsc = null, this.slate = t;
  }
  /** Bind the global contextmenu handler. */
  enable() {
    this.boundContext || (this.boundContext = (t) => this.onContextMenu(t), document.addEventListener("contextmenu", this.boundContext, !0));
  }
  /** Unbind + close. */
  disable() {
    this.boundContext && (document.removeEventListener("contextmenu", this.boundContext, !0), this.boundContext = null), this.close();
  }
  // ─── Private ─────────────────────────────────────────────────────
  onContextMenu(t) {
    const e = t.target;
    if (e?.closest?.(".sb-inline-editor")) {
      this.close();
      return;
    }
    const o = e?.closest?.("[data-node-id]")?.getAttribute?.("data-node-id");
    if (!o) {
      this.close();
      return;
    }
    const s = this.slate.nodes?.one?.(o);
    if (!s) return;
    if (t.preventDefault(), this.slate.governanceOf?.(s)) {
      this.close(), this.slate.selectNodes?.([s], !1);
      return;
    }
    (this.slate.getSelectedNodes?.() || []).includes(s) || this.slate.selectNodes?.([s], !1), this.open(t.clientX, t.clientY);
  }
  open(t, e) {
    this.close();
    const n = document.createElement("div");
    n.className = "sb-context-menu", n.style.cssText = "position:fixed;z-index:100000;background:#fff;border:1px solid #e3e5ea;border-radius:8px;box-shadow:0 6px 24px rgba(0,0,0,0.18);padding:4px 0;min-width:180px;font:13px/1.4 system-ui,-apple-system,sans-serif;color:#222;user-select:none;", n.style.left = `${t}px`, n.style.top = `${e}px`, this.targetNodes = [...this.slate.getSelectedNodes?.() || []].filter(
      (a) => !this.slate.governanceOf?.(a)
    );
    const o = this.targetNodes.length, s = [
      { label: "Bring to front", act: () => this.forEachTarget((a) => a.toFront?.()) },
      { label: "Send to back", act: () => this.forEachTarget((a) => a.toBack?.()) },
      { label: "Duplicate", act: () => this.duplicateTargets() },
      { label: "Delete", act: () => this.deleteTargets(), danger: !0 }
    ];
    o >= 2 && s.push(
      { divider: !0 },
      { label: "Align left", act: () => this.slate.alignNodes?.("left", this.targetNodes) },
      { label: "Align center", act: () => this.slate.alignNodes?.("centerH", this.targetNodes) },
      { label: "Align right", act: () => this.slate.alignNodes?.("right", this.targetNodes) },
      { label: "Align top", act: () => this.slate.alignNodes?.("top", this.targetNodes) },
      { label: "Align middle", act: () => this.slate.alignNodes?.("middle", this.targetNodes) },
      { label: "Align bottom", act: () => this.slate.alignNodes?.("bottom", this.targetNodes) }
    ), o >= 3 && s.push(
      { label: "Distribute horizontally", act: () => this.slate.distributeNodes?.("horizontal", this.targetNodes) },
      { label: "Distribute vertically", act: () => this.slate.distributeNodes?.("vertical", this.targetNodes) }
    );
    for (const a of s) {
      if (a.divider) {
        const c = document.createElement("div");
        c.style.cssText = "height:1px;background:#e3e5ea;margin:4px 0;", n.appendChild(c);
        continue;
      }
      const l = document.createElement("div");
      l.textContent = a.label || "", l.style.cssText = "padding:7px 16px;cursor:pointer;white-space:nowrap;" + (a.danger ? "color:#d32f2f;" : ""), l.addEventListener("mouseenter", () => {
        l.style.background = a.danger ? "#fdecea" : "#f2f4f7";
      }), l.addEventListener("mouseleave", () => {
        l.style.background = "";
      }), l.addEventListener("click", (c) => {
        c.stopPropagation();
        try {
          a.act?.();
        } catch {
        }
        this.close();
      }), n.appendChild(l);
    }
    document.body.appendChild(n), this.el = n;
    const r = n.getBoundingClientRect();
    r.right > window.innerWidth && (n.style.left = `${Math.max(4, window.innerWidth - r.width - 8)}px`), r.bottom > window.innerHeight && (n.style.top = `${Math.max(4, window.innerHeight - r.height - 8)}px`), this.boundDismiss = (a) => {
      this.el && !this.el.contains(a.target) && this.close();
    }, this.boundEsc = (a) => {
      a.key === "Escape" && this.close();
    }, setTimeout(() => {
      this.boundDismiss && document.addEventListener("pointerdown", this.boundDismiss, !0), this.boundEsc && document.addEventListener("keydown", this.boundEsc, !0);
    }, 0);
  }
  close() {
    this.el && (this.el.remove(), this.el = null), this.boundDismiss && (document.removeEventListener("pointerdown", this.boundDismiss, !0), this.boundDismiss = null), this.boundEsc && (document.removeEventListener("keydown", this.boundEsc, !0), this.boundEsc = null);
  }
  forEachTarget(t) {
    for (const e of this.targetNodes) t(e);
  }
  /** Delete the target nodes (removeNode broadcasts onNodeDeleted → persists). */
  deleteTargets() {
    if (!(this.slate.isReadOnly?.() || this.slate.isCommentOnly?.())) {
      for (const t of [...this.targetNodes]) this.slate.mayDelete?.(t) !== !1 && this.slate.removeNode?.(t.id);
      this.slate.clearSelection?.();
    }
  }
  /** Duplicate these notes (offset +20,+20, connections between them kept) and select the copies. */
  duplicate(t) {
    this.targetNodes = [...t], this.duplicateTargets();
  }
  /** Duplicate the target nodes offset (+20,+20); addNode broadcasts → persists. */
  duplicateTargets() {
    if (this.slate.isReadOnly?.() || this.slate.isCommentOnly?.()) return;
    const t = [], e = /* @__PURE__ */ new Map(), n = new Set(this.targetNodes.map((s) => s.id));
    for (const s of this.targetNodes) {
      let r;
      try {
        r = JSON.parse(JSON.stringify(s.options || {}));
      } catch {
        r = { ...s.options || {} };
      }
      const a = r.id;
      r.id = rt(), r.x = (r.x || 0) + 20, r.y = (r.y || 0) + 20, delete r.parentArrowForChildren, delete r.noChildArrowForChildren, delete r.associations;
      try {
        const l = this.slate.addNode?.(r);
        l && (t.push(l), a && e.set(a, l));
      } catch {
      }
    }
    const o = [];
    for (const s of this.targetNodes) {
      const r = s.relationships?.assocMap;
      if (r) {
        for (const a of r.values())
          if (n.has(a.childId)) {
            let l = {};
            try {
              l = JSON.parse(JSON.stringify(a));
            } catch {
              l = { ...a };
            }
            delete l.id, delete l.childId, delete l.parentId, o.push({
              parentSrcId: s.id,
              childSrcId: a.childId,
              data: l
            });
          }
      }
    }
    if (t.length > 0) {
      const s = () => {
        this.slate.selectNodes?.(t, !1);
        for (const a of o) {
          const l = e.get(a.parentSrcId), c = e.get(a.childSrcId);
          if (l && c)
            try {
              l.relationships?.addAssociation?.(c, a.data);
            } catch {
            }
        }
      }, r = t.map((a) => a?.ready).filter(Boolean);
      r.length ? Promise.all(r).then(s).catch(s) : setTimeout(s, 120);
    }
  }
}
const Ft = class Ft {
  constructor(t, e = {}) {
    this.boundHandler = null, this.clipboard = [], this.clipboardEdges = [], this.pasteCount = 0, this.nudgeFrom = null, this.nudgeTimer = null, this.slate = t, this.options = {
      enabled: !0,
      nudgeDistance: 5,
      ...e
    };
  }
  /** Bind global keyboard shortcuts */
  bindGlobal() {
    this.boundHandler || (this.boundHandler = (t) => this.handleKeyDown(t), document.addEventListener("keydown", this.boundHandler), console.log("KEYBOARD_DEBUG: Global bindings active"));
  }
  /** Unbind global keyboard shortcuts */
  unbindGlobal() {
    this.boundHandler && (document.removeEventListener("keydown", this.boundHandler), this.boundHandler = null, console.log("KEYBOARD_DEBUG: Global bindings removed"));
  }
  /** Enable keyboard shortcuts */
  enable() {
    this.options.enabled = !0;
  }
  /** Disable keyboard shortcuts (keeps bindings, ignores events) */
  disable() {
    this.options.enabled = !1;
  }
  // ─── Private ─────────────────────────────────────────────────────
  handleKeyDown(t) {
    if (!this.options.enabled) return;
    const e = t.target;
    if (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable)
      return;
    const n = Ft.isTypingKey(t), o = t.ctrlKey || t.metaKey;
    if (!(e instanceof Element && e !== document.body && e !== document.documentElement && !this.slate.element.contains(e) && (!o || e.closest(Ft.MODAL_SURFACES))) && !this.offerKeyToPolicy(t) && !(n && t.key !== "?" && this.typeIntoSelected(t))) {
      if (o && !t.altKey) {
        const r = /^[a-z]$/i.test(t.key) ? t.key.toLowerCase() : t.code === "KeyZ" ? "z" : t.code === "KeyY" ? "y" : "";
        if (r === "z") {
          t.shiftKey ? this.redo(t) : this.undo(t);
          return;
        }
        if (r === "y" && !t.shiftKey) {
          this.redo(t);
          return;
        }
      }
      switch (t.key) {
        case "Delete":
        case "Backspace":
          this.deleteSelected(t);
          break;
        case "a":
          o && this.selectAll(t);
          break;
        case "c":
          o && this.copySelected(t);
          break;
        case "v":
          o && this.pasteClipboard(t);
          break;
        case "d":
          o && this.duplicateSelected(t);
          break;
        case "g":
        case "G":
          o && (t.preventDefault(), t.shiftKey ? this.slate.ungroupNodes?.() : this.slate.groupNodes?.());
          break;
        case "]":
          o && this.bringToFront(t);
          break;
        case "[":
          o && this.sendToBack(t);
          break;
        case "Escape":
          if (this.stopPlayingMedia()) {
            t.preventDefault();
            break;
          }
          this.deselect(t);
          break;
        case "?":
          console.log(
            `SlateboxJS Keyboard Shortcuts:
  Delete/Backspace — remove selected
  Ctrl+Z — undo
  Ctrl+Shift+Z or Ctrl+Y — redo
  Ctrl+A — select all
  Ctrl+C / Ctrl+V — copy / paste
  Ctrl+D — duplicate
  Ctrl+] / Ctrl+[ — bring to front / send to back
  Escape — deselect
  Arrow keys — nudge selected (Shift = larger step)
  Tab — focus next node
  Enter/Space — select focused node
  ? — show this help`
          ), this.slate.announce?.("Keyboard shortcuts reference logged to console");
          break;
        case "F2":
          this.startInlineEditSelected(t);
          break;
        case "Enter":
          if (t.repeat && e.matches("[data-node-id]") || this.enterSelectedGroup(t) || this.startInlineEditSelected(t)) break;
          this.selectFocused(t);
          break;
        case " ":
          this.selectFocused(t);
          break;
        case "Tab":
          if (!t.shiftKey) {
            const r = this.slate.getSelectedNodes()[0];
            r?.svgGroup.node === e && r.focusFirstConnectionHandle() && t.preventDefault();
          }
          break;
        case "ArrowUp":
        case "ArrowDown":
        case "ArrowLeft":
        case "ArrowRight":
          if (this.offerArrowToHost(t)) break;
          this.handleArrowKey(t);
          break;
      }
    }
  }
  /** A host that took the arrows over (slate.claimArrowKeys) gets them first; true means it kept the key. */
  offerArrowToHost(t) {
    const e = this.slate.arrowKeysClaim?.();
    if (typeof e != "function") return !1;
    try {
      return e(t) === !0;
    } catch (n) {
      return console.warn("KEYBOARD: the host's arrow-key handler failed", n), !0;
    }
  }
  deleteSelected(t) {
    const e = this.slate.getSelectedNodes();
    if (e.length === 0 || this.slate.isReadOnly?.() || this.slate.isCommentOnly?.()) return;
    t.preventDefault();
    const n = [...e].filter((o) => this.slate.mayDelete?.(o) ?? this.caps(o).canDelete !== !1);
    if (n.length !== 0) {
      for (const o of n)
        o.options?.isComment && !this.slate.canRemoveComments?.() || this.slate.removeNode(o.id);
      this.slate.clearSelection();
    }
  }
  /** What may be done to `node` (everything, unless a host policy governs it). */
  caps(t) {
    return this.slate.capabilitiesOf?.(t) ?? {};
  }
  /** Whether a host policy governs `node`. */
  governed(t) {
    return !!this.slate.governanceOf?.(t);
  }
  /** Give a key to the policy of the single selected governed note. True when it handled the key. */
  offerKeyToPolicy(t) {
    const e = this.slate.getSelectedNodes?.() ?? [];
    if (e.length !== 1) return !1;
    const n = e[0], o = this.slate.governanceOf?.(n);
    if (!o?.policy?.onKeyDown || n.editor?.isInlineEditing?.()) return !1;
    const s = this.slate;
    if (s.options?.enabled === !1 || s.isReadOnly?.() || s.isCommentOnly?.()) return !1;
    try {
      return o.policy.onKeyDown(n, t) === !0;
    } catch (r) {
      return console.warn("DRAG_POLICY: onKeyDown threw", r), !1;
    }
  }
  undo(t) {
    t.preventDefault(), typeof this.slate.undo == "function" ? this.slate.undo() : this.slate.undoRedo?.undo();
  }
  redo(t) {
    t.preventDefault(), typeof this.slate.redo == "function" ? this.slate.redo() : this.slate.undoRedo?.redo();
  }
  selectAll(t) {
    t.preventDefault();
    const e = this.slate.nodes.allNodes;
    e.length > 0 && this.slate.selectNodes(e, !1);
  }
  /** Stop every video playing on the slate; true when one was. */
  stopPlayingMedia() {
    let t = !1;
    for (const e of this.slate.nodes?.allNodes ?? [])
      e?.media?.isPlaying?.() && (e.media.stop(), t = !0);
    return t;
  }
  deselect(t) {
    if (t.preventDefault(), this.slate.getEnteredGroupId?.()) {
      this.slate.exitGroup?.();
      return;
    }
    this.slate.clearSelection();
  }
  /**
   * A serializable snapshot of a node's paintable options — enough to recreate
   * it, minus identity (id) and relationship arrays (which reference the OLD node
   * ids and would create dangling connections on a copy).
   */
  snapshotNode(t) {
    let e = {};
    try {
      e = JSON.parse(JSON.stringify(t.options || {}));
    } catch {
      e = { ...t.options || {} };
    }
    const n = e.id;
    return delete e.id, delete e.parentArrowForChildren, delete e.noChildArrowForChildren, delete e.associations, delete e.relationships, n && (e.__srcId = n), e;
  }
  /**
   * Capture the connectors whose BOTH endpoints are within `nodes` — the internal
   * edges of a selection. Duplicating/pasting a connected group must recreate these
   * between the copies (Miro parity), or the copies come out disconnected.
   */
  internalEdges(t) {
    const e = new Set(t.map((o) => o.id)), n = [];
    for (const o of t) {
      const s = o.relationships?.assocMap;
      if (s) {
        for (const r of s.values())
          if (e.has(r.childId)) {
            let a = {};
            try {
              a = JSON.parse(JSON.stringify(r));
            } catch {
              a = { ...r };
            }
            delete a.id, delete a.childId, delete a.parentId, n.push({ parentSrcId: o.id, childSrcId: r.childId, data: a });
          }
      }
    }
    return n;
  }
  /** Ctrl/Cmd+C — copy the selected nodes to the internal clipboard. */
  copySelected(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter(
      (n) => this.caps(n).canDuplicate !== !1
    );
    e.length !== 0 && (t.preventDefault(), this.clipboard = e.map((n) => this.snapshotNode(n)), this.clipboardEdges = this.internalEdges(e), this.pasteCount = 0, this.slate.announce?.(`Copied ${this.clipboard.length} node(s)`));
  }
  /** Ctrl/Cmd+V — paste the clipboard nodes (offset), then select the copies. */
  pasteClipboard(t) {
    this.clipboard.length !== 0 && (t.preventDefault(), this.pasteCount++, this.createCopies(this.clipboard, 20 * this.pasteCount, this.clipboardEdges));
  }
  /** Ctrl/Cmd+] — bring the selected node(s) to the front of the z-order. */
  bringToFront(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter((n) => !this.governed(n));
    if (e.length !== 0) {
      t.preventDefault();
      for (const n of e) n.toFront?.();
    }
  }
  /** Ctrl/Cmd+[ — send the selected node(s) to the back of the z-order. */
  sendToBack(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter((n) => !this.governed(n));
    if (e.length !== 0) {
      t.preventDefault();
      for (const n of e) n.toBack?.();
    }
  }
  /** Ctrl/Cmd+D — duplicate the current selection in place (offset). */
  duplicateSelected(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter(
      (o) => this.caps(o).canDuplicate !== !1
    );
    if (e.length === 0) return;
    t.preventDefault();
    const n = e.map((o) => this.snapshotNode(o));
    this.createCopies(n, 20, this.internalEdges(e));
  }
  /**
   * Create fresh nodes from option snapshots, offset by (offset,offset) and each
   * given a new id, then select the new nodes. addNode() broadcasts onNodeAdded,
   * so copies persist + sync to collab peers like any other added node.
   */
  createCopies(t, e, n = []) {
    if (this.slate.isReadOnly?.() || this.slate.isCommentOnly?.()) return;
    const o = [], s = /* @__PURE__ */ new Map();
    for (const r of t) {
      const a = { ...r }, l = a.__srcId;
      delete a.__srcId, a.id = rt(), a.x = (a.x || 0) + e, a.y = (a.y || 0) + e;
      try {
        const c = this.slate.addNode(a);
        c && (o.push(c), l && s.set(l, c));
      } catch {
      }
    }
    if (o.length > 0) {
      const r = () => {
        this.slate.selectNodes?.(o, !1);
        for (const l of n) {
          const c = s.get(l.parentSrcId), h = s.get(l.childSrcId);
          if (c && h)
            try {
              c.relationships?.addAssociation?.(h, l.data);
            } catch {
            }
        }
      }, a = o.map((l) => l?.ready).filter(Boolean);
      a.length ? Promise.all(a).then(r).catch(r) : setTimeout(r, 120), this.slate.announce?.(`Pasted ${o.length} node(s)`);
    }
  }
  nudge(t, e, n) {
    const o = this.slate.getSelectedNodes().filter((s) => !this.governed(s) && this.slate.mayMove?.(s) !== !1);
    if (o.length === 0) {
      n.preventDefault();
      return;
    }
    n.preventDefault(), this.nudgeTimer || (this.nudgeFrom = new Map(o.map((s) => [s, { x: s.options.x || 0, y: s.options.y || 0 }])));
    for (const s of o) {
      const r = (s.options.x || 0) + t, a = (s.options.y || 0) + e;
      s.position(r, a);
    }
    this.nudgeTimer && clearTimeout(this.nudgeTimer), this.nudgeTimer = setTimeout(() => {
      this.nudgeTimer = null;
      const s = (this.slate.getSelectedNodes?.() || []).filter((l) => !this.governed(l)), r = this.nudgeFrom;
      this.nudgeFrom = null;
      const a = s.length === 1 ? r?.get(s[0]) : void 0;
      if (a) {
        const l = s[0], c = { x: (l.options.x || 0) + (l.options.width || 0) / 2, y: (l.options.y || 0) + (l.options.height || 0) / 2 }, h = this.slate.offerFreeDrop?.(l, c, a);
        if (h === "refused" && l.position(a.x, a.y, () => this.slate.updateSelectionResizeRotate?.()), h) return;
      }
      s.length > 0 && this.slate.broadcast?.("onNodesMove", {
        nodeOptions: s.map((l) => D(l.options))
      });
    }, 250);
  }
  handleArrowKey(t) {
    if (this.slate.getSelectedNodes().length > 0) {
      const n = this.options.nudgeDistance, o = t.shiftKey ? n * 4 : n;
      switch (t.key) {
        case "ArrowUp":
          this.nudge(0, -o, t);
          break;
        case "ArrowDown":
          this.nudge(0, o, t);
          break;
        case "ArrowLeft":
          this.nudge(-o, 0, t);
          break;
        case "ArrowRight":
          this.nudge(o, 0, t);
          break;
      }
    } else {
      const n = this.slate.getAllNodes().filter((a) => this.caps(a).canSelect !== !1);
      if (n.length === 0) return;
      const o = document.activeElement, s = n.findIndex((a) => a.svgGroup?.node === o);
      let r = s;
      t.key === "ArrowRight" || t.key === "ArrowDown" ? r = s < 0 ? 0 : Math.min(s + 1, n.length - 1) : r = s < 0 ? n.length - 1 : Math.max(s - 1, 0), r >= 0 && r < n.length && (t.preventDefault(), n[r].svgGroup?.node?.focus());
    }
  }
  selectFocused(t) {
    const e = document.activeElement, o = this.slate.getAllNodes().find((s) => s.svgGroup?.node === e);
    o && (t.preventDefault(), this.slate.selectNodes([o], !1));
  }
  /** A key press that produces one character of text, with no Ctrl/Cmd/Alt chord. */
  static isTypingKey(t) {
    return t.ctrlKey || t.metaKey || t.altKey || t.isComposing ? !1 : typeof t.key == "string" && Array.from(t.key).length === 1;
  }
  /**
   * Type-to-edit: with exactly one editable note selected and no editor open, a
   * character key opens the note's editor with the caret after its existing text and
   * types that character there. It appends; it never replaces what the note says.
   *
   * Returns false (leaving the key to its existing meaning) for read-only and
   * comment-only viewers, locked notes, comments, artwork and multi-selections, and
   * whenever keyboard focus is on some other control of the canvas.
   */
  typeIntoSelected(t) {
    if (t.defaultPrevented) return !1;
    const e = this.slate.getSelectedNodes?.() ?? this.slate.selectedNodes ?? [];
    if (e.length !== 1) return !1;
    const n = e[0];
    if (!n?.canEditTextInline?.() || n.editor?.isInlineEditing?.()) return !1;
    const o = t.target, s = n.svgGroup?.node, r = !!s && s.contains(o), a = o === document.body || o === document.documentElement || o === this.slate.element || o === this.slate.canvas?.node;
    return !r && !a || t.key === " " && !a ? !1 : (t.preventDefault(), n.editor.startInline({ caret: "end", insert: t.key, heldKey: t.key }) === !0);
  }
  /**
   * Enter on a selected group (all its members, not yet entered) goes into it, selecting the member last under
   * the pointer, else its first note with words to edit; Enter again then edits that note, Escape steps back out.
   */
  enterSelectedGroup(t) {
    const e = this.slate, n = e.selectedNodes || [], o = n[0]?.options?.groupId;
    if (n.length < 2 || !o || e.getEnteredGroupId?.() === o || e.isReadOnly?.() || n.some((r) => r.options?.groupId !== o)) return !1;
    t.preventDefault();
    const s = e._hoverNode;
    return e.enterGroup(
      o,
      n.includes(s) ? s : n.find((r) => String(r.options?.text ?? "").trim() && r.canEditTextInline?.())
    ), !0;
  }
  /**
   * If exactly one node is selected, begin inline text editing on it.
   * Returns true when it started an edit (so callers can stop falling through).
   * Skips SVG-content nodes (they have no editable text).
   */
  startInlineEditSelected(t) {
    const e = this.slate.selectedNodes || [];
    if (e.length !== 1) return !1;
    const n = e[0];
    if (n?.media?.hasMedia?.())
      return t.preventDefault(), n.media.play(), !0;
    if (!n?.editor?.startInline || n.nestedSvg) return !1;
    const o = this.slate;
    return n.options?.isLocked || o?.capabilitiesOf?.(n).canEditText === !1 || o?.options?.enabled === !1 || o?.isReadOnly?.() && !o?.editsWhileViewOnly?.(n) || o?.isCommentOnly?.() && !n.options?.isComment ? !1 : (t.preventDefault(), n.editor.startInline(), !0);
  }
};
Ft.MODAL_SURFACES = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"]';
let he = Ft;
class Ri {
  constructor(t) {
    this.steps = [], this.currentStep = -1, this.isActive = !1, this.zoomLevel = 1.5, this._animRaf = null, this.slate = t;
  }
  /**
   * The notes a presentation may stop at. Decoration a host draws behind or beside
   * its own notes (a drag policy's `canSelect: false`: a workshop's lane columns and
   * captions) is scenery, never a stop.
   */
  stops() {
    const t = this.slate.nodes?.allNodes || [];
    return typeof this.slate.capabilitiesOf != "function" ? [...t] : t.filter((e) => this.slate.capabilitiesOf(e).canSelect !== !1);
  }
  /**
   * Extract presentation layout from current nodes.
   * Orders nodes by their _presentationIndex or by position (top-to-bottom, left-to-right).
   */
  extractLayout(t) {
    let e = this.stops();
    if (t?.nodeIds) {
      const n = new Set(t.nodeIds);
      e = e.filter((o) => n.has(o.id));
    }
    return e.sort((n, o) => {
      const s = n.options._presentationIndex, r = o.options._presentationIndex;
      if (s !== void 0 && r !== void 0) return s - r;
      const a = (n.options.y || 0) - (o.options.y || 0);
      return Math.abs(a) > 30 ? a : (n.options.x || 0) - (o.options.x || 0);
    }), this.steps = e.map((n, o) => ({
      nodeId: n.id,
      index: o
    })), this.steps;
  }
  /**
   * Build the hierarchical presentation layout (preziData) — a tree of root
   * nodes → children with per-node metrics + descriptions. This is the structure
   * the AI consumes to decide the presentation ORDER (ported from v1
   * slate.extractPresentationLayout). Bbox is relative to `orientData`'s left/top
   * when the host gives it (as v1 did: the origin of the SVG export the host
   * plays the presentation over), otherwise to the stops' own top-left.
   */
  extractPresentationLayout(t = {}) {
    const e = this.stops().filter((g) => !g.options?.isCategory);
    let n = 1 / 0, o = 1 / 0, s = -1 / 0, r = -1 / 0;
    e.forEach((g) => {
      const y = g.options || {};
      n = Math.min(n, y.x || 0), o = Math.min(o, y.y || 0), s = Math.max(s, (y.x || 0) + (y.width || 0)), r = Math.max(r, (y.y || 0) + (y.height || 0));
    }), isFinite(n) || (n = 0, o = 0, s = 0, r = 0);
    const a = t?.orientData, l = {
      left: Number.isFinite(a?.left) ? a.left : n,
      top: Number.isFinite(a?.top) ? a.top : o,
      width: s - n,
      height: r - o
    }, c = new Map(e.map((g) => [g.id, g])), h = (g) => (g.relationships?.associations || []).map((y) => y.childId).filter((y) => c.has(y)), d = new Set(e.flatMap(h)), u = /* @__PURE__ */ new Set(), p = (g) => {
      if (u.has(g.id)) return null;
      u.add(g.id);
      const y = g.options || {}, m = h(g).map((b) => c.get(b)).filter(Boolean);
      return {
        nodeId: g.id,
        metrics: {
          rotation: Math.ceil(y.rotate?.rotationAngle || 0),
          bbox: {
            x: Number(((y.x || 0) - l.left).toFixed(2)),
            y: Number(((y.y || 0) - l.top).toFixed(2)),
            width: Number((y.width || 0).toFixed(2)),
            height: Number((y.height || 0).toFixed(2))
          }
        },
        description: y.text || y.description || "",
        image: y.image,
        numberOfChildrenNodes: m.length,
        childrenNodes: m.map(p).filter(Boolean)
      };
    }, f = e.filter((g) => !d.has(g.id)).map(p);
    for (const g of e)
      u.has(g.id) || f.push(p(g));
    return {
      presentationHeight: Math.ceil(l.height),
      presentationWidth: Math.ceil(l.width),
      nodes: f
    };
  }
  /**
   * Set the step order explicitly (e.g. from the AI's returned ordering). IDs
   * that don't exist are skipped; any nodes the AI omitted are appended in the
   * default layout order so nothing is lost.
   */
  setStepOrder(t) {
    const e = new Set(this.stops().map((s) => s.id)), n = /* @__PURE__ */ new Set(), o = [];
    return (t || []).forEach((s) => {
      e.has(s) && !n.has(s) && (n.add(s), o.push(s));
    }), this.extractLayout().forEach((s) => {
      n.has(s.nodeId) || (n.add(s.nodeId), o.push(s.nodeId));
    }), this.steps = o.map((s, r) => ({ nodeId: s, index: r })), this.currentStep = -1, this.steps;
  }
  /** Start presentation mode */
  start(t = 450) {
    this.steps.length === 0 && this.extractLayout(), this.isActive = !0, this.currentStep = -1, this.next(t);
  }
  /** Stop presentation mode */
  stop() {
    this.stopMedia(), this.isActive = !1, this.currentStep = -1, this._animRaf !== null && (cancelAnimationFrame(this._animRaf), this._animRaf = null);
  }
  /** Stop every video playing on the slate (media notes play only while their step shows). */
  stopMedia() {
    for (const t of this.slate.nodes?.allNodes ?? []) t?.media?.stop?.();
  }
  /** Go to next step */
  next(t = 450) {
    return this.currentStep >= this.steps.length - 1 ? !1 : (this.currentStep++, this.goToStep(this.currentStep, t), !0);
  }
  /** Go to previous step */
  previous(t = 450) {
    return this.currentStep <= 0 ? !1 : (this.currentStep--, this.goToStep(this.currentStep, t), !0);
  }
  /**
   * Go to a specific step, smoothly panning+zooming the viewport so the step's
   * node is centered (P3). Pass duration 0 for an instant jump.
   */
  goToStep(t, e = 450) {
    if (t < 0 || t >= this.steps.length) return;
    this.stopMedia(), this.currentStep = t;
    const n = this.steps[t], o = this.slate.nodes.one(n.nodeId);
    if (o)
      try {
        const s = o.options, r = s.width || 0, a = s.height || 0, l = (s.x || 0) + r / 2, c = (s.y || 0) + a / 2, d = this.slate.canvas.viewbox(), u = this.slate.panZoom.getViewportSize(), p = (s.rotate?.rotationAngle || 0) * Math.PI / 180, f = Math.abs(Math.cos(p)), g = Math.abs(Math.sin(p)), y = Math.max(1, r * f + a * g), m = Math.max(1, a * f + r * g), b = Math.min(
          this.zoomLevel > 0 ? this.zoomLevel : 1,
          0.9 * u.w / y,
          0.9 * u.h / m
        ), w = u.w / b, x = u.h / b, v = { x: l - w / 2, y: c - x / 2, width: w, height: x };
        this.animateViewbox(
          { x: d.x, y: d.y, width: d.width, height: d.height },
          v,
          e
        );
      } catch {
      }
  }
  /** Tween the canvas viewbox from → to over `duration` ms (easeInOutQuad). */
  animateViewbox(t, e, n) {
    const o = this.slate.canvas, s = (c, h, d, u) => {
      try {
        o.viewbox(c, h, d, u);
      } catch {
      }
    };
    if (this._animRaf != null) {
      try {
        cancelAnimationFrame(this._animRaf);
      } catch {
      }
      this._animRaf = null;
    }
    if (!n || n <= 0 || typeof requestAnimationFrame > "u") {
      s(e.x, e.y, e.width, e.height);
      return;
    }
    const r = (c) => c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
    let a = null;
    const l = (c) => {
      a === null && (a = c);
      const h = Math.min(1, (c - a) / n), d = r(h);
      s(
        t.x + (e.x - t.x) * d,
        t.y + (e.y - t.y) * d,
        t.width + (e.width - t.width) * d,
        t.height + (e.height - t.height) * d
      ), h < 1 ? this._animRaf = requestAnimationFrame(l) : this._animRaf = null;
    };
    this._animRaf = requestAnimationFrame(l);
  }
  /** Get current step index */
  getCurrentStep() {
    return this.currentStep;
  }
  /** Get total steps */
  getTotalSteps() {
    return this.steps.length;
  }
  /** Check if presentation is active */
  isPresenting() {
    return this.isActive;
  }
  /** Destroy the presentation, stopping if active */
  destroy() {
    this.stop(), this.steps = [], this.currentStep = -1, this.slate = null;
  }
}
const H = "http://www.w3.org/2000/svg", Pe = "http://www.w3.org/1999/xhtml", Nt = Object.freeze({
  overlay: "media-note-overlay",
  play: "media-note-play",
  player: "media-note-player",
  close: "media-note-close",
  open: "media-note-open"
}), Ka = "allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox", Ja = "autoplay; encrypted-media; picture-in-picture; fullscreen", qt = (i, t, e) => Math.max(t, Math.min(e, i)), ro = Object.freeze({ cap: 8e3, afterLoad: 2500 }), Qa = 3, tl = /* @__PURE__ */ new Set([1, 2, 0, 5]), ao = "https://www.youtube-nocookie.com", el = /^(?:https:\/\/|\/(?!\/))[^\s"'()\\]+$/;
function nl(i) {
  const t = typeof document < "u" ? document.head : null;
  for (const e of Qs[i] || []) {
    if (!t || t.querySelector(`link[rel="preconnect"][href="${e}"]`)) continue;
    const n = document.createElement("link");
    n.rel = "preconnect", n.href = e, t.appendChild(n);
  }
}
function ol(i, t, e) {
  const n = Math.max(1, Math.floor(t / (e * 0.56)));
  return i.length <= n ? i : `${i.slice(0, Math.max(1, n - 1)).trimEnd()}…`;
}
class Ni {
  constructor(t) {
    this.enabled = !0, this.overlay = null, this.playButton = null, this.player = null, this.closeButton = null, this.openButton = null, this.waiting = null, this.node = t;
  }
  // ─── Isolated class contract ─────────────────────────────────────
  enable() {
    this.enabled = !0;
  }
  /** Stops any playback; the poster stays drawn. */
  disable() {
    this.stop(), this.enabled = !1;
  }
  isEnabled() {
    return this.enabled;
  }
  /** Store a new video on the note and draw it. */
  updateOptions(t) {
    t ? this.node.options.media = { ...t } : delete this.node.options.media, this.render();
  }
  // ─── Reading ─────────────────────────────────────────────────────
  get() {
    const t = this.node?.options?.media;
    return t && typeof t == "object" && t.provider && t.id ? t : null;
  }
  hasMedia() {
    return this.get() !== null;
  }
  isPlaying() {
    return this.player !== null;
  }
  /**
   * Whether this note may play here. A host that draws a still picture of a slate
   * (a slate's card, a gallery tile, a draft, a presenter's overview) sets the
   * slate option `mediaPlayback: false`: the note shows its poster, play button
   * and caption, and pressing it does nothing (a press opens what the picture
   * stands for, as on any other note).
   */
  canPlay() {
    return this.enabled && this.node?.slate?.options?.mediaPlayback !== !1;
  }
  // ─── Drawing ─────────────────────────────────────────────────────
  /** Draw (or redraw, after a resize) the poster's play button and caption. */
  render() {
    this.removeOverlay();
    const t = this.get(), e = this.node?.svgGroup?.node;
    if (!t || !e) {
      this.player && this.stop();
      return;
    }
    const n = Number(this.node.options.width) || 0, o = Number(this.node.options.height) || 0;
    if (n <= 0 || o <= 0) return;
    const { x: s, y: r } = this.origin(), a = document.createElementNS(H, "g");
    a.setAttribute("class", Nt.overlay), a.setAttribute("data-media-provider", t.provider);
    const l = qt(o * 0.075, 9, 18), c = Math.round(l * 0.8 * 10) / 10, h = qt(n * 0.03, 6, 14), d = Math.round(l * 1.35 + c * 1.35 + h), u = o >= 70 && n >= 90;
    if (u) {
      const v = document.createElementNS(H, "rect");
      v.setAttribute("x", String(s)), v.setAttribute("y", String(r + o - d)), v.setAttribute("width", String(n)), v.setAttribute("height", String(d)), v.setAttribute("fill", "#000000"), v.setAttribute("fill-opacity", "0.58"), v.setAttribute("pointer-events", "none"), a.appendChild(v);
      const A = Wt[t.provider] || "Video", S = kt(t.provider), C = S ? t.author ? `${A} · ${t.author}` : A : `${A} · ${t.url.replace(/^https:\/\//, "")}`, T = Ln(t), _ = T ? `${C} · ${T}` : C, k = [
        [t.title || (S ? `${A} video` : A), l, "700", "1"],
        [_, c, "500", "0.82"]
      ];
      let N = r + o - d + h / 2 + l;
      for (const [O, P, E, M] of k) {
        const R = document.createElementNS(H, "text");
        R.setAttribute("x", String(s + h)), R.setAttribute("y", String(Math.round(N * 10) / 10)), R.setAttribute("font-family", "Manrope, Arial, sans-serif"), R.setAttribute("font-size", String(P)), R.setAttribute("font-weight", E), R.setAttribute("fill", "#ffffff"), R.setAttribute("fill-opacity", M), R.setAttribute("pointer-events", "none"), R.textContent = ol(O, n - h * 2, P), a.appendChild(R), N += P * 1.35;
      }
    }
    const p = qt(Math.min(n, o) * 0.16, 12, 36), f = s + n / 2, g = r + (u ? (o - d) / 2 : o / 2), y = this.canPlay(), m = document.createElementNS(H, "g");
    if (m.setAttribute("class", Nt.play), y) {
      m.setAttribute("role", "button"), m.setAttribute("tabindex", "0");
      const v = Ln(t);
      m.setAttribute(
        "aria-label",
        kt(t.provider) ? v ? `Play video: ${t.title || `${Wt[t.provider]} video`}, ${v}` : `Play ${Tt(t)}` : `Open ${Tt(t)} here`
      ), m.setAttribute("style", "cursor:pointer");
    } else
      m.setAttribute("aria-hidden", "true"), m.setAttribute("pointer-events", "none");
    const b = document.createElementNS(H, "circle");
    b.setAttribute("cx", String(f)), b.setAttribute("cy", String(g)), b.setAttribute("r", String(p)), b.setAttribute("fill", "#000000"), b.setAttribute("fill-opacity", "0.62"), b.setAttribute("stroke", "#ffffff"), b.setAttribute("stroke-width", String(qt(p * 0.09, 1.5, 3))), m.appendChild(b);
    const w = document.createElementNS(H, "path"), x = p * 0.42;
    w.setAttribute("d", `M ${f - x * 0.7} ${g - x} L ${f + x} ${g} L ${f - x * 0.7} ${g + x} Z`), w.setAttribute("fill", "#ffffff"), w.setAttribute("pointer-events", "none"), m.appendChild(w), a.appendChild(m), y && this.bindActivate(m, () => this.play()), e.appendChild(a), this.overlay = a, this.playButton = m, e.setAttribute("aria-label", Tt(t)), e.setAttribute("data-media-note", t.provider), this.player && (a.setAttribute("display", "none"), this.sizePlayer());
  }
  /** Redraw for a new size (Node.setSize calls this). */
  update() {
    this.hasMedia() && this.render();
  }
  // ─── Playing ─────────────────────────────────────────────────────
  /** Put the player over the poster and start it. Returns false when there is nothing to play. */
  play() {
    const t = this.get(), e = this.node?.svgGroup?.node;
    if (!this.canPlay() || !t || !e) return !1;
    if (this.player) return !0;
    const n = t.provider === "youtube", o = typeof location < "u" ? location.origin : void 0, s = Js(t, { play: !0, ...n && o ? { origin: o } : {} });
    if (!s) return !1;
    nl(t.provider);
    const r = document.createElementNS(H, "foreignObject");
    r.setAttribute("class", Nt.player);
    const a = document.createElementNS(Pe, "div"), l = typeof this.node.options.image == "string" && el.test(this.node.options.image) ? this.node.options.image : "";
    a.setAttribute(
      "style",
      `width:100%;height:100%;margin:0;padding:0;position:relative;overflow:hidden;background:#111418${l ? ` url("${l}") center/cover no-repeat` : ""}`
    );
    const c = document.createElementNS(Pe, "iframe");
    c.setAttribute("src", s), c.setAttribute("title", Tt(t)), c.setAttribute("sandbox", Ka), c.setAttribute("allow", Ja), c.setAttribute("allowfullscreen", ""), c.setAttribute("referrerpolicy", "strict-origin-when-cross-origin"), c.setAttribute("style", "width:100%;height:100%;border:0;display:block;opacity:0;transition:opacity .2s"), a.appendChild(c);
    const h = this.spinner();
    a.appendChild(h), r.appendChild(a), e.appendChild(r), this.player = r;
    const d = document.createElementNS(H, "g");
    d.setAttribute("class", Nt.close), d.setAttribute("role", "button"), d.setAttribute("tabindex", "0"), d.setAttribute("aria-label", kt(t.provider) ? "Stop the video" : `Close ${Wt[t.provider]}`), d.setAttribute("style", "cursor:pointer");
    const u = document.createElementNS(H, "circle");
    u.setAttribute("r", "11"), u.setAttribute("fill", "#000000"), u.setAttribute("fill-opacity", "0.72"), u.setAttribute("stroke", "#ffffff"), u.setAttribute("stroke-width", "1.5"), d.appendChild(u);
    const p = document.createElementNS(H, "path");
    return p.setAttribute("d", "M -4 -4 L 4 4 M 4 -4 L -4 4"), p.setAttribute("stroke", "#ffffff"), p.setAttribute("stroke-width", "2"), p.setAttribute("stroke-linecap", "round"), p.setAttribute("pointer-events", "none"), d.appendChild(p), e.appendChild(d), this.closeButton = d, this.bindActivate(d, () => this.stop()), kt(t.provider) || this.addOpenButton(e, t), this.overlay && this.overlay.setAttribute("display", "none"), this.sizePlayer(), this.waitToShow(c, h, n), this.node.slate?.announce?.(`${kt(t.provider) ? "Playing" : "Showing"} ${Tt(t)}`), !0;
  }
  /** Take the player away and show the poster again. */
  stop() {
    this.waiting?.();
    const t = this.player !== null;
    if (this.player?.remove(), this.player = null, this.closeButton?.remove(), this.closeButton = null, this.openButton?.remove(), this.openButton = null, this.overlay && this.overlay.removeAttribute("display"), t)
      try {
        this.playButton?.focus?.({ preventScroll: !0 });
      } catch {
      }
  }
  toggle() {
    this.player ? this.stop() : this.play();
  }
  destroy() {
    this.stop(), this.removeOverlay(), this.node = null;
  }
  /** Whether a pressed player is still hidden under the poster, starting. */
  isStarting() {
    return this.waiting !== null;
  }
  // ─── Private ─────────────────────────────────────────────────────
  /** A small turning ring over the poster while the player starts (still for reduced motion). */
  spinner() {
    const t = document.createElementNS(Pe, "div");
    t.setAttribute("class", "media-note-starting"), t.setAttribute("role", "status"), t.setAttribute("aria-label", "Starting the video"), t.setAttribute("style", "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none");
    const e = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    return t.innerHTML = '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#000" fill-opacity=".55"/><path d="M22 8a14 14 0 0 1 14 14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round">' + (e ? "" : '<animateTransform attributeName="transform" type="rotate" from="0 22 22" to="360 22 22" dur=".9s" repeatCount="indefinite"/>') + "</path></svg>", t;
  }
  /**
   * Keep the player hidden over the poster until it shows a picture: YouTube's own state messages (playing, paused,
   * cued, ended, or an error), else a short wait after its frame loads unless it says it is buffering, else a cap.
   * Another host's player shows on load.
   */
  waitToShow(t, e, n) {
    let o, s;
    const r = () => {
      h(), t.style.opacity = "1";
    }, a = (d) => {
      if (d.origin !== ao || d.source !== t.contentWindow) return;
      let u;
      try {
        u = typeof d.data == "string" ? JSON.parse(d.data) : d.data;
      } catch {
        return;
      }
      if (u?.event === "onError") return r();
      const p = u?.info?.playerState;
      typeof p == "number" && (o = p, tl.has(p) && r());
    }, l = () => {
      if (!n) return r();
      try {
        t.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: this.node?.id ?? "media", channel: "widget" }), ao);
      } catch {
      }
      s = setTimeout(() => {
        o !== Qa && r();
      }, ro.afterLoad);
    }, c = setTimeout(r, ro.cap), h = () => {
      clearTimeout(c), s && clearTimeout(s), t.removeEventListener("load", l), n && typeof window < "u" && window.removeEventListener("message", a), e.remove(), this.waiting = null;
    };
    t.addEventListener("load", l), n && typeof window < "u" && window.addEventListener("message", a), this.waiting = h;
  }
  /** Where the note's box starts inside its group (the background shape's corner). */
  origin() {
    const t = this.node.backgroundRect, e = Number(t?.x?.()) || 0, n = Number(t?.y?.()) || 0;
    return { x: e, y: n };
  }
  sizePlayer() {
    if (!this.player) return;
    const t = Number(this.node.options.width) || 0, e = Number(this.node.options.height) || 0, { x: n, y: o } = this.origin();
    this.player.setAttribute("x", String(n)), this.player.setAttribute("y", String(o)), this.player.setAttribute("width", String(t)), this.player.setAttribute("height", String(e)), this.closeButton?.setAttribute("transform", `translate(${n + t - 15} ${o + 15})`), this.openButton?.setAttribute("transform", `translate(${n + t - 32} ${o + 4})`);
  }
  /**
   * "Open in Gamma": a small button left of the close button, opening the gamma's own
   * address (the stored canonical https://gamma.app/docs/... address, never one the
   * page supplies) in a new tab with no opener.
   */
  addOpenButton(t, e) {
    const o = `Open in ${Wt[e.provider]}`, s = 96, r = document.createElementNS(H, "g");
    r.setAttribute("class", Nt.open), r.setAttribute("role", "link"), r.setAttribute("tabindex", "0"), r.setAttribute("aria-label", `${o} (opens a new tab)`), r.setAttribute("style", "cursor:pointer");
    const a = document.createElementNS(H, "rect");
    a.setAttribute("x", String(-s)), a.setAttribute("y", "0"), a.setAttribute("width", String(s)), a.setAttribute("height", "22"), a.setAttribute("rx", "11"), a.setAttribute("fill", "#000000"), a.setAttribute("fill-opacity", "0.72"), a.setAttribute("stroke", "#ffffff"), a.setAttribute("stroke-width", "1.5"), r.appendChild(a);
    const l = document.createElementNS(H, "text");
    l.setAttribute("x", String(-s / 2)), l.setAttribute("y", "15"), l.setAttribute("text-anchor", "middle"), l.setAttribute("font-family", "Manrope, Arial, sans-serif"), l.setAttribute("font-size", "11"), l.setAttribute("font-weight", "600"), l.setAttribute("fill", "#ffffff"), l.setAttribute("pointer-events", "none"), l.textContent = `${o} ↗`, r.appendChild(l), t.appendChild(r), this.openButton = r, this.bindActivate(r, () => {
      const c = this.get()?.url;
      typeof c == "string" && /^https:\/\/gamma\.app\//.test(c) && window.open(c, "_blank", "noopener,noreferrer");
    });
  }
  removeOverlay() {
    this.overlay?.remove(), this.overlay = null, this.playButton = null;
  }
  /**
   * A button on the note: a press never starts a drag of the note, and the action
   * runs on pointerup (the drag machinery captures the pointer, so no native click
   * follows), on a synthetic click, and on Enter or Space when it has focus.
   */
  bindActivate(t, e) {
    let n = -1 / 0;
    const o = (s) => {
      s.stopPropagation(), s.preventDefault?.();
      const r = typeof performance < "u" ? performance.now() : Date.now();
      r - n < 350 || (n = r, e());
    };
    t.addEventListener("pointerdown", (s) => s.stopPropagation()), t.addEventListener("pointerup", o), t.addEventListener("click", o), t.addEventListener("keydown", (s) => {
      const r = s.key;
      (r === "Enter" || r === " ") && o(s);
    });
  }
}
const Oi = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i;
function xn(i) {
  if (!i || typeof i != "object" || Array.isArray(i)) return !1;
  const t = i;
  if (!or.includes(t.fit) || !ir.includes(t.align) || !Array.isArray(t.viewBox) || t.viewBox.length !== 4 || !t.viewBox.every((n) => typeof n == "number" && Number.isFinite(n)) || t.viewBox[2] <= 0 || t.viewBox[3] <= 0 || !t.tokens || typeof t.tokens != "object" || Array.isArray(t.tokens)) return !1;
  const e = Object.entries(t.tokens);
  return e.length > zn.maxTokens ? !1 : e.every(([n, o]) => zn.tokenName.test(n) && typeof o == "string" && Oi.test(o.trim()));
}
function il(i) {
  return i.fit === "none" ? "none" : `${i.align} ${i.fit}`;
}
const sl = (i) => String(i).replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64) || "note", rl = {
  "data-sb-token-fill": "fill",
  "data-sb-token-stroke": "stroke",
  "data-sb-token-stop": "stop-color"
};
function al(i, t, e) {
  const n = i.attrs.findIndex(([o]) => o === t);
  n === -1 ? i.attrs.push([t, e]) : i.attrs[n] = [t, e];
}
const ll = /* @__PURE__ */ new Set(["linearGradient", "radialGradient", "clipPath", "mask", "pattern", "filter", "title", "desc"]);
function Pi(i) {
  for (const t of i.children)
    "text" in t || (t.name === "defs" && (t.name = "g", t.children = t.children.filter((e) => !("text" in e) && ll.has(e.name))), Pi(t));
}
function Di(i, t, e) {
  const n = tr(i);
  if (!n || !xn(e)) return null;
  const o = `sbart-${sl(t)}-`, s = (a) => a.replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g, (l, c, h) => `url(#${o}${h})`), r = (a) => {
    a.attrs = a.attrs.map(([l, c]) => l === "id" ? [l, o + c] : l === "href" || l === "xlink:href" ? [l, c.startsWith("#") ? `#${o}${c.slice(1)}` : c] : [l, c.includes("url(") ? s(c) : c]);
    for (const [l, c] of Object.entries(rl)) {
      const h = a.attrs.find(([u]) => u === l)?.[1], d = h ? e.tokens[h] : void 0;
      typeof d == "string" && Oi.test(d.trim()) && al(a, c, d.trim());
    }
    for (const l of a.children) "text" in l || r(l);
  };
  return r(n), Pi(n), n.attrs = n.attrs.filter(([a]) => !["x", "y", "width", "height", "viewBox", "preserveAspectRatio"].includes(a)), n.attrs.push(
    ["x", "0"],
    ["y", "0"],
    ["width", "100%"],
    ["height", "100%"],
    ["viewBox", e.viewBox.join(" ")],
    ["preserveAspectRatio", il(e)]
  ), er(n);
}
function Ii(i) {
  const t = i?.options?.artwork, e = i?.options?.svgContent;
  if (!i?.svgGroup || typeof e != "string" || !xn(t)) return !1;
  const n = Di(e, i.id, t);
  if (!n) return !1;
  const o = i.options.width || 100, s = i.options.height || 100, r = i.backgroundRect?.x?.() ?? 0, a = i.backgroundRect?.y?.() ?? 0, l = i.nestedSvg, c = i.svgGroup.nested().size(o, s).move(r, a);
  return c.attr("data-sb-artwork", ""), c.svg(n), l?.node?.parentNode && (l.node.parentNode.insertBefore(c.node, l.node), l.remove()), i.nestedSvg = c, !0;
}
function cl(i, t) {
  const e = typeof t.svgContent == "string" ? nr(t.svgContent) : null;
  if (!e?.ok || !xn(t.artwork)) {
    console.warn("[slatebox] ignored an artwork change that is not acceptable artwork");
    return;
  }
  if (i.options.svgContent = e.svg, i.options.artwork = { ...t.artwork, tokens: { ...t.artwork.tokens }, viewBox: [...t.artwork.viewBox] }, !i.nestedSvg) {
    try {
      i.textElement?.remove?.();
    } catch {
    }
    i.textElement = void 0, i.options.backgroundColor = "none", i.options.borderWidth = 0;
    const n = i.contentPath ?? i.backgroundRect;
    n?.fill?.("none"), n?.stroke?.({ width: 0 });
  }
  Ii(i);
}
const hl = /* @__PURE__ */ new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui"]);
function dl(i) {
  return String(i || "").split(",")[0].trim().replace(/^['"]|['"]$/g, "");
}
function De(i, t, e) {
  for (let n = i; n; n = n.parentElement) {
    const o = n.getAttribute(t) || n.style?.getPropertyValue?.(t) || "";
    if (o) return o;
    if (n === e) break;
  }
  return null;
}
function de(i) {
  const t = /* @__PURE__ */ new Map();
  for (const e of Array.from(i.querySelectorAll("text"))) {
    const n = (e.textContent || "").replace(/[\r\n\t]/g, "");
    if (!n.trim()) continue;
    const o = dl(De(e, "font-family", i));
    if (!o || hl.has(o.toLowerCase())) continue;
    const s = sr(De(e, "font-weight", i) ?? void 0), r = De(e, "font-style", i) === "italic" ? "italic" : "normal", a = `${o.toLowerCase()}|${s}|${r}`;
    let l = t.get(a);
    l || t.set(a, l = { family: o, weight: s, style: r, characters: "", set: /* @__PURE__ */ new Set() });
    for (const c of Array.from(n)) l.set.add(c);
  }
  return Array.from(t.values()).map(({ set: e, ...n }) => ({ ...n, characters: Array.from(e).sort().join("") })).sort((e, n) => e.family.localeCompare(n.family) || e.weight - n.weight || e.style.localeCompare(n.style));
}
const ft = "http://www.w3.org/2000/svg", ul = ["data-sb-role", "data-sb-section", "data-sb-slot", "data-sb-accent"], fl = /* @__PURE__ */ new Set([
  "fill",
  "fill-opacity",
  "fill-rule",
  "stroke",
  "stroke-width",
  "stroke-opacity",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-dasharray",
  "stroke-dashoffset",
  "opacity",
  "color",
  "visibility",
  "display",
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "letter-spacing",
  "word-spacing",
  "text-anchor",
  "dominant-baseline",
  "text-decoration",
  "stop-color",
  "stop-opacity",
  "clip-path",
  "clip-rule",
  "mask",
  "flood-color",
  "flood-opacity",
  "paint-order",
  "vector-effect",
  "shape-rendering"
]), pl = /* @__PURE__ */ new Set(["width", "height", "cursor", "pointer-events", "user-select", "-webkit-user-select", "touch-action", "transition", "will-change", "outline"]), gl = /^[A-Za-z0-9 _.-]{1,80}$/, ml = /^[A-Za-z0-9+/]+={0,2}$/;
function yl(i, t, e) {
  const n = t.filter((c) => {
    const h = c && gl.test(String(c.family)) && Number.isInteger(c.weight) && c.weight >= 100 && c.weight <= 900 && (c.style === "normal" || c.style === "italic") && typeof c.woff2Base64 == "string" && ml.test(c.woff2Base64);
    return h || e.push(`A font to embed was left out: ${String(c?.family ?? "unnamed").slice(0, 80)} is not a usable woff2 face.`), h;
  }), o = de(i);
  for (const c of o)
    n.some((d) => d.family.toLowerCase() === c.family.toLowerCase() && d.weight === c.weight && d.style === c.style) || e.push(`The font ${c.family} ${c.weight}${c.style === "italic" ? " italic" : ""} is drawn but not embedded; viewers without it see a stand-in.`);
  if (!n.length) return;
  const s = n.map((c) => `@font-face{font-family:"${c.family}";font-weight:${c.weight};font-style:${c.style};src:url(data:font/woff2;base64,${c.woff2Base64}) format("woff2");}`).join(""), r = i.ownerDocument, a = r.createElementNS(ft, "defs"), l = r.createElementNS(ft, "style");
  l.textContent = s, a.appendChild(l), i.insertBefore(a, i.firstChild);
}
function bl(i, t) {
  const e = i.ownerDocument;
  i.querySelectorAll(":scope > title, :scope > desc").forEach((s) => s.remove());
  const n = e.createElementNS(ft, "title");
  n.setAttribute("id", "sb-a11y-title"), n.textContent = String(t.title ?? "");
  const o = e.createElementNS(ft, "desc");
  o.setAttribute("id", "sb-a11y-desc"), o.textContent = String(t.desc ?? ""), i.insertBefore(o, i.firstChild), i.insertBefore(n, i.firstChild), i.setAttribute("role", "img"), i.setAttribute("aria-labelledby", "sb-a11y-title sb-a11y-desc"), i.removeAttribute("aria-label"), t.lang && /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(t.lang) && i.setAttribute("lang", t.lang);
}
function vl(i, t) {
  const e = new Set(t ? ul : []);
  for (const n of [i, ...Array.from(i.querySelectorAll("*"))])
    for (const o of Array.from(n.attributes)) {
      const s = o.name;
      (s.startsWith("data-") && !e.has(s) || s.startsWith("svgjs:") || s === "xmlns:svgjs" || s === "tabindex" || s === "role" && n !== i && o.value === "button" || s === "aria-label" && n !== i && n.tagName.toLowerCase() === "g") && n.removeAttribute(s);
    }
}
const Ie = /url\(\s*(['"]?)(?!#)[^)]*\)/i;
function wl(i, t) {
  let e = 0, n = 0;
  for (const o of [i, ...Array.from(i.querySelectorAll("*"))]) {
    o.hasAttribute("mix-blend-mode") && (o.removeAttribute("mix-blend-mode"), e++);
    const s = o.style;
    s?.getPropertyValue?.("mix-blend-mode") && (s.removeProperty("mix-blend-mode"), e++);
    for (const r of Array.from(o.attributes))
      r.name === "style" || !Ie.test(r.value) || (o.removeAttribute(r.name), n++);
    if (s && Ie.test(o.getAttribute("style") || ""))
      for (const r of Array.from(s))
        Ie.test(s.getPropertyValue(r)) && (s.removeProperty(r), n++);
    o.getAttribute("style") === "" && o.removeAttribute("style");
  }
  e && t.push(`Blend modes were taken off ${e} element${e === 1 ? "" : "s"}; design tools and some viewers draw them differently.`), n && t.push(`${n} reference${n === 1 ? "" : "s"} to files outside the picture ${n === 1 ? "was" : "were"} left out.`);
}
function xl(i, t) {
  const e = Array.from(i.querySelectorAll("foreignObject"));
  e.length && (e.forEach((n) => n.remove()), t.push(`${e.length} embedded web page part${e.length === 1 ? " was" : "s were"} left out (foreignObject).`));
}
function Sl(i, t) {
  const e = Array.from(i.querySelectorAll("image")).filter((n) => {
    const o = n.getAttribute("href") || n.getAttribute("xlink:href") || "";
    return o && !/^data:/i.test(o);
  });
  e.length && t.push(`${e.length} picture${e.length === 1 ? " is" : "s are"} linked, not embedded; export with inlineImages to carry ${e.length === 1 ? "it" : "them"} in the file.`);
}
function Al(i, t) {
  const e = /* @__PURE__ */ new Set(), n = Array.from(i.querySelectorAll("style"));
  n.some((o) => (o.textContent || "").trim()) && t.push("Style sheets were left out: design tools read presentation attributes only."), n.forEach((o) => o.remove());
  for (const o of [i, ...Array.from(i.querySelectorAll("*"))]) {
    o.removeAttribute("class");
    const s = o.getAttribute("style");
    if (s === null) continue;
    const r = o.style, a = r && r.length ? Array.from(r).map((l) => [l, r.getPropertyValue(l)]) : s.split(";").map((l) => l.split(":")).filter((l) => l.length >= 2).map(([l, ...c]) => [l.trim().toLowerCase(), c.join(":").trim()]);
    o.removeAttribute("style");
    for (const [l, c] of a)
      c && (fl.has(l) ? o.setAttribute(l, c) : pl.has(l) || e.add(l));
  }
  e.has("font-variant-numeric") && (e.delete("font-variant-numeric"), t.push("Tabular figures are left to the font in design tools (font-variant-numeric is CSS).")), e.size && t.push(`CSS with no attribute form was left out: ${Array.from(e).sort().join(", ")}.`);
}
const Li = (i) => /url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/.exec(i || "")?.[1] ?? null, Qe = "rect,circle,ellipse,path,polygon,polyline,line,svg";
function zi(i, t) {
  const e = i.cloneNode(!0);
  for (const n of [e, ...Array.from(e.querySelectorAll("*"))]) {
    n.removeAttribute("id"), n.removeAttribute("filter");
    for (const o of ["marker-start", "marker-mid", "marker-end"]) n.removeAttribute(o);
    if (n.matches?.(Qe) && n.tagName.toLowerCase() !== "svg") for (const [o, s] of Object.entries(t)) n.setAttribute(o, s);
  }
  return e.querySelectorAll("text").forEach((n) => n.remove()), e;
}
function lo(i, t, e) {
  const n = i.ownerDocument;
  for (const o of t) {
    const s = n.createElementNS(ft, "g");
    s.setAttribute("transform", `translate(${o.dx} ${o.dy})`), s.appendChild(
      zi(i, {
        fill: e,
        "fill-opacity": String(Math.round(o.opacity * 1e3) / 1e3),
        stroke: e,
        "stroke-width": String(o.blur),
        "stroke-opacity": String(Math.round(o.opacity * 500) / 1e3),
        "stroke-linejoin": "round"
      })
    ), i.parentNode.insertBefore(s, i);
  }
}
function Cl(i, t, e) {
  let n = 0, o = 0;
  for (const s of Array.from(t.querySelectorAll("[filter]"))) {
    const r = Li(s.getAttribute("filter")), a = r ? Array.from(t.querySelectorAll("filter")).find((p) => p.getAttribute("id") === r) ?? null : null;
    if (s.removeAttribute("filter"), a?.querySelector("feTurbulence")) {
      s.remove(), n++;
      continue;
    }
    const l = s.closest("[data-node-id]"), c = l ? i?.nodes?.one?.(l.getAttribute("data-node-id"))?.options : null, h = s.matches(Qe) ? s : s.querySelector(Qe);
    if (!h?.parentNode) continue;
    let d = !1;
    if (c?.glow && typeof c.glow.color == "string") {
      const p = Math.max(1, Math.min(60, Number(c.glow.radius) || 8)), f = Math.max(0, Math.min(1, Number(c.glow.opacity) || 0.5));
      h.parentNode.insertBefore(zi(h, { fill: c.glow.color, "fill-opacity": String(f * 0.35), stroke: c.glow.color, "stroke-width": String(p), "stroke-opacity": String(f * 0.5), "stroke-linejoin": "round" }), h), d = !0;
    }
    const u = c?.elevation;
    if (u && It[u]?.length && (lo(h, It[u], typeof c.shadowColor == "string" ? c.shadowColor : "#0b1220"), d = !0), !d && a?.querySelector("feDropShadow, feOffset")) {
      const p = a.querySelector("feDropShadow")?.getAttribute("flood-color") || "#000000";
      lo(h, It.e2, p), d = !0;
    }
    (!d || !u) && o++;
  }
  t.querySelectorAll("filter").forEach((s) => s.remove()), n && e.push("Paper grain was left out: design tools have no noise filter."), o && e.push(`Effects on ${o} element${o === 1 ? " were" : "s were"} drawn as flat shapes (design tools do not keep SVG filters).`);
}
const co = (i, t) => Math.atan2(t.y - i.y, t.x - i.x) * 180 / Math.PI, ho = (i, t) => Math.abs(i.x - t.x) < 1e-9 && Math.abs(i.y - t.y) < 1e-9;
function Le(i) {
  const t = i.match(/[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g);
  if (!t) return null;
  let e = 0, n = "", o = { x: 0, y: 0 }, s = { x: 0, y: 0 }, r = null, a = null, l = null, c = null, h = !1;
  const d = () => {
    const f = t[e++], g = f === void 0 || /[A-Za-z]/.test(f) ? NaN : Number(f);
    return Number.isFinite(g) || (h = !0), g;
  }, u = (f, g) => {
    const y = o, m = [...f, g].find((w) => !ho(w, y)), b = [y, ...f].reverse().find((w) => !ho(w, g));
    !a && m && (a = m), b && (l = g, c = b), o = g;
  };
  let p = null;
  for (; e < t.length; ) {
    if (/[A-Za-z]/.test(t[e])) n = t[e++];
    else if (!n) return null;
    const f = n === n.toLowerCase(), g = (y, m) => f ? { x: o.x + y, y: o.y + m } : { x: y, y: m };
    switch (n.toUpperCase()) {
      case "M": {
        o = g(d(), d()), s = o, r || (r = o), n = f ? "l" : "L", p = null;
        break;
      }
      case "L":
        u([], g(d(), d())), p = null;
        break;
      case "H": {
        const y = d();
        u([], { x: f ? o.x + y : y, y: o.y }), p = null;
        break;
      }
      case "V": {
        const y = d();
        u([], { x: o.x, y: f ? o.y + y : y }), p = null;
        break;
      }
      case "C": {
        const y = g(d(), d()), m = g(d(), d()), b = g(d(), d());
        u([y, m], b), p = m;
        break;
      }
      case "S": {
        const y = p ? { x: 2 * o.x - p.x, y: 2 * o.y - p.y } : o, m = g(d(), d()), b = g(d(), d());
        u([y, m], b), p = m;
        break;
      }
      case "Q": {
        const y = g(d(), d()), m = g(d(), d());
        u([y], m), p = y;
        break;
      }
      case "T": {
        const y = p ? { x: 2 * o.x - p.x, y: 2 * o.y - p.y } : o;
        u([y], g(d(), d())), p = y;
        break;
      }
      case "A": {
        e += 5, u([], g(d(), d())), p = null;
        break;
      }
      case "Z":
        u([], s), p = null;
        break;
      default:
        return null;
    }
    if (h) return null;
  }
  return !r || !a || !l || !c ? null : { start: r, startAngle: co(r, a), end: l, endAngle: co(c, l) };
}
function El(i) {
  const t = i.tagName.toLowerCase();
  if (t === "path") return Le(i.getAttribute("d") || "");
  if (t === "line") {
    const e = (n) => Number(i.getAttribute(n) || 0);
    return Le(`M${e("x1")} ${e("y1")}L${e("x2")} ${e("y2")}`);
  }
  if (t === "polyline" || t === "polygon") {
    const e = (i.getAttribute("points") || "").trim();
    return e ? Le(`M${e}${t === "polygon" ? "Z" : ""}`) : null;
  }
  return null;
}
function _l(i, t, e, n) {
  const o = i.ownerDocument, s = (x, v) => {
    const A = Number(i.getAttribute(x));
    return Number.isFinite(A) ? A : v;
  }, r = s("markerWidth", 3), a = s("markerHeight", 3), l = (i.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number), c = l.length === 4 && l.every(Number.isFinite) && l[2] > 0 && l[3] > 0, [h, d, u, p] = c ? l : [0, 0, r, a], f = Math.min(r / u, a / p), g = { x: (r - u * f) / 2, y: (a - p * f) / 2 }, y = { x: (s("refX", 0) - h) * f + g.x, y: (s("refY", 0) - d) * f + g.y }, m = i.getAttribute("markerUnits") === "userSpaceOnUse" ? 1 : n, b = (x) => Math.round(x * 1e3) / 1e3, w = o.createElementNS(ft, "g");
  w.setAttribute(
    "transform",
    `translate(${b(t.x)} ${b(t.y)}) rotate(${b(e)}) scale(${b(m)}) translate(${b(-y.x)} ${b(-y.y)}) translate(${b(g.x)} ${b(g.y)}) scale(${b(f)}) translate(${b(-h)} ${b(-d)})`
  );
  for (const x of Array.from(i.children)) {
    const v = x.cloneNode(!0);
    v.removeAttribute("id"), w.appendChild(v);
  }
  return w;
}
function kl(i, t) {
  let e = 0;
  for (const n of Array.from(i.querySelectorAll("[marker-start], [marker-end], [marker-mid]"))) {
    const o = El(n), s = Number(n.getAttribute("stroke-width")) || 1, r = [];
    for (const l of ["marker-start", "marker-end"]) {
      const c = Li(n.getAttribute(l));
      if (!c) continue;
      const h = Array.from(i.querySelectorAll("marker")).find((g) => g.getAttribute("id") === c);
      if (!h || !o) {
        e++;
        continue;
      }
      const d = h.getAttribute("orient") || "0", u = d === "auto" || d === "auto-start-reverse", p = l === "marker-start" ? o.startAngle + (d === "auto-start-reverse" ? 180 : 0) : o.endAngle, f = u ? p : Number(d) || 0;
      r.push(_l(h, l === "marker-start" ? o.start : o.end, f, s));
    }
    n.hasAttribute("marker-mid") && e++;
    for (const l of ["marker-start", "marker-mid", "marker-end"]) n.removeAttribute(l);
    let a = n;
    for (const l of r)
      n.parentNode.insertBefore(l, a.nextSibling), a = l;
  }
  i.querySelectorAll("marker").forEach((n) => n.remove()), e && t.push(`${e} line end${e === 1 ? "" : "s"} could not be drawn as a plain shape and ${e === 1 ? "was" : "were"} left off.`);
}
function Tl(i, t) {
  if (!t?.getElementById) return;
  const e = new Set(Array.from(i.querySelectorAll("[id]")).map((o) => o.getAttribute("id")));
  let n = null;
  for (let o = 0; o < 4; o++) {
    const s = /* @__PURE__ */ new Set();
    for (const a of [i, ...Array.from(i.querySelectorAll("*"))])
      for (const l of Array.from(a.attributes)) {
        const c = l.name === "href" || l.name === "xlink:href" ? [/^#(.+)$/.exec(l.value)?.[1]] : Array.from(l.value.matchAll(/url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/g), (h) => h[1]);
        for (const h of c) h && !e.has(h) && s.add(h);
      }
    if (!s.size) return;
    let r = 0;
    for (const a of s) {
      const l = t.getElementById(a);
      !l || !/^(marker|filter|linearGradient|radialGradient|clipPath|mask|pattern|symbol)$/.test(l.tagName) || (n || (n = i.ownerDocument.createElementNS(ft, "defs"), i.insertBefore(n, i.firstChild)), n.appendChild(i.ownerDocument.importNode(l, !0)), e.add(a), r++);
    }
    if (!r) return;
  }
}
function Ml(i) {
  i.querySelectorAll("defs").forEach((t) => {
    !t.children.length && !(t.textContent || "").trim() && t.remove();
  });
}
function Rl(i, t, e, n) {
  const o = e.mode;
  if (e.a11y && bl(t, e.a11y), o === "canvas") return;
  const s = e.keepRoles !== !1;
  if (Tl(t, i?.canvas?.node?.ownerDocument), o === "designTools" && (Cl(i, t, n), kl(t, n)), vl(t, s), xl(t, n), wl(t, n), Sl(t, n), o === "portable")
    if (e.embedFonts?.length) yl(t, e.embedFonts, n);
    else {
      const r = de(t);
      r.length && n.push(`No fonts were embedded; viewers without ${r.map((a) => a.family).filter((a, l, c) => c.indexOf(a) === l).join(", ")} see a stand-in.`);
    }
  else {
    Al(t, n), Ml(t);
    const r = de(t);
    r.length && n.push(`Fonts are not embedded for design tools; the tool needs: ${r.map((a) => `${a.family} ${a.weight}${a.style === "italic" ? " italic" : ""}`).join(", ")}.`), e.embedFonts?.length && n.push("embedFonts is for the portable export; design tools take fonts by name.");
  }
}
const Nl = { startLineTool: _a }, Ol = { BirdsEye: Si }, Pl = { UndoRedo: Y }, Dl = { MediaInput: Ti }, Il = { ContextMenu: Mi }, Ll = { Keyboard: he }, zl = { Presentation: Ri }, Gi = { MediaNote: Ni }, Bi = { drawArtwork: Ii, applyArtworkData: cl, artworkMarkup: Di }, Fi = { finishForMode: Rl }, Gl = () => Nl, Bl = () => Ol, Fl = () => Pl, Hl = () => Dl, $l = () => Il, Ul = () => Ll, Wl = () => zl, Yl = () => Gi, Zl = async () => Gi, Hi = () => Bi, Xl = async () => Bi, Vl = () => Fi, Sn = async () => Fi, Dt = /* @__PURE__ */ new Set(), yt = /* @__PURE__ */ new Map(), jl = /* @__PURE__ */ new Set([
  "arial",
  "arial, sans-serif",
  "helvetica",
  "helvetica, sans-serif",
  "times new roman",
  "times",
  "courier",
  "courier new",
  "georgia",
  "verdana",
  "tahoma",
  "trebuchet ms",
  "sans-serif",
  "serif",
  "monospace",
  "cursive",
  "fantasy"
]);
function ql(i) {
  const t = typeof document < "u" ? document.fonts : null;
  if (!t || typeof t.forEach != "function" || typeof t.load != "function") return !1;
  const e = i.toLowerCase();
  let n = !1;
  try {
    t.forEach((o) => {
      String(o?.family ?? "").replace(/['"]/g, "").trim().toLowerCase() === e && (n = !0);
    });
  } catch {
    return !1;
  }
  return n;
}
function An(i) {
  const t = i.trim(), e = t.toLowerCase();
  if (jl.has(e) || Dt.has(e))
    return Promise.resolve();
  if (yt.has(e))
    return yt.get(e);
  const n = new Promise((o, s) => {
    if (typeof document > "u") {
      o();
      return;
    }
    const r = t.split(",")[0].trim().replace(/['"]/g, "");
    try {
      if (document.fonts?.check?.(`12px "${r}"`)) {
        Dt.add(e), o();
        return;
      }
    } catch {
    }
    if (ql(r)) {
      Promise.resolve(document.fonts.load(`12px "${r}"`)).catch(() => {
      }).then(() => {
        Dt.add(e), yt.delete(e), o();
      });
      return;
    }
    const a = document.createElement("link");
    a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
      r
    )}:wght@300;400;500;600;700&display=swap`, a.onload = () => {
      Dt.add(e), yt.delete(e), console.log("FONT_DEBUG: Loaded font:", r), o();
    }, a.onerror = () => {
      yt.delete(e), console.warn("FONT_DEBUG: Failed to load font:", r), o();
    }, document.head.appendChild(a);
  });
  return yt.set(e, n), n;
}
async function $i(i) {
  const t = /* @__PURE__ */ new Set(), e = i.nodes?.allNodes || [];
  for (const o of e)
    o.options?.fontFamily && t.add(o.options.fontFamily);
  const n = Array.from(t).map((o) => An(o));
  await Promise.all(n), console.log("FONT_DEBUG: All fonts loaded:", Array.from(t));
}
function Kl(i) {
  return Dt.has(i.toLowerCase().trim());
}
const Jl = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  isFontLoaded: Kl,
  loadAllFonts: $i,
  loadFont: An
}, Symbol.toStringTag, { value: "Module" }));
function Ql(i) {
  const t = i.textXAlign === "left" ? "left" : i.textXAlign === "right" ? "right" : "center", e = i.textYAlign === "top" ? "flex-start" : i.textYAlign === "bottom" ? "flex-end" : "center";
  return [
    "display:flex",
    `justify-content:${t === "left" ? "flex-start" : t === "right" ? "flex-end" : "center"}`,
    `align-items:${e}`,
    `text-align:${t}`
  ];
}
function tc(i) {
  try {
    const e = i.slate?.governanceOf?.(i)?.policy?.placeholderOf?.(i);
    return typeof e != "string" || !e ? null : (i.options.text || "") === e ? e : null;
  } catch {
    return null;
  }
}
class Ui {
  constructor(t) {
    this._inlineEditing = !1, this._inlineFO = null, this._inlineDiv = null, this._returnFocus = !1, this.node = t;
  }
  /** Destroy the editor, clearing all references */
  destroy() {
    this._inlineEditing && this.cancelInline(), this.node = null;
  }
  /** Whether an inline (on-canvas) edit is currently active. */
  isInlineEditing() {
    return this._inlineEditing;
  }
  /**
   * The edit in progress, or null. A load that replaces the slate's notes (an
   * undo or redo by someone else on the slate) destroys this note and its open
   * editor; the slate takes the draft first and opens it again on the note's new
   * copy (Slate.takeInlineDraft), so what the person was typing is not lost.
   */
  draft() {
    const t = this._inlineDiv;
    if (!this._inlineEditing || !t) return null;
    let e = null;
    try {
      const n = window.getSelection();
      if (n && n.rangeCount && t.contains(n.anchorNode)) {
        const o = n.getRangeAt(0), s = o.cloneRange();
        s.selectNodeContents(t), s.setEnd(o.startContainer, o.startOffset);
        const r = s.toString().length;
        e = { start: r, end: r + o.toString().length };
      }
    } catch {
    }
    return { text: (t.innerText || t.textContent || "").replace(/\n+$/, ""), selection: e, returnFocus: this._returnFocus };
  }
  /**
   * Start inline (on-canvas) text editing — Miro-style. Overlays a
   * contenteditable box exactly on the node (inside its group so it tracks
   * pan/zoom/position), pre-filled + all-selected. Enter commits, Shift+Enter
   * inserts a newline, Escape cancels, blur commits.
   *
   * Commit routes through collab.invoke + collab.send (the same persist/sync path
   * the drawer uses via onNodeTextChanged), so the edit survives reload and syncs
   * to collaborators. SVG-content nodes (no textElement) are skipped.
   *
   * Opening the editor is local only: nothing is broadcast until a commit changes
   * the text. Returns true when an editor was opened by this call.
   */
  startInline(t = {}) {
    const e = this.node;
    if (this._inlineEditing || !e || e.nestedSvg || e.options.ink || e.slate?.capabilitiesOf?.(e).canEditText === !1) return !1;
    const n = e.svgGroup?.node;
    if (!n) return !1;
    const o = t.returnFocus ?? document.activeElement === n, s = e.options.width || 100, r = e.options.height || 60, l = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "foreignObject"
    );
    l.setAttribute("x", "0"), l.setAttribute("y", "0"), l.setAttribute("width", String(s)), l.setAttribute("height", String(r)), l.style.overflow = "visible";
    const c = t.text === void 0 ? tc(e) : null, h = document.createElement("div");
    if (h.setAttribute("contenteditable", "true"), h.className = "sb-inline-editor", h.textContent = t.text ?? (c ? "" : e.options.text || "") + (t.insert ?? ""), c && h.setAttribute("aria-placeholder", c), h.style.cssText = [
      `width:${s}px`,
      `height:${r}px`,
      "box-sizing:border-box",
      // The box sits where the note draws its text, so typing never jumps to the centre.
      ...Ql(e.options),
      "outline:none",
      "padding:4px",
      "cursor:text",
      "word-break:break-word",
      "overflow:hidden",
      "white-space:pre-wrap",
      `font-family:${e.options.fontFamily || "Arial, sans-serif"}`,
      `font-size:${e.options.fontSize || 14}px`,
      `font-weight:${e.options.fontWeight === "bold" ? "bold" : "normal"}`,
      `color:${e.options.fontColor || "#000000"}`
    ].join(";"), c) {
      const f = document.createElement("div");
      f.style.cssText = `position:relative;width:${s}px;height:${r}px`;
      const g = document.createElement("div");
      g.className = "sb-inline-placeholder", g.setAttribute("aria-hidden", "true"), g.textContent = c, g.style.cssText = h.style.cssText + ";position:absolute;left:0;top:0;pointer-events:none;opacity:0.62", h.style.position = "relative";
      const y = () => {
        g.style.display = (h.textContent || "") === "" ? "" : "none";
      };
      h.addEventListener("input", y), h.addEventListener("compositionstart", () => {
        g.style.display = "none";
      }), h.addEventListener("compositionend", y), y(), f.appendChild(g), f.appendChild(h), l.appendChild(f);
    } else
      l.appendChild(h);
    n.appendChild(l), this._inlineFO = l, this._inlineDiv = h, this._returnFocus = o, this._inlineEditing = !0, e.textElement?.hide?.();
    const d = (f, g = !1) => {
      if (!this._inlineEditing) return;
      this._inlineEditing = !1;
      const y = (h.innerText || "").replace(/\n+$/, ""), m = g && o && document.activeElement === h;
      try {
        l.remove();
      } catch {
      }
      if (this._inlineFO = null, this._inlineDiv = null, e.textElement?.show?.(), m)
        try {
          n.focus({ preventScroll: !0 });
        } catch {
        }
      const b = e.slate?.governanceOf?.(e);
      if (b) {
        const w = e.options.text || "";
        if (!f || y === w) return;
        let x;
        try {
          x = b.policy.onTextCommit?.(e, y, w);
        } catch (A) {
          console.warn("DRAG_POLICY: onTextCommit threw; keeping the old text", A), x = !1;
        }
        if (x === !1) return;
        const v = typeof x == "string" ? x : y;
        (e.options.text || "") !== v && e.setText?.(v);
        return;
      }
      if (f && y !== (e.options.text || "")) {
        const w = {
          type: "onNodeTextChanged",
          data: { id: e.id, text: y }
        }, x = e.slate, v = x?.collab;
        v?.invoke ? (v.invoke(w), typeof x.broadcast == "function" ? x.broadcast("onNodeTextChanged", w.data) : v.send?.(w)) : e.setText?.(y), x?.offerFreeTextCommit?.(e);
      }
    }, u = new Set(t.heldKey ? [t.heldKey] : []);
    h.addEventListener("keydown", (f) => {
      if (f.stopPropagation(), f.repeat && !u.has(f.key)) {
        f.preventDefault();
        return;
      }
      u.add(f.key), f.key === "Enter" && !f.shiftKey ? (f.preventDefault(), d(!0, !0)) : f.key === "Escape" && (f.preventDefault(), d(!1, !0));
    }), h.addEventListener("keyup", (f) => u.delete(f.key)), h.addEventListener("blur", () => d(!0));
    for (const f of ["pointerdown", "mousedown", "touchstart"])
      h.addEventListener(f, (g) => g.stopPropagation());
    const p = () => {
      try {
        if (!h.isConnected) return;
        h.focus(t.preventScroll ? { preventScroll: !0 } : void 0);
        const f = document.createRange();
        f.selectNodeContents(h);
        const g = h.firstChild;
        if (t.selection && g && g.nodeType === 3) {
          const m = (g.textContent || "").length;
          f.setStart(g, Math.min(t.selection.start, m)), f.setEnd(g, Math.min(Math.max(t.selection.end, t.selection.start), m));
        } else (t.selection || t.caret === "end") && f.collapse(!1);
        const y = window.getSelection();
        y?.removeAllRanges(), y?.addRange(f);
      } catch {
      }
    };
    return p(), setTimeout(() => {
      this._inlineEditing && this._inlineFO === l && document.activeElement !== h && p();
    }, 0), !0;
  }
  /** Cancel an in-progress inline edit without saving. */
  cancelInline() {
    if (this._inlineEditing) {
      this._inlineEditing = !1;
      try {
        this._inlineFO?.remove();
      } catch {
      }
      this._inlineFO = null, this._inlineDiv = null, this.node?.textElement?.show?.();
    }
  }
  /**
   * Set text content and properties on the node.
   * This is the primary method used by collaboration events
   * and the text editing pane.
   */
  async set(t, e, n, o, s, r, a) {
    t !== void 0 && (this.node.options.text = t), e !== void 0 && (this.node.options.fontSize = e), o !== void 0 && (this.node.options.fontColor = o), s !== void 0 && (this.node.options.textOpacity = s), r !== void 0 && (this.node.options.textXAlign = r), a !== void 0 && (this.node.options.textYAlign = a), n !== void 0 && n !== this.node.options.fontFamily && (this.node.options.fontFamily = n, await An(n)), this.applyText();
  }
  /**
   * Get current text properties.
   */
  get() {
    return {
      text: this.node.options.text || "",
      fontSize: this.node.options.fontSize || 14,
      fontFamily: this.node.options.fontFamily || "Arial, sans-serif",
      fontColor: this.node.options.fontColor || "#000000",
      textOpacity: this.node.options.textOpacity ?? 1,
      textXAlign: this.node.options.textXAlign || "center",
      textYAlign: this.node.options.textYAlign || "middle"
    };
  }
  /**
   * Calculate auto text offset based on node shape and text size.
   */
  calculateAutoOffset() {
    if (!this.node.textElement)
      return { x: 0, y: 0 };
    try {
      const t = this.node.textElement.bbox(), e = this.node.options.width || 100, n = this.node.options.height || 60;
      return {
        x: (e - t.width) / 2,
        y: (n - t.height) / 2
      };
    } catch {
      return { x: 0, y: 0 };
    }
  }
  // ─── Private ─────────────────────────────────────────────────────
  applyText() {
    if (!this.node.textElement) return;
    const { text: t, fontSize: e, fontFamily: n, fontColor: o, textOpacity: s } = this.node.options;
    this.node.textElement.text(t || ""), this.node.textElement.font({
      family: n || "Arial, sans-serif",
      size: e || 14,
      fill: o || "#000000",
      opacity: s ?? 1
    }), this.node.textElement.attr?.("font-weight", this.node.options.fontWeight === "bold" ? "bold" : null), typeof this.node.centerText == "function" && this.node.centerText(), this.node.slate?.options?.autoResizeNodesBasedOnText && this.autoResize();
  }
  autoResize() {
    if (this.node.textElement)
      try {
        const t = this.node.textElement.bbox(), e = 20, n = t.width + e * 2, o = t.height + e * 2, s = this.node.options.width || 100, r = this.node.options.height || 60;
        if (n > s || o > r) {
          const a = Math.max(s, n), l = Math.max(r, o);
          this.node.setSize(a, l);
        }
      } catch {
      }
  }
}
class Wi {
  constructor(t) {
    this.linkData = null, this.node = t, t.options.link?.show && (this.linkData = { ...t.options.link });
  }
  /**
   * Set a link on this node.
   *
   * @param linkOptions - Link configuration
   * @param sendCollab - If true, broadcast via collaboration
   */
  set(t, e = !0) {
    this.linkData = {
      show: !0,
      ...t
    }, this.node.options.link = { ...this.linkData }, this.node.updateLinkIndicator?.(), console.log("LINKS_DEBUG: Set link on", this.node.id, this.linkData), e && this.node.slate?.collab?.isCollabConnected() && this.node.slate.collab.send({
      type: "onNodeLinkAdded",
      data: {
        id: this.node.id,
        link: this.linkData
      }
    });
  }
  /**
   * Remove the link from this node.
   *
   * @param sendCollab - If true, broadcast via collaboration
   */
  unset(t = !0) {
    this.linkData = null, this.node.options.link = void 0, this.node.updateLinkIndicator?.(), console.log("LINKS_DEBUG: Removed link from", this.node.id), t && this.node.slate?.collab?.isCollabConnected() && this.node.slate.collab.send({
      type: "onNodeLinkRemoved",
      data: { id: this.node.id }
    });
  }
  /** Get current link data */
  get() {
    return this.linkData;
  }
  /** Check if a link is set */
  hasLink() {
    return this.linkData?.show === !0;
  }
  /** Get link type */
  getType() {
    return this.linkData?.type;
  }
  /**
   * Follow the link. The host goes first (`events.onFollowLink`): when it returns true it has
   * followed the link itself (a slate of the same app opened in place, say) and nothing else
   * happens. Otherwise a web address opens in a new tab.
   *
   * @param event - The click, tap or key press that asked for it, when there is one.
   */
  navigate(t) {
    if (!this.linkData) return;
    const e = this.node.slate?.options?.events?.onFollowLink;
    if (typeof e == "function")
      try {
        if (e({ ...this.linkData }, t, this.node) === !0) return;
      } catch (n) {
        console.warn("LINKS: the host could not follow the link", n);
      }
    switch (this.linkData.type) {
      case "url":
        this.linkData.data && typeof window < "u" && window.open(this.linkData.data, "_blank");
        break;
      case "currentSlate":
      case "externalSlate":
        console.log(
          "LINKS_DEBUG: Navigate to slate",
          this.linkData.data
        );
        break;
    }
  }
  /** Destroy the links instance, unsetting any active link */
  destroy() {
    this.linkData && this.unset(!1), this.linkData = null, this.node = null;
  }
}
const St = 240;
function ec(i) {
  if (!i || typeof i != "object") return "";
  const t = i, e = (a, l, c, h) => typeof a == "number" && Number.isFinite(a) ? Math.min(Math.max(a, l), c) : h, n = e(t.opacity, 0, 0.3, 0);
  if (!n) return "";
  const o = e(t.frequency, 0.2, 2, 0.9), s = Math.round(e(t.seed, 0, 9999, 1)), r = `<svg xmlns="http://www.w3.org/2000/svg" width="${St}" height="${St}"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${o}" numOctaves="2" seed="${s}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="${n}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(r)}")`;
}
function nc(i) {
  let t = 0, e = 1;
  for (const n of i)
    n === "(" ? t++ : n === ")" ? t = Math.max(0, t - 1) : n === "," && t === 0 && e++;
  return e;
}
function oc(i, t) {
  const e = ec(t);
  if (!e) return i;
  if (!i.image) return { image: e, size: `${St}px ${St}px`, repeat: "repeat", position: "0 0" };
  const n = nc(i.image), o = (s, r) => s || Array(n).fill(r).join(", ");
  return {
    image: `${e}, ${i.image}`,
    size: `${St}px ${St}px, ${o(i.size, "auto")}`,
    repeat: `repeat, ${o(i.repeat, "repeat")}`,
    position: `0 0, ${o(i.position, "0% 0%")}`
  };
}
const Cn = "http://www.w3.org/2000/svg", ic = ["fillGradient", "elevation", "shadowColor", "glow"];
function En(i) {
  return String(i ?? "").replace(/[^A-Za-z0-9_-]/g, "_");
}
const ue = (i) => `sb-g-${En(i)}`, tn = (i) => `sb-glow-${En(i)}`, ee = (i) => `sb-elev-${En(i)}`;
function Yi(i) {
  const t = ar(i ?? Gn);
  return t ? lr(t) : Gn;
}
const I = (i) => String(Math.round(i * 1e4) / 1e4);
function Et(i, t = !0) {
  if (!t) {
    const e = i?.node;
    return (e?.children ? Array.from(e.children).find((n) => n.tagName.toLowerCase() === "defs") : null) ?? null;
  }
  try {
    return i?.defs?.()?.node ?? null;
  } catch {
    return null;
  }
}
function _e(i) {
  return i?.slate?.canvas ?? i?.backgroundRect?.root?.() ?? null;
}
function _n(i, t, e) {
  const n = i.ownerDocument, o = i.querySelector(`[id="${t}"]`), s = n.createElementNS(Cn, e);
  return s.setAttribute("id", t), o ? o.replaceWith(s) : i.appendChild(s), s;
}
function $(i, t, e) {
  const n = i.ownerDocument.createElementNS(Cn, t);
  for (const [o, s] of Object.entries(e)) n.setAttribute(o, String(s));
  return i.appendChild(n), n;
}
function sc(i, t, e) {
  const n = e.type === "radial", o = _n(i, t, n ? "radialGradient" : "linearGradient");
  if (o.setAttribute("gradientUnits", "objectBoundingBox"), n)
    o.setAttribute("cx", I(e.center?.x ?? 0.5)), o.setAttribute("cy", I(e.center?.y ?? 0.5)), o.setAttribute("r", I(e.radius ?? 0.5));
  else {
    const s = rr(e.angle ?? 90);
    for (const [r, a] of Object.entries(s)) o.setAttribute(r, I(a));
  }
  for (const s of e.stops) {
    const r = { offset: I(s.offset), "stop-color": s.color };
    s.opacity !== void 0 && s.opacity !== 1 && (r["stop-opacity"] = I(s.opacity)), $(o, "stop", r);
  }
  return o;
}
const Zi = (i) => i?.contentPath ?? i?.backgroundRect;
function Xi(i, t = Zi(i)) {
  const e = i?.options?.fillGradient;
  if (!e || !t) return !1;
  const n = Et(_e(i));
  if (!n) return !1;
  const o = ue(i.id);
  sc(n, o, e);
  try {
    typeof t.attr == "function" ? t.attr("fill", `url(#${o})`) : t.setAttribute?.("fill", `url(#${o})`);
  } catch {
    return !1;
  }
  return !0;
}
function Vi(i) {
  const t = i ? It[i] ?? [] : [];
  let [e, n, o, s] = [0, 0, 0, 0];
  for (const r of t) {
    const a = r.blur * 2.5;
    e = Math.max(e, a - r.dy), o = Math.max(o, a + r.dy), s = Math.max(s, a - r.dx), n = Math.max(n, a + r.dx);
  }
  return { top: e, right: n, bottom: o, left: s };
}
const uo = (i) => ({ width: Math.max(Number(i?.width) || 160, 1), height: Math.max(Number(i?.height) || 160, 1) });
function rc(i, t) {
  const e = (a, l) => Math.ceil(Math.max(0.05, a / l) * 1e3) / 1e3, [n, o, s, r] = [e(i.left, t.width), e(i.right, t.width), e(i.top, t.height), e(i.bottom, t.height)];
  return { x: I(-n), y: I(-s), width: I(1 + n + o), height: I(1 + s + r) };
}
function ji(i, t, e, n) {
  const o = _n(i, t, "filter");
  o.setAttribute("filterUnits", "objectBoundingBox"), o.setAttribute("primitiveUnits", "objectBoundingBox"), o.setAttribute("color-interpolation-filters", "sRGB");
  for (const [s, r] of Object.entries(rc(e, n))) o.setAttribute(s, r);
  return o;
}
const qi = (i, t) => `${I(i / t.width)} ${I(i / t.height)}`;
function Ki(i, t, e, n) {
  const o = [];
  return (t ? It[t] ?? [] : []).forEach((s, r) => {
    const a = `s${r}`;
    $(i, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: qi(s.blur, n), result: `${a}b` }), $(i, "feOffset", { in: `${a}b`, dx: I(s.dx / n.width), dy: I(s.dy / n.height), result: `${a}o` }), $(i, "feFlood", { "flood-color": e, "flood-opacity": I(s.opacity), result: `${a}c` }), $(i, "feComposite", { in: `${a}c`, in2: `${a}o`, operator: "in", result: a }), o.push(a);
  }), o.reverse();
}
function Ji(i, t) {
  const e = $(i, "feMerge", {});
  for (const n of [...t, "SourceGraphic"]) $(e, "feMergeNode", { in: n });
}
function ac(i, t, e, n, o) {
  if (e === "e0" || !jo.includes(e)) return null;
  const s = ji(i, t, Vi(e), o);
  return Ji(s, Ki(s, e, Yi(n), o)), t;
}
function lc(i, t, e, n, o, s) {
  const r = Vi(n), a = e.radius * 2.5, l = { top: Math.max(r.top, a), right: Math.max(r.right, a), bottom: Math.max(r.bottom, a), left: Math.max(r.left, a) }, c = ji(i, t, l, s), h = Ki(c, n && n !== "e0" ? n : null, Yi(o), s);
  return $(c, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: qi(e.radius / 2, s), result: "gb" }), $(c, "feFlood", { "flood-color": e.color, "flood-opacity": I(e.opacity), result: "gc" }), $(c, "feComposite", { in: "gc", in2: "gb", operator: "in", result: "glow" }), Ji(c, [...h, "glow"]), t;
}
const fo = (i) => /^url\(#sb-(elev|glow)-/.test(String(i ?? ""));
function cc(i) {
  const t = i?.options ?? {}, e = jo.includes(t.elevation) ? t.elevation : null, n = Et(_e(i), !!(t.glow || e && e !== "e0"));
  return n ? t.glow ? (n.querySelector(`[id="${ee(i.id)}"]`)?.remove(), lc(n, tn(i.id), t.glow, e, t.shadowColor, uo(t))) : (n.querySelector(`[id="${tn(i.id)}"]`)?.remove(), !e || e === "e0" ? (n.querySelector(`[id="${ee(i.id)}"]`)?.remove(), null) : ac(n, ee(i.id), e, t.shadowColor, uo(t))) : null;
}
function Gt(i) {
  const t = i?.backgroundRect;
  if (!t?.attr) return;
  const e = cc(i);
  if (e) {
    try {
      t.attr("filter", `url(#${e})`);
    } catch {
    }
    return;
  }
  let n;
  try {
    n = t.attr("filter");
  } catch {
  }
  if (fo(n))
    try {
      t.attr("filter", null);
    } catch {
    }
  const o = i.options?.filters?.vect;
  o && fo(n) && i.filters?.apply?.(o, "vect");
}
const hc = ["", "#fff", "#ffffff", "#000", "#000000", "white", "black"];
function dc(i) {
  const t = Vo(i?.options?.fillGradient);
  if (!t || !i.textElement) return;
  const e = String(i.options.fontColor || "").toLowerCase();
  if (!hc.includes(e) || wn(i.options.fontColor || "#000000", t) >= 3) return;
  const n = Ee(t);
  i.options.fontColor = n;
  try {
    i.textElement.font({ fill: n });
  } catch {
  }
}
function uc(i) {
  return Vo(i?.fillGradient) ?? i?.backgroundColor;
}
function Qi(i) {
  if (!i?.backgroundRect) return;
  const t = Zi(i);
  if (i.options?.fillGradient)
    Xi(i, t) && dc(i);
  else {
    Et(_e(i), !1)?.querySelector(`[id="${ue(i.id)}"]`)?.remove();
    const e = (() => {
      try {
        return t?.attr?.("fill");
      } catch {
        return;
      }
    })();
    String(e ?? "").startsWith(`url(#${ue(i.id)})`) && i.applyShapeFill?.(t, i.options.backgroundColor);
  }
  Gt(i);
}
function po(i) {
  const t = Et(_e(i), !1);
  if (t)
    for (const e of [ue(i.id), tn(i.id), ee(i.id)]) t.querySelector(`[id="${e}"]`)?.remove();
}
function fc(i) {
  const t = i?.options;
  (t?.glow || t?.elevation && t.elevation !== "e0") && Gt(i);
}
function pc(i, t) {
  const e = t?.data ?? {}, n = i?.nodes?.one?.(e.id);
  if (n) {
    for (const o of ic) {
      if (!(o in e)) continue;
      const s = e[o];
      s == null ? delete n.options[o] : n.options[o] = typeof s == "object" ? JSON.parse(JSON.stringify(s)) : s;
    }
    Qi(n);
  }
}
const go = "data-sb-backdrop";
function gc(i, t) {
  const e = i?.node;
  if (!e?.querySelector) return;
  e.querySelector(`g[${go}]`)?.remove();
  const n = Et(i, !1);
  if (n) for (const c of Array.from(n.querySelectorAll('[id^="sb-bg-glow-"]'))) c.remove();
  const o = Array.isArray(t) ? t.filter((c) => c && [c.x, c.y, c.radius, c.opacity].every((h) => Number.isFinite(h)) && typeof c.color == "string") : [];
  if (!o.length) return;
  const s = Et(i);
  if (!s) return;
  const a = e.ownerDocument.createElementNS(Cn, "g");
  a.setAttribute(go, ""), a.setAttribute("pointer-events", "none"), o.forEach((c, h) => {
    const d = `sb-bg-glow-${h}`, u = _n(s, d, "radialGradient");
    $(u, "stop", { offset: 0, "stop-color": c.color, "stop-opacity": I(c.opacity) }), $(u, "stop", { offset: 1, "stop-color": c.color, "stop-opacity": 0 }), $(a, "circle", { cx: I(c.x), cy: I(c.y), r: I(c.radius), fill: `url(#${d})` });
  });
  const l = Array.from(e.childNodes).find((c) => c.tagName?.toLowerCase?.() !== "defs") ?? null;
  e.insertBefore(a, l);
}
function mc(i, t, e) {
  return oc(i, t);
}
const ze = (i) => !!(i?.options?.glow || i?.options?.elevation && i.options.elevation !== "e0"), V = /* @__PURE__ */ new Map(), kn = (i) => {
  try {
    i.attr("filter", null);
  } catch {
  }
}, yc = (i, t) => ({
  name: i,
  types: ["text", "vect", "image", "line"],
  apply: (e) => {
    try {
      e.attr("filter", t);
    } catch {
    }
  },
  remove: kn
}), ts = (i, t, e, n) => ({
  name: i,
  types: ["text", "vect", "image", "line"],
  apply: (o) => {
    try {
      const s = o.root?.()?.defs?.()?.node;
      if (!s) {
        o.attr("filter", n);
        return;
      }
      s.querySelector(`[id="${t}"]`) || s.appendChild(bc(s.ownerDocument, t, e)), o.attr("filter", `url(#${t})`);
    } catch {
      try {
        o.attr("filter", n);
      } catch {
      }
    }
  },
  remove: kn
}), Ge = "http://www.w3.org/2000/svg";
function bc(i, t, e) {
  const n = i.createElementNS(Ge, "filter");
  n.setAttribute("id", t), n.setAttribute("x", "-25%"), n.setAttribute("y", "-25%"), n.setAttribute("width", "160%"), n.setAttribute("height", "170%"), n.setAttribute("color-interpolation-filters", "sRGB");
  const o = (r, a) => {
    const l = i.createElementNS(Ge, r);
    for (const [c, h] of Object.entries(a)) l.setAttribute(c, String(h));
    return n.appendChild(l), l;
  };
  o("feGaussianBlur", { in: "SourceAlpha", stdDeviation: e.blur / 2, result: "b" }), o("feOffset", { in: "b", dx: e.dx, dy: e.dy, result: "o" }), o("feFlood", { "flood-color": "#000000", "flood-opacity": e.opacity, result: "c" }), o("feComposite", { in: "c", in2: "o", operator: "in", result: "s" });
  const s = o("feMerge", {});
  for (const r of ["s", "SourceGraphic"]) {
    const a = i.createElementNS(Ge, "feMergeNode");
    a.setAttribute("in", r), s.appendChild(a);
  }
  return n;
}
V.set("dropShadow", ts("dropShadow", "sb-drop-shadow", { dx: 3, dy: 3, blur: 4, opacity: 0.3 }, "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))"));
V.set("blur", yc("blur", "blur(2px)"));
V.set("outline", {
  name: "outline",
  types: ["text", "vect"],
  apply: (i) => {
    try {
      const t = i.attr("stroke"), e = i.attr("stroke-width");
      i.data("original-stroke", t || "#333"), i.data("original-stroke-width", e || 2);
      const n = i.attr("fill"), o = typeof n == "string" && /^#[0-9a-fA-F]{3,6}$/.test(n) ? Ee(n) : "#ffffff";
      i.stroke({ color: o, width: 3 }), i.type === "text" && i.attr("paint-order", "stroke");
    } catch {
    }
  },
  remove: (i) => {
    try {
      i.stroke({
        color: i.data("original-stroke") || "#333",
        width: i.data("original-stroke-width") || 2
      }), i.attr("paint-order", null);
    } catch {
    }
  }
});
V.set("postItNote", ts("postItNote", "sb-postit-drop-shadow", { dx: 0, dy: 4, blur: 2, opacity: 0.5 }, "drop-shadow(0 4px 2px rgba(0,0,0,0.5))"));
V.set("pencil", {
  name: "pencil",
  types: ["text", "vect", "image"],
  apply: (i) => {
    try {
      const e = i.root?.()?.defs?.();
      if (e && !e.findOne?.("#sb-pencil-filter")) {
        const n = e.element("filter").id("sb-pencil-filter");
        n.attr({
          x: "-10%",
          y: "-10%",
          width: "120%",
          height: "120%"
        }), n.node.innerHTML = '<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="1" result="noise"/><feDisplacementMap xChannelSelector="R" yChannelSelector="G" scale="3" in="SourceGraphic" in2="noise"/>';
      }
      i.attr("filter", "url(#sb-pencil-filter)");
    } catch {
    }
  },
  remove: kn
});
class es {
  constructor(t) {
    this.activeFilters = /* @__PURE__ */ new Set(), this.hidden = !1, this.node = t;
  }
  /**
   * Apply a named filter to the node.
   *
   * @param filterName - Name of the filter (e.g., "dropShadow", "blur")
   * @param target - "vect" for shape, "text" for text, or both
   */
  apply(t, e = "both") {
    const n = V.get(t);
    if (!n) {
      console.warn("FILTERS_DEBUG: Unknown filter:", t);
      return;
    }
    (e === "vect" || e === "both") && this.node.backgroundRect && (n.apply(this.node.backgroundRect), ze(this.node) && Gt(this.node)), (e === "text" || e === "both") && this.node.textElement && n.apply(this.node.textElement), this.activeFilters.add(t), this.node.options.filters || (this.node.options.filters = {}), (e === "vect" || e === "both") && (this.node.options.filters.vect = t), (e === "text" || e === "both") && (this.node.options.filters.text = t), console.log(
      "FILTERS_DEBUG: Applied",
      t,
      "to",
      this.node.id,
      "target:",
      e
    );
  }
  /**
   * Remove a specific filter from the node.
   */
  remove(t) {
    const e = V.get(t);
    e && (this.node.backgroundRect && (e.remove(this.node.backgroundRect), ze(this.node) && Gt(this.node)), this.node.textElement && e.remove(this.node.textElement), this.activeFilters.delete(t));
  }
  /**
   * Remove all filters from the node.
   */
  removeAll() {
    for (const t of this.activeFilters)
      this.remove(t);
    this.activeFilters.clear();
  }
  /** Apply one exclusive animation to a node element. */
  applyAnimation(t, e) {
    const n = e === "text" ? this.node.textElement : this.node.backgroundRect;
    return cr(n, t) ? (this.node.options.animations || (this.node.options.animations = {}), this.node.options.animations[e] = t, !0) : !1;
  }
  /** Clear the animation from a node element without affecting filter effects. */
  removeAnimation(t) {
    const e = t === "text" ? this.node.textElement : this.node.backgroundRect;
    hr(e), this.node.options.animations && (this.node.options.animations[t] = void 0);
  }
  /**
   * Toggle filter visibility (hide/show without removing).
   */
  toggleVisibility(t) {
    if (this.hidden = t, t)
      for (const e of this.activeFilters) {
        const n = V.get(e);
        n && (this.node.backgroundRect && n.remove(this.node.backgroundRect), this.node.textElement && n.remove(this.node.textElement));
      }
    else
      for (const e of this.activeFilters) {
        const n = V.get(e);
        n && (this.node.backgroundRect && n.apply(this.node.backgroundRect), this.node.textElement && n.apply(this.node.textElement));
      }
    this.node.backgroundRect && ze(this.node) && Gt(this.node);
  }
  /** Get list of active filter names */
  getActive() {
    return Array.from(this.activeFilters);
  }
  /** Check if a specific filter is active */
  isActive(t) {
    return this.activeFilters.has(t);
  }
  /** Destroy the filters instance, removing all active filters */
  destroy() {
    this.removeAll(), this.activeFilters.clear(), this.hidden = !1, this.node = null;
  }
}
function ld(i) {
  V.set(i.name, i);
}
function cd() {
  return Array.from(V.keys());
}
function ns() {
  const i = {};
  for (const [t, e] of V)
    i[t] = { types: e.types || ["text", "vect"] };
  return i;
}
class os {
  constructor(t, e = {}) {
    this.isOpen = !1, this.node = t, this.slate = t.slate, this.options = {
      enabled: !0,
      ...e
    };
  }
  /**
   * Open the menu for this node.
   * Delegates to the slate's onMenuRequested event for actual UI rendering.
   */
  open() {
    if (!this.options.enabled || this.node.options.allowMenu === !1) return;
    const t = this.getVisibleTabs();
    this.slate.options.events?.onMenuRequested ? (this.isOpen = !0, this.slate.options.events.onMenuRequested(this.node, (e) => {
      this.isOpen = !1, console.log("MENU_DEBUG: Menu closed for", this.node.id);
    })) : this.isOpen = !1, console.log(
      "MENU_DEBUG: Menu opened for",
      this.node.id,
      "tabs:",
      t
    );
  }
  /** Close the menu */
  close() {
    this.isOpen = !1;
  }
  /** Check if menu is currently open */
  isMenuOpen() {
    return this.isOpen;
  }
  /** Get list of visible tabs based on node options */
  getVisibleTabs() {
    const t = [], e = this.node.options;
    return e.showColorTab !== !1 && t.push("color"), e.showTextTab !== !1 && t.push("text"), e.showShapeTab !== !1 && t.push("shape"), e.showImageTab !== !1 && t.push("image"), e.showEffectTab !== !1 && t.push("effect"), e.showAITab !== !1 && t.push("ai"), t;
  }
  /** Enable/disable the menu */
  enable() {
    this.options.enabled = !0;
  }
  disable() {
    this.options.enabled = !1, this.close();
  }
  isEnabled() {
    return this.options.enabled;
  }
  /** Destroy the menu, closing it and clearing references */
  destroy() {
    this.close(), this.options.enabled = !1, this.node = null, this.slate = null;
  }
}
const vc = (i) => typeof i == "string" && /^\s*[Mm]/.test(i);
function en(i) {
  if (!vc(i)) return !1;
  try {
    const t = ve(i);
    if (![t.x, t.y, t.width, t.height].every(Number.isFinite)) return !1;
    const e = Math.max(t.width, t.height, 1);
    return Math.abs(t.x) > e || Math.abs(t.y) > e;
  } catch {
    return !1;
  }
}
function mo(i) {
  if (!en(i)) return i;
  try {
    const t = ve(i);
    return hn(i, `T${-t.x},${-t.y}`) || i;
  } catch {
    return i;
  }
}
function yo(i) {
  return i && (en(i.vectorPath) && (i.vectorPath = mo(i.vectorPath)), en(i.shape) && (i.shape = mo(i.shape)), i);
}
const Be = Object.freeze({
  canMove: !0,
  canResize: !0,
  canRotate: !0,
  canDelete: !0,
  canDuplicate: !0,
  canConnect: !0,
  canEditText: !0,
  canSelect: !0,
  persist: !0,
  exportable: !0
}), bo = Object.freeze({
  canMove: !0,
  canResize: !1,
  canRotate: !1,
  canDelete: !1,
  canDuplicate: !1,
  canConnect: !1,
  canEditText: !1,
  canSelect: !0,
  persist: !1,
  exportable: !0
});
function ne() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
function wc(i, t) {
  for (const e of i) {
    let n;
    try {
      n = e.governs(t);
    } catch (o) {
      console.warn("DRAG_POLICY: governs() threw; treating the note as governed", o), n = !0;
    }
    if (n)
      return {
        policy: e,
        capabilities: n === !0 ? bo : { ...bo, ...n }
      };
  }
  return null;
}
function xc(i, t, e = 0) {
  let n = null;
  for (const o of t) {
    const s = o?.options;
    if (!s) continue;
    const r = s.width || 0, a = s.height || 0, l = (s.x || 0) + r / 2, c = (s.y || 0) + a / 2;
    let h = i.x - l, d = i.y - c;
    const u = s.rotate?.rotationAngle || 0;
    if (u) {
      const p = -u * Math.PI / 180, f = h * Math.cos(p) - d * Math.sin(p), g = h * Math.sin(p) + d * Math.cos(p);
      h = f, d = g;
    }
    Math.abs(h) > r / 2 + e || Math.abs(d) > a / 2 + e || (!n || Sc(o, n)) && (n = o);
  }
  return n;
}
function Sc(i, t) {
  const e = i.svgGroup?.node, n = t.svgGroup?.node;
  return !e || !n || typeof n.compareDocumentPosition != "function" ? !0 : (n.compareDocumentPosition(e) & 4) !== 0;
}
const vo = 0.3, Ac = 0.5, Cc = /(?<=[/.\-_?&=#])(?=.)/u;
function wo(i, t, e) {
  if (!i) return { text: i, lines: [], scale: 1 };
  const n = Math.max(1, t), o = n / vo, s = (d) => {
    const u = [];
    let p = "";
    for (const f of d)
      p && e(p + f) > n ? (u.push(p), p = f) : p += f;
    return p && u.push(p), u;
  }, r = String(i).split(`
`).map((d) => {
    const u = [];
    for (const p of d.split(/\s+/).filter(Boolean)) {
      if (e(p) <= n / Ac) {
        u.push({ text: p, joined: !1 });
        continue;
      }
      const g = p.split(Cc).filter(Boolean);
      (g.length > 1 ? g : [p]).forEach((m, b) => {
        (e(m) <= o ? [m] : s(m)).forEach(
          (x, v) => u.push({ text: x, joined: b > 0 || v > 0 })
        );
      });
    }
    return u;
  }), a = Math.max(
    0,
    ...r.flat().map((d) => e(d.text))
  ), l = Math.min(Math.max(n, a), o), c = Math.max(vo, Math.min(1, n / l)), h = [];
  for (const d of r) {
    if (!d.length) {
      h.push("");
      continue;
    }
    let u = "";
    for (const p of d) {
      const f = u ? p.joined ? u + p.text : `${u} ${p.text}` : p.text;
      u && e(f) > l ? (h.push(u), u = p.text) : u = f;
    }
    u && h.push(u);
  }
  return { text: h.join(`
`), lines: h, scale: c };
}
const is = 1.3, fe = (i, t, e) => typeof i == "number" && Number.isFinite(i) && i >= t && i <= e;
function Tn(i) {
  if (i === "bold") return "bold";
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d{3}$/.test(i.trim()) ? Number(i) : NaN;
  return !qo.includes(t) || t === 400 ? null : String(t);
}
function ss(i) {
  return fe(i.lineHeight, st.lineHeightMin, st.lineHeightMax) ? i.lineHeight : is;
}
function nn(i) {
  return fe(i.letterSpacing, st.letterSpacingMin, st.letterSpacingMax) ? i.letterSpacing : 0;
}
function xo(i, t) {
  if (!i) return i;
  switch (t) {
    case "uppercase":
      return i.toUpperCase();
    case "lowercase":
      return i.toLowerCase();
    case "capitalize":
      return i.replace(/(^|[\s\-‐-―([{"'“‘/])(\p{Ll})/gu, (e, n, o) => n + o.toUpperCase());
    default:
      return i;
  }
}
function Ec(i, t, e) {
  const n = Tn(i.fontWeight);
  return `${i.fontStyle === "italic" ? "italic " : ""}${n ? `${n} ` : ""}${t}px ${e}`;
}
function So(i, t) {
  if (!i) return;
  const e = nn(t);
  i.attr({
    "font-weight": Tn(t.fontWeight),
    "font-style": t.fontStyle || null,
    "letter-spacing": e ? `${Math.round(e * 1e3) / 1e3}em` : null
  });
  const n = i.node, o = t.numeric === "tabular" ? "tabular-nums" : "";
  n?.style && (o || n.style.fontVariantNumeric) && (n.style.fontVariantNumeric = o, !o && typeof n.getAttribute == "function" && !n.getAttribute("style") && n.removeAttribute("style"));
  const s = ss(t), r = Number(i.dom?.leading ?? is);
  typeof i.leading == "function" && Math.abs(r - s) > 1e-9 && i.leading(s);
}
const _c = /<\s*(?:[\w-]+:)?(?:script|foreignObject|iframe|object|embed|handler|set|animate\w*|feImage)\b|\son[a-z]+\s*=|javascript\s*:|&#|<!ENTITY|<!DOCTYPE/i;
function rs(i) {
  return typeof i == "string" && !_c.test(i);
}
const kc = /^[a-z][a-z0-9-]{0,23}$/, Tc = /^[A-Za-z0-9_-]{1,64}$/, Mc = /^[a-z0-9-]{1,40}$/;
function as(i) {
  const t = Hi();
  if (t) {
    i(t);
    return;
  }
  Xl().then(i, (e) => console.warn("[slatebox] could not load the artwork drawing", e));
}
function Rc(i) {
  as((t) => {
    i?.isRemoved || t.drawArtwork(i);
  });
}
function hd(i) {
  const t = i?.options || {}, e = t.svgContent;
  if (typeof e != "string" || !e) return null;
  if (t.artwork) {
    const n = Hi();
    return n ? n.artworkMarkup(e, String(i.id ?? t.id ?? "note"), t.artwork) : null;
  }
  return rs(e) ? e : null;
}
function ls(i) {
  const t = i?.svgGroup?.node;
  if (!t || typeof t.setAttribute != "function") return;
  const e = i.options || {}, n = (r, a) => {
    a !== null ? t.setAttribute(r, a) : typeof t.hasAttribute == "function" && t.hasAttribute(r) && t.removeAttribute(r);
  };
  n("data-sb-role", Ko.includes(e.sbRole) ? e.sbRole : null);
  const o = e.sbPart, s = o && typeof o == "object" && Tc.test(String(o.section)) && Mc.test(String(o.slot));
  n("data-sb-section", s ? String(o.section) : null), n("data-sb-slot", s ? String(o.slot) : null), n("data-sb-index", s && Number.isInteger(o.index) ? String(o.index) : null), n("data-sb-accent", typeof e.sbAccent == "string" && kc.test(e.sbAccent) ? e.sbAccent : null);
}
function Nc(i, t) {
  const e = t?.data || {}, n = i?.nodes?.one?.(e.id);
  if (n) {
    if (e.svgContent == null || e.artwork == null) {
      if (!n.options.artwork) return;
      n.nestedSvg?.remove?.(), n.nestedSvg = void 0, delete n.options.svgContent, delete n.options.artwork;
      return;
    }
    as((o) => {
      n.isRemoved || o.applyArtworkData(n, e);
    });
  }
}
const Oc = {
  fontWeight: (i) => typeof i == "number" && qo.includes(i),
  fontStyle: (i) => fr.includes(i),
  letterSpacing: (i) => fe(i, st.letterSpacingMin, st.letterSpacingMax),
  lineHeight: (i) => fe(i, st.lineHeightMin, st.lineHeightMax),
  textTransform: (i) => ur.includes(i),
  numeric: (i) => dr.includes(i)
};
function Pc(i, t) {
  const e = t?.data || {}, n = i?.nodes?.one?.(e.id);
  if (n) {
    for (const [o, s] of Object.entries(Oc)) {
      if (!(o in e)) continue;
      const r = e[o];
      r == null ? delete n.options[o] : s(r) && (n.options[o] = r);
    }
    n.applyTextStyle?.();
  }
}
const Dc = {
  sbRole: (i) => typeof i == "string" && Ko.includes(i),
  sbPart: gr,
  cite: pr
};
function Ic(i, t) {
  if (!(!i || !t || !("sbRole" in t || "sbPart" in t || "cite" in t))) {
    for (const [e, n] of Object.entries(Dc)) {
      if (!(e in t)) continue;
      const o = t[e];
      o == null ? delete i.options[e] : n(o) && (i.options[e] = o);
    }
    ls(i);
  }
}
const Fe = /* @__PURE__ */ new Map(), Lc = 4, zc = 56, Gc = 900;
let on = null, Bc = null;
const Ao = () => Bc ?? (Bc = import("./plugPreview-DPgIVSSu.mjs").then((i) => on = i)), Ot = ["top", "right", "bottom", "left"], Fc = {
  top: "Add connected note above",
  right: "Add connected note to the right",
  bottom: "Add connected note below",
  left: "Add connected note to the left"
};
let bt;
function Co(i) {
  return Tn(i);
}
function Hc(i, t = 1.3) {
  const e = String(i ?? "").trim().toLowerCase();
  let n = typeof i == "number" ? i : parseFloat(e);
  return typeof i != "number" && e.endsWith("pt") && (n = n * 4 / 3), (Number.isFinite(n) && n > 0 ? n : 14) * t;
}
const $c = /* @__PURE__ */ new Set(["rectangle", "rect", "square", "roundedrectangle", "stickynote"]);
function cs(i) {
  return $c.has(i) || /^m\s*[\d.]+[\s,]+0\s*h\s*[\d.]+/.test(i.trim());
}
function Uc(i, t, e, n = !1, o = 12, s = null) {
  const r = String(i || "rectangle").toLowerCase();
  return !n && s && s.w >= 2 * o && s.h >= 2 * o ? { cx: s.x + s.w - o - 2, cy: s.y + o + 2 } : !n && (cs(r) || !r) ? { cx: t - o - 4, cy: o + 4 } : !n && (r === "circle" || r === "ellipse") ? { cx: t * 0.85, cy: e * 0.15 } : { cx: t * 0.72, cy: e * 0.28 };
}
const At = class At {
  /**
   * Creates a new diagram node.
   *
   * Nodes support two mutually exclusive content types: text content (default)
   * and SVG content (when `options.svgContent` is set). The node is created
   * asynchronously — await `node.ready` before using sub-modules.
   *
   * @param options - Node configuration (position, size, shape, text, colors, etc.)
   * @param slate  - The parent Slate instance
   *
   * @example
   * ```ts
   * const node = slate.addNode({
   *   x: 100, y: 100, width: 120, height: 80,
   *   text: 'Hello', shape: 'rectangle', backgroundColor: '#4ecdc4'
   * });
   * await node.ready;
   * node.setRotation(45);
   * ```
   */
  constructor(t, e) {
    this.connectionHandles = {}, this.connectionHandlesVisible = !1, this._connHandleHideTimer = null, this._connHandlesPinned = !1, this.isDragging = !1, this.wasSelectedBeforeDrag = !1, this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, this._handlesHiddenForDrag = !1, this._groupDragSiblings = [], this._governed = null, this._governanceApplied = !1, this._glide = null, this._lastClickTime = 0, this._initFailed = !1, this._destroyed = !1, this._removed = !1, this.announcedByCreator = !1, this._svgViewboxTimeoutId = null, this._dragEndTimeoutId = null, this._previewViewboxTimeoutId = null, this._wrappedLinkRoom = 0, this._noteOpacity = 1, this._lineParas = null, this._textExtraHeight = null, this.id = t.id || this.generateId(), this.slate = e, console.log("NODE_DEBUG: Constructor called", { id: this.id, options: t }), this.options = {
      x: 50,
      y: 50,
      width: 100,
      height: 60,
      text: "Node",
      fontSize: mt.fontSize,
      fontFamily: mt.fontFamily,
      fontColor: mt.fontColor,
      textOpacity: 1,
      textXAlign: "center",
      textYAlign: "middle",
      backgroundColor: mt.backgroundColor,
      borderColor: mt.borderColor,
      borderWidth: mt.borderWidth,
      allowDrag: !0,
      isLocked: !1,
      shape: "rectangle",
      isCategory: !1,
      // The style bar leaves a control off a note whose flag is false.
      showMenu: !0,
      showColorTab: !0,
      showTextTab: !0,
      showAITab: !0,
      showShapeTab: !0,
      showImageTab: !0,
      showEffectTab: !0,
      allowMenu: !0,
      allowContext: !0,
      rotate: {
        rotationAngle: 0
      },
      textOffset: {
        x: 0,
        y: 0
      },
      resizeRotate: {
        resizeEnabled: !0,
        rotateEnabled: !0,
        preserveAspectRatio: !1,
        aroundCenter: !1,
        grid: 0,
        degree: 0
      },
      ...t
    }, yo(this.options), this.ready = new Promise((n, o) => {
      this._resolveReady = n, this._rejectReady = o;
    }), console.log("NODE_DEBUG: Calling createAsync for", this.id), this.createAsync();
  }
  /** True once the note has been taken off its slate (deleted, or replaced by undo, redo or a load). */
  get isRemoved() {
    return this._removed;
  }
  generateId() {
    return "node_" + Math.random().toString(36).substr(2, 9);
  }
  async createAsync() {
    console.log("NODE_DEBUG: createAsync started for", this.id);
    try {
      const t = await this.slate.getViewportAsync();
      if (console.log("NODE_DEBUG: Got viewport for", this.id, t), this._removed) {
        this._resolveReady();
        return;
      }
      this.svgGroup = t.group(), this.svgGroup.attr("data-node-id", this.id), this.svgGroup.node.setAttribute("tabindex", "0"), this.svgGroup.node.setAttribute("role", "button"), this.svgGroup.node.style && (this.svgGroup.node.style.cursor = "move"), this.wireConnectionHandleHover(), console.log("NODE_DEBUG: Created svgGroup for", this.id, this.svgGroup), this.finishCreate();
    } catch (t) {
      console.error("NODE_DEBUG: Error in createAsync for", this.id, t), this._initFailed = !0, this._rejectReady(t);
    }
  }
  finishCreate() {
    console.log("NODE_DEBUG: finishCreate started for", this.id), ls(this);
    const t = !!this.options.svgContent;
    if (console.log("NODE_DEBUG: hasSvg =", t, "for", this.id), t && (this.options.backgroundColor = "none", this.options.borderWidth = 0, console.log("NODE_DEBUG: Updated options for SVG content", this.id)), console.log("NODE_DEBUG: About to call createBackground for", this.id), this.createBackground(), t ? console.log("NODE_DEBUG: Skipping createText (SVG content) for", this.id) : (console.log("NODE_DEBUG: About to call createText for", this.id), this.createText()), console.log(
      "NODE_DEBUG: About to position node",
      this.id,
      "at",
      this.options.x,
      this.options.y
    ), this.position(this.options.x, this.options.y), this.options.svgContent && this.options.artwork)
      Rc(this);
    else if (this.options.svgContent) {
      const o = this.options.width, s = this.options.height, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0;
      this.nestedSvg = this.svgGroup.nested().size(o, s).move(r, a), rs(this.options.svgContent) && this.nestedSvg.svg(this.options.svgContent), this._svgViewboxTimeoutId = setTimeout(() => {
        if (this._destroyed || !this.nestedSvg) return;
        const l = this.nestedSvg.children()[0];
        if (l) {
          let c = Pt(this.svgGroup?.node, () => l.bbox());
          console.log("NODE_DEBUG: Delayed bbox:", c, "Node size:", o, s), (c.width <= 0 || c.height <= 0) && (c = this.calculatePathBounds(this.options.svgContent, o, s), console.log("NODE_DEBUG: Calculated bounds:", c)), c.width > 0 && c.height > 0 ? (this.nestedSvg.viewbox(c.x, c.y, c.width, c.height), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none"), console.log(
            `NODE_DEBUG: Set viewbox(${c.x}, ${c.y}, ${c.width}, ${c.height}) with preserveAspectRatio="none"`
          )) : (console.log("NODE_DEBUG: Invalid bounds, trying default viewbox approach"), this.nestedSvg.viewbox(0, 0, 24, 24), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none"));
        }
      }, 10);
    }
    const e = { ...this.options.resizeRotate };
    this.options.shape === "circle" && (e.preserveAspectRatio = !0), this.resizeRotate = new bi(this, e), this.connector = new vi(this, this.options.connector), this.relationships = new wi(this), this.images = new xi(this);
    const n = Yl();
    this.media = new n.MediaNote(this), this.editor = new Ui(this), this.links = new Wi(this), this.filters = new es(this), this.menu = new os(this), this.options.image && this.images.set(
      this.options.image,
      this.options.imageOrigWidth,
      this.options.imageOrigHeight
    ), this.options.filters?.vect && this.filters.apply(this.options.filters.vect, "vect"), this.options.filters?.text && this.filters.apply(this.options.filters.text, "text"), this.options.animations?.vect && this.filters.applyAnimation(this.options.animations.vect, "vect"), this.options.animations?.text && this.filters.applyAnimation(this.options.animations.text, "text"), this.options.allowDrag && !this.options.isLocked && this.makeDraggable(), this.setupSelectionBehavior(), typeof this.options.customRender == "function" && this.options.customRender(this.svgGroup, this.options), t || this.centerText(), this.options.rotate?.rotationAngle && this.applyPositionAndRotation(), console.log("NODE_DEBUG: finishCreate continuing for", this.id), this.svgGroup.node.setAttribute("aria-label", this.options.text || "Unnamed node");
    try {
      this.slate.markersContainer?.front?.();
    } catch {
    }
    this.updateLinkIndicator(), this.options.media && (this.media ? this.media.render() : Zl().then((o) => {
      this._destroyed || this.media || (this.media = new o.MediaNote(this), this.options.media && this.media.render());
    }).catch((o) => console.warn("NODE: the video note could not load", o))), this.applyGovernance(), this.slate.isLoading?.() || this.slate.keepLinesUnderNotes?.(), this._resolveReady();
  }
  updateLinkIndicator() {
    try {
      this._linkBadge && (this._linkBadge.remove(), this._linkBadge = void 0);
      const t = this.options.link;
      if (!t?.show || !t.data) return;
      const e = this.options.width || 0, n = this.options.height || 0, o = 12, { cx: s, cy: r } = Uc(
        String(
          this.options.shape && this.options.shape !== "custom" ? this.options.shape : this.options.vectorPath || "rectangle"
        ),
        e,
        n,
        !!this.nestedSvg,
        o,
        typeof this.isCustomShape == "function" && this.isCustomShape() ? this.textArea() : null
      ), a = this.slate?.options?.events ?? {}, l = (f) => {
        try {
          const g = typeof f == "function" ? f({ ...t }) : null;
          return typeof g == "string" ? g.trim() : "";
        } catch {
          return "";
        }
      };
      let c = 0;
      try {
        const f = a.linkStack?.({ ...t }, this);
        c = Math.max(0, Math.min(3, Math.round(Number(typeof f == "number" ? f : f?.depth) || 0)));
      } catch {
        c = 0;
      }
      let h = !1;
      try {
        h = !c && a.linkBadgeLook?.({ ...t }) === "outline";
      } catch {
        h = !1;
      }
      const d = this.svgGroup.group();
      if (d.node.setAttribute("class", "node-link-badge"), d.node.setAttribute("style", "cursor:pointer"), d.node.setAttribute("role", "link"), d.node.setAttribute("tabindex", "0"), d.node.setAttribute("aria-label", l(a.linkLabel) || "Open link"), c)
        import("./drillNav-JnEjFe91.mjs").then((f) => {
          this._linkBadge === d && f.drawLinkStack(d, this.options, c);
        }).catch(() => {
        });
      else {
        const f = h ? 9 : o;
        let g = o;
        try {
          g = Math.max(o, Number(a.linkHitRadius?.()) || o);
        } catch {
          g = o;
        }
        g > f && d.circle(g * 2).move(s - g, r - g).fill("transparent").attr({ "pointer-events": "all", class: "node-link-badge-hit" }), d.circle(f * 2).move(s - f, r - f).fill(h ? "#fff" : "#2d6cdf").stroke({ color: h ? "#2d6cdf" : "#fff", width: 1.5 });
        const m = document.createElementNS("http://www.w3.org/2000/svg", "text");
        m.setAttribute("x", String(s)), m.setAttribute("y", String(r)), m.setAttribute("text-anchor", "middle"), m.setAttribute("dominant-baseline", "central"), m.setAttribute("font-family", "sans-serif"), m.setAttribute("font-size", h ? "11" : "15"), m.setAttribute("font-weight", "bold"), m.setAttribute("fill", h ? "#2d6cdf" : "#fff"), m.setAttribute("pointer-events", "none"), m.textContent = l(a.linkGlyph).slice(0, 2) || "↗", d.node.appendChild(m), h && d.node.setAttribute("data-link-look", "outline");
      }
      let u = 0;
      const p = (f) => {
        f.stopPropagation(), f.preventDefault?.();
        const g = typeof performance < "u" ? performance.now() : Date.now();
        g - u < 350 || (u = g, this.links?.navigate(f));
      };
      d.on("pointerdown", (f) => {
        f.stopPropagation();
      }), d.on("pointerup", p), d.on("click", p), d.on("keydown", (f) => {
        (f.key === "Enter" || f.key === " ") && p(f);
      }), this._linkBadge = d;
    } catch {
    }
    try {
      const t = this.linkBadgeRoom();
      t !== this._wrappedLinkRoom && this.textElement && this.options.text && (this._wrappedLinkRoom = t, this.renderWrappedText(this.options.text), this.centerText()), this._wrappedLinkRoom = t;
    } catch {
    }
  }
  createBackground() {
    console.log(
      "NODE_DEBUG: createBackground called for",
      this.id,
      "shape:",
      this.options.shape
    );
    const {
      width: t,
      height: e,
      backgroundColor: n,
      borderColor: o,
      borderWidth: s,
      borderStyle: r,
      borderOpacity: a,
      shape: l,
      vectorPath: c,
      opacity: h
    } = this.options, d = { color: o, width: s }, u = this.borderDashArray();
    u !== "none" && (d.dasharray = u), a !== void 0 && (d.opacity = a);
    const p = Ye(l, c);
    if (p) {
      const f = this.svgGroup.nested().size(t, e);
      String(c || l || "").toLowerCase() !== "circle" && f.node.setAttribute("preserveAspectRatio", "none");
      const y = Ze(p, t, e), m = f.path(y ? y.path : p.path).fill(n).stroke(d);
      if (y)
        try {
          f.node.setAttribute("overflow", "visible");
        } catch {
        }
      if (this.isCustomShape())
        try {
          m.node.setAttribute("fill-rule", this.options.fillRule === "evenodd" ? "evenodd" : "nonzero"), m.node.setAttribute("vector-effect", "non-scaling-stroke"), f.node.setAttribute("overflow", "visible");
        } catch {
        }
      if (y)
        f.viewbox(y.viewBox);
      else
        try {
          const b = Pt(this.svgGroup?.node, () => m.bbox());
          b.width > 0 && b.height > 0 ? f.viewbox(b.x, b.y, b.width, b.height) : f.viewbox(p.viewBox);
        } catch {
          f.viewbox(p.viewBox);
        }
      h !== void 0 && m.opacity(h), this.backgroundRect = f, this.contentPath = m;
      try {
        m.node.setAttribute("data-node-background-path", "1"), this.options.svgContent || m.node.setAttribute("data-shape-path", "1");
      } catch {
      }
      try {
        this.resizeTarget = this.svgGroup.rect(t, e).fill({ color: "#000", opacity: 0 }).stroke({ width: 0 }).move(0, 0), this.resizeTarget.node.setAttribute("data-resize-proxy", "1"), this.resizeTarget.node.style.pointerEvents = "none";
      } catch {
      }
    } else {
      switch (this.contentPath = void 0, l) {
        case "circle": {
          const f = Math.min(t, e) / 2;
          this.backgroundRect = this.svgGroup.circle(f * 2).fill(n).stroke(d);
          break;
        }
        case "ellipse":
          this.backgroundRect = this.svgGroup.ellipse(t, e).fill(n).stroke(d);
          break;
        default:
          this.backgroundRect = this.svgGroup.rect(t, e).fill(n).stroke(d).radius(4);
          break;
      }
      h !== void 0 && this.backgroundRect.opacity(h);
    }
    n && String(n).includes("-") && this.applyShapeFill(this.contentPath ?? this.backgroundRect, n), Qi(this), console.log(
      "NODE_DEBUG: createBackground completed for",
      this.id,
      "backgroundRect:",
      this.backgroundRect
    );
  }
  /**
   * Change the node's shape at runtime (U5). `shape` may be a named shape or a
   * raw SVG path string. Removes the old shape element, re-renders the new one
   * behind the text/content, and re-binds selection so resize/rotate follow the
   * new shape. No-op for SVG-content nodes.
   */
  setShape(t, e) {
    if (!this.svgGroup || this.nestedSvg) return;
    const n = !!this.resizeRotate && this.resizeRotate.isEnabled();
    try {
      n && this.resizeRotate.disable();
    } catch {
    }
    try {
      mr(this.backgroundRect);
    } catch {
    }
    this.backgroundRect = void 0, this.contentPath = void 0;
    try {
      this.resizeTarget?.remove?.();
    } catch {
    }
    this.resizeTarget = void 0, this.options.shape = t, this.options.vectorPath = e ?? t, yo(this.options), t !== "custom" && (delete this.options.fillRule, delete this.options.textBox, delete this.options.shapeRef), this.createBackground();
    try {
      this.options.filters?.vect && this.filters?.apply(this.options.filters.vect, "vect");
    } catch {
    }
    try {
      this.backgroundRect?.back?.();
    } catch {
    }
    try {
      this.centerText();
    } catch {
    }
    this.applyPositionAndRotation();
    try {
      n && this.slate?.updateSelectionResizeRotate?.();
    } catch {
    }
  }
  createText() {
    console.log("NODE_DEBUG: createText called for", this.id);
    const { text: t, fontSize: e, fontFamily: n, fontColor: o, fontStyle: s, textOpacity: r } = this.options;
    this.textElement = this.svgGroup.text(this.wrapTextToWidth(t)).font({
      family: n,
      size: e,
      fill: o,
      opacity: r
    }), this.textElement.attr({
      "text-anchor": "middle",
      "dominant-baseline": "central",
      "font-style": s || null,
      "font-weight": Co(this.options.fontWeight)
    }), So(this.textElement, this.options), this.textElement.on("rebuild", () => this.applyLineStyles()), this.applyLineStyles(), console.log(
      "NODE_DEBUG: createText completed for",
      this.id,
      "textElement:",
      this.textElement
    ), this.centerText(), this.fitHeightToText();
  }
  /**
   * Apply the node's fill opacity (options.opacity) to the shape element. Mirrors
   * what createBackground does on load, for the edit path (color pane opacity
   * slider), which otherwise only updated options.
   */
  applyOpacity() {
    const t = this.contentPath ?? this.backgroundRect;
    t?.opacity && (this.options.opacity !== void 0 ? t.opacity(this.options.opacity) : t.node?.removeAttribute?.("opacity"));
  }
  /**
   * Draw the whole note (its fill, border, words, picture and link badge) at an opacity, for this screen only: never
   * saved, sent or undone. 0 hides it from the pointer and from a screen reader as well; 1 is the note as drawn. A host
   * shows a note to one person (a predict-then-reveal answer, workshops/learnRules.ts). `duration` fades to it.
   */
  setNoteOpacity(t, e = {}) {
    const n = Math.min(1, Math.max(0, Number.isFinite(t) ? t : 1)), o = this._noteOpacity;
    this._noteOpacity = n;
    const s = this.svgGroup?.node;
    if (!s) return;
    const r = n === 0;
    if (s.toggleAttribute?.("aria-hidden", r), r ? s.setAttribute("pointer-events", "none") : s.removeAttribute("pointer-events"), r && !s.hasAttribute("data-hidden-tabindex"))
      s.setAttribute("data-hidden-tabindex", s.getAttribute("tabindex") ?? ""), s.setAttribute("tabindex", "-1");
    else if (!r && s.hasAttribute("data-hidden-tabindex")) {
      const c = s.getAttribute("data-hidden-tabindex");
      s.removeAttribute("data-hidden-tabindex"), c ? s.setAttribute("tabindex", c) : s.removeAttribute("tabindex");
    }
    const a = () => {
      n === 1 ? s.removeAttribute("opacity") : s.setAttribute("opacity", String(n));
    }, l = Math.max(0, Number(e.duration) || 0);
    l && o !== n && typeof s.animate == "function" && s.animate([{ opacity: o }, { opacity: n }], { duration: l, easing: "ease-out" }), a();
  }
  /** The opacity setNoteOpacity drew the note at. */
  get noteOpacity() {
    return this._noteOpacity;
  }
  /**
   * Re-apply font (size / family / color / opacity) from options to the text
   * element and re-center for alignment. The text pane sends font changes via
   * onNodeTextChanged; without this they only updated options, never the render.
   */
  applyTextStyle() {
    if (!this.textElement) return;
    const { fontSize: t, fontFamily: e, fontColor: n, fontStyle: o, textOpacity: s } = this.options;
    this.textElement.font({
      family: e,
      size: t,
      fill: n,
      opacity: s
    }), this.textElement.attr("font-style", o || null), this.textElement.attr("font-weight", Co(this.options.fontWeight)), So(this.textElement, this.options), this.options.text && this.renderWrappedText(this.options.text), this.centerText();
  }
  /**
   * Where a dragged note goes for a pointer that has moved (dx, dy) world units
   * since the press: from its pre-drag position, snapped to the grid and to its
   * neighbors when those are on. Sets options.x/y and returns the effective delta,
   * which group siblings follow. A pointer that has hardly moved (within
   * CLICK_SLOP on both axes) is a click, not a drag: the note keeps its pre-drag
   * position, unsnapped, and the delta is zero. Snapping a click moved a note that
   * was not on the grid (a library copy's title jumped 6 units), and that jump
   * counted as a move: an undo step and a save for a click.
   */
  placeFromDragDelta(t, e, n) {
    const o = this.preDragPosition ?? { x: this.options.x ?? 0, y: this.options.y ?? 0 };
    if (Math.abs(t) <= At.CLICK_SLOP && Math.abs(e) <= At.CLICK_SLOP)
      return this.options.x = o.x, this.options.y = o.y, bt?.hide?.(this), { dx: 0, dy: 0 };
    const s = o.x + t, r = o.y + e, a = bt?.place?.(this, s, r, n) ?? this.slate.grid?.snapPoint?.(s, r) ?? { x: s, y: r };
    return this.options.x = a.x, this.options.y = a.y, { dx: a.x - o.x, dy: a.y - o.y };
  }
  /**
   * Word-wrap `text` to the node's inner width, returning it with newlines
   * inserted at break points (SVG.js renders one tspan per line). Explicit
   * newlines are preserved; a single word longer than the width stays on its own
   * line rather than being split mid-word. Falls back to a character estimate
   * when canvas measurement isn't available.
   */
  /**
   * Fraction of the bounding box usable for text, by shape. Tapering shapes
   * (diamond, triangle, star) have a much smaller INSCRIBED area than their
   * bounding box, so text laid out to the full width spills past the angled
   * edges (e.g. a diamond's usable width is roughly half its bbox). Rectangles
   * use the full box. Applied to BOTH wrap width and fit scale so text wraps +
   * shrinks to stay inside the actual shape, not just its bounding rect.
   */
  /**
   * A custom outline (a shape from slateboxjs/shapes): `shape: "custom"` with
   * a raw path and at least one of the options every writer stores with it
   * (fillRule, textBox, shapeRef). Older raw-path notes (quick-add shapes,
   * theme outlines, icons, comments, v1 "custom" icon notes) carry none of
   * them and keep their old behaviour: grow to fit text, the inset text box,
   * the scaled border.
   */
  isCustomShape() {
    const t = this.options;
    return t.shape !== "custom" || !/^[Mm]/.test(String(t.vectorPath || "").trim()) ? !1 : t.fillRule === "evenodd" || t.fillRule === "nonzero" || t.textBox !== void 0 || !!t.shapeRef;
  }
  /**
   * Where text sits, in node pixels. A custom outline uses its stored text box
   * (or one measured once from its path); a named shape keeps its centred
   * inset; anything else gets the full box.
   */
  textArea() {
    const t = this.options.width || 100, e = this.options.height || 60;
    if (this.isCustomShape()) {
      let s = this.options.textBox;
      if (s === void 0) {
        const a = String(this.options.vectorPath || this.options.shape || "");
        Fe.has(a) || Fe.set(a, Nr(a, this.options.fillRule || "nonzero")), s = Fe.get(a);
      }
      const r = s && [s.x, s.y, s.w, s.h].every((a) => typeof a == "number" && Number.isFinite(a)) ? s : { x: 0.25, y: 0.25, w: 0.5, h: 0.5 };
      return this.insetArea({ x: r.x * t, y: r.y * e, w: r.w * t, h: r.h * e, custom: !0 });
    }
    const n = this.shapeTextInset(), o = this.linkBadgeRoom();
    return this.insetArea({ x: t * (1 - n) / 2 + o, y: e * (1 - n) / 2, w: t * n - 2 * o, h: e * n, custom: !1 });
  }
  /**
   * The room (node pixels, each side) a link's badge takes from a corner-badged note's words: none without a shown
   * link, for artwork, for a pile drawn in place of the badge (a drill link), or on a note too narrow to give any.
   */
  linkBadgeRoom() {
    const t = this.options.link;
    if (!t?.show || !t.data || this.nestedSvg || this._linkBadge?.node?.hasAttribute?.("data-link-stack")) return 0;
    const e = String(this.options.shape && this.options.shape !== "custom" ? this.options.shape : this.options.vectorPath || "rectangle").toLowerCase();
    return cs(e) && (this.options.width || 0) >= 140 ? 28 : 0;
  }
  /**
   * The box text is placed in: a custom outline's text area, otherwise the
   * whole box; either one narrowed by options.textInset.
   */
  placeArea() {
    const t = this.textArea();
    return t.custom ? t : this.insetArea({ x: 0, y: 0, w: this.options.width || 100, h: this.options.height || 60, custom: !1 });
  }
  /** An area narrowed by the note's text inset (each side a share of the area). */
  insetArea(t) {
    const e = this.textInsetSides(), n = 1 - e.left - e.right, o = 1 - e.top - e.bottom;
    return { ...t, x: t.x + t.w * e.left, y: t.y + t.h * e.top, w: t.w * n, h: t.h * o };
  }
  /** The note's text inset (options.textInset), each side clamped to 0-0.45. */
  textInsetSides() {
    const t = this.options.textInset || {}, e = (n) => {
      const o = Number(n);
      return Number.isFinite(o) ? Math.min(0.45, Math.max(0, o)) : 0;
    };
    return { left: e(t.left), right: e(t.right), top: e(t.top), bottom: e(t.bottom) };
  }
  shapeTextInset() {
    const t = String(this.options.shape || "rectangle").toLowerCase();
    return t.includes("diamond") ? 0.6 : t.includes("triangle") ? 0.55 : t.includes("star") ? 0.5 : t.includes("ellipse") || t.includes("circle") ? 0.82 : 1;
  }
  /** The note's paragraph styles (options.textLines), or null when it has none that style anything. */
  lineStylesOf() {
    const t = this.options.textLines;
    return Array.isArray(t) && t.some((e) => e && typeof e == "object") ? t : null;
  }
  /** Draw the words wrapped to the note, then style each paragraph's lines (textLines). */
  renderWrappedText(t) {
    this.textElement && (this.textElement.text(this.wrapTextToWidth(t)), this.applyLineStyles());
  }
  /**
   * Give each drawn line its paragraph's size, colour and weight (textLines), and space
   * the lines by their own sizes (1.3 x the size when both are the same, SVG.js's
   * leading). Each line is placed by the baseline the text uses for its alignment, so the
   * step from one line to the next is measured where that baseline sits: top-aligned
   * text hangs each line from its top (the step is the line above's height and a gap),
   * bottom-aligned text sits on the alphabetic baseline (the line above's descent and
   * this line's ascent), centred text is placed by each line's middle (half of each).
   */
  applyLineStyles() {
    this._textExtraHeight = null;
    const t = this.lineStylesOf(), e = this._lineParas;
    if (!this.textElement || !t || !e) return;
    const n = Array.from(this.textElement.node.querySelectorAll?.("tspan") ?? []);
    if (n.length !== e.length) return;
    const o = Number(this.options.fontSize) || 14, s = e.map((c) => Number(t[c]?.fontSize) || o), r = this.options.textYAlign, a = (c, h) => r === "top" ? 1.2 * c + 0.1 * h : r === "bottom" ? 0.35 * c + 0.95 * h : 0.65 * c + 0.65 * h;
    let l = 0;
    n.forEach((c, h) => {
      const d = t[e[h]];
      if (d?.fontSize && c.setAttribute("font-size", String(d.fontSize)), d?.color && c.setAttribute("fill", d.color), d?.weight && c.setAttribute("font-weight", d.weight), h > 0) {
        const u = a(s[h - 1], s[h]);
        c.setAttribute("dy", String(Math.round(u * 100) / 100)), l += u;
      }
    }), this._textExtraHeight = l;
  }
  wrapTextToWidth(t) {
    if (this._textFitScale = 1, !t) return t;
    const e = Math.max(24, this.textArea().w - 14), n = this.options.fontSize || 14, o = this.options.fontFamily || "sans-serif";
    let s = null;
    try {
      s = (this._measureCanvas || (this._measureCanvas = document.createElement("canvas"))).getContext("2d"), s && (s.font = Ec(this.options, n, o));
    } catch {
      s = null;
    }
    const r = nn(this.options) * n, a = this.lineStylesOf();
    if (a) {
      const h = [], d = [];
      let u = 1;
      return String(xo(t, this.options.textTransform)).split(`
`).forEach((p, f) => {
        const g = a[f], y = Number(g?.fontSize) || Number(n) || 14, m = (g?.weight ?? this.options.fontWeight) === "bold";
        s && (s.font = `${m ? "bold " : ""}${y}px ${o}`);
        const b = nn(this.options) * y, w = (v) => (s ? s.measureText(v).width : v.length * y * 0.55) + b * Array.from(v).length, x = p.trim() ? wo(p, e, w) : { lines: [""], scale: 1 };
        u = Math.min(u, x.scale);
        for (const v of x.lines)
          h.push(v), d.push(f);
      }), this._textFitScale = u, this._lineParas = d, h.join(`
`);
    }
    this._lineParas = null;
    const l = (h) => (s ? s.measureText(h).width : h.length * n * 0.55) + r * Array.from(h).length;
    t = xo(t, this.options.textTransform);
    const c = wo(t, e, l);
    return this._textFitScale = c.scale, c.text;
  }
  /**
   * Grow the node's height so wrapped text fits inside it (Miro-style: nodes
   * grow to fit typed content). Only ever grows — never shrinks — to avoid
   * jumpiness when text is removed. Derived from the text, so it's re-applied on
   * load without needing to be persisted separately. No-op in headless tests
   * where getBBox is unavailable.
   */
  fitHeightToText() {
    if (!this.textElement || this.nestedSvg || this.isCustomShape()) return;
    const t = this.svgGroup?.node;
    if (t?.hasAttribute?.(ae)) return Pt(t, () => this.fitHeightToText());
    let e = 0;
    try {
      e = this.textElement.node.getBBox?.()?.height || 0;
    } catch {
      return;
    }
    if (!e) return;
    const n = Math.min(1, Math.max(0.3, Number(this._textFitScale) || 1)), o = Math.ceil(e * n) + 14;
    o > (this.options.height || 0) + 1 && this.setSize(this.options.width || 100, o);
  }
  /** Position the text element within the background shape based on alignment settings. */
  centerText() {
    if (!this.textElement) return;
    mn(this.options);
    const { width: t, height: e, textXAlign: n, textYAlign: o, textOffset: s } = this.options, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0, l = this.placeArea(), c = r + l.x, h = a + l.y, d = l.w, u = l.h;
    let p = c + d / 2 + (s?.x || 0), f = h + u / 2 + (s?.y || 0);
    switch (n) {
      case "left":
        p = c + 5 + (s?.x || 0), this.textElement.attr("text-anchor", "start");
        break;
      case "right":
        p = c + d - 5 + (s?.x || 0), this.textElement.attr("text-anchor", "end");
        break;
      default:
        this.textElement.attr("text-anchor", "middle");
        break;
    }
    switch (o) {
      case "top":
        f = h + 5 + (s?.y || 0), this.textElement.attr("dominant-baseline", "hanging");
        break;
      case "bottom":
        f = h + u - 5 + (s?.y || 0), this.textElement.attr("dominant-baseline", "auto");
        break;
      default:
        this.textElement.attr("dominant-baseline", "central");
        break;
    }
    const g = this.textElement.node.querySelectorAll?.("tspan")?.length || 1;
    if (g > 1 && o !== "top") {
      const y = this._textExtraHeight ?? (g - 1) * Hc(this.options.fontSize, ss(this.options));
      f -= o === "bottom" ? y : y / 2;
    }
    this.textElement.attr({ x: p, y: f }), this.fitTextToNode();
  }
  /**
   * Shrink the rendered text to fit within the node bounds (Miro shape behavior).
   * Applies a uniform scale transform about the text's aligned edge; never grows
   * beyond 1 (the set size) and never shrinks below a readable floor.
   */
  fitTextToNode() {
    if (!this.textElement || this.nestedSvg) return;
    const t = this.svgGroup?.node;
    if (t?.hasAttribute?.(ae)) return Pt(t, () => this.fitTextToNode());
    const e = this.textElement;
    try {
      e.attr("transform", null);
    } catch {
      return;
    }
    let n;
    try {
      n = e.node.getBBox();
    } catch {
      return;
    }
    if (!n || n.width <= 0 || n.height <= 0) return;
    const o = this.textArea(), s = o.w - 12, r = o.h - 10;
    if (s <= 0 || r <= 0) return;
    let a = Math.min(s / n.width, r / n.height);
    if (a >= 0.999) return;
    a = Math.max(a, 0.3);
    const { textXAlign: l, textYAlign: c } = this.options, h = l === "left" ? n.x : l === "right" ? n.x + n.width : n.x + n.width / 2, d = c === "top" ? n.y : c === "bottom" ? n.y + n.height : n.y + n.height / 2;
    try {
      e.attr(
        "transform",
        `translate(${h} ${d}) scale(${a.toFixed(
          4
        )}) translate(${-h} ${-d})`
      );
    } catch {
    }
  }
  makeDraggable() {
    this.svgGroup.draggable(), this.svgGroup.on("beforedrag.node", (t) => {
      const e = this.slate, n = !!e.movesWhileViewOnly?.(this), o = !!e.isReadOnly?.() && !n, s = o ? null : this.slate.governanceOf?.(this);
      if (!(!o && !s && e.capabilitiesOf?.(this)?.canMove !== !1) && (o || !s?.capabilities.canMove || e.options?.enabled === !1 || e.isCommentOnly?.() && !n)) {
        t.preventDefault?.();
        const r = t.detail?.event;
        r?.type === "mousedown" && !this.editor?.isInlineEditing?.() && r.preventDefault?.();
      }
    }), this.svgGroup.on("dragstart.node", (t) => {
      console.log("DRAG_DEBUG: Drag started on", this.id), this.toFront(!1);
      const e = this.slate.getSelectedNodes().includes(this), n = t.detail?.event || t, o = n?.ctrlKey || n?.metaKey || n?.shiftKey;
      e ? console.log(
        "SELECTION_DEBUG: Drag started on already selected node",
        this.id
      ) : (console.log(
        "SELECTION_DEBUG: Drag started on unselected node",
        this.id,
        "- selecting it, addToSelection:",
        o
      ), this.slate.selectNodes([this], o)), this.isDragging = !0, this.wasSelectedBeforeDrag = !0, this._handlesHiddenForDrag = !1;
      const s = this.svgGroup.transform();
      this.preDragTransform = {
        translateX: s.translateX || 0,
        translateY: s.translateY || 0
      }, this.preDragPosition = {
        x: this.options.x ?? 0,
        y: this.options.y ?? 0
      }, this._dragStartPointer = this.pointerFromDragEvent(t), this._groupDragSiblings = [];
      const r = this.slate.governanceOf?.(this);
      if (r) this.beginGovernedDrag(r.policy, t);
      else try {
        (bt || (bt = import("./alignGuides-4zNL-TmX.mjs").then((l) => bt = l, () => bt = 0))).end?.(this);
        const a = this.slate.getSelectedNodes?.() || [];
        if (a.length > 1 && a.includes(this))
          for (const l of a)
            l !== this && this.slate.mayMove?.(l) !== !1 && this._groupDragSiblings.push({
              node: l,
              x: l.options.x ?? 0,
              y: l.options.y ?? 0
            });
      } catch {
      }
      console.log("DRAG_DEBUG: Stored pre-drag transform:", this.preDragTransform, "position:", this.preDragPosition), this.hideNodeCog();
    }), this.svgGroup.on("dragend.node", (t) => {
      if (console.log("DRAG_DEBUG: Drag ended on", this.id), this._governed) {
        const d = this._governed, u = this.pointerFromDragEvent(t), p = u ? this.slate.clientToWorld(u) : d.last?.point ?? d.startWorld, f = {
          clientX: u?.x ?? d.last?.gesture.clientX ?? d.startClient.x,
          clientY: u?.y ?? d.last?.gesture.clientY ?? d.startClient.y,
          pointerType: d.pointerType
        };
        this.finishGovernedDrag(d, { point: p, gesture: f });
        return;
      }
      const e = this.pointerFromDragEvent(t);
      if (e && this._dragStartPointer && this.preDragPosition) {
        const d = this.slate.getZoom?.() || 1, u = (e.x - this._dragStartPointer.x) / d, p = (e.y - this._dragStartPointer.y) / d, { dx: f, dy: g } = this.placeFromDragDelta(u, p, t);
        for (const y of this._groupDragSiblings)
          y.node.options.x = y.x + f, y.node.options.y = y.y + g, y.node.applyPositionAndRotation();
      }
      bt?.end?.(this);
      const n = this._groupDragSiblings;
      if (this._groupDragSiblings = [], !n.length && this.preDragPosition && e) {
        const d = { ...this.preDragPosition }, p = Math.abs((this.options.x ?? 0) - d.x) > 0.5 || Math.abs((this.options.y ?? 0) - d.y) > 0.5 ? this.slate.offerFreeDrop?.(this, this.slate.clientToWorld(e), d) : null;
        if (p) {
          this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, p === "refused" && this.position(d.x, d.y, () => this.reframeAfterGlide(), void 0, ne() ? 0 : 180), this.isOnSlate() ? this.settleAfterDrag() : this.isDragging = !1;
          return;
        }
      }
      if (n.length && this.preDragPosition && e) {
        const d = { ...this.preDragPosition }, u = Math.abs((this.options.x ?? 0) - d.x) > 0.5 || Math.abs((this.options.y ?? 0) - d.y) > 0.5, p = [d, ...n.map((g) => ({ x: g.x, y: g.y }))], f = u ? this.slate.offerFreeGroupDrop?.([this, ...n.map((g) => g.node)], this.slate.clientToWorld(e), p) : null;
        if (f) {
          if (this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, f === "refused") {
            const g = ne() ? 0 : 180;
            this.position(d.x, d.y, () => this.reframeAfterGlide(), void 0, g);
            for (const y of n) y.node.isOnSlate() && y.node.position(y.x, y.y, void 0, void 0, g);
          }
          this.isOnSlate() ? this.settleAfterDrag() : this.isDragging = !1;
          return;
        }
      }
      const o = this.preDragPosition, s = 0.5, r = this.options.x ?? 0, a = this.options.y ?? 0, l = !o || Math.abs(r - o.x) > s || Math.abs(a - o.y) > s, c = n.some(
        (d) => Math.abs((d.node.options.x ?? 0) - d.x) > s || Math.abs((d.node.options.y ?? 0) - d.y) > s
      ), h = l || c;
      this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, this.applyPositionAndRotation(), h && (this.slate.broadcast?.("onNodesMove", {
        nodeOptions: [
          D(this.options),
          ...n.map((d) => D(d.node.options))
        ]
      }), this.slate.keepFramesBehind?.({ persist: !0 })), this.settleAfterDrag();
    }), this.svgGroup.on("dragmove.node", (t) => {
      if (this.isDragging = !0, this.hideHandlesForDrag(), this._governed) {
        t.preventDefault?.();
        return;
      }
      const e = this.pointerFromDragEvent(t);
      if (e && this._dragStartPointer && this.preDragPosition) {
        t.preventDefault?.();
        const n = this.slate.getZoom?.() || 1, o = (e.x - this._dragStartPointer.x) / n, s = (e.y - this._dragStartPointer.y) / n, { dx: r, dy: a } = this.placeFromDragDelta(o, s, t);
        this.applyPositionAndRotation(), this._groupDragSiblings.length || this.slate.offerFreeMove?.(this, this.slate.clientToWorld(e));
        for (const l of this._groupDragSiblings)
          l.node.options.x = l.x + r, l.node.options.y = l.y + a, l.node.applyPositionAndRotation();
        try {
          this.slate.markersContainer?.front?.();
        } catch {
        }
      }
    });
  }
  /**
   * After any drag (ordinary or governed) ends: tell a drag from a click, keep the
   * note selected, and put its handles back at the new position.
   */
  /**
   * A selected note glided back to where its drag began (a host refused the drop): its outline,
   * handles and plugs are drawn again round where it now is.
   */
  reframeAfterGlide() {
    this._destroyed || !this.isOnSlate() || this.slate.getSelectedNodes().includes(this) && (this.slate.updateSelectionResizeRotate?.(), this._connHandlesPinned && this.showConnectionHandles());
  }
  settleAfterDrag(t = !1) {
    {
      const e = this.slate.getSelectedNodes().slice();
      this._dragEndTimeoutId = setTimeout(() => {
        if (this.slate?.frameGestureEnd?.("drag"), this._destroyed || t && !this.isOnSlate()) return;
        this.isDragging = !1;
        const n = this.slate.getSelectedNodes();
        if ((n.length !== e.length || n.some((r, a) => r !== e[a])) && !n.includes(this)) {
          this.slate.notifyNodeChanged(this);
          return;
        }
        this.slate.getSelectedNodes().includes(this) ? (console.log(
          "SELECTION_DEBUG: Drag ended on selected node",
          this.id,
          "- re-enabling resize/rotate"
        ), this.slate.updateSelectionResizeRotate()) : (console.log(
          "SELECTION_DEBUG: Drag ended on unselected node",
          this.id,
          "- selecting it"
        ), this.slate.selectNodes([this], !1)), this.slate.notifyNodeChanged(this), this._connHandlesPinned && this.showConnectionHandles();
      }, 10);
    }
  }
  // ─── Governed drags (host drag policy) ─────────────────────────────
  /** Whether this note is still one of the slate's notes (remove() does not mark it destroyed). */
  isOnSlate() {
    return this.slate?.nodes?.one?.(this.id) === this;
  }
  /**
   * Show what a host policy allows on this note: a grab cursor on a note that may
   * be dragged, a plain one on a note that may not, and no pointer input, focus or
   * accessibility role at all on decoration. Ordinary notes are left untouched.
   */
  applyGovernance() {
    const t = this.svgGroup?.node;
    if (!t?.setAttribute) return;
    const e = this.slate?.governanceOf?.(this) ?? null;
    if (!e) {
      if (!this._governanceApplied) return;
      this._governanceApplied = !1, t.removeAttribute("data-governed"), t.removeAttribute("data-no-connect"), t.removeAttribute("aria-hidden"), t.setAttribute("tabindex", "0"), t.setAttribute("role", "button"), t.style && (t.style.cursor = "move", t.style.pointerEvents = "");
      return;
    }
    this._governanceApplied = !0;
    const n = e.capabilities;
    t.setAttribute(
      "data-governed",
      n.canSelect ? n.canMove ? "movable" : "fixed" : "decoration"
    ), n.canConnect ? t.removeAttribute("data-no-connect") : t.setAttribute("data-no-connect", "1"), n.canSelect ? (t.removeAttribute("aria-hidden"), t.setAttribute("tabindex", "0"), t.setAttribute("role", "button")) : (t.setAttribute("aria-hidden", "true"), t.removeAttribute("tabindex"), t.removeAttribute("role")), t.style && (t.style.cursor = n.canSelect ? n.canMove ? n.cursor ?? "grab" : "default" : "", t.style.pointerEvents = n.canSelect ? "" : "none"), n.canConnect || this.hideConnectionHandles();
  }
  /** The press that may become a governed drag. Nothing is asked of the policy yet. */
  beginGovernedDrag(t, e) {
    const n = e?.detail?.event ?? e, o = this.pointerFromDragEvent(e) ?? { x: 0, y: 0 }, s = typeof n?.type == "string" && n.type.indexOf("touch") === 0 ? "touch" : "mouse", r = (w) => this.cancelGovernedDrag(w), a = (w) => {
      w.key === "Escape" && this._governed?.started && (w.preventDefault(), w.stopPropagation(), r("escape"));
    }, l = () => r("pointercancel"), c = () => r("touchcancel"), h = () => r("blur"), d = (w) => {
      this._governed && this.moveGovernedDrag(this._governed, w);
    }, u = s === "touch" ? "touchmove" : "mousemove";
    window.addEventListener(u, d, !0), window.addEventListener("keydown", a, !0), window.addEventListener("blur", h), s === "touch" ? window.addEventListener("touchcancel", c, !0) : window.addEventListener("pointercancel", l, !0);
    const p = s === "touch" && typeof n?.target?.addEventListener == "function" ? n.target : null, f = e?.detail?.handler, g = (w) => (x) => {
      x.currentTarget?.isConnected || w(x);
    }, y = g(d), m = g((w) => typeof f?.endDrag == "function" ? f.endDrag(w) : r("touchcancel")), b = g(c);
    p?.addEventListener("touchmove", y), p?.addEventListener("touchend", m), p?.addEventListener("touchcancel", b), this._governed = {
      policy: t,
      origin: { x: this.options.x ?? 0, y: this.options.y ?? 0 },
      grabbed: { x: this.options.x ?? 0, y: this.options.y ?? 0 },
      startClient: o,
      startWorld: this.slate.clientToWorld(o),
      pointerType: s,
      started: !1,
      refused: !1,
      frame: 0,
      pan: 0,
      last: null,
      stopListening: () => {
        window.removeEventListener(u, d, !0), window.removeEventListener("keydown", a, !0), window.removeEventListener("blur", h), window.removeEventListener("touchcancel", c, !0), window.removeEventListener("pointercancel", l, !0), p?.removeEventListener("touchmove", y), p?.removeEventListener("touchend", m), p?.removeEventListener("touchcancel", b);
      }
    }, this.slate._governedDragNode = this;
  }
  moveGovernedDrag(t, e) {
    const n = this.pointerFromDragEvent(e);
    if (!n || t.refused) return;
    const o = { clientX: n.x, clientY: n.y, pointerType: t.pointerType };
    if (!t.started) {
      if (Math.hypot(n.x - t.startClient.x, n.y - t.startClient.y) < Lc) return;
      let r = !0;
      try {
        r = t.policy.onStart?.(this, t.startWorld, o) !== !1;
      } catch (l) {
        console.warn("DRAG_POLICY: onStart threw; refusing the drag", l), r = !1;
      }
      if (!r) {
        t.refused = !0;
        return;
      }
      t.started = !0;
      const a = this._glide;
      t.grabbed = { x: this.options.x ?? 0, y: this.options.y ?? 0 }, a ? (a.cancelled = !0, this._glide = null, t.origin = { x: a.x, y: a.y }) : t.origin = { ...t.grabbed }, this.svgGroup.node.style && (this.svgGroup.node.style.cursor = "grabbing");
    }
    this.followGovernedPointer(t, o), this.panWhileHeldNearEdge(t);
  }
  /** Put the held note under the pointer and let the policy know where it is. */
  followGovernedPointer(t, e) {
    const n = this.slate.clientToWorld({ x: e.clientX, y: e.clientY });
    this.options.x = t.grabbed.x + (n.x - t.startWorld.x), this.options.y = t.grabbed.y + (n.y - t.startWorld.y), this.applyPositionAndRotation();
    try {
      this.slate.markersContainer?.front?.();
    } catch {
    }
    t.last = { point: n, gesture: e }, !t.frame && typeof t.policy.onMove == "function" && (t.frame = requestAnimationFrame(() => {
      if (t.frame = 0, !(this._governed !== t || !t.last))
        try {
          t.policy.onMove(this, t.last.point, t.last.gesture);
        } catch (o) {
          console.warn("DRAG_POLICY: onMove threw", o);
        }
    }));
  }
  /**
   * How fast the canvas should pan (CSS pixels a second, each axis) for a note held
   * at `gesture`: nothing in the middle of the visible canvas, faster the nearer the
   * pointer is to an edge. An edge only pulls once the pointer has travelled toward
   * it, so a note that starts beside an edge can be carried away from it in peace.
   */
  edgePanVelocity(t, e) {
    const n = this.slate.element?.getBoundingClientRect?.();
    if (!n || typeof window > "u") return { x: 0, y: 0 };
    const o = Math.max(n.left, 0), s = Math.max(n.top, 0), r = Math.min(n.right, window.innerWidth || n.right), a = Math.min(n.bottom, window.innerHeight || n.bottom), l = Math.min(zc, (r - o) / 4, (a - s) / 4);
    if (!(l > 0)) return { x: 0, y: 0 };
    const c = (u) => {
      if (u >= l) return 0;
      const p = Math.min(1, (l - u) / l);
      return p * p * Gc;
    }, h = e.clientX - t.startClient.x, d = e.clientY - t.startClient.y;
    return {
      x: (h > 0 ? c(r - e.clientX) : 0) - (h < 0 ? c(e.clientX - o) : 0),
      y: (d > 0 ? c(a - e.clientY) : 0) - (d < 0 ? c(e.clientY - s) : 0)
    };
  }
  /**
   * While a governed note is held near an edge of the visible canvas, pan the canvas
   * toward that edge so the note can be carried to a place that started off screen.
   * The note stays under the pointer and the policy hears each step as a move.
   */
  panWhileHeldNearEdge(t) {
    if (t.pan || !t.started || !t.last || typeof requestAnimationFrame > "u" || this.slate?.capabilitiesOf?.(this)?.edgePan === !1) return;
    const e = this.edgePanVelocity(t, t.last.gesture);
    if (!e.x && !e.y) return;
    let n = performance.now();
    const o = () => {
      if (t.pan = 0, this._governed !== t || !t.started || !t.last || this._destroyed) return;
      const s = performance.now(), r = Math.min(64, s - n) / 1e3;
      n = s;
      const a = this.edgePanVelocity(t, t.last.gesture);
      if (!a.x && !a.y) return;
      const l = this.slate.getZoom?.() || 1;
      this.slate.panBy({ x: a.x * r / l, y: a.y * r / l }), this.followGovernedPointer(t, t.last.gesture), t.pan = requestAnimationFrame(o);
    };
    t.pan = requestAnimationFrame(o);
  }
  /**
   * End a governed drag. With `release` the policy rules on the drop; without it
   * the drag was cancelled, which is a refusal. Either way nothing is broadcast:
   * the host persists what it accepted.
   */
  finishGovernedDrag(t, e, n = "host") {
    this._governed = null, this.slate._governedDragNode === this && (this.slate._governedDragNode = null), t.stopListening(), t.frame && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(t.frame), t.frame = 0, t.pan && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(t.pan), t.pan = 0, this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null;
    let o = !1;
    const s = () => {
      o || this._destroyed || (o = !0, this.isOnSlate() && (this.svgGroup?.node?.style && this._governanceApplied && (this.svgGroup.node.style.cursor = this.slate?.governanceOf?.(this)?.capabilities.cursor ?? "grab"), this.settleAfterDrag(!0)));
    }, r = ne();
    if (t.started) {
      let a = { accept: !1 };
      if (e)
        try {
          a = t.policy.onEnd(this, e.point, e.gesture) ?? { accept: !1 };
        } catch (l) {
          console.warn("DRAG_POLICY: onEnd threw; refusing the drop", l);
        }
      else
        try {
          t.policy.onCancel?.(this, n);
        } catch (l) {
          console.warn("DRAG_POLICY: onCancel threw", l);
        }
      !this._destroyed && this.slate.nodes?.one?.(this.id) === this && (a.accept ? a.settle ? this.position(a.settle.x, a.settle.y, s, void 0, r ? 0 : 160) : s() : this.position(t.origin.x, t.origin.y, s, void 0, r ? 0 : 180), setTimeout(s, 400));
    } else
      s();
  }
  /**
   * Abandon the governed drag in progress on this note, as a refusal: the note
   * glides back to where it started and the policy's onCancel runs.
   */
  cancelGovernedDrag(t = "host") {
    const e = this._governed;
    if (!e) return !1;
    try {
      B(window, "mousemove.drag"), B(window, "touchmove.drag"), B(window, "mouseup.drag"), B(window, "touchend.drag"), this.svgGroup.remember?.("_draggable")?.init(!0);
    } catch {
    }
    return this.finishGovernedDrag(e, null, t), !0;
  }
  /**
   * Extract the pointer position in client coordinates from an svg.draggable
   * event (or a raw DOM event). svg.draggable exposes the source event at
   * event.detail.event; touch events carry it under touches/changedTouches.
   */
  pointerFromDragEvent(t) {
    const e = t?.detail?.event ?? t;
    if (!e) return null;
    const n = e.touches?.[0] ?? e.changedTouches?.[0] ?? e;
    return typeof n.clientX == "number" && typeof n.clientY == "number" ? { x: n.clientX, y: n.clientY } : null;
  }
  position(t, e, n, o, s) {
    console.log(
      "NODE_DEBUG: position called for",
      this.id,
      "x:",
      t,
      "y:",
      e,
      "duration:",
      s
    );
    const r = this.options.x ?? t, a = this.options.y ?? e;
    if (this.options.x = t, this.options.y = e, !!s && s > 0 && typeof requestAnimationFrame < "u" && typeof performance < "u" && (r !== t || a !== e)) {
      const c = { x: t, y: e, cancelled: !1 };
      this._glide = c;
      const h = performance.now(), d = () => {
        if (this._destroyed || !this.svgGroup || c.cancelled) return;
        const u = Math.min(1, (performance.now() - h) / s), p = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        this.options.x = r + (t - r) * p, this.options.y = a + (e - a) * p, this.applyPositionAndRotation(), u < 1 ? (this.isSelected() && this.resizeRotate?.syncOverlay?.(), requestAnimationFrame(d)) : (this.options.x = t, this.options.y = e, this.applyPositionAndRotation(), this._glide === c && (this._glide = null), n && n(), this.refreshSelectionDecorations());
      };
      requestAnimationFrame(d);
    } else
      this.applyPositionAndRotation(), n && n(), this.refreshSelectionDecorations();
  }
  /** Whether this note is part of its slate's selection. */
  isSelected() {
    return !!this.slate?.selectedNodes?.includes?.(this);
  }
  /** Bring the node to the front of the SVG z-order. */
  /**
   * Raise this node to the top of the SVG z-order. When `persist` is true
   * (deliberate "bring to front"), it broadcasts + records an undo step. Pass
   * false for the transient raise on pointer-down/drag-start so a plain click
   * doesn't persist a z-order change or pollute the undo stack.
   */
  toFront(t = !0) {
    const e = this.slate;
    if (!t) {
      e.holdsNotes?.(this) || this.svgGroup.front();
      return;
    }
    this.svgGroup.front(), this.slate.nodes?.reorder?.(this.id, "front"), e.keepFramesBehind?.(), this.slate.broadcast?.("onNodeToFront", { id: this.id });
  }
  /** Send the node to the back of the SVG z-order. */
  toBack(t = !0) {
    this.svgGroup.back();
    const e = this.slate;
    t && this.slate.nodes?.reorder?.(this.id, "back"), e.keepFramesBehind?.({ list: t }), e.keepLinesUnderNotes?.(), t && this.slate.broadcast?.("onNodeToBack", { id: this.id });
  }
  /**
   * Comment-count badge (Miro-style): a small count bubble at the node's
   * top-right corner. NON-destructive — it lives in the node's SVG group (so it
   * tracks pan/zoom/position/rotation for free) and never touches the node's text
   * or fill. `resolved` picks the color (green = resolved, red = unresolved,
   * grey = unknown/empty). Pass count <= 0 (or call clearCommentBadge) to remove.
   */
  setCommentBadge(t, e = "unresolved") {
    if (this.clearCommentBadge(), !t || t < 0 || !this.svgGroup) return;
    const n = this.options.width || 100, o = this.options.height || 100, s = 11;
    let r = n - 2, a = 2;
    const l = String(
      this.options.vectorPath || this.options.shape || "rectangle"
    ).toLowerCase();
    this.nestedSvg ? (r = n * 0.72, a = o * 0.28) : l === "circle" || l === "ellipse" ? (r = n * 0.85, a = o * 0.15) : this.contentPath && l !== "rectangle" && l !== "roundedrectangle" && (r = n * 0.72, a = o * 0.28);
    const c = e === "resolved" ? "#2e7d32" : e === "empty" ? "#6b7280" : "#e5484d", h = this.svgGroup.group().addClass("comment-badge");
    h.circle(s * 2).center(r, a).fill(c).stroke({
      color: "#ffffff",
      width: 1.5
    });
    const d = t > 99 ? "99+" : String(t);
    h.text(d).font({
      size: 12,
      anchor: "middle",
      family: "sans-serif",
      weight: "bold"
    }).fill("#ffffff").center(r, a).attr("dy", "0.05em"), h.attr("pointer-events", "none"), this._commentBadge = h, this._commentBadgeState = { count: t, kind: e };
  }
  /** Remove the comment-count badge if present. */
  clearCommentBadge() {
    const t = this._commentBadge;
    if (t) {
      try {
        t.remove();
      } catch {
      }
      this._commentBadge = void 0;
    }
    this._commentBadgeState = void 0;
  }
  /**
   * Remove the node from the canvas (light teardown).
   * Cleans up DOM elements but does NOT disable sub-modules. Use `destroy()` for full teardown.
   */
  remove() {
    try {
      this.slate?._lineTool?.nodeId === this.id && this.slate.cancelLineTool?.();
    } catch {
    }
    this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.hideNodeCog(), this._removed = !0, this.slate?._connHoverOwner === this && (this.slate._connHoverOwner = null), this.svgGroup?.remove(), po(this);
  }
  /**
   * Destroy the node completely, cleaning up all timers, event handlers,
   * and owned sub-modules. Pattern matches PanZoom.ts.
   */
  destroy() {
    this._destroyed = !0, this.slate?._connHoverOwner === this && (this.slate._connHoverOwner = null), this._svgViewboxTimeoutId !== null && (clearTimeout(this._svgViewboxTimeoutId), this._svgViewboxTimeoutId = null), this._dragEndTimeoutId !== null && (clearTimeout(this._dragEndTimeoutId), this._dragEndTimeoutId = null), this._previewViewboxTimeoutId !== null && (clearTimeout(this._previewViewboxTimeoutId), this._previewViewboxTimeoutId = null), this.resizeRotate && this.resizeRotate.isEnabled() && this.resizeRotate.disable(), this.connector && this.connector.isActive && this.connector.disable(), this.relationships && (this.relationships.disable(), this.relationships.removeAll()), this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.media?.destroy(), this.svgGroup.remove(), po(this), this.isDragging = !1;
  }
  /** Hide the node visually (sets display:none). */
  hide() {
    this.svgGroup.hide();
  }
  /** Show the node after hide(). */
  show() {
    this.svgGroup.show();
  }
  /**
   * Set the node[s text content. No-op on SVG content nodes.
   *
   * @param text - New text string
   */
  setText(t) {
    if (!this.svgGroup && !this._removed) {
      const n = this.options.text !== t;
      this.options.text = t, n && this.slate.broadcast?.("onNodeTextChanged", { id: this.id, text: t });
      return;
    }
    if (!this.textElement) return;
    const e = this.options.text !== t;
    this.options.text = t, this.renderWrappedText(t), this.centerText(), this.fitHeightToText(), this.svgGroup.node.setAttribute("aria-label", t || "Unnamed node"), e && this.slate.broadcast?.("onNodeTextChanged", { id: this.id, text: t });
  }
  /**
   * Redraw a size-aware outline (a rounded rectangle) at `width` x `height` in
   * the node's pixel space, so its corners keep their radius instead of
   * stretching with the box. A no-op for every other shape.
   */
  redrawSizedOutline(t, e) {
    const n = this.contentPath;
    if (!n || this.nestedSvg) return;
    const o = Ze(
      Ye(this.options.shape, this.options.vectorPath),
      t,
      e
    );
    if (o)
      try {
        n.plot(o.path), this.backgroundRect?.viewbox?.(o.viewBox), delete n.node.__outlineSamples, delete n.node.__outlineLen;
      } catch {
      }
  }
  /**
   * Resize the node to new dimensions. For circles, forces width === height.
   *
   * @param width  - New width
   * @param height - New height
   */
  setSize(t, e) {
    if (this.queueGeometryNotice(), this.options.shape === "circle") {
      const o = Math.min(t, e);
      t = o, e = o;
    }
    if (this.options.width = t, this.options.height = e, this.backgroundRect instanceof Fs)
      this.backgroundRect.size(t, e);
    else if (this.backgroundRect instanceof Hs) {
      const o = Math.min(t, e);
      this.backgroundRect.size(o, o), this.options.width = o, this.options.height = o;
    } else if (this.backgroundRect instanceof $s)
      this.backgroundRect.size(t, e);
    else {
      try {
        this.backgroundRect.size?.(t, e);
      } catch (o) {
        console.warn("NODE_DEBUG: Failed to resize custom shape backgroundRect:", o);
      }
      this.redrawSizedOutline(t, e);
    }
    if (this.nestedSvg) {
      const o = this.backgroundRect.x?.() ?? 0, s = this.backgroundRect.y?.() ?? 0;
      this.nestedSvg.size(t, e).move(o, s);
    }
    if (fc(this), this.resizeTarget)
      try {
        this.resizeTarget.size(t, e);
      } catch {
      }
    this.textElement && this.options.text && this.renderWrappedText(this.options.text), this.centerText(), this._linkBadge && this.updateLinkIndicator(), this.media?.update();
    const n = this._commentBadgeState;
    n && this.setCommentBadge(n.count, n.kind);
  }
  /**
   * Change the node[s background and/or border colors.
   *
   * @param backgroundColor - New fill color (or undefined to keep current)
   * @param borderColor     - New stroke color (or undefined to keep current)
   */
  /**
   * Apply a fill to `el` that may be a solid hex OR a v1-style "colorA-colorB"
   * gradient (slatebox.com stores gradient fills dash-separated). Without this a
   * gradient string was passed straight to SVG fill and rendered black.
   */
  applyShapeFill(t, e) {
    if (this.options.fillGradient && Xi(this, t) || !t?.fill || !e) return;
    const n = String(e).split("-").filter(Boolean);
    if (n.length >= 2)
      try {
        const o = this.svgGroup.gradient("linear", (s) => {
          s.stop(0, n[0]), s.stop(1, n[n.length - 1]);
        });
        t.fill(o);
        return;
      } catch {
      }
    t.fill(n[0] || e);
  }
  setColors(t, e) {
    const n = this.contentPath ?? this.backgroundRect;
    if (t) {
      this.options.backgroundColor = t, this.applyShapeFill(n, t);
      const o = String(this.options.fontColor || "").toLowerCase(), s = [
        "",
        "#fff",
        "#ffffff",
        "#000",
        "#000000",
        "white",
        "black"
      ].includes(o), r = this.options.fontColor || "#000000", a = String(uc(this.options) ?? t);
      if (s && this.textElement && a.startsWith("#") && wn(r, a) < 3) {
        const l = Ee(a);
        this.options.fontColor = l;
        try {
          this.textElement.font({ fill: l });
        } catch {
        }
      }
    }
    e && (this.options.borderColor = e, n.stroke({ color: e })), (t || e) && (this._linkBadge?.node?.hasAttribute?.("data-link-stack") && this.updateLinkIndicator(), this.slate.broadcast?.("onNodeColorChanged", {
      id: this.id,
      color: this.options.backgroundColor,
      borderColor: this.options.borderColor
    }));
  }
  /**
   * Re-apply the border stroke (color / width / style / opacity) from options.
   * The app's border pane sends one { prop, val } at a time, so we repaint the
   * whole stroke from current options each change. borderStyle accepts the app's
   * symbols ('-', '.', '--.') or words ('dashed', 'dotted'); dash lengths scale
   * with the border width. No-op when there's no plain shape stroke (e.g. SVG
   * content / nested path shapes).
   */
  applyBorder() {
    const t = this.contentPath ?? this.backgroundRect;
    if (!t || typeof t.stroke != "function") return;
    const { borderColor: e, borderWidth: n, borderOpacity: o } = this.options, s = { dasharray: this.borderDashArray() };
    e && (s.color = e), n !== void 0 && (s.width = n), o !== void 0 && (s.opacity = o), t.stroke(s);
  }
  /**
   * SVG stroke-dasharray for the current borderStyle, scaled by border width.
   * Accepts the app's symbols ('-', '.', '--.') and words ('dashed', 'dotted').
   * Returns "none" for solid. Shared by createBackground (load path) and
   * applyBorder (edit path) so border style survives a reload.
   */
  borderDashArray() {
    const { borderStyle: t, borderWidth: e } = this.options, n = e || 1, o = {
      "-": [3, 1],
      dashed: [3, 1],
      ".": [1, 1],
      dotted: [1, 1],
      "--.": [8, 3, 1, 3],
      combo: [8, 3, 1, 3]
    };
    return t && o[t] ? o[t].map((s) => s * n).join(",") : "none";
  }
  /** Lock the node, disabling drag and resize/rotate. */
  lock() {
    this.options.isLocked = !0, this.options.allowDrag = !1, this.svgGroup.draggable && this.svgGroup.draggable(!1), this.disableResizeRotate();
  }
  /** Unlock the node, re-enabling drag and resize/rotate. */
  unlock() {
    this.options.isLocked = !1, this.options.allowDrag = !0, this.makeDraggable(), this.enableResizeRotate();
  }
  // Resize/Rotate functionality - managed by Slate
  /** Enable resize and rotate handles. Delegates to the Slate for centralized selection management. */
  enableResizeRotate() {
    console.log(
      "NODE_DEBUG: enableResizeRotate called on",
      this.id,
      "- delegating to Slate"
    ), this.slate.enableNodeResizeRotate(this);
  }
  /** Disable resize and rotate handles. Delegates to the Slate. */
  disableResizeRotate() {
    console.log(
      "NODE_DEBUG: disableResizeRotate called on",
      this.id,
      "- delegating to Slate"
    ), this.slate.disableNodeResizeRotate(this);
  }
  /** Enable resize handles only. */
  enableResize() {
    this.resizeRotate.updateOptions({ resizeEnabled: !0 });
  }
  /** Disable resize handles only. */
  disableResize() {
    this.resizeRotate.updateOptions({ resizeEnabled: !1 });
  }
  /** Enable rotate handle only. */
  enableRotate() {
    this.resizeRotate.updateOptions({ rotateEnabled: !0 });
  }
  /** Disable rotate handle only. */
  disableRotate() {
    this.resizeRotate.updateOptions({ rotateEnabled: !1 });
  }
  isResizeRotateEnabled() {
    return this.resizeRotate.isEnabled();
  }
  /**
   * Set the node[s rotation angle.
   *
   * @param angle - Rotation in degrees (positive = clockwise)
   */
  setRotation(t, e) {
    this.options.rotate || (this.options.rotate = { rotationAngle: 0 });
    const n = this.options.rotate.rotationAngle || 0;
    if (!!e && e > 0 && typeof requestAnimationFrame < "u" && typeof performance < "u" && n !== t) {
      const s = t - n, r = performance.now(), a = () => {
        if (this._destroyed || !this.svgGroup || !this.options.rotate) return;
        const l = Math.min(1, (performance.now() - r) / e), c = l < 0.5 ? 2 * l * l : 1 - Math.pow(-2 * l + 2, 2) / 2;
        this.options.rotate.rotationAngle = n + s * c, this.applyPositionAndRotation(), l < 1 ? requestAnimationFrame(a) : (this.options.rotate.rotationAngle = t, this.applyPositionAndRotation(), this.refreshSelectionDecorations());
      };
      requestAnimationFrame(a);
    } else
      this.options.rotate.rotationAngle = t, this.applyPositionAndRotation(), this.refreshSelectionDecorations();
  }
  /**
   * The selection ring + plug-dots are positioned from the selected shape's
   * axis-aligned box, and their MutationObserver watches the shape elements —
   * but position and rotation live on the PARENT group transform, which those
   * observers never see. Interactive drags refresh via finalizeInteraction; this
   * call covers the non-drag paths (position(), setRotation, collab
   * onNodeRotated, group rotate, SlateOperations, host API) where nothing else
   * re-positions the decorations and they would strand at the old box.
   */
  refreshSelectionDecorations() {
    const t = this.slate;
    !t || this._destroyed || t.selectedNodes?.includes?.(this) && t.queueSelectionDecorationRefresh?.();
  }
  /**
   * Set the group's transform to translate(options.x, options.y) followed by a
   * rotation around the node's visual center. The shape/text are drawn at the
   * group's local origin, so position is a pure translate and rotation must be
   * COMPOSED on top of it — replacing the matrix (as an origin:'center' rotate
   * alone does) would drop the translate and fling the node far off-screen on
   * reload. Single source of truth for the group transform.
   */
  /** Tell the slate this note's place or size changed (for a host bar over the selection). */
  queueGeometryNotice() {
    try {
      this.slate?.nodeGeometryChanged?.(this);
    } catch {
    }
  }
  applyPositionAndRotation(t = !0) {
    if (this.queueGeometryNotice(), !this.svgGroup) return;
    const e = this.options.x || 0, n = this.options.y || 0, o = this.options.width || 0, s = this.options.height || 0, r = this.options.rotate?.rotationAngle || 0;
    if (t && typeof this.svgGroup.node?.removeAttribute == "function" && typeof this.svgGroup.bbox == "function")
      try {
        this.svgGroup.node.removeAttribute("transform");
        const l = this.resizeTarget ?? this.backgroundRect, c = l ? { x: l.x(), y: l.y() } : this.svgGroup.bbox();
        c && (Math.abs(c.x) > 0.01 || Math.abs(c.y) > 0.01) && this.svgGroup.children().forEach((h) => {
          typeof h?.dmove == "function" && h.dmove(-c.x, -c.y);
        });
      } catch (l) {
        console.warn("NODE_DEBUG: child normalization failed:", l);
      }
    try {
      const l = (h) => {
        if (!h?.node?.removeAttribute) return !1;
        const d = typeof h.transform == "function" ? h.transform() : null;
        return d && Math.abs(d.rotate || 0) > 0.01 ? (h.node.removeAttribute("transform"), !0) : !1;
      }, c = l(this.textElement);
      l(this.nestedSvg), c && typeof this.centerText == "function" && this.centerText();
    } catch {
    }
    const a = r ? `translate(${e} ${n}) rotate(${r} ${o / 2} ${s / 2})` : `translate(${e} ${n})`;
    this.svgGroup.node.setAttribute("transform", a);
    try {
      this.svgGroup.fire?.("transform");
    } catch {
    }
    try {
      this.slate._activeLineCog && this.slate.clearLineCog?.();
    } catch {
    }
  }
  /** Rotate the parent once. Text, image fills, custom paths and badges all follow. */
  applyInteractionRotation(t) {
    this.options.rotate = { ...this.options.rotate, rotationAngle: t }, this.applyPositionAndRotation(!1);
  }
  /** Normalize the plugin's local resize offset after its last mouse/touch frame. */
  finalizeInteraction() {
    this.applyPositionAndRotation(), this.textElement && this.centerText(), this.slate?.getSelectedNodes().includes(this) && (this.resizeRotate?.syncOverlay(), this.updateConnectionHandlePositions(), this.showNodeCog());
  }
  /**
   * Get the current rotation angle. Reads from options.rotate first,
   * then falls back to svgGroup transform and backgroundRect transform.
   *
   * @returns Rotation angle in degrees
   */
  getRotation() {
    if (this.options.rotate?.rotationAngle !== void 0 && this.options.rotate.rotationAngle !== 0)
      return this.options.rotate.rotationAngle;
    if (this.svgGroup)
      try {
        const t = this.svgGroup.transform();
        if (t && typeof t.rotate < "u" && t.rotate !== 0)
          return t.rotate;
      } catch (t) {
        console.warn("NODE_DEBUG: Failed to read svgGroup transform for rotation:", t);
      }
    if (this.backgroundRect)
      try {
        const t = this.backgroundRect.transform();
        if (t && typeof t.rotation < "u")
          return t.rotation;
        if (t && typeof t.rotate < "u")
          return t.rotate;
      } catch (t) {
        console.warn("NODE_DEBUG: Failed to read backgroundRect transform for rotation:", t);
      }
    return 0;
  }
  // Connector functionality
  /** Enable the node[s connector so it can form connections to other nodes. */
  enableConnector() {
    this.connector.enable();
  }
  /**
   * Enable connector with interactive features (selectable, draggable lines).
   *
   * @param makeInteractiveCallback - Optional callback after interactive features are set up
   */
  enableConnectorWithInteractive(t) {
    console.log(
      "NODE_DEBUG: enableConnectorWithInteractive called for",
      this.id
    ), this.connector.enable();
    const e = this.svgGroup;
    if (e && typeof e.connectable == "function") {
      if (console.log(
        "NODE_DEBUG: svg.connectable.js detected, setting up interactive features for",
        this.id
      ), t)
        try {
          const n = e.connectable({}, e);
          n && typeof n.makeInteractive == "function" ? (console.log(
            "NODE_DEBUG: makeInteractive method available, enabling connection handles for",
            this.id
          ), this.enableConnectionHandles(), n.makeInteractive(), n.connector && n.connector.remove && n.connector.remove()) : console.log(
            "NODE_DEBUG: makeInteractive method not available for",
            this.id
          );
        } catch (n) {
          console.warn(
            "NODE_DEBUG: Error testing svg.connectable.js makeInteractive:",
            n
          );
        }
    } else
      console.log("NODE_DEBUG: svg.connectable.js not available for", this.id);
  }
  /** Disable the node[s connector and remove all connections. */
  disableConnector() {
    this.connector.disable();
  }
  /**
   * Create a connection line from this node to a target node.
   *
   * @param targetNode - The node to connect to
   * @param connectionOptions - Line color, width, type, etc.
   * @returns The connection object
   *
   * @example
   * ```ts
   * node1.connectTo(node2, { lineColor: '#e94560', lineWidth: 3, type: 'curved' });
   * ```
   */
  connectTo(t, e) {
    return this.connector.connectTo(t, e);
  }
  disconnectFrom(t) {
    return this.connector.disconnectFrom(t);
  }
  disconnectAll() {
    this.connector.disconnectAll();
  }
  /** @returns All connection objects for this node. */
  getConnections() {
    return this.connector.getConnections();
  }
  /**
   * Get a specific connection by target node ID.
   *
   * @param targetNodeId - The target node[s ID
   * @returns The connection object or null if not found
   */
  getConnection(t) {
    return this.connector.getConnection(t);
  }
  isConnectorEnabled() {
    return this.connector.isEnabled();
  }
  calculatePathBounds(t, e, n) {
    const o = t.match(/viewBox=["']([^"']+)["']/);
    if (o) {
      const a = o[1].split(/\s+/).map(Number);
      if (a.length === 4)
        return {
          x: a[0],
          y: a[1],
          width: a[2],
          height: a[3]
        };
    }
    const s = t.match(/width=["']([^"']+)["']/), r = t.match(/height=["']([^"']+)["']/);
    if (s && r) {
      const a = parseInt(s[1]), l = parseInt(r[1]);
      if (!isNaN(a) && !isNaN(l))
        return { x: 0, y: 0, width: a, height: l };
    }
    return { x: 0, y: 0, width: 24, height: 24 };
  }
  // Selection Management
  setupSelectionBehavior() {
    this.svgGroup.on("dblclick", (o) => {
      this.isResizeRotateHandle(o.target) || this.handleDoubleClickEdit();
    });
    let t = null;
    const e = 5;
    this.svgGroup.on("pointerdown", (o) => {
      if (this.isResizeRotateHandle(o.target)) {
        console.log(
          "SELECTION_DEBUG: Clicked on resize/rotate handle, skipping selection logic"
        );
        return;
      }
      const s = this.options.groupId, r = this.slate.getSelectedNodes();
      if (t = {
        x: o.clientX || o.detail?.x || 0,
        y: o.clientY || o.detail?.y || 0,
        g: !!s && r.length > 1 && r.includes(this) && this.slate.getEnteredGroupId() !== s && r.every((a) => a.options.groupId === s)
      }, (o.pointerType === "touch" || o.pointerType === "pen") && typeof window < "u") {
        const a = o.pointerId, l = (c) => {
          if (c.pointerId !== a) return;
          window.removeEventListener("pointerup", l, !0), window.removeEventListener("pointercancel", l, !0);
          const h = c.target;
          c.type === "pointerup" && !(h && this.svgGroup?.node?.contains?.(h)) && n(c);
        };
        window.addEventListener("pointerup", l, !0), window.addEventListener("pointercancel", l, !0);
      }
    }), this.svgGroup.on("pointerup", (o) => n(o));
    const n = (o) => {
      if (this.isResizeRotateHandle(o.target)) {
        console.log(
          "SELECTION_DEBUG: Clicked on resize/rotate handle, skipping selection logic"
        ), t = null;
        return;
      }
      if (t) {
        const s = {
          x: o.clientX || o.detail?.x || 0,
          y: o.clientY || o.detail?.y || 0
        };
        if (Math.sqrt(
          Math.pow(s.x - t.x, 2) + Math.pow(s.y - t.y, 2)
        ) <= e && !(o.button > 0))
          if (console.log(
            "SELECTION_DEBUG: Node clicked (position-based detection)",
            this.id
          ), this.media?.hasMedia() && this.slate.isReadOnly?.())
            this.media.play();
          else if (this.slate.isReadOnly?.() && this.slate.editsWhileViewOnly?.(this))
            this.editor?.startInline?.();
          else if (this.links?.hasLink?.() && (this.slate.isReadOnly?.() || this.followsLinkOnClick(o)))
            this.links.navigate(o);
          else {
            const a = o.ctrlKey || o.metaKey || o.shiftKey, l = o.pointerType === "touch" || o.pointerType === "pen", c = Date.now(), h = c - this._lastClickTime < (l ? 500 : 400);
            !h && !a && t.g ? this.slate.enterGroup(this.options.groupId, this) : this.slate.selectNodes([this], a), h ? (this._lastClickTime = 0, this.handleDoubleClickEdit()) : this._lastClickTime = c;
          }
        t = null;
      }
    };
  }
  /**
   * Whether a plain click on this linked note follows its link in edit mode: the host
   * says so (events.followLinkOnClick), and no modifier key asks to select instead.
   */
  followsLinkOnClick(t) {
    if (t?.shiftKey || t?.metaKey || t?.ctrlKey || t?.altKey || this.editor?.isInlineEditing?.()) return !1;
    const e = this.slate?.options?.events?.followLinkOnClick, n = this.options.link;
    if (typeof e != "function" || !n?.show || !n.data) return !1;
    try {
      return e(this, { ...n }) === !0;
    } catch {
      return !1;
    }
  }
  /**
   * Ask the host application to render its text-editing pane (v1's
   * onTextPaneRequested contract). The callback the host invokes applies
   * the edits via the Editor. No-op for read-only viewers, locked nodes,
   * or when the host registered no handler.
   */
  requestTextPane() {
    const t = this.slate.options.events;
    t?.onTextPaneRequested && (this.slate.isReadOnly?.() || this.slate.isCommentOnly?.() || this.options.isLocked || this.slate.governanceOf?.(this) || this.slate.capabilitiesOf?.(this)?.canEditText !== !1 && t.onTextPaneRequested(this, (e = {}) => {
      this.editor?.set(
        e.text ?? this.options.text ?? "",
        e.fontSize,
        e.fontFamily,
        e.fontColor ?? e.foregroundColor,
        e.textOpacity ?? e.opacity,
        e.textXAlign,
        e.textYAlign
      );
    }));
  }
  /**
   * Double-click behaviour. Miro parity: double-clicking an ordinary text node
   * edits its text inline on the canvas. Comment nodes, SVG-content nodes, locked
   * / read-only nodes have no inline-editable text, so they fall back to the host
   * text pane. The properties drawer stays reachable either way via the selection
   * cog (which opens the same pane), so this doesn't remove drawer access.
   */
  handleDoubleClickEdit() {
    if (this.media?.hasMedia()) {
      this.media.play();
      return;
    }
    const t = this.slate, e = this.options.groupId;
    e && typeof t?.enterGroup == "function" && t.getEnteredGroupId?.() !== e && (t.enterGroup(e, this), !String(this.options.text ?? "").trim() || !this.canEditTextInline()) || t?.capabilitiesOf?.(this).canEditText !== !1 && (!this.options.isComment && !this.nestedSvg && !this.options.isLocked && // A view-only slate opens no editor, except on a note its host lets be written in there (a learner's answer).
    (!this.slate.isReadOnly?.() || t?.editsWhileViewOnly?.(this)) && !this.slate.isCommentOnly?.() && typeof this.editor?.startInline == "function" ? this.editor.startInline() : this.requestTextPane());
  }
  /**
   * Whether this note's text may be edited on the canvas right now. The same rules a
   * double-click follows: comments and artwork have no inline text, and locked notes,
   * read-only or comment-only viewers and disabled slates never open an editor.
   */
  canEditTextInline() {
    const t = this.slate;
    return !this._destroyed && !!this.svgGroup && !this.options.isComment && !this.media?.hasMedia() && // A freehand stroke (operations/ink.ts) is drawing, not a note to type in.
    !this.options.ink && !this.nestedSvg && !this.options.isLocked && t?.options?.enabled !== !1 && (!t?.isReadOnly?.() || !!t?.editsWhileViewOnly?.(this)) && !t?.isCommentOnly?.() && t?.capabilitiesOf?.(this).canEditText !== !1 && typeof this.editor?.startInline == "function";
  }
  /**
   * The person just created `newNode` from one of this note's connectors. Select it
   * and open its editor so the next thing they type is its name; with nothing typed,
   * Escape or clicking away leaves it blank.
   *
   * Only the three creation gestures call this. Notes that arrive any other way (the
   * API, loaded JSON, collaborators, paste, duplicate, undo/redo) never open an editor.
   *
   * @param gesture "plug": a click or tap on a connector. "keyboard": a direction
   *   button activated from the keyboard, so focus must stay on the canvas. "drop": a
   *   connector dragged into open space; the note is under the pointer, so the view
   *   is left where it is.
   */
  beginNamingCreatedNode(t, e) {
    const n = this.slate, o = () => n.announce?.(`Node added: ${t.options.text || "(unnamed)"}`), s = t.canEditTextInline();
    if (!s && e === "plug") return o();
    if (e !== "drop") {
      const c = n.canvas.viewbox(), h = t.resizeTarget;
      let d;
      if (h?.rbox)
        d = h.rbox(n.canvas);
      else {
        const { x: g = 0, y = 0, width: m = 0, height: b = 0 } = t.options;
        d = t.getRotation() ? t.svgGroup.rbox(n.canvas) : { x: g, y, x2: g + m, y2: y + b };
      }
      const u = (g, y, m, b) => {
        const w = Math.min(24, Math.max(0, (b - (y - g)) / 2));
        return y - g > b ? (g + y) / 2 - b / 2 : g - w < m ? g - w : y + w > m + b ? y + w - b : m;
      }, p = u(d.x, d.x2, c.x, c.width), f = u(d.y, d.y2, c.y, c.height);
      (p !== c.x || f !== c.y) && n.pan({ x: p, y: f });
    }
    const r = () => n.selectNodes([t]);
    typeof n.withoutAnnouncements == "function" ? n.withoutAnnouncements(r) : r();
    const a = n.getSelectedNodes?.() ?? [], l = a.length === 1 && a[0] === t;
    if (s && l && t.editor.startInline({
      caret: "end",
      preventScroll: !0,
      returnFocus: e === "keyboard"
    })) {
      n.announce?.("Connected note added. Type its name, then press Enter.");
      return;
    }
    e === "keyboard" && t.svgGroup.node.focus({ preventScroll: !0 }), o();
  }
  // Helper method to identify resize/rotate handles
  isResizeRotateHandle(t) {
    if (!t || !t.classList) return !1;
    const e = [
      "svg-select-point",
      "svg-resize-handle",
      "svg_select_handle",
      "svg_select_handle_rot",
      "svg_select_handle_lt",
      "svg_select_handle_rt",
      "svg_select_handle_rb",
      "svg_select_handle_lb",
      "svg_select_handle_t",
      "svg_select_handle_r",
      "svg_select_handle_b",
      "svg_select_handle_l",
      "svg_select_handle_point"
    ];
    for (const n of e)
      if (t.classList.contains(n))
        return !0;
    return !!(t.getAttribute && (t.getAttribute("data-handle") || t.getAttribute("data-resize") || t.getAttribute("data-rotate")));
  }
  // Selection state management (handled by Slate)
  /** Called by the Slate when this node is selected. */
  onSelected() {
    console.log("SELECTION_DEBUG: Node selected", this.id);
  }
  /**
   * Show the node context toolbar (G1) — a compact strip CENTERED ABOVE the
   * node (legacy parity) with: delete, plug (drag-to-connect), cog (settings).
   * Only shown on single selection (Slate.updateSelectionResizeRotate drives it).
   *
   * Delete and plug are the engine's own. The cog only asks the host to open its
   * note settings (events.onMenuRequested), so it is drawn only when the host
   * supplied that callback: a button that could do nothing is not shown.
   */
  showNodeCog() {
    if (this.options.allowMenu === !1) return;
    this.hideNodeCog();
    const t = this.slate;
    if (t.hostDrawsToolbar?.()) return;
    const e = t.markersContainer || t.canvas;
    if (!e || !this.svgGroup) return;
    let n, o;
    try {
      const m = this.svgGroup.rbox(t.canvas);
      n = m.x + m.width / 2, o = m.y;
    } catch {
      n = (this.options.x || 0) + (this.options.width || 0) / 2, o = this.options.y || 0;
    }
    const s = 15, r = 6, a = "#5b6472", l = t.capabilitiesOf?.(this), c = !!t.governanceOf?.(this);
    if (c && l?.canDelete === !1) return;
    const h = [];
    if (l?.canDelete !== !1 && t.mayDelete?.(this) !== !1 && h.push({ key: "delete", color: "#e5484d", onClick: () => this.slate.removeNode(this.id) }), l?.canConnect !== !1 && h.push({ key: "plug", color: a, onPress: (m) => this.startConnectDrag(m) }), !c && typeof t.options?.events?.onMenuRequested == "function" && h.push({ key: "cog", color: a, onClick: () => this.menu?.open?.() }), !h.length) return;
    const d = h.length, u = s * 2 + r, p = d * (s * 2) + (d - 1) * r, f = n - p / 2 + s, g = o - (s + 28 + 36), y = e.group().addClass("node-cog").addClass("node-toolbar");
    y.rect(p + 14, s * 2 + 10).radius((s * 2 + 10) / 2).center(n, g).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 }), h.forEach((m, b) => {
      const w = f + b * u, x = y.group().addClass(`node-tool-${m.key}`);
      x.circle(s * 2).center(w, g).fill("#ffffff").attr("fill-opacity", 1e-3), At.drawToolIcon(x, m.key, w, g, m.color), x.attr("pointer-events", "all");
      try {
        x.node.style.cursor = "pointer";
      } catch {
      }
      x.on("mousedown", (v) => {
        v.stopPropagation?.(), m.onPress && m.onPress(v);
      }), x.on("click", (v) => {
        v.stopPropagation?.(), m.onClick?.();
      });
    }), y.attr("pointer-events", "all"), this._nodeCog = y;
    try {
      t.markersContainer?.front?.();
    } catch {
    }
  }
  /** Draw a crisp monochrome line-icon (delete/plug/cog) centered at (cx,cy). */
  static drawToolIcon(t, e, n, o, s) {
    const r = { color: s, width: 1.6, linecap: "round", linejoin: "round" };
    e === "delete" ? (t.line(n - 6, o - 5, n + 6, o - 5).stroke(r), t.line(n - 2.5, o - 5, n - 2, o - 7.5).stroke(r), t.line(n + 2.5, o - 5, n + 2, o - 7.5).stroke(r), t.line(n - 2, o - 7.5, n + 2, o - 7.5).stroke(r), t.path(`M ${n - 4.5} ${o - 4} L ${n - 3.8} ${o + 6.5} L ${n + 3.8} ${o + 6.5} L ${n + 4.5} ${o - 4}`).fill("none").stroke(r), t.line(n - 1.3, o - 2, n - 1.3, o + 4).stroke({ color: s, width: 1.1, linecap: "round" }), t.line(n + 1.3, o - 2, n + 1.3, o + 4).stroke({ color: s, width: 1.1, linecap: "round" })) : e === "plug" ? (t.line(n - 4, o + 4, n + 4, o - 4).stroke(r), t.circle(4.4).center(n - 4.5, o + 4.5).fill(s), t.circle(4.4).center(n + 4.5, o - 4.5).fill("#ffffff").stroke(r)) : t.text("⚙").font({ size: 17, anchor: "middle", family: "sans-serif" }).fill(s).center(n, o).attr("dy", "0.05em");
  }
  hideNodeCog() {
    if (this._nodeCog) {
      try {
        this._nodeCog.remove();
      } catch {
      }
      this._nodeCog = void 0;
    }
  }
  /**
   * Plug drag-to-connect (G3): press the plug and drag — a dashed rubber-band
   * line follows the pointer from this node; dropping on another node creates an
   * association (connector) to it. Dropping on empty canvas does nothing.
   */
  startConnectDrag(t) {
    const e = this.slate, n = e.canvas;
    if (!n || e.capabilitiesOf?.(this).canConnect === !1 || this._connectDragging) return;
    this._connectDragging = !0;
    const o = e.markersContainer || n;
    let s, r;
    try {
      const b = this.svgGroup.rbox(n);
      s = b.cx, r = b.cy;
    } catch {
      s = (this.options.x || 0) + (this.options.width || 0) / 2, r = (this.options.y || 0) + (this.options.height || 0) / 2;
    }
    const a = o.path(`M ${s} ${r} L ${s} ${r}`).fill("none").stroke({ color: "#007cff", width: 2, dasharray: "6,4", linecap: "round" }).addClass("connect-drag-line");
    a.attr("pointer-events", "none");
    let l = null;
    try {
      l = o.marker(7, 7, (b) => {
        b.path("M0,0 L7,3.5 L0,7 z").fill("#007cff").attr("pointer-events", "none");
      }), l.ref(6, 3.5), l.attr("pointer-events", "none"), a.marker("end", l);
    } catch {
    }
    try {
      e.markersContainer?.front?.();
    } catch {
    }
    const c = (b, w, x, v) => {
      const A = Math.hypot(b, w);
      if (A > 1e-4) return [b / A, w / A];
      const S = Math.hypot(x, v) || 1;
      return [x / S, v / S];
    }, h = (b, w, x) => {
      const v = (b.x || 0) + (b.width || 0) / 2, A = (b.y || 0) + (b.height || 0) / 2, S = w - v, C = x - A;
      if (Math.abs(S) < 1e-3 && Math.abs(C) < 1e-3) return { x: v, y: A };
      const T = S !== 0 ? (b.width || 0) / 2 / Math.abs(S) : 1 / 0, _ = C !== 0 ? (b.height || 0) / 2 / Math.abs(C) : 1 / 0, k = Math.min(T, _);
      return { x: v + S * k, y: A + C * k };
    };
    let d = null;
    const u = () => {
      if (d) {
        try {
          d._preHiStroke !== void 0 && d.node.backgroundRect?.attr?.("stroke", d._preHiStroke), d.node.backgroundRect?.attr?.({
            "stroke-dasharray": null,
            "stroke-opacity": null
          });
        } catch {
        }
        d = null;
      }
    }, p = (b, w) => {
      try {
        return n.point(b, w);
      } catch {
        return { x: s, y: r };
      }
    }, f = (b, w) => {
      let x;
      try {
        x = a.node.style.display, a.node.style.display = "none";
      } catch {
      }
      const v = document.elementFromPoint(b, w);
      try {
        x !== void 0 && (a.node.style.display = x);
      } catch {
      }
      const S = v?.closest?.("[data-node-id]")?.getAttribute?.("data-node-id");
      if (S && S !== this.id) return e.nodes?.one?.(S) || null;
      try {
        const C = e.nodes?.allNodes || [];
        for (const T of C) {
          if (!T || T.id === this.id) continue;
          const _ = document.querySelector(`#slateCanvas [data-node-id="${T.id}"]`)?.getBoundingClientRect?.(), k = 14;
          if (_ && b >= _.left - k && b <= _.right + k && w >= _.top - k && w <= _.bottom + k)
            return T;
        }
      } catch {
      }
      return null;
    }, g = (b) => !!b && e.capabilitiesOf?.(b).canConnect === !1, y = (b) => {
      if (t.pointerId != null && b.pointerId !== t.pointerId) return;
      const w = p(b.clientX, b.clientY), x = f(b.clientX, b.clientY), v = g(x) ? null : x;
      if (v && v.options) {
        const A = v.options, S = (A.x || 0) + (A.width || 0) / 2, C = (A.y || 0) + (A.height || 0) / 2, T = (j, Q, W, at) => {
          try {
            const gt = j && j.svgGroup;
            if (gt) {
              const K = wt(gt, [W, at]);
              if (K && isFinite(K[0]) && isFinite(K[1]))
                return { x: K[0], y: K[1] };
            }
          } catch {
          }
          return h(Q, W, at);
        }, _ = T(v, A, s, r), k = T(this, this.options, S, C), N = _.x - k.x, O = _.y - k.y, P = Math.hypot(N, O) || 1, E = c(k.x - s, k.y - r, N, O), M = c(_.x - S, _.y - C, -N, -O), R = Math.max(30, Math.min(P * 0.45, 90)), z = k.x + E[0] * R, L = k.y + E[1] * R, U = _.x + M[0] * R, F = _.y + M[1] * R;
        a.plot(
          `M ${k.x} ${k.y} C ${z} ${L} ${U} ${F} ${_.x} ${_.y}`
        );
      } else
        a.plot(`M ${s} ${r} L ${w.x} ${w.y}`);
      if (v !== (d?.node || null) && (u(), v && v.backgroundRect)) {
        const A = v.backgroundRect;
        d = { node: v, _preHiStroke: A.attr("stroke") };
        try {
          A.attr({ stroke: "#007cff", "stroke-dasharray": "8,4", "stroke-opacity": 0.9 });
        } catch {
        }
      }
    }, m = (b) => {
      if (t.pointerId != null && b.pointerId !== t.pointerId) return;
      window.removeEventListener("pointercancel", m, !0), window.removeEventListener("pointermove", y, !0), window.removeEventListener("pointerup", m, !0), this._connectDragging = !1;
      try {
        a.remove(), l?.remove?.(), n.node.querySelectorAll(
          ".connect-drag-line"
        ).forEach((v) => v.remove());
      } catch {
      }
      if (u(), b.type === "pointercancel") return;
      const w = f(b.clientX, b.clientY);
      if (!g(w)) {
        if (w && w.id !== this.id)
          try {
            let x;
            try {
              const v = p(b.clientX, b.clientY), A = w.options || {}, S = ie(
                { x: A.x || 0, y: A.y || 0, width: A.width || 1, height: A.height || 1, rotation: A.rotate?.rotationAngle || 0 },
                v
              ), C = we(S.x, S.y);
              C && (x = { targetAnchor: C });
            } catch {
            }
            this.relationships.addAssociation(w, x);
          } catch {
          }
        else if (!w)
          try {
            const x = p(b.clientX, b.clientY), v = this.options, A = 16, S = x.x >= (v.x || 0) - A && x.x <= (v.x || 0) + (v.width || 0) + A && x.y >= (v.y || 0) - A && x.y <= (v.y || 0) + (v.height || 0) + A;
            if (!e.isReadOnly?.() && !S) {
              const _ = e.addNode({
                x: Math.round(x.x - 60),
                y: Math.round(x.y - 35),
                width: 120,
                height: 70,
                text: ""
              });
              if (_) {
                _.announcedByCreator = !0;
                const k = () => {
                  try {
                    this.relationships.addAssociation(_);
                  } catch {
                  }
                  try {
                    e.nodes?.one?.(_.id) === _ && this.beginNamingCreatedNode(_, "drop");
                  } catch {
                  }
                };
                _.ready?.then ? _.ready.then(k) : k();
              }
            }
          } catch {
          }
      }
    };
    window.addEventListener("pointermove", y, !0), window.addEventListener("pointerup", m, !0), window.addEventListener("pointercancel", m, !0);
  }
  /** Called by the Slate when this node is deselected. */
  onDeselected() {
    console.log("SELECTION_DEBUG: Node deselected", this.id);
  }
  /**
   * A member of a group shows its plugs only once its group is entered (a closed group moves as one). A note left
   * alone in its group (the rest deleted) is selected on its own, so it keeps them.
   */
  canUseConnectionHandles() {
    const t = this.options.groupId;
    return (!t || this.slate.getEnteredGroupId() === t || this.slate.getGroupMembers(t).length < 2) && this.slate.options.enabled !== !1 && !this.slate.isReadOnly() && !this.slate.isCommentOnly() && !this.options.isLocked && this.slate.capabilitiesOf?.(this).canConnect !== !1;
  }
  /** The plugs live outside the node group so their geometry does not affect the note. */
  focusFirstConnectionHandle() {
    return !this._connHandlesPinned || !this.connectionHandlesVisible || !this.canUseConnectionHandles() ? !1 : (this.connectionHandles.top?.node.focus(), !0);
  }
  // Connection Handles for New Node Creation
  createConnectionHandles() {
    if (this.connectionHandles.container) {
      console.log(
        "CONNECTION_HANDLES_DEBUG: Handles already exist for",
        this.id
      );
      return;
    }
    console.log(
      "CONNECTION_HANDLES_DEBUG: Creating connection handles for",
      this.id
    ), this.connectionHandles.container = this.slate.canvas.group(), this.connectionHandles.container.on(
      "mouseenter",
      () => this.revealConnHandlesOnHover(!0)
    ), this.connectionHandles.container.on(
      "mouseleave",
      () => this.scheduleConnHandlesHide()
    );
    const t = this.connectionHandles.container.attr("tabindex", -1);
    t.on("focusin", () => {
      for (const e of Ot) this.connectionHandles[e]?.attr("tabindex", 0);
    }), t.on("focusout", (e) => {
      if (!t.node.contains(e.relatedTarget))
        for (const n of Ot) this.connectionHandles[n]?.attr("tabindex", -1);
    }), Ao().catch(() => {
    }), Ot.forEach((e) => {
      const n = this.connectionHandles.container;
      if (!n) return;
      const o = n.circle(0).attr({ "fill-opacity": 0 }).addClass("connection-handle-hit"), s = n.circle(0).fill("#007cff").stroke("#ffffff").attr({ role: "button", tabindex: -1, "aria-label": Fc[e] }).addClass(`connection-handle connection-handle-${e}`);
      this.connectionHandles[e] = s, s.on("keydown", (r) => {
        if (r.key === "Tab" && r.shiftKey && e === "top") {
          r.preventDefault(), this.svgGroup.node.focus();
          return;
        }
        if (r.key === "Tab" && !r.shiftKey && e === "left") {
          if (this.resizeRotate?.focusKnob()) {
            r.preventDefault();
            return;
          }
          this.svgGroup.node.focus();
          return;
        }
        if (r.key === "Escape") {
          this.svgGroup.node.focus();
          return;
        }
        r.key !== "Enter" && r.key !== " " || (r.preventDefault(), r.stopPropagation(), !(r.repeat || !this._connHandlesPinned || !this.canUseConnectionHandles()) && this.createConnectedNode(e, !0));
      });
      for (const r of [o, s])
        r.node.style.cursor = "pointer", r.on("mouseenter", () => this.showConnectionPreview(e)), r.on("mouseleave", (a) => {
          a.relatedTarget !== o.node && a.relatedTarget !== s.node && this.hideConnectionPreview();
        }), r.on("click", (a) => {
          a.stopPropagation(), !(this.draggedPlug === s || !this.canUseConnectionHandles()) && this.createConnectedNode(e, a.detail === 0 && this._connHandlesPinned);
        }), r.node.style.touchAction = "none", r.on("pointerdown", (a) => {
          this.beginPlugGesture(a, s, a.pointerType === "touch" ? () => this.createConnectedNode(e) : void 0);
        });
    }), this.connectionHandles.container && this.connectionHandles.container.hide(), this.updateConnectionHandlePositions();
  }
  /** A touch on empty canvas can start at most 14 displayed CSS pixels from a selected plug. */
  beginNearbyTouchConnection(t) {
    if (!this.connectionHandlesVisible || !this.canUseConnectionHandles()) return !1;
    let e, n = 14;
    for (const r of Ot) {
      const a = this.connectionHandles[r];
      if (!a) continue;
      const l = a.node.getBoundingClientRect(), c = Math.hypot(t.clientX - l.left - l.width / 2, t.clientY - l.top - l.height / 2);
      l.width && c <= n && (e = { direction: r, handle: a }, n = c);
    }
    if (!e) return !1;
    const { direction: o, handle: s } = e;
    return this.beginPlugGesture(t, s, () => this.createConnectedNode(o)), !0;
  }
  beginPlugGesture(t, e, n) {
    if (this.slate.isReadOnly()) return;
    t.stopPropagation(), this.draggedPlug = void 0;
    const o = this.slate.canvas.node, s = (h) => h.preventDefault();
    n && o.addEventListener("touchstart", s, { capture: !0, passive: !1, once: !0 });
    const r = () => {
      o.removeEventListener("touchstart", s, !0), window.removeEventListener("pointermove", c, !0), window.removeEventListener("pointerup", l, !0), window.removeEventListener("pointercancel", a, !0);
    }, a = (h) => {
      h.pointerId === t.pointerId && r();
    }, l = (h) => {
      h.pointerId === t.pointerId && (r(), n?.());
    }, c = (h) => {
      h.pointerId !== t.pointerId || Math.hypot(h.clientX - t.clientX, h.clientY - t.clientY) <= 5 || (r(), this.draggedPlug = e, this.startConnectDrag(t));
    };
    window.addEventListener("pointermove", c, !0), window.addEventListener("pointerup", l, !0), window.addEventListener("pointercancel", a, !0);
  }
  /**
   * Places the plug dots: 9 px dots on 18 px hit circles, 12 px out from the middle of each edge. A coarse
   * pointer has no hover: its dots show on a selected note, where a touch up to 14 px from one takes it
   * (beginNearbyTouchConnection), so its hit circle is the dot itself. Every size is in screen pixels, so a dot looks the same at every zoom (as the rotate
   * knob does, RotateKnob.ts); the slate calls this again when the view zooms (Slate.frameViewChanged).
   */
  updateConnectionHandlePositions() {
    const t = this.connectionHandles.container;
    if (!t || !this.connectionHandlesVisible) return;
    const e = this.resizeTarget ?? this.backgroundRect;
    if (!e?.root?.()) return;
    const { x: n, y: o, width: s, height: r } = e.bbox(), { matrix: a, cx: l, cy: c } = this.restingGeometry(e), h = 1 / (t.node.getScreenCTM?.()?.a || 1), d = (globalThis.matchMedia?.("(pointer: coarse)")?.matches ? 4.5 : 9) * h, u = { top: [n + s / 2, o], right: [n + s, o + r / 2], bottom: [n + s / 2, o + r], left: [n, o + r / 2] };
    for (const p of Ot) {
      const f = this.connectionHandles[p];
      if (!f) continue;
      const [g, y] = u[p], m = g * a.a + y * a.c + a.e, b = g * a.b + y * a.d + a.f, w = 12 * h / (Math.hypot(m - l, b - c) || 1), x = m + (m - l) * w, v = b + (b - c) * w;
      f.radius(4.5 * h).center(x, v).attr("stroke-width", 1.5 * h), f.prev()?.radius(d).center(x, v);
    }
  }
  /**
   * Miro-style: reveal the plug-circles when the node is hovered (not just when
   * selected), so you can drag-to-connect without selecting first. A hide
   * debounce bridges the small gap between the node edge and the offset circles;
   * selection pins them (`_connHandlesPinned`); a connect-drag keeps them alive.
   */
  wireConnectionHandleHover() {
    this.svgGroup && (this.svgGroup.on("mouseenter", () => {
      this.slate._hoverNode = this, this.revealConnHandlesOnHover();
    }), this.svgGroup.on("mouseleave", () => this.scheduleConnHandlesHide()));
  }
  /**
   * One note at a time shows its plug-circles on hover: the slate remembers the
   * note that has them (`_connHoverOwner`). Entering another note hides the last
   * one's at once, unless selection pins them or a connect-drag holds them, so
   * moving across stacked or grouped notes (a card's rows, a frame and its
   * members) never leaves several notes' circles on screen together.
   */
  revealConnHandlesOnHover(t = !1) {
    if (!this.canUseConnectionHandles()) return;
    const e = this.slate, n = e?._connHoverOwner;
    t && n !== this || this.isDragging || (n && n !== this && n.releaseConnHover(), e && (e._connHoverOwner = this), this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), this.connectionHandlesVisible || this.showConnectionHandles());
  }
  /**
   * Another note took the hover: hide these circles now (no debounce), unless
   * selection pins them or a connect-drag from them is under way.
   */
  releaseConnHover() {
    const t = this.slate;
    t?._connHoverOwner === this && (t._connHoverOwner = null), this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), !(this._connHandlesPinned || this._connectDragging) && this.connectionHandlesVisible && this.hideConnectionHandles();
  }
  scheduleConnHandlesHide() {
    this._connHandlesPinned || (this._connHandleHideTimer && clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = setTimeout(() => {
      if (this._connHandleHideTimer = null, this._connHandlesPinned || this._connectDragging) return;
      const t = this.slate;
      t?._connHoverOwner === this && (t._connHoverOwner = null), this.hideConnectionHandles();
    }, 220));
  }
  /**
   * Put resize/rotate away and hide the drag-to-connect plug handles for the
   * rest of a drag that has begun to move. The handles live in a global canvas
   * group (not this node's group), so they don't follow the node while it moves,
   * leaving "ghost" dots behind at the old position. Force-hide past the
   * selection pin; drag-end re-anchors them.
   */
  hideHandlesForDrag() {
    this._handlesHiddenForDrag || (this._handlesHiddenForDrag = !0, this.slate.frameGestureStart?.("drag"), this.slate.disableNodeResizeRotate(this), this.hideConnectionHandles(), this.slate.getSelectedNodes?.().forEach((t) => {
      t !== this && t.hideConnectionHandles?.();
    }));
  }
  showConnectionHandles() {
    this._removed || (this.connectionHandles.container || this.createConnectionHandles(), console.log(
      "CONNECTION_HANDLES_DEBUG: Showing connection handles for",
      this.id
    ), this.connectionHandlesVisible = !0, this.connectionHandles.container?.attr("aria-hidden", !this._connHandlesPinned), this.connectionHandles.container && this.connectionHandles.container.show(), this.updateConnectionHandlePositions());
  }
  hideConnectionHandles() {
    this.connectionHandles.container && (console.log(
      "CONNECTION_HANDLES_DEBUG: Hiding connection handles for",
      this.id
    ), this.connectionHandlesVisible = !1, this.connectionHandles.container && this.connectionHandles.container.hide(), this.hideConnectionPreview());
  }
  /**
   * The note's box at rest, in canvas coordinates: the matrix from `geo`'s own
   * units to the canvas, and the box's centre. A running or finished node
   * animation moves the drawn shape (a rectangle note is animated directly), so
   * the plug dots, the sibling preview and the sibling are placed from the
   * resting matrix (core/Animations.ts restingScreenCTM), never the frame.
   */
  restingGeometry(t) {
    const e = t.bbox(), n = t.root().screenCTM();
    let o;
    const s = yr(t.node);
    if (s) {
      const l = new oe(s);
      o = n.inverseO().multiplyO(l);
    } else
      o = n.inverseO().multiplyO(t.screenCTM());
    const r = e.x + e.width / 2, a = e.y + e.height / 2;
    return { matrix: o, cx: r * o.a + a * o.c + o.e, cy: r * o.b + a * o.d + o.f };
  }
  /** The ghost for a hovered plug dot: drawn by plugPreview.ts, at once once it is here, else when it arrives. */
  showConnectionPreview(t) {
    if (this._previewWanted = t, on) return on.showPlugPreview(this, t);
    Ao().then((e) => this._previewWanted === t && e.showPlugPreview(this, t), () => {
    });
  }
  hideConnectionPreview() {
    this._previewWanted = void 0, this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview = void 0);
  }
  /** Show connection handles (4 blue dots) on this node for creating connected siblings. */
  enableConnectionHandles() {
    this.canUseConnectionHandles() && (console.log(
      "CONNECTION_HANDLES_DEBUG: enableConnectionHandles called for",
      this.id
    ), this._connHandlesPinned = !0, this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), !(this.isDragging && this._handlesHiddenForDrag) && this.showConnectionHandles());
  }
  /** Hide connection handles on this node. */
  disableConnectionHandles() {
    console.log(
      "CONNECTION_HANDLES_DEBUG: disableConnectionHandles called for",
      this.id
    ), this._connHandlesPinned = !1, this.hideConnectionHandles();
  }
  isConnectionHandlesEnabled() {
    return this.connectionHandlesVisible;
  }
  getNodeEdgePoint(t, e) {
    const n = t.x + t.width / 2, o = t.y + t.height / 2;
    switch (e) {
      case "top":
        return { x: n, y: t.y };
      case "right":
        return { x: t.x + t.width, y: o };
      case "bottom":
        return { x: n, y: t.y + t.height };
      case "left":
        return { x: t.x, y: o };
    }
  }
  /** @param focusChild the gesture came from the keyboard (or assistive technology) */
  createConnectedNode(t, e = !1) {
    console.log(
      "CONNECTION_HANDLES_DEBUG: Creating connected node in direction",
      t,
      "from",
      this.id
    );
    try {
      const n = this.options.width, o = this.options.height, s = 75, r = this.getRotation(), a = r * Math.PI / 180;
      let l = 0, c = 0;
      switch (t) {
        case "top":
          l = 0, c = -1;
          break;
        case "right":
          l = 1, c = 0;
          break;
        case "bottom":
          l = 0, c = 1;
          break;
        case "left":
          l = -1, c = 0;
          break;
      }
      const h = l * Math.cos(a) - c * Math.sin(a), d = l * Math.sin(a) + c * Math.cos(a), u = this.resizeTarget ?? this.backgroundRect, { matrix: p, cx: f, cy: g } = this.restingGeometry(u), y = u.bbox(), m = y.x + y.width / 2, b = y.y + y.height / 2;
      let w, x;
      switch (t) {
        case "top":
          w = m, x = y.y;
          break;
        case "right":
          w = y.x + y.width, x = b;
          break;
        case "bottom":
          w = m, x = y.y + y.height;
          break;
        case "left":
          w = y.x, x = b;
          break;
      }
      const v = ([R, z], { a: L, b: U, c: F, d: j, e: Q, f: W }) => [R * L + z * F + Q, R * U + z * j + W], [A, S] = v([w, x], p), C = Math.sqrt(
        Math.pow(A - f, 2) + Math.pow(S - g, 2)
      ), T = C, _ = C + s + T, k = f + h * _, N = g + d * _, O = k - n / 2, P = N - o / 2, E = this.cloneNodeOptions(O, P, r), M = this.slate.addNode(E);
      if (!M) {
        console.error("CONNECTION_HANDLES_DEBUG: Failed to create new node");
        return;
      }
      console.log(
        "CONNECTION_HANDLES_DEBUG: Created new node",
        M.id,
        "at",
        O,
        P
      ), this.hideConnectionPreview(), M.announcedByCreator = !0, M.ready.then(() => {
        this._destroyed || this.slate.getNode(this.id) !== this || this.slate.getNode(M.id) !== M || (this.connectToNode(M), this.canUseConnectionHandles() ? this.beginNamingCreatedNode(M, e ? "keyboard" : "plug") : this.slate.announce(`Node added: ${M.options.text || "(unnamed)"}`));
      }).catch((R) => console.error("Could not connect the new note", R));
    } catch (n) {
      console.error(
        "CONNECTION_HANDLES_DEBUG: Error creating connected node:",
        n
      );
    }
  }
  cloneNodeOptions(t, e, n) {
    const o = "node_" + Math.random().toString(36).substr(2, 9);
    return {
      ...this.options,
      id: o,
      x: t,
      y: e,
      text: "",
      // Inherit the source node's rotation angle so the new node MATCHES the drag preview,
      // but give it its OWN independent rotate object — a fresh object, NOT the shared
      // reference the `...this.options` spread would leave. That shared reference was the
      // bug: rotating the source LATER also rotated the new node (both pointed at the same
      // object, applied on the new node's next drag). A fresh copy makes each node rotate
      // independently from then on.
      rotate: {
        rotationAngle: (n !== void 0 ? n : this.options.rotate?.rotationAngle) || 0
      }
    };
  }
  connectToNode(t) {
    if (this.relationships) {
      if (this.relationships.getAssociation?.(t.id))
        return;
      this.relationships.addAssociation(t);
      return;
    }
    if (!this.connector) {
      console.warn(
        "CONNECTION_HANDLES_DEBUG: Connector not initialized for",
        this.id
      );
      return;
    }
    this.connector.isEnabled() || this.connector.enable(), this.connector.connectTo(t);
  }
};
At.CLICK_SLOP = 0.5;
let pe = At;
function Wc(i, t) {
  if (!i) return !1;
  const e = (n) => n ? `${n.x},${n.y}` : "";
  return i.childId === t.childId && e(i.targetPoint) === e(t.targetPoint);
}
class Yc {
  constructor(t) {
    this.nodes = /* @__PURE__ */ new Map(), this.unbuilt = /* @__PURE__ */ new Set(), this.slate = t;
  }
  add(t = {}) {
    if (t.id || (t.id = this.generateId()), this.nodes.has(t.id))
      return console.warn(`Node with id "${t.id}" already exists`), this.nodes.get(t.id);
    const e = new pe(t, this.slate);
    this.nodes.set(e.id, e);
    const n = e.ready, o = () => {
      this.nodes.get(e.id) === e && this.slate.nodeAdded?.(e);
    };
    if (n && typeof n.then == "function") {
      this.unbuilt.add(n);
      const s = () => {
        this.unbuilt.delete(n);
      };
      n.then(s, s), n.then(o, () => {
      });
    } else
      o();
    return e;
  }
  /** The notes still being drawn, as promises that settle when each is ready. */
  building() {
    return Array.from(this.unbuilt);
  }
  /** Give up on notes that never finished drawing (see Slate.whenBuilt). */
  stopWaitingFor(t) {
    t.forEach((e) => this.unbuilt.delete(e));
  }
  remove(t) {
    const e = this.nodes.get(t);
    if (e) {
      try {
        e.relationships?.removeAll?.();
      } catch {
      }
      this.allNodes.forEach((o) => {
        if (o.id !== t)
          try {
            const s = o.relationships;
            ((s?.getAssociations?.() || []).some((a) => a.childId === t) || s?.getAssociation?.(t)) && s.removeAssociation(t);
          } catch {
          }
      });
      const n = this.slate;
      return n?.getSelectedNodes?.()?.includes?.(e) && n.deselectNode?.(e), e.remove(), this.nodes.delete(t), !0;
    }
    return !1;
  }
  one(t) {
    return this.nodes.get(t);
  }
  get allNodes() {
    return Array.from(this.nodes.values());
  }
  /**
   * Move a note to the front (the end of the list, drawn last) or the back
   * (the start). The list is the order notes are saved and loaded in, so a
   * reload keeps the z-order a person or an agent chose.
   */
  reorder(t, e) {
    const n = this.nodes.get(t);
    if (n) {
      if (this.nodes.delete(t), e === "front") {
        this.nodes.set(t, n);
        return;
      }
      this.nodes = new Map([[t, n], ...this.nodes]);
    }
  }
  /**
   * Put the list in `order` (note ids, back first) without touching the drawing; a note it does not
   * name keeps its place after the ones it names. Used to keep frames behind what they hold
   * (Slate.keepFramesBehind), which puts the drawing right itself.
   */
  setOrder(t) {
    const e = t.filter((o, s) => this.nodes.has(o) && t.indexOf(o) === s), n = Array.from(this.nodes.keys()).filter((o) => !e.includes(o));
    this.nodes = new Map([...e, ...n].map((o) => [o, this.nodes.get(o)]));
  }
  /**
   * Take a z-order result from the room: the notes `order` names go, in that
   * order, into the places those notes hold now; a note it does not name (one
   * added after the order was sent) keeps its place. Then the drawing follows
   * the list, the last note on top.
   */
  applyOrder(t) {
    const e = Array.from(this.nodes.keys()), n = t.filter((a, l) => this.nodes.has(a) && t.indexOf(a) === l), o = new Set(n);
    let s = 0;
    const r = e.map((a) => o.has(a) ? n[s++] : a);
    this.nodes = new Map(r.map((a) => [a, this.nodes.get(a)])), this.nodes.forEach((a) => a.svgGroup?.front?.()), this.slate?.keepFramesBehind?.(), this.slate?.keepLinesUnderNotes?.();
  }
  /**
   * Take every note off the slate (a whole-slate replace: load, undo/redo, a style worn,
   * switched, removed or reverted, a replace from the room; or the slate going away). Each note
   * leaves as remove() lets one go, less the per-line bookkeeping (every note is going): its lines
   * are taken down with everything they drew outside the note, the end handles and arrowheads in
   * the slate's shared markers layer too (removing the note's group alone left those behind, one
   * more set of orphan end dots per replace), and a selected note puts its outline, plug and cog
   * away, so none stays round empty canvas (it leaves the selection itself when the replace is
   * told, notifyNotesReplaced). Nothing is broadcast or recorded: the replace is the change.
   */
  clear() {
    const t = this.slate, e = this.allNodes;
    e.length && t?.clearLineCog?.(), e.forEach((n) => {
      try {
        t?.getSelectedNodes?.()?.includes?.(n) && t.putAwaySelectionUi?.(n);
      } catch {
      }
      try {
        n.connector?.disconnectAll?.();
      } catch {
      }
      n.remove();
    }), this.nodes.clear();
  }
  /** Destroy the nodes manager, clearing all nodes */
  destroy() {
    this.clear(), this.slate = null;
  }
  /**
   * Move nodes from a collab package. Accepts BOTH shapes:
   *  - v2: `data.nodes: [{id, x, y}]`
   *  - v1: `data.nodeOptions: [{id, xPos, yPos, groupId, isLocked}]`
   *    (drag, arrangement, grouping, and group-lock broadcasts)
   */
  moveNodes(t, e = {}) {
    const n = t?.data ?? t ?? {}, o = e.animate === !1 || n.dur === 0 ? 0 : n.dur ?? 400, s = [];
    Array.isArray(n.nodes) && n.nodes.forEach(
      (r) => s.push({
        id: r.id,
        x: r.x,
        y: r.y,
        groupId: r.groupId,
        hasGroupId: Object.prototype.hasOwnProperty.call(r, "groupId"),
        isLocked: r.isLocked
      })
    ), Array.isArray(n.nodeOptions) && n.nodeOptions.forEach(
      (r) => s.push({
        id: r.id,
        x: r.xPos ?? r.x,
        y: r.yPos ?? r.y,
        groupId: r.groupId,
        hasGroupId: Object.prototype.hasOwnProperty.call(r, "groupId"),
        isLocked: r.isLocked
      })
    ), s.forEach((r) => {
      const a = this.one(r.id);
      a && (typeof r.x == "number" && typeof r.y == "number" && a.position(r.x, r.y, void 0, void 0, o), r.hasGroupId && (a.options.groupId = r.groupId || void 0), r.isLocked === !0 && !a.options.isLocked ? a.lock() : r.isLocked === !1 && a.options.isLocked && a.unlock());
    });
  }
  /** Create an association from a collab package: `{parentId, childId, ...opts}` */
  addRelationship(t, e = !1) {
    const { parentId: n, childId: o, targetPoint: s } = t || {}, r = n ? this.one(n) : void 0;
    if (!r) {
      console.warn("NODESMANAGER_DEBUG: addRelationship missing parent", n);
      return;
    }
    const a = [r].filter((h) => !h.relationships && h.ready);
    if (a.length && !e) {
      Promise.all(a.map((h) => h.ready)).then(() => this.addRelationship(t, !0)).catch((h) => console.warn("NODESMANAGER_DEBUG: addRelationship after ready failed", h));
      return;
    }
    const l = t.id;
    if (l) {
      const h = this.allNodes.find((d) => d.relationships?.hasAssociationId?.(l));
      if (h) {
        const d = h.relationships.getAssociations?.().find((u) => u.id === l);
        if (h === r && Wc(d, t)) return;
        h.relationships.removeAssociation(l);
      }
    } else if (r.relationships?.getAssociation?.(o))
      return;
    if (s) {
      r.relationships?.addFloatingAssociation(
        s,
        t
      );
      return;
    }
    const c = o ? this.one(o) : void 0;
    if (!c) {
      console.warn(
        "NODESMANAGER_DEBUG: addRelationship missing child",
        n,
        o
      );
      return;
    }
    r.relationships?.addAssociation(c, t);
  }
  /** Remove an association from a collab package: `{parentId, childId, id?}` */
  removeRelationship(t) {
    const { parentId: e, childId: n, id: o } = t || {}, s = e ? this.one(e) : void 0;
    !s || !n && !o || s.relationships?.removeAssociation(o || n);
  }
  generateId() {
    return "node_" + Math.random().toString(36).substr(2, 9) + "_" + Date.now();
  }
  count() {
    return this.nodes.size;
  }
  forEach(t) {
    this.nodes.forEach(t);
  }
  filter(t) {
    return this.allNodes.filter(t);
  }
  find(t) {
    return this.allNodes.find(t);
  }
}
const Eo = (i) => typeof i == "boolean", Zc = {
  isCategory: Eo,
  categoryName: (i) => typeof i == "string" && i.trim().length > 0 && i.length <= 200,
  ...Object.fromEntries(Object.values(Jo).map((i) => [i, Eo]))
};
class Xc {
  constructor(t) {
    this.slate = t;
  }
  /** Destroy the invoker, clearing all callback references */
  destroy() {
    this.slate = null;
  }
  onZoom(t) {
    if (this.slate.options.followMe) {
      const e = t.data.zoomLevel;
      typeof e == "number" && e > 0 && this.slate.panZoom?.zoom(e);
    }
  }
  onNodePositioned(t) {
    const e = this.slate.nodes.one(t.data.id);
    e && e.position(
      t.data.location.x,
      t.data.location.y,
      () => {
      },
      t.data.easing,
      t.data.duration || 500
    );
  }
  onNodeLinkRemoved(t) {
    const e = this.slate.nodes.one(t.data.id);
    e?.links && e.links.unset(!1);
  }
  onNodeLinkAdded(t) {
    const e = this.slate.nodes.one(t.data.id), n = t.data?.link;
    e?.links && n && e.links.set(n, !1);
  }
  onNodeUnlocked(t) {
    const e = this.slate.nodes.one(t.data.id);
    e && e.unlock();
  }
  onNodeLocked(t) {
    const e = this.slate.nodes.one(t.data.id);
    e && e.lock();
  }
  /**
   * A note's plain data, set by chat and exec (operations keys templateCategory and
   * hiddenControls): only these keys ride on the package; null removes one.
   */
  onNodeOptionsChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (e) {
      for (const [n, o] of Object.entries(t.data.options || {})) {
        const s = Zc[n];
        s && (o == null ? delete e.options[n] : s(o) && (e.options[n] = o));
      }
      Ic(e, t.data.options || {});
    }
  }
  onNodeToBack(t) {
    this.reorder(t, "back");
  }
  onNodeToFront(t) {
    this.reorder(t, "front");
  }
  /**
   * A package from the room carries the list order the change left
   * (Collab.send adds it); the order is applied as a whole, so a replay cannot
   * lift a note above notes added later. A host's own request to move one
   * note carries no order.
   */
  reorder(t, e) {
    if (Array.isArray(t.data?.order)) {
      this.slate.nodes.applyOrder?.(t.data.order);
      return;
    }
    const n = this.slate.nodes.one(t.data.id);
    n && (e === "front" ? n.toFront() : n.toBack());
  }
  onNodeShapeChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (!e) return;
    const n = { ...t.data };
    delete n.svgContent, delete n.svgString;
    for (const s of ["shape", "vectorPath"]) {
      const r = n[s];
      if (r != null && !jc(r)) {
        console.warn("[slatebox] ignored a shape change with an unreadable path");
        return;
      }
    }
    n.fillRule !== void 0 && n.fillRule !== "evenodd" && n.fillRule !== "nonzero" && delete n.fillRule;
    const o = n.shape ?? n.vectorPath;
    Object.assign(e.options, n), o && e.setShape(o, n.vectorPath);
  }
  onNodeAdded(t) {
    if (t.data?.multiSelectCopy)
      console.log("Multi-select copy:", t.data);
    else if (t.data.id && t.data.options && !t.data.nodeOptions)
      this.slate.nodes.one(t.data.id) && this.slate.nodes.add({
        ...t.data.options,
        x: t.data.targetXPos || 100,
        y: t.data.targetYPos || 100
      });
    else {
      let e = t.data.nodeOptions;
      Array.isArray(e) || (e = [e]), e.filter(Boolean).forEach((n) => {
        this.slate.nodes.one(n.id) || this.slate.nodes.add(pt(n));
      });
    }
  }
  onNodeImageChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (!e?.images) return;
    const n = t.data.img ?? t.data.image;
    n ? e.images.set(n, t.data.w, t.data.h) : e.images.clear();
  }
  onNodeDeleted(t) {
    this.slate.nodes.remove(t.data.id);
  }
  onNodeResized(t) {
    const e = this.slate.nodes.one(t.data.id);
    e && (Object.assign(e.options, t.data), e.setSize(t.data.width, t.data.height), Number.isFinite(t.data.x) && Number.isFinite(t.data.y) && e.position(t.data.x, t.data.y));
  }
  onNodeRotated(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (e) {
      t.data.textOffset !== void 0 && (e.options.textOffset = t.data.textOffset);
      const n = t.data.rotate?.rotationAngle ?? t.data.rotationAngle;
      typeof n == "number" && e.setRotation(n, 400), t.data.width && t.data.height && e.setSize(t.data.width, t.data.height);
    }
  }
  onNodeColorChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    e && (e.setColors(
      t.data.color ?? t.data.backgroundColor,
      t.data.borderColor
    ), t.data.opacity !== void 0 && (e.options.opacity = t.data.opacity, e.applyOpacity()));
  }
  onNodeTextChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (e) {
      if (t.data.fontSize !== void 0 && (e.options.fontSize = t.data.fontSize), t.data.fontFamily !== void 0 && (e.options.fontFamily = t.data.fontFamily), t.data.fontWeight !== void 0 && (e.options.fontWeight = t.data.fontWeight), t.data.fontColor !== void 0 && (e.options.fontColor = t.data.fontColor), t.data.textOpacity !== void 0 && (e.options.textOpacity = t.data.textOpacity), t.data.textXAlign !== void 0 && (e.options.textXAlign = t.data.textXAlign), t.data.textYAlign !== void 0 && (e.options.textYAlign = t.data.textYAlign), t.data.textOffset !== void 0) {
        const n = t.data.textOffset;
        n && (n.x || n.y) ? e.options.textOffset = { x: Number(n.x) || 0, y: Number(n.y) || 0 } : delete e.options.textOffset;
      }
      t.data.textLines !== void 0 && (Array.isArray(t.data.textLines) && t.data.textLines.length ? e.options.textLines = t.data.textLines : delete e.options.textLines), t.data.text !== void 0 && e.setText(t.data.text), e.applyTextStyle();
    }
  }
  onNodeAITextChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    e && (e.options.ai = { ...e.options.ai, ...t.data.ai });
  }
  addRelationship(t) {
    this.slate.nodes.addRelationship(t.data);
  }
  removeRelationship(t) {
    this.slate.nodes.removeRelationship(t.data);
  }
  onNodesMove(t) {
    this.slate.nodes.moveNodes(t);
  }
  onNodeEffectChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (!e?.filters) return;
    const n = t.data.filter;
    if (!n) return;
    const o = n.apply === "text" ? "text" : "vect", s = o === "text" ? "text" : "vect";
    if (n.isAnimation) {
      e.filters.removeAnimation(o), n.id && n.id !== "None" && n.id !== "none" && e.filters.applyAnimation(n.id, o);
      return;
    }
    const r = e.options.filters?.[s];
    r && e.filters.remove(r), n.id ? e.filters.apply(n.id, o) : e.options.filters && (e.options.filters[s] = void 0);
  }
  onNodeBorderPropertiesChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (!e) return;
    const { prop: n, val: o } = t.data;
    n !== void 0 ? e.options[n] = o : (t.data.borderColor !== void 0 && (e.options.borderColor = t.data.borderColor), t.data.borderWidth !== void 0 && (e.options.borderWidth = t.data.borderWidth)), e.applyBorder();
  }
  onLinePropertiesChanged(t) {
    (Array.isArray(t.data) ? t.data : [t.data]).forEach((n) => {
      const o = this.slate.nodes.one(n.id);
      o && (n.associationId && n.prop !== void 0 && o.relationships ? o.relationships.applyLineProperty(n.associationId, n.prop, n.val) : n.options && Object.assign(o.options, n.options));
    });
  }
  onFollowMeChanged(t) {
    this.slate.options.followMe = t.data?.followMe;
  }
  onCanvasMove(t) {
    if (this.slate.options.followMe) {
      const { left: e, top: n } = t.data || {};
      typeof e == "number" && typeof n == "number" && this.slate.pan({ x: e, y: n });
    }
  }
  onSlateLayoutTypeChanged(t) {
    t.data.layoutType != null && (this.slate.options.layoutType = t.data.layoutType), t.data.disableAutoLayoutOfManuallyPositionedNodes != null && (this.slate.options.disableAutoLayoutOfManuallyPositionedNodes = t.data.disableAutoLayoutOfManuallyPositionedNodes);
  }
  onSlateBackgroundEffectChanged(t) {
    this.slate.options.containerStyle.backgroundEffect = t.data.effect, console.log("Background effect changed:", t.data.effect);
  }
  onSlateBackgroundImageChanged(t) {
    if (t.data.bg)
      this.slate.options.containerStyle.backgroundImage = t.data.bg.url, this.slate.options.containerStyle.backgroundSize = t.data.bg.size, this.slate.options.containerStyle.backgroundColorAsGradient = !1;
    else {
      const e = this.slate.options.containerStyle?.prevBackgroundColor || "#fff";
      this.slate.options.containerStyle.backgroundColor = e, this.slate.options.containerStyle.backgroundImage = void 0, this.slate.options.containerStyle.backgroundEffect = void 0;
    }
    this.slate.applyContainerStyle();
  }
  onSlateBackgroundColorChanged(t) {
    const e = this.slate.options.containerStyle;
    e.backgroundColor = t.data.color, e.backgroundColorAsGradient = t.data.asGradient, e.backgroundGradientType = t.data.gradientType, e.backgroundGradientColors = t.data.gradientColors, e.backgroundGradientStrategy = t.data.gradientStrategy, e.backgroundGradientAngle = typeof t.data.gradientAngle == "number" ? t.data.gradientAngle : void 0, e.backgroundImage = typeof t.data.image == "string" && t.data.image ? t.data.image : void 0, e.backgroundSize = e.backgroundImage ? t.data.size : e.backgroundSize, e.backgroundDim = e.backgroundImage && typeof t.data.dim == "number" ? t.data.dim : void 0, e.backgroundEffect = void 0;
    const n = (s) => s && typeof s == "object" ? JSON.parse(JSON.stringify(s)) : void 0;
    e.backgroundGradientStops = Array.isArray(t.data.gradientStops) ? n(t.data.gradientStops) : void 0, e.backgroundGrain = t.data.grain && typeof t.data.grain == "object" ? n(t.data.grain) : void 0, e.backgroundGlows = Array.isArray(t.data.glows) && t.data.glows.length ? n(t.data.glows) : void 0;
    const o = t.data.style;
    o && typeof o == "object" && typeof o.id == "string" && (this.slate.options.style = JSON.parse(JSON.stringify(o))), this.slate.applyContainerStyle();
  }
  onLineColorChanged(t) {
    this.slate.options.defaultLineColor = t.data.color, (this.slate.freeNodes?.() ?? this.slate.nodes.allNodes).forEach((e) => {
      e.options.lineColor = t.data.color, e.relationships?.updateAssociationsWith?.({ lineColor: t.data.color });
    });
  }
  onSlateAISet(t) {
    this.slate.options.ai = {
      ...this.slate.options.ai || {},
      ...t.data
    };
  }
  onSlateNameChanged(t) {
    this.slate.options.name = t.data.name;
  }
  onSlateDescriptionChanged(t) {
    this.slate.options.description = t.data.description;
  }
  /** Apply an authoritative full-document baseline (undo/redo collaboration). */
  async onSlateReplaced(t) {
    const e = t.data?.snapshot;
    e && await Ce(e, this.slate, !1, !0);
  }
  onSlateShowGridChanged(t) {
    this.slate.options.viewPort.showGrid = t.data.showGrid, t.data.showGrid ? this.slate.grid?.show() : this.slate.grid?.hide();
  }
  onSlateMindMapModeChanged(t) {
    this.slate.options.mindMapMode = t.data.mindMapMode;
  }
  onSlateAutoResizeNodesBasedOnTextChanged(t) {
    this.slate.options.autoResizeNodesBasedOnText = t.data.autoResizeNodesBasedOnText;
  }
  onSlateTagsAndTemplateMarkdownChanged(t) {
    this.slate.options.tags = t.data.tags, this.slate.options.templateMarkdown = t.data.templateMarkdown, this.slate.options.templatePrompt = t.data.templatePrompt;
  }
  onSlateTemplateChanged(t) {
    this.slate.options.isTemplate = t.data.isTemplate;
  }
  onSlateSnapToObjectsChanged(t) {
    this.slate.options.viewPort.snapToObjects = t.data.snapToObjects;
  }
  onSlateSnapToGridChanged(t) {
    this.slate.options.viewPort.snapToGrid = t.data.snapToGrid, this.slate.grid?.updateOptions({ snapToGrid: !!t.data.snapToGrid });
  }
  onSlateFollowMeChanged(t) {
    this.slate.options.followMe = t.data.followMe;
  }
  // Infographic packages (docs/infographics-engine-contract.md). Each builder fills in its own
  // module; these handlers stay as they are.
  /** Builder X: {id, fillGradient, elevation, shadowColor, glow}. */
  onNodePaintChanged(t) {
    pc(this.slate, t);
  }
  /** Builder Y: {id, fontWeight, fontStyle, letterSpacing, lineHeight, textTransform, numeric}. */
  onNodeTypeChanged(t) {
    Pc(this.slate, t);
  }
  /** Builder Y: {id, svgContent, artwork}. */
  onNodeArtworkChanged(t) {
    Nc(this.slate, t);
  }
  /** The slate's infographic record (slate key infographic): stored as sent, never read by the engine. */
  onSlateInfographicChanged(t) {
    const e = t.data?.infographic;
    e && typeof e == "object" && !Array.isArray(e) ? this.slate.options.infographic = e : delete this.slate.options.infographic;
  }
  onSlateHuddleChanged(t) {
    t.data.huddleType != null && (this.slate.options.huddleType = t.data.huddleType), t.data.huddleEnabled != null && (this.slate.options.huddleEnabled = t.data.huddleEnabled);
  }
}
const Vc = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+eE-]*$/;
function jc(i) {
  if (typeof i != "string" || i.length > 2e5) return !1;
  const t = i.trim();
  return /^[Mm]/.test(t) ? Vc.test(t) : /^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(t);
}
const qc = 40, Kt = "data-sb-moving";
class hs {
  /**
   * Creates the pan/zoom handler. Enables panning and zooming on the canvas.
   *
   * @param slate   - The parent Slate instance
   * @param options - Pan/zoom configuration (zoom factor, min/max, controls, etc.)
   */
  constructor(t, e = {}) {
    this._shadowsBack = null, this.isEnabled = !1, this.controlsContainer = null, this._moved = null, this._wheelHandler = null, this._touchPan = null, this._viewOnlyMouse = null, this.slate = t, this.canvas = t.canvas, this.options = {
      enabled: !0,
      panning: !0,
      pinchZoom: !0,
      wheelZoom: !0,
      // Enable wheel zoom for Ctrl+scroll
      // Middle-mouse drag pans (Miro/Figma convention). This frees LEFT-drag on
      // empty canvas for rubber-band multi-select (MultiSelection) instead of
      // both firing at once. Trackpad/wheel pan is a separate custom handler.
      panButton: 1,
      oneFingerPan: !1,
      margins: !1,
      zoomFactor: 0.3,
      zoomMin: 0.1,
      zoomMax: 10,
      wheelZoomDeltaModeLinePixels: 17,
      wheelZoomDeltaModeScreenPixels: 53,
      momentum: !0,
      // Enable kinetic scrolling with inertia
      momentumSlowdown: 0.8,
      // Slowdown factor for momentum panning
      showControls: !1,
      // BirdsEye has integrated zoom controls now
      controlsPosition: "bottom-right",
      ...e
    }, this.options.enabled && this.init();
  }
  init() {
    try {
      this.canvas.panZoom({
        panning: this.options.panning,
        pinchZoom: this.options.pinchZoom,
        wheelZoom: !1,
        panButton: this.options.panButton,
        oneFingerPan: this.options.oneFingerPan,
        margins: this.options.margins,
        zoomFactor: this.options.zoomFactor,
        zoomMin: this.options.zoomMin,
        zoomMax: this.options.zoomMax,
        wheelZoomDeltaModeLinePixels: this.options.wheelZoomDeltaModeLinePixels,
        wheelZoomDeltaModeScreenPixels: this.options.wheelZoomDeltaModeScreenPixels,
        momentum: this.options.momentum,
        momentumSlowdown: this.options.momentumSlowdown
      }), this.attachWheelHandler(), this.attachTouchPan(), this._moved = () => this.viewMoving();
      for (const t of ["panning", "zoom"]) this.canvas.node?.addEventListener?.(t, this._moved);
      this.isEnabled = !0, this.options.onPanStart && this.canvas.on("panStart", this.options.onPanStart), this.options.onPan && this.canvas.on("panning", this.options.onPan), this.options.onPanEnd && this.canvas.on("panEnd", this.options.onPanEnd), this.options.onZoom && this.canvas.on("zoom", this.options.onZoom), this.options.showControls && this.createZoomControls(), console.log("PanZoom initialized successfully with svg.panzoom.js");
    } catch (t) {
      console.warn("Failed to initialize pan/zoom:", t);
    }
  }
  /**
   * The view is moving: on a slate with many shadowed shapes (SHADOWS_REST_FROM), mark the canvas as moving until it has
   * rested for 180ms; slateboxjs.css sets the shadows aside on a moving canvas (a CSS rule outranks the shapes' filter
   * attribute). A host without slateboxjs.css keeps them.
   */
  viewMoving() {
    const t = this.canvas?.node;
    !t?.setAttribute || !t.hasAttribute(Kt) && t.querySelectorAll('[filter*="drop-shadow"], [filter^="url(#sb-elev-"], [filter^="url(#sb-glow-"]').length < qc || (t.setAttribute(Kt, ""), clearTimeout(this._shadowsBack), this._shadowsBack = setTimeout(() => t.removeAttribute(Kt), 180));
  }
  /** Whether a finger on empty canvas pans it (so it does not start a selection rectangle). */
  pansByTouch() {
    return this.isEnabled && this.options.panning !== !1;
  }
  /**
   * One finger on empty canvas pans it, as a finger scrolls any page: on a phone
   * that is how a person reaches what is below the screen. Two fingers still pinch
   * and pan (the plugin), a finger on a note still moves the note, and a mouse on
   * empty canvas still draws the selection rectangle. Hosts hear the same
   * panStart / panning / panEnd events a mouse pan sends. On a view-only slate
   * (slate.isReadOnly()) no note moves, so a finger pans wherever it starts; on
   * any slate it pans from a note that never moves (slate.fingerPansAt).
   */
  attachTouchPan() {
    const t = this.canvas.node;
    if (!t || typeof t.addEventListener != "function" || this._touchPan) return;
    let e = null, n = !1, o = null, s = null;
    const r = () => {
      o && (o.removeEventListener("touchmove", h), o.removeEventListener("touchend", d), o.removeEventListener("touchcancel", d), o = null);
    }, a = (u) => {
      r(), e && (e = null, n && (n = !1, this.canvas.dispatch("panEnd", { event: u })));
    }, l = (u) => {
      const p = u.target === t || !!this.slate?.isReadOnly?.() && !this.slate?.viewOnlyMoverAt?.(u.target) && !this.slate?.viewOnlyEditorAt?.(u.target) || !!this.slate?.fingerPansAt?.(u.target);
      if (!this.pansByTouch() || u.touches.length !== 1 || !p || u.defaultPrevented) {
        a(u);
        return;
      }
      const f = u.touches[0];
      e = { id: f.identifier, x: f.clientX, y: f.clientY }, n = !1, r(), u.target && u.target !== document && (o = u.target, o.addEventListener("touchmove", h, { passive: !1 }), o.addEventListener("touchend", d), o.addEventListener("touchcancel", d));
    }, c = (u) => {
      if (!e) return;
      const p = u.touches.length === 1 && u.touches[0].identifier === e.id ? u.touches[0] : null;
      if (!p) {
        a(u);
        return;
      }
      const f = p.clientX - e.x, g = p.clientY - e.y;
      if (!n && Math.hypot(f, g) < 6) return;
      u.cancelable && u.preventDefault(), n || (n = !0, this.canvas.dispatch("panStart", { event: u }));
      const y = this.canvas.viewbox(), m = t.getBoundingClientRect(), b = y.width / (m.width || y.width), w = { x: y.x - f * b, y: y.y - g * b, width: y.width, height: y.height };
      e.x = p.clientX, e.y = p.clientY, this.canvas.dispatch("panning", { box: w, event: u }).defaultPrevented || this.canvas.viewbox(w.x, w.y, w.width, w.height);
    }, h = (u) => {
      u !== s && (s = u, c(u));
    }, d = (u) => {
      u !== s && (s = u, a(u));
    };
    t.addEventListener("touchstart", l, { passive: !0 }), document.addEventListener("touchmove", h, { passive: !1 }), document.addEventListener("touchend", d), document.addEventListener("touchcancel", d), this._touchPan = { start: l, move: h, end: d, unfollow: r }, this.attachViewOnlyMousePan(t);
  }
  /**
   * On a view-only slate the main mouse button pans too: there is no selection
   * rectangle to draw (MultiSelection) and no note to move. A click that barely
   * moves stays a click (a note's link, its selection).
   */
  attachViewOnlyMousePan(t) {
    this._viewOnlyMouse || (this._viewOnlyMouse = (e) => {
      if (e.button !== 0 || !this.pansByTouch() || !this.slate?.isReadOnly?.() || this.slate?.viewOnlyMoverAt?.(e.target) || this.slate?.viewOnlyEditorAt?.(e.target)) return;
      let n = { x: e.clientX, y: e.clientY }, o = !1;
      const s = (a) => {
        const l = a.clientX - n.x, c = a.clientY - n.y;
        if (!o && Math.hypot(l, c) < 4) return;
        a.preventDefault(), o || (o = !0, this.canvas.dispatch("panStart", { event: a }));
        const h = this.canvas.viewbox(), d = t.getBoundingClientRect(), u = h.width / (d.width || h.width), p = { x: h.x - l * u, y: h.y - c * u, width: h.width, height: h.height };
        n = { x: a.clientX, y: a.clientY }, this.canvas.dispatch("panning", { box: p, event: a }).defaultPrevented || this.canvas.viewbox(p.x, p.y, p.width, p.height);
      }, r = (a) => {
        document.removeEventListener("mousemove", s), document.removeEventListener("mouseup", r), o && this.canvas.dispatch("panEnd", { event: a });
      };
      document.addEventListener("mousemove", s), document.addEventListener("mouseup", r);
    }, t.addEventListener("mousedown", this._viewOnlyMouse));
  }
  detachTouchPan() {
    this._viewOnlyMouse && (this.canvas.node?.removeEventListener?.("mousedown", this._viewOnlyMouse), this._viewOnlyMouse = null), this._touchPan && (this._touchPan.unfollow(), this.canvas.node?.removeEventListener?.("touchstart", this._touchPan.start), document.removeEventListener("touchmove", this._touchPan.move), document.removeEventListener("touchend", this._touchPan.end), document.removeEventListener("touchcancel", this._touchPan.end), this._touchPan = null);
  }
  /**
   * Miro-style wheel behavior on the canvas:
   *  - two-finger trackpad scroll (plain wheel) → PAN
   *  - ctrl/⌘ + wheel (pinch on trackpads, or modifier + wheel) → ZOOM at
   *    the cursor
   * Works directly on the viewBox so it's consistent with the infinite
   * canvas and independent of the plugin's wheel logic.
   */
  attachWheelHandler() {
    const t = this.canvas.node;
    !t || typeof t.addEventListener != "function" || (this._wheelHandler = (e) => {
      if (!this.isEnabled) return;
      e.preventDefault(), this.viewMoving();
      const n = this.canvas.viewbox(), o = t.getBoundingClientRect(), s = o.width || n.width, r = n.width / s;
      if (e.ctrlKey || e.metaKey) {
        const a = Math.exp(-e.deltaY * 25e-4), l = this.options.zoomMin ?? 0.1, c = this.options.zoomMax ?? 10;
        let d = s / n.width * a;
        d = Math.max(l, Math.min(c, d));
        const u = s / d, p = n.height / n.width * u, f = e.clientX - o.left, g = e.clientY - o.top, y = n.x + f * r, m = n.y + g * (n.height / o.height || r), b = y - f / s * u, w = m - g / (o.height || s) * p;
        this.canvas.viewbox(b, w, u, p);
      } else
        this.canvas.viewbox(
          n.x + e.deltaX * r,
          n.y + e.deltaY * r,
          n.width,
          n.height
        );
      this.options.onPan?.(e), this.options.onZoom?.(e);
    }, t.addEventListener("wheel", this._wheelHandler, { passive: !1 }));
  }
  createZoomControls() {
    this.controlsContainer = document.createElement("div"), this.controlsContainer.className = "svg-pan-zoom-controls";
    const t = this.options.controlsPosition || "top-left";
    switch (this.controlsContainer.style.position = "absolute", this.controlsContainer.style.zIndex = "100", t) {
      case "top-left":
        this.controlsContainer.style.top = "10px", this.controlsContainer.style.left = "10px";
        break;
      case "top-right":
        this.controlsContainer.style.top = "10px", this.controlsContainer.style.right = "10px";
        break;
      case "bottom-left":
        this.controlsContainer.style.bottom = "10px", this.controlsContainer.style.left = "10px";
        break;
      case "bottom-right":
        this.controlsContainer.style.bottom = "10px", this.controlsContainer.style.right = "10px";
        break;
    }
    const e = document.createElement("button");
    e.textContent = "+", e.title = "Zoom In", e.addEventListener("click", () => this.zoomIn()), this.controlsContainer.appendChild(e);
    const n = document.createElement("button");
    n.textContent = "−", n.title = "Zoom Out", n.addEventListener("click", () => this.zoomOut()), this.controlsContainer.appendChild(n);
    const o = document.createElement("button");
    o.textContent = "⟲", o.title = "Reset View", o.addEventListener("click", () => this.reset()), this.controlsContainer.appendChild(o), this.slate.element.appendChild(this.controlsContainer);
  }
  removeZoomControls() {
    this.controlsContainer && this.controlsContainer.parentNode && (this.controlsContainer.parentNode.removeChild(this.controlsContainer), this.controlsContainer = null);
  }
  enable() {
    this.isEnabled || this.init(), this.options.enabled = !0;
  }
  disable() {
    this.isEnabled && (this.canvas.panZoom(!1), this.isEnabled = !1), this.options.enabled = !1;
  }
  enablePan() {
    this.options.panning = !0, this.isEnabled && this.canvas.panZoom({ ...this.getAllOptions(), panning: !0 });
  }
  disablePan() {
    this.options.panning = !1, this.isEnabled && this.canvas.panZoom({ ...this.getAllOptions(), panning: !1 });
  }
  enableZoom() {
    this.options.wheelZoom = !0, this.options.pinchZoom = !0, this.isEnabled && this.canvas.panZoom({ ...this.getAllOptions(), wheelZoom: !0, pinchZoom: !0 });
  }
  disableZoom() {
    this.options.wheelZoom = !1, this.options.pinchZoom = !1, this.isEnabled && this.canvas.panZoom({ ...this.getAllOptions(), wheelZoom: !1, pinchZoom: !1 });
  }
  pan(t) {
    if (this.isEnabled) {
      const e = this.canvas.viewbox();
      this.canvas.viewbox(t.x, t.y, e.width, e.height);
    }
  }
  panBy(t) {
    if (this.isEnabled) {
      const e = this.canvas.viewbox();
      this.canvas.viewbox(e.x + t.x, e.y + t.y, e.width, e.height);
    }
  }
  zoom(t, e) {
    this.isEnabled && (e ? this.canvas.zoom(t, e) : this.canvas.zoom(t));
  }
  zoomBy(t) {
    if (this.isEnabled) {
      const e = this.getZoom();
      this.canvas.zoom(e * t);
    }
  }
  /** Zoom in one step. */
  zoomIn() {
    if (this.isEnabled) {
      const t = this.getZoom();
      this.canvas.zoom(t * 1.25);
    }
  }
  /** Zoom out one step. */
  zoomOut() {
    if (this.isEnabled) {
      const t = this.getZoom();
      this.canvas.zoom(t * 0.8);
    }
  }
  zoomAtPoint(t, e) {
    this.isEnabled && this.canvas.zoom(t, e);
  }
  reset() {
    if (!this.isEnabled) return;
    const t = this.getViewportSize(), e = this.canvas.viewbox() || { x: 0, y: 0, width: t.w, height: t.h }, n = (e.x || 0) + (e.width || t.w) / 2, o = (e.y || 0) + (e.height || t.h) / 2;
    this.canvas.viewbox(n - t.w / 2, o - t.h / 2, t.w, t.h), this.fit();
  }
  /** Container pixel size (the infinite canvas fills its element). */
  getViewportSize() {
    const e = this.slate?.element?.getBoundingClientRect?.();
    return {
      w: Math.max(1, Math.round(e?.width || this.canvas.node.clientWidth || 800)),
      h: Math.max(1, Math.round(e?.height || this.canvas.node.clientHeight || 600))
    };
  }
  resetZoom() {
    this.isEnabled && this.canvas.zoom(1);
  }
  resetPan() {
    if (this.isEnabled) {
      const t = this.canvas.viewbox();
      this.canvas.viewbox(0, 0, t.width, t.height);
    }
  }
  fit() {
    if (!this.isEnabled) return;
    const t = this.slate?.nodes?.allNodes;
    if (!t || t.length === 0) return;
    let e = 1 / 0, n = 1 / 0, o = -1 / 0, s = -1 / 0;
    for (const v of t) {
      const A = v.options.x ?? 0, S = v.options.y ?? 0, C = v.options.width ?? 100, T = v.options.height ?? 60;
      e = Math.min(e, A), n = Math.min(n, S), o = Math.max(o, A + C), s = Math.max(s, S + T);
    }
    if (!isFinite(e)) return;
    const r = 50, a = this.getViewportSize(), l = a.w / a.h, c = this.slate?.boardChromes instanceof Set ? [...this.slate.boardChromes] : [];
    let h = e, d = n, u = o, p = s, f = 0, g = 0, y = 0, m = 0, b = 1;
    for (let v = 0; v < (c.length ? 4 : 1); v++) {
      h = e, d = n, u = o, p = s;
      for (const _ of c) {
        let k = null;
        try {
          k = _.box(b);
        } catch {
          k = null;
        }
        !k || ![k.x, k.y, k.width, k.height].every(Number.isFinite) || (h = Math.min(h, k.x), d = Math.min(d, k.y), u = Math.max(u, k.x + k.width), p = Math.max(p, k.y + k.height));
      }
      y = u - h, m = p - d;
      const A = y + r * 2, S = m + r * 2, C = A / S;
      f = A, g = S, C > l ? g = f / l : f = g * l, f < a.w && (f = a.w, g = a.h);
      const T = a.w / f;
      if (Math.abs(T - b) < 5e-3) break;
      b = T;
    }
    const w = h + y / 2, x = d + m / 2;
    this.canvas.viewbox(
      w - f / 2,
      x - g / 2,
      f,
      g
    );
  }
  /**
   * Show a region of the world at the largest scale at which its whole width is
   * visible, up to `maxZoom` (100% unless the host allows more, as a phone does to
   * fill its width with one lane), with `padding` world units of room at each side.
   * A region shorter than the canvas is centred in it; a taller one starts at the
   * top and the rest is reached by panning.
   */
  fitWidth(t, e = 16, n = 1) {
    if (!this.isEnabled) return;
    const o = this.getViewportSize(), s = Math.min(n > 0 ? n : 1, this.options.zoomMax ?? 10), r = Math.max(o.w / s, t.width + e * 2), a = o.h / o.w * r, l = t.x + t.width / 2 - r / 2, c = t.height + e * 2 <= a ? t.y + t.height / 2 - a / 2 : t.y - e;
    this.canvas.viewbox(l, c, r, a);
  }
  center() {
    if (!this.isEnabled) return;
    const t = this.slate?.nodes?.allNodes, e = this.canvas.viewbox();
    if (!t || t.length === 0) return;
    let n = 1 / 0, o = 1 / 0, s = -1 / 0, r = -1 / 0;
    for (const c of t) {
      const h = c.options.x ?? 0, d = c.options.y ?? 0, u = c.options.width ?? 100, p = c.options.height ?? 60;
      n = Math.min(n, h), o = Math.min(o, d), s = Math.max(s, h + u), r = Math.max(r, d + p);
    }
    if (!isFinite(n)) return;
    const a = (n + s) / 2, l = (o + r) / 2;
    this.canvas.viewbox(a - e.width / 2, l - e.height / 2, e.width, e.height);
  }
  /** @returns Current zoom level (1 = 100%). */
  getZoom() {
    if (!this.isEnabled) return 1;
    try {
      return this.canvas.zoom() || 1;
    } catch {
      return 1;
    }
  }
  /** @returns Current pan position as { x, y }. */
  getPan() {
    if (!this.isEnabled) return { x: 0, y: 0 };
    try {
      const t = this.canvas.viewbox();
      return { x: t.x, y: t.y };
    } catch {
      return { x: 0, y: 0 };
    }
  }
  resize() {
  }
  destroy() {
    if (this._wheelHandler && this.canvas.node?.removeEventListener && (this.canvas.node.removeEventListener("wheel", this._wheelHandler), this._wheelHandler = null), this.detachTouchPan(), this.isEnabled) {
      this.canvas.panZoom(!1), this.canvas.off("panStart"), this.canvas.off("panning"), this.canvas.off("panEnd"), this.canvas.off("zoom");
      for (const t of ["panning", "zoom"]) this.canvas.node?.removeEventListener?.(t, this._moved);
      clearTimeout(this._shadowsBack), this.canvas.node?.removeAttribute?.(Kt), this.removeZoomControls(), this.isEnabled = !1;
    }
  }
  /** @returns Whether pan/zoom is initialized and enabled. */
  isInitialized() {
    return this.isEnabled;
  }
  getAllOptions() {
    return {
      panning: this.options.panning,
      pinchZoom: this.options.pinchZoom,
      wheelZoom: this.options.wheelZoom,
      panButton: this.options.panButton,
      oneFingerPan: this.options.oneFingerPan,
      margins: this.options.margins,
      zoomFactor: this.options.zoomFactor,
      zoomMin: this.options.zoomMin,
      zoomMax: this.options.zoomMax,
      wheelZoomDeltaModeLinePixels: this.options.wheelZoomDeltaModeLinePixels,
      wheelZoomDeltaModeScreenPixels: this.options.wheelZoomDeltaModeScreenPixels,
      momentum: this.options.momentum,
      momentumSlowdown: this.options.momentumSlowdown
    };
  }
}
class ds {
  constructor(t, e = {}) {
    this.selectionRect = null, this.startPoint = null, this.isSelecting = !1, this._winMove = null, this._winUp = null, this.slate = t, this.options = {
      enabled: !0,
      selectionColor: "#4a90e2",
      selectionOpacity: 0.15,
      ...e
    }, this.options.enabled && this.bindEvents();
  }
  enable() {
    this.options.enabled = !0, this.bindEvents();
  }
  disable() {
    this.options.enabled = !1, this.unbindEvents(), this.cancelSelection();
  }
  isEnabled() {
    return this.options.enabled;
  }
  // ─── Event binding ───────────────────────────────────────────────
  bindEvents() {
    const t = this.slate.canvas;
    t && t.on("pointerdown.multiselect", (e) => {
      if (!this.options.enabled || this.slate.isReadOnly?.()) return;
      const n = e.target;
      if (!(n === t.node || n?.tagName === "svg") || e.pointerType === "touch" && this.slate.panZoom?.pansByTouch?.()) return;
      const s = this.getSvgPoint(e);
      s && (this.startPoint = s, this.isSelecting = !0, this.selectionRect = t.rect(0, 0).move(s.x, s.y).fill({
        color: this.options.selectionColor,
        opacity: this.options.selectionOpacity
      }).stroke({
        color: this.options.selectionColor,
        width: 1,
        dasharray: "4,4"
      }).attr("pointer-events", "none"), this._winMove = (r) => this.onSelectMove(r), this._winUp = (r) => this.onSelectUp(r), window.addEventListener("pointermove", this._winMove, !0), window.addEventListener("pointerup", this._winUp, !0));
    });
  }
  onSelectMove(t) {
    if (!this.isSelecting || !this.startPoint || !this.selectionRect) return;
    const e = this.getSvgPoint(t);
    if (!e) return;
    const n = Math.min(this.startPoint.x, e.x), o = Math.min(this.startPoint.y, e.y), s = Math.abs(e.x - this.startPoint.x), r = Math.abs(e.y - this.startPoint.y);
    this.selectionRect.move(n, o).size(s, r);
  }
  onSelectUp(t) {
    if (this.detachWindowHandlers(), !this.isSelecting || !this.startPoint) {
      this.cancelSelection();
      return;
    }
    const e = this.getSvgPoint(t);
    if (e) {
      const n = Math.min(this.startPoint.x, e.x), o = Math.min(this.startPoint.y, e.y), s = Math.abs(e.x - this.startPoint.x), r = Math.abs(e.y - this.startPoint.y);
      s > 5 && r > 5 && this.selectNodesInRect(n, o, s, r, t.shiftKey);
    }
    this.cancelSelection();
  }
  detachWindowHandlers() {
    this._winMove && (window.removeEventListener("pointermove", this._winMove, !0), this._winMove = null), this._winUp && (window.removeEventListener("pointerup", this._winUp, !0), this._winUp = null);
  }
  unbindEvents() {
    const t = this.slate.canvas;
    t && (t.off("pointerdown.multiselect"), this.detachWindowHandlers());
  }
  cancelSelection() {
    this.isSelecting = !1, this.startPoint = null, this.selectionRect && (this.selectionRect.remove(), this.selectionRect = null);
  }
  // ─── Node selection ──────────────────────────────────────────────
  selectNodesInRect(t, e, n, o, s) {
    const r = [], a = this.slate.nodes.allNodes;
    for (const l of a)
      try {
        const c = l.options, h = c.x ?? 0, d = c.y ?? 0, u = c.width ?? 0, p = c.height ?? 0;
        h < t + n && h + u > t && d < e + o && d + p > e && r.push(l);
      } catch {
      }
    r.length > 0 && (this.slate.selectNodes(r, s), this.slate._rubberBandSelectedAt = Date.now(), console.log(
      "MULTISELECT_DEBUG: Selected",
      r.length,
      "nodes in rectangle"
    ));
  }
  // ─── Helpers ─────────────────────────────────────────────────────
  getSvgPoint(t) {
    try {
      const n = this.slate.canvas.node, o = n.createSVGPoint();
      o.x = t.clientX, o.y = t.clientY;
      const s = o.matrixTransform(n.getScreenCTM().inverse());
      return { x: s.x, y: s.y };
    } catch {
      return null;
    }
  }
  // ─── Group operations ────────────────────────────────────────────
  /** Delete all selected nodes */
  deleteSelected() {
    const t = this.slate.getSelectedNodes();
    for (const e of t)
      this.slate.mayDelete?.(e) !== !1 && this.slate.removeNode(e.id);
    this.slate.clearSelection();
  }
  /** Move all selected nodes by a delta */
  moveSelected(t, e) {
    const n = this.slate.getSelectedNodes().filter(
      (o) => !this.slate.governanceOf?.(o)
    );
    for (const o of n) {
      const s = (o.options.x || 0) + t, r = (o.options.y || 0) + e;
      o.position(s, r);
    }
  }
}
class us {
  constructor(t, e = {}) {
    this.gridGroup = null, this.isVisible = !1, this.slate = t, this.options = {
      enabled: !1,
      gridSize: 20,
      gridColor: "#e0e0e0",
      gridOpacity: 0.5,
      snapToGrid: !1,
      snapToObjects: !1,
      ...e
    };
  }
  /** Show the grid overlay */
  show() {
    this.isVisible || (this.isVisible = !0, this.render());
  }
  /** Hide the grid overlay */
  hide() {
    this.isVisible = !1, this.gridGroup && (this.gridGroup.remove(), this.gridGroup = null);
  }
  /** Destroy the grid and clean up */
  destroy() {
    this.hide();
  }
  /** Toggle grid visibility */
  toggle() {
    this.isVisible ? this.hide() : this.show();
  }
  /** Check if grid is currently visible */
  isShown() {
    return this.isVisible;
  }
  /** Snap a coordinate to the nearest grid point */
  snapPoint(t, e) {
    if (!this.options.snapToGrid) return { x: t, y: e };
    const n = this.options.gridSize;
    return {
      x: Math.round(t / n) * n,
      y: Math.round(e / n) * n
    };
  }
  /** Update grid options */
  updateOptions(t) {
    Object.assign(this.options, t), this.isVisible && (this.hide(), this.show());
  }
  // ─── Private ─────────────────────────────────────────────────────
  render() {
    if (!this.slate.canvas) return;
    this.gridGroup && this.gridGroup.remove();
    const t = this.slate.canvas, e = t.viewbox(), n = this.options.gridSize, o = this.options.gridColor, s = this.options.gridOpacity, r = Math.floor(e.x / n) * n - n * 5, a = Math.floor(e.y / n) * n - n * 5, l = e.x + e.width + n * 5, c = e.y + e.height + n * 5;
    this.gridGroup = t.group().attr("pointer-events", "none");
    for (let h = r; h <= l; h += n)
      this.gridGroup.line(h, a, h, c).stroke({ color: o, width: 0.5, opacity: s });
    for (let h = a; h <= c; h += n)
      this.gridGroup.line(r, h, l, h).stroke({ color: o, width: 0.5, opacity: s });
    this.gridGroup.back();
  }
}
function fs(i, t) {
  return i !== "designTools" || t <= Bn ? null : `The file is ${(t / 1048576).toFixed(1)} MB, over the ${Bn / 1048576} MB design tools take; it may not import.`;
}
const ps = (i) => ke(i) !== "canvas" || !!i.a11y || !!i.embedFonts?.length;
function ke(i) {
  return br.includes(i.mode) ? i.mode : "canvas";
}
const et = "http://www.w3.org/2000/svg", sn = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))$/i;
function Kc(i, t) {
  const e = (i.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
  if (e.length !== 4 || !e.every(Number.isFinite)) return;
  i.querySelector("rect[data-background-grain]")?.remove();
  const n = i.ownerDocument, o = String(t?.backgroundColor || "").trim();
  let s = null;
  if (sn.test(o) && !/^(#fff(fff)?|white|transparent)$/i.test(o) && !t?.backgroundImage) {
    i.querySelector("rect[data-background]")?.remove();
    const l = _o(n, e);
    l.setAttribute("data-background", ""), l.setAttribute("fill", o);
    let c = null;
    const h = Qc(t);
    if (t?.backgroundColorAsGradient && h.length > 1) {
      const d = t.backgroundGradientType === "radial", u = n.createElementNS(et, d ? "radialGradient" : "linearGradient");
      u.setAttribute("id", "sb-export-background");
      const p = Number(t.backgroundGradientAngle);
      if (!d && t.backgroundGradientAngle != null && Number.isFinite(p)) {
        const f = p * Math.PI / 180, [g, y] = [Math.sin(f) / 2, -Math.cos(f) / 2], m = (b) => String(Math.round(b * 1e3) / 1e3);
        u.setAttribute("x1", m(0.5 - g)), u.setAttribute("y1", m(0.5 - y)), u.setAttribute("x2", m(0.5 + g)), u.setAttribute("y2", m(0.5 + y));
      } else if (!d) {
        const f = t.backgroundGradientStrategy;
        u.setAttribute("x2", f === "vertical" ? "0" : "1"), u.setAttribute("y2", f === "horizontal" ? "0" : "1");
      }
      for (const { offset: f, color: g, opacity: y } of h) {
        const m = n.createElementNS(et, "stop");
        m.setAttribute("offset", String(f)), m.setAttribute("stop-color", g), y !== void 0 && y < 1 && m.setAttribute("stop-opacity", String(y)), u.appendChild(m);
      }
      c = n.createElementNS(et, "defs"), c.appendChild(u), i.insertBefore(c, i.firstChild), l.setAttribute("fill", "url(#sb-export-background)");
    }
    i.insertBefore(l, c ? c.nextSibling : i.firstChild), s = l;
  }
  const r = t?.backgroundGrain, a = Number(r?.opacity);
  if (r && Number.isFinite(a) && a > 0) {
    const l = (g, y, m, b) => typeof g == "number" && Number.isFinite(g) ? Math.min(Math.max(g, y), m) : b, c = n.createElementNS(et, "filter");
    c.setAttribute("id", "sb-export-grain"), c.setAttribute("filterUnits", "userSpaceOnUse"), ["x", "y", "width", "height"].forEach((g, y) => c.setAttribute(g, String(e[y])));
    const h = n.createElementNS(et, "feTurbulence");
    h.setAttribute("type", "fractalNoise"), h.setAttribute("baseFrequency", String(l(r.frequency, 0.2, 2, 0.9))), h.setAttribute("numOctaves", "2"), h.setAttribute("seed", String(Math.round(l(r.seed, 0, 9999, 1)))), h.setAttribute("stitchTiles", "stitch");
    const d = n.createElementNS(et, "feColorMatrix");
    d.setAttribute("type", "saturate"), d.setAttribute("values", "0"), c.append(h, d);
    const u = n.createElementNS(et, "defs");
    u.appendChild(c);
    const p = _o(n, e);
    p.setAttribute("data-background-grain", ""), p.setAttribute("filter", "url(#sb-export-grain)"), p.setAttribute("opacity", String(Math.min(a, 0.3))), p.setAttribute("pointer-events", "none");
    const f = s ? s.nextSibling : i.firstChild;
    i.insertBefore(u, f), i.insertBefore(p, u.nextSibling);
  }
}
function Jc(i) {
  i.querySelectorAll("g[data-sb-backdrop]").forEach((t) => t.remove());
}
function _o(i, t) {
  const e = i.createElementNS(et, "rect");
  return e.setAttribute("x", String(t[0])), e.setAttribute("y", String(t[1])), e.setAttribute("width", String(t[2])), e.setAttribute("height", String(t[3])), e;
}
function Qc(i) {
  const t = Array.isArray(i?.backgroundGradientStops) ? i.backgroundGradientStops.filter((n) => n && sn.test(String(n.color).trim()) && Number.isFinite(n.offset)).map((n) => ({ offset: Math.min(Math.max(n.offset, 0), 1), color: String(n.color).trim(), ...Number.isFinite(n.opacity) ? { opacity: Math.min(Math.max(n.opacity, 0), 1) } : {} })) : [];
  if (t.length > 1) return t;
  const e = Array.isArray(i?.backgroundGradientColors) ? i.backgroundGradientColors.filter((n) => sn.test(String(n))) : [];
  return e.map((n, o) => ({ offset: o / (e.length - 1), color: n }));
}
const He = "data-export-omit", th = "data-export-never";
function eh(i) {
  const t = i.nodes?.allNodes ?? [];
  if (typeof i.governanceOf != "function" || t.length === 0) return [];
  const e = /* @__PURE__ */ new Set();
  for (const s of t)
    i.governanceOf(s)?.capabilities?.exportable === !1 && e.add(s.id);
  if (e.size === 0) return [];
  const n = [], o = (s) => {
    s && typeof s.setAttribute == "function" && n.push(s);
  };
  for (const s of t) {
    e.has(s.id) && o(s.svgGroup?.node);
    for (const r of s.connector?.getConnections?.() ?? []) {
      if (!e.has(s.id) && !e.has(r?.target?.id)) continue;
      const a = r.connectable;
      o(a?.connector?.node), o(a?.hitArea?.node), o(a?.label?.node), o(a?.labelBg?.node);
    }
  }
  return n;
}
function nh(i, t, e) {
  const n = Array.from(t.querySelectorAll("g[data-board-chrome]"));
  if (!n.length) return [];
  const o = i?.boardChromes instanceof Set ? Array.from(i.boardChromes) : [], s = [];
  for (const r of n) {
    if (r.hasAttribute("data-board-badges")) continue;
    const a = r.getAttribute("data-board-scope") ?? "main", l = n.find((h) => h.hasAttribute("data-board-badges") && (h.getAttribute("data-board-scope") ?? "main") === a) ?? null, c = o.find((h) => h.scope === a && !h.draft);
    if (e || !c || r.hasAttribute("data-workshop-draft")) {
      r.remove(), l?.remove();
      continue;
    }
    try {
      c.paintPlain(r, l);
      const h = c.plainBox();
      h && [h.x, h.y, h.width, h.height].every(Number.isFinite) && s.push(h);
    } catch {
      r.remove(), l?.remove();
    }
  }
  return s;
}
function Mn(i, t = {}, e) {
  return Rn(i, t, [], e);
}
function Rn(i, t, e, n, o) {
  const s = i.canvas;
  if (!s) {
    const a = "";
    return n?.(a), a;
  }
  const r = eh(i);
  try {
    for (const g of r) g.setAttribute(He, "");
    let a;
    try {
      a = s.node.cloneNode(!0);
    } finally {
      for (const g of r) g.removeAttribute(He);
    }
    const l = [
      // All svg.select.js overlays (handles, rotate handle, bounding rect,
      // selection shape) — matched by prefix so none are missed.
      '[class*="svg_select"]',
      ".connection-handle",
      // node drag-to-connect plugs
      ".connection-handle-hit",
      // and their invisible hit circles
      ".sb-entered-group",
      // the dashed outline round a group being edited member by member
      ".connector-handle",
      // line endpoint drag handles (distinct class!)
      ".connector-handle-glyph",
      // the marks on those handles (follows / pinned / free)
      "[data-sb-effect]",
      // a ripple or glow playing on a note (core/effects): transient, never part of the slate
      ".line-tool-preview",
      // the line tool's line while drawing
      ".line-tool-tip",
      // UI chrome that shouldn't appear in an exported diagram:
      ".comment-badge",
      // comment-count badges (rendered in the node group)
      ".node-link-badge",
      // link indicator badge (also in the node group)
      // A playing video's player and its close button: a picture shows the poster
      // with its play button and caption (kept: they are the media note's look).
      ".media-note-player",
      ".media-note-close",
      ".media-note-open",
      // a shown gamma's "Open in Gamma" button (its caption names the address)
      ".node-cog",
      // selection toolbar (delete/connect/cog pill)
      ".node-toolbar",
      ".line-cog",
      // line selection pill (delete/cog) — parallel to the node cog
      ".line-toolbar",
      "#slate-coordinates",
      // Connector hit areas: invisible wide paths used only for click detection
      // (attribute-tagged, so the class selectors above miss them). Not visible
      // content — strip them so the export has no near-invisible cruft / bbox skew.
      '[connectortype="hitarea"]',
      // Layers drawn for the view and never part of the slate: the agents at work, their pointers (and edge markers) and
      // the ghosts of what they suggest. Nothing an agent has not had kept is part of the slate, so no picture shows it.
      // They are named by this one attribute, not by their own, so the canvas entry names nothing of the agents' drawing
      // (that stays in slateboxjs/presence).
      `[${th}]`,
      // Notes left out of exports by their host, and their lines.
      `[${He}]`
    ];
    for (const g of Array.from(a.querySelectorAll(`[${ae}]`))) g.removeAttribute(ae);
    for (const g of l)
      a.querySelectorAll(g).forEach((m) => m.remove());
    const c = nh(i, a, !!(t.backgroundOnly || t.nodes));
    if (t.noBackground) {
      const g = a.querySelector("rect[data-background]");
      g && g.remove();
    }
    if (t.backgroundOnly)
      a.querySelectorAll("[data-node-id]").forEach((y) => y.remove());
    else if (t.nodes) {
      const g = new Set(
        t.nodes.map((m) => typeof m == "string" ? m : m.id)
      );
      a.querySelectorAll("[data-node-id]").forEach((m) => {
        const b = m.getAttribute("data-node-id");
        b && !g.has(b) && m.remove();
      });
    }
    const h = t.frame, d = !!(h && [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.width > 0 && h.height > 0);
    if (d) {
      a.setAttribute("viewBox", `${h.x} ${h.y} ${h.width} ${h.height}`);
      const g = t.size && /^\d+(?:\.\d+)?(?:in|cm|mm|pt|px)?$/.test(t.size.width) && /^\d+(?:\.\d+)?(?:in|cm|mm|pt|px)?$/.test(t.size.height) ? t.size : null;
      a.setAttribute("width", g ? g.width : String(h.width)), a.setAttribute("height", g ? g.height : String(h.height)), a.setAttribute("preserveAspectRatio", "xMidYMid meet");
    }
    if (!d) try {
      const g = a.querySelectorAll("[data-node-id]");
      if (g.length > 0) {
        let m = 1 / 0, b = 1 / 0, w = -1 / 0, x = -1 / 0;
        for (const v of Array.from(g)) {
          const A = v.getAttribute("data-node-id"), C = i.nodes?.one?.(A)?.options;
          if (!C) continue;
          const T = C.x || 0, _ = C.y || 0, k = C.width || 0, N = C.height || 0, O = Number(
            typeof C.rotate == "object" ? C.rotate?.rotationAngle : C.rotate
          ) || 0;
          if (O) {
            const P = T + k / 2, E = _ + N / 2, M = O * Math.PI / 180, R = Math.cos(M), z = Math.sin(M);
            for (const [L, U] of [
              [T, _],
              [T + k, _],
              [T + k, _ + N],
              [T, _ + N]
            ]) {
              const F = L - P, j = U - E, Q = P + F * R - j * z, W = E + F * z + j * R;
              m = Math.min(m, Q), b = Math.min(b, W), w = Math.max(w, Q), x = Math.max(x, W);
            }
          } else
            m = Math.min(m, T), b = Math.min(b, _), w = Math.max(w, T + k), x = Math.max(x, _ + N);
        }
        for (const v of c)
          m = Math.min(m, v.x), b = Math.min(b, v.y), w = Math.max(w, v.x + v.width), x = Math.max(x, v.y + v.height);
        if (isFinite(m) && w > m) {
          const v = w - m + 80, A = x - b + 40 * 2;
          a.setAttribute(
            "viewBox",
            `${m - 40} ${b - 40} ${v} ${A}`
          ), a.setAttribute("width", String(Math.round(v))), a.setAttribute("height", String(Math.round(A))), a.setAttribute("preserveAspectRatio", "xMidYMid meet");
        }
      }
    } catch {
    }
    t.noBackground ? Jc(a) : Kc(a, i.options?.containerStyle);
    const u = ke(t);
    if (u !== "canvas" || t.a11y) {
      const g = Vl();
      g ? g.finishForMode(i, a, { mode: u, embedFonts: t.embedFonts, a11y: t.a11y, keepRoles: t.keepRoles }, e) : e.push(`The ${u} export is not loaded yet, so this is the canvas as drawn: call loadExportModes() first, or use exportSVGFile.`);
    }
    o?.(a);
    let f = new XMLSerializer().serializeToString(a);
    return f = `<?xml version="1.0" encoding="UTF-8"?>
` + f, n?.(f), f;
  } catch (a) {
    console.error("EXPORT_DEBUG: SVG export failed:", a);
    const l = "";
    return n?.(l), l;
  }
}
const ko = typeof TextEncoder < "u" ? new TextEncoder() : null, gs = (i) => ko ? ko.encode(i).length : unescape(encodeURIComponent(i)).length;
function oh(i, t = {}) {
  let e = [];
  return Rn(i, { ...t, mode: "canvas", a11y: void 0, embedFonts: void 0 }, [], void 0, (n) => {
    e = de(n);
  }), e;
}
function ms(i, t = {}) {
  const e = [], n = Rn(i, t, e), o = gs(n), s = fs(ke(t), o);
  return s && e.push(s), { svg: n, bytes: o, warnings: e };
}
async function ih(i, t = {}) {
  const { inlineImages: e, ...n } = t;
  ps(n) && await Sn();
  const o = ms(i, n);
  if (!e || !o.svg || !ge(o.svg)) return o;
  const s = await Nn(o.svg), r = gs(s), a = o.warnings.filter((c) => !/linked, not embedded/.test(c) && !/^The file is .* MB/.test(c));
  ge(s) && a.push("Some pictures could not be read and stay linked, not embedded.");
  const l = fs(ke(n), r);
  return l && a.push(l), { svg: s, bytes: r, warnings: a };
}
const $e = Object.freeze({ pictures: 40, bytes: 8 * 1024 * 1024, timeoutMs: 5e3 });
function ge(i) {
  return /<image\b[^>]*?\s(?:xlink:)?href="(?!data:)[^"]+"/.test(i);
}
async function Nn(i, t = globalThis.fetch) {
  if (!t || typeof FileReader > "u") return i;
  const e = /(<image\b[^>]*?\s(?:xlink:)?href=")([^"]+)(")/g, n = /* @__PURE__ */ new Set();
  for (const a of i.matchAll(e)) {
    const l = a[2].replace(/&amp;/g, "&");
    !/^data:/i.test(l) && n.size < $e.pictures && n.add(l);
  }
  if (!n.size) return i;
  const o = typeof document < "u" ? document.baseURI : void 0, s = async (a) => {
    let l;
    try {
      l = new URL(a, o);
    } catch {
      return null;
    }
    if (l.protocol !== "https:" && l.protocol !== "http:") return null;
    const c = typeof AbortController < "u" ? new AbortController() : null, h = setTimeout(() => c?.abort(), $e.timeoutMs);
    try {
      const d = await t(l.href, { mode: "cors", credentials: "omit", signal: c?.signal });
      if (!d.ok) return null;
      const u = await d.blob();
      return !u.size || u.size > $e.bytes || !/^image\//.test(u.type) ? null : await new Promise((p) => {
        const f = new FileReader();
        f.onload = () => p(typeof f.result == "string" ? f.result : null), f.onerror = () => p(null), f.readAsDataURL(u);
      });
    } catch {
      return null;
    } finally {
      clearTimeout(h);
    }
  }, r = /* @__PURE__ */ new Map();
  return await Promise.all([...n].map(async (a) => {
    const l = await s(a);
    l && r.set(a, l);
  })), r.size ? i.replace(e, (a, l, c, h) => {
    const d = r.get(c.replace(/&amp;/g, "&"));
    return d ? `${l}${d}${h}` : a;
  }) : i;
}
async function ys(i, t = {}, e) {
  const n = t.mode ?? (t.embedFonts?.length ? "portable" : void 0);
  ps({ ...t, mode: n }) && await Sn();
  const o = Mn(i, { ...t, mode: n, size: void 0 }), s = o && ge(o) ? await Nn(o) : o;
  if (!s) {
    const a = t.asBinary ? new Blob() : "";
    return e?.(a), a;
  }
  const r = t.scale || 2;
  try {
    const a = i.canvas;
    let l, c;
    const h = s.match(
      /viewBox="[\d.\-]+\s+[\d.\-]+\s+([\d.\-]+)\s+([\d.\-]+)"/
    );
    if (h)
      l = parseFloat(h[1]), c = parseFloat(h[2]);
    else {
      const b = a.viewbox();
      l = b.width, c = b.height;
    }
    const d = l * r, u = c * r, p = document.createElement("canvas");
    p.width = d, p.height = u;
    const f = p.getContext("2d");
    t.alpha || (f.fillStyle = i.options.containerStyle?.backgroundColor || "#ffffff", f.fillRect(0, 0, d, u));
    const g = new Image(), y = new Blob([s], {
      type: "image/svg+xml;charset=utf-8"
    }), m = URL.createObjectURL(y);
    return new Promise((b, w) => {
      g.onload = () => {
        if (f.drawImage(g, 0, 0, d, u), URL.revokeObjectURL(m), t.asBinary)
          p.toBlob(
            (x) => {
              const v = x || new Blob();
              e?.(v), b(v);
            },
            "image/png"
          );
        else {
          const x = p.toDataURL("image/png"), v = t.base64 ? x.split(",")[1] : x;
          e?.(v), b(v);
        }
      }, g.onerror = (x) => {
        URL.revokeObjectURL(m), console.error("EXPORT_DEBUG: PNG rendering failed:", x);
        const v = t.asBinary ? new Blob() : "";
        e?.(v), b(v);
      }, g.src = m;
    });
  } catch (a) {
    console.error("EXPORT_DEBUG: PNG export failed:", a);
    const l = t.asBinary ? new Blob() : "";
    return e?.(l), l;
  }
}
const sh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  exportPNG: ys,
  exportSVG: Mn,
  exportSVGFile: ih,
  exportSVGReport: ms,
  fontsUsed: oh,
  hasOutsidePictures: ge,
  inlinePictures: Nn,
  loadExportModes: Sn
}, Symbol.toStringTag, { value: "Module" })), rh = /* @__PURE__ */ new Set([4401, 4403]);
function ah(i) {
  try {
    let t = i.replace(/-/g, "+").replace(/_/g, "/");
    for (; t.length % 4; ) t += "=";
    const e = globalThis.atob, n = e ? e(t) : globalThis.Buffer?.from(t, "base64").toString("binary");
    if (typeof n != "string") return null;
    const o = Uint8Array.from(n, (s) => s.charCodeAt(0));
    return new TextDecoder().decode(o);
  } catch {
    return null;
  }
}
function lh(i) {
  if (typeof i != "string" || !i) return null;
  const t = i.indexOf(".");
  if (t <= 0) return null;
  const e = ah(i.slice(0, t));
  if (!e) return null;
  try {
    const n = JSON.parse(e);
    return !n || typeof n != "object" || n.v !== 2 ? null : {
      v: 2,
      room: typeof n.room == "string" ? n.room : void 0,
      // Anything but an explicit write grant is read: the relay enforces the same.
      role: n.role === "write" ? "write" : "read",
      exp: typeof n.exp == "number" && Number.isFinite(n.exp) ? n.exp : void 0
    };
  } catch {
    return null;
  }
}
function To(i) {
  const t = i && typeof i == "object" ? i : {};
  if (typeof t.token == "string" && t.token) {
    const n = lh(t.token), o = typeof t.exp == "number" && Number.isFinite(t.exp) ? t.exp : n?.exp ?? null;
    return {
      params: { token: t.token },
      // A token the engine cannot read is still sent (the relay decides), but grants
      // nothing here: the screen stays read-only until a readable write token arrives.
      role: n?.role ?? "read",
      exp: o,
      kind: "token"
    };
  }
  const e = {};
  for (const [n, o] of Object.entries(t))
    n === "token" || n === "exp" || o != null && (e[n] = String(o));
  return {
    params: e,
    // Legacy credentials carry no role: the relay lets them write, as before.
    role: "write",
    exp: null,
    kind: Object.keys(e).length ? "legacy" : "none"
  };
}
function ch(i) {
  if (!i || typeof i != "object") return null;
  const t = i, e = t.websocketParams && typeof t.websocketParams == "object" ? t.websocketParams : t;
  return typeof e.token == "string" && e.token || typeof e.bearer == "string" && e.bearer ? e : null;
}
function ht(i, t) {
  if (i.t !== t.t) return i.t - t.t;
  if (i.c !== t.c) return i.c - t.c;
  const e = i.k ?? "", n = t.k ?? "";
  return e < n ? -1 : e > n ? 1 : 0;
}
const nt = "onSlateReplaced", Mo = /* @__PURE__ */ new Set([
  "onZoom",
  "onCanvasMove",
  "onFollowMeChanged",
  "onSlateFollowMeChanged",
  "onSlateHuddleChanged",
  "onCursorMoved",
  "onPresenceChanged",
  "onMouseMoved"
]);
function Bt(i, t) {
  return {
    t: typeof t.timestamp == "number" ? t.timestamp : 0,
    c: typeof t.clientID == "number" ? t.clientID : 0,
    k: i
  };
}
function Ro(i) {
  if (i.type !== "addRelationship" && i.type !== "removeRelationship") return null;
  const t = i.data?.id;
  return typeof t == "string" && t ? t : null;
}
const No = (i, t) => ht(Bt(i.key, i.pkg), Bt(t.key, t.pkg)), ot = "onNoteTraded", hh = 5e3, Ue = (i) => "trade:" + i;
function Jt(i, t) {
  if (!i || i.type === nt || i.type === ot) return i;
  const e = i.data;
  if (!e || typeof e != "object") return i;
  if (Array.isArray(e)) {
    const r = e.filter((a) => a?.id !== t);
    return r.length === e.length ? i : r.length ? { ...i, data: r } : null;
  }
  const n = i.type === "onNodeAdded" && e.options && !e.nodeOptions;
  if (e.id === t && !n) return null;
  let o = e;
  for (const r of ["nodeOptions", "nodes"]) {
    const a = o[r];
    if (Array.isArray(a)) {
      const l = a.filter((c) => c?.id !== t);
      l.length !== a.length && (o = { ...o, [r]: l });
    } else a && typeof a == "object" && a.id === t && (o = { ...o, [r]: [] });
  }
  return o === e ? i : ["nodeOptions", "nodes"].every((r) => !Array.isArray(o[r]) || o[r].length === 0) && !n ? null : { ...i, data: o };
}
const dh = 500;
function Oo(i) {
  return `${i.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
}
const uh = 2 * 60 * 1e3, Po = 60 * 1e3, Do = 3, Io = 30 * 1e3;
function fh(i, t) {
  const e = /* @__PURE__ */ new Set(["set", "delete", "clear"]);
  return new Proxy(i, {
    get(n, o) {
      if (typeof o == "string" && e.has(o) && !t())
        return () => {
        };
      const s = Reflect.get(n, o, n);
      return typeof s == "function" ? s.bind(n) : s;
    }
  });
}
function ph(i) {
  const t = globalThis.WebSocket;
  return typeof t != "function" ? null : class extends t {
    set onmessage(n) {
      super.onmessage = n ? (o) => typeof o.data == "string" ? i(o.data) : n.call(this, o) : null;
    }
    get onmessage() {
      return super.onmessage;
    }
  };
}
const We = /* @__PURE__ */ new Set(["onNodeToFront", "onNodeToBack"]), Lo = "node-order";
class bs {
  constructor(t, e = {}) {
    this.doc = null, this.provider = null, this.collabMap = null, this.awareness = null, this.isConnected = !1, this.clientID = 0, this.cursorElements = /* @__PURE__ */ new Map(), this._cursorMoveHandler = null, this._cursorTrackingNode = null, this._cursorSweepTimer = null, this._cursorLastSeen = /* @__PURE__ */ new Map(), this.clock = 0, this.baseline = null, this.applying = null, this.synced = !1, this.trades = /* @__PURE__ */ new Map(), this.tradeTruth = /* @__PURE__ */ new Map(), this.tradesThrough = 0, this.tradeLines = /* @__PURE__ */ new Map(), this.tradeFixTimer = null, this.ownTrades = /* @__PURE__ */ new Map(), this.fromRecord = /* @__PURE__ */ new Set(), this.lineStamps = /* @__PURE__ */ new Map(), this.hostChangeAt = 0, this.credentials = To(void 0), this.role = "write", this.renewTimer = null, this.renewing = null, this.renewAsk = 0, this.authFailures = 0, this.relayGaveUp = !1, this.renewedInPlace = !1, this.heldForRoom = [], this._relayRefusedSaid = !1, this.slate = t, this.options = {
      wsUrl: "ws://localhost:1234",
      roomName: "default-slate",
      userName: "",
      // empty = no label rendered (see renderCursor); hosts pass real names via onInitCollaboration
      userColor: "#" + Math.floor(Math.random() * 16777215).toString(16),
      ...e
    };
  }
  /**
   * The relay answered with words instead of a Yjs message. It does so only when it
   * refuses the connection ("Unauthenticated": the room's sign-in was missing, wrong
   * or too old), and it then never syncs this socket. Say so once, stop this provider
   * from waiting on (or reconnecting to) a socket that will never sync, and report
   * the status, instead of the collaboration library throwing "Unexpected end of
   * array" for every such frame.
   */
  relayRefused(t) {
    if (/unauthenticated|forbidden|expired/i.test(t)) {
      if (this.refreshFn() && !this.relayGaveUp && this.authFailures < Do) {
        this.renewAndReconnect("refused");
        return;
      }
      this.giveUpOnRelay(t);
    }
  }
  giveUpOnRelay(t) {
    this.relayGaveUp = !0, this.heldForRoom = [], this.clearRenewTimer(), this._relayRefusedSaid || (this._relayRefusedSaid = !0, console.warn(
      "COLLAB: the collaboration relay refused this connection (" + t.slice(0, 40) + "). Live editing with others is off until the page is opened again."
    ));
    try {
      this.provider?.disconnect();
    } catch {
    }
  }
  /**
   * Initialize collaboration.
   * Requires yjs and y-websocket to be installed.
   */
  async init(t) {
    t && Object.assign(this.options, t), this.relayGaveUp = !1, this.renewedInPlace = !1, this.authFailures = 0;
    try {
      const e = this.options.Y || await import(
        /* @vite-ignore */
        "yjs"
      ), n = this.options.WebsocketProvider || (await import(
        /* @vite-ignore */
        "y-websocket"
      )).WebsocketProvider;
      if (!this.slate?.options) return;
      this.doc = new e.Doc(), this.clientID = this.doc.clientID;
      let o;
      const s = this.slate.options.events?.onInitCollaboration;
      if (s)
        try {
          o = await s(this.clientID.toString()) || void 0;
        } catch (l) {
          console.warn(
            "COLLAB_DEBUG: onInitCollaboration threw; using static options",
            l
          );
        }
      if (!this.slate?.options) {
        this.doc?.destroy?.(), this.doc = null;
        return;
      }
      o && (this.userBaseData = o, o.websocketUrl && (this.options.wsUrl = o.websocketUrl), o.websocketParams && (this.options.wsParams = o.websocketParams), typeof o.refreshWebsocketParams == "function" && (this.options.refreshWebsocketParams = o.refreshWebsocketParams), o.userName && (this.options.userName = o.userName), o.color && (this.options.userColor = o.color), o.personKey && (this.options.personKey = String(o.personKey))), this.useCredentials(this.options.wsParams), this.collabMap = fh(this.doc.getMap("collabPackages"), () => this.canWriteRoom()), this.collabMap.observe((l) => {
        l.transaction.local || this.applyRemoteChanges(l.keysChanged);
      });
      const r = ph((l) => this.relayRefused(l));
      this.provider = new n(
        this.options.wsUrl,
        this.options.roomName,
        this.doc,
        {
          connect: !0,
          params: { ...this.credentials.params },
          ...r ? { WebSocketPolyfill: r } : {}
        }
      ), this.provider.on?.("connection-close", (l) => this.connectionClosed(l)), this.scheduleRenewal(), this.awareness = this.provider.awareness, this.awareness.setLocalStateField("user", {
        name: this.options.userName,
        color: this.options.userColor,
        ...this.options.personKey ? { key: this.options.personKey } : {}
      });
      const a = () => {
        const l = this.getCollabUsers();
        this.options.onAwarenessChange?.(l), this.slate.options.events?.onCollaborationUsersChanged?.(l), this.renderRemoteCursors(l);
      };
      this.awareness.on("change", a), this.awareness.on(
        "update",
        ({
          added: l,
          updated: c,
          removed: h
        }) => {
          const d = Date.now();
          for (const u of l) this._cursorLastSeen.set(u, d);
          for (const u of c) this._cursorLastSeen.set(u, d);
          for (const u of h) this._cursorLastSeen.delete(u);
        }
      ), this.setupCursorTracking(), this.getCollabUsers().length > 0 && a(), this.provider.on("status", (l) => {
        this.isConnected = l.status === "connected", l.status !== "connected" && (this.synced = !1), l.status !== "connected" && this.clearRemoteCursors(), this.options.onStatusChange?.(l.status);
      }), this.provider.on("sync", (l) => this.roomSynced(l)), this.provider.synced && this.roomSynced(!0), this._cursorSweepTimer = setInterval(() => {
        this.slate?.canvas && this.awareness && this.renderRemoteCursors(this.getCollabUsers());
      }, 4e3), console.log(
        "COLLAB_DEBUG: Initialized collaboration for room",
        this.options.roomName,
        "clientID:",
        this.clientID
      );
    } catch (e) {
      const n = e;
      n.code === "MODULE_NOT_FOUND" || n.message?.includes("Cannot find module") ? console.warn(
        "COLLAB_DEBUG: yjs/y-websocket not installed. Collaboration disabled.",
        "Install with: npm install yjs y-websocket"
      ) : console.error("COLLAB_DEBUG: Failed to initialize collaboration:", n);
    }
  }
  /**
   * Execute collab packages locally (from Invoker).
   */
  invoke(t) {
    const e = Array.isArray(t) ? t : [t];
    for (const n of e)
      this.slate.screenGovernedPackage?.(n.type, n.data) !== null && (this.exe(n), this.slate.recordUndoFor?.(n.type));
  }
  /**
   * Send collab packages to remote peers.
   *
   * v1 contract: every send() surfaced back to the host through
   * `onSlateChanged` (the yjs local-echo drove the app's save flow), so
   * emit for each package after transmitting — the host's persistence
   * depends on it even when no collab server is connected.
   */
  send(t) {
    const e = (Array.isArray(t) ? t : [t]).flatMap((n) => {
      const o = this.slate.screenGovernedPackage?.(n.type, n.data);
      if (o === null) return [];
      const s = o === void 0 || o === n.data ? n : { ...n, data: o };
      if (We.has(s.type) && !Array.isArray(s.data?.order)) {
        const r = (this.slate.nodes?.allNodes || []).map((a) => a.id ?? a.options?.id);
        return [{ ...s, data: { ...s.data, order: r } }];
      }
      return [s];
    });
    if (this.collabMap && this.canWriteRoom())
      for (const n of e) this.writeToRoom(n, Oo(n));
    else if (this.collabMap && this.role === "read")
      for (const n of e) {
        if (this.heldForRoom.length >= dh) break;
        this.heldForRoom.push({ key: Oo(n), pkg: n });
      }
    else
      console.log(
        "COLLAB_DEBUG: send() before collab init — emitting locally only"
      );
    for (const n of e)
      this.slate.emitSlateChange?.(n.type, n.data);
  }
  /** Write one package to the room under this key (send(), or held packages once the role turns write). */
  writeToRoom(t, e) {
    for (const s of this.fromRecord) Jt(t, s) !== t && this.fromRecord.delete(s);
    for (const s of this.staleTradesIn(t)) this.tellRoomOfTrade(s);
    if (t.type === nt) {
      const s = this.tick(), r = [...this.ownTrades.keys()], a = r.length && t.data && typeof t.data == "object" ? { ...t.data, held: r } : t.data, l = { ...t, data: a, clientID: this.clientID, timestamp: s }, c = () => {
        this.pruneBeforeSlateReplacement(), this.collabMap.set(e, l);
      };
      this.doc ? this.doc.transact(c) : c(), this.adoptBaseline({ t: s, c: this.clientID, k: e }), this.run(async () => {
        const h = this.beforeRemote();
        await this.dropRoomCards(new Set(r)), this.afterRemote(h);
      });
      return;
    }
    t.type === "onLinePropertiesChanged" && this.pruneSupersededLineProperty(t.data);
    const n = { ...t, clientID: this.clientID, timestamp: this.tick() }, o = Ro(t);
    if (o && this.lineStamps.set(o, { t: n.timestamp, c: this.clientID, k: e }), t.type === "onNodeTextChanged" && typeof t.data?.text == "string" ? this.storeNodeText(e, n) : We.has(t.type) ? this.storeNodeOrder(n) : this.collabMap.set(e, n), t.type === "onNodeDeleted") {
      const s = t.data?.id;
      s != null && this.pruneNodePackages(s);
    }
  }
  /**
   * The role in hand has settled after a renewal. Turned write: the packages held while it was read go to the
   * room in the order they were made, each under the key it was given when held, and a key the room already
   * has is not written again (a second settle, or a flush racing a reconnect, writes nothing twice). The
   * host's save already has them, and a note the room adds that a screen already has is not drawn twice.
   * `dropIfRead`: the answer to a join (accessChanged) came back without write, so what was held is let go.
   */
  settleHeld(t = !1) {
    if (this.heldForRoom.length) {
      if (this.canWriteRoom() && this.collabMap) {
        const e = this.heldForRoom;
        this.heldForRoom = [];
        for (const { key: n, pkg: o } of e)
          this.collabMap.has(n) || this.writeToRoom(o, n);
        return;
      }
      (t || !this.collabMap) && (this.heldForRoom = []);
    }
  }
  /**
   * Packages arrived from the room: one edit from a person on the slate, or the
   * whole room when this client joins.
   *
   * They are applied in the order they were written, one after the other, each
   * waiting until the notes before it are drawn. Yjs hands them over grouped by
   * the client that wrote them, not by time, and a note is built a moment after
   * it is added: applied as they came, in one go, a rename reached a note that
   * was not drawn yet and was lost, and a replacement written by one client
   * could land on top of later work by another.
   */
  applyRemoteChanges(t) {
    const e = [], n = /* @__PURE__ */ new Set();
    let o = !1;
    for (const a of t) {
      const l = this.collabMap.get(a);
      if (l) {
        if (this.sawTime(l.timestamp), l.type === nt) {
          o = !0;
          continue;
        }
        l.type !== ot && (e.push({ key: a, pkg: l }), l.type === "onNodeTextChanged" && typeof l.data?.text == "string" && n.add(l.data.id));
      }
    }
    if (o) {
      const a = this.newestReplacement(), l = this.knownBaseline();
      if (a && (!l || ht(a.stamp, l) > 0)) {
        this.run(() => this.rebuildFrom(a));
        return;
      }
      this.dropOlderReplacements(a);
    }
    if (e.length === 0) {
      this.scheduleTradeFix();
      return;
    }
    e.sort(No);
    const s = this.latestLabels(n), r = e.some(({ pkg: a }) => !Mo.has(a.type));
    this.run(() => {
      const a = r ? this.beforeRemote() : null, l = this.applyInOrder(e, s), c = () => {
        this.scheduleTradeFix(), r && this.afterRemote(a), this.slate?.viewCull?.refresh();
      };
      if (l) return l.then(c);
      c();
    });
  }
  // Old clients gave every label edit a separate key. Even an untouched
  // pre-upgrade room must replay its latest stored label on a late join.
  latestLabels(t) {
    const e = /* @__PURE__ */ new Map();
    return t.size && this.collabMap.forEach((n, o) => {
      if (n.type !== "onNodeTextChanged" || typeof n.data?.text != "string" || !t.has(n.data.id)) return;
      const s = e.get(n.data.id), r = n.timestamp ?? 0;
      (!s || r > s.timestamp || r === s.timestamp && o > s.key) && e.set(n.data.id, { key: o, timestamp: r });
    }), new Map([...e].map(([n, o]) => [n, o.key]));
  }
  /**
   * Apply packages in the given order. Returns nothing when all of them could be
   * applied at once, or a promise when one had to wait for notes to be drawn or
   * for a document load to finish.
   */
  applyInOrder(t, e, n = 0, o = -1) {
    for (let s = n; s < t.length; s++) {
      if (!this.collabMap || !this.slate) return;
      const r = o === s ? null : this.slate.whenBuilt?.();
      if (r) return r.then(() => this.applyInOrder(t, e, s, s));
      const { key: a } = t[s];
      let { pkg: l } = t[s];
      const c = this.screenTraded(l);
      if (!c || this.staleLineChange(a, c)) continue;
      if (l = c, l.type === "onNodeTextChanged" && typeof l.data?.text == "string" && e.get(l.data.id) !== a) {
        const { text: d, ...u } = l.data;
        if (!Object.keys(u).some((p) => p !== "id")) continue;
        l = { ...l, data: u };
      }
      let h;
      try {
        h = this.applyRoomPackage(l);
      } catch (d) {
        console.warn("COLLAB_DEBUG: A package from the room could not be applied:", l.type, d);
      }
      if (h && typeof h.then == "function")
        return h.then(
          () => this.applyInOrder(t, e, s + 1),
          () => this.applyInOrder(t, e, s + 1)
        );
    }
  }
  /**
   * Rebuild the slate from a whole-slate replacement in the room, then apply
   * everything else the room holds, in the order it was written. Those packages
   * were written by people who had not seen the replacement yet, or after it, so
   * they belong on top of it: this client may have applied some of them before,
   * and the replacement has just removed what they did.
   */
  async rebuildFrom(t) {
    if (!this.collabMap || !this.slate || (await this.slate.whenBuilt?.(), !this.collabMap || !this.slate)) return;
    const e = this.knownBaseline();
    if (e && ht(t.stamp, e) <= 0) return;
    const n = !!this.baseline && this.baseline.c === this.clientID && this.clientID !== 0, o = this.hostChangeAt > 0 && Date.now() - this.hostChangeAt < hh, s = this.beforeRemote(), r = Array.isArray(t.pkg.data?.held) ? t.pkg.data.held : [], a = /* @__PURE__ */ new Map();
    for (const h of [...r, ...this.ownTrades.keys()]) {
      if (typeof h != "string" || a.has(h)) continue;
      const d = this.slate.nodes?.one?.(h);
      a.set(h, d ? D(d.options) : null);
    }
    this.adoptBaseline(t.stamp), this.lineStamps.clear();
    try {
      await this.handleRemotePackage(t.pkg);
    } catch (h) {
      console.warn("COLLAB_DEBUG: The room's replacement could not be applied:", h);
    }
    if (!this.collabMap || !this.slate) return;
    this.adoptBaseline(t.stamp), this.dropOlderReplacements(t);
    for (const [h, d] of a) {
      const u = this.slate.nodes?.one?.(h);
      try {
        d && !u ? await this.handleRemotePackage({ type: "onNodeAdded", data: { id: h, nodeOptions: [{ ...d, id: h }] } }) : !d && u && await this.handleRemotePackage({ type: "onNodeDeleted", data: { id: h, isComment: !1 } });
      } catch (p) {
        console.warn("COLLAB_DEBUG: A note whose trade is on its way could not be kept:", p);
      }
    }
    await this.dropRoomCards(new Set(a.keys()));
    const l = [], c = /* @__PURE__ */ new Set();
    this.collabMap.forEach((h, d) => {
      !h || h.type === nt || h.type === ot || (l.push({ key: d, pkg: h }), h.type === "onNodeTextChanged" && typeof h.data?.text == "string" && c.add(h.data.id));
    }), l.sort(No), await this.applyInOrder(l, this.latestLabels(c)), await this.enforceStaleTrades(), this.afterRemote(s), this.scheduleTradeFix(), (n || o) && this.slate && this.slate.emitSlateChange?.(nt, { action: "superseded" });
  }
  /** Run a batch now if nothing from the room is still being applied, else after it. */
  run(t) {
    const e = () => {
      try {
        return t();
      } catch (s) {
        console.warn("COLLAB_DEBUG: Applying packages from the room failed:", s);
      }
    }, n = this.applying ? this.applying.then(e) : e();
    if (!n) return;
    const o = n.catch((s) => console.warn("COLLAB_DEBUG: Applying packages from the room failed:", s)).then(() => {
      this.applying === o && (this.applying = null);
    });
    this.applying = o;
  }
  /** Resolves when every package received from the room so far has been applied. */
  whenApplied() {
    return this.applying ?? Promise.resolve();
  }
  /** The slate just before packages from the room are applied, for the undo history (see afterRemote). */
  beforeRemote() {
    try {
      return this.slate?.undoRedo?.beforeRemote?.() ?? null;
    } catch {
      return null;
    }
  }
  /**
   * Packages from the room have been applied. The person's undo history takes
   * them in, so a later undo of their own work does not also take away what
   * other people did, before or after that work (see UndoRedo.absorbRemote).
   */
  afterRemote(t) {
    try {
      this.slate?.undoRedo?.absorbRemote?.(t);
    } catch (e) {
      console.warn("COLLAB_DEBUG: Undo history could not take in the room's changes:", e);
    }
  }
  // ─── Trades the server decided ───────────────────────────────────
  /**
   * The host tells of the trades its server has stored (the newest per note) and the workshop
   * revision they are complete through. A trade not heard of before is drawn here at once (the
   * note leaves the canvas, or arrives as the server saved it), as a change from someone else;
   * and when the room has not been told of it (the page that made it went away first), this
   * client tells it a moment later, unless someone else has by then.
   */
  settleTrades(t, e) {
    this.absorbLoadedTrades(), this.learnTrades(t, e, !1);
  }
  /** The workshop revision this screen has every trade drawn through: what its drawing save holds. */
  tradesSettledThrough() {
    return this.absorbLoadedTrades(), this.tradesThrough;
  }
  /**
   * This person's own copy of a traded note was taken away (someone else made the same trade
   * first): the note is drawn again as the server has it, when the server's trade says it is one.
   */
  keepTrade(t) {
    this.tradeTruth.has(t) && this.run(async () => {
      await this.enforceTrade(t);
    });
  }
  /**
   * The page that made a trade heard the server took it: the room is told now. Returns false when
   * the host has told of no trade of this note, so the caller sends its packages as before.
   */
  tellRoomOfTrade(t) {
    return this.absorbLoadedTrades(), this.trades.has(t) ? (this.staleTrade(t) && this.writeTrades([t]), !0) : !1;
  }
  /**
   * A trade of this person's own, of note `id`, is on its way to the server until `answered`
   * settles. Until then this screen's copy of the note is the newest there is: an older trade the
   * server tells of meanwhile is not drawn over it, and the room is not told from it.
   */
  holdTrade(t, e) {
    this.ownTrades.set(t, (this.ownTrades.get(t) ?? 0) + 1);
    const n = () => {
      const o = (this.ownTrades.get(t) ?? 1) - 1;
      o > 0 ? this.ownTrades.set(t, o) : this.ownTrades.delete(t), this.scheduleTradeFix();
    };
    e.then(n, n);
  }
  /**
   * The slate handed its host a change (onSlateChanged), which the host saves. A whole-slate
   * replacement from someone else that this client rebuilds from soon after was not in that save:
   * the host is then handed the slate again, as rebuilt (see rebuildFrom).
   */
  noteHostChange(t) {
    Mo.has(t) || (this.hostChangeAt = Date.now());
  }
  /** The room has been synced with (or lost). */
  roomSynced(t) {
    this.synced = t, t && (this.authFailures = 0), t && this.scheduleTradeFix();
  }
  /**
   * The trades the loaded document records (options.collabTrades), once it is drawn: what that
   * document holds of each traded note is what the note is until the room is told.
   */
  absorbLoadedTrades(t = !1) {
    const e = this.slate?.options, n = e?.collabTrades;
    !n || typeof n != "object" || !t && this.slate.isLoading?.() || (delete e.collabTrades, this.learnTrades(n.trades, n.through, !0));
  }
  learnTrades(t, e, n) {
    if (typeof e == "number" && e > this.tradesThrough && (this.tradesThrough = e), !t || typeof t != "object") return;
    const o = [];
    for (const [s, r] of Object.entries(t)) {
      if (!r || typeof r.r != "number" || r.as !== "card" && r.as !== "note") continue;
      const a = typeof r.id == "string" && r.id ? r.id : s, l = this.trades.get(a);
      if (!(l && l.r >= r.r))
        if (this.trades.set(a, r), this.tradeLines.set(a, r.as === "note" && Array.isArray(r.lines) ? r.lines.filter((c) => c && typeof c.id == "string") : []), n) {
          const c = this.slate?.nodes?.one?.(a);
          this.tradeTruth.set(a, c ? D(c.options) : null), c && this.fromRecord.add(a);
        } else {
          const c = r.as === "note" ? r.note?.options : null;
          this.tradeTruth.set(a, c ? { ...c, id: a } : null), o.push(a);
        }
    }
    o.length && this.run(() => {
      const s = this.beforeRemote();
      return Promise.all(o.map((r) => this.enforceTrade(r))).then(() => this.afterRemote(s));
    }), this.scheduleTradeFix();
  }
  /** The newest trade of `id` the host told of is later than the one the room was told of. */
  staleTrade(t) {
    const e = this.trades.get(t);
    if (!e || !this.collabMap) return !1;
    const n = this.collabMap.get(Ue(t));
    return (n?.type === ot && typeof n.data?.r == "number" ? n.data.r : 0) < e.r;
  }
  staleTradesIn(t) {
    if (this.absorbLoadedTrades(), !this.trades.size || t?.type === ot || t?.type === nt) return [];
    const e = [];
    for (const n of this.trades.keys())
      Jt(t, n) !== t && this.staleTrade(n) && e.push(n);
    return e;
  }
  /** The package less what it says about notes whose trade the room has not been told of. */
  screenTraded(t) {
    if (this.absorbLoadedTrades(), !this.trades.size || !t) return t;
    let e = t;
    for (const n of this.trades.keys()) {
      if (!e) break;
      const o = Jt(e, n);
      o !== e && this.staleTrade(n) && (e = o);
    }
    return e;
  }
  /**
   * A package from the room. The room's half of a trade (an arrival marked `traded`) is the note as
   * the trader had it when the room was told: a screen that drew the note from the server's record
   * (which holds it as the play saved it) takes the half's copy instead, so a move or an edit the
   * trader made before its answer came back is not lost there. Anything else is applied as it is.
   */
  applyRoomPackage(t) {
    const e = t.data;
    if (t.type === "onNodeAdded" && typeof e?.traded == "number" && typeof e.id == "string") {
      const n = e.id, o = this.fromRecord.has(n) && !this.ownTrades.has(n) && !!this.slate?.nodes?.one?.(n);
      if (this.fromRecord.delete(n), o) {
        const s = this.handleRemotePackage({ type: "onNodeDeleted", data: { id: n, isComment: !1 } });
        if (s && typeof s.then == "function")
          return s.then(() => this.handleRemotePackage(t));
      }
    } else t.type === "onNodeDeleted" && typeof e?.traded == "number" && typeof e.id == "string" && this.fromRecord.delete(e.id);
    return this.handleRemotePackage(t);
  }
  /**
   * Take off every note the room's trade records say became a card, unless a newer trade of it is
   * known here, or its trade is on its way (`skip`, and this person's own). A whole-slate
   * replacement is drawn from someone's undo history, which can be older than the trade: the room
   * never brings back a note the server's trade record says is a card.
   */
  async dropRoomCards(t) {
    if (!this.collabMap || !this.slate) return;
    const e = [];
    this.collabMap.forEach((n) => {
      if (n?.type !== ot) return;
      const { trade: o, r: s } = n.data ?? {};
      if (typeof o != "string" || typeof s != "number" || t.has(o) || this.ownTrades.has(o)) return;
      const r = this.trades.get(o);
      if (r && r.r > s) return;
      (n.data.as ?? (r && r.r === s ? r.as : void 0)) === "card" && this.slate.nodes?.one?.(o) && e.push(o);
    });
    for (const n of e)
      try {
        await this.handleRemotePackage({ type: "onNodeDeleted", data: { id: n, isComment: !1 } });
      } catch (o) {
        console.warn("COLLAB_DEBUG: A note the room's trade record says is a card could not be taken off:", o);
      }
  }
  /** Draw note `id` as its trade says, when it is not: take it off, or put it on. */
  enforceTrade(t) {
    if (!this.slate || !this.tradeTruth.has(t) || this.ownTrades.has(t)) return;
    const e = this.tradeTruth.get(t), n = this.slate.nodes?.one?.(t);
    try {
      if (e === null && n) return this.handleRemotePackage({ type: "onNodeDeleted", data: { id: t, isComment: !1 } });
      if (e && !n) {
        this.fromRecord.add(t);
        const o = this.handleRemotePackage({ type: "onNodeAdded", data: { id: t, nodeOptions: [{ ...e, id: t }] } }), s = () => this.joinTradeLines(t);
        return o && typeof o.then == "function" ? o.then(s) : s();
      }
    } catch (o) {
      console.warn("COLLAB_DEBUG: A traded note could not be drawn as the server has it:", o);
    }
  }
  /** Draw the lines the server's record of a trade to a note joined it with (those both of whose notes are here). */
  joinTradeLines(t) {
    const e = [];
    for (const n of this.tradeLines.get(t) ?? [])
      try {
        const o = this.handleRemotePackage({ type: "addRelationship", data: { ...n } });
        o && typeof o.then == "function" && e.push(o);
      } catch (o) {
        console.warn("COLLAB_DEBUG: A traded note's line could not be drawn:", o);
      }
    if (e.length) return Promise.all(e);
  }
  async enforceStaleTrades() {
    for (const t of this.trades.keys())
      this.staleTrade(t) && await this.enforceTrade(t);
  }
  /**
   * Some trade the room has not been told of: tell it in a moment (a second or two, so the page
   * that made the trade, or another screen, usually does first). Only once this client has the
   * room: before that it cannot know what the room was told.
   */
  scheduleTradeFix() {
    this.tradeFixTimer || !this.synced || !this.collabMap || !this.trades.size || [...this.trades.keys()].some((t) => this.staleTrade(t) && !this.ownTrades.has(t)) && (this.tradeFixTimer = setTimeout(() => {
      this.tradeFixTimer = null, !(!this.synced || !this.collabMap) && this.run(async () => {
        await this.enforceStaleTrades();
        const t = [...this.trades.keys()].filter((e) => this.staleTrade(e) && !this.ownTrades.has(e));
        t.length && this.writeTrades(t);
      });
    }, 1e3 + Math.floor(Math.random() * 1e3)));
  }
  /**
   * Tell the room of the trades of these notes, in one step: every package about each note goes,
   * then the note as this screen draws it (its arrival, or its removal), then the record that the
   * room has been told. A client that joins after replays the note from there on.
   */
  writeTrades(t) {
    if (!this.collabMap || !this.synced || !t.length) return;
    const e = () => {
      for (const n of t) {
        const o = this.trades.get(n);
        if (!o) continue;
        const s = [];
        this.collabMap.forEach((d, u) => {
          if (u === Ue(n)) return;
          const p = Jt(d, n);
          p !== d && s.push([u, p]);
        });
        for (const [d, u] of s)
          u ? this.collabMap.set(d, u) : this.collabMap.delete(d);
        const r = o.as === "card" ? null : this.slate?.nodes?.one?.(n), a = o.as === "card" ? null : this.tradeTruth.get(n), l = r ? D(r.options) : a, c = l ? { type: "onNodeAdded", data: { id: n, nodeOptions: { ...l, id: n }, traded: o.r } } : { type: "onNodeDeleted", data: { id: n, isComment: !1, traded: o.r } };
        this.fromRecord.delete(n);
        const h = `${c.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
        if (this.collabMap.set(h, { ...c, clientID: this.clientID, timestamp: this.tick() }), l)
          for (const d of this.tradeLines.get(n) ?? []) {
            const u = `addRelationship_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
            this.collabMap.set(u, { type: "addRelationship", data: { ...d }, clientID: this.clientID, timestamp: this.tick() });
          }
        this.collabMap.set(Ue(n), {
          type: ot,
          data: { trade: n, r: o.r, as: o.as },
          clientID: this.clientID,
          timestamp: this.tick()
        });
      }
    };
    try {
      this.doc ? this.doc.transact(e) : e();
    } catch (n) {
      console.warn("COLLAB_DEBUG: The room could not be told of a trade:", n);
    }
  }
  /**
   * An add or remove of a line from the room that is older than the latest one this
   * screen has made or applied for that line: someone else's move of the line's end
   * that lost to a later one. True means skip it; otherwise it becomes the latest.
   */
  staleLineChange(t, e) {
    const n = Ro(e);
    if (!n) return !1;
    const o = Bt(t, e), s = this.lineStamps.get(n);
    return s && ht(o, s) < 0 ? !0 : (this.lineStamps.set(n, o), !1);
  }
  /** Stamp for a package this client is about to write: later than all it has seen. */
  tick() {
    return this.knownBaseline(), this.clock = Math.max(Date.now(), this.clock + 1), this.clock;
  }
  sawTime(t) {
    typeof t == "number" && t > this.clock && (this.clock = t);
  }
  /**
   * The replacement this slate is built on: the one this client last applied or
   * wrote, or the one the loaded document says it already holds, whichever is
   * later. A document stored after an undo carries that undo's stamp, so the
   * client that loads it keeps the stored document and applies only what the
   * room holds beside the replacement, instead of rebuilding the slate from the
   * room's copy.
   */
  knownBaseline() {
    const t = this.slate?.options?.collabBaseline, e = t && typeof t.t == "number" && t.id === this.slate.options.id ? { t: t.t, c: typeof t.c == "number" ? t.c : 0, k: t.k } : null;
    return e && this.sawTime(e.t), this.baseline ? e ? ht(e, this.baseline) > 0 ? e : this.baseline : this.baseline : e;
  }
  /**
   * The host loaded a document into this slate (loadJSON). If the slate already
   * holds a later replacement than that document says it does (an older version
   * put back by the host), the slate keeps saying so: the next stored document
   * must not send the clients that load it back to the room's copy.
   */
  documentLoaded() {
    this.baseline && this.knownBaseline() === this.baseline && this.adoptBaseline(this.baseline), this.absorbLoadedTrades(!0);
  }
  adoptBaseline(t) {
    this.baseline = t, this.sawTime(t.t);
    const e = this.slate?.options;
    e && (e.collabBaseline = { id: e.id, t: t.t, c: t.c, k: t.k });
  }
  /** The latest whole-slate replacement the room holds. */
  newestReplacement() {
    let t = null;
    return this.collabMap?.forEach((e, n) => {
      if (e?.type !== nt) return;
      const o = Bt(n, e);
      (!t || ht(o, t.stamp) > 0) && (t = { key: n, pkg: e, stamp: o });
    }), t;
  }
  /** Take replacements that lost to a later one out of the room. */
  dropOlderReplacements(t) {
    if (!this.collabMap) return;
    const e = this.knownBaseline(), n = [];
    if (this.collabMap.forEach((s, r) => {
      s?.type !== nt || r === t?.key || e && ht(Bt(r, s), e) < 0 && n.push(r);
    }), n.length === 0) return;
    const o = () => n.forEach((s) => this.collabMap.delete(s));
    try {
      this.doc ? this.doc.transact(o) : o();
    } catch {
    }
  }
  // The room is replayed on every reload, in no fixed order, on top of the
  // stored slate. "Bring note x to front" replayed after notes were added would
  // lift x above them, and the next autosave would keep that. So the room keeps
  // one z-order entry, the whole list order of the latest change; applying it
  // (NodesManager.applyOrder) leaves notes added since in their places.
  storeNodeOrder(t) {
    const e = () => {
      this.collabMap.forEach((n, o) => {
        o !== Lo && We.has(n.type) && this.collabMap.delete(o);
      }), this.collabMap.set(Lo, t);
    };
    this.doc ? this.doc.transact(e) : e();
  }
  // Y.Map chooses one convergent label per node, including simultaneous
  // edits. Random keys retain every old label and replay them in varying order.
  storeNodeText(t, e) {
    const { id: n, text: o, ...s } = e.data, r = "node-text:" + n, a = () => {
      this.collabMap.forEach((l, c) => {
        if (c === r || l.type !== "onNodeTextChanged" || l.data?.id !== n || l.data.text === void 0) return;
        const { text: h, ...d } = l.data;
        Object.keys(d).some((u) => u !== "id") ? this.collabMap.set(c, { ...l, data: d }) : this.collabMap.delete(c);
      }), Object.keys(s).length && this.collabMap.set(t, { ...e, data: { id: n, ...s } }), this.collabMap.set(r, { ...e, data: { id: n, text: o } });
    };
    this.doc ? this.doc.transact(a) : a();
  }
  /**
   * Remove a node's accumulated packages (onNodeAdded + onNodeXXXChanged) from
   * the shared collab doc so a reload/sync replay can't recreate a deleted node.
   * Keeps onNodeDeleted tombstones (harmless no-ops on replay). Node packages
   * carry data.id; move/batch packages use array data and are left alone.
   */
  pruneNodePackages(t) {
    if (this.collabMap)
      try {
        const e = [];
        this.collabMap.forEach((n, o) => {
          const s = n?.data;
          (s && !Array.isArray(s) ? s.id : void 0) === t && n?.type !== "onNodeDeleted" && e.push(o);
        });
        for (const n of e) this.collabMap.delete(n);
      } catch {
      }
  }
  /** Remove the mutation replay log before installing a full-state baseline. */
  pruneBeforeSlateReplacement() {
    if (this.collabMap)
      try {
        const t = [];
        this.collabMap.forEach((e, n) => {
          e?.type !== ot && t.push(n);
        });
        for (const e of t) this.collabMap.delete(e);
      } catch {
      }
  }
  /**
   * Remove earlier onLinePropertiesChanged packages that target the SAME
   * property on the SAME association, so a reload/sync replay applies only the
   * latest value. Matches on (node id, associationId, prop). Guards the "the
   * Absolute/Relative (and Bezier/Orthogonal) toggle reverts after reload" bug:
   * the doc kept both the old and new value and replay order — not recency —
   * decided the winner.
   */
  pruneSupersededLineProperty(t) {
    if (!this.collabMap || !t || Array.isArray(t)) return;
    const { id: e, associationId: n, prop: o } = t;
    if (o != null)
      try {
        const s = [];
        this.collabMap.forEach((r, a) => {
          if (r?.type !== "onLinePropertiesChanged") return;
          const l = r?.data;
          !l || Array.isArray(l) || l.id === e && l.associationId === n && l.prop === o && s.push(a);
        });
        for (const r of s) this.collabMap.delete(r);
      } catch {
      }
  }
  /**
   * Execute a single collab package using the Invoker.
   */
  exe(t) {
    const e = this.slate.invoker;
    if (!e) {
      console.warn("COLLAB_DEBUG: No invoker available");
      return;
    }
    let n;
    const o = t.type, s = this.slate.screenGovernedPackage?.(t.type, t.data);
    if (s !== null) {
      if (s !== void 0 && s !== t.data && (t = { ...t, data: s }), typeof e[o] == "function") {
        this.slate.beginRemoteApply?.();
        try {
          const r = e[o](t);
          r && typeof r.then == "function" && (n = r.catch(
            (a) => console.warn("COLLAB_DEBUG: Async invoker failed:", o, a)
          ));
        } finally {
          this.slate.endRemoteApply?.();
        }
      } else
        console.warn("COLLAB_DEBUG: Unknown collab type:", o);
      return this.slate.options.events?.onCollaboration?.(t), n;
    }
  }
  /**
   * Update local cursor position and broadcast to peers.
   */
  /**
   * Merge additional data into this client's awareness "user" state
   * (v1 parity: `collab.updateUserData(data)`), e.g. custom status the
   * host app broadcasts to other collaborators.
   */
  updateUserData(t) {
    if (!this.awareness) return;
    const e = this.awareness.getLocalState()?.user || {};
    this.awareness.setLocalStateField("user", { ...e, ...t });
  }
  updateCursor(t, e) {
    this.awareness && this.awareness.setLocalStateField("cursor", {
      x: t,
      y: e,
      zoom: this.slate.getZoom?.() || 1
    });
  }
  /**
   * Track this client's pointer over the canvas and broadcast its WORLD
   * position (via the SVG CTM, so it's pan/zoom-independent) to peers. Remote
   * clients render it through renderCursor(). Throttled to ~25fps.
   */
  setupCursorTracking() {
    const t = this.slate.canvas?.node;
    if (!t || typeof t.addEventListener != "function" || this._cursorMoveHandler) return;
    let e = 0;
    this._cursorMoveHandler = (n) => {
      const o = typeof performance < "u" ? performance.now() : +/* @__PURE__ */ new Date();
      if (!(o - e < 40)) {
        e = o;
        try {
          const s = this.slate.canvas.point(n.clientX, n.clientY);
          this.updateCursor(s.x, s.y);
        } catch {
        }
      }
    }, t.addEventListener("pointermove", this._cursorMoveHandler), this._cursorTrackingNode = t;
  }
  /** Remove every rendered remote cursor (drops/reconnects, disconnect). */
  clearRemoteCursors() {
    for (const [, t] of this.cursorElements)
      try {
        t.remove();
      } catch {
      }
    this.cursorElements.clear();
  }
  /**
   * Render (or update) remote collaborators' cursors and remove cursors for
   * clients that have left. Called on every awareness change.
   */
  renderRemoteCursors(t) {
    if (!this.slate.canvas) return;
    const e = this.options.cursorStaleMs ?? 45e3, n = Date.now(), o = t.filter((r) => {
      if (!r.cursor) return !1;
      const a = this._cursorLastSeen.get(r.clientID);
      return a === void 0 ? (this._cursorLastSeen.set(r.clientID, n), !0) : n - a <= e;
    }), s = new Set(o.map((r) => r.clientID));
    for (const [r, a] of this.cursorElements)
      if (!s.has(r)) {
        try {
          a.remove();
        } catch {
        }
        this.cursorElements.delete(r), this._cursorLastSeen.delete(r);
      }
    for (const r of o)
      this.renderCursor(r);
  }
  /**
   * Render a remote cursor on the canvas, reusing its group across updates so
   * frequent cursor moves don't thrash the DOM.
   */
  renderCursor(t) {
    if (!t.cursor || !this.slate.canvas) return;
    let e = this.cursorElements.get(t.clientID);
    if (!e || !e.node || !e.node.parentNode) {
      e = this.slate.canvas.group(), e.polygon("0,0 0,17 4.5,13 7.5,19.5 10.5,18 7.5,11.5 13,11.5").fill(t.color).stroke({ color: "#fff", width: 1.2 }).attr("stroke-linejoin", "round");
      const n = t.userName && t.userName !== "Anonymous" ? t.userName : "";
      if (n) {
        const o = e.group(), s = o.text(n).font({ size: 12, family: "Roboto, Helvetica, Arial, sans-serif" }).fill(t.color);
        let r = 60, a = 16;
        try {
          const d = s.bbox();
          d && d.width && (r = d.width, a = d.height);
        } catch {
        }
        const l = 8, c = 4;
        o.rect(r + l * 2, a + c * 2).radius(6).fill("#fff").stroke({ color: t.color, width: 1 }).back(), s.move(l, c), o.transform({ translateX: 16, translateY: 6 });
      }
      e.attr("pointer-events", "none"), this.cursorElements.set(t.clientID, e);
    }
    e.transform({ translateX: t.cursor.x, translateY: t.cursor.y });
  }
  /**
   * Get all connected collaboration users.
   */
  getCollabUsers() {
    if (!this.awareness) return [];
    const t = [];
    return this.awareness.getStates().forEach((n, o) => {
      o !== this.clientID && t.push({
        clientID: o,
        userName: n.user?.name || "",
        color: n.user?.color || "#999",
        key: typeof n.user?.key == "string" ? n.user.key : void 0,
        cursor: n.cursor
      });
    }), t;
  }
  /**
   * Disconnect from collaboration.
   */
  disconnect() {
    if (this._cursorMoveHandler && this._cursorTrackingNode)
      try {
        this._cursorTrackingNode.removeEventListener(
          "pointermove",
          this._cursorMoveHandler
        );
      } catch {
      }
    this._cursorMoveHandler = null, this._cursorTrackingNode = null, this._cursorSweepTimer && (clearInterval(this._cursorSweepTimer), this._cursorSweepTimer = null);
    for (const [, t] of this.cursorElements)
      t.remove();
    if (this.cursorElements.clear(), this.clearRenewTimer(), this.renewing = null, this.provider) {
      const t = this.provider;
      this.provider = null, t.disconnect();
    }
    this.doc && (this.doc.destroy(), this.doc = null), this.collabMap = null, this.heldForRoom = [], this.awareness = null, this.isConnected = !1, this.synced = !1, this.tradeFixTimer && clearTimeout(this.tradeFixTimer), this.tradeFixTimer = null, this.applying = null, console.log("COLLAB_DEBUG: Disconnected");
  }
  /** Check if collaboration is connected */
  isCollabConnected() {
    return this.isConnected;
  }
  /** Destroy the collab instance, disconnecting and cleaning up all resources */
  destroy() {
    this.disconnect(), this.slate = null, this.options = {};
  }
  /** Get client ID */
  getClientID() {
    return this.clientID;
  }
  // ─── Relay credentials ───────────────────────────────────────────
  /** The role the relay grants this screen ('write' with legacy credentials). */
  getRole() {
    return this.role;
  }
  /** True when the relay lets this screen only watch: no local edit is made or sent. */
  isReadOnlyRole() {
    return this.role === "read";
  }
  canWriteRoom() {
    return this.role === "write";
  }
  refreshFn() {
    const t = this.options?.refreshWebsocketParams ?? this.slate?.options?.events?.onRefreshCollaboration;
    return typeof t == "function" ? t : null;
  }
  /** Take these credentials as the ones in hand. True when the role changed. */
  useCredentials(t) {
    this.options.wsParams = t || void 0, this.credentials = To(t);
    const e = this.role;
    return this.role = this.credentials.role, this.credentials.kind === "token" && console.log(
      "COLLAB_DEBUG: relay token in hand (role " + this.role + ", " + (this.credentials.exp ? Math.round(this.msLeft() / 1e3) + "s left" : "no expiry") + ")"
    ), e !== this.role;
  }
  /** Milliseconds until the token in hand runs out (Infinity when it does not). */
  msLeft() {
    const t = this.credentials.exp;
    return t == null ? 1 / 0 : t * 1e3 - Date.now();
  }
  clearRenewTimer() {
    this.renewTimer && clearTimeout(this.renewTimer), this.renewTimer = null;
  }
  /**
   * Ask for a new token a little before this one runs out, so any reconnect has a good one.
   * The relay closes a socket (4401) when the token it opened with runs out; the reconnect
   * then carries the token renewed here.
   */
  scheduleRenewal(t) {
    if (this.clearRenewTimer(), this.relayGaveUp || !this.refreshFn() || this.credentials.kind !== "token") return;
    const e = this.msLeft();
    if (!Number.isFinite(e)) return;
    const n = t ?? Math.max(5e3, e - uh);
    this.renewTimer = setTimeout(() => {
      this.renewTimer = null, this.renewInPlace();
    }, Math.min(n, 24 * 60 * 60 * 1e3));
  }
  /** Ask the host for new credentials. Null when it gave none (no access); throws on failure. */
  async askHost(t) {
    const e = this.refreshFn();
    return e ? ch(await e(t)) : null;
  }
  /**
   * This person's access to the slate changed while it is open (a visitor joined a board on its edit link,
   * the owner made their link an edit link): ask the host for a token now rather than when this one runs
   * out. A new role opens a new socket, so a screen that only watched writes from then on (and one that
   * may no longer write stops); no answer means no access, and the screen leaves the room.
   */
  async accessChanged() {
    const t = this.renewing;
    return t && await t.catch(() => {
    }), this.renewInPlace("access-changed");
  }
  /** The timer's renewal (or accessChanged): new params for the next reconnect, the socket left as it is unless the role changed. */
  async renewInPlace(t) {
    if (this.renewing || !this.provider) return;
    const e = this.provider, n = ++this.renewAsk;
    let o;
    try {
      o = await this.askHost(t ?? (this.msLeft() > 0 ? "expiring" : "expired"));
    } catch (r) {
      if (n !== this.renewAsk) return;
      console.warn("COLLAB: could not renew the collaboration token; trying again soon", r), this.provider === e && this.scheduleRenewal(Io);
      return;
    }
    if (this.provider !== e || n !== this.renewAsk) return;
    if (!o) {
      this.giveUpOnRelay("access ended");
      return;
    }
    const s = this.useCredentials(o);
    e.params = { ...this.credentials.params }, s ? this.reconnect(e) : this.renewedInPlace = !0, this.settleHeld(t === "access-changed"), this.scheduleRenewal();
  }
  /** The socket closed: renew first when the relay refused it or the token is about to run out. */
  connectionClosed(t) {
    if (this.relayGaveUp || this.renewing) return;
    const e = typeof t?.code == "number" ? t.code : 0, n = this.renewedInPlace;
    if (this.renewedInPlace = !1, !(e === 4401 && n && this.credentials.kind === "token" && this.msLeft() > Po)) {
      if (rh.has(e)) {
        if (!this.refreshFn() || this.authFailures >= Do) {
          this.giveUpOnRelay("closed " + e);
          return;
        }
        this.renewAndReconnect(e === 4403 ? "refused" : "expired");
        return;
      }
      this.credentials.kind === "token" && this.refreshFn() && this.msLeft() < Po && this.renewAndReconnect(this.msLeft() > 0 ? "expiring" : "expired");
    }
  }
  /** Close and open the provider's socket again with the params in hand. */
  reconnect(t) {
    this.renewedInPlace = !1;
    try {
      t.disconnect();
    } catch {
    }
    t.params = { ...this.credentials.params }, t.connect();
  }
  /**
   * Stop the provider's own retry (it would send the same refused token), ask the host for
   * a new token, and connect with it.
   */
  renewAndReconnect(t) {
    if (this.renewing || !this.provider) return;
    const e = this.provider;
    this.renewAsk++, this.authFailures++, this.clearRenewTimer(), this.renewing = (async () => {
      if (await Promise.resolve(), this.provider !== e) return;
      try {
        e.disconnect();
      } catch {
      }
      let n = null, o = !1;
      try {
        n = await this.askHost(t);
      } catch (s) {
        o = !0, console.warn("COLLAB: could not renew the collaboration token", s);
      }
      if (this.provider === e) {
        if (this.renewing = null, !n) {
          if (o) {
            this.authFailures--, this.renewTimer = setTimeout(() => {
              this.renewTimer = null, this.renewAndReconnect(t);
            }, Io);
            return;
          }
          this.giveUpOnRelay(o ? "renewal failed" : "access ended");
          return;
        }
        this.useCredentials(n), e.params = { ...this.credentials.params }, e.connect(), this.settleHeld(), this.scheduleRenewal();
      }
    })().finally(() => {
      this.provider === e && (this.renewing = null);
    });
  }
  // ─── Private ─────────────────────────────────────────────────────
  handleRemotePackage(t) {
    console.log("COLLAB_DEBUG: Received remote package:", t.type);
    const e = this.exe(t);
    return this.options.onReceive?.(t), e;
  }
}
function vs(i, t = 20) {
  const e = i.nodes.allNodes, o = (i.freeNodes?.() ?? e).filter((c) => !c.options.isLocked && i.capabilitiesOf?.(c)?.canMove !== !1);
  if (o.length < 1 || e.length < 2) return;
  const s = (c) => ({
    id: c.id ?? c.options.id,
    x: c.options.x || 0,
    y: c.options.y || 0,
    width: c.options.width || 100,
    height: c.options.height || 60
  }), r = new Set(o), l = vr(o.map(s), e.filter((c) => !r.has(c)).map(s), { gap: t }).filter((c, h) => {
    const d = o[h];
    return c.x !== (d.options.x || 0) || c.y !== (d.options.y || 0);
  });
  l.length && (l.forEach((c) => {
    o.find((d) => (d.id ?? d.options.id) === c.id).position(c.x, c.y);
  }), i.broadcast?.("onNodesMove", { nodes: l }));
}
function ws(i, t, e, n = !1) {
  const o = n ? 0 : 500;
  let s = 0;
  for (const r of t) {
    const a = i.nodes.one(r.id);
    a && !i.governanceOf?.(a) ? a.position(r.x, r.y, () => {
      s++, s >= t.length && e && e();
    }, void 0, o) : s++;
  }
  t.length === 0 && e && e();
}
function xs(i) {
  return (i.freeNodes?.() ?? i.nodes.allNodes).map((t) => ({
    id: t.id,
    x: t.options.x || 0,
    y: t.options.y || 0
  }));
}
const gh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applyLayout: ws,
  packageLayout: xs,
  removeLayoutOverlaps: vs
}, Symbol.toStringTag, { value: "Module" }));
class Ss {
  constructor(t, e = {}) {
    this.container = null, this.slider = null, this.label = null, this._viewObserver = null, this._sizeObserver = null, this.fitButton = null, this.zoomInButton = null, this.zoomOutButton = null, this.rule = null, this.compact = null, this.slate = t, this.options = {
      enabled: !1,
      position: "bottom-right",
      minZoom: 0.1,
      maxZoom: 10,
      ...e
    }, this.options.enabled && this.create();
  }
  /** Show the zoom slider */
  show() {
    this.container || this.create(), this.container && (this.container.style.display = "flex");
  }
  /** Hide the zoom slider */
  hide() {
    this.container && (this.container.style.display = "none");
  }
  /** Destroy the zoom slider */
  destroy() {
    this._viewObserver?.disconnect(), this._viewObserver = null, this._sizeObserver?.disconnect(), this._sizeObserver = null, this.container && (this.container.remove(), this.container = null, this.slider = null, this.label = null);
  }
  /** Update the slider to reflect current zoom level */
  update() {
    if (!this.slider || !this.label) return;
    const t = this.slate.getZoom?.() || 1;
    this.slider.value = String(t), this.label.textContent = `${Math.round(t * 100)}%`;
  }
  // ─── Private ─────────────────────────────────────────────────────
  /** Lay the control out for the canvas's width now: a slim column on a phone, a short pill on a wider screen. */
  arrange() {
    const t = this.container;
    if (!t || !this.slider || !this.label || !this.rule || !this.fitButton || !this.zoomInButton || !this.zoomOutButton) return;
    const n = (this.slate.element?.clientWidth || (typeof innerWidth == "number" ? innerWidth : 1024)) < 600;
    if (n === this.compact) return;
    this.compact = n, t.toggleAttribute("data-compact", n);
    const o = this.options.position.startsWith("top"), s = n ? 12 : 16, r = n || this.options.position === "top-right" ? `right: ${s}px;` : `left: ${s}px;`, a = t.style.display === "none" ? "none" : "flex";
    t.style.cssText = `
      position: absolute;
      ${o ? "top" : "bottom"}: calc(var(--slatebox-zoom-offset, 0px) + ${s}px); ${r}
      display: ${a};
      flex-direction: ${n ? "column" : "row"};
      align-items: center;
      gap: ${n ? 0 : 2}px;
      background: var(--slatebox-zoom-bg, rgba(255, 255, 255, 0.94));
      color: var(--slatebox-zoom-ink, #1f3d33);
      border: 1px solid var(--slatebox-zoom-line, #d9ddcf);
      box-shadow: 0 2px 10px rgba(20, 40, 30, 0.10);
      padding: ${n ? "4px 0" : "2px 6px"};
      border-radius: ${n ? 14 : 999}px;
      z-index: 1000;
      font-family: var(--slatebox-board-font, system-ui, sans-serif);
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      user-select: none;
    `;
    for (const c of [this.fitButton, this.zoomOutButton, this.zoomInButton])
      c.style.cssText = `background:none;border:none;color:inherit;cursor:pointer;font-size:${n ? 20 : 16}px;line-height:1;width:${n ? 40 : 28}px;height:${n ? 40 : 28}px;border-radius:999px;display:grid;place-items:center;padding:0;font-family:inherit;`;
    this.slider.style.cssText = n ? "display:none" : "width: 72px; cursor: pointer; accent-color: var(--slatebox-zoom-ink, #1f3d33);", this.label.style.cssText = n ? "font-size:11px;font-weight:600;padding:2px 0;opacity:.85" : "min-width: 38px; text-align: right; font-weight: 600; padding-right: 4px;", this.rule.style.cssText = n ? "width:20px;height:1px;background:var(--slatebox-zoom-line,#d9ddcf);margin:2px 0" : "width:1px;height:16px;background:var(--slatebox-zoom-line,#d9ddcf);margin:0 2px";
    const l = n ? [this.zoomInButton, this.label, this.zoomOutButton, this.rule, this.fitButton] : [this.fitButton, this.rule, this.zoomOutButton, this.slider, this.zoomInButton, this.label];
    for (const c of l) t.appendChild(c);
    n && this.slider.remove();
  }
  create() {
    if (!this.slate.element) return;
    this.slate.element.style.position = this.slate.element.style.position || "relative", this.container = document.createElement("div"), this.container.className = "slatebox-zoom-slider";
    const t = (n, o, s) => {
      const r = document.createElement("button");
      return r.type = "button", r.textContent = n, r.title = o, r.setAttribute("aria-label", o), r.onclick = s, r;
    };
    this.fitButton = t("⤢", "Fit to screen", () => this.slate.fitToContent?.()), this.zoomOutButton = t("−", "Zoom out", () => this.slate.zoomOut?.()), this.zoomInButton = t("+", "Zoom in", () => this.slate.zoomIn?.()), this.slider = document.createElement("input"), this.slider.type = "range", this.slider.min = String(this.options.minZoom), this.slider.max = String(this.options.maxZoom), this.slider.step = "0.1", this.slider.value = "1", this.slider.setAttribute("aria-label", "Zoom"), this.slider.oninput = () => {
      const n = parseFloat(this.slider.value);
      this.slate.zoom?.(n), this.update();
    }, this.label = document.createElement("span"), this.label.className = "slatebox-zoom-label", this.label.textContent = "100%", this.rule = document.createElement("div"), this.rule.setAttribute("aria-hidden", "true"), this.arrange(), typeof ResizeObserver < "u" && (this._sizeObserver = new ResizeObserver(() => this.arrange()), this._sizeObserver.observe(this.slate.element)), this.slate.element.appendChild(this.container), this.update();
    const e = this.slate.canvas?.node;
    e && typeof MutationObserver < "u" && (this._viewObserver = new MutationObserver(() => this.update()), this._viewObserver.observe(e, { attributes: !0, attributeFilter: ["viewBox"] }));
  }
}
const As = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i, Cs = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))(\s+\d{1,3}(\.\d+)?%)?$/i, mh = 0.8;
function yh(i) {
  return `url("${i.replace(/[\\"\n\r\f]/g, (t) => `\\${t.charCodeAt(0).toString(16)} `)}")`;
}
function Es(i, t) {
  const e = typeof i == "string" && As.test(i.trim()) ? i.trim().slice(1) : "000000", n = e.length === 3 ? e.split("").map((a) => a + a).join("") : e, [o, s, r] = [0, 2, 4].map((a) => parseInt(n.slice(a, a + 2), 16));
  return `rgba(${o}, ${s}, ${r}, ${Math.round(t * 100) / 100})`;
}
function bh(i) {
  if (!Array.isArray(i)) return [];
  const t = [];
  for (const e of i) {
    if (!e || typeof e != "object" || typeof e.color != "string" || !Number.isFinite(e.offset)) continue;
    const n = e.color.trim(), o = Number.isFinite(e.opacity) ? Math.min(Math.max(e.opacity, 0), 1) : 1, r = `${o < 1 && As.test(n) ? Es(n, o) : n} ${Math.round(Math.min(Math.max(e.offset, 0), 1) * 1e4) / 100}%`;
    Cs.test(r) && t.push(r);
  }
  return t;
}
function vh(i) {
  const t = { image: "", size: "", repeat: "", position: "" };
  if (!i) return t;
  const e = Array.isArray(i.backgroundGradientColors) ? i.backgroundGradientColors.filter((o) => typeof o == "string" && Cs.test(o.trim())).map((o) => o.trim()) : [], n = bh(i.backgroundGradientStops);
  if (i.backgroundColorAsGradient && (n.length > 1 || e.length > 1)) {
    const o = (n.length > 1 ? n : e).join(", ");
    if (i.backgroundGradientType === "radial") return { ...t, image: `radial-gradient(circle, ${o})` };
    const s = Number(i.backgroundGradientAngle), r = Number.isFinite(s) && i.backgroundGradientAngle !== null && i.backgroundGradientAngle !== void 0 ? `linear-gradient(${Math.round((s % 360 + 360) % 360)}deg, ${o})` : `linear-gradient(${o})`;
    return { ...t, image: r };
  }
  if (typeof i.backgroundImage == "string" && i.backgroundImage && i.backgroundImage !== "none") {
    const o = i.backgroundSize === "contain" || i.backgroundSize === "repeat" ? i.backgroundSize : "cover", s = Math.min(Math.max(Number(i.backgroundDim) || 0, 0), mh), r = {
      image: yh(i.backgroundImage),
      size: o === "repeat" ? "auto" : o,
      repeat: o === "repeat" ? "repeat" : "no-repeat",
      position: "center"
    };
    if (!s) return r;
    const a = Es(i.backgroundColor, s);
    return {
      image: `linear-gradient(${a}, ${a}), ${r.image}`,
      size: `100% 100%, ${r.size}`,
      repeat: `no-repeat, ${r.repeat}`,
      position: `center, ${r.position}`
    };
  }
  return t;
}
const _s = (i, t) => i !== t && i.width * i.height > t.width * t.height && i.x <= t.x && i.y <= t.y && i.x + i.width >= t.x + t.width && i.y + i.height >= t.y + t.height;
function ks(i) {
  const t = [];
  let e = !1;
  for (const n of i) {
    let o = t.length;
    for (let s = 0; s < t.length; s++)
      if (_s(n, t[s])) {
        o = s;
        break;
      }
    o < t.length && (e = !0), t.splice(o, 0, n);
  }
  return e ? t : i;
}
function wh(i, t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t) r.element.parentNode === i && e.set(r.element, r);
  const n = [];
  for (const r of Array.from(i.children)) {
    const a = e.get(r);
    a && n.push(a);
  }
  const o = ks(n);
  if (o === n) return !1;
  const s = n.slice();
  for (let r = 0; r < o.length; r++)
    s[r] !== o[r] && (i.insertBefore(o[r].element, s[r].element), s.splice(s.indexOf(o[r]), 1), s.splice(r, 0, o[r]));
  return !0;
}
const xh = (i) => i < 0.5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2, Ts = (i) => Math.min(1, Math.max(0, i));
function Sh(i, t, e = {}) {
  const n = Math.max(1, i.width), o = Math.max(1, i.height), s = e.top ?? 0, r = e.bottom ?? 0, a = e.fill ?? 0.9, l = Math.max(1, t.h - s - r), c = Math.abs(e.roll ?? 0) * Math.PI / 180, h = Math.abs(Math.cos(c)), d = Math.abs(Math.sin(c)), u = e.cover ? n : n * h + o * d, p = e.cover ? o : n * d + o * h;
  let f = e.cover ? Math.max(t.w / n, t.h / o) : Math.min(t.w * a / u, l * a / p);
  return e.maxScale && f > e.maxScale && (f = e.maxScale), {
    cx: i.x + i.width / 2,
    cy: i.y + i.height / 2,
    scale: f,
    roll: e.roll ?? 0,
    dy: e.cover ? 0 : (s - r) / 2
  };
}
function Ah(i, t, e, n, o = "prezi", s = xh) {
  if (e >= 1 || o === "cut") return { ...t };
  if (e <= 0) return { ...i };
  const r = s(e), a = Math.log(i.scale), l = Math.log(t.scale);
  let c = a + (l - a) * r, h = r;
  if (o === "prezi") {
    const d = Math.hypot(t.cx - i.cx, t.cy - i.cy) * Math.min(i.scale, t.scale) / Math.max(1, Math.min(n.w, n.h)), u = Math.min(2.2, 0.9 * Math.log(1 + d + Math.abs(l - a) * 0.4));
    c -= u * Math.sin(Math.PI * r), h = s(Ts((e - 0.12) / 0.76));
  }
  return {
    cx: i.cx + (t.cx - i.cx) * h,
    cy: i.cy + (t.cy - i.cy) * h,
    scale: Math.exp(c),
    roll: i.roll + (t.roll - i.roll) * r,
    dy: i.dy + (t.dy - i.dy) * r
  };
}
function zo(i, t, e) {
  const n = -i.roll * Math.PI / 180, o = -Math.sin(n) * i.dy, s = Math.cos(n) * i.dy, r = (e ?? t.w) / i.scale, a = (e ?? t.h) / i.scale, l = i.cx - o / i.scale, c = i.cy - s / i.scale;
  return { x: l - r / 2, y: c - a / 2, width: r, height: a };
}
function Ch(i, t, e, n) {
  const o = Math.max(1, e.w), s = Math.max(1, e.h), r = n ?? o, a = n ?? s, l = Math.max(1e-9, i.width), c = Math.max(1e-9, i.height), h = Math.min(r / l, a / c);
  let d = o / h, u = s / h;
  const p = Math.max(t.width, t.height * o / s), f = d > p ? p / d : 1;
  d *= f, u *= f;
  const g = (b, w, x, v) => w >= v ? x + v / 2 : Math.min(x + v - w / 2, Math.max(x + w / 2, b)), y = g(i.x + l / 2, d, t.x, t.width), m = g(i.y + c / 2, u, t.y, t.height);
  return { x: y - l * f / 2, y: m - c * f / 2, width: l * f, height: c * f };
}
function Go(i) {
  let t = i;
  if (i.length === 1) {
    const n = i[0];
    typeof n == "string" ? t = n.trim().split(/[\s,]+/) : Array.isArray(n) ? t = n : n && typeof n == "object" && (t = [n.x, n.y, n.width, n.height]);
  }
  if (!t || t.length < 4) return null;
  const e = [0, 1, 2, 3].map((n) => Number(t[n]));
  return e.every(Number.isFinite) && e[2] > 0 && e[3] > 0 ? { x: e[0], y: e[1], width: e[2], height: e[3] } : null;
}
function Eh(i, t, e) {
  const n = Math.hypot(t.cx - i.cx, t.cy - i.cy) * Math.min(i.scale, t.scale) / Math.max(1, Math.min(e.w, e.h)), o = Math.abs(Math.log(t.scale / i.scale));
  return Math.round(Math.min(2e3, 900 + n * 260 + o * 180));
}
const Qt = () => {
  const i = new Error("The camera flight was aborted.");
  return i.name = "AbortError", i;
};
class _h {
  constructor(t) {
    this.state = null, this.rollHost = null, this.viewportFn = null, this.raf = null, this.cancelCurrent = null, this.limits = null, this.unhold = null, this.writing = !1, this.slate = t;
  }
  /**
   * Where the camera looks from: `viewport` is the visible stage's size (it
   * defaults to the canvas element's), `rollHost` the element rotated for roll,
   * and `hostSide` the canvas's side when it sits in a square roll host.
   */
  configure(t) {
    t.viewport && (this.viewportFn = t.viewport), t.rollHost !== void 0 && (this.rollHost = t.rollHost), t.hostSide !== void 0 && (this.hostSide = t.hostSide);
  }
  setRollHost(t, e) {
    this.configure({ rollHost: t, hostSide: e });
  }
  viewport() {
    if (this.viewportFn) return this.viewportFn();
    const t = this.slate?.panZoom?.getViewportSize?.();
    return t ? { w: t.w, h: t.h } : { w: 800, h: 600 };
  }
  /**
   * The camera now: the last one set while the view still shows it, else read from the viewbox (a pan, a zoom
   * or a fit since then moved the view without the camera: a flight must start where the view is).
   */
  current() {
    const t = this.slate?.canvas?.viewbox?.(), e = this.viewport();
    if (this.state) {
      const n = zo(this.state, e, this.hostSide), o = Math.max(1e-6, Math.abs(n.width) * 1e-3);
      if (!t?.width || Math.abs(t.x - n.x) <= o && Math.abs(t.y - n.y) <= o && Math.abs(t.width - n.width) <= o) return { ...this.state };
    }
    return t?.width ? { cx: t.x + t.width / 2, cy: t.y + t.height / 2, scale: (this.hostSide ?? e.w) / t.width, roll: 0, dy: 0 } : null;
  }
  /** The box the given notes cover, from their options. */
  boxOf(t) {
    let e = 1 / 0, n = 1 / 0, o = -1 / 0, s = -1 / 0;
    for (const r of t) {
      const l = this.slate?.nodes?.one?.(r)?.options;
      l && (e = Math.min(e, l.x ?? 0), n = Math.min(n, l.y ?? 0), o = Math.max(o, (l.x ?? 0) + (l.width ?? 0)), s = Math.max(s, (l.y ?? 0) + (l.height ?? 0)));
    }
    return Number.isFinite(e) ? { x: e, y: n, width: o - e, height: s - n } : null;
  }
  /** The camera that frames `target`, or null when it frames nothing. */
  resolve(t, e = !1) {
    const n = e ? 0 : t.roll ?? 0;
    if (t.state)
      return { cx: 0, cy: 0, scale: 1, dy: 0, ...this.current(), ...t.state, roll: e ? 0 : t.state.roll ?? n };
    const o = t.bbox ?? (t.nodeIds ? this.boxOf(t.nodeIds) : null);
    return o ? Sh(o, this.viewport(), { ...t, roll: n }) : null;
  }
  /** Show `cam` at once. */
  apply(t) {
    const e = zo(t, this.viewport(), this.hostSide);
    this.writing = !0;
    try {
      this.slate.canvas.viewbox(e.x, e.y, e.width, e.height);
    } catch {
    } finally {
      this.writing = !1;
    }
    this.rollHost && (this.rollHost.style.transform = `rotate(${Math.round(t.roll * 100) / 100}deg)`), this.state = { ...t };
  }
  /** Stop the flight in progress (its promise rejects with an AbortError). */
  stop() {
    this.cancelCurrent?.();
  }
  /**
   * Fly to `target`. Resolves when the camera lands; rejects with an AbortError
   * when `signal` aborts or a newer flight starts.
   */
  flyTo(t, e = {}) {
    this.stop();
    const n = !!e.reduced, o = this.resolve(t, n);
    if (!o) return Promise.resolve(this.current());
    const s = this.current(), r = n || !s ? "cut" : e.arc ?? "prezi", a = this.viewport(), l = e.duration ?? (s ? Eh(s, o, a) : 0);
    if (r === "cut" || l <= 0 || typeof requestAnimationFrame > "u")
      return e.signal?.aborted ? Promise.reject(Qt()) : (this.apply(o), e.onFrame?.(o, 1), Promise.resolve({ ...o }));
    const c = new Promise((h, d) => {
      let u = null, p = !1;
      const f = (m) => {
        if (!p) {
          if (p = !0, this.raf != null)
            try {
              cancelAnimationFrame(this.raf);
            } catch {
            }
          this.raf = null, this.cancelCurrent = null, e.signal?.removeEventListener?.("abort", g), m ? d(m) : h({ ...o });
        }
      }, g = () => f(Qt());
      if (e.signal?.aborted) {
        f(Qt());
        return;
      }
      e.signal?.addEventListener?.("abort", g), this.cancelCurrent = g;
      const y = (m) => {
        if (p) return;
        u === null && (u = m);
        const b = Ts((m - u) / l), w = Ah(s, o, b, a, r, e.ease);
        this.apply(w), e.onFrame?.(w, b), b < 1 ? this.raf = requestAnimationFrame(y) : f();
      };
      this.raf = requestAnimationFrame(y);
    });
    return c.catch(() => {
    }), c;
  }
  /**
   * One step of a drill between a note and the slate it opens (core/drillNav.ts, fetched on first use): show
   * the step's first frame at once, then fly to its last. `input` as drillNav's DrillInput, in this camera's
   * viewport. Resolves with the camera it lands on; rejects with an AbortError as flyTo does.
   */
  async drill(t, e = {}) {
    const { drillPlan: n } = await import("./drillNav-JnEjFe91.mjs"), o = n({ ...t, view: this.viewport() });
    if (!this.slate) return o.to;
    if (this.stop(), e.signal?.aborted) throw Qt();
    return this.apply(o.from), this.flyTo({ state: o.to }, { arc: o.arc, duration: o.duration, reduced: o.arc === "cut", signal: e.signal, onFrame: e.onFrame });
  }
  /**
   * Keep the view inside `box` (world units), or with null let it go anywhere again; with no argument, only read
   * the box kept to. While a box is set every pan and zoom (the wheel, a drag, a pinch, a touch, the zoom calls) is
   * held so the screen shows nothing outside it: zooming out stops at the whole box, a pan stops at its edges (see
   * viewboxWithin). The view moves inside at once when the box is set. The camera's own flights and cuts are the
   * host's and are not held (a presenter clears or changes the box as it moves to another stop). A slate that never
   * sets a box is untouched: the hold wraps the canvas's viewbox only while a box is set.
   */
  bounds(t) {
    if (t === void 0) return this.limits ? { ...this.limits } : null;
    if (t === null)
      return this.limits = null, this.unhold?.(), this.unhold = null, null;
    const e = Go([t]);
    if (!e) throw new RangeError("camera.bounds takes a box with a finite x and y and a width and height above 0, or null.");
    this.limits = e;
    const n = this.slate?.canvas;
    if (!n || typeof n.viewbox != "function") return { ...e };
    if (!this.unhold) {
      const o = Object.prototype.hasOwnProperty.call(n, "viewbox"), s = n.viewbox, r = this, a = function(...l) {
        if (!l.length || l[0] == null || r.writing || !r.limits) return s.apply(this, l);
        const c = Go(l);
        if (!c) return s.apply(this, l);
        const h = Ch(c, r.limits, r.viewport(), r.hostSide);
        return s.call(this, h.x, h.y, h.width, h.height);
      };
      n.viewbox = a, this.unhold = () => {
        n.viewbox === a && (o ? n.viewbox = s : delete n.viewbox);
      };
    }
    try {
      const o = n.viewbox();
      o?.width > 0 && o?.height > 0 && n.viewbox(o.x, o.y, o.width, o.height);
    } catch {
    }
    return { ...e };
  }
  destroy() {
    this.bounds(null), this.stop(), this.rollHost = null, this.slate = null;
  }
}
let rn = null, kh = null;
const Bo = () => kh ?? (kh = Promise.resolve().then(() => Yh).then((i) => rn = i));
let an = null, Th = null;
const Fo = () => Th ?? (Th = import("./pathEffects-m1NAzDVg.mjs").then((i) => an = i)), Ho = Se + le / 2 + 4, Mh = (i) => {
  const t = i?.options, e = t?.sbPart;
  return t?.sbRole === "backdrop" || e?.section === "page" && (e.slot === "backdrop" || e.slot === "glow");
}, Rh = ["canMove", "canResize", "canRotate", "canDuplicate", "canConnect", "canEditText"];
function Nh(i) {
  return { left: i.left, top: i.top, right: i.right, bottom: i.bottom, width: i.right - i.left, height: i.bottom - i.top };
}
const me = class me {
  /**
   * Creates a new Slate — the main orchestrator for a diagramming canvas.
   *
   * Initializes the SVG canvas, sets up all sub-modules (nodes manager,
   * pan/zoom, selection, grid, keyboard shortcuts, undo/redo, etc.),
   * and attaches event handlers.
   *
   * @param element - CSS selector string or HTMLElement to mount the canvas on
   * @param options - Full slate configuration (see SlateOptions interface)
   * @throws If element is a selector string and no matching element is found
   *
   * @example
   * ```ts
   * import { Slate } from 'slateboxjs';
   * const slate = new Slate('#canvas', {
   *   viewPort: { originalWidth: 1200, originalHeight: 800 },
   *   panZoom: { enabled: true }
   * });
   * ```
   */
  constructor(t, e = {}) {
    if (this._undoListenersWaiting = /* @__PURE__ */ new Map(), this._lineTool = null, this.selectedNodes = [], this.groupResizeRotate = null, this._entered = null, this._coordinateIntervalId = null, this._lastPointerDown = null, this._windowPointerDownHandler = null, this._othersChange = 0, this._undoPointers = /* @__PURE__ */ new Set(), this._undoGestureHandlers = [], this._destroyed = !1, this._applyingRemote = 0, this._onlyHere = 0, this._held = /* @__PURE__ */ new Set(), this._loadsInFlight = /* @__PURE__ */ new Set(), this._hadGroupSelection = !1, this._emitDeferred = !1, this._emitQueue = [], this._birdsEyeTimeoutId = null, this._coordDisplayTimeoutId = null, this._nodeNotifyTimeoutId = null, this._liveRegion = null, this._announcementsHeld = 0, this._resizeObserver = null, this._dragPolicies = [], this._selectionListeners = [], this._selectionNoticeQueued = !1, this._selectedLine = null, this._frameGestures = /* @__PURE__ */ new Set(), this._frameMovingSent = !1, this._frameQueued = !1, this._frameLastKey = "", this._frameViewTimer = null, this._frameSettleTimer = null, this._frameRecheck = null, this._policyAuthority = 0, this._governedDragNode = null, this._arrowKeys = null, this._viewSizeW = 0, this._viewSizeH = 0, this._decoRefreshQueued = !1, typeof t == "string") {
      const n = document.querySelector(t);
      if (!n)
        throw new Error(`Element with selector "${t}" not found`);
      this.element = n;
    } else
      this.element = t;
    if (typeof window < "u") {
      const n = window;
      n.__slateboxInstances = n.__slateboxInstances || [], n.__slateboxInstances.push(this);
    }
    this.options = {
      name: "Untitled Slate",
      description: "",
      followMe: !0,
      mindMapMode: !1,
      autoResizeNodesBasedOnText: !0,
      viewPort: {
        originalWidth: 800,
        originalHeight: 600,
        showGrid: !1,
        snapToObjects: !1,
        showCoordinates: !0
      },
      containerStyle: {
        backgroundColor: "#ffffff",
        backgroundColorAsGradient: !1,
        backgroundGradientType: "linear",
        backgroundGradientColors: [],
        backgroundGradientStrategy: "horizontal",
        backgroundImage: void 0,
        backgroundSize: "contain",
        backgroundEffect: void 0,
        prevBackgroundColor: "#ffffff"
      },
      defaultLineColor: "#000000",
      layoutType: "manual",
      disableAutoLayoutOfManuallyPositionedNodes: !1,
      huddleType: "none",
      huddleEnabled: !1,
      tags: [],
      templateMarkdown: "",
      templatePrompt: "",
      isTemplate: !1,
      ai: {},
      panZoom: {
        enabled: !0,
        panning: !0,
        pinchZoom: !0,
        wheelZoom: !1,
        // Disable wheel zoom - use pinch to zoom, scroll to pan
        zoomFactor: 0.3,
        zoomMin: 0.1,
        zoomMax: 10
      },
      ...e
    }, this.init();
  }
  get enteredGroupId() {
    return this._entered;
  }
  /** Every way in or out of a group tells the host (events.onGroupEntered) and redraws the dashed outline. */
  set enteredGroupId(t) {
    t !== this._entered && (this._entered = t, this._connHoverOwner?.releaseConnHover(), this.scheduleSelectionFrame(), this.options.events?.onGroupEntered?.(t));
  }
  /**
   * v1-parity `slate.filters.availableFilters` — the node Effects pane reads
   * `node.slate.filters.availableFilters` (keyed by name, each with `types`) to
   * decide which effects to offer. Per-node application lives on `node.filters`.
   */
  get filters() {
    return {
      availableFilters: ns(),
      availableAnimations: Qo()
    };
  }
  init() {
    this.canvas = be().addTo(this.element), this.canvas.node.setAttribute("role", this.options.enabled === !1 ? "img" : "group"), this.canvas.node.setAttribute("aria-label", this.options.name || "Diagram canvas"), this.canvas.node.setAttribute("tabindex", "0"), this._liveRegion = document.createElement("div"), this._liveRegion.setAttribute("aria-live", "polite"), this._liveRegion.setAttribute("aria-atomic", "true"), this._liveRegion.style.cssText = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;", this.element.appendChild(this._liveRegion), this.element.style.overflow = this.element.style.overflow || "hidden", getComputedStyle(this.element).position === "static" && (this.element.style.position = "relative");
    const t = this.canvas.node;
    t?.style && (t.style.width = "100%", t.style.height = "100%", t.style.display = "block"), t?.removeAttribute?.("width"), t?.removeAttribute?.("height"), t?.setAttribute?.("preserveAspectRatio", "xMidYMid slice");
    const e = this.element.getBoundingClientRect();
    this.options.viewPort = this.options.viewPort || {};
    const n = this.options.viewPort.originalWidth || Math.round(e.width) || 800, o = this.options.viewPort.originalHeight || Math.round(e.height) || 600;
    this.options.viewPort.originalWidth = n, this.options.viewPort.originalHeight = o;
    const s = this.options.viewPort.left ?? 0, r = this.options.viewPort.top ?? 0;
    this.canvas.viewbox(s, r, n, o), this._setupResizeObserver(), this.nodes = new Yc(this), this.invoker = new Xc(this), this.applyContainerStyle(), this.setupSelectionHandling(), this.options.viewPort?.showCoordinates && this.setupCoordinateCallbacks(), this.setupFrameCallbacks(), this.panZoom = new hs(this, this.options.panZoom);
    const a = Bl();
    a && (this.birdsEye = new a.BirdsEye(this, this.options.birdsEye)), this.options.birdsEye?.enabled && (this._birdsEyeTimeoutId = setTimeout(() => {
      this._destroyed || this.birdsEye.enable();
    }, 200));
    const l = (b) => {
      this.undoRedo = new b.UndoRedo(this, {
        enabled: this.options.showUndoRedo !== !1
      });
      for (const [w, x] of this._undoListenersWaiting) x(this.undoRedo.subscribe?.(w) ?? (() => {
      }));
      this._undoListenersWaiting.clear(), this.undoRedo.snap?.(!0);
    }, c = Fl();
    l(c), this.setupUndoGestures(), this.multiSelection = new ds(this, {
      enabled: this.options.showMultiSelect !== !1
    }), this.grid = new us(this, {
      enabled: this.options.viewPort?.showGrid || !1,
      gridSize: this.options.viewPort?.gridSize || 20,
      // Re-apply the persisted snap-to-grid setting so it survives reload.
      snapToGrid: this.options.viewPort?.snapToGrid || !1
    }), this.options.viewPort?.showGrid && this.grid.show();
    const h = (b) => {
      this.keyboard = new b.Keyboard(this), this.options.enabled !== !1 && this.keyboard.bindGlobal();
    }, d = Ul();
    h(d);
    const u = (b) => {
      this.mediaInput = new b.MediaInput(this), this.options.enabled !== !1 && this.mediaInput.enable();
    }, p = Hl();
    u(p);
    const f = (b) => {
      this.contextMenu = new b.ContextMenu(this), this.options.enabled !== !1 && this.contextMenu.enable();
    }, g = $l();
    f(g), this.collab = new bs(this), this.zoomSlider = new Ss(this, {
      enabled: this.options.showZoom || !1
    });
    const y = (b) => {
      this.presentation = new b.Presentation(this);
    }, m = Wl();
    y(m), this.camera = new _h(this), this.viewCull = Vr(this), this.makeResponsive(), this.options.viewPort?.showCoordinates && (this._coordDisplayTimeoutId = setTimeout(() => {
      this._destroyed || this.addCoordinateDisplay();
    }, 150));
  }
  /**
   * Destroy the Slate, cleaning up all sub-modules, timers, and event listeners.
   * Follows the PanZoom.ts pattern: clear timers → remove listeners → chain to owned objects.
   */
  destroy() {
    try {
      this._lineTool?.cancel();
    } catch {
    }
    if (this._destroyed = !0, this._dragPolicies = [], this._governedDragNode = null, this._frameViewTimer && clearTimeout(this._frameViewTimer), this._frameSettleTimer && clearTimeout(this._frameSettleTimer), this._frameRecheck !== null && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(this._frameRecheck), this._selectedLine = null, this._resizeObserver && (this._resizeObserver.disconnect(), this._resizeObserver = null), typeof window < "u") {
      const e = window;
      Array.isArray(e.__slateboxInstances) && (e.__slateboxInstances = e.__slateboxInstances.filter(
        (n) => n !== this
      ));
    }
    this._birdsEyeTimeoutId !== null && (clearTimeout(this._birdsEyeTimeoutId), this._birdsEyeTimeoutId = null), this._coordDisplayTimeoutId !== null && (clearTimeout(this._coordDisplayTimeoutId), this._coordDisplayTimeoutId = null), this._nodeNotifyTimeoutId !== null && (clearTimeout(this._nodeNotifyTimeoutId), this._nodeNotifyTimeoutId = null), this._coordinateIntervalId !== null && (clearInterval(this._coordinateIntervalId), this._coordinateIntervalId = null);
    const t = this.element.querySelector("#slate-coordinates");
    t && t.remove(), this.canvas.off("click"), this._windowPointerDownHandler && (window.removeEventListener("pointerdown", this._windowPointerDownHandler, !0), this._windowPointerDownHandler = null), this._lastPointerDown = null, this.panZoom && this.panZoom.destroy(), this.birdsEye && this.birdsEye.disable(), this.zoomSlider && this.zoomSlider.destroy(), this.keyboard && this.keyboard.unbindGlobal(), this.mediaInput && this.mediaInput.destroy(), this.contextMenu && this.contextMenu.disable(), this.multiSelection && this.multiSelection.disable();
    for (const [e, n, o] of this._undoGestureHandlers) o.removeEventListener(e, n, !0);
    this._undoGestureHandlers = [], this._undoPointers.clear(), this.undoRedo && this.undoRedo.clear(), this.collab && this.collab.disconnect(), this.camera?.destroy(), this.viewCull?.destroy(), this.presentation && this.presentation.stop(), this.grid && this.grid.hide(), this.nodes && this.nodes.clear(), this.selectedNodes = [], this._hadGroupSelection = !1, this.canvas && this.canvas.remove(), this._liveRegion && (this._liveRegion.remove(), this._liveRegion = null);
  }
  /**
   * Take the arrow keys over from the canvas (a presenter's Next and Back), or give them back with null. Every arrow
   * the canvas would act on (moving the keyboard focus between notes, nudging the selection) goes to `handler` first;
   * when it returns true the canvas leaves that key alone, otherwise it acts as before. A governed note's own keys
   * (a workshop card staged by the arrows while it is the selection) still come first, and a control outside the
   * canvas keeps its keys as always. The canvas does not call preventDefault for the handler: `() => true` simply
   * steps the canvas aside for a host that listens to the keys itself. Nothing is saved.
   */
  claimArrowKeys(t) {
    this._arrowKeys = typeof t == "function" ? t : null;
  }
  /** The host's hold on the arrow keys, or null (see claimArrowKeys). */
  arrowKeysClaim() {
    return this._arrowKeys;
  }
  /**
   * Announce a message to screen readers via the hidden aria-live region.
   * Used for state changes: node add/remove, selection changes, zoom changes.
   */
  announce(t) {
    this._announcementsHeld > 0 || this._liveRegion && (this._liveRegion.textContent = "", setTimeout(() => {
      this._liveRegion && (this._liveRegion.textContent = t);
    }, 50));
  }
  /**
   * Run `fn` without live-region announcements, for a caller that will describe the
   * whole action in one announcement of its own.
   */
  withoutAnnouncements(t) {
    this._announcementsHeld++;
    try {
      return t();
    } finally {
      this._announcementsHeld--;
    }
  }
  /**
   * Emit a v1-compatible change package to the host application via
   * `options.events.onSlateChanged(pkg, collabUsers)`.
   *
   * Suppressed while a remote package is being applied (see
   * {@link beginRemoteApply}) so remote changes are never echoed back to the
   * host as local ones — mirroring v1's clientID filtering.
   *
   * @param type - v1 package type (e.g. "onNodeAdded", "onNodesMove")
   * @param data - v1-shaped package data
   */
  emitSlateChange(t, e = {}) {
    if (this._applyingRemote > 0 || this._onlyHere > 0 || this._destroyed) return;
    const n = this.options.events?.onSlateChanged;
    if (!n) return;
    const o = { type: t, data: e };
    if (this.options.instance && (o.instanceId = this.options.instance), this._emitDeferred) {
      this._emitQueue.push(o);
      return;
    }
    this.collab?.noteHostChange?.(t);
    let s = [];
    try {
      s = this.collab?.getCollabUsers?.() ?? [];
    } catch {
    }
    try {
      n(o, s)?.catch?.(
        (a) => console.warn("SLATE_EVENTS_DEBUG: onSlateChanged handler rejected", a)
      );
    } catch (r) {
      console.warn("SLATE_EVENTS_DEBUG: onSlateChanged handler threw", r);
    }
  }
  /**
   * Broadcast a library-originated change to collaborators AND surface it to
   * the host (collab.send emits onSlateChanged — v1 echo semantics). This is
   * what interactive mutations (drag, resize, rotate, z-order, delete…) call:
   * in v1 every one of them went out through collab.send. Suppressed while a
   * remote package is being applied so remote changes never re-broadcast.
   */
  broadcast(t, e = {}) {
    if (!(this._applyingRemote > 0 || this._onlyHere > 0 || this._destroyed)) {
      if (this._dragPolicies.length) {
        if (this._policyAuthority > 0) return;
        this.offerGovernedLine(t, e);
        const n = this.screenGovernedPackage(t, e);
        if (n === null) return;
        n !== void 0 && (e = n);
      }
      typeof this.collab?.send == "function" ? this.collab.send({ type: t, data: e }) : this.emitSlateChange(t, e), this.recordUndoFor(t);
    }
  }
  /**
   * Make a change on this screen only: nothing it broadcasts reaches collaborators or the
   * host's save, and nothing is recorded for undo (a host step records itself, see
   * {@link beginHostStep}). A host uses it for a step that only its own save makes real (a
   * note and a card trading places): the person sees it at once, and the host sends it with
   * {@link sendHeld} once saved. Until then nobody else, and no one who joins, has seen it.
   */
  onlyHere(t) {
    this._onlyHere++;
    try {
      return t();
    } finally {
      this._onlyHere--;
    }
  }
  /**
   * Send packages for a change made with {@link onlyHere}, once the host has saved it: to
   * collaborators (and so to the host's save), or to the host alone without collaboration.
   * Sent even while a package from the room is being applied: it is this person's own change.
   */
  sendHeld(t) {
    if (this._destroyed || !t.length) return;
    const e = t.filter((o) => {
      const s = o.data?.id;
      return (o.type === "onNodeAdded" || o.type === "onNodeDeleted") && typeof s == "string" && this.collab?.tellRoomOfTrade?.(s) === !0;
    });
    for (const o of e) this.emitSlateChange(o.type, o.data);
    const n = t.filter((o) => !e.includes(o));
    if (n.length)
      if (typeof this.collab?.send == "function")
        this.collab.send(n);
      else
        for (const o of n) this.emitSlateChange(o.type, o.data);
  }
  /**
   * The note and card trades the host's server has stored (the newest trade of each note) and
   * the workshop revision they are complete through. A trade this screen has not drawn is drawn
   * now, and the room is told of any it has not been (see Collab.settleTrades). Call it before
   * telling the slate a trade of this person's own was saved.
   */
  settleTrades(t, e) {
    this._destroyed || this.collab?.settleTrades?.(t, e);
  }
  /** The workshop revision through which this screen draws every trade: for the drawing save. */
  tradesThrough() {
    return this.collab?.tradesSettledThrough?.() ?? 0;
  }
  /**
   * A trade of this person's own, of note `id`, waits for the host's answer: until then a trade the
   * server tells of is not drawn over this screen's copy of the note (see Collab.holdTrade).
   */
  holdTrade(t, e) {
    this._destroyed || !e || typeof e.then != "function" || this.collab?.holdTrade?.(t, e);
  }
  /** Draw a traded note as the server's trade has it again (this person's own copy was taken away). */
  keepTrade(t) {
    this._destroyed || this.collab?.keepTrade?.(t);
  }
  /**
   * A host step made with {@link onlyHere} waits for `saved`, the host's own save of it. The
   * host's drawing save can wait for every such step with {@link whenHeldSettled}, so it never
   * stores a step its own save has not made real.
   */
  holdUntil(t) {
    const e = t.then(
      () => {
      },
      () => {
      }
    );
    this._held.add(e), e.then(() => this._held.delete(e));
  }
  /** True while a host step made on this screen waits for its save. */
  hasHeldChanges() {
    return this._held.size > 0;
  }
  /** Resolves once no host step waits for its save (saved, refused or failed). */
  async whenHeldSettled() {
    for (; this._held.size; ) await Promise.all([...this._held]);
  }
  /** Record a debounced undo checkpoint for a document-mutating package. */
  recordUndoFor(t) {
    this._othersChange > 0 || this.undoRedo && !me.NON_UNDOABLE.has(t) && (t === "onNodeDeleted" && typeof this.undoRedo.snapAfterGesture == "function" ? this.undoRedo.snapAfterGesture() : t === "onNodeTextChanged" && this.undoRedo.inGesture?.() ? this.undoRedo.forceSnapshot?.() : this.undoRedo.snap?.());
  }
  /**
   * A press on this canvas (a drag, a resize, a rotation, a line drawn, a marquee) is one
   * undo step, whatever it changes and however many packages it sends: the step is
   * recorded when the last pointer pressed on the canvas is let go.
   */
  setupUndoGestures() {
    if (typeof window > "u" || !this.element) return;
    const t = (a) => {
      if (a !== void 0) {
        if (!this._undoPointers.delete(a) || this._undoPointers.size) return;
      } else {
        if (!this._undoPointers.size) return;
        this._undoPointers.clear();
      }
      this.undoRedo?.endGesture?.();
    }, e = (a) => {
      const l = a.target;
      !l || !this.element?.contains(l) || this._undoPointers.has(a.pointerId) || (this._undoPointers.size || this.undoRedo?.beginGesture?.(), this._undoPointers.add(a.pointerId));
    }, n = (a) => t(a.pointerId), r = [
      ["pointerdown", e, window],
      ["pointerup", n, window],
      ["pointercancel", n, window],
      ["blur", () => t(), window],
      ["visibilitychange", () => {
        document.visibilityState === "hidden" && t();
      }, document]
    ];
    for (const [a, l, c] of r) c.addEventListener(a, l, !0);
    this._undoGestureHandlers = r;
  }
  /** Undo this person's last step on this slate. False when there was nothing to undo. */
  undo() {
    return this._destroyed || this.isReadOnly?.() ? !1 : this.undoRedo?.undo?.() ?? !1;
  }
  /** Redo the step this person last undid. False when there was nothing to redo. */
  redo() {
    return this._destroyed || this.isReadOnly?.() ? !1 : this.undoRedo?.redo?.() ?? !1;
  }
  /** Whether this person has a step to undo. */
  canUndo() {
    return !!this.undoRedo?.canUndo?.();
  }
  /** Whether this person has an undone step to redo. */
  canRedo() {
    return !!this.undoRedo?.canRedo?.();
  }
  /** Whether there is something to undo and to redo, with the steps' names when their hosts gave them. */
  undoRedoState() {
    return this.undoRedo?.state?.() ?? { canUndo: !1, canRedo: !1, undoLabel: null, redoLabel: null };
  }
  /**
   * Hear whenever there comes to be something, or nothing, to undo or redo, and what each
   * undo or redo did (for a host's Undo and Redo controls). Returns a function that stops it.
   */
  onUndoRedo(t) {
    if (!this.undoRedo) {
      let e = null;
      const n = (o) => {
        e = o;
      };
      return this._undoListenersWaiting.set(t, n), () => {
        this._undoListenersWaiting.delete(t), e?.();
      };
    }
    return this.undoRedo.subscribe?.(t) ?? (() => {
    });
  }
  /**
   * Record a step the host made in its own state (a board's cards on its server) as the next
   * step of this person's undo history, undone and redone by the host (see HostStep).
   */
  recordHostStep(t) {
    this._destroyed || this.undoRedo?.recordHostStep?.(t);
  }
  /**
   * Draw a change someone else made (an agent's saved run, another page's import) on this
   * canvas: it is not a step of this person's own, and their undo history takes it in so
   * that no undo of theirs takes it away (see UndoRedo.absorbRemote). `change` may return
   * a promise: the history takes it in once it has settled.
   */
  async othersChange(t) {
    const e = this.undoRedo?.beforeRemote?.() ?? null;
    this._othersChange++;
    let n;
    try {
      n = await t();
    } finally {
      this._othersChange--, this.undoRedo?.absorbRemote?.(e);
    }
    return n;
  }
  /**
   * Draw a change of this person's own that their server already holds (a Keep in Ask
   * Slatebox, an import into this slate) as one step of their undo history: everything it
   * draws is recorded together once it has settled. Changes drawn one after another this
   * way, with no pause between them, are one step.
   */
  async ownStep(t) {
    this.undoRedo?.flushPending?.(), this._othersChange++;
    let e;
    try {
      e = await t();
    } finally {
      this._othersChange--, this.undoRedo?.snap?.();
    }
    return e;
  }
  /** True while {@link othersChange} draws someone else's change: nothing it sends is this person's step. */
  drawingOthersChange() {
    return this._othersChange > 0;
  }
  /** Queue onSlateChanged packages until flushEmits() (v1 collab-init timing). */
  deferEmits() {
    this._emitDeferred = !0;
  }
  /** Deliver queued packages and resume synchronous emission. */
  flushEmits() {
    this._emitDeferred = !1;
    const t = this._emitQueue.splice(0);
    for (const e of t)
      this.emitSlateChange(e.type, e.data);
  }
  /**
   * Apply `options.containerStyle` (background color / gradient / image) to
   * the container element. v1's canvas.refreshBackground equivalent — called
   * during init and again after loadJSON replaces the options.
   */
  applyContainerStyle() {
    const t = this.options.containerStyle;
    if (!t || !this.element) return;
    const e = mc(vh(t), t.backgroundGrain), n = this.element;
    n.style.backgroundImage = e.image, n.style.backgroundSize = e.size, n.style.backgroundRepeat = e.repeat, n.style.backgroundPosition = e.position, t.backgroundColor && (n.style.backgroundColor = t.backgroundColor), gc(this.canvas, t.backgroundGlows);
  }
  /**
   * v1: host-supplied permission check — true when the viewer cannot edit. Also true
   * when the collaboration relay granted this screen only a read role (its room token):
   * every edit guard then holds, so a viewer never makes a change it could not send.
   */
  isReadOnly() {
    return !!this.options.events?.isReadOnly?.() || this.collab?.isReadOnlyRole?.() === !0;
  }
  /** v1: host-supplied permission check — true when only comments are allowed. */
  isCommentOnly() {
    return !!this.options.events?.isCommentOnly?.();
  }
  /** v1: host-supplied permission check for removing comment nodes. */
  canRemoveComments() {
    return !!this.options.events?.canRemoveComments?.();
  }
  /**
   * Suppress emitSlateChange while applying a remote package (v1 echo semantics).
   * Calls nest: a package that loads a whole document holds its own begin until
   * the load has finished, long after the caller that applied the package ended
   * its own. Emission resumes when every begin has ended.
   */
  beginRemoteApply() {
    this._applyingRemote++;
  }
  /** Re-enable emitSlateChange after a remote package has been applied. */
  endRemoteApply() {
    this._applyingRemote > 0 && this._applyingRemote--;
  }
  /** True while a document load is in flight (see holdUntilLoaded). */
  isLoading() {
    return this._loadsInFlight.size > 0;
  }
  /** A document load started: nothing from the room is applied until it has finished. */
  holdUntilLoaded(t) {
    const e = t.then(
      () => {
      },
      () => {
      }
    );
    return this._loadsInFlight.add(e), e.then(() => this._loadsInFlight.delete(e)), t;
  }
  /**
   * Resolves once every note is drawn and no document load is in flight, or
   * `null` when that is already so. A note is built a moment after it is added,
   * and a whole document takes longer: a package applied before then (a name for
   * a note not yet drawn, a second replacement of a slate still loading) is lost
   * or lands on the wrong notes. Collab waits on this between packages.
   */
  whenBuilt() {
    const t = [
      ...this._loadsInFlight,
      ...this.nodes?.building?.() ?? []
    ];
    if (t.length === 0) return null;
    let e;
    const n = new Promise((s) => {
      e = setTimeout(() => {
        t.forEach((r) => this._loadsInFlight.delete(r)), this.nodes?.stopWaitingFor?.(t), s();
      }, 5e3);
    }), o = Promise.allSettled(t).then(() => clearTimeout(e));
    return Promise.race([o, n]);
  }
  /** Tell a host's bar over the selection when the view pans or zooms. */
  setupFrameCallbacks() {
    this.options.panZoom || (this.options.panZoom = {});
    const t = this.options.panZoom, e = t.onPan, n = t.onZoom;
    t.onPan = (o) => {
      this.frameViewChanged(), e?.(o);
    }, t.onZoom = (o) => {
      this.frameViewChanged(), n?.(o);
    };
  }
  setupCoordinateCallbacks() {
    const t = this.options.panZoom?.onPan, e = this.options.panZoom?.onZoom;
    this.options.panZoom || (this.options.panZoom = {}), this.options.panZoom.onPan = (o) => {
      this.updateCoordinateDisplay(), t && t(o);
    }, this.options.panZoom.onZoom = (o) => {
      this.updateCoordinateDisplay(), e && e(o);
    };
    const n = this.options.panZoom.onPanEnd;
    this.options.panZoom.onPanEnd = (o) => {
      n && n(o);
      try {
        const s = this.getPan();
        this.broadcast("onCanvasMove", {
          left: s.x,
          top: s.y,
          relative: { x: s.x, y: s.y },
          orient: this.getOrientation()
        });
      } catch {
      }
    };
  }
  addCoordinateDisplay() {
    if (!this.options.showCoordinates) return;
    console.log("COORD_DEBUG: Starting coordinate display creation");
    const t = document.createElement("div");
    t.id = "slate-coordinates", t.style.cssText = `
      position: absolute;
      top: 10px;
      left: 10px;
      background: rgba(0, 0, 0, 0.7);
      color: white;
      padding: 8px 12px;
      border-radius: 4px;
      font-family: monospace;
      font-size: 12px;
      pointer-events: none;
      z-index: 1000;
      min-width: 150px;
    `, this.element.style.position = this.element.style.position || "relative", this.element.appendChild(t), console.log(
      "COORD_DEBUG: Coordinate display element created and added to DOM"
    ), console.log("COORD_DEBUG: Element style:", t.style.cssText), console.log("COORD_DEBUG: Parent element:", this.element), t.textContent = "x: 0, y: 0, zoom: 1.00", this.updateCoordinateDisplay(), this.startCoordinatePolling();
  }
  startCoordinatePolling() {
    this._destroyed || (console.log("COORD_DEBUG: Starting coordinate polling"), this._coordinateIntervalId = setInterval(() => {
      this._destroyed || this.updateCoordinateDisplay();
    }, 200));
  }
  updateCoordinateDisplay() {
    const t = this.element.querySelector(
      "#slate-coordinates"
    );
    if (!t) {
      console.log("COORD_DEBUG: No coordinate display element found in DOM");
      return;
    }
    try {
      let e = { x: 0, y: 0 }, n = 1;
      if (this.panZoom && this.panZoom.isInitialized())
        e = this.getPan(), n = this.getZoom(), console.log(
          "COORD_DEBUG: Got values from panZoom - pan:",
          e,
          "zoom:",
          n
        );
      else {
        const s = this.canvas.viewbox();
        e = { x: s.x, y: s.y }, n = (this.element.getBoundingClientRect().width || s.width) / s.width || 1, console.log(
          "COORD_DEBUG: Got fallback values from viewBox - pan:",
          e,
          "zoom:",
          n
        );
      }
      const o = `x: ${Math.round(e.x)}, y: ${Math.round(
        e.y
      )}, zoom: ${n.toFixed(2)}`;
      t.textContent = o, Math.random() < 0.1 && console.log("COORD_DEBUG: Updated coordinates to:", o);
    } catch (e) {
      console.error("COORD_DEBUG: Error updating coordinates:", e), t.textContent = "x: ?, y: ?, zoom: ?";
    }
  }
  makeResponsive() {
  }
  /**
   * Add a new node to the slate.
   *
   * @param options - Node options including position, size, text, shape, colors, etc.
   * @returns The newly created Node instance
   *
   * @example
   * ```ts
   * slate.addNode({
   *   id: 'my-node', x: 200, y: 150,
   *   width: 120, height: 80, text: 'Hello',
   *   shape: 'rectangle', backgroundColor: '#4ecdc4'
   * });
   * ```
   */
  addNode(t = {}) {
    const e = this.nodes.add(t);
    return this._nodeNotifyTimeoutId = setTimeout(() => {
      this._destroyed || this.notifyNodeChanged(), e.announcedByCreator || this.announce(`Node added: ${e.options.text || "(unnamed)"}`);
    }, 100), this.broadcast("onNodeAdded", {
      id: e.id,
      nodeOptions: D(e.options)
    }), e;
  }
  /** Remove a node by ID. */
  removeNode(t) {
    const e = this.nodes.one(t);
    if (e && !this.capabilitiesOf(e).canDelete) return !1;
    const n = e?.options?.text || "(unnamed)", o = !!e?.options?.isComment;
    if (e && this.selectedNodes.some((r) => r.id === t)) {
      try {
        e.resizeRotate?.disable();
      } catch {
      }
      this.selectedNodes = this.selectedNodes.filter((r) => r.id !== t), this.selectionChanged();
    }
    const s = this.nodes.remove(t);
    return this.notifyNodeChanged(), this.announce(`Node removed: ${n}`), s && this.broadcast("onNodeDeleted", { id: t, isComment: o }), s;
  }
  /**
   * Notify that a node has changed (position, rotation, added, removed)
   * This triggers BirdsEye refresh if enabled
   */
  notifyNodeChanged(t) {
    this.birdsEye?.isEnabled() && this.birdsEye.scheduleRefresh();
  }
  /** @returns The node with the given ID, or undefined if not found. */
  getNode(t) {
    return this.nodes.one(t);
  }
  /** @returns All nodes currently on the slate. */
  getAllNodes() {
    return this.nodes.allNodes;
  }
  /**
   * Keep the lines under the notes (core/lineLayer.ts): the lines group goes after the frames at the
   * back and before every other note, whatever order the notes and lines were drawn in. Cheap when
   * nothing moved; called after anything that draws a line, adds a note or changes the notes' order.
   */
  keepLinesUnderNotes() {
    const t = this.canvas?.node, e = this.linesContainer?.node;
    if (!t || !e || this._destroyed) return;
    const n = this.nodes?.allNodes ?? [], o = /* @__PURE__ */ new Set();
    for (const r of n)
      for (const a of r.relationships?.getAssociations?.() ?? [])
        a?.parentId && o.add(a.parentId), a?.childId && o.add(a.childId);
    const s = [];
    for (const r of n) {
      const a = r.svgGroup?.node;
      if (!a) continue;
      const l = r.options;
      s.push({
        element: a,
        x: l.x ?? 0,
        y: l.y ?? 0,
        width: l.width ?? 0,
        height: l.height ?? 0,
        groupId: l.groupId || void 0,
        linked: o.has(l.id)
      });
    }
    try {
      Ys(t, e, s);
    } catch {
    }
  }
  /**
   * Keep every frame behind the notes it holds (core/frameLayer.ts): a note that wholly holds a
   * smaller note paints before it, whatever was moved, resized, raised or loaded last. The saved
   * order (the note list) is put right first, then the drawing; the lines follow (keepLinesUnderNotes).
   *
   * `persist` sends a changed list order to the room and the host's save, as one more step of the
   * change that asked for it (a drop, a resize, a raise). Without it the list changes on this screen
   * only, and the next save keeps it (a load). `list: false` puts the drawing right and leaves the
   * list alone (the drawing-only raise of a note being pressed or dragged). Returns whether anything
   * moved.
   */
  /** Whether `node` wholly holds another note on the slate: it is a frame (core/frameLayer.ts). */
  holdsNotes(t) {
    const e = t?.options;
    if (!e) return !1;
    const n = { x: e.x ?? 0, y: e.y ?? 0, width: e.width ?? 0, height: e.height ?? 0 };
    for (const o of this.nodes?.allNodes ?? []) {
      if (o === t) continue;
      const s = o.options;
      if (_s(n, { x: s.x ?? 0, y: s.y ?? 0, width: s.width ?? 0, height: s.height ?? 0 })) return !0;
    }
    return !1;
  }
  keepFramesBehind({ persist: t = !1, list: e = !0 } = {}) {
    if (this._destroyed) return !1;
    const n = this.nodes?.allNodes ?? [];
    if (n.length < 2) return !1;
    const o = (r) => {
      const a = r.options;
      return { node: r, x: a.x ?? 0, y: a.y ?? 0, width: a.width ?? 0, height: a.height ?? 0 };
    };
    let s = !1;
    try {
      if (e) {
        const a = n.map(o), l = ks(a);
        if (l !== a) {
          const c = l.map((d) => d.node.options.id);
          this.nodes.setOrder?.(c), s = !0;
          const h = l.find((d, u) => d !== a[u]);
          t && h && this.broadcast("onNodeToBack", { id: h.node.options.id, order: c });
        }
      }
      const r = this.canvas?.node;
      if (r) {
        const a = [];
        for (const l of n) {
          const c = l.svgGroup?.node;
          c && a.push({ element: c, ...o(l) });
        }
        wh(r, a) && (s = !0);
      }
    } catch {
      return s;
    }
    return s && this.keepLinesUnderNotes(), s;
  }
  // Get the pan/zoom viewport for adding content that should pan/zoom
  /** @returns The SVG root canvas (used as the viewport for pan/zoom). */
  getViewport() {
    return console.log("VIEWPORT_DEBUG: Using root canvas (SVG.js panzoom)"), this.canvas;
  }
  // Get viewport with retry logic for proper initialization
  /** @returns Promise resolving to the SVG root canvas. */
  getViewportAsync() {
    return console.log(
      "VIEWPORT_DEBUG: Returning root canvas immediately (SVG.js panzoom)"
    ), Promise.resolve(this.canvas);
  }
  // Pan/Zoom API methods
  /** Enable pan and zoom interactions. */
  enablePanZoom() {
    this.panZoom.enable();
  }
  /** Disable pan and zoom interactions. */
  disablePanZoom() {
    this.panZoom.disable();
  }
  /** Enable canvas panning. */
  enablePan() {
    this.panZoom.enablePan();
  }
  /** Disable canvas panning. */
  disablePan() {
    this.panZoom.disablePan();
  }
  /** Enable canvas zoom. */
  enableZoom() {
    this.panZoom.enableZoom();
  }
  /** Disable canvas zoom. */
  disableZoom() {
    this.panZoom.disableZoom();
  }
  /**
   * Pan to a specific position.
   * @param point - { x, y } target position
   */
  pan(t) {
    this.panZoom.pan(t), this.frameViewChanged();
  }
  /**
   * Pan by a relative delta.
   * @param delta - { dx, dy } distance to pan
   */
  panBy(t) {
    this.panZoom.panBy(t), this.frameViewChanged();
  }
  /**
   * Set the zoom level.
   * @param level - Zoom factor (1 = 100%)
   */
  zoom(t) {
    this.panZoom.zoom(t), this.frameViewChanged(), this.announce(`Zoom: ${Math.round(t * 100)}%`), this.broadcast("onZoom", { zoomLevel: t });
  }
  /**
   * Zoom by a relative factor.
   * @param factor - Multiplier applied to current zoom
   */
  zoomBy(t) {
    this.panZoom.zoomBy(t), this.frameViewChanged();
  }
  /** Zoom in one step. */
  zoomIn() {
    this.panZoom.zoomIn();
  }
  /** Zoom out one step. */
  zoomOut() {
    this.panZoom.zoomOut();
  }
  /**
   * Zoom centered on a point.
   * @param level - Target zoom level
   * @param point - { x, y } focus point
   */
  zoomAtPoint(t, e) {
    this.panZoom.zoomAtPoint(t, e);
  }
  /** Reset both pan and zoom to defaults. */
  resetPanZoom() {
    this.panZoom.reset();
  }
  /** Reset zoom to 100%. */
  resetZoom() {
    this.panZoom.resetZoom();
  }
  /** Reset pan position to origin. */
  resetPan() {
    this.panZoom.resetPan();
  }
  /** Zoom/pan to fit all nodes in the viewport. */
  fitToContent() {
    this.panZoom.fit();
  }
  /**
   * Show a region of the world (a workshop's `bounds`, say) as large as its width
   * allows, up to `maxZoom`. Taller than the canvas, it starts at the top and the
   * rest is reached by panning: the fit for a board on a phone.
   *
   * @param region  world coordinates
   * @param padding room left at each side, in world units
   * @param maxZoom the largest scale to use (1 = 100%, the default)
   */
  fitToWidth(t, e = 16, n = 1) {
    this.panZoom.fitWidth(t, e, n);
  }
  /** Pan to center all nodes in the viewport. */
  centerContent() {
    this.panZoom.center();
  }
  /** @returns Current zoom level (1 = 100%). */
  getZoom() {
    return this.panZoom.getZoom();
  }
  /** @returns Current pan position as { x, y }. */
  getPan() {
    return this.panZoom.getPan();
  }
  /**
   * Notify pan/zoom that the viewport was resized: the view box takes the element's size now,
   * keeping the zoom and the view's centre, as the ResizeObserver would on its next turn. A host
   * that changes the canvas's size itself (a panel beside or under it opening or closing) calls
   * this in the same task, so nothing reads or paints a view box shaped for the old size: with
   * preserveAspectRatio "slice", a taller element would otherwise crop the view's sides.
   */
  resizePanZoom() {
    this.panZoom.resize(), this._syncViewBoxToElement();
  }
  /**
   * Keep the viewBox 1:1 with the container pixel size across resizes so the
   * infinite canvas always fills its element and never distorts. Preserves
   * the current zoom level and the world-point at the viewBox center.
   */
  _setupResizeObserver() {
    typeof ResizeObserver > "u" || (this._resizeObserver = new ResizeObserver(() => this._syncViewBoxToElement()), this._resizeObserver.observe(this.element));
  }
  /**
   * Shape the view box to the element's pixel size, keeping the zoom and the world point at the
   * view's centre. Does nothing when the size is the one already taken. Shared by the
   * ResizeObserver and resizePanZoom, so a size taken by one is not taken again by the other.
   */
  _syncViewBoxToElement() {
    if (this._destroyed || !this.element?.getBoundingClientRect) return;
    const t = this.element.getBoundingClientRect(), e = Math.max(1, Math.round(t.width)), n = Math.max(1, Math.round(t.height));
    if (e === this._viewSizeW && n === this._viewSizeH) return;
    const o = this.canvas.viewbox();
    if (!o || ![o.x, o.y, o.width, o.height].every(Number.isFinite)) return;
    const s = o.width / (this._viewSizeW || e);
    this._viewSizeW = e, this._viewSizeH = n;
    const r = o.x + o.width / 2, a = o.y + o.height / 2, l = e * s, c = n * s;
    this.canvas.viewbox(r - l / 2, a - c / 2, l, c), this.options.viewPort = this.options.viewPort || {}, this.options.viewPort.originalWidth = e, this.options.viewPort.originalHeight = n, this.frameViewChanged();
  }
  /**
   * Bounding-box orientation of the current content (v1 contract):
   * `{orientation, width, height, left, top}` computed over all nodes with
   * 10px padding, falling back to the viewport dimensions when empty.
   */
  getOrientation() {
    const t = this.nodes?.allNodes ?? [], e = this.options.viewPort || {};
    let n = e.width ?? e.originalWidth ?? 800, o = e.height ?? e.originalHeight ?? 600, s = 0, r = 0, a = "landscape";
    if (t.length > 0) {
      let c = 1 / 0, h = 1 / 0, d = -1 / 0, u = -1 / 0;
      t.forEach((f) => {
        const g = f.options.x ?? 0, y = f.options.y ?? 0, m = f.options.width ?? 0, b = f.options.height ?? 0;
        c = Math.min(c, g - 10), h = Math.min(h, y - 10), d = Math.max(d, g + m + 10), u = Math.max(u, y + b + 10);
      });
      const p = this.boardChromes instanceof Set ? Array.from(this.boardChromes) : [];
      for (const f of p) {
        if (f.draft) continue;
        let g = null;
        try {
          g = f.plainBox();
        } catch {
          g = null;
        }
        !g || ![g.x, g.y, g.width, g.height].every(Number.isFinite) || (c = Math.min(c, g.x - 10), h = Math.min(h, g.y - 10), d = Math.max(d, g.x + g.width + 10), u = Math.max(u, g.y + g.height + 10));
      }
      s = Math.abs(c), r = Math.abs(h), n = d - c, o = u - h, o > n && (a = "portrait");
    }
    return { orientation: a, width: n, height: o, left: s, top: r };
  }
  // Selection Management
  setupSelectionHandling() {
    const t = (e) => {
      const n = e.target, o = document.activeElement;
      if (n && this.element?.contains(n) && o && o !== document.body && !this.element.contains(o)) o.blur?.();
      else if (n && o && o instanceof SVGElement && o !== this.canvas?.node && this.element?.contains(o)) {
        const s = n.closest?.("[data-node-id]");
        s && !s.contains(o) && o.blur?.();
      }
      e.pointerType === "touch" && e.isPrimary && n === this.canvas.node && this.selectedNodes.length === 1 && this.selectedNodes[0].beginNearbyTouchConnection(e) || (this._lastPointerDown = {
        x: e.clientX,
        y: e.clientY,
        onCanvas: !!n && (n === this.canvas.node || n.tagName?.toLowerCase() === "svg"),
        time: Date.now()
      });
    };
    window.addEventListener("pointerdown", t, !0), this._windowPointerDownHandler = t, this.canvas.on("click", (e) => {
      console.log(
        "SELECTION_DEBUG: Canvas click detected",
        e.target,
        "vs",
        this.canvas.node
      );
      const n = e.target === this.canvas.node || e.target && e.target.tagName === "svg";
      if (Date.now() - (this._rubberBandSelectedAt || 0) < 400) {
        this._rubberBandSelectedAt = 0;
        return;
      }
      const s = this._lastPointerDown, r = !!s && (!s.onCanvas || Math.hypot(
        (e.clientX ?? 0) - s.x,
        (e.clientY ?? 0) - s.y
      ) > 6);
      if (n && r) {
        console.log(
          "SELECTION_DEBUG: Drag-tail click (started on a handle/node or traveled) - not deselecting"
        );
        return;
      }
      n ? (console.log("SELECTION_DEBUG: Canvas clicked - deselecting all"), this.enteredGroupId = null, this.clearSelection(), this.clearLineCog(), this.options.events?.onCanvasClicked?.(e)) : console.log(
        "SELECTION_DEBUG: Click on non-canvas element, not deselecting"
      );
    }), this.canvas.on("dblclick", (e) => {
      if ((e.target === this.canvas.node || e.target && e.target.tagName === "svg") && !this.isReadOnly?.())
        try {
          const o = this.canvas.point(e.clientX, e.clientY), s = 120, r = 70, a = this.addNode({
            x: Math.round(o.x - s / 2),
            y: Math.round(o.y - r / 2),
            width: s,
            height: r,
            text: ""
          });
          this.selectNodes?.([a]);
        } catch {
        }
    });
  }
  /**
   * Select one or more nodes on the slate.
   *
   * This is the SINGLE ORCHESTRATOR for selection. It:
   * 1. Clears current selection unless addToSelection is true
   * 2. Adds the specified nodes to the selection set
   * 3. Calls updateSelectionResizeRotate() to enable handles on selected nodes
   * 4. Tells onSelectionChange listeners and the host's events.onSelectionFrame
   *
   * @param nodes - Array of nodes to select
   * @param addToSelection - If true, adds to existing selection instead of replacing it
   *
   * @example
   * ```ts
   * // Select a single node
   * slate.selectNodes([node]);
   * // Add to existing selection
   * slate.selectNodes([node2, node3], true);
   * ```
   */
  selectNodes(t, e = !1) {
    if (console.log(
      "SELECTION_DEBUG: Selecting nodes",
      t.map((o) => o.id),
      "addToSelection:",
      e
    ), this.clearLineCog(), t.some((o) => o?.isRemoved) && (t = t.filter((o) => !o.isRemoved), t.length === 0 && e))
      return;
    if (this._dragPolicies.length) {
      const o = this.screenSelection(t, e);
      t = o.nodes, e = o.addToSelection;
    }
    if (t.length === 1) {
      const o = this.getGroupIdOf(t[0]);
      if (this.enteredGroupId && o !== this.enteredGroupId && (this.enteredGroupId = null), o && o !== this.enteredGroupId) {
        const s = this.getGroupMembers(o);
        s.length > 1 && (t = s);
      }
    }
    e || this.clearSelection(), t.forEach((o) => {
      this.selectedNodes.includes(o) || (this.selectedNodes.push(o), o.onSelected());
    }), this.updateSelectionResizeRotate(), this.selectionChanged();
    const n = this.selectedNodes.length;
    n === 0 ? this.announce("No nodes selected") : n === 1 ? this.announce(`Node selected: ${this.selectedNodes[0].options.text || "(unnamed)"}`) : this.announce(`${n} nodes selected`), n > 1 && (this._hadGroupSelection = !0, this.options.events?.onGroupSelection?.(this.selectedNodes.slice()));
  }
  /**
   * Coalesce decoration-refresh storms (group rotate, collab bursts, paste +
   * rotate) into ONE overlay rebuild per animation frame. Idempotent and
   * cheap: the rebuild disables/re-enables handles for the whole selection,
   * so per-node calls must not each trigger a full pipeline pass.
   */
  queueSelectionDecorationRefresh() {
    if (this._decoRefreshQueued) return;
    this._decoRefreshQueued = !0;
    const t = () => {
      this._decoRefreshQueued = !1, this.updateSelectionResizeRotate();
    };
    typeof requestAnimationFrame < "u" ? requestAnimationFrame(t) : t();
  }
  updateSelectionResizeRotate() {
    if (console.log(
      "SELECTION_DEBUG: Updating resize/rotate for",
      this.selectedNodes.length,
      "selected nodes"
    ), this.nodes.allNodes.forEach((t) => {
      t.resizeRotate?.isEnabled?.() && (t.resizeRotate.disable(), console.log("SELECTION_DEBUG: Disabled resize/rotate on", t.id)), t.isConnectionHandlesEnabled?.() && (t.disableConnectionHandles(), console.log("SELECTION_DEBUG: Disabled connection handles on", t.id)), t.hideNodeCog?.();
    }), this.disableGroupResizeRotate(), this.selectedNodes.length === 0) {
      console.log(
        "SELECTION_DEBUG: No nodes selected - all resize/rotate disabled"
      );
      return;
    }
    if (!this.isReadOnly())
      if (this.selectedNodes.length === 1) {
        const t = this.selectedNodes[0];
        t.resizeRotate?.enable?.(), t.enableConnectionHandles?.(), t.showNodeCog?.(), console.log(
          "SELECTION_DEBUG: Enabled individual resize/rotate and connection handles on",
          t.id
        );
      } else
        console.log(
          "SELECTION_DEBUG: Creating group resize/rotate for",
          this.selectedNodes.length,
          "nodes (connection handles disabled for multi-selection)"
        ), this.createGroupResizeRotate();
  }
  // Node-level resize/rotate control (called by Node methods)
  /** Request resize/rotate enable for a specific node (checked against selection). */
  enableNodeResizeRotate(t) {
    this.selectedNodes.includes(t) ? console.log(
      "SELECTION_DEBUG: Node",
      t.id,
      "requested resize/rotate enable - already selected"
    ) : (console.log(
      "SELECTION_DEBUG: Node",
      t.id,
      "requested resize/rotate enable - selecting it"
    ), this.selectNodes([t], !1));
  }
  /** Disable resize/rotate for a specific node. */
  disableNodeResizeRotate(t) {
    console.log(
      "SELECTION_DEBUG: Node",
      t.id,
      "requested resize/rotate disable"
    ), t.resizeRotate?.isEnabled?.() && t.resizeRotate?.disable?.(), t.isConnectionHandlesEnabled() && t.disableConnectionHandles();
  }
  disableGroupResizeRotate() {
    console.log("SELECTION_DEBUG: Disabling group resize/rotate"), this.selectedNodes.forEach((t) => {
      t.disableResizeRotate();
    }), this.groupResizeRotate && (this.groupResizeRotate.remove(), this.groupResizeRotate = null);
  }
  createGroupResizeRotate() {
    console.log("SELECTION_DEBUG: Creating group resize/rotate controller"), this.groupResizeRotate && this.groupResizeRotate.remove();
    const t = this.calculateGroupBoundingBox();
    if (![t.x, t.y, t.width, t.height].every(
      Number.isFinite
    ) || t.width <= 0 || t.height <= 0)
      return;
    this.groupResizeRotate = this.canvas.group(), this.groupResizeRotate.rect(t.width, t.height).move(t.x, t.y).fill("transparent").stroke({ color: "#4a90e2", width: 2, dasharray: "5,5" }).attr("pointer-events", "none"), this.selectedNodes.some((n) => !this.mayMove(n) || this.capabilitiesOf(n).canRotate === !1) || this.addGroupRotateHandle(t);
  }
  /**
   * Attach an interactive rotate knob to the group-selection outline. Dragging it
   * rotates every selected node about the group centre: each member's centre is
   * revolved around the group centre and the same delta is added to the member's
   * own rotationAngle, so the whole selection turns rigidly (Miro group rotate).
   *
   * Angle math is done in SCREEN space (invariant to the uniform viewBox zoom/pan),
   * then the delta is applied in world space to positions + per-node angles.
   */
  addGroupRotateHandle(t) {
    const e = this.groupResizeRotate;
    if (e)
      try {
        const n = t.x + t.width / 2, o = t.y + t.height / 2, s = e.group().addClass("slatebox-group-rotate");
        pi(s);
        const r = s.node;
        r.setAttribute("aria-label", "Rotate selection"), r.style.touchAction = "none";
        const { x: a, y: l, width: c, height: h } = t, d = [
          [a, l],
          [n, l],
          [a + c, l],
          [a + c, o],
          [a + c, l + h],
          [n, l + h],
          [a, l + h],
          [a, o]
        ], u = () => {
          const _ = e.node.getScreenCTM?.(), k = _ ? Math.hypot(_.a, _.b) : 1;
          return k > 0 && Number.isFinite(k) ? k : 1;
        }, p = () => mi(s, d, u());
        s.__relayout = p, r.__relayout = p, p();
        const f = new yi();
        let g = !1, y = 0, m = { x: 0, y: 0 }, b = [];
        const w = () => {
          const _ = e.node.getScreenCTM();
          return _ ? { x: _.a * n + _.c * o + _.e, y: _.b * n + _.d * o + _.f } : { x: 0, y: 0 };
        }, x = (_) => {
          const k = _ * Math.PI / 180, N = Math.cos(k), O = Math.sin(k);
          b.forEach((P) => {
            const E = P.cx - n, M = P.cy - o, R = n + E * N - M * O, z = o + E * O + M * N, L = P.node.options.width || 0, U = P.node.options.height || 0, F = P.node.options.rotate = P.node.options.rotate || {};
            F.rotationAngle = _ ? xt(P.angle + _) : P.angle, P.node.position(R - L / 2, z - U / 2);
          });
        };
        let v = 0;
        const A = (_) => {
          if (!g) return;
          this.frameGestureStart("group-rotate");
          const k = Math.atan2(_.clientY - m.y, _.clientX - m.x), N = _.pointerType === "touch";
          v = gn((k - y) * 180 / Math.PI, { shift: _.shiftKey, coarse: N }), x(v);
          const O = qe(_);
          O && f.show(v, O.x, O.y, N);
        }, S = () => {
          g = !1, f.hide(), document.documentElement.style.cursor = "", r.removeAttribute("data-state"), r.__paintKnob?.(), window.removeEventListener("pointermove", A), window.removeEventListener("pointerup", C), window.removeEventListener("pointercancel", C), window.removeEventListener("keydown", T, !0);
        }, C = () => {
          g && (S(), this.broadcast("onNodesMove", {
            nodeOptions: this.selectedNodes.map((_) => D(_.options))
          }), this.announce(`Rotated the selection by ${Math.round(v)} degrees`), this.updateSelectionResizeRotate(), this.frameGestureEnd("group-rotate"));
        }, T = (_) => {
          _.key !== "Escape" || !g || (_.preventDefault(), _.stopImmediatePropagation(), S(), x(0), this.announce("Rotate cancelled"), this.updateSelectionResizeRotate(), this.frameGestureEnd("group-rotate"));
        };
        s.on("pointerdown", (_) => {
          _.preventDefault?.(), _.stopPropagation?.(), g = !0, v = 0, m = w(), y = Math.atan2(_.clientY - m.y, _.clientX - m.x), b = this.selectedNodes.map((k) => ({
            node: k,
            cx: (k.options.x || 0) + (k.options.width || 0) / 2,
            cy: (k.options.y || 0) + (k.options.height || 0) / 2,
            angle: k.options.rotate?.rotationAngle || 0
          })), r.setAttribute("data-state", "active"), r.__paintKnob?.(), p(), document.documentElement.style.cursor = pn, window.addEventListener("pointermove", A), window.addEventListener("pointerup", C), window.addEventListener("pointercancel", C), window.addEventListener("keydown", T, !0);
        });
      } catch {
      }
  }
  calculateGroupBoundingBox() {
    if (this.selectedNodes.length === 0)
      return { x: 0, y: 0, width: 100, height: 100 };
    let t = 1 / 0, e = 1 / 0, n = -1 / 0, o = -1 / 0;
    return this.selectedNodes.forEach((s) => {
      const r = this.rotatedBounds(s);
      t = Math.min(t, r.minX), e = Math.min(e, r.minY), n = Math.max(n, r.maxX), o = Math.max(o, r.maxY);
    }), {
      x: t,
      y: e,
      width: n - t,
      height: o - e
    };
  }
  createGroupHandle(t, e, n, o) {
    t.circle(8).fill("#4a90e2").stroke("#ffffff").attr("stroke-width", 2);
  }
  updateGroupHandle(t, e, n, o) {
    t.center(e[0], e[1]);
  }
  handleGroupResize(t) {
    console.log("SELECTION_DEBUG: Group resize event", t);
    const { box: e } = t.detail, n = this.calculateGroupBoundingBox(), o = e.width / n.width, s = e.height / n.height;
    this.selectedNodes.forEach((r) => {
      const a = r.svgGroup.bbox(), l = (a.x - n.x) * o, c = (a.y - n.y) * s, h = a.width * o, d = a.height * s;
      r.setSize(h, d), r.position(e.x + l, e.y + c);
    });
  }
  handleGroupRotate(t) {
    console.log("SELECTION_DEBUG: Group rotate event", t);
    const { angle: e } = t.detail, n = this.calculateGroupBoundingBox();
    n.x + n.width / 2, n.y + n.height / 2, this.selectedNodes.forEach((o) => {
      const s = o.getRotation();
      o.setRotation(s + e);
    });
  }
  /** Select a single node (convenience wrapper for selectNodes). */
  selectNode(t) {
    this.selectNodes([t], !1);
  }
  /**
   * Hear about changes to the selection. The listener is called with the notes now
   * selected, once per turn of the event loop in which the selection changed (a
   * click that replaces one selection with another is one call, not two). Returns a
   * function that stops listening.
   */
  onSelectionChange(t) {
    return this._selectionListeners.push(t), () => {
      this._selectionListeners = this._selectionListeners.filter((e) => e !== t);
    };
  }
  /** The selection changed; tell the listeners once the change has settled. */
  selectionChanged() {
    this.scheduleSelectionFrame(), !(this._selectionNoticeQueued || this._selectionListeners.length === 0) && (this._selectionNoticeQueued = !0, queueMicrotask(() => {
      if (this._selectionNoticeQueued = !1, this._destroyed) return;
      const t = this.selectedNodes.slice();
      for (const e of this._selectionListeners.slice())
        try {
          e(t);
        } catch (n) {
          console.warn("SELECTION: a selection listener threw", n);
        }
    }));
  }
  // ─── Selection frame (for a host's own context toolbar) ─────────────
  /**
   * Delete the selected notes, as the Delete key does: not for a viewer, not a
   * note the host governs, and a comment only where comments may be removed.
   */
  deleteSelection() {
    const t = this.getSelectedNodes().slice();
    if (!(!t.length || this.isReadOnly() || this.isCommentOnly())) {
      for (const e of t)
        this.mayDelete(e) && (e.options?.isComment && !this.canRemoveComments() || this.removeNode(e.id));
      this.clearSelection();
    }
  }
  /** Duplicate the selected notes, as the right-click menu does, and select the copies. */
  duplicateSelection() {
    const t = this.getSelectedNodes().filter((e) => this.capabilitiesOf(e).canDuplicate !== !1);
    !t.length || this.isReadOnly() || this.isCommentOnly() || this.contextMenu?.duplicate?.(t);
  }
  /** True when the host draws the context toolbar and the engine draws no pill. */
  hostDrawsToolbar() {
    return this.options.contextToolbar === "host";
  }
  /**
   * What is selected and where it is on screen now (see `onSelectionFrame`).
   * `moving` is true while a drag, resize, rotate, pan or zoom is under way.
   */
  getSelectionFrame() {
    const t = this._frameGestures.size > 0 || this._frameViewTimer !== null, e = this.selectedNodes.filter((o) => !o.isRemoved);
    if (e.length) {
      const o = this.screenRectOfNodes(e);
      return {
        kind: e.length === 1 ? "node" : "nodes",
        ids: e.map((s) => s.id),
        rect: o,
        topClearance: o ? this.measureTopClearance(e, o) : 0,
        moving: t
      };
    }
    const n = this._selectedLine;
    if (n) {
      let o = null;
      try {
        const s = n.connectable?.connector?.node;
        s?.isConnected && (o = Nh(s.getBoundingClientRect()));
      } catch {
        o = null;
      }
      if (o)
        return {
          kind: "line",
          avoid: [n.node, this.getNode?.(n.childId)].filter(Boolean).map((a) => this.screenRectOfNodes([a])).filter((a) => !!a),
          ids: [n.associationId],
          rect: o,
          // The endpoint handles stand a little proud of the line.
          topClearance: 10,
          moving: t,
          line: { nodeId: n.node.id, associationId: n.associationId, childId: n.childId }
        };
    }
    return { kind: "none", ids: [], rect: null, topClearance: 0, moving: !1 };
  }
  /** The line selected on the canvas, with its association, or null. */
  getSelectedLine() {
    const t = this._selectedLine;
    if (!t) return null;
    const e = t.node.relationships, n = e?.associations?.find((o) => o.id === t.associationId) ?? e?.getAssociation?.(t.childId) ?? null;
    return !n || t.node.isRemoved ? null : { node: t.node, association: n };
  }
  /**
   * Remove the selected line, the same way the engine's own pill does (the change
   * is broadcast, saved and undoable like any removed connection). False when no
   * line is selected or the line may not be removed.
   */
  removeSelectedLine() {
    const t = this._selectedLine;
    if (!t || this.isReadOnly()) return !1;
    const n = t.node.relationships?.removeAssociation?.(t.associationId);
    return this.clearLineCog(), n !== !1;
  }
  /**
   * Select a line, as clicking it does: its end handles show (each marking
   * whether it follows its note, is pinned or is free) and the host hears of it
   * through onSelectionFrame. False when the note holds no such line.
   */
  selectLine(t, e) {
    return !!this.nodes.one(t)?.connector?.selectConnection?.(e);
  }
  /**
   * Where an end of a line is on its note now, as a normalized anchor {x, y}
   * (pinning it there keeps it exactly where it is), or null for a free end.
   */
  lineEndAnchor(t, e, n) {
    return this.nodes.one(t)?.connector?.currentAnchor?.(e, n) ?? null;
  }
  /** Whether an end of a line follows its note, is pinned to a spot on its edge, or is free. */
  lineEndState(t, e, n) {
    return this.nodes.one(t)?.connector?.endState?.(e, n) ?? null;
  }
  /**
   * Pin an end of a line where it is now ("pinned"), at a spot on its note's
   * edge ({x, y}), or let it follow its note ("follow"). Saved, shared and
   * undoable. False for a free end, or when the slate cannot be edited.
   */
  setLineEnd(t, e, n, o) {
    return this.isReadOnly() || this.isCommentOnly() ? !1 : !!this.nodes.one(t)?.connector?.setEnd?.(e, n, o);
  }
  /**
   * The line tool: a line follows the pointer from the note; a click or tap on
   * another note connects to it, on empty canvas leaves its end free there;
   * Escape cancels. Resolves with what happened (see LineTool.ts).
   */
  startLineFrom(t) {
    const e = typeof t == "string" ? this.nodes.one(t) : t;
    return Gl().startLineTool(this, e);
  }
  /** Stop the line tool, if it is drawing. */
  cancelLineTool() {
    this._lineTool?.cancel();
  }
  /** True while the line tool is drawing a line. */
  isDrawingLine() {
    return !!this._lineTool;
  }
  /** Called by the connector when a line is selected on the canvas. */
  setSelectedLine(t, e, n, o) {
    this.selectedNodes.length && this.clearSelection(), this._selectedLine = { node: t, associationId: e, childId: n, connectable: o }, this.scheduleSelectionFrame();
  }
  /** A gesture of the selection started (drag, resize, rotate, pan). See onSelectionFrame. */
  frameGestureStart(t) {
    this._frameGestures.has(t) || (this._frameGestures.add(t), this._frameSettleTimer && (clearTimeout(this._frameSettleTimer), this._frameSettleTimer = null), this.sendMovingFrame());
  }
  /** That gesture ended: once nothing else is moving, the frame is sent again, still. */
  frameGestureEnd(t) {
    this._frameGestures.delete(t) && (this.keepLinesUnderNotes(), this.settleFrameSoon());
  }
  /**
   * The view changed (a pan or zoom step, or the canvas was resized). Each step
   * restarts a short wait; the frame is still again once the steps stop.
   */
  frameViewChanged() {
    if (!this._destroyed) {
      wa(this.element);
      for (const t of [...this.selectedNodes, this._connHoverOwner]) t?.updateConnectionHandlePositions();
      this._frameViewTimer && clearTimeout(this._frameViewTimer), this._frameViewTimer = setTimeout(() => {
        this._frameViewTimer = null, this.settleFrameSoon();
      }, 180), this.sendMovingFrame();
    }
  }
  /** A note's place or size changed outside a gesture: the frame may have moved. */
  nodeGeometryChanged(t) {
    if (this._frameGestures.size || this._frameViewTimer) return;
    this.keepLinesUnderNotes();
    const e = this._selectedLine;
    (this.selectedNodes.includes(t) || e && (e.node === t || e.childId === t.id)) && this.scheduleSelectionFrame();
  }
  sendMovingFrame() {
    if (this._frameMovingSent || this._destroyed) return;
    const t = this.getSelectionFrame();
    t.kind !== "none" && (this._frameMovingSent = !0, this.emitSelectionFrame({ ...t, moving: !0 }));
  }
  settleFrameSoon() {
    this._frameSettleTimer && clearTimeout(this._frameSettleTimer), this._frameSettleTimer = setTimeout(() => {
      this._frameSettleTimer = null, !(this._destroyed || this._frameGestures.size || this._frameViewTimer) && (this._frameMovingSent && (this._frameLastKey = ""), this._frameMovingSent = !1, this.emitSelectionFrame(this.getSelectionFrame()));
    }, 60);
  }
  /** Send the frame once the current change has settled (coalesced, and only when it changed). */
  scheduleSelectionFrame() {
    this._frameQueued || this._destroyed || (this._frameQueued = !0, queueMicrotask(() => {
      if (this._frameQueued = !1, this._destroyed) return;
      const t = this._frameGestures.size || this._frameViewTimer || this._frameSettleTimer;
      this.outlineEnteredGroup(!!t), !t && (this.emitSelectionFrame(this.getSelectionFrame()), typeof requestAnimationFrame < "u" && this._frameRecheck === null && (this._frameRecheck = requestAnimationFrame(() => {
        this._frameRecheck = null, !(this._destroyed || this._frameGestures.size || this._frameViewTimer) && this.emitSelectionFrame(this.getSelectionFrame());
      })));
    }));
  }
  /**
   * A light dashed outline round the entered group's members, so it reads that they are being edited one by
   * one (Escape steps out). Its line stays 1.5 screen px at every zoom; hidden while something moves.
   */
  outlineEnteredGroup(t) {
    this._groupOutline?.remove(), this._groupOutline = void 0;
    const e = t ? [] : this.getGroupMembers(this._entered);
    if (!e.length) return;
    let n = 1 / 0, o = 1 / 0, s = -1 / 0, r = -1 / 0;
    for (const a of e) {
      const l = this.rotatedBounds(a);
      n = Math.min(n, l.minX), o = Math.min(o, l.minY), s = Math.max(s, l.maxX), r = Math.max(r, l.maxY);
    }
    this._groupOutline = (this.markersContainer || this.canvas).rect(s - n + 12, r - o + 12).move(n - 6, o - 6).fill("none").stroke({ color: "#2d6cdf", width: 1.5, dasharray: "6 4" }).attr({ "vector-effect": "non-scaling-stroke", "pointer-events": "none", class: "sb-entered-group" });
  }
  emitSelectionFrame(t) {
    const e = t.rect, n = [
      t.kind,
      t.ids.join(","),
      t.moving,
      e ? [e.left, e.top, e.width, e.height].map((o) => Math.round(o)).join(",") : "-",
      Math.round(t.topClearance)
    ].join("|");
    if (n !== this._frameLastKey) {
      this._frameLastKey = n;
      try {
        this.options.events?.onSelectionFrame?.(t);
      } catch (o) {
        console.warn("SELECTION: onSelectionFrame threw", o);
      }
    }
  }
  /** The notes' (rotated) boxes, together, on screen. */
  screenRectOfNodes(t) {
    let e = 1 / 0, n = 1 / 0, o = -1 / 0, s = -1 / 0;
    for (const r of t) {
      const a = this.rotatedBounds(r);
      for (const [l, c] of [
        [a.minX, a.minY],
        [a.maxX, a.minY],
        [a.maxX, a.maxY],
        [a.minX, a.maxY]
      ]) {
        const h = this.worldToClient({ x: l, y: c });
        e = Math.min(e, h.x), n = Math.min(n, h.y), o = Math.max(o, h.x), s = Math.max(s, h.y);
      }
    }
    return [e, n, o, s].every(Number.isFinite) ? { left: e, top: n, right: o, bottom: s, width: o - e, height: s - n } : null;
  }
  /**
   * Room above the frame taken by the engine's handles: the top connect dot and
   * the rotate handle of one note, or the group's rotate knob. Read from what is
   * drawn when it is there, otherwise from the handles' known offsets.
   */
  measureTopClearance(t, e) {
    const n = this.getZoom?.() || 1;
    let o = 1 / 0;
    const s = (r) => {
      if (!r || !r.isConnected) return;
      const a = r.getBoundingClientRect();
      a.width > 0 && a.height > 0 && (a.right < e.left - Ho || a.left > e.right + Ho || a.top < e.top - 120 * Math.max(1, n) || a.top > e.bottom || (o = Math.min(o, a.top)));
    };
    if (t.length === 1) {
      const r = t[0];
      s(r.connectionHandles?.top?.node), this.element?.querySelectorAll?.(".svg_select_handle_rot").forEach((a) => s(a));
    } else if (this.groupResizeRotate)
      try {
        this.groupResizeRotate.node.querySelectorAll("circle").forEach((r) => s(r));
      } catch {
      }
    return Number.isFinite(o) && o < e.top ? Math.ceil(e.top - o) : t.length === 1 ? Math.ceil(35 * n + 9) : Se + fn / 2 + 4;
  }
  /** Deselect a single node. */
  deselectNode(t) {
    this.selectedNodes.includes(t) && (console.log("SELECTION_DEBUG: Deselecting node", t.id), this.selectedNodes = this.selectedNodes.filter((e) => e !== t), t.onDeselected(), this.putAwaySelectionUi(t), this.selectionChanged(), this.selectedNodes.length === 0 ? this.disableGroupResizeRotate() : this.updateSelectionResizeRotate());
  }
  /**
   * A note's outline, handles, plugs and cog live outside the note, in an overlay
   * the selection pass reaches only through the notes still on the slate. A note
   * leaving the selection (deselected, removed, or replaced by an undo) puts them
   * away itself, or they stay round empty canvas. NodesManager.clear() calls it for a
   * selected note a whole-slate replace takes away (the selection itself is dropped by
   * notifyNotesReplaced, once hosts have read it).
   * @internal
   */
  putAwaySelectionUi(t) {
    try {
      t.resizeRotate?.isEnabled?.() && t.resizeRotate.disable(), t.isConnectionHandlesEnabled?.() && t.disableConnectionHandles(), t.hideNodeCog?.();
    } catch {
    }
  }
  /** Deselect all currently selected nodes. */
  /** Remove the active line cog + endpoint handles (M1/L1), if any. */
  clearLineCog() {
    if (this._activeLineCog) {
      try {
        this._activeLineCog.remove();
      } catch {
      }
      this._activeLineCog = void 0;
    }
    if (this._activeLineConnectable) {
      try {
        this._activeLineConnectable._handlesPinned = !1, this._activeLineConnectable._revealHandles?.(!1), this._activeLineConnectable.deselectConnector?.();
      } catch {
      }
      this._activeLineConnectable = void 0;
    }
    this._selectedLine && (this._selectedLine = null, this.scheduleSelectionFrame());
  }
  clearSelection() {
    console.log("SELECTION_DEBUG: Clearing selection"), this.selectedNodes.forEach((t) => {
      t.onDeselected();
    }), this.selectedNodes.length && this.selectionChanged(), this.selectedNodes = [], this.updateSelectionResizeRotate(), this._hadGroupSelection && (this._hadGroupSelection = !1, this.options.events?.onGroupSelection?.([]));
  }
  /** @returns Array of currently selected nodes. */
  getSelectedNodes() {
    return this.selectedNodes;
  }
  // Backward compatibility
  /** @returns The first selected node, or null if none selected. */
  getSelectedNode() {
    return this.selectedNodes.length > 0 ? this.selectedNodes[0] : null;
  }
  /**
   * Align the selected (or given) nodes to their shared bounding box (Miro-style).
   * mode: left | centerH | right | top | middle | bottom. Broadcasts onNodesMove
   * so the change persists + syncs to collab. No-op for < 2 nodes.
   */
  /**
   * Axis-aligned bounding box of a node in WORLD coords, accounting for its
   * rotation (the four corners rotated about the node's center). Un-rotated → the
   * option box; rotated → the tight box enclosing the visually-rotated shape. This
   * is what alignment, distribution and the group-selection outline must use so
   * rotated nodes line up by what you SEE, not by their un-rotated option box.
   */
  rotatedBounds(t) {
    const e = t.options, n = e.x || 0, o = e.y || 0, s = e.width || 0, r = e.height || 0, a = e.rotate?.rotationAngle || 0;
    if (!a) return { minX: n, minY: o, maxX: n + s, maxY: o + r };
    const l = n + s / 2, c = o + r / 2, h = a * Math.PI / 180, d = Math.cos(h), u = Math.sin(h);
    let p = 1 / 0, f = 1 / 0, g = -1 / 0, y = -1 / 0;
    const m = [
      [n, o],
      [n + s, o],
      [n + s, o + r],
      [n, o + r]
    ];
    for (const [b, w] of m) {
      const x = b - l, v = w - c, A = l + x * d - v * u, S = c + x * u + v * d;
      p = Math.min(p, A), f = Math.min(f, S), g = Math.max(g, A), y = Math.max(y, S);
    }
    return { minX: p, minY: f, maxX: g, maxY: y };
  }
  alignNodes(t, e) {
    const n = this.freeNodes(e || this.getSelectedNodes()).filter((o) => this.mayMove(o));
    !n || n.length < 2 || ["left", "right", "centerH", "top", "bottom", "middle"].includes(t) && this.moveToPositions(n, wr(t, n.map((o) => this.layoutBoxOf(o))));
  }
  /**
   * Evenly distribute the selected (or given) nodes along an axis so the gaps
   * between them are equal; the outermost two stay put. axis: horizontal |
   * vertical. Broadcasts onNodesMove. No-op for < 3 nodes.
   */
  distributeNodes(t, e) {
    const n = this.freeNodes(e || this.getSelectedNodes()).filter((o) => this.mayMove(o));
    !n || n.length < 3 || t !== "horizontal" && t !== "vertical" || this.moveToPositions(n, xr(t, n.map((o) => this.layoutBoxOf(o))));
  }
  layoutBoxOf(t) {
    const e = t.options;
    return { id: t.id, x: e.x || 0, y: e.y || 0, width: e.width || 0, height: e.height || 0, rotationAngle: e.rotate?.rotationAngle || 0 };
  }
  moveToPositions(t, e) {
    e.forEach((n, o) => t[o].position(n.x, n.y)), this.broadcast("onNodesMove", {
      nodeOptions: t.map((n) => D(n.options))
    }), this.updateSelectionResizeRotate();
  }
  // ─── Grouping (Miro-style) ──────────────────────────────────────────
  //
  // A group is simply a set of nodes sharing a `groupId`. There is NO reparenting:
  // nodes stay in the canvas, so connectors/serialization are untouched. Group
  // behaviour is layered on the existing multi-selection machinery — selecting a
  // member selects all members, and drag/rotate/lock then act on the whole set.
  /** All nodes belonging to the given groupId (empty if none/falsy). */
  getGroupMembers(t) {
    return t ? this.nodes.allNodes.filter(
      (e) => e.options.groupId === t
    ) : [];
  }
  /** The groupId of a node, or null if it isn't grouped. */
  getGroupIdOf(t) {
    return t?.options?.groupId || null;
  }
  /** True if the node is a member of any group. */
  isGrouped(t) {
    return !!this.getGroupIdOf(t);
  }
  /** The groupId currently entered for member editing, or null. */
  getEnteredGroupId() {
    return this.enteredGroupId;
  }
  /**
   * Expand a node list to include every group-mate of any grouped node in it
   * (deduped, order-stable). Used so lock/rotate/etc. apply to whole groups.
   */
  expandToGroups(t) {
    const e = /* @__PURE__ */ new Map();
    return t.forEach((n) => {
      e.set(n.id, n);
      const o = this.getGroupIdOf(n);
      o && this.getGroupMembers(o).forEach((s) => e.set(s.id, s));
    }), [...e.values()];
  }
  /**
   * Group the selected (or given) nodes into ONE group so they select/move/rotate/
   * lock as a unit. Assigns a fresh groupId to every member (flattening any prior
   * groups in the selection into the new one, Miro-style). Persists via onNodesMove
   * and re-selects the whole new group. No-op for < 2 nodes.
   * @returns the new groupId, or null if nothing was grouped.
   */
  groupNodes(t) {
    const e = this.freeNodes(t || this.getSelectedNodes()).slice();
    if (e.length < 2) return null;
    const n = "grp-" + rt(8);
    return e.forEach((o) => {
      o.options.groupId = n;
    }), this.enteredGroupId = null, this.broadcast("onNodesMove", {
      nodeOptions: e.map((o) => D(o.options))
    }), this.selectNodes(e), n;
  }
  /**
   * Ungroup: dissolve every group represented in the selected (or given) nodes by
   * clearing each member's groupId. Persists and keeps the nodes multi-selected.
   */
  ungroupNodes(t) {
    const e = this.freeNodes(t || this.getSelectedNodes()), n = /* @__PURE__ */ new Set();
    if (e.forEach((s) => {
      const r = this.getGroupIdOf(s);
      r && n.add(r);
    }), !n.size) return;
    const o = [];
    n.forEach((s) => {
      this.getGroupMembers(s).forEach((r) => {
        r.options.groupId = void 0, o.push(r);
      });
    }), this.enteredGroupId = null, this.broadcast("onNodesMove", {
      // Use an explicit null tombstone in the collaboration package. JSON/Yjs
      // transports may omit `undefined`, which would leave peers in the old
      // group forever instead of clearing it.
      nodeOptions: o.map((s) => ({
        ...D(s.options),
        groupId: null
      }))
    }), this.selectNodes(o);
  }
  /**
   * Lock the selected (or given) nodes — and, for any grouped node, its whole
   * group — disabling drag/resize. Persists via onNodesMove.
   */
  lockNodes(t) {
    const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
    e.length && (e.forEach((n) => n.lock()), this.broadcast("onNodesMove", {
      nodeOptions: e.map((n) => D(n.options))
    }), this.updateSelectionResizeRotate());
  }
  /** Unlock the selected (or given) nodes and their groups. */
  unlockNodes(t) {
    const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
    e.length && (e.forEach((n) => n.unlock()), this.broadcast("onNodesMove", {
      nodeOptions: e.map((n) => D(n.options))
    }), this.updateSelectionResizeRotate());
  }
  /** True if every given (or selected) node is locked. */
  isSelectionLocked(t) {
    const e = t || this.getSelectedNodes();
    return e.length > 0 && e.every((n) => !!n.options.isLocked);
  }
  /**
   * Enter a group for individual-member editing (Miro double-click-into-group).
   * Selects `member` if given, else the first member. While entered, clicking a
   * member selects just that member instead of the whole group.
   */
  enterGroup(t, e) {
    const n = this.getGroupMembers(t);
    n.length < 2 || this.isReadOnly() || (this.enteredGroupId = t, this.selectNodes([e && n.includes(e) ? e : n[0]]));
  }
  /** Exit the currently-entered group and re-select it as a whole. */
  exitGroup() {
    const t = this.enteredGroupId;
    if (this.enteredGroupId = null, !t) return;
    const e = this.getGroupMembers(t);
    e.length && this.selectNodes(e);
  }
  // ─── Governed notes (host drag policies) ─────────────────────────────
  /**
   * Register a host policy for some notes (see {@link DragPolicy}). The policy says
   * which notes it governs and what a person may do to each; it is asked before a
   * governed note is dragged, while it moves, and when it is released.
   *
   * @returns a function that removes the policy and returns its notes to ordinary behaviour.
   */
  setDragPolicy(t) {
    if (!t || typeof t.governs != "function" || typeof t.onEnd != "function")
      throw new Error("A drag policy needs governs() and onEnd().");
    this._dragPolicies.includes(t) || this._dragPolicies.push(t), this.refreshGovernance();
    let e = !1;
    return () => {
      e || (e = !0, this._governedDragNode && this.governanceOf(this._governedDragNode)?.policy === t && this.cancelGovernedDrag("host"), this._dragPolicies = this._dragPolicies.filter((n) => n !== t), this.refreshGovernance());
    };
  }
  /**
   * Whether `node` may be dragged although the slate is view-only: a governed note whose policy says so
   * (viewOnlyMove), such as a learner's answer chip on a knowledge check. Never an ordinary note.
   */
  movesWhileViewOnly(t) {
    if (!t || this._dragPolicies.length === 0 || this.options?.enabled === !1) return !1;
    const e = this.governanceOf(t)?.capabilities;
    return !!(e?.canMove && e.viewOnlyMove);
  }
  /**
   * A small, transient effect on one note, by id: a ripple as an answer lands, a pulse on its lane, a glow on a right
   * answer, a gentle shake on one that is not (core/effects). Never saved. Answers whether anything was drawn. The
   * legacy Raphael shape has no effect() at all: hosts call it as slate.effect?.(...) and get nothing there.
   * flow, travel and sweep play across notes (core/pathEffects): a connector's id (or a note's with options.to), a path.
   */
  effect(t, e, n = {}) {
    if (e === "flow" || e === "travel" || e === "sweep")
      return typeof t != "string" ? !1 : an ? an.playPathEffect(this, t, e, n) : e !== "flow" && ![t, ...n.path ?? []].some((l) => this.nodes?.one?.(l)?.svgGroup?.node) ? !1 : (Fo().then((l) => l.playPathEffect(this, t, e, n)).catch(() => {
      }), !0);
    const o = typeof t == "string" ? this.nodes?.one?.(t) : null;
    if (rn) return rn.playNodeEffect(o, e, n);
    const s = Number(o?.options?.width), r = Number(o?.options?.height);
    return !!o?.svgGroup?.node && s > 0 && r > 0 && ["ripple", "pulse", "glow", "shake"].includes(e) ? (Bo().then((l) => l.playNodeEffect(o, e, n)).catch(() => {
    }), !0) : !1;
  }
  /** Fetch the effects module ahead of the first effect (a host that is about to give feedback calls this). */
  preloadEffects() {
    return Promise.all([Bo(), Fo()]).then(() => {
    });
  }
  /**
   * Whether `node`'s text may be edited in place although the slate is view-only: a governed note whose policy says so
   * (viewOnlyEdit with canEditText), such as a learner's written answer. Never an ordinary note.
   */
  editsWhileViewOnly(t) {
    if (!t || this._dragPolicies.length === 0 || this.options?.enabled === !1) return !1;
    const e = this.governanceOf(t)?.capabilities;
    return !!(e?.canEditText && e.viewOnlyEdit);
  }
  /** Whether the note an element of the canvas belongs to may be written in on a view-only slate (editsWhileViewOnly). */
  viewOnlyEditorAt(t) {
    const n = t?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    return !!n && this.editsWhileViewOnly(this.nodes.one(n));
  }
  /**
   * Whether a finger pressed on this element of the canvas pans the slate as empty canvas does: the element
   * is part of a note that never moves (locked, or drawn with allowDrag off, so no drag is attached to it)
   * and takes no other gesture there (words a person writes in, a note a policy lets move, a plug dot, a
   * handle, a host's own control drawn in the note). A course stop is art baked in as such notes, so a
   * finger on a phone nearly always lands on one: the slate did not move under it, though the player
   * paused its path for the pan it saw.
   */
  fingerPansAt(t) {
    const e = t;
    if (!e?.closest || e.closest("foreignObject,a,[data-governed='movable'],.connection-handle,.connector-handle,[class*='svg_select'],[class*='svg-select'],[class*='svg-resize']")) return !1;
    const n = e.closest("[data-node-id]")?.getAttribute("data-node-id"), o = n ? this.nodes.one(n) : null;
    return !o || !(o.options.isLocked || o.options.allowDrag === !1) ? !1 : !this.movesWhileViewOnly(o) && !this.editsWhileViewOnly(o);
  }
  /** Whether the note an element of the canvas belongs to (its [data-node-id] group) may be dragged on a view-only slate. */
  viewOnlyMoverAt(t) {
    const n = t?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    return !!n && this.movesWhileViewOnly(this.nodes.one(n));
  }
  /** The policy governing `node` and the note's capabilities, or null for an ordinary note. */
  governanceOf(t) {
    return !t || this._dragPolicies.length === 0 ? null : wc(this._dragPolicies, t);
  }
  /**
   * What may be done to `node` right now. Ordinary notes can do everything; so can
   * governed notes while their host is changing them (withPolicyAuthority).
   */
  capabilitiesOf(t) {
    if (this._policyAuthority > 0) return Be;
    const e = this._dragPolicies.length === 0 ? Be : this.governanceOf(t)?.capabilities ?? Be, n = this.hostCapabilities(t), o = Mh(t) ? { canConnect: !1, ...!(this.selectedNodes || []).includes(t) && { canMove: !1 } } : null;
    return n || o ? Object.freeze({ ...e, ...o, ...n }) : e;
  }
  /**
   * Whether a person may delete `node` (the Delete key, the menus, the toolbar): not a locked note,
   * nor one a policy keeps, nor one its host answers canDelete false for (events.nodeCapabilities).
   * The host's answer stops a person only: capabilitiesOf leaves removal alone, so the host's own
   * code (and slate.removeNode) can still take the note away.
   */
  mayDelete(t) {
    if (!t || t.options?.isLocked || this.capabilitiesOf(t).canDelete === !1) return !1;
    if (this._policyAuthority > 0) return !0;
    const e = this.options?.events?.nodeCapabilities;
    if (typeof e != "function") return !0;
    try {
      return e(t)?.canDelete !== !1;
    } catch {
      return !0;
    }
  }
  /**
   * Whether a person may move `node` by hand (a drag, a group drag, a nudge, tidy): not a locked
   * note, nor one its host or a policy holds still (canMove false).
   */
  mayMove(t) {
    return t ? !t.options?.isLocked && this.capabilitiesOf(t).canMove !== !1 : !1;
  }
  /** True when the host's events.nodeCapabilities takes something away from `node`. */
  isHostNarrowed(t) {
    return this._policyAuthority === 0 && this.hostCapabilities(t) !== null;
  }
  /** What the host's events.nodeCapabilities takes away from `node` (only false values), or null. */
  hostCapabilities(t) {
    const e = this.options?.events?.nodeCapabilities;
    if (!t || typeof e != "function") return null;
    let n;
    try {
      n = e(t);
    } catch {
      return null;
    }
    if (!n || typeof n != "object") return null;
    const o = {};
    for (const s of Rh) n[s] === !1 && (o[s] = !1);
    return Object.keys(o).length ? o : null;
  }
  /** True for a governed note that is a drawing of host state (left out of saves and undo). */
  isDerivedNode(t) {
    const e = this.governanceOf(t);
    return !!e && !e.capabilities.persist;
  }
  /** The notes among `nodes` (default: all) that no policy governs. */
  freeNodes(t) {
    const e = t ?? this.nodes.allNodes;
    return this._dragPolicies.length === 0 ? e : e.filter((n) => !this.governanceOf(n));
  }
  /**
   * Run `fn` as the host that owns the governed notes: capability checks pass
   * (the host may remove or connect its own notes) and nothing is broadcast.
   */
  withPolicyAuthority(t) {
    this._policyAuthority++;
    try {
      return t();
    } finally {
      this._policyAuthority--;
    }
  }
  /** End a governed drag in progress as a refusal. Returns whether there was one. */
  cancelGovernedDrag(t = "host") {
    const e = this._governedDragNode;
    return !e || typeof e.cancelGovernedDrag != "function" ? !1 : e.cancelGovernedDrag(t);
  }
  /**
   * Re-apply what governance shows on each note (cursor, focusability, pointer
   * input). Call it after a policy starts or stops claiming notes.
   */
  refreshGovernance() {
    this.nodes?.allNodes.forEach((e) => e.applyGovernance?.());
    const t = this.selectedNodes.filter((e) => this.capabilitiesOf(e).canSelect);
    t.length !== this.selectedNodes.length && this.selectionChanged(), this.selectedNodes = t, this.selectedNodes.length && this.updateSelectionResizeRotate();
  }
  /**
   * Take the inline edit in progress, if any, before a load replaces every note
   * (loadJSON, or an undo or redo, this person's or someone else's): the load
   * destroys the note being edited and its editor with it. Give the result to
   * {@link resumeInlineDraft} once the load has finished.
   */
  takeInlineDraft() {
    for (const t of this.nodes?.allNodes ?? []) {
      const e = t.editor?.draft?.();
      if (e) return { id: t.id, draft: e };
    }
    return null;
  }
  /**
   * Open the edit taken by {@link takeInlineDraft} again on the note's new copy,
   * with the text typed so far and the caret where it was, so the person goes on
   * typing as if nothing had happened. Nothing is opened when the note is gone,
   * or when an edit is already open elsewhere.
   */
  resumeInlineDraft(t) {
    if (!t || this._destroyed) return !1;
    const e = this.nodes?.one?.(t.id);
    if (!e?.editor || e.editor.isInlineEditing?.() || this.nodes.allNodes.some((r) => r.editor?.isInlineEditing?.())) return !1;
    const { text: n, selection: o, returnFocus: s } = t.draft;
    return e.editor.startInline({ text: n, selection: o ?? { start: n.length, end: n.length }, returnFocus: s, preventScroll: !0 }) === !0;
  }
  /**
   * Show the policies an ordinary note on the move (see DragPolicy.onFreeMove). Only a
   * single ordinary note is offered; a group drag and a governed note are not.
   */
  offerFreeMove(t, e) {
    if (!(!this._dragPolicies.length || this.governanceOf(t)))
      for (const n of this._dragPolicies.slice())
        try {
          n.onFreeMove?.(t, e);
        } catch (o) {
          console.warn("DRAG_POLICY: onFreeMove threw", o);
        }
  }
  /**
   * Offer a dropped ordinary note to the policies (see DragPolicy.onFreeDrop). The first
   * that takes or refuses it decides; with none, the drop is an ordinary move.
   */
  offerFreeDrop(t, e, n) {
    if (!this._dragPolicies.length || this.governanceOf(t)) return null;
    for (const o of this._dragPolicies.slice()) {
      let s;
      try {
        s = o.onFreeDrop?.(t, e, n);
      } catch (r) {
        console.warn("DRAG_POLICY: onFreeDrop threw; the drop stays an ordinary move", r);
      }
      if (s === "taken" || s === "refused") return s;
    }
    return null;
  }
  /**
   * Offer several ordinary notes dropped together to the policies (see
   * DragPolicy.onFreeGroupDrop). The first that takes or refuses them decides; with none,
   * the drop is an ordinary move.
   */
  offerFreeGroupDrop(t, e, n) {
    if (!this._dragPolicies.length || t.some((o) => this.governanceOf(o))) return null;
    for (const o of this._dragPolicies.slice()) {
      let s;
      try {
        s = o.onFreeGroupDrop?.(t, e, n);
      } catch (r) {
        console.warn("DRAG_POLICY: onFreeGroupDrop threw; the drop stays an ordinary move", r);
      }
      if (s === "taken" || s === "refused") return s;
    }
    return null;
  }
  /** Tell the policies an ordinary note's words were committed (see DragPolicy.onFreeTextCommit). */
  offerFreeTextCommit(t) {
    if (!(!this._dragPolicies.length || this.governanceOf(t)))
      for (const e of this._dragPolicies.slice())
        try {
          e.onFreeTextCommit?.(t);
        } catch (n) {
          console.warn("DRAG_POLICY: onFreeTextCommit threw", n);
        }
  }
  /** What each policy keeps with an undo record (see DragPolicy.undoState). Null when none keeps anything. */
  undoHostState() {
    const t = /* @__PURE__ */ new Map();
    for (const e of this._dragPolicies)
      if (typeof e.undoState == "function")
        try {
          t.set(e, e.undoState());
        } catch (n) {
          console.warn("DRAG_POLICY: undoState threw", n);
        }
    return t.size ? t : null;
  }
  /** This person's undo or redo went back to a record: hand each policy what it kept with it. */
  restoreUndoHostState(t, e) {
    const n = t instanceof Map ? t : null;
    for (const o of this._dragPolicies.slice())
      if (typeof o.onUndoRestore == "function")
        try {
          o.onUndoRestore(n?.get(o), e);
        } catch (s) {
          console.warn("DRAG_POLICY: onUndoRestore threw", s);
        }
  }
  /**
   * A host is about to change its own state and the drawing together as one step (a
   * note becoming one of its governed notes, or the other way round). Records any edit
   * still waiting to be recorded as its own step, and brings what the host keeps with
   * the current record up to date, so an undo goes back to exactly this moment.
   */
  beginHostStep() {
    this.undoRedo?.flushPending?.(), this.undoRedo?.refreshHostState?.();
  }
  /** Record the step begun with {@link beginHostStep} once its changes are made. */
  endHostStep() {
    this.undoRedo?.snapAfterGesture?.();
  }
  /** Tell each policy that loadJSON / undo / redo replaced the slate's notes. */
  notifyNotesReplaced() {
    if (this._dragPolicies.length === 0) {
      this.dropReplacedFromSelection();
      return;
    }
    const t = this.selectedNodes.filter(
      (e) => this.nodes.one(e.id) !== e && !!this.governanceOf(e)
    );
    for (const e of this._dragPolicies.slice())
      try {
        e.onNotesReplaced?.();
      } catch (n) {
        console.warn("DRAG_POLICY: onNotesReplaced threw", n);
      }
    if (t.length && this.selectedNodes.some((e) => t.includes(e))) {
      this.selectedNodes = this.selectedNodes.filter((e) => !t.includes(e)), this.selectionChanged();
      for (const e of t) {
        try {
          e.onDeselected();
        } catch {
        }
        this.putAwaySelectionUi(e);
      }
      try {
        this.updateSelectionResizeRotate();
      } catch {
      }
    }
    this.dropReplacedFromSelection();
  }
  /**
   * loadJSON, undo and redo replace every note by a new one, even where the id
   * stays the same. A selection kept across that holds notes that are no longer
   * on the slate: nothing shows as selected, yet Delete still acts on them, and
   * the next selection change tries to draw connectors for a note that is gone
   * ("Cannot read properties of null (reading 'screenCTM')"). Notes that were
   * replaced leave the selection.
   */
  dropReplacedFromSelection() {
    const t = this.selectedNodes.filter((e) => this.nodes.one(e.id) === e);
    if (t.length !== this.selectedNodes.length) {
      for (const e of this.selectedNodes) t.includes(e) || this.putAwaySelectionUi(e);
      this.selectedNodes = t, this.selectionChanged();
      try {
        this.updateSelectionResizeRotate();
      } catch {
      }
      this._hadGroupSelection && t.length < 2 && (this._hadGroupSelection = !1, this.options.events?.onGroupSelection?.([]));
    }
  }
  /**
   * Remove governed notes from a change package, or return null when nothing is
   * left of it. Used for packages leaving this slate (broadcast) and arriving from
   * collaborators, so a governed note is changed only by its host.
   */
  screenGovernedPackage(t, e) {
    if (!e) return;
    if (this._dragPolicies.length === 0) return e;
    const n = (s) => typeof s == "string" && !!this.governanceOf(this.nodes.one(s));
    if (Array.isArray(e)) {
      const s = e.filter((r) => !n(r?.id));
      return s.length ? s.length === e.length ? e : s : null;
    }
    if (t === "addRelationship" || t === "removeRelationship")
      return n(e.parentId) || n(e.childId) ? null : e;
    let o = e;
    for (const s of ["nodeOptions", "nodes"]) {
      const r = o[s];
      if (Array.isArray(r)) {
        const a = r.filter((l) => !n(l?.id));
        if (a.length === r.length) continue;
        if (!a.length) return null;
        o = { ...o, [s]: a };
      } else if (r && typeof r == "object" && n(r.id))
        return null;
    }
    return /^onNode|^onLine/.test(t) && n(o.id) ? null : o;
  }
  /** A note arrived and is drawn: each policy hears of it (DragPolicy.onNodeAdded). */
  nodeAdded(t) {
    if (!this._destroyed) {
      for (const e of this._dragPolicies.slice())
        if (typeof e.onNodeAdded == "function")
          try {
            e.onNodeAdded(t);
          } catch (n) {
            console.warn("DRAG_POLICY: onNodeAdded threw", n);
          }
    }
  }
  /** Hand a line change that touches a governed note to the policy that governs it (once per policy). */
  offerGovernedLine(t, e) {
    if (t !== "addRelationship" && t !== "removeRelationship" && t !== "onLinePropertiesChanged") return;
    const n = t === "onLinePropertiesChanged" ? (Array.isArray(e) ? e : [e]).map((s) => s?.id) : [e?.parentId, e?.childId], o = /* @__PURE__ */ new Set();
    for (const s of n) {
      const r = typeof s == "string" ? this.governanceOf(this.nodes.one(s)) : null;
      if (!(!r || o.has(r.policy))) {
        o.add(r.policy);
        try {
          r.policy.onLine?.(t, e);
        } catch (a) {
          console.warn("DRAG_POLICY: onLine threw", a);
        }
      }
    }
  }
  /** Keep governed and decoration notes out of selections they may not join. */
  screenSelection(t, e) {
    if (t = t.filter((o) => this.capabilitiesOf(o).canSelect), this._policyAuthority > 0) return { nodes: t, addToSelection: e };
    const n = (o) => !!this.governanceOf(o);
    return t.length > 1 ? t = t.filter((o) => !n(o)) : t.length === 1 && n(t[0]) && (e = !1), e && this.selectedNodes.some(n) && (e = !1), { nodes: t, addToSelection: e };
  }
  // ─── Coordinates and hit testing ────────────────────────────────────
  /** Convert a point on screen (clientX/clientY) to world coordinates. */
  clientToWorld(t) {
    const e = this.canvas.point(t.x, t.y);
    return { x: e.x, y: e.y };
  }
  /** Convert a world point to screen (client) coordinates, through the current pan and zoom. */
  worldToClient(t) {
    let e = null;
    try {
      e = this.canvas.screenCTM?.() ?? null;
    } catch {
      e = null;
    }
    return e || (e = this.canvas.node.getScreenCTM?.() ?? null), e ? {
      x: e.a * t.x + e.c * t.y + e.e,
      y: e.b * t.x + e.d * t.y + e.f
    } : { x: t.x, y: t.y };
  }
  /**
   * The topmost note under a world point, by each note's (rotated) box.
   *
   * @param point  world coordinates (see clientToWorld)
   * @param nodes  the notes to consider; defaults to every note on the slate
   * @param options.padding  extra world units around each box that still count
   * @param options.exclude  a note to ignore (for example the one being dragged)
   */
  hitTestNodes(t, e, n = {}) {
    const o = (e ?? this.nodes.allNodes).filter((s) => s && s !== n.exclude);
    return xc(t, o, n.padding ?? 0);
  }
  // ─── Serialization API ──────────────────────────────────────────────
  /**
   * Export the slate to a JSON string in v1-compatible format.
   *
   * @param nodes - Optional subset of nodes to include
   * @param asPresentation - If true, includes presentation ordering
   * @returns JSON string
   */
  exportJSON(t, e) {
    const n = Ae(this, t, e);
    return JSON.stringify(n);
  }
  /**
   * Load a v1-compatible JSON string or object into this slate.
   *
   * @param json - JSON string or SlateJSON object
   * @param preserve - If true, merge with existing nodes instead of replacing
   * @param skipZoom - If true, don't adjust zoom/pan after load
   * @param useMainCanvas - Reserved for future use
   */
  async loadJSON(t, e = !1, n = !1, o) {
    await Ce(t, this, e, n), this.viewCull?.refresh(), this.collab?.documentLoaded?.(), this.undoRedo?.clear?.(), this.undoRedo?.snap?.(!0);
  }
  /**
   * Take a snapshot of the current slate state.
   * Used by undo/redo system.
   *
   * @returns SlateJSON object (not stringified)
   */
  snapshot() {
    return ki(this);
  }
  // ─── Export API ─────────────────────────────────────────────────
  /**
   * Export the slate as an SVG string.
   */
  svg(t, e) {
    return Mn(this, t, e);
  }
  /**
   * Export the slate as a PNG (async).
   */
  async png(t, e) {
    return ys(this, t, e);
  }
  /**
   * Synchronous-style PNG export (returns a Promise).
   * Alias for png() for v1 compatibility.
   */
  pngSync(t) {
    return this.png(t);
  }
  // ─── Layout API ─────────────────────────────────────────────────
  /** Remove overlapping nodes by pushing them apart */
  /** Optimize Layout: the shared tidy layout over the slate's notes, saved as one move. */
  removeLayoutOverlaps(t) {
    vs(this, t);
  }
  /** Apply pre-computed layout moves */
  applyLayout(t, e, n) {
    ws(this, t, e, n);
  }
  /** Package current node positions for layout transfer */
  packageLayout() {
    return xs(this);
  }
  // ─── Lock display API ───────────────────────────────────────────
  /** Show lock icons on all locked nodes */
  displayLocks() {
    this.nodes.allNodes.forEach((t) => {
      t.options.isLocked && console.log("LOCK_DEBUG: Displaying lock for", t.id);
    });
  }
  /** Hide all lock icons */
  hideLocks() {
    console.log("LOCK_DEBUG: Hiding all locks");
  }
  // ─── Font loading ───────────────────────────────────────────────
  /** Load all fonts used by nodes in this slate */
  async loadAllFonts() {
    await $i(this);
  }
};
me.NON_UNDOABLE = /* @__PURE__ */ new Set([
  "onZoom",
  "onCanvasMove",
  "onFollowMeChanged",
  "onSlateFollowMeChanged",
  "onSlateHuddleChanged",
  "onCursorMoved",
  "onPresenceChanged",
  "onSlateChanged",
  // UndoRedo already moved the history pointer before broadcasting this
  // authoritative state; recording it again would create a duplicate step.
  "onSlateReplaced"
]);
let Ut = me;
function Oh(i, t) {
  return i.addNode({
    text: t.text,
    x: t.x || 100,
    y: t.y || 100,
    width: 150,
    height: 80,
    backgroundColor: "#fffde7",
    borderColor: "#ffd54f",
    borderWidth: 1,
    fontColor: "#333",
    fontSize: 12,
    isComment: !0,
    showMenu: !1,
    allowResize: !0,
    // Author/timestamp must be part of the node at creation so they're carried
    // by the onNodeAdded broadcast + the save. Setting them AFTER addNode left
    // them out of the persisted state, so they were lost on reload.
    commentAuthor: t.author,
    commentTimestamp: t.timestamp || Date.now()
  });
}
function Ph(i, t) {
  const e = i.nodes.one(t);
  return !e || !e.options.isComment ? !1 : i.removeNode(t);
}
function Dh(i) {
  return i.nodes.allNodes.filter(
    (t) => t.options.isComment === !0
  );
}
const Ih = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createComment: Oh,
  getComments: Dh,
  removeComment: Ph
}, Symbol.toStringTag, { value: "Module" }));
function $o(i) {
  return new Map(i.nodes.map((t) => [t.options.id, t]));
}
function Uo(i) {
  const t = /* @__PURE__ */ new Map();
  return i.nodes.forEach((e) => e.relationships.associations.forEach((n) => t.set(n.id, n))), t;
}
function Lh(i, t, e) {
  const n = (a) => Xe[a].read(e), o = (...a) => a.some((l) => t[l] !== void 0), s = [];
  if (o("shape")) {
    const a = e.shape === "custom";
    s.push({
      type: "onNodeShapeChanged",
      data: a ? { id: i, shape: "custom", vectorPath: e.vectorPath, fillRule: e.fillRule, textBox: e.textBox ?? null, shapeRef: e.shapeRef } : { id: i, shape: n("shape"), vectorPath: e.vectorPath }
    });
  }
  o("backgroundColor", "opacity") && s.push({ type: "onNodeColorChanged", data: { id: i, color: e.backgroundColor, opacity: e.opacity, borderColor: e.borderColor } }), o("text", "fontFamily", "fontSize", "foregroundColor", "textOpacity", "textXAlign", "textYAlign", "textOffset", "textLines") && s.push({
    type: "onNodeTextChanged",
    data: {
      id: i,
      ...o("text") ? { text: n("text") } : {},
      ...o("fontFamily") ? { fontFamily: n("fontFamily") } : {},
      ...o("fontSize") ? { fontSize: n("fontSize") } : {},
      ...o("foregroundColor") ? { fontColor: n("foregroundColor") } : {},
      ...o("textOpacity") ? { textOpacity: n("textOpacity") } : {},
      ...o("textXAlign") ? { textXAlign: n("textXAlign") } : {},
      ...o("textYAlign") ? { textYAlign: n("textYAlign") } : {},
      // Stored as left out when there is none: the package says so with an explicit empty value.
      ...o("textOffset") ? { textOffset: e.textOffset ?? { x: 0, y: 0 } } : {},
      ...o("textLines") ? { textLines: e.textLines ?? [] } : {}
    }
  });
  for (const a of ["borderColor", "borderWidth", "borderOpacity", "borderStyle"])
    o(a) && s.push({ type: "onNodeBorderPropertiesChanged", data: { id: i, prop: a, val: e[a] } });
  const r = o("shape") && t.shape && typeof t.shape == "object";
  if ((o("width", "height") || r) && s.push({ type: "onNodeResized", data: { id: i, width: e.width, height: e.height } }), o("x", "y") && s.push({ type: "onNodesMove", data: { dur: 350, nodes: [{ id: i, x: n("x"), y: n("y") }] } }), o("rotationAngle") && s.push({ type: "onNodeRotated", data: { id: i, rotationAngle: n("rotationAngle") } }), o("locked") && s.push({ type: n("locked") ? "onNodeLocked" : "onNodeUnlocked", data: { id: i } }), o("templateCategory", "hiddenControls")) {
    const a = {};
    if (o("templateCategory") && Object.assign(a, { isCategory: e.isCategory === !0, categoryName: e.categoryName ?? null }), o("hiddenControls")) for (const l of Object.values(Jo)) a[l] = e[l] !== !1;
    s.push({ type: "onNodeOptionsChanged", data: { id: i, options: a } });
  }
  return o("animation") && s.push({ type: "onNodeEffectChanged", data: { id: i, filter: { apply: "vect", id: n("animation"), isAnimation: !0 } } }), o("effect") && s.push({ type: "onNodeEffectChanged", data: { id: i, filter: { apply: "vect", id: n("effect") } } }), o("link") && s.push(e.link ? { type: "onNodeLinkAdded", data: { id: i, link: { ...e.link } } } : { type: "onNodeLinkRemoved", data: { id: i } }), o("groupId") && s.push({ type: "onNodesMove", data: { dur: 0, nodes: [{ id: i, groupId: n("groupId") }] } }), s.push(...Cr(i, t, e), ...Er(i, t, e), ..._r(i, t, e)), s;
}
function Ms(i, t, e) {
  const n = $o(t), o = $o(e), s = Uo(t), r = Uo(e);
  switch (i.kind) {
    case "add_nodes":
    case "duplicate_nodes": {
      const a = (i.ids || []).filter((h) => !n.has(h) && o.has(h)), l = new Set(a), c = [...r.values()].filter((h) => !s.has(h.id) && l.has(h.childId));
      return [
        ...a.map((h) => ({ type: "onNodeAdded", data: { nodeOptions: { ...o.get(h).options } } })),
        ...c.map((h) => ({ type: "addRelationship", data: { ...h } }))
      ];
    }
    case "update_nodes": {
      const a = (i.target?.ids || []).filter((h) => o.has(h)), l = a.flatMap((h) => Lh(h, i.changes || {}, o.get(h).options)), c = i.changes?.order;
      return c && a.length && l.push({ type: c === "front" ? "onNodeToFront" : "onNodeToBack", data: { id: a[0], order: e.nodes.map((h) => h.options.id) } }), l;
    }
    case "delete_nodes":
      return (i.target?.ids || []).map((a) => ({ type: "onNodeDeleted", data: { id: a } }));
    case "connect_nodes":
      return (i.ids || []).filter((a) => !s.has(a) && r.has(a)).map((a) => ({ type: "addRelationship", data: { ...r.get(a) } }));
    case "disconnect_nodes":
      return (i.connectionIds || []).flatMap((a) => {
        const l = s.get(a);
        return l ? [{ type: "removeRelationship", data: { id: a, parentId: l.parentId, childId: l.childId } }] : [];
      });
    case "update_connections":
      return (i.connectionIds || []).flatMap((a) => {
        const l = r.get(a), c = s.get(a);
        if (!l) return [];
        const h = i.changes || {};
        if (["toNote", "fromNote", "toPoint", "fromPoint"].some((p) => h[p] !== void 0) && c)
          return [
            { type: "removeRelationship", data: { id: a, parentId: c.parentId, childId: c.childId } },
            { type: "addRelationship", data: { ...l } }
          ];
        const u = Object.keys(h).flatMap(
          (p) => p === "ends" ? ["sourceAnchor", "targetAnchor"] : p === "fromEnd" ? ["sourceAnchor"] : p === "toEnd" ? ["targetAnchor"] : [p]
        );
        return [...new Set(u)].map((p) => ({
          type: "onLinePropertiesChanged",
          data: { id: l.parentId, associationId: a, prop: p, val: l[p] ?? null }
        }));
      });
    case "arrange_nodes": {
      const a = (i.target?.ids || []).flatMap((l) => {
        const c = o.get(l);
        return c ? [{ id: l, x: Xe.x.read(c.options), y: Xe.y.read(c.options) }] : [];
      });
      return a.length ? [{ type: "onNodesMove", data: { dur: 450, nodes: a } }] : [];
    }
    case "update_slate": {
      const a = i.changes || {}, l = [], c = e.options;
      if (a.name !== void 0 && l.push({ type: "onSlateNameChanged", data: { name: e.options.name } }), a.description !== void 0 && l.push({ type: "onSlateDescriptionChanged", data: { description: e.options.description } }), a.background !== void 0) {
        const h = Ar(a.background);
        l.push({
          type: "onSlateBackgroundColorChanged",
          data: {
            color: h.backgroundColor,
            asGradient: h.backgroundColorAsGradient,
            gradientType: h.backgroundGradientType,
            gradientColors: h.backgroundGradientColors,
            gradientStrategy: h.backgroundGradientStrategy,
            gradientAngle: h.backgroundGradientAngle,
            image: h.backgroundImage,
            size: h.backgroundSize,
            dim: h.backgroundDim,
            // Infographic paint (keys/slate.ts): stops with offsets, paper grain, radial glows. Left
            // out when unset: the applier clears what a package does not carry.
            ...h.backgroundGradientStops ? { gradientStops: h.backgroundGradientStops } : {},
            ...h.backgroundGrain ? { grain: h.backgroundGrain } : {},
            ...h.backgroundGlows ? { glows: h.backgroundGlows } : {},
            // The style record the background is kept in (overrides.bg, overrides.background),
            // so every open copy holds the same record and Revert or the style worn again agree.
            ...e.options?.style && typeof e.options.style == "object" ? { style: e.options.style } : {}
          }
        });
      }
      return a.mindMapMode !== void 0 && l.push({ type: "onSlateMindMapModeChanged", data: { mindMapMode: c.mindMapMode } }), a.autoResizeNodesBasedOnText !== void 0 && l.push({ type: "onSlateAutoResizeNodesBasedOnTextChanged", data: { autoResizeNodesBasedOnText: c.autoResizeNodesBasedOnText } }), a.showGrid !== void 0 && l.push({ type: "onSlateShowGridChanged", data: { showGrid: c.viewPort.showGrid } }), a.snapToObjects !== void 0 && l.push({ type: "onSlateSnapToObjectsChanged", data: { snapToObjects: c.viewPort.snapToObjects } }), a.defaultLineColor !== void 0 && l.push({ type: "onLineColorChanged", data: { color: c.defaultLineColor } }), a.infographic !== void 0 && l.push({ type: "onSlateInfographicChanged", data: { infographic: c.infographic ?? null } }), l;
    }
  }
  return [];
}
function zh(i, t, {
  userMessage: e = "",
  replay: n = !1,
  send: o = !0,
  as: s,
  ...r
} = {}) {
  let a = Sr(i);
  const l = Fn(a, t, { userMessage: e, replay: n, ...r }), c = [];
  for (const m of l.materializedPlan.operations) {
    const b = Fn(a, { message: t.message, operations: [m] }, { userMessage: e, replay: !0, ...r }).slate, w = Ms(m, a, b), x = new Set(a.nodes.map((v) => v.options.id));
    c.push({ packages: w, created: b.nodes.map((v) => v.options.id).filter((v) => !x.has(v)) }), a = b;
  }
  const h = i.v2 ?? i, d = (m) => m.map((b) => h.nodes?.one?.(b)).filter((b) => b?.ready && !b.relationships), u = (m) => {
    m.packages.length && i.collab.invoke(m.packages);
    const b = d(m.created);
    return b.length ? Promise.all(b.map((w) => w.ready)) : null;
  }, p = () => {
    let m = null;
    for (const b of c)
      m ? m = m.then(() => u(b)) : m = u(b);
    return (m ?? Promise.resolve()).then(() => {
    });
  }, f = s ?? (o ? null : "others");
  let g;
  f === "others" && typeof h.othersChange == "function" ? g = h.othersChange(p) : f === "own" && typeof h.ownStep == "function" ? g = h.ownStep(p) : g = p();
  const y = c.flatMap((m) => m.packages);
  return o && y.length && i.collab.send(y), {
    message: l.materializedPlan.message,
    report: l.report,
    materializedPlan: l.materializedPlan,
    applied: g
  };
}
const ud = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applySlateOperations: zh,
  packagesForOperation: Ms
}, Symbol.toStringTag, { value: "Module" }));
class ut {
  constructor(t = {}) {
    this.optionState = { id: rt(), ...t }, this.options = new Proxy(this.optionState, {
      get: (e, n, o) => {
        if (typeof n != "string" || !this.v2)
          return Reflect.get(e, n, o);
        const s = D(this.v2.options || {});
        return Object.prototype.hasOwnProperty.call(s, n) ? s[n] : Reflect.get(e, n, o);
      },
      set: (e, n, o, s) => {
        const r = Reflect.set(e, n, o, s);
        return r && typeof n == "string" && this.v2 && Object.assign(this.v2.options, pt({ [n]: o })), r;
      },
      deleteProperty: (e, n) => {
        const o = Reflect.deleteProperty(e, n);
        if (o && typeof n == "string" && this.v2) {
          const s = {
            xPos: "x",
            yPos: "y",
            foregroundColor: "fontColor",
            shapeHint: "shape",
            svgString: "svgContent"
          }[n] || n;
          delete this.v2.options[s];
        }
        return o;
      },
      ownKeys: (e) => {
        if (!this.v2) return Reflect.ownKeys(e);
        const n = Reflect.ownKeys(D(this.v2.options || {}));
        return Array.from(/* @__PURE__ */ new Set([...Reflect.ownKeys(e), ...n]));
      },
      getOwnPropertyDescriptor: (e, n) => {
        const o = Reflect.getOwnPropertyDescriptor(e, n);
        if (o || !this.v2 || typeof n != "string")
          return o;
        const s = D(this.v2.options || {});
        if (Object.prototype.hasOwnProperty.call(s, n))
          return { configurable: !0, enumerable: !0, writable: !0 };
      }
    }), this.resize = new Gh(this), this.relationships = new Bh(this);
  }
  /**
   * v1: `node.png(withNodes?, cb)` — export this node (or the given group of
   * node ids) as a transparent-background PNG blob.
   */
  png(t, e) {
    const n = typeof t == "function" ? t : e, o = Array.isArray(t) ? t : void 0, s = this.v2;
    if (!s || !n) return;
    const r = o && o.length > 0 ? o : [s.id];
    s.slate.png(
      { nodes: r, noBackground: !0, asBinary: !0 },
      (a) => n(a)
    );
  }
  /** v1: `node.svg(withNodes?, cb)` — same as png but returns the SVG string. */
  svg(t, e) {
    const n = typeof t == "function" ? t : e, o = Array.isArray(t) ? t : void 0, s = this.v2;
    if (!s || !n) return;
    const r = o && o.length > 0 ? o : [s.id];
    s.slate.svg(
      { nodes: r, noBackground: !0 },
      (a) => n(a)
    );
  }
  /**
   * v1 API: position the node. `position('center')` centers it in the current
   * viewport (used right after adding a node from the shape palette);
   * `position({x, y})` / `position(x, y)` sets an explicit position. Before the
   * node is added (no v2 yet) this just stashes coordinates on options.
   */
  position(t, e) {
    const n = this.v2, o = t && typeof t == "object" ? { x: t.x, y: t.y } : typeof t == "number" ? { x: t, y: e } : null;
    if (!n)
      return o && (this.options.x = o.x, this.options.y = o.y), this;
    if (o && o.x != null && o.y != null)
      return n.position(o.x, o.y), this;
    try {
      const r = n.slate?.canvas?.node?.getAttribute?.("viewBox");
      if (r) {
        const a = String(r).split(/[\s,]+/).map(Number);
        if (a.length === 4 && a.every((l) => !isNaN(l))) {
          const l = a[0] + a[2] / 2, c = a[1] + a[3] / 2, h = n.options.width || 0, d = n.options.height || 0;
          n.position(l - h / 2, c - d / 2);
        }
      }
    } catch {
    }
    return this;
  }
}
class Gh {
  constructor(t) {
    this.owner = t;
  }
  set(t, e) {
    this.pending = { width: t, height: e }, this.owner.options.width = t, this.owner.options.height = e, this.owner.v2?.setSize(t, e);
  }
  send() {
    if (!this.pending || !this.owner.v2) return;
    const t = this.owner.v2;
    t.setSize(this.pending.width, this.pending.height), t.slate?.emitSlateChange?.("onNodeResized", {
      id: t.id,
      width: this.pending.width,
      height: this.pending.height,
      rotate: t.options.rotate,
      vectorPath: t.options.vectorPath,
      associations: (t.relationships?.getAssociations?.() ?? []).map((e) => ({
        parentId: e.parentId,
        childId: e.childId,
        linePath: ""
      }))
    }), this.pending = void 0;
  }
}
class Bh {
  constructor(t) {
    this.owner = t;
  }
  /** v1: `node.relationships.addAssociation(childNode, data?)` */
  addAssociation(t, e) {
    if (!this.owner.v2)
      throw new Error(
        "SLATEBOX_COMPAT: add the node to a slate before creating associations"
      );
    const n = t instanceof ut ? t.v2 : t;
    if (!n)
      throw new Error(
        "SLATEBOX_COMPAT: child node must be added to the slate first"
      );
    return this.owner.v2.relationships?.addAssociation(n, e);
  }
  /** v1: `.associations` — array with live parent/child wrapper references */
  get associations() {
    const t = this.owner.v2, e = this.owner.slate;
    return !t || !e ? [] : (t.relationships?.getAssociations?.() ?? []).map((o) => ({
      ...o,
      parent: e.nodes.one(o.parentId),
      child: e.nodes.one(o.childId)
    }));
  }
}
class Fh {
  constructor(t) {
    this.wrappers = /* @__PURE__ */ new Map(), this.owner = t;
  }
  get v2Slate() {
    if (!this.owner.v2)
      throw new Error(
        "SLATEBOX_COMPAT: slate.init() must complete before using slate.nodes"
      );
    return this.owner.v2;
  }
  /** v1: `slate.nodes.add(nodeInstance)` — also accepts a plain options object. */
  add(t) {
    const e = t instanceof ut ? t : new ut(t), n = pt(e.options), o = this.v2Slate.addNode(n);
    return e.v2 = o, e.slate = this.owner, this.wrappers.set(o.id, e), e;
  }
  /** v1: `slate.nodes.addRange([...])` */
  addRange(t) {
    return (t || []).map((e) => this.add(e));
  }
  /** v1: `slate.nodes.one(id)` → node (or undefined) */
  one(t) {
    const e = this.v2Slate.nodes.one(t);
    if (e)
      return this.wrap(e);
  }
  /** v1: `slate.nodes.allNodes` → array property */
  get allNodes() {
    return this.v2Slate.nodes.allNodes.map((t) => this.wrap(t));
  }
  /**
   * v1: `slate.nodes.packageLayout()` — payload sent to the server-side
   * layout calculator: `{layoutType, associations, nodes, uniqueIds, subgraphs}`.
   */
  packageLayout() {
    const e = this.v2Slate.nodes.allNodes, n = [], o = {}, s = {};
    return e.forEach((r) => {
      const a = r.options || {}, l = D(a);
      (r.relationships?.getAssociations?.() ?? []).forEach((h) => {
        n.push({
          parentId: h.parentId,
          childId: h.childId,
          lineWidth: h.lineWidth,
          lineType: h.lineType,
          lineCurveType: h.lineCurveType,
          lineCurviness: h.lineCurviness,
          lineOpacity: h.lineOpacity,
          showParentArrow: h.showParentArrow,
          showChildArrow: h.showChildArrow
        });
      }), o[r.id] || (o[r.id] = {
        width: +(a.width || 0),
        height: +(a.height || 0),
        shape: l.shapeHint || a.shape || "rect",
        color: a.backgroundColor,
        textColor: l.foregroundColor ?? a.fontColor,
        text: a.text,
        groupId: a.groupId ?? null
      });
      const c = String(a.groupId ?? "null");
      s[c] || (s[c] = []), s[c].push(r.id);
    }), {
      layoutType: this.owner.options.layoutType,
      associations: n,
      nodes: o,
      uniqueIds: Object.keys(o),
      subgraphs: s
    };
  }
  /**
   * v1: `slate.nodes.applyLayout(layout, cbOrOpts?)` — layout is the server
   * response `{exportNodes: {id: {x, y}}}` with stringly coordinates.
   */
  applyLayout(t, e) {
    const n = this.v2Slate, o = t?.exportNodes || {}, s = typeof e == "function" ? e : void 0, r = typeof e == "object" ? e : {}, a = Object.keys(o).filter((l) => n.nodes.one(l)).map((l) => ({
      id: l,
      x: parseFloat(o[l].x),
      y: parseFloat(o[l].y)
    }));
    n.applyLayout(a, s), r.skipCenter || n.centerContent();
  }
  /**
   * v1: `slate.nodes.nodeMovePackage({dur, moves: [{id, x: dx, y: dy}]})` —
   * moves are RELATIVE deltas; the returned package carries the resulting
   * ABSOLUTE positions in v1 shape, ready for `collab.exe({type:'onNodesMove'})`.
   */
  nodeMovePackage(t = {}) {
    const e = this.v2Slate, n = new Map((t.moves || []).map((s) => [s.id, s])), o = t.nodes ? t.nodes.map((s) => s instanceof ut ? s.v2 : s).filter(Boolean) : t.moves ? t.moves.map((s) => e.nodes.one(s.id)).filter(Boolean) : e.nodes.allNodes;
    return {
      dur: t.dur ?? 300,
      easing: t.easing ?? ">",
      textPositions: o.map((s) => ({
        id: s.id,
        textPosition: { x: 0, y: 0, transform: "" }
      })),
      nodeOptions: o.map((s) => {
        const r = n.get(s.id), a = D(s.options || {});
        return {
          id: s.id,
          vectorPath: a.vectorPath,
          xPos: (a.xPos ?? 0) + (r?.x ?? 0),
          yPos: (a.yPos ?? 0) + (r?.y ?? 0)
        };
      }),
      associations: o.flatMap(
        (s) => (s.relationships?.getAssociations?.() ?? []).map((r) => ({
          parentId: r.parentId,
          childId: r.childId,
          linePath: "",
          id: r.id
        }))
      )
    };
  }
  /**
   * Return the stable wrapper for a v2 node, creating one lazily for nodes
   * that came into existence outside this facade (e.g. loadJSON).
   */
  wrap(t) {
    let e = this.wrappers.get(t.id);
    return e || (e = new ut({ ...t.options }), e.options.id = t.id, this.wrappers.set(t.id, e)), e.v2 = t, e.slate = this.owner, e;
  }
}
class Hh {
  constructor(t = {}, e = {}) {
    this.savingTemplateImage = !1, this.options = {
      ...t,
      id: t.id || rt()
    }, this.events = e || {}, this._shareId = this.options.shareId || rt(), this.nodes = new Fh(this), this.controller = {
      scaleToFitAndCenter: (n) => {
        this.assertReady(), this.v2.fitToContent(), n?.();
      }
    }, this.canvas = {
      hideBg: () => {
        this.assertReady();
        const n = this.v2.element;
        n && (n.style.backgroundColor = "transparent", n.style.backgroundImage = "none");
      }
    };
  }
  /**
   * v1: hosts assign `slate.shareId = X` AFTER init (createSlate.js does) and
   * expect it to persist through exportJSON. Route writes into the live v2
   * options (which serialization reads) once available.
   */
  get shareId() {
    return this.v2?.options?.shareId ?? this._shareId;
  }
  set shareId(t) {
    this._shareId = t, this.v2 && (this.v2.options.shareId = t);
  }
  /** The step-through presentation controller (start/next/previous/stop). */
  get presentation() {
    return this.v2?.presentation;
  }
  /** The eased camera (Prezi flights, roll, cuts) of the live slate. */
  get camera() {
    return this.v2?.camera;
  }
  /** Take the arrow keys over from the canvas, or give them back with null (Slate.claimArrowKeys). */
  claimArrowKeys(t) {
    this.v2?.claimArrowKeys?.(t);
  }
  /** Resolve v1 `options.container` (id string or element) to an HTMLElement. */
  resolveContainer() {
    const t = this.options.container;
    if (t && typeof t != "string")
      return t;
    if (typeof t == "string" && t.length > 0) {
      const e = document.getElementById(t);
      if (e) return e;
      const n = document.querySelector(t);
      if (n) return n;
      throw new Error(
        `SLATEBOX_COMPAT: container "${t}" not found in document`
      );
    }
    throw new Error("SLATEBOX_COMPAT: options.container is required");
  }
  /** v1: async init resolving to the slate itself. */
  async init() {
    const t = this.resolveContainer(), e = yn(this.options);
    delete e.container, this.options.shareId === void 0 && (e.shareId = this._shareId), e.events = this.events, this.v2 = new Ut(t, e), await this.v2.getViewportAsync(), this.options.viewPort || (this.options.viewPort = {});
    const n = {
      ...this.options.viewPort.zoom || {}
    };
    if (Object.defineProperty(n, "r", {
      enumerable: !0,
      get: () => {
        try {
          return this.v2?.getZoom() || 1;
        } catch {
          return 1;
        }
      }
    }), this.options.viewPort.zoom = n, (this.options.allowCollaboration ?? !0) && this.events.onInitCollaboration) {
      const o = this.v2;
      o.deferEmits?.(), setTimeout(() => {
        (o?.collab?.init({ roomName: this.options.id }) ?? Promise.resolve()).catch(
          (r) => console.warn("SLATEBOX_COMPAT: collab init failed", r)
        ).finally(() => o?.flushEmits?.());
      }, 100);
    }
    return this;
  }
  /** A transient effect on a note or path (Slate.effect), as on the v2 slate; false before init. */
  effect(t, e, n = {}) {
    try {
      return !!this.v2?.effect?.(t, e, n);
    } catch {
      return !1;
    }
  }
  /** Slate.preloadEffects. */
  preloadEffects() {
    return this.v2?.preloadEffects?.() ?? Promise.resolve();
  }
  /** v1: `slate.exportJSON()` → JSON string */
  exportJSON() {
    return this.assertReady(), this.v2.exportJSON();
  }
  /** v1: `slate.loadJSON(jsonString)` */
  async loadJSON(t) {
    this.assertReady(), await this.v2.loadJSON(t);
    const e = this.v2?.options;
    if (e) {
      const n = this.options.viewPort;
      this.options = { ...this.options, ...e }, n && (this.options.viewPort = n);
    }
  }
  /**
   * Lifecycle: `slate.destroy()` — tears down the slate. Delegates to the v2
   * Slate's destroy(), which deregisters from `window.__slateboxInstances`,
   * disconnects the ResizeObserver, clears all timers/intervals, removes the
   * canvas handler, and chains destroy to sub-modules (panZoom/zoomSlider/…).
   *
   * The host app MUST call this when unmounting a canvas (React unmount / route
   * change) — otherwise every navigation LEAKS a Slate: its timers, observers,
   * and `__slateboxInstances` entry persist (the array grows unbounded across
   * navigations). Best-effort: safe to call more than once and before ready.
   */
  destroy() {
    try {
      this.v2?.destroy();
    } catch {
    }
  }
  /**
   * v1: `slate.getOrientation()` → `{orientation, width, height, left, top}`
   * computed over the bounding box of all nodes (10px padding, like v1),
   * falling back to the viewport dimensions when the slate is empty.
   */
  getOrientation() {
    return this.assertReady(), this.v2.getOrientation();
  }
  /**
   * v1: `slate.collab.exe/invoke/send/updateUserData` — the live v2 Collab
   * instance exposes the same four methods.
   */
  get collab() {
    return this.assertReady(), this.v2.collab;
  }
  /** v1: `slate.keyboard.bindGlobal()/unbindGlobal()` (NodeDrawer uses it) */
  get keyboard() {
    return this.assertReady(), this.v2.keyboard;
  }
  /**
   * v1: `slate.filters.availableFilters` — an object keyed by filter name, each
   * with a `types` array. The node Effects pane iterates Object.keys(...) and
   * reads `[name].types` to decide which effects to show, so the shape matters.
   */
  get filters() {
    return {
      availableFilters: ns(),
      availableAnimations: Qo()
    };
  }
  /** v1: `slate.undoRedo` / `slate.birdsEye` passthroughs */
  get undoRedo() {
    return this.assertReady(), this.v2.undoRedo;
  }
  get birdsEye() {
    return this.assertReady(), this.v2.birdsEye;
  }
  /**
   * Undo and redo of this person's own steps, on the engine's history (Slate.undo and the
   * rest): the same methods on this facade as on the engine's slate, so a host can use either.
   */
  undo() {
    return this.assertReady(), this.v2.undo?.() ?? !1;
  }
  redo() {
    return this.assertReady(), this.v2.redo?.() ?? !1;
  }
  canUndo() {
    return this.assertReady(), !!this.v2.canUndo?.();
  }
  canRedo() {
    return this.assertReady(), !!this.v2.canRedo?.();
  }
  undoRedoState() {
    return this.assertReady(), this.v2.undoRedoState?.() ?? { canUndo: !1, canRedo: !1, undoLabel: null, redoLabel: null };
  }
  onUndoRedo(t) {
    return this.assertReady(), this.v2.onUndoRedo?.(t) ?? (() => {
    });
  }
  recordHostStep(t) {
    this.assertReady(), this.v2.recordHostStep?.(t);
  }
  othersChange(t) {
    this.assertReady();
    const e = this.v2;
    return typeof e.othersChange == "function" ? e.othersChange(t) : Promise.resolve(t());
  }
  ownStep(t) {
    this.assertReady();
    const e = this.v2;
    return typeof e.ownStep == "function" ? e.ownStep(t) : Promise.resolve(t());
  }
  /**
   * Grouping/locking controls used by the canonical app. These deliberately
   * live on the facade so hosts never need to discover the active engine via
   * the internal `window.__slateboxInstances` lifecycle registry.
   *
   * Event callbacks such as `onGroupSelection` carry live v2 nodes, while
   * older integrations may pass facade node wrappers. Accept both shapes and
   * delegate the actual mutation to the engine so persistence, collaboration,
   * and undo continue through the normal `onNodesMove` path.
   */
  groupNodes(t) {
    return this.assertReady(), this.v2.groupNodes(this.unwrapNodes(t));
  }
  ungroupNodes(t) {
    this.assertReady(), this.v2.ungroupNodes(this.unwrapNodes(t));
  }
  /** The group being edited member by member (entered by a double-click or Enter), or null. */
  getEnteredGroupId() {
    return this.assertReady(), this.v2.getEnteredGroupId();
  }
  /** Step out of the entered group, as Escape does, and select it whole (the host's "Exit group"). */
  exitGroup() {
    this.assertReady(), this.v2.exitGroup();
  }
  lockNodes(t) {
    this.assertReady(), this.v2.lockNodes(this.unwrapNodes(t));
  }
  unlockNodes(t) {
    this.assertReady(), this.v2.unlockNodes(this.unwrapNodes(t));
  }
  isSelectionLocked(t) {
    return this.assertReady(), this.v2.isSelectionLocked(this.unwrapNodes(t));
  }
  /**
   * Multi-node arrangement (F2, Nov 16): expose align/distribute on the v1
   * facade so app-level selection toolbars can drive the same rotation-aware
   * engine path the v2 context menu uses (undo/persist/collab via the normal
   * onNodesMove flow). `nodes` accepts facade wrappers or live v2 nodes.
   */
  alignNodes(t, e) {
    this.assertReady(), this.v2.alignNodes(t, this.unwrapNodes(e));
  }
  distributeNodes(t, e) {
    this.assertReady(), this.v2.distributeNodes(t, this.unwrapNodes(e));
  }
  /**
   * Optimize Layout: the engine's tidy layout over every note, saved as one
   * move. The app's Settings button and AI layout call this on the facade.
   */
  removeLayoutOverlaps(t) {
    this.assertReady(), this.v2.removeLayoutOverlaps(t);
  }
  /**
   * For a host that draws its own context toolbar (`contextToolbar: 'host'`,
   * events.onSelectionFrame): what is selected and where it is on screen now.
   * The same answer as the v2 engine's `getSelectionFrame()`.
   */
  getSelectionFrame() {
    return this.assertReady(), this.v2.getSelectionFrame();
  }
  /** The line selected on the canvas (owning note and its association), or null. */
  getSelectedLine() {
    return this.assertReady(), this.v2.getSelectedLine();
  }
  /** Delete the selected notes, as the Delete key does. */
  deleteSelection() {
    this.assertReady(), this.v2.deleteSelection();
  }
  /** Duplicate the selected notes, as the right-click menu does. */
  duplicateSelection() {
    this.assertReady(), this.v2.duplicateSelection();
  }
  /** Remove the line selected on the canvas, as the engine's own pill would. */
  removeSelectedLine() {
    return this.assertReady(), this.v2.removeSelectedLine();
  }
  unwrapNodes(t) {
    if (t)
      return t.map(
        (e) => e instanceof ut ? e.v2 : e
      ).filter((e) => !!e);
  }
  /**
   * v1: `slate.disable(exemptSlate?, exemptNodes?, full?)` — freeze
   * interactions (used when the app opens read-only/embedded views).
   */
  disable(t, e, n) {
    this.assertReady();
    const o = this.v2;
    e || o.nodes.allNodes.forEach((s) => s.lock?.()), t || (this.options.enabled = !1, this.options.allowDrag = !1, o.disablePanZoom?.(), n && (o.birdsEye?.disable?.(), o.zoomSlider?.disable?.()));
  }
  /** v1: `slate.enable(exemptSlate?, exemptNodes?)` — reverse of disable() */
  enable(t, e) {
    this.assertReady();
    const n = this.v2;
    e || n.nodes.allNodes.forEach((o) => {
      o.options?.isLocked || o.unlock?.();
    }), t || (this.options.enabled = !0, this.options.allowDrag = !0, n.enablePanZoom?.());
  }
  /** v1: `slate.png({base64: true}, cb)` — thumbnail export */
  png(t, e) {
    return this.assertReady(), this.v2.png(t, e);
  }
  assertReady() {
    if (!this.v2)
      throw new Error("SLATEBOX_COMPAT: slate.init() must complete before use");
  }
}
const it = class it {
  constructor(t) {
    this.registerPlugins(t);
  }
  registerPlugins(t) {
    const e = this.constructor.name, n = it.availablePlugins[e];
    n && n.forEach(({ name: o, plugin: s }) => {
      this.plugins || (this.plugins = {}), this.plugins[o] = new s(t);
    });
  }
  static registerPlugin(t) {
    if (!t?.name || !t?.plugin)
      throw new Error(
        "Plugins must provide a name and a plugin (class definition)"
      );
    const e = Object.getPrototypeOf(t.plugin).name;
    it.availablePlugins[e] || (it.availablePlugins[e] = []), it.availablePlugins[e] = [...it.availablePlugins[e], t];
  }
};
it.availablePlugins = {};
let ln = it;
const $h = {
  slate: Hh,
  node: ut,
  base: ln,
  utils: ja
}, Rs = ["flow", "travel", "sweep"], Ns = "http://www.w3.org/2000/svg", Os = Object.freeze({ ripple: "#2d6cdf", pulse: "#2d6cdf", glow: "#2e7d32", shake: "#c62828" }), Wo = { ripple: 520, pulse: 420, glow: 1100, shake: 380 }, Ps = "data-sb-effect";
function Uh(i, t, e, n, o, s) {
  const r = i.ownerDocument;
  if (!r?.createElementNS) return null;
  const a = r.createElementNS(Ns, "rect");
  return a.setAttribute(Ps, s), a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(Math.max(1, t))), a.setAttribute("height", String(Math.max(1, e))), a.setAttribute("rx", String(n)), a.setAttribute("fill", s === "glow" ? "none" : o), a.setAttribute("fill-opacity", s === "glow" ? "0" : "0.22"), a.setAttribute("stroke", o), a.setAttribute("stroke-width", s === "glow" ? "4" : "3"), a.setAttribute("pointer-events", "none"), a.setAttribute("aria-hidden", "true"), a.style && Object.assign(a.style, { transformBox: "fill-box", transformOrigin: "center" }), i.appendChild(a), a;
}
function Wh(i, t, e = {}) {
  const n = i?.svgGroup?.node;
  if (!n || typeof n.appendChild != "function" || !(t in Wo) || Rs.includes(t)) return !1;
  const o = ne(), s = Number(i?.options?.width) || 0, r = Number(i?.options?.height) || 0;
  if (s <= 0 || r <= 0) return !1;
  const a = Math.min(Number(i?.options?.borderRadius) || 6, Math.min(s, r) / 2), l = Math.min(2400, Math.max(120, e.duration ?? Wo[t])), c = e.color ?? Os[t];
  if (t === "shake") {
    if (o) return !1;
    const f = n;
    if (typeof f.animate != "function") return !1;
    try {
      f.animate(
        [{ translate: "0 0" }, { translate: "-6px 0" }, { translate: "5px 0" }, { translate: "-3px 0" }, { translate: "2px 0" }, { translate: "0 0" }],
        { duration: l, easing: "ease-out" }
      );
    } catch {
      return !1;
    }
    return !0;
  }
  const h = Uh(n, s, r, a, c, t);
  if (!h) return !1;
  const d = () => h.remove(), u = h.animate;
  if (o || typeof u != "function")
    return h.setAttribute("fill-opacity", "0"), setTimeout(d, Math.min(l, 900)), !0;
  const p = t === "glow" ? [{ opacity: 0, strokeWidth: 2 }, { opacity: 1, strokeWidth: 6, offset: 0.35 }, { opacity: 0.9, strokeWidth: 4, offset: 0.7 }, { opacity: 0, strokeWidth: 3 }] : t === "pulse" ? [{ opacity: 0.9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.04)" }] : [{ opacity: 0.95, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.18)" }];
  try {
    const f = u.call(h, p, { duration: l, easing: "cubic-bezier(.2,.7,.3,1)" });
    f && "onfinish" in f && (f.onfinish = d);
  } catch {
  }
  return setTimeout(d, l + 80), !0;
}
const Yh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  EFFECT_ATTR: Ps,
  EFFECT_COLORS: Os,
  PATH_EFFECTS: Rs,
  SVG_NS: Ns,
  playNodeEffect: Wh
}, Symbol.toStringTag, { value: "Module" })), Zh = (i) => i.length ? `M${i.map(([t, e]) => `${Math.round(t * 10) / 10} ${Math.round(e * 10) / 10}`).join("L")}Z` : "M0 0";
function Xh(i, t, e) {
  const n = document.elementsFromPoint?.(t, e) ?? [document.elementFromPoint(t, e)];
  for (const o of n) {
    const s = o?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    if (!s) continue;
    const r = i.nodes?.one?.(s);
    if (r && ti(r.options)) return r;
  }
  return null;
}
function fd(i, t) {
  i._inkTool?.stop?.(), i.cancelLineTool?.();
  const e = i.canvas;
  if (!e || i._destroyed || i.isReadOnly?.() || i.isCommentOnly?.()) return null;
  const n = { ...t }, o = i.element ?? e.node?.parentElement ?? null, s = e.root?.()?.node ?? e.node ?? null, r = i.markersContainer || e, a = (S) => {
    const C = S.target;
    return !C || typeof C.nodeType != "number" ? !1 : !!s?.contains(C) || !!o && C === o;
  };
  let l = !1, c = null;
  const h = /* @__PURE__ */ new Set();
  let d = !1;
  const u = () => {
    if (!c || c.erasing) return;
    c.frame = 0;
    const S = n.tool === "highlighter" ? "highlighter" : "pen", C = n.size ?? (S === "highlighter" ? lt.highlighterSize : lt.penSize);
    try {
      c.preview.plot(Zh(Rr(c.points, C, S)));
    } catch {
    }
  }, p = (S) => {
    const C = Xh(i, S.clientX, S.clientY);
    !C || C.options?.isLocked || i.capabilitiesOf?.(C)?.canDelete !== !1 && i.removeNode(C.id);
  }, f = (S) => {
    const C = e.point(S.clientX, S.clientY), T = S.pointerType === "pen" && S.pressure > 0 ? Math.min(1, S.pressure) : 0.5;
    return [C.x, C.y, T];
  }, g = (S) => {
    const C = c;
    if (c = null, !C) return;
    C.frame && cancelAnimationFrame(C.frame);
    try {
      C.preview?.remove();
    } catch {
    }
    if (!S || C.erasing || !C.points.length) return;
    const T = n.tool === "highlighter" ? "highlighter" : "pen", _ = Mr({
      tool: T,
      color: n.color || lt.color,
      size: n.size ?? (T === "highlighter" ? lt.highlighterSize : lt.penSize),
      points: C.points
    });
    try {
      i.addNode(_.options), i.undoRedo?.snapAfterGesture?.();
    } catch (k) {
      console.warn("INK_TOOL: could not add the stroke", k);
    }
  }, y = (S) => {
    if (i._destroyed) return A.stop();
    if (!a(S)) return;
    if (S.pointerType === "pen" && (l = !0), S.pointerType === "touch") {
      if (S.isPrimary && h.clear(), h.add(S.pointerId), l) return;
      if (h.size > 1) {
        c && g(!1);
        return;
      }
    }
    if (S.pointerType === "mouse" && S.button !== 0 || c) return;
    S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation();
    const C = n.tool === "eraser" || S.pointerType === "pen" && (S.button === 5 || (S.buttons & 32) === 32), T = C ? null : r.path("M0 0").fill(n.color || lt.color).attr({ "pointer-events": "none", "fill-opacity": n.tool === "highlighter" ? lt.highlighterOpacity : 1 }).addClass("ink-tool-preview");
    c = { id: S.pointerId, points: [f(S)], preview: T, erasing: C, frame: 0 };
    try {
      s?.setPointerCapture?.(S.pointerId);
    } catch {
    }
    C ? p(S) : u();
  }, m = (S) => {
    if (!c || S.pointerId !== c.id) return;
    if (S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation(), c.erasing) {
      p(S);
      return;
    }
    const C = typeof S.getCoalescedEvents == "function" ? S.getCoalescedEvents() : [];
    for (const T of C.length ? C : [S]) {
      if (c.points.length >= Tr.points) break;
      const _ = f(T), k = c.points[c.points.length - 1];
      Math.hypot(_[0] - k[0], _[1] - k[1]) >= 0.5 && c.points.push(_);
    }
    c.frame || (c.frame = requestAnimationFrame(u));
  }, b = (S) => {
    h.delete(S.pointerId), !(!c || S.pointerId !== c.id) && (S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation(), g(S.type === "pointerup"));
  }, w = (S) => {
    a(S) && (S.type.startsWith("touch") && l && !c || (S.type === "contextmenu" || c || S.type === "mousedown" || S.type === "touchstart" || S.type === "click" || S.type === "dblclick") && (S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation?.()));
  }, x = ["mousedown", "mouseup", "click", "dblclick", "touchstart", "touchmove", "touchend", "contextmenu"], v = (S) => {
    S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), c ? g(!1) : A.stop());
  }, A = {
    options: n,
    update(S) {
      Object.assign(n, S), o?.setAttribute?.("data-ink-tool", n.tool), i.options?.events?.onInkToolChanged?.({ ...n });
    },
    stop() {
      if (!d) {
        d = !0, g(!1), window.removeEventListener("pointerdown", y, !0), window.removeEventListener("pointermove", m, !0), window.removeEventListener("pointerup", b, !0), window.removeEventListener("pointercancel", b, !0), window.removeEventListener("keydown", v, !0), x.forEach((S) => window.removeEventListener(S, w, !0)), o?.removeAttribute?.("data-ink-tool"), i._inkTool === A && (i._inkTool = null);
        try {
          i.options?.events?.onInkToolChanged?.(null);
        } catch (S) {
          console.warn("INK_TOOL: after stopping", S);
        }
      }
    }
  };
  i._inkTool = A;
  try {
    i.clearSelection?.();
  } catch {
  }
  return window.addEventListener("pointerdown", y, !0), window.addEventListener("pointermove", m, !0), window.addEventListener("pointerup", b, !0), window.addEventListener("pointercancel", b, !0), window.addEventListener("keydown", v, !0), x.forEach((S) => window.addEventListener(S, w, { capture: !0, passive: !1 })), o?.setAttribute?.("data-ink-tool", n.tool), i.options?.events?.onInkToolChanged?.({ ...n }), A;
}
function pd(i, t) {
  if (!i || i._destroyed || i.isReadOnly?.() || i.isCommentOnly?.()) return { tidied: 0, ids: [] };
  const e = (t && t.length ? t : i.nodes?.allNodes || []).filter(
    (o) => o && ti(o.options) && !o.options.isLocked && i.capabilitiesOf?.(o)?.canDelete !== !1
  ), n = [];
  i.undoRedo?.flushPending?.();
  for (const o of e) {
    const s = kr({ ...o.options, xPos: o.options.x, yPos: o.options.y });
    if (!s || i.removeNode(o.id) === !1) continue;
    const r = i.addNode(s);
    r?.id && n.push(r.id);
  }
  return n.length && i.undoRedo?.snapAfterGesture?.(), { tidied: n.length, ids: n };
}
const Vh = 3e3;
function jh(i) {
  return i.origin === "invited" && i.invitedBy ? "added by " + J(i.invitedBy) : i.origin === "visiting" && i.via ? "via " + J(i.via) : "";
}
function gd(i, t = 56) {
  const e = J(i.label), n = jh(i), o = i.origin === "visiting" && i.via && e.endsWith("· " + J(i.via));
  return td(n && !o && !e.includes(n) ? e + " · " + n : e, t);
}
function md(i) {
  if (typeof i != "string" || i.length > 2e5) return null;
  if (/^data:image\/(png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+$/.test(i)) return i;
  try {
    const t = new URL(i);
    return t.protocol === "https:" ? t.href : null;
  } catch {
    return null;
  }
}
function yd(i, t) {
  const e = J(i.say ?? ""), n = dt(i.sayAt ?? null);
  return !e || n === null || t < n || t >= n + Vh ? null : e;
}
const bd = Object.freeze(["#6d28d9", "#0f766e", "#a16207", "#be185d", "#1d4ed8", "#4d7c0f"]), qh = 6e3, Kh = 600, Jh = 6, Qh = { todo: "○", doing: "◌", done: "✓", skipped: "–", stopped: "■" };
function dt(i) {
  if (i == null) return null;
  const t = i instanceof Date ? i.getTime() : typeof i == "number" ? i : Date.parse(i);
  return Number.isFinite(t) ? t : null;
}
const td = (i, t) => i.length > t ? i.slice(0, t - 1).trimEnd() + "…" : i, J = (i) => String(i ?? "").replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "").replace(/\s+/g, " ").trim(), ed = (i) => (i.targets ?? []).some((t) => typeof t == "string" && t.startsWith("ghost-")), Yo = "Suggesting…", nd = "Waiting for you";
function vd(i, { landing: t = !1 } = {}) {
  const e = i.plan?.steps ?? [], n = e.findIndex((s) => s.status === "stopped");
  if (n >= 0) return "Stopped: " + J(e[n].text);
  if (t) return Yo;
  if (i.waiting) return nd;
  if (i.status === "live" && dt(i.endedAt ?? null) === null && ed(i)) return Yo;
  if (e.length) {
    const s = e.findIndex((a) => a.status === "doing");
    if (e.every((a) => a.status === "done" || a.status === "skipped")) return "Done";
    const r = s >= 0 ? s : Math.min(Math.max(i.plan.current ?? 0, 0), e.length - 1);
    return J(e[r].text);
  }
  return J(i.message ?? "") || null;
}
function wd(i) {
  return (i.plan?.steps ?? []).map((t) => Qh[t.status] + " " + (t.status === "stopped" ? "Stopped: " : "") + J(t.text));
}
function xd(i, t, { holdMs: e = qh, fadeMs: n = Kh, max: o = Jh } = {}) {
  const s = [];
  for (const r of i) {
    if (!r || typeof r.agentKey != "string") continue;
    const a = dt(r.expiresAt), l = dt(r.endedAt);
    if (r.status === "live" && l === null) {
      if (a === null || t >= a) continue;
      s.push({ record: r, opacity: 1, until: a });
      continue;
    }
    const h = (l ?? dt(r.updatedAt) ?? t) + e;
    t >= h + n || s.push({ record: r, opacity: t <= h ? 1 : 1 - (t - h) / n, until: h + n });
  }
  return s.sort((r, a) => (dt(a.record.updatedAt) ?? 0) - (dt(r.record.updatedAt) ?? 0)), s.slice(0, o);
}
const Sd = (i, t) => import("./gpuCamera-Cw0qn926.mjs").then((e) => e.attachGpuCamera(i, t));
function od(i, t = {}) {
  return new Ut(i, t);
}
typeof window < "u" && (window.SlateboxJS = od, window.Slate = Ut, window.Node = pe, window.PanZoom = hs, window.ResizeRotate = bi, window.BirdsEye = Si, window.Connector = vi, window.Serialization = Pa, window.ShapeRegistry = Us, window.Relationship = Ca, window.Relationships = wi, window.FontLoader = Jl, window.Images = xi, window.Editor = Ui, window.UndoRedo = Y, window.MultiSelection = ds, window.Grid = us, window.Menu = os, window.Keyboard = he, window.ContextMenu = Mi, window.Filters = es, window.Links = Wi, window.MediaNote = Ni, window.MediaInput = Ti, window.Export = sh, window.Collab = bs, window.Layout = gh, window.ZoomSlider = Ss, window.Comments = Ih, window.Presentation = Ri, window.Slatebox = Object.assign({}, $h, { compat: Ra }));
export {
  bd as AGENT_PALETTE,
  Vh as AGENT_SAY_MS,
  Si as BirdsEye,
  ae as C,
  _h as Camera,
  bs as Collab,
  Ih as Comments,
  vi as Connector,
  Mi as ContextMenu,
  mt as DEFAULT_NOTE_STYLE,
  Ps as EFFECT_ATTR,
  Os as EFFECT_COLORS,
  Ui as Editor,
  sh as ExportModule,
  Be as FREE_NODE,
  es as Filters,
  Jl as FontLoader,
  bo as GOVERNED_NODE,
  us as Grid,
  lt as INK_DEFAULTS,
  Ed as INK_TOOLS,
  xi as Images,
  Xc as Invoker,
  he as Keyboard,
  gh as Layout,
  Wi as Links,
  _d as MEDIA_FRAME_ORIGINS,
  kd as MEDIA_NOTE_SIZE,
  Td as MEDIA_PROVIDERS,
  Ti as MediaInput,
  Ni as MediaNote,
  os as Menu,
  ds as MultiSelection,
  pe as Node,
  Yc as NodesManager,
  Rs as P,
  Md as PHOTO_LIMITS,
  hs as PanZoom,
  Ri as Presentation,
  Ca as Relationship,
  wi as Relationships,
  bi as ResizeRotate,
  Ns as S,
  Pa as Serialization,
  Us as ShapeRegistry,
  Ut as Slate,
  ud as SlateOperations,
  $h as Slatebox,
  od as SlateboxJS,
  Y as UndoRedo,
  Ss as ZoomSlider,
  hd as a,
  wd as agentChecklist,
  gd as agentName,
  jh as agentOrigin,
  yd as agentSaying,
  vd as agentStepText,
  Te as c,
  Ah as cameraBetween,
  Sh as cameraFor,
  Ra as compat,
  od as default,
  ys as exportPNG,
  Mn as exportSVG,
  ih as exportSVGFile,
  ms as exportSVGReport,
  Eh as flightDuration,
  oh as fontsUsed,
  cd as getFilterNames,
  Sd as gpuCamera,
  xc as hitTestNodeBoxes,
  Mr as inkNote,
  ti as isInkNote,
  Rd as isMediaUrl,
  Sn as loadExportModes,
  Js as mediaEmbedUrl,
  Tt as mediaLabel,
  ne as p,
  Xo as parseMediaUrl,
  Nd as photoNoteSize,
  Wh as playNodeEffect,
  Od as readInk,
  Pd as readInkValue,
  Dd as readPhoto,
  Id as readPhotoValue,
  Ld as recognizeInk,
  ld as registerFilter,
  md as safeIconUrl,
  fd as startInkTool,
  pd as tidyInk,
  kr as tidyInkOptions,
  ja as utils,
  zo as viewboxFor,
  Ch as viewboxWithin,
  xd as visibleAgents,
  Ee as w
};
//# sourceMappingURL=slateboxjs.mjs.map
