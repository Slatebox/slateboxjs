import { Vec2 as Wt, getElementPositionCheap as xn, translate as pn, dragSpecToBehavior as mn, param as Xt, moreThan as Vt, lessThan as Ut, inOrder as yn } from "./dragology.mjs";
import { workshopOverrideLine as Yt, appearanceEditsBetween as wn, appearanceLook as kn, lessonLook as Mn, roundedBox as _t, PLAIN_CARD_FILL as vn, DEFAULT_CARD_LOOK as F, cardEdge as ht, f as Sn, createBoardLayer as wt, H as nt, laneColors as I, layerInk as w, workshopDestinations as jt, workshopCandidate as Jt, L as $t } from "./workshop-model.mjs";
import { renderLayerShapes as Pe } from "./workshop-model.mjs";
import { startHandleCard as at, dayWords as $, scheduleLaunch as z, e as Qt, m as T, dateName as dt, lineWord as U, withPlanStart as Rn, offsetOf as gt, launchLinkRefusal as Zt, snapStep as q, dayMap as Wn, clockOf as qt, waitsRefusal as Lt, tryTask as bt, launchPlanLimits as _n, launchOverrun as $n, withTaskValue as G, hireStarts as tn, isoAt as N, launchHard as Tt, pastTheLine as Ln, dragTaskEdge as Tn, moveLaunch as Ot, movePlanStart as On, planWeeksProblem as An, cascadeStops as zn, legalRuns as Cn, startHandle as Pn, checkTime as En, holdOthers as Fn, weekdayAt as At, shortDate as B, brokenWaits as Bn, runwayMonths as Dn, runwayWords as Nn, launchFinish as nn, withLink as en } from "./workshop-plans.mjs";
import { a as Fe, d as Be, bandOf as De, c as Ne, dayFromWords as He, f as Ie, downstreamTasks as Ge, earliestLaunch as Ke, edgeValues as Xe, extendWorkshopEdits as Ve, goLiveSample as Ue, hireLagFor as Ye, hiringPlanRules as je, hiringPlanSample as Je, isoTime as Qe, landPlanNote as Ze, launchDayOn as qe, launchIndex as be, launchPlanCaption as ti, launchPlanRefusal as ni, launchPlanRules as ei, launchPlanSample as ii, launchTaskText as ai, launchTooEarly as si, monthNames as ri, n as oi, nextMonday as li, b as ci, o as hi, planDrags as di, planEdit as ui, planFixed as fi, planLaunchPlanMove as gi, planPastRule as xi, planProblem as pi, planProblems as mi, planStartBy as yi, planWords as wi, presetRules as ki, readClock as Mi, g as vi, r as Si, runwayCap as Ri, runwayHeader as Wi, sampleLaunchPlan as _i, timeFamily as $i, timeProblems as Li, timeRuleKindIds as Ti, timeSentence as Oi, validateHiringPlan as Ai, validateLaunchPlan as zi, weekendAt as Ci } from "./workshop-plans.mjs";
import b from "react";
import { withBudgetTotal as xt, pipelineForecast as kt, budgetOver as Mt, pipelineLimits as Hn, pipelineRefusal as In, pipelineCaption as zt, pipelineStageOver as ut, budgetLimits as Gn, budgetRefusal as Kn, budgetTotalBounds as Xn, budgetCaption as Vn, shiftBudget as Ct, budgetCommitted as Un } from "./workshop-rules.mjs";
import { amountRules as Ei, behaviourEditsBetween as Fi, bordaOrder as Bi, budgetRules as Di, budgetShiftLimits as Ni, budgetShiftRefusal as Hi, budgetTotalFixed as Ii, buildLearnComponent as Gi, learnComponentKinds as Ki, pipelineBoard as Xi, pipelineDelight as Vi, pipelineOutline as Ui, pipelineResponse as Yi, pipelineRules as ji, pipelineRun as Ji, planBudgetMove as Qi, planPipelineMove as Zi, planSamples as qi, rankBoard as bi, rankCompare as ta, rankDelight as na, rankOutline as ea, rankResponse as ia, rankTally as aa, restoreWorkshop as sa, sampleBudget as ra, samplePipeline as oa, treeBoard as la, treeDelight as ca, treeKeptSubtree as ha, treeOutline as da, treeResponse as ua, treeTruthSpoken as fa, truthFromKey as ga, validateBudget as xa, validatePipeline as pa } from "./workshop-rules.mjs";
import { GRID_MAX_STAMPS as ya, GRID_MAX_TILES as wa, GRID_TRAY as ka, MIN_CELL as Ma, PX_PER_INCH as va, bingoSample as Sa, cellAt as Ra, cellBox as Wa, cellSize as _a, cellSizeProblem as $a, checkGrid as La, defaultSpan as Ta, fits as Oa, flashcardSample as Aa, freeCells as za, gridCaption as Ca, gridCardText as Pa, gridFamily as Ea, gridFromNote as Fa, gridNeeds as Ba, gridNoteText as Da, gridOverridable as Na, gridPages as Ha, gridPrintProblems as Ia, gridRuleSentence as Ga, gridRules as Ka, gridSamples as Xa, gridSheet as Va, gridTileTypes as Ua, inBounds as Ya, occupancy as ja, pageName as Ja, pageSize as Qa, printSize as Za, readingOrder as qa, reflow as ba, spanOf as ts, tileName as ns, tileTypeOf as es, tileWords as is, usedCells as as, validateGrid as ss, worksheetSample as rs } from "./workshop-grid.mjs";
import { axisAnswered as ls, axisAreas as cs, axisFamily as hs, axisHistogram as ds, axisLimits as us, axisLocked as fs, axisPlace as gs, axisResponse as xs, axisRuleKindIds as ps, axisRuleSentence as ms, axisRules as ys, axisSamples as ws, axisSetRange as ks, axisSnap as Ms, axisStep as vs, axisText as Ss, axisTicks as Rs, axisValueOfX as Ws, axisX as _s, buildAxisComponent as $s, checkAxis as Ls, closenessInk as Ts, estimateLine as Os, estimateSample as As, spectrumSample as zs, timelineSample as Cs, validateAxis as Ps } from "./workshop-axis.mjs";
import { b as Fs, i as Bs, a as Ds, o as Ns } from "./order-hqAVKycC.mjs";
import { checkNest as Is, checkNestMove as Gs, extend as Ks, nestAlias as Xs, nestAreas as Vs, nestCardText as Us, nestDepth as Ys, nestDrags as js, nestEmptyDrop as Js, nestFamily as Qs, nestKids as Zs, nestLegal as qs, nestMeasure as bs, nestMeasureWords as tr, nestPlace as nr, nestRoots as er, nestRules as ir, nestSentence as ar, nestSubtree as sr, registerNestPlus as rr, roleOf as or, tidyKeys as lr, validateNest as cr } from "./workshop-nest.mjs";
import { isOrgChart as dr, nestAxes as ur, nestQuadrants as fr, nestScores as gr, quadrantOf as xr, scoreBoard as pr, scoresIn as mr } from "./workshop-nest-plus.mjs";
function j(t, e = []) {
  const n = t.filter((a) => a.name.startsWith("card-") || a.name.startsWith("handle-"));
  return b.createElement(
    "g",
    null,
    ...n.map((a) => /* @__PURE__ */ b.createElement("g", { id: a.name, transform: pn(a.x, a.y) }, /* @__PURE__ */ b.createElement("rect", { width: a.width, height: a.height }))),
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
  if (!xn(i, t) || !c) return null;
  const o = mn(s(c, t), i);
  return (h) => o({ pointer: Wt(h.x, h.y) }).dropState;
}
const rt = (t, e, n = 0) => !!t && e.x >= t.x - n && e.x <= t.x + t.width + n && e.y >= t.y - n && e.y <= t.y + t.height + n;
function an(t, e, n, a, s) {
  if (!t) return null;
  const c = e.cards.find((l) => l.id === n).laneId;
  return (l) => {
    const i = t(l);
    if (i !== e && JSON.stringify(i) !== JSON.stringify(e)) return i;
    const o = a.find((h) => h.name.startsWith("column-") && h.name !== "column-" + c && rt(h, l));
    return o && s.find((h) => h.cards.find((r) => r.id === n).laneId === o.name.slice(7)) || i;
  };
}
function sn(t, e) {
  const n = Yt(e);
  return n ? t + `
` + n : t;
}
const C = { fill: "#fde3d7", line: "#c2410c", ink: "#9a3412" };
function A(t, e) {
  const n = (a) => Math.round(parseInt(t.slice(a, a + 2), 16) * (1 - e) + 255 * e).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function Q(t, e) {
  if (t.clock && e.clock && t.clock.origin !== e.clock.origin) {
    const i = Rn(t, gt(t.clock.origin, e.clock.origin));
    return [{ kind: "set_plan_start", start: e.clock.origin }, ...Q(i, e)];
  }
  if (t.budget && e.budget && t.budget.total !== e.budget.total) {
    const i = (r) => JSON.stringify(r.lanes.map((m) => m.allocation)), o = ["end", "start"].map((r) => ({ edge: r, made: xt(t, e.budget.total, r) })).filter((r) => typeof r.made != "string"), h = o.find((r) => i(r.made) === i(e)) ?? o[0];
    if (h) return [{ kind: "set_budget_total", amount: e.budget.total, ...h.edge === "start" && { edge: "start" } }, ...Q(h.made, e)];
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
        ...i.dependsOn && { waitsOn: i.dependsOn.map((m) => ({ id: m })) },
        ...i.amount !== void 0 && { amount: i.amount }
      });
      continue;
    }
    o.label !== i.label && n.push({ kind: "rename_card", card: h, label: i.label });
    const r = n.length;
    for (const m of o.dependsOn ?? []) i.dependsOn?.includes(m) || n.push({ kind: "unlink_tasks", card: h, waitsOn: { id: m } });
    for (const m of i.dependsOn ?? []) o.dependsOn?.includes(m) || n.push({ kind: "link_tasks", card: h, waitsOn: { id: m } });
    o.laneId !== i.laneId && n.push({ kind: "move_card", card: h, lane: { id: i.laneId } }), (n.length > r && i.duration !== void 0 && n.slice(r).some((m) => m.kind !== "move_card") || o.duration !== i.duration || (o.lag ?? 0) !== (i.lag ?? 0)) && n.push({ kind: "set_task", card: h, duration: i.duration, lag: i.lag ?? 0 }), i.amount !== void 0 && o.amount !== i.amount && n.push({ kind: "set_amount", card: h, amount: i.amount });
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
  return t.title !== e.title && n.push({ kind: "rename_workshop", title: e.title }), n.push(...wn(t, e)), n;
}
function Yn(t) {
  const e = t.forecast?.currency;
  return `Forecast ${T(kt(t), e)} of ${T(t.forecast?.target ?? 0, e)}`;
}
function jn(t) {
  const e = t.lanes.filter((n) => Mt(t, n.id) > 0).length;
  return `${Qt(t.budget?.total ?? 0, t.budget?.currency)} · ` + (e ? `${e} ${e === 1 ? "team" : "teams"} over budget` : "balanced");
}
function rn(t, e) {
  return t.cards.filter((n) => Zt(t, e, n.id) === null).map((n) => n.id);
}
function Jn(t, e, n, a) {
  for (let s = e; s > 11; s--) {
    const c = Math.max(1, Math.floor(n / (s * 0.55)));
    if (t.split(`
`).reduce((i, o) => i + Math.max(1, Math.ceil(o.length / c)), 0) * s * 1.3 <= a) return s;
  }
  return Math.min(e, 11);
}
function Pt(t, e, n = 0, a = 0) {
  const s = t, c = e, l = Math.min(6, s / 8), i = Math.hypot(s / 2, c), o = s / 2 / i * l, h = c / i * l, r = (d) => Math.round((d + n) * 100) / 100, m = (d) => Math.round((d + a) * 100) / 100;
  return `M ${r(l)} ${m(0)} H ${r(s - l)} Q ${r(s)} ${m(0)} ${r(s - o)} ${m(h)} L ${r(s / 2)} ${m(c)} L ${r(o)} ${m(h)} Q ${r(0)} ${m(0)} ${r(l)} ${m(0)} Z`;
}
const Et = (t) => t.markerTri ? Pt(t.markerTri.width, t.markerTri.height, t.markerTri.x, t.markerTri.y) : Pt(t.width, t.height);
function vt(t, e, n, a) {
  const s = a.textColor ?? "#18302d", c = a.borderColor ?? "#667872", l = a.fontSize ?? 14;
  return t.map((i) => {
    const o = kn(e.appearance, i.name, i), h = a.lesson ? Mn(e.appearance, i.name, { ...i, ...o }, i.text ?? "") : o, r = { ...i, ...h, height: h.height ?? i.height };
    if (h !== o && r.name.startsWith("caption-") && h.lineWidth === 1.5) {
      const y = Math.min(r.width, Math.ceil(String(r.text).length * (r.fontSize ?? l) * 0.6) + 32);
      r.textXAlign === "right" && (r.x += r.width - y), Object.assign(r, { width: y, textXAlign: void 0, vectorPath: _t(y, r.height, r.height / 2) });
    }
    const m = !!(a.lesson && a.headerFontFamily && r.name.startsWith("lane-"));
    m && (r.textXAlign = "left");
    const d = r.name.startsWith("handle-"), f = !a.plainCards && r.name.startsWith("card-") && i.line === void 0 && !r.image;
    let g;
    if (f) {
      const y = a.card, S = r.fill && r.fill !== vn ? r.fill : void 0, v = S ?? y?.backgroundColor ?? a.backgroundColor ?? F.backgroundColor, k = S ? ht(v) : y ? y.borderColor ?? ht(v) : a.borderColor ?? ht(v), M = y?.cornerRadius ?? a.cornerRadius ?? F.cornerRadius;
      Object.assign(r, {
        fill: v,
        line: r.line ?? k ?? F.borderColor,
        lineWidth: r.lineWidth ?? y?.borderWidth ?? a.borderWidth ?? F.borderWidth,
        ink: r.ink ?? (S ? void 0 : y?.textColor) ?? a.textColor ?? F.textColor,
        vectorPath: r.marker ? Et(r) : r.vectorPath ?? (M > 0 ? _t(r.width, r.height, M) : void 0)
      }), g = y ? y.effect : F.effect;
    }
    const u = r.text ?? "", x = r.name.startsWith("lane-") ? Sn(u, r.fontSize ?? l, r.width - 12, r.height - 6) : null, p = x?.text ?? u;
    return { options: {
      id: r.name,
      text: p,
      name: e.cards.find((y) => "card-" + y.id === r.name)?.label ?? u,
      xPos: n.x + r.x,
      yPos: n.y + r.y,
      width: r.width,
      height: r.height,
      shapeHint: "rectangle",
      vectorPath: r.marker ? Et(r) : r.vectorPath ?? `M 0 0 H ${r.width} V ${r.height} H 0 Z`,
      // A tile's picture (a grid sheet's image, QR code or sticker), with the picture's own size so it is drawn true.
      ...r.image && { image: r.image, imageOrigWidth: r.imageOrigWidth ?? r.width, imageOrigHeight: r.imageOrigHeight ?? r.height },
      ...r.borderStyle && { borderStyle: r.borderStyle },
      ...r.textXAlign && { textXAlign: r.textXAlign },
      ...r.textYAlign && { textYAlign: r.textYAlign },
      backgroundColor: d ? "transparent" : r.fill ?? a.backgroundColor ?? "#fffdf6",
      foregroundColor: r.ink ?? s,
      borderColor: r.line ?? c,
      borderWidth: d ? 0 : r.lineWidth ?? 1,
      ...m ? { fontFamily: a.headerFontFamily } : f && a.card?.fontFamily || a.fontFamily ? { fontFamily: f && a.card?.fontFamily || a.fontFamily } : {},
      ...r.weight && { fontWeight: r.weight },
      ...g && { filters: { vect: g } },
      // A marker is a triangle in a box a finger can hold: the whole box takes the pointer (native.ts hitBox).
      ...r.marker && { hitBox: !0 },
      fontSize: x?.fontSize ?? Jn(p, r.fontSize ?? l, r.width - 12, r.height - 6)
    }, relationships: { associations: [] } };
  });
}
function on(t, e) {
  const n = e.slice(7), a = at(e), s = a !== null && t.cards.find((i) => i.id === a);
  if (s) return `${s.label} start, ${$(t, z(t).get(s.id).from)}. Left and Right move it; the end stays.`;
  if (t.budget && (n === "_first" || n === "_last")) {
    const i = n === "_first" ? t.lanes[0] : t.lanes.at(-1);
    return `Budget ${n === "_first" ? "start" : "end"}, total ${Qt(t.budget.total, t.budget.currency)}. ${n === "_first" ? "Left" : "Right"} grows it, ${n === "_first" ? "Right" : "Left"} shrinks it, by ${T(t.budget.step, t.budget.currency)}; ${i.label} gains or gives first.`;
  }
  if (n === "_first" && t.clock) return `First day, ${dt(t.clock.origin, 0)}. Left and Right move it; every task keeps its dates.`;
  if (n === "_last" && t.hiring && t.clock) return `Last week, to ${dt(t.clock.origin, t.hiring.weeks * 7 - 1)} (${t.hiring.weeks} weeks). Left and Right move it a week.`;
  if (n === "funding" && t.hiring?.funding && t.clock) return `Funding round, ${dt(t.clock.origin, t.hiring.funding.day)}. Left and Right move it a week.`;
  if (n === "launch") return t.clock ? `${U(t).charAt(0).toUpperCase() + U(t).slice(1)}, ${$(t, t.launch.day)}. Left and Right move it.` : `Launch day, day ${t.launch?.day}. Left and Right move it.`;
  const c = t.cards.find((i) => i.id === n);
  if (c) return `${c.label} length, ${c.duration} days. Left and Right change it.`;
  const l = t.lanes.findIndex((i) => i.id === n);
  return l >= 0 && t.lanes[l + 1] ? `Divider between ${t.lanes[l].label} and ${t.lanes[l + 1].label}. Left and Right move money.` : null;
}
const ln = "#c2410c", ot = "handle-_first", lt = "handle-_last", Qn = 32, Ft = 44, st = 20, Zn = (t, e) => t ? 0 : Math.min(22, Math.max(4, Math.floor(e / 3)));
function E(t, e = {}) {
  const n = !!e.narrow, a = t.kind === "hiring-plan", s = z(t), c = !a && Tt(t) && t.cards.some((k) => k.override), l = a ? t.hiring.weeks * 7 : Tt(t) ? Math.max(t.launch.day, c ? Math.max(...[...s.values()].map((k) => Math.ceil(k.to))) : 0) : Math.ceil(t.launch.day * 4 / 3), i = Ln(t), o = [], h = /* @__PURE__ */ new Map(), r = n ? 8 : 168, m = n ? 88 : r + 40, d = n ? Math.max(300, e.width ?? 390) : Math.max(720, e.width ?? 1200), f = e.dayWidth ? Math.max(d, Math.ceil(m + l * e.dayWidth)) : d, g = e.maxWidth !== void 0 && f > e.maxWidth ? Math.max(d, Math.floor(e.maxWidth)) : f, u = e.dayWidth && g === f ? e.dayWidth : (g - m) / l, x = (k) => I[t.lanes.findIndex((M) => M.id === k) % I.length], p = (k, M) => {
    const _ = t.cards.find((X) => X.id === k), R = s.get(k), W = { x: r + R.from * u, y: M, width: (R.to - R.from) * u, height: n ? Ft : Qn };
    h.set(k, W);
    const K = i.has(k);
    if (o.push({
      name: "card-" + k,
      ...W,
      text: n ? "" : a ? _.label : `${_.label} · ${_.duration}d`,
      fill: K ? "#fde3d7" : n ? x(_.laneId) : a ? A(x(_.laneId), 0.45) : "#fffdf6",
      line: K || R.critical && !a ? ln : "#667872",
      lineWidth: K || R.critical && !a ? 2.5 : 1,
      fontSize: 13
    }), !(a && n)) {
      const X = Zn(n, W.width), ct = n ? 44 : 22, St = W.y + W.height / 2 - 22, Rt = n ? Math.max(-12, W.x - ct) : W.x - ct;
      o.push({ name: Pn(k), x: Rt, y: St, width: Math.max(24, W.x + X - Rt), height: 44 }), o.push({ name: "handle-" + k, x: W.x + W.width - X, y: St, width: X + ct, height: 44 });
    }
  };
  let y, S, v;
  if (n) {
    const k = (g - 16 - 8 * (t.lanes.length - 1)) / t.lanes.length;
    t.lanes.forEach((M, _) => {
      const R = 8 + _ * (k + 8);
      o.push({ name: "column-" + M.id, x: R, y: 30, width: k, height: 72, fill: A(x(M.id), 0.6), line: A(x(M.id), 0.1) }), o.push({ name: "lane-" + M.id, x: R + 4, y: 34, width: k - 8, height: 28, text: M.label, fill: x(M.id), fontSize: 14 }), o.push({ name: "caption-" + M.id, x: R + 4, y: 64, width: k - 8, height: 34, text: "", fill: "transparent", lineWidth: 0, fontSize: 11 });
    }), v = 124, S = 130, y = 138;
    for (const M of t.cards)
      p(M.id, y + st), y += Ft + st;
  } else {
    v = 48, S = 56, y = S;
    for (const k of t.lanes) {
      const M = t.cards.filter((R) => R.laneId === k.id), _ = Math.max(92, M.length * 44 + 20);
      o.push({ name: "column-" + k.id, x: 0, y, width: g, height: _, fill: A(x(k.id), 0.65), line: A(x(k.id), 0.1) }), o.push({ name: "lane-" + k.id, x: 8, y: y + 8, width: r - 24 - nt, height: 32, text: k.label, fill: x(k.id), fontSize: 15 }), o.push({ name: "caption-" + k.id, x: 8, y: y + 44, width: r - 24, height: 40, text: "", fill: "transparent", lineWidth: 0, fontSize: 13 }), M.forEach((R, W) => p(R.id, y + 10 + W * 44)), y += _ + 4;
    }
  }
  return a ? t.hiring.funding && !n && o.push({ name: "handle-funding", x: r + t.hiring.funding.day * u - 22, y: 4, width: 44, height: 44 }) : o.push({ name: "handle-launch", x: r + t.launch.day * u - 22, y: n ? 104 : 4, width: 44, height: 44 }), t.clock && !(a && n) && o.push({ name: ot, x: r - 22, y: n ? 104 : 8, width: 44, height: 44 }), a && !n && o.push({ name: lt, x: r + l * u - 22, y: 8, width: 44, height: 44 }), { parts: o, width: g, height: y + 8, narrow: n, x0: r, dayW: u, gridTop: S, axisY: v, bars: h };
}
function qn(t, e, n) {
  for (const a of e.parts) a.name.startsWith("caption-") && (a.text = n(a.name.slice(8)));
  return e;
}
function bn(t, e, n = !1) {
  const a = t.x + t.width, s = Math.max(t.x + 4, a - 10), c = e.y + e.height / 2 > t.y + t.height / 2, l = c ? t.y + t.height : t.y, i = e.y + e.height / 2;
  if (n) {
    const o = e.x + Math.min(6, e.width / 2), h = c ? e.y : e.y + e.height, r = c ? h - st / 2 : h + st / 2;
    return { d: `M ${s} ${l} V ${r} H ${o} V ${h}`, arrow: { x: o, y: h, angle: c ? 90 : -90, note: { x: e.x - 6, y: i - 14 } } };
  }
  return { d: `M ${s} ${l} V ${i} H ${e.x}`, arrow: { x: e.x, y: i, angle: 0 } };
}
const te = (t, e = !1) => Math.ceil(t.length * 13 * (e ? 0.6 : 0.56));
function ne(t, e) {
  const n = E(t, e.layout), a = t.kind === "hiring-plan", s = z(t), c = Math.round((n.width - (n.narrow ? 88 : n.x0 + 40)) / n.dayW), l = qt(t), i = [];
  if (l?.workdays)
    for (let d = 0; d < c; d++) At(l.origin, d) === 6 && i.push({ t: "rect", x: n.x0 + d * n.dayW, y: n.gridTop, w: 2 * n.dayW, h: n.height - 8 - n.gridTop, color: n.narrow ? w.canvasTrack : w.track, opacity: 0.7 });
  for (const d of t.behaviour?.rules ?? []) if (l && d.on && d.kind === "blackout") {
    const f = gt(l.origin, d.start), g = gt(l.origin, d.end) + 1, u = n.x0 + Math.max(0, f) * n.dayW, x = (Math.min(c, g) - Math.max(0, f)) * n.dayW;
    if (x <= 0) continue;
    i.push({ t: "rect", x: u, y: n.gridTop, w: x, h: n.height - 8 - n.gridTop, color: w.refuse, opacity: 0.12 });
    for (let p = u; p < u + x; p += 10) i.push({ t: "line", x1: p, y1: n.gridTop, x2: Math.min(u + x, p + 10), y2: n.gridTop + 10, color: w.refuse, width: 0.6 });
    i.push({ t: "text", x: u + 3, y: n.gridTop + 22, text: d.label + " · " + B(d.start) + "–" + B(d.end), color: w.refuse, size: 11, bold: !0 });
  }
  for (let d = 0; d <= c; d++) {
    const f = n.x0 + d * n.dayW, g = l ? At(l.origin, d) === 1 : d % 7 === 0;
    if (!g && n.dayW < 6) continue;
    i.push({ t: "line", x1: f, y1: n.gridTop, x2: f, y2: n.height - 8, color: n.narrow ? g ? w.canvasWeek : w.canvasFaint : g ? w.week : w.faint, width: g ? 1 : 0.5 });
    const u = a && l && N(l.origin, d).slice(8) <= "07" && g, x = l ? a ? u ? B(N(l.origin, d)).replace(/ \d+$/, "") : "" : B(N(l.origin, d)) : (n.narrow ? "W" : "Week ") + (d / 7 + 1);
    g && x && (!l || a || n.dayW * 7 > 44) && i.push({ t: "text", x: f + 3, y: n.axisY, text: x, color: w.canvasInk, size: 12 });
  }
  const o = new Set(Bn(t).map((d) => d.from + ">" + d.to));
  for (const d of t.cards) {
    for (const x of d.dependsOn ?? []) {
      const p = n.bars.get(x), y = n.bars.get(d.id);
      if (!p || !y) continue;
      const S = s.get(x).critical && s.get(d.id).critical, v = t.cards.find((M) => M.id === x).label, k = o.has(x + ">" + d.id);
      i.push({
        t: "path",
        ...bn(p, y, n.narrow),
        color: k ? w.refuse : S ? ln : w.ink,
        width: k || S ? 2 : 1.5,
        ...k && { dash: "5 4", role: "broken-" + x + "-" + d.id },
        unlink: { cardId: d.id, waitsOn: x, label: k ? `Remove the link: ${d.label} waits on ${v}, and starts before it ends` : `Remove the link: ${d.label} waits on ${v}` }
      });
    }
    const f = Yt(d), g = s.get(d.id), u = n.bars.get(d.id);
    if (a) {
      const x = t.hiring.bands.find((S) => S.id === d.band), p = u.x + u.width, y = n.x0 + c * n.dayW;
      y > p && i.push({ t: "rect", x: p, y: u.y + u.height / 2 - 3, w: y - p, h: 6, rx: 3, color: w.bar, opacity: 0.45 }), i.push({
        t: "text",
        x: n.narrow ? 8 : Math.min(p + 6, y - 120),
        y: n.narrow ? u.y - 6 : u.y + u.height / 2 - 6,
        text: (n.narrow ? d.label + " · " : "") + "starts " + B(N(l.origin, tn(t, d.id))) + (x ? " · " + T(x.monthly, t.hiring.currency) + "/mo" : "") + (f ? " · " + f : ""),
        color: f ? C.ink : w.ink,
        size: 12,
        role: "start-" + d.id
      });
      continue;
    }
    if (n.narrow) {
      const x = `${d.label} · ${d.duration}d` + (f ? " · moved anyway" : ""), p = te(x, g.critical), y = u.x + 2 + p <= n.width - 8;
      i.push({
        t: "text",
        x: y ? u.x + 2 : Math.max(8 + p, Math.min(n.width - 8, u.x + u.width)),
        anchor: y ? "start" : "end",
        y: u.y - 7,
        text: x,
        color: w.canvasInk,
        size: 13,
        bold: g.critical,
        halo: w.halo,
        role: "words-" + d.id
      });
    }
    g.critical || i.push({ t: "text", x: u.x + u.width + (n.narrow ? 48 : 24), y: u.y + u.height / 2 + 4, text: "+" + g.slack + "d", color: n.narrow ? w.canvasInk : w.ink, size: 12, role: "slack-" + d.id }), f && !n.narrow && i.push({ t: "text", x: u.x + u.width + (g.critical ? 24 : 64), y: u.y + u.height / 2 + 4, text: f, color: C.ink, size: 12, halo: w.halo, role: "mark-" + d.id });
  }
  if (l && !(a && n.narrow) && i.push({ t: "rect", x: n.x0 - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: w.ink, opacity: 0.7, role: "edge-first" }), a && !n.narrow && i.push({ t: "rect", x: n.x0 + c * n.dayW - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: w.ink, opacity: 0.7, role: "edge-last" }), e.boardFocused && l) {
    const d = n.height + 2;
    i.push({ t: "text", x: n.x0, y: d, text: "Starts " + $(t, 0), color: w.accept, size: 11, bold: !0, anchor: "start", role: "span-start" });
    const f = a ? "Ends " + $(t, t.hiring.weeks * 7 - 1) : U(t).charAt(0).toUpperCase() + U(t).slice(1) + " " + $(t, t.launch.day), g = n.x0 + (a ? c : t.launch.day) * n.dayW;
    i.push({ t: "text", x: g, y: d, text: f, color: a ? w.ink : w.launch, size: 11, bold: !0, anchor: "end", role: "span-end" });
  }
  if (!(a && n.narrow)) for (const d of t.cards) {
    if (!n.narrow && e.focus !== d.id) continue;
    const f = n.bars.get(d.id), g = f.y + 6, u = f.height - 12, [x, p] = n.narrow ? [f.x - 10, f.x + f.width + 4] : [f.x + 3, f.x + f.width - 9], y = n.narrow ? 0.55 : 0.8;
    i.push(
      { t: "rect", x, y: g, w: 6, h: u, rx: 3, color: w.ink, opacity: y, role: "grip-start-" + d.id },
      { t: "rect", x: p, y: g, w: 6, h: u, rx: 3, color: w.ink, opacity: y, role: "grip-end-" + d.id }
    );
  }
  if (a) {
    const d = Dn(t), f = t.behaviour?.rules.find((x) => x.on && x.kind === "deadline"), g = f && f.kind === "deadline" && d < f.floor;
    i.push({
      t: "text",
      x: n.narrow ? 8 : n.x0,
      y: n.narrow ? 18 : 20,
      text: "Runway with these hires: " + Nn(d),
      color: g || e.refused ? w.refuse : w.canvasInk,
      size: 14,
      bold: !0,
      role: "header"
    });
    const u = t.hiring.funding;
    if (u && u.day <= c) {
      const x = n.x0 + u.day * n.dayW;
      i.push({ t: "line", x1: x, y1: 26, x2: x, y2: n.height - 8, color: w.accept, width: 2, dash: "6 4" }), n.narrow || i.push({ t: "rect", x: x - 4, y: 26, w: 8, h: 18, rx: 4, color: w.accept }), i.push({ t: "text", x: Math.max(x + 8, n.narrow ? 8 : n.x0 + 330), y: n.narrow ? 40 : 20, text: "Round +" + T(u.amount, t.hiring.currency) + " · " + B(N(l.origin, u.day)), color: w.accept, size: 12, bold: !0 });
    }
    if (n.narrow && i.push({ t: "text", x: 8, y: 58, text: "Read-only here: say a change in the chat.", color: w.ink, size: 12 }), e.clamp) {
      const x = n.parts.find((p) => p.name === e.clamp.name);
      x && i.push(...Dt(n, i, e.clamp.text, x, e.view));
    }
    return i;
  }
  const h = n.x0 + t.launch.day * n.dayW;
  i.push({ t: "line", x1: h, y1: n.narrow ? 112 : 26, x2: h, y2: n.height - 8, color: w.launch, width: 2, dash: "6 4" }), i.push({ t: "rect", x: h - 4, y: n.narrow ? 112 : 26, w: 8, h: 18, rx: 4, color: w.launch });
  const r = nn(t), m = Math.max(0, ...[...s.values()].map((d) => d.to));
  if (i.push({
    t: "text",
    x: n.narrow ? 8 : n.x0,
    y: n.narrow ? 18 : 20,
    text: l ? "Done " + $(t, Math.ceil(m) - 1) + " · " + U(t) + " " + $(t, t.launch.day) : `Done day ${r} · launch day ${t.launch.day}`,
    color: e.refused ? w.refuse : w.canvasInk,
    size: 14,
    bold: !0,
    role: "header"
  }), e.clamp) {
    const d = n.parts.find((f) => f.name === e.clamp.name);
    d && i.push(...Dt(n, i, e.clamp.text, d, e.view));
  }
  return i;
}
const tt = 13, Bt = 16, cn = (t, e) => t * (e ? 0.64 : 0.6), ee = (t, e) => t.x + t.w <= e.x || e.x + e.w <= t.x || t.y + t.h <= e.y || e.y + e.h <= t.y;
function ie(t) {
  const e = t.size ?? 13, n = t.text.length * cn(e, t.bold);
  return { x: t.anchor === "end" ? t.x - n : t.anchor === "middle" ? t.x - n / 2 : t.x, y: t.y - e, w: n, h: e * 1.3 };
}
function ae(t, e) {
  const n = [];
  for (const a of t.split(/\s+/).filter(Boolean)) {
    const s = n.at(-1);
    s !== void 0 && s.length + 1 + a.length <= e ? n[n.length - 1] = s + " " + a : n.push(a);
  }
  return n;
}
let ft = null;
function Dt(t, e, n, a, s) {
  const c = [...t.bars.values()].map((p) => ({ x: p.x - 4, y: p.y - 3, w: p.width + 8, h: p.height + 6 }));
  for (const p of e)
    p.t === "text" ? c.push(ie(p)) : p.t === "rect" && c.push({ x: p.x - 2, y: p.y - 2, w: p.w + 4, h: p.h + 4 });
  let l = t.narrow ? 6 : t.x0 + 2, i = t.width - 4, o = t.gridTop + 2, h = t.height - 6;
  s && Math.min(i, s.x + s.width - 8) - Math.max(l, s.x + 8) >= 160 && (l = Math.max(l, s.x + 8), i = Math.min(i, s.x + s.width - 8), Math.min(h, s.y + s.height - 8) - Math.max(o, s.y + 8) >= 40 && (o = Math.max(o, s.y + 8), h = Math.min(h, s.y + s.height - 8)));
  const r = { x: a.x + a.width / 2, y: a.y + a.height / 2 }, m = JSON.stringify([n, r, l, i, o, h, c.map((p) => [p.x, p.y, p.w, p.h].map(Math.round))]);
  if (ft?.key === m) return ft.shapes;
  const d = cn(tt, !0), f = Math.floor((i - l) / d), g = /* @__PURE__ */ new Map();
  for (const p of [1, 0.75, 0.6, 0.5, 0.42, 0.36]) {
    const y = ae(n, Math.max(8, Math.floor(f * p)));
    y.length <= 4 && g.set(y.join(`
`), y);
  }
  let u = null;
  for (const p of g.values()) {
    const y = Math.max(...p.map((v) => v.length)) * d, S = p.length * Bt + 2;
    if (!(y > i - l))
      for (let v = o; v + S <= h; v += 3)
        for (let k = l; k + y <= i; k += 6) {
          const M = { x: k, y: v, w: y, h: S }, _ = Math.max(M.x - r.x, 0, r.x - (M.x + M.w)), R = Math.max(M.y - r.y, 0, r.y - (M.y + M.h)), W = Math.hypot(_, R) + (p.length - 1) * 24;
          u && W >= u.score || c.every((K) => ee(M, K)) && (u = { box: M, lines: p, score: W });
        }
  }
  const x = u ? [{ t: "text", x: u.box.x, y: u.box.y + tt - 1, text: n, lines: u.lines, lineHeight: Bt, color: w.refuse, size: tt, bold: !0, role: "clamp" }] : [{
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
  return ft = { key: m, shapes: x }, x;
}
const et = (t, e = 1, n) => {
  const a = (c, l) => Math.round(c / l) * l, s = { ...t, cards: t.cards.map((c) => {
    const l = c.id === n ? e : 1, i = { ...c, duration: Math.max(l, a(c.duration, l)), lag: Math.max(0, a(c.lag ?? 0, l)) };
    return i.lag || delete i.lag, i;
  }) };
  return t.launch && (s.launch = { ...t.launch, day: Math.round(t.launch.day) }), t.hiring?.funding && (s.hiring = { ...t.hiring, funding: { ...t.hiring.funding, day: Math.round(t.hiring.funding.day) } }), s;
}, Nt = (t) => !!t.behaviour || t.kind === "hiring-plan";
function se(t, e, n) {
  if (n !== "l" && n !== "L") return null;
  const a = /^card-(.+)$/.exec(e), s = a && t.cards.find((i) => i.id === a[1]);
  if (!s) return null;
  const c = (i) => t.cards.find((o) => o.id === i)?.label ?? i, l = [
    ...rn(t, s.id).map((i) => ({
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
function re(t, e, { key: n, shiftKey: a }) {
  if (n !== "ArrowLeft" && n !== "ArrowRight") return null;
  const s = (n === "ArrowLeft" ? -1 : 1) * q(t);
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
  editsBetween: Q,
  label: on,
  places(t, e) {
    const n = qn(t, E(t, e), (a) => {
      const s = t.cards.filter((l) => l.laneId === a), c = z(t);
      return t.kind === "hiring-plan" ? s.length + (s.length === 1 ? " hire" : " hires") : `${s.length} ${s.length === 1 ? "task" : "tasks"} · ${s.filter((l) => c.get(l.id).critical).length} on the critical path`;
    });
    return { parts: n.parts, width: n.width, height: n.height };
  },
  layer: (t) => wt(t, ne),
  chooser(t, e, n, a = {}) {
    const s = t.cards.findIndex((c) => c.id === e);
    return s < 0 ? null : t.kind === "hiring-plan" && a.narrow ? () => t : (Nt(t) ? he : pe)(t, e, s, rn(t, e), n, a);
  },
  refusalAt(t, e, n, a, s) {
    const c = E(t, s);
    for (const g of t.cards) {
      if (g.id === e || !rt(c.bars.get(g.id), a)) continue;
      const u = Zt(t, e, g.id);
      return u ? { laneId: g.laneId, reason: u } : null;
    }
    const l = t.cards.find((g) => g.id === e), i = (l.lag ?? 0) + Math.round((a.x - n.x - c.bars.get(e).x) / c.dayW), o = (g) => {
      const u = { kind: "set_task", card: { id: e }, lag: g };
      return { edit: u, to: mt(t, u) };
    }, h = q(t), r = z(t).get(e).start - (l.lag ?? 0), m = (g) => Math.max(g, -r);
    if (Nt(t)) {
      const g = z(t).get(e), u = Math.round(g.from + (a.x - n.x - c.bars.get(e).x) / c.dayW), x = (l.lag ?? 0) + Wn(qt(t)).idx(u) - g.start, p = m(Math.round(x / h) * h);
      if (p < -h && l.dependsOn?.length) return { laneId: l.laneId, reason: Lt(t, e, p), override: o(p) };
      const y = bt(t, e, { lag: Math.max(0, p) });
      return typeof y == "string" ? { laneId: l.laneId, reason: y, lands: !0, override: o(Math.max(0, p)) } : null;
    }
    const d = m(Math.round(i / h) * h);
    if (d < -h && l.dependsOn?.length) return { laneId: l.laneId, reason: Lt(t, e, d), override: o(d) };
    const f = _n(t, { cardId: e, field: "lag" });
    return i > f.max ? { laneId: l.laneId, reason: $n(G(t, { cardId: e, field: "lag" }, i), e) ?? f.reasons.max, override: o(i) } : null;
  },
  handleDrag(t, e, n, a) {
    const s = E(t, a);
    if (t.kind === "hiring-plan" && a.narrow) return null;
    const c = at(e);
    if (c !== null) return t.cards.some((i) => i.id === c) ? Ht(t, c, "start", n, s, e) : null;
    const l = e.slice(7);
    return t.cards.some((i) => i.id === l) ? Ht(t, l, "end", n, s, e) : e === "handle-launch" ? de(t, n, s, a) : e === "handle-funding" && t.hiring?.funding ? ge(t, n, s) : e === ot && t.clock ? ue(t, n, s, a) : e === lt && t.hiring ? fe(t, n, s, a) : null;
  },
  // A note let go over the days starts its task on the day under it; on the team names, or on a phone (rows, not days), at the start.
  noteDay(t, e, n) {
    const a = E(t, n);
    return a.narrow || e.x < a.x0 ? null : (e.x - a.x0) / a.dayW;
  },
  keyEdit: re,
  overrideWords: mt,
  keyChoices: se,
  cardKeys: "Left and Right move it a day, Shift changes its length, L chooses what it waits on.",
  cardOfPart(t, e) {
    const n = at(e) ?? /^(?:card|handle)-(.+)$/.exec(e)?.[1] ?? null;
    return n !== null && t.cards.some((a) => a.id === n) ? n : null;
  }
};
function Ht(t, e, n, a, s, c) {
  const l = s.parts.find((i) => i.name === c);
  return l ? (i) => {
    const o = Tn(t, e, n, (i.x - a.x - l.x) / s.dayW);
    if (o.next) return { next: o.next, ...o.reason && { clampedReason: o.reason } };
    const h = o.values.lag, r = oe(t, e, h) + le(t, e, h, o.values.duration) - 1;
    return {
      next: ce(t, e, o.values) ?? t,
      clampedReason: o.refusal,
      refusal: o.refusal,
      override: {
        edit: { kind: "set_task", card: { id: e }, lag: h, duration: o.values.duration },
        to: n === "start" || t.kind === "hiring-plan" ? mt(t, { kind: "set_task", card: { id: e }, lag: h, duration: o.values.duration }) : "to end " + $(t, r)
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
  return t.kind === "hiring-plan" && t.clock ? "to start work " + $(s, tn(s, a.id)) + " (recruiting from " + $(s, c.from) + ")" : (e.lag === void 0 || e.lag === (a.lag ?? 0)) && e.duration !== void 0 && e.duration !== a.duration ? "to end " + $(s, c.to - 1) : "to start " + $(s, c.from);
}
function oe(t, e, n) {
  return z(G(t, { cardId: e, field: "lag" }, n)).get(e).from;
}
function le(t, e, n, a) {
  const s = z(G(G(t, { cardId: e, field: "lag" }, n), { cardId: e, field: "duration" }, a)).get(e);
  return s.to - s.from;
}
function ce(t, e, n) {
  const a = t.cards.find((o) => o.id === e), s = q(t), c = a.lag ?? 0, l = a.duration ?? 1, i = (o, h) => Math.sign(h - o) * s;
  for (let o = { ...n }; o.lag !== c || o.duration !== l; ) {
    if (o.lag !== c) {
      const r = i(o.lag, c);
      o = { lag: o.lag + r, duration: o.duration - r };
    } else o = { lag: c, duration: o.duration + i(o.duration, l) };
    const h = bt(t, e, { lag: o.lag, duration: o.duration });
    if (typeof h != "string") return h;
  }
  return null;
}
function he(t, e, n, a, s, c) {
  const l = q(t), i = zn(t), o = t.cards[n].laneId, h = (u) => {
    if (!i) return u;
    const x = Fn(t, u, /* @__PURE__ */ new Set([e]));
    return typeof x == "string" ? u : x;
  }, r = (u) => h(et(u, l, e)), m = (u) => j(E(h(u), c).parts, a.map((x) => "card-" + x)), f = (c.narrow ? [o] : t.lanes.map((u) => u.id)).flatMap((u) => Cn(t, e, "lag", u === o ? void 0 : u).map((x) => ({ laneId: u, run: x })));
  if (!f.length) return () => t;
  const g = J(t, "card-" + e, s, m, (u, x) => {
    const p = u.closest(f.map(({ laneId: y, run: [S, v] }) => u.vary(
      { ...x, cards: x.cards.map((k, M) => M === n ? { ...k, laneId: y, lag: Math.min(v, Math.max(S, k.lag ?? 0)) } : k) },
      Xt("cards", n, "lag"),
      { constraint: (k) => [Vt(k.cards[n].lag ?? 0, S - 0.49), Ut(k.cards[n].lag ?? 0, v + 0.49)] }
    ))).withBranchTransition(100);
    return a.length ? u.closest(a.map((y) => u.dropTarget("target-" + y, en(x, e, y)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(p).withBranchTransition(120).onDrop(r) : p.onDrop(r);
  });
  return g ? (u) => r(g(u)) : null;
}
function de(t, e, n, a) {
  const s = n.parts.find((l) => l.name === "handle-launch");
  if (!s) return null;
  const c = { ...a, dayWidth: n.dayW };
  return (l) => {
    const i = Ot(t, t.launch.day + Math.round((l.x - e.x - s.x) / n.dayW));
    if (i.next) return { next: i.next, layout: c, ...i.reason && { clampedReason: i.reason } };
    let o = t;
    const h = Math.sign(t.launch.day - i.day);
    for (let r = i.day + h; h && r !== t.launch.day; r += h) {
      const m = Ot(t, r);
      if (m.next) {
        o = m.next;
        break;
      }
    }
    return { next: o, layout: c, clampedReason: i.refusal, refusal: i.refusal };
  };
}
function ue(t, e, n, a) {
  const s = n.parts.find((l) => l.name === ot);
  if (!s) return null;
  const c = { ...a, dayWidth: n.dayW };
  return (l) => {
    const i = On(t, (l.x - e.x - s.x) / n.dayW);
    return i.next ? { next: i.next, layout: c } : { next: t, layout: c, clampedReason: i.refusal, refusal: i.refusal };
  };
}
function fe(t, e, n, a) {
  const s = n.parts.find((i) => i.name === lt);
  if (!s) return null;
  const c = { ...a, dayWidth: n.dayW }, l = t.hiring.weeks;
  return (i) => {
    const o = l + Math.round((i.x - e.x - s.x) / n.dayW / 7), h = An(t, o);
    return h ? { next: t, layout: c, clampedReason: h, refusal: h } : { next: { ...t, hiring: { ...t.hiring, weeks: o } }, layout: c };
  };
}
function ge(t, e, n) {
  const a = n.parts.find((o) => o.name === "handle-funding");
  if (!a) return null;
  const s = t.hiring.funding.day, c = q(t), l = t.hiring.weeks * 7, i = (o) => ({ ...t, hiring: { ...t.hiring, funding: { ...t.hiring.funding, day: o } } });
  return (o) => {
    const h = s + Math.round((o.x - e.x - a.x) / n.dayW / c) * c, r = Math.min(l, Math.max(0, h)), m = xe(t, i(r));
    return m ? { next: t, clampedReason: m, refusal: m } : { next: i(r), ...r !== h && { clampedReason: r > h ? "The round closes on the plan’s first day at the earliest." : "The round closes within the plan’s " + t.hiring.weeks + " weeks." } };
  };
}
function xe(t, e) {
  const n = t.behaviour ? En(t, e) : null;
  return n && "refused" in n ? n.refused.sentence : null;
}
function pe(t, e, n, a, s, c) {
  const l = t.launch.day, i = (h) => j(E(h, c).parts, a.map((r) => "card-" + r)), o = J(t, "card-" + e, s, i, (h, r) => {
    const m = c.narrow ? r.lanes.filter((f) => f.id === r.cards[n].laneId) : r.lanes, d = h.closest(m.map((f) => h.vary(
      { ...r, cards: r.cards.map((g, u) => u === n ? { ...g, laneId: f.id, lag: g.lag ?? 0 } : g) },
      Xt("cards", n, "lag"),
      { constraint: (g) => [Vt(g.cards[n].lag ?? 0, -1e-3), Ut(nn(g), l + 1e-3)] }
    )));
    return a.length ? h.closest(a.map((f) => h.dropTarget("target-" + f, en(r, e, f)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(d).withBranchTransition(120).onDrop((f) => et(f)) : d.onDrop((f) => et(f));
  });
  return o ? (h) => et(o(h)) : null;
}
const D = 76;
function P(t, e = {}) {
  const n = !!e.narrow, a = [], s = t.lanes.map((r) => t.cards.filter((m) => m.laneId === r.id).length), c = (r) => t.lanes[r].role === "won" ? "#bfe3cf" : t.lanes[r].role === "lost" ? "#e4dcdc" : I[r % I.length], l = (r) => ut(t, t.lanes[r].id) ? { fill: C.fill, line: C.line, lineWidth: 2 } : { fill: A(c(r), 0.6), line: A(c(r), 0.1) }, i = (r) => ut(t, t.lanes[r].id) ? { ink: C.ink } : {};
  let o, h;
  if (n) {
    o = Math.max(300, e.width ?? 390);
    let r = D;
    t.lanes.forEach((m, d) => {
      const f = t.cards.filter((p) => p.laneId === m.id && p.override).length, g = 138 + (s[d] + 1) * 64 + f * 18;
      a.push({ name: "column-" + m.id, x: 2, y: r, width: o - 4, height: g, ...l(d) });
      const u = Math.floor((o - 16) * 0.36);
      a.push({ name: "lane-" + m.id, x: 8, y: r + 6, width: u, height: $t, text: m.label, fill: c(d), fontSize: 15 }), a.push({ name: "caption-" + m.id, x: 8 + u + nt, y: r + 6, width: o - 16 - u - nt, height: 56, text: zt(t, m.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...i(d) });
      let x = r + 114;
      for (const p of t.cards.filter((y) => y.laneId === m.id)) {
        const y = p.override ? 18 : 0;
        a.push({ name: "card-" + p.id, x: 8, y: x, width: o - 16, height: 56 + y, text: It(t, p.id), fontSize: 15 }), x += 64 + y;
      }
      r += g + 10;
    }), h = r;
  } else {
    const m = Math.max(...s), d = t.lanes.some((g) => ut(t, g.id)) ? 24 : 0, f = 148 + d + (m + 1) * 88;
    t.lanes.forEach((g, u) => {
      const x = u * 244;
      a.push({ name: "column-" + g.id, x: x + 2, y: D, width: 240, height: f, ...l(u) }), a.push({ name: "lane-" + g.id, x: x + 8, y: D + 6, width: 228 - nt, height: $t, text: g.label, fill: c(u), fontSize: 16 }), a.push({ name: "caption-" + g.id, x: x + 8, y: D + 48, width: 228, height: 48 + d, text: zt(t, g.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...i(u) }), t.cards.filter((p) => p.laneId === g.id).forEach((p, y) => a.push({ name: "card-" + p.id, x: x + 8, y: D + 148 + d + y * 88, width: 228, height: 76, text: It(t, p.id), fontSize: 15 }));
    }), o = t.lanes.length * 244, h = D + f;
  }
  return a.push({ name: "gauge-forecast", x: 0, y: 0, width: Math.min(o, 520), height: 34, text: Yn(t), fill: "transparent", lineWidth: 0, fontSize: 17 }), a.push({ name: "handle-target", x: V(t, e, o) - 22, y: 27, width: 44, height: 44 }), { parts: a, width: o, height: h };
}
const Z = (t, e = {}) => e.gaugeScale ?? Math.max(t.forecast.target * 1.25, kt(t)), V = (t, e, n) => 4 + (n - 8) * t.forecast.target / Z(t, e);
function yt(t) {
  for (const e of [1e3, 5e3, 1e4, 5e4, 1e5, 5e5, 1e6, 5e6, 1e7]) if (e * 100 >= t) return e;
  return 5e7;
}
function me(t, e, { key: n }) {
  if (e !== "handle-target" || n !== "ArrowLeft" && n !== "ArrowRight") return null;
  const a = yt(Z(t));
  return [{ kind: "set_target", amount: Math.max(a, t.forecast.target + (n === "ArrowLeft" ? -a : a)) }];
}
function It(t, e) {
  const n = t.cards.find((a) => a.id === e);
  return sn(n.amount === void 0 ? n.label + `
no amount yet` : n.label + `
` + T(n.amount, t.forecast.currency), n);
}
function ye(t, e) {
  const { width: n } = P(t, e.layout), a = t.forecast.target, s = kt(t), c = Z(t, e.layout), l = Math.max(n - 8, (n - 8) * a * 1.1 / c), i = s >= a;
  return [
    { t: "rect", x: 4, y: 42, w: l, h: 14, rx: 7, color: w.track },
    { t: "rect", x: 4, y: 42, w: (n - 8) * s / c, h: 14, rx: 7, color: i ? w.accept : w.bar },
    { t: "line", x1: V(t, e.layout, n), y1: 36, x2: V(t, e.layout, n), y2: 62, color: w.ink, width: 2 },
    { t: "rect", x: V(t, e.layout, n) - 4, y: 30, w: 8, h: 12, rx: 4, color: w.ink, role: "edge-target" },
    { t: "text", x: V(t, e.layout, n), y: 72, text: "Target " + T(a, t.forecast.currency), color: w.ink, size: 14, anchor: "middle" }
  ];
}
const we = {
  laneCues: !0,
  places: (t, e) => P(t, e),
  notes: (t, e, n, a) => vt(P(t, e).parts, t, n, a),
  editsBetween: Q,
  layer: (t) => wt(t, ye),
  chooser(t, e, n, a = {}) {
    const s = jt(t, e).map((c) => Jt(t, e, c.id));
    return s.length < 2 ? null : an(J(t, "card-" + e, n, (c) => j(P(c, a).parts), (c, l) => c.closest(s, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(l, { gapIn: 40, gapOut: 56 })), t, e, P(t, a).parts, s);
  },
  refusalAt(t, e, n, a, s) {
    const { parts: c } = P(t, s), l = t.cards.find((i) => i.id === e);
    for (const i of t.lanes) {
      if (i.id === l.laneId || !rt(c.find((h) => h.name === "column-" + i.id), a)) continue;
      const o = In(t, e, i.id);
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
    const s = P(t, a), c = s.parts.find((m) => m.name === "handle-target"), l = Z(t, a), i = yt(l), o = l / (s.width - 8), h = { ...a, gaugeScale: l }, r = Hn(t, { field: "target" });
    return (m) => {
      const d = t.forecast.target + Math.round((m.x - n.x - c.x) * o / i) * i, f = Math.min(r.max, Math.max(i, d));
      return { next: { ...t, forecast: { ...t.forecast, target: f } }, layout: h, ...f !== d && { clampedReason: f < d ? r.reasons.max : "A target is at least " + T(i, t.forecast.currency) + "." } };
    };
  },
  keyEdit: me,
  label: (t, e) => e === "handle-target" ? "Target, " + T(t.forecast.target, t.forecast.currency) + ". Left and Right change it by " + T(yt(Z(t)), t.forecast.currency) + "." : null
}, L = 48, H = 960, it = 900, ke = { phone: 14, desktop: 32 }, hn = 18, Y = (t, e = !1) => t.lanes.some((n) => Mt(t, n.id) > 0) ? ke[e ? "phone" : "desktop"] : 0, Gt = (t, e) => t.cards.reduce((n, a) => n + (a.laneId === e ? 64 + (a.override ? hn : 0) : 0), 0);
function O(t, e = {}) {
  const n = !!e.narrow, a = t.budget.total, s = e.gaugeScale ?? a, c = e.gaugeAnchor === "start" ? s - a : 0, l = [], i = [];
  let o, h;
  if (n) {
    o = Math.max(300, e.width ?? 390);
    let d = L + c / s * it;
    t.lanes.forEach((f, g) => {
      const u = Math.max(100 + Y(t, !0) + Gt(t, f.id) + 64, f.allocation / s * it);
      i.push({ laneId: f.id, start: d, size: u }), d += u;
    }), h = d + 8;
  } else {
    let d = c / s * H;
    for (const f of t.lanes)
      i.push({ laneId: f.id, start: d, size: f.allocation / s * H }), d += f.allocation / s * H;
    o = Math.max(H, d), h = L + 100 + Y(t, !1) + Math.max(...t.lanes.map((f) => Gt(t, f.id))) + 64;
  }
  t.lanes.forEach((d, f) => {
    const { start: g, size: u } = i[f], x = I[f % I.length], p = n ? { x: 2, y: g + 1, width: o - 4, height: u - 2 } : { x: g + 1, y: L, width: Math.max(4, u - 2), height: h - L }, y = { x: p.x + 5, y: p.y, width: Math.max(10, p.width - 10) }, S = Mt(t, d.id) > 0;
    l.push({ name: "column-" + d.id, ...p, ...S ? { fill: C.fill, line: C.line, lineWidth: 2 } : { fill: A(x, 0.6), line: A(x, 0.1) } });
    const v = n ? y.width * 0.36 : y.width;
    l.push({ name: "lane-" + d.id, x: y.x, y: y.y + 6, width: v, height: 32, text: d.label, fill: x, fontSize: 15 });
    const k = Y(t, n), M = Vn(t, d.id).replace(" · over budget", `
over budget`);
    l.push({
      name: "caption-" + d.id,
      x: n ? y.x + v + 6 : y.x,
      y: y.y + (n ? 6 : 40),
      width: n ? y.width - v - 6 : y.width,
      height: (n ? 50 : 40) + k,
      text: n ? M.replace(" · ", `
`) : M,
      fill: "transparent",
      lineWidth: 0,
      fontSize: n ? 15 : 12,
      ...S && { ink: C.ink }
    });
    let _ = y.y + 100 + k;
    for (const R of t.cards.filter((W) => W.laneId === d.id)) {
      const W = R.override ? hn : 0;
      l.push({
        name: "card-" + R.id,
        x: y.x,
        y: _,
        width: y.width,
        height: 56 + W,
        text: sn(R.label + `
` + T(R.amount, t.budget.currency), R),
        fontSize: 14
      }), _ += 64 + W;
    }
    if (f < t.lanes.length - 1) {
      const R = g + u;
      l.push(n ? { name: "handle-" + d.id, x: o - 96, y: R - 22, width: 88, height: 44 } : { name: "handle-" + d.id, x: R - 22, y: L - 6, width: 44, height: 48 });
    }
  });
  const r = i[0], m = i.at(-1);
  for (const [d, f] of [[dn, r.start], [un, m.start + m.size]])
    l.push(n ? { name: d, x: o - 96, y: f - 22, width: 88, height: 44 } : { name: d, x: f - 22, y: L - 6, width: 44, height: 48 });
  return { parts: l, width: o, height: h, segments: i, narrow: n, k: (n ? it : H) / s };
}
const dn = "handle-_first", un = "handle-_last", Kt = (t) => t === dn ? "start" : t === un ? "end" : null;
function Me(t, e) {
  const n = O(t, e.layout);
  t.budget.total;
  const a = [{ t: "text", x: 4, y: 28, text: jn(t), color: w.ink, size: 16, bold: !0, role: "header" }];
  t.lanes.forEach((s, c) => {
    const l = n.segments[c], i = s.allocation, o = Un(t, s.id);
    if (n.narrow) {
      const h = l.start + 50 + Y(t, !0), r = 8, m = n.width - 16;
      a.push({ t: "rect", x: r, y: h, w: m, h: 10, rx: 5, color: w.track }), a.push({ t: "rect", x: r, y: h, w: Math.min(m, m * o / i || 0), h: 10, rx: 5, color: o > i ? w.refuse : w.bar }), s.floor !== void 0 && a.push({ t: "line", x1: r + m * s.floor / i, y1: h - 4, x2: r + m * s.floor / i, y2: h + 14, color: w.ink, width: 2 });
    } else {
      const h = n.k, r = L + 86 + Y(t, !1);
      a.push({ t: "rect", x: l.start + 6, y: r, w: l.size - 12, h: 10, rx: 5, color: w.track }), a.push({ t: "rect", x: l.start + 6, y: r, w: Math.max(0, Math.min(l.size - 12, (l.size - 12) * o / i || 0)), h: 10, rx: 5, color: o > i ? w.refuse : w.bar }), s.floor !== void 0 && a.push({ t: "line", x1: l.start + s.floor * h, y1: r - 6, x2: l.start + s.floor * h, y2: r + 16, color: w.ink, width: 2 }), s.cap !== void 0 && l.start + s.cap * h <= n.width && a.push({ t: "line", x1: l.start + s.cap * h, y1: r - 6, x2: l.start + s.cap * h, y2: r + 16, color: w.refuse, width: 2, dash: "3 2" });
    }
    if (c < t.lanes.length - 1) {
      const h = l.start + l.size;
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
const fn = (t, e) => Math.round(t / e) * e, ve = {
  laneCues: !0,
  notes: (t, e, n, a) => vt(O(t, e).parts, t, n, a),
  editsBetween: Q,
  label: on,
  places(t, e) {
    const { parts: n, width: a, height: s } = O(t, e);
    return { parts: n, width: a, height: s };
  },
  layer: (t) => wt(t, Me),
  chooser(t, e, n, a = {}) {
    const s = jt(t, e).map((c) => Jt(t, e, c.id));
    return s.length < 2 ? null : an(J(t, "card-" + e, n, (c) => j(O(c, a).parts), (c, l) => c.closest(s).withFloating({ ghost: { opacity: 0.3 } }).whenFar(l)), t, e, O(t, a).parts, s);
  },
  refusalAt(t, e, n, a, s) {
    const { parts: c } = O(t, s), l = t.cards.find((i) => i.id === e);
    for (const i of t.lanes) {
      if (i.id === l.laneId || !rt(c.find((h) => h.name === "column-" + i.id), a)) continue;
      const o = Kn(t, e, i.id);
      return o ? { laneId: i.id, reason: o, override: { edit: { kind: "move_card", card: { id: e }, lane: { id: i.id } } } } : null;
    }
    return null;
  },
  handleDrag(t, e, n, a) {
    const s = Kt(e);
    if (s) return Se(t, s, e, n, a);
    const c = e.slice(7), l = t.lanes.findIndex((u) => u.id === c), i = t.lanes[l + 1];
    if (l < 0 || !i) return null;
    const o = Gn(t, { laneId: c }), h = t.budget.step, r = (u) => {
      const x = Math.min(o.max, Math.max(o.min, fn(u, h)));
      return Ct(t, i.id, c, x);
    }, m = O(t, a), d = m.narrow ? it / t.budget.total : H / t.budget.total, f = m.parts.find((u) => u.name === e), g = J(t, e, n, (u) => j(O(u, a).parts), (u) => u.varyFunc([0], ([x]) => Ct(t, i.id, c, x), { constraint: (x) => [
      ...yn([o.min, x.lanes[l].allocation - t.lanes[l].allocation, o.max])
    ] }));
    return (u) => {
      const p = (m.narrow ? u.y - n.y - f.y : u.x - n.x - f.x) / d, y = g?.(u), S = y ? y.lanes[l].allocation - t.lanes[l].allocation : p, v = { next: r(S) };
      return p > o.max + h / 2 ? { ...v, clampedReason: o.reasons.max } : p < o.min - h / 2 ? { ...v, clampedReason: o.reasons.min } : v;
    };
  },
  keyEdit(t, e, { key: n }) {
    if (n !== "ArrowLeft" && n !== "ArrowRight" && n !== "ArrowUp" && n !== "ArrowDown") return null;
    const a = Kt(e);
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
function Se(t, e, n, a, s) {
  const c = O(t, s), l = c.parts.find((m) => m.name === n);
  if (!l) return null;
  const i = t.budget.total, o = t.budget.step, h = { ...s, gaugeScale: i, ...e === "start" && { gaugeAnchor: "start" } }, r = Xn(t);
  return (m) => {
    const d = (c.narrow ? m.y - a.y - l.y : m.x - a.x - l.x) / c.k, f = i + fn(e === "end" ? d : -d, o), g = xt(t, f, e);
    if (typeof g != "string") return { next: g, layout: h };
    const u = xt(t, Math.min(r.max, Math.max(r.min, f)), e);
    return { next: typeof u == "string" ? t : u, layout: h, clampedReason: g, refusal: g };
  };
}
const gn = { "launch-plan": pt, "hiring-plan": pt, pipeline: we, budget: ve };
function Te(t, e) {
  gn[t] = e;
}
function Oe(t) {
  const e = gn[t];
  if (!e && t === "nest") throw new Error("The nested board's kit has not loaded: import slateboxjs/boards/nest first.");
  if (!e && t === "grid") throw new Error("The grid sheet's kit has not loaded: import slateboxjs/boards/grid first.");
  if (!e && t === "axis") throw new Error("The axis board's kit has not loaded: import slateboxjs/boards/axis first.");
  if (!e) throw new Error(`No board kit for "${t}". Only a launch plan, a hiring plan, a pipeline, a budget, a nested board, a grid sheet and an axis board have one.`);
  return e;
}
function Ae(t) {
  return t < 600 ? { narrow: !0, width: Math.max(300, Math.round(t - 32)) } : {};
}
export {
  ya as GRID_MAX_STAMPS,
  wa as GRID_MAX_TILES,
  ka as GRID_TRAY,
  Ma as MIN_CELL,
  va as PX_PER_INCH,
  Fe as amountLimits,
  Be as amountOf,
  Ei as amountRules,
  ls as axisAnswered,
  cs as axisAreas,
  hs as axisFamily,
  ds as axisHistogram,
  us as axisLimits,
  fs as axisLocked,
  gs as axisPlace,
  xs as axisResponse,
  ps as axisRuleKindIds,
  ms as axisRuleSentence,
  ys as axisRules,
  ws as axisSamples,
  ks as axisSetRange,
  Ms as axisSnap,
  vs as axisStep,
  Ss as axisText,
  Rs as axisTicks,
  Ws as axisValueOfX,
  _s as axisX,
  De as bandOf,
  Fi as behaviourEditsBetween,
  Sa as bingoSample,
  Ae as boardLayoutFor,
  Bi as bordaOrder,
  Bn as brokenWaits,
  Vn as budgetCaption,
  Un as budgetCommitted,
  jn as budgetHeader,
  ve as budgetKit,
  O as budgetLayout,
  Gn as budgetLimits,
  Mt as budgetOver,
  Kn as budgetRefusal,
  Di as budgetRules,
  Ni as budgetShiftLimits,
  Hi as budgetShiftRefusal,
  Xn as budgetTotalBounds,
  Ii as budgetTotalFixed,
  $s as buildAxisComponent,
  Gi as buildLearnComponent,
  Fs as byOrder,
  zn as cascadeStops,
  Ra as cellAt,
  Wa as cellBox,
  _a as cellSize,
  $a as cellSizeProblem,
  Ls as checkAxis,
  La as checkGrid,
  Is as checkNest,
  Gs as checkNestMove,
  En as checkTime,
  qt as clockOf,
  Ts as closenessInk,
  wt as createBoardLayer,
  Ne as currencyOf,
  dt as dateName,
  He as dayFromWords,
  Wn as dayMap,
  $ as dayWords,
  Ie as days,
  Ta as defaultSpan,
  Ge as downstreamTasks,
  Tn as dragTaskEdge,
  Ke as earliestLaunch,
  Xe as edgeValues,
  Os as estimateLine,
  As as estimateSample,
  Ks as extend,
  Ve as extendWorkshopEdits,
  Oa as fits,
  Aa as flashcardSample,
  za as freeCells,
  Ue as goLiveSample,
  Ca as gridCaption,
  Pa as gridCardText,
  Ea as gridFamily,
  Fa as gridFromNote,
  Ba as gridNeeds,
  Da as gridNoteText,
  Na as gridOverridable,
  Ha as gridPages,
  Ia as gridPrintProblems,
  Ga as gridRuleSentence,
  Ka as gridRules,
  Xa as gridSamples,
  Va as gridSheet,
  Ua as gridTileTypes,
  on as handleLabel,
  J as headlessDrag,
  Ye as hireLagFor,
  tn as hireStarts,
  je as hiringPlanRules,
  Je as hiringPlanSample,
  Fn as holdOthers,
  Ya as inBounds,
  rt as inside,
  Bs as isOrderKey,
  dr as isOrgChart,
  N as isoAt,
  Qe as isoTime,
  Oe as kitFor,
  Ze as landPlanNote,
  qe as launchDayOn,
  nn as launchFinish,
  Tt as launchHard,
  be as launchIndex,
  E as launchLayout,
  Zt as launchLinkRefusal,
  rn as launchLinkTargets,
  $n as launchOverrun,
  ti as launchPlanCaption,
  pt as launchPlanKit,
  _n as launchPlanLimits,
  ni as launchPlanRefusal,
  ei as launchPlanRules,
  ii as launchPlanSample,
  ai as launchTaskText,
  si as launchTooEarly,
  w as layerInk,
  Ki as learnComponentKinds,
  Cn as legalRuns,
  U as lineWord,
  Pt as m,
  T as money,
  Qt as moneyExact,
  ri as monthNames,
  Ot as moveLaunch,
  On as movePlanStart,
  Xs as nestAlias,
  Vs as nestAreas,
  ur as nestAxes,
  Us as nestCardText,
  Ys as nestDepth,
  js as nestDrags,
  Js as nestEmptyDrop,
  Qs as nestFamily,
  Zs as nestKids,
  qs as nestLegal,
  bs as nestMeasure,
  tr as nestMeasureWords,
  nr as nestPlace,
  fr as nestQuadrants,
  er as nestRoots,
  ir as nestRules,
  gr as nestScores,
  ar as nestSentence,
  sr as nestSubtree,
  oi as nextCardId,
  li as nextMonday,
  ci as noteNumbers,
  C as o,
  ja as occupancy,
  gt as offsetOf,
  Ds as orderBetween,
  Ns as orderKeys,
  hi as ownField,
  Ja as pageName,
  Qa as pageSize,
  vt as partNotes,
  j as partsGeometry,
  Ln as pastTheLine,
  Xi as pipelineBoard,
  zt as pipelineCaption,
  Vi as pipelineDelight,
  kt as pipelineForecast,
  Yn as pipelineGauge,
  we as pipelineKit,
  P as pipelineLayout,
  Hn as pipelineLimits,
  Ui as pipelineOutline,
  In as pipelineRefusal,
  Yi as pipelineResponse,
  ji as pipelineRules,
  Ji as pipelineRun,
  ut as pipelineStageOver,
  Qi as planBudgetMove,
  di as planDrags,
  ui as planEdit,
  fi as planFixed,
  gi as planLaunchPlanMove,
  xi as planPastRule,
  Zi as planPipelineMove,
  pi as planProblem,
  mi as planProblems,
  qi as planSamples,
  yi as planStartBy,
  An as planWeeksProblem,
  wi as planWords,
  ki as presetRules,
  Za as printSize,
  xr as quadrantOf,
  bi as rankBoard,
  ta as rankCompare,
  na as rankDelight,
  ea as rankOutline,
  ia as rankResponse,
  aa as rankTally,
  Mi as readClock,
  vi as readNoteNumbers,
  qa as readingOrder,
  ba as reflow,
  Te as registerBoardKit,
  rr as registerNestPlus,
  Si as renamedNumbers,
  Pe as renderLayerShapes,
  sa as restoreWorkshop,
  or as roleOf,
  Ri as runwayCap,
  Wi as runwayHeader,
  Dn as runwayMonths,
  Nn as runwayWords,
  ra as sampleBudget,
  _i as sampleLaunchPlan,
  oa as samplePipeline,
  z as scheduleLaunch,
  pr as scoreBoard,
  mr as scoresIn,
  Ct as shiftBudget,
  B as shortDate,
  q as snapStep,
  ts as spanOf,
  zs as spectrumSample,
  Pn as startHandle,
  at as startHandleCard,
  lr as tidyKeys,
  ns as tileName,
  es as tileTypeOf,
  is as tileWords,
  $i as timeFamily,
  Li as timeProblems,
  Ti as timeRuleKindIds,
  Oi as timeSentence,
  Cs as timelineSample,
  A as tint,
  la as treeBoard,
  ca as treeDelight,
  ha as treeKeptSubtree,
  da as treeOutline,
  ua as treeResponse,
  fa as treeTruthSpoken,
  ga as truthFromKey,
  bt as tryTask,
  as as usedCells,
  Ps as validateAxis,
  xa as validateBudget,
  ss as validateGrid,
  Ai as validateHiringPlan,
  zi as validateLaunchPlan,
  cr as validateNest,
  pa as validatePipeline,
  sn as w,
  Lt as waitsRefusal,
  At as weekdayAt,
  Ci as weekendAt,
  xt as withBudgetTotal,
  en as withLink,
  Rn as withPlanStart,
  G as withTaskValue,
  rs as worksheetSample,
  Q as workshopEditsBetween
};
