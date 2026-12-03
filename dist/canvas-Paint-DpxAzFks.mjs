import { m as N, o as L, w as P, q as G, u as _, E as k, x as j, D as v, y as I } from "./canvas-canvas-B6t1ptTg.mjs";
const m = "http://www.w3.org/2000/svg", U = ["fillGradient", "elevation", "shadowColor", "glow"];
function w(t) {
  return String(t ?? "").replace(/[^A-Za-z0-9_-]/g, "_");
}
const b = (t) => `sb-g-${w(t)}`, g = (t) => `sb-glow-${w(t)}`, h = (t) => `sb-elev-${w(t)}`;
function E(t) {
  const o = j(t ?? v);
  return o ? I(o) : v;
}
const l = (t) => String(Math.round(t * 1e4) / 1e4);
function u(t, o = !0) {
  if (!o) {
    const e = t?.node;
    return (e?.children ? Array.from(e.children).find((r) => r.tagName.toLowerCase() === "defs") : null) ?? null;
  }
  try {
    return t?.defs?.()?.node ?? null;
  } catch {
    return null;
  }
}
function y(t) {
  return t?.slate?.canvas ?? t?.backgroundRect?.root?.() ?? null;
}
function S(t, o, e) {
  const r = t.ownerDocument, n = t.querySelector(`[id="${o}"]`), i = r.createElementNS(m, e);
  return i.setAttribute("id", o), n ? n.replaceWith(i) : t.appendChild(i), i;
}
function f(t, o, e) {
  const r = t.ownerDocument.createElementNS(m, o);
  for (const [n, i] of Object.entries(e)) r.setAttribute(n, String(i));
  return t.appendChild(r), r;
}
function V(t, o, e) {
  const r = e.type === "radial", n = S(t, o, r ? "radialGradient" : "linearGradient");
  if (n.setAttribute("gradientUnits", "objectBoundingBox"), r)
    n.setAttribute("cx", l(e.center?.x ?? 0.5)), n.setAttribute("cy", l(e.center?.y ?? 0.5)), n.setAttribute("r", l(e.radius ?? 0.5));
  else {
    const i = _(e.angle ?? 90);
    for (const [a, s] of Object.entries(i)) n.setAttribute(a, l(s));
  }
  for (const i of e.stops) {
    const a = { offset: l(i.offset), "stop-color": i.color };
    i.opacity !== void 0 && i.opacity !== 1 && (a["stop-opacity"] = l(i.opacity)), f(n, "stop", a);
  }
  return n;
}
const M = (t) => t?.contentPath ?? t?.backgroundRect;
function W(t, o = M(t)) {
  const e = t?.options?.fillGradient;
  if (!e || !o) return !1;
  const r = u(y(t));
  if (!r) return !1;
  const n = b(t.id);
  V(r, n, e);
  try {
    typeof o.attr == "function" ? o.attr("fill", `url(#${n})`) : o.setAttribute?.("fill", `url(#${n})`);
  } catch {
    return !1;
  }
  return !0;
}
function B(t) {
  const o = t ? k[t] ?? [] : [];
  let [e, r, n, i] = [0, 0, 0, 0];
  for (const a of o) {
    const s = a.blur * 2.5;
    e = Math.max(e, s - a.dy), n = Math.max(n, s + a.dy), i = Math.max(i, s - a.dx), r = Math.max(r, s + a.dx);
  }
  return { top: e, right: r, bottom: n, left: i };
}
const $ = (t) => ({ width: Math.max(Number(t?.width) || 160, 1), height: Math.max(Number(t?.height) || 160, 1) });
function H(t, o) {
  const e = (s, d) => Math.ceil(Math.max(0.05, s / d) * 1e3) / 1e3, [r, n, i, a] = [e(t.left, o.width), e(t.right, o.width), e(t.top, o.height), e(t.bottom, o.height)];
  return { x: l(-r), y: l(-i), width: l(1 + r + n), height: l(1 + i + a) };
}
function F(t, o, e, r) {
  const n = S(t, o, "filter");
  n.setAttribute("filterUnits", "objectBoundingBox"), n.setAttribute("primitiveUnits", "objectBoundingBox"), n.setAttribute("color-interpolation-filters", "sRGB");
  for (const [i, a] of Object.entries(H(e, r))) n.setAttribute(i, a);
  return n;
}
const R = (t, o) => `${l(t / o.width)} ${l(t / o.height)}`;
function T(t, o, e, r) {
  const n = [];
  return (o ? k[o] ?? [] : []).forEach((i, a) => {
    const s = `s${a}`;
    f(t, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: R(i.blur, r), result: `${s}b` }), f(t, "feOffset", { in: `${s}b`, dx: l(i.dx / r.width), dy: l(i.dy / r.height), result: `${s}o` }), f(t, "feFlood", { "flood-color": e, "flood-opacity": l(i.opacity), result: `${s}c` }), f(t, "feComposite", { in: `${s}c`, in2: `${s}o`, operator: "in", result: s }), n.push(s);
  }), n.reverse();
}
function q(t, o) {
  const e = f(t, "feMerge", {});
  for (const r of [...o, "SourceGraphic"]) f(e, "feMergeNode", { in: r });
}
function J(t, o, e, r, n) {
  if (e === "e0" || !G.includes(e)) return null;
  const i = F(t, o, B(e), n);
  return q(i, T(i, e, E(r), n)), o;
}
function K(t, o, e, r, n, i) {
  const a = B(r), s = e.radius * 2.5, d = { top: Math.max(a.top, s), right: Math.max(a.right, s), bottom: Math.max(a.bottom, s), left: Math.max(a.left, s) }, c = F(t, o, d, i), p = T(c, r && r !== "e0" ? r : null, E(n), i);
  return f(c, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: R(e.radius / 2, i), result: "gb" }), f(c, "feFlood", { "flood-color": e.color, "flood-opacity": l(e.opacity), result: "gc" }), f(c, "feComposite", { in: "gc", in2: "gb", operator: "in", result: "glow" }), q(c, [...p, "glow"]), o;
}
const O = (t) => /^url\(#sb-(elev|glow)-/.test(String(t ?? ""));
function Y(t) {
  const o = t?.options ?? {}, e = G.includes(o.elevation) ? o.elevation : null, r = u(y(t), !!(o.glow || e && e !== "e0"));
  return r ? o.glow ? (r.querySelector(`[id="${h(t.id)}"]`)?.remove(), K(r, g(t.id), o.glow, e, o.shadowColor, $(o))) : (r.querySelector(`[id="${g(t.id)}"]`)?.remove(), !e || e === "e0" ? (r.querySelector(`[id="${h(t.id)}"]`)?.remove(), null) : J(r, h(t.id), e, o.shadowColor, $(o))) : null;
}
function D(t) {
  const o = t?.backgroundRect;
  if (!o?.attr) return;
  const e = Y(t);
  if (e) {
    try {
      o.attr("filter", `url(#${e})`);
    } catch {
    }
    return;
  }
  let r;
  try {
    r = o.attr("filter");
  } catch {
  }
  if (O(r))
    try {
      o.attr("filter", null);
    } catch {
    }
  const n = t.options?.filters?.vect;
  n && O(r) && t.filters?.apply?.(n, "vect");
}
const Z = ["", "#fff", "#ffffff", "#000", "#000000", "white", "black"];
function Q(t) {
  const o = N(t?.options?.fillGradient);
  if (!o || !t.textElement) return;
  const e = String(t.options.fontColor || "").toLowerCase();
  if (!Z.includes(e) || L(t.options.fontColor || "#000000", o) >= 3) return;
  const r = P(o);
  t.options.fontColor = r;
  try {
    t.textElement.font({ fill: r });
  } catch {
  }
}
function tt(t) {
  return N(t?.fillGradient) ?? t?.backgroundColor;
}
function X(t) {
  if (!t?.backgroundRect) return;
  const o = M(t);
  if (t.options?.fillGradient)
    W(t, o) && Q(t);
  else {
    u(y(t), !1)?.querySelector(`[id="${b(t.id)}"]`)?.remove();
    const e = (() => {
      try {
        return o?.attr?.("fill");
      } catch {
        return;
      }
    })();
    String(e ?? "").startsWith(`url(#${b(t.id)})`) && t.applyShapeFill?.(o, t.options.backgroundColor);
  }
  D(t);
}
function ot(t) {
  const o = u(y(t), !1);
  if (o)
    for (const e of [b(t.id), g(t.id), h(t.id)]) o.querySelector(`[id="${e}"]`)?.remove();
}
function et(t) {
  const o = t?.options;
  (o?.glow || o?.elevation && o.elevation !== "e0") && D(t);
}
function rt(t, o) {
  const e = o?.data ?? {}, r = t?.nodes?.one?.(e.id);
  if (r) {
    for (const n of U) {
      if (!(n in e)) continue;
      const i = e[n];
      i == null ? delete r.options[n] : r.options[n] = typeof i == "object" ? JSON.parse(JSON.stringify(i)) : i;
    }
    X(r);
  }
}
const C = "data-sb-backdrop";
function nt(t, o) {
  const e = t?.node;
  if (!e?.querySelector) return;
  e.querySelector(`g[${C}]`)?.remove();
  const r = u(t, !1);
  if (r) for (const c of Array.from(r.querySelectorAll('[id^="sb-bg-glow-"]'))) c.remove();
  const n = Array.isArray(o) ? o.filter((c) => c && [c.x, c.y, c.radius, c.opacity].every((p) => Number.isFinite(p)) && typeof c.color == "string") : [];
  if (!n.length) return;
  const i = u(t);
  if (!i) return;
  const s = e.ownerDocument.createElementNS(m, "g");
  s.setAttribute(C, ""), s.setAttribute("pointer-events", "none"), n.forEach((c, p) => {
    const A = `sb-bg-glow-${p}`, x = S(i, A, "radialGradient");
    f(x, "stop", { offset: 0, "stop-color": c.color, "stop-opacity": l(c.opacity) }), f(x, "stop", { offset: 1, "stop-color": c.color, "stop-opacity": 0 }), f(s, "circle", { cx: l(c.x), cy: l(c.y), r: l(c.radius), fill: `url(#${A})` });
  });
  const d = Array.from(e.childNodes).find((c) => c.tagName?.toLowerCase?.() !== "defs") ?? null;
  e.insertBefore(s, d);
}
export {
  C as BACKDROP_ATTR,
  rt as applyPaintPackage,
  tt as contrastColorOf,
  h as elevationIdOf,
  g as glowIdOf,
  b as gradientIdOf,
  O as isPaintFilter,
  Q as keepTextReadable,
  nt as paintBackdrop,
  Y as paintFilterOf,
  W as paintGradientFill,
  D as paintShapeFilter,
  X as refreshNotePaint,
  ot as removeNotePaint,
  et as resizeNotePaint,
  w as safeId,
  J as writeElevationFilter,
  K as writeGlowFilter,
  V as writeGradient
};
