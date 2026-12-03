import { N as fo, D as Sn } from "./NoteDefaults-BjVBa8YH.mjs";
const kl = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function bl(e) {
  if (!e || typeof e != "object") return null;
  const { kind: n, version: t, stage: r, choice: o, fieldNote: i, deskNote: l, fallback: u } = e, d = (k) => typeof k == "string" && k.trim().length > 0 && k.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(k);
  return n !== "offline-handoff" || t !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !d(i) || !d(l) || !d(u) ? null : { kind: n, version: t, stage: r, choice: o, fieldNote: i.trim(), deskNote: l.trim(), fallback: u.trim() };
}
function vl(e) {
  return { ...e, stage: "review", choice: null };
}
function xl(e, n) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: n } : e;
}
function Il(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const xt = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function Al(e) {
  if (!e || typeof e != "object") return null;
  const { kind: n, version: t, mix: r, leftLabel: o, rightLabel: i } = e, l = (u) => typeof u == "string" && u.trim().length > 0 && u.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(u);
  return n !== "listening-room" || t !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !l(o) || !l(i) ? null : { kind: n, version: t, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function Sl({ mix: e, leftLabel: n, rightLabel: t }) {
  return e < 0.32 ? n === xt.leftLabel ? "Rain ticks on the copper roof." : "You hear " + n + "." : e > 0.68 ? t === xt.rightLabel ? "Glass chimes ring, then fade." : "You hear " + t + "." : n === xt.leftLabel && t === xt.rightLabel ? "Rain and glass chimes overlap." : n + " and " + t + " overlap.";
}
const Mn = {
  red: "#f4b6b6",
  orange: "#f9cf9f",
  yellow: "#fbe79b",
  green: "#bfe3b4",
  blue: "#b9d4f1",
  purple: "#d7c3ee",
  pink: "#f6c1dc",
  teal: "#b2e0dc",
  brown: "#dcc3a8",
  gray: "#e0e0e0"
}, _t = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, Ls = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function Ts(e, n) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const t = e, r = {};
  for (const [o, i] of Object.entries(Ls))
    if (t[o] !== void 0) {
      if (!i.includes(t[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = t[o];
    }
  if (t.lines !== void 0 && typeof t.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (t.lines && (r.lines = !0), t.colors !== void 0) {
    if (!t.colors || typeof t.colors != "object" || Array.isArray(t.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, l] of Object.entries(t.colors))
      if (n.includes(i)) {
        if (typeof l != "string" || !Mn[l]) throw new Error("Use a color such as " + Object.keys(Mn).slice(0, 4).join(", ") + ".");
        o[i] = l;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function $s(e) {
  return [...e.lanes.map((n) => n.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(_t) : []];
}
const Es = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function Ye(e, n) {
  if (!Es(e)) return e;
  const t = n > 0 ? 255 : 0, r = Math.abs(n), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + t * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Ms(e, n, t) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(n);
  if (!r) return t;
  const o = e, [, i, l] = r, u = { ...t }, d = o.colors?.[l] && Mn[o.colors[l]];
  return i === "column" ? (d ? (u.fill = Ye(d, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), u.line = Ye(d, -0.25)) : o.fill && (u.fill = Ye(u.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (u.lineWidth = 3, u.line = Ye(u.line ?? u.fill, -0.45)), o.borders === "subtle" && (u.lineWidth = 1, u.line = Ye(u.line, 0.6)), o.lines && (u.lineWidth = Math.max(2, u.lineWidth ?? 1), u.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(l) ? (d && i === "lane" && (u.fill = d), o.headers === "strong" && (u.weight = "bold", i === "lane" && (u.fill = Ye(u.fill, -0.12), u.lineWidth = 2, u.line = Ye(u.fill, -0.4))), o.headers === "subtle" && i === "lane" && (u.fill = Ye(u.fill, 0.5), u.lineWidth = 0), o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3)))) : i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
}
const $r = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function Ps(e, n, t) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...n };
  n.emphasis && (o.borders ?? (o.borders = n.emphasis), o.headers ?? (o.headers = n.emphasis), o.fill ?? (o.fill = n.emphasis === "subtle" ? "soft" : n.emphasis));
  const i = [];
  for (const A of Object.keys($r)) {
    const O = o[A];
    O !== void 0 && (i.push($r[A][String(O)]), O === "normal" || O === !1 ? delete r[A] : r[A] = O);
  }
  const l = r.colors;
  n.color !== void 0 && t && (n.color === "none" ? (delete l[t.key], i.push(t.label + " in its own color")) : (l[t.key] = n.color, i.push(t.label + " in " + n.color))), Object.keys(l).length || delete r.colors;
  const u = JSON.stringify(e.appearance ?? {}), d = Object.keys(r).length ? r : void 0, k = JSON.stringify(d ?? {}) !== u, g = { ...e, appearance: d };
  d || delete g.appearance;
  const S = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: g, changed: k, said: k ? "The board now has " + S + "." : "The board already has " + S + "." };
}
function Cl(e, n) {
  const t = e.appearance ?? {}, r = n.appearance ?? {}, o = {};
  for (const l of ["borders", "headers", "headerSize", "fill", "density"]) t[l] !== r[l] && (o[l] = r[l] ?? "normal");
  !!t.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const l of /* @__PURE__ */ new Set([...Object.keys(t.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    t.colors?.[l] !== r.colors?.[l] && i.push({ kind: "set_appearance", lane: { id: l }, color: r.colors?.[l] ?? "none" });
  return i;
}
function Ol(e, n) {
  const t = e.appearance ?? {}, r = t.borders === "strong" && t.headers === "strong", o = (l, u, d, k, g) => ({ id: "look:" + l, label: u, on: d, said: k + ". " + u + " now.", edit: { kind: "set_appearance", ...g } }), i = Object.keys(Mn);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", t.density ? "Cards: compact" : "Cards: roomy", !!t.density, t.density ? "Roomy cards" : "Compact cards", { density: t.density ? "normal" : "compact" }),
      o("lines", t.lines ? "Lines: on" : "Lines: off", !!t.lines, t.lines ? "No grid lines" : "Grid lines", { lines: !t.lines })
    ],
    swatches: n.flatMap((l) => {
      const u = e.lanes.find((g) => g.id === l)?.label ?? _t[l], d = t.colors?.[l], k = i[i.indexOf(d) + 1];
      return u && (e.nest?.layout !== "matrix" || _t[l]) ? [{
        key: l,
        now: d ?? null,
        swatch: d ? Mn[d] : "#ffffff",
        sentence: u + ": " + (d ?? "own color"),
        said: u + " in " + (k ?? "its own color") + ". Now " + (d ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: l }, color: k ?? "none" }
      }] : [];
    })
  };
}
function hn(e, n) {
  return e.cards.reduce((t, r) => t + (r.laneId === n ? r.points ?? 1 : 0), 0);
}
function Ns(e) {
  const n = new Map(e.cards.map((l) => [l.id, l])), t = new Map(e.lanes.map((l, u) => [l.id, u])), r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function i(l) {
    if (!r.has(l.id)) {
      if (o.has(l.id)) throw new Error("Release dependencies must be acyclic.");
      o.add(l.id);
      for (const u of l.dependsOn ?? []) {
        const d = n.get(u);
        if (!d) throw new Error("A release dependency refers to an unknown feature.");
        if (t.get(d.laneId) > t.get(l.laneId))
          throw new Error("Schedule each dependency in the same window as its feature or earlier.");
        i(d);
      }
      o.delete(l.id), r.add(l.id);
    }
  }
  for (const l of e.cards) i(l);
  for (const l of e.lanes) {
    if (l.station) throw new Error("Release windows cannot also be map stations.");
    if (hn(e, l.id) > (l.capacity ?? 1 / 0)) throw new Error(`Release "${l.label}" exceeds its point budget.`);
  }
}
function ct(e, n, t) {
  if (t === n.laneId) return e;
  const r = new Map(e.lanes.map((S, A) => [S.id, A])), o = r.get(t);
  if (o === void 0) return null;
  const i = o < r.get(n.laneId), l = /* @__PURE__ */ new Set([n.id]), u = [n];
  for (; u.length; ) {
    const S = u.pop();
    for (const A of e.cards) {
      if (l.has(A.id)) continue;
      const O = r.get(A.laneId);
      (i ? O > o && S.dependsOn?.includes(A.id) : O < o && A.dependsOn?.includes(S.id)) && (l.add(A.id), u.push(A));
    }
  }
  if (e.cards.filter((S) => l.has(S.id)).some((S) => S.allowedLaneIds && !S.allowedLaneIds.includes(t))) return null;
  const k = { ...e, cards: e.cards.map((S) => l.has(S.id) ? { ...S, laneId: t } : S) }, g = e.lanes[o].capacity;
  return g !== void 0 && hn(k, t) > g ? null : k;
}
const Ll = {
  version: 1,
  kind: "release-plan",
  title: "What makes the Friday release?",
  lanes: [
    { id: "friday", label: "Friday release", capacity: 8 },
    { id: "next", label: "Next week", capacity: 12 },
    { id: "backlog", label: "Unscheduled" }
  ],
  cards: [
    { id: "guardrails", label: "Permission checks", laneId: "next", points: 2 },
    { id: "invite", label: "Team invitations", laneId: "backlog", points: 3, dependsOn: ["guardrails"] },
    { id: "billing", label: "Invoice download", laneId: "friday", points: 3 },
    { id: "export", label: "Workspace export", laneId: "next", points: 4 }
  ]
}, Bt = /* @__PURE__ */ new Map(), _s = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet" };
function Tl(e) {
  Bt.set(e.kind, e);
}
function $l(e) {
  return typeof e == "string" && Bt.has(e);
}
function pn(e, n) {
  const t = e.kind && e.kind !== "release-plan" ? Bt.get(e.kind) : void 0;
  return t ? "New " + t.newCard(e, n) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Ce(e) {
  const n = Bt.get(e);
  if (!n) throw new Error(`The ${_s[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return n;
}
let Rt = null;
function El(e) {
  Rt = e;
}
function Rs() {
  return Rt !== null;
}
function Se() {
  if (!Rt) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return Rt;
}
const _ = (e) => "“" + e.replace(/[“”]/g, '"') + "”", un = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], Er = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Ko = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Jo = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), Ml = (e) => Ko(Jo(e)), Ws = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
  "twenty"
], qs = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : Ws.indexOf(e.toLowerCase()), js = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function li(e, n) {
  const t = /* @__PURE__ */ new Set(), r = (o) => {
    const i = Ko(o);
    i && t.add(i);
  };
  r(e), r(Jo(e));
  for (const o of [...t]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...t]) r(o.replace(new RegExp("^(?:" + n + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...t]) r(o.replace(new RegExp("\\s+(?:" + n + ")$", "i"), ""));
  return [...t];
}
const ho = "[^\\p{L}\\p{N}]", Mr = [
  (e, n) => e === n,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, n) => e.startsWith(n + " · "),
  (e, n) => n.length > 1 && new RegExp("^" + Er(n) + "(?:$|" + ho + ")", "u").test(e),
  (e, n) => n.length > 2 && new RegExp("(?:^|" + ho + ")" + Er(n) + "(?:$|" + ho + ")", "u").test(e)
], Pr = ["first", "second", "third", "fourth", "fifth"];
function zs(e, n, t) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + Pr.join("|") + "|last)\\s+(?:" + t + ")|(?:" + t + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Ko(Jo(n)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? Pr.indexOf(o) : qs(o) - 1;
  return e[i] ?? null;
}
function po(e, n, t, r, o) {
  const i = li(n, t);
  if (i.some((u) => js.test(u))) {
    const u = r && e.find((d) => d.id === r);
    return u ? { item: u, rank: 0 } : { pointing: !0 };
  }
  for (const u of i) {
    if (!u.startsWith("@")) continue;
    const d = e.find((k) => k.id === u.slice(1));
    if (d) return { item: d, rank: 0 };
  }
  for (const [u, d] of Mr.entries())
    for (const k of i) {
      const g = e.filter((S) => d(S.label.toLowerCase(), k.toLowerCase()));
      if (g.length === 1) return { item: g[0], rank: u };
      if (g.length > 1) return { several: g };
    }
  const l = o ? zs(e, n, t) : null;
  return l ? { item: l, rank: Mr.length } : {};
}
class $t extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(n, t, r = []) {
    super(n), this.reason = t, this.candidates = r;
  }
}
function Ao(e, n, t, r, o = !1) {
  return { find: (d) => {
    const k = po(e, d, n, r, o);
    if (k.item) return k.item;
    const g = li(d, n), S = g[g.length - 1];
    if (k.pointing) throw new $t("Select a " + t + " on the canvas first, or use its name.", "no-selection");
    if (k.several) {
      const O = [...new Set(k.several.map((m) => m.label))];
      throw new $t(O.length === 1 ? k.several.length + " " + t + "s are called " + _(O[0]) + ". Select the one you mean on the canvas and say “this " + t + "”." : "More than one " + t + " matches " + _(S) + ": " + un(O.slice(0, 6).map(_)) + ". Use the whole name.", "ambiguous", k.several.map((m) => m.id));
    }
    const A = e.map((O) => O.label);
    throw new $t("There is no " + t + " called " + _(S) + " here." + (A.length && A.length <= 6 ? " The " + t + "s are " + un(A.map(_)) + "." : A.length ? "" : " There are no " + t + "s yet."), "unknown", e.map((O) => O.id));
  }, attempt: (d) => po(e, d, n, r, o).item ?? null, rank: (d) => po(e, d, n, r, o).rank ?? 1 / 0 };
}
const di = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"], _e = [...di], In = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], ci = di.slice(5);
function Wt(e) {
  if (e.lanes[0]?.station) return "map";
  const n = ie(e);
  return n || (e.kind === "release-plan" ? "release-plan" : wn(e) ?? "lanes");
}
const F = {
  releaseLanes: "A release plan keeps the releases it came with. You can rename them and set how many points each holds.",
  releaseOrder: "A release plan keeps its releases in the order they came in: that order says which release is earlier. You can rename them and set how many points each holds.",
  releaseCards: "A release plan keeps the features it came with. You can rename them, move them and set their points.",
  keepsLanes: "This workshop keeps the lanes it came with. You can rename them, and rename and move its cards.",
  keepsOrder: "This workshop keeps its lanes in the order they came in. You can rename them, and rename and move its cards.",
  keepsCards: "This workshop keeps the cards it came with. You can rename them and move them between its lanes.",
  notPoints: "This workshop counts cards, not points. You can set how many cards a lane holds.",
  notWeighing: "Only a board of plain columns weighs one column against another.",
  mapPoints: "A map counts tokens, not points. You can set how many tokens a step holds.",
  notDepends: "Only a release plan keeps track of what depends on what.",
  notMap: "Choose an interactive map to edit its stations.",
  mapAddLane: "On a map a new step follows another one. Say which step it comes after.",
  mapCardLanes: "A map’s tokens go where its paths lead. Connect or disconnect steps instead.",
  mapOutcome: "A map says what happens when a token reaches a step. Change what that step says instead.",
  lines: "Lines join the cards of a lane workshop to notes and to each other. This board keeps the cards it came with.",
  businessLines: "Lines join the cards of a lane workshop to notes and to each other. Cards on this board carry no lines.",
  launchLanes: "A launch plan keeps the teams it came with. You can rename them and move tasks between them.",
  pipelineLanes: "A pipeline keeps the stages it came with. You can rename them and set how many deals a stage holds.",
  budgetLanes: "A budget keeps the teams it came with. Move money between them instead.",
  notTasks: "Only a launch plan's tasks take days and wait on each other.",
  notAmounts: "Only a pipeline's deals and a budget's line items carry an amount.",
  notTarget: "Only a pipeline has a forecast target.",
  notBudget: "Only a budget moves money between teams.",
  businessCards: "Cards on this board go where its rules let them.",
  noRules: "Only boards of columns and pipelines take rules for now."
}, So = {
  "launch-plan": F.launchLanes,
  pipeline: F.pipelineLanes,
  budget: F.budgetLanes,
  "hiring-plan": F.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, ue = (e, n) => Object.fromEntries(_e.filter((t) => !e.includes(t)).map((t) => [t, n])), me = (e, n, t = !1) => ({ type: "text", max: e, about: n, ...t && { optional: t } }), ne = (e, n = !1) => ({ type: "ref", of: "lane", about: e, ...n && { optional: n } }), de = (e) => ({ type: "ref", of: "card", about: e }), mo = (e) => ({ map: e }), ze = ue(["map"], F.notMap), Ne = (e, n = 1e9, t = 0, r = !1) => ({ type: "integer", min: t, max: n, about: e, ...r && { optional: r } }), Co = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: me(120, "The new name, 1 to 120 characters of plain text.") },
    boards: _e,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: ne("The lane or step."), label: me(80, "The new name, 1 to 80 characters of plain text.") },
    boards: _e,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: de("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: _e,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: me(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": F.releaseLanes, "customer-interviews": F.keepsLanes, "experiment-budget": F.keepsLanes, map: F.mapAddLane, ...So }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: ne("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": F.releaseLanes, "customer-interviews": F.keepsLanes, "experiment-budget": F.keepsLanes, ...So }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: ne("The lane or step it starts in."),
      label: me(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: Ne("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: Ne("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: Ne("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...ci],
    refusals: { "release-plan": F.releaseCards, "customer-interviews": F.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: de("The card or token.") },
    boards: _e,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: de("The card or token."),
      lane: ne("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." }
    },
    boards: _e,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: de("The token.") },
    boards: ["map"],
    refusals: ze
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: ne("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: _e.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": F.launchLanes, budget: F.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: de("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: In,
    refusals: { ...mo(F.mapCardLanes), ...ue([...In, "map"], F.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: de("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...ue(["release-plan", "lanes"], F.notPoints), map: F.mapPoints }
  },
  {
    kind: "set_weighing",
    summary: "On a board of columns, weigh one column against another (pros against cons): each card there counts its weight (1 to 5; a card with none counts 1) and the board says which way it leans. off: true stops weighing.",
    intent: !1,
    fields: {
      for: ne("The column that counts for (Pros).", !0),
      against: ne("The column that counts against (Cons).", !0),
      off: { type: "flag", optional: !0, about: "True to stop weighing (the cards keep their words; their weights are dropped)." }
    },
    boards: ["lanes"],
    refusals: ue(["lanes"], F.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: de("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...ue(["release-plan"], F.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: de("The card."),
      lane: ne("The lane."),
      whenPresent: me(160, "What it says when the card is there."),
      whenAbsent: me(160, "What it says otherwise."),
      label: me(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: In,
    refusals: { ...mo(F.mapOutcome), ...ue([...In, "map"], F.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: de("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: In,
    refusals: { ...mo(F.mapOutcome), ...ue([...In, "map"], F.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: _e,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: ne("The lane or step."), before: ne("Present it just before this one.", !0), after: ne("Present it just after this one.", !0) },
    boards: _e,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: ne("The step it follows."), label: me(80, "The new step’s name."), outcome: me(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: ze
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: ne("The step it goes in front of."),
      from: ne("Only the path from this step is taken over.", !0),
      label: me(80, "The new step’s name."),
      outcome: me(160, "What it says when a token arrives. Left out, its name.", !0)
    },
    boards: ["map"],
    refusals: ze
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: ne("Where the path starts."), to: ne("Where it leads.") },
    boards: ["map"],
    refusals: ze
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: ne("Where the path starts."), to: ne("Where it leads.") },
    boards: ["map"],
    refusals: ze
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: ne("The step."), outcome: me(160, "What it says.") },
    boards: ["map"],
    refusals: ze
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: ne("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: ze
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: ne("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: ze
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: ne("The step."), alt: me(240, "What the picture shows.") },
    boards: ["map"],
    refusals: ze
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: de("The card the line starts at."), to: de("The card it points to."), label: me(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: It()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: de("One card."), to: de("The other card.") },
    boards: ["lanes"],
    refusals: It()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: de("The card."),
      note: me(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: me(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: It()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: de("The card."), note: me(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: It()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: de("The task."),
      duration: Ne("Its days, 1 to 60.", 60, 1, !0),
      lag: Ne("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: ue(["launch-plan"], F.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: de("The task that waits."), waitsOn: de("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ue(["launch-plan"], F.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: de("The task that waits."), waitsOn: de("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ue(["launch-plan"], F.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: Ne("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: ue(["launch-plan"], F.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: de("The deal or line item."), amount: Ne("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: ue(["pipeline", "budget"], F.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: Ne("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: ue(["pipeline"], F.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: ne("The team giving."), to: ne("The team receiving."), amount: Ne("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: ue(["budget"], F.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: Ne("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: ue(["budget"], F.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: ue(["lanes", "pipeline"], F.noRules)
  },
  {
    kind: "set_rule",
    summary: "Change a rule: on, severity, max (a limit) or to (a path).",
    intent: !1,
    fields: {
      rule: me(64, "The rule id."),
      on: { type: "flag", optional: !0, about: "On or off." },
      severity: { type: "choice", values: ["refuse", "warn"], optional: !0, about: "refuse or warn." },
      max: { type: "integer", min: 1, max: 24, optional: !0, about: "A limit." },
      to: { type: "refs", of: "lane", min: 1, max: 4, optional: !0, about: "Where a path leads." },
      questions: { type: "list", max: 12, optional: !0, about: "An answer rule: how each question is graded, [{qid, type (single, multi, truefalse, order or match), keyRef, explain?}]. Never the answer." }
    },
    boards: ["lanes", "pipeline"],
    refusals: ue(["lanes", "pipeline"], F.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: me(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: ue(["lanes", "pipeline"], F.noRules) },
  {
    kind: "set_quiz",
    summary: "Make a board of columns a knowledge check, or change its questions: practice or graded, the column answer chips start in (tray), and its questions, one per stage. Grade them with an answer rule; answers are kept apart from the board.",
    intent: !1,
    fields: {
      mode: { type: "choice", values: ["practice", "graded"], optional: !0, about: "practice: the board may warn while chips are placed; graded: it says nothing until the attempt is submitted." },
      tray: ne("The column answer chips start in.", !0),
      questions: { type: "list", max: 12, optional: !0, about: "Its questions: [{qid, prompt, lanes (2 to 4 column ids), labels? (what each column says on this question), cards (its answer chip ids)}]." }
    },
    boards: ["lanes"],
    refusals: ue(["lanes"], "Only a board of plain columns can be a knowledge check.")
  },
  {
    kind: "set_appearance",
    summary: "Change how the board looks, on every kind of board; it moves nothing. Give one or more of the looks, or a lane with a color.",
    intent: !0,
    fields: {
      emphasis: ln(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: ln(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: ln(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: ln(["normal", "large"], "Header text size."),
      fill: ln(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: ln(["normal", "compact"], "Card size."),
      lane: ne("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: ln([...Object.keys(Mn), "none"], "With lane: its color, or none for its own.")
    },
    boards: _e,
    refusals: {}
  }
];
function ln(e, n) {
  return { type: "choice", values: e, optional: !0, about: n };
}
function It() {
  return { ...ue(["lanes"], F.businessLines), "release-plan": F.lines, "customer-interviews": F.lines, "experiment-budget": F.lines, map: F.lines };
}
const Ds = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", Nr = { kinds: ["capacity", "path", "gate", "bin", "answer"], keys: {
  // A knowledge check's answer rule: how each question is graded, never its answer (quiz.ts).
  questions: { type: "array", minItems: 1, maxItems: 12, items: {
    type: "object",
    required: ["qid", "type", "keyRef"],
    additionalProperties: !1,
    properties: { qid: { type: "string", maxLength: 64 }, type: { enum: ["single", "multi", "truefalse", "order", "match"] }, keyRef: { type: "string", maxLength: 64 }, explain: { type: "string", maxLength: 300 } }
  } }
} }, Fs = (e, n) => typeof e == "number" ? e : (n && e[n]) ?? e.default;
function Bs(e, n) {
  const t = { anyOf: [
    { type: "string", minLength: 1, maxLength: 200 },
    { type: "object", additionalProperties: !1, required: ["id"], properties: { id: { type: "string", minLength: 1, maxLength: 64 } } }
  ] }, r = (o, i) => i ? { anyOf: [o, { type: "null" }] } : o;
  switch (e.type) {
    case "text":
      return { type: "string", minLength: e.min ?? 1, maxLength: e.max, description: e.about };
    case "ref":
      return { ...t, description: e.about };
    case "refs":
      return { ...r({ type: "array", items: t, minItems: e.min, maxItems: e.max }, e.nullable), description: e.about };
    case "integer":
      return { ...r({ type: "integer", minimum: e.min, maximum: Fs(e.max, n) }, e.nullable), description: e.about };
    case "image":
      return { ...r({
        type: "object",
        additionalProperties: !1,
        required: ["src", "alt"],
        properties: { src: { type: "string", minLength: 1, maxLength: 2048 }, alt: { type: "string", minLength: 1, maxLength: 240 } }
      }, !0), description: e.about };
    case "choice":
      return { enum: e.values, description: e.about };
    case "flag":
      return { type: "boolean", description: e.about };
    case "number":
      return { type: "number", minimum: e.min, maximum: e.max, description: e.about };
    case "words":
      return { type: "array", items: { type: "string", minLength: 1, maxLength: e.each }, minItems: e.min, maxItems: e.max, description: e.about };
    case "list":
      return { type: "array", items: { type: "object" }, maxItems: e.max, description: e.about };
    case "rule":
      return { type: "object", required: ["kind"], additionalProperties: !1, properties: {
        kind: { enum: Nr.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: t,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: t,
        to: { type: "array", items: t, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: t,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: t,
        ...Nr.keys
      }, description: e.about };
  }
}
const ui = (e) => "optional" in e && e.optional === !0;
function Pl(e) {
  const n = e ? Wt(X(e)) : void 0;
  return Co.map((t) => {
    const r = Object.entries(t.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: t.summary,
      required: ["kind", ...r.filter(([, l]) => !ui(l)).map(([l]) => l)],
      properties: { kind: { const: t.kind }, ...Object.fromEntries(r.map(([l, u]) => [l, Bs(u, n)])) }
    }, i = { kind: t.kind, summary: t.summary, intent: t.intent, boards: [...t.boards], schema: o };
    if (n) {
      const l = t.kind === "set_card_points" && n === "lanes" && !e.weigh;
      i.accepted = t.boards.includes(n) && !l, i.accepted || (i.refusal = l ? F.notPoints : t.refusals[n]);
    }
    return i;
  });
}
const At = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function Hs(e, n) {
  const t = !!e.lanes[0]?.station, r = Ao(e.lanes, t ? At.step : At.lane, t ? "step" : "lane", n?.kind === "lane" ? n.id : void 0, !0), o = Ao(e.cards, t ? At.token : At.card, t ? "token" : "card", n?.kind === "card" ? n.id : void 0);
  if (!t) return { lanes: r, cards: o };
  const i = e.cards.filter((u) => !u.free), l = (u) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(u.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(u.trim()) ? e.cards[0] : null;
  return { lanes: r, cards: {
    find: (u) => l(u) ?? o.find(u),
    attempt: (u) => l(u) ?? o.attempt(u),
    rank: (u) => l(u) ? 0 : o.rank(u)
  } };
}
class D {
  constructor(n, t, r = null, o, i, l) {
    this.reason = n, this.code = t, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = l;
  }
}
function qt(e, n) {
  return n === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function _r(e) {
  delete e.weigh;
  for (const n of e.cards) delete n.points;
}
function Z(e, n, t = null, r) {
  try {
    return X(e);
  } catch (o) {
    throw new D(qt(o instanceof Error ? o.message : String(o), n), "refused", t, r);
  }
}
function Gs(e, n) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(n.fields, r)) return n.kind + " does not take " + r + ".";
  const t = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(n.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (ui(o)) continue;
      return n.kind + " needs " + r + ".";
    }
    const l = n.kind + " needs " + r + " as ";
    switch (o.type) {
      case "text":
        if (typeof i != "string") return l + "text.";
        break;
      case "ref":
        if (!t(i)) return l + "an id or a name.";
        break;
      case "refs":
        if (i === null && o.nullable) break;
        if (!Array.isArray(i) || i.length > o.max || !i.every(t)) return l + "a list of up to " + o.max + " ids or names" + (o.nullable ? ", or null." : ".");
        break;
      case "integer":
        if (i === null && o.nullable) break;
        if (typeof i != "number" || !Number.isFinite(i)) return l + "a number" + (o.nullable ? " or null." : ".");
        break;
      case "image":
        if (i === null) break;
        if (!i || typeof i != "object" || typeof i.src != "string" || typeof i.alt != "string" || Object.keys(i).some((u) => u !== "src" && u !== "alt")) return l + "{src, alt} or null.";
        break;
      case "choice":
        if (!o.values.includes(i)) return l + o.values.join(", ") + ".";
        break;
      case "flag":
        if (typeof i != "boolean") return l + "true or false.";
        break;
      case "number":
        if (typeof i != "number" || !Number.isFinite(i)) return l + "a number.";
        break;
      case "words":
        if (!Array.isArray(i) || i.length > o.max || !i.every((u) => typeof u == "string")) return l + "a list of up to " + o.max + " words.";
        break;
      case "list":
        if (!Array.isArray(i) || i.length > o.max || !i.every((u) => u && typeof u == "object" && !Array.isArray(u))) return l + "a list of up to " + o.max + " objects.";
        break;
      case "rule":
        if (!i || typeof i != "object" || Array.isArray(i) || typeof i.kind != "string") return l + "an object with a kind.";
        break;
    }
  }
  return null;
}
function Us(e, n, t, r, o) {
  const i = structuredClone(e), l = t === "map", u = t === "release-plan", d = Hs(i, r), k = { lane: l ? "step" : "lane", card: l ? "token" : "card" };
  function g(c, v, I, C, E = null) {
    if (typeof I == "object") {
      const P = c.find((G) => G.id === I.id);
      if (!P) throw new D("That " + C + " is no longer on the workshop.", "gone", E);
      return P;
    }
    const T = c.find((P) => P.id === I);
    if (T) return T;
    try {
      return v.find(I);
    } catch (P) {
      if (!(P instanceof $t)) throw P;
      const G = P.reason === "ambiguous" ? "ambiguous_reference" : P.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new D(P.message, G, E, void 0, P.candidates.length ? P.candidates : void 0);
    }
  }
  const S = (c, v = null) => g(i.lanes, d.lanes, c, "lane", v), A = (c, v = null) => g(i.cards, d.cards, c, "card", v), O = (c) => {
    try {
      return S(c);
    } catch {
      return null;
    }
  }, m = (c, v, I = {}, C = !0) => ({ board: c, said: v, changed: C, ...I }), L = (c) => tn(i, c), M = (c) => l ? "The presentation opens with " + _(c[0].label) + "." : "The presentation now runs " + c.map((v) => _(v.label)).join(", then ") + ".";
  if (n.kind === "add_rule" || n.kind === "set_rule" || n.kind === "remove_rule")
    return Se().edit(i, n, o, {
      lane: (c) => S(c),
      card: (c) => A(c),
      done: (c, v, I) => m(c, v, I),
      refuse: (c, v = {}) => {
        throw new D(c, v.code ?? "refused", v.laneId ?? null, v.cardId);
      }
    });
  if (n.kind === "set_quiz") {
    const { kind: c, tray: v, ...I } = n;
    if (v === void 0 && !Object.keys(I).length) throw new D("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const C = i.quiz;
    if (!C && (v === void 0 || I.questions === void 0)) throw new D("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const E = { mode: I.mode ?? C?.mode ?? "practice", tray: v === void 0 ? C.tray : S(v).id, questions: I.questions ?? C.questions }, T = Z({ ...i, quiz: E }, t), P = T.quiz.questions.length, G = JSON.stringify(T.quiz) !== JSON.stringify(C ?? null);
    return m(T, "The knowledge check has " + P + (P === 1 ? " question" : " questions") + ", " + (T.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, G);
  }
  if (n.kind === "set_appearance") {
    const { kind: c, lane: v, ...I } = n;
    if (!Object.keys(I).length) throw new D("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (I.color === void 0 != (v === void 0)) throw new D("A color is for one column: name the column and the color.", "invalid_edit");
    let C;
    if (v !== void 0) {
      const T = typeof v == "string" ? v.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", P = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(_t).find(([W, z]) => (typeof v == "object" ? v.id : T) === W || T === W.slice(2) || T === z.toLowerCase()) : void 0, G = P ? null : S(v);
      C = P ? { key: P[0], label: P[1] } : { key: G.id, label: G.label };
    }
    const E = Ps(i, I, C);
    return m(E.board, E.said, C && !C.key.startsWith("q-") ? { laneId: C.key } : {}, E.changed);
  }
  if (ci.includes(t)) {
    n.kind === "add_card" && Rr(n, t, S(n.lane).id);
    const c = {
      card: (I) => A(I),
      lane: (I) => S(I),
      refuse: (I, C = {}) => {
        throw new D(I, C.code ?? "refused", C.laneId ?? null, C.cardId, void 0, C.limits);
      },
      settle: (I, C = null, E) => Z(I, t, C, E),
      done: (I, C, E) => m(I, C, E),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, v = Ce(t).edit(i, n, c);
    if (v) return v;
  }
  switch (n.kind) {
    case "rename_workshop": {
      i.title = n.title;
      const c = Z(i, t);
      return m(c, "Renamed the " + (l ? "map" : "workshop") + " to " + _(c.title) + ".");
    }
    case "rename_lane": {
      const c = S(n.lane), v = c.label;
      c.label = n.label;
      const I = Z(i, t, c.id);
      return m(I, "Renamed " + _(v) + " to " + _(I.lanes.find((C) => C.id === c.id).label) + ".", { laneId: c.id });
    }
    case "rename_card": {
      const c = A(n.card), v = c.label;
      c.label = n.label;
      const I = Z(i, t, c.laneId, c.id);
      return m(I, "Renamed " + _(v) + " to " + _(I.cards.find((C) => C.id === c.id).label) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new D("A workshop can have up to five lanes. Remove one first.", "refused");
      if (n.capacity !== void 0 && (!Number.isInteger(n.capacity) || n.capacity < 1 || n.capacity > 24))
        throw new D("A lane can hold from 1 to 24 cards.", "refused");
      let c;
      try {
        c = ll(i, { label: n.label, ...n.capacity !== void 0 && { capacity: n.capacity } });
      } catch (I) {
        throw new D(qt(I.message, t), "refused");
      }
      const v = c.lanes[c.lanes.length - 1];
      return m(c, "Added the lane " + _(v.label) + ".", { laneId: v.id });
    }
    case "remove_lane": {
      const c = S(n.lane), v = i.cards.filter((I) => I.laneId === c.id);
      if (l) {
        if (v.length) throw new D(_(v[0].label) + " is at " + _(c.label) + ". Move it to another step first.", "refused", c.id);
        if (i.lanes.length <= 2) throw new D("A map needs at least two steps.", "refused", c.id);
      } else {
        if (v.length) throw new D(_(c.label) + " holds " + v.length + (v.length === 1 ? " card" : " cards") + ". Move or remove " + (v.length === 1 ? "it" : "them") + " first.", "refused", c.id);
        if (i.lanes.length <= 2) throw new D("A workshop needs at least two columns.", "refused", c.id);
      }
      i.lanes = i.lanes.filter((I) => I !== c);
      for (const I of i.lanes) I.station && (I.station.next = I.station.next.filter((C) => C !== c.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((I) => I !== c.id));
      for (const I of i.cards) I.allowedLaneIds && (I.allowedLaneIds = I.allowedLaneIds.filter((C) => C !== c.id));
      return St(i, (I) => I.laneId === c.id), i.behaviour && (i.behaviour = Se().dropLane(i.behaviour, c.id)), i.weigh && (i.weigh.for === c.id || i.weigh.against === c.id) && _r(i), m(Z(i, t), "Removed the " + k.lane + " " + _(c.label) + ".", { laneId: c.id });
    }
    case "add_card": {
      const c = S(n.lane);
      if (l) {
        if (n.allowedLanes !== void 0) throw new D(F.mapCardLanes, "not_on_this_board", c.id);
        if (n.free) {
          if (i.cards.length >= 24) throw new D("A workshop can have up to 24 cards. Remove one first.", "refused", c.id);
          const W = ut(i, "card");
          i.cards.push({ id: W, label: Ut(n.label?.trim() || pn(i)), laneId: c.id, free: !0 });
          const z = Z(i, t, c.id);
          return m(z, "Added " + _(z.cards.find((fe) => fe.id === W).label) + " to " + _(c.label) + ".", { laneId: c.id, cardId: W });
        }
        let E = n.label;
        if (E === void 0) {
          let W = i.cards.length + 1;
          for (; i.cards.some((z) => z.label === "Token " + W); ) W++;
          E = "Token " + W;
        }
        const T = new Set([...i.lanes, ...i.cards].map((W) => W.id));
        let P = 1;
        for (; T.has("token-" + P); ) P++;
        i.cards.push({ id: "token-" + P, label: E, laneId: c.id });
        const G = Z(i, t, c.id);
        return m(G, "Added " + _(G.cards[G.cards.length - 1].label) + " at " + _(c.label) + ".", { laneId: c.id, cardId: "token-" + P });
      }
      if (Rr(n, t, c.id), i.cards.length >= 24) throw new D("A workshop can have up to 24 cards. Remove one first.", "refused", c.id);
      if (c.capacity !== void 0 && L(c.id) >= c.capacity)
        throw new D(_(c.label) + " is full: it holds " + c.capacity + (c.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", c.id);
      const v = n.allowedLanes && [...new Set(n.allowedLanes.map((E) => S(E).id))];
      let I;
      try {
        I = dl(i, c.id, { label: n.label?.trim() || pn(i), ...v && { allowedLaneIds: v } });
      } catch (E) {
        throw new D(qt(E.message, t), "refused", c.id);
      }
      const C = I.cards[I.cards.length - 1];
      return m(I, "Added " + (C.label ? _(C.label) : "an empty card") + " to " + _(c.label) + ".", { laneId: c.id, cardId: C.id });
    }
    case "remove_card": {
      const c = A(n.card);
      if (l && !c.free && i.cards.filter((v) => !v.free).length === 1) throw new D("A map needs at least one token.", "refused", c.laneId, c.id);
      if (u && i.cards.length === 1) throw new D("A release plan needs at least one feature.", "refused", c.laneId, c.id);
      if (t === "launch-plan" && i.cards.length === 1) throw new D("A launch plan needs at least one task.", "refused", c.laneId, c.id);
      i.cards = i.cards.filter((v) => v !== c);
      for (const v of i.cards)
        v.dependsOn?.includes(c.id) && (v.dependsOn = v.dependsOn.filter((I) => I !== c.id), v.dependsOn.length || delete v.dependsOn);
      return St(i, (v) => v.cardId === c.id), m(Z(sl(i, c.id), t, c.laneId), "Removed the " + k.card + " " + _(c.label) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "move_card": {
      const c = typeof n.lane == "object" ? i.lanes.find((C) => C.id === n.lane.id) ?? null : O(n.lane), v = A(n.card, c?.id ?? null), I = S(n.lane, v.laneId);
      return J(v, I, n.override === !0);
    }
    case "advance_card": {
      const c = A(n.card), v = i.lanes.find((C) => C.id === c.laneId), I = v.station.next.map((C) => i.lanes.find((E) => E.id === C)).filter((C) => !!C);
      if (!I.length) throw new D(_(c.label) + " is at " + _(v.label) + ", and no path leads on from there.", "refused", v.id, c.id);
      if (I.length > 1)
        throw new D("From " + _(v.label) + " the path goes to " + I.map((C) => _(C.label)).join(" or ") + ". Say which, such as “Move " + c.label + " to " + I[0].label + "”.", "refused", v.id, c.id);
      return J(c, I[0]);
    }
    case "set_lane_capacity": {
      const c = S(n.lane), v = i.behaviour && Se().setLimit(i, c.id, n.capacity, o);
      if (typeof v == "string") throw new D(v, "refused", c.id);
      if (v) return m(v, _(c.label) + (n.capacity === null ? " now holds any number of cards." : " now holds up to " + n.capacity + " cards."), { laneId: c.id });
      const I = l ? "token" : u ? "point" : "card";
      if (n.capacity === null)
        return delete c.capacity, m(Z(i, t, c.id), l ? "Removed the limit at " + _(c.label) + "." : _(c.label) + " now holds any number of " + I + "s.", { laneId: c.id });
      const C = u ? 576 : 24;
      if (!Number.isInteger(n.capacity) || n.capacity < 1 || n.capacity > C)
        throw new D((l ? "A step" : "A lane") + " can hold from 1 to " + C + " " + I + "s.", "refused", c.id);
      const E = u ? i.cards.reduce((T, P) => T + (P.laneId === c.id ? P.points ?? 1 : 0), 0) : L(c.id);
      if (E > n.capacity)
        throw new D(_(c.label) + " already holds " + E + " " + I + (E === 1 ? "" : "s") + ". Move some " + (l ? "on" : "out") + " first, or choose a higher " + (u ? "budget" : "number") + ".", "refused", c.id);
      return c.capacity = n.capacity, m(Z(i, t, c.id), _(c.label) + " now holds up to " + n.capacity + " " + I + (n.capacity === 1 ? "" : "s") + ".", { laneId: c.id });
    }
    case "set_card_lanes": {
      const c = A(n.card);
      if (n.lanes === null)
        return delete c.allowedLaneIds, m(Z(i, t, c.laneId, c.id), _(c.label) + " can now go in any lane.", { laneId: c.laneId, cardId: c.id });
      const v = [...new Set(n.lanes.map((C) => S(C)))], I = i.lanes.find((C) => C.id === c.laneId);
      if (!v.includes(I)) throw new D(_(c.label) + " is in " + _(I.label) + " now. Include " + _(I.label) + ", or move the card first.", "refused", I.id, c.id);
      return c.allowedLaneIds = v.map((C) => C.id), m(Z(i, t, c.laneId, c.id), _(c.label) + " can now go only in " + un(v.map((C) => _(C.label))) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "set_weighing": {
      if (n.off) {
        if (n.for !== void 0 || n.against !== void 0) throw new D("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (_r(i), m(Z(i, t), "The board counts cards again: it no longer weighs one column against another.")) : m(i, "This board does not weigh its columns.", {}, !1);
      }
      if (n.for === void 0 || n.against === void 0) throw new D("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const c = S(n.for), v = S(n.against);
      if (c === v) throw new D("Weigh two different columns against each other.", "refused", c.id);
      return i.weigh?.for === c.id && i.weigh.against === v.id ? m(i, _(c.label) + " is already weighed against " + _(v.label) + ".", { laneId: c.id }, !1) : (i.weigh = { for: c.id, against: v.id }, m(Z(i, t, c.id), "Weighing " + _(c.label) + " against " + _(v.label) + ": each card counts its weight (1 if it has none).", { laneId: c.id }));
    }
    case "set_card_points": {
      const c = A(n.card);
      if (t === "lanes") {
        if (!i.weigh) throw new D(F.notPoints, "not_on_this_board", c.laneId, c.id);
        if (!Number.isInteger(n.points) || n.points < 1 || n.points > at) throw new D("A card weighs from 1 to " + at + ".", "refused", c.laneId, c.id);
        const v = yi(c) === n.points && c.points !== void 0;
        return c.points = n.points, m(Z(i, t, c.laneId, c.id), _(c.label) + " now weighs " + n.points + ".", { laneId: c.laneId, cardId: c.id }, !v);
      }
      if (!Number.isInteger(n.points) || n.points < 1 || n.points > 24) throw new D("A feature takes from 1 to 24 points.", "refused", c.laneId, c.id);
      return c.points = n.points, m(Z(i, t, c.laneId, c.id), _(c.label) + " now takes " + n.points + (n.points === 1 ? " point." : " points."), { laneId: c.laneId, cardId: c.id });
    }
    case "set_card_dependencies": {
      const c = A(n.card), v = [...new Set(n.dependsOn.map((C) => A(C)))], I = { laneId: c.laneId, cardId: c.id };
      if (n.mode === "remove") {
        const C = v.filter((E) => c.dependsOn?.includes(E.id));
        if (!C.length) throw new D(_(c.label) + " does not depend on " + un(v.map((E) => _(E.label))) + ".", "refused", c.laneId, c.id);
        return c.dependsOn = c.dependsOn.filter((E) => !C.some((T) => T.id === E)), c.dependsOn.length || delete c.dependsOn, m(Z(i, t, c.laneId, c.id), _(c.label) + " no longer depends on " + un(C.map((E) => _(E.label))) + ".", I);
      }
      if (!v.length) {
        if (n.mode === "add") throw new D("Name the features " + _(c.label) + " depends on.", "refused", c.laneId, c.id);
        return delete c.dependsOn, m(Z(i, t, c.laneId, c.id), _(c.label) + " no longer depends on anything.", I);
      }
      if (v.includes(c)) throw new D("A feature can’t depend on itself.", "refused", c.laneId, c.id);
      return c.dependsOn = [.../* @__PURE__ */ new Set([...n.mode === "add" ? c.dependsOn ?? [] : [], ...v.map((C) => C.id)])], m(Z(i, t, c.laneId, c.id), _(c.label) + " now depends on " + un(v.map((C) => _(C.label))) + ".", I);
    }
    case "set_outcome": {
      const c = A(n.card), v = S(n.lane), I = i.signals ?? (i.signals = []), C = n.label, E = C === void 0 ? I.filter((W) => W.cardId === c.id && W.laneId === v.id) : I.filter((W) => W.cardId === c.id && W.label.toLowerCase() === C.toLowerCase());
      if (C !== void 0 && E.length > 1) throw new D("Two outcomes on this card have that name.", "refused", v.id, c.id);
      if (!E.length && I.length >= 24) throw new D("A workshop can have up to 24 outcomes. Remove one first.", "refused", v.id, c.id);
      let T = 1;
      for (; I.some((W) => W.id === "signal-" + T); ) T++;
      const G = { label: C ?? E[0]?.label ?? (c.label + " in " + v.label).slice(0, 80).trim(), cardId: c.id, laneId: v.id, whenPresent: n.whenPresent, whenAbsent: n.whenAbsent };
      return E.length ? Object.assign(E[0], G) : I.push({ id: "signal-" + T, ...G }), m(Z(i, t, v.id, c.id), "When " + _(c.label) + " is in " + _(v.label) + " the workshop says " + _(n.whenPresent) + ". Otherwise it says " + _(n.whenAbsent) + ".", { laneId: v.id, cardId: c.id });
    }
    case "remove_outcome": {
      const c = A(n.card), v = (i.signals ?? []).filter((I) => I.cardId === c.id);
      if (n.outcome === void 0) {
        if (!v.length) throw new D(_(c.label) + " has no outcome to remove.", "refused", c.laneId, c.id);
        St(i, (I) => I.cardId === c.id);
      } else {
        const I = g(v, Ao(v, "outcomes?", "outcome"), n.outcome, "outcome", c.laneId);
        St(i, (C) => C.id === I.id);
      }
      return m(Z(i, t, c.laneId, c.id), "Removed the outcome from " + _(c.label) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "set_presentation_order": {
      const c = n.lanes.map((v) => S(v));
      if (c.length !== i.lanes.length || new Set(c).size !== i.lanes.length) throw new D("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = c.map((v) => v.id), m(Z(i, t), M(c));
    }
    case "present_lane": {
      if (n.before !== void 0 && n.after !== void 0) throw new D("Say before or after, not both.", "invalid_edit");
      const c = S(n.lane), v = n.before ?? n.after, I = v === void 0 ? void 0 : S(v);
      if (I && I.id === c.id) throw new D("Choose two different scenes.", "refused", c.id);
      const C = Xo(i).filter((E) => E.id !== c.id);
      return C.splice(I ? C.findIndex((E) => E.id === I.id) + (n.after !== void 0 ? 1 : 0) : 0, 0, c), i.presentationOrder = C.map((E) => E.id), m(Z(i, t, c.id), M(C), { laneId: c.id });
    }
    case "add_station": {
      const c = S(n.from);
      let v;
      try {
        v = ri(i, c.id, { label: n.label, outcome: n.outcome ?? n.label });
      } catch (C) {
        throw new D(C.message, "refused", c.id);
      }
      const I = v.lanes[v.lanes.length - 1];
      return m(v, "Added a path from " + _(c.label) + " to " + _(I.label) + ".", { laneId: I.id });
    }
    case "insert_station": {
      const c = S(n.before), v = n.from === void 0 ? void 0 : S(n.from), I = v ? [v] : i.lanes.filter((T) => T.station.next.includes(c.id));
      if (v && !v.station.next.includes(c.id))
        throw new D("There is no path from " + _(v.label) + " to " + _(c.label) + ". Try “Add " + n.label + " after " + v.label + "”.", "refused", v.id);
      if (!I.length) throw new D("Nothing leads to " + _(c.label) + " yet. Try “Add " + n.label + " after " + c.label + "”.", "refused", c.id);
      let C;
      try {
        C = ri(i, I[0].id, { label: n.label, outcome: n.outcome ?? n.label });
      } catch (T) {
        throw new D(T.message, "refused", c.id);
      }
      const E = C.lanes[C.lanes.length - 1];
      for (const T of C.lanes)
        I.some((P) => P.id === T.id) && (T.station.next = [...new Set(T.station.next.map((P) => P === c.id ? E.id : P))]);
      return E.station.next = [c.id], m(Z(C, t, E.id), "Added " + _(E.label) + " before " + _(c.label) + ".", { laneId: E.id });
    }
    case "connect_stations": {
      const c = S(n.from), v = S(n.to);
      if (c.id === v.id) throw new D("Connect two different steps.", "refused", c.id);
      return c.station.next.includes(v.id) ? m(i, _(c.label) + " already leads to " + _(v.label) + ".", { laneId: c.id }, !1) : (c.station.next.push(v.id), m(Z(i, t, c.id), "Connected " + _(c.label) + " to " + _(v.label) + ".", { laneId: c.id }));
    }
    case "disconnect_stations": {
      const c = S(n.from), v = S(n.to);
      if (!c.station.next.includes(v.id)) throw new D("There is no path between " + _(c.label) + " and " + _(v.label) + ".", "refused", c.id);
      return c.station.next = c.station.next.filter((I) => I !== v.id), m(Z(i, t, c.id), "Removed the path from " + _(c.label) + " to " + _(v.label) + ".", { laneId: c.id });
    }
    case "set_station_outcome": {
      const c = S(n.station);
      return c.station.outcome = n.outcome, m(Z(i, t, c.id), "Changed what happens at " + _(c.label) + ".", { laneId: c.id });
    }
    case "set_station_position": {
      const c = S(n.station);
      return Object.assign(c.station, { column: n.column, row: n.row }), m(Z(i, t, c.id), "Moved " + _(c.label) + " to column " + (n.column + 1) + ", row " + (n.row + 1) + ".", { laneId: c.id });
    }
    case "set_station_image": {
      const c = S(n.station);
      return n.image === null ? (delete c.station.image, m(Z(i, t, c.id), "Removed the image at " + _(c.label) + ".", { laneId: c.id })) : (c.station.image = { src: n.image.src, alt: n.image.alt }, m(Z(i, t, c.id), "Updated the image at " + _(c.label) + ".", { laneId: c.id }));
    }
    case "set_station_image_alt": {
      const c = S(n.station);
      if (!c.station.image) throw new D("Add a station image before changing its description.", "refused", c.id);
      return c.station.image.alt = n.alt, m(Z(i, t, c.id), "Updated the image description at " + _(c.label) + ".", { laneId: c.id });
    }
    case "connect_cards":
    case "connect_note": {
      const c = A(n.card);
      let v = c.id, I, C;
      if (n.kind === "connect_cards") {
        const W = A(n.to, c.laneId);
        if (W.id === c.id) throw new D("A line joins two different cards.", "refused", c.laneId, c.id);
        I = W.id, C = _(W.label);
      } else {
        const W = n.note.trim();
        if (i.cards.some((z) => z.id === W) || i.lanes.some((z) => z.id === W))
          throw new D("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", c.laneId, c.id);
        I = W, C = "the note " + W, n.direction === "from_note" && ([v, I] = [I, v]);
      }
      const E = Ui(i, v, I, n.label ? { label: n.label } : {}), T = st(i, E);
      if (T) throw new D(T, "refused", c.laneId, c.id);
      const P = Nt(i, E), G = v === c.id;
      return m(
        P,
        G ? "Drew a line from " + _(c.label) + " to " + C + "." : "Drew a line from " + C + " to " + _(c.label) + ".",
        { laneId: c.laneId, cardId: c.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const c = A(n.card), v = n.kind === "disconnect_cards" ? A(n.to, c.laneId).id : n.note.trim(), I = n.kind === "disconnect_cards" ? _(i.cards.find((T) => T.id === v).label) : "the note " + v, C = (T) => T.parentId === c.id && T.childId === v || T.parentId === v && T.childId === c.id, E = i.lines ?? [];
      return E.some(C) ? (i.lines = E.filter((T) => !C(T)), m(Z(i, t, c.laneId, c.id), "Took away the line between " + _(c.label) + " and " + I + ".", { laneId: c.laneId, cardId: c.id })) : m(e, _(c.label) + " and " + I + " are not joined by a line.", { laneId: c.laneId, cardId: c.id }, !1);
    }
  }
  throw new D("This workshop does not take " + n.kind + ".", "not_on_this_board");
  function J(c, v, I = !1) {
    const C = { laneId: v.id, cardId: c.id };
    if (c.laneId === v.id)
      return m(e, _(c.label) + " is already " + (l ? "at " : "in ") + _(v.label) + ".", C, !1);
    const E = fn(e, c.id, v.id);
    if (!E) {
      const T = He(e, c.id, v.id) ?? "That move is not available.", P = dt(e, c.id, v.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (I && P) return m(Z(P, t, v.id, c.id), "Moved " + _(c.label) + " to " + _(v.label) + " anyway. " + T, C);
      const G = new D(T, "refused", v.id, c.id);
      throw P && (G.overridable = !0), G;
    }
    return m(Z(E, t, v.id, c.id), "Moved " + _(c.label) + " to " + _(v.label) + ".", C);
  }
}
function Rr(e, n, t) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(n === "launch-plan" || n === "hiring-plan" ? o !== "amount" && (o !== "band" || n === "hiring-plan") : (n === "pipeline" || n === "budget") && o === "amount"));
  if (r) throw new D(r === "amount" ? F.notAmounts : F.notTasks, "not_on_this_board", t);
}
function St(e, n) {
  e.signals && (e.signals = e.signals.filter((t) => !n(t)), e.signals.length || delete e.signals);
}
function Ee(e, n, t = {}) {
  const r = (S) => ({ refused: { index: 0, kind: null, laneId: null, ...S } });
  let o;
  try {
    o = X(e);
  } catch (S) {
    return r({ reason: "The workshop cannot be read: " + (S instanceof Error ? S.message : String(S)), code: "invalid_board" });
  }
  if (!Array.isArray(n) || n.length < 1 || n.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, l = [], u = [], d = { by: (t.actor?.by ?? "an agent").slice(0, 80), at: t.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: t.actor?.via ?? "exec" };
  for (const [S, A] of n.entries()) {
    const O = A?.kind, m = Co.find((E) => E.kind === O);
    if (!A || typeof A != "object" || !m)
      return r({
        index: S,
        kind: typeof O == "string" ? O : null,
        code: "invalid_edit",
        reason: "There is no edit called " + _(String(O)) + ". The edits are " + un(Co.map((E) => E.kind)) + "."
      });
    const L = Gs(A, m);
    if (L) return r({ index: S, kind: m.kind, code: "invalid_edit", reason: L });
    const M = Wt(o);
    if (!m.boards.includes(M))
      return r({ index: S, kind: m.kind, code: "not_on_this_board", reason: m.refusals[M] ?? "This workshop does not take " + m.kind + "." });
    const J = (A.kind === "move_card" || A.kind === "set_task" || A.kind === "nest_card" || A.kind === "place_tile") && A.override !== !0, c = (E, T) => {
      if (!J || E !== "refused") return { reason: T };
      const P = Ee(o, [{ ...A, override: !0 }], t);
      return "refused" in P ? { reason: T } : { reason: P.report.overrides?.[0]?.sentence ?? T, overridable: !0 };
    };
    let v;
    try {
      v = Us(o, A, M, t.selection, d);
    } catch (E) {
      if (!(E instanceof D)) throw E;
      const T = E.overridable ? { reason: E.reason, overridable: !0 } : c(E.code, E.reason);
      return r({
        index: S,
        kind: m.kind,
        ...T,
        code: E.code,
        laneId: E.laneId,
        ...E.cardId && { cardId: E.cardId },
        ...E.candidates && { candidates: E.candidates },
        ...E.limits && { limits: E.limits }
      });
    }
    const I = o.behaviour && !Ds(m.kind) && m.kind !== "set_appearance" ? Se().check(o, v.board) : null;
    if (I && "refused" in I)
      return r({ index: S, kind: m.kind, ...c("refused", I.refused.sentence), code: "refused", laneId: I.refused.laneId, cardId: I.refused.cardId });
    const C = Qs(o, v.board);
    if (C) return r({ index: S, kind: m.kind, reason: C, code: "not_on_this_board", laneId: v.laneId ?? null });
    if (A.override === !0)
      for (const E of v.board.cards)
        E.override && Za(o, E) && u.push({ index: S, cardId: E.id, laneId: E.laneId, fromLaneId: E.override.from, sentence: E.override.sentence });
    o = v.board, l.push({
      index: S,
      kind: m.kind,
      said: v.said,
      changed: v.changed ?? !0,
      ...v.laneId && { laneId: v.laneId },
      ...v.cardId && { cardId: v.cardId }
    });
  }
  const k = new Map(i.cards.map((S) => [S.id, S.laneId])), g = o.cards.flatMap((S) => {
    const A = k.get(S.id);
    return A === void 0 || A === S.laneId ? [] : [{ cardId: S.id, fromLaneId: A, toLaneId: S.laneId }];
  });
  return { workshop: o, report: { edits: l, movedCards: g, ...u.length && { overrides: u } } };
}
function Ks(e, n) {
  const t = ie(e);
  if (t === "pipeline") {
    if (e.forecast?.currency !== n.forecast?.currency) return "A pipeline keeps the currency it was made in.";
    const r = e.lanes.find((o) => {
      const i = n.lanes.find((l) => l.id === o.id);
      return o.role !== i.role || o.probability !== i.probability;
    });
    if (r) return `${r.label} keeps its chance to win and what it holds (open, won or lost). Rename it or set how many deals it holds instead.`;
  }
  if (t === "budget") {
    const r = e.budget, o = n.budget;
    if (!o || r.currency !== o.currency || r.step !== o.step) return "A budget keeps its currency and its step.";
    const i = Ce(t).fixed?.(e, n);
    if (i) return i;
    const l = e.lanes.find((u) => {
      const d = n.lanes.find((k) => k.id === u.id);
      return u.floor !== d.floor || u.cap !== d.cap || u.capacity !== d.capacity;
    });
    if (l) return `${l.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return t === "launch-plan" && e.lanes.some((r) => r.capacity !== n.lanes.find((o) => o.id === r.id).capacity) ? F.launchLanes : t && Ce(t).fixed?.(e, n) || null;
}
const Js = {
  lanes: "lane workshop",
  "release-plan": "release plan",
  "customer-interviews": "interview workshop",
  "experiment-budget": "budget workshop",
  map: "map",
  "launch-plan": "launch plan",
  pipeline: "sales pipeline",
  budget: "budget",
  "hiring-plan": "hiring plan",
  nest: "nested board",
  grid: "grid sheet"
};
function Qs(e, n) {
  const t = X(e), r = Wt(t);
  let o;
  try {
    o = X(n);
  } catch (d) {
    return qt(d instanceof Error ? d.message : String(d), r);
  }
  const i = Wt(o), l = (d, k) => d.lanes.length === k.lanes.length && d.lanes.every((g) => k.lanes.some((S) => S.id === g.id)), u = (d, k) => d.lanes.every((g, S) => k.lanes[S]?.id === g.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return l(t, o) ? F.keepsCards : F.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !u(t, o)) return F.keepsOrder;
  if (ie(t) && i === r && r !== "grid" && !(l(t, o) && u(t, o))) return So[r];
  if (ie(t) && i === r) {
    const d = Ks(t, o);
    if (d) return d;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!l(t, o)) return F.releaseLanes;
    if (!u(t, o)) return F.releaseOrder;
    if (o.cards.some((d) => !t.cards.some((k) => k.id === d.id))) return F.releaseCards;
  }
  return r !== i ? "This board is a " + Js[r] + ", and it stays one. Put another kind of workshop on a board of its own." : t.behaviour || o.behaviour ? Se().replacement(t, o) : null;
}
const Ys = ["single", "multi", "truefalse", "order", "match"], Fe = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6 }), Zs = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, K = (e) => {
  throw new Error(e);
}, mn = (e, n) => e && typeof e == "object" && !Array.isArray(e) ? e : K(n), Xe = (e, n) => typeof e == "string" && Zs.test(e) ? e : K(n);
function Oo(e, n, t) {
  return typeof e != "string" || !e.trim() || e.trim().length > n ? K(t + " has 1 to " + n + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? K("Use plain text without control characters.") : e.trim();
}
const en = (e, n, t) => {
  const r = Object.keys(e).find((o) => !n.includes(o));
  r && K(t + " does not take " + r + ".");
}, Vs = (e) => e + (e % 10 === 1 && e % 100 !== 11 ? "st" : e % 10 === 2 && e % 100 !== 12 ? "nd" : e % 10 === 3 && e % 100 !== 13 ? "rd" : "th");
function Xs(e, n, t) {
  const r = mn(e, "A knowledge check’s questions are an object.");
  en(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && K("A knowledge check is for practice or graded.");
  const o = Xe(r.tray, "Name the column answer chips start in.");
  n.includes(o) || K("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > Fe.questions) && K("A knowledge check has 1 to " + Fe.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = r.questions.map((d, k) => {
    const g = mn(d, "A question is an object.");
    en(g, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const S = Xe(g.qid, "Question IDs are short alphanumeric slugs.");
    l.has(S) && K("Each question has its own ID."), l.add(S);
    const A = Oo(g.prompt, Fe.prompt, "Question " + (k + 1));
    (!Array.isArray(g.lanes) || g.lanes.length < 2 || g.lanes.length > 4) && K("Question " + (k + 1) + " has 2 to 4 columns to answer in.");
    const O = g.lanes.map((L) => Xe(L, "Name a question’s columns by their IDs."));
    new Set(O).size !== O.length && K("Question " + (k + 1) + " names each column once."), O.some((L) => !n.includes(L)) && K("Question " + (k + 1) + " names a column that is not on the board."), O.includes(o) && K("Answer chips start in " + o + ", so it is not a choice.");
    const m = { qid: S, prompt: A, lanes: O, cards: [] };
    return g.labels !== void 0 && ((!Array.isArray(g.labels) || g.labels.length !== O.length) && K("Question " + (k + 1) + " says what each of its columns says, one each."), m.labels = g.labels.map((L) => Oo(L, Fe.label, "A choice"))), (!Array.isArray(g.cards) || g.cards.length < 1 || g.cards.length > Fe.matchCards) && K("Question " + (k + 1) + " has 1 to " + Fe.matchCards + " answer chips."), m.cards = g.cards.map((L) => {
      const M = Xe(L, "Name a question’s answer chips by their IDs.");
      return t.includes(M) || K("Question " + (k + 1) + " names an answer chip that is not on the board."), i.has(M) && K("Each answer chip answers one question."), i.add(M), M;
    }), m;
  });
  return { mode: r.mode, tray: o, questions: u };
}
function Nl(e, n) {
  const t = n.quiz ?? K("Make the board a knowledge check first: it needs its questions.");
  (!Array.isArray(e) || e.length < 1 || e.length > Fe.questions) && K("An answer rule grades 1 to " + Fe.questions + " questions.");
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  return e.map((i) => {
    const l = mn(i, "A question is an object.");
    ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs"].some((L) => L in l) && K("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), en(l, ["qid", "type", "keyRef", "explain"], "A question");
    const u = Xe(l.qid, "Question IDs are short alphanumeric slugs.");
    r.has(u) && K("The answer rule grades each question once."), r.add(u);
    const d = t.questions.find((L) => L.qid === u) ?? K("There is no question " + u + " on this board."), k = t.questions.indexOf(d) + 1;
    Ys.includes(l.type) || K("A question is single, multi, truefalse, order or match.");
    const g = l.type, S = d.cards.length, A = d.lanes.length;
    (g === "single" || g === "truefalse") && S !== 1 && K("Question " + k + " takes one answer, so it has one answer chip."), g === "truefalse" && A !== 2 && K("Question " + k + " is true or false, so it has two columns."), (g === "multi" || g === "order") && S !== A && K("Question " + k + " has one answer chip for each of its " + A + " columns.");
    const O = Xe(l.keyRef, "Name where a question’s answer is kept with a short slug.");
    o.has(O) && K("Each question keeps its answer under its own name."), o.add(O);
    const m = { qid: u, type: g, keyRef: O };
    return l.explain !== void 0 && (m.explain = Oo(l.explain, Fe.explain, "An explanation")), m;
  });
}
function fi(e, n, t) {
  const r = mn(t, "An answer is an object."), o = (d) => typeof d == "string" && e.lanes.includes(d) ? d : K("An answer names one of the question’s own columns."), i = (d) => typeof d == "string" && e.cards.includes(d) ? d : K("An answer names the question’s own answer chips.");
  if (n === "single" || n === "truefalse")
    return en(r, ["lane"], "This answer"), { lane: o(r.lane) };
  if (n === "multi") {
    en(r, ["lanes"], "This answer"), (!Array.isArray(r.lanes) || r.lanes.length < 1 || r.lanes.length > e.lanes.length) && K("A choose-all answer names 1 to " + e.lanes.length + " columns.");
    const d = r.lanes.map(o);
    return new Set(d).size !== d.length && K("Name each column once."), { lanes: d };
  }
  if (n === "order") {
    en(r, ["order"], "This answer"), (!Array.isArray(r.order) || r.order.length !== e.cards.length) && K("An order answer lists every chip once, first to last.");
    const d = r.order.map(i);
    return new Set(d).size !== d.length && K("An order answer lists every chip once, first to last."), { order: d };
  }
  en(r, ["pairs"], "This answer");
  const l = mn(r.pairs, "A match answer pairs every chip with a column.");
  Object.keys(l).length !== e.cards.length && K("A match answer pairs every chip with a column.");
  const u = {};
  for (const [d, k] of Object.entries(l)) u[i(d)] = o(k);
  return { pairs: u };
}
function Qo(e) {
  return e.behaviour?.rules.find((t) => t.kind === "answer") ?? null;
}
function _l(e, n) {
  const t = mn(n, "The answers are an object, by keyRef."), r = Qo(e) ?? K("This board is not a knowledge check: it has no answer rule."), o = {};
  for (const [i, l] of Object.entries(t)) {
    const u = r.questions.find((k) => k.keyRef === i) ?? K("No question on this board keeps its answer under " + i + "."), d = e.quiz.questions.find((k) => k.qid === u.qid);
    o[i] = fi(d, u.type, l);
  }
  return o;
}
function hi(e, n) {
  const t = e.quiz ?? K("This board is not a knowledge check.");
  (!Array.isArray(n) || n.length > 24) && K("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return n.map((o) => {
    const i = mn(o, "A placement is an object.");
    en(i, ["cardId", "laneId", "index"], "A placement");
    const l = Xe(i.cardId, "A placement names a chip by its ID."), u = Xe(i.laneId, "A placement names a column by its ID."), d = t.questions.find((g) => g.cards.includes(l)) ?? K("That chip is not an answer on this board.");
    r.has(l) && K("Place each chip once."), r.add(l), u !== t.tray && !d.lanes.includes(u) && K("That chip answers question " + (t.questions.indexOf(d) + 1) + ": put it in one of its columns.");
    const k = i.index === void 0 ? 0 : i.index;
    return (typeof k != "number" || !Number.isInteger(k) || k < 0 || k > 24) && K("A placement’s place is a whole number from 0 to 24."), { cardId: l, laneId: u, index: k };
  });
}
function Rl(e, n) {
  const t = hi(e, n), r = new Map(t.map((d) => [d.cardId, d])), o = e.cards.map((d) => r.has(d.id) ? { ...d, laneId: r.get(d.id).laneId } : { ...d }), i = (d, k) => r.has(d.id) ? r.get(d.id).index : 25 + k, l = o.map((d, k) => ({ card: d, i: k, r: i(d, k) })), u = e.lanes.flatMap((d) => l.filter((k) => k.card.laneId === d.id).sort((k, g) => k.r - g.r || k.i - g.i).map((k) => k.card));
  return { ...e, cards: u };
}
function Wl(e, n) {
  const t = e.quiz ?? K("This board is not a knowledge check."), r = t.questions.find((u) => u.qid === n) ?? K("There is no question " + n + " on this board."), o = /* @__PURE__ */ new Set([t.tray, ...r.lanes]), i = e.lanes.filter((u) => o.has(u.id)).map((u) => {
    const d = r.lanes.indexOf(u.id);
    return d >= 0 && r.labels ? { ...u, label: r.labels[d] } : { ...u };
  }), l = new Set(r.cards);
  return { ...e, title: r.prompt.slice(0, 120), lanes: i, cards: e.cards.filter((u) => l.has(u.id)).map((u) => ({ ...u })) };
}
const it = (e, n, t = n + "s") => e + " " + (e === 1 ? n : t);
function ql(e, n, t) {
  const r = e.quiz ?? K("This board is not a knowledge check."), o = Qo(e) ?? K("This board is not a knowledge check: it has no answer rule."), i = hi(e, n), l = new Map(i.filter((d) => d.laneId !== r.tray).map((d) => [d.cardId, d.laneId])), u = o.questions.map((d) => {
    const k = r.questions.find((I) => I.qid === d.qid), g = r.questions.indexOf(k) + 1, S = t[d.keyRef] ?? K("Question " + g + " has no answer kept yet. Ask an editor to set it."), A = fi(k, d.type, S), O = {};
    let m = 0, L = 1, M = "";
    const J = k.cards.filter((I) => l.has(I));
    if (d.type === "single" || d.type === "truefalse") {
      const I = A.lane;
      for (const C of J) O[C] = l.get(C) === I;
      m = J.length && O[J[0]] ? 1 : 0, J.length || (M = "No answer yet.");
    } else if (d.type === "multi") {
      const I = new Set(A.lanes), C = new Set(J.map((P) => l.get(P)));
      L = k.lanes.length, m = k.lanes.filter((P) => C.has(P) === I.has(P)).length;
      for (const P of J) O[P] = I.has(l.get(P));
      const E = [...I].filter((P) => !C.has(P)).length, T = [...C].filter((P) => !I.has(P)).length;
      m < L && (M = [T && it(T, "choice") + " should not be chosen", E && it(E, "more choice") + " to choose"].filter(Boolean).join(", ") + ".");
    } else if (d.type === "order") {
      const I = A.order;
      L = I.length, I.forEach((C, E) => {
        l.has(C) && (O[C] = l.get(C) === k.lanes[E], O[C] && (m += 1));
      }), m < L && (M = it(m, "chip") + " of " + L + " in the right place.");
    } else {
      const I = A.pairs;
      L = k.cards.length;
      for (const C of k.cards)
        l.has(C) && (O[C] = l.get(C) === I[C], O[C] && (m += 1));
      m < L && (M = it(m, "match", "matches") + " of " + L + " right.");
    }
    const c = m === L, v = [c ? "Question " + g + ": right." : "Question " + g + ": not quite. " + M, d.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    return { qid: d.qid, type: d.type, correct: c, points: m, max: L, sentence: v, marks: O };
  });
  return { score: u.reduce((d, k) => d + k.points, 0), max: u.reduce((d, k) => d + k.max, 0), perQuestion: u };
}
function jl(e) {
  return e.score + " of " + e.max;
}
const Wr = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function zl(e, n) {
  const t = /* @__PURE__ */ new Map();
  for (const r of n.perQuestion) for (const [o, i] of Object.entries(r.marks)) t.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!t.has(r.id)) return r;
      const o = t.get(r.id) ? Wr.right : Wr.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
function Dl(e) {
  return "Grades " + it(e.questions.length, "question") + ". The answers are kept apart from the board.";
}
function Fl(e, n, t) {
  const r = e.quiz;
  if (!r || r.mode !== "practice" || t.to === r.tray) return null;
  const o = r.questions.find((g) => g.cards.includes(t.card.id));
  if (!o) return null;
  const i = r.questions.indexOf(o) + 1, l = o.lanes.indexOf(t.to);
  if (l < 0) return { sentence: "That chip answers question " + i + ". Put it in one of its own columns." };
  const u = o.labels?.[l] ?? e.lanes.find((g) => g.id === t.to)?.label ?? Vs(l + 1), d = Qo(e)?.questions.find((g) => g.qid === o.qid), k = n.cards.filter((g) => g.id !== t.card.id && g.laneId === t.to && o.cards.includes(g.id));
  return d && (d.type === "order" || d.type === "single" || d.type === "truefalse") && k.length ? { sentence: u + " already holds an answer to question " + i + "." } : null;
}
const ea = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), Lo = (e) => {
  const [n, t, r] = e.map(ea);
  return 0.2126 * n + 0.7152 * t + 0.0722 * r;
}, na = (e, n) => {
  const [t, r] = [Lo(e), Lo(n)];
  return (Math.max(t, r) + 0.05) / (Math.min(t, r) + 0.05);
};
function pi(e) {
  const n = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!n) return;
  const t = n[1].match(/../g).map((o) => parseInt(o, 16));
  let r = t.map((o) => Math.round(o * 0.62));
  for (let o = 62; Lo(t) >= 0.18 && o >= 20 && (r = t.map((i) => Math.round(i * o / 100)), !(na(r, t) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const qr = Object.freeze({
  backgroundColor: fo.sticky.style.backgroundColor,
  textColor: fo.sticky.style.foregroundColor,
  borderColor: pi(fo.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), Bl = "#fffdf6", ta = 48, On = 44, nt = 4, wo = 40, mi = 22, oa = 84, ra = (e) => Math.min(On, Math.max(mi, Math.ceil(e * 1.45) + 14)), wi = 98, ia = 88, sa = (e) => !(e.kind || e.experience || e.lanes.some((n) => n.station));
function gi(e, n, t, r = 228, o = mi, i = !0) {
  if (!i) {
    const g = Math.min(r, t), S = n + wi - nt - o, A = { x: e + 8, y: n + 6, width: r, height: Math.max(wo, S - nt - (n + 6)) }, O = { x: e + 8 + Math.round((r - g) / 2), y: S, width: g, height: o };
    return { label: A, counter: O, strip: { x: e + 8, y: A.y + wo + nt, width: r, height: On } };
  }
  const l = { x: e + 8, y: n + 6, width: r - ta, height: wo }, u = l.y + l.height + nt, d = Math.min(oa, t), k = { x: e + 8 + r - On - nt - d, y: u + (On - o) / 2, width: d, height: o };
  return { label: l, counter: k, strip: { x: e + 8, y: u, width: r, height: On } };
}
function aa(e, n, t, r) {
  for (let k = n; k > 11; k--) {
    const g = Math.max(1, Math.floor(t / (k * 0.55)));
    if (e.split(`
`).reduce((A, O) => A + Math.max(1, Math.ceil(O.length / g)), 0) * k * 1.3 <= r) return { text: e, fontSize: k };
  }
  const o = Math.min(n, 11), l = Math.max(1, Math.floor(t / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= l) return { text: e, fontSize: o };
  const u = e.slice(0, Math.max(1, l - 1)), d = u.lastIndexOf(" ");
  return { text: (d > l / 2 ? u.slice(0, d) : u).trimEnd() + "…", fontSize: o };
}
function Hl(e, n) {
  return e.x < n.x + n.width && n.x < e.x + e.width && e.y < n.y + n.height && n.y < e.y + e.height;
}
function la(e, n, t) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: n, height: t, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), l = e.find((d) => d.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((d) => d.name === "caption-" + i) : void 0), u = l?.name.startsWith("lane-") ? e.find((d) => d.name === "caption-" + i && d.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...l && { label: r(l) }, ...u && { caption: r(u) } };
  }) };
}
const at = 5, yi = (e) => e.points ?? 1;
function To(e, n) {
  return e.cards.reduce((t, r) => t + (r.laneId === n ? yi(r) : 0), 0);
}
function da(e) {
  const n = e.weigh;
  if (!n) return null;
  const t = (d) => ({ laneId: d, label: e.lanes.find((k) => k.id === d)?.label ?? d, weight: To(e, d) }), r = t(n.for), o = t(n.against), i = r.weight - o.weight, l = i > 0 ? "for" : i < 0 ? "against" : "even", u = !r.weight && !o.weight ? "Nothing weighed yet" : l === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (l === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: l, score: i, words: u };
}
function ca(e) {
  const n = String(e ?? "").replace(/\s+/g, " ").trim(), t = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(n);
  if (!t || !t[1].trim()) return { label: n };
  const r = Number(t[2]);
  return r >= 1 && r <= at ? { label: t[1].trim(), weight: r } : { label: n };
}
const Gl = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function Ul(e) {
  if (!e || typeof e != "object") return null;
  const n = e;
  if (n.kind !== "moon-gallery" || n.version !== 1 || !Array.isArray(n.panels) || n.panels.length !== 3 || !Array.isArray(n.hung)) return null;
  const t = [];
  for (const i of n.panels) {
    if (!i || typeof i.id != "string" || !/^[a-z][\w-]{0,31}$/.test(i.id) || typeof i.label != "string" || !i.label.trim() || i.label.trim().length > 48 || !["dunes", "moon", "coast"].includes(i.artwork) || !(i.after === null || typeof i.after == "string")) return null;
    t.push({ id: i.id, label: i.label.trim(), artwork: i.artwork, after: i.after });
  }
  const r = new Map(t.map((i) => [i.id, i])), o = [...new Set(n.hung)];
  if (r.size !== t.length || o.length !== n.hung.length || o.some((i) => !r.has(i))) return null;
  for (const i of t) {
    const l = /* @__PURE__ */ new Set([i.id]);
    let u = i.after;
    for (; u !== null; ) {
      if (l.has(u) || !r.has(u) || o.includes(i.id) && !o.includes(u)) return null;
      l.add(u), u = r.get(u).after;
    }
  }
  return { kind: "moon-gallery", version: 1, panels: t, hung: o };
}
function ua(e, n) {
  const t = e.panels.find((r) => r.id === n);
  return !!t && !e.hung.includes(n) && (t.after === null || e.hung.includes(t.after));
}
function Kl(e, n) {
  return ua(e, n) ? { ...e, hung: [...e.hung, n] } : e;
}
const ki = ["firstPrint", "secondPrint", "thirdPrint"], bi = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function Jl(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const n = e;
  if (n.kind !== void 0 && n.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (n.version !== 1) throw new Error("Unknown darkroom version.");
  if (n.route !== null && n.route !== "start" && n.route !== "opener") throw new Error("Unknown return path.");
  const t = { ...bi, route: n.route };
  for (const r of ki) {
    const o = n[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    t[r] = o.trim();
  }
  return t;
}
function Ql(e = new URLSearchParams()) {
  const n = { ...bi };
  for (const r of ki) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (n[r] = o);
  }
  const t = e.get("route");
  return (t === "start" || t === "opener") && (n.route = t), n;
}
function Yl(e) {
  const n = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + n;
}
function fa(e) {
  const n = { ...e };
  return e.xPos !== void 0 && n.x === void 0 && (n.x = e.xPos, delete n.xPos), e.yPos !== void 0 && n.y === void 0 && (n.y = e.yPos, delete n.yPos), e.foregroundColor !== void 0 && n.fontColor === void 0 && (n.fontColor = e.foregroundColor, delete n.foregroundColor), e.shapeHint !== void 0 && n.shape === void 0 && (n.shape = ma(e.shapeHint), delete n.shapeHint), e.svgString !== void 0 && n.svgContent === void 0 && (n.svgContent = e.svgString, delete n.svgString), e.blnStraight !== void 0 && (n.isStraightLine = e.blnStraight, delete n.blnStraight), pa(n), n;
}
function ha(e) {
  if (!e || typeof e != "object") return !1;
  const n = e;
  return n.width !== void 0 || n.height !== void 0;
}
function pa(e) {
  return e && ha(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function go(e) {
  const n = { ...e };
  return n.xPos = e.x, n.yPos = e.y, n.foregroundColor = e.fontColor, e.shape && (n.shapeHint = e.shape), e.svgContent && (n.svgString = e.svgContent), n;
}
function tt(e) {
  return {
    id: e.id || `${e.parentId}->${e.childId}`,
    childId: e.childId,
    parentId: e.parentId,
    isStraightLine: e.isStraightLine ?? e.blnStraight ?? !1,
    lineColor: e.lineColor || "#666666",
    lineEffect: e.lineEffect || "",
    lineDash: e.lineDash === "dashed" || e.lineDash === "dotted" ? e.lineDash : "solid",
    lineOpacity: e.lineOpacity ?? 1,
    lineType: e.lineType || "bezier",
    lineCurveType: e.lineCurveType || "cubic",
    lineCurviness: e.lineCurviness ?? 0.1,
    lineWidth: e.lineWidth ?? 3,
    showParentArrow: e.showParentArrow ?? !1,
    showChildArrow: e.showChildArrow ?? !0,
    sourcePoint: e.sourcePoint ?? null,
    targetPoint: e.targetPoint ?? null,
    sourceAnchor: e.sourceAnchor ?? null,
    targetAnchor: e.targetAnchor ?? null,
    label: e.label ?? "",
    ...typeof e.labelPosition == "number" && { labelPosition: e.labelPosition }
  };
}
function ma(e) {
  return {
    rect: "rectangle",
    rectangle: "rectangle",
    roundedrectangle: "roundedrectangle",
    ellipse: "ellipse",
    circle: "circle",
    star: "star",
    trapezium: "trapezium",
    triangle: "triangle",
    pentagon: "pentagon",
    parallelogram: "parallelogram",
    octagon: "octagon",
    hexagon: "hexagon",
    rarrow: "rarrow",
    larrow: "larrow"
  }[e.toLowerCase()] || e;
}
function Ct() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
const Ln = {
  ink: "var(--slatebox-board-ink, #34433f)",
  faint: "var(--slatebox-board-grid, #d9ddd5)",
  week: "var(--slatebox-board-week, #b5bdb3)",
  accept: "var(--slatebox-board-accept, #1f7a5c)",
  refuse: "var(--slatebox-board-refuse, #c2410c)",
  bar: "var(--slatebox-board-bar, #3f6f8e)",
  track: "var(--slatebox-board-track, #e4e7df)",
  launch: "var(--slatebox-board-launch, #7b3fa0)",
  /** Words set on the canvas itself (a plan's header and dates), not on a lane's pale fill: they follow the slate's background. */
  canvasInk: "var(--slatebox-board-canvas-ink, #34433f)",
  /** A phone's plan rows lie on the canvas: their grid, week lines and tracks follow the slate's background too. */
  canvasFaint: "var(--slatebox-board-canvas-grid, #d9ddd5)",
  canvasWeek: "var(--slatebox-board-canvas-week, #b5bdb3)",
  canvasTrack: "var(--slatebox-board-canvas-track, #e4e7df)",
  /** The canvas's own colour, for a halo behind words. */
  halo: "var(--slatebox-board-halo, #ffffff)"
}, wa = "var(--slatebox-board-font, system-ui, sans-serif)", $o = "http://www.w3.org/2000/svg", jr = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function De(e, n, t) {
  const r = document.createElementNS($o, e);
  for (const [o, i] of Object.entries(n)) r.setAttribute(o, String(i));
  return t?.fill && (r.setAttribute("fill", jr(t.fill)), r.style.setProperty("fill", t.fill)), t?.stroke && (r.setAttribute("stroke", jr(t.stroke)), r.style.setProperty("stroke", t.stroke)), r;
}
function Tn(e, n, t, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, l = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const u = [];
  for (const d of n)
    if (d.t === "line")
      e.appendChild(De("line", {
        x1: d.x1,
        y1: d.y1,
        x2: d.x2,
        y2: d.y2,
        "stroke-width": d.width ?? 1,
        ...d.dash ? { "stroke-dasharray": d.dash } : {}
      }, { stroke: d.color }));
    else if (d.t === "rect")
      e.appendChild(De("rect", {
        x: d.x,
        y: d.y,
        width: Math.max(0, d.w),
        height: Math.max(0, d.h),
        rx: d.rx ?? 0,
        ...d.opacity !== void 0 ? { opacity: d.opacity } : {},
        ...d.role ? { "data-board-layer": d.role } : {}
      }, { fill: d.color }));
    else if (d.t === "text") {
      const k = De("text", {
        x: d.x,
        y: d.y,
        "font-size": d.size ?? 13,
        "text-anchor": d.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...d.bold ? { "font-weight": 600 } : {},
        ...d.role ? { "data-board-layer": d.role } : {},
        ...d.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: d.color, ...d.halo ? { stroke: d.halo } : {} });
      k.style.setProperty("font-family", wa), d.lines && d.lines.length > 1 ? d.lines.forEach((g, S) => {
        const A = De("tspan", { x: d.x, dy: S ? d.lineHeight ?? Math.round((d.size ?? 13) * 1.25) : 0 });
        A.textContent = S < d.lines.length - 1 ? g + " " : g, k.appendChild(A);
      }) : k.textContent = d.text, e.appendChild(k);
    } else {
      if (d.unlink && t) {
        const { cardId: k, waitsOn: g, label: S } = d.unlink, A = g + ">" + k, O = r?.armed === A, m = De("path", {
          d: d.d,
          fill: "none",
          "stroke-width": d.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": A,
          "aria-label": O ? S + ". " + (d.unlink.armed ?? "Tap again to remove it") + "." : S,
          role: "button",
          tabindex: 0,
          ...O ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: O ? Ln.refuse : "transparent" });
        let L = !1;
        m.addEventListener("pointerdown", (M) => {
          M.stopPropagation(), L = M.pointerType === "touch" || M.pointerType === "pen";
        }), m.addEventListener("click", (M) => {
          if (M.stopPropagation(), L && r && r.armed !== A) {
            r.arm(A);
            return;
          }
          r?.arm(null), t(k, g);
        }), m.addEventListener("keydown", (M) => {
          M.key !== "Enter" && M.key !== " " || (M.preventDefault(), M.stopPropagation(), t(k, g));
        }), m.addEventListener("focus", () => {
          m.style.setProperty("stroke", Ln.accept), m.setAttribute("opacity", "0.35");
        }), m.addEventListener("blur", () => {
          O || (m.style.setProperty("stroke", "transparent"), m.removeAttribute("opacity"));
        }), e.appendChild(m), u.push(m);
      } else if (d.pick && o) {
        const { key: k, label: g } = d.pick, S = De("path", {
          d: d.d,
          fill: "none",
          "stroke-width": d.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": k,
          "data-board-pick": "",
          "aria-label": g,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        S.addEventListener("pointerdown", (A) => A.stopPropagation()), S.addEventListener("click", (A) => {
          A.stopPropagation(), o(k);
        }), S.addEventListener("keydown", (A) => {
          A.key !== "Enter" && A.key !== " " || (A.preventDefault(), A.stopPropagation(), o(k));
        }), S.addEventListener("focus", () => {
          S.style.setProperty("stroke", Ln.accept), S.setAttribute("opacity", "0.35");
        }), S.addEventListener("blur", () => {
          S.style.setProperty("stroke", "transparent"), S.removeAttribute("opacity");
        }), e.appendChild(S), u.push(S);
      }
      if (e.appendChild(De(
        "path",
        {
          d: d.d,
          fill: "none",
          "stroke-width": d.width ?? 1.5,
          "pointer-events": "none",
          ...d.dash ? { "stroke-dasharray": d.dash } : {},
          ...d.role ? { "data-board-layer": d.role } : {},
          ...d.strokeOpacity !== void 0 ? { "stroke-opacity": d.strokeOpacity } : {},
          ...d.fill ? { "stroke-linecap": "round", "stroke-linejoin": "round" } : {}
        },
        { stroke: d.color === "none" ? "transparent" : d.color, ...d.fill && d.fill !== "none" ? { fill: d.fill } : {} }
      )), d.arrow) {
        const { x: k, y: g, angle: S } = d.arrow;
        e.appendChild(De("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${k} ${g}) rotate(${S})`, "pointer-events": "none" }, { fill: d.color }));
      }
      if (d.unlink && r?.armed === d.unlink.waitsOn + ">" + d.unlink.cardId && d.arrow) {
        const k = d.arrow.note ?? { x: d.arrow.x - 6, y: d.arrow.y - 14 }, g = De("text", {
          x: k.x,
          y: k.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: Ln.refuse });
        g.textContent = d.unlink.armed ?? "Tap again to remove this link", e.appendChild(g);
      }
    }
  l && u.find((d) => d.getAttribute("data-board-link") === l)?.focus({ preventScroll: !0 });
}
function zr(e) {
  for (let n = e.nextSibling; n; n = n.nextSibling)
    if (!(n instanceof Element && n.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function ga(e, n, t = {}) {
  const r = e?.canvas?.node, o = document.createElementNS($o, "g");
  o.setAttribute("data-board-layer", ""), t.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS($o, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let l = !1;
  const u = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !l && i.parentNode === r && zr(i) && r.appendChild(i);
  }) : null;
  u?.observe(r, { childList: !0 });
  let d = null, k;
  const g = {
    armed: null,
    arm(A) {
      clearTimeout(k), g.armed = A, A && (k = setTimeout(() => g.arm(null), 5e3), d?.[2].announce?.(d[2].boardFocused && d[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), d && S.draw(...d);
    }
  }, S = {
    draw(A, O, m) {
      if (l || !r) return;
      d = [A, O, m];
      const { origin: L } = m, M = n(O ?? A, m, A), J = (I) => I.t === "text" && (I.role === "clamp" || I.role === "refusal") || I.t === "rect" && !!I.role?.startsWith("grip-");
      for (const I of [o, i])
        I.setAttribute("transform", `translate(${L.x} ${L.y})`), I.toggleAttribute("data-workshop-focused", !!m.boardFocused);
      Tn(o, M.filter((I) => !J(I)), m.onUnlink, g, m.onPick), Tn(i, M.filter(J));
      const c = m.above && m.above.parentNode === r ? m.above : null, v = c ? c.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== c) && r.insertBefore(o, v === o ? o.nextSibling : v), i.firstChild && (i.parentNode !== r || zr(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      l = !0, u?.disconnect(), clearTimeout(k), o.remove(), i.remove();
    }
  };
  return S;
}
const ge = {
  title: "var(--slatebox-board-title, #1f3d33)",
  chip: "var(--slatebox-board-chip, #f2efe4)",
  chipInk: "var(--slatebox-board-chip-ink, #3d4b46)",
  focus: "var(--slatebox-board-focus, #1f4a3a)",
  focusInk: "var(--slatebox-board-focus-ink, #ffffff)",
  focusTint: "var(--slatebox-board-focus-tint, rgba(31, 74, 58, 0.045))",
  preview: "var(--slatebox-board-preview, #8a6a1f)",
  previewFill: "var(--slatebox-board-preview-fill, #f6cf86)",
  previewInk: "var(--slatebox-board-preview-ink, #1f3d33)",
  halo: "var(--slatebox-board-halo, #ffffff)",
  badge: "var(--slatebox-board-badge, #ffffff)",
  badgeLine: "var(--slatebox-board-grid, #d9ddd5)",
  badgeInk: "var(--slatebox-board-ink, #34433f)"
}, Ot = (e, n) => e.lanes.find((t) => t.id === n)?.label ?? n, ya = (e) => e.replace(/\.$/, ""), ka = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Yo(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return ba(e);
  const n = [], t = da(e);
  t && n.push({ icon: "flag", text: t.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const l = i.severity === "warn" || void 0, u = (d) => n.push(l ? { ...d, warn: l } : d);
    if (i.kind === "bin" && i.lane) u({ icon: "bin", text: Ot(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) u({ icon: "gate", text: Ot(e, i.into) + " needs " + (i.needs ?? []).map((d) => ka[d] ?? d).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) u({ icon: "step", text: "One column at a time", seams: r.slice(1).map((d, k) => [r[k], d]) });
      else {
        const d = i.from, k = i.to.filter((g) => Math.abs(r.indexOf(g) - r.indexOf(d)) === 1).map((g) => [d, g]);
        u({ icon: "oneway", text: Ot(e, d) + " → " + i.to.map((g) => Ot(e, g)).join(" or ") + " only", seams: k });
      }
  }
  return n;
}
function ba(e) {
  if (!Rs()) return [];
  let n;
  try {
    n = Se().lines(e);
  } catch {
    return [];
  }
  const t = [];
  for (const r of n) {
    const o = ya(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, l = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    t.push({ icon: l, text: va(o), ...i && { warn: i } });
  }
  return t;
}
function va(e) {
  const n = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(n) ? "Weekends skipped" : /^A slip pushes the/i.test(n) ? "A slip pushes what waits" : / is a hard line/i.test(n) ? "Hard line" : /^Every task ends by (.*)$/i.test(n) ? n.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(n) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(n) ? "One stage at a time" : /^A won deal needs an amount$/i.test(n) ? "Won needs an amount" : n.length > 46 ? n.slice(0, 44).replace(/\s+\S*$/, "") + "…" : n;
}
const Et = (e, n, t = !1) => Math.ceil(e.length * n * (t ? 0.58 : 0.52));
function vi(e, n, t, r, o = 12) {
  const i = o / 12, l = (d) => d.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (k, g, S) => `A${+g * i} ${+S * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (k, g, S) => `${+(n + +g * i).toFixed(1)},${+(t + +S * i).toFixed(1)}`), u = (d, k = 1.6) => ({ t: "path", d: l(d), color: r, width: k * i });
  switch (e) {
    case "bin":
      return [u("M2,3 L10,3 M4.5,3 L4.5,1.5 L7.5,1.5 L7.5,3 M3,3 L3.8,11 L8.2,11 L9,3")];
    case "gate":
      return [u("M2,11 L2,3 L10,3 L10,11 M6,3 L6,11 M2,7 L10,7")];
    case "step":
      return [u("M4,2 L8,6 L4,10", 1.8)];
    case "oneway":
      return [u("M1,6 L10,6 M7,3 L10,6 L7,9", 1.8)];
    case "clock":
      return [u("M6,1 A5,5 0 1 1 6,11 A5,5 0 1 1 6,1 M6,3.5 L6,6 L8,7.5")];
    case "flag":
      return [u("M3,11 L3,1.5 L10,3.5 L3,6")];
    case "push":
      return [u("M1,6 L7,6 M4.5,3.5 L7,6 L4.5,8.5 M9.5,2 L9.5,10", 1.7)];
    case "lock":
      return [u("M3,6 L9,6 L9,11 L3,11 Z M4.5,6 L4.5,4 Q6,1.5 7.5,4 L7.5,6")];
    default:
      return [u("M6,1 A5,5 0 1 1 6,11 A5,5 0 1 1 6,1 M6,4 L6,6.5 M6,8.5 L6,8.6", 1.7)];
  }
}
const Zo = (e, n, t, r, o) => `M${e + o},${n} H${e + t - o} A${o},${o} 0 0 1 ${e + t},${n + o} V${n + r - o} A${o},${o} 0 0 1 ${e + t - o},${n + r} H${e + o} A${o},${o} 0 0 1 ${e},${n + r - o} V${n + o} A${o},${o} 0 0 1 ${e + o},${n} Z`;
function jt(e, n, t = !1) {
  return Math.round(10 * n + (e.icon ? 17 * n : 0) + Et(e.text, 13 * n, t) + 10 * n);
}
function Lt(e, n, t, r, o = {}) {
  const i = 24 * r, l = 10 * r, u = t.icon ? 17 * r : 0, d = jt(t, r, o.bold), k = o.ink ?? ge.chipInk, g = [{
    t: "path",
    d: Zo(e, n, d, i, i / 2),
    color: t.warn ? ge.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? ge.chip,
    ...t.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  return t.icon && g.push(...vi(t.icon, e + l, n + 6 * r, k, 12 * r)), g.push({ t: "text", x: e + l + u, y: n + 16.5 * r, text: t.text, color: k, size: 13 * r, role: o.role ?? "legend", ...o.bold && { bold: !0 } }), g;
}
function Dr(e, n, t, r) {
  return [
    { t: "path", d: Zo(n - 11, t - 11, 22, 22, 11), color: ge.badgeLine, width: 1, fill: ge.badge, role: r },
    ...vi(e, n - 6, t - 6, ge.badgeInk)
  ];
}
const xa = "Preview · not added yet", xi = 6, Ia = 2.5, Eo = (e) => Math.round(Math.min(xi, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, Mt = (e, n = !1, t = 1) => Math.max(t, (n ? 40 / 24 : 1) / (e > 0 ? e : 1));
function Ii(e, n, t = {}) {
  const r = n.x ?? 0, o = n.y ?? 0, i = Math.min(xi, Math.max(1, t.scale ?? 1)), l = i > Ia ? [] : Yo(e), u = 18 * i, d = 30 * i, k = (T, P) => {
    const G = (t.narrow && P <= 1 ? n.width : Math.max(n.width, t.room ?? 0)) - 4;
    if (Et(T, 18 * P, !0) <= G) return T;
    const W = Math.max(3, Math.floor(G / (18 * P * 0.58)) - 1);
    return T.slice(0, W).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, g = k(e.title, i), S = Math.max(n.width, t.narrow ? 0 : Math.min(640, n.width + 120)), A = [], O = [2 + Et(k(e.title, 1), 18, !0) + 14];
  t.narrow && l.length && (O[0] = 1 / 0, O.push(2));
  for (const T of l) {
    const P = jt(T, 1);
    let G = O.findIndex((W) => W + P <= S);
    G < 0 && (O.push(2), G = O.length - 1), A.push({ x: O[G], row: G, item: T, width: P }), O[G] += P + 6;
  }
  const m = A.map((T) => ({ x: r + Math.round(T.x * i), row: T.row, item: T.item, width: jt(T.item, i) })), L = Math.max(1, ...m.map((T) => T.row + 1)), M = o - 14 * i - L * d, J = !!(t.focused || t.draft), c = t.narrow ? 8 : 16, v = J ? { x: r - c, y: M - 18 * i, width: n.width + 2 * c, height: o + n.height + c - (M - 18 * i) } : null, I = Math.max(i, t.tagScale ?? i), C = v ? v.y - 12 * I : M, E = r + 2 + Et(g, u, !0);
  return { k: i, tagK: I, legend: l, placed: m, rows: L, title: g, titleY: M, titleSize: u, titleRight: E, rowH: d, frame: v, top: C };
}
function Mo(e, n, t = {}) {
  const r = Ii(e, n, t), o = r.frame, i = Math.max(n.width, r.titleRight, ...r.placed.map((g) => g.x + g.width)), l = o ? o.x : 0, u = r.top, d = Math.max(o ? o.x + o.width : n.width, i), k = o ? o.y + o.height : n.height;
  return { x: l, y: u, width: d - l, height: k - u };
}
function Fr(e, n, t = {}) {
  const { k: r, tagK: o, placed: i, title: l, titleY: u, titleSize: d, rowH: k, frame: g } = Ii(e, n, t), S = n.x ?? 0, A = [];
  if (g) {
    const O = Zo(g.x, g.y, g.width, g.height, 18);
    t.focused && A.push({ t: "path", d: O, color: ge.focus, width: 12, strokeOpacity: 0.1, fill: ge.focusTint, role: "focus-glow" }), A.push({
      t: "path",
      d: O,
      color: t.focused ? ge.focus : ge.preview,
      width: 2,
      ...!t.focused && { dash: "8 6" },
      role: t.focused ? "focus-frame" : "draft-frame"
    });
  }
  A.push({ t: "text", x: S + 2, y: u + 19 * r, text: l, color: ge.title, size: d, bold: !0, role: "board-title" });
  for (const O of i) A.push(...Lt(O.x, u + O.row * k + 2 * r, O.item, r));
  if (g) {
    const O = g.y - 12 * o;
    if (t.focused) {
      const m = { text: "Editing" };
      A.push(...Lt(g.x + 18, O, m, o, { fill: ge.focus, ink: ge.focusInk, bold: !0, role: "focus-tag" })), A.push(...Lt(
        g.x + 18 + jt(m, o, !0) + 6 * o,
        O,
        { text: "Done" },
        o,
        { fill: ge.halo, ink: ge.focus, line: ge.focus, bold: !0, role: "focus-done" }
      ));
    } else
      A.push(...Lt(g.x + 18, O, { text: xa }, o, { fill: ge.previewFill, ink: ge.previewInk, bold: !0, role: "draft-tag" }));
  }
  return A;
}
function Br(e, n = {}) {
  const t = n.places;
  if (!t?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => t.find((l) => l.laneId === i);
  for (const i of Yo(e)) {
    const l = i.lane ? o(i.lane) : void 0;
    if (l) {
      const { label: u, strip: d } = gi(l.x, l.y, 0);
      r.push(...Dr(i.icon, u.x + On / 2, d.y + d.height / 2, "badge-" + i.lane));
    }
    for (const [u, d] of i.seams ?? []) {
      const k = o(u), g = o(d);
      !k || !g || k.row !== g.row || r.push(...Dr(i.icon, (k.x + k.width + g.x) / 2, k.y + wi + ia / 2, "seam-" + u + ">" + d));
    }
  }
  return r;
}
function Aa(e) {
  const n = Yo(e).map((t) => t.text);
  return n.length ? e.title + ": " + n.join(", ") : e.title;
}
const Zl = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, Hr = "http://www.w3.org/2000/svg";
function Gr(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function Sa(e) {
  const n = e?.canvas?.node, t = typeof document < "u" ? document.createElementNS(Hr, "g") : null, r = typeof document < "u" ? document.createElementNS(Hr, "g") : null;
  for (const g of [t, r])
    g?.setAttribute("data-board-chrome", ""), g?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const l = (g) => ({ layout: g.layout, focused: g.focused, draft: g.draft, scale: g.scale, tagScale: g.tagScale, narrow: g.narrow, places: g.places, room: g.room }), u = (g, S) => {
    const A = Mo(g.board, g.size, S);
    return { x: g.origin.x + A.x, y: g.origin.y + A.y, width: A.width, height: A.height };
  }, d = (g) => ({ ...l(g), focused: !1, draft: !1, scale: 1, tagScale: 1 }), k = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(g) {
      if (!i) return null;
      const S = Eo(g);
      return u(i, { ...l(i), scale: S, tagScale: Mt(g, !!(i.narrow && !i.draft), S) });
    },
    plainBox() {
      return i ? u(i, d(i)) : null;
    },
    paintPlain(g, S) {
      if (!i) return;
      const A = d(i);
      g.removeAttribute("data-workshop-focused"), Tn(g, Fr(i.board, { width: i.size.width, height: i.size.height }, A)), S && (S.removeAttribute("data-workshop-focused"), Tn(S, Br(i.board, A)));
    }
  };
  return Gr(e).add(k), {
    draw(g) {
      if (o || !n || !t || !r) return;
      i = g;
      const S = l(g);
      for (const m of [t, r])
        m.setAttribute("transform", `translate(${g.origin.x} ${g.origin.y})`), m.toggleAttribute("data-workshop-focused", !!g.focused), m.toggleAttribute("data-workshop-draft", !!g.draft), m.setAttribute("data-board-scope", g.scope ?? "main");
      t.setAttribute("role", "group"), t.setAttribute("aria-label", Aa(g.board)), Tn(t, Fr(g.board, { width: g.size.width, height: g.size.height }, S)), Tn(r, Br(g.board, S));
      const A = t.querySelector('[data-board-layer="focus-done-box"]');
      if (A && g.onDone) {
        const m = g.onDone;
        A.setAttribute("role", "button"), A.setAttribute("tabindex", "0"), A.setAttribute("aria-label", "Done changing " + g.board.title), A.setAttribute("pointer-events", "all"), A.setAttribute("cursor", "pointer"), A.addEventListener("pointerdown", (L) => L.stopPropagation()), A.addEventListener("click", (L) => {
          L.stopPropagation(), m();
        }), A.addEventListener("keydown", (L) => {
          const M = L.key;
          M !== "Enter" && M !== " " || (L.preventDefault(), L.stopPropagation(), m());
        });
      }
      const O = g.under && g.under.parentNode === n ? g.under : null;
      O ? t.nextSibling !== O && n.insertBefore(t, O) : t.parentNode !== n && n.insertBefore(t, n.firstChild), r.firstChild ? n.lastChild !== r && n.appendChild(r) : r.parentNode && r.remove();
    },
    destroy() {
      o = !0, Gr(e).delete(k), t?.remove(), r?.remove();
    }
  };
}
const Po = "handle-_link-", No = "handle-_route-", lt = 40, Ai = 44;
function yo(e) {
  const n = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(lt, Math.ceil(Ai / n)));
}
function Si(e) {
  if (e.startsWith(Po)) return { kind: "link", from: e.slice(Po.length) };
  if (e.startsWith(No)) {
    const [n, t] = e.slice(No.length).split("~");
    return n && t ? { kind: "route", from: n, to: t } : null;
  }
  return null;
}
const Ci = (e) => !!e.lanes[0]?.station, nn = (e, n) => e.lanes.find((t) => t.id === n)?.label ?? n;
function Vo(e) {
  const { places: n } = Be(e);
  return new Map(n.map((t) => [t.laneId, { x: t.x + 2, y: t.y, width: t.width - 4, height: t.height }]));
}
function Ur(e, n, t = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = n.x - r, l = n.y - o, u = i ? e.width / 2 / Math.abs(i) : 1 / 0, d = l ? e.height / 2 / Math.abs(l) : 1 / 0, k = Math.min(u, d), g = Math.hypot(i, l) || 1;
  return { x: r + i * k + i / g * t, y: o + l * k + l / g * t };
}
function Oi(e) {
  if (!Ci(e)) return [];
  const n = Vo(e), t = [];
  for (const r of e.lanes) {
    const o = n.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const l = n.get(i);
        if (!l) continue;
        const u = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, d = { x: l.x + l.width / 2, y: l.y + l.height / 2 }, k = Ur(o, d, -8), g = Ur(l, u, -8);
        t.push({ key: r.id + ">" + i, from: r.id, to: i, x1: k.x, y1: k.y, x2: g.x, y2: g.y });
      }
  }
  return t;
}
function Ca(e, n) {
  for (const [t, r] of Vo(e))
    if (n.x >= r.x && n.x <= r.x + r.width && n.y >= r.y && n.y <= r.y + r.height) return t;
  return null;
}
function Li(e, n, t = lt) {
  if (!Ci(e)) return [];
  const r = Vo(e), o = t / lt, i = (u, d, k, g, S) => ({ options: {
    id: u,
    name: g,
    text: S ? "+" : "",
    xPos: n.x + d - t / 2,
    yPos: n.y + k - t / 2,
    width: t,
    height: t,
    shapeHint: "rectangle",
    vectorPath: cn(t, t, t / 2),
    backgroundColor: S ? "#2f5fd0" : "#fffef8",
    foregroundColor: S ? "#ffffff" : "#2f5fd0",
    borderColor: S ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), l = [];
  for (const u of e.lanes) {
    const d = r.get(u.id);
    d && l.push(i(Po + u.id, d.x + d.width, d.y + d.height, "Draw a path from " + u.label, !0));
  }
  for (const u of Oi(e))
    l.push(i(No + u.from + "~" + u.to, u.x2, u.y2, "End of the path from " + nn(e, u.from) + " to " + nn(e, u.to), !1));
  return l;
}
function Oa(e, n) {
  const t = Si(n);
  return t ? t.kind === "link" ? `Draw a path from ${nn(e, t.from)}: drag it onto another step.` : `End of the path from ${nn(e, t.from)} to ${nn(e, t.to)}: drag it onto another step to move the path there.` : null;
}
function La(e, n, t) {
  if (t === null || n.kind === "route" && t === n.to) return { next: e };
  const r = e.lanes.find((l) => l.id === n.from);
  if (!r?.station || !e.lanes.some((l) => l.id === t)) return { next: e };
  if (t === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(t)) return { next: null, refusal: `${r.label} already leads to ${nn(e, t)}.` };
  const o = n.kind === "route" ? r.station.next.filter((l) => l !== n.to) : r.station.next, i = e.lanes.map((l) => l.id === r.id ? { ...l, station: { ...l.station, next: [...o, t] } } : l);
  return { next: { ...e, lanes: i } };
}
function Ta(e, n) {
  const t = [], r = [];
  for (const o of n.lanes) {
    const i = e.lanes.find((u) => u.id === o.id)?.station?.next ?? [], l = o.station?.next ?? [];
    for (const u of i) l.includes(u) || t.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: u } });
    for (const u of l) i.includes(u) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: u } });
  }
  return [...t, ...r];
}
function $a(e, n) {
  const t = [], r = !!n.boardFocused, o = n.gripSize ?? lt, i = Math.max(24, o * Ai / lt);
  for (const l of Oi(e)) {
    const u = nn(e, l.from) + " to " + nn(e, l.to), d = `M ${l.x1} ${l.y1} L ${l.x2} ${l.y2}`, k = !r && n.picked === l.key;
    t.push(r ? { t: "path", d, color: "transparent", width: 3, hit: i, unlink: { cardId: l.to, waitsOn: l.from, label: "Remove the path from " + u, armed: "Tap again to remove this path" } } : { t: "path", d, color: k ? Ln.accept : "transparent", width: k ? 5 : 3, hit: i, pick: { key: l.key, label: "Path from " + u + (k ? ", selected" : "") } });
  }
  if (n.clamp) {
    const l = Li(e, { x: 0, y: 0 }, o).find((k) => k.options.id === n.clamp.name)?.options, u = l ? l.xPos + o + 6 : 0, d = l ? l.yPos + o / 2 + 5 : 0;
    t.push({ t: "text", x: u, y: d, text: n.clamp.text, color: Ln.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return t;
}
let Ti = null;
const _o = /* @__PURE__ */ new Set();
function Vl(e) {
  Ti = e;
  for (const n of _o) n();
}
const Kr = "#1f7a5c", Jr = "#5b9a85", ko = "#c2410c", Ea = "#a8761b", Ma = {
  diamond: "diamond",
  rhombus: "diamond",
  ellipse: "oval",
  oval: "oval",
  circle: "circle",
  star: "star",
  triangle: "triangle",
  pentagon: "pentagon",
  hexagon: "hexagon",
  octagon: "octagon",
  trapezium: "trapezium",
  parallelogram: "parallelogram",
  rarrow: "arrow",
  larrow: "arrow",
  arrow: "arrow",
  stickynote: "sticky note"
}, Pa = { canMove: !1, canSelect: !1 }, bo = "A card's line joins notes and cards on its own board.", ot = /* @__PURE__ */ new WeakMap();
function Na(e) {
  const n = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return n ? { kind: n[1], key: n[2] } : null;
}
function Xl(e, n, t = {}) {
  const r = ft(t.scope);
  let o = X(n);
  const i = t.kit, l = (s) => !!ie(s) && !i;
  if (l(o) && !t.readOnly && !t.draft && !t.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const u = i?.layer(e) ?? (o.lanes[0]?.station ? ga(e, $a) : void 0), d = t.chrome === !1 ? null : Sa(e);
  let k = 1, g = 1, S = null, A = null, O = /* @__PURE__ */ new Set(), m = null, L = null;
  const M = !!t.draft, J = !!t.still;
  let c = !!t.readOnly || M || J, v = c || l(o), I = !1;
  const C = /* @__PURE__ */ new Map(), E = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map(), G = /* @__PURE__ */ new Map();
  let W = null, z = null, fe = null, ce = null, te = null;
  const Re = /* @__PURE__ */ new Map(), Wn = /* @__PURE__ */ new Map(), qn = /* @__PURE__ */ new Map();
  let ee = null, re = null;
  function jn(s, a) {
    re && clearTimeout(re.timer), re = { name: s, reason: a, timer: setTimeout(() => {
      re = null, I || B(L ?? o);
    }, 3e3) };
  }
  let Le = Promise.resolve(), Ue = null, se = Yr(t.layout), we = se;
  const zn = { ...t.style };
  let ve = /* @__PURE__ */ new Map(), xe = /* @__PURE__ */ new Set(), gn = null, Ie = !1, ht = t.controls ?? "off", on = null, Qt = null;
  const ir = () => vn();
  _o.add(ir);
  let Dn = yo(1), pt = null, Fn = null, rn = null, mt = !1;
  const ke = /* @__PURE__ */ new Map();
  je(o);
  const Y = t.origin ? { x: t.origin.x, y: t.origin.y } : Ra(e), wt = r ? r + ":" : "", Oe = (s) => G.get(s) ?? (wt ? s.startsWith(wt) ? s.slice(wt.length) : null : s), sr = (s) => be(s)?.kind === "column" && !/^column-q-/.test(Oe(s) ?? ""), be = (s) => {
    const a = Oe(s);
    return a === null ? null : Na(a);
  };
  function he(s) {
    const a = P.get(s);
    if (a) return a;
    const f = wt + s;
    if (C.has(f) && !G.has(f) || !e.nodes.one?.(f)) return f;
    const p = Vi(f, (w) => !!e.nodes.one?.(w) || G.has(w));
    return P.set(s, p), G.set(p, s), console.warn(`WORKSHOP: the slate already has a note named "${f}". It stays the slate's own; the workshop draws its note as "${p}".`), p;
  }
  function Bn(s, a = 1) {
    let f = [];
    try {
      f = t.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", p);
    }
    return f.length ? ml(s, f, a) : { x: s.x, y: s.y };
  }
  function ns(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = t.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", h);
    }
    const { width: f, height: p } = i ? i.places(o, se) : je(o);
    let w = 1 / 0;
    for (const h of a)
      [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.x >= Y.x + f && h.y < Y.y + p && h.y + h.height > Y.y && (w = Math.min(w, h.x - 32 - Y.x));
    return Number.isFinite(w) ? { ...s, maxWidth: w } : s;
  }
  function ts(s) {
    let a = [];
    try {
      a = t.avoid?.() ?? [];
    } catch (f) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", f);
    }
    return a.some((f) => [f.x, f.y, f.width, f.height].every(Number.isFinite) && s.x < f.x + f.width && s.x + s.width > f.x && s.y < f.y + f.height && s.y + s.height > f.y);
  }
  function os(s, a) {
    const f = [...ot.get(e) ?? []].filter((b) => b !== Zt);
    if (!f.length) return null;
    const { id: p, note: w } = br(s, a), h = { id: p, options: w }, y = Io(o, s).some((b) => o.cards.some((x) => x.id !== s && (x.id === b.parentId || x.id === b.childId)));
    for (const b of f) {
      let x = null;
      try {
        x = b.verdict(h, a);
      } catch ($) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", $);
      }
      if (x) return { board: b, ...x, reason: y ? bo : x.reason };
    }
    return null;
  }
  function rs(s, a, f, p) {
    const { added: w, answer: h } = kt(a, f, "", !0), y = Bn(f), b = () => {
      if (!w || e.nodes.one(w.id) !== w) return;
      let x;
      try {
        x = s.take(w, p, y);
      } catch (q) {
        console.warn("WORKSHOP: another board could not take the card", q);
      }
      if (x === "taken") return;
      const $ = Math.round(y.x), N = Math.round(y.y);
      w.position?.($, N, () => e.updateSelectionResizeRotate?.(), void 0, Ct() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [go({ ...w.options, x: $, y: N })] });
    };
    !h || typeof h.then != "function" ? b() : h.then((x) => {
      x === !0 && !I && b();
    }, () => {
    });
  }
  const Pe = {
    governs(s) {
      if (C.get(s.id) !== s) return null;
      const a = be(s.id)?.kind;
      return a === "card" ? { canMove: !v, canEditText: !v && !L && o.kind !== "release-plan", canConnect: Jn() } : a === "lane" ? { canMove: !1, canEditText: !v && !L } : a === "handle" ? { canMove: !v && !L, canEditText: !1, ...!se.narrow && { cursor: i ? "ew-resize" : "grab" }, ...se.narrow && { edgePan: !1 } } : Pa;
    },
    onStart(s, a) {
      const f = be(s.id), p = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (f.kind === "handle") {
        const y = v || L ? null : i ? i.handleDrag(o, Oe(s.id), p, se) : Cs(Oe(s.id));
        return y ? (le(), Je(), re && (clearTimeout(re.timer), re = null), m = { name: Oe(s.id), follow: y, last: null }, !0) : !1;
      }
      const w = f.key;
      if (v || L || !o.cards.some((y) => y.id === w)) return !1;
      le(), Je();
      let h = null;
      try {
        h = (i?.chooser ?? t.chooseCandidate)?.(o, w, p, se) ?? null;
      } catch (y) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", y);
      }
      return W = { cardId: w, evaluate: h, grab: p, outcome: { kind: "home" } }, B(o, { skip: w }), !0;
    },
    onMove(s, a) {
      if (m) {
        m.last = m.follow(Qe(a)), B(m.last.next, { grip: m.name, layout: ns(m.last.layout) }), U(t.onPreview, m.last.next === o ? null : m.last.next);
        return;
      }
      if (!W) return;
      const f = ur(W.cardId, a, W.evaluate);
      if (_a(f, W.outcome)) return;
      W.outcome = f;
      const p = f.kind === "candidate" ? f.next : null;
      B(p ?? o, { skip: W.cardId }), U(t.onPreview, p);
    },
    onEnd(s, a) {
      if (m) {
        const { follow: y, name: b } = m, x = y(Qe(a));
        if (m = null, U(t.onPreview, null), x.refusal) {
          jn(b, x.refusal), B(o), e.announce?.(x.refusal), U(t.onRefuse, { laneId: null, reason: x.refusal });
          const N = x.override && Qr(x.override.edit);
          N && Zn(N, o.cards.find((q) => q.id === N)?.laneId ?? "", x.refusal, x.override);
        } else vt(x.next, {}) || B(o);
        const $ = uo(o, Oe(s.id));
        return $ ? { accept: !0, settle: $ } : { accept: !1 };
      }
      if (!W) return { accept: !1 };
      const { cardId: f, evaluate: p } = W, w = ur(f, a, p), h = o.cards.find((y) => y.id === f);
      if (W = null, U(t.onPreview, null), w.kind === "candidate" && i) {
        if (!vt(w.next, { cardId: f, laneId: w.laneId }, f))
          return B(o, { skip: f }), { accept: !1 };
        w.said && (jn("card-" + f, w.said), e.announce?.(w.said));
        const y = uo(o, Oe(s.id));
        return y ? { accept: !0, settle: y } : { accept: !0 };
      }
      if (w.kind === "candidate") {
        o = w.next, B(o, { skip: f });
        const y = o.lanes.find((x) => x.id === w.laneId);
        e.announce?.(`${V(h)} moved to ${y.label}. ${Ze(o, y.id)}.`), U(t.onChange, o, { cardId: f, laneId: w.laneId });
        const b = uo(o, Oe(s.id));
        return b ? { accept: !0, settle: b } : { accept: !0 };
      }
      if (w.kind === "refused") {
        const y = w.override ? w.override.to ?? i?.overrideWords?.(o, w.override.edit) : void 0;
        bs(V(h), { cardId: f, laneId: w.laneId, reason: w.reason }, y ?? (i && w.laneId === h.laneId ? "there" : void 0)), w.near && jn("card-" + f, w.reason), i ? w.override && Zn(f, w.laneId, w.reason, w.override) : w.near || Zn(f, w.laneId, w.reason);
      } else if (w.kind === "outside" && xo() && !We()) {
        const y = Pt(o, f);
        if (!y) {
          const b = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, x = os(f, a);
          if (x?.reason)
            return B(o, { skip: f }), x.board.flash(x.laneId, x.reason), e.announce?.(`${V(h)} can't go in ${x.laneLabel}. ${x.reason} It stays where it was.`), U(t.onRefuse, { cardId: f, laneId: null, reason: x.reason }), { accept: !1 };
          if (x)
            return rs(x.board, f, b, a), { accept: !0 };
          const $ = ts(b);
          return kt(f, $ ? Bn(b) : b, $ ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        B(o, { skip: f }), e.announce?.(y), U(t.onRefuse, { cardId: f, laneId: null, reason: y });
      } else
        B(o, { skip: f }), w.kind === "outside" && (e.announce?.(`${V(h)} was not dropped on a lane. It stays where it was.`), U(t.onRefuse, { cardId: f, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (m) {
        m = null, U(t.onPreview, null), B(o);
        return;
      }
      const a = W && o.cards.find((f) => f.id === W.cardId);
      W = null, U(t.onPreview, null), B(o, { skip: be(s.id)?.key }), a && e.announce?.(`Move cancelled. ${V(a)} stays where it was.`);
    },
    onTextCommit(s, a, f) {
      const p = be(s.id);
      if (!p || v || L) return !1;
      const w = p.kind === "card" ? Do(o.cards.find((R) => R.id === p.key) ?? {}) : null;
      w && (a = a.split(`
`).filter((R) => R.trim() !== w).join(`
`));
      let h = a.replace(/\s+/g, " ").trim();
      const y = p.kind === "lane" ? o.lanes.find((R) => R.id === p.key)?.label : void 0;
      y && h.endsWith("…") && y !== h && y.startsWith(h.slice(0, -1).trimEnd()) && (h = y);
      const b = [], x = ie(o), $ = x && p.kind === "card" ? Ce(x).renamed(o, p.key, h) : null;
      $ && (h = $.label, b.push(...$.edits));
      const N = p.kind === "lane" ? { laneId: p.key, label: h } : { cardId: p.key, label: h };
      b.unshift(p.kind === "lane" ? { kind: "rename_lane", lane: { id: p.key }, label: h } : { kind: "rename_card", card: { id: p.key }, label: h });
      const q = Ee(o, b);
      if ("refused" in q) {
        const { reason: R } = q.refused;
        return e.announce?.(`${f} keeps its name. ${R}`), U(t.onRefuse, { ...p.kind === "lane" ? { laneId: p.key } : { cardId: p.key }, rename: N, reason: R }), !1;
      }
      if (JSON.stringify(q.workshop) === JSON.stringify(o))
        return B(o), !1;
      const Q = p.kind === "card";
      return Q && e.beginHostStep?.(), o = q.workshop, p.kind === "card" && Wn.set(p.key, h), Q && e.endHostStep?.(), B(o), e.announce?.($ ? q.report.edits.map((R) => R.said).join(" ") : `${f} renamed to ${h}.`), U(t.onChange, o, { rename: N, ...i ? { edits: b } : {} }), $ ? !1 : h;
    },
    onKeyDown(s, a) {
      const f = be(s.id);
      if (v || L || W || m || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (ce && (ce.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== ce.key) && hr(), ce && a.key === "Escape")
        return a.preventDefault(), hr(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (ce && a.key === "Enter") {
        a.preventDefault();
        const y = ce.choices[ce.at];
        return ce = null, U(t.onPreview, null), o = y.next, B(o), e.announce?.(y.done), U(t.onChange, o, { ...f?.kind === "card" ? { cardId: f.key } : {}, edits: y.edits }), !0;
      }
      const p = i?.keyChoices?.(o, Oe(s.id), a.key);
      if (p) {
        a.preventDefault();
        const y = [], b = [];
        for (const N of typeof p == "string" ? [] : p) {
          const q = Ee(o, N.edits);
          "refused" in q ? b.push(`${N.said}: ${q.refused.reason}`) : y.push({ ...N, next: q.workshop, done: q.report.edits.map((Q) => Q.said).join(" ") });
        }
        if (!y.length)
          return e.announce?.(typeof p == "string" ? p : b.join(" ")), !0;
        const x = ce && ce.node === s.id ? (ce.at + 1) % y.length : 0;
        ce = { node: s.id, key: a.key.toLowerCase(), choices: y, at: x }, B(y[x].next), U(t.onPreview, y[x].next);
        const $ = y.length > 1 ? ` (${x + 1} of ${y.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${y[x].said}${$} Enter to make it, Escape to cancel.`), !0;
      }
      const w = i?.keyEdit?.(o, Oe(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (w) {
        a.preventDefault();
        const y = Ee(o, w);
        if ("refused" in y) {
          e.announce?.(y.refused.reason), U(t.onRefuse, { laneId: y.refused.laneId, ...f?.kind === "card" ? { cardId: f.key } : {}, reason: y.refused.reason });
          const b = w.length === 1 && y.refused.overridable ? Qr(w[0]) : null;
          b && Zn(b, o.cards.find((x) => x.id === b)?.laneId ?? "", y.refused.reason, { edit: w[0] });
        } else vt(y.workshop, f?.kind === "card" ? { cardId: f.key } : {});
        return !0;
      }
      if (f?.kind !== "card") return !1;
      const h = o.cards.find((y) => y.id === f.key);
      if (!h) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), fr(h.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && as())
        return a.preventDefault(), fr(h.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (z?.cardId !== h.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: y, next: b, spot: x } = z;
        if (z = null, y === null)
          return U(t.onPreview, null), kt(h.id, x), !0;
        const $ = o;
        o = b, B(o), Ke(y), U(t.onPreview, null);
        const N = o.lanes.find((q) => q.id === y);
        return e.announce?.(`${V(h)} moved to ${N.label}. ${Ze(o, y)}.`), U(t.onChange, o, { cardId: h.id, laneId: y, ...i ? { edits: i.editsBetween($, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), Je(), e.announce?.(`Move cancelled. ${V(h)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => C.get(a.id) === a).map((a) => a.id);
      mt = s.length === 1, C.clear(), E.clear(), T.clear(), ke.clear(), P.clear(), G.clear(), W = null, z = null, B(L ?? o, { animate: !1 }), s.length === 1 && (Le = Le.then(() => {
        mt = !1;
        const a = C.get(s[0]);
        if (!I && a && !(e.getSelectedNodes?.() ?? []).length) {
          const f = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
        }
        yn();
      }));
    }
  };
  Pe.onFreeMove = (s, a) => {
    if (!Hn() || s.options?.isComment) return Vt();
    const f = Gn(a), p = Un(s), w = Kn(s), h = o.lanes.filter((x) => !w && dn(o, x.id, p) === null).map((x) => x.id), y = f && i?.noteUnder?.(o, Qe(a), se);
    y && (p.under = y), lo(p, a);
    const b = f ? w ?? dn(o, f, p) : null;
    te && te.noteId === s.id && te.laneId === f && te.refusal === b || (te = { noteId: s.id, laneId: f, refusal: b, open: h }, qe());
  }, Pe.onFreeDrop = (s, a, f) => {
    if (Vt(), !Hn() || s.options?.isComment) return;
    const p = Gn(a);
    if (!p) return;
    const w = Un(s), h = i?.noteUnder?.(o, Qe(a), se);
    h && (w.under = h), ao(w, a), lo(w, a);
    const y = o.lanes.find((x) => x.id === p), b = Kn(s) ?? dn(o, p, w);
    return b ? (le(!1), ee = { laneId: p, reason: b, timer: setTimeout(() => le(), 1500) }, qe(), e.announce?.(`${Xt(w.label)} can't go in ${y.label}. ${b}`), U(t.onRefuse, { noteId: s.id, laneId: p, reason: b }), "refused") : (to([{ node: s, offer: w, from: f }], p), "taken");
  }, Pe.onFreeGroupDrop = (s, a, f) => {
    if (Vt(), !Hn() || s.some((b) => b.options?.isComment)) return;
    const p = Gn(a);
    if (!p) return;
    const w = o.lanes.find((b) => b.id === p), h = s.map((b) => ({ node: b, offer: ao(Un(b), a) })), y = cs(h, p);
    if (y) {
      le(!1), ee = { laneId: p, reason: y, timer: setTimeout(() => le(), 1500) }, qe(), e.announce?.(`${pr(h.map((b) => Xt(b.offer.label)))} can't go in ${w.label}. ${y}`);
      for (const { node: b } of h) U(t.onRefuse, { noteId: b.id, laneId: p, reason: y });
      return "refused";
    }
    return to(h.map((b, x) => ({ ...b, from: f?.[x] })), p), "taken";
  }, Pe.onFreeTextCommit = (s) => {
    if (!Hn() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, f = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, p = Gn(f);
    if (!p) return;
    const w = ao(Un(s), f), h = o.lanes.find((q) => q.id === p), y = Kn(s) ?? dn(o, p, w);
    if (!y) {
      to([{ node: s, offer: w }], p);
      return;
    }
    le(!1), ee = { laneId: p, reason: y, timer: setTimeout(() => le(), 1500) }, qe(), e.announce?.(`${Xt(w.label)} can't go in ${h.label}. ${y} It is beside the board.`), U(t.onRefuse, { noteId: s.id, laneId: p, reason: y });
    const { width: b } = je(o), x = Bn({ x: Y.x + b + 32, y: a.y ?? Y.y, width: a.width ?? 0, height: a.height ?? 0 }), $ = Math.round(x.x), N = Math.round(x.y);
    s.position($, N, () => e.updateSelectionResizeRotate?.(), void 0, Ct() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [go({ ...s.options, x: $, y: N })] });
  }, Pe.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...Re], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Pe.onUndoRestore = (s, a) => {
    if (I) return;
    const f = new Map((s?.cards ?? []).map((h) => [h.id, h])), p = new Map(s?.pairs ?? []), w = (h) => Re.get(h) ?? p.get(h) ?? h;
    for (const h of a.added) {
      const y = w(h), b = o.cards.find(($) => $.id === y);
      if (!b || f.has(y)) continue;
      o = X({ ...o, cards: o.cards.filter(($) => $ !== b), lines: An(o.lines, y, h) }), B(o);
      const x = U(t.onChange, o, { cardId: y, cardToNote: { noteId: h }, via: "undo" });
      e.holdTrade?.(h, x), vo(x);
    }
    for (const h of a.removed) {
      const y = w(h), b = f.get(y);
      if (!b || o.cards.some((j) => j.id === y)) continue;
      const x = (s?.lines ?? []).filter((j) => j.parentId === y || j.childId === y), $ = Bo(o, b), N = {
        id: y,
        label: $,
        ...b.look ? { look: b.look } : {},
        ...b.asNote ? { asNote: b.asNote } : {},
        ...x.length ? { lines: x } : {}
      }, q = [b.laneId, ...o.lanes.map((j) => j.id)].find((j) => rt(o, j, N));
      if (!q) {
        e.announce?.(`${V(b)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = gs(rt(o, q, N), y, s?.cards ?? []), y !== h && Re.set(h, y), B(o);
      const Q = o.cards.findIndex((j) => j.id === y), R = o.cards.slice(Q + 1).find((j) => j.laneId === q)?.id, H = U(t.onChange, o, { cardId: y, laneId: q, noteToCard: {
        noteId: h,
        label: $,
        ...b.look ? { look: b.look } : {},
        ...b.asNote ? { asNote: b.asNote } : {},
        ...R ? { before: R } : {},
        ...x.length ? { lines: An(x, y, h) } : {}
      }, via: "undo" });
      e.holdTrade?.(h, H), vo(H);
    }
    for (const h of f.values()) {
      const y = o.cards.find(($) => $.id === h.id);
      if (!y || y.label === h.label || Wn.get(h.id) !== y.label) continue;
      const b = [{ kind: "rename_card", card: { id: h.id }, label: h.label }], x = Ee(o, b);
      "refused" in x || (o = x.workshop, Wn.set(h.id, h.label), B(o), e.announce?.(`${V(y)} is called ${V(h)} again.`), U(t.onChange, o, { rename: { cardId: h.id, label: h.label }, ...i ? { edits: b } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && ws(s.lines);
  };
  let Yt = !1;
  Pe.onNodeAdded = (s) => {
    I || Yt || C.get(s.id) === s || (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (Yt = !0, queueMicrotask(() => {
      Yt = !1, I || qe();
    }));
  }, Pe.onLine = (s, a) => {
    I || queueMicrotask(() => {
      I || ps(s, a);
    });
  };
  const is = e.setDragPolicy(Pe), Zt = {
    verdict(s, a) {
      if (!Hn()) return null;
      const f = Gn(a);
      if (!f) return null;
      const p = Un(s), w = i?.noteUnder?.(o, Qe(a), se);
      return w && (p.under = w), lo(p, a), { laneId: f, laneLabel: o.lanes.find((h) => h.id === f).label, reason: Kn(s) ?? dn(o, f, p) };
    },
    take: (s, a, f) => Pe.onFreeDrop?.(s, a, f),
    flash(s, a) {
      I || !o.lanes.some((f) => f.id === s) || (le(!1), ee = { laneId: s, reason: a, timer: setTimeout(() => le(), 1500) }, qe());
    }
  };
  ot.has(e) || ot.set(e, /* @__PURE__ */ new Set()), ot.get(e).add(Zt);
  const ss = t.onSelect || u || t.onRuleEdit ? e.onSelectionChange?.(() => {
    yn(), Or(), ht === "selected" && vn();
  }) : void 0;
  let gt = null;
  const ar = (s) => {
    const f = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, p = f && C.has(f) ? Sr(f) : null;
    p !== gt && (gt = p, Or());
  };
  u && e.element?.addEventListener?.("pointerover", ar);
  const lr = (s) => {
    if (z && Je(), A && !s?.target?.closest?.("[data-board-pick]") && (A = null, Te && xn(Te), queueMicrotask(yn)), Fn = null, rn && (clearTimeout(rn), rn = null), !s || I || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((h) => he(oe.lane(h.id))));
    if ((e.getSelectedNodes?.() ?? []).some((h) => !a.has(h?.id))) return;
    const f = o.lanes.flatMap((h) => [oe.caption(h.id), oe.column(h.id)]).map((h) => C.get(he(h))).filter(Boolean), p = f.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), f, { padding: 0 }) : null, w = p ? be(p.id) : null;
    w && (Fn = { pointerId: s.pointerId, laneId: w.key, x: s.clientX, y: s.clientY });
  }, dr = (s) => {
    const a = Fn;
    Fn = null, !(!a || s.pointerId !== a.pointerId || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 6) && (rn = setTimeout(() => {
      if (rn = null, I || W || m || !o.lanes.some((p) => p.id === a.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const f = C.get(he(oe.lane(a.laneId)));
      f && e.selectNodes?.([f]);
    }, 350));
  }, cr = () => {
    Fn = null;
  };
  e.element?.addEventListener?.("pointerdown", lr, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", dr, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", cr, !0), Is(), B(o, { animate: !1 });
  function ur(s, a, f) {
    const p = o.cards.find((N) => N.id === s);
    if (!p) return { kind: "outside" };
    if (i) {
      const N = Qe(a), q = i.refusalAt(o, s, W?.grab ?? { x: 0, y: 0 }, N, se);
      if (q && !q.lands) return { kind: "refused", laneId: q.laneId, reason: q.reason, ...q.override && { override: q.override } };
      const { width: Q, height: R } = je(o), H = N.y >= 0 && N.y <= R;
      if (q?.override && H && (N.x < -40 || N.x > Q + 40)) return { kind: "refused", laneId: q.laneId, reason: q.reason, override: q.override };
      if (N.x < -40 || N.y < -40 || N.x > Q + 40 || N.y > R + 40) return { kind: "outside" };
      let j = o;
      try {
        j = f?.(N) ?? o;
      } catch (ae) {
        console.warn("WORKSHOP: the board kit's chooser threw", ae);
      }
      return JSON.stringify(j) === JSON.stringify(o) ? q ? { kind: "refused", laneId: q.laneId, reason: q.reason, near: !0, ...q.override && { override: q.override } } : { kind: "home" } : { kind: "candidate", laneId: j.cards.find((ae) => ae.id === s)?.laneId ?? p.laneId, next: j, ...q && { said: q.reason } };
    }
    const w = o.lanes.map((N) => C.get(he(oe.column(N.id)))).filter(Boolean), h = e.hitTestNodes(a, w, { padding: 6 }), y = h ? be(h.id).key : null;
    if (!y) return { kind: "outside" };
    if (y === p.laneId) return { kind: "home" };
    const b = fn(o, s, y);
    if (!b) return { kind: "refused", laneId: y, reason: He(o, s, y) ?? "That move is not available." };
    if (!f) return { kind: "candidate", laneId: y, next: b };
    let x = null;
    try {
      x = f({ x: a.x - Y.x, y: a.y - Y.y });
    } catch (N) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", N), { kind: "candidate", laneId: y, next: b };
    }
    const $ = x?.cards.find((N) => N.id === s)?.laneId;
    return !x || !$ || $ === p.laneId ? { kind: "home" } : { kind: "candidate", laneId: $, next: x };
  }
  function as() {
    return i ? !1 : new Set(Be(o, { layout: se }).places.map((s) => s.row)).size > 1;
  }
  function fr(s, a, f = !1) {
    const p = o.cards.find((R) => R.id === s), w = Vr(o, s), h = z?.cardId === s && z.laneId === null ? z.side : void 0;
    if (h !== void 0) {
      if (f || a === h) return;
      const R = h > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (Je(), R.id === p.laneId) {
        Ke(R.id, L ?? o), e.announce?.(`${V(p)} is back in ${R.label}.`);
        return;
      }
      if (w.includes(R)) {
        const j = fn(o, s, R.id);
        z = { cardId: s, laneId: R.id, next: j }, B(j), Ke(R.id, j), U(t.onPreview, j), e.announce?.(`${V(p)} to ${R.label}: ${Ze(j, R.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const H = He(o, s, R.id) ?? "That move is not available.";
      le(), ee = { laneId: R.id, reason: H, timer: setTimeout(() => le(), 1500) }, B(L ?? o), Ke(R.id, L ?? o), e.announce?.(`${V(p)} can't move to ${R.label}. ${H}`), U(t.onRefuse, { cardId: s, laneId: R.id, reason: H });
      return;
    }
    const y = z?.cardId === s ? z.laneId : p.laneId;
    let b;
    if (f) {
      const { places: R } = Be(o, { layout: se }), H = R.find((j) => j.laneId === y);
      b = R.filter((j) => j.column === H.column && (j.row - H.row) * a > 0).sort((j, ae) => (j.row - ae.row) * a).map((j) => o.lanes.find((ae) => ae.id === j.laneId));
    } else {
      const R = o.lanes.findIndex((H) => H.id === y);
      b = a > 0 ? o.lanes.slice(R + 1) : o.lanes.slice(0, R).reverse();
    }
    const x = b[0] && !w.includes(b[0]) ? b[0] : null, $ = x !== null && fe?.cardId === s && fe.laneId === x.id;
    if (fe = null, x && !$) {
      const R = He(o, s, x.id) ?? "That move is not available.", H = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: x.id } } } : void 0;
      if (!!t.confirmOverride && !v && !L && !We() && (i ? !("refused" in Ee(o, [{ ...H.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : dt(o, s, x.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        le(), Je(), ee = { laneId: x.id, reason: R, timer: setTimeout(() => le(), 1500) }, B(L ?? o), Ke(x.id, L ?? o), e.announce?.(`${V(p)} can't move to ${x.label} by this board's rules. ${R} Move it anyway? Cancel, then press the arrow again to pass over it.`), fe = { cardId: s, laneId: x.id }, Zn(s, x.id, R, H);
        return;
      }
    }
    const N = b.find((R) => w.includes(R)), q = x && N ? `${V(p)} can't go in ${x.label}: ${He(o, s, x.id) ?? "that move is not available."} ` : "";
    if (le(), !N) {
      const R = b[0];
      if (!R) {
        if (!f && xo()) {
          const j = Pt(o, s);
          if (j) {
            e.announce?.(j), U(t.onRefuse, { cardId: s, laneId: null, reason: j });
            return;
          }
          ls(p, a);
          return;
        }
        e.announce?.(`${V(p)} has no lane to move to on that side.`);
        return;
      }
      const H = He(o, s, R.id) ?? "That move is not available.";
      ee = { laneId: R.id, reason: H, timer: setTimeout(() => le(), 1500) }, B(z?.next ?? L ?? o), Ke(R.id, z?.next ?? L ?? o), e.announce?.(`${V(p)} can't move to ${R.label}. ${H}`), U(t.onRefuse, { cardId: s, laneId: R.id, reason: H });
      return;
    }
    if (N.id === p.laneId) {
      Je(), Ke(N.id, L ?? o), e.announce?.(`${V(p)} is back in ${N.label}.`);
      return;
    }
    const Q = fn(o, s, N.id);
    z = { cardId: s, laneId: N.id, next: Q }, B(Q), Ke(N.id, Q), U(t.onPreview, Q), e.announce?.(`${q}${V(p)} to ${N.label}: ${Ze(Q, N.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function Ke(s, a = o) {
    const f = i ? As(a, oe.column(s)) : Be(a, { layout: se, rows: Ir() }).places.find((x) => x.laneId === s), p = e.canvas?.viewbox?.();
    if (!f || !p || !(p.width > 0) || !(p.height > 0)) return;
    const w = 16, h = (x, $, N, q) => $ + w * 2 >= q || x - w < N ? x - w - N : x + $ + w > N + q ? x + $ + w - (N + q) : 0, y = h(Y.x + f.x, f.width, p.x, p.width), b = h(Y.y + f.y, f.height, p.y, p.height);
    (y || b) && e.panBy?.({ x: y, y: b });
  }
  function yn() {
    if (!t.onSelect || mt) return;
    const s = I ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && C.get(s[0].id) === s[0] ? be(s[0].id) : null;
    A && s.some((y) => !O.has(y.id)) && (A = null, Te && xn(Te));
    const [f, p] = A ? A.split(">") : [], w = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : f && p && !a ? { path: { from: f, to: p } } : null, h = w ? JSON.stringify(w) : null;
    h !== gn && (gn = h, U(t.onSelect, w));
  }
  function hr() {
    ce && (ce = null, B(o), U(t.onPreview, null));
  }
  function Je() {
    z && (z = null, U(t.onPreview, null), B(L ?? o));
  }
  function ls(s, a) {
    const { width: f } = je(o), p = C.get(he(oe.card(s.id)))?.options, w = p?.width ?? 228, h = Bn({
      x: a > 0 ? Y.x + f + 32 : Y.x - w - 32,
      y: p?.y ?? Y.y,
      width: w,
      height: p?.height ?? 76
    }, a), y = ni(o, s.id);
    z = { cardId: s.id, laneId: null, side: a, spot: h, next: o }, B(o), U(t.onPreview, y), e.announce?.(`${V(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function We() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function Hn() {
    return !I && !v && !L && !W && !We() && xo();
  }
  function Vt() {
    te && (te = null, I || qe());
  }
  function Gn(s) {
    const a = o.lanes.map((p) => C.get(he(oe.column(p.id)))).filter(Boolean), f = e.hitTestNodes(s, a, { padding: 6 });
    return f ? be(f.id)?.key ?? null : null;
  }
  function Un(s) {
    const a = s.options ?? {}, f = Pi({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), p = String(a.text ?? ""), w = p.replace(/\s+/g, " ").trim(), h = {};
    p.trim() !== w && p.length <= 4e3 && (h.text = p.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (h.shape = a.shape);
    for (const b of ["width", "height"]) Number.isFinite(a[b]) && a[b] >= 10 && a[b] <= 4e3 && (h[b] = Math.round(a[b]));
    if (qo(a.image)) {
      h.image = { src: a.image };
      for (const [b, x] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[x]) && a[x] >= 1 && a[x] <= 2e4 && (h.image[b] = a[x]);
    }
    a.link?.data && Zr({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (h.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const y = ds(s);
    return { id: s.id, label: w, ...f ? { look: f } : {}, ...Object.keys(h).length ? { asNote: h } : {}, ...y.length ? { lines: y } : {} };
  }
  function ds(s) {
    const a = /* @__PURE__ */ new Map(), f = (p) => typeof p == "string" && !!C.get(p) && C.get(p) === e.nodes.one(p);
    for (const p of s.relationships?.getAssociations?.() ?? [])
      (p.targetPoint || !f(p.childId)) && a.set(p.id, Qn(p));
    for (const p of e.nodes?.allNodes ?? [])
      if (!(p === s || f(p.id)))
        for (const w of p.relationships?.getAssociations?.() ?? [])
          w.childId === s.id && !w.targetPoint && a.set(w.id, Qn(w));
    for (const p of Io(o, s.id)) a.set(p.id, p);
    return [...a.values()];
  }
  function pr(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function cs(s, a) {
    for (const { node: h } of s) {
      const y = Kn(h);
      if (y) return y;
    }
    const f = o.lanes.find((h) => h.id === a), p = tn(o, a);
    if (f.capacity !== void 0 && !f.station && p + s.length > f.capacity) {
      const h = f.capacity - p;
      return h > 0 ? `It has room for ${h} more ${h === 1 ? "card" : "cards"}.` : `It already holds ${p} of ${f.capacity} ${f.capacity === 1 ? "card" : "cards"}.`;
    }
    let w = o;
    for (const { offer: h } of s) {
      const y = dn(w, a, h);
      if (y) return y;
      w = rt(w, a, h);
    }
    return null;
  }
  function Kn(s) {
    if (s.options?.image && !qo(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !Zr({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : us(s) ? bo : null;
  }
  function kn(s) {
    return !!s && C.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function us(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && kn(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !kn(a))) {
        for (const f of a.relationships?.getAssociations?.() ?? []) if (f.childId === s.id && !f.targetPoint) return !0;
      }
    return !1;
  }
  const Xt = (s) => s || "This note", V = (s) => s.label || "The empty card", mr = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : Ma[a] ?? "shape";
  }, eo = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, wr = (s) => {
    const a = s.flatMap((f) => {
      const p = mr(f.asNote?.shape);
      return p ? [{ card: f, word: p }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: f } = a[0];
      return f === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${eo(f)}: drag it off the board to get its ${f} back.`;
    }
    return " " + a.map(({ card: f, word: p }) => p === "shape" ? `${V(f)} had its own shape` : `${V(f)} was ${eo(p)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, fs = (s) => {
    const a = mr(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${eo(a)} again.` : "";
  };
  function Jn() {
    return !I && !v && !L && !We() && el(o);
  }
  function Qn(s) {
    const a = { id: s.id, parentId: s.parentId, childId: s.childId };
    for (const p of [
      "lineColor",
      "lineOpacity",
      "lineWidth",
      "lineDash",
      "lineType",
      "lineCurveType",
      "lineCurviness",
      "lineEffect",
      "showParentArrow",
      "showChildArrow",
      "label"
    ]) {
      const w = s[p];
      w != null && w !== "" && (a[p] = w);
    }
    for (const p of ["sourceAnchor", "targetAnchor"]) {
      const w = s[p];
      w && Number.isFinite(w.x) && Number.isFinite(w.y) && (a[p] = { x: w.x, y: w.y });
    }
    const f = s.targetPoint;
    return f && Number.isFinite(f.x) && Number.isFinite(f.y) && (a.targetPoint = { x: f.x, y: f.y }, delete a.targetAnchor), a;
  }
  function gr(s, a) {
    const f = { ...s };
    return f.showParentArrow = a.showChildArrow ?? !0, f.showChildArrow = a.showParentArrow ?? !1, delete f.sourceAnchor, delete f.targetAnchor, a.targetAnchor && (f.sourceAnchor = a.targetAnchor), a.sourceAnchor && (f.targetAnchor = a.sourceAnchor), f;
  }
  function yr(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (C.get(s.id) === s) {
      const a = be(s.id);
      return a?.kind === "card" && o.cards.some((f) => f.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || kn(s) ? null : s.id;
  }
  function no(s, a) {
    if (s.cards.some((p) => p.id === a)) {
      const p = C.get(he(oe.card(a)));
      return p?.relationships && p.svgGroup ? p : null;
    }
    const f = e.nodes.one(a);
    return f && C.get(a) !== f && !kn(f) && f.svgGroup ? f : null;
  }
  function kr(s) {
    const a = [];
    for (const f of s) {
      const p = e.nodes.one(f.parentId);
      if (!p?.relationships || C.get(p.id) === p || p.relationships.hasAssociationId?.(f.id)) continue;
      if (f.targetPoint) {
        const y = p.relationships.addFloatingAssociation(f.targetPoint, tt(f));
        a.push({ type: "addRelationship", data: { ...y } });
        continue;
      }
      const w = e.nodes.one(f.childId);
      if (!w || C.get(w.id) === w) continue;
      const h = p.relationships.addAssociation(w, tt(f));
      a.push({ type: "addRelationship", data: { ...h } });
    }
    return a;
  }
  function hs(s) {
    const a = /* @__PURE__ */ new Set();
    for (const f of s.lines ?? []) {
      if (f.targetPoint) {
        const q = no(s, f.parentId);
        if (!q || C.get(q.id) !== q) continue;
        const Q = { ...f, parentId: q.id }, R = JSON.stringify(Q);
        a.add(f.id);
        const H = ke.get(f.id);
        if (H && H.key === R && H.holder === q && !H.other && q.relationships.hasAssociationId?.(f.id)) continue;
        H && e.nodes.one(H.holder.id) === H.holder && H.holder.relationships?.removeAssociation?.(f.id), q.relationships.addFloatingAssociation(f.targetPoint, tt(Q)), ke.set(f.id, { holder: q, other: null, swapped: !1, key: R });
        continue;
      }
      const p = no(s, f.parentId), w = no(s, f.childId);
      if (!p || !w || p === w) continue;
      const h = C.get(p.id) !== p, y = h ? w : p, b = h ? p : w, x = h ? gr({ ...f, parentId: y.id, childId: b.id }, f) : { ...f, parentId: y.id, childId: b.id }, $ = JSON.stringify(x);
      a.add(f.id);
      const N = ke.get(f.id);
      N && N.key === $ && N.holder === y && N.other === b && y.relationships.hasAssociationId?.(f.id) || (N && e.nodes.one(N.holder.id) === N.holder && N.holder.relationships?.removeAssociation?.(f.id), y.relationships.addAssociation(b, tt(x)), ke.set(f.id, { holder: y, other: b, swapped: h, key: $ }));
    }
    for (const [f, p] of [...ke])
      a.has(f) || (e.nodes.one(p.holder.id) === p.holder && p.holder.relationships?.hasAssociationId?.(f) && p.holder.relationships.removeAssociation(f), ke.delete(f));
  }
  function yt(s) {
    const a = s.parentId ? e.nodes.one(s.parentId) : null, f = s.id ?? s.childId;
    !a?.relationships || !f || e.withPolicyAuthority(() => {
      (a.relationships.hasAssociationId?.(f) || !s.id) && a.relationships.removeAssociation(f);
    });
  }
  let Yn = null;
  function ps(s, a) {
    if (s === "addRelationship") {
      if (ke.get(a?.id)?.holder.id === a?.parentId) return;
      const f = !!a?.targetPoint, p = e.nodes.one(a?.parentId), w = f ? null : e.nodes.one(a?.childId), h = yr(p), y = f ? null : yr(w);
      if (kn(p)) return;
      const b = Yn?.lineId === a?.id ? o.lines?.find((Q) => Q.id === a?.id) : void 0;
      b && (Yn = null);
      const x = (Q) => {
        yt(a), b && B(L ?? o), e.announce?.(Q), U(t.onRefuse, { reason: Q, laneId: null });
      };
      if (!Jn()) {
        yt(a), b && B(L ?? o);
        return;
      }
      if (kn(w)) return x(bo);
      if (!h || !y && !f) return x(b ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const $ = f ? String(a.childId) : y;
      if (b) {
        const Q = o.cards.some((ae) => ae.id === h), R = !f && o.cards.some((ae) => ae.id === y);
        if (!Q && !R) return sn({ remove: b.id });
        const H = { ...Qn(a), id: b.id, parentId: h, childId: $ }, j = st(o, H);
        if (j) return x(j);
        yt(a), sn({ set: H });
        return;
      }
      const N = Ui(o, h, $, Qn(a)), q = st(o, N);
      if (q) return x(q);
      yt(a), sn({ set: N });
      return;
    }
    if (s === "removeRelationship") {
      const f = [...ke].find(([w, h]) => (w === a?.id || !a?.id && h.other?.id === a?.childId) && h.holder.id === a?.parentId)?.[0];
      if (!f) return;
      const p = ke.get(f);
      if (ke.delete(f), e.nodes.one(p.holder.id) !== p.holder || p.other && e.nodes.one(p.other.id) !== p.other || !Jn())
        return Jn() || I ? void 0 : B(L ?? o);
      Yn = { lineId: f }, queueMicrotask(() => {
        I || Yn?.lineId !== f || (Yn = null, sn({ remove: f }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const f of Array.isArray(a) ? a : [a]) {
        const p = [...ke].find(([N, q]) => N === f?.associationId && q.holder.id === f?.id);
        if (!p) continue;
        const [w, h] = p, y = o.lines?.find((N) => N.id === w), b = h.holder.relationships?.getAssociations?.().find((N) => N.id === w);
        if (!y || !b) continue;
        if (!Jn()) {
          B(L ?? o);
          continue;
        }
        const x = Qn(b), $ = h.swapped ? gr({ ...x, id: y.id, parentId: y.parentId, childId: y.childId }, x) : { ...x, id: y.id, parentId: y.parentId, childId: y.childId };
        JSON.stringify(ms($)) !== JSON.stringify(y) && (ke.set(w, { ...h, key: "" }), sn({ set: $ }));
      }
  }
  function ms(s) {
    return Nt({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function sn(s) {
    const a = o.lines?.find((b) => b.id === ("set" in s ? s.set.id : s.remove)), f = "set" in s ? Nt(o, s.set) : ti(o, s.remove);
    if (!f || f === o) return;
    e.beginHostStep?.(), o = f, e.endHostStep?.(), B(L ?? o);
    const p = "set" in s ? s.set : a, w = [p.parentId, p.childId].map((b) => o.cards.find((x) => x.id === b)?.label ?? e.nodes.one(b)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), h = (b) => w[b] || (b === 1 && p.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${h(0)} to ${h(1)} changed.` : p.targetPoint ? `${h(0)} has a line to a point on the canvas.` : `${h(0)} is joined to ${h(1)}.` : `The line from ${h(0)} to ${h(1)} was taken away.`);
    const y = U(t.onChange, o, { line: s });
    vo(y, () => {
      if (I || o !== f) return;
      const b = a ? Nt(o, a) : "set" in s ? ti(o, s.set.id) : null;
      b && (o = b, B(L ?? o));
    });
  }
  function ws(s) {
    const a = new Map(s.map((p) => [p.id, p])), f = new Map((o.lines ?? []).map((p) => [p.id, p]));
    for (const p of f.keys()) a.has(p) || sn({ remove: p });
    for (const [p, w] of a)
      JSON.stringify(f.get(p)) !== JSON.stringify(w) && st(o, w) === null && sn({ set: w });
  }
  function to(s, a) {
    let f = o;
    const p = /* @__PURE__ */ new Map(), w = s.map(({ node: x, offer: $, from: N }) => {
      let q = $.lines;
      for (const [H, j] of p) q = An(q, H, j);
      f = rt(f, a, { ...$, ...q ? { lines: q } : {} });
      const Q = f.cards[f.cards.length - 1];
      Q.id !== x.id && p.set(x.id, Q.id);
      const R = { ...x.options ?? {}, ...N ? { x: N.x, y: N.y } : {} };
      return { node: x, card: Q, kept: R, lines: An(q ?? [], x.id, Q.id), under: $.under, day: $.day };
    });
    e.beginHostStep?.(), o = f;
    let h = o;
    for (const { node: x, card: $ } of w)
      $.id !== x.id && Re.set(x.id, $.id), qn.set(he(oe.card($.id)), { x: x.options?.x ?? 0, y: x.options?.y ?? 0 }), bn(() => e.removeNode(x.id));
    e.endHostStep?.(), B(o), ys(he(oe.card(w[0].card.id)));
    const y = w.length === 1 && ei(o, w[0].card) === "" && w[0].card.label ? w[0].card : null;
    y && ks(he(oe.card(y.id)), y.label);
    const b = o.lanes.find((x) => x.id === a);
    e.announce?.(w.length === 1 ? `${V(w[0].card)} is now a card in ${b.label}. ${Ze(o, a)}.${wr([w[0].card])}` : `${pr(w.map(({ card: x }) => V(x)))} are now cards in ${b.label}. ${Ze(o, a)}.${wr(w.map(({ card: x }) => x))}`);
    for (const { node: x, card: $, kept: N, lines: q, under: Q, day: R } of w) {
      const H = { cardId: $.id, laneId: a, noteToCard: {
        noteId: x.id,
        label: Bo(o, $),
        ...Q && { under: Q },
        ...R !== void 0 && { day: R },
        ...$.look ? { look: $.look } : {},
        ...$.asNote ? { asNote: $.asNote } : {},
        ...q.length ? { lines: q } : {}
      } }, j = () => {
        o !== h || !o.cards.some((Ae) => Ae.id === $.id) || (o = X({ ...o, cards: o.cards.filter((Ae) => Ae.id !== $.id), lines: An(o.lines, $.id, x.id) }), h = o, B(o));
      }, ae = U(t.onChange, o, H);
      e.holdTrade?.(x.id, ae), vr(ae, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: x.id, isComment: !1 } }]);
      }, () => {
        if (!I) {
          if (j(), !e.nodes.one(N.id)) {
            e.beginHostStep?.();
            const Ae = bn(() => e.addNode({ ...N }));
            Ae && (Ae.announcedByCreator = !0), e.endHostStep?.();
            const Xn = An(q, $.id, x.id).filter((pe) => !o.cards.some((et) => et.id === pe.parentId || et.id === pe.childId));
            Ae?.ready?.then?.(() => {
              I || bn(() => kr(Xn));
            });
          }
          e.announce?.(`${V($)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        I || (j(), e.keepTrade?.(x.id), e.announce?.(`Someone else put ${V($)} on the board first.`));
      });
    }
  }
  function br(s, a) {
    const f = o.cards.find((N) => N.id === s), p = E.get(he(oe.card(s))) ?? {}, w = $i(f), h = e.nodes.one(w) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : w, y = (zn.cornerRadius ?? 0) > 0, b = f.asNote, x = ei(o, f), $ = {
      id: h,
      x: Math.round(a.x),
      y: Math.round(a.y),
      width: b?.width ?? p.width ?? 228,
      height: b?.height ?? p.height ?? 76,
      text: x,
      shape: b?.shape ?? (y ? "roundedrectangle" : "rectangle"),
      backgroundColor: f.look?.backgroundColor ?? p.backgroundColor,
      fontColor: f.look?.textColor ?? p.foregroundColor,
      fontSize: f.look?.fontSize ?? p.fontSize,
      borderColor: f.look?.borderColor ?? p.borderColor,
      borderWidth: f.look?.borderWidth ?? p.borderWidth,
      ...f.look?.fontFamily ?? p.fontFamily ? { fontFamily: f.look?.fontFamily ?? p.fontFamily } : {}
    };
    b?.image && Object.assign($, {
      image: b.image.src,
      ...b.image.width ? { imageOrigWidth: b.image.width } : {},
      ...b.image.height ? { imageOrigHeight: b.image.height } : {}
    }), b?.link && ($.link = { ...b.link });
    for (const N of Object.keys($)) $[N] === void 0 && delete $[N];
    return { id: h, note: $ };
  }
  function kt(s, a, f = "", p = !1) {
    const w = o.cards.find((pe) => pe.id === s), h = o.lanes.find((pe) => pe.id === w.laneId), y = o.cards.findIndex((pe) => pe.id === s), b = o.cards.slice(y + 1).find((pe) => pe.laneId === w.laneId)?.id, { id: x, note: $ } = br(s, a), N = w.asNote, q = Io(o, s), { leave: Q } = rl(o, s, x), R = ni(o, s, x);
    e.beginHostStep?.(), o = R;
    const H = o;
    x !== s ? Re.set(x, s) : Re.delete(x);
    const j = bn(() => e.addNode($));
    j && (j.announcedByCreator = !0), e.endHostStep?.(), B(o);
    const ae = Promise.resolve(j?.ready).then(() => I || !j || e.nodes.one(x) !== j ? [] : bn(() => kr(Q))).catch(() => []);
    j?.ready?.then?.(() => {
      if (I || e.nodes.one(x) !== j) return;
      const pe = () => e.selectNodes?.([j]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(pe) : pe();
    }), p || e.announce?.(`${V(w)} is now a note on the canvas.${f} ${h.label}: ${Ze(o, h.id)}.${fs(N?.shape)}`);
    const Ae = () => {
      e.nodes.one(x) === j && (e.beginHostStep?.(), bn(() => e.removeNode(x)), e.endHostStep?.());
    }, Xn = U(t.onChange, o, { cardId: s, cardToNote: { noteId: x } });
    return e.holdTrade?.(x, Xn), vr(Xn, () => {
      ae.then((pe) => {
        j && e.nodes.one(x) === j && e.sendHeld?.([{ type: "onNodeAdded", data: { id: x, nodeOptions: go(j.options) } }, ...pe]);
      });
    }, () => {
      if (!I) {
        if (Ae(), o === H && !o.cards.some((pe) => pe.id === s)) {
          const pe = {
            id: s,
            label: w.label,
            ...w.look ? { look: w.look } : {},
            ...w.asNote ? { asNote: w.asNote } : {},
            ...q.length ? { lines: q } : {}
          }, et = rt(o, w.laneId, pe, b);
          et && (o = et, B(o));
        }
        e.announce?.(`${V(w)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      I || (Ae(), e.keepTrade?.(x), e.announce?.(`Someone else took ${V(w)} off the lanes first.`));
    }), { added: j, answer: Xn };
  }
  function gs(s, a, f) {
    const p = f.map((x) => x.id), w = p.indexOf(a), h = s.cards.find((x) => x.id === a);
    if (w < 0 || !h) return s;
    const y = s.cards.filter((x) => x !== h), b = y.findIndex((x) => p.indexOf(x.id) > w);
    return y.splice(b < 0 ? y.length : b, 0, h), X({ ...s, cards: y });
  }
  function ys(s) {
    Le = Le.then(() => {
      const a = C.get(s);
      if (I || !a) return;
      const f = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
    });
  }
  function ks(s, a) {
    Le = Le.then(() => {
      const f = C.get(s);
      I || v || !f?.editor?.startInline || f.editor.startInline({ text: a, caret: "all" });
    });
  }
  function bn(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function vr(s, a, f, p) {
    if (!s || typeof s.then != "function") return a();
    const w = s.then((h) => {
      h === !0 ? a() : h === !1 ? f() : h === "taken" && p();
    }, () => f());
    e.holdUntil?.(w);
  }
  function Zn(s, a, f, p) {
    if (!t.confirmOverride || v || L || We()) return;
    const w = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, h = (R, H) => {
      if (!p) {
        const ae = dt(R, s, a, H);
        return ae && { next: ae };
      }
      const j = Ee(R, [{ ...p.edit, override: !0 }], { actor: { by: H.by, via: "chat" }, now: H.at });
      return "refused" in j ? null : { next: j.workshop, said: j.report.edits.map((ae) => ae.said).join(" ") };
    }, y = h(o, w);
    if (!y) return;
    const b = o.cards.find((R) => R.id === s), x = o.lanes.find((R) => R.id === a);
    if (!b) return;
    const $ = y.next.cards.find((R) => R.id === s)?.override?.sentence ?? f, N = p?.to ?? (p && i?.overrideWords?.(o, p.edit));
    let q;
    const Q = { cardId: s, laneId: a, card: b.label, lane: x?.label ?? "", reason: $, ...N && { to: N } };
    try {
      q = t.confirmOverride(Q);
    } catch (R) {
      console.error("WORKSHOP: confirmOverride threw", R);
      return;
    }
    Promise.resolve(q).then((R) => {
      if (R !== !0 || I || v || L || We()) return;
      const H = o.cards.find((Ae) => Ae.id === s), j = H && h(o, { by: U(t.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!H || !j) {
        e.announce?.(`${H ? V(H) : "That card"} can't be moved ${N ?? "to " + (x?.label ?? "there")} now.`);
        return;
      }
      o = j.next, B(o), e.announce?.(j.said ?? `${V(H)} moved to ${x?.label ?? ""} anyway. ${$}`);
      const ae = o.cards.find((Ae) => Ae.id === s)?.laneId ?? a;
      U(t.onChange, o, { cardId: s, laneId: ae, override: !0, reason: $, ...p && { edits: [{ ...p.edit, override: !0 }] } });
    }, () => {
    });
  }
  function bs(s, a, f) {
    le(!1), ee = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => le(), 1500) }, B(o, { skip: a.cardId });
    const p = o.lanes.find((w) => w.id === a.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${f ?? "to " + (p?.label ?? "that lane")}. ${a.reason}`), U(t.onRefuse, a);
  }
  function le(s = !0) {
    ee && (clearTimeout(ee.timer), ee = null, s && !I && qe());
  }
  function qe() {
    B(W && W.outcome.kind === "candidate" ? W.outcome.next : z?.next ?? L ?? o, { skip: W?.cardId });
  }
  function xr(s) {
    const a = Lr(s, Ir()), f = new Map(a.map((h) => [h.options.id, h.options])), p = (h, y, b, x = !1) => {
      const $ = f.get(oe.column(h));
      $ && ($.borderColor = y, $.borderWidth = b, delete $.borderStyle);
      const N = x && f.get(oe.lane(h));
      N && (N.borderColor = y, N.borderWidth = b);
    }, w = W?.cardId ?? z?.cardId;
    if (ve = /* @__PURE__ */ new Map(), w) {
      const h = o.cards.find((x) => x.id === w)?.laneId, y = Vr(o, w);
      if (!i || i.laneCues)
        for (const x of y) x.id !== h && (p(x.id, Jr, 2), ve.set(x.id, "open"));
      if (i?.laneCues) {
        for (const x of o.lanes) if (!y.includes(x)) {
          const $ = f.get(oe.column(x.id));
          $ && ($.backgroundColor = "#e9e8e2"), ve.set(x.id, "closed");
        }
      }
      const b = W ? W.outcome : z?.laneId ? { kind: "candidate", laneId: z.laneId } : null;
      b?.kind === "candidate" && (p(b.laneId, Kr, 3, !0), ve.set(b.laneId, "over")), b?.kind === "refused" && (p(b.laneId, ko, 3), ve.set(b.laneId, "refused"));
    }
    if (te && !w) {
      for (const h of te.open) h !== te.laneId && (p(h, Jr, 2), ve.set(h, "open"));
      te.laneId && !te.refusal && (p(te.laneId, Kr, 3, !0), ve.set(te.laneId, "over")), te.laneId && te.refusal && (p(te.laneId, ko, 3), ve.set(te.laneId, "refused"));
    }
    if (z?.laneId === null && z.spot) {
      const h = f.get(oe.card(z.cardId));
      h && (h.xPos = z.spot.x, h.yPos = z.spot.y);
    }
    if (ee) {
      ve.set(ee.laneId, "refused"), p(ee.laneId, ko, 3, !0);
      const h = f.get(oe.caption(ee.laneId));
      if (h && (h.text = ee.reason, h.foregroundColor = "#b42318", !i)) {
        const y = f.get(oe.column(ee.laneId));
        y && (h.xPos = y.xPos + 6, h.width = y.width - 12, h.height = 30, h.vectorPath = cn(h.width, 30, 0), h.backgroundColor = "transparent");
      }
    }
    if (xe = /* @__PURE__ */ new Set(), L && s === L) {
      const h = (b, x) => JSON.stringify(b) === JSON.stringify(x), y = (b) => {
        const x = f.get(b);
        x && (x.borderStyle = "dashed", x.borderColor = Ea, x.borderWidth = 2, xe.add(he(b)));
      };
      for (const b of s.cards) h(b, o.cards.find((x) => x.id === b.id)) || y(oe.card(b.id));
      for (const b of s.lanes) h(b, o.lanes.find((x) => x.id === b.id)) || y(oe.lane(b.id));
    }
    for (const h of a) {
      h.options.id = he(h.options.id);
      for (const y of h.relationships.associations)
        y.parentId = he(y.parentId), y.childId = he(y.childId);
    }
    return a;
  }
  function Ir() {
    return W || z ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function B(s, a = {}) {
    if (I) return;
    we = a.layout ?? se, Ue = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const f = xr(s), p = [];
    for (const { options: h } of f) {
      const y = h.id;
      if (C.has(y)) continue;
      const b = qn.get(y);
      qn.delete(y);
      const x = b && a.animate !== !1 && !Ct() ? { ...h, xPos: b.x, yPos: b.y } : h, $ = e.nodes.add(fa(x));
      C.set(y, $), E.set(y, { ...x }), $.ready && p.push($.ready.then(() => {
        if (C.get(y) !== $) return;
        $.applyGovernance?.(), sr(y) && $.toBack?.(!1), be(y)?.kind === "handle" && $.svgGroup?.front?.();
        const N = Tr(Ue?.model ?? s, y);
        N && $.svgGroup?.node?.setAttribute("aria-label", N);
      }).catch(() => {
      }));
    }
    const w = Ue;
    Le = Promise.all([Le, ...p]).then(() => {
      I || Ue !== w || vs(xr(w.model), w);
    }).catch((h) => console.warn("WORKSHOP: could not draw the workshop", h));
  }
  function vs(s, a) {
    const f = new Set(s.map((w) => w.options.id)), p = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [h, y] of [...C]) {
        if (f.has(h)) continue;
        for (const [x, $] of [...T])
          $.parentId !== h && $.childId !== h || ($.parent.relationships?.removeAssociation(x), T.delete(x));
        e.deselectNode?.(y), y.editor?.cancelInline?.(), C.delete(h), E.delete(h);
        const b = G.get(h);
        b && (G.delete(h), P.delete(b)), e.nodes.remove(h);
      }
      for (const { options: h } of s) {
        const y = h.id, b = C.get(y);
        if (!b?.svgGroup) continue;
        const x = E.get(y) ?? {}, $ = b.editor?.isInlineEditing?.();
        (h.fontSize !== x.fontSize || h.foregroundColor !== x.foregroundColor || h.fontWeight !== x.fontWeight) && (b.options.fontSize = h.fontSize, b.options.fontColor = h.foregroundColor, b.options.fontWeight = h.fontWeight, b.applyTextStyle?.()), (h.width !== x.width || h.height !== x.height) && (h.vectorPath ? (b.options.width = h.width, b.options.height = h.height, b.setShape?.(b.options.shape, h.vectorPath), sr(y) && b.toBack?.(!1)) : b.setSize?.(h.width, h.height)), h.text !== x.text && !$ && b.setText?.(h.text), h.backgroundColor !== x.backgroundColor && b.setColors?.(h.backgroundColor), (h.borderColor !== x.borderColor || h.borderWidth !== x.borderWidth || h.borderStyle !== x.borderStyle) && (b.options.borderColor = h.borderColor, b.options.borderWidth = h.borderWidth, b.options.borderStyle = h.borderStyle, b.applyBorder?.());
        const N = h.xPos !== x.xPos || h.yPos !== x.yPos || Math.abs((b.options.x ?? 0) - h.xPos) > 0.5 || Math.abs((b.options.y ?? 0) - h.yPos) > 0.5;
        if (y !== (a.skip && he(oe.card(a.skip))) && y !== (a.grip && he(a.grip)) && N) {
          const R = a.animate && !Ct() ? 180 : 0, H = p.includes(b) ? () => {
            !I && C.get(y) === b && (e.getSelectedNodes?.() ?? []).includes(b) && e.updateSelectionResizeRotate?.();
          } : void 0;
          H && R && p.length === 1 && b.resizeRotate?.disable?.(), b.position(h.xPos, h.yPos, H, void 0, R);
        }
        const q = Tr(a.model, y);
        q && b.svgGroup.node.getAttribute("aria-label") !== q && b.svgGroup.node.setAttribute("aria-label", q), xe.has(y) ? b.svgGroup.node.setAttribute("data-workshop-proposed", "") : b.svgGroup.node.removeAttribute("data-workshop-proposed"), b.svgGroup.node.toggleAttribute?.("data-workshop-focused", Ie), b.svgGroup.node.toggleAttribute?.("data-workshop-draft", M);
        const Q = be(y);
        if (Q?.kind === "column") {
          const R = ve.get(Q.key);
          R ? b.svgGroup.node.setAttribute("data-workshop-drop", R) : b.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        Q?.kind === "handle" && b.svgGroup.front?.(), E.set(y, { ...h });
      }
      const w = /* @__PURE__ */ new Map();
      for (const h of s) for (const y of h.relationships.associations) w.set(y.id, y);
      for (const [h, y] of [...T])
        w.has(h) && C.get(y.parentId) === y.parent && C.get(y.childId) === y.child || (y.parent.relationships?.removeAssociation(h), T.delete(h));
      for (const [h, y] of w) {
        if (T.has(h)) continue;
        const b = C.get(y.parentId), x = C.get(y.childId);
        !b?.relationships || !x?.svgGroup || (b.relationships.addAssociation(x, tt(y)), T.set(h, { parentId: y.parentId, childId: y.childId, parent: b, child: x }));
      }
      hs(a.model);
    }), xn(a.model), oo = a.model, io(), e.notifyNodeChanged?.();
  }
  let oo = null;
  function Vn() {
    return !!we.narrow || we.lanesPerRow === 1;
  }
  function ro() {
    let s;
    try {
      s = pl(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: we, focused: Ie, draft: M, scale: k, tagScale: g, narrow: Vn(), room: s };
  }
  function Ar() {
    if (J) return [1, 1];
    const s = co(), a = Eo(s);
    return [a, Math.round(Mt(s, Vn() && !M, a) * 20) / 20];
  }
  function io() {
    if (!d || I) return;
    [k, g] = Ar();
    const s = oo ?? o, a = i ? i.places(s, we) : Be(s, { layout: we }), f = i || s.lanes[0]?.station ? void 0 : a.places;
    let p = null;
    for (const y of C.values()) {
      const b = y.svgGroup?.node;
      b?.parentNode && (!p || b.compareDocumentPosition(p) & 4) && (p = b);
    }
    d.draw({
      board: s,
      scope: r,
      origin: Y,
      size: { width: a.width, height: a.height },
      ...ro(),
      places: f,
      under: p,
      ...t.onFocusDone && { onDone: () => U(t.onFocusDone) }
    });
    const w = i ? la(a.parts, a.width, a.height).places : void 0;
    Qt = { places: f?.map((y) => ({ ...y, ...es(s, y, zn) })) ?? w, width: a.width, height: a.height }, vn();
  }
  function xs() {
    return (I ? [] : e.getSelectedNodes?.() ?? []).some((a) => C.get(a.id) === a);
  }
  function vn() {
    const s = Ti, a = oo ?? o;
    if (!!!(s && Qt && !I && !v && !M && !J && !L && ht !== "off" && (ht === "always" || Ie || xs()))) {
      on?.remove(), on = null;
      return;
    }
    let p;
    try {
      p = s.controls(a, Qt, { scale: Math.min(2, k), finger: Vn() });
    } catch {
      p = [];
    }
    on ? on.update(p, Y) : on = s.draw(e, r ?? "main", p, {
      origin: Y,
      announce: (w) => e.announce?.(w),
      onRuleEdit: (w, h) => {
        if (I || v || !t.onRuleEdit) return !1;
        const y = U(t.onRuleEdit, w, h);
        return y instanceof Promise ? y.then(Boolean, () => !1) : !!y;
      }
    });
  }
  function Is() {
    const s = e.canvas?.node, a = Ar;
    if ([k, g] = a(), J || !d || !s || typeof MutationObserver > "u") return;
    let f = null;
    const p = new MutationObserver(() => {
      f && clearTimeout(f), f = setTimeout(() => {
        f = null;
        const [w, h] = a();
        I || w === k && h === g || (k = w, g = h, io());
      }, 120);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), S = () => {
      p.disconnect(), f && clearTimeout(f);
    };
  }
  let Te = null;
  function Sr(s) {
    const a = be(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, Oe(s)) ?? null : null;
  }
  function Cr() {
    if (m) return i?.cardOfPart?.(o, m.name) ?? null;
    if (W) return W.cardId;
    if (gt) return gt;
    const s = I ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && C.get(s[0].id) === s[0] ? Sr(s[0].id) : null;
  }
  let so = null;
  function Or() {
    I || !u || !Te || Cr() !== so && xn(Te);
  }
  function xn(s) {
    if (u) {
      Te = s, so = Cr();
      const a = o.lanes.map((w) => C.get(he(oe.column(w.id)))?.svgGroup?.node).reduce((w, h) => h && (!w || w.compareDocumentPosition(h) & 4) ? h : w, null), f = e.canvas?.viewbox?.(), p = f && [f.x, f.y, f.width, f.height].every(Number.isFinite) ? { x: f.x - Y.x, y: f.y - Y.y, width: f.width, height: f.height } : null;
      u.draw(o, s === o ? null : s, {
        origin: Y,
        layout: we,
        above: a,
        view: p,
        announce: (w) => e.announce?.(w),
        focus: so,
        boardFocused: Ie,
        picked: A,
        onPick: Os,
        gripSize: Dn,
        clamp: m?.last?.clampedReason ? { name: m.name, text: m.last.clampedReason } : W?.outcome.kind === "candidate" && W.outcome.said ? { name: "card-" + W.cardId, text: W.outcome.said } : !m && re ? { name: re.name, text: re.reason } : null,
        refused: !!m?.last?.refusal || !m && !!re,
        onUnlink: (w, h) => {
          if (v || L || W || m || We()) return;
          const y = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: h }, to: { id: w } } : { kind: "unlink_tasks", card: { id: w }, waitsOn: { id: h } }, b = Ee(o, [y]);
          "refused" in b ? e.announce?.(b.refused.reason) : vt(b.workshop, o.lanes[0]?.station ? { laneId: h } : { cardId: w });
        }
      });
    }
  }
  function Qe(s) {
    return { x: s.x - Y.x, y: s.y - Y.y };
  }
  function ao(s, a) {
    const f = i?.noteDay?.(o, Qe(a), we);
    return typeof f == "number" && Number.isFinite(f) && (s.day = f), s;
  }
  function lo(s, a) {
    const f = i?.noteCell?.(o, Qe(a), we);
    return f ? s.cell = f : delete s.cell, s;
  }
  function je(s) {
    return i ? i.places(s, we) : { ...Be(s, { layout: se }), parts: [] };
  }
  function As(s, a) {
    const f = i.places(s, we).parts.find((p) => p.name === a);
    return f ? { x: f.x, y: f.y, width: f.width, height: f.height } : void 0;
  }
  function co() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function Ss() {
    pt?.(), pt = null, Dn = yo(co());
    const s = e.canvas?.node;
    if (!bt() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const f = () => {
      if (a = null, I || !bt()) return;
      if (m || W) {
        a = setTimeout(f, 250);
        return;
      }
      const w = yo(co());
      Math.abs(w - Dn) < 2 || (Dn = w, B(L ?? o));
    }, p = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(f, 200);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), pt = () => {
      p.disconnect(), a && clearTimeout(a);
    };
  }
  function bt() {
    return !i && !!o.lanes[0]?.station && Ie && !v && !L && !We();
  }
  function Cs(s) {
    const a = Si(s);
    if (!a || !bt()) return null;
    const f = o;
    return (p) => {
      const w = Ca(f, p), h = La(f, a, a.kind === "link" && w === a.from ? null : w);
      return h.next ? { next: h.next } : { next: f, clampedReason: h.refusal, refusal: h.refusal };
    };
  }
  function Os(s) {
    if (I || Ie) return;
    const a = e.getSelectedNodes?.() ?? [];
    O = new Set(a.map((h) => h.id)), A = s, a.length && e.clearSelection?.(), Te && xn(Te), yn();
    const [f, p] = s.split(">"), w = (h) => o.lanes.find((y) => y.id === h)?.label ?? h;
    e.announce?.(`Path from ${w(f)} to ${w(p)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function Lr(s, a) {
    if (!i) {
      const f = hl(s, { native: !0, origin: Y, rows: a, layout: se, style: zn }).nodes;
      return bt() ? [...f, ...Li(o, Y, Dn)] : f;
    }
    return i.notes(s, we, Y, zn);
  }
  function vt(s, a, f) {
    const p = i ? i.editsBetween(o, s) : Ta(o, s);
    if (!p.length) return !1;
    const w = Ee(o, p);
    return "refused" in w ? (e.announce?.(w.refused.reason), U(t.onRefuse, { ...a, laneId: w.refused.laneId, reason: w.refused.reason }), !1) : (o = w.workshop, B(o, { skip: f }), e.announce?.(w.report.edits.map((h) => h.said).join(" ")), U(t.onChange, o, { ...a, edits: p }), !0);
  }
  function Tr(s, a) {
    const f = be(a);
    if (f?.kind === "lane" || f?.kind === "caption") {
      if (f.kind === "caption" && s.lanes.some((w) => w.station)) return null;
      const p = s.lanes.find((w) => w.id === f.key);
      return p ? `${p.label}, ${Ze(s, p.id)}` : null;
    }
    if (f?.kind === "card") {
      const p = s.cards.find((h) => h.id === f.key), w = p && s.lanes.find((h) => h.id === p.laneId);
      return p && w ? `${p.label || "Empty card"}, in ${w.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return f?.kind === "handle" ? i ? i.label?.(s, Oe(a)) ?? null : Oa(s, Oe(a)) : null;
  }
  function uo(s, a) {
    const f = Lr(s).find((p) => p.options.id === a)?.options;
    return f ? { x: f.xPos, y: f.yPos } : null;
  }
  function an() {
    (W || m) && e.cancelGovernedDrag?.("host"), W = null, m = null, z && (z = null, U(t.onPreview, null)), le(!1);
  }
  return {
    toCanvas(s) {
      if (I || v || We()) return "This workshop is view-only here.";
      if (!o.cards.some((h) => h.id === s)) return "That card is no longer on the board.";
      const a = Pt(o, s);
      if (a) return a;
      z && Je(), L && (an(), L = null, B(o), e.refreshGovernance?.());
      const { width: f } = je(o), p = C.get(he(oe.card(s)))?.options, w = o.cards.find((h) => h.id === s);
      return kt(s, Bn({
        x: Y.x + f + 32,
        y: p?.y ?? Y.y,
        width: w?.asNote?.width ?? p?.width ?? 228,
        height: w?.asNote?.height ?? p?.height ?? 76
      })), null;
    },
    get value() {
      return o;
    },
    get origin() {
      return { ...Y };
    },
    get layout() {
      return { ...se };
    },
    get bounds() {
      const { width: s, height: a } = je(o);
      return { x: Y.x, y: Y.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = je(o);
      if (!d) return { x: Y.x, y: Y.y, width: s, height: a };
      const f = Mo(o, { width: s, height: a }, { ...ro(), scale: 1, tagScale: Mt(1, Vn() && !M) });
      return { x: Y.x + f.x, y: Y.y + f.y, width: f.width, height: f.height };
    },
    frameAt(s) {
      const { width: a, height: f } = je(o);
      if (!d) return { x: Y.x, y: Y.y, width: a, height: f };
      const p = J ? 1 : Eo(s), w = Mo(o, { width: a, height: f }, { ...ro(), scale: p, tagScale: J ? 1 : Math.round(Mt(s, Vn() && !M, p) * 20) / 20 });
      return { x: Y.x + w.x, y: Y.y + w.y, width: w.width, height: w.height };
    },
    get focused() {
      return Ie;
    },
    setFocused(s) {
      if (I) return;
      const a = Ie;
      Ie = !!s;
      for (const f of C.values()) f.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", Ie);
      a !== Ie && (A && (A = null, queueMicrotask(yn)), !i && o.lanes[0]?.station ? (an(), Ss(), B(L ?? o)) : Te && xn(Te), io());
    },
    setControls(s) {
      I || (ht = s === "always" || s === "selected" ? s : "off", vn());
    },
    setLayout(s) {
      if (I) throw new Error("This workshop has been detached.");
      const a = Yr(s);
      i ? i.places(o, a) : Be(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(se) && (an(), se = a, B(L ?? o));
    },
    whenDrawn: () => Le,
    update(s) {
      if (I) throw new Error("This workshop has been detached.");
      const a = X(s);
      an(), o = a;
      const f = v;
      v = c || l(o), B(L ?? o), v !== f && e.refreshGovernance?.();
    },
    preview(s) {
      if (I) throw new Error("This workshop has been detached.");
      const a = s ? X(s) : null;
      an(), L = a, vn(), B(L ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const f = o.lanes.find((p) => p.id === s);
      I || !f || (le(!1), ee = { laneId: s, reason: a, timer: setTimeout(() => le(), 1500) }, qe(), e.announce?.(`${f.label}: ${a}`));
    },
    setReadOnly(s) {
      c = !!s;
      const a = c || l(o);
      I || v === a || (an(), v = a, vn(), B(L ?? o), e.refreshGovernance?.());
    },
    destroy() {
      I || (an(), I = !0, ot.get(e)?.delete(Zt), pt?.(), S?.(), d?.destroy(), _o.delete(ir), on?.remove(), on = null, re && clearTimeout(re.timer), e.element?.removeEventListener?.("pointerdown", lr, !0), rn && clearTimeout(rn), e.element?.ownerDocument?.removeEventListener?.("pointerup", dr, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", cr, !0), ss?.(), u && e.element?.removeEventListener?.("pointerover", ar), e.withPolicyAuthority(() => {
        for (const [s, a] of ke) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
        for (const [s, a] of T) a.parent.relationships?.removeAssociation(s);
        for (const [s, a] of C)
          e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
      }), T.clear(), ke.clear(), C.clear(), E.clear(), P.clear(), G.clear(), is(), u?.destroy(), mt = !1, yn(), e.notifyNodeChanged?.());
    }
  };
}
function U(e, ...n) {
  try {
    return e?.(...n);
  } catch (t) {
    console.error("WORKSHOP: a host callback threw", t);
    return;
  }
}
function vo(e, n, t) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && n?.();
  }, () => {
  });
}
function Qr(e) {
  const n = "card" in e ? e.card : null;
  return n && typeof n == "object" && typeof n.id == "string" ? n.id : null;
}
function _a(e, n) {
  return e.kind === "candidate" && n.kind === "candidate" ? e.said === n.said && (e.next === n.next || JSON.stringify(e.next) === JSON.stringify(n.next)) : e.kind === n.kind && e.laneId === n.laneId && e.reason === n.reason;
}
function Yr(e) {
  const n = {};
  return e?.lanesPerRow !== void 0 && (n.lanesPerRow = e.lanesPerRow), e?.narrow && (n.narrow = !0), e?.width !== void 0 && (n.width = e.width), n;
}
function Ra(e) {
  const n = e.nodes?.allNodes ?? [];
  if (!n.length) return { x: 40, y: 40 };
  let t = -1 / 0, r = 1 / 0;
  for (const o of n)
    t = Math.max(t, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(t + 80), y: Math.round(r) };
}
const Wa = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"];
function ie(e) {
  return Wa.includes(e.kind) ? e.kind : void 0;
}
function ye(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Me(e, n = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > n)
    throw new Error(`Labels must contain 1 to ${n} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function qa(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const n = Ht(e);
  if (n.length > 80) throw new Error("A card holds up to 80 characters.");
  return n;
}
function Ht(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function Tt(e) {
  const n = ie(e);
  return n ? Ce(n).cards[0] : _i;
}
const Gt = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function Ro(e) {
  if (typeof e != "string" || !Gt.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function $i(e) {
  return e.noteId ?? e.id;
}
function Ut(e) {
  const n = Ht(String(e ?? ""));
  if (n.length <= 80) return n;
  const t = n.slice(0, 79), r = t.lastIndexOf(" ");
  return (r > 40 ? t.slice(0, r) : t).trimEnd() + "…";
}
function Ei(e) {
  const n = ye(e);
  let t;
  try {
    t = new URL(Me(n.src, 2048));
  } catch {
    throw new Error("Use a full HTTPS address for the image.");
  }
  if (t.protocol !== "https:" || t.username || t.password || t.href.length > 2048)
    throw new Error("Use an HTTPS image address without sign-in details.");
  return { src: t.href, alt: Me(n.alt, 240) };
}
function $e(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const Mi = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, ja = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function Wo(e) {
  const n = ye(e), t = {}, r = (i) => {
    if (typeof i != "string" || !Mi.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, l, u) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < l || i > u) throw new Error("A card size is out of range.");
    return i;
  };
  if (n.backgroundColor !== void 0 && (t.backgroundColor = r(n.backgroundColor)), n.textColor !== void 0 && (t.textColor = r(n.textColor)), n.borderColor !== void 0 && (t.borderColor = r(n.borderColor)), n.fontFamily !== void 0) {
    if (typeof n.fontFamily != "string" || !ja.test(n.fontFamily)) throw new Error("Use a plain type family for a card.");
    t.fontFamily = n.fontFamily;
  }
  return n.fontSize !== void 0 && (t.fontSize = o(n.fontSize, 6, 200)), n.borderWidth !== void 0 && (t.borderWidth = o(n.borderWidth, 0, 20)), Object.keys(t).length ? t : void 0;
}
function Pi(e) {
  const n = {};
  for (const [t, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        Wo({ [t]: r }) && (n[t] = r);
      } catch {
      }
  return Wo(n);
}
function qo(e) {
  if (typeof e != "string" || !e) return !1;
  if (/^data:image\/(?:png|jpe?g|gif|webp|bmp|svg\+xml);base64,[A-Za-z0-9+/=\s]+$/i.test(e)) return e.length <= 16e6;
  if (e.length > 4096) return !1;
  if (/^\/(?!\/)/.test(e)) return !0;
  try {
    return ["https:", "http:"].includes(new URL(e).protocol);
  } catch {
    return !1;
  }
}
function Zr(e) {
  try {
    return !!zt({ link: e });
  } catch {
    return !1;
  }
}
function zt(e) {
  const n = ye(e), t = {};
  if (n.text !== void 0) {
    if (typeof n.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = n.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    t.text = r;
  }
  if (n.image !== void 0) {
    const r = ye(n.image);
    if (!qo(r.src)) throw new Error("A card keeps a picture by its web address only.");
    t.image = { src: r.src };
    for (const o of ["width", "height"]) {
      const i = r[o];
      if (i !== void 0) {
        if (typeof i != "number" || !Number.isFinite(i) || i < 1 || i > 2e4) throw new Error("A picture size is out of range.");
        t.image[o] = i;
      }
    }
  }
  if (n.link !== void 0) {
    const r = ye(n.link), o = r.data;
    if (!(typeof o == "string" ? o.length <= 2048 : !!o && typeof o == "object" && !Array.isArray(o) && JSON.stringify(o).length <= 2048 && Object.values(o).every((l) => typeof l == "string")) || r.type !== void 0 && (typeof r.type != "string" || !/^[A-Za-z]{1,40}$/.test(r.type)) || r.show !== void 0 && typeof r.show != "boolean") throw new Error("A card keeps a link as a note does.");
    t.link = {
      ...r.type !== void 0 ? { type: r.type } : {},
      data: o,
      ...r.show !== void 0 ? { show: r.show } : {}
    };
  }
  if (n.shape !== void 0) {
    if (typeof n.shape != "string" || !/^[a-z]{1,24}$/i.test(n.shape)) throw new Error("A card keeps a shape by its name only.");
    t.shape = n.shape;
  }
  for (const r of ["width", "height"]) {
    const o = n[r];
    if (o !== void 0) {
      if (typeof o != "number" || !Number.isFinite(o) || o < 10 || o > 4e3) throw new Error("A note size is out of range.");
      t[r] = o;
    }
  }
  return Object.keys(t).length ? t : void 0;
}
const Pn = 96, za = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, Da = ["solid", "dashed", "dotted"], Fa = 1e7;
function Nn(e) {
  const n = ye(e);
  if (typeof n.id != "string" || !za.test(n.id)) throw new Error("A line needs a short id.");
  const t = { id: n.id, parentId: Ro(n.parentId), childId: Ro(n.childId) };
  if (t.parentId === t.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, l) => {
    const u = n[o];
    if (u != null) {
      if (typeof u != "number" || !Number.isFinite(u) || u < i || u > l) throw new Error("A line's look is out of range.");
      t[o] = u;
    }
  };
  if (n.lineColor !== void 0 && n.lineColor !== null) {
    if (typeof n.lineColor != "string" || !Mi.test(n.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    t.lineColor = n.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), n.lineDash !== void 0 && n.lineDash !== null) {
    if (!Da.includes(n.lineDash)) throw new Error("A line is solid, dashed or dotted.");
    t.lineDash = n.lineDash;
  }
  if (n.lineType !== void 0 && n.lineType !== null) {
    if (typeof n.lineType != "string" || !/^[a-z]{1,24}$/i.test(n.lineType)) throw new Error("A line keeps its kind by its name only.");
    t.lineType = n.lineType;
  }
  if (n.lineCurveType !== void 0 && n.lineCurveType !== null) {
    if (n.lineCurveType !== "cubic" && n.lineCurveType !== "quadratic") throw new Error("A line curves cubic or quadratic.");
    t.lineCurveType = n.lineCurveType;
  }
  if (n.lineEffect !== void 0 && n.lineEffect !== null && n.lineEffect !== "") {
    if (typeof n.lineEffect != "string" || !/^[a-z-]{1,24}$/i.test(n.lineEffect)) throw new Error("A line keeps its effect by its name only.");
    t.lineEffect = n.lineEffect;
  }
  for (const o of ["showParentArrow", "showChildArrow"])
    if (!(n[o] === void 0 || n[o] === null)) {
      if (typeof n[o] != "boolean") throw new Error("A line's arrows are on or off.");
      t[o] = n[o];
    }
  if (n.label !== void 0 && n.label !== null && n.label !== "") {
    if (typeof n.label != "string" || n.label.length > 200 || /[<>\u0000-\u001f]/.test(n.label)) throw new Error("A line's label is plain words, up to 200 characters.");
    t.label = n.label;
  }
  if (n.targetPoint !== void 0 && n.targetPoint !== null) {
    const o = ye(n.targetPoint), i = (l) => typeof l == "number" && Number.isFinite(l) && Math.abs(l) <= Fa;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((l) => l !== "x" && l !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    t.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && t.targetPoint) continue;
    const i = n[o];
    if (i == null) continue;
    const l = ye(i), u = (d) => typeof d == "number" && Number.isFinite(d) && d >= 0 && d <= 1;
    if (!u(l.x) || !u(l.y) || Object.keys(l).some((d) => d !== "x" && d !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    t[o] = { x: l.x, y: l.y };
  }
  return t;
}
function Ba(e, n) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const t = e.map(Nn).map((r) => Ni(r, n)).filter((r) => r.targetPoint ? n.has(r.parentId) : n.has(r.parentId) || n.has(r.childId));
  if (Ve(t.map((r) => r.id), "line ID"), t.length > Pn) throw new Error(`A workshop holds up to ${Pn} lines.`);
  return t;
}
function Ni(e, n) {
  if (!e.targetPoint || !n.has(e.childId)) return e;
  const { targetPoint: t, ...r } = e;
  return r;
}
function Ve(e, n) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${n}.`);
}
function Xo({ lanes: e, presentationOrder: n }) {
  if (n === void 0) return e.slice();
  if (!Array.isArray(n) || n.length !== e.length || new Set(n).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(n, (t) => {
    const r = e.find((o) => o.id === t);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function Ha(e) {
  return (e.signals ?? []).map((n) => {
    const t = e.cards.some((r) => r.id === n.cardId && r.laneId === n.laneId);
    return { ...n, present: t, text: t ? n.whenPresent : n.whenAbsent };
  });
}
const En = (e) => "lane-" + e, Ge = (e) => "card-" + e, Dt = (e) => "image-" + e;
function ed(e, n = {}) {
  const t = Ha(e), r = oe.of(n.scope);
  return Xo(e).map((o) => {
    const i = e.cards.filter((d) => d.laneId === o.id), l = t.filter((d) => d.laneId === o.id), u = [r.lane(o.id)];
    return o.station?.image && u.push(r.image(o.id)), { lane: o, cards: i, signals: l, nodeIds: [...u, ...i.map((d) => r.card(d.id))] };
  });
}
const er = 5, _i = 24, jo = 3;
function Ga(e, n, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (l, u) => typeof l == "string" && l.trim().length > 0 && l.length <= u && !/[\u0000-\u001f\u007f<>]/.test(l), i = r.was === void 0 ? void 0 : Ua(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !n.includes(r.from) || r.from === t && !i || Object.keys(r).some((l) => !["by", "at", "sentence", "from", "was"].includes(l)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function Ua(e) {
  const n = () => new Error("A move made anyway says what it changed as it was before.");
  if (!e || typeof e != "object" || Array.isArray(e)) throw n();
  const t = e, r = Object.keys(t);
  if (!r.length || r.some((i) => !["lag", "duration", "parentId"].includes(i))) throw n();
  const o = {};
  for (const i of ["lag", "duration"]) {
    if (t[i] === void 0) continue;
    const l = t[i];
    if (typeof l != "number" || !Number.isInteger(l) || Math.abs(l) > 1e3) throw n();
    o[i] = l;
  }
  if (t.parentId !== void 0) {
    if (t.parentId !== null && (typeof t.parentId != "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(t.parentId))) throw n();
    o.parentId = t.parentId;
  }
  return o;
}
function X(e) {
  const n = ye(e);
  if (n.version !== 1) throw new Error("Unsupported workshop version.");
  if (n.kind !== void 0 && n.kind !== "release-plan" && !ie(n)) throw new Error("Unsupported workshop kind.");
  const t = n.kind === "release-plan", r = ie(n), o = r ? Ce(r) : void 0, i = { id: $e }, l = Me(n.title, 120);
  if (!Array.isArray(n.lanes) || n.lanes.length < 2 || n.lanes.length > er)
    throw new Error("A workshop needs 2 to 5 lanes.");
  const u = o?.cards ?? [_i, "A workshop supports up to 24 cards."];
  if (!Array.isArray(n.cards) || n.cards.length > u[0]) throw new Error(u[1]);
  const d = n.lanes.map((O) => {
    const m = ye(O), L = { id: $e(m.id), label: Me(m.label) };
    if (m.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (m.capacity !== void 0) {
      const M = t ? 576 : 24;
      if (typeof m.capacity != "number" || !Number.isInteger(m.capacity) || m.capacity < 1 || m.capacity > M)
        throw new Error(`Lane capacity must be a whole number from 1 to ${M}.`);
      L.capacity = m.capacity;
    }
    if (o?.readLane?.(m, L, i), m.station !== void 0) {
      const M = ye(m.station), J = (v) => {
        if (typeof v != "number" || !Number.isInteger(v) || v < 0 || v >= jo)
          throw new Error("Use map coordinates from 0 to 2.");
        return v;
      };
      if (!Array.isArray(M.next) || M.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const c = M.next.map($e);
      Ve(c, "onward stop"), L.station = { column: J(M.column), row: J(M.row), next: c, outcome: Me(M.outcome, 160) }, M.image !== void 0 && (L.station.image = Ei(M.image));
    }
    return L;
  }), k = d.map((O) => O.id);
  Ve(k, "lane ID");
  const g = n.weigh === void 0 ? void 0 : Ka(n.weigh, k, !!(t || r || n.experience !== void 0 || d.some((O) => O.station)));
  if (r && d.some((O) => O.station)) throw new Error("A business board has no map stations.");
  if ((t || d.some((O) => O.station)) && !n.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (d.some((O) => O.station) && n.cards.every((O) => O?.free === !0))
    throw new Error("A map needs at least one token.");
  if (d.some((O) => O.station)) {
    if (!d.every((O) => O.station)) throw new Error("Give every station on the map a position.");
    Ve(d.map((O) => O.station.column + "," + O.station.row), "map position");
    for (const O of d)
      if (O.station.next.some((m) => m === O.id || !k.includes(m))) throw new Error("Connect each stop to another station on this map.");
  }
  const S = n.cards.map((O) => {
    const m = ye(O), L = { id: $e(m.id), label: r ? Me(m.label) : qa(m.label), laneId: $e(m.laneId) };
    if (!k.includes(L.laneId)) throw new Error("Card refers to an unknown lane.");
    if (m.override !== void 0) {
      if (t || n.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      L.override = Ga(m.override, k, L.laneId);
    }
    if (m.allowedLaneIds !== void 0) {
      if (!Array.isArray(m.allowedLaneIds) || m.allowedLaneIds.length > d.length) throw new Error("Invalid allowed lanes.");
      if (L.allowedLaneIds = m.allowedLaneIds.map($e), Ve(L.allowedLaneIds, "allowed lane"), !L.allowedLaneIds.includes(L.laneId) && !L.override || !L.allowedLaneIds.every((M) => k.includes(M)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (m.look !== void 0) {
      const M = Wo(m.look);
      M && (L.look = M);
    }
    if (m.asNote !== void 0) {
      const M = zt(m.asNote);
      M && (L.asNote = M);
    }
    if (m.noteId !== void 0 && m.noteId !== L.id && (L.noteId = Ro(m.noteId)), m.free !== void 0) {
      if (m.free !== !0 || !d.some((M) => M.station)) throw new Error("Only a map’s cards can be free of its paths.");
      L.free = !0;
    }
    if (o?.readCard(m, L, i), g && m.points !== void 0 && (L.points = Ja(m.points)), t) {
      if (typeof m.points != "number" || !Number.isInteger(m.points) || m.points < 1 || m.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (L.points = m.points, m.dependsOn !== void 0) {
        if (!Array.isArray(m.dependsOn) || m.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        L.dependsOn = m.dependsOn.map($e), Ve(L.dependsOn, "dependency");
      }
    }
    return L;
  });
  Ve(S.map((O) => O.id), "card ID");
  const A = { version: 1, title: l, lanes: d, cards: S };
  if (g && (A.weigh = g), n.experience !== void 0) {
    const O = ye(n.experience);
    if (O.version !== 1 || O.kind !== "customer-interviews" && O.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    A.experience = { version: 1, kind: O.kind };
  }
  if (n.signals !== void 0) {
    if (!Array.isArray(n.signals) || n.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    A.signals = n.signals.map((O) => {
      const m = ye(O), L = $e(m.cardId), M = $e(m.laneId);
      if (!S.some((J) => J.id === L) || !k.includes(M))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: $e(m.id),
        label: Me(m.label),
        cardId: L,
        laneId: M,
        whenPresent: Me(m.whenPresent, 160),
        whenAbsent: Me(m.whenAbsent, 160)
      };
    }), Ve(A.signals.map((O) => O.id), "placement outcome ID");
  }
  if (n.lines !== void 0 && !r) {
    const O = Ba(n.lines, new Set(S.map((m) => m.id)));
    O.length && (A.lines = O);
  }
  if (n.presentationOrder !== void 0) {
    if (!Array.isArray(n.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    A.presentationOrder = Xo({ lanes: d, presentationOrder: n.presentationOrder }).map((O) => O.id);
  }
  if (n.quiz !== void 0 && n.quiz !== null) {
    if (t || r || n.experience !== void 0 || d.some((O) => O.station)) throw new Error("Only a board of plain columns can be a knowledge check.");
    A.quiz = Xs(n.quiz, k, S.map((O) => O.id));
  }
  if (n.behaviour !== void 0 && (A.behaviour = Se().validate(n.behaviour, { ...A, kind: n.kind })), n.appearance !== void 0) {
    const O = Ts(n.appearance, $s({ lanes: d, kind: n.kind, nest: n.nest }));
    O && (A.appearance = O);
  }
  if (t)
    return A.kind = "release-plan", Ns(A), A;
  if (r && o) {
    A.kind = r, o.readBoard(n, A, i);
    const O = o.validate(A);
    if (O) throw new Error(O);
    return A;
  }
  for (const O of d)
    if (tn({ cards: S.filter((m) => !m.override) }, O.id) > (O.capacity ?? 1 / 0))
      throw new Error(`Lane "${O.label}" exceeds its capacity.`);
  return A;
}
function tn(e, n) {
  return e.cards.filter((t) => t.laneId === n && !t.free).length;
}
function Ka(e, n, t) {
  if (t) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = ye(e), o = (l) => {
    const u = $e(l);
    if (!n.includes(u)) throw new Error("A board weighs two of its own columns.");
    return u;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function Ja(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > at) throw new Error("A card weighs from 1 to " + at + ".");
  return e;
}
const Ri = 65536;
function nd(e) {
  const n = JSON.stringify(X(e)), t = "#" + new URLSearchParams({ model: n }).toString();
  if (t.length > Ri) throw new Error("This workshop is too large to open from a link.");
  return t;
}
function td(e) {
  if (e.length > Ri) throw new Error("This workshop is too large to open from a link.");
  const n = new URLSearchParams(e.slice(1)), t = n.get("model");
  if (!e.startsWith("#") || !t || Array.from(n.keys()).length !== 1)
    throw new Error("This link needs one workshop model.");
  let r;
  try {
    r = JSON.parse(t);
  } catch {
    throw new Error("This link contains unreadable workshop data.");
  }
  return X(r);
}
function nr(e, n, t) {
  const r = ie(e);
  return r ? Ce(r).planMove(e, n, t) : void 0;
}
function Ft(e, n) {
  if (ie(e)) return e.lanes.filter((r) => nr(e, n.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => ct(e, n, r.id) !== null);
  const t = e.lanes.find((r) => r.id === n.laneId)?.station;
  return t && n.free ? e.lanes : e.lanes.filter((r) => r.id === n.laneId || (!t || t.next.includes(r.id)) && (!n.allowedLaneIds || n.allowedLaneIds.includes(r.id)) && tn(e, r.id) < (r.capacity ?? 1 / 0));
}
function zo(e, n, t) {
  const r = e.cards.find((i) => i.id === n), o = nr(e, n, t);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const i = ct(e, r, t);
    if (!i) throw new Error("Move is unavailable.");
    return i;
  }
  if (!r || !Ft(e, r).some((i) => i.id === t)) throw new Error("Move is unavailable.");
  return r.laneId === t ? e : { ...e, cards: e.cards.map((i) => i === r ? Kt({ ...r, laneId: t }) : i) };
}
function Qa(e, n, t) {
  if (!n.cards.find((u) => u.id === t)?.override) return n;
  const o = { ...n, cards: n.cards.map((u) => u.id === t ? Kt(u) : u) };
  let i = !1;
  try {
    X(o);
  } catch {
    i = !0;
  }
  const l = ie(e);
  return !i && l && (i = Ce(l).pastRule?.(o, t) ?? !1), !i && e.behaviour && (i = "refused" in Se().check(e, o)), i ? n : o;
}
function Kt(e) {
  if (!e.override) return e;
  const { override: n, ...t } = e;
  return t;
}
function fn(e, n, t) {
  const r = tr(e, n, t);
  if (!r || r === e) return r;
  const o = Qa(e, r, n);
  return e.behaviour && "refused" in Se().check(e, o) ? null : o;
}
function Ya(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function od(e, n) {
  return e.cards.some((t) => t.override) || n.cards.some((t) => t.override);
}
function Za(e, n) {
  if (!n.override) return !1;
  const t = e.cards.find((r) => r.id === n.id)?.override;
  return !t || JSON.stringify(t) !== JSON.stringify(n.override);
}
function rd(e, n) {
  const t = e.cards.find((o) => o.id === n.id)?.override;
  if (!t || n.override) return !1;
  const r = t.was ?? {};
  return n.laneId === t.from && (r.lag === void 0 || (n.lag ?? 0) === r.lag) && (r.duration === void 0 || n.duration === r.duration) && (r.parentId === void 0 || (n.parentId ?? null) === r.parentId);
}
function id(e, n) {
  return e.cards.some((t) => t.laneId === n && t.override !== void 0);
}
function sd(e, n, t) {
  const r = e.cards.find((o) => o.id === n);
  return !r || !e.lanes.some((o) => o.id === t) ? "That card or lane is no longer on the board." : r.laneId === t || fn(e, n, t) || dt(e, n, t, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : He(e, n, t) ?? "That move is not available.";
}
function Wi(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Va(e, n, t, r) {
  return { ...Wi(t), sentence: (n || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function dt(e, n, t, r) {
  const o = e.cards.find((k) => k.id === n);
  if (!o || o.laneId === t || !e.lanes.some((k) => k.id === t) || !Ya(e) || fn(e, n, t)) return null;
  const i = He(e, n, t) ?? "That move is not available.", l = tr(e, n, t), u = l && l !== e ? l : ie(e) ? { ...e, cards: [...e.cards.filter((k) => k.id !== n), o] } : e, d = Va(o, i, r);
  try {
    return X({ ...u, cards: u.cards.map((k) => k.id === n ? { ...Kt(k), laneId: t, override: d } : k) });
  } catch {
    return null;
  }
}
function ad(e, n, t) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!n.cards.some((i) => i.override || r.get(i.id)?.override)) return n;
  const o = n.cards.map((i) => {
    const l = r.get(i.id), u = Kt(i);
    if (!l) return u;
    const d = l.laneId !== i.laneId, k = (l.lag ?? 0) !== (i.lag ?? 0) || l.duration !== i.duration || (l.parentId ?? null) !== (i.parentId ?? null);
    if (!d && !k) return l.override ? { ...u, override: l.override } : u;
    if (!i.override) return u;
    if (d && !k) {
      const m = dt(e, i.id, i.laneId, t)?.cards.find((L) => L.id === i.id)?.override;
      return m ? { ...u, override: m } : u;
    }
    const g = e.kind === "launch-plan" || e.kind === "hiring-plan", S = ie(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : g ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...d ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!S.length) return u;
    const A = Ee(e, S, { actor: { by: Wi(t).by, via: "chat" }, now: t.at }), O = "refused" in A ? void 0 : A.workshop.cards.find((m) => m.id === i.id);
    return O?.override && O.laneId === i.laneId && (O.lag ?? 0) === (i.lag ?? 0) && O.duration === i.duration && (O.parentId ?? null) === (i.parentId ?? null) ? { ...u, override: O.override } : u;
  });
  return { ...n, cards: o };
}
const Xa = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Do(e) {
  if (!e.override) return null;
  const n = new Date(e.override.at), t = Number.isNaN(n.getTime()) ? "" : " · " + Xa[n.getMonth()] + " " + n.getDate();
  return "Moved anyway by " + e.override.by + t;
}
function tr(e, n, t) {
  const r = e.cards.find((l) => l.id === n);
  if (!r || !e.lanes.some((l) => l.id === t)) return null;
  if (r.laneId === t) return e;
  if (e.kind === "release-plan") return ct(e, r, t);
  const o = nr(e, n, t);
  if (o !== void 0) return o;
  const i = wl(e, n, t);
  return i || (t === "prototype" && wn(e) === "customer-interviews" ? null : Ft(e, r).some((l) => l.id === t) ? zo(e, n, t) : null);
}
function Vr(e, n) {
  return e.lanes.filter((t) => fn(e, n, t.id) !== null);
}
function He(e, n, t) {
  const r = tr(e, n, t);
  if (r !== null) {
    const S = r === e || !e.behaviour ? null : Se().check(e, r);
    return S && "refused" in S ? S.refused.sentence : null;
  }
  const o = e.cards.find((S) => S.id === n), i = e.lanes.find((S) => S.id === t);
  if (!o || !i) return "That move is not available.";
  const l = ie(e), u = l && Ce(l).refusal;
  if (u) return u(e, n, t);
  const d = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(t)) return d;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return d;
    const S = hn(e, t), A = { ...e, lanes: e.lanes.map((m) => m === i ? { id: i.id, label: i.label } : m) }, O = ct(A, o, t);
    return O ? `Needs ${hn(O, t) - S} points. It already holds ${S} of ${i.capacity} points.` : d;
  }
  const k = e.lanes.find((S) => S.id === o.laneId);
  if (k?.station && !o.free && !k.station.next.includes(t)) return `${i.label} can't be reached from ${k.label}.`;
  const g = tn(e, t);
  if (i.capacity !== void 0 && g >= i.capacity && !(k?.station && o.free)) {
    const S = k?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${g} of ${i.capacity} ${S}.`;
  }
  return d;
}
function xo(e) {
  return !0;
}
function el(e) {
  return !e.kind && !e.lanes.some((n) => n.station) && !wn(e);
}
function nl(e) {
  const n = wn(e);
  return n ? "This workshop keeps the cards it came with: " + (n === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function tl(e) {
  const n = Ht(e), t = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(n), r = t ? Number(t[2]) : 1;
  return { label: (t ? t[1] : n).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const ol = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function _n(e, n) {
  const t = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof n == "string" && ol.test(n) && !t.has(n) ? n : ut(e, "card");
}
function dn(e, n, t) {
  const r = e.lanes.find((u) => u.id === n);
  if (!r) return "That lane is no longer on the board.";
  const o = nl(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= Tt(e) ? `This board is at its size limit of ${Tt(e)} cards. Remove a card to make room.` : (Array.isArray(t?.lines) ? t.lines.length : t?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Fi(e, n, t) ? null : He(Di(e, n, t), _n(e, t.id), n);
  if (ie(e)) {
    if (Array.isArray(t.lines) ? t.lines.length : t.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const u = Bi(e, n, t);
    return typeof u == "string" ? u : Xr(e, u);
  }
  if (e.cards.length >= Tt(e)) return `This board is at its size limit of ${Tt(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((u) => u.station);
  if (i && (Array.isArray(t?.lines) ? t.lines.length : t?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const l = tn(e, n);
  if (r.capacity !== void 0 && !i && l >= r.capacity) return `It already holds ${l} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (t.lines !== void 0) {
    const u = ji(t.lines);
    if (!u) return "A line of this note can't be joined to a card.";
    const d = new Set((e.lines ?? []).map((k) => k.id));
    if ((e.lines?.length ?? 0) + u.filter((k) => !d.has(k.id)).length > Pn)
      return `A workshop holds up to ${Pn} lines.`;
  }
  return Xr(e, { ...e, cards: [...e.cards, { id: _n(e, t.id), label: Ut(or(t) || pn(e)), laneId: n }] });
}
function Xr(e, n) {
  if (!e.behaviour) return null;
  const t = Se().check(e, n);
  return "refused" in t ? t.refused.sentence : null;
}
function qi(e) {
  try {
    return e && typeof e == "object" ? Pi(e) : void 0;
  } catch {
    return;
  }
}
function Fo(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const n = {};
  for (const [t, r] of Object.entries(e))
    try {
      zt({ [t]: r }) && (n[t] = r);
    } catch {
    }
  return Object.keys(n).length ? zt(n) : void 0;
}
function ji(e) {
  const n = Array.isArray(e) ? e : [e], t = [];
  for (const r of n) {
    let o = null;
    try {
      o = Nn(r);
    } catch {
      const i = (u) => {
        const { id: d, parentId: k, childId: g, targetPoint: S } = ye(r);
        return Nn({ id: d, parentId: k, childId: g, ...u ? { targetPoint: S } : {} });
      }, l = r?.targetPoint !== void 0 && r?.targetPoint !== null;
      try {
        o = i(!0);
      } catch {
        try {
          o = l ? null : i(!1);
        } catch {
          o = null;
        }
      }
    }
    if (!o) return null;
    t.push(o);
  }
  return t;
}
function Jt(e, n, t) {
  return n === t || e.parentId !== n && e.childId !== n ? e : { ...e, parentId: e.parentId === n ? t : e.parentId, childId: e.childId === n ? t : e.childId };
}
function An(e, n, t) {
  return e && e.map((r) => Jt(r, n, t));
}
function zi(e, n) {
  const t = new Map(n.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !t.has(r.id)), ...t.values()];
}
function rt(e, n, t, r) {
  if (dn(e, n, t) !== null) return null;
  if (e.kind === "release-plan") return Fi(e, n, t, r);
  if (ie(e)) {
    const M = Bi(e, n, t), J = M.cards[M.cards.length - 1], c = r === void 0 ? -1 : e.cards.findIndex((v) => v.id === r && v.laneId === n);
    return c < 0 ? M : { ...M, cards: [...e.cards.slice(0, c), J, ...e.cards.slice(c)] };
  }
  const o = qi(t.look), i = or(t), l = i || pn(e);
  let u = Fo(t.asNote);
  i || (u = { ...u, text: "" }), l.length > 80 && u?.text === void 0 && l.length <= 4e3 && (u = { ...u, text: l });
  const d = _n(e, t.id), k = d !== t.id && typeof t.id == "string" && Gt.test(t.id) ? t.id : void 0, g = e.lanes.some((M) => M.station), S = e.weigh && !u?.text ? ca(l) : void 0, A = {
    id: d,
    label: Ut(S?.weight ? S.label : l),
    laneId: n,
    ...S?.weight ? { points: S.weight } : {},
    ...o ? { look: o } : {},
    ...u ? { asNote: u } : {},
    ...k ? { noteId: k } : {},
    ...g ? { free: !0 } : {}
  }, O = r === void 0 ? -1 : e.cards.findIndex((M) => M.id === r && M.laneId === n), m = O < 0 ? [...e.cards, A] : [...e.cards.slice(0, O), A, ...e.cards.slice(O)], L = t.lines === void 0 ? void 0 : zi(e, ji(t.lines).map((M) => Jt(M, t.id, A.id)));
  return X({ ...e, cards: m, ...L ? { lines: L } : {} });
}
function Di(e, n, t, r) {
  const { label: o, points: i } = tl(typeof t.label == "string" ? t.label : ""), l = _n(e, t.id), u = l !== t.id && typeof t.id == "string" && Gt.test(t.id) ? t.id : void 0, d = { id: l, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...u ? { noteId: u } : {} }, k = r === void 0 ? -1 : e.cards.findIndex((g) => g.id === r && g.laneId === n);
  return { ...e, cards: k < 0 ? [...e.cards, d] : [...e.cards.slice(0, k), d, ...e.cards.slice(k)] };
}
function Fi(e, n, t, r) {
  const o = Di(e, n, t, r), i = _n(e, t.id), l = o.cards.find((d) => d.id === i);
  if (l.laneId === n) return X(o);
  const u = ct(o, l, n);
  return u ? X(u) : null;
}
function Bi(e, n, t) {
  const r = or(t), o = Ce(ie(e)).fromNote(e, r, pn(e, t.under), t);
  if (typeof o == "string") return o;
  const i = Ee(e, [{
    kind: "add_card",
    lane: { id: n },
    ...o,
    ...t.under && { under: { id: t.under } },
    ...t.cell && { row: t.cell.row, col: t.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const l = i.workshop.cards, u = _n(e, t.id), d = u !== t.id && typeof t.id == "string" && Gt.test(t.id) ? t.id : void 0, k = qi(t.look), g = r ? Fo(t.asNote) : { ...Fo(t.asNote), text: "" };
  l[l.length - 1] = {
    ...l[l.length - 1],
    id: u,
    ...d ? { noteId: d } : {},
    ...k ? { look: k } : {},
    ...g ? { asNote: g } : {}
  };
  const S = Ce(ie(e));
  return typeof t.day == "number" && Number.isFinite(t.day) && S.landNote ? S.landNote(i.workshop, u, t.day) : i.workshop;
}
function or(e) {
  return typeof e?.label == "string" ? Ht(e.label) : "";
}
function ei(e, n) {
  const t = n.asNote?.text;
  return t === "" && (n.label === pn(e, n.parentId) || n.label === pn(e)) ? "" : t !== void 0 && t !== "" && Ut(t) === n.label ? t : Bo(e, n);
}
function Hi(e, n) {
  if (e.kind === "release-plan") return n.label + `
` + n.points + " points";
  if (e.weigh && n.points !== void 0) {
    const i = Do(n);
    return n.label + `
weight ` + n.points + (i ? `
` + i : "");
  }
  const t = ie(e), r = Do(n), o = t ? Ce(t).cardText(e, n) : n.label;
  return r ? o + `
` + r : o;
}
function Bo(e, n) {
  if (e.kind === "release-plan") return n.label + " · " + n.points + (n.points === 1 ? " point" : " points");
  if (e.weigh && n.points !== void 0) return n.label + " · weight " + n.points;
  const t = ie(e);
  return t ? Ce(t).noteText(e, n) : n.label;
}
function Pt(e, n) {
  const t = e.cards.find((r) => r.id === n);
  if (!t) return "That card is no longer on the board.";
  if (wn(e)) return "This card stays on the board.";
  if (e.lanes.some((r) => r.station) && !t.free) return "The token stays on the map.";
  if (e.kind === "release-plan") {
    const r = e.cards.find((o) => o.dependsOn?.includes(n));
    if (r) return `${r.label} depends on ${t.label}, so it stays a card.`;
  }
  if (e.kind === "launch-plan" && e.cards.length === 1) return "A launch plan needs at least one task.";
  if ((e.signals ?? []).some((r) => r.cardId === n)) return `An outcome on this board depends on ${t.label}, so it stays a card.`;
  if (e.cards.some((r) => r.parentId === n)) return `${t.label} has cards under it, so it stays a card. Move them first.`;
  if (t.allowedLaneIds && t.allowedLaneIds.length < e.lanes.length) {
    const r = t.allowedLaneIds.map((i) => e.lanes.find((l) => l.id === i).label), o = r.length > 1 ? r.slice(0, -1).join(", ") + " or " + r.at(-1) : r[0];
    return `${t.label} may only be in ${o}, so it stays a card.`;
  }
  return null;
}
function ni(e, n, t = Gi(e, n)) {
  if (Pt(e, n) !== null) return null;
  const r = e.cards.filter((i) => i.id !== n).map((i) => {
    if (!i.dependsOn?.includes(n)) return i;
    const l = { ...i, dependsOn: i.dependsOn.filter((u) => u !== n) };
    return l.dependsOn.length || delete l.dependsOn, l;
  }), o = e.lines?.map((i) => Jt(i, n, t));
  return X({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function rl(e, n, t = Gi(e, n)) {
  const r = new Set(e.cards.filter((l) => l.id !== n).map((l) => l.id)), o = (e.lines ?? []).filter((l) => l.parentId === n || l.childId === n).map((l) => Jt(l, n, t)), i = (l) => r.has(l.parentId) || r.has(l.childId);
  return { stay: o.filter(i), leave: o.filter((l) => !i(l)) };
}
function Gi(e, n) {
  const t = e.cards.find((r) => r.id === n);
  return t ? $i(t) : n;
}
function Io(e, n) {
  return (e.lines ?? []).filter((t) => t.parentId === n || t.childId === n);
}
function st(e, n) {
  if (e.kind) return il;
  let t;
  try {
    t = Nn(n);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return t = Ni(t, r), (t.targetPoint ? !r.has(t.parentId) : !r.has(t.parentId) && !r.has(t.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === t.parentId || i.id === t.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === t.id) && (e.lines?.length ?? 0) >= Pn ? `A workshop holds up to ${Pn} lines.` : null;
}
const il = "Lines join the cards of a lane workshop to notes and to each other.";
function Nt(e, n) {
  return st(e, n) !== null ? null : X({ ...e, lines: zi(e, [Nn(n)]) });
}
function ti(e, n) {
  return (e.lines ?? []).some((t) => t.id === n) ? X({ ...e, lines: e.lines.filter((t) => t.id !== n) }) : e;
}
function Ui(e, n, t, r = {}) {
  const o = new Set((e.lines ?? []).map((l) => l.id));
  let i = `${n}->${t}`;
  for (let l = 2; o.has(i); l++) i = `${n}->${t}~${l}`;
  return Nn({ showChildArrow: !0, ...r, id: i, parentId: n, childId: t });
}
function sl(e, n) {
  const t = (e.lines ?? []).filter((r) => r.parentId !== n && r.childId !== n);
  return t.length === (e.lines?.length ?? 0) ? e : { ...e, lines: t };
}
function Ki(e, n) {
  return Ji(e, n, !1);
}
function Ze(e, n) {
  return Ji(e, n, !0);
}
function Ji(e, n, t) {
  const r = e.lanes.find((A) => A.id === n);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const A = hn(e, n);
    return r.capacity ? A + (t ? " of " : " / ") + r.capacity + " points" : A + " points";
  }
  const o = ie(e);
  if (o) return Ce(o).caption(e, n);
  const i = gl(e, n);
  if (i) return "$" + i.amount + " · " + i.description;
  const l = e.cards.filter((A) => A.laneId === n).length, u = e.behaviour ? Se().laneLimit(e, n) : r.capacity, d = tn(e, n), k = (A) => A + (A === 1 ? " card" : " cards");
  if (t) {
    const A = oi(e, n) ? ", weighing " + To(e, n) : "";
    return u !== void 0 && d !== l ? d + " of " + u + " · " + k(l - d) + A : (u !== void 0 ? l + " of " + u : k(l)) + A;
  }
  const g = u !== void 0 && d !== l ? d + " / " + u + " · +" + (l - d) : u !== void 0 ? l + " / " + u : String(l);
  if (!oi(e, n)) return g;
  const S = (e.weigh.for === n ? "+" : "−") + To(e, n);
  return u !== void 0 ? g + " · " + S : S;
}
const oi = (e, n) => !!(e.weigh && (e.weigh.for === n || e.weigh.against === n));
function al(e, n) {
  const t = e.lanes.find((o) => o.id === n);
  if (!t || t.station || ie(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? Se().laneLimit(e, n) : t.capacity;
  return r !== void 0 && tn(e, n) >= r;
}
const Rn = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, Cn = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function Qi(e, n = Rn, t = 28, r) {
  const { pitch: o, row: i, top: l } = n, u = !!e.lanes[0].station, d = e.lanes.map((S) => e.cards.filter((A) => A.laneId === S.id).length), k = l + Math.max(1, ...r ?? d) * i + 36, g = e.lanes.map((S, A) => ({
    x: u ? S.station.column * (o + t) : A * o,
    y: u ? S.station.row * k : 0
  }));
  return {
    points: g,
    width: Math.max(...g.map((S) => S.x)) + o,
    height: Math.max(...g.map((S, A) => S.y + l + (u ? Math.max(1, d[A]) : d[A] + 1) * i))
  };
}
function ld() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function ut(e, n) {
  const t = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; t.has(n + "-" + r); ) r++;
  return n + "-" + r;
}
function Yi(e) {
  const n = X(e);
  if (n.kind || n.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return n;
}
function ll(e, n) {
  const t = Yi(e), r = ut(t, "lane");
  return t.lanes.push({ id: r, label: n.label, ...n.capacity === void 0 ? {} : { capacity: n.capacity } }), t.presentationOrder?.push(r), X(t);
}
function dl(e, n, t) {
  const r = Yi(e);
  return r.cards.push({
    id: ut(r, "card"),
    label: t.label,
    laneId: n,
    ...t.allowedLaneIds === void 0 ? {} : { allowedLaneIds: t.allowedLaneIds }
  }), X(r);
}
function dd() {
  return {
    version: 1,
    title: "Untitled map",
    lanes: [
      { id: "start", label: "Start", station: { column: 0, row: 0, next: ["next"], outcome: "The token is at the start." } },
      { id: "next", label: "Next step", station: { column: 1, row: 0, next: [], outcome: "The token has reached the next step." } }
    ],
    cards: [{ id: "token", label: "Token", laneId: "start" }]
  };
}
function ri(e, n, t) {
  const r = X(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((g) => g.id === n);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= er) throw new Error("A map can have up to five stations.");
  const i = Me(t?.label), l = Me(t?.outcome, 160), u = ut(r, "station");
  let d, k = 1 / 0;
  for (let g = 0; g < jo; g++)
    for (let S = 0; S < jo; S++) {
      if (r.lanes.some((O) => O.station.column === S && O.station.row === g)) continue;
      const A = Math.abs(o.station.column - S) + Math.abs(o.station.row - g);
      A < k && (k = A, d = { column: S, row: g });
    }
  if (!d) throw new Error("There is no free station position.");
  return o.station.next.push(u), r.lanes.push({ id: u, label: i, station: { ...d, next: [], outcome: l, ...t.image === void 0 ? {} : { image: Ei(t.image) } } }), r.presentationOrder?.push(u), r;
}
const cd = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, Ho = (e) => "caption-" + e, $n = (e) => "column-" + e, ii = "rules-board";
function ft(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function ud(e, n) {
  const t = ft(n);
  return t ? t + ":" + e : e;
}
const oe = {
  lane: En,
  card: Ge,
  image: Dt,
  caption: Ho,
  column: $n,
  rules: ii,
  of(e) {
    const n = ft(e), t = (r) => n ? n + ":" + r : r;
    return {
      lane: (r) => t(En(r)),
      card: (r) => t(Ge(r)),
      image: (r) => t(Dt(r)),
      caption: (r) => t(Ho(r)),
      column: (r) => t($n(r)),
      rules: t(ii)
    };
  }
};
function Zi(e, n) {
  if (!n) return;
  const t = (r) => n + ":" + r;
  for (const r of e) {
    r.options.id = t(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = t(o.id)), o.parentId = t(o.parentId), o.childId = t(o.childId);
  }
}
function Vi(e, n) {
  let t = 2;
  for (; n(`${e}--${t}`); ) t++;
  return `${e}--${t}`;
}
function cn(e, n, t) {
  const r = Math.max(0, Math.min(t, e / 2, n / 2)), o = e, i = n;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function si(e, n) {
  const t = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - n) + 255 * n).toString(16).padStart(2, "0");
  return "#" + t(1) + t(3) + t(5);
}
function ai(e, n, t, r) {
  for (let o = n; o > 11; o--) {
    const i = Math.max(1, Math.floor(t / (o * 0.55)));
    if (e.split(`
`).reduce((u, d) => u + Math.max(1, Math.ceil(d.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(n, 11);
}
const Xi = 152, Go = Xi + 12, cl = 12;
function ul(e, n) {
  const t = e?.lanesPerRow;
  if (t === void 0) return n;
  if (typeof t != "number" || !Number.isInteger(t) || t < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(t, n);
}
function Be(e, n = {}) {
  const t = X(e), { pitch: r, row: o, top: i } = Rn, l = t.lanes.map((A) => t.cards.filter((O) => O.laneId === A.id).length), u = (A) => Math.max(l[A], (Array.isArray(n.rows) ? n.rows[A] : n.rows) ?? 0), d = !!t.lanes[0].station, k = t.lanes.some((A) => A.station?.image), g = ul(n.layout, t.lanes.length), S = [];
  if (d) {
    const { points: A } = Qi(t, void 0, void 0, Array.isArray(n.rows) ? n.rows : void 0);
    t.lanes.forEach((O, m) => S.push({
      laneId: O.id,
      x: A[m].x,
      y: A[m].y + (k ? O.station.row * Go : 0),
      width: r,
      height: i + (O.station.image ? Go : 0) + Math.max(1, u(m)) * o,
      column: O.station.column,
      row: O.station.row
    }));
  } else {
    let A = 0;
    for (let O = 0; O < t.lanes.length; O += g) {
      const m = t.lanes.slice(O, O + g), L = i + (Math.max(...m.map((M, J) => u(O + J))) + 1) * o;
      m.forEach((M, J) => S.push({ laneId: M.id, x: J * r, y: A, width: r, height: L, column: J, row: O / g })), A += L + cl;
    }
  }
  return { places: S, width: Math.max(...S.map((A) => A.x + A.width)), height: Math.max(...S.map((A) => A.y + A.height)) };
}
function es(e, n, t = {}) {
  const r = t.captionFontSize ?? Math.max(11, (t.fontSize ?? Sn.fontSize) - 1), o = Ki(e, n.laneId), { label: i, counter: l } = gi(n.x, n.y, Math.max(40, Math.ceil(o.length * r * 0.6) + 24), Rn.width, ra(r), sa(e));
  return { label: i, value: l };
}
function fl(e, n) {
  const { pitch: t, width: r, row: o, height: i, top: l } = Rn, u = n.origin ?? { x: 0, y: 0 }, d = !!e.lanes[0].station, { places: k } = Be(e, n), g = n.style ?? {}, S = g.textColor ?? Sn.fontColor, A = g.borderColor ?? Sn.borderColor, O = g.borderWidth ?? Sn.borderWidth, m = g.cornerRadius ?? 0, L = g.fontSize ?? Sn.fontSize, M = g.laneFontSize ?? L + 2, J = g.captionFontSize ?? Math.max(11, L - 1), c = [], v = /* @__PURE__ */ new Map(), I = Object.fromEntries(Object.entries({
    backgroundColor: g.backgroundColor,
    textColor: g.textColor,
    fontFamily: g.fontFamily,
    borderColor: g.borderColor,
    borderWidth: g.borderWidth,
    cornerRadius: g.cornerRadius
  }).filter(([, T]) => T !== void 0));
  I.backgroundColor && !I.borderColor && (I.borderColor = pi(I.backgroundColor) ?? qr.borderColor);
  const C = (T) => {
    const P = { options: {
      shapeHint: "rectangle",
      vectorPath: cn(T.width, T.height, m),
      foregroundColor: S,
      borderColor: A,
      borderWidth: O,
      ...g.fontFamily ? { fontFamily: g.fontFamily } : {},
      ...T
    }, relationships: { associations: [] } };
    return c.push(P), P;
  };
  if (e.lanes.forEach((T, P) => {
    const G = k[P], W = u.x + G.x, z = u.y + G.y, fe = T.station?.image;
    C({
      id: $n(T.id),
      text: "",
      name: T.label,
      xPos: W + 2,
      yPos: z,
      width: t - 4,
      height: G.height,
      vectorPath: cn(t - 4, G.height, m ? m + 2 : 0),
      backgroundColor: d ? "#fcf9ed" : si(Cn[P], 0.6),
      borderColor: d ? "#a8b5aa" : si(Cn[P], 0.1),
      borderWidth: 1,
      ...d ? { borderStyle: "dashed" } : {}
    });
    const ce = d ? null : es(e, G, g), te = ce?.label ?? { x: W + 8 - u.x, y: z + 6 - u.y, width: r, height: 58 }, Re = aa(T.label, M, te.width - 16, te.height - 8);
    C({
      id: En(T.id),
      text: Re.text,
      name: T.label,
      xPos: u.x + te.x,
      yPos: u.y + te.y,
      width: te.width,
      height: te.height,
      backgroundColor: Cn[P],
      fontSize: Re.fontSize
    });
    const Wn = d ? "" : Ki(e, T.id), qn = J, ee = ce?.value ?? { x: W + 8 - u.x, y: z + 68 - u.y, width: r, height: 22 };
    C({
      id: Ho(T.id),
      text: Wn,
      name: T.label,
      xPos: u.x + ee.x,
      yPos: u.y + ee.y,
      width: ee.width,
      height: ee.height,
      vectorPath: cn(ee.width, ee.height, d ? 0 : Math.round(ee.height / 2)),
      backgroundColor: d ? "transparent" : al(e, T.id) ? Cn[P % Cn.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: qn
    }), fe && c.push({ options: {
      id: Dt(T.id),
      name: fe.alt,
      text: "",
      xPos: W + 8,
      yPos: z + l,
      width: r,
      height: Xi,
      shapeHint: "rectangle",
      image: fe.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), e.cards.filter((re) => re.laneId === T.id).forEach((re, jn) => {
      const Le = Hi(e, re), Ue = d ? r - 20 : r, se = d ? i - 6 : i, we = d && !re.free, ve = !we && !re.look && !g.card && !g.plainCards ? { ...qr, ...I } : g.card, xe = we ? {} : { ...ve, ...re.look }, gn = we ? m : ve?.cornerRadius ?? m, Ie = we || re.look ? void 0 : ve?.effect;
      v.set(Ge(re.id), gn), C({
        id: Ge(re.id),
        text: Le,
        name: re.label,
        xPos: W + (d ? 18 : 8),
        yPos: z + l + (fe ? Go : 0) + jn * o,
        width: Ue,
        height: se,
        ...gn !== m ? { vectorPath: cn(Ue, se, gn) } : {},
        backgroundColor: we ? "#ffda75" : xe.backgroundColor ?? g.backgroundColor ?? Sn.backgroundColor,
        ...xe.textColor ? { foregroundColor: xe.textColor } : {},
        ...xe.fontFamily ? { fontFamily: xe.fontFamily } : {},
        ...xe.borderColor ? { borderColor: xe.borderColor } : {},
        ...xe.borderWidth !== void 0 ? { borderWidth: xe.borderWidth } : {},
        ...Ie ? { filters: { vect: Ie } } : {},
        fontSize: ai(Le, xe.fontSize ?? L, Ue - 16, se - 8)
      });
    });
  }), e.appearance) for (const { options: T } of c) {
    const P = Ms(e.appearance, T.id, {
      fill: T.backgroundColor,
      line: T.borderColor,
      lineWidth: T.borderWidth,
      fontSize: T.fontSize,
      height: T.height
    });
    P.height !== T.height && (T.vectorPath = cn(T.width, P.height, v.get(T.id) ?? g.card?.cornerRadius ?? m), P.fontSize = ai(String(T.text ?? ""), P.fontSize ?? L, T.width - 16, P.height - 8)), Object.assign(T, { backgroundColor: P.fill, borderColor: P.line, borderWidth: P.lineWidth, fontSize: P.fontSize, height: P.height }, P.weight && { fontWeight: P.weight });
  }
  const E = new Map(c.map((T) => [T.options.id, T]));
  for (const T of e.lanes)
    T.station && (E.get($n(T.id)).relationships.associations = T.station.next.map((P) => ({
      id: T.id + "-to-" + P,
      parentId: $n(T.id),
      childId: $n(P),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const T of e.cards)
      for (const P of T.dependsOn ?? []) {
        const G = Ge(P), W = Ge(T.id);
        E.get(G).relationships.associations.push({
          id: `dependency-${P.length}-${P}-${T.id}`,
          parentId: G,
          childId: W,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (Zi(c, ft(n.scope)), n.beside) {
    const T = new Set(n.beside), P = new Set(c.map((z) => z.options.id)), G = /* @__PURE__ */ new Map();
    for (const z of [...P]) {
      if (!T.has(z)) continue;
      const fe = Vi(z, (ce) => T.has(ce) || P.has(ce));
      P.add(fe), G.set(z, fe);
    }
    const W = (z) => G.get(z) ?? z;
    for (const z of c) {
      z.options.id = W(z.options.id);
      for (const fe of z.relationships.associations)
        fe.parentId = W(fe.parentId), fe.childId = W(fe.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: c };
}
function fd(e, n, t = {}) {
  return e.behaviour ? Se().note(e, n, t) : null;
}
function hl(e, n) {
  const t = X(e), r = ft(n?.scope);
  if (n?.native) return fl(t, n);
  const { width: o, row: i, height: l, top: u } = Rn, d = [];
  function k(m, L, M, J, c, v) {
    d.push({ options: {
      id: m,
      text: L,
      name: L,
      xPos: M,
      yPos: J,
      width: o,
      height: c,
      shapeHint: "rectangle",
      backgroundColor: v,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: g } = Qi(t), S = 152, A = S + 12, O = t.lanes.some((m) => m.station?.image);
  t.lanes.forEach((m, L) => {
    const M = g[L].x, J = g[L].y + (O ? (m.station?.row ?? 0) * A : 0), c = m.station?.image, v = t.kind === "release-plan" ? m.label + `
` + (m.capacity ? hn(t, m.id) + " / " + m.capacity + " points" : hn(t, m.id) + " points") : m.label;
    k(En(m.id), v, M, J, u - 12, Cn[L]), c && d.push({ options: {
      id: Dt(m.id),
      name: c.alt,
      text: "",
      xPos: M,
      yPos: J + u,
      width: o,
      height: S,
      shapeHint: "rectangle",
      image: c.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), t.cards.filter((I) => I.laneId === m.id).forEach((I, C) => k(Ge(I.id), Hi(t, I), M, J + u + (c ? A : 0) + C * i, l, "#fffdf6"));
  });
  for (const m of t.lanes) {
    if (!m.station) continue;
    const L = d.find((M) => M.options.id === En(m.id));
    L.relationships.associations = m.station.next.map((M) => ({ id: m.id + "-to-" + M, parentId: L.options.id, childId: En(M), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), L.options.text = m.label + `
` + m.station.outcome, L.options.fontSize = 13;
  }
  if (t.kind === "release-plan") {
    const m = new Map(d.map((L) => [L.options.id, L]));
    for (const L of t.cards)
      for (const M of L.dependsOn ?? []) {
        const J = Ge(M), c = Ge(L.id);
        m.get(J).relationships.associations.push({
          id: `dependency-${M.length}-${M}-${L.id}`,
          parentId: J,
          childId: c,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return Zi(d, r), { options: { name: t.title }, shareId: "", nodes: d };
}
function pl(e, n = {}, t) {
  const r = X(e), o = n.narrow ? void 0 : n.width;
  if (ie(r)) {
    if (!t) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: u, height: d } = t.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(u, o ?? 0), height: d };
  }
  const { width: i, height: l } = Be(r, {});
  return { width: Math.max(er * Rn.pitch, i), height: l };
}
function ml(e, n, t = 1, r = 32) {
  let o = e.x;
  const i = n.filter((l) => [l.x, l.y, l.width, l.height].every(Number.isFinite));
  for (let l = 0; l <= i.length; l++) {
    const u = i.find((d) => o < d.x + d.width + r && o + e.width > d.x - r && e.y < d.y + d.height + r && e.y + e.height > d.y - r);
    if (!u) break;
    o = t > 0 ? u.x + u.width + r : u.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const hd = {
  version: 1,
  title: "Which field trials should run before the winter shutdown?",
  lanes: [
    { id: "proposed", label: "Proposed trials" },
    { id: "pilot", label: "Fund this quarter", capacity: 2 },
    { id: "evidence", label: "Gather evidence" }
  ],
  cards: [
    { id: "sensors", label: "Test bearing sensors on line four", laneId: "proposed" },
    { id: "spares", label: "Stage a spare drive at the north mill", laneId: "proposed" },
    { id: "cooling", label: "Measure cooling losses at shift change", laneId: "evidence", allowedLaneIds: ["evidence", "pilot"] },
    { id: "training", label: "Rehearse the overnight restart", laneId: "pilot" }
  ]
}, Uo = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], rr = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function pd() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: Uo.map(({ id: e, who: n, quote: t }) => ({ id: e, label: n + " · " + t, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: Uo.map(({ id: e, action: n, signal: t }) => ({ id: "test-" + e, label: n, cardId: e, laneId: "prototype", whenPresent: t, whenAbsent: "Still in the interview notes." }))
  };
}
function md() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...rr.map(({ id: e, label: n, rate: t }) => ({ id: e, label: n + " · " + t }))],
    cards: ["First", "Second", "Third"].map((e, n) => ({ id: "fund-" + n, label: e + " $200", laneId: n === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function wn(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const n = e.experience.kind, t = n === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...rr.map((r) => r.id)];
  if (!(e.lanes.length !== t.length || !e.lanes.every((r) => t.includes(r.id))) && !(n === "customer-interviews" && (!e.cards.every((r) => Uo.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return n;
}
function wl(e, n, t) {
  const r = wn(e), o = e.cards.find((l) => l.id === n);
  if (!r || !o || o.laneId === t) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (t !== "prototype") return null;
    const l = e.cards.find((u) => u.laneId === t);
    if (l) {
      if (!Ft(e, l).some((u) => u.id === "interviews")) return null;
      i = zo(e, l.id, "interviews");
    }
  }
  return Ft(i, o).some((l) => l.id === t) ? zo(i, n, t) : null;
}
function gl(e, n) {
  if (wn(e) !== "experiment-budget") return null;
  const t = rr.find((i) => i.id === n), r = e.cards.filter((i) => i.laneId === n).length, o = r * (t?.per ?? 0);
  return { amount: r * 200, description: t ? o + " " + (o === 1 ? t.single : t.unit) : "unallocated" };
}
export {
  Ia as CHROME_CHIPS_MAX_SCALE,
  xi as CHROME_MAX_SCALE,
  qr as DEFAULT_CARD_LOOK,
  Sn as DEFAULT_NOTE_STYLE,
  xa as DRAFT_TAG,
  ta as H,
  wo as L,
  Bl as PLAIN_CARD_FILL,
  di as WORKSHOP_BOARD_KINDS,
  $t as WorkshopReferenceError,
  Fl as a,
  ri as addWorkshopBranch,
  dl as addWorkshopCard,
  ll as addWorkshopLane,
  Ol as appearanceChips,
  Cl as appearanceEditsBetween,
  $s as appearanceKeys,
  Ms as appearanceLook,
  Mn as appearancePalette,
  _t as appearanceQuadrants,
  Rl as applyPlacements,
  Ee as applyWorkshopEdits,
  Xl as attachWorkshop,
  Ft as availableLanes,
  Dl as b,
  fd as behaviourNote,
  Ye as blend,
  Br as boardBadgeShapes,
  Mo as boardChromeBox,
  Aa as boardChromeLabel,
  Ii as boardChromeLayout,
  Fr as boardChromeShapes,
  Zl as boardChromeStyles,
  Yo as boardLegend,
  Wa as businessBoardKinds,
  ie as businessKind,
  On as c,
  ua as canHangPanel,
  pi as cardEdge,
  rr as channels,
  Qs as checkWorkshopReplacement,
  ge as chromeInk,
  Eo as chromeScaleAt,
  Mt as chromeTagScaleAt,
  qs as countWord,
  ga as createBoardLayer,
  md as createBudgetWorkshop,
  pd as createInterviewWorkshop,
  ld as createLaneWorkshop,
  dd as createWorkshopMap,
  nt as d,
  td as decodeWorkshopFragment,
  Yl as describeFocusDarkroom,
  Pl as describeWorkshopEdits,
  Hl as e,
  nd as encodeWorkshopFragment,
  aa as f,
  ql as gradeQuiz,
  Il as handoffSummary,
  Kl as hangGalleryPanel,
  hd as industrialWorkshop,
  Ql as initialFocusDarkroom,
  Uo as interviews,
  Ds as isRuleEdit,
  sa as l,
  Cn as laneColors,
  Ln as layerInk,
  un as listed,
  xt as listeningRoom,
  Sl as listeningRoomCaption,
  zl as markQuizResults,
  at as maxCardWeight,
  _i as maxWorkshopCards,
  Pn as maxWorkshopLines,
  Gl as moonGallery,
  zo as moveWorkshopCard,
  Ml as named,
  ut as nextWorkshopId,
  cd as nightTransfer,
  Jl as normalizeFocusDarkroom,
  Al as normalizeListeningRoom,
  Ul as normalizeMoonGallery,
  bl as normalizeOfflineHandoff,
  kl as offlineHandoff,
  wl as planStartupMove,
  js as pointing,
  ki as printFields,
  Qo as quizAnswerRule,
  Fe as quizLimits,
  Wr as quizMarkLook,
  Ys as quizQuestionTypes,
  jl as quizScoreText,
  Wl as quizStageBoard,
  la as r,
  Nl as readAnswerQuestions,
  Ts as readAppearance,
  hi as readPlacements,
  Xs as readQuiz,
  _l as readQuizKey,
  fi as readQuizKeyEntry,
  Vl as registerRuleControls,
  El as registerRulebook,
  Tl as registerWorkshopRules,
  hn as releaseLoad,
  Ll as releasePlan,
  Tn as renderLayerShapes,
  xl as resolveHandoff,
  Ha as resolveWorkshopSignals,
  vl as reviewHandoff,
  cn as roundedBox,
  Se as rulebook,
  Rs as rulebookLoaded,
  _ as said,
  wn as startupExperienceKind,
  Ko as unquoted,
  X as validateWorkshop,
  Ps as withAppearance,
  Wt as workshopBoardKind,
  ft as workshopBoardScope,
  gl as workshopBudgetResult,
  fn as workshopCandidate,
  ni as workshopCardAsNote,
  Pt as workshopCardAsNoteRefusal,
  Ut as workshopCardLabelOf,
  rl as workshopCardLines,
  Pi as workshopCardLookOf,
  Bo as workshopCardNoteText,
  ei as workshopCardNoteWords,
  Hi as workshopCardText,
  yi as workshopCardWeight,
  Vr as workshopDestinations,
  Co as workshopEditKinds,
  Ao as workshopFinder,
  ml as workshopFreeSpot,
  Za as workshopFreshOverride,
  sd as workshopHardLimit,
  od as workshopHasMarks,
  Zr as workshopKeepsLink,
  qo as workshopKeepsPicture,
  Ki as workshopLaneCaption,
  al as workshopLaneFull,
  es as workshopLaneHeader,
  tn as workshopLaneHeld,
  id as workshopLaneOverridden,
  Be as workshopLanePlaces,
  Ze as workshopLaneSpoken,
  To as workshopLaneWeight,
  Rn as workshopLayout,
  da as workshopLean,
  st as workshopLineRefusal,
  Io as workshopLinesOf,
  il as workshopLinesSentence,
  pn as workshopNewCardName,
  Ui as workshopNewLine,
  oe as workshopNodeIds,
  rt as workshopNoteCandidate,
  $i as workshopNoteIdOf,
  dn as workshopNoteRefusal,
  dt as workshopOverrideCandidate,
  Do as workshopOverrideLine,
  Va as workshopOverrideMark,
  rd as workshopOverrideUndone,
  Qi as workshopPositions,
  Xo as workshopPresentationLanes,
  ed as workshopPresentationScenes,
  Hs as workshopReferences,
  He as workshopRefusal,
  An as workshopRenamedLines,
  pl as workshopReserve,
  Nr as workshopRuleSchema,
  Ce as workshopRules,
  $l as workshopRulesLoaded,
  ud as workshopScopedId,
  Qa as workshopShedMark,
  ad as workshopStampOverrides,
  Vi as workshopStandInId,
  el as workshopTakesLines,
  xo as workshopTakesNotes,
  hl as workshopToSlate,
  ca as workshopWeightOf,
  Nt as workshopWithLine,
  sl as workshopWithoutCardLines,
  ti as workshopWithoutLine
};
