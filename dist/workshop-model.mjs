import { N as To, D as Et } from "./NoteDefaults-BjVBa8YH.mjs";
const ld = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function dd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: l, fallback: u } = e, c = (w) => typeof w == "string" && w.trim().length > 0 && w.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(w);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !c(i) || !c(l) || !c(u) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: l.trim(), fallback: u.trim() };
}
function cd(e) {
  return { ...e, stage: "review", choice: null };
}
function ud(e, t) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: t } : e;
}
function fd(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const jn = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function hd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, mix: r, leftLabel: o, rightLabel: i } = e, l = (u) => typeof u == "string" && u.trim().length > 0 && u.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(u);
  return t !== "listening-room" || n !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !l(o) || !l(i) ? null : { kind: t, version: n, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function pd({ mix: e, leftLabel: t, rightLabel: n }) {
  return e < 0.32 ? t === jn.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === jn.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === jn.leftLabel && n === jn.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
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
}, Zn = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, ra = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function ia(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(ra))
    if (n[o] !== void 0) {
      if (!i.includes(n[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = n[o];
    }
  if (n.palette !== void 0 && n.palette !== null) {
    const o = n.palette;
    if (!o || typeof o != "object" || Array.isArray(o)) throw new Error("A board’s palette is its ink, paper and accent.");
    const i = Object.keys(o).find((l) => !["ink", "paper", "accent"].includes(l));
    if (i) throw new Error("A board’s palette does not take " + i + ".");
    for (const l of ["ink", "paper", "accent"]) if (!In(o[l])) throw new Error("A board’s palette gives its ink, paper and accent as #rrggbb.");
    r.palette = { ink: o.ink.toLowerCase(), paper: o.paper.toLowerCase(), accent: o.accent.toLowerCase() };
  }
  if (n.lines !== void 0 && typeof n.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (n.lines && (r.lines = !0), n.colors !== void 0) {
    if (!n.colors || typeof n.colors != "object" || Array.isArray(n.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, l] of Object.entries(n.colors))
      if (t.includes(i)) {
        if (typeof l != "string" || !Vt[l]) throw new Error("Use a color such as " + Object.keys(Vt).slice(0, 4).join(", ") + ".");
        o[i] = l;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function sa(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(Zn) : []];
}
const In = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function ht(e, t) {
  if (!In(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Se(e, t, n) {
  if (!In(e) || !In(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function Do(e) {
  if (!In(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function Bo(e, t) {
  const [n, r] = [Do(e), Do(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function Vr(e, ...t) {
  return t.reduce((n, r) => Bo(r, e) > Bo(n, e) ? r : n, t[0]);
}
function Ri(e) {
  const t = Do(e.paper) < 0.18, n = t ? Se(e.paper, e.ink, 0.06) : Se(e.paper, e.accent, 0.05), r = t ? Se(e.paper, e.ink, 0.15) : Se(e.paper, e.accent, 0.15), o = t ? Se(e.ink, "#ffffff", 0.35) : Se(e.paper, "#ffffff", 0.75), i = (l) => {
    const u = Vr(l, e.ink, e.paper);
    return Bo(u, l) >= 4.5 ? u : Vr(l, "#111111", "#ffffff");
  };
  return {
    dark: t,
    column: n,
    columnLine: t ? Se(e.paper, e.ink, 0.2) : Se(e.paper, e.accent, 0.3),
    header: r,
    headerInk: i(r),
    headerLine: t ? Se(e.paper, e.ink, 0.3) : Se(e.paper, e.accent, 0.4),
    counter: e.accent,
    counterInk: i(e.accent),
    card: o,
    cardInk: i(o),
    cardLine: Se(o, e.accent, 0.55),
    title: i(e.paper),
    chip: Se(e.paper, e.ink, t ? 0.14 : 0.08),
    chipInk: i(Se(e.paper, e.ink, t ? 0.14 : 0.08)),
    kicker: e.accent,
    kickerInk: i(e.accent),
    badge: Se(e.paper, e.ink, t ? 0.18 : 0.04),
    badgeInk: i(Se(e.paper, e.ink, t ? 0.18 : 0.04)),
    badgeLine: Se(e.paper, e.accent, 0.5)
  };
}
function aa(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, l] = r, u = { ...n };
  if (o.palette) {
    const w = Ri(o.palette);
    return i === "column" ? Object.assign(u, { fill: w.column, line: w.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(u, { fill: w.header, ink: w.headerInk, line: w.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(l) ? Object.assign(u, { fill: w.counter, ink: w.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(u, { ink: w.title }) : i === "card" && Object.assign(u, { fill: w.card, ink: w.cardInk, line: w.cardLine }), i === "lane" && o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3))), i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
  }
  const c = o.colors?.[l] && Vt[o.colors[l]];
  return i === "column" ? (c ? (u.fill = ht(c, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), u.line = ht(c, -0.25)) : o.fill && (u.fill = ht(u.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (u.lineWidth = 3, u.line = ht(u.line ?? u.fill, -0.45)), o.borders === "subtle" && (u.lineWidth = 1, u.line = ht(u.line, 0.6)), o.lines && (u.lineWidth = Math.max(2, u.lineWidth ?? 1), u.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(l) ? (c && i === "lane" && (u.fill = c), o.headers === "strong" && (u.weight = "bold", i === "lane" && (u.fill = ht(u.fill, -0.12), u.lineWidth = 2, u.line = ht(u.fill, -0.4))), o.headers === "subtle" && i === "lane" && (u.fill = ht(u.fill, 0.5), u.lineWidth = 0), o.headerSize && u.fontSize && (u.fontSize = Math.min(36, Math.round(u.fontSize * 1.3)))) : i === "card" && o.density && u.height && (u.height = Math.max(28, Math.round(u.height * 0.72)), u.fontSize && (u.fontSize = Math.max(11, u.fontSize - 2))), u;
}
const ei = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function la(e, t, n) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
  t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
  const i = [];
  for (const S of Object.keys(ei)) {
    const T = o[S];
    T !== void 0 && (i.push(ei[S][String(T)]), T === "normal" || T === !1 ? delete r[S] : r[S] = T);
  }
  const l = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete l[n.key], i.push(n.label + " in its own color")) : (l[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(l).length || delete r.colors;
  const u = JSON.stringify(e.appearance ?? {}), c = Object.keys(r).length ? r : void 0, w = JSON.stringify(c ?? {}) !== u, m = { ...e, appearance: c };
  c || delete m.appearance;
  const b = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: m, changed: w, said: w ? "The board now has " + b + "." : "The board already has " + b + "." };
}
function md(e, t) {
  const n = e.appearance ?? {}, r = t.appearance ?? {}, o = {};
  for (const l of ["borders", "headers", "headerSize", "fill", "density"]) n[l] !== r[l] && (o[l] = r[l] ?? "normal");
  !!n.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const l of /* @__PURE__ */ new Set([...Object.keys(n.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    n.colors?.[l] !== r.colors?.[l] && i.push({ kind: "set_appearance", lane: { id: l }, color: r.colors?.[l] ?? "none" });
  return i;
}
function wd(e, t) {
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (l, u, c, w, m) => ({ id: "look:" + l, label: u, on: c, said: w + ". " + u + " now.", edit: { kind: "set_appearance", ...m } }), i = Object.keys(Vt);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((l) => {
      const u = e.lanes.find((m) => m.id === l)?.label ?? Zn[l], c = n.colors?.[l], w = i[i.indexOf(c) + 1];
      return u && (e.nest?.layout !== "matrix" || Zn[l]) ? [{
        key: l,
        now: c ?? null,
        swatch: c ? Vt[c] : "#ffffff",
        sentence: u + ": " + (c ?? "own color"),
        said: u + " in " + (w ?? "its own color") + ". Now " + (c ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: l }, color: w ?? "none" }
      }] : [];
    })
  };
}
function Rt(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? r.points ?? 1 : 0), 0);
}
function da(e) {
  const t = new Map(e.cards.map((l) => [l.id, l])), n = new Map(e.lanes.map((l, u) => [l.id, u])), r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function i(l) {
    if (!r.has(l.id)) {
      if (o.has(l.id)) throw new Error("Release dependencies must be acyclic.");
      o.add(l.id);
      for (const u of l.dependsOn ?? []) {
        const c = t.get(u);
        if (!c) throw new Error("A release dependency refers to an unknown feature.");
        if (n.get(c.laneId) > n.get(l.laneId))
          throw new Error("Schedule each dependency in the same window as its feature or earlier.");
        i(c);
      }
      o.delete(l.id), r.add(l.id);
    }
  }
  for (const l of e.cards) i(l);
  for (const l of e.lanes) {
    if (l.station) throw new Error("Release windows cannot also be map stations.");
    if (Rt(e, l.id) > (l.capacity ?? 1 / 0)) throw new Error(`Release "${l.label}" exceeds its point budget.`);
  }
}
function Ln(e, t, n) {
  if (n === t.laneId) return e;
  const r = new Map(e.lanes.map((b, S) => [b.id, S])), o = r.get(n);
  if (o === void 0) return null;
  const i = o < r.get(t.laneId), l = /* @__PURE__ */ new Set([t.id]), u = [t];
  for (; u.length; ) {
    const b = u.pop();
    for (const S of e.cards) {
      if (l.has(S.id)) continue;
      const T = r.get(S.laneId);
      (i ? T > o && b.dependsOn?.includes(S.id) : T < o && S.dependsOn?.includes(b.id)) && (l.add(S.id), u.push(S));
    }
  }
  if (e.cards.filter((b) => l.has(b.id)).some((b) => b.allowedLaneIds && !b.allowedLaneIds.includes(n))) return null;
  const w = { ...e, cards: e.cards.map((b) => l.has(b.id) ? { ...b, laneId: n } : b) }, m = e.lanes[o].capacity;
  return m !== void 0 && Rt(w, n) > m ? null : w;
}
const gd = {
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
}, io = /* @__PURE__ */ new Map(), ca = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet" };
function yd(e) {
  io.set(e.kind, e);
}
function kd(e) {
  return typeof e == "string" && io.has(e);
}
function Wt(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? io.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Pe(e) {
  const t = io.get(e);
  if (!t) throw new Error(`The ${ca[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
let Xn = null;
function bd(e) {
  Xn = e;
}
function ua() {
  return Xn !== null;
}
function Ne() {
  if (!Xn) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return Xn;
}
const R = (e) => "“" + e.replace(/[“”]/g, '"') + "”", $t = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], ti = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), hr = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), pr = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), vd = (e) => hr(pr(e)), fa = [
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
], ha = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : fa.indexOf(e.toLowerCase()), pa = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function Wi(e, t) {
  const n = /* @__PURE__ */ new Set(), r = (o) => {
    const i = hr(o);
    i && n.add(i);
  };
  r(e), r(pr(e));
  for (const o of [...n]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...n]) r(o.replace(new RegExp("^(?:" + t + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...n]) r(o.replace(new RegExp("\\s+(?:" + t + ")$", "i"), ""));
  return [...n];
}
const Eo = "[^\\p{L}\\p{N}]", ni = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + ti(t) + "(?:$|" + Eo + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + Eo + ")" + ti(t) + "(?:$|" + Eo + ")", "u").test(e)
], oi = ["first", "second", "third", "fourth", "fifth"];
function ma(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + oi.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(hr(pr(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? oi.indexOf(o) : ha(o) - 1;
  return e[i] ?? null;
}
function $o(e, t, n, r, o) {
  const i = Wi(t, n);
  if (i.some((u) => pa.test(u))) {
    const u = r && e.find((c) => c.id === r);
    return u ? { item: u, rank: 0 } : { pointing: !0 };
  }
  for (const u of i) {
    if (!u.startsWith("@")) continue;
    const c = e.find((w) => w.id === u.slice(1));
    if (c) return { item: c, rank: 0 };
  }
  for (const [u, c] of ni.entries())
    for (const w of i) {
      const m = e.filter((b) => c(b.label.toLowerCase(), w.toLowerCase()));
      if (m.length === 1) return { item: m[0], rank: u };
      if (m.length > 1) return { several: m };
    }
  const l = o ? ma(e, t, n) : null;
  return l ? { item: l, rank: ni.length } : {};
}
class Kn extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function Fo(e, t, n, r, o = !1) {
  return { find: (c) => {
    const w = $o(e, c, t, r, o);
    if (w.item) return w.item;
    const m = Wi(c, t), b = m[m.length - 1];
    if (w.pointing) throw new Kn("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (w.several) {
      const T = [...new Set(w.several.map((I) => I.label))];
      throw new Kn(T.length === 1 ? w.several.length + " " + n + "s are called " + R(T[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + R(b) + ": " + $t(T.slice(0, 6).map(R)) + ". Use the whole name.", "ambiguous", w.several.map((I) => I.id));
    }
    const S = e.map((T) => T.label);
    throw new Kn("There is no " + n + " called " + R(b) + " here." + (S.length && S.length <= 6 ? " The " + n + "s are " + $t(S.map(R)) + "." : S.length ? "" : " There are no " + n + "s yet."), "unknown", e.map((T) => T.id));
  }, attempt: (c) => $o(e, c, t, r, o).item ?? null, rank: (c) => $o(e, c, t, r, o).rank ?? 1 / 0 };
}
const zi = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"], Qe = [...zi], Ut = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], qi = zi.slice(5);
function Vn(e) {
  if (e.lanes[0]?.station) return "map";
  const t = ue(e);
  return t || (e.kind === "release-plan" ? "release-plan" : zt(e) ?? "lanes");
}
const U = {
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
}, Ho = {
  "launch-plan": U.launchLanes,
  pipeline: U.pipelineLanes,
  budget: U.budgetLanes,
  "hiring-plan": U.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, ke = (e, t) => Object.fromEntries(Qe.filter((n) => !e.includes(n)).map((n) => [n, t])), xe = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), le = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), ge = (e) => ({ type: "ref", of: "card", about: e }), No = (e) => ({ map: e }), tt = ke(["map"], U.notMap), Ye = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), Go = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: xe(120, "The new name, 1 to 120 characters of plain text.") },
    boards: Qe,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: le("The lane or step."), label: xe(80, "The new name, 1 to 80 characters of plain text.") },
    boards: Qe,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: ge("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: Qe,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: xe(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": U.releaseLanes, "customer-interviews": U.keepsLanes, "experiment-budget": U.keepsLanes, map: U.mapAddLane, ...Ho }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: le("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": U.releaseLanes, "customer-interviews": U.keepsLanes, "experiment-budget": U.keepsLanes, ...Ho }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: le("The lane or step it starts in."),
      label: xe(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: Ye("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: Ye("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: Ye("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...qi],
    refusals: { "release-plan": U.releaseCards, "customer-interviews": U.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: ge("The card or token.") },
    boards: Qe,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: ge("The card or token."),
      lane: le("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." }
    },
    boards: Qe,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: ge("The token.") },
    boards: ["map"],
    refusals: tt
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: le("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: Qe.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": U.launchLanes, budget: U.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: ge("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: Ut,
    refusals: { ...No(U.mapCardLanes), ...ke([...Ut, "map"], U.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: ge("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...ke(["release-plan", "lanes"], U.notPoints), map: U.mapPoints }
  },
  {
    kind: "set_weighing",
    summary: "On a board of columns, weigh one column against another (pros against cons): each card there counts its weight (1 to 5; a card with none counts 1) and the board says which way it leans. off: true stops weighing.",
    intent: !1,
    fields: {
      for: le("The column that counts for (Pros).", !0),
      against: le("The column that counts against (Cons).", !0),
      off: { type: "flag", optional: !0, about: "True to stop weighing (the cards keep their words; their weights are dropped)." }
    },
    boards: ["lanes"],
    refusals: ke(["lanes"], U.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: ge("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...ke(["release-plan"], U.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: ge("The card."),
      lane: le("The lane."),
      whenPresent: xe(160, "What it says when the card is there."),
      whenAbsent: xe(160, "What it says otherwise."),
      label: xe(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: Ut,
    refusals: { ...No(U.mapOutcome), ...ke([...Ut, "map"], U.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: ge("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: Ut,
    refusals: { ...No(U.mapOutcome), ...ke([...Ut, "map"], U.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: Qe,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: le("The lane or step."), before: le("Present it just before this one.", !0), after: le("Present it just after this one.", !0) },
    boards: Qe,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: le("The step it follows."), label: xe(80, "The new step’s name."), outcome: xe(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: tt
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: le("The step it goes in front of."),
      from: le("Only the path from this step is taken over.", !0),
      label: xe(80, "The new step’s name."),
      outcome: xe(160, "What it says when a token arrives. Left out, its name.", !0)
    },
    boards: ["map"],
    refusals: tt
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: le("Where the path starts."), to: le("Where it leads.") },
    boards: ["map"],
    refusals: tt
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: le("Where the path starts."), to: le("Where it leads.") },
    boards: ["map"],
    refusals: tt
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: le("The step."), outcome: xe(160, "What it says.") },
    boards: ["map"],
    refusals: tt
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: le("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: tt
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: le("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: tt
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: le("The step."), alt: xe(240, "What the picture shows.") },
    boards: ["map"],
    refusals: tt
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: ge("The card the line starts at."), to: ge("The card it points to."), label: xe(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: Dn()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: ge("One card."), to: ge("The other card.") },
    boards: ["lanes"],
    refusals: Dn()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: ge("The card."),
      note: xe(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: xe(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: Dn()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: ge("The card."), note: xe(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: Dn()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: ge("The task."),
      duration: Ye("Its days, 1 to 60.", 60, 1, !0),
      lag: Ye("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: ke(["launch-plan"], U.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: ge("The task that waits."), waitsOn: ge("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ke(["launch-plan"], U.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: ge("The task that waits."), waitsOn: ge("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ke(["launch-plan"], U.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: Ye("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: ke(["launch-plan"], U.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: ge("The deal or line item."), amount: Ye("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: ke(["pipeline", "budget"], U.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: Ye("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: ke(["pipeline"], U.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: le("The team giving."), to: le("The team receiving."), amount: Ye("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: ke(["budget"], U.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: Ye("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: ke(["budget"], U.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn; on a poll a tally, a reveal of notes after an answer, or a card to write in). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: ke(["lanes", "pipeline"], U.noRules)
  },
  {
    kind: "set_rule",
    summary: "Change a rule: on, severity, max (a limit), to (a path), show (a tally), notes (a reveal), or maxChars and private (a write rule).",
    intent: !1,
    fields: {
      rule: xe(64, "The rule id."),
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
    refusals: ke(["lanes", "pipeline"], U.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: xe(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: ke(["lanes", "pipeline"], U.noRules) },
  {
    kind: "set_quiz",
    summary: "Make a board of columns a knowledge check, or change its questions: practice or graded, the column answer chips start in (tray), and its questions, one per stage. Grade them with an answer rule; answers are kept apart from the board.",
    intent: !1,
    fields: {
      mode: { type: "choice", values: ["practice", "graded"], optional: !0, about: "practice: the board may warn while chips are placed; graded: it says nothing until the attempt is submitted." },
      tray: le("The column answer chips start in.", !0),
      questions: { type: "list", max: 12, optional: !0, about: "Its questions: [{qid, prompt, lanes (2 to 5 column ids), labels? (what each column says on this question), cards (its answer chip ids)}]." }
    },
    boards: ["lanes"],
    refusals: ke(["lanes"], "Only a board of plain columns can be a knowledge check.")
  },
  {
    kind: "set_appearance",
    summary: "Change how the board looks, on every kind of board; it moves nothing. Give one or more of the looks, or a lane with a color.",
    intent: !0,
    fields: {
      emphasis: Mt(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: Mt(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: Mt(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: Mt(["normal", "large"], "Header text size."),
      fill: Mt(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: Mt(["normal", "compact"], "Card size."),
      lane: le("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: Mt([...Object.keys(Vt), "none"], "With lane: its color, or none for its own.")
    },
    boards: Qe,
    refusals: {}
  }
];
function Mt(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function Dn() {
  return { ...ke(["lanes"], U.businessLines), "release-plan": U.lines, "customer-interviews": U.lines, "experiment-budget": U.lines, map: U.lines };
}
const wa = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", ri = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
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
} }, ga = (e, t) => typeof e == "number" ? e : (t && e[t]) ?? e.default;
function ya(e, t) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: ga(e.max, t) }, e.nullable), description: e.about };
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
        kind: { enum: ri.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: n,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: n,
        to: { type: "array", items: n, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: n,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: n,
        ...ri.keys
      }, description: e.about };
  }
}
const ji = (e) => "optional" in e && e.optional === !0;
function xd(e) {
  const t = e ? Vn(se(e)) : void 0;
  return Go.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, l]) => !ji(l)).map(([l]) => l)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([l, u]) => [l, ya(u, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const l = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !l, i.accepted || (i.refusal = l ? U.notPoints : n.refusals[t]);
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
function ka(e, t) {
  const n = !!e.lanes[0]?.station, r = Fo(e.lanes, n ? Bn.step : Bn.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = Fo(e.cards, n ? Bn.token : Bn.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
  if (!n) return { lanes: r, cards: o };
  const i = e.cards.filter((u) => !u.free), l = (u) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(u.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(u.trim()) ? e.cards[0] : null;
  return { lanes: r, cards: {
    find: (u) => l(u) ?? o.find(u),
    attempt: (u) => l(u) ?? o.attempt(u),
    rank: (u) => l(u) ? 0 : o.rank(u)
  } };
}
class H {
  constructor(t, n, r = null, o, i, l) {
    this.reason = t, this.code = n, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = l;
  }
}
function eo(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function ii(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function V(e, t, n = null, r) {
  try {
    return se(e);
  } catch (o) {
    throw new H(eo(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function ba(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (ji(o)) continue;
      return t.kind + " needs " + r + ".";
    }
    const l = t.kind + " needs " + r + " as ";
    switch (o.type) {
      case "text":
        if (typeof i != "string") return l + "text.";
        break;
      case "ref":
        if (!n(i)) return l + "an id or a name.";
        break;
      case "refs":
        if (i === null && o.nullable) break;
        if (!Array.isArray(i) || i.length > o.max || !i.every(n)) return l + "a list of up to " + o.max + " ids or names" + (o.nullable ? ", or null." : ".");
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
function va(e, t, n, r, o) {
  const i = structuredClone(e), l = n === "map", u = n === "release-plan", c = ka(i, r), w = { lane: l ? "step" : "lane", card: l ? "token" : "card" };
  function m(d, x, A, O, $ = null) {
    if (typeof A == "object") {
      const D = d.find((P) => P.id === A.id);
      if (!D) throw new H("That " + O + " is no longer on the workshop.", "gone", $);
      return D;
    }
    const F = d.find((D) => D.id === A);
    if (F) return F;
    try {
      return x.find(A);
    } catch (D) {
      if (!(D instanceof Kn)) throw D;
      const P = D.reason === "ambiguous" ? "ambiguous_reference" : D.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new H(D.message, P, $, void 0, D.candidates.length ? D.candidates : void 0);
    }
  }
  const b = (d, x = null) => m(i.lanes, c.lanes, d, "lane", x), S = (d, x = null) => m(i.cards, c.cards, d, "card", x), T = (d) => {
    try {
      return b(d);
    } catch {
      return null;
    }
  }, I = (d, x, A = {}, O = !0) => ({ board: d, said: x, changed: O, ...A }), L = (d) => xt(i, d), C = (d) => l ? "The presentation opens with " + R(d[0].label) + "." : "The presentation now runs " + d.map((x) => R(x.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return Ne().edit(i, t, o, {
      lane: (d) => b(d),
      card: (d) => S(d),
      done: (d, x, A) => I(d, x, A),
      refuse: (d, x = {}) => {
        throw new H(d, x.code ?? "refused", x.laneId ?? null, x.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: d, tray: x, ...A } = t;
    if (x === void 0 && !Object.keys(A).length) throw new H("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const O = i.quiz;
    if (!O && (x === void 0 || A.questions === void 0)) throw new H("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const $ = { mode: A.mode ?? O?.mode ?? "practice", tray: x === void 0 ? O.tray : b(x).id, questions: A.questions ?? O.questions }, F = V({ ...i, quiz: $ }, n), D = F.quiz.questions.length, P = JSON.stringify(F.quiz) !== JSON.stringify(O ?? null);
    return I(F, "The knowledge check has " + D + (D === 1 ? " question" : " questions") + ", " + (F.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, P);
  }
  if (t.kind === "set_appearance") {
    const { kind: d, lane: x, ...A } = t;
    if (!Object.keys(A).length) throw new H("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (A.color === void 0 != (x === void 0)) throw new H("A color is for one column: name the column and the color.", "invalid_edit");
    let O;
    if (x !== void 0) {
      const F = typeof x == "string" ? x.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", D = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(Zn).find(([M, j]) => (typeof x == "object" ? x.id : F) === M || F === M.slice(2) || F === j.toLowerCase()) : void 0, P = D ? null : b(x);
      O = D ? { key: D[0], label: D[1] } : { key: P.id, label: P.label };
    }
    const $ = la(i, A, O);
    return I($.board, $.said, O && !O.key.startsWith("q-") ? { laneId: O.key } : {}, $.changed);
  }
  if (qi.includes(n)) {
    t.kind === "add_card" && si(t, n, b(t.lane).id);
    const d = {
      card: (A) => S(A),
      lane: (A) => b(A),
      refuse: (A, O = {}) => {
        throw new H(A, O.code ?? "refused", O.laneId ?? null, O.cardId, void 0, O.limits);
      },
      settle: (A, O = null, $) => V(A, n, O, $),
      done: (A, O, $) => I(A, O, $),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, x = Pe(n).edit(i, t, d);
    if (x) return x;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const d = V(i, n);
      return I(d, "Renamed the " + (l ? "map" : "workshop") + " to " + R(d.title) + ".");
    }
    case "rename_lane": {
      const d = b(t.lane), x = d.label;
      d.label = t.label;
      const A = V(i, n, d.id);
      return I(A, "Renamed " + R(x) + " to " + R(A.lanes.find((O) => O.id === d.id).label) + ".", { laneId: d.id });
    }
    case "rename_card": {
      const d = S(t.card), x = d.label;
      d.label = t.label;
      const A = V(i, n, d.laneId, d.id);
      return I(A, "Renamed " + R(x) + " to " + R(A.cards.find((O) => O.id === d.id).label) + ".", { laneId: d.laneId, cardId: d.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new H("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new H("A lane can hold from 1 to 24 cards.", "refused");
      let d;
      try {
        d = Kl(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (A) {
        throw new H(eo(A.message, n), "refused");
      }
      const x = d.lanes[d.lanes.length - 1];
      return I(d, "Added the lane " + R(x.label) + ".", { laneId: x.id });
    }
    case "remove_lane": {
      const d = b(t.lane), x = i.cards.filter((A) => A.laneId === d.id);
      if (l) {
        if (x.length) throw new H(R(x[0].label) + " is at " + R(d.label) + ". Move it to another step first.", "refused", d.id);
        if (i.lanes.length <= 2) throw new H("A map needs at least two steps.", "refused", d.id);
      } else {
        if (x.length) throw new H(R(d.label) + " holds " + x.length + (x.length === 1 ? " card" : " cards") + ". Move or remove " + (x.length === 1 ? "it" : "them") + " first.", "refused", d.id);
        if (i.lanes.length <= 2) throw new H("A workshop needs at least two columns.", "refused", d.id);
      }
      i.lanes = i.lanes.filter((A) => A !== d);
      for (const A of i.lanes) A.station && (A.station.next = A.station.next.filter((O) => O !== d.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((A) => A !== d.id));
      for (const A of i.cards) A.allowedLaneIds && (A.allowedLaneIds = A.allowedLaneIds.filter((O) => O !== d.id));
      return Fn(i, (A) => A.laneId === d.id), i.behaviour && (i.behaviour = Ne().dropLane(i.behaviour, d.id)), i.weigh && (i.weigh.for === d.id || i.weigh.against === d.id) && ii(i), I(V(i, n), "Removed the " + w.lane + " " + R(d.label) + ".", { laneId: d.id });
    }
    case "add_card": {
      const d = b(t.lane);
      if (l) {
        if (t.allowedLanes !== void 0) throw new H(U.mapCardLanes, "not_on_this_board", d.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new H("A workshop can have up to 24 cards. Remove one first.", "refused", d.id);
          const M = Mn(i, "card");
          i.cards.push({ id: M, label: co(t.label?.trim() || Wt(i)), laneId: d.id, free: !0 });
          const j = V(i, n, d.id);
          return I(j, "Added " + R(j.cards.find((fe) => fe.id === M).label) + " to " + R(d.label) + ".", { laneId: d.id, cardId: M });
        }
        let $ = t.label;
        if ($ === void 0) {
          let M = i.cards.length + 1;
          for (; i.cards.some((j) => j.label === "Token " + M); ) M++;
          $ = "Token " + M;
        }
        const F = new Set([...i.lanes, ...i.cards].map((M) => M.id));
        let D = 1;
        for (; F.has("token-" + D); ) D++;
        i.cards.push({ id: "token-" + D, label: $, laneId: d.id });
        const P = V(i, n, d.id);
        return I(P, "Added " + R(P.cards[P.cards.length - 1].label) + " at " + R(d.label) + ".", { laneId: d.id, cardId: "token-" + D });
      }
      if (si(t, n, d.id), i.cards.length >= 24) throw new H("A workshop can have up to 24 cards. Remove one first.", "refused", d.id);
      if (d.capacity !== void 0 && L(d.id) >= d.capacity)
        throw new H(R(d.label) + " is full: it holds " + d.capacity + (d.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", d.id);
      const x = t.allowedLanes && [...new Set(t.allowedLanes.map(($) => b($).id))];
      let A;
      try {
        A = Yl(i, d.id, { label: t.label?.trim() || Wt(i), ...x && { allowedLaneIds: x } });
      } catch ($) {
        throw new H(eo($.message, n), "refused", d.id);
      }
      const O = A.cards[A.cards.length - 1];
      return I(A, "Added " + (O.label ? R(O.label) : "an empty card") + " to " + R(d.label) + ".", { laneId: d.id, cardId: O.id });
    }
    case "remove_card": {
      const d = S(t.card);
      if (l && !d.free && i.cards.filter((x) => !x.free).length === 1) throw new H("A map needs at least one token.", "refused", d.laneId, d.id);
      if (u && i.cards.length === 1) throw new H("A release plan needs at least one feature.", "refused", d.laneId, d.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new H("A launch plan needs at least one task.", "refused", d.laneId, d.id);
      if (i.behaviour?.rules.some((x) => x.kind === "write" && x.card === d.id))
        throw new H(R(d.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", d.laneId, d.id);
      i.cards = i.cards.filter((x) => x !== d);
      for (const x of i.cards)
        x.dependsOn?.includes(d.id) && (x.dependsOn = x.dependsOn.filter((A) => A !== d.id), x.dependsOn.length || delete x.dependsOn);
      return Fn(i, (x) => x.cardId === d.id), I(V(Gl(i, d.id), n, d.laneId), "Removed the " + w.card + " " + R(d.label) + ".", { laneId: d.laneId, cardId: d.id });
    }
    case "move_card": {
      const d = typeof t.lane == "object" ? i.lanes.find((O) => O.id === t.lane.id) ?? null : T(t.lane), x = S(t.card, d?.id ?? null), A = b(t.lane, x.laneId);
      return _(x, A, t.override === !0);
    }
    case "advance_card": {
      const d = S(t.card), x = i.lanes.find((O) => O.id === d.laneId), A = x.station.next.map((O) => i.lanes.find(($) => $.id === O)).filter((O) => !!O);
      if (!A.length) throw new H(R(d.label) + " is at " + R(x.label) + ", and no path leads on from there.", "refused", x.id, d.id);
      if (A.length > 1)
        throw new H("From " + R(x.label) + " the path goes to " + A.map((O) => R(O.label)).join(" or ") + ". Say which, such as “Move " + d.label + " to " + A[0].label + "”.", "refused", x.id, d.id);
      return _(d, A[0]);
    }
    case "set_lane_capacity": {
      const d = b(t.lane), x = i.behaviour && Ne().setLimit(i, d.id, t.capacity, o);
      if (typeof x == "string") throw new H(x, "refused", d.id);
      if (x) return I(x, R(d.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: d.id });
      const A = l ? "token" : u ? "point" : "card";
      if (t.capacity === null)
        return delete d.capacity, I(V(i, n, d.id), l ? "Removed the limit at " + R(d.label) + "." : R(d.label) + " now holds any number of " + A + "s.", { laneId: d.id });
      const O = u ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > O)
        throw new H((l ? "A step" : "A lane") + " can hold from 1 to " + O + " " + A + "s.", "refused", d.id);
      const $ = u ? i.cards.reduce((F, D) => F + (D.laneId === d.id ? D.points ?? 1 : 0), 0) : L(d.id);
      if ($ > t.capacity)
        throw new H(R(d.label) + " already holds " + $ + " " + A + ($ === 1 ? "" : "s") + ". Move some " + (l ? "on" : "out") + " first, or choose a higher " + (u ? "budget" : "number") + ".", "refused", d.id);
      return d.capacity = t.capacity, I(V(i, n, d.id), R(d.label) + " now holds up to " + t.capacity + " " + A + (t.capacity === 1 ? "" : "s") + ".", { laneId: d.id });
    }
    case "set_card_lanes": {
      const d = S(t.card);
      if (t.lanes === null)
        return delete d.allowedLaneIds, I(V(i, n, d.laneId, d.id), R(d.label) + " can now go in any lane.", { laneId: d.laneId, cardId: d.id });
      const x = [...new Set(t.lanes.map((O) => b(O)))], A = i.lanes.find((O) => O.id === d.laneId);
      if (!x.includes(A)) throw new H(R(d.label) + " is in " + R(A.label) + " now. Include " + R(A.label) + ", or move the card first.", "refused", A.id, d.id);
      return d.allowedLaneIds = x.map((O) => O.id), I(V(i, n, d.laneId, d.id), R(d.label) + " can now go only in " + $t(x.map((O) => R(O.label))) + ".", { laneId: d.laneId, cardId: d.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new H("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (ii(i), I(V(i, n), "The board counts cards again: it no longer weighs one column against another.")) : I(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new H("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const d = b(t.for), x = b(t.against);
      if (d === x) throw new H("Weigh two different columns against each other.", "refused", d.id);
      return i.weigh?.for === d.id && i.weigh.against === x.id ? I(i, R(d.label) + " is already weighed against " + R(x.label) + ".", { laneId: d.id }, !1) : (i.weigh = { for: d.id, against: x.id }, I(V(i, n, d.id), "Weighing " + R(d.label) + " against " + R(x.label) + ": each card counts its weight (1 if it has none).", { laneId: d.id }));
    }
    case "set_card_points": {
      const d = S(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new H(U.notPoints, "not_on_this_board", d.laneId, d.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > An) throw new H("A card weighs from 1 to " + An + ".", "refused", d.laneId, d.id);
        const x = Ki(d) === t.points && d.points !== void 0;
        return d.points = t.points, I(V(i, n, d.laneId, d.id), R(d.label) + " now weighs " + t.points + ".", { laneId: d.laneId, cardId: d.id }, !x);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new H("A feature takes from 1 to 24 points.", "refused", d.laneId, d.id);
      return d.points = t.points, I(V(i, n, d.laneId, d.id), R(d.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: d.laneId, cardId: d.id });
    }
    case "set_card_dependencies": {
      const d = S(t.card), x = [...new Set(t.dependsOn.map((O) => S(O)))], A = { laneId: d.laneId, cardId: d.id };
      if (t.mode === "remove") {
        const O = x.filter(($) => d.dependsOn?.includes($.id));
        if (!O.length) throw new H(R(d.label) + " does not depend on " + $t(x.map(($) => R($.label))) + ".", "refused", d.laneId, d.id);
        return d.dependsOn = d.dependsOn.filter(($) => !O.some((F) => F.id === $)), d.dependsOn.length || delete d.dependsOn, I(V(i, n, d.laneId, d.id), R(d.label) + " no longer depends on " + $t(O.map(($) => R($.label))) + ".", A);
      }
      if (!x.length) {
        if (t.mode === "add") throw new H("Name the features " + R(d.label) + " depends on.", "refused", d.laneId, d.id);
        return delete d.dependsOn, I(V(i, n, d.laneId, d.id), R(d.label) + " no longer depends on anything.", A);
      }
      if (x.includes(d)) throw new H("A feature can’t depend on itself.", "refused", d.laneId, d.id);
      return d.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? d.dependsOn ?? [] : [], ...x.map((O) => O.id)])], I(V(i, n, d.laneId, d.id), R(d.label) + " now depends on " + $t(x.map((O) => R(O.label))) + ".", A);
    }
    case "set_outcome": {
      const d = S(t.card), x = b(t.lane), A = i.signals ?? (i.signals = []), O = t.label, $ = O === void 0 ? A.filter((M) => M.cardId === d.id && M.laneId === x.id) : A.filter((M) => M.cardId === d.id && M.label.toLowerCase() === O.toLowerCase());
      if (O !== void 0 && $.length > 1) throw new H("Two outcomes on this card have that name.", "refused", x.id, d.id);
      if (!$.length && A.length >= 24) throw new H("A workshop can have up to 24 outcomes. Remove one first.", "refused", x.id, d.id);
      let F = 1;
      for (; A.some((M) => M.id === "signal-" + F); ) F++;
      const P = { label: O ?? $[0]?.label ?? (d.label + " in " + x.label).slice(0, 80).trim(), cardId: d.id, laneId: x.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return $.length ? Object.assign($[0], P) : A.push({ id: "signal-" + F, ...P }), I(V(i, n, x.id, d.id), "When " + R(d.label) + " is in " + R(x.label) + " the workshop says " + R(t.whenPresent) + ". Otherwise it says " + R(t.whenAbsent) + ".", { laneId: x.id, cardId: d.id });
    }
    case "remove_outcome": {
      const d = S(t.card), x = (i.signals ?? []).filter((A) => A.cardId === d.id);
      if (t.outcome === void 0) {
        if (!x.length) throw new H(R(d.label) + " has no outcome to remove.", "refused", d.laneId, d.id);
        Fn(i, (A) => A.cardId === d.id);
      } else {
        const A = m(x, Fo(x, "outcomes?", "outcome"), t.outcome, "outcome", d.laneId);
        Fn(i, (O) => O.id === A.id);
      }
      return I(V(i, n, d.laneId, d.id), "Removed the outcome from " + R(d.label) + ".", { laneId: d.laneId, cardId: d.id });
    }
    case "set_presentation_order": {
      const d = t.lanes.map((x) => b(x));
      if (d.length !== i.lanes.length || new Set(d).size !== i.lanes.length) throw new H("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = d.map((x) => x.id), I(V(i, n), C(d));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new H("Say before or after, not both.", "invalid_edit");
      const d = b(t.lane), x = t.before ?? t.after, A = x === void 0 ? void 0 : b(x);
      if (A && A.id === d.id) throw new H("Choose two different scenes.", "refused", d.id);
      const O = br(i).filter(($) => $.id !== d.id);
      return O.splice(A ? O.findIndex(($) => $.id === A.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, d), i.presentationOrder = O.map(($) => $.id), I(V(i, n, d.id), C(O), { laneId: d.id });
    }
    case "add_station": {
      const d = b(t.from);
      let x;
      try {
        x = $i(i, d.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (O) {
        throw new H(O.message, "refused", d.id);
      }
      const A = x.lanes[x.lanes.length - 1];
      return I(x, "Added a path from " + R(d.label) + " to " + R(A.label) + ".", { laneId: A.id });
    }
    case "insert_station": {
      const d = b(t.before), x = t.from === void 0 ? void 0 : b(t.from), A = x ? [x] : i.lanes.filter((F) => F.station.next.includes(d.id));
      if (x && !x.station.next.includes(d.id))
        throw new H("There is no path from " + R(x.label) + " to " + R(d.label) + ". Try “Add " + t.label + " after " + x.label + "”.", "refused", x.id);
      if (!A.length) throw new H("Nothing leads to " + R(d.label) + " yet. Try “Add " + t.label + " after " + d.label + "”.", "refused", d.id);
      let O;
      try {
        O = $i(i, A[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (F) {
        throw new H(F.message, "refused", d.id);
      }
      const $ = O.lanes[O.lanes.length - 1];
      for (const F of O.lanes)
        A.some((D) => D.id === F.id) && (F.station.next = [...new Set(F.station.next.map((D) => D === d.id ? $.id : D))]);
      return $.station.next = [d.id], I(V(O, n, $.id), "Added " + R($.label) + " before " + R(d.label) + ".", { laneId: $.id });
    }
    case "connect_stations": {
      const d = b(t.from), x = b(t.to);
      if (d.id === x.id) throw new H("Connect two different steps.", "refused", d.id);
      return d.station.next.includes(x.id) ? I(i, R(d.label) + " already leads to " + R(x.label) + ".", { laneId: d.id }, !1) : (d.station.next.push(x.id), I(V(i, n, d.id), "Connected " + R(d.label) + " to " + R(x.label) + ".", { laneId: d.id }));
    }
    case "disconnect_stations": {
      const d = b(t.from), x = b(t.to);
      if (!d.station.next.includes(x.id)) throw new H("There is no path between " + R(d.label) + " and " + R(x.label) + ".", "refused", d.id);
      return d.station.next = d.station.next.filter((A) => A !== x.id), I(V(i, n, d.id), "Removed the path from " + R(d.label) + " to " + R(x.label) + ".", { laneId: d.id });
    }
    case "set_station_outcome": {
      const d = b(t.station);
      return d.station.outcome = t.outcome, I(V(i, n, d.id), "Changed what happens at " + R(d.label) + ".", { laneId: d.id });
    }
    case "set_station_position": {
      const d = b(t.station);
      return Object.assign(d.station, { column: t.column, row: t.row }), I(V(i, n, d.id), "Moved " + R(d.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: d.id });
    }
    case "set_station_image": {
      const d = b(t.station);
      return t.image === null ? (delete d.station.image, I(V(i, n, d.id), "Removed the image at " + R(d.label) + ".", { laneId: d.id })) : (d.station.image = { src: t.image.src, alt: t.image.alt }, I(V(i, n, d.id), "Updated the image at " + R(d.label) + ".", { laneId: d.id }));
    }
    case "set_station_image_alt": {
      const d = b(t.station);
      if (!d.station.image) throw new H("Add a station image before changing its description.", "refused", d.id);
      return d.station.image.alt = t.alt, I(V(i, n, d.id), "Updated the image description at " + R(d.label) + ".", { laneId: d.id });
    }
    case "connect_cards":
    case "connect_note": {
      const d = S(t.card);
      let x = d.id, A, O;
      if (t.kind === "connect_cards") {
        const M = S(t.to, d.laneId);
        if (M.id === d.id) throw new H("A line joins two different cards.", "refused", d.laneId, d.id);
        A = M.id, O = R(M.label);
      } else {
        const M = t.note.trim();
        if (i.cards.some((j) => j.id === M) || i.lanes.some((j) => j.id === M))
          throw new H("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", d.laneId, d.id);
        A = M, O = "the note " + M, t.direction === "from_note" && ([x, A] = [A, x]);
      }
      const $ = vs(i, x, A, t.label ? { label: t.label } : {}), F = xn(i, $);
      if (F) throw new H(F, "refused", d.laneId, d.id);
      const D = Jn(i, $), P = x === d.id;
      return I(
        D,
        P ? "Drew a line from " + R(d.label) + " to " + O + "." : "Drew a line from " + O + " to " + R(d.label) + ".",
        { laneId: d.laneId, cardId: d.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const d = S(t.card), x = t.kind === "disconnect_cards" ? S(t.to, d.laneId).id : t.note.trim(), A = t.kind === "disconnect_cards" ? R(i.cards.find((F) => F.id === x).label) : "the note " + x, O = (F) => F.parentId === d.id && F.childId === x || F.parentId === x && F.childId === d.id, $ = i.lines ?? [];
      return $.some(O) ? (i.lines = $.filter((F) => !O(F)), I(V(i, n, d.laneId, d.id), "Took away the line between " + R(d.label) + " and " + A + ".", { laneId: d.laneId, cardId: d.id })) : I(e, R(d.label) + " and " + A + " are not joined by a line.", { laneId: d.laneId, cardId: d.id }, !1);
    }
  }
  throw new H("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function _(d, x, A = !1) {
    const O = { laneId: x.id, cardId: d.id };
    if (d.laneId === x.id)
      return I(e, R(d.label) + " is already " + (l ? "at " : "in ") + R(x.label) + ".", O, !1);
    const $ = _t(e, d.id, x.id);
    if (!$) {
      const F = it(e, d.id, x.id) ?? "That move is not available.", D = On(e, d.id, x.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (A && D) return I(V(D, n, x.id, d.id), "Moved " + R(d.label) + " to " + R(x.label) + " anyway. " + F, O);
      const P = new H(F, "refused", x.id, d.id);
      throw D && (P.overridable = !0), P;
    }
    return I(V($, n, x.id, d.id), "Moved " + R(d.label) + " to " + R(x.label) + ".", O);
  }
}
function si(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new H(r === "amount" ? U.notAmounts : U.notTasks, "not_on_this_board", n);
}
function Fn(e, t) {
  e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function He(e, t, n = {}) {
  const r = (b) => ({ refused: { index: 0, kind: null, laneId: null, ...b } });
  let o;
  try {
    o = se(e);
  } catch (b) {
    return r({ reason: "The workshop cannot be read: " + (b instanceof Error ? b.message : String(b)), code: "invalid_board" });
  }
  if (!Array.isArray(t) || t.length < 1 || t.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, l = [], u = [], c = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
  for (const [b, S] of t.entries()) {
    const T = S?.kind, I = Go.find(($) => $.kind === T);
    if (!S || typeof S != "object" || !I)
      return r({
        index: b,
        kind: typeof T == "string" ? T : null,
        code: "invalid_edit",
        reason: "There is no edit called " + R(String(T)) + ". The edits are " + $t(Go.map(($) => $.kind)) + "."
      });
    const L = ba(S, I);
    if (L) return r({ index: b, kind: I.kind, code: "invalid_edit", reason: L });
    const C = Vn(o);
    if (!I.boards.includes(C))
      return r({ index: b, kind: I.kind, code: "not_on_this_board", reason: I.refusals[C] ?? "This workshop does not take " + I.kind + "." });
    const _ = (S.kind === "move_card" || S.kind === "set_task" || S.kind === "nest_card" || S.kind === "place_tile") && S.override !== !0, d = ($, F) => {
      if (!_ || $ !== "refused") return { reason: F };
      const D = He(o, [{ ...S, override: !0 }], n);
      return "refused" in D ? { reason: F } : { reason: D.report.overrides?.[0]?.sentence ?? F, overridable: !0 };
    };
    let x;
    try {
      x = va(o, S, C, n.selection, c);
    } catch ($) {
      if (!($ instanceof H)) throw $;
      const F = $.overridable ? { reason: $.reason, overridable: !0 } : d($.code, $.reason);
      return r({
        index: b,
        kind: I.kind,
        ...F,
        code: $.code,
        laneId: $.laneId,
        ...$.cardId && { cardId: $.cardId },
        ...$.candidates && { candidates: $.candidates },
        ...$.limits && { limits: $.limits }
      });
    }
    const A = o.behaviour && !wa(I.kind) && I.kind !== "set_appearance" ? Ne().check(o, x.board) : null;
    if (A && "refused" in A)
      return r({ index: b, kind: I.kind, ...d("refused", A.refused.sentence), code: "refused", laneId: A.refused.laneId, cardId: A.refused.cardId });
    const O = Aa(o, x.board);
    if (O) return r({ index: b, kind: I.kind, reason: O, code: "not_on_this_board", laneId: x.laneId ?? null });
    if (S.override === !0)
      for (const $ of x.board.cards)
        $.override && Rl(o, $) && u.push({ index: b, cardId: $.id, laneId: $.laneId, fromLaneId: $.override.from, sentence: $.override.sentence });
    o = x.board, l.push({
      index: b,
      kind: I.kind,
      said: x.said,
      changed: x.changed ?? !0,
      ...x.laneId && { laneId: x.laneId },
      ...x.cardId && { cardId: x.cardId }
    });
  }
  const w = new Map(i.cards.map((b) => [b.id, b.laneId])), m = o.cards.flatMap((b) => {
    const S = w.get(b.id);
    return S === void 0 || S === b.laneId ? [] : [{ cardId: b.id, fromLaneId: S, toLaneId: b.laneId }];
  });
  return { workshop: o, report: { edits: l, movedCards: m, ...u.length && { overrides: u } } };
}
function xa(e, t) {
  const n = ue(e);
  if (n === "pipeline") {
    if (e.forecast?.currency !== t.forecast?.currency) return "A pipeline keeps the currency it was made in.";
    const r = e.lanes.find((o) => {
      const i = t.lanes.find((l) => l.id === o.id);
      return o.role !== i.role || o.probability !== i.probability;
    });
    if (r) return `${r.label} keeps its chance to win and what it holds (open, won or lost). Rename it or set how many deals it holds instead.`;
  }
  if (n === "budget") {
    const r = e.budget, o = t.budget;
    if (!o || r.currency !== o.currency || r.step !== o.step) return "A budget keeps its currency and its step.";
    const i = Pe(n).fixed?.(e, t);
    if (i) return i;
    const l = e.lanes.find((u) => {
      const c = t.lanes.find((w) => w.id === u.id);
      return u.floor !== c.floor || u.cap !== c.cap || u.capacity !== c.capacity;
    });
    if (l) return `${l.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? U.launchLanes : n && Pe(n).fixed?.(e, t) || null;
}
const Ia = {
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
function Aa(e, t) {
  const n = se(e), r = Vn(n);
  let o;
  try {
    o = se(t);
  } catch (c) {
    return eo(c instanceof Error ? c.message : String(c), r);
  }
  const i = Vn(o), l = (c, w) => c.lanes.length === w.lanes.length && c.lanes.every((m) => w.lanes.some((b) => b.id === m.id)), u = (c, w) => c.lanes.every((m, b) => w.lanes[b]?.id === m.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return l(n, o) ? U.keepsCards : U.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !u(n, o)) return U.keepsOrder;
  if (ue(n) && i === r && r !== "grid" && !(l(n, o) && u(n, o))) return Ho[r];
  if (ue(n) && i === r) {
    const c = xa(n, o);
    if (c) return c;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!l(n, o)) return U.releaseLanes;
    if (!u(n, o)) return U.releaseOrder;
    if (o.cards.some((c) => !n.cards.some((w) => w.id === c.id))) return U.releaseCards;
  }
  return r !== i ? "This board is a " + Ia[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? Ne().replacement(n, o) : null;
}
const Sa = ["single", "multi", "truefalse", "order", "match", "sort"], $e = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), Ca = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, K = (e) => {
  throw new Error(e);
}, bt = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : K(t), gt = (e, t) => typeof e == "string" && Ca.test(e) ? e : K(t);
function Uo(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? K(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? K("Use plain text without control characters.") : e.trim();
}
const rt = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && K(n + " does not take " + r + ".");
}, Oa = (e) => e + (e % 10 === 1 && e % 100 !== 11 ? "st" : e % 10 === 2 && e % 100 !== 12 ? "nd" : e % 10 === 3 && e % 100 !== 13 ? "rd" : "th");
function La(e, t, n) {
  const r = bt(e, "A knowledge check’s questions are an object.");
  rt(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && K("A knowledge check is for practice or graded.");
  const o = gt(r.tray, "Name the column answer chips start in.");
  t.includes(o) || K("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > $e.questions) && K("A knowledge check has 1 to " + $e.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = r.questions.map((c, w) => {
    const m = bt(c, "A question is an object.");
    rt(m, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const b = gt(m.qid, "Question IDs are short alphanumeric slugs.");
    l.has(b) && K("Each question has its own ID."), l.add(b);
    const S = Uo(m.prompt, $e.prompt, "Question " + (w + 1));
    (!Array.isArray(m.lanes) || m.lanes.length < 2 || m.lanes.length > $e.columns) && K("Question " + (w + 1) + " has 2 to " + $e.columns + " columns to answer in.");
    const T = m.lanes.map((L) => gt(L, "Name a question’s columns by their IDs."));
    new Set(T).size !== T.length && K("Question " + (w + 1) + " names each column once."), T.some((L) => !t.includes(L)) && K("Question " + (w + 1) + " names a column that is not on the board."), T.includes(o) && K("Answer chips start in " + o + ", so it is not a choice.");
    const I = { qid: b, prompt: S, lanes: T, cards: [] };
    return m.labels !== void 0 && ((!Array.isArray(m.labels) || m.labels.length !== T.length) && K("Question " + (w + 1) + " says what each of its columns says, one each."), I.labels = m.labels.map((L) => Uo(L, $e.label, "A choice"))), (!Array.isArray(m.cards) || m.cards.length < 1 || m.cards.length > $e.sortCards) && K("Question " + (w + 1) + " has 1 to " + $e.sortCards + " answer chips."), I.cards = m.cards.map((L) => {
      const C = gt(L, "Name a question’s answer chips by their IDs.");
      return n.includes(C) || K("Question " + (w + 1) + " names an answer chip that is not on the board."), i.has(C) && K("Each answer chip answers one question."), i.add(C), C;
    }), I;
  });
  return { mode: r.mode, tray: o, questions: u };
}
function Id(e, t) {
  const n = t.quiz ?? K("Make the board a knowledge check first: it needs its questions.");
  (!Array.isArray(e) || e.length < 1 || e.length > $e.questions) && K("An answer rule grades 1 to " + $e.questions + " questions.");
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  return e.map((i) => {
    const l = bt(i, "A question is an object.");
    ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs"].some((L) => L in l) && K("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), rt(l, ["qid", "type", "keyRef", "explain"], "A question");
    const u = gt(l.qid, "Question IDs are short alphanumeric slugs.");
    r.has(u) && K("The answer rule grades each question once."), r.add(u);
    const c = n.questions.find((L) => L.qid === u) ?? K("There is no question " + u + " on this board."), w = n.questions.indexOf(c) + 1;
    Sa.includes(l.type) || K("A question is single, multi, truefalse, order, match or sort.");
    const m = l.type, b = c.cards.length, S = c.lanes.length;
    (m === "single" || m === "truefalse") && b !== 1 && K("Question " + w + " takes one answer, so it has one answer chip."), m === "truefalse" && S !== 2 && K("Question " + w + " is true or false, so it has two columns."), (m === "multi" || m === "order") && b !== S && K("Question " + w + " has one answer chip for each of its " + S + " columns."), m === "match" && b > $e.matchCards && K("Question " + w + " matches 1 to " + $e.matchCards + " chips."), m === "sort" && (b < 2 || b > $e.sortCards) && K("Question " + w + " sorts 2 to " + $e.sortCards + " chips into its columns."), m !== "sort" && m !== "single" && m !== "multi" && S > 4 && K("Question " + w + " has 2 to 4 columns to answer in.");
    const T = gt(l.keyRef, "Name where a question’s answer is kept with a short slug.");
    o.has(T) && K("Each question keeps its answer under its own name."), o.add(T);
    const I = { qid: u, type: m, keyRef: T };
    return l.explain !== void 0 && (I.explain = Uo(l.explain, $e.explain, "An explanation")), I;
  });
}
function Di(e, t, n) {
  const r = bt(n, "An answer is an object."), o = (c) => typeof c == "string" && e.lanes.includes(c) ? c : K("An answer names one of the question’s own columns."), i = (c) => typeof c == "string" && e.cards.includes(c) ? c : K("An answer names the question’s own answer chips.");
  if (t === "single" || t === "truefalse")
    return rt(r, ["lane"], "This answer"), { lane: o(r.lane) };
  if (t === "multi") {
    rt(r, ["lanes"], "This answer"), (!Array.isArray(r.lanes) || r.lanes.length < 1 || r.lanes.length > e.lanes.length) && K("A choose-all answer names 1 to " + e.lanes.length + " columns.");
    const c = r.lanes.map(o);
    return new Set(c).size !== c.length && K("Name each column once."), { lanes: c };
  }
  if (t === "order") {
    rt(r, ["order"], "This answer"), (!Array.isArray(r.order) || r.order.length !== e.cards.length) && K("An order answer lists every chip once, first to last.");
    const c = r.order.map(i);
    return new Set(c).size !== c.length && K("An order answer lists every chip once, first to last."), { order: c };
  }
  if (t === "sort") {
    rt(r, ["lanes"], "This answer");
    const c = bt(r.lanes, "A sort answer puts every chip in one of the question’s columns.");
    Object.keys(c).length !== e.cards.length && K("A sort answer puts every chip in one of the question’s columns.");
    const w = {};
    for (const [m, b] of Object.entries(c)) w[i(m)] = o(b);
    return { lanes: w };
  }
  rt(r, ["pairs"], "This answer");
  const l = bt(r.pairs, "A match answer pairs every chip with a column.");
  Object.keys(l).length !== e.cards.length && K("A match answer pairs every chip with a column.");
  const u = {};
  for (const [c, w] of Object.entries(l)) u[i(c)] = o(w);
  return { pairs: u };
}
function so(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
function Ad(e, t) {
  const n = bt(t, "The answers are an object, by keyRef."), r = so(e) ?? K("This board is not a knowledge check: it has no answer rule."), o = {};
  for (const [i, l] of Object.entries(n)) {
    const u = r.questions.find((w) => w.keyRef === i) ?? K("No question on this board keeps its answer under " + i + "."), c = e.quiz.questions.find((w) => w.qid === u.qid);
    o[i] = Di(c, u.type, l);
  }
  return o;
}
function Bi(e, t) {
  const n = e.quiz ?? K("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && K("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = bt(o, "A placement is an object.");
    rt(i, ["cardId", "laneId", "index"], "A placement");
    const l = gt(i.cardId, "A placement names a chip by its ID."), u = gt(i.laneId, "A placement names a column by its ID."), c = n.questions.find((m) => m.cards.includes(l)) ?? K("That chip is not an answer on this board.");
    r.has(l) && K("Place each chip once."), r.add(l), u !== n.tray && !c.lanes.includes(u) && K("That chip answers question " + (n.questions.indexOf(c) + 1) + ": put it in one of its columns.");
    const w = i.index === void 0 ? 0 : i.index;
    return (typeof w != "number" || !Number.isInteger(w) || w < 0 || w > 24) && K("A placement’s place is a whole number from 0 to 24."), { cardId: l, laneId: u, index: w };
  });
}
function Sd(e, t) {
  const n = Bi(e, t), r = new Map(n.map((c) => [c.cardId, c])), o = e.cards.map((c) => r.has(c.id) ? { ...c, laneId: r.get(c.id).laneId } : { ...c }), i = (c, w) => r.has(c.id) ? r.get(c.id).index : 25 + w, l = o.map((c, w) => ({ card: c, i: w, r: i(c, w) })), u = e.lanes.flatMap((c) => l.filter((w) => w.card.laneId === c.id).sort((w, m) => w.r - m.r || w.i - m.i).map((w) => w.card));
  return { ...e, cards: u };
}
function Cd(e, t) {
  const n = e.quiz ?? K("This board is not a knowledge check."), r = n.questions.find((w) => w.qid === t) ?? K("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((w) => o.has(w.id)).map((w) => {
    const m = r.lanes.indexOf(w.id);
    return m >= 0 && r.labels ? { ...w, label: r.labels[m] } : { ...w };
  }), l = new Set(r.cards), u = so(e), c = e.behaviour && u ? { ...e.behaviour, rules: e.behaviour.rules.map((w) => w.id === u.id ? { ...w, questions: u.questions.filter((m) => m.qid === t) } : w) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((w) => l.has(w.id)).map((w) => ({ ...w })),
    quiz: { ...n, questions: [{ ...r }] },
    ...c && { behaviour: c }
  };
}
const Yt = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function Od(e, t, n) {
  const r = e.quiz ?? K("This board is not a knowledge check."), o = so(e) ?? K("This board is not a knowledge check: it has no answer rule."), i = Bi(e, t), l = new Map(i.filter((c) => c.laneId !== r.tray).map((c) => [c.cardId, c.laneId])), u = o.questions.map((c) => {
    const w = r.questions.find((A) => A.qid === c.qid), m = r.questions.indexOf(w) + 1, b = n[c.keyRef] ?? K("Question " + m + " has no answer kept yet. Ask an editor to set it."), S = Di(w, c.type, b), T = {};
    let I = 0, L = 1, C = "";
    const _ = w.cards.filter((A) => l.has(A));
    if (c.type === "single" || c.type === "truefalse") {
      const A = S.lane;
      for (const O of _) T[O] = l.get(O) === A;
      I = _.length && T[_[0]] ? 1 : 0, _.length || (C = "No answer yet.");
    } else if (c.type === "multi") {
      const A = new Set(S.lanes), O = new Set(_.map((D) => l.get(D)));
      L = w.lanes.length, I = w.lanes.filter((D) => O.has(D) === A.has(D)).length;
      for (const D of _) T[D] = A.has(l.get(D));
      const $ = [...A].filter((D) => !O.has(D)).length, F = [...O].filter((D) => !A.has(D)).length;
      I < L && (C = [F && Yt(F, "choice") + " should not be chosen", $ && Yt($, "more choice") + " to choose"].filter(Boolean).join(", ") + ".");
    } else if (c.type === "order") {
      const A = S.order;
      L = A.length, A.forEach((O, $) => {
        l.has(O) && (T[O] = l.get(O) === w.lanes[$], T[O] && (I += 1));
      }), I < L && (C = Yt(I, "chip") + " of " + L + " in the right place.");
    } else if (c.type === "sort") {
      const A = S.lanes;
      L = w.cards.length;
      for (const O of w.cards)
        l.has(O) && (T[O] = l.get(O) === A[O], T[O] && (I += 1));
      I < L && (C = Yt(I, "chip") + " of " + L + " sorted right.");
    } else {
      const A = S.pairs;
      L = w.cards.length;
      for (const O of w.cards)
        l.has(O) && (T[O] = l.get(O) === A[O], T[O] && (I += 1));
      I < L && (C = Yt(I, "match", "matches") + " of " + L + " right.");
    }
    const d = I === L, x = [d ? "Question " + m + ": right." : "Question " + m + ": not quite. " + C, c.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    return { qid: c.qid, type: c.type, correct: d, points: I, max: L, sentence: x, marks: T };
  });
  return { score: u.reduce((c, w) => c + w.points, 0), max: u.reduce((c, w) => c + w.max, 0), perQuestion: u };
}
function Ld(e) {
  return e.score + " of " + e.max;
}
const ai = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function Md(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? ai.right : ai.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
function Td(e) {
  return "Grades " + Yt(e.questions.length, "question") + ". The answers are kept apart from the board.";
}
function Ed(e, t, n) {
  const r = e.quiz;
  if (!r || r.mode !== "practice" || n.to === r.tray) return null;
  const o = r.questions.find((m) => m.cards.includes(n.card.id));
  if (!o) return null;
  const i = r.questions.indexOf(o) + 1, l = o.lanes.indexOf(n.to);
  if (l < 0) return { sentence: "That chip answers question " + i + ". Put it in one of its own columns." };
  const u = o.labels?.[l] ?? e.lanes.find((m) => m.id === n.to)?.label ?? Oa(l + 1), c = so(e)?.questions.find((m) => m.qid === o.qid), w = t.cards.filter((m) => m.id !== n.card.id && m.laneId === n.to && o.cards.includes(m.id));
  return c && (c.type === "order" || c.type === "single" || c.type === "truefalse") && w.length ? { sentence: u + " already holds an answer to question " + i + "." } : null;
}
const Ma = ["after-answer", "always", "host"];
function $d(e) {
  if (!Ma.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function Ta(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e, r = Object.keys(n).find((l) => l !== "counts" && l !== "viewer");
  if (r) throw new Error("A tally does not take " + r + ".");
  if (n.viewer !== void 0 && n.viewer !== "host") throw new Error("A tally’s viewer is the host or left out.");
  const o = n.viewer === "host" ? { viewer: "host" } : {};
  if (n.counts === void 0) return o;
  if (!n.counts || typeof n.counts != "object" || Array.isArray(n.counts)) throw new Error("A tally counts by column.");
  const i = {};
  for (const [l, u] of Object.entries(n.counts)) {
    if (!t.includes(l)) throw new Error("A tally counts a column that is not on the board.");
    if (typeof u != "number" || !Number.isInteger(u) || u < 0 || u > 1e9) throw new Error("A tally counts whole numbers.");
    i[l] = u;
  }
  return { ...o, counts: i };
}
function Nd(e) {
  return e.show === "always" ? "Each column shows what share of everyone chose it." : e.show === "host" ? "Only the host sees what share of everyone chose each column." : "Each column shows what share of everyone chose it, once you have answered.";
}
function Ea(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function Fi(e) {
  const t = e.quiz;
  if (!t) return !0;
  const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
  return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function $a(e) {
  const t = e.quiz?.tray, n = {};
  for (const r of e.lanes)
    r.id !== t && (n[r.id] = e.tally?.counts ? e.tally.counts[r.id] ?? 0 : e.cards.filter((o) => o.laneId === r.id).length);
  return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function Na(e, t, n) {
  const r = new Set(e.behaviour?.rules.filter((b) => b.kind === "write" && b.on).map((b) => b.card) ?? []), o = e.cards.filter((b) => b.laneId === t);
  if (r.size && o.length && o.every((b) => r.has(b.id))) return n ? "Your answer" : "";
  const i = Ea(e);
  if (!i || t === e.quiz?.tray) return null;
  const l = e.tally?.viewer === "host";
  if (i.show === "host" && !l) return null;
  if (i.show === "after-answer" && !l && !Fi(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: u, total: c } = $a(e), w = u[t] ?? 0, m = c ? Math.round(100 * w / c) : 0;
  return n ? m + " percent, " + w + " of " + c : m + "% · " + w;
}
const Pa = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), Ko = (e) => {
  const [t, n, r] = e.map(Pa);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, _a = (e, t) => {
  const [n, r] = [Ko(e), Ko(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function Hi(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; Ko(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(_a(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const li = Object.freeze({
  backgroundColor: To.sticky.style.backgroundColor,
  textColor: To.sticky.style.foregroundColor,
  borderColor: Hi(To.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), Pd = "#fffdf6", Ra = 48, Nt = 44, wt = 4, yt = 40, mr = 22, Gi = 84, di = (e) => Math.min(Nt, Math.max(mr, Math.ceil(e * 1.45) + 14)), wr = 98, Wa = 88, za = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function Ui(e, t, n, r = 228, o = mr, i = !0) {
  if (!i) {
    const m = Math.min(r, n), b = t + wr - wt - o, S = { x: e + 8, y: t + 6, width: r, height: Math.max(yt, b - wt - (t + 6)) }, T = { x: e + 8 + Math.round((r - m) / 2), y: b, width: m, height: o };
    return { label: S, counter: T, strip: { x: e + 8, y: S.y + yt + wt, width: r, height: Nt } };
  }
  const l = { x: e + 8, y: t + 6, width: r - Ra, height: yt }, u = l.y + l.height + wt, c = Math.min(Gi, n), w = { x: e + 8 + r - Nt - wt - c, y: u + (Nt - o) / 2, width: c, height: o };
  return { label: l, counter: w, strip: { x: e + 8, y: u, width: r, height: Nt } };
}
function qa(e, t, n, r = 228, o = mr, i = yt) {
  const l = Math.min(Gi, n), u = Math.max(yt, Math.min(i, wr - 6 - wt)), c = { x: e + 8, y: t + 6, width: r - l - wt, height: u }, w = { x: e + 8 + r - l, y: t + 6 + Math.max(0, Math.round((yt - o) / 2)), width: l, height: o };
  return { label: c, counter: w, strip: { x: e + 8, y: c.y + yt + wt, width: r, height: Nt } };
}
function ja(e, t, n) {
  const r = Math.max(1, Math.floor(n / (t * 0.55)));
  return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function ci(e, t, n, r) {
  for (let w = t; w > 11; w--) {
    const m = Math.max(1, Math.floor(n / (w * 0.55)));
    if (e.split(`
`).reduce((S, T) => S + Math.max(1, Math.ceil(T.length / m)), 0) * w * 1.3 <= r) return { text: e, fontSize: w };
  }
  const o = Math.min(t, 11), l = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= l) return { text: e, fontSize: o };
  const u = e.slice(0, Math.max(1, l - 1)), c = u.lastIndexOf(" ");
  return { text: (c > l / 2 ? u.slice(0, c) : u).trimEnd() + "…", fontSize: o };
}
function _d(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function Da(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), l = e.find((c) => c.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((c) => c.name === "caption-" + i) : void 0), u = l?.name.startsWith("lane-") ? e.find((c) => c.name === "caption-" + i && c.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...l && { label: r(l) }, ...u && { caption: r(u) } };
  }) };
}
const An = 5, Ki = (e) => e.points ?? 1;
function Yo(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? Ki(r) : 0), 0);
}
function Ba(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (c) => ({ laneId: c, label: e.lanes.find((w) => w.id === c)?.label ?? c, weight: Yo(e, c) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, l = i > 0 ? "for" : i < 0 ? "against" : "even", u = !r.weight && !o.weight ? "Nothing weighed yet" : l === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (l === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: l, score: i, words: u };
}
function Fa(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= An ? { label: n[1].trim(), weight: r } : { label: t };
}
const Rd = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function Wd(e) {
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
    const l = /* @__PURE__ */ new Set([i.id]);
    let u = i.after;
    for (; u !== null; ) {
      if (l.has(u) || !r.has(u) || o.includes(i.id) && !o.includes(u)) return null;
      l.add(u), u = r.get(u).after;
    }
  }
  return { kind: "moon-gallery", version: 1, panels: n, hung: o };
}
function Ha(e, t) {
  const n = e.panels.find((r) => r.id === t);
  return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function zd(e, t) {
  return Ha(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const Yi = ["firstPrint", "secondPrint", "thirdPrint"], Qi = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function qd(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const t = e;
  if (t.kind !== void 0 && t.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (t.version !== 1) throw new Error("Unknown darkroom version.");
  if (t.route !== null && t.route !== "start" && t.route !== "opener") throw new Error("Unknown return path.");
  const n = { ...Qi, route: t.route };
  for (const r of Yi) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function jd(e = new URLSearchParams()) {
  const t = { ...Qi };
  for (const r of Yi) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (t[r] = o);
  }
  const n = e.get("route");
  return (n === "start" || n === "opener") && (t.route = n), t;
}
function Dd(e) {
  const t = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + t;
}
const Pt = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), Ga = /^[A-Za-z0-9][A-Za-z0-9_:.-]{0,127}$/;
function Bd(e) {
  if (e.after !== "answer") throw new Error("A reveal shows its notes after an answer.");
  if (!Array.isArray(e.notes) || e.notes.length < 1 || e.notes.length > Pt.revealNotes)
    throw new Error("A reveal shows 1 to " + Pt.revealNotes + " notes.");
  const t = e.notes.map((n) => {
    if (typeof n != "string" || !Ga.test(n)) throw new Error("A reveal names its notes by their IDs.");
    return n;
  });
  if (new Set(t).size !== t.length) throw new Error("A reveal names each note once.");
  return { after: "answer", notes: t };
}
function Fd(e, t) {
  if (typeof e.card != "string" || !t.cards.some((r) => r.id === e.card)) throw new Error("A write rule names a card that is on the board.");
  if (t.quiz?.questions.some((r) => r.cards.includes(e.card))) throw new Error("An answer chip moves; it is not written in. Name another card.");
  const n = e.maxChars;
  if (typeof n != "number" || !Number.isInteger(n) || n < Pt.writeMin || n > Pt.writeMax)
    throw new Error("A written answer has room for " + Pt.writeMin + " to " + Pt.writeMax + " characters.");
  if (e.private !== void 0 && typeof e.private != "boolean") throw new Error("A written answer is private or not.");
  return { card: e.card, maxChars: n, private: e.private !== !1 };
}
const Ua = (e, t) => e + " " + t + (e === 1 ? "" : "s");
function Hd(e) {
  return (e.notes.length === 1 ? "One note stays hidden" : Ua(e.notes.length, "note") + " stay hidden") + " until you answer.";
}
function Gd(e, t) {
  const n = t.cards.find((o) => o.id === e.card), r = t.lanes.find((o) => o.id === n?.laneId)?.label;
  return (r ? "The card in " + r : "The card") + " is yours to write in, up to " + e.maxChars + " characters" + (e.private ? "; only you see it." : ".");
}
function ui(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function Hn(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function fi(e, t) {
  const n = String(t ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim(), r = e.private ? e.maxChars : Math.min(e.maxChars, Pt.cardLabel);
  return Array.from(n).slice(0, r).join("").trimEnd();
}
function Ka(e) {
  const t = { ...e };
  return e.xPos !== void 0 && t.x === void 0 && (t.x = e.xPos, delete t.xPos), e.yPos !== void 0 && t.y === void 0 && (t.y = e.yPos, delete t.yPos), e.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = e.foregroundColor, delete t.foregroundColor), e.shapeHint !== void 0 && t.shape === void 0 && (t.shape = Ja(e.shapeHint), delete t.shapeHint), e.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = e.svgString, delete t.svgString), e.blnStraight !== void 0 && (t.isStraightLine = e.blnStraight, delete t.blnStraight), Qa(t), t;
}
function Ya(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.width !== void 0 || t.height !== void 0;
}
function Qa(e) {
  return e && Ya(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function Po(e) {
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
function Ja(e) {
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
const Qt = {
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
}, Za = "var(--slatebox-board-font, system-ui, sans-serif)", Qo = "http://www.w3.org/2000/svg", hi = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function nt(e, t, n) {
  const r = document.createElementNS(Qo, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", hi(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", hi(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
function Jt(e, t, n, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, l = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const u = [];
  for (const c of t)
    if (c.t === "line")
      e.appendChild(nt("line", {
        x1: c.x1,
        y1: c.y1,
        x2: c.x2,
        y2: c.y2,
        "stroke-width": c.width ?? 1,
        ...c.dash ? { "stroke-dasharray": c.dash } : {}
      }, { stroke: c.color }));
    else if (c.t === "rect")
      e.appendChild(nt("rect", {
        x: c.x,
        y: c.y,
        width: Math.max(0, c.w),
        height: Math.max(0, c.h),
        rx: c.rx ?? 0,
        ...c.opacity !== void 0 ? { opacity: c.opacity } : {},
        ...c.role ? { "data-board-layer": c.role } : {}
      }, { fill: c.color }));
    else if (c.t === "text") {
      const w = nt("text", {
        x: c.x,
        y: c.y,
        "font-size": c.size ?? 13,
        "text-anchor": c.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...c.bold ? { "font-weight": 600 } : {},
        ...c.role ? { "data-board-layer": c.role } : {},
        ...c.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: c.color, ...c.halo ? { stroke: c.halo } : {} });
      w.style.setProperty("font-family", c.font ?? Za), c.lines && c.lines.length > 1 ? c.lines.forEach((m, b) => {
        const S = nt("tspan", { x: c.x, dy: b ? c.lineHeight ?? Math.round((c.size ?? 13) * 1.25) : 0 });
        S.textContent = b < c.lines.length - 1 ? m + " " : m, w.appendChild(S);
      }) : w.textContent = c.text, e.appendChild(w);
    } else {
      if (c.unlink && n) {
        const { cardId: w, waitsOn: m, label: b } = c.unlink, S = m + ">" + w, T = r?.armed === S, I = nt("path", {
          d: c.d,
          fill: "none",
          "stroke-width": c.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": S,
          "aria-label": T ? b + ". " + (c.unlink.armed ?? "Tap again to remove it") + "." : b,
          role: "button",
          tabindex: 0,
          ...T ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: T ? Qt.refuse : "transparent" });
        let L = !1;
        I.addEventListener("pointerdown", (C) => {
          C.stopPropagation(), L = C.pointerType === "touch" || C.pointerType === "pen";
        }), I.addEventListener("click", (C) => {
          if (C.stopPropagation(), L && r && r.armed !== S) {
            r.arm(S);
            return;
          }
          r?.arm(null), n(w, m);
        }), I.addEventListener("keydown", (C) => {
          C.key !== "Enter" && C.key !== " " || (C.preventDefault(), C.stopPropagation(), n(w, m));
        }), I.addEventListener("focus", () => {
          I.style.setProperty("stroke", Qt.accept), I.setAttribute("opacity", "0.35");
        }), I.addEventListener("blur", () => {
          T || (I.style.setProperty("stroke", "transparent"), I.removeAttribute("opacity"));
        }), e.appendChild(I), u.push(I);
      } else if (c.pick && o) {
        const { key: w, label: m } = c.pick, b = nt("path", {
          d: c.d,
          fill: "none",
          "stroke-width": c.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": w,
          "data-board-pick": "",
          "aria-label": m,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        b.addEventListener("pointerdown", (S) => S.stopPropagation()), b.addEventListener("click", (S) => {
          S.stopPropagation(), o(w);
        }), b.addEventListener("keydown", (S) => {
          S.key !== "Enter" && S.key !== " " || (S.preventDefault(), S.stopPropagation(), o(w));
        }), b.addEventListener("focus", () => {
          b.style.setProperty("stroke", Qt.accept), b.setAttribute("opacity", "0.35");
        }), b.addEventListener("blur", () => {
          b.style.setProperty("stroke", "transparent"), b.removeAttribute("opacity");
        }), e.appendChild(b), u.push(b);
      }
      if (e.appendChild(nt(
        "path",
        {
          d: c.d,
          fill: "none",
          "stroke-width": c.width ?? 1.5,
          "pointer-events": "none",
          ...c.dash ? { "stroke-dasharray": c.dash } : {},
          ...c.role ? { "data-board-layer": c.role } : {},
          ...c.strokeOpacity !== void 0 ? { "stroke-opacity": c.strokeOpacity } : {},
          ...c.fill ? { "stroke-linecap": "round", "stroke-linejoin": "round" } : {}
        },
        { stroke: c.color === "none" ? "transparent" : c.color, ...c.fill && c.fill !== "none" ? { fill: c.fill } : {} }
      )), c.arrow) {
        const { x: w, y: m, angle: b } = c.arrow;
        e.appendChild(nt("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${w} ${m}) rotate(${b})`, "pointer-events": "none" }, { fill: c.color }));
      }
      if (c.unlink && r?.armed === c.unlink.waitsOn + ">" + c.unlink.cardId && c.arrow) {
        const w = c.arrow.note ?? { x: c.arrow.x - 6, y: c.arrow.y - 14 }, m = nt("text", {
          x: w.x,
          y: w.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: Qt.refuse });
        m.textContent = c.unlink.armed ?? "Tap again to remove this link", e.appendChild(m);
      }
    }
  l && u.find((c) => c.getAttribute("data-board-link") === l)?.focus({ preventScroll: !0 });
}
function pi(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function Xa(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(Qo, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(Qo, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let l = !1;
  const u = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !l && i.parentNode === r && pi(i) && r.appendChild(i);
  }) : null;
  u?.observe(r, { childList: !0 });
  let c = null, w;
  const m = {
    armed: null,
    arm(S) {
      clearTimeout(w), m.armed = S, S && (w = setTimeout(() => m.arm(null), 5e3), c?.[2].announce?.(c[2].boardFocused && c[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), c && b.draw(...c);
    }
  }, b = {
    draw(S, T, I) {
      if (l || !r) return;
      c = [S, T, I];
      const { origin: L } = I, C = t(T ?? S, I, S), _ = (A) => A.t === "text" && (A.role === "clamp" || A.role === "refusal") || A.t === "rect" && !!A.role?.startsWith("grip-");
      for (const A of [o, i])
        A.setAttribute("transform", `translate(${L.x} ${L.y})`), A.toggleAttribute("data-workshop-focused", !!I.boardFocused);
      Jt(o, C.filter((A) => !_(A)), I.onUnlink, m, I.onPick), Jt(i, C.filter(_));
      const d = I.above && I.above.parentNode === r ? I.above : null, x = d ? d.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== d) && r.insertBefore(o, x === o ? o.nextSibling : x), i.firstChild && (i.parentNode !== r || pi(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      l = !0, u?.disconnect(), clearTimeout(w), o.remove(), i.remove();
    }
  };
  return b;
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
}, Gn = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, Va = (e) => e.replace(/\.$/, ""), el = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function gr(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return tl(e);
  const t = [], n = Ba(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const l = i.severity === "warn" || void 0, u = (c) => t.push(l ? { ...c, warn: l } : c);
    if (i.kind === "bin" && i.lane) u({ icon: "bin", text: Gn(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) u({ icon: "gate", text: Gn(e, i.into) + " needs " + (i.needs ?? []).map((c) => el[c] ?? c).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) u({ icon: "step", text: "One column at a time", seams: r.slice(1).map((c, w) => [r[w], c]) });
      else {
        const c = i.from, w = i.to.filter((m) => Math.abs(r.indexOf(m) - r.indexOf(c)) === 1).map((m) => [c, m]);
        u({ icon: "oneway", text: Gn(e, c) + " → " + i.to.map((m) => Gn(e, m)).join(" or ") + " only", seams: w });
      }
  }
  return t;
}
function tl(e) {
  if (!ua()) return [];
  let t;
  try {
    t = Ne().lines(e);
  } catch {
    return [];
  }
  const n = [];
  for (const r of t) {
    const o = Va(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, l = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    n.push({ icon: l, text: nl(o), ...i && { warn: i } });
  }
  return n;
}
function nl(e) {
  const t = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(t) ? "Weekends skipped" : /^A slip pushes the/i.test(t) ? "A slip pushes what waits" : / is a hard line/i.test(t) ? "Hard line" : /^Every task ends by (.*)$/i.test(t) ? t.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(t) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(t) ? "One stage at a time" : /^A won deal needs an amount$/i.test(t) ? "Won needs an amount" : t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, "") + "…" : t;
}
const kt = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function Ji(e, t, n, r, o = 12) {
  const i = o / 12, l = (c) => c.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (w, m, b) => `A${+m * i} ${+b * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (w, m, b) => `${+(t + +m * i).toFixed(1)},${+(n + +b * i).toFixed(1)}`), u = (c, w = 1.6) => ({ t: "path", d: l(c), color: r, width: w * i });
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
const yr = (e, t, n, r, o) => `M${e + o},${t} H${e + n - o} A${o},${o} 0 0 1 ${e + n},${t + o} V${t + r - o} A${o},${o} 0 0 1 ${e + n - o},${t + r} H${e + o} A${o},${o} 0 0 1 ${e},${t + r - o} V${t + o} A${o},${o} 0 0 1 ${e + o},${t} Z`;
function to(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + kt(e.text, 13 * t, n) + 10 * t);
}
function kn(e, t, n, r, o = {}) {
  const i = 24 * r, l = 10 * r, u = n.icon ? 17 * r : 0, c = o.width ?? to(n, r, o.bold), w = o.ink ?? me.chipInk, m = [{
    t: "path",
    d: yr(e, t, c, i, i / 2),
    color: n.warn ? me.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? me.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && m.push(...Ji(n.icon, e + l, t + 6 * r, w, 12 * r));
  const b = o.width !== void 0 && !n.icon;
  return m.push({
    t: "text",
    x: b ? e + c / 2 : e + l + u,
    y: t + 16.5 * r,
    text: n.text,
    color: w,
    size: 13 * r,
    role: o.role ?? "legend",
    ...b && { anchor: "middle" },
    ...o.bold && { bold: !0 }
  }), m;
}
const ol = (e, t) => Math.round(24 * t + kt(e.toUpperCase(), 13 * t, !0) * 1.22);
function mi(e, t, n, r, o = Zi) {
  return [
    { t: "path", d: yr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...Ji(e, t - 6, n - 6, o.badgeInk)
  ];
}
const Zi = {
  title: me.title,
  chip: me.chip,
  chipInk: me.chipInk,
  kicker: me.focus,
  kickerInk: me.focusInk,
  badge: me.badge,
  badgeInk: me.badgeInk,
  badgeLine: me.badgeLine
};
function Jo(e) {
  const t = e.appearance?.palette;
  if (!t) return Zi;
  const n = Ri(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const rl = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function il(e, t, n, r, o = !0) {
  const i = e.split(/\s+/).filter(Boolean), l = [];
  let u = "";
  for (const m of i) {
    const b = u ? u + " " + m : m;
    u && kt(b, t, o) > n ? (l.push(u), u = m) : u = b;
  }
  if (u && l.push(u), l.length <= r) return l;
  const c = l.slice(0, r);
  let w = c[r - 1];
  for (; w.length > 1 && kt(w + "…", t, o) > n; ) w = w.replace(/\s*\S+$/, "") || w.slice(0, -1);
  return c[r - 1] = w.replace(/[\s,.;:–-]+$/, "") + "…", c;
}
const sl = "Preview · not added yet", Sn = 6, al = 2.5, Zo = (e) => Math.round(Math.min(Sn, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, Yn = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function Xi(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(Sn, Math.max(1, n.scale ?? 1)), l = i > al ? [] : gr(e), u = 18 * i, c = 30 * i, w = (ee, re) => {
    const Ie = (n.narrow && re <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (kt(ee, 18 * re, !0) <= Ie) return ee;
    const Oe = Math.max(3, Math.floor(Ie / (18 * re * 0.58)) - 1);
    return ee.slice(0, Oe).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, m = e.callout, b = !m || !!m.text, S = Math.min(i, 1.6), T = 26 * S, I = Math.round(T * 1.24), L = 1.15 * S, C = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, _ = m ? il(m.text ?? e.title, T, C, 4) : [], d = w(e.title, i), x = Math.max(t.width, n.narrow ? 0 : Math.min(640, t.width + 120)), A = [], O = [b ? 2 + kt(w(e.title, 1), 18, !0) + 14 : 2];
  n.narrow && l.length && (O[0] = 1 / 0, O.push(2));
  for (const ee of l) {
    const re = to(ee, 1);
    let Ie = O.findIndex((Oe) => Oe + re <= x);
    Ie < 0 && (O.push(2), Ie = O.length - 1), A.push({ x: O[Ie], row: Ie, item: ee, width: re }), O[Ie] += re + 6;
  }
  const $ = A.map((ee) => ({ x: r + Math.round(ee.x * i), row: ee.row, item: ee.item, width: to(ee.item, i) })), F = !b && !$.length ? 0 : Math.max(1, ...$.map((ee) => ee.row + 1)), D = o - 14 * i - F * c, P = 24 * L, M = m ? D - (F ? 6 * i : 0) - _.length * I - 10 * S - P : D, j = m ? ol(m.kicker, L) : 0, fe = m ? r + 2 + Math.max(j, ..._.map((ee) => kt(ee, T, !0))) : r, ne = !!(n.focused || n.draft), he = n.narrow ? 8 : 16, be = ne ? { x: r - he, y: M - 18 * i, width: t.width + 2 * he, height: o + t.height + he - (M - 18 * i) } : null, J = Math.max(i, n.tagScale ?? i), X = be ? be.y - 12 * J : M, _e = Math.max(b ? r + 2 + kt(d, u, !0) : r, fe);
  return {
    k: i,
    tagK: J,
    legend: l,
    placed: $,
    rows: F,
    title: d,
    titleShown: b,
    titleY: D,
    titleSize: u,
    titleRight: _e,
    rowH: c,
    frame: be,
    top: X,
    callout: m ? { kicker: m.kicker, y: M, kickerK: L, kickerH: P, kickerWidth: j, prompt: _, promptSize: T, promptLead: I, promptScale: S } : null
  };
}
function Xo(e, t, n = {}) {
  const r = Xi(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((m) => m.x + m.width)), l = o ? o.x : 0, u = r.top, c = Math.max(o ? o.x + o.width : t.width, i), w = o ? o.y + o.height : t.height;
  return { x: l, y: u, width: c - l, height: w - u };
}
function wi(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: l, titleShown: u, titleY: c, titleSize: w, rowH: m, frame: b, callout: S } = Xi(e, t, n), T = t.x ?? 0, I = Jo(e), L = [];
  if (b) {
    const C = yr(b.x, b.y, b.width, b.height, 18);
    n.focused && L.push({ t: "path", d: C, color: me.focus, width: 12, strokeOpacity: 0.1, fill: me.focusTint, role: "focus-glow" }), L.push({
      t: "path",
      d: C,
      color: n.focused ? me.focus : me.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (S) {
    L.push(...kn(T + 2, S.y, { text: S.kicker.toUpperCase() }, S.kickerK, { fill: I.kicker, ink: I.kickerInk, bold: !0, role: "board-callout-kicker", width: S.kickerWidth }));
    const C = S.y + S.kickerH + 10 * S.promptScale + S.promptSize * 0.92;
    L.push({
      t: "text",
      x: T + 2,
      y: C,
      text: S.prompt.join(" "),
      lines: S.prompt,
      lineHeight: S.promptLead,
      color: I.title,
      size: S.promptSize,
      bold: !0,
      role: "board-callout",
      font: rl
    });
  }
  u && L.push({ t: "text", x: T + 2, y: c + 19 * r, text: l, color: I.title, size: w, bold: !0, role: "board-title" });
  for (const C of i) L.push(...kn(C.x, c + C.row * m + 2 * r, C.item, r, { fill: I.chip, ink: I.chipInk }));
  if (b) {
    const C = b.y - 12 * o;
    if (n.focused) {
      const _ = { text: "Editing" };
      L.push(...kn(b.x + 18, C, _, o, { fill: me.focus, ink: me.focusInk, bold: !0, role: "focus-tag" })), L.push(...kn(
        b.x + 18 + to(_, o, !0) + 6 * o,
        C,
        { text: "Done" },
        o,
        { fill: me.halo, ink: me.focus, line: me.focus, bold: !0, role: "focus-done" }
      ));
    } else
      L.push(...kn(b.x + 18, C, { text: sl }, o, { fill: me.previewFill, ink: me.previewInk, bold: !0, role: "draft-tag" }));
  }
  return L;
}
function gi(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((l) => l.laneId === i);
  for (const i of gr(e)) {
    const l = i.lane ? o(i.lane) : void 0;
    if (l) {
      const { label: u, strip: c } = Ui(l.x, l.y, 0);
      r.push(...mi(i.icon, u.x + Nt / 2, c.y + c.height / 2, "badge-" + i.lane, Jo(e)));
    }
    for (const [u, c] of i.seams ?? []) {
      const w = o(u), m = o(c);
      !w || !m || w.row !== m.row || r.push(...mi(i.icon, (w.x + w.width + m.x) / 2, w.y + wr + Wa / 2, "seam-" + u + ">" + c, Jo(e)));
    }
  }
  return r;
}
function ll(e) {
  const t = gr(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const Ud = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, yi = "http://www.w3.org/2000/svg";
function ki(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function dl(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(yi, "g") : null, r = typeof document < "u" ? document.createElementNS(yi, "g") : null;
  for (const m of [n, r])
    m?.setAttribute("data-board-chrome", ""), m?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const l = (m) => ({ layout: m.layout, focused: m.focused, draft: m.draft, scale: m.scale, tagScale: m.tagScale, narrow: m.narrow, places: m.places, room: m.room }), u = (m, b) => {
    const S = Xo(m.board, m.size, b);
    return { x: m.origin.x + S.x, y: m.origin.y + S.y, width: S.width, height: S.height };
  }, c = (m) => ({ ...l(m), focused: !1, draft: !1, scale: 1, tagScale: 1 }), w = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(m) {
      if (!i) return null;
      const b = Math.min(i.maxScale ?? Sn, Zo(m));
      return u(i, { ...l(i), scale: b, tagScale: i.maxScale === 1 ? 1 : Yn(m, !!(i.narrow && !i.draft), b) });
    },
    plainBox() {
      return i ? u(i, c(i)) : null;
    },
    paintPlain(m, b) {
      if (!i) return;
      const S = c(i);
      m.removeAttribute("data-workshop-focused"), Jt(m, wi(i.board, { width: i.size.width, height: i.size.height }, S)), b && (b.removeAttribute("data-workshop-focused"), Jt(b, gi(i.board, S)));
    }
  };
  return ki(e).add(w), {
    draw(m) {
      if (o || !t || !n || !r) return;
      i = m;
      const b = l(m);
      for (const I of [n, r])
        I.setAttribute("transform", `translate(${m.origin.x} ${m.origin.y})`), I.toggleAttribute("data-workshop-focused", !!m.focused), I.toggleAttribute("data-workshop-draft", !!m.draft), I.setAttribute("data-board-scope", m.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", ll(m.board)), Jt(n, wi(m.board, { width: m.size.width, height: m.size.height }, b)), Jt(r, gi(m.board, b));
      const S = n.querySelector('[data-board-layer="focus-done-box"]');
      if (S && m.onDone) {
        const I = m.onDone;
        S.setAttribute("role", "button"), S.setAttribute("tabindex", "0"), S.setAttribute("aria-label", "Done changing " + m.board.title), S.setAttribute("pointer-events", "all"), S.setAttribute("cursor", "pointer"), S.addEventListener("pointerdown", (L) => L.stopPropagation()), S.addEventListener("click", (L) => {
          L.stopPropagation(), I();
        }), S.addEventListener("keydown", (L) => {
          const C = L.key;
          C !== "Enter" && C !== " " || (L.preventDefault(), L.stopPropagation(), I());
        });
      }
      const T = m.under && m.under.parentNode === t ? m.under : null;
      T ? n.nextSibling !== T && t.insertBefore(n, T) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
    },
    pulse() {
      if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
      const m = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], b = m.length ? m : [...n.querySelectorAll('[data-board-layer="board-title"]')];
      let S = !1;
      for (const T of b)
        typeof T.animate == "function" && (T.style.setProperty("transform-box", "fill-box"), T.style.setProperty("transform-origin", "left center"), T.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), S = !0);
      return S;
    },
    destroy() {
      o = !0, ki(e).delete(w), n?.remove(), r?.remove();
    }
  };
}
const Vo = "handle-_link-", er = "handle-_route-", Cn = 40, Vi = 44;
function _o(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(Cn, Math.ceil(Vi / t)));
}
function es(e) {
  if (e.startsWith(Vo)) return { kind: "link", from: e.slice(Vo.length) };
  if (e.startsWith(er)) {
    const [t, n] = e.slice(er.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const ts = (e) => !!e.lanes[0]?.station, vt = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function kr(e) {
  const { places: t } = ot(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function bi(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, l = t.y - o, u = i ? e.width / 2 / Math.abs(i) : 1 / 0, c = l ? e.height / 2 / Math.abs(l) : 1 / 0, w = Math.min(u, c), m = Math.hypot(i, l) || 1;
  return { x: r + i * w + i / m * n, y: o + l * w + l / m * n };
}
function ns(e) {
  if (!ts(e)) return [];
  const t = kr(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const l = t.get(i);
        if (!l) continue;
        const u = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, c = { x: l.x + l.width / 2, y: l.y + l.height / 2 }, w = bi(o, c, -8), m = bi(l, u, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: w.x, y1: w.y, x2: m.x, y2: m.y });
      }
  }
  return n;
}
function cl(e, t) {
  for (const [n, r] of kr(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function os(e, t, n = Cn) {
  if (!ts(e)) return [];
  const r = kr(e), o = n / Cn, i = (u, c, w, m, b) => ({ options: {
    id: u,
    name: m,
    text: b ? "+" : "",
    xPos: t.x + c - n / 2,
    yPos: t.y + w - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: st(n, n, n / 2),
    backgroundColor: b ? "#2f5fd0" : "#fffef8",
    foregroundColor: b ? "#ffffff" : "#2f5fd0",
    borderColor: b ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), l = [];
  for (const u of e.lanes) {
    const c = r.get(u.id);
    c && l.push(i(Vo + u.id, c.x + c.width, c.y + c.height, "Draw a path from " + u.label, !0));
  }
  for (const u of ns(e))
    l.push(i(er + u.from + "~" + u.to, u.x2, u.y2, "End of the path from " + vt(e, u.from) + " to " + vt(e, u.to), !1));
  return l;
}
function ul(e, t) {
  const n = es(t);
  return n ? n.kind === "link" ? `Draw a path from ${vt(e, n.from)}: drag it onto another step.` : `End of the path from ${vt(e, n.from)} to ${vt(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function fl(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((l) => l.id === t.from);
  if (!r?.station || !e.lanes.some((l) => l.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${vt(e, n)}.` };
  const o = t.kind === "route" ? r.station.next.filter((l) => l !== t.to) : r.station.next, i = e.lanes.map((l) => l.id === r.id ? { ...l, station: { ...l.station, next: [...o, n] } } : l);
  return { next: { ...e, lanes: i } };
}
function hl(e, t) {
  const n = [], r = [];
  for (const o of t.lanes) {
    const i = e.lanes.find((u) => u.id === o.id)?.station?.next ?? [], l = o.station?.next ?? [];
    for (const u of i) l.includes(u) || n.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: u } });
    for (const u of l) i.includes(u) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: u } });
  }
  return [...n, ...r];
}
function pl(e, t) {
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? Cn, i = Math.max(24, o * Vi / Cn);
  for (const l of ns(e)) {
    const u = vt(e, l.from) + " to " + vt(e, l.to), c = `M ${l.x1} ${l.y1} L ${l.x2} ${l.y2}`, w = !r && t.picked === l.key;
    n.push(r ? { t: "path", d: c, color: "transparent", width: 3, hit: i, unlink: { cardId: l.to, waitsOn: l.from, label: "Remove the path from " + u, armed: "Tap again to remove this path" } } : { t: "path", d: c, color: w ? Qt.accept : "transparent", width: w ? 5 : 3, hit: i, pick: { key: l.key, label: "Path from " + u + (w ? ", selected" : "") } });
  }
  if (t.clamp) {
    const l = os(e, { x: 0, y: 0 }, o).find((w) => w.options.id === t.clamp.name)?.options, u = l ? l.xPos + o + 6 : 0, c = l ? l.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: u, y: c, text: t.clamp.text, color: Qt.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let rs = null;
const tr = /* @__PURE__ */ new Set();
function Kd(e) {
  rs = e;
  for (const t of tr) t();
}
const vi = "#1f7a5c", xi = "#5b9a85", Ro = "#c2410c", ml = "#a8761b", wl = {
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
}, gl = { canMove: !1, canSelect: !1 }, Wo = "A card's line joins notes and cards on its own board.", bn = /* @__PURE__ */ new WeakMap();
function yl(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function Yd(e, t, n = {}) {
  const r = Tn(n.scope);
  let o = se(t);
  const i = n.kit, l = (s) => !!ue(s) && !i;
  if (l(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const u = i?.layer(e) ?? (o.lanes[0]?.station ? Xa(e, pl) : void 0), c = n.chrome === !1 ? null : dl(e);
  let w = 1, m = 1, b = null, S = null, T = /* @__PURE__ */ new Set(), I = null, L = null;
  const C = !!n.draft, _ = !!n.still, d = Number(n.chromeMaxScale), x = _ ? 1 : Math.min(Sn, Math.max(1, Number.isFinite(d) ? d : Sn));
  let A = !!n.readOnly || C || _;
  const O = !!n.answering, $ = (s) => !!o.quiz?.questions.some((a) => a.cards.includes(s)), F = (s) => O && Hn(o).has(s), D = new Map(Object.entries(n.written ?? {}).filter(([, s]) => typeof s == "string").map(([s, a]) => [s, String(a)]));
  let P = A || l(o), M = !1;
  const j = /* @__PURE__ */ new Map(), fe = /* @__PURE__ */ new Map(), ne = /* @__PURE__ */ new Map(), he = /* @__PURE__ */ new Map(), be = /* @__PURE__ */ new Map();
  let J = null, X = null, _e = null, ee = null, re = null;
  const Ie = /* @__PURE__ */ new Map(), Oe = /* @__PURE__ */ new Map(), qt = /* @__PURE__ */ new Map();
  let oe = null, Le = null;
  function jt(s, a) {
    Le && clearTimeout(Le.timer), Le = { name: s, reason: a, timer: setTimeout(() => {
      Le = null, M || G(L ?? o);
    }, 3e3) };
  }
  let Re = Promise.resolve(), lt = null, de = Ai(n.layout), Me = de;
  const Ue = { ...n.style };
  let De = /* @__PURE__ */ new Map(), It = /* @__PURE__ */ new Set(), We = null, Te = !1, At = n.controls ?? "off", St = null, ho = null;
  const Or = () => Ht();
  tr.add(Or);
  let on = _o(1), En = null, rn = null, Ct = null, $n = !1;
  const Ee = /* @__PURE__ */ new Map();
  et(o);
  const Z = n.origin ? { x: n.origin.x, y: n.origin.y } : bl(e), Nn = r ? r + ":" : "", ze = (s) => be.get(s) ?? (Nn ? s.startsWith(Nn) ? s.slice(Nn.length) : null : s), Lr = (s) => Ae(s)?.kind === "column" && !/^column-q-/.test(ze(s) ?? ""), Ae = (s) => {
    const a = ze(s);
    return a === null ? null : yl(a);
  };
  function ve(s) {
    const a = he.get(s);
    if (a) return a;
    const f = Nn + s;
    if (j.has(f) && !be.has(f) || !e.nodes.one?.(f)) return f;
    const p = Os(f, (g) => !!e.nodes.one?.(g) || be.has(g));
    return he.set(s, p), be.set(p, s), console.warn(`WORKSHOP: the slate already has a note named "${f}". It stays the slate's own; the workshop draws its note as "${p}".`), p;
  }
  function sn(s, a = 1) {
    let f = [];
    try {
      f = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", p);
    }
    return f.length ? rd(s, f, a) : { x: s.x, y: s.y };
  }
  function Es(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", h);
    }
    const { width: f, height: p } = i ? i.places(o, de) : et(o);
    let g = 1 / 0;
    for (const h of a)
      [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.x >= Z.x + f && h.y < Z.y + p && h.y + h.height > Z.y && (g = Math.min(g, h.x - 32 - Z.x));
    return Number.isFinite(g) ? { ...s, maxWidth: g } : s;
  }
  function $s(s) {
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (f) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", f);
    }
    return a.some((f) => [f.x, f.y, f.width, f.height].every(Number.isFinite) && s.x < f.x + f.width && s.x + s.width > f.x && s.y < f.y + f.height && s.y + s.height > f.y);
  }
  function Ns(s, a) {
    const f = [...bn.get(e) ?? []].filter((k) => k !== mo);
    if (!f.length) return null;
    const { id: p, note: g } = Br(s, a), h = { id: p, options: g }, y = jo(o, s).some((k) => o.cards.some((v) => v.id !== s && (v.id === k.parentId || v.id === k.childId)));
    for (const k of f) {
      let v = null;
      try {
        v = k.verdict(h, a);
      } catch (E) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", E);
      }
      if (v) return { board: k, ...v, reason: y ? Wo : v.reason };
    }
    return null;
  }
  function Ps(s, a, f, p) {
    const { added: g, answer: h } = Rn(a, f, "", !0), y = sn(f), k = () => {
      if (!g || e.nodes.one(g.id) !== g) return;
      let v;
      try {
        v = s.take(g, p, y);
      } catch (W) {
        console.warn("WORKSHOP: another board could not take the card", W);
      }
      if (v === "taken") return;
      const E = Math.round(y.x), N = Math.round(y.y);
      g.position?.(E, N, () => e.updateSelectionResizeRotate?.(), void 0, yn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Po({ ...g.options, x: E, y: N })] });
    };
    !h || typeof h.then != "function" ? k() : h.then((v) => {
      v === !0 && !M && k();
    }, () => {
    });
  }
  const Ke = {
    governs(s) {
      if (j.get(s.id) !== s) return null;
      const a = Ae(s.id)?.kind;
      return a === "card" && O && F(Ae(s.id).key) ? { canMove: !1, canEditText: !P && !L, canConnect: !1, viewOnlyEdit: !0 } : a === "card" && O ? { canMove: !P && $(Ae(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : a === "card" ? { canMove: !P, canEditText: !P && !L && o.kind !== "release-plan", canConnect: un() } : a === "lane" ? { canMove: !1, canEditText: !P && !L && !O } : a === "handle" ? { canMove: !P && !L && !O, canEditText: !1, ...!de.narrow && { cursor: i ? "ew-resize" : "grab" }, ...de.narrow && { edgePan: !1 } } : gl;
    },
    onStart(s, a) {
      const f = Ae(s.id), p = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (f.kind === "handle") {
        const y = P || L ? null : i ? i.handleDrag(o, ze(s.id), p, de) : na(ze(s.id));
        return y ? (we(), ct(), Le && (clearTimeout(Le.timer), Le = null), I = { name: ze(s.id), follow: y, last: null }, !0) : !1;
      }
      const g = f.key;
      if (P || L || !o.cards.some((y) => y.id === g) || O && !$(g)) return !1;
      we(), ct();
      let h = null;
      try {
        h = (i?.chooser ?? n.chooseCandidate)?.(o, g, p, de) ?? null;
      } catch (y) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", y);
      }
      return J = { cardId: g, evaluate: h, grab: p, outcome: { kind: "home" } }, G(o, { skip: g }), !0;
    },
    onMove(s, a) {
      if (I) {
        I.last = I.follow(ut(a)), G(I.last.next, { grip: I.name, layout: Es(I.last.layout) }), Y(n.onPreview, I.last.next === o ? null : I.last.next);
        return;
      }
      if (!J) return;
      const f = Nr(J.cardId, a, J.evaluate);
      if (kl(f, J.outcome)) return;
      J.outcome = f;
      const p = f.kind === "candidate" ? f.next : null;
      G(p ?? o, { skip: J.cardId }), Y(n.onPreview, p);
    },
    onEnd(s, a) {
      if (I) {
        const { follow: y, name: k } = I, v = y(ut(a));
        if (I = null, Y(n.onPreview, null), v.refusal) {
          jt(k, v.refusal), G(o), e.announce?.(v.refusal), Y(n.onRefuse, { laneId: null, reason: v.refusal });
          const N = v.override && Ii(v.override.edit);
          N && pn(N, o.cards.find((W) => W.id === N)?.laneId ?? "", v.refusal, v.override);
        } else qn(v.next, {}) || G(o);
        const E = Lo(o, ze(s.id));
        return E ? { accept: !0, settle: E } : { accept: !1 };
      }
      if (!J) return { accept: !1 };
      const { cardId: f, evaluate: p } = J, g = Nr(f, a, p), h = o.cards.find((y) => y.id === f);
      if (J = null, Y(n.onPreview, null), g.kind === "candidate" && i) {
        if (!qn(g.next, { cardId: f, laneId: g.laneId }, f))
          return G(o, { skip: f }), { accept: !1 };
        g.said && (jt("card-" + f, g.said), e.announce?.(g.said));
        const y = Lo(o, ze(s.id));
        return y ? { accept: !0, settle: y } : { accept: !0 };
      }
      if (g.kind === "candidate") {
        o = g.next, G(o, { skip: f });
        const y = o.lanes.find((v) => v.id === g.laneId);
        e.announce?.(`${te(h)} moved to ${y.label}. ${pt(o, y.id)}.`), Y(n.onChange, qe(o), { cardId: f, laneId: g.laneId });
        const k = Lo(o, ze(s.id));
        return k ? { accept: !0, settle: k } : { accept: !0 };
      }
      if (g.kind === "refused") {
        const y = g.override ? g.override.to ?? i?.overrideWords?.(o, g.override.edit) : void 0;
        Js(te(h), { cardId: f, laneId: g.laneId, reason: g.reason }, y ?? (i && g.laneId === h.laneId ? "there" : void 0));
        const k = s?.id;
        k && setTimeout(() => {
          M || e.effect?.(k, "shake");
        }, 200), g.near && jt("card-" + f, g.reason), i ? g.override && pn(f, g.laneId, g.reason, g.override) : g.near || pn(f, g.laneId, g.reason);
      } else if (g.kind === "outside" && qo() && !Ze() && !O) {
        const y = Qn(o, f);
        if (!y) {
          const k = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, v = Ns(f, a);
          if (v?.reason)
            return G(o, { skip: f }), v.board.flash(v.laneId, v.reason), e.announce?.(`${te(h)} can't go in ${v.laneLabel}. ${v.reason} It stays where it was.`), Y(n.onRefuse, { cardId: f, laneId: null, reason: v.reason }), { accept: !1 };
          if (v)
            return Ps(v.board, f, k, a), { accept: !0 };
          const E = $s(k);
          return Rn(f, E ? sn(k) : k, E ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        G(o, { skip: f }), e.announce?.(y), Y(n.onRefuse, { cardId: f, laneId: null, reason: y });
      } else
        G(o, { skip: f }), g.kind === "outside" && (e.announce?.(`${te(h)} was not dropped on a lane. It stays where it was.`), Y(n.onRefuse, { cardId: f, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (I) {
        I = null, Y(n.onPreview, null), G(o);
        return;
      }
      const a = J && o.cards.find((f) => f.id === J.cardId);
      J = null, Y(n.onPreview, null), G(o, { skip: Ae(s.id)?.key }), a && e.announce?.(`Move cancelled. ${te(a)} stays where it was.`);
    },
    onTextCommit(s, a, f) {
      const p = Ae(s.id);
      if (p?.kind === "card" && F(p.key)) {
        if (P || L) return !1;
        const B = Hn(o).get(p.key), q = fi(B, a === vo(p.key, !0) ? "" : a), ie = D.get(p.key) ?? "";
        return q === ie ? (G(o), !1) : (q ? D.set(p.key, q) : D.delete(p.key), e.announce?.(q ? B.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), Y(n.onChange, qe(o), { cardId: p.key, write: { cardId: p.key, text: q } }), G(o), vo(p.key));
      }
      if (!p || P || L || O) return !1;
      const g = p.kind === "card" ? ar(o.cards.find((B) => B.id === p.key) ?? {}) : null;
      g && (a = a.split(`
`).filter((B) => B.trim() !== g).join(`
`));
      let h = a.replace(/\s+/g, " ").trim();
      const y = p.kind === "card" ? Hn(o).get(p.key) : void 0;
      y && (h = fi({ ...y, private: !1 }, h));
      const k = p.kind === "lane" ? o.lanes.find((B) => B.id === p.key)?.label : void 0;
      k && h.endsWith("…") && k !== h && k.startsWith(h.slice(0, -1).trimEnd()) && (h = k);
      const v = [], E = ue(o), N = E && p.kind === "card" ? Pe(E).renamed(o, p.key, h) : null;
      N && (h = N.label, v.push(...N.edits));
      const W = p.kind === "lane" ? { laneId: p.key, label: h } : { cardId: p.key, label: h };
      v.unshift(p.kind === "lane" ? { kind: "rename_lane", lane: { id: p.key }, label: h } : { kind: "rename_card", card: { id: p.key }, label: h });
      const Q = He(o, v);
      if ("refused" in Q) {
        const { reason: B } = Q.refused;
        return e.announce?.(`${f} keeps its name. ${B}`), Y(n.onRefuse, { ...p.kind === "lane" ? { laneId: p.key } : { cardId: p.key }, rename: W, reason: B }), !1;
      }
      if (JSON.stringify(Q.workshop) === JSON.stringify(o))
        return G(o), !1;
      const z = p.kind === "card";
      return z && e.beginHostStep?.(), o = Q.workshop, p.kind === "card" && Oe.set(p.key, h), z && e.endHostStep?.(), G(o), e.announce?.(N ? Q.report.edits.map((B) => B.said).join(" ") : `${f} renamed to ${h}.`), Y(n.onChange, qe(o), { rename: W, ...i ? { edits: v } : {} }), N ? !1 : h;
    },
    onKeyDown(s, a) {
      const f = Ae(s.id);
      if (P || L || J || I || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (ee && (ee.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== ee.key) && _r(), ee && a.key === "Escape")
        return a.preventDefault(), _r(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (ee && a.key === "Enter") {
        a.preventDefault();
        const y = ee.choices[ee.at];
        return ee = null, Y(n.onPreview, null), o = y.next, G(o), e.announce?.(y.done), Y(n.onChange, qe(o), { ...f?.kind === "card" ? { cardId: f.key } : {}, edits: y.edits }), !0;
      }
      const p = i?.keyChoices?.(o, ze(s.id), a.key);
      if (p) {
        a.preventDefault();
        const y = [], k = [];
        for (const N of typeof p == "string" ? [] : p) {
          const W = He(o, N.edits);
          "refused" in W ? k.push(`${N.said}: ${W.refused.reason}`) : y.push({ ...N, next: W.workshop, done: W.report.edits.map((Q) => Q.said).join(" ") });
        }
        if (!y.length)
          return e.announce?.(typeof p == "string" ? p : k.join(" ")), !0;
        const v = ee && ee.node === s.id ? (ee.at + 1) % y.length : 0;
        ee = { node: s.id, key: a.key.toLowerCase(), choices: y, at: v }, G(y[v].next), Y(n.onPreview, y[v].next);
        const E = y.length > 1 ? ` (${v + 1} of ${y.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${y[v].said}${E} Enter to make it, Escape to cancel.`), !0;
      }
      const g = i?.keyEdit?.(o, ze(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (g) {
        a.preventDefault();
        const y = He(o, g);
        if ("refused" in y) {
          e.announce?.(y.refused.reason), Y(n.onRefuse, { laneId: y.refused.laneId, ...f?.kind === "card" ? { cardId: f.key } : {}, reason: y.refused.reason });
          const k = g.length === 1 && y.refused.overridable ? Ii(g[0]) : null;
          k && pn(k, o.cards.find((v) => v.id === k)?.laneId ?? "", y.refused.reason, { edit: g[0] });
        } else qn(y.workshop, f?.kind === "card" ? { cardId: f.key } : {});
        return !0;
      }
      if (f?.kind !== "card") return !1;
      const h = o.cards.find((y) => y.id === f.key);
      if (!h) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), Pr(h.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && Ws())
        return a.preventDefault(), Pr(h.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (X?.cardId !== h.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: y, next: k, spot: v } = X;
        if (X = null, y === null)
          return Y(n.onPreview, null), Rn(h.id, v), !0;
        const E = o;
        o = k, G(o), dt(y), Y(n.onPreview, null);
        const N = o.lanes.find((W) => W.id === y);
        return e.announce?.(`${te(h)} moved to ${N.label}. ${pt(o, y)}.`), Y(n.onChange, qe(o), { cardId: h.id, laneId: y, ...i ? { edits: i.editsBetween(E, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), ct(), e.announce?.(`Move cancelled. ${te(h)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => j.get(a.id) === a).map((a) => a.id);
      $n = s.length === 1, j.clear(), fe.clear(), ne.clear(), Ee.clear(), he.clear(), be.clear(), J = null, X = null, G(L ?? o, { animate: !1 }), s.length === 1 && (Re = Re.then(() => {
        $n = !1;
        const a = j.get(s[0]);
        if (!M && a && !(e.getSelectedNodes?.() ?? []).length) {
          const f = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
        }
        Dt();
      }));
    }
  };
  Ke.onFreeMove = (s, a) => {
    if (!an() || s.options?.isComment) return wo();
    const f = ln(a), p = dn(s), g = cn(s), h = o.lanes.filter((v) => !g && Tt(o, v.id, p) === null).map((v) => v.id), y = f && i?.noteUnder?.(o, ut(a), de);
    y && (p.under = y), Co(p, a);
    const k = f ? g ?? Tt(o, f, p) : null;
    re && re.noteId === s.id && re.laneId === f && re.refusal === k || (re = { noteId: s.id, laneId: f, refusal: k, open: h }, Xe());
  }, Ke.onFreeDrop = (s, a, f) => {
    if (wo(), !an() || s.options?.isComment) return;
    const p = ln(a);
    if (!p) return;
    const g = dn(s), h = i?.noteUnder?.(o, ut(a), de);
    h && (g.under = h), So(g, a), Co(g, a);
    const y = o.lanes.find((v) => v.id === p), k = cn(s) ?? Tt(o, p, g);
    return k ? (we(!1), oe = { laneId: p, reason: k, timer: setTimeout(() => we(), 1500) }, Xe(), e.announce?.(`${go(g.label)} can't go in ${y.label}. ${k}`), Y(n.onRefuse, { noteId: s.id, laneId: p, reason: k }), "refused") : (bo([{ node: s, offer: g, from: f }], p), "taken");
  }, Ke.onFreeGroupDrop = (s, a, f) => {
    if (wo(), !an() || s.some((k) => k.options?.isComment)) return;
    const p = ln(a);
    if (!p) return;
    const g = o.lanes.find((k) => k.id === p), h = s.map((k) => ({ node: k, offer: So(dn(k), a) })), y = js(h, p);
    if (y) {
      we(!1), oe = { laneId: p, reason: y, timer: setTimeout(() => we(), 1500) }, Xe(), e.announce?.(`${Rr(h.map((k) => go(k.offer.label)))} can't go in ${g.label}. ${y}`);
      for (const { node: k } of h) Y(n.onRefuse, { noteId: k.id, laneId: p, reason: y });
      return "refused";
    }
    return bo(h.map((k, v) => ({ ...k, from: f?.[v] })), p), "taken";
  }, Ke.onFreeTextCommit = (s) => {
    if (!an() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, f = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, p = ln(f);
    if (!p) return;
    const g = So(dn(s), f), h = o.lanes.find((W) => W.id === p), y = cn(s) ?? Tt(o, p, g);
    if (!y) {
      bo([{ node: s, offer: g }], p);
      return;
    }
    we(!1), oe = { laneId: p, reason: y, timer: setTimeout(() => we(), 1500) }, Xe(), e.announce?.(`${go(g.label)} can't go in ${h.label}. ${y} It is beside the board.`), Y(n.onRefuse, { noteId: s.id, laneId: p, reason: y });
    const { width: k } = et(o), v = sn({ x: Z.x + k + 32, y: a.y ?? Z.y, width: a.width ?? 0, height: a.height ?? 0 }), E = Math.round(v.x), N = Math.round(v.y);
    s.position(E, N, () => e.updateSelectionResizeRotate?.(), void 0, yn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Po({ ...s.options, x: E, y: N })] });
  }, Ke.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...Ie], lines: (o.lines ?? []).map((s) => ({ ...s })) }), Ke.onUndoRestore = (s, a) => {
    if (M) return;
    const f = new Map((s?.cards ?? []).map((h) => [h.id, h])), p = new Map(s?.pairs ?? []), g = (h) => Ie.get(h) ?? p.get(h) ?? h;
    for (const h of a.added) {
      const y = g(h), k = o.cards.find((E) => E.id === y);
      if (!k || f.has(y)) continue;
      o = se({ ...o, cards: o.cards.filter((E) => E !== k), lines: Kt(o.lines, y, h) }), G(o);
      const v = Y(n.onChange, qe(o), { cardId: y, cardToNote: { noteId: h }, via: "undo" });
      e.holdTrade?.(h, v), zo(v);
    }
    for (const h of a.removed) {
      const y = g(h), k = f.get(y);
      if (!k || o.cards.some((q) => q.id === y)) continue;
      const v = (s?.lines ?? []).filter((q) => q.parentId === y || q.childId === y), E = dr(o, k), N = {
        id: y,
        label: E,
        ...k.look ? { look: k.look } : {},
        ...k.asNote ? { asNote: k.asNote } : {},
        ...v.length ? { lines: v } : {}
      }, W = [k.laneId, ...o.lanes.map((q) => q.id)].find((q) => vn(o, q, N));
      if (!W) {
        e.announce?.(`${te(k)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = Ks(vn(o, W, N), y, s?.cards ?? []), y !== h && Ie.set(h, y), G(o);
      const Q = o.cards.findIndex((q) => q.id === y), z = o.cards.slice(Q + 1).find((q) => q.laneId === W)?.id, B = Y(n.onChange, qe(o), { cardId: y, laneId: W, noteToCard: {
        noteId: h,
        label: E,
        ...k.look ? { look: k.look } : {},
        ...k.asNote ? { asNote: k.asNote } : {},
        ...z ? { before: z } : {},
        ...v.length ? { lines: Kt(v, y, h) } : {}
      }, via: "undo" });
      e.holdTrade?.(h, B), zo(B);
    }
    for (const h of f.values()) {
      const y = o.cards.find((E) => E.id === h.id);
      if (!y || y.label === h.label || Oe.get(h.id) !== y.label) continue;
      const k = [{ kind: "rename_card", card: { id: h.id }, label: h.label }], v = He(o, k);
      "refused" in v || (o = v.workshop, Oe.set(h.id, h.label), G(o), e.announce?.(`${te(y)} is called ${te(h)} again.`), Y(n.onChange, qe(o), { rename: { cardId: h.id, label: h.label }, ...i ? { edits: k } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && Us(s.lines);
  };
  let po = !1;
  Ke.onNodeAdded = (s) => {
    M || j.get(s.id) === s || (ui(o)?.notes.includes(s.id) && (Ve.delete(s.id), queueMicrotask(() => {
      M || Promise.resolve(s.ready).then(() => {
        M || Hr(Wn ?? o);
      }, () => {
      });
    })), !po && (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (po = !0, queueMicrotask(() => {
      po = !1, M || Xe();
    })));
  }, Ke.onLine = (s, a) => {
    M || queueMicrotask(() => {
      M || Hs(s, a);
    });
  };
  const _s = e.setDragPolicy(Ke), mo = {
    verdict(s, a) {
      if (!an()) return null;
      const f = ln(a);
      if (!f) return null;
      const p = dn(s), g = i?.noteUnder?.(o, ut(a), de);
      return g && (p.under = g), Co(p, a), { laneId: f, laneLabel: o.lanes.find((h) => h.id === f).label, reason: cn(s) ?? Tt(o, f, p) };
    },
    take: (s, a, f) => Ke.onFreeDrop?.(s, a, f),
    flash(s, a) {
      M || !o.lanes.some((f) => f.id === s) || (we(!1), oe = { laneId: s, reason: a, timer: setTimeout(() => we(), 1500) }, Xe());
    }
  };
  bn.has(e) || bn.set(e, /* @__PURE__ */ new Set()), bn.get(e).add(mo);
  const Rs = n.onSelect || u || n.onRuleEdit ? e.onSelectionChange?.(() => {
    Dt(), Jr(), At === "selected" && Ht();
  }) : void 0;
  let Pn = null;
  const Mr = (s) => {
    const f = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, p = f && j.has(f) ? Yr(f) : null;
    p !== Pn && (Pn = p, Jr());
  };
  u && e.element?.addEventListener?.("pointerover", Mr);
  const Tr = (s) => {
    if (X && ct(), S && !s?.target?.closest?.("[data-board-pick]") && (S = null, Be && Gt(Be), queueMicrotask(Dt)), rn = null, Ct && (clearTimeout(Ct), Ct = null), !s || M || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((h) => ve(ae.lane(h.id))));
    if ((e.getSelectedNodes?.() ?? []).some((h) => !a.has(h?.id))) return;
    const f = o.lanes.flatMap((h) => [ae.caption(h.id), ae.column(h.id)]).map((h) => j.get(ve(h))).filter(Boolean), p = f.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), f, { padding: 0 }) : null, g = p ? Ae(p.id) : null;
    g && (rn = { pointerId: s.pointerId, laneId: g.key, x: s.clientX, y: s.clientY });
  }, Er = (s) => {
    const a = rn;
    rn = null, !(!a || s.pointerId !== a.pointerId || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 6) && (Ct = setTimeout(() => {
      if (Ct = null, M || J || I || !o.lanes.some((p) => p.id === a.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const f = j.get(ve(ae.lane(a.laneId)));
      f && e.selectNodes?.([f]);
    }, 350));
  }, $r = () => {
    rn = null;
  };
  e.element?.addEventListener?.("pointerdown", Tr, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", Er, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", $r, !0), Vs(), G(o, { animate: !1 });
  function Nr(s, a, f) {
    const p = o.cards.find((N) => N.id === s);
    if (!p) return { kind: "outside" };
    if (i) {
      const N = ut(a), W = i.refusalAt(o, s, J?.grab ?? { x: 0, y: 0 }, N, de);
      if (W && !W.lands) return { kind: "refused", laneId: W.laneId, reason: W.reason, ...W.override && { override: W.override } };
      const { width: Q, height: z } = et(o), B = N.y >= 0 && N.y <= z;
      if (W?.override && B && (N.x < -40 || N.x > Q + 40)) return { kind: "refused", laneId: W.laneId, reason: W.reason, override: W.override };
      if (N.x < -40 || N.y < -40 || N.x > Q + 40 || N.y > z + 40) return { kind: "outside" };
      let q = o;
      try {
        q = f?.(N) ?? o;
      } catch (ie) {
        console.warn("WORKSHOP: the board kit's chooser threw", ie);
      }
      return JSON.stringify(q) === JSON.stringify(o) ? W ? { kind: "refused", laneId: W.laneId, reason: W.reason, near: !0, ...W.override && { override: W.override } } : { kind: "home" } : { kind: "candidate", laneId: q.cards.find((ie) => ie.id === s)?.laneId ?? p.laneId, next: q, ...W && { said: W.reason } };
    }
    const g = o.lanes.map((N) => j.get(ve(ae.column(N.id)))).filter(Boolean), h = e.hitTestNodes(a, g, { padding: 6 }), y = h ? Ae(h.id).key : null;
    if (!y) return { kind: "outside" };
    if (y === p.laneId) return { kind: "home" };
    const k = _t(o, s, y);
    if (!k) return { kind: "refused", laneId: y, reason: it(o, s, y) ?? "That move is not available." };
    if (!f) return { kind: "candidate", laneId: y, next: k };
    let v = null;
    try {
      v = f({ x: a.x - Z.x, y: a.y - Z.y });
    } catch (N) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", N), { kind: "candidate", laneId: y, next: k };
    }
    const E = v?.cards.find((N) => N.id === s)?.laneId;
    return !v || !E || E === p.laneId ? { kind: "home" } : { kind: "candidate", laneId: E, next: v };
  }
  function Ws() {
    return i ? !1 : new Set(ot(o, { layout: de }).places.map((s) => s.row)).size > 1;
  }
  function Pr(s, a, f = !1) {
    const p = o.cards.find((z) => z.id === s), g = Ci(o, s), h = X?.cardId === s && X.laneId === null ? X.side : void 0;
    if (h !== void 0) {
      if (f || a === h) return;
      const z = h > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (ct(), z.id === p.laneId) {
        dt(z.id, L ?? o), e.announce?.(`${te(p)} is back in ${z.label}.`);
        return;
      }
      if (g.includes(z)) {
        const q = _t(o, s, z.id);
        X = { cardId: s, laneId: z.id, next: q }, G(q), dt(z.id, q), Y(n.onPreview, q), e.announce?.(`${te(p)} to ${z.label}: ${pt(q, z.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const B = it(o, s, z.id) ?? "That move is not available.";
      we(), oe = { laneId: z.id, reason: B, timer: setTimeout(() => we(), 1500) }, G(L ?? o), dt(z.id, L ?? o), e.announce?.(`${te(p)} can't move to ${z.label}. ${B}`), Y(n.onRefuse, { cardId: s, laneId: z.id, reason: B });
      return;
    }
    const y = X?.cardId === s ? X.laneId : p.laneId;
    let k;
    if (f) {
      const { places: z } = ot(o, { layout: de }), B = z.find((q) => q.laneId === y);
      k = z.filter((q) => q.column === B.column && (q.row - B.row) * a > 0).sort((q, ie) => (q.row - ie.row) * a).map((q) => o.lanes.find((ie) => ie.id === q.laneId));
    } else {
      const z = o.lanes.findIndex((B) => B.id === y);
      k = a > 0 ? o.lanes.slice(z + 1) : o.lanes.slice(0, z).reverse();
    }
    const v = k[0] && !g.includes(k[0]) ? k[0] : null, E = v !== null && _e?.cardId === s && _e.laneId === v.id;
    if (_e = null, v && !E) {
      const z = it(o, s, v.id) ?? "That move is not available.", B = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: v.id } } } : void 0;
      if (!!n.confirmOverride && !P && !L && !Ze() && !O && (i ? !("refused" in He(o, [{ ...B.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : On(o, s, v.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        we(), ct(), oe = { laneId: v.id, reason: z, timer: setTimeout(() => we(), 1500) }, G(L ?? o), dt(v.id, L ?? o), e.announce?.(`${te(p)} can't move to ${v.label} by this board's rules. ${z} Move it anyway? Cancel, then press the arrow again to pass over it.`), _e = { cardId: s, laneId: v.id }, pn(s, v.id, z, B);
        return;
      }
    }
    const N = k.find((z) => g.includes(z)), W = v && N ? `${te(p)} can't go in ${v.label}: ${it(o, s, v.id) ?? "that move is not available."} ` : "";
    if (we(), !N) {
      const z = k[0];
      if (!z) {
        if (!f && qo()) {
          const q = Qn(o, s);
          if (q) {
            e.announce?.(q), Y(n.onRefuse, { cardId: s, laneId: null, reason: q });
            return;
          }
          zs(p, a);
          return;
        }
        e.announce?.(`${te(p)} has no lane to move to on that side.`);
        return;
      }
      const B = it(o, s, z.id) ?? "That move is not available.";
      oe = { laneId: z.id, reason: B, timer: setTimeout(() => we(), 1500) }, G(X?.next ?? L ?? o), dt(z.id, X?.next ?? L ?? o), e.announce?.(`${te(p)} can't move to ${z.label}. ${B}`), Y(n.onRefuse, { cardId: s, laneId: z.id, reason: B });
      return;
    }
    if (N.id === p.laneId) {
      ct(), dt(N.id, L ?? o), e.announce?.(`${te(p)} is back in ${N.label}.`);
      return;
    }
    const Q = _t(o, s, N.id);
    X = { cardId: s, laneId: N.id, next: Q }, G(Q), dt(N.id, Q), Y(n.onPreview, Q), e.announce?.(`${W}${te(p)} to ${N.label}: ${pt(Q, N.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function dt(s, a = o) {
    const f = i ? ea(a, ae.column(s)) : ot(a, { layout: de, rows: Ur() }).places.find((v) => v.laneId === s), p = e.canvas?.viewbox?.();
    if (!f || !p || !(p.width > 0) || !(p.height > 0)) return;
    const g = 16, h = (v, E, N, W) => E + g * 2 >= W || v - g < N ? v - g - N : v + E + g > N + W ? v + E + g - (N + W) : 0, y = h(Z.x + f.x, f.width, p.x, p.width), k = h(Z.y + f.y, f.height, p.y, p.height);
    (y || k) && e.panBy?.({ x: y, y: k });
  }
  function Dt() {
    if (!n.onSelect || $n) return;
    const s = M ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && j.get(s[0].id) === s[0] ? Ae(s[0].id) : null;
    S && s.some((y) => !T.has(y.id)) && (S = null, Be && Gt(Be));
    const [f, p] = S ? S.split(">") : [], g = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : f && p && !a ? { path: { from: f, to: p } } : null, h = g ? JSON.stringify(g) : null;
    h !== We && (We = h, Y(n.onSelect, g));
  }
  function _r() {
    ee && (ee = null, G(o), Y(n.onPreview, null));
  }
  function ct() {
    X && (X = null, Y(n.onPreview, null), G(L ?? o));
  }
  function zs(s, a) {
    const { width: f } = et(o), p = j.get(ve(ae.card(s.id)))?.options, g = p?.width ?? 228, h = sn({
      x: a > 0 ? Z.x + f + 32 : Z.x - g - 32,
      y: p?.y ?? Z.y,
      width: g,
      height: p?.height ?? 76
    }, a), y = Mi(o, s.id);
    X = { cardId: s.id, laneId: null, side: a, spot: h, next: o }, G(o), Y(n.onPreview, y), e.announce?.(`${te(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function Ze() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function an() {
    return !M && !P && !L && !J && !Ze() && !O && qo();
  }
  function wo() {
    re && (re = null, M || Xe());
  }
  function ln(s) {
    const a = o.lanes.map((p) => j.get(ve(ae.column(p.id)))).filter(Boolean), f = e.hitTestNodes(s, a, { padding: 6 });
    return f ? Ae(f.id)?.key ?? null : null;
  }
  function dn(s) {
    const a = s.options ?? {}, f = ls({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), p = String(a.text ?? ""), g = p.replace(/\s+/g, " ").trim(), h = {};
    p.trim() !== g && p.length <= 4e3 && (h.text = p.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (h.shape = a.shape);
    for (const k of ["width", "height"]) Number.isFinite(a[k]) && a[k] >= 10 && a[k] <= 4e3 && (h[k] = Math.round(a[k]));
    if (rr(a.image)) {
      h.image = { src: a.image };
      for (const [k, v] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[v]) && a[v] >= 1 && a[v] <= 2e4 && (h.image[k] = a[v]);
    }
    a.link?.data && Si({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (h.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const y = qs(s);
    return { id: s.id, label: g, ...f ? { look: f } : {}, ...Object.keys(h).length ? { asNote: h } : {}, ...y.length ? { lines: y } : {} };
  }
  function qs(s) {
    const a = /* @__PURE__ */ new Map(), f = (p) => typeof p == "string" && !!j.get(p) && j.get(p) === e.nodes.one(p);
    for (const p of s.relationships?.getAssociations?.() ?? [])
      (p.targetPoint || !f(p.childId)) && a.set(p.id, fn(p));
    for (const p of e.nodes?.allNodes ?? [])
      if (!(p === s || f(p.id)))
        for (const g of p.relationships?.getAssociations?.() ?? [])
          g.childId === s.id && !g.targetPoint && a.set(g.id, fn(g));
    for (const p of jo(o, s.id)) a.set(p.id, p);
    return [...a.values()];
  }
  function Rr(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function js(s, a) {
    for (const { node: h } of s) {
      const y = cn(h);
      if (y) return y;
    }
    const f = o.lanes.find((h) => h.id === a), p = xt(o, a);
    if (f.capacity !== void 0 && !f.station && p + s.length > f.capacity) {
      const h = f.capacity - p;
      return h > 0 ? `It has room for ${h} more ${h === 1 ? "card" : "cards"}.` : `It already holds ${p} of ${f.capacity} ${f.capacity === 1 ? "card" : "cards"}.`;
    }
    let g = o;
    for (const { offer: h } of s) {
      const y = Tt(g, a, h);
      if (y) return y;
      g = vn(g, a, h);
    }
    return null;
  }
  function cn(s) {
    if (s.options?.image && !rr(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !Si({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : Ds(s) ? Wo : null;
  }
  function Bt(s) {
    return !!s && j.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function Ds(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && Bt(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !Bt(a))) {
        for (const f of a.relationships?.getAssociations?.() ?? []) if (f.childId === s.id && !f.targetPoint) return !0;
      }
    return !1;
  }
  const go = (s) => s || "This note", te = (s) => s.label || "The empty card", Wr = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : wl[a] ?? "shape";
  }, yo = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, zr = (s) => {
    const a = s.flatMap((f) => {
      const p = Wr(f.asNote?.shape);
      return p ? [{ card: f, word: p }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: f } = a[0];
      return f === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${yo(f)}: drag it off the board to get its ${f} back.`;
    }
    return " " + a.map(({ card: f, word: p }) => p === "shape" ? `${te(f)} had its own shape` : `${te(f)} was ${yo(p)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, Bs = (s) => {
    const a = Wr(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${yo(a)} again.` : "";
  };
  function un() {
    return !M && !P && !L && !Ze() && !O && ql(o);
  }
  function fn(s) {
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
      const g = s[p];
      g != null && g !== "" && (a[p] = g);
    }
    for (const p of ["sourceAnchor", "targetAnchor"]) {
      const g = s[p];
      g && Number.isFinite(g.x) && Number.isFinite(g.y) && (a[p] = { x: g.x, y: g.y });
    }
    const f = s.targetPoint;
    return f && Number.isFinite(f.x) && Number.isFinite(f.y) && (a.targetPoint = { x: f.x, y: f.y }, delete a.targetAnchor), a;
  }
  function qr(s, a) {
    const f = { ...s };
    return f.showParentArrow = a.showChildArrow ?? !0, f.showChildArrow = a.showParentArrow ?? !1, delete f.sourceAnchor, delete f.targetAnchor, a.targetAnchor && (f.sourceAnchor = a.targetAnchor), a.sourceAnchor && (f.targetAnchor = a.sourceAnchor), f;
  }
  function jr(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (j.get(s.id) === s) {
      const a = Ae(s.id);
      return a?.kind === "card" && o.cards.some((f) => f.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || Bt(s) ? null : s.id;
  }
  function ko(s, a) {
    if (s.cards.some((p) => p.id === a)) {
      const p = j.get(ve(ae.card(a)));
      return p?.relationships && p.svgGroup ? p : null;
    }
    const f = e.nodes.one(a);
    return f && j.get(a) !== f && !Bt(f) && f.svgGroup ? f : null;
  }
  function Dr(s) {
    const a = [];
    for (const f of s) {
      const p = e.nodes.one(f.parentId);
      if (!p?.relationships || j.get(p.id) === p || p.relationships.hasAssociationId?.(f.id)) continue;
      if (f.targetPoint) {
        const y = p.relationships.addFloatingAssociation(f.targetPoint, gn(f));
        a.push({ type: "addRelationship", data: { ...y } });
        continue;
      }
      const g = e.nodes.one(f.childId);
      if (!g || j.get(g.id) === g) continue;
      const h = p.relationships.addAssociation(g, gn(f));
      a.push({ type: "addRelationship", data: { ...h } });
    }
    return a;
  }
  function Fs(s) {
    const a = /* @__PURE__ */ new Set();
    for (const f of s.lines ?? []) {
      if (f.targetPoint) {
        const W = ko(s, f.parentId);
        if (!W || j.get(W.id) !== W) continue;
        const Q = { ...f, parentId: W.id }, z = JSON.stringify(Q);
        a.add(f.id);
        const B = Ee.get(f.id);
        if (B && B.key === z && B.holder === W && !B.other && W.relationships.hasAssociationId?.(f.id)) continue;
        B && e.nodes.one(B.holder.id) === B.holder && B.holder.relationships?.removeAssociation?.(f.id), W.relationships.addFloatingAssociation(f.targetPoint, gn(Q)), Ee.set(f.id, { holder: W, other: null, swapped: !1, key: z });
        continue;
      }
      const p = ko(s, f.parentId), g = ko(s, f.childId);
      if (!p || !g || p === g) continue;
      const h = j.get(p.id) !== p, y = h ? g : p, k = h ? p : g, v = h ? qr({ ...f, parentId: y.id, childId: k.id }, f) : { ...f, parentId: y.id, childId: k.id }, E = JSON.stringify(v);
      a.add(f.id);
      const N = Ee.get(f.id);
      N && N.key === E && N.holder === y && N.other === k && y.relationships.hasAssociationId?.(f.id) || (N && e.nodes.one(N.holder.id) === N.holder && N.holder.relationships?.removeAssociation?.(f.id), y.relationships.addAssociation(k, gn(v)), Ee.set(f.id, { holder: y, other: k, swapped: h, key: E }));
    }
    for (const [f, p] of [...Ee])
      a.has(f) || (e.nodes.one(p.holder.id) === p.holder && p.holder.relationships?.hasAssociationId?.(f) && p.holder.relationships.removeAssociation(f), Ee.delete(f));
  }
  function _n(s) {
    const a = s.parentId ? e.nodes.one(s.parentId) : null, f = s.id ?? s.childId;
    !a?.relationships || !f || e.withPolicyAuthority(() => {
      (a.relationships.hasAssociationId?.(f) || !s.id) && a.relationships.removeAssociation(f);
    });
  }
  let hn = null;
  function Hs(s, a) {
    if (s === "addRelationship") {
      if (Ee.get(a?.id)?.holder.id === a?.parentId) return;
      const f = !!a?.targetPoint, p = e.nodes.one(a?.parentId), g = f ? null : e.nodes.one(a?.childId), h = jr(p), y = f ? null : jr(g);
      if (Bt(p)) return;
      const k = hn?.lineId === a?.id ? o.lines?.find((Q) => Q.id === a?.id) : void 0;
      k && (hn = null);
      const v = (Q) => {
        _n(a), k && G(L ?? o), e.announce?.(Q), Y(n.onRefuse, { reason: Q, laneId: null });
      };
      if (!un()) {
        _n(a), k && G(L ?? o);
        return;
      }
      if (Bt(g)) return v(Wo);
      if (!h || !y && !f) return v(k ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const E = f ? String(a.childId) : y;
      if (k) {
        const Q = o.cards.some((ie) => ie.id === h), z = !f && o.cards.some((ie) => ie.id === y);
        if (!Q && !z) return Ot({ remove: k.id });
        const B = { ...fn(a), id: k.id, parentId: h, childId: E }, q = xn(o, B);
        if (q) return v(q);
        _n(a), Ot({ set: B });
        return;
      }
      const N = vs(o, h, E, fn(a)), W = xn(o, N);
      if (W) return v(W);
      _n(a), Ot({ set: N });
      return;
    }
    if (s === "removeRelationship") {
      const f = [...Ee].find(([g, h]) => (g === a?.id || !a?.id && h.other?.id === a?.childId) && h.holder.id === a?.parentId)?.[0];
      if (!f) return;
      const p = Ee.get(f);
      if (Ee.delete(f), e.nodes.one(p.holder.id) !== p.holder || p.other && e.nodes.one(p.other.id) !== p.other || !un())
        return un() || M ? void 0 : G(L ?? o);
      hn = { lineId: f }, queueMicrotask(() => {
        M || hn?.lineId !== f || (hn = null, Ot({ remove: f }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const f of Array.isArray(a) ? a : [a]) {
        const p = [...Ee].find(([N, W]) => N === f?.associationId && W.holder.id === f?.id);
        if (!p) continue;
        const [g, h] = p, y = o.lines?.find((N) => N.id === g), k = h.holder.relationships?.getAssociations?.().find((N) => N.id === g);
        if (!y || !k) continue;
        if (!un()) {
          G(L ?? o);
          continue;
        }
        const v = fn(k), E = h.swapped ? qr({ ...v, id: y.id, parentId: y.parentId, childId: y.childId }, v) : { ...v, id: y.id, parentId: y.parentId, childId: y.childId };
        JSON.stringify(Gs(E)) !== JSON.stringify(y) && (Ee.set(g, { ...h, key: "" }), Ot({ set: E }));
      }
  }
  function Gs(s) {
    return Jn({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function Ot(s) {
    const a = o.lines?.find((k) => k.id === ("set" in s ? s.set.id : s.remove)), f = "set" in s ? Jn(o, s.set) : Ti(o, s.remove);
    if (!f || f === o) return;
    e.beginHostStep?.(), o = f, e.endHostStep?.(), G(L ?? o);
    const p = "set" in s ? s.set : a, g = [p.parentId, p.childId].map((k) => o.cards.find((v) => v.id === k)?.label ?? e.nodes.one(k)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), h = (k) => g[k] || (k === 1 && p.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${h(0)} to ${h(1)} changed.` : p.targetPoint ? `${h(0)} has a line to a point on the canvas.` : `${h(0)} is joined to ${h(1)}.` : `The line from ${h(0)} to ${h(1)} was taken away.`);
    const y = Y(n.onChange, qe(o), { line: s });
    zo(y, () => {
      if (M || o !== f) return;
      const k = a ? Jn(o, a) : "set" in s ? Ti(o, s.set.id) : null;
      k && (o = k, G(L ?? o));
    });
  }
  function Us(s) {
    const a = new Map(s.map((p) => [p.id, p])), f = new Map((o.lines ?? []).map((p) => [p.id, p]));
    for (const p of f.keys()) a.has(p) || Ot({ remove: p });
    for (const [p, g] of a)
      JSON.stringify(f.get(p)) !== JSON.stringify(g) && xn(o, g) === null && Ot({ set: g });
  }
  function bo(s, a) {
    let f = o;
    const p = /* @__PURE__ */ new Map(), g = s.map(({ node: v, offer: E, from: N }) => {
      let W = E.lines;
      for (const [B, q] of p) W = Kt(W, B, q);
      f = vn(f, a, { ...E, ...W ? { lines: W } : {} });
      const Q = f.cards[f.cards.length - 1];
      Q.id !== v.id && p.set(v.id, Q.id);
      const z = { ...v.options ?? {}, ...N ? { x: N.x, y: N.y } : {} };
      return { node: v, card: Q, kept: z, lines: Kt(W ?? [], v.id, Q.id), under: E.under, day: E.day };
    });
    e.beginHostStep?.(), o = f;
    let h = o;
    for (const { node: v, card: E } of g)
      E.id !== v.id && Ie.set(v.id, E.id), qt.set(ve(ae.card(E.id)), { x: v.options?.x ?? 0, y: v.options?.y ?? 0 }), Ft(() => e.removeNode(v.id));
    e.endHostStep?.(), G(o), Ys(ve(ae.card(g[0].card.id)));
    const y = g.length === 1 && Li(o, g[0].card) === "" && g[0].card.label ? g[0].card : null;
    y && Qs(ve(ae.card(y.id)), y.label);
    const k = o.lanes.find((v) => v.id === a);
    e.announce?.(g.length === 1 ? `${te(g[0].card)} is now a card in ${k.label}. ${pt(o, a)}.${zr([g[0].card])}` : `${Rr(g.map(({ card: v }) => te(v)))} are now cards in ${k.label}. ${pt(o, a)}.${zr(g.map(({ card: v }) => v))}`);
    for (const { node: v, card: E, kept: N, lines: W, under: Q, day: z } of g) {
      const B = { cardId: E.id, laneId: a, noteToCard: {
        noteId: v.id,
        label: dr(o, E),
        ...Q && { under: Q },
        ...z !== void 0 && { day: z },
        ...E.look ? { look: E.look } : {},
        ...E.asNote ? { asNote: E.asNote } : {},
        ...W.length ? { lines: W } : {}
      } }, q = () => {
        o !== h || !o.cards.some((ce) => ce.id === E.id) || (o = se({ ...o, cards: o.cards.filter((ce) => ce.id !== E.id), lines: Kt(o.lines, E.id, v.id) }), h = o, G(o));
      }, ie = Y(n.onChange, qe(o), B);
      e.holdTrade?.(v.id, ie), Fr(ie, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: v.id, isComment: !1 } }]);
      }, () => {
        if (!M) {
          if (q(), !e.nodes.one(N.id)) {
            e.beginHostStep?.();
            const ce = Ft(() => e.addNode({ ...N }));
            ce && (ce.announcedByCreator = !0), e.endHostStep?.();
            const ft = Kt(W, E.id, v.id).filter((pe) => !o.cards.some((ye) => ye.id === pe.parentId || ye.id === pe.childId));
            ce?.ready?.then?.(() => {
              M || Ft(() => Dr(ft));
            });
          }
          e.announce?.(`${te(E)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        M || (q(), e.keepTrade?.(v.id), e.announce?.(`Someone else put ${te(E)} on the board first.`));
      });
    }
  }
  function Br(s, a) {
    const f = o.cards.find((N) => N.id === s), p = fe.get(ve(ae.card(s))) ?? {}, g = is(f), h = e.nodes.one(g) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : g, y = (Ue.cornerRadius ?? 0) > 0, k = f.asNote, v = Li(o, f), E = {
      id: h,
      x: Math.round(a.x),
      y: Math.round(a.y),
      width: k?.width ?? p.width ?? 228,
      height: k?.height ?? p.height ?? 76,
      text: v,
      shape: k?.shape ?? (y ? "roundedrectangle" : "rectangle"),
      backgroundColor: f.look?.backgroundColor ?? p.backgroundColor,
      fontColor: f.look?.textColor ?? p.foregroundColor,
      fontSize: f.look?.fontSize ?? p.fontSize,
      borderColor: f.look?.borderColor ?? p.borderColor,
      borderWidth: f.look?.borderWidth ?? p.borderWidth,
      ...f.look?.fontFamily ?? p.fontFamily ? { fontFamily: f.look?.fontFamily ?? p.fontFamily } : {}
    };
    k?.image && Object.assign(E, {
      image: k.image.src,
      ...k.image.width ? { imageOrigWidth: k.image.width } : {},
      ...k.image.height ? { imageOrigHeight: k.image.height } : {}
    }), k?.link && (E.link = { ...k.link });
    for (const N of Object.keys(E)) E[N] === void 0 && delete E[N];
    return { id: h, note: E };
  }
  function Rn(s, a, f = "", p = !1) {
    const g = o.cards.find((pe) => pe.id === s), h = o.lanes.find((pe) => pe.id === g.laneId), y = o.cards.findIndex((pe) => pe.id === s), k = o.cards.slice(y + 1).find((pe) => pe.laneId === g.laneId)?.id, { id: v, note: E } = Br(s, a), N = g.asNote, W = jo(o, s), { leave: Q } = Fl(o, s, v), z = Mi(o, s, v);
    e.beginHostStep?.(), o = z;
    const B = o;
    v !== s ? Ie.set(v, s) : Ie.delete(v);
    const q = Ft(() => e.addNode(E));
    q && (q.announcedByCreator = !0), e.endHostStep?.(), G(o);
    const ie = Promise.resolve(q?.ready).then(() => M || !q || e.nodes.one(v) !== q ? [] : Ft(() => Dr(Q))).catch(() => []);
    q?.ready?.then?.(() => {
      if (M || e.nodes.one(v) !== q) return;
      const pe = () => e.selectNodes?.([q]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(pe) : pe();
    }), p || e.announce?.(`${te(g)} is now a note on the canvas.${f} ${h.label}: ${pt(o, h.id)}.${Bs(N?.shape)}`);
    const ce = () => {
      e.nodes.one(v) === q && (e.beginHostStep?.(), Ft(() => e.removeNode(v)), e.endHostStep?.());
    }, ft = Y(n.onChange, qe(o), { cardId: s, cardToNote: { noteId: v } });
    return e.holdTrade?.(v, ft), Fr(ft, () => {
      ie.then((pe) => {
        q && e.nodes.one(v) === q && e.sendHeld?.([{ type: "onNodeAdded", data: { id: v, nodeOptions: Po(q.options) } }, ...pe]);
      });
    }, () => {
      if (!M) {
        if (ce(), o === B && !o.cards.some((pe) => pe.id === s)) {
          const pe = {
            id: s,
            label: g.label,
            ...g.look ? { look: g.look } : {},
            ...g.asNote ? { asNote: g.asNote } : {},
            ...W.length ? { lines: W } : {}
          }, ye = vn(o, g.laneId, pe, k);
          ye && (o = ye, G(o));
        }
        e.announce?.(`${te(g)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      M || (ce(), e.keepTrade?.(v), e.announce?.(`Someone else took ${te(g)} off the lanes first.`));
    }), { added: q, answer: ft };
  }
  function Ks(s, a, f) {
    const p = f.map((v) => v.id), g = p.indexOf(a), h = s.cards.find((v) => v.id === a);
    if (g < 0 || !h) return s;
    const y = s.cards.filter((v) => v !== h), k = y.findIndex((v) => p.indexOf(v.id) > g);
    return y.splice(k < 0 ? y.length : k, 0, h), se({ ...s, cards: y });
  }
  function Ys(s) {
    Re = Re.then(() => {
      const a = j.get(s);
      if (M || !a) return;
      const f = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
    });
  }
  function Qs(s, a) {
    Re = Re.then(() => {
      const f = j.get(s);
      M || P || O || !f?.editor?.startInline || f.editor.startInline({ text: a, caret: "all" });
    });
  }
  function Ft(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function Fr(s, a, f, p) {
    if (!s || typeof s.then != "function") return a();
    const g = s.then((h) => {
      h === !0 ? a() : h === !1 ? f() : h === "taken" && p();
    }, () => f());
    e.holdUntil?.(g);
  }
  function pn(s, a, f, p) {
    if (!n.confirmOverride || P || L || Ze() || O) return;
    const g = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, h = (z, B) => {
      if (!p) {
        const ie = On(z, s, a, B);
        return ie && { next: ie };
      }
      const q = He(z, [{ ...p.edit, override: !0 }], { actor: { by: B.by, via: "chat" }, now: B.at });
      return "refused" in q ? null : { next: q.workshop, said: q.report.edits.map((ie) => ie.said).join(" ") };
    }, y = h(o, g);
    if (!y) return;
    const k = o.cards.find((z) => z.id === s), v = o.lanes.find((z) => z.id === a);
    if (!k) return;
    const E = y.next.cards.find((z) => z.id === s)?.override?.sentence ?? f, N = p?.to ?? (p && i?.overrideWords?.(o, p.edit));
    let W;
    const Q = { cardId: s, laneId: a, card: k.label, lane: v?.label ?? "", reason: E, ...N && { to: N } };
    try {
      W = n.confirmOverride(Q);
    } catch (z) {
      console.error("WORKSHOP: confirmOverride threw", z);
      return;
    }
    Promise.resolve(W).then((z) => {
      if (z !== !0 || M || P || L || Ze()) return;
      const B = o.cards.find((ce) => ce.id === s), q = B && h(o, { by: Y(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!B || !q) {
        e.announce?.(`${B ? te(B) : "That card"} can't be moved ${N ?? "to " + (v?.label ?? "there")} now.`);
        return;
      }
      o = q.next, G(o), e.announce?.(q.said ?? `${te(B)} moved to ${v?.label ?? ""} anyway. ${E}`);
      const ie = o.cards.find((ce) => ce.id === s)?.laneId ?? a;
      Y(n.onChange, qe(o), { cardId: s, laneId: ie, override: !0, reason: E, ...p && { edits: [{ ...p.edit, override: !0 }] } });
    }, () => {
    });
  }
  function Js(s, a, f) {
    we(!1), oe = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => we(), 1500) }, G(o, { skip: a.cardId });
    const p = o.lanes.find((g) => g.id === a.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${f ?? "to " + (p?.label ?? "that lane")}. ${a.reason}`), Y(n.onRefuse, a);
  }
  function we(s = !0) {
    oe && (clearTimeout(oe.timer), oe = null, s && !M && Xe());
  }
  function Xe() {
    G(J && J.outcome.kind === "candidate" ? J.outcome.next : X?.next ?? L ?? o, { skip: J?.cardId });
  }
  function vo(s, a = !1) {
    const f = o.cards.find((p) => p.id === s)?.label ?? "";
    return a ? f : D.get(s) || f;
  }
  const Ve = /* @__PURE__ */ new Map();
  function Hr(s) {
    const a = ui(s), f = new Set(M ? [] : a?.notes ?? []), p = O || P, g = Fi(s), h = [];
    for (const k of /* @__PURE__ */ new Set([...Ve.keys(), ...f])) {
      const v = e.nodes?.one?.(k);
      if (!v) {
        f.has(k) || Ve.delete(k);
        continue;
      }
      const E = f.has(k) ? p ? g ? 1 : 0 : 0.55 : 1, N = Ve.get(k) ?? 1;
      E !== N && (v.setNoteOpacity?.(E, { duration: N === 0 && E === 1 && !yn() ? 420 : 0 }), N === 0 && E === 1 && h.push(String(v.options?.text ?? "").trim())), v.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", f.has(k)), f.has(k) ? Ve.set(k, E) : Ve.delete(k);
    }
    const y = h.filter(Boolean).join(" ");
    y && e.announce?.("Revealed: " + y);
  }
  function Gr(s) {
    const a = Zr(s, Ur()), f = new Map(a.map((h) => [h.options.id, h.options]));
    if (O) for (const h of Hn(s).keys()) {
      const y = f.get(ae.card(h));
      if (!y) continue;
      const k = D.get(h);
      if (y.text = vo(h), y.textYAlign = k ? "top" : "middle", y.textXAlign = k ? "left" : "center", !k) {
        y.textOpacity = 0.62;
        continue;
      }
      delete y.textOpacity;
      const v = s.cards.find((ye) => ye.id === h), E = s.cards.filter((ye) => ye.laneId === v?.laneId), N = Math.max(13, Math.min(Number(y.fontSize) || 15, Me.writeCardHeight ? 20 : 15)), W = Number(y.width) || 0, Q = Number(y.height) || 0, z = Math.max(1, Math.floor((W - 24) / (N * 0.47))), B = k.split(/\s+/).reduce((ye, wn) => {
        const Mo = ye[ye.length - 1];
        return Mo && (Mo + " " + wn).length <= z ? ye[ye.length - 1] = Mo + " " + wn : ye.push(wn), ye;
      }, []).reduce((ye, wn) => ye + Math.max(1, Math.ceil(wn.length / z)), 0), q = Math.ceil(B * N * 1.3 + 24);
      if (y.fontSize = N, q <= Q || E[E.length - 1]?.id !== h) continue;
      const ie = (ye) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(ye ?? ""))?.[1] ?? 0);
      y.height = q, y.vectorPath && (y.vectorPath = st(W, q, ie(y.vectorPath)));
      const ce = v && f.get(ae.column(v.laneId));
      if (!ce) continue;
      const ft = Number(y.yPos) + q + 10, pe = Number(ce.yPos);
      ft > pe + Number(ce.height) && (ce.height = ft - pe, ce.vectorPath && (ce.vectorPath = st(Number(ce.width), ce.height, ie(ce.vectorPath))));
    }
    const p = (h, y, k, v = !1) => {
      const E = f.get(ae.column(h));
      E && (E.borderColor = y, E.borderWidth = k, delete E.borderStyle);
      const N = v && f.get(ae.lane(h));
      N && (N.borderColor = y, N.borderWidth = k);
    }, g = J?.cardId ?? X?.cardId;
    if (De = /* @__PURE__ */ new Map(), g) {
      const h = o.cards.find((v) => v.id === g)?.laneId, y = Ci(o, g);
      if (!i || i.laneCues)
        for (const v of y) v.id !== h && (p(v.id, xi, 2), De.set(v.id, "open"));
      if (i?.laneCues) {
        for (const v of o.lanes) if (!y.includes(v)) {
          const E = f.get(ae.column(v.id));
          E && (E.backgroundColor = "#e9e8e2"), De.set(v.id, "closed");
        }
      }
      const k = J ? J.outcome : X?.laneId ? { kind: "candidate", laneId: X.laneId } : null;
      k?.kind === "candidate" && (p(k.laneId, vi, 3, !0), De.set(k.laneId, "over")), k?.kind === "refused" && (p(k.laneId, Ro, 3), De.set(k.laneId, "refused"));
    }
    if (re && !g) {
      for (const h of re.open) h !== re.laneId && (p(h, xi, 2), De.set(h, "open"));
      re.laneId && !re.refusal && (p(re.laneId, vi, 3, !0), De.set(re.laneId, "over")), re.laneId && re.refusal && (p(re.laneId, Ro, 3), De.set(re.laneId, "refused"));
    }
    if (X?.laneId === null && X.spot) {
      const h = f.get(ae.card(X.cardId));
      h && (h.xPos = X.spot.x, h.yPos = X.spot.y);
    }
    if (oe) {
      De.set(oe.laneId, "refused"), p(oe.laneId, Ro, 3, !0);
      const h = f.get(ae.caption(oe.laneId));
      if (h && (h.text = oe.reason, h.foregroundColor = "#b42318", !i)) {
        const y = f.get(ae.column(oe.laneId));
        y && (h.xPos = y.xPos + 6, h.width = y.width - 12, h.height = 30, h.vectorPath = st(h.width, 30, 0), h.backgroundColor = "transparent");
      }
    }
    if (It = /* @__PURE__ */ new Set(), L && s === L) {
      const h = (k, v) => JSON.stringify(k) === JSON.stringify(v), y = (k) => {
        const v = f.get(k);
        v && (v.borderStyle = "dashed", v.borderColor = ml, v.borderWidth = 2, It.add(ve(k)));
      };
      for (const k of s.cards) h(k, o.cards.find((v) => v.id === k.id)) || y(ae.card(k.id));
      for (const k of s.lanes) h(k, o.lanes.find((v) => v.id === k.id)) || y(ae.lane(k.id));
    }
    for (const h of a) {
      h.options.id = ve(h.options.id);
      for (const y of h.relationships.associations)
        y.parentId = ve(y.parentId), y.childId = ve(y.childId);
    }
    return a;
  }
  function Ur() {
    return J || X ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function G(s, a = {}) {
    if (M) return;
    Me = a.layout ?? de, lt = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const f = Gr(s), p = [];
    for (const { options: h } of f) {
      const y = h.id;
      if (j.has(y)) continue;
      const k = qt.get(y);
      qt.delete(y);
      const v = k && a.animate !== !1 && !yn() ? { ...h, xPos: k.x, yPos: k.y } : h, E = e.nodes.add(Ka(v));
      j.set(y, E), fe.set(y, { ...v }), E.ready && p.push(E.ready.then(() => {
        if (j.get(y) !== E) return;
        E.applyGovernance?.(), Lr(y) && E.toBack?.(!1), Ae(y)?.kind === "handle" && E.svgGroup?.front?.();
        const N = Xr(lt?.model ?? s, y);
        N && E.svgGroup?.node?.setAttribute("aria-label", N);
      }).catch(() => {
      }));
    }
    const g = lt;
    Re = Promise.all([Re, ...p]).then(() => {
      M || lt !== g || Zs(Gr(g.model), g);
    }).catch((h) => console.warn("WORKSHOP: could not draw the workshop", h));
  }
  function Zs(s, a) {
    const f = new Set(s.map((g) => g.options.id)), p = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [h, y] of [...j]) {
        if (f.has(h)) continue;
        for (const [v, E] of [...ne])
          E.parentId !== h && E.childId !== h || (E.parent.relationships?.removeAssociation(v), ne.delete(v));
        e.deselectNode?.(y), y.editor?.cancelInline?.(), j.delete(h), fe.delete(h);
        const k = be.get(h);
        k && (be.delete(h), he.delete(k)), e.nodes.remove(h);
      }
      for (const { options: h } of s) {
        const y = h.id, k = j.get(y);
        if (!k?.svgGroup) continue;
        const v = fe.get(y) ?? {}, E = k.editor?.isInlineEditing?.();
        (h.fontSize !== v.fontSize || h.foregroundColor !== v.foregroundColor || h.fontWeight !== v.fontWeight || h.textOpacity !== v.textOpacity || h.textYAlign !== v.textYAlign || h.textXAlign !== v.textXAlign) && (k.options.fontSize = h.fontSize, k.options.fontColor = h.foregroundColor, k.options.fontWeight = h.fontWeight, h.textOpacity !== v.textOpacity && (k.options.textOpacity = h.textOpacity ?? 1), h.textYAlign !== v.textYAlign && (k.options.textYAlign = h.textYAlign), h.textXAlign !== v.textXAlign && (k.options.textXAlign = h.textXAlign ?? "center"), k.applyTextStyle?.()), (h.width !== v.width || h.height !== v.height) && (h.vectorPath ? (k.options.width = h.width, k.options.height = h.height, k.setShape?.(k.options.shape, h.vectorPath), Lr(y) && k.toBack?.(!1)) : k.setSize?.(h.width, h.height)), h.text !== v.text && !E && k.setText?.(h.text), h.backgroundColor !== v.backgroundColor && k.setColors?.(h.backgroundColor), (h.borderColor !== v.borderColor || h.borderWidth !== v.borderWidth || h.borderStyle !== v.borderStyle) && (k.options.borderColor = h.borderColor, k.options.borderWidth = h.borderWidth, k.options.borderStyle = h.borderStyle, k.applyBorder?.());
        const N = h.xPos !== v.xPos || h.yPos !== v.yPos || Math.abs((k.options.x ?? 0) - h.xPos) > 0.5 || Math.abs((k.options.y ?? 0) - h.yPos) > 0.5;
        if (y !== (a.skip && ve(ae.card(a.skip))) && y !== (a.grip && ve(a.grip)) && N) {
          const z = a.animate && !yn() ? 180 : 0, B = p.includes(k) ? () => {
            !M && j.get(y) === k && (e.getSelectedNodes?.() ?? []).includes(k) && e.updateSelectionResizeRotate?.();
          } : void 0;
          B && z && p.length === 1 && k.resizeRotate?.disable?.(), k.position(h.xPos, h.yPos, B, void 0, z);
        }
        const W = Xr(a.model, y);
        W && k.svgGroup.node.getAttribute("aria-label") !== W && k.svgGroup.node.setAttribute("aria-label", W), It.has(y) ? k.svgGroup.node.setAttribute("data-workshop-proposed", "") : k.svgGroup.node.removeAttribute("data-workshop-proposed"), k.svgGroup.node.toggleAttribute?.("data-workshop-focused", Te), k.svgGroup.node.toggleAttribute?.("data-workshop-draft", C);
        const Q = Ae(y);
        if (Q?.kind === "column") {
          const z = De.get(Q.key);
          z ? k.svgGroup.node.setAttribute("data-workshop-drop", z) : k.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        Q?.kind === "handle" && k.svgGroup.front?.(), fe.set(y, { ...h });
      }
      const g = /* @__PURE__ */ new Map();
      for (const h of s) for (const y of h.relationships.associations) g.set(y.id, y);
      for (const [h, y] of [...ne])
        g.has(h) && j.get(y.parentId) === y.parent && j.get(y.childId) === y.child || (y.parent.relationships?.removeAssociation(h), ne.delete(h));
      for (const [h, y] of g) {
        if (ne.has(h)) continue;
        const k = j.get(y.parentId), v = j.get(y.childId);
        !k?.relationships || !v?.svgGroup || (k.relationships.addAssociation(v, gn(y)), ne.set(h, { parentId: y.parentId, childId: y.childId, parent: k, child: v }));
      }
      Fs(a.model);
    }), Gt(a.model), Wn = a.model, Io(), Hr(a.model), e.notifyNodeChanged?.();
  }
  let Wn = null;
  function mn() {
    return !!Me.narrow || Me.lanesPerRow === 1;
  }
  function xo() {
    let s;
    try {
      s = od(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: Me, focused: Te, draft: C, scale: w, tagScale: m, narrow: mn(), room: s };
  }
  function Kr() {
    if (x === 1) return [1, 1];
    const s = Oo(), a = Math.min(x, Zo(s));
    return [a, Math.round(Yn(s, mn() && !C, a) * 20) / 20];
  }
  function Io() {
    if (!c || M) return;
    [w, m] = Kr();
    const s = Wn ?? o, a = i ? i.places(s, Me) : ot(s, { layout: Me }), f = i || s.lanes[0]?.station ? void 0 : a.places;
    let p = null;
    for (const y of j.values()) {
      const k = y.svgGroup?.node;
      k?.parentNode && (!p || k.compareDocumentPosition(p) & 4) && (p = k);
    }
    c.draw({
      board: s,
      scope: r,
      origin: Z,
      size: { width: a.width, height: a.height },
      ...xo(),
      places: f,
      under: p,
      maxScale: x,
      ...n.onFocusDone && { onDone: () => Y(n.onFocusDone) }
    });
    const g = i ? Da(a.parts, a.width, a.height).places : void 0;
    ho = { places: f?.map((y) => ({ ...y, ...Ts(s, y, Ue) })) ?? g, width: a.width, height: a.height }, Ht();
  }
  function Xs() {
    return (M ? [] : e.getSelectedNodes?.() ?? []).some((a) => j.get(a.id) === a);
  }
  function Ht() {
    const s = rs, a = Wn ?? o;
    if (!!!(s && ho && !M && !P && !C && !_ && !L && !O && At !== "off" && (At === "always" || Te || Xs()))) {
      St?.remove(), St = null;
      return;
    }
    let p;
    try {
      p = s.controls(a, ho, { scale: Math.min(2, w), finger: mn() });
    } catch {
      p = [];
    }
    St ? St.update(p, Z) : St = s.draw(e, r ?? "main", p, {
      origin: Z,
      announce: (g) => e.announce?.(g),
      onRuleEdit: (g, h) => {
        if (M || P || !n.onRuleEdit) return !1;
        const y = Y(n.onRuleEdit, g, h);
        return y instanceof Promise ? y.then(Boolean, () => !1) : !!y;
      }
    });
  }
  function Vs() {
    const s = e.canvas?.node, a = Kr;
    if ([w, m] = a(), x === 1 || !c || !s || typeof MutationObserver > "u") return;
    let f = null;
    const p = new MutationObserver(() => {
      f && clearTimeout(f), f = setTimeout(() => {
        f = null;
        const [g, h] = a();
        M || g === w && h === m || (w = g, m = h, Io());
      }, 120);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), b = () => {
      p.disconnect(), f && clearTimeout(f);
    };
  }
  let Be = null;
  function Yr(s) {
    const a = Ae(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, ze(s)) ?? null : null;
  }
  function Qr() {
    if (I) return i?.cardOfPart?.(o, I.name) ?? null;
    if (J) return J.cardId;
    if (Pn) return Pn;
    const s = M ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && j.get(s[0].id) === s[0] ? Yr(s[0].id) : null;
  }
  let Ao = null;
  function Jr() {
    M || !u || !Be || Qr() !== Ao && Gt(Be);
  }
  function Gt(s) {
    if (u) {
      Be = s, Ao = Qr();
      const a = o.lanes.map((g) => j.get(ve(ae.column(g.id)))?.svgGroup?.node).reduce((g, h) => h && (!g || g.compareDocumentPosition(h) & 4) ? h : g, null), f = e.canvas?.viewbox?.(), p = f && [f.x, f.y, f.width, f.height].every(Number.isFinite) ? { x: f.x - Z.x, y: f.y - Z.y, width: f.width, height: f.height } : null;
      u.draw(o, s === o ? null : s, {
        origin: Z,
        layout: Me,
        above: a,
        view: p,
        announce: (g) => e.announce?.(g),
        focus: Ao,
        boardFocused: Te,
        picked: S,
        onPick: oa,
        gripSize: on,
        clamp: I?.last?.clampedReason ? { name: I.name, text: I.last.clampedReason } : J?.outcome.kind === "candidate" && J.outcome.said ? { name: "card-" + J.cardId, text: J.outcome.said } : !I && Le ? { name: Le.name, text: Le.reason } : null,
        refused: !!I?.last?.refusal || !I && !!Le,
        onUnlink: (g, h) => {
          if (P || L || J || I || Ze()) return;
          const y = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: h }, to: { id: g } } : { kind: "unlink_tasks", card: { id: g }, waitsOn: { id: h } }, k = He(o, [y]);
          "refused" in k ? e.announce?.(k.refused.reason) : qn(k.workshop, o.lanes[0]?.station ? { laneId: h } : { cardId: g });
        }
      });
    }
  }
  function ut(s) {
    return { x: s.x - Z.x, y: s.y - Z.y };
  }
  function So(s, a) {
    const f = i?.noteDay?.(o, ut(a), Me);
    return typeof f == "number" && Number.isFinite(f) && (s.day = f), s;
  }
  function Co(s, a) {
    const f = i?.noteCell?.(o, ut(a), Me);
    return f ? s.cell = f : delete s.cell, s;
  }
  function et(s) {
    return i ? i.places(s, Me) : { ...ot(s, { layout: de }), parts: [] };
  }
  function ea(s, a) {
    const f = i.places(s, Me).parts.find((p) => p.name === a);
    return f ? { x: f.x, y: f.y, width: f.width, height: f.height } : void 0;
  }
  function Oo() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function ta() {
    En?.(), En = null, on = _o(Oo());
    const s = e.canvas?.node;
    if (!zn() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const f = () => {
      if (a = null, M || !zn()) return;
      if (I || J) {
        a = setTimeout(f, 250);
        return;
      }
      const g = _o(Oo());
      Math.abs(g - on) < 2 || (on = g, G(L ?? o));
    }, p = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(f, 200);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), En = () => {
      p.disconnect(), a && clearTimeout(a);
    };
  }
  function zn() {
    return !i && !!o.lanes[0]?.station && Te && !P && !L && !Ze();
  }
  function na(s) {
    const a = es(s);
    if (!a || !zn()) return null;
    const f = o;
    return (p) => {
      const g = cl(f, p), h = fl(f, a, a.kind === "link" && g === a.from ? null : g);
      return h.next ? { next: h.next } : { next: f, clampedReason: h.refusal, refusal: h.refusal };
    };
  }
  function oa(s) {
    if (M || Te) return;
    const a = e.getSelectedNodes?.() ?? [];
    T = new Set(a.map((h) => h.id)), S = s, a.length && e.clearSelection?.(), Be && Gt(Be), Dt();
    const [f, p] = s.split(">"), g = (h) => o.lanes.find((y) => y.id === h)?.label ?? h;
    e.announce?.(`Path from ${g(f)} to ${g(p)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function Zr(s, a) {
    if (!i) {
      const f = nd(s, { native: !0, origin: Z, rows: a, layout: de, style: Ue }).nodes;
      return zn() ? [...f, ...os(o, Z, on)] : f;
    }
    return i.notes(s, Me, Z, Ue);
  }
  function qn(s, a, f) {
    const p = i ? i.editsBetween(o, s) : hl(o, s);
    if (!p.length) return !1;
    const g = He(o, p);
    return "refused" in g ? (e.announce?.(g.refused.reason), Y(n.onRefuse, { ...a, laneId: g.refused.laneId, reason: g.refused.reason }), !1) : (o = g.workshop, G(o, { skip: f }), e.announce?.(g.report.edits.map((h) => h.said).join(" ")), Y(n.onChange, qe(o), { ...a, edits: p }), !0);
  }
  function Xr(s, a) {
    const f = Ae(a);
    if (f?.kind === "lane" || f?.kind === "caption") {
      if (f.kind === "caption" && s.lanes.some((g) => g.station)) return null;
      const p = s.lanes.find((g) => g.id === f.key);
      return p ? `${p.label}, ${pt(s, p.id)}` : null;
    }
    if (f?.kind === "card") {
      const p = s.cards.find((h) => h.id === f.key), g = p && s.lanes.find((h) => h.id === p.laneId);
      return p && g ? `${p.label || "Empty card"}, in ${g.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return f?.kind === "handle" ? i ? i.label?.(s, ze(a)) ?? null : ul(s, ze(a)) : null;
  }
  function Lo(s, a) {
    const f = Zr(s).find((p) => p.options.id === a)?.options;
    return f ? { x: f.xPos, y: f.yPos } : null;
  }
  function Lt() {
    (J || I) && e.cancelGovernedDrag?.("host"), J = null, I = null, X && (X = null, Y(n.onPreview, null)), we(!1);
  }
  return {
    toCanvas(s) {
      if (M || P || Ze() || O) return "This workshop is view-only here.";
      if (!o.cards.some((h) => h.id === s)) return "That card is no longer on the board.";
      const a = Qn(o, s);
      if (a) return a;
      X && ct(), L && (Lt(), L = null, G(o), e.refreshGovernance?.());
      const { width: f } = et(o), p = j.get(ve(ae.card(s)))?.options, g = o.cards.find((h) => h.id === s);
      return Rn(s, sn({
        x: Z.x + f + 32,
        y: p?.y ?? Z.y,
        width: g?.asNote?.width ?? p?.width ?? 228,
        height: g?.asNote?.height ?? p?.height ?? 76
      })), null;
    },
    get value() {
      return o;
    },
    get origin() {
      return { ...Z };
    },
    get layout() {
      return { ...de };
    },
    get bounds() {
      const { width: s, height: a } = et(o);
      return { x: Z.x, y: Z.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = et(o);
      if (!c) return { x: Z.x, y: Z.y, width: s, height: a };
      const f = Xo(o, { width: s, height: a }, { ...xo(), scale: 1, tagScale: Yn(1, mn() && !C) });
      return { x: Z.x + f.x, y: Z.y + f.y, width: f.width, height: f.height };
    },
    frameAt(s) {
      const { width: a, height: f } = et(o);
      if (!c) return { x: Z.x, y: Z.y, width: a, height: f };
      const p = Math.min(x, Zo(s)), g = Xo(o, { width: a, height: f }, { ...xo(), scale: p, tagScale: x === 1 ? 1 : Math.round(Yn(s, mn() && !C, p) * 20) / 20 });
      return { x: Z.x + g.x, y: Z.y + g.y, width: g.width, height: g.height };
    },
    get focused() {
      return Te;
    },
    setFocused(s) {
      if (M) return;
      const a = Te;
      Te = !!s;
      for (const f of j.values()) f.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", Te);
      a !== Te && (S && (S = null, queueMicrotask(Dt)), !i && o.lanes[0]?.station ? (Lt(), ta(), G(L ?? o)) : Be && Gt(Be), Io());
    },
    pulse() {
      return !M && !!c?.pulse();
    },
    get written() {
      return Object.fromEntries(D);
    },
    setControls(s) {
      M || (At = s === "always" || s === "selected" ? s : "off", Ht());
    },
    setLayout(s) {
      if (M) throw new Error("This workshop has been detached.");
      const a = Ai(s);
      i ? i.places(o, a) : ot(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(de) && (Lt(), de = a, G(L ?? o));
    },
    whenDrawn: () => Re,
    update(s) {
      if (M) throw new Error("This workshop has been detached.");
      const a = se(s);
      Lt(), o = a;
      const f = P;
      P = A || l(o), G(L ?? o), P !== f && e.refreshGovernance?.();
    },
    preview(s) {
      if (M) throw new Error("This workshop has been detached.");
      const a = s ? se(s) : null;
      Lt(), L = a, Ht(), G(L ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const f = o.lanes.find((p) => p.id === s);
      M || !f || (we(!1), oe = { laneId: s, reason: a, timer: setTimeout(() => we(), 1500) }, Xe(), e.announce?.(`${f.label}: ${a}`));
    },
    setReadOnly(s) {
      A = !!s;
      const a = A || l(o);
      M || P === a || (Lt(), P = a, Ht(), G(L ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!M) {
        Lt(), M = !0, bn.get(e)?.delete(mo), En?.(), b?.(), c?.destroy(), tr.delete(Or), St?.remove(), St = null, Le && clearTimeout(Le.timer), e.element?.removeEventListener?.("pointerdown", Tr, !0), Ct && clearTimeout(Ct), e.element?.ownerDocument?.removeEventListener?.("pointerup", Er, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", $r, !0), Rs?.();
        for (const [s, a] of Ve) a !== 1 && e.nodes?.one?.(s)?.setNoteOpacity?.(1, { duration: 0 });
        for (const s of Ve.keys()) e.nodes?.one?.(s)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        Ve.clear(), u && e.element?.removeEventListener?.("pointerover", Mr), e.withPolicyAuthority(() => {
          for (const [s, a] of Ee) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
          for (const [s, a] of ne) a.parent.relationships?.removeAssociation(s);
          for (const [s, a] of j)
            e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
        }), ne.clear(), Ee.clear(), j.clear(), fe.clear(), he.clear(), be.clear(), _s(), u?.destroy(), $n = !1, Dt(), e.notifyNodeChanged?.();
      }
    }
  };
}
function qe(e) {
  if (!e.tally) return e;
  const { tally: t, ...n } = e;
  return n;
}
function Y(e, ...t) {
  try {
    return e?.(...t);
  } catch (n) {
    console.error("WORKSHOP: a host callback threw", n);
    return;
  }
}
function zo(e, t, n) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && t?.();
  }, () => {
  });
}
function Ii(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function kl(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function Ai(e) {
  const t = {};
  return e?.lanesPerRow !== void 0 && (t.lanesPerRow = e.lanesPerRow), e?.narrow && (t.narrow = !0), e?.width !== void 0 && (t.width = e.width), e?.laneWidth !== void 0 && (t.laneWidth = e.laneWidth), e?.writeCardHeight !== void 0 && (t.writeCardHeight = e.writeCardHeight), t;
}
function bl(e) {
  const t = e.nodes?.allNodes ?? [];
  if (!t.length) return { x: 40, y: 40 };
  let n = -1 / 0, r = 1 / 0;
  for (const o of t)
    n = Math.max(n, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(n + 80), y: Math.round(r) };
}
function vl(e) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s callout is an object.");
  const t = e, n = Object.keys(t).find((i) => i !== "kicker" && i !== "text");
  if (n) throw new Error("A board’s callout does not take " + n + ".");
  const r = (i, l, u) => {
    if (typeof i != "string" || !i.trim() || i.trim().length > l || /[\u0000-\u0008\u000b-\u001f\u007f]/.test(i)) throw new Error(u + " has 1 to " + l + " characters of plain text.");
    return i.replace(/\s+/g, " ").trim();
  }, o = { kicker: r(t.kicker, 24, "A callout’s kicker") };
  return t.text !== void 0 && (o.text = r(t.text, 300, "A callout’s prompt")), o;
}
const xl = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"];
function ue(e) {
  return xl.includes(e.kind) ? e.kind : void 0;
}
function Ce(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Ge(e, t = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > t)
    throw new Error(`Labels must contain 1 to ${t} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function Il(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const t = ao(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function ao(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function Un(e) {
  const t = ue(e);
  return t ? Pe(t).cards[0] : cs;
}
const lo = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function nr(e) {
  if (typeof e != "string" || !lo.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function is(e) {
  return e.noteId ?? e.id;
}
function co(e) {
  const t = ao(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function ss(e) {
  const t = Ce(e);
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
const as = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, Al = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function or(e) {
  const t = Ce(e), n = {}, r = (i) => {
    if (typeof i != "string" || !as.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, l, u) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < l || i > u) throw new Error("A card size is out of range.");
    return i;
  };
  if (t.backgroundColor !== void 0 && (n.backgroundColor = r(t.backgroundColor)), t.textColor !== void 0 && (n.textColor = r(t.textColor)), t.borderColor !== void 0 && (n.borderColor = r(t.borderColor)), t.fontFamily !== void 0) {
    if (typeof t.fontFamily != "string" || !Al.test(t.fontFamily)) throw new Error("Use a plain type family for a card.");
    n.fontFamily = t.fontFamily;
  }
  return t.fontSize !== void 0 && (n.fontSize = o(t.fontSize, 6, 200)), t.borderWidth !== void 0 && (n.borderWidth = o(t.borderWidth, 0, 20)), Object.keys(n).length ? n : void 0;
}
function ls(e) {
  const t = {};
  for (const [n, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        or({ [n]: r }) && (t[n] = r);
      } catch {
      }
  return or(t);
}
function rr(e) {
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
function Si(e) {
  try {
    return !!no({ link: e });
  } catch {
    return !1;
  }
}
function no(e) {
  const t = Ce(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = Ce(t.image);
    if (!rr(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
    const r = Ce(t.link), o = r.data;
    if (!(typeof o == "string" ? o.length <= 2048 : !!o && typeof o == "object" && !Array.isArray(o) && JSON.stringify(o).length <= 2048 && Object.values(o).every((l) => typeof l == "string")) || r.type !== void 0 && (typeof r.type != "string" || !/^[A-Za-z]{1,40}$/.test(r.type)) || r.show !== void 0 && typeof r.show != "boolean") throw new Error("A card keeps a link as a note does.");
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
const en = 96, Sl = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, Cl = ["solid", "dashed", "dotted"], Ol = 1e7;
function tn(e) {
  const t = Ce(e);
  if (typeof t.id != "string" || !Sl.test(t.id)) throw new Error("A line needs a short id.");
  const n = { id: t.id, parentId: nr(t.parentId), childId: nr(t.childId) };
  if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, l) => {
    const u = t[o];
    if (u != null) {
      if (typeof u != "number" || !Number.isFinite(u) || u < i || u > l) throw new Error("A line's look is out of range.");
      n[o] = u;
    }
  };
  if (t.lineColor !== void 0 && t.lineColor !== null) {
    if (typeof t.lineColor != "string" || !as.test(t.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    n.lineColor = t.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), t.lineDash !== void 0 && t.lineDash !== null) {
    if (!Cl.includes(t.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = Ce(t.targetPoint), i = (l) => typeof l == "number" && Number.isFinite(l) && Math.abs(l) <= Ol;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((l) => l !== "x" && l !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const l = Ce(i), u = (c) => typeof c == "number" && Number.isFinite(c) && c >= 0 && c <= 1;
    if (!u(l.x) || !u(l.y) || Object.keys(l).some((c) => c !== "x" && c !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: l.x, y: l.y };
  }
  return n;
}
function Ll(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(tn).map((r) => ds(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (mt(n.map((r) => r.id), "line ID"), n.length > en) throw new Error(`A workshop holds up to ${en} lines.`);
  return n;
}
function ds(e, t) {
  if (!e.targetPoint || !t.has(e.childId)) return e;
  const { targetPoint: n, ...r } = e;
  return r;
}
function mt(e, t) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${t}.`);
}
function br({ lanes: e, presentationOrder: t }) {
  if (t === void 0) return e.slice();
  if (!Array.isArray(t) || t.length !== e.length || new Set(t).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(t, (n) => {
    const r = e.find((o) => o.id === n);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function Ml(e) {
  return (e.signals ?? []).map((t) => {
    const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
    return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
  });
}
const Xt = (e) => "lane-" + e, at = (e) => "card-" + e, oo = (e) => "image-" + e;
function Qd(e, t = {}) {
  const n = Ml(e), r = ae.of(t.scope);
  return br(e).map((o) => {
    const i = e.cards.filter((c) => c.laneId === o.id), l = n.filter((c) => c.laneId === o.id), u = [r.lane(o.id)];
    return o.station?.image && u.push(r.image(o.id)), { lane: o, cards: i, signals: l, nodeIds: [...u, ...i.map((c) => r.card(c.id))] };
  });
}
const vr = 5, cs = 24, ir = 3;
function Tl(e, t, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (l, u) => typeof l == "string" && l.trim().length > 0 && l.length <= u && !/[\u0000-\u001f\u007f<>]/.test(l), i = r.was === void 0 ? void 0 : El(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !t.includes(r.from) || r.from === n && !i || Object.keys(r).some((l) => !["by", "at", "sentence", "from", "was"].includes(l)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function El(e) {
  const t = () => new Error("A move made anyway says what it changed as it was before.");
  if (!e || typeof e != "object" || Array.isArray(e)) throw t();
  const n = e, r = Object.keys(n);
  if (!r.length || r.some((i) => !["lag", "duration", "parentId"].includes(i))) throw t();
  const o = {};
  for (const i of ["lag", "duration"]) {
    if (n[i] === void 0) continue;
    const l = n[i];
    if (typeof l != "number" || !Number.isInteger(l) || Math.abs(l) > 1e3) throw t();
    o[i] = l;
  }
  if (n.parentId !== void 0) {
    if (n.parentId !== null && (typeof n.parentId != "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(n.parentId))) throw t();
    o.parentId = n.parentId;
  }
  return o;
}
function se(e) {
  const t = Ce(e);
  if (t.version !== 1) throw new Error("Unsupported workshop version.");
  if (t.kind !== void 0 && t.kind !== "release-plan" && !ue(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = ue(t), o = r ? Pe(r) : void 0, i = { id: Fe }, l = Ge(t.title, 120), u = t.quiz !== void 0 && t.quiz !== null, c = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((C) => C?.kind === "write");
  if (!Array.isArray(t.lanes) || t.lanes.length < (c ? 1 : 2) || t.lanes.length > vr + (u ? 1 : 0))
    throw new Error(u ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const w = o?.cards ?? [cs, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > w[0]) throw new Error(w[1]);
  const m = t.lanes.map((C) => {
    const _ = Ce(C), d = { id: Fe(_.id), label: Ge(_.label) };
    if (_.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (_.capacity !== void 0) {
      const x = n ? 576 : 24;
      if (typeof _.capacity != "number" || !Number.isInteger(_.capacity) || _.capacity < 1 || _.capacity > x)
        throw new Error(`Lane capacity must be a whole number from 1 to ${x}.`);
      d.capacity = _.capacity;
    }
    if (o?.readLane?.(_, d, i), _.station !== void 0) {
      const x = Ce(_.station), A = ($) => {
        if (typeof $ != "number" || !Number.isInteger($) || $ < 0 || $ >= ir)
          throw new Error("Use map coordinates from 0 to 2.");
        return $;
      };
      if (!Array.isArray(x.next) || x.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const O = x.next.map(Fe);
      mt(O, "onward stop"), d.station = { column: A(x.column), row: A(x.row), next: O, outcome: Ge(x.outcome, 160) }, x.image !== void 0 && (d.station.image = ss(x.image));
    }
    return d;
  }), b = m.map((C) => C.id);
  mt(b, "lane ID");
  const S = t.weigh === void 0 ? void 0 : $l(t.weigh, b, !!(n || r || t.experience !== void 0 || m.some((C) => C.station)));
  if (r && m.some((C) => C.station)) throw new Error("A business board has no map stations.");
  if ((n || m.some((C) => C.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (m.some((C) => C.station) && t.cards.every((C) => C?.free === !0))
    throw new Error("A map needs at least one token.");
  if (m.some((C) => C.station)) {
    if (!m.every((C) => C.station)) throw new Error("Give every station on the map a position.");
    mt(m.map((C) => C.station.column + "," + C.station.row), "map position");
    for (const C of m)
      if (C.station.next.some((_) => _ === C.id || !b.includes(_))) throw new Error("Connect each stop to another station on this map.");
  }
  const T = t.cards.map((C) => {
    const _ = Ce(C), d = { id: Fe(_.id), label: r ? Ge(_.label) : Il(_.label), laneId: Fe(_.laneId) };
    if (!b.includes(d.laneId)) throw new Error("Card refers to an unknown lane.");
    if (_.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      d.override = Tl(_.override, b, d.laneId);
    }
    if (_.allowedLaneIds !== void 0) {
      if (!Array.isArray(_.allowedLaneIds) || _.allowedLaneIds.length > m.length) throw new Error("Invalid allowed lanes.");
      if (d.allowedLaneIds = _.allowedLaneIds.map(Fe), mt(d.allowedLaneIds, "allowed lane"), !d.allowedLaneIds.includes(d.laneId) && !d.override || !d.allowedLaneIds.every((x) => b.includes(x)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (_.look !== void 0) {
      const x = or(_.look);
      x && (d.look = x);
    }
    if (_.asNote !== void 0) {
      const x = no(_.asNote);
      x && (d.asNote = x);
    }
    if (_.noteId !== void 0 && _.noteId !== d.id && (d.noteId = nr(_.noteId)), _.free !== void 0) {
      if (_.free !== !0 || !m.some((x) => x.station)) throw new Error("Only a map’s cards can be free of its paths.");
      d.free = !0;
    }
    if (o?.readCard(_, d, i), S && _.points !== void 0 && (d.points = Nl(_.points)), n) {
      if (typeof _.points != "number" || !Number.isInteger(_.points) || _.points < 1 || _.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (d.points = _.points, _.dependsOn !== void 0) {
        if (!Array.isArray(_.dependsOn) || _.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        d.dependsOn = _.dependsOn.map(Fe), mt(d.dependsOn, "dependency");
      }
    }
    return d;
  });
  mt(T.map((C) => C.id), "card ID");
  const I = { version: 1, title: l, lanes: m, cards: T };
  if (S && (I.weigh = S), t.experience !== void 0) {
    const C = Ce(t.experience);
    if (C.version !== 1 || C.kind !== "customer-interviews" && C.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    I.experience = { version: 1, kind: C.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    I.signals = t.signals.map((C) => {
      const _ = Ce(C), d = Fe(_.cardId), x = Fe(_.laneId);
      if (!T.some((A) => A.id === d) || !b.includes(x))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Fe(_.id),
        label: Ge(_.label),
        cardId: d,
        laneId: x,
        whenPresent: Ge(_.whenPresent, 160),
        whenAbsent: Ge(_.whenAbsent, 160)
      };
    }), mt(I.signals.map((C) => C.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const C = Ll(t.lines, new Set(T.map((_) => _.id)));
    C.length && (I.lines = C);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    I.presentationOrder = br({ lanes: m, presentationOrder: t.presentationOrder }).map((C) => C.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    if (n || r || t.experience !== void 0 || m.some((C) => C.station)) throw new Error("Only a board of plain columns can be a knowledge check.");
    I.quiz = La(t.quiz, b, T.map((C) => C.id));
  }
  t.tally !== void 0 && t.tally !== null && (I.tally = Ta(t.tally, b));
  const L = vl(t.callout);
  if (L && (I.callout = L), t.behaviour !== void 0 && (I.behaviour = Ne().validate(t.behaviour, { ...I, kind: t.kind })), t.appearance !== void 0) {
    const C = ia(t.appearance, sa({ lanes: m, kind: t.kind, nest: t.nest }));
    C && (I.appearance = C);
  }
  if (n)
    return I.kind = "release-plan", da(I), I;
  if (r && o) {
    I.kind = r, o.readBoard(t, I, i);
    const C = o.validate(I);
    if (C) throw new Error(C);
    return I;
  }
  for (const C of m)
    if (xt({ cards: T.filter((_) => !_.override) }, C.id) > (C.capacity ?? 1 / 0))
      throw new Error(`Lane "${C.label}" exceeds its capacity.`);
  return I;
}
function xt(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function $l(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = Ce(e), o = (l) => {
    const u = Fe(l);
    if (!t.includes(u)) throw new Error("A board weighs two of its own columns.");
    return u;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function Nl(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > An) throw new Error("A card weighs from 1 to " + An + ".");
  return e;
}
const us = 65536;
function Jd(e) {
  const t = JSON.stringify(se(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > us) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function Zd(e) {
  if (e.length > us) throw new Error("This workshop is too large to open from a link.");
  const t = new URLSearchParams(e.slice(1)), n = t.get("model");
  if (!e.startsWith("#") || !n || Array.from(t.keys()).length !== 1)
    throw new Error("This link needs one workshop model.");
  let r;
  try {
    r = JSON.parse(n);
  } catch {
    throw new Error("This link contains unreadable workshop data.");
  }
  return se(r);
}
function xr(e, t, n) {
  const r = ue(e);
  return r ? Pe(r).planMove(e, t, n) : void 0;
}
function ro(e, t) {
  if (ue(e)) return e.lanes.filter((r) => xr(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => Ln(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && xt(e, r.id) < (r.capacity ?? 1 / 0));
}
function sr(e, t, n) {
  const r = e.cards.find((i) => i.id === t), o = xr(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const i = Ln(e, r, n);
    if (!i) throw new Error("Move is unavailable.");
    return i;
  }
  if (!r || !ro(e, r).some((i) => i.id === n)) throw new Error("Move is unavailable.");
  return r.laneId === n ? e : { ...e, cards: e.cards.map((i) => i === r ? uo({ ...r, laneId: n }) : i) };
}
function Pl(e, t, n) {
  if (!t.cards.find((u) => u.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((u) => u.id === n ? uo(u) : u) };
  let i = !1;
  try {
    se(o);
  } catch {
    i = !0;
  }
  const l = ue(e);
  return !i && l && (i = Pe(l).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in Ne().check(e, o)), i ? t : o;
}
function uo(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function _t(e, t, n) {
  const r = Ir(e, t, n);
  if (!r || r === e) return r;
  const o = Pl(e, r, t);
  return e.behaviour && "refused" in Ne().check(e, o) ? null : o;
}
function _l(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function Xd(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Rl(e, t) {
  if (!t.override) return !1;
  const n = e.cards.find((r) => r.id === t.id)?.override;
  return !n || JSON.stringify(n) !== JSON.stringify(t.override);
}
function Vd(e, t) {
  const n = e.cards.find((o) => o.id === t.id)?.override;
  if (!n || t.override) return !1;
  const r = n.was ?? {};
  return t.laneId === n.from && (r.lag === void 0 || (t.lag ?? 0) === r.lag) && (r.duration === void 0 || t.duration === r.duration) && (r.parentId === void 0 || (t.parentId ?? null) === r.parentId);
}
function ec(e, t) {
  return e.cards.some((n) => n.laneId === t && n.override !== void 0);
}
function tc(e, t, n) {
  const r = e.cards.find((o) => o.id === t);
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || _t(e, t, n) || On(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : it(e, t, n) ?? "That move is not available.";
}
function fs(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Wl(e, t, n, r) {
  return { ...fs(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function On(e, t, n, r) {
  const o = e.cards.find((w) => w.id === t);
  if (!o || o.laneId === n || !e.lanes.some((w) => w.id === n) || !_l(e) || _t(e, t, n)) return null;
  const i = it(e, t, n) ?? "That move is not available.", l = Ir(e, t, n), u = l && l !== e ? l : ue(e) ? { ...e, cards: [...e.cards.filter((w) => w.id !== t), o] } : e, c = Wl(o, i, r);
  try {
    return se({ ...u, cards: u.cards.map((w) => w.id === t ? { ...uo(w), laneId: n, override: c } : w) });
  } catch {
    return null;
  }
}
function nc(e, t, n) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
  const o = t.cards.map((i) => {
    const l = r.get(i.id), u = uo(i);
    if (!l) return u;
    const c = l.laneId !== i.laneId, w = (l.lag ?? 0) !== (i.lag ?? 0) || l.duration !== i.duration || (l.parentId ?? null) !== (i.parentId ?? null);
    if (!c && !w) return l.override ? { ...u, override: l.override } : u;
    if (!i.override) return u;
    if (c && !w) {
      const I = On(e, i.id, i.laneId, n)?.cards.find((L) => L.id === i.id)?.override;
      return I ? { ...u, override: I } : u;
    }
    const m = e.kind === "launch-plan" || e.kind === "hiring-plan", b = ue(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : m ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...c ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!b.length) return u;
    const S = He(e, b, { actor: { by: fs(n).by, via: "chat" }, now: n.at }), T = "refused" in S ? void 0 : S.workshop.cards.find((I) => I.id === i.id);
    return T?.override && T.laneId === i.laneId && (T.lag ?? 0) === (i.lag ?? 0) && T.duration === i.duration && (T.parentId ?? null) === (i.parentId ?? null) ? { ...u, override: T.override } : u;
  });
  return { ...t, cards: o };
}
const zl = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function ar(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + zl[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function Ir(e, t, n) {
  const r = e.cards.find((l) => l.id === t);
  if (!r || !e.lanes.some((l) => l.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return Ln(e, r, n);
  const o = xr(e, t, n);
  if (o !== void 0) return o;
  const i = id(e, t, n);
  return i || (n === "prototype" && zt(e) === "customer-interviews" ? null : ro(e, r).some((l) => l.id === n) ? sr(e, t, n) : null);
}
function Ci(e, t) {
  return e.lanes.filter((n) => _t(e, t, n.id) !== null);
}
function it(e, t, n) {
  const r = Ir(e, t, n);
  if (r !== null) {
    const b = r === e || !e.behaviour ? null : Ne().check(e, r);
    return b && "refused" in b ? b.refused.sentence : null;
  }
  const o = e.cards.find((b) => b.id === t), i = e.lanes.find((b) => b.id === n);
  if (!o || !i) return "That move is not available.";
  const l = ue(e), u = l && Pe(l).refusal;
  if (u) return u(e, t, n);
  const c = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return c;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return c;
    const b = Rt(e, n), S = { ...e, lanes: e.lanes.map((I) => I === i ? { id: i.id, label: i.label } : I) }, T = Ln(S, o, n);
    return T ? `Needs ${Rt(T, n) - b} points. It already holds ${b} of ${i.capacity} points.` : c;
  }
  const w = e.lanes.find((b) => b.id === o.laneId);
  if (w?.station && !o.free && !w.station.next.includes(n)) return `${i.label} can't be reached from ${w.label}.`;
  const m = xt(e, n);
  if (i.capacity !== void 0 && m >= i.capacity && !(w?.station && o.free)) {
    const b = w?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${m} of ${i.capacity} ${b}.`;
  }
  return c;
}
function qo(e) {
  return !0;
}
function ql(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !zt(e);
}
function jl(e) {
  const t = zt(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Dl(e) {
  const t = ao(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const Bl = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function nn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && Bl.test(t) && !n.has(t) ? t : Mn(e, "card");
}
function Tt(e, t, n) {
  const r = e.lanes.find((u) => u.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = jl(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= Un(e) ? `This board is at its size limit of ${Un(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : gs(e, t, n) ? null : it(ws(e, t, n), nn(e, n.id), t);
  if (ue(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const u = ys(e, t, n);
    return typeof u == "string" ? u : Oi(e, u);
  }
  if (e.cards.length >= Un(e)) return `This board is at its size limit of ${Un(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((u) => u.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const l = xt(e, t);
  if (r.capacity !== void 0 && !i && l >= r.capacity) return `It already holds ${l} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const u = ps(n.lines);
    if (!u) return "A line of this note can't be joined to a card.";
    const c = new Set((e.lines ?? []).map((w) => w.id));
    if ((e.lines?.length ?? 0) + u.filter((w) => !c.has(w.id)).length > en)
      return `A workshop holds up to ${en} lines.`;
  }
  return Oi(e, { ...e, cards: [...e.cards, { id: nn(e, n.id), label: co(Ar(n) || Wt(e)), laneId: t }] });
}
function Oi(e, t) {
  if (!e.behaviour) return null;
  const n = Ne().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function hs(e) {
  try {
    return e && typeof e == "object" ? ls(e) : void 0;
  } catch {
    return;
  }
}
function lr(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      no({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? no(t) : void 0;
}
function ps(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = tn(r);
    } catch {
      const i = (u) => {
        const { id: c, parentId: w, childId: m, targetPoint: b } = Ce(r);
        return tn({ id: c, parentId: w, childId: m, ...u ? { targetPoint: b } : {} });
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
    n.push(o);
  }
  return n;
}
function fo(e, t, n) {
  return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function Kt(e, t, n) {
  return e && e.map((r) => fo(r, t, n));
}
function ms(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function vn(e, t, n, r) {
  if (Tt(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return gs(e, t, n, r);
  if (ue(e)) {
    const C = ys(e, t, n), _ = C.cards[C.cards.length - 1], d = r === void 0 ? -1 : e.cards.findIndex((x) => x.id === r && x.laneId === t);
    return d < 0 ? C : { ...C, cards: [...e.cards.slice(0, d), _, ...e.cards.slice(d)] };
  }
  const o = hs(n.look), i = Ar(n), l = i || Wt(e);
  let u = lr(n.asNote);
  i || (u = { ...u, text: "" }), l.length > 80 && u?.text === void 0 && l.length <= 4e3 && (u = { ...u, text: l });
  const c = nn(e, n.id), w = c !== n.id && typeof n.id == "string" && lo.test(n.id) ? n.id : void 0, m = e.lanes.some((C) => C.station), b = e.weigh && !u?.text ? Fa(l) : void 0, S = {
    id: c,
    label: co(b?.weight ? b.label : l),
    laneId: t,
    ...b?.weight ? { points: b.weight } : {},
    ...o ? { look: o } : {},
    ...u ? { asNote: u } : {},
    ...w ? { noteId: w } : {},
    ...m ? { free: !0 } : {}
  }, T = r === void 0 ? -1 : e.cards.findIndex((C) => C.id === r && C.laneId === t), I = T < 0 ? [...e.cards, S] : [...e.cards.slice(0, T), S, ...e.cards.slice(T)], L = n.lines === void 0 ? void 0 : ms(e, ps(n.lines).map((C) => fo(C, n.id, S.id)));
  return se({ ...e, cards: I, ...L ? { lines: L } : {} });
}
function ws(e, t, n, r) {
  const { label: o, points: i } = Dl(typeof n.label == "string" ? n.label : ""), l = nn(e, n.id), u = l !== n.id && typeof n.id == "string" && lo.test(n.id) ? n.id : void 0, c = { id: l, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...u ? { noteId: u } : {} }, w = r === void 0 ? -1 : e.cards.findIndex((m) => m.id === r && m.laneId === t);
  return { ...e, cards: w < 0 ? [...e.cards, c] : [...e.cards.slice(0, w), c, ...e.cards.slice(w)] };
}
function gs(e, t, n, r) {
  const o = ws(e, t, n, r), i = nn(e, n.id), l = o.cards.find((c) => c.id === i);
  if (l.laneId === t) return se(o);
  const u = Ln(o, l, t);
  return u ? se(u) : null;
}
function ys(e, t, n) {
  const r = Ar(n), o = Pe(ue(e)).fromNote(e, r, Wt(e, n.under), n);
  if (typeof o == "string") return o;
  const i = He(e, [{
    kind: "add_card",
    lane: { id: t },
    ...o,
    ...n.under && { under: { id: n.under } },
    ...n.cell && { row: n.cell.row, col: n.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const l = i.workshop.cards, u = nn(e, n.id), c = u !== n.id && typeof n.id == "string" && lo.test(n.id) ? n.id : void 0, w = hs(n.look), m = r ? lr(n.asNote) : { ...lr(n.asNote), text: "" };
  l[l.length - 1] = {
    ...l[l.length - 1],
    id: u,
    ...c ? { noteId: c } : {},
    ...w ? { look: w } : {},
    ...m ? { asNote: m } : {}
  };
  const b = Pe(ue(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && b.landNote ? b.landNote(i.workshop, u, n.day) : i.workshop;
}
function Ar(e) {
  return typeof e?.label == "string" ? ao(e.label) : "";
}
function Li(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === Wt(e, t.parentId) || t.label === Wt(e)) ? "" : n !== void 0 && n !== "" && co(n) === t.label ? n : dr(e, t);
}
function ks(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = ar(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = ue(e), r = ar(t), o = n ? Pe(n).cardText(e, t) : t.label;
  return r ? o + `
` + r : o;
}
function dr(e, t) {
  if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
  if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
  const n = ue(e);
  return n ? Pe(n).noteText(e, t) : t.label;
}
function Qn(e, t) {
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
    const r = n.allowedLaneIds.map((i) => e.lanes.find((l) => l.id === i).label), o = r.length > 1 ? r.slice(0, -1).join(", ") + " or " + r.at(-1) : r[0];
    return `${n.label} may only be in ${o}, so it stays a card.`;
  }
  return null;
}
function Mi(e, t, n = bs(e, t)) {
  if (Qn(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const l = { ...i, dependsOn: i.dependsOn.filter((u) => u !== t) };
    return l.dependsOn.length || delete l.dependsOn, l;
  }), o = e.lines?.map((i) => fo(i, t, n));
  return se({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function Fl(e, t, n = bs(e, t)) {
  const r = new Set(e.cards.filter((l) => l.id !== t).map((l) => l.id)), o = (e.lines ?? []).filter((l) => l.parentId === t || l.childId === t).map((l) => fo(l, t, n)), i = (l) => r.has(l.parentId) || r.has(l.childId);
  return { stay: o.filter(i), leave: o.filter((l) => !i(l)) };
}
function bs(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? is(n) : t;
}
function jo(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function xn(e, t) {
  if (e.kind) return Hl;
  let n;
  try {
    n = tn(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = ds(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= en ? `A workshop holds up to ${en} lines.` : null;
}
const Hl = "Lines join the cards of a lane workshop to notes and to each other.";
function Jn(e, t) {
  return xn(e, t) !== null ? null : se({ ...e, lines: ms(e, [tn(t)]) });
}
function Ti(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? se({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function vs(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((l) => l.id));
  let i = `${t}->${n}`;
  for (let l = 2; o.has(i); l++) i = `${t}->${n}~${l}`;
  return tn({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function Gl(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function xs(e, t) {
  return Is(e, t, !1);
}
function pt(e, t) {
  return Is(e, t, !0);
}
function Is(e, t, n) {
  const r = e.lanes.find((T) => T.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const T = Rt(e, t);
    return r.capacity ? T + (n ? " of " : " / ") + r.capacity + " points" : T + " points";
  }
  const o = ue(e);
  if (o) return Pe(o).caption(e, t);
  const i = sd(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const l = Na(e, t, n);
  if (l !== null) return l;
  const u = e.cards.filter((T) => T.laneId === t).length, c = e.behaviour ? Ne().laneLimit(e, t) : r.capacity, w = xt(e, t), m = (T) => T + (T === 1 ? " card" : " cards");
  if (n) {
    const T = Ei(e, t) ? ", weighing " + Yo(e, t) : "";
    return c !== void 0 && w !== u ? w + " of " + c + " · " + m(u - w) + T : (c !== void 0 ? u + " of " + c : m(u)) + T;
  }
  const b = c !== void 0 && w !== u ? w + " / " + c + " · +" + (u - w) : c !== void 0 ? u + " / " + c : String(u);
  if (!Ei(e, t)) return b;
  const S = (e.weigh.for === t ? "+" : "−") + Yo(e, t);
  return c !== void 0 ? b + " · " + S : S;
}
const Ei = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function Ul(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || ue(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? Ne().laneLimit(e, t) : n.capacity;
  return r !== void 0 && xt(e, t) >= r;
}
const je = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, Je = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function As(e, t = je, n = 28, r) {
  const { pitch: o, row: i, top: l } = t, u = !!e.lanes[0].station, c = e.lanes.map((b) => e.cards.filter((S) => S.laneId === b.id).length), w = l + Math.max(1, ...r ?? c) * i + 36, m = e.lanes.map((b, S) => ({
    x: u ? b.station.column * (o + n) : S * o,
    y: u ? b.station.row * w : 0
  }));
  return {
    points: m,
    width: Math.max(...m.map((b) => b.x)) + o,
    height: Math.max(...m.map((b, S) => b.y + l + (u ? Math.max(1, c[S]) : c[S] + 1) * i))
  };
}
function oc() {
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
function Ss(e) {
  const t = se(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function Kl(e, t) {
  const n = Ss(e), r = Mn(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), se(n);
}
function Yl(e, t, n) {
  const r = Ss(e);
  return r.cards.push({
    id: Mn(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), se(r);
}
function rc() {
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
function $i(e, t, n) {
  const r = se(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((m) => m.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= vr) throw new Error("A map can have up to five stations.");
  const i = Ge(n?.label), l = Ge(n?.outcome, 160), u = Mn(r, "station");
  let c, w = 1 / 0;
  for (let m = 0; m < ir; m++)
    for (let b = 0; b < ir; b++) {
      if (r.lanes.some((T) => T.station.column === b && T.station.row === m)) continue;
      const S = Math.abs(o.station.column - b) + Math.abs(o.station.row - m);
      S < w && (w = S, c = { column: b, row: m });
    }
  if (!c) throw new Error("There is no free station position.");
  return o.station.next.push(u), r.lanes.push({ id: u, label: i, station: { ...c, next: [], outcome: l, ...n.image === void 0 ? {} : { image: ss(n.image) } } }), r.presentationOrder?.push(u), r;
}
const ic = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, cr = (e) => "caption-" + e, Zt = (e) => "column-" + e, Ni = "rules-board";
function Tn(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function sc(e, t) {
  const n = Tn(t);
  return n ? n + ":" + e : e;
}
const ae = {
  lane: Xt,
  card: at,
  image: oo,
  caption: cr,
  column: Zt,
  rules: Ni,
  of(e) {
    const t = Tn(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(Xt(r)),
      card: (r) => n(at(r)),
      image: (r) => n(oo(r)),
      caption: (r) => n(cr(r)),
      column: (r) => n(Zt(r)),
      rules: n(Ni)
    };
  }
};
function Cs(e, t) {
  if (!t) return;
  const n = (r) => t + ":" + r;
  for (const r of e) {
    r.options.id = n(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
  }
}
function Os(e, t) {
  let n = 2;
  for (; t(`${e}--${n}`); ) n++;
  return `${e}--${n}`;
}
function st(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function Pi(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function _i(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((u, c) => u + Math.max(1, Math.ceil(c.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const Ls = 152, ur = Ls + 12, Ql = 12;
function Jl(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function Zl(e) {
  const t = e?.laneWidth;
  if (t === void 0) return je.pitch;
  if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
  return Math.round(t);
}
function Ms(e) {
  const t = e?.writeCardHeight;
  if (t === void 0) return 0;
  if (typeof t != "number" || !Number.isFinite(t) || t < 76 || t > 600) throw new Error("writeCardHeight must be a number from 76 to 600.");
  return Math.round(t);
}
function Sr(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.behaviour?.rules ?? []) {
    const r = n;
    r.kind === "write" && r.on && typeof r.card == "string" && t.add(r.card);
  }
  return t;
}
function Xl(e, t, n, r = Sr(e)) {
  return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - je.height) : 0;
}
function ot(e, t = {}) {
  const n = se(e), { row: r, top: o } = je, i = !!n.lanes[0].station, l = i ? je.pitch : Zl(t.layout), u = i ? 0 : Ms(t.layout), c = Sr(n), w = n.lanes.map((L) => n.cards.filter((C) => C.laneId === L.id).length), m = (L) => Math.max(w[L], (Array.isArray(t.rows) ? t.rows[L] : t.rows) ?? 0), b = !!n.lanes[0].station, S = n.lanes.some((L) => L.station?.image), T = Jl(t.layout, n.lanes.length), I = [];
  if (b) {
    const { points: L } = As(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach((C, _) => I.push({
      laneId: C.id,
      x: L[_].x,
      y: L[_].y + (S ? C.station.row * ur : 0),
      width: l,
      height: o + (C.station.image ? ur : 0) + Math.max(1, m(_)) * r,
      column: C.station.column,
      row: C.station.row
    }));
  } else {
    let L = 0;
    for (let C = 0; C < n.lanes.length; C += T) {
      const _ = n.lanes.slice(C, C + T), d = o + (Math.max(..._.map((x, A) => m(C + A))) + 1) * r + Math.max(0, ..._.map((x) => Xl(n, x.id, u, c)));
      _.forEach((x, A) => I.push({ laneId: x.id, x: A * l, y: L, width: l, height: d, column: A, row: C / T })), L += d + Ql;
    }
  }
  return { places: I, width: Math.max(...I.map((L) => L.x + L.width)), height: Math.max(...I.map((L) => L.y + L.height)) };
}
function Ts(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? Et.fontSize) - 1), o = xs(e, t.laneId), i = (t.width ?? je.pitch) - (je.pitch - je.width), l = Math.max(40, Math.ceil(o.length * r * 0.6) + 24);
  if (n.laneNames === "wrap") {
    const { label: w, counter: m } = qa(t.x, t.y, l, i, di(r), ed(e, n, i));
    return { label: w, value: m };
  }
  const { label: u, counter: c } = Ui(t.x, t.y, l, i, di(r), za(e));
  return { label: u, value: c };
}
const Vl = je.top - 6 - 4;
function ed(e, t, n) {
  const r = t.laneFontSize ?? (t.fontSize ?? Et.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((l) => ja(l.label, r, o))));
  return i > 1 ? Math.min(Vl, Math.ceil(i * r * 1.3 + 10)) : yt;
}
function td(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: l } = je, u = t.origin ?? { x: 0, y: 0 }, c = !!e.lanes[0].station, { places: w } = ot(e, t), m = t.style ?? {}, b = m.textColor ?? Et.fontColor, S = m.borderColor ?? Et.borderColor, T = m.borderWidth ?? Et.borderWidth, I = m.cornerRadius ?? 0, L = m.fontSize ?? Et.fontSize, C = m.laneFontSize ?? L + 2, _ = m.captionFontSize ?? Math.max(11, L - 1), d = c ? 0 : Ms(t.layout), x = Sr(e), A = [], O = /* @__PURE__ */ new Map(), $ = Object.fromEntries(Object.entries({
    backgroundColor: m.backgroundColor,
    textColor: m.textColor,
    fontFamily: m.fontFamily,
    borderColor: m.borderColor,
    borderWidth: m.borderWidth,
    cornerRadius: m.cornerRadius
  }).filter(([, P]) => P !== void 0));
  $.backgroundColor && !$.borderColor && ($.borderColor = Hi($.backgroundColor) ?? li.borderColor);
  const F = (P) => {
    const M = { options: {
      shapeHint: "rectangle",
      vectorPath: st(P.width, P.height, I),
      foregroundColor: b,
      borderColor: S,
      borderWidth: T,
      ...m.fontFamily ? { fontFamily: m.fontFamily } : {},
      ...P
    }, relationships: { associations: [] } };
    return A.push(M), M;
  };
  if (e.lanes.forEach((P, M) => {
    const j = w[M], fe = u.x + j.x, ne = u.y + j.y, he = P.station?.image, be = c ? n : j.width, J = c ? r : be - (n - r);
    F({
      id: Zt(P.id),
      text: "",
      name: P.label,
      xPos: fe + 2,
      yPos: ne,
      width: be - 4,
      height: j.height,
      vectorPath: st(be - 4, j.height, I ? I + 2 : 0),
      backgroundColor: c ? "#fcf9ed" : Pi(Je[M % Je.length], 0.6),
      borderColor: c ? "#a8b5aa" : Pi(Je[M % Je.length], 0.1),
      borderWidth: 1,
      ...c ? { borderStyle: "dashed" } : {}
    });
    const X = c ? null : Ts(e, j, m), _e = X?.label ?? { x: fe + 8 - u.x, y: ne + 6 - u.y, width: J, height: 58 }, ee = ci(P.label, C, _e.width - 16, _e.height - 8);
    F({
      id: Xt(P.id),
      text: ee.text,
      name: P.label,
      xPos: u.x + _e.x,
      yPos: u.y + _e.y,
      width: _e.width,
      height: _e.height,
      backgroundColor: Je[M % Je.length],
      fontSize: ee.fontSize
    });
    const re = c ? "" : xs(e, P.id), Ie = _, Oe = X?.value ?? { x: fe + 8 - u.x, y: ne + 68 - u.y, width: J, height: 22 };
    F({
      id: cr(P.id),
      text: re,
      name: P.label,
      xPos: u.x + Oe.x,
      yPos: u.y + Oe.y,
      width: Oe.width,
      height: Oe.height,
      vectorPath: st(Oe.width, Oe.height, c ? 0 : Math.round(Oe.height / 2)),
      backgroundColor: c ? "transparent" : Ul(e, P.id) ? Je[M % Je.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: Ie
    }), he && A.push({ options: {
      id: oo(P.id),
      name: he.alt,
      text: "",
      xPos: fe + 8,
      yPos: ne + l,
      width: r,
      height: Ls,
      shapeHint: "rectangle",
      image: he.src,
      borderWidth: 0
    }, relationships: { associations: [] } });
    let qt = 0;
    e.cards.filter((oe) => oe.laneId === P.id).forEach((oe, Le) => {
      const jt = ks(e, oe), Re = d > i && x.has(oe.id), lt = c ? r - 20 : J, de = c ? i - 6 : Re ? d : i, Me = qt;
      Re && (qt += d - i);
      const Ue = c && !oe.free, It = !Ue && !oe.look && !m.card && !m.plainCards ? { ...li, ...$ } : m.card, We = Ue ? {} : { ...It, ...oe.look }, Te = Ue ? I : It?.cornerRadius ?? I, At = Ue || oe.look ? void 0 : It?.effect;
      O.set(at(oe.id), Te), F({
        id: at(oe.id),
        text: jt,
        name: oe.label,
        xPos: fe + (c ? 18 : 8),
        yPos: ne + l + (he ? ur : 0) + Le * o + Me,
        width: lt,
        height: de,
        ...Te !== I ? { vectorPath: st(lt, de, Te) } : {},
        backgroundColor: Ue ? "#ffda75" : We.backgroundColor ?? m.backgroundColor ?? Et.backgroundColor,
        ...We.textColor ? { foregroundColor: We.textColor } : {},
        ...We.fontFamily ? { fontFamily: We.fontFamily } : {},
        ...We.borderColor ? { borderColor: We.borderColor } : {},
        ...We.borderWidth !== void 0 ? { borderWidth: We.borderWidth } : {},
        ...At ? { filters: { vect: At } } : {},
        // a roomy write card keeps its words off its edges, as a page has margins
        ...Re ? { textInset: { left: 0.025, right: 0.025, top: 18 / de, bottom: 12 / de } } : {},
        fontSize: _i(jt, We.fontSize ?? L, lt - 16, de - 8)
      });
    });
  }), e.appearance) for (const { options: P } of A) {
    const M = aa(e.appearance, P.id, {
      fill: P.backgroundColor,
      line: P.borderColor,
      lineWidth: P.borderWidth,
      fontSize: P.fontSize,
      height: P.height
    });
    if (M.height !== P.height && (P.vectorPath = st(P.width, M.height, O.get(P.id) ?? m.card?.cornerRadius ?? I), M.fontSize = _i(String(P.text ?? ""), M.fontSize ?? L, P.width - 16, M.height - 8)), /^lane-/.test(P.id) && M.fontSize !== P.fontSize && M.fontSize) {
      const j = ci(String(P.name ?? P.text ?? ""), M.fontSize, P.width - 16, P.height - 8);
      M.fontSize = j.fontSize, P.text = j.text;
    }
    Object.assign(
      P,
      { backgroundColor: M.fill, borderColor: M.line, borderWidth: M.lineWidth, fontSize: M.fontSize, height: M.height },
      M.weight && { fontWeight: M.weight },
      M.ink && { foregroundColor: M.ink }
    );
  }
  for (const { options: P } of A) /^caption-/.test(P.id) && !String(P.text ?? "").trim() && (P.backgroundColor = "transparent");
  const D = new Map(A.map((P) => [P.options.id, P]));
  for (const P of e.lanes)
    P.station && (D.get(Zt(P.id)).relationships.associations = P.station.next.map((M) => ({
      id: P.id + "-to-" + M,
      parentId: Zt(P.id),
      childId: Zt(M),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const P of e.cards)
      for (const M of P.dependsOn ?? []) {
        const j = at(M), fe = at(P.id);
        D.get(j).relationships.associations.push({
          id: `dependency-${M.length}-${M}-${P.id}`,
          parentId: j,
          childId: fe,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (Cs(A, Tn(t.scope)), t.beside) {
    const P = new Set(t.beside), M = new Set(A.map((ne) => ne.options.id)), j = /* @__PURE__ */ new Map();
    for (const ne of [...M]) {
      if (!P.has(ne)) continue;
      const he = Os(ne, (be) => P.has(be) || M.has(be));
      M.add(he), j.set(ne, he);
    }
    const fe = (ne) => j.get(ne) ?? ne;
    for (const ne of A) {
      ne.options.id = fe(ne.options.id);
      for (const he of ne.relationships.associations)
        he.parentId = fe(he.parentId), he.childId = fe(he.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: A };
}
function ac(e, t, n = {}) {
  return e.behaviour ? Ne().note(e, t, n) : null;
}
function nd(e, t) {
  const n = se(e), r = Tn(t?.scope);
  if (t?.native) return td(n, t);
  const { width: o, row: i, height: l, top: u } = je, c = [];
  function w(I, L, C, _, d, x) {
    c.push({ options: {
      id: I,
      text: L,
      name: L,
      xPos: C,
      yPos: _,
      width: o,
      height: d,
      shapeHint: "rectangle",
      backgroundColor: x,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: m } = As(n), b = 152, S = b + 12, T = n.lanes.some((I) => I.station?.image);
  n.lanes.forEach((I, L) => {
    const C = m[L].x, _ = m[L].y + (T ? (I.station?.row ?? 0) * S : 0), d = I.station?.image, x = n.kind === "release-plan" ? I.label + `
` + (I.capacity ? Rt(n, I.id) + " / " + I.capacity + " points" : Rt(n, I.id) + " points") : I.label;
    w(Xt(I.id), x, C, _, u - 12, Je[L % Je.length]), d && c.push({ options: {
      id: oo(I.id),
      name: d.alt,
      text: "",
      xPos: C,
      yPos: _ + u,
      width: o,
      height: b,
      shapeHint: "rectangle",
      image: d.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((A) => A.laneId === I.id).forEach((A, O) => w(at(A.id), ks(n, A), C, _ + u + (d ? S : 0) + O * i, l, "#fffdf6"));
  });
  for (const I of n.lanes) {
    if (!I.station) continue;
    const L = c.find((C) => C.options.id === Xt(I.id));
    L.relationships.associations = I.station.next.map((C) => ({ id: I.id + "-to-" + C, parentId: L.options.id, childId: Xt(C), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), L.options.text = I.label + `
` + I.station.outcome, L.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const I = new Map(c.map((L) => [L.options.id, L]));
    for (const L of n.cards)
      for (const C of L.dependsOn ?? []) {
        const _ = at(C), d = at(L.id);
        I.get(_).relationships.associations.push({
          id: `dependency-${C.length}-${C}-${L.id}`,
          parentId: _,
          childId: d,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return Cs(c, r), { options: { name: n.title }, shareId: "", nodes: c };
}
function od(e, t = {}, n) {
  const r = se(e), o = t.narrow ? void 0 : t.width;
  if (ue(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: u, height: c } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(u, o ?? 0), height: c };
  }
  const { width: i, height: l } = ot(r, {});
  return { width: Math.max(vr * je.pitch, i), height: l };
}
function rd(e, t, n = 1, r = 32) {
  let o = e.x;
  const i = t.filter((l) => [l.x, l.y, l.width, l.height].every(Number.isFinite));
  for (let l = 0; l <= i.length; l++) {
    const u = i.find((c) => o < c.x + c.width + r && o + e.width > c.x - r && e.y < c.y + c.height + r && e.y + e.height > c.y - r);
    if (!u) break;
    o = n > 0 ? u.x + u.width + r : u.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const lc = {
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
}, fr = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], Cr = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function dc() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: fr.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: fr.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
  };
}
function cc() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...Cr.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
    cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function zt(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...Cr.map((r) => r.id)];
  if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => fr.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return t;
}
function id(e, t, n) {
  const r = zt(e), o = e.cards.find((l) => l.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const l = e.cards.find((u) => u.laneId === n);
    if (l) {
      if (!ro(e, l).some((u) => u.id === "interviews")) return null;
      i = sr(e, l.id, "interviews");
    }
  }
  return ro(i, o).some((l) => l.id === n) ? sr(i, t, n) : null;
}
function sd(e, t) {
  if (zt(e) !== "experiment-budget") return null;
  const n = Cr.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  al as CHROME_CHIPS_MAX_SCALE,
  Sn as CHROME_MAX_SCALE,
  li as DEFAULT_CARD_LOOK,
  Et as DEFAULT_NOTE_STYLE,
  sl as DRAFT_TAG,
  Ra as H,
  yt as L,
  Pd as PLAIN_CARD_FILL,
  zi as WORKSHOP_BOARD_KINDS,
  Kn as WorkshopReferenceError,
  Ed as a,
  $i as addWorkshopBranch,
  Yl as addWorkshopCard,
  Kl as addWorkshopLane,
  wd as appearanceChips,
  md as appearanceEditsBetween,
  sa as appearanceKeys,
  aa as appearanceLook,
  Vt as appearancePalette,
  Zn as appearanceQuadrants,
  Sd as applyPlacements,
  He as applyWorkshopEdits,
  Yd as attachWorkshop,
  ro as availableLanes,
  Td as b,
  ac as behaviourNote,
  ht as blend,
  gi as boardBadgeShapes,
  Xo as boardChromeBox,
  ll as boardChromeLabel,
  Xi as boardChromeLayout,
  wi as boardChromeShapes,
  Ud as boardChromeStyles,
  gr as boardLegend,
  Ri as boardPalette,
  xl as businessBoardKinds,
  ue as businessKind,
  Nt as c,
  Ha as canHangPanel,
  Hi as cardEdge,
  Cr as channels,
  Aa as checkWorkshopReplacement,
  me as chromeInk,
  Zo as chromeScaleAt,
  Yn as chromeTagScaleAt,
  Bo as contrast,
  ha as countWord,
  Xa as createBoardLayer,
  cc as createBudgetWorkshop,
  dc as createInterviewWorkshop,
  oc as createLaneWorkshop,
  rc as createWorkshopMap,
  wt as d,
  Zd as decodeWorkshopFragment,
  Dd as describeFocusDarkroom,
  xd as describeWorkshopEdits,
  _d as e,
  Jd as encodeWorkshopFragment,
  ci as f,
  Od as gradeQuiz,
  fd as handoffSummary,
  zd as hangGalleryPanel,
  lc as industrialWorkshop,
  jd as initialFocusDarkroom,
  fr as interviews,
  wa as isRuleEdit,
  za as l,
  Je as laneColors,
  Qt as layerInk,
  Pt as learnRuleLimits,
  $t as listed,
  jn as listeningRoom,
  pd as listeningRoomCaption,
  Do as luminance,
  Md as markQuizResults,
  An as maxCardWeight,
  cs as maxWorkshopCards,
  en as maxWorkshopLines,
  Se as mix,
  Rd as moonGallery,
  sr as moveWorkshopCard,
  vd as named,
  Mn as nextWorkshopId,
  ic as nightTransfer,
  qd as normalizeFocusDarkroom,
  hd as normalizeListeningRoom,
  Wd as normalizeMoonGallery,
  dd as normalizeOfflineHandoff,
  ld as offlineHandoff,
  id as planStartupMove,
  pa as pointing,
  Yi as printFields,
  so as quizAnswerRule,
  $e as quizLimits,
  ai as quizMarkLook,
  Sa as quizQuestionTypes,
  Ld as quizScoreText,
  Cd as quizStageBoard,
  Da as r,
  Id as readAnswerQuestions,
  ia as readAppearance,
  vl as readCallout,
  Bi as readPlacements,
  La as readQuiz,
  Ad as readQuizKey,
  Di as readQuizKeyEntry,
  Bd as readRevealBody,
  Ta as readTally,
  $d as readTallyShow,
  Fd as readWriteBody,
  Vr as readableOn,
  Kd as registerRuleControls,
  bd as registerRulebook,
  yd as registerWorkshopRules,
  Rt as releaseLoad,
  gd as releasePlan,
  Jt as renderLayerShapes,
  ud as resolveHandoff,
  Ml as resolveWorkshopSignals,
  ui as revealRule,
  Hd as revealRuleSentence,
  cd as reviewHandoff,
  st as roundedBox,
  Ne as rulebook,
  ua as rulebookLoaded,
  R as said,
  zt as startupExperienceKind,
  Fi as tallyAnswered,
  Na as tallyCaption,
  $a as tallyCounts,
  Ea as tallyRule,
  Nd as tallyRuleSentence,
  Ma as tallyShows,
  hr as unquoted,
  se as validateWorkshop,
  la as withAppearance,
  Vn as workshopBoardKind,
  Tn as workshopBoardScope,
  sd as workshopBudgetResult,
  _t as workshopCandidate,
  Mi as workshopCardAsNote,
  Qn as workshopCardAsNoteRefusal,
  co as workshopCardLabelOf,
  Fl as workshopCardLines,
  ls as workshopCardLookOf,
  dr as workshopCardNoteText,
  Li as workshopCardNoteWords,
  ks as workshopCardText,
  Ki as workshopCardWeight,
  Ci as workshopDestinations,
  Go as workshopEditKinds,
  Fo as workshopFinder,
  rd as workshopFreeSpot,
  Rl as workshopFreshOverride,
  tc as workshopHardLimit,
  Xd as workshopHasMarks,
  Si as workshopKeepsLink,
  rr as workshopKeepsPicture,
  xs as workshopLaneCaption,
  Ul as workshopLaneFull,
  Ts as workshopLaneHeader,
  xt as workshopLaneHeld,
  ec as workshopLaneOverridden,
  ot as workshopLanePlaces,
  pt as workshopLaneSpoken,
  Yo as workshopLaneWeight,
  je as workshopLayout,
  Ba as workshopLean,
  xn as workshopLineRefusal,
  jo as workshopLinesOf,
  Hl as workshopLinesSentence,
  Wt as workshopNewCardName,
  vs as workshopNewLine,
  ae as workshopNodeIds,
  vn as workshopNoteCandidate,
  is as workshopNoteIdOf,
  Tt as workshopNoteRefusal,
  On as workshopOverrideCandidate,
  ar as workshopOverrideLine,
  Wl as workshopOverrideMark,
  Vd as workshopOverrideUndone,
  As as workshopPositions,
  br as workshopPresentationLanes,
  Qd as workshopPresentationScenes,
  ka as workshopReferences,
  it as workshopRefusal,
  Kt as workshopRenamedLines,
  od as workshopReserve,
  ri as workshopRuleSchema,
  Pe as workshopRules,
  kd as workshopRulesLoaded,
  sc as workshopScopedId,
  Pl as workshopShedMark,
  nc as workshopStampOverrides,
  Os as workshopStandInId,
  ql as workshopTakesLines,
  qo as workshopTakesNotes,
  nd as workshopToSlate,
  Fa as workshopWeightOf,
  Jn as workshopWithLine,
  Gl as workshopWithoutCardLines,
  Ti as workshopWithoutLine,
  Gd as writeRuleSentence,
  Hn as writeRules,
  fi as writtenText
};
