import { prepareShape as ke, SHAPE_LIMITS as Qt, storeCustomShape as uo } from "./shapes.mjs";
import { j as ho, p as fo } from "./ShapeRegistry-COccCkU9.mjs";
const po = 0.25, mo = 0.05, ut = (t) => Math.round(t * 1e4) / 1e4, $t = (t) => Math.max(0, Math.min(1, t));
function $i(t, e) {
  if (!Number.isFinite(t) || !Number.isFinite(e)) return null;
  const n = $t(t), o = $t(e);
  return !(t < 0 || t > 1 || e < 0 || e > 1) && Math.min(n, 1 - n, o, 1 - o) >= po ? null : $e({ x: n, y: o });
}
function $e(t) {
  const e = $t(t.x), n = $t(t.y), o = [e, 1 - e, n, 1 - n], s = Math.min(...o);
  return s === o[0] ? { x: 0, y: ut(n) } : s === o[1] ? { x: 1, y: ut(n) } : s === o[2] ? { x: ut(e), y: 0 } : { x: ut(e), y: 1 };
}
function Si(t, e, n = mo) {
  const o = {
    ArrowLeft: [-n, 0],
    ArrowRight: [n, 0],
    ArrowUp: [0, -n],
    ArrowDown: [0, n]
  }, [s, r] = o[e] || [0, 0], i = $e(t), u = { x: $t(ut(i.x + s)), y: $t(ut(i.y + r)) };
  return u.x === 0 || u.x === 1 || u.y === 0 || u.y === 1 ? u : i;
}
function go(t) {
  return { top: { x: 0.5, y: 0 }, right: { x: 1, y: 0.5 }, bottom: { x: 0.5, y: 1 }, left: { x: 0, y: 0.5 } }[t];
}
function gn(t, e, n) {
  if (!n) return { ...t };
  const o = n * Math.PI / 180, s = t.x - e.x, r = t.y - e.y;
  return { x: e.x + s * Math.cos(o) - r * Math.sin(o), y: e.y + s * Math.sin(o) + r * Math.cos(o) };
}
function yo(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, o = gn(e, n, -(t.rotation || 0));
  return { x: (o.x - t.x) / (t.width || 1), y: (o.y - t.y) / (t.height || 1) };
}
function bo(t, e) {
  const n = { x: t.x + t.width / 2, y: t.y + t.height / 2 }, o = gn({ x: t.x + e.x * t.width, y: t.y + e.y * t.height }, n, t.rotation || 0);
  return { x: ut(o.x), y: ut(o.y) };
}
function wo(t, e) {
  const n = yo(t, e), o = (n.x - 0.5) * (t.width || 1), s = (n.y - 0.5) * (t.height || 1);
  if (Math.abs(o) < 1e-9 && Math.abs(s) < 1e-9) return { x: 0.5, y: 0 };
  const r = o !== 0 ? t.width / 2 / Math.abs(o) : 1 / 0, i = s !== 0 ? t.height / 2 / Math.abs(s) : 1 / 0, u = Math.min(r, i);
  return $e({ x: 0.5 + o * u / (t.width || 1), y: 0.5 + s * u / (t.height || 1) });
}
function xo(t) {
  const e = { ...t };
  return e.showParentArrow = t.showChildArrow !== !1, e.showChildArrow = !!t.showParentArrow, e.sourceAnchor = t.targetAnchor ?? null, e.targetAnchor = null, e;
}
const yn = ["youtube", "vimeo", "loom", "gamma"], ko = Object.freeze({
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom",
  gamma: "Gamma"
}), $o = Object.freeze(["youtube", "vimeo", "loom"]), So = (t) => $o.includes(t), vi = Object.freeze([
  "https://www.youtube-nocookie.com",
  "https://player.vimeo.com",
  "https://www.loom.com",
  "https://gamma.app"
]), vo = Object.freeze({ width: 320, height: 180 }), Oo = Object.freeze({ width: 640, height: 360 }), Ao = (t) => t === "gamma" ? Oo : vo, W = Object.freeze({ urlLength: 2e3, titleLength: 300, authorLength: 120, startSeconds: 86400 }), bn = /^[A-Za-z0-9_-]{11}$/, ce = /^\d{1,12}$/, de = /^[0-9a-f]{6,20}$/i, wn = /^[0-9a-f]{32}$/i, xn = /^[a-z0-9]{8,40}$/, _o = /^[A-Za-z0-9-]{1,200}$/, Io = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com", "youtube-nocookie.com"]), Mo = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]), To = /* @__PURE__ */ new Set(["loom.com", "www.loom.com"]), Eo = /* @__PURE__ */ new Set(["gamma.app", "www.gamma.app"]);
function Se(t) {
  if (!t) return;
  const e = String(t).trim().toLowerCase();
  let n;
  if (/^\d+$/.test(e)) n = Number(e);
  else {
    const o = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(e);
    if (!o || !o[0]) return;
    n = Number(o[1] || 0) * 3600 + Number(o[2] || 0) * 60 + Number(o[3] || 0);
  }
  return Number.isSafeInteger(n) && n > 0 && n <= W.startSeconds ? n : void 0;
}
function ve(t) {
  return t.hostname.toLowerCase().replace(/\.$/, "");
}
function No(t) {
  const e = ve(t), n = t.pathname.split("/").filter(Boolean);
  let o;
  if (e === "youtu.be" ? o = n[0] : n[0] === "watch" ? o = t.searchParams.get("v") ?? void 0 : ["shorts", "embed", "live", "v"].includes(n[0]) && (o = n[1]), !o || !bn.test(o)) return null;
  const s = Se(t.searchParams.get("t") ?? t.searchParams.get("start"));
  return { provider: "youtube", id: o, url: `https://www.youtube.com/watch?v=${o}`, ...s ? { start: s } : {} };
}
function jo(t) {
  const e = ve(t), n = t.pathname.split("/").filter(Boolean);
  let o, s;
  if (e === "player.vimeo.com") {
    if (n[0] !== "video") return null;
    o = n[1], s = t.searchParams.get("h") ?? void 0;
  } else {
    const i = n.findIndex((y) => ce.test(y));
    if (i < 0) return null;
    o = n[i];
    const u = n[i + 1];
    u && de.test(u) && (s = u);
  }
  if (!o || !ce.test(o)) return null;
  s !== void 0 && !de.test(s) && (s = void 0);
  const r = Se((t.hash.match(/t=([0-9hms]+)/i) || [])[1]);
  return {
    provider: "vimeo",
    id: o,
    url: s ? `https://vimeo.com/${o}/${s}` : `https://vimeo.com/${o}`,
    ...s ? { hash: s } : {},
    ...r ? { start: r } : {}
  };
}
function Po(t) {
  const e = t.pathname.split("/").filter(Boolean);
  if (!["share", "embed"].includes(e[0])) return null;
  const n = e[1] ? e[1].split("-").pop() : void 0;
  if (!n || !wn.test(n)) return null;
  const o = n.toLowerCase(), s = Se(t.searchParams.get("t"));
  return { provider: "loom", id: o, url: `https://www.loom.com/share/${o}`, ...s ? { start: s } : {} };
}
function Co(t) {
  const e = t.pathname.split("/").filter(Boolean);
  if (e.length !== 2 || !["docs", "public", "embed"].includes(e[0])) return null;
  const n = e[1];
  if (!_o.test(n)) return null;
  const o = e[0] === "embed" ? n : n.split("-").pop();
  if (!o || !xn.test(o)) return null;
  const s = e[0] === "embed" ? "" : n.slice(0, n.length - o.length).replace(/-+$/, "");
  return { provider: "gamma", id: o, url: `https://gamma.app/docs/${s ? `${s}-` : ""}${o}` };
}
function kn(t) {
  if (typeof t != "string") return null;
  const e = t.trim();
  if (!e || e.length > W.urlLength || /\s/.test(e)) return null;
  let n;
  try {
    n = new URL(/^[a-z][a-z0-9+.-]*:/i.test(e) ? e : `https://${e}`);
  } catch {
    return null;
  }
  if (n.protocol !== "https:" && n.protocol !== "http:" || n.username || n.password || n.port) return null;
  const o = ve(n);
  return Io.has(o) ? No(n) : Mo.has(o) ? jo(n) : To.has(o) ? Po(n) : Eo.has(o) ? Co(n) : null;
}
const ze = (t) => `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
function Oi(t) {
  return t?.end ? `${ze(t.start || 0)} to ${ze(t.end)}` : void 0;
}
const Ai = Object.freeze({
  youtube: Object.freeze(["https://www.youtube-nocookie.com", "https://www.youtube.com", "https://i.ytimg.com"]),
  vimeo: Object.freeze(["https://player.vimeo.com", "https://i.vimeocdn.com", "https://f.vimeocdn.com"]),
  loom: Object.freeze(["https://www.loom.com", "https://cdn.loom.com"]),
  gamma: Object.freeze(["https://gamma.app"])
}), _i = (t) => kn(t) !== null;
function Ii(t, { play: e = !1, origin: n } = {}) {
  const o = e ? "1" : "0";
  switch (t?.provider) {
    case "youtube": {
      if (!bn.test(t.id)) return null;
      const s = new URLSearchParams({ autoplay: o, rel: "0", playsinline: "1", modestbranding: "1" });
      return t.start && s.set("start", String(t.start)), t.end && t.end > (t.start || 0) && s.set("end", String(t.end)), n && /^https?:\/\/[^/\s]+$/.test(n) && (s.set("enablejsapi", "1"), s.set("origin", n)), `https://www.youtube-nocookie.com/embed/${t.id}?${s}`;
    }
    case "vimeo": {
      if (!ce.test(t.id)) return null;
      const s = new URLSearchParams({ autoplay: o, dnt: "1" });
      return t.hash && de.test(t.hash) && s.set("h", t.hash), `https://player.vimeo.com/video/${t.id}?${s}${t.start ? `#t=${t.start}s` : ""}`;
    }
    case "loom": {
      if (!wn.test(t.id)) return null;
      const s = new URLSearchParams({ autoplay: o, hide_owner: "true", hideEmbedTopBar: "true" });
      return t.start && s.set("t", String(t.start)), `https://www.loom.com/embed/${t.id}?${s}`;
    }
    case "gamma":
      return xn.test(t.id) ? `https://gamma.app/embed/${t.id}` : null;
    default:
      return null;
  }
}
const Lo = /^(?:https:\/\/[^\s"'<>]+|\/sbimages\/media-posters(?:\/|%2F)(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]*)$/i, Re = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0, De = (t) => typeof t == "number" && Number.isFinite(t) && t > 0 && t <= 1e4 ? Math.round(t) : void 0;
function $n(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the video's url." };
  const e = t, n = ["url", "provider", "id", "hash", "start", "end", "title", "author", "poster", "posterWidth", "posterHeight"], o = Object.keys(e).filter((a) => !n.includes(a));
  if (o.length) return { ok: !1, message: `has fields it does not take: ${o.join(", ")}.` };
  const s = kn(e.url);
  if (!s) return { ok: !1, message: "url must be a YouTube, Vimeo or Loom video address, or a gamma's address (gamma.app/docs/...)." };
  if (e.provider !== void 0 && e.provider !== s.provider) return { ok: !1, message: "provider does not match the url." };
  if (e.id !== void 0 && e.id !== s.id) return { ok: !1, message: "id does not match the url." };
  if (e.poster !== void 0 && (typeof e.poster != "string" || e.poster.length > W.urlLength || !Lo.test(e.poster)))
    return { ok: !1, message: "poster must be an https address or a poster this app stored (/sbimages/media-posters/...)." };
  const r = e.start === void 0 ? s.start : Number.isSafeInteger(e.start) && e.start > 0 && e.start <= W.startSeconds ? e.start : NaN;
  if (Number.isNaN(r)) return { ok: !1, message: `start must be whole seconds from 1 to ${W.startSeconds}.` };
  const i = e.end;
  if (i !== void 0 && !(Number.isSafeInteger(i) && i > (r || 0) && i <= W.startSeconds))
    return { ok: !1, message: `end must be whole seconds after start, up to ${W.startSeconds}.` };
  const u = Re(e.title, W.titleLength), y = Re(e.author, W.authorLength), p = De(e.posterWidth), m = De(e.posterHeight);
  return {
    ok: !0,
    media: {
      ...s,
      ...r ? { start: r } : {},
      ...i !== void 0 ? { end: i } : {},
      ...u ? { title: u } : {},
      ...y ? { author: y } : {},
      ...typeof e.poster == "string" ? { poster: e.poster } : {},
      ...p && m ? { posterWidth: p, posterHeight: m } : {}
    }
  };
}
function zo(t, e) {
  t.media = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.imageFit = "cover";
  const n = e.provider === "gamma" ? "#22163f" : "#111418";
  t.backgroundColor = n, t.borderColor = n, t.showTextTab = !1, e.poster ? (t.image = e.poster, t.imageOrigWidth = e.posterWidth || 480, t.imageOrigHeight = e.posterHeight || 360) : delete t.image;
}
function Ro(t) {
  const e = t?.media;
  return !e || typeof e != "object" || !yn.includes(e.provider) ? null : {
    provider: e.provider,
    url: e.url,
    ...e.title ? { title: e.title } : {},
    ...e.author ? { author: e.author } : {},
    ...e.start ? { start: e.start } : {},
    ...e.end ? { end: e.end } : {},
    ...e.poster ? { poster: e.poster } : {}
  };
}
function Mi(t) {
  if (!t || !yn.includes(t.provider)) return "Video";
  const e = ko[t.provider];
  return So(t.provider) ? t.title ? `Video: ${t.title} (${e})` : `${e} video` : t.title ? `${e}: ${t.title}` : e;
}
const Gt = [100, 200, 300, 400, 500, 600, 700, 800, 900], dt = Object.freeze({
  /** letterSpacing in em: -0.1 (tight display titles) to 1 (tracked kickers). */
  letterSpacingMin: -0.1,
  letterSpacingMax: 1,
  /** lineHeight as a multiple of the font size (the engine's default is 1.3). */
  lineHeightMin: 0.8,
  lineHeightMax: 3
}), Ti = ["canvas", "portable", "designTools"], Ei = 3 * 1024 * 1024, Sn = ["linear", "radial"], le = Object.freeze({ minStops: 2, maxStops: 8 }), Do = ["e0", "e1", "e2", "e3", "e4"], Ni = Object.freeze({
  e0: [],
  e1: [{ dx: 0, dy: 1, blur: 1, opacity: 0.08 }, { dx: 0, dy: 4, blur: 6, opacity: 0.08 }],
  e2: [{ dx: 0, dy: 2, blur: 2, opacity: 0.08 }, { dx: 0, dy: 8, blur: 12, opacity: 0.1 }],
  e3: [{ dx: 0, dy: 3, blur: 3, opacity: 0.1 }, { dx: 0, dy: 14, blur: 20, opacity: 0.12 }],
  e4: [{ dx: 0, dy: 4, blur: 4, opacity: 0.12 }, { dx: 0, dy: 22, blur: 32, opacity: 0.14 }]
}), ue = 4, Fo = ["normal", "italic"], Fe = ["none", "uppercase", "lowercase", "capitalize"], Yo = ["proportional", "tabular"], he = ["meet", "slice", "none"], fe = [
  "xMinYMin",
  "xMidYMin",
  "xMaxYMin",
  "xMinYMid",
  "xMidYMid",
  "xMaxYMid",
  "xMinYMax",
  "xMidYMax",
  "xMaxYMax"
], H = Object.freeze({
  /** Characters of markup one artwork note may hold, after sanitizing. */
  maxChars: 12e4,
  maxElements: 1500,
  /** Filter elements (filter and fe*) one artwork may hold. */
  maxFilterElements: 32,
  maxTokens: 16,
  /** A token name: data-sb-token-fill="sky" etc. */
  tokenName: /^[a-z][a-z0-9-]{0,23}$/
}), vn = Object.freeze([
  "svg",
  "g",
  "defs",
  "title",
  "desc",
  "path",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "linearGradient",
  "radialGradient",
  "stop",
  "clipPath",
  "mask",
  "pattern",
  "filter",
  "feGaussianBlur",
  "feDropShadow",
  "feOffset",
  "feFlood",
  "feComposite",
  "feMerge",
  "feMergeNode",
  "feBlend",
  "feColorMatrix",
  "feTurbulence"
]), Ye = [
  "title",
  "subtitle",
  "kicker",
  "body",
  "stat",
  "label",
  "callout",
  "badge",
  "icon",
  "art",
  "hero",
  "chart-mark",
  "legend",
  "divider",
  "source",
  "footer",
  "card",
  "frame",
  "background",
  "backdrop"
], pe = "http://www.w3.org/2000/svg", me = "http://www.w3.org/1999/xlink", Go = new Set(vn), Bo = /* @__PURE__ */ new Set(["title", "desc"]), qo = /* @__PURE__ */ new Set([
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
]), Uo = {
  stdDeviation: [0, 50],
  numOctaves: [0, 4],
  baseFrequency: [0, 1]
}, ge = {
  "data-sb-token-fill": null,
  "data-sb-token-stroke": null,
  "data-sb-token-stop": "stop"
}, Wo = /^#[A-Za-z_][\w.-]{0,127}$/, Ge = /url\(\s*([^)]*?)\s*\)/gi, Ho = /^#[A-Za-z_][\w.-]{0,127}$/, Xo = /^[A-Za-z_][\w.-]{0,127}$/, Ko = /(javascript|vbscript)\s*:|data\s*:|expression\s*\(|@import|<!|<\?/i, Vo = /^[A-Za-z_][\w:.-]*$/, Be = /([^\s=/>]+)\s*=\s*("([^"]*)"|'([^']*)')/y, qe = 64, Ue = H.maxChars * 2;
class Oe extends Error {
}
const T = (t) => {
  throw new Oe(t);
}, We = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function He(t, e) {
  return t.replace(/&([^;\s&]{1,12});|&/g, (n, o) => {
    if (!o) return T(`Artwork has a bare "&" in ${e}; write it as &amp;.`);
    if (We[o] !== void 0) return We[o];
    const s = /^#(x[0-9a-f]{1,6}|[0-9]{1,7})$/i.exec(o);
    if (s) {
      const r = s[1][0].toLowerCase() === "x" ? parseInt(s[1].slice(1), 16) : parseInt(s[1], 10);
      if (r > 0 && r <= 1114111 && !(r >= 55296 && r <= 57343)) return String.fromCodePoint(r);
    }
    return T(`Artwork uses the entity ${n} in ${e}, which is not allowed.`);
  });
}
const Jo = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), Zo = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function On(t) {
  let e = 0;
  const n = [], o = [];
  let s = 0, r = 0;
  const i = t.length;
  for (; e < i; ) {
    const u = t.indexOf("<", e), y = u === -1 ? i : u;
    if (y > e) {
      const f = t.slice(e, y), b = o[o.length - 1];
      f.trim() && (b || T("Artwork must be one <svg> element, with nothing before or after it."), Bo.has(b.name) || T(`Artwork has words inside <${b.name}>; only <title> and <desc> may hold words.`), b.children.push({ text: He(f, `<${b.name}>`) })), e = y;
    }
    if (u === -1) break;
    if (t.startsWith("<!--", u)) {
      const f = t.indexOf("-->", u + 4);
      f === -1 && T("Artwork has a comment that never ends."), e = f + 3;
      continue;
    }
    if (t.startsWith("<?xml", u) && !o.length && !n.length) {
      const f = t.indexOf("?>", u);
      f === -1 && T("Artwork has an XML declaration that never ends."), e = f + 2;
      continue;
    }
    if (t.startsWith("<!", u) || t.startsWith("<?", u)) {
      const f = t.startsWith("<![CDATA[", u) ? "a CDATA section" : t.startsWith("<!DOCTYPE", u) || t.startsWith("<!doctype", u) ? "a doctype" : "a processing instruction";
      T(`Artwork may not contain ${f}.`);
    }
    if (t[u + 1] === "/") {
      const f = t.indexOf(">", u);
      f === -1 && T("Artwork has a closing tag that never ends.");
      const b = t.slice(u + 2, f).trim(), $ = o.pop();
      (!$ || $.name !== b) && T(`Artwork closes </${b}> where ${$ ? `</${$.name}>` : "nothing"} was expected.`), e = f + 1;
      continue;
    }
    let p = u + 1;
    const m = /^[^\s/>]+/.exec(t.slice(p, p + 200));
    m || T("Artwork has a tag without a name.");
    const a = m[0];
    p += a.length, Vo.test(a) || T(`Artwork has a tag with an unreadable name: <${a.slice(0, 40)}>.`), Go.has(a) || T(`Artwork may not contain <${a}>. Allowed: ${vn.join(", ")}.`), o.length === 0 && n.length > 0 && T("Artwork must be one <svg> element, with nothing before or after it."), o.length === 0 && a !== "svg" && T(`Artwork must start with <svg>, not <${a}>.`), o.length >= qe && T(`Artwork nests deeper than ${qe} levels.`), s += 1, s > H.maxElements && T(`Artwork has more than ${H.maxElements} elements.`), (a.startsWith("fe") || a === "filter") && (r += 1, r > H.maxFilterElements && T(`Artwork has more than ${H.maxFilterElements} filter elements.`));
    const c = { name: a, attrs: [], children: [] }, d = /* @__PURE__ */ new Set();
    let x = !1;
    for (; ; ) {
      for (; p < i && /\s/.test(t[p]); ) p++;
      if (p >= i && T(`Artwork has a <${a}> tag that never ends.`), t[p] === ">") {
        p++;
        break;
      }
      if (t[p] === "/" && t[p + 1] === ">") {
        p += 2, x = !0;
        break;
      }
      Be.lastIndex = p;
      const f = Be.exec(t);
      f || T(`Artwork has an attribute on <${a}> without a quoted value.`);
      const b = f[1], $ = f[3] ?? f[4] ?? "";
      p += f[0].length, d.has(b) && T(`Artwork gives <${a}> the attribute ${b} twice.`), d.add(b), c.attrs.push([b, Qo(a, b, He($, `${b} on <${a}>`))]);
    }
    const k = o[o.length - 1];
    k ? k.children.push(c) : n.push(c), x || o.push(c), e = p;
  }
  return o.length && T(`Artwork never closes <${o[o.length - 1].name}>.`), n.length !== 1 && T("Artwork must be one <svg> element."), n[0];
}
function Qo(t, e, n) {
  const o = e.toLowerCase();
  if (o.startsWith("on") && T(`Artwork may not carry event attributes (${e} on <${t}>).`), (o === "style" || o === "class") && T(`Artwork may not use ${o} attributes (on <${t}>); use presentation attributes such as fill and stroke.`), e in ge) {
    const r = ge[e];
    return r && t !== r && T(`${e} goes on <${r}> only (found on <${t}>).`), H.tokenName.test(n) || T(`Artwork token name "${n.slice(0, 40)}" must be 1 to 24 of a-z, 0-9 and -, starting with a letter.`), n;
  }
  if (qo.has(e) || T(`Artwork may not use the attribute ${e} (on <${t}>).`), e === "xmlns")
    return n !== pe && T(`Artwork's xmlns must be ${pe}.`), n;
  if (e === "xmlns:xlink")
    return n !== me && T(`Artwork's xmlns:xlink must be ${me}.`), n;
  if (e === "id")
    return Xo.test(n) || T(`Artwork id "${n.slice(0, 40)}" must start with a letter or _ and use only letters, digits, _, . and -.`), n;
  if (e === "href" || e === "xlink:href")
    return Wo.test(n) || T(`Artwork may link only to its own parts (#id); ${e} on <${t}> points elsewhere.`), n;
  const s = Uo[e];
  if (s) {
    const r = n.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    (!r.length || r.some((i) => !Number.isFinite(i) || i < s[0] || i > s[1])) && T(`Artwork's ${e} on <${t}> must be from ${s[0]} to ${s[1]}.`);
  }
  if (Ko.test(n) && T(`Artwork's ${e} on <${t}> holds a script, data or import address, which is not allowed.`), /url\s*\(/i.test(n)) {
    for (const r of n.matchAll(Ge)) {
      const i = r[1].replace(/^['"]|['"]$/g, "");
      Ho.test(i) || T(`Artwork may use url() only for its own parts, as url(#id); ${e} on <${t}> points elsewhere.`);
    }
    (n.match(/url\s*\(/gi) || []).length !== (n.match(Ge) || []).length && T(`Artwork's ${e} on <${t}> has an unfinished url().`);
  }
  return n;
}
function An(t) {
  const e = t.attrs.map(([o, s]) => ` ${o}="${Jo(s)}"`).join("");
  if (!t.children.length) return `<${t.name}${e}/>`;
  const n = t.children.map((o) => "text" in o ? Zo(o.text) : An(o)).join("");
  return `<${t.name}${e}>${n}</${t.name}>`;
}
const Xe = (t, e) => t.attrs.find(([n]) => n === e)?.[1];
function ts(t) {
  const e = Xe(t, "viewBox");
  if (e !== void 0) {
    const r = e.trim().split(/[\s,]+/).map(Number);
    return r.length !== 4 || !r.every(Number.isFinite) || r[2] <= 0 || r[3] <= 0 ? T(`Artwork's viewBox "${e.slice(0, 60)}" must be four numbers with a positive width and height.`) : r;
  }
  const n = (r) => {
    const i = Xe(t, r), u = i !== void 0 ? /^\s*(\d+(?:\.\d+)?)\s*(px)?\s*$/.exec(i) : null;
    return u ? Number(u[1]) : NaN;
  }, o = n("width"), s = n("height");
  return Number.isFinite(o) && Number.isFinite(s) && o > 0 && s > 0 ? [0, 0, o, s] : T("Artwork needs a viewBox (or a width and height in plain numbers) so it can be fitted to its note.");
}
function _n(t, e = /* @__PURE__ */ new Set()) {
  for (const [n, o] of t.attrs) n in ge && e.add(o);
  for (const n of t.children) "text" in n || _n(n, e);
  return e;
}
function In(t) {
  return t.attrs.some(([e]) => e === "xlink:href") || t.children.some((e) => !("text" in e) && In(e));
}
function ji(t) {
  try {
    return On(t);
  } catch (e) {
    if (e instanceof Oe) return null;
    throw e;
  }
}
function Mn(t) {
  if (typeof t != "string" || !t.trim()) return { ok: !1, message: "Artwork must be SVG markup: one <svg> element." };
  if (t.length > Ue) return { ok: !1, message: `Artwork is longer than ${Ue} characters.` };
  try {
    const e = On(t.replace(/^﻿/, "")), n = ts(e), o = _n(e);
    o.size > H.maxTokens && T(`Artwork uses ${o.size} token names; at most ${H.maxTokens} are allowed.`);
    const s = e.attrs.filter(([i]) => i !== "xmlns" && i !== "xmlns:xlink");
    e.attrs = [["xmlns", pe], ...In(e) ? [["xmlns:xlink", me]] : [], ...s];
    const r = An(e);
    return r.length > H.maxChars && T(`Artwork is ${r.length} characters once cleaned; at most ${H.maxChars} are allowed.`), { ok: !0, svg: r, viewBox: n };
  } catch (e) {
    if (e instanceof Oe) return { ok: !1, message: e.message };
    throw e;
  }
}
const wt = (t) => ({
  store: (e, n) => {
    e[t] = n;
  }
});
function es(t) {
  if (typeof t == "number" && Gt.includes(t)) return t;
  if (typeof t == "string") {
    const e = t.trim().toLowerCase();
    if (e === "bold") return 700;
    const n = Number(e);
    if (Gt.includes(n)) return n;
  }
  return 400;
}
const Ke = (t, e, n) => typeof t == "number" && Number.isFinite(t) && t >= e && t <= n, Tn = {
  fontWeight: {
    spec: () => ({
      type: "custom",
      check: (t, e) => typeof t == "number" && Gt.includes(t) ? null : `${e} must be a font weight from 100 to 900 in steps of 100 (400 is regular, 700 bold).`,
      schema: { type: "integer", enum: [...Gt] }
    }),
    description: "Font weight, 100 to 900 in steps of 100 (400 regular, 600 semibold, 700 bold, 800 extra bold).",
    ...wt("fontWeight"),
    read: (t) => es(t.fontWeight)
  },
  fontStyle: {
    spec: () => ({ type: "enum", values: Fo }),
    description: "normal or italic.",
    ...wt("fontStyle"),
    read: (t) => t.fontStyle === "italic" ? "italic" : "normal"
  },
  letterSpacing: {
    spec: () => ({ type: "number", min: dt.letterSpacingMin, max: dt.letterSpacingMax }),
    description: "Space added between letters, in em: 0 is the font's own spacing, 0.08 to 0.14 suits tracked small capitals, -0.02 tight display titles.",
    ...wt("letterSpacing"),
    read: (t) => Ke(t.letterSpacing, dt.letterSpacingMin, dt.letterSpacingMax) ? t.letterSpacing : 0
  },
  lineHeight: {
    spec: () => ({ type: "number", min: dt.lineHeightMin, max: dt.lineHeightMax }),
    description: "Distance between lines as a multiple of the font size (1.3 by default).",
    ...wt("lineHeight"),
    read: (t) => Ke(t.lineHeight, dt.lineHeightMin, dt.lineHeightMax) ? t.lineHeight : 1.3
  },
  textTransform: {
    spec: () => ({ type: "enum", values: Fe }),
    description: "Draw the text in capitals (uppercase), small letters (lowercase) or with each word capitalized. The stored text is kept as written.",
    ...wt("textTransform"),
    read: (t) => Fe.includes(t.textTransform) ? t.textTransform : "none"
  },
  numeric: {
    spec: () => ({ type: "enum", values: Yo }),
    description: "tabular draws every figure the same width, so numbers in a column or a counting stat line up.",
    ...wt("numeric"),
    read: (t) => t.numeric === "tabular" ? "tabular" : "proportional"
  }
}, Ve = Object.keys(Tn);
function Pi(t, e, n) {
  if (!Ve.some((s) => e[s] !== void 0)) return [];
  const o = { id: t };
  for (const s of Ve) o[s] = n[s] ?? null;
  return [{ type: "onNodeTypeChanged", data: o }];
}
const pt = "0.6s cubic-bezier(0.4, 0, 0.2, 1) both", Ht = {
  mystery: {
    id: "sb-mystery",
    types: ["text", "vect"],
    display: "Mystery",
    description: "Gentle fade in with a subtle zoom",
    css: `.sb-animation-mystery{animation:sb-mystery ${pt}}@keyframes sb-mystery{0%{opacity:0;transform:scale(1.2)}50%{opacity:.5;transform:scale(1.1)}100%{opacity:1;transform:scale(1)}}`
  },
  fadeSlideUp: {
    id: "sb-fade-slide-up",
    types: ["text", "vect"],
    display: "Fade up",
    description: "Smooth upward entrance",
    css: `.sb-animation-fadeSlideUp{animation:sb-fade-slide-up ${pt}}@keyframes sb-fade-slide-up{0%{opacity:0;transform:translateY(100%) rotateX(40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  fadeSlideDown: {
    id: "sb-fade-slide-down",
    types: ["text", "vect"],
    display: "Fade down",
    description: "Smooth downward entrance",
    css: `.sb-animation-fadeSlideDown{animation:sb-fade-slide-down ${pt}}@keyframes sb-fade-slide-down{0%{opacity:0;transform:translateY(-100%) rotateX(-40deg)}100%{opacity:1;transform:translateY(0) rotateX(0)}}`
  },
  bumpUpIn: {
    id: "sb-bump-up-in",
    types: ["text", "vect"],
    display: "Bump up",
    description: "Playful bounce from below",
    css: `.sb-animation-bumpUpIn{animation:sb-bump-up-in ${pt}}@keyframes sb-bump-up-in{0%{opacity:0;transform:scale(.8) rotate(-3deg) translateY(100%)}55%{opacity:.8;transform:scale(1.1) rotate(2deg) translateY(-20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  bumpDownIn: {
    id: "sb-bump-down-in",
    types: ["text", "vect"],
    display: "Bump down",
    description: "Playful bounce from above",
    css: `.sb-animation-bumpDownIn{animation:sb-bump-down-in ${pt}}@keyframes sb-bump-down-in{0%{opacity:0;transform:scale(.8) rotate(3deg) translateY(-100%)}55%{opacity:.8;transform:scale(1.1) rotate(-2deg) translateY(20%)}100%{opacity:1;transform:scale(1) translateY(0)}}`
  },
  impactSlide: {
    id: "sb-impact-slide",
    types: ["text", "vect"],
    display: "Impact slide",
    description: "Fast slide with a firm landing",
    css: ".sb-animation-impactSlide{animation:sb-impact-slide .6s cubic-bezier(.18,.89,.32,1.28) both}@keyframes sb-impact-slide{0%{opacity:0;transform:translateX(-200%) scale(2) skew(-25deg)}45%{opacity:1;transform:translateX(8%) scale(1.15) skew(8deg)}100%{opacity:1;transform:translateX(0) scale(1) skew(0)}}"
  },
  powerSmash: {
    id: "sb-power-smash",
    types: ["text", "vect"],
    display: "Power smash",
    description: "Dramatic drop with a spring finish",
    css: ".sb-animation-powerSmash{animation:sb-power-smash .6s cubic-bezier(.68,-.6,.32,1.6) both}@keyframes sb-power-smash{0%{opacity:0;transform:translateY(-150%) scale(.2)}25%{opacity:1;transform:translateY(0) scale(1.5)}55%{transform:scale(.8) rotate(-3deg)}100%{opacity:1;transform:scale(1) rotate(0)}}"
  },
  torqueWarp: {
    id: "sb-torque-warp",
    types: ["text", "vect"],
    display: "Torque warp",
    description: "Elastic horizontal twist",
    css: ".sb-animation-torqueWarp{animation:sb-torque-warp .6s cubic-bezier(.7,-.3,.1,1.3) both}@keyframes sb-torque-warp{0%{opacity:0;transform:translateX(-100%) scaleX(.1) skew(45deg)}45%{opacity:1;transform:translateX(10%) scaleX(1.3) skew(-12deg)}100%{opacity:1;transform:translateX(0) scaleX(1) skew(0)}}"
  },
  unroll: {
    id: "sb-unroll",
    types: ["text", "vect"],
    display: "Unroll",
    description: "Unfurls from the top",
    css: ".sb-animation-unroll{transform-origin:top;animation:sb-unroll .6s cubic-bezier(.33,1,.68,1) both}@keyframes sb-unroll{0%{opacity:0;transform:rotateX(-180deg) scaleY(.1)}60%{opacity:.8;transform:rotateX(-35deg) scaleY(.8)}100%{opacity:1;transform:rotateX(0) scaleY(1)}}"
  },
  smoke: {
    id: "sb-smoke",
    types: ["text", "vect"],
    display: "Smoke",
    description: "Soft blurred emergence",
    css: `.sb-animation-smoke{animation:sb-smoke ${pt}}@keyframes sb-smoke{0%{opacity:0;transform:scale(1.5) rotate(5deg);filter:blur(10px)}55%{opacity:.75;transform:scale(1.1) rotate(-2deg);filter:blur(3px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}`
  },
  fractured: {
    id: "sb-fractured",
    types: ["text", "vect"],
    display: "Fractured",
    description: "Sharp geometric reveal",
    css: `.sb-animation-fractured{animation:sb-fractured ${pt}}@keyframes sb-fractured{0%{opacity:0;clip-path:polygon(50% 50%,50% 50%,50% 50%);transform:rotate(45deg) scale(.3)}55%{opacity:.7;clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);transform:rotate(-8deg) scale(1.1)}100%{opacity:1;clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transform:rotate(0) scale(1)}}`
  },
  flux: {
    id: "sb-flux",
    types: ["text", "vect"],
    display: "Flux",
    description: "Spinning elastic entrance",
    css: ".sb-animation-flux{animation:sb-flux .6s cubic-bezier(.68,-.6,.32,1.6) both}@keyframes sb-flux{0%{opacity:0;transform:scale(.1) rotate(180deg)}55%{opacity:.7;transform:scale(1.3) rotate(-25deg)}100%{opacity:1;transform:scale(1) rotate(0)}}"
  },
  springy: {
    id: "sb-springy",
    types: ["text", "vect"],
    display: "Springy",
    description: "Bouncy diagonal entrance",
    css: ".sb-animation-springy{animation:sb-springy .7s cubic-bezier(.37,0,.63,1) both}@keyframes sb-springy{0%{opacity:0;transform:scale(1.8) translate(80px,-80px)}35%{opacity:.5;transform:scale(.8) translate(-20px,20px)}70%{opacity:.8;transform:scale(1.1) translate(6px,-6px)}100%{opacity:1;transform:scale(1) translate(0,0)}}"
  },
  breathe: {
    id: "sb-breathe-slow",
    types: ["vect"],
    display: "Breathe",
    description: "Subtle continuous breathing",
    isInfinite: !0,
    css: ".sb-animation-breathe{animation:sb-breathe 4s ease-in-out infinite}@keyframes sb-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}"
  },
  pulse: {
    id: "sb-pulse",
    types: ["vect"],
    display: "Pulse",
    description: "Strong continuous pulse",
    isInfinite: !0,
    css: ".sb-animation-pulse{animation:sb-pulse .7s ease-in-out infinite}@keyframes sb-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.09)}}"
  },
  rotate: {
    id: "sb-rotate",
    types: ["vect"],
    display: "Rotate",
    description: "Smooth continuous rotation",
    isInfinite: !0,
    css: ".sb-animation-rotate{animation:sb-rotate 8s linear infinite}@keyframes sb-rotate{to{transform:rotate(360deg)}}"
  }
}, ns = ".sb-node-animation{transform-box:fill-box;transform-origin:center}", Ae = "data-sb-animation-host", os = "http://www.w3.org/2000/svg";
function ss(t, e) {
  return e.css + `svg.${Ie(t)}{animation:none}`;
}
function En(t) {
  return !!t && t.tagName?.toLowerCase() === "svg" && !!t.ownerSVGElement;
}
function _e(t) {
  const n = (t?.node ?? t)?.parentNode;
  return n && n.nodeType === 1 && n.hasAttribute?.(Ae) ? n : null;
}
function rs(t) {
  const e = _e(t);
  if (e) return e;
  const n = t.ownerDocument.createElementNS(os, "g");
  return n.setAttribute(Ae, "1"), t.parentNode.insertBefore(n, t), n.appendChild(t), n;
}
function is(t) {
  const e = _e(t);
  !e || !e.parentNode || (e.parentNode.insertBefore(t, e), e.remove());
}
function Ci(t) {
  const e = _e(t);
  t?.remove?.(), e?.remove();
}
function Li(t) {
  if (!t || typeof t.getScreenCTM != "function") return null;
  const e = t.getScreenCTM();
  if (!e) return null;
  try {
    let n = t;
    for (; n && n.nodeType === 1; ) {
      if (n.hasAttribute?.(Ae)) {
        const o = n, s = o.getScreenCTM(), r = o.parentNode?.getScreenCTM?.();
        return !s || !r ? e : r.multiply(s.inverse()).multiply(e);
      }
      if (n.tagName?.toLowerCase() === "svg" && !n.ownerSVGElement) break;
      n = n.parentNode;
    }
    if (t.classList?.contains("sb-node-animation") && !En(t)) {
      const o = t.parentNode?.getScreenCTM?.();
      if (!o) return e;
      const s = t.transform?.baseVal?.consolidate?.()?.matrix;
      return s ? o.multiply(DOMMatrix.fromMatrix(s)) : o;
    }
  } catch {
  }
  return e;
}
function as() {
  return { ...Ht };
}
function Ie(t) {
  return `sb-animation-${t}`;
}
function cs(t) {
  const n = t?.root?.()?.defs?.();
  if (!n || n.findOne?.("#sb-node-animation-styles")) return;
  const o = n.element("style").id("sb-node-animation-styles");
  o.attr("type", "text/css"), o.node.textContent = ns + Object.entries(Ht).map(([s, r]) => ss(s, r)).join("");
}
function zi(t, e) {
  if (!t || !Ht[e]) return !1;
  cs(t), ds(t);
  const n = t.node;
  if (n) {
    const o = ["sb-node-animation", Ie(e)];
    if (En(n) && n.parentNode) {
      const s = rs(n);
      s.getBBox?.(), s.classList.add(...o);
    } else
      n.getBBox?.();
    n.classList.add(...o);
  }
  return !0;
}
function ds(t) {
  const e = t?.node;
  if (e) {
    for (const n of Object.keys(Ht)) e.classList.remove(Ie(n));
    e.classList.remove("sb-node-animation"), is(e);
  }
}
function j(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
const Je = /^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla)\([\d\s.,%+-]{1,60}\)|[a-z]{3,30}|transparent)$/i, ls = /^https?:\/\/[^\s]+$/i, Nn = 2e3, us = /^[A-Za-z0-9_-]{1,64}$/;
function Bt(t, e) {
  if (typeof e != "string") return;
  const n = e.trim().toLowerCase();
  return t.find((o) => o.toLowerCase() === n);
}
function z(t, e, n) {
  switch (t.type) {
    case "string":
      return e === null && t.nullable ? null : typeof e != "string" ? `${n} must be a string.` : e.length > t.maxLength ? `${n} must be at most ${t.maxLength} characters.` : t.minLength && e.trim().length < t.minLength ? `${n} must not be empty.` : null;
    case "number":
      return typeof e != "number" || !Number.isFinite(e) || e < t.min || e > t.max ? `${n} must be a number from ${t.min} to ${t.max}.` : null;
    case "boolean":
      return typeof e == "boolean" ? null : `${n} must be true or false.`;
    case "enum":
      return e === null && t.nullable || (t.caseless ? Bt(t.values, e) : t.values.find((s) => s === e)) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")}.`;
    case "shape": {
      if (e && typeof e == "object" && !Array.isArray(e)) {
        const o = ke(e);
        return o.ok ? null : `${n} is not a usable custom shape: ${o.message}`;
      }
      return Bt(t.values, e) !== void 0 ? null : `${n} must be one of: ${t.values.join(", ")} (or a custom shape {name, d, fillRule}).`;
    }
    case "list":
      return Array.isArray(e) && e.every((o) => typeof o == "string" && t.values.includes(o)) && new Set(e).size === e.length ? null : `${n} must be a list of different values from: ${t.values.join(", ")} (or an empty list).`;
    case "color":
      return typeof e == "string" && Je.test(e.trim()) ? null : `${n} must be a color such as #336699 or rgb(51, 102, 153).`;
    case "point":
      return j(e) && Object.keys(e).every((o) => o === "x" || o === "y") && [e.x, e.y].every((o) => typeof o == "number" && Number.isFinite(o) && Math.abs(o) <= 1e6) ? null : `${n} must be a point {x, y} with numbers from -1000000 to 1000000.`;
    case "object":
      return j(e) ? null : `${n} must be an object.`;
    case "lineStyles": {
      const o = `${n} must be a list of at most ${t.max} paragraph styles, each null or {fontSize (1 to 500), color, weight ("normal" or "bold")}.`;
      if (!Array.isArray(e) || e.length > t.max) return o;
      for (const s of e)
        if (s !== null && (!j(s) || !Object.keys(s).every((r) => r === "fontSize" || r === "color" || r === "weight") || s.fontSize !== void 0 && (typeof s.fontSize != "number" || !Number.isFinite(s.fontSize) || s.fontSize < 1 || s.fontSize > 500) || s.color !== void 0 && (typeof s.color != "string" || !Je.test(s.color.trim())) || s.weight !== void 0 && s.weight !== "normal" && s.weight !== "bold"))
          return o;
      return null;
    }
    case "url":
      return e === null && t.nullable || typeof e == "string" && e.length <= Nn && ls.test(e.trim()) ? null : `${n} must be an http or https address${t.nullable ? ", or null to remove it" : ""}.`;
    case "id":
      return e === null && t.nullable || typeof e == "string" && us.test(e) ? null : `${n} must be 1 to 64 letters, digits, _ or -${t.nullable ? ", or null" : ""}.`;
    case "custom":
      return t.check(e, n);
  }
}
function B(t) {
  switch (t.type) {
    case "string":
      return { type: t.nullable ? ["string", "null"] : "string", maxLength: t.maxLength, ...t.minLength ? { minLength: t.minLength } : {} };
    case "number":
      return { type: "number", minimum: t.min, maximum: t.max };
    case "boolean":
      return { type: "boolean" };
    case "enum":
      return t.nullable ? { type: ["string", "null"], enum: [...t.values, null] } : { type: "string", enum: [...t.values] };
    case "shape":
      return { oneOf: [{ type: "string", enum: [...t.values] }, hs()] };
    case "list":
      return { type: "array", items: { type: "string", enum: [...t.values] } };
    case "color":
      return { type: "string", maxLength: 64, description: "A CSS color, such as #336699." };
    case "point":
      return {
        type: "object",
        additionalProperties: !1,
        required: ["x", "y"],
        properties: { x: { type: "number" }, y: { type: "number" } }
      };
    case "object":
      return { type: "object" };
    case "lineStyles":
      return {
        type: "array",
        maxItems: t.max,
        items: {
          type: ["object", "null"],
          additionalProperties: !1,
          properties: {
            fontSize: { type: "number", minimum: 1, maximum: 500 },
            color: { type: "string", maxLength: 64 },
            weight: { type: "string", enum: ["normal", "bold"] }
          }
        }
      };
    case "url":
      return {
        type: t.nullable ? ["string", "null"] : "string",
        maxLength: Nn,
        pattern: "^https?://\\S+$",
        description: "An http or https address."
      };
    case "id":
      return { type: t.nullable ? ["string", "null"] : "string", pattern: "^[A-Za-z0-9_-]{1,64}$" };
    case "custom":
      return t.schema;
  }
}
function hs() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["name", "d"],
    description: "A custom shape: one SVG path (several closed parts and holes allowed, no markup), as shapes.generate or shapes.list return it.",
    properties: {
      name: { type: "string", minLength: 1, maxLength: Qt.maxName },
      d: { type: "string", minLength: 1, maxLength: Qt.maxInput, description: "Path data: commands and plain numbers only." },
      fillRule: { type: "string", enum: ["nonzero", "evenodd"], description: "evenodd when the shape has holes." },
      ref: {
        type: "object",
        additionalProperties: !1,
        required: ["id"],
        description: "The shape library entry it came from.",
        properties: { id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" }, name: { type: "string", maxLength: Qt.maxName } }
      }
    }
  };
}
function fs(t) {
  return Array.isArray(t.oneOf) && t.oneOf[0]?.type === "string" && t.oneOf[0]?.enum ? { ...t.oneOf[0], ...Object.fromEntries(Object.entries(t).filter(([e]) => e !== "oneOf")) } : t;
}
const ps = "#0b1220", kt = Object.freeze({ minRadius: 1, maxRadius: 60 }), ms = ["type", "angle", "center", "radius", "stops"], gs = ["offset", "color", "opacity"], ys = ["color", "radius", "opacity"], bs = (t) => typeof t == "number" && Number.isFinite(t), yt = (t, e, n) => bs(t) && t >= e && t <= n;
function ws(t, e) {
  if (!j(t)) return `${e} must be an object {offset, color, opacity?}.`;
  const n = Object.keys(t).find((s) => !gs.includes(s));
  if (n) return `${e} has an unknown field: ${n}.`;
  if (!yt(t.offset, 0, 1)) return `${e}.offset must be a number from 0 to 1.`;
  const o = z({ type: "color" }, t.color, `${e}.color`);
  return o || (t.opacity !== void 0 && !yt(t.opacity, 0, 1) ? `${e}.opacity must be a number from 0 to 1.` : null);
}
function jn(t, e) {
  const { minStops: n, maxStops: o } = le;
  if (!Array.isArray(t) || t.length < n || t.length > o)
    return `${e} must list ${n} to ${o} stops {offset, color, opacity?}.`;
  for (let s = 0; s < t.length; s++) {
    const r = ws(t[s], `${e}[${s}]`);
    if (r) return r;
    if (s > 0 && t[s].offset < t[s - 1].offset) return `${e} must be in ascending offset order (${e}[${s}] comes before the stop above it).`;
  }
  return null;
}
function xs(t, e) {
  if (t === null) return null;
  if (!j(t)) return `${e} must be a gradient {type, stops, angle?, center?, radius?}, or null to remove it.`;
  const n = Object.keys(t).find((r) => !ms.includes(r));
  if (n) return `${e} has an unknown field: ${n}.`;
  const o = z({ type: "enum", values: Sn }, t.type, `${e}.type`);
  if (o) return o;
  const s = jn(t.stops, `${e}.stops`);
  if (s) return s;
  if (t.type === "linear") {
    if (t.center !== void 0 || t.radius !== void 0) return `${e}: center and radius are for a radial gradient only.`;
    if (t.angle !== void 0 && !(Number.isInteger(t.angle) && t.angle >= 0 && t.angle <= 359))
      return `${e}.angle must be a whole number of degrees from 0 to 359.`;
  } else {
    if (t.angle !== void 0) return `${e}: angle is for a linear gradient only.`;
    if (t.center !== void 0) {
      const r = t.center;
      if (!j(r) || Object.keys(r).some((i) => i !== "x" && i !== "y") || !yt(r.x, 0, 1) || !yt(r.y, 0, 1))
        return `${e}.center must be {x, y}, each a number from 0 to 1.`;
    }
    if (t.radius !== void 0 && !yt(t.radius, 0.05, 1.5)) return `${e}.radius must be a number from 0.05 to 1.5.`;
  }
  return null;
}
function ks(t, e) {
  if (t === null) return null;
  if (!j(t)) return `${e} must be a glow {color, radius, opacity}, or null to remove it.`;
  const n = Object.keys(t).find((s) => !ys.includes(s));
  if (n) return `${e} has an unknown field: ${n}.`;
  const o = z({ type: "color" }, t.color, `${e}.color`);
  return o || (yt(t.radius, kt.minRadius, kt.maxRadius) ? yt(t.opacity, 0, 1) ? null : `${e}.opacity must be a number from 0 to 1.` : `${e}.radius must be a number from ${kt.minRadius} to ${kt.maxRadius}.`);
}
function Pn() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["offset", "color"],
    properties: {
      offset: { type: "number", minimum: 0, maximum: 1, description: "Where the stop sits, 0 to 1; stops in ascending order." },
      color: B({ type: "color" }),
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
function $s() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["type", "stops"],
    description: "A gradient fill that wins over backgroundColor (which stays the plain fallback color), or null to remove it. Linear: angle in whole degrees clockwise from left to right (90 runs top to bottom). Radial: center {x, y} and radius as shares of the note's box.",
    properties: {
      type: { type: "string", enum: [...Sn] },
      angle: { type: "integer", minimum: 0, maximum: 359 },
      center: {
        type: "object",
        additionalProperties: !1,
        required: ["x", "y"],
        properties: { x: { type: "number", minimum: 0, maximum: 1 }, y: { type: "number", minimum: 0, maximum: 1 } }
      },
      radius: { type: "number", minimum: 0.05, maximum: 1.5 },
      stops: { type: "array", minItems: le.minStops, maxItems: le.maxStops, items: Pn() }
    }
  };
}
function Ss() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["color", "radius", "opacity"],
    description: "A soft colored glow around the note's shape, or null to remove it.",
    properties: {
      color: B({ type: "color" }),
      radius: { type: "number", minimum: kt.minRadius, maximum: kt.maxRadius },
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
const vs = (t) => ({
  type: t.type,
  ...t.type === "linear" && t.angle !== void 0 ? { angle: t.angle } : {},
  ...t.type === "radial" && t.center ? { center: { x: t.center.x, y: t.center.y } } : {},
  ...t.type === "radial" && t.radius !== void 0 ? { radius: t.radius } : {},
  stops: t.stops.map((e) => ({ offset: e.offset, color: e.color.trim(), ...e.opacity !== void 0 ? { opacity: e.opacity } : {} }))
}), Lt = (t, e = (n) => n) => ({
  store: (n, o) => {
    o === null ? delete n[t] : n[t] = e(o);
  },
  read: (n) => n[t] ?? null
}), Me = {
  fillGradient: {
    spec: () => ({ type: "custom", check: xs, schema: $s() }),
    description: "A linear or radial gradient fill with 2 to 8 stops, or null to remove it. It wins over backgroundColor, which stays the plain fallback color (text contrast and flat exports use it).",
    ...Lt("fillGradient", vs)
  },
  elevation: {
    spec: () => ({ type: "enum", values: Do, nullable: !0 }),
    description: "A soft two-layer shadow under the note's shape, e0 (flat) to e4 (highest), or null for none.",
    ...Lt("elevation")
  },
  shadowColor: {
    spec: () => ({ type: "custom", check: (t, e) => t === null ? null : z({ type: "color" }, t, e), schema: { ...B({ type: "color" }), type: ["string", "null"] } }),
    description: `The color of the elevation shadow (default ${ps}), or null for the default.`,
    ...Lt("shadowColor", (t) => t.trim())
  },
  glow: {
    spec: () => ({ type: "custom", check: ks, schema: Ss() }),
    description: "A soft colored glow around the note's shape {color, radius 1 to 60, opacity 0 to 1}, or null to remove it.",
    ...Lt("glow", (t) => ({ color: t.color.trim(), radius: t.radius, opacity: t.opacity }))
  }
}, Ze = Object.keys(Me);
function Ri(t, e, n) {
  if (!Ze.some((s) => e[s] !== void 0)) return [];
  const o = { id: t };
  for (const s of Ze) {
    const r = Me[s].read(n);
    o[s] = r == null ? null : JSON.parse(JSON.stringify(r));
  }
  return [{ type: "onNodePaintChanged", data: o }];
}
const Os = {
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
function As(t) {
  if (typeof t != "string") return null;
  const e = t.trim().toLowerCase(), n = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(e);
  if (n) {
    const s = n[1].length <= 4 ? n[1].slice(0, 3).split("").map((r) => r + r).join("") : n[1].slice(0, 6);
    return [0, 2, 4].map((r) => parseInt(s.slice(r, r + 2), 16));
  }
  const o = /^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)/.exec(e);
  return o ? [o[1], o[2], o[3]].map((s) => Math.max(0, Math.min(255, Math.round(Number(s))))) : Os[e] ?? null;
}
function _s([t, e, n]) {
  return "#" + [t, e, n].map((o) => Math.round(o).toString(16).padStart(2, "0")).join("");
}
function Di(t) {
  const e = (t?.stops ?? []).map((o) => As(o.color)).filter((o) => o !== null);
  if (!e.length) return null;
  const n = e.reduce((o, s) => [o[0] + s[0], o[1] + s[1], o[2] + s[2]], [0, 0, 0]);
  return _s(n.map((o) => o / e.length));
}
function Fi(t = 90) {
  const e = t * Math.PI / 180, [n, o] = [Math.cos(e), Math.sin(e)], s = (Math.abs(n) + Math.abs(o)) / 2, r = (i) => Math.round(i * 1e4) / 1e4 + 0;
  return { x1: r(0.5 - n * s), y1: r(0.5 - o * s), x2: r(0.5 + n * s), y2: r(0.5 + o * s) };
}
const Yi = Object.freeze({
  fontSize: 14,
  fontFamily: "Arial, sans-serif",
  fontColor: "#000000",
  borderColor: "#cccccc",
  borderWidth: 1,
  backgroundColor: "#f0f0f0"
}), Is = Object.freeze({
  text: Object.freeze({
    shape: "rectangle",
    width: 270,
    height: 40,
    style: Object.freeze({
      opacity: 0,
      borderOpacity: 0,
      textOpacity: 1,
      backgroundColor: "#ffffff",
      foregroundColor: "#000000",
      fontSize: 20
    })
  }),
  sticky: Object.freeze({
    shape: "roundedrectangle",
    width: 160,
    height: 68,
    style: Object.freeze({
      borderOpacity: 0,
      borderWidth: 0,
      effect: "postItNote",
      backgroundColor: "#fdeea6",
      foregroundColor: "#1b1f1d"
    })
  })
}), Ms = ["section", "slot", "index", "manual"], Ts = /^[A-Za-z0-9_-]{1,64}$/, Es = /^[a-z0-9-]{1,40}$/, Ns = (t) => !!t && typeof t == "object" && !Array.isArray(t);
function Cn(t, e) {
  if (t === null) return null;
  if (!Ns(t)) return `${e} must be an object {section, slot, index?, manual?}, or null.`;
  const n = Object.keys(t).filter((o) => !Ms.includes(o));
  return n.length ? `${e} has an unknown field: ${n.join(", ")}.` : typeof t.section != "string" || !Ts.test(t.section) ? `${e}.section must be 1 to 64 letters, digits, _ or -.` : typeof t.slot != "string" || !Es.test(t.slot) ? `${e}.slot must be 1 to 40 of a-z, 0-9 and -.` : t.index !== void 0 && !(Number.isInteger(t.index) && t.index >= 0 && t.index <= 999) ? `${e}.index must be a whole number from 0 to 999.` : t.manual !== void 0 && typeof t.manual != "boolean" ? `${e}.manual must be true or false.` : null;
}
const js = (t) => t !== null && Cn(t, "part") === null, Qe = ["sourced", "unsourced", "changed"], tn = ["url", "doc"], Ps = ["id", "text", "display", "value", "status", "source"], Cs = ["kind", "ref", "title"], Ls = /^[A-Za-z0-9_-]{1,64}$/, en = 12, te = (t) => !!t && typeof t == "object" && !Array.isArray(t), zt = (t, e) => typeof t == "string" && t.length <= e;
function Ln(t, e) {
  if (t === null) return null;
  if (!te(t)) return `${e} must be an object {facts: [...]}, or null.`;
  const n = Object.keys(t).filter((o) => o !== "facts");
  if (n.length) return `${e} has an unknown field: ${n.join(", ")}.`;
  if (!Array.isArray(t.facts) || t.facts.length < 1 || t.facts.length > en) return `${e}.facts must list 1 to ${en} facts.`;
  for (const [o, s] of t.facts.entries()) {
    const r = `${e}.facts[${o}]`;
    if (!te(s)) return `${r} must be an object {id, display, status, text?, value?, source?}.`;
    const i = Object.keys(s).filter((u) => !Ps.includes(u));
    if (i.length) return `${r} has an unknown field: ${i.join(", ")}.`;
    if (typeof s.id != "string" || !Ls.test(s.id)) return `${r}.id must be 1 to 64 letters, digits, _ or -.`;
    if (!zt(s.display, 80) || !s.display) return `${r}.display must be the number as printed, 1 to 80 characters.`;
    if (!Qe.includes(s.status)) return `${r}.status must be one of ${Qe.join(", ")}.`;
    if (s.text !== void 0 && !zt(s.text, 300)) return `${r}.text must be at most 300 characters.`;
    if (s.value !== void 0 && !(typeof s.value == "number" && Number.isFinite(s.value))) return `${r}.value must be a number.`;
    if (s.source !== void 0) {
      const u = s.source;
      if (!te(u) || !tn.includes(u.kind)) return `${r}.source must be an object whose kind is one of ${tn.join(", ")}.`;
      const y = Object.keys(u).filter((p) => !Cs.includes(p));
      if (y.length) return `${r}.source has an unknown field: ${y.join(", ")}.`;
      if (u.ref !== void 0 && !zt(u.ref, 2e3)) return `${r}.source.ref must be at most 2000 characters.`;
      if (u.title !== void 0 && !zt(u.title, 200)) return `${r}.source.title must be at most 200 characters.`;
    }
  }
  return null;
}
const zs = (t) => t !== null && Ln(t, "cite") === null, nn = (t) => JSON.parse(JSON.stringify(t)), ye = Object.freeze({
  color: "showColorTab",
  text: "showTextTab",
  shape: "showShapeTab",
  picture: "showImageTab",
  effects: "showEffectTab",
  ask: "showAITab"
}), on = Object.keys(ye);
function zn(t) {
  const { x: e, y: n, width: o, height: s } = t, r = t.rotationAngle || 0;
  if (!r) return { minX: e, minY: n, maxX: e + o, maxY: n + s };
  const i = e + o / 2, u = n + s / 2, y = r * Math.PI / 180, p = Math.cos(y), m = Math.sin(y);
  let a = 1 / 0, c = 1 / 0, d = -1 / 0, x = -1 / 0;
  for (const [f, b] of [[e, n], [e + o, n], [e + o, n + s], [e, n + s]]) {
    const $ = f - i, A = b - u, I = i + $ * p - A * m, l = u + $ * m + A * p;
    a = Math.min(a, I), c = Math.min(c, l), d = Math.max(d, I), x = Math.max(x, l);
  }
  const k = (f) => Math.round(f * 1e6) / 1e6;
  return { minX: k(a), minY: k(c), maxX: k(d), maxY: k(x) };
}
function Rs(t, e) {
  if (e.length < 2) return [];
  const n = e.map(zn), o = Math.min(...n.map((p) => p.minX)), s = Math.max(...n.map((p) => p.maxX)), r = Math.min(...n.map((p) => p.minY)), i = Math.max(...n.map((p) => p.maxY)), u = (o + s) / 2, y = (r + i) / 2;
  return e.map((p, m) => {
    const a = n[m];
    let { x: c, y: d } = p;
    return t === "left" ? c += o - a.minX : t === "right" ? c += s - a.maxX : t === "centerH" ? c += u - (a.minX + a.maxX) / 2 : t === "top" ? d += r - a.minY : t === "bottom" ? d += i - a.maxY : t === "middle" && (d += y - (a.minY + a.maxY) / 2), { id: p.id, x: c, y: d };
  });
}
function Ds(t, e) {
  if (e.length < 3) return [];
  const n = e.map((c, d) => ({ box: c, index: d, b: zn(c) })), o = t === "horizontal", s = (c) => o ? c.b.minX : c.b.minY, r = (c) => o ? c.b.maxX - c.b.minX : c.b.maxY - c.b.minY, i = [...n].sort((c, d) => s(c) - s(d) || c.index - d.index), u = s(i[0]), p = (i.reduce((c, d) => Math.max(c, s(d) + r(d)), -1 / 0) - u - i.reduce((c, d) => c + r(d), 0)) / (i.length - 1), m = /* @__PURE__ */ new Map();
  let a = u;
  for (const c of i) {
    const d = a - s(c);
    m.set(c.index, {
      id: c.box.id,
      x: o ? c.box.x + d : c.box.x,
      y: o ? c.box.y : c.box.y + d
    }), a += r(c) + p;
  }
  return n.map((c) => m.get(c.index));
}
function qt(t, e, n) {
  const o = Math.min(t.x + t.width + n - e.x, e.x + e.width + n - t.x), s = Math.min(t.y + t.height + n - e.y, e.y + e.height + n - t.y);
  return o > 0 && s > 0 ? { x: o, y: s } : null;
}
const Fs = 4e6;
function Ys(t, e, { gap: n = 20 } = {}) {
  const o = t.map((m) => ({ ...m })), s = e.map((m) => ({ ...m })), r = (m, a, c, d, x) => {
    const k = m.x + m.width / 2 - (a.x + a.width / 2), f = m.y + m.height / 2 - (a.y + a.height / 2);
    c.y <= c.x ? m.y += (f > 0 || f === 0 && x > 0 ? 1 : -1) * c.y * d : m.x += (k > 0 || k === 0 && x > 0 ? 1 : -1) * c.x * d;
  }, i = Math.max(1, o.length * (s.length + o.length / 2)), u = Math.max(1, Math.min(1e3, Math.floor(Fs / i)));
  let y = !1;
  for (let m = 0; m < u; m += 1) {
    let a = !1;
    for (let c = 0; c < o.length; c += 1) {
      for (const d of s) {
        const x = qt(o[c], d, n);
        x && (r(o[c], d, x, 1, 1), a = !0);
      }
      for (let d = c + 1; d < o.length; d += 1) {
        const x = qt(o[c], o[d], n);
        x && (r(o[c], o[d], x, 0.5, -1), r(o[d], o[c], x, 0.5, 1), a = !0);
      }
    }
    if (!a) {
      y = !0;
      break;
    }
  }
  const p = (m) => Math.round(m * 100) / 100;
  for (const m of o)
    m.x = p(m.x), m.y = p(m.y);
  return y || Gs(o, s, n), o.map(({ id: m, x: a, y: c }) => ({ id: m, x: a, y: c }));
}
function Gs(t, e, n) {
  const o = [...e], s = [];
  for (const d of t)
    o.some((x) => qt(d, x, n)) ? s.push(d) : o.push(d);
  if (!s.length) return;
  const r = Math.min(...t.map((d) => d.x)), i = o.length ? Math.max(...o.map((d) => d.y + d.height)) + n : Math.min(...t.map((d) => d.y)), u = o.length ? Math.max(...o.map((d) => d.x + d.width)) : r, y = s.reduce((d, x) => d + (x.width + n) * (x.height + n), 0), p = Math.max(u - r, Math.sqrt(y) * 1.5, ...s.map((d) => d.width));
  let m = r, a = i, c = 0;
  for (const d of s)
    m > r && m + d.width > r + p && (m = r, a += c + n, c = 0), d.x = m, d.y = a, m += d.width + n, c = Math.max(c, d.height);
}
function Bs(t, e, { gap: n = 48, obstacles: o = [] } = {}) {
  if (!t.length) return [];
  const s = new Map(t.map((l) => [l.id, l])), r = new Map(t.map((l) => [l.id, []])), i = new Map(t.map((l) => [l.id, 0]));
  for (const [l, h] of e)
    !s.has(l) || !s.has(h) || l === h || (r.get(l).push(h), i.set(h, i.get(h) + 1));
  const u = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), p = [], m = (l) => {
    p.push(l), y.set(l, 0), u.set(l, []);
    const h = [l];
    for (; h.length; ) {
      const g = h.shift();
      for (const w of r.get(g))
        y.has(w) || (y.set(w, y.get(g) + 1), u.set(w, []), u.get(g).push(w), h.push(w));
    }
  };
  for (const l of t) i.get(l.id) === 0 && !y.has(l.id) && m(l.id);
  for (const l of t) y.has(l.id) || m(l.id);
  const a = [];
  for (const l of t) {
    const h = y.get(l.id);
    a[h] = Math.max(a[h] ?? 0, l.height);
  }
  const c = Math.min(...t.map((l) => l.x)), d = Math.min(...t.map((l) => l.y)), x = [];
  a.forEach((l, h) => {
    x[h] = h === 0 ? d : x[h - 1] + a[h - 1] + n;
  });
  const k = /* @__PURE__ */ new Map(), f = (l) => {
    const h = u.get(l), g = h.reduce((v, _) => v + f(_), 0) + n * Math.max(0, h.length - 1), w = Math.max(s.get(l).width, g);
    return k.set(l, w), w;
  }, b = /* @__PURE__ */ new Map(), $ = (l, h) => {
    const g = s.get(l), w = u.get(l), v = k.get(l), _ = x[y.get(l)];
    if (!w.length) {
      b.set(l, { id: l, x: h + (v - g.width) / 2, y: _ });
      return;
    }
    const M = w.reduce((N, F) => N + k.get(F), 0) + n * (w.length - 1);
    let E = h + (v - M) / 2;
    for (const N of w)
      $(N, E), E += k.get(N) + n;
    const D = b.get(w[0]), C = b.get(w[w.length - 1]), P = (D.x + s.get(w[0]).width / 2 + C.x + s.get(w[w.length - 1]).width / 2) / 2, O = Math.min(Math.max(P - g.width / 2, h), h + v - g.width);
    b.set(l, { id: l, x: O, y: _ });
  };
  let A = c;
  for (const l of p) {
    const h = f(l);
    $(l, A), A += h + n;
  }
  const I = t.map((l) => b.get(l.id));
  return qs(t, I, o, n);
}
function qs(t, e, n, o) {
  if (!n.length) return e;
  let s = 0;
  for (let r = 0; r <= n.length; r += 1) {
    let i = 0;
    if (e.forEach((u, y) => {
      const p = { ...t[y], x: u.x, y: u.y + s };
      for (const m of n)
        qt(p, m, o) && (i = Math.max(i, m.y + m.height + o - p.y));
    }), !i) break;
    s += i;
  }
  return s ? e.map((r) => ({ ...r, y: r.y + s })) : e;
}
const Us = ["svg", "fit", "align", "tokens"];
function Ws(t, e) {
  if (t === null) return null;
  if (!j(t)) return `${e} must be an object {svg, fit?, align?, tokens?}, or null.`;
  const n = Object.keys(t).filter((s) => !Us.includes(s));
  if (n.length) return `${e} has an unknown field: ${n.join(", ")}.`;
  if (t.fit !== void 0 && !he.includes(t.fit)) return `${e}.fit must be one of: ${he.join(", ")}.`;
  if (t.align !== void 0 && !fe.includes(t.align)) return `${e}.align must be one of: ${fe.join(", ")}.`;
  if (t.tokens !== void 0) {
    if (!j(t.tokens)) return `${e}.tokens must be an object of token names and colors.`;
    const s = Object.entries(t.tokens);
    if (s.length > H.maxTokens) return `${e}.tokens may name at most ${H.maxTokens} tokens.`;
    for (const [r, i] of s) {
      if (!H.tokenName.test(r)) return `${e}.tokens has the name "${r.slice(0, 40)}"; a token name is 1 to 24 of a-z, 0-9 and -, starting with a letter.`;
      const u = z({ type: "color" }, i, `${e}.tokens.${r}`);
      if (u) return u;
    }
  }
  if (typeof t.svg != "string") return `${e}.svg must be SVG markup: one <svg> element.`;
  const o = Mn(t.svg);
  return o.ok ? null : `${e}.svg is not usable: ${o.message}`;
}
function Hs() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["svg"],
    properties: {
      svg: {
        type: "string",
        maxLength: H.maxChars,
        description: "One <svg> element with a viewBox: paths, shapes, gradients, clip paths, masks and filters only. No script, style, class, text, image or links outside it."
      },
      fit: { type: "string", enum: [...he], description: "meet shows it whole (the default), slice fills the note and crops, none stretches." },
      align: { type: "string", enum: [...fe], description: "Where it sits when it does not fill the note (default xMidYMid)." },
      tokens: {
        type: "object",
        description: "Colors for the markup's token slots (data-sb-token-fill, -stroke, -stop), by token name.",
        additionalProperties: { type: "string", maxLength: 64 }
      }
    }
  };
}
function Xs() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["section", "slot"],
    properties: {
      section: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" },
      slot: { type: "string", pattern: "^[a-z0-9-]{1,40}$" },
      index: { type: "integer", minimum: 0, maximum: 999 },
      manual: { type: "boolean" }
    }
  };
}
function Ks() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["facts"],
    properties: {
      facts: {
        type: "array",
        minItems: 1,
        maxItems: 12,
        items: {
          type: "object",
          additionalProperties: !1,
          required: ["id", "display", "status"],
          properties: {
            id: { type: "string", pattern: "^[A-Za-z0-9_-]{1,64}$" },
            display: { type: "string", minLength: 1, maxLength: 80 },
            status: { type: "string", enum: ["sourced", "unsourced", "changed"] },
            text: { type: "string", maxLength: 300 },
            value: { type: "number" },
            source: {
              type: "object",
              additionalProperties: !1,
              required: ["kind"],
              properties: { kind: { type: "string", enum: ["url", "doc"] }, ref: { type: "string", maxLength: 2e3 }, title: { type: "string", maxLength: 200 } }
            }
          }
        }
      }
    }
  };
}
const Vs = {
  artwork: {
    spec: () => ({ type: "custom", check: Ws, schema: Hs() }),
    description: "Vector artwork that fills the note: {svg, fit?, align?, tokens?}. The markup is checked and kept as drawn; tokens recolor its token slots. null takes it off. Reads give its fit, alignment, tokens, viewBox and size, not the markup.",
    store: (t, e) => {
      if (e === null) {
        delete t.svgContent, delete t.artwork;
        return;
      }
      const n = Mn(e.svg);
      if (!n.ok) return;
      const o = {
        fit: e.fit ?? "meet",
        align: e.align ?? "xMidYMid",
        tokens: Object.fromEntries(Object.entries(e.tokens ?? {}).map(([s, r]) => [s, r.trim()])),
        viewBox: n.viewBox,
        v: 1
      };
      t.svgContent = n.svg, t.artwork = o;
    },
    read: (t) => {
      const e = t.artwork;
      return !j(e) || typeof t.svgContent != "string" ? null : { fit: e.fit, align: e.align, tokens: { ...e.tokens || {} }, viewBox: Array.isArray(e.viewBox) ? [...e.viewBox] : null, chars: t.svgContent.length };
    }
  },
  role: {
    spec: () => ({ type: "enum", values: Ye, nullable: !0 }),
    description: "What the note is in an infographic (title, stat, chart-mark, icon, art, source and so on). Kept in exports so design tools and screen readers can find it. null for none.",
    store: (t, e) => {
      e === null ? delete t.sbRole : t.sbRole = e;
    },
    read: (t) => Ye.includes(t.sbRole) ? t.sbRole : null
  },
  part: {
    spec: () => ({ type: "custom", check: Cn, schema: Xs() }),
    description: "Which section of an infographic component the note belongs to, and its slot there: {section, slot, index?, manual?}. manual: a person placed it by hand, so a reflow keeps it. null for none.",
    store: (t, e) => {
      e === null ? delete t.sbPart : t.sbPart = { section: e.section, slot: e.slot, ...e.index !== void 0 ? { index: e.index } : {}, ...e.manual !== void 0 ? { manual: e.manual } : {} };
    },
    read: (t) => js(t.sbPart) ? { ...t.sbPart } : null
  },
  cite: {
    spec: () => ({ type: "custom", check: Ln, schema: Ks() }),
    description: "The facts the note shows and where each comes from: {facts: [{id, display, status (sourced, unsourced or changed), text?, value?, source? {kind url or doc, ref?, title?}}]}, 1 to 12 facts. Kept, copied and exported with the note; the engine never reads it. null for none.",
    store: (t, e) => {
      e === null ? delete t.cite : t.cite = nn(e);
    },
    read: (t) => zs(t.cite) ? nn(t.cite) : null
  }
};
function Gi(t, e, n) {
  const o = [];
  return e.artwork !== void 0 && o.push({ type: "onNodeArtworkChanged", data: { id: t, svgContent: n.svgContent ?? null, artwork: n.artwork ?? null } }), e.role !== void 0 && o.push({ type: "onNodeOptionsChanged", data: { id: t, options: { sbRole: n.sbRole ?? null } } }), e.part !== void 0 && o.push({ type: "onNodeOptionsChanged", data: { id: t, options: { sbPart: n.sbPart ?? null } } }), e.cite !== void 0 && o.push({ type: "onNodeOptionsChanged", data: { id: t, options: { cite: n.cite ?? null } } }), o;
}
const V = (t) => ({
  store: (e, n) => {
    e[t] = n;
  },
  read: (e) => e[t]
}), Js = ["solid", "dashed", "dotted", "combo"], Zs = Object.freeze(["dropShadow", "blur", "outline", "postItNote", "pencil"]), Qs = ["front", "back"], tr = ["left", "middle", "right"], er = ["top", "middle", "bottom"], nr = 50, L = {
  text: { spec: () => ({ type: "string", maxLength: 1e4 }), description: "The note's text.", ...V("text") },
  shape: {
    spec: (t) => ({ type: "shape", values: t.shapes }),
    description: "A shape registered with the engine (custom shapes read back as custom:<name>).",
    store: (t, e, n) => {
      if (delete t.ink, e && typeof e == "object") {
        const s = ke(e);
        s.ok && uo(t, s.shape);
        return;
      }
      const o = Bt(n.shapes, e);
      t.shape = o, t.vectorPath = o, t.shapeHint = o, delete t.fillRule, delete t.textBox, delete t.shapeRef;
    },
    // A custom outline reads as its name, never its (long) path.
    // A named shape (or a shapeHint like "rect") reads as itself, even when
    // the note also stores its drawn path.
    read: (t) => {
      const e = String(t.shape || t.shapeHint || t.vectorPath || "rectangle");
      if (e === "custom" || /^[Mm]/.test(e.trim())) {
        const n = t.shapeRef?.name;
        return typeof n == "string" && n ? `custom:${n}` : "custom";
      }
      return e;
    }
  },
  x: {
    spec: () => ({ type: "number", min: -1e6, max: 1e6 }),
    description: "Left edge on the canvas.",
    store: (t, e) => {
      t.xPos = e, delete t.x;
    },
    read: (t) => Number(t.xPos ?? t.x ?? 0)
  },
  y: {
    spec: () => ({ type: "number", min: -1e6, max: 1e6 }),
    description: "Top edge on the canvas.",
    store: (t, e) => {
      t.yPos = e, delete t.y;
    },
    read: (t) => Number(t.yPos ?? t.y ?? 0)
  },
  width: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Width in canvas units.", ...V("width") },
  height: { spec: () => ({ type: "number", min: 20, max: 5e3 }), description: "Height in canvas units.", ...V("height") },
  rotationAngle: {
    spec: () => ({ type: "number", min: -360, max: 360 }),
    description: "Rotation in degrees.",
    store: (t, e) => {
      t.rotate = { ...t.rotate || {}, rotationAngle: e }, delete t.rotationAngle;
    },
    read: (t) => Number(t.rotate?.rotationAngle ?? 0)
  },
  backgroundColor: { spec: () => ({ type: "color" }), description: "Fill color.", ...V("backgroundColor") },
  foregroundColor: {
    spec: () => ({ type: "color" }),
    description: "Text color.",
    store: (t, e) => {
      t.foregroundColor = e, t.fontColor = e;
    },
    read: (t) => t.fontColor ?? t.foregroundColor
  },
  borderColor: { spec: () => ({ type: "color" }), description: "Border color.", ...V("borderColor") },
  borderWidth: { spec: () => ({ type: "number", min: 0, max: 100 }), description: "Border width.", ...V("borderWidth") },
  borderOpacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Border opacity from 0 to 1.", ...V("borderOpacity") },
  borderStyle: {
    spec: () => ({ type: "enum", values: Js }),
    description: "Border line style.",
    ...V("borderStyle")
  },
  opacity: { spec: () => ({ type: "number", min: 0, max: 1 }), description: "Note opacity from 0 to 1.", ...V("opacity") },
  fontFamily: {
    spec: (t) => ({ type: "enum", values: t.fonts, caseless: !0 }),
    description: "A font this instance offers.",
    store: (t, e, n) => {
      t.fontFamily = Bt(n.fonts, e);
    },
    read: (t) => t.fontFamily
  },
  fontSize: { spec: () => ({ type: "number", min: 1, max: 500 }), description: "Font size.", ...V("fontSize") },
  textXAlign: { spec: () => ({ type: "enum", values: tr }), description: "Horizontal text alignment.", ...V("textXAlign") },
  textYAlign: { spec: () => ({ type: "enum", values: er }), description: "Vertical text alignment.", ...V("textYAlign") },
  textOffset: {
    spec: () => ({ type: "point" }),
    description: "Moves the words from where their alignment puts them, in canvas units: {x: 0, y: 24} lowers them 24 (room for an icon above centered words). {x: 0, y: 0} for none.",
    store: (t, e) => {
      !e.x && !e.y ? delete t.textOffset : t.textOffset = { x: e.x, y: e.y };
    },
    read: (t) => ({ x: Number(t.textOffset?.x) || 0, y: Number(t.textOffset?.y) || 0 })
  },
  textLines: {
    spec: () => ({ type: "lineStyles", max: nr }),
    description: "A style per paragraph of the words (the text split at line breaks), in order: null keeps the note's own, or {fontSize, color, weight} (a title above smaller lines in one note). An empty list styles every paragraph alike.",
    store: (t, e) => {
      e.length ? t.textLines = e.map((n) => n ? { ...n } : null) : delete t.textLines;
    },
    read: (t) => Array.isArray(t.textLines) ? t.textLines : []
  },
  animation: {
    spec: (t) => ({ type: "enum", values: t.animations, nullable: !0 }),
    description: "An entrance or looping animation, or null for none.",
    store: (t, e) => {
      t.animations = { ...t.animations || {}, vect: e ?? null };
    },
    read: (t) => t.animations?.vect ?? null
  },
  textOpacity: {
    spec: () => ({ type: "number", min: 0, max: 1 }),
    description: "Text opacity from 0 to 1.",
    store: (t, e) => {
      t.textOpacity = e;
    },
    // A note with none stored draws its text fully opaque (Node's default).
    read: (t) => t.textOpacity ?? 1
  },
  link: {
    spec: () => ({ type: "url", nullable: !0 }),
    description: "A web address the note opens (http or https), or null to remove it.",
    store: (t, e) => {
      e === null ? delete t.link : t.link = { show: !0, type: "url", data: `${e}`.trim() };
    },
    read: (t) => t.link?.show && t.link.type === "url" ? t.link.data : null
  },
  effect: {
    spec: (t) => ({ type: "enum", values: t.effects, nullable: !0 }),
    description: "A note effect such as dropShadow or postItNote, or null for none.",
    store: (t, e) => {
      t.filters = { ...t.filters || {}, vect: e ?? null };
    },
    read: (t) => t.filters?.vect ?? null
  },
  groupId: {
    spec: () => ({ type: "id", nullable: !0 }),
    description: "Notes sharing a groupId select and move as one group; null takes the note out of its group.",
    store: (t, e) => {
      e === null ? delete t.groupId : t.groupId = e;
    },
    read: (t) => t.groupId ?? null
  },
  templateCategory: {
    spec: () => ({ type: "string", minLength: 1, maxLength: 200, nullable: !0 }),
    description: "Only when asked to make a note a template's category heading: names the bucket the template's AI conversation files notes under, and presentations skip the note. Not for grouping or labeling notes by theme (use groupId or text). null makes it an ordinary note.",
    store: (t, e) => {
      e === null ? (t.isCategory = !1, delete t.categoryName) : (t.isCategory = !0, t.categoryName = `${e}`.trim());
    },
    // Read the way the template conversation reads it: a category has a name.
    read: (t) => t.isCategory === !0 && t.categoryName ? t.categoryName : null
  },
  hiddenControls: {
    spec: () => ({ type: "list", values: on }),
    description: "Controls left off this note's style bar: color (fill and border), text (text color, size, alignment, font), shape, picture, effects, ask. The list replaces the note's whole list, so to hide one more, send the ones already hidden (the summary lists them) plus it. An empty list shows them all. Chat and exec can still change the note.",
    store: (t, e) => {
      for (const [n, o] of Object.entries(ye)) t[o] = !e.includes(n);
    },
    read: (t) => on.filter((e) => t[ye[e]] === !1)
  },
  locked: {
    spec: () => ({ type: "boolean" }),
    description: "A locked note cannot be moved, changed or deleted until it is unlocked.",
    store: (t, e) => {
      t.isLocked = e;
    },
    read: (t) => t.isLocked === !0
  },
  // Infographic keys (docs/infographics-engine-contract.md): paint is builder X's, type and
  // artwork builder Y's. Each lives in its own file so the two never edit this table.
  ...Me,
  ...Tn,
  ...Vs
}, Pt = {
  order: {
    spec: { type: "enum", values: Qs },
    description: "Bring the note to the front or send it to the back."
  }
}, or = [...Object.keys(L), ...Object.keys(Pt)], sr = /* @__PURE__ */ new Set(["text", "shape", "x", "y", "width", "height"]), Te = Object.keys(L).filter((t) => !sr.has(t)), At = [
  "add_nodes",
  "update_nodes",
  "delete_nodes",
  "duplicate_nodes",
  "connect_nodes",
  "disconnect_nodes",
  "update_connections",
  "arrange_nodes",
  "update_slate",
  "tidy_ink"
], Xt = {
  add_nodes: ["kind", "count", "shape", "preset", "text", "ids", "x", "y", "width", "height", "placement", "style", "media", "photo", "ink"],
  update_nodes: ["kind", "target", "changes"],
  delete_nodes: ["kind", "target"],
  duplicate_nodes: ["kind", "target", "offset", "ids"],
  connect_nodes: ["kind", "from", "to", "ids", "style"],
  disconnect_nodes: ["kind", "from", "to", "connectionIds"],
  update_connections: ["kind", "from", "to", "connectionIds", "changes"],
  arrange_nodes: ["kind", "target", "layout", "gap"],
  update_slate: ["kind", "changes"],
  tidy_ink: ["kind", "target", "ids"]
}, Rn = ["left", "right", "above", "below", "center"], Dn = ["row", "column", "grid"], rr = ["align-left", "align-center", "align-right", "align-top", "align-middle", "align-bottom"], ir = ["distribute-horizontal", "distribute-vertical"], Ee = ["row", "column", "grid", "circle", ...rr, ...ir, "tidy", "tree"], Ne = ["text", "sticky"], ar = 75, cr = Object.freeze({ x: 20, y: 20 }), dr = Object.freeze({
  operationsPerPlan: 50,
  notesPerAdd: 20,
  notesPerSlate: 1e3,
  connectorsPerOperation: 400,
  connectorsPerSlate: 5e3
}), ee = /^(?!__free_)[A-Za-z0-9_-]{1,64}$/, sn = 200, lr = Object.freeze([
  "Manrope",
  "Arial",
  "Times New Roman",
  "Georgia",
  "Courier Prime",
  "Indie Flower",
  "Abril Fatface",
  "Bangers",
  "Caveat",
  "EB Garamond",
  "Fredoka One",
  "Graduate",
  "Gravitas One",
  "IBM Plex Mono",
  "IBM Plex Sans",
  "IBM Plex Serif",
  "Lemon",
  "Lora",
  "Nixie One",
  "Noto Sans",
  "Open Sans",
  "Poppins",
  "PT Sans",
  "PT Sans Narrow",
  "PT Serif",
  "Permanent Marker",
  "Rammetto One",
  "Roboto",
  "Roboto Condensed",
  "Roboto Mono",
  "Roboto Slab",
  "Rubik",
  "Titan One",
  "Urbanist",
  // The presentation styles' faces (a slate that wears a style draws its notes in them).
  "Anton",
  "Space Grotesk",
  "Fraunces",
  "Inter"
]);
function Kt(t = {}) {
  return {
    shapes: [...t.shapes ?? ho()],
    fonts: [...t.fonts ?? lr],
    animations: Object.keys(as()),
    effects: [...Zs]
  };
}
function Vt(t = {}) {
  return { ...dr, ...t.limits || {} };
}
class Y extends Error {
  constructor(e, n, o, s) {
    super(o), this.name = "OperationPlanError", this.code = e, this.status = n, s && (this.details = s);
  }
}
const ur = ["bezier", "orthogonal", "straight", "linear", "curved"], hr = ["cubic", "quadratic"], fr = ["solid", "dashed", "dotted"], pr = ["follow", "pinned"], rn = ["follow", "pinned", "top", "right", "bottom", "left"], ft = {
  label: { spec: { type: "string", maxLength: 500 }, description: "Text shown on the connector." },
  lineColor: { spec: { type: "color" }, description: "Line color." },
  lineWidth: { spec: { type: "number", min: 0.1, max: 100 }, description: "Line width." },
  lineOpacity: { spec: { type: "number", min: 0, max: 1 }, description: "Line opacity from 0 to 1." },
  lineType: { spec: { type: "enum", values: ur }, description: "Path style." },
  lineCurveType: { spec: { type: "enum", values: hr }, description: "Curve type." },
  lineCurviness: { spec: { type: "number", min: 0, max: 1 }, description: "How much the line bends." },
  lineDash: { spec: { type: "enum", values: fr }, description: "Solid, dashed or dotted line." },
  labelPosition: {
    spec: { type: "number", min: 0.05, max: 0.95 },
    description: "Where the label sits along the line, from near its start (0.05) to near its end (0.95); the middle (0.5) when unset."
  },
  showParentArrow: { spec: { type: "boolean" }, description: "Arrowhead at the starting note." },
  showChildArrow: { spec: { type: "boolean" }, description: "Arrowhead at the far end." },
  ends: {
    spec: { type: "enum", values: pr },
    description: "Both ends that are on notes: follow (each end takes the shortest way round its note as things move) or pinned (each end stays at the spot on its note's edge that faces the line's other end, where a following end sits)."
  },
  fromEnd: {
    spec: { type: "enum", values: rn },
    description: "The starting end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side."
  },
  toEnd: {
    spec: { type: "enum", values: rn },
    description: "The far end: follow, pinned (at the spot on the note's edge facing the line's other end), or pinned to the middle of the note's top, right, bottom or left side. Not for a free end."
  },
  toNote: {
    spec: { type: "string", minLength: 1, maxLength: 200 },
    description: "Reconnect the far end to this note (its id). A free end is attached to it. The connector keeps its id."
  },
  fromNote: {
    spec: { type: "string", minLength: 1, maxLength: 200 },
    description: "Reconnect the starting end to this note (its id); the connector then belongs to that note and keeps its id."
  },
  toPoint: {
    spec: { type: "point" },
    description: "Leave the far end free at this point on the canvas (a saved point that stays put). Detaches it from its note if it is on one; moves it if it is already free.",
    field: "targetPoint"
  },
  fromPoint: {
    spec: { type: "point" },
    description: "Leave the starting end free at this point. The connector then belongs to the note at its far end, its arrows kept as drawn. A connector keeps at least one end on a note."
  }
}, je = ["ends", "fromEnd", "toEnd", "toNote", "fromNote", "toPoint", "fromPoint"], Pe = Object.keys(ft).filter((t) => !je.includes(t)), ne = { lineColor: "#333333", lineWidth: 3, lineType: "bezier" }, jt = "__free_", Fn = ["linear", "radial"], Yn = ["horizontal", "vertical", "diagonal"], Ce = ["cover", "contain", "repeat"], Ut = 0.8, Gn = Object.freeze({ maxOpacity: 0.3, minFrequency: 0.2, maxFrequency: 2, maxSeed: 9999 }), Bn = Object.freeze({ minRadius: 20, maxRadius: 5e3, maxCoordinate: 1e6 }), qn = /^(https:\/\/[A-Za-z0-9.-]+(:\d{1,5})?(\/[A-Za-z0-9._~!$&*+,;=:@%\/?#-]*)?|\/(?!\/)[A-Za-z0-9._~%\/-]+)$/, Un = 2e3;
function mr(t) {
  return typeof t == "string" && t.length <= Un && qn.test(t) && !/(^|\/)\.\.(\/|$)/.test(t);
}
const Rt = (t) => ({
  store: (e, n) => {
    e.options[t] = n;
  }
}), an = (t) => ({
  store: (e, n) => {
    e.options.viewPort = { ...e.options.viewPort || {}, [t]: n };
  }
}), St = {
  name: { spec: { type: "string", minLength: 1, maxLength: 200 }, description: "The slate's name.", ...Rt("name") },
  description: { spec: { type: "string", maxLength: 5e3 }, description: "The slate's description.", ...Rt("description") },
  background: {
    spec: { type: "object" },
    description: "Canvas background: {color, gradient?: {type, colors or stops, direction?, angle?}} or {color, picture: {url, fit?, dim?}}, either with grain? {opacity, frequency?, seed?} and glows? (up to 4 {x, y, radius, color, opacity} in canvas units). A picture is an https address or a file this app stored; dim (0 to 0.8) lays the color over it so notes stay readable.",
    store: (t, e) => {
      const n = { ...t.options.containerStyle || {}, ...vr(e) };
      delete n.backgroundEffect;
      for (const s of Object.keys(n)) n[s] === void 0 && delete n[s];
      t.options.containerStyle = n;
      const o = t.options.style;
      if (j(o) && typeof o.id == "string") {
        const s = { ...j(o.overrides) ? o.overrides : {}, bg: e.color }, r = Or(e);
        r ? s.background = r : delete s.background, t.options.style = { ...o, overrides: s };
      }
    }
  },
  style: {
    spec: { type: "object" },
    description: "The style the slate wears, as a record: {id, overrides?: {bg?, palette?, fonts?: {display?, body?}}, v?}, or null to take it off. The look itself lives in the slate's background, its notes and its style art (real notes the app writes with the style); sent alone, the app wears the whole style.",
    store: (t, e) => {
      e === null ? delete t.options.style : t.options.style = e;
    }
  },
  mindMapMode: {
    spec: { type: "boolean" },
    description: "Mind map mode: the slate's style colors notes by their depth in the connected tree.",
    ...Rt("mindMapMode")
  },
  autoResizeNodesBasedOnText: {
    spec: { type: "boolean" },
    description: "Notes grow to fit their text while it is typed.",
    ...Rt("autoResizeNodesBasedOnText")
  },
  showGrid: { spec: { type: "boolean" }, description: "Show the grid behind the canvas.", ...an("showGrid") },
  snapToObjects: { spec: { type: "boolean" }, description: "A dragged note snaps to the edges of its neighbors.", ...an("snapToObjects") },
  defaultLineColor: {
    spec: { type: "color" },
    description: "The slate's line color: every connector and every note's line color takes it, as the Colors panel does.",
    store: (t, e) => {
      t.options.defaultLineColor = e;
      for (const n of t.nodes) {
        n.options.lineColor = e;
        for (const o of n.relationships.associations) o.lineColor = e;
      }
    }
  },
  // The infographic record (docs/infographics-engine-contract.md 4.5, builder Y): the app owns
  // its schema; the engine checks only that it is plain JSON of a bounded size, and never reads it.
  infographic: {
    spec: { type: "custom", check: gr, schema: { type: ["object", "null"], description: "The infographic record the app keeps for this slate (its own schema), or null." } },
    description: "The infographic this slate is: the app's record of its sections, facts and theme, or null when it is an ordinary slate.",
    store: (t, e) => {
      e === null ? delete t.options.infographic : t.options.infographic = JSON.parse(JSON.stringify(e));
    }
  }
}, cn = 2e5;
function be(t, e = 0) {
  if (e > 64) return !1;
  if (t === null || typeof t == "boolean" || typeof t == "string") return !0;
  if (typeof t == "number") return Number.isFinite(t);
  if (Array.isArray(t)) return t.every((n) => be(n, e + 1));
  if (typeof t == "object") {
    const n = Object.getPrototypeOf(t);
    return n !== Object.prototype && n !== null ? !1 : Object.values(t).every((o) => be(o, e + 1));
  }
  return !1;
}
function gr(t, e) {
  return t === null ? null : !j(t) || !be(t) ? `${e} must be an object of plain JSON values, or null.` : JSON.stringify(t).length > cn ? `${e} must be at most ${cn} characters as JSON.` : null;
}
function Wn(t, e) {
  if (!j(t)) return [`${e} must be an object {color, gradient?}.`];
  const n = [];
  for (const s of Object.keys(t))
    ["color", "gradient", "picture", "grain", "glows"].includes(s) || n.push(`${e} has an unknown field: ${s}.`);
  t.grain !== void 0 && n.push(...yr(t.grain, `${e}.grain`)), t.glows !== void 0 && n.push(...br(t.glows, `${e}.glows`));
  const o = z({ type: "color" }, t.color, `${e}.color`);
  if (o && n.push(o), t.gradient !== void 0 && t.picture !== void 0 && n.push(`${e} is a gradient or a picture, not both.`), t.picture !== void 0 && n.push(...wr(t.picture, `${e}.picture`)), t.gradient !== void 0) {
    const s = t.gradient;
    if (!j(s)) return [...n, `${e}.gradient must be an object {type, colors or stops, direction?, angle?}.`];
    for (const i of Object.keys(s))
      ["type", "colors", "stops", "direction", "angle"].includes(i) || n.push(`${e}.gradient has an unknown field: ${i}.`);
    if (s.stops !== void 0) {
      const i = jn(s.stops, `${e}.gradient.stops`);
      i && n.push(i);
    }
    s.angle !== void 0 && (typeof s.angle != "number" || !Number.isInteger(s.angle) || s.angle < 0 || s.angle > 359) && n.push(`${e}.gradient.angle must be a whole number of degrees from 0 to 359.`);
    const r = z({ type: "enum", values: Fn }, s.type, `${e}.gradient.type`);
    if (r && n.push(r), s.direction !== void 0) {
      const i = z({ type: "enum", values: Yn }, s.direction, `${e}.gradient.direction`);
      i && n.push(i);
    }
    s.colors === void 0 && s.stops !== void 0 || (!Array.isArray(s.colors) || s.colors.length < 2 || s.colors.length > 8 ? n.push(`${e}.gradient.colors must list 2 to 8 colors.`) : s.colors.forEach((i, u) => {
      const y = z({ type: "color" }, i, `${e}.gradient.colors[${u}]`);
      y && n.push(y);
    }));
  }
  return n;
}
function yr(t, e) {
  if (!j(t)) return [`${e} must be an object {opacity, frequency?, seed?}.`];
  const n = [];
  for (const u of Object.keys(t)) ["opacity", "frequency", "seed"].includes(u) || n.push(`${e} has an unknown field: ${u}.`);
  const { maxOpacity: o, minFrequency: s, maxFrequency: r, maxSeed: i } = Gn;
  return (typeof t.opacity != "number" || !Number.isFinite(t.opacity) || t.opacity < 0 || t.opacity > o) && n.push(`${e}.opacity must be a number from 0 to ${o}.`), t.frequency !== void 0 && (typeof t.frequency != "number" || !Number.isFinite(t.frequency) || t.frequency < s || t.frequency > r) && n.push(`${e}.frequency must be a number from ${s} to ${r}.`), t.seed !== void 0 && !(Number.isInteger(t.seed) && t.seed >= 0 && t.seed <= i) && n.push(`${e}.seed must be a whole number from 0 to ${i}.`), n;
}
function br(t, e) {
  if (!Array.isArray(t) || t.length > ue) return [`${e} must list at most ${ue} glows {x, y, radius, color, opacity}.`];
  const n = [], { minRadius: o, maxRadius: s, maxCoordinate: r } = Bn, i = (u) => typeof u == "number" && Number.isFinite(u);
  return t.forEach((u, y) => {
    const p = `${e}[${y}]`;
    if (!j(u)) {
      n.push(`${p} must be an object {x, y, radius, color, opacity}.`);
      return;
    }
    for (const a of Object.keys(u)) ["x", "y", "radius", "color", "opacity"].includes(a) || n.push(`${p} has an unknown field: ${a}.`);
    (!i(u.x) || !i(u.y) || Math.abs(u.x) > r || Math.abs(u.y) > r) && n.push(`${p}.x and ${p}.y must be numbers from -${r} to ${r}.`), (!i(u.radius) || u.radius < o || u.radius > s) && n.push(`${p}.radius must be a number from ${o} to ${s}.`);
    const m = z({ type: "color" }, u.color, `${p}.color`);
    m && n.push(m), (!i(u.opacity) || u.opacity < 0 || u.opacity > 1) && n.push(`${p}.opacity must be a number from 0 to 1.`);
  }), n;
}
function wr(t, e) {
  if (!j(t)) return [`${e} must be an object {url, fit?, dim?}.`];
  const n = [];
  for (const o of Object.keys(t))
    ["url", "fit", "dim"].includes(o) || n.push(`${e} has an unknown field: ${o}.`);
  if (mr(t.url) || n.push(`${e}.url must be an https address or a file this app stored (a path such as /files/...).`), t.fit !== void 0) {
    const o = z({ type: "enum", values: Ce }, t.fit, `${e}.fit`);
    o && n.push(o);
  }
  return t.dim !== void 0 && (typeof t.dim != "number" || !Number.isFinite(t.dim) || t.dim < 0 || t.dim > Ut) && n.push(`${e}.dim must be a number from 0 to ${Ut}.`), n;
}
const xr = /^[a-z][a-z-]{0,39}$/, kr = ["bg", "palette", "fonts", "background"];
function $r(t, e, n) {
  if (t === null) return [];
  if (!j(t)) return [`${e} must be an object {id, overrides?, v?} or null.`];
  const o = [];
  for (const r of Object.keys(t))
    ["id", "overrides", "v"].includes(r) || o.push(`${e} has an unknown field: ${r}.`);
  (typeof t.id != "string" || !xr.test(t.id)) && o.push(`${e}.id must be a style name (lowercase letters and hyphens, at most 40).`), t.v !== void 0 && (typeof t.v != "number" || !Number.isInteger(t.v) || t.v < 1 || t.v > 1e3) && o.push(`${e}.v must be a whole number from 1 to 1000.`);
  const s = t.overrides;
  if (s === void 0) return o;
  if (!j(s)) return [...o, `${e}.overrides must be an object.`];
  for (const r of Object.keys(s))
    kr.includes(r) || o.push(`${e}.overrides has an unknown field: ${r}.`);
  if (s.bg !== void 0) {
    const r = z({ type: "color" }, s.bg, `${e}.overrides.bg`);
    r && o.push(r);
  }
  if (s.background !== void 0) {
    const r = s.background, i = `${e}.overrides.background`;
    if (!j(r) || Object.keys(r).length !== 1 || !["gradient", "picture"].includes(Object.keys(r)[0]))
      o.push(`${i} must be {gradient} or {picture}.`);
    else {
      const u = typeof s.bg == "string" ? s.bg : "#ffffff";
      o.push(...Wn({ color: u, ...r }, i).filter((y) => !y.startsWith(`${i}.color`)));
    }
  }
  if (s.palette !== void 0 && (!Array.isArray(s.palette) || s.palette.length < 1 || s.palette.length > 12 ? o.push(`${e}.overrides.palette must list 1 to 12 colors.`) : s.palette.forEach((r, i) => {
    const u = typeof r == "string" ? r.split("-") : [r];
    u.length > 2 && o.push(`${e}.overrides.palette[${i}] must be a color or a "from-to" pair.`);
    for (const y of u) {
      const p = z({ type: "color" }, y, `${e}.overrides.palette[${i}]`);
      if (p) {
        o.push(p);
        break;
      }
    }
  })), s.fonts !== void 0)
    if (!j(s.fonts)) o.push(`${e}.overrides.fonts must be an object {display?, body?}.`);
    else
      for (const [r, i] of Object.entries(s.fonts))
        r !== "display" && r !== "body" ? o.push(`${e}.overrides.fonts has an unknown field: ${r}.`) : (typeof i != "string" || !n.some((u) => u.toLowerCase() === i.toLowerCase())) && o.push(`${e}.overrides.fonts.${r} must be a font this instance offers.`);
  return o;
}
const Sr = (t) => {
  const e = (t % 180 + 180) % 180;
  return e < 22.5 || e >= 157.5 ? "vertical" : e >= 67.5 && e < 112.5 ? "horizontal" : "diagonal";
};
function vr(t) {
  const e = t.gradient, n = t.picture, o = typeof e?.angle == "number" ? e.angle : void 0, s = Array.isArray(e?.stops) ? e.stops.map((r) => ({ offset: r.offset, color: r.color, ...r.opacity !== void 0 ? { opacity: r.opacity } : {} })) : void 0;
  return {
    backgroundColor: t.color,
    backgroundColorAsGradient: !!e,
    backgroundGradientType: e?.type ?? "linear",
    // An older reader draws the colors evenly spaced: with stops they are the stops' colors.
    backgroundGradientColors: e?.colors ?? s?.map((r) => r.color) ?? [],
    backgroundGradientStops: s,
    backgroundGrain: t.grain ? { ...t.grain } : void 0,
    backgroundGlows: t.glows?.length ? t.glows.map((r) => ({ ...r })) : void 0,
    backgroundGradientStrategy: e?.direction ?? (o !== void 0 ? Sr(o) : "horizontal"),
    backgroundGradientAngle: e?.type === "linear" ? o : void 0,
    backgroundImage: n?.url,
    backgroundSize: n ? n.fit ?? "cover" : void 0,
    backgroundDim: n && n.dim ? n.dim : void 0
  };
}
function Or(t) {
  if (t.picture) {
    const { url: e, fit: n = "cover", dim: o = 0 } = t.picture;
    return { picture: { url: e, fit: n, dim: o } };
  }
  if (t.gradient) {
    const { type: e, colors: n, stops: o, angle: s } = t.gradient;
    return {
      gradient: {
        type: e,
        ...n ? { colors: [...n] } : {},
        ...o ? { stops: o.map((r) => ({ ...r })) } : {},
        ...e === "linear" && typeof s == "number" ? { angle: s } : {}
      }
    };
  }
  return null;
}
function Hn() {
  return {
    type: ["object", "null"],
    additionalProperties: !1,
    required: ["id"],
    properties: {
      id: { type: "string", pattern: "^[a-z][a-z-]{0,39}$" },
      v: { type: "integer", minimum: 1, maximum: 1e3 },
      overrides: {
        type: "object",
        additionalProperties: !1,
        properties: {
          bg: B({ type: "color" }),
          palette: { type: "array", minItems: 1, maxItems: 12, items: { type: "string", maxLength: 64 } },
          fonts: { type: "object", additionalProperties: !1, properties: { display: { type: "string" }, body: { type: "string" } } },
          background: {
            type: "object",
            description: "The background beside bg: {gradient} or {picture}, as background takes them.",
            additionalProperties: !1,
            minProperties: 1,
            maxProperties: 1,
            properties: { gradient: Xn(), picture: Kn() }
          }
        }
      }
    }
  };
}
function Xn() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["type"],
    description: "colors (spaced evenly) or stops (each at its own offset); stops win when both are given.",
    properties: {
      type: { type: "string", enum: [...Fn] },
      colors: { type: "array", minItems: 2, maxItems: 8, items: B({ type: "color" }) },
      stops: { type: "array", minItems: 2, maxItems: 8, items: Pn() },
      direction: { type: "string", enum: [...Yn] },
      angle: { type: "integer", minimum: 0, maximum: 359, description: "Degrees, as CSS: 0 runs bottom to top, 90 left to right. Linear only." }
    }
  };
}
function Kn() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["url"],
    properties: {
      url: { type: "string", maxLength: Un, pattern: qn.source, description: "An https address, or a file this app stored (/files/...)." },
      fit: { type: "string", enum: [...Ce], description: "cover fills the canvas, contain shows the whole picture, repeat tiles it." },
      dim: { type: "number", minimum: 0, maximum: Ut, description: "How much of the color is laid over the picture, so notes stay readable." }
    }
  };
}
function Vn() {
  return {
    type: "object",
    additionalProperties: !1,
    required: ["color"],
    properties: {
      color: B({ type: "color" }),
      gradient: Xn(),
      picture: Kn(),
      grain: Ar(),
      glows: { type: "array", maxItems: ue, items: _r() }
    }
  };
}
function Ar() {
  const { maxOpacity: t, minFrequency: e, maxFrequency: n, maxSeed: o } = Gn;
  return {
    type: "object",
    additionalProperties: !1,
    required: ["opacity"],
    description: "Paper grain over the background. 0.05 to 0.1 reads as print.",
    properties: {
      opacity: { type: "number", minimum: 0, maximum: t },
      frequency: { type: "number", minimum: e, maximum: n, description: "Grain size: higher is finer (default 0.9)." },
      seed: { type: "integer", minimum: 0, maximum: o }
    }
  };
}
function _r() {
  const { minRadius: t, maxRadius: e } = Bn;
  return {
    type: "object",
    additionalProperties: !1,
    required: ["x", "y", "radius", "color", "opacity"],
    description: "A soft radial glow on the background, its center and radius in canvas units.",
    properties: {
      x: { type: "number" },
      y: { type: "number" },
      radius: { type: "number", minimum: t, maximum: e },
      color: B({ type: "color" }),
      opacity: { type: "number", minimum: 0, maximum: 1 }
    }
  };
}
function Ir(t) {
  const e = Mr(t);
  if (!e) return null;
  const n = j(t?.backgroundGrain) ? { ...t.backgroundGrain } : void 0, o = Array.isArray(t?.backgroundGlows) && t.backgroundGlows.length ? t.backgroundGlows.map((s) => ({ ...s })) : void 0;
  return { ...e, ...n ? { grain: n } : {}, ...o ? { glows: o } : {} };
}
function Mr(t) {
  if (!t?.backgroundColor) return null;
  const e = t.backgroundGradientColors;
  if (!t.backgroundColorAsGradient || !Array.isArray(e) || e.length < 2) {
    if (typeof t.backgroundImage == "string" && t.backgroundImage) {
      const r = Ce.includes(t.backgroundSize) ? t.backgroundSize : "cover", i = typeof t.backgroundDim == "number" && t.backgroundDim > 0 ? Math.min(t.backgroundDim, Ut) : 0;
      return { color: t.backgroundColor, picture: { url: t.backgroundImage, fit: r, dim: i } };
    }
    return { color: t.backgroundColor };
  }
  const n = t.backgroundGradientType ?? "linear", o = n === "linear" && typeof t.backgroundGradientAngle == "number" ? t.backgroundGradientAngle : void 0, s = Array.isArray(t.backgroundGradientStops) && t.backgroundGradientStops.length > 1 ? t.backgroundGradientStops.map((r) => ({ ...r })) : void 0;
  return {
    color: t.backgroundColor,
    gradient: {
      type: n,
      colors: [...e],
      ...s ? { stops: s } : {},
      direction: t.backgroundGradientStrategy ?? "horizontal",
      ...o !== void 0 ? { angle: o } : {}
    }
  };
}
const Tr = ["ids", "text", "match", "all", "within", "groupId"], Er = ["ids", "text", "within", "groupId"];
function mt(t, e) {
  if (!j(t)) return [`${e} must be a selector such as {ids: [...]}, {text}, {within}, {groupId} or {all: true}.`];
  const n = [];
  for (const s of Object.keys(t))
    Tr.includes(s) || n.push(`${e} has an unknown field: ${s}.`);
  const o = Er.filter((s) => t[s] !== void 0);
  if (o.length > 1 && n.push(`${e} must name notes one way, not by ${o.join(" and ")}.`), !o.length && t.all !== !0 && n.push(`${e} must name notes by ids, text, within, groupId or all: true.`), t.ids !== void 0 && (!Array.isArray(t.ids) || !t.ids.length || t.ids.some((s) => typeof s != "string" || !s)) && n.push(`${e}.ids must be a list of note ids.`), t.text !== void 0 && (typeof t.text != "string" || !t.text.trim()) && n.push(`${e}.text must be the text of a note.`), t.match !== void 0) {
    t.text === void 0 && n.push(`${e}.match goes with text.`);
    const s = z({ type: "enum", values: ["exact", "contains"] }, t.match, `${e}.match`);
    s && n.push(s);
  }
  if (t.all !== void 0 && t.all !== !0 && n.push(`${e}.all must be true when given.`), t.groupId !== void 0 && (typeof t.groupId != "string" || !t.groupId) && n.push(`${e}.groupId must be a group id.`), t.within !== void 0) {
    const s = t.within;
    j(s) && Object.keys(s).every((i) => ["x", "y", "width", "height"].includes(i)) && ["x", "y", "width", "height"].every((i) => typeof s[i] == "number" && Number.isFinite(s[i])) && s.width > 0 && s.height > 0 || n.push(`${e}.within must be {x, y, width, height} with a positive width and height.`);
  }
  return n;
}
function Jn() {
  return {
    type: "object",
    additionalProperties: !1,
    description: 'Name notes one way: ids, text (the whole text, ignoring case and extra spaces; match: "contains" to search), within a rectangle, groupId, or all: true. A text selector matching several notes also needs all: true.',
    properties: {
      ids: { type: "array", minItems: 1, items: { type: "string" } },
      text: { type: "string" },
      match: { type: "string", enum: ["exact", "contains"] },
      all: { type: "boolean", enum: [!0] },
      within: {
        type: "object",
        additionalProperties: !1,
        required: ["x", "y", "width", "height"],
        properties: { x: { type: "number" }, y: { type: "number" }, width: { type: "number" }, height: { type: "number" } }
      },
      groupId: { type: "string" }
    }
  };
}
const rt = Object.freeze({ urlLength: 2e3, dimension: 1e4, altLength: 300 }), Nr = 320, jr = /^(?:https:\/\/[^\s"'<>]+|\/(?:files|sbimages)\/(?!.*(?:\.\.|%2e%2e))[^\s"'<>\\]+)$/i, vt = (t) => typeof t == "number" && Number.isFinite(t) && t >= 1 && t <= rt.dimension ? Math.round(t) : void 0, Pr = (t, e) => typeof t != "string" ? void 0 : t.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, e) || void 0;
function Zn(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the photo's url, width and height." };
  const e = t, n = Object.keys(e).filter((i) => !["url", "width", "height", "alt"].includes(i));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  if (typeof e.url != "string" || e.url.length > rt.urlLength || !jr.test(e.url))
    return { ok: !1, message: "url must be an https address or a photo this app stored (/files/... or /sbimages/...)." };
  const o = vt(e.width), s = vt(e.height);
  if (!o || !s) return { ok: !1, message: `width and height must be numbers from 1 to ${rt.dimension}.` };
  if (e.alt !== void 0 && (typeof e.alt != "string" || e.alt.length > rt.altLength))
    return { ok: !1, message: `alt must be text of at most ${rt.altLength} characters.` };
  const r = Pr(e.alt, rt.altLength);
  return { ok: !0, photo: { url: e.url, width: o, height: s, ...r ? { alt: r } : {} } };
}
function Cr(t, e) {
  const n = vt(t) ?? 1, o = vt(e) ?? 1, s = Nr / Math.max(n, o);
  return { width: Math.max(20, Math.round(n * s)), height: Math.max(20, Math.round(o * s)) };
}
function Lr(t, e) {
  t.photo = { ...e }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.image = e.url, t.imageOrigWidth = e.width, t.imageOrigHeight = e.height, t.imageFit = "cover", t.showTextTab = !1;
}
function zr(t) {
  const e = t?.photo;
  if (!e || typeof e != "object" || typeof t.image != "string" || !t.image) return null;
  const n = vt(e.width), o = vt(e.height);
  return !n || !o ? null : { url: t.image, width: n, height: o, ...typeof e.alt == "string" && e.alt ? { alt: e.alt } : {} };
}
const Qn = ["pen", "highlighter"];
function to(t) {
  const e = t?.ink;
  return !!e && typeof e == "object" && Array.isArray(e.points) && Qn.includes(e.tool);
}
const J = Object.freeze({ points: 2e3, minSize: 1, maxSize: 64, coordinate: 1e6 }), Nt = Object.freeze({ color: "#1f2937", penSize: 4, highlighterSize: 18, highlighterOpacity: 0.35 }), Rr = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i, X = (t, e = 1) => {
  const n = 10 ** e;
  return Math.round(t * n) / n;
}, gt = (t) => typeof t == "number" && Number.isFinite(t);
function eo(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return { ok: !1, message: "must be an object with the stroke's points." };
  const e = t, n = Object.keys(e).filter((p) => !["points", "tool", "color", "size"].includes(p));
  if (n.length) return { ok: !1, message: `has fields it does not take: ${n.join(", ")}.` };
  const o = e.tool === void 0 ? "pen" : e.tool;
  if (!Qn.includes(o)) return { ok: !1, message: "tool must be pen or highlighter." };
  const s = e.color === void 0 ? Nt.color : e.color;
  if (typeof s != "string" || !Rr.test(s)) return { ok: !1, message: "color must be a hex color such as #1f2937." };
  const r = o === "highlighter" ? Nt.highlighterSize : Nt.penSize, i = e.size === void 0 ? r : e.size;
  if (!gt(i) || i < J.minSize || i > J.maxSize)
    return { ok: !1, message: `size must be a number from ${J.minSize} to ${J.maxSize}.` };
  const u = e.points;
  if (!Array.isArray(u) || u.length < 1 || u.length > J.points)
    return { ok: !1, message: `points must be a list of 1 to ${J.points} points, each [x, y] or [x, y, pressure].` };
  const y = [];
  for (const p of u) {
    if (!Array.isArray(p) || p.length < 2 || p.length > 3 || !p.every(gt))
      return { ok: !1, message: "each point must be [x, y] or [x, y, pressure], all numbers." };
    const [m, a, c = 0.5] = p;
    if (Math.abs(m) > J.coordinate || Math.abs(a) > J.coordinate)
      return { ok: !1, message: `each point must lie within ${J.coordinate} of the origin.` };
    if (c < 0 || c > 1) return { ok: !1, message: "pressure must be from 0 to 1." };
    y.push([m, a, c]);
  }
  return { ok: !0, ink: { tool: o, color: s.toLowerCase(), size: i, points: y } };
}
function Jt(t, e = 1) {
  if (t.length <= 2) return t.slice();
  const n = [t[0]];
  for (let o = 1; o < t.length - 1; o += 1) {
    const s = n[n.length - 1];
    Math.hypot(t[o][0] - s[0], t[o][1] - s[1]) >= e && n.push(t[o]);
  }
  return n.push(t[t.length - 1]), n;
}
const Dt = (t, e, n) => t === "highlighter" ? e / 2 : Math.max(0.5, e / 2 * (0.5 + n));
function Dr(t) {
  return t.length < 3 ? t : t.map((e, n) => {
    if (n === 0 || n === t.length - 1) return e;
    const o = t[n - 1], s = t[n + 1];
    return [(o[0] + 2 * e[0] + s[0]) / 4, (o[1] + 2 * e[1] + s[1]) / 4, e[2]];
  });
}
function Fr(t, e, n = "pen") {
  const o = Dr(Jt(t, Math.max(0.5, e / 8))), s = (x, k, f, b, $ = 8) => Array.from({ length: $ + 1 }, (A, I) => {
    const l = b + Math.PI * I / $;
    return [x + Math.cos(l) * f, k + Math.sin(l) * f];
  }), r = o[0], i = o[o.length - 1];
  if (o.length < 2 || o.every((x) => Math.hypot(x[0] - r[0], x[1] - r[1]) < 0.5)) {
    const x = Dt(n, e, r[2]);
    return [...s(r[0], r[1], x, 0, 12), ...s(r[0], r[1], x, Math.PI, 12).slice(1, -1)];
  }
  const u = [], y = [];
  o.forEach((x, k) => {
    const f = o[Math.max(0, k - 1)], b = o[Math.min(o.length - 1, k + 1)];
    let $ = b[0] - f[0], A = b[1] - f[1];
    const I = Math.hypot($, A) || 1;
    $ /= I, A /= I;
    const l = Dt(n, e, x[2]);
    u.push([x[0] - A * l, x[1] + $ * l]), y.push([x[0] + A * l, x[1] - $ * l]);
  });
  const p = (x, k) => Math.atan2(k[1] - x[1], k[0] - x[0]), m = p(o[o.length - 2], i) + Math.PI / 2, a = p(o[1], r) + Math.PI / 2, c = s(i[0], i[1], Dt(n, e, i[2]), m).slice(1, -1), d = s(r[0], r[1], Dt(n, e, r[2]), a).slice(1, -1);
  return [...u, ...c, ...y.reverse(), ...d];
}
function dn(t, e = 0, n = 0) {
  const o = t.length;
  if (o < 3) return "";
  const s = (p) => t[(p + o) % o], r = (p, m) => [(p[0] + m[0]) / 2 - e, (p[1] + m[1]) / 2 - n], i = (p) => `${X(p, 2)}`, u = r(s(0), s(1)), y = [`M${i(u[0])} ${i(u[1])}`];
  for (let p = 1; p <= o; p += 1) {
    const m = s(p), a = r(s(p), s(p + 1));
    y.push(`Q${i(m[0] - e)} ${i(m[1] - n)} ${i(a[0])} ${i(a[1])}`);
  }
  return y.join("") + "Z";
}
function Yr(t) {
  let e = 1 / 0, n = 1 / 0, o = -1 / 0, s = -1 / 0;
  for (const [r, i] of t)
    r < e && (e = r), i < n && (n = i), r > o && (o = r), i > s && (s = i);
  return { x: e, y: n, width: Math.max(o - e, 1), height: Math.max(s - n, 1) };
}
function no(t) {
  const e = Jt(t.points, 0.5), n = Fr(e, t.size, t.tool), o = fo(dn(n)), s = X(o.x, 2), r = X(o.y, 2), i = X(Math.max(o.width, 1), 2), u = X(Math.max(o.height, 1), 2), y = { x: s, y: r, width: i, height: u };
  return Gr(y, t, { x: s, y: r, width: i, height: u }, dn(n, s, r)), { x: s, y: r, width: i, height: u, options: y };
}
function Gr(t, e, n, o) {
  const s = [];
  for (const [r, i, u] of Jt(e.points, 0.5)) s.push(X(r - n.x), X(i - n.y), X(u, 2));
  t.ink = { tool: e.tool, size: e.size, points: s, w: n.width, h: n.height }, t.text = "", t.shape = "custom", t.shapeHint = "custom", t.vectorPath = o, t.fillRule = "nonzero", t.textBox = null, t.backgroundColor = e.color, t.borderWidth = 0, t.borderColor = e.color, t.borderOpacity = 0, t.opacity = e.tool === "highlighter" ? Nt.highlighterOpacity : 1, t.filters = { vect: null, text: null }, t.showTextTab = !1, t.showShapeTab = !1, t.showAITab = !1, t.showImageTab = !1;
}
function oo(t) {
  if (!to(t)) return null;
  const e = t.ink, n = gt(e.w) && e.w > 0 && gt(t.width) ? t.width / e.w : 1, o = gt(e.h) && e.h > 0 && gt(t.height) ? t.height / e.h : 1, s = Number(t.xPos ?? t.x ?? 0) || 0, r = Number(t.yPos ?? t.y ?? 0) || 0, i = [];
  for (let u = 0; u + 2 < e.points.length; u += 3) {
    const y = gt(e.points[u + 2]) ? e.points[u + 2] : 0.5;
    i.push([X(s + e.points[u] * n), X(r + e.points[u + 1] * o), y]);
  }
  return { tool: e.tool, color: typeof t.backgroundColor == "string" ? t.backgroundColor : Nt.color, size: e.size, points: i };
}
function Br(t) {
  const e = Jt(t, 1);
  if (e.length < 2) return null;
  const n = e.map((l) => [l[0], l[1]]), o = Yr(n), s = Math.hypot(o.width, o.height);
  if (s < 12) return null;
  let r = 0;
  for (let l = 1; l < n.length; l += 1) r += Math.hypot(n[l][0] - n[l - 1][0], n[l][1] - n[l - 1][1]);
  const i = n[0], u = n[n.length - 1], y = Math.hypot(u[0] - i[0], u[1] - i[1]);
  if (y >= 0.92 * r) return { shape: "line", ...o, from: i, to: u };
  if (y > Math.max(0.25 * s, 24) || n.length < 8) return null;
  const p = 2 * (o.width + o.height);
  if (r > 1.6 * p) return null;
  const m = r / 48, a = [[n[0][0], n[0][1]]];
  let c = 0;
  for (let l = 1; l < n.length; l += 1) {
    let [h, g] = n[l - 1];
    const [w, v] = n[l];
    let _ = Math.hypot(w - h, v - g);
    for (; _ > 0 && c + _ >= m; ) {
      const M = (m - c) / _;
      h += (w - h) * M, g += (v - g) * M, a.push([h, g]), _ = Math.hypot(w - h, v - g), c = 0;
    }
    c += _;
  }
  const d = a.length;
  if (d < 8) return null;
  const x = [], k = Math.max(2, Math.round(d / 16));
  for (let l = 0; l < d; l += 1) {
    const h = a[(l - k + d) % d], g = a[l], w = a[(l + k) % d], v = [g[0] - h[0], g[1] - h[1]], _ = [w[0] - g[0], w[1] - g[1]], M = v[0] * _[0] + v[1] * _[1];
    Math.acos(Math.max(-1, Math.min(1, M / ((Math.hypot(v[0], v[1]) || 1) * (Math.hypot(_[0], _[1]) || 1))))) > 0.95 && x.push(l);
  }
  const f = [];
  x.forEach((l, h) => {
    (h === 0 || l - x[h - 1] > k) && f.push(l);
  }), f.length > 1 && f[0] + d - f[f.length - 1] <= k && f.pop();
  const b = f.length;
  let $ = 0;
  for (let l = 0; l < d; l += 1) {
    const [h, g] = a[l], [w, v] = a[(l + 1) % d];
    $ += h * v - w * g;
  }
  const A = Math.abs($) / 2 / (o.width * o.height), I = (l) => ({ shape: l, ...o });
  return b <= 1 && A > 0.62 && A < 0.92 ? I("ellipse") : b === 3 && A < 0.7 ? I("triangle") : b === 4 && A < 0.7 && f.filter((h) => {
    const [g, w] = a[h], v = o.x + o.width / 2, _ = o.y + o.height / 2;
    return Math.abs(g - v) < o.width * 0.2 || Math.abs(w - _) < o.height * 0.2;
  }).length >= 3 ? I("diamond") : b >= 3 && b <= 5 && A >= 0.78 ? I("rectangle") : b <= 2 && A > 0.62 && A < 0.92 ? I("ellipse") : null;
}
function qr(t) {
  const e = oo(t);
  if (!e || e.tool !== "pen") return null;
  const n = Br(e.points);
  if (!n) return null;
  const o = typeof t.groupId == "string" && t.groupId ? { groupId: t.groupId } : {};
  if (n.shape === "line") {
    const i = e.points.reduce((y, p) => y + p[2], 0) / e.points.length;
    return { ...no({ tool: "pen", color: e.color, size: e.size, points: [[...n.from, i], [...n.to, i]] }).options, ...o };
  }
  const s = Math.max(20, X(n.width)), r = Math.max(20, X(n.height));
  return {
    ...o,
    x: X(n.x + (n.width - s) / 2),
    y: X(n.y + (n.height - r) / 2),
    width: s,
    height: r,
    text: "",
    shape: n.shape,
    vectorPath: n.shape,
    shapeHint: n.shape,
    backgroundColor: "#ffffff",
    borderColor: e.color,
    borderWidth: Math.min(8, Math.max(1, Math.round(e.size / 2))),
    borderOpacity: 1,
    borderStyle: "solid",
    opacity: 1,
    fontFamily: "Manrope",
    fontSize: 20,
    fontColor: "#000000",
    foregroundColor: "#000000",
    textXAlign: "middle",
    textYAlign: "middle",
    lineColor: e.color,
    lineWidth: 3,
    filters: { vect: null, text: null },
    animations: { vect: null, text: null }
  };
}
const Ur = /\b(theme|background|canvas|palette|gradient|recolor|colour|color scheme)\b/i, so = /\b(clear|replace|reset|start over|delete all|remove all)\b/i;
function Mt(t, e, n, o, s, { required: r = !0, plural: i = `${o}s` } = {}) {
  const u = [];
  if (t === void 0 && !r) return u;
  if (!j(t) || r && !Object.keys(t).length)
    return [r ? `${n} requires at least one ${o}.` : `${n} ${i} must be an object.`];
  const y = Object.keys(t).filter((p) => !e.includes(p));
  y.length && u.push(`${n} contains unsupported ${i}: ${y.join(", ")}.`);
  for (const [p, m] of Object.entries(t))
    e.includes(p) && s(p, m, u);
  return u;
}
function ln(t, e) {
  return (n, o, s) => {
    const r = Pt[n]?.spec ?? L[n].spec(t), i = z(r, o, `${e} ${n}`);
    i && s.push(i);
  };
}
function un(t) {
  return (e, n, o) => {
    const s = z(ft[e].spec, n, `${t} ${e}`);
    s && o.push(s);
  };
}
function nt(t) {
  return Array.isArray(t) && t.length > 0 && t.every((e) => typeof e == "string" && e.length > 0);
}
function Wr(t, e = {}) {
  const n = Kt(e), o = Vt(e), s = e.userMessage || "";
  if (!j(t)) return { valid: !1, errors: ["The operation plan must be an object."] };
  const r = [];
  for (const a of Object.keys(t))
    a !== "message" && a !== "operations" && r.push(`The plan has an unknown field: ${a}.`);
  (typeof t.message != "string" || !t.message.trim()) && r.push("A natural completion message is required."), !Array.isArray(t.operations) || t.operations.length === 0 ? r.push("At least one slate operation is required.") : t.operations.length > o.operationsPerPlan && r.push(`A plan cannot contain more than ${o.operationsPerPlan} operations.`);
  const i = !!e.existingNodeIds?.length, u = new Set((e.existingNodeIds || []).filter(Boolean)), y = !!e.existingConnectionIds?.length, p = new Set((e.existingConnectionIds || []).filter(Boolean)), m = (a, c) => {
    i && j(a) && Array.isArray(a.ids) && a.ids.some((d) => !u.has(d)) && r.push(`${c} references notes that are not in the slate.`);
  };
  return (Array.isArray(t.operations) ? t.operations : []).forEach((a, c) => {
    const d = `Operation ${c + 1}`;
    if (!j(a) || !At.includes(a.kind)) {
      r.push(`${d} has an unsupported kind.`);
      return;
    }
    const x = Xt[a.kind], k = Object.keys(a).filter((f) => !x.includes(f));
    for (const f of k) r.push(`${d} has an unknown field: ${f}.`);
    switch (a.kind) {
      case "add_nodes": {
        if ((!Number.isInteger(a.count) || a.count < 1 || a.count > o.notesPerAdd) && r.push(`${d} count must be an integer from 1 to ${o.notesPerAdd}.`), a.preset !== void 0) {
          const l = z({ type: "enum", values: Ne }, a.preset, `${d} preset`);
          l && r.push(l);
        }
        const f = j(a.placement) && a.placement.connect === !0, b = a.media !== void 0;
        if (b) {
          const l = $n(a.media);
          l.ok || r.push(`${d} media ${l.message}`), a.count !== 1 && r.push(`${d} adds one media note at a time (count 1).`);
          for (const h of ["shape", "preset", "text"])
            a[h] !== void 0 && r.push(`${d} is a media note, so it takes no ${h}.`);
          f && r.push(`${d} is a media note, so it cannot copy and connect from another note.`);
        }
        const $ = a.photo !== void 0;
        if ($) {
          const l = Zn(a.photo);
          l.ok || r.push(`${d} photo ${l.message}`), a.count !== 1 && r.push(`${d} adds one photo note at a time (count 1).`);
          for (const h of ["shape", "preset", "text", "media"])
            a[h] !== void 0 && r.push(`${d} is a photo note, so it takes no ${h}.`);
          f && r.push(`${d} is a photo note, so it cannot copy and connect from another note.`);
        }
        const A = a.ink !== void 0;
        if (A) {
          const l = eo(a.ink);
          l.ok || r.push(`${d} ink ${l.message}`), a.count !== 1 && r.push(`${d} adds one ink stroke at a time (count 1).`);
          for (const h of ["shape", "preset", "text", "media", "photo", "x", "y", "width", "height", "placement", "style"])
            a[h] !== void 0 && r.push(`${d} is an ink stroke, so it takes no ${h}.`);
        }
        if (!b && !$ && !A && (a.shape !== void 0 || a.preset === void 0 && !f)) {
          const l = z(L.shape.spec(n), a.shape, `${d} shape`);
          l && r.push(l);
        }
        for (const l of ["text", "width", "height"]) {
          if (a[l] === void 0) continue;
          const h = z(L[l].spec(n), a[l], `${d} ${l}`);
          h && r.push(h);
        }
        a.x === void 0 != (a.y === void 0) && r.push(`${d} needs both x and y, or neither.`);
        for (const l of ["x", "y"]) {
          if (a[l] === void 0) continue;
          const h = z(L[l].spec(n), a[l], `${d} ${l}`);
          h && r.push(h);
        }
        a.ids !== void 0 && (!nt(a.ids) || new Set(a.ids).size !== a.ids.length ? r.push(`${d} ids must be a list of different note ids.`) : a.ids.some((l) => !ee.test(l)) ? r.push(`${d} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : Number.isInteger(a.count) && a.ids.length > a.count && r.push(`${d} has more ids than notes to add.`));
        const I = a.placement;
        if (I !== void 0)
          if (!j(I))
            r.push(`${d} placement must be an object.`);
          else {
            const l = a.x !== void 0 ? ["arrangement", "gap", ...I.connect === !0 ? ["relativeTo", "connect"] : []] : ["relativeTo", "direction", "arrangement", "gap", "connect"];
            for (const h of Object.keys(I))
              l.includes(h) || r.push(
                a.x !== void 0 && ["relativeTo", "direction", "connect"].includes(h) ? `${d} gives x and y, so placement cannot also give ${h}.` : `${d} placement has an unknown field: ${h}.`
              );
            I.connect !== void 0 && (typeof I.connect != "boolean" ? r.push(`${d} placement.connect must be true or false.`) : I.connect && (I.relativeTo === void 0 && r.push(`${d} placement.connect needs relativeTo, the note to copy and connect from.`), I.direction === "center" && r.push(`${d} cannot connect a note placed at the center of another; choose left, right, above or below.`))), I.relativeTo !== void 0 && typeof I.relativeTo != "string" ? r.push(`${d} placement.relativeTo must be a note id.`) : I.relativeTo && i && !u.has(I.relativeTo) && r.push(`${d} references a note that is not in the slate.`);
            for (const [h, g] of [["direction", Rn], ["arrangement", Dn]]) {
              if (I[h] === void 0) continue;
              const w = z({ type: "enum", values: g }, I[h], `${d} placement.${h}`);
              w && r.push(w);
            }
            if (I.gap !== void 0) {
              const h = z({ type: "number", min: 0, max: 2e3 }, I.gap, `${d} placement.gap`);
              h && r.push(h);
            }
          }
        r.push(...Mt(a.style, Te, d, "node style", ln(n, d), { required: !1 })), nt(a.ids) && a.ids.forEach((l) => u.add(l));
        return;
      }
      case "update_nodes":
      case "delete_nodes":
      case "arrange_nodes": {
        const f = mt(a.target, `${d} target`);
        if (r.push(...f), f.length || m(a.target, d), a.kind === "update_nodes" && r.push(...Mt(a.changes, or, d, "node change", ln(n, d), { plural: "changes" })), a.kind === "delete_nodes" && j(a.target) && a.target.all === !0 && Object.keys(a.target).length === 1 && !so.test(s) && r.push(`${d} cannot delete every note without an explicit request.`), a.kind === "arrange_nodes") {
          const b = z({ type: "enum", values: Ee }, a.layout, `${d} layout`);
          if (b && r.push(b), a.gap !== void 0) {
            const $ = z({ type: "number", min: 0, max: 2e3 }, a.gap, `${d} gap`);
            $ && r.push($);
          }
        }
        return;
      }
      case "tidy_ink": {
        const f = mt(a.target, `${d} target`);
        r.push(...f), f.length || m(a.target, d), a.ids !== void 0 && (!nt(a.ids) || new Set(a.ids).size !== a.ids.length ? r.push(`${d} ids must be a list of different note ids.`) : a.ids.some((b) => !ee.test(b)) ? r.push(`${d} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : a.ids.forEach((b) => u.add(b)));
        return;
      }
      case "duplicate_nodes": {
        const f = mt(a.target, `${d} target`);
        if (r.push(...f), f.length || m(a.target, d), a.offset !== void 0) {
          const b = z({ type: "point" }, a.offset, `${d} offset`);
          b && r.push(b);
        }
        a.ids !== void 0 && (!nt(a.ids) || new Set(a.ids).size !== a.ids.length ? r.push(`${d} ids must be a list of different note ids.`) : a.ids.some((b) => !ee.test(b)) ? r.push(`${d} ids must be 1 to 64 letters, digits, _ or -, and must not start with __free_.`) : j(a.target) && nt(a.target.ids) && a.ids.length > a.target.ids.length && r.push(`${d} has more ids than notes to copy.`)), nt(a.ids) && a.ids.forEach((b) => u.add(b));
        return;
      }
      case "connect_nodes": {
        const f = mt(a.from, `${d} from`);
        if (r.push(...f), f.length || m(a.from, d), j(a.to) && a.to.point !== void 0) {
          Object.keys(a.to).length !== 1 && r.push(`${d} to must be a note selector or {point}, not both.`);
          const A = z({ type: "point" }, a.to.point, `${d} to.point`);
          A && r.push(A);
        } else {
          const A = mt(a.to, `${d} to`);
          r.push(...A), A.length || m(a.to, d);
        }
        a.ids !== void 0 && (!nt(a.ids) || new Set(a.ids).size !== a.ids.length ? r.push(`${d} ids must be a list of different connector ids.`) : a.ids.some((A) => A.length > sn) && r.push(`${d} connector ids can be at most ${sn} characters.`)), r.push(...Mt(a.style, Pe, d, "connection style", un(d), { required: !1 })), nt(a.ids) && a.ids.forEach((A) => p.add(A));
        const b = a.from?.ids, $ = a.to?.ids;
        nt(b) && nt($) && b.forEach((A) => $.forEach((I) => p.add(`${A}->${I}`)));
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        const f = a.connectionIds !== void 0, b = a.from !== void 0 || a.to !== void 0;
        if (f && b && r.push(`${d} names connectors by connectionIds or by from and to, not both.`), !f && !b && r.push(`${d} requires connectionIds or both from and to note selectors.`), f && (nt(a.connectionIds) ? y && a.connectionIds.some(($) => !p.has($)) && r.push(`${d} references connectors that are not in the slate.`) : r.push(`${d} connectionIds must be a list of connector ids.`)), b)
          for (const $ of ["from", "to"]) {
            const A = mt(a[$], `${d} ${$}`);
            r.push(...A), A.length || m(a[$], d);
          }
        if (a.kind === "update_connections") {
          r.push(...Mt(a.changes, Object.keys(ft), d, "connection change", un(d)));
          const $ = j(a.changes) ? a.changes : {};
          $.toNote !== void 0 && $.toPoint !== void 0 && r.push(`${d} moves the far end with toNote or toPoint, not both.`), $.fromNote !== void 0 && $.fromPoint !== void 0 && r.push(`${d} moves the starting end with fromNote or fromPoint, not both.`), $.ends !== void 0 && ($.fromEnd !== void 0 || $.toEnd !== void 0) && r.push(`${d} sets ends, or fromEnd and toEnd, not both.`), $.toPoint !== void 0 && $.toEnd !== void 0 && r.push(`${d} cannot pin a far end it leaves free (toPoint with toEnd).`), $.fromPoint !== void 0 && ($.toPoint !== void 0 || $.fromEnd !== void 0) && r.push(`${d} keeps one end on a note: fromPoint goes with neither toPoint nor fromEnd.`);
        }
        return;
      }
      case "update_slate": {
        r.push(
          ...Mt(a.changes, Object.keys(St), d, "slate change", (f, b, $) => {
            if (f === "background") {
              $.push(...Wn(b, `${d} background`));
              return;
            }
            if (f === "style") {
              $.push(...$r(b, `${d} style`, n.fonts));
              return;
            }
            const A = z(St[f].spec, b, `${d} ${f}`);
            A && $.push(A);
          })
        ), j(a.changes) && a.changes.background !== void 0 && !Ur.test(s) && r.push(`${d} cannot change the canvas background unless the user explicitly asks for it.`);
        return;
      }
    }
  }), { valid: r.length === 0, errors: r };
}
const S = (t) => t.options.id, Z = (t, e) => L[e].read(t.options), Q = (t) => ({
  x: Z(t, "x"),
  y: Z(t, "y"),
  width: Number(t.options.width ?? 120),
  height: Number(t.options.height ?? 80)
}), ht = (t) => !!t.targetPoint || `${t.childId || ""}`.startsWith(jt), Et = (t, e) => `${t}->${e}`;
function Wt(t) {
  return JSON.parse(JSON.stringify(t ?? null));
}
function Le(t) {
  const e = t?.nodes && !Array.isArray(t.nodes), n = e ? t.v2 ?? t : null, o = e ? {
    options: Wt(n.options || {}),
    nodes: (n.freeNodes?.() ?? n.nodes.allNodes ?? []).map((s) => Hr(s?.v2 ?? s))
  } : Wt(t || {});
  return o.options || (o.options = {}), o.nodes = (Array.isArray(o.nodes) ? o.nodes : []).map((s) => {
    const r = s?.options ? s : { options: { ...s || {} }, relationships: s?.relationships };
    return r.options.relationships && delete r.options.relationships, r.relationships = { ...r.relationships || {}, associations: [...r.relationships?.associations || []] }, r.relationships.associations.forEach((i) => {
      i.parentId || (i.parentId = r.options.id), i.id || (i.id = Et(i.parentId, i.childId));
    }), r;
  }), o;
}
function Hr(t) {
  const e = Wt(t.options || {});
  e.x !== void 0 && (e.xPos = e.x, delete e.x), e.y !== void 0 && (e.yPos = e.y, delete e.y), e.fontColor !== void 0 && e.foregroundColor === void 0 && (e.foregroundColor = e.fontColor);
  const n = typeof t.getRotation == "function" ? t.getRotation() : void 0;
  typeof n == "number" && (e.rotate = { ...e.rotate || {}, rotationAngle: n });
  const o = t.relationships, s = typeof o?.getAssociations == "function" ? o.getAssociations() : Array.from(o?.associations || []);
  return {
    options: e,
    relationships: {
      associations: s.map(({ parent: r, child: i, ...u }) => Wt(u))
    }
  };
}
function lt(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const o of t.nodes)
    for (const s of o.relationships.associations)
      e.has(s.id) || (e.add(s.id), n.push({ node: o, association: s }));
  return n;
}
const oe = (t) => `${t ?? ""}`.replace(/\s+/g, " ").trim().toLowerCase();
function st(t, e, n) {
  const o = t.nodes;
  if (e.ids)
    return e.ids.map((s) => o.find((r) => S(r) === s)).filter(Boolean);
  if (e.text !== void 0) {
    const s = oe(e.text), r = o.filter(
      (i) => e.match === "contains" ? oe(i.options.text).includes(s) : oe(i.options.text) === s
    );
    if (r.length > 1 && e.all !== !0)
      throw new Y(
        "ambiguous_selector",
        400,
        `${n} "${e.text}" matches ${r.length} notes (${r.map(S).join(", ")}). Name them by ids, or add all: true to change every one.`,
        { candidates: r.map((i) => ({ id: S(i), text: i.options.text ?? "" })) }
      );
    return r;
  }
  if (e.within) {
    const s = e.within;
    return o.filter((r) => {
      const i = Q(r);
      return i.x >= s.x && i.y >= s.y && i.x + i.width <= s.x + s.width && i.y + i.height <= s.y + s.height;
    });
  }
  return e.groupId !== void 0 ? o.filter((s) => s.options.groupId === e.groupId) : e.all === !0 ? [...o] : [];
}
const se = (t) => ({ ...Q(t), rotation: Number(Z(t, "rotationAngle")) || 0 }), Xr = (t) => ({ x: t.x + t.width / 2, y: t.y + t.height / 2 });
function Kr(t, e, n, o, s, r) {
  const i = (d) => t.nodes.find((x) => S(x) === d), u = (d) => {
    throw new Y("invalid_operation_plan", 400, `${s} ${d}`);
  }, y = (d) => {
    throw new Y("no_match", 409, `${s} names no note ${JSON.stringify(d)} on the slate.`);
  }, p = (d, x) => {
    d !== x && (d.relationships.associations = d.relationships.associations.filter((k) => k !== n), x.relationships.associations.push(n));
  };
  let m = e;
  if (o.toNote !== void 0) {
    const d = i(o.toNote) ?? y(o.toNote);
    n.childId = S(d), delete n.targetPoint, n.targetAnchor = null;
  } else o.toPoint !== void 0 && (ht(n) || (n.childId = `${jt}${r()}`), n.targetPoint = { x: o.toPoint.x, y: o.toPoint.y }, n.targetAnchor = null);
  if (o.fromNote !== void 0) {
    const d = i(o.fromNote) ?? y(o.fromNote);
    n.parentId = S(d), n.sourceAnchor = null, p(m, d), m = d;
  } else if (o.fromPoint !== void 0) {
    ht(n) && u(`keeps one end on a note: the far end of ${n.id} is already free.`);
    const d = i(n.childId) ?? y(n.childId), x = xo(n);
    for (const k of Object.keys(n)) delete n[k];
    Object.assign(n, x, {
      parentId: S(d),
      childId: `${jt}${r()}`,
      targetPoint: { x: o.fromPoint.x, y: o.fromPoint.y }
    }), p(m, d), m = d;
  }
  n.parentId === n.childId && u(`cannot connect ${n.id} from a note to itself.`);
  const a = (d) => {
    if (d === "target" && ht(n)) return n.targetPoint;
    const x = i(d === "source" ? n.parentId : n.childId);
    if (!x) return null;
    const k = d === "source" ? n.sourceAnchor : n.targetAnchor;
    return k ? bo(se(x), k) : Xr(se(x));
  }, c = (d, x, k) => {
    if (d === "target" && ht(n)) {
      k && u(`cannot pin or follow the far end of ${n.id}: it is free, on no note.`);
      return;
    }
    const f = d === "source" ? "sourceAnchor" : "targetAnchor";
    if (x === "follow") n[f] = null;
    else if (x !== "pinned") n[f] = go(x);
    else if (!n[f]) {
      const b = i(d === "source" ? n.parentId : n.childId), $ = a(d === "source" ? "target" : "source");
      b && $ && (n[f] = wo(se(b), $));
    }
  };
  return o.ends !== void 0 && (c("source", o.ends, !1), c("target", o.ends, !1)), o.fromEnd !== void 0 && c("source", o.fromEnd, !0), o.toEnd !== void 0 && c("target", o.toEnd, !0), m;
}
function Vr(t) {
  return {
    fromEnd: t.sourceAnchor ? "pinned" : "follow",
    toEnd: ht(t) ? "free" : t.targetAnchor ? "pinned" : "follow"
  };
}
function Jr() {
  const t = "abcdefghijklmnopqrstuvwxyz0123456789";
  let e = "";
  for (let n = 0; n < 12; n += 1) e += t[Math.floor(Math.random() * t.length)];
  return e;
}
function Zr(t) {
  const e = (r) => {
    const i = (parseInt(r, 16) || 0) / 255;
    return i <= 0.03928 ? i / 12.92 : Math.pow((i + 0.055) / 1.055, 2.4);
  }, n = (r) => 0.2126 * e(r.substr(1, 2)) + 0.7152 * e(r.substr(3, 2)) + 0.0722 * e(r.substr(-2)), o = (r, i) => {
    const [u, y] = [n(r), n(i)];
    return (Math.max(u, y) + 0.05) / (Math.min(u, y) + 0.05);
  }, s = /^#[0-9a-f]{6}$/i.test(t) ? t : "#7aa2c8";
  return o(s, "#ffffff") > o(s, "#000000") ? "#ffffff" : "#000000";
}
function Qr(t, e, n) {
  return t.x < e.x + e.width + n && t.x + t.width + n > e.x && t.y < e.y + e.height + n && t.y + t.height + n > e.y;
}
function ti(t, e, n, o, s, r) {
  let i = t;
  for (let u = 0; u <= e.length; u += 1) {
    const y = e.filter((a) => i.some((c) => Qr({ ...c, width: n, height: o }, a, r)));
    if (!y.length) return i;
    let p = 0, m = 0;
    s === "left" ? p = Math.min(...y.map((a) => a.x - r)) - Math.max(...i.map((a) => a.x + n)) : s === "above" ? m = Math.min(...y.map((a) => a.y - r)) - Math.max(...i.map((a) => a.y + o)) : s === "below" || s === "center" ? m = Math.max(...y.map((a) => a.y + a.height + r)) - Math.min(...i.map((a) => a.y)) : p = Math.max(...y.map((a) => a.x + a.width + r)) - Math.min(...i.map((a) => a.x)), i = i.map((a) => ({ x: a.x + p, y: a.y + m }));
  }
  return i;
}
function ro(t, e) {
  if (e) {
    const n = t.nodes.find((s) => S(s) === e);
    if (n) return n;
    const o = t.nodes.filter((s) => `${s.options.text ?? ""}`.trim().toLowerCase() === e.trim().toLowerCase());
    if (o.length === 1) return o[0];
  }
  return [...t.nodes].sort((n, o) => Q(o).x + Q(o).width - (Q(n).x + Q(n).width))[0];
}
function we(t, e) {
  const n = e === "grid" ? Math.ceil(Math.sqrt(t)) : t;
  return Array.from({ length: t }, (o, s) => ({
    row: e === "column" ? s : e === "grid" ? Math.floor(s / n) : 0,
    column: e === "column" ? 0 : e === "grid" ? s % n : s
  }));
}
function ei(t, e, n, o) {
  const s = e.count, r = e.placement || {}, i = r.gap ?? (r.connect ? ar : 48);
  if (e.x !== void 0 && e.y !== void 0) {
    const c = r.arrangement || "row";
    return { points: we(s, c).map(({ row: x, column: k }) => ({
      x: e.x + k * (n + i),
      y: e.y + x * (o + i)
    })), arrangement: c, gap: i };
  }
  const u = ro(t, r.relativeTo), y = u ? Q(u) : { x: 0, y: 0, width: 160, height: 100 }, p = r.direction || "right", m = r.arrangement || (["left", "right"].includes(p) ? "column" : "row"), a = we(s, m).map(({ row: c, column: d }) => {
    let x = y.x + d * (n + i), k = y.y + c * (o + i);
    return p === "right" && (x += y.width + i), p === "left" && (x -= n + i), p === "below" && (k += y.height + i), p === "above" && (k -= o + i), { x, y: k };
  });
  return { points: ti(a, t.nodes.map(Q), n, o, p, i), arrangement: m, gap: i };
}
function ni(t, e) {
  if (!t) return { childId: `${jt}${e()}` };
  const n = t.match(/->(__free_.+)$/);
  return { id: t, childId: n ? n[1] : `${jt}${t.replace(/[^A-Za-z0-9_-]/g, "_")}` };
}
function re(t, e) {
  if (!t.has(e)) return e;
  let n = 2;
  for (; t.has(`${e}~${n}`); ) n += 1;
  return `${e}~${n}`;
}
const ie = (t, e) => JSON.stringify([t, e]);
function Tt(t, e, n) {
  return new Y(
    "id_taken",
    409,
    `${t} names ${e} ids already in use: ${n.join(", ")}. Choose new ids, or name the existing ${e}s in a later operation.`,
    { ids: n }
  );
}
const hn = (t, e) => JSON.stringify(t) === JSON.stringify(e), oi = ["id", "name", "text", "xPos", "yPos", "x", "y", "isLocked"], ae = (t) => JSON.parse(JSON.stringify(t)), Ft = 1e6, fn = {
  "align-left": "left",
  "align-center": "centerH",
  "align-right": "right",
  "align-top": "top",
  "align-middle": "middle",
  "align-bottom": "bottom"
}, xt = (t) => ({ id: S(t), ...Q(t), rotationAngle: Z(t, "rotationAngle") });
function Bi(t, e, n = {}) {
  const o = Kt(n), s = Vt(n), r = n.idFactory || Jr, i = Le(t), u = Wr(e, {
    ...n,
    existingNodeIds: i.nodes.map(S),
    existingConnectionIds: lt(i).map(({ association: c }) => c.id)
  });
  if (!u.valid)
    throw new Y("invalid_operation_plan", 400, u.errors.join(" "), { errors: u.errors });
  const y = JSON.stringify(i), p = i.nodes.length, m = [], a = {
    created: [],
    updated: [],
    deleted: [],
    connected: [],
    disconnected: [],
    connectionsUpdated: [],
    operations: [],
    skipped: [],
    warnings: [],
    unchanged: !1
  };
  if (e.operations.forEach((c, d) => {
    const x = d + 1, k = `Operation ${x}`, f = { operation: x, kind: c.kind, matched: [], changed: [] };
    a.operations.push(f);
    const b = () => a.warnings.push(`${k} matched no notes.`), $ = (l) => {
      a.skipped.push({ operation: x, id: S(l), reason: "locked" });
    }, A = (l) => {
      const h = i.nodes.length + l;
      if (l > 0 && h > s.notesPerSlate && h > p)
        throw new Y(
          "note_limit",
          422,
          `${k} would leave ${h} notes; a slate can hold at most ${s.notesPerSlate} notes.`,
          { limit: s.notesPerSlate, operation: x }
        );
    }, I = (l, h) => {
      if (h > 0 && l > s.connectorsPerSlate)
        throw new Y(
          "connector_limit",
          422,
          `${k} would leave ${l} connectors; a slate can hold at most ${s.connectorsPerSlate} connectors.`,
          { limit: s.connectorsPerSlate, operation: x }
        );
    };
    switch (c.kind) {
      case "add_nodes": {
        if (c.ink !== void 0) {
          const G = eo(c.ink);
          if (!G.ok) throw new Y("invalid_operation_plan", 400, `${k} ink ${G.message}`, { operation: x });
          const It = new Set(i.nodes.map(S)), et = c.ids?.[0] || r();
          if (f.matched.push(et), It.has(et)) {
            if (!n.replay) throw Tt(k, "note", [et]);
          } else {
            A(1);
            const U = no(G.ink), bt = { ...U.options, id: et, name: et };
            L.x.store(bt, U.x, o), L.y.store(bt, U.y, o), i.nodes.push({ options: bt, relationships: { associations: [] } }), f.changed.push(et), a.created.push(et);
          }
          m.push({ ...c, ids: [et] });
          return;
        }
        const l = c.preset ? Is[c.preset] : void 0, h = c.placement?.connect === !0, g = h ? i.nodes.find((G) => S(G) === c.placement.relativeTo) : void 0;
        if (h && !g)
          throw new Y("no_match", 409, `${k} placement.relativeTo names no note on the slate to connect from.`, { operation: x });
        if (g && g.options.isLocked === !0) {
          $(g);
          return;
        }
        const w = c.shape ?? l?.shape, v = g ? Q(g) : void 0, _ = typeof w == "string" && w.toLowerCase() === "triangle", M = w && typeof w == "object" ? io(w) : 0, E = c.media !== void 0 ? $n(c.media) : null;
        if (E && !E.ok) throw new Y("invalid_operation_plan", 400, `${k} media ${E.message}`, { operation: x });
        const D = c.photo !== void 0 ? Zn(c.photo) : null;
        if (D && !D.ok) throw new Y("invalid_operation_plan", 400, `${k} photo ${D.message}`, { operation: x });
        const C = E?.ok ? Ao(E.media.provider) : D?.ok ? Cr(D.photo.width, D.photo.height) : void 0, P = c.width ?? C?.width ?? l?.width ?? v?.width ?? (_ ? 150 : M ? Math.round(M >= 1 ? 180 : 180 * M) : 180), O = c.height ?? C?.height ?? l?.height ?? v?.height ?? (_ ? 130 : M ? Math.round(M >= 1 ? 180 / M : 180) : 110), N = g ?? ro(i, c.placement?.relativeTo), F = c.style?.backgroundColor || l?.style?.backgroundColor || N?.options.backgroundColor || "#7aa2c8", { points: R, arrangement: tt, gap: ot } = ei(i, c, P, O), q = new Set(lt(i).map(({ association: G }) => G.id)), ct = new Set(i.nodes.map(S)), K = (c.ids || []).filter((G) => ct.has(G));
        if (K.length && !n.replay) throw Tt(k, "note", K);
        const _t = R.map((G, It) => c.ids?.[It] || r());
        A(_t.filter((G) => !ct.has(G)).length), g && I(q.size + _t.filter((G) => !ct.has(G)).length, _t.length), R.forEach(({ x: G, y: It }, et) => {
          const U = _t[et];
          if (f.matched.push(U), ct.has(U)) return;
          const bt = c.text ? c.count > 1 ? c.text.replace(/\{n\}/g, `${et + 1}`) : c.text : "", Ct = g ? ae(g.options) : void 0;
          if (Ct) for (const at of oi) delete Ct[at];
          const it = Ct ? { ...Ct, id: U, name: U, text: bt, width: P, height: O } : {
            id: U,
            name: U,
            text: bt,
            defaultShaped: !0,
            width: P,
            height: O,
            backgroundColor: F,
            borderColor: "#333333",
            borderWidth: 1,
            borderOpacity: 1,
            borderStyle: "solid",
            opacity: 1,
            fontFamily: "Manrope",
            fontSize: 20,
            textXAlign: "middle",
            textYAlign: "middle",
            lineColor: "#333333",
            lineWidth: 3,
            filters: { vect: null, text: null },
            animations: { vect: null, text: null }
          };
          w && L.shape.store(it, w, o), L.x.store(it, G, o), L.y.store(it, It, o), g || L.foregroundColor.store(it, Zr(F), o);
          for (const [at, Zt] of Object.entries(l?.style || {})) L[at].store(it, Zt, o);
          for (const [at, Zt] of Object.entries(c.style || {})) L[at].store(it, Zt, o);
          if (E?.ok && zo(it, E.media), D?.ok && Lr(it, D.photo), i.nodes.push({ options: it, relationships: { associations: [] } }), f.changed.push(U), a.created.push(U), g) {
            const at = re(q, Et(S(g), U));
            q.add(at), g.relationships.associations.push({ id: at, parentId: S(g), childId: U, ...ne }), a.connected.push(at);
          }
        });
        const { placement: wi, ...lo } = c;
        m.push({
          ...lo,
          ids: _t,
          x: R[0].x,
          y: R[0].y,
          placement: { arrangement: tt, gap: ot, ...g ? { relativeTo: S(g), connect: !0 } : {} }
        });
        return;
      }
      case "update_nodes": {
        const l = st(i, c.target, `${k} target`);
        f.matched = l.map(S), l.length || b();
        const h = [];
        for (const g of l) {
          if (g.options.isLocked === !0 && c.changes.locked !== !1) {
            $(g);
            continue;
          }
          const w = JSON.stringify(g.options);
          for (const [v, _] of Object.entries(c.changes))
            Pt[v] || L[v].store(g.options, _, o);
          si(g.options, c.changes), h.push(S(g)), JSON.stringify(g.options) !== w && f.changed.push(S(g));
        }
        if (c.changes.order && h.length) {
          const g = new Set(h), w = i.nodes.map(S), v = i.nodes.filter((M) => g.has(S(M))), _ = i.nodes.filter((M) => !g.has(S(M)));
          i.nodes = c.changes.order === "front" ? [..._, ...v] : [...v, ..._], i.nodes.forEach((M, E) => {
            const D = S(M);
            g.has(D) && w[E] !== D && !f.changed.includes(D) && f.changed.push(D);
          });
        }
        a.updated.push(...h), h.length && m.push({ kind: "update_nodes", target: { ids: h }, changes: c.changes });
        return;
      }
      case "delete_nodes": {
        const l = st(i, c.target, `${k} target`);
        if (f.matched = l.map(S), l.length || b(), !c.target.ids && i.nodes.length > 1 && l.length === i.nodes.length && !so.test(n.userMessage || ""))
          throw new Y("invalid_operation_plan", 400, `${k} cannot delete every note without an explicit request.`);
        const g = /* @__PURE__ */ new Set();
        for (const w of l)
          w.options.isLocked === !0 ? $(w) : g.add(S(w));
        i.nodes = i.nodes.filter((w) => !g.has(S(w)));
        for (const w of i.nodes)
          w.relationships.associations = w.relationships.associations.filter(
            (v) => !g.has(v.parentId) && !g.has(v.childId)
          );
        f.changed = [...g], a.deleted.push(...g), g.size && m.push({ kind: "delete_nodes", target: { ids: [...g] } });
        return;
      }
      case "tidy_ink": {
        const l = st(i, c.target, `${k} target`).filter((v) => to(v.options));
        f.matched = l.map(S), l.length || b();
        const h = new Set(i.nodes.map(S)), g = [], w = [];
        for (const v of l) {
          if (v.options.isLocked === !0) {
            $(v);
            continue;
          }
          const _ = qr(v.options);
          if (!_) continue;
          const M = S(v), E = c.ids?.[w.length] || r();
          if (h.has(E)) throw Tt(k, "note", [E]);
          h.add(E);
          const D = i.nodes.indexOf(v), C = { ..._, id: E, name: E };
          L.x.store(C, _.x, o), L.y.store(C, _.y, o), i.nodes[D] = { options: C, relationships: v.relationships };
          for (const P of i.nodes)
            for (const O of P.relationships.associations)
              O.parentId === M && (O.parentId = E), O.childId === M && (O.childId = E);
          g.push(M), w.push(E);
        }
        f.changed = w, a.deleted.push(...g), a.created.push(...w), l.length && !w.length && a.warnings.push(`${k} found no stroke that looks like a shape or a straight line.`), w.length && m.push({ kind: "tidy_ink", target: { ids: g }, ids: w });
        return;
      }
      case "duplicate_nodes": {
        const l = st(i, c.target, `${k} target`);
        f.matched = l.map(S), l.length || b();
        const h = c.offset ?? cr, g = new Set(i.nodes.map(S)), w = (c.ids || []).filter((C) => g.has(C));
        if (w.length && !n.replay) throw Tt(k, "note", w);
        const v = l.map((C, P) => c.ids?.[P] || r());
        A(v.filter((C) => !g.has(C)).length);
        for (const C of l) {
          const P = Z(C, "x") + h.x, O = Z(C, "y") + h.y;
          if (Math.abs(P) > Ft || Math.abs(O) > Ft)
            throw new Y(
              "invalid_operation_plan",
              400,
              `${k} would put the copy of ${S(C)} at ${P}, ${O}; a note's position must be from -${Ft} to ${Ft}.`
            );
        }
        const _ = new Map(l.map((C, P) => [S(C), v[P]])), M = /* @__PURE__ */ new Map();
        l.forEach((C, P) => {
          const O = v[P];
          if (g.has(O)) return;
          const N = { options: { ...ae(C.options), id: O, name: O }, relationships: { associations: [] } };
          L.x.store(N.options, Z(C, "x") + h.x, o), L.y.store(N.options, Z(C, "y") + h.y, o), i.nodes.push(N), M.set(O, N), f.changed.push(O), a.created.push(O);
        });
        const E = new Set(lt(i).map(({ association: C }) => C.id));
        let D = 0;
        for (const C of l) {
          const P = M.get(_.get(S(C)));
          if (P)
            for (const O of C.relationships.associations) {
              const N = _.get(O.childId);
              if (!N || ht(O)) continue;
              const F = re(E, Et(S(P), N));
              E.add(F), P.relationships.associations.push({ ...ae(O), id: F, parentId: S(P), childId: N }), a.connected.push(F), D += 1;
            }
        }
        I(E.size, D), l.length && m.push({ kind: "duplicate_nodes", target: { ids: l.map(S) }, ids: v, offset: { ...h } });
        return;
      }
      case "connect_nodes": {
        const l = st(i, c.from, `${k} from`), h = c.to?.point, g = h ? [] : st(i, c.to, `${k} to`);
        (!l.length || !h && !g.length) && b();
        const w = l.length * (h ? 1 : g.length);
        if (w > s.connectorsPerOperation)
          throw new Y(
            "connector_limit",
            422,
            `${k} would join ${w} pairs of notes; one operation may join at most ${s.connectorsPerOperation}.`,
            { limit: s.connectorsPerOperation }
          );
        const v = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Map();
        for (const { association: P } of lt(i)) {
          v.add(P.id);
          const O = ie(P.parentId, P.childId);
          _.has(O) || _.set(O, P.id);
        }
        const M = [], E = [], D = [];
        let C = 0;
        for (const P of l) {
          const O = S(P), N = h ? [null] : g.filter((F) => S(F) !== O);
          if (P.options.isLocked === !0) {
            N.length && $(P), C += N.length;
            continue;
          }
          N.length && D.push(O);
          for (const F of N) {
            const R = c.ids?.[C];
            if (C += 1, !F) {
              const ct = ni(R, r), K = ct.id ?? Et(O, ct.childId);
              if (v.has(K)) {
                n.replay || M.push(K), E.push(K), f.matched.push(K);
                continue;
              }
              P.relationships.associations.push({ id: K, parentId: O, childId: ct.childId, targetPoint: { ...h }, ...ne, ...c.style || {} }), v.add(K), E.push(K), f.matched.push(K), f.changed.push(K), a.connected.push(K);
              continue;
            }
            const tt = S(F), ot = _.get(ie(O, tt));
            if (ot) {
              E.push(ot), f.matched.push(ot);
              continue;
            }
            if (R && v.has(R)) {
              n.replay || M.push(R), E.push(R), f.matched.push(R);
              continue;
            }
            const q = R || re(v, Et(O, tt));
            P.relationships.associations.push({ id: q, parentId: O, childId: tt, ...ne, ...c.style || {} }), v.add(q), _.set(ie(O, tt), q), E.push(q), f.matched.push(q), f.changed.push(q), a.connected.push(q);
          }
        }
        if (M.length) throw Tt(k, "connector", M);
        if (v.size > s.connectorsPerSlate && f.changed.length)
          throw new Y(
            "connector_limit",
            422,
            `A slate can hold at most ${s.connectorsPerSlate} connectors; this plan would leave ${v.size}.`,
            { limit: s.connectorsPerSlate }
          );
        f.changed.length && m.push({
          kind: "connect_nodes",
          from: { ids: D },
          to: h ? { point: { ...h } } : { ids: g.map(S) },
          ids: E,
          ...c.style ? { style: c.style } : {}
        });
        return;
      }
      case "disconnect_nodes":
      case "update_connections": {
        let l;
        if (c.connectionIds) {
          const h = new Set(c.connectionIds);
          l = lt(i).filter(({ association: g }) => h.has(g.id));
        } else {
          const h = new Set(st(i, c.from, `${k} from`).map(S)), g = new Set(st(i, c.to, `${k} to`).map(S));
          l = lt(i).filter(
            ({ association: w }) => h.has(w.parentId) && g.has(w.childId) || g.has(w.parentId) && h.has(w.childId)
          );
        }
        if (f.matched = l.map(({ association: h }) => h.id), l.length || a.warnings.push(`${k} matched no connectors.`), c.kind === "disconnect_nodes") {
          for (const { node: h, association: g } of l)
            h.relationships.associations = h.relationships.associations.filter((w) => w !== g);
          f.changed = [...f.matched], a.disconnected.push(...f.matched), l.length && m.push({ kind: "disconnect_nodes", connectionIds: f.matched });
          return;
        }
        for (const { node: h, association: g } of l) {
          const w = JSON.stringify([S(h), g]), v = Object.entries(c.changes).filter(([M]) => !je.includes(M));
          for (const [M, E] of v) g[ft[M].field || M] = E;
          const _ = Kr(i, h, g, c.changes, k, r);
          JSON.stringify([S(_), g]) !== w && f.changed.push(g.id);
        }
        a.connectionsUpdated.push(...f.matched), l.length && m.push({ kind: "update_connections", connectionIds: f.matched, changes: c.changes });
        return;
      }
      case "arrange_nodes": {
        const l = st(i, c.target, `${k} target`);
        f.matched = l.map(S), l.length || b();
        const h = l.filter((O) => O.options.isLocked !== !0 ? !0 : ($(O), !1));
        if (!h.length) return;
        const g = c.layout;
        let w;
        if (fn[g]) w = Rs(fn[g], h.map(xt));
        else if (g === "distribute-horizontal" || g === "distribute-vertical")
          w = Ds(g === "distribute-horizontal" ? "horizontal" : "vertical", h.map(xt));
        else if (g === "tidy") {
          const O = new Set(h.map(S)), N = i.nodes.filter((F) => !O.has(S(F))).map(xt);
          w = Ys(h.map(xt), N, { gap: c.gap ?? 20 });
        } else if (g === "tree") {
          const O = lt(i).filter(({ association: R }) => !ht(R)).map(({ association: R }) => [R.parentId, R.childId]), N = new Set(h.map(S)), F = i.nodes.filter((R) => !N.has(S(R))).map(xt);
          w = Bs(h.map(xt), O, { gap: c.gap ?? 48, obstacles: F });
        }
        if (w) {
          const O = new Map(h.map((N) => [S(N), N]));
          for (const N of w) {
            const F = O.get(N.id), R = [Z(F, "x"), Z(F, "y")];
            L.x.store(F.options, N.x, o), L.y.store(F.options, N.y, o), hn(R, [N.x, N.y]) || f.changed.push(N.id);
          }
          a.updated.push(...h.map(S)), m.push({ kind: "arrange_nodes", target: { ids: h.map(S) }, layout: c.layout, ...c.gap !== void 0 ? { gap: c.gap } : {} });
          return;
        }
        const v = h.map(Q), _ = c.gap ?? 48, M = Math.min(...v.map((O) => O.x)), E = Math.min(...v.map((O) => O.y)), D = Math.max(...v.map((O) => O.width), 120), C = Math.max(...v.map((O) => O.height), 80), P = we(h.length, c.layout === "circle" ? "row" : c.layout);
        h.forEach((O, N) => {
          const F = [Z(O, "x"), Z(O, "y")];
          let R, tt;
          if (c.layout === "circle") {
            const ot = Math.max(180, h.length * 35), q = Math.PI * 2 * N / h.length;
            R = M + ot + Math.cos(q) * ot, tt = E + ot + Math.sin(q) * ot;
          } else
            R = M + P[N].column * (D + _), tt = E + P[N].row * (C + _);
          L.x.store(O.options, R, o), L.y.store(O.options, tt, o), hn(F, [R, tt]) || f.changed.push(S(O));
        }), a.updated.push(...h.map(S)), m.push({ kind: "arrange_nodes", target: { ids: h.map(S) }, layout: c.layout, ...c.gap !== void 0 ? { gap: _ } : {} });
        return;
      }
      case "update_slate": {
        const l = c.changes, h = JSON.stringify(i);
        for (const [g, w] of Object.entries(St))
          l[g] !== void 0 && w.store(i, l[g]);
        JSON.stringify(i) !== h && f.changed.push("slate"), m.push({ kind: "update_slate", changes: l });
        return;
      }
    }
  }), n.requireMatches && a.warnings.length) {
    const c = a.warnings[0];
    throw new Y("no_match", 409, c, { operation: Number(c.match(/^Operation (\d+)/)?.[1]) });
  }
  return a.unchanged = JSON.stringify(i) === y, { slate: i, materializedPlan: { message: e.message.trim(), operations: m }, report: a };
}
function si(t, e) {
  const n = e.shape;
  if (!n || typeof n != "object" || t.shape !== "custom" || e.width !== void 0 && e.height !== void 0) return;
  const o = io(n);
  if (!o) return;
  const s = (r) => Math.round(Math.min(5e3, Math.max(20, r)));
  e.height !== void 0 ? t.width = s(Number(t.height) * o) : t.height = s(Number(t.width || 180) / o);
}
function io(t) {
  const e = ke(t);
  return e.ok && e.shape.aspect > 0 ? Math.min(10, Math.max(0.1, e.shape.aspect)) : 0;
}
const pn = ["id", ...Object.keys(L), "image", "media", "photo", "ink", "styleRole"], Yt = Object.freeze({ notes: 100, maxNotes: 500, maxChars: 6e4 }), xe = (t) => t.options.isComment === !0;
function ri(t, e) {
  const n = t.options, o = (r) => !e || e.includes(r), s = { id: S(t) };
  for (const [r, i] of Object.entries(L)) {
    if (!o(r)) continue;
    const u = i.read(n);
    s[r] = u === void 0 ? null : u;
  }
  return o("image") && (s.image = n.image || null), o("media") && (s.media = Ro(n)), o("photo") && (s.photo = zr(n)), o("ink") && (s.ink = oo(n)), o("styleRole") && (s.styleRole = typeof n.styleRole == "string" ? n.styleRole : null), s;
}
function ii(t) {
  const e = ht(t), n = { id: t.id, from: t.parentId, to: e ? null : t.childId };
  for (const [s, r] of Object.entries(ft)) {
    if (je.includes(s)) continue;
    const i = t[r.field ?? s];
    n[s] = i === void 0 ? null : i;
  }
  e && (n.toPoint = t.targetPoint ?? null);
  const o = Vr(t);
  return (o.fromEnd !== "follow" || o.toEnd !== "follow") && Object.assign(n, o), n;
}
const Ot = (t) => new Y("invalid_selection", 400, t);
function ai(t) {
  const e = {};
  if (t.ids !== void 0 && (e.ids = t.ids), t.within !== void 0 && (e.within = t.within), t.groupId !== void 0 && (e.groupId = t.groupId), t.q !== void 0)
    e.text = t.q, e.all = !0, t.match !== void 0 && (e.match = t.match);
  else if (t.match !== void 0)
    throw Ot("match goes with q.");
  if (!Object.keys(e).length) return null;
  const n = mt(e, "selection").map(
    (o) => o.replace("selection.text", "q").replace(/selection\./g, "").replace("by text", "by q")
  );
  if (n.length) throw Ot(n.join(" "));
  return e;
}
const ci = (t) => btoa(encodeURIComponent(JSON.stringify(t))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function di(t) {
  try {
    const { after: e, at: n } = JSON.parse(decodeURIComponent(atob(t.replace(/-/g, "+").replace(/_/g, "/"))));
    if (typeof e == "string" && e && Number.isSafeInteger(n) && n >= 0) return { after: e, at: n };
  } catch {
  }
  throw Ot("cursor is not one this slate gave. Read again from the first page.");
}
function li(t, { after: e, at: n }) {
  let o = -1;
  if (t.forEach((s, r) => {
    S(s) === e && (o < 0 || Math.abs(r - n) < Math.abs(o - n)) && (o = r);
  }), o < 0) throw Ot("The note this cursor continues from is gone. Read again from the first page.");
  return o + 1;
}
function ui(t) {
  if (!t.length) return null;
  const e = t.map(Q), n = Math.min(...e.map((i) => i.x)), o = Math.min(...e.map((i) => i.y)), s = Math.max(...e.map((i) => i.x + i.width)), r = Math.max(...e.map((i) => i.y + i.height));
  return { x: n, y: o, width: s - n, height: r - o };
}
function qi(t, e = {}) {
  const n = Le(t), o = n.nodes.filter((b) => !xe(b)), s = e.fields;
  if (s !== void 0) {
    const b = s.filter(($) => !pn.includes($));
    if (b.length) throw Ot(`Unknown note field: ${b.join(", ")}. Choose from ${pn.join(", ")}.`);
  }
  const r = e.limit ?? Yt.notes;
  if (!Number.isInteger(r) || r < 1 || r > Yt.maxNotes)
    throw Ot(`limit must be a whole number from 1 to ${Yt.maxNotes}.`);
  const i = e.maxChars ?? Yt.maxChars, u = ai(e), y = u ? st({ ...n, nodes: o }, u, "selection") : o;
  let p = 0;
  e.cursor !== void 0 && (p = li(y, di(e.cursor)));
  const m = new Set(n.nodes.filter(xe).map(S)), a = /* @__PURE__ */ new Map();
  for (const { association: b } of lt(n)) {
    if (m.has(b.parentId) || m.has(b.childId)) continue;
    const $ = a.get(b.parentId) ?? [];
    $.push(b), a.set(b.parentId, $);
  }
  const c = [], d = [];
  let x = 0, k = p;
  for (; k < y.length && c.length < r; k += 1) {
    const b = y[k], $ = ri(b, s), A = (a.get(S(b)) ?? []).map(ii), I = JSON.stringify($).length + JSON.stringify(A).length;
    if (c.length && x + I > i) break;
    x += I, c.push($), d.push(...A);
  }
  const f = c[c.length - 1];
  return {
    name: n.options.name || "",
    description: n.options.description || "",
    background: Ir(n.options.containerStyle),
    style: n.options.style && typeof n.options.style == "object" ? n.options.style : null,
    bounds: ui(o),
    nodeCount: y.length,
    nodes: c,
    connections: d,
    nextCursor: k < y.length && f ? ci({ after: f.id, at: k - 1 }) : null
  };
}
const hi = [
  "id",
  "name",
  "description",
  "enabled",
  "allowDrag",
  "followMe",
  "mindMapMode",
  "autoResizeNodesBasedOnText",
  "useLayoutQuadrants",
  "autoEnableDefaultFilters",
  "showbirdsEye",
  "sizeOfbirdsEye",
  "showMultiSelect",
  "showZoom",
  "showUndoRedo",
  "showStatus",
  "showLocks",
  "isTemplate",
  "basedOnTemplate",
  "allowCollaboration",
  "defaultLineColor",
  "style",
  "layoutType",
  "disableAutoLayoutOfManuallyPositionedNodes",
  "nodeOrder",
  "viewPort",
  "containerStyle"
];
function Ui(t) {
  const e = Le(t), n = new Set(e.nodes.filter(xe).map(S)), o = {};
  for (const r of hi) e.options[r] !== void 0 && (o[r] = e.options[r]);
  const s = e.nodes.filter((r) => !n.has(S(r))).map((r) => ({
    options: r.options,
    relationships: {
      ...r.relationships,
      associations: r.relationships.associations.filter((i) => !n.has(i.childId))
    }
  }));
  return { options: o, nodes: s, shareId: `${t?.shareId ?? e.options.shareId ?? ""}` };
}
const fi = /^Operation (\d+) (.+)$/s, pi = {
  has: "have",
  is: "are",
  needs: "need",
  adds: "add",
  references: "reference",
  requires: "require",
  contains: "contain",
  gives: "give",
  names: "name",
  moves: "move",
  keeps: "keep",
  sets: "set"
};
function mn(t) {
  const e = [...new Set(t)].sort((o, s) => o - s), n = [];
  for (let o = 0; o < e.length; o += 1) {
    let s = o;
    for (; s + 1 < e.length && e[s + 1] === e[s] + 1; ) s += 1;
    n.push(s > o ? `${e[o]}–${e[s]}` : String(e[o])), o = s;
  }
  return n.join(", ");
}
function Wi(t) {
  return String(t ?? "").split(/(?<=\.)\s+(?=[A-Z])/).map((e) => e.trim()).filter(Boolean);
}
function ao(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    const o = String(n ?? "").trim();
    if (!o) continue;
    const s = fi.exec(o), r = s ? s[2] : o, i = s ? `op:${r}` : `plan:${o}`, u = e.get(i) ?? { problem: r, operations: [], message: "" };
    s && u.operations.push(Number(s[1])), e.set(i, u);
  }
  for (const n of e.values())
    if (!n.operations.length) n.message = n.problem;
    else if (n.operations.length === 1) n.message = `Operation ${n.operations[0]} ${n.problem}`;
    else {
      const [o, ...s] = n.problem.split(" "), r = pi[o];
      n.message = r ? `Operations ${mn(n.operations)} ${[r, ...s].join(" ")}` : `Operations ${mn(n.operations)}: ${n.problem}`;
    }
  return [...e.values()];
}
const mi = (t) => At.filter((e) => Xt[e].includes(t));
function gi(t) {
  const e = /* @__PURE__ */ new Set();
  for (const { problem: n } of ao(t)) {
    if (/^count must be an integer/.test(n)) {
      e.add('add_nodes requires count, a whole number: how many notes it adds. With ids, count is ids.length (count 1 with ids ["a"]).');
      continue;
    }
    const o = /^has an unknown field: ([A-Za-z_]+)\.$/.exec(n);
    if (o) {
      const s = o[1], r = mi(s);
      s === "connectionIds" ? e.add("connect_nodes names its new connectors with ids; connectionIds is only for disconnect_nodes and update_connections.") : r.length ? e.add(`${s} belongs to ${r.join(", ")} only.`) : e.add(`No operation takes ${s}.`);
      continue;
    }
    /^needs both x and y/.test(n) && e.add("add_nodes gives both x and y, or neither (then placement says where the notes go)."), /^has an unsupported kind/.test(n) && e.add(`kind is one of ${At.join(", ")}.`);
  }
  return [...e];
}
function Hi(t = {}) {
  const e = Kt(t), n = (o, s) => Object.fromEntries(Object.entries(o).map(([r, i]) => [r, { ...B(s(i)), description: i.description }]));
  return {
    version: 1,
    kinds: Object.fromEntries(At.map((o) => [o, { fields: Xt[o].filter((s) => s !== "kind") }])),
    noteKeys: { ...n(L, (o) => o.spec(e)), ...n(Pt, (o) => o.spec) },
    noteStyleKeys: [...Te],
    connectorKeys: n(ft, (o) => o.spec),
    connectorStyleKeys: [...Pe],
    slateKeys: Object.fromEntries(
      Object.entries(St).map(([o, s]) => [
        o,
        { ...o === "background" ? Vn() : o === "style" ? Hn() : B(s.spec), description: s.description }
      ])
    ),
    selector: Jn(),
    layouts: [...Ee],
    presets: [...Ne],
    limits: Vt(t),
    shapes: e.shapes,
    fonts: e.fonts,
    animations: e.animations,
    effects: e.effects,
    errors: {
      invalid_operation_plan: "400: the plan breaks the contract; the message lists each problem.",
      ambiguous_selector: "400: a text selector matched several notes; details.candidates lists them.",
      no_match: "409 on save: an operation matched no notes or connectors. A preview reports it as a warning instead.",
      note_limit: "422: the plan would leave more notes than the slate may hold.",
      connector_limit: "422: one connect_nodes would join more pairs than limits.connectorsPerOperation, or the slate would hold more connectors than limits.connectorsPerSlate.",
      id_taken: "409: add_nodes or connect_nodes named an id already in use; details.ids lists them."
    }
  };
}
function yi(t = {}, e = {}) {
  const n = Kt(t), o = Vt(t), s = (a) => {
    const c = B(L[a].spec(n));
    return e.modelTool ? fs(c) : c;
  }, r = (a) => Object.fromEntries(a.map((c) => [c, s(c)])), i = (a) => Object.fromEntries(a.map((c) => [c, { ...s(c), description: L[c].description }])), u = (a) => Object.fromEntries(a.map((c) => [c, B(ft[c].spec)])), y = Jn(), p = { type: "array", items: { type: "string" } }, m = co();
  return {
    type: "object",
    additionalProperties: !1,
    required: ["message", "operations"],
    properties: {
      message: {
        type: "string",
        description: "A concise, natural response describing exactly what will change. Do not claim an operation that is absent from operations."
      },
      operations: {
        type: "array",
        minItems: 1,
        maxItems: o.operationsPerPlan,
        // On the array as well as its items: a renderer that reads property descriptions only
        // (the exec declarations) still shows which fields each kind takes, and that add_nodes needs count.
        description: bi(o.notesPerAdd),
        items: {
          type: "object",
          additionalProperties: !1,
          required: ["kind"],
          description: `Fields by kind (any other field is refused). ${m}. add_nodes requires count.`,
          properties: {
            kind: { type: "string", enum: [...At], description: "Which operation this is; it decides the fields the operation may carry." },
            count: {
              type: "integer",
              minimum: 1,
              maximum: o.notesPerAdd,
              description: `add_nodes only, and required there: how many notes it adds, 1 to ${o.notesPerAdd}. With ids, count is normally ids.length (never fewer). Other kinds take no count.`
            },
            ...r(["shape", "text", "x", "y", "width", "height"]),
            preset: {
              type: "string",
              enum: [...Ne],
              description: "add_nodes: text (no fill or border) or sticky (a sticky note), as the note toolbar makes them. Gives the shape when none is given."
            },
            ids: { ...p, description: "add_nodes and duplicate_nodes: new note ids (1 to 64 letters, digits, _ or -), which later operations in the plan may name. connect_nodes: ids for the new connectors, one per pair. tidy_ink: ids for the notes its strokes become. An id already in use is refused." },
            connectionIds: {
              ...p,
              description: "disconnect_nodes and update_connections only: ids of connectors already on the slate. connect_nodes names its new connectors with ids, never connectionIds."
            },
            gap: { type: "number", minimum: 0, maximum: 2e3 },
            offset: { ...B({ type: "point" }), description: "duplicate_nodes: how far the copies sit from the notes copied; 20, 20 when left out." },
            placement: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: where to put the notes. With x and y, only arrangement and gap apply. connect: true with relativeTo makes notes that copy that note's look and are joined to it, 75 from its edge, as the canvas's connection handles do.",
              properties: {
                relativeTo: { type: "string" },
                direction: { type: "string", enum: [...Rn] },
                arrangement: { type: "string", enum: [...Dn] },
                gap: { type: "number", minimum: 0, maximum: 2e3 },
                connect: { type: "boolean" }
              }
            },
            // Not in a model's tool: a model asks the host's add-media action, which fetches and stores the poster.
            ...e.modelTool ? {} : { media: {
              type: "object",
              additionalProperties: !1,
              required: ["url"],
              description: "add_nodes, count 1, no shape, preset or text: a media note, a video from YouTube, Vimeo or Loom drawn as its poster with a play button; it plays where it sits when someone presses play, never on its own. Hosts add videos through their own add-media action, which fetches the title and stores the poster.",
              properties: {
                url: { type: "string", maxLength: W.urlLength, description: "The video's address." },
                title: { type: "string", maxLength: W.titleLength },
                author: { type: "string", maxLength: W.authorLength },
                start: { type: "integer", minimum: 1, maximum: W.startSeconds, description: "Where to start, in seconds." },
                poster: { type: "string", maxLength: W.urlLength, pattern: "^(https://\\S+|/[^/\\\\\\s]\\S*)$", description: "The poster picture: an https address, or a path on this app (/...)." },
                posterWidth: { type: "number", minimum: 1, maximum: 1e4 },
                posterHeight: { type: "number", minimum: 1, maximum: 1e4 }
              }
            } },
            // Not in a model's tool: a photo comes from a person's phone through the host's add-photo action, which cleans and stores it.
            ...e.modelTool ? {} : { photo: {
              type: "object",
              additionalProperties: !1,
              required: ["url", "width", "height"],
              description: "add_nodes, count 1, no shape, preset, text or media: a photo note, a picture the host stored, drawn as the whole note at 320 on its longer side. Hosts add photos through their own add-photo action, which turns the picture upright, shrinks it and removes its location data.",
              properties: {
                url: { type: "string", maxLength: rt.urlLength, pattern: "^(https://\\S+|/(files|sbimages)/\\S+)$", description: "The stored picture: an https address, or a path in this app's file store (/files/... or /sbimages/...)." },
                width: { type: "number", minimum: 1, maximum: rt.dimension, description: "The picture's width in pixels." },
                height: { type: "number", minimum: 1, maximum: rt.dimension, description: "The picture's height in pixels." },
                alt: { type: "string", maxLength: rt.altLength, description: "What the photo shows, for a screen reader." }
              }
            } },
            // Not in a model's tool: a model tidies ink (tidy_ink) but does not draw strokes point by point.
            ...e.modelTool ? {} : { ink: {
              type: "object",
              additionalProperties: !1,
              required: ["points"],
              description: "add_nodes, count 1, no shape, preset, text, x, y, width, height, placement or style: one freehand stroke, drawn as a note whose outline is the stroke (wider where a pen pressed harder). Its points give its place and size. tidy_ink turns pen strokes that look like a box, oval, triangle, diamond or straight line into that shape.",
              properties: {
                points: {
                  type: "array",
                  minItems: 1,
                  maxItems: J.points,
                  items: { type: "array", minItems: 2, maxItems: 3, items: { type: "number" } },
                  description: "[x, y] or [x, y, pressure 0 to 1] in canvas units, in drawing order."
                },
                tool: { type: "string", enum: ["pen", "highlighter"], description: "pen (the default) or highlighter (wide, see-through)." },
                color: { type: "string", pattern: "^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$" },
                size: { type: "number", minimum: J.minSize, maximum: J.maxSize, description: "Width in canvas units: 4 for a pen, 18 for a highlighter when left out." }
              }
            } },
            style: {
              type: "object",
              additionalProperties: !1,
              description: "add_nodes: note keys for the new notes. connect_nodes: connector keys for the new connectors.",
              properties: { ...r(Te), ...u(Pe) }
            },
            target: y,
            from: y,
            to: {
              ...y,
              description: `${y.description} connect_nodes may instead give {point: {x, y}} for a connector with a free end.`,
              properties: { ...y.properties, point: B({ type: "point" }) }
            },
            layout: {
              type: "string",
              enum: [...Ee],
              description: "arrange_nodes: row, column, grid, circle; align-* and distribute-* as the canvas aligns by what you see; tidy moves notes apart until none overlaps; tree lays connected notes out in layers under their root."
            },
            changes: {
              type: "object",
              additionalProperties: !1,
              minProperties: 1,
              description: `update_nodes: note keys (and order: front or back). update_connections: connector keys. update_slate: ${Object.keys(St).join(", ")}.`,
              properties: {
                ...i(Object.keys(L)),
                ...Object.fromEntries(Object.entries(Pt).map(([a, c]) => [a, B(c.spec)])),
                ...u(Object.keys(ft)),
                ...Object.fromEntries(
                  Object.entries(St).map(([a, c]) => [a, a === "background" ? Vn() : a === "style" ? Hn() : B(c.spec)])
                )
              }
            }
          }
        }
      }
    }
  };
}
function co() {
  return At.map((t) => `${t}: ${Xt[t].filter((e) => e !== "kind").join(", ")}`).join("; ");
}
function bi(t = 20) {
  return [
    `The operations, applied in order. Each operation's kind decides which fields it may carry; any other field is refused. Fields by kind: ${co()}.`,
    `add_nodes requires count (1 to ${t}): one add_nodes may add several notes (count 3, ids ["a","b","c"]) or one (count 1, ids ["a"]).`,
    "connect_nodes names its new connectors with ids (one per pair); connectionIds is only for disconnect_nodes and update_connections.",
    'Examples: {"kind":"add_nodes","count":1,"ids":["title"],"shape":"rectangle","text":"Title","x":0,"y":0,"width":240,"height":80}; {"kind":"add_nodes","count":2,"ids":["a","b"],"shape":"rectangle","text":"Step","placement":{"relativeTo":"title","direction":"below","arrangement":"row"}}; {"kind":"connect_nodes","from":{"ids":["title"]},"to":{"ids":["a"]},"ids":["title-a"]}; {"kind":"update_nodes","target":{"ids":["a"]},"changes":{"text":"First step"}}.'
  ].join(" ");
}
const Xi = Object.freeze({
  name: "applySlateOperations",
  description: "Edit the existing slate without starting a new slate, replacing its content, or changing its theme unless the user explicitly asked for that. Always include a natural completion message.",
  parameters: yi({}, { modelTool: !0 })
});
function Ki(t) {
  return `Call applySlateOperations again with a safe, valid plan. ${[...ao(t).map((n) => n.message), ...gi(t)].join(" ")}`;
}
function Vi(t) {
  if (typeof t?.message == "string" && t.message.trim()) return t.message.trim();
  const e = (t?.operations || []).reduce(
    (n, o) => n + (o.kind === "add_nodes" ? o.count || 0 : 1),
    0
  );
  return `Done — I applied ${e} ${e === 1 ? "change" : "changes"} to the slate.`;
}
export {
  vr as $,
  he as A,
  zi as B,
  ds as C,
  ps as D,
  Ni as E,
  Gt as F,
  Ye as G,
  Yo as H,
  Fe as I,
  Fo as J,
  zs as K,
  js as L,
  ko as M,
  mo as N,
  Yi as O,
  Ci as P,
  Li as Q,
  ye as R,
  Ei as S,
  dt as T,
  Ti as U,
  Ys as V,
  as as W,
  Rs as X,
  Ds as Y,
  Le as Z,
  Bi as _,
  Si as a,
  co as a$,
  L as a0,
  Ri as a1,
  Pi as a2,
  Gi as a3,
  to as a4,
  qr as a5,
  Nt as a6,
  J as a7,
  no as a8,
  Fr as a9,
  Zs as aA,
  le as aB,
  Ee as aC,
  dr as aD,
  W as aE,
  Pt as aF,
  Te as aG,
  Sn as aH,
  pn as aI,
  Xt as aJ,
  Y as aK,
  Oo as aL,
  Nr as aM,
  Ne as aN,
  Yt as aO,
  St as aP,
  At as aQ,
  Xi as aR,
  $o as aS,
  Ir as aT,
  Ws as aU,
  Cn as aV,
  Vt as aW,
  Kt as aX,
  Hi as aY,
  ao as aZ,
  Vi as a_,
  Qn as aa,
  vi as ab,
  vo as ac,
  yn as ad,
  rt as ae,
  _i as af,
  Cr as ag,
  oo as ah,
  eo as ai,
  zr as aj,
  Zn as ak,
  Br as al,
  xe as am,
  ri as an,
  lt as ao,
  ii as ap,
  j as aq,
  er as ar,
  tr as as,
  vn as at,
  ue as au,
  Js as av,
  ft as aw,
  Pe as ax,
  lr as ay,
  hi as az,
  $i as b,
  Ki as b0,
  mn as b1,
  bi as b2,
  Se as b3,
  gi as b4,
  Wi as b5,
  Ro as b6,
  $n as b7,
  qi as b8,
  zn as b9,
  yi as ba,
  Gr as bb,
  Lr as bc,
  Ui as bd,
  Bs as be,
  Wr as bf,
  bo as c,
  wo as d,
  zo as e,
  xo as f,
  Oi as g,
  Mi as h,
  So as i,
  Ii as j,
  Ai as k,
  ji as l,
  Ao as m,
  yo as n,
  An as o,
  kn as p,
  Mn as q,
  fe as r,
  $e as s,
  H as t,
  es as u,
  Di as v,
  Fi as w,
  Do as x,
  As as y,
  _s as z
};
//# sourceMappingURL=describe-9x8b0sRa.mjs.map
