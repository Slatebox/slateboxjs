import { M as V, a as $, i as w, b as I, c as S, d as W } from "./canvas-media-B8xSl7lo.mjs";
const f = "http://www.w3.org/2000/svg", L = "http://www.w3.org/1999/xhtml", E = Object.freeze({
  overlay: "media-note-overlay",
  play: "media-note-play",
  player: "media-note-player",
  close: "media-note-close",
  open: "media-note-open"
}), J = "allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox", X = "autoplay; encrypted-media; picture-in-picture; fullscreen", C = (m, t, n) => Math.max(t, Math.min(n, m)), z = Object.freeze({ cap: 8e3, afterLoad: 2500 }), Y = 3, q = /* @__PURE__ */ new Set([1, 2, 0, 5]), D = "https://www.youtube-nocookie.com", Z = /^(?:https:\/\/|\/(?!\/))[^\s"'()\\]+$/;
function R(m) {
  const t = typeof document < "u" ? document.head : null;
  for (const n of V[m] || []) {
    if (!t || t.querySelector(`link[rel="preconnect"][href="${n}"]`)) continue;
    const e = document.createElement("link");
    e.rel = "preconnect", e.href = n, t.appendChild(e);
  }
}
function K(m, t, n) {
  const e = Math.max(1, Math.floor(t / (n * 0.56)));
  return m.length <= e ? m : `${m.slice(0, Math.max(1, e - 1)).trimEnd()}…`;
}
class tt {
  constructor(t) {
    this.enabled = !0, this.overlay = null, this.playButton = null, this.player = null, this.closeButton = null, this.openButton = null, this.waiting = null, this.node = t;
  }
  // ─── Isolated class contract ─────────────────────────────────────
  enable() {
    this.enabled = !0;
  }
  /** Stops any playback; the poster stays drawn. */
  disable() {
    this.stop(), this.enabled = !1;
  }
  isEnabled() {
    return this.enabled;
  }
  /** Store a new video on the note and draw it. */
  updateOptions(t) {
    t ? this.node.options.media = { ...t } : delete this.node.options.media, this.render();
  }
  // ─── Reading ─────────────────────────────────────────────────────
  get() {
    const t = this.node?.options?.media;
    return t && typeof t == "object" && t.provider && t.id ? t : null;
  }
  hasMedia() {
    return this.get() !== null;
  }
  isPlaying() {
    return this.player !== null;
  }
  /**
   * Whether this note may play here. A host that draws a still picture of a slate
   * (a slate's card, a gallery tile, a draft, a presenter's overview) sets the
   * slate option `mediaPlayback: false`: the note shows its poster, play button
   * and caption, and pressing it does nothing (a press opens what the picture
   * stands for, as on any other note).
   */
  canPlay() {
    return this.enabled && this.node?.slate?.options?.mediaPlayback !== !1;
  }
  // ─── Drawing ─────────────────────────────────────────────────────
  /** Draw (or redraw, after a resize) the poster's play button and caption. */
  render() {
    this.removeOverlay();
    const t = this.get(), n = this.node?.svgGroup?.node;
    if (!t || !n) {
      this.player && this.stop();
      return;
    }
    const e = Number(this.node.options.width) || 0, s = Number(this.node.options.height) || 0;
    if (e <= 0 || s <= 0) return;
    const { x: o, y: i } = this.origin(), r = document.createElementNS(f, "g");
    r.setAttribute("class", E.overlay), r.setAttribute("data-media-provider", t.provider);
    const a = C(s * 0.075, 9, 18), d = Math.round(a * 0.8 * 10) / 10, b = C(e * 0.03, 6, 14), l = Math.round(a * 1.35 + d * 1.35 + b), h = s >= 70 && e >= 90;
    if (h) {
      const p = document.createElementNS(f, "rect");
      p.setAttribute("x", String(o)), p.setAttribute("y", String(i + s - l)), p.setAttribute("width", String(e)), p.setAttribute("height", String(l)), p.setAttribute("fill", "#000000"), p.setAttribute("fill-opacity", "0.58"), p.setAttribute("pointer-events", "none"), r.appendChild(p);
      const v = $[t.provider] || "Video", O = w(t.provider), P = O ? t.author ? `${v} · ${t.author}` : v : `${v} · ${t.url.replace(/^https:\/\//, "")}`, _ = I(t), j = _ ? `${P} · ${_}` : P, G = [
        [t.title || (O ? `${v} video` : v), a, "700", "1"],
        [j, d, "500", "0.82"]
      ];
      let T = i + s - l + b / 2 + a;
      for (const [F, k, H, U] of G) {
        const y = document.createElementNS(f, "text");
        y.setAttribute("x", String(o + b)), y.setAttribute("y", String(Math.round(T * 10) / 10)), y.setAttribute("font-family", "Manrope, Arial, sans-serif"), y.setAttribute("font-size", String(k)), y.setAttribute("font-weight", H), y.setAttribute("fill", "#ffffff"), y.setAttribute("fill-opacity", U), y.setAttribute("pointer-events", "none"), y.textContent = K(F, e - b * 2, k), r.appendChild(y), T += k * 1.35;
      }
    }
    const c = C(Math.min(e, s) * 0.16, 12, 36), M = o + e / 2, N = i + (h ? (s - l) / 2 : s / 2), B = this.canPlay(), u = document.createElementNS(f, "g");
    if (u.setAttribute("class", E.play), B) {
      u.setAttribute("role", "button"), u.setAttribute("tabindex", "0");
      const p = I(t);
      u.setAttribute(
        "aria-label",
        w(t.provider) ? p ? `Play video: ${t.title || `${$[t.provider]} video`}, ${p}` : `Play ${S(t)}` : `Open ${S(t)} here`
      ), u.setAttribute("style", "cursor:pointer");
    } else
      u.setAttribute("aria-hidden", "true"), u.setAttribute("pointer-events", "none");
    const A = document.createElementNS(f, "circle");
    A.setAttribute("cx", String(M)), A.setAttribute("cy", String(N)), A.setAttribute("r", String(c)), A.setAttribute("fill", "#000000"), A.setAttribute("fill-opacity", "0.62"), A.setAttribute("stroke", "#ffffff"), A.setAttribute("stroke-width", String(C(c * 0.09, 1.5, 3))), u.appendChild(A);
    const x = document.createElementNS(f, "path"), g = c * 0.42;
    if (x.setAttribute("d", `M ${M - g * 0.7} ${N - g} L ${M + g} ${N} L ${M - g * 0.7} ${N + g} Z`), x.setAttribute("fill", "#ffffff"), x.setAttribute("pointer-events", "none"), u.appendChild(x), r.appendChild(u), B) {
      this.bindActivate(u, () => this.play());
      const p = () => R(t.provider);
      u.addEventListener("pointerenter", p, { once: !0 }), u.addEventListener("focus", p, { once: !0 });
    }
    n.appendChild(r), this.overlay = r, this.playButton = u, n.setAttribute("aria-label", S(t)), n.setAttribute("data-media-note", t.provider), this.player && (r.setAttribute("display", "none"), this.sizePlayer());
  }
  /** Redraw for a new size (Node.setSize calls this). */
  update() {
    this.hasMedia() && this.render();
  }
  // ─── Playing ─────────────────────────────────────────────────────
  /** Put the player over the poster and start it. Returns false when there is nothing to play. */
  play() {
    const t = this.get(), n = this.node?.svgGroup?.node;
    if (!this.canPlay() || !t || !n) return !1;
    if (this.player) return !0;
    const e = t.provider === "youtube", s = typeof location < "u" ? location.origin : void 0, o = W(t, { play: !0, ...e && s ? { origin: s } : {} });
    if (!o) return !1;
    R(t.provider);
    const i = document.createElementNS(f, "foreignObject");
    i.setAttribute("class", E.player);
    const r = document.createElementNS(L, "div"), a = typeof this.node.options.image == "string" && Z.test(this.node.options.image) ? this.node.options.image : "";
    r.setAttribute(
      "style",
      `width:100%;height:100%;margin:0;padding:0;position:relative;overflow:hidden;background:#111418${a ? ` url("${a}") center/cover no-repeat` : ""}`
    );
    const d = document.createElementNS(L, "iframe");
    d.setAttribute("src", o), d.setAttribute("title", S(t)), d.setAttribute("sandbox", J), d.setAttribute("allow", X), d.setAttribute("allowfullscreen", ""), d.setAttribute("referrerpolicy", "strict-origin-when-cross-origin"), d.setAttribute("style", "width:100%;height:100%;border:0;display:block;opacity:0;transition:opacity .2s"), r.appendChild(d);
    const b = this.spinner();
    r.appendChild(b), i.appendChild(r), n.appendChild(i), this.player = i;
    const l = document.createElementNS(f, "g");
    l.setAttribute("class", E.close), l.setAttribute("role", "button"), l.setAttribute("tabindex", "0"), l.setAttribute("aria-label", w(t.provider) ? "Stop the video" : `Close ${$[t.provider]}`), l.setAttribute("style", "cursor:pointer");
    const h = document.createElementNS(f, "circle");
    h.setAttribute("r", "11"), h.setAttribute("fill", "#000000"), h.setAttribute("fill-opacity", "0.72"), h.setAttribute("stroke", "#ffffff"), h.setAttribute("stroke-width", "1.5"), l.appendChild(h);
    const c = document.createElementNS(f, "path");
    return c.setAttribute("d", "M -4 -4 L 4 4 M 4 -4 L -4 4"), c.setAttribute("stroke", "#ffffff"), c.setAttribute("stroke-width", "2"), c.setAttribute("stroke-linecap", "round"), c.setAttribute("pointer-events", "none"), l.appendChild(c), n.appendChild(l), this.closeButton = l, this.bindActivate(l, () => this.stop()), w(t.provider) || this.addOpenButton(n, t), this.overlay && this.overlay.setAttribute("display", "none"), this.sizePlayer(), this.waitToShow(d, b, e), this.node.slate?.announce?.(`${w(t.provider) ? "Playing" : "Showing"} ${S(t)}`), !0;
  }
  /** Take the player away and show the poster again. */
  stop() {
    this.waiting?.();
    const t = this.player !== null;
    if (this.player?.remove(), this.player = null, this.closeButton?.remove(), this.closeButton = null, this.openButton?.remove(), this.openButton = null, this.overlay && this.overlay.removeAttribute("display"), t)
      try {
        this.playButton?.focus?.({ preventScroll: !0 });
      } catch {
      }
  }
  toggle() {
    this.player ? this.stop() : this.play();
  }
  destroy() {
    this.stop(), this.removeOverlay(), this.node = null;
  }
  /** Whether a pressed player is still hidden under the poster, starting. */
  isStarting() {
    return this.waiting !== null;
  }
  // ─── Private ─────────────────────────────────────────────────────
  /** A small turning ring over the poster while the player starts (still for reduced motion). */
  spinner() {
    const t = document.createElementNS(L, "div");
    t.setAttribute("class", "media-note-starting"), t.setAttribute("role", "status"), t.setAttribute("aria-label", "Starting the video"), t.setAttribute("style", "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none");
    const n = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    return t.innerHTML = '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#000" fill-opacity=".55"/><path d="M22 8a14 14 0 0 1 14 14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round">' + (n ? "" : '<animateTransform attributeName="transform" type="rotate" from="0 22 22" to="360 22 22" dur=".9s" repeatCount="indefinite"/>') + "</path></svg>", t;
  }
  /**
   * Keep the player hidden over the poster until it shows a picture: YouTube's own state messages (playing, paused,
   * cued, ended, or an error), else a short wait after its frame loads unless it says it is buffering, else a cap.
   * Another host's player shows on load.
   */
  waitToShow(t, n, e) {
    let s, o;
    const i = () => {
      b(), t.style.opacity = "1";
    }, r = (l) => {
      if (l.origin !== D || l.source !== t.contentWindow) return;
      let h;
      try {
        h = typeof l.data == "string" ? JSON.parse(l.data) : l.data;
      } catch {
        return;
      }
      if (h?.event === "onError") return i();
      const c = h?.info?.playerState;
      typeof c == "number" && (s = c, q.has(c) && i());
    }, a = () => {
      if (!e) return i();
      try {
        t.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: this.node?.id ?? "media", channel: "widget" }), D);
      } catch {
      }
      o = setTimeout(() => {
        s !== Y && i();
      }, z.afterLoad);
    }, d = setTimeout(i, z.cap), b = () => {
      clearTimeout(d), o && clearTimeout(o), t.removeEventListener("load", a), e && typeof window < "u" && window.removeEventListener("message", r), n.remove(), this.waiting = null;
    };
    t.addEventListener("load", a), e && typeof window < "u" && window.addEventListener("message", r), this.waiting = b;
  }
  /** Where the note's box starts inside its group (the background shape's corner). */
  origin() {
    const t = this.node.backgroundRect, n = Number(t?.x?.()) || 0, e = Number(t?.y?.()) || 0;
    return { x: n, y: e };
  }
  sizePlayer() {
    if (!this.player) return;
    const t = Number(this.node.options.width) || 0, n = Number(this.node.options.height) || 0, { x: e, y: s } = this.origin();
    this.player.setAttribute("x", String(e)), this.player.setAttribute("y", String(s)), this.player.setAttribute("width", String(t)), this.player.setAttribute("height", String(n)), this.closeButton?.setAttribute("transform", `translate(${e + t - 15} ${s + 15})`), this.openButton?.setAttribute("transform", `translate(${e + t - 32} ${s + 4})`);
  }
  /**
   * "Open in Gamma": a small button left of the close button, opening the gamma's own
   * address (the stored canonical https://gamma.app/docs/... address, never one the
   * page supplies) in a new tab with no opener.
   */
  addOpenButton(t, n) {
    const s = `Open in ${$[n.provider]}`, o = 96, i = document.createElementNS(f, "g");
    i.setAttribute("class", E.open), i.setAttribute("role", "link"), i.setAttribute("tabindex", "0"), i.setAttribute("aria-label", `${s} (opens a new tab)`), i.setAttribute("style", "cursor:pointer");
    const r = document.createElementNS(f, "rect");
    r.setAttribute("x", String(-o)), r.setAttribute("y", "0"), r.setAttribute("width", String(o)), r.setAttribute("height", "22"), r.setAttribute("rx", "11"), r.setAttribute("fill", "#000000"), r.setAttribute("fill-opacity", "0.72"), r.setAttribute("stroke", "#ffffff"), r.setAttribute("stroke-width", "1.5"), i.appendChild(r);
    const a = document.createElementNS(f, "text");
    a.setAttribute("x", String(-o / 2)), a.setAttribute("y", "15"), a.setAttribute("text-anchor", "middle"), a.setAttribute("font-family", "Manrope, Arial, sans-serif"), a.setAttribute("font-size", "11"), a.setAttribute("font-weight", "600"), a.setAttribute("fill", "#ffffff"), a.setAttribute("pointer-events", "none"), a.textContent = `${s} ↗`, i.appendChild(a), t.appendChild(i), this.openButton = i, this.bindActivate(i, () => {
      const d = this.get()?.url;
      typeof d == "string" && /^https:\/\/gamma\.app\//.test(d) && window.open(d, "_blank", "noopener,noreferrer");
    });
  }
  removeOverlay() {
    this.overlay?.remove(), this.overlay = null, this.playButton = null;
  }
  /**
   * A button on the note: a press never starts a drag of the note, and the action
   * runs on pointerup (the drag machinery captures the pointer, so no native click
   * follows), on a synthetic click, and on Enter or Space when it has focus.
   */
  bindActivate(t, n) {
    let e = -1 / 0;
    const s = (o) => {
      o.stopPropagation(), o.preventDefault?.();
      const i = typeof performance < "u" ? performance.now() : Date.now();
      i - e < 350 || (e = i, n());
    };
    t.addEventListener("pointerdown", (o) => o.stopPropagation()), t.addEventListener("pointerup", s), t.addEventListener("click", s), t.addEventListener("keydown", (o) => {
      const i = o.key;
      (i === "Enter" || i === " ") && s(o);
    });
  }
}
export {
  E as MEDIA_CLASSES,
  X as MEDIA_IFRAME_ALLOW,
  J as MEDIA_IFRAME_SANDBOX,
  z as MEDIA_REVEAL_MS,
  tt as MediaNote,
  K as fitText,
  R as preconnectMedia
};
