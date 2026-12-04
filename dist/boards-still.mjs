const D = ["launch-plan", "hiring-plan", "pipeline", "budget", "nest", "grid", "axis"], C = {
  fontFamily: "Manrope",
  fontSize: 18,
  laneFontSize: 20,
  captionFontSize: 14,
  textColor: "#1d2b2a",
  borderColor: "#c5ccc4",
  borderWidth: 1,
  cornerRadius: 10
}, z = 244, w = (t) => Number.isFinite(t);
function I(t, r) {
  const o = r?.lanes?.length ?? 0;
  if (!o || r.lanes[0].station) return;
  if (t < 600) return 1;
  const a = Math.floor(t / (z * 0.7));
  return a >= o ? void 0 : Math.max(2, a);
}
function T(t, r) {
  const o = t?.workshopOrigin;
  if (w(o?.x) && w(o?.y)) return { x: o.x, y: o.y };
  const a = (r ?? []).filter((d) => w(d?.options?.xPos) && w(d?.options?.yPos));
  if (!a.length) return { x: 40, y: 40 };
  const n = Math.max(...a.map(({ options: d }) => d.xPos + (Number(d.width) || 0))), e = Math.min(...a.map(({ options: d }) => d.yPos));
  return { x: Math.round(n + 80), y: Math.round(e) };
}
function _(t) {
  if (typeof t == "number") return t;
  const r = /^([\d.]+)\s*(pt|px)?$/.exec(String(t ?? "").trim());
  if (r)
    return Math.round(Number(r[1]) * (r[2] === "pt" ? 4 / 3 : 1));
}
function W(t, r, o = C, { plainCards: a = !1 } = {}) {
  const n = (t ?? []).map((s) => s?.options ?? {}).find((s) => String(s.text ?? "").trim() && !s.isComment && !s.image);
  if (!n) {
    const s = r.DEFAULT_CARD_LOOK;
    if (s && !a) return { ...s, fontFamily: o.fontFamily, fontSize: o.fontSize };
    const i = r.DEFAULT_NOTE_STYLE;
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
  const e = [n.vectorPath, n.shape, n.shapeHint].some((s) => /rounded/i.test(String(s ?? ""))), d = r.workshopCardLookOf({
    backgroundColor: n.backgroundColor,
    textColor: n.fontColor ?? n.foregroundColor,
    fontFamily: n.fontFamily,
    fontSize: _(n.fontSize),
    borderColor: n.borderColor,
    borderWidth: n.borderWidth
  }), u = L.includes(n.filters?.vect) ? n.filters.vect : void 0;
  return d || e ? { ...d, cornerRadius: e ? o.cornerRadius : 0, ...u && !a && { effect: u } } : void 0;
}
const L = ["postItNote", "dropShadow"];
function O(t, r, o = C, { plainCards: a = !1 } = {}) {
  const n = W(t, r, o, { plainCards: a });
  return { ...o, ...n && { card: n }, ...a && { plainCards: !0 } };
}
const j = /^[a-z0-9]{1,12}$/, N = (t) => t?.model?.kind === "workshop" && !!t.model.workshop, R = (t) => Number(/^b(\d+)$/.exec(t)?.[1] ?? 1 / 0);
function B(t) {
  const r = [];
  N(t?.creative) && r.push({ id: "main", workshop: t.creative.model.workshop, origin: T(t.options, t.nodes) });
  const o = t?.boards && typeof t.boards == "object" && !Array.isArray(t.boards) ? t.boards : {}, a = Object.entries(o).filter(([n, e]) => j.test(n) && n !== "main" && N(e)).sort(([n], [e]) => R(n) - R(e) || (n < e ? -1 : n > e ? 1 : 0));
  for (const [n, e] of a)
    r.push({ id: n, workshop: e.model.workshop, origin: w(e.origin?.x) && w(e.origin?.y) ? { x: e.origin.x, y: e.origin.y } : null });
  return r;
}
const q = (t) => B(t).length > 0;
function G(t, r) {
  return { options: { name: r ?? t?.title ?? "Board", workshopOrigin: { x: 40, y: 40 } }, nodes: [], creative: { model: { kind: "workshop", workshop: t } } };
}
function K(t) {
  const r = (t ?? []).map((o) => o?.options ?? {}).filter((o) => w(o.xPos) && w(o.yPos) && o.opacity !== 0 && Number(o.width) > 0 && Number(o.height) > 0).map((o) => ({ x: o.xPos, y: o.yPos, width: Number(o.width), height: Number(o.height) }));
  return E(r);
}
function E(t) {
  if (!t.length) return null;
  const r = Math.min(...t.map((e) => e.x)), o = Math.min(...t.map((e) => e.y)), a = Math.max(...t.map((e) => e.x + e.width)), n = Math.max(...t.map((e) => e.y + e.height));
  return { x: r, y: o, width: a - r, height: n - o };
}
const H = "defs, marker, clipPath, clippath, mask, pattern, symbol, linearGradient, radialGradient, filter";
function U(t) {
  const r = t.querySelector("svg"), o = r?.getScreenCTM?.()?.inverse?.();
  if (!o || typeof DOMPoint > "u") return null;
  let a = 1 / 0, n = 1 / 0, e = -1 / 0, d = -1 / 0;
  for (const u of r.querySelectorAll("rect, text, path, image, circle, ellipse, line, polygon, polyline, foreignObject")) {
    if (u.closest(H)) continue;
    let s, i;
    try {
      s = u.getBBox(), i = u.getScreenCTM();
    } catch {
      continue;
    }
    if (!i || !s.width && !s.height || u.closest('[display="none"], [visibility="hidden"]')) continue;
    const c = o.multiply(i);
    for (const [h, f] of [[s.x, s.y], [s.x + s.width, s.y], [s.x, s.y + s.height], [s.x + s.width, s.y + s.height]]) {
      const l = new DOMPoint(h, f).matrixTransform(c);
      a = Math.min(a, l.x), n = Math.min(n, l.y), e = Math.max(e, l.x), d = Math.max(d, l.y);
    }
  }
  return Number.isFinite(a) && e > a && d > n ? { x: a, y: n, width: e - a, height: d - n } : null;
}
function $(t, r, o, a = 24) {
  const n = t.width + a * 2, e = t.height + a * 2, d = Math.min(r / n, o / e), u = r / d, s = o / d;
  return { x: t.x - a + (n - u) / 2, y: t.y - a + (e - s) / 2, width: u, height: s };
}
function Z(t) {
  let r = null;
  const o = () => r ?? (r = t.model()), a = { ...C, ...t.noteStyle };
  function n(i) {
    const c = i.boardChromeStyles;
    if (!c || typeof document > "u" || document.getElementById("sb-board-chrome")) return;
    const h = document.createElement("style");
    h.id = "sb-board-chrome", h.textContent = c, document.head.appendChild(h);
  }
  async function e(i) {
    const c = D.includes(i?.kind), h = await o(), [f] = await Promise.all([
      c ? t.boards() : null,
      i?.kind === "nest" ? t.nest() : null,
      i?.kind === "grid" ? t.grid ? t.grid() : Promise.reject(new Error("Pass a grid loader (slateboxjs/boards/grid) to draw a grid sheet.")) : null,
      i?.kind === "axis" ? t.axis ? t.axis() : Promise.reject(new Error("Pass an axis loader (slateboxjs/boards/axis) to draw a timeline, an estimate or a spectrum.")) : null,
      // A kit board's legend is its rulebook's sentences (boardChrome kitLegend), so a kit board needs it too.
      (i?.behaviour || c) && !h.rulebookLoaded() ? t.behaviour() : null
    ]);
    return f ? { kit: f.kitFor(i.kind), layoutFor: (l) => f.boardLayoutFor(l) } : { kit: void 0, layoutFor: (l) => ({ lanesPerRow: I(l, i) }) };
  }
  async function d(i, c, { how: h = "still", origin: f, scope: l, width: g = 1440, style: y } = {}) {
    const m = await o();
    n(m);
    const { kit: x, layoutFor: p } = await e(c);
    return m.attachWorkshop(i, c, {
      readOnly: !0,
      origin: f,
      layout: p(g),
      style: y ?? O(i.freeNodes?.() ?? [], m, a),
      // A draft wears its dashed frame; a still's chrome scales with the board, as an export's does.
      ...h === "draft" ? { draft: !0 } : { still: !0 },
      ...(l || h === "draft") && { scope: l ?? "pv" },
      ...x ? { kit: x } : {}
    });
  }
  async function u(i, c, { width: h = 1440, plainCards: f = !1 } = {}) {
    const l = Array.isArray(c?.nodes) ? c.nodes : [], g = O(l, await o(), a, { plainCards: f }), y = [];
    for (const m of B(c)) {
      if (!m.origin) continue;
      const x = m.id === "main";
      try {
        const p = await d(i, m.workshop, { how: "still", origin: m.origin, scope: x ? void 0 : m.id, width: h, style: g });
        await p.whenDrawn?.(), y.push(p);
      } catch (p) {
        console.warn("A board on this slate could not be drawn on its picture.", p);
      }
    }
    return y;
  }
  async function s(i, c, { frame: h, width: f = 1440, plainCards: l = !1 } = {}) {
    if (!t.Slate) throw new Error("renderStill needs the canvas: pass a Slate loader to createStillRenderer.");
    const g = await t.Slate(), y = new g(i, {
      name: c?.options?.name,
      enabled: !1,
      showMultiSelect: !1,
      showUndoRedo: !1,
      showZoom: !1,
      showbirdsEye: !1,
      viewPort: { showCoordinates: !1, allowDrag: !1 },
      panZoom: { enabled: !1 },
      events: { isReadOnly: () => !0 }
    }), { creative: m, boards: x, ...p } = c ?? {};
    await y.loadJSON({ ...p, nodes: Array.isArray(c?.nodes) ? c.nodes : [] }, !1, !0);
    const v = await u(y, c, { width: f, plainCards: l }), A = E([K(c?.nodes), ...v.map((b) => b.frame ?? b.bounds)].filter(Boolean)), M = h ?? U(i) ?? A ?? { x: 0, y: 0, width: 800, height: 450 }, k = () => {
      const b = i.clientWidth, F = i.clientHeight;
      if (!b || !F) return;
      const S = $(M, b, F);
      y.canvas?.viewbox?.(S.x, S.y, S.width, S.height);
    };
    k();
    const P = typeof ResizeObserver > "u" ? null : new ResizeObserver(k);
    return P?.observe(i), i.dataset.stillDrawn = "true", {
      slate: y,
      boards: v,
      frame: M,
      fit: k,
      destroy() {
        P?.disconnect();
        for (const b of v)
          try {
            b.destroy();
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
  return { loadBoardKit: e, drawBoard: d, drawSlateBoards: u, renderStill: s };
}
export {
  D as KIT_KINDS,
  G as componentSlate,
  Z as createStillRenderer,
  U as drawnBox,
  $ as fitViewbox,
  q as holdsBoards,
  I as lanesPerRow,
  K as notesBox,
  B as slateBoards,
  W as workshopCardLook,
  C as workshopNoteStyle,
  T as workshopOrigin,
  O as workshopStyle
};
