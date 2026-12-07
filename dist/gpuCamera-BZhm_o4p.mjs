import { viewboxFor as I, cameraBetween as tt } from "./slateboxjs.mjs";
const et = 0.75, J = 0.35, j = (t, n, i, e) => {
  const s = e ? Math.max(n / t.width, i / t.height) : Math.min(n / t.width, i / t.height);
  return { k: s, tx: (n - t.width * s) / 2 - t.x * s, ty: (i - t.height * s) / 2 - t.y * s };
};
function it(t, n, i, e, s = !1) {
  const f = j(t, i, e, s), r = j(n, i, e, s), w = r.k / f.k;
  return { s: w, tx: r.tx - w * f.tx, ty: r.ty - w * f.ty };
}
function ht(t, n, i, e, s, f = !1) {
  const r = j(n, e, s, f);
  return { x: i.tx + i.s * (r.k * t.x + r.tx), y: i.ty + i.s * (r.k * t.y + r.ty) };
}
const b = (t, n) => {
  const i = Math.min(t.x, n.x), e = Math.min(t.y, n.y);
  return { x: i, y: e, width: Math.max(t.x + t.width, n.x + n.width) - i, height: Math.max(t.y + t.height, n.y + n.height) - e };
}, E = (t, n) => {
  const i = Math.min(t.width, t.height) * n;
  return { x: t.x - i, y: t.y - i, width: t.width + 2 * i, height: t.height + 2 * i };
}, nt = (t, n) => n.x >= t.x && n.y >= t.y && n.x + n.width <= t.x + t.width && n.y + n.height <= t.y + t.height;
function ot(t, n, i, e, s, f, r = 32) {
  let w = I(t, i, f);
  for (let l = 1; l <= r; l++) w = b(w, I(tt(t, n, l / r, i, e, s), i, f));
  return w;
}
function st(t) {
  let n = t;
  if (t.length === 1) {
    const e = t[0];
    typeof e == "string" ? n = e.trim().split(/[\s,]+/) : Array.isArray(e) ? n = e : e && typeof e == "object" && (n = [e.x, e.y, e.width, e.height]);
  }
  if (!n || n.length < 4) return null;
  const i = [0, 1, 2, 3].map((e) => Number(n[e]));
  return i.every(Number.isFinite) && i[2] > 0 && i[3] > 0 ? { x: i[0], y: i[1], width: i[2], height: i[3] } : null;
}
const rt = (t) => ({ ...t, w: t.width, h: t.height, x2: t.x + t.width, y2: t.y + t.height, cx: t.x + t.width / 2, cy: t.y + t.height / 2 });
class lt {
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
    (!this.covered || !nt(this.covered, e)) && this.coverWith(E(n, et), this.base);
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
function at(t, n = {}) {
  if (t?.__gpuCamera) return t.__gpuCamera;
  const i = t?.canvas, e = i?.node, s = e?.parentNode, f = e?.ownerDocument, r = f?.defaultView;
  if (!i || !e || !s || !f || !r || typeof i.viewbox != "function")
    return { moving: () => !1, settle() {
    }, stats: () => ({ moves: 0, frames: 0, redraws: 0, commits: 0 }), destroy() {
    } };
  const w = Math.max(0, n.settle ?? 120), l = t.camera, P = l?.bounds?.() ?? null;
  P && l.bounds(null);
  const U = Object.prototype.hasOwnProperty.call(i, "viewbox"), C = i.viewbox, g = f.createElement("div");
  g.className = "sb-gpu-camera", g.style.cssText = "display:block;width:100%;height:100%;transform-origin:0 0;will-change:transform", s.insertBefore(g, e), g.appendChild(e);
  const V = e.style.overflow;
  e.style.overflow = "visible";
  const Q = s.style.overflow;
  r.getComputedStyle?.(s)?.overflow === "visible" && (s.style.overflow = "hidden"), e.setAttribute(K, "");
  let S = null;
  const X = () => S || (S = { w: e.clientWidth || 1, h: e.clientHeight || 1 }), Y = () => /slice/.test(e.getAttribute("preserveAspectRatio") || "");
  let F = null;
  const v = t.viewCull, p = v?.pin;
  let A = null, T = null;
  const W = () => p?.call(v, T && A ? b(T, A) : T ?? A);
  v && p && (v.pin = (o) => {
    A = o, W();
  });
  const d = new lt({
    draw: (o) => C.call(i, o.x, o.y, o.width, o.height),
    drawn: () => {
      try {
        const o = C.call(i);
        return o && o.width > 0 && o.height > 0 ? { x: o.x, y: o.y, width: o.width, height: o.height } : null;
      } catch {
        return null;
      }
    },
    show: (o, c) => {
      const { w: h, h: a } = X(), u = it(o, c, h, a, Y());
      return F = u, g.style.transform = `translate3d(${u.tx}px,${u.ty}px,0) scale(${u.s})`, u;
    },
    clear: () => {
      F = null, g.style.transform = "";
    },
    cover: (o) => {
      T = o, p && W();
    }
  }, n.maxScale ?? 4);
  let y = 0, x = !1, B = !1, O = 0, m = 0;
  const M = () => {
    r.clearTimeout(O), O = 0, m && r.cancelAnimationFrame?.(m), m = 0, B = !1, d.settle();
  }, _ = () => {
    r.clearTimeout(O), O = r.setTimeout(() => {
      O = 0, !y && !x && M();
    }, w);
  }, G = function(...o) {
    if (!o.length || o[0] == null)
      return d.moving ? rt(d.read()) : C.apply(this, o);
    const c = st(o);
    if (!c) return C.apply(this, o);
    const h = y > 0 || x || B;
    return d.write(c, h), d.moving && !y && _(), this;
  };
  i.viewbox = G, P && l.bounds(P);
  const k = Object.prototype.hasOwnProperty.call(e, "getBoundingClientRect") ? e.getBoundingClientRect : null;
  e.getBoundingClientRect = function() {
    const o = (k ?? Object.getPrototypeOf(this).getBoundingClientRect).call(this);
    if (!F) return o;
    const c = F, h = o.left - c.tx, a = o.top - c.ty, u = o.width / c.s, N = o.height / c.s;
    return { x: h, y: a, left: h, top: a, width: u, height: N, right: h + u, bottom: a + N, toJSON() {
      return this;
    } };
  };
  const $ = () => {
    x = !0;
  }, Z = () => {
    B = !0, _();
  }, z = () => {
    x && (x = !1, d.moving && _());
  }, q = [
    [s, "wheel", Z, !0],
    [s, "pointerdown", $, !0],
    [s, "touchstart", $, !0],
    [r, "pointerup", z, !0],
    [r, "pointercancel", z, !0],
    [r, "touchend", z, !0]
  ];
  for (const [o, c, h, a] of q) o.addEventListener(c, h, { capture: a, passive: !0 });
  const L = typeof r.ResizeObserver == "function" ? new r.ResizeObserver(() => {
    S = null, d.moving && M();
  }) : null;
  L?.observe?.(e);
  const R = l?.flyTo;
  l && typeof R == "function" && (l.flyTo = function(o, c = {}) {
    let h = null, a = null;
    try {
      h = l.current(), a = l.resolve(o, !!c.reduced);
    } catch {
    }
    const u = c.reduced || !h ? "cut" : c.arc ?? "prezi";
    if (!h || !a || u === "cut" || (c.duration ?? 1) <= 0 || typeof r.requestAnimationFrame != "function") return R.call(l, o, c);
    m && r.cancelAnimationFrame(m), m = 0, y++;
    try {
      d.coverWith(ot(h, a, l.viewport(), u, c.ease, l.hostSide));
    } catch {
    }
    const N = R.call(l, o, c), H = () => {
      if (y = Math.max(0, y - 1), !y) {
        if (x || B) {
          _();
          return;
        }
        m && r.cancelAnimationFrame(m), m = r.requestAnimationFrame(() => {
          m = 0, !y && !x && !B && M();
        });
      }
    };
    return Promise.resolve(N).then(H, H), N;
  });
  const D = {
    moving: () => d.moving,
    settle: M,
    stats: () => ({ ...d.counts }),
    destroy() {
      M();
      for (const [c, h, a, u] of q) c.removeEventListener(h, a, { capture: u });
      L?.disconnect?.(), l && R && (l.flyTo = R), v && p && (v.pin = p, p.call(v, A));
      const o = l?.bounds?.() ?? null;
      o && l.bounds(null), i.viewbox === G && (U ? i.viewbox = C : delete i.viewbox), o && l.bounds(o), k ? e.getBoundingClientRect = k : delete e.getBoundingClientRect, e.removeAttribute(K), e.style.overflow = V, s.style.overflow = Q, g.parentNode === s && (s.insertBefore(e, g), g.remove()), delete t.__gpuCamera;
    }
  };
  return t.__gpuCamera = D, D;
}
export {
  lt as Move,
  at as attachGpuCamera,
  ot as flightCover,
  E as growBox,
  nt as insideBox,
  it as layerTransform,
  ht as shownAt,
  b as unionBox
};
//# sourceMappingURL=gpuCamera-BZhm_o4p.mjs.map
