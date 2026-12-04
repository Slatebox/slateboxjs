import { Vec2 as Rt, getElementPositionCheap as un, translate as fn, dragSpecToBehavior as gn, param as Gt, moreThan as It, lessThan as Kt, inOrder as pn } from "./dragology.mjs";
import { workshopOverrideLine as Vt, appearanceEditsBetween as xn, appearanceLook as mn, DEFAULT_CARD_LOOK as F, cardEdge as ht, roundedBox as yn, h as wn, PLAIN_CARD_FILL as kn, createBoardLayer as wt, laneColors as G, H as nt, layerInk as w, workshopDestinations as Ut, workshopCandidate as Xt, L as Wt } from "./workshop-model.mjs";
import { d as Ae, i as ze, c as Ce, o as Ee, renderLayerShapes as Pe } from "./workshop-model.mjs";
import { startHandleCard as at, dayWords as L, scheduleLaunch as z, e as Yt, m as T, dateName as dt, lineWord as X, withPlanStart as Mn, offsetOf as gt, launchLinkRefusal as jt, snapStep as Q, dayMap as vn, clockOf as Jt, waitsRefusal as Lt, tryTask as Zt, launchPlanLimits as Sn, launchOverrun as _n, withTaskValue as I, hireStarts as qt, isoAt as N, launchHard as Ot, pastTheLine as Rn, dragTaskEdge as Wn, moveLaunch as Tt, movePlanStart as Ln, planWeeksProblem as On, cascadeStops as Tn, legalRuns as $n, startHandle as An, checkTime as zn, holdOthers as Cn, weekdayAt as $t, shortDate as D, brokenWaits as En, runwayMonths as Pn, runwayWords as Fn, launchFinish as Qt, withLink as bt } from "./workshop-plans.mjs";
import { a as De, d as Be, bandOf as Ne, c as He, dayFromWords as Ge, g as Ie, downstreamTasks as Ke, earliestLaunch as Ve, edgeValues as Ue, extendWorkshopEdits as Xe, goLiveSample as Ye, hireLagFor as je, hiringPlanRules as Je, hiringPlanSample as Ze, isoTime as qe, landPlanNote as Qe, launchDayOn as be, launchIndex as ti, launchPlanCaption as ni, launchPlanRefusal as ei, launchPlanRules as ii, launchPlanSample as ai, launchTaskText as si, launchTooEarly as ri, monthNames as oi, n as li, nextMonday as ci, b as hi, o as di, planDrags as ui, planEdit as fi, planFixed as gi, planLaunchPlanMove as pi, planPastRule as xi, planProblem as mi, planProblems as yi, planStartBy as wi, planWords as ki, presetRules as Mi, readClock as vi, f as Si, r as _i, runwayCap as Ri, runwayHeader as Wi, sampleLaunchPlan as Li, timeFamily as Oi, timeProblems as Ti, timeRuleKindIds as $i, timeSentence as Ai, validateHiringPlan as zi, validateLaunchPlan as Ci, weekendAt as Ei } from "./workshop-plans.mjs";
import b from "react";
import { withBudgetTotal as pt, pipelineForecast as kt, budgetOver as Mt, pipelineLimits as Dn, pipelineRefusal as Bn, pipelineCaption as At, pipelineStageOver as ut, budgetLimits as Nn, budgetRefusal as Hn, budgetTotalBounds as Gn, budgetCaption as In, shiftBudget as zt, budgetCommitted as Kn } from "./workshop-rules.mjs";
import { amountRules as Fi, behaviourEditsBetween as Di, bordaOrder as Bi, budgetRules as Ni, budgetShiftLimits as Hi, budgetShiftRefusal as Gi, budgetTotalFixed as Ii, buildLearnComponent as Ki, learnComponentKinds as Vi, pipelineBoard as Ui, pipelineDelight as Xi, pipelineOutline as Yi, pipelineResponse as ji, pipelineRules as Ji, pipelineRun as Zi, planBudgetMove as qi, planPipelineMove as Qi, planSamples as bi, rankBoard as ta, rankCompare as na, rankDelight as ea, rankOutline as ia, rankResponse as aa, rankTally as sa, restoreWorkshop as ra, sampleBudget as oa, samplePipeline as la, treeBoard as ca, treeDelight as ha, treeKeptSubtree as da, treeOutline as ua, treeResponse as fa, treeTruthSpoken as ga, truthFromKey as pa, validateBudget as xa, validatePipeline as ma } from "./workshop-rules.mjs";
import { checkNest as wa, checkNestMove as ka, extend as Ma, nestAlias as va, nestAreas as Sa, nestCardText as _a, nestDepth as Ra, nestDrags as Wa, nestEmptyDrop as La, nestFamily as Oa, nestKids as Ta, nestLegal as $a, nestMeasure as Aa, nestMeasureWords as za, nestPlace as Ca, nestRoots as Ea, nestRules as Pa, nestSentence as Fa, nestSubtree as Da, registerNestPlus as Ba, roleOf as Na, tidyKeys as Ha, validateNest as Ga } from "./workshop-nest.mjs";
import { isOrgChart as Ka, nestAxes as Va, nestQuadrants as Ua, nestScores as Xa, quadrantOf as Ya, scoreBoard as ja, scoresIn as Ja } from "./workshop-nest-plus.mjs";
import { GRID_MAX_STAMPS as qa, GRID_MAX_TILES as Qa, GRID_TRAY as ba, MIN_CELL as ts, PX_PER_INCH as ns, bingoSample as es, cellAt as is, cellBox as as, cellSize as ss, cellSizeProblem as rs, checkGrid as os, defaultSpan as ls, fits as cs, flashcardSample as hs, freeCells as ds, gridCaption as us, gridCardText as fs, gridFamily as gs, gridFromNote as ps, gridNeeds as xs, gridNoteText as ms, gridOverridable as ys, gridPages as ws, gridPrintProblems as ks, gridRuleSentence as Ms, gridRules as vs, gridSamples as Ss, gridSheet as _s, gridTileTypes as Rs, inBounds as Ws, occupancy as Ls, pageName as Os, pageSize as Ts, printSize as $s, readingOrder as As, reflow as zs, spanOf as Cs, tileName as Es, tileTypeOf as Ps, tileWords as Fs, usedCells as Ds, validateGrid as Bs, worksheetSample as Ns } from "./workshop-grid.mjs";
function j(t, e = []) {
  const n = t.filter((a) => a.name.startsWith("card-") || a.name.startsWith("handle-"));
  return b.createElement(
    "g",
    null,
    ...n.map((a) => /* @__PURE__ */ b.createElement("g", { id: a.name, transform: fn(a.x, a.y) }, /* @__PURE__ */ b.createElement("rect", { width: a.width, height: a.height }))),
    ...t.filter((a) => e.includes(a.name)).map((a) => /* @__PURE__ */ b.createElement("rect", { id: "target-" + a.name.slice(5), x: a.x, y: a.y, width: a.width, height: a.height }))
  );
}
function J(t, e, n, a, s) {
  let c;
  const i = {
    draggable: (r) => (c ?? (c = r.d), a(r.state)),
    draggedPath: e + "/",
    draggedId: e,
    anchorPos: Rt(n.x, n.y),
    startState: t,
    debug: { varyVisualizer: !1 }
  };
  if (!un(i, t) || !c) return null;
  const o = gn(s(c, t), i);
  return (r) => o({ pointer: Rt(r.x, r.y) }).dropState;
}
const rt = (t, e, n = 0) => !!t && e.x >= t.x - n && e.x <= t.x + t.width + n && e.y >= t.y - n && e.y <= t.y + t.height + n;
function tn(t, e, n, a, s) {
  if (!t) return null;
  const c = e.cards.find((l) => l.id === n).laneId;
  return (l) => {
    const i = t(l);
    if (i !== e && JSON.stringify(i) !== JSON.stringify(e)) return i;
    const o = a.find((r) => r.name.startsWith("column-") && r.name !== "column-" + c && rt(r, l));
    return o && s.find((r) => r.cards.find((u) => u.id === n).laneId === o.name.slice(7)) || i;
  };
}
function nn(t, e) {
  const n = Vt(e);
  return n ? t + `
` + n : t;
}
const C = { fill: "#fde3d7", line: "#c2410c", ink: "#9a3412" };
function A(t, e) {
  const n = (a) => Math.round(parseInt(t.slice(a, a + 2), 16) * (1 - e) + 255 * e).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function Z(t, e) {
  if (t.clock && e.clock && t.clock.origin !== e.clock.origin) {
    const i = Mn(t, gt(t.clock.origin, e.clock.origin));
    return [{ kind: "set_plan_start", start: e.clock.origin }, ...Z(i, e)];
  }
  if (t.budget && e.budget && t.budget.total !== e.budget.total) {
    const i = (u) => JSON.stringify(u.lanes.map((m) => m.allocation)), o = ["end", "start"].map((u) => ({ edge: u, made: pt(t, e.budget.total, u) })).filter((u) => typeof u.made != "string"), r = o.find((u) => i(u.made) === i(e)) ?? o[0];
    if (r) return [{ kind: "set_budget_total", amount: e.budget.total, ...r.edge === "start" && { edge: "start" } }, ...Z(r.made, e)];
  }
  const n = [];
  t.hiring && e.hiring && t.hiring.weeks !== e.hiring.weeks && n.push({ kind: "set_plan_weeks", weeks: e.hiring.weeks });
  const a = new Map(t.cards.map((i) => [i.id, i]));
  for (const i of e.cards) {
    const o = a.get(i.id), r = { id: i.id };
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
    o.label !== i.label && n.push({ kind: "rename_card", card: r, label: i.label });
    const u = n.length;
    for (const m of o.dependsOn ?? []) i.dependsOn?.includes(m) || n.push({ kind: "unlink_tasks", card: r, waitsOn: { id: m } });
    for (const m of i.dependsOn ?? []) o.dependsOn?.includes(m) || n.push({ kind: "link_tasks", card: r, waitsOn: { id: m } });
    o.laneId !== i.laneId && n.push({ kind: "move_card", card: r, lane: { id: i.laneId } }), (n.length > u && i.duration !== void 0 && n.slice(u).some((m) => m.kind !== "move_card") || o.duration !== i.duration || (o.lag ?? 0) !== (i.lag ?? 0)) && n.push({ kind: "set_task", card: r, duration: i.duration, lag: i.lag ?? 0 }), i.amount !== void 0 && o.amount !== i.amount && n.push({ kind: "set_amount", card: r, amount: i.amount });
  }
  for (const i of t.cards) e.cards.some((o) => o.id === i.id) || n.push({ kind: "remove_card", card: { id: i.id } });
  e.launch && t.launch?.day !== e.launch.day && n.push({ kind: "set_launch_day", day: e.launch.day }), e.hiring?.funding && t.hiring?.funding?.day !== e.hiring.funding.day && n.push({ kind: "set_funding", day: e.hiring.funding.day }), e.forecast && t.forecast?.target !== e.forecast.target && n.push({ kind: "set_target", amount: e.forecast.target });
  const s = e.lanes.map((i) => ({ id: i.id, by: (i.allocation ?? 0) - (t.lanes.find((o) => o.id === i.id)?.allocation ?? 0) })), c = s.filter((i) => i.by < 0), l = s.filter((i) => i.by > 0);
  for (const i of l)
    for (const o of c) {
      const r = Math.min(i.by, -o.by);
      r <= 0 || (n.push({ kind: "shift_budget", from: { id: o.id }, to: { id: i.id }, amount: r }), i.by -= r, o.by += r);
    }
  for (const i of e.lanes) {
    const o = t.lanes.find((r) => r.id === i.id);
    o && o.label !== i.label && n.push({ kind: "rename_lane", lane: { id: i.id }, label: i.label }), o && o.capacity !== i.capacity && n.push({ kind: "set_lane_capacity", lane: { id: i.id }, capacity: i.capacity ?? null });
  }
  return t.title !== e.title && n.push({ kind: "rename_workshop", title: e.title }), n.push(...xn(t, e)), n;
}
function Vn(t) {
  const e = t.forecast?.currency;
  return `Forecast ${T(kt(t), e)} of ${T(t.forecast?.target ?? 0, e)}`;
}
function Un(t) {
  const e = t.lanes.filter((n) => Mt(t, n.id) > 0).length;
  return `${Yt(t.budget?.total ?? 0, t.budget?.currency)} · ` + (e ? `${e} ${e === 1 ? "team" : "teams"} over budget` : "balanced");
}
function en(t, e) {
  return t.cards.filter((n) => jt(t, e, n.id) === null).map((n) => n.id);
}
function Xn(t, e, n, a) {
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
    const o = mn(e.appearance, i.name, i), r = { ...i, ...o, height: o.height ?? i.height }, u = r.name.startsWith("handle-"), m = !a.plainCards && r.name.startsWith("card-") && i.line === void 0 && !r.image;
    let h;
    if (m) {
      const g = a.card, x = r.fill && r.fill !== kn ? r.fill : void 0, y = x ?? g?.backgroundColor ?? a.backgroundColor ?? F.backgroundColor, _ = x ? ht(y) : g ? g.borderColor ?? ht(y) : a.borderColor ?? ht(y), v = g?.cornerRadius ?? a.cornerRadius ?? F.cornerRadius;
      Object.assign(r, {
        fill: y,
        line: r.line ?? _ ?? F.borderColor,
        lineWidth: r.lineWidth ?? g?.borderWidth ?? a.borderWidth ?? F.borderWidth,
        ink: r.ink ?? (x ? void 0 : g?.textColor) ?? a.textColor ?? F.textColor,
        vectorPath: r.vectorPath ?? (v > 0 ? yn(r.width, r.height, v) : void 0)
      }), h = g ? g.effect : F.effect;
    }
    const f = r.text ?? "", p = r.name.startsWith("lane-") ? wn(f, r.fontSize ?? l, r.width - 12, r.height - 6) : null, d = p?.text ?? f;
    return { options: {
      id: r.name,
      text: d,
      name: e.cards.find((g) => "card-" + g.id === r.name)?.label ?? f,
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
      ...m && a.card?.fontFamily || a.fontFamily ? { fontFamily: m && a.card?.fontFamily || a.fontFamily } : {},
      ...r.weight && { fontWeight: r.weight },
      ...h && { filters: { vect: h } },
      fontSize: p?.fontSize ?? Xn(d, r.fontSize ?? l, r.width - 12, r.height - 6)
    }, relationships: { associations: [] } };
  });
}
function an(t, e) {
  const n = e.slice(7), a = at(e), s = a !== null && t.cards.find((i) => i.id === a);
  if (s) return `${s.label} start, ${L(t, z(t).get(s.id).from)}. Left and Right move it; the end stays.`;
  if (t.budget && (n === "_first" || n === "_last")) {
    const i = n === "_first" ? t.lanes[0] : t.lanes.at(-1);
    return `Budget ${n === "_first" ? "start" : "end"}, total ${Yt(t.budget.total, t.budget.currency)}. ${n === "_first" ? "Left" : "Right"} grows it, ${n === "_first" ? "Right" : "Left"} shrinks it, by ${T(t.budget.step, t.budget.currency)}; ${i.label} gains or gives first.`;
  }
  if (n === "_first" && t.clock) return `First day, ${dt(t.clock.origin, 0)}. Left and Right move it; every task keeps its dates.`;
  if (n === "_last" && t.hiring && t.clock) return `Last week, to ${dt(t.clock.origin, t.hiring.weeks * 7 - 1)} (${t.hiring.weeks} weeks). Left and Right move it a week.`;
  if (n === "funding" && t.hiring?.funding && t.clock) return `Funding round, ${dt(t.clock.origin, t.hiring.funding.day)}. Left and Right move it a week.`;
  if (n === "launch") return t.clock ? `${X(t).charAt(0).toUpperCase() + X(t).slice(1)}, ${L(t, t.launch.day)}. Left and Right move it.` : `Launch day, day ${t.launch?.day}. Left and Right move it.`;
  const c = t.cards.find((i) => i.id === n);
  if (c) return `${c.label} length, ${c.duration} days. Left and Right change it.`;
  const l = t.lanes.findIndex((i) => i.id === n);
  return l >= 0 && t.lanes[l + 1] ? `Divider between ${t.lanes[l].label} and ${t.lanes[l + 1].label}. Left and Right move money.` : null;
}
const sn = "#c2410c", ot = "handle-_first", lt = "handle-_last", Yn = 32, Ct = 44, st = 20, jn = (t, e) => t ? 0 : Math.min(22, Math.max(4, Math.floor(e / 3)));
function P(t, e = {}) {
  const n = !!e.narrow, a = t.kind === "hiring-plan", s = z(t), c = !a && Ot(t) && t.cards.some((k) => k.override), l = a ? t.hiring.weeks * 7 : Ot(t) ? Math.max(t.launch.day, c ? Math.max(...[...s.values()].map((k) => Math.ceil(k.to))) : 0) : Math.ceil(t.launch.day * 4 / 3), i = Rn(t), o = [], r = /* @__PURE__ */ new Map(), u = n ? 8 : 168, m = n ? 88 : u + 40, h = n ? Math.max(300, e.width ?? 390) : Math.max(720, e.width ?? 1200), f = e.dayWidth ? Math.max(h, Math.ceil(m + l * e.dayWidth)) : h, p = e.maxWidth !== void 0 && f > e.maxWidth ? Math.max(h, Math.floor(e.maxWidth)) : f, d = e.dayWidth && p === f ? e.dayWidth : (p - m) / l, g = (k) => G[t.lanes.findIndex((M) => M.id === k) % G.length], x = (k, M) => {
    const W = t.cards.find((V) => V.id === k), S = s.get(k), R = { x: u + S.from * d, y: M, width: (S.to - S.from) * d, height: n ? Ct : Yn };
    r.set(k, R);
    const K = i.has(k);
    if (o.push({
      name: "card-" + k,
      ...R,
      text: n ? "" : a ? W.label : `${W.label} · ${W.duration}d`,
      fill: K ? "#fde3d7" : n ? g(W.laneId) : a ? A(g(W.laneId), 0.45) : "#fffdf6",
      line: K || S.critical && !a ? sn : "#667872",
      lineWidth: K || S.critical && !a ? 2.5 : 1,
      fontSize: 13
    }), !(a && n)) {
      const V = jn(n, R.width), ct = n ? 44 : 22, St = R.y + R.height / 2 - 22, _t = n ? Math.max(-12, R.x - ct) : R.x - ct;
      o.push({ name: An(k), x: _t, y: St, width: Math.max(24, R.x + V - _t), height: 44 }), o.push({ name: "handle-" + k, x: R.x + R.width - V, y: St, width: V + ct, height: 44 });
    }
  };
  let y, _, v;
  if (n) {
    const k = (p - 16 - 8 * (t.lanes.length - 1)) / t.lanes.length;
    t.lanes.forEach((M, W) => {
      const S = 8 + W * (k + 8);
      o.push({ name: "column-" + M.id, x: S, y: 30, width: k, height: 72, fill: A(g(M.id), 0.6), line: A(g(M.id), 0.1) }), o.push({ name: "lane-" + M.id, x: S + 4, y: 34, width: k - 8, height: 28, text: M.label, fill: g(M.id), fontSize: 14 }), o.push({ name: "caption-" + M.id, x: S + 4, y: 64, width: k - 8, height: 34, text: "", fill: "transparent", lineWidth: 0, fontSize: 11 });
    }), v = 124, _ = 130, y = 138;
    for (const M of t.cards)
      x(M.id, y + st), y += Ct + st;
  } else {
    v = 48, _ = 56, y = _;
    for (const k of t.lanes) {
      const M = t.cards.filter((S) => S.laneId === k.id), W = Math.max(92, M.length * 44 + 20);
      o.push({ name: "column-" + k.id, x: 0, y, width: p, height: W, fill: A(g(k.id), 0.65), line: A(g(k.id), 0.1) }), o.push({ name: "lane-" + k.id, x: 8, y: y + 8, width: u - 24 - nt, height: 32, text: k.label, fill: g(k.id), fontSize: 15 }), o.push({ name: "caption-" + k.id, x: 8, y: y + 44, width: u - 24, height: 40, text: "", fill: "transparent", lineWidth: 0, fontSize: 13 }), M.forEach((S, R) => x(S.id, y + 10 + R * 44)), y += W + 4;
    }
  }
  return a ? t.hiring.funding && !n && o.push({ name: "handle-funding", x: u + t.hiring.funding.day * d - 22, y: 4, width: 44, height: 44 }) : o.push({ name: "handle-launch", x: u + t.launch.day * d - 22, y: n ? 104 : 4, width: 44, height: 44 }), t.clock && !(a && n) && o.push({ name: ot, x: u - 22, y: n ? 104 : 8, width: 44, height: 44 }), a && !n && o.push({ name: lt, x: u + l * d - 22, y: 8, width: 44, height: 44 }), { parts: o, width: p, height: y + 8, narrow: n, x0: u, dayW: d, gridTop: _, axisY: v, bars: r };
}
function Jn(t, e, n) {
  for (const a of e.parts) a.name.startsWith("caption-") && (a.text = n(a.name.slice(8)));
  return e;
}
function Zn(t, e, n = !1) {
  const a = t.x + t.width, s = Math.max(t.x + 4, a - 10), c = e.y + e.height / 2 > t.y + t.height / 2, l = c ? t.y + t.height : t.y, i = e.y + e.height / 2;
  if (n) {
    const o = e.x + Math.min(6, e.width / 2), r = c ? e.y : e.y + e.height, u = c ? r - st / 2 : r + st / 2;
    return { d: `M ${s} ${l} V ${u} H ${o} V ${r}`, arrow: { x: o, y: r, angle: c ? 90 : -90, note: { x: e.x - 6, y: i - 14 } } };
  }
  return { d: `M ${s} ${l} V ${i} H ${e.x}`, arrow: { x: e.x, y: i, angle: 0 } };
}
const qn = (t, e = !1) => Math.ceil(t.length * 13 * (e ? 0.6 : 0.56));
function Qn(t, e) {
  const n = P(t, e.layout), a = t.kind === "hiring-plan", s = z(t), c = Math.round((n.width - (n.narrow ? 88 : n.x0 + 40)) / n.dayW), l = Jt(t), i = [];
  if (l?.workdays)
    for (let h = 0; h < c; h++) $t(l.origin, h) === 6 && i.push({ t: "rect", x: n.x0 + h * n.dayW, y: n.gridTop, w: 2 * n.dayW, h: n.height - 8 - n.gridTop, color: n.narrow ? w.canvasTrack : w.track, opacity: 0.7 });
  for (const h of t.behaviour?.rules ?? []) if (l && h.on && h.kind === "blackout") {
    const f = gt(l.origin, h.start), p = gt(l.origin, h.end) + 1, d = n.x0 + Math.max(0, f) * n.dayW, g = (Math.min(c, p) - Math.max(0, f)) * n.dayW;
    if (g <= 0) continue;
    i.push({ t: "rect", x: d, y: n.gridTop, w: g, h: n.height - 8 - n.gridTop, color: w.refuse, opacity: 0.12 });
    for (let x = d; x < d + g; x += 10) i.push({ t: "line", x1: x, y1: n.gridTop, x2: Math.min(d + g, x + 10), y2: n.gridTop + 10, color: w.refuse, width: 0.6 });
    i.push({ t: "text", x: d + 3, y: n.gridTop + 22, text: h.label + " · " + D(h.start) + "–" + D(h.end), color: w.refuse, size: 11, bold: !0 });
  }
  for (let h = 0; h <= c; h++) {
    const f = n.x0 + h * n.dayW, p = l ? $t(l.origin, h) === 1 : h % 7 === 0;
    if (!p && n.dayW < 6) continue;
    i.push({ t: "line", x1: f, y1: n.gridTop, x2: f, y2: n.height - 8, color: n.narrow ? p ? w.canvasWeek : w.canvasFaint : p ? w.week : w.faint, width: p ? 1 : 0.5 });
    const d = a && l && N(l.origin, h).slice(8) <= "07" && p, g = l ? a ? d ? D(N(l.origin, h)).replace(/ \d+$/, "") : "" : D(N(l.origin, h)) : (n.narrow ? "W" : "Week ") + (h / 7 + 1);
    p && g && (!l || a || n.dayW * 7 > 44) && i.push({ t: "text", x: f + 3, y: n.axisY, text: g, color: w.canvasInk, size: 12 });
  }
  const o = new Set(En(t).map((h) => h.from + ">" + h.to));
  for (const h of t.cards) {
    for (const g of h.dependsOn ?? []) {
      const x = n.bars.get(g), y = n.bars.get(h.id);
      if (!x || !y) continue;
      const _ = s.get(g).critical && s.get(h.id).critical, v = t.cards.find((M) => M.id === g).label, k = o.has(g + ">" + h.id);
      i.push({
        t: "path",
        ...Zn(x, y, n.narrow),
        color: k ? w.refuse : _ ? sn : w.ink,
        width: k || _ ? 2 : 1.5,
        ...k && { dash: "5 4", role: "broken-" + g + "-" + h.id },
        unlink: { cardId: h.id, waitsOn: g, label: k ? `Remove the link: ${h.label} waits on ${v}, and starts before it ends` : `Remove the link: ${h.label} waits on ${v}` }
      });
    }
    const f = Vt(h), p = s.get(h.id), d = n.bars.get(h.id);
    if (a) {
      const g = t.hiring.bands.find((_) => _.id === h.band), x = d.x + d.width, y = n.x0 + c * n.dayW;
      y > x && i.push({ t: "rect", x, y: d.y + d.height / 2 - 3, w: y - x, h: 6, rx: 3, color: w.bar, opacity: 0.45 }), i.push({
        t: "text",
        x: n.narrow ? 8 : Math.min(x + 6, y - 120),
        y: n.narrow ? d.y - 6 : d.y + d.height / 2 - 6,
        text: (n.narrow ? h.label + " · " : "") + "starts " + D(N(l.origin, qt(t, h.id))) + (g ? " · " + T(g.monthly, t.hiring.currency) + "/mo" : "") + (f ? " · " + f : ""),
        color: f ? C.ink : w.ink,
        size: 12,
        role: "start-" + h.id
      });
      continue;
    }
    if (n.narrow) {
      const g = `${h.label} · ${h.duration}d` + (f ? " · moved anyway" : ""), x = qn(g, p.critical), y = d.x + 2 + x <= n.width - 8;
      i.push({
        t: "text",
        x: y ? d.x + 2 : Math.max(8 + x, Math.min(n.width - 8, d.x + d.width)),
        anchor: y ? "start" : "end",
        y: d.y - 7,
        text: g,
        color: w.canvasInk,
        size: 13,
        bold: p.critical,
        halo: w.halo,
        role: "words-" + h.id
      });
    }
    p.critical || i.push({ t: "text", x: d.x + d.width + (n.narrow ? 48 : 24), y: d.y + d.height / 2 + 4, text: "+" + p.slack + "d", color: n.narrow ? w.canvasInk : w.ink, size: 12, role: "slack-" + h.id }), f && !n.narrow && i.push({ t: "text", x: d.x + d.width + (p.critical ? 24 : 64), y: d.y + d.height / 2 + 4, text: f, color: C.ink, size: 12, halo: w.halo, role: "mark-" + h.id });
  }
  if (l && !(a && n.narrow) && i.push({ t: "rect", x: n.x0 - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: w.ink, opacity: 0.7, role: "edge-first" }), a && !n.narrow && i.push({ t: "rect", x: n.x0 + c * n.dayW - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: w.ink, opacity: 0.7, role: "edge-last" }), e.boardFocused && l) {
    const h = n.height + 2;
    i.push({ t: "text", x: n.x0, y: h, text: "Starts " + L(t, 0), color: w.accept, size: 11, bold: !0, anchor: "start", role: "span-start" });
    const f = a ? "Ends " + L(t, t.hiring.weeks * 7 - 1) : X(t).charAt(0).toUpperCase() + X(t).slice(1) + " " + L(t, t.launch.day), p = n.x0 + (a ? c : t.launch.day) * n.dayW;
    i.push({ t: "text", x: p, y: h, text: f, color: a ? w.ink : w.launch, size: 11, bold: !0, anchor: "end", role: "span-end" });
  }
  if (!(a && n.narrow)) for (const h of t.cards) {
    if (!n.narrow && e.focus !== h.id) continue;
    const f = n.bars.get(h.id), p = f.y + 6, d = f.height - 12, [g, x] = n.narrow ? [f.x - 10, f.x + f.width + 4] : [f.x + 3, f.x + f.width - 9], y = n.narrow ? 0.55 : 0.8;
    i.push(
      { t: "rect", x: g, y: p, w: 6, h: d, rx: 3, color: w.ink, opacity: y, role: "grip-start-" + h.id },
      { t: "rect", x, y: p, w: 6, h: d, rx: 3, color: w.ink, opacity: y, role: "grip-end-" + h.id }
    );
  }
  if (a) {
    const h = Pn(t), f = t.behaviour?.rules.find((g) => g.on && g.kind === "deadline"), p = f && f.kind === "deadline" && h < f.floor;
    i.push({
      t: "text",
      x: n.narrow ? 8 : n.x0,
      y: n.narrow ? 18 : 20,
      text: "Runway with these hires: " + Fn(h),
      color: p || e.refused ? w.refuse : w.canvasInk,
      size: 14,
      bold: !0,
      role: "header"
    });
    const d = t.hiring.funding;
    if (d && d.day <= c) {
      const g = n.x0 + d.day * n.dayW;
      i.push({ t: "line", x1: g, y1: 26, x2: g, y2: n.height - 8, color: w.accept, width: 2, dash: "6 4" }), n.narrow || i.push({ t: "rect", x: g - 4, y: 26, w: 8, h: 18, rx: 4, color: w.accept }), i.push({ t: "text", x: Math.max(g + 8, n.narrow ? 8 : n.x0 + 330), y: n.narrow ? 40 : 20, text: "Round +" + T(d.amount, t.hiring.currency) + " · " + D(N(l.origin, d.day)), color: w.accept, size: 12, bold: !0 });
    }
    if (n.narrow && i.push({ t: "text", x: 8, y: 58, text: "Read-only here: say a change in the chat.", color: w.ink, size: 12 }), e.clamp) {
      const g = n.parts.find((x) => x.name === e.clamp.name);
      g && i.push(...Pt(n, i, e.clamp.text, g, e.view));
    }
    return i;
  }
  const r = n.x0 + t.launch.day * n.dayW;
  i.push({ t: "line", x1: r, y1: n.narrow ? 112 : 26, x2: r, y2: n.height - 8, color: w.launch, width: 2, dash: "6 4" }), i.push({ t: "rect", x: r - 4, y: n.narrow ? 112 : 26, w: 8, h: 18, rx: 4, color: w.launch });
  const u = Qt(t), m = Math.max(0, ...[...s.values()].map((h) => h.to));
  if (i.push({
    t: "text",
    x: n.narrow ? 8 : n.x0,
    y: n.narrow ? 18 : 20,
    text: l ? "Done " + L(t, Math.ceil(m) - 1) + " · " + X(t) + " " + L(t, t.launch.day) : `Done day ${u} · launch day ${t.launch.day}`,
    color: e.refused ? w.refuse : w.canvasInk,
    size: 14,
    bold: !0,
    role: "header"
  }), e.clamp) {
    const h = n.parts.find((f) => f.name === e.clamp.name);
    h && i.push(...Pt(n, i, e.clamp.text, h, e.view));
  }
  return i;
}
const tt = 13, Et = 16, rn = (t, e) => t * (e ? 0.64 : 0.6), bn = (t, e) => t.x + t.w <= e.x || e.x + e.w <= t.x || t.y + t.h <= e.y || e.y + e.h <= t.y;
function te(t) {
  const e = t.size ?? 13, n = t.text.length * rn(e, t.bold);
  return { x: t.anchor === "end" ? t.x - n : t.anchor === "middle" ? t.x - n / 2 : t.x, y: t.y - e, w: n, h: e * 1.3 };
}
function ne(t, e) {
  const n = [];
  for (const a of t.split(/\s+/).filter(Boolean)) {
    const s = n.at(-1);
    s !== void 0 && s.length + 1 + a.length <= e ? n[n.length - 1] = s + " " + a : n.push(a);
  }
  return n;
}
let ft = null;
function Pt(t, e, n, a, s) {
  const c = [...t.bars.values()].map((x) => ({ x: x.x - 4, y: x.y - 3, w: x.width + 8, h: x.height + 6 }));
  for (const x of e)
    x.t === "text" ? c.push(te(x)) : x.t === "rect" && c.push({ x: x.x - 2, y: x.y - 2, w: x.w + 4, h: x.h + 4 });
  let l = t.narrow ? 6 : t.x0 + 2, i = t.width - 4, o = t.gridTop + 2, r = t.height - 6;
  s && Math.min(i, s.x + s.width - 8) - Math.max(l, s.x + 8) >= 160 && (l = Math.max(l, s.x + 8), i = Math.min(i, s.x + s.width - 8), Math.min(r, s.y + s.height - 8) - Math.max(o, s.y + 8) >= 40 && (o = Math.max(o, s.y + 8), r = Math.min(r, s.y + s.height - 8)));
  const u = { x: a.x + a.width / 2, y: a.y + a.height / 2 }, m = JSON.stringify([n, u, l, i, o, r, c.map((x) => [x.x, x.y, x.w, x.h].map(Math.round))]);
  if (ft?.key === m) return ft.shapes;
  const h = rn(tt, !0), f = Math.floor((i - l) / h), p = /* @__PURE__ */ new Map();
  for (const x of [1, 0.75, 0.6, 0.5, 0.42, 0.36]) {
    const y = ne(n, Math.max(8, Math.floor(f * x)));
    y.length <= 4 && p.set(y.join(`
`), y);
  }
  let d = null;
  for (const x of p.values()) {
    const y = Math.max(...x.map((v) => v.length)) * h, _ = x.length * Et + 2;
    if (!(y > i - l))
      for (let v = o; v + _ <= r; v += 3)
        for (let k = l; k + y <= i; k += 6) {
          const M = { x: k, y: v, w: y, h: _ }, W = Math.max(M.x - u.x, 0, u.x - (M.x + M.w)), S = Math.max(M.y - u.y, 0, u.y - (M.y + M.h)), R = Math.hypot(W, S) + (x.length - 1) * 24;
          d && R >= d.score || c.every((K) => bn(M, K)) && (d = { box: M, lines: x, score: R });
        }
  }
  const g = d ? [{ t: "text", x: d.box.x, y: d.box.y + tt - 1, text: n, lines: d.lines, lineHeight: Et, color: w.refuse, size: tt, bold: !0, role: "clamp" }] : [{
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
  return ft = { key: m, shapes: g }, g;
}
const et = (t, e = 1, n) => {
  const a = (c, l) => Math.round(c / l) * l, s = { ...t, cards: t.cards.map((c) => {
    const l = c.id === n ? e : 1, i = { ...c, duration: Math.max(l, a(c.duration, l)), lag: Math.max(0, a(c.lag ?? 0, l)) };
    return i.lag || delete i.lag, i;
  }) };
  return t.launch && (s.launch = { ...t.launch, day: Math.round(t.launch.day) }), t.hiring?.funding && (s.hiring = { ...t.hiring, funding: { ...t.hiring.funding, day: Math.round(t.hiring.funding.day) } }), s;
}, Ft = (t) => !!t.behaviour || t.kind === "hiring-plan";
function ee(t, e, n) {
  if (n !== "l" && n !== "L") return null;
  const a = /^card-(.+)$/.exec(e), s = a && t.cards.find((i) => i.id === a[1]);
  if (!s) return null;
  const c = (i) => t.cards.find((o) => o.id === i)?.label ?? i, l = [
    ...en(t, s.id).map((i) => ({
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
function ie(t, e, { key: n, shiftKey: a }) {
  if (n !== "ArrowLeft" && n !== "ArrowRight") return null;
  const s = (n === "ArrowLeft" ? -1 : 1) * Q(t);
  if (e === "handle-launch") return [{ kind: "set_launch_day", day: t.launch.day + Math.sign(s) }];
  if (e === "handle-funding") return [{ kind: "set_funding", day: t.hiring.funding.day + Math.sign(s) * 7 }];
  if (e === ot && t.clock) return [{ kind: "set_plan_start", start: N(t.clock.origin, Math.sign(s) * (t.kind === "hiring-plan" || Math.abs(s) > 1 ? 7 : 1)) }];
  if (e === lt && t.hiring) return [{ kind: "set_plan_weeks", weeks: t.hiring.weeks + Math.sign(s) }];
  const c = at(e), l = c !== null && t.cards.find((r) => r.id === c);
  if (l) return [{ kind: "set_task", card: { id: l.id }, duration: l.duration - s, lag: (l.lag ?? 0) + s }];
  const i = /^(card|handle)-(.+)$/.exec(e), o = i && t.cards.find((r) => r.id === i[2]);
  return o ? a || i[1] === "handle" ? [{ kind: "set_task", card: { id: o.id }, duration: o.duration + s }] : [{ kind: "set_task", card: { id: o.id }, lag: (o.lag ?? 0) + s }] : null;
}
const xt = {
  laneCues: !1,
  notes(t, e, n, a) {
    return vt(xt.places(t, e).parts, t, n, a);
  },
  editsBetween: Z,
  label: an,
  places(t, e) {
    const n = Jn(t, P(t, e), (a) => {
      const s = t.cards.filter((l) => l.laneId === a), c = z(t);
      return t.kind === "hiring-plan" ? s.length + (s.length === 1 ? " hire" : " hires") : `${s.length} ${s.length === 1 ? "task" : "tasks"} · ${s.filter((l) => c.get(l.id).critical).length} on the critical path`;
    });
    return { parts: n.parts, width: n.width, height: n.height };
  },
  layer: (t) => wt(t, Qn),
  chooser(t, e, n, a = {}) {
    const s = t.cards.findIndex((c) => c.id === e);
    return s < 0 ? null : t.kind === "hiring-plan" && a.narrow ? () => t : (Ft(t) ? oe : fe)(t, e, s, en(t, e), n, a);
  },
  refusalAt(t, e, n, a, s) {
    const c = P(t, s);
    for (const p of t.cards) {
      if (p.id === e || !rt(c.bars.get(p.id), a)) continue;
      const d = jt(t, e, p.id);
      return d ? { laneId: p.laneId, reason: d } : null;
    }
    const l = t.cards.find((p) => p.id === e), i = (l.lag ?? 0) + Math.round((a.x - n.x - c.bars.get(e).x) / c.dayW), o = (p) => {
      const d = { kind: "set_task", card: { id: e }, lag: p };
      return { edit: d, to: mt(t, d) };
    }, r = Q(t), u = z(t).get(e).start - (l.lag ?? 0), m = (p) => Math.max(p, -u);
    if (Ft(t)) {
      const p = z(t).get(e), d = Math.round(p.from + (a.x - n.x - c.bars.get(e).x) / c.dayW), g = (l.lag ?? 0) + vn(Jt(t)).idx(d) - p.start, x = m(Math.round(g / r) * r);
      if (x < -r && l.dependsOn?.length) return { laneId: l.laneId, reason: Lt(t, e, x), override: o(x) };
      const y = Zt(t, e, { lag: Math.max(0, x) });
      return typeof y == "string" ? { laneId: l.laneId, reason: y, lands: !0, override: o(Math.max(0, x)) } : null;
    }
    const h = m(Math.round(i / r) * r);
    if (h < -r && l.dependsOn?.length) return { laneId: l.laneId, reason: Lt(t, e, h), override: o(h) };
    const f = Sn(t, { cardId: e, field: "lag" });
    return i > f.max ? { laneId: l.laneId, reason: _n(I(t, { cardId: e, field: "lag" }, i), e) ?? f.reasons.max, override: o(i) } : null;
  },
  handleDrag(t, e, n, a) {
    const s = P(t, a);
    if (t.kind === "hiring-plan" && a.narrow) return null;
    const c = at(e);
    if (c !== null) return t.cards.some((i) => i.id === c) ? Dt(t, c, "start", n, s, e) : null;
    const l = e.slice(7);
    return t.cards.some((i) => i.id === l) ? Dt(t, l, "end", n, s, e) : e === "handle-launch" ? le(t, n, s, a) : e === "handle-funding" && t.hiring?.funding ? de(t, n, s) : e === ot && t.clock ? ce(t, n, s, a) : e === lt && t.hiring ? he(t, n, s, a) : null;
  },
  // A note let go over the days starts its task on the day under it; on the team names, or on a phone (rows, not days), at the start.
  noteDay(t, e, n) {
    const a = P(t, n);
    return a.narrow || e.x < a.x0 ? null : (e.x - a.x0) / a.dayW;
  },
  keyEdit: ie,
  overrideWords: mt,
  keyChoices: ee,
  cardKeys: "Left and Right move it a day, Shift changes its length, L chooses what it waits on.",
  cardOfPart(t, e) {
    const n = at(e) ?? /^(?:card|handle)-(.+)$/.exec(e)?.[1] ?? null;
    return n !== null && t.cards.some((a) => a.id === n) ? n : null;
  }
};
function Dt(t, e, n, a, s, c) {
  const l = s.parts.find((i) => i.name === c);
  return l ? (i) => {
    const o = Wn(t, e, n, (i.x - a.x - l.x) / s.dayW);
    if (o.next) return { next: o.next, ...o.reason && { clampedReason: o.reason } };
    const r = o.values.lag, u = ae(t, e, r) + se(t, e, r, o.values.duration) - 1;
    return {
      next: re(t, e, o.values) ?? t,
      clampedReason: o.refusal,
      refusal: o.refusal,
      override: {
        edit: { kind: "set_task", card: { id: e }, lag: r, duration: o.values.duration },
        to: n === "start" || t.kind === "hiring-plan" ? mt(t, { kind: "set_task", card: { id: e }, lag: r, duration: o.values.duration }) : "to end " + L(t, u)
      }
    };
  } : null;
}
function mt(t, e) {
  if (e.kind !== "set_task") return;
  const n = typeof e.card == "object" && e.card && "id" in e.card ? e.card.id : null, a = n ? t.cards.find((i) => i.id === n) : void 0;
  if (!a) return;
  let s = t;
  e.lag !== void 0 && (s = I(s, { cardId: a.id, field: "lag" }, e.lag)), e.duration !== void 0 && (s = I(s, { cardId: a.id, field: "duration" }, e.duration));
  const c = z(s).get(a.id);
  return t.kind === "hiring-plan" && t.clock ? "to start work " + L(s, qt(s, a.id)) + " (recruiting from " + L(s, c.from) + ")" : (e.lag === void 0 || e.lag === (a.lag ?? 0)) && e.duration !== void 0 && e.duration !== a.duration ? "to end " + L(s, c.to - 1) : "to start " + L(s, c.from);
}
function ae(t, e, n) {
  return z(I(t, { cardId: e, field: "lag" }, n)).get(e).from;
}
function se(t, e, n, a) {
  const s = z(I(I(t, { cardId: e, field: "lag" }, n), { cardId: e, field: "duration" }, a)).get(e);
  return s.to - s.from;
}
function re(t, e, n) {
  const a = t.cards.find((o) => o.id === e), s = Q(t), c = a.lag ?? 0, l = a.duration ?? 1, i = (o, r) => Math.sign(r - o) * s;
  for (let o = { ...n }; o.lag !== c || o.duration !== l; ) {
    if (o.lag !== c) {
      const u = i(o.lag, c);
      o = { lag: o.lag + u, duration: o.duration - u };
    } else o = { lag: c, duration: o.duration + i(o.duration, l) };
    const r = Zt(t, e, { lag: o.lag, duration: o.duration });
    if (typeof r != "string") return r;
  }
  return null;
}
function oe(t, e, n, a, s, c) {
  const l = Q(t), i = Tn(t), o = t.cards[n].laneId, r = (d) => {
    if (!i) return d;
    const g = Cn(t, d, /* @__PURE__ */ new Set([e]));
    return typeof g == "string" ? d : g;
  }, u = (d) => r(et(d, l, e)), m = (d) => j(P(r(d), c).parts, a.map((g) => "card-" + g)), f = (c.narrow ? [o] : t.lanes.map((d) => d.id)).flatMap((d) => $n(t, e, "lag", d === o ? void 0 : d).map((g) => ({ laneId: d, run: g })));
  if (!f.length) return () => t;
  const p = J(t, "card-" + e, s, m, (d, g) => {
    const x = d.closest(f.map(({ laneId: y, run: [_, v] }) => d.vary(
      { ...g, cards: g.cards.map((k, M) => M === n ? { ...k, laneId: y, lag: Math.min(v, Math.max(_, k.lag ?? 0)) } : k) },
      Gt("cards", n, "lag"),
      { constraint: (k) => [It(k.cards[n].lag ?? 0, _ - 0.49), Kt(k.cards[n].lag ?? 0, v + 0.49)] }
    ))).withBranchTransition(100);
    return a.length ? d.closest(a.map((y) => d.dropTarget("target-" + y, bt(g, e, y)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(x).withBranchTransition(120).onDrop(u) : x.onDrop(u);
  });
  return p ? (d) => u(p(d)) : null;
}
function le(t, e, n, a) {
  const s = n.parts.find((l) => l.name === "handle-launch");
  if (!s) return null;
  const c = { ...a, dayWidth: n.dayW };
  return (l) => {
    const i = Tt(t, t.launch.day + Math.round((l.x - e.x - s.x) / n.dayW));
    if (i.next) return { next: i.next, layout: c, ...i.reason && { clampedReason: i.reason } };
    let o = t;
    const r = Math.sign(t.launch.day - i.day);
    for (let u = i.day + r; r && u !== t.launch.day; u += r) {
      const m = Tt(t, u);
      if (m.next) {
        o = m.next;
        break;
      }
    }
    return { next: o, layout: c, clampedReason: i.refusal, refusal: i.refusal };
  };
}
function ce(t, e, n, a) {
  const s = n.parts.find((l) => l.name === ot);
  if (!s) return null;
  const c = { ...a, dayWidth: n.dayW };
  return (l) => {
    const i = Ln(t, (l.x - e.x - s.x) / n.dayW);
    return i.next ? { next: i.next, layout: c } : { next: t, layout: c, clampedReason: i.refusal, refusal: i.refusal };
  };
}
function he(t, e, n, a) {
  const s = n.parts.find((i) => i.name === lt);
  if (!s) return null;
  const c = { ...a, dayWidth: n.dayW }, l = t.hiring.weeks;
  return (i) => {
    const o = l + Math.round((i.x - e.x - s.x) / n.dayW / 7), r = On(t, o);
    return r ? { next: t, layout: c, clampedReason: r, refusal: r } : { next: { ...t, hiring: { ...t.hiring, weeks: o } }, layout: c };
  };
}
function de(t, e, n) {
  const a = n.parts.find((o) => o.name === "handle-funding");
  if (!a) return null;
  const s = t.hiring.funding.day, c = Q(t), l = t.hiring.weeks * 7, i = (o) => ({ ...t, hiring: { ...t.hiring, funding: { ...t.hiring.funding, day: o } } });
  return (o) => {
    const r = s + Math.round((o.x - e.x - a.x) / n.dayW / c) * c, u = Math.min(l, Math.max(0, r)), m = ue(t, i(u));
    return m ? { next: t, clampedReason: m, refusal: m } : { next: i(u), ...u !== r && { clampedReason: u > r ? "The round closes on the plan’s first day at the earliest." : "The round closes within the plan’s " + t.hiring.weeks + " weeks." } };
  };
}
function ue(t, e) {
  const n = t.behaviour ? zn(t, e) : null;
  return n && "refused" in n ? n.refused.sentence : null;
}
function fe(t, e, n, a, s, c) {
  const l = t.launch.day, i = (r) => j(P(r, c).parts, a.map((u) => "card-" + u)), o = J(t, "card-" + e, s, i, (r, u) => {
    const m = c.narrow ? u.lanes.filter((f) => f.id === u.cards[n].laneId) : u.lanes, h = r.closest(m.map((f) => r.vary(
      { ...u, cards: u.cards.map((p, d) => d === n ? { ...p, laneId: f.id, lag: p.lag ?? 0 } : p) },
      Gt("cards", n, "lag"),
      { constraint: (p) => [It(p.cards[n].lag ?? 0, -1e-3), Kt(Qt(p), l + 1e-3)] }
    )));
    return a.length ? r.closest(a.map((f) => r.dropTarget("target-" + f, bt(u, e, f)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(h).withBranchTransition(120).onDrop((f) => et(f)) : h.onDrop((f) => et(f));
  });
  return o ? (r) => et(o(r)) : null;
}
const B = 76;
function E(t, e = {}) {
  const n = !!e.narrow, a = [], s = t.lanes.map((u) => t.cards.filter((m) => m.laneId === u.id).length), c = (u) => t.lanes[u].role === "won" ? "#bfe3cf" : t.lanes[u].role === "lost" ? "#e4dcdc" : G[u % G.length], l = (u) => ut(t, t.lanes[u].id) ? { fill: C.fill, line: C.line, lineWidth: 2 } : { fill: A(c(u), 0.6), line: A(c(u), 0.1) }, i = (u) => ut(t, t.lanes[u].id) ? { ink: C.ink } : {};
  let o, r;
  if (n) {
    o = Math.max(300, e.width ?? 390);
    let u = B;
    t.lanes.forEach((m, h) => {
      const f = t.cards.filter((x) => x.laneId === m.id && x.override).length, p = 138 + (s[h] + 1) * 64 + f * 18;
      a.push({ name: "column-" + m.id, x: 2, y: u, width: o - 4, height: p, ...l(h) });
      const d = Math.floor((o - 16) * 0.36);
      a.push({ name: "lane-" + m.id, x: 8, y: u + 6, width: d, height: Wt, text: m.label, fill: c(h), fontSize: 15 }), a.push({ name: "caption-" + m.id, x: 8 + d + nt, y: u + 6, width: o - 16 - d - nt, height: 56, text: At(t, m.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...i(h) });
      let g = u + 114;
      for (const x of t.cards.filter((y) => y.laneId === m.id)) {
        const y = x.override ? 18 : 0;
        a.push({ name: "card-" + x.id, x: 8, y: g, width: o - 16, height: 56 + y, text: Bt(t, x.id), fontSize: 15 }), g += 64 + y;
      }
      u += p + 10;
    }), r = u;
  } else {
    const m = Math.max(...s), h = t.lanes.some((p) => ut(t, p.id)) ? 24 : 0, f = 148 + h + (m + 1) * 88;
    t.lanes.forEach((p, d) => {
      const g = d * 244;
      a.push({ name: "column-" + p.id, x: g + 2, y: B, width: 240, height: f, ...l(d) }), a.push({ name: "lane-" + p.id, x: g + 8, y: B + 6, width: 228 - nt, height: Wt, text: p.label, fill: c(d), fontSize: 16 }), a.push({ name: "caption-" + p.id, x: g + 8, y: B + 48, width: 228, height: 48 + h, text: At(t, p.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...i(d) }), t.cards.filter((x) => x.laneId === p.id).forEach((x, y) => a.push({ name: "card-" + x.id, x: g + 8, y: B + 148 + h + y * 88, width: 228, height: 76, text: Bt(t, x.id), fontSize: 15 }));
    }), o = t.lanes.length * 244, r = B + f;
  }
  return a.push({ name: "gauge-forecast", x: 0, y: 0, width: Math.min(o, 520), height: 34, text: Vn(t), fill: "transparent", lineWidth: 0, fontSize: 17 }), a.push({ name: "handle-target", x: U(t, e, o) - 22, y: 27, width: 44, height: 44 }), { parts: a, width: o, height: r };
}
const q = (t, e = {}) => e.gaugeScale ?? Math.max(t.forecast.target * 1.25, kt(t)), U = (t, e, n) => 4 + (n - 8) * t.forecast.target / q(t, e);
function yt(t) {
  for (const e of [1e3, 5e3, 1e4, 5e4, 1e5, 5e5, 1e6, 5e6, 1e7]) if (e * 100 >= t) return e;
  return 5e7;
}
function ge(t, e, { key: n }) {
  if (e !== "handle-target" || n !== "ArrowLeft" && n !== "ArrowRight") return null;
  const a = yt(q(t));
  return [{ kind: "set_target", amount: Math.max(a, t.forecast.target + (n === "ArrowLeft" ? -a : a)) }];
}
function Bt(t, e) {
  const n = t.cards.find((a) => a.id === e);
  return nn(n.amount === void 0 ? n.label + `
no amount yet` : n.label + `
` + T(n.amount, t.forecast.currency), n);
}
function pe(t, e) {
  const { width: n } = E(t, e.layout), a = t.forecast.target, s = kt(t), c = q(t, e.layout), l = Math.max(n - 8, (n - 8) * a * 1.1 / c), i = s >= a;
  return [
    { t: "rect", x: 4, y: 42, w: l, h: 14, rx: 7, color: w.track },
    { t: "rect", x: 4, y: 42, w: (n - 8) * s / c, h: 14, rx: 7, color: i ? w.accept : w.bar },
    { t: "line", x1: U(t, e.layout, n), y1: 36, x2: U(t, e.layout, n), y2: 62, color: w.ink, width: 2 },
    { t: "rect", x: U(t, e.layout, n) - 4, y: 30, w: 8, h: 12, rx: 4, color: w.ink, role: "edge-target" },
    { t: "text", x: U(t, e.layout, n), y: 72, text: "Target " + T(a, t.forecast.currency), color: w.ink, size: 14, anchor: "middle" }
  ];
}
const xe = {
  laneCues: !0,
  places: (t, e) => E(t, e),
  notes: (t, e, n, a) => vt(E(t, e).parts, t, n, a),
  editsBetween: Z,
  layer: (t) => wt(t, pe),
  chooser(t, e, n, a = {}) {
    const s = Ut(t, e).map((c) => Xt(t, e, c.id));
    return s.length < 2 ? null : tn(J(t, "card-" + e, n, (c) => j(E(c, a).parts), (c, l) => c.closest(s, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(l, { gapIn: 40, gapOut: 56 })), t, e, E(t, a).parts, s);
  },
  refusalAt(t, e, n, a, s) {
    const { parts: c } = E(t, s), l = t.cards.find((i) => i.id === e);
    for (const i of t.lanes) {
      if (i.id === l.laneId || !rt(c.find((r) => r.name === "column-" + i.id), a)) continue;
      const o = Bn(t, e, i.id);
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
    const s = E(t, a), c = s.parts.find((m) => m.name === "handle-target"), l = q(t, a), i = yt(l), o = l / (s.width - 8), r = { ...a, gaugeScale: l }, u = Dn(t, { field: "target" });
    return (m) => {
      const h = t.forecast.target + Math.round((m.x - n.x - c.x) * o / i) * i, f = Math.min(u.max, Math.max(i, h));
      return { next: { ...t, forecast: { ...t.forecast, target: f } }, layout: r, ...f !== h && { clampedReason: f < h ? u.reasons.max : "A target is at least " + T(i, t.forecast.currency) + "." } };
    };
  },
  keyEdit: ge,
  label: (t, e) => e === "handle-target" ? "Target, " + T(t.forecast.target, t.forecast.currency) + ". Left and Right change it by " + T(yt(q(t)), t.forecast.currency) + "." : null
}, O = 48, H = 960, it = 900, me = { phone: 14, desktop: 32 }, on = 18, Y = (t, e = !1) => t.lanes.some((n) => Mt(t, n.id) > 0) ? me[e ? "phone" : "desktop"] : 0, Nt = (t, e) => t.cards.reduce((n, a) => n + (a.laneId === e ? 64 + (a.override ? on : 0) : 0), 0);
function $(t, e = {}) {
  const n = !!e.narrow, a = t.budget.total, s = e.gaugeScale ?? a, c = e.gaugeAnchor === "start" ? s - a : 0, l = [], i = [];
  let o, r;
  if (n) {
    o = Math.max(300, e.width ?? 390);
    let h = O + c / s * it;
    t.lanes.forEach((f, p) => {
      const d = Math.max(100 + Y(t, !0) + Nt(t, f.id) + 64, f.allocation / s * it);
      i.push({ laneId: f.id, start: h, size: d }), h += d;
    }), r = h + 8;
  } else {
    let h = c / s * H;
    for (const f of t.lanes)
      i.push({ laneId: f.id, start: h, size: f.allocation / s * H }), h += f.allocation / s * H;
    o = Math.max(H, h), r = O + 100 + Y(t, !1) + Math.max(...t.lanes.map((f) => Nt(t, f.id))) + 64;
  }
  t.lanes.forEach((h, f) => {
    const { start: p, size: d } = i[f], g = G[f % G.length], x = n ? { x: 2, y: p + 1, width: o - 4, height: d - 2 } : { x: p + 1, y: O, width: Math.max(4, d - 2), height: r - O }, y = { x: x.x + 5, y: x.y, width: Math.max(10, x.width - 10) }, _ = Mt(t, h.id) > 0;
    l.push({ name: "column-" + h.id, ...x, ..._ ? { fill: C.fill, line: C.line, lineWidth: 2 } : { fill: A(g, 0.6), line: A(g, 0.1) } });
    const v = n ? y.width * 0.36 : y.width;
    l.push({ name: "lane-" + h.id, x: y.x, y: y.y + 6, width: v, height: 32, text: h.label, fill: g, fontSize: 15 });
    const k = Y(t, n), M = In(t, h.id).replace(" · over budget", `
over budget`);
    l.push({
      name: "caption-" + h.id,
      x: n ? y.x + v + 6 : y.x,
      y: y.y + (n ? 6 : 40),
      width: n ? y.width - v - 6 : y.width,
      height: (n ? 50 : 40) + k,
      text: n ? M.replace(" · ", `
`) : M,
      fill: "transparent",
      lineWidth: 0,
      fontSize: n ? 15 : 12,
      ..._ && { ink: C.ink }
    });
    let W = y.y + 100 + k;
    for (const S of t.cards.filter((R) => R.laneId === h.id)) {
      const R = S.override ? on : 0;
      l.push({
        name: "card-" + S.id,
        x: y.x,
        y: W,
        width: y.width,
        height: 56 + R,
        text: nn(S.label + `
` + T(S.amount, t.budget.currency), S),
        fontSize: 14
      }), W += 64 + R;
    }
    if (f < t.lanes.length - 1) {
      const S = p + d;
      l.push(n ? { name: "handle-" + h.id, x: o - 96, y: S - 22, width: 88, height: 44 } : { name: "handle-" + h.id, x: S - 22, y: O - 6, width: 44, height: 48 });
    }
  });
  const u = i[0], m = i.at(-1);
  for (const [h, f] of [[ln, u.start], [cn, m.start + m.size]])
    l.push(n ? { name: h, x: o - 96, y: f - 22, width: 88, height: 44 } : { name: h, x: f - 22, y: O - 6, width: 44, height: 48 });
  return { parts: l, width: o, height: r, segments: i, narrow: n, k: (n ? it : H) / s };
}
const ln = "handle-_first", cn = "handle-_last", Ht = (t) => t === ln ? "start" : t === cn ? "end" : null;
function ye(t, e) {
  const n = $(t, e.layout);
  t.budget.total;
  const a = [{ t: "text", x: 4, y: 28, text: Un(t), color: w.ink, size: 16, bold: !0, role: "header" }];
  t.lanes.forEach((s, c) => {
    const l = n.segments[c], i = s.allocation, o = Kn(t, s.id);
    if (n.narrow) {
      const r = l.start + 50 + Y(t, !0), u = 8, m = n.width - 16;
      a.push({ t: "rect", x: u, y: r, w: m, h: 10, rx: 5, color: w.track }), a.push({ t: "rect", x: u, y: r, w: Math.min(m, m * o / i || 0), h: 10, rx: 5, color: o > i ? w.refuse : w.bar }), s.floor !== void 0 && a.push({ t: "line", x1: u + m * s.floor / i, y1: r - 4, x2: u + m * s.floor / i, y2: r + 14, color: w.ink, width: 2 });
    } else {
      const r = n.k, u = O + 86 + Y(t, !1);
      a.push({ t: "rect", x: l.start + 6, y: u, w: l.size - 12, h: 10, rx: 5, color: w.track }), a.push({ t: "rect", x: l.start + 6, y: u, w: Math.max(0, Math.min(l.size - 12, (l.size - 12) * o / i || 0)), h: 10, rx: 5, color: o > i ? w.refuse : w.bar }), s.floor !== void 0 && a.push({ t: "line", x1: l.start + s.floor * r, y1: u - 6, x2: l.start + s.floor * r, y2: u + 16, color: w.ink, width: 2 }), s.cap !== void 0 && l.start + s.cap * r <= n.width && a.push({ t: "line", x1: l.start + s.cap * r, y1: u - 6, x2: l.start + s.cap * r, y2: u + 16, color: w.refuse, width: 2, dash: "3 2" });
    }
    if (c < t.lanes.length - 1) {
      const r = l.start + l.size;
      a.push(n.narrow ? { t: "line", x1: 2, y1: r, x2: n.width - 2, y2: r, color: w.ink, width: 2 } : { t: "line", x1: r, y1: O, x2: r, y2: n.height, color: w.ink, width: 2 }), a.push(n.narrow ? { t: "rect", x: n.width - 68, y: r - 4, w: 32, h: 8, rx: 4, color: w.ink } : { t: "rect", x: r - 4, y: O + 2, w: 8, h: 30, rx: 4, color: w.ink });
    }
  });
  for (const s of [n.segments[0], n.segments.at(-1)]) {
    const c = s === n.segments[0] ? s.start : s.start + s.size;
    a.push(n.narrow ? { t: "rect", x: n.width - 68, y: c - 4, w: 32, h: 8, rx: 4, color: w.ink, opacity: 0.7, role: "edge-" + (s === n.segments[0] ? "first" : "last") } : { t: "rect", x: c - 4, y: O + 2, w: 8, h: 30, rx: 4, color: w.ink, opacity: 0.7, role: "edge-" + (s === n.segments[0] ? "first" : "last") });
  }
  if (e.clamp) {
    const s = n.parts.find((c) => c.name === e.clamp.name);
    s && a.push({
      t: "text",
      x: n.narrow ? 8 : Math.min(Math.max(s.x + 22, 120), n.width - 120),
      y: n.narrow ? s.y + 8 : O - 12,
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
const hn = (t, e) => Math.round(t / e) * e, we = {
  laneCues: !0,
  notes: (t, e, n, a) => vt($(t, e).parts, t, n, a),
  editsBetween: Z,
  label: an,
  places(t, e) {
    const { parts: n, width: a, height: s } = $(t, e);
    return { parts: n, width: a, height: s };
  },
  layer: (t) => wt(t, ye),
  chooser(t, e, n, a = {}) {
    const s = Ut(t, e).map((c) => Xt(t, e, c.id));
    return s.length < 2 ? null : tn(J(t, "card-" + e, n, (c) => j($(c, a).parts), (c, l) => c.closest(s).withFloating({ ghost: { opacity: 0.3 } }).whenFar(l)), t, e, $(t, a).parts, s);
  },
  refusalAt(t, e, n, a, s) {
    const { parts: c } = $(t, s), l = t.cards.find((i) => i.id === e);
    for (const i of t.lanes) {
      if (i.id === l.laneId || !rt(c.find((r) => r.name === "column-" + i.id), a)) continue;
      const o = Hn(t, e, i.id);
      return o ? { laneId: i.id, reason: o, override: { edit: { kind: "move_card", card: { id: e }, lane: { id: i.id } } } } : null;
    }
    return null;
  },
  handleDrag(t, e, n, a) {
    const s = Ht(e);
    if (s) return ke(t, s, e, n, a);
    const c = e.slice(7), l = t.lanes.findIndex((d) => d.id === c), i = t.lanes[l + 1];
    if (l < 0 || !i) return null;
    const o = Nn(t, { laneId: c }), r = t.budget.step, u = (d) => {
      const g = Math.min(o.max, Math.max(o.min, hn(d, r)));
      return zt(t, i.id, c, g);
    }, m = $(t, a), h = m.narrow ? it / t.budget.total : H / t.budget.total, f = m.parts.find((d) => d.name === e), p = J(t, e, n, (d) => j($(d, a).parts), (d) => d.varyFunc([0], ([g]) => zt(t, i.id, c, g), { constraint: (g) => [
      ...pn([o.min, g.lanes[l].allocation - t.lanes[l].allocation, o.max])
    ] }));
    return (d) => {
      const x = (m.narrow ? d.y - n.y - f.y : d.x - n.x - f.x) / h, y = p?.(d), _ = y ? y.lanes[l].allocation - t.lanes[l].allocation : x, v = { next: u(_) };
      return x > o.max + r / 2 ? { ...v, clampedReason: o.reasons.max } : x < o.min - r / 2 ? { ...v, clampedReason: o.reasons.min } : v;
    };
  },
  keyEdit(t, e, { key: n }) {
    if (n !== "ArrowLeft" && n !== "ArrowRight" && n !== "ArrowUp" && n !== "ArrowDown") return null;
    const a = Ht(e);
    if (a) {
      const u = a === "start" ? n === "ArrowLeft" || n === "ArrowUp" : n === "ArrowRight" || n === "ArrowDown";
      return [{ kind: "set_budget_total", amount: t.budget.total + (u ? 1 : -1) * t.budget.step, edge: a }];
    }
    const s = /^handle-(.+)$/.exec(e)?.[1], c = t.lanes.findIndex((u) => u.id === s), l = t.lanes[c + 1];
    if (c < 0 || !l) return null;
    const i = n === "ArrowRight" || n === "ArrowDown", o = t.budget.step;
    return [i ? { kind: "shift_budget", from: { id: l.id }, to: { id: s }, amount: o } : { kind: "shift_budget", from: { id: s }, to: { id: l.id }, amount: o }];
  }
};
function ke(t, e, n, a, s) {
  const c = $(t, s), l = c.parts.find((m) => m.name === n);
  if (!l) return null;
  const i = t.budget.total, o = t.budget.step, r = { ...s, gaugeScale: i, ...e === "start" && { gaugeAnchor: "start" } }, u = Gn(t);
  return (m) => {
    const h = (c.narrow ? m.y - a.y - l.y : m.x - a.x - l.x) / c.k, f = i + hn(e === "end" ? h : -h, o), p = pt(t, f, e);
    if (typeof p != "string") return { next: p, layout: r };
    const d = pt(t, Math.min(u.max, Math.max(u.min, f)), e);
    return { next: typeof d == "string" ? t : d, layout: r, clampedReason: p, refusal: p };
  };
}
const dn = { "launch-plan": xt, "hiring-plan": xt, pipeline: xe, budget: we };
function We(t, e) {
  dn[t] = e;
}
function Le(t) {
  const e = dn[t];
  if (!e && t === "nest") throw new Error("The nested board's kit has not loaded: import slateboxjs/boards/nest first.");
  if (!e && t === "grid") throw new Error("The grid sheet's kit has not loaded: import slateboxjs/boards/grid first.");
  if (!e) throw new Error(`No board kit for "${t}". Only a launch plan, a hiring plan, a pipeline, a budget, a nested board and a grid sheet have one.`);
  return e;
}
function Oe(t) {
  return t < 600 ? { narrow: !0, width: Math.max(300, Math.round(t - 32)) } : {};
}
export {
  qa as GRID_MAX_STAMPS,
  Qa as GRID_MAX_TILES,
  ba as GRID_TRAY,
  ts as MIN_CELL,
  ns as PX_PER_INCH,
  De as amountLimits,
  Be as amountOf,
  Fi as amountRules,
  Ne as bandOf,
  Di as behaviourEditsBetween,
  es as bingoSample,
  Oe as boardLayoutFor,
  Bi as bordaOrder,
  En as brokenWaits,
  In as budgetCaption,
  Kn as budgetCommitted,
  Un as budgetHeader,
  we as budgetKit,
  $ as budgetLayout,
  Nn as budgetLimits,
  Mt as budgetOver,
  Hn as budgetRefusal,
  Ni as budgetRules,
  Hi as budgetShiftLimits,
  Gi as budgetShiftRefusal,
  Gn as budgetTotalBounds,
  Ii as budgetTotalFixed,
  Ki as buildLearnComponent,
  Ae as byOrder,
  Tn as cascadeStops,
  is as cellAt,
  as as cellBox,
  ss as cellSize,
  rs as cellSizeProblem,
  os as checkGrid,
  wa as checkNest,
  ka as checkNestMove,
  zn as checkTime,
  Jt as clockOf,
  wt as createBoardLayer,
  He as currencyOf,
  dt as dateName,
  Ge as dayFromWords,
  vn as dayMap,
  L as dayWords,
  Ie as days,
  ls as defaultSpan,
  Ke as downstreamTasks,
  Wn as dragTaskEdge,
  Ve as earliestLaunch,
  Ue as edgeValues,
  Ma as extend,
  Xe as extendWorkshopEdits,
  cs as fits,
  hs as flashcardSample,
  ds as freeCells,
  Ye as goLiveSample,
  us as gridCaption,
  fs as gridCardText,
  gs as gridFamily,
  ps as gridFromNote,
  xs as gridNeeds,
  ms as gridNoteText,
  ys as gridOverridable,
  ws as gridPages,
  ks as gridPrintProblems,
  Ms as gridRuleSentence,
  vs as gridRules,
  Ss as gridSamples,
  _s as gridSheet,
  Rs as gridTileTypes,
  an as handleLabel,
  J as headlessDrag,
  je as hireLagFor,
  qt as hireStarts,
  Je as hiringPlanRules,
  Ze as hiringPlanSample,
  Cn as holdOthers,
  Ws as inBounds,
  rt as inside,
  ze as isOrderKey,
  Ka as isOrgChart,
  N as isoAt,
  qe as isoTime,
  Le as kitFor,
  Qe as landPlanNote,
  be as launchDayOn,
  Qt as launchFinish,
  Ot as launchHard,
  ti as launchIndex,
  P as launchLayout,
  jt as launchLinkRefusal,
  en as launchLinkTargets,
  _n as launchOverrun,
  ni as launchPlanCaption,
  xt as launchPlanKit,
  Sn as launchPlanLimits,
  ei as launchPlanRefusal,
  ii as launchPlanRules,
  ai as launchPlanSample,
  si as launchTaskText,
  ri as launchTooEarly,
  w as layerInk,
  Vi as learnComponentKinds,
  $n as legalRuns,
  X as lineWord,
  T as money,
  Yt as moneyExact,
  oi as monthNames,
  Tt as moveLaunch,
  Ln as movePlanStart,
  va as nestAlias,
  Sa as nestAreas,
  Va as nestAxes,
  _a as nestCardText,
  Ra as nestDepth,
  Wa as nestDrags,
  La as nestEmptyDrop,
  Oa as nestFamily,
  Ta as nestKids,
  $a as nestLegal,
  Aa as nestMeasure,
  za as nestMeasureWords,
  Ca as nestPlace,
  Ua as nestQuadrants,
  Ea as nestRoots,
  Pa as nestRules,
  Xa as nestScores,
  Fa as nestSentence,
  Da as nestSubtree,
  li as nextCardId,
  ci as nextMonday,
  hi as noteNumbers,
  C as o,
  Ls as occupancy,
  gt as offsetOf,
  Ce as orderBetween,
  Ee as orderKeys,
  di as ownField,
  Os as pageName,
  Ts as pageSize,
  vt as partNotes,
  j as partsGeometry,
  Rn as pastTheLine,
  Ui as pipelineBoard,
  At as pipelineCaption,
  Xi as pipelineDelight,
  kt as pipelineForecast,
  Vn as pipelineGauge,
  xe as pipelineKit,
  E as pipelineLayout,
  Dn as pipelineLimits,
  Yi as pipelineOutline,
  Bn as pipelineRefusal,
  ji as pipelineResponse,
  Ji as pipelineRules,
  Zi as pipelineRun,
  ut as pipelineStageOver,
  qi as planBudgetMove,
  ui as planDrags,
  fi as planEdit,
  gi as planFixed,
  pi as planLaunchPlanMove,
  xi as planPastRule,
  Qi as planPipelineMove,
  mi as planProblem,
  yi as planProblems,
  bi as planSamples,
  wi as planStartBy,
  On as planWeeksProblem,
  ki as planWords,
  Mi as presetRules,
  $s as printSize,
  Ya as quadrantOf,
  ta as rankBoard,
  na as rankCompare,
  ea as rankDelight,
  ia as rankOutline,
  aa as rankResponse,
  sa as rankTally,
  vi as readClock,
  Si as readNoteNumbers,
  As as readingOrder,
  zs as reflow,
  We as registerBoardKit,
  Ba as registerNestPlus,
  _i as renamedNumbers,
  Pe as renderLayerShapes,
  ra as restoreWorkshop,
  Na as roleOf,
  Ri as runwayCap,
  Wi as runwayHeader,
  Pn as runwayMonths,
  Fn as runwayWords,
  oa as sampleBudget,
  Li as sampleLaunchPlan,
  la as samplePipeline,
  z as scheduleLaunch,
  ja as scoreBoard,
  Ja as scoresIn,
  zt as shiftBudget,
  D as shortDate,
  Q as snapStep,
  Cs as spanOf,
  An as startHandle,
  at as startHandleCard,
  Ha as tidyKeys,
  Es as tileName,
  Ps as tileTypeOf,
  Fs as tileWords,
  Oi as timeFamily,
  Ti as timeProblems,
  $i as timeRuleKindIds,
  Ai as timeSentence,
  A as tint,
  ca as treeBoard,
  ha as treeDelight,
  da as treeKeptSubtree,
  ua as treeOutline,
  fa as treeResponse,
  ga as treeTruthSpoken,
  pa as truthFromKey,
  Zt as tryTask,
  Ds as usedCells,
  xa as validateBudget,
  Bs as validateGrid,
  zi as validateHiringPlan,
  Ci as validateLaunchPlan,
  Ga as validateNest,
  ma as validatePipeline,
  nn as w,
  Lt as waitsRefusal,
  $t as weekdayAt,
  Ei as weekendAt,
  pt as withBudgetTotal,
  bt as withLink,
  Mn as withPlanStart,
  I as withTaskValue,
  Ns as worksheetSample,
  Z as workshopEditsBetween
};
