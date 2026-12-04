import { partNotes as st, workshopEditsBetween as ot, registerBoardKit as rt } from "./boards.mjs";
import { axisText as E, axisLocked as H, axisPlace as U, axisValueOfX as j, axisSetRange as C, axisAreas as lt, axisRules as V, axisX as L, axisSnap as _, axisTicks as ct, axisAnswered as ht, axisHistogram as dt, axisStep as ft, closenessInk as xt } from "./workshop-axis.mjs";
import { axisValueAt as Z, axisDistance as ut } from "./workshop-learn.mjs";
import { createBoardLayer as pt, tallyRule as b, revealRule as X, axisAnswerCards as wt, layerInk as B, boardPalette as mt, mix as G, readableOn as $, contrast as Q } from "./workshop-model.mjs";
const gt = "var(--slatebox-board-shift, #a855f7)", yt = "var(--slatebox-board-bin, #7fa6c4)", vt = 1600, tt = 90, kt = 120, Mt = 168, St = 60, q = 104, A = 86, K = 40;
function Tt(t) {
  const o = t.appearance?.palette;
  if (!o) return { ink: B.canvasInk, week: B.week, bar: B.bar, faint: B.faint, halo: B.halo, bin: yt, shift: gt, close: { ...xt } };
  const s = mt(o).column, n = (...c) => {
    const r = $(s, ...c);
    return Q(r, s) >= 4.5 ? r : $(s, "#111111", "#ffffff");
  }, l = (...c) => {
    const r = $(s, ...c);
    return Q(r, s) >= 3 ? r : n(o.ink, o.paper);
  }, e = n(o.ink, o.paper);
  return {
    ink: e,
    halo: s,
    faint: G(s, e, 0.25),
    week: G(s, e, 0.5),
    bar: l(o.accent, e),
    bin: l("#7fa6c4", "#3f6f8e"),
    shift: n("#c4a1ff", "#7e22ce"),
    close: { full: n("#6fd0a4", "#1f7a5c"), half: n("#f6cf86", "#a15c07"), off: n("#ff9a62", "#b93c0b") }
  };
}
const et = (t) => new Set(wt(t)), zt = (t) => b(t)?.as === "distribution";
function At(t, o, i, s) {
  const n = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const e of o) (l.get(e.row ?? "") ?? l.set(e.row ?? "", []).get(e.row ?? "")).push(e);
  for (const e of l.values()) {
    const c = [];
    for (const r of [...e].sort((p, a) => p.at - a.at || p.id.localeCompare(a.id))) {
      const p = L(t, r.at, i, tt);
      let a = 0;
      for (; c.some((m) => m.level === a && Math.abs(m.x - p) < s + 6); ) a++;
      c.push({ x: p, level: a }), n.set(r.id, a);
    }
  }
  return n;
}
function N(t, o = {}) {
  const i = t.axis, s = !!o.narrow, n = s ? Math.max(300, o.width ?? 390) : vt, l = s ? 36 : tt, e = s ? 112 : Mt, c = s ? 52 : St, { line: r, tray: p } = lt(t), a = [], m = t.cards.filter((u) => u.laneId === r && u.at !== void 0), y = At(t, m.filter((u) => !u.range), n, e), v = i.rows ?? [{ id: "", label: "" }], g = (u) => Math.max(0, ...m.filter((S) => (S.row ?? "") === u).map((S) => y.get(S.id) ?? 0)), d = [];
  let f = K + (i.anchors?.length ? 30 : 0);
  for (const u of v) {
    const S = kt + g(u.id) * (c + 6);
    d.push({ id: u.id, top: f, height: S }), f += S;
  }
  const w = f + 14, x = zt(t) ? w + 104 : null, h = x !== null ? x + A + 36 : w + 54, k = et(t), T = s ? t.cards.filter((u) => k.has(u.id)) : [], z = h, M = z + T.length * 56 + (T.length ? 10 : 0);
  a.push({ name: "column-" + r, x: 0, y: 0, width: n, height: x !== null ? x + A + 28 : w + 44, fill: "transparent", lineWidth: 0 }), a.push({ name: "lane-" + r, x: 8, y: 4, width: Math.min(360, n - 16), height: 32, text: t.lanes[0].label, fill: "transparent", lineWidth: 0, fontSize: 15 }), a.push({ name: "caption-" + r, x: n - 220, y: 4, width: 212, height: 32, text: V.caption(t, r), fill: "transparent", lineWidth: 0, fontSize: 14 });
  for (const u of m) {
    const S = d.find((W) => W.id === (u.row ?? "")) ?? d[0], O = y.get(u.id) ?? 0, P = S.top + S.height - c - 26 - O * (c + 6);
    if (u.range) {
      const W = L(t, u.range[0], n, l), I = L(t, u.range[1], n, l), at = Math.min(W, I - 64 / 2), J = Math.max(64, I - W);
      a.push({ name: "card-" + u.id, x: Math.min(at, n - l - J), y: P, width: J, height: c, text: u.label + `
` + E(t, u.range[0]) + " to " + E(t, u.range[1]), fontSize: s ? 12 : 14 }), a.push({ name: "handle-lo-" + u.id, x: W - 22, y: P - 4, width: 44, height: c + 8 }), a.push({ name: "handle-hi-" + u.id, x: I - 22, y: P - 4, width: 44, height: c + 8 });
      continue;
    }
    const it = L(t, u.at, n, l);
    a.push({
      name: "card-" + u.id,
      x: it - e / 2,
      y: P,
      width: e,
      height: c,
      text: u.label + `
` + E(t, u.at),
      fontSize: s ? 12 : 14,
      ...H(t).has(u.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
    });
  }
  T.forEach((u, S) => {
    const O = z + S * 56;
    a.push({ name: "handle-dec-" + u.id, x: 8, y: O, width: 44, height: 44 }), a.push({ name: "handle-inc-" + u.id, x: n - 52, y: O, width: 44, height: 44 });
  }), a.push({ name: "column-" + p, x: 0, y: M, width: n, height: q, fill: "transparent", line: "#c9c2b2", lineWidth: 1, borderStyle: "dashed" }), a.push({ name: "lane-" + p, x: 12, y: M + 6, width: 200, height: 28, text: t.lanes[1].label, fill: "transparent", lineWidth: 0, fontSize: 14 }), a.push({ name: "caption-" + p, x: 216, y: M + 6, width: 200, height: 28, text: V.caption(t, p), fill: "transparent", lineWidth: 0, fontSize: 13 });
  const D = t.cards.filter((u) => u.laneId === p), Y = Math.max(1, Math.floor((n - 24) / (e + 12)));
  D.forEach((u, S) => {
    a.push({ name: "card-" + u.id, x: 12 + S % Y * (e + 12), y: M + 38 + Math.floor(S / Y) * (c + 8), width: e, height: c, text: u.label, fontSize: s ? 12 : 14 });
  });
  const nt = Math.max(1, Math.ceil(D.length / Y)), F = M + Math.max(q, 38 + nt * (c + 8));
  return a.find((u) => u.name === "column-" + p).height = F - M, { parts: a, width: n, height: F, lineY: w, pad: l, bands: d, histTop: x, trayTop: M };
}
const Et = (t) => ft(t), R = (t, o, i) => {
  const s = t.axis;
  if (s.scale === "log") {
    const n = _(t, o), l = Math.sign(i);
    let e = o, c = n, r = 0;
    for (let p = 0; p < 400 && r < Math.abs(i); p++) {
      e *= 10 ** (l * 0.05);
      const a = _(t, e);
      if (a !== c && (c = a, r++), e <= s.min || e >= s.max) break;
    }
    return c;
  }
  return _(t, o + i * Et(t));
};
function Rt(t, o, i, s = {}) {
  const n = t.cards.find((r) => r.id === o);
  if (!n || H(t).has(o)) return null;
  const l = N(t, s), e = l.parts.find((r) => r.name === "card-" + o), c = l.lineY + 60;
  return (r) => {
    const p = { x: r.x - i.x + e.width / 2, y: r.y - i.y + e.height / 2 };
    if (p.y > c && !(l.histTop !== null && p.y < l.histTop + A)) return n.at === void 0 ? t : U(t, o, null);
    if (n.range) {
      const y = j(t, e.x + e.width / 2, l.width, l.pad), v = j(t, p.x, l.width, l.pad), g = t.axis, [d, f] = n.range, w = g.scale === "log" ? (k) => k * (v / y) : (k) => k + (v - y);
      let x = w(d), h = w(f);
      return x < g.min && (h = g.scale === "log" ? h * g.min / x : h + g.min - x, x = g.min), h > g.max && (x = g.scale === "log" ? x * g.max / h : x - (h - g.max), h = g.max), C(t, o, x, h);
    }
    const a = j(t, p.x, l.width, l.pad), m = t.axis.rows ? l.bands.reduce((y, v) => Math.abs(v.top + v.height / 2 - p.y) < Math.abs(y.top + y.height / 2 - p.y) ? v : y).id : void 0;
    return U(t, o, a, m);
  };
}
function _t(t, o, i, s, n) {
  const l = t.cards.find((a) => a.id === i);
  if (!l?.range) return null;
  const e = N(t, n), c = e.parts.find((a) => a.name === "handle-" + o + "-" + i), r = t.behaviour?.rules.find((a) => a.kind === "rangeWidth" && a.on), p = t.axis;
  return (a) => {
    let m = _(t, j(t, a.x - s.x + c.width / 2, e.width, e.pad));
    const [y, v] = l.range;
    let g;
    o === "lo" && m > v && (m = v, g = "The low end stays at or below the high end."), o === "hi" && m < y && (m = y, g = "The high end stays at or above the low end.");
    const d = o === "lo" ? v : y, f = ut(p, m, d), w = (h) => p.scale === "log" ? o === "lo" ? d / 10 ** h : d * 10 ** h : o === "lo" ? d - h : d + h;
    return r?.max !== void 0 && f > r.max && (m = _(t, w(r.max)), g = "This range is as wide as the board allows: commit to a narrower band."), r?.min !== void 0 && f < r.min && (m = _(t, w(r.min)), g = "This range is as narrow as the board allows."), { next: o === "lo" ? C(t, i, m, v) : C(t, i, y, m), ...g && { clampedReason: g } };
  };
}
function Ht(t, o, i) {
  const s = t.cards.find((r) => r.id === i);
  if (!s || H(t).has(i)) return null;
  const n = t.axis, l = s.at ?? Z(n, 0.5), e = s.at === void 0 ? _(t, l) : R(t, l, o), c = s.range ? C(t, i, R(t, s.range[0], o), R(t, s.range[1], o)) : U(t, i, e);
  return () => ({ next: c });
}
function Wt(t, o) {
  const i = [];
  let s = t;
  for (const n of o.cards) {
    const l = t.cards.find((e) => e.id === n.id);
    l && (l.at === n.at && l.row === n.row && l.laneId === n.laneId && JSON.stringify(l.range) === JSON.stringify(n.range) || (n.at === void 0 ? i.push({ kind: "place_card", card: { id: n.id }, tray: !0 }) : n.range ? i.push({ kind: "set_value", card: { id: n.id }, low: n.range[0], high: n.range[1] }) : i.push({ kind: "place_card", card: { id: n.id }, at: n.at, ...n.row !== void 0 && n.row !== l.row && { row: { id: n.row } } }), s = { ...s, cards: s.cards.map((e) => e.id === n.id ? n : e) }));
  }
  return [...i, ...ot(s, o)];
}
function Bt(t, o) {
  const i = t.axis, s = N(t, o.layout), { width: n, pad: l, lineY: e } = s, c = (d) => L(t, d, n, l), r = [], p = et(t), a = Tt(t);
  r.push({ t: "line", x1: l, y1: e, x2: n - l, y2: e, color: a.ink, width: 4, role: "axis-line" });
  for (const d of ct(t))
    r.push({ t: "line", x1: c(d.at), y1: e - (d.major ? 10 : 6), x2: c(d.at), y2: e + (d.major ? 10 : 6), color: a.ink, width: d.major ? 2 : 1 }), d.major && r.push({ t: "text", x: c(d.at), y: e + 34, text: d.text, color: a.ink, size: o.layout?.narrow ? 12 : 15, anchor: "middle", role: "axis-tick" });
  i.labels && (r.push({ t: "text", x: l, y: e - 18, text: i.labels[0], color: a.ink, size: 16, anchor: "start", bold: !0, role: "axis-end" }), r.push({ t: "text", x: n - l, y: e - 18, text: i.labels[1], color: a.ink, size: 16, anchor: "end", bold: !0, role: "axis-end" }));
  for (const d of i.anchors ?? [])
    r.push({ t: "line", x1: c(d.at), y1: K + 22, x2: c(d.at), y2: e, color: a.week, width: 2, dash: "5 5", role: "axis-anchor" }), r.push({ t: "rect", x: c(d.at) - 7, y: e - 7, w: 14, h: 14, rx: 3, color: a.week }), r.push({ t: "text", x: c(d.at), y: K + 14, text: d.label, color: a.ink, size: 14, anchor: "middle", halo: a.halo });
  for (const d of s.parts) {
    if (!d.name.startsWith("card-")) continue;
    const f = t.cards.find((w) => "card-" + w.id === d.name);
    if (f.at !== void 0) {
      if (f.range) {
        r.push({ t: "rect", x: c(f.range[0]), y: e - 6, w: Math.max(2, c(f.range[1]) - c(f.range[0])), h: 12, rx: 6, color: a.bar, opacity: 0.55, role: "axis-range" });
        for (const w of ["lo", "hi"]) {
          const x = s.parts.find((h) => h.name === "handle-" + w + "-" + f.id);
          x && r.push({ t: "rect", x: x.x + x.width / 2 - 5, y: x.y + 12, w: 10, h: x.height - 24, rx: 5, color: a.bar, role: "grip-" + w });
        }
        continue;
      }
      r.push({ t: "line", x1: c(f.at), y1: d.y + d.height, x2: c(f.at), y2: e, color: a.ink, width: 2, role: "axis-stem" }), r.push({ t: "rect", x: c(f.at) - 6, y: e - 6, w: 12, h: 12, rx: 6, color: p.has(f.id) ? a.bar : a.week });
    }
  }
  const m = b(t), y = t.tally?.viewer === "host", v = m && (m.show === "always" || y || m.show === "after-answer" && ht(t));
  if (s.histTop !== null && t.tally?.as === "distribution" && v) {
    const d = s.histTop;
    for (const h of dt(t, n, l, A))
      h.h > 0 && r.push({ t: "rect", x: h.x + 2, y: d + A - h.h, w: Math.max(1, h.w - 4), h: h.h, rx: 3, color: a.bin, opacity: 0.6, role: "axis-bin", anim: { kind: "drop", key: "bin-" + h.x, delay: 30 } });
    r.push({ t: "line", x1: l, y1: d + A, x2: n - l, y2: d + A, color: a.faint, width: 1 });
    const f = [], w = t.cards.find((h) => p.has(h.id) && h.at !== void 0);
    w && f.push({ at: w.range ? (w.range[0] + w.range[1]) / 2 : w.at, text: "you", color: a.shift }), t.tally.median !== void 0 && f.push({ at: t.tally.median, text: "class median", color: a.ink });
    const x = o.release?.truth;
    if (x?.t === "values" && X(t)?.truth) for (const h of Object.values(x.at)) f.push({ at: h, text: "truth", color: a.close.full });
    f.forEach((h, k) => {
      r.push({ t: "line", x1: c(h.at), y1: d - 4 - k * 17 + 2, x2: c(h.at), y2: d + A, color: h.color, width: 2, dash: h.text === "class median" ? "6 4" : void 0, role: "axis-mark-" + h.text.replace(" ", "-") }), r.push({ t: "text", x: c(h.at), y: d - 8 - k * 17, text: h.text, color: h.color, size: 14, anchor: "middle", bold: !0, halo: a.halo, role: "axis-label" });
    }), r.push({ t: "text", x: n - l, y: d + A + 20, text: t.tally.n + (t.tally.n === 1 ? " answer" : " answers"), color: a.ink, size: 13, anchor: "end" });
  }
  for (const [d, f] of Object.entries(o.earlier ?? {})) {
    const w = t.cards.find((z) => z.id === d);
    if (!w || w.at === void 0 || !Number.isFinite(f)) continue;
    const x = c(f), h = c(w.at), k = e - 40;
    if (r.push({ t: "rect", x: x - 7, y: e - 7, w: 14, h: 14, rx: 7, color: a.week, role: "axis-earlier" }), Math.abs(h - x) > 8) {
      const z = "M" + x + " " + (e - 8) + " C" + x + " " + k + " " + h + " " + k + " " + (h - Math.sign(h - x) * 10) + " " + (e - 14);
      r.push({ t: "path", d: z, color: a.shift, width: 3, role: "axis-shift", arrow: { x: h - Math.sign(h - x) * 6, y: e - 10, angle: h > x ? 60 : 120 }, anim: { kind: "draw", key: "shift-" + d + "-" + f + "-" + w.at } });
    }
    const T = i.scale === "log" ? "×" + Number((w.at / f).toPrecision(2)) : (w.at - f >= 0 ? "+" : "−") + Number(Math.abs(w.at - f).toPrecision(3));
    r.push({ t: "text", x: (x + h) / 2, y: k - 6, text: Math.abs(h - x) > 8 ? "You moved " + T : "You stayed put", color: a.shift, size: 15, anchor: "middle", bold: !0, halo: a.halo, role: "axis-shift-label" });
  }
  const g = o.release?.truth;
  return g?.t === "values" && X(t)?.truth && Object.keys(g.at).sort((f, w) => g.at[f] - g.at[w]).forEach((f, w) => {
    const x = g.at[f], h = c(x), k = g.close[f] ?? "off", T = a.close[k], z = t.cards.find((D) => D.id === f), M = z?.range ? void 0 : z?.at;
    M !== void 0 && Math.abs(c(M) - h) > 2 && r.push({
      t: "path",
      d: "M" + c(M) + " " + (e + 16) + " Q" + (c(M) + h) / 2 + " " + (e + 40) + " " + h + " " + (e + 16),
      color: T,
      width: 3,
      role: "axis-drift-" + k,
      arrow: { x: h, y: e + 16, angle: h > c(M) ? -30 : 210 },
      anim: { kind: "draw", key: "drift-" + f + "-" + M + "-" + x, delay: 160 + w * 140 }
    }), r.push({ t: "rect", x: h - 9, y: e - 9, w: 18, h: 18, rx: 9, color: T, role: "axis-truth", anim: { kind: t.axis.mode === "estimate" ? "pulse" : "drop", key: "truth-" + f + "-" + x, delay: w * 140 } }), r.push({ t: "text", x: h, y: e - 18, text: E(t, x), color: T, size: 14, anchor: "middle", bold: !0, halo: a.halo, role: "axis-truth-label" });
  }), r;
}
function Lt(t, o, { key: i, shiftKey: s }) {
  const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o), l = n ? n[2] : /^card-(.+)$/.exec(o)?.[1], e = l ? t.cards.find((p) => p.id === l) : void 0;
  if (!e || H(t).has(e.id)) return null;
  const c = (s ? 10 : 1) * (i === "ArrowLeft" ? -1 : i === "ArrowRight" ? 1 : 0);
  if (e.range && n && (n[1] === "lo" || n[1] === "hi") && c) {
    const [p, a] = e.range, m = R(t, n[1] === "lo" ? p : a, c);
    return [{ kind: "set_value", card: { id: e.id }, low: n[1] === "lo" ? Math.min(m, a) : p, high: n[1] === "hi" ? Math.max(m, p) : a }];
  }
  if (c && e.at !== void 0)
    return e.range ? [{ kind: "set_value", card: { id: e.id }, low: R(t, e.range[0], c), high: R(t, e.range[1], c) }] : [{ kind: "place_card", card: { id: e.id }, at: R(t, e.at, c) }];
  if (i === "Enter" && e.at === void 0) return [{ kind: "place_card", card: { id: e.id }, at: Z(t.axis, 0.5) }];
  const r = t.axis.rows;
  if (r && e.at !== void 0 && (i === "ArrowUp" || i === "ArrowDown")) {
    const p = r.findIndex((m) => m.id === e.row), a = r[Math.min(r.length - 1, Math.max(0, p + (i === "ArrowUp" ? -1 : 1)))];
    return a.id === e.row ? null : [{ kind: "place_card", card: { id: e.id }, at: e.at, row: { id: a.id } }];
  }
  return (i === "Escape" || i === "Backspace") && e.at !== void 0 ? [{ kind: "place_card", card: { id: e.id }, tray: !0 }] : null;
}
const Nt = {
  laneCues: !1,
  places: (t, o) => N(t, o),
  notes: (t, o, i, s) => st(N(t, o).parts, t, i, s),
  editsBetween: Wt,
  layer: (t) => pt(t, (o, i) => Bt(o, i)),
  chooser: (t, o, i, s) => Rt(t, o, i, s),
  refusalAt(t, o) {
    const i = t.cards.find((s) => s.id === o);
    return i && H(t).has(o) ? { laneId: i.laneId, reason: "“" + i.label + "” is an anchor: it stays put." } : null;
  },
  handleDrag(t, o, i, s) {
    const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o);
    if (!n) return null;
    if (n[1] === "lo" || n[1] === "hi") return _t(t, n[1], n[2], i, s);
    const l = Ht(t, n[1] === "dec" ? -1 : 1, n[2]);
    return l ? () => l() : null;
  },
  keyEdit: Lt,
  cardKeys: "Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.",
  cardName(t, o) {
    const i = t.cards.find((e) => e.id === o);
    if (!i) return null;
    const s = i.label || "Empty chip", n = H(t).has(i.id), l = i.row && t.axis?.rows?.find((e) => e.id === i.row)?.label;
    return i.range ? s + ", " + E(t, i.range[0]) + " to " + E(t, i.range[1]) + ". Left and Right move the range; its two ends move on their own." : i.at !== void 0 ? s + ", at " + E(t, i.at) + (l ? " on " + l : "") + (n ? ": an anchor, it stays put." : ". Left and Right move it along the line, Shift for ten steps" + (t.axis?.rows ? "; Up and Down change its row" : "") + "; Escape takes it back to the tray.") : s + ", in " + t.lanes[1].label + ". Enter puts it on the middle of the line.";
  },
  cardOfPart: (t, o) => {
    const i = /^(?:card|handle-(?:lo|hi|dec|inc))-(.+)$/.exec(o);
    return i && t.cards.some((s) => s.id === i[1]) ? i[1] : null;
  },
  label(t, o) {
    const i = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o), s = i ? t.cards.find((n) => n.id === i[2]) : void 0;
    return !i || !s ? null : i[1] === "lo" || i[1] === "hi" ? (i[1] === "lo" ? "Low end" : "High end") + " of " + s.label + ", " + E(t, s.range[i[1] === "lo" ? 0 : 1]) + ". Left and Right move it." : (i[1] === "dec" ? "Lower " : "Raise ") + s.label + (s.at !== void 0 ? ", now " + E(t, s.at) : "") + ".";
  }
};
rt("axis", Nt);
export {
  Rt as axisDragBehavior,
  Wt as axisEditsBetween,
  Tt as axisInk,
  Nt as axisKit,
  N as axisLayout,
  Bt as paintAxis
};
