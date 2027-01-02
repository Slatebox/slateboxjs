import { workshopEditsBetween as Tt, partNotes as At, registerBoardKit as Rt } from "./boards.mjs";
import { m as he } from "./boards.mjs";
import { axisLocked as D, axisPlace as st, axisValueOfX as q, axisSetRange as b, closenessInk as _t, axisText as W, axisAreas as ut, axisRules as ct, axisX as Q, axisTicks as pt, axisAnswered as Wt, axisHistogram as Lt, axisSnap as j, axisStep as zt } from "./workshop-axis.mjs";
import { axisValueAt as mt, axisDistance as Nt } from "./workshop-learn.mjs";
import { layerInk as G, boardPalette as Ot, mix as ht, createBoardLayer as Bt, c as dt, revealRule as Pt, tallyRule as wt, readableOn as it, contrast as xt, axisAnswerCards as Yt } from "./workshop-model.mjs";
const $t = "var(--slatebox-board-shift, #a855f7)", Dt = "var(--slatebox-board-bin, #7fa6c4)", jt = 1600, gt = 90, It = 120, Ct = 168, yt = 60, ft = 104, z = 86, Kt = 40, Ut = 1.35, Ft = 1.5, Mt = (t, { lesson: r, narrow: s }) => r || t.look ? s ? Ft : Ut : 1;
function Xt(t) {
const r = t.appearance?.palette;
if (!r) return { ink: G.canvasInk, week: G.week, bar: G.bar, faint: G.faint, halo: G.halo, bin: Dt, shift: $t, close: { ..._t } };
const o = Ot(r).column, e = (...a) => {
const i = it(o, ...a);
return xt(i, o) >= 4.5 ? i : it(o, "#111111", "#ffffff");
}, l = (...a) => {
const i = it(o, ...a);
return xt(i, o) >= 3 ? i : e(r.ink, r.paper);
}, n = e(r.ink, r.paper);
return {
ink: n,
halo: o,
faint: ht(o, n, 0.25),
week: ht(o, n, 0.5),
bar: l(r.accent, n),
bin: l("#7fa6c4", "#3f6f8e"),
shift: e("#c4a1ff", "#7e22ce"),
close: { full: e("#6fd0a4", "#1f7a5c"), half: e("#f6cf86", "#a15c07"), off: e("#ff9a62", "#b93c0b") }
};
}
const kt = (t) => new Set(Yt(t)), Jt = (t) => wt(t)?.as === "distribution", at = 44;
function Vt(t, r = {}) {
const s = !!r.narrow, o = Mt(t, r), e = (d) => Math.round(d * o), l = e(s ? 12 : 14), n = l * 1.3, a = 6, i = 0.8, c = t.cards;
if (!c.length || t.axis.range) return null;
const p = [t.axis.min, t.axis.max, ...pt(t).map((d) => d.at), ...c.flatMap((d) => d.at === void 0 ? [] : [d.at])], f = (d) => Math.max(0, ...d.map((H) => H.length)) * l * 0.56 + 10, M = Math.max(f(c.map((d) => d.label || " ")) + (a + n) / i, f(p.map((d) => W(t, d))) + (a + 2 * n) / i);
if (M > e(s ? 150 : 200)) return null;
const y = Math.round(Math.max(at / i, e(s ? 64 : 84), M));
if (o > 1 && !s) {
const d = vt(e), E = (t.axis.rows?.length ?? 1) > 1 ? d - 10 : d + 10;
if (Math.round(y * i) > E) {
const T = Math.ceil(a + 2 * n), v = Math.max(Math.round(at * i), Math.min(Math.round(0.8 * d), E - T)), k = Math.round(v / i), S = Math.ceil(f([...c.map((R) => R.label || " "), ...p.map((R) => W(t, R))])) + 12, L = Math.max(k, S, at);
return { width: L, height: T + v, font: l, tri: { x: Math.round((L - k) / 2), y: T, width: k, height: v } };
}
}
return { width: y, height: Math.round(y * i), font: l };
}
const vt = (t) => t(yt) + 44;
function Gt(t, r, s, o) {
const e = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
for (const n of r) (l.get(n.row ?? "") ?? l.set(n.row ?? "", []).get(n.row ?? "")).push(n);
for (const n of l.values()) {
const a = [];
for (const i of [...n].sort((c, p) => c.at - p.at || c.id.localeCompare(p.id))) {
const c = Q(t, i.at, s, gt);
let p = 0;
for (; a.some((f) => f.level === p && Math.abs(f.x - c) < o + 6); ) p++;
a.push({ x: c, level: p }), e.set(i.id, p);
}
}
return e;
}
function K(t, r = {}) {
const s = t.axis, o = !!r.narrow, e = o ? Math.max(300, r.width ?? 390) : t.look && !r.lesson ? 1e3 : jt, l = o ? 36 : gt, n = Mt(t, r), a = (w) => Math.round(w * n), i = a(o ? 112 : Ct), c = a(o ? 52 : yt), p = a(o ? 12 : 14), f = a(Kt), { line: M, tray: y } = ut(t), d = [], H = t.cards.filter((w) => w.laneId === M && w.at !== void 0), E = Vt(t, r), T = Gt(t, H.filter((w) => !w.range), e, E ? E.width : i), v = s.rows ?? [{ id: "", label: "" }], k = (w) => Math.max(0, ...H.filter((A) => (A.row ?? "") === w).map((A) => T.get(A.id) ?? 0)), S = [];
let L = f + a(s.anchors?.length ? 30 : 0);
const R = n > 1, x = R && !r.lesson, u = R && o;
for (const w of v) {
const A = E ? E.height : c, P = (u ? A + 34 : R ? vt(a) : a(It)) + k(w.id) * (A + 6);
S.push({ id: w.id, top: L, height: P }), L += P;
}
const m = L + 14;
let h = Jt(t) ? m + a(R ? 64 : 104) : null;
const g = t.cards.filter((w) => w.laneId === y), _ = R && g.length, O = x && g.length && h, N = h && !_ ? h + z + 36 : m + a(54), B = kt(t), Z = t.cards.filter((w) => B.has(w.id)), tt = !o || u && Z.length > 2 ? [] : Z, Y = N + (tt.length && tt.length * 56 + (x ? -56 : 10));
d.push({ name: "column-" + M, x: 0, y: 0, width: e, height: h && !O ? h + z + 28 : m + (x ? a(54) - 16 : 44), fill: "transparent", lineWidth: 0 });
const I = !x && e < 390 && e - 166;
d.push({ name: "lane-" + M, x: 8, y: 4, width: I || Math.min(a(360), e - 16), height: f - 8, text: t.lanes[0].label, fill: "transparent", lineWidth: 0, fontSize: a(15) }), d.push({ name: "caption-" + M, x: I ? e - 150 : e - 220, y: 4, width: I ? 142 : 212, height: f - 8, text: ct.caption(t, M), fill: "transparent", lineWidth: 0, fontSize: a(14), ...n > 1 && { textXAlign: "right" } });
const U = E?.width ?? i, C = E?.height ?? c, ot = { fontSize: E?.font ?? p, ...E && { marker: !0, textYAlign: "middle" } };
for (const w of H) {
const A = S.find((V) => V.id === (w.row ?? "")) ?? S[0], P = T.get(w.id) ?? 0, J = A.top + A.height - c - 26 - P * (c + 6);
if (w.range) {
const V = Q(t, w.range[0], e, l), nt = Q(t, w.range[1], e, l), Ht = Math.min(V, nt - 32), rt = Math.max(64, nt - V);
d.push({ name: "card-" + w.id, x: Math.min(Ht, e - l - rt), y: J, width: rt, height: c, text: w.label + `
` + W(t, w.range[0]) + " to " + W(t, w.range[1]), fontSize: p });
const lt = m + 18 - (J - 4);
d.push({ name: "handle-lo-" + w.id, x: V - 22, y: J - 4, width: 44, height: lt }), d.push({ name: "handle-hi-" + w.id, x: nt - 22, y: J - 4, width: 44, height: lt });
continue;
}
const St = Q(t, w.at, e, l), Et = (A === S.at(-1) ? m - 2 : A.top + A.height - 10) - P * (C + 6);
d.push({
name: "card-" + w.id,
x: St - U / 2,
y: E ? Et - C : J,
width: U,
height: C,
text: w.label + `
` + W(t, w.at),
...ot,
...D(t).has(w.id) && { fill: "#ece7da", ink: "#1d2b2a", borderStyle: "dashed" }
});
}
tt.forEach((w, A) => {
const P = N + A * 56 - (x ? 56 : 0);
d.push({ name: "handle-dec-" + w.id, x: 8, y: P, width: 44, height: 44 }), d.push({ name: "handle-inc-" + w.id, x: e - 52, y: P, width: 44, height: 44 });
});
const F = a(38);
d.push({ name: "column-" + y, x: 0, y: Y, width: e, height: ft, fill: "transparent", line: "#c9c2b2", lineWidth: 1, borderStyle: "dashed" }), d.push({ name: "lane-" + y, x: 12, y: Y + 6, width: I || 200, height: F - 10, text: t.lanes[1].label, fill: "transparent", lineWidth: 0, fontSize: a(14) }), d.push({ name: "caption-" + y, x: I ? e - 150 : 216, y: Y + 6, width: I ? 142 : 200, height: F - 10, text: ct.caption(t, y), fill: "transparent", lineWidth: 0, fontSize: a(R ? 14 : 13) });
const et = Math.max(1, Math.floor((e - 24) / (U + 12)));
g.forEach((w, A) => {
d.push({ name: "card-" + w.id, x: 12 + A % et * (U + 12), y: Y + F + Math.floor(A / et) * (C + 8), width: U, height: C, text: w.label, ...ot });
});
let X = Y + (R && !g.length ? F + 14 : Math.max(a(ft), F + Math.max(1, Math.ceil(g.length / et)) * (C + 8)));
return d.find((w) => w.name === "column-" + y).height = X - Y, O && (X = (h = X + 16) + z + 28), _ && !x && (d[0].height = Math.max(d[0].height, X)), { parts: d, width: e, height: X, lineY: m, pad: l, bands: S, histTop: h, trayTop: Y, r: a, nameH: f };
}
const $ = (t, r, s) => {
const o = t.axis;
if (o.scale === "log") {
const e = j(t, r), l = Math.sign(s);
let n = r, a = e, i = 0;
for (let c = 0; c < 400 && i < Math.abs(s); c++) {
n *= 10 ** (l * 0.05);
const p = j(t, n);
if (p !== a && (a = p, i++), n <= o.min || n >= o.max) break;
}
return a;
}
return j(t, r + s * zt(t));
};
function Qt(t, r, s, o = {}) {
const e = t.cards.find((i) => i.id === r);
if (!e || D(t).has(r)) return null;
const l = K(t, o), n = l.parts.find((i) => i.name === "card-" + r), a = l.lineY + 60;
return (i) => {
const c = { x: i.x - s.x + n.width / 2, y: i.y - s.y + n.height / 2 };
if (c.y > a && !(l.histTop !== null && c.y < l.histTop + z)) return e.at === void 0 ? t : st(t, r, null);
if (e.range) {
const M = q(t, n.x + n.width / 2, l.width, l.pad), y = q(t, c.x, l.width, l.pad), d = t.axis, [H, E] = e.range, T = d.scale === "log" ? (S) => S * (y / M) : (S) => S + (y - M);
let v = T(H), k = T(E);
return v < d.min && (k = d.scale === "log" ? k * d.min / v : k + d.min - v, v = d.min), k > d.max && (v = d.scale === "log" ? v * d.max / k : v - (k - d.max), k = d.max), b(t, r, v, k);
}
const p = q(t, c.x, l.width, l.pad), f = t.axis.rows ? l.bands.reduce((M, y) => Math.abs(y.top + y.height / 2 - c.y) < Math.abs(M.top + M.height / 2 - c.y) ? y : M).id : void 0;
return st(t, r, p, f);
};
}
function Zt(t, r, s, o, e) {
const l = t.cards.find((p) => p.id === s);
if (!l?.range) return null;
const n = K(t, e), a = n.parts.find((p) => p.name === "handle-" + r + "-" + s), i = t.behaviour?.rules.find((p) => p.kind === "rangeWidth" && p.on), c = t.axis;
return (p) => {
let f = j(t, q(t, p.x - o.x + a.width / 2, n.width, n.pad));
const [M, y] = l.range;
let d;
r === "lo" && f > y && (f = y, d = "The low end stays at or below the high end."), r === "hi" && f < M && (f = M, d = "The high end stays at or above the low end.");
const H = r === "lo" ? y : M, E = Nt(c, f, H), T = (k) => c.scale === "log" ? r === "lo" ? H / 10 ** k : H * 10 ** k : r === "lo" ? H - k : H + k;
return i?.max !== void 0 && E > i.max && (f = j(t, T(i.max)), d = "This range is as wide as the board allows: commit to a narrower band."), i?.min !== void 0 && E < i.min && (f = j(t, T(i.min)), d = "This range is as narrow as the board allows."), { next: r === "lo" ? b(t, s, f, y) : b(t, s, M, f), ...d && { clampedReason: d } };
};
}
function qt(t, r, s) {
const o = t.cards.find((i) => i.id === s);
if (!o || D(t).has(s)) return null;
const e = t.axis, l = o.at ?? mt(e, 0.5), n = o.at === void 0 ? j(t, l) : $(t, l, r), a = o.range ? b(t, s, $(t, o.range[0], r), $(t, o.range[1], r)) : st(t, s, n);
return () => ({ next: a });
}
function bt(t, r) {
const s = [];
let o = t;
for (const e of r.cards) {
const l = t.cards.find((n) => n.id === e.id);
l && (l.at === e.at && l.row === e.row && l.laneId === e.laneId && JSON.stringify(l.range) === JSON.stringify(e.range) || (e.at === void 0 ? s.push({ kind: "place_card", card: { id: e.id }, tray: !0 }) : e.range ? s.push({ kind: "set_value", card: { id: e.id }, low: e.range[0], high: e.range[1] }) : s.push({ kind: "place_card", card: { id: e.id }, at: e.at, ...e.row !== void 0 && e.row !== l.row && { row: { id: e.row } } }), o = { ...o, cards: o.cards.map((n) => n.id === e.id ? e : n) }));
}
return [...s, ...Tt(o, r)];
}
function te(t, r) {
const s = t.axis, o = K(t, r.layout), { width: e, pad: l, lineY: n } = o, a = o.r, i = (x) => Q(t, x, e, l), c = [], p = kt(t), f = Xt(t), M = (x, u) => o.parts.reduce((m, h) => h.marker && x >= h.x - 4 && x <= h.x + h.width + 4 && m > h.y - 6 && m < h.y + h.height + 18 ? Math.min(m, h.y - 8) : m, u);
c.push({ t: "line", x1: l, y1: n, x2: e - l, y2: n, color: f.ink, width: 4, role: "axis-line" });
const y = pt(t), d = y.filter((x) => x.major), H = a(r.layout?.narrow ? 12 : 15), E = t.look ? Math.ceil(a(9) * Math.max(...d.map((x) => x.text.length)) * (d.length - 1) / (e - 2 * l)) : r.layout?.narrow && d[1] ? Math.ceil((Math.max(...d.map((x) => dt(x.text, H))) + 6) / (i(d[1].at) - i(d[0].at))) : 1;
for (const x of y)
c.push({ t: "line", x1: i(x.at), y1: n - (x.major ? 10 : 6), x2: i(x.at), y2: n + (x.major ? 10 : 6), color: f.ink, width: x.major ? 2 : 1 }), x.major && !(d.indexOf(x) % E) && c.push({ t: "text", x: i(x.at), y: n + a(30) + 4, text: x.text, color: f.ink, size: H, anchor: "middle", role: "axis-tick" });
const T = t.look && s.labels ? s.labels.map((x) => dt(x, 1, !0)) : [0, 0], v = Math.min(a(16), (e - 20) / Math.max(...T));
s.labels?.forEach((x, u) => {
const m = Math.min(l, e - 10 - T[u] * v), h = !u && (T[0] + T[1]) * v + 24 > e - 2 * l;
c.push({ t: "text", x: u ? e - m : m, y: n - 18 - (h ? v * 1.25 : 0), text: x, color: f.ink, size: v, anchor: u ? "end" : "start", bold: !0, role: "axis-end" });
});
for (const x of s.anchors ?? [])
c.push({ t: "line", x1: i(x.at), y1: o.nameH + a(22), x2: i(x.at), y2: n, color: f.week, width: 2, dash: "5 5", role: "axis-anchor" }), c.push({ t: "rect", x: i(x.at) - 7, y: n - 7, w: 14, h: 14, rx: 3, color: f.week }), c.push({ t: "text", x: i(x.at), y: o.nameH + a(14), text: x.label, color: f.ink, size: a(14), anchor: "middle", halo: f.halo });
for (const x of o.parts) {
if (!x.name.startsWith("card-")) continue;
const u = t.cards.find((m) => "card-" + m.id === x.name);
if (u.at !== void 0) {
if (u.range) {
c.push({ t: "rect", x: i(u.range[0]), y: n - 6, w: Math.max(2, i(u.range[1]) - i(u.range[0])), h: 12, rx: 6, color: f.bar, opacity: 0.55, role: "axis-range" });
for (const m of ["lo", "hi"]) {
const h = o.parts.find((_) => _.name === "handle-" + m + "-" + u.id);
if (!h) continue;
c.push({ t: "rect", x: h.x + h.width / 2 - 5, y: x.y + 8, w: 10, h: x.height - 16, rx: 5, color: f.bar, role: "grip-" + m });
const g = i(u.range[m === "lo" ? 0 : 1]);
c.push({ t: "path", d: `M ${g - 9} ${n - 16} H ${g + 9} L ${g} ${n - 1} Z`, color: f.bar, fill: f.bar, width: 1.5, role: "grip-" + m + "-line" });
}
continue;
}
x.marker && x.y + x.height >= n - 4 || (c.push({ t: "line", x1: i(u.at), y1: x.y + x.height, x2: i(u.at), y2: n, color: f.ink, width: 2, role: "axis-stem" }), c.push({ t: "rect", x: i(u.at) - 6, y: n - 6, w: 12, h: 12, rx: 6, color: p.has(u.id) ? f.bar : f.week }));
}
}
const k = r.release?.truth, S = k?.t === "values" && Pt(t)?.truth && k, L = wt(t), R = L && (L.show === "always" || t.tally?.viewer === "host" || L.show === "after-answer" && Wt(t));
if (o.histTop !== null && t.tally?.as === "distribution" && R) {
const x = o.histTop;
for (const h of Lt(t, e, l, z))
h.h > 0 && c.push({ t: "rect", x: h.x + 2, y: x + z - h.h, w: Math.max(1, h.w - 4), h: h.h, rx: 3, color: f.bin, opacity: 0.6, role: "axis-bin", anim: { kind: "drop", key: "bin-" + h.x, delay: 30 } });
c.push({ t: "line", x1: l, y1: x + z, x2: e - l, y2: x + z, color: f.faint, width: 1 });
const u = [], m = t.cards.find((h) => p.has(h.id) && h.at !== void 0);
if (m && u.push({ at: m.range ? (m.range[0] + m.range[1]) / 2 : m.at, text: "you", color: f.shift }), t.tally.median !== void 0 && u.push({ at: t.tally.median, text: "class median", color: f.ink }), S) for (const h of Object.values(S.at)) u.push({ at: h, text: "truth", color: f.close.full });
for (const h of ee(u.map((g) => ({ x: i(g.at), text: g.text })), a(14), e)) {
const g = u[h.i];
if (c.push({ t: "line", x1: h.at, y1: x - 4, x2: h.at, y2: x + z, color: g.color, width: 2, dash: g.text === "class median" ? "6 4" : void 0, role: "axis-mark-" + g.text.replace(" ", "-") }), h.at < h.left + 2 || h.at > h.right - 2) {
const _ = Math.min(Math.max(h.at, h.left + 2), h.right - 2);
c.push({ t: "line", x1: h.at, y1: x - 4, x2: _, y2: x - 8, color: g.color, width: 1.5, role: "axis-label-leader" });
}
c.push({ t: "text", x: (h.left + h.right) / 2, y: x - 8, text: g.text, color: g.color, size: a(14), anchor: "middle", bold: !0, halo: f.halo, role: "axis-label" });
}
c.push({ t: "text", x: e - l, y: x + z + a(20), text: t.tally.n + (t.tally.n === 1 ? " answer" : " answers"), color: f.ink, size: a(13), anchor: "end" });
}
for (const [x, u] of Object.entries(r.earlier ?? {})) {
const m = t.cards.find((N) => N.id === x);
if (!m || m.at === void 0 || !Number.isFinite(u)) continue;
const h = i(u), g = i(m.at), _ = n - 40;
if (c.push({ t: "rect", x: h - 7, y: n - 7, w: 14, h: 14, rx: 7, color: f.week, role: "axis-earlier" }), Math.abs(g - h) > 8) {
const N = "M" + h + " " + (n - 8) + " C" + h + " " + _ + " " + g + " " + _ + " " + (g - Math.sign(g - h) * 10) + " " + (n - 14);
c.push({ t: "path", d: N, color: f.shift, width: 3, role: "axis-shift", arrow: { x: g - Math.sign(g - h) * 6, y: n - 10, angle: g > h ? 60 : 120 }, anim: { kind: "draw", key: "shift-" + x + "-" + u + "-" + m.at } });
}
const O = s.scale === "log" ? "×" + Number((m.at / u).toPrecision(2)) : (m.at - u >= 0 ? "+" : "−") + Number(Math.abs(m.at - u).toPrecision(3));
c.push({ t: "text", x: (h + g) / 2, y: M((h + g) / 2, _ - 6), text: Math.abs(g - h) > 8 ? "You moved " + O : "You stayed put", color: f.shift, size: a(15), anchor: "middle", bold: !0, halo: f.halo, role: "axis-shift-label" });
}
return S && Object.keys(S.at).sort((u, m) => S.at[u] - S.at[m]).forEach((u, m) => {
const h = S.at[u], g = i(h), _ = S.close[u] ?? "off", O = f.close[_], N = t.cards.find((Z) => Z.id === u), B = N?.range ? void 0 : N?.at;
B !== void 0 && Math.abs(i(B) - g) > 2 && c.push({
t: "path",
d: "M" + i(B) + " " + (n + 16) + " Q" + (i(B) + g) / 2 + " " + (n + 40) + " " + g + " " + (n + 16),
color: O,
width: 3,
role: "axis-drift-" + _,
arrow: { x: g, y: n + 16, angle: g > i(B) ? -30 : 210 },
anim: { kind: "draw", key: "drift-" + u + "-" + B + "-" + h, delay: 160 + m * 140 }
}), c.push({ t: "rect", x: g - 9, y: n - 9, w: 18, h: 18, rx: 9, color: O, role: "axis-truth", anim: { kind: t.axis.mode === "estimate" ? "pulse" : "drop", key: "truth-" + u + "-" + h, delay: m * 140 } }), c.push({ t: "text", x: g, y: M(g, n - 18), text: W(t, h), color: O, size: a(14), anchor: "middle", bold: !0, halo: f.halo, role: "axis-truth-label" });
}), c;
}
function ee(t, r, s) {
const l = t.map((a, i) => ({ i, at: a.x, w: Math.ceil(a.text.length * r * 0.62) + 6 })).sort((a, i) => a.at - i.at || a.i - i.i), n = [];
l.forEach((a, i) => {
n[i] = Math.max(4, a.at - a.w / 2, i ? n[i - 1] + l[i - 1].w + 8 : 4);
});
for (let a = l.length - 1; a >= 0; a--) n[a] = Math.max(4, Math.min(n[a], (a < l.length - 1 ? n[a + 1] - 8 : s - 4) - l[a].w));
return l.map((a, i) => ({ i: a.i, at: a.at, left: n[i], right: n[i] + a.w }));
}
function ne(t, r, { key: s, shiftKey: o }) {
const e = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(r), l = e ? e[2] : /^card-(.+)$/.exec(r)?.[1], n = l ? t.cards.find((c) => c.id === l) : void 0;
if (!n || D(t).has(n.id)) return null;
const a = (o ? 10 : 1) * (s === "ArrowLeft" ? -1 : s === "ArrowRight" ? 1 : 0);
if (n.range && e && (e[1] === "lo" || e[1] === "hi") && a) {
const [c, p] = n.range, f = $(t, e[1] === "lo" ? c : p, a);
return [{ kind: "set_value", card: { id: n.id }, low: e[1] === "lo" ? Math.min(f, p) : c, high: e[1] === "hi" ? Math.max(f, c) : p }];
}
if (a && n.at !== void 0)
return n.range ? [{ kind: "set_value", card: { id: n.id }, low: $(t, n.range[0], a), high: $(t, n.range[1], a) }] : [{ kind: "place_card", card: { id: n.id }, at: $(t, n.at, a) }];
if (s === "Enter" && n.at === void 0) return [{ kind: "place_card", card: { id: n.id }, at: mt(t.axis, 0.5) }];
const i = t.axis.rows;
if (i && n.at !== void 0 && (s === "ArrowUp" || s === "ArrowDown")) {
const c = i.findIndex((f) => f.id === n.row), p = i[Math.min(i.length - 1, Math.max(0, c + (s === "ArrowUp" ? -1 : 1)))];
return p.id === n.row ? null : [{ kind: "place_card", card: { id: n.id }, at: n.at, row: { id: p.id } }];
}
return (s === "Escape" || s === "Backspace") && n.at !== void 0 ? [{ kind: "place_card", card: { id: n.id }, tray: !0 }] : null;
}
const ie = {
laneCues: !1,
places: K,
notes: (t, r, s, o) => At(K(t, r).parts, t, s, o),
editsBetween: bt,
layer: (t) => Bt(t, te),
chooser: Qt,
refusalAt(t, r) {
const s = t.cards.find((o) => o.id === r);
return s && D(t).has(r) ? { laneId: s.laneId, reason: "“" + s.label + "” is an anchor: it stays put." } : null;
},
dropTargets(t, r, s) {
const o = t.cards.find((i) => i.id === r);
if (!o || D(t).has(r)) return [];
const e = K(t, s), { tray: l } = ut(t), n = e.bands.map((i, c) => {
const p = c === e.bands.length - 1, f = p ? e.lineY + 22 : i.top + i.height;
return {
name: "band-" + (i.id || "line"),
x: e.pad - 16,
y: i.top,
width: e.width - 2 * e.pad + 32,
height: f - i.top,
open: !0,
...p && { line: { x1: e.pad, x2: e.width - e.pad, y: e.lineY } }
};
}), a = e.parts.find((i) => i.name === "column-" + l);
return a && o.laneId !== l && n.push({ name: "column-" + l, x: a.x, y: a.y, width: a.width, height: a.height, open: !0 }), n;
},
handleDrag(t, r, s, o) {
const e = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(r);
return e ? e[1] === "lo" || e[1] === "hi" ? Zt(t, e[1], e[2], s, o) : qt(t, e[1] === "dec" ? -1 : 1, e[2]) : null;
},
keyEdit: ne,
cardKeys: "Left and Right move it along the line, Shift for ten steps; Up and Down change its row; Escape takes it back to the tray.",
cardName(t, r) {
const s = t.cards.find((n) => n.id === r);
if (!s) return null;
const o = s.label || "Empty chip", e = D(t).has(s.id), l = s.row && t.axis?.rows?.find((n) => n.id === s.row)?.label;
return s.range ? o + ", " + W(t, s.range[0]) + " to " + W(t, s.range[1]) + ". Left and Right move the range; its two ends move on their own." : s.at !== void 0 ? o + ", at " + W(t, s.at) + (l ? " on " + l : "") + (e ? ": an anchor, it stays put." : ". Left and Right move it along the line, Shift for ten steps" + (t.axis?.rows ? "; Up and Down change its row" : "") + "; Escape takes it back to the tray.") : o + ", in " + t.lanes[1].label + ". Enter puts it on the middle of the line.";
},
cardOfPart: (t, r) => {
const s = /^(?:card|handle-(?:lo|hi|dec|inc))-(.+)$/.exec(r);
return s && t.cards.some((o) => o.id === s[1]) ? s[1] : null;
},
label(t, r) {
const s = /^handle-(lo|hi|dec|inc)-(.+)$/.exec(r), o = s ? t.cards.find((e) => e.id === s[2]) : void 0;
return !s || !o ? null : s[1] === "lo" || s[1] === "hi" ? (s[1] === "lo" ? "Low end" : "High end") + " of " + o.label + ", " + W(t, o.range[s[1] === "lo" ? 0 : 1]) + ". Left and Right move it." : (s[1] === "dec" ? "Lower " : "Raise ") + o.label + (o.at !== void 0 ? ", now " + W(t, o.at) : "") + ".";
}
};
Rt("axis", ie);
export {
at as MARKER_HIT,
Qt as axisDragBehavior,
bt as axisEditsBetween,
Xt as axisInk,
ie as axisKit,
K as axisLayout,
Vt as axisMarker,
he as markerPath,
te as paintAxis
};
