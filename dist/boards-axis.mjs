import { partNotes as xt, workshopEditsBetween as ut, registerBoardKit as pt } from "./boards.mjs";
import { axisText as R, axisLocked as O, axisPlace as G, axisValueOfX as I, axisSetRange as $, axisAreas as wt, axisRules as Z, axisX as D, axisSnap as N, axisTicks as gt, axisAnswered as mt, axisHistogram as yt, axisStep as vt, closenessInk as kt } from "./workshop-axis.mjs";
import { axisValueAt as it, axisDistance as Mt } from "./workshop-learn.mjs";
import { createBoardLayer as St, tallyRule as at, revealRule as b, axisAnswerCards as Et, layerInk as B, boardPalette as At, mix as tt, readableOn as X, contrast as et } from "./workshop-model.mjs";
const _t = "var(--slatebox-board-shift, #a855f7)", Rt = "var(--slatebox-board-bin, #7fa6c4)", Tt = 1600, st = 90, zt = 120, Ht = 168, Nt = 60, nt = 104, _ = 86, Lt = 40, Ot = 1.35, Pt = 1.5, Wt = 64;
function Bt(t) {
  const s = t.appearance?.palette;
  if (!s) return { ink: B.canvasInk, week: B.week, bar: B.bar, faint: B.faint, halo: B.halo, bin: Rt, shift: _t, close: { ...kt } };
  const a = At(s).column, n = (...l) => {
    const r = X(a, ...l);
    return et(r, a) >= 4.5 ? r : X(a, "#111111", "#ffffff");
  }, c = (...l) => {
    const r = X(a, ...l);
    return et(r, a) >= 3 ? r : n(s.ink, s.paper);
  }, e = n(s.ink, s.paper);
  return {
    ink: e,
    halo: a,
    faint: tt(a, e, 0.25),
    week: tt(a, e, 0.5),
    bar: c(s.accent, e),
    bin: c("#7fa6c4", "#3f6f8e"),
    shift: n("#c4a1ff", "#7e22ce"),
    close: { full: n("#6fd0a4", "#1f7a5c"), half: n("#f6cf86", "#a15c07"), off: n("#ff9a62", "#b93c0b") }
  };
}
const ot = (t) => new Set(Et(t)), Dt = (t) => at(t)?.as === "distribution";
function Yt(t, s, i, a) {
  const n = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  for (const e of s) (c.get(e.row ?? "") ?? c.set(e.row ?? "", []).get(e.row ?? "")).push(e);
  for (const e of c.values()) {
    const l = [];
    for (const r of [...e].sort((o, g) => o.at - g.at || o.id.localeCompare(g.id))) {
      const o = D(t, r.at, i, st);
      let g = 0;
      for (; l.some((h) => h.level === g && Math.abs(h.x - o) < a + 6); ) g++;
      l.push({ x: o, level: g }), n.set(r.id, g);
    }
  }
  return n;
}
function Y(t, s = {}) {
  const i = t.axis, a = !!s.narrow, n = a ? Math.max(300, s.width ?? 390) : Tt, c = a ? 36 : st, e = s.lesson ? a ? Pt : Ot : 1, l = (u) => Math.round(u * e), r = l(a ? 112 : Ht), o = l(a ? 52 : Nt), g = l(a ? 12 : 14), h = l(Lt), { line: y, tray: v } = wt(t), w = [], k = t.cards.filter((u) => u.laneId === y && u.at !== void 0), x = Yt(t, k.filter((u) => !u.range), n, r), p = i.rows ?? [{ id: "", label: "" }], m = (u) => Math.max(0, ...k.filter((S) => (S.row ?? "") === u).map((S) => x.get(S.id) ?? 0)), f = [];
  let d = h + (i.anchors?.length ? l(30) : 0);
  const M = !!s.lesson, T = M && a;
  for (const u of p) {
    const S = (T ? o + 34 : M ? o + 44 : l(zt)) + m(u.id) * (o + 6);
    f.push({ id: u.id, top: d, height: S }), d += S;
  }
  const A = d + 14, E = Dt(t) ? A + l(M ? Wt : 104) : null, L = t.cards.filter((u) => u.laneId === v), rt = M && L.length > 0, lt = E !== null && !rt ? E + _ + 36 : A + l(54), ct = ot(t), J = t.cards.filter((u) => ct.has(u.id)), U = a && !(T && J.length > 2) ? J : [], V = lt, z = V + U.length * 56 + (U.length ? 10 : 0);
  w.push({ name: "column-" + y, x: 0, y: 0, width: n, height: E !== null ? E + _ + 28 : A + 44, fill: "transparent", lineWidth: 0 }), w.push({ name: "lane-" + y, x: 8, y: 4, width: Math.min(l(360), n - 16), height: h - 8, text: t.lanes[0].label, fill: "transparent", lineWidth: 0, fontSize: l(15) }), w.push({ name: "caption-" + y, x: n - 220, y: 4, width: 212, height: h - 8, text: Z.caption(t, y), fill: "transparent", lineWidth: 0, fontSize: l(14), ...e > 1 && { textXAlign: "right" } });
  for (const u of k) {
    const S = f.find((W) => W.id === (u.row ?? "")) ?? f[0], j = x.get(u.id) ?? 0, C = S.top + S.height - o - 26 - j * (o + 6);
    if (u.range) {
      const W = D(t, u.range[0], n, c), K = D(t, u.range[1], n, c), ft = Math.min(W, K - 64 / 2), q = Math.max(64, K - W);
      w.push({ name: "card-" + u.id, x: Math.min(ft, n - c - q), y: C, width: q, height: o, text: u.label + `
` + R(t, u.range[0]) + " to " + R(t, u.range[1]), fontSize: g }), w.push({ name: "handle-lo-" + u.id, x: W - 22, y: C - 4, width: 44, height: o + 8 }), w.push({ name: "handle-hi-" + u.id, x: K - 22, y: C - 4, width: 44, height: o + 8 });
      continue;
    }
    const dt = D(t, u.at, n, c);
    w.push({
      name: "card-" + u.id,
      x: dt - r / 2,
      y: C,
      width: r,
      height: o,
      text: u.label + `
` + R(t, u.at),
      fontSize: g,
      ...O(t).has(u.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
    });
  }
  U.forEach((u, S) => {
    const j = V + S * 56;
    w.push({ name: "handle-dec-" + u.id, x: 8, y: j, width: 44, height: 44 }), w.push({ name: "handle-inc-" + u.id, x: n - 52, y: j, width: 44, height: 44 });
  });
  const P = l(38);
  w.push({ name: "column-" + v, x: 0, y: z, width: n, height: nt, fill: "transparent", line: "#c9c2b2", lineWidth: 1, borderStyle: "dashed" }), w.push({ name: "lane-" + v, x: 12, y: z + 6, width: 200, height: P - 10, text: t.lanes[1].label, fill: "transparent", lineWidth: 0, fontSize: l(14) }), w.push({ name: "caption-" + v, x: 216, y: z + 6, width: 200, height: P - 10, text: Z.caption(t, v), fill: "transparent", lineWidth: 0, fontSize: l(M ? 14 : 13) });
  const F = Math.max(1, Math.floor((n - 24) / (r + 12)));
  L.forEach((u, S) => {
    w.push({ name: "card-" + u.id, x: 12 + S % F * (r + 12), y: z + P + Math.floor(S / F) * (o + 8), width: r, height: o, text: u.label, fontSize: g });
  });
  const ht = Math.max(1, Math.ceil(L.length / F)), Q = z + (s.lesson && !L.length ? P + 14 : Math.max(l(nt), P + ht * (o + 8)));
  return w.find((u) => u.name === "column-" + v).height = Q - z, { parts: w, width: n, height: Q, lineY: A, pad: c, bands: f, histTop: E, trayTop: z, r: l, nameH: h };
}
const jt = (t) => vt(t), H = (t, s, i) => {
  const a = t.axis;
  if (a.scale === "log") {
    const n = N(t, s), c = Math.sign(i);
    let e = s, l = n, r = 0;
    for (let o = 0; o < 400 && r < Math.abs(i); o++) {
      e *= 10 ** (c * 0.05);
      const g = N(t, e);
      if (g !== l && (l = g, r++), e <= a.min || e >= a.max) break;
    }
    return l;
  }
  return N(t, s + i * jt(t));
};
function Ct(t, s, i, a = {}) {
  const n = t.cards.find((r) => r.id === s);
  if (!n || O(t).has(s)) return null;
  const c = Y(t, a), e = c.parts.find((r) => r.name === "card-" + s), l = c.lineY + 60;
  return (r) => {
    const o = { x: r.x - i.x + e.width / 2, y: r.y - i.y + e.height / 2 };
    if (o.y > l && !(c.histTop !== null && o.y < c.histTop + _)) return n.at === void 0 ? t : G(t, s, null);
    if (n.range) {
      const y = I(t, e.x + e.width / 2, c.width, c.pad), v = I(t, o.x, c.width, c.pad), w = t.axis, [k, x] = n.range, p = w.scale === "log" ? (d) => d * (v / y) : (d) => d + (v - y);
      let m = p(k), f = p(x);
      return m < w.min && (f = w.scale === "log" ? f * w.min / m : f + w.min - m, m = w.min), f > w.max && (m = w.scale === "log" ? m * w.max / f : m - (f - w.max), f = w.max), $(t, s, m, f);
    }
    const g = I(t, o.x, c.width, c.pad), h = t.axis.rows ? c.bands.reduce((y, v) => Math.abs(v.top + v.height / 2 - o.y) < Math.abs(y.top + y.height / 2 - o.y) ? v : y).id : void 0;
    return G(t, s, g, h);
  };
}
function It(t, s, i, a, n) {
  const c = t.cards.find((g) => g.id === i);
  if (!c?.range) return null;
  const e = Y(t, n), l = e.parts.find((g) => g.name === "handle-" + s + "-" + i), r = t.behaviour?.rules.find((g) => g.kind === "rangeWidth" && g.on), o = t.axis;
  return (g) => {
    let h = N(t, I(t, g.x - a.x + l.width / 2, e.width, e.pad));
    const [y, v] = c.range;
    let w;
    s === "lo" && h > v && (h = v, w = "The low end stays at or below the high end."), s === "hi" && h < y && (h = y, w = "The high end stays at or above the low end.");
    const k = s === "lo" ? v : y, x = Mt(o, h, k), p = (f) => o.scale === "log" ? s === "lo" ? k / 10 ** f : k * 10 ** f : s === "lo" ? k - f : k + f;
    return r?.max !== void 0 && x > r.max && (h = N(t, p(r.max)), w = "This range is as wide as the board allows: commit to a narrower band."), r?.min !== void 0 && x < r.min && (h = N(t, p(r.min)), w = "This range is as narrow as the board allows."), { next: s === "lo" ? $(t, i, h, v) : $(t, i, y, h), ...w && { clampedReason: w } };
  };
}
function $t(t, s, i) {
  const a = t.cards.find((r) => r.id === i);
  if (!a || O(t).has(i)) return null;
  const n = t.axis, c = a.at ?? it(n, 0.5), e = a.at === void 0 ? N(t, c) : H(t, c, s), l = a.range ? $(t, i, H(t, a.range[0], s), H(t, a.range[1], s)) : G(t, i, e);
  return () => ({ next: l });
}
function Ut(t, s) {
  const i = [];
  let a = t;
  for (const n of s.cards) {
    const c = t.cards.find((e) => e.id === n.id);
    c && (c.at === n.at && c.row === n.row && c.laneId === n.laneId && JSON.stringify(c.range) === JSON.stringify(n.range) || (n.at === void 0 ? i.push({ kind: "place_card", card: { id: n.id }, tray: !0 }) : n.range ? i.push({ kind: "set_value", card: { id: n.id }, low: n.range[0], high: n.range[1] }) : i.push({ kind: "place_card", card: { id: n.id }, at: n.at, ...n.row !== void 0 && n.row !== c.row && { row: { id: n.row } } }), a = { ...a, cards: a.cards.map((e) => e.id === n.id ? n : e) }));
  }
  return [...i, ...ut(a, s)];
}
function Ft(t, s) {
  const i = t.axis, a = Y(t, s.layout), { width: n, pad: c, lineY: e } = a, l = a.r, r = (x) => D(t, x, n, c), o = [], g = ot(t), h = Bt(t);
  o.push({ t: "line", x1: c, y1: e, x2: n - c, y2: e, color: h.ink, width: 4, role: "axis-line" });
  for (const x of gt(t))
    o.push({ t: "line", x1: r(x.at), y1: e - (x.major ? 10 : 6), x2: r(x.at), y2: e + (x.major ? 10 : 6), color: h.ink, width: x.major ? 2 : 1 }), x.major && o.push({ t: "text", x: r(x.at), y: e + l(30) + 4, text: x.text, color: h.ink, size: s.layout?.narrow ? l(12) : l(15), anchor: "middle", role: "axis-tick" });
  i.labels && (o.push({ t: "text", x: c, y: e - 18, text: i.labels[0], color: h.ink, size: l(16), anchor: "start", bold: !0, role: "axis-end" }), o.push({ t: "text", x: n - c, y: e - 18, text: i.labels[1], color: h.ink, size: l(16), anchor: "end", bold: !0, role: "axis-end" }));
  for (const x of i.anchors ?? [])
    o.push({ t: "line", x1: r(x.at), y1: a.nameH + l(22), x2: r(x.at), y2: e, color: h.week, width: 2, dash: "5 5", role: "axis-anchor" }), o.push({ t: "rect", x: r(x.at) - 7, y: e - 7, w: 14, h: 14, rx: 3, color: h.week }), o.push({ t: "text", x: r(x.at), y: a.nameH + l(14), text: x.label, color: h.ink, size: l(14), anchor: "middle", halo: h.halo });
  for (const x of a.parts) {
    if (!x.name.startsWith("card-")) continue;
    const p = t.cards.find((m) => "card-" + m.id === x.name);
    if (p.at !== void 0) {
      if (p.range) {
        o.push({ t: "rect", x: r(p.range[0]), y: e - 6, w: Math.max(2, r(p.range[1]) - r(p.range[0])), h: 12, rx: 6, color: h.bar, opacity: 0.55, role: "axis-range" });
        for (const m of ["lo", "hi"]) {
          const f = a.parts.find((d) => d.name === "handle-" + m + "-" + p.id);
          f && o.push({ t: "rect", x: f.x + f.width / 2 - 5, y: f.y + 12, w: 10, h: f.height - 24, rx: 5, color: h.bar, role: "grip-" + m });
        }
        continue;
      }
      o.push({ t: "line", x1: r(p.at), y1: x.y + x.height, x2: r(p.at), y2: e, color: h.ink, width: 2, role: "axis-stem" }), o.push({ t: "rect", x: r(p.at) - 6, y: e - 6, w: 12, h: 12, rx: 6, color: g.has(p.id) ? h.bar : h.week });
    }
  }
  const y = at(t), v = t.tally?.viewer === "host", w = y && (y.show === "always" || v || y.show === "after-answer" && mt(t));
  if (a.histTop !== null && t.tally?.as === "distribution" && w) {
    const x = a.histTop;
    for (const d of yt(t, n, c, _))
      d.h > 0 && o.push({ t: "rect", x: d.x + 2, y: x + _ - d.h, w: Math.max(1, d.w - 4), h: d.h, rx: 3, color: h.bin, opacity: 0.6, role: "axis-bin", anim: { kind: "drop", key: "bin-" + d.x, delay: 30 } });
    o.push({ t: "line", x1: c, y1: x + _, x2: n - c, y2: x + _, color: h.faint, width: 1 });
    const p = [], m = t.cards.find((d) => g.has(d.id) && d.at !== void 0);
    m && p.push({ at: m.range ? (m.range[0] + m.range[1]) / 2 : m.at, text: "you", color: h.shift }), t.tally.median !== void 0 && p.push({ at: t.tally.median, text: "class median", color: h.ink });
    const f = s.release?.truth;
    if (f?.t === "values" && b(t)?.truth) for (const d of Object.values(f.at)) p.push({ at: d, text: "truth", color: h.close.full });
    p.forEach((d, M) => {
      o.push({ t: "line", x1: r(d.at), y1: x - 4 - M * l(17) + 2, x2: r(d.at), y2: x + _, color: d.color, width: 2, dash: d.text === "class median" ? "6 4" : void 0, role: "axis-mark-" + d.text.replace(" ", "-") }), o.push({ t: "text", x: r(d.at), y: x - 8 - M * l(17), text: d.text, color: d.color, size: l(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-label" });
    }), o.push({ t: "text", x: n - c, y: x + _ + l(20), text: t.tally.n + (t.tally.n === 1 ? " answer" : " answers"), color: h.ink, size: l(13), anchor: "end" });
  }
  for (const [x, p] of Object.entries(s.earlier ?? {})) {
    const m = t.cards.find((A) => A.id === x);
    if (!m || m.at === void 0 || !Number.isFinite(p)) continue;
    const f = r(p), d = r(m.at), M = e - 40;
    if (o.push({ t: "rect", x: f - 7, y: e - 7, w: 14, h: 14, rx: 7, color: h.week, role: "axis-earlier" }), Math.abs(d - f) > 8) {
      const A = "M" + f + " " + (e - 8) + " C" + f + " " + M + " " + d + " " + M + " " + (d - Math.sign(d - f) * 10) + " " + (e - 14);
      o.push({ t: "path", d: A, color: h.shift, width: 3, role: "axis-shift", arrow: { x: d - Math.sign(d - f) * 6, y: e - 10, angle: d > f ? 60 : 120 }, anim: { kind: "draw", key: "shift-" + x + "-" + p + "-" + m.at } });
    }
    const T = i.scale === "log" ? "×" + Number((m.at / p).toPrecision(2)) : (m.at - p >= 0 ? "+" : "−") + Number(Math.abs(m.at - p).toPrecision(3));
    o.push({ t: "text", x: (f + d) / 2, y: M - 6, text: Math.abs(d - f) > 8 ? "You moved " + T : "You stayed put", color: h.shift, size: l(15), anchor: "middle", bold: !0, halo: h.halo, role: "axis-shift-label" });
  }
  const k = s.release?.truth;
  return k?.t === "values" && b(t)?.truth && Object.keys(k.at).sort((p, m) => k.at[p] - k.at[m]).forEach((p, m) => {
    const f = k.at[p], d = r(f), M = k.close[p] ?? "off", T = h.close[M], A = t.cards.find((L) => L.id === p), E = A?.range ? void 0 : A?.at;
    E !== void 0 && Math.abs(r(E) - d) > 2 && o.push({
      t: "path",
      d: "M" + r(E) + " " + (e + 16) + " Q" + (r(E) + d) / 2 + " " + (e + 40) + " " + d + " " + (e + 16),
      color: T,
      width: 3,
      role: "axis-drift-" + M,
      arrow: { x: d, y: e + 16, angle: d > r(E) ? -30 : 210 },
      anim: { kind: "draw", key: "drift-" + p + "-" + E + "-" + f, delay: 160 + m * 140 }
    }), o.push({ t: "rect", x: d - 9, y: e - 9, w: 18, h: 18, rx: 9, color: T, role: "axis-truth", anim: { kind: t.axis.mode === "estimate" ? "pulse" : "drop", key: "truth-" + p + "-" + f, delay: m * 140 } }), o.push({ t: "text", x: d, y: e - 18, text: R(t, f), color: T, size: l(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-truth-label" });
  }), o;
}
function Kt(t, s, { key: i, shiftKey: a }) {
  const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s), c = n ? n[2] : /^card-(.+)$/.exec(s)?.[1], e = c ? t.cards.find((o) => o.id === c) : void 0;
  if (!e || O(t).has(e.id)) return null;
  const l = (a ? 10 : 1) * (i === "ArrowLeft" ? -1 : i === "ArrowRight" ? 1 : 0);
  if (e.range && n && (n[1] === "lo" || n[1] === "hi") && l) {
    const [o, g] = e.range, h = H(t, n[1] === "lo" ? o : g, l);
    return [{ kind: "set_value", card: { id: e.id }, low: n[1] === "lo" ? Math.min(h, g) : o, high: n[1] === "hi" ? Math.max(h, o) : g }];
  }
  if (l && e.at !== void 0)
    return e.range ? [{ kind: "set_value", card: { id: e.id }, low: H(t, e.range[0], l), high: H(t, e.range[1], l) }] : [{ kind: "place_card", card: { id: e.id }, at: H(t, e.at, l) }];
  if (i === "Enter" && e.at === void 0) return [{ kind: "place_card", card: { id: e.id }, at: it(t.axis, 0.5) }];
  const r = t.axis.rows;
  if (r && e.at !== void 0 && (i === "ArrowUp" || i === "ArrowDown")) {
    const o = r.findIndex((h) => h.id === e.row), g = r[Math.min(r.length - 1, Math.max(0, o + (i === "ArrowUp" ? -1 : 1)))];
    return g.id === e.row ? null : [{ kind: "place_card", card: { id: e.id }, at: e.at, row: { id: g.id } }];
  }
  return (i === "Escape" || i === "Backspace") && e.at !== void 0 ? [{ kind: "place_card", card: { id: e.id }, tray: !0 }] : null;
}
const Xt = {
  laneCues: !1,
  places: (t, s) => Y(t, s),
  notes: (t, s, i, a) => xt(Y(t, s).parts, t, i, a),
  editsBetween: Ut,
  layer: (t) => St(t, (s, i) => Ft(s, i)),
  chooser: (t, s, i, a) => Ct(t, s, i, a),
  refusalAt(t, s) {
    const i = t.cards.find((a) => a.id === s);
    return i && O(t).has(s) ? { laneId: i.laneId, reason: "“" + i.label + "” is an anchor: it stays put." } : null;
  },
  handleDrag(t, s, i, a) {
    const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s);
    if (!n) return null;
    if (n[1] === "lo" || n[1] === "hi") return It(t, n[1], n[2], i, a);
    const c = $t(t, n[1] === "dec" ? -1 : 1, n[2]);
    return c ? () => c() : null;
  },
  keyEdit: Kt,
  cardKeys: "Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.",
  cardName(t, s) {
    const i = t.cards.find((e) => e.id === s);
    if (!i) return null;
    const a = i.label || "Empty chip", n = O(t).has(i.id), c = i.row && t.axis?.rows?.find((e) => e.id === i.row)?.label;
    return i.range ? a + ", " + R(t, i.range[0]) + " to " + R(t, i.range[1]) + ". Left and Right move the range; its two ends move on their own." : i.at !== void 0 ? a + ", at " + R(t, i.at) + (c ? " on " + c : "") + (n ? ": an anchor, it stays put." : ". Left and Right move it along the line, Shift for ten steps" + (t.axis?.rows ? "; Up and Down change its row" : "") + "; Escape takes it back to the tray.") : a + ", in " + t.lanes[1].label + ". Enter puts it on the middle of the line.";
  },
  cardOfPart: (t, s) => {
    const i = /^(?:card|handle-(?:lo|hi|dec|inc))-(.+)$/.exec(s);
    return i && t.cards.some((a) => a.id === i[1]) ? i[1] : null;
  },
  label(t, s) {
    const i = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s), a = i ? t.cards.find((n) => n.id === i[2]) : void 0;
    return !i || !a ? null : i[1] === "lo" || i[1] === "hi" ? (i[1] === "lo" ? "Low end" : "High end") + " of " + a.label + ", " + R(t, a.range[i[1] === "lo" ? 0 : 1]) + ". Left and Right move it." : (i[1] === "dec" ? "Lower " : "Raise ") + a.label + (a.at !== void 0 ? ", now " + R(t, a.at) : "") + ".";
  }
};
pt("axis", Xt);
export {
  Ct as axisDragBehavior,
  Ut as axisEditsBetween,
  Bt as axisInk,
  Xt as axisKit,
  Y as axisLayout,
  Ft as paintAxis
};
