import { l as v, m as H, w as J } from "./canvas-canvas-BUgkif6v.mjs";
import { d as F, E as B } from "./canvas-infographic-rIyWOoJ4.mjs";
const y = 240;
function K(t) {
  if (!t || typeof t != "object") return "";
  const o = t, e = (c, u, d, l) => typeof c == "number" && Number.isFinite(c) ? Math.min(Math.max(c, u), d) : l, r = e(o.opacity, 0, 0.3, 0);
  if (!r) return "";
  const n = e(o.frequency, 0.2, 2, 0.9), i = Math.round(e(o.seed, 0, 9999, 1)), s = `<svg xmlns="http://www.w3.org/2000/svg" width="${y}" height="${y}"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${n}" numOctaves="2" seed="${i}" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="${r}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
}
function Y(t) {
  let o = 0, e = 1;
  for (const r of t)
    r === "(" ? o++ : r === ")" ? o = Math.max(0, o - 1) : r === "," && o === 0 && e++;
  return e;
}
function Z(t, o) {
  const e = K(o);
  if (!e) return t;
  if (!t.image) return { image: e, size: `${y}px ${y}px`, repeat: "repeat", position: "0 0" };
  const r = Y(t.image), n = (i, s) => i || Array(r).fill(s).join(", ");
  return {
    image: `${e}, ${t.image}`,
    size: `${y}px ${y}px, ${n(t.size, "auto")}`,
    repeat: `repeat, ${n(t.repeat, "repeat")}`,
    position: `0 0, ${n(t.position, "0% 0%")}`
  };
}
const N = "#0b1220", Q = {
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
function I(t) {
  if (typeof t != "string") return null;
  const o = t.trim().toLowerCase(), e = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(o);
  if (e) {
    const n = e[1].length <= 4 ? e[1].slice(0, 3).split("").map((i) => i + i).join("") : e[1].slice(0, 6);
    return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
  }
  const r = /^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)/.exec(o);
  return r ? [r[1], r[2], r[3]].map((n) => Math.max(0, Math.min(255, Math.round(Number(n))))) : Q[o] ?? null;
}
function R([t, o, e]) {
  return "#" + [t, o, e].map((r) => Math.round(r).toString(16).padStart(2, "0")).join("");
}
function T(t) {
  const o = (t?.stops ?? []).map((r) => I(r.color)).filter((r) => r !== null);
  if (!o.length) return null;
  const e = o.reduce((r, n) => [r[0] + n[0], r[1] + n[1], r[2] + n[2]], [0, 0, 0]);
  return R(e.map((r) => r / o.length));
}
function X(t = 90) {
  const o = t * Math.PI / 180, [e, r] = [Math.cos(o), Math.sin(o)], n = (Math.abs(e) + Math.abs(r)) / 2, i = (s) => Math.round(s * 1e4) / 1e4 + 0;
  return { x1: i(0.5 - e * n), y1: i(0.5 - r * n), x2: i(0.5 + e * n), y2: i(0.5 + r * n) };
}
const S = "http://www.w3.org/2000/svg", z = ["fillGradient", "elevation", "shadowColor", "glow"];
function tt(t) {
  return String(t ?? "").replace(/[^A-Za-z0-9_-]/g, "_");
}
const b = (t, o, e = "") => `${t}-${e ? `${e}-` : ""}${tt(o)}`, $ = (t, o) => b("sb-g", t, o), D = (t, o) => b("sb-glow", t, o), L = (t, o) => b("sb-elev", t, o);
function j(t) {
  const o = I(t ?? N);
  return o ? R(o) : N;
}
const a = (t) => String(Math.round(t * 1e4) / 1e4), O = /* @__PURE__ */ new WeakMap();
function h(t, o = !0) {
  if (!o) {
    const e = t?.node;
    if (!e) return null;
    const r = O.get(e);
    if (r && r.parentNode === e) return r;
    for (let n = e.firstElementChild; n; n = n.nextElementSibling)
      if (n.tagName.toLowerCase() === "defs")
        return O.set(e, n), n;
    return null;
  }
  try {
    return t?.defs?.()?.node ?? null;
  } catch {
    return null;
  }
}
function p(t, o) {
  const e = t.isConnected ? t.ownerDocument.getElementById(o) : void 0;
  return e === null ? null : e && t.contains(e) ? e : t.querySelector(`[id="${o}"]`);
}
function g(t) {
  return t?.slate?.canvas ?? t?.backgroundRect?.root?.() ?? null;
}
const w = (t) => v(g(t));
function x(t, o, e) {
  const r = t.ownerDocument, n = p(t, o), i = r.createElementNS(S, e);
  return i.setAttribute("id", o), n ? n.replaceWith(i) : t.appendChild(i), i;
}
function f(t, o, e) {
  const r = t.ownerDocument.createElementNS(S, o);
  for (const [n, i] of Object.entries(e)) r.setAttribute(n, String(i));
  return t.appendChild(r), r;
}
function et(t, o, e) {
  const r = e.type === "radial", n = x(t, o, r ? "radialGradient" : "linearGradient");
  if (n.setAttribute("gradientUnits", "objectBoundingBox"), r)
    n.setAttribute("cx", a(e.center?.x ?? 0.5)), n.setAttribute("cy", a(e.center?.y ?? 0.5)), n.setAttribute("r", a(e.radius ?? 0.5));
  else {
    const i = X(e.angle ?? 90);
    for (const [s, c] of Object.entries(i)) n.setAttribute(s, a(c));
  }
  for (const i of e.stops) {
    const s = { offset: a(i.offset), "stop-color": i.color };
    i.opacity !== void 0 && i.opacity !== 1 && (s["stop-opacity"] = a(i.opacity)), f(n, "stop", s);
  }
  return n;
}
const _ = (t) => t?.contentPath ?? t?.backgroundRect;
function ot(t, o = _(t)) {
  const e = t?.options?.fillGradient;
  if (!e || !o) return !1;
  const r = h(g(t));
  if (!r) return !1;
  const n = $(t.id, w(t));
  et(r, n, e);
  try {
    typeof o.attr == "function" ? o.attr("fill", `url(#${n})`) : o.setAttribute?.("fill", `url(#${n})`);
  } catch {
    return !1;
  }
  return !0;
}
function P(t) {
  const o = t ? B[t] ?? [] : [];
  let [e, r, n, i] = [0, 0, 0, 0];
  for (const s of o) {
    const c = s.blur * 2.5;
    e = Math.max(e, c - s.dy), n = Math.max(n, c + s.dy), i = Math.max(i, c - s.dx), r = Math.max(r, c + s.dx);
  }
  return { top: e, right: r, bottom: n, left: i };
}
const G = (t) => ({ width: Math.max(Number(t?.width) || 160, 1), height: Math.max(Number(t?.height) || 160, 1) });
function rt(t, o) {
  const e = (c, u) => Math.ceil(Math.max(0.05, c / u) * 1e3) / 1e3, [r, n, i, s] = [e(t.left, o.width), e(t.right, o.width), e(t.top, o.height), e(t.bottom, o.height)];
  return { x: a(-r), y: a(-i), width: a(1 + r + n), height: a(1 + i + s) };
}
function q(t, o, e, r) {
  const n = x(t, o, "filter");
  n.setAttribute("filterUnits", "objectBoundingBox"), n.setAttribute("primitiveUnits", "objectBoundingBox"), n.setAttribute("color-interpolation-filters", "sRGB");
  for (const [i, s] of Object.entries(rt(e, r))) n.setAttribute(i, s);
  return n;
}
const U = (t, o) => `${a(t / o.width)} ${a(t / o.height)}`;
function W(t, o, e, r) {
  const n = [];
  return (o ? B[o] ?? [] : []).forEach((i, s) => {
    const c = `s${s}`;
    f(t, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: U(i.blur, r), result: `${c}b` }), f(t, "feOffset", { in: `${c}b`, dx: a(i.dx / r.width), dy: a(i.dy / r.height), result: `${c}o` }), f(t, "feFlood", { "flood-color": e, "flood-opacity": a(i.opacity), result: `${c}c` }), f(t, "feComposite", { in: `${c}c`, in2: `${c}o`, operator: "in", result: c }), n.push(c);
  }), n.reverse();
}
function A(t, o) {
  const e = f(t, "feMerge", {});
  for (const r of [...o, "SourceGraphic"]) f(e, "feMergeNode", { in: r });
}
function nt(t, o, e, r, n) {
  if (e === "e0" || !F.includes(e)) return null;
  const i = q(t, o, P(e), n);
  return A(i, W(i, e, j(r), n)), o;
}
function it(t, o, e, r, n, i) {
  const s = P(r), c = e.radius * 2.5, u = { top: Math.max(s.top, c), right: Math.max(s.right, c), bottom: Math.max(s.bottom, c), left: Math.max(s.left, c) }, d = q(t, o, u, i), l = W(d, r && r !== "e0" ? r : null, j(n), i);
  return f(d, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: U(e.radius / 2, i), result: "gb" }), f(d, "feFlood", { "flood-color": e.color, "flood-opacity": a(e.opacity), result: "gc" }), f(d, "feComposite", { in: "gc", in2: "gb", operator: "in", result: "glow" }), A(d, [...l, "glow"]), o;
}
const k = (t) => /^url\(#sb-(elev|glow)-/.test(String(t ?? ""));
function st(t) {
  const o = t?.options ?? {}, e = F.includes(o.elevation) ? o.elevation : null, r = h(g(t), !!(o.glow || e && e !== "e0"));
  if (!r) return null;
  const n = w(t), [i, s] = [D(t.id, n), L(t.id, n)];
  return o.glow ? (p(r, s)?.remove(), it(r, i, o.glow, e, o.shadowColor, G(o))) : (p(r, i)?.remove(), !e || e === "e0" ? (p(r, s)?.remove(), null) : nt(r, s, e, o.shadowColor, G(o)));
}
function V(t) {
  const o = t?.backgroundRect;
  if (!o?.attr) return;
  const e = st(t);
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
  if (k(r))
    try {
      o.attr("filter", null);
    } catch {
    }
  const n = t.options?.filters?.vect;
  n && k(r) && t.filters?.apply?.(n, "vect");
}
const ct = {
  dropShadow: ["sb-drop-shadow", { dx: 3, dy: 3, blur: 4, opacity: 0.3 }],
  postItNote: ["sb-postit-drop-shadow", { dx: 0, dy: 4, blur: 2, opacity: 0.5 }],
  pencil: ["sb-pencil-filter", null]
};
function pt(t, o) {
  const e = ct[o], r = t?.root?.(), n = e ? h(r) : null;
  if (!e || !n) return null;
  const i = v(r), s = i ? `${e[0]}-${i}` : e[0];
  if (p(n, s)) return s;
  const c = x(n, s, "filter"), u = e[1], d = u ? { x: "-25%", y: "-25%", width: "160%", height: "170%", "color-interpolation-filters": "sRGB" } : { x: "-10%", y: "-10%", width: "120%", height: "120%" };
  for (const [l, m] of Object.entries(d)) c.setAttribute(l, m);
  return u ? (f(c, "feGaussianBlur", { in: "SourceAlpha", stdDeviation: u.blur / 2, result: "b" }), f(c, "feOffset", { in: "b", dx: u.dx, dy: u.dy, result: "o" }), f(c, "feFlood", { "flood-color": "#000000", "flood-opacity": u.opacity, result: "c" }), f(c, "feComposite", { in: "c", in2: "o", operator: "in", result: "s" }), A(c, ["s"])) : (f(c, "feTurbulence", { type: "fractalNoise", baseFrequency: 0.03, numOctaves: 3, seed: 1, result: "noise" }), f(c, "feDisplacementMap", { xChannelSelector: "R", yChannelSelector: "G", scale: 3, in: "SourceGraphic", in2: "noise" })), s;
}
const lt = ["", "#fff", "#ffffff", "#000", "#000000", "white", "black"];
function at(t) {
  const o = T(t?.options?.fillGradient);
  if (!o || !t.textElement) return;
  const e = String(t.options.fontColor || "").toLowerCase();
  if (!lt.includes(e) || H(t.options.fontColor || "#000000", o) >= 3) return;
  const r = J(o);
  t.options.fontColor = r;
  try {
    t.textElement.font({ fill: r });
  } catch {
  }
}
function ht(t) {
  return T(t?.fillGradient) ?? t?.backgroundColor;
}
function ft(t) {
  if (!t?.backgroundRect) return;
  const o = _(t);
  if (t.options?.fillGradient)
    ot(t, o) && at(t);
  else {
    const e = $(t.id, w(t)), r = h(g(t), !1);
    r && p(r, e)?.remove();
    const n = (() => {
      try {
        return o?.attr?.("fill");
      } catch {
        return;
      }
    })();
    String(n ?? "").startsWith(`url(#${e})`) && t.applyShapeFill?.(o, t.options.backgroundColor);
  }
  V(t);
}
function yt(t) {
  const o = h(g(t), !1);
  if (!o) return;
  const e = w(t);
  for (const r of [$(t.id, e), D(t.id, e), L(t.id, e)]) p(o, r)?.remove();
}
function mt(t) {
  const o = t?.options;
  (o?.glow || o?.elevation && o.elevation !== "e0") && V(t);
}
function gt(t, o) {
  const e = o?.data ?? {}, r = t?.nodes?.one?.(e.id);
  if (r) {
    for (const n of z) {
      if (!(n in e)) continue;
      const i = e[n];
      i == null ? delete r.options[n] : r.options[n] = typeof i == "object" ? JSON.parse(JSON.stringify(i)) : i;
    }
    ft(r);
  }
}
const E = "data-sb-backdrop";
function bt(t, o) {
  const e = t?.node;
  if (!e?.querySelector) return;
  e.querySelector(`g[${E}]`)?.remove();
  const r = h(t, !1);
  if (r) for (const l of Array.from(r.querySelectorAll('[id^="sb-bg-glow-"]'))) l.remove();
  const n = Array.isArray(o) ? o.filter((l) => l && [l.x, l.y, l.radius, l.opacity].every((m) => Number.isFinite(m)) && typeof l.color == "string") : [];
  if (!n.length) return;
  const i = h(t);
  if (!i) return;
  const s = e.ownerDocument, c = v(e), u = s.createElementNS(S, "g");
  u.setAttribute(E, ""), u.setAttribute("pointer-events", "none"), n.forEach((l, m) => {
    const M = b("sb-bg-glow", m, c), C = x(i, M, "radialGradient");
    f(C, "stop", { offset: 0, "stop-color": l.color, "stop-opacity": a(l.opacity) }), f(C, "stop", { offset: 1, "stop-color": l.color, "stop-opacity": 0 }), f(u, "circle", { cx: a(l.x), cy: a(l.y), r: a(l.radius), fill: `url(#${M})` });
  });
  const d = Array.from(e.childNodes).find((l) => l.tagName?.toLowerCase?.() !== "defs") ?? null;
  e.insertBefore(u, d);
}
function wt(t, o, e) {
  return Z(t, o);
}
export {
  E as BACKDROP_ATTR,
  gt as applyPaintPackage,
  ht as contrastColorOf,
  pt as effectFilterId,
  L as elevationIdOf,
  D as glowIdOf,
  $ as gradientIdOf,
  k as isPaintFilter,
  at as keepTextReadable,
  bt as paintBackdrop,
  st as paintFilterOf,
  ot as paintGradientFill,
  V as paintShapeFilter,
  ft as refreshNotePaint,
  yt as removeNotePaint,
  mt as resizeNotePaint,
  tt as safeId,
  wt as withBackgroundGrain,
  nt as writeElevationFilter,
  it as writeGlowFilter,
  et as writeGradient
};
