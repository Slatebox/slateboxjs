const D = ["launch-plan", "hiring-plan", "pipeline", "budget", "nest", "grid", "axis"], k = {
  fontFamily: "Manrope",
  fontSize: 18,
  laneFontSize: 20,
  captionFontSize: 14,
  textColor: "#1d2b2a",
  borderColor: "#c5ccc4",
  borderWidth: 1,
  cornerRadius: 10
}, z = 244, b = (t) => Number.isFinite(t);
function I(t, i) {
  const o = i?.lanes?.length ?? 0;
  if (!o || i.lanes[0].station) return;
  if (t < 600) return 1;
  const a = Math.floor(t / (z * 0.7));
  return a >= o ? void 0 : Math.max(2, a);
}
function T(t, i) {
  const o = t?.workshopOrigin;
  if (b(o?.x) && b(o?.y)) return { x: o.x, y: o.y };
  const a = (i ?? []).filter((d) => b(d?.options?.xPos) && b(d?.options?.yPos));
  if (!a.length) return { x: 40, y: 40 };
  const n = Math.max(...a.map(({ options: d }) => d.xPos + (Number(d.width) || 0))), e = Math.min(...a.map(({ options: d }) => d.yPos));
  return { x: Math.round(n + 80), y: Math.round(e) };
}
function _(t) {
  if (typeof t == "number") return t;
  const i = /^([\d.]+)\s*(pt|px)?$/.exec(String(t ?? "").trim());
  if (i)
    return Math.round(Number(i[1]) * (i[2] === "pt" ? 4 / 3 : 1));
}
function W(t, i, o = k, { plainCards: a = !1 } = {}) {
  const n = (t ?? []).map((s) => s?.options ?? {}).find((s) => String(s.text ?? "").trim() && !s.isComment && !s.image);
  if (!n) {
    const s = i.DEFAULT_CARD_LOOK;
    if (s && !a) return { ...s, fontFamily: o.fontFamily, fontSize: o.fontSize };
    const r = i.DEFAULT_NOTE_STYLE;
    return {
      backgroundColor: r.backgroundColor,
      textColor: r.fontColor,
      fontFamily: r.fontFamily,
      fontSize: o.fontSize,
      borderColor: r.borderColor,
      borderWidth: r.borderWidth,
      cornerRadius: 0
    };
  }
  const e = [n.vectorPath, n.shape, n.shapeHint].some((s) => /rounded/i.test(String(s ?? ""))), d = i.workshopCardLookOf({
    backgroundColor: n.backgroundColor,
    textColor: n.fontColor ?? n.foregroundColor,
    fontFamily: n.fontFamily,
    fontSize: _(n.fontSize),
    borderColor: n.borderColor,
    borderWidth: n.borderWidth
  }), h = L.includes(n.filters?.vect) ? n.filters.vect : void 0;
  return d || e ? { ...d, cornerRadius: e ? o.cornerRadius : 0, ...h && !a && { effect: h } } : void 0;
}
const L = ["postItNote", "dropShadow"];
function O(t, i, o = k, { plainCards: a = !1 } = {}) {
  const n = W(t, i, o, { plainCards: a });
  return { ...o, ...n && { card: n }, ...a && { plainCards: !0 } };
}
const j = /^[a-z0-9]{1,12}$/, N = (t) => t?.model?.kind === "workshop" && !!t.model.workshop, R = (t) => Number(/^b(\d+)$/.exec(t)?.[1] ?? 1 / 0);
function B(t) {
  const i = [];
  N(t?.creative) && i.push({ id: "main", workshop: t.creative.model.workshop, origin: T(t.options, t.nodes) });
  const o = t?.boards && typeof t.boards == "object" && !Array.isArray(t.boards) ? t.boards : {}, a = Object.entries(o).filter(([n, e]) => j.test(n) && n !== "main" && N(e)).sort(([n], [e]) => R(n) - R(e) || (n < e ? -1 : n > e ? 1 : 0));
  for (const [n, e] of a)
    i.push({ id: n, workshop: e.model.workshop, origin: b(e.origin?.x) && b(e.origin?.y) ? { x: e.origin.x, y: e.origin.y } : null });
  return i;
}
const q = (t) => B(t).length > 0;
function G(t, i) {
  return { options: { name: i ?? t?.title ?? "Board", workshopOrigin: { x: 40, y: 40 } }, nodes: [], creative: { model: { kind: "workshop", workshop: t } } };
}
function K(t) {
  const i = (t ?? []).map((o) => o?.options ?? {}).filter((o) => b(o.xPos) && b(o.yPos) && o.opacity !== 0 && Number(o.width) > 0 && Number(o.height) > 0).map((o) => ({ x: o.xPos, y: o.yPos, width: Number(o.width), height: Number(o.height) }));
  return E(i);
}
function E(t) {
  if (!t.length) return null;
  const i = Math.min(...t.map((e) => e.x)), o = Math.min(...t.map((e) => e.y)), a = Math.max(...t.map((e) => e.x + e.width)), n = Math.max(...t.map((e) => e.y + e.height));
  return { x: i, y: o, width: a - i, height: n - o };
}
const H = "defs, marker, clipPath, clippath, mask, pattern, symbol, linearGradient, radialGradient, filter";
function U(t) {
  const i = t.querySelector("svg"), o = i?.getScreenCTM?.()?.inverse?.();
  if (!o || typeof DOMPoint > "u") return null;
  let a = 1 / 0, n = 1 / 0, e = -1 / 0, d = -1 / 0;
  for (const h of i.querySelectorAll("rect, text, path, image, circle, ellipse, line, polygon, polyline, foreignObject")) {
    if (h.closest(H)) continue;
    let s, r;
    try {
      s = h.getBBox(), r = h.getScreenCTM();
    } catch {
      continue;
    }
    if (!r || !s.width && !s.height || h.closest('[display="none"], [visibility="hidden"]')) continue;
    const c = o.multiply(r);
    for (const [u, f] of [[s.x, s.y], [s.x + s.width, s.y], [s.x, s.y + s.height], [s.x + s.width, s.y + s.height]]) {
      const l = new DOMPoint(u, f).matrixTransform(c);
      a = Math.min(a, l.x), n = Math.min(n, l.y), e = Math.max(e, l.x), d = Math.max(d, l.y);
    }
  }
  return Number.isFinite(a) && e > a && d > n ? { x: a, y: n, width: e - a, height: d - n } : null;
}
function $(t, i, o, a = 24) {
  const n = t.width + a * 2, e = t.height + a * 2, d = Math.min(i / n, o / e), h = i / d, s = o / d;
  return { x: t.x - a + (n - h) / 2, y: t.y - a + (e - s) / 2, width: h, height: s };
}
function Z(t) {
  let i = null;
  const o = () => i ?? (i = t.model()), a = { ...k, ...t.noteStyle };
  function n(r) {
    const c = r.boardChromeStyles;
    if (!c || typeof document > "u" || document.getElementById("sb-board-chrome")) return;
    const u = document.createElement("style");
    u.id = "sb-board-chrome", u.textContent = c, document.head.appendChild(u);
  }
  async function e(r) {
    const c = D.includes(r?.kind), u = await o(), [f] = await Promise.all([
      c ? t.boards() : null,
      r?.kind === "nest" ? t.nest() : null,
      r?.kind === "grid" ? t.grid ? t.grid() : Promise.reject(new Error("Pass a grid loader (slateboxjs/boards/grid) to draw a grid sheet.")) : null,
      r?.kind === "axis" ? t.axis ? t.axis() : Promise.reject(new Error("Pass an axis loader (slateboxjs/boards/axis) to draw a timeline, an estimate or a spectrum.")) : null,
      // A kit board's legend is its rulebook's sentences (boardChrome kitLegend), so a kit board needs it too. A ranking,
      // a released truth or a class spread is read by the code that loads with the rulebook (workshops/learnModel.ts),
      // with or without rules.
      (r?.behaviour || r?.rank || r?.truth || r?.tally?.as === "distribution" || c) && !u.rulebookLoaded() ? t.behaviour() : null
    ]);
    return f ? { kit: f.kitFor(r.kind), layoutFor: (l) => f.boardLayoutFor(l) } : { kit: void 0, layoutFor: (l) => ({ lanesPerRow: I(l, r) }) };
  }
  async function d(r, c, { how: u = "still", origin: f, scope: l, width: w = 1440, style: y } = {}) {
    const m = await o();
    n(m);
    const { kit: x, layoutFor: p } = await e(c);
    return m.attachWorkshop(r, c, {
      readOnly: !0,
      origin: f,
      layout: p(w),
      style: y ?? O(r.freeNodes?.() ?? [], m, a),
      // A draft wears its dashed frame; a still's chrome scales with the board, as an export's does.
      ...u === "draft" ? { draft: !0 } : { still: !0 },
      ...(l || u === "draft") && { scope: l ?? "pv" },
      ...x ? { kit: x } : {}
    });
  }
  async function h(r, c, { width: u = 1440, plainCards: f = !1 } = {}) {
    const l = Array.isArray(c?.nodes) ? c.nodes : [], w = O(l, await o(), a, { plainCards: f }), y = [];
    for (const m of B(c)) {
      if (!m.origin) continue;
      const x = m.id === "main";
      try {
        const p = await d(r, m.workshop, { how: "still", origin: m.origin, scope: x ? void 0 : m.id, width: u, style: w });
        await p.whenDrawn?.(), y.push(p);
      } catch (p) {
        console.warn("A board on this slate could not be drawn on its picture.", p);
      }
    }
    return y;
  }
  async function s(r, c, { frame: u, width: f = 1440, plainCards: l = !1 } = {}) {
    if (!t.Slate) throw new Error("renderStill needs the canvas: pass a Slate loader to createStillRenderer.");
    const w = await t.Slate(), y = new w(r, {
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
    const v = await h(y, c, { width: f, plainCards: l }), A = E([K(c?.nodes), ...v.map((g) => g.frame ?? g.bounds)].filter(Boolean)), M = u ?? U(r) ?? A ?? { x: 0, y: 0, width: 800, height: 450 }, C = () => {
      const g = r.clientWidth, F = r.clientHeight;
      if (!g || !F) return;
      const S = $(M, g, F);
      y.canvas?.viewbox?.(S.x, S.y, S.width, S.height);
    };
    C();
    const P = typeof ResizeObserver > "u" ? null : new ResizeObserver(C);
    return P?.observe(r), r.dataset.stillDrawn = "true", {
      slate: y,
      boards: v,
      frame: M,
      fit: C,
      destroy() {
        P?.disconnect();
        for (const g of v)
          try {
            g.destroy();
          } catch {
          }
        try {
          y.destroy?.();
        } catch {
        }
        r.replaceChildren(), delete r.dataset.stillDrawn;
      }
    };
  }
  return { loadBoardKit: e, drawBoard: d, drawSlateBoards: h, renderStill: s };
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
  k as workshopNoteStyle,
  T as workshopOrigin,
  O as workshopStyle
};
