import { workshopRules as W, isPipeline as M, readAnswerQuestions as H, readWriteBody as P, readRevealBody as U, a as K, b as Z, writeRuleSentence as $, revealRuleSentence as J, tallyRuleSentence as Q, validateWorkshop as Y, workshopReferences as G, workshopCandidate as R, workshopRefusal as V, workshopHardLimit as X, workshopRulesLoaded as ee, workshopLaneHeld as T, said as ne, registerRulebook as re, roundedBox as te } from "./workshop-model.mjs";
import { readTallyBody as ie, pipelineSlots as _ } from "./workshop-learn.mjs";
import { D as L } from "./NoteDefaults-BjVBa8YH.mjs";
const Ie = ["capacity", "path", "gate", "bin"], se = 12, j = { pipeline: [{ id: "amount", noun: "an amount" }] }, O = (e) => Object.values(j).flat().find((n) => n.id === e)?.noun ?? e, oe = /* @__PURE__ */ new Set(["label", "text", "title", "name", "words"]), x = (e) => ee(e.kind) ? W(e.kind).rulebook : void 0;
function I(e) {
  return e.kind === "pipeline" ? "pipeline" : x(e) ? "time" : !e.kind && !e.experience && M(e) ? "lanes" : e.kind || e.experience || e.lanes.some((n) => n.station) ? null : "lanes";
}
const ae = () => ({ version: 1, rev: 0, rules: [] });
function y(e) {
  return e.behaviour ?? ae();
}
function b(e, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error(n);
  return e;
}
const le = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function z(e, n) {
  const o = b(e, "Unsupported behaviour version.");
  if (o.version !== 1) throw new Error("Unsupported behaviour version.");
  const r = I(n);
  if (!r) throw new Error("Only boards of columns and pipelines take rules for now.");
  if (typeof o.rev != "number" || !Number.isInteger(o.rev) || o.rev < 0 || o.rev > 1e9) throw new Error("A rulebook needs a whole revision number.");
  if (!Array.isArray(o.rules)) throw new Error("A rulebook needs a list of rules.");
  if (o.rules.length > se) throw new Error("A board has up to 12 rules.");
  const a = (i) => {
    if (typeof i != "string" || !n.lanes.some((t) => t.id === i)) throw new Error("That rule names a column that is no longer on the board.");
    return i;
  }, l = o.rules.map((i) => {
    const t = b(i, "A rule is an object.");
    if (typeof t.id != "string" || !le.test(t.id)) throw new Error("Rule IDs must be short alphanumeric slugs.");
    if (typeof t.on != "boolean") throw new Error("Say whether the rule is on.");
    if (t.severity !== "refuse" && t.severity !== "warn") throw new Error("A rule refuses or warns.");
    const d = b(t.set, "A rule says who set it.");
    if (typeof d.by != "string" || d.by.length > 80 || typeof d.at != "string" || d.at.length > 40 || !["chat", "exec", "preset", "canvas"].includes(d.via)) throw new Error("A rule says who set it, when and how.");
    const w = { id: t.id, on: t.on, severity: t.severity, set: { by: d.by, at: d.at, via: d.via } }, c = F(n, t.kind) ? void 0 : x(n);
    if (c) {
      if (c.keys[t.kind] === void 0) throw new Error("This board does not know the rule " + String(t.kind) + ".");
      return c.read(t, w, n, a);
    }
    const f = (h) => {
      const m = Object.keys(t).find((k) => !["id", "on", "severity", "set", "kind", ...h].includes(k));
      if (m) throw new Error("A " + t.kind + " rule does not take " + m + ".");
    };
    switch (t.kind) {
      case "capacity": {
        if (f(["where", "max"]), typeof t.max != "number" || !Number.isInteger(t.max) || t.max < 1 || t.max > 24) throw new Error("A column can hold from 1 to 24 cards.");
        if (t.where === g) {
          if (!M(n)) throw new Error("Only a pipeline has slots.");
          return { ...w, kind: "capacity", where: g, max: t.max };
        }
        return { ...w, kind: "capacity", where: a(t.where), max: t.max };
      }
      case "path": {
        f(["from", "to", "noSkip"]);
        const h = t.from === "any" ? "any" : a(t.from), m = { ...w, kind: "path", from: h };
        if (t.noSkip !== void 0) {
          if (t.noSkip !== !0) throw new Error("noSkip is true or left out.");
          m.noSkip = !0;
        }
        if (t.to !== void 0) {
          if (!Array.isArray(t.to) || t.to.length < 1 || t.to.length > 4) throw new Error("Say where cards in " + p(n, h) + " may go.");
          if (m.to = t.to.map(a), new Set(m.to).size !== m.to.length) throw new Error("Name each column once.");
          if (m.to.includes(h)) throw new Error("A path leads to another column.");
        }
        if (!m.to && !m.noSkip) throw new Error("Say where cards in " + p(n, h) + " may go.");
        if (h === "any" && m.to) throw new Error("A path from any column is one column at a time; name a column to send cards somewhere.");
        return m;
      }
      case "gate": {
        if (f(["into", "needs"]), !Array.isArray(t.needs) || t.needs.length < 1 || t.needs.length > 3 || t.needs.some((v) => typeof v != "string"))
          throw new Error("Say which field the column asks for.");
        const h = t.needs;
        if (h.some((v) => oe.has(v))) throw new Error("A rule reads a card’s fields, never its words.");
        const m = j[r] ?? [], k = h.find((v) => !m.some((D) => D.id === v));
        if (k) throw new Error("Cards on this board carry no " + O(k).replace(/^an? /, "") + ", so a column can’t ask for one.");
        return { ...w, kind: "gate", into: a(t.into), needs: [...h] };
      }
      case "bin":
        return f(["lane"]), { ...w, kind: "bin", lane: a(t.lane) };
      case "tally": {
        if (f(["show", "as"]), w.severity !== "warn") throw new Error("A tally never refuses a move: it only counts.");
        return { ...w, kind: "tally", ...ie(t, "lanes") };
      }
      case "reveal": {
        if (f(["after", "notes", "truth"]), w.severity !== "warn") throw new Error("A reveal never refuses a move: it only shows notes once you answer.");
        return { ...w, kind: "reveal", ...U(t) };
      }
      case "write": {
        if (f(["card", "maxChars", "private"]), w.severity !== "warn") throw new Error("A write rule never refuses a move: it only lets a card be written in.");
        return { ...w, kind: "write", ...P(t, n) };
      }
      case "answer": {
        if (f(["questions"]), w.severity !== "warn") throw new Error("A knowledge check never refuses a move: its answer rule only warns, and only while practicing.");
        return { ...w, kind: "answer", questions: H(t.questions, n) };
      }
    }
    throw new Error("This board does not know the rule " + String(t.kind) + ".");
  });
  if (new Set(l.map((i) => i.id)).size !== l.length) throw new Error("Duplicate rule ID.");
  const u = { version: 1, rev: o.rev, rules: l }, s = ce(u, n);
  if (s) throw new Error(s);
  return u;
}
function p(e, n) {
  return n === "any" ? "any column" : e.lanes.find((o) => o.id === n)?.label ?? n;
}
function ce(e, n) {
  const o = x(n);
  if (o) {
    const [s, i] = q(e, n), t = o.contradiction(s, n);
    if (t || !i.length) return t;
    const d = i.map((w) => w.kind);
    return d.length !== new Set(d).size ? "A knowledge check has one rule of each kind. Change that one instead." : null;
  }
  const r = new Set(e.rules.filter((s) => s.kind === "bin").map((s) => s.lane)), a = /* @__PURE__ */ new Map();
  for (const s of e.rules) {
    let i = "", t = "";
    if (s.kind === "capacity") {
      if (s.where === g) {
        if (a.has("capacity:" + g)) return "Every slot already has a limit. Change it instead.";
        a.set("capacity:" + g, s.id);
        continue;
      }
      if (r.has(s.where)) return p(n, s.where) + " archives cards, so it takes every card.";
      if (s.where && n.lanes.find((d) => d.id === s.where)?.capacity !== void 0)
        return p(n, s.where) + " already has a limit. Change it instead.";
      i = "capacity:" + s.where, t = p(n, s.where) + " already has a limit. Change it instead.";
    } else if (s.kind === "path")
      i = "path:" + s.from, t = "There is already a rule for cards leaving " + p(n, s.from) + ". Change that one instead.";
    else if (s.kind === "gate") {
      if (r.has(s.into)) return p(n, s.into) + " archives cards, so it takes every card.";
      i = "gate:" + s.into, t = p(n, s.into) + " already asks for something. Change that rule instead.";
    } else if (s.kind === "tally")
      i = "tally", t = "A board has one tally. Change that one instead.";
    else if (s.kind === "reveal")
      i = "reveal", t = "A board has one reveal. Add the note to that one instead.";
    else if (s.kind === "write")
      i = "write:" + s.card, t = "That card is already written in. Change its rule instead.";
    else if (s.kind === "answer")
      i = "answer", t = "A knowledge check has one answer rule. Change that one instead.";
    else {
      const d = s.lane;
      i = "bin:" + d, t = p(n, d) + " already archives cards.";
    }
    if (a.has(i)) return t;
    a.set(i, s.id);
  }
  const l = e.rules.filter((s) => s.on && s.severity === "refuse"), u = n.lanes.map((s) => s.id);
  for (const s of l) if (s.kind === "path") {
    for (const i of s.to ?? [])
      if (Math.abs(u.indexOf(i) - u.indexOf(s.from)) > 1 && !l.some((t) => t.kind === "bin" && t.lane === i) && l.some((t) => t.kind === "path" && (t.from === "any" || t.from === s.from) && (t.noSkip || !t.to)))
        return "Cards move one column at a time, so cards in " + p(n, s.from) + " could never reach " + p(n, i) + ".";
  }
  return null;
}
function ue(e) {
  if (!I(e)) return [];
  const n = new Set(y(e).rules.filter((o) => o.kind === "capacity").map((o) => o.where));
  return e.lanes.filter((o) => o.capacity !== void 0 && !n.has(o.id)).map((o) => ({ lane: o, max: o.capacity }));
}
const E = {
  capacity: {
    sentence: (e, n) => e.where === g ? "Each slot holds " + e.max + "." : p(n, e.where) + " holds " + e.max + ".",
    check(e, n, o, r) {
      const { max: a } = e, l = e.where === g ? _(n).includes(r.to) ? r.to : "" : e.where;
      if (r.to !== l || r.from === l) return null;
      const u = T(n, l), s = T(o, l);
      return s > a && s > u ? { sentence: p(n, l) + " holds " + a + ". It has " + u + "." } : null;
    }
  },
  path: {
    sentence(e, n) {
      const { from: o, to: r, noSkip: a } = e;
      if (!r) return "Cards move one column at a time.";
      const l = r.map((s) => p(n, s)), u = l.length > 1 ? l.slice(0, -1).join(", ") + " or " + l.at(-1) : l[0];
      return "From " + p(n, o) + ", cards go only to " + u + "." + (a ? " One column at a time." : "");
    },
    check(e, n, o, r) {
      const { from: a, to: l, noSkip: u } = e;
      if (r.from === null || r.from === r.to || a !== "any" && a !== r.from) return null;
      if (l && !l.includes(r.to)) return { sentence: E.path.sentence(e, n) };
      if (u || !l) {
        const s = n.lanes.map((d) => d.id), i = s.indexOf(r.from), t = s.indexOf(r.to);
        if (Math.abs(t - i) > 1) {
          const d = n.lanes[i + Math.sign(t - i)];
          return { sentence: "Cards move one column at a time. " + r.card.label + " is in " + p(n, r.from) + ", so " + d.label + " comes first." };
        }
      }
      return null;
    }
  },
  gate: {
    sentence: (e, n) => p(n, e.into) + " needs " + e.needs.map(O).join(" and ") + ".",
    check(e, n, o, r) {
      const { into: a, needs: l } = e;
      if (r.to !== a || r.from === a) return null;
      const u = l.find((s) => r.card[s] === void 0);
      return u ? { sentence: p(n, a) + " needs " + O(u) + ". " + r.card.label + " has none." } : null;
    }
  },
  bin: {
    sentence: (e, n) => p(n, e.lane) + " archives cards: they stay on the board, never deleted.",
    check: () => null
  },
  tally: {
    sentence: (e) => Q(e),
    check: () => null
  },
  reveal: {
    sentence: (e) => J(e),
    check: () => null
  },
  write: {
    sentence: (e, n) => $(e, n),
    check: () => null
  },
  answer: {
    sentence: (e) => Z(e),
    check: (e, n, o, r) => K(n, o, r)
  }
}, de = ["path", "gate", "capacity", "bin", "answer", "tally", "reveal", "write"], he = (e) => de.flatMap((n) => e.filter((o) => o.kind === n)), S = /* @__PURE__ */ new Set(["answer", "tally", "reveal", "write"]);
function A(e, n) {
  const o = F(n, e.kind) ? void 0 : x(n);
  if (o) return o.sentence(e, n);
  const r = E[e.kind].sentence(e, n);
  return e.severity === "warn" && !S.has(e.kind) ? r.replace(/\.$/, " (a warning only).") : r;
}
function fe(e) {
  return x(e)?.builtIn(e) ?? (e.kind === "pipeline" ? ["Deals move one stage at a time.", "A won deal needs an amount."] : we(e));
}
function we(e) {
  if (!e.weigh) return [];
  const n = (o) => e.lanes.find((r) => r.id === o)?.label ?? o;
  return ["Weighs " + n(e.weigh.for) + " against " + n(e.weigh.against) + "."];
}
function N(e) {
  return I(e) ? [
    ...fe(e),
    ...ue(e).map(({ lane: n, max: o }) => n.label + " holds " + o + "."),
    ...y(e).rules.filter((n) => n.on).map((n) => A(n, e))
  ] : [];
}
function B(e, n) {
  const o = y(e).rules;
  return (o.find((a) => a.on && a.kind === "capacity" && a.where === n) ?? o.find((a) => a.on && a.kind === "capacity" && a.where === g && _(e).includes(n)))?.max ?? e.lanes.find((a) => a.id === n)?.capacity;
}
function C(e, n) {
  const o = x(e);
  if (o) {
    const [i, t] = q(y(e), e);
    return t.length ? o.check({ ...e, behaviour: i }, { ...n, ...n.behaviour && { behaviour: { ...n.behaviour, rules: n.behaviour.rules.filter((d) => !S.has(d.kind)) } } }) : o.check(e, n);
  }
  const r = he(y(e).rules.filter((i) => i.on)), a = [];
  if (!r.length) return { ok: !0, warnings: a };
  const l = (i) => r.find((t) => t.kind === "bin" && t.lane === i);
  for (const i of e.cards) {
    const t = l(i.laneId);
    if (!t || n.cards.some((w) => w.id === i.id)) continue;
    const d = E.bin.sentence(t, e);
    if (t.severity === "refuse") return { refused: { sentence: d, ruleId: t.id, set: t.set, cardId: i.id, laneId: i.laneId } };
    a.push(d);
  }
  const u = new Map(e.cards.map((i) => [i.id, i.laneId])), s = new Map(e.cards.map((i) => [i.id, i.override]));
  for (const i of n.cards) {
    const t = u.get(i.id) ?? null;
    if (t === i.laneId || l(i.laneId) || t !== null && i.override?.from === t || s.get(i.id)?.from === i.laneId) continue;
    const d = { card: i, from: t, to: i.laneId };
    for (const w of r) {
      const c = E[w.kind].check(w, e, n, d);
      if (c) {
        if (w.severity === "warn") {
          a.push(c.sentence);
          continue;
        }
        return { refused: { sentence: c.sentence, ruleId: w.id, set: w.set, cardId: i.id, laneId: i.laneId } };
      }
    }
  }
  return { ok: !0, warnings: a };
}
function me(e, n) {
  const o = y(e), r = y(n), a = [], l = (s, i) => A(s, i) + (s.on ? "" : " (off)");
  for (const s of r.rules) {
    const i = o.rules.find((t) => t.id === s.id);
    i ? l(i, e) !== l(s, n) && a.push("~ " + l(i, e) + " → " + l(s, n)) : a.push("+ " + l(s, n));
  }
  for (const s of o.rules) r.rules.some((i) => i.id === s.id) || a.push("- " + l(s, e));
  const u = n.lanes.flatMap((s) => {
    const i = B(n, s.id), t = n.cards.filter((d) => d.laneId === s.id).length;
    return i !== void 0 && t > i ? [s.label + " shows " + t + " of " + i + "."] : [];
  });
  return { from: o.rev, to: r.rev, lines: a, over: u };
}
const pe = { capacity: "where max", path: "from to noSkip", gate: "into needs", bin: "lane", answer: "questions", tally: "show", reveal: "after notes", write: "card maxChars private" };
function ye(e) {
  let n = 1;
  for (; e.rules.some((o) => o.id === "rule-" + n); ) n++;
  return "rule-" + n;
}
function ke(e, n) {
  const o = e.rules.flatMap((r) => {
    if (r.kind === "capacity" && r.where === n) return [];
    if (r.kind === "gate" && r.into === n) return [];
    if (r.kind === "bin" && r.lane === n) return [];
    if (r.kind === "path") {
      if (r.from === n) return [];
      if (r.to?.includes(n)) {
        const a = r.to.filter((l) => l !== n);
        return a.length ? [{ ...r, to: a }] : [];
      }
    }
    return [r];
  });
  return o.length === e.rules.length ? e : { ...e, rev: e.rev + 1, rules: o };
}
function ve(e, n, o, r) {
  if (n.kind !== "add_rule" && n.kind !== "set_rule" && n.kind !== "remove_rule") return r.refuse("That is not a rule edit.", { code: "invalid_edit" });
  const a = y(e), l = (c, f) => {
    let h;
    try {
      h = z(c, e);
    } catch (m) {
      return r.refuse(m instanceof Error ? m.message : String(m));
    }
    return r.done({ ...e, behaviour: h }, f);
  }, u = (c) => a.rules.find((f) => f.id === c) ?? r.refuse("There is no rule " + ne(c) + " on this board.", { code: "unknown_reference" }), s = (c) => c === "any" ? "any" : typeof c != "string" && !(c && typeof c == "object") ? r.refuse("Name the column the rule is about.", { code: "invalid_edit" }) : r.lane(c).id;
  if (n.kind === "remove_rule") {
    const c = u(n.rule);
    return c.kind === "write" && e.lanes.length < 2 ? r.refuse("This board is one column for its card to write in. Add a column before you remove that rule.") : l({ ...a, rev: a.rev + 1, rules: a.rules.filter((f) => f !== c) }, "Removed the rule: " + A(c, e));
  }
  if (n.kind === "set_rule") {
    const c = { ...u(n.rule), set: o };
    if (n.on !== void 0 && (c.on = n.on), n.severity !== void 0 && (c.severity = n.severity), n.max !== void 0) {
      if (!("max" in c)) return r.refuse("Only a limit takes a number.");
      c.max = n.max;
    }
    if (n.to !== void 0) {
      if (c.kind !== "path") return r.refuse("Only a path rule says where cards go.");
      c.to = n.to.map(s);
    }
    for (const f of ["floor", "onConflict", "unit", "under", "by", "drop", "mode", "types", "per", "atLeast", "rows", "cols", "questions", "show", "notes", "maxChars", "private"]) if (n[f] !== void 0) {
      if (!(f in c)) return r.refuse("That rule does not take " + f + ".");
      c[f] = n[f];
    }
    return l(
      { ...a, rev: a.rev + 1, rules: a.rules.map((f) => f.id === c.id ? c : f) },
      c.on ? "The rule now says: " + A(c, e) : "Turned off: " + A(c, e)
    );
  }
  const i = n.rule, t = x(e)?.keys ?? pe;
  if (t[i.kind] === void 0) return r.refuse("This board does not know the rule " + String(i.kind) + ".", { code: "invalid_edit" });
  const d = Object.keys(i).find((c) => !("kind severity " + t[i.kind]).split(" ").includes(c));
  if (d) return r.refuse("A " + String(i.kind) + " rule does not take " + d + ".", { code: "invalid_edit" });
  const w = { id: ye(a), kind: i.kind, on: !0, severity: i.severity ?? (S.has(i.kind) ? "warn" : "refuse"), set: o };
  for (const [c, f] of Object.entries(i))
    c === "kind" || c === "severity" || (w[c] = c === "where" || c === "into" || c === "lane" || c === "from" ? s(f) : c === "to" && Array.isArray(f) ? f.map(s) : c === "cards" && Array.isArray(f) ? f.map((h) => r.card(h).id) : c === "card" ? r.card(f).id : f);
  return l({ ...a, rev: a.rev + 1, rules: [...a.rules, w] }, "New rule: " + A(w, e));
}
function ge(e, n, o) {
  const r = Y(e), a = G(r), l = (h, m, k) => typeof k == "object" ? h.find((v) => v.id === k.id) : h.find((v) => v.id === k) ?? m.attempt(k), u = l(r.cards, a.cards, n), s = l(r.lanes, a.lanes, o);
  if (!u || !s) return { refused: { sentence: u ? "There is no such column on this board." : "There is no such card on this board.", ruleId: null, nearest: null, overridable: !1 } };
  const i = r.lanes.map((h) => h.id), t = () => r.lanes.filter((h) => h.id !== u.laneId && h.id !== s.id && R(r, u.id, h.id)).sort((h, m) => Math.abs(i.indexOf(h.id) - i.indexOf(s.id)) - Math.abs(i.indexOf(m.id) - i.indexOf(s.id)))[0]?.label ?? null, d = R(r, u.id, s.id);
  if (d) {
    const h = d === r || !r.behaviour ? null : C(r, d);
    return { ok: !0, warnings: h && "ok" in h ? h.warnings : [] };
  }
  const w = V(r, u.id, s.id) ?? "That move is not available.", c = y(r).rules.find((h) => h.on && w === xe(r, u.id, s.id, h)), f = X(r, u.id, s.id) === null;
  return { refused: { sentence: w, ruleId: c?.id ?? null, nearest: t(), overridable: f, ...c && { set: c.set } } };
}
function xe(e, n, o, r) {
  const a = { ...e, behaviour: { ...y(e), rules: [r] } }, l = C(a, { ...a, cards: a.cards.map((u) => u.id === n ? { ...u, laneId: o } : u) });
  return "refused" in l ? l.refused.sentence : null;
}
function Ae(e, n, o = {}) {
  if (!e.behaviour) return null;
  const r = N(e), a = ["How this board behaves", ...r.length ? r : ["No rules yet. Say “Let a column hold 2”."]].join(`
`), l = Math.max(12, (o.fontSize ?? L.fontSize) - 2), u = Math.max(12, Math.floor((n.width - 24) / (l * 0.55))), s = a.split(`
`).reduce((t, d) => t + Math.max(1, Math.ceil(d.length / u)), 0), i = Math.round(s * l * 1.4 + 24);
  return { options: {
    id: "rules-board",
    name: "How this board behaves",
    text: a,
    xPos: n.x,
    yPos: n.y,
    width: n.width,
    height: i,
    shapeHint: "rectangle",
    vectorPath: te(n.width, i, o.cornerRadius ?? 0),
    backgroundColor: "#f4f1e8",
    foregroundColor: o.textColor ?? L.fontColor,
    borderColor: "#b8b2a0",
    borderWidth: 1,
    borderStyle: "dashed",
    fontSize: l,
    ...o.fontFamily ? { fontFamily: o.fontFamily } : {}
  }, relationships: { associations: [] } };
}
function Se(e, n, o, r) {
  const a = e.behaviour?.rules.find((u) => u.kind === "capacity" && u.where === n);
  if (!a) return null;
  if (o !== null && (!Number.isInteger(o) || o < 1 || o > 24)) return "A column can hold from 1 to 24 cards.";
  const l = o === null ? e.behaviour.rules.filter((u) => u !== a) : e.behaviour.rules.map((u) => u === a ? { ...u, max: o, on: !0, set: r } : u);
  return { ...e, behaviour: { ...e.behaviour, rev: e.behaviour.rev + 1, rules: l } };
}
function Ee(e, n) {
  const o = y(e), r = y(n), a = JSON.stringify, l = (s) => a(s.cards.map((i) => [i.id, i.laneId]));
  if (a(o.rules) !== a(r.rules)) {
    if (r.rev <= o.rev) return "The rules changed. Save them with a new revision.";
    if (l(e) !== l(n)) return "Change the rules on their own, then move cards.";
  }
  const u = e.behaviour ? C(e, n) : null;
  return u && "refused" in u ? u.refused.sentence : null;
}
re({
  replacement: Ee,
  move: ge,
  diff: me,
  note: Ae,
  setLimit: Se,
  validate: z,
  check: C,
  laneLimit: B,
  lines: N,
  dropLane: ke,
  edit: ve
});
const g = "*slots";
function F(e, n) {
  return !!e.quiz && S.has(n);
}
function q(e, n) {
  if (!n.quiz) return [e, []];
  const o = e.rules.filter((r) => S.has(r.kind));
  return o.length ? [{ ...e, rules: e.rules.filter((r) => !S.has(r.kind)) }, o] : [e, []];
}
export {
  ve as applyRuleEdit,
  ce as behaviourContradiction,
  me as behaviourDiff,
  I as behaviourFamily,
  B as behaviourLaneLimit,
  N as behaviourLines,
  y as behaviourOf,
  C as checkBehaviour,
  ge as checkWorkshopMove,
  ke as dropLaneRules,
  ae as emptyBehaviour,
  se as maxBehaviourRules,
  ye as nextRuleId,
  Ie as ruleKindIds,
  A as ruleSentence,
  Se as setRuledLimit,
  g as slotsWhere,
  z as validateBehaviour,
  S as warnOnly
};
