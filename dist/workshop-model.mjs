import { N as zo, D as Nt } from "./NoteDefaults-BjVBa8YH.mjs";
const bd = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function vd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: d, fallback: c } = e, f = (g) => typeof g == "string" && g.trim().length > 0 && g.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(g);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !f(i) || !f(d) || !f(c) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: d.trim(), fallback: c.trim() };
}
function xd(e) {
  return { ...e, stage: "review", choice: null };
}
function Id(e, t) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: t } : e;
}
function Ad(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const Fn = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function Sd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, mix: r, leftLabel: o, rightLabel: i } = e, d = (c) => typeof c == "string" && c.trim().length > 0 && c.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(c);
  return t !== "listening-room" || n !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !d(o) || !d(i) ? null : { kind: t, version: n, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function Cd({ mix: e, leftLabel: t, rightLabel: n }) {
  return e < 0.32 ? t === Fn.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === Fn.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === Fn.leftLabel && n === Fn.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
}
const Vt = {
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
}, to = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, pa = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function ma(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(pa))
    if (n[o] !== void 0) {
      if (!i.includes(n[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = n[o];
    }
  if (n.palette !== void 0 && n.palette !== null) {
    const o = n.palette;
    if (!o || typeof o != "object" || Array.isArray(o)) throw new Error("A board’s palette is its ink, paper and accent.");
    const i = Object.keys(o).find((d) => !["ink", "paper", "accent"].includes(d));
    if (i) throw new Error("A board’s palette does not take " + i + ".");
    for (const d of ["ink", "paper", "accent"]) if (!Sn(o[d])) throw new Error("A board’s palette gives its ink, paper and accent as #rrggbb.");
    r.palette = { ink: o.ink.toLowerCase(), paper: o.paper.toLowerCase(), accent: o.accent.toLowerCase() };
  }
  if (n.lines !== void 0 && typeof n.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (n.lines && (r.lines = !0), n.colors !== void 0) {
    if (!n.colors || typeof n.colors != "object" || Array.isArray(n.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, d] of Object.entries(n.colors))
      if (t.includes(i)) {
        if (typeof d != "string" || !Vt[d]) throw new Error("Use a color such as " + Object.keys(Vt).slice(0, 4).join(", ") + ".");
        o[i] = d;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function wa(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(to) : []];
}
const Sn = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function yt(e, t) {
  if (!Sn(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function $e(e, t, n) {
  if (!Sn(e) || !Sn(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function Zo(e) {
  if (!Sn(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function no(e, t) {
  const [n, r] = [Zo(e), Zo(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function oo(e, ...t) {
  return t.reduce((n, r) => no(r, e) > no(n, e) ? r : n, t[0]);
}
function Ir(e) {
  const t = Zo(e.paper) < 0.18, n = t ? $e(e.paper, e.ink, 0.06) : $e(e.paper, e.accent, 0.05), r = t ? $e(e.paper, e.ink, 0.15) : $e(e.paper, e.accent, 0.15), o = t ? $e(e.ink, "#ffffff", 0.35) : $e(e.paper, "#ffffff", 0.75), i = (d) => {
    const c = oo(d, e.ink, e.paper);
    return no(c, d) >= 4.5 ? c : oo(d, "#111111", "#ffffff");
  };
  return {
    dark: t,
    column: n,
    columnLine: t ? $e(e.paper, e.ink, 0.2) : $e(e.paper, e.accent, 0.3),
    header: r,
    headerInk: i(r),
    headerLine: t ? $e(e.paper, e.ink, 0.3) : $e(e.paper, e.accent, 0.4),
    counter: e.accent,
    counterInk: i(e.accent),
    card: o,
    cardInk: i(o),
    cardLine: $e(o, e.accent, 0.55),
    title: i(e.paper),
    chip: $e(e.paper, e.ink, t ? 0.14 : 0.08),
    chipInk: i($e(e.paper, e.ink, t ? 0.14 : 0.08)),
    kicker: e.accent,
    kickerInk: i(e.accent),
    badge: $e(e.paper, e.ink, t ? 0.18 : 0.04),
    badgeInk: i($e(e.paper, e.ink, t ? 0.18 : 0.04)),
    badgeLine: $e(e.paper, e.accent, 0.5)
  };
}
function ga(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, d] = r, c = { ...n };
  if (o.palette) {
    const g = Ir(o.palette);
    return i === "column" ? Object.assign(c, { fill: g.column, line: g.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(c, { fill: g.header, ink: g.headerInk, line: g.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(d) ? Object.assign(c, { fill: g.counter, ink: g.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(c, { ink: g.title }) : i === "card" && Object.assign(c, { fill: g.card, ink: g.cardInk, line: g.cardLine }), i === "lane" && o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3))), i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
  }
  const f = o.colors?.[d] && Vt[o.colors[d]];
  return i === "column" ? (f ? (c.fill = yt(f, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), c.line = yt(f, -0.25)) : o.fill && (c.fill = yt(c.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (c.lineWidth = 3, c.line = yt(c.line ?? c.fill, -0.45)), o.borders === "subtle" && (c.lineWidth = 1, c.line = yt(c.line, 0.6)), o.lines && (c.lineWidth = Math.max(2, c.lineWidth ?? 1), c.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(d) ? (f && i === "lane" && (c.fill = f), o.headers === "strong" && (c.weight = "bold", i === "lane" && (c.fill = yt(c.fill, -0.12), c.lineWidth = 2, c.line = yt(c.fill, -0.4))), o.headers === "subtle" && i === "lane" && (c.fill = yt(c.fill, 0.5), c.lineWidth = 0), o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3)))) : i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
}
function di(e, t, n, r = "") {
  const o = e?.palette, i = o && /^(lane|caption)-(.+)$/.exec(t);
  if (!i) return n;
  const d = Ir(o), [, c, f] = i, g = (b, ...S) => {
    const P = oo(b, ...S);
    return no(P, b) >= 4.5 ? P : oo(b, "#111111", "#ffffff");
  };
  if (c === "lane")
    return {
      ...n,
      fill: "transparent",
      line: "transparent",
      lineWidth: 0,
      ink: g(d.column, o.ink, o.paper),
      weight: "bold",
      ...n.fontSize && { fontSize: Math.round(n.fontSize * 1.25) }
    };
  if (/^q-|^axis-|^owner-/.test(f) || !r.trim()) return n;
  const y = g(d.column, o.accent, o.ink);
  return { ...n, fill: "transparent", line: y, lineWidth: 1.5, ink: y, weight: "bold" };
}
const ci = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function ya(e, t, n) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
  t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
  const i = [];
  for (const S of Object.keys(ci)) {
    const P = o[S];
    P !== void 0 && (i.push(ci[S][String(P)]), P === "normal" || P === !1 ? delete r[S] : r[S] = P);
  }
  const d = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete d[n.key], i.push(n.label + " in its own color")) : (d[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(d).length || delete r.colors;
  const c = JSON.stringify(e.appearance ?? {}), f = Object.keys(r).length ? r : void 0, g = JSON.stringify(f ?? {}) !== c, y = { ...e, appearance: f };
  f || delete y.appearance;
  const b = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: y, changed: g, said: g ? "The board now has " + b + "." : "The board already has " + b + "." };
}
function Od(e, t) {
  const n = e.appearance ?? {}, r = t.appearance ?? {}, o = {};
  for (const d of ["borders", "headers", "headerSize", "fill", "density"]) n[d] !== r[d] && (o[d] = r[d] ?? "normal");
  !!n.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const d of /* @__PURE__ */ new Set([...Object.keys(n.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    n.colors?.[d] !== r.colors?.[d] && i.push({ kind: "set_appearance", lane: { id: d }, color: r.colors?.[d] ?? "none" });
  return i;
}
function Ld(e, t) {
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (d, c, f, g, y) => ({ id: "look:" + d, label: c, on: f, said: g + ". " + c + " now.", edit: { kind: "set_appearance", ...y } }), i = Object.keys(Vt);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((d) => {
      const c = e.lanes.find((y) => y.id === d)?.label ?? to[d], f = n.colors?.[d], g = i[i.indexOf(f) + 1];
      return c && (e.nest?.layout !== "matrix" || to[d]) ? [{
        key: d,
        now: f ?? null,
        swatch: f ? Vt[f] : "#ffffff",
        sentence: c + ": " + (f ?? "own color"),
        said: c + " in " + (g ?? "its own color") + ". Now " + (f ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: d }, color: g ?? "none" }
      }] : [];
    })
  };
}
function Wt(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? r.points ?? 1 : 0), 0);
}
function ka(e) {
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
    if (Wt(e, d.id) > (d.capacity ?? 1 / 0)) throw new Error(`Release "${d.label}" exceeds its point budget.`);
  }
}
function Tn(e, t, n) {
  if (n === t.laneId) return e;
  const r = new Map(e.lanes.map((b, S) => [b.id, S])), o = r.get(n);
  if (o === void 0) return null;
  const i = o < r.get(t.laneId), d = /* @__PURE__ */ new Set([t.id]), c = [t];
  for (; c.length; ) {
    const b = c.pop();
    for (const S of e.cards) {
      if (d.has(S.id)) continue;
      const P = r.get(S.laneId);
      (i ? P > o && b.dependsOn?.includes(S.id) : P < o && S.dependsOn?.includes(b.id)) && (d.add(S.id), c.push(S));
    }
  }
  if (e.cards.filter((b) => d.has(b.id)).some((b) => b.allowedLaneIds && !b.allowedLaneIds.includes(n))) return null;
  const g = { ...e, cards: e.cards.map((b) => d.has(b.id) ? { ...b, laneId: n } : b) }, y = e.lanes[o].capacity;
  return y !== void 0 && Wt(g, n) > y ? null : g;
}
const Md = {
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
}, po = /* @__PURE__ */ new Map(), ba = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet", axis: "axis board" };
function Td(e) {
  po.set(e.kind, e);
}
function Ed(e) {
  return typeof e == "string" && po.has(e);
}
function zt(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? po.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Ge(e) {
  const t = po.get(e);
  if (!t) throw new Error(`The ${ba[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
let ro = null;
function $d(e) {
  ro = e;
}
function va() {
  return ro !== null;
}
function ze() {
  if (!ro) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return ro;
}
const R = (e) => "“" + e.replace(/[“”]/g, '"') + "”", Rt = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], ui = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Ar = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Sr = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), Pd = (e) => Ar(Sr(e)), xa = [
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
], Ia = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : xa.indexOf(e.toLowerCase()), Aa = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function Ki(e, t) {
  const n = /* @__PURE__ */ new Set(), r = (o) => {
    const i = Ar(o);
    i && n.add(i);
  };
  r(e), r(Sr(e));
  for (const o of [...n]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...n]) r(o.replace(new RegExp("^(?:" + t + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...n]) r(o.replace(new RegExp("\\s+(?:" + t + ")$", "i"), ""));
  return [...n];
}
const jo = "[^\\p{L}\\p{N}]", fi = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + ui(t) + "(?:$|" + jo + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + jo + ")" + ui(t) + "(?:$|" + jo + ")", "u").test(e)
], hi = ["first", "second", "third", "fourth", "fifth"];
function Sa(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + hi.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Ar(Sr(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? hi.indexOf(o) : Ia(o) - 1;
  return e[i] ?? null;
}
function qo(e, t, n, r, o) {
  const i = Ki(t, n);
  if (i.some((c) => Aa.test(c))) {
    const c = r && e.find((f) => f.id === r);
    return c ? { item: c, rank: 0 } : { pointing: !0 };
  }
  for (const c of i) {
    if (!c.startsWith("@")) continue;
    const f = e.find((g) => g.id === c.slice(1));
    if (f) return { item: f, rank: 0 };
  }
  for (const [c, f] of fi.entries())
    for (const g of i) {
      const y = e.filter((b) => f(b.label.toLowerCase(), g.toLowerCase()));
      if (y.length === 1) return { item: y[0], rank: c };
      if (y.length > 1) return { several: y };
    }
  const d = o ? Sa(e, t, n) : null;
  return d ? { item: d, rank: fi.length } : {};
}
class Zn extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function Xo(e, t, n, r, o = !1) {
  return { find: (f) => {
    const g = qo(e, f, t, r, o);
    if (g.item) return g.item;
    const y = Ki(f, t), b = y[y.length - 1];
    if (g.pointing) throw new Zn("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (g.several) {
      const P = [...new Set(g.several.map((I) => I.label))];
      throw new Zn(P.length === 1 ? g.several.length + " " + n + "s are called " + R(P[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + R(b) + ": " + Rt(P.slice(0, 6).map(R)) + ". Use the whole name.", "ambiguous", g.several.map((I) => I.id));
    }
    const S = e.map((P) => P.label);
    throw new Zn("There is no " + n + " called " + R(b) + " here." + (S.length && S.length <= 6 ? " The " + n + "s are " + Rt(S.map(R)) + "." : S.length ? "" : " There are no " + n + "s yet."), "unknown", e.map((P) => P.id));
  }, attempt: (f) => qo(e, f, t, r, o).item ?? null, rank: (f) => qo(e, f, t, r, o).rank ?? 1 / 0 };
}
let io = null;
function Nd(e) {
  io = e;
}
const Ca = () => io !== null;
function re() {
  if (!io) throw new Error("Load slateboxjs/workshops/behaviour first: this board needs its rules.");
  return io;
}
const pi = Object.freeze({ slots: 6, columns: 6, pieces: 10, caption: 160 });
function Oa(e) {
  return !!(e.quiz && e.lanes.some((t) => t.station));
}
function Yi(e, t) {
  return !!t.free || Oa(e) && e.quiz.questions.some((n) => n.cards.includes(t.id));
}
const Ji = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], Ve = [...Ji], Gt = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], Qi = Ji.slice(5);
function so(e) {
  if (e.lanes[0]?.station) return "map";
  const t = pe(e);
  return t || (e.kind === "release-plan" ? "release-plan" : jt(e) ?? "lanes");
}
const K = {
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
}, Vo = {
  "launch-plan": K.launchLanes,
  pipeline: K.pipelineLanes,
  budget: K.budgetLanes,
  "hiring-plan": K.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, xe = (e, t) => Object.fromEntries(Ve.filter((n) => !e.includes(n)).map((n) => [n, t])), Se = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), ce = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), ke = (e) => ({ type: "ref", of: "card", about: e }), Bo = (e) => ({ map: e }), lt = xe(["map"], K.notMap), Xe = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), er = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: Se(120, "The new name, 1 to 120 characters of plain text.") },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: ce("The lane or step."), label: Se(80, "The new name, 1 to 80 characters of plain text.") },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: ke("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: Se(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": K.releaseLanes, "customer-interviews": K.keepsLanes, "experiment-budget": K.keepsLanes, map: K.mapAddLane, ...Vo }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: ce("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": K.releaseLanes, "customer-interviews": K.keepsLanes, "experiment-budget": K.keepsLanes, ...Vo }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: ce("The lane or step it starts in."),
      label: Se(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: Xe("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: Xe("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: Xe("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...Qi],
    refusals: { "release-plan": K.releaseCards, "customer-interviews": K.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: ke("The card or token.") },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: ke("The card or token."),
      lane: ce("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." },
      index: { type: "integer", min: 0, max: 24, optional: !0, about: "A ranking: the place it takes in the ranked column, 0 first (a card already there is reordered). Left out, it goes last." }
    },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: ke("The token.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: ce("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: Ve.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": K.launchLanes, budget: K.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: ke("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: Gt,
    refusals: { ...Bo(K.mapCardLanes), ...xe([...Gt, "map"], K.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: ke("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...xe(["release-plan", "lanes"], K.notPoints), map: K.mapPoints }
  },
  {
    kind: "set_weighing",
    summary: "On a board of columns, weigh one column against another (pros against cons): each card there counts its weight (1 to 5; a card with none counts 1) and the board says which way it leans. off: true stops weighing.",
    intent: !1,
    fields: {
      for: ce("The column that counts for (Pros).", !0),
      against: ce("The column that counts against (Cons).", !0),
      off: { type: "flag", optional: !0, about: "True to stop weighing (the cards keep their words; their weights are dropped)." }
    },
    boards: ["lanes"],
    refusals: xe(["lanes"], K.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: ke("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...xe(["release-plan"], K.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: ke("The card."),
      lane: ce("The lane."),
      whenPresent: Se(160, "What it says when the card is there."),
      whenAbsent: Se(160, "What it says otherwise."),
      label: Se(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: Gt,
    refusals: { ...Bo(K.mapOutcome), ...xe([...Gt, "map"], K.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: ke("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: Gt,
    refusals: { ...Bo(K.mapOutcome), ...xe([...Gt, "map"], K.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: ce("The lane or step."), before: ce("Present it just before this one.", !0), after: ce("Present it just after this one.", !0) },
    boards: Ve,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: ce("The step it follows."), label: Se(80, "The new step’s name."), outcome: Se(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: ce("The step it goes in front of."),
      from: ce("Only the path from this step is taken over.", !0),
      label: Se(80, "The new step’s name."),
      outcome: Se(160, "What it says when a token arrives. Left out, its name.", !0)
    },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: ce("Where the path starts."), to: ce("Where it leads.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: ce("Where the path starts."), to: ce("Where it leads.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: ce("The step."), outcome: Se(160, "What it says.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: ce("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: ce("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: ce("The step."), alt: Se(240, "What the picture shows.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: ke("The card the line starts at."), to: ke("The card it points to."), label: Se(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: Hn()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: ke("One card."), to: ke("The other card.") },
    boards: ["lanes"],
    refusals: Hn()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: ke("The card."),
      note: Se(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: Se(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: Hn()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: ke("The card."), note: Se(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: Hn()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: ke("The task."),
      duration: Xe("Its days, 1 to 60.", 60, 1, !0),
      lag: Xe("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: xe(["launch-plan"], K.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: ke("The task that waits."), waitsOn: ke("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: xe(["launch-plan"], K.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: ke("The task that waits."), waitsOn: ke("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: xe(["launch-plan"], K.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: Xe("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: xe(["launch-plan"], K.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: ke("The deal or line item."), amount: Xe("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: xe(["pipeline", "budget"], K.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: Xe("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: xe(["pipeline"], K.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: ce("The team giving."), to: ce("The team receiving."), amount: Xe("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: xe(["budget"], K.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: Xe("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: xe(["budget"], K.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn; on a poll a tally, a reveal of notes after an answer, or a card to write in). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: xe(["lanes", "pipeline"], K.noRules)
  },
  {
    kind: "set_rule",
    summary: "Change a rule: on, severity, max (a limit), to (a path), show (a tally), notes (a reveal), or maxChars and private (a write rule).",
    intent: !1,
    fields: {
      rule: Se(64, "The rule id."),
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
    refusals: xe(["lanes", "pipeline"], K.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: Se(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: xe(["lanes", "pipeline"], K.noRules) },
  {
    kind: "set_quiz",
    summary: "Make a board of columns a knowledge check, or change its questions: practice or graded, the column answer chips start in (tray), and its questions, one per stage. Grade them with an answer rule; answers are kept apart from the board.",
    intent: !1,
    fields: {
      mode: { type: "choice", values: ["practice", "graded"], optional: !0, about: "practice: the board may warn while chips are placed; graded: it says nothing until the attempt is submitted." },
      tray: ce("The column answer chips start in.", !0),
      questions: { type: "list", max: 12, optional: !0, about: "Its questions: [{qid, prompt, lanes (2 to 5 column ids), labels? (what each column says on this question), cards (its answer chip ids)}]." }
    },
    boards: ["lanes"],
    refusals: xe(["lanes"], "Only a board of plain columns can be a knowledge check.")
  },
  {
    kind: "set_appearance",
    summary: "Change how the board looks, on every kind of board; it moves nothing. Give one or more of the looks, or a lane with a color.",
    intent: !0,
    fields: {
      emphasis: $t(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: $t(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: $t(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: $t(["normal", "large"], "Header text size."),
      fill: $t(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: $t(["normal", "compact"], "Card size."),
      lane: ce("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: $t([...Object.keys(Vt), "none"], "With lane: its color, or none for its own.")
    },
    boards: Ve,
    refusals: {}
  }
];
function $t(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function Hn() {
  return { ...xe(["lanes"], K.businessLines), "release-plan": K.lines, "customer-interviews": K.lines, "experiment-budget": K.lines, map: K.lines };
}
const La = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", mi = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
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
} }, Ma = (e, t) => typeof e == "number" ? e : (t && e[t]) ?? e.default;
function Ta(e, t) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: Ma(e.max, t) }, e.nullable), description: e.about };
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
        kind: { enum: mi.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: n,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: n,
        to: { type: "array", items: n, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: n,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: n,
        ...mi.keys
      }, description: e.about };
  }
}
const Zi = (e) => "optional" in e && e.optional === !0;
function Rd(e) {
  const t = e ? so(le(e)) : void 0;
  return er.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, d]) => !Zi(d)).map(([d]) => d)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([d, c]) => [d, Ta(c, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const d = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !d, i.accepted || (i.refusal = d ? K.notPoints : n.refusals[t]);
    }
    return i;
  });
}
const Gn = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function Ea(e, t) {
  const n = !!e.lanes[0]?.station, r = Xo(e.lanes, n ? Gn.step : Gn.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = Xo(e.cards, n ? Gn.token : Gn.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
  if (!n) return { lanes: r, cards: o };
  const i = e.cards.filter((c) => !c.free), d = (c) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(c.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(c.trim()) ? e.cards[0] : null;
  return { lanes: r, cards: {
    find: (c) => d(c) ?? o.find(c),
    attempt: (c) => d(c) ?? o.attempt(c),
    rank: (c) => d(c) ? 0 : o.rank(c)
  } };
}
class F {
  constructor(t, n, r = null, o, i, d) {
    this.reason = t, this.code = n, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = d;
  }
}
function ao(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function wi(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function ne(e, t, n = null, r) {
  try {
    return le(e);
  } catch (o) {
    throw new F(ao(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function $a(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (Zi(o)) continue;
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
function Pa(e, t, n, r, o) {
  const i = structuredClone(e), d = n === "map", c = n === "release-plan", f = Ea(i, r), g = { lane: d ? "step" : "lane", card: d ? "token" : "card" };
  function y(l, x, A, O, M = null) {
    if (typeof A == "object") {
      const H = l.find(($) => $.id === A.id);
      if (!H) throw new F("That " + O + " is no longer on the workshop.", "gone", M);
      return H;
    }
    const D = l.find((H) => H.id === A);
    if (D) return D;
    try {
      return x.find(A);
    } catch (H) {
      if (!(H instanceof Zn)) throw H;
      const $ = H.reason === "ambiguous" ? "ambiguous_reference" : H.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new F(H.message, $, M, void 0, H.candidates.length ? H.candidates : void 0);
    }
  }
  const b = (l, x = null) => y(i.lanes, f.lanes, l, "lane", x), S = (l, x = null) => y(i.cards, f.cards, l, "card", x), P = (l) => {
    try {
      return b(l);
    } catch {
      return null;
    }
  }, I = (l, x, A = {}, O = !0) => ({ board: l, said: x, changed: O, ...A }), C = (l) => ht(i, l), N = (l) => d ? "The presentation opens with " + R(l[0].label) + "." : "The presentation now runs " + l.map((x) => R(x.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return ze().edit(i, t, o, {
      lane: (l) => b(l),
      card: (l) => S(l),
      done: (l, x, A) => I(l, x, A),
      refuse: (l, x = {}) => {
        throw new F(l, x.code ?? "refused", x.laneId ?? null, x.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: l, tray: x, ...A } = t;
    if (x === void 0 && !Object.keys(A).length) throw new F("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const O = i.quiz;
    if (!O && (x === void 0 || A.questions === void 0)) throw new F("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const M = { mode: A.mode ?? O?.mode ?? "practice", tray: x === void 0 ? O.tray : b(x).id, questions: A.questions ?? O.questions }, D = ne({ ...i, quiz: M }, n), H = D.quiz.questions.length, $ = JSON.stringify(D.quiz) !== JSON.stringify(O ?? null);
    return I(D, "The knowledge check has " + H + (H === 1 ? " question" : " questions") + ", " + (D.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, $);
  }
  if (t.kind === "set_appearance") {
    const { kind: l, lane: x, ...A } = t;
    if (!Object.keys(A).length) throw new F("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (A.color === void 0 != (x === void 0)) throw new F("A color is for one column: name the column and the color.", "invalid_edit");
    let O;
    if (x !== void 0) {
      const D = typeof x == "string" ? x.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", H = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(to).find(([_, J]) => (typeof x == "object" ? x.id : D) === _ || D === _.slice(2) || D === J.toLowerCase()) : void 0, $ = H ? null : b(x);
      O = H ? { key: H[0], label: H[1] } : { key: $.id, label: $.label };
    }
    const M = ya(i, A, O);
    return I(M.board, M.said, O && !O.key.startsWith("q-") ? { laneId: O.key } : {}, M.changed);
  }
  if (Qi.includes(n)) {
    t.kind === "add_card" && gi(t, n, b(t.lane).id);
    const l = {
      card: (A) => S(A),
      lane: (A) => b(A),
      refuse: (A, O = {}) => {
        throw new F(A, O.code ?? "refused", O.laneId ?? null, O.cardId, void 0, O.limits);
      },
      settle: (A, O = null, M) => ne(A, n, O, M),
      done: (A, O, M) => I(A, O, M),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, x = Ge(n).edit(i, t, l);
    if (x) return x;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const l = ne(i, n);
      return I(l, "Renamed the " + (d ? "map" : "workshop") + " to " + R(l.title) + ".");
    }
    case "rename_lane": {
      const l = b(t.lane), x = l.label;
      l.label = t.label;
      const A = ne(i, n, l.id);
      return I(A, "Renamed " + R(x) + " to " + R(A.lanes.find((O) => O.id === l.id).label) + ".", { laneId: l.id });
    }
    case "rename_card": {
      const l = S(t.card), x = l.label;
      l.label = t.label;
      const A = ne(i, n, l.laneId, l.id);
      return I(A, "Renamed " + R(x) + " to " + R(A.cards.find((O) => O.id === l.id).label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new F("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new F("A lane can hold from 1 to 24 cards.", "refused");
      let l;
      try {
        l = rd(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (A) {
        throw new F(ao(A.message, n), "refused");
      }
      const x = l.lanes[l.lanes.length - 1];
      return I(l, "Added the lane " + R(x.label) + ".", { laneId: x.id });
    }
    case "remove_lane": {
      const l = b(t.lane), x = i.cards.filter((A) => A.laneId === l.id);
      if (d) {
        if (x.length) throw new F(R(x[0].label) + " is at " + R(l.label) + ". Move it to another step first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new F("A map needs at least two steps.", "refused", l.id);
      } else {
        if (x.length) throw new F(R(l.label) + " holds " + x.length + (x.length === 1 ? " card" : " cards") + ". Move or remove " + (x.length === 1 ? "it" : "them") + " first.", "refused", l.id);
        if (i.lanes.length <= 2) throw new F("A workshop needs at least two columns.", "refused", l.id);
      }
      i.lanes = i.lanes.filter((A) => A !== l);
      for (const A of i.lanes) A.station && (A.station.next = A.station.next.filter((O) => O !== l.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((A) => A !== l.id));
      for (const A of i.cards) A.allowedLaneIds && (A.allowedLaneIds = A.allowedLaneIds.filter((O) => O !== l.id));
      return Un(i, (A) => A.laneId === l.id), i.behaviour && (i.behaviour = ze().dropLane(i.behaviour, l.id)), i.weigh && (i.weigh.for === l.id || i.weigh.against === l.id) && wi(i), I(ne(i, n), "Removed the " + g.lane + " " + R(l.label) + ".", { laneId: l.id });
    }
    case "add_card": {
      const l = b(t.lane);
      if (d) {
        if (t.allowedLanes !== void 0) throw new F(K.mapCardLanes, "not_on_this_board", l.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new F("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
          const _ = En(i, "card");
          i.cards.push({ id: _, label: go(t.label?.trim() || zt(i)), laneId: l.id, free: !0 });
          const J = ne(i, n, l.id);
          return I(J, "Added " + R(J.cards.find((ee) => ee.id === _).label) + " to " + R(l.label) + ".", { laneId: l.id, cardId: _ });
        }
        let M = t.label;
        if (M === void 0) {
          let _ = i.cards.length + 1;
          for (; i.cards.some((J) => J.label === "Token " + _); ) _++;
          M = "Token " + _;
        }
        const D = new Set([...i.lanes, ...i.cards].map((_) => _.id));
        let H = 1;
        for (; D.has("token-" + H); ) H++;
        i.cards.push({ id: "token-" + H, label: M, laneId: l.id });
        const $ = ne(i, n, l.id);
        return I($, "Added " + R($.cards[$.cards.length - 1].label) + " at " + R(l.label) + ".", { laneId: l.id, cardId: "token-" + H });
      }
      if (gi(t, n, l.id), i.cards.length >= 24) throw new F("A workshop can have up to 24 cards. Remove one first.", "refused", l.id);
      if (l.capacity !== void 0 && C(l.id) >= l.capacity)
        throw new F(R(l.label) + " is full: it holds " + l.capacity + (l.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", l.id);
      const x = t.allowedLanes && [...new Set(t.allowedLanes.map((M) => b(M).id))];
      let A;
      try {
        A = id(i, l.id, { label: t.label?.trim() || zt(i), ...x && { allowedLaneIds: x } });
      } catch (M) {
        throw new F(ao(M.message, n), "refused", l.id);
      }
      const O = A.cards[A.cards.length - 1];
      return I(A, "Added " + (O.label ? R(O.label) : "an empty card") + " to " + R(l.label) + ".", { laneId: l.id, cardId: O.id });
    }
    case "remove_card": {
      const l = S(t.card);
      if (d && !l.free && i.cards.filter((x) => !x.free).length === 1) throw new F("A map needs at least one token.", "refused", l.laneId, l.id);
      if (c && i.cards.length === 1) throw new F("A release plan needs at least one feature.", "refused", l.laneId, l.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new F("A launch plan needs at least one task.", "refused", l.laneId, l.id);
      if (i.behaviour?.rules.some((x) => x.kind === "write" && x.card === l.id))
        throw new F(R(l.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", l.laneId, l.id);
      i.cards = i.cards.filter((x) => x !== l);
      for (const x of i.cards)
        x.dependsOn?.includes(l.id) && (x.dependsOn = x.dependsOn.filter((A) => A !== l.id), x.dependsOn.length || delete x.dependsOn);
      return Un(i, (x) => x.cardId === l.id), I(ne(nd(i, l.id), n, l.laneId), "Removed the " + g.card + " " + R(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "move_card": {
      const l = typeof t.lane == "object" ? i.lanes.find((O) => O.id === t.lane.id) ?? null : P(t.lane), x = S(t.card, l?.id ?? null), A = b(t.lane, x.laneId);
      return t.index !== void 0 && i.rank?.lane === A.id ? re().rankMove(e, x, A, t.index, R, () => L(x, A, t.override === !0), I) : L(x, A, t.override === !0);
    }
    case "advance_card": {
      const l = S(t.card), x = i.lanes.find((O) => O.id === l.laneId), A = x.station.next.map((O) => i.lanes.find((M) => M.id === O)).filter((O) => !!O);
      if (!A.length) throw new F(R(l.label) + " is at " + R(x.label) + ", and no path leads on from there.", "refused", x.id, l.id);
      if (A.length > 1)
        throw new F("From " + R(x.label) + " the path goes to " + A.map((O) => R(O.label)).join(" or ") + ". Say which, such as “Move " + l.label + " to " + A[0].label + "”.", "refused", x.id, l.id);
      return L(l, A[0]);
    }
    case "set_lane_capacity": {
      const l = b(t.lane), x = i.behaviour && ze().setLimit(i, l.id, t.capacity, o);
      if (typeof x == "string") throw new F(x, "refused", l.id);
      if (x) return I(x, R(l.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: l.id });
      const A = d ? "token" : c ? "point" : "card";
      if (t.capacity === null)
        return delete l.capacity, I(ne(i, n, l.id), d ? "Removed the limit at " + R(l.label) + "." : R(l.label) + " now holds any number of " + A + "s.", { laneId: l.id });
      const O = c ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > O)
        throw new F((d ? "A step" : "A lane") + " can hold from 1 to " + O + " " + A + "s.", "refused", l.id);
      const M = c ? i.cards.reduce((D, H) => D + (H.laneId === l.id ? H.points ?? 1 : 0), 0) : C(l.id);
      if (M > t.capacity)
        throw new F(R(l.label) + " already holds " + M + " " + A + (M === 1 ? "" : "s") + ". Move some " + (d ? "on" : "out") + " first, or choose a higher " + (c ? "budget" : "number") + ".", "refused", l.id);
      return l.capacity = t.capacity, I(ne(i, n, l.id), R(l.label) + " now holds up to " + t.capacity + " " + A + (t.capacity === 1 ? "" : "s") + ".", { laneId: l.id });
    }
    case "set_card_lanes": {
      const l = S(t.card);
      if (t.lanes === null)
        return delete l.allowedLaneIds, I(ne(i, n, l.laneId, l.id), R(l.label) + " can now go in any lane.", { laneId: l.laneId, cardId: l.id });
      const x = [...new Set(t.lanes.map((O) => b(O)))], A = i.lanes.find((O) => O.id === l.laneId);
      if (!x.includes(A)) throw new F(R(l.label) + " is in " + R(A.label) + " now. Include " + R(A.label) + ", or move the card first.", "refused", A.id, l.id);
      return l.allowedLaneIds = x.map((O) => O.id), I(ne(i, n, l.laneId, l.id), R(l.label) + " can now go only in " + Rt(x.map((O) => R(O.label))) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new F("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (wi(i), I(ne(i, n), "The board counts cards again: it no longer weighs one column against another.")) : I(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new F("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const l = b(t.for), x = b(t.against);
      if (l === x) throw new F("Weigh two different columns against each other.", "refused", l.id);
      return i.weigh?.for === l.id && i.weigh.against === x.id ? I(i, R(l.label) + " is already weighed against " + R(x.label) + ".", { laneId: l.id }, !1) : (i.weigh = { for: l.id, against: x.id }, I(ne(i, n, l.id), "Weighing " + R(l.label) + " against " + R(x.label) + ": each card counts its weight (1 if it has none).", { laneId: l.id }));
    }
    case "set_card_points": {
      const l = S(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new F(K.notPoints, "not_on_this_board", l.laneId, l.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > Cn) throw new F("A card weighs from 1 to " + Cn + ".", "refused", l.laneId, l.id);
        const x = os(l) === t.points && l.points !== void 0;
        return l.points = t.points, I(ne(i, n, l.laneId, l.id), R(l.label) + " now weighs " + t.points + ".", { laneId: l.laneId, cardId: l.id }, !x);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new F("A feature takes from 1 to 24 points.", "refused", l.laneId, l.id);
      return l.points = t.points, I(ne(i, n, l.laneId, l.id), R(l.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: l.laneId, cardId: l.id });
    }
    case "set_card_dependencies": {
      const l = S(t.card), x = [...new Set(t.dependsOn.map((O) => S(O)))], A = { laneId: l.laneId, cardId: l.id };
      if (t.mode === "remove") {
        const O = x.filter((M) => l.dependsOn?.includes(M.id));
        if (!O.length) throw new F(R(l.label) + " does not depend on " + Rt(x.map((M) => R(M.label))) + ".", "refused", l.laneId, l.id);
        return l.dependsOn = l.dependsOn.filter((M) => !O.some((D) => D.id === M)), l.dependsOn.length || delete l.dependsOn, I(ne(i, n, l.laneId, l.id), R(l.label) + " no longer depends on " + Rt(O.map((M) => R(M.label))) + ".", A);
      }
      if (!x.length) {
        if (t.mode === "add") throw new F("Name the features " + R(l.label) + " depends on.", "refused", l.laneId, l.id);
        return delete l.dependsOn, I(ne(i, n, l.laneId, l.id), R(l.label) + " no longer depends on anything.", A);
      }
      if (x.includes(l)) throw new F("A feature can’t depend on itself.", "refused", l.laneId, l.id);
      return l.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? l.dependsOn ?? [] : [], ...x.map((O) => O.id)])], I(ne(i, n, l.laneId, l.id), R(l.label) + " now depends on " + Rt(x.map((O) => R(O.label))) + ".", A);
    }
    case "set_outcome": {
      const l = S(t.card), x = b(t.lane), A = i.signals ?? (i.signals = []), O = t.label, M = O === void 0 ? A.filter((_) => _.cardId === l.id && _.laneId === x.id) : A.filter((_) => _.cardId === l.id && _.label.toLowerCase() === O.toLowerCase());
      if (O !== void 0 && M.length > 1) throw new F("Two outcomes on this card have that name.", "refused", x.id, l.id);
      if (!M.length && A.length >= 24) throw new F("A workshop can have up to 24 outcomes. Remove one first.", "refused", x.id, l.id);
      let D = 1;
      for (; A.some((_) => _.id === "signal-" + D); ) D++;
      const $ = { label: O ?? M[0]?.label ?? (l.label + " in " + x.label).slice(0, 80).trim(), cardId: l.id, laneId: x.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return M.length ? Object.assign(M[0], $) : A.push({ id: "signal-" + D, ...$ }), I(ne(i, n, x.id, l.id), "When " + R(l.label) + " is in " + R(x.label) + " the workshop says " + R(t.whenPresent) + ". Otherwise it says " + R(t.whenAbsent) + ".", { laneId: x.id, cardId: l.id });
    }
    case "remove_outcome": {
      const l = S(t.card), x = (i.signals ?? []).filter((A) => A.cardId === l.id);
      if (t.outcome === void 0) {
        if (!x.length) throw new F(R(l.label) + " has no outcome to remove.", "refused", l.laneId, l.id);
        Un(i, (A) => A.cardId === l.id);
      } else {
        const A = y(x, Xo(x, "outcomes?", "outcome"), t.outcome, "outcome", l.laneId);
        Un(i, (O) => O.id === A.id);
      }
      return I(ne(i, n, l.laneId, l.id), "Removed the outcome from " + R(l.label) + ".", { laneId: l.laneId, cardId: l.id });
    }
    case "set_presentation_order": {
      const l = t.lanes.map((x) => b(x));
      if (l.length !== i.lanes.length || new Set(l).size !== i.lanes.length) throw new F("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = l.map((x) => x.id), I(ne(i, n), N(l));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new F("Say before or after, not both.", "invalid_edit");
      const l = b(t.lane), x = t.before ?? t.after, A = x === void 0 ? void 0 : b(x);
      if (A && A.id === l.id) throw new F("Choose two different scenes.", "refused", l.id);
      const O = Er(i).filter((M) => M.id !== l.id);
      return O.splice(A ? O.findIndex((M) => M.id === A.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, l), i.presentationOrder = O.map((M) => M.id), I(ne(i, n, l.id), N(O), { laneId: l.id });
    }
    case "add_station": {
      const l = b(t.from);
      let x;
      try {
        x = Hi(i, l.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (O) {
        throw new F(O.message, "refused", l.id);
      }
      const A = x.lanes[x.lanes.length - 1];
      return I(x, "Added a path from " + R(l.label) + " to " + R(A.label) + ".", { laneId: A.id });
    }
    case "insert_station": {
      const l = b(t.before), x = t.from === void 0 ? void 0 : b(t.from), A = x ? [x] : i.lanes.filter((D) => D.station.next.includes(l.id));
      if (x && !x.station.next.includes(l.id))
        throw new F("There is no path from " + R(x.label) + " to " + R(l.label) + ". Try “Add " + t.label + " after " + x.label + "”.", "refused", x.id);
      if (!A.length) throw new F("Nothing leads to " + R(l.label) + " yet. Try “Add " + t.label + " after " + l.label + "”.", "refused", l.id);
      let O;
      try {
        O = Hi(i, A[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (D) {
        throw new F(D.message, "refused", l.id);
      }
      const M = O.lanes[O.lanes.length - 1];
      for (const D of O.lanes)
        A.some((H) => H.id === D.id) && (D.station.next = [...new Set(D.station.next.map((H) => H === l.id ? M.id : H))]);
      return M.station.next = [l.id], I(ne(O, n, M.id), "Added " + R(M.label) + " before " + R(l.label) + ".", { laneId: M.id });
    }
    case "connect_stations": {
      const l = b(t.from), x = b(t.to);
      if (l.id === x.id) throw new F("Connect two different steps.", "refused", l.id);
      return l.station.next.includes(x.id) ? I(i, R(l.label) + " already leads to " + R(x.label) + ".", { laneId: l.id }, !1) : (l.station.next.push(x.id), I(ne(i, n, l.id), "Connected " + R(l.label) + " to " + R(x.label) + ".", { laneId: l.id }));
    }
    case "disconnect_stations": {
      const l = b(t.from), x = b(t.to);
      if (!l.station.next.includes(x.id)) throw new F("There is no path between " + R(l.label) + " and " + R(x.label) + ".", "refused", l.id);
      return l.station.next = l.station.next.filter((A) => A !== x.id), I(ne(i, n, l.id), "Removed the path from " + R(l.label) + " to " + R(x.label) + ".", { laneId: l.id });
    }
    case "set_station_outcome": {
      const l = b(t.station);
      return l.station.outcome = t.outcome, I(ne(i, n, l.id), "Changed what happens at " + R(l.label) + ".", { laneId: l.id });
    }
    case "set_station_position": {
      const l = b(t.station);
      return Object.assign(l.station, { column: t.column, row: t.row }), I(ne(i, n, l.id), "Moved " + R(l.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: l.id });
    }
    case "set_station_image": {
      const l = b(t.station);
      return t.image === null ? (delete l.station.image, I(ne(i, n, l.id), "Removed the image at " + R(l.label) + ".", { laneId: l.id })) : (l.station.image = { src: t.image.src, alt: t.image.alt }, I(ne(i, n, l.id), "Updated the image at " + R(l.label) + ".", { laneId: l.id }));
    }
    case "set_station_image_alt": {
      const l = b(t.station);
      if (!l.station.image) throw new F("Add a station image before changing its description.", "refused", l.id);
      return l.station.image.alt = t.alt, I(ne(i, n, l.id), "Updated the image description at " + R(l.label) + ".", { laneId: l.id });
    }
    case "connect_cards":
    case "connect_note": {
      const l = S(t.card);
      let x = l.id, A, O;
      if (t.kind === "connect_cards") {
        const _ = S(t.to, l.laneId);
        if (_.id === l.id) throw new F("A line joins two different cards.", "refused", l.laneId, l.id);
        A = _.id, O = R(_.label);
      } else {
        const _ = t.note.trim();
        if (i.cards.some((J) => J.id === _) || i.lanes.some((J) => J.id === _))
          throw new F("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", l.laneId, l.id);
        A = _, O = "the note " + _, t.direction === "from_note" && ([x, A] = [A, x]);
      }
      const M = Es(i, x, A, t.label ? { label: t.label } : {}), D = An(i, M);
      if (D) throw new F(D, "refused", l.laneId, l.id);
      const H = eo(i, M), $ = x === l.id;
      return I(
        H,
        $ ? "Drew a line from " + R(l.label) + " to " + O + "." : "Drew a line from " + O + " to " + R(l.label) + ".",
        { laneId: l.laneId, cardId: l.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const l = S(t.card), x = t.kind === "disconnect_cards" ? S(t.to, l.laneId).id : t.note.trim(), A = t.kind === "disconnect_cards" ? R(i.cards.find((D) => D.id === x).label) : "the note " + x, O = (D) => D.parentId === l.id && D.childId === x || D.parentId === x && D.childId === l.id, M = i.lines ?? [];
      return M.some(O) ? (i.lines = M.filter((D) => !O(D)), I(ne(i, n, l.laneId, l.id), "Took away the line between " + R(l.label) + " and " + A + ".", { laneId: l.laneId, cardId: l.id })) : I(e, R(l.label) + " and " + A + " are not joined by a line.", { laneId: l.laneId, cardId: l.id }, !1);
    }
  }
  throw new F("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function L(l, x, A = !1) {
    const O = { laneId: x.id, cardId: l.id };
    if (l.laneId === x.id)
      return I(e, R(l.label) + " is already " + (d ? "at " : "in ") + R(x.label) + ".", O, !1);
    const M = St(e, l.id, x.id);
    if (!M) {
      const D = ct(e, l.id, x.id) ?? "That move is not available.", H = Mn(e, l.id, x.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (A && H) return I(ne(H, n, x.id, l.id), "Moved " + R(l.label) + " to " + R(x.label) + " anyway. " + D, O);
      const $ = new F(D, "refused", x.id, l.id);
      throw H && ($.overridable = !0), $;
    }
    return I(ne(M, n, x.id, l.id), "Moved " + R(l.label) + " to " + R(x.label) + ".", O);
  }
}
function gi(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new F(r === "amount" ? K.notAmounts : K.notTasks, "not_on_this_board", n);
}
function Un(e, t) {
  e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function Ye(e, t, n = {}) {
  const r = (b) => ({ refused: { index: 0, kind: null, laneId: null, ...b } });
  let o;
  try {
    o = le(e);
  } catch (b) {
    return r({ reason: "The workshop cannot be read: " + (b instanceof Error ? b.message : String(b)), code: "invalid_board" });
  }
  if (!Array.isArray(t) || t.length < 1 || t.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, d = [], c = [], f = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
  for (const [b, S] of t.entries()) {
    const P = S?.kind, I = er.find((M) => M.kind === P);
    if (!S || typeof S != "object" || !I)
      return r({
        index: b,
        kind: typeof P == "string" ? P : null,
        code: "invalid_edit",
        reason: "There is no edit called " + R(String(P)) + ". The edits are " + Rt(er.map((M) => M.kind)) + "."
      });
    const C = $a(S, I);
    if (C) return r({ index: b, kind: I.kind, code: "invalid_edit", reason: C });
    const N = so(o);
    if (!I.boards.includes(N))
      return r({ index: b, kind: I.kind, code: "not_on_this_board", reason: I.refusals[N] ?? "This workshop does not take " + I.kind + "." });
    const L = (S.kind === "move_card" || S.kind === "set_task" || S.kind === "nest_card" || S.kind === "place_tile") && S.override !== !0, l = (M, D) => {
      if (!L || M !== "refused") return { reason: D };
      const H = Ye(o, [{ ...S, override: !0 }], n);
      return "refused" in H ? { reason: D } : { reason: H.report.overrides?.[0]?.sentence ?? D, overridable: !0 };
    };
    let x;
    try {
      x = Pa(o, S, N, n.selection, f);
    } catch (M) {
      if (!(M instanceof F)) throw M;
      const D = M.overridable ? { reason: M.reason, overridable: !0 } : l(M.code, M.reason);
      return r({
        index: b,
        kind: I.kind,
        ...D,
        code: M.code,
        laneId: M.laneId,
        ...M.cardId && { cardId: M.cardId },
        ...M.candidates && { candidates: M.candidates },
        ...M.limits && { limits: M.limits }
      });
    }
    const A = o.behaviour && !La(I.kind) && I.kind !== "set_appearance" ? ze().check(o, x.board) : null;
    if (A && "refused" in A)
      return r({ index: b, kind: I.kind, ...l("refused", A.refused.sentence), code: "refused", laneId: A.refused.laneId, cardId: A.refused.cardId });
    const O = _a(o, x.board);
    if (O) return r({ index: b, kind: I.kind, reason: O, code: "not_on_this_board", laneId: x.laneId ?? null });
    if (S.override === !0)
      for (const M of x.board.cards)
        M.override && Kl(o, M) && c.push({ index: b, cardId: M.id, laneId: M.laneId, fromLaneId: M.override.from, sentence: M.override.sentence });
    o = x.board, d.push({
      index: b,
      kind: I.kind,
      said: x.said,
      changed: x.changed ?? !0,
      ...x.laneId && { laneId: x.laneId },
      ...x.cardId && { cardId: x.cardId }
    });
  }
  const g = new Map(i.cards.map((b) => [b.id, b.laneId])), y = o.cards.flatMap((b) => {
    const S = g.get(b.id);
    return S === void 0 || S === b.laneId ? [] : [{ cardId: b.id, fromLaneId: S, toLaneId: b.laneId }];
  });
  return { workshop: o, report: { edits: d, movedCards: y, ...c.length && { overrides: c } } };
}
function Na(e, t) {
  const n = pe(e);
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
    const i = Ge(n).fixed?.(e, t);
    if (i) return i;
    const d = e.lanes.find((c) => {
      const f = t.lanes.find((g) => g.id === c.id);
      return c.floor !== f.floor || c.cap !== f.cap || c.capacity !== f.capacity;
    });
    if (d) return `${d.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? K.launchLanes : n && Ge(n).fixed?.(e, t) || null;
}
const Ra = {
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
function _a(e, t) {
  const n = le(e), r = so(n);
  let o;
  try {
    o = le(t);
  } catch (f) {
    return ao(f instanceof Error ? f.message : String(f), r);
  }
  const i = so(o), d = (f, g) => f.lanes.length === g.lanes.length && f.lanes.every((y) => g.lanes.some((b) => b.id === y.id)), c = (f, g) => f.lanes.every((y, b) => g.lanes[b]?.id === y.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return d(n, o) ? K.keepsCards : K.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !c(n, o)) return K.keepsOrder;
  if (pe(n) && i === r && r !== "grid" && !(d(n, o) && c(n, o))) return Vo[r];
  if (pe(n) && i === r) {
    const f = Na(n, o);
    if (f) return f;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!d(n, o)) return K.releaseLanes;
    if (!c(n, o)) return K.releaseOrder;
    if (o.cards.some((f) => !n.cards.some((g) => g.id === f.id))) return K.releaseCards;
  }
  return r !== i ? "This board is a " + Ra[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? ze().replacement(n, o) : null;
}
const Wa = ["single", "multi", "truefalse", "order", "match", "sort"], za = ["place", "estimate", "rank", "tree", "slot"], _d = ["connect", "quadrant", "spot", "band", "route"], Wd = (e) => Wa.includes(e), zd = (e) => za.includes(e), jd = ["placements", "values", "ranges", "order", "parents", "edges", "points", "flags", "route"], kt = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), ja = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, fe = (e) => {
  throw new Error(e);
}, tr = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : fe(t), Kt = (e, t) => typeof e == "string" && ja.test(e) ? e : fe(t);
function yi(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? fe(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? fe("Use plain text without control characters.") : e.trim();
}
const nr = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && fe(n + " does not take " + r + ".");
};
function qa(e, t, n) {
  const r = tr(e, "A knowledge check’s questions are an object.");
  nr(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && fe("A knowledge check is for practice or graded.");
  const o = Kt(r.tray, "Name the column answer chips start in.");
  t.includes(o) || fe("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > kt.questions) && fe("A knowledge check has 1 to " + kt.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), c = r.questions.map((f, g) => {
    const y = tr(f, "A question is an object.");
    nr(y, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const b = Kt(y.qid, "Question IDs are short alphanumeric slugs.");
    d.has(b) && fe("Each question has its own ID."), d.add(b);
    const S = yi(y.prompt, kt.prompt, "Question " + (g + 1));
    (!Array.isArray(y.lanes) || y.lanes.length < 1 || y.lanes.length > kt.columns) && fe("Question " + (g + 1) + " has 2 to " + kt.columns + " columns to answer in.");
    const P = y.lanes.map((C) => Kt(C, "Name a question’s columns by their IDs."));
    new Set(P).size !== P.length && fe("Question " + (g + 1) + " names each column once."), P.some((C) => !t.includes(C)) && fe("Question " + (g + 1) + " names a column that is not on the board."), P.includes(o) && fe("Answer chips start in " + o + ", so it is not a choice.");
    const I = { qid: b, prompt: S, lanes: P, cards: [] };
    return y.labels !== void 0 && ((!Array.isArray(y.labels) || y.labels.length !== P.length) && fe("Question " + (g + 1) + " says what each of its columns says, one each."), I.labels = y.labels.map((C) => yi(C, kt.label, "A choice"))), (!Array.isArray(y.cards) || y.cards.length < 1 || y.cards.length > kt.sortCards) && fe("Question " + (g + 1) + " has 1 to " + kt.sortCards + " answer chips."), I.cards = y.cards.map((C) => {
      const N = Kt(C, "Name a question’s answer chips by their IDs.");
      return n.includes(N) || fe("Question " + (g + 1) + " names an answer chip that is not on the board."), i.has(N) && fe("Each answer chip answers one question."), i.add(N), N;
    }), I;
  });
  return { mode: r.mode, tray: o, questions: c };
}
const qd = (e, t) => re().readAnswerQuestions(e, t), Bd = (e, t, n) => re().readQuizKeyEntry(e, t, n);
function Ba(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
const Dd = (e, t) => re().readQuizKey(e, t);
function Da(e, t) {
  const n = e.quiz ?? fe("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && fe("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = tr(o, "A placement is an object.");
    nr(i, ["cardId", "laneId", "index"], "A placement");
    const d = Kt(i.cardId, "A placement names a chip by its ID."), c = Kt(i.laneId, "A placement names a column by its ID."), f = n.questions.find((y) => y.cards.includes(d)) ?? fe("That chip is not an answer on this board.");
    r.has(d) && fe("Place each chip once."), r.add(d), c !== n.tray && !f.lanes.includes(c) && fe("That chip answers question " + (n.questions.indexOf(f) + 1) + ": put it in one of its columns.");
    const g = i.index === void 0 ? 0 : i.index;
    return (typeof g != "number" || !Number.isInteger(g) || g < 0 || g > 24) && fe("A placement’s place is a whole number from 0 to 24."), { cardId: d, laneId: c, index: g };
  });
}
function Fd(e, t) {
  const n = Da(e, t), r = new Map(n.map((f) => [f.cardId, f])), o = e.cards.map((f) => r.has(f.id) ? { ...f, laneId: r.get(f.id).laneId } : { ...f }), i = (f, g) => r.has(f.id) ? r.get(f.id).index : 25 + g, d = o.map((f, g) => ({ card: f, i: g, r: i(f, g) })), c = e.lanes.flatMap((f) => d.filter((g) => g.card.laneId === f.id).sort((g, y) => g.r - y.r || g.i - y.i).map((g) => g.card));
  return { ...e, cards: c };
}
function Hd(e, t) {
  const n = e.quiz ?? fe("This board is not a knowledge check."), r = n.questions.find((g) => g.qid === t) ?? fe("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((g) => o.has(g.id)).map((g) => {
    const y = r.lanes.indexOf(g.id);
    return y >= 0 && r.labels ? { ...g, label: r.labels[y] } : { ...g };
  }), d = new Set(r.cards), c = Ba(e), f = e.behaviour && c ? { ...e.behaviour, rules: e.behaviour.rules.map((g) => g.id === c.id ? { ...g, questions: c.questions.filter((y) => y.qid === t) } : g) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((g) => d.has(g.id)).map((g) => ({ ...g })),
    quiz: { ...n, questions: [{ ...r }] },
    ...f && { behaviour: f }
  };
}
const Gd = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function Ud(e, t, n) {
  return re().gradeResponse(e, { t: "placements", placements: t }, n);
}
function Kd(e) {
  return e.score + " of " + e.max;
}
const lo = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function Yd(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? lo.right : lo.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
const Jd = (e) => re().answerRuleSentence(e), Qd = (e, t, n) => re().answerRuleCheck(e, t, n);
function Fa(e) {
  const t = new Set(e.behaviour?.rules.filter((n) => n.kind === "locked" && n.on).flatMap((n) => n.cards) ?? []);
  return (e.cards ?? []).map((n) => n.id).filter((n) => !t.has(n));
}
function Zd(e, t, n) {
  return re().readResponseKeyEntry(e, t, n);
}
function Xd(e, t) {
  return re().readResponse(e, t);
}
function Vd(e, t, n) {
  return re().gradeResponse(e, t, n);
}
const Ha = ["after-answer", "always", "host"], ec = ["counts", "distribution", "rank", "heat", "edges"];
function tc(e) {
  if (!Ha.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function Xi(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e;
  if (n.as === "distribution") return re().readDistribution(n);
  if (n.as !== void 0 && n.as !== "counts") throw new Error("A tally is counts or a distribution.");
  if (n.as === "counts") {
    const { as: d, ...c } = n;
    return Xi(c, t);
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
const nc = (e) => re().tallyRuleSentence(e);
function Ga(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function Vi(e) {
  const t = e.quiz;
  if (!t) return !0;
  const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
  return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function Ua(e) {
  const t = e.quiz?.tray, n = {};
  for (const r of e.lanes) {
    if (r.id === t) continue;
    const o = e.tally && e.tally.as !== "distribution" ? e.tally : void 0;
    n[r.id] = o?.counts ? o.counts[r.id] ?? 0 : e.cards.filter((i) => i.laneId === r.id).length;
  }
  return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function Ka(e, t, n) {
  const r = new Set(e.behaviour?.rules.filter((b) => b.kind === "write" && b.on).map((b) => b.card) ?? []), o = e.cards.filter((b) => b.laneId === t);
  if (r.size && o.length && o.every((b) => r.has(b.id))) return n ? "Your answer" : "";
  const i = Ga(e);
  if (!i || t === e.quiz?.tray) return null;
  const d = e.tally?.viewer === "host";
  if (i.show === "host" && !d) return null;
  if (i.show === "after-answer" && !d && !Vi(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: c, total: f } = Ua(e), g = c[t] ?? 0, y = f ? Math.round(100 * g / f) : 0;
  return n ? y + " percent, " + g + " of " + f : y + "% · " + g;
}
const Ya = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), or = (e) => {
  const [t, n, r] = e.map(Ya);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, Ja = (e, t) => {
  const [n, r] = [or(e), or(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function es(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; or(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(Ja(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const ki = Object.freeze({
  backgroundColor: zo.sticky.style.backgroundColor,
  textColor: zo.sticky.style.foregroundColor,
  borderColor: es(zo.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), oc = "#fffdf6", Qa = 48, _t = 44, xt = 4, It = 40, Cr = 22, ts = 84, bi = (e) => Math.min(_t, Math.max(Cr, Math.ceil(e * 1.45) + 14)), Or = 98, Za = 88, Xa = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function ns(e, t, n, r = 228, o = Cr, i = !0) {
  if (!i) {
    const y = Math.min(r, n), b = t + Or - xt - o, S = { x: e + 8, y: t + 6, width: r, height: Math.max(It, b - xt - (t + 6)) }, P = { x: e + 8 + Math.round((r - y) / 2), y: b, width: y, height: o };
    return { label: S, counter: P, strip: { x: e + 8, y: S.y + It + xt, width: r, height: _t } };
  }
  const d = { x: e + 8, y: t + 6, width: r - Qa, height: It }, c = d.y + d.height + xt, f = Math.min(ts, n), g = { x: e + 8 + r - _t - xt - f, y: c + (_t - o) / 2, width: f, height: o };
  return { label: d, counter: g, strip: { x: e + 8, y: c, width: r, height: _t } };
}
function Va(e, t, n, r = 228, o = Cr, i = It) {
  const d = Math.min(ts, n), c = Math.max(It, Math.min(i, Or - 6 - xt)), f = { x: e + 8, y: t + 6, width: r - d - xt, height: c }, g = { x: e + 8 + r - d, y: t + 6 + Math.max(0, Math.round((It - o) / 2)), width: d, height: o };
  return { label: f, counter: g, strip: { x: e + 8, y: f.y + It + xt, width: r, height: _t } };
}
function el(e, t, n) {
  const r = Math.max(1, Math.floor(n / (t * 0.55)));
  return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function Do(e, t, n, r) {
  for (let g = t; g > 11; g--) {
    const y = Math.max(1, Math.floor(n / (g * 0.55)));
    if (e.split(`
`).reduce((S, P) => S + Math.max(1, Math.ceil(P.length / y)), 0) * g * 1.3 <= r) return { text: e, fontSize: g };
  }
  const o = Math.min(t, 11), d = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= d) return { text: e, fontSize: o };
  const c = e.slice(0, Math.max(1, d - 1)), f = c.lastIndexOf(" ");
  return { text: (f > d / 2 ? c.slice(0, f) : c).trimEnd() + "…", fontSize: o };
}
function rc(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function tl(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), d = e.find((f) => f.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((f) => f.name === "caption-" + i) : void 0), c = d?.name.startsWith("lane-") ? e.find((f) => f.name === "caption-" + i && f.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...d && { label: r(d) }, ...c && { caption: r(c) } };
  }) };
}
const Cn = 5, os = (e) => e.points ?? 1;
function rr(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? os(r) : 0), 0);
}
function nl(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (f) => ({ laneId: f, label: e.lanes.find((g) => g.id === f)?.label ?? f, weight: rr(e, f) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, d = i > 0 ? "for" : i < 0 ? "against" : "even", c = !r.weight && !o.weight ? "Nothing weighed yet" : d === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (d === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: d, score: i, words: c };
}
function ol(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= Cn ? { label: n[1].trim(), weight: r } : { label: t };
}
const ic = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function sc(e) {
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
function rl(e, t) {
  const n = e.panels.find((r) => r.id === t);
  return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function ac(e, t) {
  return rl(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const rs = ["firstPrint", "secondPrint", "thirdPrint"], is = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function lc(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const t = e;
  if (t.kind !== void 0 && t.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (t.version !== 1) throw new Error("Unknown darkroom version.");
  if (t.route !== null && t.route !== "start" && t.route !== "opener") throw new Error("Unknown return path.");
  const n = { ...is, route: t.route };
  for (const r of rs) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function dc(e = new URLSearchParams()) {
  const t = { ...is };
  for (const r of rs) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (t[r] = o);
  }
  const n = e.get("route");
  return (n === "start" || n === "opener") && (t.route = n), t;
}
function cc(e) {
  const t = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + t;
}
const uc = ["answer", "arrive", "all-placed", "host"], il = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), fc = (e) => re().readRevealBody(e), hc = (e, t) => re().readWriteBody(e, t), pc = (e) => re().revealRuleSentence(e), mc = (e, t) => re().writeRuleSentence(e, t);
function vi(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function Kn(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function xi(e, t) {
  const n = String(t ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim(), r = e.private ? e.maxChars : Math.min(e.maxChars, il.cardLabel);
  return Array.from(n).slice(0, r).join("").trimEnd();
}
function sl(e) {
  const t = { ...e };
  return e.xPos !== void 0 && t.x === void 0 && (t.x = e.xPos, delete t.xPos), e.yPos !== void 0 && t.y === void 0 && (t.y = e.yPos, delete t.yPos), e.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = e.foregroundColor, delete t.foregroundColor), e.shapeHint !== void 0 && t.shape === void 0 && (t.shape = dl(e.shapeHint), delete t.shapeHint), e.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = e.svgString, delete t.svgString), e.blnStraight !== void 0 && (t.isStraightLine = e.blnStraight, delete t.blnStraight), ll(t), t;
}
function al(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.width !== void 0 || t.height !== void 0;
}
function ll(e) {
  return e && al(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function Fo(e) {
  const t = { ...e };
  return t.xPos = e.x, t.yPos = e.y, t.foregroundColor = e.fontColor, e.shape && (t.shapeHint = e.shape), e.svgContent && (t.svgString = e.svgContent), t;
}
function kn(e) {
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
function dl(e) {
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
function bn() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
const Yt = {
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
}, cl = "var(--slatebox-board-font, system-ui, sans-serif)", ir = "http://www.w3.org/2000/svg", Ii = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function dt(e, t, n) {
  const r = document.createElementNS(ir, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", Ii(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", Ii(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
function Ho(e, t, n) {
  n && (t.setAttribute("data-board-anim", n.kind), Ca() && re().animateOnce(e, t, n));
}
function Jt(e, t, n, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, d = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const c = [];
  for (const f of t)
    if (f.t === "line") {
      const g = dt("line", {
        x1: f.x1,
        y1: f.y1,
        x2: f.x2,
        y2: f.y2,
        "stroke-width": f.width ?? 1,
        ...f.dash ? { "stroke-dasharray": f.dash } : {},
        ...f.role ? { "data-board-layer": f.role } : {}
      }, { stroke: f.color });
      e.appendChild(g), Ho(e, g, f.anim);
    } else if (f.t === "rect") {
      const g = dt("rect", {
        x: f.x,
        y: f.y,
        width: Math.max(0, f.w),
        height: Math.max(0, f.h),
        rx: f.rx ?? 0,
        ...f.opacity !== void 0 ? { opacity: f.opacity } : {},
        ...f.role ? { "data-board-layer": f.role } : {}
      }, { fill: f.color });
      e.appendChild(g), Ho(e, g, f.anim);
    } else if (f.t === "text") {
      const g = dt("text", {
        x: f.x,
        y: f.y,
        "font-size": f.size ?? 13,
        "text-anchor": f.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...f.bold ? { "font-weight": 600 } : {},
        ...f.role ? { "data-board-layer": f.role } : {},
        ...f.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: f.color, ...f.halo ? { stroke: f.halo } : {} });
      g.style.setProperty("font-family", f.font ?? cl), f.lines && f.lines.length > 1 ? f.lines.forEach((y, b) => {
        const S = dt("tspan", { x: f.x, dy: b ? f.lineHeight ?? Math.round((f.size ?? 13) * 1.25) : 0 });
        S.textContent = b < f.lines.length - 1 ? y + " " : y, g.appendChild(S);
      }) : g.textContent = f.text, e.appendChild(g);
    } else {
      if (f.unlink && n) {
        const { cardId: y, waitsOn: b, label: S } = f.unlink, P = b + ">" + y, I = r?.armed === P, C = dt("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": P,
          "aria-label": I ? S + ". " + (f.unlink.armed ?? "Tap again to remove it") + "." : S,
          role: "button",
          tabindex: 0,
          ...I ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: I ? Yt.refuse : "transparent" });
        let N = !1;
        C.addEventListener("pointerdown", (L) => {
          L.stopPropagation(), N = L.pointerType === "touch" || L.pointerType === "pen";
        }), C.addEventListener("click", (L) => {
          if (L.stopPropagation(), N && r && r.armed !== P) {
            r.arm(P);
            return;
          }
          r?.arm(null), n(y, b);
        }), C.addEventListener("keydown", (L) => {
          L.key !== "Enter" && L.key !== " " || (L.preventDefault(), L.stopPropagation(), n(y, b));
        }), C.addEventListener("focus", () => {
          C.style.setProperty("stroke", Yt.accept), C.setAttribute("opacity", "0.35");
        }), C.addEventListener("blur", () => {
          I || (C.style.setProperty("stroke", "transparent"), C.removeAttribute("opacity"));
        }), e.appendChild(C), c.push(C);
      } else if (f.pick && o) {
        const { key: y, label: b } = f.pick, S = dt("path", {
          d: f.d,
          fill: "none",
          "stroke-width": f.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": y,
          "data-board-pick": "",
          "aria-label": b,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        S.addEventListener("pointerdown", (P) => P.stopPropagation()), S.addEventListener("click", (P) => {
          P.stopPropagation(), o(y);
        }), S.addEventListener("keydown", (P) => {
          P.key !== "Enter" && P.key !== " " || (P.preventDefault(), P.stopPropagation(), o(y));
        }), S.addEventListener("focus", () => {
          S.style.setProperty("stroke", Yt.accept), S.setAttribute("opacity", "0.35");
        }), S.addEventListener("blur", () => {
          S.style.setProperty("stroke", "transparent"), S.removeAttribute("opacity");
        }), e.appendChild(S), c.push(S);
      }
      const g = dt(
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
      if (e.appendChild(g), Ho(e, g, f.anim), f.arrow) {
        const { x: y, y: b, angle: S } = f.arrow;
        e.appendChild(dt("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${y} ${b}) rotate(${S})`, "pointer-events": "none" }, { fill: f.color }));
      }
      if (f.unlink && r?.armed === f.unlink.waitsOn + ">" + f.unlink.cardId && f.arrow) {
        const y = f.arrow.note ?? { x: f.arrow.x - 6, y: f.arrow.y - 14 }, b = dt("text", {
          x: y.x,
          y: y.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: Yt.refuse });
        b.textContent = f.unlink.armed ?? "Tap again to remove this link", e.appendChild(b);
      }
    }
  d && c.find((f) => f.getAttribute("data-board-link") === d)?.focus({ preventScroll: !0 });
}
function Ai(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function ul(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(ir, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(ir, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let d = !1;
  const c = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !d && i.parentNode === r && Ai(i) && r.appendChild(i);
  }) : null;
  c?.observe(r, { childList: !0 });
  let f = null, g;
  const y = {
    armed: null,
    arm(S) {
      clearTimeout(g), y.armed = S, S && (g = setTimeout(() => y.arm(null), 5e3), f?.[2].announce?.(f[2].boardFocused && f[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), f && b.draw(...f);
    }
  }, b = {
    draw(S, P, I) {
      if (d || !r) return;
      f = [S, P, I];
      const { origin: C } = I, N = t(P ?? S, I, S), L = (A) => A.t === "text" && (A.role === "clamp" || A.role === "refusal") || A.t === "rect" && !!A.role?.startsWith("grip-");
      for (const A of [o, i])
        A.setAttribute("transform", `translate(${C.x} ${C.y})`), A.toggleAttribute("data-workshop-focused", !!I.boardFocused);
      Jt(o, N.filter((A) => !L(A)), I.onUnlink, y, I.onPick), Jt(i, N.filter(L));
      const l = I.above && I.above.parentNode === r ? I.above : null, x = l ? l.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== l) && r.insertBefore(o, x === o ? o.nextSibling : x), i.firstChild && (i.parentNode !== r || Ai(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      d = !0, c?.disconnect(), clearTimeout(g), o.remove(), i.remove();
    }
  };
  return b;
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
}, Yn = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, fl = (e) => e.replace(/\.$/, ""), hl = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Lr(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return pl(e);
  const t = [], n = nl(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const d = i.severity === "warn" || void 0, c = (f) => t.push(d ? { ...f, warn: d } : f);
    if (i.kind === "bin" && i.lane) c({ icon: "bin", text: Yn(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) c({ icon: "gate", text: Yn(e, i.into) + " needs " + (i.needs ?? []).map((f) => hl[f] ?? f).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) c({ icon: "step", text: "One column at a time", seams: r.slice(1).map((f, g) => [r[g], f]) });
      else {
        const f = i.from, g = i.to.filter((y) => Math.abs(r.indexOf(y) - r.indexOf(f)) === 1).map((y) => [f, y]);
        c({ icon: "oneway", text: Yn(e, f) + " → " + i.to.map((y) => Yn(e, y)).join(" or ") + " only", seams: g });
      }
  }
  return t;
}
function pl(e) {
  if (!va()) return [];
  let t;
  try {
    t = ze().lines(e);
  } catch {
    return [];
  }
  const n = [];
  for (const r of t) {
    const o = fl(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, d = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    n.push({ icon: d, text: ml(o), ...i && { warn: i } });
  }
  return n;
}
function ml(e) {
  const t = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(t) ? "Weekends skipped" : /^A slip pushes the/i.test(t) ? "A slip pushes what waits" : / is a hard line/i.test(t) ? "Hard line" : /^Every task ends by (.*)$/i.test(t) ? t.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(t) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(t) ? "One stage at a time" : /^A won deal needs an amount$/i.test(t) ? "Won needs an amount" : t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, "") + "…" : t;
}
const At = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function ss(e, t, n, r, o = 12) {
  const i = o / 12, d = (f) => f.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (g, y, b) => `A${+y * i} ${+b * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (g, y, b) => `${+(t + +y * i).toFixed(1)},${+(n + +b * i).toFixed(1)}`), c = (f, g = 1.6) => ({ t: "path", d: d(f), color: r, width: g * i });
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
const Mr = (e, t, n, r, o) => `M${e + o},${t} H${e + n - o} A${o},${o} 0 0 1 ${e + n},${t + o} V${t + r - o} A${o},${o} 0 0 1 ${e + n - o},${t + r} H${e + o} A${o},${o} 0 0 1 ${e},${t + r - o} V${t + o} A${o},${o} 0 0 1 ${e + o},${t} Z`;
function Qt(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + At(e.text, 13 * t, n) + 10 * t);
}
function vn(e, t, n, r, o = {}) {
  const i = 24 * r, d = 10 * r, c = n.icon ? 17 * r : 0, f = o.width ?? Qt(n, r, o.bold), g = o.ink ?? ge.chipInk, y = [{
    t: "path",
    d: Mr(e, t, f, i, i / 2),
    color: n.warn ? ge.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? ge.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && y.push(...ss(n.icon, e + d, t + 6 * r, g, 12 * r));
  const b = o.width !== void 0 && !n.icon;
  return y.push({
    t: "text",
    x: b ? e + f / 2 : e + d + c,
    y: t + 16.5 * r,
    text: n.text,
    color: g,
    size: 13 * r,
    role: o.role ?? "legend",
    ...b && { anchor: "middle" },
    ...o.bold && { bold: !0 }
  }), y;
}
const wl = (e, t) => Math.round(24 * t + At(e.toUpperCase(), 13 * t, !0) * 1.22);
function Si(e, t, n, r, o = as) {
  return [
    { t: "path", d: Mr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...ss(e, t - 6, n - 6, o.badgeInk)
  ];
}
const as = {
  title: ge.title,
  chip: ge.chip,
  chipInk: ge.chipInk,
  kicker: ge.focus,
  kickerInk: ge.focusInk,
  badge: ge.badge,
  badgeInk: ge.badgeInk,
  badgeLine: ge.badgeLine
};
function sr(e) {
  const t = e.appearance?.palette;
  if (!t) return as;
  const n = Ir(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const Ci = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function gl(e, t, n, r, o = !0) {
  const i = e.split(/\s+/).filter(Boolean), d = [];
  let c = "";
  for (const y of i) {
    const b = c ? c + " " + y : y;
    c && At(b, t, o) > n ? (d.push(c), c = y) : c = b;
  }
  if (c && d.push(c), d.length <= r) return d;
  const f = d.slice(0, r);
  let g = f[r - 1];
  for (; g.length > 1 && At(g + "…", t, o) > n; ) g = g.replace(/\s*\S+$/, "") || g.slice(0, -1);
  return f[r - 1] = g.replace(/[\s,.;:–-]+$/, "") + "…", f;
}
const yl = "Preview · not added yet", ar = 24, On = 6, kl = 2.5, lr = (e) => Math.round(Math.min(On, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, Xn = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function ls(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(On, Math.max(1, n.scale ?? 1)), d = i > kl || n.lesson ? [] : Lr(e), c = n.lesson ? ar : 18, f = c * i, g = (n.lesson ? ar + 12 : 30) * i, y = (Z, Ce) => {
    const oe = (n.narrow && Ce <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (At(Z, c * Ce, !0) <= oe) return Z;
    const se = Math.max(3, Math.floor(oe / (c * Ce * 0.58)) - 1);
    return Z.slice(0, se).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, b = e.callout, S = !b || !!b.text, P = Math.min(i, 1.6), I = 26 * P, C = Math.round(I * 1.24), N = 1.15 * P, L = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, l = b ? gl(b.text ?? e.title, I, L, 4) : [], x = y(e.title, i), A = t.width, O = [], M = [S ? 2 + At(y(e.title, 1), c, !0) + 14 : 2];
  n.narrow && d.length && (M[0] = 1 / 0, M.push(2));
  for (const Z of d) {
    const Ce = Qt(Z, 1);
    let oe = M.findIndex((se) => se + Ce <= A);
    oe < 0 && (M.push(2), oe = M.length - 1), O.push({ x: M[oe], row: oe, item: Z, width: Ce }), M[oe] += Ce + 6;
  }
  const D = r + t.width, H = O.flatMap((Z) => {
    const Ce = r + Math.round(Z.x * i);
    let oe = Z.item, se = Qt(oe, i);
    if (Ce + se > D) {
      let ue = oe.text;
      const nt = (Le) => Ce + Qt({ ...oe, text: Le + "…" }, i) <= D;
      for (; ue.length > 1 && !nt(ue); ) ue = ue.replace(/\s*\S+$/, "") === ue ? ue.slice(0, -1) : ue.replace(/\s*\S+$/, "") || ue.slice(0, -1);
      if (!nt(ue)) return [];
      oe = { ...oe, text: ue.replace(/[\s,.;:–-]+$/, "") + "…" }, se = Qt(oe, i);
    }
    return [{ x: Ce, row: Z.row, item: oe, width: se }];
  }), $ = !S && !O.length ? 0 : Math.max(1, ...O.map((Z) => Z.row + 1)), _ = o - 14 * i - $ * g, J = 24 * N, ee = b ? _ - ($ ? 6 * i : 0) - l.length * C - 10 * P - J : _, G = b ? wl(b.kicker, N) : 0, q = b ? r + 2 + Math.max(G, ...l.map((Z) => At(Z, I, !0))) : r, Y = !!(n.focused || n.draft), Ne = n.narrow ? 8 : 16, Me = Y ? { x: r - Ne, y: ee - 18 * i, width: t.width + 2 * Ne, height: o + t.height + Ne - (ee - 18 * i) } : null, Re = Math.max(i, n.tagScale ?? i), Te = Me ? Me.y - 12 * Re : ee, V = Math.max(S ? r + 2 + At(x, f, !0) : r, q);
  return {
    k: i,
    tagK: Re,
    legend: d,
    placed: H,
    rows: $,
    title: x,
    titleShown: S,
    titleY: _,
    titleSize: f,
    titleRight: V,
    rowH: g,
    frame: Me,
    top: Te,
    callout: b ? { kicker: b.kicker, y: ee, kickerK: N, kickerH: J, kickerWidth: G, prompt: l, promptSize: I, promptLead: C, promptScale: P } : null
  };
}
function dr(e, t, n = {}) {
  const r = ls(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((y) => y.x + y.width)), d = o ? o.x : 0, c = r.top, f = Math.max(o ? o.x + o.width : t.width, i), g = o ? o.y + o.height : t.height;
  return { x: d, y: c, width: f - d, height: g - c };
}
function Oi(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: d, titleShown: c, titleY: f, titleSize: g, rowH: y, frame: b, callout: S } = ls(e, t, n), P = !!n.lesson, I = t.x ?? 0, C = sr(e), N = [];
  if (b) {
    const L = Mr(b.x, b.y, b.width, b.height, 18);
    n.focused && N.push({ t: "path", d: L, color: ge.focus, width: 12, strokeOpacity: 0.1, fill: ge.focusTint, role: "focus-glow" }), N.push({
      t: "path",
      d: L,
      color: n.focused ? ge.focus : ge.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (S) {
    N.push(...vn(I + 2, S.y, { text: S.kicker.toUpperCase() }, S.kickerK, { fill: C.kicker, ink: C.kickerInk, bold: !0, role: "board-callout-kicker", width: S.kickerWidth }));
    const L = S.y + S.kickerH + 10 * S.promptScale + S.promptSize * 0.92;
    N.push({
      t: "text",
      x: I + 2,
      y: L,
      text: S.prompt.join(" "),
      lines: S.prompt,
      lineHeight: S.promptLead,
      color: C.title,
      size: S.promptSize,
      bold: !0,
      role: "board-callout",
      font: Ci
    });
  }
  c && N.push({
    t: "text",
    x: I + 2,
    y: f + (P ? ar + 3 : 19) * r,
    text: d,
    color: C.title,
    size: g,
    bold: !0,
    role: "board-title",
    ...P && { font: Ci }
  });
  for (const L of i) N.push(...vn(L.x, f + L.row * y + 2 * r, L.item, r, { fill: C.chip, ink: C.chipInk }));
  if (b) {
    const L = b.y - 12 * o;
    if (n.focused) {
      const l = { text: "Editing" };
      N.push(...vn(b.x + 18, L, l, o, { fill: ge.focus, ink: ge.focusInk, bold: !0, role: "focus-tag" })), N.push(...vn(
        b.x + 18 + Qt(l, o, !0) + 6 * o,
        L,
        { text: "Done" },
        o,
        { fill: ge.halo, ink: ge.focus, line: ge.focus, bold: !0, role: "focus-done" }
      ));
    } else
      N.push(...vn(b.x + 18, L, { text: yl }, o, { fill: ge.previewFill, ink: ge.previewInk, bold: !0, role: "draft-tag" }));
  }
  return N;
}
function Li(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((d) => d.laneId === i);
  for (const i of Lr(e)) {
    const d = i.lane ? o(i.lane) : void 0;
    if (d) {
      const { label: c, strip: f } = ns(d.x, d.y, 0);
      r.push(...Si(i.icon, c.x + _t / 2, f.y + f.height / 2, "badge-" + i.lane, sr(e)));
    }
    for (const [c, f] of i.seams ?? []) {
      const g = o(c), y = o(f);
      !g || !y || g.row !== y.row || r.push(...Si(i.icon, (g.x + g.width + y.x) / 2, g.y + Or + Za / 2, "seam-" + c + ">" + f, sr(e)));
    }
  }
  return r;
}
function bl(e) {
  const t = Lr(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const wc = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, Mi = "http://www.w3.org/2000/svg";
function Ti(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function vl(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(Mi, "g") : null, r = typeof document < "u" ? document.createElementNS(Mi, "g") : null;
  for (const y of [n, r])
    y?.setAttribute("data-board-chrome", ""), y?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const d = (y) => ({ layout: y.layout, focused: y.focused, draft: y.draft, scale: y.scale, tagScale: y.tagScale, narrow: y.narrow, places: y.places, room: y.room, ...y.lesson && { lesson: !0 } }), c = (y, b) => {
    const S = dr(y.board, y.size, b);
    return { x: y.origin.x + S.x, y: y.origin.y + S.y, width: S.width, height: S.height };
  }, f = (y) => ({ ...d(y), focused: !1, draft: !1, scale: 1, tagScale: 1 }), g = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(y) {
      if (!i) return null;
      const b = Math.min(i.maxScale ?? On, lr(y));
      return c(i, { ...d(i), scale: b, tagScale: i.maxScale === 1 ? 1 : Xn(y, !!(i.narrow && !i.draft), b) });
    },
    plainBox() {
      return i ? c(i, f(i)) : null;
    },
    paintPlain(y, b) {
      if (!i) return;
      const S = f(i);
      y.removeAttribute("data-workshop-focused"), Jt(y, Oi(i.board, { width: i.size.width, height: i.size.height }, S)), b && (b.removeAttribute("data-workshop-focused"), Jt(b, Li(i.board, S)));
    }
  };
  return Ti(e).add(g), {
    draw(y) {
      if (o || !t || !n || !r) return;
      i = y;
      const b = d(y);
      for (const I of [n, r])
        I.setAttribute("transform", `translate(${y.origin.x} ${y.origin.y})`), I.toggleAttribute("data-workshop-focused", !!y.focused), I.toggleAttribute("data-workshop-draft", !!y.draft), I.setAttribute("data-board-scope", y.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", bl(y.board)), Jt(n, Oi(y.board, { width: y.size.width, height: y.size.height }, b)), Jt(r, Li(y.board, b));
      const S = n.querySelector('[data-board-layer="focus-done-box"]');
      if (S && y.onDone) {
        const I = y.onDone;
        S.setAttribute("role", "button"), S.setAttribute("tabindex", "0"), S.setAttribute("aria-label", "Done changing " + y.board.title), S.setAttribute("pointer-events", "all"), S.setAttribute("cursor", "pointer"), S.addEventListener("pointerdown", (C) => C.stopPropagation()), S.addEventListener("click", (C) => {
          C.stopPropagation(), I();
        }), S.addEventListener("keydown", (C) => {
          const N = C.key;
          N !== "Enter" && N !== " " || (C.preventDefault(), C.stopPropagation(), I());
        });
      }
      const P = y.under && y.under.parentNode === t ? y.under : null;
      P ? n.nextSibling !== P && t.insertBefore(n, P) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
    },
    pulse() {
      if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
      const y = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], b = y.length ? y : [...n.querySelectorAll('[data-board-layer="board-title"]')];
      let S = !1;
      for (const P of b)
        typeof P.animate == "function" && (P.style.setProperty("transform-box", "fill-box"), P.style.setProperty("transform-origin", "left center"), P.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), S = !0);
      return S;
    },
    destroy() {
      o = !0, Ti(e).delete(g), n?.remove(), r?.remove();
    }
  };
}
const cr = "handle-_link-", ur = "handle-_route-", Ln = 40, ds = 44;
function Go(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(Ln, Math.ceil(ds / t)));
}
function cs(e) {
  if (e.startsWith(cr)) return { kind: "link", from: e.slice(cr.length) };
  if (e.startsWith(ur)) {
    const [t, n] = e.slice(ur.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const us = (e) => !!e.lanes[0]?.station, Ct = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function Tr(e) {
  const { places: t } = tt(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function Ei(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, d = t.y - o, c = i ? e.width / 2 / Math.abs(i) : 1 / 0, f = d ? e.height / 2 / Math.abs(d) : 1 / 0, g = Math.min(c, f), y = Math.hypot(i, d) || 1;
  return { x: r + i * g + i / y * n, y: o + d * g + d / y * n };
}
function fs(e) {
  if (!us(e)) return [];
  const t = Tr(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const d = t.get(i);
        if (!d) continue;
        const c = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, f = { x: d.x + d.width / 2, y: d.y + d.height / 2 }, g = Ei(o, f, -8), y = Ei(d, c, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: g.x, y1: g.y, x2: y.x, y2: y.y });
      }
  }
  return n;
}
function xl(e, t) {
  for (const [n, r] of Tr(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function hs(e, t, n = Ln) {
  if (!us(e)) return [];
  const r = Tr(e), o = n / Ln, i = (c, f, g, y, b) => ({ options: {
    id: c,
    name: y,
    text: b ? "+" : "",
    xPos: t.x + f - n / 2,
    yPos: t.y + g - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: ut(n, n, n / 2),
    backgroundColor: b ? "#2f5fd0" : "#fffef8",
    foregroundColor: b ? "#ffffff" : "#2f5fd0",
    borderColor: b ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), d = [];
  for (const c of e.lanes) {
    const f = r.get(c.id);
    f && d.push(i(cr + c.id, f.x + f.width, f.y + f.height, "Draw a path from " + c.label, !0));
  }
  for (const c of fs(e))
    d.push(i(ur + c.from + "~" + c.to, c.x2, c.y2, "End of the path from " + Ct(e, c.from) + " to " + Ct(e, c.to), !1));
  return d;
}
function Il(e, t) {
  const n = cs(t);
  return n ? n.kind === "link" ? `Draw a path from ${Ct(e, n.from)}: drag it onto another step.` : `End of the path from ${Ct(e, n.from)} to ${Ct(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function Al(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((d) => d.id === t.from);
  if (!r?.station || !e.lanes.some((d) => d.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${Ct(e, n)}.` };
  const o = t.kind === "route" ? r.station.next.filter((d) => d !== t.to) : r.station.next, i = e.lanes.map((d) => d.id === r.id ? { ...d, station: { ...d.station, next: [...o, n] } } : d);
  return { next: { ...e, lanes: i } };
}
function Sl(e, t) {
  const n = [], r = [];
  for (const o of t.lanes) {
    const i = e.lanes.find((c) => c.id === o.id)?.station?.next ?? [], d = o.station?.next ?? [];
    for (const c of i) d.includes(c) || n.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: c } });
    for (const c of d) i.includes(c) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: c } });
  }
  return [...n, ...r];
}
function Cl(e, t) {
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? Ln, i = Math.max(24, o * ds / Ln);
  for (const d of fs(e)) {
    const c = Ct(e, d.from) + " to " + Ct(e, d.to), f = `M ${d.x1} ${d.y1} L ${d.x2} ${d.y2}`, g = !r && t.picked === d.key;
    n.push(r ? { t: "path", d: f, color: "transparent", width: 3, hit: i, unlink: { cardId: d.to, waitsOn: d.from, label: "Remove the path from " + c, armed: "Tap again to remove this path" } } : { t: "path", d: f, color: g ? Yt.accept : "transparent", width: g ? 5 : 3, hit: i, pick: { key: d.key, label: "Path from " + c + (g ? ", selected" : "") } });
  }
  if (t.clamp) {
    const d = hs(e, { x: 0, y: 0 }, o).find((g) => g.options.id === t.clamp.name)?.options, c = d ? d.xPos + o + 6 : 0, f = d ? d.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: c, y: f, text: t.clamp.text, color: Yt.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let ps = null;
const fr = /* @__PURE__ */ new Set();
function gc(e) {
  ps = e;
  for (const t of fr) t();
}
const $i = "#1f7a5c", Pi = "#5b9a85", Uo = "#c2410c", Ol = "#a8761b", Ll = {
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
}, Ni = { canMove: !1, canSelect: !1 }, Ko = "A card's line joins notes and cards on its own board.", xn = /* @__PURE__ */ new WeakMap();
function Ml(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function yc(e, t, n = {}) {
  const r = $n(n.scope);
  let o = le(t);
  const i = n.kit, d = (s) => !!pe(s) && !i;
  if (d(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const c = i?.layer(e) ?? (o.lanes[0]?.station ? ul(e, Cl) : void 0), f = n.chrome === !1 ? null : vl(e);
  let g = 1, y = 1, b = null, S = null, P = /* @__PURE__ */ new Set(), I = null, C = null;
  const N = !!n.draft, L = !!n.still, l = Number(n.chromeMaxScale), x = L ? 1 : Math.min(On, Math.max(1, Number.isFinite(l) ? l : On));
  let A = !!n.readOnly || N || L;
  const O = !!n.answering, M = !!n.lesson, D = (s) => !!o.quiz?.questions.some((a) => a.cards.includes(s)) || o.kind === "axis" && Fa(o).includes(s);
  let H = n.release ?? null, $ = n.earlier ?? null;
  const _ = (s) => O && !!i?.cardOfPart && D(i.cardOfPart(o, s) ?? ""), J = (s) => O && Kn(o).has(s), ee = new Map(Object.entries(n.written ?? {}).filter(([, s]) => typeof s == "string").map(([s, a]) => [s, String(a)]));
  let G = A || d(o), q = !1;
  const Y = /* @__PURE__ */ new Map(), Ne = /* @__PURE__ */ new Map(), Me = /* @__PURE__ */ new Map(), Re = /* @__PURE__ */ new Map(), Te = /* @__PURE__ */ new Map();
  let V = null, Z = null, Ce = null, oe = null, se = null;
  const ue = /* @__PURE__ */ new Map(), nt = /* @__PURE__ */ new Map(), Le = /* @__PURE__ */ new Map();
  let be = null, Ee = null;
  function Ot(s, a) {
    Ee && clearTimeout(Ee.timer), Ee = { name: s, reason: a, timer: setTimeout(() => {
      Ee = null, q || U(C ?? o);
    }, 3e3) };
  }
  let Ue = Promise.resolve(), Qe = null, me = _i(n.layout, M), Ie = me;
  const on = { ...n.style, ...M && { lesson: !0 } };
  let qe = /* @__PURE__ */ new Map(), Be = /* @__PURE__ */ new Set(), qt = null, De = !1, Pn = n.controls ?? "off", Lt = null, bo = null;
  const zr = () => Ht();
  fr.add(zr);
  let rn = Go(1), Nn = null, sn = null, Mt = null, Rn = !1;
  const _e = /* @__PURE__ */ new Map();
  at(o);
  const te = n.origin ? { x: n.origin.x, y: n.origin.y } : El(e), _n = r ? r + ":" : "", Fe = (s) => Te.get(s) ?? (_n ? s.startsWith(_n) ? s.slice(_n.length) : null : s), jr = (s) => Oe(s)?.kind === "column" && !/^column-q-/.test(Fe(s) ?? ""), Oe = (s) => {
    const a = Fe(s);
    return a === null ? null : Ml(a);
  };
  function Ae(s) {
    const a = Re.get(s);
    if (a) return a;
    const u = _n + s;
    if (Y.has(u) && !Te.has(u) || !e.nodes.one?.(u)) return u;
    const p = Ws(u, (w) => !!e.nodes.one?.(w) || Te.has(w));
    return Re.set(s, p), Te.set(p, s), console.warn(`WORKSHOP: the slate already has a note named "${u}". It stays the slate's own; the workshop draws its note as "${p}".`), p;
  }
  function an(s, a = 1) {
    let u = [];
    try {
      u = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", p);
    }
    return u.length ? wd(s, u, a) : { x: s.x, y: s.y };
  }
  function Bs(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", h);
    }
    const { width: u, height: p } = i ? i.places(o, me) : at(o);
    let w = 1 / 0;
    for (const h of a)
      [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.x >= te.x + u && h.y < te.y + p && h.y + h.height > te.y && (w = Math.min(w, h.x - 32 - te.x));
    return Number.isFinite(w) ? { ...s, maxWidth: w } : s;
  }
  function Ds(s) {
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (u) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", u);
    }
    return a.some((u) => [u.x, u.y, u.width, u.height].every(Number.isFinite) && s.x < u.x + u.width && s.x + s.width > u.x && s.y < u.y + u.height && s.y + s.height > u.y);
  }
  function Fs(s, a) {
    const u = [...xn.get(e) ?? []].filter((k) => k !== xo);
    if (!u.length) return null;
    const { id: p, note: w } = ei(s, a), h = { id: p, options: w }, m = Qo(o, s).some((k) => o.cards.some((v) => v.id !== s && (v.id === k.parentId || v.id === k.childId)));
    for (const k of u) {
      let v = null;
      try {
        v = k.verdict(h, a);
      } catch (T) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", T);
      }
      if (v) return { board: k, ...v, reason: m ? Ko : v.reason };
    }
    return null;
  }
  function Hs(s, a, u, p) {
    const { added: w, answer: h } = jn(a, u, "", !0), m = an(u), k = () => {
      if (!w || e.nodes.one(w.id) !== w) return;
      let v;
      try {
        v = s.take(w, p, m);
      } catch (W) {
        console.warn("WORKSHOP: another board could not take the card", W);
      }
      if (v === "taken") return;
      const T = Math.round(m.x), E = Math.round(m.y);
      w.position?.(T, E, () => e.updateSelectionResizeRotate?.(), void 0, bn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Fo({ ...w.options, x: T, y: E })] });
    };
    !h || typeof h.then != "function" ? k() : h.then((v) => {
      v === !0 && !q && k();
    }, () => {
    });
  }
  const Ze = {
    governs(s) {
      if (Y.get(s.id) !== s) return null;
      const a = Oe(s.id)?.kind;
      return a === "card" && O && J(Oe(s.id).key) ? { canMove: !1, canEditText: !G && !C, canConnect: !1, viewOnlyEdit: !0 } : a === "card" && O ? { canMove: !G && D(Oe(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : a === "card" ? { canMove: !G, canEditText: !G && !C && o.kind !== "release-plan", canConnect: fn() } : a === "lane" ? { canMove: !1, canEditText: !G && !C && !O } : a === "handle" && O ? _(Fe(s.id)) ? { canMove: !G && !C, canEditText: !1, canConnect: !1, viewOnlyMove: !0, cursor: "ew-resize", edgePan: !1 } : Ni : a === "handle" ? { canMove: !G && !C && !O, canEditText: !1, ...!me.narrow && { cursor: i ? "ew-resize" : "grab" }, ...me.narrow && { edgePan: !1 } } : Ni;
    },
    onStart(s, a) {
      const u = Oe(s.id), p = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (u.kind === "handle") {
        const m = G || C ? null : i ? i.handleDrag(o, Fe(s.id), p, me) : fa(Fe(s.id));
        return m ? (ye(), mt(), Ee && (clearTimeout(Ee.timer), Ee = null), I = { name: Fe(s.id), follow: m, last: null }, !0) : !1;
      }
      const w = u.key;
      if (G || C || !o.cards.some((m) => m.id === w) || O && !D(w)) return !1;
      ye(), mt();
      let h = null;
      try {
        h = (i?.chooser ?? n.chooseCandidate)?.(o, w, p, me) ?? null;
      } catch (m) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", m);
      }
      return V = { cardId: w, evaluate: h, grab: p, outcome: { kind: "home" } }, U(o, { skip: w }), !0;
    },
    onMove(s, a) {
      if (I) {
        I.last = I.follow(st(a)), U(I.last.next, { grip: I.name, layout: Bs(I.last.layout) }), Q(n.onPreview, I.last.next === o ? null : I.last.next);
        return;
      }
      if (!V) return;
      const u = Hr(V.cardId, a, V.evaluate);
      if (Tl(u, V.outcome)) return;
      V.outcome = u;
      const p = u.kind === "candidate" ? u.next : null;
      U(p ?? o, { skip: V.cardId }), Q(n.onPreview, p);
    },
    onEnd(s, a) {
      if (I) {
        const { follow: m, name: k } = I, v = m(st(a));
        if (I = null, Q(n.onPreview, null), v.refusal) {
          Ot(k, v.refusal), U(o), e.announce?.(v.refusal), Q(n.onRefuse, { laneId: null, reason: v.refusal });
          const E = v.override && Ri(v.override.edit);
          E && mn(E, o.cards.find((W) => W.id === E)?.laneId ?? "", v.refusal, v.override);
        } else Dn(v.next, {}) || U(o);
        const T = _o(o, Fe(s.id));
        return T ? { accept: !0, settle: T } : { accept: !1 };
      }
      if (!V) return { accept: !1 };
      const { cardId: u, evaluate: p } = V, w = Hr(u, a, p), h = o.cards.find((m) => m.id === u);
      if (V = null, Q(n.onPreview, null), w.kind === "candidate" && i) {
        if (!Dn(w.next, { cardId: u, laneId: w.laneId }, u))
          return U(o, { skip: u }), { accept: !1 };
        w.said && (Ot("card-" + u, w.said), e.announce?.(w.said));
        const m = _o(o, Fe(s.id));
        return m ? { accept: !0, settle: m } : { accept: !0 };
      }
      if (w.kind === "candidate") {
        o = w.next, U(o, { skip: u });
        const m = o.lanes.find((T) => T.id === w.laneId);
        e.announce?.(`${ie(h)} moved to ${m.label}. ${bt(o, m.id)}.`);
        const k = o.rank?.lane === w.laneId ? { index: re().rankOrder(o).indexOf(u) } : {};
        Q(n.onChange, He(o), { cardId: u, laneId: w.laneId, ...k });
        const v = _o(o, Fe(s.id));
        return v ? { accept: !0, settle: v } : { accept: !0 };
      }
      if (w.kind === "refused") {
        const m = w.override ? w.override.to ?? i?.overrideWords?.(o, w.override.edit) : void 0;
        sa(ie(h), { cardId: u, laneId: w.laneId, reason: w.reason }, m ?? (i && w.laneId === h.laneId ? "there" : void 0));
        const k = s?.id;
        k && setTimeout(() => {
          q || e.effect?.(k, "shake");
        }, 200), w.near && Ot("card-" + u, w.reason), i ? w.override && mn(u, w.laneId, w.reason, w.override) : w.near || mn(u, w.laneId, w.reason);
      } else if (w.kind === "outside" && Jo() && !ot() && !O) {
        const m = Vn(o, u);
        if (!m) {
          const k = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, v = Fs(u, a);
          if (v?.reason)
            return U(o, { skip: u }), v.board.flash(v.laneId, v.reason), e.announce?.(`${ie(h)} can't go in ${v.laneLabel}. ${v.reason} It stays where it was.`), Q(n.onRefuse, { cardId: u, laneId: null, reason: v.reason }), { accept: !1 };
          if (v)
            return Hs(v.board, u, k, a), { accept: !0 };
          const T = Ds(k);
          return jn(u, T ? an(k) : k, T ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        U(o, { skip: u }), e.announce?.(m), Q(n.onRefuse, { cardId: u, laneId: null, reason: m });
      } else
        U(o, { skip: u }), w.kind === "outside" && (e.announce?.(`${ie(h)} was not dropped on a lane. It stays where it was.`), Q(n.onRefuse, { cardId: u, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (I) {
        I = null, Q(n.onPreview, null), U(o);
        return;
      }
      const a = V && o.cards.find((u) => u.id === V.cardId);
      V = null, Q(n.onPreview, null), U(o, { skip: Oe(s.id)?.key }), a && e.announce?.(`Move cancelled. ${ie(a)} stays where it was.`);
    },
    placeholderOf(s) {
      const a = Oe(s.id);
      return a?.kind !== "card" || !J(a.key) || ee.get(a.key) ? null : qn(a.key, !0) || null;
    },
    onTextCommit(s, a, u) {
      const p = Oe(s.id);
      if (p?.kind === "card" && J(p.key)) {
        if (G || C) return !1;
        const B = Kn(o).get(p.key), j = xi(B, a === qn(p.key, !0) ? "" : a), ae = ee.get(p.key) ?? "";
        return j === ae ? (U(o), !1) : (j ? ee.set(p.key, j) : ee.delete(p.key), e.announce?.(j ? B.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), Q(n.onChange, He(o), { cardId: p.key, write: { cardId: p.key, text: j } }), U(o), qn(p.key));
      }
      if (!p || G || C || O) return !1;
      const w = p.kind === "card" ? gr(o.cards.find((B) => B.id === p.key) ?? {}) : null;
      w && (a = a.split(`
`).filter((B) => B.trim() !== w).join(`
`));
      let h = a.replace(/\s+/g, " ").trim();
      const m = p.kind === "card" ? Kn(o).get(p.key) : void 0;
      m && (h = xi({ ...m, private: !1 }, h));
      const k = p.kind === "lane" ? o.lanes.find((B) => B.id === p.key)?.label : void 0;
      k && h.endsWith("…") && k !== h && k.startsWith(h.slice(0, -1).trimEnd()) && (h = k);
      const v = [], T = pe(o), E = T && p.kind === "card" ? Ge(T).renamed(o, p.key, h) : null;
      E && (h = E.label, v.push(...E.edits));
      const W = p.kind === "lane" ? { laneId: p.key, label: h } : { cardId: p.key, label: h };
      v.unshift(p.kind === "lane" ? { kind: "rename_lane", lane: { id: p.key }, label: h } : { kind: "rename_card", card: { id: p.key }, label: h });
      const X = Ye(o, v);
      if ("refused" in X) {
        const { reason: B } = X.refused;
        return e.announce?.(`${u} keeps its name. ${B}`), Q(n.onRefuse, { ...p.kind === "lane" ? { laneId: p.key } : { cardId: p.key }, rename: W, reason: B }), !1;
      }
      if (JSON.stringify(X.workshop) === JSON.stringify(o))
        return U(o), !1;
      const z = p.kind === "card";
      return z && e.beginHostStep?.(), o = X.workshop, p.kind === "card" && nt.set(p.key, h), z && e.endHostStep?.(), U(o), e.announce?.(E ? X.report.edits.map((B) => B.said).join(" ") : `${u} renamed to ${h}.`), Q(n.onChange, He(o), { rename: W, ...i ? { edits: v } : {} }), E ? !1 : h;
    },
    onKeyDown(s, a) {
      const u = Oe(s.id);
      if (G || C || V || I || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (oe && (oe.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== oe.key) && Kr(), oe && a.key === "Escape")
        return a.preventDefault(), Kr(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (oe && a.key === "Enter") {
        a.preventDefault();
        const m = oe.choices[oe.at];
        return oe = null, Q(n.onPreview, null), o = m.next, U(o), e.announce?.(m.done), Q(n.onChange, He(o), { ...u?.kind === "card" ? { cardId: u.key } : {}, edits: m.edits }), !0;
      }
      const p = i?.keyChoices?.(o, Fe(s.id), a.key);
      if (p) {
        a.preventDefault();
        const m = [], k = [];
        for (const E of typeof p == "string" ? [] : p) {
          const W = Ye(o, E.edits);
          "refused" in W ? k.push(`${E.said}: ${W.refused.reason}`) : m.push({ ...E, next: W.workshop, done: W.report.edits.map((X) => X.said).join(" ") });
        }
        if (!m.length)
          return e.announce?.(typeof p == "string" ? p : k.join(" ")), !0;
        const v = oe && oe.node === s.id ? (oe.at + 1) % m.length : 0;
        oe = { node: s.id, key: a.key.toLowerCase(), choices: m, at: v }, U(m[v].next), Q(n.onPreview, m[v].next);
        const T = m.length > 1 ? ` (${v + 1} of ${m.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${m[v].said}${T} Enter to make it, Escape to cancel.`), !0;
      }
      const w = i?.keyEdit?.(o, Fe(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (w) {
        a.preventDefault();
        const m = Ye(o, w);
        if ("refused" in m) {
          e.announce?.(m.refused.reason), Q(n.onRefuse, { laneId: m.refused.laneId, ...u?.kind === "card" ? { cardId: u.key } : {}, reason: m.refused.reason });
          const k = w.length === 1 && m.refused.overridable ? Ri(w[0]) : null;
          k && mn(k, o.cards.find((v) => v.id === k)?.laneId ?? "", m.refused.reason, { edit: w[0] });
        } else Dn(m.workshop, u?.kind === "card" ? { cardId: u.key } : {});
        return !0;
      }
      if (u?.kind !== "card") return !1;
      const h = o.cards.find((m) => m.id === u.key);
      if (!h) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), Ur(h.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && o.rank?.lane === h.laneId && !Gr()) {
        a.preventDefault();
        const m = re().rankStep(o, h.id, a.key === "ArrowUp" ? -1 : 1);
        return m.board && (o = m.board, U(o), Q(n.onChange, He(o), { cardId: h.id, laneId: h.laneId, index: m.at })), e.announce?.(ie(h) + m.said), !0;
      }
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && Gr())
        return a.preventDefault(), Ur(h.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (Z?.cardId !== h.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: m, next: k, spot: v } = Z;
        if (Z = null, m === null)
          return Q(n.onPreview, null), jn(h.id, v), !0;
        const T = o;
        o = k, U(o), pt(m), Q(n.onPreview, null);
        const E = o.lanes.find((W) => W.id === m);
        return e.announce?.(`${ie(h)} moved to ${E.label}. ${bt(o, m)}.`), Q(n.onChange, He(o), { cardId: h.id, laneId: m, ...i ? { edits: i.editsBetween(T, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), mt(), e.announce?.(`Move cancelled. ${ie(h)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => Y.get(a.id) === a).map((a) => a.id);
      Rn = s.length === 1, Y.clear(), Ne.clear(), Me.clear(), _e.clear(), Re.clear(), Te.clear(), V = null, Z = null, U(C ?? o, { animate: !1 }), s.length === 1 && (Ue = Ue.then(() => {
        Rn = !1;
        const a = Y.get(s[0]);
        if (!q && a && !(e.getSelectedNodes?.() ?? []).length) {
          const u = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(u) : u();
        }
        Bt();
      }));
    }
  };
  Ze.onFreeMove = (s, a) => {
    if (!ln() || s.options?.isComment) return Io();
    const u = dn(a), p = cn(s), w = un(s), h = o.lanes.filter((v) => !w && Pt(o, v.id, p) === null).map((v) => v.id), m = u && i?.noteUnder?.(o, st(a), me);
    m && (p.under = m), No(p, a);
    const k = u ? w ?? Pt(o, u, p) : null;
    se && se.noteId === s.id && se.laneId === u && se.refusal === k || (se = { noteId: s.id, laneId: u, refusal: k, open: h }, rt());
  }, Ze.onFreeDrop = (s, a, u) => {
    if (Io(), !ln() || s.options?.isComment) return;
    const p = dn(a);
    if (!p) return;
    const w = cn(s), h = i?.noteUnder?.(o, st(a), me);
    h && (w.under = h), Po(w, a), No(w, a);
    const m = o.lanes.find((v) => v.id === p), k = un(s) ?? Pt(o, p, w);
    return k ? (ye(!1), be = { laneId: p, reason: k, timer: setTimeout(() => ye(), 1500) }, rt(), e.announce?.(`${Ao(w.label)} can't go in ${m.label}. ${k}`), Q(n.onRefuse, { noteId: s.id, laneId: p, reason: k }), "refused") : (Oo([{ node: s, offer: w, from: u }], p), "taken");
  }, Ze.onFreeGroupDrop = (s, a, u) => {
    if (Io(), !ln() || s.some((k) => k.options?.isComment)) return;
    const p = dn(a);
    if (!p) return;
    const w = o.lanes.find((k) => k.id === p), h = s.map((k) => ({ node: k, offer: Po(cn(k), a) })), m = Qs(h, p);
    if (m) {
      ye(!1), be = { laneId: p, reason: m, timer: setTimeout(() => ye(), 1500) }, rt(), e.announce?.(`${Yr(h.map((k) => Ao(k.offer.label)))} can't go in ${w.label}. ${m}`);
      for (const { node: k } of h) Q(n.onRefuse, { noteId: k.id, laneId: p, reason: m });
      return "refused";
    }
    return Oo(h.map((k, v) => ({ ...k, from: u?.[v] })), p), "taken";
  }, Ze.onFreeTextCommit = (s) => {
    if (!ln() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, u = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, p = dn(u);
    if (!p) return;
    const w = Po(cn(s), u), h = o.lanes.find((W) => W.id === p), m = un(s) ?? Pt(o, p, w);
    if (!m) {
      Oo([{ node: s, offer: w }], p);
      return;
    }
    ye(!1), be = { laneId: p, reason: m, timer: setTimeout(() => ye(), 1500) }, rt(), e.announce?.(`${Ao(w.label)} can't go in ${h.label}. ${m} It is beside the board.`), Q(n.onRefuse, { noteId: s.id, laneId: p, reason: m });
    const { width: k } = at(o), v = an({ x: te.x + k + 32, y: a.y ?? te.y, width: a.width ?? 0, height: a.height ?? 0 }), T = Math.round(v.x), E = Math.round(v.y);
    s.position(T, E, () => e.updateSelectionResizeRotate?.(), void 0, bn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Fo({ ...s.options, x: T, y: E })] });
  }, Ze.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...ue], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Ze.onUndoRestore = (s, a) => {
    if (q) return;
    const u = new Map((s?.cards ?? []).map((h) => [h.id, h])), p = new Map(s?.pairs ?? []), w = (h) => ue.get(h) ?? p.get(h) ?? h;
    for (const h of a.added) {
      const m = w(h), k = o.cards.find((T) => T.id === m);
      if (!k || u.has(m)) continue;
      o = le({ ...o, cards: o.cards.filter((T) => T !== k), lines: Ut(o.lines, m, h) }), U(o);
      const v = Q(n.onChange, He(o), { cardId: m, cardToNote: { noteId: h }, via: "undo" });
      e.holdTrade?.(h, v), Yo(v);
    }
    for (const h of a.removed) {
      const m = w(h), k = u.get(m);
      if (!k || o.cards.some((j) => j.id === m)) continue;
      const v = (s?.lines ?? []).filter((j) => j.parentId === m || j.childId === m), T = kr(o, k), E = {
        id: m,
        label: T,
        ...k.look ? { look: k.look } : {},
        ...k.asNote ? { asNote: k.asNote } : {},
        ...v.length ? { lines: v } : {}
      }, W = [k.laneId, ...o.lanes.map((j) => j.id)].find((j) => In(o, j, E));
      if (!W) {
        e.announce?.(`${ie(k)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = oa(In(o, W, E), m, s?.cards ?? []), m !== h && ue.set(h, m), U(o);
      const X = o.cards.findIndex((j) => j.id === m), z = o.cards.slice(X + 1).find((j) => j.laneId === W)?.id, B = Q(n.onChange, He(o), { cardId: m, laneId: W, noteToCard: {
        noteId: h,
        label: T,
        ...k.look ? { look: k.look } : {},
        ...k.asNote ? { asNote: k.asNote } : {},
        ...z ? { before: z } : {},
        ...v.length ? { lines: Ut(v, m, h) } : {}
      }, via: "undo" });
      e.holdTrade?.(h, B), Yo(B);
    }
    for (const h of u.values()) {
      const m = o.cards.find((T) => T.id === h.id);
      if (!m || m.label === h.label || nt.get(h.id) !== m.label) continue;
      const k = [{ kind: "rename_card", card: { id: h.id }, label: h.label }], v = Ye(o, k);
      "refused" in v || (o = v.workshop, nt.set(h.id, h.label), U(o), e.announce?.(`${ie(m)} is called ${ie(h)} again.`), Q(n.onChange, He(o), { rename: { cardId: h.id, label: h.label }, ...i ? { edits: k } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && na(s.lines);
  };
  let vo = !1;
  Ze.onNodeAdded = (s) => {
    q || Y.get(s.id) === s || (vi(o)?.notes?.includes(s.id) && (it.delete(s.id), queueMicrotask(() => {
      q || Promise.resolve(s.ready).then(() => {
        q || Lo(wn ?? o);
      }, () => {
      });
    })), !vo && (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (vo = !0, queueMicrotask(() => {
      vo = !1, q || rt();
    })));
  }, Ze.onLine = (s, a) => {
    q || queueMicrotask(() => {
      q || ea(s, a);
    });
  };
  const Gs = e.setDragPolicy(Ze), xo = {
    verdict(s, a) {
      if (!ln()) return null;
      const u = dn(a);
      if (!u) return null;
      const p = cn(s), w = i?.noteUnder?.(o, st(a), me);
      return w && (p.under = w), No(p, a), { laneId: u, laneLabel: o.lanes.find((h) => h.id === u).label, reason: un(s) ?? Pt(o, u, p) };
    },
    take: (s, a, u) => Ze.onFreeDrop?.(s, a, u),
    flash(s, a) {
      q || !o.lanes.some((u) => u.id === s) || (ye(!1), be = { laneId: s, reason: a, timer: setTimeout(() => ye(), 1500) }, rt());
    }
  };
  xn.has(e) || xn.set(e, /* @__PURE__ */ new Set()), xn.get(e).add(xo);
  const Us = n.onSelect || c || n.onRuleEdit ? e.onSelectionChange?.(() => {
    Bt(), si(), Pn === "selected" && Ht();
  }) : void 0;
  let Wn = null;
  const qr = (s) => {
    const u = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, p = u && Y.has(u) ? ri(u) : null;
    p !== Wn && (Wn = p, si());
  };
  c && e.element?.addEventListener?.("pointerover", qr);
  const Br = (s) => {
    if (Z && mt(), S && !s?.target?.closest?.("[data-board-pick]") && (S = null, We && wt(We), queueMicrotask(Bt)), sn = null, Mt && (clearTimeout(Mt), Mt = null), !s || q || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((h) => Ae(de.lane(h.id))));
    if ((e.getSelectedNodes?.() ?? []).some((h) => !a.has(h?.id))) return;
    const u = o.lanes.flatMap((h) => [de.caption(h.id), de.column(h.id)]).map((h) => Y.get(Ae(h))).filter(Boolean), p = u.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), u, { padding: 0 }) : null, w = p ? Oe(p.id) : null;
    w && (sn = { pointerId: s.pointerId, laneId: w.key, x: s.clientX, y: s.clientY });
  }, Dr = (s) => {
    const a = sn;
    sn = null, !(!a || s.pointerId !== a.pointerId || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 6) && (Mt = setTimeout(() => {
      if (Mt = null, q || V || I || !o.lanes.some((p) => p.id === a.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const u = Y.get(Ae(de.lane(a.laneId)));
      u && e.selectNodes?.([u]);
    }, 350));
  }, Fr = () => {
    sn = null;
  };
  e.element?.addEventListener?.("pointerdown", Br, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", Dr, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", Fr, !0), da(), U(o, { animate: !1 });
  function Hr(s, a, u) {
    const p = o.cards.find((E) => E.id === s);
    if (!p) return { kind: "outside" };
    if (i) {
      const E = st(a), W = i.refusalAt(o, s, V?.grab ?? { x: 0, y: 0 }, E, me);
      if (W && !W.lands) return { kind: "refused", laneId: W.laneId, reason: W.reason, ...W.override && { override: W.override } };
      const { width: X, height: z } = at(o), B = E.y >= 0 && E.y <= z;
      if (W?.override && B && (E.x < -40 || E.x > X + 40)) return { kind: "refused", laneId: W.laneId, reason: W.reason, override: W.override };
      if (E.x < -40 || E.y < -40 || E.x > X + 40 || E.y > z + 40) return { kind: "outside" };
      let j = o;
      try {
        j = u?.(E) ?? o;
      } catch (ae) {
        console.warn("WORKSHOP: the board kit's chooser threw", ae);
      }
      return JSON.stringify(j) === JSON.stringify(o) ? W ? { kind: "refused", laneId: W.laneId, reason: W.reason, near: !0, ...W.override && { override: W.override } } : { kind: "home" } : { kind: "candidate", laneId: j.cards.find((ae) => ae.id === s)?.laneId ?? p.laneId, next: j, ...W && { said: W.reason } };
    }
    const w = o.lanes.map((E) => Y.get(Ae(de.column(E.id)))).filter(Boolean), h = e.hitTestNodes(a, w, { padding: 6 }), m = h ? Oe(h.id).key : null;
    if (!m) return { kind: "outside" };
    if (o.rank?.lane === m) {
      const E = Ks(s, m, a);
      if (m === p.laneId) return E === o ? { kind: "home" } : { kind: "candidate", laneId: m, next: E };
      if (E) return { kind: "candidate", laneId: m, next: E };
    }
    if (m === p.laneId) return { kind: "home" };
    const k = St(o, s, m);
    if (!k) return { kind: "refused", laneId: m, reason: ct(o, s, m) ?? "That move is not available." };
    if (!u) return { kind: "candidate", laneId: m, next: k };
    let v = null;
    try {
      v = u({ x: a.x - te.x, y: a.y - te.y });
    } catch (E) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", E), { kind: "candidate", laneId: m, next: k };
    }
    const T = v?.cards.find((E) => E.id === s)?.laneId;
    return !v || !T || T === p.laneId ? { kind: "home" } : { kind: "candidate", laneId: T, next: v };
  }
  function Ks(s, a, u) {
    const p = o.cards.find((h) => h.id === s).laneId === a ? o : St(o, s, a), w = p && tt(o, { layout: me, rows: Mo() }).places.find((h) => h.laneId === a);
    return w ? re().rankDropped(o, p, s, st(u).y - w.y - je.top - je.height / 2, je.row) : p;
  }
  function Gr() {
    return i ? !1 : new Set(tt(o, { layout: me }).places.map((s) => s.row)).size > 1;
  }
  function Ur(s, a, u = !1) {
    const p = o.cards.find((z) => z.id === s), w = zi(o, s), h = Z?.cardId === s && Z.laneId === null ? Z.side : void 0;
    if (h !== void 0) {
      if (u || a === h) return;
      const z = h > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (mt(), z.id === p.laneId) {
        pt(z.id, C ?? o), e.announce?.(`${ie(p)} is back in ${z.label}.`);
        return;
      }
      if (w.includes(z)) {
        const j = St(o, s, z.id);
        Z = { cardId: s, laneId: z.id, next: j }, U(j), pt(z.id, j), Q(n.onPreview, j), e.announce?.(`${ie(p)} to ${z.label}: ${bt(j, z.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const B = ct(o, s, z.id) ?? "That move is not available.";
      ye(), be = { laneId: z.id, reason: B, timer: setTimeout(() => ye(), 1500) }, U(C ?? o), pt(z.id, C ?? o), e.announce?.(`${ie(p)} can't move to ${z.label}. ${B}`), Q(n.onRefuse, { cardId: s, laneId: z.id, reason: B });
      return;
    }
    const m = Z?.cardId === s ? Z.laneId : p.laneId;
    let k;
    if (u) {
      const { places: z } = tt(o, { layout: me }), B = z.find((j) => j.laneId === m);
      k = z.filter((j) => j.column === B.column && (j.row - B.row) * a > 0).sort((j, ae) => (j.row - ae.row) * a).map((j) => o.lanes.find((ae) => ae.id === j.laneId));
    } else {
      const z = o.lanes.findIndex((B) => B.id === m);
      k = a > 0 ? o.lanes.slice(z + 1) : o.lanes.slice(0, z).reverse();
    }
    const v = k[0] && !w.includes(k[0]) ? k[0] : null, T = v !== null && Ce?.cardId === s && Ce.laneId === v.id;
    if (Ce = null, v && !T) {
      const z = ct(o, s, v.id) ?? "That move is not available.", B = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: v.id } } } : void 0;
      if (!!n.confirmOverride && !G && !C && !ot() && !O && (i ? !("refused" in Ye(o, [{ ...B.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : Mn(o, s, v.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        ye(), mt(), be = { laneId: v.id, reason: z, timer: setTimeout(() => ye(), 1500) }, U(C ?? o), pt(v.id, C ?? o), e.announce?.(`${ie(p)} can't move to ${v.label} by this board's rules. ${z} Move it anyway? Cancel, then press the arrow again to pass over it.`), Ce = { cardId: s, laneId: v.id }, mn(s, v.id, z, B);
        return;
      }
    }
    const E = k.find((z) => w.includes(z)), W = v && E ? `${ie(p)} can't go in ${v.label}: ${ct(o, s, v.id) ?? "that move is not available."} ` : "";
    if (ye(), !E) {
      const z = k[0];
      if (!z) {
        if (!u && Jo()) {
          const j = Vn(o, s);
          if (j) {
            e.announce?.(j), Q(n.onRefuse, { cardId: s, laneId: null, reason: j });
            return;
          }
          Ys(p, a);
          return;
        }
        e.announce?.(`${ie(p)} has no lane to move to on that side.`);
        return;
      }
      const B = ct(o, s, z.id) ?? "That move is not available.";
      be = { laneId: z.id, reason: B, timer: setTimeout(() => ye(), 1500) }, U(Z?.next ?? C ?? o), pt(z.id, Z?.next ?? C ?? o), e.announce?.(`${ie(p)} can't move to ${z.label}. ${B}`), Q(n.onRefuse, { cardId: s, laneId: z.id, reason: B });
      return;
    }
    if (E.id === p.laneId) {
      mt(), pt(E.id, C ?? o), e.announce?.(`${ie(p)} is back in ${E.label}.`);
      return;
    }
    const X = St(o, s, E.id);
    Z = { cardId: s, laneId: E.id, next: X }, U(X), pt(E.id, X), Q(n.onPreview, X), e.announce?.(`${W}${ie(p)} to ${E.label}: ${bt(X, E.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function pt(s, a = o) {
    const u = i ? ca(a, de.column(s)) : tt(a, { layout: me, rows: Mo() }).places.find((v) => v.laneId === s), p = e.canvas?.viewbox?.();
    if (!u || !p || !(p.width > 0) || !(p.height > 0)) return;
    const w = 16, h = (v, T, E, W) => T + w * 2 >= W || v - w < E ? v - w - E : v + T + w > E + W ? v + T + w - (E + W) : 0, m = h(te.x + u.x, u.width, p.x, p.width), k = h(te.y + u.y, u.height, p.y, p.height);
    (m || k) && e.panBy?.({ x: m, y: k });
  }
  function Bt() {
    if (!n.onSelect || Rn) return;
    const s = q ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && Y.get(s[0].id) === s[0] ? Oe(s[0].id) : null;
    S && s.some((m) => !P.has(m.id)) && (S = null, We && wt(We));
    const [u, p] = S ? S.split(">") : [], w = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : u && p && !a ? { path: { from: u, to: p } } : null, h = w ? JSON.stringify(w) : null;
    h !== qt && (qt = h, Q(n.onSelect, w));
  }
  function Kr() {
    oe && (oe = null, U(o), Q(n.onPreview, null));
  }
  function mt() {
    Z && (Z = null, Q(n.onPreview, null), U(C ?? o));
  }
  function Ys(s, a) {
    const { width: u } = at(o), p = Y.get(Ae(de.card(s.id)))?.options, w = p?.width ?? 228, h = an({
      x: a > 0 ? te.x + u + 32 : te.x - w - 32,
      y: p?.y ?? te.y,
      width: w,
      height: p?.height ?? 76
    }, a), m = Bi(o, s.id);
    Z = { cardId: s.id, laneId: null, side: a, spot: h, next: o }, U(o), Q(n.onPreview, m), e.announce?.(`${ie(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function ot() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function ln() {
    return !q && !G && !C && !V && !ot() && !O && Jo();
  }
  function Io() {
    se && (se = null, q || rt());
  }
  function dn(s) {
    const a = o.lanes.map((p) => Y.get(Ae(de.column(p.id)))).filter(Boolean), u = e.hitTestNodes(s, a, { padding: 6 });
    return u ? Oe(u.id)?.key ?? null : null;
  }
  function cn(s) {
    const a = s.options ?? {}, u = ys({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), p = String(a.text ?? ""), w = p.replace(/\s+/g, " ").trim(), h = {};
    p.trim() !== w && p.length <= 4e3 && (h.text = p.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (h.shape = a.shape);
    for (const k of ["width", "height"]) Number.isFinite(a[k]) && a[k] >= 10 && a[k] <= 4e3 && (h[k] = Math.round(a[k]));
    if (mr(a.image)) {
      h.image = { src: a.image };
      for (const [k, v] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[v]) && a[v] >= 1 && a[v] <= 2e4 && (h.image[k] = a[v]);
    }
    a.link?.data && Wi({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (h.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const m = Js(s);
    return { id: s.id, label: w, ...u ? { look: u } : {}, ...Object.keys(h).length ? { asNote: h } : {}, ...m.length ? { lines: m } : {} };
  }
  function Js(s) {
    const a = /* @__PURE__ */ new Map(), u = (p) => typeof p == "string" && !!Y.get(p) && Y.get(p) === e.nodes.one(p);
    for (const p of s.relationships?.getAssociations?.() ?? [])
      (p.targetPoint || !u(p.childId)) && a.set(p.id, hn(p));
    for (const p of e.nodes?.allNodes ?? [])
      if (!(p === s || u(p.id)))
        for (const w of p.relationships?.getAssociations?.() ?? [])
          w.childId === s.id && !w.targetPoint && a.set(w.id, hn(w));
    for (const p of Qo(o, s.id)) a.set(p.id, p);
    return [...a.values()];
  }
  function Yr(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function Qs(s, a) {
    for (const { node: h } of s) {
      const m = un(h);
      if (m) return m;
    }
    const u = o.lanes.find((h) => h.id === a), p = ht(o, a);
    if (u.capacity !== void 0 && !u.station && p + s.length > u.capacity) {
      const h = u.capacity - p;
      return h > 0 ? `It has room for ${h} more ${h === 1 ? "card" : "cards"}.` : `It already holds ${p} of ${u.capacity} ${u.capacity === 1 ? "card" : "cards"}.`;
    }
    let w = o;
    for (const { offer: h } of s) {
      const m = Pt(w, a, h);
      if (m) return m;
      w = In(w, a, h);
    }
    return null;
  }
  function un(s) {
    if (s.options?.image && !mr(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !Wi({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : Zs(s) ? Ko : null;
  }
  function Dt(s) {
    return !!s && Y.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function Zs(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && Dt(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !Dt(a))) {
        for (const u of a.relationships?.getAssociations?.() ?? []) if (u.childId === s.id && !u.targetPoint) return !0;
      }
    return !1;
  }
  const Ao = (s) => s || "This note", ie = (s) => s.label || "The empty card", Jr = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : Ll[a] ?? "shape";
  }, So = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, Qr = (s) => {
    const a = s.flatMap((u) => {
      const p = Jr(u.asNote?.shape);
      return p ? [{ card: u, word: p }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: u } = a[0];
      return u === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${So(u)}: drag it off the board to get its ${u} back.`;
    }
    return " " + a.map(({ card: u, word: p }) => p === "shape" ? `${ie(u)} had its own shape` : `${ie(u)} was ${So(p)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, Xs = (s) => {
    const a = Jr(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${So(a)} again.` : "";
  };
  function fn() {
    return !q && !G && !C && !ot() && !O && Ql(o);
  }
  function hn(s) {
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
  function Zr(s, a) {
    const u = { ...s };
    return u.showParentArrow = a.showChildArrow ?? !0, u.showChildArrow = a.showParentArrow ?? !1, delete u.sourceAnchor, delete u.targetAnchor, a.targetAnchor && (u.sourceAnchor = a.targetAnchor), a.sourceAnchor && (u.targetAnchor = a.sourceAnchor), u;
  }
  function Xr(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (Y.get(s.id) === s) {
      const a = Oe(s.id);
      return a?.kind === "card" && o.cards.some((u) => u.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || Dt(s) ? null : s.id;
  }
  function Co(s, a) {
    if (s.cards.some((p) => p.id === a)) {
      const p = Y.get(Ae(de.card(a)));
      return p?.relationships && p.svgGroup ? p : null;
    }
    const u = e.nodes.one(a);
    return u && Y.get(a) !== u && !Dt(u) && u.svgGroup ? u : null;
  }
  function Vr(s) {
    const a = [];
    for (const u of s) {
      const p = e.nodes.one(u.parentId);
      if (!p?.relationships || Y.get(p.id) === p || p.relationships.hasAssociationId?.(u.id)) continue;
      if (u.targetPoint) {
        const m = p.relationships.addFloatingAssociation(u.targetPoint, kn(u));
        a.push({ type: "addRelationship", data: { ...m } });
        continue;
      }
      const w = e.nodes.one(u.childId);
      if (!w || Y.get(w.id) === w) continue;
      const h = p.relationships.addAssociation(w, kn(u));
      a.push({ type: "addRelationship", data: { ...h } });
    }
    return a;
  }
  function Vs(s) {
    const a = /* @__PURE__ */ new Set();
    for (const u of s.lines ?? []) {
      if (u.targetPoint) {
        const W = Co(s, u.parentId);
        if (!W || Y.get(W.id) !== W) continue;
        const X = { ...u, parentId: W.id }, z = JSON.stringify(X);
        a.add(u.id);
        const B = _e.get(u.id);
        if (B && B.key === z && B.holder === W && !B.other && W.relationships.hasAssociationId?.(u.id)) continue;
        B && e.nodes.one(B.holder.id) === B.holder && B.holder.relationships?.removeAssociation?.(u.id), W.relationships.addFloatingAssociation(u.targetPoint, kn(X)), _e.set(u.id, { holder: W, other: null, swapped: !1, key: z });
        continue;
      }
      const p = Co(s, u.parentId), w = Co(s, u.childId);
      if (!p || !w || p === w) continue;
      const h = Y.get(p.id) !== p, m = h ? w : p, k = h ? p : w, v = h ? Zr({ ...u, parentId: m.id, childId: k.id }, u) : { ...u, parentId: m.id, childId: k.id }, T = JSON.stringify(v);
      a.add(u.id);
      const E = _e.get(u.id);
      E && E.key === T && E.holder === m && E.other === k && m.relationships.hasAssociationId?.(u.id) || (E && e.nodes.one(E.holder.id) === E.holder && E.holder.relationships?.removeAssociation?.(u.id), m.relationships.addAssociation(k, kn(v)), _e.set(u.id, { holder: m, other: k, swapped: h, key: T }));
    }
    for (const [u, p] of [..._e])
      a.has(u) || (e.nodes.one(p.holder.id) === p.holder && p.holder.relationships?.hasAssociationId?.(u) && p.holder.relationships.removeAssociation(u), _e.delete(u));
  }
  function zn(s) {
    const a = s.parentId ? e.nodes.one(s.parentId) : null, u = s.id ?? s.childId;
    !a?.relationships || !u || e.withPolicyAuthority(() => {
      (a.relationships.hasAssociationId?.(u) || !s.id) && a.relationships.removeAssociation(u);
    });
  }
  let pn = null;
  function ea(s, a) {
    if (s === "addRelationship") {
      if (_e.get(a?.id)?.holder.id === a?.parentId) return;
      const u = !!a?.targetPoint, p = e.nodes.one(a?.parentId), w = u ? null : e.nodes.one(a?.childId), h = Xr(p), m = u ? null : Xr(w);
      if (Dt(p)) return;
      const k = pn?.lineId === a?.id ? o.lines?.find((X) => X.id === a?.id) : void 0;
      k && (pn = null);
      const v = (X) => {
        zn(a), k && U(C ?? o), e.announce?.(X), Q(n.onRefuse, { reason: X, laneId: null });
      };
      if (!fn()) {
        zn(a), k && U(C ?? o);
        return;
      }
      if (Dt(w)) return v(Ko);
      if (!h || !m && !u) return v(k ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const T = u ? String(a.childId) : m;
      if (k) {
        const X = o.cards.some((ae) => ae.id === h), z = !u && o.cards.some((ae) => ae.id === m);
        if (!X && !z) return Tt({ remove: k.id });
        const B = { ...hn(a), id: k.id, parentId: h, childId: T }, j = An(o, B);
        if (j) return v(j);
        zn(a), Tt({ set: B });
        return;
      }
      const E = Es(o, h, T, hn(a)), W = An(o, E);
      if (W) return v(W);
      zn(a), Tt({ set: E });
      return;
    }
    if (s === "removeRelationship") {
      const u = [..._e].find(([w, h]) => (w === a?.id || !a?.id && h.other?.id === a?.childId) && h.holder.id === a?.parentId)?.[0];
      if (!u) return;
      const p = _e.get(u);
      if (_e.delete(u), e.nodes.one(p.holder.id) !== p.holder || p.other && e.nodes.one(p.other.id) !== p.other || !fn())
        return fn() || q ? void 0 : U(C ?? o);
      pn = { lineId: u }, queueMicrotask(() => {
        q || pn?.lineId !== u || (pn = null, Tt({ remove: u }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const u of Array.isArray(a) ? a : [a]) {
        const p = [..._e].find(([E, W]) => E === u?.associationId && W.holder.id === u?.id);
        if (!p) continue;
        const [w, h] = p, m = o.lines?.find((E) => E.id === w), k = h.holder.relationships?.getAssociations?.().find((E) => E.id === w);
        if (!m || !k) continue;
        if (!fn()) {
          U(C ?? o);
          continue;
        }
        const v = hn(k), T = h.swapped ? Zr({ ...v, id: m.id, parentId: m.parentId, childId: m.childId }, v) : { ...v, id: m.id, parentId: m.parentId, childId: m.childId };
        JSON.stringify(ta(T)) !== JSON.stringify(m) && (_e.set(w, { ...h, key: "" }), Tt({ set: T }));
      }
  }
  function ta(s) {
    return eo({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function Tt(s) {
    const a = o.lines?.find((k) => k.id === ("set" in s ? s.set.id : s.remove)), u = "set" in s ? eo(o, s.set) : Di(o, s.remove);
    if (!u || u === o) return;
    e.beginHostStep?.(), o = u, e.endHostStep?.(), U(C ?? o);
    const p = "set" in s ? s.set : a, w = [p.parentId, p.childId].map((k) => o.cards.find((v) => v.id === k)?.label ?? e.nodes.one(k)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), h = (k) => w[k] || (k === 1 && p.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${h(0)} to ${h(1)} changed.` : p.targetPoint ? `${h(0)} has a line to a point on the canvas.` : `${h(0)} is joined to ${h(1)}.` : `The line from ${h(0)} to ${h(1)} was taken away.`);
    const m = Q(n.onChange, He(o), { line: s });
    Yo(m, () => {
      if (q || o !== u) return;
      const k = a ? eo(o, a) : "set" in s ? Di(o, s.set.id) : null;
      k && (o = k, U(C ?? o));
    });
  }
  function na(s) {
    const a = new Map(s.map((p) => [p.id, p])), u = new Map((o.lines ?? []).map((p) => [p.id, p]));
    for (const p of u.keys()) a.has(p) || Tt({ remove: p });
    for (const [p, w] of a)
      JSON.stringify(u.get(p)) !== JSON.stringify(w) && An(o, w) === null && Tt({ set: w });
  }
  function Oo(s, a) {
    let u = o;
    const p = /* @__PURE__ */ new Map(), w = s.map(({ node: v, offer: T, from: E }) => {
      let W = T.lines;
      for (const [B, j] of p) W = Ut(W, B, j);
      u = In(u, a, { ...T, ...W ? { lines: W } : {} });
      const X = u.cards[u.cards.length - 1];
      X.id !== v.id && p.set(v.id, X.id);
      const z = { ...v.options ?? {}, ...E ? { x: E.x, y: E.y } : {} };
      return { node: v, card: X, kept: z, lines: Ut(W ?? [], v.id, X.id), under: T.under, day: T.day };
    });
    e.beginHostStep?.(), o = u;
    let h = o;
    for (const { node: v, card: T } of w)
      T.id !== v.id && ue.set(v.id, T.id), Le.set(Ae(de.card(T.id)), { x: v.options?.x ?? 0, y: v.options?.y ?? 0 }), Ft(() => e.removeNode(v.id));
    e.endHostStep?.(), U(o), ra(Ae(de.card(w[0].card.id)));
    const m = w.length === 1 && qi(o, w[0].card) === "" && w[0].card.label ? w[0].card : null;
    m && ia(Ae(de.card(m.id)), m.label);
    const k = o.lanes.find((v) => v.id === a);
    e.announce?.(w.length === 1 ? `${ie(w[0].card)} is now a card in ${k.label}. ${bt(o, a)}.${Qr([w[0].card])}` : `${Yr(w.map(({ card: v }) => ie(v)))} are now cards in ${k.label}. ${bt(o, a)}.${Qr(w.map(({ card: v }) => v))}`);
    for (const { node: v, card: T, kept: E, lines: W, under: X, day: z } of w) {
      const B = { cardId: T.id, laneId: a, noteToCard: {
        noteId: v.id,
        label: kr(o, T),
        ...X && { under: X },
        ...z !== void 0 && { day: z },
        ...T.look ? { look: T.look } : {},
        ...T.asNote ? { asNote: T.asNote } : {},
        ...W.length ? { lines: W } : {}
      } }, j = () => {
        o !== h || !o.cards.some((he) => he.id === T.id) || (o = le({ ...o, cards: o.cards.filter((he) => he.id !== T.id), lines: Ut(o.lines, T.id, v.id) }), h = o, U(o));
      }, ae = Q(n.onChange, He(o), B);
      e.holdTrade?.(v.id, ae), ti(ae, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: v.id, isComment: !1 } }]);
      }, () => {
        if (!q) {
          if (j(), !e.nodes.one(E.id)) {
            e.beginHostStep?.();
            const he = Ft(() => e.addNode({ ...E }));
            he && (he.announcedByCreator = !0), e.endHostStep?.();
            const gt = Ut(W, T.id, v.id).filter((we) => !o.cards.some((ve) => ve.id === we.parentId || ve.id === we.childId));
            he?.ready?.then?.(() => {
              q || Ft(() => Vr(gt));
            });
          }
          e.announce?.(`${ie(T)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        q || (j(), e.keepTrade?.(v.id), e.announce?.(`Someone else put ${ie(T)} on the board first.`));
      });
    }
  }
  function ei(s, a) {
    const u = o.cards.find((E) => E.id === s), p = Ne.get(Ae(de.card(s))) ?? {}, w = ms(u), h = e.nodes.one(w) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : w, m = (on.cornerRadius ?? 0) > 0, k = u.asNote, v = qi(o, u), T = {
      id: h,
      x: Math.round(a.x),
      y: Math.round(a.y),
      width: k?.width ?? p.width ?? 228,
      height: k?.height ?? p.height ?? 76,
      text: v,
      shape: k?.shape ?? (m ? "roundedrectangle" : "rectangle"),
      backgroundColor: u.look?.backgroundColor ?? p.backgroundColor,
      fontColor: u.look?.textColor ?? p.foregroundColor,
      fontSize: u.look?.fontSize ?? p.fontSize,
      borderColor: u.look?.borderColor ?? p.borderColor,
      borderWidth: u.look?.borderWidth ?? p.borderWidth,
      ...u.look?.fontFamily ?? p.fontFamily ? { fontFamily: u.look?.fontFamily ?? p.fontFamily } : {}
    };
    k?.image && Object.assign(T, {
      image: k.image.src,
      ...k.image.width ? { imageOrigWidth: k.image.width } : {},
      ...k.image.height ? { imageOrigHeight: k.image.height } : {}
    }), k?.link && (T.link = { ...k.link });
    for (const E of Object.keys(T)) T[E] === void 0 && delete T[E];
    return { id: h, note: T };
  }
  function jn(s, a, u = "", p = !1) {
    const w = o.cards.find((we) => we.id === s), h = o.lanes.find((we) => we.id === w.laneId), m = o.cards.findIndex((we) => we.id === s), k = o.cards.slice(m + 1).find((we) => we.laneId === w.laneId)?.id, { id: v, note: T } = ei(s, a), E = w.asNote, W = Qo(o, s), { leave: X } = ed(o, s, v), z = Bi(o, s, v);
    e.beginHostStep?.(), o = z;
    const B = o;
    v !== s ? ue.set(v, s) : ue.delete(v);
    const j = Ft(() => e.addNode(T));
    j && (j.announcedByCreator = !0), e.endHostStep?.(), U(o);
    const ae = Promise.resolve(j?.ready).then(() => q || !j || e.nodes.one(v) !== j ? [] : Ft(() => Vr(X))).catch(() => []);
    j?.ready?.then?.(() => {
      if (q || e.nodes.one(v) !== j) return;
      const we = () => e.selectNodes?.([j]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(we) : we();
    }), p || e.announce?.(`${ie(w)} is now a note on the canvas.${u} ${h.label}: ${bt(o, h.id)}.${Xs(E?.shape)}`);
    const he = () => {
      e.nodes.one(v) === j && (e.beginHostStep?.(), Ft(() => e.removeNode(v)), e.endHostStep?.());
    }, gt = Q(n.onChange, He(o), { cardId: s, cardToNote: { noteId: v } });
    return e.holdTrade?.(v, gt), ti(gt, () => {
      ae.then((we) => {
        j && e.nodes.one(v) === j && e.sendHeld?.([{ type: "onNodeAdded", data: { id: v, nodeOptions: Fo(j.options) } }, ...we]);
      });
    }, () => {
      if (!q) {
        if (he(), o === B && !o.cards.some((we) => we.id === s)) {
          const we = {
            id: s,
            label: w.label,
            ...w.look ? { look: w.look } : {},
            ...w.asNote ? { asNote: w.asNote } : {},
            ...W.length ? { lines: W } : {}
          }, ve = In(o, w.laneId, we, k);
          ve && (o = ve, U(o));
        }
        e.announce?.(`${ie(w)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      q || (he(), e.keepTrade?.(v), e.announce?.(`Someone else took ${ie(w)} off the lanes first.`));
    }), { added: j, answer: gt };
  }
  function oa(s, a, u) {
    const p = u.map((v) => v.id), w = p.indexOf(a), h = s.cards.find((v) => v.id === a);
    if (w < 0 || !h) return s;
    const m = s.cards.filter((v) => v !== h), k = m.findIndex((v) => p.indexOf(v.id) > w);
    return m.splice(k < 0 ? m.length : k, 0, h), le({ ...s, cards: m });
  }
  function ra(s) {
    Ue = Ue.then(() => {
      const a = Y.get(s);
      if (q || !a) return;
      const u = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(u) : u();
    });
  }
  function ia(s, a) {
    Ue = Ue.then(() => {
      const u = Y.get(s);
      q || G || O || !u?.editor?.startInline || u.editor.startInline({ text: a, caret: "all" });
    });
  }
  function Ft(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function ti(s, a, u, p) {
    if (!s || typeof s.then != "function") return a();
    const w = s.then((h) => {
      h === !0 ? a() : h === !1 ? u() : h === "taken" && p();
    }, () => u());
    e.holdUntil?.(w);
  }
  function mn(s, a, u, p) {
    if (!n.confirmOverride || G || C || ot() || O) return;
    const w = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, h = (z, B) => {
      if (!p) {
        const ae = Mn(z, s, a, B);
        return ae && { next: ae };
      }
      const j = Ye(z, [{ ...p.edit, override: !0 }], { actor: { by: B.by, via: "chat" }, now: B.at });
      return "refused" in j ? null : { next: j.workshop, said: j.report.edits.map((ae) => ae.said).join(" ") };
    }, m = h(o, w);
    if (!m) return;
    const k = o.cards.find((z) => z.id === s), v = o.lanes.find((z) => z.id === a);
    if (!k) return;
    const T = m.next.cards.find((z) => z.id === s)?.override?.sentence ?? u, E = p?.to ?? (p && i?.overrideWords?.(o, p.edit));
    let W;
    const X = { cardId: s, laneId: a, card: k.label, lane: v?.label ?? "", reason: T, ...E && { to: E } };
    try {
      W = n.confirmOverride(X);
    } catch (z) {
      console.error("WORKSHOP: confirmOverride threw", z);
      return;
    }
    Promise.resolve(W).then((z) => {
      if (z !== !0 || q || G || C || ot()) return;
      const B = o.cards.find((he) => he.id === s), j = B && h(o, { by: Q(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!B || !j) {
        e.announce?.(`${B ? ie(B) : "That card"} can't be moved ${E ?? "to " + (v?.label ?? "there")} now.`);
        return;
      }
      o = j.next, U(o), e.announce?.(j.said ?? `${ie(B)} moved to ${v?.label ?? ""} anyway. ${T}`);
      const ae = o.cards.find((he) => he.id === s)?.laneId ?? a;
      Q(n.onChange, He(o), { cardId: s, laneId: ae, override: !0, reason: T, ...p && { edits: [{ ...p.edit, override: !0 }] } });
    }, () => {
    });
  }
  function sa(s, a, u) {
    ye(!1), be = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => ye(), 1500) }, U(o, { skip: a.cardId });
    const p = o.lanes.find((w) => w.id === a.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${u ?? "to " + (p?.label ?? "that lane")}. ${a.reason}`), Q(n.onRefuse, a);
  }
  function ye(s = !0) {
    be && (clearTimeout(be.timer), be = null, s && !q && rt());
  }
  function rt() {
    U(V && V.outcome.kind === "candidate" ? V.outcome.next : Z?.next ?? C ?? o, { skip: V?.cardId });
  }
  function qn(s, a = !1) {
    const u = o.cards.find((p) => p.id === s)?.label ?? "";
    return a ? u : ee.get(s) || u;
  }
  const it = /* @__PURE__ */ new Map();
  function Lo(s) {
    const a = vi(s), u = new Set(q ? [] : a?.notes ?? []), p = O || G, w = a && a.after !== "answer" || s.kind === "axis" ? re().revealDue(s, a?.after, !!H) : Vi(s), h = [];
    for (const k of /* @__PURE__ */ new Set([...it.keys(), ...u])) {
      const v = e.nodes?.one?.(k);
      if (!v) {
        u.has(k) || it.delete(k);
        continue;
      }
      const T = u.has(k) ? p ? w ? 1 : 0 : 0.55 : 1, E = it.get(k) ?? 1;
      T !== E && (v.setNoteOpacity?.(T, { duration: E === 0 && T === 1 && !bn() ? 420 : 0 }), E === 0 && T === 1 && h.push(String(v.options?.text ?? "").trim())), v.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", u.has(k)), u.has(k) ? it.set(k, T) : it.delete(k);
    }
    const m = h.filter(Boolean).join(" ");
    m && e.announce?.("Revealed: " + m);
  }
  function ni(s) {
    const a = ai(s, Mo()), u = new Map(a.map((h) => [h.options.id, h.options]));
    if (O) for (const h of Kn(s).keys()) {
      const m = u.get(de.card(h));
      if (!m) continue;
      const k = ee.get(h);
      if (m.text = qn(h), m.textYAlign = k ? "top" : "middle", m.textXAlign = k ? "left" : "center", !k) {
        m.textOpacity = 0.62;
        continue;
      }
      delete m.textOpacity;
      const v = s.cards.find((ve) => ve.id === h), T = s.cards.filter((ve) => ve.laneId === v?.laneId), E = Math.max(13, Math.min(Number(m.fontSize) || 15, Ie.writeCardHeight ? 20 : 15)), W = Number(m.width) || 0, X = Number(m.height) || 0, z = Math.max(1, Math.floor((W - 24) / (E * 0.47))), B = k.split(/\s+/).reduce((ve, yn) => {
        const Wo = ve[ve.length - 1];
        return Wo && (Wo + " " + yn).length <= z ? ve[ve.length - 1] = Wo + " " + yn : ve.push(yn), ve;
      }, []).reduce((ve, yn) => ve + Math.max(1, Math.ceil(yn.length / z)), 0), j = Math.ceil(B * E * 1.3 + 24);
      if (m.fontSize = E, j <= X || T[T.length - 1]?.id !== h) continue;
      const ae = (ve) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(ve ?? ""))?.[1] ?? 0);
      m.height = j, m.vectorPath && (m.vectorPath = ut(W, j, ae(m.vectorPath)));
      const he = v && u.get(de.column(v.laneId));
      if (!he) continue;
      const gt = Number(m.yPos) + j + 10, we = Number(he.yPos);
      gt > we + Number(he.height) && (he.height = gt - we, he.vectorPath && (he.vectorPath = ut(Number(he.width), he.height, ae(he.vectorPath))));
    }
    const p = (h, m, k, v = !1) => {
      const T = u.get(de.column(h));
      T && (T.borderColor = m, T.borderWidth = k, delete T.borderStyle);
      const E = v && u.get(de.lane(h));
      E && (E.borderColor = m, E.borderWidth = k);
    }, w = V?.cardId ?? Z?.cardId;
    if (qe = /* @__PURE__ */ new Map(), w) {
      const h = o.cards.find((v) => v.id === w)?.laneId, m = zi(o, w);
      if (!i || i.laneCues)
        for (const v of m) v.id !== h && (p(v.id, Pi, 2), qe.set(v.id, "open"));
      if (i?.laneCues) {
        for (const v of o.lanes) if (!m.includes(v)) {
          const T = u.get(de.column(v.id));
          T && (T.backgroundColor = "#e9e8e2"), qe.set(v.id, "closed");
        }
      }
      const k = V ? V.outcome : Z?.laneId ? { kind: "candidate", laneId: Z.laneId } : null;
      k?.kind === "candidate" && (p(k.laneId, $i, 3, !0), qe.set(k.laneId, "over")), k?.kind === "refused" && (p(k.laneId, Uo, 3), qe.set(k.laneId, "refused"));
    }
    if (se && !w) {
      for (const h of se.open) h !== se.laneId && (p(h, Pi, 2), qe.set(h, "open"));
      se.laneId && !se.refusal && (p(se.laneId, $i, 3, !0), qe.set(se.laneId, "over")), se.laneId && se.refusal && (p(se.laneId, Uo, 3), qe.set(se.laneId, "refused"));
    }
    if (Z?.laneId === null && Z.spot) {
      const h = u.get(de.card(Z.cardId));
      h && (h.xPos = Z.spot.x, h.yPos = Z.spot.y);
    }
    if (be) {
      qe.set(be.laneId, "refused"), p(be.laneId, Uo, 3, !0);
      const h = u.get(de.caption(be.laneId));
      if (h && (h.text = be.reason, h.foregroundColor = "#b42318", !i)) {
        const m = u.get(de.column(be.laneId));
        m && (h.xPos = m.xPos + 6, h.width = m.width - 12, h.height = 30, h.vectorPath = ut(h.width, 30, 0), h.backgroundColor = "transparent");
      }
    }
    if (Be = /* @__PURE__ */ new Set(), C && s === C) {
      const h = (k, v) => JSON.stringify(k) === JSON.stringify(v), m = (k) => {
        const v = u.get(k);
        v && (v.borderStyle = "dashed", v.borderColor = Ol, v.borderWidth = 2, Be.add(Ae(k)));
      };
      for (const k of s.cards) h(k, o.cards.find((v) => v.id === k.id)) || m(de.card(k.id));
      for (const k of s.lanes) h(k, o.lanes.find((v) => v.id === k.id)) || m(de.lane(k.id));
    }
    for (const h of a) {
      h.options.id = Ae(h.options.id);
      for (const m of h.relationships.associations)
        m.parentId = Ae(m.parentId), m.childId = Ae(m.childId);
    }
    return a;
  }
  function Mo() {
    return V || Z ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function U(s, a = {}) {
    if (q) return;
    Ie = a.layout ?? me, Qe = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const u = ni(s), p = [];
    for (const { options: h } of u) {
      const m = h.id;
      if (Y.has(m)) continue;
      const k = Le.get(m);
      Le.delete(m);
      const v = k && a.animate !== !1 && !bn() ? { ...h, xPos: k.x, yPos: k.y } : h, T = e.nodes.add(sl(v));
      Y.set(m, T), Ne.set(m, { ...v }), T.ready && p.push(T.ready.then(() => {
        if (Y.get(m) !== T) return;
        T.applyGovernance?.(), jr(m) && T.toBack?.(!1), Oe(m)?.kind === "handle" && T.svgGroup?.front?.();
        const E = li(Qe?.model ?? s, m);
        E && T.svgGroup?.node?.setAttribute("aria-label", E);
      }).catch(() => {
      }));
    }
    const w = Qe;
    Ue = Promise.all([Ue, ...p]).then(() => {
      q || Qe !== w || aa(ni(w.model), w);
    }).catch((h) => console.warn("WORKSHOP: could not draw the workshop", h));
  }
  function aa(s, a) {
    const u = new Set(s.map((w) => w.options.id)), p = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [h, m] of [...Y]) {
        if (u.has(h)) continue;
        for (const [v, T] of [...Me])
          T.parentId !== h && T.childId !== h || (T.parent.relationships?.removeAssociation(v), Me.delete(v));
        e.deselectNode?.(m), m.editor?.cancelInline?.(), Y.delete(h), Ne.delete(h);
        const k = Te.get(h);
        k && (Te.delete(h), Re.delete(k)), e.nodes.remove(h);
      }
      for (const { options: h } of s) {
        const m = h.id, k = Y.get(m);
        if (!k?.svgGroup) continue;
        const v = Ne.get(m) ?? {}, T = k.editor?.isInlineEditing?.();
        (h.fontSize !== v.fontSize || h.foregroundColor !== v.foregroundColor || h.fontWeight !== v.fontWeight || h.textOpacity !== v.textOpacity || h.textYAlign !== v.textYAlign || h.textXAlign !== v.textXAlign) && (k.options.fontSize = h.fontSize, k.options.fontColor = h.foregroundColor, k.options.fontWeight = h.fontWeight, h.textOpacity !== v.textOpacity && (k.options.textOpacity = h.textOpacity ?? 1), h.textYAlign !== v.textYAlign && (k.options.textYAlign = h.textYAlign), h.textXAlign !== v.textXAlign && (k.options.textXAlign = h.textXAlign ?? "center"), k.applyTextStyle?.()), (h.width !== v.width || h.height !== v.height) && (h.vectorPath ? (k.options.width = h.width, k.options.height = h.height, k.setShape?.(k.options.shape, h.vectorPath), jr(m) && k.toBack?.(!1)) : k.setSize?.(h.width, h.height)), h.text !== v.text && !T && k.setText?.(h.text), h.backgroundColor !== v.backgroundColor && k.setColors?.(h.backgroundColor), (h.borderColor !== v.borderColor || h.borderWidth !== v.borderWidth || h.borderStyle !== v.borderStyle) && (k.options.borderColor = h.borderColor, k.options.borderWidth = h.borderWidth, k.options.borderStyle = h.borderStyle, k.applyBorder?.());
        const E = h.xPos !== v.xPos || h.yPos !== v.yPos || Math.abs((k.options.x ?? 0) - h.xPos) > 0.5 || Math.abs((k.options.y ?? 0) - h.yPos) > 0.5;
        if (m !== (a.skip && Ae(de.card(a.skip))) && m !== (a.grip && Ae(a.grip)) && E) {
          const z = a.animate && !bn() ? 180 : 0, B = p.includes(k) ? () => {
            !q && Y.get(m) === k && (e.getSelectedNodes?.() ?? []).includes(k) && e.updateSelectionResizeRotate?.();
          } : void 0;
          B && z && p.length === 1 && k.resizeRotate?.disable?.(), k.position(h.xPos, h.yPos, B, void 0, z);
        }
        const W = li(a.model, m);
        W && k.svgGroup.node.getAttribute("aria-label") !== W && k.svgGroup.node.setAttribute("aria-label", W), Be.has(m) ? k.svgGroup.node.setAttribute("data-workshop-proposed", "") : k.svgGroup.node.removeAttribute("data-workshop-proposed"), k.svgGroup.node.toggleAttribute?.("data-workshop-focused", De), k.svgGroup.node.toggleAttribute?.("data-workshop-draft", N);
        const X = Oe(m);
        if (X?.kind === "column") {
          const z = qe.get(X.key);
          z ? k.svgGroup.node.setAttribute("data-workshop-drop", z) : k.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        X?.kind === "handle" && k.svgGroup.front?.(), Ne.set(m, { ...h });
      }
      const w = /* @__PURE__ */ new Map();
      for (const h of s) for (const m of h.relationships.associations) w.set(m.id, m);
      for (const [h, m] of [...Me])
        w.has(h) && Y.get(m.parentId) === m.parent && Y.get(m.childId) === m.child || (m.parent.relationships?.removeAssociation(h), Me.delete(h));
      for (const [h, m] of w) {
        if (Me.has(h)) continue;
        const k = Y.get(m.parentId), v = Y.get(m.childId);
        !k?.relationships || !v?.svgGroup || (k.relationships.addAssociation(v, kn(m)), Me.set(h, { parentId: m.parentId, childId: m.childId, parent: k, child: v }));
      }
      Vs(a.model);
    }), wt(a.model), wn = a.model, Eo(), Lo(a.model), e.notifyNodeChanged?.();
  }
  let wn = null;
  function gn() {
    return !!Ie.narrow || Ie.lanesPerRow === 1;
  }
  function To() {
    let s;
    try {
      s = md(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: Ie, focused: De, draft: N, scale: g, tagScale: y, narrow: gn(), room: s, ...M && { lesson: M } };
  }
  function oi() {
    if (x === 1) return [1, 1];
    const s = Ro(), a = Math.min(x, lr(s));
    return [a, Math.round(Xn(s, gn() && !N, a) * 20) / 20];
  }
  function Eo() {
    if (!f || q) return;
    [g, y] = oi();
    const s = wn ?? o, a = i ? i.places(s, Ie) : tt(s, { layout: Ie }), u = i || s.lanes[0]?.station ? void 0 : a.places;
    let p = null;
    for (const m of Y.values()) {
      const k = m.svgGroup?.node;
      k?.parentNode && (!p || k.compareDocumentPosition(p) & 4) && (p = k);
    }
    f.draw({
      board: s,
      scope: r,
      origin: te,
      size: { width: a.width, height: a.height },
      ...To(),
      places: u,
      under: p,
      maxScale: x,
      ...n.onFocusDone && { onDone: () => Q(n.onFocusDone) }
    });
    const w = i ? tl(a.parts, a.width, a.height).places : void 0;
    bo = { places: u?.map((m) => ({ ...m, ...qs(s, m, on) })) ?? w, width: a.width, height: a.height }, Ht();
  }
  function la() {
    return (q ? [] : e.getSelectedNodes?.() ?? []).some((a) => Y.get(a.id) === a);
  }
  function Ht() {
    const s = ps, a = wn ?? o;
    if (!!!(s && bo && !q && !G && !N && !L && !C && !O && Pn !== "off" && (Pn === "always" || De || la()))) {
      Lt?.remove(), Lt = null;
      return;
    }
    let p;
    try {
      p = s.controls(a, bo, { scale: Math.min(2, g), finger: gn() });
    } catch {
      p = [];
    }
    Lt ? Lt.update(p, te) : Lt = s.draw(e, r ?? "main", p, {
      origin: te,
      announce: (w) => e.announce?.(w),
      onRuleEdit: (w, h) => {
        if (q || G || !n.onRuleEdit) return !1;
        const m = Q(n.onRuleEdit, w, h);
        return m instanceof Promise ? m.then(Boolean, () => !1) : !!m;
      }
    });
  }
  function da() {
    const s = e.canvas?.node, a = oi;
    if ([g, y] = a(), x === 1 || !f || !s || typeof MutationObserver > "u") return;
    let u = null;
    const p = new MutationObserver(() => {
      u && clearTimeout(u), u = setTimeout(() => {
        u = null;
        const [w, h] = a();
        q || w === g && h === y || (g = w, y = h, Eo());
      }, 120);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), b = () => {
      p.disconnect(), u && clearTimeout(u);
    };
  }
  let We = null;
  function ri(s) {
    const a = Oe(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, Fe(s)) ?? null : null;
  }
  function ii() {
    if (I) return i?.cardOfPart?.(o, I.name) ?? null;
    if (V) return V.cardId;
    if (Wn) return Wn;
    const s = q ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && Y.get(s[0].id) === s[0] ? ri(s[0].id) : null;
  }
  let $o = null;
  function si() {
    q || !c || !We || ii() !== $o && wt(We);
  }
  function wt(s) {
    if (c) {
      We = s, $o = ii();
      const a = o.lanes.map((w) => Y.get(Ae(de.column(w.id)))?.svgGroup?.node).reduce((w, h) => h && (!w || w.compareDocumentPosition(h) & 4) ? h : w, null), u = e.canvas?.viewbox?.(), p = u && [u.x, u.y, u.width, u.height].every(Number.isFinite) ? { x: u.x - te.x, y: u.y - te.y, width: u.width, height: u.height } : null;
      c.draw(o, s === o ? null : s, {
        origin: te,
        layout: Ie,
        above: a,
        view: p,
        announce: (w) => e.announce?.(w),
        focus: $o,
        boardFocused: De,
        picked: S,
        onPick: ha,
        gripSize: rn,
        release: H,
        earlier: $,
        answering: O,
        clamp: I?.last?.clampedReason ? { name: I.name, text: I.last.clampedReason } : V?.outcome.kind === "candidate" && V.outcome.said ? { name: "card-" + V.cardId, text: V.outcome.said } : !I && Ee ? { name: Ee.name, text: Ee.reason } : null,
        refused: !!I?.last?.refusal || !I && !!Ee,
        onUnlink: (w, h) => {
          if (G || C || V || I || ot()) return;
          const m = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: h }, to: { id: w } } : { kind: "unlink_tasks", card: { id: w }, waitsOn: { id: h } }, k = Ye(o, [m]);
          "refused" in k ? e.announce?.(k.refused.reason) : Dn(k.workshop, o.lanes[0]?.station ? { laneId: h } : { cardId: w });
        }
      });
    }
  }
  function st(s) {
    return { x: s.x - te.x, y: s.y - te.y };
  }
  function Po(s, a) {
    const u = i?.noteDay?.(o, st(a), Ie);
    return typeof u == "number" && Number.isFinite(u) && (s.day = u), s;
  }
  function No(s, a) {
    const u = i?.noteCell?.(o, st(a), Ie);
    return u ? s.cell = u : delete s.cell, s;
  }
  function at(s) {
    return i ? i.places(s, Ie) : { ...tt(s, { layout: me }), parts: [] };
  }
  function ca(s, a) {
    const u = i.places(s, Ie).parts.find((p) => p.name === a);
    return u ? { x: u.x, y: u.y, width: u.width, height: u.height } : void 0;
  }
  function Ro() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function ua() {
    Nn?.(), Nn = null, rn = Go(Ro());
    const s = e.canvas?.node;
    if (!Bn() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const u = () => {
      if (a = null, q || !Bn()) return;
      if (I || V) {
        a = setTimeout(u, 250);
        return;
      }
      const w = Go(Ro());
      Math.abs(w - rn) < 2 || (rn = w, U(C ?? o));
    }, p = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(u, 200);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), Nn = () => {
      p.disconnect(), a && clearTimeout(a);
    };
  }
  function Bn() {
    return !i && !!o.lanes[0]?.station && De && !G && !C && !ot();
  }
  function fa(s) {
    const a = cs(s);
    if (!a || !Bn()) return null;
    const u = o;
    return (p) => {
      const w = xl(u, p), h = Al(u, a, a.kind === "link" && w === a.from ? null : w);
      return h.next ? { next: h.next } : { next: u, clampedReason: h.refusal, refusal: h.refusal };
    };
  }
  function ha(s) {
    if (q || De) return;
    const a = e.getSelectedNodes?.() ?? [];
    P = new Set(a.map((h) => h.id)), S = s, a.length && e.clearSelection?.(), We && wt(We), Bt();
    const [u, p] = s.split(">"), w = (h) => o.lanes.find((m) => m.id === h)?.label ?? h;
    e.announce?.(`Path from ${w(u)} to ${w(p)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function ai(s, a) {
    if (!i) {
      const u = pd(s, { native: !0, origin: te, rows: a, layout: me, style: on }).nodes;
      return Bn() ? [...u, ...hs(o, te, rn)] : u;
    }
    return i.notes(s, Ie, te, on);
  }
  function Dn(s, a, u) {
    const p = i ? i.editsBetween(o, s) : Sl(o, s);
    if (!p.length) return !1;
    const w = Ye(o, p);
    return "refused" in w ? (e.announce?.(w.refused.reason), Q(n.onRefuse, { ...a, laneId: w.refused.laneId, reason: w.refused.reason }), !1) : (o = w.workshop, U(o, { skip: u }), e.announce?.(w.report.edits.map((h) => h.said).join(" ")), Q(n.onChange, He(o), { ...a, edits: p }), !0);
  }
  function li(s, a) {
    const u = Oe(a);
    if (u?.kind === "lane" || u?.kind === "caption") {
      if (u.kind === "caption" && s.lanes.some((w) => w.station)) return null;
      const p = s.lanes.find((w) => w.id === u.key);
      return p ? `${p.label}, ${bt(s, p.id)}` : null;
    }
    if (u?.kind === "card") {
      const p = s.cards.find((m) => m.id === u.key), w = p && i?.cardName?.(s, p.id);
      if (w) return w;
      const h = p && s.lanes.find((m) => m.id === p.laneId);
      return p && h ? `${p.label || "Empty card"}, in ${h.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return u?.kind === "handle" ? i ? i.label?.(s, Fe(a)) ?? null : Il(s, Fe(a)) : null;
  }
  function _o(s, a) {
    const u = ai(s).find((p) => p.options.id === a)?.options;
    return u ? { x: u.xPos, y: u.yPos } : null;
  }
  function Et() {
    (V || I) && e.cancelGovernedDrag?.("host"), V = null, I = null, Z && (Z = null, Q(n.onPreview, null)), ye(!1);
  }
  return {
    toCanvas(s) {
      if (q || G || ot() || O) return "This workshop is view-only here.";
      if (!o.cards.some((h) => h.id === s)) return "That card is no longer on the board.";
      const a = Vn(o, s);
      if (a) return a;
      Z && mt(), C && (Et(), C = null, U(o), e.refreshGovernance?.());
      const { width: u } = at(o), p = Y.get(Ae(de.card(s)))?.options, w = o.cards.find((h) => h.id === s);
      return jn(s, an({
        x: te.x + u + 32,
        y: p?.y ?? te.y,
        width: w?.asNote?.width ?? p?.width ?? 228,
        height: w?.asNote?.height ?? p?.height ?? 76
      })), null;
    },
    get value() {
      return o;
    },
    get origin() {
      return { ...te };
    },
    get layout() {
      return { ...me };
    },
    get bounds() {
      const { width: s, height: a } = at(o);
      return { x: te.x, y: te.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = at(o);
      if (!f) return { x: te.x, y: te.y, width: s, height: a };
      const u = dr(o, { width: s, height: a }, { ...To(), scale: 1, tagScale: Xn(1, gn() && !N) });
      return { x: te.x + u.x, y: te.y + u.y, width: u.width, height: u.height };
    },
    frameAt(s) {
      const { width: a, height: u } = at(o);
      if (!f) return { x: te.x, y: te.y, width: a, height: u };
      const p = Math.min(x, lr(s)), w = dr(o, { width: a, height: u }, { ...To(), scale: p, tagScale: x === 1 ? 1 : Math.round(Xn(s, gn() && !N, p) * 20) / 20 });
      return { x: te.x + w.x, y: te.y + w.y, width: w.width, height: w.height };
    },
    get focused() {
      return De;
    },
    setRelease(s) {
      q || (H = s ?? null, Lo(wn ?? o), We && wt(We));
    },
    setEarlier(s) {
      q || ($ = s ?? null, We && wt(We));
    },
    setFocused(s) {
      if (q) return;
      const a = De;
      De = !!s;
      for (const u of Y.values()) u.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", De);
      a !== De && (S && (S = null, queueMicrotask(Bt)), !i && o.lanes[0]?.station ? (Et(), ua(), U(C ?? o)) : We && wt(We), Eo());
    },
    pulse() {
      return !q && !!f?.pulse();
    },
    get written() {
      return Object.fromEntries(ee);
    },
    setControls(s) {
      q || (Pn = s === "always" || s === "selected" ? s : "off", Ht());
    },
    setLayout(s) {
      if (q) throw new Error("This workshop has been detached.");
      const a = _i(s, M);
      i ? i.places(o, a) : tt(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(me) && (Et(), me = a, U(C ?? o));
    },
    whenDrawn: () => Ue,
    update(s) {
      if (q) throw new Error("This workshop has been detached.");
      const a = le(s);
      Et(), o = a;
      const u = G;
      G = A || d(o), U(C ?? o), G !== u && e.refreshGovernance?.();
    },
    preview(s) {
      if (q) throw new Error("This workshop has been detached.");
      const a = s ? le(s) : null;
      Et(), C = a, Ht(), U(C ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const u = o.lanes.find((p) => p.id === s);
      q || !u || (ye(!1), be = { laneId: s, reason: a, timer: setTimeout(() => ye(), 1500) }, rt(), e.announce?.(`${u.label}: ${a}`));
    },
    setReadOnly(s) {
      A = !!s;
      const a = A || d(o);
      q || G === a || (Et(), G = a, Ht(), U(C ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!q) {
        Et(), q = !0, xn.get(e)?.delete(xo), Nn?.(), b?.(), f?.destroy(), fr.delete(zr), Lt?.remove(), Lt = null, Ee && clearTimeout(Ee.timer), e.element?.removeEventListener?.("pointerdown", Br, !0), Mt && clearTimeout(Mt), e.element?.ownerDocument?.removeEventListener?.("pointerup", Dr, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", Fr, !0), Us?.();
        for (const [s, a] of it) a !== 1 && e.nodes?.one?.(s)?.setNoteOpacity?.(1, { duration: 0 });
        for (const s of it.keys()) e.nodes?.one?.(s)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        it.clear(), c && e.element?.removeEventListener?.("pointerover", qr), e.withPolicyAuthority(() => {
          for (const [s, a] of _e) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
          for (const [s, a] of Me) a.parent.relationships?.removeAssociation(s);
          for (const [s, a] of Y)
            e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
        }), Me.clear(), _e.clear(), Y.clear(), Ne.clear(), Re.clear(), Te.clear(), Gs(), c?.destroy(), Rn = !1, Bt(), e.notifyNodeChanged?.();
      }
    }
  };
}
function He(e) {
  if (!e.tally && !e.truth) return e;
  const { tally: t, truth: n, ...r } = e;
  return r;
}
function Q(e, ...t) {
  try {
    return e?.(...t);
  } catch (n) {
    console.error("WORKSHOP: a host callback threw", n);
    return;
  }
}
function Yo(e, t, n) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && t?.();
  }, () => {
  });
}
function Ri(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function Tl(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function _i(e, t = !1) {
  const n = t ? { lesson: !0 } : {};
  return e?.lanesPerRow !== void 0 && (n.lanesPerRow = e.lanesPerRow), e?.narrow && (n.narrow = !0), e?.width !== void 0 && (n.width = e.width), e?.laneWidth !== void 0 && (n.laneWidth = e.laneWidth), e?.writeCardHeight !== void 0 && (n.writeCardHeight = e.writeCardHeight), n;
}
function El(e) {
  const t = e.nodes?.allNodes ?? [];
  if (!t.length) return { x: 40, y: 40 };
  let n = -1 / 0, r = 1 / 0;
  for (const o of t)
    n = Math.max(n, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(n + 80), y: Math.round(r) };
}
function $l(e) {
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
const Pl = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], kc = (e, t) => re().axisFraction(e, t);
function pe(e) {
  return Pl.includes(e.kind) ? e.kind : void 0;
}
function Pe(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Je(e, t = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > t)
    throw new Error(`Labels must contain 1 to ${t} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function Nl(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const t = mo(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function mo(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function Jn(e) {
  const t = pe(e);
  return t ? Ge(t).cards[0] : bs;
}
const wo = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function hr(e) {
  if (typeof e != "string" || !wo.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function ms(e) {
  return e.noteId ?? e.id;
}
function go(e) {
  const t = mo(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function ws(e) {
  const t = Pe(e);
  let n;
  try {
    n = new URL(Je(t.src, 2048));
  } catch {
    throw new Error("Use a full HTTPS address for the image.");
  }
  if (n.protocol !== "https:" || n.username || n.password || n.href.length > 2048)
    throw new Error("Use an HTTPS image address without sign-in details.");
  return { src: n.href, alt: Je(t.alt, 240) };
}
function Ke(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const gs = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, Rl = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function pr(e) {
  const t = Pe(e), n = {}, r = (i) => {
    if (typeof i != "string" || !gs.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, d, c) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < d || i > c) throw new Error("A card size is out of range.");
    return i;
  };
  if (t.backgroundColor !== void 0 && (n.backgroundColor = r(t.backgroundColor)), t.textColor !== void 0 && (n.textColor = r(t.textColor)), t.borderColor !== void 0 && (n.borderColor = r(t.borderColor)), t.fontFamily !== void 0) {
    if (typeof t.fontFamily != "string" || !Rl.test(t.fontFamily)) throw new Error("Use a plain type family for a card.");
    n.fontFamily = t.fontFamily;
  }
  return t.fontSize !== void 0 && (n.fontSize = o(t.fontSize, 6, 200)), t.borderWidth !== void 0 && (n.borderWidth = o(t.borderWidth, 0, 20)), Object.keys(n).length ? n : void 0;
}
function ys(e) {
  const t = {};
  for (const [n, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        pr({ [n]: r }) && (t[n] = r);
      } catch {
      }
  return pr(t);
}
function mr(e) {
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
function Wi(e) {
  try {
    return !!co({ link: e });
  } catch {
    return !1;
  }
}
function co(e) {
  const t = Pe(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = Pe(t.image);
    if (!mr(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
    const r = Pe(t.link), o = r.data;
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
const en = 96, _l = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, Wl = ["solid", "dashed", "dotted"], zl = 1e7;
function tn(e) {
  const t = Pe(e);
  if (typeof t.id != "string" || !_l.test(t.id)) throw new Error("A line needs a short id.");
  const n = { id: t.id, parentId: hr(t.parentId), childId: hr(t.childId) };
  if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, d) => {
    const c = t[o];
    if (c != null) {
      if (typeof c != "number" || !Number.isFinite(c) || c < i || c > d) throw new Error("A line's look is out of range.");
      n[o] = c;
    }
  };
  if (t.lineColor !== void 0 && t.lineColor !== null) {
    if (typeof t.lineColor != "string" || !gs.test(t.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    n.lineColor = t.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), t.lineDash !== void 0 && t.lineDash !== null) {
    if (!Wl.includes(t.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = Pe(t.targetPoint), i = (d) => typeof d == "number" && Number.isFinite(d) && Math.abs(d) <= zl;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((d) => d !== "x" && d !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const d = Pe(i), c = (f) => typeof f == "number" && Number.isFinite(f) && f >= 0 && f <= 1;
    if (!c(d.x) || !c(d.y) || Object.keys(d).some((f) => f !== "x" && f !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: d.x, y: d.y };
  }
  return n;
}
function jl(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(tn).map((r) => ks(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (vt(n.map((r) => r.id), "line ID"), n.length > en) throw new Error(`A workshop holds up to ${en} lines.`);
  return n;
}
function ks(e, t) {
  if (!e.targetPoint || !t.has(e.childId)) return e;
  const { targetPoint: n, ...r } = e;
  return r;
}
function vt(e, t) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${t}.`);
}
function Er({ lanes: e, presentationOrder: t }) {
  if (t === void 0) return e.slice();
  if (!Array.isArray(t) || t.length !== e.length || new Set(t).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(t, (n) => {
    const r = e.find((o) => o.id === n);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function ql(e) {
  return (e.signals ?? []).map((t) => {
    const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
    return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
  });
}
const Xt = (e) => "lane-" + e, ft = (e) => "card-" + e, uo = (e) => "image-" + e;
function bc(e, t = {}) {
  const n = ql(e), r = de.of(t.scope);
  return Er(e).map((o) => {
    const i = e.cards.filter((f) => f.laneId === o.id), d = n.filter((f) => f.laneId === o.id), c = [r.lane(o.id)];
    return o.station?.image && c.push(r.image(o.id)), { lane: o, cards: i, signals: d, nodeIds: [...c, ...i.map((f) => r.card(f.id))] };
  });
}
const $r = 5, bs = 24, fo = 3;
function Bl(e, t, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (d, c) => typeof d == "string" && d.trim().length > 0 && d.length <= c && !/[\u0000-\u001f\u007f<>]/.test(d), i = r.was === void 0 ? void 0 : Dl(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !t.includes(r.from) || r.from === n && !i || Object.keys(r).some((d) => !["by", "at", "sentence", "from", "was"].includes(d)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function Dl(e) {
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
function le(e) {
  const t = Pe(e);
  if (t.version !== 1) throw new Error("Unsupported workshop version.");
  if (t.kind !== void 0 && t.kind !== "release-plan" && !pe(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = pe(t), o = r ? Ge(r) : void 0, i = { id: Ke }, d = Je(t.title, 120), c = t.quiz !== void 0 && t.quiz !== null, f = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((L) => L?.kind === "write"), g = c && Array.isArray(t.lanes) && t.lanes.some((L) => L?.station !== void 0);
  if (!Array.isArray(t.lanes) || t.lanes.length < (f ? 1 : 2) || t.lanes.length > (g ? pi.slots + 1 : $r + (c ? 1 : 0)))
    throw new Error(c ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const y = o?.cards ?? [bs, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > y[0]) throw new Error(y[1]);
  const b = t.lanes.map((L) => {
    const l = Pe(L), x = { id: Ke(l.id), label: Je(l.label) };
    if (l.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (l.capacity !== void 0) {
      const A = n ? 576 : 24;
      if (typeof l.capacity != "number" || !Number.isInteger(l.capacity) || l.capacity < 1 || l.capacity > A)
        throw new Error(`Lane capacity must be a whole number from 1 to ${A}.`);
      x.capacity = l.capacity;
    }
    if (o?.readLane?.(l, x, i), l.station !== void 0) {
      const A = Pe(l.station), O = g ? pi.columns : fo, M = (H, $ = fo) => {
        if (typeof H != "number" || !Number.isInteger(H) || H < 0 || H >= $)
          throw new Error("Use map coordinates from 0 to " + ($ - 1) + ".");
        return H;
      };
      if (!Array.isArray(A.next) || A.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const D = A.next.map(Ke);
      vt(D, "onward stop"), x.station = { column: M(A.column, O), row: M(A.row), next: D, outcome: Je(A.outcome, 160) }, A.image !== void 0 && (x.station.image = ws(A.image));
    }
    return x;
  }), S = b.map((L) => L.id);
  vt(S, "lane ID");
  const P = t.weigh === void 0 ? void 0 : Fl(t.weigh, S, !!(n || r || t.experience !== void 0 || b.some((L) => L.station)));
  if (r && b.some((L) => L.station)) throw new Error("A business board has no map stations.");
  if ((n || b.some((L) => L.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (b.some((L) => L.station) && t.cards.every((L) => L?.free === !0))
    throw new Error("A map needs at least one token.");
  if (b.some((L) => L.station)) {
    if (!b.every((L) => L.station)) throw new Error("Give every station on the map a position.");
    vt(b.map((L) => L.station.column + "," + L.station.row), "map position");
    for (const L of b)
      if (L.station.next.some((l) => l === L.id || !S.includes(l))) throw new Error("Connect each stop to another station on this map.");
  }
  const I = t.cards.map((L) => {
    const l = Pe(L), x = { id: Ke(l.id), label: r ? Je(l.label) : Nl(l.label), laneId: Ke(l.laneId) };
    if (!S.includes(x.laneId)) throw new Error("Card refers to an unknown lane.");
    if (l.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      x.override = Bl(l.override, S, x.laneId);
    }
    if (l.allowedLaneIds !== void 0) {
      if (!Array.isArray(l.allowedLaneIds) || l.allowedLaneIds.length > b.length) throw new Error("Invalid allowed lanes.");
      if (x.allowedLaneIds = l.allowedLaneIds.map(Ke), vt(x.allowedLaneIds, "allowed lane"), !x.allowedLaneIds.includes(x.laneId) && !x.override || !x.allowedLaneIds.every((A) => S.includes(A)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (l.look !== void 0) {
      const A = pr(l.look);
      A && (x.look = A);
    }
    if (l.asNote !== void 0) {
      const A = co(l.asNote);
      A && (x.asNote = A);
    }
    if (l.noteId !== void 0 && l.noteId !== x.id && (x.noteId = hr(l.noteId)), l.free !== void 0) {
      if (l.free !== !0 || !b.some((A) => A.station)) throw new Error("Only a map’s cards can be free of its paths.");
      x.free = !0;
    }
    if (o?.readCard(l, x, i), !r && t.rank !== void 0 && t.rank !== null && l.order !== void 0 && (x.order = re().readRankKey(l.order)), P && l.points !== void 0 && (x.points = Hl(l.points)), n) {
      if (typeof l.points != "number" || !Number.isInteger(l.points) || l.points < 1 || l.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (x.points = l.points, l.dependsOn !== void 0) {
        if (!Array.isArray(l.dependsOn) || l.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        x.dependsOn = l.dependsOn.map(Ke), vt(x.dependsOn, "dependency");
      }
    }
    return x;
  });
  vt(I.map((L) => L.id), "card ID");
  const C = { version: 1, title: d, lanes: b, cards: I };
  if (P && (C.weigh = P), t.experience !== void 0) {
    const L = Pe(t.experience);
    if (L.version !== 1 || L.kind !== "customer-interviews" && L.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    C.experience = { version: 1, kind: L.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    C.signals = t.signals.map((L) => {
      const l = Pe(L), x = Ke(l.cardId), A = Ke(l.laneId);
      if (!I.some((O) => O.id === x) || !S.includes(A))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Ke(l.id),
        label: Je(l.label),
        cardId: x,
        laneId: A,
        whenPresent: Je(l.whenPresent, 160),
        whenAbsent: Je(l.whenAbsent, 160)
      };
    }), vt(C.signals.map((L) => L.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const L = jl(t.lines, new Set(I.map((l) => l.id)));
    L.length && (C.lines = L);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    C.presentationOrder = Er({ lanes: b, presentationOrder: t.presentationOrder }).map((L) => L.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    const L = r === "nest" && t.nest?.layout === "tree";
    if (n || r && !L || t.experience !== void 0) throw new Error("Only a board of plain columns can be a knowledge check.");
    C.quiz = qa(t.quiz, S, I.map((l) => l.id));
  }
  if (t.rank !== void 0 && t.rank !== null && (C.rank = re().readRank(t.rank, S, C.quiz?.tray, !!(n || r || t.experience !== void 0 || b.some((L) => L.station)))), C.quiz?.questions.some((L) => L.lanes.length < 2) && !C.rank && r !== "nest")
    throw new Error("Question " + (C.quiz.questions.findIndex((L) => L.lanes.length < 2) + 1) + " has 2 to 5 columns to answer in.");
  if (t.truth !== void 0 && t.truth !== null && (C.truth = re().readTruth(t.truth, C)), t.tally !== void 0 && t.tally !== null) {
    const L = C.rank && t.tally.as === "rank";
    C.tally = L ? re().readRankTally(t.tally, I.map((l) => l.id)) : Xi(t.tally, S);
  }
  const N = $l(t.callout);
  if (N && (C.callout = N), t.behaviour !== void 0) {
    const L = r === "nest" && t.nest && typeof t.nest == "object" ? { nest: { layout: t.nest.layout } } : {};
    C.behaviour = ze().validate(t.behaviour, { ...C, ...L, kind: t.kind });
  }
  if (t.appearance !== void 0) {
    const L = ma(t.appearance, wa({ lanes: b, kind: t.kind, nest: t.nest }));
    L && (C.appearance = L);
  }
  if (C.rank?.top !== void 0 && re().checkRankTop(C), n)
    return C.kind = "release-plan", ka(C), C;
  if (r && o) {
    C.kind = r, o.readBoard(t, C, i);
    const L = o.validate(C);
    if (L) throw new Error(L);
    return C;
  }
  for (const L of b)
    if (ht({ cards: I.filter((l) => !l.override) }, L.id) > (L.capacity ?? 1 / 0))
      throw new Error(`Lane "${L.label}" exceeds its capacity.`);
  return C;
}
function ht(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function Fl(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = Pe(e), o = (d) => {
    const c = Ke(d);
    if (!t.includes(c)) throw new Error("A board weighs two of its own columns.");
    return c;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function Hl(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > Cn) throw new Error("A card weighs from 1 to " + Cn + ".");
  return e;
}
const vs = 65536;
function vc(e) {
  const t = JSON.stringify(le(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > vs) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function xc(e) {
  if (e.length > vs) throw new Error("This workshop is too large to open from a link.");
  const t = new URLSearchParams(e.slice(1)), n = t.get("model");
  if (!e.startsWith("#") || !n || Array.from(t.keys()).length !== 1)
    throw new Error("This link needs one workshop model.");
  let r;
  try {
    r = JSON.parse(n);
  } catch {
    throw new Error("This link contains unreadable workshop data.");
  }
  return le(r);
}
function Pr(e, t, n) {
  const r = pe(e);
  return r ? Ge(r).planMove(e, t, n) : void 0;
}
function ho(e, t) {
  if (pe(e)) return e.lanes.filter((r) => Pr(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => Tn(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : n && Yi(e, t) ? e.lanes.filter((r) => r.id === t.laneId || ht(e, r.id) < (r.capacity ?? 1 / 0)) : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && ht(e, r.id) < (r.capacity ?? 1 / 0));
}
function wr(e, t, n) {
  const r = e.cards.find((d) => d.id === t), o = Pr(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const d = Tn(e, r, n);
    if (!d) throw new Error("Move is unavailable.");
    return d;
  }
  if (!r || !ho(e, r).some((d) => d.id === n)) throw new Error("Move is unavailable.");
  if (r.laneId === n) return e;
  const i = { ...e, cards: e.cards.map((d) => d === r ? yo({ ...r, laneId: n }) : d) };
  return e.rank?.lane === n ? re().rankPlace(i, t, 1 / 0) : e.rank?.lane === r.laneId ? re().rankRemove(i, t, n) : i;
}
function Gl(e, t, n) {
  if (!t.cards.find((c) => c.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((c) => c.id === n ? yo(c) : c) };
  let i = !1;
  try {
    le(o);
  } catch {
    i = !0;
  }
  const d = pe(e);
  return !i && d && (i = Ge(d).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in ze().check(e, o)), i ? t : o;
}
function yo(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function St(e, t, n) {
  const r = Nr(e, t, n);
  if (!r || r === e) return r;
  const o = Gl(e, r, t);
  return e.behaviour && "refused" in ze().check(e, o) ? null : o;
}
function Ul(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function Ic(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Kl(e, t) {
  if (!t.override) return !1;
  const n = e.cards.find((r) => r.id === t.id)?.override;
  return !n || JSON.stringify(n) !== JSON.stringify(t.override);
}
function Ac(e, t) {
  const n = e.cards.find((o) => o.id === t.id)?.override;
  if (!n || t.override) return !1;
  const r = n.was ?? {};
  return t.laneId === n.from && (r.lag === void 0 || (t.lag ?? 0) === r.lag) && (r.duration === void 0 || t.duration === r.duration) && (r.parentId === void 0 || (t.parentId ?? null) === r.parentId);
}
function Sc(e, t) {
  return e.cards.some((n) => n.laneId === t && n.override !== void 0);
}
function Cc(e, t, n) {
  const r = e.cards.find((o) => o.id === t);
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || St(e, t, n) || Mn(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : ct(e, t, n) ?? "That move is not available.";
}
function xs(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Yl(e, t, n, r) {
  return { ...xs(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function Mn(e, t, n, r) {
  const o = e.cards.find((g) => g.id === t);
  if (!o || o.laneId === n || !e.lanes.some((g) => g.id === n) || !Ul(e) || St(e, t, n)) return null;
  const i = ct(e, t, n) ?? "That move is not available.", d = Nr(e, t, n), c = d && d !== e ? d : pe(e) ? { ...e, cards: [...e.cards.filter((g) => g.id !== t), o] } : e, f = Yl(o, i, r);
  try {
    return le({ ...c, cards: c.cards.map((g) => g.id === t ? { ...yo(g), laneId: n, override: f } : g) });
  } catch {
    return null;
  }
}
function Oc(e, t, n) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
  const o = t.cards.map((i) => {
    const d = r.get(i.id), c = yo(i);
    if (!d) return c;
    const f = d.laneId !== i.laneId, g = (d.lag ?? 0) !== (i.lag ?? 0) || d.duration !== i.duration || (d.parentId ?? null) !== (i.parentId ?? null);
    if (!f && !g) return d.override ? { ...c, override: d.override } : c;
    if (!i.override) return c;
    if (f && !g) {
      const I = Mn(e, i.id, i.laneId, n)?.cards.find((C) => C.id === i.id)?.override;
      return I ? { ...c, override: I } : c;
    }
    const y = e.kind === "launch-plan" || e.kind === "hiring-plan", b = pe(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : y ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...f ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!b.length) return c;
    const S = Ye(e, b, { actor: { by: xs(n).by, via: "chat" }, now: n.at }), P = "refused" in S ? void 0 : S.workshop.cards.find((I) => I.id === i.id);
    return P?.override && P.laneId === i.laneId && (P.lag ?? 0) === (i.lag ?? 0) && P.duration === i.duration && (P.parentId ?? null) === (i.parentId ?? null) ? { ...c, override: P.override } : c;
  });
  return { ...t, cards: o };
}
const Jl = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function gr(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + Jl[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function Nr(e, t, n) {
  const r = e.cards.find((d) => d.id === t);
  if (!r || !e.lanes.some((d) => d.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return Tn(e, r, n);
  const o = Pr(e, t, n);
  if (o !== void 0) return o;
  const i = gd(e, t, n);
  return i || (n === "prototype" && jt(e) === "customer-interviews" ? null : ho(e, r).some((d) => d.id === n) ? wr(e, t, n) : null);
}
function zi(e, t) {
  return e.lanes.filter((n) => St(e, t, n.id) !== null);
}
function ct(e, t, n) {
  const r = Nr(e, t, n);
  if (r !== null) {
    const b = r === e || !e.behaviour ? null : ze().check(e, r);
    return b && "refused" in b ? b.refused.sentence : null;
  }
  const o = e.cards.find((b) => b.id === t), i = e.lanes.find((b) => b.id === n);
  if (!o || !i) return "That move is not available.";
  const d = pe(e), c = d && Ge(d).refusal;
  if (c) return c(e, t, n);
  const f = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return f;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return f;
    const b = Wt(e, n), S = { ...e, lanes: e.lanes.map((I) => I === i ? { id: i.id, label: i.label } : I) }, P = Tn(S, o, n);
    return P ? `Needs ${Wt(P, n) - b} points. It already holds ${b} of ${i.capacity} points.` : f;
  }
  const g = e.lanes.find((b) => b.id === o.laneId);
  if (g?.station && !Yi(e, o) && !g.station.next.includes(n)) return `${i.label} can't be reached from ${g.label}.`;
  const y = ht(e, n);
  if (i.capacity !== void 0 && y >= i.capacity && !(g?.station && o.free)) {
    const b = g?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${y} of ${i.capacity} ${b}.`;
  }
  return f;
}
function Jo(e) {
  return !0;
}
function Ql(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !jt(e);
}
function Zl(e) {
  const t = jt(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Xl(e) {
  const t = mo(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const Vl = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function nn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && Vl.test(t) && !n.has(t) ? t : En(e, "card");
}
function Pt(e, t, n) {
  const r = e.lanes.find((c) => c.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = Zl(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= Jn(e) ? `This board is at its size limit of ${Jn(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Os(e, t, n) ? null : ct(Cs(e, t, n), nn(e, n.id), t);
  if (pe(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const c = Ls(e, t, n);
    return typeof c == "string" ? c : ji(e, c);
  }
  if (e.cards.length >= Jn(e)) return `This board is at its size limit of ${Jn(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((c) => c.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const d = ht(e, t);
  if (r.capacity !== void 0 && !i && d >= r.capacity) return `It already holds ${d} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const c = As(n.lines);
    if (!c) return "A line of this note can't be joined to a card.";
    const f = new Set((e.lines ?? []).map((g) => g.id));
    if ((e.lines?.length ?? 0) + c.filter((g) => !f.has(g.id)).length > en)
      return `A workshop holds up to ${en} lines.`;
  }
  return ji(e, { ...e, cards: [...e.cards, { id: nn(e, n.id), label: go(Rr(n) || zt(e)), laneId: t }] });
}
function ji(e, t) {
  if (!e.behaviour) return null;
  const n = ze().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function Is(e) {
  try {
    return e && typeof e == "object" ? ys(e) : void 0;
  } catch {
    return;
  }
}
function yr(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      co({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? co(t) : void 0;
}
function As(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = tn(r);
    } catch {
      const i = (c) => {
        const { id: f, parentId: g, childId: y, targetPoint: b } = Pe(r);
        return tn({ id: f, parentId: g, childId: y, ...c ? { targetPoint: b } : {} });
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
function ko(e, t, n) {
  return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function Ut(e, t, n) {
  return e && e.map((r) => ko(r, t, n));
}
function Ss(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function In(e, t, n, r) {
  if (Pt(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return Os(e, t, n, r);
  if (pe(e)) {
    const N = Ls(e, t, n), L = N.cards[N.cards.length - 1], l = r === void 0 ? -1 : e.cards.findIndex((x) => x.id === r && x.laneId === t);
    return l < 0 ? N : { ...N, cards: [...e.cards.slice(0, l), L, ...e.cards.slice(l)] };
  }
  const o = Is(n.look), i = Rr(n), d = i || zt(e);
  let c = yr(n.asNote);
  i || (c = { ...c, text: "" }), d.length > 80 && c?.text === void 0 && d.length <= 4e3 && (c = { ...c, text: d });
  const f = nn(e, n.id), g = f !== n.id && typeof n.id == "string" && wo.test(n.id) ? n.id : void 0, y = e.lanes.some((N) => N.station), b = e.weigh && !c?.text ? ol(d) : void 0, S = {
    id: f,
    label: go(b?.weight ? b.label : d),
    laneId: t,
    ...b?.weight ? { points: b.weight } : {},
    ...o ? { look: o } : {},
    ...c ? { asNote: c } : {},
    ...g ? { noteId: g } : {},
    ...y ? { free: !0 } : {}
  }, P = r === void 0 ? -1 : e.cards.findIndex((N) => N.id === r && N.laneId === t), I = P < 0 ? [...e.cards, S] : [...e.cards.slice(0, P), S, ...e.cards.slice(P)], C = n.lines === void 0 ? void 0 : Ss(e, As(n.lines).map((N) => ko(N, n.id, S.id)));
  return le({ ...e, cards: I, ...C ? { lines: C } : {} });
}
function Cs(e, t, n, r) {
  const { label: o, points: i } = Xl(typeof n.label == "string" ? n.label : ""), d = nn(e, n.id), c = d !== n.id && typeof n.id == "string" && wo.test(n.id) ? n.id : void 0, f = { id: d, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...c ? { noteId: c } : {} }, g = r === void 0 ? -1 : e.cards.findIndex((y) => y.id === r && y.laneId === t);
  return { ...e, cards: g < 0 ? [...e.cards, f] : [...e.cards.slice(0, g), f, ...e.cards.slice(g)] };
}
function Os(e, t, n, r) {
  const o = Cs(e, t, n, r), i = nn(e, n.id), d = o.cards.find((f) => f.id === i);
  if (d.laneId === t) return le(o);
  const c = Tn(o, d, t);
  return c ? le(c) : null;
}
function Ls(e, t, n) {
  const r = Rr(n), o = Ge(pe(e)).fromNote(e, r, zt(e, n.under), n);
  if (typeof o == "string") return o;
  const i = Ye(e, [{
    kind: "add_card",
    lane: { id: t },
    ...o,
    ...n.under && { under: { id: n.under } },
    ...n.cell && { row: n.cell.row, col: n.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const d = i.workshop.cards, c = nn(e, n.id), f = c !== n.id && typeof n.id == "string" && wo.test(n.id) ? n.id : void 0, g = Is(n.look), y = r ? yr(n.asNote) : { ...yr(n.asNote), text: "" };
  d[d.length - 1] = {
    ...d[d.length - 1],
    id: c,
    ...f ? { noteId: f } : {},
    ...g ? { look: g } : {},
    ...y ? { asNote: y } : {}
  };
  const b = Ge(pe(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && b.landNote ? b.landNote(i.workshop, c, n.day) : i.workshop;
}
function Rr(e) {
  return typeof e?.label == "string" ? mo(e.label) : "";
}
function qi(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === zt(e, t.parentId) || t.label === zt(e)) ? "" : n !== void 0 && n !== "" && go(n) === t.label ? n : kr(e, t);
}
function Ms(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = gr(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = pe(e), r = gr(t), o = n ? Ge(n).cardText(e, t) : e.rank ? re().rankCardText(e, t, t.label) : t.label;
  return r ? o + `
` + r : o;
}
function kr(e, t) {
  if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
  if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
  const n = pe(e);
  return n ? Ge(n).noteText(e, t) : t.label;
}
function Vn(e, t) {
  const n = e.cards.find((r) => r.id === t);
  if (!n) return "That card is no longer on the board.";
  if (jt(e)) return "This card stays on the board.";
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
function Bi(e, t, n = Ts(e, t)) {
  if (Vn(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const d = { ...i, dependsOn: i.dependsOn.filter((c) => c !== t) };
    return d.dependsOn.length || delete d.dependsOn, d;
  }), o = e.lines?.map((i) => ko(i, t, n));
  return le({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function ed(e, t, n = Ts(e, t)) {
  const r = new Set(e.cards.filter((d) => d.id !== t).map((d) => d.id)), o = (e.lines ?? []).filter((d) => d.parentId === t || d.childId === t).map((d) => ko(d, t, n)), i = (d) => r.has(d.parentId) || r.has(d.childId);
  return { stay: o.filter(i), leave: o.filter((d) => !i(d)) };
}
function Ts(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? ms(n) : t;
}
function Qo(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function An(e, t) {
  if (e.kind) return td;
  let n;
  try {
    n = tn(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = ks(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= en ? `A workshop holds up to ${en} lines.` : null;
}
const td = "Lines join the cards of a lane workshop to notes and to each other.";
function eo(e, t) {
  return An(e, t) !== null ? null : le({ ...e, lines: Ss(e, [tn(t)]) });
}
function Di(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? le({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function Es(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((d) => d.id));
  let i = `${t}->${n}`;
  for (let d = 2; o.has(i); d++) i = `${t}->${n}~${d}`;
  return tn({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function nd(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function $s(e, t) {
  return Ps(e, t, !1);
}
function bt(e, t) {
  return Ps(e, t, !0);
}
function Ps(e, t, n) {
  const r = e.lanes.find((I) => I.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const I = Wt(e, t);
    return r.capacity ? I + (n ? " of " : " / ") + r.capacity + " points" : I + " points";
  }
  const o = pe(e);
  if (o) return Ge(o).caption(e, t);
  const i = yd(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const d = e.rank && re().rankLaneCaption(e, t, e.behaviour ? ze().laneLimit(e, t) : r.capacity, n);
  if (typeof d == "string") return d;
  const c = Ka(e, t, n);
  if (c !== null) return c;
  const f = e.cards.filter((I) => I.laneId === t).length, g = e.behaviour ? ze().laneLimit(e, t) : r.capacity, y = ht(e, t), b = (I) => I + (I === 1 ? " card" : " cards");
  if (n) {
    const I = Fi(e, t) ? ", weighing " + rr(e, t) : "";
    return g !== void 0 && y !== f ? y + " of " + g + " · " + b(f - y) + I : (g !== void 0 ? f + " of " + g : b(f)) + I;
  }
  const S = g !== void 0 && y !== f ? y + " / " + g + " · +" + (f - y) : g !== void 0 ? f + " / " + g : String(f);
  if (!Fi(e, t)) return S;
  const P = (e.weigh.for === t ? "+" : "−") + rr(e, t);
  return g !== void 0 ? S + " · " + P : P;
}
const Fi = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function od(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || pe(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? ze().laneLimit(e, t) : n.capacity;
  return r !== void 0 && ht(e, t) >= r;
}
const je = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, et = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function Ns(e, t = je, n = 28, r) {
  const { pitch: o, row: i, top: d } = t, c = !!e.lanes[0].station, f = e.lanes.map((b) => e.cards.filter((S) => S.laneId === b.id).length), g = d + Math.max(1, ...r ?? f) * i + 36, y = e.lanes.map((b, S) => ({
    x: c ? b.station.column * (o + n) : S * o,
    y: c ? b.station.row * g : 0
  }));
  return {
    points: y,
    width: Math.max(...y.map((b) => b.x)) + o,
    height: Math.max(...y.map((b, S) => b.y + d + (c ? Math.max(1, f[S]) : f[S] + 1) * i))
  };
}
function Lc() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function En(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; n.has(t + "-" + r); ) r++;
  return t + "-" + r;
}
function Rs(e) {
  const t = le(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function rd(e, t) {
  const n = Rs(e), r = En(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), le(n);
}
function id(e, t, n) {
  const r = Rs(e);
  return r.cards.push({
    id: En(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), le(r);
}
function Mc() {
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
function Hi(e, t, n) {
  const r = le(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((y) => y.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= $r) throw new Error("A map can have up to five stations.");
  const i = Je(n?.label), d = Je(n?.outcome, 160), c = En(r, "station");
  let f, g = 1 / 0;
  for (let y = 0; y < fo; y++)
    for (let b = 0; b < fo; b++) {
      if (r.lanes.some((P) => P.station.column === b && P.station.row === y)) continue;
      const S = Math.abs(o.station.column - b) + Math.abs(o.station.row - y);
      S < g && (g = S, f = { column: b, row: y });
    }
  if (!f) throw new Error("There is no free station position.");
  return o.station.next.push(c), r.lanes.push({ id: c, label: i, station: { ...f, next: [], outcome: d, ...n.image === void 0 ? {} : { image: ws(n.image) } } }), r.presentationOrder?.push(c), r;
}
const Tc = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, br = (e) => "caption-" + e, Zt = (e) => "column-" + e, Gi = "rules-board";
function $n(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function Ec(e, t) {
  const n = $n(t);
  return n ? n + ":" + e : e;
}
const de = {
  lane: Xt,
  card: ft,
  image: uo,
  caption: br,
  column: Zt,
  rules: Gi,
  of(e) {
    const t = $n(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(Xt(r)),
      card: (r) => n(ft(r)),
      image: (r) => n(uo(r)),
      caption: (r) => n(br(r)),
      column: (r) => n(Zt(r)),
      rules: n(Gi)
    };
  }
};
function _s(e, t) {
  if (!t) return;
  const n = (r) => t + ":" + r;
  for (const r of e) {
    r.options.id = n(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
  }
}
function Ws(e, t) {
  let n = 2;
  for (; t(`${e}--${n}`); ) n++;
  return `${e}--${n}`;
}
function ut(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function Ui(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function Qn(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((c, f) => c + Math.max(1, Math.ceil(f.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const zs = 152, vr = zs + 12, sd = 12;
function ad(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function ld(e) {
  const t = e?.laneWidth;
  if (t === void 0) return je.pitch;
  if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
  return Math.round(t);
}
function js(e) {
  const t = e?.writeCardHeight;
  if (t === void 0) return 0;
  if (typeof t != "number" || !Number.isFinite(t) || t < 76 || t > 600) throw new Error("writeCardHeight must be a number from 76 to 600.");
  return Math.round(t);
}
function _r(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.behaviour?.rules ?? []) {
    const r = n;
    r.kind === "write" && r.on && typeof r.card == "string" && t.add(r.card);
  }
  return t;
}
function dd(e, t, n, r = _r(e)) {
  return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - je.height) : 0;
}
function tt(e, t = {}) {
  const n = le(e), { row: r, top: o } = je, i = !!n.lanes[0].station, d = i ? je.pitch : ld(t.layout), c = i ? 0 : js(t.layout), f = _r(n), g = n.lanes.map((N) => n.cards.filter((L) => L.laneId === N.id).length), y = (N) => Math.max(g[N], (Array.isArray(t.rows) ? t.rows[N] : t.rows) ?? 0), b = !!n.lanes[0].station, S = n.lanes.some((N) => N.station?.image), P = ad(t.layout, n.lanes.length), I = (N) => !!t.layout?.lesson && n.quiz?.tray === n.lanes[N].id && y(N) === 0, C = [];
  if (b) {
    const { points: N } = Ns(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach((L, l) => C.push({
      laneId: L.id,
      x: N[l].x,
      y: N[l].y + (S ? L.station.row * vr : 0),
      width: d,
      height: o + (L.station.image ? vr : 0) + Math.max(I(l) ? 0 : 1, y(l)) * r,
      column: L.station.column,
      row: L.station.row
    }));
  } else {
    let N = 0;
    for (let L = 0; L < n.lanes.length; L += P) {
      const l = n.lanes.slice(L, L + P), x = l.map((O, M) => L + M).filter((O) => !I(O)), A = x.length ? o + (Math.max(...x.map(y)) + 1) * r + Math.max(0, ...l.map((O) => dd(n, O.id, c, f))) : o + 12;
      l.forEach((O, M) => C.push({ laneId: O.id, x: M * d, y: N, width: d, height: I(L + M) ? o + 12 : A, column: M, row: L / P })), N += A + sd;
    }
  }
  return { places: C, width: Math.max(...C.map((N) => N.x + N.width)), height: Math.max(...C.map((N) => N.y + N.height)) };
}
function qs(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? Nt.fontSize) - 1), o = $s(e, t.laneId), i = (t.width ?? je.pitch) - (je.pitch - je.width), d = Math.max(40, Math.ceil(o.length * r * 0.6) + 24);
  if (n.laneNames === "wrap") {
    const { label: g, counter: y } = Va(t.x, t.y, d, i, bi(r), ud(e, n, i));
    return { label: g, value: y };
  }
  const { label: c, counter: f } = ns(t.x, t.y, d, i, bi(r), Xa(e));
  return { label: c, value: f };
}
const cd = je.top - 6 - 4;
function ud(e, t, n) {
  const r = t.laneFontSize ?? (t.fontSize ?? Nt.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((d) => el(d.label, r, o))));
  return i > 1 ? Math.min(cd, Math.ceil(i * r * 1.3 + 10)) : It;
}
const fd = 4;
function hd(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: d } = je, c = t.origin ?? { x: 0, y: 0 }, f = !!e.lanes[0].station, { places: g } = tt(e, t), y = t.style ?? {}, b = y.textColor ?? Nt.fontColor, S = y.borderColor ?? Nt.borderColor, P = y.borderWidth ?? Nt.borderWidth, I = y.cornerRadius ?? 0, C = y.fontSize ?? Nt.fontSize, N = y.laneFontSize ?? C + 2, L = y.captionFontSize ?? Math.max(11, C - 1), l = f ? 0 : js(t.layout), x = _r(e), A = [], O = /* @__PURE__ */ new Map(), M = Object.fromEntries(Object.entries({
    backgroundColor: y.backgroundColor,
    textColor: y.textColor,
    fontFamily: y.fontFamily,
    borderColor: y.borderColor,
    borderWidth: y.borderWidth,
    cornerRadius: y.cornerRadius
  }).filter(([, $]) => $ !== void 0));
  M.backgroundColor && !M.borderColor && (M.borderColor = es(M.backgroundColor) ?? ki.borderColor);
  const D = ($) => {
    const _ = { options: {
      shapeHint: "rectangle",
      vectorPath: ut($.width, $.height, I),
      foregroundColor: b,
      borderColor: S,
      borderWidth: P,
      ...y.fontFamily ? { fontFamily: y.fontFamily } : {},
      ...$
    }, relationships: { associations: [] } };
    return A.push(_), _;
  };
  if (e.lanes.forEach(($, _) => {
    const J = g[_], ee = c.x + J.x, G = c.y + J.y, q = $.station?.image, Y = f ? n : J.width, Ne = f ? r : Y - (n - r);
    D({
      id: Zt($.id),
      text: "",
      name: $.label,
      xPos: ee + 2,
      yPos: G,
      width: Y - 4,
      height: J.height,
      vectorPath: ut(Y - 4, J.height, I ? I + 2 : 0),
      backgroundColor: f ? "#fcf9ed" : Ui(et[_ % et.length], 0.6),
      borderColor: f ? "#a8b5aa" : Ui(et[_ % et.length], 0.1),
      borderWidth: 1,
      ...f ? { borderStyle: "dashed" } : {}
    });
    const Me = f ? null : qs(e, J, y), Re = Me?.label ?? { x: ee + 8 - c.x, y: G + 6 - c.y, width: Ne, height: 58 }, Te = f && e.truth ? re().pipelineCaption(e, $.id) : "", V = !!y.lesson && !!Te, Z = Do(Te && !V ? $.label + `
` + Te : $.label, N, Re.width - 16, Re.height - 8);
    D({
      id: Xt($.id),
      text: Z.text,
      name: $.label,
      xPos: c.x + Re.x,
      yPos: c.y + Re.y,
      width: Re.width,
      height: Re.height,
      backgroundColor: et[_ % et.length],
      fontSize: Z.fontSize
    });
    const Ce = f ? V ? Te : "" : $s(e, $.id), oe = Math.ceil(L * 1.3 * fd + 12), se = V ? Qn(Te, L, n - 20, oe - 8) : L, ue = V ? { x: ee + 2 - c.x, y: G + J.height + 10 - c.y, width: n - 4, height: oe } : Me?.value ?? { x: ee + 8 - c.x, y: G + 68 - c.y, width: Ne, height: 22 };
    D({
      id: br($.id),
      text: Ce,
      name: $.label,
      xPos: c.x + ue.x,
      yPos: c.y + ue.y,
      width: ue.width,
      height: ue.height,
      vectorPath: ut(ue.width, ue.height, f ? 0 : Math.round(ue.height / 2)),
      backgroundColor: f ? "transparent" : od(e, $.id) ? et[_ % et.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: se
    }), q && A.push({ options: {
      id: uo($.id),
      name: q.alt,
      text: "",
      xPos: ee + 8,
      yPos: G + d,
      width: r,
      height: zs,
      shapeHint: "rectangle",
      image: q.src,
      borderWidth: 0
    }, relationships: { associations: [] } });
    let nt = 0;
    e.cards.filter((Le) => Le.laneId === $.id).forEach((Le, be) => {
      const Ee = Ms(e, Le), Ot = l > i && x.has(Le.id), Ue = f ? r - 20 : Ne, Qe = f ? i - 6 : Ot ? l : i, me = nt;
      Ot && (nt += l - i);
      const Ie = f && !Le.free, qe = !Ie && !Le.look && !y.card && !y.plainCards ? { ...ki, ...M } : y.card, Be = Ie ? {} : { ...qe, ...Le.look }, qt = Ie ? I : qe?.cornerRadius ?? I, De = Ie || Le.look ? void 0 : qe?.effect;
      O.set(ft(Le.id), qt), D({
        id: ft(Le.id),
        text: Ee,
        name: Le.label,
        xPos: ee + (f ? 18 : 8),
        yPos: G + d + (q ? vr : 0) + be * o + me,
        width: Ue,
        height: Qe,
        ...qt !== I ? { vectorPath: ut(Ue, Qe, qt) } : {},
        backgroundColor: Ie ? "#ffda75" : Be.backgroundColor ?? y.backgroundColor ?? Nt.backgroundColor,
        ...Be.textColor ? { foregroundColor: Be.textColor } : {},
        ...Be.fontFamily ? { fontFamily: Be.fontFamily } : {},
        ...Be.borderColor ? { borderColor: Be.borderColor } : {},
        ...Be.borderWidth !== void 0 ? { borderWidth: Be.borderWidth } : {},
        ...De ? { filters: { vect: De } } : {},
        // a roomy write card keeps its words off its edges, as a page has margins
        ...Ot ? { textInset: { left: 0.025, right: 0.025, top: 18 / Qe, bottom: 12 / Qe } } : {},
        fontSize: Qn(Ee, Be.fontSize ?? C, Ue - 16, Qe - 8)
      });
    });
  }), e.appearance) for (const { options: $ } of A) {
    const _ = ga(e.appearance, $.id, {
      fill: $.backgroundColor,
      line: $.borderColor,
      lineWidth: $.borderWidth,
      fontSize: $.fontSize,
      height: $.height
    });
    if (_.height !== $.height && ($.vectorPath = ut($.width, _.height, O.get($.id) ?? y.card?.cornerRadius ?? I), _.fontSize = Qn(String($.text ?? ""), _.fontSize ?? C, $.width - 16, _.height - 8)), /^lane-/.test($.id) && _.fontSize !== $.fontSize && _.fontSize) {
      const J = Do(String($.name ?? $.text ?? ""), _.fontSize, $.width - 16, $.height - 8);
      _.fontSize = J.fontSize, $.text = J.text;
    }
    Object.assign(
      $,
      { backgroundColor: _.fill, borderColor: _.line, borderWidth: _.lineWidth, fontSize: _.fontSize, height: _.height },
      _.weight && { fontWeight: _.weight },
      _.ink && { foregroundColor: _.ink }
    );
  }
  if (y.lesson) for (const { options: $ } of A) {
    const _ = $.id;
    if (/^column-/.test(_) && e.quiz?.tray === _.slice(7) && !e.cards.some((ee) => ee.laneId === e.quiz.tray) && Object.assign($, { borderStyle: "dashed", backgroundColor: "transparent" }), !/^(lane|caption)-/.test(_)) continue;
    if (f && /^caption-/.test(_)) {
      const ee = di(e.appearance, "lane-" + _.slice(8), { fill: "transparent" });
      String($.text ?? "").trim() && Object.assign($, { backgroundColor: "transparent", borderWidth: 0, textYAlign: "top" }, ee.ink && { foregroundColor: ee.ink });
      continue;
    }
    const J = di(e.appearance, _, { fill: $.backgroundColor, line: $.borderColor, lineWidth: $.borderWidth, fontSize: $.fontSize }, String($.text ?? ""));
    if (f && /^lane-/.test(_)) J.fontSize = $.fontSize;
    else if (/^lane-/.test(_) && J.fontSize && J.fontSize !== $.fontSize) {
      const ee = Do(String($.name ?? $.text ?? ""), J.fontSize, $.width - 16, $.height - 8);
      J.fontSize = ee.fontSize, $.text = ee.text;
    }
    Object.assign(
      $,
      { backgroundColor: J.fill, borderColor: J.line, borderWidth: J.lineWidth, fontSize: J.fontSize },
      J.weight && { fontWeight: J.weight },
      J.ink && { foregroundColor: J.ink },
      /^lane-/.test(_) && y.headerFontFamily && { fontFamily: y.headerFontFamily }
    );
  }
  if (f && e.truth?.t === "slots") {
    const $ = re().pipelineMarks(e);
    for (const { options: _ } of A) {
      const J = /^card-/.test(_.id) ? _.id.slice(5) : null;
      if (!J || $[J] === void 0) continue;
      const ee = $[J] ? lo.right : lo.wrong, G = ee.icon + " " + String(_.text ?? "");
      Object.assign(_, {
        borderColor: ee.borderColor,
        borderWidth: ee.borderWidth,
        text: G,
        fontSize: Qn(G, _.fontSize, _.width - 16, _.height - 8)
      });
    }
  }
  for (const { options: $ } of A) /^caption-/.test($.id) && !String($.text ?? "").trim() && ($.backgroundColor = "transparent");
  const H = new Map(A.map(($) => [$.options.id, $]));
  for (const $ of e.lanes)
    $.station && (H.get(Zt($.id)).relationships.associations = $.station.next.map((_) => ({
      id: $.id + "-to-" + _,
      parentId: Zt($.id),
      childId: Zt(_),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const $ of e.cards)
      for (const _ of $.dependsOn ?? []) {
        const J = ft(_), ee = ft($.id);
        H.get(J).relationships.associations.push({
          id: `dependency-${_.length}-${_}-${$.id}`,
          parentId: J,
          childId: ee,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (_s(A, $n(t.scope)), t.beside) {
    const $ = new Set(t.beside), _ = new Set(A.map((G) => G.options.id)), J = /* @__PURE__ */ new Map();
    for (const G of [..._]) {
      if (!$.has(G)) continue;
      const q = Ws(G, (Y) => $.has(Y) || _.has(Y));
      _.add(q), J.set(G, q);
    }
    const ee = (G) => J.get(G) ?? G;
    for (const G of A) {
      G.options.id = ee(G.options.id);
      for (const q of G.relationships.associations)
        q.parentId = ee(q.parentId), q.childId = ee(q.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: A };
}
function $c(e, t, n = {}) {
  return e.behaviour ? ze().note(e, t, n) : null;
}
function pd(e, t) {
  const n = le(e), r = $n(t?.scope);
  if (t?.native) return hd(n, t);
  const { width: o, row: i, height: d, top: c } = je, f = [];
  function g(I, C, N, L, l, x) {
    f.push({ options: {
      id: I,
      text: C,
      name: C,
      xPos: N,
      yPos: L,
      width: o,
      height: l,
      shapeHint: "rectangle",
      backgroundColor: x,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: y } = Ns(n), b = 152, S = b + 12, P = n.lanes.some((I) => I.station?.image);
  n.lanes.forEach((I, C) => {
    const N = y[C].x, L = y[C].y + (P ? (I.station?.row ?? 0) * S : 0), l = I.station?.image, x = n.kind === "release-plan" ? I.label + `
` + (I.capacity ? Wt(n, I.id) + " / " + I.capacity + " points" : Wt(n, I.id) + " points") : I.label;
    g(Xt(I.id), x, N, L, c - 12, et[C % et.length]), l && f.push({ options: {
      id: uo(I.id),
      name: l.alt,
      text: "",
      xPos: N,
      yPos: L + c,
      width: o,
      height: b,
      shapeHint: "rectangle",
      image: l.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((A) => A.laneId === I.id).forEach((A, O) => g(ft(A.id), Ms(n, A), N, L + c + (l ? S : 0) + O * i, d, "#fffdf6"));
  });
  for (const I of n.lanes) {
    if (!I.station) continue;
    const C = f.find((N) => N.options.id === Xt(I.id));
    C.relationships.associations = I.station.next.map((N) => ({ id: I.id + "-to-" + N, parentId: C.options.id, childId: Xt(N), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), C.options.text = I.label + `
` + I.station.outcome, C.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const I = new Map(f.map((C) => [C.options.id, C]));
    for (const C of n.cards)
      for (const N of C.dependsOn ?? []) {
        const L = ft(N), l = ft(C.id);
        I.get(L).relationships.associations.push({
          id: `dependency-${N.length}-${N}-${C.id}`,
          parentId: L,
          childId: l,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return _s(f, r), { options: { name: n.title }, shareId: "", nodes: f };
}
function md(e, t = {}, n) {
  const r = le(e), o = t.narrow ? void 0 : t.width;
  if (pe(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: c, height: f } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(c, o ?? 0), height: f };
  }
  const { width: i, height: d } = tt(r, {});
  return { width: Math.max($r * je.pitch, i), height: d };
}
function wd(e, t, n = 1, r = 32) {
  let o = e.x;
  const i = t.filter((d) => [d.x, d.y, d.width, d.height].every(Number.isFinite));
  for (let d = 0; d <= i.length; d++) {
    const c = i.find((f) => o < f.x + f.width + r && o + e.width > f.x - r && e.y < f.y + f.height + r && e.y + e.height > f.y - r);
    if (!c) break;
    o = n > 0 ? c.x + c.width + r : c.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const Pc = {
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
}, xr = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], Wr = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function Nc() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: xr.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: xr.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
  };
}
function Rc() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...Wr.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
    cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function jt(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...Wr.map((r) => r.id)];
  if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => xr.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return t;
}
function gd(e, t, n) {
  const r = jt(e), o = e.cards.find((d) => d.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const d = e.cards.find((c) => c.laneId === n);
    if (d) {
      if (!ho(e, d).some((c) => c.id === "interviews")) return null;
      i = wr(e, d.id, "interviews");
    }
  }
  return ho(i, o).some((d) => d.id === n) ? wr(i, t, n) : null;
}
function yd(e, t) {
  if (jt(e) !== "experiment-budget") return null;
  const n = Wr.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  kl as CHROME_CHIPS_MAX_SCALE,
  On as CHROME_MAX_SCALE,
  ki as DEFAULT_CARD_LOOK,
  Nt as DEFAULT_NOTE_STYLE,
  yl as DRAFT_TAG,
  Qa as H,
  It as L,
  fd as LESSON_CAPTION_LINES,
  oc as PLAIN_CARD_FILL,
  Ji as WORKSHOP_BOARD_KINDS,
  Zn as WorkshopReferenceError,
  Qd as a,
  Hi as addWorkshopBranch,
  id as addWorkshopCard,
  rd as addWorkshopLane,
  Ld as appearanceChips,
  Od as appearanceEditsBetween,
  wa as appearanceKeys,
  ga as appearanceLook,
  Vt as appearancePalette,
  to as appearanceQuadrants,
  Fd as applyPlacements,
  Ye as applyWorkshopEdits,
  yc as attachWorkshop,
  ho as availableLanes,
  Fa as axisAnswerCards,
  kc as axisFraction,
  Jd as b,
  $c as behaviourNote,
  yt as blend,
  Li as boardBadgeShapes,
  dr as boardChromeBox,
  bl as boardChromeLabel,
  ls as boardChromeLayout,
  Oi as boardChromeShapes,
  wc as boardChromeStyles,
  Lr as boardLegend,
  Ir as boardPalette,
  Pl as businessBoardKinds,
  pe as businessKind,
  _t as c,
  rl as canHangPanel,
  es as cardEdge,
  Wr as channels,
  _a as checkWorkshopReplacement,
  ge as chromeInk,
  lr as chromeScaleAt,
  Xn as chromeTagScaleAt,
  no as contrast,
  Ia as countWord,
  ul as createBoardLayer,
  Rc as createBudgetWorkshop,
  Nc as createInterviewWorkshop,
  Lc as createLaneWorkshop,
  Mc as createWorkshopMap,
  xt as d,
  xc as decodeWorkshopFragment,
  cc as describeFocusDarkroom,
  Rd as describeWorkshopEdits,
  rc as e,
  vc as encodeWorkshopFragment,
  Do as f,
  Yi as freeOfPaths,
  Wd as g,
  Ud as gradeQuiz,
  Vd as gradeResponse,
  fe as h,
  Ad as handoffSummary,
  ac as hangGalleryPanel,
  zd as i,
  Pc as industrialWorkshop,
  dc as initialFocusDarkroom,
  xr as interviews,
  Oa as isPipeline,
  La as isRuleEdit,
  tr as j,
  Kt as k,
  Xa as l,
  et as laneColors,
  _d as laterQuestionTypes,
  Yt as layerInk,
  Ca as learnModelLoaded,
  il as learnRuleLimits,
  di as lessonLook,
  Rt as listed,
  Fn as listeningRoom,
  Cd as listeningRoomCaption,
  Zo as luminance,
  Gd as m,
  Yd as markQuizResults,
  Cn as maxCardWeight,
  bs as maxWorkshopCards,
  en as maxWorkshopLines,
  $e as mix,
  ic as moonGallery,
  wr as moveWorkshopCard,
  Nd as n,
  Pd as named,
  En as nextWorkshopId,
  Tc as nightTransfer,
  lc as normalizeFocusDarkroom,
  Sd as normalizeListeningRoom,
  sc as normalizeMoonGallery,
  vd as normalizeOfflineHandoff,
  nr as o,
  bd as offlineHandoff,
  pi as pipelineLimits,
  gd as planStartupMove,
  Aa as pointing,
  rs as printFields,
  Ba as quizAnswerRule,
  kt as quizLimits,
  lo as quizMarkLook,
  Wa as quizQuestionTypes,
  jd as quizResponseTags,
  Kd as quizScoreText,
  Hd as quizStageBoard,
  tl as r,
  qd as readAnswerQuestions,
  ma as readAppearance,
  $l as readCallout,
  Da as readPlacements,
  qa as readQuiz,
  Dd as readQuizKey,
  Bd as readQuizKeyEntry,
  Xd as readResponse,
  Zd as readResponseKeyEntry,
  fc as readRevealBody,
  Xi as readTally,
  tc as readTallyShow,
  hc as readWriteBody,
  oo as readableOn,
  gc as registerRuleControls,
  $d as registerRulebook,
  Td as registerWorkshopRules,
  Wt as releaseLoad,
  Md as releasePlan,
  Jt as renderLayerShapes,
  Id as resolveHandoff,
  ql as resolveWorkshopSignals,
  za as responseQuestionTypes,
  uc as revealAfters,
  vi as revealRule,
  pc as revealRuleSentence,
  xd as reviewHandoff,
  ut as roundedBox,
  ze as rulebook,
  va as rulebookLoaded,
  R as said,
  jt as startupExperienceKind,
  Vi as tallyAnswered,
  ec as tallyAses,
  Ka as tallyCaption,
  Ua as tallyCounts,
  Ga as tallyRule,
  nc as tallyRuleSentence,
  Ha as tallyShows,
  Ar as unquoted,
  le as validateWorkshop,
  yi as w,
  ya as withAppearance,
  so as workshopBoardKind,
  $n as workshopBoardScope,
  yd as workshopBudgetResult,
  St as workshopCandidate,
  Bi as workshopCardAsNote,
  Vn as workshopCardAsNoteRefusal,
  go as workshopCardLabelOf,
  ed as workshopCardLines,
  ys as workshopCardLookOf,
  kr as workshopCardNoteText,
  qi as workshopCardNoteWords,
  Ms as workshopCardText,
  os as workshopCardWeight,
  zi as workshopDestinations,
  er as workshopEditKinds,
  Xo as workshopFinder,
  wd as workshopFreeSpot,
  Kl as workshopFreshOverride,
  Cc as workshopHardLimit,
  Ic as workshopHasMarks,
  Wi as workshopKeepsLink,
  mr as workshopKeepsPicture,
  $s as workshopLaneCaption,
  od as workshopLaneFull,
  qs as workshopLaneHeader,
  ht as workshopLaneHeld,
  Sc as workshopLaneOverridden,
  tt as workshopLanePlaces,
  bt as workshopLaneSpoken,
  rr as workshopLaneWeight,
  je as workshopLayout,
  nl as workshopLean,
  An as workshopLineRefusal,
  Qo as workshopLinesOf,
  td as workshopLinesSentence,
  zt as workshopNewCardName,
  Es as workshopNewLine,
  de as workshopNodeIds,
  In as workshopNoteCandidate,
  ms as workshopNoteIdOf,
  Pt as workshopNoteRefusal,
  Mn as workshopOverrideCandidate,
  gr as workshopOverrideLine,
  Yl as workshopOverrideMark,
  Ac as workshopOverrideUndone,
  Ns as workshopPositions,
  Er as workshopPresentationLanes,
  bc as workshopPresentationScenes,
  Ea as workshopReferences,
  ct as workshopRefusal,
  Ut as workshopRenamedLines,
  md as workshopReserve,
  mi as workshopRuleSchema,
  Ge as workshopRules,
  Ed as workshopRulesLoaded,
  Ec as workshopScopedId,
  Gl as workshopShedMark,
  Oc as workshopStampOverrides,
  Ws as workshopStandInId,
  Ql as workshopTakesLines,
  Jo as workshopTakesNotes,
  pd as workshopToSlate,
  ol as workshopWeightOf,
  eo as workshopWithLine,
  nd as workshopWithoutCardLines,
  Di as workshopWithoutLine,
  mc as writeRuleSentence,
  Kn as writeRules,
  xi as writtenText
};
