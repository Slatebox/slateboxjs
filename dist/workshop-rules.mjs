import { m, a as b, n as j, b as G, o as K, c as H, d as $, r as ee, e as T, hiringPlanSample as ne, goLiveSample as te, launchPlanSample as ae } from "./workshop-plans.mjs";
import { bandOf as Ve, brokenWaits as Ze, cascadeStops as Ue, checkTime as en, clockOf as nn, dateName as tn, dayFromWords as an, dayMap as on, dayWords as ln, g as rn, downstreamTasks as sn, dragTaskEdge as cn, earliestLaunch as dn, edgeValues as un, extendWorkshopEdits as fn, hireLagFor as pn, hireStarts as mn, hiringPlanRules as hn, holdOthers as gn, isoAt as yn, isoTime as bn, landPlanNote as vn, launchDayOn as kn, launchFinish as wn, launchHard as xn, launchIndex as In, launchLinkRefusal as An, launchOverrun as Sn, launchPlanCaption as $n, launchPlanLimits as On, launchPlanRefusal as Tn, launchPlanRules as qn, launchTaskText as Nn, launchTooEarly as Mn, legalRuns as Pn, lineWord as Cn, monthNames as Ln, moveLaunch as Rn, movePlanStart as _n, nextMonday as zn, offsetOf as Bn, pastTheLine as En, planDrags as Wn, planEdit as Dn, planFixed as Fn, planLaunchPlanMove as jn, planPastRule as Gn, planProblem as Kn, planProblems as Hn, planStartBy as Jn, planWeeksProblem as Yn, planWords as Qn, presetRules as Xn, readClock as Vn, f as Zn, runwayCap as Un, runwayHeader as et, runwayMonths as nt, runwayWords as tt, sampleLaunchPlan as at, scheduleLaunch as ot, shortDate as lt, snapStep as it, startHandle as rt, startHandleCard as st, timeFamily as ct, timeProblems as dt, timeRuleKindIds as ut, timeSentence as ft, tryTask as pt, validateHiringPlan as mt, validateLaunchPlan as ht, waitsRefusal as gt, weekdayAt as yt, weekendAt as bt, withLink as vt, withPlanStart as kt, withTaskValue as wt } from "./workshop-plans.mjs";
import { nestKids as P, nestSubtree as E } from "./workshop-nest.mjs";
import { checkNest as It, checkNestMove as At, extend as St, nestAlias as $t, nestAreas as Ot, nestCardText as Tt, nestDepth as qt, nestDrags as Nt, nestEmptyDrop as Mt, nestFamily as Pt, nestLegal as Ct, nestMeasure as Lt, nestMeasureWords as Rt, nestPlace as _t, nestRoots as zt, nestRules as Bt, nestSentence as Et, registerNestPlus as Wt, roleOf as Dt, tidyKeys as Ft, validateNest as jt } from "./workshop-nest.mjs";
import { isOrgChart as Kt, nestAxes as Ht, nestQuadrants as Jt, nestScores as Yt, quadrantOf as Qt, scoreBoard as Xt, scoresIn as Vt } from "./workshop-nest-plus.mjs";
import { GRID_MAX_STAMPS as Ut, GRID_MAX_TILES as ea, GRID_TRAY as na, MIN_CELL as ta, PX_PER_INCH as aa, bingoSample as oa, cellAt as la, cellBox as ia, cellSize as ra, cellSizeProblem as sa, checkGrid as ca, defaultSpan as da, fits as ua, flashcardSample as fa, freeCells as pa, gridCaption as ma, gridCardText as ha, gridFamily as ga, gridFromNote as ya, gridNeeds as ba, gridNoteText as va, gridOverridable as ka, gridPages as wa, gridPrintProblems as xa, gridRuleSentence as Ia, gridRules as Aa, gridSamples as Sa, gridSheet as $a, gridTileTypes as Oa, inBounds as Ta, occupancy as qa, pageName as Na, pageSize as Ma, printSize as Pa, readingOrder as Ca, reflow as La, spanOf as Ra, tileName as _a, tileTypeOf as za, tileWords as Ba, usedCells as Ea, validateGrid as Wa, worksheetSample as Da } from "./workshop-grid.mjs";
import { registerWorkshopRules as J, said as I, workshopLaneOverridden as Y, rankOrder as C, d as oe, o as W, pipelineSlots as _ } from "./workshop-model.mjs";
import { i as ja, c as Ga } from "./workshop-model.mjs";
const q = (e) => !e.role;
function Te(e) {
  let t = 0;
  for (const o of e.cards) {
    const n = e.lanes.find((a) => a.id === o.laneId);
    t += (o.amount ?? 0) * (n.role === "won" ? 1 : n.role === "lost" ? 0 : n.probability ?? 0);
  }
  return Math.round(t);
}
function le(e) {
  if (e.lanes.length < 3) return "A pipeline has 3 to 5 stages.";
  if (e.cards.length > 16) return "A pipeline holds up to 16 deals.";
  if (!e.forecast) return "A pipeline needs a forecast target.";
  if (e.lanes.filter((n) => n.role === "won").length > 1 || e.lanes.filter((n) => n.role === "lost").length > 1)
    return "A pipeline has one Won stage and one Lost stage at most.";
  if (e.lanes.filter(q).length < 1) return "A pipeline needs an open stage.";
  for (const n of e.lanes) {
    if (q(n) && n.probability === void 0) return `Give ${n.label} a chance to win, from 0 to 100%.`;
    const a = e.cards.filter((l) => l.laneId === n.id).length;
    if (n.capacity !== void 0 && a > n.capacity && !Y(e, n.id)) return `${n.label} already holds ${a} of ${n.capacity} deals.`;
  }
  const t = e.lanes.find((n) => n.role === "won"), o = t && e.cards.find((n) => n.laneId === t.id && n.amount === void 0);
  return o ? `${o.label} needs an amount before it can be won. Write it on the card, like '${o.label} $40k'.` : null;
}
function Q(e, t, o) {
  const n = e.cards.find((i) => i.id === t), a = e.lanes.find((i) => i.id === o);
  if (!n || !a) return "That move is not available.";
  const l = e.lanes.find((i) => i.id === n.laneId);
  if (l === a) return null;
  const s = e.lanes.filter(q);
  if (l.role === "won" && a.role !== "lost") return "A won deal stays won. Move it to Lost if it fell through.";
  if (l.role === "lost" && a.role === "won") return `Reopen ${n.label} in an open stage first.`;
  if (a.role === "won" && n.amount === void 0)
    return `${n.label} needs an amount before it can be won. Write it on the card, like '${n.label} $40k'.`;
  const r = [];
  if (a.role === "won" || q(l) && q(a) && s.indexOf(a) > s.indexOf(l)) {
    const i = s[s.indexOf(l) + 1] ?? e.lanes.find((c) => c.role === "won");
    i !== a && r.push(`Deals move one stage at a time. ${n.label} is in ${l.label}, so ${i.label} comes first.`);
  }
  const d = e.cards.filter((i) => i.laneId === a.id).length;
  return a.capacity !== void 0 && d >= a.capacity && r.push(`${a.label} already holds ${d} of ${a.capacity} deals.`), r.length ? r.join(" ") : null;
}
function ie(e, t, o) {
  const n = e.cards.find((a) => a.id === t);
  return !n || Q(e, t, o) !== null ? null : n.laneId === o ? e : { ...e, cards: [...e.cards.filter((a) => a !== n), { ...n, laneId: o }] };
}
function re(e, t) {
  const o = e.lanes.find((r) => r.id === t), n = e.cards.filter((r) => r.laneId === t), a = n.reduce((r, d) => r + (d.amount ?? 0), 0), l = o.role === "won" ? 1 : o.role === "lost" ? 0 : o.probability ?? 0, s = o.capacity !== void 0 && n.length > o.capacity ? ` · over its limit of ${o.capacity}` : "";
  return `${n.length} ${n.length === 1 ? "deal" : "deals"} · ${m(a, e.forecast?.currency)} · ${Math.round(l * 100)}%${s}`;
}
function qe(e, t) {
  const o = e.lanes.find((n) => n.id === t);
  return !!(o && o.capacity !== void 0 && e.cards.filter((n) => n.laneId === t).length > o.capacity);
}
function se(e, t) {
  return t.field === "target" ? { field: "target", min: 1, max: 1e9, reasons: { min: "A target is more than nothing.", max: "A target is at most 1,000,000,000." } } : b;
}
function ce() {
  return {
    version: 1,
    kind: "pipeline",
    title: "Q3 sales pipeline",
    forecast: { target: 25e4, currency: "$" },
    lanes: [
      { id: "lead", label: "Lead", probability: 0.1 },
      { id: "qualified", label: "Qualified", probability: 0.3 },
      { id: "proposal", label: "Proposal", probability: 0.6, capacity: 3 },
      { id: "won", label: "Won", role: "won" },
      { id: "lost", label: "Lost", role: "lost" }
    ],
    cards: [
      { id: "northwind", label: "Northwind", laneId: "lead", amount: 4e4 },
      { id: "globex", label: "Globex", laneId: "lead", amount: 6e4 },
      { id: "acme", label: "Acme", laneId: "qualified", amount: 25e3 },
      { id: "brightline", label: "Brightline", laneId: "proposal", amount: 55e3 },
      { id: "copperleaf", label: "Copperleaf", laneId: "proposal", amount: 8e4 },
      { id: "harbor", label: "Harbor & Co", laneId: "proposal", amount: 35e3 },
      { id: "bluefin", label: "Bluefin", laneId: "won", amount: 7e4 }
    ]
  };
}
const D = (e, t, o) => t.amount === void 0 ? t.label : t.label + o + m(t.amount, e.forecast?.currency ?? e.budget?.currency), X = {
  readCard(e, t) {
    e.amount !== void 0 && (t.amount = $(e.amount, 0, 1e9, "An amount is a whole amount, not below zero."));
  },
  cardText: (e, t) => D(e, t, `
`),
  noteText: (e, t) => D(e, t, " · "),
  renamed(e, t, o) {
    const n = ee(o);
    return { label: n.label, edits: n.amount !== void 0 ? [{ kind: "set_amount", card: { id: t }, amount: n.amount }] : [] };
  }
}, de = {
  ...X,
  kind: "pipeline",
  cards: [16, "A pipeline holds up to 16 deals."],
  readLane(e, t) {
    if (e.role !== void 0) {
      if (e.role !== "won" && e.role !== "lost") throw new Error("A stage is won, lost or open.");
      t.role = e.role;
    }
    e.probability !== void 0 && (t.probability = $(e.probability, 0, 1, "A stage's chance is from 0 to 100%.", !0));
  },
  readBoard(e, t) {
    const o = K(e, "forecast", "A pipeline needs a forecast target.");
    t.forecast = { target: $(o.target, 1, 1e9, "A target is a whole amount above zero."), currency: H(o.currency) };
  },
  validate: le,
  planMove: ie,
  refusal: Q,
  caption: re,
  fromNote(e, t, o) {
    const n = G(t, o);
    return { label: n.label, ...n.amount !== void 0 && { amount: n.amount } };
  },
  newCard: () => "deal",
  edit(e, t, o) {
    const n = e.forecast.currency;
    switch (t.kind) {
      case "add_card": {
        const a = o.lane(t.lane), l = t.label?.trim() || "New deal", s = { id: j(e), label: l, laneId: a.id };
        t.amount !== void 0 && ((!Number.isInteger(t.amount) || t.amount < b.min) && o.refuse(b.reasons.min, { laneId: a.id, limits: b }), t.amount > b.max && o.refuse(b.reasons.max, { laneId: a.id, limits: b }), s.amount = t.amount), a.role && o.refuse("A new deal starts in an open stage, not in " + a.label + ".", { laneId: a.id });
        const r = e.cards.filter((d) => d.laneId === a.id).length;
        return a.capacity !== void 0 && r >= a.capacity && o.refuse(a.label + " already holds " + r + " of " + a.capacity + " deals.", { laneId: a.id }), o.done(o.settle({ ...e, cards: [...e.cards, s] }, a.id), "Added " + I(l) + " to " + I(a.label) + ".", { laneId: a.id, cardId: s.id });
      }
      case "set_amount": {
        const a = o.card(t.card), l = { laneId: a.laneId, cardId: a.id, limits: b };
        return (!Number.isInteger(t.amount) || t.amount < b.min || t.amount > b.max) && o.refuse(t.amount < b.min ? b.reasons.min : b.reasons.max, l), a.amount = t.amount, o.done(o.settle(e, a.laneId, a.id), I(a.label) + " is now " + m(t.amount, n) + ".", { laneId: a.laneId, cardId: a.id });
      }
      case "set_target": {
        const a = se(e, { field: "target" });
        return (!Number.isInteger(t.amount) || t.amount < 1 || t.amount > a.max) && o.refuse(t.amount < 1 ? a.reasons.min : a.reasons.max, { limits: a }), e.forecast.target = t.amount, o.done(o.settle(e), "The target is now " + m(t.amount, n) + ".");
      }
    }
    return null;
  }
};
J(de);
function A(e, t) {
  return e.cards.reduce((o, n) => o + (n.laneId === t ? n.amount ?? 0 : 0), 0);
}
const L = (e, t) => Math.max(t.floor ?? 0, Math.min(A(e, t.id), t.allocation ?? 0)), R = (e, t) => t.label + " is over budget by " + m(z(e, t.id), e.budget?.currency) + ".";
function z(e, t) {
  const o = e.lanes.find((n) => n.id === t);
  return o ? Math.max(0, A(e, t) - (o.allocation ?? 0)) : 0;
}
function ue(e) {
  const t = e.budget;
  if (!t) return "A budget needs a total.";
  if (e.cards.length > 16) return "A budget holds up to 16 line items.";
  const o = e.lanes.reduce((n, a) => n + (a.allocation ?? 0), 0);
  if (o !== t.total) return `The teams' allocations add up to ${m(o, t.currency)}, not ${m(t.total, t.currency)}.`;
  for (const n of e.lanes) {
    if (n.allocation === void 0) return `Give ${n.label} an allocation.`;
    if (n.floor !== void 0 && n.cap !== void 0 && n.floor > n.cap) return `${n.label}'s floor is above its cap.`;
    if (n.floor !== void 0 && n.allocation < n.floor) return `${n.label}'s floor is ${m(n.floor, t.currency)}.`;
    if (n.cap !== void 0 && n.allocation > n.cap) return `${n.label}'s cap is ${m(n.cap, t.currency)}.`;
    const a = A(e, n.id);
    if (a > n.allocation && !Y(e, n.id)) return `${n.label} commits ${m(a, t.currency)} of ${m(n.allocation, t.currency)}.`;
  }
  return e.cards.some((n) => n.amount === void 0) ? "Give every line item a cost." : null;
}
function V(e, t, o) {
  const n = e.cards.find((r) => r.id === t), a = e.lanes.find((r) => r.id === o);
  if (!n || !a) return "That move is not available.";
  if (n.laneId === o) return null;
  const l = (a.allocation ?? 0) - A(e, o), s = e.budget?.currency;
  return (n.amount ?? 0) > l ? `${a.label} has ${m(l, s)} left. ${n.label} costs ${m(n.amount ?? 0, s)}.` : null;
}
function fe(e, t, o) {
  const n = e.cards.find((a) => a.id === t);
  return !n || V(e, t, o) !== null ? null : n.laneId === o ? e : { ...e, cards: [...e.cards.filter((a) => a !== n), { ...n, laneId: o }] };
}
function pe(e, t, o, n) {
  return { ...e, lanes: e.lanes.map((a) => a.id === t ? { ...a, allocation: (a.allocation ?? 0) - n } : a.id === o ? { ...a, allocation: (a.allocation ?? 0) + n } : a) };
}
function B(e, t, o) {
  const n = e.lanes.find((c) => c.id === t), a = e.lanes.find((c) => c.id === o), l = e.budget?.currency, s = (c, p) => {
    if (!p) return `${c.label}'s cap is ${m(c.cap, l)}.`;
    const g = A(e, c.id);
    return g >= (c.floor ?? 0) ? `${c.label} already commits ${m(g, l)}.` : `${c.label}'s floor is ${m(c.floor, l)}.`;
  }, r = (c) => c.reduce((p, g) => g.value < p.value ? g : p), d = r([
    { value: n.allocation - L(e, n), why: s(n, !0) },
    ...a.cap !== void 0 ? [{ value: a.cap - a.allocation, why: s(a, !1) }] : []
  ]), i = r([
    { value: a.allocation - L(e, a), why: s(a, !0) },
    ...n.cap !== void 0 ? [{ value: n.cap - n.allocation, why: s(n, !1) }] : []
  ]);
  return { field: "amount", min: -i.value, max: d.value, reasons: { min: i.why, max: d.why } };
}
function me(e, t, o, n) {
  if (t === o) return "Choose two different teams.";
  if (!Number.isFinite(n) || !Number.isInteger(n)) return "Move a whole amount.";
  const a = B(e, t, o);
  if (n > a.max) return a.reasons.max;
  if (n < a.min) return a.reasons.min;
  const l = e.budget?.step;
  return l && n % l !== 0 && n !== a.max && n !== a.min ? `Move money in steps of ${m(l, e.budget?.currency)}.` : null;
}
function Ne(e, t) {
  const o = e.lanes.findIndex((a) => a.id === t.laneId), n = e.lanes[o + 1];
  return o < 0 || !n ? { field: "amount", min: 0, max: 0, reasons: {} } : B(e, n.id, t.laneId);
}
function Z(e) {
  const t = e.lanes.reduce((n, a) => n + L(e, a), 0), o = e.lanes.every((n) => n.cap !== void 0) ? e.lanes.reduce((n, a) => n + a.cap, 0) : 1e9;
  return { min: Math.max(1, t), max: o };
}
function U(e, t, o = "end") {
  const n = e.budget.currency;
  if (!Number.isInteger(t) || t < 1) return "A total is a whole amount above zero.";
  const a = Z(e);
  if (t < a.min) return "The teams keep " + T(a.min, n) + " between them: their floors and what they commit. The smallest total that fits is " + T(a.min, n) + ".";
  if (t > a.max) return "Every team is at its cap. The largest total that fits is " + T(a.max, n) + ".";
  let l = t - e.budget.total;
  const s = e.lanes.map((r) => ({ ...r }));
  for (const r of o === "end" ? [...s].reverse() : s) {
    if (!l) break;
    const d = l > 0 ? (r.cap ?? 1 / 0) - r.allocation : L(e, r) - r.allocation, i = l > 0 ? Math.min(l, d) : Math.max(l, d);
    r.allocation += i, l -= i;
  }
  return { ...e, budget: { ...e.budget, total: t }, lanes: s };
}
function he(e, t) {
  if (e.budget?.total === t.budget?.total) return null;
  const o = (a) => JSON.stringify(a.lanes.map((l) => [l.id, l.allocation]));
  return ["end", "start"].map((a) => U(e, t.budget.total, a)).filter((a) => typeof a != "string").some((a) => o(a) === o(t)) ? null : "The total changes only at the envelope’s edges: drag one, or say the new total.";
}
function ge(e, t) {
  const o = e.lanes.find((l) => l.id === t), n = e.budget?.currency, a = z(e, t);
  return `${m(o.allocation ?? 0, n)} · ${m(A(e, t), n)} committed` + (a ? ` · over budget by ${m(a, n)}` : "");
}
function ye() {
  return {
    version: 1,
    kind: "budget",
    title: "Next year’s budget",
    budget: { total: 12e5, currency: "$", step: 5e3 },
    lanes: [
      { id: "product", label: "Product", allocation: 4e5, floor: 3e5 },
      { id: "sales", label: "Sales", allocation: 4e5 },
      { id: "design", label: "Design", allocation: 15e4 },
      { id: "marketing", label: "Marketing", allocation: 25e4, cap: 3e5 }
    ],
    cards: [
      { id: "contractor", label: "Contractor", laneId: "product", amount: 45e3 },
      { id: "licences", label: "Platform licences", laneId: "product", amount: 2e5 },
      { id: "hires", label: "Two account executives", laneId: "sales", amount: 32e4 },
      { id: "panel", label: "Research panel", laneId: "design", amount: 12e4 },
      { id: "ads", label: "Launch ads", laneId: "marketing", amount: 15e4 }
    ]
  };
}
const be = {
  ...X,
  kind: "budget",
  cards: [16, "A budget holds up to 16 line items."],
  readLane(e, t) {
    for (const o of ["allocation", "floor", "cap"]) e[o] !== void 0 && (t[o] = $(e[o], 0, 1e9, "Team amounts are whole amounts."));
  },
  readBoard(e, t) {
    const o = K(e, "budget", "A budget needs a total.");
    t.budget = {
      total: $(o.total, 1, 1e9, "A total is a whole amount above zero."),
      currency: H(o.currency),
      step: o.step === void 0 ? 5e3 : $(o.step, 1, 1e9, "A step is a whole amount above zero.")
    };
  },
  validate: ue,
  fixed: he,
  planMove: fe,
  refusal: V,
  caption: ge,
  fromNote(e, t, o) {
    const n = G(t, o);
    return n.amount !== void 0 ? { label: n.label, amount: n.amount } : t.trim() ? "Write the cost on the note, like 'Contractor $45k', then drop it." : { label: n.label, amount: e.budget.step };
  },
  newCard: () => "line item",
  edit(e, t, o) {
    const n = e.budget.currency;
    switch (t.kind) {
      case "add_card": {
        const a = o.lane(t.lane), l = t.label?.trim() || "New line item";
        t.amount === void 0 && o.refuse("Give the line item a cost, like 'Contractor $45k'.", { laneId: a.id });
        const s = { ...b, min: 1 };
        (!Number.isInteger(t.amount) || t.amount < 1) && o.refuse("A line item costs something.", { laneId: a.id, limits: s }), t.amount > b.max && o.refuse(b.reasons.max, { laneId: a.id, limits: b });
        const r = a.allocation - A(e, a.id);
        t.amount > r && o.refuse((r < 0 ? R(e, a) : a.label + " has " + m(r, n) + " left.") + " " + l + " costs " + m(t.amount, n) + ".", { laneId: a.id });
        const d = { id: j(e), label: l, laneId: a.id, amount: t.amount };
        return o.done(o.settle({ ...e, cards: [...e.cards, d] }, a.id), "Added " + I(l) + " to " + I(a.label) + ".", { laneId: a.id, cardId: d.id });
      }
      case "set_amount": {
        const a = o.card(t.card), l = e.lanes.find((c) => c.id === a.laneId), s = Math.max(l.allocation - A(e, l.id) + (a.amount ?? 0), a.amount ?? 0), r = z(e, l.id) > 0, d = { field: "amount", min: 1, max: s, reasons: { min: "A line item costs something.", max: r ? R(e, l) + " " + I(a.label) + " can cost " + m(s, n) + " at most." : I(l.label) + " has " + m(s, n) + " for it." } }, i = { laneId: a.laneId, cardId: a.id, limits: d };
        return t.amount > s && o.refuse((r ? R(e, l) : l.label + " has " + m(s - (a.amount ?? 0), n) + " left.") + " " + a.label + " costs " + m(t.amount, n) + ".", { ...i, laneId: l.id }), (!Number.isInteger(t.amount) || t.amount < d.min) && o.refuse(d.reasons.min, i), a.amount = t.amount, o.done(o.settle(e, a.laneId, a.id), I(a.label) + " is now " + m(t.amount, n) + ".", { laneId: a.laneId, cardId: a.id });
      }
      case "set_budget_total": {
        const a = t.edge ?? "end", l = U(e, t.amount, a);
        typeof l == "string" && o.refuse(l, { limits: { field: "amount", ...Z(e), reasons: {} } });
        const s = l, r = s.lanes.filter((d, i) => d.allocation !== e.lanes[i].allocation).map((d) => d.label + " " + T(d.allocation, n));
        return o.done(o.settle(s), "The budget is now " + T(t.amount, n) + (r.length ? ": " + r.join(", ") + "." : "."));
      }
      case "shift_budget": {
        const a = o.lane(t.from), l = o.lane(t.to), s = me(e, a.id, l.id, t.amount);
        return s && o.refuse(s, { laneId: a.id, ...a.id !== l.id && { limits: B(e, a.id, l.id) } }), o.done(o.settle(pe(e, a.id, l.id, t.amount), l.id), "Moved " + m(t.amount, n) + " from " + I(a.label) + " to " + I(l.label) + ".", { laneId: l.id });
      }
    }
    return null;
  }
};
J(be);
const F = {
  capacity: ["where", "max"],
  path: ["from", "to", "noSkip"],
  gate: ["into", "needs"],
  bin: ["lane"],
  answer: ["questions"],
  tally: ["show"],
  reveal: ["after", "notes"],
  write: ["card", "maxChars", "private"],
  deadline: ["at", "floor"],
  overlap: ["lane"],
  snap: ["unit"],
  workdays: [],
  blackout: ["start", "end", "label"],
  cascade: ["onConflict"],
  locked: ["cards"],
  nests: ["role", "under"],
  children: ["max", "role"],
  depth: ["max"],
  rank: ["by"],
  emptyDrop: ["drop"],
  quadrant: ["quadrant", "max"],
  parent: ["not"],
  contains: ["role", "of", "atLeast"],
  sameOwnerAs: ["mode", "role"],
  tileTypes: ["types"],
  tileMax: ["type", "max", "per"],
  tileNeeds: ["type", "atLeast", "per"],
  tileSpan: ["type", "rows", "cols"]
}, ve = ["max", "to", "floor", "onConflict", "unit", "under", "by", "drop", "mode", "types", "per", "atLeast", "rows", "cols", "questions", "show", "notes", "maxChars", "private"], N = (e) => e.behaviour ?? { version: 1, rev: 0, rules: [] };
function Me(e, t) {
  const o = N(e).rules, n = N(t).rules, a = [], l = [], s = [], r = (i) => i === "any" ? "any" : { id: i }, d = (i) => JSON.stringify(F[i.kind].filter((c) => !ve.includes(c)).map((c) => [c, i[c]]));
  for (const i of n) {
    const c = o.find((h) => h.id === i.id), p = i;
    if (!c) {
      const h = { kind: i.kind, ...i.severity === "warn" && { severity: "warn" } };
      for (const y of F[i.kind])
        p[y] !== void 0 && (h[y] = y === "to" || y === "cards" ? p[y].map(r) : ["where", "into", "lane", "from"].includes(y) ? r(p[y]) : p[y]);
      a.push({ kind: "add_rule", rule: h }), i.on || l.push({ kind: "set_rule", rule: i.id, on: !1 });
      continue;
    }
    if (c.kind !== i.kind || d(c) !== d(i)) return null;
    const g = {};
    if (c.on !== i.on && (g.on = i.on), c.severity !== i.severity && (g.severity = i.severity), i.kind === "capacity" && c.max !== i.max && (g.max = i.max), i.kind === "path") {
      const h = i.to, y = c.to;
      if (JSON.stringify(h ?? null) !== JSON.stringify(y ?? null)) {
        if (!h) return null;
        g.to = h.map(r);
      }
    }
    for (const h of ["floor", "onConflict", "unit", "under", "by", "drop", "mode", "questions", "show", "notes", "maxChars", "private", ...i.kind === "capacity" ? [] : ["max"]]) {
      const y = i[h];
      JSON.stringify(y) !== JSON.stringify(c[h]) && (g[h] = y);
    }
    Object.keys(g).length && l.push({ kind: "set_rule", rule: i.id, ...g });
  }
  for (const i of o) n.some((c) => c.id === i.id) || s.push({ kind: "remove_rule", rule: i.id });
  return [...a, ...l, ...s];
}
function Pe(e, t) {
  if (!e.behaviour && !t.behaviour) return t;
  const o = Math.max(N(e).rev, N(t).rev) + 1;
  return { ...t, behaviour: { ...N(t), rev: o } };
}
const k = (e) => {
  throw new Error(e);
}, v = (e, t, o) => {
  const n = typeof e == "string" ? e.replace(/\s+/g, " ").trim() : "";
  return (!n || n.length > t || /[\u0000-\u001f<>]/.test(n)) && k(o + " has 1 to " + t + " characters of plain words."), n;
}, S = (e, t, o) => {
  const n = (o + "-" + e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")).slice(0, 40).replace(/-+$/, "") || o;
  let a = n, l = 2;
  for (; t.has(a); ) a = n + "-" + l++;
  return t.add(a), a;
}, x = (e, t, o = "warn") => ({ id: "rule-" + e, on: !0, severity: o, set: { by: "Slatebox", at: "2026-12-04T00:00:00.000Z", via: "preset" }, ...t });
function Ce(e) {
  return { t: "order", order: C(e) };
}
function Le(e, t, o) {
  const n = new Set(t), a = o ?? t.length, l = Object.fromEntries(t.map((r) => [r, 0]));
  let s = 0;
  for (const r of e) {
    const d = /* @__PURE__ */ new Set(), i = r.filter((c) => n.has(c) && !d.has(c) && (d.add(c), !0)).slice(0, a);
    i.length && (s++, i.forEach((c, p) => {
      l[c] += a - p;
    }));
  }
  return { as: "rank", points: l, n: s };
}
function Re(e, t) {
  return t.map((o, n) => ({ id: o, i: n, p: e[o] ?? 0 })).sort((o, n) => n.p - o.p || o.i - n.i).map((o) => o.id);
}
function ke(e, t) {
  return e.map((o, n) => {
    const a = t.indexOf(o);
    return { cardId: o, you: n + 1, class: a + 1, up: a < 0 ? 0 : n - a, same: a === n };
  });
}
function _e(e, t, o = []) {
  const n = e ? C(e) : [], a = C(t), l = n.join("|") !== a.join("|");
  if (!o.length || !a.length) return { tick: l, glow: [], burst: null, say: null };
  const s = ke(a, o).filter((d) => d.same).map((d) => d.cardId), r = a[0] === o[0];
  return { tick: l, glow: s, burst: r ? "small" : null, say: r ? "You and the class agree on the top pick." : null };
}
function ze(e) {
  const t = e.rank ?? k("This board is not a ranking."), o = C(e), n = e.quiz?.tray ?? e.lanes.find((i) => i.id !== t.lane)?.id, a = t.top !== void 0 && o.length >= t.top, l = (i) => e.cards.find((c) => c.id === i).label, s = (i, c) => ({ kind: "move_card", card: { id: i }, lane: { id: t.lane }, index: c }), r = o.map((i, c) => ({
    cardId: i,
    label: l(i),
    place: c + 1,
    up: c > 0 ? s(i, c - 1) : null,
    down: c < o.length - 1 ? s(i, c + 1) : null,
    add: null,
    remove: n ? { kind: "move_card", card: { id: i }, lane: { id: n } } : null
  })), d = e.cards.filter((i) => i.laneId !== t.lane && (!e.quiz || e.quiz.questions.some((c) => c.cards.includes(i.id))));
  return [...r, ...d.map((i) => ({
    cardId: i.id,
    label: i.label,
    place: null,
    up: null,
    down: null,
    add: a ? null : s(i.id, o.length),
    remove: null
  }))];
}
function we(e) {
  const t = v(e?.title, 120, "A ranking’s title");
  (!Array.isArray(e.items) || e.items.length < 2 || e.items.length > 12) && k("A ranking has 2 to 12 items.");
  const o = /* @__PURE__ */ new Set(["rank-tray", "ranked"]), n = e.items.map((r) => ({ id: S(v(r, 80, "An item"), o, "item"), label: v(r, 80, "An item"), laneId: "rank-tray" }));
  e.top !== void 0 && (!Number.isInteger(e.top) || e.top < 1 || e.top > n.length) && k("A top n counts 1 to " + n.length + " places.");
  const a = e.prompt ? v(e.prompt, 300, "A prompt") : e.top ? "Pick your top " + e.top + ", most important first." : "Put these in order, most important first.", l = [x(1, { kind: "tally", show: "after-answer" })];
  e.top && l.push(x(2, { kind: "capacity", where: "ranked", max: e.top }, "refuse")), e.graded && l.push(x(l.length + 1, { kind: "answer", questions: [{ qid: "rank", type: "rank", keyRef: "rank" }] }));
  const s = {
    version: 1,
    title: t,
    callout: { kicker: "Rank it", text: a },
    lanes: [{ id: "rank-tray", label: "To rank" }, { id: "ranked", label: e.top ? "Your top " + e.top : "Your order" }],
    cards: n,
    quiz: { mode: e.graded ? "graded" : "practice", tray: "rank-tray", questions: [{ qid: "rank", prompt: a, lanes: ["ranked"], cards: n.map((r) => r.id) }] },
    rank: { lane: "ranked", ...e.top && { top: e.top } },
    behaviour: { version: 1, rev: 0, rules: l }
  };
  return e.graded ? { board: s, key: { rank: { order: n.map((r) => r.id).slice(0, e.top ?? n.length) } } } : { board: s };
}
function Be(e) {
  const t = e.quiz ?? k("This tree is not a knowledge check."), o = {};
  for (const n of t.questions.flatMap((a) => a.cards)) {
    const a = e.cards.find((l) => l.id === n);
    o[n] = a && a.laneId !== t.tray ? a.parentId ?? null : null;
  }
  return { t: "parents", parent: o };
}
function Ee(e, t, o) {
  if (!o) return { ripple: t, sweep: [], burst: null };
  const n = new Set(e.quiz?.questions.flatMap((i) => i.cards) ?? []), a = (i) => !n.has(i) || o[i] === !0, l = e.lanes[0].id, s = [], r = (i, c) => {
    if (!a(i.id)) return;
    const p = [...c, i.id], g = P(e, i.id);
    if (!g.length) {
      p.some((h) => n.has(h)) && s.push(p);
      return;
    }
    for (const h of g) r(h, p);
  };
  for (const i of P(e, null, l)) r(i, []);
  const d = [...n].every((i) => o[i] === !0);
  return { ripple: t, sweep: s, burst: d && n.size ? "medium" : null };
}
function We(e) {
  const t = e.lanes[0].id, o = new Set(e.quiz?.questions.flatMap((r) => r.cards) ?? e.cards.map((r) => r.id)), n = [], a = (r, d, i) => {
    const c = !o.has(r.id), p = r.parentId ? e.cards.find((h) => h.id === r.parentId) : void 0;
    n.push({
      cardId: r.id,
      label: r.label,
      depth: d,
      fixed: c,
      indent: !c && i ? { kind: "nest_card", card: { id: r.id }, under: { id: i.id } } : null,
      outdent: !c && p ? p.parentId ? { kind: "nest_card", card: { id: r.id }, under: { id: p.parentId } } : { kind: "nest_card", card: { id: r.id }, lane: { id: t } } : null
    });
    let g = null;
    for (const h of P(e, r.id))
      a(h, d + 1, g), g = h;
  };
  let l = null;
  for (const r of P(e, null, t))
    a(r, 0, l), l = r;
  const s = e.lanes[1]?.id;
  for (const r of e.cards.filter((d) => d.laneId === s).sort(oe))
    n.push({ cardId: r.id, label: r.label, depth: -1, fixed: !1, indent: null, outdent: null });
  return n;
}
function De(e, t, o) {
  const n = E(e, o), a = new Set(E(t, o));
  return n.every((l) => a.has(l));
}
function xe(e) {
  const t = v(e?.title, 120, "A tree’s title");
  (!Array.isArray(e.parents) || e.parents.length < 1 || e.parents.length > 8) && k("A tree has 1 to 8 parent cards."), (!Array.isArray(e.cards) || e.cards.length < 2 || e.cards.length > 12) && k("A tree has 2 to 12 cards to place.");
  const o = /* @__PURE__ */ new Set(["tree", "tray"]), n = v(e.root, 80, "The root"), a = /* @__PURE__ */ new Map(), l = (u) => a.get(u.toLowerCase()) ?? k("Nothing on this tree is called " + u + "."), s = S(n, o, "node");
  a.set(n.toLowerCase(), s);
  const r = e.parents.map((u) => {
    const w = v(u.label, 80, "A parent"), M = S(w, o, "node");
    return a.set(w.toLowerCase(), M), { ...u, label: w, id: M };
  }), d = e.cards.map((u) => {
    const w = v(u.label, 80, "A card"), M = S(w, o, "card");
    return { ...u, label: w, id: M };
  }), i = {}, c = [{ id: s, label: n, laneId: "tree", role: "root", order: "a" }], p = [], g = W(r.length + d.length);
  let h = 0;
  for (const u of r) {
    const w = u.under ? l(u.under) : s;
    u.place ? (i[u.id] = w, p.push(u.id), c.push({ id: u.id, label: u.label, laneId: "tray", role: "kind", order: g[h++] })) : c.push({ id: u.id, label: u.label, laneId: "tree", role: "group", parentId: w, order: W(r.length)[r.indexOf(u)] });
  }
  for (const u of d)
    i[u.id] = l(u.under), p.push(u.id), c.push({ id: u.id, label: u.label, laneId: "tray", role: "item", order: g[h++] });
  const y = e.prompt ? v(e.prompt, 300, "A prompt") : "Put each card under the kind it belongs to.", O = [
    x(1, { kind: "nests", role: "group", under: ["root"] }, "refuse"),
    x(2, { kind: "nests", role: "kind", under: ["root", "group"] }, "refuse"),
    x(3, { kind: "nests", role: "item", under: ["root", "group", "kind"] }, "refuse"),
    x(4, { kind: "depth", max: 4 }, "refuse"),
    x(5, { kind: "emptyDrop", drop: "unsorted" }, "refuse")
  ];
  e.graded && O.push(x(6, { kind: "answer", questions: [{ qid: "tree", type: "tree", keyRef: "tree" }] }));
  const f = {
    version: 1,
    kind: "nest",
    title: t,
    nest: { layout: "tree" },
    callout: { kicker: "Sort into a tree", text: y },
    lanes: [{ id: "tree", label: t.slice(0, 80) }, { id: "tray", label: "To place" }],
    cards: c,
    quiz: { mode: e.graded ? "graded" : "practice", tray: "tray", questions: [{ qid: "tree", prompt: y, lanes: ["tree"], cards: p }] },
    behaviour: { version: 1, rev: 0, rules: O }
  };
  return e.graded ? { board: f, key: { tree: { parent: i } } } : { board: f };
}
function Fe(e) {
  return { t: "placements", placements: (e.quiz ?? k("This pipeline is not a knowledge check.")).questions.flatMap((n) => n.cards).map((n) => {
    const a = e.cards.find((l) => l.id === n);
    return { cardId: n, laneId: a.laneId, index: e.cards.filter((l) => l.laneId === a.laneId).indexOf(a) };
  }) };
}
function Ie(e) {
  const t = _(e), o = (r) => e.lanes.find((d) => d.id === r), n = new Set(t.flatMap((r) => o(r).station.next)), a = t.find((r) => !n.has(r)) ?? t[0], l = [];
  let s = a;
  for (; s && !l.includes(s); )
    l.push(s), s = o(s).station.next.find((r) => t.includes(r));
  return s && s === a && l.length > 1 && l.push(a), l;
}
function je(e, t, o) {
  if (!o) return { ripple: t, travel: [], burst: null, shake: [] };
  const n = _(e), a = (d) => e.cards.find((i) => i.laneId === d && o[i.id] !== void 0), l = Object.entries(o).filter(([, d]) => !d).map(([d]) => d), r = n.every((d) => a(d)) && !l.length && n.every((d) => o[a(d).id] === !0);
  return { ripple: t, travel: r ? Ie(e).map((d) => a(d).id) : [], burst: r ? "medium" : null, shake: l };
}
function Ge(e) {
  const t = e.quiz ?? k("This pipeline is not a knowledge check."), o = _(e);
  return t.questions.flatMap((n) => n.cards).map((n) => {
    const a = e.cards.find((l) => l.id === n);
    return {
      cardId: n,
      label: a.label,
      at: o.includes(a.laneId) ? a.laneId : null,
      choices: [...o, t.tray].map((l) => ({
        laneId: l,
        label: e.lanes.find((s) => s.id === l).label,
        edit: { kind: "move_card", card: { id: n }, lane: { id: l } },
        taken: l !== t.tray && e.cards.some((s) => s.laneId === l && s.id !== n)
      }))
    };
  });
}
function Ae(e) {
  const t = v(e?.title, 120, "A pipeline’s title");
  (!Array.isArray(e.stations) || e.stations.length < 2 || e.stations.length > 6) && k("A pipeline has 2 to 6 stations."), (!Array.isArray(e.pieces) || e.pieces.length !== e.stations.length) && k("A pipeline has one piece for each station.");
  const o = e.decoys ?? [];
  (!Array.isArray(o) || e.pieces.length + o.length > 10) && k("A pipeline has up to 10 pieces, decoys included.");
  const n = /* @__PURE__ */ new Set(["pieces"]), a = e.stations.map((f) => ({ label: v(f?.label, 80, "A station"), caption: f?.caption === void 0 ? void 0 : v(f.caption, 160, "A caption") })), l = a.map((f) => S(f.label, n, "slot")), s = a.map((f, u) => ({
    id: l[u],
    label: f.label,
    station: { column: u, row: 0, next: u < a.length - 1 ? [l[u + 1]] : e.loop ? [l[0]] : [], outcome: "Step " + (u + 1) + " of " + a.length + "." }
  })), r = e.pieces.map((f) => ({ id: S(v(f, 80, "A piece"), n, "piece"), label: v(f, 80, "A piece") })), d = o.map((f) => ({ id: S(v(f, 80, "A decoy"), n, "piece"), label: v(f, 80, "A decoy") })), i = [...r, ...d], c = i.length > 2 ? i.length % 2 === 0 ? i.length / 2 + 1 : 2 : 1, p = i.map((f, u) => i[(u * c + 1) % i.length]).filter((f, u, w) => w.indexOf(f) === u);
  for (const f of i) p.includes(f) || p.push(f);
  const g = e.prompt ? v(e.prompt, 300, "A prompt") : "Put each piece in its place in the flow.", h = [x(1, { kind: "capacity", where: "*slots", max: 1 }, "refuse")];
  e.graded !== !1 && h.push(x(2, { kind: "answer", questions: [{ qid: "flow", type: "slot", keyRef: "flow" }] }));
  const y = {
    version: 1,
    title: t,
    callout: { kicker: "Assemble the flow", text: g },
    lanes: [...s, { id: "pieces", label: "Pieces", station: { column: 0, row: 1, next: [], outcome: "The pieces to place." } }],
    cards: p.map((f) => ({ id: f.id, label: f.label, laneId: "pieces" })),
    quiz: { mode: e.graded === !1 ? "practice" : "graded", tray: "pieces", questions: [{ qid: "flow", prompt: g, lanes: l, cards: p.map((f) => f.id) }] },
    behaviour: { version: 1, rev: 0, rules: h }
  }, O = Object.fromEntries(a.flatMap((f, u) => f.caption ? [[l[u], f.caption]] : []));
  return { board: y, key: { flow: { slot: Object.fromEntries(l.map((f, u) => [f, r[u].id])), ...Object.keys(O).length && { captions: O } } } };
}
function Ke(e, t) {
  return e === "rank" ? { t: "order", order: [...t.order ?? []] } : e === "tree" ? { t: "parents", parent: { ...t.parent ?? {} } } : { t: "slots", slot: { ...t.slot ?? {} }, ...t.captions && { captions: { ...t.captions } } };
}
const He = Object.freeze({
  rank: { catalog: "rank", fields: { title: "string", items: "string[2..12]", top: "integer?", graded: "boolean?", prompt: "string?" } },
  tree: { catalog: "tree", fields: { title: "string", root: "string", parents: "{label, under?, place?}[1..8]", cards: "{label, under}[2..12]", graded: "boolean?", prompt: "string?" } },
  pipeline: { catalog: "pipeline", fields: { title: "string", stations: "{label, caption?}[2..6]", pieces: "string[] (one per station, in order)", decoys: "string[]?", loop: "boolean?", graded: "boolean?", prompt: "string?" } }
});
function Je(e, t) {
  return e === "rank" ? we(t) : e === "tree" ? xe(t) : e === "pipeline" ? Ae(t) : k("add_component makes a rank, a tree or a pipeline here.");
}
const Ye = { "launch-plan": ae, "go-live": te, "hiring-plan": ne, pipeline: ce, budget: ye };
export {
  Ut as GRID_MAX_STAMPS,
  ea as GRID_MAX_TILES,
  na as GRID_TRAY,
  ta as MIN_CELL,
  aa as PX_PER_INCH,
  b as amountLimits,
  $ as amountOf,
  X as amountRules,
  Ve as bandOf,
  Me as behaviourEditsBetween,
  oa as bingoSample,
  Re as bordaOrder,
  Ze as brokenWaits,
  ge as budgetCaption,
  A as budgetCommitted,
  Ne as budgetLimits,
  z as budgetOver,
  V as budgetRefusal,
  be as budgetRules,
  B as budgetShiftLimits,
  me as budgetShiftRefusal,
  Z as budgetTotalBounds,
  he as budgetTotalFixed,
  Je as buildLearnComponent,
  oe as byOrder,
  Ue as cascadeStops,
  la as cellAt,
  ia as cellBox,
  ra as cellSize,
  sa as cellSizeProblem,
  ca as checkGrid,
  It as checkNest,
  At as checkNestMove,
  en as checkTime,
  nn as clockOf,
  H as currencyOf,
  tn as dateName,
  an as dayFromWords,
  on as dayMap,
  ln as dayWords,
  rn as days,
  da as defaultSpan,
  sn as downstreamTasks,
  cn as dragTaskEdge,
  dn as earliestLaunch,
  un as edgeValues,
  St as extend,
  fn as extendWorkshopEdits,
  ua as fits,
  fa as flashcardSample,
  pa as freeCells,
  te as goLiveSample,
  ma as gridCaption,
  ha as gridCardText,
  ga as gridFamily,
  ya as gridFromNote,
  ba as gridNeeds,
  va as gridNoteText,
  ka as gridOverridable,
  wa as gridPages,
  xa as gridPrintProblems,
  Ia as gridRuleSentence,
  Aa as gridRules,
  Sa as gridSamples,
  $a as gridSheet,
  Oa as gridTileTypes,
  pn as hireLagFor,
  mn as hireStarts,
  hn as hiringPlanRules,
  ne as hiringPlanSample,
  gn as holdOthers,
  Ta as inBounds,
  ja as isOrderKey,
  Kt as isOrgChart,
  yn as isoAt,
  bn as isoTime,
  vn as landPlanNote,
  kn as launchDayOn,
  wn as launchFinish,
  xn as launchHard,
  In as launchIndex,
  An as launchLinkRefusal,
  Sn as launchOverrun,
  $n as launchPlanCaption,
  On as launchPlanLimits,
  Tn as launchPlanRefusal,
  qn as launchPlanRules,
  ae as launchPlanSample,
  Nn as launchTaskText,
  Mn as launchTooEarly,
  He as learnComponentKinds,
  Pn as legalRuns,
  Cn as lineWord,
  m as money,
  T as moneyExact,
  Ln as monthNames,
  Rn as moveLaunch,
  _n as movePlanStart,
  $t as nestAlias,
  Ot as nestAreas,
  Ht as nestAxes,
  Tt as nestCardText,
  qt as nestDepth,
  Nt as nestDrags,
  Mt as nestEmptyDrop,
  Pt as nestFamily,
  P as nestKids,
  Ct as nestLegal,
  Lt as nestMeasure,
  Rt as nestMeasureWords,
  _t as nestPlace,
  Jt as nestQuadrants,
  zt as nestRoots,
  Bt as nestRules,
  Yt as nestScores,
  Et as nestSentence,
  E as nestSubtree,
  j as nextCardId,
  zn as nextMonday,
  G as noteNumbers,
  qa as occupancy,
  Bn as offsetOf,
  Ga as orderBetween,
  W as orderKeys,
  K as ownField,
  Na as pageName,
  Ma as pageSize,
  En as pastTheLine,
  Ae as pipelineBoard,
  re as pipelineCaption,
  je as pipelineDelight,
  Te as pipelineForecast,
  se as pipelineLimits,
  Ge as pipelineOutline,
  Q as pipelineRefusal,
  Fe as pipelineResponse,
  de as pipelineRules,
  Ie as pipelineRun,
  qe as pipelineStageOver,
  fe as planBudgetMove,
  Wn as planDrags,
  Dn as planEdit,
  Fn as planFixed,
  jn as planLaunchPlanMove,
  Gn as planPastRule,
  ie as planPipelineMove,
  Kn as planProblem,
  Hn as planProblems,
  Ye as planSamples,
  Jn as planStartBy,
  Yn as planWeeksProblem,
  Qn as planWords,
  Xn as presetRules,
  Pa as printSize,
  Qt as quadrantOf,
  we as rankBoard,
  ke as rankCompare,
  _e as rankDelight,
  ze as rankOutline,
  Ce as rankResponse,
  Le as rankTally,
  Vn as readClock,
  Zn as readNoteNumbers,
  Ca as readingOrder,
  La as reflow,
  Wt as registerNestPlus,
  ee as renamedNumbers,
  Pe as restoreWorkshop,
  Dt as roleOf,
  Un as runwayCap,
  et as runwayHeader,
  nt as runwayMonths,
  tt as runwayWords,
  ye as sampleBudget,
  at as sampleLaunchPlan,
  ce as samplePipeline,
  ot as scheduleLaunch,
  Xt as scoreBoard,
  Vt as scoresIn,
  pe as shiftBudget,
  lt as shortDate,
  it as snapStep,
  Ra as spanOf,
  rt as startHandle,
  st as startHandleCard,
  Ft as tidyKeys,
  _a as tileName,
  za as tileTypeOf,
  Ba as tileWords,
  ct as timeFamily,
  dt as timeProblems,
  ut as timeRuleKindIds,
  ft as timeSentence,
  xe as treeBoard,
  Ee as treeDelight,
  De as treeKeptSubtree,
  We as treeOutline,
  Be as treeResponse,
  Ke as truthFromKey,
  pt as tryTask,
  Ea as usedCells,
  ue as validateBudget,
  Wa as validateGrid,
  mt as validateHiringPlan,
  ht as validateLaunchPlan,
  jt as validateNest,
  le as validatePipeline,
  gt as waitsRefusal,
  yt as weekdayAt,
  bt as weekendAt,
  U as withBudgetTotal,
  vt as withLink,
  kt as withPlanStart,
  wt as withTaskValue,
  Da as worksheetSample
};
