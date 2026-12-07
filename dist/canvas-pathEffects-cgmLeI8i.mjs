import { p as G } from "./canvas-canvas-7VoHzad7.mjs";
import { PATH_EFFECTS as k, playNodeEffect as l, SVG_NS as M, EFFECT_ATTR as C } from "./canvas-effects-bTLjpYnT.mjs";
const D = { flow: 1400, travel: 1800, sweep: 1600 }, _ = Object.freeze({ flow: "#2d6cdf", travel: "#f59e0b", sweep: "#2e7d32" }), O = (o) => ({
  x: (Number(o?.options?.x) || 0) + (Number(o?.options?.width) || 0) / 2,
  y: (Number(o?.options?.y) || 0) + (Number(o?.options?.height) || 0) / 2
}), P = (o) => !!o?.svgGroup?.node && Number(o?.options?.width) > 0 && Number(o?.options?.height) > 0;
function $(o, f) {
  const u = o.nodes?.allNodes ?? [];
  for (const a of u) {
    const p = a?.svgGroup?.node?.ownerSVGElement ?? a?.svgGroup?.node?.ownerDocument;
    if (p?.querySelectorAll) {
      for (const c of Array.from(p.querySelectorAll("[data-connection-id]"))) {
        if (c.getAttribute("data-connection-id") !== f) continue;
        const r = c.tagName.toLowerCase() === "path" ? c : c.querySelector("path");
        if (r) return r;
      }
      return null;
    }
  }
  return null;
}
function H(o, f, u, a = {}) {
  if (!o || !k.includes(u) || typeof f != "string") return !1;
  const p = (e) => o.nodes?.one?.(e) ?? null, c = G(), r = a.color ?? _[u];
  if (u === "flow") {
    const e = a.to ? `${f}->${a.to}` : f, t = $(o, e), g = a.to ?? t?.closest?.("[data-target-node-id]")?.getAttribute("data-target-node-id") ?? t?.getAttribute?.("data-target-node-id") ?? null, h = g ? p(g) : null;
    if (c || !t || typeof t.getAttribute != "function") return h ? l(h, "glow", { color: r }) : !1;
    const x = t.getAttribute("d"), T = t.parentNode;
    if (!x || !T?.appendChild) return h ? l(h, "glow", { color: r }) : !1;
    const b = Math.min(2400, Math.max(120, a.duration ?? D.flow)), i = t.ownerDocument.createElementNS(M, "path");
    i.setAttribute(C, "flow"), i.setAttribute("d", x), i.setAttribute("fill", "none"), i.setAttribute("stroke", r), i.setAttribute("stroke-width", String(Math.max(3, Number(t.getAttribute("stroke-width")) || 3) + 1)), i.setAttribute("stroke-linecap", "round"), i.setAttribute("stroke-dasharray", "10 14"), i.setAttribute("pointer-events", "none"), i.setAttribute("aria-hidden", "true"), T.appendChild(i);
    const v = () => i.remove();
    try {
      const A = i.animate?.([{ strokeDashoffset: 96, opacity: 0.2 }, { strokeDashoffset: 48, opacity: 1, offset: 0.4 }, { strokeDashoffset: 0, opacity: 0 }], { duration: b, easing: "linear" });
      A && "onfinish" in A && (A.onfinish = v);
    } catch {
    }
    return setTimeout(v, b + 80), h && setTimeout(() => l(h, "pulse", { color: r }), Math.round(b * 0.6)), !0;
  }
  const n = [f, ...Array.isArray(a.path) ? a.path : []].map(p).filter(P);
  if (!n.length) return !1;
  const w = n[n.length - 1];
  if (c || n.length === 1) return l(w, "glow", { color: r });
  const m = Math.min(4800, Math.max(240, a.duration ?? D[u])), y = m / n.length;
  if (u === "sweep") {
    const e = (t) => l(t, "glow", { color: r, duration: Math.max(400, y * 2) });
    return e(n[0]), n.slice(1).forEach((t, g) => setTimeout(() => e(t), Math.round((g + 1) * y))), !0;
  }
  const N = n[0].svgGroup.node.parentNode, E = n[0].svgGroup.node.ownerDocument;
  if (!N?.appendChild || !E?.createElementNS) return l(w, "glow", { color: r });
  const d = n.map(O), s = E.createElementNS(M, "circle");
  s.setAttribute(C, "travel"), s.setAttribute("r", "11"), s.setAttribute("cx", String(d[0].x)), s.setAttribute("cy", String(d[0].y)), s.setAttribute("fill", r), s.setAttribute("stroke", "#ffffff"), s.setAttribute("stroke-width", "3"), s.setAttribute("pointer-events", "none"), s.setAttribute("aria-hidden", "true"), N.appendChild(s);
  const S = () => s.remove(), F = d.map((e, t) => ({ transform: `translate(${e.x - d[0].x}px, ${e.y - d[0].y}px)`, offset: t / (d.length - 1) }));
  try {
    const e = s.animate?.(F, { duration: m, easing: "ease-in-out" });
    e && "onfinish" in e && (e.onfinish = S);
  } catch {
  }
  return n.slice(1).forEach((e, t) => setTimeout(() => l(e, t === n.length - 2 ? "glow" : "pulse", { color: r }), Math.round((t + 1) / (n.length - 1) * m))), setTimeout(S, m + 80), !0;
}
export {
  _ as PATH_EFFECT_COLORS,
  H as playPathEffect
};
