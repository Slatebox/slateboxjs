const z = ["launch-plan", "hiring-plan", "pipeline", "budget", "nest", "grid"], C = {
  fontFamily: "Manrope",
  fontSize: 18,
  laneFontSize: 20,
  captionFontSize: 14,
  textColor: "#1d2b2a",
  borderColor: "#c5ccc4",
  borderWidth: 1,
  cornerRadius: 10
}, D = 244, w = (t) => Number.isFinite(t);
function E(t, r) {
  const o = r?.lanes?.length ?? 0;
  if (!o || r.lanes[0].station) return;
  if (t < 600) return 1;
  const n = Math.floor(t / (D * 0.7));
  return n >= o ? void 0 : Math.max(2, n);
}
function I(t, r) {
  const o = t?.workshopOrigin;
  if (w(o?.x) && w(o?.y)) return { x: o.x, y: o.y };
  const n = (r ?? []).filter((i) => w(i?.options?.xPos) && w(i?.options?.yPos));
  if (!n.length) return { x: 40, y: 40 };
  const a = Math.max(...n.map(({ options: i }) => i.xPos + (Number(i.width) || 0))), e = Math.min(...n.map(({ options: i }) => i.yPos));
  return { x: Math.round(a + 80), y: Math.round(e) };
}
function L(t) {
  if (typeof t == "number") return t;
  const r = /^([\d.]+)\s*(pt|px)?$/.exec(String(t ?? "").trim());
  if (r)
    return Math.round(Number(r[1]) * (r[2] === "pt" ? 4 / 3 : 1));
}
function T(t, r, o = C) {
  const n = (t ?? []).map((i) => i?.options ?? {}).find((i) => String(i.text ?? "").trim() && !i.isComment && !i.image);
  if (!n) {
    const i = r.DEFAULT_CARD_LOOK;
    if (i) return { ...i, fontFamily: o.fontFamily, fontSize: o.fontSize };
    const l = r.DEFAULT_NOTE_STYLE;
    return {
      backgroundColor: l.backgroundColor,
      textColor: l.fontColor,
      fontFamily: l.fontFamily,
      fontSize: o.fontSize,
      borderColor: l.borderColor,
      borderWidth: l.borderWidth,
      cornerRadius: 0
    };
  }
  const a = [n.vectorPath, n.shape, n.shapeHint].some((i) => /rounded/i.test(String(i ?? ""))), e = r.workshopCardLookOf({
    backgroundColor: n.backgroundColor,
    textColor: n.fontColor ?? n.foregroundColor,
    fontFamily: n.fontFamily,
    fontSize: L(n.fontSize),
    borderColor: n.borderColor,
    borderWidth: n.borderWidth
  });
  return e || a ? { ...e, cornerRadius: a ? o.cornerRadius : 0 } : void 0;
}
function F(t, r, o = C) {
  const n = T(t, r, o);
  return n ? { ...o, card: n } : o;
}
const W = /^[a-z0-9]{1,12}$/, O = (t) => t?.model?.kind === "workshop" && !!t.model.workshop, B = (t) => Number(/^b(\d+)$/.exec(t)?.[1] ?? 1 / 0);
function R(t) {
  const r = [];
  O(t?.creative) && r.push({ id: "main", workshop: t.creative.model.workshop, origin: I(t.options, t.nodes) });
  const o = t?.boards && typeof t.boards == "object" && !Array.isArray(t.boards) ? t.boards : {}, n = Object.entries(o).filter(([a, e]) => W.test(a) && a !== "main" && O(e)).sort(([a], [e]) => B(a) - B(e) || (a < e ? -1 : a > e ? 1 : 0));
  for (const [a, e] of n)
    r.push({ id: a, workshop: e.model.workshop, origin: w(e.origin?.x) && w(e.origin?.y) ? { x: e.origin.x, y: e.origin.y } : null });
  return r;
}
const U = (t) => R(t).length > 0;
function $(t, r) {
  return { options: { name: r ?? t?.title ?? "Board", workshopOrigin: { x: 40, y: 40 } }, nodes: [], creative: { model: { kind: "workshop", workshop: t } } };
}
function _(t) {
  const r = (t ?? []).map((o) => o?.options ?? {}).filter((o) => w(o.xPos) && w(o.yPos)).map((o) => ({ x: o.xPos, y: o.yPos, width: Number(o.width) || 0, height: Number(o.height) || 0 }));
  return N(r);
}
function N(t) {
  if (!t.length) return null;
  const r = Math.min(...t.map((e) => e.x)), o = Math.min(...t.map((e) => e.y)), n = Math.max(...t.map((e) => e.x + e.width)), a = Math.max(...t.map((e) => e.y + e.height));
  return { x: r, y: o, width: n - r, height: a - o };
}
function j(t) {
  const r = t.querySelector("svg"), o = r?.getScreenCTM?.()?.inverse?.();
  if (!o || typeof DOMPoint > "u") return null;
  let n = 1 / 0, a = 1 / 0, e = -1 / 0, i = -1 / 0;
  for (const l of r.querySelectorAll("rect, text, path, image, circle, ellipse, line, polygon, polyline, foreignObject")) {
    let c, s;
    try {
      c = l.getBBox(), s = l.getScreenCTM();
    } catch {
      continue;
    }
    if (!s || !c.width && !c.height || l.closest('[display="none"], [visibility="hidden"]')) continue;
    const d = o.multiply(s);
    for (const [u, f] of [[c.x, c.y], [c.x + c.width, c.y], [c.x, c.y + c.height], [c.x + c.width, c.y + c.height]]) {
      const h = new DOMPoint(u, f).matrixTransform(d);
      n = Math.min(n, h.x), a = Math.min(a, h.y), e = Math.max(e, h.x), i = Math.max(i, h.y);
    }
  }
  return Number.isFinite(n) && e > n && i > a ? { x: n, y: a, width: e - n, height: i - a } : null;
}
function K(t, r, o, n = 24) {
  const a = t.width + n * 2, e = t.height + n * 2, i = Math.min(r / a, o / e), l = r / i, c = o / i;
  return { x: t.x - n + (a - l) / 2, y: t.y - n + (e - c) / 2, width: l, height: c };
}
function q(t) {
  let r = null;
  const o = () => r ?? (r = t.model()), n = { ...C, ...t.noteStyle };
  function a(s) {
    const d = s.boardChromeStyles;
    if (!d || typeof document > "u" || document.getElementById("sb-board-chrome")) return;
    const u = document.createElement("style");
    u.id = "sb-board-chrome", u.textContent = d, document.head.appendChild(u);
  }
  async function e(s) {
    const d = z.includes(s?.kind), u = await o(), [f] = await Promise.all([
      d ? t.boards() : null,
      s?.kind === "nest" ? t.nest() : null,
      s?.kind === "grid" ? t.grid ? t.grid() : Promise.reject(new Error("Pass a grid loader (slateboxjs/boards/grid) to draw a grid sheet.")) : null,
      // A kit board's legend is its rulebook's sentences (boardChrome kitLegend), so a kit board needs it too.
      (s?.behaviour || d) && !u.rulebookLoaded() ? t.behaviour() : null
    ]);
    return f ? { kit: f.kitFor(s.kind), layoutFor: (h) => f.boardLayoutFor(h) } : { kit: void 0, layoutFor: (h) => ({ lanesPerRow: E(h, s) }) };
  }
  async function i(s, d, { how: u = "still", origin: f, scope: h, width: y = 1440, style: p } = {}) {
    const b = await o();
    a(b);
    const { kit: m, layoutFor: x } = await e(d);
    return b.attachWorkshop(s, d, {
      readOnly: !0,
      origin: f,
      layout: x(y),
      style: p ?? F(s.freeNodes?.() ?? [], b, n),
      // A draft wears its dashed frame; a still's chrome scales with the board, as an export's does.
      ...u === "draft" ? { draft: !0 } : { still: !0 },
      ...(h || u === "draft") && { scope: h ?? "pv" },
      ...m ? { kit: m } : {}
    });
  }
  async function l(s, d, { width: u = 1440 } = {}) {
    const f = Array.isArray(d?.nodes) ? d.nodes : [], h = F(f, await o(), n), y = [];
    for (const p of R(d)) {
      if (!p.origin) continue;
      const b = p.id === "main";
      try {
        const m = await i(s, p.workshop, { how: "still", origin: p.origin, scope: b ? void 0 : p.id, width: u, style: h });
        await m.whenDrawn?.(), y.push(m);
      } catch (m) {
        console.warn("A board on this slate could not be drawn on its picture.", m);
      }
    }
    return y;
  }
  async function c(s, d, { frame: u, width: f = 1440 } = {}) {
    if (!t.Slate) throw new Error("renderStill needs the canvas: pass a Slate loader to createStillRenderer.");
    const h = await t.Slate(), y = new h(s, {
      name: d?.options?.name,
      enabled: !1,
      showMultiSelect: !1,
      showUndoRedo: !1,
      showZoom: !1,
      showbirdsEye: !1,
      viewPort: { showCoordinates: !1, allowDrag: !1 },
      panZoom: { enabled: !1 },
      events: { isReadOnly: () => !0 }
    }), { creative: p, boards: b, ...m } = d ?? {};
    await y.loadJSON({ ...m, nodes: Array.isArray(d?.nodes) ? d.nodes : [] }, !1, !0);
    const x = await l(y, d, { width: f }), A = N([_(d?.nodes), ...x.map((g) => g.frame ?? g.bounds)].filter(Boolean)), k = u ?? j(s) ?? A ?? { x: 0, y: 0, width: 800, height: 450 }, v = () => {
      const g = s.clientWidth, P = s.clientHeight;
      if (!g || !P) return;
      const S = K(k, g, P);
      y.canvas?.viewbox?.(S.x, S.y, S.width, S.height);
    };
    v();
    const M = typeof ResizeObserver > "u" ? null : new ResizeObserver(v);
    return M?.observe(s), s.dataset.stillDrawn = "true", {
      slate: y,
      boards: x,
      frame: k,
      fit: v,
      destroy() {
        M?.disconnect();
        for (const g of x)
          try {
            g.destroy();
          } catch {
          }
        try {
          y.destroy?.();
        } catch {
        }
        s.replaceChildren(), delete s.dataset.stillDrawn;
      }
    };
  }
  return { loadBoardKit: e, drawBoard: i, drawSlateBoards: l, renderStill: c };
}
export {
  z as KIT_KINDS,
  $ as componentSlate,
  q as createStillRenderer,
  j as drawnBox,
  K as fitViewbox,
  U as holdsBoards,
  E as lanesPerRow,
  _ as notesBox,
  R as slateBoards,
  T as workshopCardLook,
  C as workshopNoteStyle,
  I as workshopOrigin,
  F as workshopStyle
};
