import { M as C, i as y, a as m, b as G } from "./canvas-media-DjBCNDzX.mjs";
const u = "http://www.w3.org/2000/svg", P = "http://www.w3.org/1999/xhtml", g = Object.freeze({
  overlay: "media-note-overlay",
  play: "media-note-play",
  player: "media-note-player",
  close: "media-note-close",
  open: "media-note-open"
}), R = "allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox", T = "autoplay; encrypted-media; picture-in-picture; fullscreen", M = (b, t, o) => Math.max(t, Math.min(o, b));
function V(b, t, o) {
  const s = Math.max(1, Math.floor(t / (o * 0.56)));
  return b.length <= s ? b : `${b.slice(0, Math.max(1, s - 1)).trimEnd()}…`;
}
class H {
  constructor(t) {
    this.enabled = !0, this.overlay = null, this.playButton = null, this.player = null, this.closeButton = null, this.openButton = null, this.node = t;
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
    const t = this.get(), o = this.node?.svgGroup?.node;
    if (!t || !o) {
      this.player && this.stop();
      return;
    }
    const s = Number(this.node.options.width) || 0, r = Number(this.node.options.height) || 0;
    if (s <= 0 || r <= 0) return;
    const { x: a, y: i } = this.origin(), e = document.createElementNS(u, "g");
    e.setAttribute("class", g.overlay), e.setAttribute("data-media-provider", t.provider);
    const n = M(r * 0.075, 9, 18), l = Math.round(n * 0.8 * 10) / 10, v = M(s * 0.03, 6, 14), w = Math.round(n * 1.35 + l * 1.35 + v), k = r >= 70 && s >= 90;
    if (k) {
      const h = document.createElementNS(u, "rect");
      h.setAttribute("x", String(a)), h.setAttribute("y", String(i + r - w)), h.setAttribute("width", String(s)), h.setAttribute("height", String(w)), h.setAttribute("fill", "#000000"), h.setAttribute("fill-opacity", "0.58"), h.setAttribute("pointer-events", "none"), e.appendChild(h);
      const A = C[t.provider] || "Video", L = y(t.provider), _ = L ? t.author ? `${A} · ${t.author}` : A : `${A} · ${t.url.replace(/^https:\/\//, "")}`, z = [
        [t.title || (L ? `${A} video` : A), n, "700", "1"],
        [_, l, "500", "0.82"]
      ];
      let O = i + r - w + v / 2 + n;
      for (const [D, $, I, j] of z) {
        const p = document.createElementNS(u, "text");
        p.setAttribute("x", String(a + v)), p.setAttribute("y", String(Math.round(O * 10) / 10)), p.setAttribute("font-family", "Manrope, Arial, sans-serif"), p.setAttribute("font-size", String($)), p.setAttribute("font-weight", I), p.setAttribute("fill", "#ffffff"), p.setAttribute("fill-opacity", j), p.setAttribute("pointer-events", "none"), p.textContent = V(D, s - v * 2, $), e.appendChild(p), O += $ * 1.35;
      }
    }
    const N = M(Math.min(s, r) * 0.16, 12, 36), S = a + s / 2, E = i + (k ? (r - w) / 2 : r / 2), B = this.canPlay(), d = document.createElementNS(u, "g");
    d.setAttribute("class", g.play), B ? (d.setAttribute("role", "button"), d.setAttribute("tabindex", "0"), d.setAttribute("aria-label", y(t.provider) ? `Play ${m(t)}` : `Open ${m(t)} here`), d.setAttribute("style", "cursor:pointer")) : (d.setAttribute("aria-hidden", "true"), d.setAttribute("pointer-events", "none"));
    const c = document.createElementNS(u, "circle");
    c.setAttribute("cx", String(S)), c.setAttribute("cy", String(E)), c.setAttribute("r", String(N)), c.setAttribute("fill", "#000000"), c.setAttribute("fill-opacity", "0.62"), c.setAttribute("stroke", "#ffffff"), c.setAttribute("stroke-width", String(M(N * 0.09, 1.5, 3))), d.appendChild(c);
    const x = document.createElementNS(u, "path"), f = N * 0.42;
    x.setAttribute("d", `M ${S - f * 0.7} ${E - f} L ${S + f} ${E} L ${S - f * 0.7} ${E + f} Z`), x.setAttribute("fill", "#ffffff"), x.setAttribute("pointer-events", "none"), d.appendChild(x), e.appendChild(d), B && this.bindActivate(d, () => this.play()), o.appendChild(e), this.overlay = e, this.playButton = d, o.setAttribute("aria-label", m(t)), o.setAttribute("data-media-note", t.provider), this.player && (e.setAttribute("display", "none"), this.sizePlayer());
  }
  /** Redraw for a new size (Node.setSize calls this). */
  update() {
    this.hasMedia() && this.render();
  }
  // ─── Playing ─────────────────────────────────────────────────────
  /** Put the player over the poster and start it. Returns false when there is nothing to play. */
  play() {
    const t = this.get(), o = this.node?.svgGroup?.node;
    if (!this.canPlay() || !t || !o) return !1;
    if (this.player) return !0;
    const s = G(t, { play: !0 });
    if (!s) return !1;
    const r = document.createElementNS(u, "foreignObject");
    r.setAttribute("class", g.player);
    const a = document.createElementNS(P, "div");
    a.setAttribute("style", "width:100%;height:100%;margin:0;padding:0;background:#000;overflow:hidden");
    const i = document.createElementNS(P, "iframe");
    i.setAttribute("src", s), i.setAttribute("title", m(t)), i.setAttribute("sandbox", R), i.setAttribute("allow", T), i.setAttribute("allowfullscreen", ""), i.setAttribute("referrerpolicy", "strict-origin-when-cross-origin"), i.setAttribute("style", "width:100%;height:100%;border:0;display:block"), a.appendChild(i), r.appendChild(a), o.appendChild(r), this.player = r;
    const e = document.createElementNS(u, "g");
    e.setAttribute("class", g.close), e.setAttribute("role", "button"), e.setAttribute("tabindex", "0"), e.setAttribute("aria-label", y(t.provider) ? "Stop the video" : `Close ${C[t.provider]}`), e.setAttribute("style", "cursor:pointer");
    const n = document.createElementNS(u, "circle");
    n.setAttribute("r", "11"), n.setAttribute("fill", "#000000"), n.setAttribute("fill-opacity", "0.72"), n.setAttribute("stroke", "#ffffff"), n.setAttribute("stroke-width", "1.5"), e.appendChild(n);
    const l = document.createElementNS(u, "path");
    return l.setAttribute("d", "M -4 -4 L 4 4 M 4 -4 L -4 4"), l.setAttribute("stroke", "#ffffff"), l.setAttribute("stroke-width", "2"), l.setAttribute("stroke-linecap", "round"), l.setAttribute("pointer-events", "none"), e.appendChild(l), o.appendChild(e), this.closeButton = e, this.bindActivate(e, () => this.stop()), y(t.provider) || this.addOpenButton(o, t), this.overlay && this.overlay.setAttribute("display", "none"), this.sizePlayer(), this.node.slate?.announce?.(`${y(t.provider) ? "Playing" : "Showing"} ${m(t)}`), !0;
  }
  /** Take the player away and show the poster again. */
  stop() {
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
  // ─── Private ─────────────────────────────────────────────────────
  /** Where the note's box starts inside its group (the background shape's corner). */
  origin() {
    const t = this.node.backgroundRect, o = Number(t?.x?.()) || 0, s = Number(t?.y?.()) || 0;
    return { x: o, y: s };
  }
  sizePlayer() {
    if (!this.player) return;
    const t = Number(this.node.options.width) || 0, o = Number(this.node.options.height) || 0, { x: s, y: r } = this.origin();
    this.player.setAttribute("x", String(s)), this.player.setAttribute("y", String(r)), this.player.setAttribute("width", String(t)), this.player.setAttribute("height", String(o)), this.closeButton?.setAttribute("transform", `translate(${s + t - 15} ${r + 15})`), this.openButton?.setAttribute("transform", `translate(${s + t - 32} ${r + 4})`);
  }
  /**
   * "Open in Gamma": a small button left of the close button, opening the gamma's own
   * address (the stored canonical https://gamma.app/docs/... address, never one the
   * page supplies) in a new tab with no opener.
   */
  addOpenButton(t, o) {
    const r = `Open in ${C[o.provider]}`, a = 96, i = document.createElementNS(u, "g");
    i.setAttribute("class", g.open), i.setAttribute("role", "link"), i.setAttribute("tabindex", "0"), i.setAttribute("aria-label", `${r} (opens a new tab)`), i.setAttribute("style", "cursor:pointer");
    const e = document.createElementNS(u, "rect");
    e.setAttribute("x", String(-a)), e.setAttribute("y", "0"), e.setAttribute("width", String(a)), e.setAttribute("height", "22"), e.setAttribute("rx", "11"), e.setAttribute("fill", "#000000"), e.setAttribute("fill-opacity", "0.72"), e.setAttribute("stroke", "#ffffff"), e.setAttribute("stroke-width", "1.5"), i.appendChild(e);
    const n = document.createElementNS(u, "text");
    n.setAttribute("x", String(-a / 2)), n.setAttribute("y", "15"), n.setAttribute("text-anchor", "middle"), n.setAttribute("font-family", "Manrope, Arial, sans-serif"), n.setAttribute("font-size", "11"), n.setAttribute("font-weight", "600"), n.setAttribute("fill", "#ffffff"), n.setAttribute("pointer-events", "none"), n.textContent = `${r} ↗`, i.appendChild(n), t.appendChild(i), this.openButton = i, this.bindActivate(i, () => {
      const l = this.get()?.url;
      typeof l == "string" && /^https:\/\/gamma\.app\//.test(l) && window.open(l, "_blank", "noopener,noreferrer");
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
  bindActivate(t, o) {
    let s = -1 / 0;
    const r = (a) => {
      a.stopPropagation(), a.preventDefault?.();
      const i = typeof performance < "u" ? performance.now() : Date.now();
      i - s < 350 || (s = i, o());
    };
    t.addEventListener("pointerdown", (a) => a.stopPropagation()), t.addEventListener("pointerup", r), t.addEventListener("click", r), t.addEventListener("keydown", (a) => {
      const i = a.key;
      (i === "Enter" || i === " ") && r(a);
    });
  }
}
export {
  g as MEDIA_CLASSES,
  T as MEDIA_IFRAME_ALLOW,
  R as MEDIA_IFRAME_SANDBOX,
  H as MediaNote,
  V as fitText
};
