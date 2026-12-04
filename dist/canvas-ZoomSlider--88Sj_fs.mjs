class d {
  constructor(e, s = {}) {
    this.container = null, this.slider = null, this.label = null, this._viewObserver = null, this._sizeObserver = null, this.fitButton = null, this.zoomInButton = null, this.zoomOutButton = null, this.rule = null, this.compact = null, this.slate = e, this.options = {
      enabled: !1,
      position: "bottom-right",
      minZoom: 0.1,
      maxZoom: 10,
      ...s
    }, this.options.enabled && this.create();
  }
  /** Show the zoom slider */
  show() {
    this.container || this.create(), this.container && (this.container.style.display = "flex");
  }
  /** Hide the zoom slider */
  hide() {
    this.container && (this.container.style.display = "none");
  }
  /** Destroy the zoom slider */
  destroy() {
    this._viewObserver?.disconnect(), this._viewObserver = null, this._sizeObserver?.disconnect(), this._sizeObserver = null, this.container && (this.container.remove(), this.container = null, this.slider = null, this.label = null);
  }
  /** Update the slider to reflect current zoom level */
  update() {
    if (!this.slider || !this.label) return;
    const e = this.slate.getZoom?.() || 1;
    this.slider.value = String(e), this.label.textContent = `${Math.round(e * 100)}%`;
  }
  // ─── Private ─────────────────────────────────────────────────────
  /** Lay the control out for the canvas's width now: a slim column on a phone, a short pill on a wider screen. */
  arrange() {
    const e = this.container;
    if (!e || !this.slider || !this.label || !this.rule || !this.fitButton || !this.zoomInButton || !this.zoomOutButton) return;
    const t = (this.slate.element?.clientWidth || (typeof innerWidth == "number" ? innerWidth : 1024)) < 600;
    if (t === this.compact) return;
    this.compact = t, e.toggleAttribute("data-compact", t);
    const n = this.options.position.startsWith("top"), o = t ? 12 : 16, i = t || this.options.position === "top-right" ? `right: ${o}px;` : `left: ${o}px;`, l = e.style.display === "none" ? "none" : "flex";
    e.style.cssText = `
      position: absolute;
      ${n ? "top" : "bottom"}: calc(var(--slatebox-zoom-offset, 0px) + ${o}px); ${i}
      display: ${l};
      flex-direction: ${t ? "column" : "row"};
      align-items: center;
      gap: ${t ? 0 : 2}px;
      background: var(--slatebox-zoom-bg, rgba(255, 255, 255, 0.94));
      color: var(--slatebox-zoom-ink, #1f3d33);
      border: 1px solid var(--slatebox-zoom-line, #d9ddcf);
      box-shadow: 0 2px 10px rgba(20, 40, 30, 0.10);
      padding: ${t ? "4px 0" : "2px 6px"};
      border-radius: ${t ? 14 : 999}px;
      z-index: 1000;
      font-family: var(--slatebox-board-font, system-ui, sans-serif);
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      user-select: none;
    `;
    for (const r of [this.fitButton, this.zoomOutButton, this.zoomInButton])
      r.style.cssText = `background:none;border:none;color:inherit;cursor:pointer;font-size:${t ? 20 : 16}px;line-height:1;width:${t ? 40 : 28}px;height:${t ? 40 : 28}px;border-radius:999px;display:grid;place-items:center;padding:0;font-family:inherit;`;
    this.slider.style.cssText = t ? "display:none" : "width: 72px; cursor: pointer; accent-color: var(--slatebox-zoom-ink, #1f3d33);", this.label.style.cssText = t ? "font-size:11px;font-weight:600;padding:2px 0;opacity:.85" : "min-width: 38px; text-align: right; font-weight: 600; padding-right: 4px;", this.rule.style.cssText = t ? "width:20px;height:1px;background:var(--slatebox-zoom-line,#d9ddcf);margin:2px 0" : "width:1px;height:16px;background:var(--slatebox-zoom-line,#d9ddcf);margin:0 2px";
    const a = t ? [this.zoomInButton, this.label, this.zoomOutButton, this.rule, this.fitButton] : [this.fitButton, this.rule, this.zoomOutButton, this.slider, this.zoomInButton, this.label];
    for (const r of a) e.appendChild(r);
    t && this.slider.remove();
  }
  create() {
    if (!this.slate.element) return;
    this.slate.element.style.position = this.slate.element.style.position || "relative", this.container = document.createElement("div"), this.container.className = "slatebox-zoom-slider";
    const e = (t, n, o) => {
      const i = document.createElement("button");
      return i.type = "button", i.textContent = t, i.title = n, i.setAttribute("aria-label", n), i.onclick = o, i;
    };
    this.fitButton = e("⤢", "Fit to screen", () => this.slate.fitToContent?.()), this.zoomOutButton = e("−", "Zoom out", () => this.slate.zoomOut?.()), this.zoomInButton = e("+", "Zoom in", () => this.slate.zoomIn?.()), this.slider = document.createElement("input"), this.slider.type = "range", this.slider.min = String(this.options.minZoom), this.slider.max = String(this.options.maxZoom), this.slider.step = "0.1", this.slider.value = "1", this.slider.setAttribute("aria-label", "Zoom"), this.slider.oninput = () => {
      const t = parseFloat(this.slider.value);
      this.slate.zoom?.(t), this.update();
    }, this.label = document.createElement("span"), this.label.className = "slatebox-zoom-label", this.label.textContent = "100%", this.rule = document.createElement("div"), this.rule.setAttribute("aria-hidden", "true"), this.arrange(), typeof ResizeObserver < "u" && (this._sizeObserver = new ResizeObserver(() => this.arrange()), this._sizeObserver.observe(this.slate.element)), this.slate.element.appendChild(this.container), this.update();
    const s = this.slate.canvas?.node;
    s && typeof MutationObserver < "u" && (this._viewObserver = new MutationObserver(() => this.update()), this._viewObserver.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }));
  }
}
export {
  d as ZoomSlider
};
