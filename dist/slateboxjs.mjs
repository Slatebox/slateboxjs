import { e as bt, E as ge, o as K, B as Tt, G as cn, a as F, M as ie, S as zs, P as Gs, b as Bs, L as Fs, g as Xo, c as Hs, d as ye, r as We, s as Ye, p as be, t as hn, R as $s, C as Us, f as Ws, D as Dn, h as Ln, i as Ys } from "./ShapeRegistry-D2JKY-fe.mjs";
import { c as Zs, s as js } from "./connectorPath-Bx1yE8EO.mjs";
import { n as se, s as zn, f as Xs, a as Vs, N as Gn, b as dn, c as Ks, d as qs, p as Vo, m as Js, e as Qs, M as jt, i as Rt, g as Bn, h as Nt, j as tr, k as er, l as nr, o as or, q as ir, A as sr, r as rr, t as Fn, u as ar, E as Gt, v as Ko, w as lr, x as qo, y as cr, D as Hn, z as hr, B as dr, C as ur, T as st, F as Jo, G as Qo, H as fr, I as pr, J as mr, K as gr, L as yr, O as wt, P as br, Q as vr, R as ti, S as $n, U as wr, V as xr, W as ei, X as Sr, Y as Ar, Z as Cr, _ as Un, $ as Er, a0 as Ze, a1 as _r, a2 as kr, a3 as Tr, a4 as ni, a5 as Mr, a6 as ct, a7 as Rr, a8 as Nr, a9 as Or } from "./describe-CIrePt5w.mjs";
import { aa as Ed, ab as _d, ac as kd, ad as Td, ae as Md, af as Rd, ag as Nd, ah as Od, ai as Pd, aj as Id, ak as Dd, al as Ld } from "./describe-CIrePt5w.mjs";
import { shapeTextBox as Pr } from "./shapes.mjs";
var Wn = (i) => (i.changedTouches && (i = i.changedTouches[0]), {
  x: i.clientX,
  y: i.clientY
}), Ir = class {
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
    i.preventDefault(), i.stopPropagation(), this.init(!1), this.box = this.el.bbox(), this.lastClick = this.el.point(Wn(i));
    const e = (t ? "mousemove" : "touchmove") + ".drag", n = (t ? "mouseup" : "touchend") + ".drag";
    K(window, e, this.drag, this, { passive: !1 }), K(window, n, this.endDrag, this, { passive: !1 }), this.el.fire("dragstart", {
      event: i,
      handler: this,
      box: this.box
    });
  }
  drag(i) {
    const { box: t, lastClick: e } = this, n = this.el.point(Wn(i)), o = n.x - e.x, s = n.y - e.y;
    if (!o && !s) return t;
    const r = t.x + o, a = t.y + s;
    this.box = new Tt(r, a, t.w, t.h), this.lastClick = n, !this.el.dispatch("dragmove", {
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
    }), F(window, "mousemove.drag"), F(window, "touchmove.drag"), F(window, "mouseup.drag"), F(window, "touchend.drag"), this.init(!0);
  }
};
bt(ge, { draggable(i = !0) {
  return (this.remember("_draggable") || new Ir(this)).init(i), this;
} });
var Ot = (i) => i.touches || [{
  clientX: i.clientX,
  clientY: i.clientY
}];
bt(zs, { panZoom(i) {
  if (this.off(".panZoom"), i === !1) return this;
  i = i ?? {};
  const t = i.zoomFactor ?? 2, e = i.zoomMin ?? Number.MIN_VALUE, n = i.zoomMax ?? Number.MAX_VALUE, o = i.wheelZoom ?? !0, s = i.pinchZoom ?? !0, r = i.panning ?? !0, a = i.panButton ?? 0, l = i.oneFingerPan ?? !1, c = i.margins ?? !1, h = i.wheelZoomDeltaModeLinePixels ?? 17, d = i.wheelZoomDeltaModeScreenPixels ?? 53;
  let u, f, p = !1;
  const m = this.viewbox(), y = (A) => {
    if (!c) return A;
    const { top: T, left: _, bottom: k, right: O } = c, { width: P, height: I } = this.attr(["width", "height"]), C = this.node.preserveAspectRatio.baseVal;
    let R = 0, N = 0, B = 0, L = 0;
    if (C.align !== C.SVG_PRESERVEASPECTRATIO_NONE) {
      const Y = P / I, lt = m.width / m.height;
      if (lt !== Y) {
        const vt = C.meetOrSlice !== C.SVG_MEETORSLICE_SLICE, q = Y > lt ? "width" : "height", Pn = q === "width", In = vt && Pn || !vt && !Pn, Ls = In ? Y / lt : lt / Y, tt = A[q] - A[q] * Ls;
        In ? C.align === C.SVG_PRESERVEASPECTRATIO_XMIDYMIN || C.align === C.SVG_PRESERVEASPECTRATIO_XMIDYMID || C.align === C.SVG_PRESERVEASPECTRATIO_XMIDYMAX ? (R = tt / 2, N = -tt / 2) : C.align === C.SVG_PRESERVEASPECTRATIO_XMINYMIN || C.align === C.SVG_PRESERVEASPECTRATIO_XMINYMID || C.align === C.SVG_PRESERVEASPECTRATIO_XMINYMAX ? N = -tt : (C.align === C.SVG_PRESERVEASPECTRATIO_XMAXYMIN || C.align === C.SVG_PRESERVEASPECTRATIO_XMAXYMID || C.align === C.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (R = tt) : C.align === C.SVG_PRESERVEASPECTRATIO_XMINYMID || C.align === C.SVG_PRESERVEASPECTRATIO_XMIDYMID || C.align === C.SVG_PRESERVEASPECTRATIO_XMAXYMID ? (B = tt / 2, L = -tt / 2) : C.align === C.SVG_PRESERVEASPECTRATIO_XMINYMIN || C.align === C.SVG_PRESERVEASPECTRATIO_XMIDYMIN || C.align === C.SVG_PRESERVEASPECTRATIO_XMAXYMIN ? L = -tt : (C.align === C.SVG_PRESERVEASPECTRATIO_XMINYMAX || C.align === C.SVG_PRESERVEASPECTRATIO_XMIDYMAX || C.align === C.SVG_PRESERVEASPECTRATIO_XMAXYMAX) && (B = tt);
      }
    }
    const W = m.width + m.x - _ - R, H = m.x + O - A.width - N, V = m.height + m.y - T - B, Q = m.y + k - A.height - L;
    return A.x = Math.min(W, Math.max(H, A.x)), A.y = Math.min(V, Math.max(Q, A.y)), A;
  }, g = function(A) {
    A.preventDefault();
    let T;
    switch (A.deltaMode) {
      case 1:
        T = A.deltaY * h;
        break;
      case 2:
        T = A.deltaY * d;
        break;
      default:
        T = A.deltaY;
    }
    let _ = Math.pow(1 + t, -1 * T / 100) * this.zoom();
    const k = this.point(A.clientX, A.clientY);
    if (_ > n && (_ = n), _ < e && (_ = e), this.dispatch("zoom", {
      level: _,
      focus: k
    }).defaultPrevented) return this;
    if (this.zoom(_, k), c) {
      const O = y(this.viewbox());
      this.viewbox(O);
    }
    this.dispatch("afterZoom", {
      box: this.viewbox(),
      focus: k
    });
  }, b = function(A) {
    if (f = Ot(A), f.length < 2) {
      r && l && v.call(this, A);
      return;
    }
    r && l && E.call(this, A), A.preventDefault(), !this.dispatch("pinchZoomStart", { event: A }).defaultPrevented && (this.off("touchstart.panZoom", b), p = !0, K(document, "touchmove.panZoom", x, this, { passive: !1 }), K(document, "touchend.panZoom", w, this, { passive: !1 }));
  }, w = function(A) {
    A.preventDefault();
    const T = Ot(A);
    T.length > 1 || (p = !1, this.dispatch("pinchZoomEnd", { event: A }), F(document, "touchmove.panZoom", x), F(document, "touchend.panZoom", w), this.on("touchstart.panZoom", b), T.length && r && l && v.call(this, A));
  }, x = function(A) {
    A.preventDefault();
    const T = Ot(A), _ = this.zoom();
    let k = Math.sqrt(Math.pow(f[0].clientX - f[1].clientX, 2) + Math.pow(f[0].clientY - f[1].clientY, 2)) / Math.sqrt(Math.pow(T[0].clientX - T[1].clientX, 2) + Math.pow(T[0].clientY - T[1].clientY, 2));
    (_ < e && k > 1 || _ > n && k < 1) && (k = 1);
    const O = {
      x: T[0].clientX + 0.5 * (T[1].clientX - T[0].clientX),
      y: T[0].clientY + 0.5 * (T[1].clientY - T[0].clientY)
    }, P = {
      x: f[0].clientX + 0.5 * (f[1].clientX - f[0].clientX),
      y: f[0].clientY + 0.5 * (f[1].clientY - f[0].clientY)
    }, I = this.point(O.x, O.y), C = this.point(2 * O.x - P.x, 2 * O.y - P.y), R = new Tt(this.viewbox()).transform(new ie().translate(-C.x, -C.y).scale(k, 0, 0).translate(I.x, I.y));
    y(R), this.viewbox(R), f = T, this.dispatch("zoom", {
      box: R,
      focus: C
    }), this.dispatch("afterZoom", {
      box: this.viewbox(),
      focus: C
    });
  }, v = function(A) {
    A.type.indexOf("mouse") > -1 && A.button !== a && A.which !== a + 1 || (f = Ot(A), !p && (this.dispatch("panStart", { event: A }).defaultPrevented || (A.preventDefault(), this.off("mousedown.panZoom", v), u = {
      x: f[0].clientX,
      y: f[0].clientY
    }, K(document, "touchmove.panZoom mousemove.panZoom", S, this, { passive: !1 }), K(document, "touchend.panZoom mouseup.panZoom", E, this, { passive: !1 }))));
  }, E = function(A) {
    A.preventDefault(), F(document, "touchmove.panZoom mousemove.panZoom", S), F(document, "touchend.panZoom mouseup.panZoom", E), this.on("mousedown.panZoom", v), this.dispatch("panEnd", { event: A });
  }, S = function(A) {
    A.preventDefault();
    const T = Ot(A), _ = {
      x: T[0].clientX,
      y: T[0].clientY
    }, k = this.point(_.x, _.y), O = this.point(u.x, u.y), P = [O.x - k.x, O.y - k.y];
    if (!P[0] && !P[1]) return;
    const I = new Tt(this.viewbox()).transform(new ie().translate(P[0], P[1]));
    u = _, y(I), !this.dispatch("panning", {
      box: I,
      event: A
    }).defaultPrevented && this.viewbox(I);
  };
  return o && this.on("wheel.panZoom", g, this, { passive: !1 }), s && this.on("touchstart.panZoom", b, this, { passive: !1 }), r && this.on("mousedown.panZoom", v, this, { passive: !1 }), this;
} });
function At(i, t, e, n = null) {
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
function je([i, t], { a: e, b: n, c: o, d: s, e: r, f: a }) {
  return [i * e + t * o + r, i * n + t * s + a];
}
var oi = class {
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
    const t = Xo();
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
      this.handles.includes(n) && (this.createHandle.call(this, this.selection, i, t, e, n), this.selection.last().addClass("svg_select_handle svg_select_handle_" + n).on("mousedown.selection", At(n, this.el, this.handlePoints, t)).on("touchstart.selection", At(n, this.el, this.handlePoints, t), void 0, { passive: !1 }));
    });
  }
  createHandleFn(i) {
    i.polyline();
  }
  updateHandleFn(i, t, e, n) {
    const o = n.at(e - 1), s = n[(e + 1) % n.length], r = t, a = [r[0] - o[0], r[1] - o[1]], l = [r[0] - s[0], r[1] - s[1]], c = Math.sqrt(a[0] * a[0] + a[1] * a[1]), h = Math.sqrt(l[0] * l[0] + l[1] * l[1]), d = [a[0] / c, a[1] / c], u = [l[0] / h, l[1] / h], f = [r[0] - d[0] * 10, r[1] - d[1] * 10], p = [r[0] - u[0] * 10, r[1] - u[1] * 10];
    i.plot([
      f,
      r,
      p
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
    const i = this.selection.group().addClass("svg_select_handle_rot").on("mousedown.selection", At("rot", this.el, this.handlePoints)).on("touchstart.selection", At("rot", this.el, this.handlePoints), void 0, { passive: !1 });
    this.createRot.call(this, i);
  }
  updateRotationHandle() {
    if (!this.handles.includes("rot")) return;
    const i = this.selection.findOne("g.svg_select_handle_rot");
    i && this.updateRot(i, this.rotationPoint, this.handlePoints);
  }
  updatePoints() {
    const i = this.el.bbox(), t = this.el.root().screenCTM().inverseO().multiplyO(this.el.screenCTM());
    this.handlePoints = this.getHandlePoints(i).map((e) => je(e, t)), this.rotationPoint = je(this.getRotationPoint(i), t);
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
}, Dr = class {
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
    const t = Xo();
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
      this.createHandle.call(this, this.selection, i, t, e), this.selection.get(t + 1).addClass("svg_select_handle_point").on("mousedown.selection", At("point", this.el, this.points, t)).on("touchstart.selection", At("point", this.el, this.points, t), void 0, { passive: !1 });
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
    this.points = this.el.array().map((t) => je(t, i));
  }
  mutationHandler() {
    this.updatePoints(), this.updateSelection(), this.updatePointHandles();
  }
}, ii = (i) => function(t = !0, e = {}) {
  typeof t == "object" && (e = t, t = !0);
  let n = this.remember("_" + i.name);
  return n || (t.prototype instanceof oi ? (n = new t(this), t = !0) : n = new i(this), this.remember("_" + i.name, n)), n.active(t, e), this;
};
bt(ge, { select: ii(oi) });
bt([
  Gs,
  Bs,
  Fs
], { pointSelect: ii(Dr) });
var Xt = (i) => (i.changedTouches && (i = i.changedTouches[0]), {
  x: i.clientX,
  y: i.clientY
}), si = (i) => {
  let t = 1 / 0, e = 1 / 0, n = -1 / 0, o = -1 / 0;
  for (let s = 0; s < i.length; s++) {
    const r = i[s];
    t = Math.min(t, r[0]), e = Math.min(e, r[1]), n = Math.max(n, r[0]), o = Math.max(o, r[1]);
  }
  return new Tt(t, e, n - t, o - e);
};
function Lr(i, t, e) {
  const n = [
    [i.x, i.y],
    [i.x + i.width, i.y],
    [i.x + i.width, i.y + i.height],
    [i.x, i.y + i.height]
  ].map(([o, s]) => {
    const r = o - t[0], a = s - t[1], l = r * e, c = a * e;
    return [l + t[0], c + t[1]];
  });
  return si(n);
}
var Yn = class {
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
    this.box = this.el.bbox(), this.startPoint = this.el.point(Xt(t)), this.index = e, this.points = n.slice();
    const s = (o ? "mousemove" : "touchmove") + ".resize", r = (o ? "mouseup" : "touchcancel.resize touchend") + ".resize";
    i.type === "point" ? K(window, s, this.movePoint) : i.type === "rot" ? K(window, s, this.rotate) : K(window, s, this.resize), K(window, r, this.endResize);
  }
  resize(i) {
    this.lastEvent = i;
    const t = this.snapToGrid(this.el.point(Xt(i)));
    let e = t.x - this.startPoint.x, n = t.y - this.startPoint.y;
    this.preserveAspectRatio && this.aroundCenter && (e *= 2, n *= 2);
    const o = this.box.x + e, s = this.box.y + n, r = this.box.x2 + e, a = this.box.y2 + n;
    let l = new Tt(this.box);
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
      ], u = (d.indexOf(this.eventType) + 4) % d.length, f = this.aroundCenter ? [this.box.cx, this.box.cy] : this.points[u];
      let p = this.eventType.includes("t") || this.eventType.includes("b") ? h : c;
      p = this.eventType.length === 2 ? Math.max(c, h) : p, Number.isFinite(p) || (p = 1), l = Lr(this.box, f, p);
    }
    this.el.dispatch("resize", {
      box: new Tt(l),
      angle: 0,
      eventType: this.eventType,
      event: i,
      handler: this
    }).defaultPrevented || this.el.size(l.width, l.height).move(l.x, l.y);
  }
  movePoint(i) {
    this.lastEvent = i;
    const { x: t, y: e } = this.snapToGrid(this.el.point(Xt(i))), n = this.el.array().slice();
    n[this.index] = [t, e], !this.el.dispatch("resize", {
      box: si(n),
      angle: 0,
      eventType: this.eventType,
      event: i,
      handler: this
    }).defaultPrevented && this.el.plot(n);
  }
  rotate(i) {
    this.lastEvent = i;
    const t = this.startPoint, e = this.el.point(Xt(i)), { cx: n, cy: o } = this.box, s = t.x - n, r = t.y - o, a = e.x - n, l = e.y - o, c = Math.sqrt(s * s + r * r) * Math.sqrt(a * a + l * l);
    if (c === 0) return;
    let h = Math.acos((s * a + r * l) / c) / Math.PI * 180;
    if (!h) return;
    e.x < t.x && (h = -h);
    const d = new ie(this.el), { x: u, y: f } = new Hs(n, o).transformO(d), { rotate: p } = d.decompose(), m = this.snapToAngle(p + h) - p;
    this.el.dispatch("resize", {
      box: this.box,
      angle: m,
      eventType: this.eventType,
      event: i,
      handler: this
    }).defaultPrevented || this.el.transform(d.rotateO(m, u, f));
  }
  endResize(i) {
    this.eventType !== "rot" && this.eventType !== "point" && this.resize(i), this.lastEvent = null, this.eventType = "", F(window, "mousemove.resize touchmove.resize"), F(window, "mouseup.resize touchend.resize");
  }
  snapToGrid(i) {
    return this.grid && (i.x = Math.round(i.x / this.grid) * this.grid, i.y = Math.round(i.y / this.grid) * this.grid), i;
  }
  snapToAngle(i) {
    return this.degree && (i = Math.round(i / this.degree) * this.degree), i;
  }
};
bt(ge, { resize: function(i = !0, t = {}) {
  typeof i == "object" && (t = i, i = !0);
  let e = this.remember("_ResizeHandler");
  return e || (i.prototype instanceof Yn ? (e = new i(this), i = !0) : e = new Yn(this), this.remember("_resizeHandler", e)), e.active(i, t), this;
} });
function X(i, t, e) {
  try {
    const n = i.node.ownerSVGElement || i.node, o = i.node.getScreenCTM(), s = n.getScreenCTM();
    if (!o || !s)
      return [t, e];
    const r = o.a * t + o.c * e + o.e, a = o.b * t + o.d * e + o.f, l = s.a * s.d - s.b * s.c;
    if (Math.abs(l) < 1e-10)
      return [t, e];
    const c = s.d / l, h = -s.b / l, d = -s.c / l, u = s.a / l, f = (s.c * s.f - s.d * s.e) / l, p = (s.b * s.e - s.a * s.f) / l, m = c * r + d * a + f, y = h * r + u * a + p;
    return [m, y];
  } catch {
    return [t, e];
  }
}
function un(i, t, e) {
  try {
    const n = i.node.ownerSVGElement || i.node, o = i.node.getScreenCTM(), s = n.getScreenCTM();
    if (!o || !s)
      return [t, e];
    const r = s.a * t + s.c * e + s.e, a = s.b * t + s.d * e + s.f, l = o.a * o.d - o.b * o.c;
    if (Math.abs(l) < 1e-10)
      return [t, e];
    const c = o.d / l, h = -o.b / l, d = -o.c / l, u = o.a / l, f = (o.c * o.f - o.d * o.e) / l, p = (o.b * o.e - o.a * o.f) / l, m = c * r + d * a + f, y = h * r + u * a + p;
    return [m, y];
  } catch {
    return [t, e];
  }
}
function Wt(i) {
  const t = i.bbox();
  return X(i, t.cx, t.cy);
}
function zr(i) {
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
function Gr(i, t) {
  try {
    const e = i && i.node;
    let n = e && e.querySelector && e.querySelector("path[data-shape-path]");
    if (!n && e && e.querySelectorAll) {
      let E = 0;
      e.querySelectorAll("svg path:not([data-node-background-path])").forEach((S) => {
        if (typeof S.getTotalLength == "function")
          try {
            const A = S.getBBox(), T = A.width * A.height;
            T > E && (E = T, n = S);
          } catch {
          }
      });
    }
    if (!n || typeof n.getTotalLength != "function") return null;
    const o = n.getTotalLength();
    if (!o || !isFinite(o)) return null;
    let s = n.ownerSVGElement;
    for (; s && s.ownerSVGElement; ) s = s.ownerSVGElement;
    const r = zr(n), a = s && s.getScreenCTM && s.getScreenCTM();
    if (!s || !r || !a) return null;
    const l = a.inverse(), c = s.createSVGPoint(), h = (E, S) => {
      c.x = E, c.y = S;
      const A = c.matrixTransform(r).matrixTransform(l);
      return [A.x, A.y];
    }, [d, u] = Wt(i), f = t[0] - d, p = t[1] - u, m = Math.sqrt(f * f + p * p) || 1, y = f / m, g = p / m;
    let b = null, w = -1 / 0;
    const x = 96;
    let v = n.__outlineSamples;
    if (!v || n.__outlineLen !== o) {
      v = new Array(x);
      for (let E = 0; E < x; E++) {
        const S = n.getPointAtLength(E / x * o);
        v[E] = [S.x, S.y];
      }
      n.__outlineSamples = v, n.__outlineLen = o;
    }
    for (let E = 0; E < v.length; E++) {
      const [S, A] = h(v[E][0], v[E][1]);
      if (!isFinite(S) || !isFinite(A)) continue;
      const T = S - d, _ = A - u, k = T * y + _ * g, O = Math.abs(T * g - _ * y), P = k - O * 1.5;
      P > w && (w = P, b = [S, A]);
    }
    return b;
  } catch {
    return null;
  }
}
function Ct(i, t) {
  const e = Gr(i, t);
  if (e && isFinite(e[0]) && isFinite(e[1])) {
    const y = i.bbox(), [g, b] = X(i, y.cx, y.cy), w = Math.max(y.width, y.height, 1) * 3;
    if (Math.hypot(e[0] - g, e[1] - b) <= w)
      return e;
  }
  const n = i.bbox(), [o, s] = un(i, t[0], t[1]), r = n.cx, a = n.cy, l = o - r, c = s - a, h = Math.sqrt(l * l + c * c);
  if (h === 0)
    return X(i, r, a);
  const d = l / h, u = c / h;
  let f;
  if (i.type === "circle") {
    const y = parseFloat(i.attr("r")) || 0;
    f = [r + y * d, a + y * u];
  } else if (i.type === "ellipse") {
    const y = parseFloat(i.attr("rx")) || 0, g = parseFloat(i.attr("ry")) || 0, b = Math.atan2(u, d);
    f = [
      r + y * Math.cos(b),
      a + g * Math.sin(b)
    ];
  } else {
    const y = n.x, g = n.x + n.width, b = n.y, w = n.y + n.height, x = [];
    if (d !== 0) {
      const v = (y - r) / d, E = a + v * u;
      E >= b && E <= w && v > 0 && x.push([y, E, v]);
    }
    if (d !== 0) {
      const v = (g - r) / d, E = a + v * u;
      E >= b && E <= w && v > 0 && x.push([g, E, v]);
    }
    if (u !== 0) {
      const v = (b - a) / u, E = r + v * d;
      E >= y && E <= g && v > 0 && x.push([E, b, v]);
    }
    if (u !== 0) {
      const v = (w - a) / u, E = r + v * d;
      E >= y && E <= g && v > 0 && x.push([E, w, v]);
    }
    x.length > 0 ? (x.sort(function(v, E) {
      return v[2] - E[2];
    }), f = [x[0][0], x[0][1]]) : f = [r, a];
  }
  const [p, m] = X(i, f[0], f[1]);
  return isNaN(p) || isNaN(m) || !isFinite(p) || !isFinite(m) ? X(i, r, a) : [p, m];
}
function Zn(i, t) {
  const e = i.bbox(), n = e.x + (t.x != null ? t.x : 0.5) * e.width, o = e.y + (t.y != null ? t.y : 0.5) * e.height, [s, r] = X(i, n, o);
  return isNaN(s) || isNaN(r) || !isFinite(s) || !isFinite(r) ? Wt(i) : [s, r];
}
function jn(i, t) {
  try {
    const e = i.bbox();
    if (!e || !e.width || !e.height) return null;
    const [n, o] = un(i, t[0], t[1]), s = (n - e.x) / e.width, r = (o - e.y) / e.height, a = s, l = 1 - s, c = r, h = 1 - r, d = Math.min(a, l, c, h);
    let u = 0, f = 0;
    d === a ? u = -1 : d === l ? u = 1 : d === c ? f = -1 : f = 1;
    const p = X(i, e.cx, e.cy), m = X(i, e.cx + u, e.cy + f), y = m[0] - p[0], g = m[1] - p[1], b = Math.hypot(y, g);
    return b > 1e-4 ? [y / b, g / b] : null;
  } catch {
    return null;
  }
}
function Xn(i) {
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
function Br(i) {
  const t = {};
  if (!i.source || !i.target)
    return [
      ["M", 0, 0],
      ["L", 50, 50]
    ];
  const e = Wt(i.source), n = Wt(i.target);
  i.sourceAnchor ? t.point1 = Zn(i.source, i.sourceAnchor) : i.sourceAttach === "center" ? t.point1 = e : t.point1 = Ct(i.source, n), i.targetAnchor ? t.point2 = Zn(i.target, i.targetAnchor) : i.targetAttach === "center" ? t.point2 = n : t.point2 = Ct(i.target, e);
  const o = t.point1, s = t.point2, r = (l, c) => l === "left" ? [c[0] - 1e5, c[1]] : l === "right" ? [c[0] + 1e5, c[1]] : l === "top" ? [c[0], c[1] - 1e5] : [c[0], c[1] + 1e5];
  let a = null;
  if (i.type === "orthogonal" && typeof i.obstacles == "function")
    try {
      a = i.obstacles() || [];
    } catch {
      a = [];
    }
  return Zs({
    type: i.type,
    p1: o,
    p2: s,
    c1: e,
    c2: n,
    sourceAnchored: !!i.sourceAnchor,
    targetAnchored: !!i.targetAnchor,
    sourceNormal: () => jn(i.source, o),
    targetNormal: () => jn(i.target, s),
    lineCurviness: i.lineCurviness,
    lineCurveType: i.lineCurveType,
    curveRadius: i.curveRadius,
    obstacles: a,
    sourceBox: a ? Xn(i.source) : null,
    targetBox: a ? Xn(i.target) : null,
    startPinned: !!i.sourceAnchor || i.sourceAttach === "center",
    endPinned: !!i.targetAnchor || i.targetAttach === "center",
    settle: (l, c) => l === "source" ? Ct(i.source, r(c, e)) : Ct(i.target, r(c, n)),
    markerSourceSize: i.markerSource && i.markerSource.size,
    markerTargetSize: i.markerTarget && i.markerTarget.size
  });
}
const Xe = "data-sb-ids", Fr = () => "s" + Math.random().toString(36).slice(2, 8), Mt = (i) => (i?.node ?? i)?.closest?.(`[${Xe}]`)?.getAttribute(Xe) ?? "", Vn = /* @__PURE__ */ new WeakMap();
function Hr(i) {
  const e = (typeof i?.root == "function" ? i.root() : null)?.node, n = e ? Vn.get(e) : null;
  if (n?.node?.parentNode && e.contains(n.node)) return n;
  const o = i.defs();
  return e && o?.node && Vn.set(e, o), o;
}
function Kn(i, t, e, n, o, s) {
  if (!i || i === "null") return null;
  const a = Math.max(12, n * 3 + 6), l = a, c = a * 0.8, h = Mt(o), d = (e ? "source-" : "target-") + "triangle-" + (h ? h + "-" : "") + Math.random().toString(16).slice(2, 10), u = Hr(o).marker(l, c);
  u.attr({
    id: d,
    viewBox: "0 0 " + l + " " + c,
    refX: e ? String(l) : "0",
    refY: c / 2,
    markerUnits: "userSpaceOnUse",
    markerWidth: l,
    markerHeight: c,
    orient: "auto"
  });
  const f = u.path(), p = c / 2;
  return e ? f.attr({
    d: "M 0 " + p + " L " + l + " 0 L " + l + " " + c + " z"
  }) : f.attr({
    d: "M 0 0 L 0 " + c + " L " + l + " " + p + " z"
  }), f.fill(s), {
    element: u,
    id: d,
    size: a
  };
}
function re(i, t, e, n) {
  return n && (i.markers = n), i.markerSourceType = t || "null", i.markerTargetType = e || "null", i.markerSource && (i.markerSource.element.remove(), i.connector.attr("marker-start", null)), i.markerTarget && (i.markerTarget.element.remove(), i.connector.attr("marker-end", null)), t && t !== "null" ? (i.markerSource = Kn(
    t,
    0,
    !0,
    i.strokeWidth,
    i.markers || n,
    i.color
  ), i.connector.attr("marker-start", "url(#" + i.markerSource.id + ")")) : i.markerSource = null, e && e !== "null" ? (i.markerTarget = Kn(
    e,
    0,
    !1,
    i.strokeWidth,
    i.markers || n,
    i.color
  ), i.connector.attr("marker-end", "url(#" + i.markerTarget.id + ")")) : i.markerTarget = null, i;
}
function $r(i, t, e) {
  return i.markerSourceType = t || "null", i.markerTargetType = e || "null", re(i, i.markerSourceType, i.markerTargetType), i;
}
function Ur(i, t) {
  return i.strokeWidth = t || 2, i.connector.attr("stroke-width", i.strokeWidth), re(i, i.markerSourceType, i.markerTargetType), i;
}
function qn(i, t) {
  i.color = t, i.connector.stroke(t).attr("stroke-width", i.strokeWidth), i.markerSource && i.markerSource.element.children().forEach(function(e) {
    e.type === "path" && e.fill(t);
  }), i.markerTarget && i.markerTarget.element.children().forEach(function(e) {
    e.type === "path" && e.fill(t);
  });
}
let Ve = null, ke = null;
function ri() {
  return ke || (ke = import("./handles-X1WCX_lB.mjs").then((i) => Ve = i)), ke;
}
function Jn(i, t) {
  if (Ve) return Ve.updateHandles(i, t);
  i.showHandles && ri().then(
    () => {
      i.showHandles && i.connector?.node?.isConnected && i.update();
    },
    (e) => console.warn("[slatebox] a line's end handles could not load", e)
  );
}
function Wr(i, t, { idleTimeout: e = 3e3, fallbackDelay: n = 200 } = {}) {
  if (!i || typeof i.requestAnimationFrame != "function" || typeof i.document > "u") return !1;
  let o = !1;
  const s = () => {
    if (!o) {
      o = !0;
      try {
        t();
      } catch (a) {
        console.warn("[slatebox] a line's parts could not start loading", a);
      }
    }
  }, r = () => {
    typeof i.requestIdleCallback == "function" ? i.requestIdleCallback(s, { timeout: e }) : i.setTimeout(s, n);
  };
  return i.requestAnimationFrame(() => i.requestAnimationFrame(r)), !0;
}
Wr(globalThis, () => {
  ri().catch(() => {
  });
});
const ae = "data-sb-culled", Te = { active: 0 }, ai = (i, t) => Te.active && Te.all ? Te.all(i, t) : t(), Lt = (i, t) => ai([i], t);
function Yr(i) {
  let t = null, e = null, n = !1, o = !1, s = null;
  const r = () => e || (e = import("./viewCull-xXHckysn.mjs").then(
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
const pt = (i) => i?.button > 0 || !!i?.ctrlKey && /^Mac/.test(navigator.platform);
function j(i, t) {
  return i && typeof i[t] == "function";
}
function li(i, t) {
  t.current && t.current !== i && fn(t.current), t.current = i, i.isSelected = !0, i.showHandles = !0, i.update();
}
function fn(i) {
  i.isSelected = !1, i.showHandles = !1, i.update();
}
function Zr(i, t) {
  i.isSelected ? (fn(i), t.current === i && (t.current = null)) : li(i, t);
}
function jr(i, t) {
  let e = null;
  const n = 5;
  function o(r) {
    if (pt(r)) {
      e = null;
      return;
    }
    e = { x: r.clientX, y: r.clientY };
  }
  function s(r) {
    if (!e) return;
    const a = r.clientX - e.x, l = r.clientY - e.y;
    Math.sqrt(a * a + l * l) < n && typeof i.onLineClick == "function" && i.onLineClick(r), e = null;
  }
  i.hitArea.on("mousedown", o), i.hitArea.on("mouseup", s), i.connector.on("mousedown", o), i.connector.on("mouseup", s);
}
function Xr(i, t, e) {
  i[t + "Attach"] = e, i.update();
}
function Vr(i, t) {
  return i.showHandles = t, i.update(), i;
}
function Kr(i) {
  return {
    sourceHandle: i.sourceHandle,
    targetHandle: i.targetHandle
  };
}
function qr(i, t) {
  return i.clickAreaWidth = Math.max(6, t || 12), i.hitArea.attr("stroke-width", i.clickAreaWidth), i;
}
function Jr(i, t) {
  t && (i.connector.remove(), t == "default" ? (i.connector = i.container.path().attr("connectortype", "default").fill("none").stroke("#000000").attr("stroke-width", 2), i.connector.stroke(i.color).attr("stroke-width", i.strokeWidth)) : i.connector = t, i.update());
}
function Qr(i, t) {
  ["straight", "curved", "orthogonal"].indexOf(t) != -1 && i.type != t && (i.type = t, i.update());
}
function ci(i, t) {
  return i.debugMode = t, i.hitArea.attr({
    stroke: i.debugMode ? "#ff0000" : "#000000",
    "stroke-opacity": i.debugMode ? 0.5 : 0.01
  }), i;
}
function ta(i) {
  return ci(i, !i.debugMode);
}
function hi(i, t) {
  return t = t || {}, j(i.source, "select") ? i.source.select(t) : console.warn(
    "svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
  ), j(i.target, "select") ? i.target.select(t) : console.warn(
    "svg.select.js plugin not available. Install @svgdotjs/svg.select.js to use selection features."
  ), i;
}
function di(i, t) {
  return j(i.source, "draggable") ? i.source.draggable() : console.warn(
    "svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
  ), j(i.target, "draggable") ? i.target.draggable() : console.warn(
    "svg.draggable.js plugin not available. Install @svgdotjs/svg.draggable.js to use dragging features."
  ), i;
}
function ui(i, t) {
  return t = t || {}, j(i.source, "resize") ? i.source.resize(t) : console.warn(
    "svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
  ), j(i.target, "resize") ? i.target.resize(t) : console.warn(
    "svg.resize.js plugin not available. Install @svgdotjs/svg.resize.js to use resize features."
  ), i;
}
function ea(i, t, e, n, o) {
  return t = t || {}, n = n || {}, j(i.source, "draggable") && j(i.target, "draggable"), j(i.source, "select") && j(i.target, "select"), j(i.source, "resize") && j(i.target, "resize"), di(i), hi(i, t), ui(i, n), i;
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
let ht = null, Me = null;
const Vt = { current: null };
function na(i, t) {
  const e = {};
  t === void 0 && (t = i, i = {}), ht = i.container || this.parent() || ht;
  const n = this;
  if (Me = i.markers || this.parent() || Me, e.container = ht, e.source = n, e.target = t, e.type = i.type || "straight", e.strokeWidth = i.strokeWidth || 2, e.color = i.color || "#000000", e.clickAreaWidth = i.clickAreaWidth || Math.max(12, e.strokeWidth * 3), e.debugMode = i.debugMode || !1, i.connector) {
    const d = ye.find(
      "#" + i.connector.node.getAttribute("href").slice(1)
    )[0];
    if (d && d.type == "path") {
      e.connector = i.connector;
      const u = d.array();
      if (!(u[1] && u[1][0] == "M") || !(u[2] && u[2][0] == "M")) {
        const f = d.bbox();
        u.splice(
          0,
          0,
          ["M", f.x + f.width / 2, f.y],
          ["M", f.x + f.width / 2, f.y + f.height]
        ), d.plot(u);
      }
      e.connector.target = d;
    }
  }
  e.connector || (e.connector = ht.path().attr("connectortype", "default").fill("none").stroke(e.color).attr("stroke-width", e.strokeWidth)), e.hitArea = ht.path().attr({
    connectortype: "hitarea",
    fill: "none",
    stroke: e.debugMode ? "#ff0000" : "#000000",
    "stroke-width": e.clickAreaWidth,
    "stroke-opacity": e.debugMode ? 0.5 : 0.01,
    "pointer-events": "stroke"
  });
  try {
    e.connector.node.style.cursor = "pointer", e.hitArea.node.style.cursor = "pointer";
  } catch {
    e.connector.node.setAttribute("style", "cursor: pointer"), e.hitArea.node.setAttribute("style", "cursor: pointer");
  }
  e.hitArea.back(), e.sourceAttach = i.sourceAttach || "perifery", e.targetAttach = i.targetAttach || "perifery", e.sourceAnchor = i.sourceAnchor || null, e.targetAnchor = i.targetAnchor || null, e.curveRadius = i.curveRadius || 20, e.obstacles = typeof i.obstacles == "function" ? i.obstacles : null, e.lineCurviness = typeof i.lineCurviness == "number" ? i.lineCurviness : 0.3, e.lineCurveType = i.lineCurveType || "cubic", e.markerSourceType = i.markerSource || "null", e.markerTargetType = i.markerTarget || i.marker || "default", e.showHandles = i.showHandles || !1, e.handleRadius = i.handleRadius || 6, e.handleHitRadius = i.handleHitRadius || 14, e.handleContainer = i.handleContainer || i.markers || null, e.handleStrokeWidth = i.handleStrokeWidth || 2, e.handleStroke = i.handleStroke || "#1f6feb", e.handleFill = i.handleFill || "none", e.isSelected = !1, e.computeConnectorCoordinates = function(d) {
    return Br(d || e);
  }, n.cons = n.cons || [], n.cons.push(e), t.targetCons = t.targetCons || [], t.targetCons.push(e);
  const o = (d) => ai([e.source?.node, e.target?.node, e.connector?.node], d);
  e.update = () => o(s);
  function s() {
    if (e.connector.attr("connectortype") == "default") {
      const d = e.computeConnectorCoordinates(e);
      let u = !0;
      for (let f = 0; f < d.length; f++)
        for (let p = 1; p < d[f].length; p++)
          (isNaN(d[f][p]) || !isFinite(d[f][p])) && (console.error(
            "Invalid coordinate in path data:",
            d[f][p],
            "at",
            [f, p]
          ), u = !1);
      u ? (e.connector.plot(d), e.hitArea.plot(d), Jn(e, d), e.positionLabel && e.positionLabel()) : console.error("Skipping plot due to invalid path data");
    }
  }
  re(e, e.markerSourceType, e.markerTargetType, Me), e.sourceHandle = null, e.targetHandle = null, e.setMarker = function(d, u, f) {
    return re(e, d, u, f);
  }, e.setMarkerSettings = function(d, u) {
    return $r(e, d, u);
  }, e.positionLabel = function() {
    !e.label || !e.connector || !e.connector.node || o(r);
  };
  function r() {
    try {
      const d = e.connector.node.getTotalLength();
      if (!d || !isFinite(d)) return;
      const u = typeof e.labelAt == "number" && isFinite(e.labelAt) ? Math.min(0.95, Math.max(0.05, e.labelAt)) : 0.5, f = e.connector.node.getPointAtLength(d * u);
      if (e.label.center(f.x, f.y), e.labelBg) {
        const p = e.label.bbox();
        e.labelBg.size(p.width + 10, p.height + 4).center(f.x, f.y);
      }
    } catch {
    }
  }
  e.setLabel = function(d) {
    if (e.labelText = d == null ? "" : String(d), !e.labelText) {
      e.label && (e.label.remove(), e.label = null), e.labelBg && (e.labelBg.remove(), e.labelBg = null);
      return;
    }
    e.label ? e.label.text(e.labelText) : (e.labelBg = ht.rect(0, 0).attr({ fill: "#ffffff", "fill-opacity": 0.85, "pointer-events": "none" }).radius(3), e.label = ht.text(e.labelText).attr({
      "font-size": 13,
      "font-family": "Arial, sans-serif",
      fill: "#333333",
      "text-anchor": "middle",
      "pointer-events": "none"
    })), e.positionLabel();
  }, e.setStrokeWidth = function(d) {
    return Ur(e, d);
  }, e.setConnectorColor = function(d) {
    return qn(e, d), e;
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
    const u = d === "source" ? e.source : e.target, f = d === "source" ? e.target : e.source;
    if (!u || !u.bbox || !f) return { x: 0.5, y: 0.5 };
    try {
      const p = Wt(f), m = Ct(u, p), y = un(u, m[0], m[1]), g = u.bbox();
      return !g.width || !g.height ? { x: 0.5, y: 0.5 } : {
        x: (y[0] - g.x) / g.width,
        y: (y[1] - g.y) / g.height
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
    li(e, Vt);
  }, e.deselectConnector = function() {
    fn(e), Vt.current === e && (Vt.current = null);
  }, e.toggleSelection = function() {
    Zr(e, Vt);
  }, e.setConnectorAttachment = function(d, u) {
    Xr(e, d, u);
  }, e.setHandleVisibility = function(d) {
    return Vr(e, d);
  }, e.getHandles = function() {
    return Kr(e);
  }, e.setClickAreaWidth = function(d) {
    return qr(e, d);
  }, e.setConnector = function(d) {
    Jr(e, d);
  }, e.setType = function(d) {
    Qr(e, d);
  }, e.setDebugMode = function(d) {
    return ci(e, d);
  }, e.toggleDebugMode = function() {
    return ta(e);
  }, e.makeSelectable = function(d) {
    return hi(e, d);
  }, e.makeDraggable = function(d) {
    return di(e);
  }, e.makeResizable = function(d) {
    return ui(e, d);
  }, e.makeInteractive = function(d, u, f) {
    return ea(e, d, u, f);
  }, jr(e), e.update(), e.obstacles;
  function l(d) {
    e.update();
  }
  function c(d) {
    e.update();
  }
  function h(d) {
    e.update();
  }
  return e._sourceUpdateFunction = c, e._targetUpdateFunction = h, n.on("dragmove", c), t.on("dragmove", h), n.on("beforedrag", c), n.on("dragstart", c), n.on("dragend", c), t.on("beforedrag", h), t.on("dragstart", h), t.on("dragend", h), n.on("resize", c), t.on("resize", h), n.on("rotate", c), t.on("rotate", h), n.on("transform", c), t.on("transform", h), e.updateConnector = l, qn(e, e.color), e;
}
bt(ge, {
  connectable: na,
  makeConnectableAndInteractive: function(i, t, e, n) {
    const o = this.connectable(i, t);
    return o.makeInteractive(e, n), o;
  }
});
function M(...i) {
  globalThis.SLATEBOX_DEBUG === !0 && console.log(...i);
}
const pn = 28, le = 44, ve = 20, Bt = 15, oa = 4, ia = 24, sa = 48, ra = 20, aa = 32, la = 15, Ke = "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5", Re = "#2d6cdf", Qn = "#1f56b8", to = "#c7ccd4", ca = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${Ke}" stroke="#fff" stroke-width="5"/><path d="${Ke}" stroke="#1b1f1d" stroke-width="2"/></svg>`, mn = `url("data:image/svg+xml,${encodeURIComponent(ca)}") 12 12, grab`;
function Et(i) {
  let t = i % 360;
  return t <= -180 && (t += 360), t > 180 && (t -= 360), t === 0 ? 0 : t;
}
function ha(i, t, e, n, o = {}) {
  const s = Math.atan2(e.y - t.y, e.x - t.x), r = Math.atan2(n.y - t.y, n.x - t.x);
  return gn(i + (r - s) * 180 / Math.PI, o);
}
function gn(i, t = {}) {
  let e = i;
  if (t.shift)
    e = Math.round(e / Bt) * Bt;
  else {
    const n = Math.round(e / 90) * 90;
    e = t.coarse && Math.abs(e - n) <= oa ? n : Math.round(e);
  }
  return Et(e);
}
function fi(i, t, e = ve, n = "right") {
  const o = i?.[0], s = i?.[2], r = i?.[4];
  if (!o || !s || !r) return null;
  const a = t > 0 && Number.isFinite(t) ? t : 1, l = (f, p) => {
    const m = f[0] - p[0], y = f[1] - p[1], g = Math.hypot(m, y);
    return g > 1e-9 ? [m / g, y / g] : [0, 0];
  };
  let c = l(s, o), h = l(s, r);
  !c[0] && !c[1] && (c = [1, 0]), !h[0] && !h[1] && (h = [-c[1], c[0]]);
  const d = e / a, u = n === "left" ? [o[0] + (h[0] - c[0]) * d, o[1] + (h[1] - c[1]) * d] : [s[0] + (c[0] + h[0]) * d, s[1] + (c[1] + h[1]) * d];
  return Number.isFinite(u[0]) && Number.isFinite(u[1]) ? u : null;
}
function da(i, t) {
  const e = i("right");
  return e >= t ? "right" : i("left") > e ? "left" : "right";
}
function ua(i, t) {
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
function fa(i, t = !1) {
  const e = Number.isFinite(i) ? i : 1 / 0;
  return e < ia ? { visible: !1, size: 0, hit: 0, offset: 0 } : e < sa && !t ? { visible: !0, size: ra, hit: aa, offset: la } : { visible: !0, size: pn, hit: le, offset: ve };
}
function pa(i, t) {
  const e = i?.[0], n = i?.[2], o = i?.[4];
  if (!e || !n || !o) return 1 / 0;
  const s = t > 0 && Number.isFinite(t) ? t : 1;
  return Math.min(Math.hypot(n[0] - e[0], n[1] - e[1]), Math.hypot(o[0] - n[0], o[1] - n[1])) * s;
}
function ma() {
  try {
    return typeof window < "u" && !!window.matchMedia?.("(pointer: coarse)").matches;
  } catch {
    return !1;
  }
}
function ga(i) {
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
  }), i.circle(pn).addClass("svg_select_handle_rot_knob").attr({
    fill: "#fff",
    stroke: to,
    "stroke-width": 1,
    "pointer-events": "all"
  }), i.path(Ke).addClass("svg_select_handle_rot_icon").attr({
    fill: "none",
    stroke: Re,
    "stroke-width": 2.6,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "pointer-events": "none"
  });
  const t = i.node;
  t.style.cursor = mn, t.style.filter = "drop-shadow(0 1px 2px rgba(0,0,0,.28))", t.setAttribute("data-rotate-knob", ""), t.setAttribute("aria-label", "Rotate");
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
function mi(i, t, e) {
  gi(i, e, ga(this));
  const n = () => mi.call(this, i, t, e);
  i.__relayout = n, i.node.__relayout = n;
}
function ya(i) {
  i?.querySelectorAll?.("[data-rotate-knob]").forEach((t) => {
    try {
      t.__relayout?.();
    } catch {
    }
  });
}
function gi(i, t, e) {
  const n = i.node, o = fa(pa(t, e), ma());
  if (!o.visible) {
    n.setAttribute("display", "none"), n.setAttribute("data-knob-size", "0");
    return;
  }
  n.removeAttribute("display"), n.setAttribute("data-knob-size", String(o.size));
  const s = n.getAttribute("data-state") === "active", r = s && n.getAttribute("data-knob-side") === "left" ? "left" : s ? "right" : ba(n, t, e, o);
  n.setAttribute("data-knob-side", r);
  const a = fi(t, e, o.offset, r);
  if (!a) return;
  const [l, c] = a, h = n.getAttribute("data-state") ? 1.1 : 1, d = i.findOne?.("rect"), u = i.findOne?.("circle"), f = i.findOne?.("path"), p = o.hit / e;
  d?.attr({ x: l - p / 2, y: c - p / 2, width: p, height: p, rx: p / 2, ry: p / 2 }), u?.attr({ cx: l, cy: c, r: o.size * h / 2 / e, "stroke-width": 1 / e });
  const m = o.size * 4 / 7 * h / 24 / e;
  f?.attr({ transform: `translate(${l - 12 * m} ${c - 12 * m}) scale(${m})` });
}
function ba(i, t, e, n) {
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
    return da((l) => ua(a(l), s), 5);
  } catch {
    return "right";
  }
}
class yi {
  constructor() {
    this.el = null;
  }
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
function va(i, t, e) {
  const n = i, o = [n[0] - t[0], n[1] - t[1]], s = [n[0] - e[0], n[1] - e[1]], r = Math.sqrt(o[0] * o[0] + o[1] * o[1]) || 1, a = Math.sqrt(s[0] * s[0] + s[1] * s[1]) || 1, l = [o[0] / r, o[1] / r], c = [s[0] / a, s[1] / a], h = [n[0] - 10 * l[0], n[1] - 10 * l[1]], d = [n[0] - 10 * c[0], n[1] - 10 * c[1]], u = [h, n, d];
  return u.every(
    (p) => Number.isFinite(p[0]) && Number.isFinite(p[1])
  ) ? u : null;
}
class bi {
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
        updateHandle: (r, a, l, c) => {
          const h = c[(l - 1 + c.length) % c.length], d = c[(l + 1) % c.length], u = va(a, h, d);
          u && r.plot(u);
        },
        createRot: pi,
        updateRot: mi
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
  knobElement() {
    try {
      return this.target?.remember?.("_selectHandler")?.selection?.node?.querySelector?.("g.svg_select_handle_rot") ?? null;
    } catch {
      return null;
    }
  }
  wireKnobKeyboard() {
    const t = this.knobElement();
    if (!t) return;
    t.setAttribute("tabindex", "-1"), t.setAttribute("role", "slider"), t.setAttribute("aria-label", "Rotate note"), t.setAttribute("aria-valuemin", "-180"), t.setAttribute("aria-valuemax", "180");
    const e = () => {
      const n = Et(this.node?.options.rotate?.rotationAngle ?? 0);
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
      a ? r = n.shiftKey ? (a > 0 ? Math.floor(s / Bt) + 1 : Math.ceil(s / Bt) - 1) * Bt : Math.round(s) + a : n.key === "Home" && (r = 0), r !== null && (n.preventDefault(), n.stopPropagation(), this.previewKeyRotation(r), e());
    }), t.addEventListener("keyup", (n) => {
      /^Arrow|^Home$/.test(n.key) && this.commitKeyRotation();
    });
  }
  focusKnob() {
    const t = this.isActive ? this.knobElement() : null;
    return !t || t.style.display === "none" || !(t.getBoundingClientRect().width > 0) ? !1 : (t.focus(), document.activeElement === t);
  }
  previewKeyRotation(t) {
    const e = this.node;
    e && (e.applyInteractionRotation(Et(t)), e.finalizeInteraction(), e.slate?.notifyNodeChanged(e), this._keyPending = !0, clearTimeout(this._keyCommitTimer), this._keyCommitTimer = setTimeout(() => this.commitKeyRotation(), 700));
  }
  commitKeyRotation() {
    if (clearTimeout(this._keyCommitTimer), !this._keyPending) return;
    this._keyPending = !1;
    const t = this.node;
    t && this.rotateTo(t.options.rotate?.rotationAngle ?? 0);
  }
  rotateTo(t) {
    const e = this.node;
    if (!e) return;
    const n = Et(t);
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
      if (pt(t.detail?.event?.detail?.event)) {
        t.preventDefault();
        return;
      }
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
        }), document.documentElement.style.cursor = mn, window.addEventListener("keydown", this.onGestureKey, !0), this.knobElement()?.setAttribute("data-state", "active"), this.knobElement()?.__paintKnob?.();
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
          if (this._rot && l ? c = ha(this._rot.angle, this._rot.centre, this._rot.grab, l, {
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
    (this._didRotate || this._didResize) && (this.node.finalizeInteraction(), this._didRotate && o?.announce?.(`Rotated to ${Math.round(Et(n.rotate?.rotationAngle ?? 0))} degrees`), o?.broadcast?.(this._didRotate ? "onNodeRotated" : "onNodeResized", {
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
typeof window < "u" && (window.SVG = ye);
function wa(i, t) {
  const e = Math.max(1, Number(t) || 1);
  return i === "dashed" ? `${e * 4} ${e * 3}` : i === "dotted" ? `0.1 ${e * 2.5}` : null;
}
class vi {
  constructor(t, e = {}) {
    this.connections = /* @__PURE__ */ new Map(), this.isActive = !1, this.node = t, this.slate = t.slate, this.options = {
      enabled: !1,
      padEllipse: !0,
      defaultLineColor: "#666666",
      defaultLineWidth: 2,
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
    }, M("CONNECTOR_DEBUG: Created connector for node", this.node.id);
  }
  enable() {
    if (!this.isActive)
      try {
        this.node.svgGroup.connectable || (console.warn(
          "CONNECTOR_DEBUG: svg.connectable.js not available - may need SVG.js 3+ compatibility update"
        ), console.warn(
          "CONNECTOR_DEBUG: Connector functionality will be limited until svg.connectable.js is updated"
        )), this.ensureContainers(), this.isActive = !0;
      } catch (t) {
        console.warn("CONNECTOR_DEBUG: Failed to enable connector:", t);
      }
  }
  disable() {
    if (this.isActive)
      try {
        M(
          "CONNECTOR_DEBUG: Disabling connector for node",
          this.node.id
        ), this.disconnectAll(), this.isActive = !1, M("CONNECTOR_DEBUG: Connector disabled for node", this.node.id);
      } catch (t) {
        console.warn("CONNECTOR_DEBUG: Failed to disable connector:", t);
      }
  }
  destroy() {
    this.disable(), this.connections.clear();
  }
  ensureContainers() {
    this.options.lineContainer || (this.slate.linesContainer || (this.slate.linesContainer = this.slate.canvas.group(), M("CONNECTOR_DEBUG: Created global lines container")), this.options.lineContainer = this.slate.linesContainer), this.options.markerContainer || (this.slate.markersContainer || (this.slate.markersContainer = this.slate.canvas.group(), M("CONNECTOR_DEBUG: Created global markers container")), this.options.markerContainer = this.slate.markersContainer);
  }
  connectTo(t, e = {}) {
    if (!this.isActive)
      return console.warn(
        "CONNECTOR_DEBUG: Connector not enabled for node",
        this.node.id
      ), null;
    try {
      M(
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
      }, r = o.lineType ? s[o.lineType] || "curved" : this.options.type, a = (f) => f && f !== "null" ? f : "arrow", l = o.showParentArrow != null ? o.showParentArrow ? a(this.options.markerSource) : "null" : this.options.markerSource, c = o.showChildArrow != null ? o.showChildArrow ? a(this.options.markerTarget) : "null" : this.options.markerTarget, h = this.node.svgGroup.connectable(
        {
          container: this.options.lineContainer,
          markers: this.options.markerContainer,
          type: r,
          color: o.lineColor || this.options.color,
          strokeWidth: o.lineWidth || this.options.strokeWidth,
          sourceAttach: this.options.sourceAttach,
          targetAttach: this.options.targetAttach,
          markerSource: l,
          markerTarget: c,
          showHandles: this.options.showHandles,
          curveRadius: this.options.curveRadius,
          lineCurviness: o.lineCurviness,
          lineCurveType: o.lineCurveType,
          sourceAnchor: e.sourceAnchor,
          targetAnchor: e.targetAnchor,
          obstacles: () => this.otherNoteBoxes(t)
        },
        t.svgGroup
      );
      if (!h)
        return console.error("CONNECTOR_DEBUG: Failed to create connectable object"), null;
      h.connector?.attr?.({
        rel: `association-${this.node.id}-${t.id}`,
        "data-connection-id": n,
        "data-source-node-id": this.node.id,
        "data-target-node-id": t.id
      });
      const d = (f) => this.slate.governanceOf?.(f)?.capabilities?.canConnect === !1;
      d(this.node) && d(t) && (h.connector?.attr?.({ "pointer-events": "none", "data-governed": "line" }), h.hitArea?.attr?.({ "pointer-events": "none" }), h.hitArea?.node?.style && (h.hitArea.node.style.cursor = ""), h.setHandleVisibility?.(!1));
      const u = {
        id: n,
        source: this.node,
        target: t,
        connectable: h,
        lineColor: e.lineColor || this.options.defaultLineColor,
        lineWidth: e.lineWidth || this.options.defaultLineWidth,
        ...e
      };
      u.lineColor && h.setLineColor && h.setLineColor(u.lineColor), this.applyLineAppearance(h, u), h.labelAt = u.labelPosition, u.label && h.setLabel && h.setLabel(u.label), this.connections.set(n, u), this.slate.isLoading?.() || this.slate.keepLinesUnderNotes?.();
      try {
        const f = this.slate.markersContainer;
        f?.node?.nextElementSibling !== null && f?.front?.();
      } catch {
      }
      if (h.onEndpointChange = (f) => this.handleEndpointChange(u, f), t.connector) {
        const f = `${t.id}<-${n}`;
        t.connector.connections.set(f, u);
      }
      return M("CONNECTOR_DEBUG: Successfully connected", n), h.onLineClick = () => {
        this.node.slate?.isReadOnly?.() || this.showLineCog(u, h, t.id);
      }, this.wireHandleReveal(h), this.options.onConnect?.(u), u;
    } catch (n) {
      return console.error("CONNECTOR_DEBUG: Failed to create connection:", n), console.error(
        "CONNECTOR_DEBUG: This might be due to SVG.js 3+ compatibility issues with svg.connectable.js"
      ), null;
    }
  }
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
      M("CONNECTOR_DEBUG: Disconnecting", t);
      try {
        e.connectable?.remove ? e.connectable.remove() : (e.connectable?.connector?.remove?.(), e.connectable?.hitArea?.remove?.()), e._phantom?.remove?.();
      } catch {
      }
      if (this.connections.delete(t), e.target && e.target.connector) {
        const n = `${e.target.id}<-${t}`;
        e.target.connector.connections.delete(n);
      }
      return M("CONNECTOR_DEBUG: Successfully disconnected", t), this.options.onDisconnect?.(e), !0;
    } catch (e) {
      return console.error("CONNECTOR_DEBUG: Failed to disconnect:", e), !1;
    }
  }
  disconnectAll() {
    M(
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
      return M("CONNECTOR_DEBUG: Updated connection", t), !0;
    } catch (n) {
      return console.error("CONNECTOR_DEBUG: Failed to update connection:", n), !1;
    }
  }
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
  applyLineAppearance(t, e) {
    const n = t?.connector;
    if (n?.attr && (n.attr(
      "stroke-dasharray",
      wa(e.lineDash, e.lineWidth || this.options.strokeWidth || 3)
    ), n.attr("stroke-linecap", e.lineDash === "dotted" ? "round" : null), e.lineOpacity != null && n.attr("stroke-opacity", e.lineOpacity), e.lineEffect !== void 0)) {
      const o = {
        dropShadow: "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))",
        postItNote: "drop-shadow(0 4px 2px rgba(0,0,0,0.5))",
        blur: "blur(2px)"
      };
      n.attr("filter", o[e.lineEffect] || null), e.lineEffect === "pencil" && this.node?.filters?.applyTo?.("pencil", n);
    }
  }
  setConnectionAnchor(t, e, n) {
    const o = this.getConnection(t);
    return o ? (e === "source" ? o.sourceAnchor = n : o.targetAnchor = n, o.connectable?.setAttachmentAnchor?.(e, n), !0) : !1;
  }
  endState(t, e) {
    const n = this.connections.get(t), o = n?.connectable;
    return o ? (e === "source" ? o.source : o.target)?._isPhantomRect || e === "target" && n._phantom ? "free" : (e === "source" ? o.sourceAnchor : o.targetAnchor) ? "pinned" : "follow" : null;
  }
  currentAnchor(t, e) {
    const n = this.connections.get(t);
    if (!n || this.endState(t, e) === "free") return null;
    const s = (e === "source" ? n.source : n.target)?.options || {}, r = e === "source" ? n.connectable?.sourceAnchor : n.connectable?.targetAnchor;
    if (r) return { x: r.x, y: r.y };
    try {
      const a = n.connectable?.connector?.node, l = Lt(a, () => a.getPointAtLength(e === "source" ? 0 : a.getTotalLength())), c = se(
        { x: s.x || 0, y: s.y || 0, width: s.width || 1, height: s.height || 1, rotation: s.rotate?.rotationAngle || 0 },
        { x: l.x, y: l.y }
      );
      return zn(c);
    } catch {
      return n.connectable?.getCurrentAnchor?.(e) ?? null;
    }
  }
  setEnd(t, e, n) {
    const o = this.connections.get(t), s = o?.source;
    if (!o || s !== this.node || this.endState(t, e) === "free") return !1;
    const r = n === "follow" ? null : n === "pinned" ? this.currentAnchor(t, e) : zn(n), a = e === "source" ? "sourceAnchor" : "targetAnchor";
    return s.relationships?.applyLineProperty(o.id, a, r), this.slate.broadcast?.("onLinePropertiesChanged", { id: s.id, associationId: o.id, prop: a, val: r }), this.describeHandles(o), this.slate.scheduleSelectionFrame?.(), !0;
  }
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
      const x = w.options || {}, v = se(
        { x: x.x || 0, y: x.y || 0, width: x.width || 1, height: x.height || 1, rotation: x.rotate?.rotationAngle || 0 },
        o
      );
      return dn(v.x, v.y);
    };
    if (h && (s.capabilitiesOf?.(h)?.canConnect === !1 || !h.relationships)) return d();
    const f = !!l.targetPoint, { parent: p, child: m, ...y } = l;
    if (e === "target") {
      if (!h)
        return o ? (a.removeAssociation(c), a.addFloatingAssociation(
          { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 },
          { ...y, childId: f ? l.childId : void 0, targetAnchor: null }
        ), this.reselect(r.id, c)) : d();
      if (h.id === r.id) return d();
      const w = u(h);
      if (!f && h.id === l.childId)
        return a.applyLineProperty(c, "targetAnchor", w), s.broadcast?.("onLinePropertiesChanged", { id: r.id, associationId: c, prop: "targetAnchor", val: w }), d();
      const { targetPoint: x, ...v } = y;
      return a.removeAssociation(c), a.addAssociation(h, { ...v, childId: h.id, targetAnchor: w }), this.reselect(r.id, c);
    }
    if (!h) {
      if (!o || f) return d();
      const w = s.nodes?.one?.(l.childId);
      return w?.relationships ? (a.removeAssociation(c), w.relationships.addFloatingAssociation(
        { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 },
        { ...Xs(y), parentId: w.id, childId: void 0 }
      ), this.reselect(w.id, c)) : d();
    }
    if (!f && h.id === l.childId) return d();
    const g = u(h);
    if (h.id === r.id)
      return a.applyLineProperty(c, "sourceAnchor", g), s.broadcast?.("onLinePropertiesChanged", { id: r.id, associationId: c, prop: "sourceAnchor", val: g }), d();
    a.removeAssociation(c);
    const b = { ...y, parentId: h.id, sourceAnchor: g };
    if (f) h.relationships.addFloatingAssociation(l.targetPoint, b);
    else {
      const w = s.nodes?.one?.(l.childId);
      if (!w) return;
      h.relationships.addAssociation(w, b);
    }
    this.reselect(h.id, c);
  }
  reselect(t, e) {
    setTimeout(() => this.slate.selectLine?.(t, e), 0);
  }
  selectConnection(t) {
    const e = this.connections.get(t);
    return !e || e.source !== this.node ? !1 : (this.showLineCog(e, e.connectable, e.target?.id), !0);
  }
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
      let f = a.querySelector("title");
      f || (f = document.createElementNS("http://www.w3.org/2000/svg", "title"), a.appendChild(f)), f.textContent = `${d}. ${u}`, !a._sbEndKeys && (a._sbEndKeys = !0, a.addEventListener("keydown", (p) => {
        const m = s, y = this.connections.get(t.id);
        if (!y) return;
        const g = p.key, b = this.endState(y.id, m);
        if (g === "Enter" || g === " ") {
          if (b === "free") return;
          this.setEnd(y.id, m, b === "pinned" ? "follow" : "pinned");
        } else if (g.startsWith("Arrow")) {
          if (b === "free") return;
          const w = this.currentAnchor(y.id, m);
          if (!w) return;
          this.setEnd(y.id, m, Vs(w, g, p.shiftKey ? Gn / 5 : Gn));
        } else if (g === "Delete" || g === "Backspace")
          this.slate.removeSelectedLine?.();
        else if (g === "Escape")
          this.slate.clearLineCog?.(), a.blur?.();
        else
          return;
        p.preventDefault(), p.stopPropagation();
      }));
    }
  }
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
    const f = u.length, p = c * 2 + h, m = f * (c * 2) + (f - 1) * h, y = r - m / 2 + c, g = l.group().addClass("line-cog").addClass("line-toolbar");
    g.rect(m + 14, c * 2 + 10).radius((c * 2 + 10) / 2).center(r, a).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 });
    const b = this.node.constructor;
    u.forEach((w, x) => {
      const v = y + x * p, E = g.group().addClass(`line-tool-${w.key}`);
      E.circle(c * 2).center(v, a).fill("#ffffff").attr("fill-opacity", 1e-3), b.drawToolIcon?.(E, w.key, v, a, w.color), E.attr("pointer-events", "all");
      try {
        E.node.style.cursor = "pointer";
      } catch {
      }
      E.on("mousedown", (S) => S.stopPropagation?.()), E.on("click", (S) => {
        S.stopPropagation?.(), w.onClick();
      });
    }), g.attr("pointer-events", "all"), o._activeLineCog = g, this.selectLineConnectable(e), o.setSelectedLine?.(this.node, t.id, n, e), this.describeHandles(t);
  }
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
    this.options = { ...this.options, ...t }, M("CONNECTOR_DEBUG: Updated options for node", this.node.id);
  }
}
function Je(i, t, e) {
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
const xa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createDefaultAssociation: Je
}, Symbol.toStringTag, { value: "Module" }));
class wi {
  constructor(t, e = {}) {
    this.assocMap = /* @__PURE__ */ new Map(), this.isActive = !1, this.node = t, this.slate = t.slate, this.isActive = e.enabled ?? !0;
  }
  get associations() {
    const t = this.node?.slate;
    return Array.from(this.assocMap.values()).map((e) => ({
      ...e,
      parent: t?.nodes?.one?.(e.parentId) ?? (e.parentId === this.node.id ? this.node : void 0),
      child: t?.nodes?.one?.(e.childId) ?? (e.childId === this.node.id ? this.node : void 0)
    }));
  }
  addAssociation(t, e) {
    const n = Je(this.node.id, t.id, e), o = this.node.slate;
    return !e?.id && (o?.capabilitiesOf?.(this.node).canConnect === !1 || o?.capabilitiesOf?.(t).canConnect === !1) || (e?.id || (n.id = this.unusedId(n.id)), this.assocMap.set(n.id, n), this.renderAssociation(n, t), this.node.slate?.broadcast?.("addRelationship", { ...n })), n;
  }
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
      this.node.connector && this.node.connector.disconnectById(o.id), this.assocMap.delete(o.id), M("RELATIONSHIP_DEBUG: Removed association", o.id), this.node.slate?.broadcast?.("removeRelationship", {
        parentId: this.node.id,
        childId: o.childId,
        id: o.id
      });
    return !0;
  }
  removeAll() {
    const t = Array.from(this.assocMap.keys());
    for (const e of t)
      this.removeAssociation(e);
  }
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
  refresh() {
    M(
      "RELATIONSHIP_DEBUG: Refreshing associations for",
      this.node.id
    );
  }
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
  getAssociations() {
    return Array.from(this.assocMap.values());
  }
  getAssociation(t) {
    return this.assocMap.get(`${this.node.id}->${t}`);
  }
  hasAssociationId(t) {
    return this.assocMap.has(t);
  }
  hasAssociations() {
    return this.assocMap.size > 0;
  }
  count() {
    return this.assocMap.size;
  }
  serialize() {
    return {
      associations: Array.from(this.assocMap.values())
    };
  }
  enable() {
    this.isActive = !0;
  }
  disable() {
    this.isActive = !1;
  }
  isEnabled() {
    return this.isActive;
  }
  destroy() {
    this.removeAll(), this.disable(), this.assocMap.clear(), this.node = null, this.slate = null;
  }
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
  redraw(t) {
    const e = this.assocMap.get(t);
    return !e || !this.node.connector ? !1 : (this.node.connector.disconnectById(e.id), this.renderAssociation(e, e.targetPoint ? null : this.slate.nodes.one(e.childId)), !0);
  }
  addFloatingAssociation(t, e) {
    const n = e?.childId || `__free_${Math.random().toString(36).slice(2, 10)}`, o = Je(this.node.id, n, {
      ...e,
      parentId: this.node.id,
      childId: n,
      targetPoint: t,
      targetAnchor: null
    });
    return e?.id || (o.id = this.unusedId(o.id)), this.assocMap.set(o.id, o), this.renderAssociation(o, null), this.node.slate?.broadcast?.("addRelationship", { ...o }), o;
  }
}
class xi {
  constructor(t) {
    this.patternElement = null, this.imageUrl = "", this.origWidth = 0, this.origHeight = 0, this.preserveAspectRatio = !0, this.node = t;
  }
  set(t, e, n, o = !0) {
    this.imageUrl = t, this.origWidth = e || this.node.options.width || 100, this.origHeight = n || this.node.options.height || 60, this.preserveAspectRatio = this.node.options.imageFit === "cover" ? !1 : o, this.node.options.image = t, this.node.options.imageOrigWidth = this.origWidth, this.node.options.imageOrigHeight = this.origHeight, this.render();
  }
  clear() {
    this.patternElement && (this.patternElement.remove(), this.patternElement = null), this.imageUrl = "", this.node.options.image = void 0;
    const t = this.node.contentPath ?? this.node.backgroundRect;
    t && t.fill(this.node.options.backgroundColor || "#f0f0f0");
  }
  destroy() {
    this.clear(), this.node = null;
  }
  update() {
    this.imageUrl && this.render();
  }
  hasImage() {
    return !!this.imageUrl;
  }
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
        }).attr("patternUnits", "objectBoundingBox").attr("viewBox", `0 0 ${e} ${n}`).attr("preserveAspectRatio", this.preserveAspectRatio ? "xMidYMid meet" : "xMidYMid slice").attr("width", "100%").attr("height", "100%"), t.fill(this.patternElement), M(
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
const Sa = 10, Ne = (i) => {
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
function Aa(i, t) {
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
    let u = !1, f = null;
    const p = () => {
      u = !1, f && clearTimeout(f), f = null, d.forEach((C) => window.removeEventListener(C, b, !0));
    }, m = (C) => {
      if (!h) {
        h = !0, l(null), window.removeEventListener("pointermove", x, !0), window.removeEventListener("pointerdown", T, !0), window.removeEventListener("pointerup", _, !0), window.removeEventListener("pointercancel", k, !0), window.removeEventListener("keydown", P, !0);
        try {
          o.remove(), s.remove();
        } catch {
        }
        r?.removeAttribute?.("data-line-tool"), i._lineTool === I && (i._lineTool = null), u || p(), c(C);
        try {
          C.associationId && C.nodeId && i.selectLine?.(C.nodeId, C.associationId), i.options?.events?.onLineToolChanged?.(!1);
        } catch (R) {
          console.warn("LINE_TOOL: after drawing", R);
        }
      }
    }, y = e.root?.()?.node ?? e.node ?? null, g = (C) => {
      const R = C.target;
      return !R || typeof R.nodeType != "number" ? !1 : !!y?.contains(R) || !!r?.contains(R);
    }, b = (C) => {
      u && (g(C) && (C.preventDefault(), C.stopPropagation(), C.stopImmediatePropagation?.()), C.type === "click" ? p() : (C.type === "pointerup" || C.type === "mouseup" || C.type === "touchend") && (f && clearTimeout(f), f = setTimeout(p, 350)));
    }, w = () => !i._destroyed && !t._removed && i.nodes?.one?.(t.id) === t, x = (C) => {
      if (!w()) return m({ result: "cancelled" });
      if (E && C.pointerId === E.id && Math.hypot(C.clientX - E.x, C.clientY - E.y) > Sa && (E = null), !g(C)) return;
      const R = e.point(C.clientX, C.clientY), N = eo(i, C.clientX, C.clientY, t.id), B = N && N.id !== t.id && i.capabilitiesOf?.(N)?.canConnect !== !1 ? N : null;
      l(B);
      const L = Ks(Ne(t), qs(Ne(t), R));
      o.plot(`M ${L.x} ${L.y} L ${R.x} ${R.y}`), B ? s.hide() : s.show().attr("transform", `translate(${R.x},${R.y})`);
    }, v = /* @__PURE__ */ new Set();
    let E = null;
    const S = (C) => C.pointerType === "touch" || C.pointerType === "pen", A = (C) => {
      try {
        if (!w()) return m({ result: "cancelled" });
        O(C);
      } catch (R) {
        console.warn("LINE_TOOL: press failed", R), m({ result: "cancelled" });
      }
    }, T = (C) => {
      if (!S(C)) return A(C);
      g(C) && (C.isPrimary && v.clear(), v.add(C.pointerId), E = v.size === 1 ? { id: C.pointerId, x: C.clientX, y: C.clientY } : null);
    }, _ = (C) => {
      S(C) && (v.delete(C.pointerId), !(!E || E.id !== C.pointerId) && (E = null, A(C)));
    }, k = (C) => {
      v.delete(C.pointerId), E?.id === C.pointerId && (E = null);
    }, O = (C) => {
      if (!g(C) || C.button !== void 0 && C.button !== 0 && C.pointerType === "mouse") return;
      C.preventDefault(), C.stopPropagation(), C.stopImmediatePropagation(), u = !0, d.forEach((L) => window.addEventListener(L, b, !0));
      const R = e.point(C.clientX, C.clientY), N = eo(i, C.clientX, C.clientY, t.id);
      if (N && N.id === t.id) return m({ result: "cancelled" });
      if (N) {
        if (i.capabilitiesOf?.(N)?.canConnect === !1) return;
        const L = se(Ne(N), R), W = dn(L.x, L.y), H = t.relationships.addAssociation(N, W ? { targetAnchor: W } : void 0), V = t.relationships.hasAssociationId?.(H?.id);
        return m(V ? { result: "connected", associationId: H.id, nodeId: t.id } : { result: "cancelled" });
      }
      const B = t.relationships.addFloatingAssociation({ x: Math.round(R.x), y: Math.round(R.y) });
      m({ result: "free", associationId: B.id, nodeId: t.id });
    }, P = (C) => {
      C.key === "Escape" && (C.preventDefault(), C.stopPropagation(), m({ result: "cancelled" }));
    }, I = { nodeId: t.id, cancel: () => m({ result: "cancelled" }) };
    i._lineTool = I, window.addEventListener("pointermove", x, !0), window.addEventListener("pointerdown", T, !0), window.addEventListener("pointerup", _, !0), window.addEventListener("pointercancel", k, !0), window.addEventListener("keydown", P, !0), i.options?.events?.onLineToolChanged?.(!0);
  });
}
class Si {
  constructor(t, e = {}) {
    this.container = null, this.miniCanvas = null, this.viewportIndicator = null, this.nodeLayer = null, this.nodeShapes = /* @__PURE__ */ new Map(), this._enabled = !1, this.isDragging = !1, this.scale = 0.1, this.dragStartX = 0, this.dragStartY = 0, this.viewportStartX = 0, this.viewportStartY = 0, this.zoomControlsContainer = null, this.boundMouseMove = null, this.boundMouseUp = null, this.boundTouchMove = null, this.boundTouchEnd = null, this.refreshTimeoutId = null, this.pollIntervalId = null, this.zoomDisplayIntervalId = null, this.slate = t, this.options = {
      enabled: !1,
      position: "bottom-right",
      width: 200,
      height: 150,
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      viewportColor: "rgba(66, 133, 244, 0.12)",
      viewportBorderColor: "#4285f4",
      nodeColor: "#666666",
      borderRadius: 4,
      margin: 10,
      showZoomControls: !0,
      ...e
    };
  }
  enable() {
    this._enabled || (this._enabled = !0, this.createContainer(), this.createMiniCanvas(), this.renderNodes(), this.createViewportIndicator(), this.setupEventListeners(), this.updateViewport(), this.options.showZoomControls && this.createZoomControls(), M("BIRDSEYE_DEBUG: BirdsEye enabled"));
  }
  disable() {
    this._enabled && (this._enabled = !1, this.removeEventListeners(), this.removeZoomControls(), this.container && this.container.parentNode && this.container.parentNode.removeChild(this.container), this.container = null, this.miniCanvas = null, this.nodeLayer = null, this.viewportIndicator = null, this.nodeShapes.clear(), M("BIRDSEYE_DEBUG: BirdsEye disabled"));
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
    const u = (this.slate.options.viewPort?.originalWidth || 800) / e, f = (this.slate.options.viewPort?.originalHeight || 600) / e, p = (n.x - r.minX + c) * this.scale, m = (n.y - r.minY + c) * this.scale, y = u * this.scale, g = f * this.scale;
    this.viewportIndicator.move(p, m), this.viewportIndicator.size(Math.max(y, 10), Math.max(g, 10));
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
  applyShapeRotation(t, e, n, o, s, r) {
    const a = e.options.rotate?.rotationAngle || 0;
    try {
      t.transform({ rotate: a, origin: [n + s / 2, o + r / 2] });
    } catch {
    }
  }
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
  drawShape(t, e, n, o, s, r) {
    if (e.options.shape === "circle") {
      const c = Math.min(s, r) / 2;
      return t.circle(c * 2).move(n, o);
    }
    const l = String(e.options.vectorPath || e.options.shape || "rectangle").toLowerCase() === "rectangle" || e.options.svgContent ? void 0 : We(e.options.shape, e.options.vectorPath);
    if (l)
      try {
        const c = Ye(l, e.options.width || s, e.options.height || r), h = c ? c.path : l.path, d = be(h);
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
    this.container && (this.miniCanvas = ye().addTo(this.container).size(this.options.width, this.options.height), this.miniCanvas.css({ "touch-action": "none" }), this.miniCanvas.rect(this.options.width, this.options.height).fill("#f8f9fa"), this.nodeLayer = this.miniCanvas.group().attr({ class: "slateboxjs-birdseye-nodes", "pointer-events": "none" }));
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
      const h = (c.options.x - t.minX + e) * this.scale, d = (c.options.y - t.minY + e) * this.scale, u = Math.max((c.options.width || 100) * this.scale, 2), f = Math.max((c.options.height || 60) * this.scale, 2), p = this.drawShape(a, c, h, d, u, f);
      p.fill(c.options.backgroundColor || this.options.nodeColor), p.stroke({ width: 0 });
      const m = c.options.rotate?.rotationAngle || 0;
      if (m !== 0) {
        const y = h + u / 2, g = d + f / 2;
        p.rotate(m, y, g);
      }
      this.nodeShapes.set(c.id, p);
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
function rt(i) {
  const t = { ...i };
  return i.xPos !== void 0 && t.x === void 0 && (t.x = i.xPos, delete t.xPos), i.yPos !== void 0 && t.y === void 0 && (t.y = i.yPos, delete t.yPos), i.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = i.foregroundColor, delete t.foregroundColor), i.shapeHint !== void 0 && t.shape === void 0 && (t.shape = Ca(i.shapeHint), delete t.shapeHint), i.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = i.svgString, delete t.svgString), i.blnStraight !== void 0 && (t.isStraightLine = i.blnStraight, delete t.blnStraight), yn(t), t;
}
function Ai(i) {
  if (!i || typeof i != "object") return !1;
  const t = i;
  return t.width !== void 0 || t.height !== void 0;
}
function yn(i) {
  return i && Ai(i.textOffset) && (i.textOffset = { x: 0, y: 0 }), i;
}
function z(i) {
  const t = { ...i };
  return t.xPos = i.x, t.yPos = i.y, t.foregroundColor = i.fontColor, i.shape && (t.shapeHint = i.shape), i.svgContent && (t.svgString = i.svgContent), t;
}
function bn(i) {
  const t = { ...i };
  return i.showbirdsEye !== void 0 && (t.birdsEye = {
    enabled: !!i.showbirdsEye,
    position: "top-right",
    ...i.sizeOfbirdsEye ? { width: i.sizeOfbirdsEye, height: i.sizeOfbirdsEye } : {},
    ...i.birdsEye || {}
  }), t;
}
function Ci(i) {
  return { ...i };
}
function vn(i) {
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
function wn(i) {
  return {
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
function Ca(i) {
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
function Ea(i) {
  const t = {
    options: bn(i.options || {}),
    nodes: [],
    shareId: i.shareId || ""
  };
  return Array.isArray(i.nodes) && (t.nodes = i.nodes.map((e) => {
    const n = rt(e.options || {}), o = { associations: [] };
    return e.relationships?.associations && (o.associations = e.relationships.associations.map(
      (s) => vn(s)
    )), {
      options: n,
      relationships: o
    };
  })), t;
}
function _a(i) {
  const t = {
    options: Ci(i.options || {}),
    nodes: [],
    shareId: i.shareId || ""
  };
  return Array.isArray(i.nodes) && (t.nodes = i.nodes.map((e) => {
    const n = z(e.options || {}), o = { associations: [] };
    return e.relationships?.associations && (o.associations = e.relationships.associations.map(
      (s) => wn(s)
    )), {
      options: n,
      relationships: o
    };
  })), t;
}
const ka = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  convertV1JsonToV2: Ea,
  convertV2JsonToV1: _a,
  isLegacyTextOffset: Ai,
  normalizeLegacyTextOffset: yn,
  v1AssociationToV2: vn,
  v1NodeToV2: rt,
  v1SlateToV2: bn,
  v2AssociationToV1: wn,
  v2NodeToV1: z,
  v2SlateToV1: Ci
}, Symbol.toStringTag, { value: "Module" }));
function we(i, t, e) {
  const n = t || i.nodes.allNodes, s = (typeof i.isDerivedNode == "function" ? n.filter((r) => !i.isDerivedNode(r)) : n).map(
    (r) => Ei(r)
  );
  return e && s.forEach((r, a) => {
    r.options._presentationIndex = a;
  }), {
    options: Ma(i.options),
    nodes: s,
    shareId: i.options.shareId || ""
  };
}
async function xe(i, t, e = !1, n = !1, o = {}) {
  const s = typeof i == "string" ? JSON.parse(i) : i, r = e ? null : t.takeInlineDraft?.() ?? null;
  t.beginRemoteApply?.();
  let a = !1;
  try {
    const l = Ta(s, t, e, n, o);
    await (t.holdUntilLoaded?.(l) ?? l), a = !0;
  } finally {
    if (t.endRemoteApply?.(), !a && !e)
      try {
        t.notifyNotesReplaced?.();
      } catch {
      }
  }
  e || t.notifyNotesReplaced?.(), r && t.resumeInlineDraft?.(r);
}
async function Ta(i, t, e, n, { settle: o = !0, linesOnly: s = !1 } = {}) {
  if (i.options) {
    const a = i.options;
    Object.assign(t.options, a), !e && !("style" in i.options) && delete t.options.style, !e && !("styleOriginal" in i.options) && delete t.options.styleOriginal, !e && !("infographic" in i.options) && delete t.options.infographic, i.shareId && (t.options.shareId = i.shareId), t.applyContainerStyle?.();
  }
  if (!e) {
    t.nodes.clear();
    try {
      t.linesContainer?.clear?.();
    } catch {
    }
  }
  const r = /* @__PURE__ */ new Map();
  if (Array.isArray(i.nodes)) {
    for (const l of i.nodes) {
      const c = _i(l.options), h = t.nodes.one(c.id);
      if (h && s)
        r.set(c.id, h);
      else if (h)
        Object.assign(h.options, c), c.x !== void 0 && c.y !== void 0 && h.position(c.x, c.y), r.set(c.id, h);
      else {
        const d = t.addNode(c);
        d && r.set(d.id, d);
      }
    }
    const a = [];
    for (const l of r.values())
      l.ready && a.push(l.ready);
    a.length > 0 && await Promise.all(a);
    for (const l of i.nodes) {
      const c = l.options.id || l.options.xPos !== void 0 ? rt(l.options).id : l.options.id;
      if (!c) continue;
      const h = r.get(c) || t.nodes.one(c);
      if (!h) continue;
      const d = l.relationships?.associations;
      if (!(!Array.isArray(d) || d.length === 0))
        for (const u of d) {
          const f = vn(u);
          if (f.targetPoint && h?.relationships) {
            h.relationships.addFloatingAssociation(
              f.targetPoint,
              f
            );
            continue;
          }
          const p = r.get(f.childId) || t.nodes.one(f.childId);
          if (p && h)
            if (h.relationships)
              h.relationships.addAssociation(p, f);
            else
              try {
                h.connector.isEnabled() || h.connector.enable(), h.connector.connectTo(p, {
                  lineColor: f.lineColor,
                  lineWidth: f.lineWidth
                });
              } catch (m) {
                console.warn(
                  "SERIALIZATION_DEBUG: Failed to create connection",
                  f.parentId,
                  "->",
                  f.childId,
                  m
                );
              }
        }
    }
  }
  if (o && (t.keepFramesBehind?.(), t.keepLinesUnderNotes?.()), !n && t.panZoom) {
    const a = () => {
      const c = t.nodes?.allNodes ?? [];
      if (!c.length) return null;
      let h = 1 / 0, d = -1 / 0;
      for (const u of c) {
        const f = u.options.x ?? 0, p = u.options.width ?? 100;
        h = Math.min(h, f), d = Math.max(d, f + p);
      }
      return (h + d) / 2;
    }, l = (c) => {
      if (t._destroyed) return;
      const h = t.element?.getBoundingClientRect?.(), d = !!h && h.width > 1 && h.height > 1, u = a();
      if (d && u !== null) {
        try {
          t.fitToContent();
        } catch {
        }
        const f = t.canvas?.viewbox?.();
        if (f && Math.abs(f.x + f.width / 2 - u) < f.width / 2) {
          typeof requestAnimationFrame < "u" && requestAnimationFrame(() => {
            try {
              t.fitToContent();
            } catch {
            }
          });
          return;
        }
      }
      c < 60 && setTimeout(() => l(c + 1), 50);
    };
    l(0);
  }
}
function Ei(i) {
  const t = z(i.options);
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
        ...n.associations.filter((r) => !s(r.childId)).map((r) => wn(r))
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
  return rt(i);
}
function Ma(i) {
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
    "infographic",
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
    "collabBaseline"
  ];
  for (const n of e)
    i[n] !== void 0 && (t[n] = i[n]);
  return i.viewPort && (t.viewPort = { ...i.viewPort }), i.containerStyle && (t.containerStyle = { ...i.containerStyle }), t;
}
function ki(i) {
  return we(i);
}
const Ra = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  deserialize: xe,
  deserializeNodeOptions: _i,
  serialize: we,
  serializeNode: Ei,
  snapshot: ki
}, Symbol.toStringTag, { value: "Module" })), Na = /* @__PURE__ */ new Set(["collabBaseline", "viewPort"]), Qe = (i, t) => i === t || JSON.stringify(i) === JSON.stringify(t), ne = (i) => i?.options?.id, ce = (i) => i.relationships?.associations ?? [];
function Ft(i) {
  return i.id != null && i.id !== "" ? String(i.id) : `${i.parentId}->${i.childId}`;
}
function no(i, t, e) {
  const n = {}, o = [];
  for (const s of Object.keys(t))
    e?.has(s) || (!(s in i) || !Qe(i[s], t[s])) && (n[s] = t[s]);
  for (const s of Object.keys(i))
    e?.has(s) || s in t || o.push(s);
  return { set: n, unset: o };
}
const oo = (i) => Object.keys(i.set).length === 0 && i.unset.length === 0;
function io(i) {
  const t = /* @__PURE__ */ new Map();
  for (const e of i ?? []) {
    const n = ne(e);
    n != null && t.set(n, e);
  }
  return t;
}
function Kt(i, t) {
  const e = no(i?.options ?? {}, t?.options ?? {}, Na), n = io(i?.nodes ?? []), o = io(t?.nodes ?? []), s = [], r = [], a = [];
  for (const [l, c] of o) {
    const h = n.get(l);
    if (!h) {
      s.push(c);
      continue;
    }
    if (Qe(h, c)) continue;
    const d = no(h.options ?? {}, c.options ?? {}), u = new Map(ce(h).map((m) => [Ft(m), m])), f = new Map(ce(c).map((m) => [Ft(m), m])), p = { set: [], removed: [] };
    for (const [m, y] of f) Qe(u.get(m), y) || p.set.push(y);
    for (const m of u.keys()) f.has(m) || p.removed.push(m);
    oo(d) && p.set.length === 0 && p.removed.length === 0 || a.push({ id: l, ...d, links: p });
  }
  for (const l of n.keys()) o.has(l) || r.push(l);
  return oo(e) && s.length === 0 && r.length === 0 && a.length === 0 ? null : { options: e, added: s, removed: r, changed: a };
}
function Oa(i, t) {
  const e = { ...i.options ?? {} };
  for (const [c, h] of Object.entries(t.options.set)) e[c] = h;
  for (const c of t.options.unset) delete e[c];
  const n = new Set(t.removed), o = new Map(t.changed.map((c) => [c.id, c])), s = new Map(t.added.map((c) => [ne(c), c])), r = [];
  for (const c of i.nodes ?? []) {
    const h = ne(c);
    if (h != null && n.has(h)) continue;
    if (h != null && s.has(h)) {
      r.push(s.get(h)), s.delete(h);
      continue;
    }
    const d = h != null ? o.get(h) : void 0;
    let u = c;
    if (d) {
      const f = { ...c.options ?? {} };
      for (const [m, y] of Object.entries(d.set)) f[m] = y;
      for (const m of d.unset) delete f[m];
      let p = ce(c);
      if (d.links.set.length || d.links.removed.length) {
        const m = new Set(d.links.removed), y = new Map(d.links.set.map((g) => [Ft(g), g]));
        p = p.filter((g) => !m.has(Ft(g))).map((g) => {
          const b = Ft(g), w = y.get(b);
          return w ? (y.delete(b), w) : g;
        }), p.push(...y.values());
      }
      u = { ...c, options: f, relationships: { ...c.relationships ?? {}, associations: p } };
    }
    r.push(u);
  }
  r.push(...s.values());
  const a = new Set(r.map(ne)), l = r.map((c) => {
    const h = ce(c), d = h.filter((u) => u.targetPoint || u.childId == null || a.has(u.childId));
    return d.length === h.length ? c : { ...c, relationships: { ...c.relationships, associations: d } };
  });
  return { ...i, options: e, nodes: l };
}
const qt = "Someone else changed that since, so there was nothing of yours to take back there.";
class Z {
  constructor(t, e = {}) {
    this.undoStack = [], this.redoStack = [], this.undoHost = [], this.redoHost = [], this.debounceTimer = null, this.isRestoring = !1, this.restoreQueue = Promise.resolve(), this.pendingRestores = 0, this.gestureRecordDue = !1, this.undoSteps = [], this.redoSteps = [], this.undoTouched = [], this.redoTouched = [], this.gestureDepth = 0, this.gestureChanged = !1, this.listeners = /* @__PURE__ */ new Set(), this.lastState = "", this.carried = /* @__PURE__ */ new WeakMap(), this.slate = t, this.options = {
      enabled: !0,
      maxHistory: 50,
      debounceMs: 500,
      ...e
    };
  }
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
  forceSnapshot() {
    !this.options.enabled || this.isRestoring || (this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = null), this.gestureRecordDue = !1, this.gestureChanged = !1, this.takeSnapshot());
  }
  hasPending() {
    return !!(this.debounceTimer || this.gestureRecordDue || this.gestureChanged);
  }
  flushPending() {
    this.hasPending() && this.forceSnapshot();
  }
  beginGesture() {
    this.options.enabled && (this.gestureDepth === 0 && this.debounceTimer && this.forceSnapshot(), this.gestureDepth += 1);
  }
  inGesture() {
    return this.gestureDepth > 0;
  }
  endGesture() {
    this.gestureDepth !== 0 && (this.gestureDepth -= 1, !(this.gestureDepth > 0 || !this.gestureChanged) && (this.gestureChanged = !1, this.gestureRecordDue = !0, queueMicrotask(() => {
      this.gestureRecordDue && (this.gestureRecordDue = !1, !(!this.slate || this.isRestoring) && this.takeSnapshot());
    })));
  }
  recordHostStep(t) {
    !this.options.enabled || !this.slate || !t || typeof t.undo != "function" || typeof t.redo != "function" || (this.flushPending(), this.takeSnapshot(t));
  }
  state() {
    const t = this.undoSteps[this.undoStack.length - 1], e = this.redoSteps[this.redoStack.length - 1];
    return {
      canUndo: this.canUndo(),
      canRedo: this.canRedo(),
      undoLabel: this.canUndo() ? t?.label ?? null : null,
      redoLabel: this.canRedo() ? e?.label ?? null : null
    };
  }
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
  refreshHostState() {
    !this.options.enabled || !this.slate || !this.undoStack.length || (this.undoHost[this.undoStack.length - 1] = this.hostState());
  }
  sameAsBefore(t) {
    if (t < 1) return !1;
    try {
      if (Kt(this.undoStack[t - 1], this.undoStack[t]) !== null) return !1;
    } catch {
      return !1;
    }
    return Z.sameHost(this.undoHost[t - 1], this.undoHost[t]);
  }
  redoChangesNothing() {
    const t = this.redoStack[this.redoStack.length - 1], e = this.undoStack[this.undoStack.length - 1];
    if (!t || !e) return !1;
    try {
      if (Kt(e, t) !== null) return !1;
    } catch {
      return !1;
    }
    return Z.sameHost(this.undoHost[this.undoStack.length - 1], this.redoHost[this.redoStack.length - 1]);
  }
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
    return t && this.notify({ action: "undo", done: !1, skipped: t, message: qt }), !1;
  }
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
    return t && this.notify({ action: "redo", done: !1, skipped: t, message: qt }), !1;
  }
  beforeRemote() {
    if (!this.options.enabled || !this.slate) return null;
    try {
      return Z.capture(this.slate);
    } catch {
      return null;
    }
  }
  absorbRemote(t) {
    if (!this.options.enabled || !this.slate) return;
    let e;
    try {
      e = Z.capture(this.slate);
    } catch {
      return;
    }
    if (t && typeof t == "object") {
      const n = Kt(t, e);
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
    const s = Z.noteIds(t), r = (e.nodes ?? []).filter((c) => o.has(c?.options?.id) && !s.has(c.options.id)), a = Oa(r.length ? { ...t, nodes: [...t.nodes ?? [], ...JSON.parse(JSON.stringify(r))] } : t, n), l = /* @__PURE__ */ new Set([...this.carried.get(t) ?? [], ...r.map((c) => c.options.id)]);
    return l.size && this.carried.set(a, l), a;
  }
  leavesTheirs(t, e) {
    const n = e ? this.carried.get(e) : void 0;
    if (!n) return !1;
    const o = t && this.carried.get(t) || /* @__PURE__ */ new Set();
    return [...n].some((s) => !o.has(s));
  }
  canUndo() {
    return this.undoStack.length > 1;
  }
  canRedo() {
    return this.redoStack.length > 0;
  }
  clear() {
    this.undoStack = [], this.redoStack = [], this.undoHost = [], this.redoHost = [], this.undoSteps = [], this.redoSteps = [], this.undoTouched = [], this.redoTouched = [], this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = null), this.gestureRecordDue = !1, this.gestureChanged = !1, this.notify();
  }
  destroy() {
    this.clear(), this.listeners.clear(), this.isRestoring = !1, this.gestureDepth = 0, this.slate = null;
  }
  takeSnapshot(t = null) {
    let e;
    try {
      e = Z.capture(this.slate);
    } catch {
      return;
    }
    this.redoStack = [], this.redoHost = [], this.redoSteps = [], this.redoTouched = [], this.undoStack.push(e), this.undoHost.push(this.hostState()), this.undoSteps.push(t), this.undoTouched.push(!1), this.undoStack.length > this.options.maxHistory && (this.undoStack.shift(), this.undoHost.shift(), this.undoSteps.shift(), this.undoTouched.shift(), this.undoSteps[0] = null), this.notify();
  }
  static capture(t) {
    return JSON.parse(JSON.stringify(we(t)));
  }
  hostState() {
    try {
      return this.slate?.undoHostState?.() ?? null;
    } catch {
      return null;
    }
  }
  static noteIds(t) {
    return new Set((t?.nodes ?? []).map((e) => e?.options?.id).filter((e) => typeof e == "string"));
  }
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
      message: s || r ? qt : null
    };
    this.restoreQueue = this.restoreQueue.then(async () => {
      await this.slate.collab?.whenApplied?.();
      let l = null;
      try {
        l = Z.capture(this.slate);
      } catch {
        l = null;
      }
      let c = !0;
      if (o && l)
        try {
          c = Kt(l, t) !== null;
        } catch {
          c = !0;
        }
      if (c) {
        await xe(JSON.stringify(t), this.slate, !1, !0), this.slate.viewCull?.refresh?.();
        const h = Z.noteIds(l), d = Z.noteIds(t);
        this.slate.restoreUndoHostState?.(n, {
          added: [...d].filter((f) => !h.has(f)),
          removed: [...h].filter((f) => !d.has(f))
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
        } catch (f) {
          console.warn("UNDOREDO_DEBUG: host step failed", f), h = { ok: !1, message: null };
        }
        const d = h === void 0 || h === !0 || typeof h == "object" && h !== null && h.ok !== !1, u = typeof h == "object" && h !== null && typeof h.message == "string" ? h.message : null;
        d ? u && (a = { ...a, message: u }) : (this.dropStep(o, e), a = { action: e, done: c, skipped: s, message: u ?? (s ? qt : null) });
      }
    }).catch(
      (l) => console.error("UNDOREDO_DEBUG: Restore failed", l)
    ).finally(() => {
      this.pendingRestores -= 1, this.pendingRestores === 0 && (this.isRestoring = !1), this.notify(a);
    });
  }
  whenRestored() {
    return this.restoreQueue.then(() => {
    });
  }
}
function at(i = 10) {
  const t = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let e = "";
  for (let n = 0; n < i; n++)
    e += t.charAt(Math.floor(Math.random() * t.length));
  return e;
}
function Se(i) {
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
function Pa(i, t = "normal 10pt Arial") {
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
    const f = s * c;
    u.font = `${o} ${f}pt ${r}`, l.push(u.measureText(d));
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
function xn(i, t) {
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
function Ia(i) {
  return i?.path ? be(i.path) : { x: 0, y: 0, x2: 100, y2: 100, width: 100, height: 100, cx: 50, cy: 50 };
}
function Da(i, t) {
  return hn(i, t);
}
function La(i, t) {
  const e = String(i).split(/ /g), o = String(i).split("").length / t, s = [];
  let r = [], a = 0;
  return e.forEach((l) => {
    a += l.length, a < o || s.length === t - 1 ? r.push(l) : (s.push(r.join(" ")), a = l.length, r = [l]);
  }), r.length > 0 && s.push(r.join(" ")), s.join(`
`);
}
function za(i, t) {
  return Math.floor(Math.random() * (t - i + 1)) + i;
}
function Ga(i, t, e, n, o = !0) {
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
function Ba(i) {
  return i.replace(/[^a-zA-Z0-9\s-]/g, "").replace(/\s+/g, "-").toLowerCase();
}
function Fa(i) {
  return i instanceof HTMLElement || i instanceof SVGElement;
}
function Ha(i) {
  return typeof document > "u" ? null : document.getElementById(i);
}
function $a() {
  return typeof navigator > "u" ? !1 : /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
function Ua() {
  return typeof navigator > "u" ? !1 : /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}
function Wa(i) {
  i && (i.preventDefault(), i.stopPropagation());
}
function Ya(i, t) {
  const e = [];
  for (let n = 0; n < i.length; n += t)
    e.push(i.slice(n, n + t));
  return e;
}
const Za = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  _transformPath: Da,
  chunk: Ya,
  contrastRatio: xn,
  createMultiLineText: La,
  el: Ha,
  getBBox: Ia,
  getTextWidth: Pa,
  guid: at,
  isElement: Fa,
  isMobile: Ua,
  isSafari: $a,
  obtainProportionateWidthAndHeightForResizing: Ga,
  randomInt: za,
  safeForUrls: Ba,
  stopEvent: Wa,
  whiteOrBlack: Se
}, Symbol.toStringTag, { value: "Module" })), ja = ["text/uri-list", "text/plain"], Oe = /* @__PURE__ */ new Set();
let Pt = null;
function so(i) {
  if (!i) return null;
  const t = String(i).split(/\r?\n/).map((e) => e.trim()).filter((e) => e && !e.startsWith("#"));
  return t.length !== 1 ? null : Vo(t[0]) ? t[0] : null;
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
  enable() {
    if (this.options.enabled = !0, this.onPaste || typeof document > "u") return;
    this.onPaste = (e) => this.handlePaste(e), this.onDragOver = (e) => this.handleDragOver(e), this.onDrop = (e) => this.handleDrop(e), this.onPress = () => {
      Pt = this;
    }, document.addEventListener("paste", this.onPaste);
    const t = this.slate?.element;
    t?.addEventListener("dragover", this.onDragOver), t?.addEventListener("drop", this.onDrop), t?.addEventListener("pointerdown", this.onPress, !0), Oe.add(this);
  }
  disable() {
    this.options.enabled = !1, this.onPaste && document.removeEventListener("paste", this.onPaste);
    const t = this.slate?.element;
    this.onDragOver && t?.removeEventListener("dragover", this.onDragOver), this.onDrop && t?.removeEventListener("drop", this.onDrop), this.onPress && t?.removeEventListener("pointerdown", this.onPress, !0), this.onPaste = this.onDragOver = this.onDrop = null, this.onPress = null, Oe.delete(this), Pt === this && (Pt = null);
  }
  destroy() {
    this.disable(), this.slate = null;
  }
  add(t, e, n = "call") {
    const o = Vo(t);
    if (!o || !this.canAdd()) return !1;
    const s = e ?? this.viewCentre(), r = { url: t, media: o, x: Math.round(s.x), y: Math.round(s.y), via: n }, a = this.slate.options?.events?.onMediaRequested;
    if (typeof a == "function")
      return a(r), !0;
    const l = Js(o.provider), c = {
      id: at(),
      x: r.x - l.width / 2,
      y: r.y - l.height / 2,
      width: l.width,
      height: l.height
    };
    Qs(c, o);
    const h = this.slate.addNode(c);
    try {
      this.slate.selectNodes?.([h], !1);
    } catch {
    }
    return !0;
  }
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
  ownsPaste(t) {
    const e = t;
    return !e || !this.slate?.element || e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable || e.closest?.('[role="dialog"], [aria-modal="true"]') ? !1 : this.slate.element.contains(e) ? !0 : e !== document.body && e !== document.documentElement ? !1 : Pt ? Pt === this : Oe.size === 1;
  }
  handlePaste(t) {
    if (!this.options.enabled || t.defaultPrevented || !this.ownsPaste(t.target) || this.slate.nodes?.allNodes?.some((n) => n?.editor?.isInlineEditing?.())) return;
    const e = so(t.clipboardData?.getData("text/plain"));
    e && this.add(e, void 0, "paste") && t.preventDefault();
  }
  dropped(t) {
    const e = t.dataTransfer;
    if (!e) return null;
    for (const n of ja) {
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
  enable() {
    this.boundContext || (this.boundContext = (t) => this.onContextMenu(t), document.addEventListener("contextmenu", this.boundContext, !0));
  }
  disable() {
    this.boundContext && (document.removeEventListener("contextmenu", this.boundContext, !0), this.boundContext = null), this.close();
  }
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
  deleteTargets() {
    if (!(this.slate.isReadOnly?.() || this.slate.isCommentOnly?.())) {
      for (const t of [...this.targetNodes]) this.slate.mayDelete?.(t) !== !1 && this.slate.removeNode?.(t.id);
      this.slate.clearSelection?.();
    }
  }
  duplicate(t) {
    this.targetNodes = [...t], this.duplicateTargets();
  }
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
      r.id = at(), r.x = (r.x || 0) + 20, r.y = (r.y || 0) + 20, delete r.parentArrowForChildren, delete r.noChildArrowForChildren, delete r.associations;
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
const Ut = class Ut {
  constructor(t, e = {}) {
    this.boundHandler = null, this.clipboard = [], this.clipboardEdges = [], this.pasteCount = 0, this.nudgeFrom = null, this.nudgeTimer = null, this.slate = t, this.options = {
      enabled: !0,
      nudgeDistance: 5,
      ...e
    };
  }
  bindGlobal() {
    this.boundHandler || (this.boundHandler = (t) => this.handleKeyDown(t), document.addEventListener("keydown", this.boundHandler), M("KEYBOARD_DEBUG: Global bindings active"));
  }
  unbindGlobal() {
    this.boundHandler && (document.removeEventListener("keydown", this.boundHandler), this.boundHandler = null, M("KEYBOARD_DEBUG: Global bindings removed"));
  }
  enable() {
    this.options.enabled = !0;
  }
  disable() {
    this.options.enabled = !1;
  }
  handleKeyDown(t) {
    if (!this.options.enabled) return;
    const e = t.target;
    if (e.tagName === "INPUT" || e.tagName === "TEXTAREA" || e.isContentEditable)
      return;
    const n = Ut.isTypingKey(t), o = t.ctrlKey || t.metaKey;
    if (!(e instanceof Element && e !== document.body && e !== document.documentElement && !this.slate.element.contains(e) && (!o || e.closest(Ut.MODAL_SURFACES))) && !this.offerKeyToPolicy(t) && !(n && t.key !== "?" && this.typeIntoSelected(t))) {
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
  caps(t) {
    return this.slate.capabilitiesOf?.(t) ?? {};
  }
  governed(t) {
    return !!this.slate.governanceOf?.(t);
  }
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
  copySelected(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter(
      (n) => this.caps(n).canDuplicate !== !1
    );
    e.length !== 0 && (t.preventDefault(), this.clipboard = e.map((n) => this.snapshotNode(n)), this.clipboardEdges = this.internalEdges(e), this.pasteCount = 0, this.slate.announce?.(`Copied ${this.clipboard.length} node(s)`));
  }
  pasteClipboard(t) {
    this.clipboard.length !== 0 && (t.preventDefault(), this.pasteCount++, this.createCopies(this.clipboard, 20 * this.pasteCount, this.clipboardEdges));
  }
  bringToFront(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter((n) => !this.governed(n));
    if (e.length !== 0) {
      t.preventDefault();
      for (const n of e) n.toFront?.();
    }
  }
  sendToBack(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter((n) => !this.governed(n));
    if (e.length !== 0) {
      t.preventDefault();
      for (const n of e) n.toBack?.();
    }
  }
  duplicateSelected(t) {
    const e = (this.slate.getSelectedNodes?.() || []).filter(
      (o) => this.caps(o).canDuplicate !== !1
    );
    if (e.length === 0) return;
    t.preventDefault();
    const n = e.map((o) => this.snapshotNode(o));
    this.createCopies(n, 20, this.internalEdges(e));
  }
  createCopies(t, e, n = []) {
    if (this.slate.isReadOnly?.() || this.slate.isCommentOnly?.()) return;
    const o = [], s = /* @__PURE__ */ new Map();
    for (const r of t) {
      const a = { ...r }, l = a.__srcId;
      delete a.__srcId, a.id = at(), a.x = (a.x || 0) + e, a.y = (a.y || 0) + e;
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
        nodeOptions: s.map((l) => z(l.options))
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
  static isTypingKey(t) {
    return t.ctrlKey || t.metaKey || t.altKey || t.isComposing ? !1 : typeof t.key == "string" && Array.from(t.key).length === 1;
  }
  typeIntoSelected(t) {
    if (t.defaultPrevented) return !1;
    const e = this.slate.getSelectedNodes?.() ?? this.slate.selectedNodes ?? [];
    if (e.length !== 1) return !1;
    const n = e[0];
    if (!n?.canEditTextInline?.() || n.editor?.isInlineEditing?.()) return !1;
    const o = t.target, s = n.svgGroup?.node, r = !!s && s.contains(o), a = o === document.body || o === document.documentElement || o === this.slate.element || o === this.slate.canvas?.node;
    return !r && !a || t.key === " " && !a ? !1 : (t.preventDefault(), n.editor.startInline({ caret: "end", insert: t.key, heldKey: t.key }) === !0);
  }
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
Ut.MODAL_SURFACES = '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [aria-modal="true"]';
let he = Ut;
class Ri {
  constructor(t) {
    this.steps = [], this.currentStep = -1, this.isActive = !1, this.zoomLevel = 1.5, this._animRaf = null, this.slate = t;
  }
  stops() {
    const t = this.slate.nodes?.allNodes || [];
    return typeof this.slate.capabilitiesOf != "function" ? [...t] : t.filter((e) => this.slate.capabilitiesOf(e).canSelect !== !1);
  }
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
  extractPresentationLayout(t = {}) {
    const e = this.stops().filter((m) => !m.options?.isCategory);
    let n = 1 / 0, o = 1 / 0, s = -1 / 0, r = -1 / 0;
    e.forEach((m) => {
      const y = m.options || {};
      n = Math.min(n, y.x || 0), o = Math.min(o, y.y || 0), s = Math.max(s, (y.x || 0) + (y.width || 0)), r = Math.max(r, (y.y || 0) + (y.height || 0));
    }), isFinite(n) || (n = 0, o = 0, s = 0, r = 0);
    const a = t?.orientData, l = {
      left: Number.isFinite(a?.left) ? a.left : n,
      top: Number.isFinite(a?.top) ? a.top : o,
      width: s - n,
      height: r - o
    }, c = new Map(e.map((m) => [m.id, m])), h = (m) => (m.relationships?.associations || []).map((y) => y.childId).filter((y) => c.has(y)), d = new Set(e.flatMap(h)), u = /* @__PURE__ */ new Set(), f = (m) => {
      if (u.has(m.id)) return null;
      u.add(m.id);
      const y = m.options || {}, g = h(m).map((b) => c.get(b)).filter(Boolean);
      return {
        nodeId: m.id,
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
        numberOfChildrenNodes: g.length,
        childrenNodes: g.map(f).filter(Boolean)
      };
    }, p = e.filter((m) => !d.has(m.id)).map(f);
    for (const m of e)
      u.has(m.id) || p.push(f(m));
    return {
      presentationHeight: Math.ceil(l.height),
      presentationWidth: Math.ceil(l.width),
      nodes: p
    };
  }
  setStepOrder(t) {
    const e = new Set(this.stops().map((s) => s.id)), n = /* @__PURE__ */ new Set(), o = [];
    return (t || []).forEach((s) => {
      e.has(s) && !n.has(s) && (n.add(s), o.push(s));
    }), this.extractLayout().forEach((s) => {
      n.has(s.nodeId) || (n.add(s.nodeId), o.push(s.nodeId));
    }), this.steps = o.map((s, r) => ({ nodeId: s, index: r })), this.currentStep = -1, this.steps;
  }
  start(t = 450) {
    this.steps.length === 0 && this.extractLayout(), this.isActive = !0, this.currentStep = -1, this.next(t);
  }
  stop() {
    this.stopMedia(), this.isActive = !1, this.currentStep = -1, this._animRaf !== null && (cancelAnimationFrame(this._animRaf), this._animRaf = null);
  }
  stopMedia() {
    for (const t of this.slate.nodes?.allNodes ?? []) t?.media?.stop?.();
  }
  next(t = 450) {
    return this.currentStep >= this.steps.length - 1 ? !1 : (this.currentStep++, this.goToStep(this.currentStep, t), !0);
  }
  previous(t = 450) {
    return this.currentStep <= 0 ? !1 : (this.currentStep--, this.goToStep(this.currentStep, t), !0);
  }
  goToStep(t, e = 450) {
    if (t < 0 || t >= this.steps.length) return;
    this.stopMedia(), this.currentStep = t;
    const n = this.steps[t], o = this.slate.nodes.one(n.nodeId);
    if (o)
      try {
        const s = o.options, r = s.width || 0, a = s.height || 0, l = (s.x || 0) + r / 2, c = (s.y || 0) + a / 2, d = this.slate.canvas.viewbox(), u = this.slate.panZoom.getViewportSize(), f = (s.rotate?.rotationAngle || 0) * Math.PI / 180, p = Math.abs(Math.cos(f)), m = Math.abs(Math.sin(f)), y = Math.max(1, r * p + a * m), g = Math.max(1, a * p + r * m), b = Math.min(
          this.zoomLevel > 0 ? this.zoomLevel : 1,
          0.9 * u.w / y,
          0.9 * u.h / g
        ), w = u.w / b, x = u.h / b, v = { x: l - w / 2, y: c - x / 2, width: w, height: x };
        this.animateViewbox(
          { x: d.x, y: d.y, width: d.width, height: d.height },
          v,
          e
        );
      } catch {
      }
  }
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
  getCurrentStep() {
    return this.currentStep;
  }
  getTotalSteps() {
    return this.steps.length;
  }
  isPresenting() {
    return this.isActive;
  }
  destroy() {
    this.stop(), this.steps = [], this.currentStep = -1, this.slate = null;
  }
}
const $ = "http://www.w3.org/2000/svg", Pe = "http://www.w3.org/1999/xhtml", It = Object.freeze({
  overlay: "media-note-overlay",
  play: "media-note-play",
  player: "media-note-player",
  close: "media-note-close",
  open: "media-note-open"
}), Xa = "allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox", Va = "autoplay; encrypted-media; picture-in-picture; fullscreen", Jt = (i, t, e) => Math.max(t, Math.min(e, i)), ro = Object.freeze({ cap: 8e3, afterLoad: 2500 }), Ka = 3, qa = /* @__PURE__ */ new Set([1, 2, 0, 5]), ao = "https://www.youtube-nocookie.com", Ja = /^(?:https:\/\/|\/(?!\/))[^\s"'()\\]+$/;
function Qa(i) {
  const t = typeof document < "u" ? document.head : null;
  for (const e of er[i] || []) {
    if (!t || t.querySelector(`link[rel="preconnect"][href="${e}"]`)) continue;
    const n = document.createElement("link");
    n.rel = "preconnect", n.href = e, t.appendChild(n);
  }
}
function tl(i, t, e) {
  const n = Math.max(1, Math.floor(t / (e * 0.56)));
  return i.length <= n ? i : `${i.slice(0, Math.max(1, n - 1)).trimEnd()}…`;
}
class Ni {
  constructor(t) {
    this.enabled = !0, this.overlay = null, this.playButton = null, this.player = null, this.closeButton = null, this.openButton = null, this.waiting = null, this.node = t;
  }
  enable() {
    this.enabled = !0;
  }
  disable() {
    this.stop(), this.enabled = !1;
  }
  isEnabled() {
    return this.enabled;
  }
  updateOptions(t) {
    t ? this.node.options.media = { ...t } : delete this.node.options.media, this.render();
  }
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
  canPlay() {
    return this.enabled && this.node?.slate?.options?.mediaPlayback !== !1;
  }
  render() {
    this.removeOverlay();
    const t = this.get(), e = this.node?.svgGroup?.node;
    if (!t || !e) {
      this.player && this.stop();
      return;
    }
    const n = Number(this.node.options.width) || 0, o = Number(this.node.options.height) || 0;
    if (n <= 0 || o <= 0) return;
    const { x: s, y: r } = this.origin(), a = document.createElementNS($, "g");
    a.setAttribute("class", It.overlay), a.setAttribute("data-media-provider", t.provider);
    const l = Jt(o * 0.075, 9, 18), c = Math.round(l * 0.8 * 10) / 10, h = Jt(n * 0.03, 6, 14), d = Math.round(l * 1.35 + c * 1.35 + h), u = o >= 70 && n >= 90;
    if (u) {
      const v = document.createElementNS($, "rect");
      v.setAttribute("x", String(s)), v.setAttribute("y", String(r + o - d)), v.setAttribute("width", String(n)), v.setAttribute("height", String(d)), v.setAttribute("fill", "#000000"), v.setAttribute("fill-opacity", "0.58"), v.setAttribute("pointer-events", "none"), a.appendChild(v);
      const E = jt[t.provider] || "Video", S = Rt(t.provider), A = S ? t.author ? `${E} · ${t.author}` : E : `${E} · ${t.url.replace(/^https:\/\//, "")}`, T = Bn(t), _ = T ? `${A} · ${T}` : A, k = [
        [t.title || (S ? `${E} video` : E), l, "700", "1"],
        [_, c, "500", "0.82"]
      ];
      let O = r + o - d + h / 2 + l;
      for (const [P, I, C, R] of k) {
        const N = document.createElementNS($, "text");
        N.setAttribute("x", String(s + h)), N.setAttribute("y", String(Math.round(O * 10) / 10)), N.setAttribute("font-family", "Manrope, Arial, sans-serif"), N.setAttribute("font-size", String(I)), N.setAttribute("font-weight", C), N.setAttribute("fill", "#ffffff"), N.setAttribute("fill-opacity", R), N.setAttribute("pointer-events", "none"), N.textContent = tl(P, n - h * 2, I), a.appendChild(N), O += I * 1.35;
      }
    }
    const f = Jt(Math.min(n, o) * 0.16, 12, 36), p = s + n / 2, m = r + (u ? (o - d) / 2 : o / 2), y = this.canPlay(), g = document.createElementNS($, "g");
    if (g.setAttribute("class", It.play), y) {
      g.setAttribute("role", "button"), g.setAttribute("tabindex", "0");
      const v = Bn(t);
      g.setAttribute(
        "aria-label",
        Rt(t.provider) ? v ? `Play video: ${t.title || `${jt[t.provider]} video`}, ${v}` : `Play ${Nt(t)}` : `Open ${Nt(t)} here`
      ), g.setAttribute("style", "cursor:pointer");
    } else
      g.setAttribute("aria-hidden", "true"), g.setAttribute("pointer-events", "none");
    const b = document.createElementNS($, "circle");
    b.setAttribute("cx", String(p)), b.setAttribute("cy", String(m)), b.setAttribute("r", String(f)), b.setAttribute("fill", "#000000"), b.setAttribute("fill-opacity", "0.62"), b.setAttribute("stroke", "#ffffff"), b.setAttribute("stroke-width", String(Jt(f * 0.09, 1.5, 3))), g.appendChild(b);
    const w = document.createElementNS($, "path"), x = f * 0.42;
    w.setAttribute("d", `M ${p - x * 0.7} ${m - x} L ${p + x} ${m} L ${p - x * 0.7} ${m + x} Z`), w.setAttribute("fill", "#ffffff"), w.setAttribute("pointer-events", "none"), g.appendChild(w), a.appendChild(g), y && this.bindActivate(g, () => this.play()), e.appendChild(a), this.overlay = a, this.playButton = g, e.setAttribute("aria-label", Nt(t)), e.setAttribute("data-media-note", t.provider), this.player && (a.setAttribute("display", "none"), this.sizePlayer());
  }
  update() {
    this.hasMedia() && this.render();
  }
  play() {
    const t = this.get(), e = this.node?.svgGroup?.node;
    if (!this.canPlay() || !t || !e) return !1;
    if (this.player) return !0;
    const n = t.provider === "youtube", o = typeof location < "u" ? location.origin : void 0, s = tr(t, { play: !0, ...n && o ? { origin: o } : {} });
    if (!s) return !1;
    Qa(t.provider);
    const r = document.createElementNS($, "foreignObject");
    r.setAttribute("class", It.player);
    const a = document.createElementNS(Pe, "div"), l = typeof this.node.options.image == "string" && Ja.test(this.node.options.image) ? this.node.options.image : "";
    a.setAttribute(
      "style",
      `width:100%;height:100%;margin:0;padding:0;position:relative;overflow:hidden;background:#111418${l ? ` url("${l}") center/cover no-repeat` : ""}`
    );
    const c = document.createElementNS(Pe, "iframe");
    c.setAttribute("src", s), c.setAttribute("title", Nt(t)), c.setAttribute("sandbox", Xa), c.setAttribute("allow", Va), c.setAttribute("allowfullscreen", ""), c.setAttribute("referrerpolicy", "strict-origin-when-cross-origin"), c.setAttribute("style", "width:100%;height:100%;border:0;display:block;opacity:0;transition:opacity .2s"), a.appendChild(c);
    const h = this.spinner();
    a.appendChild(h), r.appendChild(a), e.appendChild(r), this.player = r;
    const d = document.createElementNS($, "g");
    d.setAttribute("class", It.close), d.setAttribute("role", "button"), d.setAttribute("tabindex", "0"), d.setAttribute("aria-label", Rt(t.provider) ? "Stop the video" : `Close ${jt[t.provider]}`), d.setAttribute("style", "cursor:pointer");
    const u = document.createElementNS($, "circle");
    u.setAttribute("r", "11"), u.setAttribute("fill", "#000000"), u.setAttribute("fill-opacity", "0.72"), u.setAttribute("stroke", "#ffffff"), u.setAttribute("stroke-width", "1.5"), d.appendChild(u);
    const f = document.createElementNS($, "path");
    return f.setAttribute("d", "M -4 -4 L 4 4 M 4 -4 L -4 4"), f.setAttribute("stroke", "#ffffff"), f.setAttribute("stroke-width", "2"), f.setAttribute("stroke-linecap", "round"), f.setAttribute("pointer-events", "none"), d.appendChild(f), e.appendChild(d), this.closeButton = d, this.bindActivate(d, () => this.stop()), Rt(t.provider) || this.addOpenButton(e, t), this.overlay && this.overlay.setAttribute("display", "none"), this.sizePlayer(), this.waitToShow(c, h, n), this.node.slate?.announce?.(`${Rt(t.provider) ? "Playing" : "Showing"} ${Nt(t)}`), !0;
  }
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
  isStarting() {
    return this.waiting !== null;
  }
  spinner() {
    const t = document.createElementNS(Pe, "div");
    t.setAttribute("class", "media-note-starting"), t.setAttribute("role", "status"), t.setAttribute("aria-label", "Starting the video"), t.setAttribute("style", "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none");
    const e = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    return t.innerHTML = '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#000" fill-opacity=".55"/><path d="M22 8a14 14 0 0 1 14 14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round">' + (e ? "" : '<animateTransform attributeName="transform" type="rotate" from="0 22 22" to="360 22 22" dur=".9s" repeatCount="indefinite"/>') + "</path></svg>", t;
  }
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
      const f = u?.info?.playerState;
      typeof f == "number" && (o = f, qa.has(f) && r());
    }, l = () => {
      if (!n) return r();
      try {
        t.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: this.node?.id ?? "media", channel: "widget" }), ao);
      } catch {
      }
      s = setTimeout(() => {
        o !== Ka && r();
      }, ro.afterLoad);
    }, c = setTimeout(r, ro.cap), h = () => {
      clearTimeout(c), s && clearTimeout(s), t.removeEventListener("load", l), n && typeof window < "u" && window.removeEventListener("message", a), e.remove(), this.waiting = null;
    };
    t.addEventListener("load", l), n && typeof window < "u" && window.addEventListener("message", a), this.waiting = h;
  }
  origin() {
    const t = this.node.backgroundRect, e = Number(t?.x?.()) || 0, n = Number(t?.y?.()) || 0;
    return { x: e, y: n };
  }
  sizePlayer() {
    if (!this.player) return;
    const t = Number(this.node.options.width) || 0, e = Number(this.node.options.height) || 0, { x: n, y: o } = this.origin();
    this.player.setAttribute("x", String(n)), this.player.setAttribute("y", String(o)), this.player.setAttribute("width", String(t)), this.player.setAttribute("height", String(e)), this.closeButton?.setAttribute("transform", `translate(${n + t - 15} ${o + 15})`), this.openButton?.setAttribute("transform", `translate(${n + t - 32} ${o + 4})`);
  }
  addOpenButton(t, e) {
    const o = `Open in ${jt[e.provider]}`, s = 96, r = document.createElementNS($, "g");
    r.setAttribute("class", It.open), r.setAttribute("role", "link"), r.setAttribute("tabindex", "0"), r.setAttribute("aria-label", `${o} (opens a new tab)`), r.setAttribute("style", "cursor:pointer");
    const a = document.createElementNS($, "rect");
    a.setAttribute("x", String(-s)), a.setAttribute("y", "0"), a.setAttribute("width", String(s)), a.setAttribute("height", "22"), a.setAttribute("rx", "11"), a.setAttribute("fill", "#000000"), a.setAttribute("fill-opacity", "0.72"), a.setAttribute("stroke", "#ffffff"), a.setAttribute("stroke-width", "1.5"), r.appendChild(a);
    const l = document.createElementNS($, "text");
    l.setAttribute("x", String(-s / 2)), l.setAttribute("y", "15"), l.setAttribute("text-anchor", "middle"), l.setAttribute("font-family", "Manrope, Arial, sans-serif"), l.setAttribute("font-size", "11"), l.setAttribute("font-weight", "600"), l.setAttribute("fill", "#ffffff"), l.setAttribute("pointer-events", "none"), l.textContent = `${o} ↗`, r.appendChild(l), t.appendChild(r), this.openButton = r, this.bindActivate(r, () => {
      const c = this.get()?.url;
      typeof c == "string" && /^https:\/\/gamma\.app\//.test(c) && window.open(c, "_blank", "noopener,noreferrer");
    });
  }
  removeOverlay() {
    this.overlay?.remove(), this.overlay = null, this.playButton = null;
  }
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
function Sn(i) {
  if (!i || typeof i != "object" || Array.isArray(i)) return !1;
  const t = i;
  if (!sr.includes(t.fit) || !rr.includes(t.align) || !Array.isArray(t.viewBox) || t.viewBox.length !== 4 || !t.viewBox.every((n) => typeof n == "number" && Number.isFinite(n)) || t.viewBox[2] <= 0 || t.viewBox[3] <= 0 || !t.tokens || typeof t.tokens != "object" || Array.isArray(t.tokens)) return !1;
  const e = Object.entries(t.tokens);
  return e.length > Fn.maxTokens ? !1 : e.every(([n, o]) => Fn.tokenName.test(n) && typeof o == "string" && Oi.test(o.trim()));
}
function el(i) {
  return i.fit === "none" ? "none" : `${i.align} ${i.fit}`;
}
const nl = (i) => String(i).replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64) || "note", ol = {
  "data-sb-token-fill": "fill",
  "data-sb-token-stroke": "stroke",
  "data-sb-token-stop": "stop-color"
};
function il(i, t, e) {
  const n = i.attrs.findIndex(([o]) => o === t);
  n === -1 ? i.attrs.push([t, e]) : i.attrs[n] = [t, e];
}
const sl = /* @__PURE__ */ new Set(["linearGradient", "radialGradient", "clipPath", "mask", "pattern", "filter", "title", "desc"]);
function Pi(i) {
  for (const t of i.children)
    "text" in t || (t.name === "defs" && (t.name = "g", t.children = t.children.filter((e) => !("text" in e) && sl.has(e.name))), Pi(t));
}
function Ii(i, t, e, n = "") {
  const o = nr(i);
  if (!o || !Sn(e)) return null;
  const s = `sbart-${n ? `${n}-` : ""}${nl(t)}-`, r = (l) => l.replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g, (c, h, d) => `url(#${s}${d})`), a = (l) => {
    l.attrs = l.attrs.map(([c, h]) => c === "id" ? [c, s + h] : c === "href" || c === "xlink:href" ? [c, h.startsWith("#") ? `#${s}${h.slice(1)}` : h] : [c, h.includes("url(") ? r(h) : h]);
    for (const [c, h] of Object.entries(ol)) {
      const d = l.attrs.find(([f]) => f === c)?.[1], u = d ? e.tokens[d] : void 0;
      typeof u == "string" && Oi.test(u.trim()) && il(l, h, u.trim());
    }
    for (const c of l.children) "text" in c || a(c);
  };
  return a(o), Pi(o), o.attrs = o.attrs.filter(([l]) => !["x", "y", "width", "height", "viewBox", "preserveAspectRatio"].includes(l)), o.attrs.push(
    ["x", "0"],
    ["y", "0"],
    ["width", "100%"],
    ["height", "100%"],
    ["viewBox", e.viewBox.join(" ")],
    ["preserveAspectRatio", el(e)]
  ), or(o);
}
function Di(i) {
  const t = i?.options?.artwork, e = i?.options?.svgContent;
  if (!i?.svgGroup || typeof e != "string" || !Sn(t)) return !1;
  const n = Ii(e, i.id, t, Mt(i.svgGroup));
  if (!n) return !1;
  const o = i.options.width || 100, s = i.options.height || 100, r = i.backgroundRect?.x?.() ?? 0, a = i.backgroundRect?.y?.() ?? 0, l = i.nestedSvg, c = i.svgGroup.nested().size(o, s).move(r, a);
  return c.attr("data-sb-artwork", ""), c.svg(n), l?.node?.parentNode && (l.node.parentNode.insertBefore(c.node, l.node), l.remove()), i.nestedSvg = c, !0;
}
function rl(i, t) {
  const e = typeof t.svgContent == "string" ? ir(t.svgContent) : null;
  if (!e?.ok || !Sn(t.artwork)) {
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
  Di(i);
}
const al = /* @__PURE__ */ new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui"]);
function ll(i) {
  return String(i || "").split(",")[0].trim().replace(/^['"]|['"]$/g, "");
}
function Ie(i, t, e) {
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
    const o = ll(Ie(e, "font-family", i));
    if (!o || al.has(o.toLowerCase())) continue;
    const s = ar(Ie(e, "font-weight", i) ?? void 0), r = Ie(e, "font-style", i) === "italic" ? "italic" : "normal", a = `${o.toLowerCase()}|${s}|${r}`;
    let l = t.get(a);
    l || t.set(a, l = { family: o, weight: s, style: r, characters: "", set: /* @__PURE__ */ new Set() });
    for (const c of Array.from(n)) l.set.add(c);
  }
  return Array.from(t.values()).map(({ set: e, ...n }) => ({ ...n, characters: Array.from(e).sort().join("") })).sort((e, n) => e.family.localeCompare(n.family) || e.weight - n.weight || e.style.localeCompare(n.style));
}
const gt = "http://www.w3.org/2000/svg", cl = ["data-sb-role", "data-sb-section", "data-sb-slot", "data-sb-accent"], hl = /* @__PURE__ */ new Set([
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
]), dl = /* @__PURE__ */ new Set(["width", "height", "cursor", "pointer-events", "user-select", "-webkit-user-select", "touch-action", "transition", "will-change", "outline"]), ul = /^[A-Za-z0-9 _.-]{1,80}$/, fl = /^[A-Za-z0-9+/]+={0,2}$/;
function pl(i, t, e) {
  const n = t.filter((c) => {
    const h = c && ul.test(String(c.family)) && Number.isInteger(c.weight) && c.weight >= 100 && c.weight <= 900 && (c.style === "normal" || c.style === "italic") && typeof c.woff2Base64 == "string" && fl.test(c.woff2Base64);
    return h || e.push(`A font to embed was left out: ${String(c?.family ?? "unnamed").slice(0, 80)} is not a usable woff2 face.`), h;
  }), o = de(i);
  for (const c of o)
    n.some((d) => d.family.toLowerCase() === c.family.toLowerCase() && d.weight === c.weight && d.style === c.style) || e.push(`The font ${c.family} ${c.weight}${c.style === "italic" ? " italic" : ""} is drawn but not embedded; viewers without it see a stand-in.`);
  if (!n.length) return;
  const s = n.map((c) => `@font-face{font-family:"${c.family}";font-weight:${c.weight};font-style:${c.style};src:url(data:font/woff2;base64,${c.woff2Base64}) format("woff2");}`).join(""), r = i.ownerDocument, a = r.createElementNS(gt, "defs"), l = r.createElementNS(gt, "style");
  l.textContent = s, a.appendChild(l), i.insertBefore(a, i.firstChild);
}
function ml(i, t) {
  const e = i.ownerDocument;
  i.querySelectorAll(":scope > title, :scope > desc").forEach((s) => s.remove());
  const n = e.createElementNS(gt, "title");
  n.setAttribute("id", "sb-a11y-title"), n.textContent = String(t.title ?? "");
  const o = e.createElementNS(gt, "desc");
  o.setAttribute("id", "sb-a11y-desc"), o.textContent = String(t.desc ?? ""), i.insertBefore(o, i.firstChild), i.insertBefore(n, i.firstChild), i.setAttribute("role", "img"), i.setAttribute("aria-labelledby", "sb-a11y-title sb-a11y-desc"), i.removeAttribute("aria-label"), t.lang && /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(t.lang) && i.setAttribute("lang", t.lang);
}
function gl(i, t) {
  const e = new Set(t ? cl : []);
  for (const n of [i, ...Array.from(i.querySelectorAll("*"))])
    for (const o of Array.from(n.attributes)) {
      const s = o.name;
      (s.startsWith("data-") && !e.has(s) || s.startsWith("svgjs:") || s === "xmlns:svgjs" || s === "tabindex" || s === "role" && n !== i && o.value === "button" || s === "aria-label" && n !== i && n.tagName.toLowerCase() === "g") && n.removeAttribute(s);
    }
}
const De = /url\(\s*(['"]?)(?!#)[^)]*\)/i;
function yl(i, t) {
  let e = 0, n = 0;
  for (const o of [i, ...Array.from(i.querySelectorAll("*"))]) {
    o.hasAttribute("mix-blend-mode") && (o.removeAttribute("mix-blend-mode"), e++);
    const s = o.style;
    s?.getPropertyValue?.("mix-blend-mode") && (s.removeProperty("mix-blend-mode"), e++);
    for (const r of Array.from(o.attributes))
      r.name === "style" || !De.test(r.value) || (o.removeAttribute(r.name), n++);
    if (s && De.test(o.getAttribute("style") || ""))
      for (const r of Array.from(s))
        De.test(s.getPropertyValue(r)) && (s.removeProperty(r), n++);
    o.getAttribute("style") === "" && o.removeAttribute("style");
  }
  e && t.push(`Blend modes were taken off ${e} element${e === 1 ? "" : "s"}; design tools and some viewers draw them differently.`), n && t.push(`${n} reference${n === 1 ? "" : "s"} to files outside the picture ${n === 1 ? "was" : "were"} left out.`);
}
function bl(i, t) {
  const e = Array.from(i.querySelectorAll("foreignObject"));
  e.length && (e.forEach((n) => n.remove()), t.push(`${e.length} embedded web page part${e.length === 1 ? " was" : "s were"} left out (foreignObject).`));
}
function vl(i, t) {
  const e = Array.from(i.querySelectorAll("image")).filter((n) => {
    const o = n.getAttribute("href") || n.getAttribute("xlink:href") || "";
    return o && !/^data:/i.test(o);
  });
  e.length && t.push(`${e.length} picture${e.length === 1 ? " is" : "s are"} linked, not embedded; export with inlineImages to carry ${e.length === 1 ? "it" : "them"} in the file.`);
}
function wl(i, t) {
  const e = /* @__PURE__ */ new Set(), n = Array.from(i.querySelectorAll("style"));
  n.some((o) => (o.textContent || "").trim()) && t.push("Style sheets were left out: design tools read presentation attributes only."), n.forEach((o) => o.remove());
  for (const o of [i, ...Array.from(i.querySelectorAll("*"))]) {
    o.removeAttribute("class");
    const s = o.getAttribute("style");
    if (s === null) continue;
    const r = o.style, a = r && r.length ? Array.from(r).map((l) => [l, r.getPropertyValue(l)]) : s.split(";").map((l) => l.split(":")).filter((l) => l.length >= 2).map(([l, ...c]) => [l.trim().toLowerCase(), c.join(":").trim()]);
    o.removeAttribute("style");
    for (const [l, c] of a)
      c && (hl.has(l) ? o.setAttribute(l, c) : dl.has(l) || e.add(l));
  }
  e.has("font-variant-numeric") && (e.delete("font-variant-numeric"), t.push("Tabular figures are left to the font in design tools (font-variant-numeric is CSS).")), e.size && t.push(`CSS with no attribute form was left out: ${Array.from(e).sort().join(", ")}.`);
}
const Li = (i) => /url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/.exec(i || "")?.[1] ?? null, tn = "rect,circle,ellipse,path,polygon,polyline,line,svg";
function zi(i, t) {
  const e = i.cloneNode(!0);
  for (const n of [e, ...Array.from(e.querySelectorAll("*"))]) {
    n.removeAttribute("id"), n.removeAttribute("filter");
    for (const o of ["marker-start", "marker-mid", "marker-end"]) n.removeAttribute(o);
    if (n.matches?.(tn) && n.tagName.toLowerCase() !== "svg") for (const [o, s] of Object.entries(t)) n.setAttribute(o, s);
  }
  return e.querySelectorAll("text").forEach((n) => n.remove()), e;
}
function lo(i, t, e) {
  const n = i.ownerDocument;
  for (const o of t) {
    const s = n.createElementNS(gt, "g");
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
function xl(i, t, e) {
  let n = 0, o = 0;
  for (const s of Array.from(t.querySelectorAll("[filter]"))) {
    const r = Li(s.getAttribute("filter")), a = r ? Array.from(t.querySelectorAll("filter")).find((f) => f.getAttribute("id") === r) ?? null : null;
    if (s.removeAttribute("filter"), a?.querySelector("feTurbulence")) {
      s.remove(), n++;
      continue;
    }
    const l = s.closest("[data-node-id]"), c = l ? i?.nodes?.one?.(l.getAttribute("data-node-id"))?.options : null, h = s.matches(tn) ? s : s.querySelector(tn);
    if (!h?.parentNode) continue;
    let d = !1;
    if (c?.glow && typeof c.glow.color == "string") {
      const f = Math.max(1, Math.min(60, Number(c.glow.radius) || 8)), p = Math.max(0, Math.min(1, Number(c.glow.opacity) || 0.5));
      h.parentNode.insertBefore(zi(h, { fill: c.glow.color, "fill-opacity": String(p * 0.35), stroke: c.glow.color, "stroke-width": String(f), "stroke-opacity": String(p * 0.5), "stroke-linejoin": "round" }), h), d = !0;
    }
    const u = c?.elevation;
    if (u && Gt[u]?.length && (lo(h, Gt[u], typeof c.shadowColor == "string" ? c.shadowColor : "#0b1220"), d = !0), !d && a?.querySelector("feDropShadow, feOffset")) {
      const f = a.querySelector("feDropShadow")?.getAttribute("flood-color") || "#000000";
      lo(h, Gt.e2, f), d = !0;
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
    const p = t[e++], m = p === void 0 || /[A-Za-z]/.test(p) ? NaN : Number(p);
    return Number.isFinite(m) || (h = !0), m;
  }, u = (p, m) => {
    const y = o, g = [...p, m].find((w) => !ho(w, y)), b = [y, ...p].reverse().find((w) => !ho(w, m));
    !a && g && (a = g), b && (l = m, c = b), o = m;
  };
  let f = null;
  for (; e < t.length; ) {
    if (/[A-Za-z]/.test(t[e])) n = t[e++];
    else if (!n) return null;
    const p = n === n.toLowerCase(), m = (y, g) => p ? { x: o.x + y, y: o.y + g } : { x: y, y: g };
    switch (n.toUpperCase()) {
      case "M": {
        o = m(d(), d()), s = o, r || (r = o), n = p ? "l" : "L", f = null;
        break;
      }
      case "L":
        u([], m(d(), d())), f = null;
        break;
      case "H": {
        const y = d();
        u([], { x: p ? o.x + y : y, y: o.y }), f = null;
        break;
      }
      case "V": {
        const y = d();
        u([], { x: o.x, y: p ? o.y + y : y }), f = null;
        break;
      }
      case "C": {
        const y = m(d(), d()), g = m(d(), d()), b = m(d(), d());
        u([y, g], b), f = g;
        break;
      }
      case "S": {
        const y = f ? { x: 2 * o.x - f.x, y: 2 * o.y - f.y } : o, g = m(d(), d()), b = m(d(), d());
        u([y, g], b), f = g;
        break;
      }
      case "Q": {
        const y = m(d(), d()), g = m(d(), d());
        u([y], g), f = y;
        break;
      }
      case "T": {
        const y = f ? { x: 2 * o.x - f.x, y: 2 * o.y - f.y } : o;
        u([y], m(d(), d())), f = y;
        break;
      }
      case "A": {
        e += 5, u([], m(d(), d())), f = null;
        break;
      }
      case "Z":
        u([], s), f = null;
        break;
      default:
        return null;
    }
    if (h) return null;
  }
  return !r || !a || !l || !c ? null : { start: r, startAngle: co(r, a), end: l, endAngle: co(c, l) };
}
function Sl(i) {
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
function Al(i, t, e, n) {
  const o = i.ownerDocument, s = (x, v) => {
    const E = Number(i.getAttribute(x));
    return Number.isFinite(E) ? E : v;
  }, r = s("markerWidth", 3), a = s("markerHeight", 3), l = (i.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number), c = l.length === 4 && l.every(Number.isFinite) && l[2] > 0 && l[3] > 0, [h, d, u, f] = c ? l : [0, 0, r, a], p = Math.min(r / u, a / f), m = { x: (r - u * p) / 2, y: (a - f * p) / 2 }, y = { x: (s("refX", 0) - h) * p + m.x, y: (s("refY", 0) - d) * p + m.y }, g = i.getAttribute("markerUnits") === "userSpaceOnUse" ? 1 : n, b = (x) => Math.round(x * 1e3) / 1e3, w = o.createElementNS(gt, "g");
  w.setAttribute(
    "transform",
    `translate(${b(t.x)} ${b(t.y)}) rotate(${b(e)}) scale(${b(g)}) translate(${b(-y.x)} ${b(-y.y)}) translate(${b(m.x)} ${b(m.y)}) scale(${b(p)}) translate(${b(-h)} ${b(-d)})`
  );
  for (const x of Array.from(i.children)) {
    const v = x.cloneNode(!0);
    v.removeAttribute("id"), w.appendChild(v);
  }
  return w;
}
function Cl(i, t) {
  let e = 0;
  for (const n of Array.from(i.querySelectorAll("[marker-start], [marker-end], [marker-mid]"))) {
    const o = Sl(n), s = Number(n.getAttribute("stroke-width")) || 1, r = [];
    for (const l of ["marker-start", "marker-end"]) {
      const c = Li(n.getAttribute(l));
      if (!c) continue;
      const h = Array.from(i.querySelectorAll("marker")).find((m) => m.getAttribute("id") === c);
      if (!h || !o) {
        e++;
        continue;
      }
      const d = h.getAttribute("orient") || "0", u = d === "auto" || d === "auto-start-reverse", f = l === "marker-start" ? o.startAngle + (d === "auto-start-reverse" ? 180 : 0) : o.endAngle, p = u ? f : Number(d) || 0;
      r.push(Al(h, l === "marker-start" ? o.start : o.end, p, s));
    }
    n.hasAttribute("marker-mid") && e++;
    for (const l of ["marker-start", "marker-mid", "marker-end"]) n.removeAttribute(l);
    let a = n;
    for (const l of r)
      n.parentNode.insertBefore(l, a.nextSibling), a = l;
  }
  i.querySelectorAll("marker").forEach((n) => n.remove()), e && t.push(`${e} line end${e === 1 ? "" : "s"} could not be drawn as a plain shape and ${e === 1 ? "was" : "were"} left off.`);
}
function El(i, t) {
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
      !l || !/^(marker|filter|linearGradient|radialGradient|clipPath|mask|pattern|symbol)$/.test(l.tagName) || (n || (n = i.ownerDocument.createElementNS(gt, "defs"), i.insertBefore(n, i.firstChild)), n.appendChild(i.ownerDocument.importNode(l, !0)), e.add(a), r++);
    }
    if (!r) return;
  }
}
function _l(i) {
  i.querySelectorAll("defs").forEach((t) => {
    !t.children.length && !(t.textContent || "").trim() && t.remove();
  });
}
function kl(i, t, e, n) {
  const o = e.mode;
  if (e.a11y && ml(t, e.a11y), o === "canvas") return;
  const s = e.keepRoles !== !1;
  if (El(t, i?.canvas?.node?.ownerDocument), o === "designTools" && (xl(i, t, n), Cl(t, n)), gl(t, s), bl(t, n), yl(t, n), vl(t, n), o === "portable")
    if (e.embedFonts?.length) pl(t, e.embedFonts, n);
    else {
      const r = de(t);
      r.length && n.push(`No fonts were embedded; viewers without ${r.map((a) => a.family).filter((a, l, c) => c.indexOf(a) === l).join(", ")} see a stand-in.`);
    }
  else {
    wl(t, n), _l(t);
    const r = de(t);
    r.length && n.push(`Fonts are not embedded for design tools; the tool needs: ${r.map((a) => `${a.family} ${a.weight}${a.style === "italic" ? " italic" : ""}`).join(", ")}.`), e.embedFonts?.length && n.push("embedFonts is for the portable export; design tools take fonts by name.");
  }
}
const Tl = { startLineTool: Aa }, Ml = { BirdsEye: Si }, Rl = { UndoRedo: Z }, Nl = { MediaInput: Ti }, Ol = { ContextMenu: Mi }, Pl = { Keyboard: he }, Il = { Presentation: Ri }, Gi = { MediaNote: Ni }, Bi = { drawArtwork: Di, applyArtworkData: rl, artworkMarkup: Ii }, Fi = { finishForMode: kl }, Dl = () => Tl, Ll = () => Ml, zl = () => Rl, Gl = () => Nl, Bl = () => Ol, Fl = () => Pl, Hl = () => Il, $l = () => Gi, Ul = async () => Gi, Hi = () => Bi, Wl = async () => Bi, Yl = () => Fi, An = async () => Fi, zt = /* @__PURE__ */ new Set(), xt = /* @__PURE__ */ new Map(), Zl = /* @__PURE__ */ new Set([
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
function jl(i) {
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
function Cn(i) {
  const t = i.trim(), e = t.toLowerCase();
  if (Zl.has(e) || zt.has(e))
    return Promise.resolve();
  if (xt.has(e))
    return xt.get(e);
  const n = new Promise((o, s) => {
    if (typeof document > "u") {
      o();
      return;
    }
    const r = t.split(",")[0].trim().replace(/['"]/g, "");
    try {
      if (document.fonts?.check?.(`12px "${r}"`)) {
        zt.add(e), o();
        return;
      }
    } catch {
    }
    if (jl(r)) {
      Promise.resolve(document.fonts.load(`12px "${r}"`)).catch(() => {
      }).then(() => {
        zt.add(e), xt.delete(e), o();
      });
      return;
    }
    const a = document.createElement("link");
    a.rel = "stylesheet", a.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
      r
    )}:wght@300;400;500;600;700&display=swap`, a.onload = () => {
      zt.add(e), xt.delete(e), M("FONT_DEBUG: Loaded font:", r), o();
    }, a.onerror = () => {
      xt.delete(e), console.warn("FONT_DEBUG: Failed to load font:", r), o();
    }, document.head.appendChild(a);
  });
  return xt.set(e, n), n;
}
async function $i(i) {
  const t = /* @__PURE__ */ new Set(), e = i.nodes?.allNodes || [];
  for (const o of e)
    o.options?.fontFamily && t.add(o.options.fontFamily);
  const n = Array.from(t).map((o) => Cn(o));
  await Promise.all(n), M("FONT_DEBUG: All fonts loaded:", Array.from(t));
}
function Xl(i) {
  return zt.has(i.toLowerCase().trim());
}
const Vl = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  isFontLoaded: Xl,
  loadAllFonts: $i,
  loadFont: Cn
}, Symbol.toStringTag, { value: "Module" }));
function Kl(i) {
  const t = i.textXAlign === "left" ? "left" : i.textXAlign === "right" ? "right" : "center", e = i.textYAlign === "top" ? "flex-start" : i.textYAlign === "bottom" ? "flex-end" : "center";
  return [
    "display:flex",
    `justify-content:${t === "left" ? "flex-start" : t === "right" ? "flex-end" : "center"}`,
    `align-items:${e}`,
    `text-align:${t}`
  ];
}
function ql(i) {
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
  destroy() {
    this._inlineEditing && this.cancelInline(), this.node = null;
  }
  isInlineEditing() {
    return this._inlineEditing;
  }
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
    const c = t.text === void 0 ? ql(e) : null, h = document.createElement("div");
    if (h.setAttribute("contenteditable", "true"), h.className = "sb-inline-editor", h.textContent = t.text ?? (c ? "" : e.options.text || "") + (t.insert ?? ""), c && h.setAttribute("aria-placeholder", c), h.style.cssText = [
      `width:${s}px`,
      `height:${r}px`,
      "box-sizing:border-box",
      ...Kl(e.options),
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
      const p = document.createElement("div");
      p.style.cssText = `position:relative;width:${s}px;height:${r}px`;
      const m = document.createElement("div");
      m.className = "sb-inline-placeholder", m.setAttribute("aria-hidden", "true"), m.textContent = c, m.style.cssText = h.style.cssText + ";position:absolute;left:0;top:0;pointer-events:none;opacity:0.62", h.style.position = "relative";
      const y = () => {
        m.style.display = (h.textContent || "") === "" ? "" : "none";
      };
      h.addEventListener("input", y), h.addEventListener("compositionstart", () => {
        m.style.display = "none";
      }), h.addEventListener("compositionend", y), y(), p.appendChild(m), p.appendChild(h), l.appendChild(p);
    } else
      l.appendChild(h);
    n.appendChild(l), this._inlineFO = l, this._inlineDiv = h, this._returnFocus = o, this._inlineEditing = !0, e.textElement?.hide?.();
    const d = (p, m = !1) => {
      if (!this._inlineEditing) return;
      this._inlineEditing = !1;
      const y = (h.innerText || "").replace(/\n+$/, ""), g = m && o && document.activeElement === h;
      try {
        l.remove();
      } catch {
      }
      if (this._inlineFO = null, this._inlineDiv = null, e.textElement?.show?.(), g)
        try {
          n.focus({ preventScroll: !0 });
        } catch {
        }
      const b = e.slate?.governanceOf?.(e);
      if (b) {
        const w = e.options.text || "";
        if (!p || y === w) return;
        let x;
        try {
          x = b.policy.onTextCommit?.(e, y, w);
        } catch (E) {
          console.warn("DRAG_POLICY: onTextCommit threw; keeping the old text", E), x = !1;
        }
        if (x === !1) return;
        const v = typeof x == "string" ? x : y;
        (e.options.text || "") !== v && e.setText?.(v);
        return;
      }
      if (p && y !== (e.options.text || "")) {
        const w = {
          type: "onNodeTextChanged",
          data: { id: e.id, text: y }
        }, x = e.slate, v = x?.collab;
        v?.invoke ? (v.invoke(w), typeof x.broadcast == "function" ? x.broadcast("onNodeTextChanged", w.data) : v.send?.(w)) : e.setText?.(y), x?.offerFreeTextCommit?.(e);
      }
    }, u = new Set(t.heldKey ? [t.heldKey] : []);
    h.addEventListener("keydown", (p) => {
      if (p.stopPropagation(), p.repeat && !u.has(p.key)) {
        p.preventDefault();
        return;
      }
      u.add(p.key), p.key === "Enter" && !p.shiftKey ? (p.preventDefault(), d(!0, !0)) : p.key === "Escape" && (p.preventDefault(), d(!1, !0));
    }), h.addEventListener("keyup", (p) => u.delete(p.key)), h.addEventListener("blur", () => d(!0));
    for (const p of ["pointerdown", "mousedown", "touchstart"])
      h.addEventListener(p, (m) => m.stopPropagation());
    const f = () => {
      try {
        if (!h.isConnected) return;
        h.focus(t.preventScroll ? { preventScroll: !0 } : void 0);
        const p = document.createRange();
        p.selectNodeContents(h);
        const m = h.firstChild;
        if (t.selection && m && m.nodeType === 3) {
          const g = (m.textContent || "").length;
          p.setStart(m, Math.min(t.selection.start, g)), p.setEnd(m, Math.min(Math.max(t.selection.end, t.selection.start), g));
        } else (t.selection || t.caret === "end") && p.collapse(!1);
        const y = window.getSelection();
        y?.removeAllRanges(), y?.addRange(p);
      } catch {
      }
    };
    return f(), setTimeout(() => {
      this._inlineEditing && this._inlineFO === l && document.activeElement !== h && f();
    }, 0), !0;
  }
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
  async set(t, e, n, o, s, r, a) {
    t !== void 0 && (this.node.options.text = t), e !== void 0 && (this.node.options.fontSize = e), o !== void 0 && (this.node.options.fontColor = o), s !== void 0 && (this.node.options.textOpacity = s), r !== void 0 && (this.node.options.textXAlign = r), a !== void 0 && (this.node.options.textYAlign = a), n !== void 0 && n !== this.node.options.fontFamily && (this.node.options.fontFamily = n, await Cn(n)), this.applyText();
  }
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
  set(t, e = !0) {
    this.linkData = {
      show: !0,
      ...t
    }, this.node.options.link = { ...this.linkData }, this.node.updateLinkIndicator?.(), M("LINKS_DEBUG: Set link on", this.node.id, this.linkData), e && this.node.slate?.collab?.isCollabConnected() && this.node.slate.collab.send({
      type: "onNodeLinkAdded",
      data: {
        id: this.node.id,
        link: this.linkData
      }
    });
  }
  unset(t = !0) {
    this.linkData = null, this.node.options.link = void 0, this.node.updateLinkIndicator?.(), M("LINKS_DEBUG: Removed link from", this.node.id), t && this.node.slate?.collab?.isCollabConnected() && this.node.slate.collab.send({
      type: "onNodeLinkRemoved",
      data: { id: this.node.id }
    });
  }
  get() {
    return this.linkData;
  }
  hasLink() {
    return this.linkData?.show === !0;
  }
  getType() {
    return this.linkData?.type;
  }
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
        M(
          "LINKS_DEBUG: Navigate to slate",
          this.linkData.data
        );
        break;
    }
  }
  destroy() {
    this.linkData && this.unset(!1), this.linkData = null, this.node = null;
  }
}
const _t = 240;
function Jl(i) {
  if (!i || typeof i != "object") return "";
  const t = i, e = (a, l, c, h) => typeof a == "number" && Number.isFinite(a) ? Math.min(Math.max(a, l), c) : h, n = e(t.opacity, 0, 0.3, 0);
  if (!n) return "";
  const o = e(t.frequency, 0.2, 2, 0.9), s = Math.round(e(t.seed, 0, 9999, 1)), r = `<svg xmlns="http://www.w3.org/2000/svg" width="${_t}" height="${_t}"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${o}" numOctaves="2" seed="${s}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="${n}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(r)}")`;
}
function Ql(i) {
  let t = 0, e = 1;
  for (const n of i)
    n === "(" ? t++ : n === ")" ? t = Math.max(0, t - 1) : n === "," && t === 0 && e++;
  return e;
}
function tc(i, t) {
  const e = Jl(t);
  if (!e) return i;
  if (!i.image) return { image: e, size: `${_t}px ${_t}px`, repeat: "repeat", position: "0 0" };
  const n = Ql(i.image), o = (s, r) => s || Array(n).fill(r).join(", ");
  return {
    image: `${e}, ${i.image}`,
    size: `${_t}px ${_t}px, ${o(i.size, "auto")}`,
    repeat: `repeat, ${o(i.repeat, "repeat")}`,
    position: `0 0, ${o(i.position, "0% 0%")}`
  };
}
const En = "http://www.w3.org/2000/svg", ec = ["fillGradient", "elevation", "shadowColor", "glow"];
function nc(i) {
  return String(i ?? "").replace(/[^A-Za-z0-9_-]/g, "_");
}
const Ae = (i, t, e = "") => `${i}-${e ? `${e}-` : ""}${nc(t)}`, _n = (i, t) => Ae("sb-g", i, t), Yi = (i, t) => Ae("sb-glow", i, t), Zi = (i, t) => Ae("sb-elev", i, t);
function ji(i) {
  const t = cr(i ?? Hn);
  return t ? hr(t) : Hn;
}
const D = (i) => String(Math.round(i * 1e4) / 1e4), uo = /* @__PURE__ */ new WeakMap();
function yt(i, t = !0) {
  if (!t) {
    const e = i?.node;
    if (!e) return null;
    const n = uo.get(e);
    if (n && n.parentNode === e) return n;
    for (let o = e.firstElementChild; o; o = o.nextElementSibling)
      if (o.tagName.toLowerCase() === "defs")
        return uo.set(e, o), o;
    return null;
  }
  try {
    return i?.defs?.()?.node ?? null;
  } catch {
    return null;
  }
}
function mt(i, t) {
  const e = i.isConnected ? i.ownerDocument.getElementById(t) : void 0;
  return e === null ? null : e && i.contains(e) ? e : i.querySelector(`[id="${t}"]`);
}
function Zt(i) {
  return i?.slate?.canvas ?? i?.backgroundRect?.root?.() ?? null;
}
const Ce = (i) => Mt(Zt(i));
function Ee(i, t, e) {
  const n = i.ownerDocument, o = mt(i, t), s = n.createElementNS(En, e);
  return s.setAttribute("id", t), o ? o.replaceWith(s) : i.appendChild(s), s;
}
function G(i, t, e) {
  const n = i.ownerDocument.createElementNS(En, t);
  for (const [o, s] of Object.entries(e)) n.setAttribute(o, String(s));
  return i.appendChild(n), n;
}
function oc(i, t, e) {
  const n = e.type === "radial", o = Ee(i, t, n ? "radialGradient" : "linearGradient");
  if (o.setAttribute("gradientUnits", "objectBoundingBox"), n)
    o.setAttribute("cx", D(e.center?.x ?? 0.5)), o.setAttribute("cy", D(e.center?.y ?? 0.5)), o.setAttribute("r", D(e.radius ?? 0.5));
  else {
    const s = lr(e.angle ?? 90);
    for (const [r, a] of Object.entries(s)) o.setAttribute(r, D(a));
  }
  for (const s of e.stops) {
    const r = { offset: D(s.offset), "stop-color": s.color };
    s.opacity !== void 0 && s.opacity !== 1 && (r["stop-opacity"] = D(s.opacity)), G(o, "stop", r);
  }
  return o;
}
const Xi = (i) => i?.contentPath ?? i?.backgroundRect;
function Vi(i, t = Xi(i)) {
  const e = i?.options?.fillGradient;
  if (!e || !t) return !1;
  const n = yt(Zt(i));
  if (!n) return !1;
  const o = _n(i.id, Ce(i));
  oc(n, o, e);
  try {
    typeof t.attr == "function" ? t.attr("fill", `url(#${o})`) : t.setAttribute?.("fill", `url(#${o})`);
  } catch {
    return !1;
  }
  return !0;
}
function Ki(i) {
  const t = i ? Gt[i] ?? [] : [];
  let [e, n, o, s] = [0, 0, 0, 0];
  for (const r of t) {
    const a = r.blur * 2.5;
    e = Math.max(e, a - r.dy), o = Math.max(o, a + r.dy), s = Math.max(s, a - r.dx), n = Math.max(n, a + r.dx);
  }
  return { top: e, right: n, bottom: o, left: s };
}
const fo = (i) => ({ width: Math.max(Number(i?.width) || 160, 1), height: Math.max(Number(i?.height) || 160, 1) });
function ic(i, t) {
  const e = (a, l) => Math.ceil(Math.max(0.05, a / l) * 1e3) / 1e3, [n, o, s, r] = [e(i.left, t.width), e(i.right, t.width), e(i.top, t.height), e(i.bottom, t.height)];
  return { x: D(-n), y: D(-s), width: D(1 + n + o), height: D(1 + s + r) };
}
function qi(i, t, e, n) {
  const o = Ee(i, t, "filter");
  o.setAttribute("filterUnits", "objectBoundingBox"), o.setAttribute("primitiveUnits", "objectBoundingBox"), o.setAttribute("color-interpolation-filters", "sRGB");
  for (const [s, r] of Object.entries(ic(e, n))) o.setAttribute(s, r);
  return o;
}
const Ji = (i, t) => `${D(i / t.width)} ${D(i / t.height)}`;
function Qi(i, t, e, n) {
  const o = [];
  return (t ? Gt[t] ?? [] : []).forEach((s, r) => {
    const a = `s${r}`;
    G(i, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: Ji(s.blur, n), result: `${a}b` }), G(i, "feOffset", { in: `${a}b`, dx: D(s.dx / n.width), dy: D(s.dy / n.height), result: `${a}o` }), G(i, "feFlood", { "flood-color": e, "flood-opacity": D(s.opacity), result: `${a}c` }), G(i, "feComposite", { in: `${a}c`, in2: `${a}o`, operator: "in", result: a }), o.push(a);
  }), o.reverse();
}
function kn(i, t) {
  const e = G(i, "feMerge", {});
  for (const n of [...t, "SourceGraphic"]) G(e, "feMergeNode", { in: n });
}
function sc(i, t, e, n, o) {
  if (e === "e0" || !qo.includes(e)) return null;
  const s = qi(i, t, Ki(e), o);
  return kn(s, Qi(s, e, ji(n), o)), t;
}
function rc(i, t, e, n, o, s) {
  const r = Ki(n), a = e.radius * 2.5, l = { top: Math.max(r.top, a), right: Math.max(r.right, a), bottom: Math.max(r.bottom, a), left: Math.max(r.left, a) }, c = qi(i, t, l, s), h = Qi(c, n && n !== "e0" ? n : null, ji(o), s);
  return G(c, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: Ji(e.radius / 2, s), result: "gb" }), G(c, "feFlood", { "flood-color": e.color, "flood-opacity": D(e.opacity), result: "gc" }), G(c, "feComposite", { in: "gc", in2: "gb", operator: "in", result: "glow" }), kn(c, [...h, "glow"]), t;
}
const po = (i) => /^url\(#sb-(elev|glow)-/.test(String(i ?? ""));
function ac(i) {
  const t = i?.options ?? {}, e = qo.includes(t.elevation) ? t.elevation : null, n = yt(Zt(i), !!(t.glow || e && e !== "e0"));
  if (!n) return null;
  const o = Ce(i), [s, r] = [Yi(i.id, o), Zi(i.id, o)];
  return t.glow ? (mt(n, r)?.remove(), rc(n, s, t.glow, e, t.shadowColor, fo(t))) : (mt(n, s)?.remove(), !e || e === "e0" ? (mt(n, r)?.remove(), null) : sc(n, r, e, t.shadowColor, fo(t)));
}
function Ht(i) {
  const t = i?.backgroundRect;
  if (!t?.attr) return;
  const e = ac(i);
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
  if (po(n))
    try {
      t.attr("filter", null);
    } catch {
    }
  const o = i.options?.filters?.vect;
  o && po(n) && i.filters?.apply?.(o, "vect");
}
const lc = {
  dropShadow: ["sb-drop-shadow", { dx: 3, dy: 3, blur: 4, opacity: 0.3 }],
  postItNote: ["sb-postit-drop-shadow", { dx: 0, dy: 4, blur: 2, opacity: 0.5 }],
  pencil: ["sb-pencil-filter", null]
};
function cc(i, t) {
  const e = lc[t], n = i?.root?.(), o = e ? yt(n) : null;
  if (!e || !o) return null;
  const s = Mt(n), r = s ? `${e[0]}-${s}` : e[0];
  if (mt(o, r)) return r;
  const a = Ee(o, r, "filter"), l = e[1], c = l ? { x: "-25%", y: "-25%", width: "160%", height: "170%", "color-interpolation-filters": "sRGB" } : { x: "-10%", y: "-10%", width: "120%", height: "120%" };
  for (const [h, d] of Object.entries(c)) a.setAttribute(h, d);
  return l ? (G(a, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: l.blur / 2, result: "b" }), G(a, "feOffset", { in: "b", dx: l.dx, dy: l.dy, result: "o" }), G(a, "feFlood", { "flood-color": "#000000", "flood-opacity": l.opacity, result: "c" }), G(a, "feComposite", { in: "c", in2: "o", operator: "in", result: "s" }), kn(a, ["s"])) : (G(a, "feTurbulence", { type: "fractalNoise", baseFrequency: 0.03, numOctaves: 3, seed: 1, result: "noise" }), G(a, "feDisplacementMap", { xChannelSelector: "R", yChannelSelector: "G", scale: 3, in: "SourceGraphic", in2: "noise" })), r;
}
const hc = ["", "#fff", "#ffffff", "#000", "#000000", "white", "black"];
function dc(i) {
  const t = Ko(i?.options?.fillGradient);
  if (!t || !i.textElement) return;
  const e = String(i.options.fontColor || "").toLowerCase();
  if (!hc.includes(e) || xn(i.options.fontColor || "#000000", t) >= 3) return;
  const n = Se(t);
  i.options.fontColor = n;
  try {
    i.textElement.font({ fill: n });
  } catch {
  }
}
function uc(i) {
  return Ko(i?.fillGradient) ?? i?.backgroundColor;
}
function ts(i) {
  if (!i?.backgroundRect) return;
  const t = Xi(i);
  if (i.options?.fillGradient)
    Vi(i, t) && dc(i);
  else {
    const e = _n(i.id, Ce(i)), n = yt(Zt(i), !1);
    n && mt(n, e)?.remove();
    const o = (() => {
      try {
        return t?.attr?.("fill");
      } catch {
        return;
      }
    })();
    String(o ?? "").startsWith(`url(#${e})`) && i.applyShapeFill?.(t, i.options.backgroundColor);
  }
  Ht(i);
}
function mo(i) {
  const t = yt(Zt(i), !1);
  if (!t) return;
  const e = Ce(i);
  for (const n of [_n(i.id, e), Yi(i.id, e), Zi(i.id, e)]) mt(t, n)?.remove();
}
function fc(i) {
  const t = i?.options;
  (t?.glow || t?.elevation && t.elevation !== "e0") && Ht(i);
}
function pc(i, t) {
  const e = t?.data ?? {}, n = i?.nodes?.one?.(e.id);
  if (n) {
    for (const o of ec) {
      if (!(o in e)) continue;
      const s = e[o];
      s == null ? delete n.options[o] : n.options[o] = typeof s == "object" ? JSON.parse(JSON.stringify(s)) : s;
    }
    ts(n);
  }
}
const go = "data-sb-backdrop";
function mc(i, t) {
  const e = i?.node;
  if (!e?.querySelector) return;
  e.querySelector(`g[${go}]`)?.remove();
  const n = yt(i, !1);
  if (n) for (const h of Array.from(n.querySelectorAll('[id^="sb-bg-glow-"]'))) h.remove();
  const o = Array.isArray(t) ? t.filter((h) => h && [h.x, h.y, h.radius, h.opacity].every((d) => Number.isFinite(d)) && typeof h.color == "string") : [];
  if (!o.length) return;
  const s = yt(i);
  if (!s) return;
  const r = e.ownerDocument, a = Mt(e), l = r.createElementNS(En, "g");
  l.setAttribute(go, ""), l.setAttribute("pointer-events", "none"), o.forEach((h, d) => {
    const u = Ae("sb-bg-glow", d, a), f = Ee(s, u, "radialGradient");
    G(f, "stop", { offset: 0, "stop-color": h.color, "stop-opacity": D(h.opacity) }), G(f, "stop", { offset: 1, "stop-color": h.color, "stop-opacity": 0 }), G(l, "circle", { cx: D(h.x), cy: D(h.y), r: D(h.radius), fill: `url(#${u})` });
  });
  const c = Array.from(e.childNodes).find((h) => h.tagName?.toLowerCase?.() !== "defs") ?? null;
  e.insertBefore(l, c);
}
function gc(i, t, e) {
  return tc(i, t);
}
const ze = (i) => !!(i?.options?.glow || i?.options?.elevation && i.options.elevation !== "e0"), U = /* @__PURE__ */ new Map(), es = (i) => {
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
  remove: es
}), Tn = (i, t, e) => ({
  name: i,
  types: t,
  apply: (n) => {
    try {
      n.attr("filter", e);
      const o = cc(n, i);
      o && n.attr("filter", `url(#${o})`);
    } catch {
    }
  },
  remove: es
}), ns = ["text", "vect", "image", "line"];
U.set("dropShadow", Tn("dropShadow", ns, "drop-shadow(3px 3px 4px rgba(0,0,0,0.3))"));
U.set("blur", yc("blur", "blur(2px)"));
U.set("outline", {
  name: "outline",
  types: ["text", "vect"],
  apply: (i) => {
    try {
      const t = i.attr("stroke"), e = i.attr("stroke-width");
      i.data("original-stroke", t || "#333"), i.data("original-stroke-width", e || 2);
      const n = i.attr("fill"), o = typeof n == "string" && /^#[0-9a-fA-F]{3,6}$/.test(n) ? Se(n) : "#ffffff";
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
U.set("postItNote", Tn("postItNote", ns, "drop-shadow(0 4px 2px rgba(0,0,0,0.5))"));
U.set("pencil", Tn("pencil", ["text", "vect", "image"], null));
class os {
  constructor(t) {
    this.activeFilters = /* @__PURE__ */ new Set(), this.hidden = !1, this.node = t;
  }
  apply(t, e = "both") {
    const n = U.get(t);
    if (!n) {
      console.warn("FILTERS_DEBUG: Unknown filter:", t);
      return;
    }
    (e === "vect" || e === "both") && this.node.backgroundRect && (n.apply(this.node.backgroundRect), ze(this.node) && Ht(this.node)), (e === "text" || e === "both") && this.node.textElement && n.apply(this.node.textElement), this.activeFilters.add(t), this.node.options.filters || (this.node.options.filters = {}), (e === "vect" || e === "both") && (this.node.options.filters.vect = t), (e === "text" || e === "both") && (this.node.options.filters.text = t), M(
      "FILTERS_DEBUG: Applied",
      t,
      "to",
      this.node.id,
      "target:",
      e
    );
  }
  remove(t) {
    const e = U.get(t);
    e && (this.node.backgroundRect && (e.remove(this.node.backgroundRect), ze(this.node) && Ht(this.node)), this.node.textElement && e.remove(this.node.textElement), this.activeFilters.delete(t));
  }
  removeAll() {
    for (const t of this.activeFilters)
      this.remove(t);
    this.activeFilters.clear();
  }
  applyAnimation(t, e) {
    const n = e === "text" ? this.node.textElement : this.node.backgroundRect;
    return dr(n, t) ? (this.node.options.animations || (this.node.options.animations = {}), this.node.options.animations[e] = t, !0) : !1;
  }
  removeAnimation(t) {
    const e = t === "text" ? this.node.textElement : this.node.backgroundRect;
    ur(e), this.node.options.animations && (this.node.options.animations[t] = void 0);
  }
  toggleVisibility(t) {
    if (this.hidden = t, t)
      for (const e of this.activeFilters) {
        const n = U.get(e);
        n && (this.node.backgroundRect && n.remove(this.node.backgroundRect), this.node.textElement && n.remove(this.node.textElement));
      }
    else
      for (const e of this.activeFilters) {
        const n = U.get(e);
        n && (this.node.backgroundRect && n.apply(this.node.backgroundRect), this.node.textElement && n.apply(this.node.textElement));
      }
    this.node.backgroundRect && ze(this.node) && Ht(this.node);
  }
  getActive() {
    return Array.from(this.activeFilters);
  }
  isActive(t) {
    return this.activeFilters.has(t);
  }
  applyTo(t, e) {
    U.get(t)?.apply(e);
  }
  destroy() {
    this.removeAll(), this.activeFilters.clear(), this.hidden = !1, this.node = null;
  }
}
function ld(i) {
  U.set(i.name, i);
}
function cd() {
  return Array.from(U.keys());
}
function is() {
  const i = {};
  for (const [t, e] of U)
    i[t] = { types: e.types || ["text", "vect"] };
  return i;
}
class ss {
  constructor(t, e = {}) {
    this.isOpen = !1, this.node = t, this.slate = t.slate, this.options = {
      enabled: !0,
      ...e
    };
  }
  open() {
    if (!this.options.enabled || this.node.options.allowMenu === !1) return;
    const t = this.getVisibleTabs();
    this.slate.options.events?.onMenuRequested ? (this.isOpen = !0, this.slate.options.events.onMenuRequested(this.node, (e) => {
      this.isOpen = !1, M("MENU_DEBUG: Menu closed for", this.node.id);
    })) : this.isOpen = !1, M(
      "MENU_DEBUG: Menu opened for",
      this.node.id,
      "tabs:",
      t
    );
  }
  close() {
    this.isOpen = !1;
  }
  isMenuOpen() {
    return this.isOpen;
  }
  getVisibleTabs() {
    const t = [], e = this.node.options;
    return e.showColorTab !== !1 && t.push("color"), e.showTextTab !== !1 && t.push("text"), e.showShapeTab !== !1 && t.push("shape"), e.showImageTab !== !1 && t.push("image"), e.showEffectTab !== !1 && t.push("effect"), e.showAITab !== !1 && t.push("ai"), t;
  }
  enable() {
    this.options.enabled = !0;
  }
  disable() {
    this.options.enabled = !1, this.close();
  }
  isEnabled() {
    return this.options.enabled;
  }
  destroy() {
    this.close(), this.options.enabled = !1, this.node = null, this.slate = null;
  }
}
const bc = (i) => typeof i == "string" && /^\s*[Mm]/.test(i);
function en(i) {
  if (!bc(i)) return !1;
  try {
    const t = be(i);
    if (![t.x, t.y, t.width, t.height].every(Number.isFinite)) return !1;
    const e = Math.max(t.width, t.height, 1);
    return Math.abs(t.x) > e || Math.abs(t.y) > e;
  } catch {
    return !1;
  }
}
function yo(i) {
  if (!en(i)) return i;
  try {
    const t = be(i);
    return hn(i, `T${-t.x},${-t.y}`) || i;
  } catch {
    return i;
  }
}
function bo(i) {
  return i && (en(i.vectorPath) && (i.vectorPath = yo(i.vectorPath)), en(i.shape) && (i.shape = yo(i.shape)), i);
}
const Ge = Object.freeze({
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
}), vo = Object.freeze({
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
function oe() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
function vc(i, t) {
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
        capabilities: n === !0 ? vo : { ...vo, ...n }
      };
  }
  return null;
}
function wc(i, t, e = 0) {
  let n = null;
  for (const o of t) {
    const s = o?.options;
    if (!s) continue;
    const r = s.width || 0, a = s.height || 0, l = (s.x || 0) + r / 2, c = (s.y || 0) + a / 2;
    let h = i.x - l, d = i.y - c;
    const u = s.rotate?.rotationAngle || 0;
    if (u) {
      const f = -u * Math.PI / 180, p = h * Math.cos(f) - d * Math.sin(f), m = h * Math.sin(f) + d * Math.cos(f);
      h = p, d = m;
    }
    Math.abs(h) > r / 2 + e || Math.abs(d) > a / 2 + e || (!n || xc(o, n)) && (n = o);
  }
  return n;
}
function xc(i, t) {
  const e = i.svgGroup?.node, n = t.svgGroup?.node;
  return !e || !n || typeof n.compareDocumentPosition != "function" ? !0 : (n.compareDocumentPosition(e) & 4) !== 0;
}
const wo = 0.3, Sc = 0.5, Ac = /(?<=[/.\-_?&=#])(?=.)/u;
function xo(i, t, e) {
  if (!i) return { text: i, lines: [], scale: 1 };
  const n = Math.max(1, t), o = n / wo, s = (d) => {
    const u = [];
    let f = "";
    for (const p of d)
      f && e(f + p) > n ? (u.push(f), f = p) : f += p;
    return f && u.push(f), u;
  }, r = String(i).split(`
`).map((d) => {
    const u = [];
    for (const f of d.split(/\s+/).filter(Boolean)) {
      if (e(f) <= n / Sc) {
        u.push({ text: f, joined: !1 });
        continue;
      }
      const m = f.split(Ac).filter(Boolean);
      (m.length > 1 ? m : [f]).forEach((g, b) => {
        (e(g) <= o ? [g] : s(g)).forEach(
          (x, v) => u.push({ text: x, joined: b > 0 || v > 0 })
        );
      });
    }
    return u;
  }), a = Math.max(
    0,
    ...r.flat().map((d) => e(d.text))
  ), l = Math.min(Math.max(n, a), o), c = Math.max(wo, Math.min(1, n / l)), h = [];
  for (const d of r) {
    if (!d.length) {
      h.push("");
      continue;
    }
    let u = "";
    for (const f of d) {
      const p = u ? f.joined ? u + f.text : `${u} ${f.text}` : f.text;
      u && e(p) > l ? (h.push(u), u = f.text) : u = p;
    }
    u && h.push(u);
  }
  return { text: h.join(`
`), lines: h, scale: c };
}
const rs = 1.3, ue = (i, t, e) => typeof i == "number" && Number.isFinite(i) && i >= t && i <= e;
function Mn(i) {
  if (i === "bold") return "bold";
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d{3}$/.test(i.trim()) ? Number(i) : NaN;
  return !Jo.includes(t) || t === 400 ? null : String(t);
}
function as(i) {
  return ue(i.lineHeight, st.lineHeightMin, st.lineHeightMax) ? i.lineHeight : rs;
}
function nn(i) {
  return ue(i.letterSpacing, st.letterSpacingMin, st.letterSpacingMax) ? i.letterSpacing : 0;
}
function So(i, t) {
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
function Cc(i, t, e) {
  const n = Mn(i.fontWeight);
  return `${i.fontStyle === "italic" ? "italic " : ""}${n ? `${n} ` : ""}${t}px ${e}`;
}
function Ao(i, t) {
  if (!i) return;
  const e = nn(t);
  i.attr({
    "font-weight": Mn(t.fontWeight),
    "font-style": t.fontStyle || null,
    "letter-spacing": e ? `${Math.round(e * 1e3) / 1e3}em` : null
  });
  const n = i.node, o = t.numeric === "tabular" ? "tabular-nums" : "";
  n?.style && (o || n.style.fontVariantNumeric) && (n.style.fontVariantNumeric = o, !o && typeof n.getAttribute == "function" && !n.getAttribute("style") && n.removeAttribute("style"));
  const s = as(t), r = Number(i.dom?.leading ?? rs);
  typeof i.leading == "function" && Math.abs(r - s) > 1e-9 && i.leading(s);
}
const Ec = /<\s*(?:[\w-]+:)?(?:script|foreignObject|iframe|object|embed|handler|set|animate\w*|feImage)\b|\son[a-z]+\s*=|javascript\s*:|&#|<!ENTITY|<!DOCTYPE/i;
function ls(i) {
  return typeof i == "string" && !Ec.test(i);
}
const _c = /^[a-z][a-z0-9-]{0,23}$/, kc = /^[A-Za-z0-9_-]{1,64}$/, Tc = /^[a-z0-9-]{1,40}$/;
function cs(i) {
  const t = Hi();
  if (t) {
    i(t);
    return;
  }
  Wl().then(i, (e) => console.warn("[slatebox] could not load the artwork drawing", e));
}
function Mc(i) {
  cs((t) => {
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
  return ls(e) ? e : null;
}
function hs(i) {
  const t = i?.svgGroup?.node;
  if (!t || typeof t.setAttribute != "function") return;
  const e = i.options || {}, n = (r, a) => {
    a !== null ? t.setAttribute(r, a) : typeof t.hasAttribute == "function" && t.hasAttribute(r) && t.removeAttribute(r);
  };
  n("data-sb-role", Qo.includes(e.sbRole) ? e.sbRole : null);
  const o = e.sbPart, s = o && typeof o == "object" && kc.test(String(o.section)) && Tc.test(String(o.slot));
  n("data-sb-section", s ? String(o.section) : null), n("data-sb-slot", s ? String(o.slot) : null), n("data-sb-index", s && Number.isInteger(o.index) ? String(o.index) : null), n("data-sb-accent", typeof e.sbAccent == "string" && _c.test(e.sbAccent) ? e.sbAccent : null);
}
function Rc(i, t) {
  const e = t?.data || {}, n = i?.nodes?.one?.(e.id);
  if (n) {
    if (e.svgContent == null || e.artwork == null) {
      if (!n.options.artwork) return;
      n.nestedSvg?.remove?.(), n.nestedSvg = void 0, delete n.options.svgContent, delete n.options.artwork;
      return;
    }
    cs((o) => {
      n.isRemoved || o.applyArtworkData(n, e);
    });
  }
}
const Nc = {
  fontWeight: (i) => typeof i == "number" && Jo.includes(i),
  fontStyle: (i) => mr.includes(i),
  letterSpacing: (i) => ue(i, st.letterSpacingMin, st.letterSpacingMax),
  lineHeight: (i) => ue(i, st.lineHeightMin, st.lineHeightMax),
  textTransform: (i) => pr.includes(i),
  numeric: (i) => fr.includes(i)
};
function Oc(i, t) {
  const e = t?.data || {}, n = i?.nodes?.one?.(e.id);
  if (n) {
    for (const [o, s] of Object.entries(Nc)) {
      if (!(o in e)) continue;
      const r = e[o];
      r == null ? delete n.options[o] : s(r) && (n.options[o] = r);
    }
    n.applyTextStyle?.();
  }
}
const Pc = {
  sbRole: (i) => typeof i == "string" && Qo.includes(i),
  sbPart: yr,
  cite: gr
};
function Ic(i, t) {
  if (!(!i || !t || !("sbRole" in t || "sbPart" in t || "cite" in t))) {
    for (const [e, n] of Object.entries(Pc)) {
      if (!(e in t)) continue;
      const o = t[e];
      o == null ? delete i.options[e] : n(o) && (i.options[e] = o);
    }
    hs(i);
  }
}
const Be = /* @__PURE__ */ new Map(), Dc = 4, Lc = 56, zc = 900;
let on = null, Gc = null;
const Co = () => Gc ?? (Gc = import("./plugPreview-DSZBD2AA.mjs").then((i) => on = i)), Dt = ["top", "right", "bottom", "left"], Bc = {
  top: "Add connected note above",
  right: "Add connected note to the right",
  bottom: "Add connected note below",
  left: "Add connected note to the left"
};
let St;
function Eo(i) {
  return Mn(i);
}
function Fc(i, t = 1.3) {
  const e = String(i ?? "").trim().toLowerCase();
  let n = typeof i == "number" ? i : parseFloat(e);
  return typeof i != "number" && e.endsWith("pt") && (n = n * 4 / 3), (Number.isFinite(n) && n > 0 ? n : 14) * t;
}
const Hc = /* @__PURE__ */ new Set(["rectangle", "rect", "square", "roundedrectangle", "stickynote"]);
function ds(i) {
  return Hc.has(i) || /^m\s*[\d.]+[\s,]+0\s*h\s*[\d.]+/.test(i.trim());
}
function $c(i, t, e, n = !1, o = 12, s = null) {
  const r = String(i || "rectangle").toLowerCase();
  return !n && s && s.w >= 2 * o && s.h >= 2 * o ? { cx: s.x + s.w - o - 2, cy: s.y + o + 2 } : !n && (ds(r) || !r) ? { cx: t - o - 4, cy: o + 4 } : !n && (r === "circle" || r === "ellipse") ? { cx: t * 0.85, cy: e * 0.15 } : { cx: t * 0.72, cy: e * 0.28 };
}
const kt = class kt {
  constructor(t, e) {
    this.connectionHandles = {}, this.connectionHandlesVisible = !1, this._connHandleHideTimer = null, this._connHandlesPinned = !1, this.isDragging = !1, this.wasSelectedBeforeDrag = !1, this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, this._handlesHiddenForDrag = !1, this._groupDragSiblings = [], this._governed = null, this._governanceApplied = !1, this._glide = null, this._lastClickTime = 0, this._initFailed = !1, this._destroyed = !1, this._removed = !1, this.announcedByCreator = !1, this._svgViewboxTimeoutId = null, this._dragEndTimeoutId = null, this._previewViewboxTimeoutId = null, this._wrappedLinkRoom = 0, this._noteOpacity = 1, this._lineParas = null, this._textExtraHeight = null, this.id = t.id || this.generateId(), this.slate = e, this.options = {
      x: 50,
      y: 50,
      width: 100,
      height: 60,
      text: "Node",
      fontSize: wt.fontSize,
      fontFamily: wt.fontFamily,
      fontColor: wt.fontColor,
      textOpacity: 1,
      textXAlign: "center",
      textYAlign: "middle",
      backgroundColor: wt.backgroundColor,
      borderColor: wt.borderColor,
      borderWidth: wt.borderWidth,
      allowDrag: !0,
      isLocked: !1,
      shape: "rectangle",
      isCategory: !1,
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
    }, bo(this.options), this.ready = new Promise((n, o) => {
      this._resolveReady = n, this._rejectReady = o;
    }), this.createAsync();
  }
  get isRemoved() {
    return this._removed;
  }
  generateId() {
    return "node_" + Math.random().toString(36).substr(2, 9);
  }
  async createAsync() {
    try {
      const t = await this.slate.getViewportAsync();
      if (this._removed) {
        this._resolveReady();
        return;
      }
      this.svgGroup = t.group(), this.svgGroup.attr("data-node-id", this.id), this.svgGroup.node.setAttribute("tabindex", "0"), this.svgGroup.node.setAttribute("role", "button"), this.svgGroup.node.style && (this.svgGroup.node.style.cursor = "move"), this.wireConnectionHandleHover(), this.finishCreate();
    } catch (t) {
      console.error("NODE_DEBUG: Error in createAsync for", this.id, t), this._initFailed = !0, this._rejectReady(t);
    }
  }
  finishCreate() {
    hs(this);
    const t = !!this.options.svgContent;
    if (t && (this.options.backgroundColor = "none", this.options.borderWidth = 0), this.createBackground(), t || this.createText(), this.position(this.options.x, this.options.y), this.options.svgContent && this.options.artwork)
      Mc(this);
    else if (this.options.svgContent) {
      const o = this.options.width, s = this.options.height, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0;
      this.nestedSvg = this.svgGroup.nested().size(o, s).move(r, a), ls(this.options.svgContent) && this.nestedSvg.svg(this.options.svgContent), this._svgViewboxTimeoutId = setTimeout(() => {
        if (this._destroyed || !this.nestedSvg) return;
        const l = this.nestedSvg.children()[0];
        if (l) {
          let c = Lt(this.svgGroup?.node, () => l.bbox());
          (c.width <= 0 || c.height <= 0) && (c = this.calculatePathBounds(this.options.svgContent, o, s)), c.width > 0 && c.height > 0 ? (this.nestedSvg.viewbox(c.x, c.y, c.width, c.height), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none")) : (this.nestedSvg.viewbox(0, 0, 24, 24), this.nestedSvg.node.setAttribute("preserveAspectRatio", "none"));
        }
      }, 10);
    }
    const e = { ...this.options.resizeRotate };
    this.options.shape === "circle" && (e.preserveAspectRatio = !0), this.resizeRotate = new bi(this, e), this.connector = new vi(this, this.options.connector), this.relationships = new wi(this), this.images = new xi(this);
    const n = $l();
    this.media = new n.MediaNote(this), this.editor = new Ui(this), this.links = new Wi(this), this.filters = new os(this), this.menu = new ss(this), this.options.image && this.images.set(
      this.options.image,
      this.options.imageOrigWidth,
      this.options.imageOrigHeight
    ), this.options.filters?.vect && this.filters.apply(this.options.filters.vect, "vect"), this.options.filters?.text && this.filters.apply(this.options.filters.text, "text"), this.options.animations?.vect && this.filters.applyAnimation(this.options.animations.vect, "vect"), this.options.animations?.text && this.filters.applyAnimation(this.options.animations.text, "text"), this.options.allowDrag && !this.options.isLocked && this.makeDraggable(), this.setupSelectionBehavior(), typeof this.options.customRender == "function" && this.options.customRender(this.svgGroup, this.options), t || this.centerText(), this.options.rotate?.rotationAngle && this.applyPositionAndRotation(), this.svgGroup.node.setAttribute("aria-label", this.options.text || "Unnamed node");
    try {
      this.slate.markersContainer?.front?.();
    } catch {
    }
    this.updateLinkIndicator(), this.options.media && (this.media ? this.media.render() : Ul().then((o) => {
      this._destroyed || this.media || (this.media = new o.MediaNote(this), this.options.media && this.media.render());
    }).catch((o) => console.warn("NODE: the video note could not load", o))), this.applyGovernance(), this.slate.isLoading?.() || this.slate.keepLinesUnderNotes?.(), this._resolveReady();
  }
  updateLinkIndicator() {
    try {
      this._linkBadge && (this._linkBadge.remove(), this._linkBadge = void 0);
      const t = this.options.link;
      if (!t?.show || !t.data) return;
      const e = this.options.width || 0, n = this.options.height || 0, o = 12, { cx: s, cy: r } = $c(
        String(
          this.options.shape && this.options.shape !== "custom" ? this.options.shape : this.options.vectorPath || "rectangle"
        ),
        e,
        n,
        !!this.nestedSvg,
        o,
        typeof this.isCustomShape == "function" && this.isCustomShape() ? this.textArea() : null
      ), a = this.slate?.options?.events ?? {}, l = (p) => {
        try {
          const m = typeof p == "function" ? p({ ...t }) : null;
          return typeof m == "string" ? m.trim() : "";
        } catch {
          return "";
        }
      };
      let c = 0;
      try {
        const p = a.linkStack?.({ ...t }, this);
        c = Math.max(0, Math.min(3, Math.round(Number(typeof p == "number" ? p : p?.depth) || 0)));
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
        import("./drillNav-JnEjFe91.mjs").then((p) => {
          this._linkBadge === d && p.drawLinkStack(d, this.options, c);
        }).catch(() => {
        });
      else {
        const p = h ? 9 : o;
        let m = o;
        try {
          m = Math.max(o, Number(a.linkHitRadius?.()) || o);
        } catch {
          m = o;
        }
        m > p && d.circle(m * 2).move(s - m, r - m).fill("transparent").attr({ "pointer-events": "all", class: "node-link-badge-hit" }), d.circle(p * 2).move(s - p, r - p).fill(h ? "#fff" : "#2d6cdf").stroke({ color: h ? "#2d6cdf" : "#fff", width: 1.5 });
        const g = document.createElementNS("http://www.w3.org/2000/svg", "text");
        g.setAttribute("x", String(s)), g.setAttribute("y", String(r)), g.setAttribute("text-anchor", "middle"), g.setAttribute("dominant-baseline", "central"), g.setAttribute("font-family", "sans-serif"), g.setAttribute("font-size", h ? "11" : "15"), g.setAttribute("font-weight", "bold"), g.setAttribute("fill", h ? "#2d6cdf" : "#fff"), g.setAttribute("pointer-events", "none"), g.textContent = l(a.linkGlyph).slice(0, 2) || "↗", d.node.appendChild(g), h && d.node.setAttribute("data-link-look", "outline");
      }
      let u = 0;
      const f = (p) => {
        p.stopPropagation(), p.preventDefault?.();
        const m = typeof performance < "u" ? performance.now() : Date.now();
        m - u < 350 || (u = m, this.links?.navigate(p));
      };
      d.on("pointerdown", (p) => {
        p.stopPropagation();
      }), d.on("pointerup", f), d.on("click", f), d.on("keydown", (p) => {
        (p.key === "Enter" || p.key === " ") && f(p);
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
    const f = We(l, c);
    if (f) {
      const p = this.svgGroup.nested().size(t, e);
      String(c || l || "").toLowerCase() !== "circle" && p.node.setAttribute("preserveAspectRatio", "none");
      const y = Ye(f, t, e), g = p.path(y ? y.path : f.path).fill(n).stroke(d);
      if (y)
        try {
          p.node.setAttribute("overflow", "visible");
        } catch {
        }
      if (this.isCustomShape())
        try {
          g.node.setAttribute("fill-rule", this.options.fillRule === "evenodd" ? "evenodd" : "nonzero"), g.node.setAttribute("vector-effect", "non-scaling-stroke"), p.node.setAttribute("overflow", "visible");
        } catch {
        }
      if (y)
        p.viewbox(y.viewBox);
      else
        try {
          const b = Lt(this.svgGroup?.node, () => g.bbox());
          b.width > 0 && b.height > 0 ? p.viewbox(b.x, b.y, b.width, b.height) : p.viewbox(f.viewBox);
        } catch {
          p.viewbox(f.viewBox);
        }
      h !== void 0 && g.opacity(h), this.backgroundRect = p, this.contentPath = g;
      try {
        g.node.setAttribute("data-node-background-path", "1"), this.options.svgContent || g.node.setAttribute("data-shape-path", "1");
      } catch {
      }
      try {
        this.resizeTarget = this.svgGroup.rect(t, e).fill({ color: "#000", opacity: 0 }).stroke({ width: 0 }).move(0, 0), this.resizeTarget.node.setAttribute("data-resize-proxy", "1"), this.resizeTarget.node.style.pointerEvents = "none";
      } catch {
      }
    } else {
      switch (this.contentPath = void 0, l) {
        case "circle": {
          const p = Math.min(t, e) / 2;
          this.backgroundRect = this.svgGroup.circle(p * 2).fill(n).stroke(d);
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
    n && String(n).includes("-") && this.applyShapeFill(this.contentPath ?? this.backgroundRect, n), ts(this);
  }
  setShape(t, e) {
    if (!this.svgGroup || this.nestedSvg) return;
    const n = !!this.resizeRotate && this.resizeRotate.isEnabled();
    try {
      n && this.resizeRotate.disable();
    } catch {
    }
    try {
      br(this.backgroundRect);
    } catch {
    }
    this.backgroundRect = void 0, this.contentPath = void 0;
    try {
      this.resizeTarget?.remove?.();
    } catch {
    }
    this.resizeTarget = void 0, this.options.shape = t, this.options.vectorPath = e ?? t, bo(this.options), t !== "custom" && (delete this.options.fillRule, delete this.options.textBox, delete this.options.shapeRef), this.createBackground();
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
      "font-weight": Eo(this.options.fontWeight)
    }), Ao(this.textElement, this.options), this.textElement.on("rebuild", () => this.applyLineStyles()), this.applyLineStyles(), this.centerText(), this.fitHeightToText();
  }
  applyOpacity() {
    const t = this.contentPath ?? this.backgroundRect;
    t?.opacity && (this.options.opacity !== void 0 ? t.opacity(this.options.opacity) : t.node?.removeAttribute?.("opacity"));
  }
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
  get noteOpacity() {
    return this._noteOpacity;
  }
  applyTextStyle() {
    if (!this.textElement) return;
    const { fontSize: t, fontFamily: e, fontColor: n, fontStyle: o, textOpacity: s } = this.options;
    this.textElement.font({
      family: e,
      size: t,
      fill: n,
      opacity: s
    }), this.textElement.attr("font-style", o || null), this.textElement.attr("font-weight", Eo(this.options.fontWeight)), Ao(this.textElement, this.options), this.options.text && this.renderWrappedText(this.options.text), this.centerText();
  }
  placeFromDragDelta(t, e, n) {
    const o = this.preDragPosition ?? { x: this.options.x ?? 0, y: this.options.y ?? 0 };
    if (Math.abs(t) <= kt.CLICK_SLOP && Math.abs(e) <= kt.CLICK_SLOP)
      return this.options.x = o.x, this.options.y = o.y, St?.hide?.(this), { dx: 0, dy: 0 };
    const s = o.x + t, r = o.y + e, a = St?.place?.(this, s, r, n) ?? this.slate.grid?.snapPoint?.(s, r) ?? { x: s, y: r };
    return this.options.x = a.x, this.options.y = a.y, { dx: a.x - o.x, dy: a.y - o.y };
  }
  isCustomShape() {
    const t = this.options;
    return t.shape !== "custom" || !/^[Mm]/.test(String(t.vectorPath || "").trim()) ? !1 : t.fillRule === "evenodd" || t.fillRule === "nonzero" || t.textBox !== void 0 || !!t.shapeRef;
  }
  textArea() {
    const t = this.options.width || 100, e = this.options.height || 60;
    if (this.isCustomShape()) {
      let s = this.options.textBox;
      if (s === void 0) {
        const a = String(this.options.vectorPath || this.options.shape || "");
        Be.has(a) || Be.set(a, Pr(a, this.options.fillRule || "nonzero")), s = Be.get(a);
      }
      const r = s && [s.x, s.y, s.w, s.h].every((a) => typeof a == "number" && Number.isFinite(a)) ? s : { x: 0.25, y: 0.25, w: 0.5, h: 0.5 };
      return this.insetArea({ x: r.x * t, y: r.y * e, w: r.w * t, h: r.h * e, custom: !0 });
    }
    const n = this.shapeTextInset(), o = this.linkBadgeRoom();
    return this.insetArea({ x: t * (1 - n) / 2 + o, y: e * (1 - n) / 2, w: t * n - 2 * o, h: e * n, custom: !1 });
  }
  linkBadgeRoom() {
    const t = this.options.link;
    if (!t?.show || !t.data || this.nestedSvg || this._linkBadge?.node?.hasAttribute?.("data-link-stack")) return 0;
    const e = String(this.options.shape && this.options.shape !== "custom" ? this.options.shape : this.options.vectorPath || "rectangle").toLowerCase();
    return ds(e) && (this.options.width || 0) >= 140 ? 28 : 0;
  }
  placeArea() {
    const t = this.textArea();
    return t.custom ? t : this.insetArea({ x: 0, y: 0, w: this.options.width || 100, h: this.options.height || 60, custom: !1 });
  }
  insetArea(t) {
    const e = this.textInsetSides(), n = 1 - e.left - e.right, o = 1 - e.top - e.bottom;
    return { ...t, x: t.x + t.w * e.left, y: t.y + t.h * e.top, w: t.w * n, h: t.h * o };
  }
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
  lineStylesOf() {
    const t = this.options.textLines;
    return Array.isArray(t) && t.some((e) => e && typeof e == "object") ? t : null;
  }
  renderWrappedText(t) {
    this.textElement && (this.textElement.text(this.wrapTextToWidth(t)), this.applyLineStyles());
  }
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
      s = (this._measureCanvas || (this._measureCanvas = document.createElement("canvas"))).getContext("2d"), s && (s.font = Cc(this.options, n, o));
    } catch {
      s = null;
    }
    const r = nn(this.options) * n, a = this.lineStylesOf();
    if (a) {
      const h = [], d = [];
      let u = 1;
      return String(So(t, this.options.textTransform)).split(`
`).forEach((f, p) => {
        const m = a[p], y = Number(m?.fontSize) || Number(n) || 14, g = (m?.weight ?? this.options.fontWeight) === "bold";
        s && (s.font = `${g ? "bold " : ""}${y}px ${o}`);
        const b = nn(this.options) * y, w = (v) => (s ? s.measureText(v).width : v.length * y * 0.55) + b * Array.from(v).length, x = f.trim() ? xo(f, e, w) : { lines: [""], scale: 1 };
        u = Math.min(u, x.scale);
        for (const v of x.lines)
          h.push(v), d.push(p);
      }), this._textFitScale = u, this._lineParas = d, h.join(`
`);
    }
    this._lineParas = null;
    const l = (h) => (s ? s.measureText(h).width : h.length * n * 0.55) + r * Array.from(h).length;
    t = So(t, this.options.textTransform);
    const c = xo(t, e, l);
    return this._textFitScale = c.scale, c.text;
  }
  fitHeightToText() {
    if (!this.textElement || this.nestedSvg || this.isCustomShape()) return;
    const t = this.svgGroup?.node;
    if (t?.hasAttribute?.(ae)) return Lt(t, () => this.fitHeightToText());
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
  centerText() {
    if (!this.textElement) return;
    yn(this.options);
    const { width: t, height: e, textXAlign: n, textYAlign: o, textOffset: s } = this.options, r = this.backgroundRect.x?.() ?? 0, a = this.backgroundRect.y?.() ?? 0, l = this.placeArea(), c = r + l.x, h = a + l.y, d = l.w, u = l.h;
    let f = c + d / 2 + (s?.x || 0), p = h + u / 2 + (s?.y || 0);
    switch (n) {
      case "left":
        f = c + 5 + (s?.x || 0), this.textElement.attr("text-anchor", "start");
        break;
      case "right":
        f = c + d - 5 + (s?.x || 0), this.textElement.attr("text-anchor", "end");
        break;
      default:
        this.textElement.attr("text-anchor", "middle");
        break;
    }
    switch (o) {
      case "top":
        p = h + 5 + (s?.y || 0), this.textElement.attr("dominant-baseline", "hanging");
        break;
      case "bottom":
        p = h + u - 5 + (s?.y || 0), this.textElement.attr("dominant-baseline", "auto");
        break;
      default:
        this.textElement.attr("dominant-baseline", "central");
        break;
    }
    const m = this.textElement.node.querySelectorAll?.("tspan")?.length || 1;
    if (m > 1 && o !== "top") {
      const y = this._textExtraHeight ?? (m - 1) * Fc(this.options.fontSize, as(this.options));
      p -= o === "bottom" ? y : y / 2;
    }
    this.textElement.attr({ x: f, y: p }), this.fitTextToNode();
  }
  fitTextToNode() {
    if (!this.textElement || this.nestedSvg) return;
    const t = this.svgGroup?.node;
    if (t?.hasAttribute?.(ae)) return Lt(t, () => this.fitTextToNode());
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
      const e = pt(t.detail?.event), n = this.slate, o = !!n.movesWhileViewOnly?.(this), s = !!n.isReadOnly?.() && !o, r = s ? null : this.slate.governanceOf?.(this);
      if (!(!e && !s && !r && n.capabilitiesOf?.(this)?.canMove !== !1) && (e || s || !r?.capabilities.canMove || n.options?.enabled === !1 || n.isCommentOnly?.() && !o)) {
        t.preventDefault?.();
        const a = t.detail?.event;
        a?.type === "mousedown" && !this.editor?.isInlineEditing?.() && a.preventDefault?.();
      }
    }), this.svgGroup.on("dragstart.node", (t) => {
      M("DRAG_DEBUG: Drag started on", this.id), this.toFront(!1);
      const e = this.slate.getSelectedNodes().includes(this), n = t.detail?.event || t, o = n?.ctrlKey || n?.metaKey || n?.shiftKey;
      e || this.slate.selectNodes([this], o), this.isDragging = !0, this.wasSelectedBeforeDrag = !0, this._handlesHiddenForDrag = !1;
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
        (St || (St = import("./alignGuides-4zNL-TmX.mjs").then((l) => St = l, () => St = 0))).end?.(this);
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
      M("DRAG_DEBUG: Stored pre-drag transform:", this.preDragTransform, "position:", this.preDragPosition), this.hideNodeCog();
    }), this.svgGroup.on("dragend.node", (t) => {
      if (M("DRAG_DEBUG: Drag ended on", this.id), this._governed) {
        const d = this._governed, u = this.pointerFromDragEvent(t), f = u ? this.slate.clientToWorld(u) : d.last?.point ?? d.startWorld, p = {
          clientX: u?.x ?? d.last?.gesture.clientX ?? d.startClient.x,
          clientY: u?.y ?? d.last?.gesture.clientY ?? d.startClient.y,
          pointerType: d.pointerType
        };
        this.finishGovernedDrag(d, { point: f, gesture: p });
        return;
      }
      const e = this.pointerFromDragEvent(t);
      if (e && this._dragStartPointer && this.preDragPosition) {
        const d = this.slate.getZoom?.() || 1, u = (e.x - this._dragStartPointer.x) / d, f = (e.y - this._dragStartPointer.y) / d, { dx: p, dy: m } = this.placeFromDragDelta(u, f, t);
        for (const y of this._groupDragSiblings)
          y.node.options.x = y.x + p, y.node.options.y = y.y + m, y.node.applyPositionAndRotation();
      }
      St?.end?.(this);
      const n = this._groupDragSiblings;
      if (this._groupDragSiblings = [], !n.length && this.preDragPosition && e) {
        const d = { ...this.preDragPosition }, f = Math.abs((this.options.x ?? 0) - d.x) > 0.5 || Math.abs((this.options.y ?? 0) - d.y) > 0.5 ? this.slate.offerFreeDrop?.(this, this.slate.clientToWorld(e), d) : null;
        if (f) {
          this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, f === "refused" && this.position(d.x, d.y, () => this.reframeAfterGlide(), void 0, oe() ? 0 : 180), this.isOnSlate() ? this.settleAfterDrag() : this.isDragging = !1;
          return;
        }
      }
      if (n.length && this.preDragPosition && e) {
        const d = { ...this.preDragPosition }, u = Math.abs((this.options.x ?? 0) - d.x) > 0.5 || Math.abs((this.options.y ?? 0) - d.y) > 0.5, f = [d, ...n.map((m) => ({ x: m.x, y: m.y }))], p = u ? this.slate.offerFreeGroupDrop?.([this, ...n.map((m) => m.node)], this.slate.clientToWorld(e), f) : null;
        if (p) {
          if (this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null, p === "refused") {
            const m = oe() ? 0 : 180;
            this.position(d.x, d.y, () => this.reframeAfterGlide(), void 0, m);
            for (const y of n) y.node.isOnSlate() && y.node.position(y.x, y.y, void 0, void 0, m);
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
          z(this.options),
          ...n.map((d) => z(d.node.options))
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
        this.slate.getSelectedNodes().includes(this) ? this.slate.updateSelectionResizeRotate() : this.slate.selectNodes([this], !1), this.slate.notifyNodeChanged(this), this._connHandlesPinned && this.showConnectionHandles();
      }, 10);
    }
  }
  isOnSlate() {
    return this.slate?.nodes?.one?.(this.id) === this;
  }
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
  beginGovernedDrag(t, e) {
    const n = e?.detail?.event ?? e, o = this.pointerFromDragEvent(e) ?? { x: 0, y: 0 }, s = typeof n?.type == "string" && n.type.indexOf("touch") === 0 ? "touch" : "mouse", r = (w) => this.cancelGovernedDrag(w), a = (w) => {
      w.key === "Escape" && this._governed?.started && (w.preventDefault(), w.stopPropagation(), r("escape"));
    }, l = () => r("pointercancel"), c = () => r("touchcancel"), h = () => r("blur"), d = (w) => {
      this._governed && this.moveGovernedDrag(this._governed, w);
    }, u = s === "touch" ? "touchmove" : "mousemove";
    window.addEventListener(u, d, !0), window.addEventListener("keydown", a, !0), window.addEventListener("blur", h), s === "touch" ? window.addEventListener("touchcancel", c, !0) : window.addEventListener("pointercancel", l, !0);
    const f = s === "touch" && typeof n?.target?.addEventListener == "function" ? n.target : null, p = e?.detail?.handler, m = (w) => (x) => {
      x.currentTarget?.isConnected || w(x);
    }, y = m(d), g = m((w) => typeof p?.endDrag == "function" ? p.endDrag(w) : r("touchcancel")), b = m(c);
    f?.addEventListener("touchmove", y), f?.addEventListener("touchend", g), f?.addEventListener("touchcancel", b), this._governed = {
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
        window.removeEventListener(u, d, !0), window.removeEventListener("keydown", a, !0), window.removeEventListener("blur", h), window.removeEventListener("touchcancel", c, !0), window.removeEventListener("pointercancel", l, !0), f?.removeEventListener("touchmove", y), f?.removeEventListener("touchend", g), f?.removeEventListener("touchcancel", b);
      }
    }, this.slate._governedDragNode = this;
  }
  moveGovernedDrag(t, e) {
    const n = this.pointerFromDragEvent(e);
    if (!n || t.refused) return;
    const o = { clientX: n.x, clientY: n.y, pointerType: t.pointerType };
    if (!t.started) {
      if (Math.hypot(n.x - t.startClient.x, n.y - t.startClient.y) < Dc) return;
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
  edgePanVelocity(t, e) {
    const n = this.slate.element?.getBoundingClientRect?.();
    if (!n || typeof window > "u") return { x: 0, y: 0 };
    const o = Math.max(n.left, 0), s = Math.max(n.top, 0), r = Math.min(n.right, window.innerWidth || n.right), a = Math.min(n.bottom, window.innerHeight || n.bottom), l = Math.min(Lc, (r - o) / 4, (a - s) / 4);
    if (!(l > 0)) return { x: 0, y: 0 };
    const c = (u) => {
      if (u >= l) return 0;
      const f = Math.min(1, (l - u) / l);
      return f * f * zc;
    }, h = e.clientX - t.startClient.x, d = e.clientY - t.startClient.y;
    return {
      x: (h > 0 ? c(r - e.clientX) : 0) - (h < 0 ? c(e.clientX - o) : 0),
      y: (d > 0 ? c(a - e.clientY) : 0) - (d < 0 ? c(e.clientY - s) : 0)
    };
  }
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
  finishGovernedDrag(t, e, n = "host") {
    this._governed = null, this.slate._governedDragNode === this && (this.slate._governedDragNode = null), t.stopListening(), t.frame && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(t.frame), t.frame = 0, t.pan && typeof cancelAnimationFrame < "u" && cancelAnimationFrame(t.pan), t.pan = 0, this.preDragTransform = null, this.preDragPosition = null, this._dragStartPointer = null;
    let o = !1;
    const s = () => {
      o || this._destroyed || (o = !0, this.isOnSlate() && (this.svgGroup?.node?.style && this._governanceApplied && (this.svgGroup.node.style.cursor = this.slate?.governanceOf?.(this)?.capabilities.cursor ?? "grab"), this.settleAfterDrag(!0)));
    }, r = oe();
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
  cancelGovernedDrag(t = "host") {
    const e = this._governed;
    if (!e) return !1;
    try {
      F(window, "mousemove.drag"), F(window, "touchmove.drag"), F(window, "mouseup.drag"), F(window, "touchend.drag"), this.svgGroup.remember?.("_draggable")?.init(!0);
    } catch {
    }
    return this.finishGovernedDrag(e, null, t), !0;
  }
  pointerFromDragEvent(t) {
    const e = t?.detail?.event ?? t;
    if (!e) return null;
    const n = e.touches?.[0] ?? e.changedTouches?.[0] ?? e;
    return typeof n.clientX == "number" && typeof n.clientY == "number" ? { x: n.clientX, y: n.clientY } : null;
  }
  position(t, e, n, o, s) {
    M(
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
        const u = Math.min(1, (performance.now() - h) / s), f = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        this.options.x = r + (t - r) * f, this.options.y = a + (e - a) * f, this.applyPositionAndRotation(), u < 1 ? (this.isSelected() && this.resizeRotate?.syncOverlay?.(), requestAnimationFrame(d)) : (this.options.x = t, this.options.y = e, this.applyPositionAndRotation(), this._glide === c && (this._glide = null), n && n(), this.refreshSelectionDecorations());
      };
      requestAnimationFrame(d);
    } else
      this.applyPositionAndRotation(), n && n(), this.refreshSelectionDecorations();
  }
  isSelected() {
    return !!this.slate?.selectedNodes?.includes?.(this);
  }
  toFront(t = !0) {
    const e = this.slate;
    if (!t) {
      e.holdsNotes?.(this) || this.svgGroup.front();
      return;
    }
    this.svgGroup.front(), this.slate.nodes?.reorder?.(this.id, "front"), e.keepFramesBehind?.(), this.slate.broadcast?.("onNodeToFront", { id: this.id });
  }
  toBack(t = !0) {
    this.svgGroup.back();
    const e = this.slate;
    t && this.slate.nodes?.reorder?.(this.id, "back"), e.keepFramesBehind?.({ list: t }), e.keepLinesUnderNotes?.(), t && this.slate.broadcast?.("onNodeToBack", { id: this.id });
  }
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
  remove() {
    try {
      this.slate?._lineTool?.nodeId === this.id && this.slate.cancelLineTool?.();
    } catch {
    }
    this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.hideNodeCog(), this._removed = !0, this.slate?._connHoverOwner === this && (this.slate._connHoverOwner = null), this.svgGroup?.remove(), mo(this);
  }
  destroy() {
    this._destroyed = !0, this.slate?._connHoverOwner === this && (this.slate._connHoverOwner = null), this._svgViewboxTimeoutId !== null && (clearTimeout(this._svgViewboxTimeoutId), this._svgViewboxTimeoutId = null), this._dragEndTimeoutId !== null && (clearTimeout(this._dragEndTimeoutId), this._dragEndTimeoutId = null), this._previewViewboxTimeoutId !== null && (clearTimeout(this._previewViewboxTimeoutId), this._previewViewboxTimeoutId = null), this.resizeRotate && this.resizeRotate.isEnabled() && this.resizeRotate.disable(), this.connector && this.connector.isActive && this.connector.disable(), this.relationships && (this.relationships.disable(), this.relationships.removeAll()), this.connectionHandles.container && (this.connectionHandles.container.remove(), this.connectionHandles.container = void 0), this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview.container = void 0), this.media?.destroy(), this.svgGroup.remove(), mo(this), this.isDragging = !1;
  }
  hide() {
    this.svgGroup.hide();
  }
  show() {
    this.svgGroup.show();
  }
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
  redrawSizedOutline(t, e) {
    const n = this.contentPath;
    if (!n || this.nestedSvg) return;
    const o = Ye(
      We(this.options.shape, this.options.vectorPath),
      t,
      e
    );
    if (o)
      try {
        n.plot(o.path), this.backgroundRect?.viewbox?.(o.viewBox), delete n.node.__outlineSamples, delete n.node.__outlineLen;
      } catch {
      }
  }
  setSize(t, e) {
    if (this.queueGeometryNotice(), this.options.shape === "circle") {
      const o = Math.min(t, e);
      t = o, e = o;
    }
    if (this.options.width = t, this.options.height = e, this.backgroundRect instanceof $s)
      this.backgroundRect.size(t, e);
    else if (this.backgroundRect instanceof Us) {
      const o = Math.min(t, e);
      this.backgroundRect.size(o, o), this.options.width = o, this.options.height = o;
    } else if (this.backgroundRect instanceof Ws)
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
  applyShapeFill(t, e) {
    if (this.images?.hasImage() && t === (this.contentPath ?? this.backgroundRect)) {
      this.images.update();
      return;
    }
    if (this.options.fillGradient && Vi(this, t) || !t?.fill || !e) return;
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
      if (s && this.textElement && a.startsWith("#") && xn(r, a) < 3) {
        const l = Se(a);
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
  applyBorder() {
    const t = this.contentPath ?? this.backgroundRect;
    if (!t || typeof t.stroke != "function") return;
    const { borderColor: e, borderWidth: n, borderOpacity: o } = this.options, s = { dasharray: this.borderDashArray() };
    e && (s.color = e), n !== void 0 && (s.width = n), o !== void 0 && (s.opacity = o), t.stroke(s);
  }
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
  lock() {
    this.options.isLocked = !0, this.options.allowDrag = !1, this.svgGroup.draggable && this.svgGroup.draggable(!1), this.disableResizeRotate();
  }
  unlock() {
    this.options.isLocked = !1, this.options.allowDrag = !0, this.makeDraggable(), this.enableResizeRotate();
  }
  enableResizeRotate() {
    M(
      "NODE_DEBUG: enableResizeRotate called on",
      this.id,
      "- delegating to Slate"
    ), this.slate.enableNodeResizeRotate(this);
  }
  disableResizeRotate() {
    M(
      "NODE_DEBUG: disableResizeRotate called on",
      this.id,
      "- delegating to Slate"
    ), this.slate.disableNodeResizeRotate(this);
  }
  enableResize() {
    this.resizeRotate.updateOptions({ resizeEnabled: !0 });
  }
  disableResize() {
    this.resizeRotate.updateOptions({ resizeEnabled: !1 });
  }
  enableRotate() {
    this.resizeRotate.updateOptions({ rotateEnabled: !0 });
  }
  disableRotate() {
    this.resizeRotate.updateOptions({ rotateEnabled: !1 });
  }
  isResizeRotateEnabled() {
    return this.resizeRotate.isEnabled();
  }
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
  refreshSelectionDecorations() {
    const t = this.slate;
    !t || this._destroyed || t.selectedNodes?.includes?.(this) && t.queueSelectionDecorationRefresh?.();
  }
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
  applyInteractionRotation(t) {
    this.options.rotate = { ...this.options.rotate, rotationAngle: t }, this.applyPositionAndRotation(!1);
  }
  finalizeInteraction() {
    this.applyPositionAndRotation(), this.textElement && this.centerText(), this.slate?.getSelectedNodes().includes(this) && (this.resizeRotate?.syncOverlay(), this.updateConnectionHandlePositions(), this.showNodeCog());
  }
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
  enableConnector() {
    this.connector.enable();
  }
  enableConnectorWithInteractive(t) {
    M(
      "NODE_DEBUG: enableConnectorWithInteractive called for",
      this.id
    ), this.connector.enable();
    const e = this.svgGroup;
    if (e && typeof e.connectable == "function") {
      if (M(
        "NODE_DEBUG: svg.connectable.js detected, setting up interactive features for",
        this.id
      ), t)
        try {
          const n = e.connectable({}, e);
          n && typeof n.makeInteractive == "function" ? (M(
            "NODE_DEBUG: makeInteractive method available, enabling connection handles for",
            this.id
          ), this.enableConnectionHandles(), n.makeInteractive(), n.connector && n.connector.remove && n.connector.remove()) : M(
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
      M("NODE_DEBUG: svg.connectable.js not available for", this.id);
  }
  disableConnector() {
    this.connector.disable();
  }
  connectTo(t, e) {
    return this.connector.connectTo(t, e);
  }
  disconnectFrom(t) {
    return this.connector.disconnectFrom(t);
  }
  disconnectAll() {
    this.connector.disconnectAll();
  }
  getConnections() {
    return this.connector.getConnections();
  }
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
  setupSelectionBehavior() {
    this.svgGroup.on("dblclick", (o) => {
      this.isResizeRotateHandle(o.target) || this.handleDoubleClickEdit();
    });
    let t = null;
    const e = 5;
    this.svgGroup.on("pointerdown", (o) => {
      if (this.isResizeRotateHandle(o.target) || pt(o))
        return void (t = null);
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
        t = null;
        return;
      }
      if (t) {
        if (Math.hypot(
          (o.clientX || o.detail?.x || 0) - t.x,
          (o.clientY || o.detail?.y || 0) - t.y
        ) <= e)
          if (this.media?.hasMedia() && this.slate.isReadOnly?.())
            this.media.play();
          else if (this.slate.isReadOnly?.() && this.slate.editsWhileViewOnly?.(this))
            this.editor?.startInline?.();
          else if (this.links?.hasLink?.() && (this.slate.isReadOnly?.() || this.followsLinkOnClick(o)))
            this.links.navigate(o);
          else {
            const r = o.ctrlKey || o.metaKey || o.shiftKey, a = o.pointerType === "touch" || o.pointerType === "pen", l = Date.now(), c = l - this._lastClickTime < (a ? 500 : 400);
            !c && !r && t.g ? this.slate.enterGroup(this.options.groupId, this) : this.slate.selectNodes([this], r), c ? (this._lastClickTime = 0, this.handleDoubleClickEdit()) : this._lastClickTime = l;
          }
        t = null;
      }
    };
  }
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
  handleDoubleClickEdit() {
    if (this.media?.hasMedia()) {
      this.media.play();
      return;
    }
    const t = this.slate, e = this.options.groupId;
    e && typeof t?.enterGroup == "function" && t.getEnteredGroupId?.() !== e && (t.enterGroup(e, this), !String(this.options.text ?? "").trim() || !this.canEditTextInline()) || t?.capabilitiesOf?.(this).canEditText !== !1 && (!this.options.isComment && !this.nestedSvg && !this.options.isLocked && (!this.slate.isReadOnly?.() || t?.editsWhileViewOnly?.(this)) && !this.slate.isCommentOnly?.() && typeof this.editor?.startInline == "function" ? this.editor.startInline() : this.requestTextPane());
  }
  canEditTextInline() {
    const t = this.slate;
    return !this._destroyed && !!this.svgGroup && !this.options.isComment && !this.media?.hasMedia() && !this.options.ink && !this.nestedSvg && !this.options.isLocked && t?.options?.enabled !== !1 && (!t?.isReadOnly?.() || !!t?.editsWhileViewOnly?.(this)) && !t?.isCommentOnly?.() && t?.capabilitiesOf?.(this).canEditText !== !1 && typeof this.editor?.startInline == "function";
  }
  beginNamingCreatedNode(t, e) {
    const n = this.slate, o = () => n.announce?.(`Node added: ${t.options.text || "(unnamed)"}`), s = t.canEditTextInline();
    if (!s && e === "plug") return o();
    if (e !== "drop") {
      const c = n.canvas.viewbox(), h = t.resizeTarget;
      let d;
      if (h?.rbox)
        d = h.rbox(n.canvas);
      else {
        const { x: m = 0, y = 0, width: g = 0, height: b = 0 } = t.options;
        d = t.getRotation() ? t.svgGroup.rbox(n.canvas) : { x: m, y, x2: m + g, y2: y + b };
      }
      const u = (m, y, g, b) => {
        const w = Math.min(24, Math.max(0, (b - (y - m)) / 2));
        return y - m > b ? (m + y) / 2 - b / 2 : m - w < g ? m - w : y + w > g + b ? y + w - b : g;
      }, f = u(d.x, d.x2, c.x, c.width), p = u(d.y, d.y2, c.y, c.height);
      (f !== c.x || p !== c.y) && n.pan({ x: f, y: p });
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
  onSelected() {
  }
  showNodeCog() {
    if (this.options.allowMenu === !1) return;
    this.hideNodeCog();
    const t = this.slate;
    if (t.hostDrawsToolbar?.()) return;
    const e = t.markersContainer || t.canvas;
    if (!e || !this.svgGroup) return;
    let n, o;
    try {
      const g = this.svgGroup.rbox(t.canvas);
      n = g.x + g.width / 2, o = g.y;
    } catch {
      n = (this.options.x || 0) + (this.options.width || 0) / 2, o = this.options.y || 0;
    }
    const s = 15, r = 6, a = "#5b6472", l = t.capabilitiesOf?.(this), c = !!t.governanceOf?.(this);
    if (c && l?.canDelete === !1) return;
    const h = [];
    if (l?.canDelete !== !1 && t.mayDelete?.(this) !== !1 && h.push({ key: "delete", color: "#e5484d", onClick: () => this.slate.removeNode(this.id) }), l?.canConnect !== !1 && h.push({ key: "plug", color: a, onPress: (g) => this.startConnectDrag(g) }), !c && typeof t.options?.events?.onMenuRequested == "function" && h.push({ key: "cog", color: a, onClick: () => this.menu?.open?.() }), !h.length) return;
    const d = h.length, u = s * 2 + r, f = d * (s * 2) + (d - 1) * r, p = n - f / 2 + s, m = o - (s + 28 + 36), y = e.group().addClass("node-cog").addClass("node-toolbar");
    y.rect(f + 14, s * 2 + 10).radius((s * 2 + 10) / 2).center(n, m).fill("#ffffff").stroke({ color: "#e3e5ea", width: 1 }), h.forEach((g, b) => {
      const w = p + b * u, x = y.group().addClass(`node-tool-${g.key}`);
      x.circle(s * 2).center(w, m).fill("#ffffff").attr("fill-opacity", 1e-3), kt.drawToolIcon(x, g.key, w, m, g.color), x.attr("pointer-events", "all");
      try {
        x.node.style.cursor = "pointer";
      } catch {
      }
      x.on("mousedown", (v) => {
        v.stopPropagation?.(), g.onPress && g.onPress(v);
      }), x.on("click", (v) => {
        v.stopPropagation?.(), g.onClick?.();
      });
    }), y.attr("pointer-events", "all"), this._nodeCog = y;
    try {
      t.markersContainer?.front?.();
    } catch {
    }
  }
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
      const E = Math.hypot(b, w);
      if (E > 1e-4) return [b / E, w / E];
      const S = Math.hypot(x, v) || 1;
      return [x / S, v / S];
    }, h = (b, w, x) => {
      const v = (b.x || 0) + (b.width || 0) / 2, E = (b.y || 0) + (b.height || 0) / 2, S = w - v, A = x - E;
      if (Math.abs(S) < 1e-3 && Math.abs(A) < 1e-3) return { x: v, y: E };
      const T = S !== 0 ? (b.width || 0) / 2 / Math.abs(S) : 1 / 0, _ = A !== 0 ? (b.height || 0) / 2 / Math.abs(A) : 1 / 0, k = Math.min(T, _);
      return { x: v + S * k, y: E + A * k };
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
    }, f = (b, w) => {
      try {
        return n.point(b, w);
      } catch {
        return { x: s, y: r };
      }
    }, p = (b, w) => {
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
        const A = e.nodes?.allNodes || [];
        for (const T of A) {
          if (!T || T.id === this.id) continue;
          const _ = document.querySelector(`#slateCanvas [data-node-id="${T.id}"]`)?.getBoundingClientRect?.(), k = 14;
          if (_ && b >= _.left - k && b <= _.right + k && w >= _.top - k && w <= _.bottom + k)
            return T;
        }
      } catch {
      }
      return null;
    }, m = (b) => !!b && e.capabilitiesOf?.(b).canConnect === !1, y = (b) => {
      if (t.pointerId != null && b.pointerId !== t.pointerId) return;
      const w = f(b.clientX, b.clientY), x = p(b.clientX, b.clientY), v = m(x) ? null : x;
      if (v && v.options) {
        const E = v.options, S = (E.x || 0) + (E.width || 0) / 2, A = (E.y || 0) + (E.height || 0) / 2, T = (V, Q, Y, lt) => {
          try {
            const vt = V && V.svgGroup;
            if (vt) {
              const q = Ct(vt, [Y, lt]);
              if (q && isFinite(q[0]) && isFinite(q[1]))
                return { x: q[0], y: q[1] };
            }
          } catch {
          }
          return h(Q, Y, lt);
        }, _ = T(v, E, s, r), k = T(this, this.options, S, A), O = _.x - k.x, P = _.y - k.y, I = Math.hypot(O, P) || 1, C = c(k.x - s, k.y - r, O, P), R = c(_.x - S, _.y - A, -O, -P), N = Math.max(30, Math.min(I * 0.45, 90)), B = k.x + C[0] * N, L = k.y + C[1] * N, W = _.x + R[0] * N, H = _.y + R[1] * N;
        a.plot(
          `M ${k.x} ${k.y} C ${B} ${L} ${W} ${H} ${_.x} ${_.y}`
        );
      } else
        a.plot(`M ${s} ${r} L ${w.x} ${w.y}`);
      if (v !== (d?.node || null) && (u(), v && v.backgroundRect)) {
        const E = v.backgroundRect;
        d = { node: v, _preHiStroke: E.attr("stroke") };
        try {
          E.attr({ stroke: "#007cff", "stroke-dasharray": "8,4", "stroke-opacity": 0.9 });
        } catch {
        }
      }
    }, g = (b) => {
      if (t.pointerId != null && b.pointerId !== t.pointerId) return;
      window.removeEventListener("pointercancel", g, !0), window.removeEventListener("pointermove", y, !0), window.removeEventListener("pointerup", g, !0), this._connectDragging = !1;
      try {
        a.remove(), l?.remove?.(), n.node.querySelectorAll(
          ".connect-drag-line"
        ).forEach((v) => v.remove());
      } catch {
      }
      if (u(), b.type === "pointercancel") return;
      const w = p(b.clientX, b.clientY);
      if (!m(w)) {
        if (w && w.id !== this.id)
          try {
            let x;
            try {
              const v = f(b.clientX, b.clientY), E = w.options || {}, S = se(
                { x: E.x || 0, y: E.y || 0, width: E.width || 1, height: E.height || 1, rotation: E.rotate?.rotationAngle || 0 },
                v
              ), A = dn(S.x, S.y);
              A && (x = { targetAnchor: A });
            } catch {
            }
            this.relationships.addAssociation(w, x);
          } catch {
          }
        else if (!w)
          try {
            const x = f(b.clientX, b.clientY), v = this.options, E = 16, S = x.x >= (v.x || 0) - E && x.x <= (v.x || 0) + (v.width || 0) + E && x.y >= (v.y || 0) - E && x.y <= (v.y || 0) + (v.height || 0) + E;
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
    window.addEventListener("pointermove", y, !0), window.addEventListener("pointerup", g, !0), window.addEventListener("pointercancel", g, !0);
  }
  onDeselected() {
  }
  canUseConnectionHandles() {
    const t = this.options.groupId;
    return (!t || this.slate.getEnteredGroupId() === t || this.slate.getGroupMembers(t).length < 2) && this.slate.options.enabled !== !1 && !this.slate.isReadOnly() && !this.slate.isCommentOnly() && !this.options.isLocked && this.slate.capabilitiesOf?.(this).canConnect !== !1;
  }
  focusFirstConnectionHandle() {
    return !this._connHandlesPinned || !this.connectionHandlesVisible || !this.canUseConnectionHandles() ? !1 : (this.connectionHandles.top?.node.focus(), !0);
  }
  createConnectionHandles() {
    if (this.connectionHandles.container) {
      M(
        "CONNECTION_HANDLES_DEBUG: Handles already exist for",
        this.id
      );
      return;
    }
    M(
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
      for (const e of Dt) this.connectionHandles[e]?.attr("tabindex", 0);
    }), t.on("focusout", (e) => {
      if (!t.node.contains(e.relatedTarget))
        for (const n of Dt) this.connectionHandles[n]?.attr("tabindex", -1);
    }), Co().catch(() => {
    }), Dt.forEach((e) => {
      const n = this.connectionHandles.container;
      if (!n) return;
      const o = n.circle(0).attr({ "fill-opacity": 0 }).addClass("connection-handle-hit"), s = n.circle(0).fill("#007cff").stroke("#ffffff").attr({ role: "button", tabindex: -1, "aria-label": Bc[e] }).addClass(`connection-handle connection-handle-${e}`);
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
  beginNearbyTouchConnection(t) {
    if (!this.connectionHandlesVisible || !this.canUseConnectionHandles()) return !1;
    let e, n = 14;
    for (const r of Dt) {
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
    if (this.slate.isReadOnly() || pt(t)) return;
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
  updateConnectionHandlePositions() {
    const t = this.connectionHandles.container;
    if (!t || !this.connectionHandlesVisible) return;
    const e = this.resizeTarget ?? this.backgroundRect;
    if (!e?.root?.()) return;
    const { x: n, y: o, width: s, height: r } = e.bbox(), { matrix: a, cx: l, cy: c } = this.restingGeometry(e), h = 1 / (t.node.getScreenCTM?.()?.a || 1), d = (globalThis.matchMedia?.("(pointer: coarse)")?.matches ? 4.5 : 9) * h, u = { top: [n + s / 2, o], right: [n + s, o + r / 2], bottom: [n + s / 2, o + r], left: [n, o + r / 2] };
    for (const f of Dt) {
      const p = this.connectionHandles[f];
      if (!p) continue;
      const [m, y] = u[f], g = m * a.a + y * a.c + a.e, b = m * a.b + y * a.d + a.f, w = 12 * h / (Math.hypot(g - l, b - c) || 1), x = g + (g - l) * w, v = b + (b - c) * w;
      p.radius(4.5 * h).center(x, v).attr("stroke-width", 1.5 * h), p.prev()?.radius(d).center(x, v);
    }
  }
  wireConnectionHandleHover() {
    this.svgGroup && (this.svgGroup.on("mouseenter", () => {
      this.slate._hoverNode = this, this.revealConnHandlesOnHover();
    }), this.svgGroup.on("mouseleave", () => this.scheduleConnHandlesHide()));
  }
  revealConnHandlesOnHover(t = !1) {
    if (!this.canUseConnectionHandles()) return;
    const e = this.slate, n = e?._connHoverOwner;
    t && n !== this || this.isDragging || (n && n !== this && n.releaseConnHover(), e && (e._connHoverOwner = this), this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), this.connectionHandlesVisible || this.showConnectionHandles());
  }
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
  hideHandlesForDrag() {
    this._handlesHiddenForDrag || (this._handlesHiddenForDrag = !0, this.slate.frameGestureStart?.("drag"), this.slate.disableNodeResizeRotate(this), this.hideConnectionHandles(), this.slate.getSelectedNodes?.().forEach((t) => {
      t !== this && t.hideConnectionHandles?.();
    }));
  }
  showConnectionHandles() {
    this._removed || (this.connectionHandles.container || this.createConnectionHandles(), M(
      "CONNECTION_HANDLES_DEBUG: Showing connection handles for",
      this.id
    ), this.connectionHandlesVisible = !0, this.connectionHandles.container?.attr("aria-hidden", !this._connHandlesPinned), this.connectionHandles.container && this.connectionHandles.container.show(), this.updateConnectionHandlePositions());
  }
  hideConnectionHandles() {
    this.connectionHandles.container && (M(
      "CONNECTION_HANDLES_DEBUG: Hiding connection handles for",
      this.id
    ), this.connectionHandlesVisible = !1, this.connectionHandles.container && this.connectionHandles.container.hide(), this.hideConnectionPreview());
  }
  restingGeometry(t) {
    const e = t.bbox(), n = t.root().screenCTM();
    let o;
    const s = vr(t.node);
    if (s) {
      const l = new ie(s);
      o = n.inverseO().multiplyO(l);
    } else
      o = n.inverseO().multiplyO(t.screenCTM());
    const r = e.x + e.width / 2, a = e.y + e.height / 2;
    return { matrix: o, cx: r * o.a + a * o.c + o.e, cy: r * o.b + a * o.d + o.f };
  }
  showConnectionPreview(t) {
    if (this._previewWanted = t, on) return on.showPlugPreview(this, t);
    Co().then((e) => this._previewWanted === t && e.showPlugPreview(this, t), () => {
    });
  }
  hideConnectionPreview() {
    this._previewWanted = void 0, this.connectionPreview?.container && (this.connectionPreview.container.remove(), this.connectionPreview = void 0);
  }
  enableConnectionHandles() {
    this.canUseConnectionHandles() && (M(
      "CONNECTION_HANDLES_DEBUG: enableConnectionHandles called for",
      this.id
    ), this._connHandlesPinned = !0, this._connHandleHideTimer && (clearTimeout(this._connHandleHideTimer), this._connHandleHideTimer = null), !(this.isDragging && this._handlesHiddenForDrag) && this.showConnectionHandles());
  }
  disableConnectionHandles() {
    M(
      "CONNECTION_HANDLES_DEBUG: disableConnectionHandles called for",
      this.id
    ), this._connHandlesPinned = !1, this.hideConnectionHandles();
  }
  isConnectionHandlesEnabled() {
    return this.connectionHandlesVisible;
  }
  createConnectedNode(t, e = !1) {
    M(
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
      const h = l * Math.cos(a) - c * Math.sin(a), d = l * Math.sin(a) + c * Math.cos(a), u = this.resizeTarget ?? this.backgroundRect, { matrix: f, cx: p, cy: m } = this.restingGeometry(u), y = u.bbox(), g = y.x + y.width / 2, b = y.y + y.height / 2;
      let w, x;
      switch (t) {
        case "top":
          w = g, x = y.y;
          break;
        case "right":
          w = y.x + y.width, x = b;
          break;
        case "bottom":
          w = g, x = y.y + y.height;
          break;
        case "left":
          w = y.x, x = b;
          break;
      }
      const v = ([N, B], { a: L, b: W, c: H, d: V, e: Q, f: Y }) => [N * L + B * H + Q, N * W + B * V + Y], [E, S] = v([w, x], f), A = Math.sqrt(
        Math.pow(E - p, 2) + Math.pow(S - m, 2)
      ), T = A, _ = A + s + T, k = p + h * _, O = m + d * _, P = k - n / 2, I = O - o / 2, C = this.cloneNodeOptions(P, I, r), R = this.slate.addNode(C);
      if (!R) {
        console.error("CONNECTION_HANDLES_DEBUG: Failed to create new node");
        return;
      }
      M(
        "CONNECTION_HANDLES_DEBUG: Created new node",
        R.id,
        "at",
        P,
        I
      ), this.hideConnectionPreview(), R.announcedByCreator = !0, R.ready.then(() => {
        this._destroyed || this.slate.getNode(this.id) !== this || this.slate.getNode(R.id) !== R || (this.connectToNode(R), this.canUseConnectionHandles() ? this.beginNamingCreatedNode(R, e ? "keyboard" : "plug") : this.slate.announce(`Node added: ${R.options.text || "(unnamed)"}`));
      }).catch((N) => console.error("Could not connect the new note", N));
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
kt.CLICK_SLOP = 0.5;
let fe = kt;
function Uc(i, t) {
  if (!i) return !1;
  const e = (n) => n ? `${n.x},${n.y}` : "";
  return i.childId === t.childId && e(i.targetPoint) === e(t.targetPoint);
}
class Wc {
  constructor(t) {
    this.nodes = /* @__PURE__ */ new Map(), this.unbuilt = /* @__PURE__ */ new Set(), this.slate = t;
  }
  add(t = {}) {
    if (t.id || (t.id = this.generateId()), this.nodes.has(t.id))
      return console.warn(`Node with id "${t.id}" already exists`), this.nodes.get(t.id);
    const e = new fe(t, this.slate);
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
  building() {
    return Array.from(this.unbuilt);
  }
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
  setOrder(t) {
    const e = t.filter((o, s) => this.nodes.has(o) && t.indexOf(o) === s), n = Array.from(this.nodes.keys()).filter((o) => !e.includes(o));
    this.nodes = new Map([...e, ...n].map((o) => [o, this.nodes.get(o)]));
  }
  applyOrder(t) {
    const e = Array.from(this.nodes.keys()), n = t.filter((a, l) => this.nodes.has(a) && t.indexOf(a) === l), o = new Set(n);
    let s = 0;
    const r = e.map((a) => o.has(a) ? n[s++] : a);
    this.nodes = new Map(r.map((a) => [a, this.nodes.get(a)])), this.nodes.forEach((a) => a.svgGroup?.front?.()), this.slate?.keepFramesBehind?.(), this.slate?.keepLinesUnderNotes?.();
  }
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
  destroy() {
    this.clear(), this.slate = null;
  }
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
        if (h === r && Uc(d, t)) return;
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
const _o = (i) => typeof i == "boolean", Yc = {
  isCategory: _o,
  categoryName: (i) => typeof i == "string" && i.trim().length > 0 && i.length <= 200,
  ...Object.fromEntries(Object.values(ti).map((i) => [i, _o]))
};
class Zc {
  constructor(t) {
    this.slate = t;
  }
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
  onNodeOptionsChanged(t) {
    const e = this.slate.nodes.one(t.data.id);
    if (e) {
      for (const [n, o] of Object.entries(t.data.options || {})) {
        const s = Yc[n];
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
      if (r != null && !Xc(r)) {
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
      M("Multi-select copy:", t.data);
    else if (t.data.id && t.data.options && !t.data.nodeOptions)
      this.slate.nodes.one(t.data.id) && this.slate.nodes.add({
        ...t.data.options,
        x: t.data.targetXPos || 100,
        y: t.data.targetYPos || 100
      });
    else {
      let e = t.data.nodeOptions;
      Array.isArray(e) || (e = [e]), e.filter(Boolean).forEach((n) => {
        this.slate.nodes.one(n.id) || this.slate.nodes.add(rt(n));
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
    this.slate.options.containerStyle.backgroundEffect = t.data.effect, M("Background effect changed:", t.data.effect);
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
  async onSlateReplaced(t) {
    const e = t.data?.snapshot;
    e && await xe(e, this.slate, !1, !0);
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
  onNodePaintChanged(t) {
    pc(this.slate, t);
  }
  onNodeTypeChanged(t) {
    Oc(this.slate, t);
  }
  onNodeArtworkChanged(t) {
    Rc(this.slate, t);
  }
  onSlateInfographicChanged(t) {
    const e = t.data?.infographic;
    e && typeof e == "object" && !Array.isArray(e) ? this.slate.options.infographic = e : delete this.slate.options.infographic;
  }
  onSlateHuddleChanged(t) {
    t.data.huddleType != null && (this.slate.options.huddleType = t.data.huddleType), t.data.huddleEnabled != null && (this.slate.options.huddleEnabled = t.data.huddleEnabled);
  }
}
const jc = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+eE-]*$/;
function Xc(i) {
  if (typeof i != "string" || i.length > 2e5) return !1;
  const t = i.trim();
  return /^[Mm]/.test(t) ? jc.test(t) : /^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(t);
}
const Vc = 40, Qt = "data-sb-moving";
class us {
  constructor(t, e = {}) {
    this._shadowsBack = null, this.isEnabled = !1, this.controlsContainer = null, this._moved = null, this._wheelHandler = null, this._touchPan = null, this._viewOnlyMouse = null, this.slate = t, this.canvas = t.canvas, this.options = {
      enabled: !0,
      panning: !0,
      pinchZoom: !0,
      wheelZoom: !0,
      panButton: 1,
      oneFingerPan: !1,
      margins: !1,
      zoomFactor: 0.3,
      zoomMin: 0.1,
      zoomMax: 10,
      wheelZoomDeltaModeLinePixels: 17,
      wheelZoomDeltaModeScreenPixels: 53,
      momentum: !0,
      momentumSlowdown: 0.8,
      showControls: !1,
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
      this.isEnabled = !0, this.options.onPanStart && this.canvas.on("panStart", this.options.onPanStart), this.options.onPan && this.canvas.on("panning", this.options.onPan), this.options.onPanEnd && this.canvas.on("panEnd", this.options.onPanEnd), this.options.onZoom && this.canvas.on("zoom", this.options.onZoom), this.options.showControls && this.createZoomControls(), M("PanZoom initialized successfully with svg.panzoom.js");
    } catch (t) {
      console.warn("Failed to initialize pan/zoom:", t);
    }
  }
  viewMoving() {
    const t = this.canvas?.node;
    !t?.setAttribute || !t.hasAttribute(Qt) && t.querySelectorAll('[filter*="drop-shadow"], [filter^="url(#sb-elev-"], [filter^="url(#sb-glow-"]').length < Vc || (t.setAttribute(Qt, ""), clearTimeout(this._shadowsBack), this._shadowsBack = setTimeout(() => t.removeAttribute(Qt), 180));
  }
  pansByTouch() {
    return this.isEnabled && this.options.panning !== !1;
  }
  attachTouchPan() {
    const t = this.canvas.node;
    if (!t || typeof t.addEventListener != "function" || this._touchPan) return;
    let e = null, n = !1, o = null, s = null;
    const r = () => {
      o && (o.removeEventListener("touchmove", h), o.removeEventListener("touchend", d), o.removeEventListener("touchcancel", d), o = null);
    }, a = (u) => {
      r(), e && (e = null, n && (n = !1, this.canvas.dispatch("panEnd", { event: u })));
    }, l = (u) => {
      const f = u.target === t || !!this.slate?.isReadOnly?.() && !this.slate?.viewOnlyMoverAt?.(u.target) && !this.slate?.viewOnlyEditorAt?.(u.target) || !!this.slate?.fingerPansAt?.(u.target);
      if (!this.pansByTouch() || u.touches.length !== 1 || !f || u.defaultPrevented) {
        a(u);
        return;
      }
      const p = u.touches[0];
      e = { id: p.identifier, x: p.clientX, y: p.clientY }, n = !1, r(), u.target && u.target !== document && (o = u.target, o.addEventListener("touchmove", h, { passive: !1 }), o.addEventListener("touchend", d), o.addEventListener("touchcancel", d));
    }, c = (u) => {
      if (!e) return;
      const f = u.touches.length === 1 && u.touches[0].identifier === e.id ? u.touches[0] : null;
      if (!f) {
        a(u);
        return;
      }
      const p = f.clientX - e.x, m = f.clientY - e.y;
      if (!n && Math.hypot(p, m) < 6) return;
      u.cancelable && u.preventDefault(), n || (n = !0, this.canvas.dispatch("panStart", { event: u }));
      const y = this.canvas.viewbox(), g = t.getBoundingClientRect(), b = y.width / (g.width || y.width), w = { x: y.x - p * b, y: y.y - m * b, width: y.width, height: y.height };
      e.x = f.clientX, e.y = f.clientY, this.canvas.dispatch("panning", { box: w, event: u }).defaultPrevented || this.canvas.viewbox(w.x, w.y, w.width, w.height);
    }, h = (u) => {
      u !== s && (s = u, c(u));
    }, d = (u) => {
      u !== s && (s = u, a(u));
    };
    t.addEventListener("touchstart", l, { passive: !0 }), document.addEventListener("touchmove", h, { passive: !1 }), document.addEventListener("touchend", d), document.addEventListener("touchcancel", d), this._touchPan = { start: l, move: h, end: d, unfollow: r }, this.attachViewOnlyMousePan(t);
  }
  attachViewOnlyMousePan(t) {
    this._viewOnlyMouse || (this._viewOnlyMouse = (e) => {
      if (e.button !== 0 || !this.pansByTouch() || !this.slate?.isReadOnly?.() || this.slate?.viewOnlyMoverAt?.(e.target) || this.slate?.viewOnlyEditorAt?.(e.target)) return;
      let n = { x: e.clientX, y: e.clientY }, o = !1;
      const s = (a) => {
        const l = a.clientX - n.x, c = a.clientY - n.y;
        if (!o && Math.hypot(l, c) < 4) return;
        a.preventDefault(), o || (o = !0, this.canvas.dispatch("panStart", { event: a }));
        const h = this.canvas.viewbox(), d = t.getBoundingClientRect(), u = h.width / (d.width || h.width), f = { x: h.x - l * u, y: h.y - c * u, width: h.width, height: h.height };
        n = { x: a.clientX, y: a.clientY }, this.canvas.dispatch("panning", { box: f, event: a }).defaultPrevented || this.canvas.viewbox(f.x, f.y, f.width, f.height);
      }, r = (a) => {
        document.removeEventListener("mousemove", s), document.removeEventListener("mouseup", r), o && this.canvas.dispatch("panEnd", { event: a });
      };
      document.addEventListener("mousemove", s), document.addEventListener("mouseup", r);
    }, t.addEventListener("mousedown", this._viewOnlyMouse));
  }
  detachTouchPan() {
    this._viewOnlyMouse && (this.canvas.node?.removeEventListener?.("mousedown", this._viewOnlyMouse), this._viewOnlyMouse = null), this._touchPan && (this._touchPan.unfollow(), this.canvas.node?.removeEventListener?.("touchstart", this._touchPan.start), document.removeEventListener("touchmove", this._touchPan.move), document.removeEventListener("touchend", this._touchPan.end), document.removeEventListener("touchcancel", this._touchPan.end), this._touchPan = null);
  }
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
        const u = s / d, f = n.height / n.width * u, p = e.clientX - o.left, m = e.clientY - o.top, y = n.x + p * r, g = n.y + m * (n.height / o.height || r), b = y - p / s * u, w = g - m / (o.height || s) * f;
        this.canvas.viewbox(b, w, u, f);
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
  zoomIn() {
    if (this.isEnabled) {
      const t = this.getZoom();
      this.canvas.zoom(t * 1.25);
    }
  }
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
      const E = v.options.x ?? 0, S = v.options.y ?? 0, A = v.options.width ?? 100, T = v.options.height ?? 60;
      e = Math.min(e, E), n = Math.min(n, S), o = Math.max(o, E + A), s = Math.max(s, S + T);
    }
    if (!isFinite(e)) return;
    const r = 50, a = this.getViewportSize(), l = a.w / a.h, c = this.slate?.boardChromes instanceof Set ? [...this.slate.boardChromes] : [];
    let h = e, d = n, u = o, f = s, p = 0, m = 0, y = 0, g = 0, b = 1;
    for (let v = 0; v < (c.length ? 4 : 1); v++) {
      h = e, d = n, u = o, f = s;
      for (const _ of c) {
        let k = null;
        try {
          k = _.box(b);
        } catch {
          k = null;
        }
        !k || ![k.x, k.y, k.width, k.height].every(Number.isFinite) || (h = Math.min(h, k.x), d = Math.min(d, k.y), u = Math.max(u, k.x + k.width), f = Math.max(f, k.y + k.height));
      }
      y = u - h, g = f - d;
      const E = y + r * 2, S = g + r * 2, A = E / S;
      p = E, m = S, A > l ? m = p / l : p = m * l, p < a.w && (p = a.w, m = a.h);
      const T = a.w / p;
      if (Math.abs(T - b) < 5e-3) break;
      b = T;
    }
    const w = h + y / 2, x = d + g / 2;
    this.canvas.viewbox(
      w - p / 2,
      x - m / 2,
      p,
      m
    );
  }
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
      const h = c.options.x ?? 0, d = c.options.y ?? 0, u = c.options.width ?? 100, f = c.options.height ?? 60;
      n = Math.min(n, h), o = Math.min(o, d), s = Math.max(s, h + u), r = Math.max(r, d + f);
    }
    if (!isFinite(n)) return;
    const a = (n + s) / 2, l = (o + r) / 2;
    this.canvas.viewbox(a - e.width / 2, l - e.height / 2, e.width, e.height);
  }
  getZoom() {
    if (!this.isEnabled) return 1;
    try {
      return this.canvas.zoom() || 1;
    } catch {
      return 1;
    }
  }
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
      clearTimeout(this._shadowsBack), this.canvas.node?.removeAttribute?.(Qt), this.removeZoomControls(), this.isEnabled = !1;
    }
  }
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
class fs {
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
  bindEvents() {
    const t = this.slate.canvas;
    t && t.on("pointerdown.multiselect", (e) => {
      if (!this.options.enabled || this.slate.isReadOnly?.() || pt(e)) return;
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
  selectNodesInRect(t, e, n, o, s) {
    const r = [], a = this.slate.nodes.allNodes;
    for (const l of a)
      try {
        const c = l.options, h = c.x ?? 0, d = c.y ?? 0, u = c.width ?? 0, f = c.height ?? 0;
        h < t + n && h + u > t && d < e + o && d + f > e && r.push(l);
      } catch {
      }
    r.length > 0 && (this.slate.selectNodes(r, s), this.slate._rubberBandSelectedAt = Date.now(), M(
      "MULTISELECT_DEBUG: Selected",
      r.length,
      "nodes in rectangle"
    ));
  }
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
  deleteSelected() {
    const t = this.slate.getSelectedNodes();
    for (const e of t)
      this.slate.mayDelete?.(e) !== !1 && this.slate.removeNode(e.id);
    this.slate.clearSelection();
  }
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
class ps {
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
  show() {
    this.isVisible || (this.isVisible = !0, this.render());
  }
  hide() {
    this.isVisible = !1, this.gridGroup && (this.gridGroup.remove(), this.gridGroup = null);
  }
  destroy() {
    this.hide();
  }
  toggle() {
    this.isVisible ? this.hide() : this.show();
  }
  isShown() {
    return this.isVisible;
  }
  snapPoint(t, e) {
    if (!this.options.snapToGrid) return { x: t, y: e };
    const n = this.options.gridSize;
    return {
      x: Math.round(t / n) * n,
      y: Math.round(e / n) * n
    };
  }
  updateOptions(t) {
    Object.assign(this.options, t), this.isVisible && (this.hide(), this.show());
  }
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
function ms(i, t) {
  return i !== "designTools" || t <= $n ? null : `The file is ${(t / 1048576).toFixed(1)} MB, over the ${$n / 1048576} MB design tools take; it may not import.`;
}
const gs = (i) => _e(i) !== "canvas" || !!i.a11y || !!i.embedFonts?.length;
function _e(i) {
  return wr.includes(i.mode) ? i.mode : "canvas";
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
    const l = ko(n, e);
    l.setAttribute("data-background", ""), l.setAttribute("fill", o);
    let c = null;
    const h = Jc(t);
    if (t?.backgroundColorAsGradient && h.length > 1) {
      const d = t.backgroundGradientType === "radial", u = n.createElementNS(et, d ? "radialGradient" : "linearGradient");
      u.setAttribute("id", "sb-export-background");
      const f = Number(t.backgroundGradientAngle);
      if (!d && t.backgroundGradientAngle != null && Number.isFinite(f)) {
        const p = f * Math.PI / 180, [m, y] = [Math.sin(p) / 2, -Math.cos(p) / 2], g = (b) => String(Math.round(b * 1e3) / 1e3);
        u.setAttribute("x1", g(0.5 - m)), u.setAttribute("y1", g(0.5 - y)), u.setAttribute("x2", g(0.5 + m)), u.setAttribute("y2", g(0.5 + y));
      } else if (!d) {
        const p = t.backgroundGradientStrategy;
        u.setAttribute("x2", p === "vertical" ? "0" : "1"), u.setAttribute("y2", p === "horizontal" ? "0" : "1");
      }
      for (const { offset: p, color: m, opacity: y } of h) {
        const g = n.createElementNS(et, "stop");
        g.setAttribute("offset", String(p)), g.setAttribute("stop-color", m), y !== void 0 && y < 1 && g.setAttribute("stop-opacity", String(y)), u.appendChild(g);
      }
      c = n.createElementNS(et, "defs"), c.appendChild(u), i.insertBefore(c, i.firstChild), l.setAttribute("fill", "url(#sb-export-background)");
    }
    i.insertBefore(l, c ? c.nextSibling : i.firstChild), s = l;
  }
  const r = t?.backgroundGrain, a = Number(r?.opacity);
  if (r && Number.isFinite(a) && a > 0) {
    const l = (m, y, g, b) => typeof m == "number" && Number.isFinite(m) ? Math.min(Math.max(m, y), g) : b, c = n.createElementNS(et, "filter");
    c.setAttribute("id", "sb-export-grain"), c.setAttribute("filterUnits", "userSpaceOnUse"), ["x", "y", "width", "height"].forEach((m, y) => c.setAttribute(m, String(e[y])));
    const h = n.createElementNS(et, "feTurbulence");
    h.setAttribute("type", "fractalNoise"), h.setAttribute("baseFrequency", String(l(r.frequency, 0.2, 2, 0.9))), h.setAttribute("numOctaves", "2"), h.setAttribute("seed", String(Math.round(l(r.seed, 0, 9999, 1)))), h.setAttribute("stitchTiles", "stitch");
    const d = n.createElementNS(et, "feColorMatrix");
    d.setAttribute("type", "saturate"), d.setAttribute("values", "0"), c.append(h, d);
    const u = n.createElementNS(et, "defs");
    u.appendChild(c);
    const f = ko(n, e);
    f.setAttribute("data-background-grain", ""), f.setAttribute("filter", "url(#sb-export-grain)"), f.setAttribute("opacity", String(Math.min(a, 0.3))), f.setAttribute("pointer-events", "none");
    const p = s ? s.nextSibling : i.firstChild;
    i.insertBefore(u, p), i.insertBefore(f, u.nextSibling);
  }
}
function qc(i) {
  i.querySelectorAll("g[data-sb-backdrop]").forEach((t) => t.remove());
}
function ko(i, t) {
  const e = i.createElementNS(et, "rect");
  return e.setAttribute("x", String(t[0])), e.setAttribute("y", String(t[1])), e.setAttribute("width", String(t[2])), e.setAttribute("height", String(t[3])), e;
}
function Jc(i) {
  const t = Array.isArray(i?.backgroundGradientStops) ? i.backgroundGradientStops.filter((n) => n && sn.test(String(n.color).trim()) && Number.isFinite(n.offset)).map((n) => ({ offset: Math.min(Math.max(n.offset, 0), 1), color: String(n.color).trim(), ...Number.isFinite(n.opacity) ? { opacity: Math.min(Math.max(n.opacity, 0), 1) } : {} })) : [];
  if (t.length > 1) return t;
  const e = Array.isArray(i?.backgroundGradientColors) ? i.backgroundGradientColors.filter((n) => sn.test(String(n))) : [];
  return e.map((n, o) => ({ offset: o / (e.length - 1), color: n }));
}
const Fe = "data-export-omit", Qc = "data-export-never";
function th(i) {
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
function eh(i, t, e) {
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
function Rn(i, t = {}, e) {
  return Nn(i, t, [], e);
}
function Nn(i, t, e, n, o) {
  const s = i.canvas;
  if (!s) {
    const a = "";
    return n?.(a), a;
  }
  const r = th(i);
  try {
    for (const m of r) m.setAttribute(Fe, "");
    let a;
    try {
      a = s.node.cloneNode(!0);
    } finally {
      for (const m of r) m.removeAttribute(Fe);
    }
    const l = [
      '[class*="svg_select"]',
      ".connection-handle",
      ".connection-handle-hit",
      ".sb-entered-group",
      ".connector-handle",
      ".connector-handle-glyph",
      "[data-sb-effect]",
      ".line-tool-preview",
      ".line-tool-tip",
      ".comment-badge",
      ".node-link-badge",
      ".media-note-player",
      ".media-note-close",
      ".media-note-open",
      ".node-cog",
      ".node-toolbar",
      ".line-cog",
      ".line-toolbar",
      "#slate-coordinates",
      '[connectortype="hitarea"]',
      `[${Qc}]`,
      `[${Fe}]`
    ];
    for (const m of Array.from(a.querySelectorAll(`[${ae}]`))) m.removeAttribute(ae);
    for (const m of l)
      a.querySelectorAll(m).forEach((g) => g.remove());
    const c = eh(i, a, !!(t.backgroundOnly || t.nodes));
    if (t.noBackground) {
      const m = a.querySelector("rect[data-background]");
      m && m.remove();
    }
    if (t.backgroundOnly)
      a.querySelectorAll("[data-node-id]").forEach((y) => y.remove());
    else if (t.nodes) {
      const m = new Set(
        t.nodes.map((g) => typeof g == "string" ? g : g.id)
      );
      a.querySelectorAll("[data-node-id]").forEach((g) => {
        const b = g.getAttribute("data-node-id");
        b && !m.has(b) && g.remove();
      });
    }
    const h = t.frame, d = !!(h && [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.width > 0 && h.height > 0);
    if (d) {
      a.setAttribute("viewBox", `${h.x} ${h.y} ${h.width} ${h.height}`);
      const m = t.size && /^\d+(?:\.\d+)?(?:in|cm|mm|pt|px)?$/.test(t.size.width) && /^\d+(?:\.\d+)?(?:in|cm|mm|pt|px)?$/.test(t.size.height) ? t.size : null;
      a.setAttribute("width", m ? m.width : String(h.width)), a.setAttribute("height", m ? m.height : String(h.height)), a.setAttribute("preserveAspectRatio", "xMidYMid meet");
    }
    if (!d) try {
      const m = a.querySelectorAll("[data-node-id]");
      if (m.length > 0) {
        let g = 1 / 0, b = 1 / 0, w = -1 / 0, x = -1 / 0;
        for (const v of Array.from(m)) {
          const E = v.getAttribute("data-node-id"), A = i.nodes?.one?.(E)?.options;
          if (!A) continue;
          const T = A.x || 0, _ = A.y || 0, k = A.width || 0, O = A.height || 0, P = Number(
            typeof A.rotate == "object" ? A.rotate?.rotationAngle : A.rotate
          ) || 0;
          if (P) {
            const I = T + k / 2, C = _ + O / 2, R = P * Math.PI / 180, N = Math.cos(R), B = Math.sin(R);
            for (const [L, W] of [
              [T, _],
              [T + k, _],
              [T + k, _ + O],
              [T, _ + O]
            ]) {
              const H = L - I, V = W - C, Q = I + H * N - V * B, Y = C + H * B + V * N;
              g = Math.min(g, Q), b = Math.min(b, Y), w = Math.max(w, Q), x = Math.max(x, Y);
            }
          } else
            g = Math.min(g, T), b = Math.min(b, _), w = Math.max(w, T + k), x = Math.max(x, _ + O);
        }
        for (const v of c)
          g = Math.min(g, v.x), b = Math.min(b, v.y), w = Math.max(w, v.x + v.width), x = Math.max(x, v.y + v.height);
        if (isFinite(g) && w > g) {
          const v = w - g + 80, E = x - b + 40 * 2;
          a.setAttribute(
            "viewBox",
            `${g - 40} ${b - 40} ${v} ${E}`
          ), a.setAttribute("width", String(Math.round(v))), a.setAttribute("height", String(Math.round(E))), a.setAttribute("preserveAspectRatio", "xMidYMid meet");
        }
      }
    } catch {
    }
    t.noBackground ? qc(a) : Kc(a, i.options?.containerStyle);
    const u = _e(t);
    if (u !== "canvas" || t.a11y) {
      const m = Yl();
      m ? m.finishForMode(i, a, { mode: u, embedFonts: t.embedFonts, a11y: t.a11y, keepRoles: t.keepRoles }, e) : e.push(`The ${u} export is not loaded yet, so this is the canvas as drawn: call loadExportModes() first, or use exportSVGFile.`);
    }
    o?.(a);
    let p = new XMLSerializer().serializeToString(a);
    return p = `<?xml version="1.0" encoding="UTF-8"?>
` + p, n?.(p), p;
  } catch (a) {
    console.error("EXPORT_DEBUG: SVG export failed:", a);
    const l = "";
    return n?.(l), l;
  }
}
const To = typeof TextEncoder < "u" ? new TextEncoder() : null, ys = (i) => To ? To.encode(i).length : unescape(encodeURIComponent(i)).length;
function nh(i, t = {}) {
  let e = [];
  return Nn(i, { ...t, mode: "canvas", a11y: void 0, embedFonts: void 0 }, [], void 0, (n) => {
    e = de(n);
  }), e;
}
function bs(i, t = {}) {
  const e = [], n = Nn(i, t, e), o = ys(n), s = ms(_e(t), o);
  return s && e.push(s), { svg: n, bytes: o, warnings: e };
}
async function oh(i, t = {}) {
  const { inlineImages: e, ...n } = t;
  gs(n) && await An();
  const o = bs(i, n);
  if (!e || !o.svg || !pe(o.svg)) return o;
  const s = await On(o.svg), r = ys(s), a = o.warnings.filter((c) => !/linked, not embedded/.test(c) && !/^The file is .* MB/.test(c));
  pe(s) && a.push("Some pictures could not be read and stay linked, not embedded.");
  const l = ms(_e(n), r);
  return l && a.push(l), { svg: s, bytes: r, warnings: a };
}
const He = Object.freeze({ pictures: 40, bytes: 8 * 1024 * 1024, timeoutMs: 5e3 });
function pe(i) {
  return /<image\b[^>]*?\s(?:xlink:)?href="(?!data:)[^"]+"/.test(i);
}
async function On(i, t = globalThis.fetch) {
  if (!t || typeof FileReader > "u") return i;
  const e = /(<image\b[^>]*?\s(?:xlink:)?href=")([^"]+)(")/g, n = /* @__PURE__ */ new Set();
  for (const a of i.matchAll(e)) {
    const l = a[2].replace(/&amp;/g, "&");
    !/^data:/i.test(l) && n.size < He.pictures && n.add(l);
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
    const c = typeof AbortController < "u" ? new AbortController() : null, h = setTimeout(() => c?.abort(), He.timeoutMs);
    try {
      const d = await t(l.href, { mode: "cors", credentials: "omit", signal: c?.signal });
      if (!d.ok) return null;
      const u = await d.blob();
      return !u.size || u.size > He.bytes || !/^image\//.test(u.type) ? null : await new Promise((f) => {
        const p = new FileReader();
        p.onload = () => f(typeof p.result == "string" ? p.result : null), p.onerror = () => f(null), p.readAsDataURL(u);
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
async function vs(i, t = {}, e) {
  const n = t.mode ?? (t.embedFonts?.length ? "portable" : void 0);
  gs({ ...t, mode: n }) && await An();
  const o = Rn(i, { ...t, mode: n, size: void 0 }), s = o && pe(o) ? await On(o) : o;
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
    const d = l * r, u = c * r, f = document.createElement("canvas");
    f.width = d, f.height = u;
    const p = f.getContext("2d");
    t.alpha || (p.fillStyle = i.options.containerStyle?.backgroundColor || "#ffffff", p.fillRect(0, 0, d, u));
    const m = new Image(), y = new Blob([s], {
      type: "image/svg+xml;charset=utf-8"
    }), g = URL.createObjectURL(y);
    return new Promise((b, w) => {
      m.onload = () => {
        if (p.drawImage(m, 0, 0, d, u), URL.revokeObjectURL(g), t.asBinary)
          f.toBlob(
            (x) => {
              const v = x || new Blob();
              e?.(v), b(v);
            },
            "image/png"
          );
        else {
          const x = f.toDataURL("image/png"), v = t.base64 ? x.split(",")[1] : x;
          e?.(v), b(v);
        }
      }, m.onerror = (x) => {
        URL.revokeObjectURL(g), console.error("EXPORT_DEBUG: PNG rendering failed:", x);
        const v = t.asBinary ? new Blob() : "";
        e?.(v), b(v);
      }, m.src = g;
    });
  } catch (a) {
    console.error("EXPORT_DEBUG: PNG export failed:", a);
    const l = t.asBinary ? new Blob() : "";
    return e?.(l), l;
  }
}
const ih = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  exportPNG: vs,
  exportSVG: Rn,
  exportSVGFile: oh,
  exportSVGReport: bs,
  fontsUsed: nh,
  hasOutsidePictures: pe,
  inlinePictures: On,
  loadExportModes: An
}, Symbol.toStringTag, { value: "Module" })), sh = /* @__PURE__ */ new Set([4401, 4403]);
function rh(i) {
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
function ah(i) {
  if (typeof i != "string" || !i) return null;
  const t = i.indexOf(".");
  if (t <= 0) return null;
  const e = rh(i.slice(0, t));
  if (!e) return null;
  try {
    const n = JSON.parse(e);
    return !n || typeof n != "object" || n.v !== 2 ? null : {
      v: 2,
      room: typeof n.room == "string" ? n.room : void 0,
      role: n.role === "write" ? "write" : "read",
      exp: typeof n.exp == "number" && Number.isFinite(n.exp) ? n.exp : void 0
    };
  } catch {
    return null;
  }
}
function Mo(i) {
  const t = i && typeof i == "object" ? i : {};
  if (typeof t.token == "string" && t.token) {
    const n = ah(t.token), o = typeof t.exp == "number" && Number.isFinite(t.exp) ? t.exp : n?.exp ?? null;
    return {
      params: { token: t.token },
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
    role: "write",
    exp: null,
    kind: Object.keys(e).length ? "legacy" : "none"
  };
}
function lh(i) {
  if (!i || typeof i != "object") return null;
  const t = i, e = t.websocketParams && typeof t.websocketParams == "object" ? t.websocketParams : t;
  return typeof e.token == "string" && e.token || typeof e.bearer == "string" && e.bearer ? e : null;
}
function dt(i, t) {
  if (i.t !== t.t) return i.t - t.t;
  if (i.c !== t.c) return i.c - t.c;
  const e = i.k ?? "", n = t.k ?? "";
  return e < n ? -1 : e > n ? 1 : 0;
}
const nt = "onSlateReplaced", Ro = /* @__PURE__ */ new Set([
  "onZoom",
  "onCanvasMove",
  "onFollowMeChanged",
  "onSlateFollowMeChanged",
  "onSlateHuddleChanged",
  "onCursorMoved",
  "onPresenceChanged",
  "onMouseMoved"
]);
function $t(i, t) {
  return {
    t: typeof t.timestamp == "number" ? t.timestamp : 0,
    c: typeof t.clientID == "number" ? t.clientID : 0,
    k: i
  };
}
function No(i) {
  if (i.type !== "addRelationship" && i.type !== "removeRelationship") return null;
  const t = i.data?.id;
  return typeof t == "string" && t ? t : null;
}
const Oo = (i, t) => dt($t(i.key, i.pkg), $t(t.key, t.pkg)), ot = "onNoteTraded", ch = 5e3, $e = (i) => "trade:" + i;
function te(i, t) {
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
const hh = 500;
function Po(i) {
  return `${i.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
}
const dh = 2 * 60 * 1e3, Io = 60 * 1e3, Do = 3, Lo = 30 * 1e3;
function uh(i, t) {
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
function fh(i) {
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
const Ue = /* @__PURE__ */ new Set(["onNodeToFront", "onNodeToBack"]), zo = "node-order";
class ws {
  constructor(t, e = {}) {
    this.doc = null, this.provider = null, this.collabMap = null, this.awareness = null, this.isConnected = !1, this.clientID = 0, this.cursorElements = /* @__PURE__ */ new Map(), this._cursorMoveHandler = null, this._cursorTrackingNode = null, this._cursorSweepTimer = null, this._cursorLastSeen = /* @__PURE__ */ new Map(), this.clock = 0, this.baseline = null, this.applying = null, this.synced = !1, this.trades = /* @__PURE__ */ new Map(), this.tradeTruth = /* @__PURE__ */ new Map(), this.tradesThrough = 0, this.tradeLines = /* @__PURE__ */ new Map(), this.tradeFixTimer = null, this.ownTrades = /* @__PURE__ */ new Map(), this.fromRecord = /* @__PURE__ */ new Set(), this.lineStamps = /* @__PURE__ */ new Map(), this.hostChangeAt = 0, this.credentials = Mo(void 0), this.role = "write", this.renewTimer = null, this.renewing = null, this.renewAsk = 0, this.authFailures = 0, this.relayGaveUp = !1, this.renewedInPlace = !1, this.heldForRoom = [], this._relayRefusedSaid = !1, this.slate = t, this.options = {
      wsUrl: "ws://localhost:1234",
      roomName: "default-slate",
      userName: "",
      userColor: "#" + Math.floor(Math.random() * 16777215).toString(16),
      ...e
    };
  }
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
      o && (this.userBaseData = o, o.websocketUrl && (this.options.wsUrl = o.websocketUrl), o.websocketParams && (this.options.wsParams = o.websocketParams), typeof o.refreshWebsocketParams == "function" && (this.options.refreshWebsocketParams = o.refreshWebsocketParams), o.userName && (this.options.userName = o.userName), o.color && (this.options.userColor = o.color), o.personKey && (this.options.personKey = String(o.personKey))), this.useCredentials(this.options.wsParams), this.collabMap = uh(this.doc.getMap("collabPackages"), () => this.canWriteRoom()), this.collabMap.observe((l) => {
        l.transaction.local || this.applyRemoteChanges(l.keysChanged);
      });
      const r = fh((l) => this.relayRefused(l));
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
      }, 4e3), M(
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
  invoke(t) {
    const e = Array.isArray(t) ? t : [t];
    for (const n of e)
      this.slate.screenGovernedPackage?.(n.type, n.data) !== null && (this.exe(n), this.slate.recordUndoFor?.(n.type));
  }
  send(t) {
    const e = (Array.isArray(t) ? t : [t]).flatMap((n) => {
      const o = this.slate.screenGovernedPackage?.(n.type, n.data);
      if (o === null) return [];
      const s = o === void 0 || o === n.data ? n : { ...n, data: o };
      if (Ue.has(s.type) && !Array.isArray(s.data?.order)) {
        const r = (this.slate.nodes?.allNodes || []).map((a) => a.id ?? a.options?.id);
        return [{ ...s, data: { ...s.data, order: r } }];
      }
      return [s];
    });
    if (this.collabMap && this.canWriteRoom())
      for (const n of e) this.writeToRoom(n, Po(n));
    else if (this.collabMap && this.role === "read")
      for (const n of e) {
        if (this.heldForRoom.length >= hh) break;
        this.heldForRoom.push({ key: Po(n), pkg: n });
      }
    else
      M(
        "COLLAB_DEBUG: send() before collab init — emitting locally only"
      );
    for (const n of e)
      this.slate.emitSlateChange?.(n.type, n.data);
  }
  writeToRoom(t, e) {
    for (const s of this.fromRecord) te(t, s) !== t && this.fromRecord.delete(s);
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
    const n = { ...t, clientID: this.clientID, timestamp: this.tick() }, o = No(t);
    if (o && this.lineStamps.set(o, { t: n.timestamp, c: this.clientID, k: e }), t.type === "onNodeTextChanged" && typeof t.data?.text == "string" ? this.storeNodeText(e, n) : Ue.has(t.type) ? this.storeNodeOrder(n) : this.collabMap.set(e, n), t.type === "onNodeDeleted") {
      const s = t.data?.id;
      s != null && this.pruneNodePackages(s);
    }
  }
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
      if (a && (!l || dt(a.stamp, l) > 0)) {
        this.run(() => this.rebuildFrom(a));
        return;
      }
      this.dropOlderReplacements(a);
    }
    if (e.length === 0) {
      this.scheduleTradeFix();
      return;
    }
    e.sort(Oo);
    const s = this.latestLabels(n), r = e.some(({ pkg: a }) => !Ro.has(a.type));
    this.run(() => {
      const a = r ? this.beforeRemote() : null, l = this.applyInOrder(e, s), c = () => {
        this.scheduleTradeFix(), r && this.afterRemote(a), this.slate?.viewCull?.refresh();
      };
      if (l) return l.then(c);
      c();
    });
  }
  latestLabels(t) {
    const e = /* @__PURE__ */ new Map();
    return t.size && this.collabMap.forEach((n, o) => {
      if (n.type !== "onNodeTextChanged" || typeof n.data?.text != "string" || !t.has(n.data.id)) return;
      const s = e.get(n.data.id), r = n.timestamp ?? 0;
      (!s || r > s.timestamp || r === s.timestamp && o > s.key) && e.set(n.data.id, { key: o, timestamp: r });
    }), new Map([...e].map(([n, o]) => [n, o.key]));
  }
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
        if (!Object.keys(u).some((f) => f !== "id")) continue;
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
  async rebuildFrom(t) {
    if (!this.collabMap || !this.slate || (await this.slate.whenBuilt?.(), !this.collabMap || !this.slate)) return;
    const e = this.knownBaseline();
    if (e && dt(t.stamp, e) <= 0) return;
    const n = !!this.baseline && this.baseline.c === this.clientID && this.clientID !== 0, o = this.hostChangeAt > 0 && Date.now() - this.hostChangeAt < ch, s = this.beforeRemote(), r = Array.isArray(t.pkg.data?.held) ? t.pkg.data.held : [], a = /* @__PURE__ */ new Map();
    for (const h of [...r, ...this.ownTrades.keys()]) {
      if (typeof h != "string" || a.has(h)) continue;
      const d = this.slate.nodes?.one?.(h);
      a.set(h, d ? z(d.options) : null);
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
      } catch (f) {
        console.warn("COLLAB_DEBUG: A note whose trade is on its way could not be kept:", f);
      }
    }
    await this.dropRoomCards(new Set(a.keys()));
    const l = [], c = /* @__PURE__ */ new Set();
    this.collabMap.forEach((h, d) => {
      !h || h.type === nt || h.type === ot || (l.push({ key: d, pkg: h }), h.type === "onNodeTextChanged" && typeof h.data?.text == "string" && c.add(h.data.id));
    }), l.sort(Oo), await this.applyInOrder(l, this.latestLabels(c)), await this.enforceStaleTrades(), this.afterRemote(s), this.scheduleTradeFix(), (n || o) && this.slate && this.slate.emitSlateChange?.(nt, { action: "superseded" });
  }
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
  whenApplied() {
    return this.applying ?? Promise.resolve();
  }
  beforeRemote() {
    try {
      return this.slate?.undoRedo?.beforeRemote?.() ?? null;
    } catch {
      return null;
    }
  }
  afterRemote(t) {
    try {
      this.slate?.undoRedo?.absorbRemote?.(t);
    } catch (e) {
      console.warn("COLLAB_DEBUG: Undo history could not take in the room's changes:", e);
    }
  }
  settleTrades(t, e) {
    this.absorbLoadedTrades(), this.learnTrades(t, e, !1);
  }
  tradesSettledThrough() {
    return this.absorbLoadedTrades(), this.tradesThrough;
  }
  keepTrade(t) {
    this.tradeTruth.has(t) && this.run(async () => {
      await this.enforceTrade(t);
    });
  }
  tellRoomOfTrade(t) {
    return this.absorbLoadedTrades(), this.trades.has(t) ? (this.staleTrade(t) && this.writeTrades([t]), !0) : !1;
  }
  holdTrade(t, e) {
    this.ownTrades.set(t, (this.ownTrades.get(t) ?? 0) + 1);
    const n = () => {
      const o = (this.ownTrades.get(t) ?? 1) - 1;
      o > 0 ? this.ownTrades.set(t, o) : this.ownTrades.delete(t), this.scheduleTradeFix();
    };
    e.then(n, n);
  }
  noteHostChange(t) {
    Ro.has(t) || (this.hostChangeAt = Date.now());
  }
  roomSynced(t) {
    this.synced = t, t && (this.authFailures = 0), t && this.scheduleTradeFix();
  }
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
          this.tradeTruth.set(a, c ? z(c.options) : null), c && this.fromRecord.add(a);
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
  staleTrade(t) {
    const e = this.trades.get(t);
    if (!e || !this.collabMap) return !1;
    const n = this.collabMap.get($e(t));
    return (n?.type === ot && typeof n.data?.r == "number" ? n.data.r : 0) < e.r;
  }
  staleTradesIn(t) {
    if (this.absorbLoadedTrades(), !this.trades.size || t?.type === ot || t?.type === nt) return [];
    const e = [];
    for (const n of this.trades.keys())
      te(t, n) !== t && this.staleTrade(n) && e.push(n);
    return e;
  }
  screenTraded(t) {
    if (this.absorbLoadedTrades(), !this.trades.size || !t) return t;
    let e = t;
    for (const n of this.trades.keys()) {
      if (!e) break;
      const o = te(e, n);
      o !== e && this.staleTrade(n) && (e = o);
    }
    return e;
  }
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
  scheduleTradeFix() {
    this.tradeFixTimer || !this.synced || !this.collabMap || !this.trades.size || [...this.trades.keys()].some((t) => this.staleTrade(t) && !this.ownTrades.has(t)) && (this.tradeFixTimer = setTimeout(() => {
      this.tradeFixTimer = null, !(!this.synced || !this.collabMap) && this.run(async () => {
        await this.enforceStaleTrades();
        const t = [...this.trades.keys()].filter((e) => this.staleTrade(e) && !this.ownTrades.has(e));
        t.length && this.writeTrades(t);
      });
    }, 1e3 + Math.floor(Math.random() * 1e3)));
  }
  writeTrades(t) {
    if (!this.collabMap || !this.synced || !t.length) return;
    const e = () => {
      for (const n of t) {
        const o = this.trades.get(n);
        if (!o) continue;
        const s = [];
        this.collabMap.forEach((d, u) => {
          if (u === $e(n)) return;
          const f = te(d, n);
          f !== d && s.push([u, f]);
        });
        for (const [d, u] of s)
          u ? this.collabMap.set(d, u) : this.collabMap.delete(d);
        const r = o.as === "card" ? null : this.slate?.nodes?.one?.(n), a = o.as === "card" ? null : this.tradeTruth.get(n), l = r ? z(r.options) : a, c = l ? { type: "onNodeAdded", data: { id: n, nodeOptions: { ...l, id: n }, traded: o.r } } : { type: "onNodeDeleted", data: { id: n, isComment: !1, traded: o.r } };
        this.fromRecord.delete(n);
        const h = `${c.type}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
        if (this.collabMap.set(h, { ...c, clientID: this.clientID, timestamp: this.tick() }), l)
          for (const d of this.tradeLines.get(n) ?? []) {
            const u = `addRelationship_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
            this.collabMap.set(u, { type: "addRelationship", data: { ...d }, clientID: this.clientID, timestamp: this.tick() });
          }
        this.collabMap.set($e(n), {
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
  staleLineChange(t, e) {
    const n = No(e);
    if (!n) return !1;
    const o = $t(t, e), s = this.lineStamps.get(n);
    return s && dt(o, s) < 0 ? !0 : (this.lineStamps.set(n, o), !1);
  }
  tick() {
    return this.knownBaseline(), this.clock = Math.max(Date.now(), this.clock + 1), this.clock;
  }
  sawTime(t) {
    typeof t == "number" && t > this.clock && (this.clock = t);
  }
  knownBaseline() {
    const t = this.slate?.options?.collabBaseline, e = t && typeof t.t == "number" && t.id === this.slate.options.id ? { t: t.t, c: typeof t.c == "number" ? t.c : 0, k: t.k } : null;
    return e && this.sawTime(e.t), this.baseline ? e ? dt(e, this.baseline) > 0 ? e : this.baseline : this.baseline : e;
  }
  documentLoaded() {
    this.baseline && this.knownBaseline() === this.baseline && this.adoptBaseline(this.baseline), this.absorbLoadedTrades(!0);
  }
  adoptBaseline(t) {
    this.baseline = t, this.sawTime(t.t);
    const e = this.slate?.options;
    e && (e.collabBaseline = { id: e.id, t: t.t, c: t.c, k: t.k });
  }
  newestReplacement() {
    let t = null;
    return this.collabMap?.forEach((e, n) => {
      if (e?.type !== nt) return;
      const o = $t(n, e);
      (!t || dt(o, t.stamp) > 0) && (t = { key: n, pkg: e, stamp: o });
    }), t;
  }
  dropOlderReplacements(t) {
    if (!this.collabMap) return;
    const e = this.knownBaseline(), n = [];
    if (this.collabMap.forEach((s, r) => {
      s?.type !== nt || r === t?.key || e && dt($t(r, s), e) < 0 && n.push(r);
    }), n.length === 0) return;
    const o = () => n.forEach((s) => this.collabMap.delete(s));
    try {
      this.doc ? this.doc.transact(o) : o();
    } catch {
    }
  }
  storeNodeOrder(t) {
    const e = () => {
      this.collabMap.forEach((n, o) => {
        o !== zo && Ue.has(n.type) && this.collabMap.delete(o);
      }), this.collabMap.set(zo, t);
    };
    this.doc ? this.doc.transact(e) : e();
  }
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
  clearRemoteCursors() {
    for (const [, t] of this.cursorElements)
      try {
        t.remove();
      } catch {
      }
    this.cursorElements.clear();
  }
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
    this.doc && (this.doc.destroy(), this.doc = null), this.collabMap = null, this.heldForRoom = [], this.awareness = null, this.isConnected = !1, this.synced = !1, this.tradeFixTimer && clearTimeout(this.tradeFixTimer), this.tradeFixTimer = null, this.applying = null, M("COLLAB_DEBUG: Disconnected");
  }
  isCollabConnected() {
    return this.isConnected;
  }
  destroy() {
    this.disconnect(), this.slate = null, this.options = {};
  }
  getClientID() {
    return this.clientID;
  }
  getRole() {
    return this.role;
  }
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
  useCredentials(t) {
    this.options.wsParams = t || void 0, this.credentials = Mo(t);
    const e = this.role;
    return this.role = this.credentials.role, this.credentials.kind === "token" && M(
      "COLLAB_DEBUG: relay token in hand (role " + this.role + ", " + (this.credentials.exp ? Math.round(this.msLeft() / 1e3) + "s left" : "no expiry") + ")"
    ), e !== this.role;
  }
  msLeft() {
    const t = this.credentials.exp;
    return t == null ? 1 / 0 : t * 1e3 - Date.now();
  }
  clearRenewTimer() {
    this.renewTimer && clearTimeout(this.renewTimer), this.renewTimer = null;
  }
  scheduleRenewal(t) {
    if (this.clearRenewTimer(), this.relayGaveUp || !this.refreshFn() || this.credentials.kind !== "token") return;
    const e = this.msLeft();
    if (!Number.isFinite(e)) return;
    const n = t ?? Math.max(5e3, e - dh);
    this.renewTimer = setTimeout(() => {
      this.renewTimer = null, this.renewInPlace();
    }, Math.min(n, 24 * 60 * 60 * 1e3));
  }
  async askHost(t) {
    const e = this.refreshFn();
    return e ? lh(await e(t)) : null;
  }
  async accessChanged() {
    const t = this.renewing;
    return t && await t.catch(() => {
    }), this.renewInPlace("access-changed");
  }
  async renewInPlace(t) {
    if (this.renewing || !this.provider) return;
    const e = this.provider, n = ++this.renewAsk;
    let o;
    try {
      o = await this.askHost(t ?? (this.msLeft() > 0 ? "expiring" : "expired"));
    } catch (r) {
      if (n !== this.renewAsk) return;
      console.warn("COLLAB: could not renew the collaboration token; trying again soon", r), this.provider === e && this.scheduleRenewal(Lo);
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
  connectionClosed(t) {
    if (this.relayGaveUp || this.renewing) return;
    const e = typeof t?.code == "number" ? t.code : 0, n = this.renewedInPlace;
    if (this.renewedInPlace = !1, !(e === 4401 && n && this.credentials.kind === "token" && this.msLeft() > Io)) {
      if (sh.has(e)) {
        if (!this.refreshFn() || this.authFailures >= Do) {
          this.giveUpOnRelay("closed " + e);
          return;
        }
        this.renewAndReconnect(e === 4403 ? "refused" : "expired");
        return;
      }
      this.credentials.kind === "token" && this.refreshFn() && this.msLeft() < Io && this.renewAndReconnect(this.msLeft() > 0 ? "expiring" : "expired");
    }
  }
  reconnect(t) {
    this.renewedInPlace = !1;
    try {
      t.disconnect();
    } catch {
    }
    t.params = { ...this.credentials.params }, t.connect();
  }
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
            }, Lo);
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
  handleRemotePackage(t) {
    M("COLLAB_DEBUG: Received remote package:", t.type);
    const e = this.exe(t);
    return this.options.onReceive?.(t), e;
  }
}
function xs(i, t = 20) {
  const e = i.nodes.allNodes, o = (i.freeNodes?.() ?? e).filter((c) => !c.options.isLocked && i.capabilitiesOf?.(c)?.canMove !== !1);
  if (o.length < 1 || e.length < 2) return;
  const s = (c) => ({
    id: c.id ?? c.options.id,
    x: c.options.x || 0,
    y: c.options.y || 0,
    width: c.options.width || 100,
    height: c.options.height || 60
  }), r = new Set(o), l = xr(o.map(s), e.filter((c) => !r.has(c)).map(s), { gap: t }).filter((c, h) => {
    const d = o[h];
    return c.x !== (d.options.x || 0) || c.y !== (d.options.y || 0);
  });
  l.length && (l.forEach((c) => {
    o.find((d) => (d.id ?? d.options.id) === c.id).position(c.x, c.y);
  }), i.broadcast?.("onNodesMove", { nodes: l }));
}
function Ss(i, t, e, n = !1) {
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
function As(i) {
  return (i.freeNodes?.() ?? i.nodes.allNodes).map((t) => ({
    id: t.id,
    x: t.options.x || 0,
    y: t.options.y || 0
  }));
}
const ph = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applyLayout: Ss,
  packageLayout: As,
  removeLayoutOverlaps: xs
}, Symbol.toStringTag, { value: "Module" }));
class Cs {
  constructor(t, e = {}) {
    this.container = null, this.slider = null, this.label = null, this._viewObserver = null, this._sizeObserver = null, this.fitButton = null, this.zoomInButton = null, this.zoomOutButton = null, this.rule = null, this.compact = null, this.slate = t, this.options = {
      enabled: !1,
      position: "bottom-right",
      minZoom: 0.1,
      maxZoom: 10,
      ...e
    }, this.options.enabled && this.create();
  }
  show() {
    this.container || this.create(), this.container && (this.container.style.display = "flex");
  }
  hide() {
    this.container && (this.container.style.display = "none");
  }
  destroy() {
    this._viewObserver?.disconnect(), this._viewObserver = null, this._sizeObserver?.disconnect(), this._sizeObserver = null, this.container && (this.container.remove(), this.container = null, this.slider = null, this.label = null);
  }
  update() {
    if (!this.slider || !this.label) return;
    const t = this.slate.getZoom?.() || 1;
    this.slider.value = String(t), this.label.textContent = `${Math.round(t * 100)}%`;
  }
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
const Es = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i, _s = /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%]+\))(\s+\d{1,3}(\.\d+)?%)?$/i, mh = 0.8;
function gh(i) {
  return `url("${i.replace(/[\\"\n\r\f]/g, (t) => `\\${t.charCodeAt(0).toString(16)} `)}")`;
}
function ks(i, t) {
  const e = typeof i == "string" && Es.test(i.trim()) ? i.trim().slice(1) : "000000", n = e.length === 3 ? e.split("").map((a) => a + a).join("") : e, [o, s, r] = [0, 2, 4].map((a) => parseInt(n.slice(a, a + 2), 16));
  return `rgba(${o}, ${s}, ${r}, ${Math.round(t * 100) / 100})`;
}
function yh(i) {
  if (!Array.isArray(i)) return [];
  const t = [];
  for (const e of i) {
    if (!e || typeof e != "object" || typeof e.color != "string" || !Number.isFinite(e.offset)) continue;
    const n = e.color.trim(), o = Number.isFinite(e.opacity) ? Math.min(Math.max(e.opacity, 0), 1) : 1, r = `${o < 1 && Es.test(n) ? ks(n, o) : n} ${Math.round(Math.min(Math.max(e.offset, 0), 1) * 1e4) / 100}%`;
    _s.test(r) && t.push(r);
  }
  return t;
}
function bh(i) {
  const t = { image: "", size: "", repeat: "", position: "" };
  if (!i) return t;
  const e = Array.isArray(i.backgroundGradientColors) ? i.backgroundGradientColors.filter((o) => typeof o == "string" && _s.test(o.trim())).map((o) => o.trim()) : [], n = yh(i.backgroundGradientStops);
  if (i.backgroundColorAsGradient && (n.length > 1 || e.length > 1)) {
    const o = (n.length > 1 ? n : e).join(", ");
    if (i.backgroundGradientType === "radial") return { ...t, image: `radial-gradient(circle, ${o})` };
    const s = Number(i.backgroundGradientAngle), r = Number.isFinite(s) && i.backgroundGradientAngle !== null && i.backgroundGradientAngle !== void 0 ? `linear-gradient(${Math.round((s % 360 + 360) % 360)}deg, ${o})` : `linear-gradient(${o})`;
    return { ...t, image: r };
  }
  if (typeof i.backgroundImage == "string" && i.backgroundImage && i.backgroundImage !== "none") {
    const o = i.backgroundSize === "contain" || i.backgroundSize === "repeat" ? i.backgroundSize : "cover", s = Math.min(Math.max(Number(i.backgroundDim) || 0, 0), mh), r = {
      image: gh(i.backgroundImage),
      size: o === "repeat" ? "auto" : o,
      repeat: o === "repeat" ? "repeat" : "no-repeat",
      position: "center"
    };
    if (!s) return r;
    const a = ks(i.backgroundColor, s);
    return {
      image: `linear-gradient(${a}, ${a}), ${r.image}`,
      size: `100% 100%, ${r.size}`,
      repeat: `no-repeat, ${r.repeat}`,
      position: `center, ${r.position}`
    };
  }
  return t;
}
const Ts = (i, t) => i !== t && i.width * i.height > t.width * t.height && i.x <= t.x && i.y <= t.y && i.x + i.width >= t.x + t.width && i.y + i.height >= t.y + t.height;
function Ms(i) {
  const t = [];
  let e = !1;
  for (const n of i) {
    let o = t.length;
    for (let s = 0; s < t.length; s++)
      if (Ts(n, t[s])) {
        o = s;
        break;
      }
    o < t.length && (e = !0), t.splice(o, 0, n);
  }
  return e ? t : i;
}
function vh(i, t) {
  const e = /* @__PURE__ */ new Map();
  for (const r of t) r.element.parentNode === i && e.set(r.element, r);
  const n = [];
  for (const r of Array.from(i.children)) {
    const a = e.get(r);
    a && n.push(a);
  }
  const o = Ms(n);
  if (o === n) return !1;
  const s = n.slice();
  for (let r = 0; r < o.length; r++)
    s[r] !== o[r] && (i.insertBefore(o[r].element, s[r].element), s.splice(s.indexOf(o[r]), 1), s.splice(r, 0, o[r]));
  return !0;
}
const wh = (i) => i < 0.5 ? 4 * i * i * i : 1 - Math.pow(-2 * i + 2, 3) / 2, Rs = (i) => Math.min(1, Math.max(0, i));
function xh(i, t, e = {}) {
  const n = Math.max(1, i.width), o = Math.max(1, i.height), s = e.top ?? 0, r = e.bottom ?? 0, a = e.fill ?? 0.9, l = Math.max(1, t.h - s - r), c = Math.abs(e.roll ?? 0) * Math.PI / 180, h = Math.abs(Math.cos(c)), d = Math.abs(Math.sin(c)), u = e.cover ? n : n * h + o * d, f = e.cover ? o : n * d + o * h;
  let p = e.cover ? Math.max(t.w / n, t.h / o) : Math.min(t.w * a / u, l * a / f);
  return e.maxScale && p > e.maxScale && (p = e.maxScale), {
    cx: i.x + i.width / 2,
    cy: i.y + i.height / 2,
    scale: p,
    roll: e.roll ?? 0,
    dy: e.cover ? 0 : (s - r) / 2
  };
}
function Sh(i, t, e, n, o = "prezi", s = wh) {
  if (e >= 1 || o === "cut") return { ...t };
  if (e <= 0) return { ...i };
  const r = s(e), a = Math.log(i.scale), l = Math.log(t.scale);
  let c = a + (l - a) * r, h = r;
  if (o === "prezi") {
    const d = Math.hypot(t.cx - i.cx, t.cy - i.cy) * Math.min(i.scale, t.scale) / Math.max(1, Math.min(n.w, n.h)), u = Math.min(2.2, 0.9 * Math.log(1 + d + Math.abs(l - a) * 0.4));
    c -= u * Math.sin(Math.PI * r), h = s(Rs((e - 0.12) / 0.76));
  }
  return {
    cx: i.cx + (t.cx - i.cx) * h,
    cy: i.cy + (t.cy - i.cy) * h,
    scale: Math.exp(c),
    roll: i.roll + (t.roll - i.roll) * r,
    dy: i.dy + (t.dy - i.dy) * r
  };
}
function Go(i, t, e) {
  const n = -i.roll * Math.PI / 180, o = -Math.sin(n) * i.dy, s = Math.cos(n) * i.dy, r = (e ?? t.w) / i.scale, a = (e ?? t.h) / i.scale, l = i.cx - o / i.scale, c = i.cy - s / i.scale;
  return { x: l - r / 2, y: c - a / 2, width: r, height: a };
}
function Ah(i, t, e, n) {
  const o = Math.max(1, e.w), s = Math.max(1, e.h), r = n ?? o, a = n ?? s, l = Math.max(1e-9, i.width), c = Math.max(1e-9, i.height), h = Math.min(r / l, a / c);
  let d = o / h, u = s / h;
  const f = Math.max(t.width, t.height * o / s), p = d > f ? f / d : 1;
  d *= p, u *= p;
  const m = (b, w, x, v) => w >= v ? x + v / 2 : Math.min(x + v - w / 2, Math.max(x + w / 2, b)), y = m(i.x + l / 2, d, t.x, t.width), g = m(i.y + c / 2, u, t.y, t.height);
  return { x: y - l * p / 2, y: g - c * p / 2, width: l * p, height: c * p };
}
function Bo(i) {
  let t = i;
  if (i.length === 1) {
    const n = i[0];
    typeof n == "string" ? t = n.trim().split(/[\s,]+/) : Array.isArray(n) ? t = n : n && typeof n == "object" && (t = [n.x, n.y, n.width, n.height]);
  }
  if (!t || t.length < 4) return null;
  const e = [0, 1, 2, 3].map((n) => Number(t[n]));
  return e.every(Number.isFinite) && e[2] > 0 && e[3] > 0 ? { x: e[0], y: e[1], width: e[2], height: e[3] } : null;
}
function Ch(i, t, e) {
  const n = Math.hypot(t.cx - i.cx, t.cy - i.cy) * Math.min(i.scale, t.scale) / Math.max(1, Math.min(e.w, e.h)), o = Math.abs(Math.log(t.scale / i.scale));
  return Math.round(Math.min(2e3, 900 + n * 260 + o * 180));
}
const ee = () => {
  const i = new Error("The camera flight was aborted.");
  return i.name = "AbortError", i;
};
class Eh {
  constructor(t) {
    this.state = null, this.rollHost = null, this.viewportFn = null, this.raf = null, this.cancelCurrent = null, this.limits = null, this.unhold = null, this.writing = !1, this.slate = t;
  }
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
  current() {
    const t = this.slate?.canvas?.viewbox?.(), e = this.viewport();
    if (this.state) {
      const n = Go(this.state, e, this.hostSide), o = Math.max(1e-6, Math.abs(n.width) * 1e-3);
      if (!t?.width || Math.abs(t.x - n.x) <= o && Math.abs(t.y - n.y) <= o && Math.abs(t.width - n.width) <= o) return { ...this.state };
    }
    return t?.width ? { cx: t.x + t.width / 2, cy: t.y + t.height / 2, scale: (this.hostSide ?? e.w) / t.width, roll: 0, dy: 0 } : null;
  }
  boxOf(t) {
    let e = 1 / 0, n = 1 / 0, o = -1 / 0, s = -1 / 0;
    for (const r of t) {
      const l = this.slate?.nodes?.one?.(r)?.options;
      l && (e = Math.min(e, l.x ?? 0), n = Math.min(n, l.y ?? 0), o = Math.max(o, (l.x ?? 0) + (l.width ?? 0)), s = Math.max(s, (l.y ?? 0) + (l.height ?? 0)));
    }
    return Number.isFinite(e) ? { x: e, y: n, width: o - e, height: s - n } : null;
  }
  resolve(t, e = !1) {
    const n = e ? 0 : t.roll ?? 0;
    if (t.state)
      return { cx: 0, cy: 0, scale: 1, dy: 0, ...this.current(), ...t.state, roll: e ? 0 : t.state.roll ?? n };
    const o = t.bbox ?? (t.nodeIds ? this.boxOf(t.nodeIds) : null);
    return o ? xh(o, this.viewport(), { ...t, roll: n }) : null;
  }
  apply(t) {
    const e = Go(t, this.viewport(), this.hostSide);
    this.writing = !0;
    try {
      this.slate.canvas.viewbox(e.x, e.y, e.width, e.height);
    } catch {
    } finally {
      this.writing = !1;
    }
    this.rollHost && (this.rollHost.style.transform = `rotate(${Math.round(t.roll * 100) / 100}deg)`), this.state = { ...t };
  }
  stop() {
    this.cancelCurrent?.();
  }
  flyTo(t, e = {}) {
    this.stop();
    const n = !!e.reduced, o = this.resolve(t, n);
    if (!o) return Promise.resolve(this.current());
    const s = this.current(), r = n || !s ? "cut" : e.arc ?? "prezi", a = this.viewport(), l = e.duration ?? (s ? Ch(s, o, a) : 0);
    if (r === "cut" || l <= 0 || typeof requestAnimationFrame > "u")
      return e.signal?.aborted ? Promise.reject(ee()) : (this.apply(o), e.onFrame?.(o, 1), Promise.resolve({ ...o }));
    const c = new Promise((h, d) => {
      let u = null, f = !1;
      const p = (g) => {
        if (!f) {
          if (f = !0, this.raf != null)
            try {
              cancelAnimationFrame(this.raf);
            } catch {
            }
          this.raf = null, this.cancelCurrent = null, e.signal?.removeEventListener?.("abort", m), g ? d(g) : h({ ...o });
        }
      }, m = () => p(ee());
      if (e.signal?.aborted) {
        p(ee());
        return;
      }
      e.signal?.addEventListener?.("abort", m), this.cancelCurrent = m;
      const y = (g) => {
        if (f) return;
        u === null && (u = g);
        const b = Rs((g - u) / l), w = Sh(s, o, b, a, r, e.ease);
        this.apply(w), e.onFrame?.(w, b), b < 1 ? this.raf = requestAnimationFrame(y) : p();
      };
      this.raf = requestAnimationFrame(y);
    });
    return c.catch(() => {
    }), c;
  }
  async drill(t, e = {}) {
    const { drillPlan: n } = await import("./drillNav-JnEjFe91.mjs"), o = n({ ...t, view: this.viewport() });
    if (!this.slate) return o.to;
    if (this.stop(), e.signal?.aborted) throw ee();
    return this.apply(o.from), this.flyTo({ state: o.to }, { arc: o.arc, duration: o.duration, reduced: o.arc === "cut", signal: e.signal, onFrame: e.onFrame });
  }
  bounds(t) {
    if (t === void 0) return this.limits ? { ...this.limits } : null;
    if (t === null)
      return this.limits = null, this.unhold?.(), this.unhold = null, null;
    const e = Bo([t]);
    if (!e) throw new RangeError("camera.bounds takes a box with a finite x and y and a width and height above 0, or null.");
    this.limits = e;
    const n = this.slate?.canvas;
    if (!n || typeof n.viewbox != "function") return { ...e };
    if (!this.unhold) {
      const o = Object.prototype.hasOwnProperty.call(n, "viewbox"), s = n.viewbox, r = this, a = function(...l) {
        if (!l.length || l[0] == null || r.writing || !r.limits) return s.apply(this, l);
        const c = Bo(l);
        if (!c) return s.apply(this, l);
        const h = Ah(c, r.limits, r.viewport(), r.hostSide);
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
let Fo = !1;
function _h() {
  if (Fo) return;
  let i;
  try {
    i = Dn?.prototype;
  } catch {
    return;
  }
  if (typeof i?.id != "function" || typeof Ln != "function" || (Fo = !0, i.__sbScopedIds)) return;
  const t = i.id;
  bt(Dn, {
    id(e) {
      if (e === void 0 && this.node && !this.node.id) {
        const n = Mt(this.node);
        n && (this.node.id = Ln(this.type).replace(/(\d+)$/, `-${n}-$1`));
      }
      return t.call(this, e);
    }
  }), i.__sbScopedIds = !0;
}
let rn = null, kh = null;
const Ho = () => kh ?? (kh = Promise.resolve().then(() => Yh).then((i) => rn = i));
let an = null, Th = null;
const $o = () => Th ?? (Th = import("./pathEffects-m1NAzDVg.mjs").then((i) => an = i)), Uo = ve + le / 2 + 4, Mh = (i) => {
  const t = i?.options, e = t?.sbPart;
  return t?.sbRole === "backdrop" || e?.section === "page" && (e.slot === "backdrop" || e.slot === "glow");
}, Rh = ["canMove", "canResize", "canRotate", "canDuplicate", "canConnect", "canEditText"];
function Nh(i) {
  return { left: i.left, top: i.top, right: i.right, bottom: i.bottom, width: i.right - i.left, height: i.bottom - i.top };
}
const me = class me {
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
  set enteredGroupId(t) {
    t !== this._entered && (this._entered = t, this._connHoverOwner?.releaseConnHover(), this.scheduleSelectionFrame(), this.options.events?.onGroupEntered?.(t));
  }
  get filters() {
    return {
      availableFilters: is(),
      availableAnimations: ei()
    };
  }
  init() {
    this.canvas = ye().addTo(this.element), this.canvas.node.setAttribute(Xe, Fr()), _h(), this.canvas.node.setAttribute("role", this.options.enabled === !1 ? "img" : "group"), this.canvas.node.setAttribute("aria-label", this.options.name || "Diagram canvas"), this.canvas.node.setAttribute("tabindex", "0"), this._liveRegion = document.createElement("div"), this._liveRegion.setAttribute("aria-live", "polite"), this._liveRegion.setAttribute("aria-atomic", "true"), this._liveRegion.style.cssText = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;", this.element.appendChild(this._liveRegion), this.element.style.overflow = this.element.style.overflow || "hidden", getComputedStyle(this.element).position === "static" && (this.element.style.position = "relative");
    const t = this.canvas.node;
    t?.style && (t.style.width = "100%", t.style.height = "100%", t.style.display = "block"), t?.removeAttribute?.("width"), t?.removeAttribute?.("height"), t?.setAttribute?.("preserveAspectRatio", "xMidYMid slice");
    const e = this.element.getBoundingClientRect();
    this.options.viewPort = this.options.viewPort || {};
    const n = this.options.viewPort.originalWidth || Math.round(e.width) || 800, o = this.options.viewPort.originalHeight || Math.round(e.height) || 600;
    this.options.viewPort.originalWidth = n, this.options.viewPort.originalHeight = o;
    const s = this.options.viewPort.left ?? 0, r = this.options.viewPort.top ?? 0;
    this.canvas.viewbox(s, r, n, o), this._setupResizeObserver(), this.nodes = new Wc(this), this.invoker = new Zc(this), this.applyContainerStyle(), this.setupSelectionHandling(), this.options.viewPort?.showCoordinates && this.setupCoordinateCallbacks(), this.setupFrameCallbacks(), this.panZoom = new us(this, this.options.panZoom);
    const a = Ll();
    a && (this.birdsEye = new a.BirdsEye(this, this.options.birdsEye)), this.options.birdsEye?.enabled && (this._birdsEyeTimeoutId = setTimeout(() => {
      this._destroyed || this.birdsEye.enable();
    }, 200));
    const l = (b) => {
      this.undoRedo = new b.UndoRedo(this, {
        enabled: this.options.showUndoRedo !== !1
      });
      for (const [w, x] of this._undoListenersWaiting) x(this.undoRedo.subscribe?.(w) ?? (() => {
      }));
      this._undoListenersWaiting.clear(), this.options.showUndoRedo !== !1 && this.undoRedo.snap?.(!0);
    }, c = zl();
    l(c), this.setupUndoGestures(), this.multiSelection = new fs(this, {
      enabled: this.options.showMultiSelect !== !1
    }), this.grid = new ps(this, {
      enabled: this.options.viewPort?.showGrid || !1,
      gridSize: this.options.viewPort?.gridSize || 20,
      snapToGrid: this.options.viewPort?.snapToGrid || !1
    }), this.options.viewPort?.showGrid && this.grid.show();
    const h = (b) => {
      this.keyboard = new b.Keyboard(this), this.options.enabled !== !1 && this.keyboard.bindGlobal();
    }, d = Fl();
    h(d);
    const u = (b) => {
      this.mediaInput = new b.MediaInput(this), this.options.enabled !== !1 && this.mediaInput.enable();
    }, f = Gl();
    u(f);
    const p = (b) => {
      this.contextMenu = new b.ContextMenu(this), this.options.enabled !== !1 && this.contextMenu.enable();
    }, m = Bl();
    p(m), this.collab = new ws(this), this.zoomSlider = new Cs(this, {
      enabled: this.options.showZoom || !1
    });
    const y = (b) => {
      this.presentation = new b.Presentation(this);
    }, g = Hl();
    y(g), this.camera = new Eh(this), this.viewCull = Yr(this), this.makeResponsive(), this.options.viewPort?.showCoordinates && (this._coordDisplayTimeoutId = setTimeout(() => {
      this._destroyed || this.addCoordinateDisplay();
    }, 150));
  }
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
  claimArrowKeys(t) {
    this._arrowKeys = typeof t == "function" ? t : null;
  }
  arrowKeysClaim() {
    return this._arrowKeys;
  }
  announce(t) {
    this._announcementsHeld > 0 || this._liveRegion && (this._liveRegion.textContent = "", setTimeout(() => {
      this._liveRegion && (this._liveRegion.textContent = t);
    }, 50));
  }
  withoutAnnouncements(t) {
    this._announcementsHeld++;
    try {
      return t();
    } finally {
      this._announcementsHeld--;
    }
  }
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
  onlyHere(t) {
    this._onlyHere++;
    try {
      return t();
    } finally {
      this._onlyHere--;
    }
  }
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
  settleTrades(t, e) {
    this._destroyed || this.collab?.settleTrades?.(t, e);
  }
  tradesThrough() {
    return this.collab?.tradesSettledThrough?.() ?? 0;
  }
  holdTrade(t, e) {
    this._destroyed || !e || typeof e.then != "function" || this.collab?.holdTrade?.(t, e);
  }
  keepTrade(t) {
    this._destroyed || this.collab?.keepTrade?.(t);
  }
  holdUntil(t) {
    const e = t.then(
      () => {
      },
      () => {
      }
    );
    this._held.add(e), e.then(() => this._held.delete(e));
  }
  hasHeldChanges() {
    return this._held.size > 0;
  }
  async whenHeldSettled() {
    for (; this._held.size; ) await Promise.all([...this._held]);
  }
  recordUndoFor(t) {
    this._othersChange > 0 || this.undoRedo && !me.NON_UNDOABLE.has(t) && (t === "onNodeDeleted" && typeof this.undoRedo.snapAfterGesture == "function" ? this.undoRedo.snapAfterGesture() : t === "onNodeTextChanged" && this.undoRedo.inGesture?.() ? this.undoRedo.forceSnapshot?.() : this.undoRedo.snap?.());
  }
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
  undo() {
    return this._destroyed || this.isReadOnly?.() ? !1 : this.undoRedo?.undo?.() ?? !1;
  }
  redo() {
    return this._destroyed || this.isReadOnly?.() ? !1 : this.undoRedo?.redo?.() ?? !1;
  }
  canUndo() {
    return !!this.undoRedo?.canUndo?.();
  }
  canRedo() {
    return !!this.undoRedo?.canRedo?.();
  }
  undoRedoState() {
    return this.undoRedo?.state?.() ?? { canUndo: !1, canRedo: !1, undoLabel: null, redoLabel: null };
  }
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
  recordHostStep(t) {
    this._destroyed || this.undoRedo?.recordHostStep?.(t);
  }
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
  drawingOthersChange() {
    return this._othersChange > 0;
  }
  deferEmits() {
    this._emitDeferred = !0;
  }
  flushEmits() {
    this._emitDeferred = !1;
    const t = this._emitQueue.splice(0);
    for (const e of t)
      this.emitSlateChange(e.type, e.data);
  }
  applyContainerStyle() {
    const t = this.options.containerStyle;
    if (!t || !this.element) return;
    const e = gc(bh(t), t.backgroundGrain), n = this.element;
    n.style.backgroundImage = e.image, n.style.backgroundSize = e.size, n.style.backgroundRepeat = e.repeat, n.style.backgroundPosition = e.position, t.backgroundColor && (n.style.backgroundColor = t.backgroundColor), mc(this.canvas, t.backgroundGlows);
  }
  isReadOnly() {
    return !!this.options.events?.isReadOnly?.() || this.collab?.isReadOnlyRole?.() === !0;
  }
  isCommentOnly() {
    return !!this.options.events?.isCommentOnly?.();
  }
  canRemoveComments() {
    return !!this.options.events?.canRemoveComments?.();
  }
  beginRemoteApply() {
    this._applyingRemote++;
  }
  endRemoteApply() {
    this._applyingRemote > 0 && this._applyingRemote--;
  }
  isLoading() {
    return this._loadsInFlight.size > 0;
  }
  holdUntilLoaded(t) {
    const e = t.then(
      () => {
      },
      () => {
      }
    );
    return this._loadsInFlight.add(e), e.then(() => this._loadsInFlight.delete(e)), t;
  }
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
    M("COORD_DEBUG: Starting coordinate display creation");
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
    `, this.element.style.position = this.element.style.position || "relative", this.element.appendChild(t), M(
      "COORD_DEBUG: Coordinate display element created and added to DOM"
    ), M("COORD_DEBUG: Element style:", t.style.cssText), M("COORD_DEBUG: Parent element:", this.element), t.textContent = "x: 0, y: 0, zoom: 1.00", this.updateCoordinateDisplay(), this.startCoordinatePolling();
  }
  startCoordinatePolling() {
    this._destroyed || (M("COORD_DEBUG: Starting coordinate polling"), this._coordinateIntervalId = setInterval(() => {
      this._destroyed || this.updateCoordinateDisplay();
    }, 200));
  }
  updateCoordinateDisplay() {
    const t = this.element.querySelector(
      "#slate-coordinates"
    );
    if (!t) {
      M("COORD_DEBUG: No coordinate display element found in DOM");
      return;
    }
    try {
      let e = { x: 0, y: 0 }, n = 1;
      if (this.panZoom && this.panZoom.isInitialized())
        e = this.getPan(), n = this.getZoom(), M(
          "COORD_DEBUG: Got values from panZoom - pan:",
          e,
          "zoom:",
          n
        );
      else {
        const s = this.canvas.viewbox();
        e = { x: s.x, y: s.y }, n = (this.element.getBoundingClientRect().width || s.width) / s.width || 1, M(
          "COORD_DEBUG: Got fallback values from viewBox - pan:",
          e,
          "zoom:",
          n
        );
      }
      const o = `x: ${Math.round(e.x)}, y: ${Math.round(
        e.y
      )}, zoom: ${n.toFixed(2)}`;
      t.textContent = o, Math.random() < 0.1 && M("COORD_DEBUG: Updated coordinates to:", o);
    } catch (e) {
      console.error("COORD_DEBUG: Error updating coordinates:", e), t.textContent = "x: ?, y: ?, zoom: ?";
    }
  }
  makeResponsive() {
  }
  addNode(t = {}) {
    const e = this.nodes.add(t);
    return this._nodeNotifyTimeoutId = setTimeout(() => {
      this._destroyed || this.notifyNodeChanged(), e.announcedByCreator || this.announce(`Node added: ${e.options.text || "(unnamed)"}`);
    }, 100), this.broadcast("onNodeAdded", {
      id: e.id,
      nodeOptions: z(e.options)
    }), e;
  }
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
  notifyNodeChanged(t) {
    this.birdsEye?.isEnabled() && this.birdsEye.scheduleRefresh();
  }
  getNode(t) {
    return this.nodes.one(t);
  }
  getAllNodes() {
    return this.nodes.allNodes;
  }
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
      js(t, e, s);
    } catch {
    }
  }
  holdsNotes(t) {
    const e = t?.options;
    if (!e) return !1;
    const n = { x: e.x ?? 0, y: e.y ?? 0, width: e.width ?? 0, height: e.height ?? 0 };
    for (const o of this.nodes?.allNodes ?? []) {
      if (o === t) continue;
      const s = o.options;
      if (Ts(n, { x: s.x ?? 0, y: s.y ?? 0, width: s.width ?? 0, height: s.height ?? 0 })) return !0;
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
        const a = n.map(o), l = Ms(a);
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
        vh(r, a) && (s = !0);
      }
    } catch {
      return s;
    }
    return s && this.keepLinesUnderNotes(), s;
  }
  getViewport() {
    return M("VIEWPORT_DEBUG: Using root canvas (SVG.js panzoom)"), this.canvas;
  }
  getViewportAsync() {
    return M(
      "VIEWPORT_DEBUG: Returning root canvas immediately (SVG.js panzoom)"
    ), Promise.resolve(this.canvas);
  }
  enablePanZoom() {
    this.panZoom.enable();
  }
  disablePanZoom() {
    this.panZoom.disable();
  }
  enablePan() {
    this.panZoom.enablePan();
  }
  disablePan() {
    this.panZoom.disablePan();
  }
  enableZoom() {
    this.panZoom.enableZoom();
  }
  disableZoom() {
    this.panZoom.disableZoom();
  }
  pan(t) {
    this.panZoom.pan(t), this.frameViewChanged();
  }
  panBy(t) {
    this.panZoom.panBy(t), this.frameViewChanged();
  }
  zoom(t) {
    this.panZoom.zoom(t), this.frameViewChanged(), this.announce(`Zoom: ${Math.round(t * 100)}%`), this.broadcast("onZoom", { zoomLevel: t });
  }
  zoomBy(t) {
    this.panZoom.zoomBy(t), this.frameViewChanged();
  }
  zoomIn() {
    this.panZoom.zoomIn();
  }
  zoomOut() {
    this.panZoom.zoomOut();
  }
  zoomAtPoint(t, e) {
    this.panZoom.zoomAtPoint(t, e);
  }
  resetPanZoom() {
    this.panZoom.reset();
  }
  resetZoom() {
    this.panZoom.resetZoom();
  }
  resetPan() {
    this.panZoom.resetPan();
  }
  fitToContent() {
    this.panZoom.fit();
  }
  fitToWidth(t, e = 16, n = 1) {
    this.panZoom.fitWidth(t, e, n);
  }
  centerContent() {
    this.panZoom.center();
  }
  getZoom() {
    return this.panZoom.getZoom();
  }
  getPan() {
    return this.panZoom.getPan();
  }
  resizePanZoom() {
    this.panZoom.resize(), this._syncViewBoxToElement();
  }
  _setupResizeObserver() {
    typeof ResizeObserver > "u" || (this._resizeObserver = new ResizeObserver(() => this._syncViewBoxToElement()), this._resizeObserver.observe(this.element));
  }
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
  getOrientation() {
    const t = this.nodes?.allNodes ?? [], e = this.options.viewPort || {};
    let n = e.width ?? e.originalWidth ?? 800, o = e.height ?? e.originalHeight ?? 600, s = 0, r = 0, a = "landscape";
    if (t.length > 0) {
      let c = 1 / 0, h = 1 / 0, d = -1 / 0, u = -1 / 0;
      t.forEach((p) => {
        const m = p.options.x ?? 0, y = p.options.y ?? 0, g = p.options.width ?? 0, b = p.options.height ?? 0;
        c = Math.min(c, m - 10), h = Math.min(h, y - 10), d = Math.max(d, m + g + 10), u = Math.max(u, y + b + 10);
      });
      const f = this.boardChromes instanceof Set ? Array.from(this.boardChromes) : [];
      for (const p of f) {
        if (p.draft) continue;
        let m = null;
        try {
          m = p.plainBox();
        } catch {
          m = null;
        }
        !m || ![m.x, m.y, m.width, m.height].every(Number.isFinite) || (c = Math.min(c, m.x - 10), h = Math.min(h, m.y - 10), d = Math.max(d, m.x + m.width + 10), u = Math.max(u, m.y + m.height + 10));
      }
      s = Math.abs(c), r = Math.abs(h), n = d - c, o = u - h, o > n && (a = "portrait");
    }
    return { orientation: a, width: n, height: o, left: s, top: r };
  }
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
      const n = e.target === this.canvas.node || e.target && e.target.tagName === "svg";
      if (Date.now() - (this._rubberBandSelectedAt || 0) < 400) {
        this._rubberBandSelectedAt = 0;
        return;
      }
      const s = this._lastPointerDown, r = !!s && (!s.onCanvas || Math.hypot(
        (e.clientX ?? 0) - s.x,
        (e.clientY ?? 0) - s.y
      ) > 6);
      n && r || n && (this.enteredGroupId = null, this.clearSelection(), this.clearLineCog(), this.options.events?.onCanvasClicked?.(e));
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
  selectNodes(t, e = !1) {
    if (this.clearLineCog(), t.some((o) => o?.isRemoved) && (t = t.filter((o) => !o.isRemoved), t.length === 0 && e))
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
  queueSelectionDecorationRefresh() {
    if (this._decoRefreshQueued) return;
    this._decoRefreshQueued = !0;
    const t = () => {
      this._decoRefreshQueued = !1, this.updateSelectionResizeRotate();
    };
    typeof requestAnimationFrame < "u" ? requestAnimationFrame(t) : t();
  }
  updateSelectionResizeRotate() {
    if (this.nodes.allNodes.forEach((t) => {
      t.resizeRotate?.isEnabled?.() && t.resizeRotate.disable(), t.isConnectionHandlesEnabled?.() && t.disableConnectionHandles(), t.hideNodeCog?.();
    }), this.disableGroupResizeRotate(), this.selectedNodes.length !== 0 && !this.isReadOnly())
      if (this.selectedNodes.length === 1) {
        const t = this.selectedNodes[0];
        t.resizeRotate?.enable?.(), t.enableConnectionHandles?.(), t.showNodeCog?.();
      } else
        this.createGroupResizeRotate();
  }
  enableNodeResizeRotate(t) {
    this.selectedNodes.includes(t) || this.selectNodes([t], !1);
  }
  disableNodeResizeRotate(t) {
    t.resizeRotate?.isEnabled?.() && t.resizeRotate?.disable?.(), t.isConnectionHandlesEnabled() && t.disableConnectionHandles();
  }
  disableGroupResizeRotate() {
    this.selectedNodes.forEach((t) => {
      t.disableResizeRotate();
    }), this.groupResizeRotate && (this.groupResizeRotate.remove(), this.groupResizeRotate = null);
  }
  createGroupResizeRotate() {
    this.groupResizeRotate && this.groupResizeRotate.remove();
    const t = this.calculateGroupBoundingBox();
    if (![t.x, t.y, t.width, t.height].every(
      Number.isFinite
    ) || t.width <= 0 || t.height <= 0)
      return;
    this.groupResizeRotate = this.canvas.group(), this.groupResizeRotate.rect(t.width, t.height).move(t.x, t.y).fill("transparent").stroke({ color: "#4a90e2", width: 2, dasharray: "5,5" }).attr("pointer-events", "none"), this.selectedNodes.some((n) => !this.mayMove(n) || this.capabilitiesOf(n).canRotate === !1) || this.addGroupRotateHandle(t);
  }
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
        }, f = () => gi(s, d, u());
        s.__relayout = f, r.__relayout = f, f();
        const p = new yi();
        let m = !1, y = 0, g = { x: 0, y: 0 }, b = [];
        const w = () => {
          const _ = e.node.getScreenCTM();
          return _ ? { x: _.a * n + _.c * o + _.e, y: _.b * n + _.d * o + _.f } : { x: 0, y: 0 };
        }, x = (_) => {
          const k = _ * Math.PI / 180, O = Math.cos(k), P = Math.sin(k);
          b.forEach((I) => {
            const C = I.cx - n, R = I.cy - o, N = n + C * O - R * P, B = o + C * P + R * O, L = I.node.options.width || 0, W = I.node.options.height || 0, H = I.node.options.rotate = I.node.options.rotate || {};
            H.rotationAngle = _ ? Et(I.angle + _) : I.angle, I.node.position(N - L / 2, B - W / 2);
          });
        };
        let v = 0;
        const E = (_) => {
          if (!m) return;
          this.frameGestureStart("group-rotate");
          const k = Math.atan2(_.clientY - g.y, _.clientX - g.x), O = _.pointerType === "touch";
          v = gn((k - y) * 180 / Math.PI, { shift: _.shiftKey, coarse: O }), x(v);
          const P = qe(_);
          P && p.show(v, P.x, P.y, O);
        }, S = () => {
          m = !1, p.hide(), document.documentElement.style.cursor = "", r.removeAttribute("data-state"), r.__paintKnob?.(), window.removeEventListener("pointermove", E), window.removeEventListener("pointerup", A), window.removeEventListener("pointercancel", A), window.removeEventListener("keydown", T, !0);
        }, A = () => {
          m && (S(), this.broadcast("onNodesMove", {
            nodeOptions: this.selectedNodes.map((_) => z(_.options))
          }), this.announce(`Rotated the selection by ${Math.round(v)} degrees`), this.updateSelectionResizeRotate(), this.frameGestureEnd("group-rotate"));
        }, T = (_) => {
          _.key !== "Escape" || !m || (_.preventDefault(), _.stopImmediatePropagation(), S(), x(0), this.announce("Rotate cancelled"), this.updateSelectionResizeRotate(), this.frameGestureEnd("group-rotate"));
        };
        s.on("pointerdown", (_) => {
          pt(_) || (_.preventDefault?.(), _.stopPropagation?.(), m = !0, v = 0, g = w(), y = Math.atan2(_.clientY - g.y, _.clientX - g.x), b = this.selectedNodes.map((k) => ({
            node: k,
            cx: (k.options.x || 0) + (k.options.width || 0) / 2,
            cy: (k.options.y || 0) + (k.options.height || 0) / 2,
            angle: k.options.rotate?.rotationAngle || 0
          })), r.setAttribute("data-state", "active"), r.__paintKnob?.(), f(), document.documentElement.style.cursor = mn, window.addEventListener("pointermove", E), window.addEventListener("pointerup", A), window.addEventListener("pointercancel", A), window.addEventListener("keydown", T, !0));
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
  selectNode(t) {
    this.selectNodes([t], !1);
  }
  onSelectionChange(t) {
    return this._selectionListeners.push(t), () => {
      this._selectionListeners = this._selectionListeners.filter((e) => e !== t);
    };
  }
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
  deleteSelection() {
    const t = this.getSelectedNodes().slice();
    if (!(!t.length || this.isReadOnly() || this.isCommentOnly())) {
      for (const e of t)
        this.mayDelete(e) && (e.options?.isComment && !this.canRemoveComments() || this.removeNode(e.id));
      this.clearSelection();
    }
  }
  duplicateSelection() {
    const t = this.getSelectedNodes().filter((e) => this.capabilitiesOf(e).canDuplicate !== !1);
    !t.length || this.isReadOnly() || this.isCommentOnly() || this.contextMenu?.duplicate?.(t);
  }
  hostDrawsToolbar() {
    return this.options.contextToolbar === "host";
  }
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
          topClearance: 10,
          moving: t,
          line: { nodeId: n.node.id, associationId: n.associationId, childId: n.childId }
        };
    }
    return { kind: "none", ids: [], rect: null, topClearance: 0, moving: !1 };
  }
  getSelectedLine() {
    const t = this._selectedLine;
    if (!t) return null;
    const e = t.node.relationships, n = e?.associations?.find((o) => o.id === t.associationId) ?? e?.getAssociation?.(t.childId) ?? null;
    return !n || t.node.isRemoved ? null : { node: t.node, association: n };
  }
  removeSelectedLine() {
    const t = this._selectedLine;
    if (!t || this.isReadOnly()) return !1;
    const n = t.node.relationships?.removeAssociation?.(t.associationId);
    return this.clearLineCog(), n !== !1;
  }
  selectLine(t, e) {
    return !!this.nodes.one(t)?.connector?.selectConnection?.(e);
  }
  lineEndAnchor(t, e, n) {
    return this.nodes.one(t)?.connector?.currentAnchor?.(e, n) ?? null;
  }
  lineEndState(t, e, n) {
    return this.nodes.one(t)?.connector?.endState?.(e, n) ?? null;
  }
  setLineEnd(t, e, n, o) {
    return this.isReadOnly() || this.isCommentOnly() ? !1 : !!this.nodes.one(t)?.connector?.setEnd?.(e, n, o);
  }
  startLineFrom(t) {
    const e = typeof t == "string" ? this.nodes.one(t) : t;
    return Dl().startLineTool(this, e);
  }
  cancelLineTool() {
    this._lineTool?.cancel();
  }
  isDrawingLine() {
    return !!this._lineTool;
  }
  setSelectedLine(t, e, n, o) {
    this.selectedNodes.length && this.clearSelection(), this._selectedLine = { node: t, associationId: e, childId: n, connectable: o }, this.scheduleSelectionFrame();
  }
  frameGestureStart(t) {
    this._frameGestures.has(t) || (this._frameGestures.add(t), this._frameSettleTimer && (clearTimeout(this._frameSettleTimer), this._frameSettleTimer = null), this.sendMovingFrame());
  }
  frameGestureEnd(t) {
    this._frameGestures.delete(t) && (this.keepLinesUnderNotes(), this.settleFrameSoon());
  }
  frameViewChanged() {
    if (!this._destroyed) {
      ya(this.element);
      for (const t of [...this.selectedNodes, this._connHoverOwner]) t?.updateConnectionHandlePositions();
      this._frameViewTimer && clearTimeout(this._frameViewTimer), this._frameViewTimer = setTimeout(() => {
        this._frameViewTimer = null, this.settleFrameSoon();
      }, 180), this.sendMovingFrame();
    }
  }
  nodeGeometryChanged(t) {
    if (this._frameGestures.size || this._frameViewTimer) return;
    this.isLoading() || this.keepLinesUnderNotes();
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
  scheduleSelectionFrame() {
    this._frameQueued || this._destroyed || (this._frameQueued = !0, queueMicrotask(() => {
      if (this._frameQueued = !1, this._destroyed) return;
      const t = this._frameGestures.size || this._frameViewTimer || this._frameSettleTimer;
      this.outlineEnteredGroup(!!t), !t && (this.emitSelectionFrame(this.getSelectionFrame()), typeof requestAnimationFrame < "u" && this._frameRecheck === null && (this._frameRecheck = requestAnimationFrame(() => {
        this._frameRecheck = null, !(this._destroyed || this._frameGestures.size || this._frameViewTimer) && this.emitSelectionFrame(this.getSelectionFrame());
      })));
    }));
  }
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
  measureTopClearance(t, e) {
    const n = this.getZoom?.() || 1;
    let o = 1 / 0;
    const s = (r) => {
      if (!r || !r.isConnected) return;
      const a = r.getBoundingClientRect();
      a.width > 0 && a.height > 0 && (a.right < e.left - Uo || a.left > e.right + Uo || a.top < e.top - 120 * Math.max(1, n) || a.top > e.bottom || (o = Math.min(o, a.top)));
    };
    if (t.length === 1) {
      const r = t[0];
      s(r.connectionHandles?.top?.node), this.element?.querySelectorAll?.(".svg_select_handle_rot").forEach((a) => s(a));
    } else if (this.groupResizeRotate)
      try {
        this.groupResizeRotate.node.querySelectorAll("circle").forEach((r) => s(r));
      } catch {
      }
    return Number.isFinite(o) && o < e.top ? Math.ceil(e.top - o) : t.length === 1 ? Math.ceil(35 * n + 9) : ve + pn / 2 + 4;
  }
  deselectNode(t) {
    this.selectedNodes.includes(t) && (this.selectedNodes = this.selectedNodes.filter((e) => e !== t), t.onDeselected(), this.putAwaySelectionUi(t), this.selectionChanged(), this.selectedNodes.length === 0 ? this.disableGroupResizeRotate() : this.updateSelectionResizeRotate());
  }
  putAwaySelectionUi(t) {
    try {
      t.resizeRotate?.isEnabled?.() && t.resizeRotate.disable(), t.isConnectionHandlesEnabled?.() && t.disableConnectionHandles(), t.hideNodeCog?.();
    } catch {
    }
  }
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
    this.selectedNodes.forEach((t) => {
      t.onDeselected();
    }), this.selectedNodes.length && this.selectionChanged(), this.selectedNodes = [], this.updateSelectionResizeRotate(), this._hadGroupSelection && (this._hadGroupSelection = !1, this.options.events?.onGroupSelection?.([]));
  }
  getSelectedNodes() {
    return this.selectedNodes;
  }
  getSelectedNode() {
    return this.selectedNodes.length > 0 ? this.selectedNodes[0] : null;
  }
  rotatedBounds(t) {
    const e = t.options, n = e.x || 0, o = e.y || 0, s = e.width || 0, r = e.height || 0, a = e.rotate?.rotationAngle || 0;
    if (!a) return { minX: n, minY: o, maxX: n + s, maxY: o + r };
    const l = n + s / 2, c = o + r / 2, h = a * Math.PI / 180, d = Math.cos(h), u = Math.sin(h);
    let f = 1 / 0, p = 1 / 0, m = -1 / 0, y = -1 / 0;
    const g = [
      [n, o],
      [n + s, o],
      [n + s, o + r],
      [n, o + r]
    ];
    for (const [b, w] of g) {
      const x = b - l, v = w - c, E = l + x * d - v * u, S = c + x * u + v * d;
      f = Math.min(f, E), p = Math.min(p, S), m = Math.max(m, E), y = Math.max(y, S);
    }
    return { minX: f, minY: p, maxX: m, maxY: y };
  }
  alignNodes(t, e) {
    const n = this.freeNodes(e || this.getSelectedNodes()).filter((o) => this.mayMove(o));
    !n || n.length < 2 || ["left", "right", "centerH", "top", "bottom", "middle"].includes(t) && this.moveToPositions(n, Sr(t, n.map((o) => this.layoutBoxOf(o))));
  }
  distributeNodes(t, e) {
    const n = this.freeNodes(e || this.getSelectedNodes()).filter((o) => this.mayMove(o));
    !n || n.length < 3 || t !== "horizontal" && t !== "vertical" || this.moveToPositions(n, Ar(t, n.map((o) => this.layoutBoxOf(o))));
  }
  layoutBoxOf(t) {
    const e = t.options;
    return { id: t.id, x: e.x || 0, y: e.y || 0, width: e.width || 0, height: e.height || 0, rotationAngle: e.rotate?.rotationAngle || 0 };
  }
  moveToPositions(t, e) {
    e.forEach((n, o) => t[o].position(n.x, n.y)), this.broadcast("onNodesMove", {
      nodeOptions: t.map((n) => z(n.options))
    }), this.updateSelectionResizeRotate();
  }
  getGroupMembers(t) {
    return t ? this.nodes.allNodes.filter(
      (e) => e.options.groupId === t
    ) : [];
  }
  getGroupIdOf(t) {
    return t?.options?.groupId || null;
  }
  isGrouped(t) {
    return !!this.getGroupIdOf(t);
  }
  getEnteredGroupId() {
    return this.enteredGroupId;
  }
  expandToGroups(t) {
    const e = /* @__PURE__ */ new Map();
    return t.forEach((n) => {
      e.set(n.id, n);
      const o = this.getGroupIdOf(n);
      o && this.getGroupMembers(o).forEach((s) => e.set(s.id, s));
    }), [...e.values()];
  }
  groupNodes(t) {
    const e = this.freeNodes(t || this.getSelectedNodes()).slice();
    if (e.length < 2) return null;
    const n = "grp-" + at(8);
    return e.forEach((o) => {
      o.options.groupId = n;
    }), this.enteredGroupId = null, this.broadcast("onNodesMove", {
      nodeOptions: e.map((o) => z(o.options))
    }), this.selectNodes(e), n;
  }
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
      nodeOptions: o.map((s) => ({
        ...z(s.options),
        groupId: null
      }))
    }), this.selectNodes(o);
  }
  lockNodes(t) {
    const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
    e.length && (e.forEach((n) => n.lock()), this.broadcast("onNodesMove", {
      nodeOptions: e.map((n) => z(n.options))
    }), this.updateSelectionResizeRotate());
  }
  unlockNodes(t) {
    const e = this.freeNodes(this.expandToGroups(t || this.getSelectedNodes()));
    e.length && (e.forEach((n) => n.unlock()), this.broadcast("onNodesMove", {
      nodeOptions: e.map((n) => z(n.options))
    }), this.updateSelectionResizeRotate());
  }
  isSelectionLocked(t) {
    const e = t || this.getSelectedNodes();
    return e.length > 0 && e.every((n) => !!n.options.isLocked);
  }
  enterGroup(t, e) {
    const n = this.getGroupMembers(t);
    n.length < 2 || this.isReadOnly() || (this.enteredGroupId = t, this.selectNodes([e && n.includes(e) ? e : n[0]]));
  }
  exitGroup() {
    const t = this.enteredGroupId;
    if (this.enteredGroupId = null, !t) return;
    const e = this.getGroupMembers(t);
    e.length && this.selectNodes(e);
  }
  setDragPolicy(t) {
    if (!t || typeof t.governs != "function" || typeof t.onEnd != "function")
      throw new Error("A drag policy needs governs() and onEnd().");
    this._dragPolicies.includes(t) || this._dragPolicies.push(t), this.refreshGovernance();
    let e = !1;
    return () => {
      e || (e = !0, this._governedDragNode && this.governanceOf(this._governedDragNode)?.policy === t && this.cancelGovernedDrag("host"), this._dragPolicies = this._dragPolicies.filter((n) => n !== t), this.refreshGovernance());
    };
  }
  movesWhileViewOnly(t) {
    if (!t || this._dragPolicies.length === 0 || this.options?.enabled === !1) return !1;
    const e = this.governanceOf(t)?.capabilities;
    return !!(e?.canMove && e.viewOnlyMove);
  }
  effect(t, e, n = {}) {
    if (e === "flow" || e === "travel" || e === "sweep")
      return typeof t != "string" ? !1 : an ? an.playPathEffect(this, t, e, n) : e !== "flow" && ![t, ...n.path ?? []].some((l) => this.nodes?.one?.(l)?.svgGroup?.node) ? !1 : ($o().then((l) => l.playPathEffect(this, t, e, n)).catch(() => {
      }), !0);
    const o = typeof t == "string" ? this.nodes?.one?.(t) : null;
    if (rn) return rn.playNodeEffect(o, e, n);
    const s = Number(o?.options?.width), r = Number(o?.options?.height);
    return !!o?.svgGroup?.node && s > 0 && r > 0 && ["ripple", "pulse", "glow", "shake"].includes(e) ? (Ho().then((l) => l.playNodeEffect(o, e, n)).catch(() => {
    }), !0) : !1;
  }
  preloadEffects() {
    return Promise.all([Ho(), $o()]).then(() => {
    });
  }
  editsWhileViewOnly(t) {
    if (!t || this._dragPolicies.length === 0 || this.options?.enabled === !1) return !1;
    const e = this.governanceOf(t)?.capabilities;
    return !!(e?.canEditText && e.viewOnlyEdit);
  }
  viewOnlyEditorAt(t) {
    const n = t?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    return !!n && this.editsWhileViewOnly(this.nodes.one(n));
  }
  fingerPansAt(t) {
    const e = t;
    if (!e?.closest || e.closest("foreignObject,a,[data-governed='movable'],.connection-handle,.connector-handle,[class*='svg_select'],[class*='svg-select'],[class*='svg-resize']")) return !1;
    const n = e.closest("[data-node-id]")?.getAttribute("data-node-id"), o = n ? this.nodes.one(n) : null;
    return !o || !(o.options.isLocked || o.options.allowDrag === !1) ? !1 : !this.movesWhileViewOnly(o) && !this.editsWhileViewOnly(o);
  }
  viewOnlyMoverAt(t) {
    const n = t?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    return !!n && this.movesWhileViewOnly(this.nodes.one(n));
  }
  governanceOf(t) {
    return !t || this._dragPolicies.length === 0 ? null : vc(this._dragPolicies, t);
  }
  capabilitiesOf(t) {
    if (this._policyAuthority > 0) return Ge;
    const e = this._dragPolicies.length === 0 ? Ge : this.governanceOf(t)?.capabilities ?? Ge, n = this.hostCapabilities(t), o = Mh(t) ? { canConnect: !1, ...!(this.selectedNodes || []).includes(t) && { canMove: !1 } } : null;
    return n || o ? Object.freeze({ ...e, ...o, ...n }) : e;
  }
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
  mayMove(t) {
    return t ? !t.options?.isLocked && this.capabilitiesOf(t).canMove !== !1 : !1;
  }
  isHostNarrowed(t) {
    return this._policyAuthority === 0 && this.hostCapabilities(t) !== null;
  }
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
  isDerivedNode(t) {
    const e = this.governanceOf(t);
    return !!e && !e.capabilities.persist;
  }
  freeNodes(t) {
    const e = t ?? this.nodes.allNodes;
    return this._dragPolicies.length === 0 ? e : e.filter((n) => !this.governanceOf(n));
  }
  withPolicyAuthority(t) {
    this._policyAuthority++;
    try {
      return t();
    } finally {
      this._policyAuthority--;
    }
  }
  cancelGovernedDrag(t = "host") {
    const e = this._governedDragNode;
    return !e || typeof e.cancelGovernedDrag != "function" ? !1 : e.cancelGovernedDrag(t);
  }
  refreshGovernance() {
    this.nodes?.allNodes.forEach((e) => e.applyGovernance?.());
    const t = this.selectedNodes.filter((e) => this.capabilitiesOf(e).canSelect);
    t.length !== this.selectedNodes.length && this.selectionChanged(), this.selectedNodes = t, this.selectedNodes.length && this.updateSelectionResizeRotate();
  }
  takeInlineDraft() {
    for (const t of this.nodes?.allNodes ?? []) {
      const e = t.editor?.draft?.();
      if (e) return { id: t.id, draft: e };
    }
    return null;
  }
  resumeInlineDraft(t) {
    if (!t || this._destroyed) return !1;
    const e = this.nodes?.one?.(t.id);
    if (!e?.editor || e.editor.isInlineEditing?.() || this.nodes.allNodes.some((r) => r.editor?.isInlineEditing?.())) return !1;
    const { text: n, selection: o, returnFocus: s } = t.draft;
    return e.editor.startInline({ text: n, selection: o ?? { start: n.length, end: n.length }, returnFocus: s, preventScroll: !0 }) === !0;
  }
  offerFreeMove(t, e) {
    if (!(!this._dragPolicies.length || this.governanceOf(t)))
      for (const n of this._dragPolicies.slice())
        try {
          n.onFreeMove?.(t, e);
        } catch (o) {
          console.warn("DRAG_POLICY: onFreeMove threw", o);
        }
  }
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
  offerFreeTextCommit(t) {
    if (!(!this._dragPolicies.length || this.governanceOf(t)))
      for (const e of this._dragPolicies.slice())
        try {
          e.onFreeTextCommit?.(t);
        } catch (n) {
          console.warn("DRAG_POLICY: onFreeTextCommit threw", n);
        }
  }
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
  beginHostStep() {
    this.undoRedo?.flushPending?.(), this.undoRedo?.refreshHostState?.();
  }
  endHostStep() {
    this.undoRedo?.snapAfterGesture?.();
  }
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
  screenSelection(t, e) {
    if (t = t.filter((o) => this.capabilitiesOf(o).canSelect), this._policyAuthority > 0) return { nodes: t, addToSelection: e };
    const n = (o) => !!this.governanceOf(o);
    return t.length > 1 ? t = t.filter((o) => !n(o)) : t.length === 1 && n(t[0]) && (e = !1), e && this.selectedNodes.some(n) && (e = !1), { nodes: t, addToSelection: e };
  }
  clientToWorld(t) {
    const e = this.canvas.point(t.x, t.y);
    return { x: e.x, y: e.y };
  }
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
  hitTestNodes(t, e, n = {}) {
    const o = (e ?? this.nodes.allNodes).filter((s) => s && s !== n.exclude);
    return wc(t, o, n.padding ?? 0);
  }
  exportJSON(t, e) {
    const n = we(this, t, e);
    return JSON.stringify(n);
  }
  async loadJSON(t, e = !1, n = !1, o, s = {}) {
    await xe(t, this, e, n, { settle: !s.partial, linesOnly: s.linesOnly }), s.partial || this.loaded(s.history);
  }
  settleLoad({ history: t } = {}) {
    this._destroyed || (this.keepFramesBehind(), this.keepLinesUnderNotes(), this.loaded(t));
  }
  loaded(t) {
    this.viewCull?.refresh(), this.collab?.documentLoaded?.(), t !== !1 && (this.undoRedo?.clear?.(), this.undoRedo?.snap?.(!0));
  }
  snapshot() {
    return ki(this);
  }
  svg(t, e) {
    return Rn(this, t, e);
  }
  async png(t, e) {
    return vs(this, t, e);
  }
  pngSync(t) {
    return this.png(t);
  }
  removeLayoutOverlaps(t) {
    xs(this, t);
  }
  applyLayout(t, e, n) {
    Ss(this, t, e, n);
  }
  packageLayout() {
    return As(this);
  }
  displayLocks() {
    this.nodes.allNodes.forEach((t) => {
      t.options.isLocked && M("LOCK_DEBUG: Displaying lock for", t.id);
    });
  }
  hideLocks() {
    M("LOCK_DEBUG: Hiding all locks");
  }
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
  "onSlateReplaced"
]);
let Yt = me;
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
    commentAuthor: t.author,
    commentTimestamp: t.timestamp || Date.now()
  });
}
function Ph(i, t) {
  const e = i.nodes.one(t);
  return !e || !e.options.isComment ? !1 : i.removeNode(t);
}
function Ih(i) {
  return i.nodes.allNodes.filter(
    (t) => t.options.isComment === !0
  );
}
const Dh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  createComment: Oh,
  getComments: Ih,
  removeComment: Ph
}, Symbol.toStringTag, { value: "Module" }));
function Wo(i) {
  return new Map(i.nodes.map((t) => [t.options.id, t]));
}
function Yo(i) {
  const t = /* @__PURE__ */ new Map();
  return i.nodes.forEach((e) => e.relationships.associations.forEach((n) => t.set(n.id, n))), t;
}
function Lh(i, t, e) {
  const n = (a) => Ze[a].read(e), o = (...a) => a.some((l) => t[l] !== void 0), s = [];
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
      ...o("textOffset") ? { textOffset: e.textOffset ?? { x: 0, y: 0 } } : {},
      ...o("textLines") ? { textLines: e.textLines ?? [] } : {}
    }
  });
  for (const a of ["borderColor", "borderWidth", "borderOpacity", "borderStyle"])
    o(a) && s.push({ type: "onNodeBorderPropertiesChanged", data: { id: i, prop: a, val: e[a] } });
  const r = o("shape") && t.shape && typeof t.shape == "object";
  if ((o("width", "height") || r) && s.push({ type: "onNodeResized", data: { id: i, width: e.width, height: e.height } }), o("x", "y") && s.push({ type: "onNodesMove", data: { dur: 350, nodes: [{ id: i, x: n("x"), y: n("y") }] } }), o("rotationAngle") && s.push({ type: "onNodeRotated", data: { id: i, rotationAngle: n("rotationAngle") } }), o("locked") && s.push({ type: n("locked") ? "onNodeLocked" : "onNodeUnlocked", data: { id: i } }), o("templateCategory", "hiddenControls")) {
    const a = {};
    if (o("templateCategory") && Object.assign(a, { isCategory: e.isCategory === !0, categoryName: e.categoryName ?? null }), o("hiddenControls")) for (const l of Object.values(ti)) a[l] = e[l] !== !1;
    s.push({ type: "onNodeOptionsChanged", data: { id: i, options: a } });
  }
  return o("animation") && s.push({ type: "onNodeEffectChanged", data: { id: i, filter: { apply: "vect", id: n("animation"), isAnimation: !0 } } }), o("effect") && s.push({ type: "onNodeEffectChanged", data: { id: i, filter: { apply: "vect", id: n("effect") } } }), o("link") && s.push(e.link ? { type: "onNodeLinkAdded", data: { id: i, link: { ...e.link } } } : { type: "onNodeLinkRemoved", data: { id: i } }), o("groupId") && s.push({ type: "onNodesMove", data: { dur: 0, nodes: [{ id: i, groupId: n("groupId") }] } }), s.push(..._r(i, t, e), ...kr(i, t, e), ...Tr(i, t, e)), s;
}
function Ns(i, t, e) {
  const n = Wo(t), o = Wo(e), s = Yo(t), r = Yo(e);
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
        if (["toNote", "fromNote", "toPoint", "fromPoint"].some((f) => h[f] !== void 0) && c)
          return [
            { type: "removeRelationship", data: { id: a, parentId: c.parentId, childId: c.childId } },
            { type: "addRelationship", data: { ...l } }
          ];
        const u = Object.keys(h).flatMap(
          (f) => f === "ends" ? ["sourceAnchor", "targetAnchor"] : f === "fromEnd" ? ["sourceAnchor"] : f === "toEnd" ? ["targetAnchor"] : [f]
        );
        return [...new Set(u)].map((f) => ({
          type: "onLinePropertiesChanged",
          data: { id: l.parentId, associationId: a, prop: f, val: l[f] ?? null }
        }));
      });
    case "arrange_nodes": {
      const a = (i.target?.ids || []).flatMap((l) => {
        const c = o.get(l);
        return c ? [{ id: l, x: Ze.x.read(c.options), y: Ze.y.read(c.options) }] : [];
      });
      return a.length ? [{ type: "onNodesMove", data: { dur: 450, nodes: a } }] : [];
    }
    case "update_slate": {
      const a = i.changes || {}, l = [], c = e.options;
      if (a.name !== void 0 && l.push({ type: "onSlateNameChanged", data: { name: e.options.name } }), a.description !== void 0 && l.push({ type: "onSlateDescriptionChanged", data: { description: e.options.description } }), a.background !== void 0) {
        const h = Er(a.background);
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
            ...h.backgroundGradientStops ? { gradientStops: h.backgroundGradientStops } : {},
            ...h.backgroundGrain ? { grain: h.backgroundGrain } : {},
            ...h.backgroundGlows ? { glows: h.backgroundGlows } : {},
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
  let a = Cr(i);
  const l = Un(a, t, { userMessage: e, replay: n, ...r }), c = [];
  for (const g of l.materializedPlan.operations) {
    const b = Un(a, { message: t.message, operations: [g] }, { userMessage: e, replay: !0, ...r }).slate, w = Ns(g, a, b), x = new Set(a.nodes.map((v) => v.options.id));
    c.push({ packages: w, created: b.nodes.map((v) => v.options.id).filter((v) => !x.has(v)) }), a = b;
  }
  const h = i.v2 ?? i, d = (g) => g.map((b) => h.nodes?.one?.(b)).filter((b) => b?.ready && !b.relationships), u = (g) => {
    g.packages.length && i.collab.invoke(g.packages);
    const b = d(g.created);
    return b.length ? Promise.all(b.map((w) => w.ready)) : null;
  }, f = () => {
    let g = null;
    for (const b of c)
      g ? g = g.then(() => u(b)) : g = u(b);
    return (g ?? Promise.resolve()).then(() => {
    });
  }, p = s ?? (o ? null : "others");
  let m;
  p === "others" && typeof h.othersChange == "function" ? m = h.othersChange(f) : p === "own" && typeof h.ownStep == "function" ? m = h.ownStep(f) : m = f();
  const y = c.flatMap((g) => g.packages);
  return o && y.length && i.collab.send(y), {
    message: l.materializedPlan.message,
    report: l.report,
    materializedPlan: l.materializedPlan,
    applied: m
  };
}
const ud = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  applySlateOperations: zh,
  packagesForOperation: Ns
}, Symbol.toStringTag, { value: "Module" }));
class ft {
  live(t) {
    const e = z(this.v2.options || {});
    for (const n of Object.keys(t))
      n !== "id" && !(n in e) && n in rt({ [n]: t[n] }) && delete t[n];
    return e;
  }
  constructor(t = {}) {
    this.optionState = { id: at(), ...t }, this.options = new Proxy(this.optionState, {
      get: (e, n, o) => {
        if (typeof n != "string" || !this.v2)
          return Reflect.get(e, n, o);
        const s = this.live(e);
        return Object.prototype.hasOwnProperty.call(s, n) ? s[n] : Reflect.get(e, n, o);
      },
      set: (e, n, o, s) => {
        const r = Reflect.set(e, n, o, s);
        return r && typeof n == "string" && this.v2 && Object.assign(this.v2.options, rt({ [n]: o })), r;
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
      has: (e, n) => typeof n == "string" && this.v2 ? n in this.live(e) || n in e : Reflect.has(e, n),
      ownKeys: (e) => {
        if (!this.v2) return Reflect.ownKeys(e);
        const n = Reflect.ownKeys(this.live(e));
        return Array.from(/* @__PURE__ */ new Set([...Reflect.ownKeys(e), ...n]));
      },
      getOwnPropertyDescriptor: (e, n) => {
        const o = this.v2 && typeof n == "string" ? this.live(e) : null, s = Reflect.getOwnPropertyDescriptor(e, n);
        if (s || !o) return s;
        if (Object.prototype.hasOwnProperty.call(o, n))
          return { configurable: !0, enumerable: !0, writable: !0 };
      }
    }), this.resize = new Gh(this), this.relationships = new Bh(this);
  }
  png(t, e) {
    const n = typeof t == "function" ? t : e, o = Array.isArray(t) ? t : void 0, s = this.v2;
    if (!s || !n) return;
    const r = o && o.length > 0 ? o : [s.id];
    s.slate.png(
      { nodes: r, noBackground: !0, asBinary: !0 },
      (a) => n(a)
    );
  }
  svg(t, e) {
    const n = typeof t == "function" ? t : e, o = Array.isArray(t) ? t : void 0, s = this.v2;
    if (!s || !n) return;
    const r = o && o.length > 0 ? o : [s.id];
    s.slate.svg(
      { nodes: r, noBackground: !0 },
      (a) => n(a)
    );
  }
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
  addAssociation(t, e) {
    if (!this.owner.v2)
      throw new Error(
        "SLATEBOX_COMPAT: add the node to a slate before creating associations"
      );
    const n = t instanceof ft ? t.v2 : t;
    if (!n)
      throw new Error(
        "SLATEBOX_COMPAT: child node must be added to the slate first"
      );
    return this.owner.v2.relationships?.addAssociation(n, e);
  }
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
  add(t) {
    const e = t instanceof ft ? t : new ft(t), n = rt(e.options), o = this.v2Slate.addNode(n);
    return e.v2 = o, e.slate = this.owner, this.wrappers.set(o.id, e), e;
  }
  addRange(t) {
    return (t || []).map((e) => this.add(e));
  }
  one(t) {
    const e = this.v2Slate.nodes.one(t);
    if (e)
      return this.wrap(e);
  }
  get allNodes() {
    return this.v2Slate.nodes.allNodes.map((t) => this.wrap(t));
  }
  packageLayout() {
    const e = this.v2Slate.nodes.allNodes, n = [], o = {}, s = {};
    return e.forEach((r) => {
      const a = r.options || {}, l = z(a);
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
  applyLayout(t, e) {
    const n = this.v2Slate, o = t?.exportNodes || {}, s = typeof e == "function" ? e : void 0, r = typeof e == "object" ? e : {}, a = Object.keys(o).filter((l) => n.nodes.one(l)).map((l) => ({
      id: l,
      x: parseFloat(o[l].x),
      y: parseFloat(o[l].y)
    }));
    n.applyLayout(a, s), r.skipCenter || n.centerContent();
  }
  nodeMovePackage(t = {}) {
    const e = this.v2Slate, n = new Map((t.moves || []).map((s) => [s.id, s])), o = t.nodes ? t.nodes.map((s) => s instanceof ft ? s.v2 : s).filter(Boolean) : t.moves ? t.moves.map((s) => e.nodes.one(s.id)).filter(Boolean) : e.nodes.allNodes;
    return {
      dur: t.dur ?? 300,
      easing: t.easing ?? ">",
      textPositions: o.map((s) => ({
        id: s.id,
        textPosition: { x: 0, y: 0, transform: "" }
      })),
      nodeOptions: o.map((s) => {
        const r = n.get(s.id), a = z(s.options || {});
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
  wrap(t) {
    let e = this.wrappers.get(t.id);
    return e || (e = new ft({ ...t.options }), e.options.id = t.id, this.wrappers.set(t.id, e)), e.v2 = t, e.slate = this.owner, e;
  }
}
class Hh {
  constructor(t = {}, e = {}) {
    this.savingTemplateImage = !1, this.options = {
      ...t,
      id: t.id || at()
    }, this.events = e || {}, this._shareId = this.options.shareId || at(), this.nodes = new Fh(this), this.controller = {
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
  get shareId() {
    return this.v2?.options?.shareId ?? this._shareId;
  }
  set shareId(t) {
    this._shareId = t, this.v2 && (this.v2.options.shareId = t);
  }
  get presentation() {
    return this.v2?.presentation;
  }
  get camera() {
    return this.v2?.camera;
  }
  claimArrowKeys(t) {
    this.v2?.claimArrowKeys?.(t);
  }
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
  async init() {
    const t = this.resolveContainer(), e = bn(this.options);
    delete e.container, this.options.shareId === void 0 && (e.shareId = this._shareId), e.events = this.events, this.v2 = new Yt(t, e), await this.v2.getViewportAsync(), this.options.viewPort || (this.options.viewPort = {});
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
  effect(t, e, n = {}) {
    try {
      return !!this.v2?.effect?.(t, e, n);
    } catch {
      return !1;
    }
  }
  preloadEffects() {
    return this.v2?.preloadEffects?.() ?? Promise.resolve();
  }
  exportJSON() {
    return this.assertReady(), this.v2.exportJSON();
  }
  async loadJSON(t) {
    this.assertReady(), await this.v2.loadJSON(t);
    const e = this.v2?.options;
    if (e) {
      const n = this.options.viewPort;
      this.options = { ...this.options, ...e }, n && (this.options.viewPort = n);
    }
  }
  destroy() {
    try {
      this.v2?.destroy();
    } catch {
    }
  }
  getOrientation() {
    return this.assertReady(), this.v2.getOrientation();
  }
  get collab() {
    return this.assertReady(), this.v2.collab;
  }
  get keyboard() {
    return this.assertReady(), this.v2.keyboard;
  }
  get filters() {
    return {
      availableFilters: is(),
      availableAnimations: ei()
    };
  }
  get undoRedo() {
    return this.assertReady(), this.v2.undoRedo;
  }
  get birdsEye() {
    return this.assertReady(), this.v2.birdsEye;
  }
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
  groupNodes(t) {
    return this.assertReady(), this.v2.groupNodes(this.unwrapNodes(t));
  }
  ungroupNodes(t) {
    this.assertReady(), this.v2.ungroupNodes(this.unwrapNodes(t));
  }
  getEnteredGroupId() {
    return this.assertReady(), this.v2.getEnteredGroupId();
  }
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
  alignNodes(t, e) {
    this.assertReady(), this.v2.alignNodes(t, this.unwrapNodes(e));
  }
  distributeNodes(t, e) {
    this.assertReady(), this.v2.distributeNodes(t, this.unwrapNodes(e));
  }
  removeLayoutOverlaps(t) {
    this.assertReady(), this.v2.removeLayoutOverlaps(t);
  }
  getSelectionFrame() {
    return this.assertReady(), this.v2.getSelectionFrame();
  }
  getSelectedLine() {
    return this.assertReady(), this.v2.getSelectedLine();
  }
  deleteSelection() {
    this.assertReady(), this.v2.deleteSelection();
  }
  duplicateSelection() {
    this.assertReady(), this.v2.duplicateSelection();
  }
  removeSelectedLine() {
    return this.assertReady(), this.v2.removeSelectedLine();
  }
  unwrapNodes(t) {
    if (t)
      return t.map(
        (e) => e instanceof ft ? e.v2 : e
      ).filter((e) => !!e);
  }
  disable(t, e, n) {
    this.assertReady();
    const o = this.v2;
    e || o.nodes.allNodes.forEach((s) => s.lock?.()), t || (this.options.enabled = !1, this.options.allowDrag = !1, o.disablePanZoom?.(), n && (o.birdsEye?.disable?.(), o.zoomSlider?.disable?.()));
  }
  enable(t, e) {
    this.assertReady();
    const n = this.v2;
    e || n.nodes.allNodes.forEach((o) => {
      o.options?.isLocked || o.unlock?.();
    }), t || (this.options.enabled = !0, this.options.allowDrag = !0, n.enablePanZoom?.());
  }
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
  node: ft,
  base: ln,
  utils: Za
}, Os = ["flow", "travel", "sweep"], Ps = "http://www.w3.org/2000/svg", Is = Object.freeze({ ripple: "#2d6cdf", pulse: "#2d6cdf", glow: "#2e7d32", shake: "#c62828" }), Zo = { ripple: 520, pulse: 420, glow: 1100, shake: 380 }, Ds = "data-sb-effect";
function Uh(i, t, e, n, o, s) {
  const r = i.ownerDocument;
  if (!r?.createElementNS) return null;
  const a = r.createElementNS(Ps, "rect");
  return a.setAttribute(Ds, s), a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(Math.max(1, t))), a.setAttribute("height", String(Math.max(1, e))), a.setAttribute("rx", String(n)), a.setAttribute("fill", s === "glow" ? "none" : o), a.setAttribute("fill-opacity", s === "glow" ? "0" : "0.22"), a.setAttribute("stroke", o), a.setAttribute("stroke-width", s === "glow" ? "4" : "3"), a.setAttribute("pointer-events", "none"), a.setAttribute("aria-hidden", "true"), a.style && Object.assign(a.style, { transformBox: "fill-box", transformOrigin: "center" }), i.appendChild(a), a;
}
function Wh(i, t, e = {}) {
  const n = i?.svgGroup?.node;
  if (!n || typeof n.appendChild != "function" || !(t in Zo) || Os.includes(t)) return !1;
  const o = oe(), s = Number(i?.options?.width) || 0, r = Number(i?.options?.height) || 0;
  if (s <= 0 || r <= 0) return !1;
  const a = Math.min(Number(i?.options?.borderRadius) || 6, Math.min(s, r) / 2), l = Math.min(2400, Math.max(120, e.duration ?? Zo[t])), c = e.color ?? Is[t];
  if (t === "shake") {
    if (o) return !1;
    const p = n;
    if (typeof p.animate != "function") return !1;
    try {
      p.animate(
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
  const f = t === "glow" ? [{ opacity: 0, strokeWidth: 2 }, { opacity: 1, strokeWidth: 6, offset: 0.35 }, { opacity: 0.9, strokeWidth: 4, offset: 0.7 }, { opacity: 0, strokeWidth: 3 }] : t === "pulse" ? [{ opacity: 0.9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.04)" }] : [{ opacity: 0.95, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.18)" }];
  try {
    const p = u.call(h, f, { duration: l, easing: "cubic-bezier(.2,.7,.3,1)" });
    p && "onfinish" in p && (p.onfinish = d);
  } catch {
  }
  return setTimeout(d, l + 80), !0;
}
const Yh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  EFFECT_ATTR: Ds,
  EFFECT_COLORS: Is,
  PATH_EFFECTS: Os,
  SVG_NS: Ps,
  playNodeEffect: Wh
}, Symbol.toStringTag, { value: "Module" })), Zh = (i) => i.length ? `M${i.map(([t, e]) => `${Math.round(t * 10) / 10} ${Math.round(e * 10) / 10}`).join("L")}Z` : "M0 0";
function jh(i, t, e) {
  const n = document.elementsFromPoint?.(t, e) ?? [document.elementFromPoint(t, e)];
  for (const o of n) {
    const s = o?.closest?.("[data-node-id]")?.getAttribute("data-node-id");
    if (!s) continue;
    const r = i.nodes?.one?.(s);
    if (r && ni(r.options)) return r;
  }
  return null;
}
function fd(i, t) {
  i._inkTool?.stop?.(), i.cancelLineTool?.();
  const e = i.canvas;
  if (!e || i._destroyed || i.isReadOnly?.() || i.isCommentOnly?.()) return null;
  const n = { ...t }, o = i.element ?? e.node?.parentElement ?? null, s = e.root?.()?.node ?? e.node ?? null, r = i.markersContainer || e, a = (S) => {
    const A = S.target;
    return !A || typeof A.nodeType != "number" ? !1 : !!s?.contains(A) || !!o && A === o;
  };
  let l = !1, c = null;
  const h = /* @__PURE__ */ new Set();
  let d = !1;
  const u = () => {
    if (!c || c.erasing) return;
    c.frame = 0;
    const S = n.tool === "highlighter" ? "highlighter" : "pen", A = n.size ?? (S === "highlighter" ? ct.highlighterSize : ct.penSize);
    try {
      c.preview.plot(Zh(Or(c.points, A, S)));
    } catch {
    }
  }, f = (S) => {
    const A = jh(i, S.clientX, S.clientY);
    !A || A.options?.isLocked || i.capabilitiesOf?.(A)?.canDelete !== !1 && i.removeNode(A.id);
  }, p = (S) => {
    const A = e.point(S.clientX, S.clientY), T = S.pointerType === "pen" && S.pressure > 0 ? Math.min(1, S.pressure) : 0.5;
    return [A.x, A.y, T];
  }, m = (S) => {
    const A = c;
    if (c = null, !A) return;
    A.frame && cancelAnimationFrame(A.frame);
    try {
      A.preview?.remove();
    } catch {
    }
    if (!S || A.erasing || !A.points.length) return;
    const T = n.tool === "highlighter" ? "highlighter" : "pen", _ = Nr({
      tool: T,
      color: n.color || ct.color,
      size: n.size ?? (T === "highlighter" ? ct.highlighterSize : ct.penSize),
      points: A.points
    });
    try {
      i.addNode(_.options), i.undoRedo?.snapAfterGesture?.();
    } catch (k) {
      console.warn("INK_TOOL: could not add the stroke", k);
    }
  }, y = (S) => {
    if (i._destroyed) return E.stop();
    if (!a(S)) return;
    if (S.pointerType === "pen" && (l = !0), S.pointerType === "touch") {
      if (S.isPrimary && h.clear(), h.add(S.pointerId), l) return;
      if (h.size > 1) {
        c && m(!1);
        return;
      }
    }
    if (S.pointerType === "mouse" && S.button !== 0 || c) return;
    S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation();
    const A = n.tool === "eraser" || S.pointerType === "pen" && (S.button === 5 || (S.buttons & 32) === 32), T = A ? null : r.path("M0 0").fill(n.color || ct.color).attr({ "pointer-events": "none", "fill-opacity": n.tool === "highlighter" ? ct.highlighterOpacity : 1 }).addClass("ink-tool-preview");
    c = { id: S.pointerId, points: [p(S)], preview: T, erasing: A, frame: 0 };
    try {
      s?.setPointerCapture?.(S.pointerId);
    } catch {
    }
    A ? f(S) : u();
  }, g = (S) => {
    if (!c || S.pointerId !== c.id) return;
    if (S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation(), c.erasing) {
      f(S);
      return;
    }
    const A = typeof S.getCoalescedEvents == "function" ? S.getCoalescedEvents() : [];
    for (const T of A.length ? A : [S]) {
      if (c.points.length >= Rr.points) break;
      const _ = p(T), k = c.points[c.points.length - 1];
      Math.hypot(_[0] - k[0], _[1] - k[1]) >= 0.5 && c.points.push(_);
    }
    c.frame || (c.frame = requestAnimationFrame(u));
  }, b = (S) => {
    h.delete(S.pointerId), !(!c || S.pointerId !== c.id) && (S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation(), m(S.type === "pointerup"));
  }, w = (S) => {
    a(S) && (S.type.startsWith("touch") && l && !c || (S.type === "contextmenu" || c || S.type === "mousedown" || S.type === "touchstart" || S.type === "click" || S.type === "dblclick") && (S.preventDefault(), S.stopPropagation(), S.stopImmediatePropagation?.()));
  }, x = ["mousedown", "mouseup", "click", "dblclick", "touchstart", "touchmove", "touchend", "contextmenu"], v = (S) => {
    S.key === "Escape" && (S.preventDefault(), S.stopPropagation(), c ? m(!1) : E.stop());
  }, E = {
    options: n,
    update(S) {
      Object.assign(n, S), o?.setAttribute?.("data-ink-tool", n.tool), i.options?.events?.onInkToolChanged?.({ ...n });
    },
    stop() {
      if (!d) {
        d = !0, m(!1), window.removeEventListener("pointerdown", y, !0), window.removeEventListener("pointermove", g, !0), window.removeEventListener("pointerup", b, !0), window.removeEventListener("pointercancel", b, !0), window.removeEventListener("keydown", v, !0), x.forEach((S) => window.removeEventListener(S, w, !0)), o?.removeAttribute?.("data-ink-tool"), i._inkTool === E && (i._inkTool = null);
        try {
          i.options?.events?.onInkToolChanged?.(null);
        } catch (S) {
          console.warn("INK_TOOL: after stopping", S);
        }
      }
    }
  };
  i._inkTool = E;
  try {
    i.clearSelection?.();
  } catch {
  }
  return window.addEventListener("pointerdown", y, !0), window.addEventListener("pointermove", g, !0), window.addEventListener("pointerup", b, !0), window.addEventListener("pointercancel", b, !0), window.addEventListener("keydown", v, !0), x.forEach((S) => window.addEventListener(S, w, { capture: !0, passive: !1 })), o?.setAttribute?.("data-ink-tool", n.tool), i.options?.events?.onInkToolChanged?.({ ...n }), E;
}
function pd(i, t) {
  if (!i || i._destroyed || i.isReadOnly?.() || i.isCommentOnly?.()) return { tidied: 0, ids: [] };
  const e = (t && t.length ? t : i.nodes?.allNodes || []).filter(
    (o) => o && ni(o.options) && !o.options.isLocked && i.capabilitiesOf?.(o)?.canDelete !== !1
  ), n = [];
  i.undoRedo?.flushPending?.();
  for (const o of e) {
    const s = Mr({ ...o.options, xPos: o.options.x, yPos: o.options.y });
    if (!s || i.removeNode(o.id) === !1) continue;
    const r = i.addNode(s);
    r?.id && n.push(r.id);
  }
  return n.length && i.undoRedo?.snapAfterGesture?.(), { tidied: n.length, ids: n };
}
const Xh = 3e3;
function Vh(i) {
  return i.origin === "invited" && i.invitedBy ? "added by " + J(i.invitedBy) : i.origin === "visiting" && i.via ? "via " + J(i.via) : "";
}
function md(i, t = 56) {
  const e = J(i.label), n = Vh(i), o = i.origin === "visiting" && i.via && e.endsWith("· " + J(i.via));
  return td(n && !o && !e.includes(n) ? e + " · " + n : e, t);
}
function gd(i) {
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
  const e = J(i.say ?? ""), n = ut(i.sayAt ?? null);
  return !e || n === null || t < n || t >= n + Xh ? null : e;
}
const bd = Object.freeze(["#6d28d9", "#0f766e", "#a16207", "#be185d", "#1d4ed8", "#4d7c0f"]), Kh = 6e3, qh = 600, Jh = 6, Qh = { todo: "○", doing: "◌", done: "✓", skipped: "–", stopped: "■" };
function ut(i) {
  if (i == null) return null;
  const t = i instanceof Date ? i.getTime() : typeof i == "number" ? i : Date.parse(i);
  return Number.isFinite(t) ? t : null;
}
const td = (i, t) => i.length > t ? i.slice(0, t - 1).trimEnd() + "…" : i, J = (i) => String(i ?? "").replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "").replace(/\s+/g, " ").trim(), ed = (i) => (i.targets ?? []).some((t) => typeof t == "string" && t.startsWith("ghost-")), jo = "Suggesting…", nd = "Waiting for you";
function vd(i, { landing: t = !1 } = {}) {
  const e = i.plan?.steps ?? [], n = e.findIndex((s) => s.status === "stopped");
  if (n >= 0) return "Stopped: " + J(e[n].text);
  if (t) return jo;
  if (i.waiting) return nd;
  if (i.status === "live" && ut(i.endedAt ?? null) === null && ed(i)) return jo;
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
function xd(i, t, { holdMs: e = Kh, fadeMs: n = qh, max: o = Jh } = {}) {
  const s = [];
  for (const r of i) {
    if (!r || typeof r.agentKey != "string") continue;
    const a = ut(r.expiresAt), l = ut(r.endedAt);
    if (r.status === "live" && l === null) {
      if (a === null || t >= a) continue;
      s.push({ record: r, opacity: 1, until: a });
      continue;
    }
    const h = (l ?? ut(r.updatedAt) ?? t) + e;
    t >= h + n || s.push({ record: r, opacity: t <= h ? 1 : 1 - (t - h) / n, until: h + n });
  }
  return s.sort((r, a) => (ut(a.record.updatedAt) ?? 0) - (ut(r.record.updatedAt) ?? 0)), s.slice(0, o);
}
const Sd = (i, t) => import("./gpuCamera-BYr8CvFs.mjs").then((e) => e.attachGpuCamera(i, t));
function od(i, t = {}) {
  return new Yt(i, t);
}
typeof window < "u" && (window.SlateboxJS = od, window.Slate = Yt, window.Node = fe, window.PanZoom = us, window.ResizeRotate = bi, window.BirdsEye = Si, window.Connector = vi, window.Serialization = Ra, window.ShapeRegistry = Ys, window.Relationship = xa, window.Relationships = wi, window.FontLoader = Vl, window.Images = xi, window.Editor = Ui, window.UndoRedo = Z, window.MultiSelection = fs, window.Grid = ps, window.Menu = ss, window.Keyboard = he, window.ContextMenu = Mi, window.Filters = os, window.Links = Wi, window.MediaNote = Ni, window.MediaInput = Ti, window.Export = ih, window.Collab = ws, window.Layout = ph, window.ZoomSlider = Cs, window.Comments = Dh, window.Presentation = Ri, window.Slatebox = Object.assign({}, $h, { compat: ka }));
export {
  bd as AGENT_PALETTE,
  Xh as AGENT_SAY_MS,
  Si as BirdsEye,
  ae as C,
  Eh as Camera,
  ws as Collab,
  Dh as Comments,
  vi as Connector,
  Mi as ContextMenu,
  wt as DEFAULT_NOTE_STYLE,
  Ds as EFFECT_ATTR,
  Is as EFFECT_COLORS,
  Ui as Editor,
  ih as ExportModule,
  Ge as FREE_NODE,
  os as Filters,
  Vl as FontLoader,
  vo as GOVERNED_NODE,
  ps as Grid,
  ct as INK_DEFAULTS,
  Ed as INK_TOOLS,
  xi as Images,
  Zc as Invoker,
  he as Keyboard,
  ph as Layout,
  Wi as Links,
  _d as MEDIA_FRAME_ORIGINS,
  kd as MEDIA_NOTE_SIZE,
  Td as MEDIA_PROVIDERS,
  Ti as MediaInput,
  Ni as MediaNote,
  ss as Menu,
  fs as MultiSelection,
  fe as Node,
  Wc as NodesManager,
  Os as P,
  Md as PHOTO_LIMITS,
  us as PanZoom,
  Ri as Presentation,
  xa as Relationship,
  wi as Relationships,
  bi as ResizeRotate,
  Ps as S,
  Ra as Serialization,
  Ys as ShapeRegistry,
  Yt as Slate,
  ud as SlateOperations,
  $h as Slatebox,
  od as SlateboxJS,
  Z as UndoRedo,
  Cs as ZoomSlider,
  hd as a,
  wd as agentChecklist,
  md as agentName,
  Vh as agentOrigin,
  yd as agentSaying,
  vd as agentStepText,
  Br as b,
  Te as c,
  Sh as cameraBetween,
  xh as cameraFor,
  ka as compat,
  M as d,
  od as default,
  vs as exportPNG,
  Rn as exportSVG,
  oh as exportSVGFile,
  bs as exportSVGReport,
  Ch as flightDuration,
  nh as fontsUsed,
  cd as getFilterNames,
  Sd as gpuCamera,
  wc as hitTestNodeBoxes,
  pt as i,
  Nr as inkNote,
  ni as isInkNote,
  Rd as isMediaUrl,
  An as loadExportModes,
  tr as mediaEmbedUrl,
  Nt as mediaLabel,
  oe as p,
  Vo as parseMediaUrl,
  Nd as photoNoteSize,
  Wh as playNodeEffect,
  Od as readInk,
  Pd as readInkValue,
  Id as readPhoto,
  Dd as readPhotoValue,
  Ld as recognizeInk,
  ld as registerFilter,
  un as s,
  gd as safeIconUrl,
  fd as startInkTool,
  pd as tidyInk,
  Mr as tidyInkOptions,
  Za as utils,
  Go as viewboxFor,
  Ah as viewboxWithin,
  xd as visibleAgents,
  Se as w
};
//# sourceMappingURL=slateboxjs.mjs.map
