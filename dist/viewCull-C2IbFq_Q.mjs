import { c as f, C as c } from "./slateboxjs.mjs";
function w(y, t) {
  const e = /* @__PURE__ */ new Set();
  for (const i of y) {
    const n = i?.closest?.(`[${c}]`);
    n && e.add(n);
  }
  if (!e.size) return t();
  for (const i of e) i.removeAttribute(c);
  f.measuring++;
  try {
    return t();
  } finally {
    for (const i of e) i.setAttribute(c, "");
    if (!--f.measuring) {
      const i = [...f.deferred];
      f.deferred.clear();
      for (const n of i) n();
    }
  }
}
f.measuring = 0;
f.deferred = /* @__PURE__ */ new Set();
f.all = w;
const u = 1024;
class k {
  constructor(t) {
    this.on = !1, this.opts = { margin: 0.35, keep: 0.75, minNotes: 150, keyboard: !0, editor: !1, poll: 250 }, this.items = [], this.grid = /* @__PURE__ */ new Map(), this.byEl = /* @__PURE__ */ new Map(), this.shown = /* @__PURE__ */ new Set(), this.observer = null, this.dirty = !0, this.mark = 0, this.indexedCount = -1, this.fresh = !1, this.pinned = null, this.keys = null, this.byKeys = !1, this.undo = [], this.tabbed = /* @__PURE__ */ new Set(), this.frame = 0, this.later = () => this.update(), this.slate = t;
  }
  enabled() {
    return this.on;
  }
  enable(t = {}) {
    const e = { editor: t.editor ?? !1, keyboard: t.keyboard ?? !0 };
    if (this.on && (e.editor !== this.opts.editor || e.keyboard !== this.opts.keyboard) && this.disable(), this.opts = { ...this.opts, ...t, ...e }, this.byKeys && this.opts.keyboard !== "hold") return;
    if (this.on) {
      this.update();
      return;
    }
    this.on = !0, this.dirty = !0;
    const n = this.slate?.canvas?.node;
    n && g(n), n && typeof MutationObserver == "function" && (this.observer = new MutationObserver(() => this.update()), this.observer.observe(n, { attributes: !0, attributeFilter: ["viewBox"] }));
    const r = this.slate?.element;
    this.opts.keyboard === "hold" && r?.addEventListener ? (this.keys = (s) => {
      s.key === "Tab" && !s.defaultPrevented && this.tabTo(s.shiftKey ? -1 : 1);
    }, r.addEventListener("keydown", this.keys, !0)) : this.opts.keyboard && r?.addEventListener && (this.keys = (s) => {
      s.key === "Tab" && (this.byKeys = !0, this.disable());
    }, r.addEventListener("keydown", this.keys, !0)), f.active++, this.opts.editor && this.follow(r), this.update();
  }
  /**
   * Editor mode: hold the selection and the focused note, refresh the index every frame a pointer is down (a drag, a
   * rotation, a resize, a connector drawn to a note), and look for notes moved some other way every `poll` ms.
   */
  follow(t) {
    const e = t?.ownerDocument?.defaultView ?? (typeof window < "u" ? window : null);
    if (!t?.addEventListener || !e) return;
    const i = e.requestAnimationFrame?.bind(e) ?? ((l) => e.setTimeout(l, 16)), n = e.cancelAnimationFrame?.bind(e) ?? ((l) => e.clearTimeout(l)), r = () => {
      this.frame = i(r), this.update();
    }, s = () => {
      this.frame || (this.frame = i(r));
    }, d = () => {
      this.frame && (n(this.frame), this.frame = 0, i(() => this.update()));
    }, o = () => this.update(), a = () => {
      e.document?.hidden || this.update();
    };
    e.document?.addEventListener?.("visibilitychange", a), t.addEventListener("pointerdown", s, !0), e.addEventListener("pointerup", d, !0), e.addEventListener("pointercancel", d, !0), t.addEventListener("focusin", o), t.addEventListener("focusout", o);
    const h = e.setInterval(() => {
      e.document?.hidden || this.update();
    }, Math.max(50, Number(this.opts.poll) || 250));
    this.undo.push(() => {
      t.removeEventListener("pointerdown", s, !0), e.removeEventListener("pointerup", d, !0), e.removeEventListener("pointercancel", d, !0), t.removeEventListener("focusin", o), t.removeEventListener("focusout", o), e.clearInterval(h), e.document?.removeEventListener?.("visibilitychange", a), this.frame && n(this.frame), this.frame = 0;
    });
  }
  /**
   * A Tab in the canvas with the cull holding (keyboard 'hold'): the element focus goes to next, in the canvas's tab
   * order, is laid out now (before the browser moves focus), so every note stays reachable from the keyboard.
   */
  tabTo(t) {
    const e = this.slate?.canvas?.node;
    if (!e) return;
    const i = Array.from(e.querySelectorAll("[tabindex]")).filter((o) => {
      const a = Number(o.getAttribute("tabindex"));
      return Number.isFinite(a) && a >= 0;
    });
    if (!i.length) return;
    const n = e.ownerDocument?.activeElement ?? null;
    let r = n ? i.indexOf(n) : -1;
    r < 0 && n && e.contains(n) && (r = i.findIndex((o) => o.contains(n)));
    const s = r < 0 ? t > 0 ? i[0] : i[i.length - 1] : i[r + t];
    if (!s) return;
    const d = s.hasAttribute(c) ? s : s.closest(`[${c}]`);
    if (d) {
      this.tabbed.add(d), d.removeAttribute(c);
      for (const o of this.items) o.els[0] === d && (o.shown = !0, this.shown.add(o));
    }
  }
  /** The notes held laid out whatever the view: the pin's (a box), plus, in an editor, the selection and the focus. */
  heldEls() {
    const t = new Set(this.tabbed);
    if (!this.opts.editor && this.opts.keyboard !== "hold") return t;
    const i = this.slate?.canvas?.node?.ownerDocument?.activeElement;
    if (i && this.slate?.canvas?.node?.contains?.(i)) {
      const n = i.closest?.("[data-node-id]");
      n && (t.add(n), this.tabbed.clear());
    }
    if (this.opts.editor) {
      let n = [];
      try {
        n = this.slate?.getSelectedNodes?.() ?? [];
      } catch {
        n = [];
      }
      for (const r of n) {
        const s = r?.svgGroup?.node;
        s && t.add(s);
      }
    }
    return t;
  }
  /** The ids of the notes held laid out now (editor mode: the selection, the focused note, a note Tab goes to). */
  held() {
    const t = [];
    for (const e of this.heldEls()) {
      const i = e.getAttribute?.("data-node-id");
      i && t.push(i);
    }
    return t;
  }
  disable() {
    if (this.on) {
      this.on = !1, this.observer?.disconnect(), this.observer = null, this.keys && this.slate?.element?.removeEventListener?.("keydown", this.keys, !0), this.keys = null;
      for (const t of this.undo.splice(0)) t();
      f.deferred.delete(this.later), this.tabbed.clear(), f.active = Math.max(0, f.active - 1), this.showAll(), this.items = [], this.shown.clear(), this.grid.clear(), this.byEl.clear();
    }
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
    const e = Number(t?.x), i = Number(t?.y), n = Number(t?.width), r = Number(t?.height);
    if (![e, i, n, r].every(Number.isFinite)) return null;
    const s = t?.rotate?.rotationAngle ? Math.hypot(n, r) / 2 : 0;
    if (s) {
      const d = e + n / 2, o = i + r / 2;
      return [d - s, o - s, d + s, o + s];
    }
    return [e, i, e + n, i + r];
  }
  rebuild() {
    const t = /* @__PURE__ */ new Set();
    for (const s of this.items) s.shown || t.add(s.els[0]);
    this.items = [], this.grid.clear(), this.byEl.clear();
    const e = this.slate?.canvas?.node, i = this.slate?.nodes?.allNodes ?? [];
    this.indexedCount = i.length, this.dirty = !1;
    const n = () => {
      for (const s of this.items) (t.delete(s.els[0]) || s.els[0].hasAttribute?.(c)) && (s.shown = !1);
      for (const s of t) s.removeAttribute(c);
      this.shown = new Set(this.items.filter((s) => s.shown)), this.fresh = this.shown.size === this.items.length;
    };
    if (!e || i.length < this.opts.minNotes) return n();
    const r = /* @__PURE__ */ new Map();
    for (const s of i) {
      const d = s?.svgGroup?.node, o = this.noteBox(s?.options);
      if (!d || !o || !s?.options?.id) continue;
      const a = { els: [d], x0: o[0], y0: o[1], x1: o[2], y1: o[3], shown: !0, mark: 0, node: s };
      this.items.push(a), this.byEl.set(d, a), r.set(String(s.options.id), a);
    }
    for (const s of Array.from(e.querySelectorAll("[data-source-node-id][data-target-node-id]"))) {
      const d = r.get(s.getAttribute("data-source-node-id") || ""), o = r.get(s.getAttribute("data-target-node-id") || "");
      if (!d || !o) continue;
      const a = Math.min(d.x0, o.x0), h = Math.min(d.y0, o.y0), l = Math.max(d.x1, o.x1), m = Math.max(d.y1, o.y1), p = 0.2 * Math.max(l - a, m - h);
      this.items.push({ els: [s], x0: a - p, y0: h - p, x1: l + p, y1: m + p, shown: !0, mark: 0 });
    }
    for (const s of this.items)
      for (let d = Math.floor(s.x0 / u); d <= Math.floor(s.x1 / u); d++)
        for (let o = Math.floor(s.y0 / u); o <= Math.floor(s.y1 / u); o++) {
          const a = b(d, o);
          let h = this.grid.get(a);
          h || this.grid.set(a, h = []), h.push(s);
        }
    n();
  }
  showAll() {
    for (const t of this.items) if (!t.shown) {
      for (const e of t.els) e.removeAttribute(c);
      t.shown = !0;
    }
    this.shown = new Set(this.items);
  }
  /**
   * A note moved, resized or drawn again since the index was built (a drag, a growing card): its box is stale. No layout.
   */
  moved() {
    const t = this.slate?.nodes?.allNodes ?? [];
    for (const e of t) {
      const i = e?.svgGroup?.node, n = this.noteBox(e?.options);
      if (!i || !n || !e?.options?.id) continue;
      const r = this.byEl.get(i);
      if (!r || n[0] !== r.x0 || n[1] !== r.y0 || n[2] !== r.x1 || n[3] !== r.y1) return !0;
    }
    return !1;
  }
  /** The items meeting `r`, each once. */
  query(t, e, i) {
    const n = Math.floor(t.x0 / u), r = Math.floor(t.x1 / u), s = Math.floor(t.y0 / u), d = Math.floor(t.y1 / u), o = (a) => a.x0 < t.x1 && a.x1 > t.x0 && a.y0 < t.y1 && a.y1 > t.y0;
    if ((r - n + 1) * (d - s + 1) > this.grid.size) {
      for (const a of this.items) a.mark !== e && o(a) && (a.mark = e, i.push(a));
      return;
    }
    for (let a = n; a <= r; a++)
      for (let h = s; h <= d; h++) {
        const l = this.grid.get(b(a, h));
        if (l)
          for (const m of l) m.mark !== e && o(m) && (m.mark = e, i.push(m));
      }
  }
  update() {
    if (!this.on) return;
    if (f.measuring) {
      f.deferred.add(this.later);
      return;
    }
    const t = this.slate?.nodes?.allNodes ?? [];
    if ((this.dirty || t.length !== this.indexedCount || this.moved()) && this.rebuild(), !this.items.length) return;
    let e = null;
    try {
      e = this.slate.canvas.viewbox();
    } catch {
      e = null;
    }
    if (!e || !(e.width > 0) || !(e.height > 0)) return;
    const i = Math.min(e.width, e.height), n = (h) => ({ x0: e.x - i * h, y0: e.y - i * h, x1: e.x + e.width + i * h, y1: e.y + e.height + i * h }), r = [], s = ++this.mark;
    this.query(n(this.opts.margin), s, r), this.pinned && this.query(this.pinned, s, r);
    const d = this.heldEls();
    if (d.size)
      for (const h of this.items) h.mark !== s && d.has(h.els[0]) && (h.mark = s, r.push(h));
    const o = n(this.opts.keep), a = new Set(r);
    for (const h of this.shown)
      a.has(h) || !this.fresh && h.x0 < o.x1 && h.x1 > o.x0 && h.y0 < o.y1 && h.y1 > o.y0 && a.add(h);
    for (const h of this.shown) if (!a.has(h)) {
      for (const l of h.els) l.setAttribute(c, "");
      h.shown = !1;
    }
    for (const h of a) if (!h.shown) {
      for (const l of h.els) l.removeAttribute(c);
      h.shown = !0;
    }
    this.shown = a, this.fresh = !1;
  }
  destroy() {
    this.disable(), this.slate = null;
  }
}
const b = (y, t) => y * 1000003 + t, v = "sb-view-cull";
function g(y) {
  const t = y.ownerDocument, e = y.getRootNode?.(), i = e && e !== t && typeof e.appendChild == "function" ? e : t?.head;
  if (!t || !i || i.querySelector?.(`#${v}`)) return;
  const n = t.createElement("style");
  n.id = v, n.textContent = `svg [${c}], svg [${c}] * { display: none !important; }`, i.appendChild(n);
}
export {
  c as CULLED,
  v as CULL_RULE_ID,
  k as ViewCull
};
//# sourceMappingURL=viewCull-C2IbFq_Q.mjs.map
