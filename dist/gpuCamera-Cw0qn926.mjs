import { viewboxFor as I, cameraBetween as et } from "./slateboxjs.mjs";
const it = 0.75, J = 0.35, j = (t, n, i, e) => {
  const s = e ? Math.max(n / t.width, i / t.height) : Math.min(n / t.width, i / t.height);
  return { k: s, tx: (n - t.width * s) / 2 - t.x * s, ty: (i - t.height * s) / 2 - t.y * s };
};
function nt(t, n, i, e, s = !1) {
  const d = j(t, i, e, s), l = j(n, i, e, s), g = l.k / d.k;
  return { s: g, tx: l.tx - g * d.tx, ty: l.ty - g * d.ty };
}
function at(t, n, i, e, s, d = !1) {
  const l = j(n, e, s, d);
  return { x: i.tx + i.s * (l.k * t.x + l.tx), y: i.ty + i.s * (l.k * t.y + l.ty) };
}
const b = (t, n) => {
  const i = Math.min(t.x, n.x), e = Math.min(t.y, n.y);
  return { x: i, y: e, width: Math.max(t.x + t.width, n.x + n.width) - i, height: Math.max(t.y + t.height, n.y + n.height) - e };
}, E = (t, n) => {
  const i = Math.min(t.width, t.height) * n;
  return { x: t.x - i, y: t.y - i, width: t.width + 2 * i, height: t.height + 2 * i };
}, ot = (t, n) => n.x >= t.x && n.y >= t.y && n.x + n.width <= t.x + t.width && n.y + n.height <= t.y + t.height;
function st(t, n, i, e, s, d, l = 32) {
  let g = I(t, i, d);
  for (let h = 1; h <= l; h++) g = b(g, I(et(t, n, h / l, i, e, s), i, d));
  return g;
}
function rt(t) {
  let n = t;
  if (t.length === 1) {
    const e = t[0];
    typeof e == "string" ? n = e.trim().split(/[\s,]+/) : Array.isArray(e) ? n = e : e && typeof e == "object" && (n = [e.x, e.y, e.width, e.height]);
  }
  if (!n || n.length < 4) return null;
  const i = [0, 1, 2, 3].map((e) => Number(n[e]));
  return i.every(Number.isFinite) && i[2] > 0 && i[3] > 0 ? { x: i[0], y: i[1], width: i[2], height: i[3] } : null;
}
const lt = (t) => ({ ...t, w: t.width, h: t.height, x2: t.x + t.width, y2: t.y + t.height, cx: t.x + t.width / 2, cy: t.y + t.height / 2 });
class ct {
  constructor(n, i = 4) {
    this.io = n, this.maxScale = i, this.base = null, this.logical = null, this.counts = { moves: 0, frames: 0, redraws: 0, commits: 0 }, this.covered = null;
  }
  get moving() {
    return this.logical !== null;
  }
  /** What a read of the viewbox answers: the view shown. */
  read() {
    return this.logical ? { ...this.logical } : this.io.drawn();
  }
  /** A write: a move's (motion) is shown by the layer, anything else goes to the viewBox. */
  write(n, i) {
    if (!i && !this.logical) {
      this.io.draw(n);
      return;
    }
    this.logical || (this.base = this.io.drawn() ?? n, this.counts.moves++), this.logical = { ...n };
    const e = E(n, J);
    (!this.covered || !ot(this.covered, e)) && this.coverWith(E(n, it), this.base);
    const s = this.io.show(this.base, this.logical);
    !(s.s <= this.maxScale && s.s >= 1 / this.maxScale) || !Number.isFinite(s.tx + s.ty) ? (this.io.clear(), this.io.draw(this.logical), this.base = { ...this.logical }, this.counts.redraws++) : this.counts.frames++;
  }
  /** Keep `box` laid out for this move (a flight's path) from now until it settles. */
  coverWith(n, i) {
    let e = this.covered ? b(this.covered, n) : n;
    i && (e = b(e, E(i, J))), this.covered = e, this.io.cover(e);
  }
  /** Commit: the viewBox takes the view shown, the layer is cleared, the cover let go. */
  settle() {
    const n = this.logical;
    this.logical = null, this.base = null, n && (this.io.clear(), this.io.draw(n), this.counts.commits++), this.covered && (this.covered = null, this.io.cover(null));
  }
}
const K = "data-gpu-camera";
function ut(t, n = {}) {
  if (t?.__gpuCamera) return t.__gpuCamera;
  const i = t?.canvas, e = i?.node, s = e?.parentNode, d = e?.ownerDocument, l = d?.defaultView;
  if (!i || !e || !s || !d || !l || typeof i.viewbox != "function")
    return { moving: () => !1, settle() {
    }, stats: () => ({ moves: 0, frames: 0, redraws: 0, commits: 0 }), destroy() {
    } };
  const g = Math.max(0, n.settle ?? 120), h = t.camera, P = h?.bounds?.() ?? null;
  P && h.bounds(null);
  const U = Object.prototype.hasOwnProperty.call(i, "viewbox"), A = i.viewbox, y = d.createElement("div");
  y.className = "sb-gpu-camera", y.style.cssText = "display:block;width:100%;height:100%;transform-origin:0 0;will-change:transform", s.insertBefore(y, e), y.appendChild(e);
  const V = e.style.overflow;
  e.style.overflow = "visible";
  const Q = s.style.overflow;
  l.getComputedStyle?.(s)?.overflow === "visible" && (s.style.overflow = "hidden"), e.setAttribute(K, "");
  let S = null;
  const X = () => S || (S = { w: e.clientWidth || 1, h: e.clientHeight || 1 }), Y = () => /slice/.test(e.getAttribute("preserveAspectRatio") || "");
  let F = null;
  const v = t.viewCull, p = v?.pin;
  let B = null, T = null;
  const W = () => p?.call(v, T && B ? b(T, B) : T ?? B);
  v && p && (v.pin = (o) => {
    B = o, W();
  });
  const a = new ct({
    draw: (o) => A.call(i, o.x, o.y, o.width, o.height),
    drawn: () => {
      try {
        const o = A.call(i);
        return o && o.width > 0 && o.height > 0 ? { x: o.x, y: o.y, width: o.width, height: o.height } : null;
      } catch {
        return null;
      }
    },
    show: (o, r) => {
      const { w: c, h: u } = X(), f = nt(o, r, c, u, Y());
      return F = f, y.style.transform = `translate3d(${f.tx}px,${f.ty}px,0) scale(${f.s})`, f;
    },
    clear: () => {
      F = null, y.style.transform = "";
    },
    cover: (o) => {
      T = o, p && W();
    }
  }, n.maxScale ?? 4);
  let m = 0, x = !1, M = !1, C = 0, w = 0;
  const O = () => {
    l.clearTimeout(C), C = 0, w && l.cancelAnimationFrame?.(w), w = 0, M = !1, a.settle();
  }, _ = () => {
    l.clearTimeout(C), C = l.setTimeout(() => {
      C = 0, !m && !x ? O() : m && (M = !1);
    }, g);
  }, Z = (o, r) => {
    if (!o) return !1;
    const c = r.width * 2e-5;
    return Math.abs(o.x - r.x) <= c && Math.abs(o.y - r.y) <= c && Math.abs(o.width - r.width) <= c && Math.abs(o.height - r.height) <= c;
  }, G = function(...o) {
    if (!o.length || o[0] == null)
      return a.moving ? lt(a.read()) : A.apply(this, o);
    const r = rt(o);
    if (!r) return A.apply(this, o);
    const c = m > 0 || x || M;
    return c && !m && Z(a.moving ? a.logical : a.read(), r) ? this : (a.write(r, c), a.moving && !m && _(), this);
  };
  i.viewbox = G, P && h.bounds(P);
  const k = Object.prototype.hasOwnProperty.call(e, "getBoundingClientRect") ? e.getBoundingClientRect : null;
  e.getBoundingClientRect = function() {
    const o = (k ?? Object.getPrototypeOf(this).getBoundingClientRect).call(this);
    if (!F) return o;
    const r = F, c = o.left - r.tx, u = o.top - r.ty, f = o.width / r.s, N = o.height / r.s;
    return { x: c, y: u, left: c, top: u, width: f, height: N, right: c + f, bottom: u + N, toJSON() {
      return this;
    } };
  };
  const $ = () => {
    x = !0;
  }, tt = () => {
    M = !0, C || _();
  }, z = () => {
    x && (x = !1, a.moving && _());
  }, q = [
    [s, "wheel", tt, !0],
    [s, "pointerdown", $, !0],
    [s, "touchstart", $, !0],
    [l, "pointerup", z, !0],
    [l, "pointercancel", z, !0],
    [l, "touchend", z, !0]
  ];
  for (const [o, r, c, u] of q) o.addEventListener(r, c, { capture: u, passive: !0 });
  const L = typeof l.ResizeObserver == "function" ? new l.ResizeObserver(() => {
    S = null, a.moving && O();
  }) : null;
  L?.observe?.(e);
  const R = h?.flyTo;
  h && typeof R == "function" && (h.flyTo = function(o, r = {}) {
    let c = null, u = null;
    try {
      c = h.current(), u = h.resolve(o, !!r.reduced);
    } catch {
    }
    const f = r.reduced || !c ? "cut" : r.arc ?? "prezi";
    if (!c || !u || f === "cut" || (r.duration ?? 1) <= 0 || typeof l.requestAnimationFrame != "function") return R.call(h, o, r);
    w && l.cancelAnimationFrame(w), w = 0, m++;
    try {
      a.coverWith(st(c, u, h.viewport(), f, r.ease, h.hostSide));
    } catch {
    }
    const N = R.call(h, o, r), H = () => {
      if (m = Math.max(0, m - 1), !m) {
        if (x || M) {
          _();
          return;
        }
        w && l.cancelAnimationFrame(w), w = l.requestAnimationFrame(() => {
          w = 0, !m && !x && !M && O();
        });
      }
    };
    return Promise.resolve(N).then(H, H), N;
  });
  const D = {
    moving: () => a.moving,
    settle: O,
    stats: () => ({ ...a.counts }),
    destroy() {
      O();
      for (const [r, c, u, f] of q) r.removeEventListener(c, u, { capture: f });
      L?.disconnect?.(), h && R && (h.flyTo = R), v && p && (v.pin = p, p.call(v, B));
      const o = h?.bounds?.() ?? null;
      o && h.bounds(null), i.viewbox === G && (U ? i.viewbox = A : delete i.viewbox), o && h.bounds(o), k ? e.getBoundingClientRect = k : delete e.getBoundingClientRect, e.removeAttribute(K), e.style.overflow = V, s.style.overflow = Q, y.parentNode === s && (s.insertBefore(e, y), y.remove()), delete t.__gpuCamera;
    }
  };
  return t.__gpuCamera = D, D;
}
export {
  ct as Move,
  ut as attachGpuCamera,
  st as flightCover,
  E as growBox,
  ot as insideBox,
  nt as layerTransform,
  at as shownAt,
  b as unionBox
};
//# sourceMappingURL=gpuCamera-Cw0qn926.mjs.map
