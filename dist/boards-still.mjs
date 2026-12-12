const D = ["launch-plan", "hiring-plan", "pipeline", "budget", "nest", "grid", "axis"], P = {
  fontFamily: "Manrope",
  fontSize: 18,
  laneFontSize: 20,
  captionFontSize: 14,
  textColor: "#1d2b2a",
  borderColor: "#c5ccc4",
  borderWidth: 1,
  cornerRadius: 10
}, I = 244, w = (t) => Number.isFinite(t);
function T(t, n) {
  const o = n?.lanes?.length ?? 0;
  if (!o || n.lanes[0].station) return;
  if (t < 600) return 1;
  const s = Math.floor(t / (I * 0.7));
  return s >= o ? void 0 : Math.max(2, s);
}
function W(t, n) {
  const o = t?.workshopOrigin;
  if (w(o?.x) && w(o?.y)) return { x: o.x, y: o.y };
  const s = (n ?? []).filter((c) => w(c?.options?.xPos) && w(c?.options?.yPos));
  if (!s.length) return { x: 40, y: 40 };
  const e = Math.max(...s.map(({ options: c }) => c.xPos + (Number(c.width) || 0))), r = Math.min(...s.map(({ options: c }) => c.yPos));
  return { x: Math.round(e + 80), y: Math.round(r) };
}
function L(t) {
  if (typeof t == "number") return t;
  const n = /^([\d.]+)\s*(pt|px)?$/.exec(String(t ?? "").trim());
  if (n)
    return Math.round(Number(n[1]) * (n[2] === "pt" ? 4 / 3 : 1));
}
function j(t, n, o = P, { plainCards: s = !1 } = {}) {
  const e = (t ?? []).map((a) => a?.options ?? {}).find((a) => String(a.text ?? "").trim() && !a.isComment && !a.image);
  if (!e) {
    const a = n.DEFAULT_CARD_LOOK;
    if (a && !s) return { ...a, fontFamily: o.fontFamily, fontSize: o.fontSize };
    const i = n.DEFAULT_NOTE_STYLE;
    return {
      backgroundColor: i.backgroundColor,
      textColor: i.fontColor,
      fontFamily: i.fontFamily,
      fontSize: o.fontSize,
      borderColor: i.borderColor,
      borderWidth: i.borderWidth,
      cornerRadius: 0
    };
  }
  const r = [e.vectorPath, e.shape, e.shapeHint].some((a) => /rounded/i.test(String(a ?? ""))), c = n.workshopCardLookOf({
    backgroundColor: e.backgroundColor,
    textColor: e.fontColor ?? e.foregroundColor,
    fontFamily: e.fontFamily,
    fontSize: L(e.fontSize),
    borderColor: e.borderColor,
    borderWidth: e.borderWidth
  }), f = z.includes(e.filters?.vect) ? e.filters.vect : void 0;
  return c || r ? { ...c, cornerRadius: r ? o.cornerRadius : 0, ...f && !s && { effect: f } } : void 0;
}
const z = ["postItNote", "dropShadow"];
function N(t, n, o = P, { plainCards: s = !1 } = {}) {
  const e = j(t, n, o, { plainCards: s });
  return { ...o, ...e && { card: e }, ...s && { plainCards: !0 } };
}
const K = /^[a-z0-9]{1,12}$/, R = (t) => t?.model?.kind === "workshop" && !!t.model.workshop, A = (t) => Number(/^b(\d+)$/.exec(t)?.[1] ?? 1 / 0);
function B(t) {
  const n = [];
  R(t?.creative) && n.push({ id: "main", workshop: t.creative.model.workshop, origin: W(t.options, t.nodes) });
  const o = t?.boards && typeof t.boards == "object" && !Array.isArray(t.boards) ? t.boards : {}, s = Object.entries(o).filter(([e, r]) => K.test(e) && e !== "main" && R(r)).sort(([e], [r]) => A(e) - A(r) || (e < r ? -1 : e > r ? 1 : 0));
  for (const [e, r] of s)
    n.push({ id: e, workshop: r.model.workshop, origin: w(r.origin?.x) && w(r.origin?.y) ? { x: r.origin.x, y: r.origin.y } : null });
  return n;
}
const V = (t) => B(t).length > 0;
function Y(t, n) {
  return { options: { name: n ?? t?.title ?? "Board", workshopOrigin: { x: 40, y: 40 } }, nodes: [], creative: { model: { kind: "workshop", workshop: t } } };
}
function H(t) {
  const n = (t ?? []).map((o) => o?.options ?? {}).filter((o) => w(o.xPos) && w(o.yPos) && o.opacity !== 0 && Number(o.width) > 0 && Number(o.height) > 0).map((o) => ({ x: o.xPos, y: o.yPos, width: Number(o.width), height: Number(o.height) }));
  return E(n);
}
function E(t) {
  if (!t.length) return null;
  const n = Math.min(...t.map((r) => r.x)), o = Math.min(...t.map((r) => r.y)), s = Math.max(...t.map((r) => r.x + r.width)), e = Math.max(...t.map((r) => r.y + r.height));
  return { x: n, y: o, width: s - n, height: e - o };
}
const U = "defs, marker, clipPath, clippath, mask, pattern, symbol, linearGradient, radialGradient, filter";
function $(t) {
  const n = t.querySelector("svg"), o = n?.getScreenCTM?.()?.inverse?.();
  if (!o || typeof DOMPoint > "u") return null;
  let s = 1 / 0, e = 1 / 0, r = -1 / 0, c = -1 / 0;
  for (const f of n.querySelectorAll("rect, text, path, image, circle, ellipse, line, polygon, polyline, foreignObject")) {
    if (f.closest(U)) continue;
    let a, i;
    try {
      a = f.getBBox(), i = f.getScreenCTM();
    } catch {
      continue;
    }
    if (!i || !a.width && !a.height || f.closest('[display="none"], [visibility="hidden"]')) continue;
    const d = o.multiply(i);
    for (const [u, l] of [[a.x, a.y], [a.x + a.width, a.y], [a.x, a.y + a.height], [a.x + a.width, a.y + a.height]]) {
      const h = new DOMPoint(u, l).matrixTransform(d);
      s = Math.min(s, h.x), e = Math.min(e, h.y), r = Math.max(r, h.x), c = Math.max(c, h.y);
    }
  }
  return Number.isFinite(s) && r > s && c > e ? { x: s, y: e, width: r - s, height: c - e } : null;
}
function q(t, n, o, s = 24) {
  const e = t.width + s * 2, r = t.height + s * 2, c = Math.min(n / e, o / r), f = n / c, a = o / c;
  return { x: t.x - s + (e - f) / 2, y: t.y - s + (r - a) / 2, width: f, height: a };
}
function G() {
  const t = globalThis.scheduler;
  return typeof t?.yield == "function" ? t.yield() : new Promise((n) => setTimeout(n, 0));
}
function Z(t, n) {
  const { creative: o, boards: s, nodes: e, ...r } = t ?? {}, c = Array.isArray(t?.nodes) ? t.nodes : [];
  if (!(n > 0) || c.length <= n) return [{ ...r, nodes: c }];
  const { options: f, ...a } = r, i = (l) => Array.from({ length: Math.ceil(l.length / n) }, (h, m) => l.slice(m * n, (m + 1) * n)), d = c.filter((l) => l?.relationships?.associations?.length), u = c.map((l) => l?.relationships?.associations?.length ? { ...l, relationships: { ...l.relationships, associations: [] } } : l);
  return [...i(u), ...i(d)].map((l, h) => ({ ...h === 0 ? r : a, nodes: l }));
}
function Q(t) {
  let n = null;
  const o = () => n ?? (n = t.model()), s = { ...P, ...t.noteStyle };
  function e(i) {
    const d = i.boardChromeStyles;
    if (!d || typeof document > "u" || document.getElementById("sb-board-chrome")) return;
    const u = document.createElement("style");
    u.id = "sb-board-chrome", u.textContent = d, document.head.appendChild(u);
  }
  async function r(i) {
    const d = D.includes(i?.kind), u = await o(), [l] = await Promise.all([
      d ? t.boards() : null,
      i?.kind === "nest" ? t.nest() : null,
      i?.kind === "grid" ? t.grid ? t.grid() : Promise.reject(new Error("Pass a grid loader (slateboxjs/boards/grid) to draw a grid sheet.")) : null,
      i?.kind === "axis" ? t.axis ? t.axis() : Promise.reject(new Error("Pass an axis loader (slateboxjs/boards/axis) to draw a timeline, an estimate or a spectrum.")) : null,
      (i?.behaviour || i?.rank || d) && !u.rulebookLoaded() ? t.behaviour() : null
    ]);
    return l ? { kit: l.kitFor(i.kind), layoutFor: (h) => l.boardLayoutFor(h) } : { kit: void 0, layoutFor: (h) => ({ lanesPerRow: T(h, i) }) };
  }
  async function c(i, d, { how: u = "still", origin: l, scope: h, width: m = 1440, style: b } = {}) {
    const g = await o();
    e(g);
    const { kit: y, layoutFor: S } = await r(d);
    return g.attachWorkshop(i, d, {
      readOnly: !0,
      origin: l,
      layout: S(m),
      style: b ?? N(i.freeNodes?.() ?? [], g, s),
      ...u === "draft" ? { draft: !0 } : { still: !0 },
      ...(h || u === "draft") && { scope: h ?? "pv" },
      ...y ? { kit: y } : {}
    });
  }
  async function f(i, d, { width: u = 1440, plainCards: l = !1, yieldTo: h } = {}) {
    const m = Array.isArray(d?.nodes) ? d.nodes : [], b = N(m, await o(), s, { plainCards: l }), g = [];
    for (const y of B(d)) {
      if (!y.origin) continue;
      h && await h();
      const S = y.id === "main";
      try {
        const x = await c(i, y.workshop, { how: "still", origin: y.origin, scope: S ? void 0 : y.id, width: u, style: b });
        await x.whenDrawn?.(), g.push(x);
      } catch (x) {
        console.warn("A board on this slate could not be drawn on its picture.", x);
      }
    }
    return g;
  }
  async function a(i, d, { frame: u, width: l = 1440, plainCards: h = !1, slice: m = 0, yieldTo: b = G } = {}) {
    if (!t.Slate) throw new Error("renderStill needs the canvas: pass a Slate loader to createStillRenderer.");
    const g = await t.Slate(), y = new g(i, {
      name: d?.options?.name,
      enabled: !1,
      showMultiSelect: !1,
      showUndoRedo: !1,
      showZoom: !1,
      showbirdsEye: !1,
      viewPort: { showCoordinates: !1, allowDrag: !1 },
      panZoom: { enabled: !1 },
      events: { isReadOnly: () => !0 }
    }), S = Z(d, m), x = S.length > 1 || m > 0;
    for (const [p, v] of S.entries())
      p > 0 && await b(), await y.loadJSON(v, p > 0, !0);
    const C = await f(y, d, { width: l, plainCards: h, ...x && { yieldTo: b } });
    x && await b();
    const _ = E([H(d?.nodes), ...C.map((p) => p.frame ?? p.bounds)].filter(Boolean)), F = u ?? $(i) ?? _ ?? { x: 0, y: 0, width: 800, height: 450 }, M = () => {
      const p = i.clientWidth, v = i.clientHeight;
      if (!p || !v) return;
      const k = q(F, p, v);
      y.canvas?.viewbox?.(k.x, k.y, k.width, k.height);
    };
    M();
    const O = typeof ResizeObserver > "u" ? null : new ResizeObserver(M);
    return O?.observe(i), i.dataset.stillDrawn = "true", {
      slate: y,
      boards: C,
      frame: F,
      fit: M,
      destroy() {
        O?.disconnect();
        for (const p of C)
          try {
            p.destroy();
          } catch {
          }
        try {
          y.destroy?.();
        } catch {
        }
        i.replaceChildren(), delete i.dataset.stillDrawn;
      }
    };
  }
  return { loadBoardKit: r, drawBoard: c, drawSlateBoards: f, renderStill: a };
}
export {
  D as KIT_KINDS,
  Y as componentSlate,
  Q as createStillRenderer,
  $ as drawnBox,
  q as fitViewbox,
  V as holdsBoards,
  T as lanesPerRow,
  H as notesBox,
  B as slateBoards,
  Z as stillSlices,
  j as workshopCardLook,
  P as workshopNoteStyle,
  W as workshopOrigin,
  N as workshopStyle,
  G as yieldToPage
};
