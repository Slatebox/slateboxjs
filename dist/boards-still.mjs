const E = ["launch-plan", "hiring-plan", "pipeline", "budget", "nest", "grid"], k = {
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
function L(t) {
  if (typeof t == "number") return t;
  const r = /^([\d.]+)\s*(pt|px)?$/.exec(String(t ?? "").trim());
  if (r)
    return Math.round(Number(r[1]) * (r[2] === "pt" ? 4 / 3 : 1));
}
function W(t, r, o = k, { plainCards: a = !1 } = {}) {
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
    fontSize: L(n.fontSize),
    borderColor: n.borderColor,
    borderWidth: n.borderWidth
  }), h = _.includes(n.filters?.vect) ? n.filters.vect : void 0;
  return d || e ? { ...d, cornerRadius: e ? o.cornerRadius : 0, ...h && !a && { effect: h } } : void 0;
}
const _ = ["postItNote", "dropShadow"];
function O(t, r, o = k, { plainCards: a = !1 } = {}) {
  const n = W(t, r, o, { plainCards: a });
  return { ...o, ...n && { card: n }, ...a && { plainCards: !0 } };
}
const j = /^[a-z0-9]{1,12}$/, B = (t) => t?.model?.kind === "workshop" && !!t.model.workshop, R = (t) => Number(/^b(\d+)$/.exec(t)?.[1] ?? 1 / 0);
function N(t) {
  const r = [];
  B(t?.creative) && r.push({ id: "main", workshop: t.creative.model.workshop, origin: T(t.options, t.nodes) });
  const o = t?.boards && typeof t.boards == "object" && !Array.isArray(t.boards) ? t.boards : {}, a = Object.entries(o).filter(([n, e]) => j.test(n) && n !== "main" && B(e)).sort(([n], [e]) => R(n) - R(e) || (n < e ? -1 : n > e ? 1 : 0));
  for (const [n, e] of a)
    r.push({ id: n, workshop: e.model.workshop, origin: w(e.origin?.x) && w(e.origin?.y) ? { x: e.origin.x, y: e.origin.y } : null });
  return r;
}
const q = (t) => N(t).length > 0;
function H(t, r) {
  return { options: { name: r ?? t?.title ?? "Board", workshopOrigin: { x: 40, y: 40 } }, nodes: [], creative: { model: { kind: "workshop", workshop: t } } };
}
function K(t) {
  const r = (t ?? []).map((o) => o?.options ?? {}).filter((o) => w(o.xPos) && w(o.yPos)).map((o) => ({ x: o.xPos, y: o.yPos, width: Number(o.width) || 0, height: Number(o.height) || 0 }));
  return A(r);
}
function A(t) {
  if (!t.length) return null;
  const r = Math.min(...t.map((e) => e.x)), o = Math.min(...t.map((e) => e.y)), a = Math.max(...t.map((e) => e.x + e.width)), n = Math.max(...t.map((e) => e.y + e.height));
  return { x: r, y: o, width: a - r, height: n - o };
}
function U(t) {
  const r = t.querySelector("svg"), o = r?.getScreenCTM?.()?.inverse?.();
  if (!o || typeof DOMPoint > "u") return null;
  let a = 1 / 0, n = 1 / 0, e = -1 / 0, d = -1 / 0;
  for (const h of r.querySelectorAll("rect, text, path, image, circle, ellipse, line, polygon, polyline, foreignObject")) {
    let s, i;
    try {
      s = h.getBBox(), i = h.getScreenCTM();
    } catch {
      continue;
    }
    if (!i || !s.width && !s.height || h.closest('[display="none"], [visibility="hidden"]')) continue;
    const c = o.multiply(i);
    for (const [u, f] of [[s.x, s.y], [s.x + s.width, s.y], [s.x, s.y + s.height], [s.x + s.width, s.y + s.height]]) {
      const l = new DOMPoint(u, f).matrixTransform(c);
      a = Math.min(a, l.x), n = Math.min(n, l.y), e = Math.max(e, l.x), d = Math.max(d, l.y);
    }
  }
  return Number.isFinite(a) && e > a && d > n ? { x: a, y: n, width: e - a, height: d - n } : null;
}
function $(t, r, o, a = 24) {
  const n = t.width + a * 2, e = t.height + a * 2, d = Math.min(r / n, o / e), h = r / d, s = o / d;
  return { x: t.x - a + (n - h) / 2, y: t.y - a + (e - s) / 2, width: h, height: s };
}
function Z(t) {
  let r = null;
  const o = () => r ?? (r = t.model()), a = { ...k, ...t.noteStyle };
  function n(i) {
    const c = i.boardChromeStyles;
    if (!c || typeof document > "u" || document.getElementById("sb-board-chrome")) return;
    const u = document.createElement("style");
    u.id = "sb-board-chrome", u.textContent = c, document.head.appendChild(u);
  }
  async function e(i) {
    const c = E.includes(i?.kind), u = await o(), [f] = await Promise.all([
      c ? t.boards() : null,
      i?.kind === "nest" ? t.nest() : null,
      i?.kind === "grid" ? t.grid ? t.grid() : Promise.reject(new Error("Pass a grid loader (slateboxjs/boards/grid) to draw a grid sheet.")) : null,
      // A kit board's legend is its rulebook's sentences (boardChrome kitLegend), so a kit board needs it too.
      (i?.behaviour || c) && !u.rulebookLoaded() ? t.behaviour() : null
    ]);
    return f ? { kit: f.kitFor(i.kind), layoutFor: (l) => f.boardLayoutFor(l) } : { kit: void 0, layoutFor: (l) => ({ lanesPerRow: I(l, i) }) };
  }
  async function d(i, c, { how: u = "still", origin: f, scope: l, width: b = 1440, style: y } = {}) {
    const p = await o();
    n(p);
    const { kit: x, layoutFor: m } = await e(c);
    return p.attachWorkshop(i, c, {
      readOnly: !0,
      origin: f,
      layout: m(b),
      style: y ?? O(i.freeNodes?.() ?? [], p, a),
      // A draft wears its dashed frame; a still's chrome scales with the board, as an export's does.
      ...u === "draft" ? { draft: !0 } : { still: !0 },
      ...(l || u === "draft") && { scope: l ?? "pv" },
      ...x ? { kit: x } : {}
    });
  }
  async function h(i, c, { width: u = 1440, plainCards: f = !1 } = {}) {
    const l = Array.isArray(c?.nodes) ? c.nodes : [], b = O(l, await o(), a, { plainCards: f }), y = [];
    for (const p of N(c)) {
      if (!p.origin) continue;
      const x = p.id === "main";
      try {
        const m = await d(i, p.workshop, { how: "still", origin: p.origin, scope: x ? void 0 : p.id, width: u, style: b });
        await m.whenDrawn?.(), y.push(m);
      } catch (m) {
        console.warn("A board on this slate could not be drawn on its picture.", m);
      }
    }
    return y;
  }
  async function s(i, c, { frame: u, width: f = 1440, plainCards: l = !1 } = {}) {
    if (!t.Slate) throw new Error("renderStill needs the canvas: pass a Slate loader to createStillRenderer.");
    const b = await t.Slate(), y = new b(i, {
      name: c?.options?.name,
      enabled: !1,
      showMultiSelect: !1,
      showUndoRedo: !1,
      showZoom: !1,
      showbirdsEye: !1,
      viewPort: { showCoordinates: !1, allowDrag: !1 },
      panZoom: { enabled: !1 },
      events: { isReadOnly: () => !0 }
    }), { creative: p, boards: x, ...m } = c ?? {};
    await y.loadJSON({ ...m, nodes: Array.isArray(c?.nodes) ? c.nodes : [] }, !1, !0);
    const v = await h(y, c, { width: f, plainCards: l }), D = A([K(c?.nodes), ...v.map((g) => g.frame ?? g.bounds)].filter(Boolean)), M = u ?? U(i) ?? D ?? { x: 0, y: 0, width: 800, height: 450 }, C = () => {
      const g = i.clientWidth, P = i.clientHeight;
      if (!g || !P) return;
      const S = $(M, g, P);
      y.canvas?.viewbox?.(S.x, S.y, S.width, S.height);
    };
    C();
    const F = typeof ResizeObserver > "u" ? null : new ResizeObserver(C);
    return F?.observe(i), i.dataset.stillDrawn = "true", {
      slate: y,
      boards: v,
      frame: M,
      fit: C,
      destroy() {
        F?.disconnect();
        for (const g of v)
          try {
            g.destroy();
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
  return { loadBoardKit: e, drawBoard: d, drawSlateBoards: h, renderStill: s };
}
export {
  E as KIT_KINDS,
  H as componentSlate,
  Z as createStillRenderer,
  U as drawnBox,
  $ as fitViewbox,
  q as holdsBoards,
  I as lanesPerRow,
  K as notesBox,
  N as slateBoards,
  W as workshopCardLook,
  k as workshopNoteStyle,
  T as workshopOrigin,
  O as workshopStyle
};
