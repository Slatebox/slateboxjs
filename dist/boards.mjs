import { Vec2 as Wt, getElementPositionCheap as fn, translate as gn, dragSpecToBehavior as xn, param as Gt, moreThan as Kt, lessThan as Xt, inOrder as pn } from "./dragology.mjs";
import { workshopOverrideLine as Vt, appearanceEditsBetween as mn, appearanceLook as yn, lessonLook as wn, roundedBox as _t, PLAIN_CARD_FILL as kn, DEFAULT_CARD_LOOK as F, cardEdge as ht, f as Mn, createBoardLayer as wt, laneColors as I, H as nt, layerInk as w, workshopDestinations as Ut, workshopCandidate as jt, L as Lt } from "./workshop-model.mjs";
import { renderLayerShapes as ze } from "./workshop-model.mjs";
import { startHandleCard as at, dayWords as L, scheduleLaunch as z, e as Yt, m as O, dateName as dt, lineWord as U, withPlanStart as vn, offsetOf as gt, launchLinkRefusal as Jt, snapStep as Q, dayMap as Sn, clockOf as Zt, waitsRefusal as At, tryTask as qt, launchPlanLimits as Rn, launchOverrun as Wn, withTaskValue as G, hireStarts as Qt, isoAt as N, launchHard as Ot, pastTheLine as _n, dragTaskEdge as Ln, moveLaunch as Tt, movePlanStart as An, planWeeksProblem as On, cascadeStops as Tn, legalRuns as $n, startHandle as zn, checkTime as Cn, holdOthers as Pn, weekdayAt as $t, shortDate as B, brokenWaits as En, runwayMonths as Fn, runwayWords as Bn, launchFinish as bt, withLink as tn } from "./workshop-plans.mjs";
import { a as Pe, d as Ee, bandOf as Fe, c as Be, dayFromWords as De, g as Ne, downstreamTasks as He, earliestLaunch as Ie, edgeValues as Ge, extendWorkshopEdits as Ke, goLiveSample as Xe, hireLagFor as Ve, hiringPlanRules as Ue, hiringPlanSample as je, isoTime as Ye, landPlanNote as Je, launchDayOn as Ze, launchIndex as qe, launchPlanCaption as Qe, launchPlanRefusal as be, launchPlanRules as ti, launchPlanSample as ni, launchTaskText as ei, launchTooEarly as ii, monthNames as ai, n as si, nextMonday as ri, b as oi, o as li, planDrags as ci, planEdit as hi, planFixed as di, planLaunchPlanMove as ui, planPastRule as fi, planProblem as gi, planProblems as xi, planStartBy as pi, planWords as mi, presetRules as yi, readClock as wi, f as ki, r as Mi, runwayCap as vi, runwayHeader as Si, sampleLaunchPlan as Ri, timeFamily as Wi, timeProblems as _i, timeRuleKindIds as Li, timeSentence as Ai, validateHiringPlan as Oi, validateLaunchPlan as Ti, weekendAt as $i } from "./workshop-plans.mjs";
import b from "react";
import { withBudgetTotal as xt, pipelineForecast as kt, budgetOver as Mt, pipelineLimits as Dn, pipelineRefusal as Nn, pipelineCaption as zt, pipelineStageOver as ut, budgetLimits as Hn, budgetRefusal as In, budgetTotalBounds as Gn, budgetCaption as Kn, shiftBudget as Ct, budgetCommitted as Xn } from "./workshop-rules.mjs";
import { amountRules as Ci, behaviourEditsBetween as Pi, bordaOrder as Ei, budgetRules as Fi, budgetShiftLimits as Bi, budgetShiftRefusal as Di, budgetTotalFixed as Ni, buildLearnComponent as Hi, learnComponentKinds as Ii, pipelineBoard as Gi, pipelineDelight as Ki, pipelineOutline as Xi, pipelineResponse as Vi, pipelineRules as Ui, pipelineRun as ji, planBudgetMove as Yi, planPipelineMove as Ji, planSamples as Zi, rankBoard as qi, rankCompare as Qi, rankDelight as bi, rankOutline as ta, rankResponse as na, rankTally as ea, restoreWorkshop as ia, sampleBudget as aa, samplePipeline as sa, treeBoard as ra, treeDelight as oa, treeKeptSubtree as la, treeOutline as ca, treeResponse as ha, treeTruthSpoken as da, truthFromKey as ua, validateBudget as fa, validatePipeline as ga } from "./workshop-rules.mjs";
import { b as pa, i as ma, a as ya, o as wa } from "./order-hqAVKycC.mjs";
import { checkNest as Ma, checkNestMove as va, extend as Sa, nestAlias as Ra, nestAreas as Wa, nestCardText as _a, nestDepth as La, nestDrags as Aa, nestEmptyDrop as Oa, nestFamily as Ta, nestKids as $a, nestLegal as za, nestMeasure as Ca, nestMeasureWords as Pa, nestPlace as Ea, nestRoots as Fa, nestRules as Ba, nestSentence as Da, nestSubtree as Na, registerNestPlus as Ha, roleOf as Ia, tidyKeys as Ga, validateNest as Ka } from "./workshop-nest.mjs";
import { isOrgChart as Va, nestAxes as Ua, nestQuadrants as ja, nestScores as Ya, quadrantOf as Ja, scoreBoard as Za, scoresIn as qa } from "./workshop-nest-plus.mjs";
import { GRID_MAX_STAMPS as ba, GRID_MAX_TILES as ts, GRID_TRAY as ns, MIN_CELL as es, PX_PER_INCH as is, bingoSample as as, cellAt as ss, cellBox as rs, cellSize as os, cellSizeProblem as ls, checkGrid as cs, defaultSpan as hs, fits as ds, flashcardSample as us, freeCells as fs, gridCaption as gs, gridCardText as xs, gridFamily as ps, gridFromNote as ms, gridNeeds as ys, gridNoteText as ws, gridOverridable as ks, gridPages as Ms, gridPrintProblems as vs, gridRuleSentence as Ss, gridRules as Rs, gridSamples as Ws, gridSheet as _s, gridTileTypes as Ls, inBounds as As, occupancy as Os, pageName as Ts, pageSize as $s, printSize as zs, readingOrder as Cs, reflow as Ps, spanOf as Es, tileName as Fs, tileTypeOf as Bs, tileWords as Ds, usedCells as Ns, validateGrid as Hs, worksheetSample as Is } from "./workshop-grid.mjs";
import { axisAnswered as Ks, axisAreas as Xs, axisFamily as Vs, axisHistogram as Us, axisLimits as js, axisLocked as Ys, axisPlace as Js, axisResponse as Zs, axisRuleKindIds as qs, axisRuleSentence as Qs, axisRules as bs, axisSamples as tr, axisSetRange as nr, axisSnap as er, axisStep as ir, axisText as ar, axisTicks as sr, axisValueOfX as rr, axisX as or, buildAxisComponent as lr, checkAxis as cr, closenessInk as hr, estimateLine as dr, estimateSample as ur, spectrumSample as fr, timelineSample as gr, validateAxis as xr } from "./workshop-axis.mjs";
function Y(t, e = []) {
  const n = t.filter((a) => a.name.startsWith("card-") || a.name.startsWith("handle-"));
  return b.createElement(
    "g",
    null,
    ...n.map((a) => /* @__PURE__ */ b.createElement("g", { id: a.name, transform: gn(a.x, a.y) }, /* @__PURE__ */ b.createElement("rect", { width: a.width, height: a.height }))),
    ...t.filter((a) => e.includes(a.name)).map((a) => /* @__PURE__ */ b.createElement("rect", { id: "target-" + a.name.slice(5), x: a.x, y: a.y, width: a.width, height: a.height }))
  );
}
function J(t, e, n, a, s) {
  let c;
  const i = {
    draggable: (h) => (c ?? (c = h.d), a(h.state)),
    draggedPath: e + "/",
    draggedId: e,
    anchorPos: Wt(n.x, n.y),
    startState: t,
    debug: { varyVisualizer: !1 }
  };
  if (!fn(i, t) || !c) return null;
  const o = xn(s(c, t), i);
  return (h) => o({ pointer: Wt(h.x, h.y) }).dropState;
}
const rt = (t, e, n = 0) => !!t && e.x >= t.x - n && e.x <= t.x + t.width + n && e.y >= t.y - n && e.y <= t.y + t.height + n;
function nn(t, e, n, a, s) {
  if (!t) return null;
  const c = e.cards.find((l) => l.id === n).laneId;
  return (l) => {
    const i = t(l);
    if (i !== e && JSON.stringify(i) !== JSON.stringify(e)) return i;
    const o = a.find((h) => h.name.startsWith("column-") && h.name !== "column-" + c && rt(h, l));
    return o && s.find((h) => h.cards.find((r) => r.id === n).laneId === o.name.slice(7)) || i;
  };
}
function en(t, e) {
  const n = Vt(e);
  return n ? t + `
` + n : t;
}
const C = { fill: "#fde3d7", line: "#c2410c", ink: "#9a3412" };
function $(t, e) {
  const n = (a) => Math.round(parseInt(t.slice(a, a + 2), 16) * (1 - e) + 255 * e).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function Z(t, e) {
  if (t.clock && e.clock && t.clock.origin !== e.clock.origin) {
    const i = vn(t, gt(t.clock.origin, e.clock.origin));
    return [{ kind: "set_plan_start", start: e.clock.origin }, ...Z(i, e)];
  }
  if (t.budget && e.budget && t.budget.total !== e.budget.total) {
    const i = (r) => JSON.stringify(r.lanes.map((y) => y.allocation)), o = ["end", "start"].map((r) => ({ edge: r, made: xt(t, e.budget.total, r) })).filter((r) => typeof r.made != "string"), h = o.find((r) => i(r.made) === i(e)) ?? o[0];
    if (h) return [{ kind: "set_budget_total", amount: e.budget.total, ...h.edge === "start" && { edge: "start" } }, ...Z(h.made, e)];
  }
  const n = [];
  t.hiring && e.hiring && t.hiring.weeks !== e.hiring.weeks && n.push({ kind: "set_plan_weeks", weeks: e.hiring.weeks });
  const a = new Map(t.cards.map((i) => [i.id, i]));
  for (const i of e.cards) {
    const o = a.get(i.id), h = { id: i.id };
    if (!o) {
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
    o.label !== i.label && n.push({ kind: "rename_card", card: h, label: i.label });
    const r = n.length;
    for (const y of o.dependsOn ?? []) i.dependsOn?.includes(y) || n.push({ kind: "unlink_tasks", card: h, waitsOn: { id: y } });
    for (const y of i.dependsOn ?? []) o.dependsOn?.includes(y) || n.push({ kind: "link_tasks", card: h, waitsOn: { id: y } });
    o.laneId !== i.laneId && n.push({ kind: "move_card", card: h, lane: { id: i.laneId } }), (n.length > r && i.duration !== void 0 && n.slice(r).some((y) => y.kind !== "move_card") || o.duration !== i.duration || (o.lag ?? 0) !== (i.lag ?? 0)) && n.push({ kind: "set_task", card: h, duration: i.duration, lag: i.lag ?? 0 }), i.amount !== void 0 && o.amount !== i.amount && n.push({ kind: "set_amount", card: h, amount: i.amount });
  }
  for (const i of t.cards) e.cards.some((o) => o.id === i.id) || n.push({ kind: "remove_card", card: { id: i.id } });
  e.launch && t.launch?.day !== e.launch.day && n.push({ kind: "set_launch_day", day: e.launch.day }), e.hiring?.funding && t.hiring?.funding?.day !== e.hiring.funding.day && n.push({ kind: "set_funding", day: e.hiring.funding.day }), e.forecast && t.forecast?.target !== e.forecast.target && n.push({ kind: "set_target", amount: e.forecast.target });
  const s = e.lanes.map((i) => ({ id: i.id, by: (i.allocation ?? 0) - (t.lanes.find((o) => o.id === i.id)?.allocation ?? 0) })), c = s.filter((i) => i.by < 0), l = s.filter((i) => i.by > 0);
  for (const i of l)
    for (const o of c) {
      const h = Math.min(i.by, -o.by);
      h <= 0 || (n.push({ kind: "shift_budget", from: { id: o.id }, to: { id: i.id }, amount: h }), i.by -= h, o.by += h);
    }
  for (const i of e.lanes) {
    const o = t.lanes.find((h) => h.id === i.id);
    o && o.label !== i.label && n.push({ kind: "rename_lane", lane: { id: i.id }, label: i.label }), o && o.capacity !== i.capacity && n.push({ kind: "set_lane_capacity", lane: { id: i.id }, capacity: i.capacity ?? null });
  }
  return t.title !== e.title && n.push({ kind: "rename_workshop", title: e.title }), n.push(...mn(t, e)), n;
}
function Vn(t) {
  const e = t.forecast?.currency;
  return `Forecast ${O(kt(t), e)} of ${O(t.forecast?.target ?? 0, e)}`;
}
function Un(t) {
  const e = t.lanes.filter((n) => Mt(t, n.id) > 0).length;
  return `${Yt(t.budget?.total ?? 0, t.budget?.currency)} · ` + (e ? `${e} ${e === 1 ? "team" : "teams"} over budget` : "balanced");
}
function an(t, e) {
  return t.cards.filter((n) => Jt(t, e, n.id) === null).map((n) => n.id);
}
function jn(t, e, n, a) {
  for (let s = e; s > 11; s--) {
    const c = Math.max(1, Math.floor(n / (s * 0.55)));
    if (t.split(`
`).reduce((i, o) => i + Math.max(1, Math.ceil(o.length / c)), 0) * s * 1.3 <= a) return s;
  }
  return Math.min(e, 11);
}
function vt(t, e, n, a) {
  const s = a.textColor ?? "#18302d", c = a.borderColor ?? "#667872", l = a.fontSize ?? 14;
  return t.map((i) => {
    const o = yn(e.appearance, i.name, i), h = a.lesson ? wn(e.appearance, i.name, { ...i, ...o }, i.text ?? "") : o, r = { ...i, ...h, height: h.height ?? i.height };
    if (h !== o && r.name.startsWith("caption-") && h.lineWidth === 1.5) {
      const m = Math.min(r.width, Math.ceil(String(r.text).length * (r.fontSize ?? l) * 0.6) + 32);
      r.textXAlign === "right" && (r.x += r.width - m), Object.assign(r, { width: m, textXAlign: void 0, vectorPath: _t(m, r.height, r.height / 2) });
    }
    const y = !!(a.lesson && a.headerFontFamily && r.name.startsWith("lane-"));
    y && (r.textXAlign = "left");
    const u = r.name.startsWith("handle-"), f = !a.plainCards && r.name.startsWith("card-") && i.line === void 0 && !r.image;
    let g;
    if (f) {
      const m = a.card, S = r.fill && r.fill !== kn ? r.fill : void 0, v = S ?? m?.backgroundColor ?? a.backgroundColor ?? F.backgroundColor, k = S ? ht(v) : m ? m.borderColor ?? ht(v) : a.borderColor ?? ht(v), M = m?.cornerRadius ?? a.cornerRadius ?? F.cornerRadius;
      Object.assign(r, {
        fill: v,
        line: r.line ?? k ?? F.borderColor,
        lineWidth: r.lineWidth ?? m?.borderWidth ?? a.borderWidth ?? F.borderWidth,
        ink: r.ink ?? (S ? void 0 : m?.textColor) ?? a.textColor ?? F.textColor,
        vectorPath: r.vectorPath ?? (M > 0 ? _t(r.width, r.height, M) : void 0)
      }), g = m ? m.effect : F.effect;
    }
    const d = r.text ?? "", x = r.name.startsWith("lane-") ? Mn(d, r.fontSize ?? l, r.width - 12, r.height - 6) : null, p = x?.text ?? d;
    return { options: {
      id: r.name,
      text: p,
      name: e.cards.find((m) => "card-" + m.id === r.name)?.label ?? d,
      xPos: n.x + r.x,
      yPos: n.y + r.y,
      width: r.width,
      height: r.height,
      shapeHint: "rectangle",
      vectorPath: r.vectorPath ?? `M 0 0 H ${r.width} V ${r.height} H 0 Z`,
      // A tile's picture (a grid sheet's image, QR code or sticker), with the picture's own size so it is drawn true.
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
      fontSize: x?.fontSize ?? jn(p, r.fontSize ?? l, r.width - 12, r.height - 6)
    }, relationships: { associations: [] } };
  });
}
function sn(t, e) {
  const n = e.slice(7), a = at(e), s = a !== null && t.cards.find((i) => i.id === a);
  if (s) return `${s.label} start, ${L(t, z(t).get(s.id).from)}. Left and Right move it; the end stays.`;
  if (t.budget && (n === "_first" || n === "_last")) {
    const i = n === "_first" ? t.lanes[0] : t.lanes.at(-1);
    return `Budget ${n === "_first" ? "start" : "end"}, total ${Yt(t.budget.total, t.budget.currency)}. ${n === "_first" ? "Left" : "Right"} grows it, ${n === "_first" ? "Right" : "Left"} shrinks it, by ${O(t.budget.step, t.budget.currency)}; ${i.label} gains or gives first.`;
  }
  if (n === "_first" && t.clock) return `First day, ${dt(t.clock.origin, 0)}. Left and Right move it; every task keeps its dates.`;
  if (n === "_last" && t.hiring && t.clock) return `Last week, to ${dt(t.clock.origin, t.hiring.weeks * 7 - 1)} (${t.hiring.weeks} weeks). Left and Right move it a week.`;
  if (n === "funding" && t.hiring?.funding && t.clock) return `Funding round, ${dt(t.clock.origin, t.hiring.funding.day)}. Left and Right move it a week.`;
  if (n === "launch") return t.clock ? `${U(t).charAt(0).toUpperCase() + U(t).slice(1)}, ${L(t, t.launch.day)}. Left and Right move it.` : `Launch day, day ${t.launch?.day}. Left and Right move it.`;
  const c = t.cards.find((i) => i.id === n);
  if (c) return `${c.label} length, ${c.duration} days. Left and Right change it.`;
  const l = t.lanes.findIndex((i) => i.id === n);
  return l >= 0 && t.lanes[l + 1] ? `Divider between ${t.lanes[l].label} and ${t.lanes[l + 1].label}. Left and Right move money.` : null;
}
const rn = "#c2410c", ot = "handle-_first", lt = "handle-_last", Yn = 32, Pt = 44, st = 20, Jn = (t, e) => t ? 0 : Math.min(22, Math.max(4, Math.floor(e / 3)));
function E(t, e = {}) {
  const n = !!e.narrow, a = t.kind === "hiring-plan", s = z(t), c = !a && Ot(t) && t.cards.some((k) => k.override), l = a ? t.hiring.weeks * 7 : Ot(t) ? Math.max(t.launch.day, c ? Math.max(...[...s.values()].map((k) => Math.ceil(k.to))) : 0) : Math.ceil(t.launch.day * 4 / 3), i = _n(t), o = [], h = /* @__PURE__ */ new Map(), r = n ? 8 : 168, y = n ? 88 : r + 40, u = n ? Math.max(300, e.width ?? 390) : Math.max(720, e.width ?? 1200), f = e.dayWidth ? Math.max(u, Math.ceil(y + l * e.dayWidth)) : u, g = e.maxWidth !== void 0 && f > e.maxWidth ? Math.max(u, Math.floor(e.maxWidth)) : f, d = e.dayWidth && g === f ? e.dayWidth : (g - y) / l, x = (k) => I[t.lanes.findIndex((M) => M.id === k) % I.length], p = (k, M) => {
    const _ = t.cards.find((X) => X.id === k), R = s.get(k), W = { x: r + R.from * d, y: M, width: (R.to - R.from) * d, height: n ? Pt : Yn };
    h.set(k, W);
    const K = i.has(k);
    if (o.push({
      name: "card-" + k,
      ...W,
      text: n ? "" : a ? _.label : `${_.label} · ${_.duration}d`,
      fill: K ? "#fde3d7" : n ? x(_.laneId) : a ? $(x(_.laneId), 0.45) : "#fffdf6",
      line: K || R.critical && !a ? rn : "#667872",
      lineWidth: K || R.critical && !a ? 2.5 : 1,
      fontSize: 13
    }), !(a && n)) {
      const X = Jn(n, W.width), ct = n ? 44 : 22, St = W.y + W.height / 2 - 22, Rt = n ? Math.max(-12, W.x - ct) : W.x - ct;
      o.push({ name: zn(k), x: Rt, y: St, width: Math.max(24, W.x + X - Rt), height: 44 }), o.push({ name: "handle-" + k, x: W.x + W.width - X, y: St, width: X + ct, height: 44 });
    }
  };
  let m, S, v;
  if (n) {
    const k = (g - 16 - 8 * (t.lanes.length - 1)) / t.lanes.length;
    t.lanes.forEach((M, _) => {
      const R = 8 + _ * (k + 8);
      o.push({ name: "column-" + M.id, x: R, y: 30, width: k, height: 72, fill: $(x(M.id), 0.6), line: $(x(M.id), 0.1) }), o.push({ name: "lane-" + M.id, x: R + 4, y: 34, width: k - 8, height: 28, text: M.label, fill: x(M.id), fontSize: 14 }), o.push({ name: "caption-" + M.id, x: R + 4, y: 64, width: k - 8, height: 34, text: "", fill: "transparent", lineWidth: 0, fontSize: 11 });
    }), v = 124, S = 130, m = 138;
    for (const M of t.cards)
      p(M.id, m + st), m += Pt + st;
  } else {
    v = 48, S = 56, m = S;
    for (const k of t.lanes) {
      const M = t.cards.filter((R) => R.laneId === k.id), _ = Math.max(92, M.length * 44 + 20);
      o.push({ name: "column-" + k.id, x: 0, y: m, width: g, height: _, fill: $(x(k.id), 0.65), line: $(x(k.id), 0.1) }), o.push({ name: "lane-" + k.id, x: 8, y: m + 8, width: r - 24 - nt, height: 32, text: k.label, fill: x(k.id), fontSize: 15 }), o.push({ name: "caption-" + k.id, x: 8, y: m + 44, width: r - 24, height: 40, text: "", fill: "transparent", lineWidth: 0, fontSize: 13 }), M.forEach((R, W) => p(R.id, m + 10 + W * 44)), m += _ + 4;
    }
  }
  return a ? t.hiring.funding && !n && o.push({ name: "handle-funding", x: r + t.hiring.funding.day * d - 22, y: 4, width: 44, height: 44 }) : o.push({ name: "handle-launch", x: r + t.launch.day * d - 22, y: n ? 104 : 4, width: 44, height: 44 }), t.clock && !(a && n) && o.push({ name: ot, x: r - 22, y: n ? 104 : 8, width: 44, height: 44 }), a && !n && o.push({ name: lt, x: r + l * d - 22, y: 8, width: 44, height: 44 }), { parts: o, width: g, height: m + 8, narrow: n, x0: r, dayW: d, gridTop: S, axisY: v, bars: h };
}
function Zn(t, e, n) {
  for (const a of e.parts) a.name.startsWith("caption-") && (a.text = n(a.name.slice(8)));
  return e;
}
function qn(t, e, n = !1) {
  const a = t.x + t.width, s = Math.max(t.x + 4, a - 10), c = e.y + e.height / 2 > t.y + t.height / 2, l = c ? t.y + t.height : t.y, i = e.y + e.height / 2;
  if (n) {
    const o = e.x + Math.min(6, e.width / 2), h = c ? e.y : e.y + e.height, r = c ? h - st / 2 : h + st / 2;
    return { d: `M ${s} ${l} V ${r} H ${o} V ${h}`, arrow: { x: o, y: h, angle: c ? 90 : -90, note: { x: e.x - 6, y: i - 14 } } };
  }
  return { d: `M ${s} ${l} V ${i} H ${e.x}`, arrow: { x: e.x, y: i, angle: 0 } };
}
const Qn = (t, e = !1) => Math.ceil(t.length * 13 * (e ? 0.6 : 0.56));
function bn(t, e) {
  const n = E(t, e.layout), a = t.kind === "hiring-plan", s = z(t), c = Math.round((n.width - (n.narrow ? 88 : n.x0 + 40)) / n.dayW), l = Zt(t), i = [];
  if (l?.workdays)
    for (let u = 0; u < c; u++) $t(l.origin, u) === 6 && i.push({ t: "rect", x: n.x0 + u * n.dayW, y: n.gridTop, w: 2 * n.dayW, h: n.height - 8 - n.gridTop, color: n.narrow ? w.canvasTrack : w.track, opacity: 0.7 });
  for (const u of t.behaviour?.rules ?? []) if (l && u.on && u.kind === "blackout") {
    const f = gt(l.origin, u.start), g = gt(l.origin, u.end) + 1, d = n.x0 + Math.max(0, f) * n.dayW, x = (Math.min(c, g) - Math.max(0, f)) * n.dayW;
    if (x <= 0) continue;
    i.push({ t: "rect", x: d, y: n.gridTop, w: x, h: n.height - 8 - n.gridTop, color: w.refuse, opacity: 0.12 });
    for (let p = d; p < d + x; p += 10) i.push({ t: "line", x1: p, y1: n.gridTop, x2: Math.min(d + x, p + 10), y2: n.gridTop + 10, color: w.refuse, width: 0.6 });
    i.push({ t: "text", x: d + 3, y: n.gridTop + 22, text: u.label + " · " + B(u.start) + "–" + B(u.end), color: w.refuse, size: 11, bold: !0 });
  }
  for (let u = 0; u <= c; u++) {
    const f = n.x0 + u * n.dayW, g = l ? $t(l.origin, u) === 1 : u % 7 === 0;
    if (!g && n.dayW < 6) continue;
    i.push({ t: "line", x1: f, y1: n.gridTop, x2: f, y2: n.height - 8, color: n.narrow ? g ? w.canvasWeek : w.canvasFaint : g ? w.week : w.faint, width: g ? 1 : 0.5 });
    const d = a && l && N(l.origin, u).slice(8) <= "07" && g, x = l ? a ? d ? B(N(l.origin, u)).replace(/ \d+$/, "") : "" : B(N(l.origin, u)) : (n.narrow ? "W" : "Week ") + (u / 7 + 1);
    g && x && (!l || a || n.dayW * 7 > 44) && i.push({ t: "text", x: f + 3, y: n.axisY, text: x, color: w.canvasInk, size: 12 });
  }
  const o = new Set(En(t).map((u) => u.from + ">" + u.to));
  for (const u of t.cards) {
    for (const x of u.dependsOn ?? []) {
      const p = n.bars.get(x), m = n.bars.get(u.id);
      if (!p || !m) continue;
      const S = s.get(x).critical && s.get(u.id).critical, v = t.cards.find((M) => M.id === x).label, k = o.has(x + ">" + u.id);
      i.push({
        t: "path",
        ...qn(p, m, n.narrow),
        color: k ? w.refuse : S ? rn : w.ink,
        width: k || S ? 2 : 1.5,
        ...k && { dash: "5 4", role: "broken-" + x + "-" + u.id },
        unlink: { cardId: u.id, waitsOn: x, label: k ? `Remove the link: ${u.label} waits on ${v}, and starts before it ends` : `Remove the link: ${u.label} waits on ${v}` }
      });
    }
    const f = Vt(u), g = s.get(u.id), d = n.bars.get(u.id);
    if (a) {
      const x = t.hiring.bands.find((S) => S.id === u.band), p = d.x + d.width, m = n.x0 + c * n.dayW;
      m > p && i.push({ t: "rect", x: p, y: d.y + d.height / 2 - 3, w: m - p, h: 6, rx: 3, color: w.bar, opacity: 0.45 }), i.push({
        t: "text",
        x: n.narrow ? 8 : Math.min(p + 6, m - 120),
        y: n.narrow ? d.y - 6 : d.y + d.height / 2 - 6,
        text: (n.narrow ? u.label + " · " : "") + "starts " + B(N(l.origin, Qt(t, u.id))) + (x ? " · " + O(x.monthly, t.hiring.currency) + "/mo" : "") + (f ? " · " + f : ""),
        color: f ? C.ink : w.ink,
        size: 12,
        role: "start-" + u.id
      });
      continue;
    }
    if (n.narrow) {
      const x = `${u.label} · ${u.duration}d` + (f ? " · moved anyway" : ""), p = Qn(x, g.critical), m = d.x + 2 + p <= n.width - 8;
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
  if (l && !(a && n.narrow) && i.push({ t: "rect", x: n.x0 - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: w.ink, opacity: 0.7, role: "edge-first" }), a && !n.narrow && i.push({ t: "rect", x: n.x0 + c * n.dayW - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: w.ink, opacity: 0.7, role: "edge-last" }), e.boardFocused && l) {
    const u = n.height + 2;
    i.push({ t: "text", x: n.x0, y: u, text: "Starts " + L(t, 0), color: w.accept, size: 11, bold: !0, anchor: "start", role: "span-start" });
    const f = a ? "Ends " + L(t, t.hiring.weeks * 7 - 1) : U(t).charAt(0).toUpperCase() + U(t).slice(1) + " " + L(t, t.launch.day), g = n.x0 + (a ? c : t.launch.day) * n.dayW;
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
    const u = Fn(t), f = t.behaviour?.rules.find((x) => x.on && x.kind === "deadline"), g = f && f.kind === "deadline" && u < f.floor;
    i.push({
      t: "text",
      x: n.narrow ? 8 : n.x0,
      y: n.narrow ? 18 : 20,
      text: "Runway with these hires: " + Bn(u),
      color: g || e.refused ? w.refuse : w.canvasInk,
      size: 14,
      bold: !0,
      role: "header"
    });
    const d = t.hiring.funding;
    if (d && d.day <= c) {
      const x = n.x0 + d.day * n.dayW;
      i.push({ t: "line", x1: x, y1: 26, x2: x, y2: n.height - 8, color: w.accept, width: 2, dash: "6 4" }), n.narrow || i.push({ t: "rect", x: x - 4, y: 26, w: 8, h: 18, rx: 4, color: w.accept }), i.push({ t: "text", x: Math.max(x + 8, n.narrow ? 8 : n.x0 + 330), y: n.narrow ? 40 : 20, text: "Round +" + O(d.amount, t.hiring.currency) + " · " + B(N(l.origin, d.day)), color: w.accept, size: 12, bold: !0 });
    }
    if (n.narrow && i.push({ t: "text", x: 8, y: 58, text: "Read-only here: say a change in the chat.", color: w.ink, size: 12 }), e.clamp) {
      const x = n.parts.find((p) => p.name === e.clamp.name);
      x && i.push(...Ft(n, i, e.clamp.text, x, e.view));
    }
    return i;
  }
  const h = n.x0 + t.launch.day * n.dayW;
  i.push({ t: "line", x1: h, y1: n.narrow ? 112 : 26, x2: h, y2: n.height - 8, color: w.launch, width: 2, dash: "6 4" }), i.push({ t: "rect", x: h - 4, y: n.narrow ? 112 : 26, w: 8, h: 18, rx: 4, color: w.launch });
  const r = bt(t), y = Math.max(0, ...[...s.values()].map((u) => u.to));
  if (i.push({
    t: "text",
    x: n.narrow ? 8 : n.x0,
    y: n.narrow ? 18 : 20,
    text: l ? "Done " + L(t, Math.ceil(y) - 1) + " · " + U(t) + " " + L(t, t.launch.day) : `Done day ${r} · launch day ${t.launch.day}`,
    color: e.refused ? w.refuse : w.canvasInk,
    size: 14,
    bold: !0,
    role: "header"
  }), e.clamp) {
    const u = n.parts.find((f) => f.name === e.clamp.name);
    u && i.push(...Ft(n, i, e.clamp.text, u, e.view));
  }
  return i;
}
const tt = 13, Et = 16, on = (t, e) => t * (e ? 0.64 : 0.6), te = (t, e) => t.x + t.w <= e.x || e.x + e.w <= t.x || t.y + t.h <= e.y || e.y + e.h <= t.y;
function ne(t) {
  const e = t.size ?? 13, n = t.text.length * on(e, t.bold);
  return { x: t.anchor === "end" ? t.x - n : t.anchor === "middle" ? t.x - n / 2 : t.x, y: t.y - e, w: n, h: e * 1.3 };
}
function ee(t, e) {
  const n = [];
  for (const a of t.split(/\s+/).filter(Boolean)) {
    const s = n.at(-1);
    s !== void 0 && s.length + 1 + a.length <= e ? n[n.length - 1] = s + " " + a : n.push(a);
  }
  return n;
}
let ft = null;
function Ft(t, e, n, a, s) {
  const c = [...t.bars.values()].map((p) => ({ x: p.x - 4, y: p.y - 3, w: p.width + 8, h: p.height + 6 }));
  for (const p of e)
    p.t === "text" ? c.push(ne(p)) : p.t === "rect" && c.push({ x: p.x - 2, y: p.y - 2, w: p.w + 4, h: p.h + 4 });
  let l = t.narrow ? 6 : t.x0 + 2, i = t.width - 4, o = t.gridTop + 2, h = t.height - 6;
  s && Math.min(i, s.x + s.width - 8) - Math.max(l, s.x + 8) >= 160 && (l = Math.max(l, s.x + 8), i = Math.min(i, s.x + s.width - 8), Math.min(h, s.y + s.height - 8) - Math.max(o, s.y + 8) >= 40 && (o = Math.max(o, s.y + 8), h = Math.min(h, s.y + s.height - 8)));
  const r = { x: a.x + a.width / 2, y: a.y + a.height / 2 }, y = JSON.stringify([n, r, l, i, o, h, c.map((p) => [p.x, p.y, p.w, p.h].map(Math.round))]);
  if (ft?.key === y) return ft.shapes;
  const u = on(tt, !0), f = Math.floor((i - l) / u), g = /* @__PURE__ */ new Map();
  for (const p of [1, 0.75, 0.6, 0.5, 0.42, 0.36]) {
    const m = ee(n, Math.max(8, Math.floor(f * p)));
    m.length <= 4 && g.set(m.join(`
`), m);
  }
  let d = null;
  for (const p of g.values()) {
    const m = Math.max(...p.map((v) => v.length)) * u, S = p.length * Et + 2;
    if (!(m > i - l))
      for (let v = o; v + S <= h; v += 3)
        for (let k = l; k + m <= i; k += 6) {
          const M = { x: k, y: v, w: m, h: S }, _ = Math.max(M.x - r.x, 0, r.x - (M.x + M.w)), R = Math.max(M.y - r.y, 0, r.y - (M.y + M.h)), W = Math.hypot(_, R) + (p.length - 1) * 24;
          d && W >= d.score || c.every((K) => te(M, K)) && (d = { box: M, lines: p, score: W });
        }
  }
  const x = d ? [{ t: "text", x: d.box.x, y: d.box.y + tt - 1, text: n, lines: d.lines, lineHeight: Et, color: w.refuse, size: tt, bold: !0, role: "clamp" }] : [{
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
  const a = (c, l) => Math.round(c / l) * l, s = { ...t, cards: t.cards.map((c) => {
    const l = c.id === n ? e : 1, i = { ...c, duration: Math.max(l, a(c.duration, l)), lag: Math.max(0, a(c.lag ?? 0, l)) };
    return i.lag || delete i.lag, i;
  }) };
  return t.launch && (s.launch = { ...t.launch, day: Math.round(t.launch.day) }), t.hiring?.funding && (s.hiring = { ...t.hiring, funding: { ...t.hiring.funding, day: Math.round(t.hiring.funding.day) } }), s;
}, Bt = (t) => !!t.behaviour || t.kind === "hiring-plan";
function ie(t, e, n) {
  if (n !== "l" && n !== "L") return null;
  const a = /^card-(.+)$/.exec(e), s = a && t.cards.find((i) => i.id === a[1]);
  if (!s) return null;
  const c = (i) => t.cards.find((o) => o.id === i)?.label ?? i, l = [
    ...an(t, s.id).map((i) => ({
      said: `${s.label} waits on ${c(i)}`,
      edits: [{ kind: "link_tasks", card: { id: s.id }, waitsOn: { id: i } }]
    })),
    ...(s.dependsOn ?? []).map((i) => ({
      said: `${s.label} stops waiting on ${c(i)}`,
      edits: [{ kind: "unlink_tasks", card: { id: s.id }, waitsOn: { id: i } }]
    }))
  ];
  return l.length ? l : `${s.label} has no task it can wait on.`;
}
function ae(t, e, { key: n, shiftKey: a }) {
  if (n !== "ArrowLeft" && n !== "ArrowRight") return null;
  const s = (n === "ArrowLeft" ? -1 : 1) * Q(t);
  if (e === "handle-launch") return [{ kind: "set_launch_day", day: t.launch.day + Math.sign(s) }];
  if (e === "handle-funding") return [{ kind: "set_funding", day: t.hiring.funding.day + Math.sign(s) * 7 }];
  if (e === ot && t.clock) return [{ kind: "set_plan_start", start: N(t.clock.origin, Math.sign(s) * (t.kind === "hiring-plan" || Math.abs(s) > 1 ? 7 : 1)) }];
  if (e === lt && t.hiring) return [{ kind: "set_plan_weeks", weeks: t.hiring.weeks + Math.sign(s) }];
  const c = at(e), l = c !== null && t.cards.find((h) => h.id === c);
  if (l) return [{ kind: "set_task", card: { id: l.id }, duration: l.duration - s, lag: (l.lag ?? 0) + s }];
  const i = /^(card|handle)-(.+)$/.exec(e), o = i && t.cards.find((h) => h.id === i[2]);
  return o ? a || i[1] === "handle" ? [{ kind: "set_task", card: { id: o.id }, duration: o.duration + s }] : [{ kind: "set_task", card: { id: o.id }, lag: (o.lag ?? 0) + s }] : null;
}
const pt = {
  laneCues: !1,
  notes(t, e, n, a) {
    return vt(pt.places(t, e).parts, t, n, a);
  },
  editsBetween: Z,
  label: sn,
  places(t, e) {
    const n = Zn(t, E(t, e), (a) => {
      const s = t.cards.filter((l) => l.laneId === a), c = z(t);
      return t.kind === "hiring-plan" ? s.length + (s.length === 1 ? " hire" : " hires") : `${s.length} ${s.length === 1 ? "task" : "tasks"} · ${s.filter((l) => c.get(l.id).critical).length} on the critical path`;
    });
    return { parts: n.parts, width: n.width, height: n.height };
  },
  layer: (t) => wt(t, bn),
  chooser(t, e, n, a = {}) {
    const s = t.cards.findIndex((c) => c.id === e);
    return s < 0 ? null : t.kind === "hiring-plan" && a.narrow ? () => t : (Bt(t) ? le : ge)(t, e, s, an(t, e), n, a);
  },
  refusalAt(t, e, n, a, s) {
    const c = E(t, s);
    for (const g of t.cards) {
      if (g.id === e || !rt(c.bars.get(g.id), a)) continue;
      const d = Jt(t, e, g.id);
      return d ? { laneId: g.laneId, reason: d } : null;
    }
    const l = t.cards.find((g) => g.id === e), i = (l.lag ?? 0) + Math.round((a.x - n.x - c.bars.get(e).x) / c.dayW), o = (g) => {
      const d = { kind: "set_task", card: { id: e }, lag: g };
      return { edit: d, to: mt(t, d) };
    }, h = Q(t), r = z(t).get(e).start - (l.lag ?? 0), y = (g) => Math.max(g, -r);
    if (Bt(t)) {
      const g = z(t).get(e), d = Math.round(g.from + (a.x - n.x - c.bars.get(e).x) / c.dayW), x = (l.lag ?? 0) + Sn(Zt(t)).idx(d) - g.start, p = y(Math.round(x / h) * h);
      if (p < -h && l.dependsOn?.length) return { laneId: l.laneId, reason: At(t, e, p), override: o(p) };
      const m = qt(t, e, { lag: Math.max(0, p) });
      return typeof m == "string" ? { laneId: l.laneId, reason: m, lands: !0, override: o(Math.max(0, p)) } : null;
    }
    const u = y(Math.round(i / h) * h);
    if (u < -h && l.dependsOn?.length) return { laneId: l.laneId, reason: At(t, e, u), override: o(u) };
    const f = Rn(t, { cardId: e, field: "lag" });
    return i > f.max ? { laneId: l.laneId, reason: Wn(G(t, { cardId: e, field: "lag" }, i), e) ?? f.reasons.max, override: o(i) } : null;
  },
  handleDrag(t, e, n, a) {
    const s = E(t, a);
    if (t.kind === "hiring-plan" && a.narrow) return null;
    const c = at(e);
    if (c !== null) return t.cards.some((i) => i.id === c) ? Dt(t, c, "start", n, s, e) : null;
    const l = e.slice(7);
    return t.cards.some((i) => i.id === l) ? Dt(t, l, "end", n, s, e) : e === "handle-launch" ? ce(t, n, s, a) : e === "handle-funding" && t.hiring?.funding ? ue(t, n, s) : e === ot && t.clock ? he(t, n, s, a) : e === lt && t.hiring ? de(t, n, s, a) : null;
  },
  // A note let go over the days starts its task on the day under it; on the team names, or on a phone (rows, not days), at the start.
  noteDay(t, e, n) {
    const a = E(t, n);
    return a.narrow || e.x < a.x0 ? null : (e.x - a.x0) / a.dayW;
  },
  keyEdit: ae,
  overrideWords: mt,
  keyChoices: ie,
  cardKeys: "Left and Right move it a day, Shift changes its length, L chooses what it waits on.",
  cardOfPart(t, e) {
    const n = at(e) ?? /^(?:card|handle)-(.+)$/.exec(e)?.[1] ?? null;
    return n !== null && t.cards.some((a) => a.id === n) ? n : null;
  }
};
function Dt(t, e, n, a, s, c) {
  const l = s.parts.find((i) => i.name === c);
  return l ? (i) => {
    const o = Ln(t, e, n, (i.x - a.x - l.x) / s.dayW);
    if (o.next) return { next: o.next, ...o.reason && { clampedReason: o.reason } };
    const h = o.values.lag, r = se(t, e, h) + re(t, e, h, o.values.duration) - 1;
    return {
      next: oe(t, e, o.values) ?? t,
      clampedReason: o.refusal,
      refusal: o.refusal,
      override: {
        edit: { kind: "set_task", card: { id: e }, lag: h, duration: o.values.duration },
        to: n === "start" || t.kind === "hiring-plan" ? mt(t, { kind: "set_task", card: { id: e }, lag: h, duration: o.values.duration }) : "to end " + L(t, r)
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
  return t.kind === "hiring-plan" && t.clock ? "to start work " + L(s, Qt(s, a.id)) + " (recruiting from " + L(s, c.from) + ")" : (e.lag === void 0 || e.lag === (a.lag ?? 0)) && e.duration !== void 0 && e.duration !== a.duration ? "to end " + L(s, c.to - 1) : "to start " + L(s, c.from);
}
function se(t, e, n) {
  return z(G(t, { cardId: e, field: "lag" }, n)).get(e).from;
}
function re(t, e, n, a) {
  const s = z(G(G(t, { cardId: e, field: "lag" }, n), { cardId: e, field: "duration" }, a)).get(e);
  return s.to - s.from;
}
function oe(t, e, n) {
  const a = t.cards.find((o) => o.id === e), s = Q(t), c = a.lag ?? 0, l = a.duration ?? 1, i = (o, h) => Math.sign(h - o) * s;
  for (let o = { ...n }; o.lag !== c || o.duration !== l; ) {
    if (o.lag !== c) {
      const r = i(o.lag, c);
      o = { lag: o.lag + r, duration: o.duration - r };
    } else o = { lag: c, duration: o.duration + i(o.duration, l) };
    const h = qt(t, e, { lag: o.lag, duration: o.duration });
    if (typeof h != "string") return h;
  }
  return null;
}
function le(t, e, n, a, s, c) {
  const l = Q(t), i = Tn(t), o = t.cards[n].laneId, h = (d) => {
    if (!i) return d;
    const x = Pn(t, d, /* @__PURE__ */ new Set([e]));
    return typeof x == "string" ? d : x;
  }, r = (d) => h(et(d, l, e)), y = (d) => Y(E(h(d), c).parts, a.map((x) => "card-" + x)), f = (c.narrow ? [o] : t.lanes.map((d) => d.id)).flatMap((d) => $n(t, e, "lag", d === o ? void 0 : d).map((x) => ({ laneId: d, run: x })));
  if (!f.length) return () => t;
  const g = J(t, "card-" + e, s, y, (d, x) => {
    const p = d.closest(f.map(({ laneId: m, run: [S, v] }) => d.vary(
      { ...x, cards: x.cards.map((k, M) => M === n ? { ...k, laneId: m, lag: Math.min(v, Math.max(S, k.lag ?? 0)) } : k) },
      Gt("cards", n, "lag"),
      { constraint: (k) => [Kt(k.cards[n].lag ?? 0, S - 0.49), Xt(k.cards[n].lag ?? 0, v + 0.49)] }
    ))).withBranchTransition(100);
    return a.length ? d.closest(a.map((m) => d.dropTarget("target-" + m, tn(x, e, m)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(p).withBranchTransition(120).onDrop(r) : p.onDrop(r);
  });
  return g ? (d) => r(g(d)) : null;
}
function ce(t, e, n, a) {
  const s = n.parts.find((l) => l.name === "handle-launch");
  if (!s) return null;
  const c = { ...a, dayWidth: n.dayW };
  return (l) => {
    const i = Tt(t, t.launch.day + Math.round((l.x - e.x - s.x) / n.dayW));
    if (i.next) return { next: i.next, layout: c, ...i.reason && { clampedReason: i.reason } };
    let o = t;
    const h = Math.sign(t.launch.day - i.day);
    for (let r = i.day + h; h && r !== t.launch.day; r += h) {
      const y = Tt(t, r);
      if (y.next) {
        o = y.next;
        break;
      }
    }
    return { next: o, layout: c, clampedReason: i.refusal, refusal: i.refusal };
  };
}
function he(t, e, n, a) {
  const s = n.parts.find((l) => l.name === ot);
  if (!s) return null;
  const c = { ...a, dayWidth: n.dayW };
  return (l) => {
    const i = An(t, (l.x - e.x - s.x) / n.dayW);
    return i.next ? { next: i.next, layout: c } : { next: t, layout: c, clampedReason: i.refusal, refusal: i.refusal };
  };
}
function de(t, e, n, a) {
  const s = n.parts.find((i) => i.name === lt);
  if (!s) return null;
  const c = { ...a, dayWidth: n.dayW }, l = t.hiring.weeks;
  return (i) => {
    const o = l + Math.round((i.x - e.x - s.x) / n.dayW / 7), h = On(t, o);
    return h ? { next: t, layout: c, clampedReason: h, refusal: h } : { next: { ...t, hiring: { ...t.hiring, weeks: o } }, layout: c };
  };
}
function ue(t, e, n) {
  const a = n.parts.find((o) => o.name === "handle-funding");
  if (!a) return null;
  const s = t.hiring.funding.day, c = Q(t), l = t.hiring.weeks * 7, i = (o) => ({ ...t, hiring: { ...t.hiring, funding: { ...t.hiring.funding, day: o } } });
  return (o) => {
    const h = s + Math.round((o.x - e.x - a.x) / n.dayW / c) * c, r = Math.min(l, Math.max(0, h)), y = fe(t, i(r));
    return y ? { next: t, clampedReason: y, refusal: y } : { next: i(r), ...r !== h && { clampedReason: r > h ? "The round closes on the plan’s first day at the earliest." : "The round closes within the plan’s " + t.hiring.weeks + " weeks." } };
  };
}
function fe(t, e) {
  const n = t.behaviour ? Cn(t, e) : null;
  return n && "refused" in n ? n.refused.sentence : null;
}
function ge(t, e, n, a, s, c) {
  const l = t.launch.day, i = (h) => Y(E(h, c).parts, a.map((r) => "card-" + r)), o = J(t, "card-" + e, s, i, (h, r) => {
    const y = c.narrow ? r.lanes.filter((f) => f.id === r.cards[n].laneId) : r.lanes, u = h.closest(y.map((f) => h.vary(
      { ...r, cards: r.cards.map((g, d) => d === n ? { ...g, laneId: f.id, lag: g.lag ?? 0 } : g) },
      Gt("cards", n, "lag"),
      { constraint: (g) => [Kt(g.cards[n].lag ?? 0, -1e-3), Xt(bt(g), l + 1e-3)] }
    )));
    return a.length ? h.closest(a.map((f) => h.dropTarget("target-" + f, tn(r, e, f)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(u).withBranchTransition(120).onDrop((f) => et(f)) : u.onDrop((f) => et(f));
  });
  return o ? (h) => et(o(h)) : null;
}
const D = 76;
function P(t, e = {}) {
  const n = !!e.narrow, a = [], s = t.lanes.map((r) => t.cards.filter((y) => y.laneId === r.id).length), c = (r) => t.lanes[r].role === "won" ? "#bfe3cf" : t.lanes[r].role === "lost" ? "#e4dcdc" : I[r % I.length], l = (r) => ut(t, t.lanes[r].id) ? { fill: C.fill, line: C.line, lineWidth: 2 } : { fill: $(c(r), 0.6), line: $(c(r), 0.1) }, i = (r) => ut(t, t.lanes[r].id) ? { ink: C.ink } : {};
  let o, h;
  if (n) {
    o = Math.max(300, e.width ?? 390);
    let r = D;
    t.lanes.forEach((y, u) => {
      const f = t.cards.filter((p) => p.laneId === y.id && p.override).length, g = 138 + (s[u] + 1) * 64 + f * 18;
      a.push({ name: "column-" + y.id, x: 2, y: r, width: o - 4, height: g, ...l(u) });
      const d = Math.floor((o - 16) * 0.36);
      a.push({ name: "lane-" + y.id, x: 8, y: r + 6, width: d, height: Lt, text: y.label, fill: c(u), fontSize: 15 }), a.push({ name: "caption-" + y.id, x: 8 + d + nt, y: r + 6, width: o - 16 - d - nt, height: 56, text: zt(t, y.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...i(u) });
      let x = r + 114;
      for (const p of t.cards.filter((m) => m.laneId === y.id)) {
        const m = p.override ? 18 : 0;
        a.push({ name: "card-" + p.id, x: 8, y: x, width: o - 16, height: 56 + m, text: Nt(t, p.id), fontSize: 15 }), x += 64 + m;
      }
      r += g + 10;
    }), h = r;
  } else {
    const y = Math.max(...s), u = t.lanes.some((g) => ut(t, g.id)) ? 24 : 0, f = 148 + u + (y + 1) * 88;
    t.lanes.forEach((g, d) => {
      const x = d * 244;
      a.push({ name: "column-" + g.id, x: x + 2, y: D, width: 240, height: f, ...l(d) }), a.push({ name: "lane-" + g.id, x: x + 8, y: D + 6, width: 228 - nt, height: Lt, text: g.label, fill: c(d), fontSize: 16 }), a.push({ name: "caption-" + g.id, x: x + 8, y: D + 48, width: 228, height: 48 + u, text: zt(t, g.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...i(d) }), t.cards.filter((p) => p.laneId === g.id).forEach((p, m) => a.push({ name: "card-" + p.id, x: x + 8, y: D + 148 + u + m * 88, width: 228, height: 76, text: Nt(t, p.id), fontSize: 15 }));
    }), o = t.lanes.length * 244, h = D + f;
  }
  return a.push({ name: "gauge-forecast", x: 0, y: 0, width: Math.min(o, 520), height: 34, text: Vn(t), fill: "transparent", lineWidth: 0, fontSize: 17 }), a.push({ name: "handle-target", x: V(t, e, o) - 22, y: 27, width: 44, height: 44 }), { parts: a, width: o, height: h };
}
const q = (t, e = {}) => e.gaugeScale ?? Math.max(t.forecast.target * 1.25, kt(t)), V = (t, e, n) => 4 + (n - 8) * t.forecast.target / q(t, e);
function yt(t) {
  for (const e of [1e3, 5e3, 1e4, 5e4, 1e5, 5e5, 1e6, 5e6, 1e7]) if (e * 100 >= t) return e;
  return 5e7;
}
function xe(t, e, { key: n }) {
  if (e !== "handle-target" || n !== "ArrowLeft" && n !== "ArrowRight") return null;
  const a = yt(q(t));
  return [{ kind: "set_target", amount: Math.max(a, t.forecast.target + (n === "ArrowLeft" ? -a : a)) }];
}
function Nt(t, e) {
  const n = t.cards.find((a) => a.id === e);
  return en(n.amount === void 0 ? n.label + `
no amount yet` : n.label + `
` + O(n.amount, t.forecast.currency), n);
}
function pe(t, e) {
  const { width: n } = P(t, e.layout), a = t.forecast.target, s = kt(t), c = q(t, e.layout), l = Math.max(n - 8, (n - 8) * a * 1.1 / c), i = s >= a;
  return [
    { t: "rect", x: 4, y: 42, w: l, h: 14, rx: 7, color: w.track },
    { t: "rect", x: 4, y: 42, w: (n - 8) * s / c, h: 14, rx: 7, color: i ? w.accept : w.bar },
    { t: "line", x1: V(t, e.layout, n), y1: 36, x2: V(t, e.layout, n), y2: 62, color: w.ink, width: 2 },
    { t: "rect", x: V(t, e.layout, n) - 4, y: 30, w: 8, h: 12, rx: 4, color: w.ink, role: "edge-target" },
    { t: "text", x: V(t, e.layout, n), y: 72, text: "Target " + O(a, t.forecast.currency), color: w.ink, size: 14, anchor: "middle" }
  ];
}
const me = {
  laneCues: !0,
  places: (t, e) => P(t, e),
  notes: (t, e, n, a) => vt(P(t, e).parts, t, n, a),
  editsBetween: Z,
  layer: (t) => wt(t, pe),
  chooser(t, e, n, a = {}) {
    const s = Ut(t, e).map((c) => jt(t, e, c.id));
    return s.length < 2 ? null : nn(J(t, "card-" + e, n, (c) => Y(P(c, a).parts), (c, l) => c.closest(s, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(l, { gapIn: 40, gapOut: 56 })), t, e, P(t, a).parts, s);
  },
  refusalAt(t, e, n, a, s) {
    const { parts: c } = P(t, s), l = t.cards.find((i) => i.id === e);
    for (const i of t.lanes) {
      if (i.id === l.laneId || !rt(c.find((h) => h.name === "column-" + i.id), a)) continue;
      const o = Nn(t, e, i.id);
      return o ? { laneId: i.id, reason: o, override: { edit: { kind: "move_card", card: { id: e }, lane: { id: i.id } } } } : null;
    }
    return null;
  },
  /**
   * The target's grip: dragged right it raises the target, left it lowers it, in the gauge's steps, on the scale the
   * drag started with (the gauge draws on past its end for a target held beyond it). One set_target on the drop.
   */
  handleDrag(t, e, n, a) {
    if (e !== "handle-target") return null;
    const s = P(t, a), c = s.parts.find((y) => y.name === "handle-target"), l = q(t, a), i = yt(l), o = l / (s.width - 8), h = { ...a, gaugeScale: l }, r = Dn(t, { field: "target" });
    return (y) => {
      const u = t.forecast.target + Math.round((y.x - n.x - c.x) * o / i) * i, f = Math.min(r.max, Math.max(i, u));
      return { next: { ...t, forecast: { ...t.forecast, target: f } }, layout: h, ...f !== u && { clampedReason: f < u ? r.reasons.max : "A target is at least " + O(i, t.forecast.currency) + "." } };
    };
  },
  keyEdit: xe,
  label: (t, e) => e === "handle-target" ? "Target, " + O(t.forecast.target, t.forecast.currency) + ". Left and Right change it by " + O(yt(q(t)), t.forecast.currency) + "." : null
}, A = 48, H = 960, it = 900, ye = { phone: 14, desktop: 32 }, ln = 18, j = (t, e = !1) => t.lanes.some((n) => Mt(t, n.id) > 0) ? ye[e ? "phone" : "desktop"] : 0, Ht = (t, e) => t.cards.reduce((n, a) => n + (a.laneId === e ? 64 + (a.override ? ln : 0) : 0), 0);
function T(t, e = {}) {
  const n = !!e.narrow, a = t.budget.total, s = e.gaugeScale ?? a, c = e.gaugeAnchor === "start" ? s - a : 0, l = [], i = [];
  let o, h;
  if (n) {
    o = Math.max(300, e.width ?? 390);
    let u = A + c / s * it;
    t.lanes.forEach((f, g) => {
      const d = Math.max(100 + j(t, !0) + Ht(t, f.id) + 64, f.allocation / s * it);
      i.push({ laneId: f.id, start: u, size: d }), u += d;
    }), h = u + 8;
  } else {
    let u = c / s * H;
    for (const f of t.lanes)
      i.push({ laneId: f.id, start: u, size: f.allocation / s * H }), u += f.allocation / s * H;
    o = Math.max(H, u), h = A + 100 + j(t, !1) + Math.max(...t.lanes.map((f) => Ht(t, f.id))) + 64;
  }
  t.lanes.forEach((u, f) => {
    const { start: g, size: d } = i[f], x = I[f % I.length], p = n ? { x: 2, y: g + 1, width: o - 4, height: d - 2 } : { x: g + 1, y: A, width: Math.max(4, d - 2), height: h - A }, m = { x: p.x + 5, y: p.y, width: Math.max(10, p.width - 10) }, S = Mt(t, u.id) > 0;
    l.push({ name: "column-" + u.id, ...p, ...S ? { fill: C.fill, line: C.line, lineWidth: 2 } : { fill: $(x, 0.6), line: $(x, 0.1) } });
    const v = n ? m.width * 0.36 : m.width;
    l.push({ name: "lane-" + u.id, x: m.x, y: m.y + 6, width: v, height: 32, text: u.label, fill: x, fontSize: 15 });
    const k = j(t, n), M = Kn(t, u.id).replace(" · over budget", `
over budget`);
    l.push({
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
    let _ = m.y + 100 + k;
    for (const R of t.cards.filter((W) => W.laneId === u.id)) {
      const W = R.override ? ln : 0;
      l.push({
        name: "card-" + R.id,
        x: m.x,
        y: _,
        width: m.width,
        height: 56 + W,
        text: en(R.label + `
` + O(R.amount, t.budget.currency), R),
        fontSize: 14
      }), _ += 64 + W;
    }
    if (f < t.lanes.length - 1) {
      const R = g + d;
      l.push(n ? { name: "handle-" + u.id, x: o - 96, y: R - 22, width: 88, height: 44 } : { name: "handle-" + u.id, x: R - 22, y: A - 6, width: 44, height: 48 });
    }
  });
  const r = i[0], y = i.at(-1);
  for (const [u, f] of [[cn, r.start], [hn, y.start + y.size]])
    l.push(n ? { name: u, x: o - 96, y: f - 22, width: 88, height: 44 } : { name: u, x: f - 22, y: A - 6, width: 44, height: 48 });
  return { parts: l, width: o, height: h, segments: i, narrow: n, k: (n ? it : H) / s };
}
const cn = "handle-_first", hn = "handle-_last", It = (t) => t === cn ? "start" : t === hn ? "end" : null;
function we(t, e) {
  const n = T(t, e.layout);
  t.budget.total;
  const a = [{ t: "text", x: 4, y: 28, text: Un(t), color: w.ink, size: 16, bold: !0, role: "header" }];
  t.lanes.forEach((s, c) => {
    const l = n.segments[c], i = s.allocation, o = Xn(t, s.id);
    if (n.narrow) {
      const h = l.start + 50 + j(t, !0), r = 8, y = n.width - 16;
      a.push({ t: "rect", x: r, y: h, w: y, h: 10, rx: 5, color: w.track }), a.push({ t: "rect", x: r, y: h, w: Math.min(y, y * o / i || 0), h: 10, rx: 5, color: o > i ? w.refuse : w.bar }), s.floor !== void 0 && a.push({ t: "line", x1: r + y * s.floor / i, y1: h - 4, x2: r + y * s.floor / i, y2: h + 14, color: w.ink, width: 2 });
    } else {
      const h = n.k, r = A + 86 + j(t, !1);
      a.push({ t: "rect", x: l.start + 6, y: r, w: l.size - 12, h: 10, rx: 5, color: w.track }), a.push({ t: "rect", x: l.start + 6, y: r, w: Math.max(0, Math.min(l.size - 12, (l.size - 12) * o / i || 0)), h: 10, rx: 5, color: o > i ? w.refuse : w.bar }), s.floor !== void 0 && a.push({ t: "line", x1: l.start + s.floor * h, y1: r - 6, x2: l.start + s.floor * h, y2: r + 16, color: w.ink, width: 2 }), s.cap !== void 0 && l.start + s.cap * h <= n.width && a.push({ t: "line", x1: l.start + s.cap * h, y1: r - 6, x2: l.start + s.cap * h, y2: r + 16, color: w.refuse, width: 2, dash: "3 2" });
    }
    if (c < t.lanes.length - 1) {
      const h = l.start + l.size;
      a.push(n.narrow ? { t: "line", x1: 2, y1: h, x2: n.width - 2, y2: h, color: w.ink, width: 2 } : { t: "line", x1: h, y1: A, x2: h, y2: n.height, color: w.ink, width: 2 }), a.push(n.narrow ? { t: "rect", x: n.width - 68, y: h - 4, w: 32, h: 8, rx: 4, color: w.ink } : { t: "rect", x: h - 4, y: A + 2, w: 8, h: 30, rx: 4, color: w.ink });
    }
  });
  for (const s of [n.segments[0], n.segments.at(-1)]) {
    const c = s === n.segments[0] ? s.start : s.start + s.size;
    a.push(n.narrow ? { t: "rect", x: n.width - 68, y: c - 4, w: 32, h: 8, rx: 4, color: w.ink, opacity: 0.7, role: "edge-" + (s === n.segments[0] ? "first" : "last") } : { t: "rect", x: c - 4, y: A + 2, w: 8, h: 30, rx: 4, color: w.ink, opacity: 0.7, role: "edge-" + (s === n.segments[0] ? "first" : "last") });
  }
  if (e.clamp) {
    const s = n.parts.find((c) => c.name === e.clamp.name);
    s && a.push({
      t: "text",
      x: n.narrow ? 8 : Math.min(Math.max(s.x + 22, 120), n.width - 120),
      y: n.narrow ? s.y + 8 : A - 12,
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
const dn = (t, e) => Math.round(t / e) * e, ke = {
  laneCues: !0,
  notes: (t, e, n, a) => vt(T(t, e).parts, t, n, a),
  editsBetween: Z,
  label: sn,
  places(t, e) {
    const { parts: n, width: a, height: s } = T(t, e);
    return { parts: n, width: a, height: s };
  },
  layer: (t) => wt(t, we),
  chooser(t, e, n, a = {}) {
    const s = Ut(t, e).map((c) => jt(t, e, c.id));
    return s.length < 2 ? null : nn(J(t, "card-" + e, n, (c) => Y(T(c, a).parts), (c, l) => c.closest(s).withFloating({ ghost: { opacity: 0.3 } }).whenFar(l)), t, e, T(t, a).parts, s);
  },
  refusalAt(t, e, n, a, s) {
    const { parts: c } = T(t, s), l = t.cards.find((i) => i.id === e);
    for (const i of t.lanes) {
      if (i.id === l.laneId || !rt(c.find((h) => h.name === "column-" + i.id), a)) continue;
      const o = In(t, e, i.id);
      return o ? { laneId: i.id, reason: o, override: { edit: { kind: "move_card", card: { id: e }, lane: { id: i.id } } } } : null;
    }
    return null;
  },
  handleDrag(t, e, n, a) {
    const s = It(e);
    if (s) return Me(t, s, e, n, a);
    const c = e.slice(7), l = t.lanes.findIndex((d) => d.id === c), i = t.lanes[l + 1];
    if (l < 0 || !i) return null;
    const o = Hn(t, { laneId: c }), h = t.budget.step, r = (d) => {
      const x = Math.min(o.max, Math.max(o.min, dn(d, h)));
      return Ct(t, i.id, c, x);
    }, y = T(t, a), u = y.narrow ? it / t.budget.total : H / t.budget.total, f = y.parts.find((d) => d.name === e), g = J(t, e, n, (d) => Y(T(d, a).parts), (d) => d.varyFunc([0], ([x]) => Ct(t, i.id, c, x), { constraint: (x) => [
      ...pn([o.min, x.lanes[l].allocation - t.lanes[l].allocation, o.max])
    ] }));
    return (d) => {
      const p = (y.narrow ? d.y - n.y - f.y : d.x - n.x - f.x) / u, m = g?.(d), S = m ? m.lanes[l].allocation - t.lanes[l].allocation : p, v = { next: r(S) };
      return p > o.max + h / 2 ? { ...v, clampedReason: o.reasons.max } : p < o.min - h / 2 ? { ...v, clampedReason: o.reasons.min } : v;
    };
  },
  keyEdit(t, e, { key: n }) {
    if (n !== "ArrowLeft" && n !== "ArrowRight" && n !== "ArrowUp" && n !== "ArrowDown") return null;
    const a = It(e);
    if (a) {
      const r = a === "start" ? n === "ArrowLeft" || n === "ArrowUp" : n === "ArrowRight" || n === "ArrowDown";
      return [{ kind: "set_budget_total", amount: t.budget.total + (r ? 1 : -1) * t.budget.step, edge: a }];
    }
    const s = /^handle-(.+)$/.exec(e)?.[1], c = t.lanes.findIndex((r) => r.id === s), l = t.lanes[c + 1];
    if (c < 0 || !l) return null;
    const i = n === "ArrowRight" || n === "ArrowDown", o = t.budget.step;
    return [i ? { kind: "shift_budget", from: { id: l.id }, to: { id: s }, amount: o } : { kind: "shift_budget", from: { id: s }, to: { id: l.id }, amount: o }];
  }
};
function Me(t, e, n, a, s) {
  const c = T(t, s), l = c.parts.find((y) => y.name === n);
  if (!l) return null;
  const i = t.budget.total, o = t.budget.step, h = { ...s, gaugeScale: i, ...e === "start" && { gaugeAnchor: "start" } }, r = Gn(t);
  return (y) => {
    const u = (c.narrow ? y.y - a.y - l.y : y.x - a.x - l.x) / c.k, f = i + dn(e === "end" ? u : -u, o), g = xt(t, f, e);
    if (typeof g != "string") return { next: g, layout: h };
    const d = xt(t, Math.min(r.max, Math.max(r.min, f)), e);
    return { next: typeof d == "string" ? t : d, layout: h, clampedReason: g, refusal: g };
  };
}
const un = { "launch-plan": pt, "hiring-plan": pt, pipeline: me, budget: ke };
function Le(t, e) {
  un[t] = e;
}
function Ae(t) {
  const e = un[t];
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
  ba as GRID_MAX_STAMPS,
  ts as GRID_MAX_TILES,
  ns as GRID_TRAY,
  es as MIN_CELL,
  is as PX_PER_INCH,
  Pe as amountLimits,
  Ee as amountOf,
  Ci as amountRules,
  Ks as axisAnswered,
  Xs as axisAreas,
  Vs as axisFamily,
  Us as axisHistogram,
  js as axisLimits,
  Ys as axisLocked,
  Js as axisPlace,
  Zs as axisResponse,
  qs as axisRuleKindIds,
  Qs as axisRuleSentence,
  bs as axisRules,
  tr as axisSamples,
  nr as axisSetRange,
  er as axisSnap,
  ir as axisStep,
  ar as axisText,
  sr as axisTicks,
  rr as axisValueOfX,
  or as axisX,
  Fe as bandOf,
  Pi as behaviourEditsBetween,
  as as bingoSample,
  Oe as boardLayoutFor,
  Ei as bordaOrder,
  En as brokenWaits,
  Kn as budgetCaption,
  Xn as budgetCommitted,
  Un as budgetHeader,
  ke as budgetKit,
  T as budgetLayout,
  Hn as budgetLimits,
  Mt as budgetOver,
  In as budgetRefusal,
  Fi as budgetRules,
  Bi as budgetShiftLimits,
  Di as budgetShiftRefusal,
  Gn as budgetTotalBounds,
  Ni as budgetTotalFixed,
  lr as buildAxisComponent,
  Hi as buildLearnComponent,
  pa as byOrder,
  Tn as cascadeStops,
  ss as cellAt,
  rs as cellBox,
  os as cellSize,
  ls as cellSizeProblem,
  cr as checkAxis,
  cs as checkGrid,
  Ma as checkNest,
  va as checkNestMove,
  Cn as checkTime,
  Zt as clockOf,
  hr as closenessInk,
  wt as createBoardLayer,
  Be as currencyOf,
  dt as dateName,
  De as dayFromWords,
  Sn as dayMap,
  L as dayWords,
  Ne as days,
  hs as defaultSpan,
  He as downstreamTasks,
  Ln as dragTaskEdge,
  Ie as earliestLaunch,
  Ge as edgeValues,
  dr as estimateLine,
  ur as estimateSample,
  Sa as extend,
  Ke as extendWorkshopEdits,
  ds as fits,
  us as flashcardSample,
  fs as freeCells,
  Xe as goLiveSample,
  gs as gridCaption,
  xs as gridCardText,
  ps as gridFamily,
  ms as gridFromNote,
  ys as gridNeeds,
  ws as gridNoteText,
  ks as gridOverridable,
  Ms as gridPages,
  vs as gridPrintProblems,
  Ss as gridRuleSentence,
  Rs as gridRules,
  Ws as gridSamples,
  _s as gridSheet,
  Ls as gridTileTypes,
  sn as handleLabel,
  J as headlessDrag,
  Ve as hireLagFor,
  Qt as hireStarts,
  Ue as hiringPlanRules,
  je as hiringPlanSample,
  Pn as holdOthers,
  As as inBounds,
  rt as inside,
  ma as isOrderKey,
  Va as isOrgChart,
  N as isoAt,
  Ye as isoTime,
  Ae as kitFor,
  Je as landPlanNote,
  Ze as launchDayOn,
  bt as launchFinish,
  Ot as launchHard,
  qe as launchIndex,
  E as launchLayout,
  Jt as launchLinkRefusal,
  an as launchLinkTargets,
  Wn as launchOverrun,
  Qe as launchPlanCaption,
  pt as launchPlanKit,
  Rn as launchPlanLimits,
  be as launchPlanRefusal,
  ti as launchPlanRules,
  ni as launchPlanSample,
  ei as launchTaskText,
  ii as launchTooEarly,
  w as layerInk,
  Ii as learnComponentKinds,
  $n as legalRuns,
  U as lineWord,
  O as money,
  Yt as moneyExact,
  ai as monthNames,
  Tt as moveLaunch,
  An as movePlanStart,
  Ra as nestAlias,
  Wa as nestAreas,
  Ua as nestAxes,
  _a as nestCardText,
  La as nestDepth,
  Aa as nestDrags,
  Oa as nestEmptyDrop,
  Ta as nestFamily,
  $a as nestKids,
  za as nestLegal,
  Ca as nestMeasure,
  Pa as nestMeasureWords,
  Ea as nestPlace,
  ja as nestQuadrants,
  Fa as nestRoots,
  Ba as nestRules,
  Ya as nestScores,
  Da as nestSentence,
  Na as nestSubtree,
  si as nextCardId,
  ri as nextMonday,
  oi as noteNumbers,
  C as o,
  Os as occupancy,
  gt as offsetOf,
  ya as orderBetween,
  wa as orderKeys,
  li as ownField,
  Ts as pageName,
  $s as pageSize,
  vt as partNotes,
  Y as partsGeometry,
  _n as pastTheLine,
  Gi as pipelineBoard,
  zt as pipelineCaption,
  Ki as pipelineDelight,
  kt as pipelineForecast,
  Vn as pipelineGauge,
  me as pipelineKit,
  P as pipelineLayout,
  Dn as pipelineLimits,
  Xi as pipelineOutline,
  Nn as pipelineRefusal,
  Vi as pipelineResponse,
  Ui as pipelineRules,
  ji as pipelineRun,
  ut as pipelineStageOver,
  Yi as planBudgetMove,
  ci as planDrags,
  hi as planEdit,
  di as planFixed,
  ui as planLaunchPlanMove,
  fi as planPastRule,
  Ji as planPipelineMove,
  gi as planProblem,
  xi as planProblems,
  Zi as planSamples,
  pi as planStartBy,
  On as planWeeksProblem,
  mi as planWords,
  yi as presetRules,
  zs as printSize,
  Ja as quadrantOf,
  qi as rankBoard,
  Qi as rankCompare,
  bi as rankDelight,
  ta as rankOutline,
  na as rankResponse,
  ea as rankTally,
  wi as readClock,
  ki as readNoteNumbers,
  Cs as readingOrder,
  Ps as reflow,
  Le as registerBoardKit,
  Ha as registerNestPlus,
  Mi as renamedNumbers,
  ze as renderLayerShapes,
  ia as restoreWorkshop,
  Ia as roleOf,
  vi as runwayCap,
  Si as runwayHeader,
  Fn as runwayMonths,
  Bn as runwayWords,
  aa as sampleBudget,
  Ri as sampleLaunchPlan,
  sa as samplePipeline,
  z as scheduleLaunch,
  Za as scoreBoard,
  qa as scoresIn,
  Ct as shiftBudget,
  B as shortDate,
  Q as snapStep,
  Es as spanOf,
  fr as spectrumSample,
  zn as startHandle,
  at as startHandleCard,
  Ga as tidyKeys,
  Fs as tileName,
  Bs as tileTypeOf,
  Ds as tileWords,
  Wi as timeFamily,
  _i as timeProblems,
  Li as timeRuleKindIds,
  Ai as timeSentence,
  gr as timelineSample,
  $ as tint,
  ra as treeBoard,
  oa as treeDelight,
  la as treeKeptSubtree,
  ca as treeOutline,
  ha as treeResponse,
  da as treeTruthSpoken,
  ua as truthFromKey,
  qt as tryTask,
  Ns as usedCells,
  xr as validateAxis,
  fa as validateBudget,
  Hs as validateGrid,
  Oi as validateHiringPlan,
  Ti as validateLaunchPlan,
  Ka as validateNest,
  ga as validatePipeline,
  en as w,
  At as waitsRefusal,
  $t as weekdayAt,
  $i as weekendAt,
  xt as withBudgetTotal,
  tn as withLink,
  vn as withPlanStart,
  G as withTaskValue,
  Is as worksheetSample,
  Z as workshopEditsBetween
};
