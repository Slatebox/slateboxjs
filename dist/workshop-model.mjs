import { N as io, D as bn } from "./NoteDefaults-BjVBa8YH.mjs";
const rl = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function il(e) {
  if (!e || typeof e != "object") return null;
  const { kind: n, version: t, stage: r, choice: o, fieldNote: i, deskNote: d, fallback: u } = e, f = (S) => typeof S == "string" && S.trim().length > 0 && S.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(S);
  return n !== "offline-handoff" || t !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !f(i) || !f(d) || !f(u) ? null : { kind: n, version: t, stage: r, choice: o, fieldNote: i.trim(), deskNote: d.trim(), fallback: u.trim() };
}
function sl(e) {
  return { ...e, stage: "review", choice: null };
}
function al(e, n) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: n } : e;
}
function ll(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const wt = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function dl(e) {
  if (!e || typeof e != "object") return null;
  const { kind: n, version: t, mix: r, leftLabel: o, rightLabel: i } = e, d = (u) => typeof u == "string" && u.trim().length > 0 && u.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(u);
  return n !== "listening-room" || t !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !d(o) || !d(i) ? null : { kind: n, version: t, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function cl({ mix: e, leftLabel: n, rightLabel: t }) {
  return e < 0.32 ? n === wt.leftLabel ? "Rain ticks on the copper roof." : "You hear " + n + "." : e > 0.68 ? t === wt.rightLabel ? "Glass chimes ring, then fade." : "You hear " + t + "." : n === wt.leftLabel && t === wt.rightLabel ? "Rain and glass chimes overlap." : n + " and " + t + " overlap.";
}
const On = {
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
}, Tt = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, gs = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function ys(e, n) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const t = e, r = {};
  for (const [o, i] of Object.entries(gs))
    if (t[o] !== void 0) {
      if (!i.includes(t[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = t[o];
    }
  if (t.lines !== void 0 && typeof t.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (t.lines && (r.lines = !0), t.colors !== void 0) {
    if (!t.colors || typeof t.colors != "object" || Array.isArray(t.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, d] of Object.entries(t.colors))
      if (n.includes(i)) {
        if (typeof d != "string" || !On[d]) throw new Error("Use a color such as " + Object.keys(On).slice(0, 4).join(", ") + ".");
        o[i] = d;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function ks(e) {
  return [...e.lanes.map((n) => n.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(Tt) : []];
}
const bs = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function Je(e, n) {
  if (!bs(e)) return e;
  const t = n > 0 ? 255 : 0, r = Math.abs(n), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + t * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function vs(e, n, t) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(n);
  if (!r) return t;
  const o = e, [, i, d] = r, u = { ...t }, f = o.colors?.[d] && On[o.colors[d]];
  return i === "column" ? (f ? (u.fill = Je(f, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), u.line = Je(f, -0.25)) : o.fill && (u.fill = Je(u.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (u.lineWidth = 3, u.line = Je(u.line ?? u.fill, -0.45)), o.borders === "subtle" && (u.lineWidth = 1, u.line = Je(u.line, 0.6)), o.lines && (u.lineWidth = Math.max(2, u.lineWidth ?? 1), u.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(d) ? (f && i === "lane" && (u.fill = f), o.headers === "strong" && (u.weight = "bold", i === "lane" && (u.fill = Je(u.fill, -0.12), u.lineWidth = 2, u.line = Je(u.fill, -0.4))), o.headers === "subtle" && i === "lane" && (u.fill = Je(u.fill, 0.5), u.lineWidth = 0), o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3)))) : i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
}
const xr = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function xs(e, n, t) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...n };
  n.emphasis && (o.borders ?? (o.borders = n.emphasis), o.headers ?? (o.headers = n.emphasis), o.fill ?? (o.fill = n.emphasis === "subtle" ? "soft" : n.emphasis));
  const i = [];
  for (const I of Object.keys(xr)) {
    const O = o[I];
    O !== void 0 && (i.push(xr[I][String(O)]), O === "normal" || O === !1 ? delete r[I] : r[I] = O);
  }
  const d = r.colors;
  n.color !== void 0 && t && (n.color === "none" ? (delete d[t.key], i.push(t.label + " in its own color")) : (d[t.key] = n.color, i.push(t.label + " in " + n.color))), Object.keys(d).length || delete r.colors;
  const u = JSON.stringify(e.appearance ?? {}), f = Object.keys(r).length ? r : void 0, S = JSON.stringify(f ?? {}) !== u, v = { ...e, appearance: f };
  f || delete v.appearance;
  const x = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: v, changed: S, said: S ? "The board now has " + x + "." : "The board already has " + x + "." };
}
function ul(e, n) {
  const t = e.appearance ?? {}, r = n.appearance ?? {}, o = {};
  for (const d of ["borders", "headers", "headerSize", "fill", "density"]) t[d] !== r[d] && (o[d] = r[d] ?? "normal");
  !!t.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const d of /* @__PURE__ */ new Set([...Object.keys(t.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    t.colors?.[d] !== r.colors?.[d] && i.push({ kind: "set_appearance", lane: { id: d }, color: r.colors?.[d] ?? "none" });
  return i;
}
function fl(e, n) {
  const t = e.appearance ?? {}, r = t.borders === "strong" && t.headers === "strong", o = (d, u, f, S, v) => ({ id: "look:" + d, label: u, on: f, said: S + ". " + u + " now.", edit: { kind: "set_appearance", ...v } }), i = Object.keys(On);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", t.density ? "Cards: compact" : "Cards: roomy", !!t.density, t.density ? "Roomy cards" : "Compact cards", { density: t.density ? "normal" : "compact" }),
      o("lines", t.lines ? "Lines: on" : "Lines: off", !!t.lines, t.lines ? "No grid lines" : "Grid lines", { lines: !t.lines })
    ],
    swatches: n.flatMap((d) => {
      const u = e.lanes.find((v) => v.id === d)?.label ?? Tt[d], f = t.colors?.[d], S = i[i.indexOf(f) + 1];
      return u && (e.nest?.layout !== "matrix" || Tt[d]) ? [{
        key: d,
        now: f ?? null,
        swatch: f ? On[f] : "#ffffff",
        sentence: u + ": " + (f ?? "own color"),
        said: u + " in " + (S ?? "its own color") + ". Now " + (f ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: d }, color: S ?? "none" }
      }] : [];
    })
  };
}
function dn(e, n) {
  return e.cards.reduce((t, r) => t + (r.laneId === n ? r.points ?? 1 : 0), 0);
}
function Is(e) {
  const n = new Map(e.cards.map((d) => [d.id, d])), t = new Map(e.lanes.map((d, u) => [d.id, u])), r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function i(d) {
    if (!r.has(d.id)) {
      if (o.has(d.id)) throw new Error("Release dependencies must be acyclic.");
      o.add(d.id);
      for (const u of d.dependsOn ?? []) {
        const f = n.get(u);
        if (!f) throw new Error("A release dependency refers to an unknown feature.");
        if (t.get(f.laneId) > t.get(d.laneId))
          throw new Error("Schedule each dependency in the same window as its feature or earlier.");
        i(f);
      }
      o.delete(d.id), r.add(d.id);
    }
  }
  for (const d of e.cards) i(d);
  for (const d of e.lanes) {
    if (d.station) throw new Error("Release windows cannot also be map stations.");
    if (dn(e, d.id) > (d.capacity ?? 1 / 0)) throw new Error(`Release "${d.label}" exceeds its point budget.`);
  }
}
function rt(e, n, t) {
  if (t === n.laneId) return e;
  const r = new Map(e.lanes.map((x, I) => [x.id, I])), o = r.get(t);
  if (o === void 0) return null;
  const i = o < r.get(n.laneId), d = /* @__PURE__ */ new Set([n.id]), u = [n];
  for (; u.length; ) {
    const x = u.pop();
    for (const I of e.cards) {
      if (d.has(I.id)) continue;
      const O = r.get(I.laneId);
      (i ? O > o && x.dependsOn?.includes(I.id) : O < o && I.dependsOn?.includes(x.id)) && (d.add(I.id), u.push(I));
    }
  }
  if (e.cards.filter((x) => d.has(x.id)).some((x) => x.allowedLaneIds && !x.allowedLaneIds.includes(t))) return null;
  const S = { ...e, cards: e.cards.map((x) => d.has(x.id) ? { ...x, laneId: t } : x) }, v = e.lanes[o].capacity;
  return v !== void 0 && dn(S, t) > v ? null : S;
}
const hl = {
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
}, Wt = /* @__PURE__ */ new Map(), As = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet" };
function pl(e) {
  Wt.set(e.kind, e);
}
function ml(e) {
  return typeof e == "string" && Wt.has(e);
}
function cn(e, n) {
  const t = e.kind && e.kind !== "release-plan" ? Wt.get(e.kind) : void 0;
  return t ? "New " + t.newCard(e, n) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Se(e) {
  const n = Wt.get(e);
  if (!n) throw new Error(`The ${As[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return n;
}
let $t = null;
function wl(e) {
  $t = e;
}
function Ss() {
  return $t !== null;
}
function Ae() {
  if (!$t) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return $t;
}
const N = (e) => "“" + e.replace(/[“”]/g, '"') + "”", an = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], Ir = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Do = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Bo = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), gl = (e) => Do(Bo(e)), Cs = [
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
], Os = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : Cs.indexOf(e.toLowerCase()), Ls = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function Qr(e, n) {
  const t = /* @__PURE__ */ new Set(), r = (o) => {
    const i = Do(o);
    i && t.add(i);
  };
  r(e), r(Bo(e));
  for (const o of [...t]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...t]) r(o.replace(new RegExp("^(?:" + n + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...t]) r(o.replace(new RegExp("\\s+(?:" + n + ")$", "i"), ""));
  return [...t];
}
const so = "[^\\p{L}\\p{N}]", Ar = [
  (e, n) => e === n,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, n) => e.startsWith(n + " · "),
  (e, n) => n.length > 1 && new RegExp("^" + Ir(n) + "(?:$|" + so + ")", "u").test(e),
  (e, n) => n.length > 2 && new RegExp("(?:^|" + so + ")" + Ir(n) + "(?:$|" + so + ")", "u").test(e)
], Sr = ["first", "second", "third", "fourth", "fifth"];
function Ts(e, n, t) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + Sr.join("|") + "|last)\\s+(?:" + t + ")|(?:" + t + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Do(Bo(n)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? Sr.indexOf(o) : Os(o) - 1;
  return e[i] ?? null;
}
function ao(e, n, t, r, o) {
  const i = Qr(n, t);
  if (i.some((u) => Ls.test(u))) {
    const u = r && e.find((f) => f.id === r);
    return u ? { item: u, rank: 0 } : { pointing: !0 };
  }
  for (const u of i) {
    if (!u.startsWith("@")) continue;
    const f = e.find((S) => S.id === u.slice(1));
    if (f) return { item: f, rank: 0 };
  }
  for (const [u, f] of Ar.entries())
    for (const S of i) {
      const v = e.filter((x) => f(x.label.toLowerCase(), S.toLowerCase()));
      if (v.length === 1) return { item: v[0], rank: u };
      if (v.length > 1) return { several: v };
    }
  const d = o ? Ts(e, n, t) : null;
  return d ? { item: d, rank: Ar.length } : {};
}
class At extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(n, t, r = []) {
    super(n), this.reason = t, this.candidates = r;
  }
}
function yo(e, n, t, r, o = !1) {
  return { find: (f) => {
    const S = ao(e, f, n, r, o);
    if (S.item) return S.item;
    const v = Qr(f, n), x = v[v.length - 1];
    if (S.pointing) throw new At("Select a " + t + " on the canvas first, or use its name.", "no-selection");
    if (S.several) {
      const O = [...new Set(S.several.map((w) => w.label))];
      throw new At(O.length === 1 ? S.several.length + " " + t + "s are called " + N(O[0]) + ". Select the one you mean on the canvas and say “this " + t + "”." : "More than one " + t + " matches " + N(x) + ": " + an(O.slice(0, 6).map(N)) + ". Use the whole name.", "ambiguous", S.several.map((w) => w.id));
    }
    const I = e.map((O) => O.label);
    throw new At("There is no " + t + " called " + N(x) + " here." + (I.length && I.length <= 6 ? " The " + t + "s are " + an(I.map(N)) + "." : I.length ? "" : " There are no " + t + "s yet."), "unknown", e.map((O) => O.id));
  }, attempt: (f) => ao(e, f, n, r, o).item ?? null, rank: (f) => ao(e, f, n, r, o).rank ?? 1 / 0 };
}
const ei = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"], Ne = [...ei], yn = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], ni = ei.slice(5);
function Et(e) {
  if (e.lanes[0]?.station) return "map";
  const n = re(e);
  return n || (e.kind === "release-plan" ? "release-plan" : un(e) ?? "lanes");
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
}, ko = {
  "launch-plan": z.launchLanes,
  pipeline: z.pipelineLanes,
  budget: z.budgetLanes,
  "hiring-plan": z.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, pe = (e, n) => Object.fromEntries(Ne.filter((t) => !e.includes(t)).map((t) => [t, n])), he = (e, n, t = !1) => ({ type: "text", max: e, about: n, ...t && { optional: t } }), ne = (e, n = !1) => ({ type: "ref", of: "lane", about: e, ...n && { optional: n } }), le = (e) => ({ type: "ref", of: "card", about: e }), lo = (e) => ({ map: e }), Fe = pe(["map"], z.notMap), Pe = (e, n = 1e9, t = 0, r = !1) => ({ type: "integer", min: t, max: n, about: e, ...r && { optional: r } }), bo = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: he(120, "The new name, 1 to 120 characters of plain text.") },
    boards: Ne,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: ne("The lane or step."), label: he(80, "The new name, 1 to 80 characters of plain text.") },
    boards: Ne,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: le("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: Ne,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: he(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": z.releaseLanes, "customer-interviews": z.keepsLanes, "experiment-budget": z.keepsLanes, map: z.mapAddLane, ...ko }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: ne("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": z.releaseLanes, "customer-interviews": z.keepsLanes, "experiment-budget": z.keepsLanes, ...ko }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: ne("The lane or step it starts in."),
      label: he(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: Pe("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: Pe("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: Pe("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...ni],
    refusals: { "release-plan": z.releaseCards, "customer-interviews": z.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: le("The card or token.") },
    boards: Ne,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: le("The card or token."),
      lane: ne("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." }
    },
    boards: Ne,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: le("The token.") },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: ne("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: Ne.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": z.launchLanes, budget: z.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: le("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: yn,
    refusals: { ...lo(z.mapCardLanes), ...pe([...yn, "map"], z.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: le("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...pe(["release-plan", "lanes"], z.notPoints), map: z.mapPoints }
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
    refusals: pe(["lanes"], z.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: le("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...pe(["release-plan"], z.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: le("The card."),
      lane: ne("The lane."),
      whenPresent: he(160, "What it says when the card is there."),
      whenAbsent: he(160, "What it says otherwise."),
      label: he(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: yn,
    refusals: { ...lo(z.mapOutcome), ...pe([...yn, "map"], z.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: le("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: yn,
    refusals: { ...lo(z.mapOutcome), ...pe([...yn, "map"], z.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: Ne,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: ne("The lane or step."), before: ne("Present it just before this one.", !0), after: ne("Present it just after this one.", !0) },
    boards: Ne,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: ne("The step it follows."), label: he(80, "The new step’s name."), outcome: he(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: ne("The step it goes in front of."),
      from: ne("Only the path from this step is taken over.", !0),
      label: he(80, "The new step’s name."),
      outcome: he(160, "What it says when a token arrives. Left out, its name.", !0)
    },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: ne("Where the path starts."), to: ne("Where it leads.") },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: ne("Where the path starts."), to: ne("Where it leads.") },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: ne("The step."), outcome: he(160, "What it says.") },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: ne("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: ne("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: ne("The step."), alt: he(240, "What the picture shows.") },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: le("The card the line starts at."), to: le("The card it points to."), label: he(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: gt()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: le("One card."), to: le("The other card.") },
    boards: ["lanes"],
    refusals: gt()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: le("The card."),
      note: he(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: he(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: gt()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: le("The card."), note: he(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: gt()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: le("The task."),
      duration: Pe("Its days, 1 to 60.", 60, 1, !0),
      lag: Pe("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: pe(["launch-plan"], z.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: le("The task that waits."), waitsOn: le("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: pe(["launch-plan"], z.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: le("The task that waits."), waitsOn: le("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: pe(["launch-plan"], z.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: Pe("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: pe(["launch-plan"], z.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: le("The deal or line item."), amount: Pe("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: pe(["pipeline", "budget"], z.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: Pe("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: pe(["pipeline"], z.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: ne("The team giving."), to: ne("The team receiving."), amount: Pe("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: pe(["budget"], z.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: Pe("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: pe(["budget"], z.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: pe(["lanes", "pipeline"], z.noRules)
  },
  {
    kind: "set_rule",
    summary: "Change a rule: on, severity, max (a limit) or to (a path).",
    intent: !1,
    fields: {
      rule: he(64, "The rule id."),
      on: { type: "flag", optional: !0, about: "On or off." },
      severity: { type: "choice", values: ["refuse", "warn"], optional: !0, about: "refuse or warn." },
      max: { type: "integer", min: 1, max: 24, optional: !0, about: "A limit." },
      to: { type: "refs", of: "lane", min: 1, max: 4, optional: !0, about: "Where a path leads." }
    },
    boards: ["lanes", "pipeline"],
    refusals: pe(["lanes", "pipeline"], z.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: he(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: pe(["lanes", "pipeline"], z.noRules) },
  {
    kind: "set_appearance",
    summary: "Change how the board looks, on every kind of board; it moves nothing. Give one or more of the looks, or a lane with a color.",
    intent: !0,
    fields: {
      emphasis: on(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: on(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: on(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: on(["normal", "large"], "Header text size."),
      fill: on(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: on(["normal", "compact"], "Card size."),
      lane: ne("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: on([...Object.keys(On), "none"], "With lane: its color, or none for its own.")
    },
    boards: Ne,
    refusals: {}
  }
];
function on(e, n) {
  return { type: "choice", values: e, optional: !0, about: n };
}
function gt() {
  return { ...pe(["lanes"], z.businessLines), "release-plan": z.lines, "customer-interviews": z.lines, "experiment-budget": z.lines, map: z.lines };
}
const $s = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", Cr = { kinds: ["capacity", "path", "gate", "bin"], keys: {} }, Es = (e, n) => typeof e == "number" ? e : (n && e[n]) ?? e.default;
function Ms(e, n) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: Es(e.max, n) }, e.nullable), description: e.about };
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
    case "rule":
      return { type: "object", required: ["kind"], additionalProperties: !1, properties: {
        kind: { enum: Cr.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: t,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: t,
        to: { type: "array", items: t, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: t,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: t,
        ...Cr.keys
      }, description: e.about };
  }
}
const ti = (e) => "optional" in e && e.optional === !0;
function yl(e) {
  const n = e ? Et(X(e)) : void 0;
  return bo.map((t) => {
    const r = Object.entries(t.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: t.summary,
      required: ["kind", ...r.filter(([, d]) => !ti(d)).map(([d]) => d)],
      properties: { kind: { const: t.kind }, ...Object.fromEntries(r.map(([d, u]) => [d, Ms(u, n)])) }
    }, i = { kind: t.kind, summary: t.summary, intent: t.intent, boards: [...t.boards], schema: o };
    if (n) {
      const d = t.kind === "set_card_points" && n === "lanes" && !e.weigh;
      i.accepted = t.boards.includes(n) && !d, i.accepted || (i.refusal = d ? z.notPoints : t.refusals[n]);
    }
    return i;
  });
}
const yt = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function Ps(e, n) {
  const t = !!e.lanes[0]?.station, r = yo(e.lanes, t ? yt.step : yt.lane, t ? "step" : "lane", n?.kind === "lane" ? n.id : void 0, !0), o = yo(e.cards, t ? yt.token : yt.card, t ? "token" : "card", n?.kind === "card" ? n.id : void 0);
  if (!t) return { lanes: r, cards: o };
  const i = e.cards.filter((u) => !u.free), d = (u) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(u.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(u.trim()) ? e.cards[0] : null;
  return { lanes: r, cards: {
    find: (u) => d(u) ?? o.find(u),
    attempt: (u) => d(u) ?? o.attempt(u),
    rank: (u) => d(u) ? 0 : o.rank(u)
  } };
}
class B {
  constructor(n, t, r = null, o, i, d) {
    this.reason = n, this.code = t, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = d;
  }
}
function Mt(e, n) {
  return n === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function Or(e) {
  delete e.weigh;
  for (const n of e.cards) delete n.points;
}
function Z(e, n, t = null, r) {
  try {
    return X(e);
  } catch (o) {
    throw new B(Mt(o instanceof Error ? o.message : String(o), n), "refused", t, r);
  }
}
function Ns(e, n) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(n.fields, r)) return n.kind + " does not take " + r + ".";
  const t = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(n.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (ti(o)) continue;
      return n.kind + " needs " + r + ".";
    }
    const d = n.kind + " needs " + r + " as ";
    switch (o.type) {
      case "text":
        if (typeof i != "string") return d + "text.";
        break;
      case "ref":
        if (!t(i)) return d + "an id or a name.";
        break;
      case "refs":
        if (i === null && o.nullable) break;
        if (!Array.isArray(i) || i.length > o.max || !i.every(t)) return d + "a list of up to " + o.max + " ids or names" + (o.nullable ? ", or null." : ".");
        break;
      case "integer":
        if (i === null && o.nullable) break;
        if (typeof i != "number" || !Number.isFinite(i)) return d + "a number" + (o.nullable ? " or null." : ".");
        break;
      case "image":
        if (i === null) break;
        if (!i || typeof i != "object" || typeof i.src != "string" || typeof i.alt != "string" || Object.keys(i).some((u) => u !== "src" && u !== "alt")) return d + "{src, alt} or null.";
        break;
      case "choice":
        if (!o.values.includes(i)) return d + o.values.join(", ") + ".";
        break;
      case "flag":
        if (typeof i != "boolean") return d + "true or false.";
        break;
      case "number":
        if (typeof i != "number" || !Number.isFinite(i)) return d + "a number.";
        break;
      case "words":
        if (!Array.isArray(i) || i.length > o.max || !i.every((u) => typeof u == "string")) return d + "a list of up to " + o.max + " words.";
        break;
      case "rule":
        if (!i || typeof i != "object" || Array.isArray(i) || typeof i.kind != "string") return d + "an object with a kind.";
        break;
    }
  }
  return null;
}
function _s(e, n, t, r, o) {
  const i = structuredClone(e), d = t === "map", u = t === "release-plan", f = Ps(i, r), S = { lane: d ? "step" : "lane", card: d ? "token" : "card" };
  function v(l, b, A, C, M = null) {
    if (typeof A == "object") {
      const _ = l.find((U) => U.id === A.id);
      if (!_) throw new B("That " + C + " is no longer on the workshop.", "gone", M);
      return _;
    }
    const T = l.find((_) => _.id === A);
    if (T) return T;
    try {
      return b.find(A);
    } catch (_) {
      if (!(_ instanceof At)) throw _;
      const U = _.reason === "ambiguous" ? "ambiguous_reference" : _.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new B(_.message, U, M, void 0, _.candidates.length ? _.candidates : void 0);
    }
  }
  const x = (l, b = null) => v(i.lanes, f.lanes, l, "lane", b), I = (l, b = null) => v(i.cards, f.cards, l, "card", b), O = (l) => {
    try {
      return x(l);
    } catch {
      return null;
    }
  }, w = (l, b, A = {}, C = !0) => ({ board: l, said: b, changed: C, ...A }), L = (l) => Xe(i, l), P = (l) => d ? "The presentation opens with " + N(l[0].label) + "." : "The presentation now runs " + l.map((b) => N(b.label)).join(", then ") + ".";
  if (n.kind === "add_rule" || n.kind === "set_rule" || n.kind === "remove_rule")
    return Ae().edit(i, n, o, {
      lane: (l) => x(l),
      card: (l) => I(l),
      done: (l, b, A) => w(l, b, A),
      refuse: (l, b = {}) => {
        throw new B(l, b.code ?? "refused", b.laneId ?? null, b.cardId);
      }
    });
  if (n.kind === "set_appearance") {
    const { kind: l, lane: b, ...A } = n;
    if (!Object.keys(A).length) throw new B("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (A.color === void 0 != (b === void 0)) throw new B("A color is for one column: name the column and the color.", "invalid_edit");
    let C;
    if (b !== void 0) {
      const T = typeof b == "string" ? b.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", _ = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(Tt).find(([W, D]) => (typeof b == "object" ? b.id : T) === W || T === W.slice(2) || T === D.toLowerCase()) : void 0, U = _ ? null : x(b);
      C = _ ? { key: _[0], label: _[1] } : { key: U.id, label: U.label };
    }
    const M = xs(i, A, C);
    return w(M.board, M.said, C && !C.key.startsWith("q-") ? { laneId: C.key } : {}, M.changed);
  }
  if (ni.includes(t)) {
    n.kind === "add_card" && Lr(n, t, x(n.lane).id);
    const l = {
      card: (A) => I(A),
      lane: (A) => x(A),
      refuse: (A, C = {}) => {
        throw new B(A, C.code ?? "refused", C.laneId ?? null, C.cardId, void 0, C.limits);
      },
      settle: (A, C = null, M) => Z(A, t, C, M),
      done: (A, C, M) => w(A, C, M),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, b = Se(t).edit(i, n, l);
    if (b) return b;
  }
  switch (n.kind) {
    case "rename_workshop": {
      i.title = n.title;
      const l = Z(i, t);
      return w(l, "Renamed the " + (d ? "map" : "workshop") + " to " + N(l.title) + ".");
    }
    case "rename_lane": {
      const l = x(n.lane), b = l.label;
      l.label = n.label;
      const A = Z(i, t, l.id);
      return w(A, "Renamed " + N(b) + " to " + N(A.lanes.find((C) => C.id === l.id).label) + ".", { laneId: l.id });
    }
    case "rename_card": {
      const l = I(n.card), b = l.label;
      l.label = n.label;
      const A = Z(i, t, l.laneId, l.id);
      return w(A, "Renamed " + N(b) + " to " + N(A.cards.find((C) => C.id === l.id).label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new B("A workshop can have up to five lanes. Remove one first.", "refused");
      if (n.capacity !== void 0 && (!Number.isInteger(n.capacity) || n.capacity < 1 || n.capacity > 24))
        throw new B("A lane can hold from 1 to 24 cards.", "refused");
      let l;
      try {
        l = Ka(i, { label: n.label, ...n.capacity !== void 0 && { capacity: n.capacity } });
      } catch (A) {
        throw new B(Mt(A.message, t), "refused");
      }
      const b = l.lanes[l.lanes.length - 1];
      return w(l, "Added the lane " + N(b.label) + ".", { laneId: b.id });
    }
    case "remove_lane": {
      const l = x(n.lane), b = i.cards.filter((A) => A.laneId === l.id);
      if (d) {
        if (b.length) throw new B(N(b[0].label) + " is at " + N(l.label) + ". Move it to another step first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new B("A map needs at least two steps.", "refused", l.id);
      } else {
        if (b.length) throw new B(N(l.label) + " holds " + b.length + (b.length === 1 ? " card" : " cards") + ". Move or remove " + (b.length === 1 ? "it" : "them") + " first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new B("A workshop needs at least two columns.", "refused", l.id);
      }
      i.lanes = i.lanes.filter((A) => A !== l);
      for (const A of i.lanes) A.station && (A.station.next = A.station.next.filter((C) => C !== l.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((A) => A !== l.id));
      for (const A of i.cards) A.allowedLaneIds && (A.allowedLaneIds = A.allowedLaneIds.filter((C) => C !== l.id));
      return kt(i, (A) => A.laneId === l.id), i.behaviour && (i.behaviour = Ae().dropLane(i.behaviour, l.id)), i.weigh && (i.weigh.for === l.id || i.weigh.against === l.id) && Or(i), w(Z(i, t), "Removed the " + S.lane + " " + N(l.label) + ".", { laneId: l.id });
    }
    case "add_card": {
      const l = x(n.lane);
      if (d) {
        if (n.allowedLanes !== void 0) throw new B(z.mapCardLanes, "not_on_this_board", l.id);
        if (n.free) {
          if (i.cards.length >= 24) throw new B("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
          const W = it(i, "card");
          i.cards.push({ id: W, label: Dt(n.label?.trim() || cn(i)), laneId: l.id, free: !0 });
          const D = Z(i, t, l.id);
          return w(D, "Added " + N(D.cards.find((ce) => ce.id === W).label) + " to " + N(l.label) + ".", { laneId: l.id, cardId: W });
        }
        let M = n.label;
        if (M === void 0) {
          let W = i.cards.length + 1;
          for (; i.cards.some((D) => D.label === "Token " + W); ) W++;
          M = "Token " + W;
        }
        const T = new Set([...i.lanes, ...i.cards].map((W) => W.id));
        let _ = 1;
        for (; T.has("token-" + _); ) _++;
        i.cards.push({ id: "token-" + _, label: M, laneId: l.id });
        const U = Z(i, t, l.id);
        return w(U, "Added " + N(U.cards[U.cards.length - 1].label) + " at " + N(l.label) + ".", { laneId: l.id, cardId: "token-" + _ });
      }
      if (Lr(n, t, l.id), i.cards.length >= 24) throw new B("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
      if (l.capacity !== void 0 && L(l.id) >= l.capacity)
        throw new B(N(l.label) + " is full: it holds " + l.capacity + (l.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", l.id);
      const b = n.allowedLanes && [...new Set(n.allowedLanes.map((M) => x(M).id))];
      let A;
      try {
        A = Ja(i, l.id, { label: n.label?.trim() || cn(i), ...b && { allowedLaneIds: b } });
      } catch (M) {
        throw new B(Mt(M.message, t), "refused", l.id);
      }
      const C = A.cards[A.cards.length - 1];
      return w(A, "Added " + (C.label ? N(C.label) : "an empty card") + " to " + N(l.label) + ".", { laneId: l.id, cardId: C.id });
    }
    case "remove_card": {
      const l = I(n.card);
      if (d && !l.free && i.cards.filter((b) => !b.free).length === 1) throw new B("A map needs at least one token.", "refused", l.laneId, l.id);
      if (u && i.cards.length === 1) throw new B("A release plan needs at least one feature.", "refused", l.laneId, l.id);
      if (t === "launch-plan" && i.cards.length === 1) throw new B("A launch plan needs at least one task.", "refused", l.laneId, l.id);
      i.cards = i.cards.filter((b) => b !== l);
      for (const b of i.cards)
        b.dependsOn?.includes(l.id) && (b.dependsOn = b.dependsOn.filter((A) => A !== l.id), b.dependsOn.length || delete b.dependsOn);
      return kt(i, (b) => b.cardId === l.id), w(Z(Ua(i, l.id), t, l.laneId), "Removed the " + S.card + " " + N(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "move_card": {
      const l = typeof n.lane == "object" ? i.lanes.find((C) => C.id === n.lane.id) ?? null : O(n.lane), b = I(n.card, l?.id ?? null), A = x(n.lane, b.laneId);
      return J(b, A, n.override === !0);
    }
    case "advance_card": {
      const l = I(n.card), b = i.lanes.find((C) => C.id === l.laneId), A = b.station.next.map((C) => i.lanes.find((M) => M.id === C)).filter((C) => !!C);
      if (!A.length) throw new B(N(l.label) + " is at " + N(b.label) + ", and no path leads on from there.", "refused", b.id, l.id);
      if (A.length > 1)
        throw new B("From " + N(b.label) + " the path goes to " + A.map((C) => N(C.label)).join(" or ") + ". Say which, such as “Move " + l.label + " to " + A[0].label + "”.", "refused", b.id, l.id);
      return J(l, A[0]);
    }
    case "set_lane_capacity": {
      const l = x(n.lane), b = i.behaviour && Ae().setLimit(i, l.id, n.capacity, o);
      if (typeof b == "string") throw new B(b, "refused", l.id);
      if (b) return w(b, N(l.label) + (n.capacity === null ? " now holds any number of cards." : " now holds up to " + n.capacity + " cards."), { laneId: l.id });
      const A = d ? "token" : u ? "point" : "card";
      if (n.capacity === null)
        return delete l.capacity, w(Z(i, t, l.id), d ? "Removed the limit at " + N(l.label) + "." : N(l.label) + " now holds any number of " + A + "s.", { laneId: l.id });
      const C = u ? 576 : 24;
      if (!Number.isInteger(n.capacity) || n.capacity < 1 || n.capacity > C)
        throw new B((d ? "A step" : "A lane") + " can hold from 1 to " + C + " " + A + "s.", "refused", l.id);
      const M = u ? i.cards.reduce((T, _) => T + (_.laneId === l.id ? _.points ?? 1 : 0), 0) : L(l.id);
      if (M > n.capacity)
        throw new B(N(l.label) + " already holds " + M + " " + A + (M === 1 ? "" : "s") + ". Move some " + (d ? "on" : "out") + " first, or choose a higher " + (u ? "budget" : "number") + ".", "refused", l.id);
      return l.capacity = n.capacity, w(Z(i, t, l.id), N(l.label) + " now holds up to " + n.capacity + " " + A + (n.capacity === 1 ? "" : "s") + ".", { laneId: l.id });
    }
    case "set_card_lanes": {
      const l = I(n.card);
      if (n.lanes === null)
        return delete l.allowedLaneIds, w(Z(i, t, l.laneId, l.id), N(l.label) + " can now go in any lane.", { laneId: l.laneId, cardId: l.id });
      const b = [...new Set(n.lanes.map((C) => x(C)))], A = i.lanes.find((C) => C.id === l.laneId);
      if (!b.includes(A)) throw new B(N(l.label) + " is in " + N(A.label) + " now. Include " + N(A.label) + ", or move the card first.", "refused", A.id, l.id);
      return l.allowedLaneIds = b.map((C) => C.id), w(Z(i, t, l.laneId, l.id), N(l.label) + " can now go only in " + an(b.map((C) => N(C.label))) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_weighing": {
      if (n.off) {
        if (n.for !== void 0 || n.against !== void 0) throw new B("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (Or(i), w(Z(i, t), "The board counts cards again: it no longer weighs one column against another.")) : w(i, "This board does not weigh its columns.", {}, !1);
      }
      if (n.for === void 0 || n.against === void 0) throw new B("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const l = x(n.for), b = x(n.against);
      if (l === b) throw new B("Weigh two different columns against each other.", "refused", l.id);
      return i.weigh?.for === l.id && i.weigh.against === b.id ? w(i, N(l.label) + " is already weighed against " + N(b.label) + ".", { laneId: l.id }, !1) : (i.weigh = { for: l.id, against: b.id }, w(Z(i, t, l.id), "Weighing " + N(l.label) + " against " + N(b.label) + ": each card counts its weight (1 if it has none).", { laneId: l.id }));
    }
    case "set_card_points": {
      const l = I(n.card);
      if (t === "lanes") {
        if (!i.weigh) throw new B(z.notPoints, "not_on_this_board", l.laneId, l.id);
        if (!Number.isInteger(n.points) || n.points < 1 || n.points > nt) throw new B("A card weighs from 1 to " + nt + ".", "refused", l.laneId, l.id);
        const b = ai(l) === n.points && l.points !== void 0;
        return l.points = n.points, w(Z(i, t, l.laneId, l.id), N(l.label) + " now weighs " + n.points + ".", { laneId: l.laneId, cardId: l.id }, !b);
      }
      if (!Number.isInteger(n.points) || n.points < 1 || n.points > 24) throw new B("A feature takes from 1 to 24 points.", "refused", l.laneId, l.id);
      return l.points = n.points, w(Z(i, t, l.laneId, l.id), N(l.label) + " now takes " + n.points + (n.points === 1 ? " point." : " points."), { laneId: l.laneId, cardId: l.id });
    }
    case "set_card_dependencies": {
      const l = I(n.card), b = [...new Set(n.dependsOn.map((C) => I(C)))], A = { laneId: l.laneId, cardId: l.id };
      if (n.mode === "remove") {
        const C = b.filter((M) => l.dependsOn?.includes(M.id));
        if (!C.length) throw new B(N(l.label) + " does not depend on " + an(b.map((M) => N(M.label))) + ".", "refused", l.laneId, l.id);
        return l.dependsOn = l.dependsOn.filter((M) => !C.some((T) => T.id === M)), l.dependsOn.length || delete l.dependsOn, w(Z(i, t, l.laneId, l.id), N(l.label) + " no longer depends on " + an(C.map((M) => N(M.label))) + ".", A);
      }
      if (!b.length) {
        if (n.mode === "add") throw new B("Name the features " + N(l.label) + " depends on.", "refused", l.laneId, l.id);
        return delete l.dependsOn, w(Z(i, t, l.laneId, l.id), N(l.label) + " no longer depends on anything.", A);
      }
      if (b.includes(l)) throw new B("A feature can’t depend on itself.", "refused", l.laneId, l.id);
      return l.dependsOn = [.../* @__PURE__ */ new Set([...n.mode === "add" ? l.dependsOn ?? [] : [], ...b.map((C) => C.id)])], w(Z(i, t, l.laneId, l.id), N(l.label) + " now depends on " + an(b.map((C) => N(C.label))) + ".", A);
    }
    case "set_outcome": {
      const l = I(n.card), b = x(n.lane), A = i.signals ?? (i.signals = []), C = n.label, M = C === void 0 ? A.filter((W) => W.cardId === l.id && W.laneId === b.id) : A.filter((W) => W.cardId === l.id && W.label.toLowerCase() === C.toLowerCase());
      if (C !== void 0 && M.length > 1) throw new B("Two outcomes on this card have that name.", "refused", b.id, l.id);
      if (!M.length && A.length >= 24) throw new B("A workshop can have up to 24 outcomes. Remove one first.", "refused", b.id, l.id);
      let T = 1;
      for (; A.some((W) => W.id === "signal-" + T); ) T++;
      const U = { label: C ?? M[0]?.label ?? (l.label + " in " + b.label).slice(0, 80).trim(), cardId: l.id, laneId: b.id, whenPresent: n.whenPresent, whenAbsent: n.whenAbsent };
      return M.length ? Object.assign(M[0], U) : A.push({ id: "signal-" + T, ...U }), w(Z(i, t, b.id, l.id), "When " + N(l.label) + " is in " + N(b.label) + " the workshop says " + N(n.whenPresent) + ". Otherwise it says " + N(n.whenAbsent) + ".", { laneId: b.id, cardId: l.id });
    }
    case "remove_outcome": {
      const l = I(n.card), b = (i.signals ?? []).filter((A) => A.cardId === l.id);
      if (n.outcome === void 0) {
        if (!b.length) throw new B(N(l.label) + " has no outcome to remove.", "refused", l.laneId, l.id);
        kt(i, (A) => A.cardId === l.id);
      } else {
        const A = v(b, yo(b, "outcomes?", "outcome"), n.outcome, "outcome", l.laneId);
        kt(i, (C) => C.id === A.id);
      }
      return w(Z(i, t, l.laneId, l.id), "Removed the outcome from " + N(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_presentation_order": {
      const l = n.lanes.map((b) => x(b));
      if (l.length !== i.lanes.length || new Set(l).size !== i.lanes.length) throw new B("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = l.map((b) => b.id), w(Z(i, t), P(l));
    }
    case "present_lane": {
      if (n.before !== void 0 && n.after !== void 0) throw new B("Say before or after, not both.", "invalid_edit");
      const l = x(n.lane), b = n.before ?? n.after, A = b === void 0 ? void 0 : x(b);
      if (A && A.id === l.id) throw new B("Choose two different scenes.", "refused", l.id);
      const C = Uo(i).filter((M) => M.id !== l.id);
      return C.splice(A ? C.findIndex((M) => M.id === A.id) + (n.after !== void 0 ? 1 : 0) : 0, 0, l), i.presentationOrder = C.map((M) => M.id), w(Z(i, t, l.id), P(C), { laneId: l.id });
    }
    case "add_station": {
      const l = x(n.from);
      let b;
      try {
        b = Yr(i, l.id, { label: n.label, outcome: n.outcome ?? n.label });
      } catch (C) {
        throw new B(C.message, "refused", l.id);
      }
      const A = b.lanes[b.lanes.length - 1];
      return w(b, "Added a path from " + N(l.label) + " to " + N(A.label) + ".", { laneId: A.id });
    }
    case "insert_station": {
      const l = x(n.before), b = n.from === void 0 ? void 0 : x(n.from), A = b ? [b] : i.lanes.filter((T) => T.station.next.includes(l.id));
      if (b && !b.station.next.includes(l.id))
        throw new B("There is no path from " + N(b.label) + " to " + N(l.label) + ". Try “Add " + n.label + " after " + b.label + "”.", "refused", b.id);
      if (!A.length) throw new B("Nothing leads to " + N(l.label) + " yet. Try “Add " + n.label + " after " + l.label + "”.", "refused", l.id);
      let C;
      try {
        C = Yr(i, A[0].id, { label: n.label, outcome: n.outcome ?? n.label });
      } catch (T) {
        throw new B(T.message, "refused", l.id);
      }
      const M = C.lanes[C.lanes.length - 1];
      for (const T of C.lanes)
        A.some((_) => _.id === T.id) && (T.station.next = [...new Set(T.station.next.map((_) => _ === l.id ? M.id : _))]);
      return M.station.next = [l.id], w(Z(C, t, M.id), "Added " + N(M.label) + " before " + N(l.label) + ".", { laneId: M.id });
    }
    case "connect_stations": {
      const l = x(n.from), b = x(n.to);
      if (l.id === b.id) throw new B("Connect two different steps.", "refused", l.id);
      return l.station.next.includes(b.id) ? w(i, N(l.label) + " already leads to " + N(b.label) + ".", { laneId: l.id }, !1) : (l.station.next.push(b.id), w(Z(i, t, l.id), "Connected " + N(l.label) + " to " + N(b.label) + ".", { laneId: l.id }));
    }
    case "disconnect_stations": {
      const l = x(n.from), b = x(n.to);
      if (!l.station.next.includes(b.id)) throw new B("There is no path between " + N(l.label) + " and " + N(b.label) + ".", "refused", l.id);
      return l.station.next = l.station.next.filter((A) => A !== b.id), w(Z(i, t, l.id), "Removed the path from " + N(l.label) + " to " + N(b.label) + ".", { laneId: l.id });
    }
    case "set_station_outcome": {
      const l = x(n.station);
      return l.station.outcome = n.outcome, w(Z(i, t, l.id), "Changed what happens at " + N(l.label) + ".", { laneId: l.id });
    }
    case "set_station_position": {
      const l = x(n.station);
      return Object.assign(l.station, { column: n.column, row: n.row }), w(Z(i, t, l.id), "Moved " + N(l.label) + " to column " + (n.column + 1) + ", row " + (n.row + 1) + ".", { laneId: l.id });
    }
    case "set_station_image": {
      const l = x(n.station);
      return n.image === null ? (delete l.station.image, w(Z(i, t, l.id), "Removed the image at " + N(l.label) + ".", { laneId: l.id })) : (l.station.image = { src: n.image.src, alt: n.image.alt }, w(Z(i, t, l.id), "Updated the image at " + N(l.label) + ".", { laneId: l.id }));
    }
    case "set_station_image_alt": {
      const l = x(n.station);
      if (!l.station.image) throw new B("Add a station image before changing its description.", "refused", l.id);
      return l.station.image.alt = n.alt, w(Z(i, t, l.id), "Updated the image description at " + N(l.label) + ".", { laneId: l.id });
    }
    case "connect_cards":
    case "connect_note": {
      const l = I(n.card);
      let b = l.id, A, C;
      if (n.kind === "connect_cards") {
        const W = I(n.to, l.laneId);
        if (W.id === l.id) throw new B("A line joins two different cards.", "refused", l.laneId, l.id);
        A = W.id, C = N(W.label);
      } else {
        const W = n.note.trim();
        if (i.cards.some((D) => D.id === W) || i.lanes.some((D) => D.id === W))
          throw new B("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", l.laneId, l.id);
        A = W, C = "the note " + W, n.direction === "from_note" && ([b, A] = [A, b]);
      }
      const M = _i(i, b, A, n.label ? { label: n.label } : {}), T = et(i, M);
      if (T) throw new B(T, "refused", l.laneId, l.id);
      const _ = Lt(i, M), U = b === l.id;
      return w(
        _,
        U ? "Drew a line from " + N(l.label) + " to " + C + "." : "Drew a line from " + C + " to " + N(l.label) + ".",
        { laneId: l.laneId, cardId: l.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const l = I(n.card), b = n.kind === "disconnect_cards" ? I(n.to, l.laneId).id : n.note.trim(), A = n.kind === "disconnect_cards" ? N(i.cards.find((T) => T.id === b).label) : "the note " + b, C = (T) => T.parentId === l.id && T.childId === b || T.parentId === b && T.childId === l.id, M = i.lines ?? [];
      return M.some(C) ? (i.lines = M.filter((T) => !C(T)), w(Z(i, t, l.laneId, l.id), "Took away the line between " + N(l.label) + " and " + A + ".", { laneId: l.laneId, cardId: l.id })) : w(e, N(l.label) + " and " + A + " are not joined by a line.", { laneId: l.laneId, cardId: l.id }, !1);
    }
  }
  throw new B("This workshop does not take " + n.kind + ".", "not_on_this_board");
  function J(l, b, A = !1) {
    const C = { laneId: b.id, cardId: l.id };
    if (l.laneId === b.id)
      return w(e, N(l.label) + " is already " + (d ? "at " : "in ") + N(b.label) + ".", C, !1);
    const M = ln(e, l.id, b.id);
    if (!M) {
      const T = ze(e, l.id, b.id) ?? "That move is not available.", _ = ot(e, l.id, b.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (A && _) return w(Z(_, t, b.id, l.id), "Moved " + N(l.label) + " to " + N(b.label) + " anyway. " + T, C);
      const U = new B(T, "refused", b.id, l.id);
      throw _ && (U.overridable = !0), U;
    }
    return w(Z(M, t, b.id, l.id), "Moved " + N(l.label) + " to " + N(b.label) + ".", C);
  }
}
function Lr(e, n, t) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(n === "launch-plan" || n === "hiring-plan" ? o !== "amount" && (o !== "band" || n === "hiring-plan") : (n === "pipeline" || n === "budget") && o === "amount"));
  if (r) throw new B(r === "amount" ? z.notAmounts : z.notTasks, "not_on_this_board", t);
}
function kt(e, n) {
  e.signals && (e.signals = e.signals.filter((t) => !n(t)), e.signals.length || delete e.signals);
}
function $e(e, n, t = {}) {
  const r = (x) => ({ refused: { index: 0, kind: null, laneId: null, ...x } });
  let o;
  try {
    o = X(e);
  } catch (x) {
    return r({ reason: "The workshop cannot be read: " + (x instanceof Error ? x.message : String(x)), code: "invalid_board" });
  }
  if (!Array.isArray(n) || n.length < 1 || n.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, d = [], u = [], f = { by: (t.actor?.by ?? "an agent").slice(0, 80), at: t.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: t.actor?.via ?? "exec" };
  for (const [x, I] of n.entries()) {
    const O = I?.kind, w = bo.find((M) => M.kind === O);
    if (!I || typeof I != "object" || !w)
      return r({
        index: x,
        kind: typeof O == "string" ? O : null,
        code: "invalid_edit",
        reason: "There is no edit called " + N(String(O)) + ". The edits are " + an(bo.map((M) => M.kind)) + "."
      });
    const L = Ns(I, w);
    if (L) return r({ index: x, kind: w.kind, code: "invalid_edit", reason: L });
    const P = Et(o);
    if (!w.boards.includes(P))
      return r({ index: x, kind: w.kind, code: "not_on_this_board", reason: w.refusals[P] ?? "This workshop does not take " + w.kind + "." });
    const J = (I.kind === "move_card" || I.kind === "set_task" || I.kind === "nest_card" || I.kind === "place_tile") && I.override !== !0, l = (M, T) => {
      if (!J || M !== "refused") return { reason: T };
      const _ = $e(o, [{ ...I, override: !0 }], t);
      return "refused" in _ ? { reason: T } : { reason: _.report.overrides?.[0]?.sentence ?? T, overridable: !0 };
    };
    let b;
    try {
      b = _s(o, I, P, t.selection, f);
    } catch (M) {
      if (!(M instanceof B)) throw M;
      const T = M.overridable ? { reason: M.reason, overridable: !0 } : l(M.code, M.reason);
      return r({
        index: x,
        kind: w.kind,
        ...T,
        code: M.code,
        laneId: M.laneId,
        ...M.cardId && { cardId: M.cardId },
        ...M.candidates && { candidates: M.candidates },
        ...M.limits && { limits: M.limits }
      });
    }
    const A = o.behaviour && !$s(w.kind) && w.kind !== "set_appearance" ? Ae().check(o, b.board) : null;
    if (A && "refused" in A)
      return r({ index: x, kind: w.kind, ...l("refused", A.refused.sentence), code: "refused", laneId: A.refused.laneId, cardId: A.refused.cardId });
    const C = js(o, b.board);
    if (C) return r({ index: x, kind: w.kind, reason: C, code: "not_on_this_board", laneId: b.laneId ?? null });
    if (I.override === !0)
      for (const M of b.board.cards)
        M.override && Ra(o, M) && u.push({ index: x, cardId: M.id, laneId: M.laneId, fromLaneId: M.override.from, sentence: M.override.sentence });
    o = b.board, d.push({
      index: x,
      kind: w.kind,
      said: b.said,
      changed: b.changed ?? !0,
      ...b.laneId && { laneId: b.laneId },
      ...b.cardId && { cardId: b.cardId }
    });
  }
  const S = new Map(i.cards.map((x) => [x.id, x.laneId])), v = o.cards.flatMap((x) => {
    const I = S.get(x.id);
    return I === void 0 || I === x.laneId ? [] : [{ cardId: x.id, fromLaneId: I, toLaneId: x.laneId }];
  });
  return { workshop: o, report: { edits: d, movedCards: v, ...u.length && { overrides: u } } };
}
function Rs(e, n) {
  const t = re(e);
  if (t === "pipeline") {
    if (e.forecast?.currency !== n.forecast?.currency) return "A pipeline keeps the currency it was made in.";
    const r = e.lanes.find((o) => {
      const i = n.lanes.find((d) => d.id === o.id);
      return o.role !== i.role || o.probability !== i.probability;
    });
    if (r) return `${r.label} keeps its chance to win and what it holds (open, won or lost). Rename it or set how many deals it holds instead.`;
  }
  if (t === "budget") {
    const r = e.budget, o = n.budget;
    if (!o || r.currency !== o.currency || r.step !== o.step) return "A budget keeps its currency and its step.";
    const i = Se(t).fixed?.(e, n);
    if (i) return i;
    const d = e.lanes.find((u) => {
      const f = n.lanes.find((S) => S.id === u.id);
      return u.floor !== f.floor || u.cap !== f.cap || u.capacity !== f.capacity;
    });
    if (d) return `${d.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return t === "launch-plan" && e.lanes.some((r) => r.capacity !== n.lanes.find((o) => o.id === r.id).capacity) ? z.launchLanes : t && Se(t).fixed?.(e, n) || null;
}
const Ws = {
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
function js(e, n) {
  const t = X(e), r = Et(t);
  let o;
  try {
    o = X(n);
  } catch (f) {
    return Mt(f instanceof Error ? f.message : String(f), r);
  }
  const i = Et(o), d = (f, S) => f.lanes.length === S.lanes.length && f.lanes.every((v) => S.lanes.some((x) => x.id === v.id)), u = (f, S) => f.lanes.every((v, x) => S.lanes[x]?.id === v.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return d(t, o) ? z.keepsCards : z.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !u(t, o)) return z.keepsOrder;
  if (re(t) && i === r && r !== "grid" && !(d(t, o) && u(t, o))) return ko[r];
  if (re(t) && i === r) {
    const f = Rs(t, o);
    if (f) return f;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!d(t, o)) return z.releaseLanes;
    if (!u(t, o)) return z.releaseOrder;
    if (o.cards.some((f) => !t.cards.some((S) => S.id === f.id))) return z.releaseCards;
  }
  return r !== i ? "This board is a " + Ws[r] + ", and it stays one. Put another kind of workshop on a board of its own." : t.behaviour || o.behaviour ? Ae().replacement(t, o) : null;
}
const Fs = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), vo = (e) => {
  const [n, t, r] = e.map(Fs);
  return 0.2126 * n + 0.7152 * t + 0.0722 * r;
}, Ds = (e, n) => {
  const [t, r] = [vo(e), vo(n)];
  return (Math.max(t, r) + 0.05) / (Math.min(t, r) + 0.05);
};
function oi(e) {
  const n = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!n) return;
  const t = n[1].match(/../g).map((o) => parseInt(o, 16));
  let r = t.map((o) => Math.round(o * 0.62));
  for (let o = 62; vo(t) >= 0.18 && o >= 20 && (r = t.map((i) => Math.round(i * o / 100)), !(Ds(r, t) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const Tr = Object.freeze({
  backgroundColor: io.sticky.style.backgroundColor,
  textColor: io.sticky.style.foregroundColor,
  borderColor: oi(io.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), kl = "#fffdf6", Bs = 48, xn = 44, Zn = 4, co = 40, ri = 22, zs = 84, Hs = (e) => Math.min(xn, Math.max(ri, Math.ceil(e * 1.45) + 14)), ii = 98, Gs = 88, Us = (e) => !(e.kind || e.experience || e.lanes.some((n) => n.station));
function si(e, n, t, r = 228, o = ri, i = !0) {
  if (!i) {
    const v = Math.min(r, t), x = n + ii - Zn - o, I = { x: e + 8, y: n + 6, width: r, height: Math.max(co, x - Zn - (n + 6)) }, O = { x: e + 8 + Math.round((r - v) / 2), y: x, width: v, height: o };
    return { label: I, counter: O, strip: { x: e + 8, y: I.y + co + Zn, width: r, height: xn } };
  }
  const d = { x: e + 8, y: n + 6, width: r - Bs, height: co }, u = d.y + d.height + Zn, f = Math.min(zs, t), S = { x: e + 8 + r - xn - Zn - f, y: u + (xn - o) / 2, width: f, height: o };
  return { label: d, counter: S, strip: { x: e + 8, y: u, width: r, height: xn } };
}
function qs(e, n, t, r) {
  for (let S = n; S > 11; S--) {
    const v = Math.max(1, Math.floor(t / (S * 0.55)));
    if (e.split(`
`).reduce((I, O) => I + Math.max(1, Math.ceil(O.length / v)), 0) * S * 1.3 <= r) return { text: e, fontSize: S };
  }
  const o = Math.min(n, 11), d = Math.max(1, Math.floor(t / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= d) return { text: e, fontSize: o };
  const u = e.slice(0, Math.max(1, d - 1)), f = u.lastIndexOf(" ");
  return { text: (f > d / 2 ? u.slice(0, f) : u).trimEnd() + "…", fontSize: o };
}
function bl(e, n) {
  return e.x < n.x + n.width && n.x < e.x + e.width && e.y < n.y + n.height && n.y < e.y + e.height;
}
function Ks(e, n, t) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: n, height: t, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), d = e.find((f) => f.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((f) => f.name === "caption-" + i) : void 0), u = d?.name.startsWith("lane-") ? e.find((f) => f.name === "caption-" + i && f.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...d && { label: r(d) }, ...u && { caption: r(u) } };
  }) };
}
const nt = 5, ai = (e) => e.points ?? 1;
function xo(e, n) {
  return e.cards.reduce((t, r) => t + (r.laneId === n ? ai(r) : 0), 0);
}
function Js(e) {
  const n = e.weigh;
  if (!n) return null;
  const t = (f) => ({ laneId: f, label: e.lanes.find((S) => S.id === f)?.label ?? f, weight: xo(e, f) }), r = t(n.for), o = t(n.against), i = r.weight - o.weight, d = i > 0 ? "for" : i < 0 ? "against" : "even", u = !r.weight && !o.weight ? "Nothing weighed yet" : d === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (d === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: d, score: i, words: u };
}
function Ys(e) {
  const n = String(e ?? "").replace(/\s+/g, " ").trim(), t = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(n);
  if (!t || !t[1].trim()) return { label: n };
  const r = Number(t[2]);
  return r >= 1 && r <= nt ? { label: t[1].trim(), weight: r } : { label: n };
}
const vl = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function xl(e) {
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
    const d = /* @__PURE__ */ new Set([i.id]);
    let u = i.after;
    for (; u !== null; ) {
      if (d.has(u) || !r.has(u) || o.includes(i.id) && !o.includes(u)) return null;
      d.add(u), u = r.get(u).after;
    }
  }
  return { kind: "moon-gallery", version: 1, panels: t, hung: o };
}
function Zs(e, n) {
  const t = e.panels.find((r) => r.id === n);
  return !!t && !e.hung.includes(n) && (t.after === null || e.hung.includes(t.after));
}
function Il(e, n) {
  return Zs(e, n) ? { ...e, hung: [...e.hung, n] } : e;
}
const li = ["firstPrint", "secondPrint", "thirdPrint"], di = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function Al(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const n = e;
  if (n.kind !== void 0 && n.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (n.version !== 1) throw new Error("Unknown darkroom version.");
  if (n.route !== null && n.route !== "start" && n.route !== "opener") throw new Error("Unknown return path.");
  const t = { ...di, route: n.route };
  for (const r of li) {
    const o = n[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    t[r] = o.trim();
  }
  return t;
}
function Sl(e = new URLSearchParams()) {
  const n = { ...di };
  for (const r of li) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (n[r] = o);
  }
  const t = e.get("route");
  return (t === "start" || t === "opener") && (n.route = t), n;
}
function Cl(e) {
  const n = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + n;
}
function Vs(e) {
  const n = { ...e };
  return e.xPos !== void 0 && n.x === void 0 && (n.x = e.xPos, delete n.xPos), e.yPos !== void 0 && n.y === void 0 && (n.y = e.yPos, delete n.yPos), e.foregroundColor !== void 0 && n.fontColor === void 0 && (n.fontColor = e.foregroundColor, delete n.foregroundColor), e.shapeHint !== void 0 && n.shape === void 0 && (n.shape = ea(e.shapeHint), delete n.shapeHint), e.svgString !== void 0 && n.svgContent === void 0 && (n.svgContent = e.svgString, delete n.svgString), e.blnStraight !== void 0 && (n.isStraightLine = e.blnStraight, delete n.blnStraight), Qs(n), n;
}
function Xs(e) {
  if (!e || typeof e != "object") return !1;
  const n = e;
  return n.width !== void 0 || n.height !== void 0;
}
function Qs(e) {
  return e && Xs(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function uo(e) {
  const n = { ...e };
  return n.xPos = e.x, n.yPos = e.y, n.foregroundColor = e.fontColor, e.shape && (n.shapeHint = e.shape), e.svgContent && (n.svgString = e.svgContent), n;
}
function Vn(e) {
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
function ea(e) {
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
function bt() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
const In = {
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
}, na = "var(--slatebox-board-font, system-ui, sans-serif)", Io = "http://www.w3.org/2000/svg", $r = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function De(e, n, t) {
  const r = document.createElementNS(Io, e);
  for (const [o, i] of Object.entries(n)) r.setAttribute(o, String(i));
  return t?.fill && (r.setAttribute("fill", $r(t.fill)), r.style.setProperty("fill", t.fill)), t?.stroke && (r.setAttribute("stroke", $r(t.stroke)), r.style.setProperty("stroke", t.stroke)), r;
}
function An(e, n, t, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, d = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const u = [];
  for (const f of n)
    if (f.t === "line")
      e.appendChild(De("line", {
        x1: f.x1,
        y1: f.y1,
        x2: f.x2,
        y2: f.y2,
        "stroke-width": f.width ?? 1,
        ...f.dash ? { "stroke-dasharray": f.dash } : {}
      }, { stroke: f.color }));
    else if (f.t === "rect")
      e.appendChild(De("rect", {
        x: f.x,
        y: f.y,
        width: Math.max(0, f.w),
        height: Math.max(0, f.h),
        rx: f.rx ?? 0,
        ...f.opacity !== void 0 ? { opacity: f.opacity } : {},
        ...f.role ? { "data-board-layer": f.role } : {}
      }, { fill: f.color }));
    else if (f.t === "text") {
      const S = De("text", {
        x: f.x,
        y: f.y,
        "font-size": f.size ?? 13,
        "text-anchor": f.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...f.bold ? { "font-weight": 600 } : {},
        ...f.role ? { "data-board-layer": f.role } : {},
        ...f.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: f.color, ...f.halo ? { stroke: f.halo } : {} });
      S.style.setProperty("font-family", na), f.lines && f.lines.length > 1 ? f.lines.forEach((v, x) => {
        const I = De("tspan", { x: f.x, dy: x ? f.lineHeight ?? Math.round((f.size ?? 13) * 1.25) : 0 });
        I.textContent = x < f.lines.length - 1 ? v + " " : v, S.appendChild(I);
      }) : S.textContent = f.text, e.appendChild(S);
    } else {
      if (f.unlink && t) {
        const { cardId: S, waitsOn: v, label: x } = f.unlink, I = v + ">" + S, O = r?.armed === I, w = De("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": I,
          "aria-label": O ? x + ". " + (f.unlink.armed ?? "Tap again to remove it") + "." : x,
          role: "button",
          tabindex: 0,
          ...O ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: O ? In.refuse : "transparent" });
        let L = !1;
        w.addEventListener("pointerdown", (P) => {
          P.stopPropagation(), L = P.pointerType === "touch" || P.pointerType === "pen";
        }), w.addEventListener("click", (P) => {
          if (P.stopPropagation(), L && r && r.armed !== I) {
            r.arm(I);
            return;
          }
          r?.arm(null), t(S, v);
        }), w.addEventListener("keydown", (P) => {
          P.key !== "Enter" && P.key !== " " || (P.preventDefault(), P.stopPropagation(), t(S, v));
        }), w.addEventListener("focus", () => {
          w.style.setProperty("stroke", In.accept), w.setAttribute("opacity", "0.35");
        }), w.addEventListener("blur", () => {
          O || (w.style.setProperty("stroke", "transparent"), w.removeAttribute("opacity"));
        }), e.appendChild(w), u.push(w);
      } else if (f.pick && o) {
        const { key: S, label: v } = f.pick, x = De("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": S,
          "data-board-pick": "",
          "aria-label": v,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        x.addEventListener("pointerdown", (I) => I.stopPropagation()), x.addEventListener("click", (I) => {
          I.stopPropagation(), o(S);
        }), x.addEventListener("keydown", (I) => {
          I.key !== "Enter" && I.key !== " " || (I.preventDefault(), I.stopPropagation(), o(S));
        }), x.addEventListener("focus", () => {
          x.style.setProperty("stroke", In.accept), x.setAttribute("opacity", "0.35");
        }), x.addEventListener("blur", () => {
          x.style.setProperty("stroke", "transparent"), x.removeAttribute("opacity");
        }), e.appendChild(x), u.push(x);
      }
      if (e.appendChild(De(
        "path",
        {
          d: f.d,
          fill: "none",
          "stroke-width": f.width ?? 1.5,
          "pointer-events": "none",
          ...f.dash ? { "stroke-dasharray": f.dash } : {},
          ...f.role ? { "data-board-layer": f.role } : {},
          ...f.strokeOpacity !== void 0 ? { "stroke-opacity": f.strokeOpacity } : {},
          ...f.fill ? { "stroke-linecap": "round", "stroke-linejoin": "round" } : {}
        },
        { stroke: f.color === "none" ? "transparent" : f.color, ...f.fill && f.fill !== "none" ? { fill: f.fill } : {} }
      )), f.arrow) {
        const { x: S, y: v, angle: x } = f.arrow;
        e.appendChild(De("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${S} ${v}) rotate(${x})`, "pointer-events": "none" }, { fill: f.color }));
      }
      if (f.unlink && r?.armed === f.unlink.waitsOn + ">" + f.unlink.cardId && f.arrow) {
        const S = f.arrow.note ?? { x: f.arrow.x - 6, y: f.arrow.y - 14 }, v = De("text", {
          x: S.x,
          y: S.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: In.refuse });
        v.textContent = f.unlink.armed ?? "Tap again to remove this link", e.appendChild(v);
      }
    }
  d && u.find((f) => f.getAttribute("data-board-link") === d)?.focus({ preventScroll: !0 });
}
function Er(e) {
  for (let n = e.nextSibling; n; n = n.nextSibling)
    if (!(n instanceof Element && n.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function ta(e, n, t = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(Io, "g");
  o.setAttribute("data-board-layer", ""), t.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(Io, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let d = !1;
  const u = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !d && i.parentNode === r && Er(i) && r.appendChild(i);
  }) : null;
  u?.observe(r, { childList: !0 });
  let f = null, S;
  const v = {
    armed: null,
    arm(I) {
      clearTimeout(S), v.armed = I, I && (S = setTimeout(() => v.arm(null), 5e3), f?.[2].announce?.(f[2].boardFocused && f[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), f && x.draw(...f);
    }
  }, x = {
    draw(I, O, w) {
      if (d || !r) return;
      f = [I, O, w];
      const { origin: L } = w, P = n(O ?? I, w, I), J = (A) => A.t === "text" && (A.role === "clamp" || A.role === "refusal") || A.t === "rect" && !!A.role?.startsWith("grip-");
      for (const A of [o, i])
        A.setAttribute("transform", `translate(${L.x} ${L.y})`), A.toggleAttribute("data-workshop-focused", !!w.boardFocused);
      An(o, P.filter((A) => !J(A)), w.onUnlink, v, w.onPick), An(i, P.filter(J));
      const l = w.above && w.above.parentNode === r ? w.above : null, b = l ? l.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== l) && r.insertBefore(o, b === o ? o.nextSibling : b), i.firstChild && (i.parentNode !== r || Er(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      d = !0, u?.disconnect(), clearTimeout(S), o.remove(), i.remove();
    }
  };
  return x;
}
const we = {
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
}, vt = (e, n) => e.lanes.find((t) => t.id === n)?.label ?? n, oa = (e) => e.replace(/\.$/, ""), ra = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function zo(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return ia(e);
  const n = [], t = Js(e);
  t && n.push({ icon: "flag", text: t.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const d = i.severity === "warn" || void 0, u = (f) => n.push(d ? { ...f, warn: d } : f);
    if (i.kind === "bin" && i.lane) u({ icon: "bin", text: vt(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) u({ icon: "gate", text: vt(e, i.into) + " needs " + (i.needs ?? []).map((f) => ra[f] ?? f).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) u({ icon: "step", text: "One column at a time", seams: r.slice(1).map((f, S) => [r[S], f]) });
      else {
        const f = i.from, S = i.to.filter((v) => Math.abs(r.indexOf(v) - r.indexOf(f)) === 1).map((v) => [f, v]);
        u({ icon: "oneway", text: vt(e, f) + " → " + i.to.map((v) => vt(e, v)).join(" or ") + " only", seams: S });
      }
  }
  return n;
}
function ia(e) {
  if (!Ss()) return [];
  let n;
  try {
    n = Ae().lines(e);
  } catch {
    return [];
  }
  const t = [];
  for (const r of n) {
    const o = oa(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, d = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    t.push({ icon: d, text: sa(o), ...i && { warn: i } });
  }
  return t;
}
function sa(e) {
  const n = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(n) ? "Weekends skipped" : /^A slip pushes the/i.test(n) ? "A slip pushes what waits" : / is a hard line/i.test(n) ? "Hard line" : /^Every task ends by (.*)$/i.test(n) ? n.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(n) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(n) ? "One stage at a time" : /^A won deal needs an amount$/i.test(n) ? "Won needs an amount" : n.length > 46 ? n.slice(0, 44).replace(/\s+\S*$/, "") + "…" : n;
}
const St = (e, n, t = !1) => Math.ceil(e.length * n * (t ? 0.58 : 0.52));
function ci(e, n, t, r, o = 12) {
  const i = o / 12, d = (f) => f.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (S, v, x) => `A${+v * i} ${+x * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (S, v, x) => `${+(n + +v * i).toFixed(1)},${+(t + +x * i).toFixed(1)}`), u = (f, S = 1.6) => ({ t: "path", d: d(f), color: r, width: S * i });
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
const Ho = (e, n, t, r, o) => `M${e + o},${n} H${e + t - o} A${o},${o} 0 0 1 ${e + t},${n + o} V${n + r - o} A${o},${o} 0 0 1 ${e + t - o},${n + r} H${e + o} A${o},${o} 0 0 1 ${e},${n + r - o} V${n + o} A${o},${o} 0 0 1 ${e + o},${n} Z`;
function Pt(e, n, t = !1) {
  return Math.round(10 * n + (e.icon ? 17 * n : 0) + St(e.text, 13 * n, t) + 10 * n);
}
function xt(e, n, t, r, o = {}) {
  const i = 24 * r, d = 10 * r, u = t.icon ? 17 * r : 0, f = Pt(t, r, o.bold), S = o.ink ?? we.chipInk, v = [{
    t: "path",
    d: Ho(e, n, f, i, i / 2),
    color: t.warn ? we.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? we.chip,
    ...t.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  return t.icon && v.push(...ci(t.icon, e + d, n + 6 * r, S, 12 * r)), v.push({ t: "text", x: e + d + u, y: n + 16.5 * r, text: t.text, color: S, size: 13 * r, role: o.role ?? "legend", ...o.bold && { bold: !0 } }), v;
}
function Mr(e, n, t, r) {
  return [
    { t: "path", d: Ho(n - 11, t - 11, 22, 22, 11), color: we.badgeLine, width: 1, fill: we.badge, role: r },
    ...ci(e, n - 6, t - 6, we.badgeInk)
  ];
}
const aa = "Preview · not added yet", ui = 6, la = 2.5, Ao = (e) => Math.round(Math.min(ui, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, Ct = (e, n = !1, t = 1) => Math.max(t, (n ? 40 / 24 : 1) / (e > 0 ? e : 1));
function fi(e, n, t = {}) {
  const r = n.x ?? 0, o = n.y ?? 0, i = Math.min(ui, Math.max(1, t.scale ?? 1)), d = i > la ? [] : zo(e), u = 18 * i, f = 30 * i, S = (T, _) => {
    const U = (t.narrow && _ <= 1 ? n.width : Math.max(n.width, t.room ?? 0)) - 4;
    if (St(T, 18 * _, !0) <= U) return T;
    const W = Math.max(3, Math.floor(U / (18 * _ * 0.58)) - 1);
    return T.slice(0, W).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, v = S(e.title, i), x = Math.max(n.width, t.narrow ? 0 : Math.min(640, n.width + 120)), I = [], O = [2 + St(S(e.title, 1), 18, !0) + 14];
  t.narrow && d.length && (O[0] = 1 / 0, O.push(2));
  for (const T of d) {
    const _ = Pt(T, 1);
    let U = O.findIndex((W) => W + _ <= x);
    U < 0 && (O.push(2), U = O.length - 1), I.push({ x: O[U], row: U, item: T, width: _ }), O[U] += _ + 6;
  }
  const w = I.map((T) => ({ x: r + Math.round(T.x * i), row: T.row, item: T.item, width: Pt(T.item, i) })), L = Math.max(1, ...w.map((T) => T.row + 1)), P = o - 14 * i - L * f, J = !!(t.focused || t.draft), l = t.narrow ? 8 : 16, b = J ? { x: r - l, y: P - 18 * i, width: n.width + 2 * l, height: o + n.height + l - (P - 18 * i) } : null, A = Math.max(i, t.tagScale ?? i), C = b ? b.y - 12 * A : P, M = r + 2 + St(v, u, !0);
  return { k: i, tagK: A, legend: d, placed: w, rows: L, title: v, titleY: P, titleSize: u, titleRight: M, rowH: f, frame: b, top: C };
}
function So(e, n, t = {}) {
  const r = fi(e, n, t), o = r.frame, i = Math.max(n.width, r.titleRight, ...r.placed.map((v) => v.x + v.width)), d = o ? o.x : 0, u = r.top, f = Math.max(o ? o.x + o.width : n.width, i), S = o ? o.y + o.height : n.height;
  return { x: d, y: u, width: f - d, height: S - u };
}
function Pr(e, n, t = {}) {
  const { k: r, tagK: o, placed: i, title: d, titleY: u, titleSize: f, rowH: S, frame: v } = fi(e, n, t), x = n.x ?? 0, I = [];
  if (v) {
    const O = Ho(v.x, v.y, v.width, v.height, 18);
    t.focused && I.push({ t: "path", d: O, color: we.focus, width: 12, strokeOpacity: 0.1, fill: we.focusTint, role: "focus-glow" }), I.push({
      t: "path",
      d: O,
      color: t.focused ? we.focus : we.preview,
      width: 2,
      ...!t.focused && { dash: "8 6" },
      role: t.focused ? "focus-frame" : "draft-frame"
    });
  }
  I.push({ t: "text", x: x + 2, y: u + 19 * r, text: d, color: we.title, size: f, bold: !0, role: "board-title" });
  for (const O of i) I.push(...xt(O.x, u + O.row * S + 2 * r, O.item, r));
  if (v) {
    const O = v.y - 12 * o;
    if (t.focused) {
      const w = { text: "Editing" };
      I.push(...xt(v.x + 18, O, w, o, { fill: we.focus, ink: we.focusInk, bold: !0, role: "focus-tag" })), I.push(...xt(
        v.x + 18 + Pt(w, o, !0) + 6 * o,
        O,
        { text: "Done" },
        o,
        { fill: we.halo, ink: we.focus, line: we.focus, bold: !0, role: "focus-done" }
      ));
    } else
      I.push(...xt(v.x + 18, O, { text: aa }, o, { fill: we.previewFill, ink: we.previewInk, bold: !0, role: "draft-tag" }));
  }
  return I;
}
function Nr(e, n = {}) {
  const t = n.places;
  if (!t?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => t.find((d) => d.laneId === i);
  for (const i of zo(e)) {
    const d = i.lane ? o(i.lane) : void 0;
    if (d) {
      const { label: u, strip: f } = si(d.x, d.y, 0);
      r.push(...Mr(i.icon, u.x + xn / 2, f.y + f.height / 2, "badge-" + i.lane));
    }
    for (const [u, f] of i.seams ?? []) {
      const S = o(u), v = o(f);
      !S || !v || S.row !== v.row || r.push(...Mr(i.icon, (S.x + S.width + v.x) / 2, S.y + ii + Gs / 2, "seam-" + u + ">" + f));
    }
  }
  return r;
}
function da(e) {
  const n = zo(e).map((t) => t.text);
  return n.length ? e.title + ": " + n.join(", ") : e.title;
}
const Ol = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, _r = "http://www.w3.org/2000/svg";
function Rr(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function ca(e) {
  const n = e?.canvas?.node, t = typeof document < "u" ? document.createElementNS(_r, "g") : null, r = typeof document < "u" ? document.createElementNS(_r, "g") : null;
  for (const v of [t, r])
    v?.setAttribute("data-board-chrome", ""), v?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const d = (v) => ({ layout: v.layout, focused: v.focused, draft: v.draft, scale: v.scale, tagScale: v.tagScale, narrow: v.narrow, places: v.places, room: v.room }), u = (v, x) => {
    const I = So(v.board, v.size, x);
    return { x: v.origin.x + I.x, y: v.origin.y + I.y, width: I.width, height: I.height };
  }, f = (v) => ({ ...d(v), focused: !1, draft: !1, scale: 1, tagScale: 1 }), S = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(v) {
      if (!i) return null;
      const x = Ao(v);
      return u(i, { ...d(i), scale: x, tagScale: Ct(v, !!(i.narrow && !i.draft), x) });
    },
    plainBox() {
      return i ? u(i, f(i)) : null;
    },
    paintPlain(v, x) {
      if (!i) return;
      const I = f(i);
      v.removeAttribute("data-workshop-focused"), An(v, Pr(i.board, { width: i.size.width, height: i.size.height }, I)), x && (x.removeAttribute("data-workshop-focused"), An(x, Nr(i.board, I)));
    }
  };
  return Rr(e).add(S), {
    draw(v) {
      if (o || !n || !t || !r) return;
      i = v;
      const x = d(v);
      for (const w of [t, r])
        w.setAttribute("transform", `translate(${v.origin.x} ${v.origin.y})`), w.toggleAttribute("data-workshop-focused", !!v.focused), w.toggleAttribute("data-workshop-draft", !!v.draft), w.setAttribute("data-board-scope", v.scope ?? "main");
      t.setAttribute("role", "group"), t.setAttribute("aria-label", da(v.board)), An(t, Pr(v.board, { width: v.size.width, height: v.size.height }, x)), An(r, Nr(v.board, x));
      const I = t.querySelector('[data-board-layer="focus-done-box"]');
      if (I && v.onDone) {
        const w = v.onDone;
        I.setAttribute("role", "button"), I.setAttribute("tabindex", "0"), I.setAttribute("aria-label", "Done changing " + v.board.title), I.setAttribute("pointer-events", "all"), I.setAttribute("cursor", "pointer"), I.addEventListener("pointerdown", (L) => L.stopPropagation()), I.addEventListener("click", (L) => {
          L.stopPropagation(), w();
        }), I.addEventListener("keydown", (L) => {
          const P = L.key;
          P !== "Enter" && P !== " " || (L.preventDefault(), L.stopPropagation(), w());
        });
      }
      const O = v.under && v.under.parentNode === n ? v.under : null;
      O ? t.nextSibling !== O && n.insertBefore(t, O) : t.parentNode !== n && n.insertBefore(t, n.firstChild), r.firstChild ? n.lastChild !== r && n.appendChild(r) : r.parentNode && r.remove();
    },
    destroy() {
      o = !0, Rr(e).delete(S), t?.remove(), r?.remove();
    }
  };
}
const Co = "handle-_link-", Oo = "handle-_route-", tt = 40, hi = 44;
function fo(e) {
  const n = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(tt, Math.ceil(hi / n)));
}
function pi(e) {
  if (e.startsWith(Co)) return { kind: "link", from: e.slice(Co.length) };
  if (e.startsWith(Oo)) {
    const [n, t] = e.slice(Oo.length).split("~");
    return n && t ? { kind: "route", from: n, to: t } : null;
  }
  return null;
}
const mi = (e) => !!e.lanes[0]?.station, Ve = (e, n) => e.lanes.find((t) => t.id === n)?.label ?? n;
function Go(e) {
  const { places: n } = Be(e);
  return new Map(n.map((t) => [t.laneId, { x: t.x + 2, y: t.y, width: t.width - 4, height: t.height }]));
}
function Wr(e, n, t = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = n.x - r, d = n.y - o, u = i ? e.width / 2 / Math.abs(i) : 1 / 0, f = d ? e.height / 2 / Math.abs(d) : 1 / 0, S = Math.min(u, f), v = Math.hypot(i, d) || 1;
  return { x: r + i * S + i / v * t, y: o + d * S + d / v * t };
}
function wi(e) {
  if (!mi(e)) return [];
  const n = Go(e), t = [];
  for (const r of e.lanes) {
    const o = n.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const d = n.get(i);
        if (!d) continue;
        const u = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, f = { x: d.x + d.width / 2, y: d.y + d.height / 2 }, S = Wr(o, f, -8), v = Wr(d, u, -8);
        t.push({ key: r.id + ">" + i, from: r.id, to: i, x1: S.x, y1: S.y, x2: v.x, y2: v.y });
      }
  }
  return t;
}
function ua(e, n) {
  for (const [t, r] of Go(e))
    if (n.x >= r.x && n.x <= r.x + r.width && n.y >= r.y && n.y <= r.y + r.height) return t;
  return null;
}
function gi(e, n, t = tt) {
  if (!mi(e)) return [];
  const r = Go(e), o = t / tt, i = (u, f, S, v, x) => ({ options: {
    id: u,
    name: v,
    text: x ? "+" : "",
    xPos: n.x + f - t / 2,
    yPos: n.y + S - t / 2,
    width: t,
    height: t,
    shapeHint: "rectangle",
    vectorPath: sn(t, t, t / 2),
    backgroundColor: x ? "#2f5fd0" : "#fffef8",
    foregroundColor: x ? "#ffffff" : "#2f5fd0",
    borderColor: x ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), d = [];
  for (const u of e.lanes) {
    const f = r.get(u.id);
    f && d.push(i(Co + u.id, f.x + f.width, f.y + f.height, "Draw a path from " + u.label, !0));
  }
  for (const u of wi(e))
    d.push(i(Oo + u.from + "~" + u.to, u.x2, u.y2, "End of the path from " + Ve(e, u.from) + " to " + Ve(e, u.to), !1));
  return d;
}
function fa(e, n) {
  const t = pi(n);
  return t ? t.kind === "link" ? `Draw a path from ${Ve(e, t.from)}: drag it onto another step.` : `End of the path from ${Ve(e, t.from)} to ${Ve(e, t.to)}: drag it onto another step to move the path there.` : null;
}
function ha(e, n, t) {
  if (t === null || n.kind === "route" && t === n.to) return { next: e };
  const r = e.lanes.find((d) => d.id === n.from);
  if (!r?.station || !e.lanes.some((d) => d.id === t)) return { next: e };
  if (t === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(t)) return { next: null, refusal: `${r.label} already leads to ${Ve(e, t)}.` };
  const o = n.kind === "route" ? r.station.next.filter((d) => d !== n.to) : r.station.next, i = e.lanes.map((d) => d.id === r.id ? { ...d, station: { ...d.station, next: [...o, t] } } : d);
  return { next: { ...e, lanes: i } };
}
function pa(e, n) {
  const t = [], r = [];
  for (const o of n.lanes) {
    const i = e.lanes.find((u) => u.id === o.id)?.station?.next ?? [], d = o.station?.next ?? [];
    for (const u of i) d.includes(u) || t.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: u } });
    for (const u of d) i.includes(u) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: u } });
  }
  return [...t, ...r];
}
function ma(e, n) {
  const t = [], r = !!n.boardFocused, o = n.gripSize ?? tt, i = Math.max(24, o * hi / tt);
  for (const d of wi(e)) {
    const u = Ve(e, d.from) + " to " + Ve(e, d.to), f = `M ${d.x1} ${d.y1} L ${d.x2} ${d.y2}`, S = !r && n.picked === d.key;
    t.push(r ? { t: "path", d: f, color: "transparent", width: 3, hit: i, unlink: { cardId: d.to, waitsOn: d.from, label: "Remove the path from " + u, armed: "Tap again to remove this path" } } : { t: "path", d: f, color: S ? In.accept : "transparent", width: S ? 5 : 3, hit: i, pick: { key: d.key, label: "Path from " + u + (S ? ", selected" : "") } });
  }
  if (n.clamp) {
    const d = gi(e, { x: 0, y: 0 }, o).find((S) => S.options.id === n.clamp.name)?.options, u = d ? d.xPos + o + 6 : 0, f = d ? d.yPos + o / 2 + 5 : 0;
    t.push({ t: "text", x: u, y: f, text: n.clamp.text, color: In.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return t;
}
let yi = null;
const Lo = /* @__PURE__ */ new Set();
function Ll(e) {
  yi = e;
  for (const n of Lo) n();
}
const jr = "#1f7a5c", Fr = "#5b9a85", ho = "#c2410c", wa = "#a8761b", ga = {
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
}, ya = { canMove: !1, canSelect: !1 }, po = "A card's line joins notes and cards on its own board.", Xn = /* @__PURE__ */ new WeakMap();
function ka(e) {
  const n = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return n ? { kind: n[1], key: n[2] } : null;
}
function Tl(e, n, t = {}) {
  const r = st(t.scope);
  let o = X(n);
  const i = t.kit, d = (s) => !!re(s) && !i;
  if (d(o) && !t.readOnly && !t.draft && !t.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const u = i?.layer(e) ?? (o.lanes[0]?.station ? ta(e, ma) : void 0), f = t.chrome === !1 ? null : ca(e);
  let S = 1, v = 1, x = null, I = null, O = /* @__PURE__ */ new Set(), w = null, L = null;
  const P = !!t.draft, J = !!t.still;
  let l = !!t.readOnly || P || J, b = l || d(o), A = !1;
  const C = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Map();
  let W = null, D = null, ce = null, de = null, ee = null;
  const _e = /* @__PURE__ */ new Map(), Mn = /* @__PURE__ */ new Map(), Pn = /* @__PURE__ */ new Map();
  let Q = null, oe = null;
  function Nn(s, a) {
    oe && clearTimeout(oe.timer), oe = { name: s, reason: a, timer: setTimeout(() => {
      oe = null, A || H(L ?? o);
    }, 3e3) };
  }
  let Oe = Promise.resolve(), Ge = null, ie = Br(t.layout), me = ie;
  const _n = { ...t.style };
  let be = /* @__PURE__ */ new Map(), ve = /* @__PURE__ */ new Set(), fn = null, xe = !1, at = t.controls ?? "off", Qe = null, Ht = null;
  const Vo = () => wn();
  Lo.add(Vo);
  let Rn = fo(1), lt = null, Wn = null, en = null, dt = !1;
  const ye = /* @__PURE__ */ new Map();
  je(o);
  const Y = t.origin ? { x: t.origin.x, y: t.origin.y } : va(e), ct = r ? r + ":" : "", Ce = (s) => U.get(s) ?? (ct ? s.startsWith(ct) ? s.slice(ct.length) : null : s), Xo = (s) => ke(s)?.kind === "column" && !/^column-q-/.test(Ce(s) ?? ""), ke = (s) => {
    const a = Ce(s);
    return a === null ? null : ka(a);
  };
  function ue(s) {
    const a = _.get(s);
    if (a) return a;
    const c = ct + s;
    if (C.has(c) && !U.has(c) || !e.nodes.one?.(c)) return c;
    const p = Bi(c, (m) => !!e.nodes.one?.(m) || U.has(m));
    return _.set(s, p), U.set(p, s), console.warn(`WORKSHOP: the slate already has a note named "${c}". It stays the slate's own; the workshop draws its note as "${p}".`), p;
  }
  function jn(s, a = 1) {
    let c = [];
    try {
      c = t.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", p);
    }
    return c.length ? el(s, c, a) : { x: s.x, y: s.y };
  }
  function Gi(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = t.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", h);
    }
    const { width: c, height: p } = i ? i.places(o, ie) : je(o);
    let m = 1 / 0;
    for (const h of a)
      [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.x >= Y.x + c && h.y < Y.y + p && h.y + h.height > Y.y && (m = Math.min(m, h.x - 32 - Y.x));
    return Number.isFinite(m) ? { ...s, maxWidth: m } : s;
  }
  function Ui(s) {
    let a = [];
    try {
      a = t.avoid?.() ?? [];
    } catch (c) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", c);
    }
    return a.some((c) => [c.x, c.y, c.width, c.height].every(Number.isFinite) && s.x < c.x + c.width && s.x + s.width > c.x && s.y < c.y + c.height && s.y + s.height > c.y);
  }
  function qi(s, a) {
    const c = [...Xn.get(e) ?? []].filter((y) => y !== Ut);
    if (!c.length) return null;
    const { id: p, note: m } = fr(s, a), h = { id: p, options: m }, g = go(o, s).some((y) => o.cards.some((k) => k.id !== s && (k.id === y.parentId || k.id === y.childId)));
    for (const y of c) {
      let k = null;
      try {
        k = y.verdict(h, a);
      } catch ($) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", $);
      }
      if (k) return { board: y, ...k, reason: g ? po : k.reason };
    }
    return null;
  }
  function Ki(s, a, c, p) {
    const { added: m, answer: h } = ht(a, c, "", !0), g = jn(c), y = () => {
      if (!m || e.nodes.one(m.id) !== m) return;
      let k;
      try {
        k = s.take(m, p, g);
      } catch (j) {
        console.warn("WORKSHOP: another board could not take the card", j);
      }
      if (k === "taken") return;
      const $ = Math.round(g.x), E = Math.round(g.y);
      m.position?.($, E, () => e.updateSelectionResizeRotate?.(), void 0, bt() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [uo({ ...m.options, x: $, y: E })] });
    };
    !h || typeof h.then != "function" ? y() : h.then((k) => {
      k === !0 && !A && y();
    }, () => {
    });
  }
  const Me = {
    governs(s) {
      if (C.get(s.id) !== s) return null;
      const a = ke(s.id)?.kind;
      return a === "card" ? { canMove: !b, canEditText: !b && !L && o.kind !== "release-plan", canConnect: Hn() } : a === "lane" ? { canMove: !1, canEditText: !b && !L } : a === "handle" ? { canMove: !b && !L, canEditText: !1, ...!ie.narrow && { cursor: i ? "ew-resize" : "grab" }, ...ie.narrow && { edgePan: !1 } } : ya;
    },
    onStart(s, a) {
      const c = ke(s.id), p = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (c.kind === "handle") {
        const g = b || L ? null : i ? i.handleDrag(o, Ce(s.id), p, ie) : ms(Ce(s.id));
        return g ? (ae(), qe(), oe && (clearTimeout(oe.timer), oe = null), w = { name: Ce(s.id), follow: g, last: null }, !0) : !1;
      }
      const m = c.key;
      if (b || L || !o.cards.some((g) => g.id === m)) return !1;
      ae(), qe();
      let h = null;
      try {
        h = (i?.chooser ?? t.chooseCandidate)?.(o, m, p, ie) ?? null;
      } catch (g) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", g);
      }
      return W = { cardId: m, evaluate: h, grab: p, outcome: { kind: "home" } }, H(o, { skip: m }), !0;
    },
    onMove(s, a) {
      if (w) {
        w.last = w.follow(Ke(a)), H(w.last.next, { grip: w.name, layout: Gi(w.last.layout) }), q(t.onPreview, w.last.next === o ? null : w.last.next);
        return;
      }
      if (!W) return;
      const c = or(W.cardId, a, W.evaluate);
      if (ba(c, W.outcome)) return;
      W.outcome = c;
      const p = c.kind === "candidate" ? c.next : null;
      H(p ?? o, { skip: W.cardId }), q(t.onPreview, p);
    },
    onEnd(s, a) {
      if (w) {
        const { follow: g, name: y } = w, k = g(Ke(a));
        if (w = null, q(t.onPreview, null), k.refusal) {
          Nn(y, k.refusal), H(o), e.announce?.(k.refusal), q(t.onRefuse, { laneId: null, reason: k.refusal });
          const E = k.override && Dr(k.override.edit);
          E && qn(E, o.cards.find((j) => j.id === E)?.laneId ?? "", k.refusal, k.override);
        } else mt(k.next, {}) || H(o);
        const $ = ro(o, Ce(s.id));
        return $ ? { accept: !0, settle: $ } : { accept: !1 };
      }
      if (!W) return { accept: !1 };
      const { cardId: c, evaluate: p } = W, m = or(c, a, p), h = o.cards.find((g) => g.id === c);
      if (W = null, q(t.onPreview, null), m.kind === "candidate" && i) {
        if (!mt(m.next, { cardId: c, laneId: m.laneId }, c))
          return H(o, { skip: c }), { accept: !1 };
        m.said && (Nn("card-" + c, m.said), e.announce?.(m.said));
        const g = ro(o, Ce(s.id));
        return g ? { accept: !0, settle: g } : { accept: !0 };
      }
      if (m.kind === "candidate") {
        o = m.next, H(o, { skip: c });
        const g = o.lanes.find((k) => k.id === m.laneId);
        e.announce?.(`${V(h)} moved to ${g.label}. ${Ye(o, g.id)}.`), q(t.onChange, o, { cardId: c, laneId: m.laneId });
        const y = ro(o, Ce(s.id));
        return y ? { accept: !0, settle: y } : { accept: !0 };
      }
      if (m.kind === "refused") {
        const g = m.override ? m.override.to ?? i?.overrideWords?.(o, m.override.edit) : void 0;
        ds(V(h), { cardId: c, laneId: m.laneId, reason: m.reason }, g ?? (i && m.laneId === h.laneId ? "there" : void 0)), m.near && Nn("card-" + c, m.reason), i ? m.override && qn(c, m.laneId, m.reason, m.override) : m.near || qn(c, m.laneId, m.reason);
      } else if (m.kind === "outside" && wo() && !Re()) {
        const g = Ot(o, c);
        if (!g) {
          const y = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, k = qi(c, a);
          if (k?.reason)
            return H(o, { skip: c }), k.board.flash(k.laneId, k.reason), e.announce?.(`${V(h)} can't go in ${k.laneLabel}. ${k.reason} It stays where it was.`), q(t.onRefuse, { cardId: c, laneId: null, reason: k.reason }), { accept: !1 };
          if (k)
            return Ki(k.board, c, y, a), { accept: !0 };
          const $ = Ui(y);
          return ht(c, $ ? jn(y) : y, $ ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        H(o, { skip: c }), e.announce?.(g), q(t.onRefuse, { cardId: c, laneId: null, reason: g });
      } else
        H(o, { skip: c }), m.kind === "outside" && (e.announce?.(`${V(h)} was not dropped on a lane. It stays where it was.`), q(t.onRefuse, { cardId: c, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (w) {
        w = null, q(t.onPreview, null), H(o);
        return;
      }
      const a = W && o.cards.find((c) => c.id === W.cardId);
      W = null, q(t.onPreview, null), H(o, { skip: ke(s.id)?.key }), a && e.announce?.(`Move cancelled. ${V(a)} stays where it was.`);
    },
    onTextCommit(s, a, c) {
      const p = ke(s.id);
      if (!p || b || L) return !1;
      const m = p.kind === "card" ? No(o.cards.find((R) => R.id === p.key) ?? {}) : null;
      m && (a = a.split(`
`).filter((R) => R.trim() !== m).join(`
`));
      let h = a.replace(/\s+/g, " ").trim();
      const g = p.kind === "lane" ? o.lanes.find((R) => R.id === p.key)?.label : void 0;
      g && h.endsWith("…") && g !== h && g.startsWith(h.slice(0, -1).trimEnd()) && (h = g);
      const y = [], k = re(o), $ = k && p.kind === "card" ? Se(k).renamed(o, p.key, h) : null;
      $ && (h = $.label, y.push(...$.edits));
      const E = p.kind === "lane" ? { laneId: p.key, label: h } : { cardId: p.key, label: h };
      y.unshift(p.kind === "lane" ? { kind: "rename_lane", lane: { id: p.key }, label: h } : { kind: "rename_card", card: { id: p.key }, label: h });
      const j = $e(o, y);
      if ("refused" in j) {
        const { reason: R } = j.refused;
        return e.announce?.(`${c} keeps its name. ${R}`), q(t.onRefuse, { ...p.kind === "lane" ? { laneId: p.key } : { cardId: p.key }, rename: E, reason: R }), !1;
      }
      if (JSON.stringify(j.workshop) === JSON.stringify(o))
        return H(o), !1;
      const K = p.kind === "card";
      return K && e.beginHostStep?.(), o = j.workshop, p.kind === "card" && Mn.set(p.key, h), K && e.endHostStep?.(), H(o), e.announce?.($ ? j.report.edits.map((R) => R.said).join(" ") : `${c} renamed to ${h}.`), q(t.onChange, o, { rename: E, ...i ? { edits: y } : {} }), $ ? !1 : h;
    },
    onKeyDown(s, a) {
      const c = ke(s.id);
      if (b || L || W || w || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (de && (de.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== de.key) && ir(), de && a.key === "Escape")
        return a.preventDefault(), ir(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (de && a.key === "Enter") {
        a.preventDefault();
        const g = de.choices[de.at];
        return de = null, q(t.onPreview, null), o = g.next, H(o), e.announce?.(g.done), q(t.onChange, o, { ...c?.kind === "card" ? { cardId: c.key } : {}, edits: g.edits }), !0;
      }
      const p = i?.keyChoices?.(o, Ce(s.id), a.key);
      if (p) {
        a.preventDefault();
        const g = [], y = [];
        for (const E of typeof p == "string" ? [] : p) {
          const j = $e(o, E.edits);
          "refused" in j ? y.push(`${E.said}: ${j.refused.reason}`) : g.push({ ...E, next: j.workshop, done: j.report.edits.map((K) => K.said).join(" ") });
        }
        if (!g.length)
          return e.announce?.(typeof p == "string" ? p : y.join(" ")), !0;
        const k = de && de.node === s.id ? (de.at + 1) % g.length : 0;
        de = { node: s.id, key: a.key.toLowerCase(), choices: g, at: k }, H(g[k].next), q(t.onPreview, g[k].next);
        const $ = g.length > 1 ? ` (${k + 1} of ${g.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${g[k].said}${$} Enter to make it, Escape to cancel.`), !0;
      }
      const m = i?.keyEdit?.(o, Ce(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (m) {
        a.preventDefault();
        const g = $e(o, m);
        if ("refused" in g) {
          e.announce?.(g.refused.reason), q(t.onRefuse, { laneId: g.refused.laneId, ...c?.kind === "card" ? { cardId: c.key } : {}, reason: g.refused.reason });
          const y = m.length === 1 && g.refused.overridable ? Dr(m[0]) : null;
          y && qn(y, o.cards.find((k) => k.id === y)?.laneId ?? "", g.refused.reason, { edit: m[0] });
        } else mt(g.workshop, c?.kind === "card" ? { cardId: c.key } : {});
        return !0;
      }
      if (c?.kind !== "card") return !1;
      const h = o.cards.find((g) => g.id === c.key);
      if (!h) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), rr(h.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && Zi())
        return a.preventDefault(), rr(h.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (D?.cardId !== h.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: g, next: y, spot: k } = D;
        if (D = null, g === null)
          return q(t.onPreview, null), ht(h.id, k), !0;
        const $ = o;
        o = y, H(o), Ue(g), q(t.onPreview, null);
        const E = o.lanes.find((j) => j.id === g);
        return e.announce?.(`${V(h)} moved to ${E.label}. ${Ye(o, g)}.`), q(t.onChange, o, { cardId: h.id, laneId: g, ...i ? { edits: i.editsBetween($, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), qe(), e.announce?.(`Move cancelled. ${V(h)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => C.get(a.id) === a).map((a) => a.id);
      dt = s.length === 1, C.clear(), M.clear(), T.clear(), ye.clear(), _.clear(), U.clear(), W = null, D = null, H(L ?? o, { animate: !1 }), s.length === 1 && (Oe = Oe.then(() => {
        dt = !1;
        const a = C.get(s[0]);
        if (!A && a && !(e.getSelectedNodes?.() ?? []).length) {
          const c = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(c) : c();
        }
        hn();
      }));
    }
  };
  Me.onFreeMove = (s, a) => {
    if (!Fn() || s.options?.isComment) return qt();
    const c = Dn(a), p = Bn(s), m = zn(s), h = o.lanes.filter((k) => !m && rn(o, k.id, p) === null).map((k) => k.id), g = c && i?.noteUnder?.(o, Ke(a), ie);
    g && (p.under = g), to(p, a);
    const y = c ? m ?? rn(o, c, p) : null;
    ee && ee.noteId === s.id && ee.laneId === c && ee.refusal === y || (ee = { noteId: s.id, laneId: c, refusal: y, open: h }, We());
  }, Me.onFreeDrop = (s, a, c) => {
    if (qt(), !Fn() || s.options?.isComment) return;
    const p = Dn(a);
    if (!p) return;
    const m = Bn(s), h = i?.noteUnder?.(o, Ke(a), ie);
    h && (m.under = h), no(m, a), to(m, a);
    const g = o.lanes.find((k) => k.id === p), y = zn(s) ?? rn(o, p, m);
    return y ? (ae(!1), Q = { laneId: p, reason: y, timer: setTimeout(() => ae(), 1500) }, We(), e.announce?.(`${Kt(m.label)} can't go in ${g.label}. ${y}`), q(t.onRefuse, { noteId: s.id, laneId: p, reason: y }), "refused") : (Zt([{ node: s, offer: m, from: c }], p), "taken");
  }, Me.onFreeGroupDrop = (s, a, c) => {
    if (qt(), !Fn() || s.some((y) => y.options?.isComment)) return;
    const p = Dn(a);
    if (!p) return;
    const m = o.lanes.find((y) => y.id === p), h = s.map((y) => ({ node: y, offer: no(Bn(y), a) })), g = Qi(h, p);
    if (g) {
      ae(!1), Q = { laneId: p, reason: g, timer: setTimeout(() => ae(), 1500) }, We(), e.announce?.(`${sr(h.map((y) => Kt(y.offer.label)))} can't go in ${m.label}. ${g}`);
      for (const { node: y } of h) q(t.onRefuse, { noteId: y.id, laneId: p, reason: g });
      return "refused";
    }
    return Zt(h.map((y, k) => ({ ...y, from: c?.[k] })), p), "taken";
  }, Me.onFreeTextCommit = (s) => {
    if (!Fn() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, c = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, p = Dn(c);
    if (!p) return;
    const m = no(Bn(s), c), h = o.lanes.find((j) => j.id === p), g = zn(s) ?? rn(o, p, m);
    if (!g) {
      Zt([{ node: s, offer: m }], p);
      return;
    }
    ae(!1), Q = { laneId: p, reason: g, timer: setTimeout(() => ae(), 1500) }, We(), e.announce?.(`${Kt(m.label)} can't go in ${h.label}. ${g} It is beside the board.`), q(t.onRefuse, { noteId: s.id, laneId: p, reason: g });
    const { width: y } = je(o), k = jn({ x: Y.x + y + 32, y: a.y ?? Y.y, width: a.width ?? 0, height: a.height ?? 0 }), $ = Math.round(k.x), E = Math.round(k.y);
    s.position($, E, () => e.updateSelectionResizeRotate?.(), void 0, bt() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [uo({ ...s.options, x: $, y: E })] });
  }, Me.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [..._e], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Me.onUndoRestore = (s, a) => {
    if (A) return;
    const c = new Map((s?.cards ?? []).map((h) => [h.id, h])), p = new Map(s?.pairs ?? []), m = (h) => _e.get(h) ?? p.get(h) ?? h;
    for (const h of a.added) {
      const g = m(h), y = o.cards.find(($) => $.id === g);
      if (!y || c.has(g)) continue;
      o = X({ ...o, cards: o.cards.filter(($) => $ !== y), lines: kn(o.lines, g, h) }), H(o);
      const k = q(t.onChange, o, { cardId: g, cardToNote: { noteId: h }, via: "undo" });
      e.holdTrade?.(h, k), mo(k);
    }
    for (const h of a.removed) {
      const g = m(h), y = c.get(g);
      if (!y || o.cards.some((F) => F.id === g)) continue;
      const k = (s?.lines ?? []).filter((F) => F.parentId === g || F.childId === g), $ = Ro(o, y), E = {
        id: g,
        label: $,
        ...y.look ? { look: y.look } : {},
        ...y.asNote ? { asNote: y.asNote } : {},
        ...k.length ? { lines: k } : {}
      }, j = [y.laneId, ...o.lanes.map((F) => F.id)].find((F) => Qn(o, F, E));
      if (!j) {
        e.announce?.(`${V(y)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = ss(Qn(o, j, E), g, s?.cards ?? []), g !== h && _e.set(h, g), H(o);
      const K = o.cards.findIndex((F) => F.id === g), R = o.cards.slice(K + 1).find((F) => F.laneId === j)?.id, G = q(t.onChange, o, { cardId: g, laneId: j, noteToCard: {
        noteId: h,
        label: $,
        ...y.look ? { look: y.look } : {},
        ...y.asNote ? { asNote: y.asNote } : {},
        ...R ? { before: R } : {},
        ...k.length ? { lines: kn(k, g, h) } : {}
      }, via: "undo" });
      e.holdTrade?.(h, G), mo(G);
    }
    for (const h of c.values()) {
      const g = o.cards.find(($) => $.id === h.id);
      if (!g || g.label === h.label || Mn.get(h.id) !== g.label) continue;
      const y = [{ kind: "rename_card", card: { id: h.id }, label: h.label }], k = $e(o, y);
      "refused" in k || (o = k.workshop, Mn.set(h.id, h.label), H(o), e.announce?.(`${V(g)} is called ${V(h)} again.`), q(t.onChange, o, { rename: { cardId: h.id, label: h.label }, ...i ? { edits: y } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && is(s.lines);
  };
  let Gt = !1;
  Me.onNodeAdded = (s) => {
    A || Gt || C.get(s.id) === s || (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (Gt = !0, queueMicrotask(() => {
      Gt = !1, A || We();
    }));
  }, Me.onLine = (s, a) => {
    A || queueMicrotask(() => {
      A || os(s, a);
    });
  };
  const Ji = e.setDragPolicy(Me), Ut = {
    verdict(s, a) {
      if (!Fn()) return null;
      const c = Dn(a);
      if (!c) return null;
      const p = Bn(s), m = i?.noteUnder?.(o, Ke(a), ie);
      return m && (p.under = m), to(p, a), { laneId: c, laneLabel: o.lanes.find((h) => h.id === c).label, reason: zn(s) ?? rn(o, c, p) };
    },
    take: (s, a, c) => Me.onFreeDrop?.(s, a, c),
    flash(s, a) {
      A || !o.lanes.some((c) => c.id === s) || (ae(!1), Q = { laneId: s, reason: a, timer: setTimeout(() => ae(), 1500) }, We());
    }
  };
  Xn.has(e) || Xn.set(e, /* @__PURE__ */ new Set()), Xn.get(e).add(Ut);
  const Yi = t.onSelect || u || t.onRuleEdit ? e.onSelectionChange?.(() => {
    hn(), kr(), at === "selected" && wn();
  }) : void 0;
  let ut = null;
  const Qo = (s) => {
    const c = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, p = c && C.has(c) ? gr(c) : null;
    p !== ut && (ut = p, kr());
  };
  u && e.element?.addEventListener?.("pointerover", Qo);
  const er = (s) => {
    if (D && qe(), I && !s?.target?.closest?.("[data-board-pick]") && (I = null, Le && gn(Le), queueMicrotask(hn)), Wn = null, en && (clearTimeout(en), en = null), !s || A || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((h) => ue(te.lane(h.id))));
    if ((e.getSelectedNodes?.() ?? []).some((h) => !a.has(h?.id))) return;
    const c = o.lanes.flatMap((h) => [te.caption(h.id), te.column(h.id)]).map((h) => C.get(ue(h))).filter(Boolean), p = c.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), c, { padding: 0 }) : null, m = p ? ke(p.id) : null;
    m && (Wn = { pointerId: s.pointerId, laneId: m.key, x: s.clientX, y: s.clientY });
  }, nr = (s) => {
    const a = Wn;
    Wn = null, !(!a || s.pointerId !== a.pointerId || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 6) && (en = setTimeout(() => {
      if (en = null, A || W || w || !o.lanes.some((p) => p.id === a.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const c = C.get(ue(te.lane(a.laneId)));
      c && e.selectNodes?.([c]);
    }, 350));
  }, tr = () => {
    Wn = null;
  };
  e.element?.addEventListener?.("pointerdown", er, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", nr, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", tr, !0), fs(), H(o, { animate: !1 });
  function or(s, a, c) {
    const p = o.cards.find((E) => E.id === s);
    if (!p) return { kind: "outside" };
    if (i) {
      const E = Ke(a), j = i.refusalAt(o, s, W?.grab ?? { x: 0, y: 0 }, E, ie);
      if (j && !j.lands) return { kind: "refused", laneId: j.laneId, reason: j.reason, ...j.override && { override: j.override } };
      const { width: K, height: R } = je(o), G = E.y >= 0 && E.y <= R;
      if (j?.override && G && (E.x < -40 || E.x > K + 40)) return { kind: "refused", laneId: j.laneId, reason: j.reason, override: j.override };
      if (E.x < -40 || E.y < -40 || E.x > K + 40 || E.y > R + 40) return { kind: "outside" };
      let F = o;
      try {
        F = c?.(E) ?? o;
      } catch (se) {
        console.warn("WORKSHOP: the board kit's chooser threw", se);
      }
      return JSON.stringify(F) === JSON.stringify(o) ? j ? { kind: "refused", laneId: j.laneId, reason: j.reason, near: !0, ...j.override && { override: j.override } } : { kind: "home" } : { kind: "candidate", laneId: F.cards.find((se) => se.id === s)?.laneId ?? p.laneId, next: F, ...j && { said: j.reason } };
    }
    const m = o.lanes.map((E) => C.get(ue(te.column(E.id)))).filter(Boolean), h = e.hitTestNodes(a, m, { padding: 6 }), g = h ? ke(h.id).key : null;
    if (!g) return { kind: "outside" };
    if (g === p.laneId) return { kind: "home" };
    const y = ln(o, s, g);
    if (!y) return { kind: "refused", laneId: g, reason: ze(o, s, g) ?? "That move is not available." };
    if (!c) return { kind: "candidate", laneId: g, next: y };
    let k = null;
    try {
      k = c({ x: a.x - Y.x, y: a.y - Y.y });
    } catch (E) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", E), { kind: "candidate", laneId: g, next: y };
    }
    const $ = k?.cards.find((E) => E.id === s)?.laneId;
    return !k || !$ || $ === p.laneId ? { kind: "home" } : { kind: "candidate", laneId: $, next: k };
  }
  function Zi() {
    return i ? !1 : new Set(Be(o, { layout: ie }).places.map((s) => s.row)).size > 1;
  }
  function rr(s, a, c = !1) {
    const p = o.cards.find((R) => R.id === s), m = Hr(o, s), h = D?.cardId === s && D.laneId === null ? D.side : void 0;
    if (h !== void 0) {
      if (c || a === h) return;
      const R = h > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (qe(), R.id === p.laneId) {
        Ue(R.id, L ?? o), e.announce?.(`${V(p)} is back in ${R.label}.`);
        return;
      }
      if (m.includes(R)) {
        const F = ln(o, s, R.id);
        D = { cardId: s, laneId: R.id, next: F }, H(F), Ue(R.id, F), q(t.onPreview, F), e.announce?.(`${V(p)} to ${R.label}: ${Ye(F, R.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const G = ze(o, s, R.id) ?? "That move is not available.";
      ae(), Q = { laneId: R.id, reason: G, timer: setTimeout(() => ae(), 1500) }, H(L ?? o), Ue(R.id, L ?? o), e.announce?.(`${V(p)} can't move to ${R.label}. ${G}`), q(t.onRefuse, { cardId: s, laneId: R.id, reason: G });
      return;
    }
    const g = D?.cardId === s ? D.laneId : p.laneId;
    let y;
    if (c) {
      const { places: R } = Be(o, { layout: ie }), G = R.find((F) => F.laneId === g);
      y = R.filter((F) => F.column === G.column && (F.row - G.row) * a > 0).sort((F, se) => (F.row - se.row) * a).map((F) => o.lanes.find((se) => se.id === F.laneId));
    } else {
      const R = o.lanes.findIndex((G) => G.id === g);
      y = a > 0 ? o.lanes.slice(R + 1) : o.lanes.slice(0, R).reverse();
    }
    const k = y[0] && !m.includes(y[0]) ? y[0] : null, $ = k !== null && ce?.cardId === s && ce.laneId === k.id;
    if (ce = null, k && !$) {
      const R = ze(o, s, k.id) ?? "That move is not available.", G = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: k.id } } } : void 0;
      if (!!t.confirmOverride && !b && !L && !Re() && (i ? !("refused" in $e(o, [{ ...G.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : ot(o, s, k.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        ae(), qe(), Q = { laneId: k.id, reason: R, timer: setTimeout(() => ae(), 1500) }, H(L ?? o), Ue(k.id, L ?? o), e.announce?.(`${V(p)} can't move to ${k.label} by this board's rules. ${R} Move it anyway? Cancel, then press the arrow again to pass over it.`), ce = { cardId: s, laneId: k.id }, qn(s, k.id, R, G);
        return;
      }
    }
    const E = y.find((R) => m.includes(R)), j = k && E ? `${V(p)} can't go in ${k.label}: ${ze(o, s, k.id) ?? "that move is not available."} ` : "";
    if (ae(), !E) {
      const R = y[0];
      if (!R) {
        if (!c && wo()) {
          const F = Ot(o, s);
          if (F) {
            e.announce?.(F), q(t.onRefuse, { cardId: s, laneId: null, reason: F });
            return;
          }
          Vi(p, a);
          return;
        }
        e.announce?.(`${V(p)} has no lane to move to on that side.`);
        return;
      }
      const G = ze(o, s, R.id) ?? "That move is not available.";
      Q = { laneId: R.id, reason: G, timer: setTimeout(() => ae(), 1500) }, H(D?.next ?? L ?? o), Ue(R.id, D?.next ?? L ?? o), e.announce?.(`${V(p)} can't move to ${R.label}. ${G}`), q(t.onRefuse, { cardId: s, laneId: R.id, reason: G });
      return;
    }
    if (E.id === p.laneId) {
      qe(), Ue(E.id, L ?? o), e.announce?.(`${V(p)} is back in ${E.label}.`);
      return;
    }
    const K = ln(o, s, E.id);
    D = { cardId: s, laneId: E.id, next: K }, H(K), Ue(E.id, K), q(t.onPreview, K), e.announce?.(`${j}${V(p)} to ${E.label}: ${Ye(K, E.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function Ue(s, a = o) {
    const c = i ? hs(a, te.column(s)) : Be(a, { layout: ie, rows: mr() }).places.find((k) => k.laneId === s), p = e.canvas?.viewbox?.();
    if (!c || !p || !(p.width > 0) || !(p.height > 0)) return;
    const m = 16, h = (k, $, E, j) => $ + m * 2 >= j || k - m < E ? k - m - E : k + $ + m > E + j ? k + $ + m - (E + j) : 0, g = h(Y.x + c.x, c.width, p.x, p.width), y = h(Y.y + c.y, c.height, p.y, p.height);
    (g || y) && e.panBy?.({ x: g, y });
  }
  function hn() {
    if (!t.onSelect || dt) return;
    const s = A ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && C.get(s[0].id) === s[0] ? ke(s[0].id) : null;
    I && s.some((g) => !O.has(g.id)) && (I = null, Le && gn(Le));
    const [c, p] = I ? I.split(">") : [], m = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : c && p && !a ? { path: { from: c, to: p } } : null, h = m ? JSON.stringify(m) : null;
    h !== fn && (fn = h, q(t.onSelect, m));
  }
  function ir() {
    de && (de = null, H(o), q(t.onPreview, null));
  }
  function qe() {
    D && (D = null, q(t.onPreview, null), H(L ?? o));
  }
  function Vi(s, a) {
    const { width: c } = je(o), p = C.get(ue(te.card(s.id)))?.options, m = p?.width ?? 228, h = jn({
      x: a > 0 ? Y.x + c + 32 : Y.x - m - 32,
      y: p?.y ?? Y.y,
      width: m,
      height: p?.height ?? 76
    }, a), g = qr(o, s.id);
    D = { cardId: s.id, laneId: null, side: a, spot: h, next: o }, H(o), q(t.onPreview, g), e.announce?.(`${V(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function Re() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function Fn() {
    return !A && !b && !L && !W && !Re() && wo();
  }
  function qt() {
    ee && (ee = null, A || We());
  }
  function Dn(s) {
    const a = o.lanes.map((p) => C.get(ue(te.column(p.id)))).filter(Boolean), c = e.hitTestNodes(s, a, { padding: 6 });
    return c ? ke(c.id)?.key ?? null : null;
  }
  function Bn(s) {
    const a = s.options ?? {}, c = xi({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), p = String(a.text ?? ""), m = p.replace(/\s+/g, " ").trim(), h = {};
    p.trim() !== m && p.length <= 4e3 && (h.text = p.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (h.shape = a.shape);
    for (const y of ["width", "height"]) Number.isFinite(a[y]) && a[y] >= 10 && a[y] <= 4e3 && (h[y] = Math.round(a[y]));
    if (Eo(a.image)) {
      h.image = { src: a.image };
      for (const [y, k] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[k]) && a[k] >= 1 && a[k] <= 2e4 && (h.image[y] = a[k]);
    }
    a.link?.data && zr({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (h.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const g = Xi(s);
    return { id: s.id, label: m, ...c ? { look: c } : {}, ...Object.keys(h).length ? { asNote: h } : {}, ...g.length ? { lines: g } : {} };
  }
  function Xi(s) {
    const a = /* @__PURE__ */ new Map(), c = (p) => typeof p == "string" && !!C.get(p) && C.get(p) === e.nodes.one(p);
    for (const p of s.relationships?.getAssociations?.() ?? [])
      (p.targetPoint || !c(p.childId)) && a.set(p.id, Gn(p));
    for (const p of e.nodes?.allNodes ?? [])
      if (!(p === s || c(p.id)))
        for (const m of p.relationships?.getAssociations?.() ?? [])
          m.childId === s.id && !m.targetPoint && a.set(m.id, Gn(m));
    for (const p of go(o, s.id)) a.set(p.id, p);
    return [...a.values()];
  }
  function sr(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function Qi(s, a) {
    for (const { node: h } of s) {
      const g = zn(h);
      if (g) return g;
    }
    const c = o.lanes.find((h) => h.id === a), p = Xe(o, a);
    if (c.capacity !== void 0 && !c.station && p + s.length > c.capacity) {
      const h = c.capacity - p;
      return h > 0 ? `It has room for ${h} more ${h === 1 ? "card" : "cards"}.` : `It already holds ${p} of ${c.capacity} ${c.capacity === 1 ? "card" : "cards"}.`;
    }
    let m = o;
    for (const { offer: h } of s) {
      const g = rn(m, a, h);
      if (g) return g;
      m = Qn(m, a, h);
    }
    return null;
  }
  function zn(s) {
    if (s.options?.image && !Eo(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !zr({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : es(s) ? po : null;
  }
  function pn(s) {
    return !!s && C.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function es(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && pn(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !pn(a))) {
        for (const c of a.relationships?.getAssociations?.() ?? []) if (c.childId === s.id && !c.targetPoint) return !0;
      }
    return !1;
  }
  const Kt = (s) => s || "This note", V = (s) => s.label || "The empty card", ar = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : ga[a] ?? "shape";
  }, Jt = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, lr = (s) => {
    const a = s.flatMap((c) => {
      const p = ar(c.asNote?.shape);
      return p ? [{ card: c, word: p }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: c } = a[0];
      return c === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${Jt(c)}: drag it off the board to get its ${c} back.`;
    }
    return " " + a.map(({ card: c, word: p }) => p === "shape" ? `${V(c)} had its own shape` : `${V(c)} was ${Jt(p)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, ns = (s) => {
    const a = ar(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${Jt(a)} again.` : "";
  };
  function Hn() {
    return !A && !b && !L && !Re() && Fa(o);
  }
  function Gn(s) {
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
      const m = s[p];
      m != null && m !== "" && (a[p] = m);
    }
    for (const p of ["sourceAnchor", "targetAnchor"]) {
      const m = s[p];
      m && Number.isFinite(m.x) && Number.isFinite(m.y) && (a[p] = { x: m.x, y: m.y });
    }
    const c = s.targetPoint;
    return c && Number.isFinite(c.x) && Number.isFinite(c.y) && (a.targetPoint = { x: c.x, y: c.y }, delete a.targetAnchor), a;
  }
  function dr(s, a) {
    const c = { ...s };
    return c.showParentArrow = a.showChildArrow ?? !0, c.showChildArrow = a.showParentArrow ?? !1, delete c.sourceAnchor, delete c.targetAnchor, a.targetAnchor && (c.sourceAnchor = a.targetAnchor), a.sourceAnchor && (c.targetAnchor = a.sourceAnchor), c;
  }
  function cr(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (C.get(s.id) === s) {
      const a = ke(s.id);
      return a?.kind === "card" && o.cards.some((c) => c.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || pn(s) ? null : s.id;
  }
  function Yt(s, a) {
    if (s.cards.some((p) => p.id === a)) {
      const p = C.get(ue(te.card(a)));
      return p?.relationships && p.svgGroup ? p : null;
    }
    const c = e.nodes.one(a);
    return c && C.get(a) !== c && !pn(c) && c.svgGroup ? c : null;
  }
  function ur(s) {
    const a = [];
    for (const c of s) {
      const p = e.nodes.one(c.parentId);
      if (!p?.relationships || C.get(p.id) === p || p.relationships.hasAssociationId?.(c.id)) continue;
      if (c.targetPoint) {
        const g = p.relationships.addFloatingAssociation(c.targetPoint, Vn(c));
        a.push({ type: "addRelationship", data: { ...g } });
        continue;
      }
      const m = e.nodes.one(c.childId);
      if (!m || C.get(m.id) === m) continue;
      const h = p.relationships.addAssociation(m, Vn(c));
      a.push({ type: "addRelationship", data: { ...h } });
    }
    return a;
  }
  function ts(s) {
    const a = /* @__PURE__ */ new Set();
    for (const c of s.lines ?? []) {
      if (c.targetPoint) {
        const j = Yt(s, c.parentId);
        if (!j || C.get(j.id) !== j) continue;
        const K = { ...c, parentId: j.id }, R = JSON.stringify(K);
        a.add(c.id);
        const G = ye.get(c.id);
        if (G && G.key === R && G.holder === j && !G.other && j.relationships.hasAssociationId?.(c.id)) continue;
        G && e.nodes.one(G.holder.id) === G.holder && G.holder.relationships?.removeAssociation?.(c.id), j.relationships.addFloatingAssociation(c.targetPoint, Vn(K)), ye.set(c.id, { holder: j, other: null, swapped: !1, key: R });
        continue;
      }
      const p = Yt(s, c.parentId), m = Yt(s, c.childId);
      if (!p || !m || p === m) continue;
      const h = C.get(p.id) !== p, g = h ? m : p, y = h ? p : m, k = h ? dr({ ...c, parentId: g.id, childId: y.id }, c) : { ...c, parentId: g.id, childId: y.id }, $ = JSON.stringify(k);
      a.add(c.id);
      const E = ye.get(c.id);
      E && E.key === $ && E.holder === g && E.other === y && g.relationships.hasAssociationId?.(c.id) || (E && e.nodes.one(E.holder.id) === E.holder && E.holder.relationships?.removeAssociation?.(c.id), g.relationships.addAssociation(y, Vn(k)), ye.set(c.id, { holder: g, other: y, swapped: h, key: $ }));
    }
    for (const [c, p] of [...ye])
      a.has(c) || (e.nodes.one(p.holder.id) === p.holder && p.holder.relationships?.hasAssociationId?.(c) && p.holder.relationships.removeAssociation(c), ye.delete(c));
  }
  function ft(s) {
    const a = s.parentId ? e.nodes.one(s.parentId) : null, c = s.id ?? s.childId;
    !a?.relationships || !c || e.withPolicyAuthority(() => {
      (a.relationships.hasAssociationId?.(c) || !s.id) && a.relationships.removeAssociation(c);
    });
  }
  let Un = null;
  function os(s, a) {
    if (s === "addRelationship") {
      if (ye.get(a?.id)?.holder.id === a?.parentId) return;
      const c = !!a?.targetPoint, p = e.nodes.one(a?.parentId), m = c ? null : e.nodes.one(a?.childId), h = cr(p), g = c ? null : cr(m);
      if (pn(p)) return;
      const y = Un?.lineId === a?.id ? o.lines?.find((K) => K.id === a?.id) : void 0;
      y && (Un = null);
      const k = (K) => {
        ft(a), y && H(L ?? o), e.announce?.(K), q(t.onRefuse, { reason: K, laneId: null });
      };
      if (!Hn()) {
        ft(a), y && H(L ?? o);
        return;
      }
      if (pn(m)) return k(po);
      if (!h || !g && !c) return k(y ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const $ = c ? String(a.childId) : g;
      if (y) {
        const K = o.cards.some((se) => se.id === h), R = !c && o.cards.some((se) => se.id === g);
        if (!K && !R) return nn({ remove: y.id });
        const G = { ...Gn(a), id: y.id, parentId: h, childId: $ }, F = et(o, G);
        if (F) return k(F);
        ft(a), nn({ set: G });
        return;
      }
      const E = _i(o, h, $, Gn(a)), j = et(o, E);
      if (j) return k(j);
      ft(a), nn({ set: E });
      return;
    }
    if (s === "removeRelationship") {
      const c = [...ye].find(([m, h]) => (m === a?.id || !a?.id && h.other?.id === a?.childId) && h.holder.id === a?.parentId)?.[0];
      if (!c) return;
      const p = ye.get(c);
      if (ye.delete(c), e.nodes.one(p.holder.id) !== p.holder || p.other && e.nodes.one(p.other.id) !== p.other || !Hn())
        return Hn() || A ? void 0 : H(L ?? o);
      Un = { lineId: c }, queueMicrotask(() => {
        A || Un?.lineId !== c || (Un = null, nn({ remove: c }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const c of Array.isArray(a) ? a : [a]) {
        const p = [...ye].find(([E, j]) => E === c?.associationId && j.holder.id === c?.id);
        if (!p) continue;
        const [m, h] = p, g = o.lines?.find((E) => E.id === m), y = h.holder.relationships?.getAssociations?.().find((E) => E.id === m);
        if (!g || !y) continue;
        if (!Hn()) {
          H(L ?? o);
          continue;
        }
        const k = Gn(y), $ = h.swapped ? dr({ ...k, id: g.id, parentId: g.parentId, childId: g.childId }, k) : { ...k, id: g.id, parentId: g.parentId, childId: g.childId };
        JSON.stringify(rs($)) !== JSON.stringify(g) && (ye.set(m, { ...h, key: "" }), nn({ set: $ }));
      }
  }
  function rs(s) {
    return Lt({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function nn(s) {
    const a = o.lines?.find((y) => y.id === ("set" in s ? s.set.id : s.remove)), c = "set" in s ? Lt(o, s.set) : Kr(o, s.remove);
    if (!c || c === o) return;
    e.beginHostStep?.(), o = c, e.endHostStep?.(), H(L ?? o);
    const p = "set" in s ? s.set : a, m = [p.parentId, p.childId].map((y) => o.cards.find((k) => k.id === y)?.label ?? e.nodes.one(y)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), h = (y) => m[y] || (y === 1 && p.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${h(0)} to ${h(1)} changed.` : p.targetPoint ? `${h(0)} has a line to a point on the canvas.` : `${h(0)} is joined to ${h(1)}.` : `The line from ${h(0)} to ${h(1)} was taken away.`);
    const g = q(t.onChange, o, { line: s });
    mo(g, () => {
      if (A || o !== c) return;
      const y = a ? Lt(o, a) : "set" in s ? Kr(o, s.set.id) : null;
      y && (o = y, H(L ?? o));
    });
  }
  function is(s) {
    const a = new Map(s.map((p) => [p.id, p])), c = new Map((o.lines ?? []).map((p) => [p.id, p]));
    for (const p of c.keys()) a.has(p) || nn({ remove: p });
    for (const [p, m] of a)
      JSON.stringify(c.get(p)) !== JSON.stringify(m) && et(o, m) === null && nn({ set: m });
  }
  function Zt(s, a) {
    let c = o;
    const p = /* @__PURE__ */ new Map(), m = s.map(({ node: k, offer: $, from: E }) => {
      let j = $.lines;
      for (const [G, F] of p) j = kn(j, G, F);
      c = Qn(c, a, { ...$, ...j ? { lines: j } : {} });
      const K = c.cards[c.cards.length - 1];
      K.id !== k.id && p.set(k.id, K.id);
      const R = { ...k.options ?? {}, ...E ? { x: E.x, y: E.y } : {} };
      return { node: k, card: K, kept: R, lines: kn(j ?? [], k.id, K.id), under: $.under, day: $.day };
    });
    e.beginHostStep?.(), o = c;
    let h = o;
    for (const { node: k, card: $ } of m)
      $.id !== k.id && _e.set(k.id, $.id), Pn.set(ue(te.card($.id)), { x: k.options?.x ?? 0, y: k.options?.y ?? 0 }), mn(() => e.removeNode(k.id));
    e.endHostStep?.(), H(o), as(ue(te.card(m[0].card.id)));
    const g = m.length === 1 && Ur(o, m[0].card) === "" && m[0].card.label ? m[0].card : null;
    g && ls(ue(te.card(g.id)), g.label);
    const y = o.lanes.find((k) => k.id === a);
    e.announce?.(m.length === 1 ? `${V(m[0].card)} is now a card in ${y.label}. ${Ye(o, a)}.${lr([m[0].card])}` : `${sr(m.map(({ card: k }) => V(k)))} are now cards in ${y.label}. ${Ye(o, a)}.${lr(m.map(({ card: k }) => k))}`);
    for (const { node: k, card: $, kept: E, lines: j, under: K, day: R } of m) {
      const G = { cardId: $.id, laneId: a, noteToCard: {
        noteId: k.id,
        label: Ro(o, $),
        ...K && { under: K },
        ...R !== void 0 && { day: R },
        ...$.look ? { look: $.look } : {},
        ...$.asNote ? { asNote: $.asNote } : {},
        ...j.length ? { lines: j } : {}
      } }, F = () => {
        o !== h || !o.cards.some((Ie) => Ie.id === $.id) || (o = X({ ...o, cards: o.cards.filter((Ie) => Ie.id !== $.id), lines: kn(o.lines, $.id, k.id) }), h = o, H(o));
      }, se = q(t.onChange, o, G);
      e.holdTrade?.(k.id, se), hr(se, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: k.id, isComment: !1 } }]);
      }, () => {
        if (!A) {
          if (F(), !e.nodes.one(E.id)) {
            e.beginHostStep?.();
            const Ie = mn(() => e.addNode({ ...E }));
            Ie && (Ie.announcedByCreator = !0), e.endHostStep?.();
            const Jn = kn(j, $.id, k.id).filter((fe) => !o.cards.some((Yn) => Yn.id === fe.parentId || Yn.id === fe.childId));
            Ie?.ready?.then?.(() => {
              A || mn(() => ur(Jn));
            });
          }
          e.announce?.(`${V($)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        A || (F(), e.keepTrade?.(k.id), e.announce?.(`Someone else put ${V($)} on the board first.`));
      });
    }
  }
  function fr(s, a) {
    const c = o.cards.find((E) => E.id === s), p = M.get(ue(te.card(s))) ?? {}, m = ki(c), h = e.nodes.one(m) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : m, g = (_n.cornerRadius ?? 0) > 0, y = c.asNote, k = Ur(o, c), $ = {
      id: h,
      x: Math.round(a.x),
      y: Math.round(a.y),
      width: y?.width ?? p.width ?? 228,
      height: y?.height ?? p.height ?? 76,
      text: k,
      shape: y?.shape ?? (g ? "roundedrectangle" : "rectangle"),
      backgroundColor: c.look?.backgroundColor ?? p.backgroundColor,
      fontColor: c.look?.textColor ?? p.foregroundColor,
      fontSize: c.look?.fontSize ?? p.fontSize,
      borderColor: c.look?.borderColor ?? p.borderColor,
      borderWidth: c.look?.borderWidth ?? p.borderWidth,
      ...c.look?.fontFamily ?? p.fontFamily ? { fontFamily: c.look?.fontFamily ?? p.fontFamily } : {}
    };
    y?.image && Object.assign($, {
      image: y.image.src,
      ...y.image.width ? { imageOrigWidth: y.image.width } : {},
      ...y.image.height ? { imageOrigHeight: y.image.height } : {}
    }), y?.link && ($.link = { ...y.link });
    for (const E of Object.keys($)) $[E] === void 0 && delete $[E];
    return { id: h, note: $ };
  }
  function ht(s, a, c = "", p = !1) {
    const m = o.cards.find((fe) => fe.id === s), h = o.lanes.find((fe) => fe.id === m.laneId), g = o.cards.findIndex((fe) => fe.id === s), y = o.cards.slice(g + 1).find((fe) => fe.laneId === m.laneId)?.id, { id: k, note: $ } = fr(s, a), E = m.asNote, j = go(o, s), { leave: K } = Ha(o, s, k), R = qr(o, s, k);
    e.beginHostStep?.(), o = R;
    const G = o;
    k !== s ? _e.set(k, s) : _e.delete(k);
    const F = mn(() => e.addNode($));
    F && (F.announcedByCreator = !0), e.endHostStep?.(), H(o);
    const se = Promise.resolve(F?.ready).then(() => A || !F || e.nodes.one(k) !== F ? [] : mn(() => ur(K))).catch(() => []);
    F?.ready?.then?.(() => {
      if (A || e.nodes.one(k) !== F) return;
      const fe = () => e.selectNodes?.([F]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(fe) : fe();
    }), p || e.announce?.(`${V(m)} is now a note on the canvas.${c} ${h.label}: ${Ye(o, h.id)}.${ns(E?.shape)}`);
    const Ie = () => {
      e.nodes.one(k) === F && (e.beginHostStep?.(), mn(() => e.removeNode(k)), e.endHostStep?.());
    }, Jn = q(t.onChange, o, { cardId: s, cardToNote: { noteId: k } });
    return e.holdTrade?.(k, Jn), hr(Jn, () => {
      se.then((fe) => {
        F && e.nodes.one(k) === F && e.sendHeld?.([{ type: "onNodeAdded", data: { id: k, nodeOptions: uo(F.options) } }, ...fe]);
      });
    }, () => {
      if (!A) {
        if (Ie(), o === G && !o.cards.some((fe) => fe.id === s)) {
          const fe = {
            id: s,
            label: m.label,
            ...m.look ? { look: m.look } : {},
            ...m.asNote ? { asNote: m.asNote } : {},
            ...j.length ? { lines: j } : {}
          }, Yn = Qn(o, m.laneId, fe, y);
          Yn && (o = Yn, H(o));
        }
        e.announce?.(`${V(m)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      A || (Ie(), e.keepTrade?.(k), e.announce?.(`Someone else took ${V(m)} off the lanes first.`));
    }), { added: F, answer: Jn };
  }
  function ss(s, a, c) {
    const p = c.map((k) => k.id), m = p.indexOf(a), h = s.cards.find((k) => k.id === a);
    if (m < 0 || !h) return s;
    const g = s.cards.filter((k) => k !== h), y = g.findIndex((k) => p.indexOf(k.id) > m);
    return g.splice(y < 0 ? g.length : y, 0, h), X({ ...s, cards: g });
  }
  function as(s) {
    Oe = Oe.then(() => {
      const a = C.get(s);
      if (A || !a) return;
      const c = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(c) : c();
    });
  }
  function ls(s, a) {
    Oe = Oe.then(() => {
      const c = C.get(s);
      A || b || !c?.editor?.startInline || c.editor.startInline({ text: a, caret: "all" });
    });
  }
  function mn(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function hr(s, a, c, p) {
    if (!s || typeof s.then != "function") return a();
    const m = s.then((h) => {
      h === !0 ? a() : h === !1 ? c() : h === "taken" && p();
    }, () => c());
    e.holdUntil?.(m);
  }
  function qn(s, a, c, p) {
    if (!t.confirmOverride || b || L || Re()) return;
    const m = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, h = (R, G) => {
      if (!p) {
        const se = ot(R, s, a, G);
        return se && { next: se };
      }
      const F = $e(R, [{ ...p.edit, override: !0 }], { actor: { by: G.by, via: "chat" }, now: G.at });
      return "refused" in F ? null : { next: F.workshop, said: F.report.edits.map((se) => se.said).join(" ") };
    }, g = h(o, m);
    if (!g) return;
    const y = o.cards.find((R) => R.id === s), k = o.lanes.find((R) => R.id === a);
    if (!y) return;
    const $ = g.next.cards.find((R) => R.id === s)?.override?.sentence ?? c, E = p?.to ?? (p && i?.overrideWords?.(o, p.edit));
    let j;
    const K = { cardId: s, laneId: a, card: y.label, lane: k?.label ?? "", reason: $, ...E && { to: E } };
    try {
      j = t.confirmOverride(K);
    } catch (R) {
      console.error("WORKSHOP: confirmOverride threw", R);
      return;
    }
    Promise.resolve(j).then((R) => {
      if (R !== !0 || A || b || L || Re()) return;
      const G = o.cards.find((Ie) => Ie.id === s), F = G && h(o, { by: q(t.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!G || !F) {
        e.announce?.(`${G ? V(G) : "That card"} can't be moved ${E ?? "to " + (k?.label ?? "there")} now.`);
        return;
      }
      o = F.next, H(o), e.announce?.(F.said ?? `${V(G)} moved to ${k?.label ?? ""} anyway. ${$}`);
      const se = o.cards.find((Ie) => Ie.id === s)?.laneId ?? a;
      q(t.onChange, o, { cardId: s, laneId: se, override: !0, reason: $, ...p && { edits: [{ ...p.edit, override: !0 }] } });
    }, () => {
    });
  }
  function ds(s, a, c) {
    ae(!1), Q = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => ae(), 1500) }, H(o, { skip: a.cardId });
    const p = o.lanes.find((m) => m.id === a.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${c ?? "to " + (p?.label ?? "that lane")}. ${a.reason}`), q(t.onRefuse, a);
  }
  function ae(s = !0) {
    Q && (clearTimeout(Q.timer), Q = null, s && !A && We());
  }
  function We() {
    H(W && W.outcome.kind === "candidate" ? W.outcome.next : D?.next ?? L ?? o, { skip: W?.cardId });
  }
  function pr(s) {
    const a = br(s, mr()), c = new Map(a.map((h) => [h.options.id, h.options])), p = (h, g, y, k = !1) => {
      const $ = c.get(te.column(h));
      $ && ($.borderColor = g, $.borderWidth = y, delete $.borderStyle);
      const E = k && c.get(te.lane(h));
      E && (E.borderColor = g, E.borderWidth = y);
    }, m = W?.cardId ?? D?.cardId;
    if (be = /* @__PURE__ */ new Map(), m) {
      const h = o.cards.find((k) => k.id === m)?.laneId, g = Hr(o, m);
      if (!i || i.laneCues)
        for (const k of g) k.id !== h && (p(k.id, Fr, 2), be.set(k.id, "open"));
      if (i?.laneCues) {
        for (const k of o.lanes) if (!g.includes(k)) {
          const $ = c.get(te.column(k.id));
          $ && ($.backgroundColor = "#e9e8e2"), be.set(k.id, "closed");
        }
      }
      const y = W ? W.outcome : D?.laneId ? { kind: "candidate", laneId: D.laneId } : null;
      y?.kind === "candidate" && (p(y.laneId, jr, 3, !0), be.set(y.laneId, "over")), y?.kind === "refused" && (p(y.laneId, ho, 3), be.set(y.laneId, "refused"));
    }
    if (ee && !m) {
      for (const h of ee.open) h !== ee.laneId && (p(h, Fr, 2), be.set(h, "open"));
      ee.laneId && !ee.refusal && (p(ee.laneId, jr, 3, !0), be.set(ee.laneId, "over")), ee.laneId && ee.refusal && (p(ee.laneId, ho, 3), be.set(ee.laneId, "refused"));
    }
    if (D?.laneId === null && D.spot) {
      const h = c.get(te.card(D.cardId));
      h && (h.xPos = D.spot.x, h.yPos = D.spot.y);
    }
    if (Q) {
      be.set(Q.laneId, "refused"), p(Q.laneId, ho, 3, !0);
      const h = c.get(te.caption(Q.laneId));
      if (h && (h.text = Q.reason, h.foregroundColor = "#b42318", !i)) {
        const g = c.get(te.column(Q.laneId));
        g && (h.xPos = g.xPos + 6, h.width = g.width - 12, h.height = 30, h.vectorPath = sn(h.width, 30, 0), h.backgroundColor = "transparent");
      }
    }
    if (ve = /* @__PURE__ */ new Set(), L && s === L) {
      const h = (y, k) => JSON.stringify(y) === JSON.stringify(k), g = (y) => {
        const k = c.get(y);
        k && (k.borderStyle = "dashed", k.borderColor = wa, k.borderWidth = 2, ve.add(ue(y)));
      };
      for (const y of s.cards) h(y, o.cards.find((k) => k.id === y.id)) || g(te.card(y.id));
      for (const y of s.lanes) h(y, o.lanes.find((k) => k.id === y.id)) || g(te.lane(y.id));
    }
    for (const h of a) {
      h.options.id = ue(h.options.id);
      for (const g of h.relationships.associations)
        g.parentId = ue(g.parentId), g.childId = ue(g.childId);
    }
    return a;
  }
  function mr() {
    return W || D ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function H(s, a = {}) {
    if (A) return;
    me = a.layout ?? ie, Ge = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const c = pr(s), p = [];
    for (const { options: h } of c) {
      const g = h.id;
      if (C.has(g)) continue;
      const y = Pn.get(g);
      Pn.delete(g);
      const k = y && a.animate !== !1 && !bt() ? { ...h, xPos: y.x, yPos: y.y } : h, $ = e.nodes.add(Vs(k));
      C.set(g, $), M.set(g, { ...k }), $.ready && p.push($.ready.then(() => {
        if (C.get(g) !== $) return;
        $.applyGovernance?.(), Xo(g) && $.toBack?.(!1), ke(g)?.kind === "handle" && $.svgGroup?.front?.();
        const E = vr(Ge?.model ?? s, g);
        E && $.svgGroup?.node?.setAttribute("aria-label", E);
      }).catch(() => {
      }));
    }
    const m = Ge;
    Oe = Promise.all([Oe, ...p]).then(() => {
      A || Ge !== m || cs(pr(m.model), m);
    }).catch((h) => console.warn("WORKSHOP: could not draw the workshop", h));
  }
  function cs(s, a) {
    const c = new Set(s.map((m) => m.options.id)), p = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [h, g] of [...C]) {
        if (c.has(h)) continue;
        for (const [k, $] of [...T])
          $.parentId !== h && $.childId !== h || ($.parent.relationships?.removeAssociation(k), T.delete(k));
        e.deselectNode?.(g), g.editor?.cancelInline?.(), C.delete(h), M.delete(h);
        const y = U.get(h);
        y && (U.delete(h), _.delete(y)), e.nodes.remove(h);
      }
      for (const { options: h } of s) {
        const g = h.id, y = C.get(g);
        if (!y?.svgGroup) continue;
        const k = M.get(g) ?? {}, $ = y.editor?.isInlineEditing?.();
        (h.fontSize !== k.fontSize || h.foregroundColor !== k.foregroundColor || h.fontWeight !== k.fontWeight) && (y.options.fontSize = h.fontSize, y.options.fontColor = h.foregroundColor, y.options.fontWeight = h.fontWeight, y.applyTextStyle?.()), (h.width !== k.width || h.height !== k.height) && (h.vectorPath ? (y.options.width = h.width, y.options.height = h.height, y.setShape?.(y.options.shape, h.vectorPath), Xo(g) && y.toBack?.(!1)) : y.setSize?.(h.width, h.height)), h.text !== k.text && !$ && y.setText?.(h.text), h.backgroundColor !== k.backgroundColor && y.setColors?.(h.backgroundColor), (h.borderColor !== k.borderColor || h.borderWidth !== k.borderWidth || h.borderStyle !== k.borderStyle) && (y.options.borderColor = h.borderColor, y.options.borderWidth = h.borderWidth, y.options.borderStyle = h.borderStyle, y.applyBorder?.());
        const E = h.xPos !== k.xPos || h.yPos !== k.yPos || Math.abs((y.options.x ?? 0) - h.xPos) > 0.5 || Math.abs((y.options.y ?? 0) - h.yPos) > 0.5;
        if (g !== (a.skip && ue(te.card(a.skip))) && g !== (a.grip && ue(a.grip)) && E) {
          const R = a.animate && !bt() ? 180 : 0, G = p.includes(y) ? () => {
            !A && C.get(g) === y && (e.getSelectedNodes?.() ?? []).includes(y) && e.updateSelectionResizeRotate?.();
          } : void 0;
          G && R && p.length === 1 && y.resizeRotate?.disable?.(), y.position(h.xPos, h.yPos, G, void 0, R);
        }
        const j = vr(a.model, g);
        j && y.svgGroup.node.getAttribute("aria-label") !== j && y.svgGroup.node.setAttribute("aria-label", j), ve.has(g) ? y.svgGroup.node.setAttribute("data-workshop-proposed", "") : y.svgGroup.node.removeAttribute("data-workshop-proposed"), y.svgGroup.node.toggleAttribute?.("data-workshop-focused", xe), y.svgGroup.node.toggleAttribute?.("data-workshop-draft", P);
        const K = ke(g);
        if (K?.kind === "column") {
          const R = be.get(K.key);
          R ? y.svgGroup.node.setAttribute("data-workshop-drop", R) : y.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        K?.kind === "handle" && y.svgGroup.front?.(), M.set(g, { ...h });
      }
      const m = /* @__PURE__ */ new Map();
      for (const h of s) for (const g of h.relationships.associations) m.set(g.id, g);
      for (const [h, g] of [...T])
        m.has(h) && C.get(g.parentId) === g.parent && C.get(g.childId) === g.child || (g.parent.relationships?.removeAssociation(h), T.delete(h));
      for (const [h, g] of m) {
        if (T.has(h)) continue;
        const y = C.get(g.parentId), k = C.get(g.childId);
        !y?.relationships || !k?.svgGroup || (y.relationships.addAssociation(k, Vn(g)), T.set(h, { parentId: g.parentId, childId: g.childId, parent: y, child: k }));
      }
      ts(a.model);
    }), gn(a.model), Vt = a.model, Qt(), e.notifyNodeChanged?.();
  }
  let Vt = null;
  function Kn() {
    return !!me.narrow || me.lanesPerRow === 1;
  }
  function Xt() {
    let s;
    try {
      s = Qa(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: me, focused: xe, draft: P, scale: S, tagScale: v, narrow: Kn(), room: s };
  }
  function wr() {
    if (J) return [1, 1];
    const s = oo(), a = Ao(s);
    return [a, Math.round(Ct(s, Kn() && !P, a) * 20) / 20];
  }
  function Qt() {
    if (!f || A) return;
    [S, v] = wr();
    const s = Vt ?? o, a = i ? i.places(s, me) : Be(s, { layout: me }), c = i || s.lanes[0]?.station ? void 0 : a.places;
    let p = null;
    for (const g of C.values()) {
      const y = g.svgGroup?.node;
      y?.parentNode && (!p || y.compareDocumentPosition(p) & 4) && (p = y);
    }
    f.draw({
      board: s,
      scope: r,
      origin: Y,
      size: { width: a.width, height: a.height },
      ...Xt(),
      places: c,
      under: p,
      ...t.onFocusDone && { onDone: () => q(t.onFocusDone) }
    });
    const m = i ? Ks(a.parts, a.width, a.height).places : void 0;
    Ht = { places: c?.map((g) => ({ ...g, ...Hi(s, g, _n) })) ?? m, width: a.width, height: a.height }, wn();
  }
  function us() {
    return (A ? [] : e.getSelectedNodes?.() ?? []).some((a) => C.get(a.id) === a);
  }
  function wn() {
    const s = yi, a = Vt ?? o;
    if (!!!(s && Ht && !A && !b && !P && !J && !L && at !== "off" && (at === "always" || xe || us()))) {
      Qe?.remove(), Qe = null;
      return;
    }
    let p;
    try {
      p = s.controls(a, Ht, { scale: Math.min(2, S), finger: Kn() });
    } catch {
      p = [];
    }
    Qe ? Qe.update(p, Y) : Qe = s.draw(e, r ?? "main", p, {
      origin: Y,
      announce: (m) => e.announce?.(m),
      onRuleEdit: (m, h) => {
        if (A || b || !t.onRuleEdit) return !1;
        const g = q(t.onRuleEdit, m, h);
        return g instanceof Promise ? g.then(Boolean, () => !1) : !!g;
      }
    });
  }
  function fs() {
    const s = e.canvas?.node, a = wr;
    if ([S, v] = a(), J || !f || !s || typeof MutationObserver > "u") return;
    let c = null;
    const p = new MutationObserver(() => {
      c && clearTimeout(c), c = setTimeout(() => {
        c = null;
        const [m, h] = a();
        A || m === S && h === v || (S = m, v = h, Qt());
      }, 120);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), x = () => {
      p.disconnect(), c && clearTimeout(c);
    };
  }
  let Le = null;
  function gr(s) {
    const a = ke(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, Ce(s)) ?? null : null;
  }
  function yr() {
    if (w) return i?.cardOfPart?.(o, w.name) ?? null;
    if (W) return W.cardId;
    if (ut) return ut;
    const s = A ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && C.get(s[0].id) === s[0] ? gr(s[0].id) : null;
  }
  let eo = null;
  function kr() {
    A || !u || !Le || yr() !== eo && gn(Le);
  }
  function gn(s) {
    if (u) {
      Le = s, eo = yr();
      const a = o.lanes.map((m) => C.get(ue(te.column(m.id)))?.svgGroup?.node).reduce((m, h) => h && (!m || m.compareDocumentPosition(h) & 4) ? h : m, null), c = e.canvas?.viewbox?.(), p = c && [c.x, c.y, c.width, c.height].every(Number.isFinite) ? { x: c.x - Y.x, y: c.y - Y.y, width: c.width, height: c.height } : null;
      u.draw(o, s === o ? null : s, {
        origin: Y,
        layout: me,
        above: a,
        view: p,
        announce: (m) => e.announce?.(m),
        focus: eo,
        boardFocused: xe,
        picked: I,
        onPick: ws,
        gripSize: Rn,
        clamp: w?.last?.clampedReason ? { name: w.name, text: w.last.clampedReason } : W?.outcome.kind === "candidate" && W.outcome.said ? { name: "card-" + W.cardId, text: W.outcome.said } : !w && oe ? { name: oe.name, text: oe.reason } : null,
        refused: !!w?.last?.refusal || !w && !!oe,
        onUnlink: (m, h) => {
          if (b || L || W || w || Re()) return;
          const g = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: h }, to: { id: m } } : { kind: "unlink_tasks", card: { id: m }, waitsOn: { id: h } }, y = $e(o, [g]);
          "refused" in y ? e.announce?.(y.refused.reason) : mt(y.workshop, o.lanes[0]?.station ? { laneId: h } : { cardId: m });
        }
      });
    }
  }
  function Ke(s) {
    return { x: s.x - Y.x, y: s.y - Y.y };
  }
  function no(s, a) {
    const c = i?.noteDay?.(o, Ke(a), me);
    return typeof c == "number" && Number.isFinite(c) && (s.day = c), s;
  }
  function to(s, a) {
    const c = i?.noteCell?.(o, Ke(a), me);
    return c ? s.cell = c : delete s.cell, s;
  }
  function je(s) {
    return i ? i.places(s, me) : { ...Be(s, { layout: ie }), parts: [] };
  }
  function hs(s, a) {
    const c = i.places(s, me).parts.find((p) => p.name === a);
    return c ? { x: c.x, y: c.y, width: c.width, height: c.height } : void 0;
  }
  function oo() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function ps() {
    lt?.(), lt = null, Rn = fo(oo());
    const s = e.canvas?.node;
    if (!pt() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const c = () => {
      if (a = null, A || !pt()) return;
      if (w || W) {
        a = setTimeout(c, 250);
        return;
      }
      const m = fo(oo());
      Math.abs(m - Rn) < 2 || (Rn = m, H(L ?? o));
    }, p = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(c, 200);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), lt = () => {
      p.disconnect(), a && clearTimeout(a);
    };
  }
  function pt() {
    return !i && !!o.lanes[0]?.station && xe && !b && !L && !Re();
  }
  function ms(s) {
    const a = pi(s);
    if (!a || !pt()) return null;
    const c = o;
    return (p) => {
      const m = ua(c, p), h = ha(c, a, a.kind === "link" && m === a.from ? null : m);
      return h.next ? { next: h.next } : { next: c, clampedReason: h.refusal, refusal: h.refusal };
    };
  }
  function ws(s) {
    if (A || xe) return;
    const a = e.getSelectedNodes?.() ?? [];
    O = new Set(a.map((h) => h.id)), I = s, a.length && e.clearSelection?.(), Le && gn(Le), hn();
    const [c, p] = s.split(">"), m = (h) => o.lanes.find((g) => g.id === h)?.label ?? h;
    e.announce?.(`Path from ${m(c)} to ${m(p)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function br(s, a) {
    if (!i) {
      const c = Xa(s, { native: !0, origin: Y, rows: a, layout: ie, style: _n }).nodes;
      return pt() ? [...c, ...gi(o, Y, Rn)] : c;
    }
    return i.notes(s, me, Y, _n);
  }
  function mt(s, a, c) {
    const p = i ? i.editsBetween(o, s) : pa(o, s);
    if (!p.length) return !1;
    const m = $e(o, p);
    return "refused" in m ? (e.announce?.(m.refused.reason), q(t.onRefuse, { ...a, laneId: m.refused.laneId, reason: m.refused.reason }), !1) : (o = m.workshop, H(o, { skip: c }), e.announce?.(m.report.edits.map((h) => h.said).join(" ")), q(t.onChange, o, { ...a, edits: p }), !0);
  }
  function vr(s, a) {
    const c = ke(a);
    if (c?.kind === "lane" || c?.kind === "caption") {
      if (c.kind === "caption" && s.lanes.some((m) => m.station)) return null;
      const p = s.lanes.find((m) => m.id === c.key);
      return p ? `${p.label}, ${Ye(s, p.id)}` : null;
    }
    if (c?.kind === "card") {
      const p = s.cards.find((h) => h.id === c.key), m = p && s.lanes.find((h) => h.id === p.laneId);
      return p && m ? `${p.label || "Empty card"}, in ${m.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return c?.kind === "handle" ? i ? i.label?.(s, Ce(a)) ?? null : fa(s, Ce(a)) : null;
  }
  function ro(s, a) {
    const c = br(s).find((p) => p.options.id === a)?.options;
    return c ? { x: c.xPos, y: c.yPos } : null;
  }
  function tn() {
    (W || w) && e.cancelGovernedDrag?.("host"), W = null, w = null, D && (D = null, q(t.onPreview, null)), ae(!1);
  }
  return {
    toCanvas(s) {
      if (A || b || Re()) return "This workshop is view-only here.";
      if (!o.cards.some((h) => h.id === s)) return "That card is no longer on the board.";
      const a = Ot(o, s);
      if (a) return a;
      D && qe(), L && (tn(), L = null, H(o), e.refreshGovernance?.());
      const { width: c } = je(o), p = C.get(ue(te.card(s)))?.options, m = o.cards.find((h) => h.id === s);
      return ht(s, jn({
        x: Y.x + c + 32,
        y: p?.y ?? Y.y,
        width: m?.asNote?.width ?? p?.width ?? 228,
        height: m?.asNote?.height ?? p?.height ?? 76
      })), null;
    },
    get value() {
      return o;
    },
    get origin() {
      return { ...Y };
    },
    get layout() {
      return { ...ie };
    },
    get bounds() {
      const { width: s, height: a } = je(o);
      return { x: Y.x, y: Y.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = je(o);
      if (!f) return { x: Y.x, y: Y.y, width: s, height: a };
      const c = So(o, { width: s, height: a }, { ...Xt(), scale: 1, tagScale: Ct(1, Kn() && !P) });
      return { x: Y.x + c.x, y: Y.y + c.y, width: c.width, height: c.height };
    },
    frameAt(s) {
      const { width: a, height: c } = je(o);
      if (!f) return { x: Y.x, y: Y.y, width: a, height: c };
      const p = J ? 1 : Ao(s), m = So(o, { width: a, height: c }, { ...Xt(), scale: p, tagScale: J ? 1 : Math.round(Ct(s, Kn() && !P, p) * 20) / 20 });
      return { x: Y.x + m.x, y: Y.y + m.y, width: m.width, height: m.height };
    },
    get focused() {
      return xe;
    },
    setFocused(s) {
      if (A) return;
      const a = xe;
      xe = !!s;
      for (const c of C.values()) c.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", xe);
      a !== xe && (I && (I = null, queueMicrotask(hn)), !i && o.lanes[0]?.station ? (tn(), ps(), H(L ?? o)) : Le && gn(Le), Qt());
    },
    setControls(s) {
      A || (at = s === "always" || s === "selected" ? s : "off", wn());
    },
    setLayout(s) {
      if (A) throw new Error("This workshop has been detached.");
      const a = Br(s);
      i ? i.places(o, a) : Be(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(ie) && (tn(), ie = a, H(L ?? o));
    },
    whenDrawn: () => Oe,
    update(s) {
      if (A) throw new Error("This workshop has been detached.");
      const a = X(s);
      tn(), o = a;
      const c = b;
      b = l || d(o), H(L ?? o), b !== c && e.refreshGovernance?.();
    },
    preview(s) {
      if (A) throw new Error("This workshop has been detached.");
      const a = s ? X(s) : null;
      tn(), L = a, wn(), H(L ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const c = o.lanes.find((p) => p.id === s);
      A || !c || (ae(!1), Q = { laneId: s, reason: a, timer: setTimeout(() => ae(), 1500) }, We(), e.announce?.(`${c.label}: ${a}`));
    },
    setReadOnly(s) {
      l = !!s;
      const a = l || d(o);
      A || b === a || (tn(), b = a, wn(), H(L ?? o), e.refreshGovernance?.());
    },
    destroy() {
      A || (tn(), A = !0, Xn.get(e)?.delete(Ut), lt?.(), x?.(), f?.destroy(), Lo.delete(Vo), Qe?.remove(), Qe = null, oe && clearTimeout(oe.timer), e.element?.removeEventListener?.("pointerdown", er, !0), en && clearTimeout(en), e.element?.ownerDocument?.removeEventListener?.("pointerup", nr, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", tr, !0), Yi?.(), u && e.element?.removeEventListener?.("pointerover", Qo), e.withPolicyAuthority(() => {
        for (const [s, a] of ye) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
        for (const [s, a] of T) a.parent.relationships?.removeAssociation(s);
        for (const [s, a] of C)
          e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
      }), T.clear(), ye.clear(), C.clear(), M.clear(), _.clear(), U.clear(), Ji(), u?.destroy(), dt = !1, hn(), e.notifyNodeChanged?.());
    }
  };
}
function q(e, ...n) {
  try {
    return e?.(...n);
  } catch (t) {
    console.error("WORKSHOP: a host callback threw", t);
    return;
  }
}
function mo(e, n, t) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && n?.();
  }, () => {
  });
}
function Dr(e) {
  const n = "card" in e ? e.card : null;
  return n && typeof n == "object" && typeof n.id == "string" ? n.id : null;
}
function ba(e, n) {
  return e.kind === "candidate" && n.kind === "candidate" ? e.said === n.said && (e.next === n.next || JSON.stringify(e.next) === JSON.stringify(n.next)) : e.kind === n.kind && e.laneId === n.laneId && e.reason === n.reason;
}
function Br(e) {
  const n = {};
  return e?.lanesPerRow !== void 0 && (n.lanesPerRow = e.lanesPerRow), e?.narrow && (n.narrow = !0), e?.width !== void 0 && (n.width = e.width), n;
}
function va(e) {
  const n = e.nodes?.allNodes ?? [];
  if (!n.length) return { x: 40, y: 40 };
  let t = -1 / 0, r = 1 / 0;
  for (const o of n)
    t = Math.max(t, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(t + 80), y: Math.round(r) };
}
const xa = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"];
function re(e) {
  return xa.includes(e.kind) ? e.kind : void 0;
}
function ge(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Ee(e, n = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > n)
    throw new Error(`Labels must contain 1 to ${n} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function Ia(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const n = jt(e);
  if (n.length > 80) throw new Error("A card holds up to 80 characters.");
  return n;
}
function jt(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function It(e) {
  const n = re(e);
  return n ? Se(n).cards[0] : Ai;
}
const Ft = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function To(e) {
  if (typeof e != "string" || !Ft.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function ki(e) {
  return e.noteId ?? e.id;
}
function Dt(e) {
  const n = jt(String(e ?? ""));
  if (n.length <= 80) return n;
  const t = n.slice(0, 79), r = t.lastIndexOf(" ");
  return (r > 40 ? t.slice(0, r) : t).trimEnd() + "…";
}
function bi(e) {
  const n = ge(e);
  let t;
  try {
    t = new URL(Ee(n.src, 2048));
  } catch {
    throw new Error("Use a full HTTPS address for the image.");
  }
  if (t.protocol !== "https:" || t.username || t.password || t.href.length > 2048)
    throw new Error("Use an HTTPS image address without sign-in details.");
  return { src: t.href, alt: Ee(n.alt, 240) };
}
function Te(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const vi = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, Aa = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function $o(e) {
  const n = ge(e), t = {}, r = (i) => {
    if (typeof i != "string" || !vi.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, d, u) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < d || i > u) throw new Error("A card size is out of range.");
    return i;
  };
  if (n.backgroundColor !== void 0 && (t.backgroundColor = r(n.backgroundColor)), n.textColor !== void 0 && (t.textColor = r(n.textColor)), n.borderColor !== void 0 && (t.borderColor = r(n.borderColor)), n.fontFamily !== void 0) {
    if (typeof n.fontFamily != "string" || !Aa.test(n.fontFamily)) throw new Error("Use a plain type family for a card.");
    t.fontFamily = n.fontFamily;
  }
  return n.fontSize !== void 0 && (t.fontSize = o(n.fontSize, 6, 200)), n.borderWidth !== void 0 && (t.borderWidth = o(n.borderWidth, 0, 20)), Object.keys(t).length ? t : void 0;
}
function xi(e) {
  const n = {};
  for (const [t, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        $o({ [t]: r }) && (n[t] = r);
      } catch {
      }
  return $o(n);
}
function Eo(e) {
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
function zr(e) {
  try {
    return !!Nt({ link: e });
  } catch {
    return !1;
  }
}
function Nt(e) {
  const n = ge(e), t = {};
  if (n.text !== void 0) {
    if (typeof n.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = n.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    t.text = r;
  }
  if (n.image !== void 0) {
    const r = ge(n.image);
    if (!Eo(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
    const r = ge(n.link), o = r.data;
    if (!(typeof o == "string" ? o.length <= 2048 : !!o && typeof o == "object" && !Array.isArray(o) && JSON.stringify(o).length <= 2048 && Object.values(o).every((d) => typeof d == "string")) || r.type !== void 0 && (typeof r.type != "string" || !/^[A-Za-z]{1,40}$/.test(r.type)) || r.show !== void 0 && typeof r.show != "boolean") throw new Error("A card keeps a link as a note does.");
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
const Ln = 96, Sa = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, Ca = ["solid", "dashed", "dotted"], Oa = 1e7;
function Tn(e) {
  const n = ge(e);
  if (typeof n.id != "string" || !Sa.test(n.id)) throw new Error("A line needs a short id.");
  const t = { id: n.id, parentId: To(n.parentId), childId: To(n.childId) };
  if (t.parentId === t.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, d) => {
    const u = n[o];
    if (u != null) {
      if (typeof u != "number" || !Number.isFinite(u) || u < i || u > d) throw new Error("A line's look is out of range.");
      t[o] = u;
    }
  };
  if (n.lineColor !== void 0 && n.lineColor !== null) {
    if (typeof n.lineColor != "string" || !vi.test(n.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    t.lineColor = n.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), n.lineDash !== void 0 && n.lineDash !== null) {
    if (!Ca.includes(n.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = ge(n.targetPoint), i = (d) => typeof d == "number" && Number.isFinite(d) && Math.abs(d) <= Oa;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((d) => d !== "x" && d !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    t.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && t.targetPoint) continue;
    const i = n[o];
    if (i == null) continue;
    const d = ge(i), u = (f) => typeof f == "number" && Number.isFinite(f) && f >= 0 && f <= 1;
    if (!u(d.x) || !u(d.y) || Object.keys(d).some((f) => f !== "x" && f !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    t[o] = { x: d.x, y: d.y };
  }
  return t;
}
function La(e, n) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const t = e.map(Tn).map((r) => Ii(r, n)).filter((r) => r.targetPoint ? n.has(r.parentId) : n.has(r.parentId) || n.has(r.childId));
  if (Ze(t.map((r) => r.id), "line ID"), t.length > Ln) throw new Error(`A workshop holds up to ${Ln} lines.`);
  return t;
}
function Ii(e, n) {
  if (!e.targetPoint || !n.has(e.childId)) return e;
  const { targetPoint: t, ...r } = e;
  return r;
}
function Ze(e, n) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${n}.`);
}
function Uo({ lanes: e, presentationOrder: n }) {
  if (n === void 0) return e.slice();
  if (!Array.isArray(n) || n.length !== e.length || new Set(n).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(n, (t) => {
    const r = e.find((o) => o.id === t);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function Ta(e) {
  return (e.signals ?? []).map((n) => {
    const t = e.cards.some((r) => r.id === n.cardId && r.laneId === n.laneId);
    return { ...n, present: t, text: t ? n.whenPresent : n.whenAbsent };
  });
}
const Cn = (e) => "lane-" + e, He = (e) => "card-" + e, _t = (e) => "image-" + e;
function $l(e, n = {}) {
  const t = Ta(e), r = te.of(n.scope);
  return Uo(e).map((o) => {
    const i = e.cards.filter((f) => f.laneId === o.id), d = t.filter((f) => f.laneId === o.id), u = [r.lane(o.id)];
    return o.station?.image && u.push(r.image(o.id)), { lane: o, cards: i, signals: d, nodeIds: [...u, ...i.map((f) => r.card(f.id))] };
  });
}
const qo = 5, Ai = 24, Mo = 3;
function $a(e, n, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (d, u) => typeof d == "string" && d.trim().length > 0 && d.length <= u && !/[\u0000-\u001f\u007f<>]/.test(d), i = r.was === void 0 ? void 0 : Ea(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !n.includes(r.from) || r.from === t && !i || Object.keys(r).some((d) => !["by", "at", "sentence", "from", "was"].includes(d)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function Ea(e) {
  const n = () => new Error("A move made anyway says what it changed as it was before.");
  if (!e || typeof e != "object" || Array.isArray(e)) throw n();
  const t = e, r = Object.keys(t);
  if (!r.length || r.some((i) => !["lag", "duration", "parentId"].includes(i))) throw n();
  const o = {};
  for (const i of ["lag", "duration"]) {
    if (t[i] === void 0) continue;
    const d = t[i];
    if (typeof d != "number" || !Number.isInteger(d) || Math.abs(d) > 1e3) throw n();
    o[i] = d;
  }
  if (t.parentId !== void 0) {
    if (t.parentId !== null && (typeof t.parentId != "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(t.parentId))) throw n();
    o.parentId = t.parentId;
  }
  return o;
}
function X(e) {
  const n = ge(e);
  if (n.version !== 1) throw new Error("Unsupported workshop version.");
  if (n.kind !== void 0 && n.kind !== "release-plan" && !re(n)) throw new Error("Unsupported workshop kind.");
  const t = n.kind === "release-plan", r = re(n), o = r ? Se(r) : void 0, i = { id: Te }, d = Ee(n.title, 120);
  if (!Array.isArray(n.lanes) || n.lanes.length < 2 || n.lanes.length > qo)
    throw new Error("A workshop needs 2 to 5 lanes.");
  const u = o?.cards ?? [Ai, "A workshop supports up to 24 cards."];
  if (!Array.isArray(n.cards) || n.cards.length > u[0]) throw new Error(u[1]);
  const f = n.lanes.map((O) => {
    const w = ge(O), L = { id: Te(w.id), label: Ee(w.label) };
    if (w.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (w.capacity !== void 0) {
      const P = t ? 576 : 24;
      if (typeof w.capacity != "number" || !Number.isInteger(w.capacity) || w.capacity < 1 || w.capacity > P)
        throw new Error(`Lane capacity must be a whole number from 1 to ${P}.`);
      L.capacity = w.capacity;
    }
    if (o?.readLane?.(w, L, i), w.station !== void 0) {
      const P = ge(w.station), J = (b) => {
        if (typeof b != "number" || !Number.isInteger(b) || b < 0 || b >= Mo)
          throw new Error("Use map coordinates from 0 to 2.");
        return b;
      };
      if (!Array.isArray(P.next) || P.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const l = P.next.map(Te);
      Ze(l, "onward stop"), L.station = { column: J(P.column), row: J(P.row), next: l, outcome: Ee(P.outcome, 160) }, P.image !== void 0 && (L.station.image = bi(P.image));
    }
    return L;
  }), S = f.map((O) => O.id);
  Ze(S, "lane ID");
  const v = n.weigh === void 0 ? void 0 : Ma(n.weigh, S, !!(t || r || n.experience !== void 0 || f.some((O) => O.station)));
  if (r && f.some((O) => O.station)) throw new Error("A business board has no map stations.");
  if ((t || f.some((O) => O.station)) && !n.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (f.some((O) => O.station) && n.cards.every((O) => O?.free === !0))
    throw new Error("A map needs at least one token.");
  if (f.some((O) => O.station)) {
    if (!f.every((O) => O.station)) throw new Error("Give every station on the map a position.");
    Ze(f.map((O) => O.station.column + "," + O.station.row), "map position");
    for (const O of f)
      if (O.station.next.some((w) => w === O.id || !S.includes(w))) throw new Error("Connect each stop to another station on this map.");
  }
  const x = n.cards.map((O) => {
    const w = ge(O), L = { id: Te(w.id), label: r ? Ee(w.label) : Ia(w.label), laneId: Te(w.laneId) };
    if (!S.includes(L.laneId)) throw new Error("Card refers to an unknown lane.");
    if (w.override !== void 0) {
      if (t || n.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      L.override = $a(w.override, S, L.laneId);
    }
    if (w.allowedLaneIds !== void 0) {
      if (!Array.isArray(w.allowedLaneIds) || w.allowedLaneIds.length > f.length) throw new Error("Invalid allowed lanes.");
      if (L.allowedLaneIds = w.allowedLaneIds.map(Te), Ze(L.allowedLaneIds, "allowed lane"), !L.allowedLaneIds.includes(L.laneId) && !L.override || !L.allowedLaneIds.every((P) => S.includes(P)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (w.look !== void 0) {
      const P = $o(w.look);
      P && (L.look = P);
    }
    if (w.asNote !== void 0) {
      const P = Nt(w.asNote);
      P && (L.asNote = P);
    }
    if (w.noteId !== void 0 && w.noteId !== L.id && (L.noteId = To(w.noteId)), w.free !== void 0) {
      if (w.free !== !0 || !f.some((P) => P.station)) throw new Error("Only a map’s cards can be free of its paths.");
      L.free = !0;
    }
    if (o?.readCard(w, L, i), v && w.points !== void 0 && (L.points = Pa(w.points)), t) {
      if (typeof w.points != "number" || !Number.isInteger(w.points) || w.points < 1 || w.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (L.points = w.points, w.dependsOn !== void 0) {
        if (!Array.isArray(w.dependsOn) || w.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        L.dependsOn = w.dependsOn.map(Te), Ze(L.dependsOn, "dependency");
      }
    }
    return L;
  });
  Ze(x.map((O) => O.id), "card ID");
  const I = { version: 1, title: d, lanes: f, cards: x };
  if (v && (I.weigh = v), n.experience !== void 0) {
    const O = ge(n.experience);
    if (O.version !== 1 || O.kind !== "customer-interviews" && O.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    I.experience = { version: 1, kind: O.kind };
  }
  if (n.signals !== void 0) {
    if (!Array.isArray(n.signals) || n.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    I.signals = n.signals.map((O) => {
      const w = ge(O), L = Te(w.cardId), P = Te(w.laneId);
      if (!x.some((J) => J.id === L) || !S.includes(P))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Te(w.id),
        label: Ee(w.label),
        cardId: L,
        laneId: P,
        whenPresent: Ee(w.whenPresent, 160),
        whenAbsent: Ee(w.whenAbsent, 160)
      };
    }), Ze(I.signals.map((O) => O.id), "placement outcome ID");
  }
  if (n.lines !== void 0 && !r) {
    const O = La(n.lines, new Set(x.map((w) => w.id)));
    O.length && (I.lines = O);
  }
  if (n.presentationOrder !== void 0) {
    if (!Array.isArray(n.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    I.presentationOrder = Uo({ lanes: f, presentationOrder: n.presentationOrder }).map((O) => O.id);
  }
  if (n.behaviour !== void 0 && (I.behaviour = Ae().validate(n.behaviour, { ...I, kind: n.kind })), n.appearance !== void 0) {
    const O = ys(n.appearance, ks({ lanes: f, kind: n.kind, nest: n.nest }));
    O && (I.appearance = O);
  }
  if (t)
    return I.kind = "release-plan", Is(I), I;
  if (r && o) {
    I.kind = r, o.readBoard(n, I, i);
    const O = o.validate(I);
    if (O) throw new Error(O);
    return I;
  }
  for (const O of f)
    if (Xe({ cards: x.filter((w) => !w.override) }, O.id) > (O.capacity ?? 1 / 0))
      throw new Error(`Lane "${O.label}" exceeds its capacity.`);
  return I;
}
function Xe(e, n) {
  return e.cards.filter((t) => t.laneId === n && !t.free).length;
}
function Ma(e, n, t) {
  if (t) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = ge(e), o = (d) => {
    const u = Te(d);
    if (!n.includes(u)) throw new Error("A board weighs two of its own columns.");
    return u;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function Pa(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > nt) throw new Error("A card weighs from 1 to " + nt + ".");
  return e;
}
const Si = 65536;
function El(e) {
  const n = JSON.stringify(X(e)), t = "#" + new URLSearchParams({ model: n }).toString();
  if (t.length > Si) throw new Error("This workshop is too large to open from a link.");
  return t;
}
function Ml(e) {
  if (e.length > Si) throw new Error("This workshop is too large to open from a link.");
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
function Ko(e, n, t) {
  const r = re(e);
  return r ? Se(r).planMove(e, n, t) : void 0;
}
function Rt(e, n) {
  if (re(e)) return e.lanes.filter((r) => Ko(e, n.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => rt(e, n, r.id) !== null);
  const t = e.lanes.find((r) => r.id === n.laneId)?.station;
  return t && n.free ? e.lanes : e.lanes.filter((r) => r.id === n.laneId || (!t || t.next.includes(r.id)) && (!n.allowedLaneIds || n.allowedLaneIds.includes(r.id)) && Xe(e, r.id) < (r.capacity ?? 1 / 0));
}
function Po(e, n, t) {
  const r = e.cards.find((i) => i.id === n), o = Ko(e, n, t);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const i = rt(e, r, t);
    if (!i) throw new Error("Move is unavailable.");
    return i;
  }
  if (!r || !Rt(e, r).some((i) => i.id === t)) throw new Error("Move is unavailable.");
  return r.laneId === t ? e : { ...e, cards: e.cards.map((i) => i === r ? Bt({ ...r, laneId: t }) : i) };
}
function Na(e, n, t) {
  if (!n.cards.find((u) => u.id === t)?.override) return n;
  const o = { ...n, cards: n.cards.map((u) => u.id === t ? Bt(u) : u) };
  let i = !1;
  try {
    X(o);
  } catch {
    i = !0;
  }
  const d = re(e);
  return !i && d && (i = Se(d).pastRule?.(o, t) ?? !1), !i && e.behaviour && (i = "refused" in Ae().check(e, o)), i ? n : o;
}
function Bt(e) {
  if (!e.override) return e;
  const { override: n, ...t } = e;
  return t;
}
function ln(e, n, t) {
  const r = Jo(e, n, t);
  if (!r || r === e) return r;
  const o = Na(e, r, n);
  return e.behaviour && "refused" in Ae().check(e, o) ? null : o;
}
function _a(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function Pl(e, n) {
  return e.cards.some((t) => t.override) || n.cards.some((t) => t.override);
}
function Ra(e, n) {
  if (!n.override) return !1;
  const t = e.cards.find((r) => r.id === n.id)?.override;
  return !t || JSON.stringify(t) !== JSON.stringify(n.override);
}
function Nl(e, n) {
  const t = e.cards.find((o) => o.id === n.id)?.override;
  if (!t || n.override) return !1;
  const r = t.was ?? {};
  return n.laneId === t.from && (r.lag === void 0 || (n.lag ?? 0) === r.lag) && (r.duration === void 0 || n.duration === r.duration) && (r.parentId === void 0 || (n.parentId ?? null) === r.parentId);
}
function _l(e, n) {
  return e.cards.some((t) => t.laneId === n && t.override !== void 0);
}
function Rl(e, n, t) {
  const r = e.cards.find((o) => o.id === n);
  return !r || !e.lanes.some((o) => o.id === t) ? "That card or lane is no longer on the board." : r.laneId === t || ln(e, n, t) || ot(e, n, t, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : ze(e, n, t) ?? "That move is not available.";
}
function Ci(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Wa(e, n, t, r) {
  return { ...Ci(t), sentence: (n || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function ot(e, n, t, r) {
  const o = e.cards.find((S) => S.id === n);
  if (!o || o.laneId === t || !e.lanes.some((S) => S.id === t) || !_a(e) || ln(e, n, t)) return null;
  const i = ze(e, n, t) ?? "That move is not available.", d = Jo(e, n, t), u = d && d !== e ? d : re(e) ? { ...e, cards: [...e.cards.filter((S) => S.id !== n), o] } : e, f = Wa(o, i, r);
  try {
    return X({ ...u, cards: u.cards.map((S) => S.id === n ? { ...Bt(S), laneId: t, override: f } : S) });
  } catch {
    return null;
  }
}
function Wl(e, n, t) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!n.cards.some((i) => i.override || r.get(i.id)?.override)) return n;
  const o = n.cards.map((i) => {
    const d = r.get(i.id), u = Bt(i);
    if (!d) return u;
    const f = d.laneId !== i.laneId, S = (d.lag ?? 0) !== (i.lag ?? 0) || d.duration !== i.duration || (d.parentId ?? null) !== (i.parentId ?? null);
    if (!f && !S) return d.override ? { ...u, override: d.override } : u;
    if (!i.override) return u;
    if (f && !S) {
      const w = ot(e, i.id, i.laneId, t)?.cards.find((L) => L.id === i.id)?.override;
      return w ? { ...u, override: w } : u;
    }
    const v = e.kind === "launch-plan" || e.kind === "hiring-plan", x = re(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : v ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...f ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!x.length) return u;
    const I = $e(e, x, { actor: { by: Ci(t).by, via: "chat" }, now: t.at }), O = "refused" in I ? void 0 : I.workshop.cards.find((w) => w.id === i.id);
    return O?.override && O.laneId === i.laneId && (O.lag ?? 0) === (i.lag ?? 0) && O.duration === i.duration && (O.parentId ?? null) === (i.parentId ?? null) ? { ...u, override: O.override } : u;
  });
  return { ...n, cards: o };
}
const ja = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function No(e) {
  if (!e.override) return null;
  const n = new Date(e.override.at), t = Number.isNaN(n.getTime()) ? "" : " · " + ja[n.getMonth()] + " " + n.getDate();
  return "Moved anyway by " + e.override.by + t;
}
function Jo(e, n, t) {
  const r = e.cards.find((d) => d.id === n);
  if (!r || !e.lanes.some((d) => d.id === t)) return null;
  if (r.laneId === t) return e;
  if (e.kind === "release-plan") return rt(e, r, t);
  const o = Ko(e, n, t);
  if (o !== void 0) return o;
  const i = nl(e, n, t);
  return i || (t === "prototype" && un(e) === "customer-interviews" ? null : Rt(e, r).some((d) => d.id === t) ? Po(e, n, t) : null);
}
function Hr(e, n) {
  return e.lanes.filter((t) => ln(e, n, t.id) !== null);
}
function ze(e, n, t) {
  const r = Jo(e, n, t);
  if (r !== null) {
    const x = r === e || !e.behaviour ? null : Ae().check(e, r);
    return x && "refused" in x ? x.refused.sentence : null;
  }
  const o = e.cards.find((x) => x.id === n), i = e.lanes.find((x) => x.id === t);
  if (!o || !i) return "That move is not available.";
  const d = re(e), u = d && Se(d).refusal;
  if (u) return u(e, n, t);
  const f = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(t)) return f;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return f;
    const x = dn(e, t), I = { ...e, lanes: e.lanes.map((w) => w === i ? { id: i.id, label: i.label } : w) }, O = rt(I, o, t);
    return O ? `Needs ${dn(O, t) - x} points. It already holds ${x} of ${i.capacity} points.` : f;
  }
  const S = e.lanes.find((x) => x.id === o.laneId);
  if (S?.station && !o.free && !S.station.next.includes(t)) return `${i.label} can't be reached from ${S.label}.`;
  const v = Xe(e, t);
  if (i.capacity !== void 0 && v >= i.capacity && !(S?.station && o.free)) {
    const x = S?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${v} of ${i.capacity} ${x}.`;
  }
  return f;
}
function wo(e) {
  return !0;
}
function Fa(e) {
  return !e.kind && !e.lanes.some((n) => n.station) && !un(e);
}
function Da(e) {
  const n = un(e);
  return n ? "This workshop keeps the cards it came with: " + (n === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Ba(e) {
  const n = jt(e), t = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(n), r = t ? Number(t[2]) : 1;
  return { label: (t ? t[1] : n).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const za = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function $n(e, n) {
  const t = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof n == "string" && za.test(n) && !t.has(n) ? n : it(e, "card");
}
function rn(e, n, t) {
  const r = e.lanes.find((u) => u.id === n);
  if (!r) return "That lane is no longer on the board.";
  const o = Da(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= It(e) ? `This board is at its size limit of ${It(e)} cards. Remove a card to make room.` : (Array.isArray(t?.lines) ? t.lines.length : t?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Ei(e, n, t) ? null : ze($i(e, n, t), $n(e, t.id), n);
  if (re(e)) {
    if (Array.isArray(t.lines) ? t.lines.length : t.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const u = Mi(e, n, t);
    return typeof u == "string" ? u : Gr(e, u);
  }
  if (e.cards.length >= It(e)) return `This board is at its size limit of ${It(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((u) => u.station);
  if (i && (Array.isArray(t?.lines) ? t.lines.length : t?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const d = Xe(e, n);
  if (r.capacity !== void 0 && !i && d >= r.capacity) return `It already holds ${d} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (t.lines !== void 0) {
    const u = Li(t.lines);
    if (!u) return "A line of this note can't be joined to a card.";
    const f = new Set((e.lines ?? []).map((S) => S.id));
    if ((e.lines?.length ?? 0) + u.filter((S) => !f.has(S.id)).length > Ln)
      return `A workshop holds up to ${Ln} lines.`;
  }
  return Gr(e, { ...e, cards: [...e.cards, { id: $n(e, t.id), label: Dt(Yo(t) || cn(e)), laneId: n }] });
}
function Gr(e, n) {
  if (!e.behaviour) return null;
  const t = Ae().check(e, n);
  return "refused" in t ? t.refused.sentence : null;
}
function Oi(e) {
  try {
    return e && typeof e == "object" ? xi(e) : void 0;
  } catch {
    return;
  }
}
function _o(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const n = {};
  for (const [t, r] of Object.entries(e))
    try {
      Nt({ [t]: r }) && (n[t] = r);
    } catch {
    }
  return Object.keys(n).length ? Nt(n) : void 0;
}
function Li(e) {
  const n = Array.isArray(e) ? e : [e], t = [];
  for (const r of n) {
    let o = null;
    try {
      o = Tn(r);
    } catch {
      const i = (u) => {
        const { id: f, parentId: S, childId: v, targetPoint: x } = ge(r);
        return Tn({ id: f, parentId: S, childId: v, ...u ? { targetPoint: x } : {} });
      }, d = r?.targetPoint !== void 0 && r?.targetPoint !== null;
      try {
        o = i(!0);
      } catch {
        try {
          o = d ? null : i(!1);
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
function zt(e, n, t) {
  return n === t || e.parentId !== n && e.childId !== n ? e : { ...e, parentId: e.parentId === n ? t : e.parentId, childId: e.childId === n ? t : e.childId };
}
function kn(e, n, t) {
  return e && e.map((r) => zt(r, n, t));
}
function Ti(e, n) {
  const t = new Map(n.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !t.has(r.id)), ...t.values()];
}
function Qn(e, n, t, r) {
  if (rn(e, n, t) !== null) return null;
  if (e.kind === "release-plan") return Ei(e, n, t, r);
  if (re(e)) {
    const P = Mi(e, n, t), J = P.cards[P.cards.length - 1], l = r === void 0 ? -1 : e.cards.findIndex((b) => b.id === r && b.laneId === n);
    return l < 0 ? P : { ...P, cards: [...e.cards.slice(0, l), J, ...e.cards.slice(l)] };
  }
  const o = Oi(t.look), i = Yo(t), d = i || cn(e);
  let u = _o(t.asNote);
  i || (u = { ...u, text: "" }), d.length > 80 && u?.text === void 0 && d.length <= 4e3 && (u = { ...u, text: d });
  const f = $n(e, t.id), S = f !== t.id && typeof t.id == "string" && Ft.test(t.id) ? t.id : void 0, v = e.lanes.some((P) => P.station), x = e.weigh && !u?.text ? Ys(d) : void 0, I = {
    id: f,
    label: Dt(x?.weight ? x.label : d),
    laneId: n,
    ...x?.weight ? { points: x.weight } : {},
    ...o ? { look: o } : {},
    ...u ? { asNote: u } : {},
    ...S ? { noteId: S } : {},
    ...v ? { free: !0 } : {}
  }, O = r === void 0 ? -1 : e.cards.findIndex((P) => P.id === r && P.laneId === n), w = O < 0 ? [...e.cards, I] : [...e.cards.slice(0, O), I, ...e.cards.slice(O)], L = t.lines === void 0 ? void 0 : Ti(e, Li(t.lines).map((P) => zt(P, t.id, I.id)));
  return X({ ...e, cards: w, ...L ? { lines: L } : {} });
}
function $i(e, n, t, r) {
  const { label: o, points: i } = Ba(typeof t.label == "string" ? t.label : ""), d = $n(e, t.id), u = d !== t.id && typeof t.id == "string" && Ft.test(t.id) ? t.id : void 0, f = { id: d, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...u ? { noteId: u } : {} }, S = r === void 0 ? -1 : e.cards.findIndex((v) => v.id === r && v.laneId === n);
  return { ...e, cards: S < 0 ? [...e.cards, f] : [...e.cards.slice(0, S), f, ...e.cards.slice(S)] };
}
function Ei(e, n, t, r) {
  const o = $i(e, n, t, r), i = $n(e, t.id), d = o.cards.find((f) => f.id === i);
  if (d.laneId === n) return X(o);
  const u = rt(o, d, n);
  return u ? X(u) : null;
}
function Mi(e, n, t) {
  const r = Yo(t), o = Se(re(e)).fromNote(e, r, cn(e, t.under), t);
  if (typeof o == "string") return o;
  const i = $e(e, [{
    kind: "add_card",
    lane: { id: n },
    ...o,
    ...t.under && { under: { id: t.under } },
    ...t.cell && { row: t.cell.row, col: t.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const d = i.workshop.cards, u = $n(e, t.id), f = u !== t.id && typeof t.id == "string" && Ft.test(t.id) ? t.id : void 0, S = Oi(t.look), v = r ? _o(t.asNote) : { ..._o(t.asNote), text: "" };
  d[d.length - 1] = {
    ...d[d.length - 1],
    id: u,
    ...f ? { noteId: f } : {},
    ...S ? { look: S } : {},
    ...v ? { asNote: v } : {}
  };
  const x = Se(re(e));
  return typeof t.day == "number" && Number.isFinite(t.day) && x.landNote ? x.landNote(i.workshop, u, t.day) : i.workshop;
}
function Yo(e) {
  return typeof e?.label == "string" ? jt(e.label) : "";
}
function Ur(e, n) {
  const t = n.asNote?.text;
  return t === "" && (n.label === cn(e, n.parentId) || n.label === cn(e)) ? "" : t !== void 0 && t !== "" && Dt(t) === n.label ? t : Ro(e, n);
}
function Pi(e, n) {
  if (e.kind === "release-plan") return n.label + `
` + n.points + " points";
  if (e.weigh && n.points !== void 0) {
    const i = No(n);
    return n.label + `
weight ` + n.points + (i ? `
` + i : "");
  }
  const t = re(e), r = No(n), o = t ? Se(t).cardText(e, n) : n.label;
  return r ? o + `
` + r : o;
}
function Ro(e, n) {
  if (e.kind === "release-plan") return n.label + " · " + n.points + (n.points === 1 ? " point" : " points");
  if (e.weigh && n.points !== void 0) return n.label + " · weight " + n.points;
  const t = re(e);
  return t ? Se(t).noteText(e, n) : n.label;
}
function Ot(e, n) {
  const t = e.cards.find((r) => r.id === n);
  if (!t) return "That card is no longer on the board.";
  if (un(e)) return "This card stays on the board.";
  if (e.lanes.some((r) => r.station) && !t.free) return "The token stays on the map.";
  if (e.kind === "release-plan") {
    const r = e.cards.find((o) => o.dependsOn?.includes(n));
    if (r) return `${r.label} depends on ${t.label}, so it stays a card.`;
  }
  if (e.kind === "launch-plan" && e.cards.length === 1) return "A launch plan needs at least one task.";
  if ((e.signals ?? []).some((r) => r.cardId === n)) return `An outcome on this board depends on ${t.label}, so it stays a card.`;
  if (e.cards.some((r) => r.parentId === n)) return `${t.label} has cards under it, so it stays a card. Move them first.`;
  if (t.allowedLaneIds && t.allowedLaneIds.length < e.lanes.length) {
    const r = t.allowedLaneIds.map((i) => e.lanes.find((d) => d.id === i).label), o = r.length > 1 ? r.slice(0, -1).join(", ") + " or " + r.at(-1) : r[0];
    return `${t.label} may only be in ${o}, so it stays a card.`;
  }
  return null;
}
function qr(e, n, t = Ni(e, n)) {
  if (Ot(e, n) !== null) return null;
  const r = e.cards.filter((i) => i.id !== n).map((i) => {
    if (!i.dependsOn?.includes(n)) return i;
    const d = { ...i, dependsOn: i.dependsOn.filter((u) => u !== n) };
    return d.dependsOn.length || delete d.dependsOn, d;
  }), o = e.lines?.map((i) => zt(i, n, t));
  return X({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function Ha(e, n, t = Ni(e, n)) {
  const r = new Set(e.cards.filter((d) => d.id !== n).map((d) => d.id)), o = (e.lines ?? []).filter((d) => d.parentId === n || d.childId === n).map((d) => zt(d, n, t)), i = (d) => r.has(d.parentId) || r.has(d.childId);
  return { stay: o.filter(i), leave: o.filter((d) => !i(d)) };
}
function Ni(e, n) {
  const t = e.cards.find((r) => r.id === n);
  return t ? ki(t) : n;
}
function go(e, n) {
  return (e.lines ?? []).filter((t) => t.parentId === n || t.childId === n);
}
function et(e, n) {
  if (e.kind) return Ga;
  let t;
  try {
    t = Tn(n);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return t = Ii(t, r), (t.targetPoint ? !r.has(t.parentId) : !r.has(t.parentId) && !r.has(t.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === t.parentId || i.id === t.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === t.id) && (e.lines?.length ?? 0) >= Ln ? `A workshop holds up to ${Ln} lines.` : null;
}
const Ga = "Lines join the cards of a lane workshop to notes and to each other.";
function Lt(e, n) {
  return et(e, n) !== null ? null : X({ ...e, lines: Ti(e, [Tn(n)]) });
}
function Kr(e, n) {
  return (e.lines ?? []).some((t) => t.id === n) ? X({ ...e, lines: e.lines.filter((t) => t.id !== n) }) : e;
}
function _i(e, n, t, r = {}) {
  const o = new Set((e.lines ?? []).map((d) => d.id));
  let i = `${n}->${t}`;
  for (let d = 2; o.has(i); d++) i = `${n}->${t}~${d}`;
  return Tn({ showChildArrow: !0, ...r, id: i, parentId: n, childId: t });
}
function Ua(e, n) {
  const t = (e.lines ?? []).filter((r) => r.parentId !== n && r.childId !== n);
  return t.length === (e.lines?.length ?? 0) ? e : { ...e, lines: t };
}
function Ri(e, n) {
  return Wi(e, n, !1);
}
function Ye(e, n) {
  return Wi(e, n, !0);
}
function Wi(e, n, t) {
  const r = e.lanes.find((I) => I.id === n);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const I = dn(e, n);
    return r.capacity ? I + (t ? " of " : " / ") + r.capacity + " points" : I + " points";
  }
  const o = re(e);
  if (o) return Se(o).caption(e, n);
  const i = tl(e, n);
  if (i) return "$" + i.amount + " · " + i.description;
  const d = e.cards.filter((I) => I.laneId === n).length, u = e.behaviour ? Ae().laneLimit(e, n) : r.capacity, f = Xe(e, n), S = (I) => I + (I === 1 ? " card" : " cards");
  if (t) {
    const I = Jr(e, n) ? ", weighing " + xo(e, n) : "";
    return u !== void 0 && f !== d ? f + " of " + u + " · " + S(d - f) + I : (u !== void 0 ? d + " of " + u : S(d)) + I;
  }
  const v = u !== void 0 && f !== d ? f + " / " + u + " · +" + (d - f) : u !== void 0 ? d + " / " + u : String(d);
  if (!Jr(e, n)) return v;
  const x = (e.weigh.for === n ? "+" : "−") + xo(e, n);
  return u !== void 0 ? v + " · " + x : x;
}
const Jr = (e, n) => !!(e.weigh && (e.weigh.for === n || e.weigh.against === n));
function qa(e, n) {
  const t = e.lanes.find((o) => o.id === n);
  if (!t || t.station || re(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? Ae().laneLimit(e, n) : t.capacity;
  return r !== void 0 && Xe(e, n) >= r;
}
const En = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, vn = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function ji(e, n = En, t = 28, r) {
  const { pitch: o, row: i, top: d } = n, u = !!e.lanes[0].station, f = e.lanes.map((x) => e.cards.filter((I) => I.laneId === x.id).length), S = d + Math.max(1, ...r ?? f) * i + 36, v = e.lanes.map((x, I) => ({
    x: u ? x.station.column * (o + t) : I * o,
    y: u ? x.station.row * S : 0
  }));
  return {
    points: v,
    width: Math.max(...v.map((x) => x.x)) + o,
    height: Math.max(...v.map((x, I) => x.y + d + (u ? Math.max(1, f[I]) : f[I] + 1) * i))
  };
}
function jl() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function it(e, n) {
  const t = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; t.has(n + "-" + r); ) r++;
  return n + "-" + r;
}
function Fi(e) {
  const n = X(e);
  if (n.kind || n.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return n;
}
function Ka(e, n) {
  const t = Fi(e), r = it(t, "lane");
  return t.lanes.push({ id: r, label: n.label, ...n.capacity === void 0 ? {} : { capacity: n.capacity } }), t.presentationOrder?.push(r), X(t);
}
function Ja(e, n, t) {
  const r = Fi(e);
  return r.cards.push({
    id: it(r, "card"),
    label: t.label,
    laneId: n,
    ...t.allowedLaneIds === void 0 ? {} : { allowedLaneIds: t.allowedLaneIds }
  }), X(r);
}
function Fl() {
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
function Yr(e, n, t) {
  const r = X(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((v) => v.id === n);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= qo) throw new Error("A map can have up to five stations.");
  const i = Ee(t?.label), d = Ee(t?.outcome, 160), u = it(r, "station");
  let f, S = 1 / 0;
  for (let v = 0; v < Mo; v++)
    for (let x = 0; x < Mo; x++) {
      if (r.lanes.some((O) => O.station.column === x && O.station.row === v)) continue;
      const I = Math.abs(o.station.column - x) + Math.abs(o.station.row - v);
      I < S && (S = I, f = { column: x, row: v });
    }
  if (!f) throw new Error("There is no free station position.");
  return o.station.next.push(u), r.lanes.push({ id: u, label: i, station: { ...f, next: [], outcome: d, ...t.image === void 0 ? {} : { image: bi(t.image) } } }), r.presentationOrder?.push(u), r;
}
const Dl = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, Wo = (e) => "caption-" + e, Sn = (e) => "column-" + e, Zr = "rules-board";
function st(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function Bl(e, n) {
  const t = st(n);
  return t ? t + ":" + e : e;
}
const te = {
  lane: Cn,
  card: He,
  image: _t,
  caption: Wo,
  column: Sn,
  rules: Zr,
  of(e) {
    const n = st(e), t = (r) => n ? n + ":" + r : r;
    return {
      lane: (r) => t(Cn(r)),
      card: (r) => t(He(r)),
      image: (r) => t(_t(r)),
      caption: (r) => t(Wo(r)),
      column: (r) => t(Sn(r)),
      rules: t(Zr)
    };
  }
};
function Di(e, n) {
  if (!n) return;
  const t = (r) => n + ":" + r;
  for (const r of e) {
    r.options.id = t(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = t(o.id)), o.parentId = t(o.parentId), o.childId = t(o.childId);
  }
}
function Bi(e, n) {
  let t = 2;
  for (; n(`${e}--${t}`); ) t++;
  return `${e}--${t}`;
}
function sn(e, n, t) {
  const r = Math.max(0, Math.min(t, e / 2, n / 2)), o = e, i = n;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function Vr(e, n) {
  const t = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - n) + 255 * n).toString(16).padStart(2, "0");
  return "#" + t(1) + t(3) + t(5);
}
function Xr(e, n, t, r) {
  for (let o = n; o > 11; o--) {
    const i = Math.max(1, Math.floor(t / (o * 0.55)));
    if (e.split(`
`).reduce((u, f) => u + Math.max(1, Math.ceil(f.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(n, 11);
}
const zi = 152, jo = zi + 12, Ya = 12;
function Za(e, n) {
  const t = e?.lanesPerRow;
  if (t === void 0) return n;
  if (typeof t != "number" || !Number.isInteger(t) || t < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(t, n);
}
function Be(e, n = {}) {
  const t = X(e), { pitch: r, row: o, top: i } = En, d = t.lanes.map((I) => t.cards.filter((O) => O.laneId === I.id).length), u = (I) => Math.max(d[I], (Array.isArray(n.rows) ? n.rows[I] : n.rows) ?? 0), f = !!t.lanes[0].station, S = t.lanes.some((I) => I.station?.image), v = Za(n.layout, t.lanes.length), x = [];
  if (f) {
    const { points: I } = ji(t, void 0, void 0, Array.isArray(n.rows) ? n.rows : void 0);
    t.lanes.forEach((O, w) => x.push({
      laneId: O.id,
      x: I[w].x,
      y: I[w].y + (S ? O.station.row * jo : 0),
      width: r,
      height: i + (O.station.image ? jo : 0) + Math.max(1, u(w)) * o,
      column: O.station.column,
      row: O.station.row
    }));
  } else {
    let I = 0;
    for (let O = 0; O < t.lanes.length; O += v) {
      const w = t.lanes.slice(O, O + v), L = i + (Math.max(...w.map((P, J) => u(O + J))) + 1) * o;
      w.forEach((P, J) => x.push({ laneId: P.id, x: J * r, y: I, width: r, height: L, column: J, row: O / v })), I += L + Ya;
    }
  }
  return { places: x, width: Math.max(...x.map((I) => I.x + I.width)), height: Math.max(...x.map((I) => I.y + I.height)) };
}
function Hi(e, n, t = {}) {
  const r = t.captionFontSize ?? Math.max(11, (t.fontSize ?? bn.fontSize) - 1), o = Ri(e, n.laneId), { label: i, counter: d } = si(n.x, n.y, Math.max(40, Math.ceil(o.length * r * 0.6) + 24), En.width, Hs(r), Us(e));
  return { label: i, value: d };
}
function Va(e, n) {
  const { pitch: t, width: r, row: o, height: i, top: d } = En, u = n.origin ?? { x: 0, y: 0 }, f = !!e.lanes[0].station, { places: S } = Be(e, n), v = n.style ?? {}, x = v.textColor ?? bn.fontColor, I = v.borderColor ?? bn.borderColor, O = v.borderWidth ?? bn.borderWidth, w = v.cornerRadius ?? 0, L = v.fontSize ?? bn.fontSize, P = v.laneFontSize ?? L + 2, J = v.captionFontSize ?? Math.max(11, L - 1), l = [], b = /* @__PURE__ */ new Map(), A = Object.fromEntries(Object.entries({
    backgroundColor: v.backgroundColor,
    textColor: v.textColor,
    fontFamily: v.fontFamily,
    borderColor: v.borderColor,
    borderWidth: v.borderWidth,
    cornerRadius: v.cornerRadius
  }).filter(([, T]) => T !== void 0));
  A.backgroundColor && !A.borderColor && (A.borderColor = oi(A.backgroundColor) ?? Tr.borderColor);
  const C = (T) => {
    const _ = { options: {
      shapeHint: "rectangle",
      vectorPath: sn(T.width, T.height, w),
      foregroundColor: x,
      borderColor: I,
      borderWidth: O,
      ...v.fontFamily ? { fontFamily: v.fontFamily } : {},
      ...T
    }, relationships: { associations: [] } };
    return l.push(_), _;
  };
  if (e.lanes.forEach((T, _) => {
    const U = S[_], W = u.x + U.x, D = u.y + U.y, ce = T.station?.image;
    C({
      id: Sn(T.id),
      text: "",
      name: T.label,
      xPos: W + 2,
      yPos: D,
      width: t - 4,
      height: U.height,
      vectorPath: sn(t - 4, U.height, w ? w + 2 : 0),
      backgroundColor: f ? "#fcf9ed" : Vr(vn[_], 0.6),
      borderColor: f ? "#a8b5aa" : Vr(vn[_], 0.1),
      borderWidth: 1,
      ...f ? { borderStyle: "dashed" } : {}
    });
    const de = f ? null : Hi(e, U, v), ee = de?.label ?? { x: W + 8 - u.x, y: D + 6 - u.y, width: r, height: 58 }, _e = qs(T.label, P, ee.width - 16, ee.height - 8);
    C({
      id: Cn(T.id),
      text: _e.text,
      name: T.label,
      xPos: u.x + ee.x,
      yPos: u.y + ee.y,
      width: ee.width,
      height: ee.height,
      backgroundColor: vn[_],
      fontSize: _e.fontSize
    });
    const Mn = f ? "" : Ri(e, T.id), Pn = J, Q = de?.value ?? { x: W + 8 - u.x, y: D + 68 - u.y, width: r, height: 22 };
    C({
      id: Wo(T.id),
      text: Mn,
      name: T.label,
      xPos: u.x + Q.x,
      yPos: u.y + Q.y,
      width: Q.width,
      height: Q.height,
      vectorPath: sn(Q.width, Q.height, f ? 0 : Math.round(Q.height / 2)),
      backgroundColor: f ? "transparent" : qa(e, T.id) ? vn[_ % vn.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: Pn
    }), ce && l.push({ options: {
      id: _t(T.id),
      name: ce.alt,
      text: "",
      xPos: W + 8,
      yPos: D + d,
      width: r,
      height: zi,
      shapeHint: "rectangle",
      image: ce.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), e.cards.filter((oe) => oe.laneId === T.id).forEach((oe, Nn) => {
      const Oe = Pi(e, oe), Ge = f ? r - 20 : r, ie = f ? i - 6 : i, me = f && !oe.free, be = !me && !oe.look && !v.card && !v.plainCards ? { ...Tr, ...A } : v.card, ve = me ? {} : { ...be, ...oe.look }, fn = me ? w : be?.cornerRadius ?? w, xe = me || oe.look ? void 0 : be?.effect;
      b.set(He(oe.id), fn), C({
        id: He(oe.id),
        text: Oe,
        name: oe.label,
        xPos: W + (f ? 18 : 8),
        yPos: D + d + (ce ? jo : 0) + Nn * o,
        width: Ge,
        height: ie,
        ...fn !== w ? { vectorPath: sn(Ge, ie, fn) } : {},
        backgroundColor: me ? "#ffda75" : ve.backgroundColor ?? v.backgroundColor ?? bn.backgroundColor,
        ...ve.textColor ? { foregroundColor: ve.textColor } : {},
        ...ve.fontFamily ? { fontFamily: ve.fontFamily } : {},
        ...ve.borderColor ? { borderColor: ve.borderColor } : {},
        ...ve.borderWidth !== void 0 ? { borderWidth: ve.borderWidth } : {},
        ...xe ? { filters: { vect: xe } } : {},
        fontSize: Xr(Oe, ve.fontSize ?? L, Ge - 16, ie - 8)
      });
    });
  }), e.appearance) for (const { options: T } of l) {
    const _ = vs(e.appearance, T.id, {
      fill: T.backgroundColor,
      line: T.borderColor,
      lineWidth: T.borderWidth,
      fontSize: T.fontSize,
      height: T.height
    });
    _.height !== T.height && (T.vectorPath = sn(T.width, _.height, b.get(T.id) ?? v.card?.cornerRadius ?? w), _.fontSize = Xr(String(T.text ?? ""), _.fontSize ?? L, T.width - 16, _.height - 8)), Object.assign(T, { backgroundColor: _.fill, borderColor: _.line, borderWidth: _.lineWidth, fontSize: _.fontSize, height: _.height }, _.weight && { fontWeight: _.weight });
  }
  const M = new Map(l.map((T) => [T.options.id, T]));
  for (const T of e.lanes)
    T.station && (M.get(Sn(T.id)).relationships.associations = T.station.next.map((_) => ({
      id: T.id + "-to-" + _,
      parentId: Sn(T.id),
      childId: Sn(_),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const T of e.cards)
      for (const _ of T.dependsOn ?? []) {
        const U = He(_), W = He(T.id);
        M.get(U).relationships.associations.push({
          id: `dependency-${_.length}-${_}-${T.id}`,
          parentId: U,
          childId: W,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (Di(l, st(n.scope)), n.beside) {
    const T = new Set(n.beside), _ = new Set(l.map((D) => D.options.id)), U = /* @__PURE__ */ new Map();
    for (const D of [..._]) {
      if (!T.has(D)) continue;
      const ce = Bi(D, (de) => T.has(de) || _.has(de));
      _.add(ce), U.set(D, ce);
    }
    const W = (D) => U.get(D) ?? D;
    for (const D of l) {
      D.options.id = W(D.options.id);
      for (const ce of D.relationships.associations)
        ce.parentId = W(ce.parentId), ce.childId = W(ce.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: l };
}
function zl(e, n, t = {}) {
  return e.behaviour ? Ae().note(e, n, t) : null;
}
function Xa(e, n) {
  const t = X(e), r = st(n?.scope);
  if (n?.native) return Va(t, n);
  const { width: o, row: i, height: d, top: u } = En, f = [];
  function S(w, L, P, J, l, b) {
    f.push({ options: {
      id: w,
      text: L,
      name: L,
      xPos: P,
      yPos: J,
      width: o,
      height: l,
      shapeHint: "rectangle",
      backgroundColor: b,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: v } = ji(t), x = 152, I = x + 12, O = t.lanes.some((w) => w.station?.image);
  t.lanes.forEach((w, L) => {
    const P = v[L].x, J = v[L].y + (O ? (w.station?.row ?? 0) * I : 0), l = w.station?.image, b = t.kind === "release-plan" ? w.label + `
` + (w.capacity ? dn(t, w.id) + " / " + w.capacity + " points" : dn(t, w.id) + " points") : w.label;
    S(Cn(w.id), b, P, J, u - 12, vn[L]), l && f.push({ options: {
      id: _t(w.id),
      name: l.alt,
      text: "",
      xPos: P,
      yPos: J + u,
      width: o,
      height: x,
      shapeHint: "rectangle",
      image: l.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), t.cards.filter((A) => A.laneId === w.id).forEach((A, C) => S(He(A.id), Pi(t, A), P, J + u + (l ? I : 0) + C * i, d, "#fffdf6"));
  });
  for (const w of t.lanes) {
    if (!w.station) continue;
    const L = f.find((P) => P.options.id === Cn(w.id));
    L.relationships.associations = w.station.next.map((P) => ({ id: w.id + "-to-" + P, parentId: L.options.id, childId: Cn(P), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), L.options.text = w.label + `
` + w.station.outcome, L.options.fontSize = 13;
  }
  if (t.kind === "release-plan") {
    const w = new Map(f.map((L) => [L.options.id, L]));
    for (const L of t.cards)
      for (const P of L.dependsOn ?? []) {
        const J = He(P), l = He(L.id);
        w.get(J).relationships.associations.push({
          id: `dependency-${P.length}-${P}-${L.id}`,
          parentId: J,
          childId: l,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return Di(f, r), { options: { name: t.title }, shareId: "", nodes: f };
}
function Qa(e, n = {}, t) {
  const r = X(e), o = n.narrow ? void 0 : n.width;
  if (re(r)) {
    if (!t) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: u, height: f } = t.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(u, o ?? 0), height: f };
  }
  const { width: i, height: d } = Be(r, {});
  return { width: Math.max(qo * En.pitch, i), height: d };
}
function el(e, n, t = 1, r = 32) {
  let o = e.x;
  const i = n.filter((d) => [d.x, d.y, d.width, d.height].every(Number.isFinite));
  for (let d = 0; d <= i.length; d++) {
    const u = i.find((f) => o < f.x + f.width + r && o + e.width > f.x - r && e.y < f.y + f.height + r && e.y + e.height > f.y - r);
    if (!u) break;
    o = t > 0 ? u.x + u.width + r : u.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const Hl = {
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
}, Fo = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], Zo = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function Gl() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: Fo.map(({ id: e, who: n, quote: t }) => ({ id: e, label: n + " · " + t, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: Fo.map(({ id: e, action: n, signal: t }) => ({ id: "test-" + e, label: n, cardId: e, laneId: "prototype", whenPresent: t, whenAbsent: "Still in the interview notes." }))
  };
}
function Ul() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...Zo.map(({ id: e, label: n, rate: t }) => ({ id: e, label: n + " · " + t }))],
    cards: ["First", "Second", "Third"].map((e, n) => ({ id: "fund-" + n, label: e + " $200", laneId: n === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function un(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const n = e.experience.kind, t = n === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...Zo.map((r) => r.id)];
  if (!(e.lanes.length !== t.length || !e.lanes.every((r) => t.includes(r.id))) && !(n === "customer-interviews" && (!e.cards.every((r) => Fo.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return n;
}
function nl(e, n, t) {
  const r = un(e), o = e.cards.find((d) => d.id === n);
  if (!r || !o || o.laneId === t) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (t !== "prototype") return null;
    const d = e.cards.find((u) => u.laneId === t);
    if (d) {
      if (!Rt(e, d).some((u) => u.id === "interviews")) return null;
      i = Po(e, d.id, "interviews");
    }
  }
  return Rt(i, o).some((d) => d.id === t) ? Po(i, n, t) : null;
}
function tl(e, n) {
  if (un(e) !== "experiment-budget") return null;
  const t = Zo.find((i) => i.id === n), r = e.cards.filter((i) => i.laneId === n).length, o = r * (t?.per ?? 0);
  return { amount: r * 200, description: t ? o + " " + (o === 1 ? t.single : t.unit) : "unallocated" };
}
export {
  la as CHROME_CHIPS_MAX_SCALE,
  ui as CHROME_MAX_SCALE,
  Tr as DEFAULT_CARD_LOOK,
  bn as DEFAULT_NOTE_STYLE,
  aa as DRAFT_TAG,
  Bs as H,
  co as L,
  kl as PLAIN_CARD_FILL,
  ei as WORKSHOP_BOARD_KINDS,
  At as WorkshopReferenceError,
  xn as a,
  Yr as addWorkshopBranch,
  Ja as addWorkshopCard,
  Ka as addWorkshopLane,
  fl as appearanceChips,
  ul as appearanceEditsBetween,
  ks as appearanceKeys,
  vs as appearanceLook,
  On as appearancePalette,
  Tt as appearanceQuadrants,
  $e as applyWorkshopEdits,
  Tl as attachWorkshop,
  Rt as availableLanes,
  Zn as b,
  zl as behaviourNote,
  Je as blend,
  Nr as boardBadgeShapes,
  So as boardChromeBox,
  da as boardChromeLabel,
  fi as boardChromeLayout,
  Pr as boardChromeShapes,
  Ol as boardChromeStyles,
  zo as boardLegend,
  xa as businessBoardKinds,
  re as businessKind,
  bl as c,
  Zs as canHangPanel,
  oi as cardEdge,
  Zo as channels,
  js as checkWorkshopReplacement,
  we as chromeInk,
  Ao as chromeScaleAt,
  Ct as chromeTagScaleAt,
  Os as countWord,
  ta as createBoardLayer,
  Ul as createBudgetWorkshop,
  Gl as createInterviewWorkshop,
  jl as createLaneWorkshop,
  Fl as createWorkshopMap,
  Ml as decodeWorkshopFragment,
  Cl as describeFocusDarkroom,
  yl as describeWorkshopEdits,
  El as encodeWorkshopFragment,
  qs as f,
  ll as handoffSummary,
  Il as hangGalleryPanel,
  Hl as industrialWorkshop,
  Sl as initialFocusDarkroom,
  Fo as interviews,
  $s as isRuleEdit,
  Us as l,
  vn as laneColors,
  In as layerInk,
  an as listed,
  wt as listeningRoom,
  cl as listeningRoomCaption,
  nt as maxCardWeight,
  Ai as maxWorkshopCards,
  Ln as maxWorkshopLines,
  vl as moonGallery,
  Po as moveWorkshopCard,
  gl as named,
  it as nextWorkshopId,
  Dl as nightTransfer,
  Al as normalizeFocusDarkroom,
  dl as normalizeListeningRoom,
  xl as normalizeMoonGallery,
  il as normalizeOfflineHandoff,
  rl as offlineHandoff,
  nl as planStartupMove,
  Ls as pointing,
  li as printFields,
  Ks as r,
  ys as readAppearance,
  Ll as registerRuleControls,
  wl as registerRulebook,
  pl as registerWorkshopRules,
  dn as releaseLoad,
  hl as releasePlan,
  An as renderLayerShapes,
  al as resolveHandoff,
  Ta as resolveWorkshopSignals,
  sl as reviewHandoff,
  sn as roundedBox,
  Ae as rulebook,
  Ss as rulebookLoaded,
  N as said,
  un as startupExperienceKind,
  Do as unquoted,
  X as validateWorkshop,
  xs as withAppearance,
  Et as workshopBoardKind,
  st as workshopBoardScope,
  tl as workshopBudgetResult,
  ln as workshopCandidate,
  qr as workshopCardAsNote,
  Ot as workshopCardAsNoteRefusal,
  Dt as workshopCardLabelOf,
  Ha as workshopCardLines,
  xi as workshopCardLookOf,
  Ro as workshopCardNoteText,
  Ur as workshopCardNoteWords,
  Pi as workshopCardText,
  ai as workshopCardWeight,
  Hr as workshopDestinations,
  bo as workshopEditKinds,
  yo as workshopFinder,
  el as workshopFreeSpot,
  Ra as workshopFreshOverride,
  Rl as workshopHardLimit,
  Pl as workshopHasMarks,
  zr as workshopKeepsLink,
  Eo as workshopKeepsPicture,
  Ri as workshopLaneCaption,
  qa as workshopLaneFull,
  Hi as workshopLaneHeader,
  Xe as workshopLaneHeld,
  _l as workshopLaneOverridden,
  Be as workshopLanePlaces,
  Ye as workshopLaneSpoken,
  xo as workshopLaneWeight,
  En as workshopLayout,
  Js as workshopLean,
  et as workshopLineRefusal,
  go as workshopLinesOf,
  Ga as workshopLinesSentence,
  cn as workshopNewCardName,
  _i as workshopNewLine,
  te as workshopNodeIds,
  Qn as workshopNoteCandidate,
  ki as workshopNoteIdOf,
  rn as workshopNoteRefusal,
  ot as workshopOverrideCandidate,
  No as workshopOverrideLine,
  Wa as workshopOverrideMark,
  Nl as workshopOverrideUndone,
  ji as workshopPositions,
  Uo as workshopPresentationLanes,
  $l as workshopPresentationScenes,
  Ps as workshopReferences,
  ze as workshopRefusal,
  kn as workshopRenamedLines,
  Qa as workshopReserve,
  Cr as workshopRuleSchema,
  Se as workshopRules,
  ml as workshopRulesLoaded,
  Bl as workshopScopedId,
  Na as workshopShedMark,
  Wl as workshopStampOverrides,
  Bi as workshopStandInId,
  Fa as workshopTakesLines,
  wo as workshopTakesNotes,
  Xa as workshopToSlate,
  Ys as workshopWeightOf,
  Lt as workshopWithLine,
  Ua as workshopWithoutCardLines,
  Kr as workshopWithoutLine
};
