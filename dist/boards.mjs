import { Vec2 as Wt, getElementPositionCheap as pn, translate as mn, dragSpecToBehavior as xn, param as Vt, moreThan as Xt, lessThan as Ut, inOrder as yn } from "./dragology.mjs";
import { workshopOverrideLine as jt, appearanceEditsBetween as wn, appearanceLook as kn, lessonLook as Mn, roundedBox as dt, PLAIN_CARD_FILL as vn, DEFAULT_CARD_LOOK as z, cardEdge as b, g as _t, h as Sn, createBoardLayer as kt, H as et, laneColors as I, layerInk as y, workshopDestinations as Yt, workshopCandidate as Jt, L as Lt } from "./workshop-model.mjs";
import { renderLayerShapes as ze } from "./workshop-model.mjs";
import { startHandleCard as st, dayWords as _, scheduleLaunch as C, e as Qt, m as A, dateName as ut, lineWord as U, withPlanStart as Rn, offsetOf as pt, launchLinkRefusal as Zt, snapStep as q, dayMap as $n, clockOf as qt, waitsRefusal as At, tryTask as bt, launchPlanLimits as Wn, launchOverrun as _n, withTaskValue as G, hireStarts as tn, isoAt as N, launchHard as Ot, pastTheLine as Ln, dragTaskEdge as An, moveLaunch as Tt, movePlanStart as On, planWeeksProblem as Tn, cascadeStops as Cn, legalRuns as Pn, startHandle as En, checkTime as Fn, holdOthers as zn, weekdayAt as Ct, shortDate as B, brokenWaits as Bn, runwayMonths as Dn, runwayWords as Nn, launchFinish as nn, withLink as en } from "./workshop-plans.mjs";
import { a as De, d as Ne, bandOf as He, c as Ie, dayFromWords as Ge, f as Ke, downstreamTasks as Ve, earliestLaunch as Xe, edgeValues as Ue, extendWorkshopEdits as je, goLiveSample as Ye, hireLagFor as Je, hiringPlanRules as Qe, hiringPlanSample as Ze, isoTime as qe, landPlanNote as be, launchDayOn as ti, launchIndex as ni, launchPlanCaption as ei, launchPlanRefusal as ii, launchPlanRules as ai, launchPlanSample as si, launchTaskText as ri, launchTooEarly as oi, monthNames as li, n as ci, nextMonday as hi, b as di, o as ui, planDrags as fi, planEdit as gi, planFixed as pi, planLaunchPlanMove as mi, planPastRule as xi, planProblem as yi, planProblems as wi, planStartBy as ki, planWords as Mi, presetRules as vi, readClock as Si, g as Ri, r as $i, runwayCap as Wi, runwayHeader as _i, sampleLaunchPlan as Li, timeFamily as Ai, timeProblems as Oi, timeRuleKindIds as Ti, timeSentence as Ci, validateHiringPlan as Pi, validateLaunchPlan as Ei, weekendAt as Fi } from "./workshop-plans.mjs";
import tt from "react";
import { withBudgetTotal as mt, pipelineForecast as Mt, budgetOver as vt, pipelineLimits as Hn, pipelineRefusal as In, pipelineCaption as Pt, pipelineStageOver as ft, budgetLimits as Gn, budgetRefusal as Kn, budgetTotalBounds as Vn, budgetCaption as Xn, shiftBudget as Et, budgetCommitted as Un } from "./workshop-rules.mjs";
import { amountRules as Bi, behaviourEditsBetween as Di, bordaOrder as Ni, budgetRules as Hi, budgetShiftLimits as Ii, budgetShiftRefusal as Gi, budgetTotalFixed as Ki, buildLearnComponent as Vi, learnComponentKinds as Xi, pipelineBoard as Ui, pipelineDelight as ji, pipelineOutline as Yi, pipelineResponse as Ji, pipelineRules as Qi, pipelineRun as Zi, planBudgetMove as qi, planPipelineMove as bi, planSamples as ta, rankBoard as na, rankCompare as ea, rankDelight as ia, rankOutline as aa, rankResponse as sa, rankTally as ra, restoreWorkshop as oa, sampleBudget as la, samplePipeline as ca, treeBoard as ha, treeDelight as da, treeKeptSubtree as ua, treeOutline as fa, treeResponse as ga, treeTruthSpoken as pa, truthFromKey as ma, validateBudget as xa, validatePipeline as ya } from "./workshop-rules.mjs";
import { studioNotes as jn, shortBars as Yn } from "./workshop-look.mjs";
import { GRID_MAX_STAMPS as ka, GRID_MAX_TILES as Ma, GRID_TRAY as va, MIN_CELL as Sa, PX_PER_INCH as Ra, bingoSample as $a, cellAt as Wa, cellBox as _a, cellSize as La, cellSizeProblem as Aa, checkGrid as Oa, defaultSpan as Ta, fits as Ca, flashcardSample as Pa, freeCells as Ea, gridCaption as Fa, gridCardText as za, gridFamily as Ba, gridFromNote as Da, gridNeeds as Na, gridNoteText as Ha, gridOverridable as Ia, gridPages as Ga, gridPrintProblems as Ka, gridRuleSentence as Va, gridRules as Xa, gridSamples as Ua, gridSheet as ja, gridTileTypes as Ya, inBounds as Ja, occupancy as Qa, pageName as Za, pageSize as qa, printSize as ba, readingOrder as ts, reflow as ns, spanOf as es, tileName as is, tileTypeOf as as, tileWords as ss, usedCells as rs, validateGrid as os, worksheetSample as ls } from "./workshop-grid.mjs";
import { axisAnswered as hs, axisAreas as ds, axisFamily as us, axisHistogram as fs, axisLimits as gs, axisLocked as ps, axisPlace as ms, axisResponse as xs, axisRuleKindIds as ys, axisRuleSentence as ws, axisRules as ks, axisSamples as Ms, axisSetRange as vs, axisSnap as Ss, axisStep as Rs, axisText as $s, axisTicks as Ws, axisValueOfX as _s, axisX as Ls, buildAxisComponent as As, checkAxis as Os, closenessInk as Ts, estimateLine as Cs, estimateSample as Ps, spectrumSample as Es, timelineSample as Fs, validateAxis as zs } from "./workshop-axis.mjs";
import { b as Ds, i as Ns, a as Hs, o as Is } from "./order-hqAVKycC.mjs";
import { checkNest as Ks, checkNestMove as Vs, extend as Xs, nestAlias as Us, nestAreas as js, nestCardText as Ys, nestDepth as Js, nestDrags as Qs, nestEmptyDrop as Zs, nestFamily as qs, nestKids as bs, nestLegal as tr, nestMeasure as nr, nestMeasureWords as er, nestPlace as ir, nestRoots as ar, nestRules as sr, nestSentence as rr, nestSubtree as or, registerNestPlus as lr, roleOf as cr, tidyKeys as hr, validateNest as dr } from "./workshop-nest.mjs";
import { isOrgChart as fr, nestAxes as gr, nestQuadrants as pr, nestScores as mr, quadrantOf as xr, scoreBoard as yr, scoresIn as wr } from "./workshop-nest-plus.mjs";
function Y(t, e = []) {
const n = t.filter((i) => i.name.startsWith("card-") || i.name.startsWith("handle-"));
return tt.createElement(
"g",
null,
...n.map((i) => /* @__PURE__ */ tt.createElement("g", { id: i.name, transform: mn(i.x, i.y) }, /* @__PURE__ */ tt.createElement("rect", { width: i.width, height: i.height }))),
...t.filter((i) => e.includes(i.name)).map((i) => /* @__PURE__ */ tt.createElement("rect", { id: "target-" + i.name.slice(5), x: i.x, y: i.y, width: i.width, height: i.height }))
);
}
function J(t, e, n, i, s) {
let l;
const a = {
draggable: (c) => (l ?? (l = c.d), i(c.state)),
draggedPath: e + "/",
draggedId: e,
anchorPos: Wt(n.x, n.y),
startState: t,
debug: { varyVisualizer: !1 }
};
if (!pn(a, t) || !l) return null;
const r = xn(s(l, t), a);
return (c) => r({ pointer: Wt(c.x, c.y) }).dropState;
}
const ot = (t, e, n = 0) => !!t && e.x >= t.x - n && e.x <= t.x + t.width + n && e.y >= t.y - n && e.y <= t.y + t.height + n;
function an(t, e, n, i, s) {
if (!t) return null;
const l = e.cards.find((o) => o.id === n).laneId;
return (o) => {
const a = t(o);
if (a !== e && JSON.stringify(a) !== JSON.stringify(e)) return a;
const r = i.find((c) => c.name.startsWith("column-") && c.name !== "column-" + l && ot(c, o));
return r && s.find((c) => c.cards.find((u) => u.id === n).laneId === r.name.slice(7)) || a;
};
}
function sn(t, e) {
const n = jt(e);
return n ? t + `
` + n : t;
}
const P = { fill: "#fde3d7", line: "#c2410c", ink: "#9a3412" };
function T(t, e) {
const n = (i) => Math.round(parseInt(t.slice(i, i + 2), 16) * (1 - e) + 255 * e).toString(16).padStart(2, "0");
return "#" + n(1) + n(3) + n(5);
}
function Q(t, e) {
if (t.clock && e.clock && t.clock.origin !== e.clock.origin) {
const a = Rn(t, pt(t.clock.origin, e.clock.origin));
return [{ kind: "set_plan_start", start: e.clock.origin }, ...Q(a, e)];
}
if (t.budget && e.budget && t.budget.total !== e.budget.total) {
const a = (u) => JSON.stringify(u.lanes.map((h) => h.allocation)), r = ["end", "start"].map((u) => ({ edge: u, made: mt(t, e.budget.total, u) })).filter((u) => typeof u.made != "string"), c = r.find((u) => a(u.made) === a(e)) ?? r[0];
if (c) return [{ kind: "set_budget_total", amount: e.budget.total, ...c.edge === "start" && { edge: "start" } }, ...Q(c.made, e)];
}
const n = [];
t.hiring && e.hiring && t.hiring.weeks !== e.hiring.weeks && n.push({ kind: "set_plan_weeks", weeks: e.hiring.weeks });
const i = new Map(t.cards.map((a) => [a.id, a]));
for (const a of e.cards) {
const r = i.get(a.id), c = { id: a.id };
if (!r) {
n.push({
kind: "add_card",
lane: { id: a.laneId },
label: a.label,
...a.duration !== void 0 && { duration: a.duration },
...a.lag && { lag: a.lag },
...a.dependsOn && { waitsOn: a.dependsOn.map((h) => ({ id: h })) },
...a.amount !== void 0 && { amount: a.amount }
});
continue;
}
r.label !== a.label && n.push({ kind: "rename_card", card: c, label: a.label });
const u = n.length;
for (const h of r.dependsOn ?? []) a.dependsOn?.includes(h) || n.push({ kind: "unlink_tasks", card: c, waitsOn: { id: h } });
for (const h of a.dependsOn ?? []) r.dependsOn?.includes(h) || n.push({ kind: "link_tasks", card: c, waitsOn: { id: h } });
r.laneId !== a.laneId && n.push({ kind: "move_card", card: c, lane: { id: a.laneId } }), (n.length > u && a.duration !== void 0 && n.slice(u).some((h) => h.kind !== "move_card") || r.duration !== a.duration || (r.lag ?? 0) !== (a.lag ?? 0)) && n.push({ kind: "set_task", card: c, duration: a.duration, lag: a.lag ?? 0 }), a.amount !== void 0 && r.amount !== a.amount && n.push({ kind: "set_amount", card: c, amount: a.amount });
}
for (const a of t.cards) e.cards.some((r) => r.id === a.id) || n.push({ kind: "remove_card", card: { id: a.id } });
e.launch && t.launch?.day !== e.launch.day && n.push({ kind: "set_launch_day", day: e.launch.day }), e.hiring?.funding && t.hiring?.funding?.day !== e.hiring.funding.day && n.push({ kind: "set_funding", day: e.hiring.funding.day }), e.forecast && t.forecast?.target !== e.forecast.target && n.push({ kind: "set_target", amount: e.forecast.target });
const s = e.lanes.map((a) => ({ id: a.id, by: (a.allocation ?? 0) - (t.lanes.find((r) => r.id === a.id)?.allocation ?? 0) })), l = s.filter((a) => a.by < 0), o = s.filter((a) => a.by > 0);
for (const a of o)
for (const r of l) {
const c = Math.min(a.by, -r.by);
c <= 0 || (n.push({ kind: "shift_budget", from: { id: r.id }, to: { id: a.id }, amount: c }), a.by -= c, r.by += c);
}
for (const a of e.lanes) {
const r = t.lanes.find((c) => c.id === a.id);
r && r.label !== a.label && n.push({ kind: "rename_lane", lane: { id: a.id }, label: a.label }), r && r.capacity !== a.capacity && n.push({ kind: "set_lane_capacity", lane: { id: a.id }, capacity: a.capacity ?? null });
}
return t.title !== e.title && n.push({ kind: "rename_workshop", title: e.title }), n.push(...wn(t, e)), n;
}
function Jn(t) {
const e = t.forecast?.currency;
return `Forecast ${A(Mt(t), e)} of ${A(t.forecast?.target ?? 0, e)}`;
}
function Qn(t) {
const e = t.lanes.filter((n) => vt(t, n.id) > 0).length;
return `${Qt(t.budget?.total ?? 0, t.budget?.currency)} · ` + (e ? `${e} ${e === 1 ? "team" : "teams"} over budget` : "balanced");
}
function rn(t, e) {
return t.cards.filter((n) => Zt(t, e, n.id) === null).map((n) => n.id);
}
function Ft(t, e) {
const n = Math.max(6, Math.min(12, Math.round(e * 0.12))), i = Math.min(Math.round(n * 1.1), t >> 2), s = e - n, l = t / 2, o = Math.max(0, Math.floor(Math.min(10, t / 6, s / 3, l - i)));
return `M ${o} 0 H ${t - o} Q ${t} 0 ${t} ${o} V ${s - o} Q ${t} ${s} ${t - o} ${s} H ${l + i} L ${l} ${e} L ${l - i} ${s} H ${o} Q 0 ${s} 0 ${s - o} V ${o} Q 0 0 ${o} 0 Z`;
}
function St(t, e, n, i) {
const s = i.textColor ?? "#18302d", l = i.borderColor ?? "#667872", o = i.fontSize ?? 14, a = t.map((r) => {
const c = kn(e.appearance, r.name, r), u = i.lesson ? Mn(e.appearance, r.name, { ...r, ...c }, r.text ?? "") : c, h = { ...r, ...u, height: u.height ?? r.height };
if (u !== c && h.name.startsWith("caption-") && u.lineWidth === 1.5) {
const M = Math.min(h.width, Math.ceil(String(h.text).length * (h.fontSize ?? o) * 0.6) + 32);
h.textXAlign === "right" && (h.x += h.width - M), Object.assign(h, { width: M, textXAlign: void 0, vectorPath: dt(M, h.height, h.height / 2) });
}
const w = !!(i.lesson && i.headerFontFamily && h.name.startsWith("lane-"));
w && (h.textXAlign = "left");
const d = h.name.startsWith("handle-"), g = !i.plainCards && h.name.startsWith("card-") && r.line === void 0 && !h.image;
let f;
if (g) {
const M = i.card, S = h.fill && h.fill !== vn ? h.fill : void 0, k = S ?? M?.backgroundColor ?? i.backgroundColor ?? z.backgroundColor, v = S ? b(k) : M ? M.borderColor ?? b(k) : i.borderColor ?? b(k), W = M?.cornerRadius ?? i.cornerRadius ?? z.cornerRadius;
Object.assign(h, {
fill: k,
line: h.line ?? v ?? z.borderColor,
lineWidth: h.lineWidth ?? M?.borderWidth ?? i.borderWidth ?? z.borderWidth,
ink: h.ink ?? (S ? void 0 : M?.textColor) ?? i.textColor ?? z.textColor,
vectorPath: h.marker ? Ft(h.width, h.height) : h.vectorPath ?? (W > 0 ? dt(h.width, h.height, W) : void 0)
}), f = M ? M.effect : z.effect;
}
const p = h.text ?? "", m = h.name.startsWith("lane-") ? _t(p, h.fontSize ?? o, h.width - 12, h.height - 6) : null, x = m?.text ?? p;
return { options: {
id: h.name,
text: x,
name: e.cards.find((M) => "card-" + M.id === h.name)?.label ?? p,
xPos: n.x + h.x,
yPos: n.y + h.y,
width: h.width,
height: h.height,
shapeHint: "rectangle",
vectorPath: h.marker ? Ft(h.width, h.height) : h.vectorPath ?? `M 0 0 H ${h.width} V ${h.height} H 0 Z`,
...h.image && { image: h.image, imageOrigWidth: h.imageOrigWidth ?? h.width, imageOrigHeight: h.imageOrigHeight ?? h.height },
...h.borderStyle && { borderStyle: h.borderStyle },
...h.textXAlign && { textXAlign: h.textXAlign },
...h.textYAlign && { textYAlign: h.textYAlign },
backgroundColor: d ? "transparent" : h.fill ?? i.backgroundColor ?? "#fffdf6",
foregroundColor: h.ink ?? s,
borderColor: h.line ?? l,
borderWidth: d ? 0 : h.lineWidth ?? 1,
...w ? { fontFamily: i.headerFontFamily } : g && i.card?.fontFamily || i.fontFamily ? { fontFamily: g && i.card?.fontFamily || i.fontFamily } : {},
...h.weight && { fontWeight: h.weight },
...f && { filters: { vect: f } },
...h.marker && { hitBox: !0 },
fontSize: m?.fontSize ?? Sn(x, h.fontSize ?? o, h.width - 12, h.height - 6)
}, relationships: { associations: [] } };
});
return e.look && jn(a, t, e, i, { box: dt, fitName: _t, cardEdge: b }), a;
}
function on(t, e) {
const n = e.slice(7), i = st(e), s = i !== null && t.cards.find((a) => a.id === i);
if (s) return `${s.label} start, ${_(t, C(t).get(s.id).from)}. Left and Right move it; the end stays.`;
if (t.budget && (n === "_first" || n === "_last")) {
const a = n === "_first" ? t.lanes[0] : t.lanes.at(-1);
return `Budget ${n === "_first" ? "start" : "end"}, total ${Qt(t.budget.total, t.budget.currency)}. ${n === "_first" ? "Left" : "Right"} grows it, ${n === "_first" ? "Right" : "Left"} shrinks it, by ${A(t.budget.step, t.budget.currency)}; ${a.label} gains or gives first.`;
}
if (n === "_first" && t.clock) return `First day, ${ut(t.clock.origin, 0)}. Left and Right move it; every task keeps its dates.`;
if (n === "_last" && t.hiring && t.clock) return `Last week, to ${ut(t.clock.origin, t.hiring.weeks * 7 - 1)} (${t.hiring.weeks} weeks). Left and Right move it a week.`;
if (n === "funding" && t.hiring?.funding && t.clock) return `Funding round, ${ut(t.clock.origin, t.hiring.funding.day)}. Left and Right move it a week.`;
if (n === "launch") return t.clock ? `${U(t).charAt(0).toUpperCase() + U(t).slice(1)}, ${_(t, t.launch.day)}. Left and Right move it.` : `Launch day, day ${t.launch?.day}. Left and Right move it.`;
const l = t.cards.find((a) => a.id === n);
if (l) return `${l.label} length, ${l.duration} days. Left and Right change it.`;
const o = t.lanes.findIndex((a) => a.id === n);
return o >= 0 && t.lanes[o + 1] ? `Divider between ${t.lanes[o].label} and ${t.lanes[o + 1].label}. Left and Right move money.` : null;
}
const ln = "#c2410c", lt = "handle-_first", ct = "handle-_last", Zn = 32, zt = 44, rt = 20, qn = (t, e) => t ? 0 : Math.min(22, Math.max(4, Math.floor(e / 3)));
function F(t, e = {}) {
const n = !!e.narrow, i = t.kind === "hiring-plan", s = C(t), l = !i && Ot(t) && t.cards.some((k) => k.override), o = i ? t.hiring.weeks * 7 : Ot(t) ? Math.max(t.launch.day, l ? Math.max(...[...s.values()].map((k) => Math.ceil(k.to))) : 0) : Math.ceil(t.launch.day * 4 / 3), a = Ln(t), r = [], c = /* @__PURE__ */ new Map(), u = n ? 8 : 168, h = n ? 88 : u + 40, w = n ? Math.max(300, e.width ?? 390) : Math.max(720, e.width ?? 1200), d = e.dayWidth ? Math.max(w, Math.ceil(h + o * e.dayWidth)) : w, g = e.maxWidth !== void 0 && d > e.maxWidth ? Math.max(w, Math.floor(e.maxWidth)) : d, f = e.dayWidth && g === d ? e.dayWidth : (g - h) / o, p = (k) => I[t.lanes.findIndex((v) => v.id === k) % I.length], m = (k, v) => {
const W = t.cards.find((V) => V.id === k), R = s.get(k), $ = { x: u + R.from * f, y: v, width: (R.to - R.from) * f, height: n ? zt : Zn };
c.set(k, $);
const K = a.has(k);
if (r.push({
name: "card-" + k,
...$,
text: n ? "" : i ? W.label : `${W.label} · ${W.duration}d`,
fill: K ? "#fde3d7" : n ? p(W.laneId) : i ? T(p(W.laneId), 0.45) : "#fffdf6",
line: K || R.critical && !i ? ln : "#667872",
lineWidth: K || R.critical && !i ? 2.5 : 1,
fontSize: 13
}), !(i && n)) {
const V = qn(n, $.width), ht = n ? 44 : 22, Rt = $.y + $.height / 2 - 22, $t = n ? Math.max(-12, $.x - ht) : $.x - ht;
r.push({ name: En(k), x: $t, y: Rt, width: Math.max(24, $.x + V - $t), height: 44 }), r.push({ name: "handle-" + k, x: $.x + $.width - V, y: Rt, width: V + ht, height: 44 });
}
};
let x, M, S;
if (n) {
const k = (g - 16 - 8 * (t.lanes.length - 1)) / t.lanes.length;
t.lanes.forEach((v, W) => {
const R = 8 + W * (k + 8);
r.push({ name: "column-" + v.id, x: R, y: 30, width: k, height: 72, fill: T(p(v.id), 0.6), line: T(p(v.id), 0.1) }), r.push({ name: "lane-" + v.id, x: R + 4, y: 34, width: k - 8, height: 28, text: v.label, fill: p(v.id), fontSize: 14 }), r.push({ name: "caption-" + v.id, x: R + 4, y: 64, width: k - 8, height: 34, text: "", fill: "transparent", lineWidth: 0, fontSize: 11 });
}), S = 124, M = 130, x = 138;
for (const v of t.cards)
m(v.id, x + rt), x += zt + rt;
} else {
S = 48, M = 56, x = M;
for (const k of t.lanes) {
const v = t.cards.filter((R) => R.laneId === k.id), W = Math.max(92, v.length * 44 + 20);
r.push({ name: "column-" + k.id, x: 0, y: x, width: g, height: W, fill: T(p(k.id), 0.65), line: T(p(k.id), 0.1) }), r.push({ name: "lane-" + k.id, x: 8, y: x + 8, width: u - 24 - et, height: 32, text: k.label, fill: p(k.id), fontSize: 15 }), r.push({ name: "caption-" + k.id, x: 8, y: x + 44, width: u - 24, height: 40, text: "", fill: "transparent", lineWidth: 0, fontSize: 13 }), v.forEach((R, $) => m(R.id, x + 10 + $ * 44)), x += W + 4;
}
}
return i ? t.hiring.funding && !n && r.push({ name: "handle-funding", x: u + t.hiring.funding.day * f - 22, y: 4, width: 44, height: 44 }) : r.push({ name: "handle-launch", x: u + t.launch.day * f - 22, y: n ? 104 : 4, width: 44, height: 44 }), t.clock && !(i && n) && r.push({ name: lt, x: u - 22, y: n ? 104 : 8, width: 44, height: 44 }), i && !n && r.push({ name: ct, x: u + o * f - 22, y: 8, width: 44, height: 44 }), { parts: r, width: g, height: x + 8, narrow: n, x0: u, dayW: f, gridTop: M, axisY: S, bars: c, ...t.look && !n && !i && { beside: Yn(r, g) } };
}
function bn(t, e, n) {
for (const i of e.parts) i.name.startsWith("caption-") && (i.text = n(i.name.slice(8)));
return e;
}
function te(t, e, n = !1) {
const i = t.x + t.width, s = Math.max(t.x + 4, i - 10), l = e.y + e.height / 2 > t.y + t.height / 2, o = l ? t.y + t.height : t.y, a = e.y + e.height / 2;
if (n) {
const r = e.x + Math.min(6, e.width / 2), c = l ? e.y : e.y + e.height, u = l ? c - rt / 2 : c + rt / 2;
return { d: `M ${s} ${o} V ${u} H ${r} V ${c}`, arrow: { x: r, y: c, angle: l ? 90 : -90, note: { x: e.x - 6, y: a - 14 } } };
}
return { d: `M ${s} ${o} V ${a} H ${e.x}`, arrow: { x: e.x, y: a, angle: 0 } };
}
const ne = (t, e = !1) => Math.ceil(t.length * 13 * (e ? 0.6 : 0.56));
function ee(t, e) {
const n = F(t, e.layout), i = t.kind === "hiring-plan", s = C(t), l = Math.round((n.width - (n.narrow ? 88 : n.x0 + 40)) / n.dayW), o = qt(t), a = [], r = (d, g, f, p, m, x) => a.push({ t: "text", x: d, y: g, text: f, color: p, size: m, ...x });
if (o?.workdays)
for (let d = 0; d < l; d++) Ct(o.origin, d) === 6 && a.push({ t: "rect", x: n.x0 + d * n.dayW, y: n.gridTop, w: 2 * n.dayW, h: n.height - 8 - n.gridTop, color: n.narrow ? y.canvasTrack : y.track, opacity: 0.7 });
for (const d of t.behaviour?.rules ?? []) if (o && d.on && d.kind === "blackout") {
const g = pt(o.origin, d.start), f = pt(o.origin, d.end) + 1, p = n.x0 + Math.max(0, g) * n.dayW, m = (Math.min(l, f) - Math.max(0, g)) * n.dayW;
if (m <= 0) continue;
a.push({ t: "rect", x: p, y: n.gridTop, w: m, h: n.height - 8 - n.gridTop, color: y.refuse, opacity: 0.12 });
for (let x = p; x < p + m; x += 10) a.push({ t: "line", x1: x, y1: n.gridTop, x2: Math.min(p + m, x + 10), y2: n.gridTop + 10, color: y.refuse, width: 0.6 });
r(p + 3, n.gridTop + 22, d.label + " · " + B(d.start) + "–" + B(d.end), y.refuse, 11, { bold: !0 });
}
for (let d = 0; d <= l; d++) {
const g = n.x0 + d * n.dayW, f = o ? Ct(o.origin, d) === 1 : d % 7 === 0;
if (!f && n.dayW < 6) continue;
a.push({ t: "line", x1: g, y1: n.gridTop, x2: g, y2: n.height - 8, color: n.narrow ? f ? y.canvasWeek : y.canvasFaint : f ? y.week : y.faint, width: f ? 1 : 0.5 });
const p = i && o && N(o.origin, d).slice(8) <= "07" && f, m = o ? i ? p ? B(N(o.origin, d)).replace(/ \d+$/, "") : "" : B(N(o.origin, d)) : (n.narrow ? "W" : "Week ") + (d / 7 + 1);
f && m && (!o || i || n.dayW * 7 > 44) && r(g + 3, n.axisY, m, y.canvasInk, 12);
}
const c = new Set(Bn(t).map((d) => d.from + ">" + d.to));
for (const d of t.cards) {
for (const M of d.dependsOn ?? []) {
const S = n.bars.get(M), k = n.bars.get(d.id);
if (!S || !k) continue;
const v = s.get(M).critical && s.get(d.id).critical, W = t.cards.find(($) => $.id === M).label, R = c.has(M + ">" + d.id);
a.push({
t: "path",
...te(S, k, n.narrow),
color: R ? y.refuse : v ? ln : y.ink,
width: R || v ? 2 : 1.5,
...R && { dash: "5 4", role: "broken-" + M + "-" + d.id },
unlink: { cardId: d.id, waitsOn: M, label: R ? `Remove the link: ${d.label} waits on ${W}, and starts before it ends` : `Remove the link: ${d.label} waits on ${W}` }
});
}
const g = jt(d), f = s.get(d.id), p = n.bars.get(d.id);
if (i) {
const M = t.hiring.bands.find((v) => v.id === d.band), S = p.x + p.width, k = n.x0 + l * n.dayW;
k > S && a.push({ t: "rect", x: S, y: p.y + p.height / 2 - 3, w: k - S, h: 6, rx: 3, color: y.bar, opacity: 0.45 }), r(n.narrow ? 8 : Math.min(S + 6, k - 120), n.narrow ? p.y - 6 : p.y + p.height / 2 - 6, (n.narrow ? d.label + " · " : "") + "starts " + B(N(o.origin, tn(t, d.id))) + (M ? " · " + A(M.monthly, t.hiring.currency) + "/mo" : "") + (g ? " · " + g : ""), g ? P.ink : y.ink, 12, { role: "start-" + d.id });
continue;
}
if (n.narrow) {
const M = `${d.label} · ${d.duration}d` + (g ? " · moved anyway" : ""), S = ne(M, f.critical), k = p.x + 2 + S <= n.width - 8;
r(k ? p.x + 2 : Math.max(8 + S, Math.min(n.width - 8, p.x + p.width)), p.y - 7, M, y.canvasInk, 13, { anchor: k ? "start" : "end", bold: f.critical, halo: y.halo, role: "words-" + d.id });
}
const m = n.beside?.get("card-" + d.id), x = m?.past ?? 0;
m && a.push({ ...m, color: y.canvasInk, bold: f.critical, halo: y.halo, role: "words-" + d.id }), f.critical || r(p.x + p.width + x + (n.narrow ? 48 : 24), p.y + p.height / 2 + 4, "+" + f.slack + "d", n.narrow ? y.canvasInk : y.ink, 12, { role: "slack-" + d.id }), g && !n.narrow && r(p.x + p.width + x + (f.critical ? 24 : 64), p.y + p.height / 2 + 4, g, P.ink, 12, { halo: y.halo, role: "mark-" + d.id });
}
if (o && !(i && n.narrow) && a.push({ t: "rect", x: n.x0 - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: y.ink, opacity: 0.7, role: "edge-first" }), i && !n.narrow && a.push({ t: "rect", x: n.x0 + l * n.dayW - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: y.ink, opacity: 0.7, role: "edge-last" }), e.boardFocused && o) {
const d = n.height + 2;
r(n.x0, d, "Starts " + _(t, 0), y.accept, 11, { bold: !0, anchor: "start", role: "span-start" });
const g = i ? "Ends " + _(t, t.hiring.weeks * 7 - 1) : U(t).charAt(0).toUpperCase() + U(t).slice(1) + " " + _(t, t.launch.day), f = n.x0 + (i ? l : t.launch.day) * n.dayW;
r(f, d, g, i ? y.ink : y.launch, 11, { bold: !0, anchor: "end", role: "span-end" });
}
if (!(i && n.narrow)) for (const d of t.cards) {
if (!n.narrow && e.focus !== d.id) continue;
const g = n.bars.get(d.id), f = g.y + 6, p = g.height - 12, [m, x] = n.narrow ? [g.x - 10, g.x + g.width + 4] : [g.x + 3, g.x + g.width - 9], M = n.narrow ? 0.55 : 0.8;
a.push(
{ t: "rect", x: m, y: f, w: 6, h: p, rx: 3, color: y.ink, opacity: M, role: "grip-start-" + d.id },
{ t: "rect", x, y: f, w: 6, h: p, rx: 3, color: y.ink, opacity: M, role: "grip-end-" + d.id }
);
}
if (i) {
const d = Dn(t), g = t.behaviour?.rules.find((m) => m.on && m.kind === "deadline"), f = g && g.kind === "deadline" && d < g.floor;
r(n.narrow ? 8 : n.x0, n.narrow ? 18 : 20, "Runway with these hires: " + Nn(d), f || e.refused ? y.refuse : y.canvasInk, 14, { bold: !0, role: "header" });
const p = t.hiring.funding;
if (p && p.day <= l) {
const m = n.x0 + p.day * n.dayW;
a.push({ t: "line", x1: m, y1: 26, x2: m, y2: n.height - 8, color: y.accept, width: 2, dash: "6 4" }), n.narrow || a.push({ t: "rect", x: m - 4, y: 26, w: 8, h: 18, rx: 4, color: y.accept }), r(Math.max(m + 8, n.narrow ? 8 : n.x0 + 330), n.narrow ? 40 : 20, "Round +" + A(p.amount, t.hiring.currency) + " · " + B(N(o.origin, p.day)), y.accept, 12, { bold: !0 });
}
if (n.narrow && r(8, 58, "Read-only here: say a change in the chat.", y.ink, 12), e.clamp) {
const m = n.parts.find((x) => x.name === e.clamp.name);
m && a.push(...Dt(n, a, e.clamp.text, m, e.view));
}
return a;
}
const u = n.x0 + t.launch.day * n.dayW;
a.push({ t: "line", x1: u, y1: n.narrow ? 112 : 26, x2: u, y2: n.height - 8, color: y.launch, width: 2, dash: "6 4" }), a.push({ t: "rect", x: u - 4, y: n.narrow ? 112 : 26, w: 8, h: 18, rx: 4, color: y.launch });
const h = nn(t), w = Math.max(0, ...[...s.values()].map((d) => d.to));
if (r(n.narrow ? 8 : n.x0, n.narrow ? 18 : 20, o ? "Done " + _(t, Math.ceil(w) - 1) + " · " + U(t) + " " + _(t, t.launch.day) : `Done day ${h} · launch day ${t.launch.day}`, e.refused ? y.refuse : y.canvasInk, 14, { bold: !0, role: "header" }), e.clamp) {
const d = n.parts.find((g) => g.name === e.clamp.name);
d && a.push(...Dt(n, a, e.clamp.text, d, e.view));
}
return a;
}
const nt = 13, Bt = 16, cn = (t, e) => t * (e ? 0.64 : 0.6), ie = (t, e) => t.x + t.w <= e.x || e.x + e.w <= t.x || t.y + t.h <= e.y || e.y + e.h <= t.y;
function ae(t) {
const e = t.size ?? 13, n = t.text.length * cn(e, t.bold);
return { x: t.anchor === "end" ? t.x - n : t.anchor === "middle" ? t.x - n / 2 : t.x, y: t.y - e, w: n, h: e * 1.3 };
}
function se(t, e) {
const n = [];
for (const i of t.split(/\s+/).filter(Boolean)) {
const s = n.at(-1);
s !== void 0 && s.length + 1 + i.length <= e ? n[n.length - 1] = s + " " + i : n.push(i);
}
return n;
}
let gt = null;
function Dt(t, e, n, i, s) {
const l = [...t.bars.values()].map((m) => ({ x: m.x - 4, y: m.y - 3, w: m.width + 8, h: m.height + 6 }));
for (const m of e)
m.t === "text" ? l.push(ae(m)) : m.t === "rect" && l.push({ x: m.x - 2, y: m.y - 2, w: m.w + 4, h: m.h + 4 });
let o = t.narrow ? 6 : t.x0 + 2, a = t.width - 4, r = t.gridTop + 2, c = t.height - 6;
s && Math.min(a, s.x + s.width - 8) - Math.max(o, s.x + 8) >= 160 && (o = Math.max(o, s.x + 8), a = Math.min(a, s.x + s.width - 8), Math.min(c, s.y + s.height - 8) - Math.max(r, s.y + 8) >= 40 && (r = Math.max(r, s.y + 8), c = Math.min(c, s.y + s.height - 8)));
const u = { x: i.x + i.width / 2, y: i.y + i.height / 2 }, h = JSON.stringify([n, u, o, a, r, c, l.map((m) => [m.x, m.y, m.w, m.h].map(Math.round))]);
if (gt?.key === h) return gt.shapes;
const w = cn(nt, !0), d = Math.floor((a - o) / w), g = /* @__PURE__ */ new Map();
for (const m of [1, 0.75, 0.6, 0.5, 0.42, 0.36]) {
const x = se(n, Math.max(8, Math.floor(d * m)));
x.length <= 4 && g.set(x.join(`
`), x);
}
let f = null;
for (const m of g.values()) {
const x = Math.max(...m.map((S) => S.length)) * w, M = m.length * Bt + 2;
if (!(x > a - o))
for (let S = r; S + M <= c; S += 3)
for (let k = o; k + x <= a; k += 6) {
const v = { x: k, y: S, w: x, h: M }, W = Math.max(v.x - u.x, 0, u.x - (v.x + v.w)), R = Math.max(v.y - u.y, 0, u.y - (v.y + v.h)), $ = Math.hypot(W, R) + (m.length - 1) * 24;
f && $ >= f.score || l.every((K) => ie(v, K)) && (f = { box: v, lines: m, score: $ });
}
}
const p = f ? [{ t: "text", x: f.box.x, y: f.box.y + nt - 1, text: n, lines: f.lines, lineHeight: Bt, color: y.refuse, size: nt, bold: !0, role: "clamp" }] : [{
t: "text",
x: Math.min(i.x + 40, t.width - 4),
y: i.y + 14,
text: n,
color: y.refuse,
size: nt,
anchor: i.x + 40 > t.width - 160 ? "end" : "start",
bold: !0,
role: "clamp"
}];
return gt = { key: h, shapes: p }, p;
}
const it = (t, e = 1, n) => {
const i = (l, o) => Math.round(l / o) * o, s = { ...t, cards: t.cards.map((l) => {
const o = l.id === n ? e : 1, a = { ...l, duration: Math.max(o, i(l.duration, o)), lag: Math.max(0, i(l.lag ?? 0, o)) };
return a.lag || delete a.lag, a;
}) };
return t.launch && (s.launch = { ...t.launch, day: Math.round(t.launch.day) }), t.hiring?.funding && (s.hiring = { ...t.hiring, funding: { ...t.hiring.funding, day: Math.round(t.hiring.funding.day) } }), s;
}, Nt = (t) => !!t.behaviour || t.kind === "hiring-plan";
function re(t, e, n) {
if (n !== "l" && n !== "L") return null;
const i = /^card-(.+)$/.exec(e), s = i && t.cards.find((a) => a.id === i[1]);
if (!s) return null;
const l = (a) => t.cards.find((r) => r.id === a)?.label ?? a, o = [
...rn(t, s.id).map((a) => ({
said: `${s.label} waits on ${l(a)}`,
edits: [{ kind: "link_tasks", card: { id: s.id }, waitsOn: { id: a } }]
})),
...(s.dependsOn ?? []).map((a) => ({
said: `${s.label} stops waiting on ${l(a)}`,
edits: [{ kind: "unlink_tasks", card: { id: s.id }, waitsOn: { id: a } }]
}))
];
return o.length ? o : `${s.label} has no task it can wait on.`;
}
function oe(t, e, { key: n, shiftKey: i }) {
if (n !== "ArrowLeft" && n !== "ArrowRight") return null;
const s = (n === "ArrowLeft" ? -1 : 1) * q(t);
if (e === "handle-launch") return [{ kind: "set_launch_day", day: t.launch.day + Math.sign(s) }];
if (e === "handle-funding") return [{ kind: "set_funding", day: t.hiring.funding.day + Math.sign(s) * 7 }];
if (e === lt && t.clock) return [{ kind: "set_plan_start", start: N(t.clock.origin, Math.sign(s) * (t.kind === "hiring-plan" || Math.abs(s) > 1 ? 7 : 1)) }];
if (e === ct && t.hiring) return [{ kind: "set_plan_weeks", weeks: t.hiring.weeks + Math.sign(s) }];
const l = st(e), o = l !== null && t.cards.find((c) => c.id === l);
if (o) return [{ kind: "set_task", card: { id: o.id }, duration: o.duration - s, lag: (o.lag ?? 0) + s }];
const a = /^(card|handle)-(.+)$/.exec(e), r = a && t.cards.find((c) => c.id === a[2]);
return r ? i || a[1] === "handle" ? [{ kind: "set_task", card: { id: r.id }, duration: r.duration + s }] : [{ kind: "set_task", card: { id: r.id }, lag: (r.lag ?? 0) + s }] : null;
}
const xt = {
laneCues: !1,
notes(t, e, n, i) {
return St(xt.places(t, e).parts, t, n, i);
},
editsBetween: Q,
label: on,
places(t, e) {
const n = bn(t, F(t, e), (i) => {
const s = t.cards.filter((o) => o.laneId === i), l = C(t);
return t.kind === "hiring-plan" ? s.length + (s.length === 1 ? " hire" : " hires") : `${s.length} ${s.length === 1 ? "task" : "tasks"} · ${s.filter((o) => l.get(o.id).critical).length} on the critical path`;
});
return { parts: n.parts, width: n.width, height: n.height };
},
layer: (t) => kt(t, ee),
chooser(t, e, n, i = {}) {
const s = t.cards.findIndex((l) => l.id === e);
return s < 0 ? null : t.kind === "hiring-plan" && i.narrow ? () => t : (Nt(t) ? de : xe)(t, e, s, rn(t, e), n, i);
},
refusalAt(t, e, n, i, s) {
const l = F(t, s);
for (const g of t.cards) {
if (g.id === e || !ot(l.bars.get(g.id), i)) continue;
const f = Zt(t, e, g.id);
return f ? { laneId: g.laneId, reason: f } : null;
}
const o = t.cards.find((g) => g.id === e), a = (o.lag ?? 0) + Math.round((i.x - n.x - l.bars.get(e).x) / l.dayW), r = (g) => {
const f = { kind: "set_task", card: { id: e }, lag: g };
return { edit: f, to: yt(t, f) };
}, c = q(t), u = C(t).get(e).start - (o.lag ?? 0), h = (g) => Math.max(g, -u);
if (Nt(t)) {
const g = C(t).get(e), f = Math.round(g.from + (i.x - n.x - l.bars.get(e).x) / l.dayW), p = (o.lag ?? 0) + $n(qt(t)).idx(f) - g.start, m = h(Math.round(p / c) * c);
if (m < -c && o.dependsOn?.length) return { laneId: o.laneId, reason: At(t, e, m), override: r(m) };
const x = bt(t, e, { lag: Math.max(0, m) });
return typeof x == "string" ? { laneId: o.laneId, reason: x, lands: !0, override: r(Math.max(0, m)) } : null;
}
const w = h(Math.round(a / c) * c);
if (w < -c && o.dependsOn?.length) return { laneId: o.laneId, reason: At(t, e, w), override: r(w) };
const d = Wn(t, { cardId: e, field: "lag" });
return a > d.max ? { laneId: o.laneId, reason: _n(G(t, { cardId: e, field: "lag" }, a), e) ?? d.reasons.max, override: r(a) } : null;
},
handleDrag(t, e, n, i) {
const s = F(t, i);
if (t.kind === "hiring-plan" && i.narrow) return null;
const l = st(e);
if (l !== null) return t.cards.some((a) => a.id === l) ? Ht(t, l, "start", n, s, e) : null;
const o = e.slice(7);
return t.cards.some((a) => a.id === o) ? Ht(t, o, "end", n, s, e) : e === "handle-launch" ? ue(t, n, s, i) : e === "handle-funding" && t.hiring?.funding ? pe(t, n, s) : e === lt && t.clock ? fe(t, n, s, i) : e === ct && t.hiring ? ge(t, n, s, i) : null;
},
noteDay(t, e, n) {
const i = F(t, n);
return i.narrow || e.x < i.x0 ? null : (e.x - i.x0) / i.dayW;
},
keyEdit: oe,
overrideWords: yt,
keyChoices: re,
cardKeys: "Left and Right move it a day, Shift changes its length, L chooses what it waits on.",
cardOfPart(t, e) {
const n = st(e) ?? /^(?:card|handle)-(.+)$/.exec(e)?.[1] ?? null;
return n !== null && t.cards.some((i) => i.id === n) ? n : null;
}
};
function Ht(t, e, n, i, s, l) {
const o = s.parts.find((a) => a.name === l);
return o ? (a) => {
const r = An(t, e, n, (a.x - i.x - o.x) / s.dayW);
if (r.next) return { next: r.next, ...r.reason && { clampedReason: r.reason } };
const c = r.values.lag, u = le(t, e, c) + ce(t, e, c, r.values.duration) - 1;
return {
next: he(t, e, r.values) ?? t,
clampedReason: r.refusal,
refusal: r.refusal,
override: {
edit: { kind: "set_task", card: { id: e }, lag: c, duration: r.values.duration },
to: n === "start" || t.kind === "hiring-plan" ? yt(t, { kind: "set_task", card: { id: e }, lag: c, duration: r.values.duration }) : "to end " + _(t, u)
}
};
} : null;
}
function yt(t, e) {
if (e.kind !== "set_task") return;
const n = typeof e.card == "object" && e.card && "id" in e.card ? e.card.id : null, i = n ? t.cards.find((a) => a.id === n) : void 0;
if (!i) return;
let s = t;
e.lag !== void 0 && (s = G(s, { cardId: i.id, field: "lag" }, e.lag)), e.duration !== void 0 && (s = G(s, { cardId: i.id, field: "duration" }, e.duration));
const l = C(s).get(i.id);
return t.kind === "hiring-plan" && t.clock ? "to start work " + _(s, tn(s, i.id)) + " (recruiting from " + _(s, l.from) + ")" : (e.lag === void 0 || e.lag === (i.lag ?? 0)) && e.duration !== void 0 && e.duration !== i.duration ? "to end " + _(s, l.to - 1) : "to start " + _(s, l.from);
}
function le(t, e, n) {
return C(G(t, { cardId: e, field: "lag" }, n)).get(e).from;
}
function ce(t, e, n, i) {
const s = C(G(G(t, { cardId: e, field: "lag" }, n), { cardId: e, field: "duration" }, i)).get(e);
return s.to - s.from;
}
function he(t, e, n) {
const i = t.cards.find((r) => r.id === e), s = q(t), l = i.lag ?? 0, o = i.duration ?? 1, a = (r, c) => Math.sign(c - r) * s;
for (let r = { ...n }; r.lag !== l || r.duration !== o; ) {
if (r.lag !== l) {
const u = a(r.lag, l);
r = { lag: r.lag + u, duration: r.duration - u };
} else r = { lag: l, duration: r.duration + a(r.duration, o) };
const c = bt(t, e, { lag: r.lag, duration: r.duration });
if (typeof c != "string") return c;
}
return null;
}
function de(t, e, n, i, s, l) {
const o = q(t), a = Cn(t), r = t.cards[n].laneId, c = (f) => {
if (!a) return f;
const p = zn(t, f, /* @__PURE__ */ new Set([e]));
return typeof p == "string" ? f : p;
}, u = (f) => c(it(f, o, e)), h = (f) => Y(F(c(f), l).parts, i.map((p) => "card-" + p)), d = (l.narrow ? [r] : t.lanes.map((f) => f.id)).flatMap((f) => Pn(t, e, "lag", f === r ? void 0 : f).map((p) => ({ laneId: f, run: p })));
if (!d.length) return () => t;
const g = J(t, "card-" + e, s, h, (f, p) => {
const m = f.closest(d.map(({ laneId: x, run: [M, S] }) => f.vary(
{ ...p, cards: p.cards.map((k, v) => v === n ? { ...k, laneId: x, lag: Math.min(S, Math.max(M, k.lag ?? 0)) } : k) },
Vt("cards", n, "lag"),
{ constraint: (k) => [Xt(k.cards[n].lag ?? 0, M - 0.49), Ut(k.cards[n].lag ?? 0, S + 0.49)] }
))).withBranchTransition(100);
return i.length ? f.closest(i.map((x) => f.dropTarget("target-" + x, en(p, e, x)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(m).withBranchTransition(120).onDrop(u) : m.onDrop(u);
});
return g ? (f) => u(g(f)) : null;
}
function ue(t, e, n, i) {
const s = n.parts.find((o) => o.name === "handle-launch");
if (!s) return null;
const l = { ...i, dayWidth: n.dayW };
return (o) => {
const a = Tt(t, t.launch.day + Math.round((o.x - e.x - s.x) / n.dayW));
if (a.next) return { next: a.next, layout: l, ...a.reason && { clampedReason: a.reason } };
let r = t;
const c = Math.sign(t.launch.day - a.day);
for (let u = a.day + c; c && u !== t.launch.day; u += c) {
const h = Tt(t, u);
if (h.next) {
r = h.next;
break;
}
}
return { next: r, layout: l, clampedReason: a.refusal, refusal: a.refusal };
};
}
function fe(t, e, n, i) {
const s = n.parts.find((o) => o.name === lt);
if (!s) return null;
const l = { ...i, dayWidth: n.dayW };
return (o) => {
const a = On(t, (o.x - e.x - s.x) / n.dayW);
return a.next ? { next: a.next, layout: l } : { next: t, layout: l, clampedReason: a.refusal, refusal: a.refusal };
};
}
function ge(t, e, n, i) {
const s = n.parts.find((a) => a.name === ct);
if (!s) return null;
const l = { ...i, dayWidth: n.dayW }, o = t.hiring.weeks;
return (a) => {
const r = o + Math.round((a.x - e.x - s.x) / n.dayW / 7), c = Tn(t, r);
return c ? { next: t, layout: l, clampedReason: c, refusal: c } : { next: { ...t, hiring: { ...t.hiring, weeks: r } }, layout: l };
};
}
function pe(t, e, n) {
const i = n.parts.find((r) => r.name === "handle-funding");
if (!i) return null;
const s = t.hiring.funding.day, l = q(t), o = t.hiring.weeks * 7, a = (r) => ({ ...t, hiring: { ...t.hiring, funding: { ...t.hiring.funding, day: r } } });
return (r) => {
const c = s + Math.round((r.x - e.x - i.x) / n.dayW / l) * l, u = Math.min(o, Math.max(0, c)), h = me(t, a(u));
return h ? { next: t, clampedReason: h, refusal: h } : { next: a(u), ...u !== c && { clampedReason: u > c ? "The round closes on the plan’s first day at the earliest." : "The round closes within the plan’s " + t.hiring.weeks + " weeks." } };
};
}
function me(t, e) {
const n = t.behaviour ? Fn(t, e) : null;
return n && "refused" in n ? n.refused.sentence : null;
}
function xe(t, e, n, i, s, l) {
const o = t.launch.day, a = (c) => Y(F(c, l).parts, i.map((u) => "card-" + u)), r = J(t, "card-" + e, s, a, (c, u) => {
const h = l.narrow ? u.lanes.filter((d) => d.id === u.cards[n].laneId) : u.lanes, w = c.closest(h.map((d) => c.vary(
{ ...u, cards: u.cards.map((g, f) => f === n ? { ...g, laneId: d.id, lag: g.lag ?? 0 } : g) },
Vt("cards", n, "lag"),
{ constraint: (g) => [Xt(g.cards[n].lag ?? 0, -1e-3), Ut(nn(g), o + 1e-3)] }
)));
return i.length ? c.closest(i.map((d) => c.dropTarget("target-" + d, en(u, e, d)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(w).withBranchTransition(120).onDrop((d) => it(d)) : w.onDrop((d) => it(d));
});
return r ? (c) => it(r(c)) : null;
}
const D = 76;
function E(t, e = {}) {
const n = !!e.narrow, i = [], s = t.lanes.map((u) => t.cards.filter((h) => h.laneId === u.id).length), l = (u) => t.lanes[u].role === "won" ? "#bfe3cf" : t.lanes[u].role === "lost" ? "#e4dcdc" : I[u % I.length], o = (u) => ft(t, t.lanes[u].id) ? { fill: P.fill, line: P.line, lineWidth: 2 } : { fill: T(l(u), 0.6), line: T(l(u), 0.1) }, a = (u) => ft(t, t.lanes[u].id) ? { ink: P.ink } : {};
let r, c;
if (n) {
r = Math.max(300, e.width ?? 390);
let u = D;
t.lanes.forEach((h, w) => {
const d = t.cards.filter((m) => m.laneId === h.id && m.override).length, g = 138 + (s[w] + 1) * 64 + d * 18;
i.push({ name: "column-" + h.id, x: 2, y: u, width: r - 4, height: g, ...o(w) });
const f = Math.floor((r - 16) * 0.36);
i.push({ name: "lane-" + h.id, x: 8, y: u + 6, width: f, height: Lt, text: h.label, fill: l(w), fontSize: 15 }), i.push({ name: "caption-" + h.id, x: 8 + f + et, y: u + 6, width: r - 16 - f - et, height: 56, text: Pt(t, h.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...a(w) });
let p = u + 114;
for (const m of t.cards.filter((x) => x.laneId === h.id)) {
const x = m.override ? 18 : 0;
i.push({ name: "card-" + m.id, x: 8, y: p, width: r - 16, height: 56 + x, text: It(t, m.id), fontSize: 15 }), p += 64 + x;
}
u += g + 10;
}), c = u;
} else {
const h = Math.max(...s), w = t.lanes.some((g) => ft(t, g.id)) ? 24 : 0, d = 148 + w + (h + 1) * 88;
t.lanes.forEach((g, f) => {
const p = f * 244;
i.push({ name: "column-" + g.id, x: p + 2, y: D, width: 240, height: d, ...o(f) }), i.push({ name: "lane-" + g.id, x: p + 8, y: D + 6, width: 228 - et, height: Lt, text: g.label, fill: l(f), fontSize: 16 }), i.push({ name: "caption-" + g.id, x: p + 8, y: D + 48, width: 228, height: 48 + w, text: Pt(t, g.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...a(f) }), t.cards.filter((m) => m.laneId === g.id).forEach((m, x) => i.push({ name: "card-" + m.id, x: p + 8, y: D + 148 + w + x * 88, width: 228, height: 76, text: It(t, m.id), fontSize: 15 }));
}), r = t.lanes.length * 244, c = D + d;
}
return i.push({ name: "gauge-forecast", x: 0, y: 0, width: Math.min(r, 520), height: 34, text: Jn(t), fill: "transparent", lineWidth: 0, fontSize: 17 }), i.push({ name: "handle-target", x: X(t, e, r) - 22, y: 27, width: 44, height: 44 }), { parts: i, width: r, height: c };
}
const Z = (t, e = {}) => e.gaugeScale ?? Math.max(t.forecast.target * 1.25, Mt(t)), X = (t, e, n) => 4 + (n - 8) * t.forecast.target / Z(t, e);
function wt(t) {
for (const e of [1e3, 5e3, 1e4, 5e4, 1e5, 5e5, 1e6, 5e6, 1e7]) if (e * 100 >= t) return e;
return 5e7;
}
function ye(t, e, { key: n }) {
if (e !== "handle-target" || n !== "ArrowLeft" && n !== "ArrowRight") return null;
const i = wt(Z(t));
return [{ kind: "set_target", amount: Math.max(i, t.forecast.target + (n === "ArrowLeft" ? -i : i)) }];
}
function It(t, e) {
const n = t.cards.find((i) => i.id === e);
return sn(n.amount === void 0 ? n.label + `
no amount yet` : n.label + `
` + A(n.amount, t.forecast.currency), n);
}
function we(t, e) {
const { width: n } = E(t, e.layout), i = t.forecast.target, s = Mt(t), l = Z(t, e.layout), o = Math.max(n - 8, (n - 8) * i * 1.1 / l), a = s >= i;
return [
{ t: "rect", x: 4, y: 42, w: o, h: 14, rx: 7, color: y.track },
{ t: "rect", x: 4, y: 42, w: (n - 8) * s / l, h: 14, rx: 7, color: a ? y.accept : y.bar },
{ t: "line", x1: X(t, e.layout, n), y1: 36, x2: X(t, e.layout, n), y2: 62, color: y.ink, width: 2 },
{ t: "rect", x: X(t, e.layout, n) - 4, y: 30, w: 8, h: 12, rx: 4, color: y.ink, role: "edge-target" },
{ t: "text", x: X(t, e.layout, n), y: 72, text: "Target " + A(i, t.forecast.currency), color: y.ink, size: 14, anchor: "middle" }
];
}
const ke = {
laneCues: !0,
places: (t, e) => E(t, e),
notes: (t, e, n, i) => St(E(t, e).parts, t, n, i),
editsBetween: Q,
layer: (t) => kt(t, we),
chooser(t, e, n, i = {}) {
const s = Yt(t, e).map((l) => Jt(t, e, l.id));
return s.length < 2 ? null : an(J(t, "card-" + e, n, (l) => Y(E(l, i).parts), (l, o) => l.closest(s, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(o, { gapIn: 40, gapOut: 56 })), t, e, E(t, i).parts, s);
},
refusalAt(t, e, n, i, s) {
const { parts: l } = E(t, s), o = t.cards.find((a) => a.id === e);
for (const a of t.lanes) {
if (a.id === o.laneId || !ot(l.find((c) => c.name === "column-" + a.id), i)) continue;
const r = In(t, e, a.id);
return r ? { laneId: a.id, reason: r, override: { edit: { kind: "move_card", card: { id: e }, lane: { id: a.id } } } } : null;
}
return null;
},
handleDrag(t, e, n, i) {
if (e !== "handle-target") return null;
const s = E(t, i), l = s.parts.find((h) => h.name === "handle-target"), o = Z(t, i), a = wt(o), r = o / (s.width - 8), c = { ...i, gaugeScale: o }, u = Hn(t, { field: "target" });
return (h) => {
const w = t.forecast.target + Math.round((h.x - n.x - l.x) * r / a) * a, d = Math.min(u.max, Math.max(a, w));
return { next: { ...t, forecast: { ...t.forecast, target: d } }, layout: c, ...d !== w && { clampedReason: d < w ? u.reasons.max : "A target is at least " + A(a, t.forecast.currency) + "." } };
};
},
keyEdit: ye,
label: (t, e) => e === "handle-target" ? "Target, " + A(t.forecast.target, t.forecast.currency) + ". Left and Right change it by " + A(wt(Z(t)), t.forecast.currency) + "." : null
}, L = 48, H = 960, at = 900, Me = { phone: 14, desktop: 32 }, hn = 18, j = (t, e = !1) => t.lanes.some((n) => vt(t, n.id) > 0) ? Me[e ? "phone" : "desktop"] : 0, Gt = (t, e) => t.cards.reduce((n, i) => n + (i.laneId === e ? 64 + (i.override ? hn : 0) : 0), 0);
function O(t, e = {}) {
const n = !!e.narrow, i = t.budget.total, s = e.gaugeScale ?? i, l = e.gaugeAnchor === "start" ? s - i : 0, o = [], a = [];
let r, c;
if (n) {
r = Math.max(300, e.width ?? 390);
let w = L + l / s * at;
t.lanes.forEach((d, g) => {
const f = Math.max(100 + j(t, !0) + Gt(t, d.id) + 64, d.allocation / s * at);
a.push({ laneId: d.id, start: w, size: f }), w += f;
}), c = w + 8;
} else {
let w = l / s * H;
for (const d of t.lanes)
a.push({ laneId: d.id, start: w, size: d.allocation / s * H }), w += d.allocation / s * H;
r = Math.max(H, w), c = L + 100 + j(t, !1) + Math.max(...t.lanes.map((d) => Gt(t, d.id))) + 64;
}
t.lanes.forEach((w, d) => {
const { start: g, size: f } = a[d], p = I[d % I.length], m = n ? { x: 2, y: g + 1, width: r - 4, height: f - 2 } : { x: g + 1, y: L, width: Math.max(4, f - 2), height: c - L }, x = { x: m.x + 5, y: m.y, width: Math.max(10, m.width - 10) }, M = vt(t, w.id) > 0;
o.push({ name: "column-" + w.id, ...m, ...M ? { fill: P.fill, line: P.line, lineWidth: 2 } : { fill: T(p, 0.6), line: T(p, 0.1) } });
const S = n ? x.width * 0.36 : x.width;
o.push({ name: "lane-" + w.id, x: x.x, y: x.y + 6, width: S, height: 32, text: w.label, fill: p, fontSize: 15 });
const k = j(t, n), v = Xn(t, w.id).replace(" · over budget", `
over budget`);
o.push({
name: "caption-" + w.id,
x: n ? x.x + S + 6 : x.x,
y: x.y + (n ? 6 : 40),
width: n ? x.width - S - 6 : x.width,
height: (n ? 50 : 40) + k,
text: n ? v.replace(" · ", `
`) : v,
fill: "transparent",
lineWidth: 0,
fontSize: n ? 15 : 12,
...M && { ink: P.ink }
});
let W = x.y + 100 + k;
for (const R of t.cards.filter(($) => $.laneId === w.id)) {
const $ = R.override ? hn : 0;
o.push({
name: "card-" + R.id,
x: x.x,
y: W,
width: x.width,
height: 56 + $,
text: sn(R.label + `
` + A(R.amount, t.budget.currency), R),
fontSize: 14
}), W += 64 + $;
}
if (d < t.lanes.length - 1) {
const R = g + f;
o.push(n ? { name: "handle-" + w.id, x: r - 96, y: R - 22, width: 88, height: 44 } : { name: "handle-" + w.id, x: R - 22, y: L - 6, width: 44, height: 48 });
}
});
const u = a[0], h = a.at(-1);
for (const [w, d] of [[dn, u.start], [un, h.start + h.size]])
o.push(n ? { name: w, x: r - 96, y: d - 22, width: 88, height: 44 } : { name: w, x: d - 22, y: L - 6, width: 44, height: 48 });
return { parts: o, width: r, height: c, segments: a, narrow: n, k: (n ? at : H) / s };
}
const dn = "handle-_first", un = "handle-_last", Kt = (t) => t === dn ? "start" : t === un ? "end" : null;
function ve(t, e) {
const n = O(t, e.layout);
t.budget.total;
const i = [{ t: "text", x: 4, y: 28, text: Qn(t), color: y.ink, size: 16, bold: !0, role: "header" }];
t.lanes.forEach((s, l) => {
const o = n.segments[l], a = s.allocation, r = Un(t, s.id);
if (n.narrow) {
const c = o.start + 50 + j(t, !0), u = 8, h = n.width - 16;
i.push({ t: "rect", x: u, y: c, w: h, h: 10, rx: 5, color: y.track }), i.push({ t: "rect", x: u, y: c, w: Math.min(h, h * r / a || 0), h: 10, rx: 5, color: r > a ? y.refuse : y.bar }), s.floor !== void 0 && i.push({ t: "line", x1: u + h * s.floor / a, y1: c - 4, x2: u + h * s.floor / a, y2: c + 14, color: y.ink, width: 2 });
} else {
const c = n.k, u = L + 86 + j(t, !1);
i.push({ t: "rect", x: o.start + 6, y: u, w: o.size - 12, h: 10, rx: 5, color: y.track }), i.push({ t: "rect", x: o.start + 6, y: u, w: Math.max(0, Math.min(o.size - 12, (o.size - 12) * r / a || 0)), h: 10, rx: 5, color: r > a ? y.refuse : y.bar }), s.floor !== void 0 && i.push({ t: "line", x1: o.start + s.floor * c, y1: u - 6, x2: o.start + s.floor * c, y2: u + 16, color: y.ink, width: 2 }), s.cap !== void 0 && o.start + s.cap * c <= n.width && i.push({ t: "line", x1: o.start + s.cap * c, y1: u - 6, x2: o.start + s.cap * c, y2: u + 16, color: y.refuse, width: 2, dash: "3 2" });
}
if (l < t.lanes.length - 1) {
const c = o.start + o.size;
i.push(n.narrow ? { t: "line", x1: 2, y1: c, x2: n.width - 2, y2: c, color: y.ink, width: 2 } : { t: "line", x1: c, y1: L, x2: c, y2: n.height, color: y.ink, width: 2 }), i.push(n.narrow ? { t: "rect", x: n.width - 68, y: c - 4, w: 32, h: 8, rx: 4, color: y.ink } : { t: "rect", x: c - 4, y: L + 2, w: 8, h: 30, rx: 4, color: y.ink });
}
});
for (const s of [n.segments[0], n.segments.at(-1)]) {
const l = s === n.segments[0] ? s.start : s.start + s.size;
i.push(n.narrow ? { t: "rect", x: n.width - 68, y: l - 4, w: 32, h: 8, rx: 4, color: y.ink, opacity: 0.7, role: "edge-" + (s === n.segments[0] ? "first" : "last") } : { t: "rect", x: l - 4, y: L + 2, w: 8, h: 30, rx: 4, color: y.ink, opacity: 0.7, role: "edge-" + (s === n.segments[0] ? "first" : "last") });
}
if (e.clamp) {
const s = n.parts.find((l) => l.name === e.clamp.name);
s && i.push({
t: "text",
x: n.narrow ? 8 : Math.min(Math.max(s.x + 22, 120), n.width - 120),
y: n.narrow ? s.y + 8 : L - 12,
text: e.clamp.text,
color: y.refuse,
size: 13,
bold: !0,
anchor: n.narrow ? "start" : "middle",
role: "clamp"
});
}
return i;
}
const fn = (t, e) => Math.round(t / e) * e, Se = {
laneCues: !0,
notes: (t, e, n, i) => St(O(t, e).parts, t, n, i),
editsBetween: Q,
label: on,
places(t, e) {
const { parts: n, width: i, height: s } = O(t, e);
return { parts: n, width: i, height: s };
},
layer: (t) => kt(t, ve),
chooser(t, e, n, i = {}) {
const s = Yt(t, e).map((l) => Jt(t, e, l.id));
return s.length < 2 ? null : an(J(t, "card-" + e, n, (l) => Y(O(l, i).parts), (l, o) => l.closest(s).withFloating({ ghost: { opacity: 0.3 } }).whenFar(o)), t, e, O(t, i).parts, s);
},
refusalAt(t, e, n, i, s) {
const { parts: l } = O(t, s), o = t.cards.find((a) => a.id === e);
for (const a of t.lanes) {
if (a.id === o.laneId || !ot(l.find((c) => c.name === "column-" + a.id), i)) continue;
const r = Kn(t, e, a.id);
return r ? { laneId: a.id, reason: r, override: { edit: { kind: "move_card", card: { id: e }, lane: { id: a.id } } } } : null;
}
return null;
},
handleDrag(t, e, n, i) {
const s = Kt(e);
if (s) return Re(t, s, e, n, i);
const l = e.slice(7), o = t.lanes.findIndex((f) => f.id === l), a = t.lanes[o + 1];
if (o < 0 || !a) return null;
const r = Gn(t, { laneId: l }), c = t.budget.step, u = (f) => {
const p = Math.min(r.max, Math.max(r.min, fn(f, c)));
return Et(t, a.id, l, p);
}, h = O(t, i), w = h.narrow ? at / t.budget.total : H / t.budget.total, d = h.parts.find((f) => f.name === e), g = J(t, e, n, (f) => Y(O(f, i).parts), (f) => f.varyFunc([0], ([p]) => Et(t, a.id, l, p), { constraint: (p) => [
...yn([r.min, p.lanes[o].allocation - t.lanes[o].allocation, r.max])
] }));
return (f) => {
const m = (h.narrow ? f.y - n.y - d.y : f.x - n.x - d.x) / w, x = g?.(f), M = x ? x.lanes[o].allocation - t.lanes[o].allocation : m, S = { next: u(M) };
return m > r.max + c / 2 ? { ...S, clampedReason: r.reasons.max } : m < r.min - c / 2 ? { ...S, clampedReason: r.reasons.min } : S;
};
},
keyEdit(t, e, { key: n }) {
if (n !== "ArrowLeft" && n !== "ArrowRight" && n !== "ArrowUp" && n !== "ArrowDown") return null;
const i = Kt(e);
if (i) {
const u = i === "start" ? n === "ArrowLeft" || n === "ArrowUp" : n === "ArrowRight" || n === "ArrowDown";
return [{ kind: "set_budget_total", amount: t.budget.total + (u ? 1 : -1) * t.budget.step, edge: i }];
}
const s = /^handle-(.+)$/.exec(e)?.[1], l = t.lanes.findIndex((u) => u.id === s), o = t.lanes[l + 1];
if (l < 0 || !o) return null;
const a = n === "ArrowRight" || n === "ArrowDown", r = t.budget.step;
return [a ? { kind: "shift_budget", from: { id: o.id }, to: { id: s }, amount: r } : { kind: "shift_budget", from: { id: s }, to: { id: o.id }, amount: r }];
}
};
function Re(t, e, n, i, s) {
const l = O(t, s), o = l.parts.find((h) => h.name === n);
if (!o) return null;
const a = t.budget.total, r = t.budget.step, c = { ...s, gaugeScale: a, ...e === "start" && { gaugeAnchor: "start" } }, u = Vn(t);
return (h) => {
const w = (l.narrow ? h.y - i.y - o.y : h.x - i.x - o.x) / l.k, d = a + fn(e === "end" ? w : -w, r), g = mt(t, d, e);
if (typeof g != "string") return { next: g, layout: c };
const f = mt(t, Math.min(u.max, Math.max(u.min, d)), e);
return { next: typeof f == "string" ? t : f, layout: c, clampedReason: g, refusal: g };
};
}
const gn = { "launch-plan": xt, "hiring-plan": xt, pipeline: ke, budget: Se };
function Te(t, e) {
gn[t] = e;
}
function Ce(t) {
const e = gn[t];
if (!e && t === "nest") throw new Error("The nested board's kit has not loaded: import slateboxjs/boards/nest first.");
if (!e && t === "grid") throw new Error("The grid sheet's kit has not loaded: import slateboxjs/boards/grid first.");
if (!e && t === "axis") throw new Error("The axis board's kit has not loaded: import slateboxjs/boards/axis first.");
if (!e) throw new Error(`No board kit for "${t}". Only a launch plan, a hiring plan, a pipeline, a budget, a nested board, a grid sheet and an axis board have one.`);
return e;
}
function Pe(t) {
return t < 600 ? { narrow: !0, width: Math.max(300, Math.round(t - 32)) } : {};
}
export {
ka as GRID_MAX_STAMPS,
Ma as GRID_MAX_TILES,
va as GRID_TRAY,
Sa as MIN_CELL,
Ra as PX_PER_INCH,
De as amountLimits,
Ne as amountOf,
Bi as amountRules,
hs as axisAnswered,
ds as axisAreas,
us as axisFamily,
fs as axisHistogram,
gs as axisLimits,
ps as axisLocked,
ms as axisPlace,
xs as axisResponse,
ys as axisRuleKindIds,
ws as axisRuleSentence,
ks as axisRules,
Ms as axisSamples,
vs as axisSetRange,
Ss as axisSnap,
Rs as axisStep,
$s as axisText,
Ws as axisTicks,
_s as axisValueOfX,
Ls as axisX,
He as bandOf,
Di as behaviourEditsBetween,
$a as bingoSample,
Pe as boardLayoutFor,
Ni as bordaOrder,
Bn as brokenWaits,
Xn as budgetCaption,
Un as budgetCommitted,
Qn as budgetHeader,
Se as budgetKit,
O as budgetLayout,
Gn as budgetLimits,
vt as budgetOver,
Kn as budgetRefusal,
Hi as budgetRules,
Ii as budgetShiftLimits,
Gi as budgetShiftRefusal,
Vn as budgetTotalBounds,
Ki as budgetTotalFixed,
As as buildAxisComponent,
Vi as buildLearnComponent,
Ds as byOrder,
Cn as cascadeStops,
Wa as cellAt,
_a as cellBox,
La as cellSize,
Aa as cellSizeProblem,
Os as checkAxis,
Oa as checkGrid,
Ks as checkNest,
Vs as checkNestMove,
Fn as checkTime,
qt as clockOf,
Ts as closenessInk,
kt as createBoardLayer,
Ie as currencyOf,
ut as dateName,
Ge as dayFromWords,
$n as dayMap,
_ as dayWords,
Ke as days,
Ta as defaultSpan,
Ve as downstreamTasks,
An as dragTaskEdge,
Xe as earliestLaunch,
Ue as edgeValues,
Cs as estimateLine,
Ps as estimateSample,
Xs as extend,
je as extendWorkshopEdits,
Ca as fits,
Pa as flashcardSample,
Ea as freeCells,
Ye as goLiveSample,
Fa as gridCaption,
za as gridCardText,
Ba as gridFamily,
Da as gridFromNote,
Na as gridNeeds,
Ha as gridNoteText,
Ia as gridOverridable,
Ga as gridPages,
Ka as gridPrintProblems,
Va as gridRuleSentence,
Xa as gridRules,
Ua as gridSamples,
ja as gridSheet,
Ya as gridTileTypes,
on as handleLabel,
J as headlessDrag,
Je as hireLagFor,
tn as hireStarts,
Qe as hiringPlanRules,
Ze as hiringPlanSample,
zn as holdOthers,
Ja as inBounds,
ot as inside,
Ns as isOrderKey,
fr as isOrgChart,
N as isoAt,
qe as isoTime,
Ce as kitFor,
be as landPlanNote,
ti as launchDayOn,
nn as launchFinish,
Ot as launchHard,
ni as launchIndex,
F as launchLayout,
Zt as launchLinkRefusal,
rn as launchLinkTargets,
_n as launchOverrun,
ei as launchPlanCaption,
xt as launchPlanKit,
Wn as launchPlanLimits,
ii as launchPlanRefusal,
ai as launchPlanRules,
si as launchPlanSample,
ri as launchTaskText,
oi as launchTooEarly,
y as layerInk,
Xi as learnComponentKinds,
Pn as legalRuns,
U as lineWord,
Ft as m,
A as money,
Qt as moneyExact,
li as monthNames,
Tt as moveLaunch,
On as movePlanStart,
Us as nestAlias,
js as nestAreas,
gr as nestAxes,
Ys as nestCardText,
Js as nestDepth,
Qs as nestDrags,
Zs as nestEmptyDrop,
qs as nestFamily,
bs as nestKids,
tr as nestLegal,
nr as nestMeasure,
er as nestMeasureWords,
ir as nestPlace,
pr as nestQuadrants,
ar as nestRoots,
sr as nestRules,
mr as nestScores,
rr as nestSentence,
or as nestSubtree,
ci as nextCardId,
hi as nextMonday,
di as noteNumbers,
P as o,
Qa as occupancy,
pt as offsetOf,
Hs as orderBetween,
Is as orderKeys,
ui as ownField,
Za as pageName,
qa as pageSize,
St as partNotes,
Y as partsGeometry,
Ln as pastTheLine,
Ui as pipelineBoard,
Pt as pipelineCaption,
ji as pipelineDelight,
Mt as pipelineForecast,
Jn as pipelineGauge,
ke as pipelineKit,
E as pipelineLayout,
Hn as pipelineLimits,
Yi as pipelineOutline,
In as pipelineRefusal,
Ji as pipelineResponse,
Qi as pipelineRules,
Zi as pipelineRun,
ft as pipelineStageOver,
qi as planBudgetMove,
fi as planDrags,
gi as planEdit,
pi as planFixed,
mi as planLaunchPlanMove,
xi as planPastRule,
bi as planPipelineMove,
yi as planProblem,
wi as planProblems,
ta as planSamples,
ki as planStartBy,
Tn as planWeeksProblem,
Mi as planWords,
vi as presetRules,
ba as printSize,
xr as quadrantOf,
na as rankBoard,
ea as rankCompare,
ia as rankDelight,
aa as rankOutline,
sa as rankResponse,
ra as rankTally,
Si as readClock,
Ri as readNoteNumbers,
ts as readingOrder,
ns as reflow,
Te as registerBoardKit,
lr as registerNestPlus,
$i as renamedNumbers,
ze as renderLayerShapes,
oa as restoreWorkshop,
cr as roleOf,
Wi as runwayCap,
_i as runwayHeader,
Dn as runwayMonths,
Nn as runwayWords,
la as sampleBudget,
Li as sampleLaunchPlan,
ca as samplePipeline,
C as scheduleLaunch,
yr as scoreBoard,
wr as scoresIn,
Et as shiftBudget,
B as shortDate,
q as snapStep,
es as spanOf,
Es as spectrumSample,
En as startHandle,
st as startHandleCard,
hr as tidyKeys,
is as tileName,
as as tileTypeOf,
ss as tileWords,
Ai as timeFamily,
Oi as timeProblems,
Ti as timeRuleKindIds,
Ci as timeSentence,
Fs as timelineSample,
T as tint,
ha as treeBoard,
da as treeDelight,
ua as treeKeptSubtree,
fa as treeOutline,
ga as treeResponse,
pa as treeTruthSpoken,
ma as truthFromKey,
bt as tryTask,
rs as usedCells,
zs as validateAxis,
xa as validateBudget,
os as validateGrid,
Pi as validateHiringPlan,
Ei as validateLaunchPlan,
dr as validateNest,
ya as validatePipeline,
sn as w,
At as waitsRefusal,
Ct as weekdayAt,
Fi as weekendAt,
mt as withBudgetTotal,
en as withLink,
Rn as withPlanStart,
G as withTaskValue,
ls as worksheetSample,
Q as workshopEditsBetween
};
