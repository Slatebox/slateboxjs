import { workshopEditsBetween as St, partNotes as Et, registerBoardKit as At } from "./boards.mjs";
import { m as le } from "./boards.mjs";
import { axisLocked as Y, axisPlace as at, axisValueOfX as Q, axisSetRange as Z, closenessInk as Ht, axisText as W, axisAreas as xt, axisRules as lt, axisX as V, axisTicks as ut, axisAnswered as Tt, axisHistogram as Rt, axisSnap as j, axisStep as _t } from "./workshop-axis.mjs";
import { axisValueAt as pt, axisDistance as Wt } from "./workshop-learn.mjs";
import { layerInk as J, boardPalette as zt, mix as ht, createBoardLayer as Lt, c as Ot, tallyRule as mt, revealRule as ct, readableOn as nt, contrast as dt, axisAnswerCards as Nt } from "./workshop-model.mjs";
const Bt = "var(--slatebox-board-shift, #a855f7)", Pt = "var(--slatebox-board-bin, #7fa6c4)", Yt = 1600, gt = 90, $t = 120, Dt = 168, wt = 60, ft = 104, L = 86, jt = 40, It = 1.35, Ct = 1.5, yt = (t, { lesson: o, narrow: s }) => o || t.look ? s ? Ct : It : 1;
function Kt(t) {
const o = t.appearance?.palette;
if (!o) return { ink: J.canvasInk, week: J.week, bar: J.bar, faint: J.faint, halo: J.halo, bin: Pt, shift: Bt, close: { ...Ht } };
const r = zt(o).column, e = (...a) => {
const i = nt(r, ...a);
return dt(i, r) >= 4.5 ? i : nt(r, "#111111", "#ffffff");
}, l = (...a) => {
const i = nt(r, ...a);
return dt(i, r) >= 3 ? i : e(o.ink, o.paper);
}, n = e(o.ink, o.paper);
return {
ink: n,
halo: r,
faint: ht(r, n, 0.25),
week: ht(r, n, 0.5),
bar: l(o.accent, n),
bin: l("#7fa6c4", "#3f6f8e"),
shift: e("#c4a1ff", "#7e22ce"),
close: { full: e("#6fd0a4", "#1f7a5c"), half: e("#f6cf86", "#a15c07"), off: e("#ff9a62", "#b93c0b") }
};
}
const Mt = (t) => new Set(Nt(t)), Ut = (t) => mt(t)?.as === "distribution", it = 44;
function Ft(t, o = {}) {
const s = !!o.narrow, r = yt(t, o), e = (f) => Math.round(f * r), l = e(s ? 12 : 14), n = l * 1.3, a = 6, i = 0.8, h = t.cards;
if (!h.length || t.axis.range) return null;
const m = [t.axis.min, t.axis.max, ...ut(t).map((f) => f.at), ...h.flatMap((f) => f.at === void 0 ? [] : [f.at])], d = (f) => Math.max(0, ...f.map((A) => A.length)) * l * 0.56 + 10, v = Math.max(d(h.map((f) => f.label || " ")) + (a + n) / i, d(m.map((f) => W(t, f))) + (a + 2 * n) / i);
if (v > e(s ? 150 : 200)) return null;
const y = Math.round(Math.max(it / i, e(s ? 64 : 84), v));
if (r > 1 && !s) {
const f = kt(e), M = (t.axis.rows?.length ?? 1) > 1 ? f - 10 : f + 10;
if (Math.round(y * i) > M) {
const T = Math.ceil(a + 2 * n), E = Math.max(Math.round(it * i), Math.min(Math.round(0.8 * f), M - T)), k = Math.round(E / i), _ = Math.ceil(d([...h.map((H) => H.label || " "), ...m.map((H) => W(t, H))])) + 12, N = Math.max(k, _, it);
return { width: N, height: T + E, font: l, tri: { x: Math.round((N - k) / 2), y: T, width: k, height: E } };
}
}
return { width: y, height: Math.round(y * i), font: l };
}
const kt = (t) => t(wt) + 44;
function Xt(t, o, s, r) {
const e = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
for (const n of o) (l.get(n.row ?? "") ?? l.set(n.row ?? "", []).get(n.row ?? "")).push(n);
for (const n of l.values()) {
const a = [];
for (const i of [...n].sort((h, m) => h.at - m.at || h.id.localeCompare(m.id))) {
const h = V(t, i.at, s, gt);
let m = 0;
for (; a.some((d) => d.level === m && Math.abs(d.x - h) < r + 6); ) m++;
a.push({ x: h, level: m }), e.set(i.id, m);
}
}
return e;
}
function C(t, o = {}) {
const s = t.axis, r = !!o.narrow, e = r ? Math.max(300, o.width ?? 390) : t.look && !o.lesson ? 1e3 : Yt, l = r ? 36 : gt, n = yt(t, o), a = (u) => Math.round(u * n), i = a(r ? 112 : Dt), h = a(r ? 52 : wt), m = a(r ? 12 : 14), d = a(jt), { line: v, tray: y } = xt(t), f = [], A = t.cards.filter((u) => u.laneId === v && u.at !== void 0), M = Ft(t, o), T = Xt(t, A.filter((u) => !u.range), e, M ? M.width : i), E = s.rows ?? [{ id: "", label: "" }], k = (u) => Math.max(0, ...A.filter((R) => (R.row ?? "") === u).map((R) => T.get(R.id) ?? 0)), _ = [];
let N = d + a(s.anchors?.length ? 30 : 0);
const H = n > 1, c = H && !o.lesson, p = H && r;
for (const u of E) {
const R = M ? M.height : h, P = (p ? R + 34 : H ? kt(a) : a($t)) + k(u.id) * (R + 6);
_.push({ id: u.id, top: N, height: P }), N += P;
}
const g = N + 14;
let w = Ut(t) ? g + a(H ? 64 : 104) : null;
const x = t.cards.filter((u) => u.laneId === y), S = H && x.length, z = c && x.length && w, O = w && !S ? w + L + 36 : g + a(54), B = Mt(t), G = t.cards.filter((u) => B.has(u.id)), q = !r || p && G.length > 2 ? [] : G, $ = O + (q.length && q.length * 56 + (c ? -56 : 10));
f.push({ name: "column-" + v, x: 0, y: 0, width: e, height: w && !z ? w + L + 28 : g + (c ? a(54) - 16 : 44), fill: "transparent", lineWidth: 0 }), f.push({ name: "lane-" + v, x: 8, y: 4, width: Math.min(a(360), e - 16), height: d - 8, text: t.lanes[0].label, fill: "transparent", lineWidth: 0, fontSize: a(15) }), f.push({ name: "caption-" + v, x: e - 220, y: 4, width: 212, height: d - 8, text: lt.caption(t, v), fill: "transparent", lineWidth: 0, fontSize: a(14), ...n > 1 && { textXAlign: "right" } });
for (const u of A) {
const R = _.find((I) => I.id === (u.row ?? "")) ?? _[0], P = T.get(u.id) ?? 0, F = R.top + R.height - h - 26 - P * (h + 6);
if (u.range) {
const I = V(t, u.range[0], e, l), X = V(t, u.range[1], e, l), vt = Math.min(I, X - 32), ot = Math.max(64, X - I);
f.push({ name: "card-" + u.id, x: Math.min(vt, e - l - ot), y: F, width: ot, height: h, text: u.label + `
` + W(t, u.range[0]) + " to " + W(t, u.range[1]), fontSize: m });
const rt = g + 18 - (F - 4);
f.push({ name: "handle-lo-" + u.id, x: I - 22, y: F - 4, width: 44, height: rt }), f.push({ name: "handle-hi-" + u.id, x: X - 22, y: F - 4, width: 44, height: rt });
continue;
}
const st = V(t, u.at, e, l);
if (M) {
const X = (R === _[_.length - 1] ? g - 2 : R.top + R.height - 10) - P * (M.height + 6);
f.push({
name: "card-" + u.id,
x: st - M.width / 2,
y: X - M.height,
width: M.width,
height: M.height,
text: u.label + `
` + W(t, u.at),
fontSize: M.font,
marker: !0,
textYAlign: "middle",
...Y(t).has(u.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
});
continue;
}
f.push({
name: "card-" + u.id,
x: st - i / 2,
y: F,
width: i,
height: h,
text: u.label + `
` + W(t, u.at),
fontSize: m,
...Y(t).has(u.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
});
}
q.forEach((u, R) => {
const P = O + R * 56 - (c ? 56 : 0);
f.push({ name: "handle-dec-" + u.id, x: 8, y: P, width: 44, height: 44 }), f.push({ name: "handle-inc-" + u.id, x: e - 52, y: P, width: 44, height: 44 });
});
const K = a(38);
f.push({ name: "column-" + y, x: 0, y: $, width: e, height: ft, fill: "transparent", line: "#c9c2b2", lineWidth: 1, borderStyle: "dashed" }), f.push({ name: "lane-" + y, x: 12, y: $ + 6, width: 200, height: K - 10, text: t.lanes[1].label, fill: "transparent", lineWidth: 0, fontSize: a(14) }), f.push({ name: "caption-" + y, x: 216, y: $ + 6, width: 200, height: K - 10, text: lt.caption(t, y), fill: "transparent", lineWidth: 0, fontSize: a(H ? 14 : 13) });
const b = M?.width ?? i, tt = M?.height ?? h, et = Math.max(1, Math.floor((e - 24) / (b + 12)));
x.forEach((u, R) => {
f.push({
name: "card-" + u.id,
x: 12 + R % et * (b + 12),
y: $ + K + Math.floor(R / et) * (tt + 8),
width: b,
height: tt,
text: u.label,
fontSize: M?.font ?? m,
...M && { marker: !0, textYAlign: "middle" }
});
});
let U = $ + (H && !x.length ? K + 14 : Math.max(a(ft), K + Math.max(1, Math.ceil(x.length / et)) * (tt + 8)));
return f.find((u) => u.name === "column-" + y).height = U - $, z && (U = (w = U + 16) + L + 28), S && !c && (f[0].height = Math.max(f[0].height, U)), { parts: f, width: e, height: U, lineY: g, pad: l, bands: _, histTop: w, trayTop: $, r: a, nameH: d };
}
const Jt = (t) => _t(t), D = (t, o, s) => {
const r = t.axis;
if (r.scale === "log") {
const e = j(t, o), l = Math.sign(s);
let n = o, a = e, i = 0;
for (let h = 0; h < 400 && i < Math.abs(s); h++) {
n *= 10 ** (l * 0.05);
const m = j(t, n);
if (m !== a && (a = m, i++), n <= r.min || n >= r.max) break;
}
return a;
}
return j(t, o + s * Jt(t));
};
function Vt(t, o, s, r = {}) {
const e = t.cards.find((i) => i.id === o);
if (!e || Y(t).has(o)) return null;
const l = C(t, r), n = l.parts.find((i) => i.name === "card-" + o), a = l.lineY + 60;
return (i) => {
const h = { x: i.x - s.x + n.width / 2, y: i.y - s.y + n.height / 2 };
if (h.y > a && !(l.histTop !== null && h.y < l.histTop + L)) return e.at === void 0 ? t : at(t, o, null);
if (e.range) {
const v = Q(t, n.x + n.width / 2, l.width, l.pad), y = Q(t, h.x, l.width, l.pad), f = t.axis, [A, M] = e.range, T = f.scale === "log" ? (_) => _ * (y / v) : (_) => _ + (y - v);
let E = T(A), k = T(M);
return E < f.min && (k = f.scale === "log" ? k * f.min / E : k + f.min - E, E = f.min), k > f.max && (E = f.scale === "log" ? E * f.max / k : E - (k - f.max), k = f.max), Z(t, o, E, k);
}
const m = Q(t, h.x, l.width, l.pad), d = t.axis.rows ? l.bands.reduce((v, y) => Math.abs(y.top + y.height / 2 - h.y) < Math.abs(v.top + v.height / 2 - h.y) ? y : v).id : void 0;
return at(t, o, m, d);
};
}
function Gt(t, o, s, r, e) {
const l = t.cards.find((m) => m.id === s);
if (!l?.range) return null;
const n = C(t, e), a = n.parts.find((m) => m.name === "handle-" + o + "-" + s), i = t.behaviour?.rules.find((m) => m.kind === "rangeWidth" && m.on), h = t.axis;
return (m) => {
let d = j(t, Q(t, m.x - r.x + a.width / 2, n.width, n.pad));
const [v, y] = l.range;
let f;
o === "lo" && d > y && (d = y, f = "The low end stays at or below the high end."), o === "hi" && d < v && (d = v, f = "The high end stays at or above the low end.");
const A = o === "lo" ? y : v, M = Wt(h, d, A), T = (k) => h.scale === "log" ? o === "lo" ? A / 10 ** k : A * 10 ** k : o === "lo" ? A - k : A + k;
return i?.max !== void 0 && M > i.max && (d = j(t, T(i.max)), f = "This range is as wide as the board allows: commit to a narrower band."), i?.min !== void 0 && M < i.min && (d = j(t, T(i.min)), f = "This range is as narrow as the board allows."), { next: o === "lo" ? Z(t, s, d, y) : Z(t, s, v, d), ...f && { clampedReason: f } };
};
}
function Qt(t, o, s) {
const r = t.cards.find((i) => i.id === s);
if (!r || Y(t).has(s)) return null;
const e = t.axis, l = r.at ?? pt(e, 0.5), n = r.at === void 0 ? j(t, l) : D(t, l, o), a = r.range ? Z(t, s, D(t, r.range[0], o), D(t, r.range[1], o)) : at(t, s, n);
return () => ({ next: a });
}
function Zt(t, o) {
const s = [];
let r = t;
for (const e of o.cards) {
const l = t.cards.find((n) => n.id === e.id);
l && (l.at === e.at && l.row === e.row && l.laneId === e.laneId && JSON.stringify(l.range) === JSON.stringify(e.range) || (e.at === void 0 ? s.push({ kind: "place_card", card: { id: e.id }, tray: !0 }) : e.range ? s.push({ kind: "set_value", card: { id: e.id }, low: e.range[0], high: e.range[1] }) : s.push({ kind: "place_card", card: { id: e.id }, at: e.at, ...e.row !== void 0 && e.row !== l.row && { row: { id: e.row } } }), r = { ...r, cards: r.cards.map((n) => n.id === e.id ? e : n) }));
}
return [...s, ...St(r, o)];
}
function qt(t, o) {
const s = t.axis, r = C(t, o.layout), { width: e, pad: l, lineY: n } = r, a = r.r, i = (c) => V(t, c, e, l), h = [], m = Mt(t), d = Kt(t), v = r.parts.filter((c) => c.marker), y = (c, p) => v.reduce((g, w) => c >= w.x - 4 && c <= w.x + w.width + 4 && g > w.y - 6 && g < w.y + w.height + 18 ? Math.min(g, w.y - 8) : g, p);
h.push({ t: "line", x1: l, y1: n, x2: e - l, y2: n, color: d.ink, width: 4, role: "axis-line" });
const f = ut(t), A = f.filter((c) => c.major), M = t.look ? Math.ceil(a(9) * Math.max(...A.map((c) => c.text.length)) * (A.length - 1) / (e - 2 * l)) : 1;
for (const c of f)
h.push({ t: "line", x1: i(c.at), y1: n - (c.major ? 10 : 6), x2: i(c.at), y2: n + (c.major ? 10 : 6), color: d.ink, width: c.major ? 2 : 1 }), c.major && !(A.indexOf(c) % M) && h.push({ t: "text", x: i(c.at), y: n + a(30) + 4, text: c.text, color: d.ink, size: a(o.layout?.narrow ? 12 : 15), anchor: "middle", role: "axis-tick" });
const T = t.look && s.labels ? s.labels.map((c) => Ot(c, 1, !0)) : [0, 0], E = Math.min(a(16), (e - 20) / Math.max(...T));
s.labels?.forEach((c, p) => {
const g = Math.min(l, e - 10 - T[p] * E), w = !p && (T[0] + T[1]) * E + 24 > e - 2 * l;
h.push({ t: "text", x: p ? e - g : g, y: n - 18 - (w ? E * 1.25 : 0), text: c, color: d.ink, size: E, anchor: p ? "end" : "start", bold: !0, role: "axis-end" });
});
for (const c of s.anchors ?? [])
h.push({ t: "line", x1: i(c.at), y1: r.nameH + a(22), x2: i(c.at), y2: n, color: d.week, width: 2, dash: "5 5", role: "axis-anchor" }), h.push({ t: "rect", x: i(c.at) - 7, y: n - 7, w: 14, h: 14, rx: 3, color: d.week }), h.push({ t: "text", x: i(c.at), y: r.nameH + a(14), text: c.label, color: d.ink, size: a(14), anchor: "middle", halo: d.halo });
for (const c of r.parts) {
if (!c.name.startsWith("card-")) continue;
const p = t.cards.find((g) => "card-" + g.id === c.name);
if (p.at !== void 0) {
if (p.range) {
h.push({ t: "rect", x: i(p.range[0]), y: n - 6, w: Math.max(2, i(p.range[1]) - i(p.range[0])), h: 12, rx: 6, color: d.bar, opacity: 0.55, role: "axis-range" });
for (const g of ["lo", "hi"]) {
const w = r.parts.find((S) => S.name === "handle-" + g + "-" + p.id);
if (!w) continue;
h.push({ t: "rect", x: w.x + w.width / 2 - 5, y: c.y + 8, w: 10, h: c.height - 16, rx: 5, color: d.bar, role: "grip-" + g });
const x = i(p.range[g === "lo" ? 0 : 1]);
h.push({ t: "path", d: `M ${x - 9} ${n - 16} H ${x + 9} L ${x} ${n - 1} Z`, color: d.bar, fill: d.bar, width: 1.5, role: "grip-" + g + "-line" });
}
continue;
}
c.marker && c.y + c.height >= n - 4 || (h.push({ t: "line", x1: i(p.at), y1: c.y + c.height, x2: i(p.at), y2: n, color: d.ink, width: 2, role: "axis-stem" }), h.push({ t: "rect", x: i(p.at) - 6, y: n - 6, w: 12, h: 12, rx: 6, color: m.has(p.id) ? d.bar : d.week }));
}
}
const k = mt(t), _ = t.tally?.viewer === "host", N = k && (k.show === "always" || _ || k.show === "after-answer" && Tt(t));
if (r.histTop !== null && t.tally?.as === "distribution" && N) {
const c = r.histTop;
for (const x of Rt(t, e, l, L))
x.h > 0 && h.push({ t: "rect", x: x.x + 2, y: c + L - x.h, w: Math.max(1, x.w - 4), h: x.h, rx: 3, color: d.bin, opacity: 0.6, role: "axis-bin", anim: { kind: "drop", key: "bin-" + x.x, delay: 30 } });
h.push({ t: "line", x1: l, y1: c + L, x2: e - l, y2: c + L, color: d.faint, width: 1 });
const p = [], g = t.cards.find((x) => m.has(x.id) && x.at !== void 0);
g && p.push({ at: g.range ? (g.range[0] + g.range[1]) / 2 : g.at, text: "you", color: d.shift }), t.tally.median !== void 0 && p.push({ at: t.tally.median, text: "class median", color: d.ink });
const w = o.release?.truth;
if (w?.t === "values" && ct(t)?.truth) for (const x of Object.values(w.at)) p.push({ at: x, text: "truth", color: d.close.full });
for (const x of bt(p.map((S) => ({ x: i(S.at), text: S.text })), a(14), e)) {
const S = p[x.i];
if (h.push({ t: "line", x1: x.at, y1: c - 4, x2: x.at, y2: c + L, color: S.color, width: 2, dash: S.text === "class median" ? "6 4" : void 0, role: "axis-mark-" + S.text.replace(" ", "-") }), x.at < x.left + 2 || x.at > x.right - 2) {
const z = Math.min(Math.max(x.at, x.left + 2), x.right - 2);
h.push({ t: "line", x1: x.at, y1: c - 4, x2: z, y2: c - 8, color: S.color, width: 1.5, role: "axis-label-leader" });
}
h.push({ t: "text", x: (x.left + x.right) / 2, y: c - 8, text: S.text, color: S.color, size: a(14), anchor: "middle", bold: !0, halo: d.halo, role: "axis-label" });
}
h.push({ t: "text", x: e - l, y: c + L + a(20), text: t.tally.n + (t.tally.n === 1 ? " answer" : " answers"), color: d.ink, size: a(13), anchor: "end" });
}
for (const [c, p] of Object.entries(o.earlier ?? {})) {
const g = t.cards.find((O) => O.id === c);
if (!g || g.at === void 0 || !Number.isFinite(p)) continue;
const w = i(p), x = i(g.at), S = n - 40;
if (h.push({ t: "rect", x: w - 7, y: n - 7, w: 14, h: 14, rx: 7, color: d.week, role: "axis-earlier" }), Math.abs(x - w) > 8) {
const O = "M" + w + " " + (n - 8) + " C" + w + " " + S + " " + x + " " + S + " " + (x - Math.sign(x - w) * 10) + " " + (n - 14);
h.push({ t: "path", d: O, color: d.shift, width: 3, role: "axis-shift", arrow: { x: x - Math.sign(x - w) * 6, y: n - 10, angle: x > w ? 60 : 120 }, anim: { kind: "draw", key: "shift-" + c + "-" + p + "-" + g.at } });
}
const z = s.scale === "log" ? "×" + Number((g.at / p).toPrecision(2)) : (g.at - p >= 0 ? "+" : "−") + Number(Math.abs(g.at - p).toPrecision(3));
h.push({ t: "text", x: (w + x) / 2, y: y((w + x) / 2, S - 6), text: Math.abs(x - w) > 8 ? "You moved " + z : "You stayed put", color: d.shift, size: a(15), anchor: "middle", bold: !0, halo: d.halo, role: "axis-shift-label" });
}
const H = o.release?.truth;
return H?.t === "values" && ct(t)?.truth && Object.keys(H.at).sort((p, g) => H.at[p] - H.at[g]).forEach((p, g) => {
const w = H.at[p], x = i(w), S = H.close[p] ?? "off", z = d.close[S], O = t.cards.find((G) => G.id === p), B = O?.range ? void 0 : O?.at;
B !== void 0 && Math.abs(i(B) - x) > 2 && h.push({
t: "path",
d: "M" + i(B) + " " + (n + 16) + " Q" + (i(B) + x) / 2 + " " + (n + 40) + " " + x + " " + (n + 16),
color: z,
width: 3,
role: "axis-drift-" + S,
arrow: { x, y: n + 16, angle: x > i(B) ? -30 : 210 },
anim: { kind: "draw", key: "drift-" + p + "-" + B + "-" + w, delay: 160 + g * 140 }
}), h.push({ t: "rect", x: x - 9, y: n - 9, w: 18, h: 18, rx: 9, color: z, role: "axis-truth", anim: { kind: t.axis.mode === "estimate" ? "pulse" : "drop", key: "truth-" + p + "-" + w, delay: g * 140 } }), h.push({ t: "text", x, y: y(x, n - 18), text: W(t, w), color: z, size: a(14), anchor: "middle", bold: !0, halo: d.halo, role: "axis-truth-label" });
}), h;
}
function bt(t, o, s) {
const l = t.map((a, i) => ({ i, at: a.x, w: Math.ceil(a.text.length * o * 0.62) + 6 })).sort((a, i) => a.at - i.at || a.i - i.i), n = [];
l.forEach((a, i) => {
n[i] = Math.max(4, a.at - a.w / 2, i ? n[i - 1] + l[i - 1].w + 8 : 4);
});
for (let a = l.length - 1; a >= 0; a--) n[a] = Math.max(4, Math.min(n[a], (a < l.length - 1 ? n[a + 1] - 8 : s - 4) - l[a].w));
return l.map((a, i) => ({ i: a.i, at: a.at, left: n[i], right: n[i] + a.w }));
}
function te(t, o, { key: s, shiftKey: r }) {
const e = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o), l = e ? e[2] : /^card-(.+)$/.exec(o)?.[1], n = l ? t.cards.find((h) => h.id === l) : void 0;
if (!n || Y(t).has(n.id)) return null;
const a = (r ? 10 : 1) * (s === "ArrowLeft" ? -1 : s === "ArrowRight" ? 1 : 0);
if (n.range && e && (e[1] === "lo" || e[1] === "hi") && a) {
const [h, m] = n.range, d = D(t, e[1] === "lo" ? h : m, a);
return [{ kind: "set_value", card: { id: n.id }, low: e[1] === "lo" ? Math.min(d, m) : h, high: e[1] === "hi" ? Math.max(d, h) : m }];
}
if (a && n.at !== void 0)
return n.range ? [{ kind: "set_value", card: { id: n.id }, low: D(t, n.range[0], a), high: D(t, n.range[1], a) }] : [{ kind: "place_card", card: { id: n.id }, at: D(t, n.at, a) }];
if (s === "Enter" && n.at === void 0) return [{ kind: "place_card", card: { id: n.id }, at: pt(t.axis, 0.5) }];
const i = t.axis.rows;
if (i && n.at !== void 0 && (s === "ArrowUp" || s === "ArrowDown")) {
const h = i.findIndex((d) => d.id === n.row), m = i[Math.min(i.length - 1, Math.max(0, h + (s === "ArrowUp" ? -1 : 1)))];
return m.id === n.row ? null : [{ kind: "place_card", card: { id: n.id }, at: n.at, row: { id: m.id } }];
}
return (s === "Escape" || s === "Backspace") && n.at !== void 0 ? [{ kind: "place_card", card: { id: n.id }, tray: !0 }] : null;
}
const ee = {
laneCues: !1,
places: (t, o) => C(t, o),
notes: (t, o, s, r) => Et(C(t, o).parts, t, s, r),
editsBetween: Zt,
layer: (t) => Lt(t, (o, s) => qt(o, s)),
chooser: (t, o, s, r) => Vt(t, o, s, r),
refusalAt(t, o) {
const s = t.cards.find((r) => r.id === o);
return s && Y(t).has(o) ? { laneId: s.laneId, reason: "“" + s.label + "” is an anchor: it stays put." } : null;
},
dropTargets(t, o, s) {
const r = t.cards.find((i) => i.id === o);
if (!r || Y(t).has(o)) return [];
const e = C(t, s), { tray: l } = xt(t), n = e.bands.map((i, h) => {
const m = h === e.bands.length - 1, d = m ? e.lineY + 22 : i.top + i.height;
return {
name: "band-" + (i.id || "line"),
x: e.pad - 16,
y: i.top,
width: e.width - 2 * e.pad + 32,
height: d - i.top,
open: !0,
...m && { line: { x1: e.pad, x2: e.width - e.pad, y: e.lineY } }
};
}), a = r.laneId !== l ? e.parts.find((i) => i.name === "column-" + l) : void 0;
return a && n.push({ name: "column-" + l, x: a.x, y: a.y, width: a.width, height: a.height, open: !0 }), n;
},
handleDrag(t, o, s, r) {
const e = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o);
if (!e) return null;
if (e[1] === "lo" || e[1] === "hi") return Gt(t, e[1], e[2], s, r);
const l = Qt(t, e[1] === "dec" ? -1 : 1, e[2]);
return l ? () => l() : null;
},
keyEdit: te,
cardKeys: "Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.",
cardName(t, o) {
const s = t.cards.find((n) => n.id === o);
if (!s) return null;
const r = s.label || "Empty chip", e = Y(t).has(s.id), l = s.row && t.axis?.rows?.find((n) => n.id === s.row)?.label;
return s.range ? r + ", " + W(t, s.range[0]) + " to " + W(t, s.range[1]) + ". Left and Right move the range; its two ends move on their own." : s.at !== void 0 ? r + ", at " + W(t, s.at) + (l ? " on " + l : "") + (e ? ": an anchor, it stays put." : ". Left and Right move it along the line, Shift for ten steps" + (t.axis?.rows ? "; Up and Down change its row" : "") + "; Escape takes it back to the tray.") : r + ", in " + t.lanes[1].label + ". Enter puts it on the middle of the line.";
},
cardOfPart: (t, o) => {
const s = /^(?:card|handle-(?:lo|hi|dec|inc))-(.+)$/.exec(o);
return s && t.cards.some((r) => r.id === s[1]) ? s[1] : null;
},
label(t, o) {
const s = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(o), r = s ? t.cards.find((e) => e.id === s[2]) : void 0;
return !s || !r ? null : s[1] === "lo" || s[1] === "hi" ? (s[1] === "lo" ? "Low end" : "High end") + " of " + r.label + ", " + W(t, r.range[s[1] === "lo" ? 0 : 1]) + ". Left and Right move it." : (s[1] === "dec" ? "Lower " : "Raise ") + r.label + (r.at !== void 0 ? ", now " + W(t, r.at) : "") + ".";
}
};
At("axis", ee);
export {
it as MARKER_HIT,
Vt as axisDragBehavior,
Zt as axisEditsBetween,
Kt as axisInk,
ee as axisKit,
C as axisLayout,
Ft as axisMarker,
le as markerPath,
qt as paintAxis
};
