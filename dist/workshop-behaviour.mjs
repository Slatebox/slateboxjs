import { workshopRules as B, readAnswerQuestions as z, readWriteBody as F, readRevealBody as D, readTallyBody as q, a as H, b as W, writeRuleSentence as P, revealRuleSentence as U, tallyRuleSentence as K, validateWorkshop as Z, workshopReferences as $, workshopCandidate as I, workshopRefusal as J, workshopHardLimit as Q, workshopRulesLoaded as Y, workshopLaneHeld as O, said as G, registerRulebook as V, roundedBox as X } from "./workshop-model.mjs";
import { D as R } from "./NoteDefaults-BjVBa8YH.mjs";
const Ae = ["capacity", "path", "gate", "bin"], ee = 12, T = { pipeline: [{ id: "amount", noun: "an amount" }] }, E = (e) => Object.values(T).flat().find((n) => n.id === e)?.noun ?? e, ne = /* @__PURE__ */ new Set(["label", "text", "title", "name", "words"]), g = (e) => Y(e.kind) ? B(e.kind).rulebook : void 0;
function C(e) {
  return e.kind === "pipeline" ? "pipeline" : g(e) ? "time" : e.kind || e.experience || e.lanes.some((n) => n.station) ? null : "lanes";
}
const re = () => ({ version: 1, rev: 0, rules: [] });
function y(e) {
  return e.behaviour ?? re();
}
function b(e, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error(n);
  return e;
}
const te = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function M(e, n) {
  const o = b(e, "Unsupported behaviour version.");
  if (o.version !== 1) throw new Error("Unsupported behaviour version.");
  const r = C(n);
  if (!r) throw new Error("Only boards of columns and pipelines take rules for now.");
  if (typeof o.rev != "number" || !Number.isInteger(o.rev) || o.rev < 0 || o.rev > 1e9) throw new Error("A rulebook needs a whole revision number.");
  if (!Array.isArray(o.rules)) throw new Error("A rulebook needs a list of rules.");
  if (o.rules.length > ee) throw new Error("A board has up to 12 rules.");
  const a = (s) => {
    if (typeof s != "string" || !n.lanes.some((t) => t.id === s)) throw new Error("That rule names a column that is no longer on the board.");
    return s;
  }, c = o.rules.map((s) => {
    const t = b(s, "A rule is an object.");
    if (typeof t.id != "string" || !te.test(t.id)) throw new Error("Rule IDs must be short alphanumeric slugs.");
    if (typeof t.on != "boolean") throw new Error("Say whether the rule is on.");
    if (t.severity !== "refuse" && t.severity !== "warn") throw new Error("A rule refuses or warns.");
    const f = b(t.set, "A rule says who set it.");
    if (typeof f.by != "string" || f.by.length > 80 || typeof f.at != "string" || f.at.length > 40 || !["chat", "exec", "preset", "canvas"].includes(f.via)) throw new Error("A rule says who set it, when and how.");
    const w = { id: t.id, on: t.on, severity: t.severity, set: { by: f.by, at: f.at, via: f.via } }, l = g(n);
    if (l) {
      if (l.keys[t.kind] === void 0) throw new Error("This board does not know the rule " + String(t.kind) + ".");
      return l.read(t, w, n, a);
    }
    const h = (d) => {
      const m = Object.keys(t).find((v) => !["id", "on", "severity", "set", "kind", ...d].includes(v));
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
          if (!Array.isArray(t.to) || t.to.length < 1 || t.to.length > 4) throw new Error("Say where cards in " + p(n, d) + " may go.");
          if (m.to = t.to.map(a), new Set(m.to).size !== m.to.length) throw new Error("Name each column once.");
          if (m.to.includes(d)) throw new Error("A path leads to another column.");
        }
        if (!m.to && !m.noSkip) throw new Error("Say where cards in " + p(n, d) + " may go.");
        if (d === "any" && m.to) throw new Error("A path from any column is one column at a time; name a column to send cards somewhere.");
        return m;
      }
      case "gate": {
        if (h(["into", "needs"]), !Array.isArray(t.needs) || t.needs.length < 1 || t.needs.length > 3 || t.needs.some((k) => typeof k != "string"))
          throw new Error("Say which field the column asks for.");
        const d = t.needs;
        if (d.some((k) => ne.has(k))) throw new Error("A rule reads a card’s fields, never its words.");
        const m = T[r] ?? [], v = d.find((k) => !m.some((N) => N.id === k));
        if (v) throw new Error("Cards on this board carry no " + E(v).replace(/^an? /, "") + ", so a column can’t ask for one.");
        return { ...w, kind: "gate", into: a(t.into), needs: [...d] };
      }
      case "bin":
        return h(["lane"]), { ...w, kind: "bin", lane: a(t.lane) };
      case "tally": {
        if (h(["show", "as"]), w.severity !== "warn") throw new Error("A tally never refuses a move: it only counts.");
        return { ...w, kind: "tally", ...q(t, "lanes") };
      }
      case "reveal": {
        if (h(["after", "notes", "truth"]), w.severity !== "warn") throw new Error("A reveal never refuses a move: it only shows notes once you answer.");
        return { ...w, kind: "reveal", ...D(t) };
      }
      case "write": {
        if (h(["card", "maxChars", "private"]), w.severity !== "warn") throw new Error("A write rule never refuses a move: it only lets a card be written in.");
        return { ...w, kind: "write", ...F(t, n) };
      }
      case "answer": {
        if (h(["questions"]), w.severity !== "warn") throw new Error("A knowledge check never refuses a move: its answer rule only warns, and only while practicing.");
        return { ...w, kind: "answer", questions: z(t.questions, n) };
      }
    }
    throw new Error("This board does not know the rule " + String(t.kind) + ".");
  });
  if (new Set(c.map((s) => s.id)).size !== c.length) throw new Error("Duplicate rule ID.");
  const u = { version: 1, rev: o.rev, rules: c }, i = ie(u, n);
  if (i) throw new Error(i);
  return u;
}
function p(e, n) {
  return n === "any" ? "any column" : e.lanes.find((o) => o.id === n)?.label ?? n;
}
function ie(e, n) {
  const o = g(n);
  if (o) return o.contradiction(e, n);
  const r = new Set(e.rules.filter((i) => i.kind === "bin").map((i) => i.lane)), a = /* @__PURE__ */ new Map();
  for (const i of e.rules) {
    let s = "", t = "";
    if (i.kind === "capacity") {
      if (r.has(i.where)) return p(n, i.where) + " archives cards, so it takes every card.";
      if (i.where && n.lanes.find((f) => f.id === i.where)?.capacity !== void 0)
        return p(n, i.where) + " already has a limit. Change it instead.";
      s = "capacity:" + i.where, t = p(n, i.where) + " already has a limit. Change it instead.";
    } else if (i.kind === "path")
      s = "path:" + i.from, t = "There is already a rule for cards leaving " + p(n, i.from) + ". Change that one instead.";
    else if (i.kind === "gate") {
      if (r.has(i.into)) return p(n, i.into) + " archives cards, so it takes every card.";
      s = "gate:" + i.into, t = p(n, i.into) + " already asks for something. Change that rule instead.";
    } else if (i.kind === "tally")
      s = "tally", t = "A board has one tally. Change that one instead.";
    else if (i.kind === "reveal")
      s = "reveal", t = "A board has one reveal. Add the note to that one instead.";
    else if (i.kind === "write")
      s = "write:" + i.card, t = "That card is already written in. Change its rule instead.";
    else if (i.kind === "answer")
      s = "answer", t = "A knowledge check has one answer rule. Change that one instead.";
    else {
      const f = i.lane;
      s = "bin:" + f, t = p(n, f) + " already archives cards.";
    }
    if (a.has(s)) return t;
    a.set(s, i.id);
  }
  const c = e.rules.filter((i) => i.on && i.severity === "refuse"), u = n.lanes.map((i) => i.id);
  for (const i of c) if (i.kind === "path") {
    for (const s of i.to ?? [])
      if (Math.abs(u.indexOf(s) - u.indexOf(i.from)) > 1 && !c.some((t) => t.kind === "bin" && t.lane === s) && c.some((t) => t.kind === "path" && (t.from === "any" || t.from === i.from) && (t.noSkip || !t.to)))
        return "Cards move one column at a time, so cards in " + p(n, i.from) + " could never reach " + p(n, s) + ".";
  }
  return null;
}
function se(e) {
  if (!C(e)) return [];
  const n = new Set(y(e).rules.filter((o) => o.kind === "capacity").map((o) => o.where));
  return e.lanes.filter((o) => o.capacity !== void 0 && !n.has(o.id)).map((o) => ({ lane: o, max: o.capacity }));
}
const A = {
  capacity: {
    sentence: (e, n) => p(n, e.where) + " holds " + e.max + ".",
    check(e, n, o, r) {
      const { where: a, max: c } = e;
      if (r.to !== a || r.from === a) return null;
      const u = O(n, a), i = O(o, a);
      return i > c && i > u ? { sentence: p(n, a) + " holds " + c + ". It has " + u + "." } : null;
    }
  },
  path: {
    sentence(e, n) {
      const { from: o, to: r, noSkip: a } = e;
      if (!r) return "Cards move one column at a time.";
      const c = r.map((i) => p(n, i)), u = c.length > 1 ? c.slice(0, -1).join(", ") + " or " + c.at(-1) : c[0];
      return "From " + p(n, o) + ", cards go only to " + u + "." + (a ? " One column at a time." : "");
    },
    check(e, n, o, r) {
      const { from: a, to: c, noSkip: u } = e;
      if (r.from === null || r.from === r.to || a !== "any" && a !== r.from) return null;
      if (c && !c.includes(r.to)) return { sentence: A.path.sentence(e, n) };
      if (u || !c) {
        const i = n.lanes.map((f) => f.id), s = i.indexOf(r.from), t = i.indexOf(r.to);
        if (Math.abs(t - s) > 1) {
          const f = n.lanes[s + Math.sign(t - s)];
          return { sentence: "Cards move one column at a time. " + r.card.label + " is in " + p(n, r.from) + ", so " + f.label + " comes first." };
        }
      }
      return null;
    }
  },
  gate: {
    sentence: (e, n) => p(n, e.into) + " needs " + e.needs.map(E).join(" and ") + ".",
    check(e, n, o, r) {
      const { into: a, needs: c } = e;
      if (r.to !== a || r.from === a) return null;
      const u = c.find((i) => r.card[i] === void 0);
      return u ? { sentence: p(n, a) + " needs " + E(u) + ". " + r.card.label + " has none." } : null;
    }
  },
  bin: {
    sentence: (e, n) => p(n, e.lane) + " archives cards: they stay on the board, never deleted.",
    check: () => null
  },
  tally: {
    sentence: (e) => K(e),
    check: () => null
  },
  reveal: {
    sentence: (e) => U(e),
    check: () => null
  },
  write: {
    sentence: (e, n) => P(e, n),
    check: () => null
  },
  answer: {
    sentence: (e) => W(e),
    check: (e, n, o, r) => H(n, o, r)
  }
}, oe = ["path", "gate", "capacity", "bin", "answer", "tally", "reveal", "write"], ae = (e) => oe.flatMap((n) => e.filter((o) => o.kind === n)), L = /* @__PURE__ */ new Set(["answer", "tally", "reveal", "write"]);
function x(e, n) {
  const o = g(n);
  if (o) return o.sentence(e, n);
  const r = A[e.kind].sentence(e, n);
  return e.severity === "warn" && !L.has(e.kind) ? r.replace(/\.$/, " (a warning only).") : r;
}
function le(e) {
  return g(e)?.builtIn(e) ?? (e.kind === "pipeline" ? ["Deals move one stage at a time.", "A won deal needs an amount."] : ce(e));
}
function ce(e) {
  if (!e.weigh) return [];
  const n = (o) => e.lanes.find((r) => r.id === o)?.label ?? o;
  return ["Weighs " + n(e.weigh.for) + " against " + n(e.weigh.against) + "."];
}
function _(e) {
  return C(e) ? [
    ...le(e),
    ...se(e).map(({ lane: n, max: o }) => n.label + " holds " + o + "."),
    ...y(e).rules.filter((n) => n.on).map((n) => x(n, e))
  ] : [];
}
function j(e, n) {
  return y(e).rules.find((r) => r.on && r.kind === "capacity" && r.where === n)?.max ?? e.lanes.find((r) => r.id === n)?.capacity;
}
function S(e, n) {
  const o = g(e);
  if (o) return o.check(e, n);
  const r = ae(y(e).rules.filter((s) => s.on)), a = [];
  if (!r.length) return { ok: !0, warnings: a };
  const c = (s) => r.find((t) => t.kind === "bin" && t.lane === s);
  for (const s of e.cards) {
    const t = c(s.laneId);
    if (!t || n.cards.some((w) => w.id === s.id)) continue;
    const f = A.bin.sentence(t, e);
    if (t.severity === "refuse") return { refused: { sentence: f, ruleId: t.id, set: t.set, cardId: s.id, laneId: s.laneId } };
    a.push(f);
  }
  const u = new Map(e.cards.map((s) => [s.id, s.laneId])), i = new Map(e.cards.map((s) => [s.id, s.override]));
  for (const s of n.cards) {
    const t = u.get(s.id) ?? null;
    if (t === s.laneId || c(s.laneId) || t !== null && s.override?.from === t || i.get(s.id)?.from === s.laneId) continue;
    const f = { card: s, from: t, to: s.laneId };
    for (const w of r) {
      const l = A[w.kind].check(w, e, n, f);
      if (l) {
        if (w.severity === "warn") {
          a.push(l.sentence);
          continue;
        }
        return { refused: { sentence: l.sentence, ruleId: w.id, set: w.set, cardId: s.id, laneId: s.laneId } };
      }
    }
  }
  return { ok: !0, warnings: a };
}
function ue(e, n) {
  const o = y(e), r = y(n), a = [], c = (i, s) => x(i, s) + (i.on ? "" : " (off)");
  for (const i of r.rules) {
    const s = o.rules.find((t) => t.id === i.id);
    s ? c(s, e) !== c(i, n) && a.push("~ " + c(s, e) + " → " + c(i, n)) : a.push("+ " + c(i, n));
  }
  for (const i of o.rules) r.rules.some((s) => s.id === i.id) || a.push("- " + c(i, e));
  const u = n.lanes.flatMap((i) => {
    const s = j(n, i.id), t = n.cards.filter((f) => f.laneId === i.id).length;
    return s !== void 0 && t > s ? [i.label + " shows " + t + " of " + s + "."] : [];
  });
  return { from: o.rev, to: r.rev, lines: a, over: u };
}
const de = { capacity: "where max", path: "from to noSkip", gate: "into needs", bin: "lane", answer: "questions", tally: "show", reveal: "after notes", write: "card maxChars private" };
function fe(e) {
  let n = 1;
  for (; e.rules.some((o) => o.id === "rule-" + n); ) n++;
  return "rule-" + n;
}
function he(e, n) {
  const o = e.rules.flatMap((r) => {
    if (r.kind === "capacity" && r.where === n) return [];
    if (r.kind === "gate" && r.into === n) return [];
    if (r.kind === "bin" && r.lane === n) return [];
    if (r.kind === "path") {
      if (r.from === n) return [];
      if (r.to?.includes(n)) {
        const a = r.to.filter((c) => c !== n);
        return a.length ? [{ ...r, to: a }] : [];
      }
    }
    return [r];
  });
  return o.length === e.rules.length ? e : { ...e, rev: e.rev + 1, rules: o };
}
function we(e, n, o, r) {
  if (n.kind !== "add_rule" && n.kind !== "set_rule" && n.kind !== "remove_rule") return r.refuse("That is not a rule edit.", { code: "invalid_edit" });
  const a = y(e), c = (l, h) => {
    let d;
    try {
      d = M(l, e);
    } catch (m) {
      return r.refuse(m instanceof Error ? m.message : String(m));
    }
    return r.done({ ...e, behaviour: d }, h);
  }, u = (l) => a.rules.find((h) => h.id === l) ?? r.refuse("There is no rule " + G(l) + " on this board.", { code: "unknown_reference" }), i = (l) => l === "any" ? "any" : typeof l != "string" && !(l && typeof l == "object") ? r.refuse("Name the column the rule is about.", { code: "invalid_edit" }) : r.lane(l).id;
  if (n.kind === "remove_rule") {
    const l = u(n.rule);
    return l.kind === "write" && e.lanes.length < 2 ? r.refuse("This board is one column for its card to write in. Add a column before you remove that rule.") : c({ ...a, rev: a.rev + 1, rules: a.rules.filter((h) => h !== l) }, "Removed the rule: " + x(l, e));
  }
  if (n.kind === "set_rule") {
    const l = { ...u(n.rule), set: o };
    if (n.on !== void 0 && (l.on = n.on), n.severity !== void 0 && (l.severity = n.severity), n.max !== void 0) {
      if (!("max" in l)) return r.refuse("Only a limit takes a number.");
      l.max = n.max;
    }
    if (n.to !== void 0) {
      if (l.kind !== "path") return r.refuse("Only a path rule says where cards go.");
      l.to = n.to.map(i);
    }
    for (const h of ["floor", "onConflict", "unit", "under", "by", "drop", "mode", "types", "per", "atLeast", "rows", "cols", "questions", "show", "notes", "maxChars", "private"]) if (n[h] !== void 0) {
      if (!(h in l)) return r.refuse("That rule does not take " + h + ".");
      l[h] = n[h];
    }
    return c(
      { ...a, rev: a.rev + 1, rules: a.rules.map((h) => h.id === l.id ? l : h) },
      l.on ? "The rule now says: " + x(l, e) : "Turned off: " + x(l, e)
    );
  }
  const s = n.rule, t = g(e)?.keys ?? de;
  if (t[s.kind] === void 0) return r.refuse("This board does not know the rule " + String(s.kind) + ".", { code: "invalid_edit" });
  const f = Object.keys(s).find((l) => !("kind severity " + t[s.kind]).split(" ").includes(l));
  if (f) return r.refuse("A " + String(s.kind) + " rule does not take " + f + ".", { code: "invalid_edit" });
  const w = { id: fe(a), kind: s.kind, on: !0, severity: s.severity ?? (L.has(s.kind) ? "warn" : "refuse"), set: o };
  for (const [l, h] of Object.entries(s))
    l === "kind" || l === "severity" || (w[l] = l === "where" || l === "into" || l === "lane" || l === "from" ? i(h) : l === "to" && Array.isArray(h) ? h.map(i) : l === "cards" && Array.isArray(h) ? h.map((d) => r.card(d).id) : l === "card" ? r.card(h).id : h);
  return c({ ...a, rev: a.rev + 1, rules: [...a.rules, w] }, "New rule: " + x(w, e));
}
function me(e, n, o) {
  const r = Z(e), a = $(r), c = (d, m, v) => typeof v == "object" ? d.find((k) => k.id === v.id) : d.find((k) => k.id === v) ?? m.attempt(v), u = c(r.cards, a.cards, n), i = c(r.lanes, a.lanes, o);
  if (!u || !i) return { refused: { sentence: u ? "There is no such column on this board." : "There is no such card on this board.", ruleId: null, nearest: null, overridable: !1 } };
  const s = r.lanes.map((d) => d.id), t = () => r.lanes.filter((d) => d.id !== u.laneId && d.id !== i.id && I(r, u.id, d.id)).sort((d, m) => Math.abs(s.indexOf(d.id) - s.indexOf(i.id)) - Math.abs(s.indexOf(m.id) - s.indexOf(i.id)))[0]?.label ?? null, f = I(r, u.id, i.id);
  if (f) {
    const d = f === r || !r.behaviour ? null : S(r, f);
    return { ok: !0, warnings: d && "ok" in d ? d.warnings : [] };
  }
  const w = J(r, u.id, i.id) ?? "That move is not available.", l = y(r).rules.find((d) => d.on && w === pe(r, u.id, i.id, d)), h = Q(r, u.id, i.id) === null;
  return { refused: { sentence: w, ruleId: l?.id ?? null, nearest: t(), overridable: h, ...l && { set: l.set } } };
}
function pe(e, n, o, r) {
  const a = { ...e, behaviour: { ...y(e), rules: [r] } }, c = S(a, { ...a, cards: a.cards.map((u) => u.id === n ? { ...u, laneId: o } : u) });
  return "refused" in c ? c.refused.sentence : null;
}
function ye(e, n, o = {}) {
  if (!e.behaviour) return null;
  const r = _(e), a = ["How this board behaves", ...r.length ? r : ["No rules yet. Say “Let a column hold 2”."]].join(`
`), c = Math.max(12, (o.fontSize ?? R.fontSize) - 2), u = Math.max(12, Math.floor((n.width - 24) / (c * 0.55))), i = a.split(`
`).reduce((t, f) => t + Math.max(1, Math.ceil(f.length / u)), 0), s = Math.round(i * c * 1.4 + 24);
  return { options: {
    id: "rules-board",
    name: "How this board behaves",
    text: a,
    xPos: n.x,
    yPos: n.y,
    width: n.width,
    height: s,
    shapeHint: "rectangle",
    vectorPath: X(n.width, s, o.cornerRadius ?? 0),
    backgroundColor: "#f4f1e8",
    foregroundColor: o.textColor ?? R.fontColor,
    borderColor: "#b8b2a0",
    borderWidth: 1,
    borderStyle: "dashed",
    fontSize: c,
    ...o.fontFamily ? { fontFamily: o.fontFamily } : {}
  }, relationships: { associations: [] } };
}
function ve(e, n, o, r) {
  const a = e.behaviour?.rules.find((u) => u.kind === "capacity" && u.where === n);
  if (!a) return null;
  if (o !== null && (!Number.isInteger(o) || o < 1 || o > 24)) return "A column can hold from 1 to 24 cards.";
  const c = o === null ? e.behaviour.rules.filter((u) => u !== a) : e.behaviour.rules.map((u) => u === a ? { ...u, max: o, on: !0, set: r } : u);
  return { ...e, behaviour: { ...e.behaviour, rev: e.behaviour.rev + 1, rules: c } };
}
function ke(e, n) {
  const o = y(e), r = y(n), a = JSON.stringify, c = (i) => a(i.cards.map((s) => [s.id, s.laneId]));
  if (a(o.rules) !== a(r.rules)) {
    if (r.rev <= o.rev) return "The rules changed. Save them with a new revision.";
    if (c(e) !== c(n)) return "Change the rules on their own, then move cards.";
  }
  const u = e.behaviour ? S(e, n) : null;
  return u && "refused" in u ? u.refused.sentence : null;
}
V({
  replacement: ke,
  move: me,
  diff: ue,
  note: ye,
  setLimit: ve,
  validate: M,
  check: S,
  laneLimit: j,
  lines: _,
  dropLane: he,
  edit: we
});
export {
  we as applyRuleEdit,
  ie as behaviourContradiction,
  ue as behaviourDiff,
  C as behaviourFamily,
  j as behaviourLaneLimit,
  _ as behaviourLines,
  y as behaviourOf,
  S as checkBehaviour,
  me as checkWorkshopMove,
  he as dropLaneRules,
  re as emptyBehaviour,
  ee as maxBehaviourRules,
  fe as nextRuleId,
  Ae as ruleKindIds,
  x as ruleSentence,
  ve as setRuledLimit,
  M as validateBehaviour,
  L as warnOnly
};
