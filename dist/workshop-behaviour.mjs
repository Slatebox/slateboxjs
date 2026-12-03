import { workshopRules as N, readAnswerQuestions as z, a as F, b as D, validateWorkshop as B, workshopReferences as q, workshopCandidate as O, workshopRefusal as H, workshopHardLimit as W, workshopRulesLoaded as P, workshopLaneHeld as C, said as U, registerRulebook as K, roundedBox as Z } from "./workshop-model.mjs";
import { D as M } from "./NoteDefaults-BjVBa8YH.mjs";
const me = ["capacity", "path", "gate", "bin"], $ = 12, L = { pipeline: [{ id: "amount", noun: "an amount" }] }, E = (n) => Object.values(L).flat().find((e) => e.id === n)?.noun ?? n, J = /* @__PURE__ */ new Set(["label", "text", "title", "name", "words"]), g = (n) => P(n.kind) ? N(n.kind).rulebook : void 0;
function I(n) {
  return n.kind === "pipeline" ? "pipeline" : g(n) ? "time" : n.kind || n.experience || n.lanes.some((e) => e.station) ? null : "lanes";
}
const Q = () => ({ version: 1, rev: 0, rules: [] });
function k(n) {
  return n.behaviour ?? Q();
}
function b(n, e) {
  if (!n || typeof n != "object" || Array.isArray(n)) throw new Error(e);
  return n;
}
const Y = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function R(n, e) {
  const o = b(n, "Unsupported behaviour version.");
  if (o.version !== 1) throw new Error("Unsupported behaviour version.");
  const r = I(e);
  if (!r) throw new Error("Only boards of columns and pipelines take rules for now.");
  if (typeof o.rev != "number" || !Number.isInteger(o.rev) || o.rev < 0 || o.rev > 1e9) throw new Error("A rulebook needs a whole revision number.");
  if (!Array.isArray(o.rules)) throw new Error("A rulebook needs a list of rules.");
  if (o.rules.length > $) throw new Error("A board has up to 12 rules.");
  const a = (i) => {
    if (typeof i != "string" || !e.lanes.some((t) => t.id === i)) throw new Error("That rule names a column that is no longer on the board.");
    return i;
  }, l = o.rules.map((i) => {
    const t = b(i, "A rule is an object.");
    if (typeof t.id != "string" || !Y.test(t.id)) throw new Error("Rule IDs must be short alphanumeric slugs.");
    if (typeof t.on != "boolean") throw new Error("Say whether the rule is on.");
    if (t.severity !== "refuse" && t.severity !== "warn") throw new Error("A rule refuses or warns.");
    const f = b(t.set, "A rule says who set it.");
    if (typeof f.by != "string" || f.by.length > 80 || typeof f.at != "string" || f.at.length > 40 || !["chat", "exec", "preset", "canvas"].includes(f.via)) throw new Error("A rule says who set it, when and how.");
    const w = { id: t.id, on: t.on, severity: t.severity, set: { by: f.by, at: f.at, via: f.via } }, u = g(e);
    if (u) {
      if (u.keys[t.kind] === void 0) throw new Error("This board does not know the rule " + String(t.kind) + ".");
      return u.read(t, w, e, a);
    }
    const h = (d) => {
      const m = Object.keys(t).find((y) => !["id", "on", "severity", "set", "kind", ...d].includes(y));
      if (m) throw new Error("A " + t.kind + " rule does not take " + m + ".");
    };
    switch (t.kind) {
      case "capacity": {
        if (h(["where", "max"]), typeof t.max != "number" || !Number.isInteger(t.max) || t.max < 1 || t.max > 24) throw new Error("A column can hold from 1 to 24 cards.");
        return { ...w, kind: "capacity", where: a(t.where), max: t.max };
      }
      case "path": {
        h(["from", "to", "noSkip"]);
        const d = t.from === "any" ? "any" : a(t.from), m = { ...w, kind: "path", from: d };
        if (t.noSkip !== void 0) {
          if (t.noSkip !== !0) throw new Error("noSkip is true or left out.");
          m.noSkip = !0;
        }
        if (t.to !== void 0) {
          if (!Array.isArray(t.to) || t.to.length < 1 || t.to.length > 4) throw new Error("Say where cards in " + p(e, d) + " may go.");
          if (m.to = t.to.map(a), new Set(m.to).size !== m.to.length) throw new Error("Name each column once.");
          if (m.to.includes(d)) throw new Error("A path leads to another column.");
        }
        if (!m.to && !m.noSkip) throw new Error("Say where cards in " + p(e, d) + " may go.");
        if (d === "any" && m.to) throw new Error("A path from any column is one column at a time; name a column to send cards somewhere.");
        return m;
      }
      case "gate": {
        if (h(["into", "needs"]), !Array.isArray(t.needs) || t.needs.length < 1 || t.needs.length > 3 || t.needs.some((v) => typeof v != "string"))
          throw new Error("Say which field the column asks for.");
        const d = t.needs;
        if (d.some((v) => J.has(v))) throw new Error("A rule reads a card’s fields, never its words.");
        const m = L[r] ?? [], y = d.find((v) => !m.some((j) => j.id === v));
        if (y) throw new Error("Cards on this board carry no " + E(y).replace(/^an? /, "") + ", so a column can’t ask for one.");
        return { ...w, kind: "gate", into: a(t.into), needs: [...d] };
      }
      case "bin":
        return h(["lane"]), { ...w, kind: "bin", lane: a(t.lane) };
      case "answer": {
        if (h(["questions"]), w.severity !== "warn") throw new Error("A knowledge check never refuses a move: its answer rule only warns, and only while practicing.");
        return { ...w, kind: "answer", questions: z(t.questions, e) };
      }
    }
    throw new Error("This board does not know the rule " + String(t.kind) + ".");
  });
  if (new Set(l.map((i) => i.id)).size !== l.length) throw new Error("Duplicate rule ID.");
  const c = { version: 1, rev: o.rev, rules: l }, s = G(c, e);
  if (s) throw new Error(s);
  return c;
}
function p(n, e) {
  return e === "any" ? "any column" : n.lanes.find((o) => o.id === e)?.label ?? e;
}
function G(n, e) {
  const o = g(e);
  if (o) return o.contradiction(n, e);
  const r = new Set(n.rules.filter((s) => s.kind === "bin").map((s) => s.lane)), a = /* @__PURE__ */ new Map();
  for (const s of n.rules) {
    let i = "", t = "";
    if (s.kind === "capacity") {
      if (r.has(s.where)) return p(e, s.where) + " archives cards, so it takes every card.";
      if (s.where && e.lanes.find((f) => f.id === s.where)?.capacity !== void 0)
        return p(e, s.where) + " already has a limit. Change it instead.";
      i = "capacity:" + s.where, t = p(e, s.where) + " already has a limit. Change it instead.";
    } else if (s.kind === "path")
      i = "path:" + s.from, t = "There is already a rule for cards leaving " + p(e, s.from) + ". Change that one instead.";
    else if (s.kind === "gate") {
      if (r.has(s.into)) return p(e, s.into) + " archives cards, so it takes every card.";
      i = "gate:" + s.into, t = p(e, s.into) + " already asks for something. Change that rule instead.";
    } else if (s.kind === "answer")
      i = "answer", t = "A knowledge check has one answer rule. Change that one instead.";
    else {
      const f = s.lane;
      i = "bin:" + f, t = p(e, f) + " already archives cards.";
    }
    if (a.has(i)) return t;
    a.set(i, s.id);
  }
  const l = n.rules.filter((s) => s.on && s.severity === "refuse"), c = e.lanes.map((s) => s.id);
  for (const s of l) if (s.kind === "path") {
    for (const i of s.to ?? [])
      if (Math.abs(c.indexOf(i) - c.indexOf(s.from)) > 1 && !l.some((t) => t.kind === "bin" && t.lane === i) && l.some((t) => t.kind === "path" && (t.from === "any" || t.from === s.from) && (t.noSkip || !t.to)))
        return "Cards move one column at a time, so cards in " + p(e, s.from) + " could never reach " + p(e, i) + ".";
  }
  return null;
}
function V(n) {
  if (!I(n)) return [];
  const e = new Set(k(n).rules.filter((o) => o.kind === "capacity").map((o) => o.where));
  return n.lanes.filter((o) => o.capacity !== void 0 && !e.has(o.id)).map((o) => ({ lane: o, max: o.capacity }));
}
const S = {
  capacity: {
    sentence: (n, e) => p(e, n.where) + " holds " + n.max + ".",
    check(n, e, o, r) {
      const { where: a, max: l } = n;
      if (r.to !== a || r.from === a) return null;
      const c = C(e, a), s = C(o, a);
      return s > l && s > c ? { sentence: p(e, a) + " holds " + l + ". It has " + c + "." } : null;
    }
  },
  path: {
    sentence(n, e) {
      const { from: o, to: r, noSkip: a } = n;
      if (!r) return "Cards move one column at a time.";
      const l = r.map((s) => p(e, s)), c = l.length > 1 ? l.slice(0, -1).join(", ") + " or " + l.at(-1) : l[0];
      return "From " + p(e, o) + ", cards go only to " + c + "." + (a ? " One column at a time." : "");
    },
    check(n, e, o, r) {
      const { from: a, to: l, noSkip: c } = n;
      if (r.from === null || r.from === r.to || a !== "any" && a !== r.from) return null;
      if (l && !l.includes(r.to)) return { sentence: S.path.sentence(n, e) };
      if (c || !l) {
        const s = e.lanes.map((f) => f.id), i = s.indexOf(r.from), t = s.indexOf(r.to);
        if (Math.abs(t - i) > 1) {
          const f = e.lanes[i + Math.sign(t - i)];
          return { sentence: "Cards move one column at a time. " + r.card.label + " is in " + p(e, r.from) + ", so " + f.label + " comes first." };
        }
      }
      return null;
    }
  },
  gate: {
    sentence: (n, e) => p(e, n.into) + " needs " + n.needs.map(E).join(" and ") + ".",
    check(n, e, o, r) {
      const { into: a, needs: l } = n;
      if (r.to !== a || r.from === a) return null;
      const c = l.find((s) => r.card[s] === void 0);
      return c ? { sentence: p(e, a) + " needs " + E(c) + ". " + r.card.label + " has none." } : null;
    }
  },
  bin: {
    sentence: (n, e) => p(e, n.lane) + " archives cards: they stay on the board, never deleted.",
    check: () => null
  },
  answer: {
    sentence: (n) => D(n),
    check: (n, e, o, r) => F(e, o, r)
  }
}, X = ["path", "gate", "capacity", "bin", "answer"], ee = (n) => X.flatMap((e) => n.filter((o) => o.kind === e));
function x(n, e) {
  const o = g(e);
  if (o) return o.sentence(n, e);
  const r = S[n.kind].sentence(n, e);
  return n.severity === "warn" && n.kind !== "answer" ? r.replace(/\.$/, " (a warning only).") : r;
}
function ne(n) {
  return g(n)?.builtIn(n) ?? (n.kind === "pipeline" ? ["Deals move one stage at a time.", "A won deal needs an amount."] : re(n));
}
function re(n) {
  if (!n.weigh) return [];
  const e = (o) => n.lanes.find((r) => r.id === o)?.label ?? o;
  return ["Weighs " + e(n.weigh.for) + " against " + e(n.weigh.against) + "."];
}
function T(n) {
  return I(n) ? [
    ...ne(n),
    ...V(n).map(({ lane: e, max: o }) => e.label + " holds " + o + "."),
    ...k(n).rules.filter((e) => e.on).map((e) => x(e, n))
  ] : [];
}
function _(n, e) {
  return k(n).rules.find((r) => r.on && r.kind === "capacity" && r.where === e)?.max ?? n.lanes.find((r) => r.id === e)?.capacity;
}
function A(n, e) {
  const o = g(n);
  if (o) return o.check(n, e);
  const r = ee(k(n).rules.filter((i) => i.on)), a = [];
  if (!r.length) return { ok: !0, warnings: a };
  const l = (i) => r.find((t) => t.kind === "bin" && t.lane === i);
  for (const i of n.cards) {
    const t = l(i.laneId);
    if (!t || e.cards.some((w) => w.id === i.id)) continue;
    const f = S.bin.sentence(t, n);
    if (t.severity === "refuse") return { refused: { sentence: f, ruleId: t.id, set: t.set, cardId: i.id, laneId: i.laneId } };
    a.push(f);
  }
  const c = new Map(n.cards.map((i) => [i.id, i.laneId])), s = new Map(n.cards.map((i) => [i.id, i.override]));
  for (const i of e.cards) {
    const t = c.get(i.id) ?? null;
    if (t === i.laneId || l(i.laneId) || t !== null && i.override?.from === t || s.get(i.id)?.from === i.laneId) continue;
    const f = { card: i, from: t, to: i.laneId };
    for (const w of r) {
      const u = S[w.kind].check(w, n, e, f);
      if (u) {
        if (w.severity === "warn") {
          a.push(u.sentence);
          continue;
        }
        return { refused: { sentence: u.sentence, ruleId: w.id, set: w.set, cardId: i.id, laneId: i.laneId } };
      }
    }
  }
  return { ok: !0, warnings: a };
}
function te(n, e) {
  const o = k(n), r = k(e), a = [], l = (s, i) => x(s, i) + (s.on ? "" : " (off)");
  for (const s of r.rules) {
    const i = o.rules.find((t) => t.id === s.id);
    i ? l(i, n) !== l(s, e) && a.push("~ " + l(i, n) + " → " + l(s, e)) : a.push("+ " + l(s, e));
  }
  for (const s of o.rules) r.rules.some((i) => i.id === s.id) || a.push("- " + l(s, n));
  const c = e.lanes.flatMap((s) => {
    const i = _(e, s.id), t = e.cards.filter((f) => f.laneId === s.id).length;
    return i !== void 0 && t > i ? [s.label + " shows " + t + " of " + i + "."] : [];
  });
  return { from: o.rev, to: r.rev, lines: a, over: c };
}
const ie = { capacity: "where max", path: "from to noSkip", gate: "into needs", bin: "lane", answer: "questions" };
function se(n) {
  let e = 1;
  for (; n.rules.some((o) => o.id === "rule-" + e); ) e++;
  return "rule-" + e;
}
function oe(n, e) {
  const o = n.rules.flatMap((r) => {
    if (r.kind === "capacity" && r.where === e) return [];
    if (r.kind === "gate" && r.into === e) return [];
    if (r.kind === "bin" && r.lane === e) return [];
    if (r.kind === "path") {
      if (r.from === e) return [];
      if (r.to?.includes(e)) {
        const a = r.to.filter((l) => l !== e);
        return a.length ? [{ ...r, to: a }] : [];
      }
    }
    return [r];
  });
  return o.length === n.rules.length ? n : { ...n, rev: n.rev + 1, rules: o };
}
function ae(n, e, o, r) {
  if (e.kind !== "add_rule" && e.kind !== "set_rule" && e.kind !== "remove_rule") return r.refuse("That is not a rule edit.", { code: "invalid_edit" });
  const a = k(n), l = (u, h) => {
    let d;
    try {
      d = R(u, n);
    } catch (m) {
      return r.refuse(m instanceof Error ? m.message : String(m));
    }
    return r.done({ ...n, behaviour: d }, h);
  }, c = (u) => a.rules.find((h) => h.id === u) ?? r.refuse("There is no rule " + U(u) + " on this board.", { code: "unknown_reference" }), s = (u) => u === "any" ? "any" : typeof u != "string" && !(u && typeof u == "object") ? r.refuse("Name the column the rule is about.", { code: "invalid_edit" }) : r.lane(u).id;
  if (e.kind === "remove_rule") {
    const u = c(e.rule);
    return l({ ...a, rev: a.rev + 1, rules: a.rules.filter((h) => h !== u) }, "Removed the rule: " + x(u, n));
  }
  if (e.kind === "set_rule") {
    const u = { ...c(e.rule), set: o };
    if (e.on !== void 0 && (u.on = e.on), e.severity !== void 0 && (u.severity = e.severity), e.max !== void 0) {
      if (!("max" in u)) return r.refuse("Only a limit takes a number.");
      u.max = e.max;
    }
    if (e.to !== void 0) {
      if (u.kind !== "path") return r.refuse("Only a path rule says where cards go.");
      u.to = e.to.map(s);
    }
    for (const h of ["floor", "onConflict", "unit", "under", "by", "drop", "mode", "types", "per", "atLeast", "rows", "cols", "questions"]) if (e[h] !== void 0) {
      if (!(h in u)) return r.refuse("That rule does not take " + h + ".");
      u[h] = e[h];
    }
    return l(
      { ...a, rev: a.rev + 1, rules: a.rules.map((h) => h.id === u.id ? u : h) },
      u.on ? "The rule now says: " + x(u, n) : "Turned off: " + x(u, n)
    );
  }
  const i = e.rule, t = g(n)?.keys ?? ie;
  if (t[i.kind] === void 0) return r.refuse("This board does not know the rule " + String(i.kind) + ".", { code: "invalid_edit" });
  const f = Object.keys(i).find((u) => !("kind severity " + t[i.kind]).split(" ").includes(u));
  if (f) return r.refuse("A " + String(i.kind) + " rule does not take " + f + ".", { code: "invalid_edit" });
  const w = { id: se(a), kind: i.kind, on: !0, severity: i.severity ?? (i.kind === "answer" ? "warn" : "refuse"), set: o };
  for (const [u, h] of Object.entries(i))
    u === "kind" || u === "severity" || (w[u] = u === "where" || u === "into" || u === "lane" || u === "from" ? s(h) : u === "to" && Array.isArray(h) ? h.map(s) : u === "cards" && Array.isArray(h) ? h.map((d) => r.card(d).id) : h);
  return l({ ...a, rev: a.rev + 1, rules: [...a.rules, w] }, "New rule: " + x(w, n));
}
function le(n, e, o) {
  const r = B(n), a = q(r), l = (d, m, y) => typeof y == "object" ? d.find((v) => v.id === y.id) : d.find((v) => v.id === y) ?? m.attempt(y), c = l(r.cards, a.cards, e), s = l(r.lanes, a.lanes, o);
  if (!c || !s) return { refused: { sentence: c ? "There is no such column on this board." : "There is no such card on this board.", ruleId: null, nearest: null, overridable: !1 } };
  const i = r.lanes.map((d) => d.id), t = () => r.lanes.filter((d) => d.id !== c.laneId && d.id !== s.id && O(r, c.id, d.id)).sort((d, m) => Math.abs(i.indexOf(d.id) - i.indexOf(s.id)) - Math.abs(i.indexOf(m.id) - i.indexOf(s.id)))[0]?.label ?? null, f = O(r, c.id, s.id);
  if (f) {
    const d = f === r || !r.behaviour ? null : A(r, f);
    return { ok: !0, warnings: d && "ok" in d ? d.warnings : [] };
  }
  const w = H(r, c.id, s.id) ?? "That move is not available.", u = k(r).rules.find((d) => d.on && w === ue(r, c.id, s.id, d)), h = W(r, c.id, s.id) === null;
  return { refused: { sentence: w, ruleId: u?.id ?? null, nearest: t(), overridable: h, ...u && { set: u.set } } };
}
function ue(n, e, o, r) {
  const a = { ...n, behaviour: { ...k(n), rules: [r] } }, l = A(a, { ...a, cards: a.cards.map((c) => c.id === e ? { ...c, laneId: o } : c) });
  return "refused" in l ? l.refused.sentence : null;
}
function ce(n, e, o = {}) {
  if (!n.behaviour) return null;
  const r = T(n), a = ["How this board behaves", ...r.length ? r : ["No rules yet. Say “Let a column hold 2”."]].join(`
`), l = Math.max(12, (o.fontSize ?? M.fontSize) - 2), c = Math.max(12, Math.floor((e.width - 24) / (l * 0.55))), s = a.split(`
`).reduce((t, f) => t + Math.max(1, Math.ceil(f.length / c)), 0), i = Math.round(s * l * 1.4 + 24);
  return { options: {
    id: "rules-board",
    name: "How this board behaves",
    text: a,
    xPos: e.x,
    yPos: e.y,
    width: e.width,
    height: i,
    shapeHint: "rectangle",
    vectorPath: Z(e.width, i, o.cornerRadius ?? 0),
    backgroundColor: "#f4f1e8",
    foregroundColor: o.textColor ?? M.fontColor,
    borderColor: "#b8b2a0",
    borderWidth: 1,
    borderStyle: "dashed",
    fontSize: l,
    ...o.fontFamily ? { fontFamily: o.fontFamily } : {}
  }, relationships: { associations: [] } };
}
function de(n, e, o, r) {
  const a = n.behaviour?.rules.find((c) => c.kind === "capacity" && c.where === e);
  if (!a) return null;
  if (o !== null && (!Number.isInteger(o) || o < 1 || o > 24)) return "A column can hold from 1 to 24 cards.";
  const l = o === null ? n.behaviour.rules.filter((c) => c !== a) : n.behaviour.rules.map((c) => c === a ? { ...c, max: o, on: !0, set: r } : c);
  return { ...n, behaviour: { ...n.behaviour, rev: n.behaviour.rev + 1, rules: l } };
}
function fe(n, e) {
  const o = k(n), r = k(e), a = JSON.stringify, l = (s) => a(s.cards.map((i) => [i.id, i.laneId]));
  if (a(o.rules) !== a(r.rules)) {
    if (r.rev <= o.rev) return "The rules changed. Save them with a new revision.";
    if (l(n) !== l(e)) return "Change the rules on their own, then move cards.";
  }
  const c = n.behaviour ? A(n, e) : null;
  return c && "refused" in c ? c.refused.sentence : null;
}
K({
  replacement: fe,
  move: le,
  diff: te,
  note: ce,
  setLimit: de,
  validate: R,
  check: A,
  laneLimit: _,
  lines: T,
  dropLane: oe,
  edit: ae
});
export {
  ae as applyRuleEdit,
  G as behaviourContradiction,
  te as behaviourDiff,
  I as behaviourFamily,
  _ as behaviourLaneLimit,
  T as behaviourLines,
  k as behaviourOf,
  A as checkBehaviour,
  le as checkWorkshopMove,
  oe as dropLaneRules,
  Q as emptyBehaviour,
  $ as maxBehaviourRules,
  se as nextRuleId,
  me as ruleKindIds,
  x as ruleSentence,
  de as setRuledLimit,
  R as validateBehaviour
};
