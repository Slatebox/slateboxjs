const g = ["youtube", "vimeo", "loom", "gamma"], v = Object.freeze({
  youtube: "YouTube",
  vimeo: "Vimeo",
  loom: "Loom",
  gamma: "Gamma"
}), $ = Object.freeze(["youtube", "vimeo", "loom"]), S = (t) => $.includes(t), y = Object.freeze({ width: 320, height: 180 }), O = Object.freeze({ width: 640, height: 360 }), D = (t) => t === "gamma" ? O : y, p = Object.freeze({ urlLength: 2e3, titleLength: 300, authorLength: 120, startSeconds: 86400 }), f = /^[A-Za-z0-9_-]{11}$/, c = /^\d{1,12}$/, u = /^[0-9a-f]{6,20}$/i, d = /^[0-9a-f]{32}$/i, w = /^[a-z0-9]{8,40}$/, E = /^[A-Za-z0-9-]{1,200}$/, M = /* @__PURE__ */ new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be", "www.youtube-nocookie.com", "youtube-nocookie.com"]), _ = /* @__PURE__ */ new Set(["vimeo.com", "www.vimeo.com", "player.vimeo.com"]), I = /* @__PURE__ */ new Set(["loom.com", "www.loom.com"]), L = /* @__PURE__ */ new Set(["gamma.app", "www.gamma.app"]);
function i(t) {
  if (!t) return;
  const r = String(t).trim().toLowerCase();
  let e;
  if (/^\d+$/.test(r)) e = Number(r);
  else {
    const o = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(r);
    if (!o || !o[0]) return;
    e = Number(o[1] || 0) * 3600 + Number(o[2] || 0) * 60 + Number(o[3] || 0);
  }
  return Number.isSafeInteger(e) && e > 0 && e <= p.startSeconds ? e : void 0;
}
function l(t) {
  return t.hostname.toLowerCase().replace(/\.$/, "");
}
function z(t) {
  const r = l(t), e = t.pathname.split("/").filter(Boolean);
  let o;
  if (r === "youtu.be" ? o = e[0] : e[0] === "watch" ? o = t.searchParams.get("v") ?? void 0 : ["shorts", "embed", "live", "v"].includes(e[0]) && (o = e[1]), !o || !f.test(o)) return null;
  const s = i(t.searchParams.get("t") ?? t.searchParams.get("start"));
  return { provider: "youtube", id: o, url: `https://www.youtube.com/watch?v=${o}`, ...s ? { start: s } : {} };
}
function A(t) {
  const r = l(t), e = t.pathname.split("/").filter(Boolean);
  let o, s;
  if (r === "player.vimeo.com") {
    if (e[0] !== "video") return null;
    o = e[1], s = t.searchParams.get("h") ?? void 0;
  } else {
    const n = e.findIndex((b) => c.test(b));
    if (n < 0) return null;
    o = e[n];
    const a = e[n + 1];
    a && u.test(a) && (s = a);
  }
  if (!o || !c.test(o)) return null;
  s !== void 0 && !u.test(s) && (s = void 0);
  const m = i((t.hash.match(/t=([0-9hms]+)/i) || [])[1]);
  return {
    provider: "vimeo",
    id: o,
    url: s ? `https://vimeo.com/${o}/${s}` : `https://vimeo.com/${o}`,
    ...s ? { hash: s } : {},
    ...m ? { start: m } : {}
  };
}
function T(t) {
  const r = t.pathname.split("/").filter(Boolean);
  if (!["share", "embed"].includes(r[0])) return null;
  const e = r[1] ? r[1].split("-").pop() : void 0;
  if (!e || !d.test(e)) return null;
  const o = e.toLowerCase(), s = i(t.searchParams.get("t"));
  return { provider: "loom", id: o, url: `https://www.loom.com/share/${o}`, ...s ? { start: s } : {} };
}
function P(t) {
  const r = t.pathname.split("/").filter(Boolean);
  if (r.length !== 2 || !["docs", "public", "embed"].includes(r[0])) return null;
  const e = r[1];
  if (!E.test(e)) return null;
  const o = r[0] === "embed" ? e : e.split("-").pop();
  if (!o || !w.test(o)) return null;
  const s = r[0] === "embed" ? "" : e.slice(0, e.length - o.length).replace(/-+$/, "");
  return { provider: "gamma", id: o, url: `https://gamma.app/docs/${s ? `${s}-` : ""}${o}` };
}
function j(t) {
  if (typeof t != "string") return null;
  const r = t.trim();
  if (!r || r.length > p.urlLength || /\s/.test(r)) return null;
  let e;
  try {
    e = new URL(/^[a-z][a-z0-9+.-]*:/i.test(r) ? r : `https://${r}`);
  } catch {
    return null;
  }
  if (e.protocol !== "https:" && e.protocol !== "http:" || e.username || e.password || e.port) return null;
  const o = l(e);
  return M.has(o) ? z(e) : _.has(o) ? A(e) : I.has(o) ? T(e) : L.has(o) ? P(e) : null;
}
const h = (t) => `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
function N(t) {
  return t?.end ? `${h(t.start || 0)} to ${h(t.end)}` : void 0;
}
const U = Object.freeze({
  youtube: Object.freeze(["https://www.youtube-nocookie.com", "https://www.youtube.com", "https://i.ytimg.com"]),
  vimeo: Object.freeze(["https://player.vimeo.com", "https://i.vimeocdn.com", "https://f.vimeocdn.com"]),
  loom: Object.freeze(["https://www.loom.com", "https://cdn.loom.com"]),
  gamma: Object.freeze(["https://gamma.app"])
});
function H(t, { play: r = !1, origin: e } = {}) {
  const o = r ? "1" : "0";
  switch (t?.provider) {
    case "youtube": {
      if (!f.test(t.id)) return null;
      const s = new URLSearchParams({ autoplay: o, rel: "0", playsinline: "1", modestbranding: "1" });
      return t.start && s.set("start", String(t.start)), t.end && t.end > (t.start || 0) && s.set("end", String(t.end)), e && /^https?:\/\/[^/\s]+$/.test(e) && (s.set("enablejsapi", "1"), s.set("origin", e)), `https://www.youtube-nocookie.com/embed/${t.id}?${s}`;
    }
    case "vimeo": {
      if (!c.test(t.id)) return null;
      const s = new URLSearchParams({ autoplay: o, dnt: "1" });
      return t.hash && u.test(t.hash) && s.set("h", t.hash), `https://player.vimeo.com/video/${t.id}?${s}${t.start ? `#t=${t.start}s` : ""}`;
    }
    case "loom": {
      if (!d.test(t.id)) return null;
      const s = new URLSearchParams({ autoplay: o, hide_owner: "true", hideEmbedTopBar: "true" });
      return t.start && s.set("t", String(t.start)), `https://www.loom.com/embed/${t.id}?${s}`;
    }
    case "gamma":
      return w.test(t.id) ? `https://gamma.app/embed/${t.id}` : null;
    default:
      return null;
  }
}
function V(t, r) {
  t.media = { ...r }, t.text = "", t.shape = "rectangle", t.vectorPath = "rectangle", t.shapeHint = "rectangle", t.imageFit = "cover";
  const e = r.provider === "gamma" ? "#22163f" : "#111418";
  t.backgroundColor = e, t.borderColor = e, t.showTextTab = !1, r.poster ? (t.image = r.poster, t.imageOrigWidth = r.posterWidth || 480, t.imageOrigHeight = r.posterHeight || 360) : delete t.image;
}
function R(t) {
  if (!t || !g.includes(t.provider)) return "Video";
  const r = v[t.provider];
  return S(t.provider) ? t.title ? `Video: ${t.title} (${r})` : `${r} video` : t.title ? `${r}: ${t.title}` : r;
}
export {
  U as M,
  v as a,
  N as b,
  R as c,
  H as d,
  S as i,
  D as m,
  j as p,
  V as s
};
