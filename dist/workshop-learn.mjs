import { readTallyShow as he, tallyAses as pe, axisAnswerCards as _, tallyAnswered as me, isPipeline as H, pipelineLimits as D, freeOfPaths as we, i as X, laterQuestionTypes as ee, g as R, h as d, quizLimits as q, j as v, o as k, k as j, w as F, m as O, quizAnswerRule as Q, quizResponseTags as ge, readPlacements as te, revealAfters as ye, learnRuleLimits as T, n as Ae } from "./workshop-model.mjs";
import { i as ke, b as ne, o as be, a as ve } from "./order-hqAVKycC.mjs";
const xe = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Me(e, t) {
  return e.scale === "log" ? (Math.log10(t) - Math.log10(e.min)) / (Math.log10(e.max) - Math.log10(e.min)) : (t - e.min) / (e.max - e.min);
}
function qe(e, t) {
  const n = Math.min(1, Math.max(0, t));
  return e.scale === "log" ? 10 ** (Math.log10(e.min) + n * (Math.log10(e.max) - Math.log10(e.min))) : e.min + n * (e.max - e.min);
}
function Oe(e, t, n) {
  let s = Math.min(e.max, Math.max(e.min, t));
  if (n && n > 0) {
    if (e.scale === "log") {
      const a = 10 ** Math.floor(Math.log10(s));
      s = Math.round(s / a / n) * n * a;
    } else
      s = e.min + Math.round((s - e.min) / n) * n;
    s = Math.min(e.max, Math.max(e.min, s));
  }
  return Number(s.toPrecision(12));
}
function Z(e) {
  const t = Math.abs(e), n = (s, a) => Number(s.toPrecision(3)) + a;
  return t >= 1e12 ? n(e / 1e12, " trillion") : t >= 1e9 ? n(e / 1e9, " billion") : t >= 1e6 ? n(e / 1e6, " million") : t >= 1e4 ? Math.round(e).toLocaleString("en-US") : String(Number(e.toPrecision(4)));
}
function Se(e, t) {
  if (e.unit === "year") return String(Math.round(t));
  if (e.unit === "month") {
    const n = Math.round(t);
    return xe[(n % 12 + 12) % 12] + " " + Math.floor(n / 12);
  }
  return e.unit === "day" ? new Date(Math.round(t) * 864e5).toISOString().slice(0, 10) : e.unit === "percent" || e.format === "percent" ? (t > 0 && e.min < 0 ? "+" : "") + Number(t.toPrecision(4)) + "%" : e.format === "money" ? (t < 0 ? "-" : "") + (e.currency ?? "$") + Z(Math.abs(t)) : Z(t);
}
function L(e, t, n) {
  return e.scale === "log" ? Math.abs(Math.log10(t) - Math.log10(n)) : Math.abs(t - n);
}
const Te = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  axisDistance: L,
  axisFraction: Me,
  axisSnapValue: Oe,
  axisValueAt: qe,
  axisValueText: Se
}, Symbol.toStringTag, { value: "Module" }));
function je(e) {
  const t = Object.keys(e).find((r) => !["as", "bins", "n", "median", "viewer"].includes(r));
  if (t) throw new Error("A distribution does not take " + t + ".");
  if (!Array.isArray(e.bins) || e.bins.length < 2 || e.bins.length > 40) throw new Error("A distribution has 2 to 40 bins.");
  const n = (r) => typeof r == "number" && Number.isInteger(r) && r >= 0 && r <= 1e9 ? r : (() => {
    throw new Error("A distribution counts whole numbers.");
  })(), s = e.bins.map(n), a = n(e.n);
  if (s.reduce((r, c) => r + c, 0) > a) throw new Error("A distribution’s bins hold at most everyone who answered.");
  const i = { as: "distribution", bins: s, n: a };
  if (e.median !== void 0) {
    if (typeof e.median != "number" || !Number.isFinite(e.median)) throw new Error("A distribution’s median is a number.");
    i.median = e.median;
  }
  if (e.viewer !== void 0 && e.viewer !== "host") throw new Error("A tally’s viewer is the host or left out.");
  return e.viewer === "host" && (i.viewer = "host"), i;
}
function Ie(e, t) {
  const n = he(e.show);
  if (e.as === void 0 || e.as === "counts") return e.as === "counts" ? { show: n, as: "counts" } : { show: n };
  if (!pe.includes(e.as)) throw new Error("A tally shows counts or a distribution.");
  if (e.as === "distribution") {
    if (t !== "axis") throw new Error("A distribution is drawn under a line: it is for a timeline, an estimate or a spectrum.");
    return { show: n, as: "distribution" };
  }
  throw new Error("A tally as " + e.as + " is not available yet.");
}
function ze(e) {
  return e.as === "distribution" ? e.show === "always" ? "Under the line, everyone’s answers show as a spread." : e.show === "host" ? "Only the host sees everyone’s answers as a spread under the line." : "Under the line, everyone’s answers show as a spread, once you have answered." : e.show === "always" ? "Each column shows what share of everyone chose it." : e.show === "host" ? "Only the host sees what share of everyone chose each column." : "Each column shows what share of everyone chose it, once you have answered.";
}
const Re = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  readDistribution: je,
  readTallyBody: Ie,
  tallyRuleSentence: ze
}, Symbol.toStringTag, { value: "Module" })), C = Object.freeze({ items: 12, top: 12, minClass: 3 }), Ee = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, g = (e) => {
  throw new Error(e);
};
function Ne(e, t, n, s = !1) {
  s && g("Only a board of plain columns can be a ranking."), (!e || typeof e != "object" || Array.isArray(e)) && g("A ranking says which column it orders.");
  const a = e, i = Object.keys(a).find((c) => c !== "lane" && c !== "top");
  i && g("A ranking does not take " + i + "."), (typeof a.lane != "string" || !t.includes(a.lane)) && g("A ranking orders one of the board’s own columns."), a.lane === n && g("Cards start in the tray, so the tray is not the ranking.");
  const r = { lane: a.lane };
  return a.top !== void 0 && ((typeof a.top != "number" || !Number.isInteger(a.top) || a.top < 1 || a.top > C.top) && g("A ranking counts its top 1 to " + C.top + "."), r.top = a.top), r;
}
function _e(e) {
  const { lane: t, top: n } = e.rank;
  (e.behaviour?.rules.find((i) => i.on && i.kind === "capacity" && i.where === t)?.max ?? e.lanes.find((i) => i.id === t).capacity) !== n && g("A top " + n + " ranking holds " + n + ": give its column that limit.");
}
function Ce(e) {
  return ke(e) ? e : g("A card’s place is a short key.");
}
function S(e) {
  return e.rank ? e.cards.filter((t) => t.laneId === e.rank.lane).sort(ne).map((t) => t.id) : [];
}
function E(e, t, n) {
  const s = e.rank ?? g("This board is not a ranking."), a = e.cards.find((l) => l.id === t) ?? g("That card is not on this board."), i = S(e), r = i.filter((l) => l !== t), c = Math.max(0, Math.min(r.length, Math.floor(n)));
  if (a.laneId === s.lane && i.indexOf(t) === c && a.order) return e;
  const o = new Map(e.cards.map((l) => [l.id, l])), f = /* @__PURE__ */ new Map();
  if (r.some((l) => !o.get(l).order)) be(r.length).forEach((l, h) => f.set(r[h], l));
  else for (const l of r) f.set(l, o.get(l).order);
  const u = ve(c > 0 ? f.get(r[c - 1]) : null, c < r.length ? f.get(r[c]) : null);
  f.set(t, u);
  const p = e.cards.map((l) => f.has(l.id) ? { ...l, laneId: s.lane, order: f.get(l.id) } : l);
  return { ...e, cards: se(p, s.lane) };
}
function Qe(e, t, n) {
  return { ...e, cards: e.cards.map((s) => {
    if (s.id !== t) return s;
    const { order: a, ...i } = s;
    return { ...i, laneId: n };
  }) };
}
function se(e, t) {
  return [...e.filter((n) => n.laneId !== t), ...e.filter((n) => n.laneId === t).sort(ne)];
}
function re(e, t, n) {
  return Math.max(0, Math.min(n, Math.round(e / Math.max(1, t))));
}
function Pe(e, t, n) {
  const s = S(e), a = s.indexOf(t) + n;
  return a < 0 || a >= s.length ? { at: a, said: a < 0 ? " is first." : " is last." } : { board: E(e, t, a), at: a, said: " is number " + (a + 1) + " of " + s.length + "." };
}
function De(e, t, n, s, a) {
  const i = E(t, n, re(s, a, S(t).filter((r) => r !== n).length));
  return i === t && t !== e ? t : i;
}
function Be(e, t, n) {
  const s = (i) => e.cards.find((r) => r.id === i)?.at !== void 0, a = e.kind === "axis" ? _(e).every(s) : e.quiz ? e.quiz.questions.every((i) => i.cards.every((r) => e.cards.find((c) => c.id === r)?.laneId !== e.quiz.tray)) : !0;
  return t === "host" ? n : t === "all-placed" ? a : e.kind === "axis" ? _(e).some(s) && a : me(e);
}
function Fe(e, t, n, s, a, i, r) {
  if (t.laneId === n.id) {
    const f = E(e, t.id, s), u = S(f).indexOf(t.id) + 1;
    return r(f, f === e ? a(t.label) + " is already number " + u + "." : "Moved " + a(t.label) + " to number " + u + " in " + a(n.label) + ".", { laneId: n.id, cardId: t.id }, f !== e);
  }
  const c = i(), o = E(c.board, t.id, s);
  return { ...c, board: o, said: c.said.replace(/\.$/, ", number " + (S(o).indexOf(t.id) + 1) + ".") };
}
function Le(e, t, n) {
  if (!e.rank || t.laneId !== e.rank.lane) return n;
  const s = S(e), a = s.indexOf(t.id), i = String(a + 1) + ". ", r = ae(e, t.id, s);
  return i + n + (r ? `
` + r : "");
}
function We(e, t, n, s) {
  if (!e.rank) return null;
  const a = e.cards.filter((c) => c.laneId === t).length;
  if (t !== e.rank.lane) return s ? a + (a === 1 ? " card" : " cards") : String(a);
  const i = W(e).length ? e.tally?.n ?? 0 : 0, r = n !== void 0 ? a + (s ? " of " : " / ") + n : String(a);
  return i ? s ? r + " ranked; the class order is from " + i + " answers" : "class of " + i : s ? r + " ranked" : r;
}
function ae(e, t, n = S(e)) {
  const s = W(e);
  if (!s.length) return "";
  const a = n.indexOf(t), i = s.indexOf(t);
  if (a < 0 || i < 0) return "";
  const r = a - i;
  return "Class: " + Ke(i + 1) + (r === 0 ? " (same)" : r > 0 ? " (▲" + r + ")" : " (▼" + -r + ")");
}
function W(e) {
  const t = e.tally;
  if (!e.rank || t?.as !== "rank" || !t.points) return [];
  const n = e.behaviour?.rules.find((r) => r.kind === "tally" && r.on);
  if (!n) return [];
  const s = t.viewer === "host";
  if (n.show === "host" && !s) return [];
  if ((t.n ?? 0) < C.minClass) return [];
  if (n.show === "after-answer" && !s && !oe(e)) return [];
  const a = t.points;
  return e.cards.filter((r) => a[r.id] !== void 0).map((r) => r.id).map((r, c) => ({ id: r, i: c, p: a[r] })).sort((r, c) => c.p - r.p || r.i - c.i).map((r) => r.id);
}
function oe(e) {
  if (!e.rank) return !1;
  if (e.quiz?.mode === "graded") return e.truth?.t === "order";
  const t = e.quiz ? new Set(e.quiz.questions.flatMap((n) => n.cards)).size : e.cards.length;
  return S(e).length >= Math.min(t, e.rank.top ?? t);
}
const Ke = (e) => e + (e % 10 === 1 && e % 100 !== 11 ? "st" : e % 10 === 2 && e % 100 !== 12 ? "nd" : e % 10 === 3 && e % 100 !== 13 ? "rd" : "th");
function K(e) {
  if (!H(e)) return [];
  const t = new Set(e.quiz.questions.flatMap((n) => n.lanes));
  return e.lanes.filter((n) => t.has(n.id)).map((n) => n.id);
}
function $e(e, t) {
  const n = e.truth;
  if (!n || n.t !== "slots" || !K(e).includes(t)) return "";
  const s = n.captions?.[t] ?? "", a = n.slot[t], i = (e.cards ?? []).find((c) => c.laneId === t);
  if (!a || !i || i.id === a) return s;
  const r = e.cards.find((c) => c.id === a)?.label;
  return r ? "Belongs here: " + r + "." + (s ? " " + s : "") : s;
}
function Ve(e) {
  const t = e.truth;
  if (!t || t.t !== "slots") return {};
  const n = new Set(K(e)), s = {};
  for (const a of e.cards ?? []) n.has(a.laneId) && t.slot[a.laneId] !== void 0 && (s[a.id] = t.slot[a.laneId] === a.id);
  return s;
}
function Ye(e, t) {
  (!e || typeof e != "object" || Array.isArray(e)) && g("The truth is an object.");
  const n = e, s = new Set(t.cards.map((r) => r.id)), a = new Set(t.lanes.map((r) => r.id)), i = (r, c) => r && typeof r == "object" && !Array.isArray(r) ? Object.entries(r) : g(c);
  if (n.t === "parents") {
    const r = {};
    for (const [c, o] of i(n.parent, "A tree’s truth puts each card under a card on the board."))
      (!s.has(c) || o !== null && (typeof o != "string" || !s.has(o))) && g("A tree’s truth puts each card under a card on the board."), r[c] = o;
    return { t: "parents", parent: r };
  }
  if (n.t === "order")
    return (!Array.isArray(n.order) || n.order.some((r) => typeof r != "string" || !s.has(r))) && g("A ranking’s truth lists cards on the board."), { t: "order", order: [...new Set(n.order)] };
  if (n.t === "values") {
    const r = {}, c = {};
    for (const [o, f] of i(n.at, "An axis’s truth gives cards their values."))
      (!s.has(o) || typeof f != "number" || !Number.isFinite(f)) && g("An axis’s truth gives cards their values."), r[o] = f;
    for (const [o, f] of i(n.close ?? {}, "An axis’s truth says how near each card came."))
      (!s.has(o) || f !== "full" && f !== "half" && f !== "off") && g("An axis’s truth says how near each card came."), c[o] = f;
    return { t: "values", at: r, close: c };
  }
  if (n.t === "slots") {
    const r = {};
    for (const [o, f] of i(n.slot, "A pipeline’s truth puts a card on each slot."))
      (!a.has(o) || typeof f != "string" || !s.has(f)) && g("A pipeline’s truth puts a card on each slot."), r[o] = f;
    const c = { t: "slots", slot: r };
    if (n.captions !== void 0) {
      c.captions = {};
      for (const [o, f] of i(n.captions, "A slot’s caption is plain words."))
        (!a.has(o) || typeof f != "string" || !f.trim() || f.length > D.caption || /[\u0000-\u001f<>]/.test(f)) && g("A slot’s caption is 1 to " + D.caption + " characters of plain words."), c.captions[o] = f.trim();
    }
    return c;
  }
  return g("The truth is a ranking’s order, a tree’s parents, an axis’s values or a pipeline’s slots.");
}
const Ze = (e) => typeof e == "string" && Ee.test(e);
function Je(e, t) {
  const n = Object.keys(e).find((i) => !["as", "points", "n", "viewer"].includes(i));
  n && g("A ranking’s tally does not take " + n + "."), e.viewer !== void 0 && e.viewer !== "host" && g("A tally’s viewer is the host or left out."), (!e.points || typeof e.points != "object" || Array.isArray(e.points)) && g("A ranking’s tally gives each card its points.");
  const s = {};
  for (const [i, r] of Object.entries(e.points))
    t.includes(i) || g("A ranking’s tally names a card that is not on the board."), (typeof r != "number" || !Number.isInteger(r) || r < 0 || r > 1e9) && g("A ranking’s tally counts whole points."), s[i] = r;
  const a = e.n;
  return (typeof a != "number" || !Number.isInteger(a) || a < 0 || a > 1e9) && g("A ranking’s tally says how many answered."), { as: "rank", points: s, n: a, ...e.viewer === "host" && { viewer: "host" } };
}
const Ue = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  checkRankTop: _e,
  freeOfPaths: we,
  isPipeline: H,
  isSlug: Ze,
  pipelineCaption: $e,
  pipelineLimits: D,
  pipelineMarks: Ve,
  pipelineSlots: K,
  rankAnswered: oe,
  rankArranged: se,
  rankCardText: Le,
  rankClassOrder: W,
  rankDropped: De,
  rankIndexAt: re,
  rankLaneCaption: We,
  rankLimits: C,
  rankMove: Fe,
  rankOrder: S,
  rankPlace: E,
  rankRemove: Qe,
  rankStep: Pe,
  rankVersus: ae,
  readRank: Ne,
  readRankKey: Ce,
  readRankTally: Je,
  readTruth: Ye,
  revealDue: Be
}, Symbol.toStringTag, { value: "Module" })), Ge = (e) => e + (e % 10 === 1 && e % 100 !== 11 ? "st" : e % 10 === 2 && e % 100 !== 12 ? "nd" : e % 10 === 3 && e % 100 !== 13 ? "rd" : "th");
function He(e, t) {
  if ((Array.isArray(e) ? e.map((r) => r && typeof r == "object" ? r.type : void 0) : []).some((r) => typeof r == "string" && !R(r) && (X(r) || ee.includes(r))))
    return ie(e, t);
  const s = t.quiz ?? d("Make the board a knowledge check first: it needs its questions.");
  (!Array.isArray(e) || e.length < 1 || e.length > q.questions) && d("An answer rule grades 1 to " + q.questions + " questions.");
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  return e.map((r) => {
    const c = v(r, "A question is an object.");
    ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs"].some((A) => A in c) && d("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), k(c, ["qid", "type", "keyRef", "explain"], "A question");
    const o = j(c.qid, "Question IDs are short alphanumeric slugs.");
    a.has(o) && d("The answer rule grades each question once."), a.add(o);
    const f = s.questions.find((A) => A.qid === o) ?? d("There is no question " + o + " on this board."), u = s.questions.indexOf(f) + 1;
    R(c.type) || d("A question is single, multi, truefalse, order, match or sort, or place, estimate, rank, tree or slot.");
    const p = c.type, l = f.cards.length, h = f.lanes.length;
    h < 2 && d("Question " + u + " has 2 to " + q.columns + " columns to answer in."), (p === "single" || p === "truefalse") && l !== 1 && d("Question " + u + " takes one answer, so it has one answer chip."), p === "truefalse" && h !== 2 && d("Question " + u + " is true or false, so it has two columns."), (p === "multi" || p === "order") && l !== h && d("Question " + u + " has one answer chip for each of its " + h + " columns."), p === "match" && l > q.matchCards && d("Question " + u + " matches 1 to " + q.matchCards + " chips."), p === "sort" && (l < 2 || l > q.sortCards) && d("Question " + u + " sorts 2 to " + q.sortCards + " chips into its columns."), p !== "sort" && p !== "single" && p !== "multi" && h > 4 && d("Question " + u + " has 2 to 4 columns to answer in.");
    const m = j(c.keyRef, "Name where a question’s answer is kept with a short slug.");
    i.has(m) && d("Each question keeps its answer under its own name."), i.add(m);
    const w = { qid: o, type: p, keyRef: m };
    return c.explain !== void 0 && (w.explain = F(c.explain, q.explain, "An explanation")), w;
  });
}
function Xe(e) {
  return "Grades " + O(e.questions.length, "question") + ". The answers are kept apart from the board.";
}
function et(e, t, n) {
  const s = e.quiz;
  if (!s || s.mode !== "practice" || n.to === s.tray) return null;
  const a = s.questions.find((u) => u.cards.includes(n.card.id));
  if (!a) return null;
  const i = s.questions.indexOf(a) + 1, r = a.lanes.indexOf(n.to);
  if (r < 0) return { sentence: "That chip answers question " + i + ". Put it in one of its own columns." };
  const c = a.labels?.[r] ?? e.lanes.find((u) => u.id === n.to)?.label ?? Ge(r + 1), o = Q(e)?.questions.find((u) => u.qid === a.qid), f = t.cards.filter((u) => u.id !== n.card.id && u.laneId === n.to && a.cards.includes(u.id));
  return o && (o.type === "order" || o.type === "single" || o.type === "truefalse") && f.length ? { sentence: c + " already holds an answer to question " + i + "." } : null;
}
const tt = {
  place: "A timeline question",
  estimate: "An estimate",
  rank: "A ranking",
  tree: "A tree",
  slot: "A flow",
  connect: "Connecting cause and effect",
  quadrant: "Placing on a 2 by 2",
  spot: "Finding it in a picture",
  band: "Drag and watch",
  route: "Choosing a path"
};
function nt(e, t) {
  return t === "place" ? e.axis?.mode === "place" ? null : "A timeline question is answered on a timeline: a board of kind axis that places chips." : t === "estimate" ? e.axis?.mode === "estimate" ? null : "An estimate is answered on an estimate board: a board of kind axis that takes a number." : t === "tree" ? e.kind === "nest" && e.nest?.layout === "tree" ? null : "A tree question is answered on a nested board drawn as a tree." : t === "slot" ? e.lanes?.some((n) => n.station) ? null : "A flow is answered on a board of stations (its slots)." : (e.cards?.length ?? 0) >= 2 ? null : "A ranking needs 2 or more cards to put in order.";
}
function ie(e, t) {
  e.length !== 1 && d("A timeline, estimate, ranking, tree or flow is one question on its own board.");
  const n = v(e[0], "A question is an object.");
  ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs", "at", "value", "parent", "slot"].some((r) => r in n) && d("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), k(n, ["qid", "type", "keyRef", "explain"], "A question");
  const s = n.type;
  ee.includes(s) && d(tt[s] + " is not available yet.");
  const a = nt(t, s);
  a && d(a);
  const i = { qid: j(n.qid, "Question IDs are short alphanumeric slugs."), type: s, keyRef: j(n.keyRef, "Name where a question’s answer is kept with a short slug.") };
  return n.explain !== void 0 && (i.explain = F(n.explain, q.explain, "An explanation")), [i];
}
const B = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : d(t), z = (e, t, n) => {
  const s = B(t, n + " is a number.");
  return (s < e.min || s > e.max || e.scale === "log" && s <= 0) && d(n + " is on the axis, from " + e.min + " to " + e.max + "."), s;
}, ce = (e) => new Set((e.cards ?? []).map((t) => t.id));
function $(e, t, n) {
  const s = v(n, "An answer is an object."), a = ce(e), i = (u) => typeof u == "string" && a.has(u) ? u : d("An answer names the board’s own cards."), r = (u, p) => {
    const l = v(u, "A tolerance says how near counts: full and half.");
    k(l, p ? ["kind", "full", "half"] : ["full", "half"], "A tolerance");
    const h = B(l.full, "A tolerance’s full mark is a number."), m = B(l.half, "A tolerance’s half mark is a number.");
    return (h < 0 || m < h) && d("A tolerance’s half mark is at least its full mark, and neither is below 0."), p && l.kind !== "ratio" && l.kind !== "abs" && d("A tolerance is ratio or abs."), p ? { kind: l.kind, full: h, half: m } : { full: h, half: m };
  };
  if (t.type === "place") {
    const u = e.axis ?? d("A timeline question needs its axis.");
    k(s, ["at", "tolerance"], "This answer");
    const p = v(s.at, "A timeline answer gives each chip its true value."), l = _(e);
    Object.keys(p).length !== l.length && d("A timeline answer gives every chip its true value.");
    const h = { at: {} };
    for (const [m, w] of Object.entries(p))
      l.includes(m) || d("A timeline answer names the board’s own chips."), h.at[m] = z(u, w, "A chip’s true value");
    return s.tolerance !== void 0 && (h.tolerance = r(s.tolerance, !1)), h;
  }
  if (t.type === "estimate") {
    const u = e.axis ?? d("An estimate needs its axis.");
    k(s, ["value", "tolerance"], "This answer");
    const p = { value: z(u, s.value, "The true number") };
    return s.tolerance !== void 0 && (p.tolerance = r(s.tolerance, !0)), p;
  }
  if (t.type === "rank") {
    k(s, ["order"], "This answer"), (!Array.isArray(s.order) || s.order.length < 2 || s.order.length > q.sortCards) && d("A ranking answer lists 2 to " + q.sortCards + " cards, first to last.");
    const u = s.order.map(i);
    return new Set(u).size !== u.length && d("A ranking answer lists each card once."), { order: u };
  }
  if (t.type === "tree") {
    k(s, ["parent"], "This answer");
    const u = v(s.parent, "A tree answer gives each card its parent.");
    Object.keys(u).length || d("A tree answer gives each card its parent.");
    const p = {};
    for (const [l, h] of Object.entries(u))
      i(l), h === l && d("A card does not sit under itself."), p[l] = h === null ? null : i(h);
    return le(e, p) && d("A tree answer has no loops: a card is never under its own branch."), { parent: p };
  }
  k(s, ["slot", "captions"], "This answer");
  const c = v(s.slot, "A flow answer gives each slot its card.");
  Object.keys(c).length || d("A flow answer gives each slot its card.");
  const o = {};
  for (const [u, p] of Object.entries(c))
    e.lanes?.some((l) => l.id === u && l.station) || d("A flow answer names the board’s own slots."), o[u] = i(p);
  if (new Set(Object.values(o)).size !== Object.values(o).length && d("A flow answer puts each card in one slot."), s.captions === void 0) return { slot: o };
  const f = {};
  for (const [u, p] of Object.entries(v(s.captions, "A slot’s caption is plain words.")))
    u in o || d("A caption names one of the flow’s own slots."), f[u] = F(p, 160, "A slot’s caption");
  return { slot: o, captions: f };
}
function le(e, t) {
  const n = (s) => s in t ? t[s] : (e.cards ?? []).find((a) => a.id === s)?.parentId ?? null;
  for (const s of Object.keys(t)) {
    const a = /* @__PURE__ */ new Set([s]);
    for (let i = n(s); i; i = n(i)) {
      if (a.has(i)) return !0;
      a.add(i);
    }
  }
  return !1;
}
function st(e) {
  return e.behaviour?.rules.find((n) => n.kind === "rangeWidth" && n.on) ?? null;
}
function rt(e, t) {
  if (Array.isArray(t)) return { t: "placements", placements: J(e, t) };
  const n = v(t, "An answer is an object or a list of placements."), s = n.t;
  ge.includes(s) || d("An answer is placements, values, ranges, order or parents.");
  const a = ce(e), i = (c, o = "An answer") => typeof c == "string" && a.has(c) ? c : d(o + " names the board’s own cards.");
  if (s === "placements")
    return k(n, ["t", "placements"], "This answer"), { t: s, placements: J(e, n.placements) };
  if (s === "values" || s === "ranges") {
    k(n, ["t", "at"], "This answer");
    const c = e.axis ?? d("This board has no axis to place values on.");
    s === "values" && c.range && d("This estimate takes a range: a low and a high end."), s === "ranges" && (!c.range || c.mode !== "estimate") && d("This board takes values, not ranges.");
    const o = v(n.at, "Values are given by card.");
    Object.keys(o).length > 24 && d("Send up to 24 values.");
    const f = new Set(c ? (e.cards ?? []).map((l) => l.id).filter((l) => !_(e).includes(l)) : []);
    if (s === "values") {
      const l = {};
      for (const [h, m] of Object.entries(o))
        i(h), f.has(h) && d("That card is fixed on the axis."), l[h] = z(c, m, "A value");
      return { t: s, at: l };
    }
    const u = st(e), p = {};
    for (const [l, h] of Object.entries(o)) {
      i(l), (!Array.isArray(h) || h.length !== 2) && d("A range is a low and a high end.");
      const m = h, w = z(c, m[0], "A range’s low end"), A = z(c, m[1], "A range’s high end");
      w > A && d("A range’s low end is at most its high end.");
      const x = L(c, w, A);
      u?.min !== void 0 && x < u.min - 1e-9 && d("This range is narrower than the board allows."), u?.max !== void 0 && x > u.max + 1e-9 && d("This range is wider than the board allows: commit to a narrower band."), p[l] = [w, A];
    }
    return { t: s, at: p };
  }
  if (s === "order") {
    k(n, ["t", "order"], "This answer"), (!Array.isArray(n.order) || n.order.length < 1 || n.order.length > 24) && d("A ranking lists 1 to 24 cards, first to last.");
    const c = n.order.map((o) => i(o, "A ranking"));
    return new Set(c).size !== c.length && d("A ranking lists each card once."), { t: s, order: c };
  }
  if (s === "parents") {
    k(n, ["t", "parent"], "This answer");
    const c = v(n.parent, "A tree answer gives cards their parents.");
    Object.keys(c).length > 40 && d("Send up to 40 parents.");
    const o = {};
    for (const [f, u] of Object.entries(c))
      i(f, "A tree answer"), u === f && d("A card does not sit under itself."), o[f] = u === null ? null : i(u, "A tree answer");
    return le(e, o) && d("A card can’t sit under its own branch."), { t: s, parent: o };
  }
  return d({ edges: "Connecting cards", points: "Placing cards on a 2 by 2", flags: "Flagging a picture", route: "Choosing a path" }[s] + " is not answered on a board yet.");
}
function J(e, t) {
  if (e.quiz) return te(e, t);
  e.lanes.some((s) => s.station) || d("This board is not answered with placements."), (!Array.isArray(t) || t.length > 24) && d("Send up to 24 placements.");
  const n = /* @__PURE__ */ new Set();
  return t.map((s) => {
    const a = v(s, "A placement is an object.");
    k(a, ["cardId", "laneId", "index"], "A placement");
    const i = j(a.cardId, "A placement names a card by its ID."), r = j(a.laneId, "A placement names a slot by its ID.");
    e.cards.some((o) => o.id === i) || d("That card is not on this board."), e.lanes.some((o) => o.id === r) || d("That slot is not on this board."), n.has(i) && d("Place each card once."), n.add(i);
    const c = a.index === void 0 ? 0 : a.index;
    return (typeof c != "number" || !Number.isInteger(c) || c < 0 || c > 24) && d("A placement’s place is a whole number from 0 to 24."), { cardId: i, laneId: r, index: c };
  });
}
const P = (e) => Math.round(e * 1e3) / 1e3, U = { place: ["values"], estimate: ["values", "ranges"], rank: ["order"], tree: ["parents"], slot: ["placements"] };
function at(e, t, n) {
  const s = Array.isArray(t) ? { t: "placements", placements: t } : t, a = Q(e) ?? d("This board is not a knowledge check: it has no answer rule.");
  if (s.t === "placements" && e.quiz && a.questions.every((r) => R(r.type))) return ue(e, s.placements, n);
  const i = a.questions.map((r, c) => {
    const o = c + 1;
    X(r.type) || d("Question " + o + " is answered with chips in columns.");
    const f = r.type;
    U[f].includes(s.t) || d("Question " + o + " takes " + U[f].join(" or ") + ", not " + s.t + ".");
    const u = n[r.keyRef] ?? d("Question " + o + " has no answer kept yet. Ask an editor to set it."), p = $(e, r, u), l = f === "place" ? ot(e, s, p) : f === "estimate" ? lt(e, s, p) : f === "rank" ? ft(s, p) : f === "tree" ? ut(e, s, p) : dt(s, p), h = l.points >= l.max - 1e-9, w = [h ? "Question " + o + ": right." : l.points > 0 ? "Question " + o + ": close." : "Question " + o + ": not quite.", l.note, r.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim(), A = { qid: r.qid, type: f, correct: h, points: P(l.points), max: l.max, sentence: w, marks: l.marks, partial: l.max ? P(l.points / l.max) : 0 };
    return l.truth && (A.truth = l.truth), A;
  });
  return { score: P(i.reduce((r, c) => r + c.points, 0)), max: i.reduce((r, c) => r + c.max, 0), perQuestion: i };
}
function ot(e, t, n) {
  const s = e.axis, a = n.tolerance ?? { full: 0, half: 1 }, i = {}, r = {};
  let c = 0, o = 0, f = 0;
  const u = Object.keys(n.at);
  for (const h of u) {
    if (!(h in t.at)) {
      r[h] = "off";
      continue;
    }
    const m = L(s, t.at[h], n.at[h]);
    r[h] = m <= a.full + 1e-9 ? "full" : m <= a.half + 1e-9 ? "half" : "off", i[h] = r[h] === "full", r[h] === "full" ? (c += 1, o++) : r[h] === "half" && (c += 0.5, f++);
  }
  const p = u.filter((h) => h in t.at).length, l = o === u.length ? "" : (p < u.length ? O(u.length - p, "chip") + " not placed yet. " : "") + O(o, "chip") + " of " + u.length + " on the spot" + (f ? ", " + f + " close" : "") + ".";
  return { points: c, max: u.length, note: l, marks: i, truth: { t: "values", at: { ...n.at }, close: r } };
}
function it(e, t, n, s) {
  return t === "abs" ? Math.abs(n - s) : e.scale === "log" ? Math.max(n / s, s / n) - 1 : s === 0 ? Math.abs(n) : Math.abs(n - s) / Math.abs(s);
}
function ct(e, t, n, s, a) {
  return t === "abs" ? s - n : e.scale === "log" ? s / n - 1 : a === 0 ? s - n : (s - n) / Math.abs(a);
}
function lt(e, t, n) {
  const s = e.axis, a = s.max - s.min, i = n.tolerance ?? (s.scale === "log" ? { kind: "ratio", full: 0.25, half: 1 } : { kind: "abs", full: a * 0.02, half: a * 0.1 }), r = Object.keys(t.at), c = r[0] ?? "guess";
  r.length > 1 && d("An estimate takes one answer.");
  const o = {};
  let f = 0, u = "", p = "off";
  if (!r.length) u = "No estimate yet.";
  else if (t.t === "values") {
    const l = t.at[c], h = it(s, i.kind, l, n.value);
    p = h <= i.full + 1e-9 ? "full" : h <= i.half + 1e-9 ? "half" : "off", f = p === "full" ? 1 : p === "half" ? 0.5 : 0, u = p === "full" ? "Spot on." : p === "half" ? "Near, a little " + (l > n.value ? "high" : "low") + "." : "Your estimate was too " + (l > n.value ? "high" : "low") + ".", o[c] = p === "full";
  } else {
    const [l, h] = t.at[c], m = l <= n.value + 1e-9 && n.value <= h + 1e-9, w = ct(s, i.kind, l, h, n.value), A = w <= i.full + 1e-9, x = i.kind === "ratio" && s.scale === "log" ? (1 + i.half) ** 2 - 1 : 2 * i.half, I = w <= x + 1e-9;
    p = m ? A ? "full" : I ? "half" : "off" : "off", f = p === "full" ? 1 : p === "half" ? 0.5 : 0, u = m ? A ? "Your range held the answer, and it was narrow: well calibrated." : I ? "Your range held the answer. Narrower next time?" : "Your range held the answer, but it was too wide to count. Commit to a narrower band." : "The answer was outside your range. Widen it when you are unsure.", o[c] = p === "full";
  }
  return { points: f, max: 1, note: u, marks: o, truth: { t: "values", at: { [c]: n.value }, close: { [c]: p } } };
}
function fe(e, t) {
  const n = new Map(e.map((a, i) => [a, i]));
  let s = 0;
  for (let a = 0; a < t.length; a++) for (let i = a + 1; i < t.length; i++) {
    const r = n.get(t[a]), c = n.get(t[i]);
    (r === void 0 || c === void 0 || r > c) && s++;
  }
  return s;
}
function ft(e, t) {
  const n = t.order.length, s = n * (n - 1) / 2, a = fe(e.order, t.order), i = s ? n * (1 - a / s) : n, r = e.order.filter((f) => t.order.includes(f)), c = {};
  r.forEach((f, u) => {
    c[f] = t.order[u] === f;
  });
  const o = a === 0 ? "" : O(a, "pair") + " of " + s + " the other way round.";
  return { points: i, max: n, note: o, marks: c, truth: { t: "order", order: [...t.order] } };
}
function ut(e, t, n) {
  const s = (l) => l ? e.cards.find((h) => h.id === l)?.parentId ?? null : null, a = (l) => l === null ? null : l in t.parent ? t.parent[l] : s(l), i = (l) => l === null ? null : l in n.parent ? n.parent[l] : s(l), r = {};
  let c = 0, o = 0, f = 0;
  const u = Object.keys(n.parent);
  for (const l of u) {
    const h = a(l), m = n.parent[l];
    if (h === m) {
      c += 1, o++, r[l] = !0;
      continue;
    }
    l in t.parent && (r[l] = !1), h !== null && m !== null && (a(h) === m || h === i(m)) && (c += 0.5, f++);
  }
  const p = o === u.length ? "" : O(o, "card") + " of " + u.length + " under the right parent" + (f ? ", " + f + " on the right branch" : "") + ".";
  return { points: c, max: u.length, note: p, marks: r, truth: { t: "parents", parent: { ...n.parent } } };
}
function dt(e, t) {
  const n = new Map(e.placements.map((o) => [o.cardId, o.laneId])), s = new Map(e.placements.map((o) => [o.laneId, o.cardId])), a = {};
  for (const o of e.placements) o.laneId in t.slot && (a[o.cardId] = t.slot[o.laneId] === o.cardId);
  const i = Object.keys(t.slot), r = i.filter((o) => s.get(o) === t.slot[o] && n.get(t.slot[o]) === o).length, c = r === i.length ? "" : O(r, "slot") + " of " + i.length + " filled right.";
  return { points: r, max: i.length, note: c, marks: a, truth: { t: "slots", slot: { ...t.slot }, ...t.captions && { captions: { ...t.captions } } } };
}
function V(e, t, n) {
  const s = v(n, "An answer is an object."), a = (o) => typeof o == "string" && e.lanes.includes(o) ? o : d("An answer names one of the question’s own columns."), i = (o) => typeof o == "string" && e.cards.includes(o) ? o : d("An answer names the question’s own answer chips.");
  if (t === "single" || t === "truefalse")
    return k(s, ["lane"], "This answer"), { lane: a(s.lane) };
  if (t === "multi") {
    k(s, ["lanes"], "This answer"), (!Array.isArray(s.lanes) || s.lanes.length < 1 || s.lanes.length > e.lanes.length) && d("A choose-all answer names 1 to " + e.lanes.length + " columns.");
    const o = s.lanes.map(a);
    return new Set(o).size !== o.length && d("Name each column once."), { lanes: o };
  }
  if (t === "order") {
    k(s, ["order"], "This answer"), (!Array.isArray(s.order) || s.order.length !== e.cards.length) && d("An order answer lists every chip once, first to last.");
    const o = s.order.map(i);
    return new Set(o).size !== o.length && d("An order answer lists every chip once, first to last."), { order: o };
  }
  if (t === "sort") {
    k(s, ["lanes"], "This answer");
    const o = v(s.lanes, "A sort answer puts every chip in one of the question’s columns.");
    Object.keys(o).length !== e.cards.length && d("A sort answer puts every chip in one of the question’s columns.");
    const f = {};
    for (const [u, p] of Object.entries(o)) f[i(u)] = a(p);
    return { lanes: f };
  }
  k(s, ["pairs"], "This answer");
  const r = v(s.pairs, "A match answer pairs every chip with a column.");
  Object.keys(r).length !== e.cards.length && d("A match answer pairs every chip with a column.");
  const c = {};
  for (const [o, f] of Object.entries(r)) c[i(o)] = a(f);
  return { pairs: c };
}
function ht(e, t) {
  const n = v(t, "The answers are an object, by keyRef."), s = Q(e) ?? d("This board is not a knowledge check: it has no answer rule."), a = {};
  for (const [i, r] of Object.entries(n)) {
    const c = s.questions.find((f) => f.keyRef === i) ?? d("No question on this board keeps its answer under " + i + ".");
    if (!R(c.type)) {
      a[i] = $(e, c, r);
      continue;
    }
    const o = e.quiz.questions.find((f) => f.qid === c.qid);
    a[i] = V(o, c.type, r);
  }
  return a;
}
function ue(e, t, n) {
  const s = e.quiz ?? d("This board is not a knowledge check."), a = Q(e) ?? d("This board is not a knowledge check: it has no answer rule."), i = te(e, t), r = new Map(i.filter((o) => o.laneId !== s.tray).map((o) => [o.cardId, o.laneId])), c = a.questions.map((o) => {
    const f = s.questions.find((b) => b.qid === o.qid), u = s.questions.indexOf(f) + 1, p = n[o.keyRef] ?? d("Question " + u + " has no answer kept yet. Ask an editor to set it.");
    R(o.type) || d("Question " + u + " is answered on its own board, not with chips in columns.");
    const l = V(f, o.type, p), h = {};
    let m = 0, w = 1, A = "";
    const x = f.cards.filter((b) => r.has(b));
    if (o.type === "single" || o.type === "truefalse") {
      const b = l.lane;
      for (const y of x) h[y] = r.get(y) === b;
      m = x.length && h[x[0]] ? 1 : 0, x.length || (A = "No answer yet.");
    } else if (o.type === "multi") {
      const b = new Set(l.lanes), y = new Set(x.map((M) => r.get(M)));
      w = f.lanes.length, m = f.lanes.filter((M) => y.has(M) === b.has(M)).length;
      for (const M of x) h[M] = b.has(r.get(M));
      const N = [...b].filter((M) => !y.has(M)).length, Y = [...y].filter((M) => !b.has(M)).length;
      m < w && (A = [Y && O(Y, "choice") + " should not be chosen", N && O(N, "more choice") + " to choose"].filter(Boolean).join(", ") + ".");
    } else if (o.type === "order") {
      const b = l.order;
      w = b.length, b.forEach((y, N) => {
        r.has(y) && (h[y] = r.get(y) === f.lanes[N], h[y] && (m += 1));
      }), m < w && (A = O(m, "chip") + " of " + w + " in the right place.");
    } else if (o.type === "sort") {
      const b = l.lanes;
      w = f.cards.length;
      for (const y of f.cards)
        r.has(y) && (h[y] = r.get(y) === b[y], h[y] && (m += 1));
      m < w && (A = O(m, "chip") + " of " + w + " sorted right.");
    } else {
      const b = l.pairs;
      w = f.cards.length;
      for (const y of f.cards)
        r.has(y) && (h[y] = r.get(y) === b[y], h[y] && (m += 1));
      m < w && (A = O(m, "match", "matches") + " of " + w + " right.");
    }
    const I = m === w, de = [I ? "Question " + u + ": right." : "Question " + u + ": not quite. " + A, o.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    return { qid: o.qid, type: o.type, correct: I, points: m, max: w, sentence: de, marks: h };
  });
  return { score: c.reduce((o, f) => o + f.points, 0), max: c.reduce((o, f) => o + f.max, 0), perQuestion: c };
}
const pt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  answerRuleCheck: et,
  answerRuleSentence: Xe,
  gradePlacements: ue,
  gradeResponse: at,
  kendallTauDistance: fe,
  readAnswerQuestions: He,
  readQuizKey: ht,
  readQuizKeyEntry: V,
  readResponse: rt,
  readResponseKeyEntry: $,
  readResponseQuestions: ie
}, Symbol.toStringTag, { value: "Module" })), G = /* @__PURE__ */ new WeakMap();
function mt() {
  try {
    return !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  } catch {
    return !1;
  }
}
function wt(e, t, n) {
  const s = G.get(e) ?? /* @__PURE__ */ new Set();
  if (G.set(e, s), s.has(n.key) || (s.add(n.key), mt() || typeof t.animate != "function")) return;
  const a = n.delay ?? 0;
  try {
    if (n.kind === "drop")
      t.style.transformBox = "fill-box", t.animate(
        [{ translate: "0 -46px", opacity: 0 }, { translate: "0 6px", opacity: 1, offset: 0.6 }, { translate: "0 -3px", offset: 0.8 }, { translate: "0 0", opacity: 1 }],
        { duration: 720, delay: a, easing: "cubic-bezier(.2,.9,.3,1.2)", fill: "backwards" }
      );
    else if (n.kind === "pulse")
      t.style.transformBox = "fill-box", t.style.transformOrigin = "center", t.animate([{ scale: "1" }, { scale: "1.6", offset: 0.35 }, { scale: "1" }], { duration: 900, delay: a, easing: "ease-out", iterations: 2 });
    else {
      const i = Number(t.getTotalLength?.()) || 400;
      t.animate(
        [{ strokeDasharray: i + " " + i, strokeDashoffset: i }, { strokeDasharray: i + " " + i, strokeDashoffset: 0 }],
        { duration: 640, delay: a, easing: "ease-out", fill: "backwards" }
      );
    }
  } catch {
  }
}
const gt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  animateOnce: wt
}, Symbol.toStringTag, { value: "Module" })), yt = /^[A-Za-z0-9][A-Za-z0-9_:.-]{0,127}$/;
function At(e) {
  if (!ye.includes(e.after)) throw new Error("A reveal shows its notes after an answer, as a token arrives, once all are placed, or when the host says.");
  if (e.truth !== void 0 && typeof e.truth != "boolean") throw new Error("A reveal draws the truth or not: truth is true or false.");
  const t = { after: e.after };
  if (e.notes !== void 0 || e.truth !== !0) {
    if (!Array.isArray(e.notes) || e.notes.length < 1 || e.notes.length > T.revealNotes)
      throw new Error("A reveal shows 1 to " + T.revealNotes + " notes, or draws the truth.");
    const n = e.notes.map((s) => {
      if (typeof s != "string" || !yt.test(s)) throw new Error("A reveal names its notes by their IDs.");
      return s;
    });
    if (new Set(n).size !== n.length) throw new Error("A reveal names each note once.");
    t.notes = n;
  }
  return e.truth === !0 && (t.truth = !0), t;
}
function kt(e, t) {
  if (typeof e.card != "string" || !t.cards.some((s) => s.id === e.card)) throw new Error("A write rule names a card that is on the board.");
  if (t.quiz?.questions.some((s) => s.cards.includes(e.card))) throw new Error("An answer chip moves; it is not written in. Name another card.");
  const n = e.maxChars;
  if (typeof n != "number" || !Number.isInteger(n) || n < T.writeMin || n > T.writeMax)
    throw new Error("A written answer has room for " + T.writeMin + " to " + T.writeMax + " characters.");
  if (e.private !== void 0 && typeof e.private != "boolean") throw new Error("A written answer is private or not.");
  return { card: e.card, maxChars: n, private: e.private !== !1 };
}
const bt = (e, t) => e + " " + t + (e === 1 ? "" : "s");
function vt(e) {
  const t = e.after === "arrive" ? " until you arrive" : e.after === "all-placed" ? " until every chip is placed" : e.after === "host" ? " until the host shows " + (e.notes?.length === 1 && !e.truth ? "it" : "them") : " until you answer", n = e.notes?.length ? e.notes.length === 1 ? "One note stays hidden" : bt(e.notes.length, "note") + " stay hidden" : "";
  return e.truth ? n ? n + t + "; then the true answers show beside yours." : "The true answers show beside yours" + (e.after === "answer" ? " once you answer" : t.replace(" until", " once")) + "." : n + t + ".";
}
function xt(e, t) {
  const n = t.cards.find((a) => a.id === e.card), s = t.lanes.find((a) => a.id === n?.laneId)?.label;
  return (s ? "The card in " + s : "The card") + " is yours to write in, up to " + e.maxChars + " characters" + (e.private ? "; only you see it." : ".");
}
const Mt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  readRevealBody: At,
  readWriteBody: kt,
  revealRuleSentence: vt,
  writeRuleSentence: xt
}, Symbol.toStringTag, { value: "Module" }));
Ae({ ...Ue, ...pt, ...Re, ...gt, ...Mt, ...Te });
export {
  wt as animateOnce,
  et as answerRuleCheck,
  Xe as answerRuleSentence,
  L as axisDistance,
  Me as axisFraction,
  Oe as axisSnapValue,
  qe as axisValueAt,
  Se as axisValueText,
  _e as checkRankTop,
  we as freeOfPaths,
  ue as gradePlacements,
  at as gradeResponse,
  H as isPipeline,
  Ze as isSlug,
  fe as kendallTauDistance,
  $e as pipelineCaption,
  D as pipelineLimits,
  Ve as pipelineMarks,
  K as pipelineSlots,
  oe as rankAnswered,
  se as rankArranged,
  Le as rankCardText,
  W as rankClassOrder,
  De as rankDropped,
  re as rankIndexAt,
  We as rankLaneCaption,
  C as rankLimits,
  Fe as rankMove,
  S as rankOrder,
  E as rankPlace,
  Qe as rankRemove,
  Pe as rankStep,
  ae as rankVersus,
  He as readAnswerQuestions,
  je as readDistribution,
  ht as readQuizKey,
  V as readQuizKeyEntry,
  Ne as readRank,
  Ce as readRankKey,
  Je as readRankTally,
  rt as readResponse,
  $ as readResponseKeyEntry,
  ie as readResponseQuestions,
  At as readRevealBody,
  Ie as readTallyBody,
  Ye as readTruth,
  kt as readWriteBody,
  Be as revealDue,
  vt as revealRuleSentence,
  ze as tallyRuleSentence,
  xt as writeRuleSentence
};
