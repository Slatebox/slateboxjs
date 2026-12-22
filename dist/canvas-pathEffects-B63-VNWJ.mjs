import { p as G } from "./canvas-canvas-BpXd98uV.mjs";
import { PATH_EFFECTS as k, colorOf as _, playNodeEffect as d, SVG_NS as M, EFFECT_ATTR as C } from "./canvas-effects-B_inN3cu.mjs";
const D = { flow: 1400, travel: 1800, sweep: 1600 }, O = Object.freeze({ flow: "#2d6cdf", travel: "#f59e0b", sweep: "#2e7d32" }), P = (o) => ({
x: (Number(o?.options?.x) || 0) + (Number(o?.options?.width) || 0) / 2,
y: (Number(o?.options?.y) || 0) + (Number(o?.options?.height) || 0) / 2
}), $ = (o) => !!o?.svgGroup?.node && Number(o?.options?.width) > 0 && Number(o?.options?.height) > 0;
function q(o, l) {
const u = o.nodes?.allNodes ?? [];
for (const i of u) {
const h = i?.svgGroup?.node?.ownerSVGElement ?? i?.svgGroup?.node?.ownerDocument;
if (h?.querySelectorAll) {
for (const c of Array.from(h.querySelectorAll("[data-connection-id]"))) {
if (c.getAttribute("data-connection-id") !== l) continue;
const a = c.tagName.toLowerCase() === "path" ? c : c.querySelector("path");
if (a) return a;
}
return null;
}
}
return null;
}
function I(o, l, u, i = {}) {
if (!o || !k.includes(u) || typeof l != "string") return !1;
const h = (e) => o.nodes?.one?.(e) ?? null, c = G(), a = _(i.color, O[u]);
if (u === "flow") {
const e = i.to ? `${l}->${i.to}` : l, t = q(o, e), m = i.to ?? t?.closest?.("[data-target-node-id]")?.getAttribute("data-target-node-id") ?? t?.getAttribute?.("data-target-node-id") ?? null, g = m ? h(m) : null, S = t?.getAttribute("d"), x = t?.parentNode;
if (c || !t || !S || !x) return d(g, "glow", { color: a });
const b = Math.min(2400, Math.max(120, i.duration ?? D.flow)), s = t.ownerDocument.createElementNS(M, "path");
s.setAttribute(C, "flow"), s.setAttribute("d", S), s.setAttribute("fill", "none"), s.setAttribute("stroke", a), s.setAttribute("stroke-width", String(Math.max(3, Number(t.getAttribute("stroke-width")) || 3) + 1)), s.setAttribute("stroke-linecap", "round"), s.setAttribute("stroke-dasharray", "10 14"), s.setAttribute("pointer-events", "none"), s.setAttribute("aria-hidden", "true"), x.appendChild(s);
const T = () => s.remove();
try {
const v = s.animate?.([{ strokeDashoffset: 96, opacity: 0.2 }, { strokeDashoffset: 48, opacity: 1, offset: 0.4 }, { strokeDashoffset: 0, opacity: 0 }], { duration: b, easing: "linear" });
v && (v.onfinish = T);
} catch {
}
return setTimeout(T, b + 80), g && setTimeout(() => d(g, "pulse", { color: a }), Math.round(b * 0.6)), !0;
}
const n = [l, ...Array.isArray(i.path) ? i.path : []].map(h).filter($);
if (!n.length) return !1;
const A = n[n.length - 1];
if (c || n.length === 1) return d(A, "glow", { color: a });
const p = Math.min(4800, Math.max(240, i.duration ?? D[u])), w = p / n.length;
if (u === "sweep") {
const e = (t) => d(t, "glow", { color: a, duration: Math.max(400, w * 2) });
return e(n[0]), n.slice(1).forEach((t, m) => setTimeout(() => e(t), Math.round((m + 1) * w))), !0;
}
const y = n[0].svgGroup.node.parentNode, N = n[0].svgGroup.node.ownerDocument;
if (!y?.appendChild || !N?.createElementNS) return d(A, "glow", { color: a });
const f = n.map(P), r = N.createElementNS(M, "circle");
r.setAttribute(C, "travel"), r.setAttribute("r", "11"), r.setAttribute("cx", String(f[0].x)), r.setAttribute("cy", String(f[0].y)), r.setAttribute("fill", a), r.setAttribute("stroke", "#ffffff"), r.setAttribute("stroke-width", "3"), r.setAttribute("pointer-events", "none"), r.setAttribute("aria-hidden", "true"), y.appendChild(r);
const E = () => r.remove(), F = f.map((e, t) => ({ transform: `translate(${e.x - f[0].x}px, ${e.y - f[0].y}px)`, offset: t / (f.length - 1) }));
try {
const e = r.animate?.(F, { duration: p, easing: "ease-in-out" });
e && "onfinish" in e && (e.onfinish = E);
} catch {
}
return n.slice(1).forEach((e, t) => setTimeout(() => d(e, t === n.length - 2 ? "glow" : "pulse", { color: a }), Math.round((t + 1) / (n.length - 1) * p))), setTimeout(E, p + 80), !0;
}
export {
O as PATH_EFFECT_COLORS,
I as playPathEffect
};
