import { N as Wo, D as Nt } from "./NoteDefaults-BjVBa8YH.mjs";
const pd = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function md(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: s, fallback: c } = e, l = (h) => typeof h == "string" && h.trim().length > 0 && h.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(h);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !l(i) || !l(s) || !l(c) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: s.trim(), fallback: c.trim() };
}
function wd(e) {
  return { ...e, stage: "review", choice: null };
}
function gd(e, t) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: t } : e;
}
function yd(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const Qn = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function kd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, mix: r, leftLabel: o, rightLabel: i } = e, s = (c) => typeof c == "string" && c.trim().length > 0 && c.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(c);
  return t !== "listening-room" || n !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !s(o) || !s(i) ? null : { kind: t, version: n, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function bd({ mix: e, leftLabel: t, rightLabel: n }) {
  return e < 0.32 ? t === Qn.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === Qn.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === Qn.leftLabel && n === Qn.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
}
const Xt = {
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
}, ro = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, Ea = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function $a(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(Ea))
    if (n[o] !== void 0) {
      if (!i.includes(n[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = n[o];
    }
  if (n.palette !== void 0 && n.palette !== null) {
    const o = n.palette;
    if (!o || typeof o != "object" || Array.isArray(o)) throw new Error("A board’s palette is its ink, paper and accent.");
    const i = Object.keys(o).find((s) => !["ink", "paper", "accent"].includes(s));
    if (i) throw new Error("A board’s palette does not take " + i + ".");
    for (const s of ["ink", "paper", "accent"]) if (!On(o[s])) throw new Error("A board’s palette gives its ink, paper and accent as #rrggbb.");
    r.palette = { ink: o.ink.toLowerCase(), paper: o.paper.toLowerCase(), accent: o.accent.toLowerCase() };
  }
  if (n.lines !== void 0 && typeof n.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (n.lines && (r.lines = !0), n.colors !== void 0) {
    if (!n.colors || typeof n.colors != "object" || Array.isArray(n.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, s] of Object.entries(n.colors))
      if (t.includes(i)) {
        if (typeof s != "string" || !Xt[s]) throw new Error("Use a color such as " + Object.keys(Xt).slice(0, 4).join(", ") + ".");
        o[i] = s;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function Na(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(ro) : []];
}
const On = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function bt(e, t) {
  if (!On(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Ne(e, t, n) {
  if (!On(e) || !On(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function Vo(e) {
  if (!On(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function Xo(e, t) {
  const [n, r] = [Vo(e), Vo(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function fi(e, ...t) {
  return t.reduce((n, r) => Xo(r, e) > Xo(n, e) ? r : n, t[0]);
}
function Vi(e) {
  const t = Vo(e.paper) < 0.18, n = t ? Ne(e.paper, e.ink, 0.06) : Ne(e.paper, e.accent, 0.05), r = t ? Ne(e.paper, e.ink, 0.15) : Ne(e.paper, e.accent, 0.15), o = t ? Ne(e.ink, "#ffffff", 0.35) : Ne(e.paper, "#ffffff", 0.75), i = (s) => {
    const c = fi(s, e.ink, e.paper);
    return Xo(c, s) >= 4.5 ? c : fi(s, "#111111", "#ffffff");
  };
  return {
    dark: t,
    column: n,
    columnLine: t ? Ne(e.paper, e.ink, 0.2) : Ne(e.paper, e.accent, 0.3),
    header: r,
    headerInk: i(r),
    headerLine: t ? Ne(e.paper, e.ink, 0.3) : Ne(e.paper, e.accent, 0.4),
    counter: e.accent,
    counterInk: i(e.accent),
    card: o,
    cardInk: i(o),
    cardLine: Ne(o, e.accent, 0.55),
    title: i(e.paper),
    chip: Ne(e.paper, e.ink, t ? 0.14 : 0.08),
    chipInk: i(Ne(e.paper, e.ink, t ? 0.14 : 0.08)),
    kicker: e.accent,
    kickerInk: i(e.accent),
    badge: Ne(e.paper, e.ink, t ? 0.18 : 0.04),
    badgeInk: i(Ne(e.paper, e.ink, t ? 0.18 : 0.04)),
    badgeLine: Ne(e.paper, e.accent, 0.5)
  };
}
function Pa(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, s] = r, c = { ...n };
  if (o.palette) {
    const h = Vi(o.palette);
    return i === "column" ? Object.assign(c, { fill: h.column, line: h.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(c, { fill: h.header, ink: h.headerInk, line: h.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(s) ? Object.assign(c, { fill: h.counter, ink: h.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(c, { ink: h.title }) : i === "card" && Object.assign(c, { fill: h.card, ink: h.cardInk, line: h.cardLine }), i === "lane" && o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3))), i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
  }
  const l = o.colors?.[s] && Xt[o.colors[s]];
  return i === "column" ? (l ? (c.fill = bt(l, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), c.line = bt(l, -0.25)) : o.fill && (c.fill = bt(c.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (c.lineWidth = 3, c.line = bt(c.line ?? c.fill, -0.45)), o.borders === "subtle" && (c.lineWidth = 1, c.line = bt(c.line, 0.6)), o.lines && (c.lineWidth = Math.max(2, c.lineWidth ?? 1), c.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(s) ? (l && i === "lane" && (c.fill = l), o.headers === "strong" && (c.weight = "bold", i === "lane" && (c.fill = bt(c.fill, -0.12), c.lineWidth = 2, c.line = bt(c.fill, -0.4))), o.headers === "subtle" && i === "lane" && (c.fill = bt(c.fill, 0.5), c.lineWidth = 0), o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3)))) : i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
}
const hi = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function Ra(e, t, n) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
  t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
  const i = [];
  for (const y of Object.keys(hi)) {
    const M = o[y];
    M !== void 0 && (i.push(hi[y][String(M)]), M === "normal" || M === !1 ? delete r[y] : r[y] = M);
  }
  const s = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete s[n.key], i.push(n.label + " in its own color")) : (s[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(s).length || delete r.colors;
  const c = JSON.stringify(e.appearance ?? {}), l = Object.keys(r).length ? r : void 0, h = JSON.stringify(l ?? {}) !== c, w = { ...e, appearance: l };
  l || delete w.appearance;
  const g = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: w, changed: h, said: h ? "The board now has " + g + "." : "The board already has " + g + "." };
}
function vd(e, t) {
  const n = e.appearance ?? {}, r = t.appearance ?? {}, o = {};
  for (const s of ["borders", "headers", "headerSize", "fill", "density"]) n[s] !== r[s] && (o[s] = r[s] ?? "normal");
  !!n.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const s of /* @__PURE__ */ new Set([...Object.keys(n.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    n.colors?.[s] !== r.colors?.[s] && i.push({ kind: "set_appearance", lane: { id: s }, color: r.colors?.[s] ?? "none" });
  return i;
}
function xd(e, t) {
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (s, c, l, h, w) => ({ id: "look:" + s, label: c, on: l, said: h + ". " + c + " now.", edit: { kind: "set_appearance", ...w } }), i = Object.keys(Xt);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((s) => {
      const c = e.lanes.find((w) => w.id === s)?.label ?? ro[s], l = n.colors?.[s], h = i[i.indexOf(l) + 1];
      return c && (e.nest?.layout !== "matrix" || ro[s]) ? [{
        key: s,
        now: l ?? null,
        swatch: l ? Xt[l] : "#ffffff",
        sentence: c + ": " + (l ?? "own color"),
        said: c + " in " + (h ?? "its own color") + ". Now " + (l ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: s }, color: h ?? "none" }
      }] : [];
    })
  };
}
function jt(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? r.points ?? 1 : 0), 0);
}
function _a(e) {
  const t = new Map(e.cards.map((s) => [s.id, s])), n = new Map(e.lanes.map((s, c) => [s.id, c])), r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function i(s) {
    if (!r.has(s.id)) {
      if (o.has(s.id)) throw new Error("Release dependencies must be acyclic.");
      o.add(s.id);
      for (const c of s.dependsOn ?? []) {
        const l = t.get(c);
        if (!l) throw new Error("A release dependency refers to an unknown feature.");
        if (n.get(l.laneId) > n.get(s.laneId))
          throw new Error("Schedule each dependency in the same window as its feature or earlier.");
        i(l);
      }
      o.delete(s.id), r.add(s.id);
    }
  }
  for (const s of e.cards) i(s);
  for (const s of e.lanes) {
    if (s.station) throw new Error("Release windows cannot also be map stations.");
    if (jt(e, s.id) > (s.capacity ?? 1 / 0)) throw new Error(`Release "${s.label}" exceeds its point budget.`);
  }
}
function Nn(e, t, n) {
  if (n === t.laneId) return e;
  const r = new Map(e.lanes.map((g, y) => [g.id, y])), o = r.get(n);
  if (o === void 0) return null;
  const i = o < r.get(t.laneId), s = /* @__PURE__ */ new Set([t.id]), c = [t];
  for (; c.length; ) {
    const g = c.pop();
    for (const y of e.cards) {
      if (s.has(y.id)) continue;
      const M = r.get(y.laneId);
      (i ? M > o && g.dependsOn?.includes(y.id) : M < o && y.dependsOn?.includes(g.id)) && (s.add(y.id), c.push(y));
    }
  }
  if (e.cards.filter((g) => s.has(g.id)).some((g) => g.allowedLaneIds && !g.allowedLaneIds.includes(n))) return null;
  const h = { ...e, cards: e.cards.map((g) => s.has(g.id) ? { ...g, laneId: n } : g) }, w = e.lanes[o].capacity;
  return w !== void 0 && jt(h, n) > w ? null : h;
}
const Ad = {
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
}, wo = /* @__PURE__ */ new Map(), ja = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet" };
function Id(e) {
  wo.set(e.kind, e);
}
function Sd(e) {
  return typeof e == "string" && wo.has(e);
}
function qt(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? wo.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function ze(e) {
  const t = wo.get(e);
  if (!t) throw new Error(`The ${ja[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
let io = null;
function Od(e) {
  io = e;
}
function qa() {
  return io !== null;
}
function _e() {
  if (!io) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return io;
}
const j = (e) => "“" + e.replace(/[“”]/g, '"') + "”", Pt = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], pi = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Sr = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Or = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), Cd = (e) => Sr(Or(e)), za = [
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
], Wa = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : za.indexOf(e.toLowerCase()), Da = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function Xi(e, t) {
  const n = /* @__PURE__ */ new Set(), r = (o) => {
    const i = Sr(o);
    i && n.add(i);
  };
  r(e), r(Or(e));
  for (const o of [...n]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...n]) r(o.replace(new RegExp("^(?:" + t + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...n]) r(o.replace(new RegExp("\\s+(?:" + t + ")$", "i"), ""));
  return [...n];
}
const Do = "[^\\p{L}\\p{N}]", mi = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + pi(t) + "(?:$|" + Do + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + Do + ")" + pi(t) + "(?:$|" + Do + ")", "u").test(e)
], wi = ["first", "second", "third", "fourth", "fifth"];
function Fa(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + wi.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Sr(Or(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? wi.indexOf(o) : Wa(o) - 1;
  return e[i] ?? null;
}
function Fo(e, t, n, r, o) {
  const i = Xi(t, n);
  if (i.some((c) => Da.test(c))) {
    const c = r && e.find((l) => l.id === r);
    return c ? { item: c, rank: 0 } : { pointing: !0 };
  }
  for (const c of i) {
    if (!c.startsWith("@")) continue;
    const l = e.find((h) => h.id === c.slice(1));
    if (l) return { item: l, rank: 0 };
  }
  for (const [c, l] of mi.entries())
    for (const h of i) {
      const w = e.filter((g) => l(g.label.toLowerCase(), h.toLowerCase()));
      if (w.length === 1) return { item: w[0], rank: c };
      if (w.length > 1) return { several: w };
    }
  const s = o ? Fa(e, t, n) : null;
  return s ? { item: s, rank: mi.length } : {};
}
class eo extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function er(e, t, n, r, o = !1) {
  return { find: (l) => {
    const h = Fo(e, l, t, r, o);
    if (h.item) return h.item;
    const w = Xi(l, t), g = w[w.length - 1];
    if (h.pointing) throw new eo("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (h.several) {
      const M = [...new Set(h.several.map((x) => x.label))];
      throw new eo(M.length === 1 ? h.several.length + " " + n + "s are called " + j(M[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + j(g) + ": " + Pt(M.slice(0, 6).map(j)) + ". Use the whole name.", "ambiguous", h.several.map((x) => x.id));
    }
    const y = e.map((M) => M.label);
    throw new eo("There is no " + n + " called " + j(g) + " here." + (y.length && y.length <= 6 ? " The " + n + "s are " + Pt(y.map(j)) + "." : y.length ? "" : " There are no " + n + "s yet."), "unknown", e.map((M) => M.id));
  }, attempt: (l) => Fo(e, l, t, r, o).item ?? null, rank: (l) => Fo(e, l, t, r, o).rank ?? 1 / 0 };
}
const yn = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", Ba = (e) => typeof e == "string" && /^[0-9A-Za-z]{0,47}[1-9A-Za-z]$/.test(e);
function tr(e, t) {
  if (t !== null) {
    let o = 0;
    for (; (e[o] ?? "0") === t[o]; ) o++;
    if (o > 0) return t.slice(0, o) + tr(e.slice(o), t.slice(o));
  }
  const n = e ? yn.indexOf(e[0]) : 0, r = t !== null ? yn.indexOf(t[0]) : yn.length;
  return r - n > 1 ? yn[Math.round((n + r) / 2)] : t && t.length > 1 ? t.slice(0, 1) : yn[n] + tr(e.slice(1), null);
}
function es(e, t) {
  if (e && t && e >= t) throw new Error("Order keys out of order.");
  return tr(e ?? "", t ?? null);
}
const ts = (e, t) => (e.order ?? "") < (t.order ?? "") ? -1 : (e.order ?? "") > (t.order ?? "") ? 1 : e.id < t.id ? -1 : e.id > t.id ? 1 : 0;
function Ha(e) {
  const t = [];
  for (let n = 0; n < e; n++) t.push(es(t[n - 1] ?? null, null));
  return t;
}
const nr = Object.freeze({ items: 12, top: 12, minClass: 3 }), so = Object.freeze({ slots: 6, columns: 6, pieces: 10, caption: 160 }), he = (e) => {
  throw new Error(e);
};
function Ga(e, t, n) {
  (!e || typeof e != "object" || Array.isArray(e)) && he("A ranking says which column it orders.");
  const r = e, o = Object.keys(r).find((s) => s !== "lane" && s !== "top");
  o && he("A ranking does not take " + o + "."), (typeof r.lane != "string" || !t.includes(r.lane)) && he("A ranking orders one of the board’s own columns."), r.lane === n && he("Cards start in the tray, so the tray is not the ranking.");
  const i = { lane: r.lane };
  return r.top !== void 0 && ((typeof r.top != "number" || !Number.isInteger(r.top) || r.top < 1 || r.top > nr.top) && he("A ranking counts its top 1 to " + nr.top + "."), i.top = r.top), i;
}
function Ua(e) {
  return Ba(e) ? e : he("A card’s place is a short key.");
}
function ht(e) {
  return e.rank ? e.cards.filter((t) => t.laneId === e.rank.lane).sort(ts).map((t) => t.id) : [];
}
function ao(e, t, n) {
  const r = e.rank ?? he("This board is not a ranking."), o = e.cards.find((y) => y.id === t) ?? he("That card is not on this board."), i = ht(e), s = i.filter((y) => y !== t), c = Math.max(0, Math.min(s.length, Math.floor(n)));
  if (o.laneId === r.lane && i.indexOf(t) === c && o.order) return e;
  const l = new Map(e.cards.map((y) => [y.id, y])), h = /* @__PURE__ */ new Map();
  if (s.some((y) => !l.get(y).order)) Ha(s.length).forEach((y, M) => h.set(s[M], y));
  else for (const y of s) h.set(y, l.get(y).order);
  const w = es(c > 0 ? h.get(s[c - 1]) : null, c < s.length ? h.get(s[c]) : null);
  h.set(t, w);
  const g = e.cards.map((y) => h.has(y.id) ? { ...y, laneId: r.lane, order: h.get(y.id) } : y);
  return { ...e, cards: Ka(g, r.lane) };
}
function Qa(e, t, n) {
  return { ...e, cards: e.cards.map((r) => {
    if (r.id !== t) return r;
    const { order: o, ...i } = r;
    return { ...i, laneId: n };
  }) };
}
function Ka(e, t) {
  return [...e.filter((n) => n.laneId !== t), ...e.filter((n) => n.laneId === t).sort(ts)];
}
function Ya(e, t, n) {
  return Math.max(0, Math.min(n, Math.round(e / Math.max(1, t))));
}
function Ja(e, t, n) {
  if (!e.rank || t.laneId !== e.rank.lane) return n;
  const r = ht(e), o = r.indexOf(t.id), i = String(o + 1) + ". ", s = Va(e, t.id, r);
  return i + n + (s ? `
` + s : "");
}
function Za(e, t, n, r) {
  if (!e.rank) return null;
  const o = e.cards.filter((c) => c.laneId === t).length;
  if (t !== e.rank.lane) return r ? o + (o === 1 ? " card" : " cards") : String(o);
  const i = ns(e).length ? e.tally?.n ?? 0 : 0, s = n !== void 0 ? o + (r ? " of " : " / ") + n : String(o);
  return i ? r ? s + " ranked; the class order is from " + i + " answers" : "class of " + i : r ? s + " ranked" : s;
}
function Va(e, t, n = ht(e)) {
  const r = ns(e);
  if (!r.length) return "";
  const o = n.indexOf(t), i = r.indexOf(t);
  if (o < 0 || i < 0) return "";
  const s = o - i;
  return "Class: " + el(i + 1) + (s === 0 ? " (same)" : s > 0 ? " (▲" + s + ")" : " (▼" + -s + ")");
}
function ns(e) {
  const t = e.tally;
  if (!e.rank || t?.as !== "rank" || !t.points) return [];
  const n = e.behaviour?.rules.find((s) => s.kind === "tally" && s.on);
  if (!n) return [];
  const r = t.viewer === "host";
  if (n.show === "host" && !r) return [];
  if ((t.n ?? 0) < nr.minClass) return [];
  if (n.show === "after-answer" && !r && !Xa(e)) return [];
  const o = t.points;
  return e.cards.filter((s) => o[s.id] !== void 0).map((s) => s.id).map((s, c) => ({ id: s, i: c, p: o[s] })).sort((s, c) => c.p - s.p || s.i - c.i).map((s) => s.id);
}
function Xa(e) {
  if (!e.rank) return !1;
  if (e.quiz?.mode === "graded") return e.truth?.t === "order";
  const t = e.quiz ? new Set(e.quiz.questions.flatMap((n) => n.cards)).size : e.cards.length;
  return ht(e).length >= Math.min(t, e.rank.top ?? t);
}
const el = (e) => e + (e % 10 === 1 && e % 100 !== 11 ? "st" : e % 10 === 2 && e % 100 !== 12 ? "nd" : e % 10 === 3 && e % 100 !== 13 ? "rd" : "th");
function os(e) {
  return !!(e.quiz && e.lanes.some((t) => t.station));
}
function tl(e) {
  if (!os(e)) return [];
  const t = new Set(e.quiz.questions.flatMap((n) => n.lanes));
  return e.lanes.filter((n) => t.has(n.id)).map((n) => n.id);
}
function rs(e, t) {
  return !!t.free || os(e) && e.quiz.questions.some((n) => n.cards.includes(t.id));
}
function nl(e, t) {
  const n = e.truth;
  return !n || n.t !== "slots" || !tl(e).includes(t) ? "" : n.captions?.[t] ?? "";
}
function ol(e, t) {
  (!e || typeof e != "object" || Array.isArray(e)) && he("The truth is an object.");
  const n = e, r = new Set(t.cards.map((s) => s.id)), o = new Set(t.lanes.map((s) => s.id)), i = (s, c) => s && typeof s == "object" && !Array.isArray(s) ? Object.entries(s) : he(c);
  if (n.t === "parents") {
    const s = {};
    for (const [c, l] of i(n.parent, "A tree’s truth puts each card under a card on the board."))
      (!r.has(c) || l !== null && (typeof l != "string" || !r.has(l))) && he("A tree’s truth puts each card under a card on the board."), s[c] = l;
    return { t: "parents", parent: s };
  }
  if (n.t === "order")
    return (!Array.isArray(n.order) || n.order.some((s) => typeof s != "string" || !r.has(s))) && he("A ranking’s truth lists cards on the board."), { t: "order", order: [...new Set(n.order)] };
  if (n.t === "values") {
    const s = {}, c = {};
    for (const [l, h] of i(n.at, "An axis’s truth gives cards their values."))
      (!r.has(l) || typeof h != "number" || !Number.isFinite(h)) && he("An axis’s truth gives cards their values."), s[l] = h;
    for (const [l, h] of i(n.close ?? {}, "An axis’s truth says how near each card came."))
      (!r.has(l) || h !== "full" && h !== "half" && h !== "off") && he("An axis’s truth says how near each card came."), c[l] = h;
    return { t: "values", at: s, close: c };
  }
  if (n.t === "slots") {
    const s = {};
    for (const [l, h] of i(n.slot, "A pipeline’s truth puts a card on each slot."))
      (!o.has(l) || typeof h != "string" || !r.has(h)) && he("A pipeline’s truth puts a card on each slot."), s[l] = h;
    const c = { t: "slots", slot: s };
    if (n.captions !== void 0) {
      c.captions = {};
      for (const [l, h] of i(n.captions, "A slot’s caption is plain words."))
        (!o.has(l) || typeof h != "string" || !h.trim() || h.length > so.caption || /[\u0000-\u001f<>]/.test(h)) && he("A slot’s caption is 1 to " + so.caption + " characters of plain words."), c.captions[l] = h.trim();
    }
    return c;
  }
  return he("The truth is a ranking’s order, a tree’s parents, an axis’s values or a pipeline’s slots.");
}
function rl(e, t) {
  const n = Object.keys(e).find((i) => !["as", "points", "n", "viewer"].includes(i));
  n && he("A ranking’s tally does not take " + n + "."), e.viewer !== void 0 && e.viewer !== "host" && he("A tally’s viewer is the host or left out."), (!e.points || typeof e.points != "object" || Array.isArray(e.points)) && he("A ranking’s tally gives each card its points.");
  const r = {};
  for (const [i, s] of Object.entries(e.points))
    t.includes(i) || he("A ranking’s tally names a card that is not on the board."), (typeof s != "number" || !Number.isInteger(s) || s < 0 || s > 1e9) && he("A ranking’s tally counts whole points."), r[i] = s;
  const o = e.n;
  return (typeof o != "number" || !Number.isInteger(o) || o < 0 || o > 1e9) && he("A ranking’s tally says how many answered."), { as: "rank", points: r, n: o, ...e.viewer === "host" && { viewer: "host" } };
}
const is = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"], Xe = [...is], Qt = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], ss = is.slice(5);
function lo(e) {
  if (e.lanes[0]?.station) return "map";
  const t = ue(e);
  return t || (e.kind === "release-plan" ? "release-plan" : zt(e) ?? "lanes");
}
const Q = {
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
}, or = {
  "launch-plan": Q.launchLanes,
  pipeline: Q.pipelineLanes,
  budget: Q.budgetLanes,
  "hiring-plan": Q.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, Ae = (e, t) => Object.fromEntries(Xe.filter((n) => !e.includes(n)).map((n) => [n, t])), Ce = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), ae = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), be = (e) => ({ type: "ref", of: "card", about: e }), Bo = (e) => ({ map: e }), lt = Ae(["map"], Q.notMap), Ve = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), rr = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: Ce(120, "The new name, 1 to 120 characters of plain text.") },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: ae("The lane or step."), label: Ce(80, "The new name, 1 to 80 characters of plain text.") },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: be("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: Ce(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": Q.releaseLanes, "customer-interviews": Q.keepsLanes, "experiment-budget": Q.keepsLanes, map: Q.mapAddLane, ...or }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: ae("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": Q.releaseLanes, "customer-interviews": Q.keepsLanes, "experiment-budget": Q.keepsLanes, ...or }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: ae("The lane or step it starts in."),
      label: Ce(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: Ve("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: Ve("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: Ve("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...ss],
    refusals: { "release-plan": Q.releaseCards, "customer-interviews": Q.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: be("The card or token.") },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: be("The card or token."),
      lane: ae("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." },
      index: { type: "integer", min: 0, max: 24, optional: !0, about: "A ranking: the place it takes in the ranked column, 0 first (a card already there is reordered). Left out, it goes last." }
    },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: be("The token.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: ae("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: Xe.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": Q.launchLanes, budget: Q.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: be("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: Qt,
    refusals: { ...Bo(Q.mapCardLanes), ...Ae([...Qt, "map"], Q.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: be("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...Ae(["release-plan", "lanes"], Q.notPoints), map: Q.mapPoints }
  },
  {
    kind: "set_weighing",
    summary: "On a board of columns, weigh one column against another (pros against cons): each card there counts its weight (1 to 5; a card with none counts 1) and the board says which way it leans. off: true stops weighing.",
    intent: !1,
    fields: {
      for: ae("The column that counts for (Pros).", !0),
      against: ae("The column that counts against (Cons).", !0),
      off: { type: "flag", optional: !0, about: "True to stop weighing (the cards keep their words; their weights are dropped)." }
    },
    boards: ["lanes"],
    refusals: Ae(["lanes"], Q.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: be("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...Ae(["release-plan"], Q.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: be("The card."),
      lane: ae("The lane."),
      whenPresent: Ce(160, "What it says when the card is there."),
      whenAbsent: Ce(160, "What it says otherwise."),
      label: Ce(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: Qt,
    refusals: { ...Bo(Q.mapOutcome), ...Ae([...Qt, "map"], Q.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: be("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: Qt,
    refusals: { ...Bo(Q.mapOutcome), ...Ae([...Qt, "map"], Q.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: ae("The lane or step."), before: ae("Present it just before this one.", !0), after: ae("Present it just after this one.", !0) },
    boards: Xe,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: ae("The step it follows."), label: Ce(80, "The new step’s name."), outcome: Ce(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: ae("The step it goes in front of."),
      from: ae("Only the path from this step is taken over.", !0),
      label: Ce(80, "The new step’s name."),
      outcome: Ce(160, "What it says when a token arrives. Left out, its name.", !0)
    },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: ae("Where the path starts."), to: ae("Where it leads.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: ae("Where the path starts."), to: ae("Where it leads.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: ae("The step."), outcome: Ce(160, "What it says.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: ae("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: ae("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: ae("The step."), alt: Ce(240, "What the picture shows.") },
    boards: ["map"],
    refusals: lt
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: be("The card the line starts at."), to: be("The card it points to."), label: Ce(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: Kn()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: be("One card."), to: be("The other card.") },
    boards: ["lanes"],
    refusals: Kn()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: be("The card."),
      note: Ce(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: Ce(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: Kn()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: be("The card."), note: Ce(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: Kn()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: be("The task."),
      duration: Ve("Its days, 1 to 60.", 60, 1, !0),
      lag: Ve("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: Ae(["launch-plan"], Q.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: be("The task that waits."), waitsOn: be("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: Ae(["launch-plan"], Q.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: be("The task that waits."), waitsOn: be("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: Ae(["launch-plan"], Q.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: Ve("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: Ae(["launch-plan"], Q.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: be("The deal or line item."), amount: Ve("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: Ae(["pipeline", "budget"], Q.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: Ve("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: Ae(["pipeline"], Q.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: ae("The team giving."), to: ae("The team receiving."), amount: Ve("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: Ae(["budget"], Q.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: Ve("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: Ae(["budget"], Q.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn; on a poll a tally, a reveal of notes after an answer, or a card to write in). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: Ae(["lanes", "pipeline"], Q.noRules)
  },
  {
    kind: "set_rule",
    summary: "Change a rule: on, severity, max (a limit), to (a path), show (a tally), notes (a reveal), or maxChars and private (a write rule).",
    intent: !1,
    fields: {
      rule: Ce(64, "The rule id."),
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
    refusals: Ae(["lanes", "pipeline"], Q.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: Ce(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: Ae(["lanes", "pipeline"], Q.noRules) },
  {
    kind: "set_quiz",
    summary: "Make a board of columns a knowledge check, or change its questions: practice or graded, the column answer chips start in (tray), and its questions, one per stage. Grade them with an answer rule; answers are kept apart from the board.",
    intent: !1,
    fields: {
      mode: { type: "choice", values: ["practice", "graded"], optional: !0, about: "practice: the board may warn while chips are placed; graded: it says nothing until the attempt is submitted." },
      tray: ae("The column answer chips start in.", !0),
      questions: { type: "list", max: 12, optional: !0, about: "Its questions: [{qid, prompt, lanes (2 to 5 column ids), labels? (what each column says on this question), cards (its answer chip ids)}]." }
    },
    boards: ["lanes"],
    refusals: Ae(["lanes"], "Only a board of plain columns can be a knowledge check.")
  },
  {
    kind: "set_appearance",
    summary: "Change how the board looks, on every kind of board; it moves nothing. Give one or more of the looks, or a lane with a color.",
    intent: !0,
    fields: {
      emphasis: Et(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: Et(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: Et(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: Et(["normal", "large"], "Header text size."),
      fill: Et(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: Et(["normal", "compact"], "Card size."),
      lane: ae("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: Et([...Object.keys(Xt), "none"], "With lane: its color, or none for its own.")
    },
    boards: Xe,
    refusals: {}
  }
];
function Et(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function Kn() {
  return { ...Ae(["lanes"], Q.businessLines), "release-plan": Q.lines, "customer-interviews": Q.lines, "experiment-budget": Q.lines, map: Q.lines };
}
const il = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", gi = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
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
} }, sl = (e, t) => typeof e == "number" ? e : (t && e[t]) ?? e.default;
function al(e, t) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: sl(e.max, t) }, e.nullable), description: e.about };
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
        kind: { enum: gi.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: n,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: n,
        to: { type: "array", items: n, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: n,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: n,
        ...gi.keys
      }, description: e.about };
  }
}
const as = (e) => "optional" in e && e.optional === !0;
function Md(e) {
  const t = e ? lo(ie(e)) : void 0;
  return rr.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, s]) => !as(s)).map(([s]) => s)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([s, c]) => [s, al(c, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const s = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !s, i.accepted || (i.refusal = s ? Q.notPoints : n.refusals[t]);
    }
    return i;
  });
}
const Yn = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function ll(e, t) {
  const n = !!e.lanes[0]?.station, r = er(e.lanes, n ? Yn.step : Yn.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = er(e.cards, n ? Yn.token : Yn.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
  if (!n) return { lanes: r, cards: o };
  const i = e.cards.filter((c) => !c.free), s = (c) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(c.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(c.trim()) ? e.cards[0] : null;
  return { lanes: r, cards: {
    find: (c) => s(c) ?? o.find(c),
    attempt: (c) => s(c) ?? o.attempt(c),
    rank: (c) => s(c) ? 0 : o.rank(c)
  } };
}
class G {
  constructor(t, n, r = null, o, i, s) {
    this.reason = t, this.code = n, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = s;
  }
}
function co(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function yi(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function X(e, t, n = null, r) {
  try {
    return ie(e);
  } catch (o) {
    throw new G(co(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function cl(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (as(o)) continue;
      return t.kind + " needs " + r + ".";
    }
    const s = t.kind + " needs " + r + " as ";
    switch (o.type) {
      case "text":
        if (typeof i != "string") return s + "text.";
        break;
      case "ref":
        if (!n(i)) return s + "an id or a name.";
        break;
      case "refs":
        if (i === null && o.nullable) break;
        if (!Array.isArray(i) || i.length > o.max || !i.every(n)) return s + "a list of up to " + o.max + " ids or names" + (o.nullable ? ", or null." : ".");
        break;
      case "integer":
        if (i === null && o.nullable) break;
        if (typeof i != "number" || !Number.isFinite(i)) return s + "a number" + (o.nullable ? " or null." : ".");
        break;
      case "image":
        if (i === null) break;
        if (!i || typeof i != "object" || typeof i.src != "string" || typeof i.alt != "string" || Object.keys(i).some((c) => c !== "src" && c !== "alt")) return s + "{src, alt} or null.";
        break;
      case "choice":
        if (!o.values.includes(i)) return s + o.values.join(", ") + ".";
        break;
      case "flag":
        if (typeof i != "boolean") return s + "true or false.";
        break;
      case "number":
        if (typeof i != "number" || !Number.isFinite(i)) return s + "a number.";
        break;
      case "words":
        if (!Array.isArray(i) || i.length > o.max || !i.every((c) => typeof c == "string")) return s + "a list of up to " + o.max + " words.";
        break;
      case "list":
        if (!Array.isArray(i) || i.length > o.max || !i.every((c) => c && typeof c == "object" && !Array.isArray(c))) return s + "a list of up to " + o.max + " objects.";
        break;
      case "rule":
        if (!i || typeof i != "object" || Array.isArray(i) || typeof i.kind != "string") return s + "an object with a kind.";
        break;
    }
  }
  return null;
}
function dl(e, t, n, r, o) {
  const i = structuredClone(e), s = n === "map", c = n === "release-plan", l = ll(i, r), h = { lane: s ? "step" : "lane", card: s ? "token" : "card" };
  function w(u, A, S, C, R = null) {
    if (typeof S == "object") {
      const q = u.find((E) => E.id === S.id);
      if (!q) throw new G("That " + C + " is no longer on the workshop.", "gone", R);
      return q;
    }
    const B = u.find((q) => q.id === S);
    if (B) return B;
    try {
      return A.find(S);
    } catch (q) {
      if (!(q instanceof eo)) throw q;
      const E = q.reason === "ambiguous" ? "ambiguous_reference" : q.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new G(q.message, E, R, void 0, q.candidates.length ? q.candidates : void 0);
    }
  }
  const g = (u, A = null) => w(i.lanes, l.lanes, u, "lane", A), y = (u, A = null) => w(i.cards, l.cards, u, "card", A), M = (u) => {
    try {
      return g(u);
    } catch {
      return null;
    }
  }, x = (u, A, S = {}, C = !0) => ({ board: u, said: A, changed: C, ...S }), O = (u) => pt(i, u), P = (u) => s ? "The presentation opens with " + j(u[0].label) + "." : "The presentation now runs " + u.map((A) => j(A.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return _e().edit(i, t, o, {
      lane: (u) => g(u),
      card: (u) => y(u),
      done: (u, A, S) => x(u, A, S),
      refuse: (u, A = {}) => {
        throw new G(u, A.code ?? "refused", A.laneId ?? null, A.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: u, tray: A, ...S } = t;
    if (A === void 0 && !Object.keys(S).length) throw new G("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const C = i.quiz;
    if (!C && (A === void 0 || S.questions === void 0)) throw new G("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const R = { mode: S.mode ?? C?.mode ?? "practice", tray: A === void 0 ? C.tray : g(A).id, questions: S.questions ?? C.questions }, B = X({ ...i, quiz: R }, n), q = B.quiz.questions.length, E = JSON.stringify(B.quiz) !== JSON.stringify(C ?? null);
    return x(B, "The knowledge check has " + q + (q === 1 ? " question" : " questions") + ", " + (B.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, E);
  }
  if (t.kind === "set_appearance") {
    const { kind: u, lane: A, ...S } = t;
    if (!Object.keys(S).length) throw new G("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (S.color === void 0 != (A === void 0)) throw new G("A color is for one column: name the column and the color.", "invalid_edit");
    let C;
    if (A !== void 0) {
      const B = typeof A == "string" ? A.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", q = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(ro).find(([T, F]) => (typeof A == "object" ? A.id : B) === T || B === T.slice(2) || B === F.toLowerCase()) : void 0, E = q ? null : g(A);
      C = q ? { key: q[0], label: q[1] } : { key: E.id, label: E.label };
    }
    const R = Ra(i, S, C);
    return x(R.board, R.said, C && !C.key.startsWith("q-") ? { laneId: C.key } : {}, R.changed);
  }
  if (ss.includes(n)) {
    t.kind === "add_card" && ki(t, n, g(t.lane).id);
    const u = {
      card: (S) => y(S),
      lane: (S) => g(S),
      refuse: (S, C = {}) => {
        throw new G(S, C.code ?? "refused", C.laneId ?? null, C.cardId, void 0, C.limits);
      },
      settle: (S, C = null, R) => X(S, n, C, R),
      done: (S, C, R) => x(S, C, R),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, A = ze(n).edit(i, t, u);
    if (A) return A;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const u = X(i, n);
      return x(u, "Renamed the " + (s ? "map" : "workshop") + " to " + j(u.title) + ".");
    }
    case "rename_lane": {
      const u = g(t.lane), A = u.label;
      u.label = t.label;
      const S = X(i, n, u.id);
      return x(S, "Renamed " + j(A) + " to " + j(S.lanes.find((C) => C.id === u.id).label) + ".", { laneId: u.id });
    }
    case "rename_card": {
      const u = y(t.card), A = u.label;
      u.label = t.label;
      const S = X(i, n, u.laneId, u.id);
      return x(S, "Renamed " + j(A) + " to " + j(S.cards.find((C) => C.id === u.id).label) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new G("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new G("A lane can hold from 1 to 24 cards.", "refused");
      let u;
      try {
        u = Xc(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (S) {
        throw new G(co(S.message, n), "refused");
      }
      const A = u.lanes[u.lanes.length - 1];
      return x(u, "Added the lane " + j(A.label) + ".", { laneId: A.id });
    }
    case "remove_lane": {
      const u = g(t.lane), A = i.cards.filter((S) => S.laneId === u.id);
      if (s) {
        if (A.length) throw new G(j(A[0].label) + " is at " + j(u.label) + ". Move it to another step first.", "refused", u.id);
        if (i.lanes.length <= 2) throw new G("A map needs at least two steps.", "refused", u.id);
      } else {
        if (A.length) throw new G(j(u.label) + " holds " + A.length + (A.length === 1 ? " card" : " cards") + ". Move or remove " + (A.length === 1 ? "it" : "them") + " first.", "refused", u.id);
        if (i.lanes.length <= 2) throw new G("A workshop needs at least two columns.", "refused", u.id);
      }
      i.lanes = i.lanes.filter((S) => S !== u);
      for (const S of i.lanes) S.station && (S.station.next = S.station.next.filter((C) => C !== u.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((S) => S !== u.id));
      for (const S of i.cards) S.allowedLaneIds && (S.allowedLaneIds = S.allowedLaneIds.filter((C) => C !== u.id));
      return Jn(i, (S) => S.laneId === u.id), i.behaviour && (i.behaviour = _e().dropLane(i.behaviour, u.id)), i.weigh && (i.weigh.for === u.id || i.weigh.against === u.id) && yi(i), x(X(i, n), "Removed the " + h.lane + " " + j(u.label) + ".", { laneId: u.id });
    }
    case "add_card": {
      const u = g(t.lane);
      if (s) {
        if (t.allowedLanes !== void 0) throw new G(Q.mapCardLanes, "not_on_this_board", u.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new G("A workshop can have up to 24 cards. Remove one first.", "refused", u.id);
          const T = Rn(i, "card");
          i.cards.push({ id: T, label: ko(t.label?.trim() || qt(i)), laneId: u.id, free: !0 });
          const F = X(i, n, u.id);
          return x(F, "Added " + j(F.cards.find((fe) => fe.id === T).label) + " to " + j(u.label) + ".", { laneId: u.id, cardId: T });
        }
        let R = t.label;
        if (R === void 0) {
          let T = i.cards.length + 1;
          for (; i.cards.some((F) => F.label === "Token " + T); ) T++;
          R = "Token " + T;
        }
        const B = new Set([...i.lanes, ...i.cards].map((T) => T.id));
        let q = 1;
        for (; B.has("token-" + q); ) q++;
        i.cards.push({ id: "token-" + q, label: R, laneId: u.id });
        const E = X(i, n, u.id);
        return x(E, "Added " + j(E.cards[E.cards.length - 1].label) + " at " + j(u.label) + ".", { laneId: u.id, cardId: "token-" + q });
      }
      if (ki(t, n, u.id), i.cards.length >= 24) throw new G("A workshop can have up to 24 cards. Remove one first.", "refused", u.id);
      if (u.capacity !== void 0 && O(u.id) >= u.capacity)
        throw new G(j(u.label) + " is full: it holds " + u.capacity + (u.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", u.id);
      const A = t.allowedLanes && [...new Set(t.allowedLanes.map((R) => g(R).id))];
      let S;
      try {
        S = ed(i, u.id, { label: t.label?.trim() || qt(i), ...A && { allowedLaneIds: A } });
      } catch (R) {
        throw new G(co(R.message, n), "refused", u.id);
      }
      const C = S.cards[S.cards.length - 1];
      return x(S, "Added " + (C.label ? j(C.label) : "an empty card") + " to " + j(u.label) + ".", { laneId: u.id, cardId: C.id });
    }
    case "remove_card": {
      const u = y(t.card);
      if (s && !u.free && i.cards.filter((A) => !A.free).length === 1) throw new G("A map needs at least one token.", "refused", u.laneId, u.id);
      if (c && i.cards.length === 1) throw new G("A release plan needs at least one feature.", "refused", u.laneId, u.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new G("A launch plan needs at least one task.", "refused", u.laneId, u.id);
      if (i.behaviour?.rules.some((A) => A.kind === "write" && A.card === u.id))
        throw new G(j(u.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", u.laneId, u.id);
      i.cards = i.cards.filter((A) => A !== u);
      for (const A of i.cards)
        A.dependsOn?.includes(u.id) && (A.dependsOn = A.dependsOn.filter((S) => S !== u.id), A.dependsOn.length || delete A.dependsOn);
      return Jn(i, (A) => A.cardId === u.id), x(X(Zc(i, u.id), n, u.laneId), "Removed the " + h.card + " " + j(u.label) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "move_card": {
      const u = typeof t.lane == "object" ? i.lanes.find((C) => C.id === t.lane.id) ?? null : M(t.lane), A = y(t.card, u?.id ?? null), S = g(t.lane, A.laneId);
      if (t.index !== void 0 && i.rank?.lane === S.id) {
        const C = (q) => ao(q, A.id, t.index);
        if (A.laneId === S.id) {
          const q = C(e), E = ht(q).indexOf(A.id) + 1;
          return x(q, q === e ? j(A.label) + " is already number " + E + "." : "Moved " + j(A.label) + " to number " + E + " in " + j(S.label) + ".", { laneId: S.id, cardId: A.id }, q !== e);
        }
        const R = L(A, S, t.override === !0), B = C(R.board);
        return { ...R, board: B, said: R.said.replace(/\.$/, ", number " + (ht(B).indexOf(A.id) + 1) + ".") };
      }
      return L(A, S, t.override === !0);
    }
    case "advance_card": {
      const u = y(t.card), A = i.lanes.find((C) => C.id === u.laneId), S = A.station.next.map((C) => i.lanes.find((R) => R.id === C)).filter((C) => !!C);
      if (!S.length) throw new G(j(u.label) + " is at " + j(A.label) + ", and no path leads on from there.", "refused", A.id, u.id);
      if (S.length > 1)
        throw new G("From " + j(A.label) + " the path goes to " + S.map((C) => j(C.label)).join(" or ") + ". Say which, such as “Move " + u.label + " to " + S[0].label + "”.", "refused", A.id, u.id);
      return L(u, S[0]);
    }
    case "set_lane_capacity": {
      const u = g(t.lane), A = i.behaviour && _e().setLimit(i, u.id, t.capacity, o);
      if (typeof A == "string") throw new G(A, "refused", u.id);
      if (A) return x(A, j(u.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: u.id });
      const S = s ? "token" : c ? "point" : "card";
      if (t.capacity === null)
        return delete u.capacity, x(X(i, n, u.id), s ? "Removed the limit at " + j(u.label) + "." : j(u.label) + " now holds any number of " + S + "s.", { laneId: u.id });
      const C = c ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > C)
        throw new G((s ? "A step" : "A lane") + " can hold from 1 to " + C + " " + S + "s.", "refused", u.id);
      const R = c ? i.cards.reduce((B, q) => B + (q.laneId === u.id ? q.points ?? 1 : 0), 0) : O(u.id);
      if (R > t.capacity)
        throw new G(j(u.label) + " already holds " + R + " " + S + (R === 1 ? "" : "s") + ". Move some " + (s ? "on" : "out") + " first, or choose a higher " + (c ? "budget" : "number") + ".", "refused", u.id);
      return u.capacity = t.capacity, x(X(i, n, u.id), j(u.label) + " now holds up to " + t.capacity + " " + S + (t.capacity === 1 ? "" : "s") + ".", { laneId: u.id });
    }
    case "set_card_lanes": {
      const u = y(t.card);
      if (t.lanes === null)
        return delete u.allowedLaneIds, x(X(i, n, u.laneId, u.id), j(u.label) + " can now go in any lane.", { laneId: u.laneId, cardId: u.id });
      const A = [...new Set(t.lanes.map((C) => g(C)))], S = i.lanes.find((C) => C.id === u.laneId);
      if (!A.includes(S)) throw new G(j(u.label) + " is in " + j(S.label) + " now. Include " + j(S.label) + ", or move the card first.", "refused", S.id, u.id);
      return u.allowedLaneIds = A.map((C) => C.id), x(X(i, n, u.laneId, u.id), j(u.label) + " can now go only in " + Pt(A.map((C) => j(C.label))) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new G("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (yi(i), x(X(i, n), "The board counts cards again: it no longer weighs one column against another.")) : x(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new G("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const u = g(t.for), A = g(t.against);
      if (u === A) throw new G("Weigh two different columns against each other.", "refused", u.id);
      return i.weigh?.for === u.id && i.weigh.against === A.id ? x(i, j(u.label) + " is already weighed against " + j(A.label) + ".", { laneId: u.id }, !1) : (i.weigh = { for: u.id, against: A.id }, x(X(i, n, u.id), "Weighing " + j(u.label) + " against " + j(A.label) + ": each card counts its weight (1 if it has none).", { laneId: u.id }));
    }
    case "set_card_points": {
      const u = y(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new G(Q.notPoints, "not_on_this_board", u.laneId, u.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > Tn) throw new G("A card weighs from 1 to " + Tn + ".", "refused", u.laneId, u.id);
        const A = bs(u) === t.points && u.points !== void 0;
        return u.points = t.points, x(X(i, n, u.laneId, u.id), j(u.label) + " now weighs " + t.points + ".", { laneId: u.laneId, cardId: u.id }, !A);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new G("A feature takes from 1 to 24 points.", "refused", u.laneId, u.id);
      return u.points = t.points, x(X(i, n, u.laneId, u.id), j(u.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: u.laneId, cardId: u.id });
    }
    case "set_card_dependencies": {
      const u = y(t.card), A = [...new Set(t.dependsOn.map((C) => y(C)))], S = { laneId: u.laneId, cardId: u.id };
      if (t.mode === "remove") {
        const C = A.filter((R) => u.dependsOn?.includes(R.id));
        if (!C.length) throw new G(j(u.label) + " does not depend on " + Pt(A.map((R) => j(R.label))) + ".", "refused", u.laneId, u.id);
        return u.dependsOn = u.dependsOn.filter((R) => !C.some((B) => B.id === R)), u.dependsOn.length || delete u.dependsOn, x(X(i, n, u.laneId, u.id), j(u.label) + " no longer depends on " + Pt(C.map((R) => j(R.label))) + ".", S);
      }
      if (!A.length) {
        if (t.mode === "add") throw new G("Name the features " + j(u.label) + " depends on.", "refused", u.laneId, u.id);
        return delete u.dependsOn, x(X(i, n, u.laneId, u.id), j(u.label) + " no longer depends on anything.", S);
      }
      if (A.includes(u)) throw new G("A feature can’t depend on itself.", "refused", u.laneId, u.id);
      return u.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? u.dependsOn ?? [] : [], ...A.map((C) => C.id)])], x(X(i, n, u.laneId, u.id), j(u.label) + " now depends on " + Pt(A.map((C) => j(C.label))) + ".", S);
    }
    case "set_outcome": {
      const u = y(t.card), A = g(t.lane), S = i.signals ?? (i.signals = []), C = t.label, R = C === void 0 ? S.filter((T) => T.cardId === u.id && T.laneId === A.id) : S.filter((T) => T.cardId === u.id && T.label.toLowerCase() === C.toLowerCase());
      if (C !== void 0 && R.length > 1) throw new G("Two outcomes on this card have that name.", "refused", A.id, u.id);
      if (!R.length && S.length >= 24) throw new G("A workshop can have up to 24 outcomes. Remove one first.", "refused", A.id, u.id);
      let B = 1;
      for (; S.some((T) => T.id === "signal-" + B); ) B++;
      const E = { label: C ?? R[0]?.label ?? (u.label + " in " + A.label).slice(0, 80).trim(), cardId: u.id, laneId: A.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return R.length ? Object.assign(R[0], E) : S.push({ id: "signal-" + B, ...E }), x(X(i, n, A.id, u.id), "When " + j(u.label) + " is in " + j(A.label) + " the workshop says " + j(t.whenPresent) + ". Otherwise it says " + j(t.whenAbsent) + ".", { laneId: A.id, cardId: u.id });
    }
    case "remove_outcome": {
      const u = y(t.card), A = (i.signals ?? []).filter((S) => S.cardId === u.id);
      if (t.outcome === void 0) {
        if (!A.length) throw new G(j(u.label) + " has no outcome to remove.", "refused", u.laneId, u.id);
        Jn(i, (S) => S.cardId === u.id);
      } else {
        const S = w(A, er(A, "outcomes?", "outcome"), t.outcome, "outcome", u.laneId);
        Jn(i, (C) => C.id === S.id);
      }
      return x(X(i, n, u.laneId, u.id), "Removed the outcome from " + j(u.label) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "set_presentation_order": {
      const u = t.lanes.map((A) => g(A));
      if (u.length !== i.lanes.length || new Set(u).size !== i.lanes.length) throw new G("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = u.map((A) => A.id), x(X(i, n), P(u));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new G("Say before or after, not both.", "invalid_edit");
      const u = g(t.lane), A = t.before ?? t.after, S = A === void 0 ? void 0 : g(A);
      if (S && S.id === u.id) throw new G("Choose two different scenes.", "refused", u.id);
      const C = Nr(i).filter((R) => R.id !== u.id);
      return C.splice(S ? C.findIndex((R) => R.id === S.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, u), i.presentationOrder = C.map((R) => R.id), x(X(i, n, u.id), P(C), { laneId: u.id });
    }
    case "add_station": {
      const u = g(t.from);
      let A;
      try {
        A = Ki(i, u.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (C) {
        throw new G(C.message, "refused", u.id);
      }
      const S = A.lanes[A.lanes.length - 1];
      return x(A, "Added a path from " + j(u.label) + " to " + j(S.label) + ".", { laneId: S.id });
    }
    case "insert_station": {
      const u = g(t.before), A = t.from === void 0 ? void 0 : g(t.from), S = A ? [A] : i.lanes.filter((B) => B.station.next.includes(u.id));
      if (A && !A.station.next.includes(u.id))
        throw new G("There is no path from " + j(A.label) + " to " + j(u.label) + ". Try “Add " + t.label + " after " + A.label + "”.", "refused", A.id);
      if (!S.length) throw new G("Nothing leads to " + j(u.label) + " yet. Try “Add " + t.label + " after " + u.label + "”.", "refused", u.id);
      let C;
      try {
        C = Ki(i, S[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (B) {
        throw new G(B.message, "refused", u.id);
      }
      const R = C.lanes[C.lanes.length - 1];
      for (const B of C.lanes)
        S.some((q) => q.id === B.id) && (B.station.next = [...new Set(B.station.next.map((q) => q === u.id ? R.id : q))]);
      return R.station.next = [u.id], x(X(C, n, R.id), "Added " + j(R.label) + " before " + j(u.label) + ".", { laneId: R.id });
    }
    case "connect_stations": {
      const u = g(t.from), A = g(t.to);
      if (u.id === A.id) throw new G("Connect two different steps.", "refused", u.id);
      return u.station.next.includes(A.id) ? x(i, j(u.label) + " already leads to " + j(A.label) + ".", { laneId: u.id }, !1) : (u.station.next.push(A.id), x(X(i, n, u.id), "Connected " + j(u.label) + " to " + j(A.label) + ".", { laneId: u.id }));
    }
    case "disconnect_stations": {
      const u = g(t.from), A = g(t.to);
      if (!u.station.next.includes(A.id)) throw new G("There is no path between " + j(u.label) + " and " + j(A.label) + ".", "refused", u.id);
      return u.station.next = u.station.next.filter((S) => S !== A.id), x(X(i, n, u.id), "Removed the path from " + j(u.label) + " to " + j(A.label) + ".", { laneId: u.id });
    }
    case "set_station_outcome": {
      const u = g(t.station);
      return u.station.outcome = t.outcome, x(X(i, n, u.id), "Changed what happens at " + j(u.label) + ".", { laneId: u.id });
    }
    case "set_station_position": {
      const u = g(t.station);
      return Object.assign(u.station, { column: t.column, row: t.row }), x(X(i, n, u.id), "Moved " + j(u.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: u.id });
    }
    case "set_station_image": {
      const u = g(t.station);
      return t.image === null ? (delete u.station.image, x(X(i, n, u.id), "Removed the image at " + j(u.label) + ".", { laneId: u.id })) : (u.station.image = { src: t.image.src, alt: t.image.alt }, x(X(i, n, u.id), "Updated the image at " + j(u.label) + ".", { laneId: u.id }));
    }
    case "set_station_image_alt": {
      const u = g(t.station);
      if (!u.station.image) throw new G("Add a station image before changing its description.", "refused", u.id);
      return u.station.image.alt = t.alt, x(X(i, n, u.id), "Updated the image description at " + j(u.label) + ".", { laneId: u.id });
    }
    case "connect_cards":
    case "connect_note": {
      const u = y(t.card);
      let A = u.id, S, C;
      if (t.kind === "connect_cards") {
        const T = y(t.to, u.laneId);
        if (T.id === u.id) throw new G("A line joins two different cards.", "refused", u.laneId, u.id);
        S = T.id, C = j(T.label);
      } else {
        const T = t.note.trim();
        if (i.cards.some((F) => F.id === T) || i.lanes.some((F) => F.id === T))
          throw new G("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", u.laneId, u.id);
        S = T, C = "the note " + T, t.direction === "from_note" && ([A, S] = [S, A]);
      }
      const R = Ks(i, A, S, t.label ? { label: t.label } : {}), B = Sn(i, R);
      if (B) throw new G(B, "refused", u.laneId, u.id);
      const q = oo(i, R), E = A === u.id;
      return x(
        q,
        E ? "Drew a line from " + j(u.label) + " to " + C + "." : "Drew a line from " + C + " to " + j(u.label) + ".",
        { laneId: u.laneId, cardId: u.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const u = y(t.card), A = t.kind === "disconnect_cards" ? y(t.to, u.laneId).id : t.note.trim(), S = t.kind === "disconnect_cards" ? j(i.cards.find((B) => B.id === A).label) : "the note " + A, C = (B) => B.parentId === u.id && B.childId === A || B.parentId === A && B.childId === u.id, R = i.lines ?? [];
      return R.some(C) ? (i.lines = R.filter((B) => !C(B)), x(X(i, n, u.laneId, u.id), "Took away the line between " + j(u.label) + " and " + S + ".", { laneId: u.laneId, cardId: u.id })) : x(e, j(u.label) + " and " + S + " are not joined by a line.", { laneId: u.laneId, cardId: u.id }, !1);
    }
  }
  throw new G("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function L(u, A, S = !1) {
    const C = { laneId: A.id, cardId: u.id };
    if (u.laneId === A.id)
      return x(e, j(u.label) + " is already " + (s ? "at " : "in ") + j(A.label) + ".", C, !1);
    const R = Ot(e, u.id, A.id);
    if (!R) {
      const B = dt(e, u.id, A.id) ?? "That move is not available.", q = $n(e, u.id, A.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (S && q) return x(X(q, n, A.id, u.id), "Moved " + j(u.label) + " to " + j(A.label) + " anyway. " + B, C);
      const E = new G(B, "refused", A.id, u.id);
      throw q && (E.overridable = !0), E;
    }
    return x(X(R, n, A.id, u.id), "Moved " + j(u.label) + " to " + j(A.label) + ".", C);
  }
}
function ki(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new G(r === "amount" ? Q.notAmounts : Q.notTasks, "not_on_this_board", n);
}
function Jn(e, t) {
  e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function Qe(e, t, n = {}) {
  const r = (g) => ({ refused: { index: 0, kind: null, laneId: null, ...g } });
  let o;
  try {
    o = ie(e);
  } catch (g) {
    return r({ reason: "The workshop cannot be read: " + (g instanceof Error ? g.message : String(g)), code: "invalid_board" });
  }
  if (!Array.isArray(t) || t.length < 1 || t.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, s = [], c = [], l = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
  for (const [g, y] of t.entries()) {
    const M = y?.kind, x = rr.find((R) => R.kind === M);
    if (!y || typeof y != "object" || !x)
      return r({
        index: g,
        kind: typeof M == "string" ? M : null,
        code: "invalid_edit",
        reason: "There is no edit called " + j(String(M)) + ". The edits are " + Pt(rr.map((R) => R.kind)) + "."
      });
    const O = cl(y, x);
    if (O) return r({ index: g, kind: x.kind, code: "invalid_edit", reason: O });
    const P = lo(o);
    if (!x.boards.includes(P))
      return r({ index: g, kind: x.kind, code: "not_on_this_board", reason: x.refusals[P] ?? "This workshop does not take " + x.kind + "." });
    const L = (y.kind === "move_card" || y.kind === "set_task" || y.kind === "nest_card" || y.kind === "place_tile") && y.override !== !0, u = (R, B) => {
      if (!L || R !== "refused") return { reason: B };
      const q = Qe(o, [{ ...y, override: !0 }], n);
      return "refused" in q ? { reason: B } : { reason: q.report.overrides?.[0]?.sentence ?? B, overridable: !0 };
    };
    let A;
    try {
      A = dl(o, y, P, n.selection, l);
    } catch (R) {
      if (!(R instanceof G)) throw R;
      const B = R.overridable ? { reason: R.reason, overridable: !0 } : u(R.code, R.reason);
      return r({
        index: g,
        kind: x.kind,
        ...B,
        code: R.code,
        laneId: R.laneId,
        ...R.cardId && { cardId: R.cardId },
        ...R.candidates && { candidates: R.candidates },
        ...R.limits && { limits: R.limits }
      });
    }
    const S = o.behaviour && !il(x.kind) && x.kind !== "set_appearance" ? _e().check(o, A.board) : null;
    if (S && "refused" in S)
      return r({ index: g, kind: x.kind, ...u("refused", S.refused.sentence), code: "refused", laneId: S.refused.laneId, cardId: S.refused.cardId });
    const C = hl(o, A.board);
    if (C) return r({ index: g, kind: x.kind, reason: C, code: "not_on_this_board", laneId: A.laneId ?? null });
    if (y.override === !0)
      for (const R of A.board.cards)
        R.override && Fc(o, R) && c.push({ index: g, cardId: R.id, laneId: R.laneId, fromLaneId: R.override.from, sentence: R.override.sentence });
    o = A.board, s.push({
      index: g,
      kind: x.kind,
      said: A.said,
      changed: A.changed ?? !0,
      ...A.laneId && { laneId: A.laneId },
      ...A.cardId && { cardId: A.cardId }
    });
  }
  const h = new Map(i.cards.map((g) => [g.id, g.laneId])), w = o.cards.flatMap((g) => {
    const y = h.get(g.id);
    return y === void 0 || y === g.laneId ? [] : [{ cardId: g.id, fromLaneId: y, toLaneId: g.laneId }];
  });
  return { workshop: o, report: { edits: s, movedCards: w, ...c.length && { overrides: c } } };
}
function ul(e, t) {
  const n = ue(e);
  if (n === "pipeline") {
    if (e.forecast?.currency !== t.forecast?.currency) return "A pipeline keeps the currency it was made in.";
    const r = e.lanes.find((o) => {
      const i = t.lanes.find((s) => s.id === o.id);
      return o.role !== i.role || o.probability !== i.probability;
    });
    if (r) return `${r.label} keeps its chance to win and what it holds (open, won or lost). Rename it or set how many deals it holds instead.`;
  }
  if (n === "budget") {
    const r = e.budget, o = t.budget;
    if (!o || r.currency !== o.currency || r.step !== o.step) return "A budget keeps its currency and its step.";
    const i = ze(n).fixed?.(e, t);
    if (i) return i;
    const s = e.lanes.find((c) => {
      const l = t.lanes.find((h) => h.id === c.id);
      return c.floor !== l.floor || c.cap !== l.cap || c.capacity !== l.capacity;
    });
    if (s) return `${s.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? Q.launchLanes : n && ze(n).fixed?.(e, t) || null;
}
const fl = {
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
function hl(e, t) {
  const n = ie(e), r = lo(n);
  let o;
  try {
    o = ie(t);
  } catch (l) {
    return co(l instanceof Error ? l.message : String(l), r);
  }
  const i = lo(o), s = (l, h) => l.lanes.length === h.lanes.length && l.lanes.every((w) => h.lanes.some((g) => g.id === w.id)), c = (l, h) => l.lanes.every((w, g) => h.lanes[g]?.id === w.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return s(n, o) ? Q.keepsCards : Q.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !c(n, o)) return Q.keepsOrder;
  if (ue(n) && i === r && r !== "grid" && !(s(n, o) && c(n, o))) return or[r];
  if (ue(n) && i === r) {
    const l = ul(n, o);
    if (l) return l;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!s(n, o)) return Q.releaseLanes;
    if (!c(n, o)) return Q.releaseOrder;
    if (o.cards.some((l) => !n.cards.some((h) => h.id === l.id))) return Q.releaseCards;
  }
  return r !== i ? "This board is a " + fl[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? _e().replacement(n, o) : null;
}
const pl = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Td(e, t) {
  return e.scale === "log" ? (Math.log10(t) - Math.log10(e.min)) / (Math.log10(e.max) - Math.log10(e.min)) : (t - e.min) / (e.max - e.min);
}
function Ld(e, t) {
  const n = Math.min(1, Math.max(0, t));
  return e.scale === "log" ? 10 ** (Math.log10(e.min) + n * (Math.log10(e.max) - Math.log10(e.min))) : e.min + n * (e.max - e.min);
}
function Ed(e, t, n) {
  let r = Math.min(e.max, Math.max(e.min, t));
  if (n && n > 0) {
    if (e.scale === "log") {
      const o = 10 ** Math.floor(Math.log10(r));
      r = Math.round(r / o / n) * n * o;
    } else
      r = e.min + Math.round((r - e.min) / n) * n;
    r = Math.min(e.max, Math.max(e.min, r));
  }
  return Number(r.toPrecision(12));
}
function bi(e) {
  const t = Math.abs(e), n = (r, o) => Number(r.toPrecision(3)) + o;
  return t >= 1e12 ? n(e / 1e12, " trillion") : t >= 1e9 ? n(e / 1e9, " billion") : t >= 1e6 ? n(e / 1e6, " million") : t >= 1e4 ? Math.round(e).toLocaleString("en-US") : String(Number(e.toPrecision(4)));
}
function $d(e, t) {
  if (e.unit === "year") return String(Math.round(t));
  if (e.unit === "month") {
    const n = Math.round(t);
    return pl[(n % 12 + 12) % 12] + " " + Math.floor(n / 12);
  }
  return e.unit === "day" ? new Date(Math.round(t) * 864e5).toISOString().slice(0, 10) : e.unit === "percent" || e.format === "percent" ? (t > 0 && e.min < 0 ? "+" : "") + Number(t.toPrecision(4)) + "%" : e.format === "money" ? (t < 0 ? "-" : "") + (e.currency ?? "$") + bi(Math.abs(t)) : bi(t);
}
function ls(e, t, n) {
  return e.scale === "log" ? Math.abs(Math.log10(t) - Math.log10(n)) : Math.abs(t - n);
}
const ml = ["single", "multi", "truefalse", "order", "match", "sort"], wl = ["place", "estimate", "rank", "tree", "slot"], cs = ["connect", "quadrant", "spot", "band", "route"], Cn = (e) => ml.includes(e), ds = (e) => wl.includes(e), gl = ["placements", "values", "ranges", "order", "parents", "edges", "points", "flags", "route"], Me = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), yl = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, _ = (e) => {
  throw new Error(e);
}, Te = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : _(t), Be = (e, t) => typeof e == "string" && yl.test(e) ? e : _(t);
function Mn(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? _(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? _("Use plain text without control characters.") : e.trim();
}
const ve = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && _(n + " does not take " + r + ".");
}, kl = (e) => e + (e % 10 === 1 && e % 100 !== 11 ? "st" : e % 10 === 2 && e % 100 !== 12 ? "nd" : e % 10 === 3 && e % 100 !== 13 ? "rd" : "th");
function bl(e, t, n) {
  const r = Te(e, "A knowledge check’s questions are an object.");
  ve(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && _("A knowledge check is for practice or graded.");
  const o = Be(r.tray, "Name the column answer chips start in.");
  t.includes(o) || _("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > Me.questions) && _("A knowledge check has 1 to " + Me.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = r.questions.map((l, h) => {
    const w = Te(l, "A question is an object.");
    ve(w, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const g = Be(w.qid, "Question IDs are short alphanumeric slugs.");
    s.has(g) && _("Each question has its own ID."), s.add(g);
    const y = Mn(w.prompt, Me.prompt, "Question " + (h + 1));
    (!Array.isArray(w.lanes) || w.lanes.length < 1 || w.lanes.length > Me.columns) && _("Question " + (h + 1) + " has 2 to " + Me.columns + " columns to answer in.");
    const M = w.lanes.map((O) => Be(O, "Name a question’s columns by their IDs."));
    new Set(M).size !== M.length && _("Question " + (h + 1) + " names each column once."), M.some((O) => !t.includes(O)) && _("Question " + (h + 1) + " names a column that is not on the board."), M.includes(o) && _("Answer chips start in " + o + ", so it is not a choice.");
    const x = { qid: g, prompt: y, lanes: M, cards: [] };
    return w.labels !== void 0 && ((!Array.isArray(w.labels) || w.labels.length !== M.length) && _("Question " + (h + 1) + " says what each of its columns says, one each."), x.labels = w.labels.map((O) => Mn(O, Me.label, "A choice"))), (!Array.isArray(w.cards) || w.cards.length < 1 || w.cards.length > Me.sortCards) && _("Question " + (h + 1) + " has 1 to " + Me.sortCards + " answer chips."), x.cards = w.cards.map((O) => {
      const P = Be(O, "Name a question’s answer chips by their IDs.");
      return n.includes(P) || _("Question " + (h + 1) + " names an answer chip that is not on the board."), i.has(P) && _("Each answer chip answers one question."), i.add(P), P;
    }), x;
  });
  return { mode: r.mode, tray: o, questions: c };
}
function Nd(e, t) {
  if ((Array.isArray(e) ? e.map((s) => s && typeof s == "object" ? s.type : void 0) : []).some((s) => typeof s == "string" && !Cn(s) && (ds(s) || cs.includes(s))))
    return Il(e, t);
  const r = t.quiz ?? _("Make the board a knowledge check first: it needs its questions.");
  (!Array.isArray(e) || e.length < 1 || e.length > Me.questions) && _("An answer rule grades 1 to " + Me.questions + " questions.");
  const o = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  return e.map((s) => {
    const c = Te(s, "A question is an object.");
    ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs"].some((P) => P in c) && _("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), ve(c, ["qid", "type", "keyRef", "explain"], "A question");
    const l = Be(c.qid, "Question IDs are short alphanumeric slugs.");
    o.has(l) && _("The answer rule grades each question once."), o.add(l);
    const h = r.questions.find((P) => P.qid === l) ?? _("There is no question " + l + " on this board."), w = r.questions.indexOf(h) + 1;
    Cn(c.type) || _("A question is single, multi, truefalse, order, match or sort, or place, estimate, rank, tree or slot.");
    const g = c.type, y = h.cards.length, M = h.lanes.length;
    M < 2 && _("Question " + w + " has 2 to " + Me.columns + " columns to answer in."), (g === "single" || g === "truefalse") && y !== 1 && _("Question " + w + " takes one answer, so it has one answer chip."), g === "truefalse" && M !== 2 && _("Question " + w + " is true or false, so it has two columns."), (g === "multi" || g === "order") && y !== M && _("Question " + w + " has one answer chip for each of its " + M + " columns."), g === "match" && y > Me.matchCards && _("Question " + w + " matches 1 to " + Me.matchCards + " chips."), g === "sort" && (y < 2 || y > Me.sortCards) && _("Question " + w + " sorts 2 to " + Me.sortCards + " chips into its columns."), g !== "sort" && g !== "single" && g !== "multi" && M > 4 && _("Question " + w + " has 2 to 4 columns to answer in.");
    const x = Be(c.keyRef, "Name where a question’s answer is kept with a short slug.");
    i.has(x) && _("Each question keeps its answer under its own name."), i.add(x);
    const O = { qid: l, type: g, keyRef: x };
    return c.explain !== void 0 && (O.explain = Mn(c.explain, Me.explain, "An explanation")), O;
  });
}
function us(e, t, n) {
  const r = Te(n, "An answer is an object."), o = (l) => typeof l == "string" && e.lanes.includes(l) ? l : _("An answer names one of the question’s own columns."), i = (l) => typeof l == "string" && e.cards.includes(l) ? l : _("An answer names the question’s own answer chips.");
  if (t === "single" || t === "truefalse")
    return ve(r, ["lane"], "This answer"), { lane: o(r.lane) };
  if (t === "multi") {
    ve(r, ["lanes"], "This answer"), (!Array.isArray(r.lanes) || r.lanes.length < 1 || r.lanes.length > e.lanes.length) && _("A choose-all answer names 1 to " + e.lanes.length + " columns.");
    const l = r.lanes.map(o);
    return new Set(l).size !== l.length && _("Name each column once."), { lanes: l };
  }
  if (t === "order") {
    ve(r, ["order"], "This answer"), (!Array.isArray(r.order) || r.order.length !== e.cards.length) && _("An order answer lists every chip once, first to last.");
    const l = r.order.map(i);
    return new Set(l).size !== l.length && _("An order answer lists every chip once, first to last."), { order: l };
  }
  if (t === "sort") {
    ve(r, ["lanes"], "This answer");
    const l = Te(r.lanes, "A sort answer puts every chip in one of the question’s columns.");
    Object.keys(l).length !== e.cards.length && _("A sort answer puts every chip in one of the question’s columns.");
    const h = {};
    for (const [w, g] of Object.entries(l)) h[i(w)] = o(g);
    return { lanes: h };
  }
  ve(r, ["pairs"], "This answer");
  const s = Te(r.pairs, "A match answer pairs every chip with a column.");
  Object.keys(s).length !== e.cards.length && _("A match answer pairs every chip with a column.");
  const c = {};
  for (const [l, h] of Object.entries(s)) c[i(l)] = o(h);
  return { pairs: c };
}
function Pn(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
function Pd(e, t) {
  const n = Te(t, "The answers are an object, by keyRef."), r = Pn(e) ?? _("This board is not a knowledge check: it has no answer rule."), o = {};
  for (const [i, s] of Object.entries(n)) {
    const c = r.questions.find((h) => h.keyRef === i) ?? _("No question on this board keeps its answer under " + i + ".");
    if (!Cn(c.type)) {
      o[i] = ps(e, c, s);
      continue;
    }
    const l = e.quiz.questions.find((h) => h.qid === c.qid);
    o[i] = us(l, c.type, s);
  }
  return o;
}
function Cr(e, t) {
  const n = e.quiz ?? _("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && _("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = Te(o, "A placement is an object.");
    ve(i, ["cardId", "laneId", "index"], "A placement");
    const s = Be(i.cardId, "A placement names a chip by its ID."), c = Be(i.laneId, "A placement names a column by its ID."), l = n.questions.find((w) => w.cards.includes(s)) ?? _("That chip is not an answer on this board.");
    r.has(s) && _("Place each chip once."), r.add(s), c !== n.tray && !l.lanes.includes(c) && _("That chip answers question " + (n.questions.indexOf(l) + 1) + ": put it in one of its columns.");
    const h = i.index === void 0 ? 0 : i.index;
    return (typeof h != "number" || !Number.isInteger(h) || h < 0 || h > 24) && _("A placement’s place is a whole number from 0 to 24."), { cardId: s, laneId: c, index: h };
  });
}
function Rd(e, t) {
  const n = Cr(e, t), r = new Map(n.map((l) => [l.cardId, l])), o = e.cards.map((l) => r.has(l.id) ? { ...l, laneId: r.get(l.id).laneId } : { ...l }), i = (l, h) => r.has(l.id) ? r.get(l.id).index : 25 + h, s = o.map((l, h) => ({ card: l, i: h, r: i(l, h) })), c = e.lanes.flatMap((l) => s.filter((h) => h.card.laneId === l.id).sort((h, w) => h.r - w.r || h.i - w.i).map((h) => h.card));
  return { ...e, cards: c };
}
function _d(e, t) {
  const n = e.quiz ?? _("This board is not a knowledge check."), r = n.questions.find((h) => h.qid === t) ?? _("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((h) => o.has(h.id)).map((h) => {
    const w = r.lanes.indexOf(h.id);
    return w >= 0 && r.labels ? { ...h, label: r.labels[w] } : { ...h };
  }), s = new Set(r.cards), c = Pn(e), l = e.behaviour && c ? { ...e.behaviour, rules: e.behaviour.rules.map((h) => h.id === c.id ? { ...h, questions: c.questions.filter((w) => w.qid === t) } : h) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((h) => s.has(h.id)).map((h) => ({ ...h })),
    quiz: { ...n, questions: [{ ...r }] },
    ...l && { behaviour: l }
  };
}
const Ye = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function jd(e, t, n) {
  return Ol(e, { t: "placements", placements: t }, n);
}
function vl(e, t, n) {
  const r = e.quiz ?? _("This board is not a knowledge check."), o = Pn(e) ?? _("This board is not a knowledge check: it has no answer rule."), i = Cr(e, t), s = new Map(i.filter((l) => l.laneId !== r.tray).map((l) => [l.cardId, l.laneId])), c = o.questions.map((l) => {
    const h = r.questions.find((S) => S.qid === l.qid), w = r.questions.indexOf(h) + 1, g = n[l.keyRef] ?? _("Question " + w + " has no answer kept yet. Ask an editor to set it.");
    Cn(l.type) || _("Question " + w + " is answered on its own board, not with chips in columns.");
    const y = us(h, l.type, g), M = {};
    let x = 0, O = 1, P = "";
    const L = h.cards.filter((S) => s.has(S));
    if (l.type === "single" || l.type === "truefalse") {
      const S = y.lane;
      for (const C of L) M[C] = s.get(C) === S;
      x = L.length && M[L[0]] ? 1 : 0, L.length || (P = "No answer yet.");
    } else if (l.type === "multi") {
      const S = new Set(y.lanes), C = new Set(L.map((q) => s.get(q)));
      O = h.lanes.length, x = h.lanes.filter((q) => C.has(q) === S.has(q)).length;
      for (const q of L) M[q] = S.has(s.get(q));
      const R = [...S].filter((q) => !C.has(q)).length, B = [...C].filter((q) => !S.has(q)).length;
      x < O && (P = [B && Ye(B, "choice") + " should not be chosen", R && Ye(R, "more choice") + " to choose"].filter(Boolean).join(", ") + ".");
    } else if (l.type === "order") {
      const S = y.order;
      O = S.length, S.forEach((C, R) => {
        s.has(C) && (M[C] = s.get(C) === h.lanes[R], M[C] && (x += 1));
      }), x < O && (P = Ye(x, "chip") + " of " + O + " in the right place.");
    } else if (l.type === "sort") {
      const S = y.lanes;
      O = h.cards.length;
      for (const C of h.cards)
        s.has(C) && (M[C] = s.get(C) === S[C], M[C] && (x += 1));
      x < O && (P = Ye(x, "chip") + " of " + O + " sorted right.");
    } else {
      const S = y.pairs;
      O = h.cards.length;
      for (const C of h.cards)
        s.has(C) && (M[C] = s.get(C) === S[C], M[C] && (x += 1));
      x < O && (P = Ye(x, "match", "matches") + " of " + O + " right.");
    }
    const u = x === O, A = [u ? "Question " + w + ": right." : "Question " + w + ": not quite. " + P, l.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    return { qid: l.qid, type: l.type, correct: u, points: x, max: O, sentence: A, marks: M };
  });
  return { score: c.reduce((l, h) => l + h.points, 0), max: c.reduce((l, h) => l + h.max, 0), perQuestion: c };
}
function qd(e) {
  return e.score + " of " + e.max;
}
const vi = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function zd(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? vi.right : vi.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
function Wd(e) {
  return "Grades " + Ye(e.questions.length, "question") + ". The answers are kept apart from the board.";
}
function Dd(e, t, n) {
  const r = e.quiz;
  if (!r || r.mode !== "practice" || n.to === r.tray) return null;
  const o = r.questions.find((w) => w.cards.includes(n.card.id));
  if (!o) return null;
  const i = r.questions.indexOf(o) + 1, s = o.lanes.indexOf(n.to);
  if (s < 0) return { sentence: "That chip answers question " + i + ". Put it in one of its own columns." };
  const c = o.labels?.[s] ?? e.lanes.find((w) => w.id === n.to)?.label ?? kl(s + 1), l = Pn(e)?.questions.find((w) => w.qid === o.qid), h = t.cards.filter((w) => w.id !== n.card.id && w.laneId === n.to && o.cards.includes(w.id));
  return l && (l.type === "order" || l.type === "single" || l.type === "truefalse") && h.length ? { sentence: c + " already holds an answer to question " + i + "." } : null;
}
const xl = {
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
function Al(e, t) {
  return t === "place" ? e.axis?.mode === "place" ? null : "A timeline question is answered on a timeline: a board of kind axis that places chips." : t === "estimate" ? e.axis?.mode === "estimate" ? null : "An estimate is answered on an estimate board: a board of kind axis that takes a number." : t === "tree" ? e.kind === "nest" && e.nest?.layout === "tree" ? null : "A tree question is answered on a nested board drawn as a tree." : t === "slot" ? e.lanes?.some((n) => n.station) ? null : "A flow is answered on a board of stations (its slots)." : (e.cards?.length ?? 0) >= 2 ? null : "A ranking needs 2 or more cards to put in order.";
}
function Il(e, t) {
  e.length !== 1 && _("A timeline, estimate, ranking, tree or flow is one question on its own board.");
  const n = Te(e[0], "A question is an object.");
  ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs", "at", "value", "parent", "slot"].some((s) => s in n) && _("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), ve(n, ["qid", "type", "keyRef", "explain"], "A question");
  const r = n.type;
  cs.includes(r) && _(xl[r] + " is not available yet.");
  const o = Al(t, r);
  o && _(o);
  const i = { qid: Be(n.qid, "Question IDs are short alphanumeric slugs."), type: r, keyRef: Be(n.keyRef, "Name where a question’s answer is kept with a short slug.") };
  return n.explain !== void 0 && (i.explain = Mn(n.explain, Me.explain, "An explanation")), [i];
}
const ir = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : _(t), In = (e, t, n) => {
  const r = ir(t, n + " is a number.");
  return (r < e.min || r > e.max || e.scale === "log" && r <= 0) && _(n + " is on the axis, from " + e.min + " to " + e.max + "."), r;
}, fs = (e) => new Set((e.cards ?? []).map((t) => t.id));
function hs(e) {
  const t = new Set(e.behaviour?.rules.filter((n) => n.kind === "locked" && n.on).flatMap((n) => n.cards) ?? []);
  return (e.cards ?? []).map((n) => n.id).filter((n) => !t.has(n));
}
function ps(e, t, n) {
  const r = Te(n, "An answer is an object."), o = fs(e), i = (w) => typeof w == "string" && o.has(w) ? w : _("An answer names the board’s own cards."), s = (w, g) => {
    const y = Te(w, "A tolerance says how near counts: full and half.");
    ve(y, g ? ["kind", "full", "half"] : ["full", "half"], "A tolerance");
    const M = ir(y.full, "A tolerance’s full mark is a number."), x = ir(y.half, "A tolerance’s half mark is a number.");
    return (M < 0 || x < M) && _("A tolerance’s half mark is at least its full mark, and neither is below 0."), g && y.kind !== "ratio" && y.kind !== "abs" && _("A tolerance is ratio or abs."), g ? { kind: y.kind, full: M, half: x } : { full: M, half: x };
  };
  if (t.type === "place") {
    const w = e.axis ?? _("A timeline question needs its axis.");
    ve(r, ["at", "tolerance"], "This answer");
    const g = Te(r.at, "A timeline answer gives each chip its true value."), y = hs(e);
    Object.keys(g).length !== y.length && _("A timeline answer gives every chip its true value.");
    const M = { at: {} };
    for (const [x, O] of Object.entries(g))
      y.includes(x) || _("A timeline answer names the board’s own chips."), M.at[x] = In(w, O, "A chip’s true value");
    return r.tolerance !== void 0 && (M.tolerance = s(r.tolerance, !1)), M;
  }
  if (t.type === "estimate") {
    const w = e.axis ?? _("An estimate needs its axis.");
    ve(r, ["value", "tolerance"], "This answer");
    const g = { value: In(w, r.value, "The true number") };
    return r.tolerance !== void 0 && (g.tolerance = s(r.tolerance, !0)), g;
  }
  if (t.type === "rank") {
    ve(r, ["order"], "This answer"), (!Array.isArray(r.order) || r.order.length < 2 || r.order.length > Me.sortCards) && _("A ranking answer lists 2 to " + Me.sortCards + " cards, first to last.");
    const w = r.order.map(i);
    return new Set(w).size !== w.length && _("A ranking answer lists each card once."), { order: w };
  }
  if (t.type === "tree") {
    ve(r, ["parent"], "This answer");
    const w = Te(r.parent, "A tree answer gives each card its parent.");
    Object.keys(w).length || _("A tree answer gives each card its parent.");
    const g = {};
    for (const [y, M] of Object.entries(w))
      i(y), M === y && _("A card does not sit under itself."), g[y] = M === null ? null : i(M);
    return ms(e, g) && _("A tree answer has no loops: a card is never under its own branch."), { parent: g };
  }
  ve(r, ["slot", "captions"], "This answer");
  const c = Te(r.slot, "A flow answer gives each slot its card.");
  Object.keys(c).length || _("A flow answer gives each slot its card.");
  const l = {};
  for (const [w, g] of Object.entries(c))
    e.lanes?.some((y) => y.id === w && y.station) || _("A flow answer names the board’s own slots."), l[w] = i(g);
  if (new Set(Object.values(l)).size !== Object.values(l).length && _("A flow answer puts each card in one slot."), r.captions === void 0) return { slot: l };
  const h = {};
  for (const [w, g] of Object.entries(Te(r.captions, "A slot’s caption is plain words.")))
    w in l || _("A caption names one of the flow’s own slots."), h[w] = Mn(g, 160, "A slot’s caption");
  return { slot: l, captions: h };
}
function ms(e, t) {
  const n = (r) => r in t ? t[r] : (e.cards ?? []).find((o) => o.id === r)?.parentId ?? null;
  for (const r of Object.keys(t)) {
    const o = /* @__PURE__ */ new Set([r]);
    for (let i = n(r); i; i = n(i)) {
      if (o.has(i)) return !0;
      o.add(i);
    }
  }
  return !1;
}
function Sl(e) {
  return e.behaviour?.rules.find((n) => n.kind === "rangeWidth" && n.on) ?? null;
}
function Fd(e, t) {
  if (Array.isArray(t)) return { t: "placements", placements: xi(e, t) };
  const n = Te(t, "An answer is an object or a list of placements."), r = n.t;
  gl.includes(r) || _("An answer is placements, values, ranges, order or parents.");
  const o = fs(e), i = (c, l = "An answer") => typeof c == "string" && o.has(c) ? c : _(l + " names the board’s own cards.");
  if (r === "placements")
    return ve(n, ["t", "placements"], "This answer"), { t: r, placements: xi(e, n.placements) };
  if (r === "values" || r === "ranges") {
    ve(n, ["t", "at"], "This answer");
    const c = e.axis ?? _("This board has no axis to place values on.");
    r === "values" && c.range && _("This estimate takes a range: a low and a high end."), r === "ranges" && (!c.range || c.mode !== "estimate") && _("This board takes values, not ranges.");
    const l = Te(n.at, "Values are given by card.");
    Object.keys(l).length > 24 && _("Send up to 24 values.");
    const h = new Set(c ? (e.cards ?? []).map((y) => y.id).filter((y) => !hs(e).includes(y)) : []);
    if (r === "values") {
      const y = {};
      for (const [M, x] of Object.entries(l))
        i(M), h.has(M) && _("That card is fixed on the axis."), y[M] = In(c, x, "A value");
      return { t: r, at: y };
    }
    const w = Sl(e), g = {};
    for (const [y, M] of Object.entries(l)) {
      i(y), (!Array.isArray(M) || M.length !== 2) && _("A range is a low and a high end.");
      const x = M, O = In(c, x[0], "A range’s low end"), P = In(c, x[1], "A range’s high end");
      O > P && _("A range’s low end is at most its high end.");
      const L = ls(c, O, P);
      w?.min !== void 0 && L < w.min - 1e-9 && _("This range is narrower than the board allows."), w?.max !== void 0 && L > w.max + 1e-9 && _("This range is wider than the board allows: commit to a narrower band."), g[y] = [O, P];
    }
    return { t: r, at: g };
  }
  if (r === "order") {
    ve(n, ["t", "order"], "This answer"), (!Array.isArray(n.order) || n.order.length < 1 || n.order.length > 24) && _("A ranking lists 1 to 24 cards, first to last.");
    const c = n.order.map((l) => i(l, "A ranking"));
    return new Set(c).size !== c.length && _("A ranking lists each card once."), { t: r, order: c };
  }
  if (r === "parents") {
    ve(n, ["t", "parent"], "This answer");
    const c = Te(n.parent, "A tree answer gives cards their parents.");
    Object.keys(c).length > 40 && _("Send up to 40 parents.");
    const l = {};
    for (const [h, w] of Object.entries(c))
      i(h, "A tree answer"), w === h && _("A card does not sit under itself."), l[h] = w === null ? null : i(w, "A tree answer");
    return ms(e, l) && _("A card can’t sit under its own branch."), { t: r, parent: l };
  }
  return _({ edges: "Connecting cards", points: "Placing cards on a 2 by 2", flags: "Flagging a picture", route: "Choosing a path" }[r] + " is not answered on a board yet.");
}
function xi(e, t) {
  if (e.quiz) return Cr(e, t);
  e.lanes.some((r) => r.station) || _("This board is not answered with placements."), (!Array.isArray(t) || t.length > 24) && _("Send up to 24 placements.");
  const n = /* @__PURE__ */ new Set();
  return t.map((r) => {
    const o = Te(r, "A placement is an object.");
    ve(o, ["cardId", "laneId", "index"], "A placement");
    const i = Be(o.cardId, "A placement names a card by its ID."), s = Be(o.laneId, "A placement names a slot by its ID.");
    e.cards.some((l) => l.id === i) || _("That card is not on this board."), e.lanes.some((l) => l.id === s) || _("That slot is not on this board."), n.has(i) && _("Place each card once."), n.add(i);
    const c = o.index === void 0 ? 0 : o.index;
    return (typeof c != "number" || !Number.isInteger(c) || c < 0 || c > 24) && _("A placement’s place is a whole number from 0 to 24."), { cardId: i, laneId: s, index: c };
  });
}
const Ho = (e) => Math.round(e * 1e3) / 1e3, Ai = { place: ["values"], estimate: ["values", "ranges"], rank: ["order"], tree: ["parents"], slot: ["placements"] };
function Ol(e, t, n) {
  const r = Array.isArray(t) ? { t: "placements", placements: t } : t, o = Pn(e) ?? _("This board is not a knowledge check: it has no answer rule.");
  if (r.t === "placements" && e.quiz && o.questions.every((s) => Cn(s.type))) return vl(e, r.placements, n);
  const i = o.questions.map((s, c) => {
    const l = c + 1;
    ds(s.type) || _("Question " + l + " is answered with chips in columns.");
    const h = s.type;
    Ai[h].includes(r.t) || _("Question " + l + " takes " + Ai[h].join(" or ") + ", not " + r.t + ".");
    const w = n[s.keyRef] ?? _("Question " + l + " has no answer kept yet. Ask an editor to set it."), g = ps(e, s, w), y = h === "place" ? Cl(e, r, g) : h === "estimate" ? Ll(e, r, g) : h === "rank" ? $l(r, g) : h === "tree" ? Nl(e, r, g) : Pl(r, g), M = y.points >= y.max - 1e-9, O = [M ? "Question " + l + ": right." : y.points > 0 ? "Question " + l + ": close." : "Question " + l + ": not quite.", y.note, s.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim(), P = { qid: s.qid, type: h, correct: M, points: Ho(y.points), max: y.max, sentence: O, marks: y.marks, partial: y.max ? Ho(y.points / y.max) : 0 };
    return y.truth && (P.truth = y.truth), P;
  });
  return { score: Ho(i.reduce((s, c) => s + c.points, 0)), max: i.reduce((s, c) => s + c.max, 0), perQuestion: i };
}
function Cl(e, t, n) {
  const r = e.axis, o = n.tolerance ?? { full: 0, half: 1 }, i = {}, s = {};
  let c = 0, l = 0, h = 0;
  const w = Object.keys(n.at);
  for (const M of w) {
    if (!(M in t.at)) {
      s[M] = "off";
      continue;
    }
    const x = ls(r, t.at[M], n.at[M]);
    s[M] = x <= o.full + 1e-9 ? "full" : x <= o.half + 1e-9 ? "half" : "off", i[M] = s[M] === "full", s[M] === "full" ? (c += 1, l++) : s[M] === "half" && (c += 0.5, h++);
  }
  const g = w.filter((M) => M in t.at).length, y = l === w.length ? "" : (g < w.length ? Ye(w.length - g, "chip") + " not placed yet. " : "") + Ye(l, "chip") + " of " + w.length + " on the spot" + (h ? ", " + h + " close" : "") + ".";
  return { points: c, max: w.length, note: y, marks: i, truth: { t: "values", at: { ...n.at }, close: s } };
}
function Ml(e, t, n, r) {
  return t === "abs" ? Math.abs(n - r) : e.scale === "log" ? Math.max(n / r, r / n) - 1 : r === 0 ? Math.abs(n) : Math.abs(n - r) / Math.abs(r);
}
function Tl(e, t, n, r, o) {
  return t === "abs" ? r - n : e.scale === "log" ? r / n - 1 : o === 0 ? r - n : (r - n) / Math.abs(o);
}
function Ll(e, t, n) {
  const r = e.axis, o = r.max - r.min, i = n.tolerance ?? (r.scale === "log" ? { kind: "ratio", full: 0.25, half: 1 } : { kind: "abs", full: o * 0.02, half: o * 0.1 }), s = Object.keys(t.at), c = s[0] ?? "guess";
  s.length > 1 && _("An estimate takes one answer.");
  const l = {};
  let h = 0, w = "", g = "off";
  if (!s.length) w = "No estimate yet.";
  else if (t.t === "values") {
    const y = t.at[c], M = Ml(r, i.kind, y, n.value);
    g = M <= i.full + 1e-9 ? "full" : M <= i.half + 1e-9 ? "half" : "off", h = g === "full" ? 1 : g === "half" ? 0.5 : 0, w = g === "full" ? "Spot on." : g === "half" ? "Near, a little " + (y > n.value ? "high" : "low") + "." : "Your estimate was too " + (y > n.value ? "high" : "low") + ".", l[c] = g === "full";
  } else {
    const [y, M] = t.at[c], x = y <= n.value + 1e-9 && n.value <= M + 1e-9, O = Tl(r, i.kind, y, M, n.value) <= i.full + 1e-9;
    g = x ? O ? "full" : "half" : "off", h = g === "full" ? 1 : g === "half" ? 0.5 : 0, w = x ? O ? "Your range held the answer, and it was narrow: well calibrated." : "Your range held the answer. Narrower next time?" : "The answer was outside your range. Widen it when you are unsure.", l[c] = g === "full";
  }
  return { points: h, max: 1, note: w, marks: l, truth: { t: "values", at: { [c]: n.value }, close: { [c]: g } } };
}
function El(e, t) {
  const n = new Map(e.map((o, i) => [o, i]));
  let r = 0;
  for (let o = 0; o < t.length; o++) for (let i = o + 1; i < t.length; i++) {
    const s = n.get(t[o]), c = n.get(t[i]);
    (s === void 0 || c === void 0 || s > c) && r++;
  }
  return r;
}
function $l(e, t) {
  const n = t.order.length, r = n * (n - 1) / 2, o = El(e.order, t.order), i = r ? n * (1 - o / r) : n, s = e.order.filter((h) => t.order.includes(h)), c = {};
  s.forEach((h, w) => {
    c[h] = t.order[w] === h;
  });
  const l = o === 0 ? "" : Ye(o, "pair") + " of " + r + " the other way round.";
  return { points: i, max: n, note: l, marks: c, truth: { t: "order", order: [...t.order] } };
}
function Nl(e, t, n) {
  const r = (y) => y ? e.cards.find((M) => M.id === y)?.parentId ?? null : null, o = (y) => y === null ? null : y in t.parent ? t.parent[y] : r(y), i = (y) => y === null ? null : y in n.parent ? n.parent[y] : r(y), s = {};
  let c = 0, l = 0, h = 0;
  const w = Object.keys(n.parent);
  for (const y of w) {
    const M = o(y), x = n.parent[y];
    if (M === x) {
      c += 1, l++, s[y] = !0;
      continue;
    }
    y in t.parent && (s[y] = !1), M !== null && x !== null && (o(M) === x || M === i(x)) && (c += 0.5, h++);
  }
  const g = l === w.length ? "" : Ye(l, "card") + " of " + w.length + " under the right parent" + (h ? ", " + h + " on the right branch" : "") + ".";
  return { points: c, max: w.length, note: g, marks: s, truth: { t: "parents", parent: { ...n.parent } } };
}
function Pl(e, t) {
  const n = new Map(e.placements.map((l) => [l.cardId, l.laneId])), r = new Map(e.placements.map((l) => [l.laneId, l.cardId])), o = {};
  for (const l of e.placements) l.laneId in t.slot && (o[l.cardId] = t.slot[l.laneId] === l.cardId);
  const i = Object.keys(t.slot), s = i.filter((l) => r.get(l) === t.slot[l] && n.get(t.slot[l]) === l).length, c = s === i.length ? "" : Ye(s, "slot") + " of " + i.length + " filled right.";
  return { points: s, max: i.length, note: c, marks: o, truth: { t: "slots", slot: { ...t.slot }, ...t.captions && { captions: { ...t.captions } } } };
}
const Rl = ["after-answer", "always", "host"];
function Bd(e) {
  if (!Rl.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function _l(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e, r = Object.keys(n).find((s) => s !== "counts" && s !== "viewer");
  if (r) throw new Error("A tally does not take " + r + ".");
  if (n.viewer !== void 0 && n.viewer !== "host") throw new Error("A tally’s viewer is the host or left out.");
  const o = n.viewer === "host" ? { viewer: "host" } : {};
  if (n.counts === void 0) return o;
  if (!n.counts || typeof n.counts != "object" || Array.isArray(n.counts)) throw new Error("A tally counts by column.");
  const i = {};
  for (const [s, c] of Object.entries(n.counts)) {
    if (!t.includes(s)) throw new Error("A tally counts a column that is not on the board.");
    if (typeof c != "number" || !Number.isInteger(c) || c < 0 || c > 1e9) throw new Error("A tally counts whole numbers.");
    i[s] = c;
  }
  return { ...o, counts: i };
}
function Hd(e) {
  return e.show === "always" ? "Each column shows what share of everyone chose it." : e.show === "host" ? "Only the host sees what share of everyone chose each column." : "Each column shows what share of everyone chose it, once you have answered.";
}
function jl(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function ws(e) {
  const t = e.quiz;
  if (!t) return !0;
  const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
  return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function ql(e) {
  const t = e.quiz?.tray, n = {};
  for (const r of e.lanes)
    r.id !== t && (n[r.id] = e.tally?.counts ? e.tally.counts[r.id] ?? 0 : e.cards.filter((o) => o.laneId === r.id).length);
  return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function zl(e, t, n) {
  const r = new Set(e.behaviour?.rules.filter((g) => g.kind === "write" && g.on).map((g) => g.card) ?? []), o = e.cards.filter((g) => g.laneId === t);
  if (r.size && o.length && o.every((g) => r.has(g.id))) return n ? "Your answer" : "";
  const i = jl(e);
  if (!i || t === e.quiz?.tray) return null;
  const s = e.tally?.viewer === "host";
  if (i.show === "host" && !s) return null;
  if (i.show === "after-answer" && !s && !ws(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: c, total: l } = ql(e), h = c[t] ?? 0, w = l ? Math.round(100 * h / l) : 0;
  return n ? w + " percent, " + h + " of " + l : w + "% · " + h;
}
const Wl = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), sr = (e) => {
  const [t, n, r] = e.map(Wl);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, Dl = (e, t) => {
  const [n, r] = [sr(e), sr(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function gs(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; sr(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(Dl(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const Ii = Object.freeze({
  backgroundColor: Wo.sticky.style.backgroundColor,
  textColor: Wo.sticky.style.foregroundColor,
  borderColor: gs(Wo.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), Gd = "#fffdf6", Fl = 48, Rt = 44, At = 4, It = 40, Mr = 22, ys = 84, Si = (e) => Math.min(Rt, Math.max(Mr, Math.ceil(e * 1.45) + 14)), Tr = 98, Bl = 88, Hl = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function ks(e, t, n, r = 228, o = Mr, i = !0) {
  if (!i) {
    const w = Math.min(r, n), g = t + Tr - At - o, y = { x: e + 8, y: t + 6, width: r, height: Math.max(It, g - At - (t + 6)) }, M = { x: e + 8 + Math.round((r - w) / 2), y: g, width: w, height: o };
    return { label: y, counter: M, strip: { x: e + 8, y: y.y + It + At, width: r, height: Rt } };
  }
  const s = { x: e + 8, y: t + 6, width: r - Fl, height: It }, c = s.y + s.height + At, l = Math.min(ys, n), h = { x: e + 8 + r - Rt - At - l, y: c + (Rt - o) / 2, width: l, height: o };
  return { label: s, counter: h, strip: { x: e + 8, y: c, width: r, height: Rt } };
}
function Gl(e, t, n, r = 228, o = Mr, i = It) {
  const s = Math.min(ys, n), c = Math.max(It, Math.min(i, Tr - 6 - At)), l = { x: e + 8, y: t + 6, width: r - s - At, height: c }, h = { x: e + 8 + r - s, y: t + 6 + Math.max(0, Math.round((It - o) / 2)), width: s, height: o };
  return { label: l, counter: h, strip: { x: e + 8, y: l.y + It + At, width: r, height: Rt } };
}
function Ul(e, t, n) {
  const r = Math.max(1, Math.floor(n / (t * 0.55)));
  return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function Oi(e, t, n, r) {
  for (let h = t; h > 11; h--) {
    const w = Math.max(1, Math.floor(n / (h * 0.55)));
    if (e.split(`
`).reduce((y, M) => y + Math.max(1, Math.ceil(M.length / w)), 0) * h * 1.3 <= r) return { text: e, fontSize: h };
  }
  const o = Math.min(t, 11), s = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= s) return { text: e, fontSize: o };
  const c = e.slice(0, Math.max(1, s - 1)), l = c.lastIndexOf(" ");
  return { text: (l > s / 2 ? c.slice(0, l) : c).trimEnd() + "…", fontSize: o };
}
function Ud(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function Ql(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), s = e.find((l) => l.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((l) => l.name === "caption-" + i) : void 0), c = s?.name.startsWith("lane-") ? e.find((l) => l.name === "caption-" + i && l.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...s && { label: r(s) }, ...c && { caption: r(c) } };
  }) };
}
const Tn = 5, bs = (e) => e.points ?? 1;
function ar(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? bs(r) : 0), 0);
}
function Kl(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (l) => ({ laneId: l, label: e.lanes.find((h) => h.id === l)?.label ?? l, weight: ar(e, l) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, s = i > 0 ? "for" : i < 0 ? "against" : "even", c = !r.weight && !o.weight ? "Nothing weighed yet" : s === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (s === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: s, score: i, words: c };
}
function Yl(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= Tn ? { label: n[1].trim(), weight: r } : { label: t };
}
const Qd = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function Kd(e) {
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
    const s = /* @__PURE__ */ new Set([i.id]);
    let c = i.after;
    for (; c !== null; ) {
      if (s.has(c) || !r.has(c) || o.includes(i.id) && !o.includes(c)) return null;
      s.add(c), c = r.get(c).after;
    }
  }
  return { kind: "moon-gallery", version: 1, panels: n, hung: o };
}
function Jl(e, t) {
  const n = e.panels.find((r) => r.id === t);
  return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function Yd(e, t) {
  return Jl(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const vs = ["firstPrint", "secondPrint", "thirdPrint"], xs = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function Jd(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const t = e;
  if (t.kind !== void 0 && t.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (t.version !== 1) throw new Error("Unknown darkroom version.");
  if (t.route !== null && t.route !== "start" && t.route !== "opener") throw new Error("Unknown return path.");
  const n = { ...xs, route: t.route };
  for (const r of vs) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function Zd(e = new URLSearchParams()) {
  const t = { ...xs };
  for (const r of vs) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (t[r] = o);
  }
  const n = e.get("route");
  return (n === "start" || n === "opener") && (t.route = n), t;
}
function Vd(e) {
  const t = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + t;
}
const _t = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), Zl = /^[A-Za-z0-9][A-Za-z0-9_:.-]{0,127}$/;
function Xd(e) {
  if (e.after !== "answer") throw new Error("A reveal shows its notes after an answer.");
  if (!Array.isArray(e.notes) || e.notes.length < 1 || e.notes.length > _t.revealNotes)
    throw new Error("A reveal shows 1 to " + _t.revealNotes + " notes.");
  const t = e.notes.map((n) => {
    if (typeof n != "string" || !Zl.test(n)) throw new Error("A reveal names its notes by their IDs.");
    return n;
  });
  if (new Set(t).size !== t.length) throw new Error("A reveal names each note once.");
  return { after: "answer", notes: t };
}
function eu(e, t) {
  if (typeof e.card != "string" || !t.cards.some((r) => r.id === e.card)) throw new Error("A write rule names a card that is on the board.");
  if (t.quiz?.questions.some((r) => r.cards.includes(e.card))) throw new Error("An answer chip moves; it is not written in. Name another card.");
  const n = e.maxChars;
  if (typeof n != "number" || !Number.isInteger(n) || n < _t.writeMin || n > _t.writeMax)
    throw new Error("A written answer has room for " + _t.writeMin + " to " + _t.writeMax + " characters.");
  if (e.private !== void 0 && typeof e.private != "boolean") throw new Error("A written answer is private or not.");
  return { card: e.card, maxChars: n, private: e.private !== !1 };
}
const Vl = (e, t) => e + " " + t + (e === 1 ? "" : "s");
function tu(e) {
  return (e.notes.length === 1 ? "One note stays hidden" : Vl(e.notes.length, "note") + " stay hidden") + " until you answer.";
}
function nu(e, t) {
  const n = t.cards.find((o) => o.id === e.card), r = t.lanes.find((o) => o.id === n?.laneId)?.label;
  return (r ? "The card in " + r : "The card") + " is yours to write in, up to " + e.maxChars + " characters" + (e.private ? "; only you see it." : ".");
}
function Ci(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function Zn(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function Mi(e, t) {
  const n = String(t ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim(), r = e.private ? e.maxChars : Math.min(e.maxChars, _t.cardLabel);
  return Array.from(n).slice(0, r).join("").trimEnd();
}
function Xl(e) {
  const t = { ...e };
  return e.xPos !== void 0 && t.x === void 0 && (t.x = e.xPos, delete t.xPos), e.yPos !== void 0 && t.y === void 0 && (t.y = e.yPos, delete t.yPos), e.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = e.foregroundColor, delete t.foregroundColor), e.shapeHint !== void 0 && t.shape === void 0 && (t.shape = nc(e.shapeHint), delete t.shapeHint), e.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = e.svgString, delete t.svgString), e.blnStraight !== void 0 && (t.isStraightLine = e.blnStraight, delete t.blnStraight), tc(t), t;
}
function ec(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.width !== void 0 || t.height !== void 0;
}
function tc(e) {
  return e && ec(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function Go(e) {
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
function nc(e) {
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
}, oc = "var(--slatebox-board-font, system-ui, sans-serif)", lr = "http://www.w3.org/2000/svg", Ti = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function ct(e, t, n) {
  const r = document.createElementNS(lr, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", Ti(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", Ti(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
function Jt(e, t, n, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, s = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const c = [];
  for (const l of t)
    if (l.t === "line")
      e.appendChild(ct("line", {
        x1: l.x1,
        y1: l.y1,
        x2: l.x2,
        y2: l.y2,
        "stroke-width": l.width ?? 1,
        ...l.dash ? { "stroke-dasharray": l.dash } : {}
      }, { stroke: l.color }));
    else if (l.t === "rect")
      e.appendChild(ct("rect", {
        x: l.x,
        y: l.y,
        width: Math.max(0, l.w),
        height: Math.max(0, l.h),
        rx: l.rx ?? 0,
        ...l.opacity !== void 0 ? { opacity: l.opacity } : {},
        ...l.role ? { "data-board-layer": l.role } : {}
      }, { fill: l.color }));
    else if (l.t === "text") {
      const h = ct("text", {
        x: l.x,
        y: l.y,
        "font-size": l.size ?? 13,
        "text-anchor": l.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...l.bold ? { "font-weight": 600 } : {},
        ...l.role ? { "data-board-layer": l.role } : {},
        ...l.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: l.color, ...l.halo ? { stroke: l.halo } : {} });
      h.style.setProperty("font-family", l.font ?? oc), l.lines && l.lines.length > 1 ? l.lines.forEach((w, g) => {
        const y = ct("tspan", { x: l.x, dy: g ? l.lineHeight ?? Math.round((l.size ?? 13) * 1.25) : 0 });
        y.textContent = g < l.lines.length - 1 ? w + " " : w, h.appendChild(y);
      }) : h.textContent = l.text, e.appendChild(h);
    } else {
      if (l.unlink && n) {
        const { cardId: h, waitsOn: w, label: g } = l.unlink, y = w + ">" + h, M = r?.armed === y, x = ct("path", {
          d: l.d,
          fill: "none",
          "stroke-width": l.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": y,
          "aria-label": M ? g + ". " + (l.unlink.armed ?? "Tap again to remove it") + "." : g,
          role: "button",
          tabindex: 0,
          ...M ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: M ? Yt.refuse : "transparent" });
        let O = !1;
        x.addEventListener("pointerdown", (P) => {
          P.stopPropagation(), O = P.pointerType === "touch" || P.pointerType === "pen";
        }), x.addEventListener("click", (P) => {
          if (P.stopPropagation(), O && r && r.armed !== y) {
            r.arm(y);
            return;
          }
          r?.arm(null), n(h, w);
        }), x.addEventListener("keydown", (P) => {
          P.key !== "Enter" && P.key !== " " || (P.preventDefault(), P.stopPropagation(), n(h, w));
        }), x.addEventListener("focus", () => {
          x.style.setProperty("stroke", Yt.accept), x.setAttribute("opacity", "0.35");
        }), x.addEventListener("blur", () => {
          M || (x.style.setProperty("stroke", "transparent"), x.removeAttribute("opacity"));
        }), e.appendChild(x), c.push(x);
      } else if (l.pick && o) {
        const { key: h, label: w } = l.pick, g = ct("path", {
          d: l.d,
          fill: "none",
          "stroke-width": l.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": h,
          "data-board-pick": "",
          "aria-label": w,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        g.addEventListener("pointerdown", (y) => y.stopPropagation()), g.addEventListener("click", (y) => {
          y.stopPropagation(), o(h);
        }), g.addEventListener("keydown", (y) => {
          y.key !== "Enter" && y.key !== " " || (y.preventDefault(), y.stopPropagation(), o(h));
        }), g.addEventListener("focus", () => {
          g.style.setProperty("stroke", Yt.accept), g.setAttribute("opacity", "0.35");
        }), g.addEventListener("blur", () => {
          g.style.setProperty("stroke", "transparent"), g.removeAttribute("opacity");
        }), e.appendChild(g), c.push(g);
      }
      if (e.appendChild(ct(
        "path",
        {
          d: l.d,
          fill: "none",
          "stroke-width": l.width ?? 1.5,
          "pointer-events": "none",
          ...l.dash ? { "stroke-dasharray": l.dash } : {},
          ...l.role ? { "data-board-layer": l.role } : {},
          ...l.strokeOpacity !== void 0 ? { "stroke-opacity": l.strokeOpacity } : {},
          ...l.fill ? { "stroke-linecap": "round", "stroke-linejoin": "round" } : {}
        },
        { stroke: l.color === "none" ? "transparent" : l.color, ...l.fill && l.fill !== "none" ? { fill: l.fill } : {} }
      )), l.arrow) {
        const { x: h, y: w, angle: g } = l.arrow;
        e.appendChild(ct("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${h} ${w}) rotate(${g})`, "pointer-events": "none" }, { fill: l.color }));
      }
      if (l.unlink && r?.armed === l.unlink.waitsOn + ">" + l.unlink.cardId && l.arrow) {
        const h = l.arrow.note ?? { x: l.arrow.x - 6, y: l.arrow.y - 14 }, w = ct("text", {
          x: h.x,
          y: h.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: Yt.refuse });
        w.textContent = l.unlink.armed ?? "Tap again to remove this link", e.appendChild(w);
      }
    }
  s && c.find((l) => l.getAttribute("data-board-link") === s)?.focus({ preventScroll: !0 });
}
function Li(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function rc(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(lr, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(lr, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let s = !1;
  const c = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !s && i.parentNode === r && Li(i) && r.appendChild(i);
  }) : null;
  c?.observe(r, { childList: !0 });
  let l = null, h;
  const w = {
    armed: null,
    arm(y) {
      clearTimeout(h), w.armed = y, y && (h = setTimeout(() => w.arm(null), 5e3), l?.[2].announce?.(l[2].boardFocused && l[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), l && g.draw(...l);
    }
  }, g = {
    draw(y, M, x) {
      if (s || !r) return;
      l = [y, M, x];
      const { origin: O } = x, P = t(M ?? y, x, y), L = (S) => S.t === "text" && (S.role === "clamp" || S.role === "refusal") || S.t === "rect" && !!S.role?.startsWith("grip-");
      for (const S of [o, i])
        S.setAttribute("transform", `translate(${O.x} ${O.y})`), S.toggleAttribute("data-workshop-focused", !!x.boardFocused);
      Jt(o, P.filter((S) => !L(S)), x.onUnlink, w, x.onPick), Jt(i, P.filter(L));
      const u = x.above && x.above.parentNode === r ? x.above : null, A = u ? u.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== u) && r.insertBefore(o, A === o ? o.nextSibling : A), i.firstChild && (i.parentNode !== r || Li(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      s = !0, c?.disconnect(), clearTimeout(h), o.remove(), i.remove();
    }
  };
  return g;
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
}, Vn = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, ic = (e) => e.replace(/\.$/, ""), sc = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function Lr(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return ac(e);
  const t = [], n = Kl(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const s = i.severity === "warn" || void 0, c = (l) => t.push(s ? { ...l, warn: s } : l);
    if (i.kind === "bin" && i.lane) c({ icon: "bin", text: Vn(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) c({ icon: "gate", text: Vn(e, i.into) + " needs " + (i.needs ?? []).map((l) => sc[l] ?? l).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) c({ icon: "step", text: "One column at a time", seams: r.slice(1).map((l, h) => [r[h], l]) });
      else {
        const l = i.from, h = i.to.filter((w) => Math.abs(r.indexOf(w) - r.indexOf(l)) === 1).map((w) => [l, w]);
        c({ icon: "oneway", text: Vn(e, l) + " → " + i.to.map((w) => Vn(e, w)).join(" or ") + " only", seams: h });
      }
  }
  return t;
}
function ac(e) {
  if (!qa()) return [];
  let t;
  try {
    t = _e().lines(e);
  } catch {
    return [];
  }
  const n = [];
  for (const r of t) {
    const o = ic(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, s = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    n.push({ icon: s, text: lc(o), ...i && { warn: i } });
  }
  return n;
}
function lc(e) {
  const t = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(t) ? "Weekends skipped" : /^A slip pushes the/i.test(t) ? "A slip pushes what waits" : / is a hard line/i.test(t) ? "Hard line" : /^Every task ends by (.*)$/i.test(t) ? t.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(t) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(t) ? "One stage at a time" : /^A won deal needs an amount$/i.test(t) ? "Won needs an amount" : t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, "") + "…" : t;
}
const St = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function As(e, t, n, r, o = 12) {
  const i = o / 12, s = (l) => l.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (h, w, g) => `A${+w * i} ${+g * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (h, w, g) => `${+(t + +w * i).toFixed(1)},${+(n + +g * i).toFixed(1)}`), c = (l, h = 1.6) => ({ t: "path", d: s(l), color: r, width: h * i });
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
const Er = (e, t, n, r, o) => `M${e + o},${t} H${e + n - o} A${o},${o} 0 0 1 ${e + n},${t + o} V${t + r - o} A${o},${o} 0 0 1 ${e + n - o},${t + r} H${e + o} A${o},${o} 0 0 1 ${e},${t + r - o} V${t + o} A${o},${o} 0 0 1 ${e + o},${t} Z`;
function uo(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + St(e.text, 13 * t, n) + 10 * t);
}
function vn(e, t, n, r, o = {}) {
  const i = 24 * r, s = 10 * r, c = n.icon ? 17 * r : 0, l = o.width ?? uo(n, r, o.bold), h = o.ink ?? ge.chipInk, w = [{
    t: "path",
    d: Er(e, t, l, i, i / 2),
    color: n.warn ? ge.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? ge.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && w.push(...As(n.icon, e + s, t + 6 * r, h, 12 * r));
  const g = o.width !== void 0 && !n.icon;
  return w.push({
    t: "text",
    x: g ? e + l / 2 : e + s + c,
    y: t + 16.5 * r,
    text: n.text,
    color: h,
    size: 13 * r,
    role: o.role ?? "legend",
    ...g && { anchor: "middle" },
    ...o.bold && { bold: !0 }
  }), w;
}
const cc = (e, t) => Math.round(24 * t + St(e.toUpperCase(), 13 * t, !0) * 1.22);
function Ei(e, t, n, r, o = Is) {
  return [
    { t: "path", d: Er(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...As(e, t - 6, n - 6, o.badgeInk)
  ];
}
const Is = {
  title: ge.title,
  chip: ge.chip,
  chipInk: ge.chipInk,
  kicker: ge.focus,
  kickerInk: ge.focusInk,
  badge: ge.badge,
  badgeInk: ge.badgeInk,
  badgeLine: ge.badgeLine
};
function cr(e) {
  const t = e.appearance?.palette;
  if (!t) return Is;
  const n = Vi(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const dc = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function uc(e, t, n, r, o = !0) {
  const i = e.split(/\s+/).filter(Boolean), s = [];
  let c = "";
  for (const w of i) {
    const g = c ? c + " " + w : w;
    c && St(g, t, o) > n ? (s.push(c), c = w) : c = g;
  }
  if (c && s.push(c), s.length <= r) return s;
  const l = s.slice(0, r);
  let h = l[r - 1];
  for (; h.length > 1 && St(h + "…", t, o) > n; ) h = h.replace(/\s*\S+$/, "") || h.slice(0, -1);
  return l[r - 1] = h.replace(/[\s,.;:–-]+$/, "") + "…", l;
}
const fc = "Preview · not added yet", Ln = 6, hc = 2.5, dr = (e) => Math.round(Math.min(Ln, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, to = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function Ss(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(Ln, Math.max(1, n.scale ?? 1)), s = i > hc ? [] : Lr(e), c = 18 * i, l = 30 * i, h = (ee, oe) => {
    const Le = (n.narrow && oe <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (St(ee, 18 * oe, !0) <= Le) return ee;
    const nt = Math.max(3, Math.floor(Le / (18 * oe * 0.58)) - 1);
    return ee.slice(0, nt).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, w = e.callout, g = !w || !!w.text, y = Math.min(i, 1.6), M = 26 * y, x = Math.round(M * 1.24), O = 1.15 * y, P = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, L = w ? uc(w.text ?? e.title, M, P, 4) : [], u = h(e.title, i), A = Math.max(t.width, n.narrow ? 0 : Math.min(640, t.width + 120)), S = [], C = [g ? 2 + St(h(e.title, 1), 18, !0) + 14 : 2];
  n.narrow && s.length && (C[0] = 1 / 0, C.push(2));
  for (const ee of s) {
    const oe = uo(ee, 1);
    let Le = C.findIndex((nt) => nt + oe <= A);
    Le < 0 && (C.push(2), Le = C.length - 1), S.push({ x: C[Le], row: Le, item: ee, width: oe }), C[Le] += oe + 6;
  }
  const R = S.map((ee) => ({ x: r + Math.round(ee.x * i), row: ee.row, item: ee.item, width: uo(ee.item, i) })), B = !g && !R.length ? 0 : Math.max(1, ...R.map((ee) => ee.row + 1)), q = o - 14 * i - B * l, E = 24 * O, T = w ? q - (B ? 6 * i : 0) - L.length * x - 10 * y - E : q, F = w ? cc(w.kicker, O) : 0, fe = w ? r + 2 + Math.max(F, ...L.map((ee) => St(ee, M, !0))) : r, ne = !!(n.focused || n.draft), pe = n.narrow ? 8 : 16, Ie = ne ? { x: r - pe, y: T - 18 * i, width: t.width + 2 * pe, height: o + t.height + pe - (T - 18 * i) } : null, J = Math.max(i, n.tagScale ?? i), V = Ie ? Ie.y - 12 * J : T, We = Math.max(g ? r + 2 + St(u, c, !0) : r, fe);
  return {
    k: i,
    tagK: J,
    legend: s,
    placed: R,
    rows: B,
    title: u,
    titleShown: g,
    titleY: q,
    titleSize: c,
    titleRight: We,
    rowH: l,
    frame: Ie,
    top: V,
    callout: w ? { kicker: w.kicker, y: T, kickerK: O, kickerH: E, kickerWidth: F, prompt: L, promptSize: M, promptLead: x, promptScale: y } : null
  };
}
function ur(e, t, n = {}) {
  const r = Ss(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((w) => w.x + w.width)), s = o ? o.x : 0, c = r.top, l = Math.max(o ? o.x + o.width : t.width, i), h = o ? o.y + o.height : t.height;
  return { x: s, y: c, width: l - s, height: h - c };
}
function $i(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: s, titleShown: c, titleY: l, titleSize: h, rowH: w, frame: g, callout: y } = Ss(e, t, n), M = t.x ?? 0, x = cr(e), O = [];
  if (g) {
    const P = Er(g.x, g.y, g.width, g.height, 18);
    n.focused && O.push({ t: "path", d: P, color: ge.focus, width: 12, strokeOpacity: 0.1, fill: ge.focusTint, role: "focus-glow" }), O.push({
      t: "path",
      d: P,
      color: n.focused ? ge.focus : ge.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (y) {
    O.push(...vn(M + 2, y.y, { text: y.kicker.toUpperCase() }, y.kickerK, { fill: x.kicker, ink: x.kickerInk, bold: !0, role: "board-callout-kicker", width: y.kickerWidth }));
    const P = y.y + y.kickerH + 10 * y.promptScale + y.promptSize * 0.92;
    O.push({
      t: "text",
      x: M + 2,
      y: P,
      text: y.prompt.join(" "),
      lines: y.prompt,
      lineHeight: y.promptLead,
      color: x.title,
      size: y.promptSize,
      bold: !0,
      role: "board-callout",
      font: dc
    });
  }
  c && O.push({ t: "text", x: M + 2, y: l + 19 * r, text: s, color: x.title, size: h, bold: !0, role: "board-title" });
  for (const P of i) O.push(...vn(P.x, l + P.row * w + 2 * r, P.item, r, { fill: x.chip, ink: x.chipInk }));
  if (g) {
    const P = g.y - 12 * o;
    if (n.focused) {
      const L = { text: "Editing" };
      O.push(...vn(g.x + 18, P, L, o, { fill: ge.focus, ink: ge.focusInk, bold: !0, role: "focus-tag" })), O.push(...vn(
        g.x + 18 + uo(L, o, !0) + 6 * o,
        P,
        { text: "Done" },
        o,
        { fill: ge.halo, ink: ge.focus, line: ge.focus, bold: !0, role: "focus-done" }
      ));
    } else
      O.push(...vn(g.x + 18, P, { text: fc }, o, { fill: ge.previewFill, ink: ge.previewInk, bold: !0, role: "draft-tag" }));
  }
  return O;
}
function Ni(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((s) => s.laneId === i);
  for (const i of Lr(e)) {
    const s = i.lane ? o(i.lane) : void 0;
    if (s) {
      const { label: c, strip: l } = ks(s.x, s.y, 0);
      r.push(...Ei(i.icon, c.x + Rt / 2, l.y + l.height / 2, "badge-" + i.lane, cr(e)));
    }
    for (const [c, l] of i.seams ?? []) {
      const h = o(c), w = o(l);
      !h || !w || h.row !== w.row || r.push(...Ei(i.icon, (h.x + h.width + w.x) / 2, h.y + Tr + Bl / 2, "seam-" + c + ">" + l, cr(e)));
    }
  }
  return r;
}
function pc(e) {
  const t = Lr(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const ou = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, Pi = "http://www.w3.org/2000/svg";
function Ri(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function mc(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(Pi, "g") : null, r = typeof document < "u" ? document.createElementNS(Pi, "g") : null;
  for (const w of [n, r])
    w?.setAttribute("data-board-chrome", ""), w?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const s = (w) => ({ layout: w.layout, focused: w.focused, draft: w.draft, scale: w.scale, tagScale: w.tagScale, narrow: w.narrow, places: w.places, room: w.room }), c = (w, g) => {
    const y = ur(w.board, w.size, g);
    return { x: w.origin.x + y.x, y: w.origin.y + y.y, width: y.width, height: y.height };
  }, l = (w) => ({ ...s(w), focused: !1, draft: !1, scale: 1, tagScale: 1 }), h = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(w) {
      if (!i) return null;
      const g = Math.min(i.maxScale ?? Ln, dr(w));
      return c(i, { ...s(i), scale: g, tagScale: i.maxScale === 1 ? 1 : to(w, !!(i.narrow && !i.draft), g) });
    },
    plainBox() {
      return i ? c(i, l(i)) : null;
    },
    paintPlain(w, g) {
      if (!i) return;
      const y = l(i);
      w.removeAttribute("data-workshop-focused"), Jt(w, $i(i.board, { width: i.size.width, height: i.size.height }, y)), g && (g.removeAttribute("data-workshop-focused"), Jt(g, Ni(i.board, y)));
    }
  };
  return Ri(e).add(h), {
    draw(w) {
      if (o || !t || !n || !r) return;
      i = w;
      const g = s(w);
      for (const x of [n, r])
        x.setAttribute("transform", `translate(${w.origin.x} ${w.origin.y})`), x.toggleAttribute("data-workshop-focused", !!w.focused), x.toggleAttribute("data-workshop-draft", !!w.draft), x.setAttribute("data-board-scope", w.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", pc(w.board)), Jt(n, $i(w.board, { width: w.size.width, height: w.size.height }, g)), Jt(r, Ni(w.board, g));
      const y = n.querySelector('[data-board-layer="focus-done-box"]');
      if (y && w.onDone) {
        const x = w.onDone;
        y.setAttribute("role", "button"), y.setAttribute("tabindex", "0"), y.setAttribute("aria-label", "Done changing " + w.board.title), y.setAttribute("pointer-events", "all"), y.setAttribute("cursor", "pointer"), y.addEventListener("pointerdown", (O) => O.stopPropagation()), y.addEventListener("click", (O) => {
          O.stopPropagation(), x();
        }), y.addEventListener("keydown", (O) => {
          const P = O.key;
          P !== "Enter" && P !== " " || (O.preventDefault(), O.stopPropagation(), x());
        });
      }
      const M = w.under && w.under.parentNode === t ? w.under : null;
      M ? n.nextSibling !== M && t.insertBefore(n, M) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
    },
    pulse() {
      if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
      const w = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], g = w.length ? w : [...n.querySelectorAll('[data-board-layer="board-title"]')];
      let y = !1;
      for (const M of g)
        typeof M.animate == "function" && (M.style.setProperty("transform-box", "fill-box"), M.style.setProperty("transform-origin", "left center"), M.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), y = !0);
      return y;
    },
    destroy() {
      o = !0, Ri(e).delete(h), n?.remove(), r?.remove();
    }
  };
}
const fr = "handle-_link-", hr = "handle-_route-", En = 40, Os = 44;
function Uo(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(En, Math.ceil(Os / t)));
}
function Cs(e) {
  if (e.startsWith(fr)) return { kind: "link", from: e.slice(fr.length) };
  if (e.startsWith(hr)) {
    const [t, n] = e.slice(hr.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const Ms = (e) => !!e.lanes[0]?.station, Ct = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function $r(e) {
  const { places: t } = tt(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function _i(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, s = t.y - o, c = i ? e.width / 2 / Math.abs(i) : 1 / 0, l = s ? e.height / 2 / Math.abs(s) : 1 / 0, h = Math.min(c, l), w = Math.hypot(i, s) || 1;
  return { x: r + i * h + i / w * n, y: o + s * h + s / w * n };
}
function Ts(e) {
  if (!Ms(e)) return [];
  const t = $r(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const s = t.get(i);
        if (!s) continue;
        const c = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, l = { x: s.x + s.width / 2, y: s.y + s.height / 2 }, h = _i(o, l, -8), w = _i(s, c, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: h.x, y1: h.y, x2: w.x, y2: w.y });
      }
  }
  return n;
}
function wc(e, t) {
  for (const [n, r] of $r(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function Ls(e, t, n = En) {
  if (!Ms(e)) return [];
  const r = $r(e), o = n / En, i = (c, l, h, w, g) => ({ options: {
    id: c,
    name: w,
    text: g ? "+" : "",
    xPos: t.x + l - n / 2,
    yPos: t.y + h - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: ut(n, n, n / 2),
    backgroundColor: g ? "#2f5fd0" : "#fffef8",
    foregroundColor: g ? "#ffffff" : "#2f5fd0",
    borderColor: g ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), s = [];
  for (const c of e.lanes) {
    const l = r.get(c.id);
    l && s.push(i(fr + c.id, l.x + l.width, l.y + l.height, "Draw a path from " + c.label, !0));
  }
  for (const c of Ts(e))
    s.push(i(hr + c.from + "~" + c.to, c.x2, c.y2, "End of the path from " + Ct(e, c.from) + " to " + Ct(e, c.to), !1));
  return s;
}
function gc(e, t) {
  const n = Cs(t);
  return n ? n.kind === "link" ? `Draw a path from ${Ct(e, n.from)}: drag it onto another step.` : `End of the path from ${Ct(e, n.from)} to ${Ct(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function yc(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((s) => s.id === t.from);
  if (!r?.station || !e.lanes.some((s) => s.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${Ct(e, n)}.` };
  const o = t.kind === "route" ? r.station.next.filter((s) => s !== t.to) : r.station.next, i = e.lanes.map((s) => s.id === r.id ? { ...s, station: { ...s.station, next: [...o, n] } } : s);
  return { next: { ...e, lanes: i } };
}
function kc(e, t) {
  const n = [], r = [];
  for (const o of t.lanes) {
    const i = e.lanes.find((c) => c.id === o.id)?.station?.next ?? [], s = o.station?.next ?? [];
    for (const c of i) s.includes(c) || n.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: c } });
    for (const c of s) i.includes(c) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: c } });
  }
  return [...n, ...r];
}
function bc(e, t) {
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? En, i = Math.max(24, o * Os / En);
  for (const s of Ts(e)) {
    const c = Ct(e, s.from) + " to " + Ct(e, s.to), l = `M ${s.x1} ${s.y1} L ${s.x2} ${s.y2}`, h = !r && t.picked === s.key;
    n.push(r ? { t: "path", d: l, color: "transparent", width: 3, hit: i, unlink: { cardId: s.to, waitsOn: s.from, label: "Remove the path from " + c, armed: "Tap again to remove this path" } } : { t: "path", d: l, color: h ? Yt.accept : "transparent", width: h ? 5 : 3, hit: i, pick: { key: s.key, label: "Path from " + c + (h ? ", selected" : "") } });
  }
  if (t.clamp) {
    const s = Ls(e, { x: 0, y: 0 }, o).find((h) => h.options.id === t.clamp.name)?.options, c = s ? s.xPos + o + 6 : 0, l = s ? s.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: c, y: l, text: t.clamp.text, color: Yt.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let Es = null;
const pr = /* @__PURE__ */ new Set();
function ru(e) {
  Es = e;
  for (const t of pr) t();
}
const ji = "#1f7a5c", qi = "#5b9a85", Qo = "#c2410c", vc = "#a8761b", xc = {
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
}, Ac = { canMove: !1, canSelect: !1 }, Ko = "A card's line joins notes and cards on its own board.", xn = /* @__PURE__ */ new WeakMap();
function Ic(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function iu(e, t, n = {}) {
  const r = _n(n.scope);
  let o = ie(t);
  const i = n.kit, s = (a) => !!ue(a) && !i;
  if (s(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const c = i?.layer(e) ?? (o.lanes[0]?.station ? rc(e, bc) : void 0), l = n.chrome === !1 ? null : mc(e);
  let h = 1, w = 1, g = null, y = null, M = /* @__PURE__ */ new Set(), x = null, O = null;
  const P = !!n.draft, L = !!n.still, u = Number(n.chromeMaxScale), A = L ? 1 : Math.min(Ln, Math.max(1, Number.isFinite(u) ? u : Ln));
  let S = !!n.readOnly || P || L;
  const C = !!n.answering, R = (a) => !!o.quiz?.questions.some((d) => d.cards.includes(a)), B = (a) => C && Zn(o).has(a), q = new Map(Object.entries(n.written ?? {}).filter(([, a]) => typeof a == "string").map(([a, d]) => [a, String(d)]));
  let E = S || s(o), T = !1;
  const F = /* @__PURE__ */ new Map(), fe = /* @__PURE__ */ new Map(), ne = /* @__PURE__ */ new Map(), pe = /* @__PURE__ */ new Map(), Ie = /* @__PURE__ */ new Map();
  let J = null, V = null, We = null, ee = null, oe = null;
  const Le = /* @__PURE__ */ new Map(), nt = /* @__PURE__ */ new Map(), He = /* @__PURE__ */ new Map();
  let ye = null, le = null;
  function on(a, d) {
    le && clearTimeout(le.timer), le = { name: a, reason: d, timer: setTimeout(() => {
      le = null, T || U(O ?? o);
    }, 3e3) };
  }
  let Fe = Promise.resolve(), mt = null, ce = Wi(n.layout), Se = ce;
  const Wt = { ...n.style };
  let $e = /* @__PURE__ */ new Map(), jn = /* @__PURE__ */ new Set(), Dt = null, me = !1, wt = n.controls ?? "off", Je = null, xo = null;
  const Wr = () => Gt();
  pr.add(Wr);
  let rn = Uo(1), qn = null, sn = null, Mt = null, zn = !1;
  const Re = /* @__PURE__ */ new Map();
  at(o);
  const Z = n.origin ? { x: n.origin.x, y: n.origin.y } : Oc(e), Wn = r ? r + ":" : "", De = (a) => Ie.get(a) ?? (Wn ? a.startsWith(Wn) ? a.slice(Wn.length) : null : a), Dr = (a) => Ee(a)?.kind === "column" && !/^column-q-/.test(De(a) ?? ""), Ee = (a) => {
    const d = De(a);
    return d === null ? null : Ic(d);
  };
  function Oe(a) {
    const d = pe.get(a);
    if (d) return d;
    const f = Wn + a;
    if (F.has(f) && !Ie.has(f) || !e.nodes.one?.(f)) return f;
    const m = ea(f, (k) => !!e.nodes.one?.(k) || Ie.has(k));
    return pe.set(a, m), Ie.set(m, a), console.warn(`WORKSHOP: the slate already has a note named "${f}". It stays the slate's own; the workshop draws its note as "${m}".`), m;
  }
  function an(a, d = 1) {
    let f = [];
    try {
      f = n.avoid?.() ?? [];
    } catch (m) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", m);
    }
    return f.length ? dd(a, f, d) : { x: a.x, y: a.y };
  }
  function ra(a) {
    if (!a?.dayWidth) return a;
    let d = [];
    try {
      d = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", p);
    }
    const { width: f, height: m } = i ? i.places(o, ce) : at(o);
    let k = 1 / 0;
    for (const p of d)
      [p.x, p.y, p.width, p.height].every(Number.isFinite) && p.x >= Z.x + f && p.y < Z.y + m && p.y + p.height > Z.y && (k = Math.min(k, p.x - 32 - Z.x));
    return Number.isFinite(k) ? { ...a, maxWidth: k } : a;
  }
  function ia(a) {
    let d = [];
    try {
      d = n.avoid?.() ?? [];
    } catch (f) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", f);
    }
    return d.some((f) => [f.x, f.y, f.width, f.height].every(Number.isFinite) && a.x < f.x + f.width && a.x + a.width > f.x && a.y < f.y + f.height && a.y + a.height > f.y);
  }
  function sa(a, d) {
    const f = [...xn.get(e) ?? []].filter((v) => v !== Io);
    if (!f.length) return null;
    const { id: m, note: k } = ni(a, d), p = { id: m, options: k }, b = Zo(o, a).some((v) => o.cards.some((I) => I.id !== a && (I.id === v.parentId || I.id === v.childId)));
    for (const v of f) {
      let I = null;
      try {
        I = v.verdict(p, d);
      } catch ($) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", $);
      }
      if (I) return { board: v, ...I, reason: b ? Ko : I.reason };
    }
    return null;
  }
  function aa(a, d, f, m) {
    const { added: k, answer: p } = Bn(d, f, "", !0), b = an(f), v = () => {
      if (!k || e.nodes.one(k.id) !== k) return;
      let I;
      try {
        I = a.take(k, m, b);
      } catch (z) {
        console.warn("WORKSHOP: another board could not take the card", z);
      }
      if (I === "taken") return;
      const $ = Math.round(b.x), N = Math.round(b.y);
      k.position?.($, N, () => e.updateSelectionResizeRotate?.(), void 0, bn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Go({ ...k.options, x: $, y: N })] });
    };
    !p || typeof p.then != "function" ? v() : p.then((I) => {
      I === !0 && !T && v();
    }, () => {
    });
  }
  const Ze = {
    governs(a) {
      if (F.get(a.id) !== a) return null;
      const d = Ee(a.id)?.kind;
      return d === "card" && C && B(Ee(a.id).key) ? { canMove: !1, canEditText: !E && !O, canConnect: !1, viewOnlyEdit: !0 } : d === "card" && C ? { canMove: !E && R(Ee(a.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : d === "card" ? { canMove: !E, canEditText: !E && !O && o.kind !== "release-plan", canConnect: fn() } : d === "lane" ? { canMove: !1, canEditText: !E && !O && !C } : d === "handle" ? { canMove: !E && !O && !C, canEditText: !1, ...!ce.narrow && { cursor: i ? "ew-resize" : "grab" }, ...ce.narrow && { edgePan: !1 } } : Ac;
    },
    onStart(a, d) {
      const f = Ee(a.id), m = { x: d.x - (a.options.x ?? 0), y: d.y - (a.options.y ?? 0) };
      if (f.kind === "handle") {
        const b = E || O ? null : i ? i.handleDrag(o, De(a.id), m, ce) : Ta(De(a.id));
        return b ? (ke(), yt(), le && (clearTimeout(le.timer), le = null), x = { name: De(a.id), follow: b, last: null }, !0) : !1;
      }
      const k = f.key;
      if (E || O || !o.cards.some((b) => b.id === k) || C && !R(k)) return !1;
      ke(), yt();
      let p = null;
      try {
        p = (i?.chooser ?? n.chooseCandidate)?.(o, k, m, ce) ?? null;
      } catch (b) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", b);
      }
      return J = { cardId: k, evaluate: p, grab: m, outcome: { kind: "home" } }, U(o, { skip: k }), !0;
    },
    onMove(a, d) {
      if (x) {
        x.last = x.follow(st(d)), U(x.last.next, { grip: x.name, layout: ra(x.last.layout) }), K(n.onPreview, x.last.next === o ? null : x.last.next);
        return;
      }
      if (!J) return;
      const f = Ur(J.cardId, d, J.evaluate);
      if (Sc(f, J.outcome)) return;
      J.outcome = f;
      const m = f.kind === "candidate" ? f.next : null;
      U(m ?? o, { skip: J.cardId }), K(n.onPreview, m);
    },
    onEnd(a, d) {
      if (x) {
        const { follow: b, name: v } = x, I = b(st(d));
        if (x = null, K(n.onPreview, null), I.refusal) {
          on(v, I.refusal), U(o), e.announce?.(I.refusal), K(n.onRefuse, { laneId: null, reason: I.refusal });
          const N = I.override && zi(I.override.edit);
          N && mn(N, o.cards.find((z) => z.id === N)?.laneId ?? "", I.refusal, I.override);
        } else Un(I.next, {}) || U(o);
        const $ = qo(o, De(a.id));
        return $ ? { accept: !0, settle: $ } : { accept: !1 };
      }
      if (!J) return { accept: !1 };
      const { cardId: f, evaluate: m } = J, k = Ur(f, d, m), p = o.cards.find((b) => b.id === f);
      if (J = null, K(n.onPreview, null), k.kind === "candidate" && i) {
        if (!Un(k.next, { cardId: f, laneId: k.laneId }, f))
          return U(o, { skip: f }), { accept: !1 };
        k.said && (on("card-" + f, k.said), e.announce?.(k.said));
        const b = qo(o, De(a.id));
        return b ? { accept: !0, settle: b } : { accept: !0 };
      }
      if (k.kind === "candidate") {
        o = k.next, U(o, { skip: f });
        const b = o.lanes.find(($) => $.id === k.laneId);
        e.announce?.(`${te(p)} moved to ${b.label}. ${vt(o, b.id)}.`);
        const v = o.rank?.lane === k.laneId ? { index: ht(o).indexOf(f) } : {};
        K(n.onChange, qe(o), { cardId: f, laneId: k.laneId, ...v });
        const I = qo(o, De(a.id));
        return I ? { accept: !0, settle: I } : { accept: !0 };
      }
      if (k.kind === "refused") {
        const b = k.override ? k.override.to ?? i?.overrideWords?.(o, k.override.edit) : void 0;
        Aa(te(p), { cardId: f, laneId: k.laneId, reason: k.reason }, b ?? (i && k.laneId === p.laneId ? "there" : void 0)), k.near && on("card-" + f, k.reason), i ? k.override && mn(f, k.laneId, k.reason, k.override) : k.near || mn(f, k.laneId, k.reason);
      } else if (k.kind === "outside" && Jo() && !ot() && !C) {
        const b = no(o, f);
        if (!b) {
          const v = { x: a.options.x ?? 0, y: a.options.y ?? 0, width: a.options.width ?? 228, height: a.options.height ?? 76 }, I = sa(f, d);
          if (I?.reason)
            return U(o, { skip: f }), I.board.flash(I.laneId, I.reason), e.announce?.(`${te(p)} can't go in ${I.laneLabel}. ${I.reason} It stays where it was.`), K(n.onRefuse, { cardId: f, laneId: null, reason: I.reason }), { accept: !1 };
          if (I)
            return aa(I.board, f, v, d), { accept: !0 };
          const $ = ia(v);
          return Bn(f, $ ? an(v) : v, $ ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        U(o, { skip: f }), e.announce?.(b), K(n.onRefuse, { cardId: f, laneId: null, reason: b });
      } else
        U(o, { skip: f }), k.kind === "outside" && (e.announce?.(`${te(p)} was not dropped on a lane. It stays where it was.`), K(n.onRefuse, { cardId: f, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(a) {
      if (x) {
        x = null, K(n.onPreview, null), U(o);
        return;
      }
      const d = J && o.cards.find((f) => f.id === J.cardId);
      J = null, K(n.onPreview, null), U(o, { skip: Ee(a.id)?.key }), d && e.announce?.(`Move cancelled. ${te(d)} stays where it was.`);
    },
    onTextCommit(a, d, f) {
      const m = Ee(a.id);
      if (m?.kind === "card" && B(m.key)) {
        if (E || O) return !1;
        const H = Zn(o).get(m.key), D = Mi(H, d === Lo(m.key, !0) ? "" : d), re = q.get(m.key) ?? "";
        return D === re ? (U(o), !1) : (D ? q.set(m.key, D) : q.delete(m.key), e.announce?.(D ? H.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), K(n.onChange, qe(o), { cardId: m.key, write: { cardId: m.key, text: D } }), U(o), Lo(m.key));
      }
      if (!m || E || O || C) return !1;
      const k = m.kind === "card" ? kr(o.cards.find((H) => H.id === m.key) ?? {}) : null;
      k && (d = d.split(`
`).filter((H) => H.trim() !== k).join(`
`));
      let p = d.replace(/\s+/g, " ").trim();
      const b = m.kind === "card" ? Zn(o).get(m.key) : void 0;
      b && (p = Mi({ ...b, private: !1 }, p));
      const v = m.kind === "lane" ? o.lanes.find((H) => H.id === m.key)?.label : void 0;
      v && p.endsWith("…") && v !== p && v.startsWith(p.slice(0, -1).trimEnd()) && (p = v);
      const I = [], $ = ue(o), N = $ && m.kind === "card" ? ze($).renamed(o, m.key, p) : null;
      N && (p = N.label, I.push(...N.edits));
      const z = m.kind === "lane" ? { laneId: m.key, label: p } : { cardId: m.key, label: p };
      I.unshift(m.kind === "lane" ? { kind: "rename_lane", lane: { id: m.key }, label: p } : { kind: "rename_card", card: { id: m.key }, label: p });
      const Y = Qe(o, I);
      if ("refused" in Y) {
        const { reason: H } = Y.refused;
        return e.announce?.(`${f} keeps its name. ${H}`), K(n.onRefuse, { ...m.kind === "lane" ? { laneId: m.key } : { cardId: m.key }, rename: z, reason: H }), !1;
      }
      if (JSON.stringify(Y.workshop) === JSON.stringify(o))
        return U(o), !1;
      const W = m.kind === "card";
      return W && e.beginHostStep?.(), o = Y.workshop, m.kind === "card" && nt.set(m.key, p), W && e.endHostStep?.(), U(o), e.announce?.(N ? Y.report.edits.map((H) => H.said).join(" ") : `${f} renamed to ${p}.`), K(n.onChange, qe(o), { rename: z, ...i ? { edits: I } : {} }), N ? !1 : p;
    },
    onKeyDown(a, d) {
      const f = Ee(a.id);
      if (E || O || J || x || d.ctrlKey || d.metaKey || d.altKey) return !1;
      if (ee && (ee.node !== a.id || !["Enter", "Escape"].includes(d.key) && d.key.toLowerCase() !== ee.key) && Yr(), ee && d.key === "Escape")
        return d.preventDefault(), Yr(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (ee && d.key === "Enter") {
        d.preventDefault();
        const b = ee.choices[ee.at];
        return ee = null, K(n.onPreview, null), o = b.next, U(o), e.announce?.(b.done), K(n.onChange, qe(o), { ...f?.kind === "card" ? { cardId: f.key } : {}, edits: b.edits }), !0;
      }
      const m = i?.keyChoices?.(o, De(a.id), d.key);
      if (m) {
        d.preventDefault();
        const b = [], v = [];
        for (const N of typeof m == "string" ? [] : m) {
          const z = Qe(o, N.edits);
          "refused" in z ? v.push(`${N.said}: ${z.refused.reason}`) : b.push({ ...N, next: z.workshop, done: z.report.edits.map((Y) => Y.said).join(" ") });
        }
        if (!b.length)
          return e.announce?.(typeof m == "string" ? m : v.join(" ")), !0;
        const I = ee && ee.node === a.id ? (ee.at + 1) % b.length : 0;
        ee = { node: a.id, key: d.key.toLowerCase(), choices: b, at: I }, U(b[I].next), K(n.onPreview, b[I].next);
        const $ = b.length > 1 ? ` (${I + 1} of ${b.length}). Press ${d.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${b[I].said}${$} Enter to make it, Escape to cancel.`), !0;
      }
      const k = i?.keyEdit?.(o, De(a.id), { key: d.key, shiftKey: d.shiftKey });
      if (k) {
        d.preventDefault();
        const b = Qe(o, k);
        if ("refused" in b) {
          e.announce?.(b.refused.reason), K(n.onRefuse, { laneId: b.refused.laneId, ...f?.kind === "card" ? { cardId: f.key } : {}, reason: b.refused.reason });
          const v = k.length === 1 && b.refused.overridable ? zi(k[0]) : null;
          v && mn(v, o.cards.find((I) => I.id === v)?.laneId ?? "", b.refused.reason, { edit: k[0] });
        } else Un(b.workshop, f?.kind === "card" ? { cardId: f.key } : {});
        return !0;
      }
      if (f?.kind !== "card") return !1;
      const p = o.cards.find((b) => b.id === f.key);
      if (!p) return !1;
      if (d.key === "ArrowLeft" || d.key === "ArrowRight")
        return d.preventDefault(), Kr(p.id, d.key === "ArrowLeft" ? -1 : 1), !0;
      if ((d.key === "ArrowUp" || d.key === "ArrowDown") && o.rank?.lane === p.laneId && !Qr()) {
        d.preventDefault();
        const b = ht(o), v = b.indexOf(p.id) + (d.key === "ArrowUp" ? -1 : 1);
        return v < 0 || v >= b.length ? (e.announce?.(te(p) + (v < 0 ? " is first." : " is last.")), !0) : (o = ao(o, p.id, v), U(o), e.announce?.(te(p) + " is number " + (v + 1) + " of " + b.length + "."), K(n.onChange, qe(o), { cardId: p.id, laneId: p.laneId, index: v }), !0);
      }
      if ((d.key === "ArrowUp" || d.key === "ArrowDown") && Qr())
        return d.preventDefault(), Kr(p.id, d.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (V?.cardId !== p.id) return !1;
      if (d.key === "Enter") {
        d.preventDefault();
        const { laneId: b, next: v, spot: I } = V;
        if (V = null, b === null)
          return K(n.onPreview, null), Bn(p.id, I), !0;
        const $ = o;
        o = v, U(o), gt(b), K(n.onPreview, null);
        const N = o.lanes.find((z) => z.id === b);
        return e.announce?.(`${te(p)} moved to ${N.label}. ${vt(o, b)}.`), K(n.onChange, qe(o), { cardId: p.id, laneId: b, ...i ? { edits: i.editsBetween($, o) } : {} }), !0;
      }
      return d.key === "Escape" ? (d.preventDefault(), yt(), e.announce?.(`Move cancelled. ${te(p)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const a = (e.getSelectedNodes?.() ?? []).filter((d) => F.get(d.id) === d).map((d) => d.id);
      zn = a.length === 1, F.clear(), fe.clear(), ne.clear(), Re.clear(), pe.clear(), Ie.clear(), J = null, V = null, U(O ?? o, { animate: !1 }), a.length === 1 && (Fe = Fe.then(() => {
        zn = !1;
        const d = F.get(a[0]);
        if (!T && d && !(e.getSelectedNodes?.() ?? []).length) {
          const f = () => e.selectNodes?.([d]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
        }
        Ft();
      }));
    }
  };
  Ze.onFreeMove = (a, d) => {
    if (!ln() || a.options?.isComment) return So();
    const f = cn(d), m = dn(a), k = un(a), p = o.lanes.filter((I) => !k && $t(o, I.id, m) === null).map((I) => I.id), b = f && i?.noteUnder?.(o, st(d), ce);
    b && (m.under = b), _o(m, d);
    const v = f ? k ?? $t(o, f, m) : null;
    oe && oe.noteId === a.id && oe.laneId === f && oe.refusal === v || (oe = { noteId: a.id, laneId: f, refusal: v, open: p }, rt());
  }, Ze.onFreeDrop = (a, d, f) => {
    if (So(), !ln() || a.options?.isComment) return;
    const m = cn(d);
    if (!m) return;
    const k = dn(a), p = i?.noteUnder?.(o, st(d), ce);
    p && (k.under = p), Ro(k, d), _o(k, d);
    const b = o.lanes.find((I) => I.id === m), v = un(a) ?? $t(o, m, k);
    return v ? (ke(!1), ye = { laneId: m, reason: v, timer: setTimeout(() => ke(), 1500) }, rt(), e.announce?.(`${Oo(k.label)} can't go in ${b.label}. ${v}`), K(n.onRefuse, { noteId: a.id, laneId: m, reason: v }), "refused") : (To([{ node: a, offer: k, from: f }], m), "taken");
  }, Ze.onFreeGroupDrop = (a, d, f) => {
    if (So(), !ln() || a.some((v) => v.options?.isComment)) return;
    const m = cn(d);
    if (!m) return;
    const k = o.lanes.find((v) => v.id === m), p = a.map((v) => ({ node: v, offer: Ro(dn(v), d) })), b = ha(p, m);
    if (b) {
      ke(!1), ye = { laneId: m, reason: b, timer: setTimeout(() => ke(), 1500) }, rt(), e.announce?.(`${Jr(p.map((v) => Oo(v.offer.label)))} can't go in ${k.label}. ${b}`);
      for (const { node: v } of p) K(n.onRefuse, { noteId: v.id, laneId: m, reason: b });
      return "refused";
    }
    return To(p.map((v, I) => ({ ...v, from: f?.[I] })), m), "taken";
  }, Ze.onFreeTextCommit = (a) => {
    if (!ln() || a.options?.isComment || !e.nodes.one(a.id)) return;
    const d = a.options ?? {}, f = { x: (d.x ?? 0) + (d.width ?? 0) / 2, y: (d.y ?? 0) + (d.height ?? 0) / 2 }, m = cn(f);
    if (!m) return;
    const k = Ro(dn(a), f), p = o.lanes.find((z) => z.id === m), b = un(a) ?? $t(o, m, k);
    if (!b) {
      To([{ node: a, offer: k }], m);
      return;
    }
    ke(!1), ye = { laneId: m, reason: b, timer: setTimeout(() => ke(), 1500) }, rt(), e.announce?.(`${Oo(k.label)} can't go in ${p.label}. ${b} It is beside the board.`), K(n.onRefuse, { noteId: a.id, laneId: m, reason: b });
    const { width: v } = at(o), I = an({ x: Z.x + v + 32, y: d.y ?? Z.y, width: d.width ?? 0, height: d.height ?? 0 }), $ = Math.round(I.x), N = Math.round(I.y);
    a.position($, N, () => e.updateSelectionResizeRotate?.(), void 0, bn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Go({ ...a.options, x: $, y: N })] });
  }, Ze.undoState = () => ({ cards: o.cards.map((a) => ({ ...a })), pairs: [...Le], lines: (o.lines ?? []).map((a) => ({ ...a })) }), Ze.onUndoRestore = (a, d) => {
    if (T) return;
    const f = new Map((a?.cards ?? []).map((p) => [p.id, p])), m = new Map(a?.pairs ?? []), k = (p) => Le.get(p) ?? m.get(p) ?? p;
    for (const p of d.added) {
      const b = k(p), v = o.cards.find(($) => $.id === b);
      if (!v || f.has(b)) continue;
      o = ie({ ...o, cards: o.cards.filter(($) => $ !== v), lines: Kt(o.lines, b, p) }), U(o);
      const I = K(n.onChange, qe(o), { cardId: b, cardToNote: { noteId: p }, via: "undo" });
      e.holdTrade?.(p, I), Yo(I);
    }
    for (const p of d.removed) {
      const b = k(p), v = f.get(b);
      if (!v || o.cards.some((D) => D.id === b)) continue;
      const I = (a?.lines ?? []).filter((D) => D.parentId === b || D.childId === b), $ = vr(o, v), N = {
        id: b,
        label: $,
        ...v.look ? { look: v.look } : {},
        ...v.asNote ? { asNote: v.asNote } : {},
        ...I.length ? { lines: I } : {}
      }, z = [v.laneId, ...o.lanes.map((D) => D.id)].find((D) => An(o, D, N));
      if (!z) {
        e.announce?.(`${te(v)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = ba(An(o, z, N), b, a?.cards ?? []), b !== p && Le.set(p, b), U(o);
      const Y = o.cards.findIndex((D) => D.id === b), W = o.cards.slice(Y + 1).find((D) => D.laneId === z)?.id, H = K(n.onChange, qe(o), { cardId: b, laneId: z, noteToCard: {
        noteId: p,
        label: $,
        ...v.look ? { look: v.look } : {},
        ...v.asNote ? { asNote: v.asNote } : {},
        ...W ? { before: W } : {},
        ...I.length ? { lines: Kt(I, b, p) } : {}
      }, via: "undo" });
      e.holdTrade?.(p, H), Yo(H);
    }
    for (const p of f.values()) {
      const b = o.cards.find(($) => $.id === p.id);
      if (!b || b.label === p.label || nt.get(p.id) !== b.label) continue;
      const v = [{ kind: "rename_card", card: { id: p.id }, label: p.label }], I = Qe(o, v);
      "refused" in I || (o = I.workshop, nt.set(p.id, p.label), U(o), e.announce?.(`${te(b)} is called ${te(p)} again.`), K(n.onChange, qe(o), { rename: { cardId: p.id, label: p.label }, ...i ? { edits: v } : {}, via: "undo" }));
    }
    Array.isArray(a?.lines) && ka(a.lines);
  };
  let Ao = !1;
  Ze.onNodeAdded = (a) => {
    T || F.get(a.id) === a || (Ci(o)?.notes.includes(a.id) && (it.delete(a.id), queueMicrotask(() => {
      T || Promise.resolve(a.ready).then(() => {
        T || ri(Hn ?? o);
      }, () => {
      });
    })), !Ao && (o.lines ?? []).some((d) => d.parentId === a.id || d.childId === a.id) && (Ao = !0, queueMicrotask(() => {
      Ao = !1, T || rt();
    })));
  }, Ze.onLine = (a, d) => {
    T || queueMicrotask(() => {
      T || ga(a, d);
    });
  };
  const la = e.setDragPolicy(Ze), Io = {
    verdict(a, d) {
      if (!ln()) return null;
      const f = cn(d);
      if (!f) return null;
      const m = dn(a), k = i?.noteUnder?.(o, st(d), ce);
      return k && (m.under = k), _o(m, d), { laneId: f, laneLabel: o.lanes.find((p) => p.id === f).label, reason: un(a) ?? $t(o, f, m) };
    },
    take: (a, d, f) => Ze.onFreeDrop?.(a, d, f),
    flash(a, d) {
      T || !o.lanes.some((f) => f.id === a) || (ke(!1), ye = { laneId: a, reason: d, timer: setTimeout(() => ke(), 1500) }, rt());
    }
  };
  xn.has(e) || xn.set(e, /* @__PURE__ */ new Set()), xn.get(e).add(Io);
  const ca = n.onSelect || c || n.onRuleEdit ? e.onSelectionChange?.(() => {
    Ft(), ci(), wt === "selected" && Gt();
  }) : void 0;
  let Dn = null;
  const Fr = (a) => {
    const f = a.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, m = f && F.has(f) ? ai(f) : null;
    m !== Dn && (Dn = m, ci());
  };
  c && e.element?.addEventListener?.("pointerover", Fr);
  const Br = (a) => {
    if (V && yt(), y && !a?.target?.closest?.("[data-board-pick]") && (y = null, Ge && Ut(Ge), queueMicrotask(Ft)), sn = null, Mt && (clearTimeout(Mt), Mt = null), !a || T || typeof e.clientToWorld != "function" || typeof a.button == "number" && a.button !== 0 || a.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const d = new Set(o.lanes.map((p) => Oe(se.lane(p.id))));
    if ((e.getSelectedNodes?.() ?? []).some((p) => !d.has(p?.id))) return;
    const f = o.lanes.flatMap((p) => [se.caption(p.id), se.column(p.id)]).map((p) => F.get(Oe(p))).filter(Boolean), m = f.length ? e.hitTestNodes?.(e.clientToWorld({ x: a.clientX, y: a.clientY }), f, { padding: 0 }) : null, k = m ? Ee(m.id) : null;
    k && (sn = { pointerId: a.pointerId, laneId: k.key, x: a.clientX, y: a.clientY });
  }, Hr = (a) => {
    const d = sn;
    sn = null, !(!d || a.pointerId !== d.pointerId || Math.hypot(a.clientX - d.x, a.clientY - d.y) > 6) && (Mt = setTimeout(() => {
      if (Mt = null, T || J || x || !o.lanes.some((m) => m.id === d.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const f = F.get(Oe(se.lane(d.laneId)));
      f && e.selectNodes?.([f]);
    }, 350));
  }, Gr = () => {
    sn = null;
  };
  e.element?.addEventListener?.("pointerdown", Br, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", Hr, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", Gr, !0), Oa(), U(o, { animate: !1 });
  function Ur(a, d, f) {
    const m = o.cards.find((N) => N.id === a);
    if (!m) return { kind: "outside" };
    if (i) {
      const N = st(d), z = i.refusalAt(o, a, J?.grab ?? { x: 0, y: 0 }, N, ce);
      if (z && !z.lands) return { kind: "refused", laneId: z.laneId, reason: z.reason, ...z.override && { override: z.override } };
      const { width: Y, height: W } = at(o), H = N.y >= 0 && N.y <= W;
      if (z?.override && H && (N.x < -40 || N.x > Y + 40)) return { kind: "refused", laneId: z.laneId, reason: z.reason, override: z.override };
      if (N.x < -40 || N.y < -40 || N.x > Y + 40 || N.y > W + 40) return { kind: "outside" };
      let D = o;
      try {
        D = f?.(N) ?? o;
      } catch (re) {
        console.warn("WORKSHOP: the board kit's chooser threw", re);
      }
      return JSON.stringify(D) === JSON.stringify(o) ? z ? { kind: "refused", laneId: z.laneId, reason: z.reason, near: !0, ...z.override && { override: z.override } } : { kind: "home" } : { kind: "candidate", laneId: D.cards.find((re) => re.id === a)?.laneId ?? m.laneId, next: D, ...z && { said: z.reason } };
    }
    const k = o.lanes.map((N) => F.get(Oe(se.column(N.id)))).filter(Boolean), p = e.hitTestNodes(d, k, { padding: 6 }), b = p ? Ee(p.id).key : null;
    if (!b) return { kind: "outside" };
    if (o.rank?.lane === b) {
      const N = da(a, b, d);
      if (b === m.laneId) return N === o ? { kind: "home" } : { kind: "candidate", laneId: b, next: N };
      if (N) return { kind: "candidate", laneId: b, next: N };
    }
    if (b === m.laneId) return { kind: "home" };
    const v = Ot(o, a, b);
    if (!v) return { kind: "refused", laneId: b, reason: dt(o, a, b) ?? "That move is not available." };
    if (!f) return { kind: "candidate", laneId: b, next: v };
    let I = null;
    try {
      I = f({ x: d.x - Z.x, y: d.y - Z.y });
    } catch (N) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", N), { kind: "candidate", laneId: b, next: v };
    }
    const $ = I?.cards.find((N) => N.id === a)?.laneId;
    return !I || !$ || $ === m.laneId ? { kind: "home" } : { kind: "candidate", laneId: $, next: I };
  }
  function da(a, d, f) {
    const m = o.cards.find((I) => I.id === a).laneId === d ? o : Ot(o, a, d);
    if (!m) return null;
    const k = tt(o, { layout: ce, rows: Eo() }).places.find((I) => I.laneId === d);
    if (!k) return m;
    const p = ht(m).filter((I) => I !== a).length, b = Ya(st(f).y - k.y - je.top - je.height / 2, je.row, p), v = ao(m, a, b);
    return v === m && m !== o ? m : v;
  }
  function Qr() {
    return i ? !1 : new Set(tt(o, { layout: ce }).places.map((a) => a.row)).size > 1;
  }
  function Kr(a, d, f = !1) {
    const m = o.cards.find((W) => W.id === a), k = Fi(o, a), p = V?.cardId === a && V.laneId === null ? V.side : void 0;
    if (p !== void 0) {
      if (f || d === p) return;
      const W = p > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (yt(), W.id === m.laneId) {
        gt(W.id, O ?? o), e.announce?.(`${te(m)} is back in ${W.label}.`);
        return;
      }
      if (k.includes(W)) {
        const D = Ot(o, a, W.id);
        V = { cardId: a, laneId: W.id, next: D }, U(D), gt(W.id, D), K(n.onPreview, D), e.announce?.(`${te(m)} to ${W.label}: ${vt(D, W.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const H = dt(o, a, W.id) ?? "That move is not available.";
      ke(), ye = { laneId: W.id, reason: H, timer: setTimeout(() => ke(), 1500) }, U(O ?? o), gt(W.id, O ?? o), e.announce?.(`${te(m)} can't move to ${W.label}. ${H}`), K(n.onRefuse, { cardId: a, laneId: W.id, reason: H });
      return;
    }
    const b = V?.cardId === a ? V.laneId : m.laneId;
    let v;
    if (f) {
      const { places: W } = tt(o, { layout: ce }), H = W.find((D) => D.laneId === b);
      v = W.filter((D) => D.column === H.column && (D.row - H.row) * d > 0).sort((D, re) => (D.row - re.row) * d).map((D) => o.lanes.find((re) => re.id === D.laneId));
    } else {
      const W = o.lanes.findIndex((H) => H.id === b);
      v = d > 0 ? o.lanes.slice(W + 1) : o.lanes.slice(0, W).reverse();
    }
    const I = v[0] && !k.includes(v[0]) ? v[0] : null, $ = I !== null && We?.cardId === a && We.laneId === I.id;
    if (We = null, I && !$) {
      const W = dt(o, a, I.id) ?? "That move is not available.", H = i ? { edit: { kind: "move_card", card: { id: a }, lane: { id: I.id } } } : void 0;
      if (!!n.confirmOverride && !E && !O && !ot() && !C && (i ? !("refused" in Qe(o, [{ ...H.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : $n(o, a, I.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        ke(), yt(), ye = { laneId: I.id, reason: W, timer: setTimeout(() => ke(), 1500) }, U(O ?? o), gt(I.id, O ?? o), e.announce?.(`${te(m)} can't move to ${I.label} by this board's rules. ${W} Move it anyway? Cancel, then press the arrow again to pass over it.`), We = { cardId: a, laneId: I.id }, mn(a, I.id, W, H);
        return;
      }
    }
    const N = v.find((W) => k.includes(W)), z = I && N ? `${te(m)} can't go in ${I.label}: ${dt(o, a, I.id) ?? "that move is not available."} ` : "";
    if (ke(), !N) {
      const W = v[0];
      if (!W) {
        if (!f && Jo()) {
          const D = no(o, a);
          if (D) {
            e.announce?.(D), K(n.onRefuse, { cardId: a, laneId: null, reason: D });
            return;
          }
          ua(m, d);
          return;
        }
        e.announce?.(`${te(m)} has no lane to move to on that side.`);
        return;
      }
      const H = dt(o, a, W.id) ?? "That move is not available.";
      ye = { laneId: W.id, reason: H, timer: setTimeout(() => ke(), 1500) }, U(V?.next ?? O ?? o), gt(W.id, V?.next ?? O ?? o), e.announce?.(`${te(m)} can't move to ${W.label}. ${H}`), K(n.onRefuse, { cardId: a, laneId: W.id, reason: H });
      return;
    }
    if (N.id === m.laneId) {
      yt(), gt(N.id, O ?? o), e.announce?.(`${te(m)} is back in ${N.label}.`);
      return;
    }
    const Y = Ot(o, a, N.id);
    V = { cardId: a, laneId: N.id, next: Y }, U(Y), gt(N.id, Y), K(n.onPreview, Y), e.announce?.(`${z}${te(m)} to ${N.label}: ${vt(Y, N.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function gt(a, d = o) {
    const f = i ? Ca(d, se.column(a)) : tt(d, { layout: ce, rows: Eo() }).places.find((I) => I.laneId === a), m = e.canvas?.viewbox?.();
    if (!f || !m || !(m.width > 0) || !(m.height > 0)) return;
    const k = 16, p = (I, $, N, z) => $ + k * 2 >= z || I - k < N ? I - k - N : I + $ + k > N + z ? I + $ + k - (N + z) : 0, b = p(Z.x + f.x, f.width, m.x, m.width), v = p(Z.y + f.y, f.height, m.y, m.height);
    (b || v) && e.panBy?.({ x: b, y: v });
  }
  function Ft() {
    if (!n.onSelect || zn) return;
    const a = T ? [] : e.getSelectedNodes?.() ?? [], d = a.length === 1 && F.get(a[0].id) === a[0] ? Ee(a[0].id) : null;
    y && a.some((b) => !M.has(b.id)) && (y = null, Ge && Ut(Ge));
    const [f, m] = y ? y.split(">") : [], k = d?.kind === "card" ? { cardId: d.key } : d?.kind === "lane" ? { laneId: d.key } : f && m && !d ? { path: { from: f, to: m } } : null, p = k ? JSON.stringify(k) : null;
    p !== Dt && (Dt = p, K(n.onSelect, k));
  }
  function Yr() {
    ee && (ee = null, U(o), K(n.onPreview, null));
  }
  function yt() {
    V && (V = null, K(n.onPreview, null), U(O ?? o));
  }
  function ua(a, d) {
    const { width: f } = at(o), m = F.get(Oe(se.card(a.id)))?.options, k = m?.width ?? 228, p = an({
      x: d > 0 ? Z.x + f + 32 : Z.x - k - 32,
      y: m?.y ?? Z.y,
      width: k,
      height: m?.height ?? 76
    }, d), b = Gi(o, a.id);
    V = { cardId: a.id, laneId: null, side: d, spot: p, next: o }, U(o), K(n.onPreview, b), e.announce?.(`${te(a)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function ot() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function ln() {
    return !T && !E && !O && !J && !ot() && !C && Jo();
  }
  function So() {
    oe && (oe = null, T || rt());
  }
  function cn(a) {
    const d = o.lanes.map((m) => F.get(Oe(se.column(m.id)))).filter(Boolean), f = e.hitTestNodes(a, d, { padding: 6 });
    return f ? Ee(f.id)?.key ?? null : null;
  }
  function dn(a) {
    const d = a.options ?? {}, f = Rs({
      backgroundColor: d.backgroundColor,
      textColor: d.fontColor,
      fontFamily: d.fontFamily,
      fontSize: d.fontSize,
      borderColor: d.borderColor,
      borderWidth: d.borderWidth
    }), m = String(d.text ?? ""), k = m.replace(/\s+/g, " ").trim(), p = {};
    m.trim() !== k && m.length <= 4e3 && (p.text = m.trim()), typeof d.shape == "string" && /^[a-z]{1,24}$/i.test(d.shape) && (p.shape = d.shape);
    for (const v of ["width", "height"]) Number.isFinite(d[v]) && d[v] >= 10 && d[v] <= 4e3 && (p[v] = Math.round(d[v]));
    if (gr(d.image)) {
      p.image = { src: d.image };
      for (const [v, I] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(d[I]) && d[I] >= 1 && d[I] <= 2e4 && (p.image[v] = d[I]);
    }
    d.link?.data && Di({ ...d.link.type ? { type: d.link.type } : {}, data: d.link.data, ...typeof d.link.show == "boolean" ? { show: d.link.show } : {} }) && (p.link = { ...d.link.type ? { type: d.link.type } : {}, data: d.link.data, ...typeof d.link.show == "boolean" ? { show: d.link.show } : {} });
    const b = fa(a);
    return { id: a.id, label: k, ...f ? { look: f } : {}, ...Object.keys(p).length ? { asNote: p } : {}, ...b.length ? { lines: b } : {} };
  }
  function fa(a) {
    const d = /* @__PURE__ */ new Map(), f = (m) => typeof m == "string" && !!F.get(m) && F.get(m) === e.nodes.one(m);
    for (const m of a.relationships?.getAssociations?.() ?? [])
      (m.targetPoint || !f(m.childId)) && d.set(m.id, hn(m));
    for (const m of e.nodes?.allNodes ?? [])
      if (!(m === a || f(m.id)))
        for (const k of m.relationships?.getAssociations?.() ?? [])
          k.childId === a.id && !k.targetPoint && d.set(k.id, hn(k));
    for (const m of Zo(o, a.id)) d.set(m.id, m);
    return [...d.values()];
  }
  function Jr(a) {
    return a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a.at(-1) : a[0] ?? "";
  }
  function ha(a, d) {
    for (const { node: p } of a) {
      const b = un(p);
      if (b) return b;
    }
    const f = o.lanes.find((p) => p.id === d), m = pt(o, d);
    if (f.capacity !== void 0 && !f.station && m + a.length > f.capacity) {
      const p = f.capacity - m;
      return p > 0 ? `It has room for ${p} more ${p === 1 ? "card" : "cards"}.` : `It already holds ${m} of ${f.capacity} ${f.capacity === 1 ? "card" : "cards"}.`;
    }
    let k = o;
    for (const { offer: p } of a) {
      const b = $t(k, d, p);
      if (b) return b;
      k = An(k, d, p);
    }
    return null;
  }
  function un(a) {
    if (a.options?.image && !gr(a.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const d = a.options?.link;
    return d?.data && !Di({ ...d.type ? { type: d.type } : {}, data: d.data }) ? "A note with this link stays a note." : pa(a) ? Ko : null;
  }
  function Bt(a) {
    return !!a && F.get(a.id) !== a && !!e.isDerivedNode?.(a);
  }
  function pa(a) {
    for (const d of a.relationships?.getAssociations?.() ?? [])
      if (!d.targetPoint && Bt(e.nodes.one(d.childId))) return !0;
    for (const d of e.nodes?.allNodes ?? [])
      if (!(d === a || !Bt(d))) {
        for (const f of d.relationships?.getAssociations?.() ?? []) if (f.childId === a.id && !f.targetPoint) return !0;
      }
    return !1;
  }
  const Oo = (a) => a || "This note", te = (a) => a.label || "The empty card", Zr = (a) => {
    const d = String(a ?? "").toLowerCase();
    return d === "" || d === "rectangle" || d === "roundedrectangle" ? null : xc[d] ?? "shape";
  }, Co = (a) => (/^[aeiou]/i.test(a) ? "an " : "a ") + a, Vr = (a) => {
    const d = a.flatMap((f) => {
      const m = Zr(f.asNote?.shape);
      return m ? [{ card: f, word: m }] : [];
    });
    if (!d.length) return "";
    if (a.length === 1) {
      const { word: f } = d[0];
      return f === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${Co(f)}: drag it off the board to get its ${f} back.`;
    }
    return " " + d.map(({ card: f, word: m }) => m === "shape" ? `${te(f)} had its own shape` : `${te(f)} was ${Co(m)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, ma = (a) => {
    const d = Zr(a);
    return d ? d === "shape" ? " It has its shape back." : ` It is ${Co(d)} again.` : "";
  };
  function fn() {
    return !T && !E && !O && !ot() && !C && Gc(o);
  }
  function hn(a) {
    const d = { id: a.id, parentId: a.parentId, childId: a.childId };
    for (const m of [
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
      const k = a[m];
      k != null && k !== "" && (d[m] = k);
    }
    for (const m of ["sourceAnchor", "targetAnchor"]) {
      const k = a[m];
      k && Number.isFinite(k.x) && Number.isFinite(k.y) && (d[m] = { x: k.x, y: k.y });
    }
    const f = a.targetPoint;
    return f && Number.isFinite(f.x) && Number.isFinite(f.y) && (d.targetPoint = { x: f.x, y: f.y }, delete d.targetAnchor), d;
  }
  function Xr(a, d) {
    const f = { ...a };
    return f.showParentArrow = d.showChildArrow ?? !0, f.showChildArrow = d.showParentArrow ?? !1, delete f.sourceAnchor, delete f.targetAnchor, d.targetAnchor && (f.sourceAnchor = d.targetAnchor), d.sourceAnchor && (f.targetAnchor = d.sourceAnchor), f;
  }
  function ei(a) {
    if (!a || e.nodes.one(a.id) !== a) return null;
    if (F.get(a.id) === a) {
      const d = Ee(a.id);
      return d?.kind === "card" && o.cards.some((f) => f.id === d.key) ? d.key : null;
    }
    return a.options?.isComment || Bt(a) ? null : a.id;
  }
  function Mo(a, d) {
    if (a.cards.some((m) => m.id === d)) {
      const m = F.get(Oe(se.card(d)));
      return m?.relationships && m.svgGroup ? m : null;
    }
    const f = e.nodes.one(d);
    return f && F.get(d) !== f && !Bt(f) && f.svgGroup ? f : null;
  }
  function ti(a) {
    const d = [];
    for (const f of a) {
      const m = e.nodes.one(f.parentId);
      if (!m?.relationships || F.get(m.id) === m || m.relationships.hasAssociationId?.(f.id)) continue;
      if (f.targetPoint) {
        const b = m.relationships.addFloatingAssociation(f.targetPoint, kn(f));
        d.push({ type: "addRelationship", data: { ...b } });
        continue;
      }
      const k = e.nodes.one(f.childId);
      if (!k || F.get(k.id) === k) continue;
      const p = m.relationships.addAssociation(k, kn(f));
      d.push({ type: "addRelationship", data: { ...p } });
    }
    return d;
  }
  function wa(a) {
    const d = /* @__PURE__ */ new Set();
    for (const f of a.lines ?? []) {
      if (f.targetPoint) {
        const z = Mo(a, f.parentId);
        if (!z || F.get(z.id) !== z) continue;
        const Y = { ...f, parentId: z.id }, W = JSON.stringify(Y);
        d.add(f.id);
        const H = Re.get(f.id);
        if (H && H.key === W && H.holder === z && !H.other && z.relationships.hasAssociationId?.(f.id)) continue;
        H && e.nodes.one(H.holder.id) === H.holder && H.holder.relationships?.removeAssociation?.(f.id), z.relationships.addFloatingAssociation(f.targetPoint, kn(Y)), Re.set(f.id, { holder: z, other: null, swapped: !1, key: W });
        continue;
      }
      const m = Mo(a, f.parentId), k = Mo(a, f.childId);
      if (!m || !k || m === k) continue;
      const p = F.get(m.id) !== m, b = p ? k : m, v = p ? m : k, I = p ? Xr({ ...f, parentId: b.id, childId: v.id }, f) : { ...f, parentId: b.id, childId: v.id }, $ = JSON.stringify(I);
      d.add(f.id);
      const N = Re.get(f.id);
      N && N.key === $ && N.holder === b && N.other === v && b.relationships.hasAssociationId?.(f.id) || (N && e.nodes.one(N.holder.id) === N.holder && N.holder.relationships?.removeAssociation?.(f.id), b.relationships.addAssociation(v, kn(I)), Re.set(f.id, { holder: b, other: v, swapped: p, key: $ }));
    }
    for (const [f, m] of [...Re])
      d.has(f) || (e.nodes.one(m.holder.id) === m.holder && m.holder.relationships?.hasAssociationId?.(f) && m.holder.relationships.removeAssociation(f), Re.delete(f));
  }
  function Fn(a) {
    const d = a.parentId ? e.nodes.one(a.parentId) : null, f = a.id ?? a.childId;
    !d?.relationships || !f || e.withPolicyAuthority(() => {
      (d.relationships.hasAssociationId?.(f) || !a.id) && d.relationships.removeAssociation(f);
    });
  }
  let pn = null;
  function ga(a, d) {
    if (a === "addRelationship") {
      if (Re.get(d?.id)?.holder.id === d?.parentId) return;
      const f = !!d?.targetPoint, m = e.nodes.one(d?.parentId), k = f ? null : e.nodes.one(d?.childId), p = ei(m), b = f ? null : ei(k);
      if (Bt(m)) return;
      const v = pn?.lineId === d?.id ? o.lines?.find((Y) => Y.id === d?.id) : void 0;
      v && (pn = null);
      const I = (Y) => {
        Fn(d), v && U(O ?? o), e.announce?.(Y), K(n.onRefuse, { reason: Y, laneId: null });
      };
      if (!fn()) {
        Fn(d), v && U(O ?? o);
        return;
      }
      if (Bt(k)) return I(Ko);
      if (!p || !b && !f) return I(v ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const $ = f ? String(d.childId) : b;
      if (v) {
        const Y = o.cards.some((re) => re.id === p), W = !f && o.cards.some((re) => re.id === b);
        if (!Y && !W) return Tt({ remove: v.id });
        const H = { ...hn(d), id: v.id, parentId: p, childId: $ }, D = Sn(o, H);
        if (D) return I(D);
        Fn(d), Tt({ set: H });
        return;
      }
      const N = Ks(o, p, $, hn(d)), z = Sn(o, N);
      if (z) return I(z);
      Fn(d), Tt({ set: N });
      return;
    }
    if (a === "removeRelationship") {
      const f = [...Re].find(([k, p]) => (k === d?.id || !d?.id && p.other?.id === d?.childId) && p.holder.id === d?.parentId)?.[0];
      if (!f) return;
      const m = Re.get(f);
      if (Re.delete(f), e.nodes.one(m.holder.id) !== m.holder || m.other && e.nodes.one(m.other.id) !== m.other || !fn())
        return fn() || T ? void 0 : U(O ?? o);
      pn = { lineId: f }, queueMicrotask(() => {
        T || pn?.lineId !== f || (pn = null, Tt({ remove: f }));
      });
      return;
    }
    if (a === "onLinePropertiesChanged")
      for (const f of Array.isArray(d) ? d : [d]) {
        const m = [...Re].find(([N, z]) => N === f?.associationId && z.holder.id === f?.id);
        if (!m) continue;
        const [k, p] = m, b = o.lines?.find((N) => N.id === k), v = p.holder.relationships?.getAssociations?.().find((N) => N.id === k);
        if (!b || !v) continue;
        if (!fn()) {
          U(O ?? o);
          continue;
        }
        const I = hn(v), $ = p.swapped ? Xr({ ...I, id: b.id, parentId: b.parentId, childId: b.childId }, I) : { ...I, id: b.id, parentId: b.parentId, childId: b.childId };
        JSON.stringify(ya($)) !== JSON.stringify(b) && (Re.set(k, { ...p, key: "" }), Tt({ set: $ }));
      }
  }
  function ya(a) {
    return oo({ ...o, lines: [] }, a)?.lines?.[0] ?? null;
  }
  function Tt(a) {
    const d = o.lines?.find((v) => v.id === ("set" in a ? a.set.id : a.remove)), f = "set" in a ? oo(o, a.set) : Ui(o, a.remove);
    if (!f || f === o) return;
    e.beginHostStep?.(), o = f, e.endHostStep?.(), U(O ?? o);
    const m = "set" in a ? a.set : d, k = [m.parentId, m.childId].map((v) => o.cards.find((I) => I.id === v)?.label ?? e.nodes.one(v)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), p = (v) => k[v] || (v === 1 && m.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in a ? d ? `The line from ${p(0)} to ${p(1)} changed.` : m.targetPoint ? `${p(0)} has a line to a point on the canvas.` : `${p(0)} is joined to ${p(1)}.` : `The line from ${p(0)} to ${p(1)} was taken away.`);
    const b = K(n.onChange, qe(o), { line: a });
    Yo(b, () => {
      if (T || o !== f) return;
      const v = d ? oo(o, d) : "set" in a ? Ui(o, a.set.id) : null;
      v && (o = v, U(O ?? o));
    });
  }
  function ka(a) {
    const d = new Map(a.map((m) => [m.id, m])), f = new Map((o.lines ?? []).map((m) => [m.id, m]));
    for (const m of f.keys()) d.has(m) || Tt({ remove: m });
    for (const [m, k] of d)
      JSON.stringify(f.get(m)) !== JSON.stringify(k) && Sn(o, k) === null && Tt({ set: k });
  }
  function To(a, d) {
    let f = o;
    const m = /* @__PURE__ */ new Map(), k = a.map(({ node: I, offer: $, from: N }) => {
      let z = $.lines;
      for (const [H, D] of m) z = Kt(z, H, D);
      f = An(f, d, { ...$, ...z ? { lines: z } : {} });
      const Y = f.cards[f.cards.length - 1];
      Y.id !== I.id && m.set(I.id, Y.id);
      const W = { ...I.options ?? {}, ...N ? { x: N.x, y: N.y } : {} };
      return { node: I, card: Y, kept: W, lines: Kt(z ?? [], I.id, Y.id), under: $.under, day: $.day };
    });
    e.beginHostStep?.(), o = f;
    let p = o;
    for (const { node: I, card: $ } of k)
      $.id !== I.id && Le.set(I.id, $.id), He.set(Oe(se.card($.id)), { x: I.options?.x ?? 0, y: I.options?.y ?? 0 }), Ht(() => e.removeNode(I.id));
    e.endHostStep?.(), U(o), va(Oe(se.card(k[0].card.id)));
    const b = k.length === 1 && Hi(o, k[0].card) === "" && k[0].card.label ? k[0].card : null;
    b && xa(Oe(se.card(b.id)), b.label);
    const v = o.lanes.find((I) => I.id === d);
    e.announce?.(k.length === 1 ? `${te(k[0].card)} is now a card in ${v.label}. ${vt(o, d)}.${Vr([k[0].card])}` : `${Jr(k.map(({ card: I }) => te(I)))} are now cards in ${v.label}. ${vt(o, d)}.${Vr(k.map(({ card: I }) => I))}`);
    for (const { node: I, card: $, kept: N, lines: z, under: Y, day: W } of k) {
      const H = { cardId: $.id, laneId: d, noteToCard: {
        noteId: I.id,
        label: vr(o, $),
        ...Y && { under: Y },
        ...W !== void 0 && { day: W },
        ...$.look ? { look: $.look } : {},
        ...$.asNote ? { asNote: $.asNote } : {},
        ...z.length ? { lines: z } : {}
      } }, D = () => {
        o !== p || !o.cards.some((de) => de.id === $.id) || (o = ie({ ...o, cards: o.cards.filter((de) => de.id !== $.id), lines: Kt(o.lines, $.id, I.id) }), p = o, U(o));
      }, re = K(n.onChange, qe(o), H);
      e.holdTrade?.(I.id, re), oi(re, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: I.id, isComment: !1 } }]);
      }, () => {
        if (!T) {
          if (D(), !e.nodes.one(N.id)) {
            e.beginHostStep?.();
            const de = Ht(() => e.addNode({ ...N }));
            de && (de.announcedByCreator = !0), e.endHostStep?.();
            const kt = Kt(z, $.id, I.id).filter((we) => !o.cards.some((xe) => xe.id === we.parentId || xe.id === we.childId));
            de?.ready?.then?.(() => {
              T || Ht(() => ti(kt));
            });
          }
          e.announce?.(`${te($)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        T || (D(), e.keepTrade?.(I.id), e.announce?.(`Someone else put ${te($)} on the board first.`));
      });
    }
  }
  function ni(a, d) {
    const f = o.cards.find((N) => N.id === a), m = fe.get(Oe(se.card(a))) ?? {}, k = $s(f), p = e.nodes.one(k) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : k, b = (Wt.cornerRadius ?? 0) > 0, v = f.asNote, I = Hi(o, f), $ = {
      id: p,
      x: Math.round(d.x),
      y: Math.round(d.y),
      width: v?.width ?? m.width ?? 228,
      height: v?.height ?? m.height ?? 76,
      text: I,
      shape: v?.shape ?? (b ? "roundedrectangle" : "rectangle"),
      backgroundColor: f.look?.backgroundColor ?? m.backgroundColor,
      fontColor: f.look?.textColor ?? m.foregroundColor,
      fontSize: f.look?.fontSize ?? m.fontSize,
      borderColor: f.look?.borderColor ?? m.borderColor,
      borderWidth: f.look?.borderWidth ?? m.borderWidth,
      ...f.look?.fontFamily ?? m.fontFamily ? { fontFamily: f.look?.fontFamily ?? m.fontFamily } : {}
    };
    v?.image && Object.assign($, {
      image: v.image.src,
      ...v.image.width ? { imageOrigWidth: v.image.width } : {},
      ...v.image.height ? { imageOrigHeight: v.image.height } : {}
    }), v?.link && ($.link = { ...v.link });
    for (const N of Object.keys($)) $[N] === void 0 && delete $[N];
    return { id: p, note: $ };
  }
  function Bn(a, d, f = "", m = !1) {
    const k = o.cards.find((we) => we.id === a), p = o.lanes.find((we) => we.id === k.laneId), b = o.cards.findIndex((we) => we.id === a), v = o.cards.slice(b + 1).find((we) => we.laneId === k.laneId)?.id, { id: I, note: $ } = ni(a, d), N = k.asNote, z = Zo(o, a), { leave: Y } = Yc(o, a, I), W = Gi(o, a, I);
    e.beginHostStep?.(), o = W;
    const H = o;
    I !== a ? Le.set(I, a) : Le.delete(I);
    const D = Ht(() => e.addNode($));
    D && (D.announcedByCreator = !0), e.endHostStep?.(), U(o);
    const re = Promise.resolve(D?.ready).then(() => T || !D || e.nodes.one(I) !== D ? [] : Ht(() => ti(Y))).catch(() => []);
    D?.ready?.then?.(() => {
      if (T || e.nodes.one(I) !== D) return;
      const we = () => e.selectNodes?.([D]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(we) : we();
    }), m || e.announce?.(`${te(k)} is now a note on the canvas.${f} ${p.label}: ${vt(o, p.id)}.${ma(N?.shape)}`);
    const de = () => {
      e.nodes.one(I) === D && (e.beginHostStep?.(), Ht(() => e.removeNode(I)), e.endHostStep?.());
    }, kt = K(n.onChange, qe(o), { cardId: a, cardToNote: { noteId: I } });
    return e.holdTrade?.(I, kt), oi(kt, () => {
      re.then((we) => {
        D && e.nodes.one(I) === D && e.sendHeld?.([{ type: "onNodeAdded", data: { id: I, nodeOptions: Go(D.options) } }, ...we]);
      });
    }, () => {
      if (!T) {
        if (de(), o === H && !o.cards.some((we) => we.id === a)) {
          const we = {
            id: a,
            label: k.label,
            ...k.look ? { look: k.look } : {},
            ...k.asNote ? { asNote: k.asNote } : {},
            ...z.length ? { lines: z } : {}
          }, xe = An(o, k.laneId, we, v);
          xe && (o = xe, U(o));
        }
        e.announce?.(`${te(k)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      T || (de(), e.keepTrade?.(I), e.announce?.(`Someone else took ${te(k)} off the lanes first.`));
    }), { added: D, answer: kt };
  }
  function ba(a, d, f) {
    const m = f.map((I) => I.id), k = m.indexOf(d), p = a.cards.find((I) => I.id === d);
    if (k < 0 || !p) return a;
    const b = a.cards.filter((I) => I !== p), v = b.findIndex((I) => m.indexOf(I.id) > k);
    return b.splice(v < 0 ? b.length : v, 0, p), ie({ ...a, cards: b });
  }
  function va(a) {
    Fe = Fe.then(() => {
      const d = F.get(a);
      if (T || !d) return;
      const f = () => e.selectNodes?.([d]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
    });
  }
  function xa(a, d) {
    Fe = Fe.then(() => {
      const f = F.get(a);
      T || E || C || !f?.editor?.startInline || f.editor.startInline({ text: d, caret: "all" });
    });
  }
  function Ht(a) {
    return typeof e.onlyHere == "function" ? e.onlyHere(a) : a();
  }
  function oi(a, d, f, m) {
    if (!a || typeof a.then != "function") return d();
    const k = a.then((p) => {
      p === !0 ? d() : p === !1 ? f() : p === "taken" && m();
    }, () => f());
    e.holdUntil?.(k);
  }
  function mn(a, d, f, m) {
    if (!n.confirmOverride || E || O || ot() || C) return;
    const k = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, p = (W, H) => {
      if (!m) {
        const re = $n(W, a, d, H);
        return re && { next: re };
      }
      const D = Qe(W, [{ ...m.edit, override: !0 }], { actor: { by: H.by, via: "chat" }, now: H.at });
      return "refused" in D ? null : { next: D.workshop, said: D.report.edits.map((re) => re.said).join(" ") };
    }, b = p(o, k);
    if (!b) return;
    const v = o.cards.find((W) => W.id === a), I = o.lanes.find((W) => W.id === d);
    if (!v) return;
    const $ = b.next.cards.find((W) => W.id === a)?.override?.sentence ?? f, N = m?.to ?? (m && i?.overrideWords?.(o, m.edit));
    let z;
    const Y = { cardId: a, laneId: d, card: v.label, lane: I?.label ?? "", reason: $, ...N && { to: N } };
    try {
      z = n.confirmOverride(Y);
    } catch (W) {
      console.error("WORKSHOP: confirmOverride threw", W);
      return;
    }
    Promise.resolve(z).then((W) => {
      if (W !== !0 || T || E || O || ot()) return;
      const H = o.cards.find((de) => de.id === a), D = H && p(o, { by: K(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!H || !D) {
        e.announce?.(`${H ? te(H) : "That card"} can't be moved ${N ?? "to " + (I?.label ?? "there")} now.`);
        return;
      }
      o = D.next, U(o), e.announce?.(D.said ?? `${te(H)} moved to ${I?.label ?? ""} anyway. ${$}`);
      const re = o.cards.find((de) => de.id === a)?.laneId ?? d;
      K(n.onChange, qe(o), { cardId: a, laneId: re, override: !0, reason: $, ...m && { edits: [{ ...m.edit, override: !0 }] } });
    }, () => {
    });
  }
  function Aa(a, d, f) {
    ke(!1), ye = { laneId: d.laneId, reason: d.reason, timer: setTimeout(() => ke(), 1500) }, U(o, { skip: d.cardId });
    const m = o.lanes.find((k) => k.id === d.laneId);
    e.announce?.(`${a || "The empty card"} can't move ${f ?? "to " + (m?.label ?? "that lane")}. ${d.reason}`), K(n.onRefuse, d);
  }
  function ke(a = !0) {
    ye && (clearTimeout(ye.timer), ye = null, a && !T && rt());
  }
  function rt() {
    U(J && J.outcome.kind === "candidate" ? J.outcome.next : V?.next ?? O ?? o, { skip: J?.cardId });
  }
  function Lo(a, d = !1) {
    const f = o.cards.find((m) => m.id === a)?.label ?? "";
    return d ? f : q.get(a) || f;
  }
  const it = /* @__PURE__ */ new Map();
  function ri(a) {
    const d = Ci(a), f = new Set(T ? [] : d?.notes ?? []), m = C || E, k = ws(a), p = [];
    for (const v of /* @__PURE__ */ new Set([...it.keys(), ...f])) {
      const I = e.nodes?.one?.(v);
      if (!I) {
        f.has(v) || it.delete(v);
        continue;
      }
      const $ = f.has(v) ? m ? k ? 1 : 0 : 0.55 : 1, N = it.get(v) ?? 1;
      $ !== N && (I.setNoteOpacity?.($, { duration: N === 0 && $ === 1 && !bn() ? 420 : 0 }), N === 0 && $ === 1 && p.push(String(I.options?.text ?? "").trim())), I.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", f.has(v)), f.has(v) ? it.set(v, $) : it.delete(v);
    }
    const b = p.filter(Boolean).join(" ");
    b && e.announce?.("Revealed: " + b);
  }
  function ii(a) {
    const d = di(a, Eo()), f = new Map(d.map((p) => [p.options.id, p.options]));
    if (C) for (const p of Zn(a).keys()) {
      const b = f.get(se.card(p));
      if (!b) continue;
      const v = q.get(p);
      if (b.text = Lo(p), b.textYAlign = v ? "top" : "middle", b.textXAlign = v ? "left" : "center", !v) {
        b.textOpacity = 0.62;
        continue;
      }
      delete b.textOpacity;
      const I = a.cards.find((xe) => xe.id === p), $ = a.cards.filter((xe) => xe.laneId === I?.laneId), N = Math.max(13, Math.min(Number(b.fontSize) || 15, Se.writeCardHeight ? 20 : 15)), z = Number(b.width) || 0, Y = Number(b.height) || 0, W = Math.max(1, Math.floor((z - 24) / (N * 0.47))), H = v.split(/\s+/).reduce((xe, gn) => {
        const zo = xe[xe.length - 1];
        return zo && (zo + " " + gn).length <= W ? xe[xe.length - 1] = zo + " " + gn : xe.push(gn), xe;
      }, []).reduce((xe, gn) => xe + Math.max(1, Math.ceil(gn.length / W)), 0), D = Math.ceil(H * N * 1.3 + 24);
      if (b.fontSize = N, D <= Y || $[$.length - 1]?.id !== p) continue;
      const re = (xe) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(xe ?? ""))?.[1] ?? 0);
      b.height = D, b.vectorPath && (b.vectorPath = ut(z, D, re(b.vectorPath)));
      const de = I && f.get(se.column(I.laneId));
      if (!de) continue;
      const kt = Number(b.yPos) + D + 10, we = Number(de.yPos);
      kt > we + Number(de.height) && (de.height = kt - we, de.vectorPath && (de.vectorPath = ut(Number(de.width), de.height, re(de.vectorPath))));
    }
    const m = (p, b, v, I = !1) => {
      const $ = f.get(se.column(p));
      $ && ($.borderColor = b, $.borderWidth = v, delete $.borderStyle);
      const N = I && f.get(se.lane(p));
      N && (N.borderColor = b, N.borderWidth = v);
    }, k = J?.cardId ?? V?.cardId;
    if ($e = /* @__PURE__ */ new Map(), k) {
      const p = o.cards.find((I) => I.id === k)?.laneId, b = Fi(o, k);
      if (!i || i.laneCues)
        for (const I of b) I.id !== p && (m(I.id, qi, 2), $e.set(I.id, "open"));
      if (i?.laneCues) {
        for (const I of o.lanes) if (!b.includes(I)) {
          const $ = f.get(se.column(I.id));
          $ && ($.backgroundColor = "#e9e8e2"), $e.set(I.id, "closed");
        }
      }
      const v = J ? J.outcome : V?.laneId ? { kind: "candidate", laneId: V.laneId } : null;
      v?.kind === "candidate" && (m(v.laneId, ji, 3, !0), $e.set(v.laneId, "over")), v?.kind === "refused" && (m(v.laneId, Qo, 3), $e.set(v.laneId, "refused"));
    }
    if (oe && !k) {
      for (const p of oe.open) p !== oe.laneId && (m(p, qi, 2), $e.set(p, "open"));
      oe.laneId && !oe.refusal && (m(oe.laneId, ji, 3, !0), $e.set(oe.laneId, "over")), oe.laneId && oe.refusal && (m(oe.laneId, Qo, 3), $e.set(oe.laneId, "refused"));
    }
    if (V?.laneId === null && V.spot) {
      const p = f.get(se.card(V.cardId));
      p && (p.xPos = V.spot.x, p.yPos = V.spot.y);
    }
    if (ye) {
      $e.set(ye.laneId, "refused"), m(ye.laneId, Qo, 3, !0);
      const p = f.get(se.caption(ye.laneId));
      if (p && (p.text = ye.reason, p.foregroundColor = "#b42318", !i)) {
        const b = f.get(se.column(ye.laneId));
        b && (p.xPos = b.xPos + 6, p.width = b.width - 12, p.height = 30, p.vectorPath = ut(p.width, 30, 0), p.backgroundColor = "transparent");
      }
    }
    if (jn = /* @__PURE__ */ new Set(), O && a === O) {
      const p = (v, I) => JSON.stringify(v) === JSON.stringify(I), b = (v) => {
        const I = f.get(v);
        I && (I.borderStyle = "dashed", I.borderColor = vc, I.borderWidth = 2, jn.add(Oe(v)));
      };
      for (const v of a.cards) p(v, o.cards.find((I) => I.id === v.id)) || b(se.card(v.id));
      for (const v of a.lanes) p(v, o.lanes.find((I) => I.id === v.id)) || b(se.lane(v.id));
    }
    for (const p of d) {
      p.options.id = Oe(p.options.id);
      for (const b of p.relationships.associations)
        b.parentId = Oe(b.parentId), b.childId = Oe(b.childId);
    }
    return d;
  }
  function Eo() {
    return J || V ? o.lanes.map((a) => o.cards.filter((d) => d.laneId === a.id).length) : void 0;
  }
  function U(a, d = {}) {
    if (T) return;
    Se = d.layout ?? ce, mt = { model: a, skip: d.skip, grip: d.grip, animate: d.animate !== !1 };
    const f = ii(a), m = [];
    for (const { options: p } of f) {
      const b = p.id;
      if (F.has(b)) continue;
      const v = He.get(b);
      He.delete(b);
      const I = v && d.animate !== !1 && !bn() ? { ...p, xPos: v.x, yPos: v.y } : p, $ = e.nodes.add(Xl(I));
      F.set(b, $), fe.set(b, { ...I }), $.ready && m.push($.ready.then(() => {
        if (F.get(b) !== $) return;
        $.applyGovernance?.(), Dr(b) && $.toBack?.(!1), Ee(b)?.kind === "handle" && $.svgGroup?.front?.();
        const N = ui(mt?.model ?? a, b);
        N && $.svgGroup?.node?.setAttribute("aria-label", N);
      }).catch(() => {
      }));
    }
    const k = mt;
    Fe = Promise.all([Fe, ...m]).then(() => {
      T || mt !== k || Ia(ii(k.model), k);
    }).catch((p) => console.warn("WORKSHOP: could not draw the workshop", p));
  }
  function Ia(a, d) {
    const f = new Set(a.map((k) => k.options.id)), m = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [p, b] of [...F]) {
        if (f.has(p)) continue;
        for (const [I, $] of [...ne])
          $.parentId !== p && $.childId !== p || ($.parent.relationships?.removeAssociation(I), ne.delete(I));
        e.deselectNode?.(b), b.editor?.cancelInline?.(), F.delete(p), fe.delete(p);
        const v = Ie.get(p);
        v && (Ie.delete(p), pe.delete(v)), e.nodes.remove(p);
      }
      for (const { options: p } of a) {
        const b = p.id, v = F.get(b);
        if (!v?.svgGroup) continue;
        const I = fe.get(b) ?? {}, $ = v.editor?.isInlineEditing?.();
        (p.fontSize !== I.fontSize || p.foregroundColor !== I.foregroundColor || p.fontWeight !== I.fontWeight || p.textOpacity !== I.textOpacity || p.textYAlign !== I.textYAlign || p.textXAlign !== I.textXAlign) && (v.options.fontSize = p.fontSize, v.options.fontColor = p.foregroundColor, v.options.fontWeight = p.fontWeight, p.textOpacity !== I.textOpacity && (v.options.textOpacity = p.textOpacity ?? 1), p.textYAlign !== I.textYAlign && (v.options.textYAlign = p.textYAlign), p.textXAlign !== I.textXAlign && (v.options.textXAlign = p.textXAlign ?? "center"), v.applyTextStyle?.()), (p.width !== I.width || p.height !== I.height) && (p.vectorPath ? (v.options.width = p.width, v.options.height = p.height, v.setShape?.(v.options.shape, p.vectorPath), Dr(b) && v.toBack?.(!1)) : v.setSize?.(p.width, p.height)), p.text !== I.text && !$ && v.setText?.(p.text), p.backgroundColor !== I.backgroundColor && v.setColors?.(p.backgroundColor), (p.borderColor !== I.borderColor || p.borderWidth !== I.borderWidth || p.borderStyle !== I.borderStyle) && (v.options.borderColor = p.borderColor, v.options.borderWidth = p.borderWidth, v.options.borderStyle = p.borderStyle, v.applyBorder?.());
        const N = p.xPos !== I.xPos || p.yPos !== I.yPos || Math.abs((v.options.x ?? 0) - p.xPos) > 0.5 || Math.abs((v.options.y ?? 0) - p.yPos) > 0.5;
        if (b !== (d.skip && Oe(se.card(d.skip))) && b !== (d.grip && Oe(d.grip)) && N) {
          const W = d.animate && !bn() ? 180 : 0, H = m.includes(v) ? () => {
            !T && F.get(b) === v && (e.getSelectedNodes?.() ?? []).includes(v) && e.updateSelectionResizeRotate?.();
          } : void 0;
          H && W && m.length === 1 && v.resizeRotate?.disable?.(), v.position(p.xPos, p.yPos, H, void 0, W);
        }
        const z = ui(d.model, b);
        z && v.svgGroup.node.getAttribute("aria-label") !== z && v.svgGroup.node.setAttribute("aria-label", z), jn.has(b) ? v.svgGroup.node.setAttribute("data-workshop-proposed", "") : v.svgGroup.node.removeAttribute("data-workshop-proposed"), v.svgGroup.node.toggleAttribute?.("data-workshop-focused", me), v.svgGroup.node.toggleAttribute?.("data-workshop-draft", P);
        const Y = Ee(b);
        if (Y?.kind === "column") {
          const W = $e.get(Y.key);
          W ? v.svgGroup.node.setAttribute("data-workshop-drop", W) : v.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        Y?.kind === "handle" && v.svgGroup.front?.(), fe.set(b, { ...p });
      }
      const k = /* @__PURE__ */ new Map();
      for (const p of a) for (const b of p.relationships.associations) k.set(b.id, b);
      for (const [p, b] of [...ne])
        k.has(p) && F.get(b.parentId) === b.parent && F.get(b.childId) === b.child || (b.parent.relationships?.removeAssociation(p), ne.delete(p));
      for (const [p, b] of k) {
        if (ne.has(p)) continue;
        const v = F.get(b.parentId), I = F.get(b.childId);
        !v?.relationships || !I?.svgGroup || (v.relationships.addAssociation(I, kn(b)), ne.set(p, { parentId: b.parentId, childId: b.childId, parent: v, child: I }));
      }
      wa(d.model);
    }), Ut(d.model), Hn = d.model, No(), ri(d.model), e.notifyNodeChanged?.();
  }
  let Hn = null;
  function wn() {
    return !!Se.narrow || Se.lanesPerRow === 1;
  }
  function $o() {
    let a;
    try {
      a = cd(o, {}, i).width;
    } catch {
      a = void 0;
    }
    return { layout: Se, focused: me, draft: P, scale: h, tagScale: w, narrow: wn(), room: a };
  }
  function si() {
    if (A === 1) return [1, 1];
    const a = jo(), d = Math.min(A, dr(a));
    return [d, Math.round(to(a, wn() && !P, d) * 20) / 20];
  }
  function No() {
    if (!l || T) return;
    [h, w] = si();
    const a = Hn ?? o, d = i ? i.places(a, Se) : tt(a, { layout: Se }), f = i || a.lanes[0]?.station ? void 0 : d.places;
    let m = null;
    for (const b of F.values()) {
      const v = b.svgGroup?.node;
      v?.parentNode && (!m || v.compareDocumentPosition(m) & 4) && (m = v);
    }
    l.draw({
      board: a,
      scope: r,
      origin: Z,
      size: { width: d.width, height: d.height },
      ...$o(),
      places: f,
      under: m,
      maxScale: A,
      ...n.onFocusDone && { onDone: () => K(n.onFocusDone) }
    });
    const k = i ? Ql(d.parts, d.width, d.height).places : void 0;
    xo = { places: f?.map((b) => ({ ...b, ...oa(a, b, Wt) })) ?? k, width: d.width, height: d.height }, Gt();
  }
  function Sa() {
    return (T ? [] : e.getSelectedNodes?.() ?? []).some((d) => F.get(d.id) === d);
  }
  function Gt() {
    const a = Es, d = Hn ?? o;
    if (!!!(a && xo && !T && !E && !P && !L && !O && !C && wt !== "off" && (wt === "always" || me || Sa()))) {
      Je?.remove(), Je = null;
      return;
    }
    let m;
    try {
      m = a.controls(d, xo, { scale: Math.min(2, h), finger: wn() });
    } catch {
      m = [];
    }
    Je ? Je.update(m, Z) : Je = a.draw(e, r ?? "main", m, {
      origin: Z,
      announce: (k) => e.announce?.(k),
      onRuleEdit: (k, p) => {
        if (T || E || !n.onRuleEdit) return !1;
        const b = K(n.onRuleEdit, k, p);
        return b instanceof Promise ? b.then(Boolean, () => !1) : !!b;
      }
    });
  }
  function Oa() {
    const a = e.canvas?.node, d = si;
    if ([h, w] = d(), A === 1 || !l || !a || typeof MutationObserver > "u") return;
    let f = null;
    const m = new MutationObserver(() => {
      f && clearTimeout(f), f = setTimeout(() => {
        f = null;
        const [k, p] = d();
        T || k === h && p === w || (h = k, w = p, No());
      }, 120);
    });
    m.observe(a, { attributes: !0, attributeFilter: ["viewBox"] }), g = () => {
      m.disconnect(), f && clearTimeout(f);
    };
  }
  let Ge = null;
  function ai(a) {
    const d = Ee(a);
    return d ? d.kind === "card" ? d.key : i?.cardOfPart?.(o, De(a)) ?? null : null;
  }
  function li() {
    if (x) return i?.cardOfPart?.(o, x.name) ?? null;
    if (J) return J.cardId;
    if (Dn) return Dn;
    const a = T ? [] : e.getSelectedNodes?.() ?? [];
    return a.length === 1 && F.get(a[0].id) === a[0] ? ai(a[0].id) : null;
  }
  let Po = null;
  function ci() {
    T || !c || !Ge || li() !== Po && Ut(Ge);
  }
  function Ut(a) {
    if (c) {
      Ge = a, Po = li();
      const d = o.lanes.map((k) => F.get(Oe(se.column(k.id)))?.svgGroup?.node).reduce((k, p) => p && (!k || k.compareDocumentPosition(p) & 4) ? p : k, null), f = e.canvas?.viewbox?.(), m = f && [f.x, f.y, f.width, f.height].every(Number.isFinite) ? { x: f.x - Z.x, y: f.y - Z.y, width: f.width, height: f.height } : null;
      c.draw(o, a === o ? null : a, {
        origin: Z,
        layout: Se,
        above: d,
        view: m,
        announce: (k) => e.announce?.(k),
        focus: Po,
        boardFocused: me,
        picked: y,
        onPick: La,
        gripSize: rn,
        clamp: x?.last?.clampedReason ? { name: x.name, text: x.last.clampedReason } : J?.outcome.kind === "candidate" && J.outcome.said ? { name: "card-" + J.cardId, text: J.outcome.said } : !x && le ? { name: le.name, text: le.reason } : null,
        refused: !!x?.last?.refusal || !x && !!le,
        onUnlink: (k, p) => {
          if (E || O || J || x || ot()) return;
          const b = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: p }, to: { id: k } } : { kind: "unlink_tasks", card: { id: k }, waitsOn: { id: p } }, v = Qe(o, [b]);
          "refused" in v ? e.announce?.(v.refused.reason) : Un(v.workshop, o.lanes[0]?.station ? { laneId: p } : { cardId: k });
        }
      });
    }
  }
  function st(a) {
    return { x: a.x - Z.x, y: a.y - Z.y };
  }
  function Ro(a, d) {
    const f = i?.noteDay?.(o, st(d), Se);
    return typeof f == "number" && Number.isFinite(f) && (a.day = f), a;
  }
  function _o(a, d) {
    const f = i?.noteCell?.(o, st(d), Se);
    return f ? a.cell = f : delete a.cell, a;
  }
  function at(a) {
    return i ? i.places(a, Se) : { ...tt(a, { layout: ce }), parts: [] };
  }
  function Ca(a, d) {
    const f = i.places(a, Se).parts.find((m) => m.name === d);
    return f ? { x: f.x, y: f.y, width: f.width, height: f.height } : void 0;
  }
  function jo() {
    try {
      const a = e.getZoom?.();
      return typeof a == "number" && a > 0 ? a : 1;
    } catch {
      return 1;
    }
  }
  function Ma() {
    qn?.(), qn = null, rn = Uo(jo());
    const a = e.canvas?.node;
    if (!Gn() || !a || typeof MutationObserver > "u") return;
    let d = null;
    const f = () => {
      if (d = null, T || !Gn()) return;
      if (x || J) {
        d = setTimeout(f, 250);
        return;
      }
      const k = Uo(jo());
      Math.abs(k - rn) < 2 || (rn = k, U(O ?? o));
    }, m = new MutationObserver(() => {
      d && clearTimeout(d), d = setTimeout(f, 200);
    });
    m.observe(a, { attributes: !0, attributeFilter: ["viewBox"] }), qn = () => {
      m.disconnect(), d && clearTimeout(d);
    };
  }
  function Gn() {
    return !i && !!o.lanes[0]?.station && me && !E && !O && !ot();
  }
  function Ta(a) {
    const d = Cs(a);
    if (!d || !Gn()) return null;
    const f = o;
    return (m) => {
      const k = wc(f, m), p = yc(f, d, d.kind === "link" && k === d.from ? null : k);
      return p.next ? { next: p.next } : { next: f, clampedReason: p.refusal, refusal: p.refusal };
    };
  }
  function La(a) {
    if (T || me) return;
    const d = e.getSelectedNodes?.() ?? [];
    M = new Set(d.map((p) => p.id)), y = a, d.length && e.clearSelection?.(), Ge && Ut(Ge), Ft();
    const [f, m] = a.split(">"), k = (p) => o.lanes.find((b) => b.id === p)?.label ?? p;
    e.announce?.(`Path from ${k(f)} to ${k(m)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function di(a, d) {
    if (!i) {
      const f = ld(a, { native: !0, origin: Z, rows: d, layout: ce, style: Wt }).nodes;
      return Gn() ? [...f, ...Ls(o, Z, rn)] : f;
    }
    return i.notes(a, Se, Z, Wt);
  }
  function Un(a, d, f) {
    const m = i ? i.editsBetween(o, a) : kc(o, a);
    if (!m.length) return !1;
    const k = Qe(o, m);
    return "refused" in k ? (e.announce?.(k.refused.reason), K(n.onRefuse, { ...d, laneId: k.refused.laneId, reason: k.refused.reason }), !1) : (o = k.workshop, U(o, { skip: f }), e.announce?.(k.report.edits.map((p) => p.said).join(" ")), K(n.onChange, qe(o), { ...d, edits: m }), !0);
  }
  function ui(a, d) {
    const f = Ee(d);
    if (f?.kind === "lane" || f?.kind === "caption") {
      if (f.kind === "caption" && a.lanes.some((k) => k.station)) return null;
      const m = a.lanes.find((k) => k.id === f.key);
      return m ? `${m.label}, ${vt(a, m.id)}` : null;
    }
    if (f?.kind === "card") {
      const m = a.cards.find((p) => p.id === f.key), k = m && a.lanes.find((p) => p.id === m.laneId);
      return m && k ? `${m.label || "Empty card"}, in ${k.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return f?.kind === "handle" ? i ? i.label?.(a, De(d)) ?? null : gc(a, De(d)) : null;
  }
  function qo(a, d) {
    const f = di(a).find((m) => m.options.id === d)?.options;
    return f ? { x: f.xPos, y: f.yPos } : null;
  }
  function Lt() {
    (J || x) && e.cancelGovernedDrag?.("host"), J = null, x = null, V && (V = null, K(n.onPreview, null)), ke(!1);
  }
  return {
    toCanvas(a) {
      if (T || E || ot() || C) return "This workshop is view-only here.";
      if (!o.cards.some((p) => p.id === a)) return "That card is no longer on the board.";
      const d = no(o, a);
      if (d) return d;
      V && yt(), O && (Lt(), O = null, U(o), e.refreshGovernance?.());
      const { width: f } = at(o), m = F.get(Oe(se.card(a)))?.options, k = o.cards.find((p) => p.id === a);
      return Bn(a, an({
        x: Z.x + f + 32,
        y: m?.y ?? Z.y,
        width: k?.asNote?.width ?? m?.width ?? 228,
        height: k?.asNote?.height ?? m?.height ?? 76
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
      const { width: a, height: d } = at(o);
      return { x: Z.x, y: Z.y, width: a, height: d };
    },
    get frame() {
      const { width: a, height: d } = at(o);
      if (!l) return { x: Z.x, y: Z.y, width: a, height: d };
      const f = ur(o, { width: a, height: d }, { ...$o(), scale: 1, tagScale: to(1, wn() && !P) });
      return { x: Z.x + f.x, y: Z.y + f.y, width: f.width, height: f.height };
    },
    frameAt(a) {
      const { width: d, height: f } = at(o);
      if (!l) return { x: Z.x, y: Z.y, width: d, height: f };
      const m = Math.min(A, dr(a)), k = ur(o, { width: d, height: f }, { ...$o(), scale: m, tagScale: A === 1 ? 1 : Math.round(to(a, wn() && !P, m) * 20) / 20 });
      return { x: Z.x + k.x, y: Z.y + k.y, width: k.width, height: k.height };
    },
    get focused() {
      return me;
    },
    setFocused(a) {
      if (T) return;
      const d = me;
      me = !!a;
      for (const f of F.values()) f.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", me);
      d !== me && (y && (y = null, queueMicrotask(Ft)), !i && o.lanes[0]?.station ? (Lt(), Ma(), U(O ?? o)) : Ge && Ut(Ge), No());
    },
    pulse() {
      return !T && !!l?.pulse();
    },
    get written() {
      return Object.fromEntries(q);
    },
    setControls(a) {
      T || (wt = a === "always" || a === "selected" ? a : "off", Gt());
    },
    setLayout(a) {
      if (T) throw new Error("This workshop has been detached.");
      const d = Wi(a);
      i ? i.places(o, d) : tt(o, { layout: d }), JSON.stringify(d) !== JSON.stringify(ce) && (Lt(), ce = d, U(O ?? o));
    },
    whenDrawn: () => Fe,
    update(a) {
      if (T) throw new Error("This workshop has been detached.");
      const d = ie(a);
      Lt(), o = d;
      const f = E;
      E = S || s(o), U(O ?? o), E !== f && e.refreshGovernance?.();
    },
    preview(a) {
      if (T) throw new Error("This workshop has been detached.");
      const d = a ? ie(a) : null;
      Lt(), O = d, Gt(), U(O ?? o), e.refreshGovernance?.();
    },
    refuse(a, d) {
      const f = o.lanes.find((m) => m.id === a);
      T || !f || (ke(!1), ye = { laneId: a, reason: d, timer: setTimeout(() => ke(), 1500) }, rt(), e.announce?.(`${f.label}: ${d}`));
    },
    setReadOnly(a) {
      S = !!a;
      const d = S || s(o);
      T || E === d || (Lt(), E = d, Gt(), U(O ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!T) {
        Lt(), T = !0, xn.get(e)?.delete(Io), qn?.(), g?.(), l?.destroy(), pr.delete(Wr), Je?.remove(), Je = null, le && clearTimeout(le.timer), e.element?.removeEventListener?.("pointerdown", Br, !0), Mt && clearTimeout(Mt), e.element?.ownerDocument?.removeEventListener?.("pointerup", Hr, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", Gr, !0), ca?.();
        for (const [a, d] of it) d !== 1 && e.nodes?.one?.(a)?.setNoteOpacity?.(1, { duration: 0 });
        for (const a of it.keys()) e.nodes?.one?.(a)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        it.clear(), c && e.element?.removeEventListener?.("pointerover", Fr), e.withPolicyAuthority(() => {
          for (const [a, d] of Re) e.nodes.one(d.holder.id) === d.holder && d.holder.relationships?.removeAssociation?.(a);
          for (const [a, d] of ne) d.parent.relationships?.removeAssociation(a);
          for (const [a, d] of F)
            e.deselectNode?.(d), d.editor?.cancelInline?.(), e.nodes.one(a) === d && e.nodes.remove(a);
        }), ne.clear(), Re.clear(), F.clear(), fe.clear(), pe.clear(), Ie.clear(), la(), c?.destroy(), zn = !1, Ft(), e.notifyNodeChanged?.();
      }
    }
  };
}
function qe(e) {
  if (!e.tally && !e.truth) return e;
  const { tally: t, truth: n, ...r } = e;
  return r;
}
function K(e, ...t) {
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
function zi(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function Sc(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function Wi(e) {
  const t = {};
  return e?.lanesPerRow !== void 0 && (t.lanesPerRow = e.lanesPerRow), e?.narrow && (t.narrow = !0), e?.width !== void 0 && (t.width = e.width), e?.laneWidth !== void 0 && (t.laneWidth = e.laneWidth), e?.writeCardHeight !== void 0 && (t.writeCardHeight = e.writeCardHeight), t;
}
function Oc(e) {
  const t = e.nodes?.allNodes ?? [];
  if (!t.length) return { x: 40, y: 40 };
  let n = -1 / 0, r = 1 / 0;
  for (const o of t)
    n = Math.max(n, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(n + 80), y: Math.round(r) };
}
function Cc(e) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s callout is an object.");
  const t = e, n = Object.keys(t).find((i) => i !== "kicker" && i !== "text");
  if (n) throw new Error("A board’s callout does not take " + n + ".");
  const r = (i, s, c) => {
    if (typeof i != "string" || !i.trim() || i.trim().length > s || /[\u0000-\u0008\u000b-\u001f\u007f]/.test(i)) throw new Error(c + " has 1 to " + s + " characters of plain text.");
    return i.replace(/\s+/g, " ").trim();
  }, o = { kicker: r(t.kicker, 24, "A callout’s kicker") };
  return t.text !== void 0 && (o.text = r(t.text, 300, "A callout’s prompt")), o;
}
const Mc = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"];
function ue(e) {
  return Mc.includes(e.kind) ? e.kind : void 0;
}
function Pe(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Ke(e, t = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > t)
    throw new Error(`Labels must contain 1 to ${t} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function Tc(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const t = go(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function go(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function Xn(e) {
  const t = ue(e);
  return t ? ze(t).cards[0] : js;
}
const yo = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function mr(e) {
  if (typeof e != "string" || !yo.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function $s(e) {
  return e.noteId ?? e.id;
}
function ko(e) {
  const t = go(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function Ns(e) {
  const t = Pe(e);
  let n;
  try {
    n = new URL(Ke(t.src, 2048));
  } catch {
    throw new Error("Use a full HTTPS address for the image.");
  }
  if (n.protocol !== "https:" || n.username || n.password || n.href.length > 2048)
    throw new Error("Use an HTTPS image address without sign-in details.");
  return { src: n.href, alt: Ke(t.alt, 240) };
}
function Ue(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const Ps = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, Lc = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function wr(e) {
  const t = Pe(e), n = {}, r = (i) => {
    if (typeof i != "string" || !Ps.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, s, c) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < s || i > c) throw new Error("A card size is out of range.");
    return i;
  };
  if (t.backgroundColor !== void 0 && (n.backgroundColor = r(t.backgroundColor)), t.textColor !== void 0 && (n.textColor = r(t.textColor)), t.borderColor !== void 0 && (n.borderColor = r(t.borderColor)), t.fontFamily !== void 0) {
    if (typeof t.fontFamily != "string" || !Lc.test(t.fontFamily)) throw new Error("Use a plain type family for a card.");
    n.fontFamily = t.fontFamily;
  }
  return t.fontSize !== void 0 && (n.fontSize = o(t.fontSize, 6, 200)), t.borderWidth !== void 0 && (n.borderWidth = o(t.borderWidth, 0, 20)), Object.keys(n).length ? n : void 0;
}
function Rs(e) {
  const t = {};
  for (const [n, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        wr({ [n]: r }) && (t[n] = r);
      } catch {
      }
  return wr(t);
}
function gr(e) {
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
function Di(e) {
  try {
    return !!fo({ link: e });
  } catch {
    return !1;
  }
}
function fo(e) {
  const t = Pe(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = Pe(t.image);
    if (!gr(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
    if (!(typeof o == "string" ? o.length <= 2048 : !!o && typeof o == "object" && !Array.isArray(o) && JSON.stringify(o).length <= 2048 && Object.values(o).every((s) => typeof s == "string")) || r.type !== void 0 && (typeof r.type != "string" || !/^[A-Za-z]{1,40}$/.test(r.type)) || r.show !== void 0 && typeof r.show != "boolean") throw new Error("A card keeps a link as a note does.");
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
const en = 96, Ec = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, $c = ["solid", "dashed", "dotted"], Nc = 1e7;
function tn(e) {
  const t = Pe(e);
  if (typeof t.id != "string" || !Ec.test(t.id)) throw new Error("A line needs a short id.");
  const n = { id: t.id, parentId: mr(t.parentId), childId: mr(t.childId) };
  if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, s) => {
    const c = t[o];
    if (c != null) {
      if (typeof c != "number" || !Number.isFinite(c) || c < i || c > s) throw new Error("A line's look is out of range.");
      n[o] = c;
    }
  };
  if (t.lineColor !== void 0 && t.lineColor !== null) {
    if (typeof t.lineColor != "string" || !Ps.test(t.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    n.lineColor = t.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), t.lineDash !== void 0 && t.lineDash !== null) {
    if (!$c.includes(t.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = Pe(t.targetPoint), i = (s) => typeof s == "number" && Number.isFinite(s) && Math.abs(s) <= Nc;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((s) => s !== "x" && s !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const s = Pe(i), c = (l) => typeof l == "number" && Number.isFinite(l) && l >= 0 && l <= 1;
    if (!c(s.x) || !c(s.y) || Object.keys(s).some((l) => l !== "x" && l !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: s.x, y: s.y };
  }
  return n;
}
function Pc(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(tn).map((r) => _s(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (xt(n.map((r) => r.id), "line ID"), n.length > en) throw new Error(`A workshop holds up to ${en} lines.`);
  return n;
}
function _s(e, t) {
  if (!e.targetPoint || !t.has(e.childId)) return e;
  const { targetPoint: n, ...r } = e;
  return r;
}
function xt(e, t) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${t}.`);
}
function Nr({ lanes: e, presentationOrder: t }) {
  if (t === void 0) return e.slice();
  if (!Array.isArray(t) || t.length !== e.length || new Set(t).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(t, (n) => {
    const r = e.find((o) => o.id === n);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function Rc(e) {
  return (e.signals ?? []).map((t) => {
    const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
    return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
  });
}
const Vt = (e) => "lane-" + e, ft = (e) => "card-" + e, ho = (e) => "image-" + e;
function su(e, t = {}) {
  const n = Rc(e), r = se.of(t.scope);
  return Nr(e).map((o) => {
    const i = e.cards.filter((l) => l.laneId === o.id), s = n.filter((l) => l.laneId === o.id), c = [r.lane(o.id)];
    return o.station?.image && c.push(r.image(o.id)), { lane: o, cards: i, signals: s, nodeIds: [...c, ...i.map((l) => r.card(l.id))] };
  });
}
const Pr = 5, js = 24, po = 3;
function _c(e, t, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (s, c) => typeof s == "string" && s.trim().length > 0 && s.length <= c && !/[\u0000-\u001f\u007f<>]/.test(s), i = r.was === void 0 ? void 0 : jc(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !t.includes(r.from) || r.from === n && !i || Object.keys(r).some((s) => !["by", "at", "sentence", "from", "was"].includes(s)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function jc(e) {
  const t = () => new Error("A move made anyway says what it changed as it was before.");
  if (!e || typeof e != "object" || Array.isArray(e)) throw t();
  const n = e, r = Object.keys(n);
  if (!r.length || r.some((i) => !["lag", "duration", "parentId"].includes(i))) throw t();
  const o = {};
  for (const i of ["lag", "duration"]) {
    if (n[i] === void 0) continue;
    const s = n[i];
    if (typeof s != "number" || !Number.isInteger(s) || Math.abs(s) > 1e3) throw t();
    o[i] = s;
  }
  if (n.parentId !== void 0) {
    if (n.parentId !== null && (typeof n.parentId != "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(n.parentId))) throw t();
    o.parentId = n.parentId;
  }
  return o;
}
function ie(e) {
  const t = Pe(e);
  if (t.version !== 1) throw new Error("Unsupported workshop version.");
  if (t.kind !== void 0 && t.kind !== "release-plan" && !ue(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = ue(t), o = r ? ze(r) : void 0, i = { id: Ue }, s = Ke(t.title, 120), c = t.quiz !== void 0 && t.quiz !== null, l = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((L) => L?.kind === "write"), h = c && Array.isArray(t.lanes) && t.lanes.some((L) => L?.station !== void 0);
  if (!Array.isArray(t.lanes) || t.lanes.length < (l ? 1 : 2) || t.lanes.length > (h ? so.slots + 1 : Pr + (c ? 1 : 0)))
    throw new Error(c ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const w = o?.cards ?? [js, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > w[0]) throw new Error(w[1]);
  const g = t.lanes.map((L) => {
    const u = Pe(L), A = { id: Ue(u.id), label: Ke(u.label) };
    if (u.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (u.capacity !== void 0) {
      const S = n ? 576 : 24;
      if (typeof u.capacity != "number" || !Number.isInteger(u.capacity) || u.capacity < 1 || u.capacity > S)
        throw new Error(`Lane capacity must be a whole number from 1 to ${S}.`);
      A.capacity = u.capacity;
    }
    if (o?.readLane?.(u, A, i), u.station !== void 0) {
      const S = Pe(u.station), C = h ? so.columns : po, R = (q, E = po) => {
        if (typeof q != "number" || !Number.isInteger(q) || q < 0 || q >= E)
          throw new Error("Use map coordinates from 0 to " + (E - 1) + ".");
        return q;
      };
      if (!Array.isArray(S.next) || S.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const B = S.next.map(Ue);
      xt(B, "onward stop"), A.station = { column: R(S.column, C), row: R(S.row), next: B, outcome: Ke(S.outcome, 160) }, S.image !== void 0 && (A.station.image = Ns(S.image));
    }
    return A;
  }), y = g.map((L) => L.id);
  xt(y, "lane ID");
  const M = t.weigh === void 0 ? void 0 : qc(t.weigh, y, !!(n || r || t.experience !== void 0 || g.some((L) => L.station)));
  if (r && g.some((L) => L.station)) throw new Error("A business board has no map stations.");
  if ((n || g.some((L) => L.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (g.some((L) => L.station) && t.cards.every((L) => L?.free === !0))
    throw new Error("A map needs at least one token.");
  if (g.some((L) => L.station)) {
    if (!g.every((L) => L.station)) throw new Error("Give every station on the map a position.");
    xt(g.map((L) => L.station.column + "," + L.station.row), "map position");
    for (const L of g)
      if (L.station.next.some((u) => u === L.id || !y.includes(u))) throw new Error("Connect each stop to another station on this map.");
  }
  const x = t.cards.map((L) => {
    const u = Pe(L), A = { id: Ue(u.id), label: r ? Ke(u.label) : Tc(u.label), laneId: Ue(u.laneId) };
    if (!y.includes(A.laneId)) throw new Error("Card refers to an unknown lane.");
    if (u.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      A.override = _c(u.override, y, A.laneId);
    }
    if (u.allowedLaneIds !== void 0) {
      if (!Array.isArray(u.allowedLaneIds) || u.allowedLaneIds.length > g.length) throw new Error("Invalid allowed lanes.");
      if (A.allowedLaneIds = u.allowedLaneIds.map(Ue), xt(A.allowedLaneIds, "allowed lane"), !A.allowedLaneIds.includes(A.laneId) && !A.override || !A.allowedLaneIds.every((S) => y.includes(S)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (u.look !== void 0) {
      const S = wr(u.look);
      S && (A.look = S);
    }
    if (u.asNote !== void 0) {
      const S = fo(u.asNote);
      S && (A.asNote = S);
    }
    if (u.noteId !== void 0 && u.noteId !== A.id && (A.noteId = mr(u.noteId)), u.free !== void 0) {
      if (u.free !== !0 || !g.some((S) => S.station)) throw new Error("Only a map’s cards can be free of its paths.");
      A.free = !0;
    }
    if (o?.readCard(u, A, i), !r && t.rank !== void 0 && t.rank !== null && u.order !== void 0 && (A.order = Ua(u.order)), M && u.points !== void 0 && (A.points = zc(u.points)), n) {
      if (typeof u.points != "number" || !Number.isInteger(u.points) || u.points < 1 || u.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (A.points = u.points, u.dependsOn !== void 0) {
        if (!Array.isArray(u.dependsOn) || u.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        A.dependsOn = u.dependsOn.map(Ue), xt(A.dependsOn, "dependency");
      }
    }
    return A;
  });
  xt(x.map((L) => L.id), "card ID");
  const O = { version: 1, title: s, lanes: g, cards: x };
  if (M && (O.weigh = M), t.experience !== void 0) {
    const L = Pe(t.experience);
    if (L.version !== 1 || L.kind !== "customer-interviews" && L.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    O.experience = { version: 1, kind: L.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    O.signals = t.signals.map((L) => {
      const u = Pe(L), A = Ue(u.cardId), S = Ue(u.laneId);
      if (!x.some((C) => C.id === A) || !y.includes(S))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Ue(u.id),
        label: Ke(u.label),
        cardId: A,
        laneId: S,
        whenPresent: Ke(u.whenPresent, 160),
        whenAbsent: Ke(u.whenAbsent, 160)
      };
    }), xt(O.signals.map((L) => L.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const L = Pc(t.lines, new Set(x.map((u) => u.id)));
    L.length && (O.lines = L);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    O.presentationOrder = Nr({ lanes: g, presentationOrder: t.presentationOrder }).map((L) => L.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    const L = r === "nest" && t.nest?.layout === "tree";
    if (n || r && !L || t.experience !== void 0) throw new Error("Only a board of plain columns can be a knowledge check.");
    O.quiz = bl(t.quiz, y, x.map((u) => u.id));
  }
  if (t.rank !== void 0 && t.rank !== null) {
    if (n || r || t.experience !== void 0 || g.some((L) => L.station)) throw new Error("Only a board of plain columns can be a ranking.");
    O.rank = Ga(t.rank, y, O.quiz?.tray);
  }
  if (O.quiz?.questions.some((L) => L.lanes.length < 2) && !O.rank && r !== "nest")
    throw new Error("Question " + (O.quiz.questions.findIndex((L) => L.lanes.length < 2) + 1) + " has 2 to 5 columns to answer in.");
  if (t.truth !== void 0 && t.truth !== null && (O.truth = ol(t.truth, O)), t.tally !== void 0 && t.tally !== null) {
    const L = O.rank && t.tally.as === "rank";
    O.tally = L ? rl(t.tally, x.map((u) => u.id)) : _l(t.tally, y);
  }
  const P = Cc(t.callout);
  if (P && (O.callout = P), t.behaviour !== void 0) {
    const L = r === "nest" && t.nest && typeof t.nest == "object" ? { nest: { layout: t.nest.layout } } : {};
    O.behaviour = _e().validate(t.behaviour, { ...O, ...L, kind: t.kind });
  }
  if (t.appearance !== void 0) {
    const L = $a(t.appearance, Na({ lanes: g, kind: t.kind, nest: t.nest }));
    L && (O.appearance = L);
  }
  if (O.rank?.top !== void 0) {
    const L = O.rank.lane;
    if ((O.behaviour?.rules.find((S) => S.on && S.kind === "capacity" && S.where === L)?.max ?? g.find((S) => S.id === L).capacity) !== O.rank.top) throw new Error("A top " + O.rank.top + " ranking holds " + O.rank.top + ": give its column that limit.");
  }
  if (n)
    return O.kind = "release-plan", _a(O), O;
  if (r && o) {
    O.kind = r, o.readBoard(t, O, i);
    const L = o.validate(O);
    if (L) throw new Error(L);
    return O;
  }
  for (const L of g)
    if (pt({ cards: x.filter((u) => !u.override) }, L.id) > (L.capacity ?? 1 / 0))
      throw new Error(`Lane "${L.label}" exceeds its capacity.`);
  return O;
}
function pt(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function qc(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = Pe(e), o = (s) => {
    const c = Ue(s);
    if (!t.includes(c)) throw new Error("A board weighs two of its own columns.");
    return c;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function zc(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > Tn) throw new Error("A card weighs from 1 to " + Tn + ".");
  return e;
}
const qs = 65536;
function au(e) {
  const t = JSON.stringify(ie(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > qs) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function lu(e) {
  if (e.length > qs) throw new Error("This workshop is too large to open from a link.");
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
function Rr(e, t, n) {
  const r = ue(e);
  return r ? ze(r).planMove(e, t, n) : void 0;
}
function mo(e, t) {
  if (ue(e)) return e.lanes.filter((r) => Rr(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => Nn(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : n && rs(e, t) ? e.lanes.filter((r) => r.id === t.laneId || pt(e, r.id) < (r.capacity ?? 1 / 0)) : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && pt(e, r.id) < (r.capacity ?? 1 / 0));
}
function yr(e, t, n) {
  const r = e.cards.find((s) => s.id === t), o = Rr(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const s = Nn(e, r, n);
    if (!s) throw new Error("Move is unavailable.");
    return s;
  }
  if (!r || !mo(e, r).some((s) => s.id === n)) throw new Error("Move is unavailable.");
  if (r.laneId === n) return e;
  const i = { ...e, cards: e.cards.map((s) => s === r ? bo({ ...r, laneId: n }) : s) };
  return e.rank?.lane === n ? ao(i, t, 1 / 0) : e.rank?.lane === r.laneId ? Qa(i, t, n) : i;
}
function Wc(e, t, n) {
  if (!t.cards.find((c) => c.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((c) => c.id === n ? bo(c) : c) };
  let i = !1;
  try {
    ie(o);
  } catch {
    i = !0;
  }
  const s = ue(e);
  return !i && s && (i = ze(s).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in _e().check(e, o)), i ? t : o;
}
function bo(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function Ot(e, t, n) {
  const r = _r(e, t, n);
  if (!r || r === e) return r;
  const o = Wc(e, r, t);
  return e.behaviour && "refused" in _e().check(e, o) ? null : o;
}
function Dc(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function cu(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Fc(e, t) {
  if (!t.override) return !1;
  const n = e.cards.find((r) => r.id === t.id)?.override;
  return !n || JSON.stringify(n) !== JSON.stringify(t.override);
}
function du(e, t) {
  const n = e.cards.find((o) => o.id === t.id)?.override;
  if (!n || t.override) return !1;
  const r = n.was ?? {};
  return t.laneId === n.from && (r.lag === void 0 || (t.lag ?? 0) === r.lag) && (r.duration === void 0 || t.duration === r.duration) && (r.parentId === void 0 || (t.parentId ?? null) === r.parentId);
}
function uu(e, t) {
  return e.cards.some((n) => n.laneId === t && n.override !== void 0);
}
function fu(e, t, n) {
  const r = e.cards.find((o) => o.id === t);
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || Ot(e, t, n) || $n(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : dt(e, t, n) ?? "That move is not available.";
}
function zs(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Bc(e, t, n, r) {
  return { ...zs(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function $n(e, t, n, r) {
  const o = e.cards.find((h) => h.id === t);
  if (!o || o.laneId === n || !e.lanes.some((h) => h.id === n) || !Dc(e) || Ot(e, t, n)) return null;
  const i = dt(e, t, n) ?? "That move is not available.", s = _r(e, t, n), c = s && s !== e ? s : ue(e) ? { ...e, cards: [...e.cards.filter((h) => h.id !== t), o] } : e, l = Bc(o, i, r);
  try {
    return ie({ ...c, cards: c.cards.map((h) => h.id === t ? { ...bo(h), laneId: n, override: l } : h) });
  } catch {
    return null;
  }
}
function hu(e, t, n) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
  const o = t.cards.map((i) => {
    const s = r.get(i.id), c = bo(i);
    if (!s) return c;
    const l = s.laneId !== i.laneId, h = (s.lag ?? 0) !== (i.lag ?? 0) || s.duration !== i.duration || (s.parentId ?? null) !== (i.parentId ?? null);
    if (!l && !h) return s.override ? { ...c, override: s.override } : c;
    if (!i.override) return c;
    if (l && !h) {
      const x = $n(e, i.id, i.laneId, n)?.cards.find((O) => O.id === i.id)?.override;
      return x ? { ...c, override: x } : c;
    }
    const w = e.kind === "launch-plan" || e.kind === "hiring-plan", g = ue(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : w ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...l ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!g.length) return c;
    const y = Qe(e, g, { actor: { by: zs(n).by, via: "chat" }, now: n.at }), M = "refused" in y ? void 0 : y.workshop.cards.find((x) => x.id === i.id);
    return M?.override && M.laneId === i.laneId && (M.lag ?? 0) === (i.lag ?? 0) && M.duration === i.duration && (M.parentId ?? null) === (i.parentId ?? null) ? { ...c, override: M.override } : c;
  });
  return { ...t, cards: o };
}
const Hc = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function kr(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + Hc[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function _r(e, t, n) {
  const r = e.cards.find((s) => s.id === t);
  if (!r || !e.lanes.some((s) => s.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return Nn(e, r, n);
  const o = Rr(e, t, n);
  if (o !== void 0) return o;
  const i = ud(e, t, n);
  return i || (n === "prototype" && zt(e) === "customer-interviews" ? null : mo(e, r).some((s) => s.id === n) ? yr(e, t, n) : null);
}
function Fi(e, t) {
  return e.lanes.filter((n) => Ot(e, t, n.id) !== null);
}
function dt(e, t, n) {
  const r = _r(e, t, n);
  if (r !== null) {
    const g = r === e || !e.behaviour ? null : _e().check(e, r);
    return g && "refused" in g ? g.refused.sentence : null;
  }
  const o = e.cards.find((g) => g.id === t), i = e.lanes.find((g) => g.id === n);
  if (!o || !i) return "That move is not available.";
  const s = ue(e), c = s && ze(s).refusal;
  if (c) return c(e, t, n);
  const l = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return l;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return l;
    const g = jt(e, n), y = { ...e, lanes: e.lanes.map((x) => x === i ? { id: i.id, label: i.label } : x) }, M = Nn(y, o, n);
    return M ? `Needs ${jt(M, n) - g} points. It already holds ${g} of ${i.capacity} points.` : l;
  }
  const h = e.lanes.find((g) => g.id === o.laneId);
  if (h?.station && !rs(e, o) && !h.station.next.includes(n)) return `${i.label} can't be reached from ${h.label}.`;
  const w = pt(e, n);
  if (i.capacity !== void 0 && w >= i.capacity && !(h?.station && o.free)) {
    const g = h?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${w} of ${i.capacity} ${g}.`;
  }
  return l;
}
function Jo(e) {
  return !0;
}
function Gc(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !zt(e);
}
function Uc(e) {
  const t = zt(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Qc(e) {
  const t = go(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const Kc = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function nn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && Kc.test(t) && !n.has(t) ? t : Rn(e, "card");
}
function $t(e, t, n) {
  const r = e.lanes.find((c) => c.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = Uc(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= Xn(e) ? `This board is at its size limit of ${Xn(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Hs(e, t, n) ? null : dt(Bs(e, t, n), nn(e, n.id), t);
  if (ue(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const c = Gs(e, t, n);
    return typeof c == "string" ? c : Bi(e, c);
  }
  if (e.cards.length >= Xn(e)) return `This board is at its size limit of ${Xn(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((c) => c.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const s = pt(e, t);
  if (r.capacity !== void 0 && !i && s >= r.capacity) return `It already holds ${s} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const c = Ds(n.lines);
    if (!c) return "A line of this note can't be joined to a card.";
    const l = new Set((e.lines ?? []).map((h) => h.id));
    if ((e.lines?.length ?? 0) + c.filter((h) => !l.has(h.id)).length > en)
      return `A workshop holds up to ${en} lines.`;
  }
  return Bi(e, { ...e, cards: [...e.cards, { id: nn(e, n.id), label: ko(jr(n) || qt(e)), laneId: t }] });
}
function Bi(e, t) {
  if (!e.behaviour) return null;
  const n = _e().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function Ws(e) {
  try {
    return e && typeof e == "object" ? Rs(e) : void 0;
  } catch {
    return;
  }
}
function br(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      fo({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? fo(t) : void 0;
}
function Ds(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = tn(r);
    } catch {
      const i = (c) => {
        const { id: l, parentId: h, childId: w, targetPoint: g } = Pe(r);
        return tn({ id: l, parentId: h, childId: w, ...c ? { targetPoint: g } : {} });
      }, s = r?.targetPoint !== void 0 && r?.targetPoint !== null;
      try {
        o = i(!0);
      } catch {
        try {
          o = s ? null : i(!1);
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
function vo(e, t, n) {
  return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function Kt(e, t, n) {
  return e && e.map((r) => vo(r, t, n));
}
function Fs(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function An(e, t, n, r) {
  if ($t(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return Hs(e, t, n, r);
  if (ue(e)) {
    const P = Gs(e, t, n), L = P.cards[P.cards.length - 1], u = r === void 0 ? -1 : e.cards.findIndex((A) => A.id === r && A.laneId === t);
    return u < 0 ? P : { ...P, cards: [...e.cards.slice(0, u), L, ...e.cards.slice(u)] };
  }
  const o = Ws(n.look), i = jr(n), s = i || qt(e);
  let c = br(n.asNote);
  i || (c = { ...c, text: "" }), s.length > 80 && c?.text === void 0 && s.length <= 4e3 && (c = { ...c, text: s });
  const l = nn(e, n.id), h = l !== n.id && typeof n.id == "string" && yo.test(n.id) ? n.id : void 0, w = e.lanes.some((P) => P.station), g = e.weigh && !c?.text ? Yl(s) : void 0, y = {
    id: l,
    label: ko(g?.weight ? g.label : s),
    laneId: t,
    ...g?.weight ? { points: g.weight } : {},
    ...o ? { look: o } : {},
    ...c ? { asNote: c } : {},
    ...h ? { noteId: h } : {},
    ...w ? { free: !0 } : {}
  }, M = r === void 0 ? -1 : e.cards.findIndex((P) => P.id === r && P.laneId === t), x = M < 0 ? [...e.cards, y] : [...e.cards.slice(0, M), y, ...e.cards.slice(M)], O = n.lines === void 0 ? void 0 : Fs(e, Ds(n.lines).map((P) => vo(P, n.id, y.id)));
  return ie({ ...e, cards: x, ...O ? { lines: O } : {} });
}
function Bs(e, t, n, r) {
  const { label: o, points: i } = Qc(typeof n.label == "string" ? n.label : ""), s = nn(e, n.id), c = s !== n.id && typeof n.id == "string" && yo.test(n.id) ? n.id : void 0, l = { id: s, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...c ? { noteId: c } : {} }, h = r === void 0 ? -1 : e.cards.findIndex((w) => w.id === r && w.laneId === t);
  return { ...e, cards: h < 0 ? [...e.cards, l] : [...e.cards.slice(0, h), l, ...e.cards.slice(h)] };
}
function Hs(e, t, n, r) {
  const o = Bs(e, t, n, r), i = nn(e, n.id), s = o.cards.find((l) => l.id === i);
  if (s.laneId === t) return ie(o);
  const c = Nn(o, s, t);
  return c ? ie(c) : null;
}
function Gs(e, t, n) {
  const r = jr(n), o = ze(ue(e)).fromNote(e, r, qt(e, n.under), n);
  if (typeof o == "string") return o;
  const i = Qe(e, [{
    kind: "add_card",
    lane: { id: t },
    ...o,
    ...n.under && { under: { id: n.under } },
    ...n.cell && { row: n.cell.row, col: n.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const s = i.workshop.cards, c = nn(e, n.id), l = c !== n.id && typeof n.id == "string" && yo.test(n.id) ? n.id : void 0, h = Ws(n.look), w = r ? br(n.asNote) : { ...br(n.asNote), text: "" };
  s[s.length - 1] = {
    ...s[s.length - 1],
    id: c,
    ...l ? { noteId: l } : {},
    ...h ? { look: h } : {},
    ...w ? { asNote: w } : {}
  };
  const g = ze(ue(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && g.landNote ? g.landNote(i.workshop, c, n.day) : i.workshop;
}
function jr(e) {
  return typeof e?.label == "string" ? go(e.label) : "";
}
function Hi(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === qt(e, t.parentId) || t.label === qt(e)) ? "" : n !== void 0 && n !== "" && ko(n) === t.label ? n : vr(e, t);
}
function Us(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = kr(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = ue(e), r = kr(t), o = n ? ze(n).cardText(e, t) : Ja(e, t, t.label);
  return r ? o + `
` + r : o;
}
function vr(e, t) {
  if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
  if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
  const n = ue(e);
  return n ? ze(n).noteText(e, t) : t.label;
}
function no(e, t) {
  const n = e.cards.find((r) => r.id === t);
  if (!n) return "That card is no longer on the board.";
  if (zt(e)) return "This card stays on the board.";
  if (e.lanes.some((r) => r.station) && !n.free) return "The token stays on the map.";
  if (e.kind === "release-plan") {
    const r = e.cards.find((o) => o.dependsOn?.includes(t));
    if (r) return `${r.label} depends on ${n.label}, so it stays a card.`;
  }
  if (e.kind === "launch-plan" && e.cards.length === 1) return "A launch plan needs at least one task.";
  if ((e.signals ?? []).some((r) => r.cardId === t)) return `An outcome on this board depends on ${n.label}, so it stays a card.`;
  if (e.cards.some((r) => r.parentId === t)) return `${n.label} has cards under it, so it stays a card. Move them first.`;
  if (n.allowedLaneIds && n.allowedLaneIds.length < e.lanes.length) {
    const r = n.allowedLaneIds.map((i) => e.lanes.find((s) => s.id === i).label), o = r.length > 1 ? r.slice(0, -1).join(", ") + " or " + r.at(-1) : r[0];
    return `${n.label} may only be in ${o}, so it stays a card.`;
  }
  return null;
}
function Gi(e, t, n = Qs(e, t)) {
  if (no(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const s = { ...i, dependsOn: i.dependsOn.filter((c) => c !== t) };
    return s.dependsOn.length || delete s.dependsOn, s;
  }), o = e.lines?.map((i) => vo(i, t, n));
  return ie({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function Yc(e, t, n = Qs(e, t)) {
  const r = new Set(e.cards.filter((s) => s.id !== t).map((s) => s.id)), o = (e.lines ?? []).filter((s) => s.parentId === t || s.childId === t).map((s) => vo(s, t, n)), i = (s) => r.has(s.parentId) || r.has(s.childId);
  return { stay: o.filter(i), leave: o.filter((s) => !i(s)) };
}
function Qs(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? $s(n) : t;
}
function Zo(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function Sn(e, t) {
  if (e.kind) return Jc;
  let n;
  try {
    n = tn(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = _s(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= en ? `A workshop holds up to ${en} lines.` : null;
}
const Jc = "Lines join the cards of a lane workshop to notes and to each other.";
function oo(e, t) {
  return Sn(e, t) !== null ? null : ie({ ...e, lines: Fs(e, [tn(t)]) });
}
function Ui(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? ie({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function Ks(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((s) => s.id));
  let i = `${t}->${n}`;
  for (let s = 2; o.has(i); s++) i = `${t}->${n}~${s}`;
  return tn({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function Zc(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function Ys(e, t) {
  return Js(e, t, !1);
}
function vt(e, t) {
  return Js(e, t, !0);
}
function Js(e, t, n) {
  const r = e.lanes.find((x) => x.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const x = jt(e, t);
    return r.capacity ? x + (n ? " of " : " / ") + r.capacity + " points" : x + " points";
  }
  const o = ue(e);
  if (o) return ze(o).caption(e, t);
  const i = fd(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const s = Za(e, t, e.behaviour ? _e().laneLimit(e, t) : r.capacity, n);
  if (s !== null) return s;
  const c = zl(e, t, n);
  if (c !== null) return c;
  const l = e.cards.filter((x) => x.laneId === t).length, h = e.behaviour ? _e().laneLimit(e, t) : r.capacity, w = pt(e, t), g = (x) => x + (x === 1 ? " card" : " cards");
  if (n) {
    const x = Qi(e, t) ? ", weighing " + ar(e, t) : "";
    return h !== void 0 && w !== l ? w + " of " + h + " · " + g(l - w) + x : (h !== void 0 ? l + " of " + h : g(l)) + x;
  }
  const y = h !== void 0 && w !== l ? w + " / " + h + " · +" + (l - w) : h !== void 0 ? l + " / " + h : String(l);
  if (!Qi(e, t)) return y;
  const M = (e.weigh.for === t ? "+" : "−") + ar(e, t);
  return h !== void 0 ? y + " · " + M : M;
}
const Qi = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function Vc(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || ue(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? _e().laneLimit(e, t) : n.capacity;
  return r !== void 0 && pt(e, t) >= r;
}
const je = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, et = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function Zs(e, t = je, n = 28, r) {
  const { pitch: o, row: i, top: s } = t, c = !!e.lanes[0].station, l = e.lanes.map((g) => e.cards.filter((y) => y.laneId === g.id).length), h = s + Math.max(1, ...r ?? l) * i + 36, w = e.lanes.map((g, y) => ({
    x: c ? g.station.column * (o + n) : y * o,
    y: c ? g.station.row * h : 0
  }));
  return {
    points: w,
    width: Math.max(...w.map((g) => g.x)) + o,
    height: Math.max(...w.map((g, y) => g.y + s + (c ? Math.max(1, l[y]) : l[y] + 1) * i))
  };
}
function pu() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function Rn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; n.has(t + "-" + r); ) r++;
  return t + "-" + r;
}
function Vs(e) {
  const t = ie(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function Xc(e, t) {
  const n = Vs(e), r = Rn(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), ie(n);
}
function ed(e, t, n) {
  const r = Vs(e);
  return r.cards.push({
    id: Rn(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), ie(r);
}
function mu() {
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
function Ki(e, t, n) {
  const r = ie(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((w) => w.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= Pr) throw new Error("A map can have up to five stations.");
  const i = Ke(n?.label), s = Ke(n?.outcome, 160), c = Rn(r, "station");
  let l, h = 1 / 0;
  for (let w = 0; w < po; w++)
    for (let g = 0; g < po; g++) {
      if (r.lanes.some((M) => M.station.column === g && M.station.row === w)) continue;
      const y = Math.abs(o.station.column - g) + Math.abs(o.station.row - w);
      y < h && (h = y, l = { column: g, row: w });
    }
  if (!l) throw new Error("There is no free station position.");
  return o.station.next.push(c), r.lanes.push({ id: c, label: i, station: { ...l, next: [], outcome: s, ...n.image === void 0 ? {} : { image: Ns(n.image) } } }), r.presentationOrder?.push(c), r;
}
const wu = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, xr = (e) => "caption-" + e, Zt = (e) => "column-" + e, Yi = "rules-board";
function _n(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function gu(e, t) {
  const n = _n(t);
  return n ? n + ":" + e : e;
}
const se = {
  lane: Vt,
  card: ft,
  image: ho,
  caption: xr,
  column: Zt,
  rules: Yi,
  of(e) {
    const t = _n(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(Vt(r)),
      card: (r) => n(ft(r)),
      image: (r) => n(ho(r)),
      caption: (r) => n(xr(r)),
      column: (r) => n(Zt(r)),
      rules: n(Yi)
    };
  }
};
function Xs(e, t) {
  if (!t) return;
  const n = (r) => t + ":" + r;
  for (const r of e) {
    r.options.id = n(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
  }
}
function ea(e, t) {
  let n = 2;
  for (; t(`${e}--${n}`); ) n++;
  return `${e}--${n}`;
}
function ut(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function Ji(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function Zi(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((c, l) => c + Math.max(1, Math.ceil(l.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const ta = 152, Ar = ta + 12, td = 12;
function nd(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function od(e) {
  const t = e?.laneWidth;
  if (t === void 0) return je.pitch;
  if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
  return Math.round(t);
}
function na(e) {
  const t = e?.writeCardHeight;
  if (t === void 0) return 0;
  if (typeof t != "number" || !Number.isFinite(t) || t < 76 || t > 600) throw new Error("writeCardHeight must be a number from 76 to 600.");
  return Math.round(t);
}
function qr(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.behaviour?.rules ?? []) {
    const r = n;
    r.kind === "write" && r.on && typeof r.card == "string" && t.add(r.card);
  }
  return t;
}
function rd(e, t, n, r = qr(e)) {
  return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - je.height) : 0;
}
function tt(e, t = {}) {
  const n = ie(e), { row: r, top: o } = je, i = !!n.lanes[0].station, s = i ? je.pitch : od(t.layout), c = i ? 0 : na(t.layout), l = qr(n), h = n.lanes.map((O) => n.cards.filter((P) => P.laneId === O.id).length), w = (O) => Math.max(h[O], (Array.isArray(t.rows) ? t.rows[O] : t.rows) ?? 0), g = !!n.lanes[0].station, y = n.lanes.some((O) => O.station?.image), M = nd(t.layout, n.lanes.length), x = [];
  if (g) {
    const { points: O } = Zs(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach((P, L) => x.push({
      laneId: P.id,
      x: O[L].x,
      y: O[L].y + (y ? P.station.row * Ar : 0),
      width: s,
      height: o + (P.station.image ? Ar : 0) + Math.max(1, w(L)) * r,
      column: P.station.column,
      row: P.station.row
    }));
  } else {
    let O = 0;
    for (let P = 0; P < n.lanes.length; P += M) {
      const L = n.lanes.slice(P, P + M), u = o + (Math.max(...L.map((A, S) => w(P + S))) + 1) * r + Math.max(0, ...L.map((A) => rd(n, A.id, c, l)));
      L.forEach((A, S) => x.push({ laneId: A.id, x: S * s, y: O, width: s, height: u, column: S, row: P / M })), O += u + td;
    }
  }
  return { places: x, width: Math.max(...x.map((O) => O.x + O.width)), height: Math.max(...x.map((O) => O.y + O.height)) };
}
function oa(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? Nt.fontSize) - 1), o = Ys(e, t.laneId), i = (t.width ?? je.pitch) - (je.pitch - je.width), s = Math.max(40, Math.ceil(o.length * r * 0.6) + 24);
  if (n.laneNames === "wrap") {
    const { label: h, counter: w } = Gl(t.x, t.y, s, i, Si(r), sd(e, n, i));
    return { label: h, value: w };
  }
  const { label: c, counter: l } = ks(t.x, t.y, s, i, Si(r), Hl(e));
  return { label: c, value: l };
}
const id = je.top - 6 - 4;
function sd(e, t, n) {
  const r = t.laneFontSize ?? (t.fontSize ?? Nt.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((s) => Ul(s.label, r, o))));
  return i > 1 ? Math.min(id, Math.ceil(i * r * 1.3 + 10)) : It;
}
function ad(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: s } = je, c = t.origin ?? { x: 0, y: 0 }, l = !!e.lanes[0].station, { places: h } = tt(e, t), w = t.style ?? {}, g = w.textColor ?? Nt.fontColor, y = w.borderColor ?? Nt.borderColor, M = w.borderWidth ?? Nt.borderWidth, x = w.cornerRadius ?? 0, O = w.fontSize ?? Nt.fontSize, P = w.laneFontSize ?? O + 2, L = w.captionFontSize ?? Math.max(11, O - 1), u = l ? 0 : na(t.layout), A = qr(e), S = [], C = /* @__PURE__ */ new Map(), R = Object.fromEntries(Object.entries({
    backgroundColor: w.backgroundColor,
    textColor: w.textColor,
    fontFamily: w.fontFamily,
    borderColor: w.borderColor,
    borderWidth: w.borderWidth,
    cornerRadius: w.cornerRadius
  }).filter(([, E]) => E !== void 0));
  R.backgroundColor && !R.borderColor && (R.borderColor = gs(R.backgroundColor) ?? Ii.borderColor);
  const B = (E) => {
    const T = { options: {
      shapeHint: "rectangle",
      vectorPath: ut(E.width, E.height, x),
      foregroundColor: g,
      borderColor: y,
      borderWidth: M,
      ...w.fontFamily ? { fontFamily: w.fontFamily } : {},
      ...E
    }, relationships: { associations: [] } };
    return S.push(T), T;
  };
  if (e.lanes.forEach((E, T) => {
    const F = h[T], fe = c.x + F.x, ne = c.y + F.y, pe = E.station?.image, Ie = l ? n : F.width, J = l ? r : Ie - (n - r);
    B({
      id: Zt(E.id),
      text: "",
      name: E.label,
      xPos: fe + 2,
      yPos: ne,
      width: Ie - 4,
      height: F.height,
      vectorPath: ut(Ie - 4, F.height, x ? x + 2 : 0),
      backgroundColor: l ? "#fcf9ed" : Ji(et[T % et.length], 0.6),
      borderColor: l ? "#a8b5aa" : Ji(et[T % et.length], 0.1),
      borderWidth: 1,
      ...l ? { borderStyle: "dashed" } : {}
    });
    const V = l ? null : oa(e, F, w), We = V?.label ?? { x: fe + 8 - c.x, y: ne + 6 - c.y, width: J, height: 58 }, ee = l ? nl(e, E.id) : "", oe = Oi(ee ? E.label + `
` + ee : E.label, P, We.width - 16, We.height - 8);
    B({
      id: Vt(E.id),
      text: oe.text,
      name: E.label,
      xPos: c.x + We.x,
      yPos: c.y + We.y,
      width: We.width,
      height: We.height,
      backgroundColor: et[T % et.length],
      fontSize: oe.fontSize
    });
    const Le = l ? "" : Ys(e, E.id), nt = L, He = V?.value ?? { x: fe + 8 - c.x, y: ne + 68 - c.y, width: J, height: 22 };
    B({
      id: xr(E.id),
      text: Le,
      name: E.label,
      xPos: c.x + He.x,
      yPos: c.y + He.y,
      width: He.width,
      height: He.height,
      vectorPath: ut(He.width, He.height, l ? 0 : Math.round(He.height / 2)),
      backgroundColor: l ? "transparent" : Vc(e, E.id) ? et[T % et.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: nt
    }), pe && S.push({ options: {
      id: ho(E.id),
      name: pe.alt,
      text: "",
      xPos: fe + 8,
      yPos: ne + s,
      width: r,
      height: ta,
      shapeHint: "rectangle",
      image: pe.src,
      borderWidth: 0
    }, relationships: { associations: [] } });
    let ye = 0;
    e.cards.filter((le) => le.laneId === E.id).forEach((le, on) => {
      const Fe = Us(e, le), mt = u > i && A.has(le.id), ce = l ? r - 20 : J, Se = l ? i - 6 : mt ? u : i, Wt = ye;
      mt && (ye += u - i);
      const $e = l && !le.free, Dt = !$e && !le.look && !w.card && !w.plainCards ? { ...Ii, ...R } : w.card, me = $e ? {} : { ...Dt, ...le.look }, wt = $e ? x : Dt?.cornerRadius ?? x, Je = $e || le.look ? void 0 : Dt?.effect;
      C.set(ft(le.id), wt), B({
        id: ft(le.id),
        text: Fe,
        name: le.label,
        xPos: fe + (l ? 18 : 8),
        yPos: ne + s + (pe ? Ar : 0) + on * o + Wt,
        width: ce,
        height: Se,
        ...wt !== x ? { vectorPath: ut(ce, Se, wt) } : {},
        backgroundColor: $e ? "#ffda75" : me.backgroundColor ?? w.backgroundColor ?? Nt.backgroundColor,
        ...me.textColor ? { foregroundColor: me.textColor } : {},
        ...me.fontFamily ? { fontFamily: me.fontFamily } : {},
        ...me.borderColor ? { borderColor: me.borderColor } : {},
        ...me.borderWidth !== void 0 ? { borderWidth: me.borderWidth } : {},
        ...Je ? { filters: { vect: Je } } : {},
        // a roomy write card keeps its words off its edges, as a page has margins
        ...mt ? { textInset: { left: 0.025, right: 0.025, top: 18 / Se, bottom: 12 / Se } } : {},
        fontSize: Zi(Fe, me.fontSize ?? O, ce - 16, Se - 8)
      });
    });
  }), e.appearance) for (const { options: E } of S) {
    const T = Pa(e.appearance, E.id, {
      fill: E.backgroundColor,
      line: E.borderColor,
      lineWidth: E.borderWidth,
      fontSize: E.fontSize,
      height: E.height
    });
    if (T.height !== E.height && (E.vectorPath = ut(E.width, T.height, C.get(E.id) ?? w.card?.cornerRadius ?? x), T.fontSize = Zi(String(E.text ?? ""), T.fontSize ?? O, E.width - 16, T.height - 8)), /^lane-/.test(E.id) && T.fontSize !== E.fontSize && T.fontSize) {
      const F = Oi(String(E.name ?? E.text ?? ""), T.fontSize, E.width - 16, E.height - 8);
      T.fontSize = F.fontSize, E.text = F.text;
    }
    Object.assign(
      E,
      { backgroundColor: T.fill, borderColor: T.line, borderWidth: T.lineWidth, fontSize: T.fontSize, height: T.height },
      T.weight && { fontWeight: T.weight },
      T.ink && { foregroundColor: T.ink }
    );
  }
  for (const { options: E } of S) /^caption-/.test(E.id) && !String(E.text ?? "").trim() && (E.backgroundColor = "transparent");
  const q = new Map(S.map((E) => [E.options.id, E]));
  for (const E of e.lanes)
    E.station && (q.get(Zt(E.id)).relationships.associations = E.station.next.map((T) => ({
      id: E.id + "-to-" + T,
      parentId: Zt(E.id),
      childId: Zt(T),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const E of e.cards)
      for (const T of E.dependsOn ?? []) {
        const F = ft(T), fe = ft(E.id);
        q.get(F).relationships.associations.push({
          id: `dependency-${T.length}-${T}-${E.id}`,
          parentId: F,
          childId: fe,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (Xs(S, _n(t.scope)), t.beside) {
    const E = new Set(t.beside), T = new Set(S.map((ne) => ne.options.id)), F = /* @__PURE__ */ new Map();
    for (const ne of [...T]) {
      if (!E.has(ne)) continue;
      const pe = ea(ne, (Ie) => E.has(Ie) || T.has(Ie));
      T.add(pe), F.set(ne, pe);
    }
    const fe = (ne) => F.get(ne) ?? ne;
    for (const ne of S) {
      ne.options.id = fe(ne.options.id);
      for (const pe of ne.relationships.associations)
        pe.parentId = fe(pe.parentId), pe.childId = fe(pe.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: S };
}
function yu(e, t, n = {}) {
  return e.behaviour ? _e().note(e, t, n) : null;
}
function ld(e, t) {
  const n = ie(e), r = _n(t?.scope);
  if (t?.native) return ad(n, t);
  const { width: o, row: i, height: s, top: c } = je, l = [];
  function h(x, O, P, L, u, A) {
    l.push({ options: {
      id: x,
      text: O,
      name: O,
      xPos: P,
      yPos: L,
      width: o,
      height: u,
      shapeHint: "rectangle",
      backgroundColor: A,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: w } = Zs(n), g = 152, y = g + 12, M = n.lanes.some((x) => x.station?.image);
  n.lanes.forEach((x, O) => {
    const P = w[O].x, L = w[O].y + (M ? (x.station?.row ?? 0) * y : 0), u = x.station?.image, A = n.kind === "release-plan" ? x.label + `
` + (x.capacity ? jt(n, x.id) + " / " + x.capacity + " points" : jt(n, x.id) + " points") : x.label;
    h(Vt(x.id), A, P, L, c - 12, et[O % et.length]), u && l.push({ options: {
      id: ho(x.id),
      name: u.alt,
      text: "",
      xPos: P,
      yPos: L + c,
      width: o,
      height: g,
      shapeHint: "rectangle",
      image: u.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((S) => S.laneId === x.id).forEach((S, C) => h(ft(S.id), Us(n, S), P, L + c + (u ? y : 0) + C * i, s, "#fffdf6"));
  });
  for (const x of n.lanes) {
    if (!x.station) continue;
    const O = l.find((P) => P.options.id === Vt(x.id));
    O.relationships.associations = x.station.next.map((P) => ({ id: x.id + "-to-" + P, parentId: O.options.id, childId: Vt(P), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), O.options.text = x.label + `
` + x.station.outcome, O.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const x = new Map(l.map((O) => [O.options.id, O]));
    for (const O of n.cards)
      for (const P of O.dependsOn ?? []) {
        const L = ft(P), u = ft(O.id);
        x.get(L).relationships.associations.push({
          id: `dependency-${P.length}-${P}-${O.id}`,
          parentId: L,
          childId: u,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return Xs(l, r), { options: { name: n.title }, shareId: "", nodes: l };
}
function cd(e, t = {}, n) {
  const r = ie(e), o = t.narrow ? void 0 : t.width;
  if (ue(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: c, height: l } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(c, o ?? 0), height: l };
  }
  const { width: i, height: s } = tt(r, {});
  return { width: Math.max(Pr * je.pitch, i), height: s };
}
function dd(e, t, n = 1, r = 32) {
  let o = e.x;
  const i = t.filter((s) => [s.x, s.y, s.width, s.height].every(Number.isFinite));
  for (let s = 0; s <= i.length; s++) {
    const c = i.find((l) => o < l.x + l.width + r && o + e.width > l.x - r && e.y < l.y + l.height + r && e.y + e.height > l.y - r);
    if (!c) break;
    o = n > 0 ? c.x + c.width + r : c.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const ku = {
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
}, Ir = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], zr = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function bu() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: Ir.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: Ir.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
  };
}
function vu() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...zr.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
    cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function zt(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...zr.map((r) => r.id)];
  if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => Ir.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return t;
}
function ud(e, t, n) {
  const r = zt(e), o = e.cards.find((s) => s.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const s = e.cards.find((c) => c.laneId === n);
    if (s) {
      if (!mo(e, s).some((c) => c.id === "interviews")) return null;
      i = yr(e, s.id, "interviews");
    }
  }
  return mo(i, o).some((s) => s.id === n) ? yr(i, t, n) : null;
}
function fd(e, t) {
  if (zt(e) !== "experiment-budget") return null;
  const n = zr.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  hc as CHROME_CHIPS_MAX_SCALE,
  Ln as CHROME_MAX_SCALE,
  Ii as DEFAULT_CARD_LOOK,
  Nt as DEFAULT_NOTE_STYLE,
  fc as DRAFT_TAG,
  Fl as H,
  It as L,
  Gd as PLAIN_CARD_FILL,
  is as WORKSHOP_BOARD_KINDS,
  eo as WorkshopReferenceError,
  Dd as a,
  Ki as addWorkshopBranch,
  ed as addWorkshopCard,
  Xc as addWorkshopLane,
  xd as appearanceChips,
  vd as appearanceEditsBetween,
  Na as appearanceKeys,
  Pa as appearanceLook,
  Xt as appearancePalette,
  ro as appearanceQuadrants,
  Rd as applyPlacements,
  Qe as applyWorkshopEdits,
  iu as attachWorkshop,
  mo as availableLanes,
  hs as axisAnswerCards,
  ls as axisDistance,
  Td as axisFraction,
  Ed as axisSnapValue,
  Ld as axisValueAt,
  $d as axisValueText,
  Wd as b,
  yu as behaviourNote,
  bt as blend,
  Ni as boardBadgeShapes,
  ur as boardChromeBox,
  pc as boardChromeLabel,
  Ss as boardChromeLayout,
  $i as boardChromeShapes,
  ou as boardChromeStyles,
  Lr as boardLegend,
  Vi as boardPalette,
  Mc as businessBoardKinds,
  ue as businessKind,
  es as c,
  Jl as canHangPanel,
  gs as cardEdge,
  zr as channels,
  hl as checkWorkshopReplacement,
  ge as chromeInk,
  dr as chromeScaleAt,
  to as chromeTagScaleAt,
  Xo as contrast,
  Wa as countWord,
  rc as createBoardLayer,
  vu as createBudgetWorkshop,
  bu as createInterviewWorkshop,
  pu as createLaneWorkshop,
  mu as createWorkshopMap,
  ts as d,
  lu as decodeWorkshopFragment,
  Vd as describeFocusDarkroom,
  Md as describeWorkshopEdits,
  Rt as e,
  au as encodeWorkshopFragment,
  At as f,
  rs as freeOfPaths,
  Ud as g,
  jd as gradeQuiz,
  Ol as gradeResponse,
  Oi as h,
  yd as handoffSummary,
  Yd as hangGalleryPanel,
  Ba as i,
  ku as industrialWorkshop,
  Zd as initialFocusDarkroom,
  Ir as interviews,
  os as isPipeline,
  il as isRuleEdit,
  El as kendallTauDistance,
  Hl as l,
  et as laneColors,
  cs as laterQuestionTypes,
  Yt as layerInk,
  _t as learnRuleLimits,
  Pt as listed,
  Qn as listeningRoom,
  bd as listeningRoomCaption,
  Vo as luminance,
  zd as markQuizResults,
  Tn as maxCardWeight,
  js as maxWorkshopCards,
  en as maxWorkshopLines,
  Ne as mix,
  Qd as moonGallery,
  yr as moveWorkshopCard,
  Cd as named,
  Rn as nextWorkshopId,
  wu as nightTransfer,
  Jd as normalizeFocusDarkroom,
  kd as normalizeListeningRoom,
  Kd as normalizeMoonGallery,
  md as normalizeOfflineHandoff,
  Ha as o,
  pd as offlineHandoff,
  nl as pipelineCaption,
  so as pipelineLimits,
  tl as pipelineSlots,
  ud as planStartupMove,
  Da as pointing,
  vs as printFields,
  Pn as quizAnswerRule,
  Me as quizLimits,
  vi as quizMarkLook,
  ml as quizQuestionTypes,
  gl as quizResponseTags,
  qd as quizScoreText,
  _d as quizStageBoard,
  Ql as r,
  Ka as rankArranged,
  Ja as rankCardText,
  ns as rankClassOrder,
  Ya as rankIndexAt,
  nr as rankLimits,
  ht as rankOrder,
  ao as rankPlace,
  Qa as rankRemove,
  Va as rankVersus,
  Nd as readAnswerQuestions,
  $a as readAppearance,
  Cc as readCallout,
  Cr as readPlacements,
  bl as readQuiz,
  Pd as readQuizKey,
  us as readQuizKeyEntry,
  Ga as readRank,
  Fd as readResponse,
  ps as readResponseKeyEntry,
  Xd as readRevealBody,
  _l as readTally,
  Bd as readTallyShow,
  ol as readTruth,
  eu as readWriteBody,
  fi as readableOn,
  ru as registerRuleControls,
  Od as registerRulebook,
  Id as registerWorkshopRules,
  jt as releaseLoad,
  Ad as releasePlan,
  Jt as renderLayerShapes,
  gd as resolveHandoff,
  Rc as resolveWorkshopSignals,
  wl as responseQuestionTypes,
  Ci as revealRule,
  tu as revealRuleSentence,
  wd as reviewHandoff,
  ut as roundedBox,
  _e as rulebook,
  qa as rulebookLoaded,
  j as said,
  zt as startupExperienceKind,
  ws as tallyAnswered,
  zl as tallyCaption,
  ql as tallyCounts,
  jl as tallyRule,
  Hd as tallyRuleSentence,
  Rl as tallyShows,
  Sr as unquoted,
  ie as validateWorkshop,
  Ra as withAppearance,
  lo as workshopBoardKind,
  _n as workshopBoardScope,
  fd as workshopBudgetResult,
  Ot as workshopCandidate,
  Gi as workshopCardAsNote,
  no as workshopCardAsNoteRefusal,
  ko as workshopCardLabelOf,
  Yc as workshopCardLines,
  Rs as workshopCardLookOf,
  vr as workshopCardNoteText,
  Hi as workshopCardNoteWords,
  Us as workshopCardText,
  bs as workshopCardWeight,
  Fi as workshopDestinations,
  rr as workshopEditKinds,
  er as workshopFinder,
  dd as workshopFreeSpot,
  Fc as workshopFreshOverride,
  fu as workshopHardLimit,
  cu as workshopHasMarks,
  Di as workshopKeepsLink,
  gr as workshopKeepsPicture,
  Ys as workshopLaneCaption,
  Vc as workshopLaneFull,
  oa as workshopLaneHeader,
  pt as workshopLaneHeld,
  uu as workshopLaneOverridden,
  tt as workshopLanePlaces,
  vt as workshopLaneSpoken,
  ar as workshopLaneWeight,
  je as workshopLayout,
  Kl as workshopLean,
  Sn as workshopLineRefusal,
  Zo as workshopLinesOf,
  Jc as workshopLinesSentence,
  qt as workshopNewCardName,
  Ks as workshopNewLine,
  se as workshopNodeIds,
  An as workshopNoteCandidate,
  $s as workshopNoteIdOf,
  $t as workshopNoteRefusal,
  $n as workshopOverrideCandidate,
  kr as workshopOverrideLine,
  Bc as workshopOverrideMark,
  du as workshopOverrideUndone,
  Zs as workshopPositions,
  Nr as workshopPresentationLanes,
  su as workshopPresentationScenes,
  ll as workshopReferences,
  dt as workshopRefusal,
  Kt as workshopRenamedLines,
  cd as workshopReserve,
  gi as workshopRuleSchema,
  ze as workshopRules,
  Sd as workshopRulesLoaded,
  gu as workshopScopedId,
  Wc as workshopShedMark,
  hu as workshopStampOverrides,
  ea as workshopStandInId,
  Gc as workshopTakesLines,
  Jo as workshopTakesNotes,
  ld as workshopToSlate,
  Yl as workshopWeightOf,
  oo as workshopWithLine,
  Zc as workshopWithoutCardLines,
  Ui as workshopWithoutLine,
  nu as writeRuleSentence,
  Zn as writeRules,
  Mi as writtenText
};
