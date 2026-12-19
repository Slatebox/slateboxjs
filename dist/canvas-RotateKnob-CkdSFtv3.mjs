import { a0 as p, a1 as k, a2 as A, a3 as O, a4 as N, a5 as E, a6 as F, a7 as I } from "./canvas-canvas-eCMwlqHJ.mjs";
const v = 15, K = 4, x = "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5", _ = "#2d6cdf", g = "#1f56b8", M = "#c7ccd4", L = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${x}" stroke="#fff" stroke-width="5"/><path d="${x}" stroke="#1b1f1d" stroke-width="2"/></svg>`, T = `url("data:image/svg+xml,${encodeURIComponent(L)}") 12 12, grab`;
function C(n) {
let t = n % 360;
return t <= -180 && (t += 360), t > 180 && (t -= 360), t === 0 ? 0 : t;
}
function q(n, t, e, o, i = {}) {
const s = Math.atan2(e.y - t.y, e.x - t.x), a = Math.atan2(o.y - t.y, o.x - t.x);
return B(n + (a - s) * 180 / Math.PI, i);
}
function B(n, t = {}) {
let e = n;
if (t.shift)
e = Math.round(e / v) * v;
else {
const o = Math.round(e / 90) * 90;
e = t.coarse && Math.abs(e - o) <= K ? o : Math.round(e);
}
return C(e);
}
function S(n, t, e = A, o = "right") {
const i = n?.[0], s = n?.[2], a = n?.[4];
if (!i || !s || !a) return null;
const u = t > 0 && Number.isFinite(t) ? t : 1, f = (m, d) => {
const h = m[0] - d[0], w = m[1] - d[1], y = Math.hypot(h, w);
return y > 1e-9 ? [h / y, w / y] : [0, 0];
};
let r = f(s, i), c = f(s, a);
!r[0] && !r[1] && (r = [1, 0]), !c[0] && !c[1] && (c = [-r[1], r[0]]);
const l = e / u, b = o === "left" ? [i[0] + (c[0] - r[0]) * l, i[1] + (c[1] - r[1]) * l] : [s[0] + (r[0] + c[0]) * l, s[1] + (r[1] + c[1]) * l];
return Number.isFinite(b[0]) && Number.isFinite(b[1]) ? b : null;
}
function R(n, t) {
const e = n("right");
return e >= t ? "right" : n("left") > e ? "left" : "right";
}
function z(n, t) {
if (typeof document > "u" || typeof document.elementFromPoint != "function" || !t) return n.length;
const e = window.innerWidth || 0, o = window.innerHeight || 0;
let i = 0;
for (const s of n) {
if (!(s.x >= 0 && s.y >= 0 && s.x <= e && s.y <= o)) continue;
const a = document.elementFromPoint(s.x, s.y);
a && t.contains(a) && (i += 1);
}
return i;
}
function P(n, t = !1) {
const e = Number.isFinite(n) ? n : 1 / 0;
return e < O ? { visible: !1, size: 0, hit: 0, offset: 0 } : e < N && !t ? { visible: !0, size: I, hit: F, offset: E } : { visible: !0, size: k, hit: p, offset: A };
}
function $(n, t) {
const e = n?.[0], o = n?.[2], i = n?.[4];
if (!e || !o || !i) return 1 / 0;
const s = t > 0 && Number.isFinite(t) ? t : 1;
return Math.min(Math.hypot(o[0] - e[0], o[1] - e[1]), Math.hypot(i[0] - o[0], i[1] - o[1])) * s;
}
function H() {
try {
return typeof window < "u" && !!window.matchMedia?.("(pointer: coarse)").matches;
} catch {
return !1;
}
}
function U(n) {
try {
const t = n?.el?.root?.()?.screenCTM?.(), e = t ? Math.hypot(t.a, t.b) : 1;
return e > 0 && Number.isFinite(e) ? e : 1;
} catch {
return 1;
}
}
function D(n) {
n.rect(p, p).addClass("svg_select_handle_rot_hit").attr({
fill: "#fff",
"fill-opacity": 1e-3,
stroke: "none",
"pointer-events": "all"
}), n.circle(k).addClass("svg_select_handle_rot_knob").attr({
fill: "#fff",
stroke: M,
"stroke-width": 1,
"pointer-events": "all"
}), n.path(x).addClass("svg_select_handle_rot_icon").attr({
fill: "none",
stroke: _,
"stroke-width": 2.6,
"stroke-linecap": "round",
"stroke-linejoin": "round",
"pointer-events": "none"
});
const t = n.node;
t.style.cursor = T, t.style.filter = "drop-shadow(0 1px 2px rgba(0,0,0,.28))", t.setAttribute("data-rotate-knob", ""), t.setAttribute("aria-label", "Rotate");
const e = () => {
const o = t.getAttribute("data-state"), i = t.querySelector("circle"), s = t.querySelector("path");
i?.setAttribute("fill", o === "active" ? g : o === "hover" ? _ : "#fff"), i?.setAttribute("stroke", o ? g : M), s?.setAttribute("stroke", o ? "#fff" : _);
};
t.__paintKnob = e, t.addEventListener("pointerenter", () => {
t.getAttribute("data-state") !== "active" && t.setAttribute("data-state", "hover"), e(), n.__relayout?.();
}), t.addEventListener("pointerleave", () => {
t.getAttribute("data-state") !== "active" && t.removeAttribute("data-state"), e(), n.__relayout?.();
});
}
function G(n, t, e) {
V(n, e, U(this));
const o = () => G.call(this, n, t, e);
n.__relayout = o, n.node.__relayout = o;
}
function V(n, t, e) {
const o = n.node, i = P($(t, e), H());
if (!i.visible) {
o.setAttribute("display", "none"), o.setAttribute("data-knob-size", "0");
return;
}
o.removeAttribute("display"), o.setAttribute("data-knob-size", String(i.size));
const s = o.getAttribute("data-state") === "active", a = s && o.getAttribute("data-knob-side") === "left" ? "left" : s ? "right" : W(o, t, e, i);
o.setAttribute("data-knob-side", a);
const u = S(t, e, i.offset, a);
if (!u) return;
const [f, r] = u, c = o.getAttribute("data-state") ? 1.1 : 1, l = n.findOne?.("rect"), b = n.findOne?.("circle"), m = n.findOne?.("path"), d = i.hit / e;
l?.attr({ x: f - d / 2, y: r - d / 2, width: d, height: d, rx: d / 2, ry: d / 2 }), b?.attr({ cx: f, cy: r, r: i.size * c / 2 / e, "stroke-width": 1 / e });
const h = i.size * 4 / 7 * c / 24 / e;
m?.attr({ transform: `translate(${f - 12 * h} ${r - 12 * h}) scale(${h})` });
}
function W(n, t, e, o) {
try {
const i = n.getScreenCTM?.();
let s = n.ownerSVGElement;
for (; s?.ownerSVGElement; ) s = s.ownerSVGElement;
if (!i || !s) return "right";
const a = o.size / 2, u = (f) => {
const r = S(t, e, o.offset, f);
if (!r) return [];
const c = i.a * r[0] + i.c * r[1] + i.e, l = i.b * r[0] + i.d * r[1] + i.f;
return [{ x: c, y: l }, { x: c - a, y: l }, { x: c + a, y: l }, { x: c, y: l - a }, { x: c, y: l + a }];
};
return R((f) => z(u(f), s), 5);
} catch {
return "right";
}
}
class Z {
constructor() {
this.el = null;
}
show(t, e, o, i = !1) {
if (typeof document > "u") return;
if (!this.el) {
const l = document.createElement("div");
l.className = "slatebox-rotate-readout", l.setAttribute("aria-hidden", "true"), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;padding:3px 8px;border-radius:999px;background:#1b1f1d;color:#fff;font:600 12px/16px system-ui,-apple-system,'Segoe UI',sans-serif;font-variant-numeric:tabular-nums;box-shadow:0 2px 6px rgba(0,0,0,.3);white-space:nowrap", document.body.appendChild(l), this.el = l;
}
this.el.textContent = `${Math.round(t)}°`;
const s = this.el.offsetWidth || 40, a = this.el.offsetHeight || 22, u = window.innerWidth || 0, f = window.innerHeight || 0, r = Math.max(4, Math.min(i ? e - s / 2 : e + 24, u - s - 4)), c = Math.max(4, Math.min(i ? o - 56 - a : o + 24, f - a - 4));
this.el.style.transform = `translate(${Math.round(r)}px, ${Math.round(c)}px)`;
}
hide() {
this.el?.remove(), this.el = null;
}
}
function J(n) {
const e = n?.touches?.[0] ?? n?.changedTouches?.[0] ?? n, o = e?.clientX, i = e?.clientY;
return Number.isFinite(o) && Number.isFinite(i) ? { x: o, y: i } : null;
}
export {
Z as A,
T as R,
v as S,
J as a,
D as c,
V as l,
C as n,
q as r,
B as s,
G as u
};
