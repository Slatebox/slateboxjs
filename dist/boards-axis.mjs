import { partNotes as At, workshopEditsBetween as Et, registerBoardKit as Tt } from "./boards.mjs";
import { m as rn } from "./boards.mjs";
import { axisText as R, axisLocked as L, axisAreas as ht, axisPlace as q, axisValueOfX as K, axisSetRange as U, axisRules as st, axisX as C, axisSnap as B, axisTicks as dt, axisAnswered as Ht, axisHistogram as Rt, axisStep as _t, closenessInk as zt } from "./workshop-axis.mjs";
import { axisValueAt as ft, axisDistance as Wt } from "./workshop-learn.mjs";
import { createBoardLayer as Lt, tallyRule as xt, revealRule as ot, axisAnswerCards as Nt, layerInk as I, boardPalette as Pt, mix as rt, readableOn as Q, contrast as ct } from "./workshop-model.mjs";
const Bt = "var(--slatebox-board-shift, #a855f7)", Ot = "var(--slatebox-board-bin, #7fa6c4)", Yt = 1600, ut = 90, Dt = 120, $t = 168, pt = 60, lt = 104, z = 86, jt = 40, wt = 1.35, mt = 1.5, It = 64;
function Ct(t) {
  const s = t.appearance?.palette;
  if (!s) return { ink: I.canvasInk, week: I.week, bar: I.bar, faint: I.faint, halo: I.halo, bin: Ot, shift: Bt, close: { ...zt } };
  const o = Pt(s).column, n = (...r) => {
    const a = Q(o, ...r);
    return ct(a, o) >= 4.5 ? a : Q(o, "#111111", "#ffffff");
  }, c = (...r) => {
    const a = Q(o, ...r);
    return ct(a, o) >= 3 ? a : n(s.ink, s.paper);
  }, e = n(s.ink, s.paper);
  return {
    ink: e,
    halo: o,
    faint: rt(o, e, 0.25),
    week: rt(o, e, 0.5),
    bar: c(s.accent, e),
    bin: c("#7fa6c4", "#3f6f8e"),
    shift: n("#c4a1ff", "#7e22ce"),
    close: { full: n("#6fd0a4", "#1f7a5c"), half: n("#f6cf86", "#a15c07"), off: n("#ff9a62", "#b93c0b") }
  };
}
const gt = (t) => new Set(Nt(t)), Kt = (t) => xt(t)?.as === "distribution", Z = 44;
function Ut(t, s = {}) {
  const i = !!s.narrow, o = s.lesson ? i ? mt : wt : 1, n = (w) => Math.round(w * o), c = n(i ? 12 : 14), e = c * 1.3, r = 6, a = 0.8, l = t.cards;
  if (!l.length || t.axis.range) return null;
  const m = [t.axis.min, t.axis.max, ...dt(t).map((w) => w.at), ...l.flatMap((w) => w.at === void 0 ? [] : [w.at])], h = (w) => Math.max(0, ...w.map((M) => M.length)) * c * 0.56 + 10, v = Math.max(h(l.map((w) => w.label || " ")) + (r + e) / a, h(m.map((w) => R(t, w))) + (r + 2 * e) / a), k = Math.max(Z / a, n(i ? 64 : 84)), g = n(i ? 150 : 200);
  if (v > g) return null;
  const S = Math.round(Math.max(k, v));
  if (s.lesson && !i) {
    const w = yt(n), d = (t.axis.rows?.length ?? 1) > 1 ? w - 10 : w + 10;
    if (Math.round(S * a) > d) {
      const f = Math.ceil(r + 2 * e), u = Math.max(Math.round(Z * a), Math.min(Math.round(0.8 * w), d - f)), y = Math.round(u / a), x = Math.ceil(h([...l.map((T) => T.label || " "), ...m.map((T) => R(t, T))])) + 12, A = Math.max(y, x, Z);
      return { width: A, height: f + u, font: c, tri: { x: Math.round((A - y) / 2), y: f, width: y, height: u } };
    }
  }
  return { width: S, height: Math.round(S * a), font: c };
}
const yt = (t) => t(pt) + 44;
function Ft(t, s, i, o) {
  const n = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  for (const e of s) (c.get(e.row ?? "") ?? c.set(e.row ?? "", []).get(e.row ?? "")).push(e);
  for (const e of c.values()) {
    const r = [];
    for (const a of [...e].sort((l, m) => l.at - m.at || l.id.localeCompare(m.id))) {
      const l = C(t, a.at, i, ut);
      let m = 0;
      for (; r.some((h) => h.level === m && Math.abs(h.x - l) < o + 6); ) m++;
      r.push({ x: l, level: m }), n.set(a.id, m);
    }
  }
  return n;
}
function Y(t, s = {}) {
  const i = t.axis, o = !!s.narrow, n = o ? Math.max(300, s.width ?? 390) : Yt, c = o ? 36 : ut, e = s.lesson ? o ? mt : wt : 1, r = (p) => Math.round(p * e), a = r(o ? 112 : $t), l = r(o ? 52 : pt), m = r(o ? 12 : 14), h = r(jt), { line: v, tray: k } = ht(t), g = [], S = t.cards.filter((p) => p.laneId === v && p.at !== void 0), w = Ut(t, s), M = Ft(t, S.filter((p) => !p.range), n, w ? w.width : a), d = i.rows ?? [{ id: "", label: "" }], f = (p) => Math.max(0, ...S.filter((E) => (E.row ?? "") === p).map((E) => M.get(E.id) ?? 0)), u = [];
  let y = h + (i.anchors?.length ? r(30) : 0);
  const x = !!s.lesson, A = x && o;
  for (const p of d) {
    const E = w ? w.height : l, W = (A ? E + 34 : x ? yt(r) : r(Dt)) + f(p.id) * (E + 6);
    u.push({ id: p.id, top: y, height: W }), y += W;
  }
  const T = y + 14, H = Kt(t) ? T + r(x ? It : 104) : null, _ = t.cards.filter((p) => p.laneId === k), F = x && _.length > 0, kt = H !== null && !F ? H + z + 36 : T + r(54), vt = gt(t), b = t.cards.filter((p) => vt.has(p.id)), X = o && !(A && b.length > 2) ? b : [], tt = kt, N = tt + X.length * 56 + (X.length ? 10 : 0);
  g.push({ name: "column-" + v, x: 0, y: 0, width: n, height: H !== null ? H + z + 28 : T + 44, fill: "transparent", lineWidth: 0 }), g.push({ name: "lane-" + v, x: 8, y: 4, width: Math.min(r(360), n - 16), height: h - 8, text: t.lanes[0].label, fill: "transparent", lineWidth: 0, fontSize: r(15) }), g.push({ name: "caption-" + v, x: n - 220, y: 4, width: 212, height: h - 8, text: st.caption(t, v), fill: "transparent", lineWidth: 0, fontSize: r(14), ...e > 1 && { textXAlign: "right" } });
  for (const p of S) {
    const E = u.find((O) => O.id === (p.row ?? "")) ?? u[0], W = M.get(p.id) ?? 0, $ = E.top + E.height - l - 26 - W * (l + 6);
    if (p.range) {
      const O = C(t, p.range[0], n, c), j = C(t, p.range[1], n, c), St = Math.min(O, j - 64 / 2), it = Math.max(64, j - O);
      g.push({ name: "card-" + p.id, x: Math.min(St, n - c - it), y: $, width: it, height: l, text: p.label + `
` + R(t, p.range[0]) + " to " + R(t, p.range[1]), fontSize: m });
      const at = T + 18 - ($ - 4);
      g.push({ name: "handle-lo-" + p.id, x: O - 22, y: $ - 4, width: 44, height: at }), g.push({ name: "handle-hi-" + p.id, x: j - 22, y: $ - 4, width: 44, height: at });
      continue;
    }
    const et = C(t, p.at, n, c);
    if (w) {
      const j = (E === u[u.length - 1] ? T - 2 : E.top + E.height - 10) - W * (w.height + 6);
      g.push({
        name: "card-" + p.id,
        x: et - w.width / 2,
        y: j - w.height,
        width: w.width,
        height: w.height,
        text: p.label + `
` + R(t, p.at),
        fontSize: w.font,
        marker: !0,
        textYAlign: "top",
        ...w.tri && { markerTri: w.tri },
        ...L(t).has(p.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
      });
      continue;
    }
    g.push({
      name: "card-" + p.id,
      x: et - a / 2,
      y: $,
      width: a,
      height: l,
      text: p.label + `
` + R(t, p.at),
      fontSize: m,
      ...L(t).has(p.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
    });
  }
  X.forEach((p, E) => {
    const W = tt + E * 56;
    g.push({ name: "handle-dec-" + p.id, x: 8, y: W, width: 44, height: 44 }), g.push({ name: "handle-inc-" + p.id, x: n - 52, y: W, width: 44, height: 44 });
  });
  const D = r(38);
  g.push({ name: "column-" + k, x: 0, y: N, width: n, height: lt, fill: "transparent", line: "#c9c2b2", lineWidth: 1, borderStyle: "dashed" }), g.push({ name: "lane-" + k, x: 12, y: N + 6, width: 200, height: D - 10, text: t.lanes[1].label, fill: "transparent", lineWidth: 0, fontSize: r(14) }), g.push({ name: "caption-" + k, x: 216, y: N + 6, width: 200, height: D - 10, text: st.caption(t, k), fill: "transparent", lineWidth: 0, fontSize: r(x ? 14 : 13) });
  const G = w?.width ?? a, J = w?.height ?? l, V = Math.max(1, Math.floor((n - 24) / (G + 12)));
  _.forEach((p, E) => {
    g.push({
      name: "card-" + p.id,
      x: 12 + E % V * (G + 12),
      y: N + D + Math.floor(E / V) * (J + 8),
      width: G,
      height: J,
      text: p.label,
      fontSize: w?.font ?? m,
      ...w && { marker: !0, textYAlign: "top", markerTri: w.tri }
    });
  });
  const Mt = Math.max(1, Math.ceil(_.length / V)), nt = N + (s.lesson && !_.length ? D + 14 : Math.max(r(lt), D + Mt * (J + 8)));
  return g.find((p) => p.name === "column-" + k).height = nt - N, { parts: g, width: n, height: nt, lineY: T, pad: c, bands: u, histTop: H, trayTop: N, r, nameH: h };
}
const Xt = (t) => _t(t), P = (t, s, i) => {
  const o = t.axis;
  if (o.scale === "log") {
    const n = B(t, s), c = Math.sign(i);
    let e = s, r = n, a = 0;
    for (let l = 0; l < 400 && a < Math.abs(i); l++) {
      e *= 10 ** (c * 0.05);
      const m = B(t, e);
      if (m !== r && (r = m, a++), e <= o.min || e >= o.max) break;
    }
    return r;
  }
  return B(t, s + i * Xt(t));
};
function Gt(t, s, i, o = {}) {
  const n = t.cards.find((a) => a.id === s);
  if (!n || L(t).has(s)) return null;
  const c = Y(t, o), e = c.parts.find((a) => a.name === "card-" + s), r = c.lineY + 60;
  return (a) => {
    const l = { x: a.x - i.x + e.width / 2, y: a.y - i.y + e.height / 2 };
    if (l.y > r && !(c.histTop !== null && l.y < c.histTop + z)) return n.at === void 0 ? t : q(t, s, null);
    if (n.range) {
      const v = K(t, e.x + e.width / 2, c.width, c.pad), k = K(t, l.x, c.width, c.pad), g = t.axis, [S, w] = n.range, M = g.scale === "log" ? (u) => u * (k / v) : (u) => u + (k - v);
      let d = M(S), f = M(w);
      return d < g.min && (f = g.scale === "log" ? f * g.min / d : f + g.min - d, d = g.min), f > g.max && (d = g.scale === "log" ? d * g.max / f : d - (f - g.max), f = g.max), U(t, s, d, f);
    }
    const m = K(t, l.x, c.width, c.pad), h = t.axis.rows ? c.bands.reduce((v, k) => Math.abs(k.top + k.height / 2 - l.y) < Math.abs(v.top + v.height / 2 - l.y) ? k : v).id : void 0;
    return q(t, s, m, h);
  };
}
function Jt(t, s, i, o, n) {
  const c = t.cards.find((m) => m.id === i);
  if (!c?.range) return null;
  const e = Y(t, n), r = e.parts.find((m) => m.name === "handle-" + s + "-" + i), a = t.behaviour?.rules.find((m) => m.kind === "rangeWidth" && m.on), l = t.axis;
  return (m) => {
    let h = B(t, K(t, m.x - o.x + r.width / 2, e.width, e.pad));
    const [v, k] = c.range;
    let g;
    s === "lo" && h > k && (h = k, g = "The low end stays at or below the high end."), s === "hi" && h < v && (h = v, g = "The high end stays at or above the low end.");
    const S = s === "lo" ? k : v, w = Wt(l, h, S), M = (f) => l.scale === "log" ? s === "lo" ? S / 10 ** f : S * 10 ** f : s === "lo" ? S - f : S + f;
    return a?.max !== void 0 && w > a.max && (h = B(t, M(a.max)), g = "This range is as wide as the board allows: commit to a narrower band."), a?.min !== void 0 && w < a.min && (h = B(t, M(a.min)), g = "This range is as narrow as the board allows."), { next: s === "lo" ? U(t, i, h, k) : U(t, i, v, h), ...g && { clampedReason: g } };
  };
}
function Vt(t, s, i) {
  const o = t.cards.find((a) => a.id === i);
  if (!o || L(t).has(i)) return null;
  const n = t.axis, c = o.at ?? ft(n, 0.5), e = o.at === void 0 ? B(t, c) : P(t, c, s), r = o.range ? U(t, i, P(t, o.range[0], s), P(t, o.range[1], s)) : q(t, i, e);
  return () => ({ next: r });
}
function Qt(t, s) {
  const i = [];
  let o = t;
  for (const n of s.cards) {
    const c = t.cards.find((e) => e.id === n.id);
    c && (c.at === n.at && c.row === n.row && c.laneId === n.laneId && JSON.stringify(c.range) === JSON.stringify(n.range) || (n.at === void 0 ? i.push({ kind: "place_card", card: { id: n.id }, tray: !0 }) : n.range ? i.push({ kind: "set_value", card: { id: n.id }, low: n.range[0], high: n.range[1] }) : i.push({ kind: "place_card", card: { id: n.id }, at: n.at, ...n.row !== void 0 && n.row !== c.row && { row: { id: n.row } } }), o = { ...o, cards: o.cards.map((e) => e.id === n.id ? n : e) }));
  }
  return [...i, ...Et(o, s)];
}
function Zt(t, s) {
  const i = t.axis, o = Y(t, s.layout), { width: n, pad: c, lineY: e } = o, r = o.r, a = (d) => C(t, d, n, c), l = [], m = gt(t), h = Ct(t), v = o.parts.filter((d) => d.marker), k = (d, f) => v.reduce((u, y) => d >= y.x - 4 && d <= y.x + y.width + 4 && u > y.y - 6 && u < y.y + y.height + 18 ? Math.min(u, y.y - 8) : u, f);
  l.push({ t: "line", x1: c, y1: e, x2: n - c, y2: e, color: h.ink, width: 4, role: "axis-line" });
  for (const d of dt(t))
    l.push({ t: "line", x1: a(d.at), y1: e - (d.major ? 10 : 6), x2: a(d.at), y2: e + (d.major ? 10 : 6), color: h.ink, width: d.major ? 2 : 1 }), d.major && l.push({ t: "text", x: a(d.at), y: e + r(30) + 4, text: d.text, color: h.ink, size: s.layout?.narrow ? r(12) : r(15), anchor: "middle", role: "axis-tick" });
  i.labels && (l.push({ t: "text", x: c, y: e - 18, text: i.labels[0], color: h.ink, size: r(16), anchor: "start", bold: !0, role: "axis-end" }), l.push({ t: "text", x: n - c, y: e - 18, text: i.labels[1], color: h.ink, size: r(16), anchor: "end", bold: !0, role: "axis-end" }));
  for (const d of i.anchors ?? [])
    l.push({ t: "line", x1: a(d.at), y1: o.nameH + r(22), x2: a(d.at), y2: e, color: h.week, width: 2, dash: "5 5", role: "axis-anchor" }), l.push({ t: "rect", x: a(d.at) - 7, y: e - 7, w: 14, h: 14, rx: 3, color: h.week }), l.push({ t: "text", x: a(d.at), y: o.nameH + r(14), text: d.label, color: h.ink, size: r(14), anchor: "middle", halo: h.halo });
  for (const d of o.parts) {
    if (!d.name.startsWith("card-")) continue;
    const f = t.cards.find((u) => "card-" + u.id === d.name);
    if (f.at !== void 0) {
      if (f.range) {
        l.push({ t: "rect", x: a(f.range[0]), y: e - 6, w: Math.max(2, a(f.range[1]) - a(f.range[0])), h: 12, rx: 6, color: h.bar, opacity: 0.55, role: "axis-range" });
        for (const u of ["lo", "hi"]) {
          const y = o.parts.find((A) => A.name === "handle-" + u + "-" + f.id);
          if (!y) continue;
          l.push({ t: "rect", x: y.x + y.width / 2 - 5, y: d.y + 8, w: 10, h: d.height - 16, rx: 5, color: h.bar, role: "grip-" + u });
          const x = a(f.range[u === "lo" ? 0 : 1]);
          l.push({ t: "path", d: `M ${x - 9} ${e - 16} H ${x + 9} L ${x} ${e - 1} Z`, color: h.bar, fill: h.bar, width: 1.5, role: "grip-" + u + "-line" });
        }
        continue;
      }
      d.marker && d.y + d.height >= e - 4 || (l.push({ t: "line", x1: a(f.at), y1: d.y + d.height, x2: a(f.at), y2: e, color: h.ink, width: 2, role: "axis-stem" }), l.push({ t: "rect", x: a(f.at) - 6, y: e - 6, w: 12, h: 12, rx: 6, color: m.has(f.id) ? h.bar : h.week }));
    }
  }
  const g = xt(t), S = t.tally?.viewer === "host", w = g && (g.show === "always" || S || g.show === "after-answer" && Ht(t));
  if (o.histTop !== null && t.tally?.as === "distribution" && w) {
    const d = o.histTop;
    for (const x of Rt(t, n, c, z))
      x.h > 0 && l.push({ t: "rect", x: x.x + 2, y: d + z - x.h, w: Math.max(1, x.w - 4), h: x.h, rx: 3, color: h.bin, opacity: 0.6, role: "axis-bin", anim: { kind: "drop", key: "bin-" + x.x, delay: 30 } });
    l.push({ t: "line", x1: c, y1: d + z, x2: n - c, y2: d + z, color: h.faint, width: 1 });
    const f = [], u = t.cards.find((x) => m.has(x.id) && x.at !== void 0);
    u && f.push({ at: u.range ? (u.range[0] + u.range[1]) / 2 : u.at, text: "you", color: h.shift }), t.tally.median !== void 0 && f.push({ at: t.tally.median, text: "class median", color: h.ink });
    const y = s.release?.truth;
    if (y?.t === "values" && ot(t)?.truth) for (const x of Object.values(y.at)) f.push({ at: x, text: "truth", color: h.close.full });
    f.forEach((x, A) => {
      l.push({ t: "line", x1: a(x.at), y1: d - 4 - A * r(17) + 2, x2: a(x.at), y2: d + z, color: x.color, width: 2, dash: x.text === "class median" ? "6 4" : void 0, role: "axis-mark-" + x.text.replace(" ", "-") }), l.push({ t: "text", x: a(x.at), y: d - 8 - A * r(17), text: x.text, color: x.color, size: r(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-label" });
    }), l.push({ t: "text", x: n - c, y: d + z + r(20), text: t.tally.n + (t.tally.n === 1 ? " answer" : " answers"), color: h.ink, size: r(13), anchor: "end" });
  }
  for (const [d, f] of Object.entries(s.earlier ?? {})) {
    const u = t.cards.find((H) => H.id === d);
    if (!u || u.at === void 0 || !Number.isFinite(f)) continue;
    const y = a(f), x = a(u.at), A = e - 40;
    if (l.push({ t: "rect", x: y - 7, y: e - 7, w: 14, h: 14, rx: 7, color: h.week, role: "axis-earlier" }), Math.abs(x - y) > 8) {
      const H = "M" + y + " " + (e - 8) + " C" + y + " " + A + " " + x + " " + A + " " + (x - Math.sign(x - y) * 10) + " " + (e - 14);
      l.push({ t: "path", d: H, color: h.shift, width: 3, role: "axis-shift", arrow: { x: x - Math.sign(x - y) * 6, y: e - 10, angle: x > y ? 60 : 120 }, anim: { kind: "draw", key: "shift-" + d + "-" + f + "-" + u.at } });
    }
    const T = i.scale === "log" ? "×" + Number((u.at / f).toPrecision(2)) : (u.at - f >= 0 ? "+" : "−") + Number(Math.abs(u.at - f).toPrecision(3));
    l.push({ t: "text", x: (y + x) / 2, y: k((y + x) / 2, A - 6), text: Math.abs(x - y) > 8 ? "You moved " + T : "You stayed put", color: h.shift, size: r(15), anchor: "middle", bold: !0, halo: h.halo, role: "axis-shift-label" });
  }
  const M = s.release?.truth;
  return M?.t === "values" && ot(t)?.truth && Object.keys(M.at).sort((f, u) => M.at[f] - M.at[u]).forEach((f, u) => {
    const y = M.at[f], x = a(y), A = M.close[f] ?? "off", T = h.close[A], H = t.cards.find((F) => F.id === f), _ = H?.range ? void 0 : H?.at;
    _ !== void 0 && Math.abs(a(_) - x) > 2 && l.push({
      t: "path",
      d: "M" + a(_) + " " + (e + 16) + " Q" + (a(_) + x) / 2 + " " + (e + 40) + " " + x + " " + (e + 16),
      color: T,
      width: 3,
      role: "axis-drift-" + A,
      arrow: { x, y: e + 16, angle: x > a(_) ? -30 : 210 },
      anim: { kind: "draw", key: "drift-" + f + "-" + _ + "-" + y, delay: 160 + u * 140 }
    }), l.push({ t: "rect", x: x - 9, y: e - 9, w: 18, h: 18, rx: 9, color: T, role: "axis-truth", anim: { kind: t.axis.mode === "estimate" ? "pulse" : "drop", key: "truth-" + f + "-" + y, delay: u * 140 } }), l.push({ t: "text", x, y: k(x, e - 18), text: R(t, y), color: T, size: r(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-truth-label" });
  }), l;
}
function qt(t, s, { key: i, shiftKey: o }) {
  const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s), c = n ? n[2] : /^card-(.+)$/.exec(s)?.[1], e = c ? t.cards.find((l) => l.id === c) : void 0;
  if (!e || L(t).has(e.id)) return null;
  const r = (o ? 10 : 1) * (i === "ArrowLeft" ? -1 : i === "ArrowRight" ? 1 : 0);
  if (e.range && n && (n[1] === "lo" || n[1] === "hi") && r) {
    const [l, m] = e.range, h = P(t, n[1] === "lo" ? l : m, r);
    return [{ kind: "set_value", card: { id: e.id }, low: n[1] === "lo" ? Math.min(h, m) : l, high: n[1] === "hi" ? Math.max(h, l) : m }];
  }
  if (r && e.at !== void 0)
    return e.range ? [{ kind: "set_value", card: { id: e.id }, low: P(t, e.range[0], r), high: P(t, e.range[1], r) }] : [{ kind: "place_card", card: { id: e.id }, at: P(t, e.at, r) }];
  if (i === "Enter" && e.at === void 0) return [{ kind: "place_card", card: { id: e.id }, at: ft(t.axis, 0.5) }];
  const a = t.axis.rows;
  if (a && e.at !== void 0 && (i === "ArrowUp" || i === "ArrowDown")) {
    const l = a.findIndex((h) => h.id === e.row), m = a[Math.min(a.length - 1, Math.max(0, l + (i === "ArrowUp" ? -1 : 1)))];
    return m.id === e.row ? null : [{ kind: "place_card", card: { id: e.id }, at: e.at, row: { id: m.id } }];
  }
  return (i === "Escape" || i === "Backspace") && e.at !== void 0 ? [{ kind: "place_card", card: { id: e.id }, tray: !0 }] : null;
}
const bt = {
  laneCues: !1,
  places: (t, s) => Y(t, s),
  notes: (t, s, i, o) => At(Y(t, s).parts, t, i, o),
  editsBetween: Qt,
  layer: (t) => Lt(t, (s, i) => Zt(s, i)),
  chooser: (t, s, i, o) => Gt(t, s, i, o),
  refusalAt(t, s) {
    const i = t.cards.find((o) => o.id === s);
    return i && L(t).has(s) ? { laneId: i.laneId, reason: "“" + i.label + "” is an anchor: it stays put." } : null;
  },
  dropTargets(t, s, i) {
    const o = t.cards.find((a) => a.id === s);
    if (!o || L(t).has(s)) return [];
    const n = Y(t, i), { tray: c } = ht(t), e = n.bands.map((a, l) => {
      const m = l === n.bands.length - 1, h = m ? n.lineY + 22 : a.top + a.height;
      return {
        name: "band-" + (a.id || "line"),
        x: n.pad - 16,
        y: a.top,
        width: n.width - 2 * n.pad + 32,
        height: h - a.top,
        open: !0,
        ...m && { line: { x1: n.pad, x2: n.width - n.pad, y: n.lineY } }
      };
    }), r = o.laneId !== c ? n.parts.find((a) => a.name === "column-" + c) : void 0;
    return r && e.push({ name: "column-" + c, x: r.x, y: r.y, width: r.width, height: r.height, open: !0 }), e;
  },
  handleDrag(t, s, i, o) {
    const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s);
    if (!n) return null;
    if (n[1] === "lo" || n[1] === "hi") return Jt(t, n[1], n[2], i, o);
    const c = Vt(t, n[1] === "dec" ? -1 : 1, n[2]);
    return c ? () => c() : null;
  },
  keyEdit: qt,
  cardKeys: "Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.",
  cardName(t, s) {
    const i = t.cards.find((e) => e.id === s);
    if (!i) return null;
    const o = i.label || "Empty chip", n = L(t).has(i.id), c = i.row && t.axis?.rows?.find((e) => e.id === i.row)?.label;
    return i.range ? o + ", " + R(t, i.range[0]) + " to " + R(t, i.range[1]) + ". Left and Right move the range; its two ends move on their own." : i.at !== void 0 ? o + ", at " + R(t, i.at) + (c ? " on " + c : "") + (n ? ": an anchor, it stays put." : ". Left and Right move it along the line, Shift for ten steps" + (t.axis?.rows ? "; Up and Down change its row" : "") + "; Escape takes it back to the tray.") : o + ", in " + t.lanes[1].label + ". Enter puts it on the middle of the line.";
  },
  cardOfPart: (t, s) => {
    const i = /^(?:card|handle-(?:lo|hi|dec|inc))-(.+)$/.exec(s);
    return i && t.cards.some((o) => o.id === i[1]) ? i[1] : null;
  },
  label(t, s) {
    const i = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s), o = i ? t.cards.find((n) => n.id === i[2]) : void 0;
    return !i || !o ? null : i[1] === "lo" || i[1] === "hi" ? (i[1] === "lo" ? "Low end" : "High end") + " of " + o.label + ", " + R(t, o.range[i[1] === "lo" ? 0 : 1]) + ". Left and Right move it." : (i[1] === "dec" ? "Lower " : "Raise ") + o.label + (o.at !== void 0 ? ", now " + R(t, o.at) : "") + ".";
  }
};
Tt("axis", bt);
export {
  Z as MARKER_HIT,
  Gt as axisDragBehavior,
  Qt as axisEditsBetween,
  Ct as axisInk,
  bt as axisKit,
  Y as axisLayout,
  Ut as axisMarker,
  rn as markerPath,
  Zt as paintAxis
};
