import { N as ro, D as bn } from "./NoteDefaults-BjVBa8YH.mjs";
const Ya = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function Za(e) {
  if (!e || typeof e != "object") return null;
  const { kind: n, version: t, stage: r, choice: o, fieldNote: i, deskNote: d, fallback: u } = e, f = (S) => typeof S == "string" && S.trim().length > 0 && S.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(S);
  return n !== "offline-handoff" || t !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !f(i) || !f(d) || !f(u) ? null : { kind: n, version: t, stage: r, choice: o, fieldNote: i.trim(), deskNote: d.trim(), fallback: u.trim() };
}
function Va(e) {
  return { ...e, stage: "review", choice: null };
}
function Xa(e, n) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: n } : e;
}
function Qa(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const mt = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function el(e) {
  if (!e || typeof e != "object") return null;
  const { kind: n, version: t, mix: r, leftLabel: o, rightLabel: i } = e, d = (u) => typeof u == "string" && u.trim().length > 0 && u.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(u);
  return n !== "listening-room" || t !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !d(o) || !d(i) ? null : { kind: n, version: t, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function nl({ mix: e, leftLabel: n, rightLabel: t }) {
  return e < 0.32 ? n === mt.leftLabel ? "Rain ticks on the copper roof." : "You hear " + n + "." : e > 0.68 ? t === mt.rightLabel ? "Glass chimes ring, then fade." : "You hear " + t + "." : n === mt.leftLabel && t === mt.rightLabel ? "Rain and glass chimes overlap." : n + " and " + t + " overlap.";
}
const Ln = {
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
}, Ot = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, fs = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function hs(e, n) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const t = e, r = {};
  for (const [o, i] of Object.entries(fs))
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
        if (typeof d != "string" || !Ln[d]) throw new Error("Use a color such as " + Object.keys(Ln).slice(0, 4).join(", ") + ".");
        o[i] = d;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function ps(e) {
  return [...e.lanes.map((n) => n.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(Ot) : []];
}
const ms = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function Je(e, n) {
  if (!ms(e)) return e;
  const t = n > 0 ? 255 : 0, r = Math.abs(n), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + t * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function ws(e, n, t) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(n);
  if (!r) return t;
  const o = e, [, i, d] = r, u = { ...t }, f = o.colors?.[d] && Ln[o.colors[d]];
  return i === "column" ? (f ? (u.fill = Je(f, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), u.line = Je(f, -0.25)) : o.fill && (u.fill = Je(u.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (u.lineWidth = 3, u.line = Je(u.line ?? u.fill, -0.45)), o.borders === "subtle" && (u.lineWidth = 1, u.line = Je(u.line, 0.6)), o.lines && (u.lineWidth = Math.max(2, u.lineWidth ?? 1), u.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(d) ? (f && i === "lane" && (u.fill = f), o.headers === "strong" && (u.weight = "bold", i === "lane" && (u.fill = Je(u.fill, -0.12), u.lineWidth = 2, u.line = Je(u.fill, -0.4))), o.headers === "subtle" && i === "lane" && (u.fill = Je(u.fill, 0.5), u.lineWidth = 0), o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3)))) : i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
}
const kr = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function gs(e, n, t) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...n };
  n.emphasis && (o.borders ?? (o.borders = n.emphasis), o.headers ?? (o.headers = n.emphasis), o.fill ?? (o.fill = n.emphasis === "subtle" ? "soft" : n.emphasis));
  const i = [];
  for (const k of Object.keys(kr)) {
    const C = o[k];
    C !== void 0 && (i.push(kr[k][String(C)]), C === "normal" || C === !1 ? delete r[k] : r[k] = C);
  }
  const d = r.colors;
  n.color !== void 0 && t && (n.color === "none" ? (delete d[t.key], i.push(t.label + " in its own color")) : (d[t.key] = n.color, i.push(t.label + " in " + n.color))), Object.keys(d).length || delete r.colors;
  const u = JSON.stringify(e.appearance ?? {}), f = Object.keys(r).length ? r : void 0, S = JSON.stringify(f ?? {}) !== u, b = { ...e, appearance: f };
  f || delete b.appearance;
  const x = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: b, changed: S, said: S ? "The board now has " + x + "." : "The board already has " + x + "." };
}
function tl(e, n) {
  const t = e.appearance ?? {}, r = n.appearance ?? {}, o = {};
  for (const d of ["borders", "headers", "headerSize", "fill", "density"]) t[d] !== r[d] && (o[d] = r[d] ?? "normal");
  !!t.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const d of /* @__PURE__ */ new Set([...Object.keys(t.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    t.colors?.[d] !== r.colors?.[d] && i.push({ kind: "set_appearance", lane: { id: d }, color: r.colors?.[d] ?? "none" });
  return i;
}
function ol(e, n) {
  const t = e.appearance ?? {}, r = t.borders === "strong" && t.headers === "strong", o = (d, u, f, S, b) => ({ id: "look:" + d, label: u, on: f, said: S + ". " + u + " now.", edit: { kind: "set_appearance", ...b } }), i = Object.keys(Ln);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", t.density ? "Cards: compact" : "Cards: roomy", !!t.density, t.density ? "Roomy cards" : "Compact cards", { density: t.density ? "normal" : "compact" }),
      o("lines", t.lines ? "Lines: on" : "Lines: off", !!t.lines, t.lines ? "No grid lines" : "Grid lines", { lines: !t.lines })
    ],
    swatches: n.flatMap((d) => {
      const u = e.lanes.find((b) => b.id === d)?.label ?? Ot[d], f = t.colors?.[d], S = i[i.indexOf(f) + 1];
      return u && (e.nest?.layout !== "matrix" || Ot[d]) ? [{
        key: d,
        now: f ?? null,
        swatch: f ? Ln[f] : "#ffffff",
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
function ys(e) {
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
function ot(e, n, t) {
  if (t === n.laneId) return e;
  const r = new Map(e.lanes.map((x, k) => [x.id, k])), o = r.get(t);
  if (o === void 0) return null;
  const i = o < r.get(n.laneId), d = /* @__PURE__ */ new Set([n.id]), u = [n];
  for (; u.length; ) {
    const x = u.pop();
    for (const k of e.cards) {
      if (d.has(k.id)) continue;
      const C = r.get(k.laneId);
      (i ? C > o && x.dependsOn?.includes(k.id) : C < o && k.dependsOn?.includes(x.id)) && (d.add(k.id), u.push(k));
    }
  }
  if (e.cards.filter((x) => d.has(x.id)).some((x) => x.allowedLaneIds && !x.allowedLaneIds.includes(t))) return null;
  const S = { ...e, cards: e.cards.map((x) => d.has(x.id) ? { ...x, laneId: t } : x) }, b = e.lanes[o].capacity;
  return b !== void 0 && dn(S, t) > b ? null : S;
}
const rl = {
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
}, Rt = /* @__PURE__ */ new Map(), ks = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet" };
function il(e) {
  Rt.set(e.kind, e);
}
function sl(e) {
  return typeof e == "string" && Rt.has(e);
}
function cn(e, n) {
  const t = e.kind && e.kind !== "release-plan" ? Rt.get(e.kind) : void 0;
  return t ? "New " + t.newCard(e, n) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Se(e) {
  const n = Rt.get(e);
  if (!n) throw new Error(`The ${ks[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return n;
}
let $t = null;
function al(e) {
  $t = e;
}
function bs() {
  return $t !== null;
}
function Ae() {
  if (!$t) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return $t;
}
const P = (e) => "“" + e.replace(/[“”]/g, '"') + "”", an = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], br = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Wo = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), jo = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), ll = (e) => Wo(jo(e)), vs = [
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
], xs = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : vs.indexOf(e.toLowerCase()), Is = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function Jr(e, n) {
  const t = /* @__PURE__ */ new Set(), r = (o) => {
    const i = Wo(o);
    i && t.add(i);
  };
  r(e), r(jo(e));
  for (const o of [...t]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...t]) r(o.replace(new RegExp("^(?:" + n + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...t]) r(o.replace(new RegExp("\\s+(?:" + n + ")$", "i"), ""));
  return [...t];
}
const io = "[^\\p{L}\\p{N}]", vr = [
  (e, n) => e === n,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, n) => e.startsWith(n + " · "),
  (e, n) => n.length > 1 && new RegExp("^" + br(n) + "(?:$|" + io + ")", "u").test(e),
  (e, n) => n.length > 2 && new RegExp("(?:^|" + io + ")" + br(n) + "(?:$|" + io + ")", "u").test(e)
], xr = ["first", "second", "third", "fourth", "fifth"];
function As(e, n, t) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + xr.join("|") + "|last)\\s+(?:" + t + ")|(?:" + t + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Wo(jo(n)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? xr.indexOf(o) : xs(o) - 1;
  return e[i] ?? null;
}
function so(e, n, t, r, o) {
  const i = Jr(n, t);
  if (i.some((u) => Is.test(u))) {
    const u = r && e.find((f) => f.id === r);
    return u ? { item: u, rank: 0 } : { pointing: !0 };
  }
  for (const u of i) {
    if (!u.startsWith("@")) continue;
    const f = e.find((S) => S.id === u.slice(1));
    if (f) return { item: f, rank: 0 };
  }
  for (const [u, f] of vr.entries())
    for (const S of i) {
      const b = e.filter((x) => f(x.label.toLowerCase(), S.toLowerCase()));
      if (b.length === 1) return { item: b[0], rank: u };
      if (b.length > 1) return { several: b };
    }
  const d = o ? As(e, n, t) : null;
  return d ? { item: d, rank: vr.length } : {};
}
class It extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(n, t, r = []) {
    super(n), this.reason = t, this.candidates = r;
  }
}
function go(e, n, t, r, o = !1) {
  return { find: (f) => {
    const S = so(e, f, n, r, o);
    if (S.item) return S.item;
    const b = Jr(f, n), x = b[b.length - 1];
    if (S.pointing) throw new It("Select a " + t + " on the canvas first, or use its name.", "no-selection");
    if (S.several) {
      const C = [...new Set(S.several.map((v) => v.label))];
      throw new It(C.length === 1 ? S.several.length + " " + t + "s are called " + P(C[0]) + ". Select the one you mean on the canvas and say “this " + t + "”." : "More than one " + t + " matches " + P(x) + ": " + an(C.slice(0, 6).map(P)) + ". Use the whole name.", "ambiguous", S.several.map((v) => v.id));
    }
    const k = e.map((C) => C.label);
    throw new It("There is no " + t + " called " + P(x) + " here." + (k.length && k.length <= 6 ? " The " + t + "s are " + an(k.map(P)) + "." : k.length ? "" : " There are no " + t + "s yet."), "unknown", e.map((C) => C.id));
  }, attempt: (f) => so(e, f, n, r, o).item ?? null, rank: (f) => so(e, f, n, r, o).rank ?? 1 / 0 };
}
const Yr = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"], Ne = [...Yr], yn = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], Zr = Yr.slice(5);
function Tt(e) {
  if (e.lanes[0]?.station) return "map";
  const n = oe(e);
  return n || (e.kind === "release-plan" ? "release-plan" : un(e) ?? "lanes");
}
const G = {
  releaseLanes: "A release plan keeps the releases it came with. You can rename them and set how many points each holds.",
  releaseOrder: "A release plan keeps its releases in the order they came in: that order says which release is earlier. You can rename them and set how many points each holds.",
  releaseCards: "A release plan keeps the features it came with. You can rename them, move them and set their points.",
  keepsLanes: "This workshop keeps the lanes it came with. You can rename them, and rename and move its cards.",
  keepsOrder: "This workshop keeps its lanes in the order they came in. You can rename them, and rename and move its cards.",
  keepsCards: "This workshop keeps the cards it came with. You can rename them and move them between its lanes.",
  notPoints: "This workshop counts cards, not points. You can set how many cards a lane holds.",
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
}, yo = {
  "launch-plan": G.launchLanes,
  pipeline: G.pipelineLanes,
  budget: G.budgetLanes,
  "hiring-plan": G.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, me = (e, n) => Object.fromEntries(Ne.filter((t) => !e.includes(t)).map((t) => [t, n])), he = (e, n, t = !1) => ({ type: "text", max: e, about: n, ...t && { optional: t } }), se = (e, n = !1) => ({ type: "ref", of: "lane", about: e, ...n && { optional: n } }), le = (e) => ({ type: "ref", of: "card", about: e }), ao = (e) => ({ map: e }), Fe = me(["map"], G.notMap), Me = (e, n = 1e9, t = 0, r = !1) => ({ type: "integer", min: t, max: n, about: e, ...r && { optional: r } }), ko = [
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
    fields: { lane: se("The lane or step."), label: he(80, "The new name, 1 to 80 characters of plain text.") },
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
    refusals: { "release-plan": G.releaseLanes, "customer-interviews": G.keepsLanes, "experiment-budget": G.keepsLanes, map: G.mapAddLane, ...yo }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: se("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": G.releaseLanes, "customer-interviews": G.keepsLanes, "experiment-budget": G.keepsLanes, ...yo }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: se("The lane or step it starts in."),
      label: he(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: Me("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: Me("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: Me("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...Zr],
    refusals: { "release-plan": G.releaseCards, "customer-interviews": G.keepsCards }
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
      lane: se("Where it goes."),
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
    fields: { lane: se("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: Ne.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": G.launchLanes, budget: G.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: le("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: yn,
    refusals: { ...ao(G.mapCardLanes), ...me([...yn, "map"], G.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points.",
    intent: !1,
    fields: { card: le("The feature."), points: { type: "integer", min: 1, max: 24, about: "Its points." } },
    boards: ["release-plan"],
    refusals: { ...me(["release-plan"], G.notPoints), map: G.mapPoints }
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
    refusals: { ...me(["release-plan"], G.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: le("The card."),
      lane: se("The lane."),
      whenPresent: he(160, "What it says when the card is there."),
      whenAbsent: he(160, "What it says otherwise."),
      label: he(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: yn,
    refusals: { ...ao(G.mapOutcome), ...me([...yn, "map"], G.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: le("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: yn,
    refusals: { ...ao(G.mapOutcome), ...me([...yn, "map"], G.businessCards) }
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
    fields: { lane: se("The lane or step."), before: se("Present it just before this one.", !0), after: se("Present it just after this one.", !0) },
    boards: Ne,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: se("The step it follows."), label: he(80, "The new step’s name."), outcome: he(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: se("The step it goes in front of."),
      from: se("Only the path from this step is taken over.", !0),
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
    fields: { from: se("Where the path starts."), to: se("Where it leads.") },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: se("Where the path starts."), to: se("Where it leads.") },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: se("The step."), outcome: he(160, "What it says.") },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: se("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: se("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: se("The step."), alt: he(240, "What the picture shows.") },
    boards: ["map"],
    refusals: Fe
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: le("The card the line starts at."), to: le("The card it points to."), label: he(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: wt()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: le("One card."), to: le("The other card.") },
    boards: ["lanes"],
    refusals: wt()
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
    refusals: wt()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: le("The card."), note: he(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: wt()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: le("The task."),
      duration: Me("Its days, 1 to 60.", 60, 1, !0),
      lag: Me("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: me(["launch-plan"], G.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: le("The task that waits."), waitsOn: le("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: me(["launch-plan"], G.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: le("The task that waits."), waitsOn: le("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: me(["launch-plan"], G.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: Me("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: me(["launch-plan"], G.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: le("The deal or line item."), amount: Me("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: me(["pipeline", "budget"], G.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: Me("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: me(["pipeline"], G.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: se("The team giving."), to: se("The team receiving."), amount: Me("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: me(["budget"], G.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: Me("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: me(["budget"], G.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: me(["lanes", "pipeline"], G.noRules)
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
    refusals: me(["lanes", "pipeline"], G.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: he(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: me(["lanes", "pipeline"], G.noRules) },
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
      lane: se("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: on([...Object.keys(Ln), "none"], "With lane: its color, or none for its own.")
    },
    boards: Ne,
    refusals: {}
  }
];
function on(e, n) {
  return { type: "choice", values: e, optional: !0, about: n };
}
function wt() {
  return { ...me(["lanes"], G.businessLines), "release-plan": G.lines, "customer-interviews": G.lines, "experiment-budget": G.lines, map: G.lines };
}
const Ss = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", Ir = { kinds: ["capacity", "path", "gate", "bin"], keys: {} }, Cs = (e, n) => typeof e == "number" ? e : (n && e[n]) ?? e.default;
function Ls(e, n) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: Cs(e.max, n) }, e.nullable), description: e.about };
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
        kind: { enum: Ir.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: t,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: t,
        to: { type: "array", items: t, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: t,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: t,
        ...Ir.keys
      }, description: e.about };
  }
}
const Vr = (e) => "optional" in e && e.optional === !0;
function dl(e) {
  const n = e ? Tt(X(e)) : void 0;
  return ko.map((t) => {
    const r = Object.entries(t.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: t.summary,
      required: ["kind", ...r.filter(([, d]) => !Vr(d)).map(([d]) => d)],
      properties: { kind: { const: t.kind }, ...Object.fromEntries(r.map(([d, u]) => [d, Ls(u, n)])) }
    }, i = { kind: t.kind, summary: t.summary, intent: t.intent, boards: [...t.boards], schema: o };
    return n && (i.accepted = t.boards.includes(n), i.accepted || (i.refusal = t.refusals[n])), i;
  });
}
const gt = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function Os(e, n) {
  const t = !!e.lanes[0]?.station, r = go(e.lanes, t ? gt.step : gt.lane, t ? "step" : "lane", n?.kind === "lane" ? n.id : void 0, !0), o = go(e.cards, t ? gt.token : gt.card, t ? "token" : "card", n?.kind === "card" ? n.id : void 0);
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
function Et(e, n) {
  return n === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function V(e, n, t = null, r) {
  try {
    return X(e);
  } catch (o) {
    throw new B(Et(o instanceof Error ? o.message : String(o), n), "refused", t, r);
  }
}
function $s(e, n) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(n.fields, r)) return n.kind + " does not take " + r + ".";
  const t = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(n.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (Vr(o)) continue;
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
function Ts(e, n, t, r, o) {
  const i = structuredClone(e), d = t === "map", u = t === "release-plan", f = Os(i, r), S = { lane: d ? "step" : "lane", card: d ? "token" : "card" };
  function b(c, I, A, L, M = null) {
    if (typeof A == "object") {
      const N = c.find((U) => U.id === A.id);
      if (!N) throw new B("That " + L + " is no longer on the workshop.", "gone", M);
      return N;
    }
    const $ = c.find((N) => N.id === A);
    if ($) return $;
    try {
      return I.find(A);
    } catch (N) {
      if (!(N instanceof It)) throw N;
      const U = N.reason === "ambiguous" ? "ambiguous_reference" : N.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new B(N.message, U, M, void 0, N.candidates.length ? N.candidates : void 0);
    }
  }
  const x = (c, I = null) => b(i.lanes, f.lanes, c, "lane", I), k = (c, I = null) => b(i.cards, f.cards, c, "card", I), C = (c) => {
    try {
      return x(c);
    } catch {
      return null;
    }
  }, v = (c, I, A = {}, L = !0) => ({ board: c, said: I, changed: L, ...A }), O = (c) => Xe(i, c), F = (c) => d ? "The presentation opens with " + P(c[0].label) + "." : "The presentation now runs " + c.map((I) => P(I.label)).join(", then ") + ".";
  if (n.kind === "add_rule" || n.kind === "set_rule" || n.kind === "remove_rule")
    return Ae().edit(i, n, o, {
      lane: (c) => x(c),
      card: (c) => k(c),
      done: (c, I, A) => v(c, I, A),
      refuse: (c, I = {}) => {
        throw new B(c, I.code ?? "refused", I.laneId ?? null, I.cardId);
      }
    });
  if (n.kind === "set_appearance") {
    const { kind: c, lane: I, ...A } = n;
    if (!Object.keys(A).length) throw new B("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (A.color === void 0 != (I === void 0)) throw new B("A color is for one column: name the column and the color.", "invalid_edit");
    let L;
    if (I !== void 0) {
      const $ = typeof I == "string" ? I.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", N = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(Ot).find(([R, D]) => (typeof I == "object" ? I.id : $) === R || $ === R.slice(2) || $ === D.toLowerCase()) : void 0, U = N ? null : x(I);
      L = N ? { key: N[0], label: N[1] } : { key: U.id, label: U.label };
    }
    const M = gs(i, A, L);
    return v(M.board, M.said, L && !L.key.startsWith("q-") ? { laneId: L.key } : {}, M.changed);
  }
  if (Zr.includes(t)) {
    n.kind === "add_card" && Ar(n, t, x(n.lane).id);
    const c = {
      card: (A) => k(A),
      lane: (A) => x(A),
      refuse: (A, L = {}) => {
        throw new B(A, L.code ?? "refused", L.laneId ?? null, L.cardId, void 0, L.limits);
      },
      settle: (A, L = null, M) => V(A, t, L, M),
      done: (A, L, M) => v(A, L, M),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, I = Se(t).edit(i, n, c);
    if (I) return I;
  }
  switch (n.kind) {
    case "rename_workshop": {
      i.title = n.title;
      const c = V(i, t);
      return v(c, "Renamed the " + (d ? "map" : "workshop") + " to " + P(c.title) + ".");
    }
    case "rename_lane": {
      const c = x(n.lane), I = c.label;
      c.label = n.label;
      const A = V(i, t, c.id);
      return v(A, "Renamed " + P(I) + " to " + P(A.lanes.find((L) => L.id === c.id).label) + ".", { laneId: c.id });
    }
    case "rename_card": {
      const c = k(n.card), I = c.label;
      c.label = n.label;
      const A = V(i, t, c.laneId, c.id);
      return v(A, "Renamed " + P(I) + " to " + P(A.cards.find((L) => L.id === c.id).label) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new B("A workshop can have up to five lanes. Remove one first.", "refused");
      if (n.capacity !== void 0 && (!Number.isInteger(n.capacity) || n.capacity < 1 || n.capacity > 24))
        throw new B("A lane can hold from 1 to 24 cards.", "refused");
      let c;
      try {
        c = ja(i, { label: n.label, ...n.capacity !== void 0 && { capacity: n.capacity } });
      } catch (A) {
        throw new B(Et(A.message, t), "refused");
      }
      const I = c.lanes[c.lanes.length - 1];
      return v(c, "Added the lane " + P(I.label) + ".", { laneId: I.id });
    }
    case "remove_lane": {
      const c = x(n.lane), I = i.cards.filter((A) => A.laneId === c.id);
      if (d) {
        if (I.length) throw new B(P(I[0].label) + " is at " + P(c.label) + ". Move it to another step first.", "refused", c.id);
        if (i.lanes.length <= 2) throw new B("A map needs at least two steps.", "refused", c.id);
      } else {
        if (I.length) throw new B(P(c.label) + " holds " + I.length + (I.length === 1 ? " card" : " cards") + ". Move or remove " + (I.length === 1 ? "it" : "them") + " first.", "refused", c.id);
        if (i.lanes.length <= 2) throw new B("A workshop needs at least two columns.", "refused", c.id);
      }
      i.lanes = i.lanes.filter((A) => A !== c);
      for (const A of i.lanes) A.station && (A.station.next = A.station.next.filter((L) => L !== c.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((A) => A !== c.id));
      for (const A of i.cards) A.allowedLaneIds && (A.allowedLaneIds = A.allowedLaneIds.filter((L) => L !== c.id));
      return yt(i, (A) => A.laneId === c.id), i.behaviour && (i.behaviour = Ae().dropLane(i.behaviour, c.id)), v(V(i, t), "Removed the " + S.lane + " " + P(c.label) + ".", { laneId: c.id });
    }
    case "add_card": {
      const c = x(n.lane);
      if (d) {
        if (n.allowedLanes !== void 0) throw new B(G.mapCardLanes, "not_on_this_board", c.id);
        if (n.free) {
          if (i.cards.length >= 24) throw new B("A workshop can have up to 24 cards. Remove one first.", "refused", c.id);
          const R = rt(i, "card");
          i.cards.push({ id: R, label: Ft(n.label?.trim() || cn(i)), laneId: c.id, free: !0 });
          const D = V(i, t, c.id);
          return v(D, "Added " + P(D.cards.find((ce) => ce.id === R).label) + " to " + P(c.label) + ".", { laneId: c.id, cardId: R });
        }
        let M = n.label;
        if (M === void 0) {
          let R = i.cards.length + 1;
          for (; i.cards.some((D) => D.label === "Token " + R); ) R++;
          M = "Token " + R;
        }
        const $ = new Set([...i.lanes, ...i.cards].map((R) => R.id));
        let N = 1;
        for (; $.has("token-" + N); ) N++;
        i.cards.push({ id: "token-" + N, label: M, laneId: c.id });
        const U = V(i, t, c.id);
        return v(U, "Added " + P(U.cards[U.cards.length - 1].label) + " at " + P(c.label) + ".", { laneId: c.id, cardId: "token-" + N });
      }
      if (Ar(n, t, c.id), i.cards.length >= 24) throw new B("A workshop can have up to 24 cards. Remove one first.", "refused", c.id);
      if (c.capacity !== void 0 && O(c.id) >= c.capacity)
        throw new B(P(c.label) + " is full: it holds " + c.capacity + (c.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", c.id);
      const I = n.allowedLanes && [...new Set(n.allowedLanes.map((M) => x(M).id))];
      let A;
      try {
        A = Fa(i, c.id, { label: n.label?.trim() || cn(i), ...I && { allowedLaneIds: I } });
      } catch (M) {
        throw new B(Et(M.message, t), "refused", c.id);
      }
      const L = A.cards[A.cards.length - 1];
      return v(A, "Added " + (L.label ? P(L.label) : "an empty card") + " to " + P(c.label) + ".", { laneId: c.id, cardId: L.id });
    }
    case "remove_card": {
      const c = k(n.card);
      if (d && !c.free && i.cards.filter((I) => !I.free).length === 1) throw new B("A map needs at least one token.", "refused", c.laneId, c.id);
      if (u && i.cards.length === 1) throw new B("A release plan needs at least one feature.", "refused", c.laneId, c.id);
      if (t === "launch-plan" && i.cards.length === 1) throw new B("A launch plan needs at least one task.", "refused", c.laneId, c.id);
      i.cards = i.cards.filter((I) => I !== c);
      for (const I of i.cards)
        I.dependsOn?.includes(c.id) && (I.dependsOn = I.dependsOn.filter((A) => A !== c.id), I.dependsOn.length || delete I.dependsOn);
      return yt(i, (I) => I.cardId === c.id), v(V(Ra(i, c.id), t, c.laneId), "Removed the " + S.card + " " + P(c.label) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "move_card": {
      const c = typeof n.lane == "object" ? i.lanes.find((L) => L.id === n.lane.id) ?? null : C(n.lane), I = k(n.card, c?.id ?? null), A = x(n.lane, I.laneId);
      return J(I, A, n.override === !0);
    }
    case "advance_card": {
      const c = k(n.card), I = i.lanes.find((L) => L.id === c.laneId), A = I.station.next.map((L) => i.lanes.find((M) => M.id === L)).filter((L) => !!L);
      if (!A.length) throw new B(P(c.label) + " is at " + P(I.label) + ", and no path leads on from there.", "refused", I.id, c.id);
      if (A.length > 1)
        throw new B("From " + P(I.label) + " the path goes to " + A.map((L) => P(L.label)).join(" or ") + ". Say which, such as “Move " + c.label + " to " + A[0].label + "”.", "refused", I.id, c.id);
      return J(c, A[0]);
    }
    case "set_lane_capacity": {
      const c = x(n.lane), I = i.behaviour && Ae().setLimit(i, c.id, n.capacity, o);
      if (typeof I == "string") throw new B(I, "refused", c.id);
      if (I) return v(I, P(c.label) + (n.capacity === null ? " now holds any number of cards." : " now holds up to " + n.capacity + " cards."), { laneId: c.id });
      const A = d ? "token" : u ? "point" : "card";
      if (n.capacity === null)
        return delete c.capacity, v(V(i, t, c.id), d ? "Removed the limit at " + P(c.label) + "." : P(c.label) + " now holds any number of " + A + "s.", { laneId: c.id });
      const L = u ? 576 : 24;
      if (!Number.isInteger(n.capacity) || n.capacity < 1 || n.capacity > L)
        throw new B((d ? "A step" : "A lane") + " can hold from 1 to " + L + " " + A + "s.", "refused", c.id);
      const M = u ? i.cards.reduce(($, N) => $ + (N.laneId === c.id ? N.points ?? 1 : 0), 0) : O(c.id);
      if (M > n.capacity)
        throw new B(P(c.label) + " already holds " + M + " " + A + (M === 1 ? "" : "s") + ". Move some " + (d ? "on" : "out") + " first, or choose a higher " + (u ? "budget" : "number") + ".", "refused", c.id);
      return c.capacity = n.capacity, v(V(i, t, c.id), P(c.label) + " now holds up to " + n.capacity + " " + A + (n.capacity === 1 ? "" : "s") + ".", { laneId: c.id });
    }
    case "set_card_lanes": {
      const c = k(n.card);
      if (n.lanes === null)
        return delete c.allowedLaneIds, v(V(i, t, c.laneId, c.id), P(c.label) + " can now go in any lane.", { laneId: c.laneId, cardId: c.id });
      const I = [...new Set(n.lanes.map((L) => x(L)))], A = i.lanes.find((L) => L.id === c.laneId);
      if (!I.includes(A)) throw new B(P(c.label) + " is in " + P(A.label) + " now. Include " + P(A.label) + ", or move the card first.", "refused", A.id, c.id);
      return c.allowedLaneIds = I.map((L) => L.id), v(V(i, t, c.laneId, c.id), P(c.label) + " can now go only in " + an(I.map((L) => P(L.label))) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "set_card_points": {
      const c = k(n.card);
      if (!Number.isInteger(n.points) || n.points < 1 || n.points > 24) throw new B("A feature takes from 1 to 24 points.", "refused", c.laneId, c.id);
      return c.points = n.points, v(V(i, t, c.laneId, c.id), P(c.label) + " now takes " + n.points + (n.points === 1 ? " point." : " points."), { laneId: c.laneId, cardId: c.id });
    }
    case "set_card_dependencies": {
      const c = k(n.card), I = [...new Set(n.dependsOn.map((L) => k(L)))], A = { laneId: c.laneId, cardId: c.id };
      if (n.mode === "remove") {
        const L = I.filter((M) => c.dependsOn?.includes(M.id));
        if (!L.length) throw new B(P(c.label) + " does not depend on " + an(I.map((M) => P(M.label))) + ".", "refused", c.laneId, c.id);
        return c.dependsOn = c.dependsOn.filter((M) => !L.some(($) => $.id === M)), c.dependsOn.length || delete c.dependsOn, v(V(i, t, c.laneId, c.id), P(c.label) + " no longer depends on " + an(L.map((M) => P(M.label))) + ".", A);
      }
      if (!I.length) {
        if (n.mode === "add") throw new B("Name the features " + P(c.label) + " depends on.", "refused", c.laneId, c.id);
        return delete c.dependsOn, v(V(i, t, c.laneId, c.id), P(c.label) + " no longer depends on anything.", A);
      }
      if (I.includes(c)) throw new B("A feature can’t depend on itself.", "refused", c.laneId, c.id);
      return c.dependsOn = [.../* @__PURE__ */ new Set([...n.mode === "add" ? c.dependsOn ?? [] : [], ...I.map((L) => L.id)])], v(V(i, t, c.laneId, c.id), P(c.label) + " now depends on " + an(I.map((L) => P(L.label))) + ".", A);
    }
    case "set_outcome": {
      const c = k(n.card), I = x(n.lane), A = i.signals ?? (i.signals = []), L = n.label, M = L === void 0 ? A.filter((R) => R.cardId === c.id && R.laneId === I.id) : A.filter((R) => R.cardId === c.id && R.label.toLowerCase() === L.toLowerCase());
      if (L !== void 0 && M.length > 1) throw new B("Two outcomes on this card have that name.", "refused", I.id, c.id);
      if (!M.length && A.length >= 24) throw new B("A workshop can have up to 24 outcomes. Remove one first.", "refused", I.id, c.id);
      let $ = 1;
      for (; A.some((R) => R.id === "signal-" + $); ) $++;
      const U = { label: L ?? M[0]?.label ?? (c.label + " in " + I.label).slice(0, 80).trim(), cardId: c.id, laneId: I.id, whenPresent: n.whenPresent, whenAbsent: n.whenAbsent };
      return M.length ? Object.assign(M[0], U) : A.push({ id: "signal-" + $, ...U }), v(V(i, t, I.id, c.id), "When " + P(c.label) + " is in " + P(I.label) + " the workshop says " + P(n.whenPresent) + ". Otherwise it says " + P(n.whenAbsent) + ".", { laneId: I.id, cardId: c.id });
    }
    case "remove_outcome": {
      const c = k(n.card), I = (i.signals ?? []).filter((A) => A.cardId === c.id);
      if (n.outcome === void 0) {
        if (!I.length) throw new B(P(c.label) + " has no outcome to remove.", "refused", c.laneId, c.id);
        yt(i, (A) => A.cardId === c.id);
      } else {
        const A = b(I, go(I, "outcomes?", "outcome"), n.outcome, "outcome", c.laneId);
        yt(i, (L) => L.id === A.id);
      }
      return v(V(i, t, c.laneId, c.id), "Removed the outcome from " + P(c.label) + ".", { laneId: c.laneId, cardId: c.id });
    }
    case "set_presentation_order": {
      const c = n.lanes.map((I) => x(I));
      if (c.length !== i.lanes.length || new Set(c).size !== i.lanes.length) throw new B("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = c.map((I) => I.id), v(V(i, t), F(c));
    }
    case "present_lane": {
      if (n.before !== void 0 && n.after !== void 0) throw new B("Say before or after, not both.", "invalid_edit");
      const c = x(n.lane), I = n.before ?? n.after, A = I === void 0 ? void 0 : x(I);
      if (A && A.id === c.id) throw new B("Choose two different scenes.", "refused", c.id);
      const L = Bo(i).filter((M) => M.id !== c.id);
      return L.splice(A ? L.findIndex((M) => M.id === A.id) + (n.after !== void 0 ? 1 : 0) : 0, 0, c), i.presentationOrder = L.map((M) => M.id), v(V(i, t, c.id), F(L), { laneId: c.id });
    }
    case "add_station": {
      const c = x(n.from);
      let I;
      try {
        I = Gr(i, c.id, { label: n.label, outcome: n.outcome ?? n.label });
      } catch (L) {
        throw new B(L.message, "refused", c.id);
      }
      const A = I.lanes[I.lanes.length - 1];
      return v(I, "Added a path from " + P(c.label) + " to " + P(A.label) + ".", { laneId: A.id });
    }
    case "insert_station": {
      const c = x(n.before), I = n.from === void 0 ? void 0 : x(n.from), A = I ? [I] : i.lanes.filter(($) => $.station.next.includes(c.id));
      if (I && !I.station.next.includes(c.id))
        throw new B("There is no path from " + P(I.label) + " to " + P(c.label) + ". Try “Add " + n.label + " after " + I.label + "”.", "refused", I.id);
      if (!A.length) throw new B("Nothing leads to " + P(c.label) + " yet. Try “Add " + n.label + " after " + c.label + "”.", "refused", c.id);
      let L;
      try {
        L = Gr(i, A[0].id, { label: n.label, outcome: n.outcome ?? n.label });
      } catch ($) {
        throw new B($.message, "refused", c.id);
      }
      const M = L.lanes[L.lanes.length - 1];
      for (const $ of L.lanes)
        A.some((N) => N.id === $.id) && ($.station.next = [...new Set($.station.next.map((N) => N === c.id ? M.id : N))]);
      return M.station.next = [c.id], v(V(L, t, M.id), "Added " + P(M.label) + " before " + P(c.label) + ".", { laneId: M.id });
    }
    case "connect_stations": {
      const c = x(n.from), I = x(n.to);
      if (c.id === I.id) throw new B("Connect two different steps.", "refused", c.id);
      return c.station.next.includes(I.id) ? v(i, P(c.label) + " already leads to " + P(I.label) + ".", { laneId: c.id }, !1) : (c.station.next.push(I.id), v(V(i, t, c.id), "Connected " + P(c.label) + " to " + P(I.label) + ".", { laneId: c.id }));
    }
    case "disconnect_stations": {
      const c = x(n.from), I = x(n.to);
      if (!c.station.next.includes(I.id)) throw new B("There is no path between " + P(c.label) + " and " + P(I.label) + ".", "refused", c.id);
      return c.station.next = c.station.next.filter((A) => A !== I.id), v(V(i, t, c.id), "Removed the path from " + P(c.label) + " to " + P(I.label) + ".", { laneId: c.id });
    }
    case "set_station_outcome": {
      const c = x(n.station);
      return c.station.outcome = n.outcome, v(V(i, t, c.id), "Changed what happens at " + P(c.label) + ".", { laneId: c.id });
    }
    case "set_station_position": {
      const c = x(n.station);
      return Object.assign(c.station, { column: n.column, row: n.row }), v(V(i, t, c.id), "Moved " + P(c.label) + " to column " + (n.column + 1) + ", row " + (n.row + 1) + ".", { laneId: c.id });
    }
    case "set_station_image": {
      const c = x(n.station);
      return n.image === null ? (delete c.station.image, v(V(i, t, c.id), "Removed the image at " + P(c.label) + ".", { laneId: c.id })) : (c.station.image = { src: n.image.src, alt: n.image.alt }, v(V(i, t, c.id), "Updated the image at " + P(c.label) + ".", { laneId: c.id }));
    }
    case "set_station_image_alt": {
      const c = x(n.station);
      if (!c.station.image) throw new B("Add a station image before changing its description.", "refused", c.id);
      return c.station.image.alt = n.alt, v(V(i, t, c.id), "Updated the image description at " + P(c.label) + ".", { laneId: c.id });
    }
    case "connect_cards":
    case "connect_note": {
      const c = k(n.card);
      let I = c.id, A, L;
      if (n.kind === "connect_cards") {
        const R = k(n.to, c.laneId);
        if (R.id === c.id) throw new B("A line joins two different cards.", "refused", c.laneId, c.id);
        A = R.id, L = P(R.label);
      } else {
        const R = n.note.trim();
        if (i.cards.some((D) => D.id === R) || i.lanes.some((D) => D.id === R))
          throw new B("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", c.laneId, c.id);
        A = R, L = "the note " + R, n.direction === "from_note" && ([I, A] = [A, I]);
      }
      const M = Ti(i, I, A, n.label ? { label: n.label } : {}), $ = et(i, M);
      if ($) throw new B($, "refused", c.laneId, c.id);
      const N = Lt(i, M), U = I === c.id;
      return v(
        N,
        U ? "Drew a line from " + P(c.label) + " to " + L + "." : "Drew a line from " + L + " to " + P(c.label) + ".",
        { laneId: c.laneId, cardId: c.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const c = k(n.card), I = n.kind === "disconnect_cards" ? k(n.to, c.laneId).id : n.note.trim(), A = n.kind === "disconnect_cards" ? P(i.cards.find(($) => $.id === I).label) : "the note " + I, L = ($) => $.parentId === c.id && $.childId === I || $.parentId === I && $.childId === c.id, M = i.lines ?? [];
      return M.some(L) ? (i.lines = M.filter(($) => !L($)), v(V(i, t, c.laneId, c.id), "Took away the line between " + P(c.label) + " and " + A + ".", { laneId: c.laneId, cardId: c.id })) : v(e, P(c.label) + " and " + A + " are not joined by a line.", { laneId: c.laneId, cardId: c.id }, !1);
    }
  }
  throw new B("This workshop does not take " + n.kind + ".", "not_on_this_board");
  function J(c, I, A = !1) {
    const L = { laneId: I.id, cardId: c.id };
    if (c.laneId === I.id)
      return v(e, P(c.label) + " is already " + (d ? "at " : "in ") + P(I.label) + ".", L, !1);
    const M = ln(e, c.id, I.id);
    if (!M) {
      const $ = Be(e, c.id, I.id) ?? "That move is not available.", N = tt(e, c.id, I.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (A && N) return v(V(N, t, I.id, c.id), "Moved " + P(c.label) + " to " + P(I.label) + " anyway. " + $, L);
      const U = new B($, "refused", I.id, c.id);
      throw N && (U.overridable = !0), U;
    }
    return v(V(M, t, I.id, c.id), "Moved " + P(c.label) + " to " + P(I.label) + ".", L);
  }
}
function Ar(e, n, t) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(n === "launch-plan" || n === "hiring-plan" ? o !== "amount" && (o !== "band" || n === "hiring-plan") : (n === "pipeline" || n === "budget") && o === "amount"));
  if (r) throw new B(r === "amount" ? G.notAmounts : G.notTasks, "not_on_this_board", t);
}
function yt(e, n) {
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
  for (const [x, k] of n.entries()) {
    const C = k?.kind, v = ko.find((M) => M.kind === C);
    if (!k || typeof k != "object" || !v)
      return r({
        index: x,
        kind: typeof C == "string" ? C : null,
        code: "invalid_edit",
        reason: "There is no edit called " + P(String(C)) + ". The edits are " + an(ko.map((M) => M.kind)) + "."
      });
    const O = $s(k, v);
    if (O) return r({ index: x, kind: v.kind, code: "invalid_edit", reason: O });
    const F = Tt(o);
    if (!v.boards.includes(F))
      return r({ index: x, kind: v.kind, code: "not_on_this_board", reason: v.refusals[F] ?? "This workshop does not take " + v.kind + "." });
    const J = (k.kind === "move_card" || k.kind === "set_task" || k.kind === "nest_card" || k.kind === "place_tile") && k.override !== !0, c = (M, $) => {
      if (!J || M !== "refused") return { reason: $ };
      const N = $e(o, [{ ...k, override: !0 }], t);
      return "refused" in N ? { reason: $ } : { reason: N.report.overrides?.[0]?.sentence ?? $, overridable: !0 };
    };
    let I;
    try {
      I = Ts(o, k, F, t.selection, f);
    } catch (M) {
      if (!(M instanceof B)) throw M;
      const $ = M.overridable ? { reason: M.reason, overridable: !0 } : c(M.code, M.reason);
      return r({
        index: x,
        kind: v.kind,
        ...$,
        code: M.code,
        laneId: M.laneId,
        ...M.cardId && { cardId: M.cardId },
        ...M.candidates && { candidates: M.candidates },
        ...M.limits && { limits: M.limits }
      });
    }
    const A = o.behaviour && !Ss(v.kind) && v.kind !== "set_appearance" ? Ae().check(o, I.board) : null;
    if (A && "refused" in A)
      return r({ index: x, kind: v.kind, ...c("refused", A.refused.sentence), code: "refused", laneId: A.refused.laneId, cardId: A.refused.cardId });
    const L = Ps(o, I.board);
    if (L) return r({ index: x, kind: v.kind, reason: L, code: "not_on_this_board", laneId: I.laneId ?? null });
    if (k.override === !0)
      for (const M of I.board.cards)
        M.override && La(o, M) && u.push({ index: x, cardId: M.id, laneId: M.laneId, fromLaneId: M.override.from, sentence: M.override.sentence });
    o = I.board, d.push({
      index: x,
      kind: v.kind,
      said: I.said,
      changed: I.changed ?? !0,
      ...I.laneId && { laneId: I.laneId },
      ...I.cardId && { cardId: I.cardId }
    });
  }
  const S = new Map(i.cards.map((x) => [x.id, x.laneId])), b = o.cards.flatMap((x) => {
    const k = S.get(x.id);
    return k === void 0 || k === x.laneId ? [] : [{ cardId: x.id, fromLaneId: k, toLaneId: x.laneId }];
  });
  return { workshop: o, report: { edits: d, movedCards: b, ...u.length && { overrides: u } } };
}
function Es(e, n) {
  const t = oe(e);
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
  return t === "launch-plan" && e.lanes.some((r) => r.capacity !== n.lanes.find((o) => o.id === r.id).capacity) ? G.launchLanes : t && Se(t).fixed?.(e, n) || null;
}
const Ms = {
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
function Ps(e, n) {
  const t = X(e), r = Tt(t);
  let o;
  try {
    o = X(n);
  } catch (f) {
    return Et(f instanceof Error ? f.message : String(f), r);
  }
  const i = Tt(o), d = (f, S) => f.lanes.length === S.lanes.length && f.lanes.every((b) => S.lanes.some((x) => x.id === b.id)), u = (f, S) => f.lanes.every((b, x) => S.lanes[x]?.id === b.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return d(t, o) ? G.keepsCards : G.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !u(t, o)) return G.keepsOrder;
  if (oe(t) && i === r && r !== "grid" && !(d(t, o) && u(t, o))) return yo[r];
  if (oe(t) && i === r) {
    const f = Es(t, o);
    if (f) return f;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!d(t, o)) return G.releaseLanes;
    if (!u(t, o)) return G.releaseOrder;
    if (o.cards.some((f) => !t.cards.some((S) => S.id === f.id))) return G.releaseCards;
  }
  return r !== i ? "This board is a " + Ms[r] + ", and it stays one. Put another kind of workshop on a board of its own." : t.behaviour || o.behaviour ? Ae().replacement(t, o) : null;
}
const Ns = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), bo = (e) => {
  const [n, t, r] = e.map(Ns);
  return 0.2126 * n + 0.7152 * t + 0.0722 * r;
}, _s = (e, n) => {
  const [t, r] = [bo(e), bo(n)];
  return (Math.max(t, r) + 0.05) / (Math.min(t, r) + 0.05);
};
function Xr(e) {
  const n = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!n) return;
  const t = n[1].match(/../g).map((o) => parseInt(o, 16));
  let r = t.map((o) => Math.round(o * 0.62));
  for (let o = 62; bo(t) >= 0.18 && o >= 20 && (r = t.map((i) => Math.round(i * o / 100)), !(_s(r, t) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const Sr = Object.freeze({
  backgroundColor: ro.sticky.style.backgroundColor,
  textColor: ro.sticky.style.foregroundColor,
  borderColor: Xr(ro.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), cl = "#fffdf6", Rs = 48, xn = 44, Zn = 4, lo = 40, Qr = 22, Ws = 84, js = (e) => Math.min(xn, Math.max(Qr, Math.ceil(e * 1.45) + 14)), ei = 98, Fs = 88, Ds = (e) => !(e.kind || e.experience || e.lanes.some((n) => n.station));
function ni(e, n, t, r = 228, o = Qr, i = !0) {
  if (!i) {
    const b = Math.min(r, t), x = n + ei - Zn - o, k = { x: e + 8, y: n + 6, width: r, height: Math.max(lo, x - Zn - (n + 6)) }, C = { x: e + 8 + Math.round((r - b) / 2), y: x, width: b, height: o };
    return { label: k, counter: C, strip: { x: e + 8, y: k.y + lo + Zn, width: r, height: xn } };
  }
  const d = { x: e + 8, y: n + 6, width: r - Rs, height: lo }, u = d.y + d.height + Zn, f = Math.min(Ws, t), S = { x: e + 8 + r - xn - Zn - f, y: u + (xn - o) / 2, width: f, height: o };
  return { label: d, counter: S, strip: { x: e + 8, y: u, width: r, height: xn } };
}
function zs(e, n, t, r) {
  for (let S = n; S > 11; S--) {
    const b = Math.max(1, Math.floor(t / (S * 0.55)));
    if (e.split(`
`).reduce((k, C) => k + Math.max(1, Math.ceil(C.length / b)), 0) * S * 1.3 <= r) return { text: e, fontSize: S };
  }
  const o = Math.min(n, 11), d = Math.max(1, Math.floor(t / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= d) return { text: e, fontSize: o };
  const u = e.slice(0, Math.max(1, d - 1)), f = u.lastIndexOf(" ");
  return { text: (f > d / 2 ? u.slice(0, f) : u).trimEnd() + "…", fontSize: o };
}
function ul(e, n) {
  return e.x < n.x + n.width && n.x < e.x + e.width && e.y < n.y + n.height && n.y < e.y + e.height;
}
function Bs(e, n, t) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: n, height: t, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), d = e.find((f) => f.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((f) => f.name === "caption-" + i) : void 0), u = d?.name.startsWith("lane-") ? e.find((f) => f.name === "caption-" + i && f.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...d && { label: r(d) }, ...u && { caption: r(u) } };
  }) };
}
const fl = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function hl(e) {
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
function Hs(e, n) {
  const t = e.panels.find((r) => r.id === n);
  return !!t && !e.hung.includes(n) && (t.after === null || e.hung.includes(t.after));
}
function pl(e, n) {
  return Hs(e, n) ? { ...e, hung: [...e.hung, n] } : e;
}
const ti = ["firstPrint", "secondPrint", "thirdPrint"], oi = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function ml(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const n = e;
  if (n.kind !== void 0 && n.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (n.version !== 1) throw new Error("Unknown darkroom version.");
  if (n.route !== null && n.route !== "start" && n.route !== "opener") throw new Error("Unknown return path.");
  const t = { ...oi, route: n.route };
  for (const r of ti) {
    const o = n[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    t[r] = o.trim();
  }
  return t;
}
function wl(e = new URLSearchParams()) {
  const n = { ...oi };
  for (const r of ti) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (n[r] = o);
  }
  const t = e.get("route");
  return (t === "start" || t === "opener") && (n.route = t), n;
}
function gl(e) {
  const n = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + n;
}
function Gs(e) {
  const n = { ...e };
  return e.xPos !== void 0 && n.x === void 0 && (n.x = e.xPos, delete n.xPos), e.yPos !== void 0 && n.y === void 0 && (n.y = e.yPos, delete n.yPos), e.foregroundColor !== void 0 && n.fontColor === void 0 && (n.fontColor = e.foregroundColor, delete n.foregroundColor), e.shapeHint !== void 0 && n.shape === void 0 && (n.shape = Ks(e.shapeHint), delete n.shapeHint), e.svgString !== void 0 && n.svgContent === void 0 && (n.svgContent = e.svgString, delete n.svgString), e.blnStraight !== void 0 && (n.isStraightLine = e.blnStraight, delete n.blnStraight), qs(n), n;
}
function Us(e) {
  if (!e || typeof e != "object") return !1;
  const n = e;
  return n.width !== void 0 || n.height !== void 0;
}
function qs(e) {
  return e && Us(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function co(e) {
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
function Ks(e) {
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
function kt() {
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
}, Js = "var(--slatebox-board-font, system-ui, sans-serif)", vo = "http://www.w3.org/2000/svg", Cr = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function De(e, n, t) {
  const r = document.createElementNS(vo, e);
  for (const [o, i] of Object.entries(n)) r.setAttribute(o, String(i));
  return t?.fill && (r.setAttribute("fill", Cr(t.fill)), r.style.setProperty("fill", t.fill)), t?.stroke && (r.setAttribute("stroke", Cr(t.stroke)), r.style.setProperty("stroke", t.stroke)), r;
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
      S.style.setProperty("font-family", Js), f.lines && f.lines.length > 1 ? f.lines.forEach((b, x) => {
        const k = De("tspan", { x: f.x, dy: x ? f.lineHeight ?? Math.round((f.size ?? 13) * 1.25) : 0 });
        k.textContent = x < f.lines.length - 1 ? b + " " : b, S.appendChild(k);
      }) : S.textContent = f.text, e.appendChild(S);
    } else {
      if (f.unlink && t) {
        const { cardId: S, waitsOn: b, label: x } = f.unlink, k = b + ">" + S, C = r?.armed === k, v = De("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": k,
          "aria-label": C ? x + ". " + (f.unlink.armed ?? "Tap again to remove it") + "." : x,
          role: "button",
          tabindex: 0,
          ...C ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: C ? In.refuse : "transparent" });
        let O = !1;
        v.addEventListener("pointerdown", (F) => {
          F.stopPropagation(), O = F.pointerType === "touch" || F.pointerType === "pen";
        }), v.addEventListener("click", (F) => {
          if (F.stopPropagation(), O && r && r.armed !== k) {
            r.arm(k);
            return;
          }
          r?.arm(null), t(S, b);
        }), v.addEventListener("keydown", (F) => {
          F.key !== "Enter" && F.key !== " " || (F.preventDefault(), F.stopPropagation(), t(S, b));
        }), v.addEventListener("focus", () => {
          v.style.setProperty("stroke", In.accept), v.setAttribute("opacity", "0.35");
        }), v.addEventListener("blur", () => {
          C || (v.style.setProperty("stroke", "transparent"), v.removeAttribute("opacity"));
        }), e.appendChild(v), u.push(v);
      } else if (f.pick && o) {
        const { key: S, label: b } = f.pick, x = De("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": S,
          "data-board-pick": "",
          "aria-label": b,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        x.addEventListener("pointerdown", (k) => k.stopPropagation()), x.addEventListener("click", (k) => {
          k.stopPropagation(), o(S);
        }), x.addEventListener("keydown", (k) => {
          k.key !== "Enter" && k.key !== " " || (k.preventDefault(), k.stopPropagation(), o(S));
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
        const { x: S, y: b, angle: x } = f.arrow;
        e.appendChild(De("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${S} ${b}) rotate(${x})`, "pointer-events": "none" }, { fill: f.color }));
      }
      if (f.unlink && r?.armed === f.unlink.waitsOn + ">" + f.unlink.cardId && f.arrow) {
        const S = f.arrow.note ?? { x: f.arrow.x - 6, y: f.arrow.y - 14 }, b = De("text", {
          x: S.x,
          y: S.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: In.refuse });
        b.textContent = f.unlink.armed ?? "Tap again to remove this link", e.appendChild(b);
      }
    }
  d && u.find((f) => f.getAttribute("data-board-link") === d)?.focus({ preventScroll: !0 });
}
function Lr(e) {
  for (let n = e.nextSibling; n; n = n.nextSibling)
    if (!(n instanceof Element && n.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function Ys(e, n, t = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(vo, "g");
  o.setAttribute("data-board-layer", ""), t.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(vo, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let d = !1;
  const u = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !d && i.parentNode === r && Lr(i) && r.appendChild(i);
  }) : null;
  u?.observe(r, { childList: !0 });
  let f = null, S;
  const b = {
    armed: null,
    arm(k) {
      clearTimeout(S), b.armed = k, k && (S = setTimeout(() => b.arm(null), 5e3), f?.[2].announce?.(f[2].boardFocused && f[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), f && x.draw(...f);
    }
  }, x = {
    draw(k, C, v) {
      if (d || !r) return;
      f = [k, C, v];
      const { origin: O } = v, F = n(C ?? k, v, k), J = (A) => A.t === "text" && (A.role === "clamp" || A.role === "refusal") || A.t === "rect" && !!A.role?.startsWith("grip-");
      for (const A of [o, i])
        A.setAttribute("transform", `translate(${O.x} ${O.y})`), A.toggleAttribute("data-workshop-focused", !!v.boardFocused);
      An(o, F.filter((A) => !J(A)), v.onUnlink, b, v.onPick), An(i, F.filter(J));
      const c = v.above && v.above.parentNode === r ? v.above : null, I = c ? c.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== c) && r.insertBefore(o, I === o ? o.nextSibling : I), i.firstChild && (i.parentNode !== r || Lr(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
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
}, bt = (e, n) => e.lanes.find((t) => t.id === n)?.label ?? n, Zs = (e) => e.replace(/\.$/, ""), Vs = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Fo(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return Xs(e);
  const n = [], t = e.lanes.map((o) => o.id), r = (e.behaviour?.rules ?? []).filter((o) => o.on !== !1);
  for (const o of r) {
    const i = o.severity === "warn" || void 0, d = (u) => n.push(i ? { ...u, warn: i } : u);
    if (o.kind === "bin" && o.lane) d({ icon: "bin", text: bt(e, o.lane) + " is a bin", lane: o.lane });
    else if (o.kind === "gate" && o.into) d({ icon: "gate", text: bt(e, o.into) + " needs " + (o.needs ?? []).map((u) => Vs[u] ?? u).join(" and "), lane: o.into });
    else if (o.kind === "path" && o.from)
      if (!o.to) d({ icon: "step", text: "One column at a time", seams: t.slice(1).map((u, f) => [t[f], u]) });
      else {
        const u = o.from, f = o.to.filter((S) => Math.abs(t.indexOf(S) - t.indexOf(u)) === 1).map((S) => [u, S]);
        d({ icon: "oneway", text: bt(e, u) + " → " + o.to.map((S) => bt(e, S)).join(" or ") + " only", seams: f });
      }
  }
  return n;
}
function Xs(e) {
  if (!bs()) return [];
  let n;
  try {
    n = Ae().lines(e);
  } catch {
    return [];
  }
  const t = [];
  for (const r of n) {
    const o = Zs(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, d = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    t.push({ icon: d, text: Qs(o), ...i && { warn: i } });
  }
  return t;
}
function Qs(e) {
  const n = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(n) ? "Weekends skipped" : /^A slip pushes the/i.test(n) ? "A slip pushes what waits" : / is a hard line/i.test(n) ? "Hard line" : /^Every task ends by (.*)$/i.test(n) ? n.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(n) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(n) ? "One stage at a time" : /^A won deal needs an amount$/i.test(n) ? "Won needs an amount" : n.length > 46 ? n.slice(0, 44).replace(/\s+\S*$/, "") + "…" : n;
}
const At = (e, n, t = !1) => Math.ceil(e.length * n * (t ? 0.58 : 0.52));
function ri(e, n, t, r, o = 12) {
  const i = o / 12, d = (f) => f.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (S, b, x) => `A${+b * i} ${+x * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (S, b, x) => `${+(n + +b * i).toFixed(1)},${+(t + +x * i).toFixed(1)}`), u = (f, S = 1.6) => ({ t: "path", d: d(f), color: r, width: S * i });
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
const Do = (e, n, t, r, o) => `M${e + o},${n} H${e + t - o} A${o},${o} 0 0 1 ${e + t},${n + o} V${n + r - o} A${o},${o} 0 0 1 ${e + t - o},${n + r} H${e + o} A${o},${o} 0 0 1 ${e},${n + r - o} V${n + o} A${o},${o} 0 0 1 ${e + o},${n} Z`;
function Mt(e, n, t = !1) {
  return Math.round(10 * n + (e.icon ? 17 * n : 0) + At(e.text, 13 * n, t) + 10 * n);
}
function vt(e, n, t, r, o = {}) {
  const i = 24 * r, d = 10 * r, u = t.icon ? 17 * r : 0, f = Mt(t, r, o.bold), S = o.ink ?? we.chipInk, b = [{
    t: "path",
    d: Do(e, n, f, i, i / 2),
    color: t.warn ? we.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? we.chip,
    ...t.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  return t.icon && b.push(...ri(t.icon, e + d, n + 6 * r, S, 12 * r)), b.push({ t: "text", x: e + d + u, y: n + 16.5 * r, text: t.text, color: S, size: 13 * r, role: o.role ?? "legend", ...o.bold && { bold: !0 } }), b;
}
function Or(e, n, t, r) {
  return [
    { t: "path", d: Do(n - 11, t - 11, 22, 22, 11), color: we.badgeLine, width: 1, fill: we.badge, role: r },
    ...ri(e, n - 6, t - 6, we.badgeInk)
  ];
}
const ea = "Preview · not added yet", ii = 6, na = 2.5, xo = (e) => Math.round(Math.min(ii, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, St = (e, n = !1, t = 1) => Math.max(t, (n ? 40 / 24 : 1) / (e > 0 ? e : 1));
function si(e, n, t = {}) {
  const r = n.x ?? 0, o = n.y ?? 0, i = Math.min(ii, Math.max(1, t.scale ?? 1)), d = i > na ? [] : Fo(e), u = 18 * i, f = 30 * i, S = ($, N) => {
    const U = (t.narrow && N <= 1 ? n.width : Math.max(n.width, t.room ?? 0)) - 4;
    if (At($, 18 * N, !0) <= U) return $;
    const R = Math.max(3, Math.floor(U / (18 * N * 0.58)) - 1);
    return $.slice(0, R).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, b = S(e.title, i), x = Math.max(n.width, t.narrow ? 0 : Math.min(640, n.width + 120)), k = [], C = [2 + At(S(e.title, 1), 18, !0) + 14];
  t.narrow && d.length && (C[0] = 1 / 0, C.push(2));
  for (const $ of d) {
    const N = Mt($, 1);
    let U = C.findIndex((R) => R + N <= x);
    U < 0 && (C.push(2), U = C.length - 1), k.push({ x: C[U], row: U, item: $, width: N }), C[U] += N + 6;
  }
  const v = k.map(($) => ({ x: r + Math.round($.x * i), row: $.row, item: $.item, width: Mt($.item, i) })), O = Math.max(1, ...v.map(($) => $.row + 1)), F = o - 14 * i - O * f, J = !!(t.focused || t.draft), c = t.narrow ? 8 : 16, I = J ? { x: r - c, y: F - 18 * i, width: n.width + 2 * c, height: o + n.height + c - (F - 18 * i) } : null, A = Math.max(i, t.tagScale ?? i), L = I ? I.y - 12 * A : F, M = r + 2 + At(b, u, !0);
  return { k: i, tagK: A, legend: d, placed: v, rows: O, title: b, titleY: F, titleSize: u, titleRight: M, rowH: f, frame: I, top: L };
}
function Io(e, n, t = {}) {
  const r = si(e, n, t), o = r.frame, i = Math.max(n.width, r.titleRight, ...r.placed.map((b) => b.x + b.width)), d = o ? o.x : 0, u = r.top, f = Math.max(o ? o.x + o.width : n.width, i), S = o ? o.y + o.height : n.height;
  return { x: d, y: u, width: f - d, height: S - u };
}
function $r(e, n, t = {}) {
  const { k: r, tagK: o, placed: i, title: d, titleY: u, titleSize: f, rowH: S, frame: b } = si(e, n, t), x = n.x ?? 0, k = [];
  if (b) {
    const C = Do(b.x, b.y, b.width, b.height, 18);
    t.focused && k.push({ t: "path", d: C, color: we.focus, width: 12, strokeOpacity: 0.1, fill: we.focusTint, role: "focus-glow" }), k.push({
      t: "path",
      d: C,
      color: t.focused ? we.focus : we.preview,
      width: 2,
      ...!t.focused && { dash: "8 6" },
      role: t.focused ? "focus-frame" : "draft-frame"
    });
  }
  k.push({ t: "text", x: x + 2, y: u + 19 * r, text: d, color: we.title, size: f, bold: !0, role: "board-title" });
  for (const C of i) k.push(...vt(C.x, u + C.row * S + 2 * r, C.item, r));
  if (b) {
    const C = b.y - 12 * o;
    if (t.focused) {
      const v = { text: "Editing" };
      k.push(...vt(b.x + 18, C, v, o, { fill: we.focus, ink: we.focusInk, bold: !0, role: "focus-tag" })), k.push(...vt(
        b.x + 18 + Mt(v, o, !0) + 6 * o,
        C,
        { text: "Done" },
        o,
        { fill: we.halo, ink: we.focus, line: we.focus, bold: !0, role: "focus-done" }
      ));
    } else
      k.push(...vt(b.x + 18, C, { text: ea }, o, { fill: we.previewFill, ink: we.previewInk, bold: !0, role: "draft-tag" }));
  }
  return k;
}
function Tr(e, n = {}) {
  const t = n.places;
  if (!t?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => t.find((d) => d.laneId === i);
  for (const i of Fo(e)) {
    const d = i.lane ? o(i.lane) : void 0;
    if (d) {
      const { label: u, strip: f } = ni(d.x, d.y, 0);
      r.push(...Or(i.icon, u.x + xn / 2, f.y + f.height / 2, "badge-" + i.lane));
    }
    for (const [u, f] of i.seams ?? []) {
      const S = o(u), b = o(f);
      !S || !b || S.row !== b.row || r.push(...Or(i.icon, (S.x + S.width + b.x) / 2, S.y + ei + Fs / 2, "seam-" + u + ">" + f));
    }
  }
  return r;
}
function ta(e) {
  const n = Fo(e).map((t) => t.text);
  return n.length ? e.title + ": " + n.join(", ") : e.title;
}
const yl = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, Er = "http://www.w3.org/2000/svg";
function Mr(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function oa(e) {
  const n = e?.canvas?.node, t = typeof document < "u" ? document.createElementNS(Er, "g") : null, r = typeof document < "u" ? document.createElementNS(Er, "g") : null;
  for (const b of [t, r])
    b?.setAttribute("data-board-chrome", ""), b?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const d = (b) => ({ layout: b.layout, focused: b.focused, draft: b.draft, scale: b.scale, tagScale: b.tagScale, narrow: b.narrow, places: b.places, room: b.room }), u = (b, x) => {
    const k = Io(b.board, b.size, x);
    return { x: b.origin.x + k.x, y: b.origin.y + k.y, width: k.width, height: k.height };
  }, f = (b) => ({ ...d(b), focused: !1, draft: !1, scale: 1, tagScale: 1 }), S = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(b) {
      if (!i) return null;
      const x = xo(b);
      return u(i, { ...d(i), scale: x, tagScale: St(b, !!(i.narrow && !i.draft), x) });
    },
    plainBox() {
      return i ? u(i, f(i)) : null;
    },
    paintPlain(b, x) {
      if (!i) return;
      const k = f(i);
      b.removeAttribute("data-workshop-focused"), An(b, $r(i.board, { width: i.size.width, height: i.size.height }, k)), x && (x.removeAttribute("data-workshop-focused"), An(x, Tr(i.board, k)));
    }
  };
  return Mr(e).add(S), {
    draw(b) {
      if (o || !n || !t || !r) return;
      i = b;
      const x = d(b);
      for (const v of [t, r])
        v.setAttribute("transform", `translate(${b.origin.x} ${b.origin.y})`), v.toggleAttribute("data-workshop-focused", !!b.focused), v.toggleAttribute("data-workshop-draft", !!b.draft), v.setAttribute("data-board-scope", b.scope ?? "main");
      t.setAttribute("role", "group"), t.setAttribute("aria-label", ta(b.board)), An(t, $r(b.board, { width: b.size.width, height: b.size.height }, x)), An(r, Tr(b.board, x));
      const k = t.querySelector('[data-board-layer="focus-done-box"]');
      if (k && b.onDone) {
        const v = b.onDone;
        k.setAttribute("role", "button"), k.setAttribute("tabindex", "0"), k.setAttribute("aria-label", "Done changing " + b.board.title), k.setAttribute("pointer-events", "all"), k.setAttribute("cursor", "pointer"), k.addEventListener("pointerdown", (O) => O.stopPropagation()), k.addEventListener("click", (O) => {
          O.stopPropagation(), v();
        }), k.addEventListener("keydown", (O) => {
          const F = O.key;
          F !== "Enter" && F !== " " || (O.preventDefault(), O.stopPropagation(), v());
        });
      }
      const C = b.under && b.under.parentNode === n ? b.under : null;
      C ? t.nextSibling !== C && n.insertBefore(t, C) : t.parentNode !== n && n.insertBefore(t, n.firstChild), r.firstChild ? n.lastChild !== r && n.appendChild(r) : r.parentNode && r.remove();
    },
    destroy() {
      o = !0, Mr(e).delete(S), t?.remove(), r?.remove();
    }
  };
}
const Ao = "handle-_link-", So = "handle-_route-", nt = 40, ai = 44;
function uo(e) {
  const n = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(nt, Math.ceil(ai / n)));
}
function li(e) {
  if (e.startsWith(Ao)) return { kind: "link", from: e.slice(Ao.length) };
  if (e.startsWith(So)) {
    const [n, t] = e.slice(So.length).split("~");
    return n && t ? { kind: "route", from: n, to: t } : null;
  }
  return null;
}
const di = (e) => !!e.lanes[0]?.station, Ve = (e, n) => e.lanes.find((t) => t.id === n)?.label ?? n;
function zo(e) {
  const { places: n } = ze(e);
  return new Map(n.map((t) => [t.laneId, { x: t.x + 2, y: t.y, width: t.width - 4, height: t.height }]));
}
function Pr(e, n, t = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = n.x - r, d = n.y - o, u = i ? e.width / 2 / Math.abs(i) : 1 / 0, f = d ? e.height / 2 / Math.abs(d) : 1 / 0, S = Math.min(u, f), b = Math.hypot(i, d) || 1;
  return { x: r + i * S + i / b * t, y: o + d * S + d / b * t };
}
function ci(e) {
  if (!di(e)) return [];
  const n = zo(e), t = [];
  for (const r of e.lanes) {
    const o = n.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const d = n.get(i);
        if (!d) continue;
        const u = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, f = { x: d.x + d.width / 2, y: d.y + d.height / 2 }, S = Pr(o, f, -8), b = Pr(d, u, -8);
        t.push({ key: r.id + ">" + i, from: r.id, to: i, x1: S.x, y1: S.y, x2: b.x, y2: b.y });
      }
  }
  return t;
}
function ra(e, n) {
  for (const [t, r] of zo(e))
    if (n.x >= r.x && n.x <= r.x + r.width && n.y >= r.y && n.y <= r.y + r.height) return t;
  return null;
}
function ui(e, n, t = nt) {
  if (!di(e)) return [];
  const r = zo(e), o = t / nt, i = (u, f, S, b, x) => ({ options: {
    id: u,
    name: b,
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
    f && d.push(i(Ao + u.id, f.x + f.width, f.y + f.height, "Draw a path from " + u.label, !0));
  }
  for (const u of ci(e))
    d.push(i(So + u.from + "~" + u.to, u.x2, u.y2, "End of the path from " + Ve(e, u.from) + " to " + Ve(e, u.to), !1));
  return d;
}
function ia(e, n) {
  const t = li(n);
  return t ? t.kind === "link" ? `Draw a path from ${Ve(e, t.from)}: drag it onto another step.` : `End of the path from ${Ve(e, t.from)} to ${Ve(e, t.to)}: drag it onto another step to move the path there.` : null;
}
function sa(e, n, t) {
  if (t === null || n.kind === "route" && t === n.to) return { next: e };
  const r = e.lanes.find((d) => d.id === n.from);
  if (!r?.station || !e.lanes.some((d) => d.id === t)) return { next: e };
  if (t === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(t)) return { next: null, refusal: `${r.label} already leads to ${Ve(e, t)}.` };
  const o = n.kind === "route" ? r.station.next.filter((d) => d !== n.to) : r.station.next, i = e.lanes.map((d) => d.id === r.id ? { ...d, station: { ...d.station, next: [...o, t] } } : d);
  return { next: { ...e, lanes: i } };
}
function aa(e, n) {
  const t = [], r = [];
  for (const o of n.lanes) {
    const i = e.lanes.find((u) => u.id === o.id)?.station?.next ?? [], d = o.station?.next ?? [];
    for (const u of i) d.includes(u) || t.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: u } });
    for (const u of d) i.includes(u) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: u } });
  }
  return [...t, ...r];
}
function la(e, n) {
  const t = [], r = !!n.boardFocused, o = n.gripSize ?? nt, i = Math.max(24, o * ai / nt);
  for (const d of ci(e)) {
    const u = Ve(e, d.from) + " to " + Ve(e, d.to), f = `M ${d.x1} ${d.y1} L ${d.x2} ${d.y2}`, S = !r && n.picked === d.key;
    t.push(r ? { t: "path", d: f, color: "transparent", width: 3, hit: i, unlink: { cardId: d.to, waitsOn: d.from, label: "Remove the path from " + u, armed: "Tap again to remove this path" } } : { t: "path", d: f, color: S ? In.accept : "transparent", width: S ? 5 : 3, hit: i, pick: { key: d.key, label: "Path from " + u + (S ? ", selected" : "") } });
  }
  if (n.clamp) {
    const d = ui(e, { x: 0, y: 0 }, o).find((S) => S.options.id === n.clamp.name)?.options, u = d ? d.xPos + o + 6 : 0, f = d ? d.yPos + o / 2 + 5 : 0;
    t.push({ t: "text", x: u, y: f, text: n.clamp.text, color: In.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return t;
}
let fi = null;
const Co = /* @__PURE__ */ new Set();
function kl(e) {
  fi = e;
  for (const n of Co) n();
}
const Nr = "#1f7a5c", _r = "#5b9a85", fo = "#c2410c", da = "#a8761b", ca = {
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
}, ua = { canMove: !1, canSelect: !1 }, ho = "A card's line joins notes and cards on its own board.", Xn = /* @__PURE__ */ new WeakMap();
function fa(e) {
  const n = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return n ? { kind: n[1], key: n[2] } : null;
}
function bl(e, n, t = {}) {
  const r = it(t.scope);
  let o = X(n);
  const i = t.kit, d = (s) => !!oe(s) && !i;
  if (d(o) && !t.readOnly && !t.draft && !t.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const u = i?.layer(e) ?? (o.lanes[0]?.station ? Ys(e, la) : void 0), f = t.chrome === !1 ? null : oa(e);
  let S = 1, b = 1, x = null, k = null, C = /* @__PURE__ */ new Set(), v = null, O = null;
  const F = !!t.draft, J = !!t.still;
  let c = !!t.readOnly || F || J, I = c || d(o), A = !1;
  const L = /* @__PURE__ */ new Map(), M = /* @__PURE__ */ new Map(), $ = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map(), U = /* @__PURE__ */ new Map();
  let R = null, D = null, ce = null, de = null, ee = null;
  const _e = /* @__PURE__ */ new Map(), Mn = /* @__PURE__ */ new Map(), Pn = /* @__PURE__ */ new Map();
  let Q = null, te = null;
  function Nn(s, a) {
    te && clearTimeout(te.timer), te = { name: s, reason: a, timer: setTimeout(() => {
      te = null, A || z(O ?? o);
    }, 3e3) };
  }
  let Le = Promise.resolve(), Ge = null, re = Wr(t.layout), pe = re;
  const _n = { ...t.style };
  let be = /* @__PURE__ */ new Map(), ve = /* @__PURE__ */ new Set(), fn = null, xe = !1, st = t.controls ?? "off", Qe = null, Bt = null;
  const Jo = () => wn();
  Co.add(Jo);
  let Rn = uo(1), at = null, Wn = null, en = null, lt = !1;
  const ge = /* @__PURE__ */ new Map();
  je(o);
  const Y = t.origin ? { x: t.origin.x, y: t.origin.y } : pa(e), dt = r ? r + ":" : "", Ce = (s) => U.get(s) ?? (dt ? s.startsWith(dt) ? s.slice(dt.length) : null : s), Yo = (s) => ye(s)?.kind === "column" && !/^column-q-/.test(Ce(s) ?? ""), ye = (s) => {
    const a = Ce(s);
    return a === null ? null : fa(a);
  };
  function ue(s) {
    const a = N.get(s);
    if (a) return a;
    const l = dt + s;
    if (L.has(l) && !U.has(l) || !e.nodes.one?.(l)) return l;
    const p = Ri(l, (m) => !!e.nodes.one?.(m) || U.has(m));
    return N.set(s, p), U.set(p, s), console.warn(`WORKSHOP: the slate already has a note named "${l}". It stays the slate's own; the workshop draws its note as "${p}".`), p;
  }
  function jn(s, a = 1) {
    let l = [];
    try {
      l = t.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", p);
    }
    return l.length ? Ua(s, l, a) : { x: s.x, y: s.y };
  }
  function Fi(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = t.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", h);
    }
    const { width: l, height: p } = i ? i.places(o, re) : je(o);
    let m = 1 / 0;
    for (const h of a)
      [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.x >= Y.x + l && h.y < Y.y + p && h.y + h.height > Y.y && (m = Math.min(m, h.x - 32 - Y.x));
    return Number.isFinite(m) ? { ...s, maxWidth: m } : s;
  }
  function Di(s) {
    let a = [];
    try {
      a = t.avoid?.() ?? [];
    } catch (l) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", l);
    }
    return a.some((l) => [l.x, l.y, l.width, l.height].every(Number.isFinite) && s.x < l.x + l.width && s.x + s.width > l.x && s.y < l.y + l.height && s.y + s.height > l.y);
  }
  function zi(s, a) {
    const l = [...Xn.get(e) ?? []].filter((g) => g !== Gt);
    if (!l.length) return null;
    const { id: p, note: m } = dr(s, a), h = { id: p, options: m }, w = wo(o, s).some((g) => o.cards.some((y) => y.id !== s && (y.id === g.parentId || y.id === g.childId)));
    for (const g of l) {
      let y = null;
      try {
        y = g.verdict(h, a);
      } catch (T) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", T);
      }
      if (y) return { board: g, ...y, reason: w ? ho : y.reason };
    }
    return null;
  }
  function Bi(s, a, l, p) {
    const { added: m, answer: h } = ft(a, l, "", !0), w = jn(l), g = () => {
      if (!m || e.nodes.one(m.id) !== m) return;
      let y;
      try {
        y = s.take(m, p, w);
      } catch (W) {
        console.warn("WORKSHOP: another board could not take the card", W);
      }
      if (y === "taken") return;
      const T = Math.round(w.x), E = Math.round(w.y);
      m.position?.(T, E, () => e.updateSelectionResizeRotate?.(), void 0, kt() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [co({ ...m.options, x: T, y: E })] });
    };
    !h || typeof h.then != "function" ? g() : h.then((y) => {
      y === !0 && !A && g();
    }, () => {
    });
  }
  const Ee = {
    governs(s) {
      if (L.get(s.id) !== s) return null;
      const a = ye(s.id)?.kind;
      return a === "card" ? { canMove: !I, canEditText: !I && !O && o.kind !== "release-plan", canConnect: Hn() } : a === "lane" ? { canMove: !1, canEditText: !I && !O } : a === "handle" ? { canMove: !I && !O, canEditText: !1, ...!re.narrow && { cursor: i ? "ew-resize" : "grab" }, ...re.narrow && { edgePan: !1 } } : ua;
    },
    onStart(s, a) {
      const l = ye(s.id), p = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (l.kind === "handle") {
        const w = I || O ? null : i ? i.handleDrag(o, Ce(s.id), p, re) : cs(Ce(s.id));
        return w ? (ae(), qe(), te && (clearTimeout(te.timer), te = null), v = { name: Ce(s.id), follow: w, last: null }, !0) : !1;
      }
      const m = l.key;
      if (I || O || !o.cards.some((w) => w.id === m)) return !1;
      ae(), qe();
      let h = null;
      try {
        h = (i?.chooser ?? t.chooseCandidate)?.(o, m, p, re) ?? null;
      } catch (w) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", w);
      }
      return R = { cardId: m, evaluate: h, grab: p, outcome: { kind: "home" } }, z(o, { skip: m }), !0;
    },
    onMove(s, a) {
      if (v) {
        v.last = v.follow(Ke(a)), z(v.last.next, { grip: v.name, layout: Fi(v.last.layout) }), q(t.onPreview, v.last.next === o ? null : v.last.next);
        return;
      }
      if (!R) return;
      const l = er(R.cardId, a, R.evaluate);
      if (ha(l, R.outcome)) return;
      R.outcome = l;
      const p = l.kind === "candidate" ? l.next : null;
      z(p ?? o, { skip: R.cardId }), q(t.onPreview, p);
    },
    onEnd(s, a) {
      if (v) {
        const { follow: w, name: g } = v, y = w(Ke(a));
        if (v = null, q(t.onPreview, null), y.refusal) {
          Nn(g, y.refusal), z(o), e.announce?.(y.refusal), q(t.onRefuse, { laneId: null, reason: y.refusal });
          const E = y.override && Rr(y.override.edit);
          E && qn(E, o.cards.find((W) => W.id === E)?.laneId ?? "", y.refusal, y.override);
        } else pt(y.next, {}) || z(o);
        const T = oo(o, Ce(s.id));
        return T ? { accept: !0, settle: T } : { accept: !1 };
      }
      if (!R) return { accept: !1 };
      const { cardId: l, evaluate: p } = R, m = er(l, a, p), h = o.cards.find((w) => w.id === l);
      if (R = null, q(t.onPreview, null), m.kind === "candidate" && i) {
        if (!pt(m.next, { cardId: l, laneId: m.laneId }, l))
          return z(o, { skip: l }), { accept: !1 };
        m.said && (Nn("card-" + l, m.said), e.announce?.(m.said));
        const w = oo(o, Ce(s.id));
        return w ? { accept: !0, settle: w } : { accept: !0 };
      }
      if (m.kind === "candidate") {
        o = m.next, z(o, { skip: l });
        const w = o.lanes.find((y) => y.id === m.laneId);
        e.announce?.(`${Z(h)} moved to ${w.label}. ${Ye(o, w.id)}.`), q(t.onChange, o, { cardId: l, laneId: m.laneId });
        const g = oo(o, Ce(s.id));
        return g ? { accept: !0, settle: g } : { accept: !0 };
      }
      if (m.kind === "refused") {
        const w = m.override ? m.override.to ?? i?.overrideWords?.(o, m.override.edit) : void 0;
        rs(Z(h), { cardId: l, laneId: m.laneId, reason: m.reason }, w ?? (i && m.laneId === h.laneId ? "there" : void 0)), m.near && Nn("card-" + l, m.reason), i ? m.override && qn(l, m.laneId, m.reason, m.override) : m.near || qn(l, m.laneId, m.reason);
      } else if (m.kind === "outside" && mo() && !Re()) {
        const w = Ct(o, l);
        if (!w) {
          const g = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, y = zi(l, a);
          if (y?.reason)
            return z(o, { skip: l }), y.board.flash(y.laneId, y.reason), e.announce?.(`${Z(h)} can't go in ${y.laneLabel}. ${y.reason} It stays where it was.`), q(t.onRefuse, { cardId: l, laneId: null, reason: y.reason }), { accept: !1 };
          if (y)
            return Bi(y.board, l, g, a), { accept: !0 };
          const T = Di(g);
          return ft(l, T ? jn(g) : g, T ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        z(o, { skip: l }), e.announce?.(w), q(t.onRefuse, { cardId: l, laneId: null, reason: w });
      } else
        z(o, { skip: l }), m.kind === "outside" && (e.announce?.(`${Z(h)} was not dropped on a lane. It stays where it was.`), q(t.onRefuse, { cardId: l, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (v) {
        v = null, q(t.onPreview, null), z(o);
        return;
      }
      const a = R && o.cards.find((l) => l.id === R.cardId);
      R = null, q(t.onPreview, null), z(o, { skip: ye(s.id)?.key }), a && e.announce?.(`Move cancelled. ${Z(a)} stays where it was.`);
    },
    onTextCommit(s, a, l) {
      const p = ye(s.id);
      if (!p || I || O) return !1;
      const m = p.kind === "card" ? vi(o.cards.find((_) => _.id === p.key) ?? {}) : null;
      m && (a = a.split(`
`).filter((_) => _.trim() !== m).join(`
`));
      let h = a.replace(/\s+/g, " ").trim();
      const w = p.kind === "lane" ? o.lanes.find((_) => _.id === p.key)?.label : void 0;
      w && h.endsWith("…") && w !== h && w.startsWith(h.slice(0, -1).trimEnd()) && (h = w);
      const g = [], y = oe(o), T = y && p.kind === "card" ? Se(y).renamed(o, p.key, h) : null;
      T && (h = T.label, g.push(...T.edits));
      const E = p.kind === "lane" ? { laneId: p.key, label: h } : { cardId: p.key, label: h };
      g.unshift(p.kind === "lane" ? { kind: "rename_lane", lane: { id: p.key }, label: h } : { kind: "rename_card", card: { id: p.key }, label: h });
      const W = $e(o, g);
      if ("refused" in W) {
        const { reason: _ } = W.refused;
        return e.announce?.(`${l} keeps its name. ${_}`), q(t.onRefuse, { ...p.kind === "lane" ? { laneId: p.key } : { cardId: p.key }, rename: E, reason: _ }), !1;
      }
      if (JSON.stringify(W.workshop) === JSON.stringify(o))
        return z(o), !1;
      const K = p.kind === "card";
      return K && e.beginHostStep?.(), o = W.workshop, p.kind === "card" && Mn.set(p.key, h), K && e.endHostStep?.(), z(o), e.announce?.(T ? W.report.edits.map((_) => _.said).join(" ") : `${l} renamed to ${h}.`), q(t.onChange, o, { rename: E, ...i ? { edits: g } : {} }), T ? !1 : h;
    },
    onKeyDown(s, a) {
      const l = ye(s.id);
      if (I || O || R || v || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (de && (de.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== de.key) && tr(), de && a.key === "Escape")
        return a.preventDefault(), tr(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (de && a.key === "Enter") {
        a.preventDefault();
        const w = de.choices[de.at];
        return de = null, q(t.onPreview, null), o = w.next, z(o), e.announce?.(w.done), q(t.onChange, o, { ...l?.kind === "card" ? { cardId: l.key } : {}, edits: w.edits }), !0;
      }
      const p = i?.keyChoices?.(o, Ce(s.id), a.key);
      if (p) {
        a.preventDefault();
        const w = [], g = [];
        for (const E of typeof p == "string" ? [] : p) {
          const W = $e(o, E.edits);
          "refused" in W ? g.push(`${E.said}: ${W.refused.reason}`) : w.push({ ...E, next: W.workshop, done: W.report.edits.map((K) => K.said).join(" ") });
        }
        if (!w.length)
          return e.announce?.(typeof p == "string" ? p : g.join(" ")), !0;
        const y = de && de.node === s.id ? (de.at + 1) % w.length : 0;
        de = { node: s.id, key: a.key.toLowerCase(), choices: w, at: y }, z(w[y].next), q(t.onPreview, w[y].next);
        const T = w.length > 1 ? ` (${y + 1} of ${w.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${w[y].said}${T} Enter to make it, Escape to cancel.`), !0;
      }
      const m = i?.keyEdit?.(o, Ce(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (m) {
        a.preventDefault();
        const w = $e(o, m);
        if ("refused" in w) {
          e.announce?.(w.refused.reason), q(t.onRefuse, { laneId: w.refused.laneId, ...l?.kind === "card" ? { cardId: l.key } : {}, reason: w.refused.reason });
          const g = m.length === 1 && w.refused.overridable ? Rr(m[0]) : null;
          g && qn(g, o.cards.find((y) => y.id === g)?.laneId ?? "", w.refused.reason, { edit: m[0] });
        } else pt(w.workshop, l?.kind === "card" ? { cardId: l.key } : {});
        return !0;
      }
      if (l?.kind !== "card") return !1;
      const h = o.cards.find((w) => w.id === l.key);
      if (!h) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), nr(h.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && Ui())
        return a.preventDefault(), nr(h.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (D?.cardId !== h.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: w, next: g, spot: y } = D;
        if (D = null, w === null)
          return q(t.onPreview, null), ft(h.id, y), !0;
        const T = o;
        o = g, z(o), Ue(w), q(t.onPreview, null);
        const E = o.lanes.find((W) => W.id === w);
        return e.announce?.(`${Z(h)} moved to ${E.label}. ${Ye(o, w)}.`), q(t.onChange, o, { cardId: h.id, laneId: w, ...i ? { edits: i.editsBetween(T, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), qe(), e.announce?.(`Move cancelled. ${Z(h)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => L.get(a.id) === a).map((a) => a.id);
      lt = s.length === 1, L.clear(), M.clear(), $.clear(), ge.clear(), N.clear(), U.clear(), R = null, D = null, z(O ?? o, { animate: !1 }), s.length === 1 && (Le = Le.then(() => {
        lt = !1;
        const a = L.get(s[0]);
        if (!A && a && !(e.getSelectedNodes?.() ?? []).length) {
          const l = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(l) : l();
        }
        hn();
      }));
    }
  };
  Ee.onFreeMove = (s, a) => {
    if (!Fn() || s.options?.isComment) return Ut();
    const l = Dn(a), p = zn(s), m = Bn(s), h = o.lanes.filter((y) => !m && rn(o, y.id, p) === null).map((y) => y.id), w = l && i?.noteUnder?.(o, Ke(a), re);
    w && (p.under = w), no(p, a);
    const g = l ? m ?? rn(o, l, p) : null;
    ee && ee.noteId === s.id && ee.laneId === l && ee.refusal === g || (ee = { noteId: s.id, laneId: l, refusal: g, open: h }, We());
  }, Ee.onFreeDrop = (s, a, l) => {
    if (Ut(), !Fn() || s.options?.isComment) return;
    const p = Dn(a);
    if (!p) return;
    const m = zn(s), h = i?.noteUnder?.(o, Ke(a), re);
    h && (m.under = h), eo(m, a), no(m, a);
    const w = o.lanes.find((y) => y.id === p), g = Bn(s) ?? rn(o, p, m);
    return g ? (ae(!1), Q = { laneId: p, reason: g, timer: setTimeout(() => ae(), 1500) }, We(), e.announce?.(`${qt(m.label)} can't go in ${w.label}. ${g}`), q(t.onRefuse, { noteId: s.id, laneId: p, reason: g }), "refused") : (Yt([{ node: s, offer: m, from: l }], p), "taken");
  }, Ee.onFreeGroupDrop = (s, a, l) => {
    if (Ut(), !Fn() || s.some((g) => g.options?.isComment)) return;
    const p = Dn(a);
    if (!p) return;
    const m = o.lanes.find((g) => g.id === p), h = s.map((g) => ({ node: g, offer: eo(zn(g), a) })), w = Ji(h, p);
    if (w) {
      ae(!1), Q = { laneId: p, reason: w, timer: setTimeout(() => ae(), 1500) }, We(), e.announce?.(`${or(h.map((g) => qt(g.offer.label)))} can't go in ${m.label}. ${w}`);
      for (const { node: g } of h) q(t.onRefuse, { noteId: g.id, laneId: p, reason: w });
      return "refused";
    }
    return Yt(h.map((g, y) => ({ ...g, from: l?.[y] })), p), "taken";
  }, Ee.onFreeTextCommit = (s) => {
    if (!Fn() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, l = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, p = Dn(l);
    if (!p) return;
    const m = eo(zn(s), l), h = o.lanes.find((W) => W.id === p), w = Bn(s) ?? rn(o, p, m);
    if (!w) {
      Yt([{ node: s, offer: m }], p);
      return;
    }
    ae(!1), Q = { laneId: p, reason: w, timer: setTimeout(() => ae(), 1500) }, We(), e.announce?.(`${qt(m.label)} can't go in ${h.label}. ${w} It is beside the board.`), q(t.onRefuse, { noteId: s.id, laneId: p, reason: w });
    const { width: g } = je(o), y = jn({ x: Y.x + g + 32, y: a.y ?? Y.y, width: a.width ?? 0, height: a.height ?? 0 }), T = Math.round(y.x), E = Math.round(y.y);
    s.position(T, E, () => e.updateSelectionResizeRotate?.(), void 0, kt() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [co({ ...s.options, x: T, y: E })] });
  }, Ee.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [..._e], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Ee.onUndoRestore = (s, a) => {
    if (A) return;
    const l = new Map((s?.cards ?? []).map((h) => [h.id, h])), p = new Map(s?.pairs ?? []), m = (h) => _e.get(h) ?? p.get(h) ?? h;
    for (const h of a.added) {
      const w = m(h), g = o.cards.find((T) => T.id === w);
      if (!g || l.has(w)) continue;
      o = X({ ...o, cards: o.cards.filter((T) => T !== g), lines: kn(o.lines, w, h) }), z(o);
      const y = q(t.onChange, o, { cardId: w, cardToNote: { noteId: h }, via: "undo" });
      e.holdTrade?.(h, y), po(y);
    }
    for (const h of a.removed) {
      const w = m(h), g = l.get(w);
      if (!g || o.cards.some((j) => j.id === w)) continue;
      const y = (s?.lines ?? []).filter((j) => j.parentId === w || j.childId === w), T = Po(o, g), E = {
        id: w,
        label: T,
        ...g.look ? { look: g.look } : {},
        ...g.asNote ? { asNote: g.asNote } : {},
        ...y.length ? { lines: y } : {}
      }, W = [g.laneId, ...o.lanes.map((j) => j.id)].find((j) => Qn(o, j, E));
      if (!W) {
        e.announce?.(`${Z(g)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = ns(Qn(o, W, E), w, s?.cards ?? []), w !== h && _e.set(h, w), z(o);
      const K = o.cards.findIndex((j) => j.id === w), _ = o.cards.slice(K + 1).find((j) => j.laneId === W)?.id, H = q(t.onChange, o, { cardId: w, laneId: W, noteToCard: {
        noteId: h,
        label: T,
        ...g.look ? { look: g.look } : {},
        ...g.asNote ? { asNote: g.asNote } : {},
        ..._ ? { before: _ } : {},
        ...y.length ? { lines: kn(y, w, h) } : {}
      }, via: "undo" });
      e.holdTrade?.(h, H), po(H);
    }
    for (const h of l.values()) {
      const w = o.cards.find((T) => T.id === h.id);
      if (!w || w.label === h.label || Mn.get(h.id) !== w.label) continue;
      const g = [{ kind: "rename_card", card: { id: h.id }, label: h.label }], y = $e(o, g);
      "refused" in y || (o = y.workshop, Mn.set(h.id, h.label), z(o), e.announce?.(`${Z(w)} is called ${Z(h)} again.`), q(t.onChange, o, { rename: { cardId: h.id, label: h.label }, ...i ? { edits: g } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && es(s.lines);
  };
  let Ht = !1;
  Ee.onNodeAdded = (s) => {
    A || Ht || L.get(s.id) === s || (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (Ht = !0, queueMicrotask(() => {
      Ht = !1, A || We();
    }));
  }, Ee.onLine = (s, a) => {
    A || queueMicrotask(() => {
      A || Xi(s, a);
    });
  };
  const Hi = e.setDragPolicy(Ee), Gt = {
    verdict(s, a) {
      if (!Fn()) return null;
      const l = Dn(a);
      if (!l) return null;
      const p = zn(s), m = i?.noteUnder?.(o, Ke(a), re);
      return m && (p.under = m), no(p, a), { laneId: l, laneLabel: o.lanes.find((h) => h.id === l).label, reason: Bn(s) ?? rn(o, l, p) };
    },
    take: (s, a, l) => Ee.onFreeDrop?.(s, a, l),
    flash(s, a) {
      A || !o.lanes.some((l) => l.id === s) || (ae(!1), Q = { laneId: s, reason: a, timer: setTimeout(() => ae(), 1500) }, We());
    }
  };
  Xn.has(e) || Xn.set(e, /* @__PURE__ */ new Set()), Xn.get(e).add(Gt);
  const Gi = t.onSelect || u || t.onRuleEdit ? e.onSelectionChange?.(() => {
    hn(), wr(), st === "selected" && wn();
  }) : void 0;
  let ct = null;
  const Zo = (s) => {
    const l = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, p = l && L.has(l) ? pr(l) : null;
    p !== ct && (ct = p, wr());
  };
  u && e.element?.addEventListener?.("pointerover", Zo);
  const Vo = (s) => {
    if (D && qe(), k && !s?.target?.closest?.("[data-board-pick]") && (k = null, Oe && gn(Oe), queueMicrotask(hn)), Wn = null, en && (clearTimeout(en), en = null), !s || A || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((h) => ue(ne.lane(h.id))));
    if ((e.getSelectedNodes?.() ?? []).some((h) => !a.has(h?.id))) return;
    const l = o.lanes.flatMap((h) => [ne.caption(h.id), ne.column(h.id)]).map((h) => L.get(ue(h))).filter(Boolean), p = l.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), l, { padding: 0 }) : null, m = p ? ye(p.id) : null;
    m && (Wn = { pointerId: s.pointerId, laneId: m.key, x: s.clientX, y: s.clientY });
  }, Xo = (s) => {
    const a = Wn;
    Wn = null, !(!a || s.pointerId !== a.pointerId || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 6) && (en = setTimeout(() => {
      if (en = null, A || R || v || !o.lanes.some((p) => p.id === a.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const l = L.get(ue(ne.lane(a.laneId)));
      l && e.selectNodes?.([l]);
    }, 350));
  }, Qo = () => {
    Wn = null;
  };
  e.element?.addEventListener?.("pointerdown", Vo, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", Xo, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", Qo, !0), as(), z(o, { animate: !1 });
  function er(s, a, l) {
    const p = o.cards.find((E) => E.id === s);
    if (!p) return { kind: "outside" };
    if (i) {
      const E = Ke(a), W = i.refusalAt(o, s, R?.grab ?? { x: 0, y: 0 }, E, re);
      if (W && !W.lands) return { kind: "refused", laneId: W.laneId, reason: W.reason, ...W.override && { override: W.override } };
      const { width: K, height: _ } = je(o), H = E.y >= 0 && E.y <= _;
      if (W?.override && H && (E.x < -40 || E.x > K + 40)) return { kind: "refused", laneId: W.laneId, reason: W.reason, override: W.override };
      if (E.x < -40 || E.y < -40 || E.x > K + 40 || E.y > _ + 40) return { kind: "outside" };
      let j = o;
      try {
        j = l?.(E) ?? o;
      } catch (ie) {
        console.warn("WORKSHOP: the board kit's chooser threw", ie);
      }
      return JSON.stringify(j) === JSON.stringify(o) ? W ? { kind: "refused", laneId: W.laneId, reason: W.reason, near: !0, ...W.override && { override: W.override } } : { kind: "home" } : { kind: "candidate", laneId: j.cards.find((ie) => ie.id === s)?.laneId ?? p.laneId, next: j, ...W && { said: W.reason } };
    }
    const m = o.lanes.map((E) => L.get(ue(ne.column(E.id)))).filter(Boolean), h = e.hitTestNodes(a, m, { padding: 6 }), w = h ? ye(h.id).key : null;
    if (!w) return { kind: "outside" };
    if (w === p.laneId) return { kind: "home" };
    const g = ln(o, s, w);
    if (!g) return { kind: "refused", laneId: w, reason: Be(o, s, w) ?? "That move is not available." };
    if (!l) return { kind: "candidate", laneId: w, next: g };
    let y = null;
    try {
      y = l({ x: a.x - Y.x, y: a.y - Y.y });
    } catch (E) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", E), { kind: "candidate", laneId: w, next: g };
    }
    const T = y?.cards.find((E) => E.id === s)?.laneId;
    return !y || !T || T === p.laneId ? { kind: "home" } : { kind: "candidate", laneId: T, next: y };
  }
  function Ui() {
    return i ? !1 : new Set(ze(o, { layout: re }).places.map((s) => s.row)).size > 1;
  }
  function nr(s, a, l = !1) {
    const p = o.cards.find((_) => _.id === s), m = Fr(o, s), h = D?.cardId === s && D.laneId === null ? D.side : void 0;
    if (h !== void 0) {
      if (l || a === h) return;
      const _ = h > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (qe(), _.id === p.laneId) {
        Ue(_.id, O ?? o), e.announce?.(`${Z(p)} is back in ${_.label}.`);
        return;
      }
      if (m.includes(_)) {
        const j = ln(o, s, _.id);
        D = { cardId: s, laneId: _.id, next: j }, z(j), Ue(_.id, j), q(t.onPreview, j), e.announce?.(`${Z(p)} to ${_.label}: ${Ye(j, _.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const H = Be(o, s, _.id) ?? "That move is not available.";
      ae(), Q = { laneId: _.id, reason: H, timer: setTimeout(() => ae(), 1500) }, z(O ?? o), Ue(_.id, O ?? o), e.announce?.(`${Z(p)} can't move to ${_.label}. ${H}`), q(t.onRefuse, { cardId: s, laneId: _.id, reason: H });
      return;
    }
    const w = D?.cardId === s ? D.laneId : p.laneId;
    let g;
    if (l) {
      const { places: _ } = ze(o, { layout: re }), H = _.find((j) => j.laneId === w);
      g = _.filter((j) => j.column === H.column && (j.row - H.row) * a > 0).sort((j, ie) => (j.row - ie.row) * a).map((j) => o.lanes.find((ie) => ie.id === j.laneId));
    } else {
      const _ = o.lanes.findIndex((H) => H.id === w);
      g = a > 0 ? o.lanes.slice(_ + 1) : o.lanes.slice(0, _).reverse();
    }
    const y = g[0] && !m.includes(g[0]) ? g[0] : null, T = y !== null && ce?.cardId === s && ce.laneId === y.id;
    if (ce = null, y && !T) {
      const _ = Be(o, s, y.id) ?? "That move is not available.", H = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: y.id } } } : void 0;
      if (!!t.confirmOverride && !I && !O && !Re() && (i ? !("refused" in $e(o, [{ ...H.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : tt(o, s, y.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        ae(), qe(), Q = { laneId: y.id, reason: _, timer: setTimeout(() => ae(), 1500) }, z(O ?? o), Ue(y.id, O ?? o), e.announce?.(`${Z(p)} can't move to ${y.label} by this board's rules. ${_} Move it anyway? Cancel, then press the arrow again to pass over it.`), ce = { cardId: s, laneId: y.id }, qn(s, y.id, _, H);
        return;
      }
    }
    const E = g.find((_) => m.includes(_)), W = y && E ? `${Z(p)} can't go in ${y.label}: ${Be(o, s, y.id) ?? "that move is not available."} ` : "";
    if (ae(), !E) {
      const _ = g[0];
      if (!_) {
        if (!l && mo()) {
          const j = Ct(o, s);
          if (j) {
            e.announce?.(j), q(t.onRefuse, { cardId: s, laneId: null, reason: j });
            return;
          }
          qi(p, a);
          return;
        }
        e.announce?.(`${Z(p)} has no lane to move to on that side.`);
        return;
      }
      const H = Be(o, s, _.id) ?? "That move is not available.";
      Q = { laneId: _.id, reason: H, timer: setTimeout(() => ae(), 1500) }, z(D?.next ?? O ?? o), Ue(_.id, D?.next ?? O ?? o), e.announce?.(`${Z(p)} can't move to ${_.label}. ${H}`), q(t.onRefuse, { cardId: s, laneId: _.id, reason: H });
      return;
    }
    if (E.id === p.laneId) {
      qe(), Ue(E.id, O ?? o), e.announce?.(`${Z(p)} is back in ${E.label}.`);
      return;
    }
    const K = ln(o, s, E.id);
    D = { cardId: s, laneId: E.id, next: K }, z(K), Ue(E.id, K), q(t.onPreview, K), e.announce?.(`${W}${Z(p)} to ${E.label}: ${Ye(K, E.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function Ue(s, a = o) {
    const l = i ? ls(a, ne.column(s)) : ze(a, { layout: re, rows: fr() }).places.find((y) => y.laneId === s), p = e.canvas?.viewbox?.();
    if (!l || !p || !(p.width > 0) || !(p.height > 0)) return;
    const m = 16, h = (y, T, E, W) => T + m * 2 >= W || y - m < E ? y - m - E : y + T + m > E + W ? y + T + m - (E + W) : 0, w = h(Y.x + l.x, l.width, p.x, p.width), g = h(Y.y + l.y, l.height, p.y, p.height);
    (w || g) && e.panBy?.({ x: w, y: g });
  }
  function hn() {
    if (!t.onSelect || lt) return;
    const s = A ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && L.get(s[0].id) === s[0] ? ye(s[0].id) : null;
    k && s.some((w) => !C.has(w.id)) && (k = null, Oe && gn(Oe));
    const [l, p] = k ? k.split(">") : [], m = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : l && p && !a ? { path: { from: l, to: p } } : null, h = m ? JSON.stringify(m) : null;
    h !== fn && (fn = h, q(t.onSelect, m));
  }
  function tr() {
    de && (de = null, z(o), q(t.onPreview, null));
  }
  function qe() {
    D && (D = null, q(t.onPreview, null), z(O ?? o));
  }
  function qi(s, a) {
    const { width: l } = je(o), p = L.get(ue(ne.card(s.id)))?.options, m = p?.width ?? 228, h = jn({
      x: a > 0 ? Y.x + l + 32 : Y.x - m - 32,
      y: p?.y ?? Y.y,
      width: m,
      height: p?.height ?? 76
    }, a), w = Br(o, s.id);
    D = { cardId: s.id, laneId: null, side: a, spot: h, next: o }, z(o), q(t.onPreview, w), e.announce?.(`${Z(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function Re() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function Fn() {
    return !A && !I && !O && !R && !Re() && mo();
  }
  function Ut() {
    ee && (ee = null, A || We());
  }
  function Dn(s) {
    const a = o.lanes.map((p) => L.get(ue(ne.column(p.id)))).filter(Boolean), l = e.hitTestNodes(s, a, { padding: 6 });
    return l ? ye(l.id)?.key ?? null : null;
  }
  function zn(s) {
    const a = s.options ?? {}, l = wi({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), p = String(a.text ?? ""), m = p.replace(/\s+/g, " ").trim(), h = {};
    p.trim() !== m && p.length <= 4e3 && (h.text = p.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (h.shape = a.shape);
    for (const g of ["width", "height"]) Number.isFinite(a[g]) && a[g] >= 10 && a[g] <= 4e3 && (h[g] = Math.round(a[g]));
    if ($o(a.image)) {
      h.image = { src: a.image };
      for (const [g, y] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[y]) && a[y] >= 1 && a[y] <= 2e4 && (h.image[g] = a[y]);
    }
    a.link?.data && jr({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (h.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const w = Ki(s);
    return { id: s.id, label: m, ...l ? { look: l } : {}, ...Object.keys(h).length ? { asNote: h } : {}, ...w.length ? { lines: w } : {} };
  }
  function Ki(s) {
    const a = /* @__PURE__ */ new Map(), l = (p) => typeof p == "string" && !!L.get(p) && L.get(p) === e.nodes.one(p);
    for (const p of s.relationships?.getAssociations?.() ?? [])
      (p.targetPoint || !l(p.childId)) && a.set(p.id, Gn(p));
    for (const p of e.nodes?.allNodes ?? [])
      if (!(p === s || l(p.id)))
        for (const m of p.relationships?.getAssociations?.() ?? [])
          m.childId === s.id && !m.targetPoint && a.set(m.id, Gn(m));
    for (const p of wo(o, s.id)) a.set(p.id, p);
    return [...a.values()];
  }
  function or(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function Ji(s, a) {
    for (const { node: h } of s) {
      const w = Bn(h);
      if (w) return w;
    }
    const l = o.lanes.find((h) => h.id === a), p = Xe(o, a);
    if (l.capacity !== void 0 && !l.station && p + s.length > l.capacity) {
      const h = l.capacity - p;
      return h > 0 ? `It has room for ${h} more ${h === 1 ? "card" : "cards"}.` : `It already holds ${p} of ${l.capacity} ${l.capacity === 1 ? "card" : "cards"}.`;
    }
    let m = o;
    for (const { offer: h } of s) {
      const w = rn(m, a, h);
      if (w) return w;
      m = Qn(m, a, h);
    }
    return null;
  }
  function Bn(s) {
    if (s.options?.image && !$o(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !jr({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : Yi(s) ? ho : null;
  }
  function pn(s) {
    return !!s && L.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function Yi(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && pn(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !pn(a))) {
        for (const l of a.relationships?.getAssociations?.() ?? []) if (l.childId === s.id && !l.targetPoint) return !0;
      }
    return !1;
  }
  const qt = (s) => s || "This note", Z = (s) => s.label || "The empty card", rr = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : ca[a] ?? "shape";
  }, Kt = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, ir = (s) => {
    const a = s.flatMap((l) => {
      const p = rr(l.asNote?.shape);
      return p ? [{ card: l, word: p }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: l } = a[0];
      return l === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${Kt(l)}: drag it off the board to get its ${l} back.`;
    }
    return " " + a.map(({ card: l, word: p }) => p === "shape" ? `${Z(l)} had its own shape` : `${Z(l)} was ${Kt(p)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, Zi = (s) => {
    const a = rr(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${Kt(a)} again.` : "";
  };
  function Hn() {
    return !A && !I && !O && !Re() && Ta(o);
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
    const l = s.targetPoint;
    return l && Number.isFinite(l.x) && Number.isFinite(l.y) && (a.targetPoint = { x: l.x, y: l.y }, delete a.targetAnchor), a;
  }
  function sr(s, a) {
    const l = { ...s };
    return l.showParentArrow = a.showChildArrow ?? !0, l.showChildArrow = a.showParentArrow ?? !1, delete l.sourceAnchor, delete l.targetAnchor, a.targetAnchor && (l.sourceAnchor = a.targetAnchor), a.sourceAnchor && (l.targetAnchor = a.sourceAnchor), l;
  }
  function ar(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (L.get(s.id) === s) {
      const a = ye(s.id);
      return a?.kind === "card" && o.cards.some((l) => l.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || pn(s) ? null : s.id;
  }
  function Jt(s, a) {
    if (s.cards.some((p) => p.id === a)) {
      const p = L.get(ue(ne.card(a)));
      return p?.relationships && p.svgGroup ? p : null;
    }
    const l = e.nodes.one(a);
    return l && L.get(a) !== l && !pn(l) && l.svgGroup ? l : null;
  }
  function lr(s) {
    const a = [];
    for (const l of s) {
      const p = e.nodes.one(l.parentId);
      if (!p?.relationships || L.get(p.id) === p || p.relationships.hasAssociationId?.(l.id)) continue;
      if (l.targetPoint) {
        const w = p.relationships.addFloatingAssociation(l.targetPoint, Vn(l));
        a.push({ type: "addRelationship", data: { ...w } });
        continue;
      }
      const m = e.nodes.one(l.childId);
      if (!m || L.get(m.id) === m) continue;
      const h = p.relationships.addAssociation(m, Vn(l));
      a.push({ type: "addRelationship", data: { ...h } });
    }
    return a;
  }
  function Vi(s) {
    const a = /* @__PURE__ */ new Set();
    for (const l of s.lines ?? []) {
      if (l.targetPoint) {
        const W = Jt(s, l.parentId);
        if (!W || L.get(W.id) !== W) continue;
        const K = { ...l, parentId: W.id }, _ = JSON.stringify(K);
        a.add(l.id);
        const H = ge.get(l.id);
        if (H && H.key === _ && H.holder === W && !H.other && W.relationships.hasAssociationId?.(l.id)) continue;
        H && e.nodes.one(H.holder.id) === H.holder && H.holder.relationships?.removeAssociation?.(l.id), W.relationships.addFloatingAssociation(l.targetPoint, Vn(K)), ge.set(l.id, { holder: W, other: null, swapped: !1, key: _ });
        continue;
      }
      const p = Jt(s, l.parentId), m = Jt(s, l.childId);
      if (!p || !m || p === m) continue;
      const h = L.get(p.id) !== p, w = h ? m : p, g = h ? p : m, y = h ? sr({ ...l, parentId: w.id, childId: g.id }, l) : { ...l, parentId: w.id, childId: g.id }, T = JSON.stringify(y);
      a.add(l.id);
      const E = ge.get(l.id);
      E && E.key === T && E.holder === w && E.other === g && w.relationships.hasAssociationId?.(l.id) || (E && e.nodes.one(E.holder.id) === E.holder && E.holder.relationships?.removeAssociation?.(l.id), w.relationships.addAssociation(g, Vn(y)), ge.set(l.id, { holder: w, other: g, swapped: h, key: T }));
    }
    for (const [l, p] of [...ge])
      a.has(l) || (e.nodes.one(p.holder.id) === p.holder && p.holder.relationships?.hasAssociationId?.(l) && p.holder.relationships.removeAssociation(l), ge.delete(l));
  }
  function ut(s) {
    const a = s.parentId ? e.nodes.one(s.parentId) : null, l = s.id ?? s.childId;
    !a?.relationships || !l || e.withPolicyAuthority(() => {
      (a.relationships.hasAssociationId?.(l) || !s.id) && a.relationships.removeAssociation(l);
    });
  }
  let Un = null;
  function Xi(s, a) {
    if (s === "addRelationship") {
      if (ge.get(a?.id)?.holder.id === a?.parentId) return;
      const l = !!a?.targetPoint, p = e.nodes.one(a?.parentId), m = l ? null : e.nodes.one(a?.childId), h = ar(p), w = l ? null : ar(m);
      if (pn(p)) return;
      const g = Un?.lineId === a?.id ? o.lines?.find((K) => K.id === a?.id) : void 0;
      g && (Un = null);
      const y = (K) => {
        ut(a), g && z(O ?? o), e.announce?.(K), q(t.onRefuse, { reason: K, laneId: null });
      };
      if (!Hn()) {
        ut(a), g && z(O ?? o);
        return;
      }
      if (pn(m)) return y(ho);
      if (!h || !w && !l) return y(g ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const T = l ? String(a.childId) : w;
      if (g) {
        const K = o.cards.some((ie) => ie.id === h), _ = !l && o.cards.some((ie) => ie.id === w);
        if (!K && !_) return nn({ remove: g.id });
        const H = { ...Gn(a), id: g.id, parentId: h, childId: T }, j = et(o, H);
        if (j) return y(j);
        ut(a), nn({ set: H });
        return;
      }
      const E = Ti(o, h, T, Gn(a)), W = et(o, E);
      if (W) return y(W);
      ut(a), nn({ set: E });
      return;
    }
    if (s === "removeRelationship") {
      const l = [...ge].find(([m, h]) => (m === a?.id || !a?.id && h.other?.id === a?.childId) && h.holder.id === a?.parentId)?.[0];
      if (!l) return;
      const p = ge.get(l);
      if (ge.delete(l), e.nodes.one(p.holder.id) !== p.holder || p.other && e.nodes.one(p.other.id) !== p.other || !Hn())
        return Hn() || A ? void 0 : z(O ?? o);
      Un = { lineId: l }, queueMicrotask(() => {
        A || Un?.lineId !== l || (Un = null, nn({ remove: l }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const l of Array.isArray(a) ? a : [a]) {
        const p = [...ge].find(([E, W]) => E === l?.associationId && W.holder.id === l?.id);
        if (!p) continue;
        const [m, h] = p, w = o.lines?.find((E) => E.id === m), g = h.holder.relationships?.getAssociations?.().find((E) => E.id === m);
        if (!w || !g) continue;
        if (!Hn()) {
          z(O ?? o);
          continue;
        }
        const y = Gn(g), T = h.swapped ? sr({ ...y, id: w.id, parentId: w.parentId, childId: w.childId }, y) : { ...y, id: w.id, parentId: w.parentId, childId: w.childId };
        JSON.stringify(Qi(T)) !== JSON.stringify(w) && (ge.set(m, { ...h, key: "" }), nn({ set: T }));
      }
  }
  function Qi(s) {
    return Lt({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function nn(s) {
    const a = o.lines?.find((g) => g.id === ("set" in s ? s.set.id : s.remove)), l = "set" in s ? Lt(o, s.set) : Hr(o, s.remove);
    if (!l || l === o) return;
    e.beginHostStep?.(), o = l, e.endHostStep?.(), z(O ?? o);
    const p = "set" in s ? s.set : a, m = [p.parentId, p.childId].map((g) => o.cards.find((y) => y.id === g)?.label ?? e.nodes.one(g)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), h = (g) => m[g] || (g === 1 && p.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${h(0)} to ${h(1)} changed.` : p.targetPoint ? `${h(0)} has a line to a point on the canvas.` : `${h(0)} is joined to ${h(1)}.` : `The line from ${h(0)} to ${h(1)} was taken away.`);
    const w = q(t.onChange, o, { line: s });
    po(w, () => {
      if (A || o !== l) return;
      const g = a ? Lt(o, a) : "set" in s ? Hr(o, s.set.id) : null;
      g && (o = g, z(O ?? o));
    });
  }
  function es(s) {
    const a = new Map(s.map((p) => [p.id, p])), l = new Map((o.lines ?? []).map((p) => [p.id, p]));
    for (const p of l.keys()) a.has(p) || nn({ remove: p });
    for (const [p, m] of a)
      JSON.stringify(l.get(p)) !== JSON.stringify(m) && et(o, m) === null && nn({ set: m });
  }
  function Yt(s, a) {
    let l = o;
    const p = /* @__PURE__ */ new Map(), m = s.map(({ node: y, offer: T, from: E }) => {
      let W = T.lines;
      for (const [H, j] of p) W = kn(W, H, j);
      l = Qn(l, a, { ...T, ...W ? { lines: W } : {} });
      const K = l.cards[l.cards.length - 1];
      K.id !== y.id && p.set(y.id, K.id);
      const _ = { ...y.options ?? {}, ...E ? { x: E.x, y: E.y } : {} };
      return { node: y, card: K, kept: _, lines: kn(W ?? [], y.id, K.id), under: T.under, day: T.day };
    });
    e.beginHostStep?.(), o = l;
    let h = o;
    for (const { node: y, card: T } of m)
      T.id !== y.id && _e.set(y.id, T.id), Pn.set(ue(ne.card(T.id)), { x: y.options?.x ?? 0, y: y.options?.y ?? 0 }), mn(() => e.removeNode(y.id));
    e.endHostStep?.(), z(o), ts(ue(ne.card(m[0].card.id)));
    const w = m.length === 1 && zr(o, m[0].card) === "" && m[0].card.label ? m[0].card : null;
    w && os(ue(ne.card(w.id)), w.label);
    const g = o.lanes.find((y) => y.id === a);
    e.announce?.(m.length === 1 ? `${Z(m[0].card)} is now a card in ${g.label}. ${Ye(o, a)}.${ir([m[0].card])}` : `${or(m.map(({ card: y }) => Z(y)))} are now cards in ${g.label}. ${Ye(o, a)}.${ir(m.map(({ card: y }) => y))}`);
    for (const { node: y, card: T, kept: E, lines: W, under: K, day: _ } of m) {
      const H = { cardId: T.id, laneId: a, noteToCard: {
        noteId: y.id,
        label: Po(o, T),
        ...K && { under: K },
        ..._ !== void 0 && { day: _ },
        ...T.look ? { look: T.look } : {},
        ...T.asNote ? { asNote: T.asNote } : {},
        ...W.length ? { lines: W } : {}
      } }, j = () => {
        o !== h || !o.cards.some((Ie) => Ie.id === T.id) || (o = X({ ...o, cards: o.cards.filter((Ie) => Ie.id !== T.id), lines: kn(o.lines, T.id, y.id) }), h = o, z(o));
      }, ie = q(t.onChange, o, H);
      e.holdTrade?.(y.id, ie), cr(ie, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: y.id, isComment: !1 } }]);
      }, () => {
        if (!A) {
          if (j(), !e.nodes.one(E.id)) {
            e.beginHostStep?.();
            const Ie = mn(() => e.addNode({ ...E }));
            Ie && (Ie.announcedByCreator = !0), e.endHostStep?.();
            const Jn = kn(W, T.id, y.id).filter((fe) => !o.cards.some((Yn) => Yn.id === fe.parentId || Yn.id === fe.childId));
            Ie?.ready?.then?.(() => {
              A || mn(() => lr(Jn));
            });
          }
          e.announce?.(`${Z(T)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        A || (j(), e.keepTrade?.(y.id), e.announce?.(`Someone else put ${Z(T)} on the board first.`));
      });
    }
  }
  function dr(s, a) {
    const l = o.cards.find((E) => E.id === s), p = M.get(ue(ne.card(s))) ?? {}, m = hi(l), h = e.nodes.one(m) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : m, w = (_n.cornerRadius ?? 0) > 0, g = l.asNote, y = zr(o, l), T = {
      id: h,
      x: Math.round(a.x),
      y: Math.round(a.y),
      width: g?.width ?? p.width ?? 228,
      height: g?.height ?? p.height ?? 76,
      text: y,
      shape: g?.shape ?? (w ? "roundedrectangle" : "rectangle"),
      backgroundColor: l.look?.backgroundColor ?? p.backgroundColor,
      fontColor: l.look?.textColor ?? p.foregroundColor,
      fontSize: l.look?.fontSize ?? p.fontSize,
      borderColor: l.look?.borderColor ?? p.borderColor,
      borderWidth: l.look?.borderWidth ?? p.borderWidth,
      ...l.look?.fontFamily ?? p.fontFamily ? { fontFamily: l.look?.fontFamily ?? p.fontFamily } : {}
    };
    g?.image && Object.assign(T, {
      image: g.image.src,
      ...g.image.width ? { imageOrigWidth: g.image.width } : {},
      ...g.image.height ? { imageOrigHeight: g.image.height } : {}
    }), g?.link && (T.link = { ...g.link });
    for (const E of Object.keys(T)) T[E] === void 0 && delete T[E];
    return { id: h, note: T };
  }
  function ft(s, a, l = "", p = !1) {
    const m = o.cards.find((fe) => fe.id === s), h = o.lanes.find((fe) => fe.id === m.laneId), w = o.cards.findIndex((fe) => fe.id === s), g = o.cards.slice(w + 1).find((fe) => fe.laneId === m.laneId)?.id, { id: y, note: T } = dr(s, a), E = m.asNote, W = wo(o, s), { leave: K } = Na(o, s, y), _ = Br(o, s, y);
    e.beginHostStep?.(), o = _;
    const H = o;
    y !== s ? _e.set(y, s) : _e.delete(y);
    const j = mn(() => e.addNode(T));
    j && (j.announcedByCreator = !0), e.endHostStep?.(), z(o);
    const ie = Promise.resolve(j?.ready).then(() => A || !j || e.nodes.one(y) !== j ? [] : mn(() => lr(K))).catch(() => []);
    j?.ready?.then?.(() => {
      if (A || e.nodes.one(y) !== j) return;
      const fe = () => e.selectNodes?.([j]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(fe) : fe();
    }), p || e.announce?.(`${Z(m)} is now a note on the canvas.${l} ${h.label}: ${Ye(o, h.id)}.${Zi(E?.shape)}`);
    const Ie = () => {
      e.nodes.one(y) === j && (e.beginHostStep?.(), mn(() => e.removeNode(y)), e.endHostStep?.());
    }, Jn = q(t.onChange, o, { cardId: s, cardToNote: { noteId: y } });
    return e.holdTrade?.(y, Jn), cr(Jn, () => {
      ie.then((fe) => {
        j && e.nodes.one(y) === j && e.sendHeld?.([{ type: "onNodeAdded", data: { id: y, nodeOptions: co(j.options) } }, ...fe]);
      });
    }, () => {
      if (!A) {
        if (Ie(), o === H && !o.cards.some((fe) => fe.id === s)) {
          const fe = {
            id: s,
            label: m.label,
            ...m.look ? { look: m.look } : {},
            ...m.asNote ? { asNote: m.asNote } : {},
            ...W.length ? { lines: W } : {}
          }, Yn = Qn(o, m.laneId, fe, g);
          Yn && (o = Yn, z(o));
        }
        e.announce?.(`${Z(m)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      A || (Ie(), e.keepTrade?.(y), e.announce?.(`Someone else took ${Z(m)} off the lanes first.`));
    }), { added: j, answer: Jn };
  }
  function ns(s, a, l) {
    const p = l.map((y) => y.id), m = p.indexOf(a), h = s.cards.find((y) => y.id === a);
    if (m < 0 || !h) return s;
    const w = s.cards.filter((y) => y !== h), g = w.findIndex((y) => p.indexOf(y.id) > m);
    return w.splice(g < 0 ? w.length : g, 0, h), X({ ...s, cards: w });
  }
  function ts(s) {
    Le = Le.then(() => {
      const a = L.get(s);
      if (A || !a) return;
      const l = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(l) : l();
    });
  }
  function os(s, a) {
    Le = Le.then(() => {
      const l = L.get(s);
      A || I || !l?.editor?.startInline || l.editor.startInline({ text: a, caret: "all" });
    });
  }
  function mn(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function cr(s, a, l, p) {
    if (!s || typeof s.then != "function") return a();
    const m = s.then((h) => {
      h === !0 ? a() : h === !1 ? l() : h === "taken" && p();
    }, () => l());
    e.holdUntil?.(m);
  }
  function qn(s, a, l, p) {
    if (!t.confirmOverride || I || O || Re()) return;
    const m = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, h = (_, H) => {
      if (!p) {
        const ie = tt(_, s, a, H);
        return ie && { next: ie };
      }
      const j = $e(_, [{ ...p.edit, override: !0 }], { actor: { by: H.by, via: "chat" }, now: H.at });
      return "refused" in j ? null : { next: j.workshop, said: j.report.edits.map((ie) => ie.said).join(" ") };
    }, w = h(o, m);
    if (!w) return;
    const g = o.cards.find((_) => _.id === s), y = o.lanes.find((_) => _.id === a);
    if (!g) return;
    const T = w.next.cards.find((_) => _.id === s)?.override?.sentence ?? l, E = p?.to ?? (p && i?.overrideWords?.(o, p.edit));
    let W;
    const K = { cardId: s, laneId: a, card: g.label, lane: y?.label ?? "", reason: T, ...E && { to: E } };
    try {
      W = t.confirmOverride(K);
    } catch (_) {
      console.error("WORKSHOP: confirmOverride threw", _);
      return;
    }
    Promise.resolve(W).then((_) => {
      if (_ !== !0 || A || I || O || Re()) return;
      const H = o.cards.find((Ie) => Ie.id === s), j = H && h(o, { by: q(t.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!H || !j) {
        e.announce?.(`${H ? Z(H) : "That card"} can't be moved ${E ?? "to " + (y?.label ?? "there")} now.`);
        return;
      }
      o = j.next, z(o), e.announce?.(j.said ?? `${Z(H)} moved to ${y?.label ?? ""} anyway. ${T}`);
      const ie = o.cards.find((Ie) => Ie.id === s)?.laneId ?? a;
      q(t.onChange, o, { cardId: s, laneId: ie, override: !0, reason: T, ...p && { edits: [{ ...p.edit, override: !0 }] } });
    }, () => {
    });
  }
  function rs(s, a, l) {
    ae(!1), Q = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => ae(), 1500) }, z(o, { skip: a.cardId });
    const p = o.lanes.find((m) => m.id === a.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${l ?? "to " + (p?.label ?? "that lane")}. ${a.reason}`), q(t.onRefuse, a);
  }
  function ae(s = !0) {
    Q && (clearTimeout(Q.timer), Q = null, s && !A && We());
  }
  function We() {
    z(R && R.outcome.kind === "candidate" ? R.outcome.next : D?.next ?? O ?? o, { skip: R?.cardId });
  }
  function ur(s) {
    const a = gr(s, fr()), l = new Map(a.map((h) => [h.options.id, h.options])), p = (h, w, g, y = !1) => {
      const T = l.get(ne.column(h));
      T && (T.borderColor = w, T.borderWidth = g, delete T.borderStyle);
      const E = y && l.get(ne.lane(h));
      E && (E.borderColor = w, E.borderWidth = g);
    }, m = R?.cardId ?? D?.cardId;
    if (be = /* @__PURE__ */ new Map(), m) {
      const h = o.cards.find((y) => y.id === m)?.laneId, w = Fr(o, m);
      if (!i || i.laneCues)
        for (const y of w) y.id !== h && (p(y.id, _r, 2), be.set(y.id, "open"));
      if (i?.laneCues) {
        for (const y of o.lanes) if (!w.includes(y)) {
          const T = l.get(ne.column(y.id));
          T && (T.backgroundColor = "#e9e8e2"), be.set(y.id, "closed");
        }
      }
      const g = R ? R.outcome : D?.laneId ? { kind: "candidate", laneId: D.laneId } : null;
      g?.kind === "candidate" && (p(g.laneId, Nr, 3, !0), be.set(g.laneId, "over")), g?.kind === "refused" && (p(g.laneId, fo, 3), be.set(g.laneId, "refused"));
    }
    if (ee && !m) {
      for (const h of ee.open) h !== ee.laneId && (p(h, _r, 2), be.set(h, "open"));
      ee.laneId && !ee.refusal && (p(ee.laneId, Nr, 3, !0), be.set(ee.laneId, "over")), ee.laneId && ee.refusal && (p(ee.laneId, fo, 3), be.set(ee.laneId, "refused"));
    }
    if (D?.laneId === null && D.spot) {
      const h = l.get(ne.card(D.cardId));
      h && (h.xPos = D.spot.x, h.yPos = D.spot.y);
    }
    if (Q) {
      be.set(Q.laneId, "refused"), p(Q.laneId, fo, 3, !0);
      const h = l.get(ne.caption(Q.laneId));
      if (h && (h.text = Q.reason, h.foregroundColor = "#b42318", !i)) {
        const w = l.get(ne.column(Q.laneId));
        w && (h.xPos = w.xPos + 6, h.width = w.width - 12, h.height = 30, h.vectorPath = sn(h.width, 30, 0), h.backgroundColor = "transparent");
      }
    }
    if (ve = /* @__PURE__ */ new Set(), O && s === O) {
      const h = (g, y) => JSON.stringify(g) === JSON.stringify(y), w = (g) => {
        const y = l.get(g);
        y && (y.borderStyle = "dashed", y.borderColor = da, y.borderWidth = 2, ve.add(ue(g)));
      };
      for (const g of s.cards) h(g, o.cards.find((y) => y.id === g.id)) || w(ne.card(g.id));
      for (const g of s.lanes) h(g, o.lanes.find((y) => y.id === g.id)) || w(ne.lane(g.id));
    }
    for (const h of a) {
      h.options.id = ue(h.options.id);
      for (const w of h.relationships.associations)
        w.parentId = ue(w.parentId), w.childId = ue(w.childId);
    }
    return a;
  }
  function fr() {
    return R || D ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function z(s, a = {}) {
    if (A) return;
    pe = a.layout ?? re, Ge = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const l = ur(s), p = [];
    for (const { options: h } of l) {
      const w = h.id;
      if (L.has(w)) continue;
      const g = Pn.get(w);
      Pn.delete(w);
      const y = g && a.animate !== !1 && !kt() ? { ...h, xPos: g.x, yPos: g.y } : h, T = e.nodes.add(Gs(y));
      L.set(w, T), M.set(w, { ...y }), T.ready && p.push(T.ready.then(() => {
        if (L.get(w) !== T) return;
        T.applyGovernance?.(), Yo(w) && T.toBack?.(!1), ye(w)?.kind === "handle" && T.svgGroup?.front?.();
        const E = yr(Ge?.model ?? s, w);
        E && T.svgGroup?.node?.setAttribute("aria-label", E);
      }).catch(() => {
      }));
    }
    const m = Ge;
    Le = Promise.all([Le, ...p]).then(() => {
      A || Ge !== m || is(ur(m.model), m);
    }).catch((h) => console.warn("WORKSHOP: could not draw the workshop", h));
  }
  function is(s, a) {
    const l = new Set(s.map((m) => m.options.id)), p = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [h, w] of [...L]) {
        if (l.has(h)) continue;
        for (const [y, T] of [...$])
          T.parentId !== h && T.childId !== h || (T.parent.relationships?.removeAssociation(y), $.delete(y));
        e.deselectNode?.(w), w.editor?.cancelInline?.(), L.delete(h), M.delete(h);
        const g = U.get(h);
        g && (U.delete(h), N.delete(g)), e.nodes.remove(h);
      }
      for (const { options: h } of s) {
        const w = h.id, g = L.get(w);
        if (!g?.svgGroup) continue;
        const y = M.get(w) ?? {}, T = g.editor?.isInlineEditing?.();
        (h.fontSize !== y.fontSize || h.foregroundColor !== y.foregroundColor || h.fontWeight !== y.fontWeight) && (g.options.fontSize = h.fontSize, g.options.fontColor = h.foregroundColor, g.options.fontWeight = h.fontWeight, g.applyTextStyle?.()), (h.width !== y.width || h.height !== y.height) && (h.vectorPath ? (g.options.width = h.width, g.options.height = h.height, g.setShape?.(g.options.shape, h.vectorPath), Yo(w) && g.toBack?.(!1)) : g.setSize?.(h.width, h.height)), h.text !== y.text && !T && g.setText?.(h.text), h.backgroundColor !== y.backgroundColor && g.setColors?.(h.backgroundColor), (h.borderColor !== y.borderColor || h.borderWidth !== y.borderWidth || h.borderStyle !== y.borderStyle) && (g.options.borderColor = h.borderColor, g.options.borderWidth = h.borderWidth, g.options.borderStyle = h.borderStyle, g.applyBorder?.());
        const E = h.xPos !== y.xPos || h.yPos !== y.yPos || Math.abs((g.options.x ?? 0) - h.xPos) > 0.5 || Math.abs((g.options.y ?? 0) - h.yPos) > 0.5;
        if (w !== (a.skip && ue(ne.card(a.skip))) && w !== (a.grip && ue(a.grip)) && E) {
          const _ = a.animate && !kt() ? 180 : 0, H = p.includes(g) ? () => {
            !A && L.get(w) === g && (e.getSelectedNodes?.() ?? []).includes(g) && e.updateSelectionResizeRotate?.();
          } : void 0;
          H && _ && p.length === 1 && g.resizeRotate?.disable?.(), g.position(h.xPos, h.yPos, H, void 0, _);
        }
        const W = yr(a.model, w);
        W && g.svgGroup.node.getAttribute("aria-label") !== W && g.svgGroup.node.setAttribute("aria-label", W), ve.has(w) ? g.svgGroup.node.setAttribute("data-workshop-proposed", "") : g.svgGroup.node.removeAttribute("data-workshop-proposed"), g.svgGroup.node.toggleAttribute?.("data-workshop-focused", xe), g.svgGroup.node.toggleAttribute?.("data-workshop-draft", F);
        const K = ye(w);
        if (K?.kind === "column") {
          const _ = be.get(K.key);
          _ ? g.svgGroup.node.setAttribute("data-workshop-drop", _) : g.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        K?.kind === "handle" && g.svgGroup.front?.(), M.set(w, { ...h });
      }
      const m = /* @__PURE__ */ new Map();
      for (const h of s) for (const w of h.relationships.associations) m.set(w.id, w);
      for (const [h, w] of [...$])
        m.has(h) && L.get(w.parentId) === w.parent && L.get(w.childId) === w.child || (w.parent.relationships?.removeAssociation(h), $.delete(h));
      for (const [h, w] of m) {
        if ($.has(h)) continue;
        const g = L.get(w.parentId), y = L.get(w.childId);
        !g?.relationships || !y?.svgGroup || (g.relationships.addAssociation(y, Vn(w)), $.set(h, { parentId: w.parentId, childId: w.childId, parent: g, child: y }));
      }
      Vi(a.model);
    }), gn(a.model), Zt = a.model, Xt(), e.notifyNodeChanged?.();
  }
  let Zt = null;
  function Kn() {
    return !!pe.narrow || pe.lanesPerRow === 1;
  }
  function Vt() {
    let s;
    try {
      s = Ga(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: pe, focused: xe, draft: F, scale: S, tagScale: b, narrow: Kn(), room: s };
  }
  function hr() {
    if (J) return [1, 1];
    const s = to(), a = xo(s);
    return [a, Math.round(St(s, Kn() && !F, a) * 20) / 20];
  }
  function Xt() {
    if (!f || A) return;
    [S, b] = hr();
    const s = Zt ?? o, a = i ? i.places(s, pe) : ze(s, { layout: pe }), l = i || s.lanes[0]?.station ? void 0 : a.places;
    let p = null;
    for (const w of L.values()) {
      const g = w.svgGroup?.node;
      g?.parentNode && (!p || g.compareDocumentPosition(p) & 4) && (p = g);
    }
    f.draw({
      board: s,
      scope: r,
      origin: Y,
      size: { width: a.width, height: a.height },
      ...Vt(),
      places: l,
      under: p,
      ...t.onFocusDone && { onDone: () => q(t.onFocusDone) }
    });
    const m = i ? Bs(a.parts, a.width, a.height).places : void 0;
    Bt = { places: l?.map((w) => ({ ...w, ...ji(s, w, _n) })) ?? m, width: a.width, height: a.height }, wn();
  }
  function ss() {
    return (A ? [] : e.getSelectedNodes?.() ?? []).some((a) => L.get(a.id) === a);
  }
  function wn() {
    const s = fi, a = Zt ?? o;
    if (!!!(s && Bt && !A && !I && !F && !J && !O && st !== "off" && (st === "always" || xe || ss()))) {
      Qe?.remove(), Qe = null;
      return;
    }
    let p;
    try {
      p = s.controls(a, Bt, { scale: Math.min(2, S), finger: Kn() });
    } catch {
      p = [];
    }
    Qe ? Qe.update(p, Y) : Qe = s.draw(e, r ?? "main", p, {
      origin: Y,
      announce: (m) => e.announce?.(m),
      onRuleEdit: (m, h) => {
        if (A || I || !t.onRuleEdit) return !1;
        const w = q(t.onRuleEdit, m, h);
        return w instanceof Promise ? w.then(Boolean, () => !1) : !!w;
      }
    });
  }
  function as() {
    const s = e.canvas?.node, a = hr;
    if ([S, b] = a(), J || !f || !s || typeof MutationObserver > "u") return;
    let l = null;
    const p = new MutationObserver(() => {
      l && clearTimeout(l), l = setTimeout(() => {
        l = null;
        const [m, h] = a();
        A || m === S && h === b || (S = m, b = h, Xt());
      }, 120);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), x = () => {
      p.disconnect(), l && clearTimeout(l);
    };
  }
  let Oe = null;
  function pr(s) {
    const a = ye(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, Ce(s)) ?? null : null;
  }
  function mr() {
    if (v) return i?.cardOfPart?.(o, v.name) ?? null;
    if (R) return R.cardId;
    if (ct) return ct;
    const s = A ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && L.get(s[0].id) === s[0] ? pr(s[0].id) : null;
  }
  let Qt = null;
  function wr() {
    A || !u || !Oe || mr() !== Qt && gn(Oe);
  }
  function gn(s) {
    if (u) {
      Oe = s, Qt = mr();
      const a = o.lanes.map((m) => L.get(ue(ne.column(m.id)))?.svgGroup?.node).reduce((m, h) => h && (!m || m.compareDocumentPosition(h) & 4) ? h : m, null), l = e.canvas?.viewbox?.(), p = l && [l.x, l.y, l.width, l.height].every(Number.isFinite) ? { x: l.x - Y.x, y: l.y - Y.y, width: l.width, height: l.height } : null;
      u.draw(o, s === o ? null : s, {
        origin: Y,
        layout: pe,
        above: a,
        view: p,
        announce: (m) => e.announce?.(m),
        focus: Qt,
        boardFocused: xe,
        picked: k,
        onPick: us,
        gripSize: Rn,
        clamp: v?.last?.clampedReason ? { name: v.name, text: v.last.clampedReason } : R?.outcome.kind === "candidate" && R.outcome.said ? { name: "card-" + R.cardId, text: R.outcome.said } : !v && te ? { name: te.name, text: te.reason } : null,
        refused: !!v?.last?.refusal || !v && !!te,
        onUnlink: (m, h) => {
          if (I || O || R || v || Re()) return;
          const w = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: h }, to: { id: m } } : { kind: "unlink_tasks", card: { id: m }, waitsOn: { id: h } }, g = $e(o, [w]);
          "refused" in g ? e.announce?.(g.refused.reason) : pt(g.workshop, o.lanes[0]?.station ? { laneId: h } : { cardId: m });
        }
      });
    }
  }
  function Ke(s) {
    return { x: s.x - Y.x, y: s.y - Y.y };
  }
  function eo(s, a) {
    const l = i?.noteDay?.(o, Ke(a), pe);
    return typeof l == "number" && Number.isFinite(l) && (s.day = l), s;
  }
  function no(s, a) {
    const l = i?.noteCell?.(o, Ke(a), pe);
    return l ? s.cell = l : delete s.cell, s;
  }
  function je(s) {
    return i ? i.places(s, pe) : { ...ze(s, { layout: re }), parts: [] };
  }
  function ls(s, a) {
    const l = i.places(s, pe).parts.find((p) => p.name === a);
    return l ? { x: l.x, y: l.y, width: l.width, height: l.height } : void 0;
  }
  function to() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function ds() {
    at?.(), at = null, Rn = uo(to());
    const s = e.canvas?.node;
    if (!ht() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const l = () => {
      if (a = null, A || !ht()) return;
      if (v || R) {
        a = setTimeout(l, 250);
        return;
      }
      const m = uo(to());
      Math.abs(m - Rn) < 2 || (Rn = m, z(O ?? o));
    }, p = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(l, 200);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), at = () => {
      p.disconnect(), a && clearTimeout(a);
    };
  }
  function ht() {
    return !i && !!o.lanes[0]?.station && xe && !I && !O && !Re();
  }
  function cs(s) {
    const a = li(s);
    if (!a || !ht()) return null;
    const l = o;
    return (p) => {
      const m = ra(l, p), h = sa(l, a, a.kind === "link" && m === a.from ? null : m);
      return h.next ? { next: h.next } : { next: l, clampedReason: h.refusal, refusal: h.refusal };
    };
  }
  function us(s) {
    if (A || xe) return;
    const a = e.getSelectedNodes?.() ?? [];
    C = new Set(a.map((h) => h.id)), k = s, a.length && e.clearSelection?.(), Oe && gn(Oe), hn();
    const [l, p] = s.split(">"), m = (h) => o.lanes.find((w) => w.id === h)?.label ?? h;
    e.announce?.(`Path from ${m(l)} to ${m(p)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function gr(s, a) {
    if (!i) {
      const l = Ha(s, { native: !0, origin: Y, rows: a, layout: re, style: _n }).nodes;
      return ht() ? [...l, ...ui(o, Y, Rn)] : l;
    }
    return i.notes(s, pe, Y, _n);
  }
  function pt(s, a, l) {
    const p = i ? i.editsBetween(o, s) : aa(o, s);
    if (!p.length) return !1;
    const m = $e(o, p);
    return "refused" in m ? (e.announce?.(m.refused.reason), q(t.onRefuse, { ...a, laneId: m.refused.laneId, reason: m.refused.reason }), !1) : (o = m.workshop, z(o, { skip: l }), e.announce?.(m.report.edits.map((h) => h.said).join(" ")), q(t.onChange, o, { ...a, edits: p }), !0);
  }
  function yr(s, a) {
    const l = ye(a);
    if (l?.kind === "lane" || l?.kind === "caption") {
      if (l.kind === "caption" && s.lanes.some((m) => m.station)) return null;
      const p = s.lanes.find((m) => m.id === l.key);
      return p ? `${p.label}, ${Ye(s, p.id)}` : null;
    }
    if (l?.kind === "card") {
      const p = s.cards.find((h) => h.id === l.key), m = p && s.lanes.find((h) => h.id === p.laneId);
      return p && m ? `${p.label || "Empty card"}, in ${m.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return l?.kind === "handle" ? i ? i.label?.(s, Ce(a)) ?? null : ia(s, Ce(a)) : null;
  }
  function oo(s, a) {
    const l = gr(s).find((p) => p.options.id === a)?.options;
    return l ? { x: l.xPos, y: l.yPos } : null;
  }
  function tn() {
    (R || v) && e.cancelGovernedDrag?.("host"), R = null, v = null, D && (D = null, q(t.onPreview, null)), ae(!1);
  }
  return {
    toCanvas(s) {
      if (A || I || Re()) return "This workshop is view-only here.";
      if (!o.cards.some((h) => h.id === s)) return "That card is no longer on the board.";
      const a = Ct(o, s);
      if (a) return a;
      D && qe(), O && (tn(), O = null, z(o), e.refreshGovernance?.());
      const { width: l } = je(o), p = L.get(ue(ne.card(s)))?.options, m = o.cards.find((h) => h.id === s);
      return ft(s, jn({
        x: Y.x + l + 32,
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
      return { ...re };
    },
    get bounds() {
      const { width: s, height: a } = je(o);
      return { x: Y.x, y: Y.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = je(o);
      if (!f) return { x: Y.x, y: Y.y, width: s, height: a };
      const l = Io(o, { width: s, height: a }, { ...Vt(), scale: 1, tagScale: St(1, Kn() && !F) });
      return { x: Y.x + l.x, y: Y.y + l.y, width: l.width, height: l.height };
    },
    frameAt(s) {
      const { width: a, height: l } = je(o);
      if (!f) return { x: Y.x, y: Y.y, width: a, height: l };
      const p = J ? 1 : xo(s), m = Io(o, { width: a, height: l }, { ...Vt(), scale: p, tagScale: J ? 1 : Math.round(St(s, Kn() && !F, p) * 20) / 20 });
      return { x: Y.x + m.x, y: Y.y + m.y, width: m.width, height: m.height };
    },
    get focused() {
      return xe;
    },
    setFocused(s) {
      if (A) return;
      const a = xe;
      xe = !!s;
      for (const l of L.values()) l.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", xe);
      a !== xe && (k && (k = null, queueMicrotask(hn)), !i && o.lanes[0]?.station ? (tn(), ds(), z(O ?? o)) : Oe && gn(Oe), Xt());
    },
    setControls(s) {
      A || (st = s === "always" || s === "selected" ? s : "off", wn());
    },
    setLayout(s) {
      if (A) throw new Error("This workshop has been detached.");
      const a = Wr(s);
      i ? i.places(o, a) : ze(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(re) && (tn(), re = a, z(O ?? o));
    },
    whenDrawn: () => Le,
    update(s) {
      if (A) throw new Error("This workshop has been detached.");
      const a = X(s);
      tn(), o = a;
      const l = I;
      I = c || d(o), z(O ?? o), I !== l && e.refreshGovernance?.();
    },
    preview(s) {
      if (A) throw new Error("This workshop has been detached.");
      const a = s ? X(s) : null;
      tn(), O = a, wn(), z(O ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const l = o.lanes.find((p) => p.id === s);
      A || !l || (ae(!1), Q = { laneId: s, reason: a, timer: setTimeout(() => ae(), 1500) }, We(), e.announce?.(`${l.label}: ${a}`));
    },
    setReadOnly(s) {
      c = !!s;
      const a = c || d(o);
      A || I === a || (tn(), I = a, wn(), z(O ?? o), e.refreshGovernance?.());
    },
    destroy() {
      A || (tn(), A = !0, Xn.get(e)?.delete(Gt), at?.(), x?.(), f?.destroy(), Co.delete(Jo), Qe?.remove(), Qe = null, te && clearTimeout(te.timer), e.element?.removeEventListener?.("pointerdown", Vo, !0), en && clearTimeout(en), e.element?.ownerDocument?.removeEventListener?.("pointerup", Xo, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", Qo, !0), Gi?.(), u && e.element?.removeEventListener?.("pointerover", Zo), e.withPolicyAuthority(() => {
        for (const [s, a] of ge) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
        for (const [s, a] of $) a.parent.relationships?.removeAssociation(s);
        for (const [s, a] of L)
          e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
      }), $.clear(), ge.clear(), L.clear(), M.clear(), N.clear(), U.clear(), Hi(), u?.destroy(), lt = !1, hn(), e.notifyNodeChanged?.());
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
function po(e, n, t) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && n?.();
  }, () => {
  });
}
function Rr(e) {
  const n = "card" in e ? e.card : null;
  return n && typeof n == "object" && typeof n.id == "string" ? n.id : null;
}
function ha(e, n) {
  return e.kind === "candidate" && n.kind === "candidate" ? e.said === n.said && (e.next === n.next || JSON.stringify(e.next) === JSON.stringify(n.next)) : e.kind === n.kind && e.laneId === n.laneId && e.reason === n.reason;
}
function Wr(e) {
  const n = {};
  return e?.lanesPerRow !== void 0 && (n.lanesPerRow = e.lanesPerRow), e?.narrow && (n.narrow = !0), e?.width !== void 0 && (n.width = e.width), n;
}
function pa(e) {
  const n = e.nodes?.allNodes ?? [];
  if (!n.length) return { x: 40, y: 40 };
  let t = -1 / 0, r = 1 / 0;
  for (const o of n)
    t = Math.max(t, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(t + 80), y: Math.round(r) };
}
const ma = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"];
function oe(e) {
  return ma.includes(e.kind) ? e.kind : void 0;
}
function ke(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Te(e, n = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > n)
    throw new Error(`Labels must contain 1 to ${n} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function wa(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const n = Wt(e);
  if (n.length > 80) throw new Error("A card holds up to 80 characters.");
  return n;
}
function Wt(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function xt(e) {
  const n = oe(e);
  return n ? Se(n).cards[0] : yi;
}
const jt = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function Lo(e) {
  if (typeof e != "string" || !jt.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function hi(e) {
  return e.noteId ?? e.id;
}
function Ft(e) {
  const n = Wt(String(e ?? ""));
  if (n.length <= 80) return n;
  const t = n.slice(0, 79), r = t.lastIndexOf(" ");
  return (r > 40 ? t.slice(0, r) : t).trimEnd() + "…";
}
function pi(e) {
  const n = ke(e);
  let t;
  try {
    t = new URL(Te(n.src, 2048));
  } catch {
    throw new Error("Use a full HTTPS address for the image.");
  }
  if (t.protocol !== "https:" || t.username || t.password || t.href.length > 2048)
    throw new Error("Use an HTTPS image address without sign-in details.");
  return { src: t.href, alt: Te(n.alt, 240) };
}
function Pe(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const mi = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, ga = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function Oo(e) {
  const n = ke(e), t = {}, r = (i) => {
    if (typeof i != "string" || !mi.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, d, u) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < d || i > u) throw new Error("A card size is out of range.");
    return i;
  };
  if (n.backgroundColor !== void 0 && (t.backgroundColor = r(n.backgroundColor)), n.textColor !== void 0 && (t.textColor = r(n.textColor)), n.borderColor !== void 0 && (t.borderColor = r(n.borderColor)), n.fontFamily !== void 0) {
    if (typeof n.fontFamily != "string" || !ga.test(n.fontFamily)) throw new Error("Use a plain type family for a card.");
    t.fontFamily = n.fontFamily;
  }
  return n.fontSize !== void 0 && (t.fontSize = o(n.fontSize, 6, 200)), n.borderWidth !== void 0 && (t.borderWidth = o(n.borderWidth, 0, 20)), Object.keys(t).length ? t : void 0;
}
function wi(e) {
  const n = {};
  for (const [t, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        Oo({ [t]: r }) && (n[t] = r);
      } catch {
      }
  return Oo(n);
}
function $o(e) {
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
function jr(e) {
  try {
    return !!Pt({ link: e });
  } catch {
    return !1;
  }
}
function Pt(e) {
  const n = ke(e), t = {};
  if (n.text !== void 0) {
    if (typeof n.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = n.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    t.text = r;
  }
  if (n.image !== void 0) {
    const r = ke(n.image);
    if (!$o(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
    const r = ke(n.link), o = r.data;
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
const On = 96, ya = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, ka = ["solid", "dashed", "dotted"], ba = 1e7;
function $n(e) {
  const n = ke(e);
  if (typeof n.id != "string" || !ya.test(n.id)) throw new Error("A line needs a short id.");
  const t = { id: n.id, parentId: Lo(n.parentId), childId: Lo(n.childId) };
  if (t.parentId === t.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, d) => {
    const u = n[o];
    if (u != null) {
      if (typeof u != "number" || !Number.isFinite(u) || u < i || u > d) throw new Error("A line's look is out of range.");
      t[o] = u;
    }
  };
  if (n.lineColor !== void 0 && n.lineColor !== null) {
    if (typeof n.lineColor != "string" || !mi.test(n.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    t.lineColor = n.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), n.lineDash !== void 0 && n.lineDash !== null) {
    if (!ka.includes(n.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = ke(n.targetPoint), i = (d) => typeof d == "number" && Number.isFinite(d) && Math.abs(d) <= ba;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((d) => d !== "x" && d !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    t.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && t.targetPoint) continue;
    const i = n[o];
    if (i == null) continue;
    const d = ke(i), u = (f) => typeof f == "number" && Number.isFinite(f) && f >= 0 && f <= 1;
    if (!u(d.x) || !u(d.y) || Object.keys(d).some((f) => f !== "x" && f !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    t[o] = { x: d.x, y: d.y };
  }
  return t;
}
function va(e, n) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const t = e.map($n).map((r) => gi(r, n)).filter((r) => r.targetPoint ? n.has(r.parentId) : n.has(r.parentId) || n.has(r.childId));
  if (Ze(t.map((r) => r.id), "line ID"), t.length > On) throw new Error(`A workshop holds up to ${On} lines.`);
  return t;
}
function gi(e, n) {
  if (!e.targetPoint || !n.has(e.childId)) return e;
  const { targetPoint: t, ...r } = e;
  return r;
}
function Ze(e, n) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${n}.`);
}
function Bo({ lanes: e, presentationOrder: n }) {
  if (n === void 0) return e.slice();
  if (!Array.isArray(n) || n.length !== e.length || new Set(n).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(n, (t) => {
    const r = e.find((o) => o.id === t);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function xa(e) {
  return (e.signals ?? []).map((n) => {
    const t = e.cards.some((r) => r.id === n.cardId && r.laneId === n.laneId);
    return { ...n, present: t, text: t ? n.whenPresent : n.whenAbsent };
  });
}
const Cn = (e) => "lane-" + e, He = (e) => "card-" + e, Nt = (e) => "image-" + e;
function vl(e, n = {}) {
  const t = xa(e), r = ne.of(n.scope);
  return Bo(e).map((o) => {
    const i = e.cards.filter((f) => f.laneId === o.id), d = t.filter((f) => f.laneId === o.id), u = [r.lane(o.id)];
    return o.station?.image && u.push(r.image(o.id)), { lane: o, cards: i, signals: d, nodeIds: [...u, ...i.map((f) => r.card(f.id))] };
  });
}
const Ho = 5, yi = 24, To = 3;
function Ia(e, n, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (d, u) => typeof d == "string" && d.trim().length > 0 && d.length <= u && !/[\u0000-\u001f\u007f<>]/.test(d), i = r.was === void 0 ? void 0 : Aa(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !n.includes(r.from) || r.from === t && !i || Object.keys(r).some((d) => !["by", "at", "sentence", "from", "was"].includes(d)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function Aa(e) {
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
  const n = ke(e);
  if (n.version !== 1) throw new Error("Unsupported workshop version.");
  if (n.kind !== void 0 && n.kind !== "release-plan" && !oe(n)) throw new Error("Unsupported workshop kind.");
  const t = n.kind === "release-plan", r = oe(n), o = r ? Se(r) : void 0, i = { id: Pe }, d = Te(n.title, 120);
  if (!Array.isArray(n.lanes) || n.lanes.length < 2 || n.lanes.length > Ho)
    throw new Error("A workshop needs 2 to 5 lanes.");
  const u = o?.cards ?? [yi, "A workshop supports up to 24 cards."];
  if (!Array.isArray(n.cards) || n.cards.length > u[0]) throw new Error(u[1]);
  const f = n.lanes.map((k) => {
    const C = ke(k), v = { id: Pe(C.id), label: Te(C.label) };
    if (C.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (C.capacity !== void 0) {
      const O = t ? 576 : 24;
      if (typeof C.capacity != "number" || !Number.isInteger(C.capacity) || C.capacity < 1 || C.capacity > O)
        throw new Error(`Lane capacity must be a whole number from 1 to ${O}.`);
      v.capacity = C.capacity;
    }
    if (o?.readLane?.(C, v, i), C.station !== void 0) {
      const O = ke(C.station), F = (c) => {
        if (typeof c != "number" || !Number.isInteger(c) || c < 0 || c >= To)
          throw new Error("Use map coordinates from 0 to 2.");
        return c;
      };
      if (!Array.isArray(O.next) || O.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const J = O.next.map(Pe);
      Ze(J, "onward stop"), v.station = { column: F(O.column), row: F(O.row), next: J, outcome: Te(O.outcome, 160) }, O.image !== void 0 && (v.station.image = pi(O.image));
    }
    return v;
  }), S = f.map((k) => k.id);
  if (Ze(S, "lane ID"), r && f.some((k) => k.station)) throw new Error("A business board has no map stations.");
  if ((t || f.some((k) => k.station)) && !n.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (f.some((k) => k.station) && n.cards.every((k) => k?.free === !0))
    throw new Error("A map needs at least one token.");
  if (f.some((k) => k.station)) {
    if (!f.every((k) => k.station)) throw new Error("Give every station on the map a position.");
    Ze(f.map((k) => k.station.column + "," + k.station.row), "map position");
    for (const k of f)
      if (k.station.next.some((C) => C === k.id || !S.includes(C))) throw new Error("Connect each stop to another station on this map.");
  }
  const b = n.cards.map((k) => {
    const C = ke(k), v = { id: Pe(C.id), label: r ? Te(C.label) : wa(C.label), laneId: Pe(C.laneId) };
    if (!S.includes(v.laneId)) throw new Error("Card refers to an unknown lane.");
    if (C.override !== void 0) {
      if (t || n.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      v.override = Ia(C.override, S, v.laneId);
    }
    if (C.allowedLaneIds !== void 0) {
      if (!Array.isArray(C.allowedLaneIds) || C.allowedLaneIds.length > f.length) throw new Error("Invalid allowed lanes.");
      if (v.allowedLaneIds = C.allowedLaneIds.map(Pe), Ze(v.allowedLaneIds, "allowed lane"), !v.allowedLaneIds.includes(v.laneId) && !v.override || !v.allowedLaneIds.every((O) => S.includes(O)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (C.look !== void 0) {
      const O = Oo(C.look);
      O && (v.look = O);
    }
    if (C.asNote !== void 0) {
      const O = Pt(C.asNote);
      O && (v.asNote = O);
    }
    if (C.noteId !== void 0 && C.noteId !== v.id && (v.noteId = Lo(C.noteId)), C.free !== void 0) {
      if (C.free !== !0 || !f.some((O) => O.station)) throw new Error("Only a map’s cards can be free of its paths.");
      v.free = !0;
    }
    if (o?.readCard(C, v, i), t) {
      if (typeof C.points != "number" || !Number.isInteger(C.points) || C.points < 1 || C.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (v.points = C.points, C.dependsOn !== void 0) {
        if (!Array.isArray(C.dependsOn) || C.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        v.dependsOn = C.dependsOn.map(Pe), Ze(v.dependsOn, "dependency");
      }
    }
    return v;
  });
  Ze(b.map((k) => k.id), "card ID");
  const x = { version: 1, title: d, lanes: f, cards: b };
  if (n.experience !== void 0) {
    const k = ke(n.experience);
    if (k.version !== 1 || k.kind !== "customer-interviews" && k.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    x.experience = { version: 1, kind: k.kind };
  }
  if (n.signals !== void 0) {
    if (!Array.isArray(n.signals) || n.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    x.signals = n.signals.map((k) => {
      const C = ke(k), v = Pe(C.cardId), O = Pe(C.laneId);
      if (!b.some((F) => F.id === v) || !S.includes(O))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Pe(C.id),
        label: Te(C.label),
        cardId: v,
        laneId: O,
        whenPresent: Te(C.whenPresent, 160),
        whenAbsent: Te(C.whenAbsent, 160)
      };
    }), Ze(x.signals.map((k) => k.id), "placement outcome ID");
  }
  if (n.lines !== void 0 && !r) {
    const k = va(n.lines, new Set(b.map((C) => C.id)));
    k.length && (x.lines = k);
  }
  if (n.presentationOrder !== void 0) {
    if (!Array.isArray(n.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    x.presentationOrder = Bo({ lanes: f, presentationOrder: n.presentationOrder }).map((k) => k.id);
  }
  if (n.behaviour !== void 0 && (x.behaviour = Ae().validate(n.behaviour, { ...x, kind: n.kind })), n.appearance !== void 0) {
    const k = hs(n.appearance, ps({ lanes: f, kind: n.kind, nest: n.nest }));
    k && (x.appearance = k);
  }
  if (t)
    return x.kind = "release-plan", ys(x), x;
  if (r && o) {
    x.kind = r, o.readBoard(n, x, i);
    const k = o.validate(x);
    if (k) throw new Error(k);
    return x;
  }
  for (const k of f)
    if (Xe({ cards: b.filter((C) => !C.override) }, k.id) > (k.capacity ?? 1 / 0))
      throw new Error(`Lane "${k.label}" exceeds its capacity.`);
  return x;
}
function Xe(e, n) {
  return e.cards.filter((t) => t.laneId === n && !t.free).length;
}
const ki = 65536;
function xl(e) {
  const n = JSON.stringify(X(e)), t = "#" + new URLSearchParams({ model: n }).toString();
  if (t.length > ki) throw new Error("This workshop is too large to open from a link.");
  return t;
}
function Il(e) {
  if (e.length > ki) throw new Error("This workshop is too large to open from a link.");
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
function Go(e, n, t) {
  const r = oe(e);
  return r ? Se(r).planMove(e, n, t) : void 0;
}
function _t(e, n) {
  if (oe(e)) return e.lanes.filter((r) => Go(e, n.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => ot(e, n, r.id) !== null);
  const t = e.lanes.find((r) => r.id === n.laneId)?.station;
  return t && n.free ? e.lanes : e.lanes.filter((r) => r.id === n.laneId || (!t || t.next.includes(r.id)) && (!n.allowedLaneIds || n.allowedLaneIds.includes(r.id)) && Xe(e, r.id) < (r.capacity ?? 1 / 0));
}
function Eo(e, n, t) {
  const r = e.cards.find((i) => i.id === n), o = Go(e, n, t);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const i = ot(e, r, t);
    if (!i) throw new Error("Move is unavailable.");
    return i;
  }
  if (!r || !_t(e, r).some((i) => i.id === t)) throw new Error("Move is unavailable.");
  return r.laneId === t ? e : { ...e, cards: e.cards.map((i) => i === r ? Dt({ ...r, laneId: t }) : i) };
}
function Sa(e, n, t) {
  if (!n.cards.find((u) => u.id === t)?.override) return n;
  const o = { ...n, cards: n.cards.map((u) => u.id === t ? Dt(u) : u) };
  let i = !1;
  try {
    X(o);
  } catch {
    i = !0;
  }
  const d = oe(e);
  return !i && d && (i = Se(d).pastRule?.(o, t) ?? !1), !i && e.behaviour && (i = "refused" in Ae().check(e, o)), i ? n : o;
}
function Dt(e) {
  if (!e.override) return e;
  const { override: n, ...t } = e;
  return t;
}
function ln(e, n, t) {
  const r = Uo(e, n, t);
  if (!r || r === e) return r;
  const o = Sa(e, r, n);
  return e.behaviour && "refused" in Ae().check(e, o) ? null : o;
}
function Ca(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function Al(e, n) {
  return e.cards.some((t) => t.override) || n.cards.some((t) => t.override);
}
function La(e, n) {
  if (!n.override) return !1;
  const t = e.cards.find((r) => r.id === n.id)?.override;
  return !t || JSON.stringify(t) !== JSON.stringify(n.override);
}
function Sl(e, n) {
  const t = e.cards.find((o) => o.id === n.id)?.override;
  if (!t || n.override) return !1;
  const r = t.was ?? {};
  return n.laneId === t.from && (r.lag === void 0 || (n.lag ?? 0) === r.lag) && (r.duration === void 0 || n.duration === r.duration) && (r.parentId === void 0 || (n.parentId ?? null) === r.parentId);
}
function Cl(e, n) {
  return e.cards.some((t) => t.laneId === n && t.override !== void 0);
}
function Ll(e, n, t) {
  const r = e.cards.find((o) => o.id === n);
  return !r || !e.lanes.some((o) => o.id === t) ? "That card or lane is no longer on the board." : r.laneId === t || ln(e, n, t) || tt(e, n, t, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : Be(e, n, t) ?? "That move is not available.";
}
function bi(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Oa(e, n, t, r) {
  return { ...bi(t), sentence: (n || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function tt(e, n, t, r) {
  const o = e.cards.find((S) => S.id === n);
  if (!o || o.laneId === t || !e.lanes.some((S) => S.id === t) || !Ca(e) || ln(e, n, t)) return null;
  const i = Be(e, n, t) ?? "That move is not available.", d = Uo(e, n, t), u = d && d !== e ? d : oe(e) ? { ...e, cards: [...e.cards.filter((S) => S.id !== n), o] } : e, f = Oa(o, i, r);
  try {
    return X({ ...u, cards: u.cards.map((S) => S.id === n ? { ...Dt(S), laneId: t, override: f } : S) });
  } catch {
    return null;
  }
}
function Ol(e, n, t) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!n.cards.some((i) => i.override || r.get(i.id)?.override)) return n;
  const o = n.cards.map((i) => {
    const d = r.get(i.id), u = Dt(i);
    if (!d) return u;
    const f = d.laneId !== i.laneId, S = (d.lag ?? 0) !== (i.lag ?? 0) || d.duration !== i.duration || (d.parentId ?? null) !== (i.parentId ?? null);
    if (!f && !S) return d.override ? { ...u, override: d.override } : u;
    if (!i.override) return u;
    if (f && !S) {
      const v = tt(e, i.id, i.laneId, t)?.cards.find((O) => O.id === i.id)?.override;
      return v ? { ...u, override: v } : u;
    }
    const b = e.kind === "launch-plan" || e.kind === "hiring-plan", x = oe(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : b ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...f ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!x.length) return u;
    const k = $e(e, x, { actor: { by: bi(t).by, via: "chat" }, now: t.at }), C = "refused" in k ? void 0 : k.workshop.cards.find((v) => v.id === i.id);
    return C?.override && C.laneId === i.laneId && (C.lag ?? 0) === (i.lag ?? 0) && C.duration === i.duration && (C.parentId ?? null) === (i.parentId ?? null) ? { ...u, override: C.override } : u;
  });
  return { ...n, cards: o };
}
const $a = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function vi(e) {
  if (!e.override) return null;
  const n = new Date(e.override.at), t = Number.isNaN(n.getTime()) ? "" : " · " + $a[n.getMonth()] + " " + n.getDate();
  return "Moved anyway by " + e.override.by + t;
}
function Uo(e, n, t) {
  const r = e.cards.find((d) => d.id === n);
  if (!r || !e.lanes.some((d) => d.id === t)) return null;
  if (r.laneId === t) return e;
  if (e.kind === "release-plan") return ot(e, r, t);
  const o = Go(e, n, t);
  if (o !== void 0) return o;
  const i = qa(e, n, t);
  return i || (t === "prototype" && un(e) === "customer-interviews" ? null : _t(e, r).some((d) => d.id === t) ? Eo(e, n, t) : null);
}
function Fr(e, n) {
  return e.lanes.filter((t) => ln(e, n, t.id) !== null);
}
function Be(e, n, t) {
  const r = Uo(e, n, t);
  if (r !== null) {
    const x = r === e || !e.behaviour ? null : Ae().check(e, r);
    return x && "refused" in x ? x.refused.sentence : null;
  }
  const o = e.cards.find((x) => x.id === n), i = e.lanes.find((x) => x.id === t);
  if (!o || !i) return "That move is not available.";
  const d = oe(e), u = d && Se(d).refusal;
  if (u) return u(e, n, t);
  const f = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(t)) return f;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return f;
    const x = dn(e, t), k = { ...e, lanes: e.lanes.map((v) => v === i ? { id: i.id, label: i.label } : v) }, C = ot(k, o, t);
    return C ? `Needs ${dn(C, t) - x} points. It already holds ${x} of ${i.capacity} points.` : f;
  }
  const S = e.lanes.find((x) => x.id === o.laneId);
  if (S?.station && !o.free && !S.station.next.includes(t)) return `${i.label} can't be reached from ${S.label}.`;
  const b = Xe(e, t);
  if (i.capacity !== void 0 && b >= i.capacity && !(S?.station && o.free)) {
    const x = S?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${b} of ${i.capacity} ${x}.`;
  }
  return f;
}
function mo(e) {
  return !0;
}
function Ta(e) {
  return !e.kind && !e.lanes.some((n) => n.station) && !un(e);
}
function Ea(e) {
  const n = un(e);
  return n ? "This workshop keeps the cards it came with: " + (n === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Ma(e) {
  const n = Wt(e), t = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(n), r = t ? Number(t[2]) : 1;
  return { label: (t ? t[1] : n).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const Pa = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function Tn(e, n) {
  const t = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof n == "string" && Pa.test(n) && !t.has(n) ? n : rt(e, "card");
}
function rn(e, n, t) {
  const r = e.lanes.find((u) => u.id === n);
  if (!r) return "That lane is no longer on the board.";
  const o = Ea(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= xt(e) ? `This board is at its size limit of ${xt(e)} cards. Remove a card to make room.` : (Array.isArray(t?.lines) ? t.lines.length : t?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Ci(e, n, t) ? null : Be(Si(e, n, t), Tn(e, t.id), n);
  if (oe(e)) {
    if (Array.isArray(t.lines) ? t.lines.length : t.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const u = Li(e, n, t);
    return typeof u == "string" ? u : Dr(e, u);
  }
  if (e.cards.length >= xt(e)) return `This board is at its size limit of ${xt(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((u) => u.station);
  if (i && (Array.isArray(t?.lines) ? t.lines.length : t?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const d = Xe(e, n);
  if (r.capacity !== void 0 && !i && d >= r.capacity) return `It already holds ${d} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (t.lines !== void 0) {
    const u = Ii(t.lines);
    if (!u) return "A line of this note can't be joined to a card.";
    const f = new Set((e.lines ?? []).map((S) => S.id));
    if ((e.lines?.length ?? 0) + u.filter((S) => !f.has(S.id)).length > On)
      return `A workshop holds up to ${On} lines.`;
  }
  return Dr(e, { ...e, cards: [...e.cards, { id: Tn(e, t.id), label: Ft(qo(t) || cn(e)), laneId: n }] });
}
function Dr(e, n) {
  if (!e.behaviour) return null;
  const t = Ae().check(e, n);
  return "refused" in t ? t.refused.sentence : null;
}
function xi(e) {
  try {
    return e && typeof e == "object" ? wi(e) : void 0;
  } catch {
    return;
  }
}
function Mo(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const n = {};
  for (const [t, r] of Object.entries(e))
    try {
      Pt({ [t]: r }) && (n[t] = r);
    } catch {
    }
  return Object.keys(n).length ? Pt(n) : void 0;
}
function Ii(e) {
  const n = Array.isArray(e) ? e : [e], t = [];
  for (const r of n) {
    let o = null;
    try {
      o = $n(r);
    } catch {
      const i = (u) => {
        const { id: f, parentId: S, childId: b, targetPoint: x } = ke(r);
        return $n({ id: f, parentId: S, childId: b, ...u ? { targetPoint: x } : {} });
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
function Ai(e, n) {
  const t = new Map(n.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !t.has(r.id)), ...t.values()];
}
function Qn(e, n, t, r) {
  if (rn(e, n, t) !== null) return null;
  if (e.kind === "release-plan") return Ci(e, n, t, r);
  if (oe(e)) {
    const O = Li(e, n, t), F = O.cards[O.cards.length - 1], J = r === void 0 ? -1 : e.cards.findIndex((c) => c.id === r && c.laneId === n);
    return J < 0 ? O : { ...O, cards: [...e.cards.slice(0, J), F, ...e.cards.slice(J)] };
  }
  const o = xi(t.look), i = qo(t), d = i || cn(e);
  let u = Mo(t.asNote);
  i || (u = { ...u, text: "" }), d.length > 80 && u?.text === void 0 && d.length <= 4e3 && (u = { ...u, text: d });
  const f = Tn(e, t.id), S = f !== t.id && typeof t.id == "string" && jt.test(t.id) ? t.id : void 0, b = e.lanes.some((O) => O.station), x = {
    id: f,
    label: Ft(d),
    laneId: n,
    ...o ? { look: o } : {},
    ...u ? { asNote: u } : {},
    ...S ? { noteId: S } : {},
    ...b ? { free: !0 } : {}
  }, k = r === void 0 ? -1 : e.cards.findIndex((O) => O.id === r && O.laneId === n), C = k < 0 ? [...e.cards, x] : [...e.cards.slice(0, k), x, ...e.cards.slice(k)], v = t.lines === void 0 ? void 0 : Ai(e, Ii(t.lines).map((O) => zt(O, t.id, x.id)));
  return X({ ...e, cards: C, ...v ? { lines: v } : {} });
}
function Si(e, n, t, r) {
  const { label: o, points: i } = Ma(typeof t.label == "string" ? t.label : ""), d = Tn(e, t.id), u = d !== t.id && typeof t.id == "string" && jt.test(t.id) ? t.id : void 0, f = { id: d, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...u ? { noteId: u } : {} }, S = r === void 0 ? -1 : e.cards.findIndex((b) => b.id === r && b.laneId === n);
  return { ...e, cards: S < 0 ? [...e.cards, f] : [...e.cards.slice(0, S), f, ...e.cards.slice(S)] };
}
function Ci(e, n, t, r) {
  const o = Si(e, n, t, r), i = Tn(e, t.id), d = o.cards.find((f) => f.id === i);
  if (d.laneId === n) return X(o);
  const u = ot(o, d, n);
  return u ? X(u) : null;
}
function Li(e, n, t) {
  const r = qo(t), o = Se(oe(e)).fromNote(e, r, cn(e, t.under), t);
  if (typeof o == "string") return o;
  const i = $e(e, [{
    kind: "add_card",
    lane: { id: n },
    ...o,
    ...t.under && { under: { id: t.under } },
    ...t.cell && { row: t.cell.row, col: t.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const d = i.workshop.cards, u = Tn(e, t.id), f = u !== t.id && typeof t.id == "string" && jt.test(t.id) ? t.id : void 0, S = xi(t.look), b = r ? Mo(t.asNote) : { ...Mo(t.asNote), text: "" };
  d[d.length - 1] = {
    ...d[d.length - 1],
    id: u,
    ...f ? { noteId: f } : {},
    ...S ? { look: S } : {},
    ...b ? { asNote: b } : {}
  };
  const x = Se(oe(e));
  return typeof t.day == "number" && Number.isFinite(t.day) && x.landNote ? x.landNote(i.workshop, u, t.day) : i.workshop;
}
function qo(e) {
  return typeof e?.label == "string" ? Wt(e.label) : "";
}
function zr(e, n) {
  const t = n.asNote?.text;
  return t === "" && (n.label === cn(e, n.parentId) || n.label === cn(e)) ? "" : t !== void 0 && t !== "" && Ft(t) === n.label ? t : Po(e, n);
}
function Oi(e, n) {
  if (e.kind === "release-plan") return n.label + `
` + n.points + " points";
  const t = oe(e), r = vi(n), o = t ? Se(t).cardText(e, n) : n.label;
  return r ? o + `
` + r : o;
}
function Po(e, n) {
  if (e.kind === "release-plan") return n.label + " · " + n.points + (n.points === 1 ? " point" : " points");
  const t = oe(e);
  return t ? Se(t).noteText(e, n) : n.label;
}
function Ct(e, n) {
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
function Br(e, n, t = $i(e, n)) {
  if (Ct(e, n) !== null) return null;
  const r = e.cards.filter((i) => i.id !== n).map((i) => {
    if (!i.dependsOn?.includes(n)) return i;
    const d = { ...i, dependsOn: i.dependsOn.filter((u) => u !== n) };
    return d.dependsOn.length || delete d.dependsOn, d;
  }), o = e.lines?.map((i) => zt(i, n, t));
  return X({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function Na(e, n, t = $i(e, n)) {
  const r = new Set(e.cards.filter((d) => d.id !== n).map((d) => d.id)), o = (e.lines ?? []).filter((d) => d.parentId === n || d.childId === n).map((d) => zt(d, n, t)), i = (d) => r.has(d.parentId) || r.has(d.childId);
  return { stay: o.filter(i), leave: o.filter((d) => !i(d)) };
}
function $i(e, n) {
  const t = e.cards.find((r) => r.id === n);
  return t ? hi(t) : n;
}
function wo(e, n) {
  return (e.lines ?? []).filter((t) => t.parentId === n || t.childId === n);
}
function et(e, n) {
  if (e.kind) return _a;
  let t;
  try {
    t = $n(n);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return t = gi(t, r), (t.targetPoint ? !r.has(t.parentId) : !r.has(t.parentId) && !r.has(t.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === t.parentId || i.id === t.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === t.id) && (e.lines?.length ?? 0) >= On ? `A workshop holds up to ${On} lines.` : null;
}
const _a = "Lines join the cards of a lane workshop to notes and to each other.";
function Lt(e, n) {
  return et(e, n) !== null ? null : X({ ...e, lines: Ai(e, [$n(n)]) });
}
function Hr(e, n) {
  return (e.lines ?? []).some((t) => t.id === n) ? X({ ...e, lines: e.lines.filter((t) => t.id !== n) }) : e;
}
function Ti(e, n, t, r = {}) {
  const o = new Set((e.lines ?? []).map((d) => d.id));
  let i = `${n}->${t}`;
  for (let d = 2; o.has(i); d++) i = `${n}->${t}~${d}`;
  return $n({ showChildArrow: !0, ...r, id: i, parentId: n, childId: t });
}
function Ra(e, n) {
  const t = (e.lines ?? []).filter((r) => r.parentId !== n && r.childId !== n);
  return t.length === (e.lines?.length ?? 0) ? e : { ...e, lines: t };
}
function Ei(e, n) {
  return Mi(e, n, !1);
}
function Ye(e, n) {
  return Mi(e, n, !0);
}
function Mi(e, n, t) {
  const r = e.lanes.find((b) => b.id === n);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const b = dn(e, n);
    return r.capacity ? b + (t ? " of " : " / ") + r.capacity + " points" : b + " points";
  }
  const o = oe(e);
  if (o) return Se(o).caption(e, n);
  const i = Ka(e, n);
  if (i) return "$" + i.amount + " · " + i.description;
  const d = e.cards.filter((b) => b.laneId === n).length, u = e.behaviour ? Ae().laneLimit(e, n) : r.capacity, f = Xe(e, n), S = (b) => b + (b === 1 ? " card" : " cards");
  return t ? u !== void 0 && f !== d ? f + " of " + u + " · " + S(d - f) : u !== void 0 ? d + " of " + u : S(d) : u !== void 0 && f !== d ? f + " / " + u + " · +" + (d - f) : u !== void 0 ? d + " / " + u : String(d);
}
function Wa(e, n) {
  const t = e.lanes.find((o) => o.id === n);
  if (!t || t.station || oe(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? Ae().laneLimit(e, n) : t.capacity;
  return r !== void 0 && Xe(e, n) >= r;
}
const En = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, vn = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function Pi(e, n = En, t = 28, r) {
  const { pitch: o, row: i, top: d } = n, u = !!e.lanes[0].station, f = e.lanes.map((x) => e.cards.filter((k) => k.laneId === x.id).length), S = d + Math.max(1, ...r ?? f) * i + 36, b = e.lanes.map((x, k) => ({
    x: u ? x.station.column * (o + t) : k * o,
    y: u ? x.station.row * S : 0
  }));
  return {
    points: b,
    width: Math.max(...b.map((x) => x.x)) + o,
    height: Math.max(...b.map((x, k) => x.y + d + (u ? Math.max(1, f[k]) : f[k] + 1) * i))
  };
}
function $l() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function rt(e, n) {
  const t = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; t.has(n + "-" + r); ) r++;
  return n + "-" + r;
}
function Ni(e) {
  const n = X(e);
  if (n.kind || n.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return n;
}
function ja(e, n) {
  const t = Ni(e), r = rt(t, "lane");
  return t.lanes.push({ id: r, label: n.label, ...n.capacity === void 0 ? {} : { capacity: n.capacity } }), t.presentationOrder?.push(r), X(t);
}
function Fa(e, n, t) {
  const r = Ni(e);
  return r.cards.push({
    id: rt(r, "card"),
    label: t.label,
    laneId: n,
    ...t.allowedLaneIds === void 0 ? {} : { allowedLaneIds: t.allowedLaneIds }
  }), X(r);
}
function Tl() {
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
function Gr(e, n, t) {
  const r = X(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((b) => b.id === n);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= Ho) throw new Error("A map can have up to five stations.");
  const i = Te(t?.label), d = Te(t?.outcome, 160), u = rt(r, "station");
  let f, S = 1 / 0;
  for (let b = 0; b < To; b++)
    for (let x = 0; x < To; x++) {
      if (r.lanes.some((C) => C.station.column === x && C.station.row === b)) continue;
      const k = Math.abs(o.station.column - x) + Math.abs(o.station.row - b);
      k < S && (S = k, f = { column: x, row: b });
    }
  if (!f) throw new Error("There is no free station position.");
  return o.station.next.push(u), r.lanes.push({ id: u, label: i, station: { ...f, next: [], outcome: d, ...t.image === void 0 ? {} : { image: pi(t.image) } } }), r.presentationOrder?.push(u), r;
}
const El = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, No = (e) => "caption-" + e, Sn = (e) => "column-" + e, Ur = "rules-board";
function it(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function Ml(e, n) {
  const t = it(n);
  return t ? t + ":" + e : e;
}
const ne = {
  lane: Cn,
  card: He,
  image: Nt,
  caption: No,
  column: Sn,
  rules: Ur,
  of(e) {
    const n = it(e), t = (r) => n ? n + ":" + r : r;
    return {
      lane: (r) => t(Cn(r)),
      card: (r) => t(He(r)),
      image: (r) => t(Nt(r)),
      caption: (r) => t(No(r)),
      column: (r) => t(Sn(r)),
      rules: t(Ur)
    };
  }
};
function _i(e, n) {
  if (!n) return;
  const t = (r) => n + ":" + r;
  for (const r of e) {
    r.options.id = t(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = t(o.id)), o.parentId = t(o.parentId), o.childId = t(o.childId);
  }
}
function Ri(e, n) {
  let t = 2;
  for (; n(`${e}--${t}`); ) t++;
  return `${e}--${t}`;
}
function sn(e, n, t) {
  const r = Math.max(0, Math.min(t, e / 2, n / 2)), o = e, i = n;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function qr(e, n) {
  const t = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - n) + 255 * n).toString(16).padStart(2, "0");
  return "#" + t(1) + t(3) + t(5);
}
function Kr(e, n, t, r) {
  for (let o = n; o > 11; o--) {
    const i = Math.max(1, Math.floor(t / (o * 0.55)));
    if (e.split(`
`).reduce((u, f) => u + Math.max(1, Math.ceil(f.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(n, 11);
}
const Wi = 152, _o = Wi + 12, Da = 12;
function za(e, n) {
  const t = e?.lanesPerRow;
  if (t === void 0) return n;
  if (typeof t != "number" || !Number.isInteger(t) || t < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(t, n);
}
function ze(e, n = {}) {
  const t = X(e), { pitch: r, row: o, top: i } = En, d = t.lanes.map((k) => t.cards.filter((C) => C.laneId === k.id).length), u = (k) => Math.max(d[k], (Array.isArray(n.rows) ? n.rows[k] : n.rows) ?? 0), f = !!t.lanes[0].station, S = t.lanes.some((k) => k.station?.image), b = za(n.layout, t.lanes.length), x = [];
  if (f) {
    const { points: k } = Pi(t, void 0, void 0, Array.isArray(n.rows) ? n.rows : void 0);
    t.lanes.forEach((C, v) => x.push({
      laneId: C.id,
      x: k[v].x,
      y: k[v].y + (S ? C.station.row * _o : 0),
      width: r,
      height: i + (C.station.image ? _o : 0) + Math.max(1, u(v)) * o,
      column: C.station.column,
      row: C.station.row
    }));
  } else {
    let k = 0;
    for (let C = 0; C < t.lanes.length; C += b) {
      const v = t.lanes.slice(C, C + b), O = i + (Math.max(...v.map((F, J) => u(C + J))) + 1) * o;
      v.forEach((F, J) => x.push({ laneId: F.id, x: J * r, y: k, width: r, height: O, column: J, row: C / b })), k += O + Da;
    }
  }
  return { places: x, width: Math.max(...x.map((k) => k.x + k.width)), height: Math.max(...x.map((k) => k.y + k.height)) };
}
function ji(e, n, t = {}) {
  const r = t.captionFontSize ?? Math.max(11, (t.fontSize ?? bn.fontSize) - 1), o = Ei(e, n.laneId), { label: i, counter: d } = ni(n.x, n.y, Math.max(40, Math.ceil(o.length * r * 0.6) + 24), En.width, js(r), Ds(e));
  return { label: i, value: d };
}
function Ba(e, n) {
  const { pitch: t, width: r, row: o, height: i, top: d } = En, u = n.origin ?? { x: 0, y: 0 }, f = !!e.lanes[0].station, { places: S } = ze(e, n), b = n.style ?? {}, x = b.textColor ?? bn.fontColor, k = b.borderColor ?? bn.borderColor, C = b.borderWidth ?? bn.borderWidth, v = b.cornerRadius ?? 0, O = b.fontSize ?? bn.fontSize, F = b.laneFontSize ?? O + 2, J = b.captionFontSize ?? Math.max(11, O - 1), c = [], I = /* @__PURE__ */ new Map(), A = Object.fromEntries(Object.entries({
    backgroundColor: b.backgroundColor,
    textColor: b.textColor,
    fontFamily: b.fontFamily,
    borderColor: b.borderColor,
    borderWidth: b.borderWidth,
    cornerRadius: b.cornerRadius
  }).filter(([, $]) => $ !== void 0));
  A.backgroundColor && !A.borderColor && (A.borderColor = Xr(A.backgroundColor) ?? Sr.borderColor);
  const L = ($) => {
    const N = { options: {
      shapeHint: "rectangle",
      vectorPath: sn($.width, $.height, v),
      foregroundColor: x,
      borderColor: k,
      borderWidth: C,
      ...b.fontFamily ? { fontFamily: b.fontFamily } : {},
      ...$
    }, relationships: { associations: [] } };
    return c.push(N), N;
  };
  if (e.lanes.forEach(($, N) => {
    const U = S[N], R = u.x + U.x, D = u.y + U.y, ce = $.station?.image;
    L({
      id: Sn($.id),
      text: "",
      name: $.label,
      xPos: R + 2,
      yPos: D,
      width: t - 4,
      height: U.height,
      vectorPath: sn(t - 4, U.height, v ? v + 2 : 0),
      backgroundColor: f ? "#fcf9ed" : qr(vn[N], 0.6),
      borderColor: f ? "#a8b5aa" : qr(vn[N], 0.1),
      borderWidth: 1,
      ...f ? { borderStyle: "dashed" } : {}
    });
    const de = f ? null : ji(e, U, b), ee = de?.label ?? { x: R + 8 - u.x, y: D + 6 - u.y, width: r, height: 58 }, _e = zs($.label, F, ee.width - 16, ee.height - 8);
    L({
      id: Cn($.id),
      text: _e.text,
      name: $.label,
      xPos: u.x + ee.x,
      yPos: u.y + ee.y,
      width: ee.width,
      height: ee.height,
      backgroundColor: vn[N],
      fontSize: _e.fontSize
    });
    const Mn = f ? "" : Ei(e, $.id), Pn = J, Q = de?.value ?? { x: R + 8 - u.x, y: D + 68 - u.y, width: r, height: 22 };
    L({
      id: No($.id),
      text: Mn,
      name: $.label,
      xPos: u.x + Q.x,
      yPos: u.y + Q.y,
      width: Q.width,
      height: Q.height,
      vectorPath: sn(Q.width, Q.height, f ? 0 : Math.round(Q.height / 2)),
      backgroundColor: f ? "transparent" : Wa(e, $.id) ? vn[N % vn.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: Pn
    }), ce && c.push({ options: {
      id: Nt($.id),
      name: ce.alt,
      text: "",
      xPos: R + 8,
      yPos: D + d,
      width: r,
      height: Wi,
      shapeHint: "rectangle",
      image: ce.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), e.cards.filter((te) => te.laneId === $.id).forEach((te, Nn) => {
      const Le = Oi(e, te), Ge = f ? r - 20 : r, re = f ? i - 6 : i, pe = f && !te.free, be = !pe && !te.look && !b.card && !b.plainCards ? { ...Sr, ...A } : b.card, ve = pe ? {} : { ...be, ...te.look }, fn = pe ? v : be?.cornerRadius ?? v, xe = pe || te.look ? void 0 : be?.effect;
      I.set(He(te.id), fn), L({
        id: He(te.id),
        text: Le,
        name: te.label,
        xPos: R + (f ? 18 : 8),
        yPos: D + d + (ce ? _o : 0) + Nn * o,
        width: Ge,
        height: re,
        ...fn !== v ? { vectorPath: sn(Ge, re, fn) } : {},
        backgroundColor: pe ? "#ffda75" : ve.backgroundColor ?? b.backgroundColor ?? bn.backgroundColor,
        ...ve.textColor ? { foregroundColor: ve.textColor } : {},
        ...ve.fontFamily ? { fontFamily: ve.fontFamily } : {},
        ...ve.borderColor ? { borderColor: ve.borderColor } : {},
        ...ve.borderWidth !== void 0 ? { borderWidth: ve.borderWidth } : {},
        ...xe ? { filters: { vect: xe } } : {},
        fontSize: Kr(Le, ve.fontSize ?? O, Ge - 16, re - 8)
      });
    });
  }), e.appearance) for (const { options: $ } of c) {
    const N = ws(e.appearance, $.id, {
      fill: $.backgroundColor,
      line: $.borderColor,
      lineWidth: $.borderWidth,
      fontSize: $.fontSize,
      height: $.height
    });
    N.height !== $.height && ($.vectorPath = sn($.width, N.height, I.get($.id) ?? b.card?.cornerRadius ?? v), N.fontSize = Kr(String($.text ?? ""), N.fontSize ?? O, $.width - 16, N.height - 8)), Object.assign($, { backgroundColor: N.fill, borderColor: N.line, borderWidth: N.lineWidth, fontSize: N.fontSize, height: N.height }, N.weight && { fontWeight: N.weight });
  }
  const M = new Map(c.map(($) => [$.options.id, $]));
  for (const $ of e.lanes)
    $.station && (M.get(Sn($.id)).relationships.associations = $.station.next.map((N) => ({
      id: $.id + "-to-" + N,
      parentId: Sn($.id),
      childId: Sn(N),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const $ of e.cards)
      for (const N of $.dependsOn ?? []) {
        const U = He(N), R = He($.id);
        M.get(U).relationships.associations.push({
          id: `dependency-${N.length}-${N}-${$.id}`,
          parentId: U,
          childId: R,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (_i(c, it(n.scope)), n.beside) {
    const $ = new Set(n.beside), N = new Set(c.map((D) => D.options.id)), U = /* @__PURE__ */ new Map();
    for (const D of [...N]) {
      if (!$.has(D)) continue;
      const ce = Ri(D, (de) => $.has(de) || N.has(de));
      N.add(ce), U.set(D, ce);
    }
    const R = (D) => U.get(D) ?? D;
    for (const D of c) {
      D.options.id = R(D.options.id);
      for (const ce of D.relationships.associations)
        ce.parentId = R(ce.parentId), ce.childId = R(ce.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: c };
}
function Pl(e, n, t = {}) {
  return e.behaviour ? Ae().note(e, n, t) : null;
}
function Ha(e, n) {
  const t = X(e), r = it(n?.scope);
  if (n?.native) return Ba(t, n);
  const { width: o, row: i, height: d, top: u } = En, f = [];
  function S(v, O, F, J, c, I) {
    f.push({ options: {
      id: v,
      text: O,
      name: O,
      xPos: F,
      yPos: J,
      width: o,
      height: c,
      shapeHint: "rectangle",
      backgroundColor: I,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: b } = Pi(t), x = 152, k = x + 12, C = t.lanes.some((v) => v.station?.image);
  t.lanes.forEach((v, O) => {
    const F = b[O].x, J = b[O].y + (C ? (v.station?.row ?? 0) * k : 0), c = v.station?.image, I = t.kind === "release-plan" ? v.label + `
` + (v.capacity ? dn(t, v.id) + " / " + v.capacity + " points" : dn(t, v.id) + " points") : v.label;
    S(Cn(v.id), I, F, J, u - 12, vn[O]), c && f.push({ options: {
      id: Nt(v.id),
      name: c.alt,
      text: "",
      xPos: F,
      yPos: J + u,
      width: o,
      height: x,
      shapeHint: "rectangle",
      image: c.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), t.cards.filter((A) => A.laneId === v.id).forEach((A, L) => S(He(A.id), Oi(t, A), F, J + u + (c ? k : 0) + L * i, d, "#fffdf6"));
  });
  for (const v of t.lanes) {
    if (!v.station) continue;
    const O = f.find((F) => F.options.id === Cn(v.id));
    O.relationships.associations = v.station.next.map((F) => ({ id: v.id + "-to-" + F, parentId: O.options.id, childId: Cn(F), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), O.options.text = v.label + `
` + v.station.outcome, O.options.fontSize = 13;
  }
  if (t.kind === "release-plan") {
    const v = new Map(f.map((O) => [O.options.id, O]));
    for (const O of t.cards)
      for (const F of O.dependsOn ?? []) {
        const J = He(F), c = He(O.id);
        v.get(J).relationships.associations.push({
          id: `dependency-${F.length}-${F}-${O.id}`,
          parentId: J,
          childId: c,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return _i(f, r), { options: { name: t.title }, shareId: "", nodes: f };
}
function Ga(e, n = {}, t) {
  const r = X(e), o = n.narrow ? void 0 : n.width;
  if (oe(r)) {
    if (!t) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: u, height: f } = t.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(u, o ?? 0), height: f };
  }
  const { width: i, height: d } = ze(r, {});
  return { width: Math.max(Ho * En.pitch, i), height: d };
}
function Ua(e, n, t = 1, r = 32) {
  let o = e.x;
  const i = n.filter((d) => [d.x, d.y, d.width, d.height].every(Number.isFinite));
  for (let d = 0; d <= i.length; d++) {
    const u = i.find((f) => o < f.x + f.width + r && o + e.width > f.x - r && e.y < f.y + f.height + r && e.y + e.height > f.y - r);
    if (!u) break;
    o = t > 0 ? u.x + u.width + r : u.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const Nl = {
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
}, Ro = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], Ko = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function _l() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: Ro.map(({ id: e, who: n, quote: t }) => ({ id: e, label: n + " · " + t, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: Ro.map(({ id: e, action: n, signal: t }) => ({ id: "test-" + e, label: n, cardId: e, laneId: "prototype", whenPresent: t, whenAbsent: "Still in the interview notes." }))
  };
}
function Rl() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...Ko.map(({ id: e, label: n, rate: t }) => ({ id: e, label: n + " · " + t }))],
    cards: ["First", "Second", "Third"].map((e, n) => ({ id: "fund-" + n, label: e + " $200", laneId: n === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function un(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const n = e.experience.kind, t = n === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...Ko.map((r) => r.id)];
  if (!(e.lanes.length !== t.length || !e.lanes.every((r) => t.includes(r.id))) && !(n === "customer-interviews" && (!e.cards.every((r) => Ro.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return n;
}
function qa(e, n, t) {
  const r = un(e), o = e.cards.find((d) => d.id === n);
  if (!r || !o || o.laneId === t) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (t !== "prototype") return null;
    const d = e.cards.find((u) => u.laneId === t);
    if (d) {
      if (!_t(e, d).some((u) => u.id === "interviews")) return null;
      i = Eo(e, d.id, "interviews");
    }
  }
  return _t(i, o).some((d) => d.id === t) ? Eo(i, n, t) : null;
}
function Ka(e, n) {
  if (un(e) !== "experiment-budget") return null;
  const t = Ko.find((i) => i.id === n), r = e.cards.filter((i) => i.laneId === n).length, o = r * (t?.per ?? 0);
  return { amount: r * 200, description: t ? o + " " + (o === 1 ? t.single : t.unit) : "unallocated" };
}
export {
  na as CHROME_CHIPS_MAX_SCALE,
  ii as CHROME_MAX_SCALE,
  Sr as DEFAULT_CARD_LOOK,
  bn as DEFAULT_NOTE_STYLE,
  ea as DRAFT_TAG,
  Rs as H,
  lo as L,
  cl as PLAIN_CARD_FILL,
  Yr as WORKSHOP_BOARD_KINDS,
  It as WorkshopReferenceError,
  xn as a,
  Gr as addWorkshopBranch,
  Fa as addWorkshopCard,
  ja as addWorkshopLane,
  ol as appearanceChips,
  tl as appearanceEditsBetween,
  ps as appearanceKeys,
  ws as appearanceLook,
  Ln as appearancePalette,
  Ot as appearanceQuadrants,
  $e as applyWorkshopEdits,
  bl as attachWorkshop,
  _t as availableLanes,
  Zn as b,
  Pl as behaviourNote,
  Je as blend,
  Tr as boardBadgeShapes,
  Io as boardChromeBox,
  ta as boardChromeLabel,
  si as boardChromeLayout,
  $r as boardChromeShapes,
  yl as boardChromeStyles,
  Fo as boardLegend,
  ma as businessBoardKinds,
  oe as businessKind,
  ul as c,
  Hs as canHangPanel,
  Xr as cardEdge,
  Ko as channels,
  Ps as checkWorkshopReplacement,
  we as chromeInk,
  xo as chromeScaleAt,
  St as chromeTagScaleAt,
  xs as countWord,
  Ys as createBoardLayer,
  Rl as createBudgetWorkshop,
  _l as createInterviewWorkshop,
  $l as createLaneWorkshop,
  Tl as createWorkshopMap,
  Il as decodeWorkshopFragment,
  gl as describeFocusDarkroom,
  dl as describeWorkshopEdits,
  xl as encodeWorkshopFragment,
  zs as f,
  Qa as handoffSummary,
  pl as hangGalleryPanel,
  Nl as industrialWorkshop,
  wl as initialFocusDarkroom,
  Ro as interviews,
  Ss as isRuleEdit,
  Ds as l,
  vn as laneColors,
  In as layerInk,
  an as listed,
  mt as listeningRoom,
  nl as listeningRoomCaption,
  yi as maxWorkshopCards,
  On as maxWorkshopLines,
  fl as moonGallery,
  Eo as moveWorkshopCard,
  ll as named,
  rt as nextWorkshopId,
  El as nightTransfer,
  ml as normalizeFocusDarkroom,
  el as normalizeListeningRoom,
  hl as normalizeMoonGallery,
  Za as normalizeOfflineHandoff,
  Ya as offlineHandoff,
  qa as planStartupMove,
  Is as pointing,
  ti as printFields,
  Bs as r,
  hs as readAppearance,
  kl as registerRuleControls,
  al as registerRulebook,
  il as registerWorkshopRules,
  dn as releaseLoad,
  rl as releasePlan,
  An as renderLayerShapes,
  Xa as resolveHandoff,
  xa as resolveWorkshopSignals,
  Va as reviewHandoff,
  sn as roundedBox,
  Ae as rulebook,
  bs as rulebookLoaded,
  P as said,
  un as startupExperienceKind,
  Wo as unquoted,
  X as validateWorkshop,
  gs as withAppearance,
  Tt as workshopBoardKind,
  it as workshopBoardScope,
  Ka as workshopBudgetResult,
  ln as workshopCandidate,
  Br as workshopCardAsNote,
  Ct as workshopCardAsNoteRefusal,
  Ft as workshopCardLabelOf,
  Na as workshopCardLines,
  wi as workshopCardLookOf,
  Po as workshopCardNoteText,
  zr as workshopCardNoteWords,
  Oi as workshopCardText,
  Fr as workshopDestinations,
  ko as workshopEditKinds,
  go as workshopFinder,
  Ua as workshopFreeSpot,
  La as workshopFreshOverride,
  Ll as workshopHardLimit,
  Al as workshopHasMarks,
  jr as workshopKeepsLink,
  $o as workshopKeepsPicture,
  Ei as workshopLaneCaption,
  Wa as workshopLaneFull,
  ji as workshopLaneHeader,
  Xe as workshopLaneHeld,
  Cl as workshopLaneOverridden,
  ze as workshopLanePlaces,
  Ye as workshopLaneSpoken,
  En as workshopLayout,
  et as workshopLineRefusal,
  wo as workshopLinesOf,
  _a as workshopLinesSentence,
  cn as workshopNewCardName,
  Ti as workshopNewLine,
  ne as workshopNodeIds,
  Qn as workshopNoteCandidate,
  hi as workshopNoteIdOf,
  rn as workshopNoteRefusal,
  tt as workshopOverrideCandidate,
  vi as workshopOverrideLine,
  Oa as workshopOverrideMark,
  Sl as workshopOverrideUndone,
  Pi as workshopPositions,
  Bo as workshopPresentationLanes,
  vl as workshopPresentationScenes,
  Os as workshopReferences,
  Be as workshopRefusal,
  kn as workshopRenamedLines,
  Ga as workshopReserve,
  Ir as workshopRuleSchema,
  Se as workshopRules,
  sl as workshopRulesLoaded,
  Ml as workshopScopedId,
  Sa as workshopShedMark,
  Ol as workshopStampOverrides,
  Ri as workshopStandInId,
  Ta as workshopTakesLines,
  mo as workshopTakesNotes,
  Ha as workshopToSlate,
  Lt as workshopWithLine,
  Ra as workshopWithoutCardLines,
  Hr as workshopWithoutLine
};
