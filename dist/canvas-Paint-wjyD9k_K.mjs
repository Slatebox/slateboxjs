import { l as x, m as V, w as W } from "./canvas-canvas-B213Uu6i.mjs";
import { d as k, E as F } from "./canvas-infographic-rIyWOoJ4.mjs";
const h = 240;
function H(t) {
  if (!t || typeof t != "object") return "";
  const e = t, o = (c, u, d, l) => typeof c == "number" && Number.isFinite(c) ? Math.min(Math.max(c, u), d) : l, r = o(e.opacity, 0, 0.3, 0);
  if (!r) return "";
  const n = o(e.frequency, 0.2, 2, 0.9), i = Math.round(o(e.seed, 0, 9999, 1)), s = `<svg xmlns="http://www.w3.org/2000/svg" width="${h}" height="${h}"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${n}" numOctaves="2" seed="${i}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="${r}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
}
function J(t) {
  let e = 0, o = 1;
  for (const r of t)
    r === "(" ? e++ : r === ")" ? e = Math.max(0, e - 1) : r === "," && e === 0 && o++;
  return o;
}
function K(t, e) {
  const o = H(e);
  if (!o) return t;
  if (!t.image) return { image: o, size: `${h}px ${h}px`, repeat: "repeat", position: "0 0" };
  const r = J(t.image), n = (i, s) => i || Array(r).fill(s).join(", ");
  return {
    image: `${o}, ${t.image}`,
    size: `${h}px ${h}px, ${n(t.size, "auto")}`,
    repeat: `repeat, ${n(t.repeat, "repeat")}`,
    position: `0 0, ${n(t.position, "0% 0%")}`
  };
}
const O = "#0b1220", Y = {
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
function E(t) {
  if (typeof t != "string") return null;
  const e = t.trim().toLowerCase(), o = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(e);
  if (o) {
    const n = o[1].length <= 4 ? o[1].slice(0, 3).split("").map((i) => i + i).join("") : o[1].slice(0, 6);
    return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  }
  const r = /^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)/.exec(e);
  return r ? [r[1], r[2], r[3]].map((n) => Math.max(0, Math.min(255, Math.round(Number(n))))) : Y[e] ?? null;
}
function B([t, e, o]) {
  return "#" + [t, e, o].map((r) => Math.round(r).toString(16).padStart(2, "0")).join("");
}
function I(t) {
  const e = (t?.stops ?? []).map((r) => E(r.color)).filter((r) => r !== null);
  if (!e.length) return null;
  const o = e.reduce((r, n) => [r[0] + n[0], r[1] + n[1], r[2] + n[2]], [0, 0, 0]);
  return B(o.map((r) => r / e.length));
}
function Z(t = 90) {
  const e = t * Math.PI / 180, [o, r] = [Math.cos(e), Math.sin(e)], n = (Math.abs(o) + Math.abs(r)) / 2, i = (s) => Math.round(s * 1e4) / 1e4 + 0;
  return { x1: i(0.5 - o * n), y1: i(0.5 - r * n), x2: i(0.5 + o * n), y2: i(0.5 + r * n) };
}
const $ = "http://www.w3.org/2000/svg", Q = ["fillGradient", "elevation", "shadowColor", "glow"];
function X(t) {
  return String(t ?? "").replace(/[^A-Za-z0-9_-]/g, "_");
}
const b = (t, e, o = "") => `${t}-${o ? `${o}-` : ""}${X(e)}`, S = (t, e) => b("sb-g", t, e), R = (t, e) => b("sb-glow", t, e), T = (t, e) => b("sb-elev", t, e);
function q(t) {
  const e = E(t ?? O);
  return e ? B(e) : O;
}
const a = (t) => String(Math.round(t * 1e4) / 1e4);
function p(t, e = !0) {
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
function m(t) {
  return t?.slate?.canvas ?? t?.backgroundRect?.root?.() ?? null;
}
const g = (t) => x(m(t));
function w(t, e, o) {
  const r = t.ownerDocument, n = t.querySelector(`[id="${e}"]`), i = r.createElementNS($, o);
  return i.setAttribute("id", e), n ? n.replaceWith(i) : t.appendChild(i), i;
}
function f(t, e, o) {
  const r = t.ownerDocument.createElementNS($, e);
  for (const [n, i] of Object.entries(o)) r.setAttribute(n, String(i));
  return t.appendChild(r), r;
}
function z(t, e, o) {
  const r = o.type === "radial", n = w(t, e, r ? "radialGradient" : "linearGradient");
  if (n.setAttribute("gradientUnits", "objectBoundingBox"), r)
    n.setAttribute("cx", a(o.center?.x ?? 0.5)), n.setAttribute("cy", a(o.center?.y ?? 0.5)), n.setAttribute("r", a(o.radius ?? 0.5));
  else {
    const i = Z(o.angle ?? 90);
    for (const [s, c] of Object.entries(i)) n.setAttribute(s, a(c));
  }
  for (const i of o.stops) {
    const s = { offset: a(i.offset), "stop-color": i.color };
    i.opacity !== void 0 && i.opacity !== 1 && (s["stop-opacity"] = a(i.opacity)), f(n, "stop", s);
  }
  return n;
}
const L = (t) => t?.contentPath ?? t?.backgroundRect;
function tt(t, e = L(t)) {
  const o = t?.options?.fillGradient;
  if (!o || !e) return !1;
  const r = p(m(t));
  if (!r) return !1;
  const n = S(t.id, g(t));
  z(r, n, o);
  try {
    typeof e.attr == "function" ? e.attr("fill", `url(#${n})`) : e.setAttribute?.("fill", `url(#${n})`);
  } catch {
    return !1;
  }
  return !0;
}
function D(t) {
  const e = t ? F[t] ?? [] : [];
  let [o, r, n, i] = [0, 0, 0, 0];
  for (const s of e) {
    const c = s.blur * 2.5;
    o = Math.max(o, c - s.dy), n = Math.max(n, c + s.dy), i = Math.max(i, c - s.dx), r = Math.max(r, c + s.dx);
  }
  return { top: o, right: r, bottom: n, left: i };
}
const C = (t) => ({ width: Math.max(Number(t?.width) || 160, 1), height: Math.max(Number(t?.height) || 160, 1) });
function et(t, e) {
  const o = (c, u) => Math.ceil(Math.max(0.05, c / u) * 1e3) / 1e3, [r, n, i, s] = [o(t.left, e.width), o(t.right, e.width), o(t.top, e.height), o(t.bottom, e.height)];
  return { x: a(-r), y: a(-i), width: a(1 + r + n), height: a(1 + i + s) };
}
function j(t, e, o, r) {
  const n = w(t, e, "filter");
  n.setAttribute("filterUnits", "objectBoundingBox"), n.setAttribute("primitiveUnits", "objectBoundingBox"), n.setAttribute("color-interpolation-filters", "sRGB");
  for (const [i, s] of Object.entries(et(o, r))) n.setAttribute(i, s);
  return n;
}
const _ = (t, e) => `${a(t / e.width)} ${a(t / e.height)}`;
function P(t, e, o, r) {
  const n = [];
  return (e ? F[e] ?? [] : []).forEach((i, s) => {
    const c = `s${s}`;
    f(t, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: _(i.blur, r), result: `${c}b` }), f(t, "feOffset", { in: `${c}b`, dx: a(i.dx / r.width), dy: a(i.dy / r.height), result: `${c}o` }), f(t, "feFlood", { "flood-color": o, "flood-opacity": a(i.opacity), result: `${c}c` }), f(t, "feComposite", { in: `${c}c`, in2: `${c}o`, operator: "in", result: c }), n.push(c);
  }), n.reverse();
}
function v(t, e) {
  const o = f(t, "feMerge", {});
  for (const r of [...e, "SourceGraphic"]) f(o, "feMergeNode", { in: r });
}
function ot(t, e, o, r, n) {
  if (o === "e0" || !k.includes(o)) return null;
  const i = j(t, e, D(o), n);
  return v(i, P(i, o, q(r), n)), e;
}
function rt(t, e, o, r, n, i) {
  const s = D(r), c = o.radius * 2.5, u = { top: Math.max(s.top, c), right: Math.max(s.right, c), bottom: Math.max(s.bottom, c), left: Math.max(s.left, c) }, d = j(t, e, u, i), l = P(d, r && r !== "e0" ? r : null, q(n), i);
  return f(d, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: _(o.radius / 2, i), result: "gb" }), f(d, "feFlood", { "flood-color": o.color, "flood-opacity": a(o.opacity), result: "gc" }), f(d, "feComposite", { in: "gc", in2: "gb", operator: "in", result: "glow" }), v(d, [...l, "glow"]), e;
}
const N = (t) => /^url\(#sb-(elev|glow)-/.test(String(t ?? ""));
function nt(t) {
  const e = t?.options ?? {}, o = k.includes(e.elevation) ? e.elevation : null, r = p(m(t), !!(e.glow || o && o !== "e0"));
  if (!r) return null;
  const n = g(t), [i, s] = [R(t.id, n), T(t.id, n)];
  return e.glow ? (r.querySelector(`[id="${s}"]`)?.remove(), rt(r, i, e.glow, o, e.shadowColor, C(e))) : (r.querySelector(`[id="${i}"]`)?.remove(), !o || o === "e0" ? (r.querySelector(`[id="${s}"]`)?.remove(), null) : ot(r, s, o, e.shadowColor, C(e)));
}
function U(t) {
  const e = t?.backgroundRect;
  if (!e?.attr) return;
  const o = nt(t);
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
const it = {
  dropShadow: ["sb-drop-shadow", { dx: 3, dy: 3, blur: 4, opacity: 0.3 }],
  postItNote: ["sb-postit-drop-shadow", { dx: 0, dy: 4, blur: 2, opacity: 0.5 }],
  pencil: ["sb-pencil-filter", null]
};
function ut(t, e) {
  const o = it[e], r = t?.root?.(), n = o ? p(r) : null;
  if (!o || !n) return null;
  const i = x(r), s = i ? `${o[0]}-${i}` : o[0];
  if (n.querySelector(`[id="${s}"]`)) return s;
  const c = w(n, s, "filter"), u = o[1], d = u ? { x: "-25%", y: "-25%", width: "160%", height: "170%", "color-interpolation-filters": "sRGB" } : { x: "-10%", y: "-10%", width: "120%", height: "120%" };
  for (const [l, y] of Object.entries(d)) c.setAttribute(l, y);
  return u ? (f(c, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: u.blur / 2, result: "b" }), f(c, "feOffset", { in: "b", dx: u.dx, dy: u.dy, result: "o" }), f(c, "feFlood", { "flood-color": "#000000", "flood-opacity": u.opacity, result: "c" }), f(c, "feComposite", { in: "c", in2: "o", operator: "in", result: "s" }), v(c, ["s"])) : (f(c, "feTurbulence", { type: "fractalNoise", baseFrequency: 0.03, numOctaves: 3, seed: 1, result: "noise" }), f(c, "feDisplacementMap", { xChannelSelector: "R", yChannelSelector: "G", scale: 3, in: "SourceGraphic", in2: "noise" })), s;
}
const st = ["", "#fff", "#ffffff", "#000", "#000000", "white", "black"];
function ct(t) {
  const e = I(t?.options?.fillGradient);
  if (!e || !t.textElement) return;
  const o = String(t.options.fontColor || "").toLowerCase();
  if (!st.includes(o) || V(t.options.fontColor || "#000000", e) >= 3) return;
  const r = W(e);
  t.options.fontColor = r;
  try {
    t.textElement.font({ fill: r });
  } catch {
  }
}
function dt(t) {
  return I(t?.fillGradient) ?? t?.backgroundColor;
}
function lt(t) {
  if (!t?.backgroundRect) return;
  const e = L(t);
  if (t.options?.fillGradient)
    tt(t, e) && ct(t);
  else {
    const o = S(t.id, g(t));
    p(m(t), !1)?.querySelector(`[id="${o}"]`)?.remove();
    const r = (() => {
      try {
        return e?.attr?.("fill");
      } catch {
        return;
      }
    })();
    String(r ?? "").startsWith(`url(#${o})`) && t.applyShapeFill?.(e, t.options.backgroundColor);
  }
  U(t);
}
function pt(t) {
  const e = p(m(t), !1);
  if (!e) return;
  const o = g(t);
  for (const r of [S(t.id, o), R(t.id, o), T(t.id, o)]) e.querySelector(`[id="${r}"]`)?.remove();
}
function ht(t) {
  const e = t?.options;
  (e?.glow || e?.elevation && e.elevation !== "e0") && U(t);
}
function yt(t, e) {
  const o = e?.data ?? {}, r = t?.nodes?.one?.(o.id);
  if (r) {
    for (const n of Q) {
      if (!(n in o)) continue;
      const i = o[n];
      i == null ? delete r.options[n] : r.options[n] = typeof i == "object" ? JSON.parse(JSON.stringify(i)) : i;
    }
    lt(r);
  }
}
const G = "data-sb-backdrop";
function mt(t, e) {
  const o = t?.node;
  if (!o?.querySelector) return;
  o.querySelector(`g[${G}]`)?.remove();
  const r = p(t, !1);
  if (r) for (const l of Array.from(r.querySelectorAll('[id^="sb-bg-glow-"]'))) l.remove();
  const n = Array.isArray(e) ? e.filter((l) => l && [l.x, l.y, l.radius, l.opacity].every((y) => Number.isFinite(y)) && typeof l.color == "string") : [];
  if (!n.length) return;
  const i = p(t);
  if (!i) return;
  const s = o.ownerDocument, c = x(o), u = s.createElementNS($, "g");
  u.setAttribute(G, ""), u.setAttribute("pointer-events", "none"), n.forEach((l, y) => {
    const A = b("sb-bg-glow", y, c), M = w(i, A, "radialGradient");
    f(M, "stop", { offset: 0, "stop-color": l.color, "stop-opacity": a(l.opacity) }), f(M, "stop", { offset: 1, "stop-color": l.color, "stop-opacity": 0 }), f(u, "circle", { cx: a(l.x), cy: a(l.y), r: a(l.radius), fill: `url(#${A})` });
  });
  const d = Array.from(o.childNodes).find((l) => l.tagName?.toLowerCase?.() !== "defs") ?? null;
  o.insertBefore(u, d);
}
function bt(t, e, o) {
  return K(t, e);
}
export {
  G as BACKDROP_ATTR,
  yt as applyPaintPackage,
  dt as contrastColorOf,
  ut as effectFilterId,
  T as elevationIdOf,
  R as glowIdOf,
  S as gradientIdOf,
  N as isPaintFilter,
  ct as keepTextReadable,
  mt as paintBackdrop,
  nt as paintFilterOf,
  tt as paintGradientFill,
  U as paintShapeFilter,
  lt as refreshNotePaint,
  pt as removeNotePaint,
  ht as resizeNotePaint,
  X as safeId,
  bt as withBackgroundGrain,
  ot as writeElevationFilter,
  rt as writeGlowFilter,
  z as writeGradient
};
