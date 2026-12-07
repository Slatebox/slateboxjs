/**
 * MediaNote.ts - a note that is a video (options.media), or a Gamma deck, doc or
 * page shown in place (provider "gamma"): the same poster, button and caption,
 * and pressing it opens Gamma's own embed, scrollable and clickable where it
 * sits, with an "Open in Gamma" button beside the close button.
 *
 * Following the isolated class pattern (constructor takes the node; enable,
 * disable, isEnabled, updateOptions).
 *
 * The note is drawn as its poster (the note's image fill, cropped to the note),
 * a play button, and a caption with the title and the host. That drawing is the
 * only one: the live canvas, a slate's card, a presentation's overview and an
 * export all show the same poster, play button and caption, because they are
 * ordinary SVG inside the note's group.
 *
 * Pressing play (a click or tap on the play button, Enter on the selected note,
 * a double-click, or a click anywhere on the note for a read-only viewer or a
 * presenter) puts the provider's privacy-respecting player over the poster, in
 * a sandboxed iframe. Nothing plays on its own and nothing from the video host
 * loads before play is pressed. Playing is this viewer's own: it is never saved
 * or sent to the room. The close button, Escape, or the next presentation step
 * puts the poster back.
 *
 * A pointer over the play button (or focus on it) opens the connections to the
 * player's origins early (a preconnect: no request, no cookie). After a press the
 * poster stays up with a spinner, under a still-hidden player, until the player
 * says the video shows (YouTube's state messages; another host's frame load),
 * so a press never leaves a black box while the player starts. A clip (a course's
 * lecture segment: media.end) names its times in the caption and the button, and
 * YouTube's player stops at its end.
 */
import type { Node } from "./Node";
import { isVideoProvider, mediaClip, mediaEmbedUrl, mediaLabel, MEDIA_HOST_NAMES, MEDIA_PRECONNECT, type MediaValue } from "../operations/media";

const SVG_NS = "http://www.w3.org/2000/svg";
const XHTML_NS = "http://www.w3.org/1999/xhtml";

/** Classes a picture of the slate keeps (overlay) or leaves out (player, close). */
export const MEDIA_CLASSES = Object.freeze({
  overlay: "media-note-overlay",
  play: "media-note-play",
  player: "media-note-player",
  close: "media-note-close",
  open: "media-note-open",
});

/** The sandbox a player iframe runs in: the player's own scripts, nothing reaching the page. */
export const MEDIA_IFRAME_SANDBOX = "allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox";
export const MEDIA_IFRAME_ALLOW = "autoplay; encrypted-media; picture-in-picture; fullscreen";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/**
 * How long a pressed player stays hidden under the poster: at most `cap`; `afterLoad` after its frame loads unless it
 * says it is buffering (a player that never speaks, or one waiting for a press of its own, as Safari asks, shows then).
 */
