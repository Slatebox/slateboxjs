import { A as d, f as O, h as M, i as D } from "./canvas-canvas-C8loFj8a.mjs";
const m = "http://www.w3.org/2000/svg", A = "http://www.w3.org/1999/xlink", j = new Set(O), F = /* @__PURE__ */ new Set(["title", "desc"]), G = /* @__PURE__ */ new Set([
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
]), x = {
  "data-sb-token-fill": null,
  "data-sb-token-stroke": null,
  "data-sb-token-stop": "stop"
}, P = /^#[A-Za-z_][\w.-]{0,127}$/, E = /url\(\s*([^)]*?)\s*\)/gi, K = /^#[A-Za-z_][\w.-]{0,127}$/, X = /^[A-Za-z_][\w.-]{0,127}$/, q = /(javascript|vbscript)\s*:|data\s*:|expression\s*\(|@import|<!|<\?/i, V = /^[A-Za-z_][\w:.-]*$/, _ = /([^\s=/>]+)\s*=\s*("([^"]*)"|'([^']*)')/y, R = 64, N = d.maxChars * 2;
class $ extends Error {
}
const n = (t) => {
  throw new $(t);
}, S = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function C(t, e) {
  return t.replace(/&([^;\s&]{1,12});|&/g, (r, s) => {
    if (!s) return n(`Artwork has a bare "&" in ${e}; write it as &amp;.`);
    if (S[s] !== void 0) return S[s];
    const i = /^#(x[0-9a-f]{1,6}|[0-9]{1,7})$/i.exec(s);
    if (i) {
      const a = i[1][0].toLowerCase() === "x" ? parseInt(i[1].slice(1), 16) : parseInt(i[1], 10);
      if (a > 0 && a <= 1114111 && !(a >= 55296 && a <= 57343)) return String.fromCodePoint(a);
    }
    return n(`Artwork uses the entity ${r} in ${e}, which is not allowed.`);
  });
}
const Z = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), H = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function B(t) {
  let e = 0;
  const r = [], s = [];
  let i = 0;
  const a = t.length;
  for (; e < a; ) {
    const c = t.indexOf("<", e), f = c === -1 ? a : c;
    if (f > e) {
      const l = t.slice(e, f), k = s[s.length - 1];
      l.trim() && (k || n("Artwork must be one <svg> element, with nothing before or after it."), F.has(k.name) || n(`Artwork has words inside <${k.name}>; only <title> and <desc> may hold words.`), k.children.push({ text: C(l, `<${k.name}>`) })), e = f;
    }
    if (c === -1) break;
    if (t.startsWith("<!--", c)) {
      const l = t.indexOf("-->", c + 4);
      l === -1 && n("Artwork has a comment that never ends."), e = l + 3;
      continue;
    }
    if (t.startsWith("<?xml", c) && !s.length && !r.length) {
      const l = t.indexOf("?>", c);
      l === -1 && n("Artwork has an XML declaration that never ends."), e = l + 2;
      continue;
    }
    if (t.startsWith("<!", c) || t.startsWith("<?", c)) {
      const l = t.startsWith("<![CDATA[", c) ? "a CDATA section" : t.startsWith("<!DOCTYPE", c) || t.startsWith("<!doctype", c) ? "a doctype" : "a processing instruction";
      n(`Artwork may not contain ${l}.`);
    }
    if (t[c + 1] === "/") {
      const l = t.indexOf(">", c);
      l === -1 && n("Artwork has a closing tag that never ends.");
      const k = t.slice(c + 2, l).trim(), p = s.pop();
      (!p || p.name !== k) && n(`Artwork closes </${k}> where ${p ? `</${p.name}>` : "nothing"} was expected.`), e = l + 1;
      continue;
    }
    let o = c + 1;
    const h = /^[^\s/>]+/.exec(t.slice(o, o + 200));
    h || n("Artwork has a tag without a name.");
    const w = h[0];
    o += w.length, V.test(w) || n(`Artwork has a tag with an unreadable name: <${w.slice(0, 40)}>.`), j.has(w) || n(`Artwork may not contain <${w}>. Allowed: ${O.join(", ")}.`), s.length === 0 && r.length > 0 && n("Artwork must be one <svg> element, with nothing before or after it."), s.length === 0 && w !== "svg" && n(`Artwork must start with <svg>, not <${w}>.`), s.length >= R && n(`Artwork nests deeper than ${R} levels.`), i += 1, i > d.maxElements && n(`Artwork has more than ${d.maxElements} elements.`);
    const u = { name: w, attrs: [], children: [] }, g = /* @__PURE__ */ new Set();
    let v = !1;
    for (; ; ) {
      for (; o < a && /\s/.test(t[o]); ) o++;
      if (o >= a && n(`Artwork has a <${w}> tag that never ends.`), t[o] === ">") {
        o++;
        break;
      }
      if (t[o] === "/" && t[o + 1] === ">") {
        o += 2, v = !0;
        break;
      }
      _.lastIndex = o;
      const l = _.exec(t);
      l || n(`Artwork has an attribute on <${w}> without a quoted value.`);
      const k = l[1], p = l[3] ?? l[4] ?? "";
      o += l[0].length, g.has(k) && n(`Artwork gives <${w}> the attribute ${k} twice.`), g.add(k), u.attrs.push([k, Y(w, k, C(p, `${k} on <${w}>`))]);
    }
    const T = s[s.length - 1];
    T ? T.children.push(u) : r.push(u), v || s.push(u), e = o;
  }
  return s.length && n(`Artwork never closes <${s[s.length - 1].name}>.`), r.length !== 1 && n("Artwork must be one <svg> element."), r[0];
}
function Y(t, e, r) {
  const s = e.toLowerCase();
  if (s.startsWith("on") && n(`Artwork may not carry event attributes (${e} on <${t}>).`), (s === "style" || s === "class") && n(`Artwork may not use ${s} attributes (on <${t}>); use presentation attributes such as fill and stroke.`), e in x) {
    const i = x[e];
    return i && t !== i && n(`${e} goes on <${i}> only (found on <${t}>).`), d.tokenName.test(r) || n(`Artwork token name "${r.slice(0, 40)}" must be 1 to 24 of a-z, 0-9 and -, starting with a letter.`), r;
  }
  if (G.has(e) || n(`Artwork may not use the attribute ${e} (on <${t}>).`), e === "xmlns")
    return r !== m && n(`Artwork's xmlns must be ${m}.`), r;
  if (e === "xmlns:xlink")
    return r !== A && n(`Artwork's xmlns:xlink must be ${A}.`), r;
  if (e === "id")
    return X.test(r) || n(`Artwork id "${r.slice(0, 40)}" must start with a letter or _ and use only letters, digits, _, . and -.`), r;
  if (e === "href" || e === "xlink:href")
    return P.test(r) || n(`Artwork may link only to its own parts (#id); ${e} on <${t}> points elsewhere.`), r;
  if (q.test(r) && n(`Artwork's ${e} on <${t}> holds a script, data or import address, which is not allowed.`), /url\s*\(/i.test(r)) {
    for (const i of r.matchAll(E)) {
      const a = i[1].replace(/^['"]|['"]$/g, "");
      K.test(a) || n(`Artwork may use url() only for its own parts, as url(#id); ${e} on <${t}> points elsewhere.`);
    }
    (r.match(/url\s*\(/gi) || []).length !== (r.match(E) || []).length && n(`Artwork's ${e} on <${t}> has an unfinished url().`);
  }
  return r;
}
function y(t) {
  const e = t.attrs.map(([s, i]) => ` ${s}="${Z(i)}"`).join("");
  if (!t.children.length) return `<${t.name}${e}/>`;
  const r = t.children.map((s) => "text" in s ? H(s.text) : y(s)).join("");
  return `<${t.name}${e}>${r}</${t.name}>`;
}
const L = (t, e) => t.attrs.find(([r]) => r === e)?.[1];
function J(t) {
  const e = L(t, "viewBox");
  if (e !== void 0) {
    const a = e.trim().split(/[\s,]+/).map(Number);
    return a.length !== 4 || !a.every(Number.isFinite) || a[2] <= 0 || a[3] <= 0 ? n(`Artwork's viewBox "${e.slice(0, 60)}" must be four numbers with a positive width and height.`) : a;
  }
  const r = (a) => {
    const c = L(t, a), f = c !== void 0 ? /^\s*(\d+(?:\.\d+)?)\s*(px)?\s*$/.exec(c) : null;
    return f ? Number(f[1]) : NaN;
  }, s = r("width"), i = r("height");
  return Number.isFinite(s) && Number.isFinite(i) && s > 0 && i > 0 ? [0, 0, s, i] : n("Artwork needs a viewBox (or a width and height in plain numbers) so it can be fitted to its note.");
}
function I(t, e = /* @__PURE__ */ new Set()) {
  for (const [r, s] of t.attrs) r in x && e.add(s);
  for (const r of t.children) "text" in r || I(r, e);
  return e;
}
function U(t) {
  return t.attrs.some(([e]) => e === "xlink:href") || t.children.some((e) => !("text" in e) && U(e));
}
function Q(t) {
  try {
    return B(t);
  } catch (e) {
    if (e instanceof $) return null;
    throw e;
  }
}
function tt(t) {
  if (typeof t != "string" || !t.trim()) return { ok: !1, message: "Artwork must be SVG markup: one <svg> element." };
  if (t.length > N) return { ok: !1, message: `Artwork is longer than ${N} characters.` };
  try {
    const e = B(t.replace(/^﻿/, "")), r = J(e), s = I(e);
    s.size > d.maxTokens && n(`Artwork uses ${s.size} token names; at most ${d.maxTokens} are allowed.`);
    const i = e.attrs.filter(([c]) => c !== "xmlns" && c !== "xmlns:xlink");
    e.attrs = [["xmlns", m], ...U(e) ? [["xmlns:xlink", A]] : [], ...i];
    const a = y(e);
    return a.length > d.maxChars && n(`Artwork is ${a.length} characters once cleaned; at most ${d.maxChars} are allowed.`), { ok: !0, svg: a, viewBox: r };
  } catch (e) {
    if (e instanceof $) return { ok: !1, message: e.message };
    throw e;
  }
}
const W = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i;
function b(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return !1;
  const e = t;
  if (!M.includes(e.fit) || !D.includes(e.align) || !Array.isArray(e.viewBox) || e.viewBox.length !== 4 || !e.viewBox.every((s) => typeof s == "number" && Number.isFinite(s)) || e.viewBox[2] <= 0 || e.viewBox[3] <= 0 || !e.tokens || typeof e.tokens != "object" || Array.isArray(e.tokens)) return !1;
  const r = Object.entries(e.tokens);
  return r.length > d.maxTokens ? !1 : r.every(([s, i]) => d.tokenName.test(s) && typeof i == "string" && W.test(i.trim()));
}
function et(t) {
  return t.fit === "none" ? "none" : `${t.align} ${t.fit}`;
}
const rt = (t) => String(t).replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64) || "note", st = {
  "data-sb-token-fill": "fill",
  "data-sb-token-stroke": "stroke",
  "data-sb-token-stop": "stop-color"
};
function nt(t, e, r) {
  const s = t.attrs.findIndex(([i]) => i === e);
  s === -1 ? t.attrs.push([e, r]) : t.attrs[s] = [e, r];
}
const ot = /* @__PURE__ */ new Set(["linearGradient", "radialGradient", "clipPath", "mask", "pattern", "filter", "title", "desc"]);
function z(t) {
  for (const e of t.children)
    "text" in e || (e.name === "defs" && (e.name = "g", e.children = e.children.filter((r) => !("text" in r) && ot.has(r.name))), z(e));
}
function it(t, e, r) {
  const s = Q(t);
  if (!s || !b(r)) return null;
  const i = `sbart-${rt(e)}-`, a = (f) => f.replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g, (o, h, w) => `url(#${i}${w})`), c = (f) => {
    f.attrs = f.attrs.map(([o, h]) => o === "id" ? [o, i + h] : o === "href" || o === "xlink:href" ? [o, h.startsWith("#") ? `#${i}${h.slice(1)}` : h] : [o, h.includes("url(") ? a(h) : h]);
    for (const [o, h] of Object.entries(st)) {
      const w = f.attrs.find(([g]) => g === o)?.[1], u = w ? r.tokens[w] : void 0;
      typeof u == "string" && W.test(u.trim()) && nt(f, h, u.trim());
    }
    for (const o of f.children) "text" in o || c(o);
  };
  return c(s), z(s), s.attrs = s.attrs.filter(([f]) => !["x", "y", "width", "height", "viewBox", "preserveAspectRatio"].includes(f)), s.attrs.push(
    ["x", "0"],
    ["y", "0"],
    ["width", "100%"],
    ["height", "100%"],
    ["viewBox", r.viewBox.join(" ")],
    ["preserveAspectRatio", et(r)]
  ), y(s);
}
function at(t) {
  const e = t?.options?.artwork, r = t?.options?.svgContent;
  if (!t?.svgGroup || typeof r != "string" || !b(e)) return !1;
  const s = it(r, t.id, e);
  if (!s) return !1;
  const i = t.options.width || 100, a = t.options.height || 100, c = t.backgroundRect?.x?.() ?? 0, f = t.backgroundRect?.y?.() ?? 0, o = t.nestedSvg, h = t.svgGroup.nested().size(i, a).move(c, f);
  return h.attr("data-sb-artwork", ""), h.svg(s), o?.node?.parentNode && (o.node.parentNode.insertBefore(h.node, o.node), o.remove()), t.nestedSvg = h, !0;
}
function lt(t, e) {
  const r = typeof e.svgContent == "string" ? tt(e.svgContent) : null;
  if (!r?.ok || !b(e.artwork)) {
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
  at(t);
}
export {
  lt as applyArtworkData,
  it as artworkMarkup,
  et as aspectFor,
  at as drawArtwork,
  b as isStoredArtwork
};
