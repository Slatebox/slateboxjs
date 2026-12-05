import { partNotes as vt, workshopEditsBetween as Mt, registerBoardKit as St } from "./boards.mjs";
import { m as sn } from "./boards.mjs";
import { axisText as _, axisLocked as L, axisAreas as ct, axisPlace as Q, axisValueOfX as K, axisSetRange as U, axisRules as it, axisX as C, axisSnap as B, axisTicks as lt, axisAnswered as Et, axisHistogram as At, axisStep as Tt, closenessInk as Rt } from "./workshop-axis.mjs";
import { axisValueAt as ht, axisDistance as _t } from "./workshop-learn.mjs";
import { createBoardLayer as Ht, tallyRule as dt, revealRule as at, axisAnswerCards as zt, layerInk as I, boardPalette as Wt, mix as st, readableOn as J, contrast as ot } from "./workshop-model.mjs";
const Lt = "var(--slatebox-board-shift, #a855f7)", Nt = "var(--slatebox-board-bin, #7fa6c4)", Pt = 1600, ft = 90, Bt = 120, Ot = 168, xt = 60, rt = 104, z = 86, Yt = 40, ut = 1.35, Dt = 1.5, $t = 64;
function jt(t) {
  const s = t.appearance?.palette;
  if (!s) return { ink: I.canvasInk, week: I.week, bar: I.bar, faint: I.faint, halo: I.halo, bin: Nt, shift: Lt, close: { ...Rt } };
  const o = Wt(s).column, n = (...r) => {
    const a = J(o, ...r);
    return ot(a, o) >= 4.5 ? a : J(o, "#111111", "#ffffff");
  }, l = (...r) => {
    const a = J(o, ...r);
    return ot(a, o) >= 3 ? a : n(s.ink, s.paper);
  }, e = n(s.ink, s.paper);
  return {
    ink: e,
    halo: o,
    faint: st(o, e, 0.25),
    week: st(o, e, 0.5),
    bar: l(s.accent, e),
    bin: l("#7fa6c4", "#3f6f8e"),
    shift: n("#c4a1ff", "#7e22ce"),
    close: { full: n("#6fd0a4", "#1f7a5c"), half: n("#f6cf86", "#a15c07"), off: n("#ff9a62", "#b93c0b") }
  };
}
const pt = (t) => new Set(zt(t)), It = (t) => dt(t)?.as === "distribution", V = 44;
function Ct(t, s = {}) {
  const i = !!s.narrow, o = s.lesson && !i ? ut : 1, n = (y) => Math.round(y * o), l = i ? 12 : n(14), e = l * 1.3, r = 6, a = 0.8, c = t.cards;
  if (!c.length || t.axis.range) return null;
  const w = [t.axis.min, t.axis.max, ...lt(t).map((y) => y.at), ...c.flatMap((y) => y.at === void 0 ? [] : [y.at])], h = (y) => Math.max(0, ...y.map((M) => M.length)) * l * 0.56 + 10, v = Math.max(h(c.map((y) => y.label || " ")) + (r + e) / a, h(w.map((y) => _(t, y))) + (r + 2 * e) / a), k = Math.max(V / a, i ? 64 : n(84)), m = i ? 150 : n(200);
  if (v > m) return null;
  const S = Math.round(Math.max(k, v));
  if (s.lesson && !i) {
    const y = wt(n), d = (t.axis.rows?.length ?? 1) > 1 ? y - 10 : y + 10;
    if (Math.round(S * a) > d) {
      const f = Math.ceil(r + 2 * e), u = Math.max(Math.round(V * a), Math.min(Math.round(0.8 * y), d - f)), g = Math.round(u / a), x = Math.ceil(h([...c.map((T) => T.label || " "), ...w.map((T) => _(t, T))])) + 12, E = Math.max(g, x, V);
      return { width: E, height: f + u, font: l, tri: { x: Math.round((E - g) / 2), y: f, width: g, height: u } };
    }
  }
  return { width: S, height: Math.round(S * a), font: l };
}
const wt = (t) => t(xt) + 44;
function Kt(t, s, i, o) {
  const n = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const e of s) (l.get(e.row ?? "") ?? l.set(e.row ?? "", []).get(e.row ?? "")).push(e);
  for (const e of l.values()) {
    const r = [];
    for (const a of [...e].sort((c, w) => c.at - w.at || c.id.localeCompare(w.id))) {
      const c = C(t, a.at, i, ft);
      let w = 0;
      for (; r.some((h) => h.level === w && Math.abs(h.x - c) < o + 6); ) w++;
      r.push({ x: c, level: w }), n.set(a.id, w);
    }
  }
  return n;
}
function Y(t, s = {}) {
  const i = t.axis, o = !!s.narrow, n = o ? Math.max(300, s.width ?? 390) : Pt, l = o ? 36 : ft, e = s.lesson ? o ? Dt : ut : 1, r = (p) => Math.round(p * e), a = r(o ? 112 : Ot), c = r(o ? 52 : xt), w = r(o ? 12 : 14), h = r(Yt), { line: v, tray: k } = ct(t), m = [], S = t.cards.filter((p) => p.laneId === v && p.at !== void 0), y = Ct(t, s), M = Kt(t, S.filter((p) => !p.range), n, y ? y.width : a), d = i.rows ?? [{ id: "", label: "" }], f = (p) => Math.max(0, ...S.filter((A) => (A.row ?? "") === p).map((A) => M.get(A.id) ?? 0)), u = [];
  let g = h + (i.anchors?.length ? r(30) : 0);
  const x = !!s.lesson, E = x && o;
  for (const p of d) {
    const A = y ? y.height : c, W = (E ? A + 34 : x ? wt(r) : r(Bt)) + f(p.id) * (A + 6);
    u.push({ id: p.id, top: g, height: W }), g += W;
  }
  const T = g + 14, R = It(t) ? T + r(x ? $t : 104) : null, H = t.cards.filter((p) => p.laneId === k), F = x && H.length > 0, mt = R !== null && !F ? R + z + 36 : T + r(54), gt = pt(t), Z = t.cards.filter((p) => gt.has(p.id)), X = o && !(E && Z.length > 2) ? Z : [], q = mt, N = q + X.length * 56 + (X.length ? 10 : 0);
  m.push({ name: "column-" + v, x: 0, y: 0, width: n, height: R !== null ? R + z + 28 : T + 44, fill: "transparent", lineWidth: 0 }), m.push({ name: "lane-" + v, x: 8, y: 4, width: Math.min(r(360), n - 16), height: h - 8, text: t.lanes[0].label, fill: "transparent", lineWidth: 0, fontSize: r(15) }), m.push({ name: "caption-" + v, x: n - 220, y: 4, width: 212, height: h - 8, text: it.caption(t, v), fill: "transparent", lineWidth: 0, fontSize: r(14), ...e > 1 && { textXAlign: "right" } });
  for (const p of S) {
    const A = u.find((O) => O.id === (p.row ?? "")) ?? u[0], W = M.get(p.id) ?? 0, $ = A.top + A.height - c - 26 - W * (c + 6);
    if (p.range) {
      const O = C(t, p.range[0], n, l), j = C(t, p.range[1], n, l), kt = Math.min(O, j - 64 / 2), nt = Math.max(64, j - O);
      m.push({ name: "card-" + p.id, x: Math.min(kt, n - l - nt), y: $, width: nt, height: c, text: p.label + `
` + _(t, p.range[0]) + " to " + _(t, p.range[1]), fontSize: w });
      const et = T + 18 - ($ - 4);
      m.push({ name: "handle-lo-" + p.id, x: O - 22, y: $ - 4, width: 44, height: et }), m.push({ name: "handle-hi-" + p.id, x: j - 22, y: $ - 4, width: 44, height: et });
      continue;
    }
    const tt = C(t, p.at, n, l);
    if (y) {
      const j = (A === u[u.length - 1] ? T - 2 : A.top + A.height - 10) - W * (y.height + 6);
      m.push({
        name: "card-" + p.id,
        x: tt - y.width / 2,
        y: j - y.height,
        width: y.width,
        height: y.height,
        text: p.label + `
` + _(t, p.at),
        fontSize: y.font,
        marker: !0,
        textYAlign: "top",
        ...y.tri && { markerTri: y.tri },
        ...L(t).has(p.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
      });
      continue;
    }
    m.push({
      name: "card-" + p.id,
      x: tt - a / 2,
      y: $,
      width: a,
      height: c,
      text: p.label + `
` + _(t, p.at),
      fontSize: w,
      ...L(t).has(p.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
    });
  }
  X.forEach((p, A) => {
    const W = q + A * 56;
    m.push({ name: "handle-dec-" + p.id, x: 8, y: W, width: 44, height: 44 }), m.push({ name: "handle-inc-" + p.id, x: n - 52, y: W, width: 44, height: 44 });
  });
  const D = r(38);
  m.push({ name: "column-" + k, x: 0, y: N, width: n, height: rt, fill: "transparent", line: "#c9c2b2", lineWidth: 1, borderStyle: "dashed" }), m.push({ name: "lane-" + k, x: 12, y: N + 6, width: 200, height: D - 10, text: t.lanes[1].label, fill: "transparent", lineWidth: 0, fontSize: r(14) }), m.push({ name: "caption-" + k, x: 216, y: N + 6, width: 200, height: D - 10, text: it.caption(t, k), fill: "transparent", lineWidth: 0, fontSize: r(x ? 14 : 13) });
  const G = Math.max(1, Math.floor((n - 24) / (a + 12)));
  H.forEach((p, A) => {
    m.push({ name: "card-" + p.id, x: 12 + A % G * (a + 12), y: N + D + Math.floor(A / G) * (c + 8), width: a, height: c, text: p.label, fontSize: w });
  });
  const yt = Math.max(1, Math.ceil(H.length / G)), b = N + (s.lesson && !H.length ? D + 14 : Math.max(r(rt), D + yt * (c + 8)));
  return m.find((p) => p.name === "column-" + k).height = b - N, { parts: m, width: n, height: b, lineY: T, pad: l, bands: u, histTop: R, trayTop: N, r, nameH: h };
}
const Ut = (t) => Tt(t), P = (t, s, i) => {
  const o = t.axis;
  if (o.scale === "log") {
    const n = B(t, s), l = Math.sign(i);
    let e = s, r = n, a = 0;
    for (let c = 0; c < 400 && a < Math.abs(i); c++) {
      e *= 10 ** (l * 0.05);
      const w = B(t, e);
      if (w !== r && (r = w, a++), e <= o.min || e >= o.max) break;
    }
    return r;
  }
  return B(t, s + i * Ut(t));
};
function Ft(t, s, i, o = {}) {
  const n = t.cards.find((a) => a.id === s);
  if (!n || L(t).has(s)) return null;
  const l = Y(t, o), e = l.parts.find((a) => a.name === "card-" + s), r = l.lineY + 60;
  return (a) => {
    const c = { x: a.x - i.x + e.width / 2, y: a.y - i.y + e.height / 2 };
    if (c.y > r && !(l.histTop !== null && c.y < l.histTop + z)) return n.at === void 0 ? t : Q(t, s, null);
    if (n.range) {
      const v = K(t, e.x + e.width / 2, l.width, l.pad), k = K(t, c.x, l.width, l.pad), m = t.axis, [S, y] = n.range, M = m.scale === "log" ? (u) => u * (k / v) : (u) => u + (k - v);
      let d = M(S), f = M(y);
      return d < m.min && (f = m.scale === "log" ? f * m.min / d : f + m.min - d, d = m.min), f > m.max && (d = m.scale === "log" ? d * m.max / f : d - (f - m.max), f = m.max), U(t, s, d, f);
    }
    const w = K(t, c.x, l.width, l.pad), h = t.axis.rows ? l.bands.reduce((v, k) => Math.abs(k.top + k.height / 2 - c.y) < Math.abs(v.top + v.height / 2 - c.y) ? k : v).id : void 0;
    return Q(t, s, w, h);
  };
}
function Xt(t, s, i, o, n) {
  const l = t.cards.find((w) => w.id === i);
  if (!l?.range) return null;
  const e = Y(t, n), r = e.parts.find((w) => w.name === "handle-" + s + "-" + i), a = t.behaviour?.rules.find((w) => w.kind === "rangeWidth" && w.on), c = t.axis;
  return (w) => {
    let h = B(t, K(t, w.x - o.x + r.width / 2, e.width, e.pad));
    const [v, k] = l.range;
    let m;
    s === "lo" && h > k && (h = k, m = "The low end stays at or below the high end."), s === "hi" && h < v && (h = v, m = "The high end stays at or above the low end.");
    const S = s === "lo" ? k : v, y = _t(c, h, S), M = (f) => c.scale === "log" ? s === "lo" ? S / 10 ** f : S * 10 ** f : s === "lo" ? S - f : S + f;
    return a?.max !== void 0 && y > a.max && (h = B(t, M(a.max)), m = "This range is as wide as the board allows: commit to a narrower band."), a?.min !== void 0 && y < a.min && (h = B(t, M(a.min)), m = "This range is as narrow as the board allows."), { next: s === "lo" ? U(t, i, h, k) : U(t, i, v, h), ...m && { clampedReason: m } };
  };
}
function Gt(t, s, i) {
  const o = t.cards.find((a) => a.id === i);
  if (!o || L(t).has(i)) return null;
  const n = t.axis, l = o.at ?? ht(n, 0.5), e = o.at === void 0 ? B(t, l) : P(t, l, s), r = o.range ? U(t, i, P(t, o.range[0], s), P(t, o.range[1], s)) : Q(t, i, e);
  return () => ({ next: r });
}
function Jt(t, s) {
  const i = [];
  let o = t;
  for (const n of s.cards) {
    const l = t.cards.find((e) => e.id === n.id);
    l && (l.at === n.at && l.row === n.row && l.laneId === n.laneId && JSON.stringify(l.range) === JSON.stringify(n.range) || (n.at === void 0 ? i.push({ kind: "place_card", card: { id: n.id }, tray: !0 }) : n.range ? i.push({ kind: "set_value", card: { id: n.id }, low: n.range[0], high: n.range[1] }) : i.push({ kind: "place_card", card: { id: n.id }, at: n.at, ...n.row !== void 0 && n.row !== l.row && { row: { id: n.row } } }), o = { ...o, cards: o.cards.map((e) => e.id === n.id ? n : e) }));
  }
  return [...i, ...Mt(o, s)];
}
function Vt(t, s) {
  const i = t.axis, o = Y(t, s.layout), { width: n, pad: l, lineY: e } = o, r = o.r, a = (d) => C(t, d, n, l), c = [], w = pt(t), h = jt(t), v = o.parts.filter((d) => d.marker), k = (d, f) => v.reduce((u, g) => d >= g.x - 4 && d <= g.x + g.width + 4 && u > g.y - 6 && u < g.y + g.height + 18 ? Math.min(u, g.y - 8) : u, f);
  c.push({ t: "line", x1: l, y1: e, x2: n - l, y2: e, color: h.ink, width: 4, role: "axis-line" });
  for (const d of lt(t))
    c.push({ t: "line", x1: a(d.at), y1: e - (d.major ? 10 : 6), x2: a(d.at), y2: e + (d.major ? 10 : 6), color: h.ink, width: d.major ? 2 : 1 }), d.major && c.push({ t: "text", x: a(d.at), y: e + r(30) + 4, text: d.text, color: h.ink, size: s.layout?.narrow ? r(12) : r(15), anchor: "middle", role: "axis-tick" });
  i.labels && (c.push({ t: "text", x: l, y: e - 18, text: i.labels[0], color: h.ink, size: r(16), anchor: "start", bold: !0, role: "axis-end" }), c.push({ t: "text", x: n - l, y: e - 18, text: i.labels[1], color: h.ink, size: r(16), anchor: "end", bold: !0, role: "axis-end" }));
  for (const d of i.anchors ?? [])
    c.push({ t: "line", x1: a(d.at), y1: o.nameH + r(22), x2: a(d.at), y2: e, color: h.week, width: 2, dash: "5 5", role: "axis-anchor" }), c.push({ t: "rect", x: a(d.at) - 7, y: e - 7, w: 14, h: 14, rx: 3, color: h.week }), c.push({ t: "text", x: a(d.at), y: o.nameH + r(14), text: d.label, color: h.ink, size: r(14), anchor: "middle", halo: h.halo });
  for (const d of o.parts) {
    if (!d.name.startsWith("card-")) continue;
    const f = t.cards.find((u) => "card-" + u.id === d.name);
    if (f.at !== void 0) {
      if (f.range) {
        c.push({ t: "rect", x: a(f.range[0]), y: e - 6, w: Math.max(2, a(f.range[1]) - a(f.range[0])), h: 12, rx: 6, color: h.bar, opacity: 0.55, role: "axis-range" });
        for (const u of ["lo", "hi"]) {
          const g = o.parts.find((E) => E.name === "handle-" + u + "-" + f.id);
          if (!g) continue;
          c.push({ t: "rect", x: g.x + g.width / 2 - 5, y: d.y + 8, w: 10, h: d.height - 16, rx: 5, color: h.bar, role: "grip-" + u });
          const x = a(f.range[u === "lo" ? 0 : 1]);
          c.push({ t: "path", d: `M ${x - 9} ${e - 16} H ${x + 9} L ${x} ${e - 1} Z`, color: h.bar, fill: h.bar, width: 1.5, role: "grip-" + u + "-line" });
        }
        continue;
      }
      d.marker && d.y + d.height >= e - 4 || (c.push({ t: "line", x1: a(f.at), y1: d.y + d.height, x2: a(f.at), y2: e, color: h.ink, width: 2, role: "axis-stem" }), c.push({ t: "rect", x: a(f.at) - 6, y: e - 6, w: 12, h: 12, rx: 6, color: w.has(f.id) ? h.bar : h.week }));
    }
  }
  const m = dt(t), S = t.tally?.viewer === "host", y = m && (m.show === "always" || S || m.show === "after-answer" && Et(t));
  if (o.histTop !== null && t.tally?.as === "distribution" && y) {
    const d = o.histTop;
    for (const x of At(t, n, l, z))
      x.h > 0 && c.push({ t: "rect", x: x.x + 2, y: d + z - x.h, w: Math.max(1, x.w - 4), h: x.h, rx: 3, color: h.bin, opacity: 0.6, role: "axis-bin", anim: { kind: "drop", key: "bin-" + x.x, delay: 30 } });
    c.push({ t: "line", x1: l, y1: d + z, x2: n - l, y2: d + z, color: h.faint, width: 1 });
    const f = [], u = t.cards.find((x) => w.has(x.id) && x.at !== void 0);
    u && f.push({ at: u.range ? (u.range[0] + u.range[1]) / 2 : u.at, text: "you", color: h.shift }), t.tally.median !== void 0 && f.push({ at: t.tally.median, text: "class median", color: h.ink });
    const g = s.release?.truth;
    if (g?.t === "values" && at(t)?.truth) for (const x of Object.values(g.at)) f.push({ at: x, text: "truth", color: h.close.full });
    f.forEach((x, E) => {
      c.push({ t: "line", x1: a(x.at), y1: d - 4 - E * r(17) + 2, x2: a(x.at), y2: d + z, color: x.color, width: 2, dash: x.text === "class median" ? "6 4" : void 0, role: "axis-mark-" + x.text.replace(" ", "-") }), c.push({ t: "text", x: a(x.at), y: d - 8 - E * r(17), text: x.text, color: x.color, size: r(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-label" });
    }), c.push({ t: "text", x: n - l, y: d + z + r(20), text: t.tally.n + (t.tally.n === 1 ? " answer" : " answers"), color: h.ink, size: r(13), anchor: "end" });
  }
  for (const [d, f] of Object.entries(s.earlier ?? {})) {
    const u = t.cards.find((R) => R.id === d);
    if (!u || u.at === void 0 || !Number.isFinite(f)) continue;
    const g = a(f), x = a(u.at), E = e - 40;
    if (c.push({ t: "rect", x: g - 7, y: e - 7, w: 14, h: 14, rx: 7, color: h.week, role: "axis-earlier" }), Math.abs(x - g) > 8) {
      const R = "M" + g + " " + (e - 8) + " C" + g + " " + E + " " + x + " " + E + " " + (x - Math.sign(x - g) * 10) + " " + (e - 14);
      c.push({ t: "path", d: R, color: h.shift, width: 3, role: "axis-shift", arrow: { x: x - Math.sign(x - g) * 6, y: e - 10, angle: x > g ? 60 : 120 }, anim: { kind: "draw", key: "shift-" + d + "-" + f + "-" + u.at } });
    }
    const T = i.scale === "log" ? "×" + Number((u.at / f).toPrecision(2)) : (u.at - f >= 0 ? "+" : "−") + Number(Math.abs(u.at - f).toPrecision(3));
    c.push({ t: "text", x: (g + x) / 2, y: k((g + x) / 2, E - 6), text: Math.abs(x - g) > 8 ? "You moved " + T : "You stayed put", color: h.shift, size: r(15), anchor: "middle", bold: !0, halo: h.halo, role: "axis-shift-label" });
  }
  const M = s.release?.truth;
  return M?.t === "values" && at(t)?.truth && Object.keys(M.at).sort((f, u) => M.at[f] - M.at[u]).forEach((f, u) => {
    const g = M.at[f], x = a(g), E = M.close[f] ?? "off", T = h.close[E], R = t.cards.find((F) => F.id === f), H = R?.range ? void 0 : R?.at;
    H !== void 0 && Math.abs(a(H) - x) > 2 && c.push({
      t: "path",
      d: "M" + a(H) + " " + (e + 16) + " Q" + (a(H) + x) / 2 + " " + (e + 40) + " " + x + " " + (e + 16),
      color: T,
      width: 3,
      role: "axis-drift-" + E,
      arrow: { x, y: e + 16, angle: x > a(H) ? -30 : 210 },
      anim: { kind: "draw", key: "drift-" + f + "-" + H + "-" + g, delay: 160 + u * 140 }
    }), c.push({ t: "rect", x: x - 9, y: e - 9, w: 18, h: 18, rx: 9, color: T, role: "axis-truth", anim: { kind: t.axis.mode === "estimate" ? "pulse" : "drop", key: "truth-" + f + "-" + g, delay: u * 140 } }), c.push({ t: "text", x, y: k(x, e - 18), text: _(t, g), color: T, size: r(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-truth-label" });
  }), c;
}
function Qt(t, s, { key: i, shiftKey: o }) {
  const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s), l = n ? n[2] : /^card-(.+)$/.exec(s)?.[1], e = l ? t.cards.find((c) => c.id === l) : void 0;
  if (!e || L(t).has(e.id)) return null;
  const r = (o ? 10 : 1) * (i === "ArrowLeft" ? -1 : i === "ArrowRight" ? 1 : 0);
  if (e.range && n && (n[1] === "lo" || n[1] === "hi") && r) {
    const [c, w] = e.range, h = P(t, n[1] === "lo" ? c : w, r);
    return [{ kind: "set_value", card: { id: e.id }, low: n[1] === "lo" ? Math.min(h, w) : c, high: n[1] === "hi" ? Math.max(h, c) : w }];
  }
  if (r && e.at !== void 0)
    return e.range ? [{ kind: "set_value", card: { id: e.id }, low: P(t, e.range[0], r), high: P(t, e.range[1], r) }] : [{ kind: "place_card", card: { id: e.id }, at: P(t, e.at, r) }];
  if (i === "Enter" && e.at === void 0) return [{ kind: "place_card", card: { id: e.id }, at: ht(t.axis, 0.5) }];
  const a = t.axis.rows;
  if (a && e.at !== void 0 && (i === "ArrowUp" || i === "ArrowDown")) {
    const c = a.findIndex((h) => h.id === e.row), w = a[Math.min(a.length - 1, Math.max(0, c + (i === "ArrowUp" ? -1 : 1)))];
    return w.id === e.row ? null : [{ kind: "place_card", card: { id: e.id }, at: e.at, row: { id: w.id } }];
  }
  return (i === "Escape" || i === "Backspace") && e.at !== void 0 ? [{ kind: "place_card", card: { id: e.id }, tray: !0 }] : null;
}
const Zt = {
  laneCues: !1,
  places: (t, s) => Y(t, s),
  notes: (t, s, i, o) => vt(Y(t, s).parts, t, i, o),
  editsBetween: Jt,
  layer: (t) => Ht(t, (s, i) => Vt(s, i)),
  chooser: (t, s, i, o) => Ft(t, s, i, o),
  refusalAt(t, s) {
    const i = t.cards.find((o) => o.id === s);
    return i && L(t).has(s) ? { laneId: i.laneId, reason: "“" + i.label + "” is an anchor: it stays put." } : null;
  },
  dropTargets(t, s, i) {
    const o = t.cards.find((a) => a.id === s);
    if (!o || L(t).has(s)) return [];
    const n = Y(t, i), { tray: l } = ct(t), e = n.bands.map((a, c) => {
      const w = c === n.bands.length - 1, h = w ? n.lineY + 22 : a.top + a.height;
      return {
        name: "band-" + (a.id || "line"),
        x: n.pad - 16,
        y: a.top,
        width: n.width - 2 * n.pad + 32,
        height: h - a.top,
        open: !0,
        ...w && { line: { x1: n.pad, x2: n.width - n.pad, y: n.lineY } }
      };
    }), r = o.laneId !== l ? n.parts.find((a) => a.name === "column-" + l) : void 0;
    return r && e.push({ name: "column-" + l, x: r.x, y: r.y, width: r.width, height: r.height, open: !0 }), e;
  },
  handleDrag(t, s, i, o) {
    const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s);
    if (!n) return null;
    if (n[1] === "lo" || n[1] === "hi") return Xt(t, n[1], n[2], i, o);
    const l = Gt(t, n[1] === "dec" ? -1 : 1, n[2]);
    return l ? () => l() : null;
  },
  keyEdit: Qt,
  cardKeys: "Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.",
  cardName(t, s) {
    const i = t.cards.find((e) => e.id === s);
    if (!i) return null;
    const o = i.label || "Empty chip", n = L(t).has(i.id), l = i.row && t.axis?.rows?.find((e) => e.id === i.row)?.label;
    return i.range ? o + ", " + _(t, i.range[0]) + " to " + _(t, i.range[1]) + ". Left and Right move the range; its two ends move on their own." : i.at !== void 0 ? o + ", at " + _(t, i.at) + (l ? " on " + l : "") + (n ? ": an anchor, it stays put." : ". Left and Right move it along the line, Shift for ten steps" + (t.axis?.rows ? "; Up and Down change its row" : "") + "; Escape takes it back to the tray.") : o + ", in " + t.lanes[1].label + ". Enter puts it on the middle of the line.";
  },
  cardOfPart: (t, s) => {
    const i = /^(?:card|handle-(?:lo|hi|dec|inc))-(.+)$/.exec(s);
    return i && t.cards.some((o) => o.id === i[1]) ? i[1] : null;
  },
  label(t, s) {
    const i = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s), o = i ? t.cards.find((n) => n.id === i[2]) : void 0;
    return !i || !o ? null : i[1] === "lo" || i[1] === "hi" ? (i[1] === "lo" ? "Low end" : "High end") + " of " + o.label + ", " + _(t, o.range[i[1] === "lo" ? 0 : 1]) + ". Left and Right move it." : (i[1] === "dec" ? "Lower " : "Raise ") + o.label + (o.at !== void 0 ? ", now " + _(t, o.at) : "") + ".";
  }
};
St("axis", Zt);
export {
  V as MARKER_HIT,
  Ft as axisDragBehavior,
  Jt as axisEditsBetween,
  jt as axisInk,
  Zt as axisKit,
  Y as axisLayout,
  Ct as axisMarker,
  sn as markerPath,
  Vt as paintAxis
};
