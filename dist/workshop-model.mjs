import { N as po, D as $n } from "./NoteDefaults-BjVBa8YH.mjs";
const vl = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function xl(e) {
  if (!e || typeof e != "object") return null;
  const { kind: n, version: t, stage: r, choice: o, fieldNote: i, deskNote: l, fallback: u } = e, d = (y) => typeof y == "string" && y.trim().length > 0 && y.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(y);
  return n !== "offline-handoff" || t !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !d(i) || !d(l) || !d(u) ? null : { kind: n, version: t, stage: r, choice: o, fieldNote: i.trim(), deskNote: l.trim(), fallback: u.trim() };
}
function Il(e) {
  return { ...e, stage: "review", choice: null };
}
function Al(e, n) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: n } : e;
}
function Sl(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const It = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function Cl(e) {
  if (!e || typeof e != "object") return null;
  const { kind: n, version: t, mix: r, leftLabel: o, rightLabel: i } = e, l = (u) => typeof u == "string" && u.trim().length > 0 && u.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(u);
  return n !== "listening-room" || t !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !l(o) || !l(i) ? null : { kind: n, version: t, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function Ol({ mix: e, leftLabel: n, rightLabel: t }) {
  return e < 0.32 ? n === It.leftLabel ? "Rain ticks on the copper roof." : "You hear " + n + "." : e > 0.68 ? t === It.rightLabel ? "Glass chimes ring, then fade." : "You hear " + t + "." : n === It.leftLabel && t === It.rightLabel ? "Rain and glass chimes overlap." : n + " and " + t + " overlap.";
}
const Wn = {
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
}, Rt = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, $s = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function Es(e, n) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const t = e, r = {};
  for (const [o, i] of Object.entries($s))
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
        if (typeof l != "string" || !Wn[l]) throw new Error("Use a color such as " + Object.keys(Wn).slice(0, 4).join(", ") + ".");
        o[i] = l;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function Ms(e) {
  return [...e.lanes.map((n) => n.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(Rt) : []];
}
const Ps = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function en(e, n) {
  if (!Ps(e)) return e;
  const t = n > 0 ? 255 : 0, r = Math.abs(n), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + t * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Ns(e, n, t) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(n);
  if (!r) return t;
  const o = e, [, i, l] = r, u = { ...t }, d = o.colors?.[l] && Wn[o.colors[l]];
  return i === "column" ? (d ? (u.fill = en(d, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), u.line = en(d, -0.25)) : o.fill && (u.fill = en(u.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (u.lineWidth = 3, u.line = en(u.line ?? u.fill, -0.45)), o.borders === "subtle" && (u.lineWidth = 1, u.line = en(u.line, 0.6)), o.lines && (u.lineWidth = Math.max(2, u.lineWidth ?? 1), u.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(l) ? (d && i === "lane" && (u.fill = d), o.headers === "strong" && (u.weight = "bold", i === "lane" && (u.fill = en(u.fill, -0.12), u.lineWidth = 2, u.line = en(u.fill, -0.4))), o.headers === "subtle" && i === "lane" && (u.fill = en(u.fill, 0.5), u.lineWidth = 0), o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3)))) : i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
}
const Mr = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function _s(e, n, t) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...n };
  n.emphasis && (o.borders ?? (o.borders = n.emphasis), o.headers ?? (o.headers = n.emphasis), o.fill ?? (o.fill = n.emphasis === "subtle" ? "soft" : n.emphasis));
  const i = [];
  for (const I of Object.keys(Mr)) {
    const S = o[I];
    S !== void 0 && (i.push(Mr[I][String(S)]), S === "normal" || S === !1 ? delete r[I] : r[I] = S);
  }
  const l = r.colors;
  n.color !== void 0 && t && (n.color === "none" ? (delete l[t.key], i.push(t.label + " in its own color")) : (l[t.key] = n.color, i.push(t.label + " in " + n.color))), Object.keys(l).length || delete r.colors;
  const u = JSON.stringify(e.appearance ?? {}), d = Object.keys(r).length ? r : void 0, y = JSON.stringify(d ?? {}) !== u, g = { ...e, appearance: d };
  d || delete g.appearance;
  const A = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: g, changed: y, said: y ? "The board now has " + A + "." : "The board already has " + A + "." };
}
function Tl(e, n) {
  const t = e.appearance ?? {}, r = n.appearance ?? {}, o = {};
  for (const l of ["borders", "headers", "headerSize", "fill", "density"]) t[l] !== r[l] && (o[l] = r[l] ?? "normal");
  !!t.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const l of /* @__PURE__ */ new Set([...Object.keys(t.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    t.colors?.[l] !== r.colors?.[l] && i.push({ kind: "set_appearance", lane: { id: l }, color: r.colors?.[l] ?? "none" });
  return i;
}
function Ll(e, n) {
  const t = e.appearance ?? {}, r = t.borders === "strong" && t.headers === "strong", o = (l, u, d, y, g) => ({ id: "look:" + l, label: u, on: d, said: y + ". " + u + " now.", edit: { kind: "set_appearance", ...g } }), i = Object.keys(Wn);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", t.density ? "Cards: compact" : "Cards: roomy", !!t.density, t.density ? "Roomy cards" : "Compact cards", { density: t.density ? "normal" : "compact" }),
      o("lines", t.lines ? "Lines: on" : "Lines: off", !!t.lines, t.lines ? "No grid lines" : "Grid lines", { lines: !t.lines })
    ],
    swatches: n.flatMap((l) => {
      const u = e.lanes.find((g) => g.id === l)?.label ?? Rt[l], d = t.colors?.[l], y = i[i.indexOf(d) + 1];
      return u && (e.nest?.layout !== "matrix" || Rt[l]) ? [{
        key: l,
        now: d ?? null,
        swatch: d ? Wn[d] : "#ffffff",
        sentence: u + ": " + (d ?? "own color"),
        said: u + " in " + (y ?? "its own color") + ". Now " + (d ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: l }, color: y ?? "none" }
      }] : [];
    })
  };
}
function yn(e, n) {
  return e.cards.reduce((t, r) => t + (r.laneId === n ? r.points ?? 1 : 0), 0);
}
function Rs(e) {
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
    if (yn(e, l.id) > (l.capacity ?? 1 / 0)) throw new Error(`Release "${l.label}" exceeds its point budget.`);
  }
}
function ut(e, n, t) {
  if (t === n.laneId) return e;
  const r = new Map(e.lanes.map((A, I) => [A.id, I])), o = r.get(t);
  if (o === void 0) return null;
  const i = o < r.get(n.laneId), l = /* @__PURE__ */ new Set([n.id]), u = [n];
  for (; u.length; ) {
    const A = u.pop();
    for (const I of e.cards) {
      if (l.has(I.id)) continue;
      const S = r.get(I.laneId);
      (i ? S > o && A.dependsOn?.includes(I.id) : S < o && I.dependsOn?.includes(A.id)) && (l.add(I.id), u.push(I));
    }
  }
  if (e.cards.filter((A) => l.has(A.id)).some((A) => A.allowedLaneIds && !A.allowedLaneIds.includes(t))) return null;
  const y = { ...e, cards: e.cards.map((A) => l.has(A.id) ? { ...A, laneId: t } : A) }, g = e.lanes[o].capacity;
  return g !== void 0 && yn(y, t) > g ? null : y;
}
const $l = {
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
}, Ht = /* @__PURE__ */ new Map(), Ws = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet" };
function El(e) {
  Ht.set(e.kind, e);
}
function Ml(e) {
  return typeof e == "string" && Ht.has(e);
}
function kn(e, n) {
  const t = e.kind && e.kind !== "release-plan" ? Ht.get(e.kind) : void 0;
  return t ? "New " + t.newCard(e, n) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Oe(e) {
  const n = Ht.get(e);
  if (!n) throw new Error(`The ${Ws[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return n;
}
let Wt = null;
function Pl(e) {
  Wt = e;
}
function qs() {
  return Wt !== null;
}
function Ce() {
  if (!Wt) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return Wt;
}
const _ = (e) => "“" + e.replace(/[“”]/g, '"') + "”", wn = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], Pr = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Qo = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Yo = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), Nl = (e) => Qo(Yo(e)), js = [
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
], zs = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : js.indexOf(e.toLowerCase()), Ds = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function ci(e, n) {
  const t = /* @__PURE__ */ new Set(), r = (o) => {
    const i = Qo(o);
    i && t.add(i);
  };
  r(e), r(Yo(e));
  for (const o of [...t]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...t]) r(o.replace(new RegExp("^(?:" + n + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...t]) r(o.replace(new RegExp("\\s+(?:" + n + ")$", "i"), ""));
  return [...t];
}
const mo = "[^\\p{L}\\p{N}]", Nr = [
  (e, n) => e === n,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, n) => e.startsWith(n + " · "),
  (e, n) => n.length > 1 && new RegExp("^" + Pr(n) + "(?:$|" + mo + ")", "u").test(e),
  (e, n) => n.length > 2 && new RegExp("(?:^|" + mo + ")" + Pr(n) + "(?:$|" + mo + ")", "u").test(e)
], _r = ["first", "second", "third", "fourth", "fifth"];
function Fs(e, n, t) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + _r.join("|") + "|last)\\s+(?:" + t + ")|(?:" + t + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Qo(Yo(n)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? _r.indexOf(o) : zs(o) - 1;
  return e[i] ?? null;
}
function wo(e, n, t, r, o) {
  const i = ci(n, t);
  if (i.some((u) => Ds.test(u))) {
    const u = r && e.find((d) => d.id === r);
    return u ? { item: u, rank: 0 } : { pointing: !0 };
  }
  for (const u of i) {
    if (!u.startsWith("@")) continue;
    const d = e.find((y) => y.id === u.slice(1));
    if (d) return { item: d, rank: 0 };
  }
  for (const [u, d] of Nr.entries())
    for (const y of i) {
      const g = e.filter((A) => d(A.label.toLowerCase(), y.toLowerCase()));
      if (g.length === 1) return { item: g[0], rank: u };
      if (g.length > 1) return { several: g };
    }
  const l = o ? Fs(e, n, t) : null;
  return l ? { item: l, rank: Nr.length } : {};
}
class Et extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(n, t, r = []) {
    super(n), this.reason = t, this.candidates = r;
  }
}
function Co(e, n, t, r, o = !1) {
  return { find: (d) => {
    const y = wo(e, d, n, r, o);
    if (y.item) return y.item;
    const g = ci(d, n), A = g[g.length - 1];
    if (y.pointing) throw new Et("Select a " + t + " on the canvas first, or use its name.", "no-selection");
    if (y.several) {
      const S = [...new Set(y.several.map((m) => m.label))];
      throw new Et(S.length === 1 ? y.several.length + " " + t + "s are called " + _(S[0]) + ". Select the one you mean on the canvas and say “this " + t + "”." : "More than one " + t + " matches " + _(A) + ": " + wn(S.slice(0, 6).map(_)) + ". Use the whole name.", "ambiguous", y.several.map((m) => m.id));
    }
    const I = e.map((S) => S.label);
    throw new Et("There is no " + t + " called " + _(A) + " here." + (I.length && I.length <= 6 ? " The " + t + "s are " + wn(I.map(_)) + "." : I.length ? "" : " There are no " + t + "s yet."), "unknown", e.map((S) => S.id));
  }, attempt: (d) => wo(e, d, n, r, o).item ?? null, rank: (d) => wo(e, d, n, r, o).rank ?? 1 / 0 };
}
const ui = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"], ze = [...ui], Tn = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], fi = ui.slice(5);
function qt(e) {
  if (e.lanes[0]?.station) return "map";
  const n = re(e);
  return n || (e.kind === "release-plan" ? "release-plan" : vn(e) ?? "lanes");
}
const z = {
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
}, Oo = {
  "launch-plan": z.launchLanes,
  pipeline: z.pipelineLanes,
  budget: z.budgetLanes,
  "hiring-plan": z.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, ue = (e, n) => Object.fromEntries(ze.filter((t) => !e.includes(t)).map((t) => [t, n])), pe = (e, n, t = !1) => ({ type: "text", max: e, about: n, ...t && { optional: t } }), te = (e, n = !1) => ({ type: "ref", of: "lane", about: e, ...n && { optional: n } }), ae = (e) => ({ type: "ref", of: "card", about: e }), go = (e) => ({ map: e }), He = ue(["map"], z.notMap), je = (e, n = 1e9, t = 0, r = !1) => ({ type: "integer", min: t, max: n, about: e, ...r && { optional: r } }), To = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: pe(120, "The new name, 1 to 120 characters of plain text.") },
    boards: ze,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: te("The lane or step."), label: pe(80, "The new name, 1 to 80 characters of plain text.") },
    boards: ze,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: ae("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: ze,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: pe(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": z.releaseLanes, "customer-interviews": z.keepsLanes, "experiment-budget": z.keepsLanes, map: z.mapAddLane, ...Oo }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: te("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": z.releaseLanes, "customer-interviews": z.keepsLanes, "experiment-budget": z.keepsLanes, ...Oo }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: te("The lane or step it starts in."),
      label: pe(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: je("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: je("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: je("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...fi],
    refusals: { "release-plan": z.releaseCards, "customer-interviews": z.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: ae("The card or token.") },
    boards: ze,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: ae("The card or token."),
      lane: te("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." }
    },
    boards: ze,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: ae("The token.") },
    boards: ["map"],
    refusals: He
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: te("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: ze.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": z.launchLanes, budget: z.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: ae("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: Tn,
    refusals: { ...go(z.mapCardLanes), ...ue([...Tn, "map"], z.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: ae("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...ue(["release-plan", "lanes"], z.notPoints), map: z.mapPoints }
  },
  {
    kind: "set_weighing",
    summary: "On a board of columns, weigh one column against another (pros against cons): each card there counts its weight (1 to 5; a card with none counts 1) and the board says which way it leans. off: true stops weighing.",
    intent: !1,
    fields: {
      for: te("The column that counts for (Pros).", !0),
      against: te("The column that counts against (Cons).", !0),
      off: { type: "flag", optional: !0, about: "True to stop weighing (the cards keep their words; their weights are dropped)." }
    },
    boards: ["lanes"],
    refusals: ue(["lanes"], z.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: ae("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...ue(["release-plan"], z.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: ae("The card."),
      lane: te("The lane."),
      whenPresent: pe(160, "What it says when the card is there."),
      whenAbsent: pe(160, "What it says otherwise."),
      label: pe(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: Tn,
    refusals: { ...go(z.mapOutcome), ...ue([...Tn, "map"], z.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: ae("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: Tn,
    refusals: { ...go(z.mapOutcome), ...ue([...Tn, "map"], z.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: ze,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: te("The lane or step."), before: te("Present it just before this one.", !0), after: te("Present it just after this one.", !0) },
    boards: ze,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: te("The step it follows."), label: pe(80, "The new step’s name."), outcome: pe(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: He
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: te("The step it goes in front of."),
      from: te("Only the path from this step is taken over.", !0),
      label: pe(80, "The new step’s name."),
      outcome: pe(160, "What it says when a token arrives. Left out, its name.", !0)
    },
    boards: ["map"],
    refusals: He
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: te("Where the path starts."), to: te("Where it leads.") },
    boards: ["map"],
    refusals: He
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: te("Where the path starts."), to: te("Where it leads.") },
    boards: ["map"],
    refusals: He
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: te("The step."), outcome: pe(160, "What it says.") },
    boards: ["map"],
    refusals: He
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: te("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: He
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: te("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: He
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: te("The step."), alt: pe(240, "What the picture shows.") },
    boards: ["map"],
    refusals: He
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: ae("The card the line starts at."), to: ae("The card it points to."), label: pe(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: At()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: ae("One card."), to: ae("The other card.") },
    boards: ["lanes"],
    refusals: At()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: ae("The card."),
      note: pe(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: pe(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: At()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: ae("The card."), note: pe(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: At()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: ae("The task."),
      duration: je("Its days, 1 to 60.", 60, 1, !0),
      lag: je("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: ue(["launch-plan"], z.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: ae("The task that waits."), waitsOn: ae("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ue(["launch-plan"], z.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: ae("The task that waits."), waitsOn: ae("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ue(["launch-plan"], z.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: je("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: ue(["launch-plan"], z.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: ae("The deal or line item."), amount: je("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: ue(["pipeline", "budget"], z.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: je("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: ue(["pipeline"], z.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: te("The team giving."), to: te("The team receiving."), amount: je("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: ue(["budget"], z.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: je("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: ue(["budget"], z.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: ue(["lanes", "pipeline"], z.noRules)
  },
  {
    kind: "set_rule",
    summary: "Change a rule: on, severity, max (a limit) or to (a path).",
    intent: !1,
    fields: {
      rule: pe(64, "The rule id."),
      on: { type: "flag", optional: !0, about: "On or off." },
      severity: { type: "choice", values: ["refuse", "warn"], optional: !0, about: "refuse or warn." },
      max: { type: "integer", min: 1, max: 24, optional: !0, about: "A limit." },
      to: { type: "refs", of: "lane", min: 1, max: 4, optional: !0, about: "Where a path leads." },
      questions: { type: "list", max: 12, optional: !0, about: "An answer rule: how each question is graded, [{qid, type (single, multi, truefalse, order or match), keyRef, explain?}]. Never the answer." }
    },
    boards: ["lanes", "pipeline"],
    refusals: ue(["lanes", "pipeline"], z.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: pe(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: ue(["lanes", "pipeline"], z.noRules) },
  {
    kind: "set_quiz",
    summary: "Make a board of columns a knowledge check, or change its questions: practice or graded, the column answer chips start in (tray), and its questions, one per stage. Grade them with an answer rule; answers are kept apart from the board.",
    intent: !1,
    fields: {
      mode: { type: "choice", values: ["practice", "graded"], optional: !0, about: "practice: the board may warn while chips are placed; graded: it says nothing until the attempt is submitted." },
      tray: te("The column answer chips start in.", !0),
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
      emphasis: hn(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: hn(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: hn(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: hn(["normal", "large"], "Header text size."),
      fill: hn(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: hn(["normal", "compact"], "Card size."),
      lane: te("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: hn([...Object.keys(Wn), "none"], "With lane: its color, or none for its own.")
    },
    boards: ze,
    refusals: {}
  }
];
function hn(e, n) {
  return { type: "choice", values: e, optional: !0, about: n };
}
function At() {
  return { ...ue(["lanes"], z.businessLines), "release-plan": z.lines, "customer-interviews": z.lines, "experiment-budget": z.lines, map: z.lines };
}
const Bs = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", Rr = { kinds: ["capacity", "path", "gate", "bin", "answer"], keys: {
  // A knowledge check's answer rule: how each question is graded, never its answer (quiz.ts).
  questions: { type: "array", minItems: 1, maxItems: 12, items: {
    type: "object",
    required: ["qid", "type", "keyRef"],
    additionalProperties: !1,
    properties: { qid: { type: "string", maxLength: 64 }, type: { enum: ["single", "multi", "truefalse", "order", "match"] }, keyRef: { type: "string", maxLength: 64 }, explain: { type: "string", maxLength: 300 } }
  } }
} }, Hs = (e, n) => typeof e == "number" ? e : (n && e[n]) ?? e.default;
function Gs(e, n) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: Hs(e.max, n) }, e.nullable), description: e.about };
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
        kind: { enum: Rr.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: t,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: t,
        to: { type: "array", items: t, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: t,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: t,
        ...Rr.keys
      }, description: e.about };
  }
}
const hi = (e) => "optional" in e && e.optional === !0;
function _l(e) {
  const n = e ? qt(ne(e)) : void 0;
  return To.map((t) => {
    const r = Object.entries(t.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: t.summary,
      required: ["kind", ...r.filter(([, l]) => !hi(l)).map(([l]) => l)],
      properties: { kind: { const: t.kind }, ...Object.fromEntries(r.map(([l, u]) => [l, Gs(u, n)])) }
    }, i = { kind: t.kind, summary: t.summary, intent: t.intent, boards: [...t.boards], schema: o };
    if (n) {
      const l = t.kind === "set_card_points" && n === "lanes" && !e.weigh;
      i.accepted = t.boards.includes(n) && !l, i.accepted || (i.refusal = l ? z.notPoints : t.refusals[n]);
    }
    return i;
  });
}
const St = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function Us(e, n) {
  const t = !!e.lanes[0]?.station, r = Co(e.lanes, t ? St.step : St.lane, t ? "step" : "lane", n?.kind === "lane" ? n.id : void 0, !0), o = Co(e.cards, t ? St.token : St.card, t ? "token" : "card", n?.kind === "card" ? n.id : void 0);
  if (!t) return { lanes: r, cards: o };
  const i = e.cards.filter((u) => !u.free), l = (u) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(u.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(u.trim()) ? e.cards[0] : null;
  return { lanes: r, cards: {
    find: (u) => l(u) ?? o.find(u),
    attempt: (u) => l(u) ?? o.attempt(u),
    rank: (u) => l(u) ? 0 : o.rank(u)
  } };
}
class j {
  constructor(n, t, r = null, o, i, l) {
    this.reason = n, this.code = t, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = l;
  }
}
function jt(e, n) {
  return n === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function Wr(e) {
  delete e.weigh;
  for (const n of e.cards) delete n.points;
}
function X(e, n, t = null, r) {
  try {
    return ne(e);
  } catch (o) {
    throw new j(jt(o instanceof Error ? o.message : String(o), n), "refused", t, r);
  }
}
function Ks(e, n) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(n.fields, r)) return n.kind + " does not take " + r + ".";
  const t = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(n.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (hi(o)) continue;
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
function Js(e, n, t, r, o) {
  const i = structuredClone(e), l = t === "map", u = t === "release-plan", d = Us(i, r), y = { lane: l ? "step" : "lane", card: l ? "token" : "card" };
  function g(c, x, C, T, $ = null) {
    if (typeof C == "object") {
      const P = c.find((F) => F.id === C.id);
      if (!P) throw new j("That " + T + " is no longer on the workshop.", "gone", $);
      return P;
    }
    const O = c.find((P) => P.id === C);
    if (O) return O;
    try {
      return x.find(C);
    } catch (P) {
      if (!(P instanceof Et)) throw P;
      const F = P.reason === "ambiguous" ? "ambiguous_reference" : P.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new j(P.message, F, $, void 0, P.candidates.length ? P.candidates : void 0);
    }
  }
  const A = (c, x = null) => g(i.lanes, d.lanes, c, "lane", x), I = (c, x = null) => g(i.cards, d.cards, c, "card", x), S = (c) => {
    try {
      return A(c);
    } catch {
      return null;
    }
  }, m = (c, x, C = {}, T = !0) => ({ board: c, said: x, changed: T, ...C }), L = (c) => an(i, c), M = (c) => l ? "The presentation opens with " + _(c[0].label) + "." : "The presentation now runs " + c.map((x) => _(x.label)).join(", then ") + ".";
  if (n.kind === "add_rule" || n.kind === "set_rule" || n.kind === "remove_rule")
    return Ce().edit(i, n, o, {
      lane: (c) => A(c),
      card: (c) => I(c),
      done: (c, x, C) => m(c, x, C),
      refuse: (c, x = {}) => {
        throw new j(c, x.code ?? "refused", x.laneId ?? null, x.cardId);
      }
    });
  if (n.kind === "set_quiz") {
    const { kind: c, tray: x, ...C } = n;
    if (x === void 0 && !Object.keys(C).length) throw new j("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const T = i.quiz;
    if (!T && (x === void 0 || C.questions === void 0)) throw new j("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const $ = { mode: C.mode ?? T?.mode ?? "practice", tray: x === void 0 ? T.tray : A(x).id, questions: C.questions ?? T.questions }, O = X({ ...i, quiz: $ }, t), P = O.quiz.questions.length, F = JSON.stringify(O.quiz) !== JSON.stringify(T ?? null);
    return m(O, "The knowledge check has " + P + (P === 1 ? " question" : " questions") + ", " + (O.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, F);
  }
  if (n.kind === "set_appearance") {
    const { kind: c, lane: x, ...C } = n;
    if (!Object.keys(C).length) throw new j("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (C.color === void 0 != (x === void 0)) throw new j("A color is for one column: name the column and the color.", "invalid_edit");
    let T;
    if (x !== void 0) {
      const O = typeof x == "string" ? x.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", P = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(Rt).find(([B, Y]) => (typeof x == "object" ? x.id : O) === B || O === B.slice(2) || O === Y.toLowerCase()) : void 0, F = P ? null : A(x);
      T = P ? { key: P[0], label: P[1] } : { key: F.id, label: F.label };
    }
    const $ = _s(i, C, T);
    return m($.board, $.said, T && !T.key.startsWith("q-") ? { laneId: T.key } : {}, $.changed);
  }
  if (fi.includes(t)) {
    n.kind === "add_card" && qr(n, t, A(n.lane).id);
    const c = {
      card: (C) => I(C),
      lane: (C) => A(C),
      refuse: (C, T = {}) => {
        throw new j(C, T.code ?? "refused", T.laneId ?? null, T.cardId, void 0, T.limits);
      },
      settle: (C, T = null, $) => X(C, t, T, $),
      done: (C, T, $) => m(C, T, $),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, x = Oe(t).edit(i, n, c);
    if (x) return x;
  }
  switch (n.kind) {
    case "rename_workshop": {
      i.title = n.title;
      const c = X(i, t);
      return m(c, "Renamed the " + (l ? "map" : "workshop") + " to " + _(c.title) + ".");
    }
    case "rename_lane": {
      const c = A(n.lane), x = c.label;
      c.label = n.label;
      const C = X(i, t, c.id);
      return m(C, "Renamed " + _(x) + " to " + _(C.lanes.find((T) => T.id === c.id).label) + ".", { laneId: c.id });
    }
    case "rename_card": {
      const c = I(n.card), x = c.label;
      c.label = n.label;
      const C = X(i, t, c.laneId, c.id);
      return m(C, "Renamed " + _(x) + " to " + _(C.cards.find((T) => T.id === c.id).label) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new j("A workshop can have up to five lanes. Remove one first.", "refused");
      if (n.capacity !== void 0 && (!Number.isInteger(n.capacity) || n.capacity < 1 || n.capacity > 24))
        throw new j("A lane can hold from 1 to 24 cards.", "refused");
      let c;
      try {
        c = cl(i, { label: n.label, ...n.capacity !== void 0 && { capacity: n.capacity } });
      } catch (C) {
        throw new j(jt(C.message, t), "refused");
      }
      const x = c.lanes[c.lanes.length - 1];
      return m(c, "Added the lane " + _(x.label) + ".", { laneId: x.id });
    }
    case "remove_lane": {
      const c = A(n.lane), x = i.cards.filter((C) => C.laneId === c.id);
      if (l) {
        if (x.length) throw new j(_(x[0].label) + " is at " + _(c.label) + ". Move it to another step first.", "refused", c.id);
        if (i.lanes.length <= 2) throw new j("A map needs at least two steps.", "refused", c.id);
      } else {
        if (x.length) throw new j(_(c.label) + " holds " + x.length + (x.length === 1 ? " card" : " cards") + ". Move or remove " + (x.length === 1 ? "it" : "them") + " first.", "refused", c.id);
        if (i.lanes.length <= 2) throw new j("A workshop needs at least two columns.", "refused", c.id);
      }
      i.lanes = i.lanes.filter((C) => C !== c);
      for (const C of i.lanes) C.station && (C.station.next = C.station.next.filter((T) => T !== c.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((C) => C !== c.id));
      for (const C of i.cards) C.allowedLaneIds && (C.allowedLaneIds = C.allowedLaneIds.filter((T) => T !== c.id));
      return Ct(i, (C) => C.laneId === c.id), i.behaviour && (i.behaviour = Ce().dropLane(i.behaviour, c.id)), i.weigh && (i.weigh.for === c.id || i.weigh.against === c.id) && Wr(i), m(X(i, t), "Removed the " + y.lane + " " + _(c.label) + ".", { laneId: c.id });
    }
    case "add_card": {
      const c = A(n.lane);
      if (l) {
        if (n.allowedLanes !== void 0) throw new j(z.mapCardLanes, "not_on_this_board", c.id);
        if (n.free) {
          if (i.cards.length >= 24) throw new j("A workshop can have up to 24 cards. Remove one first.", "refused", c.id);
          const B = ft(i, "card");
          i.cards.push({ id: B, label: Jt(n.label?.trim() || kn(i)), laneId: c.id, free: !0 });
          const Y = X(i, t, c.id);
          return m(Y, "Added " + _(Y.cards.find((H) => H.id === B).label) + " to " + _(c.label) + ".", { laneId: c.id, cardId: B });
        }
        let $ = n.label;
        if ($ === void 0) {
          let B = i.cards.length + 1;
          for (; i.cards.some((Y) => Y.label === "Token " + B); ) B++;
          $ = "Token " + B;
        }
        const O = new Set([...i.lanes, ...i.cards].map((B) => B.id));
        let P = 1;
        for (; O.has("token-" + P); ) P++;
        i.cards.push({ id: "token-" + P, label: $, laneId: c.id });
        const F = X(i, t, c.id);
        return m(F, "Added " + _(F.cards[F.cards.length - 1].label) + " at " + _(c.label) + ".", { laneId: c.id, cardId: "token-" + P });
      }
      if (qr(n, t, c.id), i.cards.length >= 24) throw new j("A workshop can have up to 24 cards. Remove one first.", "refused", c.id);
      if (c.capacity !== void 0 && L(c.id) >= c.capacity)
        throw new j(_(c.label) + " is full: it holds " + c.capacity + (c.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", c.id);
      const x = n.allowedLanes && [...new Set(n.allowedLanes.map(($) => A($).id))];
      let C;
      try {
        C = ul(i, c.id, { label: n.label?.trim() || kn(i), ...x && { allowedLaneIds: x } });
      } catch ($) {
        throw new j(jt($.message, t), "refused", c.id);
      }
      const T = C.cards[C.cards.length - 1];
      return m(C, "Added " + (T.label ? _(T.label) : "an empty card") + " to " + _(c.label) + ".", { laneId: c.id, cardId: T.id });
    }
    case "remove_card": {
      const c = I(n.card);
      if (l && !c.free && i.cards.filter((x) => !x.free).length === 1) throw new j("A map needs at least one token.", "refused", c.laneId, c.id);
      if (u && i.cards.length === 1) throw new j("A release plan needs at least one feature.", "refused", c.laneId, c.id);
      if (t === "launch-plan" && i.cards.length === 1) throw new j("A launch plan needs at least one task.", "refused", c.laneId, c.id);
      i.cards = i.cards.filter((x) => x !== c);
      for (const x of i.cards)
        x.dependsOn?.includes(c.id) && (x.dependsOn = x.dependsOn.filter((C) => C !== c.id), x.dependsOn.length || delete x.dependsOn);
      return Ct(i, (x) => x.cardId === c.id), m(X(ll(i, c.id), t, c.laneId), "Removed the " + y.card + " " + _(c.label) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "move_card": {
      const c = typeof n.lane == "object" ? i.lanes.find((T) => T.id === n.lane.id) ?? null : S(n.lane), x = I(n.card, c?.id ?? null), C = A(n.lane, x.laneId);
      return J(x, C, n.override === !0);
    }
    case "advance_card": {
      const c = I(n.card), x = i.lanes.find((T) => T.id === c.laneId), C = x.station.next.map((T) => i.lanes.find(($) => $.id === T)).filter((T) => !!T);
      if (!C.length) throw new j(_(c.label) + " is at " + _(x.label) + ", and no path leads on from there.", "refused", x.id, c.id);
      if (C.length > 1)
        throw new j("From " + _(x.label) + " the path goes to " + C.map((T) => _(T.label)).join(" or ") + ". Say which, such as “Move " + c.label + " to " + C[0].label + "”.", "refused", x.id, c.id);
      return J(c, C[0]);
    }
    case "set_lane_capacity": {
      const c = A(n.lane), x = i.behaviour && Ce().setLimit(i, c.id, n.capacity, o);
      if (typeof x == "string") throw new j(x, "refused", c.id);
      if (x) return m(x, _(c.label) + (n.capacity === null ? " now holds any number of cards." : " now holds up to " + n.capacity + " cards."), { laneId: c.id });
      const C = l ? "token" : u ? "point" : "card";
      if (n.capacity === null)
        return delete c.capacity, m(X(i, t, c.id), l ? "Removed the limit at " + _(c.label) + "." : _(c.label) + " now holds any number of " + C + "s.", { laneId: c.id });
      const T = u ? 576 : 24;
      if (!Number.isInteger(n.capacity) || n.capacity < 1 || n.capacity > T)
        throw new j((l ? "A step" : "A lane") + " can hold from 1 to " + T + " " + C + "s.", "refused", c.id);
      const $ = u ? i.cards.reduce((O, P) => O + (P.laneId === c.id ? P.points ?? 1 : 0), 0) : L(c.id);
      if ($ > n.capacity)
        throw new j(_(c.label) + " already holds " + $ + " " + C + ($ === 1 ? "" : "s") + ". Move some " + (l ? "on" : "out") + " first, or choose a higher " + (u ? "budget" : "number") + ".", "refused", c.id);
      return c.capacity = n.capacity, m(X(i, t, c.id), _(c.label) + " now holds up to " + n.capacity + " " + C + (n.capacity === 1 ? "" : "s") + ".", { laneId: c.id });
    }
    case "set_card_lanes": {
      const c = I(n.card);
      if (n.lanes === null)
        return delete c.allowedLaneIds, m(X(i, t, c.laneId, c.id), _(c.label) + " can now go in any lane.", { laneId: c.laneId, cardId: c.id });
      const x = [...new Set(n.lanes.map((T) => A(T)))], C = i.lanes.find((T) => T.id === c.laneId);
      if (!x.includes(C)) throw new j(_(c.label) + " is in " + _(C.label) + " now. Include " + _(C.label) + ", or move the card first.", "refused", C.id, c.id);
      return c.allowedLaneIds = x.map((T) => T.id), m(X(i, t, c.laneId, c.id), _(c.label) + " can now go only in " + wn(x.map((T) => _(T.label))) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "set_weighing": {
      if (n.off) {
        if (n.for !== void 0 || n.against !== void 0) throw new j("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (Wr(i), m(X(i, t), "The board counts cards again: it no longer weighs one column against another.")) : m(i, "This board does not weigh its columns.", {}, !1);
      }
      if (n.for === void 0 || n.against === void 0) throw new j("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const c = A(n.for), x = A(n.against);
      if (c === x) throw new j("Weigh two different columns against each other.", "refused", c.id);
      return i.weigh?.for === c.id && i.weigh.against === x.id ? m(i, _(c.label) + " is already weighed against " + _(x.label) + ".", { laneId: c.id }, !1) : (i.weigh = { for: c.id, against: x.id }, m(X(i, t, c.id), "Weighing " + _(c.label) + " against " + _(x.label) + ": each card counts its weight (1 if it has none).", { laneId: c.id }));
    }
    case "set_card_points": {
      const c = I(n.card);
      if (t === "lanes") {
        if (!i.weigh) throw new j(z.notPoints, "not_on_this_board", c.laneId, c.id);
        if (!Number.isInteger(n.points) || n.points < 1 || n.points > lt) throw new j("A card weighs from 1 to " + lt + ".", "refused", c.laneId, c.id);
        const x = bi(c) === n.points && c.points !== void 0;
        return c.points = n.points, m(X(i, t, c.laneId, c.id), _(c.label) + " now weighs " + n.points + ".", { laneId: c.laneId, cardId: c.id }, !x);
      }
      if (!Number.isInteger(n.points) || n.points < 1 || n.points > 24) throw new j("A feature takes from 1 to 24 points.", "refused", c.laneId, c.id);
      return c.points = n.points, m(X(i, t, c.laneId, c.id), _(c.label) + " now takes " + n.points + (n.points === 1 ? " point." : " points."), { laneId: c.laneId, cardId: c.id });
    }
    case "set_card_dependencies": {
      const c = I(n.card), x = [...new Set(n.dependsOn.map((T) => I(T)))], C = { laneId: c.laneId, cardId: c.id };
      if (n.mode === "remove") {
        const T = x.filter(($) => c.dependsOn?.includes($.id));
        if (!T.length) throw new j(_(c.label) + " does not depend on " + wn(x.map(($) => _($.label))) + ".", "refused", c.laneId, c.id);
        return c.dependsOn = c.dependsOn.filter(($) => !T.some((O) => O.id === $)), c.dependsOn.length || delete c.dependsOn, m(X(i, t, c.laneId, c.id), _(c.label) + " no longer depends on " + wn(T.map(($) => _($.label))) + ".", C);
      }
      if (!x.length) {
        if (n.mode === "add") throw new j("Name the features " + _(c.label) + " depends on.", "refused", c.laneId, c.id);
        return delete c.dependsOn, m(X(i, t, c.laneId, c.id), _(c.label) + " no longer depends on anything.", C);
      }
      if (x.includes(c)) throw new j("A feature can’t depend on itself.", "refused", c.laneId, c.id);
      return c.dependsOn = [.../* @__PURE__ */ new Set([...n.mode === "add" ? c.dependsOn ?? [] : [], ...x.map((T) => T.id)])], m(X(i, t, c.laneId, c.id), _(c.label) + " now depends on " + wn(x.map((T) => _(T.label))) + ".", C);
    }
    case "set_outcome": {
      const c = I(n.card), x = A(n.lane), C = i.signals ?? (i.signals = []), T = n.label, $ = T === void 0 ? C.filter((B) => B.cardId === c.id && B.laneId === x.id) : C.filter((B) => B.cardId === c.id && B.label.toLowerCase() === T.toLowerCase());
      if (T !== void 0 && $.length > 1) throw new j("Two outcomes on this card have that name.", "refused", x.id, c.id);
      if (!$.length && C.length >= 24) throw new j("A workshop can have up to 24 outcomes. Remove one first.", "refused", x.id, c.id);
      let O = 1;
      for (; C.some((B) => B.id === "signal-" + O); ) O++;
      const F = { label: T ?? $[0]?.label ?? (c.label + " in " + x.label).slice(0, 80).trim(), cardId: c.id, laneId: x.id, whenPresent: n.whenPresent, whenAbsent: n.whenAbsent };
      return $.length ? Object.assign($[0], F) : C.push({ id: "signal-" + O, ...F }), m(X(i, t, x.id, c.id), "When " + _(c.label) + " is in " + _(x.label) + " the workshop says " + _(n.whenPresent) + ". Otherwise it says " + _(n.whenAbsent) + ".", { laneId: x.id, cardId: c.id });
    }
    case "remove_outcome": {
      const c = I(n.card), x = (i.signals ?? []).filter((C) => C.cardId === c.id);
      if (n.outcome === void 0) {
        if (!x.length) throw new j(_(c.label) + " has no outcome to remove.", "refused", c.laneId, c.id);
        Ct(i, (C) => C.cardId === c.id);
      } else {
        const C = g(x, Co(x, "outcomes?", "outcome"), n.outcome, "outcome", c.laneId);
        Ct(i, (T) => T.id === C.id);
      }
      return m(X(i, t, c.laneId, c.id), "Removed the outcome from " + _(c.label) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "set_presentation_order": {
      const c = n.lanes.map((x) => A(x));
      if (c.length !== i.lanes.length || new Set(c).size !== i.lanes.length) throw new j("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = c.map((x) => x.id), m(X(i, t), M(c));
    }
    case "present_lane": {
      if (n.before !== void 0 && n.after !== void 0) throw new j("Say before or after, not both.", "invalid_edit");
      const c = A(n.lane), x = n.before ?? n.after, C = x === void 0 ? void 0 : A(x);
      if (C && C.id === c.id) throw new j("Choose two different scenes.", "refused", c.id);
      const T = er(i).filter(($) => $.id !== c.id);
      return T.splice(C ? T.findIndex(($) => $.id === C.id) + (n.after !== void 0 ? 1 : 0) : 0, 0, c), i.presentationOrder = T.map(($) => $.id), m(X(i, t, c.id), M(T), { laneId: c.id });
    }
    case "add_station": {
      const c = A(n.from);
      let x;
      try {
        x = si(i, c.id, { label: n.label, outcome: n.outcome ?? n.label });
      } catch (T) {
        throw new j(T.message, "refused", c.id);
      }
      const C = x.lanes[x.lanes.length - 1];
      return m(x, "Added a path from " + _(c.label) + " to " + _(C.label) + ".", { laneId: C.id });
    }
    case "insert_station": {
      const c = A(n.before), x = n.from === void 0 ? void 0 : A(n.from), C = x ? [x] : i.lanes.filter((O) => O.station.next.includes(c.id));
      if (x && !x.station.next.includes(c.id))
        throw new j("There is no path from " + _(x.label) + " to " + _(c.label) + ". Try “Add " + n.label + " after " + x.label + "”.", "refused", x.id);
      if (!C.length) throw new j("Nothing leads to " + _(c.label) + " yet. Try “Add " + n.label + " after " + c.label + "”.", "refused", c.id);
      let T;
      try {
        T = si(i, C[0].id, { label: n.label, outcome: n.outcome ?? n.label });
      } catch (O) {
        throw new j(O.message, "refused", c.id);
      }
      const $ = T.lanes[T.lanes.length - 1];
      for (const O of T.lanes)
        C.some((P) => P.id === O.id) && (O.station.next = [...new Set(O.station.next.map((P) => P === c.id ? $.id : P))]);
      return $.station.next = [c.id], m(X(T, t, $.id), "Added " + _($.label) + " before " + _(c.label) + ".", { laneId: $.id });
    }
    case "connect_stations": {
      const c = A(n.from), x = A(n.to);
      if (c.id === x.id) throw new j("Connect two different steps.", "refused", c.id);
      return c.station.next.includes(x.id) ? m(i, _(c.label) + " already leads to " + _(x.label) + ".", { laneId: c.id }, !1) : (c.station.next.push(x.id), m(X(i, t, c.id), "Connected " + _(c.label) + " to " + _(x.label) + ".", { laneId: c.id }));
    }
    case "disconnect_stations": {
      const c = A(n.from), x = A(n.to);
      if (!c.station.next.includes(x.id)) throw new j("There is no path between " + _(c.label) + " and " + _(x.label) + ".", "refused", c.id);
      return c.station.next = c.station.next.filter((C) => C !== x.id), m(X(i, t, c.id), "Removed the path from " + _(c.label) + " to " + _(x.label) + ".", { laneId: c.id });
    }
    case "set_station_outcome": {
      const c = A(n.station);
      return c.station.outcome = n.outcome, m(X(i, t, c.id), "Changed what happens at " + _(c.label) + ".", { laneId: c.id });
    }
    case "set_station_position": {
      const c = A(n.station);
      return Object.assign(c.station, { column: n.column, row: n.row }), m(X(i, t, c.id), "Moved " + _(c.label) + " to column " + (n.column + 1) + ", row " + (n.row + 1) + ".", { laneId: c.id });
    }
    case "set_station_image": {
      const c = A(n.station);
      return n.image === null ? (delete c.station.image, m(X(i, t, c.id), "Removed the image at " + _(c.label) + ".", { laneId: c.id })) : (c.station.image = { src: n.image.src, alt: n.image.alt }, m(X(i, t, c.id), "Updated the image at " + _(c.label) + ".", { laneId: c.id }));
    }
    case "set_station_image_alt": {
      const c = A(n.station);
      if (!c.station.image) throw new j("Add a station image before changing its description.", "refused", c.id);
      return c.station.image.alt = n.alt, m(X(i, t, c.id), "Updated the image description at " + _(c.label) + ".", { laneId: c.id });
    }
    case "connect_cards":
    case "connect_note": {
      const c = I(n.card);
      let x = c.id, C, T;
      if (n.kind === "connect_cards") {
        const B = I(n.to, c.laneId);
        if (B.id === c.id) throw new j("A line joins two different cards.", "refused", c.laneId, c.id);
        C = B.id, T = _(B.label);
      } else {
        const B = n.note.trim();
        if (i.cards.some((Y) => Y.id === B) || i.lanes.some((Y) => Y.id === B))
          throw new j("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", c.laneId, c.id);
        C = B, T = "the note " + B, n.direction === "from_note" && ([x, C] = [C, x]);
      }
      const $ = Ji(i, x, C, n.label ? { label: n.label } : {}), O = at(i, $);
      if (O) throw new j(O, "refused", c.laneId, c.id);
      const P = _t(i, $), F = x === c.id;
      return m(
        P,
        F ? "Drew a line from " + _(c.label) + " to " + T + "." : "Drew a line from " + T + " to " + _(c.label) + ".",
        { laneId: c.laneId, cardId: c.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const c = I(n.card), x = n.kind === "disconnect_cards" ? I(n.to, c.laneId).id : n.note.trim(), C = n.kind === "disconnect_cards" ? _(i.cards.find((O) => O.id === x).label) : "the note " + x, T = (O) => O.parentId === c.id && O.childId === x || O.parentId === x && O.childId === c.id, $ = i.lines ?? [];
      return $.some(T) ? (i.lines = $.filter((O) => !T(O)), m(X(i, t, c.laneId, c.id), "Took away the line between " + _(c.label) + " and " + C + ".", { laneId: c.laneId, cardId: c.id })) : m(e, _(c.label) + " and " + C + " are not joined by a line.", { laneId: c.laneId, cardId: c.id }, !1);
    }
  }
  throw new j("This workshop does not take " + n.kind + ".", "not_on_this_board");
  function J(c, x, C = !1) {
    const T = { laneId: x.id, cardId: c.id };
    if (c.laneId === x.id)
      return m(e, _(c.label) + " is already " + (l ? "at " : "in ") + _(x.label) + ".", T, !1);
    const $ = gn(e, c.id, x.id);
    if (!$) {
      const O = Je(e, c.id, x.id) ?? "That move is not available.", P = ct(e, c.id, x.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (C && P) return m(X(P, t, x.id, c.id), "Moved " + _(c.label) + " to " + _(x.label) + " anyway. " + O, T);
      const F = new j(O, "refused", x.id, c.id);
      throw P && (F.overridable = !0), F;
    }
    return m(X($, t, x.id, c.id), "Moved " + _(c.label) + " to " + _(x.label) + ".", T);
  }
}
function qr(e, n, t) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(n === "launch-plan" || n === "hiring-plan" ? o !== "amount" && (o !== "band" || n === "hiring-plan") : (n === "pipeline" || n === "budget") && o === "amount"));
  if (r) throw new j(r === "amount" ? z.notAmounts : z.notTasks, "not_on_this_board", t);
}
function Ct(e, n) {
  e.signals && (e.signals = e.signals.filter((t) => !n(t)), e.signals.length || delete e.signals);
}
function _e(e, n, t = {}) {
  const r = (A) => ({ refused: { index: 0, kind: null, laneId: null, ...A } });
  let o;
  try {
    o = ne(e);
  } catch (A) {
    return r({ reason: "The workshop cannot be read: " + (A instanceof Error ? A.message : String(A)), code: "invalid_board" });
  }
  if (!Array.isArray(n) || n.length < 1 || n.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, l = [], u = [], d = { by: (t.actor?.by ?? "an agent").slice(0, 80), at: t.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: t.actor?.via ?? "exec" };
  for (const [A, I] of n.entries()) {
    const S = I?.kind, m = To.find(($) => $.kind === S);
    if (!I || typeof I != "object" || !m)
      return r({
        index: A,
        kind: typeof S == "string" ? S : null,
        code: "invalid_edit",
        reason: "There is no edit called " + _(String(S)) + ". The edits are " + wn(To.map(($) => $.kind)) + "."
      });
    const L = Ks(I, m);
    if (L) return r({ index: A, kind: m.kind, code: "invalid_edit", reason: L });
    const M = qt(o);
    if (!m.boards.includes(M))
      return r({ index: A, kind: m.kind, code: "not_on_this_board", reason: m.refusals[M] ?? "This workshop does not take " + m.kind + "." });
    const J = (I.kind === "move_card" || I.kind === "set_task" || I.kind === "nest_card" || I.kind === "place_tile") && I.override !== !0, c = ($, O) => {
      if (!J || $ !== "refused") return { reason: O };
      const P = _e(o, [{ ...I, override: !0 }], t);
      return "refused" in P ? { reason: O } : { reason: P.report.overrides?.[0]?.sentence ?? O, overridable: !0 };
    };
    let x;
    try {
      x = Js(o, I, M, t.selection, d);
    } catch ($) {
      if (!($ instanceof j)) throw $;
      const O = $.overridable ? { reason: $.reason, overridable: !0 } : c($.code, $.reason);
      return r({
        index: A,
        kind: m.kind,
        ...O,
        code: $.code,
        laneId: $.laneId,
        ...$.cardId && { cardId: $.cardId },
        ...$.candidates && { candidates: $.candidates },
        ...$.limits && { limits: $.limits }
      });
    }
    const C = o.behaviour && !Bs(m.kind) && m.kind !== "set_appearance" ? Ce().check(o, x.board) : null;
    if (C && "refused" in C)
      return r({ index: A, kind: m.kind, ...c("refused", C.refused.sentence), code: "refused", laneId: C.refused.laneId, cardId: C.refused.cardId });
    const T = Zs(o, x.board);
    if (T) return r({ index: A, kind: m.kind, reason: T, code: "not_on_this_board", laneId: x.laneId ?? null });
    if (I.override === !0)
      for (const $ of x.board.cards)
        $.override && Xa(o, $) && u.push({ index: A, cardId: $.id, laneId: $.laneId, fromLaneId: $.override.from, sentence: $.override.sentence });
    o = x.board, l.push({
      index: A,
      kind: m.kind,
      said: x.said,
      changed: x.changed ?? !0,
      ...x.laneId && { laneId: x.laneId },
      ...x.cardId && { cardId: x.cardId }
    });
  }
  const y = new Map(i.cards.map((A) => [A.id, A.laneId])), g = o.cards.flatMap((A) => {
    const I = y.get(A.id);
    return I === void 0 || I === A.laneId ? [] : [{ cardId: A.id, fromLaneId: I, toLaneId: A.laneId }];
  });
  return { workshop: o, report: { edits: l, movedCards: g, ...u.length && { overrides: u } } };
}
function Qs(e, n) {
  const t = re(e);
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
    const i = Oe(t).fixed?.(e, n);
    if (i) return i;
    const l = e.lanes.find((u) => {
      const d = n.lanes.find((y) => y.id === u.id);
      return u.floor !== d.floor || u.cap !== d.cap || u.capacity !== d.capacity;
    });
    if (l) return `${l.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return t === "launch-plan" && e.lanes.some((r) => r.capacity !== n.lanes.find((o) => o.id === r.id).capacity) ? z.launchLanes : t && Oe(t).fixed?.(e, n) || null;
}
const Ys = {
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
function Zs(e, n) {
  const t = ne(e), r = qt(t);
  let o;
  try {
    o = ne(n);
  } catch (d) {
    return jt(d instanceof Error ? d.message : String(d), r);
  }
  const i = qt(o), l = (d, y) => d.lanes.length === y.lanes.length && d.lanes.every((g) => y.lanes.some((A) => A.id === g.id)), u = (d, y) => d.lanes.every((g, A) => y.lanes[A]?.id === g.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return l(t, o) ? z.keepsCards : z.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !u(t, o)) return z.keepsOrder;
  if (re(t) && i === r && r !== "grid" && !(l(t, o) && u(t, o))) return Oo[r];
  if (re(t) && i === r) {
    const d = Qs(t, o);
    if (d) return d;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!l(t, o)) return z.releaseLanes;
    if (!u(t, o)) return z.releaseOrder;
    if (o.cards.some((d) => !t.cards.some((y) => y.id === d.id))) return z.releaseCards;
  }
  return r !== i ? "This board is a " + Ys[r] + ", and it stays one. Put another kind of workshop on a board of its own." : t.behaviour || o.behaviour ? Ce().replacement(t, o) : null;
}
const Vs = ["single", "multi", "truefalse", "order", "match"], Ue = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6 }), Xs = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, K = (e) => {
  throw new Error(e);
}, bn = (e, n) => e && typeof e == "object" && !Array.isArray(e) ? e : K(n), on = (e, n) => typeof e == "string" && Xs.test(e) ? e : K(n);
function Lo(e, n, t) {
  return typeof e != "string" || !e.trim() || e.trim().length > n ? K(t + " has 1 to " + n + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? K("Use plain text without control characters.") : e.trim();
}
const rn = (e, n, t) => {
  const r = Object.keys(e).find((o) => !n.includes(o));
  r && K(t + " does not take " + r + ".");
}, ea = (e) => e + (e % 10 === 1 && e % 100 !== 11 ? "st" : e % 10 === 2 && e % 100 !== 12 ? "nd" : e % 10 === 3 && e % 100 !== 13 ? "rd" : "th");
function na(e, n, t) {
  const r = bn(e, "A knowledge check’s questions are an object.");
  rn(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && K("A knowledge check is for practice or graded.");
  const o = on(r.tray, "Name the column answer chips start in.");
  n.includes(o) || K("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > Ue.questions) && K("A knowledge check has 1 to " + Ue.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = r.questions.map((d, y) => {
    const g = bn(d, "A question is an object.");
    rn(g, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const A = on(g.qid, "Question IDs are short alphanumeric slugs.");
    l.has(A) && K("Each question has its own ID."), l.add(A);
    const I = Lo(g.prompt, Ue.prompt, "Question " + (y + 1));
    (!Array.isArray(g.lanes) || g.lanes.length < 2 || g.lanes.length > 4) && K("Question " + (y + 1) + " has 2 to 4 columns to answer in.");
    const S = g.lanes.map((L) => on(L, "Name a question’s columns by their IDs."));
    new Set(S).size !== S.length && K("Question " + (y + 1) + " names each column once."), S.some((L) => !n.includes(L)) && K("Question " + (y + 1) + " names a column that is not on the board."), S.includes(o) && K("Answer chips start in " + o + ", so it is not a choice.");
    const m = { qid: A, prompt: I, lanes: S, cards: [] };
    return g.labels !== void 0 && ((!Array.isArray(g.labels) || g.labels.length !== S.length) && K("Question " + (y + 1) + " says what each of its columns says, one each."), m.labels = g.labels.map((L) => Lo(L, Ue.label, "A choice"))), (!Array.isArray(g.cards) || g.cards.length < 1 || g.cards.length > Ue.matchCards) && K("Question " + (y + 1) + " has 1 to " + Ue.matchCards + " answer chips."), m.cards = g.cards.map((L) => {
      const M = on(L, "Name a question’s answer chips by their IDs.");
      return t.includes(M) || K("Question " + (y + 1) + " names an answer chip that is not on the board."), i.has(M) && K("Each answer chip answers one question."), i.add(M), M;
    }), m;
  });
  return { mode: r.mode, tray: o, questions: u };
}
function Rl(e, n) {
  const t = n.quiz ?? K("Make the board a knowledge check first: it needs its questions.");
  (!Array.isArray(e) || e.length < 1 || e.length > Ue.questions) && K("An answer rule grades 1 to " + Ue.questions + " questions.");
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  return e.map((i) => {
    const l = bn(i, "A question is an object.");
    ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs"].some((L) => L in l) && K("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), rn(l, ["qid", "type", "keyRef", "explain"], "A question");
    const u = on(l.qid, "Question IDs are short alphanumeric slugs.");
    r.has(u) && K("The answer rule grades each question once."), r.add(u);
    const d = t.questions.find((L) => L.qid === u) ?? K("There is no question " + u + " on this board."), y = t.questions.indexOf(d) + 1;
    Vs.includes(l.type) || K("A question is single, multi, truefalse, order or match.");
    const g = l.type, A = d.cards.length, I = d.lanes.length;
    (g === "single" || g === "truefalse") && A !== 1 && K("Question " + y + " takes one answer, so it has one answer chip."), g === "truefalse" && I !== 2 && K("Question " + y + " is true or false, so it has two columns."), (g === "multi" || g === "order") && A !== I && K("Question " + y + " has one answer chip for each of its " + I + " columns.");
    const S = on(l.keyRef, "Name where a question’s answer is kept with a short slug.");
    o.has(S) && K("Each question keeps its answer under its own name."), o.add(S);
    const m = { qid: u, type: g, keyRef: S };
    return l.explain !== void 0 && (m.explain = Lo(l.explain, Ue.explain, "An explanation")), m;
  });
}
function pi(e, n, t) {
  const r = bn(t, "An answer is an object."), o = (d) => typeof d == "string" && e.lanes.includes(d) ? d : K("An answer names one of the question’s own columns."), i = (d) => typeof d == "string" && e.cards.includes(d) ? d : K("An answer names the question’s own answer chips.");
  if (n === "single" || n === "truefalse")
    return rn(r, ["lane"], "This answer"), { lane: o(r.lane) };
  if (n === "multi") {
    rn(r, ["lanes"], "This answer"), (!Array.isArray(r.lanes) || r.lanes.length < 1 || r.lanes.length > e.lanes.length) && K("A choose-all answer names 1 to " + e.lanes.length + " columns.");
    const d = r.lanes.map(o);
    return new Set(d).size !== d.length && K("Name each column once."), { lanes: d };
  }
  if (n === "order") {
    rn(r, ["order"], "This answer"), (!Array.isArray(r.order) || r.order.length !== e.cards.length) && K("An order answer lists every chip once, first to last.");
    const d = r.order.map(i);
    return new Set(d).size !== d.length && K("An order answer lists every chip once, first to last."), { order: d };
  }
  rn(r, ["pairs"], "This answer");
  const l = bn(r.pairs, "A match answer pairs every chip with a column.");
  Object.keys(l).length !== e.cards.length && K("A match answer pairs every chip with a column.");
  const u = {};
  for (const [d, y] of Object.entries(l)) u[i(d)] = o(y);
  return { pairs: u };
}
function Gt(e) {
  return e.behaviour?.rules.find((t) => t.kind === "answer") ?? null;
}
function Wl(e, n) {
  const t = bn(n, "The answers are an object, by keyRef."), r = Gt(e) ?? K("This board is not a knowledge check: it has no answer rule."), o = {};
  for (const [i, l] of Object.entries(t)) {
    const u = r.questions.find((y) => y.keyRef === i) ?? K("No question on this board keeps its answer under " + i + "."), d = e.quiz.questions.find((y) => y.qid === u.qid);
    o[i] = pi(d, u.type, l);
  }
  return o;
}
function mi(e, n) {
  const t = e.quiz ?? K("This board is not a knowledge check.");
  (!Array.isArray(n) || n.length > 24) && K("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return n.map((o) => {
    const i = bn(o, "A placement is an object.");
    rn(i, ["cardId", "laneId", "index"], "A placement");
    const l = on(i.cardId, "A placement names a chip by its ID."), u = on(i.laneId, "A placement names a column by its ID."), d = t.questions.find((g) => g.cards.includes(l)) ?? K("That chip is not an answer on this board.");
    r.has(l) && K("Place each chip once."), r.add(l), u !== t.tray && !d.lanes.includes(u) && K("That chip answers question " + (t.questions.indexOf(d) + 1) + ": put it in one of its columns.");
    const y = i.index === void 0 ? 0 : i.index;
    return (typeof y != "number" || !Number.isInteger(y) || y < 0 || y > 24) && K("A placement’s place is a whole number from 0 to 24."), { cardId: l, laneId: u, index: y };
  });
}
function ql(e, n) {
  const t = mi(e, n), r = new Map(t.map((d) => [d.cardId, d])), o = e.cards.map((d) => r.has(d.id) ? { ...d, laneId: r.get(d.id).laneId } : { ...d }), i = (d, y) => r.has(d.id) ? r.get(d.id).index : 25 + y, l = o.map((d, y) => ({ card: d, i: y, r: i(d, y) })), u = e.lanes.flatMap((d) => l.filter((y) => y.card.laneId === d.id).sort((y, g) => y.r - g.r || y.i - g.i).map((y) => y.card));
  return { ...e, cards: u };
}
function jl(e, n) {
  const t = e.quiz ?? K("This board is not a knowledge check."), r = t.questions.find((y) => y.qid === n) ?? K("There is no question " + n + " on this board."), o = /* @__PURE__ */ new Set([t.tray, ...r.lanes]), i = e.lanes.filter((y) => o.has(y.id)).map((y) => {
    const g = r.lanes.indexOf(y.id);
    return g >= 0 && r.labels ? { ...y, label: r.labels[g] } : { ...y };
  }), l = new Set(r.cards), u = Gt(e), d = e.behaviour && u ? { ...e.behaviour, rules: e.behaviour.rules.map((y) => y.id === u.id ? { ...y, questions: u.questions.filter((g) => g.qid === n) } : y) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((y) => l.has(y.id)).map((y) => ({ ...y })),
    quiz: { ...t, questions: [{ ...r }] },
    ...d && { behaviour: d }
  };
}
const st = (e, n, t = n + "s") => e + " " + (e === 1 ? n : t);
function zl(e, n, t) {
  const r = e.quiz ?? K("This board is not a knowledge check."), o = Gt(e) ?? K("This board is not a knowledge check: it has no answer rule."), i = mi(e, n), l = new Map(i.filter((d) => d.laneId !== r.tray).map((d) => [d.cardId, d.laneId])), u = o.questions.map((d) => {
    const y = r.questions.find((C) => C.qid === d.qid), g = r.questions.indexOf(y) + 1, A = t[d.keyRef] ?? K("Question " + g + " has no answer kept yet. Ask an editor to set it."), I = pi(y, d.type, A), S = {};
    let m = 0, L = 1, M = "";
    const J = y.cards.filter((C) => l.has(C));
    if (d.type === "single" || d.type === "truefalse") {
      const C = I.lane;
      for (const T of J) S[T] = l.get(T) === C;
      m = J.length && S[J[0]] ? 1 : 0, J.length || (M = "No answer yet.");
    } else if (d.type === "multi") {
      const C = new Set(I.lanes), T = new Set(J.map((P) => l.get(P)));
      L = y.lanes.length, m = y.lanes.filter((P) => T.has(P) === C.has(P)).length;
      for (const P of J) S[P] = C.has(l.get(P));
      const $ = [...C].filter((P) => !T.has(P)).length, O = [...T].filter((P) => !C.has(P)).length;
      m < L && (M = [O && st(O, "choice") + " should not be chosen", $ && st($, "more choice") + " to choose"].filter(Boolean).join(", ") + ".");
    } else if (d.type === "order") {
      const C = I.order;
      L = C.length, C.forEach((T, $) => {
        l.has(T) && (S[T] = l.get(T) === y.lanes[$], S[T] && (m += 1));
      }), m < L && (M = st(m, "chip") + " of " + L + " in the right place.");
    } else {
      const C = I.pairs;
      L = y.cards.length;
      for (const T of y.cards)
        l.has(T) && (S[T] = l.get(T) === C[T], S[T] && (m += 1));
      m < L && (M = st(m, "match", "matches") + " of " + L + " right.");
    }
    const c = m === L, x = [c ? "Question " + g + ": right." : "Question " + g + ": not quite. " + M, d.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    return { qid: d.qid, type: d.type, correct: c, points: m, max: L, sentence: x, marks: S };
  });
  return { score: u.reduce((d, y) => d + y.points, 0), max: u.reduce((d, y) => d + y.max, 0), perQuestion: u };
}
function Dl(e) {
  return e.score + " of " + e.max;
}
const jr = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function Fl(e, n) {
  const t = /* @__PURE__ */ new Map();
  for (const r of n.perQuestion) for (const [o, i] of Object.entries(r.marks)) t.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!t.has(r.id)) return r;
      const o = t.get(r.id) ? jr.right : jr.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
function Bl(e) {
  return "Grades " + st(e.questions.length, "question") + ". The answers are kept apart from the board.";
}
function Hl(e, n, t) {
  const r = e.quiz;
  if (!r || r.mode !== "practice" || t.to === r.tray) return null;
  const o = r.questions.find((g) => g.cards.includes(t.card.id));
  if (!o) return null;
  const i = r.questions.indexOf(o) + 1, l = o.lanes.indexOf(t.to);
  if (l < 0) return { sentence: "That chip answers question " + i + ". Put it in one of its own columns." };
  const u = o.labels?.[l] ?? e.lanes.find((g) => g.id === t.to)?.label ?? ea(l + 1), d = Gt(e)?.questions.find((g) => g.qid === o.qid), y = n.cards.filter((g) => g.id !== t.card.id && g.laneId === t.to && o.cards.includes(g.id));
  return d && (d.type === "order" || d.type === "single" || d.type === "truefalse") && y.length ? { sentence: u + " already holds an answer to question " + i + "." } : null;
}
const ta = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), $o = (e) => {
  const [n, t, r] = e.map(ta);
  return 0.2126 * n + 0.7152 * t + 0.0722 * r;
}, oa = (e, n) => {
  const [t, r] = [$o(e), $o(n)];
  return (Math.max(t, r) + 0.05) / (Math.min(t, r) + 0.05);
};
function wi(e) {
  const n = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!n) return;
  const t = n[1].match(/../g).map((o) => parseInt(o, 16));
  let r = t.map((o) => Math.round(o * 0.62));
  for (let o = 62; $o(t) >= 0.18 && o >= 20 && (r = t.map((i) => Math.round(i * o / 100)), !(oa(r, t) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const zr = Object.freeze({
  backgroundColor: po.sticky.style.backgroundColor,
  textColor: po.sticky.style.foregroundColor,
  borderColor: wi(po.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), Gl = "#fffdf6", ra = 48, Mn = 44, tt = 4, yo = 40, gi = 22, ia = 84, sa = (e) => Math.min(Mn, Math.max(gi, Math.ceil(e * 1.45) + 14)), yi = 98, aa = 88, la = (e) => !(e.kind || e.experience || e.lanes.some((n) => n.station));
function ki(e, n, t, r = 228, o = gi, i = !0) {
  if (!i) {
    const g = Math.min(r, t), A = n + yi - tt - o, I = { x: e + 8, y: n + 6, width: r, height: Math.max(yo, A - tt - (n + 6)) }, S = { x: e + 8 + Math.round((r - g) / 2), y: A, width: g, height: o };
    return { label: I, counter: S, strip: { x: e + 8, y: I.y + yo + tt, width: r, height: Mn } };
  }
  const l = { x: e + 8, y: n + 6, width: r - ra, height: yo }, u = l.y + l.height + tt, d = Math.min(ia, t), y = { x: e + 8 + r - Mn - tt - d, y: u + (Mn - o) / 2, width: d, height: o };
  return { label: l, counter: y, strip: { x: e + 8, y: u, width: r, height: Mn } };
}
function da(e, n, t, r) {
  for (let y = n; y > 11; y--) {
    const g = Math.max(1, Math.floor(t / (y * 0.55)));
    if (e.split(`
`).reduce((I, S) => I + Math.max(1, Math.ceil(S.length / g)), 0) * y * 1.3 <= r) return { text: e, fontSize: y };
  }
  const o = Math.min(n, 11), l = Math.max(1, Math.floor(t / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= l) return { text: e, fontSize: o };
  const u = e.slice(0, Math.max(1, l - 1)), d = u.lastIndexOf(" ");
  return { text: (d > l / 2 ? u.slice(0, d) : u).trimEnd() + "…", fontSize: o };
}
function Ul(e, n) {
  return e.x < n.x + n.width && n.x < e.x + e.width && e.y < n.y + n.height && n.y < e.y + e.height;
}
function ca(e, n, t) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: n, height: t, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), l = e.find((d) => d.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((d) => d.name === "caption-" + i) : void 0), u = l?.name.startsWith("lane-") ? e.find((d) => d.name === "caption-" + i && d.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...l && { label: r(l) }, ...u && { caption: r(u) } };
  }) };
}
const lt = 5, bi = (e) => e.points ?? 1;
function Eo(e, n) {
  return e.cards.reduce((t, r) => t + (r.laneId === n ? bi(r) : 0), 0);
}
function ua(e) {
  const n = e.weigh;
  if (!n) return null;
  const t = (d) => ({ laneId: d, label: e.lanes.find((y) => y.id === d)?.label ?? d, weight: Eo(e, d) }), r = t(n.for), o = t(n.against), i = r.weight - o.weight, l = i > 0 ? "for" : i < 0 ? "against" : "even", u = !r.weight && !o.weight ? "Nothing weighed yet" : l === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (l === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: l, score: i, words: u };
}
function fa(e) {
  const n = String(e ?? "").replace(/\s+/g, " ").trim(), t = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(n);
  if (!t || !t[1].trim()) return { label: n };
  const r = Number(t[2]);
  return r >= 1 && r <= lt ? { label: t[1].trim(), weight: r } : { label: n };
}
const Kl = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function Jl(e) {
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
function ha(e, n) {
  const t = e.panels.find((r) => r.id === n);
  return !!t && !e.hung.includes(n) && (t.after === null || e.hung.includes(t.after));
}
function Ql(e, n) {
  return ha(e, n) ? { ...e, hung: [...e.hung, n] } : e;
}
const vi = ["firstPrint", "secondPrint", "thirdPrint"], xi = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function Yl(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const n = e;
  if (n.kind !== void 0 && n.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (n.version !== 1) throw new Error("Unknown darkroom version.");
  if (n.route !== null && n.route !== "start" && n.route !== "opener") throw new Error("Unknown return path.");
  const t = { ...xi, route: n.route };
  for (const r of vi) {
    const o = n[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    t[r] = o.trim();
  }
  return t;
}
function Zl(e = new URLSearchParams()) {
  const n = { ...xi };
  for (const r of vi) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (n[r] = o);
  }
  const t = e.get("route");
  return (t === "start" || t === "opener") && (n.route = t), n;
}
function Vl(e) {
  const n = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + n;
}
function pa(e) {
  const n = { ...e };
  return e.xPos !== void 0 && n.x === void 0 && (n.x = e.xPos, delete n.xPos), e.yPos !== void 0 && n.y === void 0 && (n.y = e.yPos, delete n.yPos), e.foregroundColor !== void 0 && n.fontColor === void 0 && (n.fontColor = e.foregroundColor, delete n.foregroundColor), e.shapeHint !== void 0 && n.shape === void 0 && (n.shape = ga(e.shapeHint), delete n.shapeHint), e.svgString !== void 0 && n.svgContent === void 0 && (n.svgContent = e.svgString, delete n.svgString), e.blnStraight !== void 0 && (n.isStraightLine = e.blnStraight, delete n.blnStraight), wa(n), n;
}
function ma(e) {
  if (!e || typeof e != "object") return !1;
  const n = e;
  return n.width !== void 0 || n.height !== void 0;
}
function wa(e) {
  return e && ma(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function ko(e) {
  const n = { ...e };
  return n.xPos = e.x, n.yPos = e.y, n.foregroundColor = e.fontColor, e.shape && (n.shapeHint = e.shape), e.svgContent && (n.svgString = e.svgContent), n;
}
function ot(e) {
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
function ga(e) {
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
function Ot() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
const Pn = {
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
}, ya = "var(--slatebox-board-font, system-ui, sans-serif)", Mo = "http://www.w3.org/2000/svg", Dr = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function Ge(e, n, t) {
  const r = document.createElementNS(Mo, e);
  for (const [o, i] of Object.entries(n)) r.setAttribute(o, String(i));
  return t?.fill && (r.setAttribute("fill", Dr(t.fill)), r.style.setProperty("fill", t.fill)), t?.stroke && (r.setAttribute("stroke", Dr(t.stroke)), r.style.setProperty("stroke", t.stroke)), r;
}
function Nn(e, n, t, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, l = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const u = [];
  for (const d of n)
    if (d.t === "line")
      e.appendChild(Ge("line", {
        x1: d.x1,
        y1: d.y1,
        x2: d.x2,
        y2: d.y2,
        "stroke-width": d.width ?? 1,
        ...d.dash ? { "stroke-dasharray": d.dash } : {}
      }, { stroke: d.color }));
    else if (d.t === "rect")
      e.appendChild(Ge("rect", {
        x: d.x,
        y: d.y,
        width: Math.max(0, d.w),
        height: Math.max(0, d.h),
        rx: d.rx ?? 0,
        ...d.opacity !== void 0 ? { opacity: d.opacity } : {},
        ...d.role ? { "data-board-layer": d.role } : {}
      }, { fill: d.color }));
    else if (d.t === "text") {
      const y = Ge("text", {
        x: d.x,
        y: d.y,
        "font-size": d.size ?? 13,
        "text-anchor": d.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...d.bold ? { "font-weight": 600 } : {},
        ...d.role ? { "data-board-layer": d.role } : {},
        ...d.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: d.color, ...d.halo ? { stroke: d.halo } : {} });
      y.style.setProperty("font-family", ya), d.lines && d.lines.length > 1 ? d.lines.forEach((g, A) => {
        const I = Ge("tspan", { x: d.x, dy: A ? d.lineHeight ?? Math.round((d.size ?? 13) * 1.25) : 0 });
        I.textContent = A < d.lines.length - 1 ? g + " " : g, y.appendChild(I);
      }) : y.textContent = d.text, e.appendChild(y);
    } else {
      if (d.unlink && t) {
        const { cardId: y, waitsOn: g, label: A } = d.unlink, I = g + ">" + y, S = r?.armed === I, m = Ge("path", {
          d: d.d,
          fill: "none",
          "stroke-width": d.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": I,
          "aria-label": S ? A + ". " + (d.unlink.armed ?? "Tap again to remove it") + "." : A,
          role: "button",
          tabindex: 0,
          ...S ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: S ? Pn.refuse : "transparent" });
        let L = !1;
        m.addEventListener("pointerdown", (M) => {
          M.stopPropagation(), L = M.pointerType === "touch" || M.pointerType === "pen";
        }), m.addEventListener("click", (M) => {
          if (M.stopPropagation(), L && r && r.armed !== I) {
            r.arm(I);
            return;
          }
          r?.arm(null), t(y, g);
        }), m.addEventListener("keydown", (M) => {
          M.key !== "Enter" && M.key !== " " || (M.preventDefault(), M.stopPropagation(), t(y, g));
        }), m.addEventListener("focus", () => {
          m.style.setProperty("stroke", Pn.accept), m.setAttribute("opacity", "0.35");
        }), m.addEventListener("blur", () => {
          S || (m.style.setProperty("stroke", "transparent"), m.removeAttribute("opacity"));
        }), e.appendChild(m), u.push(m);
      } else if (d.pick && o) {
        const { key: y, label: g } = d.pick, A = Ge("path", {
          d: d.d,
          fill: "none",
          "stroke-width": d.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": y,
          "data-board-pick": "",
          "aria-label": g,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        A.addEventListener("pointerdown", (I) => I.stopPropagation()), A.addEventListener("click", (I) => {
          I.stopPropagation(), o(y);
        }), A.addEventListener("keydown", (I) => {
          I.key !== "Enter" && I.key !== " " || (I.preventDefault(), I.stopPropagation(), o(y));
        }), A.addEventListener("focus", () => {
          A.style.setProperty("stroke", Pn.accept), A.setAttribute("opacity", "0.35");
        }), A.addEventListener("blur", () => {
          A.style.setProperty("stroke", "transparent"), A.removeAttribute("opacity");
        }), e.appendChild(A), u.push(A);
      }
      if (e.appendChild(Ge(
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
        const { x: y, y: g, angle: A } = d.arrow;
        e.appendChild(Ge("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${y} ${g}) rotate(${A})`, "pointer-events": "none" }, { fill: d.color }));
      }
      if (d.unlink && r?.armed === d.unlink.waitsOn + ">" + d.unlink.cardId && d.arrow) {
        const y = d.arrow.note ?? { x: d.arrow.x - 6, y: d.arrow.y - 14 }, g = Ge("text", {
          x: y.x,
          y: y.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: Pn.refuse });
        g.textContent = d.unlink.armed ?? "Tap again to remove this link", e.appendChild(g);
      }
    }
  l && u.find((d) => d.getAttribute("data-board-link") === l)?.focus({ preventScroll: !0 });
}
function Fr(e) {
  for (let n = e.nextSibling; n; n = n.nextSibling)
    if (!(n instanceof Element && n.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function ka(e, n, t = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(Mo, "g");
  o.setAttribute("data-board-layer", ""), t.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(Mo, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let l = !1;
  const u = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !l && i.parentNode === r && Fr(i) && r.appendChild(i);
  }) : null;
  u?.observe(r, { childList: !0 });
  let d = null, y;
  const g = {
    armed: null,
    arm(I) {
      clearTimeout(y), g.armed = I, I && (y = setTimeout(() => g.arm(null), 5e3), d?.[2].announce?.(d[2].boardFocused && d[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), d && A.draw(...d);
    }
  }, A = {
    draw(I, S, m) {
      if (l || !r) return;
      d = [I, S, m];
      const { origin: L } = m, M = n(S ?? I, m, I), J = (C) => C.t === "text" && (C.role === "clamp" || C.role === "refusal") || C.t === "rect" && !!C.role?.startsWith("grip-");
      for (const C of [o, i])
        C.setAttribute("transform", `translate(${L.x} ${L.y})`), C.toggleAttribute("data-workshop-focused", !!m.boardFocused);
      Nn(o, M.filter((C) => !J(C)), m.onUnlink, g, m.onPick), Nn(i, M.filter(J));
      const c = m.above && m.above.parentNode === r ? m.above : null, x = c ? c.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== c) && r.insertBefore(o, x === o ? o.nextSibling : x), i.firstChild && (i.parentNode !== r || Fr(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      l = !0, u?.disconnect(), clearTimeout(y), o.remove(), i.remove();
    }
  };
  return A;
}
const me = {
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
}, Tt = (e, n) => e.lanes.find((t) => t.id === n)?.label ?? n, ba = (e) => e.replace(/\.$/, ""), va = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Zo(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return xa(e);
  const n = [], t = ua(e);
  t && n.push({ icon: "flag", text: t.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const l = i.severity === "warn" || void 0, u = (d) => n.push(l ? { ...d, warn: l } : d);
    if (i.kind === "bin" && i.lane) u({ icon: "bin", text: Tt(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) u({ icon: "gate", text: Tt(e, i.into) + " needs " + (i.needs ?? []).map((d) => va[d] ?? d).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) u({ icon: "step", text: "One column at a time", seams: r.slice(1).map((d, y) => [r[y], d]) });
      else {
        const d = i.from, y = i.to.filter((g) => Math.abs(r.indexOf(g) - r.indexOf(d)) === 1).map((g) => [d, g]);
        u({ icon: "oneway", text: Tt(e, d) + " → " + i.to.map((g) => Tt(e, g)).join(" or ") + " only", seams: y });
      }
  }
  return n;
}
function xa(e) {
  if (!qs()) return [];
  let n;
  try {
    n = Ce().lines(e);
  } catch {
    return [];
  }
  const t = [];
  for (const r of n) {
    const o = ba(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, l = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    t.push({ icon: l, text: Ia(o), ...i && { warn: i } });
  }
  return t;
}
function Ia(e) {
  const n = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(n) ? "Weekends skipped" : /^A slip pushes the/i.test(n) ? "A slip pushes what waits" : / is a hard line/i.test(n) ? "Hard line" : /^Every task ends by (.*)$/i.test(n) ? n.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(n) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(n) ? "One stage at a time" : /^A won deal needs an amount$/i.test(n) ? "Won needs an amount" : n.length > 46 ? n.slice(0, 44).replace(/\s+\S*$/, "") + "…" : n;
}
const Mt = (e, n, t = !1) => Math.ceil(e.length * n * (t ? 0.58 : 0.52));
function Ii(e, n, t, r, o = 12) {
  const i = o / 12, l = (d) => d.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (y, g, A) => `A${+g * i} ${+A * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (y, g, A) => `${+(n + +g * i).toFixed(1)},${+(t + +A * i).toFixed(1)}`), u = (d, y = 1.6) => ({ t: "path", d: l(d), color: r, width: y * i });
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
const Vo = (e, n, t, r, o) => `M${e + o},${n} H${e + t - o} A${o},${o} 0 0 1 ${e + t},${n + o} V${n + r - o} A${o},${o} 0 0 1 ${e + t - o},${n + r} H${e + o} A${o},${o} 0 0 1 ${e},${n + r - o} V${n + o} A${o},${o} 0 0 1 ${e + o},${n} Z`;
function zt(e, n, t = !1) {
  return Math.round(10 * n + (e.icon ? 17 * n : 0) + Mt(e.text, 13 * n, t) + 10 * n);
}
function Lt(e, n, t, r, o = {}) {
  const i = 24 * r, l = 10 * r, u = t.icon ? 17 * r : 0, d = zt(t, r, o.bold), y = o.ink ?? me.chipInk, g = [{
    t: "path",
    d: Vo(e, n, d, i, i / 2),
    color: t.warn ? me.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? me.chip,
    ...t.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  return t.icon && g.push(...Ii(t.icon, e + l, n + 6 * r, y, 12 * r)), g.push({ t: "text", x: e + l + u, y: n + 16.5 * r, text: t.text, color: y, size: 13 * r, role: o.role ?? "legend", ...o.bold && { bold: !0 } }), g;
}
function Br(e, n, t, r) {
  return [
    { t: "path", d: Vo(n - 11, t - 11, 22, 22, 11), color: me.badgeLine, width: 1, fill: me.badge, role: r },
    ...Ii(e, n - 6, t - 6, me.badgeInk)
  ];
}
const Aa = "Preview · not added yet", Ai = 6, Sa = 2.5, Po = (e) => Math.round(Math.min(Ai, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, Pt = (e, n = !1, t = 1) => Math.max(t, (n ? 40 / 24 : 1) / (e > 0 ? e : 1));
function Si(e, n, t = {}) {
  const r = n.x ?? 0, o = n.y ?? 0, i = Math.min(Ai, Math.max(1, t.scale ?? 1)), l = i > Sa ? [] : Zo(e), u = 18 * i, d = 30 * i, y = (O, P) => {
    const F = (t.narrow && P <= 1 ? n.width : Math.max(n.width, t.room ?? 0)) - 4;
    if (Mt(O, 18 * P, !0) <= F) return O;
    const B = Math.max(3, Math.floor(F / (18 * P * 0.58)) - 1);
    return O.slice(0, B).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, g = y(e.title, i), A = Math.max(n.width, t.narrow ? 0 : Math.min(640, n.width + 120)), I = [], S = [2 + Mt(y(e.title, 1), 18, !0) + 14];
  t.narrow && l.length && (S[0] = 1 / 0, S.push(2));
  for (const O of l) {
    const P = zt(O, 1);
    let F = S.findIndex((B) => B + P <= A);
    F < 0 && (S.push(2), F = S.length - 1), I.push({ x: S[F], row: F, item: O, width: P }), S[F] += P + 6;
  }
  const m = I.map((O) => ({ x: r + Math.round(O.x * i), row: O.row, item: O.item, width: zt(O.item, i) })), L = Math.max(1, ...m.map((O) => O.row + 1)), M = o - 14 * i - L * d, J = !!(t.focused || t.draft), c = t.narrow ? 8 : 16, x = J ? { x: r - c, y: M - 18 * i, width: n.width + 2 * c, height: o + n.height + c - (M - 18 * i) } : null, C = Math.max(i, t.tagScale ?? i), T = x ? x.y - 12 * C : M, $ = r + 2 + Mt(g, u, !0);
  return { k: i, tagK: C, legend: l, placed: m, rows: L, title: g, titleY: M, titleSize: u, titleRight: $, rowH: d, frame: x, top: T };
}
function No(e, n, t = {}) {
  const r = Si(e, n, t), o = r.frame, i = Math.max(n.width, r.titleRight, ...r.placed.map((g) => g.x + g.width)), l = o ? o.x : 0, u = r.top, d = Math.max(o ? o.x + o.width : n.width, i), y = o ? o.y + o.height : n.height;
  return { x: l, y: u, width: d - l, height: y - u };
}
function Hr(e, n, t = {}) {
  const { k: r, tagK: o, placed: i, title: l, titleY: u, titleSize: d, rowH: y, frame: g } = Si(e, n, t), A = n.x ?? 0, I = [];
  if (g) {
    const S = Vo(g.x, g.y, g.width, g.height, 18);
    t.focused && I.push({ t: "path", d: S, color: me.focus, width: 12, strokeOpacity: 0.1, fill: me.focusTint, role: "focus-glow" }), I.push({
      t: "path",
      d: S,
      color: t.focused ? me.focus : me.preview,
      width: 2,
      ...!t.focused && { dash: "8 6" },
      role: t.focused ? "focus-frame" : "draft-frame"
    });
  }
  I.push({ t: "text", x: A + 2, y: u + 19 * r, text: l, color: me.title, size: d, bold: !0, role: "board-title" });
  for (const S of i) I.push(...Lt(S.x, u + S.row * y + 2 * r, S.item, r));
  if (g) {
    const S = g.y - 12 * o;
    if (t.focused) {
      const m = { text: "Editing" };
      I.push(...Lt(g.x + 18, S, m, o, { fill: me.focus, ink: me.focusInk, bold: !0, role: "focus-tag" })), I.push(...Lt(
        g.x + 18 + zt(m, o, !0) + 6 * o,
        S,
        { text: "Done" },
        o,
        { fill: me.halo, ink: me.focus, line: me.focus, bold: !0, role: "focus-done" }
      ));
    } else
      I.push(...Lt(g.x + 18, S, { text: Aa }, o, { fill: me.previewFill, ink: me.previewInk, bold: !0, role: "draft-tag" }));
  }
  return I;
}
function Gr(e, n = {}) {
  const t = n.places;
  if (!t?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => t.find((l) => l.laneId === i);
  for (const i of Zo(e)) {
    const l = i.lane ? o(i.lane) : void 0;
    if (l) {
      const { label: u, strip: d } = ki(l.x, l.y, 0);
      r.push(...Br(i.icon, u.x + Mn / 2, d.y + d.height / 2, "badge-" + i.lane));
    }
    for (const [u, d] of i.seams ?? []) {
      const y = o(u), g = o(d);
      !y || !g || y.row !== g.row || r.push(...Br(i.icon, (y.x + y.width + g.x) / 2, y.y + yi + aa / 2, "seam-" + u + ">" + d));
    }
  }
  return r;
}
function Ca(e) {
  const n = Zo(e).map((t) => t.text);
  return n.length ? e.title + ": " + n.join(", ") : e.title;
}
const Xl = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, Ur = "http://www.w3.org/2000/svg";
function Kr(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function Oa(e) {
  const n = e?.canvas?.node, t = typeof document < "u" ? document.createElementNS(Ur, "g") : null, r = typeof document < "u" ? document.createElementNS(Ur, "g") : null;
  for (const g of [t, r])
    g?.setAttribute("data-board-chrome", ""), g?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const l = (g) => ({ layout: g.layout, focused: g.focused, draft: g.draft, scale: g.scale, tagScale: g.tagScale, narrow: g.narrow, places: g.places, room: g.room }), u = (g, A) => {
    const I = No(g.board, g.size, A);
    return { x: g.origin.x + I.x, y: g.origin.y + I.y, width: I.width, height: I.height };
  }, d = (g) => ({ ...l(g), focused: !1, draft: !1, scale: 1, tagScale: 1 }), y = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(g) {
      if (!i) return null;
      const A = Po(g);
      return u(i, { ...l(i), scale: A, tagScale: Pt(g, !!(i.narrow && !i.draft), A) });
    },
    plainBox() {
      return i ? u(i, d(i)) : null;
    },
    paintPlain(g, A) {
      if (!i) return;
      const I = d(i);
      g.removeAttribute("data-workshop-focused"), Nn(g, Hr(i.board, { width: i.size.width, height: i.size.height }, I)), A && (A.removeAttribute("data-workshop-focused"), Nn(A, Gr(i.board, I)));
    }
  };
  return Kr(e).add(y), {
    draw(g) {
      if (o || !n || !t || !r) return;
      i = g;
      const A = l(g);
      for (const m of [t, r])
        m.setAttribute("transform", `translate(${g.origin.x} ${g.origin.y})`), m.toggleAttribute("data-workshop-focused", !!g.focused), m.toggleAttribute("data-workshop-draft", !!g.draft), m.setAttribute("data-board-scope", g.scope ?? "main");
      t.setAttribute("role", "group"), t.setAttribute("aria-label", Ca(g.board)), Nn(t, Hr(g.board, { width: g.size.width, height: g.size.height }, A)), Nn(r, Gr(g.board, A));
      const I = t.querySelector('[data-board-layer="focus-done-box"]');
      if (I && g.onDone) {
        const m = g.onDone;
        I.setAttribute("role", "button"), I.setAttribute("tabindex", "0"), I.setAttribute("aria-label", "Done changing " + g.board.title), I.setAttribute("pointer-events", "all"), I.setAttribute("cursor", "pointer"), I.addEventListener("pointerdown", (L) => L.stopPropagation()), I.addEventListener("click", (L) => {
          L.stopPropagation(), m();
        }), I.addEventListener("keydown", (L) => {
          const M = L.key;
          M !== "Enter" && M !== " " || (L.preventDefault(), L.stopPropagation(), m());
        });
      }
      const S = g.under && g.under.parentNode === n ? g.under : null;
      S ? t.nextSibling !== S && n.insertBefore(t, S) : t.parentNode !== n && n.insertBefore(t, n.firstChild), r.firstChild ? n.lastChild !== r && n.appendChild(r) : r.parentNode && r.remove();
    },
    destroy() {
      o = !0, Kr(e).delete(y), t?.remove(), r?.remove();
    }
  };
}
const _o = "handle-_link-", Ro = "handle-_route-", dt = 40, Ci = 44;
function bo(e) {
  const n = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(dt, Math.ceil(Ci / n)));
}
function Oi(e) {
  if (e.startsWith(_o)) return { kind: "link", from: e.slice(_o.length) };
  if (e.startsWith(Ro)) {
    const [n, t] = e.slice(Ro.length).split("~");
    return n && t ? { kind: "route", from: n, to: t } : null;
  }
  return null;
}
const Ti = (e) => !!e.lanes[0]?.station, sn = (e, n) => e.lanes.find((t) => t.id === n)?.label ?? n;
function Xo(e) {
  const { places: n } = Ke(e);
  return new Map(n.map((t) => [t.laneId, { x: t.x + 2, y: t.y, width: t.width - 4, height: t.height }]));
}
function Jr(e, n, t = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = n.x - r, l = n.y - o, u = i ? e.width / 2 / Math.abs(i) : 1 / 0, d = l ? e.height / 2 / Math.abs(l) : 1 / 0, y = Math.min(u, d), g = Math.hypot(i, l) || 1;
  return { x: r + i * y + i / g * t, y: o + l * y + l / g * t };
}
function Li(e) {
  if (!Ti(e)) return [];
  const n = Xo(e), t = [];
  for (const r of e.lanes) {
    const o = n.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const l = n.get(i);
        if (!l) continue;
        const u = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, d = { x: l.x + l.width / 2, y: l.y + l.height / 2 }, y = Jr(o, d, -8), g = Jr(l, u, -8);
        t.push({ key: r.id + ">" + i, from: r.id, to: i, x1: y.x, y1: y.y, x2: g.x, y2: g.y });
      }
  }
  return t;
}
function Ta(e, n) {
  for (const [t, r] of Xo(e))
    if (n.x >= r.x && n.x <= r.x + r.width && n.y >= r.y && n.y <= r.y + r.height) return t;
  return null;
}
function $i(e, n, t = dt) {
  if (!Ti(e)) return [];
  const r = Xo(e), o = t / dt, i = (u, d, y, g, A) => ({ options: {
    id: u,
    name: g,
    text: A ? "+" : "",
    xPos: n.x + d - t / 2,
    yPos: n.y + y - t / 2,
    width: t,
    height: t,
    shapeHint: "rectangle",
    vectorPath: mn(t, t, t / 2),
    backgroundColor: A ? "#2f5fd0" : "#fffef8",
    foregroundColor: A ? "#ffffff" : "#2f5fd0",
    borderColor: A ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), l = [];
  for (const u of e.lanes) {
    const d = r.get(u.id);
    d && l.push(i(_o + u.id, d.x + d.width, d.y + d.height, "Draw a path from " + u.label, !0));
  }
  for (const u of Li(e))
    l.push(i(Ro + u.from + "~" + u.to, u.x2, u.y2, "End of the path from " + sn(e, u.from) + " to " + sn(e, u.to), !1));
  return l;
}
function La(e, n) {
  const t = Oi(n);
  return t ? t.kind === "link" ? `Draw a path from ${sn(e, t.from)}: drag it onto another step.` : `End of the path from ${sn(e, t.from)} to ${sn(e, t.to)}: drag it onto another step to move the path there.` : null;
}
function $a(e, n, t) {
  if (t === null || n.kind === "route" && t === n.to) return { next: e };
  const r = e.lanes.find((l) => l.id === n.from);
  if (!r?.station || !e.lanes.some((l) => l.id === t)) return { next: e };
  if (t === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(t)) return { next: null, refusal: `${r.label} already leads to ${sn(e, t)}.` };
  const o = n.kind === "route" ? r.station.next.filter((l) => l !== n.to) : r.station.next, i = e.lanes.map((l) => l.id === r.id ? { ...l, station: { ...l.station, next: [...o, t] } } : l);
  return { next: { ...e, lanes: i } };
}
function Ea(e, n) {
  const t = [], r = [];
  for (const o of n.lanes) {
    const i = e.lanes.find((u) => u.id === o.id)?.station?.next ?? [], l = o.station?.next ?? [];
    for (const u of i) l.includes(u) || t.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: u } });
    for (const u of l) i.includes(u) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: u } });
  }
  return [...t, ...r];
}
function Ma(e, n) {
  const t = [], r = !!n.boardFocused, o = n.gripSize ?? dt, i = Math.max(24, o * Ci / dt);
  for (const l of Li(e)) {
    const u = sn(e, l.from) + " to " + sn(e, l.to), d = `M ${l.x1} ${l.y1} L ${l.x2} ${l.y2}`, y = !r && n.picked === l.key;
    t.push(r ? { t: "path", d, color: "transparent", width: 3, hit: i, unlink: { cardId: l.to, waitsOn: l.from, label: "Remove the path from " + u, armed: "Tap again to remove this path" } } : { t: "path", d, color: y ? Pn.accept : "transparent", width: y ? 5 : 3, hit: i, pick: { key: l.key, label: "Path from " + u + (y ? ", selected" : "") } });
  }
  if (n.clamp) {
    const l = $i(e, { x: 0, y: 0 }, o).find((y) => y.options.id === n.clamp.name)?.options, u = l ? l.xPos + o + 6 : 0, d = l ? l.yPos + o / 2 + 5 : 0;
    t.push({ t: "text", x: u, y: d, text: n.clamp.text, color: Pn.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return t;
}
let Ei = null;
const Wo = /* @__PURE__ */ new Set();
function ed(e) {
  Ei = e;
  for (const n of Wo) n();
}
const Qr = "#1f7a5c", Yr = "#5b9a85", vo = "#c2410c", Pa = "#a8761b", Na = {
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
}, _a = { canMove: !1, canSelect: !1 }, xo = "A card's line joins notes and cards on its own board.", rt = /* @__PURE__ */ new WeakMap();
function Ra(e) {
  const n = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return n ? { kind: n[1], key: n[2] } : null;
}
function nd(e, n, t = {}) {
  const r = ht(t.scope);
  let o = ne(n);
  const i = t.kit, l = (s) => !!re(s) && !i;
  if (l(o) && !t.readOnly && !t.draft && !t.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const u = i?.layer(e) ?? (o.lanes[0]?.station ? ka(e, Ma) : void 0), d = t.chrome === !1 ? null : Oa(e);
  let y = 1, g = 1, A = null, I = null, S = /* @__PURE__ */ new Set(), m = null, L = null;
  const M = !!t.draft, J = !!t.still;
  let c = !!t.readOnly || M || J;
  const x = !!t.answering, C = (s) => !!o.quiz?.questions.some((a) => a.cards.includes(s));
  let T = c || l(o), $ = !1;
  const O = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map(), F = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map(), Y = /* @__PURE__ */ new Map();
  let H = null, V = null, $e = null, we = null, le = null;
  const Ye = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new Map(), Ie = /* @__PURE__ */ new Map();
  let de = null, ge = null;
  function ln(s, a) {
    ge && clearTimeout(ge.timer), ge = { name: s, reason: a, timer: setTimeout(() => {
      ge = null, $ || D(L ?? o);
    }, 3e3) };
  }
  let Te = Promise.resolve(), We = null, ce = Vr(t.layout), ye = ce;
  const ve = { ...t.style };
  let Ae = /* @__PURE__ */ new Map(), xn = /* @__PURE__ */ new Set(), sr = null, Me = !1, pt = t.controls ?? "off", dn = null, Zt = null;
  const ar = () => Cn();
  Wo.add(ar);
  let Fn = bo(1), mt = null, Bn = null, cn = null, wt = !1;
  const xe = /* @__PURE__ */ new Map();
  Be(o);
  const Z = t.origin ? { x: t.origin.x, y: t.origin.y } : qa(e), gt = r ? r + ":" : "", Le = (s) => Y.get(s) ?? (gt ? s.startsWith(gt) ? s.slice(gt.length) : null : s), lr = (s) => ke(s)?.kind === "column" && !/^column-q-/.test(Le(s) ?? ""), ke = (s) => {
    const a = Le(s);
    return a === null ? null : Ra(a);
  };
  function fe(s) {
    const a = B.get(s);
    if (a) return a;
    const f = gt + s;
    if (O.has(f) && !Y.has(f) || !e.nodes.one?.(f)) return f;
    const p = es(f, (w) => !!e.nodes.one?.(w) || Y.has(w));
    return B.set(s, p), Y.set(p, s), console.warn(`WORKSHOP: the slate already has a note named "${f}". It stays the slate's own; the workshop draws its note as "${p}".`), p;
  }
  function Hn(s, a = 1) {
    let f = [];
    try {
      f = t.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", p);
    }
    return f.length ? gl(s, f, a) : { x: s.x, y: s.y };
  }
  function os(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = t.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", h);
    }
    const { width: f, height: p } = i ? i.places(o, ce) : Be(o);
    let w = 1 / 0;
    for (const h of a)
      [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.x >= Z.x + f && h.y < Z.y + p && h.y + h.height > Z.y && (w = Math.min(w, h.x - 32 - Z.x));
    return Number.isFinite(w) ? { ...s, maxWidth: w } : s;
  }
  function rs(s) {
    let a = [];
    try {
      a = t.avoid?.() ?? [];
    } catch (f) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", f);
    }
    return a.some((f) => [f.x, f.y, f.width, f.height].every(Number.isFinite) && s.x < f.x + f.width && s.x + s.width > f.x && s.y < f.y + f.height && s.y + s.height > f.y);
  }
  function is(s, a) {
    const f = [...rt.get(e) ?? []].filter((b) => b !== Xt);
    if (!f.length) return null;
    const { id: p, note: w } = xr(s, a), h = { id: p, options: w }, k = So(o, s).some((b) => o.cards.some((v) => v.id !== s && (v.id === b.parentId || v.id === b.childId)));
    for (const b of f) {
      let v = null;
      try {
        v = b.verdict(h, a);
      } catch (E) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", E);
      }
      if (v) return { board: b, ...v, reason: k ? xo : v.reason };
    }
    return null;
  }
  function ss(s, a, f, p) {
    const { added: w, answer: h } = bt(a, f, "", !0), k = Hn(f), b = () => {
      if (!w || e.nodes.one(w.id) !== w) return;
      let v;
      try {
        v = s.take(w, p, k);
      } catch (W) {
        console.warn("WORKSHOP: another board could not take the card", W);
      }
      if (v === "taken") return;
      const E = Math.round(k.x), N = Math.round(k.y);
      w.position?.(E, N, () => e.updateSelectionResizeRotate?.(), void 0, Ot() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [ko({ ...w.options, x: E, y: N })] });
    };
    !h || typeof h.then != "function" ? b() : h.then((v) => {
      v === !0 && !$ && b();
    }, () => {
    });
  }
  const qe = {
    governs(s) {
      if (O.get(s.id) !== s) return null;
      const a = ke(s.id)?.kind;
      return a === "card" && x ? { canMove: !T && C(ke(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : a === "card" ? { canMove: !T, canEditText: !T && !L && o.kind !== "release-plan", canConnect: Qn() } : a === "lane" ? { canMove: !1, canEditText: !T && !L && !x } : a === "handle" ? { canMove: !T && !L && !x, canEditText: !1, ...!ce.narrow && { cursor: i ? "ew-resize" : "grab" }, ...ce.narrow && { edgePan: !1 } } : _a;
    },
    onStart(s, a) {
      const f = ke(s.id), p = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (f.kind === "handle") {
        const k = T || L ? null : i ? i.handleDrag(o, Le(s.id), p, ce) : Ts(Le(s.id));
        return k ? (se(), Ve(), ge && (clearTimeout(ge.timer), ge = null), m = { name: Le(s.id), follow: k, last: null }, !0) : !1;
      }
      const w = f.key;
      if (T || L || !o.cards.some((k) => k.id === w) || x && !C(w)) return !1;
      se(), Ve();
      let h = null;
      try {
        h = (i?.chooser ?? t.chooseCandidate)?.(o, w, p, ce) ?? null;
      } catch (k) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", k);
      }
      return H = { cardId: w, evaluate: h, grab: p, outcome: { kind: "home" } }, D(o, { skip: w }), !0;
    },
    onMove(s, a) {
      if (m) {
        m.last = m.follow(Xe(a)), D(m.last.next, { grip: m.name, layout: os(m.last.layout) }), U(t.onPreview, m.last.next === o ? null : m.last.next);
        return;
      }
      if (!H) return;
      const f = hr(H.cardId, a, H.evaluate);
      if (Wa(f, H.outcome)) return;
      H.outcome = f;
      const p = f.kind === "candidate" ? f.next : null;
      D(p ?? o, { skip: H.cardId }), U(t.onPreview, p);
    },
    onEnd(s, a) {
      if (m) {
        const { follow: k, name: b } = m, v = k(Xe(a));
        if (m = null, U(t.onPreview, null), v.refusal) {
          ln(b, v.refusal), D(o), e.announce?.(v.refusal), U(t.onRefuse, { laneId: null, reason: v.refusal });
          const N = v.override && Zr(v.override.edit);
          N && Vn(N, o.cards.find((W) => W.id === N)?.laneId ?? "", v.refusal, v.override);
        } else xt(v.next, {}) || D(o);
        const E = ho(o, Le(s.id));
        return E ? { accept: !0, settle: E } : { accept: !1 };
      }
      if (!H) return { accept: !1 };
      const { cardId: f, evaluate: p } = H, w = hr(f, a, p), h = o.cards.find((k) => k.id === f);
      if (H = null, U(t.onPreview, null), w.kind === "candidate" && i) {
        if (!xt(w.next, { cardId: f, laneId: w.laneId }, f))
          return D(o, { skip: f }), { accept: !1 };
        w.said && (ln("card-" + f, w.said), e.announce?.(w.said));
        const k = ho(o, Le(s.id));
        return k ? { accept: !0, settle: k } : { accept: !0 };
      }
      if (w.kind === "candidate") {
        o = w.next, D(o, { skip: f });
        const k = o.lanes.find((v) => v.id === w.laneId);
        e.announce?.(`${ee(h)} moved to ${k.label}. ${nn(o, k.id)}.`), U(t.onChange, o, { cardId: f, laneId: w.laneId });
        const b = ho(o, Le(s.id));
        return b ? { accept: !0, settle: b } : { accept: !0 };
      }
      if (w.kind === "refused") {
        const k = w.override ? w.override.to ?? i?.overrideWords?.(o, w.override.edit) : void 0;
        xs(ee(h), { cardId: f, laneId: w.laneId, reason: w.reason }, k ?? (i && w.laneId === h.laneId ? "there" : void 0)), w.near && ln("card-" + f, w.reason), i ? w.override && Vn(f, w.laneId, w.reason, w.override) : w.near || Vn(f, w.laneId, w.reason);
      } else if (w.kind === "outside" && Ao() && !De() && !x) {
        const k = Nt(o, f);
        if (!k) {
          const b = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, v = is(f, a);
          if (v?.reason)
            return D(o, { skip: f }), v.board.flash(v.laneId, v.reason), e.announce?.(`${ee(h)} can't go in ${v.laneLabel}. ${v.reason} It stays where it was.`), U(t.onRefuse, { cardId: f, laneId: null, reason: v.reason }), { accept: !1 };
          if (v)
            return ss(v.board, f, b, a), { accept: !0 };
          const E = rs(b);
          return bt(f, E ? Hn(b) : b, E ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        D(o, { skip: f }), e.announce?.(k), U(t.onRefuse, { cardId: f, laneId: null, reason: k });
      } else
        D(o, { skip: f }), w.kind === "outside" && (e.announce?.(`${ee(h)} was not dropped on a lane. It stays where it was.`), U(t.onRefuse, { cardId: f, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (m) {
        m = null, U(t.onPreview, null), D(o);
        return;
      }
      const a = H && o.cards.find((f) => f.id === H.cardId);
      H = null, U(t.onPreview, null), D(o, { skip: ke(s.id)?.key }), a && e.announce?.(`Move cancelled. ${ee(a)} stays where it was.`);
    },
    onTextCommit(s, a, f) {
      const p = ke(s.id);
      if (!p || T || L || x) return !1;
      const w = p.kind === "card" ? Bo(o.cards.find((R) => R.id === p.key) ?? {}) : null;
      w && (a = a.split(`
`).filter((R) => R.trim() !== w).join(`
`));
      let h = a.replace(/\s+/g, " ").trim();
      const k = p.kind === "lane" ? o.lanes.find((R) => R.id === p.key)?.label : void 0;
      k && h.endsWith("…") && k !== h && k.startsWith(h.slice(0, -1).trimEnd()) && (h = k);
      const b = [], v = re(o), E = v && p.kind === "card" ? Oe(v).renamed(o, p.key, h) : null;
      E && (h = E.label, b.push(...E.edits));
      const N = p.kind === "lane" ? { laneId: p.key, label: h } : { cardId: p.key, label: h };
      b.unshift(p.kind === "lane" ? { kind: "rename_lane", lane: { id: p.key }, label: h } : { kind: "rename_card", card: { id: p.key }, label: h });
      const W = _e(o, b);
      if ("refused" in W) {
        const { reason: R } = W.refused;
        return e.announce?.(`${f} keeps its name. ${R}`), U(t.onRefuse, { ...p.kind === "lane" ? { laneId: p.key } : { cardId: p.key }, rename: N, reason: R }), !1;
      }
      if (JSON.stringify(W.workshop) === JSON.stringify(o))
        return D(o), !1;
      const Q = p.kind === "card";
      return Q && e.beginHostStep?.(), o = W.workshop, p.kind === "card" && Ee.set(p.key, h), Q && e.endHostStep?.(), D(o), e.announce?.(E ? W.report.edits.map((R) => R.said).join(" ") : `${f} renamed to ${h}.`), U(t.onChange, o, { rename: N, ...i ? { edits: b } : {} }), E ? !1 : h;
    },
    onKeyDown(s, a) {
      const f = ke(s.id);
      if (T || L || H || m || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (we && (we.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== we.key) && mr(), we && a.key === "Escape")
        return a.preventDefault(), mr(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (we && a.key === "Enter") {
        a.preventDefault();
        const k = we.choices[we.at];
        return we = null, U(t.onPreview, null), o = k.next, D(o), e.announce?.(k.done), U(t.onChange, o, { ...f?.kind === "card" ? { cardId: f.key } : {}, edits: k.edits }), !0;
      }
      const p = i?.keyChoices?.(o, Le(s.id), a.key);
      if (p) {
        a.preventDefault();
        const k = [], b = [];
        for (const N of typeof p == "string" ? [] : p) {
          const W = _e(o, N.edits);
          "refused" in W ? b.push(`${N.said}: ${W.refused.reason}`) : k.push({ ...N, next: W.workshop, done: W.report.edits.map((Q) => Q.said).join(" ") });
        }
        if (!k.length)
          return e.announce?.(typeof p == "string" ? p : b.join(" ")), !0;
        const v = we && we.node === s.id ? (we.at + 1) % k.length : 0;
        we = { node: s.id, key: a.key.toLowerCase(), choices: k, at: v }, D(k[v].next), U(t.onPreview, k[v].next);
        const E = k.length > 1 ? ` (${v + 1} of ${k.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${k[v].said}${E} Enter to make it, Escape to cancel.`), !0;
      }
      const w = i?.keyEdit?.(o, Le(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (w) {
        a.preventDefault();
        const k = _e(o, w);
        if ("refused" in k) {
          e.announce?.(k.refused.reason), U(t.onRefuse, { laneId: k.refused.laneId, ...f?.kind === "card" ? { cardId: f.key } : {}, reason: k.refused.reason });
          const b = w.length === 1 && k.refused.overridable ? Zr(w[0]) : null;
          b && Vn(b, o.cards.find((v) => v.id === b)?.laneId ?? "", k.refused.reason, { edit: w[0] });
        } else xt(k.workshop, f?.kind === "card" ? { cardId: f.key } : {});
        return !0;
      }
      if (f?.kind !== "card") return !1;
      const h = o.cards.find((k) => k.id === f.key);
      if (!h) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), pr(h.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && ds())
        return a.preventDefault(), pr(h.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (V?.cardId !== h.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: k, next: b, spot: v } = V;
        if (V = null, k === null)
          return U(t.onPreview, null), bt(h.id, v), !0;
        const E = o;
        o = b, D(o), Ze(k), U(t.onPreview, null);
        const N = o.lanes.find((W) => W.id === k);
        return e.announce?.(`${ee(h)} moved to ${N.label}. ${nn(o, k)}.`), U(t.onChange, o, { cardId: h.id, laneId: k, ...i ? { edits: i.editsBetween(E, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), Ve(), e.announce?.(`Move cancelled. ${ee(h)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => O.get(a.id) === a).map((a) => a.id);
      wt = s.length === 1, O.clear(), P.clear(), F.clear(), xe.clear(), B.clear(), Y.clear(), H = null, V = null, D(L ?? o, { animate: !1 }), s.length === 1 && (Te = Te.then(() => {
        wt = !1;
        const a = O.get(s[0]);
        if (!$ && a && !(e.getSelectedNodes?.() ?? []).length) {
          const f = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
        }
        In();
      }));
    }
  };
  qe.onFreeMove = (s, a) => {
    if (!Gn() || s.options?.isComment) return eo();
    const f = Un(a), p = Kn(s), w = Jn(s), h = o.lanes.filter((v) => !w && pn(o, v.id, p) === null).map((v) => v.id), k = f && i?.noteUnder?.(o, Xe(a), ce);
    k && (p.under = k), uo(p, a);
    const b = f ? w ?? pn(o, f, p) : null;
    le && le.noteId === s.id && le.laneId === f && le.refusal === b || (le = { noteId: s.id, laneId: f, refusal: b, open: h }, Fe());
  }, qe.onFreeDrop = (s, a, f) => {
    if (eo(), !Gn() || s.options?.isComment) return;
    const p = Un(a);
    if (!p) return;
    const w = Kn(s), h = i?.noteUnder?.(o, Xe(a), ce);
    h && (w.under = h), co(w, a), uo(w, a);
    const k = o.lanes.find((v) => v.id === p), b = Jn(s) ?? pn(o, p, w);
    return b ? (se(!1), de = { laneId: p, reason: b, timer: setTimeout(() => se(), 1500) }, Fe(), e.announce?.(`${no(w.label)} can't go in ${k.label}. ${b}`), U(t.onRefuse, { noteId: s.id, laneId: p, reason: b }), "refused") : (ro([{ node: s, offer: w, from: f }], p), "taken");
  }, qe.onFreeGroupDrop = (s, a, f) => {
    if (eo(), !Gn() || s.some((b) => b.options?.isComment)) return;
    const p = Un(a);
    if (!p) return;
    const w = o.lanes.find((b) => b.id === p), h = s.map((b) => ({ node: b, offer: co(Kn(b), a) })), k = fs(h, p);
    if (k) {
      se(!1), de = { laneId: p, reason: k, timer: setTimeout(() => se(), 1500) }, Fe(), e.announce?.(`${wr(h.map((b) => no(b.offer.label)))} can't go in ${w.label}. ${k}`);
      for (const { node: b } of h) U(t.onRefuse, { noteId: b.id, laneId: p, reason: k });
      return "refused";
    }
    return ro(h.map((b, v) => ({ ...b, from: f?.[v] })), p), "taken";
  }, qe.onFreeTextCommit = (s) => {
    if (!Gn() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, f = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, p = Un(f);
    if (!p) return;
    const w = co(Kn(s), f), h = o.lanes.find((W) => W.id === p), k = Jn(s) ?? pn(o, p, w);
    if (!k) {
      ro([{ node: s, offer: w }], p);
      return;
    }
    se(!1), de = { laneId: p, reason: k, timer: setTimeout(() => se(), 1500) }, Fe(), e.announce?.(`${no(w.label)} can't go in ${h.label}. ${k} It is beside the board.`), U(t.onRefuse, { noteId: s.id, laneId: p, reason: k });
    const { width: b } = Be(o), v = Hn({ x: Z.x + b + 32, y: a.y ?? Z.y, width: a.width ?? 0, height: a.height ?? 0 }), E = Math.round(v.x), N = Math.round(v.y);
    s.position(E, N, () => e.updateSelectionResizeRotate?.(), void 0, Ot() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [ko({ ...s.options, x: E, y: N })] });
  }, qe.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...Ye], lines: (o.lines ?? []).map((s) => ({ ...s })) }), qe.onUndoRestore = (s, a) => {
    if ($) return;
    const f = new Map((s?.cards ?? []).map((h) => [h.id, h])), p = new Map(s?.pairs ?? []), w = (h) => Ye.get(h) ?? p.get(h) ?? h;
    for (const h of a.added) {
      const k = w(h), b = o.cards.find((E) => E.id === k);
      if (!b || f.has(k)) continue;
      o = ne({ ...o, cards: o.cards.filter((E) => E !== b), lines: Ln(o.lines, k, h) }), D(o);
      const v = U(t.onChange, o, { cardId: k, cardToNote: { noteId: h }, via: "undo" });
      e.holdTrade?.(h, v), Io(v);
    }
    for (const h of a.removed) {
      const k = w(h), b = f.get(k);
      if (!b || o.cards.some((q) => q.id === k)) continue;
      const v = (s?.lines ?? []).filter((q) => q.parentId === k || q.childId === k), E = Go(o, b), N = {
        id: k,
        label: E,
        ...b.look ? { look: b.look } : {},
        ...b.asNote ? { asNote: b.asNote } : {},
        ...v.length ? { lines: v } : {}
      }, W = [b.laneId, ...o.lanes.map((q) => q.id)].find((q) => it(o, q, N));
      if (!W) {
        e.announce?.(`${ee(b)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = ks(it(o, W, N), k, s?.cards ?? []), k !== h && Ye.set(h, k), D(o);
      const Q = o.cards.findIndex((q) => q.id === k), R = o.cards.slice(Q + 1).find((q) => q.laneId === W)?.id, G = U(t.onChange, o, { cardId: k, laneId: W, noteToCard: {
        noteId: h,
        label: E,
        ...b.look ? { look: b.look } : {},
        ...b.asNote ? { asNote: b.asNote } : {},
        ...R ? { before: R } : {},
        ...v.length ? { lines: Ln(v, k, h) } : {}
      }, via: "undo" });
      e.holdTrade?.(h, G), Io(G);
    }
    for (const h of f.values()) {
      const k = o.cards.find((E) => E.id === h.id);
      if (!k || k.label === h.label || Ee.get(h.id) !== k.label) continue;
      const b = [{ kind: "rename_card", card: { id: h.id }, label: h.label }], v = _e(o, b);
      "refused" in v || (o = v.workshop, Ee.set(h.id, h.label), D(o), e.announce?.(`${ee(k)} is called ${ee(h)} again.`), U(t.onChange, o, { rename: { cardId: h.id, label: h.label }, ...i ? { edits: b } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && ys(s.lines);
  };
  let Vt = !1;
  qe.onNodeAdded = (s) => {
    $ || Vt || O.get(s.id) === s || (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (Vt = !0, queueMicrotask(() => {
      Vt = !1, $ || Fe();
    }));
  }, qe.onLine = (s, a) => {
    $ || queueMicrotask(() => {
      $ || ws(s, a);
    });
  };
  const as = e.setDragPolicy(qe), Xt = {
    verdict(s, a) {
      if (!Gn()) return null;
      const f = Un(a);
      if (!f) return null;
      const p = Kn(s), w = i?.noteUnder?.(o, Xe(a), ce);
      return w && (p.under = w), uo(p, a), { laneId: f, laneLabel: o.lanes.find((h) => h.id === f).label, reason: Jn(s) ?? pn(o, f, p) };
    },
    take: (s, a, f) => qe.onFreeDrop?.(s, a, f),
    flash(s, a) {
      $ || !o.lanes.some((f) => f.id === s) || (se(!1), de = { laneId: s, reason: a, timer: setTimeout(() => se(), 1500) }, Fe());
    }
  };
  rt.has(e) || rt.set(e, /* @__PURE__ */ new Set()), rt.get(e).add(Xt);
  const ls = t.onSelect || u || t.onRuleEdit ? e.onSelectionChange?.(() => {
    In(), Lr(), pt === "selected" && Cn();
  }) : void 0;
  let yt = null;
  const dr = (s) => {
    const f = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, p = f && O.has(f) ? Or(f) : null;
    p !== yt && (yt = p, Lr());
  };
  u && e.element?.addEventListener?.("pointerover", dr);
  const cr = (s) => {
    if (V && Ve(), I && !s?.target?.closest?.("[data-board-pick]") && (I = null, Pe && On(Pe), queueMicrotask(In)), Bn = null, cn && (clearTimeout(cn), cn = null), !s || $ || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((h) => fe(oe.lane(h.id))));
    if ((e.getSelectedNodes?.() ?? []).some((h) => !a.has(h?.id))) return;
    const f = o.lanes.flatMap((h) => [oe.caption(h.id), oe.column(h.id)]).map((h) => O.get(fe(h))).filter(Boolean), p = f.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), f, { padding: 0 }) : null, w = p ? ke(p.id) : null;
    w && (Bn = { pointerId: s.pointerId, laneId: w.key, x: s.clientX, y: s.clientY });
  }, ur = (s) => {
    const a = Bn;
    Bn = null, !(!a || s.pointerId !== a.pointerId || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 6) && (cn = setTimeout(() => {
      if (cn = null, $ || H || m || !o.lanes.some((p) => p.id === a.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const f = O.get(fe(oe.lane(a.laneId)));
      f && e.selectNodes?.([f]);
    }, 350));
  }, fr = () => {
    Bn = null;
  };
  e.element?.addEventListener?.("pointerdown", cr, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", ur, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", fr, !0), Ss(), D(o, { animate: !1 });
  function hr(s, a, f) {
    const p = o.cards.find((N) => N.id === s);
    if (!p) return { kind: "outside" };
    if (i) {
      const N = Xe(a), W = i.refusalAt(o, s, H?.grab ?? { x: 0, y: 0 }, N, ce);
      if (W && !W.lands) return { kind: "refused", laneId: W.laneId, reason: W.reason, ...W.override && { override: W.override } };
      const { width: Q, height: R } = Be(o), G = N.y >= 0 && N.y <= R;
      if (W?.override && G && (N.x < -40 || N.x > Q + 40)) return { kind: "refused", laneId: W.laneId, reason: W.reason, override: W.override };
      if (N.x < -40 || N.y < -40 || N.x > Q + 40 || N.y > R + 40) return { kind: "outside" };
      let q = o;
      try {
        q = f?.(N) ?? o;
      } catch (ie) {
        console.warn("WORKSHOP: the board kit's chooser threw", ie);
      }
      return JSON.stringify(q) === JSON.stringify(o) ? W ? { kind: "refused", laneId: W.laneId, reason: W.reason, near: !0, ...W.override && { override: W.override } } : { kind: "home" } : { kind: "candidate", laneId: q.cards.find((ie) => ie.id === s)?.laneId ?? p.laneId, next: q, ...W && { said: W.reason } };
    }
    const w = o.lanes.map((N) => O.get(fe(oe.column(N.id)))).filter(Boolean), h = e.hitTestNodes(a, w, { padding: 6 }), k = h ? ke(h.id).key : null;
    if (!k) return { kind: "outside" };
    if (k === p.laneId) return { kind: "home" };
    const b = gn(o, s, k);
    if (!b) return { kind: "refused", laneId: k, reason: Je(o, s, k) ?? "That move is not available." };
    if (!f) return { kind: "candidate", laneId: k, next: b };
    let v = null;
    try {
      v = f({ x: a.x - Z.x, y: a.y - Z.y });
    } catch (N) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", N), { kind: "candidate", laneId: k, next: b };
    }
    const E = v?.cards.find((N) => N.id === s)?.laneId;
    return !v || !E || E === p.laneId ? { kind: "home" } : { kind: "candidate", laneId: E, next: v };
  }
  function ds() {
    return i ? !1 : new Set(Ke(o, { layout: ce }).places.map((s) => s.row)).size > 1;
  }
  function pr(s, a, f = !1) {
    const p = o.cards.find((R) => R.id === s), w = ei(o, s), h = V?.cardId === s && V.laneId === null ? V.side : void 0;
    if (h !== void 0) {
      if (f || a === h) return;
      const R = h > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (Ve(), R.id === p.laneId) {
        Ze(R.id, L ?? o), e.announce?.(`${ee(p)} is back in ${R.label}.`);
        return;
      }
      if (w.includes(R)) {
        const q = gn(o, s, R.id);
        V = { cardId: s, laneId: R.id, next: q }, D(q), Ze(R.id, q), U(t.onPreview, q), e.announce?.(`${ee(p)} to ${R.label}: ${nn(q, R.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const G = Je(o, s, R.id) ?? "That move is not available.";
      se(), de = { laneId: R.id, reason: G, timer: setTimeout(() => se(), 1500) }, D(L ?? o), Ze(R.id, L ?? o), e.announce?.(`${ee(p)} can't move to ${R.label}. ${G}`), U(t.onRefuse, { cardId: s, laneId: R.id, reason: G });
      return;
    }
    const k = V?.cardId === s ? V.laneId : p.laneId;
    let b;
    if (f) {
      const { places: R } = Ke(o, { layout: ce }), G = R.find((q) => q.laneId === k);
      b = R.filter((q) => q.column === G.column && (q.row - G.row) * a > 0).sort((q, ie) => (q.row - ie.row) * a).map((q) => o.lanes.find((ie) => ie.id === q.laneId));
    } else {
      const R = o.lanes.findIndex((G) => G.id === k);
      b = a > 0 ? o.lanes.slice(R + 1) : o.lanes.slice(0, R).reverse();
    }
    const v = b[0] && !w.includes(b[0]) ? b[0] : null, E = v !== null && $e?.cardId === s && $e.laneId === v.id;
    if ($e = null, v && !E) {
      const R = Je(o, s, v.id) ?? "That move is not available.", G = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: v.id } } } : void 0;
      if (!!t.confirmOverride && !T && !L && !De() && !x && (i ? !("refused" in _e(o, [{ ...G.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : ct(o, s, v.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        se(), Ve(), de = { laneId: v.id, reason: R, timer: setTimeout(() => se(), 1500) }, D(L ?? o), Ze(v.id, L ?? o), e.announce?.(`${ee(p)} can't move to ${v.label} by this board's rules. ${R} Move it anyway? Cancel, then press the arrow again to pass over it.`), $e = { cardId: s, laneId: v.id }, Vn(s, v.id, R, G);
        return;
      }
    }
    const N = b.find((R) => w.includes(R)), W = v && N ? `${ee(p)} can't go in ${v.label}: ${Je(o, s, v.id) ?? "that move is not available."} ` : "";
    if (se(), !N) {
      const R = b[0];
      if (!R) {
        if (!f && Ao()) {
          const q = Nt(o, s);
          if (q) {
            e.announce?.(q), U(t.onRefuse, { cardId: s, laneId: null, reason: q });
            return;
          }
          cs(p, a);
          return;
        }
        e.announce?.(`${ee(p)} has no lane to move to on that side.`);
        return;
      }
      const G = Je(o, s, R.id) ?? "That move is not available.";
      de = { laneId: R.id, reason: G, timer: setTimeout(() => se(), 1500) }, D(V?.next ?? L ?? o), Ze(R.id, V?.next ?? L ?? o), e.announce?.(`${ee(p)} can't move to ${R.label}. ${G}`), U(t.onRefuse, { cardId: s, laneId: R.id, reason: G });
      return;
    }
    if (N.id === p.laneId) {
      Ve(), Ze(N.id, L ?? o), e.announce?.(`${ee(p)} is back in ${N.label}.`);
      return;
    }
    const Q = gn(o, s, N.id);
    V = { cardId: s, laneId: N.id, next: Q }, D(Q), Ze(N.id, Q), U(t.onPreview, Q), e.announce?.(`${W}${ee(p)} to ${N.label}: ${nn(Q, N.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function Ze(s, a = o) {
    const f = i ? Cs(a, oe.column(s)) : Ke(a, { layout: ce, rows: Sr() }).places.find((v) => v.laneId === s), p = e.canvas?.viewbox?.();
    if (!f || !p || !(p.width > 0) || !(p.height > 0)) return;
    const w = 16, h = (v, E, N, W) => E + w * 2 >= W || v - w < N ? v - w - N : v + E + w > N + W ? v + E + w - (N + W) : 0, k = h(Z.x + f.x, f.width, p.x, p.width), b = h(Z.y + f.y, f.height, p.y, p.height);
    (k || b) && e.panBy?.({ x: k, y: b });
  }
  function In() {
    if (!t.onSelect || wt) return;
    const s = $ ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && O.get(s[0].id) === s[0] ? ke(s[0].id) : null;
    I && s.some((k) => !S.has(k.id)) && (I = null, Pe && On(Pe));
    const [f, p] = I ? I.split(">") : [], w = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : f && p && !a ? { path: { from: f, to: p } } : null, h = w ? JSON.stringify(w) : null;
    h !== sr && (sr = h, U(t.onSelect, w));
  }
  function mr() {
    we && (we = null, D(o), U(t.onPreview, null));
  }
  function Ve() {
    V && (V = null, U(t.onPreview, null), D(L ?? o));
  }
  function cs(s, a) {
    const { width: f } = Be(o), p = O.get(fe(oe.card(s.id)))?.options, w = p?.width ?? 228, h = Hn({
      x: a > 0 ? Z.x + f + 32 : Z.x - w - 32,
      y: p?.y ?? Z.y,
      width: w,
      height: p?.height ?? 76
    }, a), k = oi(o, s.id);
    V = { cardId: s.id, laneId: null, side: a, spot: h, next: o }, D(o), U(t.onPreview, k), e.announce?.(`${ee(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function De() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function Gn() {
    return !$ && !T && !L && !H && !De() && !x && Ao();
  }
  function eo() {
    le && (le = null, $ || Fe());
  }
  function Un(s) {
    const a = o.lanes.map((p) => O.get(fe(oe.column(p.id)))).filter(Boolean), f = e.hitTestNodes(s, a, { padding: 6 });
    return f ? ke(f.id)?.key ?? null : null;
  }
  function Kn(s) {
    const a = s.options ?? {}, f = _i({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), p = String(a.text ?? ""), w = p.replace(/\s+/g, " ").trim(), h = {};
    p.trim() !== w && p.length <= 4e3 && (h.text = p.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (h.shape = a.shape);
    for (const b of ["width", "height"]) Number.isFinite(a[b]) && a[b] >= 10 && a[b] <= 4e3 && (h[b] = Math.round(a[b]));
    if (zo(a.image)) {
      h.image = { src: a.image };
      for (const [b, v] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[v]) && a[v] >= 1 && a[v] <= 2e4 && (h.image[b] = a[v]);
    }
    a.link?.data && Xr({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (h.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const k = us(s);
    return { id: s.id, label: w, ...f ? { look: f } : {}, ...Object.keys(h).length ? { asNote: h } : {}, ...k.length ? { lines: k } : {} };
  }
  function us(s) {
    const a = /* @__PURE__ */ new Map(), f = (p) => typeof p == "string" && !!O.get(p) && O.get(p) === e.nodes.one(p);
    for (const p of s.relationships?.getAssociations?.() ?? [])
      (p.targetPoint || !f(p.childId)) && a.set(p.id, Yn(p));
    for (const p of e.nodes?.allNodes ?? [])
      if (!(p === s || f(p.id)))
        for (const w of p.relationships?.getAssociations?.() ?? [])
          w.childId === s.id && !w.targetPoint && a.set(w.id, Yn(w));
    for (const p of So(o, s.id)) a.set(p.id, p);
    return [...a.values()];
  }
  function wr(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function fs(s, a) {
    for (const { node: h } of s) {
      const k = Jn(h);
      if (k) return k;
    }
    const f = o.lanes.find((h) => h.id === a), p = an(o, a);
    if (f.capacity !== void 0 && !f.station && p + s.length > f.capacity) {
      const h = f.capacity - p;
      return h > 0 ? `It has room for ${h} more ${h === 1 ? "card" : "cards"}.` : `It already holds ${p} of ${f.capacity} ${f.capacity === 1 ? "card" : "cards"}.`;
    }
    let w = o;
    for (const { offer: h } of s) {
      const k = pn(w, a, h);
      if (k) return k;
      w = it(w, a, h);
    }
    return null;
  }
  function Jn(s) {
    if (s.options?.image && !zo(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !Xr({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : hs(s) ? xo : null;
  }
  function An(s) {
    return !!s && O.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function hs(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && An(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !An(a))) {
        for (const f of a.relationships?.getAssociations?.() ?? []) if (f.childId === s.id && !f.targetPoint) return !0;
      }
    return !1;
  }
  const no = (s) => s || "This note", ee = (s) => s.label || "The empty card", gr = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : Na[a] ?? "shape";
  }, to = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, yr = (s) => {
    const a = s.flatMap((f) => {
      const p = gr(f.asNote?.shape);
      return p ? [{ card: f, word: p }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: f } = a[0];
      return f === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${to(f)}: drag it off the board to get its ${f} back.`;
    }
    return " " + a.map(({ card: f, word: p }) => p === "shape" ? `${ee(f)} had its own shape` : `${ee(f)} was ${to(p)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, ps = (s) => {
    const a = gr(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${to(a)} again.` : "";
  };
  function Qn() {
    return !$ && !T && !L && !De() && !x && tl(o);
  }
  function Yn(s) {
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
  function kr(s, a) {
    const f = { ...s };
    return f.showParentArrow = a.showChildArrow ?? !0, f.showChildArrow = a.showParentArrow ?? !1, delete f.sourceAnchor, delete f.targetAnchor, a.targetAnchor && (f.sourceAnchor = a.targetAnchor), a.sourceAnchor && (f.targetAnchor = a.sourceAnchor), f;
  }
  function br(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (O.get(s.id) === s) {
      const a = ke(s.id);
      return a?.kind === "card" && o.cards.some((f) => f.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || An(s) ? null : s.id;
  }
  function oo(s, a) {
    if (s.cards.some((p) => p.id === a)) {
      const p = O.get(fe(oe.card(a)));
      return p?.relationships && p.svgGroup ? p : null;
    }
    const f = e.nodes.one(a);
    return f && O.get(a) !== f && !An(f) && f.svgGroup ? f : null;
  }
  function vr(s) {
    const a = [];
    for (const f of s) {
      const p = e.nodes.one(f.parentId);
      if (!p?.relationships || O.get(p.id) === p || p.relationships.hasAssociationId?.(f.id)) continue;
      if (f.targetPoint) {
        const k = p.relationships.addFloatingAssociation(f.targetPoint, ot(f));
        a.push({ type: "addRelationship", data: { ...k } });
        continue;
      }
      const w = e.nodes.one(f.childId);
      if (!w || O.get(w.id) === w) continue;
      const h = p.relationships.addAssociation(w, ot(f));
      a.push({ type: "addRelationship", data: { ...h } });
    }
    return a;
  }
  function ms(s) {
    const a = /* @__PURE__ */ new Set();
    for (const f of s.lines ?? []) {
      if (f.targetPoint) {
        const W = oo(s, f.parentId);
        if (!W || O.get(W.id) !== W) continue;
        const Q = { ...f, parentId: W.id }, R = JSON.stringify(Q);
        a.add(f.id);
        const G = xe.get(f.id);
        if (G && G.key === R && G.holder === W && !G.other && W.relationships.hasAssociationId?.(f.id)) continue;
        G && e.nodes.one(G.holder.id) === G.holder && G.holder.relationships?.removeAssociation?.(f.id), W.relationships.addFloatingAssociation(f.targetPoint, ot(Q)), xe.set(f.id, { holder: W, other: null, swapped: !1, key: R });
        continue;
      }
      const p = oo(s, f.parentId), w = oo(s, f.childId);
      if (!p || !w || p === w) continue;
      const h = O.get(p.id) !== p, k = h ? w : p, b = h ? p : w, v = h ? kr({ ...f, parentId: k.id, childId: b.id }, f) : { ...f, parentId: k.id, childId: b.id }, E = JSON.stringify(v);
      a.add(f.id);
      const N = xe.get(f.id);
      N && N.key === E && N.holder === k && N.other === b && k.relationships.hasAssociationId?.(f.id) || (N && e.nodes.one(N.holder.id) === N.holder && N.holder.relationships?.removeAssociation?.(f.id), k.relationships.addAssociation(b, ot(v)), xe.set(f.id, { holder: k, other: b, swapped: h, key: E }));
    }
    for (const [f, p] of [...xe])
      a.has(f) || (e.nodes.one(p.holder.id) === p.holder && p.holder.relationships?.hasAssociationId?.(f) && p.holder.relationships.removeAssociation(f), xe.delete(f));
  }
  function kt(s) {
    const a = s.parentId ? e.nodes.one(s.parentId) : null, f = s.id ?? s.childId;
    !a?.relationships || !f || e.withPolicyAuthority(() => {
      (a.relationships.hasAssociationId?.(f) || !s.id) && a.relationships.removeAssociation(f);
    });
  }
  let Zn = null;
  function ws(s, a) {
    if (s === "addRelationship") {
      if (xe.get(a?.id)?.holder.id === a?.parentId) return;
      const f = !!a?.targetPoint, p = e.nodes.one(a?.parentId), w = f ? null : e.nodes.one(a?.childId), h = br(p), k = f ? null : br(w);
      if (An(p)) return;
      const b = Zn?.lineId === a?.id ? o.lines?.find((Q) => Q.id === a?.id) : void 0;
      b && (Zn = null);
      const v = (Q) => {
        kt(a), b && D(L ?? o), e.announce?.(Q), U(t.onRefuse, { reason: Q, laneId: null });
      };
      if (!Qn()) {
        kt(a), b && D(L ?? o);
        return;
      }
      if (An(w)) return v(xo);
      if (!h || !k && !f) return v(b ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const E = f ? String(a.childId) : k;
      if (b) {
        const Q = o.cards.some((ie) => ie.id === h), R = !f && o.cards.some((ie) => ie.id === k);
        if (!Q && !R) return un({ remove: b.id });
        const G = { ...Yn(a), id: b.id, parentId: h, childId: E }, q = at(o, G);
        if (q) return v(q);
        kt(a), un({ set: G });
        return;
      }
      const N = Ji(o, h, E, Yn(a)), W = at(o, N);
      if (W) return v(W);
      kt(a), un({ set: N });
      return;
    }
    if (s === "removeRelationship") {
      const f = [...xe].find(([w, h]) => (w === a?.id || !a?.id && h.other?.id === a?.childId) && h.holder.id === a?.parentId)?.[0];
      if (!f) return;
      const p = xe.get(f);
      if (xe.delete(f), e.nodes.one(p.holder.id) !== p.holder || p.other && e.nodes.one(p.other.id) !== p.other || !Qn())
        return Qn() || $ ? void 0 : D(L ?? o);
      Zn = { lineId: f }, queueMicrotask(() => {
        $ || Zn?.lineId !== f || (Zn = null, un({ remove: f }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const f of Array.isArray(a) ? a : [a]) {
        const p = [...xe].find(([N, W]) => N === f?.associationId && W.holder.id === f?.id);
        if (!p) continue;
        const [w, h] = p, k = o.lines?.find((N) => N.id === w), b = h.holder.relationships?.getAssociations?.().find((N) => N.id === w);
        if (!k || !b) continue;
        if (!Qn()) {
          D(L ?? o);
          continue;
        }
        const v = Yn(b), E = h.swapped ? kr({ ...v, id: k.id, parentId: k.parentId, childId: k.childId }, v) : { ...v, id: k.id, parentId: k.parentId, childId: k.childId };
        JSON.stringify(gs(E)) !== JSON.stringify(k) && (xe.set(w, { ...h, key: "" }), un({ set: E }));
      }
  }
  function gs(s) {
    return _t({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function un(s) {
    const a = o.lines?.find((b) => b.id === ("set" in s ? s.set.id : s.remove)), f = "set" in s ? _t(o, s.set) : ri(o, s.remove);
    if (!f || f === o) return;
    e.beginHostStep?.(), o = f, e.endHostStep?.(), D(L ?? o);
    const p = "set" in s ? s.set : a, w = [p.parentId, p.childId].map((b) => o.cards.find((v) => v.id === b)?.label ?? e.nodes.one(b)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), h = (b) => w[b] || (b === 1 && p.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${h(0)} to ${h(1)} changed.` : p.targetPoint ? `${h(0)} has a line to a point on the canvas.` : `${h(0)} is joined to ${h(1)}.` : `The line from ${h(0)} to ${h(1)} was taken away.`);
    const k = U(t.onChange, o, { line: s });
    Io(k, () => {
      if ($ || o !== f) return;
      const b = a ? _t(o, a) : "set" in s ? ri(o, s.set.id) : null;
      b && (o = b, D(L ?? o));
    });
  }
  function ys(s) {
    const a = new Map(s.map((p) => [p.id, p])), f = new Map((o.lines ?? []).map((p) => [p.id, p]));
    for (const p of f.keys()) a.has(p) || un({ remove: p });
    for (const [p, w] of a)
      JSON.stringify(f.get(p)) !== JSON.stringify(w) && at(o, w) === null && un({ set: w });
  }
  function ro(s, a) {
    let f = o;
    const p = /* @__PURE__ */ new Map(), w = s.map(({ node: v, offer: E, from: N }) => {
      let W = E.lines;
      for (const [G, q] of p) W = Ln(W, G, q);
      f = it(f, a, { ...E, ...W ? { lines: W } : {} });
      const Q = f.cards[f.cards.length - 1];
      Q.id !== v.id && p.set(v.id, Q.id);
      const R = { ...v.options ?? {}, ...N ? { x: N.x, y: N.y } : {} };
      return { node: v, card: Q, kept: R, lines: Ln(W ?? [], v.id, Q.id), under: E.under, day: E.day };
    });
    e.beginHostStep?.(), o = f;
    let h = o;
    for (const { node: v, card: E } of w)
      E.id !== v.id && Ye.set(v.id, E.id), Ie.set(fe(oe.card(E.id)), { x: v.options?.x ?? 0, y: v.options?.y ?? 0 }), Sn(() => e.removeNode(v.id));
    e.endHostStep?.(), D(o), bs(fe(oe.card(w[0].card.id)));
    const k = w.length === 1 && ti(o, w[0].card) === "" && w[0].card.label ? w[0].card : null;
    k && vs(fe(oe.card(k.id)), k.label);
    const b = o.lanes.find((v) => v.id === a);
    e.announce?.(w.length === 1 ? `${ee(w[0].card)} is now a card in ${b.label}. ${nn(o, a)}.${yr([w[0].card])}` : `${wr(w.map(({ card: v }) => ee(v)))} are now cards in ${b.label}. ${nn(o, a)}.${yr(w.map(({ card: v }) => v))}`);
    for (const { node: v, card: E, kept: N, lines: W, under: Q, day: R } of w) {
      const G = { cardId: E.id, laneId: a, noteToCard: {
        noteId: v.id,
        label: Go(o, E),
        ...Q && { under: Q },
        ...R !== void 0 && { day: R },
        ...E.look ? { look: E.look } : {},
        ...E.asNote ? { asNote: E.asNote } : {},
        ...W.length ? { lines: W } : {}
      } }, q = () => {
        o !== h || !o.cards.some((Se) => Se.id === E.id) || (o = ne({ ...o, cards: o.cards.filter((Se) => Se.id !== E.id), lines: Ln(o.lines, E.id, v.id) }), h = o, D(o));
      }, ie = U(t.onChange, o, G);
      e.holdTrade?.(v.id, ie), Ir(ie, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: v.id, isComment: !1 } }]);
      }, () => {
        if (!$) {
          if (q(), !e.nodes.one(N.id)) {
            e.beginHostStep?.();
            const Se = Sn(() => e.addNode({ ...N }));
            Se && (Se.announcedByCreator = !0), e.endHostStep?.();
            const et = Ln(W, E.id, v.id).filter((he) => !o.cards.some((nt) => nt.id === he.parentId || nt.id === he.childId));
            Se?.ready?.then?.(() => {
              $ || Sn(() => vr(et));
            });
          }
          e.announce?.(`${ee(E)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        $ || (q(), e.keepTrade?.(v.id), e.announce?.(`Someone else put ${ee(E)} on the board first.`));
      });
    }
  }
  function xr(s, a) {
    const f = o.cards.find((N) => N.id === s), p = P.get(fe(oe.card(s))) ?? {}, w = Mi(f), h = e.nodes.one(w) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : w, k = (ve.cornerRadius ?? 0) > 0, b = f.asNote, v = ti(o, f), E = {
      id: h,
      x: Math.round(a.x),
      y: Math.round(a.y),
      width: b?.width ?? p.width ?? 228,
      height: b?.height ?? p.height ?? 76,
      text: v,
      shape: b?.shape ?? (k ? "roundedrectangle" : "rectangle"),
      backgroundColor: f.look?.backgroundColor ?? p.backgroundColor,
      fontColor: f.look?.textColor ?? p.foregroundColor,
      fontSize: f.look?.fontSize ?? p.fontSize,
      borderColor: f.look?.borderColor ?? p.borderColor,
      borderWidth: f.look?.borderWidth ?? p.borderWidth,
      ...f.look?.fontFamily ?? p.fontFamily ? { fontFamily: f.look?.fontFamily ?? p.fontFamily } : {}
    };
    b?.image && Object.assign(E, {
      image: b.image.src,
      ...b.image.width ? { imageOrigWidth: b.image.width } : {},
      ...b.image.height ? { imageOrigHeight: b.image.height } : {}
    }), b?.link && (E.link = { ...b.link });
    for (const N of Object.keys(E)) E[N] === void 0 && delete E[N];
    return { id: h, note: E };
  }
  function bt(s, a, f = "", p = !1) {
    const w = o.cards.find((he) => he.id === s), h = o.lanes.find((he) => he.id === w.laneId), k = o.cards.findIndex((he) => he.id === s), b = o.cards.slice(k + 1).find((he) => he.laneId === w.laneId)?.id, { id: v, note: E } = xr(s, a), N = w.asNote, W = So(o, s), { leave: Q } = sl(o, s, v), R = oi(o, s, v);
    e.beginHostStep?.(), o = R;
    const G = o;
    v !== s ? Ye.set(v, s) : Ye.delete(v);
    const q = Sn(() => e.addNode(E));
    q && (q.announcedByCreator = !0), e.endHostStep?.(), D(o);
    const ie = Promise.resolve(q?.ready).then(() => $ || !q || e.nodes.one(v) !== q ? [] : Sn(() => vr(Q))).catch(() => []);
    q?.ready?.then?.(() => {
      if ($ || e.nodes.one(v) !== q) return;
      const he = () => e.selectNodes?.([q]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(he) : he();
    }), p || e.announce?.(`${ee(w)} is now a note on the canvas.${f} ${h.label}: ${nn(o, h.id)}.${ps(N?.shape)}`);
    const Se = () => {
      e.nodes.one(v) === q && (e.beginHostStep?.(), Sn(() => e.removeNode(v)), e.endHostStep?.());
    }, et = U(t.onChange, o, { cardId: s, cardToNote: { noteId: v } });
    return e.holdTrade?.(v, et), Ir(et, () => {
      ie.then((he) => {
        q && e.nodes.one(v) === q && e.sendHeld?.([{ type: "onNodeAdded", data: { id: v, nodeOptions: ko(q.options) } }, ...he]);
      });
    }, () => {
      if (!$) {
        if (Se(), o === G && !o.cards.some((he) => he.id === s)) {
          const he = {
            id: s,
            label: w.label,
            ...w.look ? { look: w.look } : {},
            ...w.asNote ? { asNote: w.asNote } : {},
            ...W.length ? { lines: W } : {}
          }, nt = it(o, w.laneId, he, b);
          nt && (o = nt, D(o));
        }
        e.announce?.(`${ee(w)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      $ || (Se(), e.keepTrade?.(v), e.announce?.(`Someone else took ${ee(w)} off the lanes first.`));
    }), { added: q, answer: et };
  }
  function ks(s, a, f) {
    const p = f.map((v) => v.id), w = p.indexOf(a), h = s.cards.find((v) => v.id === a);
    if (w < 0 || !h) return s;
    const k = s.cards.filter((v) => v !== h), b = k.findIndex((v) => p.indexOf(v.id) > w);
    return k.splice(b < 0 ? k.length : b, 0, h), ne({ ...s, cards: k });
  }
  function bs(s) {
    Te = Te.then(() => {
      const a = O.get(s);
      if ($ || !a) return;
      const f = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
    });
  }
  function vs(s, a) {
    Te = Te.then(() => {
      const f = O.get(s);
      $ || T || x || !f?.editor?.startInline || f.editor.startInline({ text: a, caret: "all" });
    });
  }
  function Sn(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function Ir(s, a, f, p) {
    if (!s || typeof s.then != "function") return a();
    const w = s.then((h) => {
      h === !0 ? a() : h === !1 ? f() : h === "taken" && p();
    }, () => f());
    e.holdUntil?.(w);
  }
  function Vn(s, a, f, p) {
    if (!t.confirmOverride || T || L || De() || x) return;
    const w = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, h = (R, G) => {
      if (!p) {
        const ie = ct(R, s, a, G);
        return ie && { next: ie };
      }
      const q = _e(R, [{ ...p.edit, override: !0 }], { actor: { by: G.by, via: "chat" }, now: G.at });
      return "refused" in q ? null : { next: q.workshop, said: q.report.edits.map((ie) => ie.said).join(" ") };
    }, k = h(o, w);
    if (!k) return;
    const b = o.cards.find((R) => R.id === s), v = o.lanes.find((R) => R.id === a);
    if (!b) return;
    const E = k.next.cards.find((R) => R.id === s)?.override?.sentence ?? f, N = p?.to ?? (p && i?.overrideWords?.(o, p.edit));
    let W;
    const Q = { cardId: s, laneId: a, card: b.label, lane: v?.label ?? "", reason: E, ...N && { to: N } };
    try {
      W = t.confirmOverride(Q);
    } catch (R) {
      console.error("WORKSHOP: confirmOverride threw", R);
      return;
    }
    Promise.resolve(W).then((R) => {
      if (R !== !0 || $ || T || L || De()) return;
      const G = o.cards.find((Se) => Se.id === s), q = G && h(o, { by: U(t.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!G || !q) {
        e.announce?.(`${G ? ee(G) : "That card"} can't be moved ${N ?? "to " + (v?.label ?? "there")} now.`);
        return;
      }
      o = q.next, D(o), e.announce?.(q.said ?? `${ee(G)} moved to ${v?.label ?? ""} anyway. ${E}`);
      const ie = o.cards.find((Se) => Se.id === s)?.laneId ?? a;
      U(t.onChange, o, { cardId: s, laneId: ie, override: !0, reason: E, ...p && { edits: [{ ...p.edit, override: !0 }] } });
    }, () => {
    });
  }
  function xs(s, a, f) {
    se(!1), de = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => se(), 1500) }, D(o, { skip: a.cardId });
    const p = o.lanes.find((w) => w.id === a.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${f ?? "to " + (p?.label ?? "that lane")}. ${a.reason}`), U(t.onRefuse, a);
  }
  function se(s = !0) {
    de && (clearTimeout(de.timer), de = null, s && !$ && Fe());
  }
  function Fe() {
    D(H && H.outcome.kind === "candidate" ? H.outcome.next : V?.next ?? L ?? o, { skip: H?.cardId });
  }
  function Ar(s) {
    const a = $r(s, Sr()), f = new Map(a.map((h) => [h.options.id, h.options])), p = (h, k, b, v = !1) => {
      const E = f.get(oe.column(h));
      E && (E.borderColor = k, E.borderWidth = b, delete E.borderStyle);
      const N = v && f.get(oe.lane(h));
      N && (N.borderColor = k, N.borderWidth = b);
    }, w = H?.cardId ?? V?.cardId;
    if (Ae = /* @__PURE__ */ new Map(), w) {
      const h = o.cards.find((v) => v.id === w)?.laneId, k = ei(o, w);
      if (!i || i.laneCues)
        for (const v of k) v.id !== h && (p(v.id, Yr, 2), Ae.set(v.id, "open"));
      if (i?.laneCues) {
        for (const v of o.lanes) if (!k.includes(v)) {
          const E = f.get(oe.column(v.id));
          E && (E.backgroundColor = "#e9e8e2"), Ae.set(v.id, "closed");
        }
      }
      const b = H ? H.outcome : V?.laneId ? { kind: "candidate", laneId: V.laneId } : null;
      b?.kind === "candidate" && (p(b.laneId, Qr, 3, !0), Ae.set(b.laneId, "over")), b?.kind === "refused" && (p(b.laneId, vo, 3), Ae.set(b.laneId, "refused"));
    }
    if (le && !w) {
      for (const h of le.open) h !== le.laneId && (p(h, Yr, 2), Ae.set(h, "open"));
      le.laneId && !le.refusal && (p(le.laneId, Qr, 3, !0), Ae.set(le.laneId, "over")), le.laneId && le.refusal && (p(le.laneId, vo, 3), Ae.set(le.laneId, "refused"));
    }
    if (V?.laneId === null && V.spot) {
      const h = f.get(oe.card(V.cardId));
      h && (h.xPos = V.spot.x, h.yPos = V.spot.y);
    }
    if (de) {
      Ae.set(de.laneId, "refused"), p(de.laneId, vo, 3, !0);
      const h = f.get(oe.caption(de.laneId));
      if (h && (h.text = de.reason, h.foregroundColor = "#b42318", !i)) {
        const k = f.get(oe.column(de.laneId));
        k && (h.xPos = k.xPos + 6, h.width = k.width - 12, h.height = 30, h.vectorPath = mn(h.width, 30, 0), h.backgroundColor = "transparent");
      }
    }
    if (xn = /* @__PURE__ */ new Set(), L && s === L) {
      const h = (b, v) => JSON.stringify(b) === JSON.stringify(v), k = (b) => {
        const v = f.get(b);
        v && (v.borderStyle = "dashed", v.borderColor = Pa, v.borderWidth = 2, xn.add(fe(b)));
      };
      for (const b of s.cards) h(b, o.cards.find((v) => v.id === b.id)) || k(oe.card(b.id));
      for (const b of s.lanes) h(b, o.lanes.find((v) => v.id === b.id)) || k(oe.lane(b.id));
    }
    for (const h of a) {
      h.options.id = fe(h.options.id);
      for (const k of h.relationships.associations)
        k.parentId = fe(k.parentId), k.childId = fe(k.childId);
    }
    return a;
  }
  function Sr() {
    return H || V ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function D(s, a = {}) {
    if ($) return;
    ye = a.layout ?? ce, We = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const f = Ar(s), p = [];
    for (const { options: h } of f) {
      const k = h.id;
      if (O.has(k)) continue;
      const b = Ie.get(k);
      Ie.delete(k);
      const v = b && a.animate !== !1 && !Ot() ? { ...h, xPos: b.x, yPos: b.y } : h, E = e.nodes.add(pa(v));
      O.set(k, E), P.set(k, { ...v }), E.ready && p.push(E.ready.then(() => {
        if (O.get(k) !== E) return;
        E.applyGovernance?.(), lr(k) && E.toBack?.(!1), ke(k)?.kind === "handle" && E.svgGroup?.front?.();
        const N = Er(We?.model ?? s, k);
        N && E.svgGroup?.node?.setAttribute("aria-label", N);
      }).catch(() => {
      }));
    }
    const w = We;
    Te = Promise.all([Te, ...p]).then(() => {
      $ || We !== w || Is(Ar(w.model), w);
    }).catch((h) => console.warn("WORKSHOP: could not draw the workshop", h));
  }
  function Is(s, a) {
    const f = new Set(s.map((w) => w.options.id)), p = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [h, k] of [...O]) {
        if (f.has(h)) continue;
        for (const [v, E] of [...F])
          E.parentId !== h && E.childId !== h || (E.parent.relationships?.removeAssociation(v), F.delete(v));
        e.deselectNode?.(k), k.editor?.cancelInline?.(), O.delete(h), P.delete(h);
        const b = Y.get(h);
        b && (Y.delete(h), B.delete(b)), e.nodes.remove(h);
      }
      for (const { options: h } of s) {
        const k = h.id, b = O.get(k);
        if (!b?.svgGroup) continue;
        const v = P.get(k) ?? {}, E = b.editor?.isInlineEditing?.();
        (h.fontSize !== v.fontSize || h.foregroundColor !== v.foregroundColor || h.fontWeight !== v.fontWeight) && (b.options.fontSize = h.fontSize, b.options.fontColor = h.foregroundColor, b.options.fontWeight = h.fontWeight, b.applyTextStyle?.()), (h.width !== v.width || h.height !== v.height) && (h.vectorPath ? (b.options.width = h.width, b.options.height = h.height, b.setShape?.(b.options.shape, h.vectorPath), lr(k) && b.toBack?.(!1)) : b.setSize?.(h.width, h.height)), h.text !== v.text && !E && b.setText?.(h.text), h.backgroundColor !== v.backgroundColor && b.setColors?.(h.backgroundColor), (h.borderColor !== v.borderColor || h.borderWidth !== v.borderWidth || h.borderStyle !== v.borderStyle) && (b.options.borderColor = h.borderColor, b.options.borderWidth = h.borderWidth, b.options.borderStyle = h.borderStyle, b.applyBorder?.());
        const N = h.xPos !== v.xPos || h.yPos !== v.yPos || Math.abs((b.options.x ?? 0) - h.xPos) > 0.5 || Math.abs((b.options.y ?? 0) - h.yPos) > 0.5;
        if (k !== (a.skip && fe(oe.card(a.skip))) && k !== (a.grip && fe(a.grip)) && N) {
          const R = a.animate && !Ot() ? 180 : 0, G = p.includes(b) ? () => {
            !$ && O.get(k) === b && (e.getSelectedNodes?.() ?? []).includes(b) && e.updateSelectionResizeRotate?.();
          } : void 0;
          G && R && p.length === 1 && b.resizeRotate?.disable?.(), b.position(h.xPos, h.yPos, G, void 0, R);
        }
        const W = Er(a.model, k);
        W && b.svgGroup.node.getAttribute("aria-label") !== W && b.svgGroup.node.setAttribute("aria-label", W), xn.has(k) ? b.svgGroup.node.setAttribute("data-workshop-proposed", "") : b.svgGroup.node.removeAttribute("data-workshop-proposed"), b.svgGroup.node.toggleAttribute?.("data-workshop-focused", Me), b.svgGroup.node.toggleAttribute?.("data-workshop-draft", M);
        const Q = ke(k);
        if (Q?.kind === "column") {
          const R = Ae.get(Q.key);
          R ? b.svgGroup.node.setAttribute("data-workshop-drop", R) : b.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        Q?.kind === "handle" && b.svgGroup.front?.(), P.set(k, { ...h });
      }
      const w = /* @__PURE__ */ new Map();
      for (const h of s) for (const k of h.relationships.associations) w.set(k.id, k);
      for (const [h, k] of [...F])
        w.has(h) && O.get(k.parentId) === k.parent && O.get(k.childId) === k.child || (k.parent.relationships?.removeAssociation(h), F.delete(h));
      for (const [h, k] of w) {
        if (F.has(h)) continue;
        const b = O.get(k.parentId), v = O.get(k.childId);
        !b?.relationships || !v?.svgGroup || (b.relationships.addAssociation(v, ot(k)), F.set(h, { parentId: k.parentId, childId: k.childId, parent: b, child: v }));
      }
      ms(a.model);
    }), On(a.model), io = a.model, ao(), e.notifyNodeChanged?.();
  }
  let io = null;
  function Xn() {
    return !!ye.narrow || ye.lanesPerRow === 1;
  }
  function so() {
    let s;
    try {
      s = wl(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: ye, focused: Me, draft: M, scale: y, tagScale: g, narrow: Xn(), room: s };
  }
  function Cr() {
    if (J) return [1, 1];
    const s = fo(), a = Po(s);
    return [a, Math.round(Pt(s, Xn() && !M, a) * 20) / 20];
  }
  function ao() {
    if (!d || $) return;
    [y, g] = Cr();
    const s = io ?? o, a = i ? i.places(s, ye) : Ke(s, { layout: ye }), f = i || s.lanes[0]?.station ? void 0 : a.places;
    let p = null;
    for (const k of O.values()) {
      const b = k.svgGroup?.node;
      b?.parentNode && (!p || b.compareDocumentPosition(p) & 4) && (p = b);
    }
    d.draw({
      board: s,
      scope: r,
      origin: Z,
      size: { width: a.width, height: a.height },
      ...so(),
      places: f,
      under: p,
      ...t.onFocusDone && { onDone: () => U(t.onFocusDone) }
    });
    const w = i ? ca(a.parts, a.width, a.height).places : void 0;
    Zt = { places: f?.map((k) => ({ ...k, ...ts(s, k, ve) })) ?? w, width: a.width, height: a.height }, Cn();
  }
  function As() {
    return ($ ? [] : e.getSelectedNodes?.() ?? []).some((a) => O.get(a.id) === a);
  }
  function Cn() {
    const s = Ei, a = io ?? o;
    if (!!!(s && Zt && !$ && !T && !M && !J && !L && !x && pt !== "off" && (pt === "always" || Me || As()))) {
      dn?.remove(), dn = null;
      return;
    }
    let p;
    try {
      p = s.controls(a, Zt, { scale: Math.min(2, y), finger: Xn() });
    } catch {
      p = [];
    }
    dn ? dn.update(p, Z) : dn = s.draw(e, r ?? "main", p, {
      origin: Z,
      announce: (w) => e.announce?.(w),
      onRuleEdit: (w, h) => {
        if ($ || T || !t.onRuleEdit) return !1;
        const k = U(t.onRuleEdit, w, h);
        return k instanceof Promise ? k.then(Boolean, () => !1) : !!k;
      }
    });
  }
  function Ss() {
    const s = e.canvas?.node, a = Cr;
    if ([y, g] = a(), J || !d || !s || typeof MutationObserver > "u") return;
    let f = null;
    const p = new MutationObserver(() => {
      f && clearTimeout(f), f = setTimeout(() => {
        f = null;
        const [w, h] = a();
        $ || w === y && h === g || (y = w, g = h, ao());
      }, 120);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), A = () => {
      p.disconnect(), f && clearTimeout(f);
    };
  }
  let Pe = null;
  function Or(s) {
    const a = ke(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, Le(s)) ?? null : null;
  }
  function Tr() {
    if (m) return i?.cardOfPart?.(o, m.name) ?? null;
    if (H) return H.cardId;
    if (yt) return yt;
    const s = $ ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && O.get(s[0].id) === s[0] ? Or(s[0].id) : null;
  }
  let lo = null;
  function Lr() {
    $ || !u || !Pe || Tr() !== lo && On(Pe);
  }
  function On(s) {
    if (u) {
      Pe = s, lo = Tr();
      const a = o.lanes.map((w) => O.get(fe(oe.column(w.id)))?.svgGroup?.node).reduce((w, h) => h && (!w || w.compareDocumentPosition(h) & 4) ? h : w, null), f = e.canvas?.viewbox?.(), p = f && [f.x, f.y, f.width, f.height].every(Number.isFinite) ? { x: f.x - Z.x, y: f.y - Z.y, width: f.width, height: f.height } : null;
      u.draw(o, s === o ? null : s, {
        origin: Z,
        layout: ye,
        above: a,
        view: p,
        announce: (w) => e.announce?.(w),
        focus: lo,
        boardFocused: Me,
        picked: I,
        onPick: Ls,
        gripSize: Fn,
        clamp: m?.last?.clampedReason ? { name: m.name, text: m.last.clampedReason } : H?.outcome.kind === "candidate" && H.outcome.said ? { name: "card-" + H.cardId, text: H.outcome.said } : !m && ge ? { name: ge.name, text: ge.reason } : null,
        refused: !!m?.last?.refusal || !m && !!ge,
        onUnlink: (w, h) => {
          if (T || L || H || m || De()) return;
          const k = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: h }, to: { id: w } } : { kind: "unlink_tasks", card: { id: w }, waitsOn: { id: h } }, b = _e(o, [k]);
          "refused" in b ? e.announce?.(b.refused.reason) : xt(b.workshop, o.lanes[0]?.station ? { laneId: h } : { cardId: w });
        }
      });
    }
  }
  function Xe(s) {
    return { x: s.x - Z.x, y: s.y - Z.y };
  }
  function co(s, a) {
    const f = i?.noteDay?.(o, Xe(a), ye);
    return typeof f == "number" && Number.isFinite(f) && (s.day = f), s;
  }
  function uo(s, a) {
    const f = i?.noteCell?.(o, Xe(a), ye);
    return f ? s.cell = f : delete s.cell, s;
  }
  function Be(s) {
    return i ? i.places(s, ye) : { ...Ke(s, { layout: ce }), parts: [] };
  }
  function Cs(s, a) {
    const f = i.places(s, ye).parts.find((p) => p.name === a);
    return f ? { x: f.x, y: f.y, width: f.width, height: f.height } : void 0;
  }
  function fo() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function Os() {
    mt?.(), mt = null, Fn = bo(fo());
    const s = e.canvas?.node;
    if (!vt() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const f = () => {
      if (a = null, $ || !vt()) return;
      if (m || H) {
        a = setTimeout(f, 250);
        return;
      }
      const w = bo(fo());
      Math.abs(w - Fn) < 2 || (Fn = w, D(L ?? o));
    }, p = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(f, 200);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), mt = () => {
      p.disconnect(), a && clearTimeout(a);
    };
  }
  function vt() {
    return !i && !!o.lanes[0]?.station && Me && !T && !L && !De();
  }
  function Ts(s) {
    const a = Oi(s);
    if (!a || !vt()) return null;
    const f = o;
    return (p) => {
      const w = Ta(f, p), h = $a(f, a, a.kind === "link" && w === a.from ? null : w);
      return h.next ? { next: h.next } : { next: f, clampedReason: h.refusal, refusal: h.refusal };
    };
  }
  function Ls(s) {
    if ($ || Me) return;
    const a = e.getSelectedNodes?.() ?? [];
    S = new Set(a.map((h) => h.id)), I = s, a.length && e.clearSelection?.(), Pe && On(Pe), In();
    const [f, p] = s.split(">"), w = (h) => o.lanes.find((k) => k.id === h)?.label ?? h;
    e.announce?.(`Path from ${w(f)} to ${w(p)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function $r(s, a) {
    if (!i) {
      const f = ml(s, { native: !0, origin: Z, rows: a, layout: ce, style: ve }).nodes;
      return vt() ? [...f, ...$i(o, Z, Fn)] : f;
    }
    return i.notes(s, ye, Z, ve);
  }
  function xt(s, a, f) {
    const p = i ? i.editsBetween(o, s) : Ea(o, s);
    if (!p.length) return !1;
    const w = _e(o, p);
    return "refused" in w ? (e.announce?.(w.refused.reason), U(t.onRefuse, { ...a, laneId: w.refused.laneId, reason: w.refused.reason }), !1) : (o = w.workshop, D(o, { skip: f }), e.announce?.(w.report.edits.map((h) => h.said).join(" ")), U(t.onChange, o, { ...a, edits: p }), !0);
  }
  function Er(s, a) {
    const f = ke(a);
    if (f?.kind === "lane" || f?.kind === "caption") {
      if (f.kind === "caption" && s.lanes.some((w) => w.station)) return null;
      const p = s.lanes.find((w) => w.id === f.key);
      return p ? `${p.label}, ${nn(s, p.id)}` : null;
    }
    if (f?.kind === "card") {
      const p = s.cards.find((h) => h.id === f.key), w = p && s.lanes.find((h) => h.id === p.laneId);
      return p && w ? `${p.label || "Empty card"}, in ${w.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return f?.kind === "handle" ? i ? i.label?.(s, Le(a)) ?? null : La(s, Le(a)) : null;
  }
  function ho(s, a) {
    const f = $r(s).find((p) => p.options.id === a)?.options;
    return f ? { x: f.xPos, y: f.yPos } : null;
  }
  function fn() {
    (H || m) && e.cancelGovernedDrag?.("host"), H = null, m = null, V && (V = null, U(t.onPreview, null)), se(!1);
  }
  return {
    toCanvas(s) {
      if ($ || T || De() || x) return "This workshop is view-only here.";
      if (!o.cards.some((h) => h.id === s)) return "That card is no longer on the board.";
      const a = Nt(o, s);
      if (a) return a;
      V && Ve(), L && (fn(), L = null, D(o), e.refreshGovernance?.());
      const { width: f } = Be(o), p = O.get(fe(oe.card(s)))?.options, w = o.cards.find((h) => h.id === s);
      return bt(s, Hn({
        x: Z.x + f + 32,
        y: p?.y ?? Z.y,
        width: w?.asNote?.width ?? p?.width ?? 228,
        height: w?.asNote?.height ?? p?.height ?? 76
      })), null;
    },
    get value() {
      return o;
    },
    get origin() {
      return { ...Z };
    },
    get layout() {
      return { ...ce };
    },
    get bounds() {
      const { width: s, height: a } = Be(o);
      return { x: Z.x, y: Z.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = Be(o);
      if (!d) return { x: Z.x, y: Z.y, width: s, height: a };
      const f = No(o, { width: s, height: a }, { ...so(), scale: 1, tagScale: Pt(1, Xn() && !M) });
      return { x: Z.x + f.x, y: Z.y + f.y, width: f.width, height: f.height };
    },
    frameAt(s) {
      const { width: a, height: f } = Be(o);
      if (!d) return { x: Z.x, y: Z.y, width: a, height: f };
      const p = J ? 1 : Po(s), w = No(o, { width: a, height: f }, { ...so(), scale: p, tagScale: J ? 1 : Math.round(Pt(s, Xn() && !M, p) * 20) / 20 });
      return { x: Z.x + w.x, y: Z.y + w.y, width: w.width, height: w.height };
    },
    get focused() {
      return Me;
    },
    setFocused(s) {
      if ($) return;
      const a = Me;
      Me = !!s;
      for (const f of O.values()) f.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", Me);
      a !== Me && (I && (I = null, queueMicrotask(In)), !i && o.lanes[0]?.station ? (fn(), Os(), D(L ?? o)) : Pe && On(Pe), ao());
    },
    setControls(s) {
      $ || (pt = s === "always" || s === "selected" ? s : "off", Cn());
    },
    setLayout(s) {
      if ($) throw new Error("This workshop has been detached.");
      const a = Vr(s);
      i ? i.places(o, a) : Ke(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(ce) && (fn(), ce = a, D(L ?? o));
    },
    whenDrawn: () => Te,
    update(s) {
      if ($) throw new Error("This workshop has been detached.");
      const a = ne(s);
      fn(), o = a;
      const f = T;
      T = c || l(o), D(L ?? o), T !== f && e.refreshGovernance?.();
    },
    preview(s) {
      if ($) throw new Error("This workshop has been detached.");
      const a = s ? ne(s) : null;
      fn(), L = a, Cn(), D(L ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const f = o.lanes.find((p) => p.id === s);
      $ || !f || (se(!1), de = { laneId: s, reason: a, timer: setTimeout(() => se(), 1500) }, Fe(), e.announce?.(`${f.label}: ${a}`));
    },
    setReadOnly(s) {
      c = !!s;
      const a = c || l(o);
      $ || T === a || (fn(), T = a, Cn(), D(L ?? o), e.refreshGovernance?.());
    },
    destroy() {
      $ || (fn(), $ = !0, rt.get(e)?.delete(Xt), mt?.(), A?.(), d?.destroy(), Wo.delete(ar), dn?.remove(), dn = null, ge && clearTimeout(ge.timer), e.element?.removeEventListener?.("pointerdown", cr, !0), cn && clearTimeout(cn), e.element?.ownerDocument?.removeEventListener?.("pointerup", ur, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", fr, !0), ls?.(), u && e.element?.removeEventListener?.("pointerover", dr), e.withPolicyAuthority(() => {
        for (const [s, a] of xe) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
        for (const [s, a] of F) a.parent.relationships?.removeAssociation(s);
        for (const [s, a] of O)
          e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
      }), F.clear(), xe.clear(), O.clear(), P.clear(), B.clear(), Y.clear(), as(), u?.destroy(), wt = !1, In(), e.notifyNodeChanged?.());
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
function Io(e, n, t) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && n?.();
  }, () => {
  });
}
function Zr(e) {
  const n = "card" in e ? e.card : null;
  return n && typeof n == "object" && typeof n.id == "string" ? n.id : null;
}
function Wa(e, n) {
  return e.kind === "candidate" && n.kind === "candidate" ? e.said === n.said && (e.next === n.next || JSON.stringify(e.next) === JSON.stringify(n.next)) : e.kind === n.kind && e.laneId === n.laneId && e.reason === n.reason;
}
function Vr(e) {
  const n = {};
  return e?.lanesPerRow !== void 0 && (n.lanesPerRow = e.lanesPerRow), e?.narrow && (n.narrow = !0), e?.width !== void 0 && (n.width = e.width), n;
}
function qa(e) {
  const n = e.nodes?.allNodes ?? [];
  if (!n.length) return { x: 40, y: 40 };
  let t = -1 / 0, r = 1 / 0;
  for (const o of n)
    t = Math.max(t, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(t + 80), y: Math.round(r) };
}
const ja = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"];
function re(e) {
  return ja.includes(e.kind) ? e.kind : void 0;
}
function be(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Re(e, n = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > n)
    throw new Error(`Labels must contain 1 to ${n} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function za(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const n = Ut(e);
  if (n.length > 80) throw new Error("A card holds up to 80 characters.");
  return n;
}
function Ut(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function $t(e) {
  const n = re(e);
  return n ? Oe(n).cards[0] : Wi;
}
const Kt = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function qo(e) {
  if (typeof e != "string" || !Kt.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function Mi(e) {
  return e.noteId ?? e.id;
}
function Jt(e) {
  const n = Ut(String(e ?? ""));
  if (n.length <= 80) return n;
  const t = n.slice(0, 79), r = t.lastIndexOf(" ");
  return (r > 40 ? t.slice(0, r) : t).trimEnd() + "…";
}
function Pi(e) {
  const n = be(e);
  let t;
  try {
    t = new URL(Re(n.src, 2048));
  } catch {
    throw new Error("Use a full HTTPS address for the image.");
  }
  if (t.protocol !== "https:" || t.username || t.password || t.href.length > 2048)
    throw new Error("Use an HTTPS image address without sign-in details.");
  return { src: t.href, alt: Re(n.alt, 240) };
}
function Ne(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const Ni = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, Da = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function jo(e) {
  const n = be(e), t = {}, r = (i) => {
    if (typeof i != "string" || !Ni.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, l, u) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < l || i > u) throw new Error("A card size is out of range.");
    return i;
  };
  if (n.backgroundColor !== void 0 && (t.backgroundColor = r(n.backgroundColor)), n.textColor !== void 0 && (t.textColor = r(n.textColor)), n.borderColor !== void 0 && (t.borderColor = r(n.borderColor)), n.fontFamily !== void 0) {
    if (typeof n.fontFamily != "string" || !Da.test(n.fontFamily)) throw new Error("Use a plain type family for a card.");
    t.fontFamily = n.fontFamily;
  }
  return n.fontSize !== void 0 && (t.fontSize = o(n.fontSize, 6, 200)), n.borderWidth !== void 0 && (t.borderWidth = o(n.borderWidth, 0, 20)), Object.keys(t).length ? t : void 0;
}
function _i(e) {
  const n = {};
  for (const [t, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        jo({ [t]: r }) && (n[t] = r);
      } catch {
      }
  return jo(n);
}
function zo(e) {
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
function Xr(e) {
  try {
    return !!Dt({ link: e });
  } catch {
    return !1;
  }
}
function Dt(e) {
  const n = be(e), t = {};
  if (n.text !== void 0) {
    if (typeof n.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = n.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    t.text = r;
  }
  if (n.image !== void 0) {
    const r = be(n.image);
    if (!zo(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
    const r = be(n.link), o = r.data;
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
const qn = 96, Fa = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, Ba = ["solid", "dashed", "dotted"], Ha = 1e7;
function jn(e) {
  const n = be(e);
  if (typeof n.id != "string" || !Fa.test(n.id)) throw new Error("A line needs a short id.");
  const t = { id: n.id, parentId: qo(n.parentId), childId: qo(n.childId) };
  if (t.parentId === t.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, l) => {
    const u = n[o];
    if (u != null) {
      if (typeof u != "number" || !Number.isFinite(u) || u < i || u > l) throw new Error("A line's look is out of range.");
      t[o] = u;
    }
  };
  if (n.lineColor !== void 0 && n.lineColor !== null) {
    if (typeof n.lineColor != "string" || !Ni.test(n.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    t.lineColor = n.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), n.lineDash !== void 0 && n.lineDash !== null) {
    if (!Ba.includes(n.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = be(n.targetPoint), i = (l) => typeof l == "number" && Number.isFinite(l) && Math.abs(l) <= Ha;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((l) => l !== "x" && l !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    t.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && t.targetPoint) continue;
    const i = n[o];
    if (i == null) continue;
    const l = be(i), u = (d) => typeof d == "number" && Number.isFinite(d) && d >= 0 && d <= 1;
    if (!u(l.x) || !u(l.y) || Object.keys(l).some((d) => d !== "x" && d !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    t[o] = { x: l.x, y: l.y };
  }
  return t;
}
function Ga(e, n) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const t = e.map(jn).map((r) => Ri(r, n)).filter((r) => r.targetPoint ? n.has(r.parentId) : n.has(r.parentId) || n.has(r.childId));
  if (tn(t.map((r) => r.id), "line ID"), t.length > qn) throw new Error(`A workshop holds up to ${qn} lines.`);
  return t;
}
function Ri(e, n) {
  if (!e.targetPoint || !n.has(e.childId)) return e;
  const { targetPoint: t, ...r } = e;
  return r;
}
function tn(e, n) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${n}.`);
}
function er({ lanes: e, presentationOrder: n }) {
  if (n === void 0) return e.slice();
  if (!Array.isArray(n) || n.length !== e.length || new Set(n).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(n, (t) => {
    const r = e.find((o) => o.id === t);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function Ua(e) {
  return (e.signals ?? []).map((n) => {
    const t = e.cards.some((r) => r.id === n.cardId && r.laneId === n.laneId);
    return { ...n, present: t, text: t ? n.whenPresent : n.whenAbsent };
  });
}
const Rn = (e) => "lane-" + e, Qe = (e) => "card-" + e, Ft = (e) => "image-" + e;
function td(e, n = {}) {
  const t = Ua(e), r = oe.of(n.scope);
  return er(e).map((o) => {
    const i = e.cards.filter((d) => d.laneId === o.id), l = t.filter((d) => d.laneId === o.id), u = [r.lane(o.id)];
    return o.station?.image && u.push(r.image(o.id)), { lane: o, cards: i, signals: l, nodeIds: [...u, ...i.map((d) => r.card(d.id))] };
  });
}
const nr = 5, Wi = 24, Do = 3;
function Ka(e, n, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (l, u) => typeof l == "string" && l.trim().length > 0 && l.length <= u && !/[\u0000-\u001f\u007f<>]/.test(l), i = r.was === void 0 ? void 0 : Ja(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !n.includes(r.from) || r.from === t && !i || Object.keys(r).some((l) => !["by", "at", "sentence", "from", "was"].includes(l)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function Ja(e) {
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
function ne(e) {
  const n = be(e);
  if (n.version !== 1) throw new Error("Unsupported workshop version.");
  if (n.kind !== void 0 && n.kind !== "release-plan" && !re(n)) throw new Error("Unsupported workshop kind.");
  const t = n.kind === "release-plan", r = re(n), o = r ? Oe(r) : void 0, i = { id: Ne }, l = Re(n.title, 120);
  if (!Array.isArray(n.lanes) || n.lanes.length < 2 || n.lanes.length > nr)
    throw new Error("A workshop needs 2 to 5 lanes.");
  const u = o?.cards ?? [Wi, "A workshop supports up to 24 cards."];
  if (!Array.isArray(n.cards) || n.cards.length > u[0]) throw new Error(u[1]);
  const d = n.lanes.map((S) => {
    const m = be(S), L = { id: Ne(m.id), label: Re(m.label) };
    if (m.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (m.capacity !== void 0) {
      const M = t ? 576 : 24;
      if (typeof m.capacity != "number" || !Number.isInteger(m.capacity) || m.capacity < 1 || m.capacity > M)
        throw new Error(`Lane capacity must be a whole number from 1 to ${M}.`);
      L.capacity = m.capacity;
    }
    if (o?.readLane?.(m, L, i), m.station !== void 0) {
      const M = be(m.station), J = (x) => {
        if (typeof x != "number" || !Number.isInteger(x) || x < 0 || x >= Do)
          throw new Error("Use map coordinates from 0 to 2.");
        return x;
      };
      if (!Array.isArray(M.next) || M.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const c = M.next.map(Ne);
      tn(c, "onward stop"), L.station = { column: J(M.column), row: J(M.row), next: c, outcome: Re(M.outcome, 160) }, M.image !== void 0 && (L.station.image = Pi(M.image));
    }
    return L;
  }), y = d.map((S) => S.id);
  tn(y, "lane ID");
  const g = n.weigh === void 0 ? void 0 : Qa(n.weigh, y, !!(t || r || n.experience !== void 0 || d.some((S) => S.station)));
  if (r && d.some((S) => S.station)) throw new Error("A business board has no map stations.");
  if ((t || d.some((S) => S.station)) && !n.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (d.some((S) => S.station) && n.cards.every((S) => S?.free === !0))
    throw new Error("A map needs at least one token.");
  if (d.some((S) => S.station)) {
    if (!d.every((S) => S.station)) throw new Error("Give every station on the map a position.");
    tn(d.map((S) => S.station.column + "," + S.station.row), "map position");
    for (const S of d)
      if (S.station.next.some((m) => m === S.id || !y.includes(m))) throw new Error("Connect each stop to another station on this map.");
  }
  const A = n.cards.map((S) => {
    const m = be(S), L = { id: Ne(m.id), label: r ? Re(m.label) : za(m.label), laneId: Ne(m.laneId) };
    if (!y.includes(L.laneId)) throw new Error("Card refers to an unknown lane.");
    if (m.override !== void 0) {
      if (t || n.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      L.override = Ka(m.override, y, L.laneId);
    }
    if (m.allowedLaneIds !== void 0) {
      if (!Array.isArray(m.allowedLaneIds) || m.allowedLaneIds.length > d.length) throw new Error("Invalid allowed lanes.");
      if (L.allowedLaneIds = m.allowedLaneIds.map(Ne), tn(L.allowedLaneIds, "allowed lane"), !L.allowedLaneIds.includes(L.laneId) && !L.override || !L.allowedLaneIds.every((M) => y.includes(M)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (m.look !== void 0) {
      const M = jo(m.look);
      M && (L.look = M);
    }
    if (m.asNote !== void 0) {
      const M = Dt(m.asNote);
      M && (L.asNote = M);
    }
    if (m.noteId !== void 0 && m.noteId !== L.id && (L.noteId = qo(m.noteId)), m.free !== void 0) {
      if (m.free !== !0 || !d.some((M) => M.station)) throw new Error("Only a map’s cards can be free of its paths.");
      L.free = !0;
    }
    if (o?.readCard(m, L, i), g && m.points !== void 0 && (L.points = Ya(m.points)), t) {
      if (typeof m.points != "number" || !Number.isInteger(m.points) || m.points < 1 || m.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (L.points = m.points, m.dependsOn !== void 0) {
        if (!Array.isArray(m.dependsOn) || m.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        L.dependsOn = m.dependsOn.map(Ne), tn(L.dependsOn, "dependency");
      }
    }
    return L;
  });
  tn(A.map((S) => S.id), "card ID");
  const I = { version: 1, title: l, lanes: d, cards: A };
  if (g && (I.weigh = g), n.experience !== void 0) {
    const S = be(n.experience);
    if (S.version !== 1 || S.kind !== "customer-interviews" && S.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    I.experience = { version: 1, kind: S.kind };
  }
  if (n.signals !== void 0) {
    if (!Array.isArray(n.signals) || n.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    I.signals = n.signals.map((S) => {
      const m = be(S), L = Ne(m.cardId), M = Ne(m.laneId);
      if (!A.some((J) => J.id === L) || !y.includes(M))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Ne(m.id),
        label: Re(m.label),
        cardId: L,
        laneId: M,
        whenPresent: Re(m.whenPresent, 160),
        whenAbsent: Re(m.whenAbsent, 160)
      };
    }), tn(I.signals.map((S) => S.id), "placement outcome ID");
  }
  if (n.lines !== void 0 && !r) {
    const S = Ga(n.lines, new Set(A.map((m) => m.id)));
    S.length && (I.lines = S);
  }
  if (n.presentationOrder !== void 0) {
    if (!Array.isArray(n.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    I.presentationOrder = er({ lanes: d, presentationOrder: n.presentationOrder }).map((S) => S.id);
  }
  if (n.quiz !== void 0 && n.quiz !== null) {
    if (t || r || n.experience !== void 0 || d.some((S) => S.station)) throw new Error("Only a board of plain columns can be a knowledge check.");
    I.quiz = na(n.quiz, y, A.map((S) => S.id));
  }
  if (n.behaviour !== void 0 && (I.behaviour = Ce().validate(n.behaviour, { ...I, kind: n.kind })), n.appearance !== void 0) {
    const S = Es(n.appearance, Ms({ lanes: d, kind: n.kind, nest: n.nest }));
    S && (I.appearance = S);
  }
  if (t)
    return I.kind = "release-plan", Rs(I), I;
  if (r && o) {
    I.kind = r, o.readBoard(n, I, i);
    const S = o.validate(I);
    if (S) throw new Error(S);
    return I;
  }
  for (const S of d)
    if (an({ cards: A.filter((m) => !m.override) }, S.id) > (S.capacity ?? 1 / 0))
      throw new Error(`Lane "${S.label}" exceeds its capacity.`);
  return I;
}
function an(e, n) {
  return e.cards.filter((t) => t.laneId === n && !t.free).length;
}
function Qa(e, n, t) {
  if (t) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = be(e), o = (l) => {
    const u = Ne(l);
    if (!n.includes(u)) throw new Error("A board weighs two of its own columns.");
    return u;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function Ya(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > lt) throw new Error("A card weighs from 1 to " + lt + ".");
  return e;
}
const qi = 65536;
function od(e) {
  const n = JSON.stringify(ne(e)), t = "#" + new URLSearchParams({ model: n }).toString();
  if (t.length > qi) throw new Error("This workshop is too large to open from a link.");
  return t;
}
function rd(e) {
  if (e.length > qi) throw new Error("This workshop is too large to open from a link.");
  const n = new URLSearchParams(e.slice(1)), t = n.get("model");
  if (!e.startsWith("#") || !t || Array.from(n.keys()).length !== 1)
    throw new Error("This link needs one workshop model.");
  let r;
  try {
    r = JSON.parse(t);
  } catch {
    throw new Error("This link contains unreadable workshop data.");
  }
  return ne(r);
}
function tr(e, n, t) {
  const r = re(e);
  return r ? Oe(r).planMove(e, n, t) : void 0;
}
function Bt(e, n) {
  if (re(e)) return e.lanes.filter((r) => tr(e, n.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => ut(e, n, r.id) !== null);
  const t = e.lanes.find((r) => r.id === n.laneId)?.station;
  return t && n.free ? e.lanes : e.lanes.filter((r) => r.id === n.laneId || (!t || t.next.includes(r.id)) && (!n.allowedLaneIds || n.allowedLaneIds.includes(r.id)) && an(e, r.id) < (r.capacity ?? 1 / 0));
}
function Fo(e, n, t) {
  const r = e.cards.find((i) => i.id === n), o = tr(e, n, t);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const i = ut(e, r, t);
    if (!i) throw new Error("Move is unavailable.");
    return i;
  }
  if (!r || !Bt(e, r).some((i) => i.id === t)) throw new Error("Move is unavailable.");
  return r.laneId === t ? e : { ...e, cards: e.cards.map((i) => i === r ? Qt({ ...r, laneId: t }) : i) };
}
function Za(e, n, t) {
  if (!n.cards.find((u) => u.id === t)?.override) return n;
  const o = { ...n, cards: n.cards.map((u) => u.id === t ? Qt(u) : u) };
  let i = !1;
  try {
    ne(o);
  } catch {
    i = !0;
  }
  const l = re(e);
  return !i && l && (i = Oe(l).pastRule?.(o, t) ?? !1), !i && e.behaviour && (i = "refused" in Ce().check(e, o)), i ? n : o;
}
function Qt(e) {
  if (!e.override) return e;
  const { override: n, ...t } = e;
  return t;
}
function gn(e, n, t) {
  const r = or(e, n, t);
  if (!r || r === e) return r;
  const o = Za(e, r, n);
  return e.behaviour && "refused" in Ce().check(e, o) ? null : o;
}
function Va(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function id(e, n) {
  return e.cards.some((t) => t.override) || n.cards.some((t) => t.override);
}
function Xa(e, n) {
  if (!n.override) return !1;
  const t = e.cards.find((r) => r.id === n.id)?.override;
  return !t || JSON.stringify(t) !== JSON.stringify(n.override);
}
function sd(e, n) {
  const t = e.cards.find((o) => o.id === n.id)?.override;
  if (!t || n.override) return !1;
  const r = t.was ?? {};
  return n.laneId === t.from && (r.lag === void 0 || (n.lag ?? 0) === r.lag) && (r.duration === void 0 || n.duration === r.duration) && (r.parentId === void 0 || (n.parentId ?? null) === r.parentId);
}
function ad(e, n) {
  return e.cards.some((t) => t.laneId === n && t.override !== void 0);
}
function ld(e, n, t) {
  const r = e.cards.find((o) => o.id === n);
  return !r || !e.lanes.some((o) => o.id === t) ? "That card or lane is no longer on the board." : r.laneId === t || gn(e, n, t) || ct(e, n, t, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : Je(e, n, t) ?? "That move is not available.";
}
function ji(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function el(e, n, t, r) {
  return { ...ji(t), sentence: (n || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function ct(e, n, t, r) {
  const o = e.cards.find((y) => y.id === n);
  if (!o || o.laneId === t || !e.lanes.some((y) => y.id === t) || !Va(e) || gn(e, n, t)) return null;
  const i = Je(e, n, t) ?? "That move is not available.", l = or(e, n, t), u = l && l !== e ? l : re(e) ? { ...e, cards: [...e.cards.filter((y) => y.id !== n), o] } : e, d = el(o, i, r);
  try {
    return ne({ ...u, cards: u.cards.map((y) => y.id === n ? { ...Qt(y), laneId: t, override: d } : y) });
  } catch {
    return null;
  }
}
function dd(e, n, t) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!n.cards.some((i) => i.override || r.get(i.id)?.override)) return n;
  const o = n.cards.map((i) => {
    const l = r.get(i.id), u = Qt(i);
    if (!l) return u;
    const d = l.laneId !== i.laneId, y = (l.lag ?? 0) !== (i.lag ?? 0) || l.duration !== i.duration || (l.parentId ?? null) !== (i.parentId ?? null);
    if (!d && !y) return l.override ? { ...u, override: l.override } : u;
    if (!i.override) return u;
    if (d && !y) {
      const m = ct(e, i.id, i.laneId, t)?.cards.find((L) => L.id === i.id)?.override;
      return m ? { ...u, override: m } : u;
    }
    const g = e.kind === "launch-plan" || e.kind === "hiring-plan", A = re(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : g ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...d ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!A.length) return u;
    const I = _e(e, A, { actor: { by: ji(t).by, via: "chat" }, now: t.at }), S = "refused" in I ? void 0 : I.workshop.cards.find((m) => m.id === i.id);
    return S?.override && S.laneId === i.laneId && (S.lag ?? 0) === (i.lag ?? 0) && S.duration === i.duration && (S.parentId ?? null) === (i.parentId ?? null) ? { ...u, override: S.override } : u;
  });
  return { ...n, cards: o };
}
const nl = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Bo(e) {
  if (!e.override) return null;
  const n = new Date(e.override.at), t = Number.isNaN(n.getTime()) ? "" : " · " + nl[n.getMonth()] + " " + n.getDate();
  return "Moved anyway by " + e.override.by + t;
}
function or(e, n, t) {
  const r = e.cards.find((l) => l.id === n);
  if (!r || !e.lanes.some((l) => l.id === t)) return null;
  if (r.laneId === t) return e;
  if (e.kind === "release-plan") return ut(e, r, t);
  const o = tr(e, n, t);
  if (o !== void 0) return o;
  const i = yl(e, n, t);
  return i || (t === "prototype" && vn(e) === "customer-interviews" ? null : Bt(e, r).some((l) => l.id === t) ? Fo(e, n, t) : null);
}
function ei(e, n) {
  return e.lanes.filter((t) => gn(e, n, t.id) !== null);
}
function Je(e, n, t) {
  const r = or(e, n, t);
  if (r !== null) {
    const A = r === e || !e.behaviour ? null : Ce().check(e, r);
    return A && "refused" in A ? A.refused.sentence : null;
  }
  const o = e.cards.find((A) => A.id === n), i = e.lanes.find((A) => A.id === t);
  if (!o || !i) return "That move is not available.";
  const l = re(e), u = l && Oe(l).refusal;
  if (u) return u(e, n, t);
  const d = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(t)) return d;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return d;
    const A = yn(e, t), I = { ...e, lanes: e.lanes.map((m) => m === i ? { id: i.id, label: i.label } : m) }, S = ut(I, o, t);
    return S ? `Needs ${yn(S, t) - A} points. It already holds ${A} of ${i.capacity} points.` : d;
  }
  const y = e.lanes.find((A) => A.id === o.laneId);
  if (y?.station && !o.free && !y.station.next.includes(t)) return `${i.label} can't be reached from ${y.label}.`;
  const g = an(e, t);
  if (i.capacity !== void 0 && g >= i.capacity && !(y?.station && o.free)) {
    const A = y?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${g} of ${i.capacity} ${A}.`;
  }
  return d;
}
function Ao(e) {
  return !0;
}
function tl(e) {
  return !e.kind && !e.lanes.some((n) => n.station) && !vn(e);
}
function ol(e) {
  const n = vn(e);
  return n ? "This workshop keeps the cards it came with: " + (n === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function rl(e) {
  const n = Ut(e), t = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(n), r = t ? Number(t[2]) : 1;
  return { label: (t ? t[1] : n).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const il = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function zn(e, n) {
  const t = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof n == "string" && il.test(n) && !t.has(n) ? n : ft(e, "card");
}
function pn(e, n, t) {
  const r = e.lanes.find((u) => u.id === n);
  if (!r) return "That lane is no longer on the board.";
  const o = ol(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= $t(e) ? `This board is at its size limit of ${$t(e)} cards. Remove a card to make room.` : (Array.isArray(t?.lines) ? t.lines.length : t?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Hi(e, n, t) ? null : Je(Bi(e, n, t), zn(e, t.id), n);
  if (re(e)) {
    if (Array.isArray(t.lines) ? t.lines.length : t.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const u = Gi(e, n, t);
    return typeof u == "string" ? u : ni(e, u);
  }
  if (e.cards.length >= $t(e)) return `This board is at its size limit of ${$t(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((u) => u.station);
  if (i && (Array.isArray(t?.lines) ? t.lines.length : t?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const l = an(e, n);
  if (r.capacity !== void 0 && !i && l >= r.capacity) return `It already holds ${l} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (t.lines !== void 0) {
    const u = Di(t.lines);
    if (!u) return "A line of this note can't be joined to a card.";
    const d = new Set((e.lines ?? []).map((y) => y.id));
    if ((e.lines?.length ?? 0) + u.filter((y) => !d.has(y.id)).length > qn)
      return `A workshop holds up to ${qn} lines.`;
  }
  return ni(e, { ...e, cards: [...e.cards, { id: zn(e, t.id), label: Jt(rr(t) || kn(e)), laneId: n }] });
}
function ni(e, n) {
  if (!e.behaviour) return null;
  const t = Ce().check(e, n);
  return "refused" in t ? t.refused.sentence : null;
}
function zi(e) {
  try {
    return e && typeof e == "object" ? _i(e) : void 0;
  } catch {
    return;
  }
}
function Ho(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const n = {};
  for (const [t, r] of Object.entries(e))
    try {
      Dt({ [t]: r }) && (n[t] = r);
    } catch {
    }
  return Object.keys(n).length ? Dt(n) : void 0;
}
function Di(e) {
  const n = Array.isArray(e) ? e : [e], t = [];
  for (const r of n) {
    let o = null;
    try {
      o = jn(r);
    } catch {
      const i = (u) => {
        const { id: d, parentId: y, childId: g, targetPoint: A } = be(r);
        return jn({ id: d, parentId: y, childId: g, ...u ? { targetPoint: A } : {} });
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
function Yt(e, n, t) {
  return n === t || e.parentId !== n && e.childId !== n ? e : { ...e, parentId: e.parentId === n ? t : e.parentId, childId: e.childId === n ? t : e.childId };
}
function Ln(e, n, t) {
  return e && e.map((r) => Yt(r, n, t));
}
function Fi(e, n) {
  const t = new Map(n.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !t.has(r.id)), ...t.values()];
}
function it(e, n, t, r) {
  if (pn(e, n, t) !== null) return null;
  if (e.kind === "release-plan") return Hi(e, n, t, r);
  if (re(e)) {
    const M = Gi(e, n, t), J = M.cards[M.cards.length - 1], c = r === void 0 ? -1 : e.cards.findIndex((x) => x.id === r && x.laneId === n);
    return c < 0 ? M : { ...M, cards: [...e.cards.slice(0, c), J, ...e.cards.slice(c)] };
  }
  const o = zi(t.look), i = rr(t), l = i || kn(e);
  let u = Ho(t.asNote);
  i || (u = { ...u, text: "" }), l.length > 80 && u?.text === void 0 && l.length <= 4e3 && (u = { ...u, text: l });
  const d = zn(e, t.id), y = d !== t.id && typeof t.id == "string" && Kt.test(t.id) ? t.id : void 0, g = e.lanes.some((M) => M.station), A = e.weigh && !u?.text ? fa(l) : void 0, I = {
    id: d,
    label: Jt(A?.weight ? A.label : l),
    laneId: n,
    ...A?.weight ? { points: A.weight } : {},
    ...o ? { look: o } : {},
    ...u ? { asNote: u } : {},
    ...y ? { noteId: y } : {},
    ...g ? { free: !0 } : {}
  }, S = r === void 0 ? -1 : e.cards.findIndex((M) => M.id === r && M.laneId === n), m = S < 0 ? [...e.cards, I] : [...e.cards.slice(0, S), I, ...e.cards.slice(S)], L = t.lines === void 0 ? void 0 : Fi(e, Di(t.lines).map((M) => Yt(M, t.id, I.id)));
  return ne({ ...e, cards: m, ...L ? { lines: L } : {} });
}
function Bi(e, n, t, r) {
  const { label: o, points: i } = rl(typeof t.label == "string" ? t.label : ""), l = zn(e, t.id), u = l !== t.id && typeof t.id == "string" && Kt.test(t.id) ? t.id : void 0, d = { id: l, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...u ? { noteId: u } : {} }, y = r === void 0 ? -1 : e.cards.findIndex((g) => g.id === r && g.laneId === n);
  return { ...e, cards: y < 0 ? [...e.cards, d] : [...e.cards.slice(0, y), d, ...e.cards.slice(y)] };
}
function Hi(e, n, t, r) {
  const o = Bi(e, n, t, r), i = zn(e, t.id), l = o.cards.find((d) => d.id === i);
  if (l.laneId === n) return ne(o);
  const u = ut(o, l, n);
  return u ? ne(u) : null;
}
function Gi(e, n, t) {
  const r = rr(t), o = Oe(re(e)).fromNote(e, r, kn(e, t.under), t);
  if (typeof o == "string") return o;
  const i = _e(e, [{
    kind: "add_card",
    lane: { id: n },
    ...o,
    ...t.under && { under: { id: t.under } },
    ...t.cell && { row: t.cell.row, col: t.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const l = i.workshop.cards, u = zn(e, t.id), d = u !== t.id && typeof t.id == "string" && Kt.test(t.id) ? t.id : void 0, y = zi(t.look), g = r ? Ho(t.asNote) : { ...Ho(t.asNote), text: "" };
  l[l.length - 1] = {
    ...l[l.length - 1],
    id: u,
    ...d ? { noteId: d } : {},
    ...y ? { look: y } : {},
    ...g ? { asNote: g } : {}
  };
  const A = Oe(re(e));
  return typeof t.day == "number" && Number.isFinite(t.day) && A.landNote ? A.landNote(i.workshop, u, t.day) : i.workshop;
}
function rr(e) {
  return typeof e?.label == "string" ? Ut(e.label) : "";
}
function ti(e, n) {
  const t = n.asNote?.text;
  return t === "" && (n.label === kn(e, n.parentId) || n.label === kn(e)) ? "" : t !== void 0 && t !== "" && Jt(t) === n.label ? t : Go(e, n);
}
function Ui(e, n) {
  if (e.kind === "release-plan") return n.label + `
` + n.points + " points";
  if (e.weigh && n.points !== void 0) {
    const i = Bo(n);
    return n.label + `
weight ` + n.points + (i ? `
` + i : "");
  }
  const t = re(e), r = Bo(n), o = t ? Oe(t).cardText(e, n) : n.label;
  return r ? o + `
` + r : o;
}
function Go(e, n) {
  if (e.kind === "release-plan") return n.label + " · " + n.points + (n.points === 1 ? " point" : " points");
  if (e.weigh && n.points !== void 0) return n.label + " · weight " + n.points;
  const t = re(e);
  return t ? Oe(t).noteText(e, n) : n.label;
}
function Nt(e, n) {
  const t = e.cards.find((r) => r.id === n);
  if (!t) return "That card is no longer on the board.";
  if (vn(e)) return "This card stays on the board.";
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
function oi(e, n, t = Ki(e, n)) {
  if (Nt(e, n) !== null) return null;
  const r = e.cards.filter((i) => i.id !== n).map((i) => {
    if (!i.dependsOn?.includes(n)) return i;
    const l = { ...i, dependsOn: i.dependsOn.filter((u) => u !== n) };
    return l.dependsOn.length || delete l.dependsOn, l;
  }), o = e.lines?.map((i) => Yt(i, n, t));
  return ne({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function sl(e, n, t = Ki(e, n)) {
  const r = new Set(e.cards.filter((l) => l.id !== n).map((l) => l.id)), o = (e.lines ?? []).filter((l) => l.parentId === n || l.childId === n).map((l) => Yt(l, n, t)), i = (l) => r.has(l.parentId) || r.has(l.childId);
  return { stay: o.filter(i), leave: o.filter((l) => !i(l)) };
}
function Ki(e, n) {
  const t = e.cards.find((r) => r.id === n);
  return t ? Mi(t) : n;
}
function So(e, n) {
  return (e.lines ?? []).filter((t) => t.parentId === n || t.childId === n);
}
function at(e, n) {
  if (e.kind) return al;
  let t;
  try {
    t = jn(n);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return t = Ri(t, r), (t.targetPoint ? !r.has(t.parentId) : !r.has(t.parentId) && !r.has(t.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === t.parentId || i.id === t.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === t.id) && (e.lines?.length ?? 0) >= qn ? `A workshop holds up to ${qn} lines.` : null;
}
const al = "Lines join the cards of a lane workshop to notes and to each other.";
function _t(e, n) {
  return at(e, n) !== null ? null : ne({ ...e, lines: Fi(e, [jn(n)]) });
}
function ri(e, n) {
  return (e.lines ?? []).some((t) => t.id === n) ? ne({ ...e, lines: e.lines.filter((t) => t.id !== n) }) : e;
}
function Ji(e, n, t, r = {}) {
  const o = new Set((e.lines ?? []).map((l) => l.id));
  let i = `${n}->${t}`;
  for (let l = 2; o.has(i); l++) i = `${n}->${t}~${l}`;
  return jn({ showChildArrow: !0, ...r, id: i, parentId: n, childId: t });
}
function ll(e, n) {
  const t = (e.lines ?? []).filter((r) => r.parentId !== n && r.childId !== n);
  return t.length === (e.lines?.length ?? 0) ? e : { ...e, lines: t };
}
function Qi(e, n) {
  return Yi(e, n, !1);
}
function nn(e, n) {
  return Yi(e, n, !0);
}
function Yi(e, n, t) {
  const r = e.lanes.find((I) => I.id === n);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const I = yn(e, n);
    return r.capacity ? I + (t ? " of " : " / ") + r.capacity + " points" : I + " points";
  }
  const o = re(e);
  if (o) return Oe(o).caption(e, n);
  const i = kl(e, n);
  if (i) return "$" + i.amount + " · " + i.description;
  const l = e.cards.filter((I) => I.laneId === n).length, u = e.behaviour ? Ce().laneLimit(e, n) : r.capacity, d = an(e, n), y = (I) => I + (I === 1 ? " card" : " cards");
  if (t) {
    const I = ii(e, n) ? ", weighing " + Eo(e, n) : "";
    return u !== void 0 && d !== l ? d + " of " + u + " · " + y(l - d) + I : (u !== void 0 ? l + " of " + u : y(l)) + I;
  }
  const g = u !== void 0 && d !== l ? d + " / " + u + " · +" + (l - d) : u !== void 0 ? l + " / " + u : String(l);
  if (!ii(e, n)) return g;
  const A = (e.weigh.for === n ? "+" : "−") + Eo(e, n);
  return u !== void 0 ? g + " · " + A : A;
}
const ii = (e, n) => !!(e.weigh && (e.weigh.for === n || e.weigh.against === n));
function dl(e, n) {
  const t = e.lanes.find((o) => o.id === n);
  if (!t || t.station || re(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? Ce().laneLimit(e, n) : t.capacity;
  return r !== void 0 && an(e, n) >= r;
}
const Dn = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, En = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function Zi(e, n = Dn, t = 28, r) {
  const { pitch: o, row: i, top: l } = n, u = !!e.lanes[0].station, d = e.lanes.map((A) => e.cards.filter((I) => I.laneId === A.id).length), y = l + Math.max(1, ...r ?? d) * i + 36, g = e.lanes.map((A, I) => ({
    x: u ? A.station.column * (o + t) : I * o,
    y: u ? A.station.row * y : 0
  }));
  return {
    points: g,
    width: Math.max(...g.map((A) => A.x)) + o,
    height: Math.max(...g.map((A, I) => A.y + l + (u ? Math.max(1, d[I]) : d[I] + 1) * i))
  };
}
function cd() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function ft(e, n) {
  const t = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; t.has(n + "-" + r); ) r++;
  return n + "-" + r;
}
function Vi(e) {
  const n = ne(e);
  if (n.kind || n.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return n;
}
function cl(e, n) {
  const t = Vi(e), r = ft(t, "lane");
  return t.lanes.push({ id: r, label: n.label, ...n.capacity === void 0 ? {} : { capacity: n.capacity } }), t.presentationOrder?.push(r), ne(t);
}
function ul(e, n, t) {
  const r = Vi(e);
  return r.cards.push({
    id: ft(r, "card"),
    label: t.label,
    laneId: n,
    ...t.allowedLaneIds === void 0 ? {} : { allowedLaneIds: t.allowedLaneIds }
  }), ne(r);
}
function ud() {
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
function si(e, n, t) {
  const r = ne(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((g) => g.id === n);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= nr) throw new Error("A map can have up to five stations.");
  const i = Re(t?.label), l = Re(t?.outcome, 160), u = ft(r, "station");
  let d, y = 1 / 0;
  for (let g = 0; g < Do; g++)
    for (let A = 0; A < Do; A++) {
      if (r.lanes.some((S) => S.station.column === A && S.station.row === g)) continue;
      const I = Math.abs(o.station.column - A) + Math.abs(o.station.row - g);
      I < y && (y = I, d = { column: A, row: g });
    }
  if (!d) throw new Error("There is no free station position.");
  return o.station.next.push(u), r.lanes.push({ id: u, label: i, station: { ...d, next: [], outcome: l, ...t.image === void 0 ? {} : { image: Pi(t.image) } } }), r.presentationOrder?.push(u), r;
}
const fd = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, Uo = (e) => "caption-" + e, _n = (e) => "column-" + e, ai = "rules-board";
function ht(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function hd(e, n) {
  const t = ht(n);
  return t ? t + ":" + e : e;
}
const oe = {
  lane: Rn,
  card: Qe,
  image: Ft,
  caption: Uo,
  column: _n,
  rules: ai,
  of(e) {
    const n = ht(e), t = (r) => n ? n + ":" + r : r;
    return {
      lane: (r) => t(Rn(r)),
      card: (r) => t(Qe(r)),
      image: (r) => t(Ft(r)),
      caption: (r) => t(Uo(r)),
      column: (r) => t(_n(r)),
      rules: t(ai)
    };
  }
};
function Xi(e, n) {
  if (!n) return;
  const t = (r) => n + ":" + r;
  for (const r of e) {
    r.options.id = t(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = t(o.id)), o.parentId = t(o.parentId), o.childId = t(o.childId);
  }
}
function es(e, n) {
  let t = 2;
  for (; n(`${e}--${t}`); ) t++;
  return `${e}--${t}`;
}
function mn(e, n, t) {
  const r = Math.max(0, Math.min(t, e / 2, n / 2)), o = e, i = n;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function li(e, n) {
  const t = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - n) + 255 * n).toString(16).padStart(2, "0");
  return "#" + t(1) + t(3) + t(5);
}
function di(e, n, t, r) {
  for (let o = n; o > 11; o--) {
    const i = Math.max(1, Math.floor(t / (o * 0.55)));
    if (e.split(`
`).reduce((u, d) => u + Math.max(1, Math.ceil(d.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(n, 11);
}
const ns = 152, Ko = ns + 12, fl = 12;
function hl(e, n) {
  const t = e?.lanesPerRow;
  if (t === void 0) return n;
  if (typeof t != "number" || !Number.isInteger(t) || t < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(t, n);
}
function Ke(e, n = {}) {
  const t = ne(e), { pitch: r, row: o, top: i } = Dn, l = t.lanes.map((I) => t.cards.filter((S) => S.laneId === I.id).length), u = (I) => Math.max(l[I], (Array.isArray(n.rows) ? n.rows[I] : n.rows) ?? 0), d = !!t.lanes[0].station, y = t.lanes.some((I) => I.station?.image), g = hl(n.layout, t.lanes.length), A = [];
  if (d) {
    const { points: I } = Zi(t, void 0, void 0, Array.isArray(n.rows) ? n.rows : void 0);
    t.lanes.forEach((S, m) => A.push({
      laneId: S.id,
      x: I[m].x,
      y: I[m].y + (y ? S.station.row * Ko : 0),
      width: r,
      height: i + (S.station.image ? Ko : 0) + Math.max(1, u(m)) * o,
      column: S.station.column,
      row: S.station.row
    }));
  } else {
    let I = 0;
    for (let S = 0; S < t.lanes.length; S += g) {
      const m = t.lanes.slice(S, S + g), L = i + (Math.max(...m.map((M, J) => u(S + J))) + 1) * o;
      m.forEach((M, J) => A.push({ laneId: M.id, x: J * r, y: I, width: r, height: L, column: J, row: S / g })), I += L + fl;
    }
  }
  return { places: A, width: Math.max(...A.map((I) => I.x + I.width)), height: Math.max(...A.map((I) => I.y + I.height)) };
}
function ts(e, n, t = {}) {
  const r = t.captionFontSize ?? Math.max(11, (t.fontSize ?? $n.fontSize) - 1), o = Qi(e, n.laneId), { label: i, counter: l } = ki(n.x, n.y, Math.max(40, Math.ceil(o.length * r * 0.6) + 24), Dn.width, sa(r), la(e));
  return { label: i, value: l };
}
function pl(e, n) {
  const { pitch: t, width: r, row: o, height: i, top: l } = Dn, u = n.origin ?? { x: 0, y: 0 }, d = !!e.lanes[0].station, { places: y } = Ke(e, n), g = n.style ?? {}, A = g.textColor ?? $n.fontColor, I = g.borderColor ?? $n.borderColor, S = g.borderWidth ?? $n.borderWidth, m = g.cornerRadius ?? 0, L = g.fontSize ?? $n.fontSize, M = g.laneFontSize ?? L + 2, J = g.captionFontSize ?? Math.max(11, L - 1), c = [], x = /* @__PURE__ */ new Map(), C = Object.fromEntries(Object.entries({
    backgroundColor: g.backgroundColor,
    textColor: g.textColor,
    fontFamily: g.fontFamily,
    borderColor: g.borderColor,
    borderWidth: g.borderWidth,
    cornerRadius: g.cornerRadius
  }).filter(([, O]) => O !== void 0));
  C.backgroundColor && !C.borderColor && (C.borderColor = wi(C.backgroundColor) ?? zr.borderColor);
  const T = (O) => {
    const P = { options: {
      shapeHint: "rectangle",
      vectorPath: mn(O.width, O.height, m),
      foregroundColor: A,
      borderColor: I,
      borderWidth: S,
      ...g.fontFamily ? { fontFamily: g.fontFamily } : {},
      ...O
    }, relationships: { associations: [] } };
    return c.push(P), P;
  };
  if (e.lanes.forEach((O, P) => {
    const F = y[P], B = u.x + F.x, Y = u.y + F.y, H = O.station?.image;
    T({
      id: _n(O.id),
      text: "",
      name: O.label,
      xPos: B + 2,
      yPos: Y,
      width: t - 4,
      height: F.height,
      vectorPath: mn(t - 4, F.height, m ? m + 2 : 0),
      backgroundColor: d ? "#fcf9ed" : li(En[P], 0.6),
      borderColor: d ? "#a8b5aa" : li(En[P], 0.1),
      borderWidth: 1,
      ...d ? { borderStyle: "dashed" } : {}
    });
    const V = d ? null : ts(e, F, g), $e = V?.label ?? { x: B + 8 - u.x, y: Y + 6 - u.y, width: r, height: 58 }, we = da(O.label, M, $e.width - 16, $e.height - 8);
    T({
      id: Rn(O.id),
      text: we.text,
      name: O.label,
      xPos: u.x + $e.x,
      yPos: u.y + $e.y,
      width: $e.width,
      height: $e.height,
      backgroundColor: En[P],
      fontSize: we.fontSize
    });
    const le = d ? "" : Qi(e, O.id), Ye = J, Ee = V?.value ?? { x: B + 8 - u.x, y: Y + 68 - u.y, width: r, height: 22 };
    T({
      id: Uo(O.id),
      text: le,
      name: O.label,
      xPos: u.x + Ee.x,
      yPos: u.y + Ee.y,
      width: Ee.width,
      height: Ee.height,
      vectorPath: mn(Ee.width, Ee.height, d ? 0 : Math.round(Ee.height / 2)),
      backgroundColor: d ? "transparent" : dl(e, O.id) ? En[P % En.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: Ye
    }), H && c.push({ options: {
      id: Ft(O.id),
      name: H.alt,
      text: "",
      xPos: B + 8,
      yPos: Y + l,
      width: r,
      height: ns,
      shapeHint: "rectangle",
      image: H.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), e.cards.filter((Ie) => Ie.laneId === O.id).forEach((Ie, de) => {
      const ge = Ui(e, Ie), ln = d ? r - 20 : r, Te = d ? i - 6 : i, We = d && !Ie.free, ye = !We && !Ie.look && !g.card && !g.plainCards ? { ...zr, ...C } : g.card, ve = We ? {} : { ...ye, ...Ie.look }, Ae = We ? m : ye?.cornerRadius ?? m, xn = We || Ie.look ? void 0 : ye?.effect;
      x.set(Qe(Ie.id), Ae), T({
        id: Qe(Ie.id),
        text: ge,
        name: Ie.label,
        xPos: B + (d ? 18 : 8),
        yPos: Y + l + (H ? Ko : 0) + de * o,
        width: ln,
        height: Te,
        ...Ae !== m ? { vectorPath: mn(ln, Te, Ae) } : {},
        backgroundColor: We ? "#ffda75" : ve.backgroundColor ?? g.backgroundColor ?? $n.backgroundColor,
        ...ve.textColor ? { foregroundColor: ve.textColor } : {},
        ...ve.fontFamily ? { fontFamily: ve.fontFamily } : {},
        ...ve.borderColor ? { borderColor: ve.borderColor } : {},
        ...ve.borderWidth !== void 0 ? { borderWidth: ve.borderWidth } : {},
        ...xn ? { filters: { vect: xn } } : {},
        fontSize: di(ge, ve.fontSize ?? L, ln - 16, Te - 8)
      });
    });
  }), e.appearance) for (const { options: O } of c) {
    const P = Ns(e.appearance, O.id, {
      fill: O.backgroundColor,
      line: O.borderColor,
      lineWidth: O.borderWidth,
      fontSize: O.fontSize,
      height: O.height
    });
    P.height !== O.height && (O.vectorPath = mn(O.width, P.height, x.get(O.id) ?? g.card?.cornerRadius ?? m), P.fontSize = di(String(O.text ?? ""), P.fontSize ?? L, O.width - 16, P.height - 8)), Object.assign(O, { backgroundColor: P.fill, borderColor: P.line, borderWidth: P.lineWidth, fontSize: P.fontSize, height: P.height }, P.weight && { fontWeight: P.weight });
  }
  const $ = new Map(c.map((O) => [O.options.id, O]));
  for (const O of e.lanes)
    O.station && ($.get(_n(O.id)).relationships.associations = O.station.next.map((P) => ({
      id: O.id + "-to-" + P,
      parentId: _n(O.id),
      childId: _n(P),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const O of e.cards)
      for (const P of O.dependsOn ?? []) {
        const F = Qe(P), B = Qe(O.id);
        $.get(F).relationships.associations.push({
          id: `dependency-${P.length}-${P}-${O.id}`,
          parentId: F,
          childId: B,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (Xi(c, ht(n.scope)), n.beside) {
    const O = new Set(n.beside), P = new Set(c.map((Y) => Y.options.id)), F = /* @__PURE__ */ new Map();
    for (const Y of [...P]) {
      if (!O.has(Y)) continue;
      const H = es(Y, (V) => O.has(V) || P.has(V));
      P.add(H), F.set(Y, H);
    }
    const B = (Y) => F.get(Y) ?? Y;
    for (const Y of c) {
      Y.options.id = B(Y.options.id);
      for (const H of Y.relationships.associations)
        H.parentId = B(H.parentId), H.childId = B(H.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: c };
}
function pd(e, n, t = {}) {
  return e.behaviour ? Ce().note(e, n, t) : null;
}
function ml(e, n) {
  const t = ne(e), r = ht(n?.scope);
  if (n?.native) return pl(t, n);
  const { width: o, row: i, height: l, top: u } = Dn, d = [];
  function y(m, L, M, J, c, x) {
    d.push({ options: {
      id: m,
      text: L,
      name: L,
      xPos: M,
      yPos: J,
      width: o,
      height: c,
      shapeHint: "rectangle",
      backgroundColor: x,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: g } = Zi(t), A = 152, I = A + 12, S = t.lanes.some((m) => m.station?.image);
  t.lanes.forEach((m, L) => {
    const M = g[L].x, J = g[L].y + (S ? (m.station?.row ?? 0) * I : 0), c = m.station?.image, x = t.kind === "release-plan" ? m.label + `
` + (m.capacity ? yn(t, m.id) + " / " + m.capacity + " points" : yn(t, m.id) + " points") : m.label;
    y(Rn(m.id), x, M, J, u - 12, En[L]), c && d.push({ options: {
      id: Ft(m.id),
      name: c.alt,
      text: "",
      xPos: M,
      yPos: J + u,
      width: o,
      height: A,
      shapeHint: "rectangle",
      image: c.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), t.cards.filter((C) => C.laneId === m.id).forEach((C, T) => y(Qe(C.id), Ui(t, C), M, J + u + (c ? I : 0) + T * i, l, "#fffdf6"));
  });
  for (const m of t.lanes) {
    if (!m.station) continue;
    const L = d.find((M) => M.options.id === Rn(m.id));
    L.relationships.associations = m.station.next.map((M) => ({ id: m.id + "-to-" + M, parentId: L.options.id, childId: Rn(M), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), L.options.text = m.label + `
` + m.station.outcome, L.options.fontSize = 13;
  }
  if (t.kind === "release-plan") {
    const m = new Map(d.map((L) => [L.options.id, L]));
    for (const L of t.cards)
      for (const M of L.dependsOn ?? []) {
        const J = Qe(M), c = Qe(L.id);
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
  return Xi(d, r), { options: { name: t.title }, shareId: "", nodes: d };
}
function wl(e, n = {}, t) {
  const r = ne(e), o = n.narrow ? void 0 : n.width;
  if (re(r)) {
    if (!t) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: u, height: d } = t.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(u, o ?? 0), height: d };
  }
  const { width: i, height: l } = Ke(r, {});
  return { width: Math.max(nr * Dn.pitch, i), height: l };
}
function gl(e, n, t = 1, r = 32) {
  let o = e.x;
  const i = n.filter((l) => [l.x, l.y, l.width, l.height].every(Number.isFinite));
  for (let l = 0; l <= i.length; l++) {
    const u = i.find((d) => o < d.x + d.width + r && o + e.width > d.x - r && e.y < d.y + d.height + r && e.y + e.height > d.y - r);
    if (!u) break;
    o = t > 0 ? u.x + u.width + r : u.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const md = {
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
}, Jo = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], ir = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function wd() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: Jo.map(({ id: e, who: n, quote: t }) => ({ id: e, label: n + " · " + t, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: Jo.map(({ id: e, action: n, signal: t }) => ({ id: "test-" + e, label: n, cardId: e, laneId: "prototype", whenPresent: t, whenAbsent: "Still in the interview notes." }))
  };
}
function gd() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...ir.map(({ id: e, label: n, rate: t }) => ({ id: e, label: n + " · " + t }))],
    cards: ["First", "Second", "Third"].map((e, n) => ({ id: "fund-" + n, label: e + " $200", laneId: n === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function vn(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const n = e.experience.kind, t = n === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...ir.map((r) => r.id)];
  if (!(e.lanes.length !== t.length || !e.lanes.every((r) => t.includes(r.id))) && !(n === "customer-interviews" && (!e.cards.every((r) => Jo.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return n;
}
function yl(e, n, t) {
  const r = vn(e), o = e.cards.find((l) => l.id === n);
  if (!r || !o || o.laneId === t) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (t !== "prototype") return null;
    const l = e.cards.find((u) => u.laneId === t);
    if (l) {
      if (!Bt(e, l).some((u) => u.id === "interviews")) return null;
      i = Fo(e, l.id, "interviews");
    }
  }
  return Bt(i, o).some((l) => l.id === t) ? Fo(i, n, t) : null;
}
function kl(e, n) {
  if (vn(e) !== "experiment-budget") return null;
  const t = ir.find((i) => i.id === n), r = e.cards.filter((i) => i.laneId === n).length, o = r * (t?.per ?? 0);
  return { amount: r * 200, description: t ? o + " " + (o === 1 ? t.single : t.unit) : "unallocated" };
}
export {
  Sa as CHROME_CHIPS_MAX_SCALE,
  Ai as CHROME_MAX_SCALE,
  zr as DEFAULT_CARD_LOOK,
  $n as DEFAULT_NOTE_STYLE,
  Aa as DRAFT_TAG,
  ra as H,
  yo as L,
  Gl as PLAIN_CARD_FILL,
  ui as WORKSHOP_BOARD_KINDS,
  Et as WorkshopReferenceError,
  Hl as a,
  si as addWorkshopBranch,
  ul as addWorkshopCard,
  cl as addWorkshopLane,
  Ll as appearanceChips,
  Tl as appearanceEditsBetween,
  Ms as appearanceKeys,
  Ns as appearanceLook,
  Wn as appearancePalette,
  Rt as appearanceQuadrants,
  ql as applyPlacements,
  _e as applyWorkshopEdits,
  nd as attachWorkshop,
  Bt as availableLanes,
  Bl as b,
  pd as behaviourNote,
  en as blend,
  Gr as boardBadgeShapes,
  No as boardChromeBox,
  Ca as boardChromeLabel,
  Si as boardChromeLayout,
  Hr as boardChromeShapes,
  Xl as boardChromeStyles,
  Zo as boardLegend,
  ja as businessBoardKinds,
  re as businessKind,
  Mn as c,
  ha as canHangPanel,
  wi as cardEdge,
  ir as channels,
  Zs as checkWorkshopReplacement,
  me as chromeInk,
  Po as chromeScaleAt,
  Pt as chromeTagScaleAt,
  zs as countWord,
  ka as createBoardLayer,
  gd as createBudgetWorkshop,
  wd as createInterviewWorkshop,
  cd as createLaneWorkshop,
  ud as createWorkshopMap,
  tt as d,
  rd as decodeWorkshopFragment,
  Vl as describeFocusDarkroom,
  _l as describeWorkshopEdits,
  Ul as e,
  od as encodeWorkshopFragment,
  da as f,
  zl as gradeQuiz,
  Sl as handoffSummary,
  Ql as hangGalleryPanel,
  md as industrialWorkshop,
  Zl as initialFocusDarkroom,
  Jo as interviews,
  Bs as isRuleEdit,
  la as l,
  En as laneColors,
  Pn as layerInk,
  wn as listed,
  It as listeningRoom,
  Ol as listeningRoomCaption,
  Fl as markQuizResults,
  lt as maxCardWeight,
  Wi as maxWorkshopCards,
  qn as maxWorkshopLines,
  Kl as moonGallery,
  Fo as moveWorkshopCard,
  Nl as named,
  ft as nextWorkshopId,
  fd as nightTransfer,
  Yl as normalizeFocusDarkroom,
  Cl as normalizeListeningRoom,
  Jl as normalizeMoonGallery,
  xl as normalizeOfflineHandoff,
  vl as offlineHandoff,
  yl as planStartupMove,
  Ds as pointing,
  vi as printFields,
  Gt as quizAnswerRule,
  Ue as quizLimits,
  jr as quizMarkLook,
  Vs as quizQuestionTypes,
  Dl as quizScoreText,
  jl as quizStageBoard,
  ca as r,
  Rl as readAnswerQuestions,
  Es as readAppearance,
  mi as readPlacements,
  na as readQuiz,
  Wl as readQuizKey,
  pi as readQuizKeyEntry,
  ed as registerRuleControls,
  Pl as registerRulebook,
  El as registerWorkshopRules,
  yn as releaseLoad,
  $l as releasePlan,
  Nn as renderLayerShapes,
  Al as resolveHandoff,
  Ua as resolveWorkshopSignals,
  Il as reviewHandoff,
  mn as roundedBox,
  Ce as rulebook,
  qs as rulebookLoaded,
  _ as said,
  vn as startupExperienceKind,
  Qo as unquoted,
  ne as validateWorkshop,
  _s as withAppearance,
  qt as workshopBoardKind,
  ht as workshopBoardScope,
  kl as workshopBudgetResult,
  gn as workshopCandidate,
  oi as workshopCardAsNote,
  Nt as workshopCardAsNoteRefusal,
  Jt as workshopCardLabelOf,
  sl as workshopCardLines,
  _i as workshopCardLookOf,
  Go as workshopCardNoteText,
  ti as workshopCardNoteWords,
  Ui as workshopCardText,
  bi as workshopCardWeight,
  ei as workshopDestinations,
  To as workshopEditKinds,
  Co as workshopFinder,
  gl as workshopFreeSpot,
  Xa as workshopFreshOverride,
  ld as workshopHardLimit,
  id as workshopHasMarks,
  Xr as workshopKeepsLink,
  zo as workshopKeepsPicture,
  Qi as workshopLaneCaption,
  dl as workshopLaneFull,
  ts as workshopLaneHeader,
  an as workshopLaneHeld,
  ad as workshopLaneOverridden,
  Ke as workshopLanePlaces,
  nn as workshopLaneSpoken,
  Eo as workshopLaneWeight,
  Dn as workshopLayout,
  ua as workshopLean,
  at as workshopLineRefusal,
  So as workshopLinesOf,
  al as workshopLinesSentence,
  kn as workshopNewCardName,
  Ji as workshopNewLine,
  oe as workshopNodeIds,
  it as workshopNoteCandidate,
  Mi as workshopNoteIdOf,
  pn as workshopNoteRefusal,
  ct as workshopOverrideCandidate,
  Bo as workshopOverrideLine,
  el as workshopOverrideMark,
  sd as workshopOverrideUndone,
  Zi as workshopPositions,
  er as workshopPresentationLanes,
  td as workshopPresentationScenes,
  Us as workshopReferences,
  Je as workshopRefusal,
  Ln as workshopRenamedLines,
  wl as workshopReserve,
  Rr as workshopRuleSchema,
  Oe as workshopRules,
  Ml as workshopRulesLoaded,
  hd as workshopScopedId,
  Za as workshopShedMark,
  dd as workshopStampOverrides,
  es as workshopStandInId,
  tl as workshopTakesLines,
  Ao as workshopTakesNotes,
  ml as workshopToSlate,
  fa as workshopWeightOf,
  _t as workshopWithLine,
  ll as workshopWithoutCardLines,
  ri as workshopWithoutLine
};
