import { j as D, w as P } from "./canvas-canvas-BIY6mWY9.mjs";
import { d as O, E as G } from "./canvas-infographic-BgDgqfZ0.mjs";
const p = 240;
function U(t) {
  if (!t || typeof t != "object") return "";
  const e = t, o = (s, u, a, d) => typeof s == "number" && Number.isFinite(s) ? Math.min(Math.max(s, u), a) : d, r = o(e.opacity, 0, 0.3, 0);
  if (!r) return "";
  const n = o(e.frequency, 0.2, 2, 0.9), i = Math.round(o(e.seed, 0, 9999, 1)), c = `<svg xmlns="http://www.w3.org/2000/svg" width="${p}" height="${p}"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${n}" numOctaves="2" seed="${i}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="${r}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(c)}")`;
}
function V(t) {
  let e = 0, o = 1;
  for (const r of t)
    r === "(" ? e++ : r === ")" ? e = Math.max(0, e - 1) : r === "," && e === 0 && o++;
  return o;
}
function W(t, e) {
  const o = U(e);
  if (!o) return t;
  if (!t.image) return { image: o, size: `${p}px ${p}px`, repeat: "repeat", position: "0 0" };
  const r = V(t.image), n = (i, c) => i || Array(r).fill(c).join(", ");
  return {
    image: `${o}, ${t.image}`,
    size: `${p}px ${p}px, ${n(t.size, "auto")}`,
    repeat: `repeat, ${n(t.repeat, "repeat")}`,
    position: `0 0, ${n(t.position, "0% 0%")}`
  };
}
const v = "#0b1220", H = {
  black: [0, 0, 0],
  white: [255, 255, 255],
  red: [255, 0, 0],
  green: [0, 128, 0],
  blue: [0, 0, 255],
  yellow: [255, 255, 0],
  orange: [255, 165, 0],
  purple: [128, 0, 128],
  gray: [128, 128, 128],
  grey: [128, 128, 128],
  navy: [0, 0, 128],
  teal: [0, 128, 128],
  silver: [192, 192, 192],
  maroon: [128, 0, 0],
  pink: [255, 192, 203]
};
function k(t) {
  if (typeof t != "string") return null;
  const e = t.trim().toLowerCase(), o = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(e);
  if (o) {
    const n = o[1].length <= 4 ? o[1].slice(0, 3).split("").map((i) => i + i).join("") : o[1].slice(0, 6);
    return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  }
  const r = /^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)/.exec(e);
  return r ? [r[1], r[2], r[3]].map((n) => Math.max(0, Math.min(255, Math.round(Number(n))))) : H[e] ?? null;
}
function E([t, e, o]) {
  return "#" + [t, e, o].map((r) => Math.round(r).toString(16).padStart(2, "0")).join("");
}
function F(t) {
  const e = (t?.stops ?? []).map((r) => k(r.color)).filter((r) => r !== null);
  if (!e.length) return null;
  const o = e.reduce((r, n) => [r[0] + n[0], r[1] + n[1], r[2] + n[2]], [0, 0, 0]);
  return E(o.map((r) => r / e.length));
}
function J(t = 90) {
  const e = t * Math.PI / 180, [o, r] = [Math.cos(e), Math.sin(e)], n = (Math.abs(o) + Math.abs(r)) / 2, i = (c) => Math.round(c * 1e4) / 1e4 + 0;
  return { x1: i(0.5 - o * n), y1: i(0.5 - r * n), x2: i(0.5 + o * n), y2: i(0.5 + r * n) };
}
const w = "http://www.w3.org/2000/svg", K = ["fillGradient", "elevation", "shadowColor", "glow"];
function x(t) {
  return String(t ?? "").replace(/[^A-Za-z0-9_-]/g, "_");
}
const y = (t) => `sb-g-${x(t)}`, b = (t) => `sb-glow-${x(t)}`, m = (t) => `sb-elev-${x(t)}`;
function B(t) {
  const e = k(t ?? v);
  return e ? E(e) : v;
}
const l = (t) => String(Math.round(t * 1e4) / 1e4);
function h(t, e = !0) {
  if (!e) {
    const o = t?.node;
    return (o?.children ? Array.from(o.children).find((r) => r.tagName.toLowerCase() === "defs") : null) ?? null;
  }
  try {
    return t?.defs?.()?.node ?? null;
  } catch {
    return null;
  }
}
function g(t) {
  return t?.slate?.canvas ?? t?.backgroundRect?.root?.() ?? null;
}
function $(t, e, o) {
  const r = t.ownerDocument, n = t.querySelector(`[id="${e}"]`), i = r.createElementNS(w, o);
  return i.setAttribute("id", e), n ? n.replaceWith(i) : t.appendChild(i), i;
}
function f(t, e, o) {
  const r = t.ownerDocument.createElementNS(w, e);
  for (const [n, i] of Object.entries(o)) r.setAttribute(n, String(i));
  return t.appendChild(r), r;
}
function Y(t, e, o) {
  const r = o.type === "radial", n = $(t, e, r ? "radialGradient" : "linearGradient");
  if (n.setAttribute("gradientUnits", "objectBoundingBox"), r)
    n.setAttribute("cx", l(o.center?.x ?? 0.5)), n.setAttribute("cy", l(o.center?.y ?? 0.5)), n.setAttribute("r", l(o.radius ?? 0.5));
  else {
    const i = J(o.angle ?? 90);
    for (const [c, s] of Object.entries(i)) n.setAttribute(c, l(s));
  }
  for (const i of o.stops) {
    const c = { offset: l(i.offset), "stop-color": i.color };
    i.opacity !== void 0 && i.opacity !== 1 && (c["stop-opacity"] = l(i.opacity)), f(n, "stop", c);
  }
  return n;
}
const R = (t) => t?.contentPath ?? t?.backgroundRect;
function Z(t, e = R(t)) {
  const o = t?.options?.fillGradient;
  if (!o || !e) return !1;
  const r = h(g(t));
  if (!r) return !1;
  const n = y(t.id);
  Y(r, n, o);
  try {
    typeof e.attr == "function" ? e.attr("fill", `url(#${n})`) : e.setAttribute?.("fill", `url(#${n})`);
  } catch {
    return !1;
  }
  return !0;
}
function T(t) {
  const e = t ? G[t] ?? [] : [];
  let [o, r, n, i] = [0, 0, 0, 0];
  for (const c of e) {
    const s = c.blur * 2.5;
    o = Math.max(o, s - c.dy), n = Math.max(n, s + c.dy), i = Math.max(i, s - c.dx), r = Math.max(r, s + c.dx);
  }
  return { top: o, right: r, bottom: n, left: i };
}
const M = (t) => ({ width: Math.max(Number(t?.width) || 160, 1), height: Math.max(Number(t?.height) || 160, 1) });
function Q(t, e) {
  const o = (s, u) => Math.ceil(Math.max(0.05, s / u) * 1e3) / 1e3, [r, n, i, c] = [o(t.left, e.width), o(t.right, e.width), o(t.top, e.height), o(t.bottom, e.height)];
  return { x: l(-r), y: l(-i), width: l(1 + r + n), height: l(1 + i + c) };
}
function L(t, e, o, r) {
  const n = $(t, e, "filter");
  n.setAttribute("filterUnits", "objectBoundingBox"), n.setAttribute("primitiveUnits", "objectBoundingBox"), n.setAttribute("color-interpolation-filters", "sRGB");
  for (const [i, c] of Object.entries(Q(o, r))) n.setAttribute(i, c);
  return n;
}
const j = (t, e) => `${l(t / e.width)} ${l(t / e.height)}`;
function q(t, e, o, r) {
  const n = [];
  return (e ? G[e] ?? [] : []).forEach((i, c) => {
    const s = `s${c}`;
    f(t, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: j(i.blur, r), result: `${s}b` }), f(t, "feOffset", { in: `${s}b`, dx: l(i.dx / r.width), dy: l(i.dy / r.height), result: `${s}o` }), f(t, "feFlood", { "flood-color": o, "flood-opacity": l(i.opacity), result: `${s}c` }), f(t, "feComposite", { in: `${s}c`, in2: `${s}o`, operator: "in", result: s }), n.push(s);
  }), n.reverse();
}
function I(t, e) {
  const o = f(t, "feMerge", {});
  for (const r of [...e, "SourceGraphic"]) f(o, "feMergeNode", { in: r });
}
function X(t, e, o, r, n) {
  if (o === "e0" || !O.includes(o)) return null;
  const i = L(t, e, T(o), n);
  return I(i, q(i, o, B(r), n)), e;
}
function z(t, e, o, r, n, i) {
  const c = T(r), s = o.radius * 2.5, u = { top: Math.max(c.top, s), right: Math.max(c.right, s), bottom: Math.max(c.bottom, s), left: Math.max(c.left, s) }, a = L(t, e, u, i), d = q(a, r && r !== "e0" ? r : null, B(n), i);
  return f(a, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: j(o.radius / 2, i), result: "gb" }), f(a, "feFlood", { "flood-color": o.color, "flood-opacity": l(o.opacity), result: "gc" }), f(a, "feComposite", { in: "gc", in2: "gb", operator: "in", result: "glow" }), I(a, [...d, "glow"]), e;
}
const N = (t) => /^url\(#sb-(elev|glow)-/.test(String(t ?? ""));
function tt(t) {
  const e = t?.options ?? {}, o = O.includes(e.elevation) ? e.elevation : null, r = h(g(t), !!(e.glow || o && o !== "e0"));
  return r ? e.glow ? (r.querySelector(`[id="${m(t.id)}"]`)?.remove(), z(r, b(t.id), e.glow, o, e.shadowColor, M(e))) : (r.querySelector(`[id="${b(t.id)}"]`)?.remove(), !o || o === "e0" ? (r.querySelector(`[id="${m(t.id)}"]`)?.remove(), null) : X(r, m(t.id), o, e.shadowColor, M(e))) : null;
}
function _(t) {
  const e = t?.backgroundRect;
  if (!e?.attr) return;
  const o = tt(t);
  if (o) {
    try {
      e.attr("filter", `url(#${o})`);
    } catch {
    }
    return;
  }
  let r;
  try {
    r = e.attr("filter");
  } catch {
  }
  if (N(r))
    try {
      e.attr("filter", null);
    } catch {
    }
  const n = t.options?.filters?.vect;
  n && N(r) && t.filters?.apply?.(n, "vect");
}
const et = ["", "#fff", "#ffffff", "#000", "#000000", "white", "black"];
function ot(t) {
  const e = F(t?.options?.fillGradient);
  if (!e || !t.textElement) return;
  const o = String(t.options.fontColor || "").toLowerCase();
  if (!et.includes(o) || D(t.options.fontColor || "#000000", e) >= 3) return;
  const r = P(e);
  t.options.fontColor = r;
  try {
    t.textElement.font({ fill: r });
  } catch {
  }
}
function st(t) {
  return F(t?.fillGradient) ?? t?.backgroundColor;
}
function rt(t) {
  if (!t?.backgroundRect) return;
  const e = R(t);
  if (t.options?.fillGradient)
    Z(t, e) && ot(t);
  else {
    h(g(t), !1)?.querySelector(`[id="${y(t.id)}"]`)?.remove();
    const o = (() => {
      try {
        return e?.attr?.("fill");
      } catch {
        return;
      }
    })();
    String(o ?? "").startsWith(`url(#${y(t.id)})`) && t.applyShapeFill?.(e, t.options.backgroundColor);
  }
  _(t);
}
function ct(t) {
  const e = h(g(t), !1);
  if (e)
    for (const o of [y(t.id), b(t.id), m(t.id)]) e.querySelector(`[id="${o}"]`)?.remove();
}
function at(t) {
  const e = t?.options;
  (e?.glow || e?.elevation && e.elevation !== "e0") && _(t);
}
function lt(t, e) {
  const o = e?.data ?? {}, r = t?.nodes?.one?.(o.id);
  if (r) {
    for (const n of K) {
      if (!(n in o)) continue;
      const i = o[n];
      i == null ? delete r.options[n] : r.options[n] = typeof i == "object" ? JSON.parse(JSON.stringify(i)) : i;
    }
    rt(r);
  }
}
const C = "data-sb-backdrop";
function ft(t, e) {
  const o = t?.node;
  if (!o?.querySelector) return;
  o.querySelector(`g[${C}]`)?.remove();
  const r = h(t, !1);
  if (r) for (const a of Array.from(r.querySelectorAll('[id^="sb-bg-glow-"]'))) a.remove();
  const n = Array.isArray(e) ? e.filter((a) => a && [a.x, a.y, a.radius, a.opacity].every((d) => Number.isFinite(d)) && typeof a.color == "string") : [];
  if (!n.length) return;
  const i = h(t);
  if (!i) return;
  const s = o.ownerDocument.createElementNS(w, "g");
  s.setAttribute(C, ""), s.setAttribute("pointer-events", "none"), n.forEach((a, d) => {
    const A = `sb-bg-glow-${d}`, S = $(i, A, "radialGradient");
    f(S, "stop", { offset: 0, "stop-color": a.color, "stop-opacity": l(a.opacity) }), f(S, "stop", { offset: 1, "stop-color": a.color, "stop-opacity": 0 }), f(s, "circle", { cx: l(a.x), cy: l(a.y), r: l(a.radius), fill: `url(#${A})` });
  });
  const u = Array.from(o.childNodes).find((a) => a.tagName?.toLowerCase?.() !== "defs") ?? null;
  o.insertBefore(s, u);
}
function ut(t, e, o) {
  return W(t, e);
}
export {
  C as BACKDROP_ATTR,
  lt as applyPaintPackage,
  st as contrastColorOf,
  m as elevationIdOf,
  b as glowIdOf,
  y as gradientIdOf,
  N as isPaintFilter,
  ot as keepTextReadable,
  ft as paintBackdrop,
  tt as paintFilterOf,
  Z as paintGradientFill,
  _ as paintShapeFilter,
  rt as refreshNotePaint,
  ct as removeNotePaint,
  at as resizeNotePaint,
  x as safeId,
  ut as withBackgroundGrain,
  X as writeElevationFilter,
  z as writeGlowFilter,
  Y as writeGradient
};
