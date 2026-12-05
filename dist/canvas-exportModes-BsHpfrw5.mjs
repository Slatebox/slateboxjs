import { E as x } from "./canvas-infographic-BgDgqfZ0.mjs";
import { F } from "./canvas-canvas-C9RMheRA.mjs";
function j(e) {
  if (typeof e == "number" && F.includes(e)) return e;
  if (typeof e == "string") {
    const n = e.trim().toLowerCase();
    if (n === "bold") return 700;
    const r = Number(n);
    if (F.includes(r)) return r;
  }
  return 400;
}
const D = /* @__PURE__ */ new Set(["serif", "sans-serif", "monospace", "cursive", "fantasy", "system-ui"]);
function P(e) {
  return String(e || "").split(",")[0].trim().replace(/^['"]|['"]$/g, "");
}
function $(e, n, r) {
  for (let t = e; t; t = t.parentElement) {
    const o = t.getAttribute(n) || t.style?.getPropertyValue?.(n) || "";
    if (o) return o;
    if (t === r) break;
  }
  return null;
}
function v(e) {
  const n = /* @__PURE__ */ new Map();
  for (const r of Array.from(e.querySelectorAll("text"))) {
    const t = (r.textContent || "").replace(/[\r\n\t]/g, "");
    if (!t.trim()) continue;
    const o = P($(r, "font-family", e));
    if (!o || D.has(o.toLowerCase())) continue;
    const i = j($(r, "font-weight", e) ?? void 0), a = $(r, "font-style", e) === "italic" ? "italic" : "normal", f = `${o.toLowerCase()}|${i}|${a}`;
    let s = n.get(f);
    s || n.set(f, s = { family: o, weight: i, style: a, characters: "", set: /* @__PURE__ */ new Set() });
    for (const l of Array.from(t)) s.set.add(l);
  }
  return Array.from(n.values()).map(({ set: r, ...t }) => ({ ...t, characters: Array.from(r).sort().join("") })).sort((r, t) => r.family.localeCompare(t.family) || r.weight - t.weight || r.style.localeCompare(t.style));
}
const g = "http://www.w3.org/2000/svg", V = ["data-sb-role", "data-sb-section", "data-sb-slot", "data-sb-accent"], z = /* @__PURE__ */ new Set([
  "fill",
  "fill-opacity",
  "fill-rule",
  "stroke",
  "stroke-width",
  "stroke-opacity",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-dasharray",
  "stroke-dashoffset",
  "opacity",
  "color",
  "visibility",
  "display",
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "letter-spacing",
  "word-spacing",
  "text-anchor",
  "dominant-baseline",
  "text-decoration",
  "stop-color",
  "stop-opacity",
  "clip-path",
  "clip-rule",
  "mask",
  "flood-color",
  "flood-opacity",
  "paint-order",
  "vector-effect",
  "shape-rendering"
]), _ = /* @__PURE__ */ new Set(["width", "height", "cursor", "pointer-events", "user-select", "-webkit-user-select", "touch-action", "transition", "will-change", "outline"]), Z = /^[A-Za-z0-9 _.-]{1,80}$/, R = /^[A-Za-z0-9+/]+={0,2}$/;
function U(e, n, r) {
  const t = n.filter((l) => {
    const m = l && Z.test(String(l.family)) && Number.isInteger(l.weight) && l.weight >= 100 && l.weight <= 900 && (l.style === "normal" || l.style === "italic") && typeof l.woff2Base64 == "string" && R.test(l.woff2Base64);
    return m || r.push(`A font to embed was left out: ${String(l?.family ?? "unnamed").slice(0, 80)} is not a usable woff2 face.`), m;
  }), o = v(e);
  for (const l of o)
    t.some((c) => c.family.toLowerCase() === l.family.toLowerCase() && c.weight === l.weight && c.style === l.style) || r.push(`The font ${l.family} ${l.weight}${l.style === "italic" ? " italic" : ""} is drawn but not embedded; viewers without it see a stand-in.`);
  if (!t.length) return;
  const i = t.map((l) => `@font-face{font-family:"${l.family}";font-weight:${l.weight};font-style:${l.style};src:url(data:font/woff2;base64,${l.woff2Base64}) format("woff2");}`).join(""), a = e.ownerDocument, f = a.createElementNS(g, "defs"), s = a.createElementNS(g, "style");
  s.textContent = i, f.appendChild(s), e.insertBefore(f, e.firstChild);
}
function G(e, n) {
  const r = e.ownerDocument;
  e.querySelectorAll(":scope > title, :scope > desc").forEach((i) => i.remove());
  const t = r.createElementNS(g, "title");
  t.setAttribute("id", "sb-a11y-title"), t.textContent = String(n.title ?? "");
  const o = r.createElementNS(g, "desc");
  o.setAttribute("id", "sb-a11y-desc"), o.textContent = String(n.desc ?? ""), e.insertBefore(o, e.firstChild), e.insertBefore(t, e.firstChild), e.setAttribute("role", "img"), e.setAttribute("aria-labelledby", "sb-a11y-title sb-a11y-desc"), e.removeAttribute("aria-label"), n.lang && /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(n.lang) && e.setAttribute("lang", n.lang);
}
function W(e, n) {
  const r = new Set(n ? V : []);
  for (const t of [e, ...Array.from(e.querySelectorAll("*"))])
    for (const o of Array.from(t.attributes)) {
      const i = o.name;
      (i.startsWith("data-") && !r.has(i) || i.startsWith("svgjs:") || i === "xmlns:svgjs" || i === "tabindex" || i === "role" && t !== e && o.value === "button" || i === "aria-label" && t !== e && t.tagName.toLowerCase() === "g") && t.removeAttribute(i);
    }
}
const C = /url\(\s*(['"]?)(?!#)[^)]*\)/i;
function H(e, n) {
  let r = 0, t = 0;
  for (const o of [e, ...Array.from(e.querySelectorAll("*"))]) {
    o.hasAttribute("mix-blend-mode") && (o.removeAttribute("mix-blend-mode"), r++);
    const i = o.style;
    i?.getPropertyValue?.("mix-blend-mode") && (i.removeProperty("mix-blend-mode"), r++);
    for (const a of Array.from(o.attributes))
      a.name === "style" || !C.test(a.value) || (o.removeAttribute(a.name), t++);
    if (i && C.test(o.getAttribute("style") || ""))
      for (const a of Array.from(i))
        C.test(i.getPropertyValue(a)) && (i.removeProperty(a), t++);
    o.getAttribute("style") === "" && o.removeAttribute("style");
  }
  r && n.push(`Blend modes were taken off ${r} element${r === 1 ? "" : "s"}; design tools and some viewers draw them differently.`), t && n.push(`${t} reference${t === 1 ? "" : "s"} to files outside the picture ${t === 1 ? "was" : "were"} left out.`);
}
function Y(e, n) {
  const r = Array.from(e.querySelectorAll("foreignObject"));
  r.length && (r.forEach((t) => t.remove()), n.push(`${r.length} embedded web page part${r.length === 1 ? " was" : "s were"} left out (foreignObject).`));
}
function Q(e, n) {
  const r = Array.from(e.querySelectorAll("image")).filter((t) => {
    const o = t.getAttribute("href") || t.getAttribute("xlink:href") || "";
    return o && !/^data:/i.test(o);
  });
  r.length && n.push(`${r.length} picture${r.length === 1 ? " is" : "s are"} linked, not embedded; export with inlineImages to carry ${r.length === 1 ? "it" : "them"} in the file.`);
}
function X(e, n) {
  const r = /* @__PURE__ */ new Set(), t = Array.from(e.querySelectorAll("style"));
  t.some((o) => (o.textContent || "").trim()) && n.push("Style sheets were left out: design tools read presentation attributes only."), t.forEach((o) => o.remove());
  for (const o of [e, ...Array.from(e.querySelectorAll("*"))]) {
    o.removeAttribute("class");
    const i = o.getAttribute("style");
    if (i === null) continue;
    const a = o.style, f = a && a.length ? Array.from(a).map((s) => [s, a.getPropertyValue(s)]) : i.split(";").map((s) => s.split(":")).filter((s) => s.length >= 2).map(([s, ...l]) => [s.trim().toLowerCase(), l.join(":").trim()]);
    o.removeAttribute("style");
    for (const [s, l] of f)
      l && (z.has(s) ? o.setAttribute(s, l) : _.has(s) || r.add(s));
  }
  r.has("font-variant-numeric") && (r.delete("font-variant-numeric"), n.push("Tabular figures are left to the font in design tools (font-variant-numeric is CSS).")), r.size && n.push(`CSS with no attribute form was left out: ${Array.from(r).sort().join(", ")}.`);
}
const I = (e) => /url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/.exec(e || "")?.[1] ?? null, q = "rect,circle,ellipse,path,polygon,polyline,line,svg";
function T(e, n) {
  const r = e.cloneNode(!0);
  for (const t of [r, ...Array.from(r.querySelectorAll("*"))]) {
    t.removeAttribute("id"), t.removeAttribute("filter");
    for (const o of ["marker-start", "marker-mid", "marker-end"]) t.removeAttribute(o);
    if (t.matches?.(q) && t.tagName.toLowerCase() !== "svg") for (const [o, i] of Object.entries(n)) t.setAttribute(o, i);
  }
  return r.querySelectorAll("text").forEach((t) => t.remove()), r;
}
function M(e, n, r) {
  const t = e.ownerDocument;
  for (const o of n) {
    const i = t.createElementNS(g, "g");
    i.setAttribute("transform", `translate(${o.dx} ${o.dy})`), i.appendChild(
      T(e, {
        fill: r,
        "fill-opacity": String(Math.round(o.opacity * 1e3) / 1e3),
        stroke: r,
        "stroke-width": String(o.blur),
        "stroke-opacity": String(Math.round(o.opacity * 500) / 1e3),
        "stroke-linejoin": "round"
      })
    ), e.parentNode.insertBefore(i, e);
  }
}
function J(e, n, r) {
  let t = 0, o = 0;
  for (const i of Array.from(n.querySelectorAll("[filter]"))) {
    const a = I(i.getAttribute("filter")), f = a ? Array.from(n.querySelectorAll("filter")).find((u) => u.getAttribute("id") === a) ?? null : null;
    if (i.removeAttribute("filter"), f?.querySelector("feTurbulence")) {
      i.remove(), t++;
      continue;
    }
    const s = i.closest("[data-node-id]"), l = s ? e?.nodes?.one?.(s.getAttribute("data-node-id"))?.options : null, m = i.matches(q) ? i : i.querySelector(q);
    if (!m?.parentNode) continue;
    let c = !1;
    if (l?.glow && typeof l.glow.color == "string") {
      const u = Math.max(1, Math.min(60, Number(l.glow.radius) || 8)), h = Math.max(0, Math.min(1, Number(l.glow.opacity) || 0.5));
      m.parentNode.insertBefore(T(m, { fill: l.glow.color, "fill-opacity": String(h * 0.35), stroke: l.glow.color, "stroke-width": String(u), "stroke-opacity": String(h * 0.5), "stroke-linejoin": "round" }), m), c = !0;
    }
    const b = l?.elevation;
    if (b && x[b]?.length && (M(m, x[b], typeof l.shadowColor == "string" ? l.shadowColor : "#0b1220"), c = !0), !c && f?.querySelector("feDropShadow, feOffset")) {
      const u = f.querySelector("feDropShadow")?.getAttribute("flood-color") || "#000000";
      M(m, x.e2, u), c = !0;
    }
    (!c || !b) && o++;
  }
  n.querySelectorAll("filter").forEach((i) => i.remove()), t && r.push("Paper grain was left out: design tools have no noise filter."), o && r.push(`Effects on ${o} element${o === 1 ? " were" : "s were"} drawn as flat shapes (design tools do not keep SVG filters).`);
}
const O = (e, n) => Math.atan2(n.y - e.y, n.x - e.x) * 180 / Math.PI, B = (e, n) => Math.abs(e.x - n.x) < 1e-9 && Math.abs(e.y - n.y) < 1e-9;
function E(e) {
  const n = e.match(/[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g);
  if (!n) return null;
  let r = 0, t = "", o = { x: 0, y: 0 }, i = { x: 0, y: 0 }, a = null, f = null, s = null, l = null, m = !1;
  const c = () => {
    const h = n[r++], d = h === void 0 || /[A-Za-z]/.test(h) ? NaN : Number(h);
    return Number.isFinite(d) || (m = !0), d;
  }, b = (h, d) => {
    const y = o, A = [...h, d].find((w) => !B(w, y)), p = [y, ...h].reverse().find((w) => !B(w, d));
    !f && A && (f = A), p && (s = d, l = p), o = d;
  };
  let u = null;
  for (; r < n.length; ) {
    if (/[A-Za-z]/.test(n[r])) t = n[r++];
    else if (!t) return null;
    const h = t === t.toLowerCase(), d = (y, A) => h ? { x: o.x + y, y: o.y + A } : { x: y, y: A };
    switch (t.toUpperCase()) {
      case "M": {
        o = d(c(), c()), i = o, a || (a = o), t = h ? "l" : "L", u = null;
        break;
      }
      case "L":
        b([], d(c(), c())), u = null;
        break;
      case "H": {
        const y = c();
        b([], { x: h ? o.x + y : y, y: o.y }), u = null;
        break;
      }
      case "V": {
        const y = c();
        b([], { x: o.x, y: h ? o.y + y : y }), u = null;
        break;
      }
      case "C": {
        const y = d(c(), c()), A = d(c(), c()), p = d(c(), c());
        b([y, A], p), u = A;
        break;
      }
      case "S": {
        const y = u ? { x: 2 * o.x - u.x, y: 2 * o.y - u.y } : o, A = d(c(), c()), p = d(c(), c());
        b([y, A], p), u = A;
        break;
      }
      case "Q": {
        const y = d(c(), c()), A = d(c(), c());
        b([y], A), u = y;
        break;
      }
      case "T": {
        const y = u ? { x: 2 * o.x - u.x, y: 2 * o.y - u.y } : o;
        b([y], d(c(), c())), u = y;
        break;
      }
      case "A": {
        r += 5, b([], d(c(), c())), u = null;
        break;
      }
      case "Z":
        b([], i), u = null;
        break;
      default:
        return null;
    }
    if (m) return null;
  }
  return !a || !f || !s || !l ? null : { start: a, startAngle: O(a, f), end: s, endAngle: O(l, s) };
}
function K(e) {
  const n = e.tagName.toLowerCase();
  if (n === "path") return E(e.getAttribute("d") || "");
  if (n === "line") {
    const r = (t) => Number(e.getAttribute(t) || 0);
    return E(`M${r("x1")} ${r("y1")}L${r("x2")} ${r("y2")}`);
  }
  if (n === "polyline" || n === "polygon") {
    const r = (e.getAttribute("points") || "").trim();
    return r ? E(`M${r}${n === "polygon" ? "Z" : ""}`) : null;
  }
  return null;
}
function N(e, n, r, t) {
  const o = e.ownerDocument, i = (S, k) => {
    const L = Number(e.getAttribute(S));
    return Number.isFinite(L) ? L : k;
  }, a = i("markerWidth", 3), f = i("markerHeight", 3), s = (e.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number), l = s.length === 4 && s.every(Number.isFinite) && s[2] > 0 && s[3] > 0, [m, c, b, u] = l ? s : [0, 0, a, f], h = Math.min(a / b, f / u), d = { x: (a - b * h) / 2, y: (f - u * h) / 2 }, y = { x: (i("refX", 0) - m) * h + d.x, y: (i("refY", 0) - c) * h + d.y }, A = e.getAttribute("markerUnits") === "userSpaceOnUse" ? 1 : t, p = (S) => Math.round(S * 1e3) / 1e3, w = o.createElementNS(g, "g");
  w.setAttribute(
    "transform",
    `translate(${p(n.x)} ${p(n.y)}) rotate(${p(r)}) scale(${p(A)}) translate(${p(-y.x)} ${p(-y.y)}) translate(${p(d.x)} ${p(d.y)}) scale(${p(h)}) translate(${p(-m)} ${p(-c)})`
  );
  for (const S of Array.from(e.children)) {
    const k = S.cloneNode(!0);
    k.removeAttribute("id"), w.appendChild(k);
  }
  return w;
}
function tt(e, n) {
  let r = 0;
  for (const t of Array.from(e.querySelectorAll("[marker-start], [marker-end], [marker-mid]"))) {
    const o = K(t), i = Number(t.getAttribute("stroke-width")) || 1, a = [];
    for (const s of ["marker-start", "marker-end"]) {
      const l = I(t.getAttribute(s));
      if (!l) continue;
      const m = Array.from(e.querySelectorAll("marker")).find((d) => d.getAttribute("id") === l);
      if (!m || !o) {
        r++;
        continue;
      }
      const c = m.getAttribute("orient") || "0", b = c === "auto" || c === "auto-start-reverse", u = s === "marker-start" ? o.startAngle + (c === "auto-start-reverse" ? 180 : 0) : o.endAngle, h = b ? u : Number(c) || 0;
      a.push(N(m, s === "marker-start" ? o.start : o.end, h, i));
    }
    t.hasAttribute("marker-mid") && r++;
    for (const s of ["marker-start", "marker-mid", "marker-end"]) t.removeAttribute(s);
    let f = t;
    for (const s of a)
      t.parentNode.insertBefore(s, f.nextSibling), f = s;
  }
  e.querySelectorAll("marker").forEach((t) => t.remove()), r && n.push(`${r} line end${r === 1 ? "" : "s"} could not be drawn as a plain shape and ${r === 1 ? "was" : "were"} left off.`);
}
function et(e, n) {
  if (!n?.getElementById) return;
  const r = new Set(Array.from(e.querySelectorAll("[id]")).map((o) => o.getAttribute("id")));
  let t = null;
  for (let o = 0; o < 4; o++) {
    const i = /* @__PURE__ */ new Set();
    for (const f of [e, ...Array.from(e.querySelectorAll("*"))])
      for (const s of Array.from(f.attributes)) {
        const l = s.name === "href" || s.name === "xlink:href" ? [/^#(.+)$/.exec(s.value)?.[1]] : Array.from(s.value.matchAll(/url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/g), (m) => m[1]);
        for (const m of l) m && !r.has(m) && i.add(m);
      }
    if (!i.size) return;
    let a = 0;
    for (const f of i) {
      const s = n.getElementById(f);
      !s || !/^(marker|filter|linearGradient|radialGradient|clipPath|mask|pattern|symbol)$/.test(s.tagName) || (t || (t = e.ownerDocument.createElementNS(g, "defs"), e.insertBefore(t, e.firstChild)), t.appendChild(e.ownerDocument.importNode(s, !0)), r.add(f), a++);
    }
    if (!a) return;
  }
}
function rt(e) {
  e.querySelectorAll("defs").forEach((n) => {
    !n.children.length && !(n.textContent || "").trim() && n.remove();
  });
}
function it(e, n, r, t) {
  const o = r.mode;
  if (r.a11y && G(n, r.a11y), o === "canvas") return;
  const i = r.keepRoles !== !1;
  if (et(n, e?.canvas?.node?.ownerDocument), o === "designTools" && (J(e, n, t), tt(n, t)), W(n, i), Y(n, t), H(n, t), Q(n, t), o === "portable")
    if (r.embedFonts?.length) U(n, r.embedFonts, t);
    else {
      const a = v(n);
      a.length && t.push(`No fonts were embedded; viewers without ${a.map((f) => f.family).filter((f, s, l) => l.indexOf(f) === s).join(", ")} see a stand-in.`);
    }
  else {
    X(n, t), rt(n);
    const a = v(n);
    a.length && t.push(`Fonts are not embedded for design tools; the tool needs: ${a.map((f) => `${f.family} ${f.weight}${f.style === "italic" ? " italic" : ""}`).join(", ")}.`), r.embedFonts?.length && t.push("embedFonts is for the portable export; design tools take fonts by name.");
  }
}
export {
  V as ROLE_ATTRIBUTES,
  it as finishForMode,
  E as pathEnds
};
