import { A as d, a as L, b as D, c as M } from "./canvas-infographic-CQP6Vgn2.mjs";
const g = "http://www.w3.org/2000/svg", A = "http://www.w3.org/1999/xlink", j = new Set(L), G = /* @__PURE__ */ new Set(["title", "desc"]), P = /* @__PURE__ */ new Set([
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
]), K = {
  stdDeviation: [0, 50],
  numOctaves: [0, 4],
  baseFrequency: [0, 1]
}, x = {
  "data-sb-token-fill": null,
  "data-sb-token-stroke": null,
  "data-sb-token-stop": "stop"
}, X = /^#[A-Za-z_][\w.-]{0,127}$/, N = /url\(\s*([^)]*?)\s*\)/gi, q = /^#[A-Za-z_][\w.-]{0,127}$/, V = /^[A-Za-z_][\w.-]{0,127}$/, Z = /(javascript|vbscript)\s*:|data\s*:|expression\s*\(|@import|<!|<\?/i, H = /^[A-Za-z_][\w:.-]*$/, _ = /([^\s=/>]+)\s*=\s*("([^"]*)"|'([^']*)')/y, R = 64, S = d.maxChars * 2;
class $ extends Error {
}
const n = (t) => {
  throw new $(t);
}, C = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function O(t, e) {
  return t.replace(/&([^;\s&]{1,12});|&/g, (r, s) => {
    if (!s) return n(`Artwork has a bare "&" in ${e}; write it as &amp;.`);
    if (C[s] !== void 0) return C[s];
    const i = /^#(x[0-9a-f]{1,6}|[0-9]{1,7})$/i.exec(s);
    if (i) {
      const o = i[1][0].toLowerCase() === "x" ? parseInt(i[1].slice(1), 16) : parseInt(i[1], 10);
      if (o > 0 && o <= 1114111 && !(o >= 55296 && o <= 57343)) return String.fromCodePoint(o);
    }
    return n(`Artwork uses the entity ${r} in ${e}, which is not allowed.`);
  });
}
const Y = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), J = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function I(t) {
  let e = 0;
  const r = [], s = [];
  let i = 0, o = 0;
  const l = t.length;
  for (; e < l; ) {
    const a = t.indexOf("<", e), f = a === -1 ? l : a;
    if (f > e) {
      const h = t.slice(e, f), k = s[s.length - 1];
      h.trim() && (k || n("Artwork must be one <svg> element, with nothing before or after it."), G.has(k.name) || n(`Artwork has words inside <${k.name}>; only <title> and <desc> may hold words.`), k.children.push({ text: O(h, `<${k.name}>`) })), e = f;
    }
    if (a === -1) break;
    if (t.startsWith("<!--", a)) {
      const h = t.indexOf("-->", a + 4);
      h === -1 && n("Artwork has a comment that never ends."), e = h + 3;
      continue;
    }
    if (t.startsWith("<?xml", a) && !s.length && !r.length) {
      const h = t.indexOf("?>", a);
      h === -1 && n("Artwork has an XML declaration that never ends."), e = h + 2;
      continue;
    }
    if (t.startsWith("<!", a) || t.startsWith("<?", a)) {
      const h = t.startsWith("<![CDATA[", a) ? "a CDATA section" : t.startsWith("<!DOCTYPE", a) || t.startsWith("<!doctype", a) ? "a doctype" : "a processing instruction";
      n(`Artwork may not contain ${h}.`);
    }
    if (t[a + 1] === "/") {
      const h = t.indexOf(">", a);
      h === -1 && n("Artwork has a closing tag that never ends.");
      const k = t.slice(a + 2, h).trim(), p = s.pop();
      (!p || p.name !== k) && n(`Artwork closes </${k}> where ${p ? `</${p.name}>` : "nothing"} was expected.`), e = h + 1;
      continue;
    }
    let c = a + 1;
    const u = /^[^\s/>]+/.exec(t.slice(c, c + 200));
    u || n("Artwork has a tag without a name.");
    const w = u[0];
    c += w.length, H.test(w) || n(`Artwork has a tag with an unreadable name: <${w.slice(0, 40)}>.`), j.has(w) || n(`Artwork may not contain <${w}>. Allowed: ${L.join(", ")}.`), s.length === 0 && r.length > 0 && n("Artwork must be one <svg> element, with nothing before or after it."), s.length === 0 && w !== "svg" && n(`Artwork must start with <svg>, not <${w}>.`), s.length >= R && n(`Artwork nests deeper than ${R} levels.`), i += 1, i > d.maxElements && n(`Artwork has more than ${d.maxElements} elements.`), (w.startsWith("fe") || w === "filter") && (o += 1, o > d.maxFilterElements && n(`Artwork has more than ${d.maxFilterElements} filter elements.`));
    const m = { name: w, attrs: [], children: [] }, v = /* @__PURE__ */ new Set();
    let T = !1;
    for (; ; ) {
      for (; c < l && /\s/.test(t[c]); ) c++;
      if (c >= l && n(`Artwork has a <${w}> tag that never ends.`), t[c] === ">") {
        c++;
        break;
      }
      if (t[c] === "/" && t[c + 1] === ">") {
        c += 2, T = !0;
        break;
      }
      _.lastIndex = c;
      const h = _.exec(t);
      h || n(`Artwork has an attribute on <${w}> without a quoted value.`);
      const k = h[1], p = h[3] ?? h[4] ?? "";
      c += h[0].length, v.has(k) && n(`Artwork gives <${w}> the attribute ${k} twice.`), v.add(k), m.attrs.push([k, Q(w, k, O(p, `${k} on <${w}>`))]);
    }
    const E = s[s.length - 1];
    E ? E.children.push(m) : r.push(m), T || s.push(m), e = c;
  }
  return s.length && n(`Artwork never closes <${s[s.length - 1].name}>.`), r.length !== 1 && n("Artwork must be one <svg> element."), r[0];
}
function Q(t, e, r) {
  const s = e.toLowerCase();
  if (s.startsWith("on") && n(`Artwork may not carry event attributes (${e} on <${t}>).`), (s === "style" || s === "class") && n(`Artwork may not use ${s} attributes (on <${t}>); use presentation attributes such as fill and stroke.`), e in x) {
    const o = x[e];
    return o && t !== o && n(`${e} goes on <${o}> only (found on <${t}>).`), d.tokenName.test(r) || n(`Artwork token name "${r.slice(0, 40)}" must be 1 to 24 of a-z, 0-9 and -, starting with a letter.`), r;
  }
  if (P.has(e) || n(`Artwork may not use the attribute ${e} (on <${t}>).`), e === "xmlns")
    return r !== g && n(`Artwork's xmlns must be ${g}.`), r;
  if (e === "xmlns:xlink")
    return r !== A && n(`Artwork's xmlns:xlink must be ${A}.`), r;
  if (e === "id")
    return V.test(r) || n(`Artwork id "${r.slice(0, 40)}" must start with a letter or _ and use only letters, digits, _, . and -.`), r;
  if (e === "href" || e === "xlink:href")
    return X.test(r) || n(`Artwork may link only to its own parts (#id); ${e} on <${t}> points elsewhere.`), r;
  const i = K[e];
  if (i) {
    const o = r.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    (!o.length || o.some((l) => !Number.isFinite(l) || l < i[0] || l > i[1])) && n(`Artwork's ${e} on <${t}> must be from ${i[0]} to ${i[1]}.`);
  }
  if (Z.test(r) && n(`Artwork's ${e} on <${t}> holds a script, data or import address, which is not allowed.`), /url\s*\(/i.test(r)) {
    for (const o of r.matchAll(N)) {
      const l = o[1].replace(/^['"]|['"]$/g, "");
      q.test(l) || n(`Artwork may use url() only for its own parts, as url(#id); ${e} on <${t}> points elsewhere.`);
    }
    (r.match(/url\s*\(/gi) || []).length !== (r.match(N) || []).length && n(`Artwork's ${e} on <${t}> has an unfinished url().`);
  }
  return r;
}
function b(t) {
  const e = t.attrs.map(([s, i]) => ` ${s}="${Y(i)}"`).join("");
  if (!t.children.length) return `<${t.name}${e}/>`;
  const r = t.children.map((s) => "text" in s ? J(s.text) : b(s)).join("");
  return `<${t.name}${e}>${r}</${t.name}>`;
}
const B = (t, e) => t.attrs.find(([r]) => r === e)?.[1];
function tt(t) {
  const e = B(t, "viewBox");
  if (e !== void 0) {
    const o = e.trim().split(/[\s,]+/).map(Number);
    return o.length !== 4 || !o.every(Number.isFinite) || o[2] <= 0 || o[3] <= 0 ? n(`Artwork's viewBox "${e.slice(0, 60)}" must be four numbers with a positive width and height.`) : o;
  }
  const r = (o) => {
    const l = B(t, o), a = l !== void 0 ? /^\s*(\d+(?:\.\d+)?)\s*(px)?\s*$/.exec(l) : null;
    return a ? Number(a[1]) : NaN;
  }, s = r("width"), i = r("height");
  return Number.isFinite(s) && Number.isFinite(i) && s > 0 && i > 0 ? [0, 0, s, i] : n("Artwork needs a viewBox (or a width and height in plain numbers) so it can be fitted to its note.");
}
function U(t, e = /* @__PURE__ */ new Set()) {
  for (const [r, s] of t.attrs) r in x && e.add(s);
  for (const r of t.children) "text" in r || U(r, e);
  return e;
}
function W(t) {
  return t.attrs.some(([e]) => e === "xlink:href") || t.children.some((e) => !("text" in e) && W(e));
}
function et(t) {
  try {
    return I(t);
  } catch (e) {
    if (e instanceof $) return null;
    throw e;
  }
}
function rt(t) {
  if (typeof t != "string" || !t.trim()) return { ok: !1, message: "Artwork must be SVG markup: one <svg> element." };
  if (t.length > S) return { ok: !1, message: `Artwork is longer than ${S} characters.` };
  try {
    const e = I(t.replace(/^﻿/, "")), r = tt(e), s = U(e);
    s.size > d.maxTokens && n(`Artwork uses ${s.size} token names; at most ${d.maxTokens} are allowed.`);
    const i = e.attrs.filter(([l]) => l !== "xmlns" && l !== "xmlns:xlink");
    e.attrs = [["xmlns", g], ...W(e) ? [["xmlns:xlink", A]] : [], ...i];
    const o = b(e);
    return o.length > d.maxChars && n(`Artwork is ${o.length} characters once cleaned; at most ${d.maxChars} are allowed.`), { ok: !0, svg: o, viewBox: r };
  } catch (e) {
    if (e instanceof $) return { ok: !1, message: e.message };
    throw e;
  }
}
const F = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i;
function y(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return !1;
  const e = t;
  if (!D.includes(e.fit) || !M.includes(e.align) || !Array.isArray(e.viewBox) || e.viewBox.length !== 4 || !e.viewBox.every((s) => typeof s == "number" && Number.isFinite(s)) || e.viewBox[2] <= 0 || e.viewBox[3] <= 0 || !e.tokens || typeof e.tokens != "object" || Array.isArray(e.tokens)) return !1;
  const r = Object.entries(e.tokens);
  return r.length > d.maxTokens ? !1 : r.every(([s, i]) => d.tokenName.test(s) && typeof i == "string" && F.test(i.trim()));
}
function st(t) {
  return t.fit === "none" ? "none" : `${t.align} ${t.fit}`;
}
const nt = (t) => String(t).replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 64) || "note", ot = {
  "data-sb-token-fill": "fill",
  "data-sb-token-stroke": "stroke",
  "data-sb-token-stop": "stop-color"
};
function it(t, e, r) {
  const s = t.attrs.findIndex(([i]) => i === e);
  s === -1 ? t.attrs.push([e, r]) : t.attrs[s] = [e, r];
}
const at = /* @__PURE__ */ new Set(["linearGradient", "radialGradient", "clipPath", "mask", "pattern", "filter", "title", "desc"]);
function z(t) {
  for (const e of t.children)
    "text" in e || (e.name === "defs" && (e.name = "g", e.children = e.children.filter((r) => !("text" in r) && at.has(r.name))), z(e));
}
function ct(t, e, r) {
  const s = et(t);
  if (!s || !y(r)) return null;
  const i = `sbart-${nt(e)}-`, o = (a) => a.replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g, (f, c, u) => `url(#${i}${u})`), l = (a) => {
    a.attrs = a.attrs.map(([f, c]) => f === "id" ? [f, i + c] : f === "href" || f === "xlink:href" ? [f, c.startsWith("#") ? `#${i}${c.slice(1)}` : c] : [f, c.includes("url(") ? o(c) : c]);
    for (const [f, c] of Object.entries(ot)) {
      const u = a.attrs.find(([m]) => m === f)?.[1], w = u ? r.tokens[u] : void 0;
      typeof w == "string" && F.test(w.trim()) && it(a, c, w.trim());
    }
    for (const f of a.children) "text" in f || l(f);
  };
  return l(s), z(s), s.attrs = s.attrs.filter(([a]) => !["x", "y", "width", "height", "viewBox", "preserveAspectRatio"].includes(a)), s.attrs.push(
    ["x", "0"],
    ["y", "0"],
    ["width", "100%"],
    ["height", "100%"],
    ["viewBox", r.viewBox.join(" ")],
    ["preserveAspectRatio", st(r)]
  ), b(s);
}
function lt(t) {
  const e = t?.options?.artwork, r = t?.options?.svgContent;
  if (!t?.svgGroup || typeof r != "string" || !y(e)) return !1;
  const s = ct(r, t.id, e);
  if (!s) return !1;
  const i = t.options.width || 100, o = t.options.height || 100, l = t.backgroundRect?.x?.() ?? 0, a = t.backgroundRect?.y?.() ?? 0, f = t.nestedSvg, c = t.svgGroup.nested().size(i, o).move(l, a);
  return c.attr("data-sb-artwork", ""), c.svg(s), f?.node?.parentNode && (f.node.parentNode.insertBefore(c.node, f.node), f.remove()), t.nestedSvg = c, !0;
}
function ht(t, e) {
  const r = typeof e.svgContent == "string" ? rt(e.svgContent) : null;
  if (!r?.ok || !y(e.artwork)) {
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
  lt(t);
}
export {
  ht as applyArtworkData,
  ct as artworkMarkup,
  st as aspectFor,
  lt as drawArtwork,
  y as isStoredArtwork
};
