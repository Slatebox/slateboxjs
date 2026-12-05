import { partNotes as ut, workshopEditsBetween as pt, registerBoardKit as wt } from "./boards.mjs";
import { m as Zt } from "./boards.mjs";
import { axisText as E, axisLocked as _, axisAreas as st, axisPlace as G, axisValueOfX as U, axisSetRange as F, axisRules as tt, axisX as I, axisSnap as W, axisTicks as ot, axisAnswered as mt, axisHistogram as gt, axisStep as yt, closenessInk as kt } from "./workshop-axis.mjs";
import { axisValueAt as rt, axisDistance as vt } from "./workshop-learn.mjs";
import { createBoardLayer as Mt, tallyRule as lt, revealRule as et, axisAnswerCards as St, layerInk as C, boardPalette as Tt, mix as nt, readableOn as V, contrast as it } from "./workshop-model.mjs";
const At = "var(--slatebox-board-shift, #a855f7)", Et = "var(--slatebox-board-bin, #7fa6c4)", Ht = 1600, ct = 90, Rt = 120, zt = 168, _t = 60, at = 104, R = 86, Lt = 40, ht = 1.35;
function Bt(t) {
  const o = t.appearance?.palette;
  if (!o) return { ink: C.canvasInk, week: C.week, bar: C.bar, faint: C.faint, halo: C.halo, bin: Et, shift: At, close: { ...kt } };
  const s = Tt(o).column, e = (...c) => {
    const a = V(s, ...c);
    return it(a, s) >= 4.5 ? a : V(s, "#111111", "#ffffff");
  }, l = (...c) => {
    const a = V(s, ...c);
    return it(a, s) >= 3 ? a : e(o.ink, o.paper);
  }, n = e(o.ink, o.paper);
  return {
    ink: n,
    halo: s,
    faint: nt(s, n, 0.25),
    week: nt(s, n, 0.5),
    bar: l(o.accent, n),
    bin: l("#7fa6c4", "#3f6f8e"),
    shift: e("#c4a1ff", "#7e22ce"),
    close: { full: e("#6fd0a4", "#1f7a5c"), half: e("#f6cf86", "#a15c07"), off: e("#ff9a62", "#b93c0b") }
  };
}
const dt = (t) => new Set(St(t)), Nt = (t) => lt(t)?.as === "distribution", Wt = 44;
function Ot(t, o = {}) {
  const i = !!o.narrow, s = o.lesson && !i ? ht : 1, e = (y) => Math.round(y * s), l = i ? 12 : e(14), n = l * 1.3, c = 6, a = 0.8, r = t.cards;
  if (!r.length || t.axis.range) return null;
  const m = [t.axis.min, t.axis.max, ...ot(t).map((y) => y.at), ...r.flatMap((y) => y.at === void 0 ? [] : [y.at])], h = (y) => Math.max(0, ...y.map((M) => M.length)) * l * 0.56 + 10, v = Math.max(h(r.map((y) => y.label || " ")) + (c + n) / a, h(m.map((y) => E(t, y))) + (c + 2 * n) / a), k = Math.max(Wt / a, i ? 64 : e(84)), p = i ? 150 : e(200);
  if (v > p) return null;
  const A = Math.round(Math.max(k, v));
  return { width: A, height: Math.round(A * a), font: l };
}
function Pt(t, o, i, s) {
  const e = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const n of o) (l.get(n.row ?? "") ?? l.set(n.row ?? "", []).get(n.row ?? "")).push(n);
  for (const n of l.values()) {
    const c = [];
    for (const a of [...n].sort((r, m) => r.at - m.at || r.id.localeCompare(m.id))) {
      const r = I(t, a.at, i, ct);
      let m = 0;
      for (; c.some((h) => h.level === m && Math.abs(h.x - r) < s + 6); ) m++;
      c.push({ x: r, level: m }), e.set(a.id, m);
    }
  }
  return e;
}
function P(t, o = {}) {
  const i = t.axis, s = !!o.narrow, e = s ? Math.max(300, o.width ?? 390) : Ht, l = s ? 36 : ct, n = o.lesson && !s ? ht : 1, c = (u) => Math.round(u * n), a = s ? 112 : c(zt), r = s ? 52 : c(_t), m = s ? 12 : c(14), h = c(Lt), { line: v, tray: k } = st(t), p = [], A = t.cards.filter((u) => u.laneId === v && u.at !== void 0), y = Ot(t, o), M = Pt(t, A.filter((u) => !u.range), e, y ? y.width : a), d = i.rows ?? [{ id: "", label: "" }], x = (u) => Math.max(0, ...A.filter((T) => (T.row ?? "") === u).map((T) => M.get(T.id) ?? 0)), w = [];
  let g = h + (i.anchors?.length ? c(30) : 0);
  for (const u of d) {
    const T = c(Rt) + x(u.id) * ((y ? y.height : r) + 6);
    w.push({ id: u.id, top: g, height: T }), g += T;
  }
  const f = g + 14, S = Nt(t) ? f + c(104) : null, L = S !== null ? S + R + 36 : f + c(54), z = dt(t), H = s ? t.cards.filter((u) => z.has(u.id)) : [], K = L, B = K + H.length * 56 + (H.length ? 10 : 0);
  p.push({ name: "column-" + v, x: 0, y: 0, width: e, height: S !== null ? S + R + 28 : f + 44, fill: "transparent", lineWidth: 0 }), p.push({ name: "lane-" + v, x: 8, y: 4, width: Math.min(c(360), e - 16), height: h - 8, text: t.lanes[0].label, fill: "transparent", lineWidth: 0, fontSize: c(15) }), p.push({ name: "caption-" + v, x: e - 220, y: 4, width: 212, height: h - 8, text: tt.caption(t, v), fill: "transparent", lineWidth: 0, fontSize: c(14), ...n > 1 && { textXAlign: "right" } });
  for (const u of A) {
    const T = w.find((O) => O.id === (u.row ?? "")) ?? w[0], $ = M.get(u.id) ?? 0, D = T.top + T.height - r - 26 - $ * (r + 6);
    if (u.range) {
      const O = I(t, u.range[0], e, l), j = I(t, u.range[1], e, l), xt = Math.min(O, j - 64 / 2), q = Math.max(64, j - O);
      p.push({ name: "card-" + u.id, x: Math.min(xt, e - l - q), y: D, width: q, height: r, text: u.label + `
` + E(t, u.range[0]) + " to " + E(t, u.range[1]), fontSize: m });
      const b = f + 18 - (D - 4);
      p.push({ name: "handle-lo-" + u.id, x: O - 22, y: D - 4, width: 44, height: b }), p.push({ name: "handle-hi-" + u.id, x: j - 22, y: D - 4, width: 44, height: b });
      continue;
    }
    const Z = I(t, u.at, e, l);
    if (y) {
      const j = (T === w[w.length - 1] ? f - 2 : T.top + T.height - 10) - $ * (y.height + 6);
      p.push({
        name: "card-" + u.id,
        x: Z - y.width / 2,
        y: j - y.height,
        width: y.width,
        height: y.height,
        text: u.label + `
` + E(t, u.at),
        fontSize: y.font,
        marker: !0,
        textYAlign: "top",
        ..._(t).has(u.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
      });
      continue;
    }
    p.push({
      name: "card-" + u.id,
      x: Z - a / 2,
      y: D,
      width: a,
      height: r,
      text: u.label + `
` + E(t, u.at),
      fontSize: m,
      ..._(t).has(u.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
    });
  }
  H.forEach((u, T) => {
    const $ = K + T * 56;
    p.push({ name: "handle-dec-" + u.id, x: 8, y: $, width: 44, height: 44 }), p.push({ name: "handle-inc-" + u.id, x: e - 52, y: $, width: 44, height: 44 });
  });
  const X = t.cards.filter((u) => u.laneId === k), Y = c(38);
  p.push({ name: "column-" + k, x: 0, y: B, width: e, height: at, fill: "transparent", line: "#c9c2b2", lineWidth: 1, borderStyle: "dashed" }), p.push({ name: "lane-" + k, x: 12, y: B + 6, width: 200, height: Y - 10, text: t.lanes[1].label, fill: "transparent", lineWidth: 0, fontSize: c(14) }), p.push({ name: "caption-" + k, x: 216, y: B + 6, width: 200, height: Y - 10, text: tt.caption(t, k), fill: "transparent", lineWidth: 0, fontSize: c(13) });
  const J = Math.max(1, Math.floor((e - 24) / (a + 12)));
  X.forEach((u, T) => {
    p.push({ name: "card-" + u.id, x: 12 + T % J * (a + 12), y: B + Y + Math.floor(T / J) * (r + 8), width: a, height: r, text: u.label, fontSize: m });
  });
  const ft = Math.max(1, Math.ceil(X.length / J)), Q = B + (o.lesson && !X.length ? Y + 14 : Math.max(c(at), Y + ft * (r + 8)));
  return p.find((u) => u.name === "column-" + k).height = Q - B, { parts: p, width: e, height: Q, lineY: f, pad: l, bands: w, histTop: S, trayTop: B, r: c, nameH: h };
}
const Yt = (t) => yt(t), N = (t, o, i) => {
  const s = t.axis;
  if (s.scale === "log") {
    const e = W(t, o), l = Math.sign(i);
    let n = o, c = e, a = 0;
    for (let r = 0; r < 400 && a < Math.abs(i); r++) {
      n *= 10 ** (l * 0.05);
      const m = W(t, n);
      if (m !== c && (c = m, a++), n <= s.min || n >= s.max) break;
    }
    return c;
  }
  return W(t, o + i * Yt(t));
};
function $t(t, o, i, s = {}) {
  const e = t.cards.find((a) => a.id === o);
  if (!e || _(t).has(o)) return null;
  const l = P(t, s), n = l.parts.find((a) => a.name === "card-" + o), c = l.lineY + 60;
  return (a) => {
    const r = { x: a.x - i.x + n.width / 2, y: a.y - i.y + n.height / 2 };
    if (r.y > c && !(l.histTop !== null && r.y < l.histTop + R)) return e.at === void 0 ? t : G(t, o, null);
    if (e.range) {
      const v = U(t, n.x + n.width / 2, l.width, l.pad), k = U(t, r.x, l.width, l.pad), p = t.axis, [A, y] = e.range, M = p.scale === "log" ? (w) => w * (k / v) : (w) => w + (k - v);
      let d = M(A), x = M(y);
      return d < p.min && (x = p.scale === "log" ? x * p.min / d : x + p.min - d, d = p.min), x > p.max && (d = p.scale === "log" ? d * p.max / x : d - (x - p.max), x = p.max), F(t, o, d, x);
    }
    const m = U(t, r.x, l.width, l.pad), h = t.axis.rows ? l.bands.reduce((v, k) => Math.abs(k.top + k.height / 2 - r.y) < Math.abs(v.top + v.height / 2 - r.y) ? k : v).id : void 0;
    return G(t, o, m, h);
  };
}
function Dt(t, o, i, s, e) {
  const l = t.cards.find((m) => m.id === i);
  if (!l?.range) return null;
  const n = P(t, e), c = n.parts.find((m) => m.name === "handle-" + o + "-" + i), a = t.behaviour?.rules.find((m) => m.kind === "rangeWidth" && m.on), r = t.axis;
  return (m) => {
    let h = W(t, U(t, m.x - s.x + c.width / 2, n.width, n.pad));
    const [v, k] = l.range;
    let p;
    o === "lo" && h > k && (h = k, p = "The low end stays at or below the high end."), o === "hi" && h < v && (h = v, p = "The high end stays at or above the low end.");
    const A = o === "lo" ? k : v, y = vt(r, h, A), M = (x) => r.scale === "log" ? o === "lo" ? A / 10 ** x : A * 10 ** x : o === "lo" ? A - x : A + x;
    return a?.max !== void 0 && y > a.max && (h = W(t, M(a.max)), p = "This range is as wide as the board allows: commit to a narrower band."), a?.min !== void 0 && y < a.min && (h = W(t, M(a.min)), p = "This range is as narrow as the board allows."), { next: o === "lo" ? F(t, i, h, k) : F(t, i, v, h), ...p && { clampedReason: p } };
  };
}
function jt(t, o, i) {
  const s = t.cards.find((a) => a.id === i);
  if (!s || _(t).has(i)) return null;
  const e = t.axis, l = s.at ?? rt(e, 0.5), n = s.at === void 0 ? W(t, l) : N(t, l, o), c = s.range ? F(t, i, N(t, s.range[0], o), N(t, s.range[1], o)) : G(t, i, n);
  return () => ({ next: c });
}
function Ct(t, o) {
  const i = [];
  let s = t;
  for (const e of o.cards) {
    const l = t.cards.find((n) => n.id === e.id);
    l && (l.at === e.at && l.row === e.row && l.laneId === e.laneId && JSON.stringify(l.range) === JSON.stringify(e.range) || (e.at === void 0 ? i.push({ kind: "place_card", card: { id: e.id }, tray: !0 }) : e.range ? i.push({ kind: "set_value", card: { id: e.id }, low: e.range[0], high: e.range[1] }) : i.push({ kind: "place_card", card: { id: e.id }, at: e.at, ...e.row !== void 0 && e.row !== l.row && { row: { id: e.row } } }), s = { ...s, cards: s.cards.map((n) => n.id === e.id ? e : n) }));
  }
  return [...i, ...pt(s, o)];
}
function It(t, o) {
  const i = t.axis, s = P(t, o.layout), { width: e, pad: l, lineY: n } = s, c = s.r, a = (d) => I(t, d, e, l), r = [], m = dt(t), h = Bt(t), v = s.parts.filter((d) => d.marker), k = (d, x) => v.reduce((w, g) => d >= g.x - 4 && d <= g.x + g.width + 4 && w > g.y - 6 && w < g.y + g.height + 18 ? Math.min(w, g.y - 8) : w, x);
  r.push({ t: "line", x1: l, y1: n, x2: e - l, y2: n, color: h.ink, width: 4, role: "axis-line" });
  for (const d of ot(t))
    r.push({ t: "line", x1: a(d.at), y1: n - (d.major ? 10 : 6), x2: a(d.at), y2: n + (d.major ? 10 : 6), color: h.ink, width: d.major ? 2 : 1 }), d.major && r.push({ t: "text", x: a(d.at), y: n + c(30) + 4, text: d.text, color: h.ink, size: o.layout?.narrow ? 12 : c(15), anchor: "middle", role: "axis-tick" });
  i.labels && (r.push({ t: "text", x: l, y: n - 18, text: i.labels[0], color: h.ink, size: c(16), anchor: "start", bold: !0, role: "axis-end" }), r.push({ t: "text", x: e - l, y: n - 18, text: i.labels[1], color: h.ink, size: c(16), anchor: "end", bold: !0, role: "axis-end" }));
  for (const d of i.anchors ?? [])
    r.push({ t: "line", x1: a(d.at), y1: s.nameH + c(22), x2: a(d.at), y2: n, color: h.week, width: 2, dash: "5 5", role: "axis-anchor" }), r.push({ t: "rect", x: a(d.at) - 7, y: n - 7, w: 14, h: 14, rx: 3, color: h.week }), r.push({ t: "text", x: a(d.at), y: s.nameH + c(14), text: d.label, color: h.ink, size: c(14), anchor: "middle", halo: h.halo });
  for (const d of s.parts) {
    if (!d.name.startsWith("card-")) continue;
    const x = t.cards.find((w) => "card-" + w.id === d.name);
    if (x.at !== void 0) {
      if (x.range) {
        r.push({ t: "rect", x: a(x.range[0]), y: n - 6, w: Math.max(2, a(x.range[1]) - a(x.range[0])), h: 12, rx: 6, color: h.bar, opacity: 0.55, role: "axis-range" });
        for (const w of ["lo", "hi"]) {
          const g = s.parts.find((S) => S.name === "handle-" + w + "-" + x.id);
          if (!g) continue;
          r.push({ t: "rect", x: g.x + g.width / 2 - 5, y: d.y + 8, w: 10, h: d.height - 16, rx: 5, color: h.bar, role: "grip-" + w });
          const f = a(x.range[w === "lo" ? 0 : 1]);
          r.push({ t: "path", d: `M ${f - 9} ${n - 16} H ${f + 9} L ${f} ${n - 1} Z`, color: h.bar, fill: h.bar, width: 1.5, role: "grip-" + w + "-line" });
        }
        continue;
      }
      d.marker && d.y + d.height >= n - 4 || (r.push({ t: "line", x1: a(x.at), y1: d.y + d.height, x2: a(x.at), y2: n, color: h.ink, width: 2, role: "axis-stem" }), r.push({ t: "rect", x: a(x.at) - 6, y: n - 6, w: 12, h: 12, rx: 6, color: m.has(x.id) ? h.bar : h.week }));
    }
  }
  const p = lt(t), A = t.tally?.viewer === "host", y = p && (p.show === "always" || A || p.show === "after-answer" && mt(t));
  if (s.histTop !== null && t.tally?.as === "distribution" && y) {
    const d = s.histTop;
    for (const f of gt(t, e, l, R))
      f.h > 0 && r.push({ t: "rect", x: f.x + 2, y: d + R - f.h, w: Math.max(1, f.w - 4), h: f.h, rx: 3, color: h.bin, opacity: 0.6, role: "axis-bin", anim: { kind: "drop", key: "bin-" + f.x, delay: 30 } });
    r.push({ t: "line", x1: l, y1: d + R, x2: e - l, y2: d + R, color: h.faint, width: 1 });
    const x = [], w = t.cards.find((f) => m.has(f.id) && f.at !== void 0);
    w && x.push({ at: w.range ? (w.range[0] + w.range[1]) / 2 : w.at, text: "you", color: h.shift }), t.tally.median !== void 0 && x.push({ at: t.tally.median, text: "class median", color: h.ink });
    const g = o.release?.truth;
    if (g?.t === "values" && et(t)?.truth) for (const f of Object.values(g.at)) x.push({ at: f, text: "truth", color: h.close.full });
    x.forEach((f, S) => {
      r.push({ t: "line", x1: a(f.at), y1: d - 4 - S * c(17) + 2, x2: a(f.at), y2: d + R, color: f.color, width: 2, dash: f.text === "class median" ? "6 4" : void 0, role: "axis-mark-" + f.text.replace(" ", "-") }), r.push({ t: "text", x: a(f.at), y: d - 8 - S * c(17), text: f.text, color: f.color, size: c(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-label" });
    }), r.push({ t: "text", x: e - l, y: d + R + c(20), text: t.tally.n + (t.tally.n === 1 ? " answer" : " answers"), color: h.ink, size: c(13), anchor: "end" });
  }
  for (const [d, x] of Object.entries(o.earlier ?? {})) {
    const w = t.cards.find((z) => z.id === d);
    if (!w || w.at === void 0 || !Number.isFinite(x)) continue;
    const g = a(x), f = a(w.at), S = n - 40;
    if (r.push({ t: "rect", x: g - 7, y: n - 7, w: 14, h: 14, rx: 7, color: h.week, role: "axis-earlier" }), Math.abs(f - g) > 8) {
      const z = "M" + g + " " + (n - 8) + " C" + g + " " + S + " " + f + " " + S + " " + (f - Math.sign(f - g) * 10) + " " + (n - 14);
      r.push({ t: "path", d: z, color: h.shift, width: 3, role: "axis-shift", arrow: { x: f - Math.sign(f - g) * 6, y: n - 10, angle: f > g ? 60 : 120 }, anim: { kind: "draw", key: "shift-" + d + "-" + x + "-" + w.at } });
    }
    const L = i.scale === "log" ? "×" + Number((w.at / x).toPrecision(2)) : (w.at - x >= 0 ? "+" : "−") + Number(Math.abs(w.at - x).toPrecision(3));
    r.push({ t: "text", x: (g + f) / 2, y: k((g + f) / 2, S - 6), text: Math.abs(f - g) > 8 ? "You moved " + L : "You stayed put", color: h.shift, size: c(15), anchor: "middle", bold: !0, halo: h.halo, role: "axis-shift-label" });
  }
  const M = o.release?.truth;
  return M?.t === "values" && et(t)?.truth && Object.keys(M.at).sort((x, w) => M.at[x] - M.at[w]).forEach((x, w) => {
    const g = M.at[x], f = a(g), S = M.close[x] ?? "off", L = h.close[S], z = t.cards.find((K) => K.id === x), H = z?.range ? void 0 : z?.at;
    H !== void 0 && Math.abs(a(H) - f) > 2 && r.push({
      t: "path",
      d: "M" + a(H) + " " + (n + 16) + " Q" + (a(H) + f) / 2 + " " + (n + 40) + " " + f + " " + (n + 16),
      color: L,
      width: 3,
      role: "axis-drift-" + S,
      arrow: { x: f, y: n + 16, angle: f > a(H) ? -30 : 210 },
      anim: { kind: "draw", key: "drift-" + x + "-" + H + "-" + g, delay: 160 + w * 140 }
    }), r.push({ t: "rect", x: f - 9, y: n - 9, w: 18, h: 18, rx: 9, color: L, role: "axis-truth", anim: { kind: t.axis.mode === "estimate" ? "pulse" : "drop", key: "truth-" + x + "-" + g, delay: w * 140 } }), r.push({ t: "text", x: f, y: k(f, n - 18), text: E(t, g), color: L, size: c(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-truth-label" });
  }), r;
}
function Kt(t, o, { key: i, shiftKey: s }) {
  const e = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o), l = e ? e[2] : /^card-(.+)$/.exec(o)?.[1], n = l ? t.cards.find((r) => r.id === l) : void 0;
  if (!n || _(t).has(n.id)) return null;
  const c = (s ? 10 : 1) * (i === "ArrowLeft" ? -1 : i === "ArrowRight" ? 1 : 0);
  if (n.range && e && (e[1] === "lo" || e[1] === "hi") && c) {
    const [r, m] = n.range, h = N(t, e[1] === "lo" ? r : m, c);
    return [{ kind: "set_value", card: { id: n.id }, low: e[1] === "lo" ? Math.min(h, m) : r, high: e[1] === "hi" ? Math.max(h, r) : m }];
  }
  if (c && n.at !== void 0)
    return n.range ? [{ kind: "set_value", card: { id: n.id }, low: N(t, n.range[0], c), high: N(t, n.range[1], c) }] : [{ kind: "place_card", card: { id: n.id }, at: N(t, n.at, c) }];
  if (i === "Enter" && n.at === void 0) return [{ kind: "place_card", card: { id: n.id }, at: rt(t.axis, 0.5) }];
  const a = t.axis.rows;
  if (a && n.at !== void 0 && (i === "ArrowUp" || i === "ArrowDown")) {
    const r = a.findIndex((h) => h.id === n.row), m = a[Math.min(a.length - 1, Math.max(0, r + (i === "ArrowUp" ? -1 : 1)))];
    return m.id === n.row ? null : [{ kind: "place_card", card: { id: n.id }, at: n.at, row: { id: m.id } }];
  }
  return (i === "Escape" || i === "Backspace") && n.at !== void 0 ? [{ kind: "place_card", card: { id: n.id }, tray: !0 }] : null;
}
const Ut = {
  laneCues: !1,
  places: (t, o) => P(t, o),
  notes: (t, o, i, s) => ut(P(t, o).parts, t, i, s),
  editsBetween: Ct,
  layer: (t) => Mt(t, (o, i) => It(o, i)),
  chooser: (t, o, i, s) => $t(t, o, i, s),
  refusalAt(t, o) {
    const i = t.cards.find((s) => s.id === o);
    return i && _(t).has(o) ? { laneId: i.laneId, reason: "“" + i.label + "” is an anchor: it stays put." } : null;
  },
  dropTargets(t, o, i) {
    const s = t.cards.find((a) => a.id === o);
    if (!s || _(t).has(o)) return [];
    const e = P(t, i), { tray: l } = st(t), n = e.bands.map((a, r) => {
      const m = r === e.bands.length - 1, h = m ? e.lineY + 22 : a.top + a.height;
      return {
        name: "band-" + (a.id || "line"),
        x: e.pad - 16,
        y: a.top,
        width: e.width - 2 * e.pad + 32,
        height: h - a.top,
        open: !0,
        ...m && { line: { x1: e.pad, x2: e.width - e.pad, y: e.lineY } }
      };
    }), c = s.laneId !== l ? e.parts.find((a) => a.name === "column-" + l) : void 0;
    return c && n.push({ name: "column-" + l, x: c.x, y: c.y, width: c.width, height: c.height, open: !0 }), n;
  },
  handleDrag(t, o, i, s) {
    const e = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o);
    if (!e) return null;
    if (e[1] === "lo" || e[1] === "hi") return Dt(t, e[1], e[2], i, s);
    const l = jt(t, e[1] === "dec" ? -1 : 1, e[2]);
    return l ? () => l() : null;
  },
  keyEdit: Kt,
  cardKeys: "Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.",
  cardName(t, o) {
    const i = t.cards.find((n) => n.id === o);
    if (!i) return null;
    const s = i.label || "Empty chip", e = _(t).has(i.id), l = i.row && t.axis?.rows?.find((n) => n.id === i.row)?.label;
    return i.range ? s + ", " + E(t, i.range[0]) + " to " + E(t, i.range[1]) + ". Left and Right move the range; its two ends move on their own." : i.at !== void 0 ? s + ", at " + E(t, i.at) + (l ? " on " + l : "") + (e ? ": an anchor, it stays put." : ". Left and Right move it along the line, Shift for ten steps" + (t.axis?.rows ? "; Up and Down change its row" : "") + "; Escape takes it back to the tray.") : s + ", in " + t.lanes[1].label + ". Enter puts it on the middle of the line.";
  },
  cardOfPart: (t, o) => {
    const i = /^(?:card|handle-(?:lo|hi|dec|inc))-(.+)$/.exec(o);
    return i && t.cards.some((s) => s.id === i[1]) ? i[1] : null;
  },
  label(t, o) {
    const i = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o), s = i ? t.cards.find((e) => e.id === i[2]) : void 0;
    return !i || !s ? null : i[1] === "lo" || i[1] === "hi" ? (i[1] === "lo" ? "Low end" : "High end") + " of " + s.label + ", " + E(t, s.range[i[1] === "lo" ? 0 : 1]) + ". Left and Right move it." : (i[1] === "dec" ? "Lower " : "Raise ") + s.label + (s.at !== void 0 ? ", now " + E(t, s.at) : "") + ".";
  }
};
wt("axis", Ut);
export {
  Wt as MARKER_HIT,
  $t as axisDragBehavior,
  Ct as axisEditsBetween,
  Bt as axisInk,
  Ut as axisKit,
  P as axisLayout,
  Ot as axisMarker,
  Zt as markerPath,
  It as paintAxis
};
