import { p as d } from "./canvas-canvas-BpXd98uV.mjs";
const M = ["flow", "travel", "sweep"], g = "http://www.w3.org/2000/svg", w = Object.freeze({ ripple: "#2d6cdf", pulse: "#2d6cdf", glow: "#2e7d32", shake: "#c62828" }), p = { ripple: 520, pulse: 420, glow: 1100, shake: 380 }, A = "data-sb-effect", y = (r, e) => /^(#?\w+|(rgb|hsl)a?\([^(\\]+)$/.exec(`${r || e}`)?.[0] ?? e;
function x(r, e, i, o, a, s) {
const t = r.ownerDocument.createElementNS(g, "rect");
return t.setAttribute(A, s), t.setAttribute("x", "0"), t.setAttribute("y", "0"), t.setAttribute("width", String(Math.max(1, e))), t.setAttribute("height", String(Math.max(1, i))), t.setAttribute("rx", String(o)), t.setAttribute("fill", s === "glow" ? "none" : a), t.setAttribute("fill-opacity", s === "glow" ? "0" : "0.22"), t.setAttribute("stroke", a), t.setAttribute("stroke-width", s === "glow" ? "4" : "3"), t.setAttribute("pointer-events", "none"), t.setAttribute("aria-hidden", "true"), t.setAttribute("style", "transform-box:fill-box;transform-origin:center"), r.appendChild(t), t;
}
function S(r, e, i = {}) {
const o = r?.svgGroup?.node;
if (!o?.appendChild || !(e in p)) return !1;
const a = d(), s = Number(r?.options?.width) || 0, t = Number(r?.options?.height) || 0;
if (s <= 0 || t <= 0) return !1;
const h = Math.min(Number(r?.options?.borderRadius) || 6, Math.min(s, t) / 2), n = Math.min(2400, Math.max(120, i.duration ?? p[e])), m = y(i.color, w[e]);
if (e === "shake") {
if (a) return !1;
const l = o;
try {
l.animate(
[{ translate: "0 0" }, { translate: "-6px 0" }, { translate: "5px 0" }, { translate: "-3px 0" }, { translate: "2px 0" }, { translate: "0 0" }],
{ duration: n, easing: "ease-out" }
);
} catch {
return !1;
}
return !0;
}
const c = x(o, s, t, h, m, e), u = () => c.remove(), f = c.animate;
if (a || !f)
return c.setAttribute("fill-opacity", "0"), setTimeout(u, Math.min(n, 900)), !0;
const b = e === "glow" ? [{ opacity: 0, strokeWidth: 2 }, { opacity: 1, strokeWidth: 6, offset: 0.35 }, { opacity: 0.9, strokeWidth: 4, offset: 0.7 }, { opacity: 0, strokeWidth: 3 }] : e === "pulse" ? [{ opacity: 0.9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.04)" }] : [{ opacity: 0.95, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.18)" }];
try {
const l = f.call(c, b, { duration: n, easing: "cubic-bezier(.2,.7,.3,1)" });
l && (l.onfinish = u);
} catch {
}
return setTimeout(u, n + 80), !0;
}
export {
A as EFFECT_ATTR,
w as EFFECT_COLORS,
M as PATH_EFFECTS,
g as SVG_NS,
y as colorOf,
S as playNodeEffect
};
