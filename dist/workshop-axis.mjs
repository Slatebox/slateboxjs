import { registerWorkshopRules as K, said as m, axisAnswerCards as j, readAnswerQuestions as F, revealRuleSentence as Z, tallyRuleSentence as H, b as X, readRevealBody as Q, workshopEditKinds as P, workshopRuleSchema as _, validateWorkshop as U } from "./workshop-model.mjs";
import { axisValueText as v, axisValueAt as E, axisSnapValue as D, axisDistance as N, readTallyBody as ee, axisFraction as ae } from "./workshop-learn.mjs";
const ke = ["axisSnap", "axisRows", "axisSpacing", "rangeWidth", "locked", "answer", "tally", "reveal"], f = Object.freeze({ chips: 12, rows: 6, anchors: 6, label: 40, cards: 16 }), B = ["year", "month", "day", "number", "percent"], ne = ["percent", "count", "money", "plain"], c = (e) => {
  throw new Error(e);
}, x = (e, a) => typeof e == "number" && Number.isFinite(e) ? e : c(a), w = (e, a, n) => ((typeof e != "string" || !e.trim() || e.trim().length > a || /[<>\u0000-\u001f\u007f]/.test(e)) && c(n + " has 1 to " + a + " characters of plain text."), e.replace(/\s+/g, " ").trim());
function L(e) {
  return { line: e.lanes[0]?.id, tray: e.lanes[1]?.id };
}
const q = (e) => (e.behaviour?.rules ?? []).filter((a) => a.on), M = (e, a) => q(e).find((n) => n.kind === a);
function se(e) {
  const a = M(e, "axisSnap");
  if (a) return a.step;
  const n = e.axis;
  return n.scale === "log" ? 0.1 : n.unit === "year" || n.unit === "month" || n.unit === "day" ? 1 : n.tick / 10;
}
function k(e) {
  return new Set(q(e).filter((a) => a.kind === "locked").flatMap((a) => a.cards));
}
const h = (e, a) => v(e.axis, a);
function I(e, a) {
  return D(e.axis, a, se(e));
}
function G(e) {
  (!e || typeof e != "object" || Array.isArray(e)) && c("An axis board says what its line is: a scale, two ends, a unit and a tick.");
  const a = e, n = Object.keys(a).find((r) => !["scale", "min", "max", "unit", "tick", "mode", "range", "format", "currency", "labels", "rows", "anchors"].includes(r));
  n && c("An axis does not take " + n + "."), a.scale !== "linear" && a.scale !== "log" && c("An axis is linear or log.");
  const s = a.scale, t = x(a.min, "An axis starts at a number."), o = x(a.max, "An axis ends at a number.");
  t < o || c("An axis ends after it starts."), s === "log" && t <= 0 && c("A log axis starts above 0."), s === "log" && o / t > 1e15 && c("A log axis spans at most 15 powers of ten."), B.includes(a.unit) || c("An axis counts years, months, days, numbers or percent.");
  const i = x(a.tick, "An axis has a tick: the space between its marks.");
  i <= 0 && c("An axis’s tick is more than 0."), s === "linear" && (o - t) / i > 60 && c("An axis has at most 60 ticks: make the tick wider."), a.mode !== "place" && a.mode !== "estimate" && a.mode !== "spectrum" && c("An axis board places chips (a timeline), takes an estimate, or asks where you stand (a spectrum).");
  const l = { scale: s, min: t, max: o, unit: a.unit, tick: i, mode: a.mode };
  if (a.range !== void 0 && ((a.range !== !0 || l.mode !== "estimate") && c("Only an estimate takes a range: range is true or left out."), l.range = !0), a.format !== void 0 && (ne.includes(a.format) || c("An axis writes values as percent, count, money or plain."), l.format = a.format), a.currency !== void 0 && (a.currency !== "$" && a.currency !== "€" && a.currency !== "£" && c("A money axis’s sign is $, € or £."), l.currency = a.currency), a.labels !== void 0) {
    (!Array.isArray(a.labels) || a.labels.length !== 2) && c("An axis’s labels are the words at its two ends.");
    const r = a.labels;
    l.labels = [w(r[0], f.label, "An end’s words"), w(r[1], f.label, "An end’s words")];
  }
  return a.rows !== void 0 && ((!Array.isArray(a.rows) || a.rows.length < 2 || a.rows.length > f.rows) && c("An axis has 2 to " + f.rows + " rows, or none."), l.mode !== "place" && c("Only a timeline has rows."), l.rows = a.rows.map((r) => {
    const d = r ?? {};
    return (typeof d.id != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(d.id)) && c("A row’s id is a short slug."), { id: d.id, label: w(d.label, f.label, "A row’s name") };
  }), new Set(l.rows.map((r) => r.id)).size !== l.rows.length && c("Each row has its own id.")), a.anchors !== void 0 && ((!Array.isArray(a.anchors) || a.anchors.length > f.anchors) && c("An axis has up to " + f.anchors + " anchors."), l.anchors = a.anchors.map((r) => {
    const d = r ?? {}, u = x(d.at, "An anchor sits at a number.");
    return (u < t || u > o) && c("An anchor sits on the axis, from " + v(l, t) + " to " + v(l, o) + "."), { label: w(d.label, 60, "An anchor’s words"), at: u };
  })), l;
}
function ie(e) {
  const a = e.axis;
  if (!a) return "An axis board says what its line is.";
  if (e.lanes.length !== 2) return "An axis board has two areas: the line and a tray for chips not placed yet.";
  const { line: n, tray: s } = L(e), t = k(e), o = e.cards.filter((r) => !t.has(r.id));
  if (a.mode === "place" && (o.length < 1 || o.length > f.chips)) return "A timeline places 1 to " + f.chips + " chips.";
  if (a.mode !== "place" && o.length !== 1) return (a.mode === "estimate" ? "An estimate" : "A spectrum") + " has one marker to place.";
  for (const r of e.cards) {
    if (r.laneId === s) {
      if (r.at !== void 0 || r.range) return m(r.label) + " waits in the tray, so it has no place on the line yet.";
      if (t.has(r.id)) return m(r.label) + " is an anchor: it sits on the line.";
      continue;
    }
    if (r.laneId !== n) return m(r.label) + " is not on this board.";
    if (r.at === void 0) return m(r.label) + " is on the line, so it needs a value.";
    if (r.at < a.min || r.at > a.max) return m(r.label) + " is off the axis: it runs from " + v(a, a.min) + " to " + v(a, a.max) + ".";
    if (r.range) {
      if (!a.range) return m(r.label) + " has a range, and this board takes single values.";
      const [d, u] = r.range;
      if (d > u || d < a.min || u > a.max || r.at !== d) return m(r.label) + "’s range runs low to high, on the axis.";
    } else if (a.range && !t.has(r.id)) return m(r.label) + " needs a low and a high end.";
    if (a.rows) {
      if (!r.row || !a.rows.some((d) => d.id === r.row)) return m(r.label) + " sits on one of the timeline’s rows.";
    } else if (r.row !== void 0) return "This timeline has no rows.";
  }
  if (M(e, "axisRows") && !a.rows) return "Rows need a timeline with rows.";
  if (M(e, "rangeWidth") && !a.range) return "A range width needs an estimate that takes a range.";
  const l = M(e, "answer");
  if (l) {
    if (a.mode === "spectrum") return "A spectrum asks where you stand: it has no right answer to grade.";
    const r = l.questions.find((d) => d.type !== (a.mode === "place" ? "place" : "estimate"));
    if (r)
      return r.type === "place" ? "A timeline question is answered on a timeline: a board of kind axis that places chips." : "An estimate is answered on an estimate board: a board of kind axis that takes a number.";
    try {
      F(l.questions, e);
    } catch (d) {
      return d.message;
    }
  }
  return null;
}
const J = { axisSnap: "step", axisRows: "cards", axisSpacing: "min", rangeWidth: "min max", locked: "cards", answer: "questions", tally: "show as", reveal: "after notes truth" };
function te(e, a, n) {
  const s = J[e.kind];
  s === void 0 && c("This board does not know the rule " + String(e.kind) + ".");
  const t = Object.keys(e).find((i) => !["id", "on", "severity", "set", "kind", ...s.split(" ")].includes(i));
  t && c("A " + e.kind + " rule does not take " + t + ".");
  const o = (i) => {
    a.severity !== "warn" && c(i);
  };
  switch (e.kind) {
    case "axisSnap": {
      const i = x(e.step, "Say the step values snap to.");
      return i <= 0 && c("Values snap to a step of more than 0."), { ...a, kind: "axisSnap", step: i };
    }
    case "axisRows":
      return e.cards !== "any" && e.cards !== "own" && c("A chip sits on any row, or on its own."), { ...a, kind: "axisRows", cards: e.cards };
    case "axisSpacing": {
      const i = x(e.min, "Say how close two chips may sit.");
      return i <= 0 && c("Two chips may sit at least a little apart: more than 0."), o("Spacing never refuses a chip: chips that sit close fan out, and the board says so."), { ...a, kind: "axisSpacing", min: i };
    }
    case "rangeWidth": {
      const i = { ...a, kind: "rangeWidth" };
      return e.min !== void 0 && (i.min = x(e.min, "A range’s narrowest is a number.")), e.max !== void 0 && (i.max = x(e.max, "A range’s widest is a number.")), i.min === void 0 && i.max === void 0 && c("Say how narrow or how wide a range may be."), (i.min < 0 || i.max <= 0 || i.min !== void 0 && i.max !== void 0 && i.min > i.max) && c("A range’s narrowest is at most its widest, and neither is below 0."), i;
    }
    case "locked": {
      (!Array.isArray(e.cards) || e.cards.length < 1 || e.cards.length > f.anchors) && c("Lock 1 to " + f.anchors + " chips.");
      const i = e.cards.map((l) => typeof l == "string" && n.cards.some((r) => r.id === l) ? l : c("A lock names chips on the board."));
      return { ...a, kind: "locked", cards: i };
    }
    case "answer": {
      o("A knowledge check never refuses a move: its answer rule only warns, and only while practicing.");
      const i = Array.isArray(e.questions) ? e.questions[0]?.type : void 0;
      i !== "place" && i !== "estimate" && c("An axis board grades a timeline question (place) or an estimate.");
      const l = F(e.questions, { quiz: void 0, kind: n.kind, cards: n.cards, axis: { mode: i === "estimate" ? "estimate" : "place" } });
      return { ...a, kind: "answer", questions: l };
    }
    case "tally":
      return o("A tally never refuses a move: it only counts."), { ...a, kind: "tally", ...ee(e, "axis") };
    case "reveal":
      return o("A reveal never refuses a move: it only shows notes once you answer."), { ...a, kind: "reveal", ...Q(e) };
  }
  return c("This board does not know the rule " + String(e.kind) + ".");
}
function T(e, a) {
  const n = e, s = e.severity === "warn" && ["axisSnap", "axisRows", "rangeWidth", "locked"].includes(e.kind) ? " (a warning only)" : "", t = a.axis, o = (i) => t ? t.scale === "log" ? i >= 1 ? "×" + Number((10 ** i).toPrecision(3)) : "×" + Number((10 ** i).toPrecision(2)) : t.unit === "year" ? i + (i === 1 ? " year" : " years") : t.unit === "month" ? i + (i === 1 ? " month" : " months") : t.unit === "day" ? i + (i === 1 ? " day" : " days") : t.unit === "percent" || t.format === "percent" ? i + " points" : String(Number(i.toPrecision(4))) : String(i);
  switch (e.kind) {
    case "axisSnap":
      return (t?.scale === "log" ? "Values snap to " + (n.step >= 1 ? "one figure" : n.step >= 0.1 ? "two figures" : "three figures") : n.step === 1 && t && ["year", "month", "day"].includes(t.unit) ? "Values snap to every " + t.unit : "Values snap to every " + o(n.step)) + s + ".";
    case "axisRows":
      return (n.cards === "own" ? "Each chip sits on its own row" : "A chip may sit on any row") + s + ".";
    case "axisSpacing":
      return "Chips closer than " + o(n.min) + " fan out, so none hides another.";
    case "rangeWidth":
      return (n.min !== void 0 && n.max !== void 0 ? "A range is " + o(n.min) + " to " + o(n.max) + " wide" : n.max !== void 0 ? "A range is at most " + o(n.max) + " wide" : "A range is at least " + o(n.min) + " wide") + s + ".";
    case "locked": {
      const i = n.cards.map((l) => m(a.cards.find((r) => r.id === l)?.label ?? l));
      return (i.length === 1 ? i[0] + " is an anchor: it stays put" : i.join(", ") + " are anchors: they stay put") + s + ".";
    }
    case "answer":
      return X(n);
    case "tally":
      return H(n);
    case "reveal":
      return Z(n);
  }
  return e.kind;
}
function re(e, a) {
  const n = /* @__PURE__ */ new Set();
  for (const s of e.rules) {
    if (n.has(s.kind)) return "A board has one " + s.kind + " rule. Change that one instead.";
    n.add(s.kind);
  }
  return null;
}
const oe = (e, a) => a.cards.filter((n) => {
  const s = e.cards.find((t) => t.id === n.id);
  return !s || s.at !== n.at || s.row !== n.row || s.laneId !== n.laneId || JSON.stringify(s.range) !== JSON.stringify(n.range);
});
function le(e, a) {
  const n = q(e), s = [], t = oe(e, a), o = (i, l, r) => i.severity === "warn" ? (s.push(r), null) : { refused: { sentence: r, ruleId: i.id, set: i.set, cardId: l.id, laneId: l.laneId } };
  for (const i of t)
    for (const l of n) {
      const r = l;
      let d = null;
      if (l.kind === "locked" && r.cards.includes(i.id) && e.cards.some((u) => u.id === i.id)) d = T(l, e);
      else if (l.kind === "axisRows" && r.cards === "own" && i.row && a.cards.some((u) => u.id !== i.id && u.row === i.row && u.at !== void 0))
        d = "Each chip sits on its own row. " + m(a.axis?.rows?.find((u) => u.id === i.row)?.label ?? i.row) + " already has one.";
      else if (l.kind === "axisSnap" && i.at !== void 0 && e.axis)
        (i.range ? i.range : [i.at]).some((p) => Math.abs(D(e.axis, p, r.step) - p) > 1e-9) && (d = T(l, e));
      else if (l.kind === "rangeWidth" && i.range && e.axis) {
        const u = N(e.axis, i.range[0], i.range[1]);
        (r.min !== void 0 && u < r.min - 1e-9 || r.max !== void 0 && u > r.max + 1e-9) && (d = T(l, e));
      } else if (l.kind === "axisSpacing" && i.at !== void 0 && e.axis) {
        const u = a.cards.find((p) => p.id !== i.id && p.at !== void 0 && (p.row ?? "") === (i.row ?? "") && N(e.axis, p.at, i.at) < r.min);
        u && s.push(m(i.label) + " sits close to " + m(u.label) + ": they fan out so both show.");
        continue;
      }
      if (d) {
        const u = o(l, i, d);
        if (u) return u;
      }
    }
  return { ok: !0, warnings: s };
}
const ce = {
  keys: J,
  read: (e, a, n) => te(e, a, n),
  sentence: T,
  contradiction: re,
  check: le,
  builtIn: (e) => [(e.axis?.mode === "place" ? "Drag a chip onto the line to place it" : "Drag the marker along the line") + "; " + (e.lanes[1]?.label ?? "the tray") + " holds what is not placed yet."]
};
function S(e, a, n, s) {
  const { line: t, tray: o } = L(e);
  return {
    ...e,
    cards: e.cards.map((i) => {
      if (i.id !== a) return i;
      const { at: l, row: r, range: d, ...u } = i;
      if (n === null) return { ...u, laneId: o };
      const p = I(e, n), A = { ...u, laneId: t, at: p };
      if (e.axis?.rows && (A.row = s ?? i.row ?? e.axis.rows[0].id), e.axis?.range) {
        const O = i.range, $ = O ? N(e.axis, O[0], O[1]) : (e.axis.scale === "log" ? Math.log10(e.axis.max / e.axis.min) : e.axis.max - e.axis.min) / 10;
        A.range = de(e, p, $), A.at = A.range[0];
      }
      return A;
    })
  };
}
function de(e, a, n) {
  const s = e.axis;
  let t = a, o = s.scale === "log" ? a * 10 ** n : a + n;
  return o > s.max && (o = s.max, t = s.scale === "log" ? o / 10 ** n : o - n), t = Math.max(s.min, t), [I(e, t), I(e, o)];
}
function ue(e, a, n, s) {
  const { line: t } = L(e), [o, i] = [I(e, Math.min(n, s)), I(e, Math.max(n, s))];
  return { ...e, cards: e.cards.map((l) => l.id === a ? { ...l, laneId: t, at: o, range: [o, i] } : l) };
}
function ve(e) {
  const a = new Set(j(e)), n = e.cards.filter((s) => a.has(s.id) && s.at !== void 0);
  return e.axis?.range ? { t: "ranges", at: Object.fromEntries(n.map((s) => [s.id, s.range ?? [s.at, s.at]])) } : { t: "values", at: Object.fromEntries(n.map((s) => [s.id, s.at])) };
}
function be(e) {
  const a = j(e);
  return a.length > 0 && a.every((n) => e.cards.find((s) => s.id === n)?.at !== void 0);
}
function W(e, a, n) {
  const s = e.axis;
  if (a.kind === "place_card") {
    const t = n.card(a.card);
    if (k(e).has(t.id) && n.refuse(m(t.label) + " is an anchor: it stays put.", { cardId: t.id }), a.tray) {
      a.at !== void 0 && n.refuse("A chip goes to a value or back to the tray, not both.", { code: "invalid_edit" });
      const r = n.settle(S(e, t.id, null), e.lanes[1].id, t.id);
      return n.done(r, m(t.label) + " is back in " + e.lanes[1].label + ".", { cardId: t.id, laneId: e.lanes[1].id });
    }
    a.at === void 0 && n.refuse("Say where on the line: a value from " + h(e, s.min) + " to " + h(e, s.max) + ".", { code: "invalid_edit" }), (a.at < s.min || a.at > s.max || s.scale === "log" && a.at <= 0) && n.refuse("The line runs from " + h(e, s.min) + " to " + h(e, s.max) + ".", { cardId: t.id, limits: { field: "at", min: s.min, max: s.max, reasons: {} } });
    let o;
    if (a.row !== void 0) {
      s.rows || n.refuse("This timeline has no rows.", { code: "not_on_this_board" });
      const r = typeof a.row == "object" ? a.row.id : String(a.row).trim().toLowerCase();
      o = s.rows.find((d) => d.id === r || d.label.toLowerCase() === r)?.id ?? n.refuse("There is no row " + m(String(typeof a.row == "object" ? a.row.id : a.row)) + " on this timeline.", { code: "unknown_reference" });
    }
    const i = n.settle(S(e, t.id, a.at, o), e.lanes[0].id, t.id), l = i.cards.find((r) => r.id === t.id);
    return n.done(i, m(t.label) + " is at " + h(i, l.at) + (l.row && s.rows ? " on " + m(s.rows.find((r) => r.id === l.row).label) : "") + ".", { cardId: t.id, laneId: e.lanes[0].id });
  }
  if (a.kind === "set_value") {
    const t = j(e), o = a.card !== void 0 ? n.card(a.card) : t.length === 1 ? e.cards.find((r) => r.id === t[0]) : n.refuse("Say which chip.", { code: "invalid_edit" });
    k(e).has(o.id) && n.refuse(m(o.label) + " is an anchor: it stays put.", { cardId: o.id });
    const i = (r) => r >= s.min && r <= s.max && (s.scale !== "log" || r > 0);
    if (s.range) {
      (a.low === void 0 || a.high === void 0 || a.value !== void 0) && n.refuse("This estimate takes a range: give low and high.", { code: "invalid_edit" }), (!i(a.low) || !i(a.high)) && n.refuse("The line runs from " + h(e, s.min) + " to " + h(e, s.max) + ".", { cardId: o.id });
      const r = n.settle(ue(e, o.id, a.low, a.high), e.lanes[0].id, o.id), d = r.cards.find((u) => u.id === o.id).range;
      return n.done(r, m(o.label) + " runs from " + h(r, d[0]) + " to " + h(r, d[1]) + ".", { cardId: o.id });
    }
    (a.value === void 0 || a.low !== void 0 || a.high !== void 0) && n.refuse("Give one value.", { code: "invalid_edit" }), i(a.value) || n.refuse("The line runs from " + h(e, s.min) + " to " + h(e, s.max) + ".", { cardId: o.id });
    const l = n.settle(S(e, o.id, a.value), e.lanes[0].id, o.id);
    return n.done(l, m(o.label) + " is at " + h(l, l.cards.find((r) => r.id === o.id).at) + ".", { cardId: o.id });
  }
  if (a.kind === "set_axis") {
    const t = { ...s };
    for (const r of ["min", "max", "tick"]) a[r] !== void 0 && (t[r] = a[r]);
    a.unit !== void 0 && (t.unit = a.unit), a.scale !== void 0 && (t.scale = a.scale);
    let o;
    try {
      o = G(t);
    } catch (r) {
      return n.refuse(r.message, { code: "refused" });
    }
    const i = e.cards.filter((r) => r.at !== void 0 && (r.at < o.min || r.at > o.max || r.range && r.range[1] > o.max) && !k(e).has(r.id));
    let l = { ...e, axis: o };
    for (const r of i) l = S(l, r.id, null);
    return l = n.settle(l), n.done(l, "The line runs from " + h(l, o.min) + " to " + h(l, o.max) + (i.length ? "; " + i.length + (i.length === 1 ? " chip went" : " chips went") + " back to " + e.lanes[1].label : "") + ".");
  }
  if (a.kind === "add_card") {
    const t = (a.label ?? "").replace(/\s+/g, " ").trim() || "New " + Y(e);
    let o = 1;
    for (; e.cards.some((r) => r.id === "chip-" + o); ) o++;
    const i = { id: "chip-" + o, label: t.slice(0, 80), laneId: e.lanes[1].id }, l = n.settle({ ...e, cards: [...e.cards, i] }, e.lanes[1].id, i.id);
    return n.done(l, "Added " + m(i.label) + " to " + e.lanes[1].label + ".", { cardId: i.id, laneId: e.lanes[1].id });
  }
  if (a.kind === "move_card") {
    const t = n.card(a.card);
    return n.lane(a.lane).id === e.lanes[1].id ? W(e, { kind: "place_card", card: { id: t.id }, tray: !0 }, n) : t.at !== void 0 ? n.done(e, m(t.label) + " is on the line already. Say where: place it at a value.", { cardId: t.id }) : W(e, { kind: "place_card", card: { id: t.id }, at: E(s, 0.5) }, n);
  }
  return null;
}
const Y = (e) => e.axis?.mode === "place" ? "chip" : e.axis?.mode === "spectrum" ? "answer" : "guess";
function me(e, a) {
  const n = JSON.stringify;
  return n(e.behaviour?.rules) !== n(a.behaviour?.rules) && n(e.cards.map((s) => [s.id, s.at, s.row, s.range])) !== n(a.cards.map((s) => [s.id, s.at, s.row, s.range])) ? "Change the rules on their own, then move chips." : null;
}
const he = {
  kind: "axis",
  cards: [f.cards, "An axis board holds up to " + f.cards + " chips."],
  rulebook: ce,
  fixed: me,
  drags: (e) => JSON.stringify([e.axis, [...k(e)]]),
  readCard(e, a, n) {
    e.at !== void 0 && (a.at = x(e.at, "A chip’s place on the line is a number.")), e.row !== void 0 && (a.row = n.id(e.row)), e.range !== void 0 && ((!Array.isArray(e.range) || e.range.length !== 2) && c("A range is a low and a high end."), a.range = [x(e.range[0], "A range’s low end is a number."), x(e.range[1], "A range’s high end is a number.")]);
  },
  readBoard(e, a) {
    a.axis = G(e.axis);
  },
  validate: ie,
  planMove(e, a, n) {
    const s = e.cards.find((t) => t.id === a);
    return !s || !e.lanes.some((t) => t.id === n) || k(e).has(a) ? s && s.laneId === n ? e : null : s.laneId === n ? e : S(e, a, n === e.lanes[1].id ? null : E(e.axis, 0.5));
  },
  refusal(e, a) {
    const n = e.cards.find((s) => s.id === a);
    return n && k(e).has(a) ? m(n.label) + " is an anchor: it stays put." : null;
  },
  caption(e, a) {
    const n = e.cards.filter((s) => s.laneId === a).length;
    return a === e.lanes[1].id ? n ? n + " to place" : "All placed" : n + " placed";
  },
  cardText: (e, a) => a.range ? a.label + `
` + h(e, a.range[0]) + " to " + h(e, a.range[1]) : a.at !== void 0 ? a.label + `
` + h(e, a.at) : a.label,
  noteText: (e, a) => a.label,
  fromNote: (e, a, n) => ({ label: (a.replace(/\s+/g, " ").trim() || n).slice(0, 80) }),
  newCard: Y,
  renamed: (e, a, n) => ({ label: n.replace(/\s+/g, " ").trim(), edits: [] }),
  edit: W
};
K(he);
const b = ["axis"], V = (e, a = !1) => ({ type: "ref", of: "card", about: e, ...a && { optional: !0 } }), y = (e) => ({ type: "number", optional: !0, about: e });
function fe(e) {
  const a = (n) => P.find((s) => s.kind === n);
  for (const n of e.kinds) a(n.kind) || P.push(n);
  for (const [n, s] of Object.entries(e.boards)) for (const t of s) {
    const o = a(n);
    o && !o.boards.includes(t) && (o.boards.push(t), delete o.refusals[t]);
  }
  for (const n of e.not) {
    const s = a(n);
    s && s.boards.includes("axis") && (s.boards = s.boards.filter((t) => t !== "axis"), s.refusals.axis = "An axis board keeps its line and its tray.");
  }
  _.kinds.push(...e.rules.kinds.filter((n) => !_.kinds.includes(n)));
  for (const [n, s] of Object.entries(e.rules.keys)) n in _.keys || (_.keys[n] = s);
}
fe({
  kinds: [
    {
      kind: "place_card",
      summary: "Axis board (timeline, estimate, spectrum): place a chip at a value on the line (snapped to its step), on a row of a timeline with rows; or tray: true to take it back to the tray.",
      intent: !0,
      fields: {
        card: V("The chip."),
        at: y("The value: a year, a month (year × 12 + month − 1), a number or a percent, on the line."),
        row: { type: "ref", of: "lane", optional: !0, about: "A timeline with rows: the row, by id or name." },
        tray: { type: "flag", optional: !0, about: "True to take the chip back to the tray." }
      },
      boards: b,
      refusals: {}
    },
    {
      kind: "set_value",
      summary: "Estimate or spectrum: set the marker’s value, or a range estimate’s low and high ends.",
      intent: !0,
      fields: {
        card: V("The marker. Left out, the board’s one marker.", !0),
        value: y("Its value, on the line."),
        low: y("A range: its low end."),
        high: y("A range: its high end.")
      },
      boards: b,
      refusals: {}
    },
    {
      kind: "set_axis",
      summary: "Axis board: change the line: its ends, unit, tick or scale. Chips that no longer fit go back to the tray.",
      intent: !1,
      fields: {
        min: y("Where the line starts."),
        max: y("Where it ends."),
        tick: y("The space between its marks."),
        unit: { type: "choice", values: [...B], optional: !0, about: "year, month, day, number or percent." },
        scale: { type: "choice", values: ["linear", "log"], optional: !0, about: "linear or log (a log line starts above 0)." }
      },
      boards: b,
      refusals: {}
    }
  ],
  boards: { add_rule: b, set_rule: b, remove_rule: b },
  not: ["set_lane_capacity", "set_card_lanes", "set_presentation_order", "present_lane", "remove_lane"],
  rules: {
    kinds: ["axisSnap", "axisRows", "axisSpacing", "rangeWidth"],
    keys: {
      step: { type: "number", exclusiveMinimum: 0 },
      cards: { anyOf: [{ enum: ["any", "own"] }, { type: "array", items: { type: "string", maxLength: 64 }, minItems: 1, maxItems: 6 }] },
      min: { type: "number", minimum: 0 },
      as: { enum: ["counts", "distribution"] },
      truth: { type: "boolean" }
    }
  }
});
const g = (e, a, n = "warn") => ({ id: "rule-" + e, on: !0, severity: n, set: { by: "Slatebox", at: "2026-12-04T00:00:00.000Z", via: "preset" }, ...a });
function xe() {
  return {
    version: 1,
    kind: "axis",
    title: "Place on a timeline",
    callout: { kicker: "Place it", text: "Drop each moment on its year." },
    axis: { scale: "linear", min: 2008, max: 2018, unit: "year", tick: 1, mode: "place" },
    lanes: [{ id: "line", label: "Timeline" }, { id: "tray", label: "To place" }],
    cards: [
      { id: "deepmind", label: "DeepMind is founded", laneId: "tray" },
      { id: "watson", label: "Watson wins Jeopardy!", laneId: "tray" },
      { id: "alexnet", label: "AlexNet wins ImageNet", laneId: "tray" },
      { id: "gans", label: "GANs are introduced", laneId: "tray" },
      { id: "openai", label: "OpenAI is founded", laneId: "tray" },
      { id: "alphago", label: "AlphaGo beats Lee Sedol", laneId: "tray" }
    ],
    behaviour: { version: 1, rev: 0, rules: [g(1, { kind: "axisSnap", step: 1 }, "refuse"), g(2, { kind: "axisSpacing", min: 1 })] }
  };
}
function pe() {
  return {
    version: 1,
    kind: "axis",
    title: "Estimate",
    callout: { kicker: "Estimate", text: "How many parameters did GPT-3 have?" },
    axis: { scale: "log", min: 1e8, max: 1e13, unit: "number", tick: 1, mode: "estimate", format: "count", anchors: [{ label: "GPT-2: 1.5 billion", at: 15e8 }] },
    lanes: [{ id: "line", label: "Your estimate" }, { id: "tray", label: "Your marker" }],
    cards: [{ id: "guess", label: "My guess", laneId: "tray" }],
    behaviour: { version: 1, rev: 0, rules: [g(1, { kind: "axisSnap", step: 0.1 }, "refuse"), g(2, { kind: "tally", show: "after-answer", as: "distribution" })] }
  };
}
function C() {
  return {
    version: 1,
    kind: "axis",
    title: "Where do you stand?",
    callout: { kicker: "Where do you stand?", text: "Drag your marker to where you stand." },
    axis: { scale: "linear", min: 0, max: 100, unit: "number", tick: 10, mode: "spectrum", labels: ["Not at all", "Completely"] },
    lanes: [{ id: "line", label: "Where you stand" }, { id: "tray", label: "Your marker" }],
    cards: [{ id: "me", label: "Me", laneId: "tray" }],
    behaviour: { version: 1, rev: 0, rules: [g(1, { kind: "axisSnap", step: 5 }, "refuse"), g(2, { kind: "tally", show: "after-answer", as: "distribution" })] }
  };
}
const Ae = { timeline: xe, estimate: pe, spectrum: C }, z = (e, a, n) => {
  const s = e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || n;
  let t = /^[a-z0-9]/.test(s) ? s : n + "-" + s, o = 2;
  for (; a.has(t); ) t = s + "-" + o++;
  return a.add(t), t;
};
function ge(e) {
  if (e.scale === "log") return { tick: 1 };
  const a = e.max - e.min, n = a / 10;
  if (e.unit !== "number" || !Number.isInteger(e.min) || !Number.isInteger(e.max) || a < 1 || Number.isInteger(n)) return { tick: Math.max(n, Number.MIN_VALUE) };
  let s = 1;
  for (let t = 1; t <= Math.min(a, Math.ceil(n * 3)); t++) a % t === 0 && Math.abs(t - n) <= Math.abs(s - n) && (s = t);
  return { tick: s, step: 1 };
}
function Se(e) {
  const a = w(e.title, 120, "A title");
  if (e.kind === "timeline") {
    const [n, s] = Array.isArray(e.range) ? e.range : c("A timeline needs its range: [start, end]."), t = s - n, o = e.unit === "year" ? Math.max(1, Math.ceil(t / 20)) : e.unit === "month" ? t > 36 ? 12 : t > 12 ? 3 : 1 : Math.max(1, Math.ceil(t / 30)), i = /* @__PURE__ */ new Set(), l = (e.chips ?? []).slice(0, f.chips).map((u) => ({ id: z(u, i, "chip"), label: w(u, 80, "A chip"), laneId: "tray" })), r = /* @__PURE__ */ new Set(), d = e.rows?.length ? e.rows.map((u) => ({ id: z(u, r, "row"), label: w(u, f.label, "A row") })) : void 0;
    return R({
      version: 1,
      kind: "axis",
      title: a,
      callout: { kicker: "Place it", text: a },
      axis: { scale: "linear", min: n, max: s, unit: e.unit, tick: o, mode: "place", ...d && { rows: d } },
      lanes: [{ id: "line", label: "Timeline" }, { id: "tray", label: "To place" }],
      cards: l.length ? l : [{ id: "chip-1", label: "First event", laneId: "tray" }],
      behaviour: { version: 1, rev: 0, rules: [g(1, { kind: "axisSnap", step: 1 }, "refuse"), g(2, { kind: "axisSpacing", min: 1 })] }
    });
  }
  if (e.kind === "estimate") {
    const { tick: n, step: s } = ge(e);
    return R({
      version: 1,
      kind: "axis",
      title: a,
      callout: { kicker: "Estimate", text: a },
      axis: { scale: e.scale, min: e.min, max: e.max, unit: e.unit, tick: n, mode: "estimate", ...e.range && { range: !0 }, ...e.anchors?.length && { anchors: e.anchors } },
      lanes: [{ id: "line", label: "Your estimate" }, { id: "tray", label: "Your marker" }],
      cards: [{ id: "guess", label: e.range ? "My range" : "My guess", laneId: "tray" }],
      behaviour: { version: 1, rev: 0, rules: [g(1, { kind: "tally", show: "after-answer", as: "distribution" }), ...s ? [g(2, { kind: "axisSnap", step: s }, "refuse")] : []] }
    });
  }
  if (e.kind === "spectrum") {
    const n = Array.isArray(e.labels) && e.labels.length === 2 ? e.labels : c("A spectrum needs the words at its two ends.");
    return R({
      ...C(),
      title: a,
      callout: { kicker: "Where do you stand?", text: a },
      axis: { ...C().axis, labels: [w(n[0], f.label, "An end’s words"), w(n[1], f.label, "An end’s words")] }
    });
  }
  return c("An axis component is a timeline, an estimate or a spectrum.");
}
const R = (e) => U(e);
function Ie(e, a, n, s) {
  return s + ae(e.axis, a) * (n - 2 * s);
}
function _e(e, a, n, s) {
  return E(e.axis, (a - s) / (n - 2 * s));
}
function Me(e) {
  const a = e.axis, n = [];
  if (a.scale === "log") {
    for (let i = Math.ceil(Math.log10(a.min) - 1e-9); 10 ** i <= a.max * (1 + 1e-9); i++) n.push({ at: 10 ** i, text: v(a, 10 ** i), major: !0 });
    return n;
  }
  const s = Math.ceil((a.min - 1e-9) / a.tick) * a.tick, t = Math.max(1, Math.ceil((a.max - a.min) / a.tick / 12));
  let o = 0;
  for (let i = s; i <= a.max + 1e-9; i += a.tick, o++) n.push({ at: Number(i.toPrecision(12)), text: v(a, i), major: o % t === 0 });
  return n;
}
function Te(e, a, n, s) {
  const t = e.tally;
  if (!t || t.as !== "distribution") return [];
  const o = t.bins, i = Math.max(1, ...o), l = a - 2 * n;
  return o.map((r, d) => ({ x: n + d / o.length * l, w: l / o.length, h: r / i * s, n: r }));
}
const Oe = Object.freeze({ full: "var(--slatebox-board-accept, #1f7a5c)", half: "var(--slatebox-board-half, #b45309)", off: "var(--slatebox-board-refuse, #c2410c)" });
export {
  be as axisAnswered,
  L as axisAreas,
  ce as axisFamily,
  Te as axisHistogram,
  f as axisLimits,
  k as axisLocked,
  S as axisPlace,
  ve as axisResponse,
  ke as axisRuleKindIds,
  T as axisRuleSentence,
  he as axisRules,
  Ae as axisSamples,
  ue as axisSetRange,
  I as axisSnap,
  se as axisStep,
  h as axisText,
  Me as axisTicks,
  _e as axisValueOfX,
  Ie as axisX,
  Se as buildAxisComponent,
  le as checkAxis,
  Oe as closenessInk,
  ge as estimateLine,
  pe as estimateSample,
  C as spectrumSample,
  xe as timelineSample,
  ie as validateAxis
};
