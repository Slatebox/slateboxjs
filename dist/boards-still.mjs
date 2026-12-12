const L = ["launch-plan", "hiring-plan", "pipeline", "budget", "nest", "grid", "axis"], P = {
  fontFamily: "Manrope",
  fontSize: 18,
  laneFontSize: 20,
  captionFontSize: 14,
  textColor: "#1d2b2a",
  borderColor: "#c5ccc4",
  borderWidth: 1,
  cornerRadius: 10
}, T = 244, w = (t) => Number.isFinite(t);
function W(t, n) {
  const o = n?.lanes?.length ?? 0;
  if (!o || n.lanes[0].station) return;
  if (t < 600) return 1;
  const s = Math.floor(t / (T * 0.7));
  return s >= o ? void 0 : Math.max(2, s);
}
function j(t, n) {
  const o = t?.workshopOrigin;
  if (w(o?.x) && w(o?.y)) return { x: o.x, y: o.y };
  const s = (n ?? []).filter((c) => w(c?.options?.xPos) && w(c?.options?.yPos));
  if (!s.length) return { x: 40, y: 40 };
  const e = Math.max(...s.map(({ options: c }) => c.xPos + (Number(c.width) || 0))), r = Math.min(...s.map(({ options: c }) => c.yPos));
  return { x: Math.round(e + 80), y: Math.round(r) };
}
function z(t) {
  if (typeof t == "number") return t;
  const n = /^([\d.]+)\s*(pt|px)?$/.exec(String(t ?? "").trim());
  if (n)
    return Math.round(Number(n[1]) * (n[2] === "pt" ? 4 / 3 : 1));
}
function K(t, n, o = P, { plainCards: s = !1 } = {}) {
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
    fontSize: z(e.fontSize),
    borderColor: e.borderColor,
    borderWidth: e.borderWidth
  }), y = H.includes(e.filters?.vect) ? e.filters.vect : void 0;
  return c || r ? { ...c, cornerRadius: r ? o.cornerRadius : 0, ...y && !s && { effect: y } } : void 0;
}
const H = ["postItNote", "dropShadow"];
function R(t, n, o = P, { plainCards: s = !1 } = {}) {
  const e = K(t, n, o, { plainCards: s });
  return { ...o, ...e && { card: e }, ...s && { plainCards: !0 } };
}
const U = /^[a-z0-9]{1,12}$/, A = (t) => t?.model?.kind === "workshop" && !!t.model.workshop, B = (t) => Number(/^b(\d+)$/.exec(t)?.[1] ?? 1 / 0);
function E(t) {
  const n = [];
  A(t?.creative) && n.push({ id: "main", workshop: t.creative.model.workshop, origin: j(t.options, t.nodes) });
  const o = t?.boards && typeof t.boards == "object" && !Array.isArray(t.boards) ? t.boards : {}, s = Object.entries(o).filter(([e, r]) => U.test(e) && e !== "main" && A(r)).sort(([e], [r]) => B(e) - B(r) || (e < r ? -1 : e > r ? 1 : 0));
  for (const [e, r] of s)
    n.push({ id: e, workshop: r.model.workshop, origin: w(r.origin?.x) && w(r.origin?.y) ? { x: r.origin.x, y: r.origin.y } : null });
  return n;
}
const Q = (t) => E(t).length > 0;
function X(t, n) {
  return { options: { name: n ?? t?.title ?? "Board", workshopOrigin: { x: 40, y: 40 } }, nodes: [], creative: { model: { kind: "workshop", workshop: t } } };
}
function $(t) {
  const n = (t ?? []).map((o) => o?.options ?? {}).filter((o) => w(o.xPos) && w(o.yPos) && o.opacity !== 0 && Number(o.width) > 0 && Number(o.height) > 0).map((o) => ({ x: o.xPos, y: o.yPos, width: Number(o.width), height: Number(o.height) }));
  return _(n);
}
function _(t) {
  if (!t.length) return null;
  const n = Math.min(...t.map((r) => r.x)), o = Math.min(...t.map((r) => r.y)), s = Math.max(...t.map((r) => r.x + r.width)), e = Math.max(...t.map((r) => r.y + r.height));
  return { x: n, y: o, width: s - n, height: e - o };
}
const q = "defs, marker, clipPath, clippath, mask, pattern, symbol, linearGradient, radialGradient, filter";
function G(t) {
  const n = t.querySelector("svg"), o = n?.getScreenCTM?.()?.inverse?.();
  if (!o || typeof DOMPoint > "u") return null;
  let s = 1 / 0, e = 1 / 0, r = -1 / 0, c = -1 / 0;
  for (const y of n.querySelectorAll("rect, text, path, image, circle, ellipse, line, polygon, polyline, foreignObject")) {
    if (y.closest(q)) continue;
    let a, i;
    try {
      a = y.getBBox(), i = y.getScreenCTM();
    } catch {
      continue;
    }
    if (!i || !a.width && !a.height || y.closest('[display="none"], [visibility="hidden"]')) continue;
    const d = o.multiply(i);
    for (const [u, l] of [[a.x, a.y], [a.x + a.width, a.y], [a.x, a.y + a.height], [a.x + a.width, a.y + a.height]]) {
      const h = new DOMPoint(u, l).matrixTransform(d);
      s = Math.min(s, h.x), e = Math.min(e, h.y), r = Math.max(r, h.x), c = Math.max(c, h.y);
    }
  }
  return Number.isFinite(s) && r > s && c > e ? { x: s, y: e, width: r - s, height: c - e } : null;
}
function Z(t, n, o, s = 24) {
  const e = t.width + s * 2, r = t.height + s * 2, c = Math.min(n / e, o / r), y = n / c, a = o / c;
  return { x: t.x - s + (e - y) / 2, y: t.y - s + (r - a) / 2, width: y, height: a };
}
function V() {
  const t = globalThis.scheduler;
  return typeof t?.yield == "function" ? t.yield() : new Promise((n) => setTimeout(n, 0));
}
function Y(t, n) {
  const { creative: o, boards: s, nodes: e, ...r } = t ?? {}, c = Array.isArray(t?.nodes) ? t.nodes : [];
  if (!(n > 0) || c.length <= n) return [{ ...r, nodes: c }];
  const { options: y, ...a } = r, i = (l) => Array.from({ length: Math.ceil(l.length / n) }, (h, m) => l.slice(m * n, (m + 1) * n)), d = c.filter((l) => l?.relationships?.associations?.length), u = c.map((l) => l?.relationships?.associations?.length ? { ...l, relationships: { ...l.relationships, associations: [] } } : l);
  return [...i(u), ...i(d)].map((l, h) => ({ ...h === 0 ? r : a, nodes: l }));
}
function J(t) {
  let n = null;
  const o = () => n ?? (n = t.model()), s = { ...P, ...t.noteStyle };
  function e(i) {
    const d = i.boardChromeStyles;
    if (!d || typeof document > "u" || document.getElementById("sb-board-chrome")) return;
    const u = document.createElement("style");
    u.id = "sb-board-chrome", u.textContent = d, document.head.appendChild(u);
  }
  async function r(i) {
    const d = L.includes(i?.kind), u = await o(), [l] = await Promise.all([
      d ? t.boards() : null,
      i?.kind === "nest" ? t.nest() : null,
      i?.kind === "grid" ? t.grid ? t.grid() : Promise.reject(new Error("Pass a grid loader (slateboxjs/boards/grid) to draw a grid sheet.")) : null,
      i?.kind === "axis" ? t.axis ? t.axis() : Promise.reject(new Error("Pass an axis loader (slateboxjs/boards/axis) to draw a timeline, an estimate or a spectrum.")) : null,
      (i?.behaviour || i?.rank || d) && !u.rulebookLoaded() ? t.behaviour() : null
    ]);
    return l ? { kit: l.kitFor(i.kind), layoutFor: (h) => l.boardLayoutFor(h) } : { kit: void 0, layoutFor: (h) => ({ lanesPerRow: W(h, i) }) };
  }
  async function c(i, d, { how: u = "still", origin: l, scope: h, width: m = 1440, style: b } = {}) {
    const g = await o();
    e(g);
    const { kit: f, layoutFor: x } = await r(d);
    return g.attachWorkshop(i, d, {
      readOnly: !0,
      origin: l,
      layout: x(m),
      style: b ?? R(i.freeNodes?.() ?? [], g, s),
      ...u === "draft" ? { draft: !0 } : { still: !0 },
      ...(h || u === "draft") && { scope: h ?? "pv" },
      ...f ? { kit: f } : {}
    });
  }
  async function y(i, d, { width: u = 1440, plainCards: l = !1, yieldTo: h } = {}) {
    const m = Array.isArray(d?.nodes) ? d.nodes : [], b = R(m, await o(), s, { plainCards: l }), g = [];
    for (const f of E(d)) {
      if (!f.origin) continue;
      h && await h();
      const x = f.id === "main";
      try {
        const S = await c(i, f.workshop, { how: "still", origin: f.origin, scope: x ? void 0 : f.id, width: u, style: b });
        await S.whenDrawn?.(), g.push(S);
      } catch (S) {
        console.warn("A board on this slate could not be drawn on its picture.", S);
      }
    }
    return g;
  }
  async function a(i, d, { frame: u, width: l = 1440, plainCards: h = !1, slice: m = 0, yieldTo: b = V } = {}) {
    if (!t.Slate) throw new Error("renderStill needs the canvas: pass a Slate loader to createStillRenderer.");
    const g = await t.Slate(), f = new g(i, {
      name: d?.options?.name,
      enabled: !1,
      showMultiSelect: !1,
      showUndoRedo: !1,
      showZoom: !1,
      showbirdsEye: !1,
      viewPort: { showCoordinates: !1, allowDrag: !1 },
      panZoom: { enabled: !1 },
      events: { isReadOnly: () => !0 }
    }), x = Y(d, m), S = x.length > 1 || m > 0, F = x.length > 1 && typeof f.settleLoad == "function", D = Math.ceil((d?.nodes?.length ?? 0) / m);
    for (const [p, v] of x.entries())
      p > 0 && await b(), await (F ? f.loadJSON(v, p > 0, !0, void 0, { partial: !0, linesOnly: p >= D, history: !1 }) : f.loadJSON(v, p > 0, !0));
    F && f.settleLoad({ history: !1 });
    const C = await y(f, d, { width: l, plainCards: h, ...S && { yieldTo: b } });
    S && await b();
    const I = _([$(d?.nodes), ...C.map((p) => p.frame ?? p.bounds)].filter(Boolean)), O = u ?? G(i) ?? I ?? { x: 0, y: 0, width: 800, height: 450 }, M = () => {
      const p = i.clientWidth, v = i.clientHeight;
      if (!p || !v) return;
      const k = Z(O, p, v);
      f.canvas?.viewbox?.(k.x, k.y, k.width, k.height);
    };
    M();
    const N = typeof ResizeObserver > "u" ? null : new ResizeObserver(M);
    return N?.observe(i), i.dataset.stillDrawn = "true", {
      slate: f,
      boards: C,
      frame: O,
      fit: M,
      destroy() {
        N?.disconnect();
        for (const p of C)
          try {
            p.destroy();
          } catch {
          }
        try {
          f.destroy?.();
        } catch {
        }
        i.replaceChildren(), delete i.dataset.stillDrawn;
      }
    };
  }
  return { loadBoardKit: r, drawBoard: c, drawSlateBoards: y, renderStill: a };
}
export {
  L as KIT_KINDS,
  X as componentSlate,
  J as createStillRenderer,
  G as drawnBox,
  Z as fitViewbox,
  Q as holdsBoards,
  W as lanesPerRow,
  $ as notesBox,
  E as slateBoards,
  Y as stillSlices,
  K as workshopCardLook,
  P as workshopNoteStyle,
  j as workshopOrigin,
  R as workshopStyle,
  V as yieldToPage
};
