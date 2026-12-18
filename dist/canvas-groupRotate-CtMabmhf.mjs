import { v as O, i as U } from "./canvas-canvas-BexfvSel.mjs";
import { c as X, l as Y, A as F, n as H, s as V, a as $, R as j } from "./canvas-RotateKnob-BD5zPSSC.mjs";
function J(o, w, p) {
if (w)
try {
const a = p.x + p.width / 2, i = p.y + p.height / 2, u = w.group().addClass("slatebox-group-rotate");
X(u);
const r = u.node;
r.setAttribute("aria-label", "Rotate selection"), r.style.touchAction = "none";
const { x: s, y: c, width: g, height: E } = p, P = [
[s, c],
[a, c],
[s + g, c],
[s + g, i],
[s + g, c + E],
[a, c + E],
[s, c + E],
[s, i]
], T = () => {
const t = w.node.getScreenCTM?.(), e = t ? Math.hypot(t.a, t.b) : 1;
return e > 0 && Number.isFinite(e) ? e : 1;
}, v = () => Y(u, P, T());
u.__relayout = v, r.__relayout = v, v();
const R = new F();
let l = !1, b = 0, h = { x: 0, y: 0 }, x = [];
const N = () => {
const t = w.node.getScreenCTM();
return t ? { x: t.a * a + t.c * i + t.e, y: t.b * a + t.d * i + t.f } : { x: 0, y: 0 };
}, A = (t) => {
const e = t * Math.PI / 180, m = Math.cos(e), d = Math.sin(e);
x.forEach((n) => {
const S = n.cx - a, K = n.cy - i, k = a + S * m - K * d, C = i + S * d + K * m, G = n.node.options.width || 0, z = n.node.options.height || 0, I = n.node.options.rotate = n.node.options.rotate || {};
I.rotationAngle = t ? H(n.angle + t) : n.angle, n.node.position(k - G / 2, C - z / 2);
});
};
let y = 0;
const M = (t) => {
if (!l) return;
o.frameGestureStart("group-rotate");
const e = Math.atan2(t.clientY - h.y, t.clientX - h.x), m = t.pointerType === "touch";
y = V((e - b) * 180 / Math.PI, { shift: t.shiftKey, coarse: m }), A(y);
const d = $(t);
d && R.show(y, d.x, d.y, m);
}, _ = () => {
l = !1, R.hide(), document.documentElement.style.cursor = "", r.removeAttribute("data-state"), r.__paintKnob?.(), window.removeEventListener("pointermove", M), window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), window.removeEventListener("keydown", L, !0);
}, f = () => {
l && (_(), o.broadcast("onNodesMove", {
nodeOptions: o.selectedNodes.map((t) => O(t.options))
}), o.announce(`Rotated the selection by ${Math.round(y)} degrees`), o.updateSelectionResizeRotate(), o.frameGestureEnd("group-rotate"));
}, L = (t) => {
t.key !== "Escape" || !l || (t.preventDefault(), t.stopImmediatePropagation(), _(), A(0), o.announce("Rotate cancelled"), o.updateSelectionResizeRotate(), o.frameGestureEnd("group-rotate"));
};
u.on("pointerdown", (t) => {
U(t) || (t.preventDefault?.(), t.stopPropagation?.(), l = !0, y = 0, h = N(), b = Math.atan2(t.clientY - h.y, t.clientX - h.x), x = o.selectedNodes.map((e) => ({
node: e,
cx: (e.options.x || 0) + (e.options.width || 0) / 2,
cy: (e.options.y || 0) + (e.options.height || 0) / 2,
angle: e.options.rotate?.rotationAngle || 0
})), r.setAttribute("data-state", "active"), r.__paintKnob?.(), v(), document.documentElement.style.cursor = j, window.addEventListener("pointermove", M), window.addEventListener("pointerup", f), window.addEventListener("pointercancel", f), window.addEventListener("keydown", L, !0));
});
} catch {
}
}
export {
J as addGroupRotateHandle
};