export const MEDIA_REVEAL_MS = Object.freeze({ cap: 8000, afterLoad: 2500 });
const BUFFERING = 3;
// YouTube's player states that mean a picture shows: playing, paused, ended, cued.
const SHOWING = new Set([1, 2, 0, 5]);
const YOUTUBE_PLAYER = "https://www.youtube-nocookie.com";
// A poster address safe inside a CSS url(""): https or a path on the app, nothing that closes the string.
const CSS_POSTER = /^(?:https:\/\/|\/(?!\/))[^\s"'()\\]+$/;

/** Open the connections to a provider's player origins once per page (a preconnect sends no request). */
export function preconnectMedia(provider: string): void {
  const head = typeof document !== "undefined" ? document.head : null;
  for (const origin of MEDIA_PRECONNECT[provider as keyof typeof MEDIA_PRECONNECT] || []) {
    if (!head || head.querySelector(`link[rel="preconnect"][href="${origin}"]`)) continue;
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = origin;
    head.appendChild(link);
  }
}

/** Cut text to roughly fit `width` at `fontSize` (no layout pass: the caption is plain SVG). */
export function fitText(text: string, width: number, fontSize: number): string {
  const max = Math.max(1, Math.floor(width / (fontSize * 0.56)));
  return text.length <= max ? text : `${text.slice(0, Math.max(1, max - 1)).trimEnd()}…`;
}

export class MediaNote {
  private node: Node;
  private enabled = true;
  private overlay: SVGGElement | null = null;
  private playButton: SVGGElement | null = null;
  private player: SVGForeignObjectElement | null = null;
  private closeButton: SVGGElement | null = null;
  private openButton: SVGGElement | null = null;
  private waiting: (() => void) | null = null;

  constructor(node: Node) {
    this.node = node;
  }

  // ─── Isolated class contract ─────────────────────────────────────

  public enable(): void {
    this.enabled = true;
  }

  /** Stops any playback; the poster stays drawn. */
  public disable(): void {
    this.stop();
    this.enabled = false;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  /** Store a new video on the note and draw it. */
  public updateOptions(media: MediaValue | null): void {
    if (media) this.node.options.media = { ...media };
    else delete this.node.options.media;
    this.render();
  }

  // ─── Reading ─────────────────────────────────────────────────────

  public get(): MediaValue | null {
    const media = this.node?.options?.media;
    return media && typeof media === "object" && media.provider && media.id ? (media as MediaValue) : null;
  }

  public hasMedia(): boolean {
    return this.get() !== null;
  }

  public isPlaying(): boolean {
    return this.player !== null;
  }

  /**
   * Whether this note may play here. A host that draws a still picture of a slate
   * (a slate's card, a gallery tile, a draft, a presenter's overview) sets the
   * slate option `mediaPlayback: false`: the note shows its poster, play button
   * and caption, and pressing it does nothing (a press opens what the picture
   * stands for, as on any other note).
   */
  public canPlay(): boolean {
    return this.enabled && this.node?.slate?.options?.mediaPlayback !== false;
  }

  // ─── Drawing ─────────────────────────────────────────────────────

  /** Draw (or redraw, after a resize) the poster's play button and caption. */
  public render(): void {
    this.removeOverlay();
    const media = this.get();
    const group = this.node?.svgGroup?.node as SVGGElement | undefined;
    if (!media || !group) {
      if (this.player) this.stop();
      return;
    }
    const w = Number(this.node.options.width) || 0;
    const h = Number(this.node.options.height) || 0;
    if (w <= 0 || h <= 0) return;
    const { x: ox, y: oy } = this.origin();

    const overlay = document.createElementNS(SVG_NS, "g");
    overlay.setAttribute("class", MEDIA_CLASSES.overlay);
    overlay.setAttribute("data-media-provider", media.provider);

    // Caption: the title, and the host (with the author) under it, on a dark band.
    const titleSize = clamp(h * 0.075, 9, 18);
    const hostSize = Math.round(titleSize * 0.8 * 10) / 10;
    const pad = clamp(w * 0.03, 6, 14);
    const band = Math.round(titleSize * 1.35 + hostSize * 1.35 + pad);
    const showCaption = h >= 70 && w >= 90;
    if (showCaption) {
      const scrim = document.createElementNS(SVG_NS, "rect");
      scrim.setAttribute("x", String(ox));
      scrim.setAttribute("y", String(oy + h - band));
      scrim.setAttribute("width", String(w));
      scrim.setAttribute("height", String(band));
      scrim.setAttribute("fill", "#000000");
      scrim.setAttribute("fill-opacity", "0.58");
      scrim.setAttribute("pointer-events", "none");
      overlay.appendChild(scrim);
      const host = MEDIA_HOST_NAMES[media.provider] || "Video";
      const video = isVideoProvider(media.provider);
      // A gamma's caption names where it lives, so a picture of the slate (an export) says where to open it.
      const named = video ? (media.author ? `${host} · ${media.author}` : host) : `${host} · ${media.url.replace(/^https:\/\//, "")}`;
      const clip = mediaClip(media);
      const where = clip ? `${named} · ${clip}` : named;
      const lines: Array<[string, number, string, string]> = [
        [media.title || (video ? `${host} video` : host), titleSize, "700", "1"],
        [where, hostSize, "500", "0.82"],
      ];
      let baseline = oy + h - band + pad / 2 + titleSize;
      for (const [words, size, weight, opacity] of lines) {
        const text = document.createElementNS(SVG_NS, "text");
        text.setAttribute("x", String(ox + pad));
        text.setAttribute("y", String(Math.round(baseline * 10) / 10));
        text.setAttribute("font-family", "Manrope, Arial, sans-serif");
        text.setAttribute("font-size", String(size));
        text.setAttribute("font-weight", weight);
        text.setAttribute("fill", "#ffffff");
        text.setAttribute("fill-opacity", opacity);
        text.setAttribute("pointer-events", "none");
        text.textContent = fitText(words, w - pad * 2, size);
        overlay.appendChild(text);
        baseline += size * 1.35;
      }
    }

    // The play button, centred over the picture above the caption.
    const r = clamp(Math.min(w, h) * 0.16, 12, 36);
    const cx = ox + w / 2;
    const cy = oy + (showCaption ? (h - band) / 2 : h / 2);
    const playable = this.canPlay();
    const play = document.createElementNS(SVG_NS, "g");
    play.setAttribute("class", MEDIA_CLASSES.play);
    if (playable) {
      play.setAttribute("role", "button");
      play.setAttribute("tabindex", "0");
      const clip = mediaClip(media);
      play.setAttribute(
        "aria-label",
        !isVideoProvider(media.provider)
          ? `Open ${mediaLabel(media)} here`
          : clip
            ? `Play video: ${media.title || `${MEDIA_HOST_NAMES[media.provider]} video`}, ${clip}`
            : `Play ${mediaLabel(media)}`
      );
      play.setAttribute("style", "cursor:pointer");
    } else {
      // A still picture: the button is part of the look, not something to press.
      play.setAttribute("aria-hidden", "true");
      play.setAttribute("pointer-events", "none");
    }
    const ring = document.createElementNS(SVG_NS, "circle");
    ring.setAttribute("cx", String(cx));
    ring.setAttribute("cy", String(cy));
    ring.setAttribute("r", String(r));
    ring.setAttribute("fill", "#000000");
    ring.setAttribute("fill-opacity", "0.62");
    ring.setAttribute("stroke", "#ffffff");
    ring.setAttribute("stroke-width", String(clamp(r * 0.09, 1.5, 3)));
    play.appendChild(ring);
    const tri = document.createElementNS(SVG_NS, "path");
    const t = r * 0.42;
    // A triangle pointing right, nudged so it looks centred in the ring.
    tri.setAttribute("d", `M ${cx - t * 0.7} ${cy - t} L ${cx + t} ${cy} L ${cx - t * 0.7} ${cy + t} Z`);
    tri.setAttribute("fill", "#ffffff");
    tri.setAttribute("pointer-events", "none");
    play.appendChild(tri);
    overlay.appendChild(play);
    if (playable) {
      this.bindActivate(play, () => this.play());
      const warm = () => preconnectMedia(media.provider);
      play.addEventListener("pointerenter", warm, { once: true });
      play.addEventListener("focus", warm, { once: true });
    }

    group.appendChild(overlay);
    this.overlay = overlay;
    this.playButton = play;
    group.setAttribute("aria-label", mediaLabel(media));
    group.setAttribute("data-media-note", media.provider);

    if (this.player) {
      overlay.setAttribute("display", "none");
      this.sizePlayer();
    }
  }

  /** Redraw for a new size (Node.setSize calls this). */
  public update(): void {
    if (this.hasMedia()) this.render();
  }

  // ─── Playing ─────────────────────────────────────────────────────

  /** Put the player over the poster and start it. Returns false when there is nothing to play. */
  public play(): boolean {
    const media = this.get();
    const group = this.node?.svgGroup?.node as SVGGElement | undefined;
    if (!this.canPlay() || !media || !group) return false;
    if (this.player) return true;
    const youtube = media.provider === "youtube";
    const origin = typeof location !== "undefined" ? location.origin : undefined;
    const src = mediaEmbedUrl(media, { play: true, ...(youtube && origin ? { origin } : {}) });
    if (!src) return false;
    preconnectMedia(media.provider);

    const fo = document.createElementNS(SVG_NS, "foreignObject");
    fo.setAttribute("class", MEDIA_CLASSES.player);
    const box = document.createElementNS(XHTML_NS, "div") as HTMLDivElement;
    // The poster under the player while it starts: never a black box.
    const poster = typeof this.node.options.image === "string" && CSS_POSTER.test(this.node.options.image) ? this.node.options.image : "";
    box.setAttribute(
      "style",
      `width:100%;height:100%;margin:0;padding:0;position:relative;overflow:hidden;background:#111418${poster ? ` url("${poster}") center/cover no-repeat` : ""}`
    );
    const frame = document.createElementNS(XHTML_NS, "iframe") as HTMLIFrameElement;
    frame.setAttribute("src", src);
    frame.setAttribute("title", mediaLabel(media));
    frame.setAttribute("sandbox", MEDIA_IFRAME_SANDBOX);
    frame.setAttribute("allow", MEDIA_IFRAME_ALLOW);
    frame.setAttribute("allowfullscreen", "");
    frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    frame.setAttribute("style", "width:100%;height:100%;border:0;display:block;opacity:0;transition:opacity .2s");
    box.appendChild(frame);
    const spinner = this.spinner();
    box.appendChild(spinner);
    fo.appendChild(box);
    // Under the selection chrome the slate draws outside the group; over the poster.
    group.appendChild(fo);
    this.player = fo;

    const close = document.createElementNS(SVG_NS, "g");
    close.setAttribute("class", MEDIA_CLASSES.close);
    close.setAttribute("role", "button");
    close.setAttribute("tabindex", "0");
    close.setAttribute("aria-label", isVideoProvider(media.provider) ? "Stop the video" : `Close ${MEDIA_HOST_NAMES[media.provider]}`);
    close.setAttribute("style", "cursor:pointer");
    const disc = document.createElementNS(SVG_NS, "circle");
    disc.setAttribute("r", "11");
    disc.setAttribute("fill", "#000000");
    disc.setAttribute("fill-opacity", "0.72");
    disc.setAttribute("stroke", "#ffffff");
    disc.setAttribute("stroke-width", "1.5");
    close.appendChild(disc);
    const cross = document.createElementNS(SVG_NS, "path");
    cross.setAttribute("d", "M -4 -4 L 4 4 M 4 -4 L -4 4");
    cross.setAttribute("stroke", "#ffffff");
    cross.setAttribute("stroke-width", "2");
    cross.setAttribute("stroke-linecap", "round");
    cross.setAttribute("pointer-events", "none");
    close.appendChild(cross);
    group.appendChild(close);
    this.closeButton = close;
    this.bindActivate(close, () => this.stop());
    if (!isVideoProvider(media.provider)) this.addOpenButton(group, media);

    if (this.overlay) this.overlay.setAttribute("display", "none");
    this.sizePlayer();
    this.waitToShow(frame, spinner, youtube);
    this.node.slate?.announce?.(`${isVideoProvider(media.provider) ? "Playing" : "Showing"} ${mediaLabel(media)}`);
    return true;
  }

  /** Take the player away and show the poster again. */
  public stop(): void {
    this.waiting?.();
    const was = this.player !== null;
    this.player?.remove();
    this.player = null;
    this.closeButton?.remove();
    this.closeButton = null;
    this.openButton?.remove();
    this.openButton = null;
    if (this.overlay) this.overlay.removeAttribute("display");
    if (was) {
      try {
        (this.playButton as any)?.focus?.({ preventScroll: true });
      } catch {
        /* focus is a nicety */
      }
    }
  }

  public toggle(): void {
    if (this.player) this.stop();
    else this.play();
  }

  public destroy(): void {
    this.stop();
    this.removeOverlay();
    (this as any).node = null;
  }

  /** Whether a pressed player is still hidden under the poster, starting. */
  public isStarting(): boolean {
    return this.waiting !== null;
  }

  // ─── Private ─────────────────────────────────────────────────────

  /** A small turning ring over the poster while the player starts (still for reduced motion). */
  private spinner(): HTMLElement {
    const wrap = document.createElementNS(XHTML_NS, "div") as HTMLDivElement;
    wrap.setAttribute("class", "media-note-starting");
    wrap.setAttribute("role", "status");
    wrap.setAttribute("aria-label", "Starting the video");
    wrap.setAttribute("style", "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none");
    const still = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    wrap.innerHTML =
      '<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#000" fill-opacity=".55"/>' +
      '<path d="M22 8a14 14 0 0 1 14 14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round">' +
      (still ? "" : '<animateTransform attributeName="transform" type="rotate" from="0 22 22" to="360 22 22" dur=".9s" repeatCount="indefinite"/>') +
      "</path></svg>";
    return wrap;
  }

  /**
   * Keep the player hidden over the poster until it shows a picture: YouTube's own state messages (playing, paused,
   * cued, ended, or an error), else a short wait after its frame loads unless it says it is buffering, else a cap.
   * Another host's player shows on load.
   */
  private waitToShow(frame: HTMLIFrameElement, spinner: HTMLElement, youtube: boolean): void {
    let state: number | undefined;
    let afterLoad: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      done();
      frame.style.opacity = "1";
    };
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== YOUTUBE_PLAYER || event.source !== frame.contentWindow) return;
      let data: any;
      try {
        data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
      } catch {
        return;
      }
      if (data?.event === "onError") return show();
      const said = data?.info?.playerState;
      if (typeof said !== "number") return;
      state = said;
      if (SHOWING.has(said)) show();
    };
    const onLoad = () => {
      if (!youtube) return show();
      try {
        frame.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: this.node?.id ?? "media", channel: "widget" }), YOUTUBE_PLAYER);
      } catch {
        /* the cap still shows it */
      }
      afterLoad = setTimeout(() => {
        if (state !== BUFFERING) show();
      }, MEDIA_REVEAL_MS.afterLoad);
    };
    const cap = setTimeout(show, MEDIA_REVEAL_MS.cap);
    const done = () => {
      clearTimeout(cap);
      if (afterLoad) clearTimeout(afterLoad);
      frame.removeEventListener("load", onLoad);
      if (youtube && typeof window !== "undefined") window.removeEventListener("message", onMessage);
      spinner.remove();
      this.waiting = null;
    };
    frame.addEventListener("load", onLoad);
    if (youtube && typeof window !== "undefined") window.addEventListener("message", onMessage);
    this.waiting = done;
  }

  /** Where the note's box starts inside its group (the background shape's corner). */
  private origin(): { x: number; y: number } {
    const bg: any = this.node.backgroundRect;
    const x = Number(bg?.x?.()) || 0;
    const y = Number(bg?.y?.()) || 0;
    return { x, y };
  }

  private sizePlayer(): void {
    if (!this.player) return;
    const w = Number(this.node.options.width) || 0;
    const h = Number(this.node.options.height) || 0;
    const { x, y } = this.origin();
    this.player.setAttribute("x", String(x));
    this.player.setAttribute("y", String(y));
    this.player.setAttribute("width", String(w));
    this.player.setAttribute("height", String(h));
    this.closeButton?.setAttribute("transform", `translate(${x + w - 15} ${y + 15})`);
    this.openButton?.setAttribute("transform", `translate(${x + w - 32} ${y + 4})`);
  }

  /**
   * "Open in Gamma": a small button left of the close button, opening the gamma's own
   * address (the stored canonical https://gamma.app/docs/... address, never one the
   * page supplies) in a new tab with no opener.
   */
  private addOpenButton(group: SVGGElement, media: MediaValue): void {
    const host = MEDIA_HOST_NAMES[media.provider];
    const label = `Open in ${host}`;
    const width = 96;
    const open = document.createElementNS(SVG_NS, "g");
    open.setAttribute("class", MEDIA_CLASSES.open);
    open.setAttribute("role", "link");
    open.setAttribute("tabindex", "0");
    open.setAttribute("aria-label", `${label} (opens a new tab)`);
    open.setAttribute("style", "cursor:pointer");
    const pill = document.createElementNS(SVG_NS, "rect");
    pill.setAttribute("x", String(-width));
    pill.setAttribute("y", "0");
    pill.setAttribute("width", String(width));
    pill.setAttribute("height", "22");
    pill.setAttribute("rx", "11");
    pill.setAttribute("fill", "#000000");
    pill.setAttribute("fill-opacity", "0.72");
    pill.setAttribute("stroke", "#ffffff");
    pill.setAttribute("stroke-width", "1.5");
    open.appendChild(pill);
    const words = document.createElementNS(SVG_NS, "text");
    words.setAttribute("x", String(-width / 2));
    words.setAttribute("y", "15");
    words.setAttribute("text-anchor", "middle");
    words.setAttribute("font-family", "Manrope, Arial, sans-serif");
    words.setAttribute("font-size", "11");
    words.setAttribute("font-weight", "600");
    words.setAttribute("fill", "#ffffff");
    words.setAttribute("pointer-events", "none");
    words.textContent = `${label} ↗`;
    open.appendChild(words);
    group.appendChild(open);
    this.openButton = open;
    this.bindActivate(open, () => {
      const address = this.get()?.url;
      if (typeof address === "string" && /^https:\/\/gamma\.app\//.test(address)) window.open(address, "_blank", "noopener,noreferrer");
    });
  }

  private removeOverlay(): void {
    this.overlay?.remove();
    this.overlay = null;
    this.playButton = null;
  }

  /**
   * A button on the note: a press never starts a drag of the note, and the action
   * runs on pointerup (the drag machinery captures the pointer, so no native click
   * follows), on a synthetic click, and on Enter or Space when it has focus.
   */
  private bindActivate(el: Element, action: () => void): void {
    // One press is one action: a browser that also sends a click after pointerup runs it once.
    let last = -Infinity;
    const run = (event: Event) => {
      event.stopPropagation();
      event.preventDefault?.();
      const now = typeof performance !== "undefined" ? performance.now() : Date.now();
      if (now - last < 350) return;
      last = now;
      action();
    };
    el.addEventListener("pointerdown", (event) => event.stopPropagation());
    el.addEventListener("pointerup", run);
    el.addEventListener("click", run);
    el.addEventListener("keydown", (event: Event) => {
      const key = (event as KeyboardEvent).key;
      if (key === "Enter" || key === " ") run(event);
    });
  }
}
