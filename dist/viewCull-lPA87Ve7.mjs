import { C as u } from "./slateboxjs.mjs";
const d = 1024;
class b {
  constructor(t) {
    this.on = !1, this.opts = { margin: 0.35, keep: 0.75, minNotes: 150, keyboard: !0 }, this.items = [], this.grid = /* @__PURE__ */ new Map(), this.shown = /* @__PURE__ */ new Set(), this.observer = null, this.dirty = !0, this.mark = 0, this.indexedCount = -1, this.fresh = !1, this.pinned = null, this.keys = null, this.byKeys = !1, this.slate = t;
  }
  enabled() {
    return this.on;
  }
  enable(t = {}) {
    if (this.opts = { ...this.opts, ...t }, this.byKeys) return;
    if (this.on) {
      this.update();
      return;
    }
    this.on = !0, this.dirty = !0;
    const e = this.slate?.canvas?.node;
    e && w(e), e && typeof MutationObserver == "function" && (this.observer = new MutationObserver(() => this.update()), this.observer.observe(e, { attributes: !0, attributeFilter: ["viewBox"] }));
    const o = this.slate?.element;
    this.opts.keyboard && o?.addEventListener && (this.keys = (r) => {
      r.key === "Tab" && (this.byKeys = !0, this.disable());
    }, o.addEventListener("keydown", this.keys, !0)), this.update();
  }
  disable() {
    this.on && (this.on = !1, this.observer?.disconnect(), this.observer = null, this.keys && this.slate?.element?.removeEventListener?.("keydown", this.keys, !0), this.keys = null, this.showAll(), this.items = [], this.shown.clear(), this.grid.clear());
  }
  /** The notes moved, came or went some way the cull did not see: rebuild its index at the next view change. */
  refresh() {
    this.dirty = !0, this.on && this.update();
  }
  /**
   * Never set aside the notes meeting `box` (slate units), wherever the view goes: what a host measures on screen while
   * the person may look elsewhere (a course stop's question and reveal). null lets go.
   */
  pin(t) {
    this.pinned = t ? { x0: t.x, y0: t.y, x1: t.x + t.width, y1: t.y + t.height } : null, this.on && this.update();
  }
  /** Run `fn` with every note laid out (a host measuring notes), then set aside again what is far from the view. */
  measure(t) {
    if (!this.on) return t();
    this.showAll();
    try {
      return t();
    } finally {
      this.update();
    }
  }
  /** How many notes are left out now, of how many (for hosts and tests). */
  stats() {
    return { culled: this.items.length - this.shown.size, total: this.items.length };
  }
  noteBox(t) {
    const e = Number(t?.x), o = Number(t?.y), r = Number(t?.width), l = Number(t?.height);
    if (![e, o, r, l].every(Number.isFinite)) return null;
    const i = t?.rotate?.rotationAngle ? Math.hypot(r, l) / 2 : 0;
    if (i) {
      const h = e + r / 2, n = o + l / 2;
      return [h - i, n - i, h + i, n + i];
    }
    return [e, o, e + r, o + l];
  }
  rebuild() {
    const t = /* @__PURE__ */ new Set();
    for (const i of this.items) i.shown || t.add(i.els[0]);
    this.items = [], this.grid.clear();
    const e = this.slate?.canvas?.node, o = this.slate?.nodes?.allNodes ?? [];
    this.indexedCount = o.length, this.dirty = !1;
    const r = () => {
      for (const i of this.items) t.delete(i.els[0]) && (i.shown = !1);
      for (const i of t) i.removeAttribute(u);
      this.shown = new Set(this.items.filter((i) => i.shown)), this.fresh = this.shown.size === this.items.length;
    };
    if (!e || o.length < this.opts.minNotes) return r();
    const l = /* @__PURE__ */ new Map();
    for (const i of o) {
      const h = i?.svgGroup?.node, n = this.noteBox(i?.options);
      if (!h || !n || !i?.options?.id) continue;
      const s = { els: [h], x0: n[0], y0: n[1], x1: n[2], y1: n[3], shown: !0, mark: 0, node: i };
      this.items.push(s), l.set(String(i.options.id), s);
    }
    for (const i of Array.from(e.querySelectorAll("[data-source-node-id][data-target-node-id]"))) {
      const h = l.get(i.getAttribute("data-source-node-id") || ""), n = l.get(i.getAttribute("data-target-node-id") || "");
      if (!h || !n) continue;
      const s = Math.min(h.x0, n.x0), a = Math.min(h.y0, n.y0), y = Math.max(h.x1, n.x1), f = Math.max(h.y1, n.y1), m = 0.2 * Math.max(y - s, f - a);
      this.items.push({ els: [i], x0: s - m, y0: a - m, x1: y + m, y1: f + m, shown: !0, mark: 0 });
    }
    for (const i of this.items)
      for (let h = Math.floor(i.x0 / d); h <= Math.floor(i.x1 / d); h++)
        for (let n = Math.floor(i.y0 / d); n <= Math.floor(i.y1 / d); n++) {
          const s = p(h, n);
          let a = this.grid.get(s);
          a || this.grid.set(s, a = []), a.push(i);
        }
    r();
  }
  showAll() {
    for (const t of this.items) if (!t.shown) {
      for (const e of t.els) e.removeAttribute(u);
      t.shown = !0;
    }
    this.shown = new Set(this.items);
  }
  /**
   * A note moved, resized or drawn again since the index was built (a drag, a growing card): its box is stale. No layout.
   */
  moved() {
    for (const t of this.items) {
      const e = t.node;
      if (!e) continue;
      if (e.svgGroup?.node !== t.els[0]) return !0;
      const o = this.noteBox(e.options);
      if (!o || o[0] !== t.x0 || o[1] !== t.y0 || o[2] !== t.x1 || o[3] !== t.y1) return !0;
    }
    return !1;
  }
  /** The items meeting `r`, each once. */
  query(t, e, o) {
    const r = Math.floor(t.x0 / d), l = Math.floor(t.x1 / d), i = Math.floor(t.y0 / d), h = Math.floor(t.y1 / d), n = (s) => s.x0 < t.x1 && s.x1 > t.x0 && s.y0 < t.y1 && s.y1 > t.y0;
    if ((l - r + 1) * (h - i + 1) > this.grid.size) {
      for (const s of this.items) s.mark !== e && n(s) && (s.mark = e, o.push(s));
      return;
    }
    for (let s = r; s <= l; s++)
      for (let a = i; a <= h; a++) {
        const y = this.grid.get(p(s, a));
        if (y)
          for (const f of y) f.mark !== e && n(f) && (f.mark = e, o.push(f));
      }
  }
  /** Show what is within the margin of the view, set aside what is beyond the keep band. */
  update() {
    if (!this.on) return;
    const t = this.slate?.nodes?.allNodes ?? [];
    if ((this.dirty || t.length !== this.indexedCount || this.moved()) && this.rebuild(), !this.items.length) return;
    let e = null;
    try {
      e = this.slate.canvas.viewbox();
    } catch {
      e = null;
    }
    if (!e || !(e.width > 0) || !(e.height > 0)) return;
    const o = Math.min(e.width, e.height), r = (s) => ({ x0: e.x - o * s, y0: e.y - o * s, x1: e.x + e.width + o * s, y1: e.y + e.height + o * s }), l = [], i = ++this.mark;
    this.query(r(this.opts.margin), i, l), this.pinned && this.query(this.pinned, i, l);
    const h = r(this.opts.keep), n = new Set(l);
    for (const s of this.shown)
      n.has(s) || !this.fresh && s.x0 < h.x1 && s.x1 > h.x0 && s.y0 < h.y1 && s.y1 > h.y0 && n.add(s);
    for (const s of this.shown) if (!n.has(s)) {
      for (const a of s.els) a.setAttribute(u, "");
      s.shown = !1;
    }
    for (const s of n) if (!s.shown) {
      for (const a of s.els) a.removeAttribute(u);
      s.shown = !0;
    }
    this.shown = n, this.fresh = !1;
  }
  destroy() {
    this.disable(), this.slate = null;
  }
}
const p = (c, t) => c * 1000003 + t, x = "sb-view-cull";
function w(c) {
  const t = c.ownerDocument, e = c.getRootNode?.(), o = e && e !== t && typeof e.appendChild == "function" ? e : t?.head;
  if (!t || !o || o.querySelector?.(`#${x}`)) return;
  const r = t.createElement("style");
  r.id = x, r.textContent = `svg [${u}], svg [${u}] * { display: none !important; }`, o.appendChild(r);
}
export {
  u as CULLED,
  x as CULL_RULE_ID,
  b as ViewCull
};
//# sourceMappingURL=viewCull-lPA87Ve7.mjs.map
