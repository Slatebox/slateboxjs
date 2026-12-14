import { b as E, i as L, s as X } from "./slateboxjs.mjs";
import { b as Y } from "./describe-1lV3BPZQ.mjs";
function F(t, e) {
  try {
    const [r, n] = X(t, e[0], e[1]), o = t.bbox();
    return !o || !o.width || !o.height ? null : Y((r - o.x) / o.width, (n - o.y) / o.height);
  } catch {
    return null;
  }
}
function H(t, e) {
  const r = e ? t.source : t.target;
  return r && r._isPhantomRect ? "free" : (e ? t.sourceAnchor : t.targetAnchor) ? "pinned" : "follow";
}
function m(t, e, r) {
  const n = e && e.glyph;
  if (!n) return;
  if (e.glyphState !== r) {
    n.clear();
    const a = t.handleStroke, c = (l, k) => {
      l().fill("none").stroke({ color: "#ffffff", width: k + 3, linejoin: "round" }), l().fill("none").stroke({ color: a, width: k, linejoin: "round" });
    };
    r === "pinned" ? n.rect(10, 10).center(0, 0).fill(a).stroke({ color: "#ffffff", width: 1.5 }) : c(r === "free" ? () => n.polygon("0,-8 8,0 0,8 -8,0") : () => n.circle(13).center(0, 0), 2.5), e.glyphState = r, n.attr("data-state", r);
  }
  const [o, s] = e.position || [0, 0];
  n.attr("transform", `translate(${o},${s})`);
}
function N(t, e) {
  return t && typeof t[e] == "function";
}
function T(t, e, r) {
  if (!t.showHandles) return null;
  const n = t.handleContainer || t.container, o = e ? "source" : "target", s = n.group().addClass("connector-handle-glyph").attr({ "data-end": o, "pointer-events": "none", "aria-hidden": "true" }), a = n.circle(t.handleHitRadius * 2).attr({
    cx: r[0],
    cy: r[1],
    fill: "#ffffff",
    "fill-opacity": 1e-3,
    stroke: "none",
    "pointer-events": "all"
  }).addClass("connector-handle").addClass(e ? "connector-handle-source" : "connector-handle-target");
  try {
    a.node.style.cursor = "grab", a.node.style.touchAction = "none";
  } catch {
    a.node.setAttribute("style", "cursor: grab; touch-action: none");
  }
  const c = {
    element: a,
    glyph: s,
    glyphState: null,
    isSource: e,
    position: r,
    isDetached: !1,
    originalTarget: e ? t.source : t.target
  };
  return m(t, c, H(t, e)), I(t, c), c;
}
function P(t) {
  if (t) {
    try {
      t.element && t.element.remove();
    } catch {
    }
    try {
      t.glyph && t.glyph.remove();
    } catch {
    }
  }
}
function I(t, e) {
  let r = null, n = !1;
  if (!N(e.element, "draggable")) {
    console.warn(
      "svg.draggable.js plugin not available for connector handles. Install @svgdotjs/svg.draggable.js for proper drag functionality."
    );
    return;
  }
  e.element.draggable(), e.element.on("beforedrag", function(o) {
    if (L(o.detail && o.detail.event)) {
      o.preventDefault();
      return;
    }
    e.element.cx(), e.element.cy();
    try {
      e.element.node.style.cursor = "grabbing";
    } catch {
      e.element.node.setAttribute("style", "cursor: grabbing");
    }
    e.element.front(), n = !1;
  }).on("dragmove", function(o) {
    n || (n = !0, W(t, e));
    const s = [e.element.cx(), e.element.cy()];
    e.position = s;
    const a = o.detail.event;
    r = G(t, a, e), V(r), B(t, e, s, r);
    let c = "free";
    r && (c = F(r, s) ? "pinned" : "follow"), m(t, e, c);
  }).on("dragend", function(o) {
    try {
      e.element.node.style.cursor = "grab";
    } catch {
      e.element.node.setAttribute("style", "cursor: grab");
    }
    if (t.debugMode && D(t.container), !n) {
      r = null, typeof t.onLineClick == "function" && t.onLineClick();
      return;
    }
    if (n = !1, r)
      z(t, e, r), M();
    else {
      const s = [e.element.cx(), e.element.cy()], a = Z(t, s);
      e.isSource ? t._sourcePhantomRect = a : t._targetPhantomRect = a, z(t, e, a);
    }
    r = null;
  });
}
function W(t, e) {
  e.isDetached = !0, e.originalTarget || (e.originalTarget = e.isSource ? t.source : t.target), e.originalType || (e.originalType = t.type);
  const r = e.isSource ? t.source : t.target;
  r && r._isPhantomRect && (r.remove(), e.isSource ? t._sourcePhantomRect = null : t._targetPhantomRect = null), e.isSource ? t.source = null : t.target = null;
}
function B(t, e, r, n) {
  const o = e.originalType || t.type;
  let s = null, a = null;
  n && typeof n.bbox == "function" && !n._isPhantomRect && !(n.hasClass && n.hasClass("connector-handle")) && (a = F(n, r), s = n);
  const c = {
    bbox: function() {
      return {
        x: r[0] - 5,
        y: r[1] - 5,
        width: 10,
        height: 10,
        cx: r[0],
        cy: r[1]
      };
    },
    node: {
      getCTM: function() {
        return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
      }
    }
  }, l = t.source, k = t.target, w = t.type, x = t.sourceAnchor, S = t.targetAnchor;
  try {
    t.type = o, e.isSource ? (s ? (t.source = s, t.sourceAnchor = a) : (t.source = c, t.sourceAnchor = null), t.target || (t.target = {
      bbox: function() {
        return {
          x: r[0] + 45,
          y: r[1] - 5,
          width: 10,
          height: 10,
          cx: r[0] + 50,
          cy: r[1]
        };
      },
      node: {
        getCTM: function() {
          return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
        }
      }
    })) : (s ? (t.target = s, t.targetAnchor = a) : (t.target = c, t.targetAnchor = null), t.source || (t.source = {
      bbox: function() {
        return {
          x: r[0] - 55,
          y: r[1] - 5,
          width: 10,
          height: 10,
          cx: r[0] - 50,
          cy: r[1]
        };
      },
      node: {
        getCTM: function() {
          return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
        }
      }
    }));
    const _ = E(t);
    t.connector.plot(_), t.hitArea.plot(_);
  } finally {
    t.source = l, t.target = k, t.type = w, t.sourceAnchor = x, t.targetAnchor = S;
  }
}
const U = 10;
function R(t, e, r = !1, n = 0) {
  try {
    const o = t.node.getCTM(), s = t.bbox();
    r && console.log("Hit test debug:", {
      element: t.type,
      point: e,
      bbox: s,
      ctm: o
    });
    const a = o.a * o.d - o.b * o.c;
    if (Math.abs(a) < 1e-10)
      return r && console.log("Using fallback bbox test due to singular matrix"), e[0] >= s.x && e[0] <= s.x + s.width && e[1] >= s.y && e[1] <= s.y + s.height;
    const c = o.d / a, l = -o.b / a, k = -o.c / a, w = o.a / a, x = (o.c * o.f - o.d * o.e) / a, S = (o.b * o.e - o.a * o.f) / a, _ = c * e[0] + k * e[1] + x, i = l * e[0] + w * e[1] + S, f = n ? n / Math.sqrt(Math.abs(a) || 1) : 0;
    r && console.log("Local coordinates:", { localX: _, localY: i });
    let u = !1;
    if (t.type === "circle") {
      const d = parseFloat(t.attr("cx")) || s.cx, p = parseFloat(t.attr("cy")) || s.cy, h = parseFloat(t.attr("r")) || 0, g = _ - d, v = i - p;
      u = g * g + v * v <= (h + f) * (h + f), r && console.log("Circle test:", {
        cx: d,
        cy: p,
        r: h,
        dx: g,
        dy: v,
        distance: Math.sqrt(g * g + v * v),
        result: u
      });
    } else if (t.type === "ellipse") {
      const d = parseFloat(t.attr("cx")) || s.cx, p = parseFloat(t.attr("cy")) || s.cy, h = parseFloat(t.attr("rx")) || 0, g = parseFloat(t.attr("ry")) || 0, v = _ - d, y = i - p;
      u = v * v / ((h + f) * (h + f)) + y * y / ((g + f) * (g + f)) <= 1, r && console.log("Ellipse test:", { cx: d, cy: p, rx: h, ry: g, dx: v, dy: y, result: u });
    } else
      u = _ >= s.x - f && _ <= s.x + s.width + f && i >= s.y - f && i <= s.y + s.height + f, r && console.log("Rect test:", {
        localX: _,
        localY: i,
        bboxX: s.x,
        bboxY: s.y,
        bboxWidth: s.width,
        bboxHeight: s.height,
        result: u
      });
    return u;
  } catch (o) {
    r && console.log("Exception in hit test, using fallback:", o);
    const s = t.bbox();
    return e[0] >= s.x && e[0] <= s.x + s.width && e[1] >= s.y && e[1] <= s.y + s.height;
  }
}
function q(t, e) {
  try {
    const r = t.bbox(), n = t.node.getCTM(), o = e.group().addClass("debug-hit-zone"), s = o.rect(r.width, r.height).attr({
      x: r.x,
      y: r.y,
      fill: "none",
      stroke: "#ffcccc",
      "stroke-width": 1,
      "stroke-dasharray": "2,2"
    });
    if (n) {
      const w = [
        [r.x, r.y],
        [r.x + r.width, r.y],
        [r.x + r.width, r.y + r.height],
        [r.x, r.y + r.height]
      ].map((x) => [
        n.a * x[0] + n.c * x[1] + n.e,
        n.b * x[0] + n.d * x[1] + n.f
      ]).map(
        (x, S) => (S === 0 ? "M" : "L") + x[0] + "," + x[1]
      ).join(" ") + " Z";
      o.path(w).attr({
        fill: "rgba(255, 0, 0, 0.1)",
        stroke: "#ff0000",
        "stroke-width": 2,
        "stroke-dasharray": "5,3"
      });
    }
    let a, c;
    try {
      a = n.a * r.cx + n.c * r.cy + n.e, c = n.b * r.cx + n.d * r.cy + n.f;
    } catch {
      a = r.cx, c = r.cy;
    }
    return o.circle(4).attr({
      cx: a,
      cy: c,
      fill: "#ff0000"
    }), o;
  } catch (r) {
    return console.warn("Error creating hit zone visualization:", r), null;
  }
}
function D(t) {
  try {
    t.find(".debug-hit-zone").forEach((r) => r.remove());
  } catch (e) {
    console.warn("Error clearing hit zone visualizations:", e);
  }
}
function G(t, e, r) {
  const n = t.debugMode || !1;
  n && D(t.container);
  function o(i) {
    const f = [];
    function u(d) {
      s(d) && f.push(d), d.children && typeof d.children == "function" && d.children().forEach(u);
    }
    return u(i), f;
  }
  function s(i) {
    if (!["circle", "rect", "ellipse", "polygon", "path"].includes(i.type) || i.attr("connectortype") || i.hasClass && i.hasClass("connector-handle") || i._isPhantomRect || i.hasClass && i.hasClass("debug-hit-zone"))
      return !1;
    if (i.hasClass) {
      const y = i.node.classList;
      if (y && (y.contains("svg_select_boundingRect") || y.contains("svg_select_points") || y.contains("svg_select_selector") || y.contains("svg_resize_rotationPoint") || y.contains("svg_resize_handle") || y.contains("svg_resize_point") || y.contains("svg_draggable_handle") || y.contains("plugin-ui") || y.contains("ui-element")))
        return !1;
    }
    const u = i.bbox();
    if (u.width < 10 || u.height < 10)
      return !1;
    try {
      const C = window.getComputedStyle(i.node).cursor;
      if (C === "nw-resize" || C === "ne-resize" || C === "sw-resize" || C === "se-resize" || C === "ew-resize" || C === "ns-resize" || C === "crosshair")
        return !1;
    } catch {
    }
    const d = i.node.dataset;
    if (d && (d.svgjs || d.plugin || d.handle || d.ui))
      return !1;
    let p = i.parent();
    for (; p && p.type !== "svg"; ) {
      if (p.hasClass) {
        const C = p.node.classList;
        if (C && (C.contains("svg_select_group") || C.contains("svg_resize_group") || C.contains("plugin-ui-group")))
          return !1;
      }
      const y = p.attr("id");
      if (y && (y.includes("_select_") || y.includes("_resize_") || y.includes("plugin")))
        return !1;
      p = p.parent();
    }
    const h = i.attr("id");
    if (h && (h.includes("_select_") || h.includes("_resize_") || h.includes("_handle_") || h.includes("_rotation_") || h.includes("plugin") || h.startsWith("svg_")))
      return !1;
    const g = i.attr("fill"), v = i.attr("stroke");
    return !(!g && !v || (g === "transparent" || g === "none") && (!v || v === "none" || v === "transparent"));
  }
  const a = t.container.root(), c = a.node.getBoundingClientRect(), k = e && e.changedTouches && e.changedTouches[0] || e && e.touches && e.touches[0] || e;
  if (!k || !Number.isFinite(k.clientX) || !Number.isFinite(k.clientY)) return null;
  const w = k.clientX - c.left, x = k.clientY - c.top;
  n && console.log("Drop target search at:", { svgX: w, svgY: x });
  const S = o(a);
  n && (console.log("Found target shapes:", S.length), S.forEach((i, f) => {
    console.log(`Target shape ${f}:`, {
      type: i.type,
      id: i.attr("id"),
      classes: i.node.classList ? Array.from(i.node.classList) : [],
      fill: i.attr("fill"),
      stroke: i.attr("stroke"),
      bbox: i.bbox(),
      isValid: A(t, i, r)
    });
  }), S.forEach((i) => {
    A(t, i, r) && q(i, t.container);
  }));
  const _ = [];
  return S.forEach(function(i) {
    if (A(t, i, r))
      try {
        if (R(i, [w, x], n)) {
          let u, d;
          try {
            const h = i.bbox(), g = i.node.getCTM();
            u = g.a * h.cx + g.c * h.cy + g.e, d = g.b * h.cx + g.d * h.cy + g.f;
          } catch {
            const g = i.bbox();
            u = g.cx, d = g.cy;
          }
          const p = Math.sqrt(
            Math.pow(w - u, 2) + Math.pow(x - d, 2)
          );
          n && console.log("Found candidate:", {
            element: i.type,
            distance: p
          }), _.push({ element: i, distance: p });
        }
      } catch (f) {
        console.warn("Error checking element for drop target:", f);
      }
  }), _.length === 0 && S.forEach(function(i) {
    if (A(t, i, r))
      try {
        if (!R(i, [w, x], !1, U)) return;
        const f = i.bbox(), u = i.node.getCTM(), d = u.a * f.cx + u.c * f.cy + u.e, p = u.b * f.cx + u.d * f.cy + u.f;
        _.push({ element: i, distance: Math.hypot(w - d, x - p) });
      } catch {
      }
  }), _.length > 0 ? (_.sort(function(i, f) {
    return i.distance - f.distance;
  }), n && console.log("Selected closest candidate:", _[0]), _[0].element) : (n && console.log("No drop target found"), null);
}
function A(t, e, r) {
  try {
    let o = e.node;
    for (; o && o.getAttribute && !o.getAttribute("data-node-id"); )
      o = o.parentNode;
    if (!(o && o.getAttribute && o.getAttribute("data-node-id")) || o.getAttribute("data-no-connect")) return !1;
  } catch {
    return !1;
  }
  if (e.attr("connectortype") || e.hasClass && e.hasClass("connector-handle") || e._isPhantomRect) return !1;
  const n = r.isSource ? t.target : t.source;
  return e !== n;
}
function z(t, e, r) {
  let n = null;
  try {
    n = { x: e.element.cx(), y: e.element.cy() };
  } catch {
  }
  const o = e.isSource ? t.source : t.target;
  if (o && o._isPhantomRect && (o.remove(), e.isSource ? t._sourcePhantomRect = null : t._targetPhantomRect = null), e.isSource ? t.source = r : t.target = r, e.isDetached = !1, !o || o !== r) {
    let s;
    e.isSource ? s = function(l) {
      t.update();
    } : s = function(l) {
      t.update();
    };
    const a = e.isSource ? "_sourceUpdateFunction" : "_targetUpdateFunction", c = t[a];
    if (c && o && (o.off("dragmove", c), o.off("beforedrag", c), o.off("dragstart", c), o.off("dragend", c), o.off("resize", c), o.off("rotate", c), o.off("transform", c)), e.isSource) {
      if (o && o.cons) {
        const l = o.cons.indexOf(t);
        l > -1 && o.cons.splice(l, 1);
      }
      r.cons = r.cons || [], r.cons.indexOf(t) === -1 && r.cons.push(t);
    } else {
      if (o && o.targetCons) {
        const l = o.targetCons.indexOf(t);
        l > -1 && o.targetCons.splice(l, 1);
      }
      r.targetCons = r.targetCons || [], r.targetCons.indexOf(t) === -1 && r.targetCons.push(t);
    }
    t[a] = s, r.on("dragmove", s), r.on("beforedrag", s), r.on("dragstart", s), r.on("dragend", s), r.on("resize", s), r.on("rotate", s), r.on("transform", s);
  }
  if (t.update(), t.source && t.target) {
    const s = E(t);
    if (s && s.length >= 2) {
      let a;
      if (e.isSource)
        a = [s[0][1], s[0][2]];
      else {
        const c = s[s.length - 1];
        a = [
          c[c.length - 2],
          c[c.length - 1]
        ];
      }
      e.position = a, e.element.center(a[0], a[1]);
    }
  }
  if (m(t, e, H(t, e.isSource)), typeof t.onEndpointChange == "function") {
    const s = !!r._isPhantomRect;
    let a = null;
    if (!s)
      try {
        let l = r.node || null;
        for (; l && l.getAttribute && !l.getAttribute("data-node-id"); )
          l = l.parentNode;
        a = l && l.getAttribute && l.getAttribute("data-node-id") || null;
      } catch {
      }
    let c = n;
    if (!c)
      try {
        c = { x: r.cx(), y: r.cy() };
      } catch {
      }
    t.onEndpointChange({
      which: e.isSource ? "source" : "target",
      targetNodeId: a,
      isPhantom: s,
      point: c
    });
  }
}
let b = null;
function V(t) {
  if (t !== b)
    if (M(), t) {
      b = t, t._originalStroke = t.attr("stroke"), t._originalStrokeWidth = t.attr("stroke-width"), t._originalStrokeDasharray = t.attr("stroke-dasharray"), t._originalStrokeOpacity = t.attr("stroke-opacity"), t.attr({
        stroke: "#007cff",
        "stroke-width": 3,
        "stroke-dasharray": "8,4",
        "stroke-opacity": 0.8
      });
      try {
        const e = t.node.style;
        if (e.strokeDashoffset = "0", e.animation = "connector-dash-flow 1.5s linear infinite", !document.getElementById("connector-highlight-styles")) {
          const r = document.createElement("style");
          r.id = "connector-highlight-styles", r.textContent = `
          @keyframes connector-dash-flow {
            0% { stroke-dashoffset: 0; }
            100% { stroke-dashoffset: 24; }
          }
        `, document.head.appendChild(r);
        }
      } catch (e) {
        console.warn("Could not apply highlight animation:", e);
      }
    } else
      b = null;
}
function M() {
  if (b && b._originalStroke !== void 0) {
    b.attr({
      stroke: b._originalStroke,
      "stroke-width": b._originalStrokeWidth,
      "stroke-dasharray": b._originalStrokeDasharray,
      "stroke-opacity": b._originalStrokeOpacity
    });
    try {
      const t = b.node.style;
      t.animation = "", t.strokeDashoffset = "";
    } catch {
    }
    delete b._originalStroke, delete b._originalStrokeWidth, delete b._originalStrokeDasharray, delete b._originalStrokeOpacity;
  }
  b = null;
}
function J(t, e) {
  if (!t.showHandles || !e || e.length < 2) {
    t.sourceHandle && (P(t.sourceHandle), t.sourceHandle = null), t.targetHandle && (P(t.targetHandle), t.targetHandle = null);
    return;
  }
  const r = [e[0][1], e[0][2]], n = e[e.length - 1], o = [n[n.length - 2], n[n.length - 1]];
  t.sourceHandle ? (t.sourceHandle.element.attr({
    cx: r[0],
    cy: r[1]
  }), t.sourceHandle.position = r) : t.sourceHandle = T(t, !0, r), m(t, t.sourceHandle, H(t, !0)), t.targetHandle ? (t.targetHandle.element.attr({
    cx: o[0],
    cy: o[1]
  }), t.targetHandle.position = o) : t.targetHandle = T(t, !1, o), m(t, t.targetHandle, H(t, !1));
}
function Z(t, e) {
  const r = t.container.rect(20, 20).attr({
    x: e[0] - 10,
    y: e[1] - 10,
    fill: "transparent",
    stroke: "none",
    "pointer-events": "none"
  }).addClass("connector-phantom-rect");
  return r._isPhantomRect = !0, r;
}
export {
  z as attachHandleToTarget,
  M as clearDropTargetHighlight,
  D as clearHitZoneVisualizations,
  T as createHandle,
  Z as createPhantomRect,
  W as detachHandle,
  m as drawGlyph,
  H as endStateOf,
  G as findDropTarget,
  V as highlightDropTarget,
  R as isPointInElement,
  A as isValidDropTarget,
  P as removeHandle,
  I as setupHandleDrag,
  B as updateConnectorForDrag,
  J as updateHandles,
  q as visualizeHitZone
};
//# sourceMappingURL=handles-B3SBukfc.mjs.map
