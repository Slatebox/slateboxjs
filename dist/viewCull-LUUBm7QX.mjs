import { C as d } from "./slateboxjs.mjs";
const f = 1024;
class w {
  constructor(e) {
    this.on = !1, this.opts = { margin: 0.35, keep: 0.75, minNotes: 150 }, this.items = [], this.grid = /* @__PURE__ */ new Map(), this.shown = /* @__PURE__ */ new Set(), this.observer = null, this.dirty = !0, this.mark = 0, this.indexedCount = -1, this.fresh = !1, this.slate = e;
  }
  enabled() {
    return this.on;
  }
  enable(e = {}) {
    if (this.opts = { ...this.opts, ...e }, this.on) {
      this.update();
      return;
    }
    this.on = !0, this.dirty = !0;
    const s = this.slate?.canvas?.node;
    s && typeof MutationObserver == "function" && (this.observer = new MutationObserver(() => this.update()), this.observer.observe(s, { attributes: !0, attributeFilter: ["viewBox"] })), this.update();
  }
  disable() {
    this.on && (this.on = !1, this.observer?.disconnect(), this.observer = null, this.showAll(), this.items = [], this.grid.clear());
  }
  /** The notes moved, came or went some way the cull did not see: rebuild its index at the next view change. */
  refresh() {
    this.dirty = !0, this.on && this.update();
  }
  /** How many notes are left out now, of how many (for hosts and tests). */
  stats() {
    return { culled: this.items.length - this.shown.size, total: this.items.length };
  }
  noteBox(e) {
    const s = Number(e?.x), a = Number(e?.y), o = Number(e?.width), n = Number(e?.height);
    if (![s, a, o, n].every(Number.isFinite)) return null;
    const i = e?.rotate?.rotationAngle ? Math.hypot(o, n) / 2 : 0;
    if (i) {
      const h = s + o / 2, r = a + n / 2;
      return [h - i, r - i, h + i, r + i];
    }
    return [s, a, s + o, a + n];
  }
  rebuild() {
    this.showAll(), this.items = [], this.grid.clear();
    const e = this.slate?.canvas?.node, s = this.slate?.nodes?.allNodes ?? [];
    if (this.indexedCount = s.length, this.dirty = !1, !e || s.length < this.opts.minNotes) return;
    const a = /* @__PURE__ */ new Map();
    for (const o of s) {
      const n = o?.svgGroup?.node, i = this.noteBox(o?.options);
      if (!n || !i || !o?.options?.id) continue;
      const h = { els: [n], x0: i[0], y0: i[1], x1: i[2], y1: i[3], shown: !0, mark: 0 };
      this.items.push(h), a.set(String(o.options.id), h);
    }
    for (const o of Array.from(e.querySelectorAll("[data-source-node-id][data-target-node-id]"))) {
      const n = a.get(o.getAttribute("data-source-node-id") || ""), i = a.get(o.getAttribute("data-target-node-id") || "");
      if (!n || !i) continue;
      const h = Math.min(n.x0, i.x0), r = Math.min(n.y0, i.y0), t = Math.max(n.x1, i.x1), l = Math.max(n.y1, i.y1), c = 0.2 * Math.max(t - h, l - r);
      this.items.push({ els: [o], x0: h - c, y0: r - c, x1: t + c, y1: l + c, shown: !0, mark: 0 });
    }
    for (const o of this.items)
      for (let n = Math.floor(o.x0 / f); n <= Math.floor(o.x1 / f); n++)
        for (let i = Math.floor(o.y0 / f); i <= Math.floor(o.y1 / f); i++) {
          const h = x(n, i);
          let r = this.grid.get(h);
          r || this.grid.set(h, r = []), r.push(o);
        }
    this.shown = new Set(this.items), this.fresh = !0;
  }
  showAll() {
    for (const e of this.items) if (!e.shown) {
      for (const s of e.els) s.removeAttribute(d);
      e.shown = !0;
    }
    this.shown = new Set(this.items);
  }
  /** The items meeting `r`, each once. */
  query(e, s, a) {
    const o = Math.floor(e.x0 / f), n = Math.floor(e.x1 / f), i = Math.floor(e.y0 / f), h = Math.floor(e.y1 / f), r = (t) => t.x0 < e.x1 && t.x1 > e.x0 && t.y0 < e.y1 && t.y1 > e.y0;
    if ((n - o + 1) * (h - i + 1) > this.grid.size) {
      for (const t of this.items) t.mark !== s && r(t) && (t.mark = s, a.push(t));
      return;
    }
    for (let t = o; t <= n; t++)
      for (let l = i; l <= h; l++) {
        const c = this.grid.get(x(t, l));
        if (c)
          for (const u of c) u.mark !== s && r(u) && (u.mark = s, a.push(u));
      }
  }
  /** Show what is within the margin of the view, set aside what is beyond the keep band. */
  update() {
    if (!this.on) return;
    const e = this.slate?.nodes?.allNodes ?? [];
    if ((this.dirty || e.length !== this.indexedCount) && this.rebuild(), !this.items.length) return;
    let s = null;
    try {
      s = this.slate.canvas.viewbox();
    } catch {
      s = null;
    }
    if (!s || !(s.width > 0) || !(s.height > 0)) return;
    const a = Math.min(s.width, s.height), o = (t) => ({ x0: s.x - a * t, y0: s.y - a * t, x1: s.x + s.width + a * t, y1: s.y + s.height + a * t }), n = [], i = ++this.mark;
    this.query(o(this.opts.margin), i, n);
    const h = o(this.opts.keep), r = new Set(n);
    for (const t of this.shown)
      r.has(t) || !this.fresh && t.x0 < h.x1 && t.x1 > h.x0 && t.y0 < h.y1 && t.y1 > h.y0 && r.add(t);
    for (const t of this.shown) if (!r.has(t)) {
      for (const l of t.els) l.setAttribute(d, "");
      t.shown = !1;
    }
    for (const t of r) if (!t.shown) {
      for (const l of t.els) l.removeAttribute(d);
      t.shown = !0;
    }
    this.shown = r, this.fresh = !1;
  }
  destroy() {
    this.disable(), this.slate = null;
  }
}
const x = (y, e) => y * 1000003 + e;
export {
  d as CULLED,
  w as ViewCull
};
//# sourceMappingURL=viewCull-LUUBm7QX.mjs.map
