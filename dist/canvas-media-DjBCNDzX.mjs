const w = ["youtube", "vimeo", "loom", "gamma"], b = Object.freeze({
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom",
  gamma: "Gamma"
}), v = Object.freeze(["youtube", "vimeo", "loom"]), $ = (t) => v.includes(t), S = Object.freeze({ width: 320, height: 180 }), y = Object.freeze({ width: 640, height: 360 }), z = (t) => t === "gamma" ? y : S, h = Object.freeze({ urlLength: 2e3, titleLength: 300, authorLength: 120, startSeconds: 86400 }), f = /^[A-Za-z0-9_-]{11}$/, u = /^\d{1,12}$/, i = /^[0-9a-f]{6,20}$/i, p = /^[0-9a-f]{32}$/i, d = /^[a-z0-9]{8,40}$/, O = /^[A-Za-z0-9-]{1,200}$/, _ = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com", "youtube-nocookie.com"]), E = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]), I = /* @__PURE__ */ new Set(["loom.com", "www.loom.com"]), M = /* @__PURE__ */ new Set(["gamma.app", "www.gamma.app"]);
function c(t) {
  if (!t) return;
  const o = String(t).trim().toLowerCase();
  let e;
  if (/^\d+$/.test(o)) e = Number(o);
  else {
    const r = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(o);
    if (!r || !r[0]) return;
    e = Number(r[1] || 0) * 3600 + Number(r[2] || 0) * 60 + Number(r[3] || 0);
  }
  return Number.isSafeInteger(e) && e > 0 && e <= h.startSeconds ? e : void 0;
}
function l(t) {
  return t.hostname.toLowerCase().replace(/\.$/, "");
}
function L(t) {
  const o = l(t), e = t.pathname.split("/").filter(Boolean);
  let r;
  if (o === "youtu.be" ? r = e[0] : e[0] === "watch" ? r = t.searchParams.get("v") ?? void 0 : ["shorts", "embed", "live", "v"].includes(e[0]) && (r = e[1]), !r || !f.test(r)) return null;
  const s = c(t.searchParams.get("t") ?? t.searchParams.get("start"));
  return { provider: "youtube", id: r, url: `https://www.youtube.com/watch?v=${r}`, ...s ? { start: s } : {} };
}
function A(t) {
  const o = l(t), e = t.pathname.split("/").filter(Boolean);
  let r, s;
  if (o === "player.vimeo.com") {
    if (e[0] !== "video") return null;
    r = e[1], s = t.searchParams.get("h") ?? void 0;
  } else {
    const n = e.findIndex((g) => u.test(g));
    if (n < 0) return null;
    r = e[n];
    const a = e[n + 1];
    a && i.test(a) && (s = a);
  }
  if (!r || !u.test(r)) return null;
  s !== void 0 && !i.test(s) && (s = void 0);
  const m = c((t.hash.match(/t=([0-9hms]+)/i) || [])[1]);
  return {
    provider: "vimeo",
    id: r,
    url: s ? `https://vimeo.com/${r}/${s}` : `https://vimeo.com/${r}`,
    ...s ? { hash: s } : {},
    ...m ? { start: m } : {}
  };
}
function T(t) {
  const o = t.pathname.split("/").filter(Boolean);
  if (!["share", "embed"].includes(o[0])) return null;
  const e = o[1] ? o[1].split("-").pop() : void 0;
  if (!e || !p.test(e)) return null;
  const r = e.toLowerCase(), s = c(t.searchParams.get("t"));
  return { provider: "loom", id: r, url: `https://www.loom.com/share/${r}`, ...s ? { start: s } : {} };
}
function P(t) {
  const o = t.pathname.split("/").filter(Boolean);
  if (o.length !== 2 || !["docs", "public", "embed"].includes(o[0])) return null;
  const e = o[1];
  if (!O.test(e)) return null;
  const r = o[0] === "embed" ? e : e.split("-").pop();
  if (!r || !d.test(r)) return null;
  const s = o[0] === "embed" ? "" : e.slice(0, e.length - r.length).replace(/-+$/, "");
  return { provider: "gamma", id: r, url: `https://gamma.app/docs/${s ? `${s}-` : ""}${r}` };
}
function D(t) {
  if (typeof t != "string") return null;
  const o = t.trim();
  if (!o || o.length > h.urlLength || /\s/.test(o)) return null;
  let e;
  try {
    e = new URL(/^[a-z][a-z0-9+.-]*:/i.test(o) ? o : `https://${o}`);
  } catch {
    return null;
  }
  if (e.protocol !== "https:" && e.protocol !== "http:" || e.username || e.password || e.port) return null;
  const r = l(e);
  return _.has(r) ? L(e) : E.has(r) ? A(e) : I.has(r) ? T(e) : M.has(r) ? P(e) : null;
}
function U(t, { play: o = !1 } = {}) {
  const e = o ? "1" : "0";
  switch (t?.provider) {
    case "youtube": {
      if (!f.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: e, rel: "0", playsinline: "1", modestbranding: "1" });
      return t.start && r.set("start", String(t.start)), `https://www.youtube-nocookie.com/embed/${t.id}?${r}`;
    }
    case "vimeo": {
      if (!u.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: e, dnt: "1" });
      return t.hash && i.test(t.hash) && r.set("h", t.hash), `https://player.vimeo.com/video/${t.id}?${r}${t.start ? `#t=${t.start}s` : ""}`;
    }
    case "loom": {
      if (!p.test(t.id)) return null;
      const r = new URLSearchParams({ autoplay: e, hide_owner: "true", hideEmbedTopBar: "true" });
      return t.start && r.set("t", String(t.start)), `https://www.loom.com/embed/${t.id}?${r}`;
    }
    case "gamma":
      return d.test(t.id) ? `https://gamma.app/embed/${t.id}` : null;
    default:
      return null;
  }
}
function H(t, o) {
  t.media = { ...o }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.imageFit = "cover";
  const e = o.provider === "gamma" ? "#22163f" : "#111418";
  t.backgroundColor = e, t.borderColor = e, t.showTextTab = !1, o.poster ? (t.image = o.poster, t.imageOrigWidth = o.posterWidth || 480, t.imageOrigHeight = o.posterHeight || 360) : delete t.image;
}
function V(t) {
  if (!t || !w.includes(t.provider)) return "Video";
  const o = b[t.provider];
  return $(t.provider) ? t.title ? `Video: ${t.title} (${o})` : `${o} video` : t.title ? `${o}: ${t.title}` : o;
}
export {
  b as M,
  V as a,
  U as b,
  $ as i,
  z as m,
  D as p,
  H as s
};
