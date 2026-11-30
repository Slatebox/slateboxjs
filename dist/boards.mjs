import { Vec2 as _t, getElementPositionCheap as dn, translate as un, dragSpecToBehavior as fn, param as Ht, moreThan as Gt, lessThan as It, inOrder as gn } from "./dragology.mjs";
import { workshopOverrideLine as Kt, appearanceEditsBetween as pn, appearanceLook as xn, roundedBox as mn, f as yn, createBoardLayer as yt, H as nt, laneColors as G, layerInk as w, workshopDestinations as Vt, workshopCandidate as Ut, L as Wt } from "./workshop-model.mjs";
import { renderLayerShapes as ze } from "./workshop-model.mjs";
import { startHandleCard as st, dayWords as L, scheduleLaunch as z, e as Xt, m as T, dateName as ht, lineWord as X, withPlanStart as wn, offsetOf as ft, launchLinkRefusal as Yt, snapStep as Q, dayMap as kn, clockOf as jt, waitsRefusal as Rt, tryTask as Jt, launchPlanLimits as Mn, launchOverrun as vn, withTaskValue as I, hireStarts as Zt, isoAt as N, launchHard as Lt, pastTheLine as Sn, dragTaskEdge as _n, moveLaunch as $t, movePlanStart as Wn, planWeeksProblem as Rn, cascadeStops as Ln, legalRuns as $n, startHandle as Tn, checkTime as On, holdOthers as An, weekdayAt as Tt, shortDate as F, brokenWaits as zn, runwayMonths as Pn, runwayWords as En, launchFinish as qt, withLink as Qt } from "./workshop-plans.mjs";
import { a as Ee, d as Ce, bandOf as Fe, c as De, dayFromWords as Be, f as Ne, downstreamTasks as He, earliestLaunch as Ge, edgeValues as Ie, extendWorkshopEdits as Ke, goLiveSample as Ve, hireLagFor as Ue, hiringPlanRules as Xe, hiringPlanSample as Ye, isoTime as je, landPlanNote as Je, launchDayOn as Ze, launchIndex as qe, launchPlanCaption as Qe, launchPlanRefusal as be, launchPlanRules as ti, launchPlanSample as ni, launchTaskText as ei, launchTooEarly as ii, monthNames as si, n as ai, nextMonday as ri, b as oi, o as li, planDrags as ci, planEdit as hi, planFixed as di, planLaunchPlanMove as ui, planPastRule as fi, planProblem as gi, planProblems as pi, planStartBy as xi, planWords as mi, presetRules as yi, readClock as wi, g as ki, r as Mi, runwayCap as vi, runwayHeader as Si, sampleLaunchPlan as _i, timeFamily as Wi, timeProblems as Ri, timeRuleKindIds as Li, timeSentence as $i, validateHiringPlan as Ti, validateLaunchPlan as Oi, weekendAt as Ai } from "./workshop-plans.mjs";
import b from "react";
import { withBudgetTotal as gt, pipelineForecast as wt, budgetOver as kt, pipelineLimits as Cn, pipelineRefusal as Fn, pipelineCaption as Ot, pipelineStageOver as dt, budgetLimits as Dn, budgetRefusal as Bn, budgetTotalBounds as Nn, budgetCaption as Hn, shiftBudget as At, budgetCommitted as Gn } from "./workshop-rules.mjs";
import { amountRules as Pi, behaviourEditsBetween as Ei, budgetRules as Ci, budgetShiftLimits as Fi, budgetShiftRefusal as Di, budgetTotalFixed as Bi, pipelineRules as Ni, planBudgetMove as Hi, planPipelineMove as Gi, planSamples as Ii, restoreWorkshop as Ki, sampleBudget as Vi, samplePipeline as Ui, validateBudget as Xi, validatePipeline as Yi } from "./workshop-rules.mjs";
import { P as In, a as D, c as Kn } from "./NoteDefaults-Cyhmg7qk.mjs";
import { GRID_MAX_STAMPS as Ji, GRID_MAX_TILES as Zi, GRID_TRAY as qi, MIN_CELL as Qi, PX_PER_INCH as bi, bingoSample as ts, cellAt as ns, cellBox as es, cellSize as is, cellSizeProblem as ss, checkGrid as as, defaultSpan as rs, fits as os, flashcardSample as ls, freeCells as cs, gridCaption as hs, gridCardText as ds, gridFamily as us, gridFromNote as fs, gridNeeds as gs, gridNoteText as ps, gridOverridable as xs, gridPages as ms, gridPrintProblems as ys, gridRuleSentence as ws, gridRules as ks, gridSamples as Ms, gridSheet as vs, gridTileTypes as Ss, inBounds as _s, occupancy as Ws, pageName as Rs, pageSize as Ls, printSize as $s, readingOrder as Ts, reflow as Os, spanOf as As, tileName as zs, tileTypeOf as Ps, tileWords as Es, usedCells as Cs, validateGrid as Fs, worksheetSample as Ds } from "./workshop-grid.mjs";
import { byOrder as Ns, checkNest as Hs, checkNestMove as Gs, extend as Is, isOrderKey as Ks, nestAlias as Vs, nestAreas as Us, nestCardText as Xs, nestDepth as Ys, nestDrags as js, nestEmptyDrop as Js, nestFamily as Zs, nestKids as qs, nestLegal as Qs, nestMeasure as bs, nestMeasureWords as ta, nestPlace as na, nestRoots as ea, nestRules as ia, nestSentence as sa, nestSubtree as aa, orderBetween as ra, orderKeys as oa, registerNestPlus as la, roleOf as ca, tidyKeys as ha, validateNest as da } from "./workshop-nest.mjs";
import { isOrgChart as fa, nestAxes as ga, nestQuadrants as pa, nestScores as xa, quadrantOf as ma, scoreBoard as ya, scoresIn as wa } from "./workshop-nest-plus.mjs";
function j(t, e = []) {
  const n = t.filter((s) => s.name.startsWith("card-") || s.name.startsWith("handle-"));
  return b.createElement(
    "g",
    null,
    ...n.map((s) => /* @__PURE__ */ b.createElement("g", { id: s.name, transform: un(s.x, s.y) }, /* @__PURE__ */ b.createElement("rect", { width: s.width, height: s.height }))),
    ...t.filter((s) => e.includes(s.name)).map((s) => /* @__PURE__ */ b.createElement("rect", { id: "target-" + s.name.slice(5), x: s.x, y: s.y, width: s.width, height: s.height }))
  );
}
function J(t, e, n, s, a) {
  let c;
  const i = {
    draggable: (r) => (c ?? (c = r.d), s(r.state)),
    draggedPath: e + "/",
    draggedId: e,
    anchorPos: _t(n.x, n.y),
    startState: t,
    debug: { varyVisualizer: !1 }
  };
  if (!dn(i, t) || !c) return null;
  const o = fn(a(c, t), i);
  return (r) => o({ pointer: _t(r.x, r.y) }).dropState;
}
const rt = (t, e, n = 0) => !!t && e.x >= t.x - n && e.x <= t.x + t.width + n && e.y >= t.y - n && e.y <= t.y + t.height + n;
function bt(t, e, n, s, a) {
  if (!t) return null;
  const c = e.cards.find((l) => l.id === n).laneId;
  return (l) => {
    const i = t(l);
    if (i !== e && JSON.stringify(i) !== JSON.stringify(e)) return i;
    const o = s.find((r) => r.name.startsWith("column-") && r.name !== "column-" + c && rt(r, l));
    return o && a.find((r) => r.cards.find((u) => u.id === n).laneId === o.name.slice(7)) || i;
  };
}
function tn(t, e) {
  const n = Kt(e);
  return n ? t + `
` + n : t;
}
const P = { fill: "#fde3d7", line: "#c2410c", ink: "#9a3412" };
function A(t, e) {
  const n = (s) => Math.round(parseInt(t.slice(s, s + 2), 16) * (1 - e) + 255 * e).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function Z(t, e) {
  if (t.clock && e.clock && t.clock.origin !== e.clock.origin) {
    const i = wn(t, ft(t.clock.origin, e.clock.origin));
    return [{ kind: "set_plan_start", start: e.clock.origin }, ...Z(i, e)];
  }
  if (t.budget && e.budget && t.budget.total !== e.budget.total) {
    const i = (u) => JSON.stringify(u.lanes.map((m) => m.allocation)), o = ["end", "start"].map((u) => ({ edge: u, made: gt(t, e.budget.total, u) })).filter((u) => typeof u.made != "string"), r = o.find((u) => i(u.made) === i(e)) ?? o[0];
    if (r) return [{ kind: "set_budget_total", amount: e.budget.total, ...r.edge === "start" && { edge: "start" } }, ...Z(r.made, e)];
  }
  const n = [];
  t.hiring && e.hiring && t.hiring.weeks !== e.hiring.weeks && n.push({ kind: "set_plan_weeks", weeks: e.hiring.weeks });
  const s = new Map(t.cards.map((i) => [i.id, i]));
  for (const i of e.cards) {
    const o = s.get(i.id), r = { id: i.id };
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
  const a = e.lanes.map((i) => ({ id: i.id, by: (i.allocation ?? 0) - (t.lanes.find((o) => o.id === i.id)?.allocation ?? 0) })), c = a.filter((i) => i.by < 0), l = a.filter((i) => i.by > 0);
  for (const i of l)
    for (const o of c) {
      const r = Math.min(i.by, -o.by);
      r <= 0 || (n.push({ kind: "shift_budget", from: { id: o.id }, to: { id: i.id }, amount: r }), i.by -= r, o.by += r);
    }
  for (const i of e.lanes) {
    const o = t.lanes.find((r) => r.id === i.id);
    o && o.label !== i.label && n.push({ kind: "rename_lane", lane: { id: i.id }, label: i.label }), o && o.capacity !== i.capacity && n.push({ kind: "set_lane_capacity", lane: { id: i.id }, capacity: i.capacity ?? null });
  }
  return t.title !== e.title && n.push({ kind: "rename_workshop", title: e.title }), n.push(...pn(t, e)), n;
}
function Vn(t) {
  const e = t.forecast?.currency;
  return `Forecast ${T(wt(t), e)} of ${T(t.forecast?.target ?? 0, e)}`;
}
function Un(t) {
  const e = t.lanes.filter((n) => kt(t, n.id) > 0).length;
  return `${Xt(t.budget?.total ?? 0, t.budget?.currency)} · ` + (e ? `${e} ${e === 1 ? "team" : "teams"} over budget` : "balanced");
}
function nn(t, e) {
  return t.cards.filter((n) => Yt(t, e, n.id) === null).map((n) => n.id);
}
function Xn(t, e, n, s) {
  for (let a = e; a > 11; a--) {
    const c = Math.max(1, Math.floor(n / (a * 0.55)));
    if (t.split(`
`).reduce((i, o) => i + Math.max(1, Math.ceil(o.length / c)), 0) * a * 1.3 <= s) return a;
  }
  return Math.min(e, 11);
}
function Mt(t, e, n, s) {
  const a = s.textColor ?? "#18302d", c = s.borderColor ?? "#667872", l = s.fontSize ?? 14;
  return t.map((i) => {
    const o = xn(e.appearance, i.name, i), r = { ...i, ...o, height: o.height ?? i.height }, u = r.name.startsWith("handle-"), m = r.name.startsWith("card-") && i.line === void 0 && !r.image;
    if (m) {
      const h = !r.fill || r.fill === In ? D.backgroundColor : r.fill;
      Object.assign(r, {
        fill: h,
        line: r.line ?? Kn(h) ?? D.borderColor,
        lineWidth: r.lineWidth ?? D.borderWidth,
        ink: r.ink ?? D.textColor,
        vectorPath: r.vectorPath ?? mn(r.width, r.height, D.cornerRadius)
      });
    }
    const d = r.text ?? "", f = r.name.startsWith("lane-") ? yn(d, r.fontSize ?? l, r.width - 12, r.height - 6) : null, g = f?.text ?? d;
    return { options: {
      id: r.name,
      text: g,
      name: e.cards.find((h) => "card-" + h.id === r.name)?.label ?? d,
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
      backgroundColor: u ? "transparent" : r.fill ?? s.backgroundColor ?? "#fffdf6",
      foregroundColor: r.ink ?? a,
      borderColor: r.line ?? c,
      borderWidth: u ? 0 : r.lineWidth ?? 1,
      ...s.fontFamily ? { fontFamily: s.fontFamily } : {},
      ...r.weight && { fontWeight: r.weight },
      ...m && { filters: { vect: D.effect } },
      fontSize: f?.fontSize ?? Xn(g, r.fontSize ?? l, r.width - 12, r.height - 6)
    }, relationships: { associations: [] } };
  });
}
function en(t, e) {
  const n = e.slice(7), s = st(e), a = s !== null && t.cards.find((i) => i.id === s);
  if (a) return `${a.label} start, ${L(t, z(t).get(a.id).from)}. Left and Right move it; the end stays.`;
  if (t.budget && (n === "_first" || n === "_last")) {
    const i = n === "_first" ? t.lanes[0] : t.lanes.at(-1);
    return `Budget ${n === "_first" ? "start" : "end"}, total ${Xt(t.budget.total, t.budget.currency)}. ${n === "_first" ? "Left" : "Right"} grows it, ${n === "_first" ? "Right" : "Left"} shrinks it, by ${T(t.budget.step, t.budget.currency)}; ${i.label} gains or gives first.`;
  }
  if (n === "_first" && t.clock) return `First day, ${ht(t.clock.origin, 0)}. Left and Right move it; every task keeps its dates.`;
  if (n === "_last" && t.hiring && t.clock) return `Last week, to ${ht(t.clock.origin, t.hiring.weeks * 7 - 1)} (${t.hiring.weeks} weeks). Left and Right move it a week.`;
  if (n === "funding" && t.hiring?.funding && t.clock) return `Funding round, ${ht(t.clock.origin, t.hiring.funding.day)}. Left and Right move it a week.`;
  if (n === "launch") return t.clock ? `${X(t).charAt(0).toUpperCase() + X(t).slice(1)}, ${L(t, t.launch.day)}. Left and Right move it.` : `Launch day, day ${t.launch?.day}. Left and Right move it.`;
  const c = t.cards.find((i) => i.id === n);
  if (c) return `${c.label} length, ${c.duration} days. Left and Right change it.`;
  const l = t.lanes.findIndex((i) => i.id === n);
  return l >= 0 && t.lanes[l + 1] ? `Divider between ${t.lanes[l].label} and ${t.lanes[l + 1].label}. Left and Right move money.` : null;
}
const sn = "#c2410c", ot = "handle-_first", lt = "handle-_last", Yn = 32, zt = 44, at = 20, jn = (t, e) => t ? 0 : Math.min(22, Math.max(4, Math.floor(e / 3)));
function C(t, e = {}) {
  const n = !!e.narrow, s = t.kind === "hiring-plan", a = z(t), c = !s && Lt(t) && t.cards.some((k) => k.override), l = s ? t.hiring.weeks * 7 : Lt(t) ? Math.max(t.launch.day, c ? Math.max(...[...a.values()].map((k) => Math.ceil(k.to))) : 0) : Math.ceil(t.launch.day * 4 / 3), i = Sn(t), o = [], r = /* @__PURE__ */ new Map(), u = n ? 8 : 168, m = n ? 88 : u + 40, d = n ? Math.max(300, e.width ?? 390) : Math.max(720, e.width ?? 1200), f = e.dayWidth ? Math.max(d, Math.ceil(m + l * e.dayWidth)) : d, g = e.maxWidth !== void 0 && f > e.maxWidth ? Math.max(d, Math.floor(e.maxWidth)) : f, h = e.dayWidth && g === f ? e.dayWidth : (g - m) / l, p = (k) => G[t.lanes.findIndex((M) => M.id === k) % G.length], x = (k, M) => {
    const R = t.cards.find((V) => V.id === k), v = a.get(k), W = { x: u + v.from * h, y: M, width: (v.to - v.from) * h, height: n ? zt : Yn };
    r.set(k, W);
    const K = i.has(k);
    if (o.push({
      name: "card-" + k,
      ...W,
      text: n ? "" : s ? R.label : `${R.label} · ${R.duration}d`,
      fill: K ? "#fde3d7" : n ? p(R.laneId) : s ? A(p(R.laneId), 0.45) : "#fffdf6",
      line: K || v.critical && !s ? sn : "#667872",
      lineWidth: K || v.critical && !s ? 2.5 : 1,
      fontSize: 13
    }), !(s && n)) {
      const V = jn(n, W.width), ct = n ? 44 : 22, vt = W.y + W.height / 2 - 22, St = n ? Math.max(-12, W.x - ct) : W.x - ct;
      o.push({ name: Tn(k), x: St, y: vt, width: Math.max(24, W.x + V - St), height: 44 }), o.push({ name: "handle-" + k, x: W.x + W.width - V, y: vt, width: V + ct, height: 44 });
    }
  };
  let y, _, S;
  if (n) {
    const k = (g - 16 - 8 * (t.lanes.length - 1)) / t.lanes.length;
    t.lanes.forEach((M, R) => {
      const v = 8 + R * (k + 8);
      o.push({ name: "column-" + M.id, x: v, y: 30, width: k, height: 72, fill: A(p(M.id), 0.6), line: A(p(M.id), 0.1) }), o.push({ name: "lane-" + M.id, x: v + 4, y: 34, width: k - 8, height: 28, text: M.label, fill: p(M.id), fontSize: 14 }), o.push({ name: "caption-" + M.id, x: v + 4, y: 64, width: k - 8, height: 34, text: "", fill: "transparent", lineWidth: 0, fontSize: 11 });
    }), S = 124, _ = 130, y = 138;
    for (const M of t.cards)
      x(M.id, y + at), y += zt + at;
  } else {
    S = 48, _ = 56, y = _;
    for (const k of t.lanes) {
      const M = t.cards.filter((v) => v.laneId === k.id), R = Math.max(92, M.length * 44 + 20);
      o.push({ name: "column-" + k.id, x: 0, y, width: g, height: R, fill: A(p(k.id), 0.65), line: A(p(k.id), 0.1) }), o.push({ name: "lane-" + k.id, x: 8, y: y + 8, width: u - 24 - nt, height: 32, text: k.label, fill: p(k.id), fontSize: 15 }), o.push({ name: "caption-" + k.id, x: 8, y: y + 44, width: u - 24, height: 40, text: "", fill: "transparent", lineWidth: 0, fontSize: 13 }), M.forEach((v, W) => x(v.id, y + 10 + W * 44)), y += R + 4;
    }
  }
  return s ? t.hiring.funding && !n && o.push({ name: "handle-funding", x: u + t.hiring.funding.day * h - 22, y: 4, width: 44, height: 44 }) : o.push({ name: "handle-launch", x: u + t.launch.day * h - 22, y: n ? 104 : 4, width: 44, height: 44 }), t.clock && !(s && n) && o.push({ name: ot, x: u - 22, y: n ? 104 : 8, width: 44, height: 44 }), s && !n && o.push({ name: lt, x: u + l * h - 22, y: 8, width: 44, height: 44 }), { parts: o, width: g, height: y + 8, narrow: n, x0: u, dayW: h, gridTop: _, axisY: S, bars: r };
}
function Jn(t, e, n) {
  for (const s of e.parts) s.name.startsWith("caption-") && (s.text = n(s.name.slice(8)));
  return e;
}
function Zn(t, e, n = !1) {
  const s = t.x + t.width, a = Math.max(t.x + 4, s - 10), c = e.y + e.height / 2 > t.y + t.height / 2, l = c ? t.y + t.height : t.y, i = e.y + e.height / 2;
  if (n) {
    const o = e.x + Math.min(6, e.width / 2), r = c ? e.y : e.y + e.height, u = c ? r - at / 2 : r + at / 2;
    return { d: `M ${a} ${l} V ${u} H ${o} V ${r}`, arrow: { x: o, y: r, angle: c ? 90 : -90, note: { x: e.x - 6, y: i - 14 } } };
  }
  return { d: `M ${a} ${l} V ${i} H ${e.x}`, arrow: { x: e.x, y: i, angle: 0 } };
}
const qn = (t, e = !1) => Math.ceil(t.length * 13 * (e ? 0.6 : 0.56));
function Qn(t, e) {
  const n = C(t, e.layout), s = t.kind === "hiring-plan", a = z(t), c = Math.round((n.width - (n.narrow ? 88 : n.x0 + 40)) / n.dayW), l = jt(t), i = [];
  if (l?.workdays)
    for (let d = 0; d < c; d++) Tt(l.origin, d) === 6 && i.push({ t: "rect", x: n.x0 + d * n.dayW, y: n.gridTop, w: 2 * n.dayW, h: n.height - 8 - n.gridTop, color: n.narrow ? w.canvasTrack : w.track, opacity: 0.7 });
  for (const d of t.behaviour?.rules ?? []) if (l && d.on && d.kind === "blackout") {
    const f = ft(l.origin, d.start), g = ft(l.origin, d.end) + 1, h = n.x0 + Math.max(0, f) * n.dayW, p = (Math.min(c, g) - Math.max(0, f)) * n.dayW;
    if (p <= 0) continue;
    i.push({ t: "rect", x: h, y: n.gridTop, w: p, h: n.height - 8 - n.gridTop, color: w.refuse, opacity: 0.12 });
    for (let x = h; x < h + p; x += 10) i.push({ t: "line", x1: x, y1: n.gridTop, x2: Math.min(h + p, x + 10), y2: n.gridTop + 10, color: w.refuse, width: 0.6 });
    i.push({ t: "text", x: h + 3, y: n.gridTop + 22, text: d.label + " · " + F(d.start) + "–" + F(d.end), color: w.refuse, size: 11, bold: !0 });
  }
  for (let d = 0; d <= c; d++) {
    const f = n.x0 + d * n.dayW, g = l ? Tt(l.origin, d) === 1 : d % 7 === 0;
    if (!g && n.dayW < 6) continue;
    i.push({ t: "line", x1: f, y1: n.gridTop, x2: f, y2: n.height - 8, color: n.narrow ? g ? w.canvasWeek : w.canvasFaint : g ? w.week : w.faint, width: g ? 1 : 0.5 });
    const h = s && l && N(l.origin, d).slice(8) <= "07" && g, p = l ? s ? h ? F(N(l.origin, d)).replace(/ \d+$/, "") : "" : F(N(l.origin, d)) : (n.narrow ? "W" : "Week ") + (d / 7 + 1);
    g && p && (!l || s || n.dayW * 7 > 44) && i.push({ t: "text", x: f + 3, y: n.axisY, text: p, color: w.canvasInk, size: 12 });
  }
  const o = new Set(zn(t).map((d) => d.from + ">" + d.to));
  for (const d of t.cards) {
    for (const p of d.dependsOn ?? []) {
      const x = n.bars.get(p), y = n.bars.get(d.id);
      if (!x || !y) continue;
      const _ = a.get(p).critical && a.get(d.id).critical, S = t.cards.find((M) => M.id === p).label, k = o.has(p + ">" + d.id);
      i.push({
        t: "path",
        ...Zn(x, y, n.narrow),
        color: k ? w.refuse : _ ? sn : w.ink,
        width: k || _ ? 2 : 1.5,
        ...k && { dash: "5 4", role: "broken-" + p + "-" + d.id },
        unlink: { cardId: d.id, waitsOn: p, label: k ? `Remove the link: ${d.label} waits on ${S}, and starts before it ends` : `Remove the link: ${d.label} waits on ${S}` }
      });
    }
    const f = Kt(d), g = a.get(d.id), h = n.bars.get(d.id);
    if (s) {
      const p = t.hiring.bands.find((_) => _.id === d.band), x = h.x + h.width, y = n.x0 + c * n.dayW;
      y > x && i.push({ t: "rect", x, y: h.y + h.height / 2 - 3, w: y - x, h: 6, rx: 3, color: w.bar, opacity: 0.45 }), i.push({
        t: "text",
        x: n.narrow ? 8 : Math.min(x + 6, y - 120),
        y: n.narrow ? h.y - 6 : h.y + h.height / 2 - 6,
        text: (n.narrow ? d.label + " · " : "") + "starts " + F(N(l.origin, Zt(t, d.id))) + (p ? " · " + T(p.monthly, t.hiring.currency) + "/mo" : "") + (f ? " · " + f : ""),
        color: f ? P.ink : w.ink,
        size: 12,
        role: "start-" + d.id
      });
      continue;
    }
    if (n.narrow) {
      const p = `${d.label} · ${d.duration}d` + (f ? " · moved anyway" : ""), x = qn(p, g.critical), y = h.x + 2 + x <= n.width - 8;
      i.push({
        t: "text",
        x: y ? h.x + 2 : Math.max(8 + x, Math.min(n.width - 8, h.x + h.width)),
        anchor: y ? "start" : "end",
        y: h.y - 7,
        text: p,
        color: w.canvasInk,
        size: 13,
        bold: g.critical,
        halo: w.halo,
        role: "words-" + d.id
      });
    }
    g.critical || i.push({ t: "text", x: h.x + h.width + (n.narrow ? 48 : 24), y: h.y + h.height / 2 + 4, text: "+" + g.slack + "d", color: n.narrow ? w.canvasInk : w.ink, size: 12, role: "slack-" + d.id }), f && !n.narrow && i.push({ t: "text", x: h.x + h.width + (g.critical ? 24 : 64), y: h.y + h.height / 2 + 4, text: f, color: P.ink, size: 12, halo: w.halo, role: "mark-" + d.id });
  }
  if (l && !(s && n.narrow) && i.push({ t: "rect", x: n.x0 - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: w.ink, opacity: 0.7, role: "edge-first" }), s && !n.narrow && i.push({ t: "rect", x: n.x0 + c * n.dayW - 3, y: n.gridTop - 22, w: 6, h: 22, rx: 3, color: w.ink, opacity: 0.7, role: "edge-last" }), e.boardFocused && l) {
    const d = n.height + 2;
    i.push({ t: "text", x: n.x0, y: d, text: "Starts " + L(t, 0), color: w.accept, size: 11, bold: !0, anchor: "start", role: "span-start" });
    const f = s ? "Ends " + L(t, t.hiring.weeks * 7 - 1) : X(t).charAt(0).toUpperCase() + X(t).slice(1) + " " + L(t, t.launch.day), g = n.x0 + (s ? c : t.launch.day) * n.dayW;
    i.push({ t: "text", x: g, y: d, text: f, color: s ? w.ink : w.launch, size: 11, bold: !0, anchor: "end", role: "span-end" });
  }
  if (!(s && n.narrow)) for (const d of t.cards) {
    if (!n.narrow && e.focus !== d.id) continue;
    const f = n.bars.get(d.id), g = f.y + 6, h = f.height - 12, [p, x] = n.narrow ? [f.x - 10, f.x + f.width + 4] : [f.x + 3, f.x + f.width - 9], y = n.narrow ? 0.55 : 0.8;
    i.push(
      { t: "rect", x: p, y: g, w: 6, h, rx: 3, color: w.ink, opacity: y, role: "grip-start-" + d.id },
      { t: "rect", x, y: g, w: 6, h, rx: 3, color: w.ink, opacity: y, role: "grip-end-" + d.id }
    );
  }
  if (s) {
    const d = Pn(t), f = t.behaviour?.rules.find((p) => p.on && p.kind === "deadline"), g = f && f.kind === "deadline" && d < f.floor;
    i.push({
      t: "text",
      x: n.narrow ? 8 : n.x0,
      y: n.narrow ? 18 : 20,
      text: "Runway with these hires: " + En(d),
      color: g || e.refused ? w.refuse : w.canvasInk,
      size: 14,
      bold: !0,
      role: "header"
    });
    const h = t.hiring.funding;
    if (h && h.day <= c) {
      const p = n.x0 + h.day * n.dayW;
      i.push({ t: "line", x1: p, y1: 26, x2: p, y2: n.height - 8, color: w.accept, width: 2, dash: "6 4" }), n.narrow || i.push({ t: "rect", x: p - 4, y: 26, w: 8, h: 18, rx: 4, color: w.accept }), i.push({ t: "text", x: Math.max(p + 8, n.narrow ? 8 : n.x0 + 330), y: n.narrow ? 40 : 20, text: "Round +" + T(h.amount, t.hiring.currency) + " · " + F(N(l.origin, h.day)), color: w.accept, size: 12, bold: !0 });
    }
    if (n.narrow && i.push({ t: "text", x: 8, y: 58, text: "Read-only here: say a change in the chat.", color: w.ink, size: 12 }), e.clamp) {
      const p = n.parts.find((x) => x.name === e.clamp.name);
      p && i.push(...Et(n, i, e.clamp.text, p, e.view));
    }
    return i;
  }
  const r = n.x0 + t.launch.day * n.dayW;
  i.push({ t: "line", x1: r, y1: n.narrow ? 112 : 26, x2: r, y2: n.height - 8, color: w.launch, width: 2, dash: "6 4" }), i.push({ t: "rect", x: r - 4, y: n.narrow ? 112 : 26, w: 8, h: 18, rx: 4, color: w.launch });
  const u = qt(t), m = Math.max(0, ...[...a.values()].map((d) => d.to));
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
    const d = n.parts.find((f) => f.name === e.clamp.name);
    d && i.push(...Et(n, i, e.clamp.text, d, e.view));
  }
  return i;
}
const tt = 13, Pt = 16, an = (t, e) => t * (e ? 0.64 : 0.6), bn = (t, e) => t.x + t.w <= e.x || e.x + e.w <= t.x || t.y + t.h <= e.y || e.y + e.h <= t.y;
function te(t) {
  const e = t.size ?? 13, n = t.text.length * an(e, t.bold);
  return { x: t.anchor === "end" ? t.x - n : t.anchor === "middle" ? t.x - n / 2 : t.x, y: t.y - e, w: n, h: e * 1.3 };
}
function ne(t, e) {
  const n = [];
  for (const s of t.split(/\s+/).filter(Boolean)) {
    const a = n.at(-1);
    a !== void 0 && a.length + 1 + s.length <= e ? n[n.length - 1] = a + " " + s : n.push(s);
  }
  return n;
}
let ut = null;
function Et(t, e, n, s, a) {
  const c = [...t.bars.values()].map((x) => ({ x: x.x - 4, y: x.y - 3, w: x.width + 8, h: x.height + 6 }));
  for (const x of e)
    x.t === "text" ? c.push(te(x)) : x.t === "rect" && c.push({ x: x.x - 2, y: x.y - 2, w: x.w + 4, h: x.h + 4 });
  let l = t.narrow ? 6 : t.x0 + 2, i = t.width - 4, o = t.gridTop + 2, r = t.height - 6;
  a && Math.min(i, a.x + a.width - 8) - Math.max(l, a.x + 8) >= 160 && (l = Math.max(l, a.x + 8), i = Math.min(i, a.x + a.width - 8), Math.min(r, a.y + a.height - 8) - Math.max(o, a.y + 8) >= 40 && (o = Math.max(o, a.y + 8), r = Math.min(r, a.y + a.height - 8)));
  const u = { x: s.x + s.width / 2, y: s.y + s.height / 2 }, m = JSON.stringify([n, u, l, i, o, r, c.map((x) => [x.x, x.y, x.w, x.h].map(Math.round))]);
  if (ut?.key === m) return ut.shapes;
  const d = an(tt, !0), f = Math.floor((i - l) / d), g = /* @__PURE__ */ new Map();
  for (const x of [1, 0.75, 0.6, 0.5, 0.42, 0.36]) {
    const y = ne(n, Math.max(8, Math.floor(f * x)));
    y.length <= 4 && g.set(y.join(`
`), y);
  }
  let h = null;
  for (const x of g.values()) {
    const y = Math.max(...x.map((S) => S.length)) * d, _ = x.length * Pt + 2;
    if (!(y > i - l))
      for (let S = o; S + _ <= r; S += 3)
        for (let k = l; k + y <= i; k += 6) {
          const M = { x: k, y: S, w: y, h: _ }, R = Math.max(M.x - u.x, 0, u.x - (M.x + M.w)), v = Math.max(M.y - u.y, 0, u.y - (M.y + M.h)), W = Math.hypot(R, v) + (x.length - 1) * 24;
          h && W >= h.score || c.every((K) => bn(M, K)) && (h = { box: M, lines: x, score: W });
        }
  }
  const p = h ? [{ t: "text", x: h.box.x, y: h.box.y + tt - 1, text: n, lines: h.lines, lineHeight: Pt, color: w.refuse, size: tt, bold: !0, role: "clamp" }] : [{
    t: "text",
    x: Math.min(s.x + 40, t.width - 4),
    y: s.y + 14,
    text: n,
    color: w.refuse,
    size: tt,
    anchor: s.x + 40 > t.width - 160 ? "end" : "start",
    bold: !0,
    role: "clamp"
  }];
  return ut = { key: m, shapes: p }, p;
}
const et = (t, e = 1, n) => {
  const s = (c, l) => Math.round(c / l) * l, a = { ...t, cards: t.cards.map((c) => {
    const l = c.id === n ? e : 1, i = { ...c, duration: Math.max(l, s(c.duration, l)), lag: Math.max(0, s(c.lag ?? 0, l)) };
    return i.lag || delete i.lag, i;
  }) };
  return t.launch && (a.launch = { ...t.launch, day: Math.round(t.launch.day) }), t.hiring?.funding && (a.hiring = { ...t.hiring, funding: { ...t.hiring.funding, day: Math.round(t.hiring.funding.day) } }), a;
}, Ct = (t) => !!t.behaviour || t.kind === "hiring-plan";
function ee(t, e, n) {
  if (n !== "l" && n !== "L") return null;
  const s = /^card-(.+)$/.exec(e), a = s && t.cards.find((i) => i.id === s[1]);
  if (!a) return null;
  const c = (i) => t.cards.find((o) => o.id === i)?.label ?? i, l = [
    ...nn(t, a.id).map((i) => ({
      said: `${a.label} waits on ${c(i)}`,
      edits: [{ kind: "link_tasks", card: { id: a.id }, waitsOn: { id: i } }]
    })),
    ...(a.dependsOn ?? []).map((i) => ({
      said: `${a.label} stops waiting on ${c(i)}`,
      edits: [{ kind: "unlink_tasks", card: { id: a.id }, waitsOn: { id: i } }]
    }))
  ];
  return l.length ? l : `${a.label} has no task it can wait on.`;
}
function ie(t, e, { key: n, shiftKey: s }) {
  if (n !== "ArrowLeft" && n !== "ArrowRight") return null;
  const a = (n === "ArrowLeft" ? -1 : 1) * Q(t);
  if (e === "handle-launch") return [{ kind: "set_launch_day", day: t.launch.day + Math.sign(a) }];
  if (e === "handle-funding") return [{ kind: "set_funding", day: t.hiring.funding.day + Math.sign(a) * 7 }];
  if (e === ot && t.clock) return [{ kind: "set_plan_start", start: N(t.clock.origin, Math.sign(a) * (t.kind === "hiring-plan" || Math.abs(a) > 1 ? 7 : 1)) }];
  if (e === lt && t.hiring) return [{ kind: "set_plan_weeks", weeks: t.hiring.weeks + Math.sign(a) }];
  const c = st(e), l = c !== null && t.cards.find((r) => r.id === c);
  if (l) return [{ kind: "set_task", card: { id: l.id }, duration: l.duration - a, lag: (l.lag ?? 0) + a }];
  const i = /^(card|handle)-(.+)$/.exec(e), o = i && t.cards.find((r) => r.id === i[2]);
  return o ? s || i[1] === "handle" ? [{ kind: "set_task", card: { id: o.id }, duration: o.duration + a }] : [{ kind: "set_task", card: { id: o.id }, lag: (o.lag ?? 0) + a }] : null;
}
const pt = {
  laneCues: !1,
  notes(t, e, n, s) {
    return Mt(pt.places(t, e).parts, t, n, s);
  },
  editsBetween: Z,
  label: en,
  places(t, e) {
    const n = Jn(t, C(t, e), (s) => {
      const a = t.cards.filter((l) => l.laneId === s), c = z(t);
      return t.kind === "hiring-plan" ? a.length + (a.length === 1 ? " hire" : " hires") : `${a.length} ${a.length === 1 ? "task" : "tasks"} · ${a.filter((l) => c.get(l.id).critical).length} on the critical path`;
    });
    return { parts: n.parts, width: n.width, height: n.height };
  },
  layer: (t) => yt(t, Qn),
  chooser(t, e, n, s = {}) {
    const a = t.cards.findIndex((c) => c.id === e);
    return a < 0 ? null : t.kind === "hiring-plan" && s.narrow ? () => t : (Ct(t) ? oe : fe)(t, e, a, nn(t, e), n, s);
  },
  refusalAt(t, e, n, s, a) {
    const c = C(t, a);
    for (const g of t.cards) {
      if (g.id === e || !rt(c.bars.get(g.id), s)) continue;
      const h = Yt(t, e, g.id);
      return h ? { laneId: g.laneId, reason: h } : null;
    }
    const l = t.cards.find((g) => g.id === e), i = (l.lag ?? 0) + Math.round((s.x - n.x - c.bars.get(e).x) / c.dayW), o = (g) => {
      const h = { kind: "set_task", card: { id: e }, lag: g };
      return { edit: h, to: xt(t, h) };
    }, r = Q(t), u = z(t).get(e).start - (l.lag ?? 0), m = (g) => Math.max(g, -u);
    if (Ct(t)) {
      const g = z(t).get(e), h = Math.round(g.from + (s.x - n.x - c.bars.get(e).x) / c.dayW), p = (l.lag ?? 0) + kn(jt(t)).idx(h) - g.start, x = m(Math.round(p / r) * r);
      if (x < -r && l.dependsOn?.length) return { laneId: l.laneId, reason: Rt(t, e, x), override: o(x) };
      const y = Jt(t, e, { lag: Math.max(0, x) });
      return typeof y == "string" ? { laneId: l.laneId, reason: y, lands: !0, override: o(Math.max(0, x)) } : null;
    }
    const d = m(Math.round(i / r) * r);
    if (d < -r && l.dependsOn?.length) return { laneId: l.laneId, reason: Rt(t, e, d), override: o(d) };
    const f = Mn(t, { cardId: e, field: "lag" });
    return i > f.max ? { laneId: l.laneId, reason: vn(I(t, { cardId: e, field: "lag" }, i), e) ?? f.reasons.max, override: o(i) } : null;
  },
  handleDrag(t, e, n, s) {
    const a = C(t, s);
    if (t.kind === "hiring-plan" && s.narrow) return null;
    const c = st(e);
    if (c !== null) return t.cards.some((i) => i.id === c) ? Ft(t, c, "start", n, a, e) : null;
    const l = e.slice(7);
    return t.cards.some((i) => i.id === l) ? Ft(t, l, "end", n, a, e) : e === "handle-launch" ? le(t, n, a, s) : e === "handle-funding" && t.hiring?.funding ? de(t, n, a) : e === ot && t.clock ? ce(t, n, a, s) : e === lt && t.hiring ? he(t, n, a, s) : null;
  },
  // A note let go over the days starts its task on the day under it; on the team names, or on a phone (rows, not days), at the start.
  noteDay(t, e, n) {
    const s = C(t, n);
    return s.narrow || e.x < s.x0 ? null : (e.x - s.x0) / s.dayW;
  },
  keyEdit: ie,
  overrideWords: xt,
  keyChoices: ee,
  cardKeys: "Left and Right move it a day, Shift changes its length, L chooses what it waits on.",
  cardOfPart(t, e) {
    const n = st(e) ?? /^(?:card|handle)-(.+)$/.exec(e)?.[1] ?? null;
    return n !== null && t.cards.some((s) => s.id === n) ? n : null;
  }
};
function Ft(t, e, n, s, a, c) {
  const l = a.parts.find((i) => i.name === c);
  return l ? (i) => {
    const o = _n(t, e, n, (i.x - s.x - l.x) / a.dayW);
    if (o.next) return { next: o.next, ...o.reason && { clampedReason: o.reason } };
    const r = o.values.lag, u = se(t, e, r) + ae(t, e, r, o.values.duration) - 1;
    return {
      next: re(t, e, o.values) ?? t,
      clampedReason: o.refusal,
      refusal: o.refusal,
      override: {
        edit: { kind: "set_task", card: { id: e }, lag: r, duration: o.values.duration },
        to: n === "start" || t.kind === "hiring-plan" ? xt(t, { kind: "set_task", card: { id: e }, lag: r, duration: o.values.duration }) : "to end " + L(t, u)
      }
    };
  } : null;
}
function xt(t, e) {
  if (e.kind !== "set_task") return;
  const n = typeof e.card == "object" && e.card && "id" in e.card ? e.card.id : null, s = n ? t.cards.find((i) => i.id === n) : void 0;
  if (!s) return;
  let a = t;
  e.lag !== void 0 && (a = I(a, { cardId: s.id, field: "lag" }, e.lag)), e.duration !== void 0 && (a = I(a, { cardId: s.id, field: "duration" }, e.duration));
  const c = z(a).get(s.id);
  return t.kind === "hiring-plan" && t.clock ? "to start work " + L(a, Zt(a, s.id)) + " (recruiting from " + L(a, c.from) + ")" : (e.lag === void 0 || e.lag === (s.lag ?? 0)) && e.duration !== void 0 && e.duration !== s.duration ? "to end " + L(a, c.to - 1) : "to start " + L(a, c.from);
}
function se(t, e, n) {
  return z(I(t, { cardId: e, field: "lag" }, n)).get(e).from;
}
function ae(t, e, n, s) {
  const a = z(I(I(t, { cardId: e, field: "lag" }, n), { cardId: e, field: "duration" }, s)).get(e);
  return a.to - a.from;
}
function re(t, e, n) {
  const s = t.cards.find((o) => o.id === e), a = Q(t), c = s.lag ?? 0, l = s.duration ?? 1, i = (o, r) => Math.sign(r - o) * a;
  for (let o = { ...n }; o.lag !== c || o.duration !== l; ) {
    if (o.lag !== c) {
      const u = i(o.lag, c);
      o = { lag: o.lag + u, duration: o.duration - u };
    } else o = { lag: c, duration: o.duration + i(o.duration, l) };
    const r = Jt(t, e, { lag: o.lag, duration: o.duration });
    if (typeof r != "string") return r;
  }
  return null;
}
function oe(t, e, n, s, a, c) {
  const l = Q(t), i = Ln(t), o = t.cards[n].laneId, r = (h) => {
    if (!i) return h;
    const p = An(t, h, /* @__PURE__ */ new Set([e]));
    return typeof p == "string" ? h : p;
  }, u = (h) => r(et(h, l, e)), m = (h) => j(C(r(h), c).parts, s.map((p) => "card-" + p)), f = (c.narrow ? [o] : t.lanes.map((h) => h.id)).flatMap((h) => $n(t, e, "lag", h === o ? void 0 : h).map((p) => ({ laneId: h, run: p })));
  if (!f.length) return () => t;
  const g = J(t, "card-" + e, a, m, (h, p) => {
    const x = h.closest(f.map(({ laneId: y, run: [_, S] }) => h.vary(
      { ...p, cards: p.cards.map((k, M) => M === n ? { ...k, laneId: y, lag: Math.min(S, Math.max(_, k.lag ?? 0)) } : k) },
      Ht("cards", n, "lag"),
      { constraint: (k) => [Gt(k.cards[n].lag ?? 0, _ - 0.49), It(k.cards[n].lag ?? 0, S + 0.49)] }
    ))).withBranchTransition(100);
    return s.length ? h.closest(s.map((y) => h.dropTarget("target-" + y, Qt(p, e, y)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(x).withBranchTransition(120).onDrop(u) : x.onDrop(u);
  });
  return g ? (h) => u(g(h)) : null;
}
function le(t, e, n, s) {
  const a = n.parts.find((l) => l.name === "handle-launch");
  if (!a) return null;
  const c = { ...s, dayWidth: n.dayW };
  return (l) => {
    const i = $t(t, t.launch.day + Math.round((l.x - e.x - a.x) / n.dayW));
    if (i.next) return { next: i.next, layout: c, ...i.reason && { clampedReason: i.reason } };
    let o = t;
    const r = Math.sign(t.launch.day - i.day);
    for (let u = i.day + r; r && u !== t.launch.day; u += r) {
      const m = $t(t, u);
      if (m.next) {
        o = m.next;
        break;
      }
    }
    return { next: o, layout: c, clampedReason: i.refusal, refusal: i.refusal };
  };
}
function ce(t, e, n, s) {
  const a = n.parts.find((l) => l.name === ot);
  if (!a) return null;
  const c = { ...s, dayWidth: n.dayW };
  return (l) => {
    const i = Wn(t, (l.x - e.x - a.x) / n.dayW);
    return i.next ? { next: i.next, layout: c } : { next: t, layout: c, clampedReason: i.refusal, refusal: i.refusal };
  };
}
function he(t, e, n, s) {
  const a = n.parts.find((i) => i.name === lt);
  if (!a) return null;
  const c = { ...s, dayWidth: n.dayW }, l = t.hiring.weeks;
  return (i) => {
    const o = l + Math.round((i.x - e.x - a.x) / n.dayW / 7), r = Rn(t, o);
    return r ? { next: t, layout: c, clampedReason: r, refusal: r } : { next: { ...t, hiring: { ...t.hiring, weeks: o } }, layout: c };
  };
}
function de(t, e, n) {
  const s = n.parts.find((o) => o.name === "handle-funding");
  if (!s) return null;
  const a = t.hiring.funding.day, c = Q(t), l = t.hiring.weeks * 7, i = (o) => ({ ...t, hiring: { ...t.hiring, funding: { ...t.hiring.funding, day: o } } });
  return (o) => {
    const r = a + Math.round((o.x - e.x - s.x) / n.dayW / c) * c, u = Math.min(l, Math.max(0, r)), m = ue(t, i(u));
    return m ? { next: t, clampedReason: m, refusal: m } : { next: i(u), ...u !== r && { clampedReason: u > r ? "The round closes on the plan’s first day at the earliest." : "The round closes within the plan’s " + t.hiring.weeks + " weeks." } };
  };
}
function ue(t, e) {
  const n = t.behaviour ? On(t, e) : null;
  return n && "refused" in n ? n.refused.sentence : null;
}
function fe(t, e, n, s, a, c) {
  const l = t.launch.day, i = (r) => j(C(r, c).parts, s.map((u) => "card-" + u)), o = J(t, "card-" + e, a, i, (r, u) => {
    const m = c.narrow ? u.lanes.filter((f) => f.id === u.cards[n].laneId) : u.lanes, d = r.closest(m.map((f) => r.vary(
      { ...u, cards: u.cards.map((g, h) => h === n ? { ...g, laneId: f.id, lag: g.lag ?? 0 } : g) },
      Ht("cards", n, "lag"),
      { constraint: (g) => [Gt(g.cards[n].lag ?? 0, -1e-3), It(qt(g), l + 1e-3)] }
    )));
    return s.length ? r.closest(s.map((f) => r.dropTarget("target-" + f, Qt(u, e, f)))).withFloating({ ghost: { opacity: 0.35 } }).whenFar(d).withBranchTransition(120).onDrop((f) => et(f)) : d.onDrop((f) => et(f));
  });
  return o ? (r) => et(o(r)) : null;
}
const B = 76;
function E(t, e = {}) {
  const n = !!e.narrow, s = [], a = t.lanes.map((u) => t.cards.filter((m) => m.laneId === u.id).length), c = (u) => t.lanes[u].role === "won" ? "#bfe3cf" : t.lanes[u].role === "lost" ? "#e4dcdc" : G[u % G.length], l = (u) => dt(t, t.lanes[u].id) ? { fill: P.fill, line: P.line, lineWidth: 2 } : { fill: A(c(u), 0.6), line: A(c(u), 0.1) }, i = (u) => dt(t, t.lanes[u].id) ? { ink: P.ink } : {};
  let o, r;
  if (n) {
    o = Math.max(300, e.width ?? 390);
    let u = B;
    t.lanes.forEach((m, d) => {
      const f = t.cards.filter((x) => x.laneId === m.id && x.override).length, g = 138 + (a[d] + 1) * 64 + f * 18;
      s.push({ name: "column-" + m.id, x: 2, y: u, width: o - 4, height: g, ...l(d) });
      const h = Math.floor((o - 16) * 0.36);
      s.push({ name: "lane-" + m.id, x: 8, y: u + 6, width: h, height: Wt, text: m.label, fill: c(d), fontSize: 15 }), s.push({ name: "caption-" + m.id, x: 8 + h + nt, y: u + 6, width: o - 16 - h - nt, height: 56, text: Ot(t, m.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...i(d) });
      let p = u + 114;
      for (const x of t.cards.filter((y) => y.laneId === m.id)) {
        const y = x.override ? 18 : 0;
        s.push({ name: "card-" + x.id, x: 8, y: p, width: o - 16, height: 56 + y, text: Dt(t, x.id), fontSize: 15 }), p += 64 + y;
      }
      u += g + 10;
    }), r = u;
  } else {
    const m = Math.max(...a), d = t.lanes.some((g) => dt(t, g.id)) ? 24 : 0, f = 148 + d + (m + 1) * 88;
    t.lanes.forEach((g, h) => {
      const p = h * 244;
      s.push({ name: "column-" + g.id, x: p + 2, y: B, width: 240, height: f, ...l(h) }), s.push({ name: "lane-" + g.id, x: p + 8, y: B + 6, width: 228 - nt, height: Wt, text: g.label, fill: c(h), fontSize: 16 }), s.push({ name: "caption-" + g.id, x: p + 8, y: B + 48, width: 228, height: 48 + d, text: Ot(t, g.id).replace(" · over its limit", `
over its limit`), fill: "transparent", lineWidth: 0, fontSize: 15, ...i(h) }), t.cards.filter((x) => x.laneId === g.id).forEach((x, y) => s.push({ name: "card-" + x.id, x: p + 8, y: B + 148 + d + y * 88, width: 228, height: 76, text: Dt(t, x.id), fontSize: 15 }));
    }), o = t.lanes.length * 244, r = B + f;
  }
  return s.push({ name: "gauge-forecast", x: 0, y: 0, width: Math.min(o, 520), height: 34, text: Vn(t), fill: "transparent", lineWidth: 0, fontSize: 17 }), s.push({ name: "handle-target", x: U(t, e, o) - 22, y: 27, width: 44, height: 44 }), { parts: s, width: o, height: r };
}
const q = (t, e = {}) => e.gaugeScale ?? Math.max(t.forecast.target * 1.25, wt(t)), U = (t, e, n) => 4 + (n - 8) * t.forecast.target / q(t, e);
function mt(t) {
  for (const e of [1e3, 5e3, 1e4, 5e4, 1e5, 5e5, 1e6, 5e6, 1e7]) if (e * 100 >= t) return e;
  return 5e7;
}
function ge(t, e, { key: n }) {
  if (e !== "handle-target" || n !== "ArrowLeft" && n !== "ArrowRight") return null;
  const s = mt(q(t));
  return [{ kind: "set_target", amount: Math.max(s, t.forecast.target + (n === "ArrowLeft" ? -s : s)) }];
}
function Dt(t, e) {
  const n = t.cards.find((s) => s.id === e);
  return tn(n.amount === void 0 ? n.label + `
no amount yet` : n.label + `
` + T(n.amount, t.forecast.currency), n);
}
function pe(t, e) {
  const { width: n } = E(t, e.layout), s = t.forecast.target, a = wt(t), c = q(t, e.layout), l = Math.max(n - 8, (n - 8) * s * 1.1 / c), i = a >= s;
  return [
    { t: "rect", x: 4, y: 42, w: l, h: 14, rx: 7, color: w.track },
    { t: "rect", x: 4, y: 42, w: (n - 8) * a / c, h: 14, rx: 7, color: i ? w.accept : w.bar },
    { t: "line", x1: U(t, e.layout, n), y1: 36, x2: U(t, e.layout, n), y2: 62, color: w.ink, width: 2 },
    { t: "rect", x: U(t, e.layout, n) - 4, y: 30, w: 8, h: 12, rx: 4, color: w.ink, role: "edge-target" },
    { t: "text", x: U(t, e.layout, n), y: 72, text: "Target " + T(s, t.forecast.currency), color: w.ink, size: 14, anchor: "middle" }
  ];
}
const xe = {
  laneCues: !0,
  places: (t, e) => E(t, e),
  notes: (t, e, n, s) => Mt(E(t, e).parts, t, n, s),
  editsBetween: Z,
  layer: (t) => yt(t, pe),
  chooser(t, e, n, s = {}) {
    const a = Vt(t, e).map((c) => Ut(t, e, c.id));
    return a.length < 2 ? null : bt(J(t, "card-" + e, n, (c) => j(E(c, s).parts), (c, l) => c.closest(a, { stickiness: 4 }).withFloating({ ghost: { opacity: 0.3 } }).whenFar(l, { gapIn: 40, gapOut: 56 })), t, e, E(t, s).parts, a);
  },
  refusalAt(t, e, n, s, a) {
    const { parts: c } = E(t, a), l = t.cards.find((i) => i.id === e);
    for (const i of t.lanes) {
      if (i.id === l.laneId || !rt(c.find((r) => r.name === "column-" + i.id), s)) continue;
      const o = Fn(t, e, i.id);
      return o ? { laneId: i.id, reason: o, override: { edit: { kind: "move_card", card: { id: e }, lane: { id: i.id } } } } : null;
    }
    return null;
  },
  /**
   * The target's grip: dragged right it raises the target, left it lowers it, in the gauge's steps, on the scale the
   * drag started with (the gauge draws on past its end for a target held beyond it). One set_target on the drop.
   */
  handleDrag(t, e, n, s) {
    if (e !== "handle-target") return null;
    const a = E(t, s), c = a.parts.find((m) => m.name === "handle-target"), l = q(t, s), i = mt(l), o = l / (a.width - 8), r = { ...s, gaugeScale: l }, u = Cn(t, { field: "target" });
    return (m) => {
      const d = t.forecast.target + Math.round((m.x - n.x - c.x) * o / i) * i, f = Math.min(u.max, Math.max(i, d));
      return { next: { ...t, forecast: { ...t.forecast, target: f } }, layout: r, ...f !== d && { clampedReason: f < d ? u.reasons.max : "A target is at least " + T(i, t.forecast.currency) + "." } };
    };
  },
  keyEdit: ge,
  label: (t, e) => e === "handle-target" ? "Target, " + T(t.forecast.target, t.forecast.currency) + ". Left and Right change it by " + T(mt(q(t)), t.forecast.currency) + "." : null
}, $ = 48, H = 960, it = 900, me = { phone: 14, desktop: 32 }, rn = 18, Y = (t, e = !1) => t.lanes.some((n) => kt(t, n.id) > 0) ? me[e ? "phone" : "desktop"] : 0, Bt = (t, e) => t.cards.reduce((n, s) => n + (s.laneId === e ? 64 + (s.override ? rn : 0) : 0), 0);
function O(t, e = {}) {
  const n = !!e.narrow, s = t.budget.total, a = e.gaugeScale ?? s, c = e.gaugeAnchor === "start" ? a - s : 0, l = [], i = [];
  let o, r;
  if (n) {
    o = Math.max(300, e.width ?? 390);
    let d = $ + c / a * it;
    t.lanes.forEach((f, g) => {
      const h = Math.max(100 + Y(t, !0) + Bt(t, f.id) + 64, f.allocation / a * it);
      i.push({ laneId: f.id, start: d, size: h }), d += h;
    }), r = d + 8;
  } else {
    let d = c / a * H;
    for (const f of t.lanes)
      i.push({ laneId: f.id, start: d, size: f.allocation / a * H }), d += f.allocation / a * H;
    o = Math.max(H, d), r = $ + 100 + Y(t, !1) + Math.max(...t.lanes.map((f) => Bt(t, f.id))) + 64;
  }
  t.lanes.forEach((d, f) => {
    const { start: g, size: h } = i[f], p = G[f % G.length], x = n ? { x: 2, y: g + 1, width: o - 4, height: h - 2 } : { x: g + 1, y: $, width: Math.max(4, h - 2), height: r - $ }, y = { x: x.x + 5, y: x.y, width: Math.max(10, x.width - 10) }, _ = kt(t, d.id) > 0;
    l.push({ name: "column-" + d.id, ...x, ..._ ? { fill: P.fill, line: P.line, lineWidth: 2 } : { fill: A(p, 0.6), line: A(p, 0.1) } });
    const S = n ? y.width * 0.36 : y.width;
    l.push({ name: "lane-" + d.id, x: y.x, y: y.y + 6, width: S, height: 32, text: d.label, fill: p, fontSize: 15 });
    const k = Y(t, n), M = Hn(t, d.id).replace(" · over budget", `
over budget`);
    l.push({
      name: "caption-" + d.id,
      x: n ? y.x + S + 6 : y.x,
      y: y.y + (n ? 6 : 40),
      width: n ? y.width - S - 6 : y.width,
      height: (n ? 50 : 40) + k,
      text: n ? M.replace(" · ", `
`) : M,
      fill: "transparent",
      lineWidth: 0,
      fontSize: n ? 15 : 12,
      ..._ && { ink: P.ink }
    });
    let R = y.y + 100 + k;
    for (const v of t.cards.filter((W) => W.laneId === d.id)) {
      const W = v.override ? rn : 0;
      l.push({
        name: "card-" + v.id,
        x: y.x,
        y: R,
        width: y.width,
        height: 56 + W,
        text: tn(v.label + `
` + T(v.amount, t.budget.currency), v),
        fontSize: 14
      }), R += 64 + W;
    }
    if (f < t.lanes.length - 1) {
      const v = g + h;
      l.push(n ? { name: "handle-" + d.id, x: o - 96, y: v - 22, width: 88, height: 44 } : { name: "handle-" + d.id, x: v - 22, y: $ - 6, width: 44, height: 48 });
    }
  });
  const u = i[0], m = i.at(-1);
  for (const [d, f] of [[on, u.start], [ln, m.start + m.size]])
    l.push(n ? { name: d, x: o - 96, y: f - 22, width: 88, height: 44 } : { name: d, x: f - 22, y: $ - 6, width: 44, height: 48 });
  return { parts: l, width: o, height: r, segments: i, narrow: n, k: (n ? it : H) / a };
}
const on = "handle-_first", ln = "handle-_last", Nt = (t) => t === on ? "start" : t === ln ? "end" : null;
function ye(t, e) {
  const n = O(t, e.layout);
  t.budget.total;
  const s = [{ t: "text", x: 4, y: 28, text: Un(t), color: w.ink, size: 16, bold: !0, role: "header" }];
  t.lanes.forEach((a, c) => {
    const l = n.segments[c], i = a.allocation, o = Gn(t, a.id);
    if (n.narrow) {
      const r = l.start + 50 + Y(t, !0), u = 8, m = n.width - 16;
      s.push({ t: "rect", x: u, y: r, w: m, h: 10, rx: 5, color: w.track }), s.push({ t: "rect", x: u, y: r, w: Math.min(m, m * o / i || 0), h: 10, rx: 5, color: o > i ? w.refuse : w.bar }), a.floor !== void 0 && s.push({ t: "line", x1: u + m * a.floor / i, y1: r - 4, x2: u + m * a.floor / i, y2: r + 14, color: w.ink, width: 2 });
    } else {
      const r = n.k, u = $ + 86 + Y(t, !1);
      s.push({ t: "rect", x: l.start + 6, y: u, w: l.size - 12, h: 10, rx: 5, color: w.track }), s.push({ t: "rect", x: l.start + 6, y: u, w: Math.max(0, Math.min(l.size - 12, (l.size - 12) * o / i || 0)), h: 10, rx: 5, color: o > i ? w.refuse : w.bar }), a.floor !== void 0 && s.push({ t: "line", x1: l.start + a.floor * r, y1: u - 6, x2: l.start + a.floor * r, y2: u + 16, color: w.ink, width: 2 }), a.cap !== void 0 && l.start + a.cap * r <= n.width && s.push({ t: "line", x1: l.start + a.cap * r, y1: u - 6, x2: l.start + a.cap * r, y2: u + 16, color: w.refuse, width: 2, dash: "3 2" });
    }
    if (c < t.lanes.length - 1) {
      const r = l.start + l.size;
      s.push(n.narrow ? { t: "line", x1: 2, y1: r, x2: n.width - 2, y2: r, color: w.ink, width: 2 } : { t: "line", x1: r, y1: $, x2: r, y2: n.height, color: w.ink, width: 2 }), s.push(n.narrow ? { t: "rect", x: n.width - 68, y: r - 4, w: 32, h: 8, rx: 4, color: w.ink } : { t: "rect", x: r - 4, y: $ + 2, w: 8, h: 30, rx: 4, color: w.ink });
    }
  });
  for (const a of [n.segments[0], n.segments.at(-1)]) {
    const c = a === n.segments[0] ? a.start : a.start + a.size;
    s.push(n.narrow ? { t: "rect", x: n.width - 68, y: c - 4, w: 32, h: 8, rx: 4, color: w.ink, opacity: 0.7, role: "edge-" + (a === n.segments[0] ? "first" : "last") } : { t: "rect", x: c - 4, y: $ + 2, w: 8, h: 30, rx: 4, color: w.ink, opacity: 0.7, role: "edge-" + (a === n.segments[0] ? "first" : "last") });
  }
  if (e.clamp) {
    const a = n.parts.find((c) => c.name === e.clamp.name);
    a && s.push({
      t: "text",
      x: n.narrow ? 8 : Math.min(Math.max(a.x + 22, 120), n.width - 120),
      y: n.narrow ? a.y + 8 : $ - 12,
      text: e.clamp.text,
      color: w.refuse,
      size: 13,
      bold: !0,
      anchor: n.narrow ? "start" : "middle",
      role: "clamp"
    });
  }
  return s;
}
const cn = (t, e) => Math.round(t / e) * e, we = {
  laneCues: !0,
  notes: (t, e, n, s) => Mt(O(t, e).parts, t, n, s),
  editsBetween: Z,
  label: en,
  places(t, e) {
    const { parts: n, width: s, height: a } = O(t, e);
    return { parts: n, width: s, height: a };
  },
  layer: (t) => yt(t, ye),
  chooser(t, e, n, s = {}) {
    const a = Vt(t, e).map((c) => Ut(t, e, c.id));
    return a.length < 2 ? null : bt(J(t, "card-" + e, n, (c) => j(O(c, s).parts), (c, l) => c.closest(a).withFloating({ ghost: { opacity: 0.3 } }).whenFar(l)), t, e, O(t, s).parts, a);
  },
  refusalAt(t, e, n, s, a) {
    const { parts: c } = O(t, a), l = t.cards.find((i) => i.id === e);
    for (const i of t.lanes) {
      if (i.id === l.laneId || !rt(c.find((r) => r.name === "column-" + i.id), s)) continue;
      const o = Bn(t, e, i.id);
      return o ? { laneId: i.id, reason: o, override: { edit: { kind: "move_card", card: { id: e }, lane: { id: i.id } } } } : null;
    }
    return null;
  },
  handleDrag(t, e, n, s) {
    const a = Nt(e);
    if (a) return ke(t, a, e, n, s);
    const c = e.slice(7), l = t.lanes.findIndex((h) => h.id === c), i = t.lanes[l + 1];
    if (l < 0 || !i) return null;
    const o = Dn(t, { laneId: c }), r = t.budget.step, u = (h) => {
      const p = Math.min(o.max, Math.max(o.min, cn(h, r)));
      return At(t, i.id, c, p);
    }, m = O(t, s), d = m.narrow ? it / t.budget.total : H / t.budget.total, f = m.parts.find((h) => h.name === e), g = J(t, e, n, (h) => j(O(h, s).parts), (h) => h.varyFunc([0], ([p]) => At(t, i.id, c, p), { constraint: (p) => [
      ...gn([o.min, p.lanes[l].allocation - t.lanes[l].allocation, o.max])
    ] }));
    return (h) => {
      const x = (m.narrow ? h.y - n.y - f.y : h.x - n.x - f.x) / d, y = g?.(h), _ = y ? y.lanes[l].allocation - t.lanes[l].allocation : x, S = { next: u(_) };
      return x > o.max + r / 2 ? { ...S, clampedReason: o.reasons.max } : x < o.min - r / 2 ? { ...S, clampedReason: o.reasons.min } : S;
    };
  },
  keyEdit(t, e, { key: n }) {
    if (n !== "ArrowLeft" && n !== "ArrowRight" && n !== "ArrowUp" && n !== "ArrowDown") return null;
    const s = Nt(e);
    if (s) {
      const u = s === "start" ? n === "ArrowLeft" || n === "ArrowUp" : n === "ArrowRight" || n === "ArrowDown";
      return [{ kind: "set_budget_total", amount: t.budget.total + (u ? 1 : -1) * t.budget.step, edge: s }];
    }
    const a = /^handle-(.+)$/.exec(e)?.[1], c = t.lanes.findIndex((u) => u.id === a), l = t.lanes[c + 1];
    if (c < 0 || !l) return null;
    const i = n === "ArrowRight" || n === "ArrowDown", o = t.budget.step;
    return [i ? { kind: "shift_budget", from: { id: l.id }, to: { id: a }, amount: o } : { kind: "shift_budget", from: { id: a }, to: { id: l.id }, amount: o }];
  }
};
function ke(t, e, n, s, a) {
  const c = O(t, a), l = c.parts.find((m) => m.name === n);
  if (!l) return null;
  const i = t.budget.total, o = t.budget.step, r = { ...a, gaugeScale: i, ...e === "start" && { gaugeAnchor: "start" } }, u = Nn(t);
  return (m) => {
    const d = (c.narrow ? m.y - s.y - l.y : m.x - s.x - l.x) / c.k, f = i + cn(e === "end" ? d : -d, o), g = gt(t, f, e);
    if (typeof g != "string") return { next: g, layout: r };
    const h = gt(t, Math.min(u.max, Math.max(u.min, f)), e);
    return { next: typeof h == "string" ? t : h, layout: r, clampedReason: g, refusal: g };
  };
}
const hn = { "launch-plan": pt, "hiring-plan": pt, pipeline: xe, budget: we };
function Le(t, e) {
  hn[t] = e;
}
function $e(t) {
  const e = hn[t];
  if (!e && t === "nest") throw new Error("The nested board's kit has not loaded: import slateboxjs/boards/nest first.");
  if (!e && t === "grid") throw new Error("The grid sheet's kit has not loaded: import slateboxjs/boards/grid first.");
  if (!e) throw new Error(`No board kit for "${t}". Only a launch plan, a hiring plan, a pipeline, a budget, a nested board and a grid sheet have one.`);
  return e;
}
function Te(t) {
  return t < 600 ? { narrow: !0, width: Math.max(300, Math.round(t - 32)) } : {};
}
export {
  Ji as GRID_MAX_STAMPS,
  Zi as GRID_MAX_TILES,
  qi as GRID_TRAY,
  Qi as MIN_CELL,
  bi as PX_PER_INCH,
  Ee as amountLimits,
  Ce as amountOf,
  Pi as amountRules,
  Fe as bandOf,
  Ei as behaviourEditsBetween,
  ts as bingoSample,
  Te as boardLayoutFor,
  zn as brokenWaits,
  Hn as budgetCaption,
  Gn as budgetCommitted,
  Un as budgetHeader,
  we as budgetKit,
  O as budgetLayout,
  Dn as budgetLimits,
  kt as budgetOver,
  Bn as budgetRefusal,
  Ci as budgetRules,
  Fi as budgetShiftLimits,
  Di as budgetShiftRefusal,
  Nn as budgetTotalBounds,
  Bi as budgetTotalFixed,
  Ns as byOrder,
  Ln as cascadeStops,
  ns as cellAt,
  es as cellBox,
  is as cellSize,
  ss as cellSizeProblem,
  as as checkGrid,
  Hs as checkNest,
  Gs as checkNestMove,
  On as checkTime,
  jt as clockOf,
  yt as createBoardLayer,
  De as currencyOf,
  ht as dateName,
  Be as dayFromWords,
  kn as dayMap,
  L as dayWords,
  Ne as days,
  rs as defaultSpan,
  He as downstreamTasks,
  _n as dragTaskEdge,
  Ge as earliestLaunch,
  Ie as edgeValues,
  Is as extend,
  Ke as extendWorkshopEdits,
  os as fits,
  ls as flashcardSample,
  cs as freeCells,
  Ve as goLiveSample,
  hs as gridCaption,
  ds as gridCardText,
  us as gridFamily,
  fs as gridFromNote,
  gs as gridNeeds,
  ps as gridNoteText,
  xs as gridOverridable,
  ms as gridPages,
  ys as gridPrintProblems,
  ws as gridRuleSentence,
  ks as gridRules,
  Ms as gridSamples,
  vs as gridSheet,
  Ss as gridTileTypes,
  en as handleLabel,
  J as headlessDrag,
  Ue as hireLagFor,
  Zt as hireStarts,
  Xe as hiringPlanRules,
  Ye as hiringPlanSample,
  An as holdOthers,
  _s as inBounds,
  rt as inside,
  Ks as isOrderKey,
  fa as isOrgChart,
  N as isoAt,
  je as isoTime,
  $e as kitFor,
  Je as landPlanNote,
  Ze as launchDayOn,
  qt as launchFinish,
  Lt as launchHard,
  qe as launchIndex,
  C as launchLayout,
  Yt as launchLinkRefusal,
  nn as launchLinkTargets,
  vn as launchOverrun,
  Qe as launchPlanCaption,
  pt as launchPlanKit,
  Mn as launchPlanLimits,
  be as launchPlanRefusal,
  ti as launchPlanRules,
  ni as launchPlanSample,
  ei as launchTaskText,
  ii as launchTooEarly,
  w as layerInk,
  $n as legalRuns,
  X as lineWord,
  T as money,
  Xt as moneyExact,
  si as monthNames,
  $t as moveLaunch,
  Wn as movePlanStart,
  Vs as nestAlias,
  Us as nestAreas,
  ga as nestAxes,
  Xs as nestCardText,
  Ys as nestDepth,
  js as nestDrags,
  Js as nestEmptyDrop,
  Zs as nestFamily,
  qs as nestKids,
  Qs as nestLegal,
  bs as nestMeasure,
  ta as nestMeasureWords,
  na as nestPlace,
  pa as nestQuadrants,
  ea as nestRoots,
  ia as nestRules,
  xa as nestScores,
  sa as nestSentence,
  aa as nestSubtree,
  ai as nextCardId,
  ri as nextMonday,
  oi as noteNumbers,
  P as o,
  Ws as occupancy,
  ft as offsetOf,
  ra as orderBetween,
  oa as orderKeys,
  li as ownField,
  Rs as pageName,
  Ls as pageSize,
  Mt as partNotes,
  j as partsGeometry,
  Sn as pastTheLine,
  Ot as pipelineCaption,
  wt as pipelineForecast,
  Vn as pipelineGauge,
  xe as pipelineKit,
  E as pipelineLayout,
  Cn as pipelineLimits,
  Fn as pipelineRefusal,
  Ni as pipelineRules,
  dt as pipelineStageOver,
  Hi as planBudgetMove,
  ci as planDrags,
  hi as planEdit,
  di as planFixed,
  ui as planLaunchPlanMove,
  fi as planPastRule,
  Gi as planPipelineMove,
  gi as planProblem,
  pi as planProblems,
  Ii as planSamples,
  xi as planStartBy,
  Rn as planWeeksProblem,
  mi as planWords,
  yi as presetRules,
  $s as printSize,
  ma as quadrantOf,
  wi as readClock,
  ki as readNoteNumbers,
  Ts as readingOrder,
  Os as reflow,
  Le as registerBoardKit,
  la as registerNestPlus,
  Mi as renamedNumbers,
  ze as renderLayerShapes,
  Ki as restoreWorkshop,
  ca as roleOf,
  vi as runwayCap,
  Si as runwayHeader,
  Pn as runwayMonths,
  En as runwayWords,
  Vi as sampleBudget,
  _i as sampleLaunchPlan,
  Ui as samplePipeline,
  z as scheduleLaunch,
  ya as scoreBoard,
  wa as scoresIn,
  At as shiftBudget,
  F as shortDate,
  Q as snapStep,
  As as spanOf,
  Tn as startHandle,
  st as startHandleCard,
  ha as tidyKeys,
  zs as tileName,
  Ps as tileTypeOf,
  Es as tileWords,
  Wi as timeFamily,
  Ri as timeProblems,
  Li as timeRuleKindIds,
  $i as timeSentence,
  A as tint,
  Jt as tryTask,
  Cs as usedCells,
  Xi as validateBudget,
  Fs as validateGrid,
  Ti as validateHiringPlan,
  Oi as validateLaunchPlan,
  da as validateNest,
  Yi as validatePipeline,
  tn as w,
  Rt as waitsRefusal,
  Tt as weekdayAt,
  Ai as weekendAt,
  gt as withBudgetTotal,
  Qt as withLink,
  wn as withPlanStart,
  I as withTaskValue,
  Ds as worksheetSample,
  Z as workshopEditsBetween
};
