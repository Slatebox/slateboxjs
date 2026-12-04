import { partNotes as at, workshopEditsBetween as st, registerBoardKit as ot } from "./boards.mjs";
import { axisText as E, axisLocked as N, axisPlace as $, axisValueOfX as O, axisSetRange as j, axisAreas as rt, axisRules as V, axisX as W, axisSnap as I, axisTicks as lt, axisAnswered as ct, axisHistogram as ht, closenessInk as X, axisStep as dt } from "./workshop-axis.mjs";
import { createBoardLayer as xt, axisValueAt as q, axisDistance as ut, layerInk as y, tallyRule as Z, revealRule as G, axisAnswerCards as ft } from "./workshop-model.mjs";
const Y = "var(--slatebox-board-shift, #a855f7)", pt = "var(--slatebox-board-bin, #7fa6c4)", wt = 1600, b = 90, gt = 120, mt = 168, yt = 60, Q = 104, _ = 86, K = 40, tt = (t) => new Set(ft(t)), vt = (t) => Z(t)?.as === "distribution";
function kt(t, s, i, l) {
  const n = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
  for (const e of s) (c.get(e.row ?? "") ?? c.set(e.row ?? "", []).get(e.row ?? "")).push(e);
  for (const e of c.values()) {
    const h = [];
    for (const o of [...e].sort((p, d) => p.at - d.at || p.id.localeCompare(d.id))) {
      const p = W(t, o.at, i, b);
      let d = 0;
      for (; h.some((g) => g.level === d && Math.abs(g.x - p) < l + 6); ) d++;
      h.push({ x: p, level: d }), n.set(o.id, d);
    }
  }
  return n;
}
function B(t, s = {}) {
  const i = t.axis, l = !!s.narrow, n = l ? Math.max(300, s.width ?? 390) : wt, c = l ? 36 : b, e = l ? 112 : mt, h = l ? 52 : yt, { line: o, tray: p } = rt(t), d = [], g = t.cards.filter((u) => u.laneId === o && u.at !== void 0), k = kt(t, g.filter((u) => !u.range), n, e), v = i.rows ?? [{ id: "", label: "" }], r = (u) => Math.max(0, ...g.filter((M) => (M.row ?? "") === u).map((M) => k.get(M.id) ?? 0)), x = [];
  let w = K + (i.anchors?.length ? 30 : 0);
  for (const u of v) {
    const M = gt + r(u.id) * (h + 6);
    x.push({ id: u.id, top: w, height: M }), w += M;
  }
  const f = w + 14, a = vt(t) ? f + 104 : null, m = a !== null ? a + _ + 36 : f + 54, S = tt(t), T = l ? t.cards.filter((u) => S.has(u.id)) : [], z = m, A = z + T.length * 56 + (T.length ? 10 : 0);
  d.push({ name: "column-" + o, x: 0, y: 0, width: n, height: a !== null ? a + _ + 28 : f + 44, fill: "transparent", lineWidth: 0 }), d.push({ name: "lane-" + o, x: 8, y: 4, width: Math.min(360, n - 16), height: 32, text: t.lanes[0].label, fill: "transparent", lineWidth: 0, fontSize: 15 }), d.push({ name: "caption-" + o, x: n - 220, y: 4, width: 212, height: 32, text: V.caption(t, o), fill: "transparent", lineWidth: 0, fontSize: 14 });
  for (const u of g) {
    const M = x.find((H) => H.id === (u.row ?? "")) ?? x[0], D = k.get(u.id) ?? 0, L = M.top + M.height - h - 26 - D * (h + 6);
    if (u.range) {
      const H = W(t, u.range[0], n, c), C = W(t, u.range[1], n, c), it = Math.min(H, C - 64 / 2), J = Math.max(64, C - H);
      d.push({ name: "card-" + u.id, x: Math.min(it, n - c - J), y: L, width: J, height: h, text: u.label + `
` + E(t, u.range[0]) + " to " + E(t, u.range[1]), fontSize: l ? 12 : 14 }), d.push({ name: "handle-lo-" + u.id, x: H - 22, y: L - 4, width: 44, height: h + 8 }), d.push({ name: "handle-hi-" + u.id, x: C - 22, y: L - 4, width: 44, height: h + 8 });
      continue;
    }
    const nt = W(t, u.at, n, c);
    d.push({
      name: "card-" + u.id,
      x: nt - e / 2,
      y: L,
      width: e,
      height: h,
      text: u.label + `
` + E(t, u.at),
      fontSize: l ? 12 : 14,
      ...N(t).has(u.id) && { fill: "#ece7da", borderStyle: "dashed" }
    });
  }
  T.forEach((u, M) => {
    const D = z + M * 56;
    d.push({ name: "handle-dec-" + u.id, x: 8, y: D, width: 44, height: 44 }), d.push({ name: "handle-inc-" + u.id, x: n - 52, y: D, width: 44, height: 44 });
  }), d.push({ name: "column-" + p, x: 0, y: A, width: n, height: Q, fill: "transparent", line: "#c9c2b2", lineWidth: 1, borderStyle: "dashed" }), d.push({ name: "lane-" + p, x: 12, y: A + 6, width: 200, height: 28, text: t.lanes[1].label, fill: "transparent", lineWidth: 0, fontSize: 14 }), d.push({ name: "caption-" + p, x: 216, y: A + 6, width: 200, height: 28, text: V.caption(t, p), fill: "transparent", lineWidth: 0, fontSize: 13 });
  const U = t.cards.filter((u) => u.laneId === p), P = Math.max(1, Math.floor((n - 24) / (e + 12)));
  U.forEach((u, M) => {
    d.push({ name: "card-" + u.id, x: 12 + M % P * (e + 12), y: A + 38 + Math.floor(M / P) * (h + 8), width: e, height: h, text: u.label, fontSize: l ? 12 : 14 });
  });
  const et = Math.max(1, Math.ceil(U.length / P)), F = A + Math.max(Q, 38 + et * (h + 8));
  return d.find((u) => u.name === "column-" + p).height = F - A, { parts: d, width: n, height: F, lineY: f, pad: c, bands: x, histTop: a, trayTop: A };
}
const Mt = (t) => dt(t), R = (t, s, i) => t.axis.scale === "log" ? I(t, s * 10 ** (i * 0.05)) : I(t, s + i * Mt(t));
function St(t, s, i, l = {}) {
  const n = t.cards.find((o) => o.id === s);
  if (!n || N(t).has(s)) return null;
  const c = B(t, l), e = c.parts.find((o) => o.name === "card-" + s), h = c.lineY + 60;
  return (o) => {
    const p = { x: o.x - i.x + e.width / 2, y: o.y - i.y + e.height / 2 };
    if (p.y > h && !(c.histTop !== null && p.y < c.histTop + _)) return n.at === void 0 ? t : $(t, s, null);
    if (n.range) {
      const k = O(t, e.x + e.width / 2, c.width, c.pad), v = O(t, p.x, c.width, c.pad), r = t.axis, [x, w] = n.range, f = r.scale === "log" ? (S) => S * (v / k) : (S) => S + (v - k);
      let a = f(x), m = f(w);
      return a < r.min && (m = r.scale === "log" ? m * r.min / a : m + r.min - a, a = r.min), m > r.max && (a = r.scale === "log" ? a * r.max / m : a - (m - r.max), m = r.max), j(t, s, a, m);
    }
    const d = O(t, p.x, c.width, c.pad), g = t.axis.rows ? c.bands.reduce((k, v) => Math.abs(v.top + v.height / 2 - p.y) < Math.abs(k.top + k.height / 2 - p.y) ? v : k).id : void 0;
    return $(t, s, d, g);
  };
}
function Tt(t, s, i, l, n) {
  const c = t.cards.find((d) => d.id === i);
  if (!c?.range) return null;
  const e = B(t, n), h = e.parts.find((d) => d.name === "handle-" + s + "-" + i), o = t.behaviour?.rules.find((d) => d.kind === "rangeWidth" && d.on), p = t.axis;
  return (d) => {
    let g = I(t, O(t, d.x - l.x + h.width / 2, e.width, e.pad));
    const [k, v] = c.range;
    let r;
    s === "lo" && g > v && (g = v, r = "The low end stays at or below the high end."), s === "hi" && g < k && (g = k, r = "The high end stays at or above the low end.");
    const x = s === "lo" ? v : k, w = ut(p, g, x), f = (m) => p.scale === "log" ? s === "lo" ? x / 10 ** m : x * 10 ** m : s === "lo" ? x - m : x + m;
    return o?.max !== void 0 && w > o.max && (g = I(t, f(o.max)), r = "This range is as wide as the board allows: commit to a narrower band."), o?.min !== void 0 && w < o.min && (g = I(t, f(o.min)), r = "This range is as narrow as the board allows."), { next: s === "lo" ? j(t, i, g, v) : j(t, i, k, g), ...r && { clampedReason: r } };
  };
}
function zt(t, s, i) {
  const l = t.cards.find((o) => o.id === i);
  if (!l || N(t).has(i)) return null;
  const n = t.axis, c = l.at ?? q(n, 0.5), e = l.at === void 0 ? I(t, c) : R(t, c, s), h = l.range ? j(t, i, R(t, l.range[0], s), R(t, l.range[1], s)) : $(t, i, e);
  return () => ({ next: h });
}
function At(t, s) {
  const i = [];
  let l = t;
  for (const n of s.cards) {
    const c = t.cards.find((e) => e.id === n.id);
    c && (c.at === n.at && c.row === n.row && c.laneId === n.laneId && JSON.stringify(c.range) === JSON.stringify(n.range) || (n.at === void 0 ? i.push({ kind: "place_card", card: { id: n.id }, tray: !0 }) : n.range ? i.push({ kind: "set_value", card: { id: n.id }, low: n.range[0], high: n.range[1] }) : i.push({ kind: "place_card", card: { id: n.id }, at: n.at, ...n.row !== void 0 && n.row !== c.row && { row: { id: n.row } } }), l = { ...l, cards: l.cards.map((e) => e.id === n.id ? n : e) }));
  }
  return [...i, ...st(l, s)];
}
function _t(t, s) {
  const i = t.axis, l = B(t, s.layout), { width: n, pad: c, lineY: e } = l, h = (r) => W(t, r, n, c), o = [], p = tt(t);
  o.push({ t: "line", x1: c, y1: e, x2: n - c, y2: e, color: y.canvasInk, width: 4, role: "axis-line" });
  for (const r of lt(t))
    o.push({ t: "line", x1: h(r.at), y1: e - (r.major ? 10 : 6), x2: h(r.at), y2: e + (r.major ? 10 : 6), color: y.canvasInk, width: r.major ? 2 : 1 }), r.major && o.push({ t: "text", x: h(r.at), y: e + 34, text: r.text, color: y.canvasInk, size: s.layout?.narrow ? 12 : 15, anchor: "middle", role: "axis-tick" });
  i.labels && (o.push({ t: "text", x: c, y: e - 18, text: i.labels[0], color: y.canvasInk, size: 16, anchor: "start", bold: !0, role: "axis-end" }), o.push({ t: "text", x: n - c, y: e - 18, text: i.labels[1], color: y.canvasInk, size: 16, anchor: "end", bold: !0, role: "axis-end" }));
  for (const r of i.anchors ?? [])
    o.push({ t: "line", x1: h(r.at), y1: K + 22, x2: h(r.at), y2: e, color: y.week, width: 2, dash: "5 5", role: "axis-anchor" }), o.push({ t: "rect", x: h(r.at) - 7, y: e - 7, w: 14, h: 14, rx: 3, color: y.week }), o.push({ t: "text", x: h(r.at), y: K + 14, text: r.label, color: y.canvasInk, size: 14, anchor: "middle", halo: y.halo });
  for (const r of l.parts) {
    if (!r.name.startsWith("card-")) continue;
    const x = t.cards.find((w) => "card-" + w.id === r.name);
    if (x.at !== void 0) {
      if (x.range) {
        o.push({ t: "rect", x: h(x.range[0]), y: e - 6, w: Math.max(2, h(x.range[1]) - h(x.range[0])), h: 12, rx: 6, color: y.bar, opacity: 0.55, role: "axis-range" });
        for (const w of ["lo", "hi"]) {
          const f = l.parts.find((a) => a.name === "handle-" + w + "-" + x.id);
          f && o.push({ t: "rect", x: f.x + f.width / 2 - 5, y: f.y + 12, w: 10, h: f.height - 24, rx: 5, color: y.bar, role: "grip-" + w });
        }
        continue;
      }
      o.push({ t: "line", x1: h(x.at), y1: r.y + r.height, x2: h(x.at), y2: e, color: y.canvasInk, width: 2, role: "axis-stem" }), o.push({ t: "rect", x: h(x.at) - 6, y: e - 6, w: 12, h: 12, rx: 6, color: p.has(x.id) ? y.bar : y.week });
    }
  }
  const d = Z(t), g = t.tally?.viewer === "host", k = d && (d.show === "always" || g || d.show === "after-answer" && ct(t));
  if (l.histTop !== null && t.tally?.as === "distribution" && k) {
    const r = l.histTop;
    for (const a of ht(t, n, c, _))
      a.h > 0 && o.push({ t: "rect", x: a.x + 2, y: r + _ - a.h, w: Math.max(1, a.w - 4), h: a.h, rx: 3, color: pt, opacity: 0.6, role: "axis-bin", anim: { kind: "drop", key: "bin-" + a.x, delay: 30 } });
    o.push({ t: "line", x1: c, y1: r + _, x2: n - c, y2: r + _, color: y.faint, width: 1 });
    const x = [], w = t.cards.find((a) => p.has(a.id) && a.at !== void 0);
    w && x.push({ at: w.range ? (w.range[0] + w.range[1]) / 2 : w.at, text: "you", color: Y }), t.tally.median !== void 0 && x.push({ at: t.tally.median, text: "class median", color: y.canvasInk });
    const f = s.release?.truth;
    if (f?.t === "values" && G(t)?.truth) for (const a of Object.values(f.at)) x.push({ at: a, text: "truth", color: X.full });
    x.forEach((a, m) => {
      o.push({ t: "line", x1: h(a.at), y1: r - 4 - m * 17 + 2, x2: h(a.at), y2: r + _, color: a.color, width: 2, dash: a.text === "class median" ? "6 4" : void 0, role: "axis-mark-" + a.text.replace(" ", "-") }), o.push({ t: "text", x: h(a.at), y: r - 8 - m * 17, text: a.text, color: a.color, size: 14, anchor: "middle", bold: !0, halo: y.halo, role: "axis-label" });
    }), o.push({ t: "text", x: n - c, y: r + _ + 20, text: t.tally.n + (t.tally.n === 1 ? " answer" : " answers"), color: y.canvasInk, size: 13, anchor: "end" });
  }
  for (const [r, x] of Object.entries(s.earlier ?? {})) {
    const w = t.cards.find((T) => T.id === r);
    if (!w || w.at === void 0 || !Number.isFinite(x)) continue;
    const f = h(x), a = h(w.at), m = e - 40;
    if (o.push({ t: "rect", x: f - 7, y: e - 7, w: 14, h: 14, rx: 7, color: y.week, role: "axis-earlier" }), Math.abs(a - f) > 8) {
      const T = "M" + f + " " + (e - 8) + " C" + f + " " + m + " " + a + " " + m + " " + (a - Math.sign(a - f) * 10) + " " + (e - 14);
      o.push({ t: "path", d: T, color: Y, width: 3, role: "axis-shift", arrow: { x: a - Math.sign(a - f) * 6, y: e - 10, angle: a > f ? 60 : 120 }, anim: { kind: "draw", key: "shift-" + r + "-" + x + "-" + w.at } });
    }
    const S = i.scale === "log" ? "×" + Number((w.at / x).toPrecision(2)) : (w.at - x >= 0 ? "+" : "−") + Number(Math.abs(w.at - x).toPrecision(3));
    o.push({ t: "text", x: (f + a) / 2, y: m - 6, text: Math.abs(a - f) > 8 ? "You moved " + S : "You stayed put", color: Y, size: 15, anchor: "middle", bold: !0, halo: y.halo, role: "axis-shift-label" });
  }
  const v = s.release?.truth;
  return v?.t === "values" && G(t)?.truth && Object.keys(v.at).sort((x, w) => v.at[x] - v.at[w]).forEach((x, w) => {
    const f = v.at[x], a = h(f), m = v.close[x] ?? "off", S = X[m], T = t.cards.find((A) => A.id === x), z = T?.range ? void 0 : T?.at;
    z !== void 0 && Math.abs(h(z) - a) > 2 && o.push({
      t: "path",
      d: "M" + h(z) + " " + (e + 16) + " Q" + (h(z) + a) / 2 + " " + (e + 40) + " " + a + " " + (e + 16),
      color: S,
      width: 3,
      role: "axis-drift-" + m,
      arrow: { x: a, y: e + 16, angle: a > h(z) ? -30 : 210 },
      anim: { kind: "draw", key: "drift-" + x + "-" + z + "-" + f, delay: 160 + w * 140 }
    }), o.push({ t: "rect", x: a - 9, y: e - 9, w: 18, h: 18, rx: 9, color: S, role: "axis-truth", anim: { kind: t.axis.mode === "estimate" ? "pulse" : "drop", key: "truth-" + x + "-" + f, delay: w * 140 } }), o.push({ t: "text", x: a, y: e - 18, text: E(t, f), color: S, size: 14, anchor: "middle", bold: !0, halo: y.halo, role: "axis-truth-label" });
  }), o;
}
function Rt(t, s, { key: i, shiftKey: l }) {
  const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s), c = n ? n[2] : /^card-(.+)$/.exec(s)?.[1], e = c ? t.cards.find((p) => p.id === c) : void 0;
  if (!e || N(t).has(e.id)) return null;
  const h = (l ? 10 : 1) * (i === "ArrowLeft" ? -1 : i === "ArrowRight" ? 1 : 0);
  if (e.range && n && (n[1] === "lo" || n[1] === "hi") && h) {
    const [p, d] = e.range, g = R(t, n[1] === "lo" ? p : d, h);
    return [{ kind: "set_value", card: { id: e.id }, low: n[1] === "lo" ? Math.min(g, d) : p, high: n[1] === "hi" ? Math.max(g, p) : d }];
  }
  if (h && e.at !== void 0)
    return e.range ? [{ kind: "set_value", card: { id: e.id }, low: R(t, e.range[0], h), high: R(t, e.range[1], h) }] : [{ kind: "place_card", card: { id: e.id }, at: R(t, e.at, h) }];
  if (i === "Enter" && e.at === void 0) return [{ kind: "place_card", card: { id: e.id }, at: q(t.axis, 0.5) }];
  const o = t.axis.rows;
  if (o && e.at !== void 0 && (i === "ArrowUp" || i === "ArrowDown")) {
    const p = o.findIndex((g) => g.id === e.row), d = o[Math.min(o.length - 1, Math.max(0, p + (i === "ArrowUp" ? -1 : 1)))];
    return d.id === e.row ? null : [{ kind: "place_card", card: { id: e.id }, at: e.at, row: { id: d.id } }];
  }
  return (i === "Escape" || i === "Backspace") && e.at !== void 0 ? [{ kind: "place_card", card: { id: e.id }, tray: !0 }] : null;
}
const Et = {
  laneCues: !1,
  places: (t, s) => B(t, s),
  notes: (t, s, i, l) => at(B(t, s).parts, t, i, l),
  editsBetween: At,
  layer: (t) => xt(t, (s, i) => _t(s, i)),
  chooser: (t, s, i, l) => St(t, s, i, l),
  refusalAt(t, s) {
    const i = t.cards.find((l) => l.id === s);
    return i && N(t).has(s) ? { laneId: i.laneId, reason: "“" + i.label + "” is an anchor: it stays put." } : null;
  },
  handleDrag(t, s, i, l) {
    const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s);
    if (!n) return null;
    if (n[1] === "lo" || n[1] === "hi") return Tt(t, n[1], n[2], i, l);
    const c = zt(t, n[1] === "dec" ? -1 : 1, n[2]);
    return c ? () => c() : null;
  },
  keyEdit: Rt,
  cardKeys: "Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.",
  cardOfPart: (t, s) => {
    const i = /^(?:card|handle-(?:lo|hi|dec|inc))-(.+)$/.exec(s);
    return i && t.cards.some((l) => l.id === i[1]) ? i[1] : null;
  },
  label(t, s) {
    const i = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(s), l = i ? t.cards.find((n) => n.id === i[2]) : void 0;
    return !i || !l ? null : i[1] === "lo" || i[1] === "hi" ? (i[1] === "lo" ? "Low end" : "High end") + " of " + l.label + ", " + E(t, l.range[i[1] === "lo" ? 0 : 1]) + ". Left and Right move it." : (i[1] === "dec" ? "Lower " : "Raise ") + l.label + (l.at !== void 0 ? ", now " + E(t, l.at) : "") + ".";
  }
};
ot("axis", Et);
export {
  St as axisDragBehavior,
  At as axisEditsBetween,
  Et as axisKit,
  B as axisLayout,
  _t as paintAxis
};
