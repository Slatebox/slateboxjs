import { p as y } from "./canvas-canvas-CIjfunIq.mjs";
const d = ["flow", "travel", "sweep"], g = "http://www.w3.org/2000/svg", w = Object.freeze({ ripple: "#2d6cdf", pulse: "#2d6cdf", glow: "#2e7d32", shake: "#c62828" }), h = { ripple: 520, pulse: 420, glow: 1100, shake: 380 }, A = "data-sb-effect";
function x(s, e, l, o, a, r) {
  const n = s.ownerDocument;
  if (!n?.createElementNS) return null;
  const t = n.createElementNS(g, "rect");
  return t.setAttribute(A, r), t.setAttribute("x", "0"), t.setAttribute("y", "0"), t.setAttribute("width", String(Math.max(1, e))), t.setAttribute("height", String(Math.max(1, l))), t.setAttribute("rx", String(o)), t.setAttribute("fill", r === "glow" ? "none" : a), t.setAttribute("fill-opacity", r === "glow" ? "0" : "0.22"), t.setAttribute("stroke", a), t.setAttribute("stroke-width", r === "glow" ? "4" : "3"), t.setAttribute("pointer-events", "none"), t.setAttribute("aria-hidden", "true"), t.style && Object.assign(t.style, { transformBox: "fill-box", transformOrigin: "center" }), s.appendChild(t), t;
}
function S(s, e, l = {}) {
  const o = s?.svgGroup?.node;
  if (!o || typeof o.appendChild != "function" || !(e in h) || d.includes(e)) return !1;
  const a = y(), r = Number(s?.options?.width) || 0, n = Number(s?.options?.height) || 0;
  if (r <= 0 || n <= 0) return !1;
  const t = Math.min(Number(s?.options?.borderRadius) || 6, Math.min(r, n) / 2), u = Math.min(2400, Math.max(120, l.duration ?? h[e])), m = l.color ?? w[e];
  if (e === "shake") {
    if (a) return !1;
    const i = o;
    if (typeof i.animate != "function") return !1;
    try {
      i.animate(
        [{ translate: "0 0" }, { translate: "-6px 0" }, { translate: "5px 0" }, { translate: "-3px 0" }, { translate: "2px 0" }, { translate: "0 0" }],
        { duration: u, easing: "ease-out" }
      );
    } catch {
      return !1;
    }
    return !0;
  }
  const c = x(o, r, n, t, m, e);
  if (!c) return !1;
  const f = () => c.remove(), p = c.animate;
  if (a || typeof p != "function")
    return c.setAttribute("fill-opacity", "0"), setTimeout(f, Math.min(u, 900)), !0;
  const b = e === "glow" ? [{ opacity: 0, strokeWidth: 2 }, { opacity: 1, strokeWidth: 6, offset: 0.35 }, { opacity: 0.9, strokeWidth: 4, offset: 0.7 }, { opacity: 0, strokeWidth: 3 }] : e === "pulse" ? [{ opacity: 0.9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.04)" }] : [{ opacity: 0.95, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.18)" }];
  try {
    const i = p.call(c, b, { duration: u, easing: "cubic-bezier(.2,.7,.3,1)" });
    i && "onfinish" in i && (i.onfinish = f);
  } catch {
  }
  return setTimeout(f, u + 80), !0;
}
export {
  A as EFFECT_ATTR,
  w as EFFECT_COLORS,
  d as PATH_EFFECTS,
  g as SVG_NS,
  S as playNodeEffect
};
