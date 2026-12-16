import { workshopEditsBetween as At, partNotes as Et, registerBoardKit as Ht } from "./boards.mjs";
import { m as re } from "./boards.mjs";
import { axisLocked as L, axisPlace as b, axisValueOfX as U, axisSetRange as F, closenessInk as Rt, axisText as T, axisAreas as ht, axisRules as st, axisX as C, axisTicks as dt, axisAnswered as Tt, axisHistogram as _t, axisSnap as B, axisStep as zt } from "./workshop-axis.mjs";
import { axisValueAt as ft, axisDistance as Wt } from "./workshop-learn.mjs";
import { layerInk as I, boardPalette as Lt, mix as ot, createBoardLayer as Nt, tallyRule as xt, revealRule as rt, readableOn as Z, contrast as lt, axisAnswerCards as Pt } from "./workshop-model.mjs";
const Bt = "var(--slatebox-board-shift, #a855f7)", Ot = "var(--slatebox-board-bin, #7fa6c4)", Yt = 1600, ut = 90, Dt = 120, $t = 168, pt = 60, ct = 104, z = 86, jt = 40, wt = 1.35, mt = 1.5, It = 64;
function Ct(t) {
const o = t.appearance?.palette;
if (!o) return { ink: I.canvasInk, week: I.week, bar: I.bar, faint: I.faint, halo: I.halo, bin: Ot, shift: Bt, close: { ...Rt } };
const r = Lt(o).column, n = (...a) => {
const i = Z(r, ...a);
return lt(i, r) >= 4.5 ? i : Z(r, "#111111", "#ffffff");
}, l = (...a) => {
const i = Z(r, ...a);
return lt(i, r) >= 3 ? i : n(o.ink, o.paper);
}, e = n(o.ink, o.paper);
return {
ink: e,
halo: r,
faint: ot(r, e, 0.25),
week: ot(r, e, 0.5),
bar: l(o.accent, e),
bin: l("#7fa6c4", "#3f6f8e"),
shift: n("#c4a1ff", "#7e22ce"),
close: { full: n("#6fd0a4", "#1f7a5c"), half: n("#f6cf86", "#a15c07"), off: n("#ff9a62", "#b93c0b") }
};
}
const gt = (t) => new Set(Pt(t)), Kt = (t) => xt(t)?.as === "distribution", q = 44;
function Ut(t, o = {}) {
const s = !!o.narrow, r = o.lesson ? s ? mt : wt : 1, n = (g) => Math.round(g * r), l = n(s ? 12 : 14), e = l * 1.3, a = 6, i = 0.8, c = t.cards;
if (!c.length || t.axis.range) return null;
const m = [t.axis.min, t.axis.max, ...dt(t).map((g) => g.at), ...c.flatMap((g) => g.at === void 0 ? [] : [g.at])], h = (g) => Math.max(0, ...g.map((A) => A.length)) * l * 0.56 + 10, k = Math.max(h(c.map((g) => g.label || " ")) + (a + e) / i, h(m.map((g) => T(t, g))) + (a + 2 * e) / i), v = Math.max(q / i, n(s ? 64 : 84)), w = n(s ? 150 : 200);
if (k > w) return null;
const H = Math.round(Math.max(v, k));
if (o.lesson && !s) {
const g = yt(n), d = (t.axis.rows?.length ?? 1) > 1 ? g - 10 : g + 10;
if (Math.round(H * i) > d) {
const x = Math.ceil(a + 2 * e), p = Math.max(Math.round(q * i), Math.min(Math.round(0.8 * g), d - x)), y = Math.round(p / i), f = Math.ceil(h([...c.map((E) => E.label || " "), ...m.map((E) => T(t, E))])) + 12, M = Math.max(y, f, q);
return { width: M, height: x + p, font: l, tri: { x: Math.round((M - y) / 2), y: x, width: y, height: p } };
}
}
return { width: H, height: Math.round(H * i), font: l };
}
const yt = (t) => t(pt) + 44;
function Ft(t, o, s, r) {
const n = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
for (const e of o) (l.get(e.row ?? "") ?? l.set(e.row ?? "", []).get(e.row ?? "")).push(e);
for (const e of l.values()) {
const a = [];
for (const i of [...e].sort((c, m) => c.at - m.at || c.id.localeCompare(m.id))) {
const c = C(t, i.at, s, ut);
let m = 0;
for (; a.some((h) => h.level === m && Math.abs(h.x - c) < r + 6); ) m++;
a.push({ x: c, level: m }), n.set(i.id, m);
}
}
return n;
}
function Y(t, o = {}) {
const s = t.axis, r = !!o.narrow, n = r ? Math.max(300, o.width ?? 390) : Yt, l = r ? 36 : ut, e = o.lesson ? r ? mt : wt : 1, a = (u) => Math.round(u * e), i = a(r ? 112 : $t), c = a(r ? 52 : pt), m = a(r ? 12 : 14), h = a(jt), { line: k, tray: v } = ht(t), w = [], H = t.cards.filter((u) => u.laneId === k && u.at !== void 0), g = Ut(t, o), A = Ft(t, H.filter((u) => !u.range), n, g ? g.width : i), d = s.rows ?? [{ id: "", label: "" }], x = (u) => Math.max(0, ...H.filter((S) => (S.row ?? "") === u).map((S) => A.get(S.id) ?? 0)), p = [];
let y = h + (s.anchors?.length ? a(30) : 0);
const f = !!o.lesson, M = f && r;
for (const u of d) {
const S = g ? g.height : c, W = (M ? S + 34 : f ? yt(a) : a(Dt)) + x(u.id) * (S + 6);
p.push({ id: u.id, top: y, height: W }), y += W;
}
const E = y + 14, R = Kt(t) ? E + a(f ? It : 104) : null, _ = t.cards.filter((u) => u.laneId === v), K = f && _.length > 0, Mt = R !== null && !K ? R + z + 36 : E + a(54), kt = gt(t), tt = t.cards.filter((u) => kt.has(u.id)), X = r && !(M && tt.length > 2) ? tt : [], et = Mt, N = et + X.length * 56 + (X.length ? 10 : 0);
w.push({ name: "column-" + k, x: 0, y: 0, width: n, height: R !== null ? R + z + 28 : E + 44, fill: "transparent", lineWidth: 0 }), w.push({ name: "lane-" + k, x: 8, y: 4, width: Math.min(a(360), n - 16), height: h - 8, text: t.lanes[0].label, fill: "transparent", lineWidth: 0, fontSize: a(15) }), w.push({ name: "caption-" + k, x: n - 220, y: 4, width: 212, height: h - 8, text: st.caption(t, k), fill: "transparent", lineWidth: 0, fontSize: a(14), ...e > 1 && { textXAlign: "right" } });
for (const u of H) {
const S = p.find((O) => O.id === (u.row ?? "")) ?? p[0], W = A.get(u.id) ?? 0, $ = S.top + S.height - c - 26 - W * (c + 6);
if (u.range) {
const O = C(t, u.range[0], n, l), j = C(t, u.range[1], n, l), St = Math.min(O, j - 64 / 2), it = Math.max(64, j - O);
w.push({ name: "card-" + u.id, x: Math.min(St, n - l - it), y: $, width: it, height: c, text: u.label + `
` + T(t, u.range[0]) + " to " + T(t, u.range[1]), fontSize: m });
const at = E + 18 - ($ - 4);
w.push({ name: "handle-lo-" + u.id, x: O - 22, y: $ - 4, width: 44, height: at }), w.push({ name: "handle-hi-" + u.id, x: j - 22, y: $ - 4, width: 44, height: at });
continue;
}
const nt = C(t, u.at, n, l);
if (g) {
const j = (S === p[p.length - 1] ? E - 2 : S.top + S.height - 10) - W * (g.height + 6);
w.push({
name: "card-" + u.id,
x: nt - g.width / 2,
y: j - g.height,
width: g.width,
height: g.height,
text: u.label + `
` + T(t, u.at),
fontSize: g.font,
marker: !0,
textYAlign: "middle",
...L(t).has(u.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
});
continue;
}
w.push({
name: "card-" + u.id,
x: nt - i / 2,
y: $,
width: i,
height: c,
text: u.label + `
` + T(t, u.at),
fontSize: m,
...L(t).has(u.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
});
}
X.forEach((u, S) => {
const W = et + S * 56;
w.push({ name: "handle-dec-" + u.id, x: 8, y: W, width: 44, height: 44 }), w.push({ name: "handle-inc-" + u.id, x: n - 52, y: W, width: 44, height: 44 });
});
const D = a(38);
w.push({ name: "column-" + v, x: 0, y: N, width: n, height: ct, fill: "transparent", line: "#c9c2b2", lineWidth: 1, borderStyle: "dashed" }), w.push({ name: "lane-" + v, x: 12, y: N + 6, width: 200, height: D - 10, text: t.lanes[1].label, fill: "transparent", lineWidth: 0, fontSize: a(14) }), w.push({ name: "caption-" + v, x: 216, y: N + 6, width: 200, height: D - 10, text: st.caption(t, v), fill: "transparent", lineWidth: 0, fontSize: a(f ? 14 : 13) });
const G = g?.width ?? i, J = g?.height ?? c, V = Math.max(1, Math.floor((n - 24) / (G + 12)));
_.forEach((u, S) => {
w.push({
name: "card-" + u.id,
x: 12 + S % V * (G + 12),
y: N + D + Math.floor(S / V) * (J + 8),
width: G,
height: J,
text: u.label,
fontSize: g?.font ?? m,
...g && { marker: !0, textYAlign: "middle" }
});
});
const vt = Math.max(1, Math.ceil(_.length / V)), Q = N + (o.lesson && !_.length ? D + 14 : Math.max(a(ct), D + vt * (J + 8)));
if (w.find((u) => u.name === "column-" + v).height = Q - N, K) {
const u = w.find((S) => S.name === "column-" + k);
u.height = Math.max(u.height, Q - u.y);
}
return { parts: w, width: n, height: Q, lineY: E, pad: l, bands: p, histTop: R, trayTop: N, r: a, nameH: h };
}
const Xt = (t) => zt(t), P = (t, o, s) => {
const r = t.axis;
if (r.scale === "log") {
const n = B(t, o), l = Math.sign(s);
let e = o, a = n, i = 0;
for (let c = 0; c < 400 && i < Math.abs(s); c++) {
e *= 10 ** (l * 0.05);
const m = B(t, e);
if (m !== a && (a = m, i++), e <= r.min || e >= r.max) break;
}
return a;
}
return B(t, o + s * Xt(t));
};
function Gt(t, o, s, r = {}) {
const n = t.cards.find((i) => i.id === o);
if (!n || L(t).has(o)) return null;
const l = Y(t, r), e = l.parts.find((i) => i.name === "card-" + o), a = l.lineY + 60;
return (i) => {
const c = { x: i.x - s.x + e.width / 2, y: i.y - s.y + e.height / 2 };
if (c.y > a && !(l.histTop !== null && c.y < l.histTop + z)) return n.at === void 0 ? t : b(t, o, null);
if (n.range) {
const k = U(t, e.x + e.width / 2, l.width, l.pad), v = U(t, c.x, l.width, l.pad), w = t.axis, [H, g] = n.range, A = w.scale === "log" ? (p) => p * (v / k) : (p) => p + (v - k);
let d = A(H), x = A(g);
return d < w.min && (x = w.scale === "log" ? x * w.min / d : x + w.min - d, d = w.min), x > w.max && (d = w.scale === "log" ? d * w.max / x : d - (x - w.max), x = w.max), F(t, o, d, x);
}
const m = U(t, c.x, l.width, l.pad), h = t.axis.rows ? l.bands.reduce((k, v) => Math.abs(v.top + v.height / 2 - c.y) < Math.abs(k.top + k.height / 2 - c.y) ? v : k).id : void 0;
return b(t, o, m, h);
};
}
function Jt(t, o, s, r, n) {
const l = t.cards.find((m) => m.id === s);
if (!l?.range) return null;
const e = Y(t, n), a = e.parts.find((m) => m.name === "handle-" + o + "-" + s), i = t.behaviour?.rules.find((m) => m.kind === "rangeWidth" && m.on), c = t.axis;
return (m) => {
let h = B(t, U(t, m.x - r.x + a.width / 2, e.width, e.pad));
const [k, v] = l.range;
let w;
o === "lo" && h > v && (h = v, w = "The low end stays at or below the high end."), o === "hi" && h < k && (h = k, w = "The high end stays at or above the low end.");
const H = o === "lo" ? v : k, g = Wt(c, h, H), A = (x) => c.scale === "log" ? o === "lo" ? H / 10 ** x : H * 10 ** x : o === "lo" ? H - x : H + x;
return i?.max !== void 0 && g > i.max && (h = B(t, A(i.max)), w = "This range is as wide as the board allows: commit to a narrower band."), i?.min !== void 0 && g < i.min && (h = B(t, A(i.min)), w = "This range is as narrow as the board allows."), { next: o === "lo" ? F(t, s, h, v) : F(t, s, k, h), ...w && { clampedReason: w } };
};
}
function Vt(t, o, s) {
const r = t.cards.find((i) => i.id === s);
if (!r || L(t).has(s)) return null;
const n = t.axis, l = r.at ?? ft(n, 0.5), e = r.at === void 0 ? B(t, l) : P(t, l, o), a = r.range ? F(t, s, P(t, r.range[0], o), P(t, r.range[1], o)) : b(t, s, e);
return () => ({ next: a });
}
function Qt(t, o) {
const s = [];
let r = t;
for (const n of o.cards) {
const l = t.cards.find((e) => e.id === n.id);
l && (l.at === n.at && l.row === n.row && l.laneId === n.laneId && JSON.stringify(l.range) === JSON.stringify(n.range) || (n.at === void 0 ? s.push({ kind: "place_card", card: { id: n.id }, tray: !0 }) : n.range ? s.push({ kind: "set_value", card: { id: n.id }, low: n.range[0], high: n.range[1] }) : s.push({ kind: "place_card", card: { id: n.id }, at: n.at, ...n.row !== void 0 && n.row !== l.row && { row: { id: n.row } } }), r = { ...r, cards: r.cards.map((e) => e.id === n.id ? n : e) }));
}
return [...s, ...At(r, o)];
}
function Zt(t, o) {
const s = t.axis, r = Y(t, o.layout), { width: n, pad: l, lineY: e } = r, a = r.r, i = (d) => C(t, d, n, l), c = [], m = gt(t), h = Ct(t), k = r.parts.filter((d) => d.marker), v = (d, x) => k.reduce((p, y) => d >= y.x - 4 && d <= y.x + y.width + 4 && p > y.y - 6 && p < y.y + y.height + 18 ? Math.min(p, y.y - 8) : p, x);
c.push({ t: "line", x1: l, y1: e, x2: n - l, y2: e, color: h.ink, width: 4, role: "axis-line" });
for (const d of dt(t))
c.push({ t: "line", x1: i(d.at), y1: e - (d.major ? 10 : 6), x2: i(d.at), y2: e + (d.major ? 10 : 6), color: h.ink, width: d.major ? 2 : 1 }), d.major && c.push({ t: "text", x: i(d.at), y: e + a(30) + 4, text: d.text, color: h.ink, size: o.layout?.narrow ? a(12) : a(15), anchor: "middle", role: "axis-tick" });
s.labels && (c.push({ t: "text", x: l, y: e - 18, text: s.labels[0], color: h.ink, size: a(16), anchor: "start", bold: !0, role: "axis-end" }), c.push({ t: "text", x: n - l, y: e - 18, text: s.labels[1], color: h.ink, size: a(16), anchor: "end", bold: !0, role: "axis-end" }));
for (const d of s.anchors ?? [])
c.push({ t: "line", x1: i(d.at), y1: r.nameH + a(22), x2: i(d.at), y2: e, color: h.week, width: 2, dash: "5 5", role: "axis-anchor" }), c.push({ t: "rect", x: i(d.at) - 7, y: e - 7, w: 14, h: 14, rx: 3, color: h.week }), c.push({ t: "text", x: i(d.at), y: r.nameH + a(14), text: d.label, color: h.ink, size: a(14), anchor: "middle", halo: h.halo });
for (const d of r.parts) {
if (!d.name.startsWith("card-")) continue;
const x = t.cards.find((p) => "card-" + p.id === d.name);
if (x.at !== void 0) {
if (x.range) {
c.push({ t: "rect", x: i(x.range[0]), y: e - 6, w: Math.max(2, i(x.range[1]) - i(x.range[0])), h: 12, rx: 6, color: h.bar, opacity: 0.55, role: "axis-range" });
for (const p of ["lo", "hi"]) {
const y = r.parts.find((M) => M.name === "handle-" + p + "-" + x.id);
if (!y) continue;
c.push({ t: "rect", x: y.x + y.width / 2 - 5, y: d.y + 8, w: 10, h: d.height - 16, rx: 5, color: h.bar, role: "grip-" + p });
const f = i(x.range[p === "lo" ? 0 : 1]);
c.push({ t: "path", d: `M ${f - 9} ${e - 16} H ${f + 9} L ${f} ${e - 1} Z`, color: h.bar, fill: h.bar, width: 1.5, role: "grip-" + p + "-line" });
}
continue;
}
d.marker && d.y + d.height >= e - 4 || (c.push({ t: "line", x1: i(x.at), y1: d.y + d.height, x2: i(x.at), y2: e, color: h.ink, width: 2, role: "axis-stem" }), c.push({ t: "rect", x: i(x.at) - 6, y: e - 6, w: 12, h: 12, rx: 6, color: m.has(x.id) ? h.bar : h.week }));
}
}
const w = xt(t), H = t.tally?.viewer === "host", g = w && (w.show === "always" || H || w.show === "after-answer" && Tt(t));
if (r.histTop !== null && t.tally?.as === "distribution" && g) {
const d = r.histTop;
for (const f of _t(t, n, l, z))
f.h > 0 && c.push({ t: "rect", x: f.x + 2, y: d + z - f.h, w: Math.max(1, f.w - 4), h: f.h, rx: 3, color: h.bin, opacity: 0.6, role: "axis-bin", anim: { kind: "drop", key: "bin-" + f.x, delay: 30 } });
c.push({ t: "line", x1: l, y1: d + z, x2: n - l, y2: d + z, color: h.faint, width: 1 });
const x = [], p = t.cards.find((f) => m.has(f.id) && f.at !== void 0);
p && x.push({ at: p.range ? (p.range[0] + p.range[1]) / 2 : p.at, text: "you", color: h.shift }), t.tally.median !== void 0 && x.push({ at: t.tally.median, text: "class median", color: h.ink });
const y = o.release?.truth;
if (y?.t === "values" && rt(t)?.truth) for (const f of Object.values(y.at)) x.push({ at: f, text: "truth", color: h.close.full });
for (const f of qt(x.map((M) => ({ x: i(M.at), text: M.text })), a(14), n)) {
const M = x[f.i];
if (c.push({ t: "line", x1: f.at, y1: d - 4, x2: f.at, y2: d + z, color: M.color, width: 2, dash: M.text === "class median" ? "6 4" : void 0, role: "axis-mark-" + M.text.replace(" ", "-") }), f.at < f.left + 2 || f.at > f.right - 2) {
const E = Math.min(Math.max(f.at, f.left + 2), f.right - 2);
c.push({ t: "line", x1: f.at, y1: d - 4, x2: E, y2: d - 8, color: M.color, width: 1.5, role: "axis-label-leader" });
}
c.push({ t: "text", x: (f.left + f.right) / 2, y: d - 8, text: M.text, color: M.color, size: a(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-label" });
}
c.push({ t: "text", x: n - l, y: d + z + a(20), text: t.tally.n + (t.tally.n === 1 ? " answer" : " answers"), color: h.ink, size: a(13), anchor: "end" });
}
for (const [d, x] of Object.entries(o.earlier ?? {})) {
const p = t.cards.find((R) => R.id === d);
if (!p || p.at === void 0 || !Number.isFinite(x)) continue;
const y = i(x), f = i(p.at), M = e - 40;
if (c.push({ t: "rect", x: y - 7, y: e - 7, w: 14, h: 14, rx: 7, color: h.week, role: "axis-earlier" }), Math.abs(f - y) > 8) {
const R = "M" + y + " " + (e - 8) + " C" + y + " " + M + " " + f + " " + M + " " + (f - Math.sign(f - y) * 10) + " " + (e - 14);
c.push({ t: "path", d: R, color: h.shift, width: 3, role: "axis-shift", arrow: { x: f - Math.sign(f - y) * 6, y: e - 10, angle: f > y ? 60 : 120 }, anim: { kind: "draw", key: "shift-" + d + "-" + x + "-" + p.at } });
}
const E = s.scale === "log" ? "×" + Number((p.at / x).toPrecision(2)) : (p.at - x >= 0 ? "+" : "−") + Number(Math.abs(p.at - x).toPrecision(3));
c.push({ t: "text", x: (y + f) / 2, y: v((y + f) / 2, M - 6), text: Math.abs(f - y) > 8 ? "You moved " + E : "You stayed put", color: h.shift, size: a(15), anchor: "middle", bold: !0, halo: h.halo, role: "axis-shift-label" });
}
const A = o.release?.truth;
return A?.t === "values" && rt(t)?.truth && Object.keys(A.at).sort((x, p) => A.at[x] - A.at[p]).forEach((x, p) => {
const y = A.at[x], f = i(y), M = A.close[x] ?? "off", E = h.close[M], R = t.cards.find((K) => K.id === x), _ = R?.range ? void 0 : R?.at;
_ !== void 0 && Math.abs(i(_) - f) > 2 && c.push({
t: "path",
d: "M" + i(_) + " " + (e + 16) + " Q" + (i(_) + f) / 2 + " " + (e + 40) + " " + f + " " + (e + 16),
color: E,
width: 3,
role: "axis-drift-" + M,
arrow: { x: f, y: e + 16, angle: f > i(_) ? -30 : 210 },
anim: { kind: "draw", key: "drift-" + x + "-" + _ + "-" + y, delay: 160 + p * 140 }
}), c.push({ t: "rect", x: f - 9, y: e - 9, w: 18, h: 18, rx: 9, color: E, role: "axis-truth", anim: { kind: t.axis.mode === "estimate" ? "pulse" : "drop", key: "truth-" + x + "-" + y, delay: p * 140 } }), c.push({ t: "text", x: f, y: v(f, e - 18), text: T(t, y), color: E, size: a(14), anchor: "middle", bold: !0, halo: h.halo, role: "axis-truth-label" });
}), c;
}
function qt(t, o, s) {
const l = t.map((a, i) => ({ i, at: a.x, w: Math.ceil(a.text.length * o * 0.62) + 6 })).sort((a, i) => a.at - i.at || a.i - i.i), e = [];
l.forEach((a, i) => {
e[i] = Math.max(4, a.at - a.w / 2, i ? e[i - 1] + l[i - 1].w + 8 : 4);
});
for (let a = l.length - 1; a >= 0; a--) e[a] = Math.max(4, Math.min(e[a], (a < l.length - 1 ? e[a + 1] - 8 : s - 4) - l[a].w));
return l.map((a, i) => ({ i: a.i, at: a.at, left: e[i], right: e[i] + a.w }));
}
function bt(t, o, { key: s, shiftKey: r }) {
const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o), l = n ? n[2] : /^card-(.+)$/.exec(o)?.[1], e = l ? t.cards.find((c) => c.id === l) : void 0;
if (!e || L(t).has(e.id)) return null;
const a = (r ? 10 : 1) * (s === "ArrowLeft" ? -1 : s === "ArrowRight" ? 1 : 0);
if (e.range && n && (n[1] === "lo" || n[1] === "hi") && a) {
const [c, m] = e.range, h = P(t, n[1] === "lo" ? c : m, a);
return [{ kind: "set_value", card: { id: e.id }, low: n[1] === "lo" ? Math.min(h, m) : c, high: n[1] === "hi" ? Math.max(h, c) : m }];
}
if (a && e.at !== void 0)
return e.range ? [{ kind: "set_value", card: { id: e.id }, low: P(t, e.range[0], a), high: P(t, e.range[1], a) }] : [{ kind: "place_card", card: { id: e.id }, at: P(t, e.at, a) }];
if (s === "Enter" && e.at === void 0) return [{ kind: "place_card", card: { id: e.id }, at: ft(t.axis, 0.5) }];
const i = t.axis.rows;
if (i && e.at !== void 0 && (s === "ArrowUp" || s === "ArrowDown")) {
const c = i.findIndex((h) => h.id === e.row), m = i[Math.min(i.length - 1, Math.max(0, c + (s === "ArrowUp" ? -1 : 1)))];
return m.id === e.row ? null : [{ kind: "place_card", card: { id: e.id }, at: e.at, row: { id: m.id } }];
}
return (s === "Escape" || s === "Backspace") && e.at !== void 0 ? [{ kind: "place_card", card: { id: e.id }, tray: !0 }] : null;
}
const te = {
laneCues: !1,
places: (t, o) => Y(t, o),
notes: (t, o, s, r) => Et(Y(t, o).parts, t, s, r),
editsBetween: Qt,
layer: (t) => Nt(t, (o, s) => Zt(o, s)),
chooser: (t, o, s, r) => Gt(t, o, s, r),
refusalAt(t, o) {
const s = t.cards.find((r) => r.id === o);
return s && L(t).has(o) ? { laneId: s.laneId, reason: "“" + s.label + "” is an anchor: it stays put." } : null;
},
dropTargets(t, o, s) {
const r = t.cards.find((i) => i.id === o);
if (!r || L(t).has(o)) return [];
const n = Y(t, s), { tray: l } = ht(t), e = n.bands.map((i, c) => {
const m = c === n.bands.length - 1, h = m ? n.lineY + 22 : i.top + i.height;
return {
name: "band-" + (i.id || "line"),
x: n.pad - 16,
y: i.top,
width: n.width - 2 * n.pad + 32,
height: h - i.top,
open: !0,
...m && { line: { x1: n.pad, x2: n.width - n.pad, y: n.lineY } }
};
}), a = r.laneId !== l ? n.parts.find((i) => i.name === "column-" + l) : void 0;
return a && e.push({ name: "column-" + l, x: a.x, y: a.y, width: a.width, height: a.height, open: !0 }), e;
},
handleDrag(t, o, s, r) {
const n = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o);
if (!n) return null;
if (n[1] === "lo" || n[1] === "hi") return Jt(t, n[1], n[2], s, r);
const l = Vt(t, n[1] === "dec" ? -1 : 1, n[2]);
return l ? () => l() : null;
},
keyEdit: bt,
cardKeys: "Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.",
cardName(t, o) {
const s = t.cards.find((e) => e.id === o);
if (!s) return null;
const r = s.label || "Empty chip", n = L(t).has(s.id), l = s.row && t.axis?.rows?.find((e) => e.id === s.row)?.label;
return s.range ? r + ", " + T(t, s.range[0]) + " to " + T(t, s.range[1]) + ". Left and Right move the range; its two ends move on their own." : s.at !== void 0 ? r + ", at " + T(t, s.at) + (l ? " on " + l : "") + (n ? ": an anchor, it stays put." : ". Left and Right move it along the line, Shift for ten steps" + (t.axis?.rows ? "; Up and Down change its row" : "") + "; Escape takes it back to the tray.") : r + ", in " + t.lanes[1].label + ". Enter puts it on the middle of the line.";
},
cardOfPart: (t, o) => {
const s = /^(?:card|handle-(?:lo|hi|dec|inc))-(.+)$/.exec(o);
return s && t.cards.some((r) => r.id === s[1]) ? s[1] : null;
},
label(t, o) {
const s = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o), r = s ? t.cards.find((n) => n.id === s[2]) : void 0;
return !s || !r ? null : s[1] === "lo" || s[1] === "hi" ? (s[1] === "lo" ? "Low end" : "High end") + " of " + r.label + ", " + T(t, r.range[s[1] === "lo" ? 0 : 1]) + ". Left and Right move it." : (s[1] === "dec" ? "Lower " : "Raise ") + r.label + (r.at !== void 0 ? ", now " + T(t, r.at) : "") + ".";
}
};
Ht("axis", te);
export {
q as MARKER_HIT,
Gt as axisDragBehavior,
Qt as axisEditsBetween,
Ct as axisInk,
te as axisKit,
Y as axisLayout,
Ut as axisMarker,
re as markerPath,
Zt as paintAxis
};
