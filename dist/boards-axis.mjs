import { partNotes as ht, workshopEditsBetween as dt, registerBoardKit as ft } from "./boards.mjs";
import { axisText as A, axisLocked as N, axisPlace as J, axisValueOfX as I, axisSetRange as $, axisAreas as xt, axisRules as Z, axisX as j, axisSnap as L, axisTicks as ut, axisAnswered as pt, axisHistogram as wt, axisStep as gt, closenessInk as mt } from "./workshop-axis.mjs";
import { axisValueAt as it, axisDistance as yt } from "./workshop-learn.mjs";
import { createBoardLayer as vt, tallyRule as at, revealRule as b, axisAnswerCards as kt, layerInk as P, boardPalette as Mt, mix as tt, readableOn as X, contrast as et } from "./workshop-model.mjs";
const St = "var(--slatebox-board-shift, #a855f7)", Et = "var(--slatebox-board-bin, #7fa6c4)", Tt = 1600, st = 90, At = 120, Ht = 168, zt = 60, nt = 104, T = 86, Rt = 40, _t = 1.35;
function Lt(t) {
  const s = t.appearance?.palette;
  if (!s) return { ink: P.canvasInk, week: P.week, bar: P.bar, faint: P.faint, halo: P.halo, bin: Et, shift: St, close: { ...mt } };
  const a = Mt(s).column, n = (...c) => {
    const o = X(a, ...c);
    return et(o, a) >= 4.5 ? o : X(a, "#111111", "#ffffff");
  }, l = (...c) => {
    const o = X(a, ...c);
    return et(o, a) >= 3 ? o : n(s.ink, s.paper);
  }, e = n(s.ink, s.paper);
  return {
    ink: e,
    halo: a,
    faint: tt(a, e, 0.25),
    week: tt(a, e, 0.5),
    bar: l(s.accent, e),
    bin: l("#7fa6c4", "#3f6f8e"),
    shift: n("#c4a1ff", "#7e22ce"),
    close: { full: n("#6fd0a4", "#1f7a5c"), half: n("#f6cf86", "#a15c07"), off: n("#ff9a62", "#b93c0b") }
  };
}
const ot = (t) => new Set(kt(t)), Nt = (t) => at(t)?.as === "distribution";
function Wt(t, s, i, a) {
  const n = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const e of s) (l.get(e.row ?? "") ?? l.set(e.row ?? "", []).get(e.row ?? "")).push(e);
  for (const e of l.values()) {
    const c = [];
    for (const o of [...e].sort((r, m) => r.at - m.at || r.id.localeCompare(m.id))) {
      const r = j(t, o.at, i, st);
      let m = 0;
      for (; c.some((h) => h.level === m && Math.abs(h.x - r) < a + 6); ) m++;
      c.push({ x: r, level: m }), n.set(o.id, m);
    }
  }
  return n;
}
function Y(t, s = {}) {
  const i = t.axis, a = !!s.narrow, n = a ? Math.max(300, s.width ?? 390) : Tt, l = a ? 36 : st, e = s.lesson && !a ? _t : 1, c = (u) => Math.round(u * e), o = a ? 112 : c(Ht), r = a ? 52 : c(zt), m = a ? 12 : c(14), h = c(Rt), { line: y, tray: v } = xt(t), g = [], k = t.cards.filter((u) => u.laneId === y && u.at !== void 0), f = Wt(t, k.filter((u) => !u.range), n, o), p = i.rows ?? [{ id: "", label: "" }], w = (u) => Math.max(0, ...k.filter((S) => (S.row ?? "") === u).map((S) => f.get(S.id) ?? 0)), x = [];
  let d = h + (i.anchors?.length ? c(30) : 0);
  for (const u of p) {
    const S = c(At) + w(u.id) * (r + 6);
    x.push({ id: u.id, top: d, height: S }), d += S;
  }
  const M = d + 14, E = Nt(t) ? M + c(104) : null, H = E !== null ? E + T + 36 : M + c(54), z = ot(t), W = a ? t.cards.filter((u) => z.has(u.id)) : [], V = H, R = V + W.length * 56 + (W.length ? 10 : 0);
  g.push({ name: "column-" + y, x: 0, y: 0, width: n, height: E !== null ? E + T + 28 : M + 44, fill: "transparent", lineWidth: 0 }), g.push({ name: "lane-" + y, x: 8, y: 4, width: Math.min(c(360), n - 16), height: h - 8, text: t.lanes[0].label, fill: "transparent", lineWidth: 0, fontSize: c(15) }), g.push({ name: "caption-" + y, x: n - 220, y: 4, width: 212, height: h - 8, text: Z.caption(t, y), fill: "transparent", lineWidth: 0, fontSize: c(14), ...e > 1 && { textXAlign: "right" } });
  for (const u of k) {
    const S = x.find((D) => D.id === (u.row ?? "")) ?? x[0], C = f.get(u.id) ?? 0, O = S.top + S.height - r - 26 - C * (r + 6);
    if (u.range) {
      const D = j(t, u.range[0], n, l), K = j(t, u.range[1], n, l), ct = Math.min(D, K - 64 / 2), Q = Math.max(64, K - D);
      g.push({ name: "card-" + u.id, x: Math.min(ct, n - l - Q), y: O, width: Q, height: r, text: u.label + `
` + A(t, u.range[0]) + " to " + A(t, u.range[1]), fontSize: m });
      const q = M + 18 - (O - 4);
      g.push({ name: "handle-lo-" + u.id, x: D - 22, y: O - 4, width: 44, height: q }), g.push({ name: "handle-hi-" + u.id, x: K - 22, y: O - 4, width: 44, height: q });
      continue;
    }
    const lt = j(t, u.at, n, l);
    g.push({
      name: "card-" + u.id,
      x: lt - o / 2,
      y: O,
      width: o,
      height: r,
      text: u.label + `
` + A(t, u.at),
      fontSize: m,
      ...N(t).has(u.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
    });
  }
  W.forEach((u, S) => {
    const C = V + S * 56;
    g.push({ name: "handle-dec-" + u.id, x: 8, y: C, width: 44, height: 44 }), g.push({ name: "handle-inc-" + u.id, x: n - 52, y: C, width: 44, height: 44 });
  });
  const U = t.cards.filter((u) => u.laneId === v), B = c(38);
  g.push({ name: "column-" + v, x: 0, y: R, width: n, height: nt, fill: "transparent", line: "#c9c2b2", lineWidth: 1, borderStyle: "dashed" }), g.push({ name: "lane-" + v, x: 12, y: R + 6, width: 200, height: B - 10, text: t.lanes[1].label, fill: "transparent", lineWidth: 0, fontSize: c(14) }), g.push({ name: "caption-" + v, x: 216, y: R + 6, width: 200, height: B - 10, text: Z.caption(t, v), fill: "transparent", lineWidth: 0, fontSize: c(13) });
  const F = Math.max(1, Math.floor((n - 24) / (o + 12)));
  U.forEach((u, S) => {
    g.push({ name: "card-" + u.id, x: 12 + S % F * (o + 12), y: R + B + Math.floor(S / F) * (r + 8), width: o, height: r, text: u.label, fontSize: m });
  });
  const rt = Math.max(1, Math.ceil(U.length / F)), G = R + (s.lesson && !U.length ? B + 14 : Math.max(c(nt), B + rt * (r + 8)));
  return g.find((u) => u.name === "column-" + v).height = G - R, { parts: g, width: n, height: G, lineY: M, pad: l, bands: x, histTop: E, trayTop: R, r: c, nameH: h };
}
const Bt = (t) => gt(t), _ = (t, s, i) => {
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
  return L(t, s + i * Bt(t));
};
function Ot(t, s, i, a = {}) {
  const n = t.cards.find((o) => o.id === s);
  if (!n || N(t).has(s)) return null;
  const l = Y(t, a), e = l.parts.find((o) => o.name === "card-" + s), c = l.lineY + 60;
  return (o) => {
    const r = { x: o.x - i.x + e.width / 2, y: o.y - i.y + e.height / 2 };
    if (r.y > c && !(l.histTop !== null && r.y < l.histTop + T)) return n.at === void 0 ? t : J(t, s, null);
    if (n.range) {
      const y = I(t, e.x + e.width / 2, l.width, l.pad), v = I(t, r.x, l.width, l.pad), g = t.axis, [k, f] = n.range, p = g.scale === "log" ? (d) => d * (v / y) : (d) => d + (v - y);
      let w = p(k), x = p(f);
      return w < g.min && (x = g.scale === "log" ? x * g.min / w : x + g.min - w, w = g.min), x > g.max && (w = g.scale === "log" ? w * g.max / x : w - (x - g.max), x = g.max), $(t, s, w, x);
    }
    const m = I(t, r.x, l.width, l.pad), h = t.axis.rows ? l.bands.reduce((y, v) => Math.abs(v.top + v.height / 2 - r.y) < Math.abs(y.top + y.height / 2 - r.y) ? v : y).id : void 0;
    return J(t, s, m, h);
  };
}
function Dt(t, s, i, a, n) {
  const l = t.cards.find((m) => m.id === i);
  if (!l?.range) return null;
  const e = Y(t, n), c = e.parts.find((m) => m.name === "handle-" + s + "-" + i), o = t.behaviour?.rules.find((m) => m.kind === "rangeWidth" && m.on), r = t.axis;
  return (m) => {
    let h = L(t, I(t, m.x - a.x + c.width / 2, e.width, e.pad));
    const [y, v] = l.range;
    let g;
    s === "lo" && h > v && (h = v, g = "The low end stays at or below the high end."), s === "hi" && h < y && (h = y, g = "The high end stays at or above the low end.");
    const k = s === "lo" ? v : y, f = yt(r, h, k), p = (x) => r.scale === "log" ? s === "lo" ? k / 10 ** x : k * 10 ** x : s === "lo" ? k - x : k + x;
    return o?.max !== void 0 && f > o.max && (h = L(t, p(o.max)), g = "This range is as wide as the board allows: commit to a narrower band."), o?.min !== void 0 && f < o.min && (h = L(t, p(o.min)), g = "This range is as narrow as the board allows."), { next: s === "lo" ? $(t, i, h, v) : $(t, i, y, h), ...g && { clampedReason: g } };
  };
}
function Pt(t, s, i) {
  const a = t.cards.find((o) => o.id === i);
  if (!a || N(t).has(i)) return null;
  const n = t.axis, l = a.at ?? it(n, 0.5), e = a.at === void 0 ? L(t, l) : _(t, l, s), c = a.range ? $(t, i, _(t, a.range[0], s), _(t, a.range[1], s)) : J(t, i, e);
  return () => ({ next: c });
}
function jt(t, s) {
  const i = [];
  let a = t;
  for (const n of s.cards) {
    const l = t.cards.find((e) => e.id === n.id);
    l && (l.at === n.at && l.row === n.row && l.laneId === n.laneId && JSON.stringify(l.range) === JSON.stringify(n.range) || (n.at === void 0 ? i.push({ kind: "place_card", card: { id: n.id }, tray: !0 }) : n.range ? i.push({ kind: "set_value", card: { id: n.id }, low: n.range[0], high: n.range[1] }) : i.push({ kind: "place_card", card: { id: n.id }, at: n.at, ...n.row !== void 0 && n.row !== l.row && { row: { id: n.row } } }), a = { ...a, cards: a.cards.map((e) => e.id === n.id ? n : e) }));
  }
  return [...i, ...dt(a, s)];
}
function Yt(t, s) {
  const i = t.axis, a = Y(t, s.layout), { width: n, pad: l, lineY: e } = a, c = a.r, o = (f) => j(t, f, n, l), r = [], m = ot(t), h = Lt(t);
  r.push({ t: "line", x1: l, y1: e, x2: n - l, y2: e, color: h.ink, width: 4, role: "axis-line" });
  for (const f of ut(t))
    r.push({ t: "line", x1: o(f.at), y1: e - (f.major ? 10 : 6), x2: o(f.at), y2: e + (f.major ? 10 : 6), color: h.ink, width: f.major ? 2 : 1 }), f.major && r.push({ t: "text", x: o(f.at), y: e + c(30) + 4, text: f.text, color: h.ink, size: s.layout?.narrow ? 12 : c(15), anchor: "middle", role: "axis-tick" });
  i.labels && (r.push({ t: "text", x: l, y: e - 18, text: i.labels[0], color: h.ink, size: c(16), anchor: "start", bold: !0, role: "axis-end" }), r.push({ t: "text", x: n - l, y: e - 18, text: i.labels[1], color: h.ink, size: c(16), anchor: "end", bold: !0, role: "axis-end" }));
  for (const f of i.anchors ?? [])
    r.push({ t: "line", x1: o(f.at), y1: a.nameH + c(22), x2: o(f.at), y2: e, color: h.week, width: 2, dash: "5 5", role: "axis-anchor" }), r.push({ t: "rect", x: o(f.at) - 7, y: e - 7, w: 14, h: 14, rx: 3, color: h.week }), r.push({ t: "text", x: o(f.at), y: a.nameH + c(14), text: f.label, color: h.ink, size: c(14), anchor: "middle", halo: h.halo });
  for (const f of a.parts) {
    if (!f.name.startsWith("card-")) continue;
    const p = t.cards.find((w) => "card-" + w.id === f.name);
    if (p.at !== void 0) {
      if (p.range) {
        r.push({ t: "rect", x: o(p.range[0]), y: e - 6, w: Math.max(2, o(p.range[1]) - o(p.range[0])), h: 12, rx: 6, color: h.bar, opacity: 0.55, role: "axis-range" });
        for (const w of ["lo", "hi"]) {
          const x = a.parts.find((d) => d.name === "handle-" + w + "-" + p.id);
          x && (r.push({ t: "rect", x: x.x + x.width / 2 - 5, y: f.y + 8, w: 10, h: f.height - 16, rx: 5, color: h.bar, role: "grip-" + w }), r.push({ t: "rect", x: o(p.range[w === "lo" ? 0 : 1]) - 5, y: e - 11, w: 10, h: 22, rx: 5, color: h.bar, role: "grip-" + w + "-line" }));
        }
        continue;
      }
      r.push({ t: "line", x1: o(p.at), y1: f.y + f.height, x2: o(p.at), y2: e, color: h.ink, width: 2, role: "axis-stem" }), r.push({ t: "rect", x: o(p.at) - 6, y: e - 6, w: 12, h: 12, rx: 6, color: m.has(p.id) ? h.bar : h.week });
    }
  }
  const y = at(t), v = t.tally?.viewer === "host", g = y && (y.show === "always" || v || y.show === "after-answer" && pt(t));
  if (a.histTop !== null && t.tally?.as === "distribution" && g) {
    const f = a.histTop;
    for (const d of wt(t, n, l, T))
      d.h > 0 && r.push({ t: "rect", x: d.x + 2, y: f + T - d.h, w: Math.max(1, d.w - 4), h: d.h, rx: 3, color: h.bin, opacity: 0.6, role: "axis-bin", anim: { kind: "drop", key: "bin-" + d.x, delay: 30 } });
    r.push({ t: "line", x1: l, y1: f + T, x2: n - l, y2: f + T, color: h.faint, width: 1 });
    const p = [], w = t.cards.find((d) => m.has(d.id) && d.at !== void 0);
    w && p.push({ at: w.range ? (w.range[0] + w.range[1]) / 2 : w.at, text: "you", color: h.shift }), t.tally.median !== void 0 && p.push({ at: t.tally.median, text: "class median", color: h.ink });
    const x = s.release?.truth;
    if (x?.t === "values" && b(t)?.truth) for (const d of Object.values(x.at)) p.push({ at: d, text: "truth", color: h.close.full });
    p.forEach((d, M) => {
      r.push({ t: "line", x1: o(d.at), y1: f - 4 - M * c(17) + 2, x2: o(d.at), y2: f + T, color: d.color, width: 2, dash: d.text === "class median" ? "6 4" : void 0, role: "axis-mark-" + d.text.replace(" ", "-") }), r.push({ t: "text", x: o(d.at), y: f - 8 - M * c(17), text: d.text, color: d.color, size: c(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-label" });
    }), r.push({ t: "text", x: n - l, y: f + T + c(20), text: t.tally.n + (t.tally.n === 1 ? " answer" : " answers"), color: h.ink, size: c(13), anchor: "end" });
  }
  for (const [f, p] of Object.entries(s.earlier ?? {})) {
    const w = t.cards.find((H) => H.id === f);
    if (!w || w.at === void 0 || !Number.isFinite(p)) continue;
    const x = o(p), d = o(w.at), M = e - 40;
    if (r.push({ t: "rect", x: x - 7, y: e - 7, w: 14, h: 14, rx: 7, color: h.week, role: "axis-earlier" }), Math.abs(d - x) > 8) {
      const H = "M" + x + " " + (e - 8) + " C" + x + " " + M + " " + d + " " + M + " " + (d - Math.sign(d - x) * 10) + " " + (e - 14);
      r.push({ t: "path", d: H, color: h.shift, width: 3, role: "axis-shift", arrow: { x: d - Math.sign(d - x) * 6, y: e - 10, angle: d > x ? 60 : 120 }, anim: { kind: "draw", key: "shift-" + f + "-" + p + "-" + w.at } });
    }
    const E = i.scale === "log" ? "×" + Number((w.at / p).toPrecision(2)) : (w.at - p >= 0 ? "+" : "−") + Number(Math.abs(w.at - p).toPrecision(3));
    r.push({ t: "text", x: (x + d) / 2, y: M - 6, text: Math.abs(d - x) > 8 ? "You moved " + E : "You stayed put", color: h.shift, size: c(15), anchor: "middle", bold: !0, halo: h.halo, role: "axis-shift-label" });
  }
  const k = s.release?.truth;
  return k?.t === "values" && b(t)?.truth && Object.keys(k.at).sort((p, w) => k.at[p] - k.at[w]).forEach((p, w) => {
    const x = k.at[p], d = o(x), M = k.close[p] ?? "off", E = h.close[M], H = t.cards.find((W) => W.id === p), z = H?.range ? void 0 : H?.at;
    z !== void 0 && Math.abs(o(z) - d) > 2 && r.push({
      t: "path",
      d: "M" + o(z) + " " + (e + 16) + " Q" + (o(z) + d) / 2 + " " + (e + 40) + " " + d + " " + (e + 16),
      color: E,
      width: 3,
      role: "axis-drift-" + M,
      arrow: { x: d, y: e + 16, angle: d > o(z) ? -30 : 210 },
      anim: { kind: "draw", key: "drift-" + p + "-" + z + "-" + x, delay: 160 + w * 140 }
    }), r.push({ t: "rect", x: d - 9, y: e - 9, w: 18, h: 18, rx: 9, color: E, role: "axis-truth", anim: { kind: t.axis.mode === "estimate" ? "pulse" : "drop", key: "truth-" + p + "-" + x, delay: w * 140 } }), r.push({ t: "text", x: d, y: e - 18, text: A(t, x), color: E, size: c(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-truth-label" });
  }), r;
}
function Ct(t, s, { key: i, shiftKey: a }) {
  const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s), l = n ? n[2] : /^card-(.+)$/.exec(s)?.[1], e = l ? t.cards.find((r) => r.id === l) : void 0;
  if (!e || N(t).has(e.id)) return null;
  const c = (a ? 10 : 1) * (i === "ArrowLeft" ? -1 : i === "ArrowRight" ? 1 : 0);
  if (e.range && n && (n[1] === "lo" || n[1] === "hi") && c) {
    const [r, m] = e.range, h = _(t, n[1] === "lo" ? r : m, c);
    return [{ kind: "set_value", card: { id: e.id }, low: n[1] === "lo" ? Math.min(h, m) : r, high: n[1] === "hi" ? Math.max(h, r) : m }];
  }
  if (c && e.at !== void 0)
    return e.range ? [{ kind: "set_value", card: { id: e.id }, low: _(t, e.range[0], c), high: _(t, e.range[1], c) }] : [{ kind: "place_card", card: { id: e.id }, at: _(t, e.at, c) }];
  if (i === "Enter" && e.at === void 0) return [{ kind: "place_card", card: { id: e.id }, at: it(t.axis, 0.5) }];
  const o = t.axis.rows;
  if (o && e.at !== void 0 && (i === "ArrowUp" || i === "ArrowDown")) {
    const r = o.findIndex((h) => h.id === e.row), m = o[Math.min(o.length - 1, Math.max(0, r + (i === "ArrowUp" ? -1 : 1)))];
    return m.id === e.row ? null : [{ kind: "place_card", card: { id: e.id }, at: e.at, row: { id: m.id } }];
  }
  return (i === "Escape" || i === "Backspace") && e.at !== void 0 ? [{ kind: "place_card", card: { id: e.id }, tray: !0 }] : null;
}
const It = {
  laneCues: !1,
  places: (t, s) => Y(t, s),
  notes: (t, s, i, a) => ht(Y(t, s).parts, t, i, a),
  editsBetween: jt,
  layer: (t) => vt(t, (s, i) => Yt(s, i)),
  chooser: (t, s, i, a) => Ot(t, s, i, a),
  refusalAt(t, s) {
    const i = t.cards.find((a) => a.id === s);
    return i && N(t).has(s) ? { laneId: i.laneId, reason: "“" + i.label + "” is an anchor: it stays put." } : null;
  },
  handleDrag(t, s, i, a) {
    const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s);
    if (!n) return null;
    if (n[1] === "lo" || n[1] === "hi") return Dt(t, n[1], n[2], i, a);
    const l = Pt(t, n[1] === "dec" ? -1 : 1, n[2]);
    return l ? () => l() : null;
  },
  keyEdit: Ct,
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
ft("axis", It);
export {
  Ot as axisDragBehavior,
  jt as axisEditsBetween,
  Lt as axisInk,
  It as axisKit,
  Y as axisLayout,
  Yt as paintAxis
};
