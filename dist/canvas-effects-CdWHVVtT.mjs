import { p as F } from "./canvas-canvas-DxAEsDYB.mjs";
const O = ["flow", "travel", "sweep"], M = "http://www.w3.org/2000/svg", k = Object.freeze({ ripple: "#2d6cdf", pulse: "#2d6cdf", glow: "#2e7d32", shake: "#c62828", flow: "#2d6cdf", travel: "#f59e0b", sweep: "#2e7d32" }), N = { ripple: 520, pulse: 420, glow: 1100, shake: 380, flow: 1400, travel: 1800, sweep: 1600 }, E = "data-sb-effect";
function R(t, s, l, r, p, a) {
  const e = t.ownerDocument;
  if (!e?.createElementNS) return null;
  const o = e.createElementNS(M, "rect");
  return o.setAttribute(E, a), o.setAttribute("x", "0"), o.setAttribute("y", "0"), o.setAttribute("width", String(Math.max(1, s))), o.setAttribute("height", String(Math.max(1, l))), o.setAttribute("rx", String(r)), o.setAttribute("fill", a === "glow" ? "none" : p), o.setAttribute("fill-opacity", a === "glow" ? "0" : "0.22"), o.setAttribute("stroke", p), o.setAttribute("stroke-width", a === "glow" ? "4" : "3"), o.setAttribute("pointer-events", "none"), o.setAttribute("aria-hidden", "true"), o.style && Object.assign(o.style, { transformBox: "fill-box", transformOrigin: "center" }), t.appendChild(o), o;
}
function m(t, s, l = {}) {
  const r = t?.svgGroup?.node;
  if (!r || typeof r.appendChild != "function" || !(s in N) || O.includes(s)) return !1;
  const p = F(), a = Number(t?.options?.width) || 0, e = Number(t?.options?.height) || 0;
  if (a <= 0 || e <= 0) return !1;
  const o = Math.min(Number(t?.options?.borderRadius) || 6, Math.min(a, e) / 2), n = Math.min(2400, Math.max(120, l.duration ?? N[s])), w = l.color ?? k[s];
  if (s === "shake") {
    if (p) return !1;
    const c = r;
    if (typeof c.animate != "function") return !1;
    try {
      c.animate(
        [{ translate: "0 0" }, { translate: "-6px 0" }, { translate: "5px 0" }, { translate: "-3px 0" }, { translate: "2px 0" }, { translate: "0 0" }],
        { duration: n, easing: "ease-out" }
      );
    } catch {
      return !1;
    }
    return !0;
  }
  const d = R(r, a, e, o, w, s);
  if (!d) return !1;
  const b = () => d.remove(), A = d.animate;
  if (p || typeof A != "function")
    return d.setAttribute("fill-opacity", "0"), setTimeout(b, Math.min(n, 900)), !0;
  const y = s === "glow" ? [{ opacity: 0, strokeWidth: 2 }, { opacity: 1, strokeWidth: 6, offset: 0.35 }, { opacity: 0.9, strokeWidth: 4, offset: 0.7 }, { opacity: 0, strokeWidth: 3 }] : s === "pulse" ? [{ opacity: 0.9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.04)" }] : [{ opacity: 0.95, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.18)" }];
  try {
    const c = A.call(d, y, { duration: n, easing: "cubic-bezier(.2,.7,.3,1)" });
    c && "onfinish" in c && (c.onfinish = b);
  } catch {
  }
  return setTimeout(b, n + 80), !0;
}
const W = (t) => ({
  x: (Number(t?.options?.x) || 0) + (Number(t?.options?.width) || 0) / 2,
  y: (Number(t?.options?.y) || 0) + (Number(t?.options?.height) || 0) / 2
}), $ = (t) => !!t?.svgGroup?.node && Number(t?.options?.width) > 0 && Number(t?.options?.height) > 0;
function q(t, s) {
  const l = t.nodes?.allNodes ?? [];
  for (const r of l) {
    const p = r?.svgGroup?.node?.ownerSVGElement ?? r?.svgGroup?.node?.ownerDocument;
    if (p?.querySelectorAll) {
      for (const a of Array.from(p.querySelectorAll("[data-connection-id]"))) {
        if (a.getAttribute("data-connection-id") !== s) continue;
        const e = a.tagName.toLowerCase() === "path" ? a : a.querySelector("path");
        if (e) return e;
      }
      return null;
    }
  }
  return null;
}
function P(t, s, l, r = {}) {
  if (!t || !O.includes(l) || typeof s != "string") return !1;
  const p = (u) => t.nodes?.one?.(u) ?? null, a = F(), e = r.color ?? k[l];
  if (l === "flow") {
    const u = r.to ? `${s}->${r.to}` : s, i = q(t, u), x = r.to ?? i?.closest?.("[data-target-node-id]")?.getAttribute("data-target-node-id") ?? i?.getAttribute?.("data-target-node-id") ?? null, g = x ? p(x) : null;
    if (a || !i || typeof i.getAttribute != "function") return g ? m(g, "glow", { color: e }) : !1;
    const C = i.getAttribute("d"), D = i.parentNode;
    if (!C || !D?.appendChild) return g ? m(g, "glow", { color: e }) : !1;
    const S = Math.min(2400, Math.max(120, r.duration ?? N.flow)), h = i.ownerDocument.createElementNS(M, "path");
    h.setAttribute(E, "flow"), h.setAttribute("d", C), h.setAttribute("fill", "none"), h.setAttribute("stroke", e), h.setAttribute("stroke-width", String(Math.max(3, Number(i.getAttribute("stroke-width")) || 3) + 1)), h.setAttribute("stroke-linecap", "round"), h.setAttribute("stroke-dasharray", "10 14"), h.setAttribute("pointer-events", "none"), h.setAttribute("aria-hidden", "true"), D.appendChild(h);
    const G = () => h.remove();
    try {
      const v = h.animate?.([{ strokeDashoffset: 96, opacity: 0.2 }, { strokeDashoffset: 48, opacity: 1, offset: 0.4 }, { strokeDashoffset: 0, opacity: 0 }], { duration: S, easing: "linear" });
      v && "onfinish" in v && (v.onfinish = G);
    } catch {
    }
    return setTimeout(G, S + 80), g && setTimeout(() => m(g, "pulse", { color: e }), Math.round(S * 0.6)), !0;
  }
  const n = [s, ...Array.isArray(r.path) ? r.path : []].map(p).filter($);
  if (!n.length) return !1;
  const w = n[n.length - 1];
  if (a || n.length === 1) return m(w, "glow", { color: e });
  const d = Math.min(4800, Math.max(240, r.duration ?? N[l])), b = d / n.length;
  if (l === "sweep") {
    const u = (i) => m(i, "glow", { color: e, duration: Math.max(400, b * 2) });
    return u(n[0]), n.slice(1).forEach((i, x) => setTimeout(() => u(i), Math.round((x + 1) * b))), !0;
  }
  const A = n[0].svgGroup.node.parentNode, y = n[0].svgGroup.node.ownerDocument;
  if (!A?.appendChild || !y?.createElementNS) return m(w, "glow", { color: e });
  const c = n.map(W), f = y.createElementNS(M, "circle");
  f.setAttribute(E, "travel"), f.setAttribute("r", "11"), f.setAttribute("cx", String(c[0].x)), f.setAttribute("cy", String(c[0].y)), f.setAttribute("fill", e), f.setAttribute("stroke", "#ffffff"), f.setAttribute("stroke-width", "3"), f.setAttribute("pointer-events", "none"), f.setAttribute("aria-hidden", "true"), A.appendChild(f);
  const T = () => f.remove(), _ = c.map((u, i) => ({ transform: `translate(${u.x - c[0].x}px, ${u.y - c[0].y}px)`, offset: i / (c.length - 1) }));
  try {
    const u = f.animate?.(_, { duration: d, easing: "ease-in-out" });
    u && "onfinish" in u && (u.onfinish = T);
  } catch {
  }
  return n.slice(1).forEach((u, i) => setTimeout(() => m(u, i === n.length - 2 ? "glow" : "pulse", { color: e }), Math.round((i + 1) / (n.length - 1) * d))), setTimeout(T, d + 80), !0;
}
export {
  E as EFFECT_ATTR,
  k as EFFECT_COLORS,
  O as PATH_EFFECTS,
  m as playNodeEffect,
  P as playPathEffect
};
