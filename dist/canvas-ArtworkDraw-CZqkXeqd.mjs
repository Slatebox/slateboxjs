import { A as u, a as C, b as j, c as F } from "./canvas-infographic-rIyWOoJ4.mjs";
import { w as G, m as P } from "./canvas-canvas-BpXd98uV.mjs";
const O = "http://www.w3.org/2000/svg", I = "http://www.w3.org/1999/xlink", K = new Set(C), X = /* @__PURE__ */ new Set(["title", "desc"]), q = /* @__PURE__ */ new Set([
"id",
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
"xmlns",
"xmlns:xlink",
"version"
]), V = {
stdDeviation: [0, 50],
numOctaves: [0, 4],
baseFrequency: [0, 1]
}, x = {
"data-sb-token-fill": null,
"data-sb-token-stroke": null,
"data-sb-token-stop": "stop"
}, E = /^[A-Za-z_][\w.-]{0,127}$/, H = /^[\w \t\r\n#%,.+)/-]*$/, S = /([^\s=/>]+)\s*=\s*("([^"]*)"|'([^']*)')/y, N = 64, R = u.maxChars * 2;
class $ extends Error {
}
const o = (t) => {
throw new $(t);
}, _ = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function B(t, e) {
return t.replace(/&([^;\s&]{1,12});/g, (r, s) => {
if (_[s] !== void 0) return _[s];
const n = /^#(x[0-9a-f]{1,6}|\d{1,7})$/i.test(s) ? Number(s.slice(1).replace(/x/i, "0x")) : 0;
return n > 0 && n <= 1114111 && !(n >= 55296 && n <= 57343) ? String.fromCodePoint(n) : o(`Artwork uses the entity ${r} in ${e}, which is not allowed.`);
});
}
const U = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), Z = (t) => U(t).replace(/"/g, "&quot;");
function L(t) {
let e = 0;
const r = [], s = [];
let n = 0, a = 0;
const l = t.length;
for (; e < l; ) {
const c = t.indexOf("<", e), h = c === -1 ? l : c;
if (h > e) {
const f = t.slice(e, h), k = s[s.length - 1];
f.trim() && (k || o("Artwork must be one <svg> element, with nothing before or after it."), X.has(k.name) || o(`Artwork has words inside <${k.name}>; only <title> and <desc> may hold words.`), k.children.push({ text: B(f, `<${k.name}>`) })), e = h;
}
if (c === -1) break;
if (t.startsWith("<!--", c)) {
const f = t.indexOf("-->", c + 4);
f === -1 && o("Artwork has a comment that never ends."), e = f + 3;
continue;
}
if (t.startsWith("<?xml", c) && !s.length && !r.length) {
const f = t.indexOf("?>", c);
f === -1 && o("Artwork has an XML declaration that never ends."), e = f + 2;
continue;
}
if (t.startsWith("<!", c) || t.startsWith("<?", c)) {
const f = t.startsWith("<![CDATA[", c) ? "a CDATA section" : /^<!doctype/i.test(t.slice(c, c + 9)) ? "a doctype" : "a processing instruction";
o(`Artwork may not contain ${f}.`);
}
if (t[c + 1] === "/") {
const f = t.indexOf(">", c);
f === -1 && o("Artwork has a closing tag that never ends.");
const k = t.slice(c + 2, f).trim(), g = s.pop();
(!g || g.name !== k) && o(`Artwork closes </${k}> where ${g ? `</${g.name}>` : "nothing"} was expected.`), e = f + 1;
continue;
}
let i = c + 1;
const d = /^[^\s/>]+/.exec(t.slice(i, i + 200));
d || o("Artwork has a tag without a name.");
const w = d[0];
i += w.length, K.has(w) || o(`Artwork may not contain <${w.slice(0, 40)}>. Allowed: ${C.join(", ")}.`), !s.length && r.length && o("Artwork must be one <svg> element, with nothing before or after it."), !s.length && w !== "svg" && o(`Artwork must start with <svg>, not <${w}>.`), s.length >= N && o(`Artwork nests deeper than ${N} levels.`), n += 1, n > u.maxElements && o(`Artwork has more than ${u.maxElements} elements.`), (w.startsWith("fe") || w === "filter") && (a += 1, a > u.maxFilterElements && o(`Artwork has more than ${u.maxFilterElements} filter elements.`));
const p = { name: w, attrs: [], children: [] }, m = /* @__PURE__ */ new Set();
let v = !1;
for (; ; ) {
for (; i < l && /\s/.test(t[i]); ) i++;
if (i >= l && o(`Artwork has a <${w}> tag that never ends.`), t[i] === ">") {
i++;
break;
}
if (t[i] === "/" && t[i + 1] === ">") {
i += 2, v = !0;
break;
}
S.lastIndex = i;
const f = S.exec(t);
f || o(`Artwork has an attribute on <${w}> without a quoted value.`);
const k = f[1], g = f[3] ?? f[4];
i += f[0].length, m.has(k) && o(`Artwork gives <${w}> the attribute ${k} twice.`), m.add(k), p.attrs.push([k, Y(w, k, B(g, `${k} on <${w}>`))]);
}
const T = s[s.length - 1];
T ? T.children.push(p) : r.push(p), v || s.push(p), e = i;
}
return s.length && o(`Artwork never closes <${s[s.length - 1].name}>.`), r.length || o("Artwork must be one <svg> element, with nothing before or after it."), r[0];
}
function Y(t, e, r) {
const s = e.toLowerCase();
if (s.startsWith("on") && o(`Artwork may not carry event attributes (${e} on <${t}>).`), (s === "style" || s === "class") && o(`Artwork may not use ${s} attributes (on <${t}>); use presentation attributes such as fill and stroke.`), e in x) {
const l = x[e];
return l && t !== l && o(`${e} goes on <${l}> only (found on <${t}>).`), u.tokenName.test(r) || o(`Artwork token name "${r.slice(0, 40)}" must be 1 to 24 of a-z, 0-9 and -, starting with a letter.`), r;
}
q.has(e) || o(`Artwork may not use the attribute ${e} (on <${t}>).`);
const n = e === "xmlns" ? O : e === "xmlns:xlink" && I;
if (n)
return r !== n && o(`Artwork's ${e} must be ${n}.`), r;
if (e === "id")
return E.test(r) || o(`Artwork id "${r.slice(0, 40)}" must start with a letter or _ and use only letters, digits, _, . and -.`), r;
if (e === "href" || e === "xlink:href")
return (r[0] !== "#" || !E.test(r.slice(1))) && o(`Artwork may link only to its own parts (#id); ${e} on <${t}> points elsewhere.`), r;
const a = V[e];
if (a) {
const l = r.trim().split(/[\s,]+/).filter(Boolean).map(Number);
(!l.length || !l.every((c) => c >= a[0] && c <= a[1])) && o(`Artwork's ${e} on <${t}> must be from ${a[0]} to ${a[1]}.`);
}
return (!H.test(G(r)) || r.length > 4e3 && !/^(d|points)$/.test(e)) && o(`Artwork's ${e} on <${t}> must be plain: url() only to its own parts, no script, data or import address.`), r.replace(/\b\s+\(/g, "(");
}
function y(t) {
const e = t.attrs.map(([s, n]) => ` ${s}="${Z(n)}"`).join("");
if (!t.children.length) return `<${t.name}${e}/>`;
const r = t.children.map((s) => "text" in s ? U(s.text) : y(s)).join("");
return `<${t.name}${e}>${r}</${t.name}>`;
}
const A = (t, e) => t.attrs.find(([r]) => r === e)?.[1];
function J(t) {
const e = A(t, "viewBox");
if (e !== void 0) {
const a = e.trim().split(/[\s,]+/).map(Number);
return a.length !== 4 || !a.every(Number.isFinite) || a[2] <= 0 || a[3] <= 0 ? o(`Artwork's viewBox "${e.slice(0, 60)}" must be four numbers with a positive width and height.`) : a;
}
const r = (a) => Number(/^\s*(\d+(?:\.\d+)?)\s*(?:px\s*)?$/.exec(A(t, a) ?? "")?.[1]), s = r("width"), n = r("height");
return s > 0 && n > 0 && s + n < 1 / 0 ? [0, 0, s, n] : o("Artwork needs a viewBox (or a width and height in plain numbers) so it can be fitted to its note.");
}
function W(t, e = /* @__PURE__ */ new Set()) {
for (const [r, s] of t.attrs) r in x && e.add(s);
for (const r of t.children) "text" in r || W(r, e);
return e;
}
function M(t) {
return A(t, "xlink:href") !== void 0 || t.children.some((e) => !("text" in e) && M(e));
}
function Q(t) {
try {
return L(t);
} catch (e) {
if (e instanceof $) return null;
throw e;
}
}
function tt(t) {
if (typeof t != "string" || !t.trim()) return { ok: !1, message: "Artwork must be SVG markup: one <svg> element." };
if (t.length > R) return { ok: !1, message: `Artwork is longer than ${R} characters.` };
try {
const e = L(t.replace(/^﻿/, "")), r = J(e), s = W(e);
s.size > u.maxTokens && o(`Artwork uses ${s.size} token names; at most ${u.maxTokens}.`);
const n = e.attrs.filter(([l]) => l !== "xmlns" && l !== "xmlns:xlink");
e.attrs = [["xmlns", O], ...M(e) ? [["xmlns:xlink", I]] : [], ...n];
const a = y(e);
return a.length > u.maxChars && o(`Artwork is ${a.length} characters once cleaned; at most ${u.maxChars}.`), { ok: !0, svg: a, viewBox: r };
} catch (e) {
if (e instanceof $) return { ok: !1, message: e.message };
throw e;
}
}
const z = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i;
function b(t) {
if (!t || typeof t != "object" || Array.isArray(t)) return !1;
const e = t;
if (!j.includes(e.fit) || !F.includes(e.align) || !Array.isArray(e.viewBox) || e.viewBox.length !== 4 || !e.viewBox.every((s) => typeof s == "number" && Number.isFinite(s)) || e.viewBox[2] <= 0 || e.viewBox[3] <= 0 || !e.tokens || typeof e.tokens != "object" || Array.isArray(e.tokens)) return !1;
const r = Object.entries(e.tokens);
return r.length > u.maxTokens ? !1 : r.every(([s, n]) => u.tokenName.test(s) && typeof n == "string" && z.test(n.trim()));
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
const s = t.attrs.findIndex(([n]) => n === e);
s === -1 ? t.attrs.push([e, r]) : t.attrs[s] = [e, r];
}
const ot = /* @__PURE__ */ new Set(["linearGradient", "radialGradient", "clipPath", "mask", "pattern", "filter", "title", "desc"]);
function D(t) {
for (const e of t.children)
"text" in e || (e.name === "defs" && (e.name = "g", e.children = e.children.filter((r) => !("text" in r) && ot.has(r.name))), D(e));
}
function it(t, e, r, s = "") {
const n = Q(t);
if (!n || !b(r)) return null;
const a = `sbart-${s ? `${s}-` : ""}${rt(e)}-`, l = (h) => h.replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g, (i, d, w) => `url(#${a}${w})`), c = (h) => {
h.attrs = h.attrs.map(([i, d]) => i === "id" ? [i, a + d] : i === "href" || i === "xlink:href" ? [i, d.startsWith("#") ? `#${a}${d.slice(1)}` : d] : [i, d.includes("url(") ? l(d) : d]);
for (const [i, d] of Object.entries(st)) {
const w = h.attrs.find(([m]) => m === i)?.[1], p = w ? r.tokens[w] : void 0;
typeof p == "string" && z.test(p.trim()) && nt(h, d, p.trim());
}
for (const i of h.children) "text" in i || c(i);
};
return c(n), D(n), n.attrs = n.attrs.filter(([h]) => !["x", "y", "width", "height", "viewBox", "preserveAspectRatio"].includes(h)), n.attrs.push(
["x", "0"],
["y", "0"],
["width", "100%"],
["height", "100%"],
["viewBox", r.viewBox.join(" ")],
["preserveAspectRatio", et(r)]
), y(n);
}
function at(t) {
const e = t?.options?.artwork, r = t?.options?.svgContent;
if (!t?.svgGroup || typeof r != "string" || !b(e)) return !1;
const s = it(r, t.id, e, P(t.svgGroup));
if (!s) return !1;
const n = t.options.width || 100, a = t.options.height || 100, l = t.backgroundRect?.x?.() ?? 0, c = t.backgroundRect?.y?.() ?? 0, h = t.nestedSvg, i = t.svgGroup.nested().size(n, a).move(l, c);
return i.attr("data-sb-artwork", ""), i.svg(s), h?.node?.parentNode && (h.node.parentNode.insertBefore(i.node, h.node), h.remove()), t.nestedSvg = i, !0;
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
