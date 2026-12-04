import { partNotes as ct, workshopEditsBetween as ht, registerBoardKit as dt } from "./boards.mjs";
import { axisText as A, axisLocked as N, axisPlace as J, axisValueOfX as I, axisSetRange as $, axisAreas as ft, axisRules as q, axisX as P, axisSnap as L, axisTicks as xt, axisAnswered as ut, axisHistogram as pt, axisStep as wt, closenessInk as mt } from "./workshop-axis.mjs";
import { axisValueAt as nt, axisDistance as gt } from "./workshop-learn.mjs";
import { createBoardLayer as yt, tallyRule as it, revealRule as Z, axisAnswerCards as vt, layerInk as D, boardPalette as kt, mix as b, readableOn as X, contrast as tt } from "./workshop-model.mjs";
const Mt = "var(--slatebox-board-shift, #a855f7)", St = "var(--slatebox-board-bin, #7fa6c4)", Et = 1600, at = 90, Tt = 120, At = 168, zt = 60, et = 104, T = 86, Ht = 40, Rt = 1.35;
function _t(t) {
  const s = t.appearance?.palette;
  if (!s) return { ink: D.canvasInk, week: D.week, bar: D.bar, faint: D.faint, halo: D.halo, bin: St, shift: Mt, close: { ...mt } };
  const a = kt(s).column, n = (...c) => {
    const o = X(a, ...c);
    return tt(o, a) >= 4.5 ? o : X(a, "#111111", "#ffffff");
  }, l = (...c) => {
    const o = X(a, ...c);
    return tt(o, a) >= 3 ? o : n(s.ink, s.paper);
  }, e = n(s.ink, s.paper);
  return {
    ink: e,
    halo: a,
    faint: b(a, e, 0.25),
    week: b(a, e, 0.5),
    bar: l(s.accent, e),
    bin: l("#7fa6c4", "#3f6f8e"),
    shift: n("#c4a1ff", "#7e22ce"),
    close: { full: n("#6fd0a4", "#1f7a5c"), half: n("#f6cf86", "#a15c07"), off: n("#ff9a62", "#b93c0b") }
  };
}
const st = (t) => new Set(vt(t)), Lt = (t) => it(t)?.as === "distribution";
function Nt(t, s, i, a) {
  const n = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const e of s) (l.get(e.row ?? "") ?? l.set(e.row ?? "", []).get(e.row ?? "")).push(e);
  for (const e of l.values()) {
    const c = [];
    for (const o of [...e].sort((r, m) => r.at - m.at || r.id.localeCompare(m.id))) {
      const r = P(t, o.at, i, at);
      let m = 0;
      for (; c.some((h) => h.level === m && Math.abs(h.x - r) < a + 6); ) m++;
      c.push({ x: r, level: m }), n.set(o.id, m);
    }
  }
  return n;
}
function j(t, s = {}) {
  const i = t.axis, a = !!s.narrow, n = a ? Math.max(300, s.width ?? 390) : Et, l = a ? 36 : at, e = s.lesson && !a ? Rt : 1, c = (u) => Math.round(u * e), o = a ? 112 : c(At), r = a ? 52 : c(zt), m = a ? 12 : c(14), h = c(Ht), { line: y, tray: v } = ft(t), w = [], k = t.cards.filter((u) => u.laneId === y && u.at !== void 0), x = Nt(t, k.filter((u) => !u.range), n, o), p = i.rows ?? [{ id: "", label: "" }], g = (u) => Math.max(0, ...k.filter((S) => (S.row ?? "") === u).map((S) => x.get(S.id) ?? 0)), f = [];
  let d = h + (i.anchors?.length ? c(30) : 0);
  for (const u of p) {
    const S = c(Tt) + g(u.id) * (r + 6);
    f.push({ id: u.id, top: d, height: S }), d += S;
  }
  const M = d + 14, E = Lt(t) ? M + c(104) : null, z = E !== null ? E + T + 36 : M + c(54), H = st(t), W = a ? t.cards.filter((u) => H.has(u.id)) : [], V = z, R = V + W.length * 56 + (W.length ? 10 : 0);
  w.push({ name: "column-" + y, x: 0, y: 0, width: n, height: E !== null ? E + T + 28 : M + 44, fill: "transparent", lineWidth: 0 }), w.push({ name: "lane-" + y, x: 8, y: 4, width: Math.min(c(360), n - 16), height: h - 8, text: t.lanes[0].label, fill: "transparent", lineWidth: 0, fontSize: c(15) }), w.push({ name: "caption-" + y, x: n - 220, y: 4, width: 212, height: h - 8, text: q.caption(t, y), fill: "transparent", lineWidth: 0, fontSize: c(14), ...e > 1 && { textXAlign: "right" } });
  for (const u of k) {
    const S = f.find((O) => O.id === (u.row ?? "")) ?? f[0], Y = x.get(u.id) ?? 0, C = S.top + S.height - r - 26 - Y * (r + 6);
    if (u.range) {
      const O = P(t, u.range[0], n, l), K = P(t, u.range[1], n, l), lt = Math.min(O, K - 64 / 2), Q = Math.max(64, K - O);
      w.push({ name: "card-" + u.id, x: Math.min(lt, n - l - Q), y: C, width: Q, height: r, text: u.label + `
` + A(t, u.range[0]) + " to " + A(t, u.range[1]), fontSize: m }), w.push({ name: "handle-lo-" + u.id, x: O - 22, y: C - 4, width: 44, height: r + 8 }), w.push({ name: "handle-hi-" + u.id, x: K - 22, y: C - 4, width: 44, height: r + 8 });
      continue;
    }
    const rt = P(t, u.at, n, l);
    w.push({
      name: "card-" + u.id,
      x: rt - o / 2,
      y: C,
      width: o,
      height: r,
      text: u.label + `
` + A(t, u.at),
      fontSize: m,
      ...N(t).has(u.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
    });
  }
  W.forEach((u, S) => {
    const Y = V + S * 56;
    w.push({ name: "handle-dec-" + u.id, x: 8, y: Y, width: 44, height: 44 }), w.push({ name: "handle-inc-" + u.id, x: n - 52, y: Y, width: 44, height: 44 });
  });
  const U = t.cards.filter((u) => u.laneId === v), B = c(38);
  w.push({ name: "column-" + v, x: 0, y: R, width: n, height: et, fill: "transparent", line: "#c9c2b2", lineWidth: 1, borderStyle: "dashed" }), w.push({ name: "lane-" + v, x: 12, y: R + 6, width: 200, height: B - 10, text: t.lanes[1].label, fill: "transparent", lineWidth: 0, fontSize: c(14) }), w.push({ name: "caption-" + v, x: 216, y: R + 6, width: 200, height: B - 10, text: q.caption(t, v), fill: "transparent", lineWidth: 0, fontSize: c(13) });
  const F = Math.max(1, Math.floor((n - 24) / (o + 12)));
  U.forEach((u, S) => {
    w.push({ name: "card-" + u.id, x: 12 + S % F * (o + 12), y: R + B + Math.floor(S / F) * (r + 8), width: o, height: r, text: u.label, fontSize: m });
  });
  const ot = Math.max(1, Math.ceil(U.length / F)), G = R + (s.lesson && !U.length ? B + 14 : Math.max(c(et), B + ot * (r + 8)));
  return w.find((u) => u.name === "column-" + v).height = G - R, { parts: w, width: n, height: G, lineY: M, pad: l, bands: f, histTop: E, trayTop: R, r: c, nameH: h };
}
const Wt = (t) => wt(t), _ = (t, s, i) => {
  const a = t.axis;
  if (a.scale === "log") {
    const n = L(t, s), l = Math.sign(i);
    let e = s, c = n, o = 0;
    for (let r = 0; r < 400 && o < Math.abs(i); r++) {
      e *= 10 ** (l * 0.05);
      const m = L(t, e);
      if (m !== c && (c = m, o++), e <= a.min || e >= a.max) break;
    }
    return c;
  }
  return L(t, s + i * Wt(t));
};
function Bt(t, s, i, a = {}) {
  const n = t.cards.find((o) => o.id === s);
  if (!n || N(t).has(s)) return null;
  const l = j(t, a), e = l.parts.find((o) => o.name === "card-" + s), c = l.lineY + 60;
  return (o) => {
    const r = { x: o.x - i.x + e.width / 2, y: o.y - i.y + e.height / 2 };
    if (r.y > c && !(l.histTop !== null && r.y < l.histTop + T)) return n.at === void 0 ? t : J(t, s, null);
    if (n.range) {
      const y = I(t, e.x + e.width / 2, l.width, l.pad), v = I(t, r.x, l.width, l.pad), w = t.axis, [k, x] = n.range, p = w.scale === "log" ? (d) => d * (v / y) : (d) => d + (v - y);
      let g = p(k), f = p(x);
      return g < w.min && (f = w.scale === "log" ? f * w.min / g : f + w.min - g, g = w.min), f > w.max && (g = w.scale === "log" ? g * w.max / f : g - (f - w.max), f = w.max), $(t, s, g, f);
    }
    const m = I(t, r.x, l.width, l.pad), h = t.axis.rows ? l.bands.reduce((y, v) => Math.abs(v.top + v.height / 2 - r.y) < Math.abs(y.top + y.height / 2 - r.y) ? v : y).id : void 0;
    return J(t, s, m, h);
  };
}
function Ot(t, s, i, a, n) {
  const l = t.cards.find((m) => m.id === i);
  if (!l?.range) return null;
  const e = j(t, n), c = e.parts.find((m) => m.name === "handle-" + s + "-" + i), o = t.behaviour?.rules.find((m) => m.kind === "rangeWidth" && m.on), r = t.axis;
  return (m) => {
    let h = L(t, I(t, m.x - a.x + c.width / 2, e.width, e.pad));
    const [y, v] = l.range;
    let w;
    s === "lo" && h > v && (h = v, w = "The low end stays at or below the high end."), s === "hi" && h < y && (h = y, w = "The high end stays at or above the low end.");
    const k = s === "lo" ? v : y, x = gt(r, h, k), p = (f) => r.scale === "log" ? s === "lo" ? k / 10 ** f : k * 10 ** f : s === "lo" ? k - f : k + f;
    return o?.max !== void 0 && x > o.max && (h = L(t, p(o.max)), w = "This range is as wide as the board allows: commit to a narrower band."), o?.min !== void 0 && x < o.min && (h = L(t, p(o.min)), w = "This range is as narrow as the board allows."), { next: s === "lo" ? $(t, i, h, v) : $(t, i, y, h), ...w && { clampedReason: w } };
  };
}
function Dt(t, s, i) {
  const a = t.cards.find((o) => o.id === i);
  if (!a || N(t).has(i)) return null;
  const n = t.axis, l = a.at ?? nt(n, 0.5), e = a.at === void 0 ? L(t, l) : _(t, l, s), c = a.range ? $(t, i, _(t, a.range[0], s), _(t, a.range[1], s)) : J(t, i, e);
  return () => ({ next: c });
}
function Pt(t, s) {
  const i = [];
  let a = t;
  for (const n of s.cards) {
    const l = t.cards.find((e) => e.id === n.id);
    l && (l.at === n.at && l.row === n.row && l.laneId === n.laneId && JSON.stringify(l.range) === JSON.stringify(n.range) || (n.at === void 0 ? i.push({ kind: "place_card", card: { id: n.id }, tray: !0 }) : n.range ? i.push({ kind: "set_value", card: { id: n.id }, low: n.range[0], high: n.range[1] }) : i.push({ kind: "place_card", card: { id: n.id }, at: n.at, ...n.row !== void 0 && n.row !== l.row && { row: { id: n.row } } }), a = { ...a, cards: a.cards.map((e) => e.id === n.id ? n : e) }));
  }
  return [...i, ...ht(a, s)];
}
function jt(t, s) {
  const i = t.axis, a = j(t, s.layout), { width: n, pad: l, lineY: e } = a, c = a.r, o = (x) => P(t, x, n, l), r = [], m = st(t), h = _t(t);
  r.push({ t: "line", x1: l, y1: e, x2: n - l, y2: e, color: h.ink, width: 4, role: "axis-line" });
  for (const x of xt(t))
    r.push({ t: "line", x1: o(x.at), y1: e - (x.major ? 10 : 6), x2: o(x.at), y2: e + (x.major ? 10 : 6), color: h.ink, width: x.major ? 2 : 1 }), x.major && r.push({ t: "text", x: o(x.at), y: e + c(30) + 4, text: x.text, color: h.ink, size: s.layout?.narrow ? 12 : c(15), anchor: "middle", role: "axis-tick" });
  i.labels && (r.push({ t: "text", x: l, y: e - 18, text: i.labels[0], color: h.ink, size: c(16), anchor: "start", bold: !0, role: "axis-end" }), r.push({ t: "text", x: n - l, y: e - 18, text: i.labels[1], color: h.ink, size: c(16), anchor: "end", bold: !0, role: "axis-end" }));
  for (const x of i.anchors ?? [])
    r.push({ t: "line", x1: o(x.at), y1: a.nameH + c(22), x2: o(x.at), y2: e, color: h.week, width: 2, dash: "5 5", role: "axis-anchor" }), r.push({ t: "rect", x: o(x.at) - 7, y: e - 7, w: 14, h: 14, rx: 3, color: h.week }), r.push({ t: "text", x: o(x.at), y: a.nameH + c(14), text: x.label, color: h.ink, size: c(14), anchor: "middle", halo: h.halo });
  for (const x of a.parts) {
    if (!x.name.startsWith("card-")) continue;
    const p = t.cards.find((g) => "card-" + g.id === x.name);
    if (p.at !== void 0) {
      if (p.range) {
        r.push({ t: "rect", x: o(p.range[0]), y: e - 6, w: Math.max(2, o(p.range[1]) - o(p.range[0])), h: 12, rx: 6, color: h.bar, opacity: 0.55, role: "axis-range" });
        for (const g of ["lo", "hi"]) {
          const f = a.parts.find((d) => d.name === "handle-" + g + "-" + p.id);
          f && r.push({ t: "rect", x: f.x + f.width / 2 - 5, y: f.y + 12, w: 10, h: f.height - 24, rx: 5, color: h.bar, role: "grip-" + g });
        }
        continue;
      }
      r.push({ t: "line", x1: o(p.at), y1: x.y + x.height, x2: o(p.at), y2: e, color: h.ink, width: 2, role: "axis-stem" }), r.push({ t: "rect", x: o(p.at) - 6, y: e - 6, w: 12, h: 12, rx: 6, color: m.has(p.id) ? h.bar : h.week });
    }
  }
  const y = it(t), v = t.tally?.viewer === "host", w = y && (y.show === "always" || v || y.show === "after-answer" && ut(t));
  if (a.histTop !== null && t.tally?.as === "distribution" && w) {
    const x = a.histTop;
    for (const d of pt(t, n, l, T))
      d.h > 0 && r.push({ t: "rect", x: d.x + 2, y: x + T - d.h, w: Math.max(1, d.w - 4), h: d.h, rx: 3, color: h.bin, opacity: 0.6, role: "axis-bin", anim: { kind: "drop", key: "bin-" + d.x, delay: 30 } });
    r.push({ t: "line", x1: l, y1: x + T, x2: n - l, y2: x + T, color: h.faint, width: 1 });
    const p = [], g = t.cards.find((d) => m.has(d.id) && d.at !== void 0);
    g && p.push({ at: g.range ? (g.range[0] + g.range[1]) / 2 : g.at, text: "you", color: h.shift }), t.tally.median !== void 0 && p.push({ at: t.tally.median, text: "class median", color: h.ink });
    const f = s.release?.truth;
    if (f?.t === "values" && Z(t)?.truth) for (const d of Object.values(f.at)) p.push({ at: d, text: "truth", color: h.close.full });
    p.forEach((d, M) => {
      r.push({ t: "line", x1: o(d.at), y1: x - 4 - M * c(17) + 2, x2: o(d.at), y2: x + T, color: d.color, width: 2, dash: d.text === "class median" ? "6 4" : void 0, role: "axis-mark-" + d.text.replace(" ", "-") }), r.push({ t: "text", x: o(d.at), y: x - 8 - M * c(17), text: d.text, color: d.color, size: c(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-label" });
    }), r.push({ t: "text", x: n - l, y: x + T + c(20), text: t.tally.n + (t.tally.n === 1 ? " answer" : " answers"), color: h.ink, size: c(13), anchor: "end" });
  }
  for (const [x, p] of Object.entries(s.earlier ?? {})) {
    const g = t.cards.find((z) => z.id === x);
    if (!g || g.at === void 0 || !Number.isFinite(p)) continue;
    const f = o(p), d = o(g.at), M = e - 40;
    if (r.push({ t: "rect", x: f - 7, y: e - 7, w: 14, h: 14, rx: 7, color: h.week, role: "axis-earlier" }), Math.abs(d - f) > 8) {
      const z = "M" + f + " " + (e - 8) + " C" + f + " " + M + " " + d + " " + M + " " + (d - Math.sign(d - f) * 10) + " " + (e - 14);
      r.push({ t: "path", d: z, color: h.shift, width: 3, role: "axis-shift", arrow: { x: d - Math.sign(d - f) * 6, y: e - 10, angle: d > f ? 60 : 120 }, anim: { kind: "draw", key: "shift-" + x + "-" + p + "-" + g.at } });
    }
    const E = i.scale === "log" ? "×" + Number((g.at / p).toPrecision(2)) : (g.at - p >= 0 ? "+" : "−") + Number(Math.abs(g.at - p).toPrecision(3));
    r.push({ t: "text", x: (f + d) / 2, y: M - 6, text: Math.abs(d - f) > 8 ? "You moved " + E : "You stayed put", color: h.shift, size: c(15), anchor: "middle", bold: !0, halo: h.halo, role: "axis-shift-label" });
  }
  const k = s.release?.truth;
  return k?.t === "values" && Z(t)?.truth && Object.keys(k.at).sort((p, g) => k.at[p] - k.at[g]).forEach((p, g) => {
    const f = k.at[p], d = o(f), M = k.close[p] ?? "off", E = h.close[M], z = t.cards.find((W) => W.id === p), H = z?.range ? void 0 : z?.at;
    H !== void 0 && Math.abs(o(H) - d) > 2 && r.push({
      t: "path",
      d: "M" + o(H) + " " + (e + 16) + " Q" + (o(H) + d) / 2 + " " + (e + 40) + " " + d + " " + (e + 16),
      color: E,
      width: 3,
      role: "axis-drift-" + M,
      arrow: { x: d, y: e + 16, angle: d > o(H) ? -30 : 210 },
      anim: { kind: "draw", key: "drift-" + p + "-" + H + "-" + f, delay: 160 + g * 140 }
    }), r.push({ t: "rect", x: d - 9, y: e - 9, w: 18, h: 18, rx: 9, color: E, role: "axis-truth", anim: { kind: t.axis.mode === "estimate" ? "pulse" : "drop", key: "truth-" + p + "-" + f, delay: g * 140 } }), r.push({ t: "text", x: d, y: e - 18, text: A(t, f), color: E, size: c(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-truth-label" });
  }), r;
}
function Yt(t, s, { key: i, shiftKey: a }) {
  const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s), l = n ? n[2] : /^card-(.+)$/.exec(s)?.[1], e = l ? t.cards.find((r) => r.id === l) : void 0;
  if (!e || N(t).has(e.id)) return null;
  const c = (a ? 10 : 1) * (i === "ArrowLeft" ? -1 : i === "ArrowRight" ? 1 : 0);
  if (e.range && n && (n[1] === "lo" || n[1] === "hi") && c) {
    const [r, m] = e.range, h = _(t, n[1] === "lo" ? r : m, c);
    return [{ kind: "set_value", card: { id: e.id }, low: n[1] === "lo" ? Math.min(h, m) : r, high: n[1] === "hi" ? Math.max(h, r) : m }];
  }
  if (c && e.at !== void 0)
    return e.range ? [{ kind: "set_value", card: { id: e.id }, low: _(t, e.range[0], c), high: _(t, e.range[1], c) }] : [{ kind: "place_card", card: { id: e.id }, at: _(t, e.at, c) }];
  if (i === "Enter" && e.at === void 0) return [{ kind: "place_card", card: { id: e.id }, at: nt(t.axis, 0.5) }];
  const o = t.axis.rows;
  if (o && e.at !== void 0 && (i === "ArrowUp" || i === "ArrowDown")) {
    const r = o.findIndex((h) => h.id === e.row), m = o[Math.min(o.length - 1, Math.max(0, r + (i === "ArrowUp" ? -1 : 1)))];
    return m.id === e.row ? null : [{ kind: "place_card", card: { id: e.id }, at: e.at, row: { id: m.id } }];
  }
  return (i === "Escape" || i === "Backspace") && e.at !== void 0 ? [{ kind: "place_card", card: { id: e.id }, tray: !0 }] : null;
}
const Ct = {
  laneCues: !1,
  places: (t, s) => j(t, s),
  notes: (t, s, i, a) => ct(j(t, s).parts, t, i, a),
  editsBetween: Pt,
  layer: (t) => yt(t, (s, i) => jt(s, i)),
  chooser: (t, s, i, a) => Bt(t, s, i, a),
  refusalAt(t, s) {
    const i = t.cards.find((a) => a.id === s);
    return i && N(t).has(s) ? { laneId: i.laneId, reason: "“" + i.label + "” is an anchor: it stays put." } : null;
  },
  handleDrag(t, s, i, a) {
    const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s);
    if (!n) return null;
    if (n[1] === "lo" || n[1] === "hi") return Ot(t, n[1], n[2], i, a);
    const l = Dt(t, n[1] === "dec" ? -1 : 1, n[2]);
    return l ? () => l() : null;
  },
  keyEdit: Yt,
  cardKeys: "Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.",
  cardName(t, s) {
    const i = t.cards.find((e) => e.id === s);
    if (!i) return null;
    const a = i.label || "Empty chip", n = N(t).has(i.id), l = i.row && t.axis?.rows?.find((e) => e.id === i.row)?.label;
    return i.range ? a + ", " + A(t, i.range[0]) + " to " + A(t, i.range[1]) + ". Left and Right move the range; its two ends move on their own." : i.at !== void 0 ? a + ", at " + A(t, i.at) + (l ? " on " + l : "") + (n ? ": an anchor, it stays put." : ". Left and Right move it along the line, Shift for ten steps" + (t.axis?.rows ? "; Up and Down change its row" : "") + "; Escape takes it back to the tray.") : a + ", in " + t.lanes[1].label + ". Enter puts it on the middle of the line.";
  },
  cardOfPart: (t, s) => {
    const i = /^(?:card|handle-(?:lo|hi|dec|inc))-(.+)$/.exec(s);
    return i && t.cards.some((a) => a.id === i[1]) ? i[1] : null;
  },
  label(t, s) {
    const i = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s), a = i ? t.cards.find((n) => n.id === i[2]) : void 0;
    return !i || !a ? null : i[1] === "lo" || i[1] === "hi" ? (i[1] === "lo" ? "Low end" : "High end") + " of " + a.label + ", " + A(t, a.range[i[1] === "lo" ? 0 : 1]) + ". Left and Right move it." : (i[1] === "dec" ? "Lower " : "Raise ") + a.label + (a.at !== void 0 ? ", now " + A(t, a.at) : "") + ".";
  }
};
dt("axis", Ct);
export {
  Bt as axisDragBehavior,
  Pt as axisEditsBetween,
  _t as axisInk,
  Ct as axisKit,
  j as axisLayout,
  jt as paintAxis
};
