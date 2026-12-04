import { N as Po, D as $t } from "./NoteDefaults-BjVBa8YH.mjs";
const wd = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function gd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: d, fallback: c } = e, f = (k) => typeof k == "string" && k.trim().length > 0 && k.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(k);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !f(i) || !f(d) || !f(c) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: d.trim(), fallback: c.trim() };
}
function yd(e) {
  return { ...e, stage: "review", choice: null };
}
function kd(e, t) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: t } : e;
}
function bd(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const qn = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function vd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, mix: r, leftLabel: o, rightLabel: i } = e, d = (c) => typeof c == "string" && c.trim().length > 0 && c.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(c);
  return t !== "listening-room" || n !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !d(o) || !d(i) ? null : { kind: t, version: n, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function xd({ mix: e, leftLabel: t, rightLabel: n }) {
  return e < 0.32 ? t === qn.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === qn.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === qn.leftLabel && n === qn.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
}
const Qt = {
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
}, Zn = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, ca = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function ua(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(ca))
    if (n[o] !== void 0) {
      if (!i.includes(n[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = n[o];
    }
  if (n.palette !== void 0 && n.palette !== null) {
    const o = n.palette;
    if (!o || typeof o != "object" || Array.isArray(o)) throw new Error("A board’s palette is its ink, paper and accent.");
    const i = Object.keys(o).find((d) => !["ink", "paper", "accent"].includes(d));
    if (i) throw new Error("A board’s palette does not take " + i + ".");
    for (const d of ["ink", "paper", "accent"]) if (!In(o[d])) throw new Error("A board’s palette gives its ink, paper and accent as #rrggbb.");
    r.palette = { ink: o.ink.toLowerCase(), paper: o.paper.toLowerCase(), accent: o.accent.toLowerCase() };
  }
  if (n.lines !== void 0 && typeof n.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (n.lines && (r.lines = !0), n.colors !== void 0) {
    if (!n.colors || typeof n.colors != "object" || Array.isArray(n.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, d] of Object.entries(n.colors))
      if (t.includes(i)) {
        if (typeof d != "string" || !Qt[d]) throw new Error("Use a color such as " + Object.keys(Qt).slice(0, 4).join(", ") + ".");
        o[i] = d;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function fa(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(Zn) : []];
}
const In = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function mt(e, t) {
  if (!In(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Me(e, t, n) {
  if (!In(e) || !In(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function Go(e) {
  if (!In(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function Uo(e, t) {
  const [n, r] = [Go(e), Go(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function ni(e, ...t) {
  return t.reduce((n, r) => Uo(r, e) > Uo(n, e) ? r : n, t[0]);
}
function Bi(e) {
  const t = Go(e.paper) < 0.18, n = t ? Me(e.paper, e.ink, 0.06) : Me(e.paper, e.accent, 0.05), r = t ? Me(e.paper, e.ink, 0.15) : Me(e.paper, e.accent, 0.15), o = t ? Me(e.ink, "#ffffff", 0.35) : Me(e.paper, "#ffffff", 0.75), i = (d) => {
    const c = ni(d, e.ink, e.paper);
    return Uo(c, d) >= 4.5 ? c : ni(d, "#111111", "#ffffff");
  };
  return {
    dark: t,
    column: n,
    columnLine: t ? Me(e.paper, e.ink, 0.2) : Me(e.paper, e.accent, 0.3),
    header: r,
    headerInk: i(r),
    headerLine: t ? Me(e.paper, e.ink, 0.3) : Me(e.paper, e.accent, 0.4),
    counter: e.accent,
    counterInk: i(e.accent),
    card: o,
    cardInk: i(o),
    cardLine: Me(o, e.accent, 0.55),
    title: i(e.paper),
    chip: Me(e.paper, e.ink, t ? 0.14 : 0.08),
    chipInk: i(Me(e.paper, e.ink, t ? 0.14 : 0.08)),
    kicker: e.accent,
    kickerInk: i(e.accent),
    badge: Me(e.paper, e.ink, t ? 0.18 : 0.04),
    badgeInk: i(Me(e.paper, e.ink, t ? 0.18 : 0.04)),
    badgeLine: Me(e.paper, e.accent, 0.5)
  };
}
function ha(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, d] = r, c = { ...n };
  if (o.palette) {
    const k = Bi(o.palette);
    return i === "column" ? Object.assign(c, { fill: k.column, line: k.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(c, { fill: k.header, ink: k.headerInk, line: k.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(d) ? Object.assign(c, { fill: k.counter, ink: k.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(c, { ink: k.title }) : i === "card" && Object.assign(c, { fill: k.card, ink: k.cardInk, line: k.cardLine }), i === "lane" && o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3))), i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
  }
  const f = o.colors?.[d] && Qt[o.colors[d]];
  return i === "column" ? (f ? (c.fill = mt(f, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), c.line = mt(f, -0.25)) : o.fill && (c.fill = mt(c.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (c.lineWidth = 3, c.line = mt(c.line ?? c.fill, -0.45)), o.borders === "subtle" && (c.lineWidth = 1, c.line = mt(c.line, 0.6)), o.lines && (c.lineWidth = Math.max(2, c.lineWidth ?? 1), c.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(d) ? (f && i === "lane" && (c.fill = f), o.headers === "strong" && (c.weight = "bold", i === "lane" && (c.fill = mt(c.fill, -0.12), c.lineWidth = 2, c.line = mt(c.fill, -0.4))), o.headers === "subtle" && i === "lane" && (c.fill = mt(c.fill, 0.5), c.lineWidth = 0), o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3)))) : i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
}
const oi = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function pa(e, t, n) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
  t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
  const i = [];
  for (const C of Object.keys(oi)) {
    const $ = o[C];
    $ !== void 0 && (i.push(oi[C][String($)]), $ === "normal" || $ === !1 ? delete r[C] : r[C] = $);
  }
  const d = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete d[n.key], i.push(n.label + " in its own color")) : (d[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(d).length || delete r.colors;
  const c = JSON.stringify(e.appearance ?? {}), f = Object.keys(r).length ? r : void 0, k = JSON.stringify(f ?? {}) !== c, g = { ...e, appearance: f };
  f || delete g.appearance;
  const x = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: g, changed: k, said: k ? "The board now has " + x + "." : "The board already has " + x + "." };
}
function Id(e, t) {
  const n = e.appearance ?? {}, r = t.appearance ?? {}, o = {};
  for (const d of ["borders", "headers", "headerSize", "fill", "density"]) n[d] !== r[d] && (o[d] = r[d] ?? "normal");
  !!n.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const d of /* @__PURE__ */ new Set([...Object.keys(n.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    n.colors?.[d] !== r.colors?.[d] && i.push({ kind: "set_appearance", lane: { id: d }, color: r.colors?.[d] ?? "none" });
  return i;
}
function Ad(e, t) {
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (d, c, f, k, g) => ({ id: "look:" + d, label: c, on: f, said: k + ". " + c + " now.", edit: { kind: "set_appearance", ...g } }), i = Object.keys(Qt);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((d) => {
      const c = e.lanes.find((g) => g.id === d)?.label ?? Zn[d], f = n.colors?.[d], k = i[i.indexOf(f) + 1];
      return c && (e.nest?.layout !== "matrix" || Zn[d]) ? [{
        key: d,
        now: f ?? null,
        swatch: f ? Qt[f] : "#ffffff",
        sentence: c + ": " + (f ?? "own color"),
        said: c + " in " + (k ?? "its own color") + ". Now " + (f ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: d }, color: k ?? "none" }
      }] : [];
    })
  };
}
function Rt(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? r.points ?? 1 : 0), 0);
}
function ma(e) {
  const t = new Map(e.cards.map((d) => [d.id, d])), n = new Map(e.lanes.map((d, c) => [d.id, c])), r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function i(d) {
    if (!r.has(d.id)) {
      if (o.has(d.id)) throw new Error("Release dependencies must be acyclic.");
      o.add(d.id);
      for (const c of d.dependsOn ?? []) {
        const f = t.get(c);
        if (!f) throw new Error("A release dependency refers to an unknown feature.");
        if (n.get(f.laneId) > n.get(d.laneId))
          throw new Error("Schedule each dependency in the same window as its feature or earlier.");
        i(f);
      }
      o.delete(d.id), r.add(d.id);
    }
  }
  for (const d of e.cards) i(d);
  for (const d of e.lanes) {
    if (d.station) throw new Error("Release windows cannot also be map stations.");
    if (Rt(e, d.id) > (d.capacity ?? 1 / 0)) throw new Error(`Release "${d.label}" exceeds its point budget.`);
  }
}
function Ln(e, t, n) {
  if (n === t.laneId) return e;
  const r = new Map(e.lanes.map((x, C) => [x.id, C])), o = r.get(n);
  if (o === void 0) return null;
  const i = o < r.get(t.laneId), d = /* @__PURE__ */ new Set([t.id]), c = [t];
  for (; c.length; ) {
    const x = c.pop();
    for (const C of e.cards) {
      if (d.has(C.id)) continue;
      const $ = r.get(C.laneId);
      (i ? $ > o && x.dependsOn?.includes(C.id) : $ < o && C.dependsOn?.includes(x.id)) && (d.add(C.id), c.push(C));
    }
  }
  if (e.cards.filter((x) => d.has(x.id)).some((x) => x.allowedLaneIds && !x.allowedLaneIds.includes(n))) return null;
  const k = { ...e, cards: e.cards.map((x) => d.has(x.id) ? { ...x, laneId: n } : x) }, g = e.lanes[o].capacity;
  return g !== void 0 && Rt(k, n) > g ? null : k;
}
const Sd = {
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
}, ao = /* @__PURE__ */ new Map(), wa = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet", axis: "axis board" };
function Cd(e) {
  ao.set(e.kind, e);
}
function Od(e) {
  return typeof e == "string" && ao.has(e);
}
function _t(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? ao.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function De(e) {
  const t = ao.get(e);
  if (!t) throw new Error(`The ${wa[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
let Xn = null;
function Ld(e) {
  Xn = e;
}
function ga() {
  return Xn !== null;
}
function _e() {
  if (!Xn) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return Xn;
}
const P = (e) => "“" + e.replace(/[“”]/g, '"') + "”", Pt = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], ri = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), gr = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), yr = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), Md = (e) => gr(yr(e)), ya = [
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
], ka = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : ya.indexOf(e.toLowerCase()), ba = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function Fi(e, t) {
  const n = /* @__PURE__ */ new Set(), r = (o) => {
    const i = gr(o);
    i && n.add(i);
  };
  r(e), r(yr(e));
  for (const o of [...n]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...n]) r(o.replace(new RegExp("^(?:" + t + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...n]) r(o.replace(new RegExp("\\s+(?:" + t + ")$", "i"), ""));
  return [...n];
}
const No = "[^\\p{L}\\p{N}]", ii = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + ri(t) + "(?:$|" + No + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + No + ")" + ri(t) + "(?:$|" + No + ")", "u").test(e)
], si = ["first", "second", "third", "fourth", "fifth"];
function va(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + si.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(gr(yr(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? si.indexOf(o) : ka(o) - 1;
  return e[i] ?? null;
}
function Ro(e, t, n, r, o) {
  const i = Fi(t, n);
  if (i.some((c) => ba.test(c))) {
    const c = r && e.find((f) => f.id === r);
    return c ? { item: c, rank: 0 } : { pointing: !0 };
  }
  for (const c of i) {
    if (!c.startsWith("@")) continue;
    const f = e.find((k) => k.id === c.slice(1));
    if (f) return { item: f, rank: 0 };
  }
  for (const [c, f] of ii.entries())
    for (const k of i) {
      const g = e.filter((x) => f(x.label.toLowerCase(), k.toLowerCase()));
      if (g.length === 1) return { item: g[0], rank: c };
      if (g.length > 1) return { several: g };
    }
  const d = o ? va(e, t, n) : null;
  return d ? { item: d, rank: ii.length } : {};
}
class Kn extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function Ko(e, t, n, r, o = !1) {
  return { find: (f) => {
    const k = Ro(e, f, t, r, o);
    if (k.item) return k.item;
    const g = Fi(f, t), x = g[g.length - 1];
    if (k.pointing) throw new Kn("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (k.several) {
      const $ = [...new Set(k.several.map((I) => I.label))];
      throw new Kn($.length === 1 ? k.several.length + " " + n + "s are called " + P($[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + P(x) + ": " + Pt($.slice(0, 6).map(P)) + ". Use the whole name.", "ambiguous", k.several.map((I) => I.id));
    }
    const C = e.map(($) => $.label);
    throw new Kn("There is no " + n + " called " + P(x) + " here." + (C.length && C.length <= 6 ? " The " + n + "s are " + Pt(C.map(P)) + "." : C.length ? "" : " There are no " + n + "s yet."), "unknown", e.map(($) => $.id));
  }, attempt: (f) => Ro(e, f, t, r, o).item ?? null, rank: (f) => Ro(e, f, t, r, o).rank ?? 1 / 0 };
}
let Vn = null;
function Td(e) {
  Vn = e;
}
const xa = () => Vn !== null;
function oe() {
  if (!Vn) throw new Error("Load slateboxjs/workshops/behaviour first: this board needs its rules.");
  return Vn;
}
const ai = Object.freeze({ slots: 6, columns: 6, pieces: 10, caption: 160 });
function Ia(e) {
  return !!(e.quiz && e.lanes.some((t) => t.station));
}
function Hi(e, t) {
  return !!t.free || Ia(e) && e.quiz.questions.some((n) => n.cards.includes(t.id));
}
const Gi = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], Je = [...Gi], Ft = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], Ui = Gi.slice(5);
function eo(e) {
  if (e.lanes[0]?.station) return "map";
  const t = fe(e);
  return t || (e.kind === "release-plan" ? "release-plan" : Wt(e) ?? "lanes");
}
const Y = {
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
}, Yo = {
  "launch-plan": Y.launchLanes,
  pipeline: Y.pipelineLanes,
  budget: Y.budgetLanes,
  "hiring-plan": Y.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, ve = (e, t) => Object.fromEntries(Je.filter((n) => !e.includes(n)).map((n) => [n, t])), Ie = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), de = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), ye = (e) => ({ type: "ref", of: "card", about: e }), _o = (e) => ({ map: e }), rt = ve(["map"], Y.notMap), Ye = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), Jo = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: Ie(120, "The new name, 1 to 120 characters of plain text.") },
    boards: Je,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: de("The lane or step."), label: Ie(80, "The new name, 1 to 80 characters of plain text.") },
    boards: Je,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: ye("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: Je,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: Ie(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": Y.releaseLanes, "customer-interviews": Y.keepsLanes, "experiment-budget": Y.keepsLanes, map: Y.mapAddLane, ...Yo }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: de("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": Y.releaseLanes, "customer-interviews": Y.keepsLanes, "experiment-budget": Y.keepsLanes, ...Yo }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: de("The lane or step it starts in."),
      label: Ie(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: Ye("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: Ye("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: Ye("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...Ui],
    refusals: { "release-plan": Y.releaseCards, "customer-interviews": Y.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: ye("The card or token.") },
    boards: Je,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: ye("The card or token."),
      lane: de("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." },
      index: { type: "integer", min: 0, max: 24, optional: !0, about: "A ranking: the place it takes in the ranked column, 0 first (a card already there is reordered). Left out, it goes last." }
    },
    boards: Je,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: ye("The token.") },
    boards: ["map"],
    refusals: rt
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: de("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: Je.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": Y.launchLanes, budget: Y.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: ye("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: Ft,
    refusals: { ..._o(Y.mapCardLanes), ...ve([...Ft, "map"], Y.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: ye("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...ve(["release-plan", "lanes"], Y.notPoints), map: Y.mapPoints }
  },
  {
    kind: "set_weighing",
    summary: "On a board of columns, weigh one column against another (pros against cons): each card there counts its weight (1 to 5; a card with none counts 1) and the board says which way it leans. off: true stops weighing.",
    intent: !1,
    fields: {
      for: de("The column that counts for (Pros).", !0),
      against: de("The column that counts against (Cons).", !0),
      off: { type: "flag", optional: !0, about: "True to stop weighing (the cards keep their words; their weights are dropped)." }
    },
    boards: ["lanes"],
    refusals: ve(["lanes"], Y.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: ye("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...ve(["release-plan"], Y.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: ye("The card."),
      lane: de("The lane."),
      whenPresent: Ie(160, "What it says when the card is there."),
      whenAbsent: Ie(160, "What it says otherwise."),
      label: Ie(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: Ft,
    refusals: { ..._o(Y.mapOutcome), ...ve([...Ft, "map"], Y.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: ye("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: Ft,
    refusals: { ..._o(Y.mapOutcome), ...ve([...Ft, "map"], Y.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: Je,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: de("The lane or step."), before: de("Present it just before this one.", !0), after: de("Present it just after this one.", !0) },
    boards: Je,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: de("The step it follows."), label: Ie(80, "The new step’s name."), outcome: Ie(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: rt
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: de("The step it goes in front of."),
      from: de("Only the path from this step is taken over.", !0),
      label: Ie(80, "The new step’s name."),
      outcome: Ie(160, "What it says when a token arrives. Left out, its name.", !0)
    },
    boards: ["map"],
    refusals: rt
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: de("Where the path starts."), to: de("Where it leads.") },
    boards: ["map"],
    refusals: rt
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: de("Where the path starts."), to: de("Where it leads.") },
    boards: ["map"],
    refusals: rt
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: de("The step."), outcome: Ie(160, "What it says.") },
    boards: ["map"],
    refusals: rt
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: de("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: rt
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: de("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: rt
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: de("The step."), alt: Ie(240, "What the picture shows.") },
    boards: ["map"],
    refusals: rt
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: ye("The card the line starts at."), to: ye("The card it points to."), label: Ie(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: Dn()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: ye("One card."), to: ye("The other card.") },
    boards: ["lanes"],
    refusals: Dn()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: ye("The card."),
      note: Ie(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: Ie(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: Dn()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: ye("The card."), note: Ie(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: Dn()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: ye("The task."),
      duration: Ye("Its days, 1 to 60.", 60, 1, !0),
      lag: Ye("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: ve(["launch-plan"], Y.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: ye("The task that waits."), waitsOn: ye("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ve(["launch-plan"], Y.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: ye("The task that waits."), waitsOn: ye("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ve(["launch-plan"], Y.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: Ye("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: ve(["launch-plan"], Y.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: ye("The deal or line item."), amount: Ye("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: ve(["pipeline", "budget"], Y.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: Ye("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: ve(["pipeline"], Y.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: de("The team giving."), to: de("The team receiving."), amount: Ye("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: ve(["budget"], Y.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: Ye("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: ve(["budget"], Y.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn; on a poll a tally, a reveal of notes after an answer, or a card to write in). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: ve(["lanes", "pipeline"], Y.noRules)
  },
  {
    kind: "set_rule",
    summary: "Change a rule: on, severity, max (a limit), to (a path), show (a tally), notes (a reveal), or maxChars and private (a write rule).",
    intent: !1,
    fields: {
      rule: Ie(64, "The rule id."),
      on: { type: "flag", optional: !0, about: "On or off." },
      severity: { type: "choice", values: ["refuse", "warn"], optional: !0, about: "refuse or warn." },
      max: { type: "integer", min: 1, max: 24, optional: !0, about: "A limit." },
      to: { type: "refs", of: "lane", min: 1, max: 4, optional: !0, about: "Where a path leads." },
      questions: { type: "list", max: 12, optional: !0, about: "An answer rule: how each question is graded, [{qid, type (single, multi, truefalse, order, match or sort), keyRef, explain?}]. Never the answer." },
      show: { type: "choice", values: ["after-answer", "always", "host"], optional: !0, about: "A tally: when the columns show how everyone chose." },
      notes: { type: "words", min: 1, max: 8, each: 128, optional: !0, about: "A reveal: the IDs of the slate notes shown after an answer." },
      maxChars: { type: "integer", min: 20, max: 2e3, optional: !0, about: "A write rule: how many characters the card takes." },
      private: { type: "flag", optional: !0, about: "A write rule: kept for the person alone, never saved on the board." }
    },
    boards: ["lanes", "pipeline"],
    refusals: ve(["lanes", "pipeline"], Y.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: Ie(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: ve(["lanes", "pipeline"], Y.noRules) },
  {
    kind: "set_quiz",
    summary: "Make a board of columns a knowledge check, or change its questions: practice or graded, the column answer chips start in (tray), and its questions, one per stage. Grade them with an answer rule; answers are kept apart from the board.",
    intent: !1,
    fields: {
      mode: { type: "choice", values: ["practice", "graded"], optional: !0, about: "practice: the board may warn while chips are placed; graded: it says nothing until the attempt is submitted." },
      tray: de("The column answer chips start in.", !0),
      questions: { type: "list", max: 12, optional: !0, about: "Its questions: [{qid, prompt, lanes (2 to 5 column ids), labels? (what each column says on this question), cards (its answer chip ids)}]." }
    },
    boards: ["lanes"],
    refusals: ve(["lanes"], "Only a board of plain columns can be a knowledge check.")
  },
  {
    kind: "set_appearance",
    summary: "Change how the board looks, on every kind of board; it moves nothing. Give one or more of the looks, or a lane with a color.",
    intent: !0,
    fields: {
      emphasis: Tt(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: Tt(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: Tt(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: Tt(["normal", "large"], "Header text size."),
      fill: Tt(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: Tt(["normal", "compact"], "Card size."),
      lane: de("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: Tt([...Object.keys(Qt), "none"], "With lane: its color, or none for its own.")
    },
    boards: Je,
    refusals: {}
  }
];
function Tt(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function Dn() {
  return { ...ve(["lanes"], Y.businessLines), "release-plan": Y.lines, "customer-interviews": Y.lines, "experiment-budget": Y.lines, map: Y.lines };
}
const Aa = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", li = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
  // A poll's tally (tally.ts), a reveal of slate notes once you answer, and a card to write in (learnRules.ts).
  show: { enum: ["after-answer", "always", "host"] },
  after: { const: "answer" },
  notes: { type: "array", minItems: 1, maxItems: 8, items: { type: "string", maxLength: 128 } },
  card: { anyOf: [{ type: "string", minLength: 1, maxLength: 200 }, { type: "object", additionalProperties: !1, required: ["id"], properties: { id: { type: "string", minLength: 1, maxLength: 64 } } }] },
  maxChars: { type: "integer", minimum: 20, maximum: 2e3 },
  private: { type: "boolean" },
  // A knowledge check's answer rule: how each question is graded, never its answer (quiz.ts).
  questions: { type: "array", minItems: 1, maxItems: 12, items: {
    type: "object",
    required: ["qid", "type", "keyRef"],
    additionalProperties: !1,
    properties: { qid: { type: "string", maxLength: 64 }, type: { enum: ["single", "multi", "truefalse", "order", "match", "sort"] }, keyRef: { type: "string", maxLength: 64 }, explain: { type: "string", maxLength: 300 } }
  } }
} }, Sa = (e, t) => typeof e == "number" ? e : (t && e[t]) ?? e.default;
function Ca(e, t) {
  const n = { anyOf: [
    { type: "string", minLength: 1, maxLength: 200 },
    { type: "object", additionalProperties: !1, required: ["id"], properties: { id: { type: "string", minLength: 1, maxLength: 64 } } }
  ] }, r = (o, i) => i ? { anyOf: [o, { type: "null" }] } : o;
  switch (e.type) {
    case "text":
      return { type: "string", minLength: e.min ?? 1, maxLength: e.max, description: e.about };
    case "ref":
      return { ...n, description: e.about };
    case "refs":
      return { ...r({ type: "array", items: n, minItems: e.min, maxItems: e.max }, e.nullable), description: e.about };
    case "integer":
      return { ...r({ type: "integer", minimum: e.min, maximum: Sa(e.max, t) }, e.nullable), description: e.about };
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
        kind: { enum: li.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: n,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: n,
        to: { type: "array", items: n, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: n,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: n,
        ...li.keys
      }, description: e.about };
  }
}
const Ki = (e) => "optional" in e && e.optional === !0;
function Ed(e) {
  const t = e ? eo(ie(e)) : void 0;
  return Jo.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, d]) => !Ki(d)).map(([d]) => d)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([d, c]) => [d, Ca(c, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const d = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !d, i.accepted || (i.refusal = d ? Y.notPoints : n.refusals[t]);
    }
    return i;
  });
}
const Bn = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function Oa(e, t) {
  const n = !!e.lanes[0]?.station, r = Ko(e.lanes, n ? Bn.step : Bn.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = Ko(e.cards, n ? Bn.token : Bn.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
  if (!n) return { lanes: r, cards: o };
  const i = e.cards.filter((c) => !c.free), d = (c) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(c.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(c.trim()) ? e.cards[0] : null;
  return { lanes: r, cards: {
    find: (c) => d(c) ?? o.find(c),
    attempt: (c) => d(c) ?? o.attempt(c),
    rank: (c) => d(c) ? 0 : o.rank(c)
  } };
}
class H {
  constructor(t, n, r = null, o, i, d) {
    this.reason = t, this.code = n, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = d;
  }
}
function to(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function di(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function te(e, t, n = null, r) {
  try {
    return ie(e);
  } catch (o) {
    throw new H(to(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function La(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (Ki(o)) continue;
      return t.kind + " needs " + r + ".";
    }
    const d = t.kind + " needs " + r + " as ";
    switch (o.type) {
      case "text":
        if (typeof i != "string") return d + "text.";
        break;
      case "ref":
        if (!n(i)) return d + "an id or a name.";
        break;
      case "refs":
        if (i === null && o.nullable) break;
        if (!Array.isArray(i) || i.length > o.max || !i.every(n)) return d + "a list of up to " + o.max + " ids or names" + (o.nullable ? ", or null." : ".");
        break;
      case "integer":
        if (i === null && o.nullable) break;
        if (typeof i != "number" || !Number.isFinite(i)) return d + "a number" + (o.nullable ? " or null." : ".");
        break;
      case "image":
        if (i === null) break;
        if (!i || typeof i != "object" || typeof i.src != "string" || typeof i.alt != "string" || Object.keys(i).some((c) => c !== "src" && c !== "alt")) return d + "{src, alt} or null.";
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
        if (!Array.isArray(i) || i.length > o.max || !i.every((c) => typeof c == "string")) return d + "a list of up to " + o.max + " words.";
        break;
      case "list":
        if (!Array.isArray(i) || i.length > o.max || !i.every((c) => c && typeof c == "object" && !Array.isArray(c))) return d + "a list of up to " + o.max + " objects.";
        break;
      case "rule":
        if (!i || typeof i != "object" || Array.isArray(i) || typeof i.kind != "string") return d + "an object with a kind.";
        break;
    }
  }
  return null;
}
function Ma(e, t, n, r, o) {
  const i = structuredClone(e), d = n === "map", c = n === "release-plan", f = Oa(i, r), k = { lane: d ? "step" : "lane", card: d ? "token" : "card" };
  function g(l, v, A, O, E = null) {
    if (typeof A == "object") {
      const G = l.find((R) => R.id === A.id);
      if (!G) throw new H("That " + O + " is no longer on the workshop.", "gone", E);
      return G;
    }
    const B = l.find((G) => G.id === A);
    if (B) return B;
    try {
      return v.find(A);
    } catch (G) {
      if (!(G instanceof Kn)) throw G;
      const R = G.reason === "ambiguous" ? "ambiguous_reference" : G.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new H(G.message, R, E, void 0, G.candidates.length ? G.candidates : void 0);
    }
  }
  const x = (l, v = null) => g(i.lanes, f.lanes, l, "lane", v), C = (l, v = null) => g(i.cards, f.cards, l, "card", v), $ = (l) => {
    try {
      return x(l);
    } catch {
      return null;
    }
  }, I = (l, v, A = {}, O = !0) => ({ board: l, said: v, changed: O, ...A }), S = (l) => dt(i, l), N = (l) => d ? "The presentation opens with " + P(l[0].label) + "." : "The presentation now runs " + l.map((v) => P(v.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return _e().edit(i, t, o, {
      lane: (l) => x(l),
      card: (l) => C(l),
      done: (l, v, A) => I(l, v, A),
      refuse: (l, v = {}) => {
        throw new H(l, v.code ?? "refused", v.laneId ?? null, v.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: l, tray: v, ...A } = t;
    if (v === void 0 && !Object.keys(A).length) throw new H("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const O = i.quiz;
    if (!O && (v === void 0 || A.questions === void 0)) throw new H("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const E = { mode: A.mode ?? O?.mode ?? "practice", tray: v === void 0 ? O.tray : x(v).id, questions: A.questions ?? O.questions }, B = te({ ...i, quiz: E }, n), G = B.quiz.questions.length, R = JSON.stringify(B.quiz) !== JSON.stringify(O ?? null);
    return I(B, "The knowledge check has " + G + (G === 1 ? " question" : " questions") + ", " + (B.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, R);
  }
  if (t.kind === "set_appearance") {
    const { kind: l, lane: v, ...A } = t;
    if (!Object.keys(A).length) throw new H("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (A.color === void 0 != (v === void 0)) throw new H("A color is for one column: name the column and the color.", "invalid_edit");
    let O;
    if (v !== void 0) {
      const B = typeof v == "string" ? v.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", G = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(Zn).find(([q, ee]) => (typeof v == "object" ? v.id : B) === q || B === q.slice(2) || B === ee.toLowerCase()) : void 0, R = G ? null : x(v);
      O = G ? { key: G[0], label: G[1] } : { key: R.id, label: R.label };
    }
    const E = pa(i, A, O);
    return I(E.board, E.said, O && !O.key.startsWith("q-") ? { laneId: O.key } : {}, E.changed);
  }
  if (Ui.includes(n)) {
    t.kind === "add_card" && ci(t, n, x(t.lane).id);
    const l = {
      card: (A) => C(A),
      lane: (A) => x(A),
      refuse: (A, O = {}) => {
        throw new H(A, O.code ?? "refused", O.laneId ?? null, O.cardId, void 0, O.limits);
      },
      settle: (A, O = null, E) => te(A, n, O, E),
      done: (A, O, E) => I(A, O, E),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, v = De(n).edit(i, t, l);
    if (v) return v;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const l = te(i, n);
      return I(l, "Renamed the " + (d ? "map" : "workshop") + " to " + P(l.title) + ".");
    }
    case "rename_lane": {
      const l = x(t.lane), v = l.label;
      l.label = t.label;
      const A = te(i, n, l.id);
      return I(A, "Renamed " + P(v) + " to " + P(A.lanes.find((O) => O.id === l.id).label) + ".", { laneId: l.id });
    }
    case "rename_card": {
      const l = C(t.card), v = l.label;
      l.label = t.label;
      const A = te(i, n, l.laneId, l.id);
      return I(A, "Renamed " + P(v) + " to " + P(A.cards.find((O) => O.id === l.id).label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new H("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new H("A lane can hold from 1 to 24 cards.", "refused");
      let l;
      try {
        l = td(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (A) {
        throw new H(to(A.message, n), "refused");
      }
      const v = l.lanes[l.lanes.length - 1];
      return I(l, "Added the lane " + P(v.label) + ".", { laneId: v.id });
    }
    case "remove_lane": {
      const l = x(t.lane), v = i.cards.filter((A) => A.laneId === l.id);
      if (d) {
        if (v.length) throw new H(P(v[0].label) + " is at " + P(l.label) + ". Move it to another step first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new H("A map needs at least two steps.", "refused", l.id);
      } else {
        if (v.length) throw new H(P(l.label) + " holds " + v.length + (v.length === 1 ? " card" : " cards") + ". Move or remove " + (v.length === 1 ? "it" : "them") + " first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new H("A workshop needs at least two columns.", "refused", l.id);
      }
      i.lanes = i.lanes.filter((A) => A !== l);
      for (const A of i.lanes) A.station && (A.station.next = A.station.next.filter((O) => O !== l.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((A) => A !== l.id));
      for (const A of i.cards) A.allowedLaneIds && (A.allowedLaneIds = A.allowedLaneIds.filter((O) => O !== l.id));
      return Fn(i, (A) => A.laneId === l.id), i.behaviour && (i.behaviour = _e().dropLane(i.behaviour, l.id)), i.weigh && (i.weigh.for === l.id || i.weigh.against === l.id) && di(i), I(te(i, n), "Removed the " + k.lane + " " + P(l.label) + ".", { laneId: l.id });
    }
    case "add_card": {
      const l = x(t.lane);
      if (d) {
        if (t.allowedLanes !== void 0) throw new H(Y.mapCardLanes, "not_on_this_board", l.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new H("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
          const q = Mn(i, "card");
          i.cards.push({ id: q, label: uo(t.label?.trim() || _t(i)), laneId: l.id, free: !0 });
          const ee = te(i, n, l.id);
          return I(ee, "Added " + P(ee.cards.find((Z) => Z.id === q).label) + " to " + P(l.label) + ".", { laneId: l.id, cardId: q });
        }
        let E = t.label;
        if (E === void 0) {
          let q = i.cards.length + 1;
          for (; i.cards.some((ee) => ee.label === "Token " + q); ) q++;
          E = "Token " + q;
        }
        const B = new Set([...i.lanes, ...i.cards].map((q) => q.id));
        let G = 1;
        for (; B.has("token-" + G); ) G++;
        i.cards.push({ id: "token-" + G, label: E, laneId: l.id });
        const R = te(i, n, l.id);
        return I(R, "Added " + P(R.cards[R.cards.length - 1].label) + " at " + P(l.label) + ".", { laneId: l.id, cardId: "token-" + G });
      }
      if (ci(t, n, l.id), i.cards.length >= 24) throw new H("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
      if (l.capacity !== void 0 && S(l.id) >= l.capacity)
        throw new H(P(l.label) + " is full: it holds " + l.capacity + (l.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", l.id);
      const v = t.allowedLanes && [...new Set(t.allowedLanes.map((E) => x(E).id))];
      let A;
      try {
        A = nd(i, l.id, { label: t.label?.trim() || _t(i), ...v && { allowedLaneIds: v } });
      } catch (E) {
        throw new H(to(E.message, n), "refused", l.id);
      }
      const O = A.cards[A.cards.length - 1];
      return I(A, "Added " + (O.label ? P(O.label) : "an empty card") + " to " + P(l.label) + ".", { laneId: l.id, cardId: O.id });
    }
    case "remove_card": {
      const l = C(t.card);
      if (d && !l.free && i.cards.filter((v) => !v.free).length === 1) throw new H("A map needs at least one token.", "refused", l.laneId, l.id);
      if (c && i.cards.length === 1) throw new H("A release plan needs at least one feature.", "refused", l.laneId, l.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new H("A launch plan needs at least one task.", "refused", l.laneId, l.id);
      if (i.behaviour?.rules.some((v) => v.kind === "write" && v.card === l.id))
        throw new H(P(l.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", l.laneId, l.id);
      i.cards = i.cards.filter((v) => v !== l);
      for (const v of i.cards)
        v.dependsOn?.includes(l.id) && (v.dependsOn = v.dependsOn.filter((A) => A !== l.id), v.dependsOn.length || delete v.dependsOn);
      return Fn(i, (v) => v.cardId === l.id), I(te(Vl(i, l.id), n, l.laneId), "Removed the " + k.card + " " + P(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "move_card": {
      const l = typeof t.lane == "object" ? i.lanes.find((O) => O.id === t.lane.id) ?? null : $(t.lane), v = C(t.card, l?.id ?? null), A = x(t.lane, v.laneId);
      return t.index !== void 0 && i.rank?.lane === A.id ? oe().rankMove(e, v, A, t.index, P, () => L(v, A, t.override === !0), I) : L(v, A, t.override === !0);
    }
    case "advance_card": {
      const l = C(t.card), v = i.lanes.find((O) => O.id === l.laneId), A = v.station.next.map((O) => i.lanes.find((E) => E.id === O)).filter((O) => !!O);
      if (!A.length) throw new H(P(l.label) + " is at " + P(v.label) + ", and no path leads on from there.", "refused", v.id, l.id);
      if (A.length > 1)
        throw new H("From " + P(v.label) + " the path goes to " + A.map((O) => P(O.label)).join(" or ") + ". Say which, such as “Move " + l.label + " to " + A[0].label + "”.", "refused", v.id, l.id);
      return L(l, A[0]);
    }
    case "set_lane_capacity": {
      const l = x(t.lane), v = i.behaviour && _e().setLimit(i, l.id, t.capacity, o);
      if (typeof v == "string") throw new H(v, "refused", l.id);
      if (v) return I(v, P(l.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: l.id });
      const A = d ? "token" : c ? "point" : "card";
      if (t.capacity === null)
        return delete l.capacity, I(te(i, n, l.id), d ? "Removed the limit at " + P(l.label) + "." : P(l.label) + " now holds any number of " + A + "s.", { laneId: l.id });
      const O = c ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > O)
        throw new H((d ? "A step" : "A lane") + " can hold from 1 to " + O + " " + A + "s.", "refused", l.id);
      const E = c ? i.cards.reduce((B, G) => B + (G.laneId === l.id ? G.points ?? 1 : 0), 0) : S(l.id);
      if (E > t.capacity)
        throw new H(P(l.label) + " already holds " + E + " " + A + (E === 1 ? "" : "s") + ". Move some " + (d ? "on" : "out") + " first, or choose a higher " + (c ? "budget" : "number") + ".", "refused", l.id);
      return l.capacity = t.capacity, I(te(i, n, l.id), P(l.label) + " now holds up to " + t.capacity + " " + A + (t.capacity === 1 ? "" : "s") + ".", { laneId: l.id });
    }
    case "set_card_lanes": {
      const l = C(t.card);
      if (t.lanes === null)
        return delete l.allowedLaneIds, I(te(i, n, l.laneId, l.id), P(l.label) + " can now go in any lane.", { laneId: l.laneId, cardId: l.id });
      const v = [...new Set(t.lanes.map((O) => x(O)))], A = i.lanes.find((O) => O.id === l.laneId);
      if (!v.includes(A)) throw new H(P(l.label) + " is in " + P(A.label) + " now. Include " + P(A.label) + ", or move the card first.", "refused", A.id, l.id);
      return l.allowedLaneIds = v.map((O) => O.id), I(te(i, n, l.laneId, l.id), P(l.label) + " can now go only in " + Pt(v.map((O) => P(O.label))) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new H("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (di(i), I(te(i, n), "The board counts cards again: it no longer weighs one column against another.")) : I(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new H("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const l = x(t.for), v = x(t.against);
      if (l === v) throw new H("Weigh two different columns against each other.", "refused", l.id);
      return i.weigh?.for === l.id && i.weigh.against === v.id ? I(i, P(l.label) + " is already weighed against " + P(v.label) + ".", { laneId: l.id }, !1) : (i.weigh = { for: l.id, against: v.id }, I(te(i, n, l.id), "Weighing " + P(l.label) + " against " + P(v.label) + ": each card counts its weight (1 if it has none).", { laneId: l.id }));
    }
    case "set_card_points": {
      const l = C(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new H(Y.notPoints, "not_on_this_board", l.laneId, l.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > An) throw new H("A card weighs from 1 to " + An + ".", "refused", l.laneId, l.id);
        const v = Vi(l) === t.points && l.points !== void 0;
        return l.points = t.points, I(te(i, n, l.laneId, l.id), P(l.label) + " now weighs " + t.points + ".", { laneId: l.laneId, cardId: l.id }, !v);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new H("A feature takes from 1 to 24 points.", "refused", l.laneId, l.id);
      return l.points = t.points, I(te(i, n, l.laneId, l.id), P(l.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: l.laneId, cardId: l.id });
    }
    case "set_card_dependencies": {
      const l = C(t.card), v = [...new Set(t.dependsOn.map((O) => C(O)))], A = { laneId: l.laneId, cardId: l.id };
      if (t.mode === "remove") {
        const O = v.filter((E) => l.dependsOn?.includes(E.id));
        if (!O.length) throw new H(P(l.label) + " does not depend on " + Pt(v.map((E) => P(E.label))) + ".", "refused", l.laneId, l.id);
        return l.dependsOn = l.dependsOn.filter((E) => !O.some((B) => B.id === E)), l.dependsOn.length || delete l.dependsOn, I(te(i, n, l.laneId, l.id), P(l.label) + " no longer depends on " + Pt(O.map((E) => P(E.label))) + ".", A);
      }
      if (!v.length) {
        if (t.mode === "add") throw new H("Name the features " + P(l.label) + " depends on.", "refused", l.laneId, l.id);
        return delete l.dependsOn, I(te(i, n, l.laneId, l.id), P(l.label) + " no longer depends on anything.", A);
      }
      if (v.includes(l)) throw new H("A feature can’t depend on itself.", "refused", l.laneId, l.id);
      return l.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? l.dependsOn ?? [] : [], ...v.map((O) => O.id)])], I(te(i, n, l.laneId, l.id), P(l.label) + " now depends on " + Pt(v.map((O) => P(O.label))) + ".", A);
    }
    case "set_outcome": {
      const l = C(t.card), v = x(t.lane), A = i.signals ?? (i.signals = []), O = t.label, E = O === void 0 ? A.filter((q) => q.cardId === l.id && q.laneId === v.id) : A.filter((q) => q.cardId === l.id && q.label.toLowerCase() === O.toLowerCase());
      if (O !== void 0 && E.length > 1) throw new H("Two outcomes on this card have that name.", "refused", v.id, l.id);
      if (!E.length && A.length >= 24) throw new H("A workshop can have up to 24 outcomes. Remove one first.", "refused", v.id, l.id);
      let B = 1;
      for (; A.some((q) => q.id === "signal-" + B); ) B++;
      const R = { label: O ?? E[0]?.label ?? (l.label + " in " + v.label).slice(0, 80).trim(), cardId: l.id, laneId: v.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return E.length ? Object.assign(E[0], R) : A.push({ id: "signal-" + B, ...R }), I(te(i, n, v.id, l.id), "When " + P(l.label) + " is in " + P(v.label) + " the workshop says " + P(t.whenPresent) + ". Otherwise it says " + P(t.whenAbsent) + ".", { laneId: v.id, cardId: l.id });
    }
    case "remove_outcome": {
      const l = C(t.card), v = (i.signals ?? []).filter((A) => A.cardId === l.id);
      if (t.outcome === void 0) {
        if (!v.length) throw new H(P(l.label) + " has no outcome to remove.", "refused", l.laneId, l.id);
        Fn(i, (A) => A.cardId === l.id);
      } else {
        const A = g(v, Ko(v, "outcomes?", "outcome"), t.outcome, "outcome", l.laneId);
        Fn(i, (O) => O.id === A.id);
      }
      return I(te(i, n, l.laneId, l.id), "Removed the outcome from " + P(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_presentation_order": {
      const l = t.lanes.map((v) => x(v));
      if (l.length !== i.lanes.length || new Set(l).size !== i.lanes.length) throw new H("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = l.map((v) => v.id), I(te(i, n), N(l));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new H("Say before or after, not both.", "invalid_edit");
      const l = x(t.lane), v = t.before ?? t.after, A = v === void 0 ? void 0 : x(v);
      if (A && A.id === l.id) throw new H("Choose two different scenes.", "refused", l.id);
      const O = Ar(i).filter((E) => E.id !== l.id);
      return O.splice(A ? O.findIndex((E) => E.id === A.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, l), i.presentationOrder = O.map((E) => E.id), I(te(i, n, l.id), N(O), { laneId: l.id });
    }
    case "add_station": {
      const l = x(t.from);
      let v;
      try {
        v = zi(i, l.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (O) {
        throw new H(O.message, "refused", l.id);
      }
      const A = v.lanes[v.lanes.length - 1];
      return I(v, "Added a path from " + P(l.label) + " to " + P(A.label) + ".", { laneId: A.id });
    }
    case "insert_station": {
      const l = x(t.before), v = t.from === void 0 ? void 0 : x(t.from), A = v ? [v] : i.lanes.filter((B) => B.station.next.includes(l.id));
      if (v && !v.station.next.includes(l.id))
        throw new H("There is no path from " + P(v.label) + " to " + P(l.label) + ". Try “Add " + t.label + " after " + v.label + "”.", "refused", v.id);
      if (!A.length) throw new H("Nothing leads to " + P(l.label) + " yet. Try “Add " + t.label + " after " + l.label + "”.", "refused", l.id);
      let O;
      try {
        O = zi(i, A[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (B) {
        throw new H(B.message, "refused", l.id);
      }
      const E = O.lanes[O.lanes.length - 1];
      for (const B of O.lanes)
        A.some((G) => G.id === B.id) && (B.station.next = [...new Set(B.station.next.map((G) => G === l.id ? E.id : G))]);
      return E.station.next = [l.id], I(te(O, n, E.id), "Added " + P(E.label) + " before " + P(l.label) + ".", { laneId: E.id });
    }
    case "connect_stations": {
      const l = x(t.from), v = x(t.to);
      if (l.id === v.id) throw new H("Connect two different steps.", "refused", l.id);
      return l.station.next.includes(v.id) ? I(i, P(l.label) + " already leads to " + P(v.label) + ".", { laneId: l.id }, !1) : (l.station.next.push(v.id), I(te(i, n, l.id), "Connected " + P(l.label) + " to " + P(v.label) + ".", { laneId: l.id }));
    }
    case "disconnect_stations": {
      const l = x(t.from), v = x(t.to);
      if (!l.station.next.includes(v.id)) throw new H("There is no path between " + P(l.label) + " and " + P(v.label) + ".", "refused", l.id);
      return l.station.next = l.station.next.filter((A) => A !== v.id), I(te(i, n, l.id), "Removed the path from " + P(l.label) + " to " + P(v.label) + ".", { laneId: l.id });
    }
    case "set_station_outcome": {
      const l = x(t.station);
      return l.station.outcome = t.outcome, I(te(i, n, l.id), "Changed what happens at " + P(l.label) + ".", { laneId: l.id });
    }
    case "set_station_position": {
      const l = x(t.station);
      return Object.assign(l.station, { column: t.column, row: t.row }), I(te(i, n, l.id), "Moved " + P(l.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: l.id });
    }
    case "set_station_image": {
      const l = x(t.station);
      return t.image === null ? (delete l.station.image, I(te(i, n, l.id), "Removed the image at " + P(l.label) + ".", { laneId: l.id })) : (l.station.image = { src: t.image.src, alt: t.image.alt }, I(te(i, n, l.id), "Updated the image at " + P(l.label) + ".", { laneId: l.id }));
    }
    case "set_station_image_alt": {
      const l = x(t.station);
      if (!l.station.image) throw new H("Add a station image before changing its description.", "refused", l.id);
      return l.station.image.alt = t.alt, I(te(i, n, l.id), "Updated the image description at " + P(l.label) + ".", { laneId: l.id });
    }
    case "connect_cards":
    case "connect_note": {
      const l = C(t.card);
      let v = l.id, A, O;
      if (t.kind === "connect_cards") {
        const q = C(t.to, l.laneId);
        if (q.id === l.id) throw new H("A line joins two different cards.", "refused", l.laneId, l.id);
        A = q.id, O = P(q.label);
      } else {
        const q = t.note.trim();
        if (i.cards.some((ee) => ee.id === q) || i.lanes.some((ee) => ee.id === q))
          throw new H("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", l.laneId, l.id);
        A = q, O = "the note " + q, t.direction === "from_note" && ([v, A] = [A, v]);
      }
      const E = Os(i, v, A, t.label ? { label: t.label } : {}), B = xn(i, E);
      if (B) throw new H(B, "refused", l.laneId, l.id);
      const G = Qn(i, E), R = v === l.id;
      return I(
        G,
        R ? "Drew a line from " + P(l.label) + " to " + O + "." : "Drew a line from " + O + " to " + P(l.label) + ".",
        { laneId: l.laneId, cardId: l.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const l = C(t.card), v = t.kind === "disconnect_cards" ? C(t.to, l.laneId).id : t.note.trim(), A = t.kind === "disconnect_cards" ? P(i.cards.find((B) => B.id === v).label) : "the note " + v, O = (B) => B.parentId === l.id && B.childId === v || B.parentId === v && B.childId === l.id, E = i.lines ?? [];
      return E.some(O) ? (i.lines = E.filter((B) => !O(B)), I(te(i, n, l.laneId, l.id), "Took away the line between " + P(l.label) + " and " + A + ".", { laneId: l.laneId, cardId: l.id })) : I(e, P(l.label) + " and " + A + " are not joined by a line.", { laneId: l.laneId, cardId: l.id }, !1);
    }
  }
  throw new H("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function L(l, v, A = !1) {
    const O = { laneId: v.id, cardId: l.id };
    if (l.laneId === v.id)
      return I(e, P(l.label) + " is already " + (d ? "at " : "in ") + P(v.label) + ".", O, !1);
    const E = xt(e, l.id, v.id);
    if (!E) {
      const B = st(e, l.id, v.id) ?? "That move is not available.", G = On(e, l.id, v.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (A && G) return I(te(G, n, v.id, l.id), "Moved " + P(l.label) + " to " + P(v.label) + " anyway. " + B, O);
      const R = new H(B, "refused", v.id, l.id);
      throw G && (R.overridable = !0), R;
    }
    return I(te(E, n, v.id, l.id), "Moved " + P(l.label) + " to " + P(v.label) + ".", O);
  }
}
function ci(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new H(r === "amount" ? Y.notAmounts : Y.notTasks, "not_on_this_board", n);
}
function Fn(e, t) {
  e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function He(e, t, n = {}) {
  const r = (x) => ({ refused: { index: 0, kind: null, laneId: null, ...x } });
  let o;
  try {
    o = ie(e);
  } catch (x) {
    return r({ reason: "The workshop cannot be read: " + (x instanceof Error ? x.message : String(x)), code: "invalid_board" });
  }
  if (!Array.isArray(t) || t.length < 1 || t.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, d = [], c = [], f = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
  for (const [x, C] of t.entries()) {
    const $ = C?.kind, I = Jo.find((E) => E.kind === $);
    if (!C || typeof C != "object" || !I)
      return r({
        index: x,
        kind: typeof $ == "string" ? $ : null,
        code: "invalid_edit",
        reason: "There is no edit called " + P(String($)) + ". The edits are " + Pt(Jo.map((E) => E.kind)) + "."
      });
    const S = La(C, I);
    if (S) return r({ index: x, kind: I.kind, code: "invalid_edit", reason: S });
    const N = eo(o);
    if (!I.boards.includes(N))
      return r({ index: x, kind: I.kind, code: "not_on_this_board", reason: I.refusals[N] ?? "This workshop does not take " + I.kind + "." });
    const L = (C.kind === "move_card" || C.kind === "set_task" || C.kind === "nest_card" || C.kind === "place_tile") && C.override !== !0, l = (E, B) => {
      if (!L || E !== "refused") return { reason: B };
      const G = He(o, [{ ...C, override: !0 }], n);
      return "refused" in G ? { reason: B } : { reason: G.report.overrides?.[0]?.sentence ?? B, overridable: !0 };
    };
    let v;
    try {
      v = Ma(o, C, N, n.selection, f);
    } catch (E) {
      if (!(E instanceof H)) throw E;
      const B = E.overridable ? { reason: E.reason, overridable: !0 } : l(E.code, E.reason);
      return r({
        index: x,
        kind: I.kind,
        ...B,
        code: E.code,
        laneId: E.laneId,
        ...E.cardId && { cardId: E.cardId },
        ...E.candidates && { candidates: E.candidates },
        ...E.limits && { limits: E.limits }
      });
    }
    const A = o.behaviour && !Aa(I.kind) && I.kind !== "set_appearance" ? _e().check(o, v.board) : null;
    if (A && "refused" in A)
      return r({ index: x, kind: I.kind, ...l("refused", A.refused.sentence), code: "refused", laneId: A.refused.laneId, cardId: A.refused.cardId });
    const O = $a(o, v.board);
    if (O) return r({ index: x, kind: I.kind, reason: O, code: "not_on_this_board", laneId: v.laneId ?? null });
    if (C.override === !0)
      for (const E of v.board.cards)
        E.override && Hl(o, E) && c.push({ index: x, cardId: E.id, laneId: E.laneId, fromLaneId: E.override.from, sentence: E.override.sentence });
    o = v.board, d.push({
      index: x,
      kind: I.kind,
      said: v.said,
      changed: v.changed ?? !0,
      ...v.laneId && { laneId: v.laneId },
      ...v.cardId && { cardId: v.cardId }
    });
  }
  const k = new Map(i.cards.map((x) => [x.id, x.laneId])), g = o.cards.flatMap((x) => {
    const C = k.get(x.id);
    return C === void 0 || C === x.laneId ? [] : [{ cardId: x.id, fromLaneId: C, toLaneId: x.laneId }];
  });
  return { workshop: o, report: { edits: d, movedCards: g, ...c.length && { overrides: c } } };
}
function Ta(e, t) {
  const n = fe(e);
  if (n === "pipeline") {
    if (e.forecast?.currency !== t.forecast?.currency) return "A pipeline keeps the currency it was made in.";
    const r = e.lanes.find((o) => {
      const i = t.lanes.find((d) => d.id === o.id);
      return o.role !== i.role || o.probability !== i.probability;
    });
    if (r) return `${r.label} keeps its chance to win and what it holds (open, won or lost). Rename it or set how many deals it holds instead.`;
  }
  if (n === "budget") {
    const r = e.budget, o = t.budget;
    if (!o || r.currency !== o.currency || r.step !== o.step) return "A budget keeps its currency and its step.";
    const i = De(n).fixed?.(e, t);
    if (i) return i;
    const d = e.lanes.find((c) => {
      const f = t.lanes.find((k) => k.id === c.id);
      return c.floor !== f.floor || c.cap !== f.cap || c.capacity !== f.capacity;
    });
    if (d) return `${d.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? Y.launchLanes : n && De(n).fixed?.(e, t) || null;
}
const Ea = {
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
  grid: "grid sheet",
  axis: "axis board"
};
function $a(e, t) {
  const n = ie(e), r = eo(n);
  let o;
  try {
    o = ie(t);
  } catch (f) {
    return to(f instanceof Error ? f.message : String(f), r);
  }
  const i = eo(o), d = (f, k) => f.lanes.length === k.lanes.length && f.lanes.every((g) => k.lanes.some((x) => x.id === g.id)), c = (f, k) => f.lanes.every((g, x) => k.lanes[x]?.id === g.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return d(n, o) ? Y.keepsCards : Y.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !c(n, o)) return Y.keepsOrder;
  if (fe(n) && i === r && r !== "grid" && !(d(n, o) && c(n, o))) return Yo[r];
  if (fe(n) && i === r) {
    const f = Ta(n, o);
    if (f) return f;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!d(n, o)) return Y.releaseLanes;
    if (!c(n, o)) return Y.releaseOrder;
    if (o.cards.some((f) => !n.cards.some((k) => k.id === f.id))) return Y.releaseCards;
  }
  return r !== i ? "This board is a " + Ea[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? _e().replacement(n, o) : null;
}
const Pa = ["single", "multi", "truefalse", "order", "match", "sort"], Na = ["place", "estimate", "rank", "tree", "slot"], $d = ["connect", "quadrant", "spot", "band", "route"], Pd = (e) => Pa.includes(e), Nd = (e) => Na.includes(e), Rd = ["placements", "values", "ranges", "order", "parents", "edges", "points", "flags", "route"], wt = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), Ra = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, ce = (e) => {
  throw new Error(e);
}, Qo = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : ce(t), Gt = (e, t) => typeof e == "string" && Ra.test(e) ? e : ce(t);
function ui(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? ce(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? ce("Use plain text without control characters.") : e.trim();
}
const Zo = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && ce(n + " does not take " + r + ".");
};
function _a(e, t, n) {
  const r = Qo(e, "A knowledge check’s questions are an object.");
  Zo(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && ce("A knowledge check is for practice or graded.");
  const o = Gt(r.tray, "Name the column answer chips start in.");
  t.includes(o) || ce("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > wt.questions) && ce("A knowledge check has 1 to " + wt.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), c = r.questions.map((f, k) => {
    const g = Qo(f, "A question is an object.");
    Zo(g, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const x = Gt(g.qid, "Question IDs are short alphanumeric slugs.");
    d.has(x) && ce("Each question has its own ID."), d.add(x);
    const C = ui(g.prompt, wt.prompt, "Question " + (k + 1));
    (!Array.isArray(g.lanes) || g.lanes.length < 1 || g.lanes.length > wt.columns) && ce("Question " + (k + 1) + " has 2 to " + wt.columns + " columns to answer in.");
    const $ = g.lanes.map((S) => Gt(S, "Name a question’s columns by their IDs."));
    new Set($).size !== $.length && ce("Question " + (k + 1) + " names each column once."), $.some((S) => !t.includes(S)) && ce("Question " + (k + 1) + " names a column that is not on the board."), $.includes(o) && ce("Answer chips start in " + o + ", so it is not a choice.");
    const I = { qid: x, prompt: C, lanes: $, cards: [] };
    return g.labels !== void 0 && ((!Array.isArray(g.labels) || g.labels.length !== $.length) && ce("Question " + (k + 1) + " says what each of its columns says, one each."), I.labels = g.labels.map((S) => ui(S, wt.label, "A choice"))), (!Array.isArray(g.cards) || g.cards.length < 1 || g.cards.length > wt.sortCards) && ce("Question " + (k + 1) + " has 1 to " + wt.sortCards + " answer chips."), I.cards = g.cards.map((S) => {
      const N = Gt(S, "Name a question’s answer chips by their IDs.");
      return n.includes(N) || ce("Question " + (k + 1) + " names an answer chip that is not on the board."), i.has(N) && ce("Each answer chip answers one question."), i.add(N), N;
    }), I;
  });
  return { mode: r.mode, tray: o, questions: c };
}
const _d = (e, t) => oe().readAnswerQuestions(e, t), Wd = (e, t, n) => oe().readQuizKeyEntry(e, t, n);
function Wa(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
const zd = (e, t) => oe().readQuizKey(e, t);
function za(e, t) {
  const n = e.quiz ?? ce("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && ce("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = Qo(o, "A placement is an object.");
    Zo(i, ["cardId", "laneId", "index"], "A placement");
    const d = Gt(i.cardId, "A placement names a chip by its ID."), c = Gt(i.laneId, "A placement names a column by its ID."), f = n.questions.find((g) => g.cards.includes(d)) ?? ce("That chip is not an answer on this board.");
    r.has(d) && ce("Place each chip once."), r.add(d), c !== n.tray && !f.lanes.includes(c) && ce("That chip answers question " + (n.questions.indexOf(f) + 1) + ": put it in one of its columns.");
    const k = i.index === void 0 ? 0 : i.index;
    return (typeof k != "number" || !Number.isInteger(k) || k < 0 || k > 24) && ce("A placement’s place is a whole number from 0 to 24."), { cardId: d, laneId: c, index: k };
  });
}
function jd(e, t) {
  const n = za(e, t), r = new Map(n.map((f) => [f.cardId, f])), o = e.cards.map((f) => r.has(f.id) ? { ...f, laneId: r.get(f.id).laneId } : { ...f }), i = (f, k) => r.has(f.id) ? r.get(f.id).index : 25 + k, d = o.map((f, k) => ({ card: f, i: k, r: i(f, k) })), c = e.lanes.flatMap((f) => d.filter((k) => k.card.laneId === f.id).sort((k, g) => k.r - g.r || k.i - g.i).map((k) => k.card));
  return { ...e, cards: c };
}
function qd(e, t) {
  const n = e.quiz ?? ce("This board is not a knowledge check."), r = n.questions.find((k) => k.qid === t) ?? ce("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((k) => o.has(k.id)).map((k) => {
    const g = r.lanes.indexOf(k.id);
    return g >= 0 && r.labels ? { ...k, label: r.labels[g] } : { ...k };
  }), d = new Set(r.cards), c = Wa(e), f = e.behaviour && c ? { ...e.behaviour, rules: e.behaviour.rules.map((k) => k.id === c.id ? { ...k, questions: c.questions.filter((g) => g.qid === t) } : k) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((k) => d.has(k.id)).map((k) => ({ ...k })),
    quiz: { ...n, questions: [{ ...r }] },
    ...f && { behaviour: f }
  };
}
const Dd = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function Bd(e, t, n) {
  return oe().gradeResponse(e, { t: "placements", placements: t }, n);
}
function Fd(e) {
  return e.score + " of " + e.max;
}
const fi = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function Hd(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? fi.right : fi.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
const Gd = (e) => oe().answerRuleSentence(e), Ud = (e, t, n) => oe().answerRuleCheck(e, t, n);
function ja(e) {
  const t = new Set(e.behaviour?.rules.filter((n) => n.kind === "locked" && n.on).flatMap((n) => n.cards) ?? []);
  return (e.cards ?? []).map((n) => n.id).filter((n) => !t.has(n));
}
function Kd(e, t, n) {
  return oe().readResponseKeyEntry(e, t, n);
}
function Yd(e, t) {
  return oe().readResponse(e, t);
}
function Jd(e, t, n) {
  return oe().gradeResponse(e, t, n);
}
const qa = ["after-answer", "always", "host"], Qd = ["counts", "distribution", "rank", "heat", "edges"];
function Zd(e) {
  if (!qa.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function Yi(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e;
  if (n.as === "distribution") return oe().readDistribution(n);
  if (n.as !== void 0 && n.as !== "counts") throw new Error("A tally is counts or a distribution.");
  if (n.as === "counts") {
    const { as: d, ...c } = n;
    return Yi(c, t);
  }
  const r = Object.keys(n).find((d) => d !== "counts" && d !== "viewer");
  if (r) throw new Error("A tally does not take " + r + ".");
  if (n.viewer !== void 0 && n.viewer !== "host") throw new Error("A tally’s viewer is the host or left out.");
  const o = n.viewer === "host" ? { viewer: "host" } : {};
  if (n.counts === void 0) return o;
  if (!n.counts || typeof n.counts != "object" || Array.isArray(n.counts)) throw new Error("A tally counts by column.");
  const i = {};
  for (const [d, c] of Object.entries(n.counts)) {
    if (!t.includes(d)) throw new Error("A tally counts a column that is not on the board.");
    if (typeof c != "number" || !Number.isInteger(c) || c < 0 || c > 1e9) throw new Error("A tally counts whole numbers.");
    i[d] = c;
  }
  return { ...o, counts: i };
}
const Xd = (e) => oe().tallyRuleSentence(e);
function Da(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function Ji(e) {
  const t = e.quiz;
  if (!t) return !0;
  const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
  return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function Ba(e) {
  const t = e.quiz?.tray, n = {};
  for (const r of e.lanes) {
    if (r.id === t) continue;
    const o = e.tally && e.tally.as !== "distribution" ? e.tally : void 0;
    n[r.id] = o?.counts ? o.counts[r.id] ?? 0 : e.cards.filter((i) => i.laneId === r.id).length;
  }
  return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function Fa(e, t, n) {
  const r = new Set(e.behaviour?.rules.filter((x) => x.kind === "write" && x.on).map((x) => x.card) ?? []), o = e.cards.filter((x) => x.laneId === t);
  if (r.size && o.length && o.every((x) => r.has(x.id))) return n ? "Your answer" : "";
  const i = Da(e);
  if (!i || t === e.quiz?.tray) return null;
  const d = e.tally?.viewer === "host";
  if (i.show === "host" && !d) return null;
  if (i.show === "after-answer" && !d && !Ji(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: c, total: f } = Ba(e), k = c[t] ?? 0, g = f ? Math.round(100 * k / f) : 0;
  return n ? g + " percent, " + k + " of " + f : g + "% · " + k;
}
const Ha = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), Xo = (e) => {
  const [t, n, r] = e.map(Ha);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, Ga = (e, t) => {
  const [n, r] = [Xo(e), Xo(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function Qi(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; Xo(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(Ga(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const hi = Object.freeze({
  backgroundColor: Po.sticky.style.backgroundColor,
  textColor: Po.sticky.style.foregroundColor,
  borderColor: Qi(Po.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), Vd = "#fffdf6", Ua = 48, Nt = 44, kt = 4, bt = 40, kr = 22, Zi = 84, pi = (e) => Math.min(Nt, Math.max(kr, Math.ceil(e * 1.45) + 14)), br = 98, Ka = 88, Ya = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function Xi(e, t, n, r = 228, o = kr, i = !0) {
  if (!i) {
    const g = Math.min(r, n), x = t + br - kt - o, C = { x: e + 8, y: t + 6, width: r, height: Math.max(bt, x - kt - (t + 6)) }, $ = { x: e + 8 + Math.round((r - g) / 2), y: x, width: g, height: o };
    return { label: C, counter: $, strip: { x: e + 8, y: C.y + bt + kt, width: r, height: Nt } };
  }
  const d = { x: e + 8, y: t + 6, width: r - Ua, height: bt }, c = d.y + d.height + kt, f = Math.min(Zi, n), k = { x: e + 8 + r - Nt - kt - f, y: c + (Nt - o) / 2, width: f, height: o };
  return { label: d, counter: k, strip: { x: e + 8, y: c, width: r, height: Nt } };
}
function Ja(e, t, n, r = 228, o = kr, i = bt) {
  const d = Math.min(Zi, n), c = Math.max(bt, Math.min(i, br - 6 - kt)), f = { x: e + 8, y: t + 6, width: r - d - kt, height: c }, k = { x: e + 8 + r - d, y: t + 6 + Math.max(0, Math.round((bt - o) / 2)), width: d, height: o };
  return { label: f, counter: k, strip: { x: e + 8, y: f.y + bt + kt, width: r, height: Nt } };
}
function Qa(e, t, n) {
  const r = Math.max(1, Math.floor(n / (t * 0.55)));
  return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function mi(e, t, n, r) {
  for (let k = t; k > 11; k--) {
    const g = Math.max(1, Math.floor(n / (k * 0.55)));
    if (e.split(`
`).reduce((C, $) => C + Math.max(1, Math.ceil($.length / g)), 0) * k * 1.3 <= r) return { text: e, fontSize: k };
  }
  const o = Math.min(t, 11), d = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= d) return { text: e, fontSize: o };
  const c = e.slice(0, Math.max(1, d - 1)), f = c.lastIndexOf(" ");
  return { text: (f > d / 2 ? c.slice(0, f) : c).trimEnd() + "…", fontSize: o };
}
function ec(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function Za(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), d = e.find((f) => f.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((f) => f.name === "caption-" + i) : void 0), c = d?.name.startsWith("lane-") ? e.find((f) => f.name === "caption-" + i && f.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...d && { label: r(d) }, ...c && { caption: r(c) } };
  }) };
}
const An = 5, Vi = (e) => e.points ?? 1;
function Vo(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? Vi(r) : 0), 0);
}
function Xa(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (f) => ({ laneId: f, label: e.lanes.find((k) => k.id === f)?.label ?? f, weight: Vo(e, f) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, d = i > 0 ? "for" : i < 0 ? "against" : "even", c = !r.weight && !o.weight ? "Nothing weighed yet" : d === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (d === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: d, score: i, words: c };
}
function Va(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= An ? { label: n[1].trim(), weight: r } : { label: t };
}
const tc = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function nc(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (t.kind !== "moon-gallery" || t.version !== 1 || !Array.isArray(t.panels) || t.panels.length !== 3 || !Array.isArray(t.hung)) return null;
  const n = [];
  for (const i of t.panels) {
    if (!i || typeof i.id != "string" || !/^[a-z][\w-]{0,31}$/.test(i.id) || typeof i.label != "string" || !i.label.trim() || i.label.trim().length > 48 || !["dunes", "moon", "coast"].includes(i.artwork) || !(i.after === null || typeof i.after == "string")) return null;
    n.push({ id: i.id, label: i.label.trim(), artwork: i.artwork, after: i.after });
  }
  const r = new Map(n.map((i) => [i.id, i])), o = [...new Set(t.hung)];
  if (r.size !== n.length || o.length !== t.hung.length || o.some((i) => !r.has(i))) return null;
  for (const i of n) {
    const d = /* @__PURE__ */ new Set([i.id]);
    let c = i.after;
    for (; c !== null; ) {
      if (d.has(c) || !r.has(c) || o.includes(i.id) && !o.includes(c)) return null;
      d.add(c), c = r.get(c).after;
    }
  }
  return { kind: "moon-gallery", version: 1, panels: n, hung: o };
}
function el(e, t) {
  const n = e.panels.find((r) => r.id === t);
  return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function oc(e, t) {
  return el(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const es = ["firstPrint", "secondPrint", "thirdPrint"], ts = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function rc(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const t = e;
  if (t.kind !== void 0 && t.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (t.version !== 1) throw new Error("Unknown darkroom version.");
  if (t.route !== null && t.route !== "start" && t.route !== "opener") throw new Error("Unknown return path.");
  const n = { ...ts, route: t.route };
  for (const r of es) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function ic(e = new URLSearchParams()) {
  const t = { ...ts };
  for (const r of es) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (t[r] = o);
  }
  const n = e.get("route");
  return (n === "start" || n === "opener") && (t.route = n), t;
}
function sc(e) {
  const t = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + t;
}
const ac = ["answer", "arrive", "all-placed", "host"], tl = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), lc = (e) => oe().readRevealBody(e), dc = (e, t) => oe().readWriteBody(e, t), cc = (e) => oe().revealRuleSentence(e), uc = (e, t) => oe().writeRuleSentence(e, t);
function wi(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function Hn(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function gi(e, t) {
  const n = String(t ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim(), r = e.private ? e.maxChars : Math.min(e.maxChars, tl.cardLabel);
  return Array.from(n).slice(0, r).join("").trimEnd();
}
function nl(e) {
  const t = { ...e };
  return e.xPos !== void 0 && t.x === void 0 && (t.x = e.xPos, delete t.xPos), e.yPos !== void 0 && t.y === void 0 && (t.y = e.yPos, delete t.yPos), e.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = e.foregroundColor, delete t.foregroundColor), e.shapeHint !== void 0 && t.shape === void 0 && (t.shape = il(e.shapeHint), delete t.shapeHint), e.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = e.svgString, delete t.svgString), e.blnStraight !== void 0 && (t.isStraightLine = e.blnStraight, delete t.blnStraight), rl(t), t;
}
function ol(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.width !== void 0 || t.height !== void 0;
}
function rl(e) {
  return e && ol(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function Wo(e) {
  const t = { ...e };
  return t.xPos = e.x, t.yPos = e.y, t.foregroundColor = e.fontColor, e.shape && (t.shapeHint = e.shape), e.svgContent && (t.svgString = e.svgContent), t;
}
function gn(e) {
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
function il(e) {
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
function yn() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
const Ut = {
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
}, sl = "var(--slatebox-board-font, system-ui, sans-serif)", er = "http://www.w3.org/2000/svg", yi = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function it(e, t, n) {
  const r = document.createElementNS(er, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", yi(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", yi(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
function zo(e, t, n) {
  n && (t.setAttribute("data-board-anim", n.kind), xa() && oe().animateOnce(e, t, n));
}
function Kt(e, t, n, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, d = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const c = [];
  for (const f of t)
    if (f.t === "line") {
      const k = it("line", {
        x1: f.x1,
        y1: f.y1,
        x2: f.x2,
        y2: f.y2,
        "stroke-width": f.width ?? 1,
        ...f.dash ? { "stroke-dasharray": f.dash } : {},
        ...f.role ? { "data-board-layer": f.role } : {}
      }, { stroke: f.color });
      e.appendChild(k), zo(e, k, f.anim);
    } else if (f.t === "rect") {
      const k = it("rect", {
        x: f.x,
        y: f.y,
        width: Math.max(0, f.w),
        height: Math.max(0, f.h),
        rx: f.rx ?? 0,
        ...f.opacity !== void 0 ? { opacity: f.opacity } : {},
        ...f.role ? { "data-board-layer": f.role } : {}
      }, { fill: f.color });
      e.appendChild(k), zo(e, k, f.anim);
    } else if (f.t === "text") {
      const k = it("text", {
        x: f.x,
        y: f.y,
        "font-size": f.size ?? 13,
        "text-anchor": f.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...f.bold ? { "font-weight": 600 } : {},
        ...f.role ? { "data-board-layer": f.role } : {},
        ...f.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: f.color, ...f.halo ? { stroke: f.halo } : {} });
      k.style.setProperty("font-family", f.font ?? sl), f.lines && f.lines.length > 1 ? f.lines.forEach((g, x) => {
        const C = it("tspan", { x: f.x, dy: x ? f.lineHeight ?? Math.round((f.size ?? 13) * 1.25) : 0 });
        C.textContent = x < f.lines.length - 1 ? g + " " : g, k.appendChild(C);
      }) : k.textContent = f.text, e.appendChild(k);
    } else {
      if (f.unlink && n) {
        const { cardId: g, waitsOn: x, label: C } = f.unlink, $ = x + ">" + g, I = r?.armed === $, S = it("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": $,
          "aria-label": I ? C + ". " + (f.unlink.armed ?? "Tap again to remove it") + "." : C,
          role: "button",
          tabindex: 0,
          ...I ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: I ? Ut.refuse : "transparent" });
        let N = !1;
        S.addEventListener("pointerdown", (L) => {
          L.stopPropagation(), N = L.pointerType === "touch" || L.pointerType === "pen";
        }), S.addEventListener("click", (L) => {
          if (L.stopPropagation(), N && r && r.armed !== $) {
            r.arm($);
            return;
          }
          r?.arm(null), n(g, x);
        }), S.addEventListener("keydown", (L) => {
          L.key !== "Enter" && L.key !== " " || (L.preventDefault(), L.stopPropagation(), n(g, x));
        }), S.addEventListener("focus", () => {
          S.style.setProperty("stroke", Ut.accept), S.setAttribute("opacity", "0.35");
        }), S.addEventListener("blur", () => {
          I || (S.style.setProperty("stroke", "transparent"), S.removeAttribute("opacity"));
        }), e.appendChild(S), c.push(S);
      } else if (f.pick && o) {
        const { key: g, label: x } = f.pick, C = it("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": g,
          "data-board-pick": "",
          "aria-label": x,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        C.addEventListener("pointerdown", ($) => $.stopPropagation()), C.addEventListener("click", ($) => {
          $.stopPropagation(), o(g);
        }), C.addEventListener("keydown", ($) => {
          $.key !== "Enter" && $.key !== " " || ($.preventDefault(), $.stopPropagation(), o(g));
        }), C.addEventListener("focus", () => {
          C.style.setProperty("stroke", Ut.accept), C.setAttribute("opacity", "0.35");
        }), C.addEventListener("blur", () => {
          C.style.setProperty("stroke", "transparent"), C.removeAttribute("opacity");
        }), e.appendChild(C), c.push(C);
      }
      const k = it(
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
      );
      if (e.appendChild(k), zo(e, k, f.anim), f.arrow) {
        const { x: g, y: x, angle: C } = f.arrow;
        e.appendChild(it("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${g} ${x}) rotate(${C})`, "pointer-events": "none" }, { fill: f.color }));
      }
      if (f.unlink && r?.armed === f.unlink.waitsOn + ">" + f.unlink.cardId && f.arrow) {
        const g = f.arrow.note ?? { x: f.arrow.x - 6, y: f.arrow.y - 14 }, x = it("text", {
          x: g.x,
          y: g.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: Ut.refuse });
        x.textContent = f.unlink.armed ?? "Tap again to remove this link", e.appendChild(x);
      }
    }
  d && c.find((f) => f.getAttribute("data-board-link") === d)?.focus({ preventScroll: !0 });
}
function ki(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function al(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(er, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(er, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let d = !1;
  const c = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !d && i.parentNode === r && ki(i) && r.appendChild(i);
  }) : null;
  c?.observe(r, { childList: !0 });
  let f = null, k;
  const g = {
    armed: null,
    arm(C) {
      clearTimeout(k), g.armed = C, C && (k = setTimeout(() => g.arm(null), 5e3), f?.[2].announce?.(f[2].boardFocused && f[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), f && x.draw(...f);
    }
  }, x = {
    draw(C, $, I) {
      if (d || !r) return;
      f = [C, $, I];
      const { origin: S } = I, N = t($ ?? C, I, C), L = (A) => A.t === "text" && (A.role === "clamp" || A.role === "refusal") || A.t === "rect" && !!A.role?.startsWith("grip-");
      for (const A of [o, i])
        A.setAttribute("transform", `translate(${S.x} ${S.y})`), A.toggleAttribute("data-workshop-focused", !!I.boardFocused);
      Kt(o, N.filter((A) => !L(A)), I.onUnlink, g, I.onPick), Kt(i, N.filter(L));
      const l = I.above && I.above.parentNode === r ? I.above : null, v = l ? l.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== l) && r.insertBefore(o, v === o ? o.nextSibling : v), i.firstChild && (i.parentNode !== r || ki(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      d = !0, c?.disconnect(), clearTimeout(k), o.remove(), i.remove();
    }
  };
  return x;
}
const pe = {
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
}, Gn = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, ll = (e) => e.replace(/\.$/, ""), dl = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function vr(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return cl(e);
  const t = [], n = Xa(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const d = i.severity === "warn" || void 0, c = (f) => t.push(d ? { ...f, warn: d } : f);
    if (i.kind === "bin" && i.lane) c({ icon: "bin", text: Gn(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) c({ icon: "gate", text: Gn(e, i.into) + " needs " + (i.needs ?? []).map((f) => dl[f] ?? f).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) c({ icon: "step", text: "One column at a time", seams: r.slice(1).map((f, k) => [r[k], f]) });
      else {
        const f = i.from, k = i.to.filter((g) => Math.abs(r.indexOf(g) - r.indexOf(f)) === 1).map((g) => [f, g]);
        c({ icon: "oneway", text: Gn(e, f) + " → " + i.to.map((g) => Gn(e, g)).join(" or ") + " only", seams: k });
      }
  }
  return t;
}
function cl(e) {
  if (!ga()) return [];
  let t;
  try {
    t = _e().lines(e);
  } catch {
    return [];
  }
  const n = [];
  for (const r of t) {
    const o = ll(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, d = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    n.push({ icon: d, text: ul(o), ...i && { warn: i } });
  }
  return n;
}
function ul(e) {
  const t = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(t) ? "Weekends skipped" : /^A slip pushes the/i.test(t) ? "A slip pushes what waits" : / is a hard line/i.test(t) ? "Hard line" : /^Every task ends by (.*)$/i.test(t) ? t.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(t) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(t) ? "One stage at a time" : /^A won deal needs an amount$/i.test(t) ? "Won needs an amount" : t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, "") + "…" : t;
}
const vt = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function ns(e, t, n, r, o = 12) {
  const i = o / 12, d = (f) => f.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (k, g, x) => `A${+g * i} ${+x * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (k, g, x) => `${+(t + +g * i).toFixed(1)},${+(n + +x * i).toFixed(1)}`), c = (f, k = 1.6) => ({ t: "path", d: d(f), color: r, width: k * i });
  switch (e) {
    case "bin":
      return [c("M2,3 L10,3 M4.5,3 L4.5,1.5 L7.5,1.5 L7.5,3 M3,3 L3.8,11 L8.2,11 L9,3")];
    case "gate":
      return [c("M2,11 L2,3 L10,3 L10,11 M6,3 L6,11 M2,7 L10,7")];
    case "step":
      return [c("M4,2 L8,6 L4,10", 1.8)];
    case "oneway":
      return [c("M1,6 L10,6 M7,3 L10,6 L7,9", 1.8)];
    case "clock":
      return [c("M6,1 A5,5 0 1 1 6,11 A5,5 0 1 1 6,1 M6,3.5 L6,6 L8,7.5")];
    case "flag":
      return [c("M3,11 L3,1.5 L10,3.5 L3,6")];
    case "push":
      return [c("M1,6 L7,6 M4.5,3.5 L7,6 L4.5,8.5 M9.5,2 L9.5,10", 1.7)];
    case "lock":
      return [c("M3,6 L9,6 L9,11 L3,11 Z M4.5,6 L4.5,4 Q6,1.5 7.5,4 L7.5,6")];
    default:
      return [c("M6,1 A5,5 0 1 1 6,11 A5,5 0 1 1 6,1 M6,4 L6,6.5 M6,8.5 L6,8.6", 1.7)];
  }
}
const xr = (e, t, n, r, o) => `M${e + o},${t} H${e + n - o} A${o},${o} 0 0 1 ${e + n},${t + o} V${t + r - o} A${o},${o} 0 0 1 ${e + n - o},${t + r} H${e + o} A${o},${o} 0 0 1 ${e},${t + r - o} V${t + o} A${o},${o} 0 0 1 ${e + o},${t} Z`;
function no(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + vt(e.text, 13 * t, n) + 10 * t);
}
function kn(e, t, n, r, o = {}) {
  const i = 24 * r, d = 10 * r, c = n.icon ? 17 * r : 0, f = o.width ?? no(n, r, o.bold), k = o.ink ?? pe.chipInk, g = [{
    t: "path",
    d: xr(e, t, f, i, i / 2),
    color: n.warn ? pe.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? pe.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && g.push(...ns(n.icon, e + d, t + 6 * r, k, 12 * r));
  const x = o.width !== void 0 && !n.icon;
  return g.push({
    t: "text",
    x: x ? e + f / 2 : e + d + c,
    y: t + 16.5 * r,
    text: n.text,
    color: k,
    size: 13 * r,
    role: o.role ?? "legend",
    ...x && { anchor: "middle" },
    ...o.bold && { bold: !0 }
  }), g;
}
const fl = (e, t) => Math.round(24 * t + vt(e.toUpperCase(), 13 * t, !0) * 1.22);
function bi(e, t, n, r, o = os) {
  return [
    { t: "path", d: xr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...ns(e, t - 6, n - 6, o.badgeInk)
  ];
}
const os = {
  title: pe.title,
  chip: pe.chip,
  chipInk: pe.chipInk,
  kicker: pe.focus,
  kickerInk: pe.focusInk,
  badge: pe.badge,
  badgeInk: pe.badgeInk,
  badgeLine: pe.badgeLine
};
function tr(e) {
  const t = e.appearance?.palette;
  if (!t) return os;
  const n = Bi(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const hl = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function pl(e, t, n, r, o = !0) {
  const i = e.split(/\s+/).filter(Boolean), d = [];
  let c = "";
  for (const g of i) {
    const x = c ? c + " " + g : g;
    c && vt(x, t, o) > n ? (d.push(c), c = g) : c = x;
  }
  if (c && d.push(c), d.length <= r) return d;
  const f = d.slice(0, r);
  let k = f[r - 1];
  for (; k.length > 1 && vt(k + "…", t, o) > n; ) k = k.replace(/\s*\S+$/, "") || k.slice(0, -1);
  return f[r - 1] = k.replace(/[\s,.;:–-]+$/, "") + "…", f;
}
const ml = "Preview · not added yet", Sn = 6, wl = 2.5, nr = (e) => Math.round(Math.min(Sn, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, Yn = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function rs(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(Sn, Math.max(1, n.scale ?? 1)), d = i > wl ? [] : vr(e), c = 18 * i, f = 30 * i, k = (U, X) => {
    const Ee = (n.narrow && X <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (vt(U, 18 * X, !0) <= Ee) return U;
    const ke = Math.max(3, Math.floor(Ee / (18 * X * 0.58)) - 1);
    return U.slice(0, ke).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, g = e.callout, x = !g || !!g.text, C = Math.min(i, 1.6), $ = 26 * C, I = Math.round($ * 1.24), S = 1.15 * C, N = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, L = g ? pl(g.text ?? e.title, $, N, 4) : [], l = k(e.title, i), v = Math.max(t.width, n.narrow ? 0 : Math.min(640, t.width + 120)), A = [], O = [x ? 2 + vt(k(e.title, 1), 18, !0) + 14 : 2];
  n.narrow && d.length && (O[0] = 1 / 0, O.push(2));
  for (const U of d) {
    const X = no(U, 1);
    let Ee = O.findIndex((ke) => ke + X <= v);
    Ee < 0 && (O.push(2), Ee = O.length - 1), A.push({ x: O[Ee], row: Ee, item: U, width: X }), O[Ee] += X + 6;
  }
  const E = A.map((U) => ({ x: r + Math.round(U.x * i), row: U.row, item: U.item, width: no(U.item, i) })), B = !x && !E.length ? 0 : Math.max(1, ...E.map((U) => U.row + 1)), G = o - 14 * i - B * f, R = 24 * S, q = g ? G - (B ? 6 * i : 0) - L.length * I - 10 * C - R : G, ee = g ? fl(g.kicker, S) : 0, Z = g ? r + 2 + Math.max(ee, ...L.map((U) => vt(U, $, !0))) : r, W = !!(n.focused || n.draft), F = n.narrow ? 8 : 16, Ae = W ? { x: r - F, y: q - 18 * i, width: t.width + 2 * F, height: o + t.height + F - (q - 18 * i) } : null, Le = Math.max(i, n.tagScale ?? i), Ue = Ae ? Ae.y - 12 * Le : q, Se = Math.max(x ? r + 2 + vt(l, c, !0) : r, Z);
  return {
    k: i,
    tagK: Le,
    legend: d,
    placed: E,
    rows: B,
    title: l,
    titleShown: x,
    titleY: G,
    titleSize: c,
    titleRight: Se,
    rowH: f,
    frame: Ae,
    top: Ue,
    callout: g ? { kicker: g.kicker, y: q, kickerK: S, kickerH: R, kickerWidth: ee, prompt: L, promptSize: $, promptLead: I, promptScale: C } : null
  };
}
function or(e, t, n = {}) {
  const r = rs(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((g) => g.x + g.width)), d = o ? o.x : 0, c = r.top, f = Math.max(o ? o.x + o.width : t.width, i), k = o ? o.y + o.height : t.height;
  return { x: d, y: c, width: f - d, height: k - c };
}
function vi(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: d, titleShown: c, titleY: f, titleSize: k, rowH: g, frame: x, callout: C } = rs(e, t, n), $ = t.x ?? 0, I = tr(e), S = [];
  if (x) {
    const N = xr(x.x, x.y, x.width, x.height, 18);
    n.focused && S.push({ t: "path", d: N, color: pe.focus, width: 12, strokeOpacity: 0.1, fill: pe.focusTint, role: "focus-glow" }), S.push({
      t: "path",
      d: N,
      color: n.focused ? pe.focus : pe.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (C) {
    S.push(...kn($ + 2, C.y, { text: C.kicker.toUpperCase() }, C.kickerK, { fill: I.kicker, ink: I.kickerInk, bold: !0, role: "board-callout-kicker", width: C.kickerWidth }));
    const N = C.y + C.kickerH + 10 * C.promptScale + C.promptSize * 0.92;
    S.push({
      t: "text",
      x: $ + 2,
      y: N,
      text: C.prompt.join(" "),
      lines: C.prompt,
      lineHeight: C.promptLead,
      color: I.title,
      size: C.promptSize,
      bold: !0,
      role: "board-callout",
      font: hl
    });
  }
  c && S.push({ t: "text", x: $ + 2, y: f + 19 * r, text: d, color: I.title, size: k, bold: !0, role: "board-title" });
  for (const N of i) S.push(...kn(N.x, f + N.row * g + 2 * r, N.item, r, { fill: I.chip, ink: I.chipInk }));
  if (x) {
    const N = x.y - 12 * o;
    if (n.focused) {
      const L = { text: "Editing" };
      S.push(...kn(x.x + 18, N, L, o, { fill: pe.focus, ink: pe.focusInk, bold: !0, role: "focus-tag" })), S.push(...kn(
        x.x + 18 + no(L, o, !0) + 6 * o,
        N,
        { text: "Done" },
        o,
        { fill: pe.halo, ink: pe.focus, line: pe.focus, bold: !0, role: "focus-done" }
      ));
    } else
      S.push(...kn(x.x + 18, N, { text: ml }, o, { fill: pe.previewFill, ink: pe.previewInk, bold: !0, role: "draft-tag" }));
  }
  return S;
}
function xi(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((d) => d.laneId === i);
  for (const i of vr(e)) {
    const d = i.lane ? o(i.lane) : void 0;
    if (d) {
      const { label: c, strip: f } = Xi(d.x, d.y, 0);
      r.push(...bi(i.icon, c.x + Nt / 2, f.y + f.height / 2, "badge-" + i.lane, tr(e)));
    }
    for (const [c, f] of i.seams ?? []) {
      const k = o(c), g = o(f);
      !k || !g || k.row !== g.row || r.push(...bi(i.icon, (k.x + k.width + g.x) / 2, k.y + br + Ka / 2, "seam-" + c + ">" + f, tr(e)));
    }
  }
  return r;
}
function gl(e) {
  const t = vr(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const fc = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, Ii = "http://www.w3.org/2000/svg";
function Ai(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function yl(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(Ii, "g") : null, r = typeof document < "u" ? document.createElementNS(Ii, "g") : null;
  for (const g of [n, r])
    g?.setAttribute("data-board-chrome", ""), g?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const d = (g) => ({ layout: g.layout, focused: g.focused, draft: g.draft, scale: g.scale, tagScale: g.tagScale, narrow: g.narrow, places: g.places, room: g.room }), c = (g, x) => {
    const C = or(g.board, g.size, x);
    return { x: g.origin.x + C.x, y: g.origin.y + C.y, width: C.width, height: C.height };
  }, f = (g) => ({ ...d(g), focused: !1, draft: !1, scale: 1, tagScale: 1 }), k = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(g) {
      if (!i) return null;
      const x = Math.min(i.maxScale ?? Sn, nr(g));
      return c(i, { ...d(i), scale: x, tagScale: i.maxScale === 1 ? 1 : Yn(g, !!(i.narrow && !i.draft), x) });
    },
    plainBox() {
      return i ? c(i, f(i)) : null;
    },
    paintPlain(g, x) {
      if (!i) return;
      const C = f(i);
      g.removeAttribute("data-workshop-focused"), Kt(g, vi(i.board, { width: i.size.width, height: i.size.height }, C)), x && (x.removeAttribute("data-workshop-focused"), Kt(x, xi(i.board, C)));
    }
  };
  return Ai(e).add(k), {
    draw(g) {
      if (o || !t || !n || !r) return;
      i = g;
      const x = d(g);
      for (const I of [n, r])
        I.setAttribute("transform", `translate(${g.origin.x} ${g.origin.y})`), I.toggleAttribute("data-workshop-focused", !!g.focused), I.toggleAttribute("data-workshop-draft", !!g.draft), I.setAttribute("data-board-scope", g.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", gl(g.board)), Kt(n, vi(g.board, { width: g.size.width, height: g.size.height }, x)), Kt(r, xi(g.board, x));
      const C = n.querySelector('[data-board-layer="focus-done-box"]');
      if (C && g.onDone) {
        const I = g.onDone;
        C.setAttribute("role", "button"), C.setAttribute("tabindex", "0"), C.setAttribute("aria-label", "Done changing " + g.board.title), C.setAttribute("pointer-events", "all"), C.setAttribute("cursor", "pointer"), C.addEventListener("pointerdown", (S) => S.stopPropagation()), C.addEventListener("click", (S) => {
          S.stopPropagation(), I();
        }), C.addEventListener("keydown", (S) => {
          const N = S.key;
          N !== "Enter" && N !== " " || (S.preventDefault(), S.stopPropagation(), I());
        });
      }
      const $ = g.under && g.under.parentNode === t ? g.under : null;
      $ ? n.nextSibling !== $ && t.insertBefore(n, $) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
    },
    pulse() {
      if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
      const g = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], x = g.length ? g : [...n.querySelectorAll('[data-board-layer="board-title"]')];
      let C = !1;
      for (const $ of x)
        typeof $.animate == "function" && ($.style.setProperty("transform-box", "fill-box"), $.style.setProperty("transform-origin", "left center"), $.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), C = !0);
      return C;
    },
    destroy() {
      o = !0, Ai(e).delete(k), n?.remove(), r?.remove();
    }
  };
}
const rr = "handle-_link-", ir = "handle-_route-", Cn = 40, is = 44;
function jo(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(Cn, Math.ceil(is / t)));
}
function ss(e) {
  if (e.startsWith(rr)) return { kind: "link", from: e.slice(rr.length) };
  if (e.startsWith(ir)) {
    const [t, n] = e.slice(ir.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const as = (e) => !!e.lanes[0]?.station, It = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function Ir(e) {
  const { places: t } = Ze(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function Si(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, d = t.y - o, c = i ? e.width / 2 / Math.abs(i) : 1 / 0, f = d ? e.height / 2 / Math.abs(d) : 1 / 0, k = Math.min(c, f), g = Math.hypot(i, d) || 1;
  return { x: r + i * k + i / g * n, y: o + d * k + d / g * n };
}
function ls(e) {
  if (!as(e)) return [];
  const t = Ir(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const d = t.get(i);
        if (!d) continue;
        const c = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, f = { x: d.x + d.width / 2, y: d.y + d.height / 2 }, k = Si(o, f, -8), g = Si(d, c, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: k.x, y1: k.y, x2: g.x, y2: g.y });
      }
  }
  return n;
}
function kl(e, t) {
  for (const [n, r] of Ir(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function ds(e, t, n = Cn) {
  if (!as(e)) return [];
  const r = Ir(e), o = n / Cn, i = (c, f, k, g, x) => ({ options: {
    id: c,
    name: g,
    text: x ? "+" : "",
    xPos: t.x + f - n / 2,
    yPos: t.y + k - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: at(n, n, n / 2),
    backgroundColor: x ? "#2f5fd0" : "#fffef8",
    foregroundColor: x ? "#ffffff" : "#2f5fd0",
    borderColor: x ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), d = [];
  for (const c of e.lanes) {
    const f = r.get(c.id);
    f && d.push(i(rr + c.id, f.x + f.width, f.y + f.height, "Draw a path from " + c.label, !0));
  }
  for (const c of ls(e))
    d.push(i(ir + c.from + "~" + c.to, c.x2, c.y2, "End of the path from " + It(e, c.from) + " to " + It(e, c.to), !1));
  return d;
}
function bl(e, t) {
  const n = ss(t);
  return n ? n.kind === "link" ? `Draw a path from ${It(e, n.from)}: drag it onto another step.` : `End of the path from ${It(e, n.from)} to ${It(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function vl(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((d) => d.id === t.from);
  if (!r?.station || !e.lanes.some((d) => d.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${It(e, n)}.` };
  const o = t.kind === "route" ? r.station.next.filter((d) => d !== t.to) : r.station.next, i = e.lanes.map((d) => d.id === r.id ? { ...d, station: { ...d.station, next: [...o, n] } } : d);
  return { next: { ...e, lanes: i } };
}
function xl(e, t) {
  const n = [], r = [];
  for (const o of t.lanes) {
    const i = e.lanes.find((c) => c.id === o.id)?.station?.next ?? [], d = o.station?.next ?? [];
    for (const c of i) d.includes(c) || n.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: c } });
    for (const c of d) i.includes(c) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: c } });
  }
  return [...n, ...r];
}
function Il(e, t) {
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? Cn, i = Math.max(24, o * is / Cn);
  for (const d of ls(e)) {
    const c = It(e, d.from) + " to " + It(e, d.to), f = `M ${d.x1} ${d.y1} L ${d.x2} ${d.y2}`, k = !r && t.picked === d.key;
    n.push(r ? { t: "path", d: f, color: "transparent", width: 3, hit: i, unlink: { cardId: d.to, waitsOn: d.from, label: "Remove the path from " + c, armed: "Tap again to remove this path" } } : { t: "path", d: f, color: k ? Ut.accept : "transparent", width: k ? 5 : 3, hit: i, pick: { key: d.key, label: "Path from " + c + (k ? ", selected" : "") } });
  }
  if (t.clamp) {
    const d = ds(e, { x: 0, y: 0 }, o).find((k) => k.options.id === t.clamp.name)?.options, c = d ? d.xPos + o + 6 : 0, f = d ? d.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: c, y: f, text: t.clamp.text, color: Ut.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let cs = null;
const sr = /* @__PURE__ */ new Set();
function hc(e) {
  cs = e;
  for (const t of sr) t();
}
const Ci = "#1f7a5c", Oi = "#5b9a85", qo = "#c2410c", Al = "#a8761b", Sl = {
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
}, Li = { canMove: !1, canSelect: !1 }, Do = "A card's line joins notes and cards on its own board.", bn = /* @__PURE__ */ new WeakMap();
function Cl(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function pc(e, t, n = {}) {
  const r = Tn(n.scope);
  let o = ie(t);
  const i = n.kit, d = (s) => !!fe(s) && !i;
  if (d(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const c = i?.layer(e) ?? (o.lanes[0]?.station ? al(e, Il) : void 0), f = n.chrome === !1 ? null : yl(e);
  let k = 1, g = 1, x = null, C = null, $ = /* @__PURE__ */ new Set(), I = null, S = null;
  const N = !!n.draft, L = !!n.still, l = Number(n.chromeMaxScale), v = L ? 1 : Math.min(Sn, Math.max(1, Number.isFinite(l) ? l : Sn));
  let A = !!n.readOnly || N || L;
  const O = !!n.answering, E = (s) => !!o.quiz?.questions.some((a) => a.cards.includes(s)) || o.kind === "axis" && ja(o).includes(s);
  let B = n.release ?? null, G = n.earlier ?? null;
  const R = (s) => O && !!i?.cardOfPart && E(i.cardOfPart(o, s) ?? ""), q = (s) => O && Hn(o).has(s), ee = new Map(Object.entries(n.written ?? {}).filter(([, s]) => typeof s == "string").map(([s, a]) => [s, String(a)]));
  let Z = A || d(o), W = !1;
  const F = /* @__PURE__ */ new Map(), Ae = /* @__PURE__ */ new Map(), Le = /* @__PURE__ */ new Map(), Ue = /* @__PURE__ */ new Map(), Se = /* @__PURE__ */ new Map();
  let U = null, X = null, Ee = null, ke = null, ae = null;
  const Xe = /* @__PURE__ */ new Map(), $e = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map();
  let me = null, Ce = null;
  function At(s, a) {
    Ce && clearTimeout(Ce.timer), Ce = { name: s, reason: a, timer: setTimeout(() => {
      Ce = null, W || K(S ?? o);
    }, 3e3) };
  }
  let Pe = Promise.resolve(), zt = null, le = Ti(n.layout), ze = le;
  const ct = { ...n.style };
  let we = /* @__PURE__ */ new Map(), St = /* @__PURE__ */ new Set(), tn = null, Be = !1, En = n.controls ?? "off", Ct = null, po = null;
  const Er = () => Bt();
  sr.add(Er);
  let nn = jo(1), $n = null, on = null, Ot = null, Pn = !1;
  const Ne = /* @__PURE__ */ new Map();
  ot(o);
  const V = n.origin ? { x: n.origin.x, y: n.origin.y } : Ll(e), Nn = r ? r + ":" : "", je = (s) => Se.get(s) ?? (Nn ? s.startsWith(Nn) ? s.slice(Nn.length) : null : s), $r = (s) => Oe(s)?.kind === "column" && !/^column-q-/.test(je(s) ?? ""), Oe = (s) => {
    const a = je(s);
    return a === null ? null : Cl(a);
  };
  function xe(s) {
    const a = Ue.get(s);
    if (a) return a;
    const u = Nn + s;
    if (F.has(u) && !Se.has(u) || !e.nodes.one?.(u)) return u;
    const p = Ps(u, (w) => !!e.nodes.one?.(w) || Se.has(w));
    return Ue.set(s, p), Se.set(p, s), console.warn(`WORKSHOP: the slate already has a note named "${u}". It stays the slate's own; the workshop draws its note as "${p}".`), p;
  }
  function rn(s, a = 1) {
    let u = [];
    try {
      u = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", p);
    }
    return u.length ? fd(s, u, a) : { x: s.x, y: s.y };
  }
  function Ws(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", h);
    }
    const { width: u, height: p } = i ? i.places(o, le) : ot(o);
    let w = 1 / 0;
    for (const h of a)
      [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.x >= V.x + u && h.y < V.y + p && h.y + h.height > V.y && (w = Math.min(w, h.x - 32 - V.x));
    return Number.isFinite(w) ? { ...s, maxWidth: w } : s;
  }
  function zs(s) {
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (u) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", u);
    }
    return a.some((u) => [u.x, u.y, u.width, u.height].every(Number.isFinite) && s.x < u.x + u.width && s.x + s.width > u.x && s.y < u.y + u.height && s.y + s.height > u.y);
  }
  function js(s, a) {
    const u = [...bn.get(e) ?? []].filter((y) => y !== wo);
    if (!u.length) return null;
    const { id: p, note: w } = Kr(s, a), h = { id: p, options: w }, m = Ho(o, s).some((y) => o.cards.some((b) => b.id !== s && (b.id === y.parentId || b.id === y.childId)));
    for (const y of u) {
      let b = null;
      try {
        b = y.verdict(h, a);
      } catch (M) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", M);
      }
      if (b) return { board: y, ...b, reason: m ? Do : b.reason };
    }
    return null;
  }
  function qs(s, a, u, p) {
    const { added: w, answer: h } = Wn(a, u, "", !0), m = rn(u), y = () => {
      if (!w || e.nodes.one(w.id) !== w) return;
      let b;
      try {
        b = s.take(w, p, m);
      } catch (_) {
        console.warn("WORKSHOP: another board could not take the card", _);
      }
      if (b === "taken") return;
      const M = Math.round(m.x), T = Math.round(m.y);
      w.position?.(M, T, () => e.updateSelectionResizeRotate?.(), void 0, yn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Wo({ ...w.options, x: M, y: T })] });
    };
    !h || typeof h.then != "function" ? y() : h.then((b) => {
      b === !0 && !W && y();
    }, () => {
    });
  }
  const Ke = {
    governs(s) {
      if (F.get(s.id) !== s) return null;
      const a = Oe(s.id)?.kind;
      return a === "card" && O && q(Oe(s.id).key) ? { canMove: !1, canEditText: !Z && !S, canConnect: !1, viewOnlyEdit: !0 } : a === "card" && O ? { canMove: !Z && E(Oe(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : a === "card" ? { canMove: !Z, canEditText: !Z && !S && o.kind !== "release-plan", canConnect: cn() } : a === "lane" ? { canMove: !1, canEditText: !Z && !S && !O } : a === "handle" && O ? R(je(s.id)) ? { canMove: !Z && !S, canEditText: !1, canConnect: !1, viewOnlyMove: !0, cursor: "ew-resize", edgePan: !1 } : Li : a === "handle" ? { canMove: !Z && !S && !O, canEditText: !1, ...!le.narrow && { cursor: i ? "ew-resize" : "grab" }, ...le.narrow && { edgePan: !1 } } : Li;
    },
    onStart(s, a) {
      const u = Oe(s.id), p = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (u.kind === "handle") {
        const m = Z || S ? null : i ? i.handleDrag(o, je(s.id), p, le) : la(je(s.id));
        return m ? (ge(), ft(), Ce && (clearTimeout(Ce.timer), Ce = null), I = { name: je(s.id), follow: m, last: null }, !0) : !1;
      }
      const w = u.key;
      if (Z || S || !o.cards.some((m) => m.id === w) || O && !E(w)) return !1;
      ge(), ft();
      let h = null;
      try {
        h = (i?.chooser ?? n.chooseCandidate)?.(o, w, p, le) ?? null;
      } catch (m) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", m);
      }
      return U = { cardId: w, evaluate: h, grab: p, outcome: { kind: "home" } }, K(o, { skip: w }), !0;
    },
    onMove(s, a) {
      if (I) {
        I.last = I.follow(nt(a)), K(I.last.next, { grip: I.name, layout: Ws(I.last.layout) }), J(n.onPreview, I.last.next === o ? null : I.last.next);
        return;
      }
      if (!U) return;
      const u = Wr(U.cardId, a, U.evaluate);
      if (Ol(u, U.outcome)) return;
      U.outcome = u;
      const p = u.kind === "candidate" ? u.next : null;
      K(p ?? o, { skip: U.cardId }), J(n.onPreview, p);
    },
    onEnd(s, a) {
      if (I) {
        const { follow: m, name: y } = I, b = m(nt(a));
        if (I = null, J(n.onPreview, null), b.refusal) {
          At(y, b.refusal), K(o), e.announce?.(b.refusal), J(n.onRefuse, { laneId: null, reason: b.refusal });
          const T = b.override && Mi(b.override.edit);
          T && hn(T, o.cards.find((_) => _.id === T)?.laneId ?? "", b.refusal, b.override);
        } else jn(b.next, {}) || K(o);
        const M = Eo(o, je(s.id));
        return M ? { accept: !0, settle: M } : { accept: !1 };
      }
      if (!U) return { accept: !1 };
      const { cardId: u, evaluate: p } = U, w = Wr(u, a, p), h = o.cards.find((m) => m.id === u);
      if (U = null, J(n.onPreview, null), w.kind === "candidate" && i) {
        if (!jn(w.next, { cardId: u, laneId: w.laneId }, u))
          return K(o, { skip: u }), { accept: !1 };
        w.said && (At("card-" + u, w.said), e.announce?.(w.said));
        const m = Eo(o, je(s.id));
        return m ? { accept: !0, settle: m } : { accept: !0 };
      }
      if (w.kind === "candidate") {
        o = w.next, K(o, { skip: u });
        const m = o.lanes.find((M) => M.id === w.laneId);
        e.announce?.(`${ne(h)} moved to ${m.label}. ${gt(o, m.id)}.`);
        const y = o.rank?.lane === w.laneId ? { index: oe().rankOrder(o).indexOf(u) } : {};
        J(n.onChange, qe(o), { cardId: u, laneId: w.laneId, ...y });
        const b = Eo(o, je(s.id));
        return b ? { accept: !0, settle: b } : { accept: !0 };
      }
      if (w.kind === "refused") {
        const m = w.override ? w.override.to ?? i?.overrideWords?.(o, w.override.edit) : void 0;
        na(ne(h), { cardId: u, laneId: w.laneId, reason: w.reason }, m ?? (i && w.laneId === h.laneId ? "there" : void 0));
        const y = s?.id;
        y && setTimeout(() => {
          W || e.effect?.(y, "shake");
        }, 200), w.near && At("card-" + u, w.reason), i ? w.override && hn(u, w.laneId, w.reason, w.override) : w.near || hn(u, w.laneId, w.reason);
      } else if (w.kind === "outside" && Fo() && !Ve() && !O) {
        const m = Jn(o, u);
        if (!m) {
          const y = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, b = js(u, a);
          if (b?.reason)
            return K(o, { skip: u }), b.board.flash(b.laneId, b.reason), e.announce?.(`${ne(h)} can't go in ${b.laneLabel}. ${b.reason} It stays where it was.`), J(n.onRefuse, { cardId: u, laneId: null, reason: b.reason }), { accept: !1 };
          if (b)
            return qs(b.board, u, y, a), { accept: !0 };
          const M = zs(y);
          return Wn(u, M ? rn(y) : y, M ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        K(o, { skip: u }), e.announce?.(m), J(n.onRefuse, { cardId: u, laneId: null, reason: m });
      } else
        K(o, { skip: u }), w.kind === "outside" && (e.announce?.(`${ne(h)} was not dropped on a lane. It stays where it was.`), J(n.onRefuse, { cardId: u, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (I) {
        I = null, J(n.onPreview, null), K(o);
        return;
      }
      const a = U && o.cards.find((u) => u.id === U.cardId);
      U = null, J(n.onPreview, null), K(o, { skip: Oe(s.id)?.key }), a && e.announce?.(`Move cancelled. ${ne(a)} stays where it was.`);
    },
    onTextCommit(s, a, u) {
      const p = Oe(s.id);
      if (p?.kind === "card" && q(p.key)) {
        if (Z || S) return !1;
        const D = Hn(o).get(p.key), j = gi(D, a === xo(p.key, !0) ? "" : a), re = ee.get(p.key) ?? "";
        return j === re ? (K(o), !1) : (j ? ee.set(p.key, j) : ee.delete(p.key), e.announce?.(j ? D.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), J(n.onChange, qe(o), { cardId: p.key, write: { cardId: p.key, text: j } }), K(o), xo(p.key));
      }
      if (!p || Z || S || O) return !1;
      const w = p.kind === "card" ? ur(o.cards.find((D) => D.id === p.key) ?? {}) : null;
      w && (a = a.split(`
`).filter((D) => D.trim() !== w).join(`
`));
      let h = a.replace(/\s+/g, " ").trim();
      const m = p.kind === "card" ? Hn(o).get(p.key) : void 0;
      m && (h = gi({ ...m, private: !1 }, h));
      const y = p.kind === "lane" ? o.lanes.find((D) => D.id === p.key)?.label : void 0;
      y && h.endsWith("…") && y !== h && y.startsWith(h.slice(0, -1).trimEnd()) && (h = y);
      const b = [], M = fe(o), T = M && p.kind === "card" ? De(M).renamed(o, p.key, h) : null;
      T && (h = T.label, b.push(...T.edits));
      const _ = p.kind === "lane" ? { laneId: p.key, label: h } : { cardId: p.key, label: h };
      b.unshift(p.kind === "lane" ? { kind: "rename_lane", lane: { id: p.key }, label: h } : { kind: "rename_card", card: { id: p.key }, label: h });
      const Q = He(o, b);
      if ("refused" in Q) {
        const { reason: D } = Q.refused;
        return e.announce?.(`${u} keeps its name. ${D}`), J(n.onRefuse, { ...p.kind === "lane" ? { laneId: p.key } : { cardId: p.key }, rename: _, reason: D }), !1;
      }
      if (JSON.stringify(Q.workshop) === JSON.stringify(o))
        return K(o), !1;
      const z = p.kind === "card";
      return z && e.beginHostStep?.(), o = Q.workshop, p.kind === "card" && $e.set(p.key, h), z && e.endHostStep?.(), K(o), e.announce?.(T ? Q.report.edits.map((D) => D.said).join(" ") : `${u} renamed to ${h}.`), J(n.onChange, qe(o), { rename: _, ...i ? { edits: b } : {} }), T ? !1 : h;
    },
    onKeyDown(s, a) {
      const u = Oe(s.id);
      if (Z || S || U || I || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (ke && (ke.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== ke.key) && qr(), ke && a.key === "Escape")
        return a.preventDefault(), qr(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (ke && a.key === "Enter") {
        a.preventDefault();
        const m = ke.choices[ke.at];
        return ke = null, J(n.onPreview, null), o = m.next, K(o), e.announce?.(m.done), J(n.onChange, qe(o), { ...u?.kind === "card" ? { cardId: u.key } : {}, edits: m.edits }), !0;
      }
      const p = i?.keyChoices?.(o, je(s.id), a.key);
      if (p) {
        a.preventDefault();
        const m = [], y = [];
        for (const T of typeof p == "string" ? [] : p) {
          const _ = He(o, T.edits);
          "refused" in _ ? y.push(`${T.said}: ${_.refused.reason}`) : m.push({ ...T, next: _.workshop, done: _.report.edits.map((Q) => Q.said).join(" ") });
        }
        if (!m.length)
          return e.announce?.(typeof p == "string" ? p : y.join(" ")), !0;
        const b = ke && ke.node === s.id ? (ke.at + 1) % m.length : 0;
        ke = { node: s.id, key: a.key.toLowerCase(), choices: m, at: b }, K(m[b].next), J(n.onPreview, m[b].next);
        const M = m.length > 1 ? ` (${b + 1} of ${m.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${m[b].said}${M} Enter to make it, Escape to cancel.`), !0;
      }
      const w = i?.keyEdit?.(o, je(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (w) {
        a.preventDefault();
        const m = He(o, w);
        if ("refused" in m) {
          e.announce?.(m.refused.reason), J(n.onRefuse, { laneId: m.refused.laneId, ...u?.kind === "card" ? { cardId: u.key } : {}, reason: m.refused.reason });
          const y = w.length === 1 && m.refused.overridable ? Mi(w[0]) : null;
          y && hn(y, o.cards.find((b) => b.id === y)?.laneId ?? "", m.refused.reason, { edit: w[0] });
        } else jn(m.workshop, u?.kind === "card" ? { cardId: u.key } : {});
        return !0;
      }
      if (u?.kind !== "card") return !1;
      const h = o.cards.find((m) => m.id === u.key);
      if (!h) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), jr(h.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && o.rank?.lane === h.laneId && !zr()) {
        a.preventDefault();
        const m = oe().rankStep(o, h.id, a.key === "ArrowUp" ? -1 : 1);
        return m.board && (o = m.board, K(o), J(n.onChange, qe(o), { cardId: h.id, laneId: h.laneId, index: m.at })), e.announce?.(ne(h) + m.said), !0;
      }
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && zr())
        return a.preventDefault(), jr(h.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (X?.cardId !== h.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: m, next: y, spot: b } = X;
        if (X = null, m === null)
          return J(n.onPreview, null), Wn(h.id, b), !0;
        const M = o;
        o = y, K(o), ut(m), J(n.onPreview, null);
        const T = o.lanes.find((_) => _.id === m);
        return e.announce?.(`${ne(h)} moved to ${T.label}. ${gt(o, m)}.`), J(n.onChange, qe(o), { cardId: h.id, laneId: m, ...i ? { edits: i.editsBetween(M, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), ft(), e.announce?.(`Move cancelled. ${ne(h)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => F.get(a.id) === a).map((a) => a.id);
      Pn = s.length === 1, F.clear(), Ae.clear(), Le.clear(), Ne.clear(), Ue.clear(), Se.clear(), U = null, X = null, K(S ?? o, { animate: !1 }), s.length === 1 && (Pe = Pe.then(() => {
        Pn = !1;
        const a = F.get(s[0]);
        if (!W && a && !(e.getSelectedNodes?.() ?? []).length) {
          const u = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(u) : u();
        }
        jt();
      }));
    }
  };
  Ke.onFreeMove = (s, a) => {
    if (!sn() || s.options?.isComment) return go();
    const u = an(a), p = ln(s), w = dn(s), h = o.lanes.filter((b) => !w && Et(o, b.id, p) === null).map((b) => b.id), m = u && i?.noteUnder?.(o, nt(a), le);
    m && (p.under = m), Mo(p, a);
    const y = u ? w ?? Et(o, u, p) : null;
    ae && ae.noteId === s.id && ae.laneId === u && ae.refusal === y || (ae = { noteId: s.id, laneId: u, refusal: y, open: h }, et());
  }, Ke.onFreeDrop = (s, a, u) => {
    if (go(), !sn() || s.options?.isComment) return;
    const p = an(a);
    if (!p) return;
    const w = ln(s), h = i?.noteUnder?.(o, nt(a), le);
    h && (w.under = h), Lo(w, a), Mo(w, a);
    const m = o.lanes.find((b) => b.id === p), y = dn(s) ?? Et(o, p, w);
    return y ? (ge(!1), me = { laneId: p, reason: y, timer: setTimeout(() => ge(), 1500) }, et(), e.announce?.(`${yo(w.label)} can't go in ${m.label}. ${y}`), J(n.onRefuse, { noteId: s.id, laneId: p, reason: y }), "refused") : (vo([{ node: s, offer: w, from: u }], p), "taken");
  }, Ke.onFreeGroupDrop = (s, a, u) => {
    if (go(), !sn() || s.some((y) => y.options?.isComment)) return;
    const p = an(a);
    if (!p) return;
    const w = o.lanes.find((y) => y.id === p), h = s.map((y) => ({ node: y, offer: Lo(ln(y), a) })), m = Us(h, p);
    if (m) {
      ge(!1), me = { laneId: p, reason: m, timer: setTimeout(() => ge(), 1500) }, et(), e.announce?.(`${Dr(h.map((y) => yo(y.offer.label)))} can't go in ${w.label}. ${m}`);
      for (const { node: y } of h) J(n.onRefuse, { noteId: y.id, laneId: p, reason: m });
      return "refused";
    }
    return vo(h.map((y, b) => ({ ...y, from: u?.[b] })), p), "taken";
  }, Ke.onFreeTextCommit = (s) => {
    if (!sn() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, u = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, p = an(u);
    if (!p) return;
    const w = Lo(ln(s), u), h = o.lanes.find((_) => _.id === p), m = dn(s) ?? Et(o, p, w);
    if (!m) {
      vo([{ node: s, offer: w }], p);
      return;
    }
    ge(!1), me = { laneId: p, reason: m, timer: setTimeout(() => ge(), 1500) }, et(), e.announce?.(`${yo(w.label)} can't go in ${h.label}. ${m} It is beside the board.`), J(n.onRefuse, { noteId: s.id, laneId: p, reason: m });
    const { width: y } = ot(o), b = rn({ x: V.x + y + 32, y: a.y ?? V.y, width: a.width ?? 0, height: a.height ?? 0 }), M = Math.round(b.x), T = Math.round(b.y);
    s.position(M, T, () => e.updateSelectionResizeRotate?.(), void 0, yn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Wo({ ...s.options, x: M, y: T })] });
  }, Ke.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...Xe], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Ke.onUndoRestore = (s, a) => {
    if (W) return;
    const u = new Map((s?.cards ?? []).map((h) => [h.id, h])), p = new Map(s?.pairs ?? []), w = (h) => Xe.get(h) ?? p.get(h) ?? h;
    for (const h of a.added) {
      const m = w(h), y = o.cards.find((M) => M.id === m);
      if (!y || u.has(m)) continue;
      o = ie({ ...o, cards: o.cards.filter((M) => M !== y), lines: Ht(o.lines, m, h) }), K(o);
      const b = J(n.onChange, qe(o), { cardId: m, cardToNote: { noteId: h }, via: "undo" });
      e.holdTrade?.(h, b), Bo(b);
    }
    for (const h of a.removed) {
      const m = w(h), y = u.get(m);
      if (!y || o.cards.some((j) => j.id === m)) continue;
      const b = (s?.lines ?? []).filter((j) => j.parentId === m || j.childId === m), M = hr(o, y), T = {
        id: m,
        label: M,
        ...y.look ? { look: y.look } : {},
        ...y.asNote ? { asNote: y.asNote } : {},
        ...b.length ? { lines: b } : {}
      }, _ = [y.laneId, ...o.lanes.map((j) => j.id)].find((j) => vn(o, j, T));
      if (!_) {
        e.announce?.(`${ne(y)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = Vs(vn(o, _, T), m, s?.cards ?? []), m !== h && Xe.set(h, m), K(o);
      const Q = o.cards.findIndex((j) => j.id === m), z = o.cards.slice(Q + 1).find((j) => j.laneId === _)?.id, D = J(n.onChange, qe(o), { cardId: m, laneId: _, noteToCard: {
        noteId: h,
        label: M,
        ...y.look ? { look: y.look } : {},
        ...y.asNote ? { asNote: y.asNote } : {},
        ...z ? { before: z } : {},
        ...b.length ? { lines: Ht(b, m, h) } : {}
      }, via: "undo" });
      e.holdTrade?.(h, D), Bo(D);
    }
    for (const h of u.values()) {
      const m = o.cards.find((M) => M.id === h.id);
      if (!m || m.label === h.label || $e.get(h.id) !== m.label) continue;
      const y = [{ kind: "rename_card", card: { id: h.id }, label: h.label }], b = He(o, y);
      "refused" in b || (o = b.workshop, $e.set(h.id, h.label), K(o), e.announce?.(`${ne(m)} is called ${ne(h)} again.`), J(n.onChange, qe(o), { rename: { cardId: h.id, label: h.label }, ...i ? { edits: y } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && Xs(s.lines);
  };
  let mo = !1;
  Ke.onNodeAdded = (s) => {
    W || F.get(s.id) === s || (wi(o)?.notes?.includes(s.id) && (tt.delete(s.id), queueMicrotask(() => {
      W || Promise.resolve(s.ready).then(() => {
        W || Io(pn ?? o);
      }, () => {
      });
    })), !mo && (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (mo = !0, queueMicrotask(() => {
      mo = !1, W || et();
    })));
  }, Ke.onLine = (s, a) => {
    W || queueMicrotask(() => {
      W || Qs(s, a);
    });
  };
  const Ds = e.setDragPolicy(Ke), wo = {
    verdict(s, a) {
      if (!sn()) return null;
      const u = an(a);
      if (!u) return null;
      const p = ln(s), w = i?.noteUnder?.(o, nt(a), le);
      return w && (p.under = w), Mo(p, a), { laneId: u, laneLabel: o.lanes.find((h) => h.id === u).label, reason: dn(s) ?? Et(o, u, p) };
    },
    take: (s, a, u) => Ke.onFreeDrop?.(s, a, u),
    flash(s, a) {
      W || !o.lanes.some((u) => u.id === s) || (ge(!1), me = { laneId: s, reason: a, timer: setTimeout(() => ge(), 1500) }, et());
    }
  };
  bn.has(e) || bn.set(e, /* @__PURE__ */ new Set()), bn.get(e).add(wo);
  const Bs = n.onSelect || c || n.onRuleEdit ? e.onSelectionChange?.(() => {
    jt(), Vr(), En === "selected" && Bt();
  }) : void 0;
  let Rn = null;
  const Pr = (s) => {
    const u = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, p = u && F.has(u) ? Zr(u) : null;
    p !== Rn && (Rn = p, Vr());
  };
  c && e.element?.addEventListener?.("pointerover", Pr);
  const Nr = (s) => {
    if (X && ft(), C && !s?.target?.closest?.("[data-board-pick]") && (C = null, Re && ht(Re), queueMicrotask(jt)), on = null, Ot && (clearTimeout(Ot), Ot = null), !s || W || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((h) => xe(se.lane(h.id))));
    if ((e.getSelectedNodes?.() ?? []).some((h) => !a.has(h?.id))) return;
    const u = o.lanes.flatMap((h) => [se.caption(h.id), se.column(h.id)]).map((h) => F.get(xe(h))).filter(Boolean), p = u.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), u, { padding: 0 }) : null, w = p ? Oe(p.id) : null;
    w && (on = { pointerId: s.pointerId, laneId: w.key, x: s.clientX, y: s.clientY });
  }, Rr = (s) => {
    const a = on;
    on = null, !(!a || s.pointerId !== a.pointerId || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 6) && (Ot = setTimeout(() => {
      if (Ot = null, W || U || I || !o.lanes.some((p) => p.id === a.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const u = F.get(xe(se.lane(a.laneId)));
      u && e.selectNodes?.([u]);
    }, 350));
  }, _r = () => {
    on = null;
  };
  e.element?.addEventListener?.("pointerdown", Nr, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", Rr, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", _r, !0), ia(), K(o, { animate: !1 });
  function Wr(s, a, u) {
    const p = o.cards.find((T) => T.id === s);
    if (!p) return { kind: "outside" };
    if (i) {
      const T = nt(a), _ = i.refusalAt(o, s, U?.grab ?? { x: 0, y: 0 }, T, le);
      if (_ && !_.lands) return { kind: "refused", laneId: _.laneId, reason: _.reason, ..._.override && { override: _.override } };
      const { width: Q, height: z } = ot(o), D = T.y >= 0 && T.y <= z;
      if (_?.override && D && (T.x < -40 || T.x > Q + 40)) return { kind: "refused", laneId: _.laneId, reason: _.reason, override: _.override };
      if (T.x < -40 || T.y < -40 || T.x > Q + 40 || T.y > z + 40) return { kind: "outside" };
      let j = o;
      try {
        j = u?.(T) ?? o;
      } catch (re) {
        console.warn("WORKSHOP: the board kit's chooser threw", re);
      }
      return JSON.stringify(j) === JSON.stringify(o) ? _ ? { kind: "refused", laneId: _.laneId, reason: _.reason, near: !0, ..._.override && { override: _.override } } : { kind: "home" } : { kind: "candidate", laneId: j.cards.find((re) => re.id === s)?.laneId ?? p.laneId, next: j, ..._ && { said: _.reason } };
    }
    const w = o.lanes.map((T) => F.get(xe(se.column(T.id)))).filter(Boolean), h = e.hitTestNodes(a, w, { padding: 6 }), m = h ? Oe(h.id).key : null;
    if (!m) return { kind: "outside" };
    if (o.rank?.lane === m) {
      const T = Fs(s, m, a);
      if (m === p.laneId) return T === o ? { kind: "home" } : { kind: "candidate", laneId: m, next: T };
      if (T) return { kind: "candidate", laneId: m, next: T };
    }
    if (m === p.laneId) return { kind: "home" };
    const y = xt(o, s, m);
    if (!y) return { kind: "refused", laneId: m, reason: st(o, s, m) ?? "That move is not available." };
    if (!u) return { kind: "candidate", laneId: m, next: y };
    let b = null;
    try {
      b = u({ x: a.x - V.x, y: a.y - V.y });
    } catch (T) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", T), { kind: "candidate", laneId: m, next: y };
    }
    const M = b?.cards.find((T) => T.id === s)?.laneId;
    return !b || !M || M === p.laneId ? { kind: "home" } : { kind: "candidate", laneId: M, next: b };
  }
  function Fs(s, a, u) {
    const p = o.cards.find((h) => h.id === s).laneId === a ? o : xt(o, s, a), w = p && Ze(o, { layout: le, rows: Ao() }).places.find((h) => h.laneId === a);
    return w ? oe().rankDropped(o, p, s, nt(u).y - w.y - We.top - We.height / 2, We.row) : p;
  }
  function zr() {
    return i ? !1 : new Set(Ze(o, { layout: le }).places.map((s) => s.row)).size > 1;
  }
  function jr(s, a, u = !1) {
    const p = o.cards.find((z) => z.id === s), w = $i(o, s), h = X?.cardId === s && X.laneId === null ? X.side : void 0;
    if (h !== void 0) {
      if (u || a === h) return;
      const z = h > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (ft(), z.id === p.laneId) {
        ut(z.id, S ?? o), e.announce?.(`${ne(p)} is back in ${z.label}.`);
        return;
      }
      if (w.includes(z)) {
        const j = xt(o, s, z.id);
        X = { cardId: s, laneId: z.id, next: j }, K(j), ut(z.id, j), J(n.onPreview, j), e.announce?.(`${ne(p)} to ${z.label}: ${gt(j, z.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const D = st(o, s, z.id) ?? "That move is not available.";
      ge(), me = { laneId: z.id, reason: D, timer: setTimeout(() => ge(), 1500) }, K(S ?? o), ut(z.id, S ?? o), e.announce?.(`${ne(p)} can't move to ${z.label}. ${D}`), J(n.onRefuse, { cardId: s, laneId: z.id, reason: D });
      return;
    }
    const m = X?.cardId === s ? X.laneId : p.laneId;
    let y;
    if (u) {
      const { places: z } = Ze(o, { layout: le }), D = z.find((j) => j.laneId === m);
      y = z.filter((j) => j.column === D.column && (j.row - D.row) * a > 0).sort((j, re) => (j.row - re.row) * a).map((j) => o.lanes.find((re) => re.id === j.laneId));
    } else {
      const z = o.lanes.findIndex((D) => D.id === m);
      y = a > 0 ? o.lanes.slice(z + 1) : o.lanes.slice(0, z).reverse();
    }
    const b = y[0] && !w.includes(y[0]) ? y[0] : null, M = b !== null && Ee?.cardId === s && Ee.laneId === b.id;
    if (Ee = null, b && !M) {
      const z = st(o, s, b.id) ?? "That move is not available.", D = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: b.id } } } : void 0;
      if (!!n.confirmOverride && !Z && !S && !Ve() && !O && (i ? !("refused" in He(o, [{ ...D.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : On(o, s, b.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        ge(), ft(), me = { laneId: b.id, reason: z, timer: setTimeout(() => ge(), 1500) }, K(S ?? o), ut(b.id, S ?? o), e.announce?.(`${ne(p)} can't move to ${b.label} by this board's rules. ${z} Move it anyway? Cancel, then press the arrow again to pass over it.`), Ee = { cardId: s, laneId: b.id }, hn(s, b.id, z, D);
        return;
      }
    }
    const T = y.find((z) => w.includes(z)), _ = b && T ? `${ne(p)} can't go in ${b.label}: ${st(o, s, b.id) ?? "that move is not available."} ` : "";
    if (ge(), !T) {
      const z = y[0];
      if (!z) {
        if (!u && Fo()) {
          const j = Jn(o, s);
          if (j) {
            e.announce?.(j), J(n.onRefuse, { cardId: s, laneId: null, reason: j });
            return;
          }
          Hs(p, a);
          return;
        }
        e.announce?.(`${ne(p)} has no lane to move to on that side.`);
        return;
      }
      const D = st(o, s, z.id) ?? "That move is not available.";
      me = { laneId: z.id, reason: D, timer: setTimeout(() => ge(), 1500) }, K(X?.next ?? S ?? o), ut(z.id, X?.next ?? S ?? o), e.announce?.(`${ne(p)} can't move to ${z.label}. ${D}`), J(n.onRefuse, { cardId: s, laneId: z.id, reason: D });
      return;
    }
    if (T.id === p.laneId) {
      ft(), ut(T.id, S ?? o), e.announce?.(`${ne(p)} is back in ${T.label}.`);
      return;
    }
    const Q = xt(o, s, T.id);
    X = { cardId: s, laneId: T.id, next: Q }, K(Q), ut(T.id, Q), J(n.onPreview, Q), e.announce?.(`${_}${ne(p)} to ${T.label}: ${gt(Q, T.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function ut(s, a = o) {
    const u = i ? sa(a, se.column(s)) : Ze(a, { layout: le, rows: Ao() }).places.find((b) => b.laneId === s), p = e.canvas?.viewbox?.();
    if (!u || !p || !(p.width > 0) || !(p.height > 0)) return;
    const w = 16, h = (b, M, T, _) => M + w * 2 >= _ || b - w < T ? b - w - T : b + M + w > T + _ ? b + M + w - (T + _) : 0, m = h(V.x + u.x, u.width, p.x, p.width), y = h(V.y + u.y, u.height, p.y, p.height);
    (m || y) && e.panBy?.({ x: m, y });
  }
  function jt() {
    if (!n.onSelect || Pn) return;
    const s = W ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && F.get(s[0].id) === s[0] ? Oe(s[0].id) : null;
    C && s.some((m) => !$.has(m.id)) && (C = null, Re && ht(Re));
    const [u, p] = C ? C.split(">") : [], w = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : u && p && !a ? { path: { from: u, to: p } } : null, h = w ? JSON.stringify(w) : null;
    h !== tn && (tn = h, J(n.onSelect, w));
  }
  function qr() {
    ke && (ke = null, K(o), J(n.onPreview, null));
  }
  function ft() {
    X && (X = null, J(n.onPreview, null), K(S ?? o));
  }
  function Hs(s, a) {
    const { width: u } = ot(o), p = F.get(xe(se.card(s.id)))?.options, w = p?.width ?? 228, h = rn({
      x: a > 0 ? V.x + u + 32 : V.x - w - 32,
      y: p?.y ?? V.y,
      width: w,
      height: p?.height ?? 76
    }, a), m = Ri(o, s.id);
    X = { cardId: s.id, laneId: null, side: a, spot: h, next: o }, K(o), J(n.onPreview, m), e.announce?.(`${ne(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function Ve() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function sn() {
    return !W && !Z && !S && !U && !Ve() && !O && Fo();
  }
  function go() {
    ae && (ae = null, W || et());
  }
  function an(s) {
    const a = o.lanes.map((p) => F.get(xe(se.column(p.id)))).filter(Boolean), u = e.hitTestNodes(s, a, { padding: 6 });
    return u ? Oe(u.id)?.key ?? null : null;
  }
  function ln(s) {
    const a = s.options ?? {}, u = ps({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), p = String(a.text ?? ""), w = p.replace(/\s+/g, " ").trim(), h = {};
    p.trim() !== w && p.length <= 4e3 && (h.text = p.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (h.shape = a.shape);
    for (const y of ["width", "height"]) Number.isFinite(a[y]) && a[y] >= 10 && a[y] <= 4e3 && (h[y] = Math.round(a[y]));
    if (dr(a.image)) {
      h.image = { src: a.image };
      for (const [y, b] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[b]) && a[b] >= 1 && a[b] <= 2e4 && (h.image[y] = a[b]);
    }
    a.link?.data && Ei({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (h.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const m = Gs(s);
    return { id: s.id, label: w, ...u ? { look: u } : {}, ...Object.keys(h).length ? { asNote: h } : {}, ...m.length ? { lines: m } : {} };
  }
  function Gs(s) {
    const a = /* @__PURE__ */ new Map(), u = (p) => typeof p == "string" && !!F.get(p) && F.get(p) === e.nodes.one(p);
    for (const p of s.relationships?.getAssociations?.() ?? [])
      (p.targetPoint || !u(p.childId)) && a.set(p.id, un(p));
    for (const p of e.nodes?.allNodes ?? [])
      if (!(p === s || u(p.id)))
        for (const w of p.relationships?.getAssociations?.() ?? [])
          w.childId === s.id && !w.targetPoint && a.set(w.id, un(w));
    for (const p of Ho(o, s.id)) a.set(p.id, p);
    return [...a.values()];
  }
  function Dr(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function Us(s, a) {
    for (const { node: h } of s) {
      const m = dn(h);
      if (m) return m;
    }
    const u = o.lanes.find((h) => h.id === a), p = dt(o, a);
    if (u.capacity !== void 0 && !u.station && p + s.length > u.capacity) {
      const h = u.capacity - p;
      return h > 0 ? `It has room for ${h} more ${h === 1 ? "card" : "cards"}.` : `It already holds ${p} of ${u.capacity} ${u.capacity === 1 ? "card" : "cards"}.`;
    }
    let w = o;
    for (const { offer: h } of s) {
      const m = Et(w, a, h);
      if (m) return m;
      w = vn(w, a, h);
    }
    return null;
  }
  function dn(s) {
    if (s.options?.image && !dr(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !Ei({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : Ks(s) ? Do : null;
  }
  function qt(s) {
    return !!s && F.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function Ks(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && qt(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !qt(a))) {
        for (const u of a.relationships?.getAssociations?.() ?? []) if (u.childId === s.id && !u.targetPoint) return !0;
      }
    return !1;
  }
  const yo = (s) => s || "This note", ne = (s) => s.label || "The empty card", Br = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : Sl[a] ?? "shape";
  }, ko = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, Fr = (s) => {
    const a = s.flatMap((u) => {
      const p = Br(u.asNote?.shape);
      return p ? [{ card: u, word: p }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: u } = a[0];
      return u === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${ko(u)}: drag it off the board to get its ${u} back.`;
    }
    return " " + a.map(({ card: u, word: p }) => p === "shape" ? `${ne(u)} had its own shape` : `${ne(u)} was ${ko(p)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, Ys = (s) => {
    const a = Br(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${ko(a)} again.` : "";
  };
  function cn() {
    return !W && !Z && !S && !Ve() && !O && Kl(o);
  }
  function un(s) {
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
    const u = s.targetPoint;
    return u && Number.isFinite(u.x) && Number.isFinite(u.y) && (a.targetPoint = { x: u.x, y: u.y }, delete a.targetAnchor), a;
  }
  function Hr(s, a) {
    const u = { ...s };
    return u.showParentArrow = a.showChildArrow ?? !0, u.showChildArrow = a.showParentArrow ?? !1, delete u.sourceAnchor, delete u.targetAnchor, a.targetAnchor && (u.sourceAnchor = a.targetAnchor), a.sourceAnchor && (u.targetAnchor = a.sourceAnchor), u;
  }
  function Gr(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (F.get(s.id) === s) {
      const a = Oe(s.id);
      return a?.kind === "card" && o.cards.some((u) => u.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || qt(s) ? null : s.id;
  }
  function bo(s, a) {
    if (s.cards.some((p) => p.id === a)) {
      const p = F.get(xe(se.card(a)));
      return p?.relationships && p.svgGroup ? p : null;
    }
    const u = e.nodes.one(a);
    return u && F.get(a) !== u && !qt(u) && u.svgGroup ? u : null;
  }
  function Ur(s) {
    const a = [];
    for (const u of s) {
      const p = e.nodes.one(u.parentId);
      if (!p?.relationships || F.get(p.id) === p || p.relationships.hasAssociationId?.(u.id)) continue;
      if (u.targetPoint) {
        const m = p.relationships.addFloatingAssociation(u.targetPoint, gn(u));
        a.push({ type: "addRelationship", data: { ...m } });
        continue;
      }
      const w = e.nodes.one(u.childId);
      if (!w || F.get(w.id) === w) continue;
      const h = p.relationships.addAssociation(w, gn(u));
      a.push({ type: "addRelationship", data: { ...h } });
    }
    return a;
  }
  function Js(s) {
    const a = /* @__PURE__ */ new Set();
    for (const u of s.lines ?? []) {
      if (u.targetPoint) {
        const _ = bo(s, u.parentId);
        if (!_ || F.get(_.id) !== _) continue;
        const Q = { ...u, parentId: _.id }, z = JSON.stringify(Q);
        a.add(u.id);
        const D = Ne.get(u.id);
        if (D && D.key === z && D.holder === _ && !D.other && _.relationships.hasAssociationId?.(u.id)) continue;
        D && e.nodes.one(D.holder.id) === D.holder && D.holder.relationships?.removeAssociation?.(u.id), _.relationships.addFloatingAssociation(u.targetPoint, gn(Q)), Ne.set(u.id, { holder: _, other: null, swapped: !1, key: z });
        continue;
      }
      const p = bo(s, u.parentId), w = bo(s, u.childId);
      if (!p || !w || p === w) continue;
      const h = F.get(p.id) !== p, m = h ? w : p, y = h ? p : w, b = h ? Hr({ ...u, parentId: m.id, childId: y.id }, u) : { ...u, parentId: m.id, childId: y.id }, M = JSON.stringify(b);
      a.add(u.id);
      const T = Ne.get(u.id);
      T && T.key === M && T.holder === m && T.other === y && m.relationships.hasAssociationId?.(u.id) || (T && e.nodes.one(T.holder.id) === T.holder && T.holder.relationships?.removeAssociation?.(u.id), m.relationships.addAssociation(y, gn(b)), Ne.set(u.id, { holder: m, other: y, swapped: h, key: M }));
    }
    for (const [u, p] of [...Ne])
      a.has(u) || (e.nodes.one(p.holder.id) === p.holder && p.holder.relationships?.hasAssociationId?.(u) && p.holder.relationships.removeAssociation(u), Ne.delete(u));
  }
  function _n(s) {
    const a = s.parentId ? e.nodes.one(s.parentId) : null, u = s.id ?? s.childId;
    !a?.relationships || !u || e.withPolicyAuthority(() => {
      (a.relationships.hasAssociationId?.(u) || !s.id) && a.relationships.removeAssociation(u);
    });
  }
  let fn = null;
  function Qs(s, a) {
    if (s === "addRelationship") {
      if (Ne.get(a?.id)?.holder.id === a?.parentId) return;
      const u = !!a?.targetPoint, p = e.nodes.one(a?.parentId), w = u ? null : e.nodes.one(a?.childId), h = Gr(p), m = u ? null : Gr(w);
      if (qt(p)) return;
      const y = fn?.lineId === a?.id ? o.lines?.find((Q) => Q.id === a?.id) : void 0;
      y && (fn = null);
      const b = (Q) => {
        _n(a), y && K(S ?? o), e.announce?.(Q), J(n.onRefuse, { reason: Q, laneId: null });
      };
      if (!cn()) {
        _n(a), y && K(S ?? o);
        return;
      }
      if (qt(w)) return b(Do);
      if (!h || !m && !u) return b(y ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const M = u ? String(a.childId) : m;
      if (y) {
        const Q = o.cards.some((re) => re.id === h), z = !u && o.cards.some((re) => re.id === m);
        if (!Q && !z) return Lt({ remove: y.id });
        const D = { ...un(a), id: y.id, parentId: h, childId: M }, j = xn(o, D);
        if (j) return b(j);
        _n(a), Lt({ set: D });
        return;
      }
      const T = Os(o, h, M, un(a)), _ = xn(o, T);
      if (_) return b(_);
      _n(a), Lt({ set: T });
      return;
    }
    if (s === "removeRelationship") {
      const u = [...Ne].find(([w, h]) => (w === a?.id || !a?.id && h.other?.id === a?.childId) && h.holder.id === a?.parentId)?.[0];
      if (!u) return;
      const p = Ne.get(u);
      if (Ne.delete(u), e.nodes.one(p.holder.id) !== p.holder || p.other && e.nodes.one(p.other.id) !== p.other || !cn())
        return cn() || W ? void 0 : K(S ?? o);
      fn = { lineId: u }, queueMicrotask(() => {
        W || fn?.lineId !== u || (fn = null, Lt({ remove: u }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const u of Array.isArray(a) ? a : [a]) {
        const p = [...Ne].find(([T, _]) => T === u?.associationId && _.holder.id === u?.id);
        if (!p) continue;
        const [w, h] = p, m = o.lines?.find((T) => T.id === w), y = h.holder.relationships?.getAssociations?.().find((T) => T.id === w);
        if (!m || !y) continue;
        if (!cn()) {
          K(S ?? o);
          continue;
        }
        const b = un(y), M = h.swapped ? Hr({ ...b, id: m.id, parentId: m.parentId, childId: m.childId }, b) : { ...b, id: m.id, parentId: m.parentId, childId: m.childId };
        JSON.stringify(Zs(M)) !== JSON.stringify(m) && (Ne.set(w, { ...h, key: "" }), Lt({ set: M }));
      }
  }
  function Zs(s) {
    return Qn({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function Lt(s) {
    const a = o.lines?.find((y) => y.id === ("set" in s ? s.set.id : s.remove)), u = "set" in s ? Qn(o, s.set) : _i(o, s.remove);
    if (!u || u === o) return;
    e.beginHostStep?.(), o = u, e.endHostStep?.(), K(S ?? o);
    const p = "set" in s ? s.set : a, w = [p.parentId, p.childId].map((y) => o.cards.find((b) => b.id === y)?.label ?? e.nodes.one(y)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), h = (y) => w[y] || (y === 1 && p.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${h(0)} to ${h(1)} changed.` : p.targetPoint ? `${h(0)} has a line to a point on the canvas.` : `${h(0)} is joined to ${h(1)}.` : `The line from ${h(0)} to ${h(1)} was taken away.`);
    const m = J(n.onChange, qe(o), { line: s });
    Bo(m, () => {
      if (W || o !== u) return;
      const y = a ? Qn(o, a) : "set" in s ? _i(o, s.set.id) : null;
      y && (o = y, K(S ?? o));
    });
  }
  function Xs(s) {
    const a = new Map(s.map((p) => [p.id, p])), u = new Map((o.lines ?? []).map((p) => [p.id, p]));
    for (const p of u.keys()) a.has(p) || Lt({ remove: p });
    for (const [p, w] of a)
      JSON.stringify(u.get(p)) !== JSON.stringify(w) && xn(o, w) === null && Lt({ set: w });
  }
  function vo(s, a) {
    let u = o;
    const p = /* @__PURE__ */ new Map(), w = s.map(({ node: b, offer: M, from: T }) => {
      let _ = M.lines;
      for (const [D, j] of p) _ = Ht(_, D, j);
      u = vn(u, a, { ...M, ..._ ? { lines: _ } : {} });
      const Q = u.cards[u.cards.length - 1];
      Q.id !== b.id && p.set(b.id, Q.id);
      const z = { ...b.options ?? {}, ...T ? { x: T.x, y: T.y } : {} };
      return { node: b, card: Q, kept: z, lines: Ht(_ ?? [], b.id, Q.id), under: M.under, day: M.day };
    });
    e.beginHostStep?.(), o = u;
    let h = o;
    for (const { node: b, card: M } of w)
      M.id !== b.id && Xe.set(b.id, M.id), en.set(xe(se.card(M.id)), { x: b.options?.x ?? 0, y: b.options?.y ?? 0 }), Dt(() => e.removeNode(b.id));
    e.endHostStep?.(), K(o), ea(xe(se.card(w[0].card.id)));
    const m = w.length === 1 && Ni(o, w[0].card) === "" && w[0].card.label ? w[0].card : null;
    m && ta(xe(se.card(m.id)), m.label);
    const y = o.lanes.find((b) => b.id === a);
    e.announce?.(w.length === 1 ? `${ne(w[0].card)} is now a card in ${y.label}. ${gt(o, a)}.${Fr([w[0].card])}` : `${Dr(w.map(({ card: b }) => ne(b)))} are now cards in ${y.label}. ${gt(o, a)}.${Fr(w.map(({ card: b }) => b))}`);
    for (const { node: b, card: M, kept: T, lines: _, under: Q, day: z } of w) {
      const D = { cardId: M.id, laneId: a, noteToCard: {
        noteId: b.id,
        label: hr(o, M),
        ...Q && { under: Q },
        ...z !== void 0 && { day: z },
        ...M.look ? { look: M.look } : {},
        ...M.asNote ? { asNote: M.asNote } : {},
        ..._.length ? { lines: _ } : {}
      } }, j = () => {
        o !== h || !o.cards.some((ue) => ue.id === M.id) || (o = ie({ ...o, cards: o.cards.filter((ue) => ue.id !== M.id), lines: Ht(o.lines, M.id, b.id) }), h = o, K(o));
      }, re = J(n.onChange, qe(o), D);
      e.holdTrade?.(b.id, re), Yr(re, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: b.id, isComment: !1 } }]);
      }, () => {
        if (!W) {
          if (j(), !e.nodes.one(T.id)) {
            e.beginHostStep?.();
            const ue = Dt(() => e.addNode({ ...T }));
            ue && (ue.announcedByCreator = !0), e.endHostStep?.();
            const pt = Ht(_, M.id, b.id).filter((he) => !o.cards.some((be) => be.id === he.parentId || be.id === he.childId));
            ue?.ready?.then?.(() => {
              W || Dt(() => Ur(pt));
            });
          }
          e.announce?.(`${ne(M)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        W || (j(), e.keepTrade?.(b.id), e.announce?.(`Someone else put ${ne(M)} on the board first.`));
      });
    }
  }
  function Kr(s, a) {
    const u = o.cards.find((T) => T.id === s), p = Ae.get(xe(se.card(s))) ?? {}, w = us(u), h = e.nodes.one(w) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : w, m = (ct.cornerRadius ?? 0) > 0, y = u.asNote, b = Ni(o, u), M = {
      id: h,
      x: Math.round(a.x),
      y: Math.round(a.y),
      width: y?.width ?? p.width ?? 228,
      height: y?.height ?? p.height ?? 76,
      text: b,
      shape: y?.shape ?? (m ? "roundedrectangle" : "rectangle"),
      backgroundColor: u.look?.backgroundColor ?? p.backgroundColor,
      fontColor: u.look?.textColor ?? p.foregroundColor,
      fontSize: u.look?.fontSize ?? p.fontSize,
      borderColor: u.look?.borderColor ?? p.borderColor,
      borderWidth: u.look?.borderWidth ?? p.borderWidth,
      ...u.look?.fontFamily ?? p.fontFamily ? { fontFamily: u.look?.fontFamily ?? p.fontFamily } : {}
    };
    y?.image && Object.assign(M, {
      image: y.image.src,
      ...y.image.width ? { imageOrigWidth: y.image.width } : {},
      ...y.image.height ? { imageOrigHeight: y.image.height } : {}
    }), y?.link && (M.link = { ...y.link });
    for (const T of Object.keys(M)) M[T] === void 0 && delete M[T];
    return { id: h, note: M };
  }
  function Wn(s, a, u = "", p = !1) {
    const w = o.cards.find((he) => he.id === s), h = o.lanes.find((he) => he.id === w.laneId), m = o.cards.findIndex((he) => he.id === s), y = o.cards.slice(m + 1).find((he) => he.laneId === w.laneId)?.id, { id: b, note: M } = Kr(s, a), T = w.asNote, _ = Ho(o, s), { leave: Q } = Zl(o, s, b), z = Ri(o, s, b);
    e.beginHostStep?.(), o = z;
    const D = o;
    b !== s ? Xe.set(b, s) : Xe.delete(b);
    const j = Dt(() => e.addNode(M));
    j && (j.announcedByCreator = !0), e.endHostStep?.(), K(o);
    const re = Promise.resolve(j?.ready).then(() => W || !j || e.nodes.one(b) !== j ? [] : Dt(() => Ur(Q))).catch(() => []);
    j?.ready?.then?.(() => {
      if (W || e.nodes.one(b) !== j) return;
      const he = () => e.selectNodes?.([j]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(he) : he();
    }), p || e.announce?.(`${ne(w)} is now a note on the canvas.${u} ${h.label}: ${gt(o, h.id)}.${Ys(T?.shape)}`);
    const ue = () => {
      e.nodes.one(b) === j && (e.beginHostStep?.(), Dt(() => e.removeNode(b)), e.endHostStep?.());
    }, pt = J(n.onChange, qe(o), { cardId: s, cardToNote: { noteId: b } });
    return e.holdTrade?.(b, pt), Yr(pt, () => {
      re.then((he) => {
        j && e.nodes.one(b) === j && e.sendHeld?.([{ type: "onNodeAdded", data: { id: b, nodeOptions: Wo(j.options) } }, ...he]);
      });
    }, () => {
      if (!W) {
        if (ue(), o === D && !o.cards.some((he) => he.id === s)) {
          const he = {
            id: s,
            label: w.label,
            ...w.look ? { look: w.look } : {},
            ...w.asNote ? { asNote: w.asNote } : {},
            ..._.length ? { lines: _ } : {}
          }, be = vn(o, w.laneId, he, y);
          be && (o = be, K(o));
        }
        e.announce?.(`${ne(w)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      W || (ue(), e.keepTrade?.(b), e.announce?.(`Someone else took ${ne(w)} off the lanes first.`));
    }), { added: j, answer: pt };
  }
  function Vs(s, a, u) {
    const p = u.map((b) => b.id), w = p.indexOf(a), h = s.cards.find((b) => b.id === a);
    if (w < 0 || !h) return s;
    const m = s.cards.filter((b) => b !== h), y = m.findIndex((b) => p.indexOf(b.id) > w);
    return m.splice(y < 0 ? m.length : y, 0, h), ie({ ...s, cards: m });
  }
  function ea(s) {
    Pe = Pe.then(() => {
      const a = F.get(s);
      if (W || !a) return;
      const u = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(u) : u();
    });
  }
  function ta(s, a) {
    Pe = Pe.then(() => {
      const u = F.get(s);
      W || Z || O || !u?.editor?.startInline || u.editor.startInline({ text: a, caret: "all" });
    });
  }
  function Dt(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function Yr(s, a, u, p) {
    if (!s || typeof s.then != "function") return a();
    const w = s.then((h) => {
      h === !0 ? a() : h === !1 ? u() : h === "taken" && p();
    }, () => u());
    e.holdUntil?.(w);
  }
  function hn(s, a, u, p) {
    if (!n.confirmOverride || Z || S || Ve() || O) return;
    const w = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, h = (z, D) => {
      if (!p) {
        const re = On(z, s, a, D);
        return re && { next: re };
      }
      const j = He(z, [{ ...p.edit, override: !0 }], { actor: { by: D.by, via: "chat" }, now: D.at });
      return "refused" in j ? null : { next: j.workshop, said: j.report.edits.map((re) => re.said).join(" ") };
    }, m = h(o, w);
    if (!m) return;
    const y = o.cards.find((z) => z.id === s), b = o.lanes.find((z) => z.id === a);
    if (!y) return;
    const M = m.next.cards.find((z) => z.id === s)?.override?.sentence ?? u, T = p?.to ?? (p && i?.overrideWords?.(o, p.edit));
    let _;
    const Q = { cardId: s, laneId: a, card: y.label, lane: b?.label ?? "", reason: M, ...T && { to: T } };
    try {
      _ = n.confirmOverride(Q);
    } catch (z) {
      console.error("WORKSHOP: confirmOverride threw", z);
      return;
    }
    Promise.resolve(_).then((z) => {
      if (z !== !0 || W || Z || S || Ve()) return;
      const D = o.cards.find((ue) => ue.id === s), j = D && h(o, { by: J(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!D || !j) {
        e.announce?.(`${D ? ne(D) : "That card"} can't be moved ${T ?? "to " + (b?.label ?? "there")} now.`);
        return;
      }
      o = j.next, K(o), e.announce?.(j.said ?? `${ne(D)} moved to ${b?.label ?? ""} anyway. ${M}`);
      const re = o.cards.find((ue) => ue.id === s)?.laneId ?? a;
      J(n.onChange, qe(o), { cardId: s, laneId: re, override: !0, reason: M, ...p && { edits: [{ ...p.edit, override: !0 }] } });
    }, () => {
    });
  }
  function na(s, a, u) {
    ge(!1), me = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => ge(), 1500) }, K(o, { skip: a.cardId });
    const p = o.lanes.find((w) => w.id === a.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${u ?? "to " + (p?.label ?? "that lane")}. ${a.reason}`), J(n.onRefuse, a);
  }
  function ge(s = !0) {
    me && (clearTimeout(me.timer), me = null, s && !W && et());
  }
  function et() {
    K(U && U.outcome.kind === "candidate" ? U.outcome.next : X?.next ?? S ?? o, { skip: U?.cardId });
  }
  function xo(s, a = !1) {
    const u = o.cards.find((p) => p.id === s)?.label ?? "";
    return a ? u : ee.get(s) || u;
  }
  const tt = /* @__PURE__ */ new Map();
  function Io(s) {
    const a = wi(s), u = new Set(W ? [] : a?.notes ?? []), p = O || Z, w = a && a.after !== "answer" || s.kind === "axis" ? oe().revealDue(s, a?.after, !!B) : Ji(s), h = [];
    for (const y of /* @__PURE__ */ new Set([...tt.keys(), ...u])) {
      const b = e.nodes?.one?.(y);
      if (!b) {
        u.has(y) || tt.delete(y);
        continue;
      }
      const M = u.has(y) ? p ? w ? 1 : 0 : 0.55 : 1, T = tt.get(y) ?? 1;
      M !== T && (b.setNoteOpacity?.(M, { duration: T === 0 && M === 1 && !yn() ? 420 : 0 }), T === 0 && M === 1 && h.push(String(b.options?.text ?? "").trim())), b.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", u.has(y)), u.has(y) ? tt.set(y, M) : tt.delete(y);
    }
    const m = h.filter(Boolean).join(" ");
    m && e.announce?.("Revealed: " + m);
  }
  function Jr(s) {
    const a = ei(s, Ao()), u = new Map(a.map((h) => [h.options.id, h.options]));
    if (O) for (const h of Hn(s).keys()) {
      const m = u.get(se.card(h));
      if (!m) continue;
      const y = ee.get(h);
      if (m.text = xo(h), m.textYAlign = y ? "top" : "middle", m.textXAlign = y ? "left" : "center", !y) {
        m.textOpacity = 0.62;
        continue;
      }
      delete m.textOpacity;
      const b = s.cards.find((be) => be.id === h), M = s.cards.filter((be) => be.laneId === b?.laneId), T = Math.max(13, Math.min(Number(m.fontSize) || 15, ze.writeCardHeight ? 20 : 15)), _ = Number(m.width) || 0, Q = Number(m.height) || 0, z = Math.max(1, Math.floor((_ - 24) / (T * 0.47))), D = y.split(/\s+/).reduce((be, wn) => {
        const $o = be[be.length - 1];
        return $o && ($o + " " + wn).length <= z ? be[be.length - 1] = $o + " " + wn : be.push(wn), be;
      }, []).reduce((be, wn) => be + Math.max(1, Math.ceil(wn.length / z)), 0), j = Math.ceil(D * T * 1.3 + 24);
      if (m.fontSize = T, j <= Q || M[M.length - 1]?.id !== h) continue;
      const re = (be) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(be ?? ""))?.[1] ?? 0);
      m.height = j, m.vectorPath && (m.vectorPath = at(_, j, re(m.vectorPath)));
      const ue = b && u.get(se.column(b.laneId));
      if (!ue) continue;
      const pt = Number(m.yPos) + j + 10, he = Number(ue.yPos);
      pt > he + Number(ue.height) && (ue.height = pt - he, ue.vectorPath && (ue.vectorPath = at(Number(ue.width), ue.height, re(ue.vectorPath))));
    }
    const p = (h, m, y, b = !1) => {
      const M = u.get(se.column(h));
      M && (M.borderColor = m, M.borderWidth = y, delete M.borderStyle);
      const T = b && u.get(se.lane(h));
      T && (T.borderColor = m, T.borderWidth = y);
    }, w = U?.cardId ?? X?.cardId;
    if (we = /* @__PURE__ */ new Map(), w) {
      const h = o.cards.find((b) => b.id === w)?.laneId, m = $i(o, w);
      if (!i || i.laneCues)
        for (const b of m) b.id !== h && (p(b.id, Oi, 2), we.set(b.id, "open"));
      if (i?.laneCues) {
        for (const b of o.lanes) if (!m.includes(b)) {
          const M = u.get(se.column(b.id));
          M && (M.backgroundColor = "#e9e8e2"), we.set(b.id, "closed");
        }
      }
      const y = U ? U.outcome : X?.laneId ? { kind: "candidate", laneId: X.laneId } : null;
      y?.kind === "candidate" && (p(y.laneId, Ci, 3, !0), we.set(y.laneId, "over")), y?.kind === "refused" && (p(y.laneId, qo, 3), we.set(y.laneId, "refused"));
    }
    if (ae && !w) {
      for (const h of ae.open) h !== ae.laneId && (p(h, Oi, 2), we.set(h, "open"));
      ae.laneId && !ae.refusal && (p(ae.laneId, Ci, 3, !0), we.set(ae.laneId, "over")), ae.laneId && ae.refusal && (p(ae.laneId, qo, 3), we.set(ae.laneId, "refused"));
    }
    if (X?.laneId === null && X.spot) {
      const h = u.get(se.card(X.cardId));
      h && (h.xPos = X.spot.x, h.yPos = X.spot.y);
    }
    if (me) {
      we.set(me.laneId, "refused"), p(me.laneId, qo, 3, !0);
      const h = u.get(se.caption(me.laneId));
      if (h && (h.text = me.reason, h.foregroundColor = "#b42318", !i)) {
        const m = u.get(se.column(me.laneId));
        m && (h.xPos = m.xPos + 6, h.width = m.width - 12, h.height = 30, h.vectorPath = at(h.width, 30, 0), h.backgroundColor = "transparent");
      }
    }
    if (St = /* @__PURE__ */ new Set(), S && s === S) {
      const h = (y, b) => JSON.stringify(y) === JSON.stringify(b), m = (y) => {
        const b = u.get(y);
        b && (b.borderStyle = "dashed", b.borderColor = Al, b.borderWidth = 2, St.add(xe(y)));
      };
      for (const y of s.cards) h(y, o.cards.find((b) => b.id === y.id)) || m(se.card(y.id));
      for (const y of s.lanes) h(y, o.lanes.find((b) => b.id === y.id)) || m(se.lane(y.id));
    }
    for (const h of a) {
      h.options.id = xe(h.options.id);
      for (const m of h.relationships.associations)
        m.parentId = xe(m.parentId), m.childId = xe(m.childId);
    }
    return a;
  }
  function Ao() {
    return U || X ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function K(s, a = {}) {
    if (W) return;
    ze = a.layout ?? le, zt = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const u = Jr(s), p = [];
    for (const { options: h } of u) {
      const m = h.id;
      if (F.has(m)) continue;
      const y = en.get(m);
      en.delete(m);
      const b = y && a.animate !== !1 && !yn() ? { ...h, xPos: y.x, yPos: y.y } : h, M = e.nodes.add(nl(b));
      F.set(m, M), Ae.set(m, { ...b }), M.ready && p.push(M.ready.then(() => {
        if (F.get(m) !== M) return;
        M.applyGovernance?.(), $r(m) && M.toBack?.(!1), Oe(m)?.kind === "handle" && M.svgGroup?.front?.();
        const T = ti(zt?.model ?? s, m);
        T && M.svgGroup?.node?.setAttribute("aria-label", T);
      }).catch(() => {
      }));
    }
    const w = zt;
    Pe = Promise.all([Pe, ...p]).then(() => {
      W || zt !== w || oa(Jr(w.model), w);
    }).catch((h) => console.warn("WORKSHOP: could not draw the workshop", h));
  }
  function oa(s, a) {
    const u = new Set(s.map((w) => w.options.id)), p = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [h, m] of [...F]) {
        if (u.has(h)) continue;
        for (const [b, M] of [...Le])
          M.parentId !== h && M.childId !== h || (M.parent.relationships?.removeAssociation(b), Le.delete(b));
        e.deselectNode?.(m), m.editor?.cancelInline?.(), F.delete(h), Ae.delete(h);
        const y = Se.get(h);
        y && (Se.delete(h), Ue.delete(y)), e.nodes.remove(h);
      }
      for (const { options: h } of s) {
        const m = h.id, y = F.get(m);
        if (!y?.svgGroup) continue;
        const b = Ae.get(m) ?? {}, M = y.editor?.isInlineEditing?.();
        (h.fontSize !== b.fontSize || h.foregroundColor !== b.foregroundColor || h.fontWeight !== b.fontWeight || h.textOpacity !== b.textOpacity || h.textYAlign !== b.textYAlign || h.textXAlign !== b.textXAlign) && (y.options.fontSize = h.fontSize, y.options.fontColor = h.foregroundColor, y.options.fontWeight = h.fontWeight, h.textOpacity !== b.textOpacity && (y.options.textOpacity = h.textOpacity ?? 1), h.textYAlign !== b.textYAlign && (y.options.textYAlign = h.textYAlign), h.textXAlign !== b.textXAlign && (y.options.textXAlign = h.textXAlign ?? "center"), y.applyTextStyle?.()), (h.width !== b.width || h.height !== b.height) && (h.vectorPath ? (y.options.width = h.width, y.options.height = h.height, y.setShape?.(y.options.shape, h.vectorPath), $r(m) && y.toBack?.(!1)) : y.setSize?.(h.width, h.height)), h.text !== b.text && !M && y.setText?.(h.text), h.backgroundColor !== b.backgroundColor && y.setColors?.(h.backgroundColor), (h.borderColor !== b.borderColor || h.borderWidth !== b.borderWidth || h.borderStyle !== b.borderStyle) && (y.options.borderColor = h.borderColor, y.options.borderWidth = h.borderWidth, y.options.borderStyle = h.borderStyle, y.applyBorder?.());
        const T = h.xPos !== b.xPos || h.yPos !== b.yPos || Math.abs((y.options.x ?? 0) - h.xPos) > 0.5 || Math.abs((y.options.y ?? 0) - h.yPos) > 0.5;
        if (m !== (a.skip && xe(se.card(a.skip))) && m !== (a.grip && xe(a.grip)) && T) {
          const z = a.animate && !yn() ? 180 : 0, D = p.includes(y) ? () => {
            !W && F.get(m) === y && (e.getSelectedNodes?.() ?? []).includes(y) && e.updateSelectionResizeRotate?.();
          } : void 0;
          D && z && p.length === 1 && y.resizeRotate?.disable?.(), y.position(h.xPos, h.yPos, D, void 0, z);
        }
        const _ = ti(a.model, m);
        _ && y.svgGroup.node.getAttribute("aria-label") !== _ && y.svgGroup.node.setAttribute("aria-label", _), St.has(m) ? y.svgGroup.node.setAttribute("data-workshop-proposed", "") : y.svgGroup.node.removeAttribute("data-workshop-proposed"), y.svgGroup.node.toggleAttribute?.("data-workshop-focused", Be), y.svgGroup.node.toggleAttribute?.("data-workshop-draft", N);
        const Q = Oe(m);
        if (Q?.kind === "column") {
          const z = we.get(Q.key);
          z ? y.svgGroup.node.setAttribute("data-workshop-drop", z) : y.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        Q?.kind === "handle" && y.svgGroup.front?.(), Ae.set(m, { ...h });
      }
      const w = /* @__PURE__ */ new Map();
      for (const h of s) for (const m of h.relationships.associations) w.set(m.id, m);
      for (const [h, m] of [...Le])
        w.has(h) && F.get(m.parentId) === m.parent && F.get(m.childId) === m.child || (m.parent.relationships?.removeAssociation(h), Le.delete(h));
      for (const [h, m] of w) {
        if (Le.has(h)) continue;
        const y = F.get(m.parentId), b = F.get(m.childId);
        !y?.relationships || !b?.svgGroup || (y.relationships.addAssociation(b, gn(m)), Le.set(h, { parentId: m.parentId, childId: m.childId, parent: y, child: b }));
      }
      Js(a.model);
    }), ht(a.model), pn = a.model, Co(), Io(a.model), e.notifyNodeChanged?.();
  }
  let pn = null;
  function mn() {
    return !!ze.narrow || ze.lanesPerRow === 1;
  }
  function So() {
    let s;
    try {
      s = ud(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: ze, focused: Be, draft: N, scale: k, tagScale: g, narrow: mn(), room: s };
  }
  function Qr() {
    if (v === 1) return [1, 1];
    const s = To(), a = Math.min(v, nr(s));
    return [a, Math.round(Yn(s, mn() && !N, a) * 20) / 20];
  }
  function Co() {
    if (!f || W) return;
    [k, g] = Qr();
    const s = pn ?? o, a = i ? i.places(s, ze) : Ze(s, { layout: ze }), u = i || s.lanes[0]?.station ? void 0 : a.places;
    let p = null;
    for (const m of F.values()) {
      const y = m.svgGroup?.node;
      y?.parentNode && (!p || y.compareDocumentPosition(p) & 4) && (p = y);
    }
    f.draw({
      board: s,
      scope: r,
      origin: V,
      size: { width: a.width, height: a.height },
      ...So(),
      places: u,
      under: p,
      maxScale: v,
      ...n.onFocusDone && { onDone: () => J(n.onFocusDone) }
    });
    const w = i ? Za(a.parts, a.width, a.height).places : void 0;
    po = { places: u?.map((m) => ({ ...m, ..._s(s, m, ct) })) ?? w, width: a.width, height: a.height }, Bt();
  }
  function ra() {
    return (W ? [] : e.getSelectedNodes?.() ?? []).some((a) => F.get(a.id) === a);
  }
  function Bt() {
    const s = cs, a = pn ?? o;
    if (!!!(s && po && !W && !Z && !N && !L && !S && !O && En !== "off" && (En === "always" || Be || ra()))) {
      Ct?.remove(), Ct = null;
      return;
    }
    let p;
    try {
      p = s.controls(a, po, { scale: Math.min(2, k), finger: mn() });
    } catch {
      p = [];
    }
    Ct ? Ct.update(p, V) : Ct = s.draw(e, r ?? "main", p, {
      origin: V,
      announce: (w) => e.announce?.(w),
      onRuleEdit: (w, h) => {
        if (W || Z || !n.onRuleEdit) return !1;
        const m = J(n.onRuleEdit, w, h);
        return m instanceof Promise ? m.then(Boolean, () => !1) : !!m;
      }
    });
  }
  function ia() {
    const s = e.canvas?.node, a = Qr;
    if ([k, g] = a(), v === 1 || !f || !s || typeof MutationObserver > "u") return;
    let u = null;
    const p = new MutationObserver(() => {
      u && clearTimeout(u), u = setTimeout(() => {
        u = null;
        const [w, h] = a();
        W || w === k && h === g || (k = w, g = h, Co());
      }, 120);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), x = () => {
      p.disconnect(), u && clearTimeout(u);
    };
  }
  let Re = null;
  function Zr(s) {
    const a = Oe(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, je(s)) ?? null : null;
  }
  function Xr() {
    if (I) return i?.cardOfPart?.(o, I.name) ?? null;
    if (U) return U.cardId;
    if (Rn) return Rn;
    const s = W ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && F.get(s[0].id) === s[0] ? Zr(s[0].id) : null;
  }
  let Oo = null;
  function Vr() {
    W || !c || !Re || Xr() !== Oo && ht(Re);
  }
  function ht(s) {
    if (c) {
      Re = s, Oo = Xr();
      const a = o.lanes.map((w) => F.get(xe(se.column(w.id)))?.svgGroup?.node).reduce((w, h) => h && (!w || w.compareDocumentPosition(h) & 4) ? h : w, null), u = e.canvas?.viewbox?.(), p = u && [u.x, u.y, u.width, u.height].every(Number.isFinite) ? { x: u.x - V.x, y: u.y - V.y, width: u.width, height: u.height } : null;
      c.draw(o, s === o ? null : s, {
        origin: V,
        layout: ze,
        above: a,
        view: p,
        announce: (w) => e.announce?.(w),
        focus: Oo,
        boardFocused: Be,
        picked: C,
        onPick: da,
        gripSize: nn,
        release: B,
        earlier: G,
        answering: O,
        clamp: I?.last?.clampedReason ? { name: I.name, text: I.last.clampedReason } : U?.outcome.kind === "candidate" && U.outcome.said ? { name: "card-" + U.cardId, text: U.outcome.said } : !I && Ce ? { name: Ce.name, text: Ce.reason } : null,
        refused: !!I?.last?.refusal || !I && !!Ce,
        onUnlink: (w, h) => {
          if (Z || S || U || I || Ve()) return;
          const m = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: h }, to: { id: w } } : { kind: "unlink_tasks", card: { id: w }, waitsOn: { id: h } }, y = He(o, [m]);
          "refused" in y ? e.announce?.(y.refused.reason) : jn(y.workshop, o.lanes[0]?.station ? { laneId: h } : { cardId: w });
        }
      });
    }
  }
  function nt(s) {
    return { x: s.x - V.x, y: s.y - V.y };
  }
  function Lo(s, a) {
    const u = i?.noteDay?.(o, nt(a), ze);
    return typeof u == "number" && Number.isFinite(u) && (s.day = u), s;
  }
  function Mo(s, a) {
    const u = i?.noteCell?.(o, nt(a), ze);
    return u ? s.cell = u : delete s.cell, s;
  }
  function ot(s) {
    return i ? i.places(s, ze) : { ...Ze(s, { layout: le }), parts: [] };
  }
  function sa(s, a) {
    const u = i.places(s, ze).parts.find((p) => p.name === a);
    return u ? { x: u.x, y: u.y, width: u.width, height: u.height } : void 0;
  }
  function To() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function aa() {
    $n?.(), $n = null, nn = jo(To());
    const s = e.canvas?.node;
    if (!zn() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const u = () => {
      if (a = null, W || !zn()) return;
      if (I || U) {
        a = setTimeout(u, 250);
        return;
      }
      const w = jo(To());
      Math.abs(w - nn) < 2 || (nn = w, K(S ?? o));
    }, p = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(u, 200);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), $n = () => {
      p.disconnect(), a && clearTimeout(a);
    };
  }
  function zn() {
    return !i && !!o.lanes[0]?.station && Be && !Z && !S && !Ve();
  }
  function la(s) {
    const a = ss(s);
    if (!a || !zn()) return null;
    const u = o;
    return (p) => {
      const w = kl(u, p), h = vl(u, a, a.kind === "link" && w === a.from ? null : w);
      return h.next ? { next: h.next } : { next: u, clampedReason: h.refusal, refusal: h.refusal };
    };
  }
  function da(s) {
    if (W || Be) return;
    const a = e.getSelectedNodes?.() ?? [];
    $ = new Set(a.map((h) => h.id)), C = s, a.length && e.clearSelection?.(), Re && ht(Re), jt();
    const [u, p] = s.split(">"), w = (h) => o.lanes.find((m) => m.id === h)?.label ?? h;
    e.announce?.(`Path from ${w(u)} to ${w(p)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function ei(s, a) {
    if (!i) {
      const u = cd(s, { native: !0, origin: V, rows: a, layout: le, style: ct }).nodes;
      return zn() ? [...u, ...ds(o, V, nn)] : u;
    }
    return i.notes(s, ze, V, ct);
  }
  function jn(s, a, u) {
    const p = i ? i.editsBetween(o, s) : xl(o, s);
    if (!p.length) return !1;
    const w = He(o, p);
    return "refused" in w ? (e.announce?.(w.refused.reason), J(n.onRefuse, { ...a, laneId: w.refused.laneId, reason: w.refused.reason }), !1) : (o = w.workshop, K(o, { skip: u }), e.announce?.(w.report.edits.map((h) => h.said).join(" ")), J(n.onChange, qe(o), { ...a, edits: p }), !0);
  }
  function ti(s, a) {
    const u = Oe(a);
    if (u?.kind === "lane" || u?.kind === "caption") {
      if (u.kind === "caption" && s.lanes.some((w) => w.station)) return null;
      const p = s.lanes.find((w) => w.id === u.key);
      return p ? `${p.label}, ${gt(s, p.id)}` : null;
    }
    if (u?.kind === "card") {
      const p = s.cards.find((m) => m.id === u.key), w = p && i?.cardName?.(s, p.id);
      if (w) return w;
      const h = p && s.lanes.find((m) => m.id === p.laneId);
      return p && h ? `${p.label || "Empty card"}, in ${h.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return u?.kind === "handle" ? i ? i.label?.(s, je(a)) ?? null : bl(s, je(a)) : null;
  }
  function Eo(s, a) {
    const u = ei(s).find((p) => p.options.id === a)?.options;
    return u ? { x: u.xPos, y: u.yPos } : null;
  }
  function Mt() {
    (U || I) && e.cancelGovernedDrag?.("host"), U = null, I = null, X && (X = null, J(n.onPreview, null)), ge(!1);
  }
  return {
    toCanvas(s) {
      if (W || Z || Ve() || O) return "This workshop is view-only here.";
      if (!o.cards.some((h) => h.id === s)) return "That card is no longer on the board.";
      const a = Jn(o, s);
      if (a) return a;
      X && ft(), S && (Mt(), S = null, K(o), e.refreshGovernance?.());
      const { width: u } = ot(o), p = F.get(xe(se.card(s)))?.options, w = o.cards.find((h) => h.id === s);
      return Wn(s, rn({
        x: V.x + u + 32,
        y: p?.y ?? V.y,
        width: w?.asNote?.width ?? p?.width ?? 228,
        height: w?.asNote?.height ?? p?.height ?? 76
      })), null;
    },
    get value() {
      return o;
    },
    get origin() {
      return { ...V };
    },
    get layout() {
      return { ...le };
    },
    get bounds() {
      const { width: s, height: a } = ot(o);
      return { x: V.x, y: V.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = ot(o);
      if (!f) return { x: V.x, y: V.y, width: s, height: a };
      const u = or(o, { width: s, height: a }, { ...So(), scale: 1, tagScale: Yn(1, mn() && !N) });
      return { x: V.x + u.x, y: V.y + u.y, width: u.width, height: u.height };
    },
    frameAt(s) {
      const { width: a, height: u } = ot(o);
      if (!f) return { x: V.x, y: V.y, width: a, height: u };
      const p = Math.min(v, nr(s)), w = or(o, { width: a, height: u }, { ...So(), scale: p, tagScale: v === 1 ? 1 : Math.round(Yn(s, mn() && !N, p) * 20) / 20 });
      return { x: V.x + w.x, y: V.y + w.y, width: w.width, height: w.height };
    },
    get focused() {
      return Be;
    },
    setRelease(s) {
      W || (B = s ?? null, Io(pn ?? o), Re && ht(Re));
    },
    setEarlier(s) {
      W || (G = s ?? null, Re && ht(Re));
    },
    setFocused(s) {
      if (W) return;
      const a = Be;
      Be = !!s;
      for (const u of F.values()) u.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", Be);
      a !== Be && (C && (C = null, queueMicrotask(jt)), !i && o.lanes[0]?.station ? (Mt(), aa(), K(S ?? o)) : Re && ht(Re), Co());
    },
    pulse() {
      return !W && !!f?.pulse();
    },
    get written() {
      return Object.fromEntries(ee);
    },
    setControls(s) {
      W || (En = s === "always" || s === "selected" ? s : "off", Bt());
    },
    setLayout(s) {
      if (W) throw new Error("This workshop has been detached.");
      const a = Ti(s);
      i ? i.places(o, a) : Ze(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(le) && (Mt(), le = a, K(S ?? o));
    },
    whenDrawn: () => Pe,
    update(s) {
      if (W) throw new Error("This workshop has been detached.");
      const a = ie(s);
      Mt(), o = a;
      const u = Z;
      Z = A || d(o), K(S ?? o), Z !== u && e.refreshGovernance?.();
    },
    preview(s) {
      if (W) throw new Error("This workshop has been detached.");
      const a = s ? ie(s) : null;
      Mt(), S = a, Bt(), K(S ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const u = o.lanes.find((p) => p.id === s);
      W || !u || (ge(!1), me = { laneId: s, reason: a, timer: setTimeout(() => ge(), 1500) }, et(), e.announce?.(`${u.label}: ${a}`));
    },
    setReadOnly(s) {
      A = !!s;
      const a = A || d(o);
      W || Z === a || (Mt(), Z = a, Bt(), K(S ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!W) {
        Mt(), W = !0, bn.get(e)?.delete(wo), $n?.(), x?.(), f?.destroy(), sr.delete(Er), Ct?.remove(), Ct = null, Ce && clearTimeout(Ce.timer), e.element?.removeEventListener?.("pointerdown", Nr, !0), Ot && clearTimeout(Ot), e.element?.ownerDocument?.removeEventListener?.("pointerup", Rr, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", _r, !0), Bs?.();
        for (const [s, a] of tt) a !== 1 && e.nodes?.one?.(s)?.setNoteOpacity?.(1, { duration: 0 });
        for (const s of tt.keys()) e.nodes?.one?.(s)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        tt.clear(), c && e.element?.removeEventListener?.("pointerover", Pr), e.withPolicyAuthority(() => {
          for (const [s, a] of Ne) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
          for (const [s, a] of Le) a.parent.relationships?.removeAssociation(s);
          for (const [s, a] of F)
            e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
        }), Le.clear(), Ne.clear(), F.clear(), Ae.clear(), Ue.clear(), Se.clear(), Ds(), c?.destroy(), Pn = !1, jt(), e.notifyNodeChanged?.();
      }
    }
  };
}
function qe(e) {
  if (!e.tally && !e.truth) return e;
  const { tally: t, truth: n, ...r } = e;
  return r;
}
function J(e, ...t) {
  try {
    return e?.(...t);
  } catch (n) {
    console.error("WORKSHOP: a host callback threw", n);
    return;
  }
}
function Bo(e, t, n) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && t?.();
  }, () => {
  });
}
function Mi(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function Ol(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function Ti(e) {
  const t = {};
  return e?.lanesPerRow !== void 0 && (t.lanesPerRow = e.lanesPerRow), e?.narrow && (t.narrow = !0), e?.width !== void 0 && (t.width = e.width), e?.laneWidth !== void 0 && (t.laneWidth = e.laneWidth), e?.writeCardHeight !== void 0 && (t.writeCardHeight = e.writeCardHeight), t;
}
function Ll(e) {
  const t = e.nodes?.allNodes ?? [];
  if (!t.length) return { x: 40, y: 40 };
  let n = -1 / 0, r = 1 / 0;
  for (const o of t)
    n = Math.max(n, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(n + 80), y: Math.round(r) };
}
function Ml(e) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s callout is an object.");
  const t = e, n = Object.keys(t).find((i) => i !== "kicker" && i !== "text");
  if (n) throw new Error("A board’s callout does not take " + n + ".");
  const r = (i, d, c) => {
    if (typeof i != "string" || !i.trim() || i.trim().length > d || /[\u0000-\u0008\u000b-\u001f\u007f]/.test(i)) throw new Error(c + " has 1 to " + d + " characters of plain text.");
    return i.replace(/\s+/g, " ").trim();
  }, o = { kicker: r(t.kicker, 24, "A callout’s kicker") };
  return t.text !== void 0 && (o.text = r(t.text, 300, "A callout’s prompt")), o;
}
const Tl = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], mc = (e, t) => oe().axisFraction(e, t);
function fe(e) {
  return Tl.includes(e.kind) ? e.kind : void 0;
}
function Te(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Ge(e, t = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > t)
    throw new Error(`Labels must contain 1 to ${t} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function El(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const t = lo(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function lo(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function Un(e) {
  const t = fe(e);
  return t ? De(t).cards[0] : ws;
}
const co = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function ar(e) {
  if (typeof e != "string" || !co.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function us(e) {
  return e.noteId ?? e.id;
}
function uo(e) {
  const t = lo(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function fs(e) {
  const t = Te(e);
  let n;
  try {
    n = new URL(Ge(t.src, 2048));
  } catch {
    throw new Error("Use a full HTTPS address for the image.");
  }
  if (n.protocol !== "https:" || n.username || n.password || n.href.length > 2048)
    throw new Error("Use an HTTPS image address without sign-in details.");
  return { src: n.href, alt: Ge(t.alt, 240) };
}
function Fe(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const hs = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, $l = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function lr(e) {
  const t = Te(e), n = {}, r = (i) => {
    if (typeof i != "string" || !hs.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, d, c) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < d || i > c) throw new Error("A card size is out of range.");
    return i;
  };
  if (t.backgroundColor !== void 0 && (n.backgroundColor = r(t.backgroundColor)), t.textColor !== void 0 && (n.textColor = r(t.textColor)), t.borderColor !== void 0 && (n.borderColor = r(t.borderColor)), t.fontFamily !== void 0) {
    if (typeof t.fontFamily != "string" || !$l.test(t.fontFamily)) throw new Error("Use a plain type family for a card.");
    n.fontFamily = t.fontFamily;
  }
  return t.fontSize !== void 0 && (n.fontSize = o(t.fontSize, 6, 200)), t.borderWidth !== void 0 && (n.borderWidth = o(t.borderWidth, 0, 20)), Object.keys(n).length ? n : void 0;
}
function ps(e) {
  const t = {};
  for (const [n, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        lr({ [n]: r }) && (t[n] = r);
      } catch {
      }
  return lr(t);
}
function dr(e) {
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
function Ei(e) {
  try {
    return !!oo({ link: e });
  } catch {
    return !1;
  }
}
function oo(e) {
  const t = Te(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = Te(t.image);
    if (!dr(r.src)) throw new Error("A card keeps a picture by its web address only.");
    n.image = { src: r.src };
    for (const o of ["width", "height"]) {
      const i = r[o];
      if (i !== void 0) {
        if (typeof i != "number" || !Number.isFinite(i) || i < 1 || i > 2e4) throw new Error("A picture size is out of range.");
        n.image[o] = i;
      }
    }
  }
  if (t.link !== void 0) {
    const r = Te(t.link), o = r.data;
    if (!(typeof o == "string" ? o.length <= 2048 : !!o && typeof o == "object" && !Array.isArray(o) && JSON.stringify(o).length <= 2048 && Object.values(o).every((d) => typeof d == "string")) || r.type !== void 0 && (typeof r.type != "string" || !/^[A-Za-z]{1,40}$/.test(r.type)) || r.show !== void 0 && typeof r.show != "boolean") throw new Error("A card keeps a link as a note does.");
    n.link = {
      ...r.type !== void 0 ? { type: r.type } : {},
      data: o,
      ...r.show !== void 0 ? { show: r.show } : {}
    };
  }
  if (t.shape !== void 0) {
    if (typeof t.shape != "string" || !/^[a-z]{1,24}$/i.test(t.shape)) throw new Error("A card keeps a shape by its name only.");
    n.shape = t.shape;
  }
  for (const r of ["width", "height"]) {
    const o = t[r];
    if (o !== void 0) {
      if (typeof o != "number" || !Number.isFinite(o) || o < 10 || o > 4e3) throw new Error("A note size is out of range.");
      n[r] = o;
    }
  }
  return Object.keys(n).length ? n : void 0;
}
const Zt = 96, Pl = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, Nl = ["solid", "dashed", "dotted"], Rl = 1e7;
function Xt(e) {
  const t = Te(e);
  if (typeof t.id != "string" || !Pl.test(t.id)) throw new Error("A line needs a short id.");
  const n = { id: t.id, parentId: ar(t.parentId), childId: ar(t.childId) };
  if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, d) => {
    const c = t[o];
    if (c != null) {
      if (typeof c != "number" || !Number.isFinite(c) || c < i || c > d) throw new Error("A line's look is out of range.");
      n[o] = c;
    }
  };
  if (t.lineColor !== void 0 && t.lineColor !== null) {
    if (typeof t.lineColor != "string" || !hs.test(t.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    n.lineColor = t.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), t.lineDash !== void 0 && t.lineDash !== null) {
    if (!Nl.includes(t.lineDash)) throw new Error("A line is solid, dashed or dotted.");
    n.lineDash = t.lineDash;
  }
  if (t.lineType !== void 0 && t.lineType !== null) {
    if (typeof t.lineType != "string" || !/^[a-z]{1,24}$/i.test(t.lineType)) throw new Error("A line keeps its kind by its name only.");
    n.lineType = t.lineType;
  }
  if (t.lineCurveType !== void 0 && t.lineCurveType !== null) {
    if (t.lineCurveType !== "cubic" && t.lineCurveType !== "quadratic") throw new Error("A line curves cubic or quadratic.");
    n.lineCurveType = t.lineCurveType;
  }
  if (t.lineEffect !== void 0 && t.lineEffect !== null && t.lineEffect !== "") {
    if (typeof t.lineEffect != "string" || !/^[a-z-]{1,24}$/i.test(t.lineEffect)) throw new Error("A line keeps its effect by its name only.");
    n.lineEffect = t.lineEffect;
  }
  for (const o of ["showParentArrow", "showChildArrow"])
    if (!(t[o] === void 0 || t[o] === null)) {
      if (typeof t[o] != "boolean") throw new Error("A line's arrows are on or off.");
      n[o] = t[o];
    }
  if (t.label !== void 0 && t.label !== null && t.label !== "") {
    if (typeof t.label != "string" || t.label.length > 200 || /[<>\u0000-\u001f]/.test(t.label)) throw new Error("A line's label is plain words, up to 200 characters.");
    n.label = t.label;
  }
  if (t.targetPoint !== void 0 && t.targetPoint !== null) {
    const o = Te(t.targetPoint), i = (d) => typeof d == "number" && Number.isFinite(d) && Math.abs(d) <= Rl;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((d) => d !== "x" && d !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const d = Te(i), c = (f) => typeof f == "number" && Number.isFinite(f) && f >= 0 && f <= 1;
    if (!c(d.x) || !c(d.y) || Object.keys(d).some((f) => f !== "x" && f !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: d.x, y: d.y };
  }
  return n;
}
function _l(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(Xt).map((r) => ms(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (yt(n.map((r) => r.id), "line ID"), n.length > Zt) throw new Error(`A workshop holds up to ${Zt} lines.`);
  return n;
}
function ms(e, t) {
  if (!e.targetPoint || !t.has(e.childId)) return e;
  const { targetPoint: n, ...r } = e;
  return r;
}
function yt(e, t) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${t}.`);
}
function Ar({ lanes: e, presentationOrder: t }) {
  if (t === void 0) return e.slice();
  if (!Array.isArray(t) || t.length !== e.length || new Set(t).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(t, (n) => {
    const r = e.find((o) => o.id === n);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function Wl(e) {
  return (e.signals ?? []).map((t) => {
    const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
    return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
  });
}
const Jt = (e) => "lane-" + e, lt = (e) => "card-" + e, ro = (e) => "image-" + e;
function wc(e, t = {}) {
  const n = Wl(e), r = se.of(t.scope);
  return Ar(e).map((o) => {
    const i = e.cards.filter((f) => f.laneId === o.id), d = n.filter((f) => f.laneId === o.id), c = [r.lane(o.id)];
    return o.station?.image && c.push(r.image(o.id)), { lane: o, cards: i, signals: d, nodeIds: [...c, ...i.map((f) => r.card(f.id))] };
  });
}
const Sr = 5, ws = 24, io = 3;
function zl(e, t, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (d, c) => typeof d == "string" && d.trim().length > 0 && d.length <= c && !/[\u0000-\u001f\u007f<>]/.test(d), i = r.was === void 0 ? void 0 : jl(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !t.includes(r.from) || r.from === n && !i || Object.keys(r).some((d) => !["by", "at", "sentence", "from", "was"].includes(d)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function jl(e) {
  const t = () => new Error("A move made anyway says what it changed as it was before.");
  if (!e || typeof e != "object" || Array.isArray(e)) throw t();
  const n = e, r = Object.keys(n);
  if (!r.length || r.some((i) => !["lag", "duration", "parentId"].includes(i))) throw t();
  const o = {};
  for (const i of ["lag", "duration"]) {
    if (n[i] === void 0) continue;
    const d = n[i];
    if (typeof d != "number" || !Number.isInteger(d) || Math.abs(d) > 1e3) throw t();
    o[i] = d;
  }
  if (n.parentId !== void 0) {
    if (n.parentId !== null && (typeof n.parentId != "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(n.parentId))) throw t();
    o.parentId = n.parentId;
  }
  return o;
}
function ie(e) {
  const t = Te(e);
  if (t.version !== 1) throw new Error("Unsupported workshop version.");
  if (t.kind !== void 0 && t.kind !== "release-plan" && !fe(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = fe(t), o = r ? De(r) : void 0, i = { id: Fe }, d = Ge(t.title, 120), c = t.quiz !== void 0 && t.quiz !== null, f = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((L) => L?.kind === "write"), k = c && Array.isArray(t.lanes) && t.lanes.some((L) => L?.station !== void 0);
  if (!Array.isArray(t.lanes) || t.lanes.length < (f ? 1 : 2) || t.lanes.length > (k ? ai.slots + 1 : Sr + (c ? 1 : 0)))
    throw new Error(c ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const g = o?.cards ?? [ws, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > g[0]) throw new Error(g[1]);
  const x = t.lanes.map((L) => {
    const l = Te(L), v = { id: Fe(l.id), label: Ge(l.label) };
    if (l.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (l.capacity !== void 0) {
      const A = n ? 576 : 24;
      if (typeof l.capacity != "number" || !Number.isInteger(l.capacity) || l.capacity < 1 || l.capacity > A)
        throw new Error(`Lane capacity must be a whole number from 1 to ${A}.`);
      v.capacity = l.capacity;
    }
    if (o?.readLane?.(l, v, i), l.station !== void 0) {
      const A = Te(l.station), O = k ? ai.columns : io, E = (G, R = io) => {
        if (typeof G != "number" || !Number.isInteger(G) || G < 0 || G >= R)
          throw new Error("Use map coordinates from 0 to " + (R - 1) + ".");
        return G;
      };
      if (!Array.isArray(A.next) || A.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const B = A.next.map(Fe);
      yt(B, "onward stop"), v.station = { column: E(A.column, O), row: E(A.row), next: B, outcome: Ge(A.outcome, 160) }, A.image !== void 0 && (v.station.image = fs(A.image));
    }
    return v;
  }), C = x.map((L) => L.id);
  yt(C, "lane ID");
  const $ = t.weigh === void 0 ? void 0 : ql(t.weigh, C, !!(n || r || t.experience !== void 0 || x.some((L) => L.station)));
  if (r && x.some((L) => L.station)) throw new Error("A business board has no map stations.");
  if ((n || x.some((L) => L.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (x.some((L) => L.station) && t.cards.every((L) => L?.free === !0))
    throw new Error("A map needs at least one token.");
  if (x.some((L) => L.station)) {
    if (!x.every((L) => L.station)) throw new Error("Give every station on the map a position.");
    yt(x.map((L) => L.station.column + "," + L.station.row), "map position");
    for (const L of x)
      if (L.station.next.some((l) => l === L.id || !C.includes(l))) throw new Error("Connect each stop to another station on this map.");
  }
  const I = t.cards.map((L) => {
    const l = Te(L), v = { id: Fe(l.id), label: r ? Ge(l.label) : El(l.label), laneId: Fe(l.laneId) };
    if (!C.includes(v.laneId)) throw new Error("Card refers to an unknown lane.");
    if (l.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      v.override = zl(l.override, C, v.laneId);
    }
    if (l.allowedLaneIds !== void 0) {
      if (!Array.isArray(l.allowedLaneIds) || l.allowedLaneIds.length > x.length) throw new Error("Invalid allowed lanes.");
      if (v.allowedLaneIds = l.allowedLaneIds.map(Fe), yt(v.allowedLaneIds, "allowed lane"), !v.allowedLaneIds.includes(v.laneId) && !v.override || !v.allowedLaneIds.every((A) => C.includes(A)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (l.look !== void 0) {
      const A = lr(l.look);
      A && (v.look = A);
    }
    if (l.asNote !== void 0) {
      const A = oo(l.asNote);
      A && (v.asNote = A);
    }
    if (l.noteId !== void 0 && l.noteId !== v.id && (v.noteId = ar(l.noteId)), l.free !== void 0) {
      if (l.free !== !0 || !x.some((A) => A.station)) throw new Error("Only a map’s cards can be free of its paths.");
      v.free = !0;
    }
    if (o?.readCard(l, v, i), !r && t.rank !== void 0 && t.rank !== null && l.order !== void 0 && (v.order = oe().readRankKey(l.order)), $ && l.points !== void 0 && (v.points = Dl(l.points)), n) {
      if (typeof l.points != "number" || !Number.isInteger(l.points) || l.points < 1 || l.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (v.points = l.points, l.dependsOn !== void 0) {
        if (!Array.isArray(l.dependsOn) || l.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        v.dependsOn = l.dependsOn.map(Fe), yt(v.dependsOn, "dependency");
      }
    }
    return v;
  });
  yt(I.map((L) => L.id), "card ID");
  const S = { version: 1, title: d, lanes: x, cards: I };
  if ($ && (S.weigh = $), t.experience !== void 0) {
    const L = Te(t.experience);
    if (L.version !== 1 || L.kind !== "customer-interviews" && L.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    S.experience = { version: 1, kind: L.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    S.signals = t.signals.map((L) => {
      const l = Te(L), v = Fe(l.cardId), A = Fe(l.laneId);
      if (!I.some((O) => O.id === v) || !C.includes(A))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Fe(l.id),
        label: Ge(l.label),
        cardId: v,
        laneId: A,
        whenPresent: Ge(l.whenPresent, 160),
        whenAbsent: Ge(l.whenAbsent, 160)
      };
    }), yt(S.signals.map((L) => L.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const L = _l(t.lines, new Set(I.map((l) => l.id)));
    L.length && (S.lines = L);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    S.presentationOrder = Ar({ lanes: x, presentationOrder: t.presentationOrder }).map((L) => L.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    const L = r === "nest" && t.nest?.layout === "tree";
    if (n || r && !L || t.experience !== void 0) throw new Error("Only a board of plain columns can be a knowledge check.");
    S.quiz = _a(t.quiz, C, I.map((l) => l.id));
  }
  if (t.rank !== void 0 && t.rank !== null && (S.rank = oe().readRank(t.rank, C, S.quiz?.tray, !!(n || r || t.experience !== void 0 || x.some((L) => L.station)))), S.quiz?.questions.some((L) => L.lanes.length < 2) && !S.rank && r !== "nest")
    throw new Error("Question " + (S.quiz.questions.findIndex((L) => L.lanes.length < 2) + 1) + " has 2 to 5 columns to answer in.");
  if (t.truth !== void 0 && t.truth !== null && (S.truth = oe().readTruth(t.truth, S)), t.tally !== void 0 && t.tally !== null) {
    const L = S.rank && t.tally.as === "rank";
    S.tally = L ? oe().readRankTally(t.tally, I.map((l) => l.id)) : Yi(t.tally, C);
  }
  const N = Ml(t.callout);
  if (N && (S.callout = N), t.behaviour !== void 0) {
    const L = r === "nest" && t.nest && typeof t.nest == "object" ? { nest: { layout: t.nest.layout } } : {};
    S.behaviour = _e().validate(t.behaviour, { ...S, ...L, kind: t.kind });
  }
  if (t.appearance !== void 0) {
    const L = ua(t.appearance, fa({ lanes: x, kind: t.kind, nest: t.nest }));
    L && (S.appearance = L);
  }
  if (S.rank?.top !== void 0 && oe().checkRankTop(S), n)
    return S.kind = "release-plan", ma(S), S;
  if (r && o) {
    S.kind = r, o.readBoard(t, S, i);
    const L = o.validate(S);
    if (L) throw new Error(L);
    return S;
  }
  for (const L of x)
    if (dt({ cards: I.filter((l) => !l.override) }, L.id) > (L.capacity ?? 1 / 0))
      throw new Error(`Lane "${L.label}" exceeds its capacity.`);
  return S;
}
function dt(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function ql(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = Te(e), o = (d) => {
    const c = Fe(d);
    if (!t.includes(c)) throw new Error("A board weighs two of its own columns.");
    return c;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function Dl(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > An) throw new Error("A card weighs from 1 to " + An + ".");
  return e;
}
const gs = 65536;
function gc(e) {
  const t = JSON.stringify(ie(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > gs) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function yc(e) {
  if (e.length > gs) throw new Error("This workshop is too large to open from a link.");
  const t = new URLSearchParams(e.slice(1)), n = t.get("model");
  if (!e.startsWith("#") || !n || Array.from(t.keys()).length !== 1)
    throw new Error("This link needs one workshop model.");
  let r;
  try {
    r = JSON.parse(n);
  } catch {
    throw new Error("This link contains unreadable workshop data.");
  }
  return ie(r);
}
function Cr(e, t, n) {
  const r = fe(e);
  return r ? De(r).planMove(e, t, n) : void 0;
}
function so(e, t) {
  if (fe(e)) return e.lanes.filter((r) => Cr(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => Ln(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : n && Hi(e, t) ? e.lanes.filter((r) => r.id === t.laneId || dt(e, r.id) < (r.capacity ?? 1 / 0)) : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && dt(e, r.id) < (r.capacity ?? 1 / 0));
}
function cr(e, t, n) {
  const r = e.cards.find((d) => d.id === t), o = Cr(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const d = Ln(e, r, n);
    if (!d) throw new Error("Move is unavailable.");
    return d;
  }
  if (!r || !so(e, r).some((d) => d.id === n)) throw new Error("Move is unavailable.");
  if (r.laneId === n) return e;
  const i = { ...e, cards: e.cards.map((d) => d === r ? fo({ ...r, laneId: n }) : d) };
  return e.rank?.lane === n ? oe().rankPlace(i, t, 1 / 0) : e.rank?.lane === r.laneId ? oe().rankRemove(i, t, n) : i;
}
function Bl(e, t, n) {
  if (!t.cards.find((c) => c.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((c) => c.id === n ? fo(c) : c) };
  let i = !1;
  try {
    ie(o);
  } catch {
    i = !0;
  }
  const d = fe(e);
  return !i && d && (i = De(d).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in _e().check(e, o)), i ? t : o;
}
function fo(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function xt(e, t, n) {
  const r = Or(e, t, n);
  if (!r || r === e) return r;
  const o = Bl(e, r, t);
  return e.behaviour && "refused" in _e().check(e, o) ? null : o;
}
function Fl(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function kc(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Hl(e, t) {
  if (!t.override) return !1;
  const n = e.cards.find((r) => r.id === t.id)?.override;
  return !n || JSON.stringify(n) !== JSON.stringify(t.override);
}
function bc(e, t) {
  const n = e.cards.find((o) => o.id === t.id)?.override;
  if (!n || t.override) return !1;
  const r = n.was ?? {};
  return t.laneId === n.from && (r.lag === void 0 || (t.lag ?? 0) === r.lag) && (r.duration === void 0 || t.duration === r.duration) && (r.parentId === void 0 || (t.parentId ?? null) === r.parentId);
}
function vc(e, t) {
  return e.cards.some((n) => n.laneId === t && n.override !== void 0);
}
function xc(e, t, n) {
  const r = e.cards.find((o) => o.id === t);
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || xt(e, t, n) || On(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : st(e, t, n) ?? "That move is not available.";
}
function ys(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Gl(e, t, n, r) {
  return { ...ys(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function On(e, t, n, r) {
  const o = e.cards.find((k) => k.id === t);
  if (!o || o.laneId === n || !e.lanes.some((k) => k.id === n) || !Fl(e) || xt(e, t, n)) return null;
  const i = st(e, t, n) ?? "That move is not available.", d = Or(e, t, n), c = d && d !== e ? d : fe(e) ? { ...e, cards: [...e.cards.filter((k) => k.id !== t), o] } : e, f = Gl(o, i, r);
  try {
    return ie({ ...c, cards: c.cards.map((k) => k.id === t ? { ...fo(k), laneId: n, override: f } : k) });
  } catch {
    return null;
  }
}
function Ic(e, t, n) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
  const o = t.cards.map((i) => {
    const d = r.get(i.id), c = fo(i);
    if (!d) return c;
    const f = d.laneId !== i.laneId, k = (d.lag ?? 0) !== (i.lag ?? 0) || d.duration !== i.duration || (d.parentId ?? null) !== (i.parentId ?? null);
    if (!f && !k) return d.override ? { ...c, override: d.override } : c;
    if (!i.override) return c;
    if (f && !k) {
      const I = On(e, i.id, i.laneId, n)?.cards.find((S) => S.id === i.id)?.override;
      return I ? { ...c, override: I } : c;
    }
    const g = e.kind === "launch-plan" || e.kind === "hiring-plan", x = fe(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : g ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...f ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!x.length) return c;
    const C = He(e, x, { actor: { by: ys(n).by, via: "chat" }, now: n.at }), $ = "refused" in C ? void 0 : C.workshop.cards.find((I) => I.id === i.id);
    return $?.override && $.laneId === i.laneId && ($.lag ?? 0) === (i.lag ?? 0) && $.duration === i.duration && ($.parentId ?? null) === (i.parentId ?? null) ? { ...c, override: $.override } : c;
  });
  return { ...t, cards: o };
}
const Ul = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function ur(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + Ul[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function Or(e, t, n) {
  const r = e.cards.find((d) => d.id === t);
  if (!r || !e.lanes.some((d) => d.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return Ln(e, r, n);
  const o = Cr(e, t, n);
  if (o !== void 0) return o;
  const i = hd(e, t, n);
  return i || (n === "prototype" && Wt(e) === "customer-interviews" ? null : so(e, r).some((d) => d.id === n) ? cr(e, t, n) : null);
}
function $i(e, t) {
  return e.lanes.filter((n) => xt(e, t, n.id) !== null);
}
function st(e, t, n) {
  const r = Or(e, t, n);
  if (r !== null) {
    const x = r === e || !e.behaviour ? null : _e().check(e, r);
    return x && "refused" in x ? x.refused.sentence : null;
  }
  const o = e.cards.find((x) => x.id === t), i = e.lanes.find((x) => x.id === n);
  if (!o || !i) return "That move is not available.";
  const d = fe(e), c = d && De(d).refusal;
  if (c) return c(e, t, n);
  const f = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return f;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return f;
    const x = Rt(e, n), C = { ...e, lanes: e.lanes.map((I) => I === i ? { id: i.id, label: i.label } : I) }, $ = Ln(C, o, n);
    return $ ? `Needs ${Rt($, n) - x} points. It already holds ${x} of ${i.capacity} points.` : f;
  }
  const k = e.lanes.find((x) => x.id === o.laneId);
  if (k?.station && !Hi(e, o) && !k.station.next.includes(n)) return `${i.label} can't be reached from ${k.label}.`;
  const g = dt(e, n);
  if (i.capacity !== void 0 && g >= i.capacity && !(k?.station && o.free)) {
    const x = k?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${g} of ${i.capacity} ${x}.`;
  }
  return f;
}
function Fo(e) {
  return !0;
}
function Kl(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !Wt(e);
}
function Yl(e) {
  const t = Wt(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Jl(e) {
  const t = lo(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const Ql = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function Vt(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && Ql.test(t) && !n.has(t) ? t : Mn(e, "card");
}
function Et(e, t, n) {
  const r = e.lanes.find((c) => c.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = Yl(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= Un(e) ? `This board is at its size limit of ${Un(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Is(e, t, n) ? null : st(xs(e, t, n), Vt(e, n.id), t);
  if (fe(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const c = As(e, t, n);
    return typeof c == "string" ? c : Pi(e, c);
  }
  if (e.cards.length >= Un(e)) return `This board is at its size limit of ${Un(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((c) => c.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const d = dt(e, t);
  if (r.capacity !== void 0 && !i && d >= r.capacity) return `It already holds ${d} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const c = bs(n.lines);
    if (!c) return "A line of this note can't be joined to a card.";
    const f = new Set((e.lines ?? []).map((k) => k.id));
    if ((e.lines?.length ?? 0) + c.filter((k) => !f.has(k.id)).length > Zt)
      return `A workshop holds up to ${Zt} lines.`;
  }
  return Pi(e, { ...e, cards: [...e.cards, { id: Vt(e, n.id), label: uo(Lr(n) || _t(e)), laneId: t }] });
}
function Pi(e, t) {
  if (!e.behaviour) return null;
  const n = _e().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function ks(e) {
  try {
    return e && typeof e == "object" ? ps(e) : void 0;
  } catch {
    return;
  }
}
function fr(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      oo({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? oo(t) : void 0;
}
function bs(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = Xt(r);
    } catch {
      const i = (c) => {
        const { id: f, parentId: k, childId: g, targetPoint: x } = Te(r);
        return Xt({ id: f, parentId: k, childId: g, ...c ? { targetPoint: x } : {} });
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
    n.push(o);
  }
  return n;
}
function ho(e, t, n) {
  return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function Ht(e, t, n) {
  return e && e.map((r) => ho(r, t, n));
}
function vs(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function vn(e, t, n, r) {
  if (Et(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return Is(e, t, n, r);
  if (fe(e)) {
    const N = As(e, t, n), L = N.cards[N.cards.length - 1], l = r === void 0 ? -1 : e.cards.findIndex((v) => v.id === r && v.laneId === t);
    return l < 0 ? N : { ...N, cards: [...e.cards.slice(0, l), L, ...e.cards.slice(l)] };
  }
  const o = ks(n.look), i = Lr(n), d = i || _t(e);
  let c = fr(n.asNote);
  i || (c = { ...c, text: "" }), d.length > 80 && c?.text === void 0 && d.length <= 4e3 && (c = { ...c, text: d });
  const f = Vt(e, n.id), k = f !== n.id && typeof n.id == "string" && co.test(n.id) ? n.id : void 0, g = e.lanes.some((N) => N.station), x = e.weigh && !c?.text ? Va(d) : void 0, C = {
    id: f,
    label: uo(x?.weight ? x.label : d),
    laneId: t,
    ...x?.weight ? { points: x.weight } : {},
    ...o ? { look: o } : {},
    ...c ? { asNote: c } : {},
    ...k ? { noteId: k } : {},
    ...g ? { free: !0 } : {}
  }, $ = r === void 0 ? -1 : e.cards.findIndex((N) => N.id === r && N.laneId === t), I = $ < 0 ? [...e.cards, C] : [...e.cards.slice(0, $), C, ...e.cards.slice($)], S = n.lines === void 0 ? void 0 : vs(e, bs(n.lines).map((N) => ho(N, n.id, C.id)));
  return ie({ ...e, cards: I, ...S ? { lines: S } : {} });
}
function xs(e, t, n, r) {
  const { label: o, points: i } = Jl(typeof n.label == "string" ? n.label : ""), d = Vt(e, n.id), c = d !== n.id && typeof n.id == "string" && co.test(n.id) ? n.id : void 0, f = { id: d, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...c ? { noteId: c } : {} }, k = r === void 0 ? -1 : e.cards.findIndex((g) => g.id === r && g.laneId === t);
  return { ...e, cards: k < 0 ? [...e.cards, f] : [...e.cards.slice(0, k), f, ...e.cards.slice(k)] };
}
function Is(e, t, n, r) {
  const o = xs(e, t, n, r), i = Vt(e, n.id), d = o.cards.find((f) => f.id === i);
  if (d.laneId === t) return ie(o);
  const c = Ln(o, d, t);
  return c ? ie(c) : null;
}
function As(e, t, n) {
  const r = Lr(n), o = De(fe(e)).fromNote(e, r, _t(e, n.under), n);
  if (typeof o == "string") return o;
  const i = He(e, [{
    kind: "add_card",
    lane: { id: t },
    ...o,
    ...n.under && { under: { id: n.under } },
    ...n.cell && { row: n.cell.row, col: n.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const d = i.workshop.cards, c = Vt(e, n.id), f = c !== n.id && typeof n.id == "string" && co.test(n.id) ? n.id : void 0, k = ks(n.look), g = r ? fr(n.asNote) : { ...fr(n.asNote), text: "" };
  d[d.length - 1] = {
    ...d[d.length - 1],
    id: c,
    ...f ? { noteId: f } : {},
    ...k ? { look: k } : {},
    ...g ? { asNote: g } : {}
  };
  const x = De(fe(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && x.landNote ? x.landNote(i.workshop, c, n.day) : i.workshop;
}
function Lr(e) {
  return typeof e?.label == "string" ? lo(e.label) : "";
}
function Ni(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === _t(e, t.parentId) || t.label === _t(e)) ? "" : n !== void 0 && n !== "" && uo(n) === t.label ? n : hr(e, t);
}
function Ss(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = ur(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = fe(e), r = ur(t), o = n ? De(n).cardText(e, t) : e.rank ? oe().rankCardText(e, t, t.label) : t.label;
  return r ? o + `
` + r : o;
}
function hr(e, t) {
  if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
  if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
  const n = fe(e);
  return n ? De(n).noteText(e, t) : t.label;
}
function Jn(e, t) {
  const n = e.cards.find((r) => r.id === t);
  if (!n) return "That card is no longer on the board.";
  if (Wt(e)) return "This card stays on the board.";
  if (e.lanes.some((r) => r.station) && !n.free) return "The token stays on the map.";
  if (e.kind === "release-plan") {
    const r = e.cards.find((o) => o.dependsOn?.includes(t));
    if (r) return `${r.label} depends on ${n.label}, so it stays a card.`;
  }
  if (e.kind === "launch-plan" && e.cards.length === 1) return "A launch plan needs at least one task.";
  if ((e.signals ?? []).some((r) => r.cardId === t)) return `An outcome on this board depends on ${n.label}, so it stays a card.`;
  if (e.cards.some((r) => r.parentId === t)) return `${n.label} has cards under it, so it stays a card. Move them first.`;
  if (n.allowedLaneIds && n.allowedLaneIds.length < e.lanes.length) {
    const r = n.allowedLaneIds.map((i) => e.lanes.find((d) => d.id === i).label), o = r.length > 1 ? r.slice(0, -1).join(", ") + " or " + r.at(-1) : r[0];
    return `${n.label} may only be in ${o}, so it stays a card.`;
  }
  return null;
}
function Ri(e, t, n = Cs(e, t)) {
  if (Jn(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const d = { ...i, dependsOn: i.dependsOn.filter((c) => c !== t) };
    return d.dependsOn.length || delete d.dependsOn, d;
  }), o = e.lines?.map((i) => ho(i, t, n));
  return ie({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function Zl(e, t, n = Cs(e, t)) {
  const r = new Set(e.cards.filter((d) => d.id !== t).map((d) => d.id)), o = (e.lines ?? []).filter((d) => d.parentId === t || d.childId === t).map((d) => ho(d, t, n)), i = (d) => r.has(d.parentId) || r.has(d.childId);
  return { stay: o.filter(i), leave: o.filter((d) => !i(d)) };
}
function Cs(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? us(n) : t;
}
function Ho(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function xn(e, t) {
  if (e.kind) return Xl;
  let n;
  try {
    n = Xt(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = ms(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= Zt ? `A workshop holds up to ${Zt} lines.` : null;
}
const Xl = "Lines join the cards of a lane workshop to notes and to each other.";
function Qn(e, t) {
  return xn(e, t) !== null ? null : ie({ ...e, lines: vs(e, [Xt(t)]) });
}
function _i(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? ie({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function Os(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((d) => d.id));
  let i = `${t}->${n}`;
  for (let d = 2; o.has(i); d++) i = `${t}->${n}~${d}`;
  return Xt({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function Vl(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function Ls(e, t) {
  return Ms(e, t, !1);
}
function gt(e, t) {
  return Ms(e, t, !0);
}
function Ms(e, t, n) {
  const r = e.lanes.find((I) => I.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const I = Rt(e, t);
    return r.capacity ? I + (n ? " of " : " / ") + r.capacity + " points" : I + " points";
  }
  const o = fe(e);
  if (o) return De(o).caption(e, t);
  const i = pd(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const d = e.rank && oe().rankLaneCaption(e, t, e.behaviour ? _e().laneLimit(e, t) : r.capacity, n);
  if (typeof d == "string") return d;
  const c = Fa(e, t, n);
  if (c !== null) return c;
  const f = e.cards.filter((I) => I.laneId === t).length, k = e.behaviour ? _e().laneLimit(e, t) : r.capacity, g = dt(e, t), x = (I) => I + (I === 1 ? " card" : " cards");
  if (n) {
    const I = Wi(e, t) ? ", weighing " + Vo(e, t) : "";
    return k !== void 0 && g !== f ? g + " of " + k + " · " + x(f - g) + I : (k !== void 0 ? f + " of " + k : x(f)) + I;
  }
  const C = k !== void 0 && g !== f ? g + " / " + k + " · +" + (f - g) : k !== void 0 ? f + " / " + k : String(f);
  if (!Wi(e, t)) return C;
  const $ = (e.weigh.for === t ? "+" : "−") + Vo(e, t);
  return k !== void 0 ? C + " · " + $ : $;
}
const Wi = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function ed(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || fe(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? _e().laneLimit(e, t) : n.capacity;
  return r !== void 0 && dt(e, t) >= r;
}
const We = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, Qe = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function Ts(e, t = We, n = 28, r) {
  const { pitch: o, row: i, top: d } = t, c = !!e.lanes[0].station, f = e.lanes.map((x) => e.cards.filter((C) => C.laneId === x.id).length), k = d + Math.max(1, ...r ?? f) * i + 36, g = e.lanes.map((x, C) => ({
    x: c ? x.station.column * (o + n) : C * o,
    y: c ? x.station.row * k : 0
  }));
  return {
    points: g,
    width: Math.max(...g.map((x) => x.x)) + o,
    height: Math.max(...g.map((x, C) => x.y + d + (c ? Math.max(1, f[C]) : f[C] + 1) * i))
  };
}
function Ac() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function Mn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; n.has(t + "-" + r); ) r++;
  return t + "-" + r;
}
function Es(e) {
  const t = ie(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function td(e, t) {
  const n = Es(e), r = Mn(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), ie(n);
}
function nd(e, t, n) {
  const r = Es(e);
  return r.cards.push({
    id: Mn(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), ie(r);
}
function Sc() {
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
function zi(e, t, n) {
  const r = ie(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((g) => g.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= Sr) throw new Error("A map can have up to five stations.");
  const i = Ge(n?.label), d = Ge(n?.outcome, 160), c = Mn(r, "station");
  let f, k = 1 / 0;
  for (let g = 0; g < io; g++)
    for (let x = 0; x < io; x++) {
      if (r.lanes.some(($) => $.station.column === x && $.station.row === g)) continue;
      const C = Math.abs(o.station.column - x) + Math.abs(o.station.row - g);
      C < k && (k = C, f = { column: x, row: g });
    }
  if (!f) throw new Error("There is no free station position.");
  return o.station.next.push(c), r.lanes.push({ id: c, label: i, station: { ...f, next: [], outcome: d, ...n.image === void 0 ? {} : { image: fs(n.image) } } }), r.presentationOrder?.push(c), r;
}
const Cc = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, pr = (e) => "caption-" + e, Yt = (e) => "column-" + e, ji = "rules-board";
function Tn(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function Oc(e, t) {
  const n = Tn(t);
  return n ? n + ":" + e : e;
}
const se = {
  lane: Jt,
  card: lt,
  image: ro,
  caption: pr,
  column: Yt,
  rules: ji,
  of(e) {
    const t = Tn(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(Jt(r)),
      card: (r) => n(lt(r)),
      image: (r) => n(ro(r)),
      caption: (r) => n(pr(r)),
      column: (r) => n(Yt(r)),
      rules: n(ji)
    };
  }
};
function $s(e, t) {
  if (!t) return;
  const n = (r) => t + ":" + r;
  for (const r of e) {
    r.options.id = n(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
  }
}
function Ps(e, t) {
  let n = 2;
  for (; t(`${e}--${n}`); ) n++;
  return `${e}--${n}`;
}
function at(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function qi(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function Di(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((c, f) => c + Math.max(1, Math.ceil(f.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const Ns = 152, mr = Ns + 12, od = 12;
function rd(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function id(e) {
  const t = e?.laneWidth;
  if (t === void 0) return We.pitch;
  if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
  return Math.round(t);
}
function Rs(e) {
  const t = e?.writeCardHeight;
  if (t === void 0) return 0;
  if (typeof t != "number" || !Number.isFinite(t) || t < 76 || t > 600) throw new Error("writeCardHeight must be a number from 76 to 600.");
  return Math.round(t);
}
function Mr(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.behaviour?.rules ?? []) {
    const r = n;
    r.kind === "write" && r.on && typeof r.card == "string" && t.add(r.card);
  }
  return t;
}
function sd(e, t, n, r = Mr(e)) {
  return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - We.height) : 0;
}
function Ze(e, t = {}) {
  const n = ie(e), { row: r, top: o } = We, i = !!n.lanes[0].station, d = i ? We.pitch : id(t.layout), c = i ? 0 : Rs(t.layout), f = Mr(n), k = n.lanes.map((S) => n.cards.filter((N) => N.laneId === S.id).length), g = (S) => Math.max(k[S], (Array.isArray(t.rows) ? t.rows[S] : t.rows) ?? 0), x = !!n.lanes[0].station, C = n.lanes.some((S) => S.station?.image), $ = rd(t.layout, n.lanes.length), I = [];
  if (x) {
    const { points: S } = Ts(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach((N, L) => I.push({
      laneId: N.id,
      x: S[L].x,
      y: S[L].y + (C ? N.station.row * mr : 0),
      width: d,
      height: o + (N.station.image ? mr : 0) + Math.max(1, g(L)) * r,
      column: N.station.column,
      row: N.station.row
    }));
  } else {
    let S = 0;
    for (let N = 0; N < n.lanes.length; N += $) {
      const L = n.lanes.slice(N, N + $), l = o + (Math.max(...L.map((v, A) => g(N + A))) + 1) * r + Math.max(0, ...L.map((v) => sd(n, v.id, c, f)));
      L.forEach((v, A) => I.push({ laneId: v.id, x: A * d, y: S, width: d, height: l, column: A, row: N / $ })), S += l + od;
    }
  }
  return { places: I, width: Math.max(...I.map((S) => S.x + S.width)), height: Math.max(...I.map((S) => S.y + S.height)) };
}
function _s(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? $t.fontSize) - 1), o = Ls(e, t.laneId), i = (t.width ?? We.pitch) - (We.pitch - We.width), d = Math.max(40, Math.ceil(o.length * r * 0.6) + 24);
  if (n.laneNames === "wrap") {
    const { label: k, counter: g } = Ja(t.x, t.y, d, i, pi(r), ld(e, n, i));
    return { label: k, value: g };
  }
  const { label: c, counter: f } = Xi(t.x, t.y, d, i, pi(r), Ya(e));
  return { label: c, value: f };
}
const ad = We.top - 6 - 4;
function ld(e, t, n) {
  const r = t.laneFontSize ?? (t.fontSize ?? $t.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((d) => Qa(d.label, r, o))));
  return i > 1 ? Math.min(ad, Math.ceil(i * r * 1.3 + 10)) : bt;
}
function dd(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: d } = We, c = t.origin ?? { x: 0, y: 0 }, f = !!e.lanes[0].station, { places: k } = Ze(e, t), g = t.style ?? {}, x = g.textColor ?? $t.fontColor, C = g.borderColor ?? $t.borderColor, $ = g.borderWidth ?? $t.borderWidth, I = g.cornerRadius ?? 0, S = g.fontSize ?? $t.fontSize, N = g.laneFontSize ?? S + 2, L = g.captionFontSize ?? Math.max(11, S - 1), l = f ? 0 : Rs(t.layout), v = Mr(e), A = [], O = /* @__PURE__ */ new Map(), E = Object.fromEntries(Object.entries({
    backgroundColor: g.backgroundColor,
    textColor: g.textColor,
    fontFamily: g.fontFamily,
    borderColor: g.borderColor,
    borderWidth: g.borderWidth,
    cornerRadius: g.cornerRadius
  }).filter(([, R]) => R !== void 0));
  E.backgroundColor && !E.borderColor && (E.borderColor = Qi(E.backgroundColor) ?? hi.borderColor);
  const B = (R) => {
    const q = { options: {
      shapeHint: "rectangle",
      vectorPath: at(R.width, R.height, I),
      foregroundColor: x,
      borderColor: C,
      borderWidth: $,
      ...g.fontFamily ? { fontFamily: g.fontFamily } : {},
      ...R
    }, relationships: { associations: [] } };
    return A.push(q), q;
  };
  if (e.lanes.forEach((R, q) => {
    const ee = k[q], Z = c.x + ee.x, W = c.y + ee.y, F = R.station?.image, Ae = f ? n : ee.width, Le = f ? r : Ae - (n - r);
    B({
      id: Yt(R.id),
      text: "",
      name: R.label,
      xPos: Z + 2,
      yPos: W,
      width: Ae - 4,
      height: ee.height,
      vectorPath: at(Ae - 4, ee.height, I ? I + 2 : 0),
      backgroundColor: f ? "#fcf9ed" : qi(Qe[q % Qe.length], 0.6),
      borderColor: f ? "#a8b5aa" : qi(Qe[q % Qe.length], 0.1),
      borderWidth: 1,
      ...f ? { borderStyle: "dashed" } : {}
    });
    const Ue = f ? null : _s(e, ee, g), Se = Ue?.label ?? { x: Z + 8 - c.x, y: W + 6 - c.y, width: Le, height: 58 }, U = f && e.truth ? oe().pipelineCaption(e, R.id) : "", X = mi(U ? R.label + `
` + U : R.label, N, Se.width - 16, Se.height - 8);
    B({
      id: Jt(R.id),
      text: X.text,
      name: R.label,
      xPos: c.x + Se.x,
      yPos: c.y + Se.y,
      width: Se.width,
      height: Se.height,
      backgroundColor: Qe[q % Qe.length],
      fontSize: X.fontSize
    });
    const Ee = f ? "" : Ls(e, R.id), ke = L, ae = Ue?.value ?? { x: Z + 8 - c.x, y: W + 68 - c.y, width: Le, height: 22 };
    B({
      id: pr(R.id),
      text: Ee,
      name: R.label,
      xPos: c.x + ae.x,
      yPos: c.y + ae.y,
      width: ae.width,
      height: ae.height,
      vectorPath: at(ae.width, ae.height, f ? 0 : Math.round(ae.height / 2)),
      backgroundColor: f ? "transparent" : ed(e, R.id) ? Qe[q % Qe.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: ke
    }), F && A.push({ options: {
      id: ro(R.id),
      name: F.alt,
      text: "",
      xPos: Z + 8,
      yPos: W + d,
      width: r,
      height: Ns,
      shapeHint: "rectangle",
      image: F.src,
      borderWidth: 0
    }, relationships: { associations: [] } });
    let Xe = 0;
    e.cards.filter(($e) => $e.laneId === R.id).forEach(($e, en) => {
      const me = Ss(e, $e), Ce = l > i && v.has($e.id), At = f ? r - 20 : Le, Pe = f ? i - 6 : Ce ? l : i, zt = Xe;
      Ce && (Xe += l - i);
      const le = f && !$e.free, ct = !le && !$e.look && !g.card && !g.plainCards ? { ...hi, ...E } : g.card, we = le ? {} : { ...ct, ...$e.look }, St = le ? I : ct?.cornerRadius ?? I, tn = le || $e.look ? void 0 : ct?.effect;
      O.set(lt($e.id), St), B({
        id: lt($e.id),
        text: me,
        name: $e.label,
        xPos: Z + (f ? 18 : 8),
        yPos: W + d + (F ? mr : 0) + en * o + zt,
        width: At,
        height: Pe,
        ...St !== I ? { vectorPath: at(At, Pe, St) } : {},
        backgroundColor: le ? "#ffda75" : we.backgroundColor ?? g.backgroundColor ?? $t.backgroundColor,
        ...we.textColor ? { foregroundColor: we.textColor } : {},
        ...we.fontFamily ? { fontFamily: we.fontFamily } : {},
        ...we.borderColor ? { borderColor: we.borderColor } : {},
        ...we.borderWidth !== void 0 ? { borderWidth: we.borderWidth } : {},
        ...tn ? { filters: { vect: tn } } : {},
        // a roomy write card keeps its words off its edges, as a page has margins
        ...Ce ? { textInset: { left: 0.025, right: 0.025, top: 18 / Pe, bottom: 12 / Pe } } : {},
        fontSize: Di(me, we.fontSize ?? S, At - 16, Pe - 8)
      });
    });
  }), e.appearance) for (const { options: R } of A) {
    const q = ha(e.appearance, R.id, {
      fill: R.backgroundColor,
      line: R.borderColor,
      lineWidth: R.borderWidth,
      fontSize: R.fontSize,
      height: R.height
    });
    if (q.height !== R.height && (R.vectorPath = at(R.width, q.height, O.get(R.id) ?? g.card?.cornerRadius ?? I), q.fontSize = Di(String(R.text ?? ""), q.fontSize ?? S, R.width - 16, q.height - 8)), /^lane-/.test(R.id) && q.fontSize !== R.fontSize && q.fontSize) {
      const ee = mi(String(R.name ?? R.text ?? ""), q.fontSize, R.width - 16, R.height - 8);
      q.fontSize = ee.fontSize, R.text = ee.text;
    }
    Object.assign(
      R,
      { backgroundColor: q.fill, borderColor: q.line, borderWidth: q.lineWidth, fontSize: q.fontSize, height: q.height },
      q.weight && { fontWeight: q.weight },
      q.ink && { foregroundColor: q.ink }
    );
  }
  for (const { options: R } of A) /^caption-/.test(R.id) && !String(R.text ?? "").trim() && (R.backgroundColor = "transparent");
  const G = new Map(A.map((R) => [R.options.id, R]));
  for (const R of e.lanes)
    R.station && (G.get(Yt(R.id)).relationships.associations = R.station.next.map((q) => ({
      id: R.id + "-to-" + q,
      parentId: Yt(R.id),
      childId: Yt(q),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const R of e.cards)
      for (const q of R.dependsOn ?? []) {
        const ee = lt(q), Z = lt(R.id);
        G.get(ee).relationships.associations.push({
          id: `dependency-${q.length}-${q}-${R.id}`,
          parentId: ee,
          childId: Z,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if ($s(A, Tn(t.scope)), t.beside) {
    const R = new Set(t.beside), q = new Set(A.map((W) => W.options.id)), ee = /* @__PURE__ */ new Map();
    for (const W of [...q]) {
      if (!R.has(W)) continue;
      const F = Ps(W, (Ae) => R.has(Ae) || q.has(Ae));
      q.add(F), ee.set(W, F);
    }
    const Z = (W) => ee.get(W) ?? W;
    for (const W of A) {
      W.options.id = Z(W.options.id);
      for (const F of W.relationships.associations)
        F.parentId = Z(F.parentId), F.childId = Z(F.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: A };
}
function Lc(e, t, n = {}) {
  return e.behaviour ? _e().note(e, t, n) : null;
}
function cd(e, t) {
  const n = ie(e), r = Tn(t?.scope);
  if (t?.native) return dd(n, t);
  const { width: o, row: i, height: d, top: c } = We, f = [];
  function k(I, S, N, L, l, v) {
    f.push({ options: {
      id: I,
      text: S,
      name: S,
      xPos: N,
      yPos: L,
      width: o,
      height: l,
      shapeHint: "rectangle",
      backgroundColor: v,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: g } = Ts(n), x = 152, C = x + 12, $ = n.lanes.some((I) => I.station?.image);
  n.lanes.forEach((I, S) => {
    const N = g[S].x, L = g[S].y + ($ ? (I.station?.row ?? 0) * C : 0), l = I.station?.image, v = n.kind === "release-plan" ? I.label + `
` + (I.capacity ? Rt(n, I.id) + " / " + I.capacity + " points" : Rt(n, I.id) + " points") : I.label;
    k(Jt(I.id), v, N, L, c - 12, Qe[S % Qe.length]), l && f.push({ options: {
      id: ro(I.id),
      name: l.alt,
      text: "",
      xPos: N,
      yPos: L + c,
      width: o,
      height: x,
      shapeHint: "rectangle",
      image: l.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((A) => A.laneId === I.id).forEach((A, O) => k(lt(A.id), Ss(n, A), N, L + c + (l ? C : 0) + O * i, d, "#fffdf6"));
  });
  for (const I of n.lanes) {
    if (!I.station) continue;
    const S = f.find((N) => N.options.id === Jt(I.id));
    S.relationships.associations = I.station.next.map((N) => ({ id: I.id + "-to-" + N, parentId: S.options.id, childId: Jt(N), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), S.options.text = I.label + `
` + I.station.outcome, S.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const I = new Map(f.map((S) => [S.options.id, S]));
    for (const S of n.cards)
      for (const N of S.dependsOn ?? []) {
        const L = lt(N), l = lt(S.id);
        I.get(L).relationships.associations.push({
          id: `dependency-${N.length}-${N}-${S.id}`,
          parentId: L,
          childId: l,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return $s(f, r), { options: { name: n.title }, shareId: "", nodes: f };
}
function ud(e, t = {}, n) {
  const r = ie(e), o = t.narrow ? void 0 : t.width;
  if (fe(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: c, height: f } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(c, o ?? 0), height: f };
  }
  const { width: i, height: d } = Ze(r, {});
  return { width: Math.max(Sr * We.pitch, i), height: d };
}
function fd(e, t, n = 1, r = 32) {
  let o = e.x;
  const i = t.filter((d) => [d.x, d.y, d.width, d.height].every(Number.isFinite));
  for (let d = 0; d <= i.length; d++) {
    const c = i.find((f) => o < f.x + f.width + r && o + e.width > f.x - r && e.y < f.y + f.height + r && e.y + e.height > f.y - r);
    if (!c) break;
    o = n > 0 ? c.x + c.width + r : c.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const Mc = {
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
}, wr = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], Tr = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function Tc() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: wr.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: wr.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
  };
}
function Ec() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...Tr.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
    cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function Wt(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...Tr.map((r) => r.id)];
  if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => wr.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return t;
}
function hd(e, t, n) {
  const r = Wt(e), o = e.cards.find((d) => d.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const d = e.cards.find((c) => c.laneId === n);
    if (d) {
      if (!so(e, d).some((c) => c.id === "interviews")) return null;
      i = cr(e, d.id, "interviews");
    }
  }
  return so(i, o).some((d) => d.id === n) ? cr(i, t, n) : null;
}
function pd(e, t) {
  if (Wt(e) !== "experiment-budget") return null;
  const n = Tr.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  wl as CHROME_CHIPS_MAX_SCALE,
  Sn as CHROME_MAX_SCALE,
  hi as DEFAULT_CARD_LOOK,
  $t as DEFAULT_NOTE_STYLE,
  ml as DRAFT_TAG,
  Ua as H,
  bt as L,
  Vd as PLAIN_CARD_FILL,
  Gi as WORKSHOP_BOARD_KINDS,
  Kn as WorkshopReferenceError,
  Ud as a,
  zi as addWorkshopBranch,
  nd as addWorkshopCard,
  td as addWorkshopLane,
  Ad as appearanceChips,
  Id as appearanceEditsBetween,
  fa as appearanceKeys,
  ha as appearanceLook,
  Qt as appearancePalette,
  Zn as appearanceQuadrants,
  jd as applyPlacements,
  He as applyWorkshopEdits,
  pc as attachWorkshop,
  so as availableLanes,
  ja as axisAnswerCards,
  mc as axisFraction,
  Gd as b,
  Lc as behaviourNote,
  mt as blend,
  xi as boardBadgeShapes,
  or as boardChromeBox,
  gl as boardChromeLabel,
  rs as boardChromeLayout,
  vi as boardChromeShapes,
  fc as boardChromeStyles,
  vr as boardLegend,
  Bi as boardPalette,
  Tl as businessBoardKinds,
  fe as businessKind,
  Nt as c,
  el as canHangPanel,
  Qi as cardEdge,
  Tr as channels,
  $a as checkWorkshopReplacement,
  pe as chromeInk,
  nr as chromeScaleAt,
  Yn as chromeTagScaleAt,
  Uo as contrast,
  ka as countWord,
  al as createBoardLayer,
  Ec as createBudgetWorkshop,
  Tc as createInterviewWorkshop,
  Ac as createLaneWorkshop,
  Sc as createWorkshopMap,
  kt as d,
  yc as decodeWorkshopFragment,
  sc as describeFocusDarkroom,
  Ed as describeWorkshopEdits,
  ec as e,
  gc as encodeWorkshopFragment,
  mi as f,
  Hi as freeOfPaths,
  Pd as g,
  Bd as gradeQuiz,
  Jd as gradeResponse,
  ce as h,
  bd as handoffSummary,
  oc as hangGalleryPanel,
  Nd as i,
  Mc as industrialWorkshop,
  ic as initialFocusDarkroom,
  wr as interviews,
  Ia as isPipeline,
  Aa as isRuleEdit,
  Qo as j,
  Gt as k,
  Ya as l,
  Qe as laneColors,
  $d as laterQuestionTypes,
  Ut as layerInk,
  xa as learnModelLoaded,
  tl as learnRuleLimits,
  Pt as listed,
  qn as listeningRoom,
  xd as listeningRoomCaption,
  Go as luminance,
  Dd as m,
  Hd as markQuizResults,
  An as maxCardWeight,
  ws as maxWorkshopCards,
  Zt as maxWorkshopLines,
  Me as mix,
  tc as moonGallery,
  cr as moveWorkshopCard,
  Td as n,
  Md as named,
  Mn as nextWorkshopId,
  Cc as nightTransfer,
  rc as normalizeFocusDarkroom,
  vd as normalizeListeningRoom,
  nc as normalizeMoonGallery,
  gd as normalizeOfflineHandoff,
  Zo as o,
  wd as offlineHandoff,
  ai as pipelineLimits,
  hd as planStartupMove,
  ba as pointing,
  es as printFields,
  Wa as quizAnswerRule,
  wt as quizLimits,
  fi as quizMarkLook,
  Pa as quizQuestionTypes,
  Rd as quizResponseTags,
  Fd as quizScoreText,
  qd as quizStageBoard,
  Za as r,
  _d as readAnswerQuestions,
  ua as readAppearance,
  Ml as readCallout,
  za as readPlacements,
  _a as readQuiz,
  zd as readQuizKey,
  Wd as readQuizKeyEntry,
  Yd as readResponse,
  Kd as readResponseKeyEntry,
  lc as readRevealBody,
  Yi as readTally,
  Zd as readTallyShow,
  dc as readWriteBody,
  ni as readableOn,
  hc as registerRuleControls,
  Ld as registerRulebook,
  Cd as registerWorkshopRules,
  Rt as releaseLoad,
  Sd as releasePlan,
  Kt as renderLayerShapes,
  kd as resolveHandoff,
  Wl as resolveWorkshopSignals,
  Na as responseQuestionTypes,
  ac as revealAfters,
  wi as revealRule,
  cc as revealRuleSentence,
  yd as reviewHandoff,
  at as roundedBox,
  _e as rulebook,
  ga as rulebookLoaded,
  P as said,
  Wt as startupExperienceKind,
  Ji as tallyAnswered,
  Qd as tallyAses,
  Fa as tallyCaption,
  Ba as tallyCounts,
  Da as tallyRule,
  Xd as tallyRuleSentence,
  qa as tallyShows,
  gr as unquoted,
  ie as validateWorkshop,
  ui as w,
  pa as withAppearance,
  eo as workshopBoardKind,
  Tn as workshopBoardScope,
  pd as workshopBudgetResult,
  xt as workshopCandidate,
  Ri as workshopCardAsNote,
  Jn as workshopCardAsNoteRefusal,
  uo as workshopCardLabelOf,
  Zl as workshopCardLines,
  ps as workshopCardLookOf,
  hr as workshopCardNoteText,
  Ni as workshopCardNoteWords,
  Ss as workshopCardText,
  Vi as workshopCardWeight,
  $i as workshopDestinations,
  Jo as workshopEditKinds,
  Ko as workshopFinder,
  fd as workshopFreeSpot,
  Hl as workshopFreshOverride,
  xc as workshopHardLimit,
  kc as workshopHasMarks,
  Ei as workshopKeepsLink,
  dr as workshopKeepsPicture,
  Ls as workshopLaneCaption,
  ed as workshopLaneFull,
  _s as workshopLaneHeader,
  dt as workshopLaneHeld,
  vc as workshopLaneOverridden,
  Ze as workshopLanePlaces,
  gt as workshopLaneSpoken,
  Vo as workshopLaneWeight,
  We as workshopLayout,
  Xa as workshopLean,
  xn as workshopLineRefusal,
  Ho as workshopLinesOf,
  Xl as workshopLinesSentence,
  _t as workshopNewCardName,
  Os as workshopNewLine,
  se as workshopNodeIds,
  vn as workshopNoteCandidate,
  us as workshopNoteIdOf,
  Et as workshopNoteRefusal,
  On as workshopOverrideCandidate,
  ur as workshopOverrideLine,
  Gl as workshopOverrideMark,
  bc as workshopOverrideUndone,
  Ts as workshopPositions,
  Ar as workshopPresentationLanes,
  wc as workshopPresentationScenes,
  Oa as workshopReferences,
  st as workshopRefusal,
  Ht as workshopRenamedLines,
  ud as workshopReserve,
  li as workshopRuleSchema,
  De as workshopRules,
  Od as workshopRulesLoaded,
  Oc as workshopScopedId,
  Bl as workshopShedMark,
  Ic as workshopStampOverrides,
  Ps as workshopStandInId,
  Kl as workshopTakesLines,
  Fo as workshopTakesNotes,
  cd as workshopToSlate,
  Va as workshopWeightOf,
  Qn as workshopWithLine,
  Vl as workshopWithoutCardLines,
  _i as workshopWithoutLine,
  uc as writeRuleSentence,
  Hn as writeRules,
  gi as writtenText
};
