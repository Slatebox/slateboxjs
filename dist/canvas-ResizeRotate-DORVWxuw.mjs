import { K as R, L as A, P as F, M as C, N as K, Q as E, U as T, W as g, X as _, Y as O, _ as N, $ as z, a0 as L, a1 as I, a2 as q, a3 as b, a4 as v, i as G, a5 as H, a6 as D, a7 as B, a8 as U } from "./canvas-canvas-CLU8IPn-.mjs";
function y(e, t, s, i = null) {
  return function(o) {
    o.preventDefault(), o.stopPropagation();
    var n = o.pageX || o.touches[0].pageX, r = o.pageY || o.touches[0].pageY;
    t.fire(e, {
      x: n,
      y: r,
      event: o,
      index: i,
      points: s
    });
  };
}
function w([e, t], { a: s, b: i, c: o, d: n, e: r, f: h }) {
  return [e * s + t * o + r, e * i + t * n + h];
}
var M = class {
  constructor(e) {
    this.el = e, e.remember("_selectHandler", this), this.selection = new E(), this.order = [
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
    const t = T();
    this.observer = new t.MutationObserver(this.mutationHandler);
  }
  init(e = {}) {
    this.createHandle = e.createHandle || this.createHandleFn, this.createRot = e.createRot || this.createRotFn, this.updateHandle = e.updateHandle || this.updateHandleFn, this.updateRot = e.updateRot || this.updateRotFn, this.handles = e.handles ? [...e.handles] : [...this.order], this.el.root().put(this.selection), this.updatePoints(), this.createSelection(), this.createResizeHandles(), this.updateResizeHandles(), this.createRotationHandle(), this.updateRotationHandle(), this.observer.observe(this.el.node, { attributes: !0 });
  }
  active(e, t) {
    if (!e) {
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
    this.handlePoints.forEach((e, t, s) => {
      const i = this.order[t];
      this.handles.includes(i) && (this.createHandle.call(this, this.selection, e, t, s, i), this.selection.last().addClass("svg_select_handle svg_select_handle_" + i).on("mousedown.selection", y(i, this.el, this.handlePoints, t)).on("touchstart.selection", y(i, this.el, this.handlePoints, t), void 0, { passive: !1 }));
    });
  }
  createHandleFn(e) {
    e.polyline();
  }
  updateHandleFn(e, t, s, i) {
    const o = i.at(s - 1), n = i[(s + 1) % i.length], r = t, h = [r[0] - o[0], r[1] - o[1]], a = [r[0] - n[0], r[1] - n[1]], l = Math.sqrt(h[0] * h[0] + h[1] * h[1]), d = Math.sqrt(a[0] * a[0] + a[1] * a[1]), c = [h[0] / l, h[1] / l], f = [a[0] / d, a[1] / d], p = [r[0] - c[0] * 10, r[1] - c[1] * 10], u = [r[0] - f[0] * 10, r[1] - f[1] * 10];
    e.plot([
      p,
      r,
      u
    ]);
  }
  updateResizeHandles() {
    this.handlePoints.forEach((e, t, s) => {
      const i = this.order[t];
      if (!this.handles.includes(i)) return;
      const o = this.selection.findOne(".svg_select_handle_" + i);
      o && this.updateHandle.call(this, o, e, t, s, i);
    });
  }
  createRotFn(e) {
    e.line(), e.circle(5);
  }
  getPoint(e) {
    return this.handlePoints[this.order.indexOf(e)];
  }
  getPointHandle(e) {
    return this.selection.findOne(".svg_select_handle_" + e);
  }
  updateRotFn(e, t) {
    const s = this.getPoint("t");
    e.get(0).plot(s[0], s[1], t[0], t[1]), e.get(1).center(t[0], t[1]);
  }
  createRotationHandle() {
    if (!this.handles.includes("rot")) return;
    const e = this.selection.group().addClass("svg_select_handle_rot").on("mousedown.selection", y("rot", this.el, this.handlePoints)).on("touchstart.selection", y("rot", this.el, this.handlePoints), void 0, { passive: !1 });
    this.createRot.call(this, e);
  }
  updateRotationHandle() {
    if (!this.handles.includes("rot")) return;
    const e = this.selection.findOne("g.svg_select_handle_rot");
    e && this.updateRot(e, this.rotationPoint, this.handlePoints);
  }
  updatePoints() {
    const e = this.el.bbox(), t = this.el.root().screenCTM().inverseO().multiplyO(this.el.screenCTM());
    this.handlePoints = this.getHandlePoints(e).map((s) => w(s, t)), this.rotationPoint = w(this.getRotationPoint(e), t);
  }
  getHandlePoints({ x: e, x2: t, y: s, y2: i, cx: o, cy: n } = this.el.bbox()) {
    return [
      [e, s],
      [o, s],
      [t, s],
      [t, n],
      [t, i],
      [o, i],
      [e, i],
      [e, n]
    ];
  }
  getRotationPoint({ y: e, cx: t } = this.el.bbox()) {
    return [t, e - 20];
  }
  mutationHandler() {
    this.updatePoints(), this.updateSelection(), this.updateResizeHandles(), this.updateRotationHandle();
  }
}, X = class {
  constructor(e) {
    this.el = e, e.remember("_pointSelectHandler", this), this.selection = new E(), this.order = [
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
    const t = T();
    this.observer = new t.MutationObserver(this.mutationHandler);
  }
  init(e) {
    this.createHandle = e.createHandle || this.createHandleFn, this.updateHandle = e.updateHandle || this.updateHandleFn, this.el.root().put(this.selection), this.updatePoints(), this.createSelection(), this.createPointHandles(), this.updatePointHandles(), this.observer.observe(this.el.node, { attributes: !0 });
  }
  active(e, t) {
    if (!e) {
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
    this.points.forEach((e, t, s) => {
      this.createHandle.call(this, this.selection, e, t, s), this.selection.get(t + 1).addClass("svg_select_handle_point").on("mousedown.selection", y("point", this.el, this.points, t)).on("touchstart.selection", y("point", this.el, this.points, t), void 0, { passive: !1 });
    });
  }
  createHandleFn(e) {
    e.circle(5);
  }
  updateHandleFn(e, t) {
    e.center(t[0], t[1]);
  }
  updatePointHandles() {
    this.points.forEach((e, t, s) => {
      this.updateHandle.call(this, this.selection.get(t + 1), e, t, s);
    });
  }
  updatePoints() {
    const e = this.el.root().screenCTM().inverseO().multiplyO(this.el.screenCTM());
    this.points = this.el.array().map((t) => w(t, e));
  }
  mutationHandler() {
    this.updatePoints(), this.updateSelection(), this.updatePointHandles();
  }
}, S = (e) => function(t = !0, s = {}) {
  typeof t == "object" && (s = t, t = !0);
  let i = this.remember("_" + e.name);
  return i || (t.prototype instanceof M ? (i = new t(this), t = !0) : i = new e(this), this.remember("_" + e.name, i)), i.active(t, s), this;
};
R(A, { select: S(M) });
R([
  F,
  C,
  K
], { pointSelect: S(X) });
var m = (e) => (e.changedTouches && (e = e.changedTouches[0]), {
  x: e.clientX,
  y: e.clientY
}), k = (e) => {
  let t = 1 / 0, s = 1 / 0, i = -1 / 0, o = -1 / 0;
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    t = Math.min(t, r[0]), s = Math.min(s, r[1]), i = Math.max(i, r[0]), o = Math.max(o, r[1]);
  }
  return new _(t, s, i - t, o - s);
};
function Y(e, t, s) {
  const i = [
    [e.x, e.y],
    [e.x + e.width, e.y],
    [e.x + e.width, e.y + e.height],
    [e.x, e.y + e.height]
  ].map(([o, n]) => {
    const r = o - t[0], h = n - t[1], a = r * s, l = h * s;
    return [a + t[0], l + t[1]];
  });
  return k(i);
}
var P = class {
  constructor(e) {
    this.el = e, e.remember("_ResizeHandler", this), this.lastCoordinates = null, this.eventType = "", this.lastEvent = null, this.handleResize = this.handleResize.bind(this), this.resize = this.resize.bind(this), this.endResize = this.endResize.bind(this), this.rotate = this.rotate.bind(this), this.movePoint = this.movePoint.bind(this);
  }
  active(e, t) {
    this.preserveAspectRatio = t.preserveAspectRatio ?? !1, this.aroundCenter = t.aroundCenter ?? !1, this.grid = t.grid ?? 0, this.degree = t.degree ?? 0, this.el.off(".resize"), e && (this.el.on([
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
  handleResize(e) {
    this.eventType = e.type;
    const { event: t, index: s, points: i } = e.detail, o = !t.type.indexOf("mouse");
    if (o && (t.which || t.buttons) !== 1 || this.el.dispatch("beforeresize", {
      event: e,
      handler: this
    }).defaultPrevented) return;
    this.box = this.el.bbox(), this.startPoint = this.el.point(m(t)), this.index = s, this.points = i.slice();
    const n = (o ? "mousemove" : "touchmove") + ".resize", r = (o ? "mouseup" : "touchcancel.resize touchend") + ".resize";
    e.type === "point" ? g(window, n, this.movePoint) : e.type === "rot" ? g(window, n, this.rotate) : g(window, n, this.resize), g(window, r, this.endResize);
  }
  resize(e) {
    this.lastEvent = e;
    const t = this.snapToGrid(this.el.point(m(e)));
    let s = t.x - this.startPoint.x, i = t.y - this.startPoint.y;
    this.preserveAspectRatio && this.aroundCenter && (s *= 2, i *= 2);
    const o = this.box.x + s, n = this.box.y + i, r = this.box.x2 + s, h = this.box.y2 + i;
    let a = new _(this.box);
    if (this.eventType.includes("l") && (a.x = Math.min(o, this.box.x2), a.x2 = Math.max(o, this.box.x2)), this.eventType.includes("r") && (a.x = Math.min(r, this.box.x), a.x2 = Math.max(r, this.box.x)), this.eventType.includes("t") && (a.y = Math.min(n, this.box.y2), a.y2 = Math.max(n, this.box.y2)), this.eventType.includes("b") && (a.y = Math.min(h, this.box.y), a.y2 = Math.max(h, this.box.y)), a.width = a.x2 - a.x, a.height = a.y2 - a.y, this.preserveAspectRatio) {
      const l = this.box.width ? a.width / this.box.width : 1, d = this.box.height ? a.height / this.box.height : 1, c = [
        "lt",
        "t",
        "rt",
        "r",
        "rb",
        "b",
        "lb",
        "l"
      ], f = (c.indexOf(this.eventType) + 4) % c.length, p = this.aroundCenter ? [this.box.cx, this.box.cy] : this.points[f];
      let u = this.eventType.includes("t") || this.eventType.includes("b") ? d : l;
      u = this.eventType.length === 2 ? Math.max(l, d) : u, Number.isFinite(u) || (u = 1), a = Y(this.box, p, u);
    }
    this.el.dispatch("resize", {
      box: new _(a),
      angle: 0,
      eventType: this.eventType,
      event: e,
      handler: this
    }).defaultPrevented || this.el.size(a.width, a.height).move(a.x, a.y);
  }
  movePoint(e) {
    this.lastEvent = e;
    const { x: t, y: s } = this.snapToGrid(this.el.point(m(e))), i = this.el.array().slice();
    i[this.index] = [t, s], !this.el.dispatch("resize", {
      box: k(i),
      angle: 0,
      eventType: this.eventType,
      event: e,
      handler: this
    }).defaultPrevented && this.el.plot(i);
  }
  rotate(e) {
    this.lastEvent = e;
    const t = this.startPoint, s = this.el.point(m(e)), { cx: i, cy: o } = this.box, n = t.x - i, r = t.y - o, h = s.x - i, a = s.y - o, l = Math.sqrt(n * n + r * r) * Math.sqrt(h * h + a * a);
    if (l === 0) return;
    let d = Math.acos((n * h + r * a) / l) / Math.PI * 180;
    if (!d) return;
    s.x < t.x && (d = -d);
    const c = new O(this.el), { x: f, y: p } = new N(i, o).transformO(c), { rotate: u } = c.decompose(), x = this.snapToAngle(u + d) - u;
    this.el.dispatch("resize", {
      box: this.box,
      angle: x,
      eventType: this.eventType,
      event: e,
      handler: this
    }).defaultPrevented || this.el.transform(c.rotateO(x, f, p));
  }
  endResize(e) {
    this.eventType !== "rot" && this.eventType !== "point" && this.resize(e), this.lastEvent = null, this.eventType = "", z(window, "mousemove.resize touchmove.resize"), z(window, "mouseup.resize touchend.resize");
  }
  snapToGrid(e) {
    return this.grid && (e.x = Math.round(e.x / this.grid) * this.grid, e.y = Math.round(e.y / this.grid) * this.grid), e;
  }
  snapToAngle(e) {
    return this.degree && (e = Math.round(e / this.degree) * this.degree), e;
  }
};
R(A, { resize: function(e = !0, t = {}) {
  typeof e == "object" && (t = e, e = !0);
  let s = this.remember("_ResizeHandler");
  return s || (e.prototype instanceof P ? (s = new e(this), e = !0) : s = new P(this), this.remember("_resizeHandler", s)), s.active(e, t), this;
} });
function W(e, t, s) {
  const i = e, o = [i[0] - t[0], i[1] - t[1]], n = [i[0] - s[0], i[1] - s[1]], r = Math.sqrt(o[0] * o[0] + o[1] * o[1]) || 1, h = Math.sqrt(n[0] * n[0] + n[1] * n[1]) || 1, a = [o[0] / r, o[1] / r], l = [n[0] / h, n[1] / h], d = [i[0] - 10 * a[0], i[1] - 10 * a[1]], c = [i[0] - 10 * l[0], i[1] - 10 * l[1]], f = [d, i, c];
  return f.every(
    (u) => Number.isFinite(u[0]) && Number.isFinite(u[1])
  ) ? f : null;
}
class j {
  constructor(t, s = {}) {
    this.isActive = !1, this._interacting = !1, this._didRotate = !1, this._didResize = !1, this._readout = new L(), this._cancelled = !1, this._keyPending = !1, this.onGestureKey = (i) => {
      if (i.key !== "Escape" || !this._interacting || !this._rot) return;
      i.preventDefault(), i.stopImmediatePropagation();
      const o = this.node, n = this._rot.angle;
      this._cancelled = !0, this._didRotate = this._didResize = !1, o && (o.options.rotate?.rotationAngle ?? 0) !== n && (o.applyInteractionRotation(n), o.finalizeInteraction(), o.slate?.notifyNodeChanged(o)), this.finish(), o?.slate?.announce?.("Rotate cancelled");
    }, this.scheduleFinish = () => {
      this._cancelled && setTimeout(() => this._cancelled = !1, 0), this._interacting && (clearTimeout(this._endTimer), this._endTimer = setTimeout(() => this.finish(), 0));
    }, this.node = t, this.target = t.resizeTarget ?? t.backgroundRect, this.options = {
      resizeEnabled: !0,
      rotateEnabled: !0,
      preserveAspectRatio: !1,
      aroundCenter: !1,
      grid: 0,
      degree: 0,
      ...s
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
    const t = this.node.slate, s = t?.governanceOf?.(this.node) || t?.isHostNarrowed?.(this.node) ? t.capabilitiesOf(this.node) : null, i = !!this.options.resizeEnabled && s?.canResize !== !1, o = !!this.options.rotateEnabled && s?.canRotate !== !1;
    try {
      const n = this.target;
      if (typeof n.select == "function" && (n.select({
        rotationPoint: s ? o : this.options.rotateEnabled,
        updateHandle: (r, h, a, l) => {
          const d = l[(a - 1 + l.length) % l.length], c = l[(a + 1) % l.length], f = W(h, d, c);
          f && r.plot(f);
        },
        createRot: q,
        updateRot: I
      }), (s ? o : this.options.rotateEnabled) && this.wireKnobKeyboard()), (s ? i || o : this.options.resizeEnabled) && typeof n.resize == "function" && n.resize({
        preserveAspectRatio: this.options.preserveAspectRatio,
        aroundCenter: this.options.aroundCenter,
        grid: this.options.grid ?? 1,
        degree: this.options.degree ?? 0.1
      }), this.styleSelectionUi(), s && this.hideHandles(!i, !o), this.node.svgGroup?.node?.querySelector?.(":scope > [data-sb-hit]")) {
        const r = n.remember?.("_selectHandler")?.selection?.node?.querySelector?.(".svg_select_shape");
        r && r.setAttribute("visibility", "hidden");
      }
      this.addEventListeners(), this.isActive = !0;
    } catch (n) {
      console.warn("Failed to enable resize/rotate:", n);
    }
  }
  styleSelectionUi() {
    try {
      const t = this.target.node, s = t.ownerSVGElement || t;
      s.querySelectorAll(
        ".svg_select_shape, .svg_select_shape_pointSelect"
      ).forEach((n) => {
        n.classList.contains("svg_select_shape") && (n.setAttribute("stroke", "#4A90E2"), n.setAttribute("stroke-width", "1.5"), n.setAttribute("stroke-dasharray", "5 5"), n.setAttribute("stroke-opacity", "0.55")), n.setAttribute("fill", "none"), n.setAttribute("fill-opacity", "0"), n.setAttribute("pointer-events", "none"), n.style.fill = "none", n.style.fillOpacity = "0", n.style.pointerEvents = "none";
      }), s.querySelectorAll(".svg_select_handle").forEach((n) => {
        n.setAttribute("stroke-width", "6"), n.setAttribute("stroke", "#4A90E2"), n.style.pointerEvents = "all";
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
    const s = () => {
      const i = v(this.node?.options.rotate?.rotationAngle ?? 0);
      t.setAttribute("aria-valuenow", String(Math.round(i))), t.setAttribute("aria-valuetext", `${Math.round(i)} degrees`);
    };
    s(), t.addEventListener("focus", () => {
      t.style.outline = "none", t.querySelector("circle")?.setAttribute("stroke", "#1f56b8"), t.querySelector("circle")?.setAttribute("stroke-width", String(2.5 / this.overlayScale()));
    }), t.addEventListener("blur", () => {
      this.commitKeyRotation(), t.__paintKnob?.(), t.querySelector("circle")?.setAttribute("stroke-width", String(1 / this.overlayScale()));
    }), t.addEventListener("keydown", (i) => {
      const o = this.node?.svgGroup?.node;
      if (i.key === "Tab" && !i.shiftKey) {
        o?.focus();
        return;
      }
      if (i.key === "Escape") {
        o?.focus();
        return;
      }
      if (i.key === "Tab") {
        i.preventDefault(), i.stopPropagation();
        const a = this.node?.connectionHandles?.left?.node;
        a?.isConnected && a.getBoundingClientRect().width > 0 ? (a.setAttribute("tabindex", "0"), a.focus()) : o?.focus();
        return;
      }
      const n = this.node?.options.rotate?.rotationAngle ?? 0;
      let r = null;
      const h = i.key === "ArrowRight" || i.key === "ArrowUp" ? 1 : i.key === "ArrowLeft" || i.key === "ArrowDown" ? -1 : 0;
      h ? r = i.shiftKey ? (h > 0 ? Math.floor(n / b) + 1 : Math.ceil(n / b) - 1) * b : Math.round(n) + h : i.key === "Home" && (r = 0), r !== null && (i.preventDefault(), i.stopPropagation(), this.previewKeyRotation(r), s());
    }), t.addEventListener("keyup", (i) => {
      /^Arrow|^Home$/.test(i.key) && this.commitKeyRotation();
    });
  }
  focusKnob() {
    const t = this.isActive ? this.knobElement() : null;
    return !t || t.style.display === "none" || !(t.getBoundingClientRect().width > 0) ? !1 : (t.focus(), document.activeElement === t);
  }
  previewKeyRotation(t) {
    const s = this.node;
    s && (s.applyInteractionRotation(v(t)), s.finalizeInteraction(), s.slate?.notifyNodeChanged(s), this._keyPending = !0, clearTimeout(this._keyCommitTimer), this._keyCommitTimer = setTimeout(() => this.commitKeyRotation(), 700));
  }
  commitKeyRotation() {
    if (clearTimeout(this._keyCommitTimer), !this._keyPending) return;
    this._keyPending = !1;
    const t = this.node;
    t && this.rotateTo(t.options.rotate?.rotationAngle ?? 0);
  }
  rotateTo(t) {
    const s = this.node;
    if (!s) return;
    const i = v(t);
    s.applyInteractionRotation(i), s.finalizeInteraction();
    const { id: o, options: n, slate: r } = s;
    r?.broadcast?.("onNodeRotated", {
      id: o,
      rotate: n.rotate,
      width: n.width,
      height: n.height,
      x: n.x,
      y: n.y
    }), r?.notifyNodeChanged(s), r?.announce?.(`Rotated to ${Math.round(i)} degrees`);
  }
  overlayScale() {
    try {
      const t = this.target.root().screenCTM(), s = Math.hypot(t.a, t.b);
      return s > 0 && Number.isFinite(s) ? s : 1;
    } catch {
      return 1;
    }
  }
  toWorld(t) {
    try {
      const s = this.node.slate?.canvas?.node?.getScreenCTM?.();
      if (!s) return null;
      const i = new DOMPoint(t.x, t.y).matrixTransform(s.inverse());
      return Number.isFinite(i.x) && Number.isFinite(i.y) ? { x: i.x, y: i.y } : null;
    } catch {
      return null;
    }
  }
  hideHandles(t, s) {
    const i = [
      t ? ".svg_select_handle:not(.svg_select_handle_rot)" : "",
      s ? ".svg_select_handle_rot" : ""
    ].filter(Boolean);
    if (i.length)
      try {
        const o = this.target.node;
        (o.ownerSVGElement || o).querySelectorAll(i.join(", ")).forEach((r) => {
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
      if (G(t.detail?.event?.detail?.event)) {
        t.preventDefault();
        return;
      }
      this.finish(), this._cancelled = !1;
      const s = t.detail.handler, i = t.detail.event.detail.event;
      s.preserveAspectRatio = !!(this.options.preserveAspectRatio || i.shiftKey);
      const o = this.node.options, n = this.target.bbox();
      if (this._start = {
        x: o.x ?? 0,
        y: o.y ?? 0,
        width: o.width ?? 0,
        height: o.height ?? 0,
        angle: o.rotate?.rotationAngle ?? 0,
        localX: n.x,
        localY: n.y
      }, this._rot = void 0, t.detail.event?.type === "rot") {
        const h = H(i), a = h && this.toWorld(h);
        a && (this._rot = {
          angle: o.rotate?.rotationAngle ?? 0,
          centre: { x: (o.x ?? 0) + (o.width ?? 0) / 2, y: (o.y ?? 0) + (o.height ?? 0) / 2 },
          grab: a
        }), document.documentElement.style.cursor = D, window.addEventListener("keydown", this.onGestureKey, !0), this.knobElement()?.setAttribute("data-state", "active"), this.knobElement()?.__paintKnob?.();
      }
      this._interacting = !0, this._didRotate = this._didResize = !1, this.node.disableConnectionHandles();
      const r = this.target.remember("_selectHandler")?.getHandlePoints(n);
      r && queueMicrotask(() => {
        s.points = r;
      });
    }), this.target.on("resize.resizerotate", (t) => {
      const { box: s, angle: i, eventType: o } = t.detail ?? {};
      if (this._cancelled) {
        t.preventDefault();
        return;
      }
      const n = this._start;
      if (!(!n || !s)) {
        if (t.preventDefault(), this.node.slate?.frameGestureStart?.("resize"), o === "rot") {
          const r = t.detail?.event, h = H(r), a = h && this.toWorld(h);
          let l = null;
          if (this._rot && a ? l = B(this._rot.angle, this._rot.centre, this._rot.grab, a, {
            shift: !!r?.shiftKey,
            coarse: typeof r?.type == "string" && r.type.startsWith("touch")
          }) : Number.isFinite(i) && i && (l = U((this.node.options.rotate?.rotationAngle ?? 0) + i)), l === null) return;
          this._didRotate = !0, l !== (this.node.options.rotate?.rotationAngle ?? 0) && this.node.applyInteractionRotation(l), h && this._readout.show(l, h.x, h.y, typeof r?.type == "string" && r.type.startsWith("touch")), this.options.onRotate?.(t);
        } else {
          this._didResize = !0, this.node.backgroundRect.move(s.x, s.y), this.node.resizeTarget?.move(s.x, s.y), this.node.setSize(s.width, s.height);
          const r = this.node.options.width ?? s.width, h = this.node.options.height ?? s.height, a = s.x - n.localX + (r - n.width) / 2, l = s.y - n.localY + (h - n.height) / 2, d = n.angle * Math.PI / 180;
          this.node.options.x = n.x + (n.width - r) / 2 + Math.cos(d) * a - Math.sin(d) * l, this.node.options.y = n.y + (n.height - h) / 2 + Math.sin(d) * a + Math.cos(d) * l, this.node.svgGroup.fire("transform");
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
    const { id: s, options: i, slate: o } = this.node;
    (this._didRotate || this._didResize) && (this.node.finalizeInteraction(), this._didRotate && o?.announce?.(`Rotated to ${Math.round(v(i.rotate?.rotationAngle ?? 0))} degrees`), o?.broadcast?.(this._didRotate ? "onNodeRotated" : "onNodeResized", {
      id: s,
      rotate: i.rotate,
      width: i.width,
      height: i.height,
      x: i.x,
      y: i.y,
      ...!this._didRotate && { vectorPath: i.vectorPath }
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
export {
  j as ResizeRotate,
  W as computeSelectHandlePlot
};
