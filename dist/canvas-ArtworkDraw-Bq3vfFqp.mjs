import { A as u, a as L, b as D, c as M } from "./canvas-infographic-CQP6Vgn2.mjs";
import { l as j } from "./canvas-canvas-DvzI5XLX.mjs";
const A = "http://www.w3.org/2000/svg", x = "http://www.w3.org/1999/xlink", G = new Set(L), P = /* @__PURE__ */ new Set(["title", "desc"]), K = /* @__PURE__ */ new Set([
  "id",
  // geometry
  "x",
  "y",
  "width",
  "height",
  "rx",
  "ry",
  "cx",
  "cy",
  "r",
  "fx",
  "fy",
  "fr",
  "x1",
  "y1",
  "x2",
  "y2",
  "d",
  "points",
  "pathLength",
  "transform",
  "viewBox",
  "preserveAspectRatio",
  // presentation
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
  "clip-path",
  "clip-rule",
  "mask",
  "filter",
  "stop-color",
  "stop-opacity",
  "offset",
  "vector-effect",
  "shape-rendering",
  "color-interpolation",
  "color-interpolation-filters",
  "paint-order",
  // gradients, patterns, clips and masks
  "gradientUnits",
  "gradientTransform",
  "spreadMethod",
  "href",
  "xlink:href",
  "clipPathUnits",
  "maskUnits",
  "maskContentUnits",
  "patternUnits",
  "patternContentUnits",
  "patternTransform",
  // filters
  "filterUnits",
  "primitiveUnits",
  "in",
  "in2",
  "result",
  "stdDeviation",
  "dx",
  "dy",
  "flood-color",
  "flood-opacity",
  "operator",
  "k1",
  "k2",
  "k3",
  "k4",
  "mode",
  "type",
  "values",
  "baseFrequency",
  "numOctaves",
  "seed",
  "stitchTiles",
  "edgeMode",
  // the root
  "xmlns",
  "xmlns:xlink",
  "version"
]), X = {
  stdDeviation: [0, 50],
  numOctaves: [0, 4],
  baseFrequency: [0, 1]
}, $ = {
  "data-sb-token-fill": null,
  "data-sb-token-stroke": null,
  "data-sb-token-stop": "stop"
}, q = /^#[A-Za-z_][\w.-]{0,127}$/, N = /url\(\s*([^)]*?)\s*\)/gi, V = /^#[A-Za-z_][\w.-]{0,127}$/, Z = /^[A-Za-z_][\w.-]{0,127}$/, H = /(javascript|vbscript)\s*:|data\s*:|expression\s*\(|@import|<!|<\?/i, Y = /^[A-Za-z_][\w:.-]*$/, _ = /([^\s=/>]+)\s*=\s*("([^"]*)"|'([^']*)')/y, R = 64, S = u.maxChars * 2;
class b extends Error {
}
const n = (t) => {
  throw new b(t);
}, C = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function O(t, e) {
  return t.replace(/&([^;\s&]{1,12});|&/g, (r, s) => {
    if (!s) return n(`Artwork has a bare "&" in ${e}; write it as &amp;.`);
    if (C[s] !== void 0) return C[s];
    const o = /^#(x[0-9a-f]{1,6}|[0-9]{1,7})$/i.exec(s);
    if (o) {
      const i = o[1][0].toLowerCase() === "x" ? parseInt(o[1].slice(1), 16) : parseInt(o[1], 10);
      if (i > 0 && i <= 1114111 && !(i >= 55296 && i <= 57343)) return String.fromCodePoint(i);
    }
    return n(`Artwork uses the entity ${r} in ${e}, which is not allowed.`);
  });
}
const J = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), Q = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function I(t) {
  let e = 0;
  const r = [], s = [];
  let o = 0, i = 0;
  const l = t.length;
  for (; e < l; ) {
    const c = t.indexOf("<", e), w = c === -1 ? l : c;
    if (w > e) {
      const h = t.slice(e, w), k = s[s.length - 1];
      h.trim() && (k || n("Artwork must be one <svg> element, with nothing before or after it."), P.has(k.name) || n(`Artwork has words inside <${k.name}>; only <title> and <desc> may hold words.`), k.children.push({ text: O(h, `<${k.name}>`) })), e = w;
    }
    if (c === -1) break;
    if (t.startsWith("<!--", c)) {
      const h = t.indexOf("-->", c + 4);
      h === -1 && n("Artwork has a comment that never ends."), e = h + 3;
      continue;
    }
    if (t.startsWith("<?xml", c) && !s.length && !r.length) {
      const h = t.indexOf("?>", c);
      h === -1 && n("Artwork has an XML declaration that never ends."), e = h + 2;
      continue;
    }
    if (t.startsWith("<!", c) || t.startsWith("<?", c)) {
      const h = t.startsWith("<![CDATA[", c) ? "a CDATA section" : t.startsWith("<!DOCTYPE", c) || t.startsWith("<!doctype", c) ? "a doctype" : "a processing instruction";
      n(`Artwork may not contain ${h}.`);
    }
    if (t[c + 1] === "/") {
      const h = t.indexOf(">", c);
      h === -1 && n("Artwork has a closing tag that never ends.");
      const k = t.slice(c + 2, h).trim(), p = s.pop();
      (!p || p.name !== k) && n(`Artwork closes </${k}> where ${p ? `</${p.name}>` : "nothing"} was expected.`), e = h + 1;
      continue;
    }
    let a = c + 1;
    const d = /^[^\s/>]+/.exec(t.slice(a, a + 200));
    d || n("Artwork has a tag without a name.");
    const f = d[0];
    a += f.length, Y.test(f) || n(`Artwork has a tag with an unreadable name: <${f.slice(0, 40)}>.`), G.has(f) || n(`Artwork may not contain <${f}>. Allowed: ${L.join(", ")}.`), s.length === 0 && r.length > 0 && n("Artwork must be one <svg> element, with nothing before or after it."), s.length === 0 && f !== "svg" && n(`Artwork must start with <svg>, not <${f}>.`), s.length >= R && n(`Artwork nests deeper than ${R} levels.`), o += 1, o > u.maxElements && n(`Artwork has more than ${u.maxElements} elements.`), (f.startsWith("fe") || f === "filter") && (i += 1, i > u.maxFilterElements && n(`Artwork has more than ${u.maxFilterElements} filter elements.`));
    const m = { name: f, attrs: [], children: [] }, g = /* @__PURE__ */ new Set();
    let T = !1;
    for (; ; ) {
      for (; a < l && /\s/.test(t[a]); ) a++;
      if (a >= l && n(`Artwork has a <${f}> tag that never ends.`), t[a] === ">") {
        a++;
        break;
      }
      if (t[a] === "/" && t[a + 1] === ">") {
        a += 2, T = !0;
        break;
      }
      _.lastIndex = a;
      const h = _.exec(t);
      h || n(`Artwork has an attribute on <${f}> without a quoted value.`);
      const k = h[1], p = h[3] ?? h[4] ?? "";
      a += h[0].length, g.has(k) && n(`Artwork gives <${f}> the attribute ${k} twice.`), g.add(k), m.attrs.push([k, tt(f, k, O(p, `${k} on <${f}>`))]);
    }
    const E = s[s.length - 1];
    E ? E.children.push(m) : r.push(m), T || s.push(m), e = a;
  }
  return s.length && n(`Artwork never closes <${s[s.length - 1].name}>.`), r.length !== 1 && n("Artwork must be one <svg> element."), r[0];
}
function tt(t, e, r) {
  const s = e.toLowerCase();
  if (s.startsWith("on") && n(`Artwork may not carry event attributes (${e} on <${t}>).`), (s === "style" || s === "class") && n(`Artwork may not use ${s} attributes (on <${t}>); use presentation attributes such as fill and stroke.`), e in $) {
    const i = $[e];
    return i && t !== i && n(`${e} goes on <${i}> only (found on <${t}>).`), u.tokenName.test(r) || n(`Artwork token name "${r.slice(0, 40)}" must be 1 to 24 of a-z, 0-9 and -, starting with a letter.`), r;
  }
  if (K.has(e) || n(`Artwork may not use the attribute ${e} (on <${t}>).`), e === "xmlns")
    return r !== A && n(`Artwork's xmlns must be ${A}.`), r;
  if (e === "xmlns:xlink")
    return r !== x && n(`Artwork's xmlns:xlink must be ${x}.`), r;
  if (e === "id")
    return Z.test(r) || n(`Artwork id "${r.slice(0, 40)}" must start with a letter or _ and use only letters, digits, _, . and -.`), r;
  if (e === "href" || e === "xlink:href")
    return q.test(r) || n(`Artwork may link only to its own parts (#id); ${e} on <${t}> points elsewhere.`), r;
  const o = X[e];
  if (o) {
    const i = r.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    (!i.length || i.some((l) => !Number.isFinite(l) || l < o[0] || l > o[1])) && n(`Artwork's ${e} on <${t}> must be from ${o[0]} to ${o[1]}.`);
  }
  if (H.test(r) && n(`Artwork's ${e} on <${t}> holds a script, data or import address, which is not allowed.`), /url\s*\(/i.test(r)) {
    for (const i of r.matchAll(N)) {
      const l = i[1].replace(/^['"]|['"]$/g, "");
      V.test(l) || n(`Artwork may use url() only for its own parts, as url(#id); ${e} on <${t}> points elsewhere.`);
    }
    (r.match(/url\s*\(/gi) || []).length !== (r.match(N) || []).length && n(`Artwork's ${e} on <${t}> has an unfinished url().`);
  }
  return r;
}
function y(t) {
  const e = t.attrs.map(([s, o]) => ` ${s}="${J(o)}"`).join("");
  if (!t.children.length) return `<${t.name}${e}/>`;
  const r = t.children.map((s) => "text" in s ? Q(s.text) : y(s)).join("");
  return `<${t.name}${e}>${r}</${t.name}>`;
}
const B = (t, e) => t.attrs.find(([r]) => r === e)?.[1];
function et(t) {
  const e = B(t, "viewBox");
  if (e !== void 0) {
    const i = e.trim().split(/[\s,]+/).map(Number);
    return i.length !== 4 || !i.every(Number.isFinite) || i[2] <= 0 || i[3] <= 0 ? n(`Artwork's viewBox "${e.slice(0, 60)}" must be four numbers with a positive width and height.`) : i;
  }
  const r = (i) => {
    const l = B(t, i), c = l !== void 0 ? /^\s*(\d+(?:\.\d+)?)\s*(px)?\s*$/.exec(l) : null;
    return c ? Number(c[1]) : NaN;
  }, s = r("width"), o = r("height");
  return Number.isFinite(s) && Number.isFinite(o) && s > 0 && o > 0 ? [0, 0, s, o] : n("Artwork needs a viewBox (or a width and height in plain numbers) so it can be fitted to its note.");
}
function U(t, e = /* @__PURE__ */ new Set()) {
  for (const [r, s] of t.attrs) r in $ && e.add(s);
  for (const r of t.children) "text" in r || U(r, e);
  return e;
}
function W(t) {
  return t.attrs.some(([e]) => e === "xlink:href") || t.children.some((e) => !("text" in e) && W(e));
}
function rt(t) {
  try {
    return I(t);
  } catch (e) {
    if (e instanceof b) return null;
    throw e;
  }
}
function st(t) {
  if (typeof t != "string" || !t.trim()) return { ok: !1, message: "Artwork must be SVG markup: one <svg> element." };
  if (t.length > S) return { ok: !1, message: `Artwork is longer than ${S} characters.` };
  try {
    const e = I(t.replace(/^﻿/, "")), r = et(e), s = U(e);
    s.size > u.maxTokens && n(`Artwork uses ${s.size} token names; at most ${u.maxTokens} are allowed.`);
    const o = e.attrs.filter(([l]) => l !== "xmlns" && l !== "xmlns:xlink");
    e.attrs = [["xmlns", A], ...W(e) ? [["xmlns:xlink", x]] : [], ...o];
    const i = y(e);
    return i.length > u.maxChars && n(`Artwork is ${i.length} characters once cleaned; at most ${u.maxChars} are allowed.`), { ok: !0, svg: i, viewBox: r };
  } catch (e) {
    if (e instanceof b) return { ok: !1, message: e.message };
    throw e;
  }
}
const F = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i;
function v(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return !1;
  const e = t;
  if (!D.includes(e.fit) || !M.includes(e.align) || !Array.isArray(e.viewBox) || e.viewBox.length !== 4 || !e.viewBox.every((s) => typeof s == "number" && Number.isFinite(s)) || e.viewBox[2] <= 0 || e.viewBox[3] <= 0 || !e.tokens || typeof e.tokens != "object" || Array.isArray(e.tokens)) return !1;
  const r = Object.entries(e.tokens);
  return r.length > u.maxTokens ? !1 : r.every(([s, o]) => u.tokenName.test(s) && typeof o == "string" && F.test(o.trim()));
}
function nt(t) {
  return t.fit === "none" ? "none" : `${t.align} ${t.fit}`;
}
const ot = (t) => String(t).replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64) || "note", it = {
  "data-sb-token-fill": "fill",
  "data-sb-token-stroke": "stroke",
  "data-sb-token-stop": "stop-color"
};
function at(t, e, r) {
  const s = t.attrs.findIndex(([o]) => o === e);
  s === -1 ? t.attrs.push([e, r]) : t.attrs[s] = [e, r];
}
const ct = /* @__PURE__ */ new Set(["linearGradient", "radialGradient", "clipPath", "mask", "pattern", "filter", "title", "desc"]);
function z(t) {
  for (const e of t.children)
    "text" in e || (e.name === "defs" && (e.name = "g", e.children = e.children.filter((r) => !("text" in r) && ct.has(r.name))), z(e));
}
function lt(t, e, r, s = "") {
  const o = rt(t);
  if (!o || !v(r)) return null;
  const i = `sbart-${s ? `${s}-` : ""}${ot(e)}-`, l = (w) => w.replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g, (a, d, f) => `url(#${i}${f})`), c = (w) => {
    w.attrs = w.attrs.map(([a, d]) => a === "id" ? [a, i + d] : a === "href" || a === "xlink:href" ? [a, d.startsWith("#") ? `#${i}${d.slice(1)}` : d] : [a, d.includes("url(") ? l(d) : d]);
    for (const [a, d] of Object.entries(it)) {
      const f = w.attrs.find(([g]) => g === a)?.[1], m = f ? r.tokens[f] : void 0;
      typeof m == "string" && F.test(m.trim()) && at(w, d, m.trim());
    }
    for (const a of w.children) "text" in a || c(a);
  };
  return c(o), z(o), o.attrs = o.attrs.filter(([w]) => !["x", "y", "width", "height", "viewBox", "preserveAspectRatio"].includes(w)), o.attrs.push(
    ["x", "0"],
    ["y", "0"],
    ["width", "100%"],
    ["height", "100%"],
    ["viewBox", r.viewBox.join(" ")],
    ["preserveAspectRatio", nt(r)]
  ), y(o);
}
function ft(t) {
  const e = t?.options?.artwork, r = t?.options?.svgContent;
  if (!t?.svgGroup || typeof r != "string" || !v(e)) return !1;
  const s = lt(r, t.id, e, j(t.svgGroup));
  if (!s) return !1;
  const o = t.options.width || 100, i = t.options.height || 100, l = t.backgroundRect?.x?.() ?? 0, c = t.backgroundRect?.y?.() ?? 0, w = t.nestedSvg, a = t.svgGroup.nested().size(o, i).move(l, c);
  return a.attr("data-sb-artwork", ""), a.svg(s), w?.node?.parentNode && (w.node.parentNode.insertBefore(a.node, w.node), w.remove()), t.nestedSvg = a, !0;
}
function kt(t, e) {
  const r = typeof e.svgContent == "string" ? st(e.svgContent) : null;
  if (!r?.ok || !v(e.artwork)) {
    console.warn("[slatebox] ignored an artwork change that is not acceptable artwork");
    return;
  }
  if (t.options.svgContent = r.svg, t.options.artwork = { ...e.artwork, tokens: { ...e.artwork.tokens }, viewBox: [...e.artwork.viewBox] }, !t.nestedSvg) {
    try {
      t.textElement?.remove?.();
    } catch {
    }
    t.textElement = void 0, t.options.backgroundColor = "none", t.options.borderWidth = 0;
    const s = t.contentPath ?? t.backgroundRect;
    s?.fill?.("none"), s?.stroke?.({ width: 0 });
  }
  ft(t);
}
export {
  kt as applyArtworkData,
  lt as artworkMarkup,
  nt as aspectFor,
  ft as drawArtwork,
  v as isStoredArtwork
};
