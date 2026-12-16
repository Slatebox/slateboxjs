import { Vec2 as $t, getElementPositionCheap as gn, translate as xn, dragSpecToBehavior as pn, param as Kt, moreThan as Vt, lessThan as Xt, inOrder as mn } from "./dragology.mjs";
import { workshopOverrideLine as Ut, appearanceEditsBetween as yn, appearanceLook as wn, lessonLook as kn, roundedBox as Wt, PLAIN_CARD_FILL as Mn, DEFAULT_CARD_LOOK as F, cardEdge as ht, f as vn, createBoardLayer as wt, H as nt, laneColors as I, layerInk as w, workshopDestinations as jt, workshopCandidate as Yt, L as _t } from "./workshop-model.mjs";
import { renderLayerShapes as Ce } from "./workshop-model.mjs";
import { startHandleCard as at, dayWords as _, scheduleLaunch as z, e as Jt, m as A, dateName as dt, lineWord as U, withPlanStart as Sn, offsetOf as gt, launchLinkRefusal as Qt, snapStep as q, dayMap as Rn, clockOf as Zt, waitsRefusal as Lt, tryTask as qt, launchPlanLimits as $n, launchOverrun as Wn, withTaskValue as G, hireStarts as bt, isoAt as N, launchHard as At, pastTheLine as _n, dragTaskEdge as Ln, moveLaunch as Ot, movePlanStart as An, planWeeksProblem as On, cascadeStops as Tn, legalRuns as zn, startHandle as Cn, checkTime as Pn, holdOthers as En, weekdayAt as Tt, shortDate as B, brokenWaits as Fn, runwayMonths as Bn, runwayWords as Dn, launchFinish as tn, withLink as nn } from "./workshop-plans.mjs";
import { a as Ee, d as Fe, bandOf as Be, c as De, dayFromWords as Ne, f as He, downstreamTasks as Ie, earliestLaunch as Ge, edgeValues as Ke, extendWorkshopEdits as Ve, goLiveSample as Xe, hireLagFor as Ue, hiringPlanRules as je, hiringPlanSample as Ye, isoTime as Je, landPlanNote as Qe, launchDayOn as Ze, launchIndex as qe, launchPlanCaption as be, launchPlanRefusal as ti, launchPlanRules as ni, launchPlanSample as ei, launchTaskText as ii, launchTooEarly as ai, monthNames as si, n as ri, nextMonday as oi, b as li, o as ci, planDrags as hi, planEdit as di, planFixed as ui, planLaunchPlanMove as fi, planPastRule as gi, planProblem as xi, planProblems as pi, planStartBy as mi, planWords as yi, presetRules as wi, readClock as ki, g as Mi, r as vi, runwayCap as Si, runwayHeader as Ri, sampleLaunchPlan as $i, timeFamily as Wi, timeProblems as _i, timeRuleKindIds as Li, timeSentence as Ai, validateHiringPlan as Oi, validateLaunchPlan as Ti, weekendAt as zi } from "./workshop-plans.mjs";
import b from "react";
import { withBudgetTotal as xt, pipelineForecast as kt, budgetOver as Mt, pipelineLimits as Nn, pipelineRefusal as Hn, pipelineCaption as zt, pipelineStageOver as ut, budgetLimits as In, budgetRefusal as Gn, budgetTotalBounds as Kn, budgetCaption as Vn, shiftBudget as Ct, budgetCommitted as Xn } from "./workshop-rules.mjs";
import { amountRules as Pi, behaviourEditsBetween as Ei, bordaOrder as Fi, budgetRules as Bi, budgetShiftLimits as Di, budgetShiftRefusal as Ni, budgetTotalFixed as Hi, buildLearnComponent as Ii, learnComponentKinds as Gi, pipelineBoard as Ki, pipelineDelight as Vi, pipelineOutline as Xi, pipelineResponse as Ui, pipelineRules as ji, pipelineRun as Yi, planBudgetMove as Ji, planPipelineMove as Qi, planSamples as Zi, rankBoard as qi, rankCompare as bi, rankDelight as ta, rankOutline as na, rankResponse as ea, rankTally as ia, restoreWorkshop as aa, sampleBudget as sa, samplePipeline as ra, treeBoard as oa, treeDelight as la, treeKeptSubtree as ca, treeOutline as ha, treeResponse as da, treeTruthSpoken as ua, truthFromKey as fa, validateBudget as ga, validatePipeline as xa } from "./workshop-rules.mjs";
import { GRID_MAX_STAMPS as ma, GRID_MAX_TILES as ya, GRID_TRAY as wa, MIN_CELL as ka, PX_PER_INCH as Ma, bingoSample as va, cellAt as Sa, cellBox as Ra, cellSize as $a, cellSizeProblem as Wa, checkGrid as _a, defaultSpan as La, fits as Aa, flashcardSample as Oa, freeCells as Ta, gridCaption as za, gridCardText as Ca, gridFamily as Pa, gridFromNote as Ea, gridNeeds as Fa, gridNoteText as Ba, gridOverridable as Da, gridPages as Na, gridPrintProblems as Ha, gridRuleSentence as Ia, gridRules as Ga, gridSamples as Ka, gridSheet as Va, gridTileTypes as Xa, inBounds as Ua, occupancy as ja, pageName as Ya, pageSize as Ja, printSize as Qa, readingOrder as Za, reflow as qa, spanOf as ba, tileName as ts, tileTypeOf as ns, tileWords as es, usedCells as is, validateGrid as as, worksheetSample as ss } from "./workshop-grid.mjs";
import { axisAnswered as os, axisAreas as ls, axisFamily as cs, axisHistogram as hs, axisLimits as ds, axisLocked as us, axisPlace as fs, axisResponse as gs, axisRuleKindIds as xs, axisRuleSentence as ps, axisRules as ms, axisSamples as ys, axisSetRange as ws, axisSnap as ks, axisStep as Ms, axisText as vs, axisTicks as Ss, axisValueOfX as Rs, axisX as $s, buildAxisComponent as Ws, checkAxis as _s, closenessInk as Ls, estimateLine as As, estimateSample as Os, spectrumSample as Ts, timelineSample as zs, validateAxis as Cs } from "./workshop-axis.mjs";
import { b as Es, i as Fs, a as Bs, o as Ds } from "./order-hqAVKycC.mjs";
import { checkNest as Hs, checkNestMove as Is, extend as Gs, nestAlias as Ks, nestAreas as Vs, nestCardText as Xs, nestDepth as Us, nestDrags as js, nestEmptyDrop as Ys, nestFamily as Js, nestKids as Qs, nestLegal as Zs, nestMeasure as qs, nestMeasureWords as bs, nestPlace as tr, nestRoots as nr, nestRules as er, nestSentence as ir, nestSubtree as ar, registerNestPlus as sr, roleOf as rr, tidyKeys as or, validateNest as lr } from "./workshop-nest.mjs";
import { isOrgChart as hr, nestAxes as dr, nestQuadrants as ur, nestScores as fr, quadrantOf as gr, scoreBoard as xr, scoresIn as pr } from "./workshop-nest-plus.mjs";
function Y(t, e = []) {
const n = t.filter((a) => a.name.startsWith("card-") || a.name.startsWith("handle-"));
return b.createElement(
"g",
null,
...n.map((a) => /* @__PURE__ */ b.createElement("g", { id: a.name, transform: xn(a.x, a.y) }, /* @__PURE__ */ b.createElement("rect", { width: a.width, height: a.height }))),
...t.filter((a) => e.includes(a.name)).map((a) => /* @__PURE__ */ b.createElement("rect", { id: "target-" + a.name.slice(5), x: a.x, y: a.y, width: a.width, height: a.height }))
);
}
function J(t, e, n, a, s) {
let c;
const i = {
draggable: (h) => (c ?? (c = h.d), a(h.state)),
draggedPath: e + "/",
draggedId: e,
anchorPos: $t(n.x, n.y),
startState: t,
debug: { varyVisualizer: !1 }
};
if (!gn(i, t) || !c) return null;
const l = pn(s(c, t), i);
return (h) => l({ pointer: $t(h.x, h.y) }).dropState;
}
const rt = (t, e, n = 0) => !!t && e.x >= t.x - n && e.x <= t.x + t.width + n && e.y >= t.y - n && e.y <= t.y + t.height + n;
function en(t, e, n, a, s) {
if (!t) return null;
const c = e.cards.find((o) => o.id === n).laneId;
return (o) => {
const i = t(o);
if (i !== e && JSON.stringify(i) !== JSON.stringify(e)) return i;
const l = a.find((h) => h.name.startsWith("column-") && h.name !== "column-" + c && rt(h, o));
return l && s.find((h) => h.cards.find((r) => r.id === n).laneId === l.name.slice(7)) || i;
};
}
function an(t, e) {
const n = Ut(e);
return n ? t + `
` + n : t;
}
const C = { fill: "#fde3d7", line: "#c2410c", ink: "#9a3412" };
function T(t, e) {
const n = (a) => Math.round(parseInt(t.slice(a, a + 2), 16) * (1 - e) + 255 * e).toString(16).padStart(2, "0");
return "#" + n(1) + n(3) + n(5);
}
function Q(t, e) {
if (t.clock && e.clock && t.clock.origin !== e.clock.origin) {
const i = Sn(t, gt(t.clock.origin, e.clock.origin));
return [{ kind: "set_plan_start", start: e.clock.origin }, ...Q(i, e)];
}
if (t.budget && e.budget && t.budget.total !== e.budget.total) {
const i = (r) => JSON.stringify(r.lanes.map((y) => y.allocation)), l = ["end", "start"].map((r) => ({ edge: r, made: xt(t, e.budget.total, r) })).filter((r) => typeof r.made != "string"), h = l.find((r) => i(r.made) === i(e)) ?? l[0];
if (h) return [{ kind: "set_budget_total", amount: e.budget.total, ...h.edge === "start" && { edge: "start" } }, ...Q(h.made, e)];
}
const n = [];
t.hiring && e.hiring && t.hiring.weeks !== e.hiring.weeks && n.push({ kind: "set_plan_weeks", weeks: e.hiring.weeks });
const a = new Map(t.cards.map((i) => [i.id, i]));
for (const i of e.cards) {
const l = a.get(i.id), h = { id: i.id };
if (!l) {
n.push({
kind: "add_card",
lane: { id: i.laneId },
label: i.label,
...i.duration !== void 0 && { duration: i.duration },
...i.lag && { lag: i.lag },
...i.dependsOn && { waitsOn: i.dependsOn.map((y) => ({ id: y })) },
...i.amount !== void 0 && { amount: i.amount }
});
continue;
}
l.label !== i.label && n.push({ kind: "rename_card", card: h, label: i.label });
const r = n.length;
for (const y of l.dependsOn ?? []) i.dependsOn?.includes(y) || n.push({ kind: "unlink_tasks", card: h, waitsOn: { id: y } });
for (const y of i.dependsOn ?? []) l.dependsOn?.includes(y) || n.push({ kind: "link_tasks", card: h, waitsOn: { id: y } });
l.laneId !== i.laneId && n.push({ kind: "move_card", card: h, lane: { id: i.laneId } }), (n.length > r && i.duration !== void 0 && n.slice(r).some((y) => y.kind !== "move_card") || l.duration !== i.duration || (l.lag ?? 0) !== (i.lag ?? 0)) && n.push({ kind: "set_task", card: h, duration: i.duration, lag: i.lag ?? 0 }), i.amount !== void 0 && l.amount !== i.amount && n.push({ kind: "set_amount", card: h, amount: i.amount });
}
for (const i of t.cards) e.cards.some((l) => l.id === i.id) || n.push({ kind: "remove_card", card: { id: i.id } });
e.launch && t.launch?.day !== e.launch.day && n.push({ kind: "set_launch_day", day: e.launch.day }), e.hiring?.funding && t.hiring?.funding?.day !== e.hiring.funding.day && n.push({ kind: "set_funding", day: e.hiring.funding.day }), e.forecast && t.forecast?.target !== e.forecast.target && n.push({ kind: "set_target", amount: e.forecast.target });
const s = e.lanes.map((i) => ({ id: i.id, by: (i.allocation ?? 0) - (t.lanes.find((l) => l.id === i.id)?.allocation ?? 0) })), c = s.filter((i) => i.by < 0), o = s.filter((i) => i.by > 0);
for (const i of o)
for (const l of c) {
const h = Math.min(i.by, -l.by);
h <= 0 || (n.push({ kind: "shift_budget", from: { id: l.id }, to: { id: i.id }, amount: h }), i.by -= h, l.by += h);
}
for (const i of e.lanes) {
const l = t.lanes.find((h) => h.id === i.id);
l && l.label !== i.label && n.push({ kind: "rename_lane", lane: { id: i.id }, label: i.label }), l && l.capacity !== i.capacity && n.push({ kind: "set_lane_capacity", lane: { id: i.id }, capacity: i.capacity ?? null });
}
return t.title !== e.title && n.push({ kind: "rename_workshop", title: e.title }), n.push(...yn(t, e)), n;
}
function Un(t) {
const e = t.forecast?.currency;
return `Forecast ${A(kt(t), e)} of ${A(t.forecast?.target ?? 0, e)}`;
}
function jn(t) {
const e = t.lanes.filter((n) => Mt(t, n.id) > 0).length;
return `${Jt(t.budget?.total ?? 0, t.budget?.currency)} · ` + (e ? `${e} ${e === 1 ? "team" : "teams"} over budget` : "balanced");
}
function sn(t, e) {
return t.cards.filter((n) => Qt(t, e, n.id) === null).map((n) => n.id);
}
function Yn(t, e, n, a) {
for (let s = e; s > 11; s--) {
const c = Math.max(1, Math.floor(n / (s * 0.55)));
if (t.split(`
`).reduce((i, l) => i + Math.max(1, Math.ceil(l.length / c)), 0) * s * 1.3 <= a) return s;
}
return Math.min(e, 11);
}
function Pt(t, e) {
const n = Math.max(6, Math.min(12, Math.round(e * 0.12))), a = Math.min(Math.round(n * 1.1), t >> 2), s = e - n, c = t / 2, o = Math.max(0, Math.floor(Math.min(10, t / 6, s / 3, c - a)));
return `M ${o} 0 H ${t - o} Q ${t} 0 ${t} ${o} V ${s - o} Q ${t} ${s} ${t - o} ${s} H ${c + a} L ${c} ${e} L ${c - a} ${s} H ${o} Q 0 ${s} 0 ${s - o} V ${o} Q 0 0 ${o} 0 Z`;
}
function vt(t, e, n, a) {
const s = a.textColor ?? "#18302d", c = a.borderColor ?? "#667872", o = a.fontSize ?? 14;
return t.map((i) => {
const l = wn(e.appearance, i.name, i), h = a.lesson ? kn(e.appearance, i.name, { ...i, ...l }, i.text ?? "") : l, r = { ...i, ...h, height: h.height ?? i.height };
if (h !== l && r.name.startsWith("caption-") && h.lineWidth === 1.5) {
const m = Math.min(r.width, Math.ceil(String(r.text).length * (r.fontSize ?? o) * 0.6) + 32);
r.textXAlign === "right" && (r.x += r.width - m), Object.assign(r, { width: m, textXAlign: void 0, vectorPath: Wt(m, r.height, r.height / 2) });
}
const y = !!(a.lesson && a.headerFontFamily && r.name.startsWith("lane-"));
y && (r.textXAlign = "left");
const u = r.name.startsWith("handle-"), f = !a.plainCards && r.name.startsWith("card-") && i.line === void 0 && !r.image;
let g;
if (f) {
const m = a.card, S = r.fill && r.fill !== Mn ? r.fill : void 0, v = S ?? m?.backgroundColor ?? a.backgroundColor ?? F.backgroundColor, k = S ? ht(v) : m ? m.borderColor ?? ht(v) : a.borderColor ?? ht(v), M = m?.cornerRadius ?? a.cornerRadius ?? F.cornerRadius;
Object.assign(r, {
fill: v,
line: r.line ?? k ?? F.borderColor,
lineWidth: r.lineWidth ?? m?.borderWidth ?? a.borderWidth ?? F.borderWidth,
ink: r.ink ?? (S ? void 0 : m?.textColor) ?? a.textColor ?? F.textColor,
vectorPath: r.marker ? Pt(r.width, r.height) : r.vectorPath ?? (M > 0 ? Wt(r.width, r.height, M) : void 0)
}), g = m ? m.effect : F.effect;
}
const d = r.text ?? "", x = r.name.startsWith("lane-") ? vn(d, r.fontSize ?? o, r.width - 12, r.height - 6) : null, p = x?.text ?? d;
return { options: {
id: r.name,
text: p,
name: e.cards.find((m) => "card-" + m.id === r.name)?.label ?? d,
xPos: n.x + r.x,
yPos: n.y + r.y,
width: r.width,
height: r.height,
shapeHint: "rectangle",
vectorPath: r.marker ? Pt(r.width, r.height) : r.vectorPath ?? `M 0 0 H ${r.width} V ${r.height} H 0 Z`,
...r.image && { image: r.image, imageOrigWidth: r.imageOrigWidth ?? r.width, imageOrigHeight: r.imageOrigHeight ?? r.height },
...r.borderStyle && { borderStyle: r.borderStyle },
...r.textXAlign && { textXAlign: r.textXAlign },
...r.textYAlign && { textYAlign: r.textYAlign },
backgroundColor: u ? "transparent" : r.fill ?? a.backgroundColor ?? "#fffdf6",
foregroundColor: r.ink ?? s,
borderColor: r.line ?? c,
borderWidth: u ? 0 : r.lineWidth ?? 1,
...y ? { fontFamily: a.headerFontFamily } : f && a.card?.fontFamily || a.fontFamily ? { fontFamily: f && a.card?.fontFamily || a.fontFamily } : {},
...r.weight && { fontWeight: r.weight },
...g && { filters: { vect: g } },
...r.marker && { hitBox: !0 },
fontSize: x?.fontSize ?? Yn(p, r.fontSize ?? o, r.width - 12, r.height - 6)
}, relationships: { associations: [] } };
});
}
function rn(t, e) {
const n = e.slice(7), a = at(e), s = a !== null && t.cards.find((i) => i.id === a);
if (s) return `${s.label} start, ${_(t, z(t).get(s.id).from)}. Left and Right move it; the end stays.`;
if (t.budget && (n === "_first" || n === "_last")) {
const i = n === "_first" ? t.lanes[0] : t.lanes.at(-1);
return `Budget ${n === "_first" ? "start" : "end"}, total ${Jt(t.budget.total, t.budget.currency)}. ${n === "_first" ? "Left" : "Right"} grows it, ${n === "_first" ? "Right" : "Left"} shrinks it, by ${A(t.budget.step, t.budget.currency)}; ${i.label} gains or gives first.`;
}
if (n === "_first" && t.clock) return `First day, ${dt(t.clock.origin, 0)}. Left and Right move it; every task keeps its dates.`;
if (n === "_last" && t.hiring && t.clock) return `Last week, to ${dt(t.clock.origin, t.hiring.weeks * 7 - 1)} (${t.hiring.weeks} weeks). Left and Right move it a week.`;
if (n === "funding" && t.hiring?.funding && t.clock) return `Funding round, ${dt(t.clock.origin, t.hiring.funding.day)}. Left and Right move it a week.`;
if (n === "launch") return t.clock ? `${U(t).charAt(0).toUpperCase() + U(t).slice(1)}, ${_(t, t.launch.day)}. Left and Right move it.` : `Launch day, day ${t.launch?.day}. Left and Right move it.`;
const c = t.cards.find((i) => i.id === n);
if (c) return `${c.label} length, ${c.duration} days. Left and Right change it.`;
const o = t.lanes.findIndex((i) => i.id === n);
return o >= 0 && t.lanes[o + 1] ? `Divider between ${t.lanes[o].label} and ${t.lanes[o + 1].label}. Left and Right move money.` : null;
}
const on = "#c2410c", ot = "handle-_first", lt = "handle-_last", Jn = 32, Et = 44, st = 20, Qn = (t, e) => t ? 0 : Math.min(22, Math.max(4, Math.floor(e / 3)));
function E(t, e = {}) {
const n = !!e.narrow, a = t.kind === "hiring-plan", s = z(t), c = !a && At(t) && t.cards.some((k) => k.override), o = a ? t.hiring.weeks * 7 : At(t) ? Math.max(t.launch.day, c ? Math.max(...[...s.values()].map((k) => Math.ceil(k.to))) : 0) : Math.ceil(t.launch.day * 4 / 3), i = _n(t), l = [], h = /* @__PURE__ */ new Map(), r = n ? 8 : 168, y = n ? 88 : r + 40, u = n ? Math.max(300, e.width ?? 390) : Math.max(720, e.width ?? 1200), f = e.dayWidth ? Math.max(u, Math.ceil(y + o * e.dayWidth)) : u, g = e.maxWidth !== void 0 && f > e.maxWidth ? Math.max(u, Math.floor(e.maxWidth)) : f, d = e.dayWidth && g === f ? e.dayWidth : (g - y) / o, x = (k) => I[t.lanes.findIndex((M) => M.id === k) % I.length], p = (k, M) => {
const W = t.cards.find((V) => V.id === k), R = s.get(k), $ = { x: r + R.from * d, y: M, width: (R.to - R.from) * d, height: n ? Et : Jn };
h.set(k, $);
const K = i.has(k);
if (l.push({
name: "card-" + k,
...$,
text: n ? "" : a ? W.label : `${W.label} · ${W.duration}d`,
fill: K ? "#fde3d7" : n ? x(W.laneId) : a ? T(x(W.laneId), 0.45) : "#fffdf6",
line: K || R.critical && !a ? on : "#667872",
lineWidth: K || R.critical && !a ? 2.5 : 1,
fontSize: 13
}), !(a && n)) {
const V = Qn(n, $.width), ct = n ? 44 : 22, St = $.y + $.height / 2 - 22, Rt = n ? Math.max(-12, $.x - ct) : $.x - ct;
l.push({ name: Cn(k), x: Rt, y: St, width: Math.max(24, $.x + V - Rt), height: 44 }), l.push({ name: "handle-" + k, x: $.x + $.width - V, y: St, width: V + ct, height: 44 });
}
};
let m, S, v;
if (n) {
const k = (g - 16 - 8 * (t.lanes.length - 1)) / t.lanes.length;
t.lanes.forEach((M, W) => {
const R = 8 + W * (k + 8);
l.push({ name: "column-" + M.id, x: R, y: 30, width: k, height: 72, fill: T(x(M.id), 0.6), line: T(x(M.id), 0.1) }), l.push({ name: "lane-" + M.id, x: R + 4, y: 34, width: k - 8, height: 28, text: M.label, fill: x(M.id), fontSize: 14 }), l.push({ name: "caption-" + M.id, x: R + 4, y: 64, width: k - 8, height: 34, text: "", fill: "transparent", lineWidth: 0, fontSize: 11 });
}), v = 124, S = 130, m = 138;
for (const M of t.cards)
p(M.id, m + st), m += Et + st;
} else {
v = 48, S = 56, m = S;
for (const k of t.lanes) {
const M = t.cards.filter((R) => R.laneId === k.id), W = Math.max(92, M.length * 44 + 20);
l.push({ name: "column-" + k.id, x: 0, y: m, width: g, height: W, fill: T(x(k.id), 0.65), line: T(x(k.id), 0.1) }), l.push({ name: "lane-" + k.id, x: 8, y: m + 8, width: r - 24 - nt, height: 32, text: k.label, fill: x(k.id), fontSize: 15 }), l.push({ name: "caption-" + k.id, x: 8, y: m + 44, width: r - 24, height: 40, text: "", fill: "transparent", lineWidth: 0, fontSize: 13 }), M.forEach((R, $) => p(R.id, m + 10 + $ * 44)), m += W + 4;
}
}
return a ? t.hiring.funding && !n && l.push({ name: "handle-funding", x: r + t.hiring.funding.day * d - 22, y: 4, width: 44, height: 44 }) : l.push({ name: "handle-launch", x: r + t.launch.day * d - 22, y: n ? 104 : 4, width: 44, height: 44 }), t.clock && !(a && n) && l.push({ name: ot, x: r - 22, y: n ? 104 : 8, width: 44, height: 44 }), a && !n && l.push({ name: lt, x: r + o * d - 22, y: 8, width: 44, height: 44 }), { parts: l, width: g, height: m + 8, narrow: n, x0: r, dayW: d, gridTop: S, axisY: v, bars: h };
}
function Zn(t, e, n) {
for (const a of e.parts) a.name.startsWith("caption-") && (a.text = n(a.name.slice(8)));
return e;
}
function qn(t, e, n = !1) {
const a = t.x + t.width, s = Math.max(t.x + 4, a - 10), c = e.y + e.height / 2 > t.y + t.height / 2, o = c ? t.y + t.height : t.y, i = e.y + e.height / 2;
if (n) {
const l = e.x + Math.min(6, e.width / 2), h = c ? e.y : e.y + e.height, r = c ? h - st / 2 : h + st / 2;
return { d: `M ${s} ${o} V ${r} H ${l} V ${h}`, arrow: { x: l, y: h, angle: c ? 90 : -90, note: { x: e.x - 6, y: i - 14 } } };
}
return { d: `M ${s} ${o} V ${i} H ${e.x}`, arrow: { x: e.x, y: i, angle: 0 } };
}
const bn = (t, e = !1) => Math.ceil(t.length * 13 * (e ? 0.6 : 0.56));
function te(t, e) {
const n = E(t, e.layout), a = t.kind === "hiring-plan", s = z(t), c = Math.round((n.width - (n.narrow ? 88 : n.x0 + 40)) / n.dayW), o = Zt(t), i = [];
if (o?.workdays)
for (let u = 0; u < c; u++) Tt(o.origin, u) === 6 && i.push({ t: "rect", x: n.x0 + u * n.dayW, y: n.gridTop, w: 2 * n.dayW, h: n.height - 8 - n.gridTop, color: n.narrow ? w.canvasTrack : w.track, opacity: 0.7 });
for (const u of t.behaviour?.rules ?? []) if (o && u.on && u.kind === "blackout") {
const f = gt(o.origin, u.start), g = gt(o.origin, u.end) + 1, d = n.x0 + Math.max(0, f) * n.dayW, x = (Math.min(c, g) - Math.max(0, f)) * n.dayW;
if (x <= 0) continue;
i.push({ t: "rect", x: d, y: n.gridTop, w: x, h: n.height - 8 - n.gridTop, color: w.refuse, opacity: 0.12 });
for (let p = d; p < d + x; p += 10) i.push({ t: "line", x1: p, y1: n.gridTop, x2: Math.min(d + x, p + 10), y2: n.gridTop + 10, color: w.refuse, width: 0.6 });
i.push({ t: "text", x: d + 3, y: n.gridTop + 22, text: u.label + " · " + B(u.start) + "–" + B(u.end), color: w.refuse, size: 11, bold: !0 });
}
for (let u = 0; u <= c; u++) {
const f = n.x0 + u * n.dayW, g = o ? Tt(o.origin, u) === 1 : u % 7 === 0;
if (!g && n.dayW < 6) continue;
i.push({ t: "line", x1: f, y1: n.gridTop, x2: f, y2: n.height - 8, color: n.narrow ? g ? w.canvasWeek : w.canvasFaint : g ? w.week : w.faint, width: g ? 1 : 0.5 });
const d = a && o && N(o.origin, u).slice(8) <= "07" && g, x = o ? a ? d ? B(N(o.origin, u)).replace(/ \d+$/, "") : "" : B(N(o.origin, u)) : (n.narrow ? "W" : "Week ") + (u / 7 + 1);
g && x && (!o || a || n.dayW * 7 > 44) && i.push({ t: "text", x: f + 3, y: n.axisY, text: x, color: w.canvasInk, size: 12 });
}
const l = new Set(Fn(t).map((u) => u.from + ">" + u.to));
for (const u of t.cards) {
for (const x of u.dependsOn ?? []) {
const p = n.bars.get(x), m = n.bars.get(u.id);
if (!p || !m) continue;
const S = s.get(x).critical && s.get(u.id).critical, v = t.cards.find((M) => M.id === x).label, k = l.has(x + ">" + u.id);
i.push({
t: "path",
...qn(p, m, n.narrow),
color: k ? w.refuse : S ? on : w.ink,
width: k || S ? 2 : 1.5,
...k && { dash: "5 4", role: "broken-" + x + "-" + u.id },
unlink: { cardId: u.id, waitsOn: x, label: k ? `Remove the link: ${u.label} waits on ${v}, and starts before it ends` : `Remove the link: ${u.label} waits on ${v}` }
});
}
const f = Ut(u), g = s.get(u.id), d = n.bars.get(u.id);
if (a) {
const x = t.hiring.bands.find((S) => S.id === u.band), p = d.x + d.width, m = n.x0 + c * n.dayW;
m > p && i.push({ t: "rect", x: p, y: d.y + d.height / 2 - 3, w: m - p, h: 6, rx: 3, color: w.bar, opacity: 0.45 }), i.push({
t: "text",
x: n.narrow ? 8 : Math.min(p + 6, m - 120),
y: n.narrow ? d.y - 6 : d.y + d.height / 2 - 6,
text: (n.narrow ? u.label + " · " : "") + "starts " + B(N(o.origin, bt(t, u.id))) + (x ? " · " + A(x.monthly, t.hiring.currency) + "/mo" : "") + (f ? " · " + f : ""),
color: f ? C.ink : w.ink,
size: 12,
role: "start-" + u.id
});
continue;
}
if (n.narrow) {
const x = `${u.label} · ${u.duration}d` + (f ? " · moved anyway" : ""), p = bn(x, g.critical), m = d.x + 2 + p <= n.width - 8;
i.push({
t: "text",
x: m ? d.x + 2 : Math.max(8 + p, Math.min(n.width - 8, d.x + d.width)),
anchor: m ? "start" : "end",
y: d.y - 7,
text: x,
color: w.canvasInk,
size: 13,
bold: g.critical,
halo: w.halo,
role: "words-" + u.id
});
}
g.critical || i.push({ t: "text", x: d.x + d.width + (n.narrow ? 48 : 24), y: d.y + d.height / 2 + 4, text: "+" + g.slack + "d", color: n.narrow ? w.canvasInk : w.ink, size: 12, role: "slack-" + u.id }), f && !n.narrow && i.push({ t: "text", x: d.x + d.width + (g.critical ? 24 : 64), y: d.y + d.height / 2 + 4, text: f, color: C.ink, size: 12, halo: w.halo, role: "mark-" + u.id });
}
if (o && !(a && n.narrow) && i.push({ t: "rect", x: n.x0 - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: w.ink, opacity: 0.7, role: "edge-first" }), a && !n.narrow && i.push({ t: "rect", x: n.x0 + c * n.dayW - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: w.ink, opacity: 0.7, role: "edge-last" }), e.boardFocused && o) {
const u = n.height + 2;
i.push({ t: "text", x: n.x0, y: u, text: "Starts " + _(t, 0), color: w.accept, size: 11, bold: !0, anchor: "start", role: "span-start" });
const f = a ? "Ends " + _(t, t.hiring.weeks * 7 - 1) : U(t).charAt(0).toUpperCase() + U(t).slice(1) + " " + _(t, t.launch.day), g = n.x0 + (a ? c : t.launch.day) * n.dayW;
i.push({ t: "text", x: g, y: u, text: f, color: a ? w.ink : w.launch, size: 11, bold: !0, anchor: "end", role: "span-end" });
}
if (!(a && n.narrow)) for (const u of t.cards) {
if (!n.narrow && e.focus !== u.id) continue;
const f = n.bars.get(u.id), g = f.y + 6, d = f.height - 12, [x, p] = n.narrow ? [f.x - 10, f.x + f.width + 4] : [f.x + 3, f.x + f.width - 9], m = n.narrow ? 0.55 : 0.8;
i.push(
{ t: "rect", x, y: g, w: 6, h: d, rx: 3, color: w.ink, opacity: m, role: "grip-start-" + u.id },
{ t: "rect", x: p, y: g, w: 6, h: d, rx: 3, color: w.ink, opacity: m, role: "grip-end-" + u.id }
);
}
if (a) {
const u = Bn(t), f = t.behaviour?.rules.find((x) => x.on && x.kind === "deadline"), g = f && f.kind === "deadline" && u < f.floor;
i.push({
t: "text",
x: n.narrow ? 8 : n.x0,
y: n.narrow ? 18 : 20,
text: "Runway with these hires: " + Dn(u),
color: g || e.refused ? w.refuse : w.canvasInk,
size: 14,
bold: !0,
role: "header"
});
const d = t.hiring.funding;
if (d && d.day <= c) {
const x = n.x0 + d.day * n.dayW;
i.push({ t: "line", x1: x, y1: 26, x2: x, y2: n.height - 8, color: w.accept, width: 2, dash: "6 4" }), n.narrow || i.push({ t: "rect", x: x - 4, y: 26, w: 8, h: 18, rx: 4, color: w.accept }), i.push({ t: "text", x: Math.max(x + 8, n.narrow ? 8 : n.x0 + 330), y: n.narrow ? 40 : 20, text: "Round +" + A(d.amount, t.hiring.currency) + " · " + B(N(o.origin, d.day)), color: w.accept, size: 12, bold: !0 });
}
if (n.narrow && i.push({ t: "text", x: 8, y: 58, text: "Read-only here: say a change in the chat.", color: w.ink, size: 12 }), e.clamp) {
const x = n.parts.find((p) => p.name === e.clamp.name);
x && i.push(...Bt(n, i, e.clamp.text, x, e.view));
}
return i;
}
const h = n.x0 + t.launch.day * n.dayW;
i.push({ t: "line", x1: h, y1: n.narrow ? 112 : 26, x2: h, y2: n.height - 8, color: w.launch, width: 2, dash: "6 4" }), i.push({ t: "rect", x: h - 4, y: n.narrow ? 112 : 26, w: 8, h: 18, rx: 4, color: w.launch });
const r = tn(t), y = Math.max(0, ...[...s.values()].map((u) => u.to));
if (i.push({
t: "text",
x: n.narrow ? 8 : n.x0,
y: n.narrow ? 18 : 20,
text: o ? "Done " + _(t, Math.ceil(y) - 1) + " · " + U(t) + " " + _(t, t.launch.day) : `Done day ${r} · launch day ${t.launch.day}`,
color: e.refused ? w.refuse : w.canvasInk,
size: 14,
bold: !0,
role: "header"
}), e.clamp) {
const u = n.parts.find((f) => f.name === e.clamp.name);
u && i.push(...Bt(n, i, e.clamp.text, u, e.view));
}
return i;
}
const tt = 13, Ft = 16, ln = (t, e) => t * (e ? 0.64 : 0.6), ne = (t, e) => t.x + t.w <= e.x || e.x + e.w <= t.x || t.y + t.h <= e.y || e.y + e.h <= t.y;
function ee(t) {
const e = t.size ?? 13, n = t.text.length * ln(e, t.bold);
return { x: t.anchor === "end" ? t.x - n : t.anchor === "middle" ? t.x - n / 2 : t.x, y: t.y - e, w: n, h: e * 1.3 };
}
function ie(t, e) {
const n = [];
for (const a of t.split(/\s+/).filter(Boolean)) {
const s = n.at(-1);
s !== void 0 && s.length + 1 + a.length <= e ? n[n.length - 1] = s + " " + a : n.push(a);
}
return n;
}
let ft = null;
function Bt(t, e, n, a, s) {
const c = [...t.bars.values()].map((p) => ({ x: p.x - 4, y: p.y - 3, w: p.width + 8, h: p.height + 6 }));
for (const p of e)
p.t === "text" ? c.push(ee(p)) : p.t === "rect" && c.push({ x: p.x - 2, y: p.y - 2, w: p.w + 4, h: p.h + 4 });
let o = t.narrow ? 6 : t.x0 + 2, i = t.width - 4, l = t.gridTop + 2, h = t.height - 6;
s && Math.min(i, s.x + s.width - 8) - Math.max(o, s.x + 8) >= 160 && (o = Math.max(o, s.x + 8), i = Math.min(i, s.x + s.width - 8), Math.min(h, s.y + s.height - 8) - Math.max(l, s.y + 8) >= 40 && (l = Math.max(l, s.y + 8), h = Math.min(h, s.y + s.height - 8)));
const r = { x: a.x + a.width / 2, y: a.y + a.height / 2 }, y = JSON.stringify([n, r, o, i, l, h, c.map((p) => [p.x, p.y, p.w, p.h].map(Math.round))]);
if (ft?.key === y) return ft.shapes;
const u = ln(tt, !0), f = Math.floor((i - o) / u), g = /* @__PURE__ */ new Map();
for (const p of [1, 0.75, 0.6, 0.5, 0.42, 0.36]) {
const m = ie(n, Math.max(8, Math.floor(f * p)));
m.length <= 4 && g.set(m.join(`
`), m);
}
let d = null;
for (const p of g.values()) {
const m = Math.max(...p.map((v) => v.length)) * u, S = p.length * Ft + 2;
if (!(m > i - o))
for (let v = l; v + S <= h; v += 3)
for (let k = o; k + m <= i; k += 6) {
const M = { x: k, y: v, w: m, h: S }, W = Math.max(M.x - r.x, 0, r.x - (M.x + M.w)), R = Math.max(M.y - r.y, 0, r.y - (M.y + M.h)), $ = Math.hypot(W, R) + (p.length - 1) * 24;
d && $ >= d.score || c.every((K) => ne(M, K)) && (d = { box: M, lines: p, score: $ });
}
}
const x = d ? [{ t: "text", x: d.box.x, y: d.box.y + tt - 1, text: n, lines: d.lines, lineHeight: Ft, color: w.refuse, size: tt, bold: !0, role: "clamp" }] : [{
t: "text",
x: Math.min(a.x + 40, t.width - 4),
y: a.y + 14,
text: n,
color: w.refuse,
size: tt,
anchor: a.x + 40 > t.width - 160 ? "end" : "start",
bold: !0,
role: "clamp"
}];
return ft = { key: y, shapes: x }, x;
}
const et = (t, e = 1, n) => {
const a = (c, o) => Math.round(c / o) * o, s = { ...t, cards: t.cards.map((c) => {
const o = c.id === n ? e : 1, i = { ...c, duration: Math.max(o, a(c.duration, o)), lag: Math.max(0, a(c.lag ?? 0, o)) };
return i.lag || delete i.lag, i;
}) };
return t.launch && (s.launch = { ...t.launch, day: Math.round(t.launch.day) }), t.hiring?.funding && (s.hiring = { ...t.hiring, funding: { ...t.hiring.funding, day: Math.round(t.hiring.funding.day) } }), s;
}, Dt = (t) => !!t.behaviour || t.kind === "hiring-plan";
function ae(t, e, n) {
if (n !== "l" && n !== "L") return null;
const a = /^card-(.+)$/.exec(e), s = a && t.cards.find((i) => i.id === a[1]);
if (!s) return null;
const c = (i) => t.cards.find((l) => l.id === i)?.label ?? i, o = [
...sn(t, s.id).map((i) => ({
said: `${s.label} waits on ${c(i)}`,
edits: [{ kind: "link_tasks", card: { id: s.id }, waitsOn: { id: i } }]
})),
...(s.dependsOn ?? []).map((i) => ({
said: `${s.label} stops waiting on ${c(i)}`,
edits: [{ kind: "unlink_tasks", card: { id: s.id }, waitsOn: { id: i } }]
}))
];
return o.length ? o : `${s.label} has no task it can wait on.`;
}
function se(t, e, { key: n, shiftKey: a }) {
if (n !== "ArrowLeft" && n !== "ArrowRight") return null;
const s = (n === "ArrowLeft" ? -1 : 1) * q(t);
if (e === "handle-launch") return [{ kind: "set_launch_day", day: t.launch.day + Math.sign(s) }];
if (e === "handle-funding") return [{ kind: "set_funding", day: t.hiring.funding.day + Math.sign(s) * 7 }];
if (e === ot && t.clock) return [{ kind: "set_plan_start", start: N(t.clock.origin, Math.sign(s) * (t.kind === "hiring-plan" || Math.abs(s) > 1 ? 7 : 1)) }];
if (e === lt && t.hiring) return [{ kind: "set_plan_weeks", weeks: t.hiring.weeks + Math.sign(s) }];
const c = at(e), o = c !== null && t.cards.find((h) => h.id === c);
if (o) return [{ kind: "set_task", card: { id: o.id }, duration: o.duration - s, lag: (o.lag ?? 0) + s }];
const i = /^(card|handle)-(.+)$/.exec(e), l = i && t.cards.find((h) => h.id === i[2]);
return l ? a || i[1] === "handle" ? [{ kind: "set_task", card: { id: l.id }, duration: l.duration + s }] : [{ kind: "set_task", card: { id: l.id }, lag: (l.lag ?? 0) + s }] : null;
}
const pt = {
laneCues: !1,
notes(t, e, n, a) {
return vt(pt.places(t, e).parts, t, n, a);
},
editsBetween: Q,
label: rn,
places(t, e) {
const n = Zn(t, E(t, e), (a) => {
const s = t.cards.filter((o) => o.laneId === a), c = z(t);
return t.kind === "hiring-plan" ? s.length + (s.length === 1 ? " hire" : " hires") : `${s.length} ${s.length === 1 ? "task" : "tasks"} · ${s.filter((o) => c.get(o.id).critical).length} on the critical path`;
});
return { parts: n.parts, width: n.width, height: n.height };
},
layer: (t) => wt(t, te),
chooser(t, e, n, a = {}) {
const s = t.cards.findIndex((c) => c.id === e);
return s < 0 ? null : t.kind === "hiring-plan" && a.narrow ? () => t : (Dt(t) ? ce : xe)(t, e, s, sn(t, e), n, a);
},
refusalAt(t, e, n, a, s) {
const c = E(t, s);
for (const g of t.cards) {
if (g.id === e || !rt(c.bars.get(g.id), a)) continue;
const d = Qt(t, e, g.id);
return d ? { laneId: g.laneId, reason: d } : null;
}
const o = t.cards.find((g) => g.id === e), i = (o.lag ?? 0) + Math.round((a.x - n.x - c.bars.get(e).x) / c.dayW), l = (g) => {
const d = { kind: "set_task", card: { id: e }, lag: g };
return { edit: d, to: mt(t, d) };
}, h = q(t), r = z(t).get(e).start - (o.lag ?? 0), y = (g) => Math.max(g, -r);
if (Dt(t)) {
const g = z(t).get(e), d = Math.round(g.from + (a.x - n.x - c.bars.get(e).x) / c.dayW), x = (o.lag ?? 0) + Rn(Zt(t)).idx(d) - g.start, p = y(Math.round(x / h) * h);
if (p < -h && o.dependsOn?.length) return { laneId: o.laneId, reason: Lt(t, e, p), override: l(p) };
const m = qt(t, e, { lag: Math.max(0, p) });
return typeof m == "string" ? { laneId: o.laneId, reason: m, lands: !0, override: l(Math.max(0, p)) } : null;
}
const u = y(Math.round(i / h) * h);
if (u < -h && o.dependsOn?.length) return { laneId: o.laneId, reason: Lt(t, e, u), override: l(u) };
const f = $n(t, { cardId: e, field: "lag" });
return i > f.max ? { laneId: o.laneId, reason: Wn(G(t, { cardId: e, field: "lag" }, i), e) ?? f.reasons.max, override: l(i) } : null;
},
handleDrag(t, e, n, a) {
const s = E(t, a);
if (t.kind === "hiring-plan" && a.narrow) return null;
const c = at(e);
if (c !== null) return t.cards.some((i) => i.id === c) ? Nt(t, c, "start", n, s, e) : null;
const o = e.slice(7);
return t.cards.some((i) => i.id === o) ? Nt(t, o, "end", n, s, e) : e === "handle-launch" ? he(t, n, s, a) : e === "handle-funding" && t.hiring?.funding ? fe(t, n, s) : e === ot && t.clock ? de(t, n, s, a) : e === lt && t.hiring ? ue(t, n, s, a) : null;
},
noteDay(t, e, n) {
const a = E(t, n);
return a.narrow || e.x < a.x0 ? null : (e.x - a.x0) / a.dayW;
},
keyEdit: se,
overrideWords: mt,
keyChoices: ae,
cardKeys: "Left and Right move it a day, Shift changes its length, L chooses what it waits on.",
cardOfPart(t, e) {
const n = at(e) ?? /^(?:card|handle)-(.+)$/.exec(e)?.[1] ?? null;
return n !== null && t.cards.some((a) => a.id === n) ? n : null;
}
};
function Nt(t, e, n, a, s, c) {
const o = s.parts.find((i) => i.name === c);
return o ? (i) => {
const l = Ln(t, e, n, (i.x - a.x - o.x) / s.dayW);
if (l.next) return { next: l.next, ...l.reason && { clampedReason: l.reason } };
const h = l.values.lag, r = re(t, e, h) + oe(t, e, h, l.values.duration) - 1;
return {
next: le(t, e, l.values) ?? t,
clampedReason: l.refusal,
refusal: l.refusal,
override: {
edit: { kind: "set_task", card: { id: e }, lag: h, duration: l.values.duration },
to: n === "start" || t.kind === "hiring-plan" ? mt(t, { kind: "set_task", card: { id: e }, lag: h, duration: l.values.duration }) : "to end " + _(t, r)
}
};
} : null;
}
function mt(t, e) {
if (e.kind !== "set_task") return;
const n = typeof e.card == "object" && e.card && "id" in e.card ? e.card.id : null, a = n ? t.cards.find((i) => i.id === n) : void 0;
if (!a) return;
let s = t;
e.lag !== void 0 && (s = G(s, { cardId: a.id, field: "lag" }, e.lag)), e.duration !== void 0 && (s = G(s, { cardId: a.id, field: "duration" }, e.duration));
const c = z(s).get(a.id);
return t.kind === "hiring-plan" && t.clock ? "to start work " + _(s, bt(s, a.id)) + " (recruiting from " + _(s, c.from) + ")" : (e.lag === void 0 || e.lag === (a.lag ?? 0)) && e.duration !== void 0 && e.duration !== a.duration ? "to end " + _(s, c.to - 1) : "to start " + _(s, c.from);
}
function re(t, e, n) {
return z(G(t, { cardId: e, field: "lag" }, n)).get(e).from;
}
function oe(t, e, n, a) {
const s = z(G(G(t, { cardId: e, field: "lag" }, n), { cardId: e, field: "duration" }, a)).get(e);
return s.to - s.from;
}
function le(t, e, n) {
const a = t.cards.find((l) => l.id === e), s = q(t), c = a.lag ?? 0, o = a.duration ?? 1, i = (l, h) => Math.sign(h - l) * s;
for (let l = { ...n }; l.lag !== c || l.duration !== o; ) {
if (l.lag !== c) {
const r = i(l.lag, c);
l = { lag: l.lag + r, duration: l.duration - r };
} else l = { lag: c, duration: l.duration + i(l.duration, o) };
const h = qt(t, e, { lag: l.lag, duration: l.duration });
if (typeof h != "string") return h;
}
return null;
}
function ce(t, e, n, a, s, c) {
const o = q(t), i = Tn(t), l = t.cards[n].laneId, h = (d) => {
if (!i) return d;
const x = En(t, d, /* @__PURE__ */ new Set([e]));
return typeof x == "string" ? d : x;
}, r = (d) => h(et(d, o, e)), y = (d) => Y(E(h(d), c).parts, a.map((x) => "card-" + x)), f = (c.narrow ? [l] : t.lanes.map((d) => d.id)).flatMap((d) => zn(t, e, "lag", d === l ? void 0 : d).map((x) => ({ laneId: d, run: x })));
if (!f.length) return () => t;
const g = J(t, "card-" + e, s, y, (d, x) => {
const p = d.closest(f.map(({ laneId: m, run: [S, v] }) => d.vary(
{ ...x, cards: x.cards.map((k, M) => M === n ? { ...k, laneId: m, lag: Math.min(v, Math.max(S, k.lag ?? 0)) } : k) },
Kt("cards", n, "lag"),
{ constraint: (k) => [Vt(k.cards[n].lag ?? 0, S - 0.49), Xt(k.cards[n].lag ?? 0, v + 0.49)] }
))).withBranchTransition(100);
return a.length ? d.closest(a.map((m) => d.dropTarget("target-" + m, nn(x, e, m)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(p).withBranchTransition(120).onDrop(r) : p.onDrop(r);
});
return g ? (d) => r(g(d)) : null;
}
function he(t, e, n, a) {
const s = n.parts.find((o) => o.name === "handle-launch");
if (!s) return null;
const c = { ...a, dayWidth: n.dayW };
return (o) => {
const i = Ot(t, t.launch.day + Math.round((o.x - e.x - s.x) / n.dayW));
if (i.next) return { next: i.next, layout: c, ...i.reason && { clampedReason: i.reason } };
let l = t;
const h = Math.sign(t.launch.day - i.day);
for (let r = i.day + h; h && r !== t.launch.day; r += h) {
const y = Ot(t, r);
if (y.next) {
l = y.next;
break;
}
}
return { next: l, layout: c, clampedReason: i.refusal, refusal: i.refusal };
};
}
function de(t, e, n, a) {
const s = n.parts.find((o) => o.name === ot);
if (!s) return null;
const c = { ...a, dayWidth: n.dayW };
return (o) => {
const i = An(t, (o.x - e.x - s.x) / n.dayW);
return i.next ? { next: i.next, layout: c } : { next: t, layout: c, clampedReason: i.refusal, refusal: i.refusal };
};
}
function ue(t, e, n, a) {
const s = n.parts.find((i) => i.name === lt);
if (!s) return null;
const c = { ...a, dayWidth: n.dayW }, o = t.hiring.weeks;
return (i) => {
const l = o + Math.round((i.x - e.x - s.x) / n.dayW / 7), h = On(t, l);
return h ? { next: t, layout: c, clampedReason: h, refusal: h } : { next: { ...t, hiring: { ...t.hiring, weeks: l } }, layout: c };
};
}
function fe(t, e, n) {
const a = n.parts.find((l) => l.name === "handle-funding");
if (!a) return null;
const s = t.hiring.funding.day, c = q(t), o = t.hiring.weeks * 7, i = (l) => ({ ...t, hiring: { ...t.hiring, funding: { ...t.hiring.funding, day: l } } });
return (l) => {
const h = s + Math.round((l.x - e.x - a.x) / n.dayW / c) * c, r = Math.min(o, Math.max(0, h)), y = ge(t, i(r));
return y ? { next: t, clampedReason: y, refusal: y } : { next: i(r), ...r !== h && { clampedReason: r > h ? "The round closes on the plan’s first day at the earliest." : "The round closes within the plan’s " + t.hiring.weeks + " weeks." } };
};
}
function ge(t, e) {
const n = t.behaviour ? Pn(t, e) : null;
return n && "refused" in n ? n.refused.sentence : null;
}
function xe(t, e, n, a, s, c) {
const o = t.launch.day, i = (h) => Y(E(h, c).parts, a.map((r) => "card-" + r)), l = J(t, "card-" + e, s, i, (h, r) => {
const y = c.narrow ? r.lanes.filter((f) => f.id === r.cards[n].laneId) : r.lanes, u = h.closest(y.map((f) => h.vary(
{ ...r, cards: r.cards.map((g, d) => d === n ? { ...g, laneId: f.id, lag: g.lag ?? 0 } : g) },
Kt("cards", n, "lag"),
{ constraint: (g) => [Vt(g.cards[n].lag ?? 0, -1e-3), Xt(tn(g), o + 1e-3)] }
)));
return a.length ? h.closest(a.map((f) => h.dropTarget("target-" + f, nn(r, e, f)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(u).withBranchTransition(120).onDrop((f) => et(f)) : u.onDrop((f) => et(f));
});
return l ? (h) => et(l(h)) : null;
}
const D = 76;
function P(t, e = {}) {
const n = !!e.narrow, a = [], s = t.lanes.map((r) => t.cards.filter((y) => y.laneId === r.id).length), c = (r) => t.lanes[r].role === "won" ? "#bfe3cf" : t.lanes[r].role === "lost" ? "#e4dcdc" : I[r % I.length], o = (r) => ut(t, t.lanes[r].id) ? { fill: C.fill, line: C.line, lineWidth: 2 } : { fill: T(c(r), 0.6), line: T(c(r), 0.1) }, i = (r) => ut(t, t.lanes[r].id) ? { ink: C.ink } : {};
let l, h;
if (n) {
l = Math.max(300, e.width ?? 390);
let r = D;
t.lanes.forEach((y, u) => {
const f = t.cards.filter((p) => p.laneId === y.id && p.override).length, g = 138 + (s[u] + 1) * 64 + f * 18;
a.push({ name: "column-" + y.id, x: 2, y: r, width: l - 4, height: g, ...o(u) });
const d = Math.floor((l - 16) * 0.36);
a.push({ name: "lane-" + y.id, x: 8, y: r + 6, width: d, height: _t, text: y.label, fill: c(u), fontSize: 15 }), a.push({ name: "caption-" + y.id, x: 8 + d + nt, y: r + 6, width: l - 16 - d - nt, height: 56, text: zt(t, y.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...i(u) });
let x = r + 114;
for (const p of t.cards.filter((m) => m.laneId === y.id)) {
const m = p.override ? 18 : 0;
a.push({ name: "card-" + p.id, x: 8, y: x, width: l - 16, height: 56 + m, text: Ht(t, p.id), fontSize: 15 }), x += 64 + m;
}
r += g + 10;
}), h = r;
} else {
const y = Math.max(...s), u = t.lanes.some((g) => ut(t, g.id)) ? 24 : 0, f = 148 + u + (y + 1) * 88;
t.lanes.forEach((g, d) => {
const x = d * 244;
a.push({ name: "column-" + g.id, x: x + 2, y: D, width: 240, height: f, ...o(d) }), a.push({ name: "lane-" + g.id, x: x + 8, y: D + 6, width: 228 - nt, height: _t, text: g.label, fill: c(d), fontSize: 16 }), a.push({ name: "caption-" + g.id, x: x + 8, y: D + 48, width: 228, height: 48 + u, text: zt(t, g.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...i(d) }), t.cards.filter((p) => p.laneId === g.id).forEach((p, m) => a.push({ name: "card-" + p.id, x: x + 8, y: D + 148 + u + m * 88, width: 228, height: 76, text: Ht(t, p.id), fontSize: 15 }));
}), l = t.lanes.length * 244, h = D + f;
}
return a.push({ name: "gauge-forecast", x: 0, y: 0, width: Math.min(l, 520), height: 34, text: Un(t), fill: "transparent", lineWidth: 0, fontSize: 17 }), a.push({ name: "handle-target", x: X(t, e, l) - 22, y: 27, width: 44, height: 44 }), { parts: a, width: l, height: h };
}
const Z = (t, e = {}) => e.gaugeScale ?? Math.max(t.forecast.target * 1.25, kt(t)), X = (t, e, n) => 4 + (n - 8) * t.forecast.target / Z(t, e);
function yt(t) {
for (const e of [1e3, 5e3, 1e4, 5e4, 1e5, 5e5, 1e6, 5e6, 1e7]) if (e * 100 >= t) return e;
return 5e7;
}
function pe(t, e, { key: n }) {
if (e !== "handle-target" || n !== "ArrowLeft" && n !== "ArrowRight") return null;
const a = yt(Z(t));
return [{ kind: "set_target", amount: Math.max(a, t.forecast.target + (n === "ArrowLeft" ? -a : a)) }];
}
function Ht(t, e) {
const n = t.cards.find((a) => a.id === e);
return an(n.amount === void 0 ? n.label + `
no amount yet` : n.label + `
` + A(n.amount, t.forecast.currency), n);
}
function me(t, e) {
const { width: n } = P(t, e.layout), a = t.forecast.target, s = kt(t), c = Z(t, e.layout), o = Math.max(n - 8, (n - 8) * a * 1.1 / c), i = s >= a;
return [
{ t: "rect", x: 4, y: 42, w: o, h: 14, rx: 7, color: w.track },
{ t: "rect", x: 4, y: 42, w: (n - 8) * s / c, h: 14, rx: 7, color: i ? w.accept : w.bar },
{ t: "line", x1: X(t, e.layout, n), y1: 36, x2: X(t, e.layout, n), y2: 62, color: w.ink, width: 2 },
{ t: "rect", x: X(t, e.layout, n) - 4, y: 30, w: 8, h: 12, rx: 4, color: w.ink, role: "edge-target" },
{ t: "text", x: X(t, e.layout, n), y: 72, text: "Target " + A(a, t.forecast.currency), color: w.ink, size: 14, anchor: "middle" }
];
}
const ye = {
laneCues: !0,
places: (t, e) => P(t, e),
notes: (t, e, n, a) => vt(P(t, e).parts, t, n, a),
editsBetween: Q,
layer: (t) => wt(t, me),
chooser(t, e, n, a = {}) {
const s = jt(t, e).map((c) => Yt(t, e, c.id));
return s.length < 2 ? null : en(J(t, "card-" + e, n, (c) => Y(P(c, a).parts), (c, o) => c.closest(s, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(o, { gapIn: 40, gapOut: 56 })), t, e, P(t, a).parts, s);
},
refusalAt(t, e, n, a, s) {
const { parts: c } = P(t, s), o = t.cards.find((i) => i.id === e);
for (const i of t.lanes) {
if (i.id === o.laneId || !rt(c.find((h) => h.name === "column-" + i.id), a)) continue;
const l = Hn(t, e, i.id);
return l ? { laneId: i.id, reason: l, override: { edit: { kind: "move_card", card: { id: e }, lane: { id: i.id } } } } : null;
}
return null;
},
handleDrag(t, e, n, a) {
if (e !== "handle-target") return null;
const s = P(t, a), c = s.parts.find((y) => y.name === "handle-target"), o = Z(t, a), i = yt(o), l = o / (s.width - 8), h = { ...a, gaugeScale: o }, r = Nn(t, { field: "target" });
return (y) => {
const u = t.forecast.target + Math.round((y.x - n.x - c.x) * l / i) * i, f = Math.min(r.max, Math.max(i, u));
return { next: { ...t, forecast: { ...t.forecast, target: f } }, layout: h, ...f !== u && { clampedReason: f < u ? r.reasons.max : "A target is at least " + A(i, t.forecast.currency) + "." } };
};
},
keyEdit: pe,
label: (t, e) => e === "handle-target" ? "Target, " + A(t.forecast.target, t.forecast.currency) + ". Left and Right change it by " + A(yt(Z(t)), t.forecast.currency) + "." : null
}, L = 48, H = 960, it = 900, we = { phone: 14, desktop: 32 }, cn = 18, j = (t, e = !1) => t.lanes.some((n) => Mt(t, n.id) > 0) ? we[e ? "phone" : "desktop"] : 0, It = (t, e) => t.cards.reduce((n, a) => n + (a.laneId === e ? 64 + (a.override ? cn : 0) : 0), 0);
function O(t, e = {}) {
const n = !!e.narrow, a = t.budget.total, s = e.gaugeScale ?? a, c = e.gaugeAnchor === "start" ? s - a : 0, o = [], i = [];
let l, h;
if (n) {
l = Math.max(300, e.width ?? 390);
let u = L + c / s * it;
t.lanes.forEach((f, g) => {
const d = Math.max(100 + j(t, !0) + It(t, f.id) + 64, f.allocation / s * it);
i.push({ laneId: f.id, start: u, size: d }), u += d;
}), h = u + 8;
} else {
let u = c / s * H;
for (const f of t.lanes)
i.push({ laneId: f.id, start: u, size: f.allocation / s * H }), u += f.allocation / s * H;
l = Math.max(H, u), h = L + 100 + j(t, !1) + Math.max(...t.lanes.map((f) => It(t, f.id))) + 64;
}
t.lanes.forEach((u, f) => {
const { start: g, size: d } = i[f], x = I[f % I.length], p = n ? { x: 2, y: g + 1, width: l - 4, height: d - 2 } : { x: g + 1, y: L, width: Math.max(4, d - 2), height: h - L }, m = { x: p.x + 5, y: p.y, width: Math.max(10, p.width - 10) }, S = Mt(t, u.id) > 0;
o.push({ name: "column-" + u.id, ...p, ...S ? { fill: C.fill, line: C.line, lineWidth: 2 } : { fill: T(x, 0.6), line: T(x, 0.1) } });
const v = n ? m.width * 0.36 : m.width;
o.push({ name: "lane-" + u.id, x: m.x, y: m.y + 6, width: v, height: 32, text: u.label, fill: x, fontSize: 15 });
const k = j(t, n), M = Vn(t, u.id).replace(" · over budget", `
over budget`);
o.push({
name: "caption-" + u.id,
x: n ? m.x + v + 6 : m.x,
y: m.y + (n ? 6 : 40),
width: n ? m.width - v - 6 : m.width,
height: (n ? 50 : 40) + k,
text: n ? M.replace(" · ", `
`) : M,
fill: "transparent",
lineWidth: 0,
fontSize: n ? 15 : 12,
...S && { ink: C.ink }
});
let W = m.y + 100 + k;
for (const R of t.cards.filter(($) => $.laneId === u.id)) {
const $ = R.override ? cn : 0;
o.push({
name: "card-" + R.id,
x: m.x,
y: W,
width: m.width,
height: 56 + $,
text: an(R.label + `
` + A(R.amount, t.budget.currency), R),
fontSize: 14
}), W += 64 + $;
}
if (f < t.lanes.length - 1) {
const R = g + d;
o.push(n ? { name: "handle-" + u.id, x: l - 96, y: R - 22, width: 88, height: 44 } : { name: "handle-" + u.id, x: R - 22, y: L - 6, width: 44, height: 48 });
}
});
const r = i[0], y = i.at(-1);
for (const [u, f] of [[hn, r.start], [dn, y.start + y.size]])
o.push(n ? { name: u, x: l - 96, y: f - 22, width: 88, height: 44 } : { name: u, x: f - 22, y: L - 6, width: 44, height: 48 });
return { parts: o, width: l, height: h, segments: i, narrow: n, k: (n ? it : H) / s };
}
const hn = "handle-_first", dn = "handle-_last", Gt = (t) => t === hn ? "start" : t === dn ? "end" : null;
function ke(t, e) {
const n = O(t, e.layout);
t.budget.total;
const a = [{ t: "text", x: 4, y: 28, text: jn(t), color: w.ink, size: 16, bold: !0, role: "header" }];
t.lanes.forEach((s, c) => {
const o = n.segments[c], i = s.allocation, l = Xn(t, s.id);
if (n.narrow) {
const h = o.start + 50 + j(t, !0), r = 8, y = n.width - 16;
a.push({ t: "rect", x: r, y: h, w: y, h: 10, rx: 5, color: w.track }), a.push({ t: "rect", x: r, y: h, w: Math.min(y, y * l / i || 0), h: 10, rx: 5, color: l > i ? w.refuse : w.bar }), s.floor !== void 0 && a.push({ t: "line", x1: r + y * s.floor / i, y1: h - 4, x2: r + y * s.floor / i, y2: h + 14, color: w.ink, width: 2 });
} else {
const h = n.k, r = L + 86 + j(t, !1);
a.push({ t: "rect", x: o.start + 6, y: r, w: o.size - 12, h: 10, rx: 5, color: w.track }), a.push({ t: "rect", x: o.start + 6, y: r, w: Math.max(0, Math.min(o.size - 12, (o.size - 12) * l / i || 0)), h: 10, rx: 5, color: l > i ? w.refuse : w.bar }), s.floor !== void 0 && a.push({ t: "line", x1: o.start + s.floor * h, y1: r - 6, x2: o.start + s.floor * h, y2: r + 16, color: w.ink, width: 2 }), s.cap !== void 0 && o.start + s.cap * h <= n.width && a.push({ t: "line", x1: o.start + s.cap * h, y1: r - 6, x2: o.start + s.cap * h, y2: r + 16, color: w.refuse, width: 2, dash: "3 2" });
}
if (c < t.lanes.length - 1) {
const h = o.start + o.size;
a.push(n.narrow ? { t: "line", x1: 2, y1: h, x2: n.width - 2, y2: h, color: w.ink, width: 2 } : { t: "line", x1: h, y1: L, x2: h, y2: n.height, color: w.ink, width: 2 }), a.push(n.narrow ? { t: "rect", x: n.width - 68, y: h - 4, w: 32, h: 8, rx: 4, color: w.ink } : { t: "rect", x: h - 4, y: L + 2, w: 8, h: 30, rx: 4, color: w.ink });
}
});
for (const s of [n.segments[0], n.segments.at(-1)]) {
const c = s === n.segments[0] ? s.start : s.start + s.size;
a.push(n.narrow ? { t: "rect", x: n.width - 68, y: c - 4, w: 32, h: 8, rx: 4, color: w.ink, opacity: 0.7, role: "edge-" + (s === n.segments[0] ? "first" : "last") } : { t: "rect", x: c - 4, y: L + 2, w: 8, h: 30, rx: 4, color: w.ink, opacity: 0.7, role: "edge-" + (s === n.segments[0] ? "first" : "last") });
}
if (e.clamp) {
const s = n.parts.find((c) => c.name === e.clamp.name);
s && a.push({
t: "text",
x: n.narrow ? 8 : Math.min(Math.max(s.x + 22, 120), n.width - 120),
y: n.narrow ? s.y + 8 : L - 12,
text: e.clamp.text,
color: w.refuse,
size: 13,
bold: !0,
anchor: n.narrow ? "start" : "middle",
role: "clamp"
});
}
return a;
}
const un = (t, e) => Math.round(t / e) * e, Me = {
laneCues: !0,
notes: (t, e, n, a) => vt(O(t, e).parts, t, n, a),
editsBetween: Q,
label: rn,
places(t, e) {
const { parts: n, width: a, height: s } = O(t, e);
return { parts: n, width: a, height: s };
},
layer: (t) => wt(t, ke),
chooser(t, e, n, a = {}) {
const s = jt(t, e).map((c) => Yt(t, e, c.id));
return s.length < 2 ? null : en(J(t, "card-" + e, n, (c) => Y(O(c, a).parts), (c, o) => c.closest(s).withFloating({ ghost: { opacity: 0.3 } }).whenFar(o)), t, e, O(t, a).parts, s);
},
refusalAt(t, e, n, a, s) {
const { parts: c } = O(t, s), o = t.cards.find((i) => i.id === e);
for (const i of t.lanes) {
if (i.id === o.laneId || !rt(c.find((h) => h.name === "column-" + i.id), a)) continue;
const l = Gn(t, e, i.id);
return l ? { laneId: i.id, reason: l, override: { edit: { kind: "move_card", card: { id: e }, lane: { id: i.id } } } } : null;
}
return null;
},
handleDrag(t, e, n, a) {
const s = Gt(e);
if (s) return ve(t, s, e, n, a);
const c = e.slice(7), o = t.lanes.findIndex((d) => d.id === c), i = t.lanes[o + 1];
if (o < 0 || !i) return null;
const l = In(t, { laneId: c }), h = t.budget.step, r = (d) => {
const x = Math.min(l.max, Math.max(l.min, un(d, h)));
return Ct(t, i.id, c, x);
}, y = O(t, a), u = y.narrow ? it / t.budget.total : H / t.budget.total, f = y.parts.find((d) => d.name === e), g = J(t, e, n, (d) => Y(O(d, a).parts), (d) => d.varyFunc([0], ([x]) => Ct(t, i.id, c, x), { constraint: (x) => [
...mn([l.min, x.lanes[o].allocation - t.lanes[o].allocation, l.max])
] }));
return (d) => {
const p = (y.narrow ? d.y - n.y - f.y : d.x - n.x - f.x) / u, m = g?.(d), S = m ? m.lanes[o].allocation - t.lanes[o].allocation : p, v = { next: r(S) };
return p > l.max + h / 2 ? { ...v, clampedReason: l.reasons.max } : p < l.min - h / 2 ? { ...v, clampedReason: l.reasons.min } : v;
};
},
keyEdit(t, e, { key: n }) {
if (n !== "ArrowLeft" && n !== "ArrowRight" && n !== "ArrowUp" && n !== "ArrowDown") return null;
const a = Gt(e);
if (a) {
const r = a === "start" ? n === "ArrowLeft" || n === "ArrowUp" : n === "ArrowRight" || n === "ArrowDown";
return [{ kind: "set_budget_total", amount: t.budget.total + (r ? 1 : -1) * t.budget.step, edge: a }];
}
const s = /^handle-(.+)$/.exec(e)?.[1], c = t.lanes.findIndex((r) => r.id === s), o = t.lanes[c + 1];
if (c < 0 || !o) return null;
const i = n === "ArrowRight" || n === "ArrowDown", l = t.budget.step;
return [i ? { kind: "shift_budget", from: { id: o.id }, to: { id: s }, amount: l } : { kind: "shift_budget", from: { id: s }, to: { id: o.id }, amount: l }];
}
};
function ve(t, e, n, a, s) {
const c = O(t, s), o = c.parts.find((y) => y.name === n);
if (!o) return null;
const i = t.budget.total, l = t.budget.step, h = { ...s, gaugeScale: i, ...e === "start" && { gaugeAnchor: "start" } }, r = Kn(t);
return (y) => {
const u = (c.narrow ? y.y - a.y - o.y : y.x - a.x - o.x) / c.k, f = i + un(e === "end" ? u : -u, l), g = xt(t, f, e);
if (typeof g != "string") return { next: g, layout: h };
const d = xt(t, Math.min(r.max, Math.max(r.min, f)), e);
return { next: typeof d == "string" ? t : d, layout: h, clampedReason: g, refusal: g };
};
}
const fn = { "launch-plan": pt, "hiring-plan": pt, pipeline: ye, budget: Me };
function Le(t, e) {
fn[t] = e;
}
function Ae(t) {
const e = fn[t];
if (!e && t === "nest") throw new Error("The nested board's kit has not loaded: import slateboxjs/boards/nest first.");
if (!e && t === "grid") throw new Error("The grid sheet's kit has not loaded: import slateboxjs/boards/grid first.");
if (!e && t === "axis") throw new Error("The axis board's kit has not loaded: import slateboxjs/boards/axis first.");
if (!e) throw new Error(`No board kit for "${t}". Only a launch plan, a hiring plan, a pipeline, a budget, a nested board, a grid sheet and an axis board have one.`);
return e;
}
function Oe(t) {
return t < 600 ? { narrow: !0, width: Math.max(300, Math.round(t - 32)) } : {};
}
export {
ma as GRID_MAX_STAMPS,
ya as GRID_MAX_TILES,
wa as GRID_TRAY,
ka as MIN_CELL,
Ma as PX_PER_INCH,
Ee as amountLimits,
Fe as amountOf,
Pi as amountRules,
os as axisAnswered,
ls as axisAreas,
cs as axisFamily,
hs as axisHistogram,
ds as axisLimits,
us as axisLocked,
fs as axisPlace,
gs as axisResponse,
xs as axisRuleKindIds,
ps as axisRuleSentence,
ms as axisRules,
ys as axisSamples,
ws as axisSetRange,
ks as axisSnap,
Ms as axisStep,
vs as axisText,
Ss as axisTicks,
Rs as axisValueOfX,
$s as axisX,
Be as bandOf,
Ei as behaviourEditsBetween,
va as bingoSample,
Oe as boardLayoutFor,
Fi as bordaOrder,
Fn as brokenWaits,
Vn as budgetCaption,
Xn as budgetCommitted,
jn as budgetHeader,
Me as budgetKit,
O as budgetLayout,
In as budgetLimits,
Mt as budgetOver,
Gn as budgetRefusal,
Bi as budgetRules,
Di as budgetShiftLimits,
Ni as budgetShiftRefusal,
Kn as budgetTotalBounds,
Hi as budgetTotalFixed,
Ws as buildAxisComponent,
Ii as buildLearnComponent,
Es as byOrder,
Tn as cascadeStops,
Sa as cellAt,
Ra as cellBox,
$a as cellSize,
Wa as cellSizeProblem,
_s as checkAxis,
_a as checkGrid,
Hs as checkNest,
Is as checkNestMove,
Pn as checkTime,
Zt as clockOf,
Ls as closenessInk,
wt as createBoardLayer,
De as currencyOf,
dt as dateName,
Ne as dayFromWords,
Rn as dayMap,
_ as dayWords,
He as days,
La as defaultSpan,
Ie as downstreamTasks,
Ln as dragTaskEdge,
Ge as earliestLaunch,
Ke as edgeValues,
As as estimateLine,
Os as estimateSample,
Gs as extend,
Ve as extendWorkshopEdits,
Aa as fits,
Oa as flashcardSample,
Ta as freeCells,
Xe as goLiveSample,
za as gridCaption,
Ca as gridCardText,
Pa as gridFamily,
Ea as gridFromNote,
Fa as gridNeeds,
Ba as gridNoteText,
Da as gridOverridable,
Na as gridPages,
Ha as gridPrintProblems,
Ia as gridRuleSentence,
Ga as gridRules,
Ka as gridSamples,
Va as gridSheet,
Xa as gridTileTypes,
rn as handleLabel,
J as headlessDrag,
Ue as hireLagFor,
bt as hireStarts,
je as hiringPlanRules,
Ye as hiringPlanSample,
En as holdOthers,
Ua as inBounds,
rt as inside,
Fs as isOrderKey,
hr as isOrgChart,
N as isoAt,
Je as isoTime,
Ae as kitFor,
Qe as landPlanNote,
Ze as launchDayOn,
tn as launchFinish,
At as launchHard,
qe as launchIndex,
E as launchLayout,
Qt as launchLinkRefusal,
sn as launchLinkTargets,
Wn as launchOverrun,
be as launchPlanCaption,
pt as launchPlanKit,
$n as launchPlanLimits,
ti as launchPlanRefusal,
ni as launchPlanRules,
ei as launchPlanSample,
ii as launchTaskText,
ai as launchTooEarly,
w as layerInk,
Gi as learnComponentKinds,
zn as legalRuns,
U as lineWord,
Pt as m,
A as money,
Jt as moneyExact,
si as monthNames,
Ot as moveLaunch,
An as movePlanStart,
Ks as nestAlias,
Vs as nestAreas,
dr as nestAxes,
Xs as nestCardText,
Us as nestDepth,
js as nestDrags,
Ys as nestEmptyDrop,
Js as nestFamily,
Qs as nestKids,
Zs as nestLegal,
qs as nestMeasure,
bs as nestMeasureWords,
tr as nestPlace,
ur as nestQuadrants,
nr as nestRoots,
er as nestRules,
fr as nestScores,
ir as nestSentence,
ar as nestSubtree,
ri as nextCardId,
oi as nextMonday,
li as noteNumbers,
C as o,
ja as occupancy,
gt as offsetOf,
Bs as orderBetween,
Ds as orderKeys,
ci as ownField,
Ya as pageName,
Ja as pageSize,
vt as partNotes,
Y as partsGeometry,
_n as pastTheLine,
Ki as pipelineBoard,
zt as pipelineCaption,
Vi as pipelineDelight,
kt as pipelineForecast,
Un as pipelineGauge,
ye as pipelineKit,
P as pipelineLayout,
Nn as pipelineLimits,
Xi as pipelineOutline,
Hn as pipelineRefusal,
Ui as pipelineResponse,
ji as pipelineRules,
Yi as pipelineRun,
ut as pipelineStageOver,
Ji as planBudgetMove,
hi as planDrags,
di as planEdit,
ui as planFixed,
fi as planLaunchPlanMove,
gi as planPastRule,
Qi as planPipelineMove,
xi as planProblem,
pi as planProblems,
Zi as planSamples,
mi as planStartBy,
On as planWeeksProblem,
yi as planWords,
wi as presetRules,
Qa as printSize,
gr as quadrantOf,
qi as rankBoard,
bi as rankCompare,
ta as rankDelight,
na as rankOutline,
ea as rankResponse,
ia as rankTally,
ki as readClock,
Mi as readNoteNumbers,
Za as readingOrder,
qa as reflow,
Le as registerBoardKit,
sr as registerNestPlus,
vi as renamedNumbers,
Ce as renderLayerShapes,
aa as restoreWorkshop,
rr as roleOf,
Si as runwayCap,
Ri as runwayHeader,
Bn as runwayMonths,
Dn as runwayWords,
sa as sampleBudget,
$i as sampleLaunchPlan,
ra as samplePipeline,
z as scheduleLaunch,
xr as scoreBoard,
pr as scoresIn,
Ct as shiftBudget,
B as shortDate,
q as snapStep,
ba as spanOf,
Ts as spectrumSample,
Cn as startHandle,
at as startHandleCard,
or as tidyKeys,
ts as tileName,
ns as tileTypeOf,
es as tileWords,
Wi as timeFamily,
_i as timeProblems,
Li as timeRuleKindIds,
Ai as timeSentence,
zs as timelineSample,
T as tint,
oa as treeBoard,
la as treeDelight,
ca as treeKeptSubtree,
ha as treeOutline,
da as treeResponse,
ua as treeTruthSpoken,
fa as truthFromKey,
qt as tryTask,
is as usedCells,
Cs as validateAxis,
ga as validateBudget,
as as validateGrid,
Oi as validateHiringPlan,
Ti as validateLaunchPlan,
lr as validateNest,
xa as validatePipeline,
an as w,
Lt as waitsRefusal,
Tt as weekdayAt,
zi as weekendAt,
xt as withBudgetTotal,
nn as withLink,
Sn as withPlanStart,
G as withTaskValue,
ss as worksheetSample,
Q as workshopEditsBetween
};
