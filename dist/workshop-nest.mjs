import { registerWorkshopRules as we, workshopEditKinds as Q, workshopRuleSchema as V, said as g, workshopOverrideMark as ge, workshopShedMark as Ie, workshopHasMarks as ke, workshopFreshOverride as be, applyWorkshopEdits as ee, validateWorkshop as ve, workshopReferences as xe } from "./workshop-model.mjs";
import { i as Ae, a as T, b as te, o as oe } from "./order-hqAVKycC.mjs";
const z = 6, M = (e) => /[^aeiou]y$/.test(e) ? e.slice(0, -1) + "ies" : /(?:s|sh|ch|x)$/.test(e) ? e + "es" : e + "s", $ = (e) => e.charAt(0).toUpperCase() + e.slice(1), R = (e) => (/^[aeiou]/i.test(e) ? "an " : "a ") + e, ne = (e) => e.length > 1 ? e.slice(0, -1).join(", ") + " or " + e.at(-1) : e[0] ?? "";
function j(e) {
  const r = typeof e == "string" ? e.trim().toLowerCase().replace(/\s+/g, " ") : "";
  if (!/^[a-z][a-z -]{0,23}$/.test(r)) throw new Error("A role is a word or two, such as “pile” or “opportunity”.");
  return r;
}
const ae = (e, r) => r + (e >= 1e6 ? Math.round(e / 1e5) / 10 + "M" : e >= 1e3 ? Math.round(e / 100) / 10 + "k" : String(e)), X = (e) => {
  let r = 1;
  for (; e.cards.some((t) => t.id === "card-" + r) || e.lanes.some((t) => t.id === "card-" + r); ) r++;
  return "card-" + r;
};
let x = null;
function Pe(e) {
  x = e, Object.assign(se, e.keys);
}
const D = (e, r, t) => {
  const n = typeof e == "string" ? e.replace(/\s+/g, " ").trim() : "";
  if (!n || n.length > r || /[<>\u0000-\u001f]/.test(n)) throw new Error(t);
  return n;
}, N = (e) => ({ main: e.lanes[0].id, tray: e.lanes[1].id }), b = (e, r) => r === void 0 ? void 0 : e.cards.find((t) => t.id === r);
function v(e, r, t) {
  return e.cards.filter((n) => (n.parentId ?? null) === r && (r !== null || n.laneId === t)).sort(te);
}
function W(e, r) {
  const t = [r];
  for (let n = 0; n < t.length; n++) for (const o of e.cards) o.parentId === t[n] && t.push(o.id);
  return t;
}
function B(e, r) {
  let t = 0;
  for (let n = b(e, r); n?.parentId && t <= e.cards.length; n = b(e, n.parentId)) t++;
  return t;
}
function U(e, r) {
  const t = e.cards.filter((n) => n.parentId === r);
  return t.length ? 1 + Math.max(...t.map((n) => U(e, n.id))) : 0;
}
function Ne(e, r) {
  return W(e, r).slice(1).map((t) => b(e, t)).filter((t) => !e.cards.some((n) => n.parentId === t.id));
}
function F(e, r, t) {
  const n = Ne(e, r);
  if (t === "count") return n.length;
  if (t === "sources") return new Set(n.flatMap((a) => a.source ? [a.source.toLowerCase()] : [])).size;
  const o = /* @__PURE__ */ new Map();
  for (const a of n) {
    const i = a.fields?.[t];
    if (i === void 0) continue;
    const l = a.source ? a.source.toLowerCase() : "#" + a.id;
    o.set(l, Math.max(o.get(l) ?? 0, i));
  }
  return [...o.values()].reduce((a, i) => a + i, 0);
}
const de = (e, r) => e.nest?.fields?.find((t) => t.id === r);
function Y(e, r, t) {
  if (r === "count") return t + (t === 1 ? " note" : " notes");
  if (r === "sources") return t + (t === 1 ? " customer" : " customers");
  const n = de(e, r);
  return (n?.currency ? ae(t, n.currency) : String(t)) + " " + (n?.label ?? r);
}
const K = (e, r) => (e.behaviour?.rules ?? []).filter((t) => t.on && t.kind === r), H = (e) => K(e, "rank")[0]?.by;
function ie(e, r) {
  const t = v(e, null, r), n = H(e);
  if (!n || r !== N(e).main) return t;
  const o = new Map(t.map((a) => [a.id, F(e, a.id, n)]));
  return t.sort((a, i) => o.get(i.id) - o.get(a.id) || te(a, i));
}
function J(e, r, t) {
  const n = b(e, r);
  if (!n) return null;
  const o = W(e, r), a = t.under === null ? null : b(e, t.under);
  if (a === void 0 || a && o.includes(a.id)) return null;
  const i = a ? a.laneId : t.laneId, { tray: l } = N(e);
  if (i === l && (a || o.length > 1)) return null;
  const y = (a ? v(e, a.id) : v(e, null, i)).filter((u) => u.id !== r);
  let c = t.before === null ? y.length : y.findIndex((u) => u.id === t.before);
  c < 0 && (c = y.length);
  const m = a ? v(e, a.id) : v(e, null, i);
  if ((n.parentId ?? null) === (a?.id ?? null) && n.laneId === i && m.indexOf(n) === c) return e;
  const s = y[c - 1]?.order, d = y[c]?.order;
  let p = /* @__PURE__ */ new Map(), h;
  if ((c === 0 || s) && (c === y.length || d) && (!s || !d || s < d)) h = T(s, d);
  else {
    const u = oe(y.length + 1);
    y.forEach((w, k) => p.set(w.id, u[k < c ? k : k + 1])), h = u[c];
  }
  const f = e.cards.map((u) => {
    if (u.id === r) {
      const I = { ...u, laneId: i, order: h };
      return a ? I.parentId = a.id : delete I.parentId, I;
    }
    const w = p.get(u.id), k = o.includes(u.id) ? i : u.laneId;
    return w || k !== u.laneId ? { ...u, laneId: k, ...w && { order: w } } : u;
  });
  return le({ ...e, cards: f });
}
function le(e) {
  var n;
  const r = {}, t = /* @__PURE__ */ new Map();
  for (const o of e.cards) (r[n = o.parentId ?? "#" + o.laneId] ?? (r[n] = [])).push(o);
  for (const o of Object.values(r)) if (o.some((a) => a.order?.length > 16)) {
    const a = oe(o.length);
    o.sort(te).forEach((i, l) => t.set(i.id, a[l]));
  }
  return t.size ? { ...e, cards: e.cards.map((o) => t.has(o.id) ? { ...o, order: t.get(o.id) } : o) } : e;
}
function _e(e) {
  if (e.lanes.length !== 2) return "A nested board has two areas: the board and a tray for cards not placed yet.";
  const { tray: r } = N(e), t = new Set((e.nest?.fields ?? []).map((o) => o.id));
  if (e.nest?.layout === "matrix" && !x) return "A 2 by 2 needs its rules loaded.";
  const n = H(e);
  if (n && n !== "count" && n !== "sources" && !t.has(n)) return "Cards on this board carry no " + n + ", so piles can’t rank by it.";
  for (const o of e.cards) {
    if (o.parentId !== void 0) {
      const i = b(e, o.parentId);
      if (!i) return g(o.label) + " sits under a card that is no longer on the board.";
      if (i.laneId !== o.laneId) return g(o.label) + " is in another area than the card it sits under.";
      if (o.laneId === r) return e.lanes[1].label + " holds loose cards: nothing sits under another there.";
      if (B(e, o.id) > Math.min(z, e.cards.length)) return "Cards nest up to " + z + " levels deep, and never under themselves.";
    }
    if (Object.keys(o.fields ?? {}).find((i) => !t.has(i))) return g(o.label) + " has a number this board has no field for.";
  }
  return x?.validate(e) ?? null;
}
function re(e, r) {
  const t = e.severity === "warn" ? " (a warning only)" : "";
  let n = "";
  switch (e.kind) {
    case "nests":
      n = $(M(e.role)) + " sit under " + ne(e.under.map(R));
      break;
    case "children":
      n = e.role ? $(R(e.role)) + " holds at most " + e.max : "A card holds at most " + e.max + " under it";
      break;
    case "depth":
      n = e.max === 1 ? "Cards nest one level deep" : "Cards nest up to " + e.max + " levels deep";
      break;
    case "rank":
      n = "Piles rank by " + (e.by === "count" ? "number of notes" : e.by === "sources" ? "number of customers" : de(r, e.by)?.label ?? e.by);
      break;
    case "emptyDrop":
      n = "A card let go in empty space " + (e.drop === "new-pile" ? "starts a new pile" : "goes to " + r.lanes[1].label);
      break;
    default:
      n = (x?.sentence(e, r) ?? e.kind).replace(/\.$/, "");
  }
  return n + t + ".";
}
const Z = ["nests", "depth", "children"];
function L(e, r) {
  const t = (e.behaviour?.rules ?? []).filter((c) => c.on && Z.includes(c.kind)).sort((c, m) => Z.indexOf(c.kind) - Z.indexOf(m.kind)), n = [];
  if (!t.length) return x?.check(e, r, n) ?? { ok: !0, warnings: n };
  const o = new Map(e.cards.map((c) => [c.id, c])), { tray: a } = N(r), i = ke(e, r), l = r.cards.filter((c) => {
    const m = o.get(c.id);
    return i && be(e, c) ? !1 : c.laneId !== a && (!m || m.parentId !== c.parentId || m.laneId !== c.laneId || m.role !== c.role);
  }), y = (c, m) => c.cards.filter((s) => s.parentId === m).length;
  for (const c of t) {
    let m = null;
    if (c.kind === "nests") {
      const s = l.find((d) => d.role === c.role && !c.under.includes(b(r, d.parentId)?.role ?? ""));
      s && (m = { sentence: s.parentId === void 0 && c.severity !== "warn" ? Me(c, r) : re({ ...c, severity: "refuse" }, e), card: s });
    } else if (c.kind === "depth") {
      const s = l.find((d) => B(r, d.id) + U(r, d.id) > c.max);
      s && (m = { sentence: re({ ...c, severity: "refuse" }, e) + " " + s.label + " would be " + (B(r, s.id) + U(r, s.id)) + " deep.", card: s });
    } else if (c.kind === "children")
      for (const s of l) {
        const d = b(r, s.parentId);
        if (!d || c.role && d.role !== c.role) continue;
        const p = y(e, d.id), h = y(r, d.id);
        if (h > c.max && h > p) {
          m = { sentence: d.label + " holds " + c.max + ". It has " + p + ".", card: s };
          break;
        }
      }
    if (m) {
      if (c.severity === "warn") {
        n.push(m.sentence);
        continue;
      }
      return { refused: { sentence: m.sentence, ruleId: c.id, set: c.set, cardId: m.card.id, laneId: m.card.laneId } };
    }
  }
  return x?.check(e, r, n) ?? { ok: !0, warnings: n };
}
function Me(e, r) {
  const { main: t } = N(r), n = r.cards.filter((i) => e.under.includes(i.role ?? "")), o = n.find((i) => i.laneId === t);
  if (o) return $(M(e.role)) + " sit under " + ne(e.under.map(R)) + ". Put it under " + o.label + ".";
  const a = r.lanes[0].label;
  return n.length ? "Put " + n[0].label + " in " + a + " first: " + M(e.role) + " sit under it." : "Put " + ne(e.under.map(R)) + " in " + a + " first: " + M(e.role) + " sit under one.";
}
function Ce(e) {
  const r = e.filter((o) => o.kind === "nests" && o.on && o.severity === "refuse"), t = /* @__PURE__ */ new Map(), n = (o, a) => {
    if (t.has(o)) return t.get(o);
    const i = r.find((y) => y.role === o);
    if (!i) return 0;
    if (a.includes(o)) return 1 / 0;
    const l = 1 + Math.min(...i.under.map((y) => n(y, [...a, o])));
    return a.length || t.set(o, l), l;
  };
  for (const o of r) t.set(o.role, n(o.role, []));
  return t;
}
function Ee(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const a of e.rules) {
    if (!(a.kind in ce)) continue;
    const i = a.kind + ":" + (a.kind === "nests" ? a.role : a.kind === "children" ? a.role ?? "" : "");
    if (t.has(i))
      return a.kind === "nests" ? "There is already a rule for where " + M(a.role) + " sit. Change that one instead." : "There is already a rule like that on this board. Change that one instead.";
    t.add(i);
  }
  const n = Ce(e.rules), o = e.rules.find((a) => a.kind === "depth" && a.on && a.severity === "refuse");
  for (const [a, i] of n) {
    if (i === 1 / 0) return $(M(a)) + " could never be placed: what they sit under would have to sit under them first.";
    if (o && i > o.max) return $(M(a)) + " sit " + i + " levels down, but cards nest only " + o.max + " deep.";
  }
  return x?.contradiction(e, r) ?? null;
}
const ce = { nests: "role under", children: "max role", depth: "max", rank: "by", emptyDrop: "drop" }, se = { ...ce };
function Oe(e, r, t) {
  const n = Object.keys(e).find((i) => !["id", "on", "severity", "set", "kind", ...se[e.kind].split(" ")].includes(i));
  if (n) throw new Error("A " + e.kind + " rule does not take " + n + ".");
  const o = (i, l, y) => {
    if (typeof i != "number" || !Number.isInteger(i) || i < 1 || i > l) throw new Error(y);
    return i;
  };
  switch (e.kind) {
    case "nests": {
      const i = j(e.role);
      if (!Array.isArray(e.under) || e.under.length < 1 || e.under.length > 4) throw new Error("Say what " + M(i) + " sit under.");
      const l = [...new Set(e.under.map(j))];
      if (l.includes(i)) throw new Error($(M(i)) + " can’t sit only under " + M(i) + ".");
      return { ...r, kind: "nests", role: i, under: l };
    }
    case "children": {
      const i = { ...r, kind: "children", max: o(e.max, 40, "A card holds from 1 to 40 cards under it.") };
      return e.role !== void 0 && (i.role = j(e.role)), i;
    }
    case "depth":
      return { ...r, kind: "depth", max: o(e.max, z, "Cards nest from 1 to " + z + " levels deep.") };
    case "rank":
      if (typeof e.by != "string" || !/^[a-z0-9-]{1,20}$/.test(e.by)) throw new Error("Piles rank by number of notes, number of customers, or a number field this board has.");
      return { ...r, kind: "rank", by: e.by };
    case "emptyDrop":
      if (e.drop !== "new-pile" && e.drop !== "unsorted") throw new Error("A card let go in empty space starts a new pile or goes to " + t.lanes[1].label + ".");
      return { ...r, kind: "emptyDrop", drop: e.drop };
  }
  const a = x?.read(e, r, t);
  if (a) return a;
  throw new Error("This board does not know the rule " + String(e.kind) + ".");
}
const Te = {
  keys: se,
  read: (e, r, t) => Oe(e, r, t),
  sentence: re,
  contradiction: Ee,
  check: L,
  builtIn: (e) => [e.lanes[1].label + " holds cards not placed yet: no rule applies there."]
}, ue = (e, r) => !e.behaviour || !("refused" in L(e, r));
function fe(e, r) {
  if (!b(e, r)) return [];
  const n = [], o = new Set(W(e, r)), a = U(e, r), i = [null, ...e.cards.filter((l) => !o.has(l.id) && l.laneId === N(e).main && B(e, l.id) + 1 + a <= z)];
  for (const l of e.lanes) for (const y of i) {
    if (y && l.id !== y.laneId) continue;
    const c = (y ? v(e, y.id) : v(e, null, l.id)).filter((m) => m.id !== r);
    for (let m = 0; m <= c.length; m++) {
      const s = { laneId: l.id, under: y?.id ?? null, before: c[m]?.id ?? null }, d = J(e, r, s);
      d && (d === e || ue(e, d)) && n.push({ spot: s, next: d });
    }
  }
  return n;
}
function Fe(e, r) {
  const t = b(e, r);
  if (!t) return null;
  const n = K(e, "emptyDrop")[0], { main: o, tray: a } = N(e), i = n?.drop ?? (e.nest?.layout === "clusters" ? "new-pile" : null);
  if (!i) return null;
  let l;
  if (i === "unsorted") l = t.laneId === a ? null : J(e, r, { laneId: a, under: null, before: null });
  else {
    if (e.cards.some((c) => c.parentId === r)) return null;
    const y = ee(e, [{ kind: "start_pile", card: { id: r } }]);
    l = "refused" in y ? null : y.workshop;
  }
  return l && l !== e && ue(e, l) ? l : null;
}
const Se = (e) => (x?.drags(e) ?? "") + JSON.stringify([
  e.nest?.layout,
  H(e),
  K(e, "emptyDrop")[0]?.kind && K(e, "emptyDrop")[0].drop,
  ie(e, N(e).main).map((r) => r.id),
  e.cards.map((r) => fe(e, r.id).map(({ spot: t }) => t.under ?? t.laneId).filter((t, n, o) => o.indexOf(t) === n))
]);
function pe(e, r) {
  let t = r;
  for (let n = 0; n < 12 && !b(e, t); n++) {
    const o = e.nest?.aliases?.find(([a]) => a === t)?.[1];
    if (!o) return null;
    t = o;
  }
  return b(e, t) ? t : null;
}
function Be(e, r, t) {
  const n = ve(e), o = xe(n), a = (u) => typeof u == "object" ? b(n, pe(n, u.id) ?? "") : b(n, u) ?? o.cards.attempt(u) ?? void 0, i = a(r), l = t.under === void 0 ? null : a(t.under);
  if (!i || l === void 0) return { refused: { sentence: "There is no such card on this board.", ruleId: null, nearest: null, overridable: !1 } };
  const y = { kind: "nest_card", card: { id: i.id }, ...l ? { under: { id: l.id } } : t.lane ? { lane: t.lane } : {} }, c = ee(n, [y]);
  if (!("refused" in c)) {
    const u = L(n, c.workshop);
    return { ok: !0, warnings: "warnings" in u ? u.warnings : [] };
  }
  const m = c.refused.reason, s = (n.behaviour?.rules ?? []).find((u) => {
    if (!u.on) return !1;
    const w = { ...n, behaviour: { ...n.behaviour, rules: [{ ...u, severity: "refuse" }] } }, k = ee(w, [y]);
    return "refused" in k && k.refused.reason === m;
  }), d = new Set(fe(n, i.id).flatMap(({ spot: u }) => u.under ? [u.under] : [])), h = (l ? [...v(n, l.id), ...l.parentId ? v(n, l.parentId) : v(n, null, l.laneId)] : []).find((u) => d.has(u.id) && u.id !== i.parentId)?.label ?? null, f = c.refused.overridable === !0;
  return { refused: { sentence: m, ruleId: s?.id ?? null, nearest: h, overridable: f, ...s && { set: s.set } } };
}
const _ = (e) => ({ type: "ref", of: "card", about: e }), O = (e, r, t = !1) => ({ type: "text", max: e, about: r, ...t && { optional: t } }), A = ["nest"];
function De(e) {
  const r = (t) => Q.find((n) => n.kind === t);
  for (const t of e.kinds) Q.some((n) => n.kind === t.kind) || Q.push(t);
  for (const [t, n] of Object.entries(e.boards)) for (const o of n) {
    const a = r(t);
    a.boards.includes(o) || (a.boards.push(o), delete a.refusals[o]);
  }
  for (const [t, n] of Object.entries(e.fields)) Object.assign(r(t).fields, n);
  V.kinds.push(...e.rules.kinds.filter((t) => !V.kinds.includes(t))), Object.assign(V.keys, e.rules.keys);
}
De({
  kinds: [
    {
      kind: "nest_card",
      summary: "Nest board: put a card under another (under), at the top of an area (lane), before a sibling (before). The cards under it come with it.",
      intent: !0,
      fields: {
        card: _("The card."),
        under: { ..._("The card it goes under."), optional: !0 },
        lane: { type: "ref", of: "lane", optional: !0, about: "The area it goes to the top of." },
        before: { ..._("The sibling it goes before. Left out, last."), optional: !0 },
        override: { type: "flag", optional: !0, about: "True to nest it anyway when a rule refuses it (a role, a depth, a parent’s limit), once the person agreed to break that rule. The card shows who moved it anyway and when." }
      },
      boards: A,
      refusals: {}
    },
    {
      kind: "start_pile",
      summary: "Nest board: start a new pile with this card in it.",
      intent: !0,
      fields: { card: _("The card."), label: O(80, "The pile’s name. Left out, “New pile”.", !0) },
      boards: A,
      refusals: {}
    },
    {
      kind: "merge_cards",
      summary: "Nest board: merge a card into another. What was under it goes under that one; a drop still on its way lands there too.",
      intent: !1,
      fields: { card: _("The card that goes."), into: _("The card it merges into.") },
      boards: A,
      refusals: {}
    },
    {
      kind: "set_role",
      summary: "Nest board: say what a card is (pile, outcome, opportunity, solution, cause, action…).",
      intent: !1,
      fields: { card: _("The card."), role: O(24, "A word or two.") },
      boards: A,
      refusals: {}
    },
    {
      kind: "set_source",
      summary: "Nest board: say who a card came from (a customer, an interview).",
      intent: !1,
      fields: { card: _("The card."), source: O(60, "Who said it.") },
      boards: A,
      refusals: {}
    },
    {
      kind: "add_field",
      summary: "Nest board: add a number field cards can carry (ARR, seats…). Up to 4.",
      intent: !1,
      fields: {
        label: O(20, "Its name."),
        currency: { type: "choice", values: ["$", "€", "£"], optional: !0, about: "A money field’s sign." },
        flag: { type: "flag", optional: !0, about: "A yes/no field (contractor…): cards carry 1 for yes." }
      },
      boards: A,
      refusals: {}
    },
    {
      kind: "set_field",
      summary: "Nest board: set (or with null clear) a card’s number in a field.",
      intent: !1,
      fields: { card: _("The card."), field: O(20, "The field, by id or name."), value: { type: "integer", min: 0, max: 1e9, nullable: !0, about: "A whole number, or null." } },
      boards: A,
      refusals: {}
    },
    {
      kind: "set_layout",
      summary: "Nest board: draw it as piles or as a tree (a phone shows an outline).",
      intent: !1,
      fields: { layout: { type: "choice", values: ["clusters", "tree"], about: "clusters or tree." } },
      boards: A,
      refusals: {}
    }
  ],
  boards: { add_rule: A, set_rule: A, remove_rule: A },
  fields: {
    set_rule: {
      under: { type: "refs", of: "card", min: 1, max: 4, optional: !0, about: "Nest board: the roles a role may sit under (words, such as opportunity)." },
      by: O(20, "Nest board: what piles rank by: count, sources, or a number field.", !0),
      drop: { type: "choice", values: ["new-pile", "unsorted"], optional: !0, about: "Nest board: where a far drop goes." }
    },
    add_card: { under: { ..._("Nest board: the card it goes under."), optional: !0 }, role: O(24, "Nest board: what it is.", !0), source: O(60, "Nest board: who said it.", !0) }
  },
  rules: {
    kinds: ["nests", "children", "depth", "rank", "emptyDrop"],
    keys: {
      role: { type: "string", minLength: 1, maxLength: 24 },
      under: { type: "array", items: { type: "string", maxLength: 24 }, minItems: 1, maxItems: 4 },
      max: { type: "integer", minimum: 1, maximum: 40 },
      by: { type: "string", maxLength: 20 },
      drop: { enum: ["new-pile", "unsorted"] }
    }
  }
});
function he(e, r) {
  const t = r === void 0 ? null : e.cards.find((o) => o.id === r) ?? null, n = ye(e, t);
  return n && /^[a-z][a-z ]{0,30}$/.test(n) ? n : e.nest?.layout === "matrix" ? "idea" : e.nest?.layout === "clusters" ? "note" : "card";
}
function ye(e, r) {
  return r ? (e.behaviour?.rules ?? []).find((n) => n.kind === "nests" && n.under.includes(r.role ?? ""))?.role ?? (r.role === "pile" ? "note" : void 0) : void 0;
}
const P = (e, r, t) => T(v(e, r, t).at(-1)?.order ?? null, null);
function je(e, r, t) {
  const n = e, { main: o, tray: a } = N(n), i = n.lanes[1].label, l = (s, d, p) => t.settle(le(s), d, p), y = x?.edit(n, r, t, l);
  if (y) return y;
  const c = (s) => {
    if (typeof s == "object" && !b(n, s.id)) {
      const d = pe(n, s.id);
      if (d) return b(n, d);
    }
    return t.card(s);
  }, m = (s, d) => {
    const p = J(n, s.id, d);
    return p || (d.under && W(n, s.id).includes(d.under) && t.refuse("A card can’t go under itself or a card under it.", { cardId: s.id, laneId: s.laneId }), t.refuse(i + " holds loose cards. Move what is under " + g(s.label) + " first.", { cardId: s.id, laneId: d.laneId })), l(p, d.laneId, s.id);
  };
  switch (r.kind) {
    case "add_card": {
      const s = n.nest?.layout === "matrix" ? n.lanes[1] : t.lane(r.lane), d = r.under === void 0 ? null : c(r.under), p = r.label?.replace(/\s+/g, " ").trim() || "New " + he(n, d?.id);
      d && s.id === a && t.refuse(i + " holds loose cards: nothing sits under another there.", { laneId: s.id });
      const h = r.role === void 0 ? ye(n, d) : j(r.role), f = { id: X(n), label: p, laneId: d?.laneId ?? s.id, ...h && { role: h }, ...d?.owner && { owner: d.owner }, ...r.source && { source: D(r.source, 60, "Say who said it in plain words.") } };
      if (!d && s.id === o && n.nest?.layout === "clusters" && r.role === void 0) {
        if ((K(n, "emptyDrop")[0]?.drop ?? "new-pile") === "unsorted") {
          const S = l({ ...n, cards: [...n.cards, { ...f, laneId: a, order: P(n, null, a) }] }, a);
          return t.done(S, "Added " + g(p) + " to " + g(i) + ".", { laneId: a, cardId: f.id });
        }
        const k = { id: f.id, label: "New pile", laneId: o, role: "pile", order: P(n, null, o) }, I = { ...f, id: X({ ...n, cards: [...n.cards, k] }), parentId: k.id, role: h ?? "note", order: T(null, null) }, C = l({ ...n, cards: [...n.cards, k, I] }, o);
        return t.done(C, "Added " + g(p) + " to a new pile.", { laneId: o, cardId: I.id });
      }
      d && (f.parentId = d.id), f.order = P(n, d?.id ?? null, f.laneId);
      const u = l({ ...n, cards: [...n.cards, f] }, f.laneId);
      return t.done(u, "Added " + g(p) + " to " + g(d?.label ?? n.lanes.find((w) => w.id === f.laneId).label) + ".", { laneId: f.laneId, cardId: f.id });
    }
    case "nest_card": {
      const s = t.card(r.card), d = r.under === void 0 ? null : c(r.under), p = d?.laneId ?? (r.lane === void 0 ? s.laneId : t.lane(r.lane).id), h = r.before === void 0 ? null : t.card(r.before).id;
      let f = m(s, { laneId: p, under: d?.id ?? null, before: h });
      if (f === n) return t.done(n, g(s.label) + " is there already.", { laneId: p, cardId: s.id });
      const u = d ? "under " + g(d.label) : p === a ? "to " + g(i) : "to the top of " + g(n.lanes[0].label), w = r.override === !0 ? L(n, f) : null, k = w && "refused" in w ? ge(s, w.refused.sentence, t.who ?? { by: "an agent", at: (/* @__PURE__ */ new Date()).toISOString() }, { parentId: s.parentId ?? null }) : null;
      return f = k ? { ...f, cards: f.cards.map((I) => {
        if (I.id !== s.id) return I;
        const { override: C, ...S } = I;
        return { ...S, override: k };
      }) } : Ie(n, f, s.id), f = l(f, p, s.id), t.done(f, "Moved " + g(s.label) + " " + u + (k ? " anyway. " + k.sentence : "."), { laneId: p, cardId: s.id });
    }
    case "start_pile": {
      const s = t.card(r.card);
      n.cards.some((u) => u.parentId === s.id) && t.refuse(g(s.label) + " has cards under it already.", { cardId: s.id, laneId: s.laneId });
      const d = r.label === void 0 ? "New pile" : D(r.label, 80, "Name the pile in plain words."), p = { id: X(n), label: d, laneId: o, role: "pile", order: P(n, null, o) }, h = n.cards.map((u) => {
        if (u.id !== s.id) return u;
        const w = { ...u, laneId: o, parentId: p.id, order: T(null, null) };
        return (!w.role || w.role === "pile") && (w.role = "note"), w;
      }), f = l({ ...n, cards: [...h, p] }, o, s.id);
      return t.done(f, "Started a new pile, " + g(d) + ", with " + g(s.label) + " in it.", { laneId: o, cardId: p.id });
    }
    case "merge_cards": {
      const s = t.card(r.card), d = t.card(r.into);
      s.id === d.id && t.refuse("Name two different cards to merge.", { cardId: s.id, laneId: s.laneId }), W(n, s.id).includes(d.id) && t.refuse(g(d.label) + " is under " + g(s.label) + ", so it can’t take it in.", { cardId: s.id, laneId: s.laneId }), (d.laneId === a || s.laneId === a) && t.refuse("Merge cards on the board, not in " + g(i) + ".", { cardId: s.id, laneId: a });
      const p = v(n, s.id);
      let h = v(n, d.id).at(-1)?.order ?? null;
      const f = new Map(p.map((I) => (h = T(h, null), [I.id, h]))), u = [...(n.nest.aliases ?? []).map(([I, C]) => [I, C === s.id ? d.id : C]), [s.id, d.id]].slice(-12), w = n.cards.filter((I) => I.id !== s.id).map((I) => f.has(I.id) ? { ...I, parentId: d.id, order: f.get(I.id) } : I), k = l({ ...n, nest: { ...n.nest, aliases: u }, cards: w }, d.laneId, d.id);
      return t.done(k, "Merged " + g(s.label) + " into " + g(d.label) + (p.length ? ": " + p.length + (p.length === 1 ? " card" : " cards") + " moved." : "."), { laneId: d.laneId, cardId: d.id });
    }
    case "remove_card": {
      const s = t.card(r.card), d = v(n, s.id), p = (w) => {
        let k = !1, I = v(n, s.parentId ?? null, s.laneId).at(-1)?.order ?? null, C = v(n, null, a).at(-1)?.order ?? null;
        const S = new Map(d.map((E) => {
          const q = (w || !s.parentId) && !n.cards.some((G) => G.parentId === E.id);
          return k || (k = q), [E.id, q ? { laneId: a, order: C = T(C, null) } : { laneId: s.laneId, order: I = T(I, null), ...s.parentId && { parentId: s.parentId } }];
        })), me = n.cards.flatMap((E) => E.id === s.id ? [] : S.has(E.id) ? [(({ parentId: q, ...G }) => ({ ...G, ...S.get(E.id) }))(E)] : [E]);
        return { board: { ...n, cards: me }, tidy: k };
      };
      let h = p(!1);
      if (s.parentId && n.behaviour && "refused" in L(n, h.board)) {
        const w = p(!0);
        "refused" in L(n, w.board) || (h = w);
      }
      const { tidy: f } = h, u = l(h.board, s.laneId);
      return t.done(u, "Removed " + g(s.label) + "." + (d.length ? f ? " What was in it went to " + g(i) + "." : " What was under it moved up." : ""), { laneId: s.laneId, cardId: s.id });
    }
    case "set_role": {
      const s = t.card(r.card);
      let d = "";
      try {
        d = j(r.role);
      } catch (h) {
        t.refuse(h.message, { cardId: s.id, laneId: s.laneId });
      }
      const p = l({ ...n, cards: n.cards.map((h) => h.id === s.id ? { ...h, role: d } : h) }, s.laneId, s.id);
      return t.done(p, g(s.label) + " is " + R(d) + " now.", { laneId: s.laneId, cardId: s.id });
    }
    case "set_source": {
      const s = t.card(r.card);
      let d = "";
      try {
        d = D(r.source, 60, "Say who said it in plain words.");
      } catch (h) {
        t.refuse(h.message, { cardId: s.id });
      }
      const p = l({ ...n, cards: n.cards.map((h) => h.id === s.id ? { ...h, source: d } : h) }, s.laneId, s.id);
      return t.done(p, g(s.label) + " came from " + d + ".", { laneId: s.laneId, cardId: s.id });
    }
    case "add_field": {
      const s = n.nest.fields ?? [];
      let d = "";
      try {
        d = D(r.label, 20, "Name the field in a word or two.");
      } catch (f) {
        t.refuse(f.message);
      }
      const p = d.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 20) || "field";
      s.some((f) => f.id === p || f.label.toLowerCase() === d.toLowerCase()) && t.refuse("Cards already carry " + d + "."), s.length >= 4 && t.refuse("Cards carry up to 4 number fields.");
      const h = l({ ...n, nest: { ...n.nest, fields: [...s, { id: p, label: d, ...r.currency && { currency: r.currency }, ...r.flag && { flag: !0 } }] } });
      return t.done(h, "Cards can carry " + d + (r.flag ? " (yes or no)" : "") + " now.");
    }
    case "set_field": {
      const s = t.card(r.card), d = (n.nest.fields ?? []).find((f) => f.id === r.field || f.label.toLowerCase() === String(r.field).toLowerCase());
      d || t.refuse("Cards on this board carry no " + r.field + ". Add it as a field first.", { code: "unknown_reference", cardId: s.id }), r.value !== null && (!Number.isInteger(r.value) || r.value < 0 || r.value > 1e9) && t.refuse("A number field takes a whole number from 0.", { cardId: s.id });
      const p = n.cards.map((f) => {
        if (f.id !== s.id) return f;
        const u = { ...f.fields };
        r.value === null ? delete u[d.id] : u[d.id] = r.value;
        const w = { ...f, fields: u };
        return Object.keys(u).length || delete w.fields, w;
      }), h = l({ ...n, cards: p }, s.laneId, s.id);
      return t.done(h, g(s.label) + (r.value === null ? " has no " + d.label + " now." : "’s " + d.label + " is " + (d.currency ? ae(r.value, d.currency) : r.value) + "."), { laneId: s.laneId, cardId: s.id });
    }
    case "set_layout": {
      r.layout !== "clusters" && r.layout !== "tree" && t.refuse("A nested board is drawn as piles or as a tree.", { code: "invalid_edit" });
      const s = l({ ...n, nest: { ...n.nest, layout: r.layout } });
      return t.done(s, r.layout === "tree" ? "Drawn as a tree." : "Drawn as piles.");
    }
  }
  return null;
}
function Le(e, r) {
  const t = x?.cardText(e, r);
  if (t != null) return t;
  if (e.cards.some((n) => n.parentId === r.id) || r.role === "pile") {
    const n = [Y(e, "count", F(e, r.id, "count"))];
    if (e.nest?.layout === "clusters") {
      const o = F(e, r.id, "sources");
      o && n.push(Y(e, "sources", o));
      const a = H(e);
      a && a !== "count" && a !== "sources" && n.push(Y(e, a, F(e, r.id, a)));
    }
    return r.label + `
` + n.join(" · ");
  }
  return r.source ? r.label + `
— ` + r.source : r.label;
}
function $e(e) {
  if (e === void 0) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A card’s numbers are a list of fields.");
  const r = {};
  for (const [t, n] of Object.entries(e)) {
    if (!/^[a-z0-9-]{1,20}$/.test(t) || typeof n != "number" || !Number.isInteger(n) || n < 0 || n > 1e9) throw new Error("A card’s number is a whole number from 0.");
    r[t] = n;
  }
  return Object.keys(r).length ? r : void 0;
}
function ze(e, r) {
  const t = JSON.stringify, n = (o) => t(o.cards.map((a) => [a.id, a.laneId, a.parentId, a.order, a.role]));
  return t(e.behaviour?.rules) !== t(r.behaviour?.rules) && n(e) !== n(r) ? "Change the rules on their own, then move cards." : null;
}
const Re = {
  kind: "nest",
  cards: [40, "A nested board holds up to 40 cards."],
  rulebook: Te,
  drags: Se,
  fixed: ze,
  order: (e, r) => ie(e, r).map((t) => t.id),
  readCard(e, r, t) {
    if (e.parentId !== void 0 && (r.parentId = t.id(e.parentId)), e.role !== void 0 && (r.role = j(e.role)), e.order !== void 0) {
      if (!Ae(e.order)) throw new Error("A card’s place is a short key.");
      r.order = e.order;
    }
    e.source !== void 0 && (r.source = D(e.source, 60, "Say who said it in plain words."));
    const n = $e(e.fields);
    if (n && (r.fields = n), x) x.readCard(e, r, t);
    else if (e.owner !== void 0) throw new Error("This board needs its rules loaded.");
  },
  readBoard(e, r, t) {
    const n = e.nest;
    if (!n || typeof n != "object" || Array.isArray(n)) throw new Error("A nested board says how it is drawn.");
    if (n.layout !== "clusters" && n.layout !== "tree" && n.layout !== "matrix") throw new Error("A nested board is drawn as piles, as a tree or as a 2 by 2.");
    const o = { layout: n.layout };
    if (n.fields !== void 0) {
      if (!Array.isArray(n.fields) || n.fields.length > 4) throw new Error("Cards carry up to 4 number fields.");
      if (o.fields = n.fields.map((a) => {
        const i = a ?? {};
        if (typeof i.id != "string" || !/^[a-z0-9-]{1,20}$/.test(i.id)) throw new Error("A field’s id is a short slug.");
        const l = { id: i.id, label: D(i.label, 20, "Name the field in a word or two.") };
        if (i.currency !== void 0) {
          if (i.currency !== "$" && i.currency !== "€" && i.currency !== "£") throw new Error("A money field’s sign is $, € or £.");
          l.currency = i.currency;
        }
        if (i.flag !== void 0) {
          if (i.flag !== !0 || i.currency !== void 0) throw new Error("A yes/no field is a flag, never money.");
          l.flag = !0;
        }
        return l;
      }), new Set(o.fields.map((a) => a.id)).size !== o.fields.length) throw new Error("Duplicate field.");
    }
    if (n.aliases !== void 0) {
      if (!Array.isArray(n.aliases) || n.aliases.length > 12) throw new Error("A board keeps up to 12 merged cards’ new homes.");
      o.aliases = n.aliases.map((a) => {
        if (!Array.isArray(a) || a.length !== 2) throw new Error("A merged card’s new home is a pair of ids.");
        return [t.id(a[0]), t.id(a[1])];
      });
    }
    if (x) x.readBoard(n, o, t);
    else if (n.axes !== void 0 || n.owners !== void 0) throw new Error("This board needs its rules loaded.");
    r.nest = o;
  },
  validate: _e,
  planMove(e, r, t) {
    const n = b(e, r);
    return !n || !e.lanes.some((o) => o.id === t) ? null : n.laneId === t && !n.parentId ? e : J(e, r, { laneId: t, under: null, before: null });
  },
  refusal(e, r, t) {
    const n = b(e, r);
    return n && t === N(e).tray && e.cards.some((o) => o.parentId === r) ? e.lanes[1].label + " holds loose cards. Move what is under " + g(n.label) + " first." : null;
  },
  caption(e, r) {
    const t = x?.caption(e, r);
    if (t) return t;
    const n = e.cards.filter((a) => a.laneId === r).length;
    if (r === N(e).tray) return n ? n + " not placed yet" : "Nothing waiting";
    const o = v(e, null, r).length;
    return e.nest?.layout === "clusters" ? o + (o === 1 ? " pile" : " piles") + " · " + (n - o) + (n - o === 1 ? " note" : " notes") : n + (n === 1 ? " card" : " cards");
  },
  cardText: Le,
  noteText: (e, r) => r.label,
  fromNote: (e, r, t) => ({ label: (r.replace(/\s+/g, " ").trim() || t).slice(0, 80) }),
  newCard: he,
  renamed: (e, r, t) => ({ label: t.replace(/\s+/g, " ").trim(), edits: [] }),
  edit: je
};
we(Re);
export {
  te as byOrder,
  L as checkNest,
  Be as checkNestMove,
  De as extend,
  Ae as isOrderKey,
  pe as nestAlias,
  N as nestAreas,
  Le as nestCardText,
  B as nestDepth,
  Se as nestDrags,
  Fe as nestEmptyDrop,
  Te as nestFamily,
  v as nestKids,
  fe as nestLegal,
  F as nestMeasure,
  Y as nestMeasureWords,
  J as nestPlace,
  ie as nestRoots,
  Re as nestRules,
  re as nestSentence,
  W as nestSubtree,
  T as orderBetween,
  oe as orderKeys,
  Pe as registerNestPlus,
  j as roleOf,
  le as tidyKeys,
  _e as validateNest
};
