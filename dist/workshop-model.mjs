import { N as Lo, D as zt } from "./NoteDefaults-BjVBa8YH.mjs";
const ed = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function td(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: l, fallback: c } = e, u = (w) => typeof w == "string" && w.trim().length > 0 && w.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(w);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !u(i) || !u(l) || !u(c) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: l.trim(), fallback: c.trim() };
}
function nd(e) {
  return { ...e, stage: "review", choice: null };
}
function od(e, t) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: t } : e;
}
function rd(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const Wn = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function id(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, mix: r, leftLabel: o, rightLabel: i } = e, l = (c) => typeof c == "string" && c.trim().length > 0 && c.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(c);
  return t !== "listening-room" || n !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !l(o) || !l(i) ? null : { kind: t, version: n, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function sd({ mix: e, leftLabel: t, rightLabel: n }) {
  return e < 0.32 ? t === Wn.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === Wn.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === Wn.leftLabel && n === Wn.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
}
const Ut = {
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
}, Yn = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, ea = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function ta(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(ea))
    if (n[o] !== void 0) {
      if (!i.includes(n[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = n[o];
    }
  if (n.palette !== void 0 && n.palette !== null) {
    const o = n.palette;
    if (!o || typeof o != "object" || Array.isArray(o)) throw new Error("A board’s palette is its ink, paper and accent.");
    const i = Object.keys(o).find((l) => !["ink", "paper", "accent"].includes(l));
    if (i) throw new Error("A board’s palette does not take " + i + ".");
    for (const l of ["ink", "paper", "accent"]) if (!yn(o[l])) throw new Error("A board’s palette gives its ink, paper and accent as #rrggbb.");
    r.palette = { ink: o.ink.toLowerCase(), paper: o.paper.toLowerCase(), accent: o.accent.toLowerCase() };
  }
  if (n.lines !== void 0 && typeof n.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (n.lines && (r.lines = !0), n.colors !== void 0) {
    if (!n.colors || typeof n.colors != "object" || Array.isArray(n.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, l] of Object.entries(n.colors))
      if (t.includes(i)) {
        if (typeof l != "string" || !Ut[l]) throw new Error("Use a color such as " + Object.keys(Ut).slice(0, 4).join(", ") + ".");
        o[i] = l;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function na(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(Yn) : []];
}
const yn = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function ct(e, t) {
  if (!yn(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Se(e, t, n) {
  if (!yn(e) || !yn(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function jo(e) {
  if (!yn(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function Do(e, t) {
  const [n, r] = [jo(e), jo(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function Jr(e, ...t) {
  return t.reduce((n, r) => Do(r, e) > Do(n, e) ? r : n, t[0]);
}
function $i(e) {
  const t = jo(e.paper) < 0.18, n = t ? Se(e.paper, e.ink, 0.06) : Se(e.paper, e.accent, 0.05), r = t ? Se(e.paper, e.ink, 0.15) : Se(e.paper, e.accent, 0.15), o = t ? Se(e.ink, "#ffffff", 0.35) : Se(e.paper, "#ffffff", 0.75), i = (l) => {
    const c = Jr(l, e.ink, e.paper);
    return Do(c, l) >= 4.5 ? c : Jr(l, "#111111", "#ffffff");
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
function oa(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, l] = r, c = { ...n };
  if (o.palette) {
    const w = $i(o.palette);
    return i === "column" ? Object.assign(c, { fill: w.column, line: w.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(c, { fill: w.header, ink: w.headerInk, line: w.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(l) ? Object.assign(c, { fill: w.counter, ink: w.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(c, { ink: w.title }) : i === "card" && Object.assign(c, { fill: w.card, ink: w.cardInk, line: w.cardLine }), i === "lane" && o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3))), i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
  }
  const u = o.colors?.[l] && Ut[o.colors[l]];
  return i === "column" ? (u ? (c.fill = ct(u, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), c.line = ct(u, -0.25)) : o.fill && (c.fill = ct(c.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (c.lineWidth = 3, c.line = ct(c.line ?? c.fill, -0.45)), o.borders === "subtle" && (c.lineWidth = 1, c.line = ct(c.line, 0.6)), o.lines && (c.lineWidth = Math.max(2, c.lineWidth ?? 1), c.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(l) ? (u && i === "lane" && (c.fill = u), o.headers === "strong" && (c.weight = "bold", i === "lane" && (c.fill = ct(c.fill, -0.12), c.lineWidth = 2, c.line = ct(c.fill, -0.4))), o.headers === "subtle" && i === "lane" && (c.fill = ct(c.fill, 0.5), c.lineWidth = 0), o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3)))) : i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
}
const Zr = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function ra(e, t, n) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
  t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
  const i = [];
  for (const A of Object.keys(Zr)) {
    const T = o[A];
    T !== void 0 && (i.push(Zr[A][String(T)]), T === "normal" || T === !1 ? delete r[A] : r[A] = T);
  }
  const l = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete l[n.key], i.push(n.label + " in its own color")) : (l[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(l).length || delete r.colors;
  const c = JSON.stringify(e.appearance ?? {}), u = Object.keys(r).length ? r : void 0, w = JSON.stringify(u ?? {}) !== c, m = { ...e, appearance: u };
  u || delete m.appearance;
  const b = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: m, changed: w, said: w ? "The board now has " + b + "." : "The board already has " + b + "." };
}
function ad(e, t) {
  const n = e.appearance ?? {}, r = t.appearance ?? {}, o = {};
  for (const l of ["borders", "headers", "headerSize", "fill", "density"]) n[l] !== r[l] && (o[l] = r[l] ?? "normal");
  !!n.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const l of /* @__PURE__ */ new Set([...Object.keys(n.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    n.colors?.[l] !== r.colors?.[l] && i.push({ kind: "set_appearance", lane: { id: l }, color: r.colors?.[l] ?? "none" });
  return i;
}
function ld(e, t) {
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (l, c, u, w, m) => ({ id: "look:" + l, label: c, on: u, said: w + ". " + c + " now.", edit: { kind: "set_appearance", ...m } }), i = Object.keys(Ut);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((l) => {
      const c = e.lanes.find((m) => m.id === l)?.label ?? Yn[l], u = n.colors?.[l], w = i[i.indexOf(u) + 1];
      return c && (e.nest?.layout !== "matrix" || Yn[l]) ? [{
        key: l,
        now: u ?? null,
        swatch: u ? Ut[u] : "#ffffff",
        sentence: c + ": " + (u ?? "own color"),
        said: c + " in " + (w ?? "its own color") + ". Now " + (u ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: l }, color: w ?? "none" }
      }] : [];
    })
  };
}
function Tt(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? r.points ?? 1 : 0), 0);
}
function ia(e) {
  const t = new Map(e.cards.map((l) => [l.id, l])), n = new Map(e.lanes.map((l, c) => [l.id, c])), r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function i(l) {
    if (!r.has(l.id)) {
      if (o.has(l.id)) throw new Error("Release dependencies must be acyclic.");
      o.add(l.id);
      for (const c of l.dependsOn ?? []) {
        const u = t.get(c);
        if (!u) throw new Error("A release dependency refers to an unknown feature.");
        if (n.get(u.laneId) > n.get(l.laneId))
          throw new Error("Schedule each dependency in the same window as its feature or earlier.");
        i(u);
      }
      o.delete(l.id), r.add(l.id);
    }
  }
  for (const l of e.cards) i(l);
  for (const l of e.lanes) {
    if (l.station) throw new Error("Release windows cannot also be map stations.");
    if (Tt(e, l.id) > (l.capacity ?? 1 / 0)) throw new Error(`Release "${l.label}" exceeds its point budget.`);
  }
}
function In(e, t, n) {
  if (n === t.laneId) return e;
  const r = new Map(e.lanes.map((b, A) => [b.id, A])), o = r.get(n);
  if (o === void 0) return null;
  const i = o < r.get(t.laneId), l = /* @__PURE__ */ new Set([t.id]), c = [t];
  for (; c.length; ) {
    const b = c.pop();
    for (const A of e.cards) {
      if (l.has(A.id)) continue;
      const T = r.get(A.laneId);
      (i ? T > o && b.dependsOn?.includes(A.id) : T < o && A.dependsOn?.includes(b.id)) && (l.add(A.id), c.push(A));
    }
  }
  if (e.cards.filter((b) => l.has(b.id)).some((b) => b.allowedLaneIds && !b.allowedLaneIds.includes(n))) return null;
  const w = { ...e, cards: e.cards.map((b) => l.has(b.id) ? { ...b, laneId: n } : b) }, m = e.lanes[o].capacity;
  return m !== void 0 && Tt(w, n) > m ? null : w;
}
const dd = {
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
}, no = /* @__PURE__ */ new Map(), sa = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet" };
function cd(e) {
  no.set(e.kind, e);
}
function ud(e) {
  return typeof e == "string" && no.has(e);
}
function Mt(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? no.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Ne(e) {
  const t = no.get(e);
  if (!t) throw new Error(`The ${sa[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
let Qn = null;
function fd(e) {
  Qn = e;
}
function aa() {
  return Qn !== null;
}
function $e() {
  if (!Qn) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return Qn;
}
const W = (e) => "“" + e.replace(/[“”]/g, '"') + "”", Ct = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], Xr = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), fr = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), hr = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), hd = (e) => fr(hr(e)), la = [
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
], da = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : la.indexOf(e.toLowerCase()), ca = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function Ni(e, t) {
  const n = /* @__PURE__ */ new Set(), r = (o) => {
    const i = fr(o);
    i && n.add(i);
  };
  r(e), r(hr(e));
  for (const o of [...n]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...n]) r(o.replace(new RegExp("^(?:" + t + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...n]) r(o.replace(new RegExp("\\s+(?:" + t + ")$", "i"), ""));
  return [...n];
}
const To = "[^\\p{L}\\p{N}]", Vr = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + Xr(t) + "(?:$|" + To + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + To + ")" + Xr(t) + "(?:$|" + To + ")", "u").test(e)
], ei = ["first", "second", "third", "fourth", "fifth"];
function ua(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + ei.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(fr(hr(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? ei.indexOf(o) : da(o) - 1;
  return e[i] ?? null;
}
function Mo(e, t, n, r, o) {
  const i = Ni(t, n);
  if (i.some((c) => ca.test(c))) {
    const c = r && e.find((u) => u.id === r);
    return c ? { item: c, rank: 0 } : { pointing: !0 };
  }
  for (const c of i) {
    if (!c.startsWith("@")) continue;
    const u = e.find((w) => w.id === c.slice(1));
    if (u) return { item: u, rank: 0 };
  }
  for (const [c, u] of Vr.entries())
    for (const w of i) {
      const m = e.filter((b) => u(b.label.toLowerCase(), w.toLowerCase()));
      if (m.length === 1) return { item: m[0], rank: c };
      if (m.length > 1) return { several: m };
    }
  const l = o ? ua(e, t, n) : null;
  return l ? { item: l, rank: Vr.length } : {};
}
class Hn extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function Bo(e, t, n, r, o = !1) {
  return { find: (u) => {
    const w = Mo(e, u, t, r, o);
    if (w.item) return w.item;
    const m = Ni(u, t), b = m[m.length - 1];
    if (w.pointing) throw new Hn("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (w.several) {
      const T = [...new Set(w.several.map((x) => x.label))];
      throw new Hn(T.length === 1 ? w.several.length + " " + n + "s are called " + W(T[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + W(b) + ": " + Ct(T.slice(0, 6).map(W)) + ". Use the whole name.", "ambiguous", w.several.map((x) => x.id));
    }
    const A = e.map((T) => T.label);
    throw new Hn("There is no " + n + " called " + W(b) + " here." + (A.length && A.length <= 6 ? " The " + n + "s are " + Ct(A.map(W)) + "." : A.length ? "" : " There are no " + n + "s yet."), "unknown", e.map((T) => T.id));
  }, attempt: (u) => Mo(e, u, t, r, o).item ?? null, rank: (u) => Mo(e, u, t, r, o).rank ?? 1 / 0 };
}
const Pi = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"], Ue = [...Pi], Wt = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], _i = Pi.slice(5);
function Jn(e) {
  if (e.lanes[0]?.station) return "map";
  const t = ce(e);
  return t || (e.kind === "release-plan" ? "release-plan" : Et(e) ?? "lanes");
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
}, Fo = {
  "launch-plan": U.launchLanes,
  pipeline: U.pipelineLanes,
  budget: U.budgetLanes,
  "hiring-plan": U.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, ye = (e, t) => Object.fromEntries(Ue.filter((n) => !e.includes(n)).map((n) => [n, t])), be = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), se = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), me = (e) => ({ type: "ref", of: "card", about: e }), Eo = (e) => ({ map: e }), Xe = ye(["map"], U.notMap), Ge = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), Ho = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: be(120, "The new name, 1 to 120 characters of plain text.") },
    boards: Ue,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: se("The lane or step."), label: be(80, "The new name, 1 to 80 characters of plain text.") },
    boards: Ue,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: me("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: Ue,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: be(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": U.releaseLanes, "customer-interviews": U.keepsLanes, "experiment-budget": U.keepsLanes, map: U.mapAddLane, ...Fo }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: se("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": U.releaseLanes, "customer-interviews": U.keepsLanes, "experiment-budget": U.keepsLanes, ...Fo }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: se("The lane or step it starts in."),
      label: be(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: Ge("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: Ge("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: Ge("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ..._i],
    refusals: { "release-plan": U.releaseCards, "customer-interviews": U.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: me("The card or token.") },
    boards: Ue,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: me("The card or token."),
      lane: se("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." }
    },
    boards: Ue,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: me("The token.") },
    boards: ["map"],
    refusals: Xe
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: se("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: Ue.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": U.launchLanes, budget: U.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: me("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: Wt,
    refusals: { ...Eo(U.mapCardLanes), ...ye([...Wt, "map"], U.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: me("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...ye(["release-plan", "lanes"], U.notPoints), map: U.mapPoints }
  },
  {
    kind: "set_weighing",
    summary: "On a board of columns, weigh one column against another (pros against cons): each card there counts its weight (1 to 5; a card with none counts 1) and the board says which way it leans. off: true stops weighing.",
    intent: !1,
    fields: {
      for: se("The column that counts for (Pros).", !0),
      against: se("The column that counts against (Cons).", !0),
      off: { type: "flag", optional: !0, about: "True to stop weighing (the cards keep their words; their weights are dropped)." }
    },
    boards: ["lanes"],
    refusals: ye(["lanes"], U.notWeighing)
  },
  {
    kind: "set_card_dependencies",
    summary: "On a release plan, set (or add to, or remove from) the features a feature depends on. Each must be planned in the same release or an earlier one.",
    intent: !1,
    fields: {
      card: me("The feature."),
      dependsOn: { type: "refs", of: "card", min: 0, max: 23, about: "The features it depends on. An empty list with mode replace removes them all." },
      mode: { type: "choice", values: ["replace", "add", "remove"], optional: !0, about: "replace (the default), add or remove." }
    },
    boards: ["release-plan"],
    refusals: { ...ye(["release-plan"], U.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: me("The card."),
      lane: se("The lane."),
      whenPresent: be(160, "What it says when the card is there."),
      whenAbsent: be(160, "What it says otherwise."),
      label: be(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: Wt,
    refusals: { ...Eo(U.mapOutcome), ...ye([...Wt, "map"], U.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: me("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: Wt,
    refusals: { ...Eo(U.mapOutcome), ...ye([...Wt, "map"], U.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: Ue,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: se("The lane or step."), before: se("Present it just before this one.", !0), after: se("Present it just after this one.", !0) },
    boards: Ue,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: se("The step it follows."), label: be(80, "The new step’s name."), outcome: be(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: Xe
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: se("The step it goes in front of."),
      from: se("Only the path from this step is taken over.", !0),
      label: be(80, "The new step’s name."),
      outcome: be(160, "What it says when a token arrives. Left out, its name.", !0)
    },
    boards: ["map"],
    refusals: Xe
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: se("Where the path starts."), to: se("Where it leads.") },
    boards: ["map"],
    refusals: Xe
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: se("Where the path starts."), to: se("Where it leads.") },
    boards: ["map"],
    refusals: Xe
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: se("The step."), outcome: be(160, "What it says.") },
    boards: ["map"],
    refusals: Xe
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: se("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: Xe
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: se("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: Xe
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: se("The step."), alt: be(240, "What the picture shows.") },
    boards: ["map"],
    refusals: Xe
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: me("The card the line starts at."), to: me("The card it points to."), label: be(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: qn()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: me("One card."), to: me("The other card.") },
    boards: ["lanes"],
    refusals: qn()
  },
  {
    kind: "connect_note",
    summary: "Draw a line between a card and an ordinary note of the slate (by the note’s id). The line stays when the card moves, and when either becomes the other.",
    intent: !1,
    fields: {
      card: me("The card."),
      note: be(64, "The id of an ordinary note on the slate."),
      direction: { type: "choice", values: ["to_note", "from_note"], optional: !0, about: "to_note (the default): the line points from the card to the note; from_note: from the note to the card." },
      label: be(200, "Words on the line.", !0)
    },
    boards: ["lanes"],
    refusals: qn()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: me("The card."), note: be(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: qn()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: me("The task."),
      duration: Ge("Its days, 1 to 60.", 60, 1, !0),
      lag: Ge("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: ye(["launch-plan"], U.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: me("The task that waits."), waitsOn: me("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ye(["launch-plan"], U.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: me("The task that waits."), waitsOn: me("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: ye(["launch-plan"], U.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: Ge("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: ye(["launch-plan"], U.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: me("The deal or line item."), amount: Ge("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: ye(["pipeline", "budget"], U.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: Ge("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: ye(["pipeline"], U.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: se("The team giving."), to: se("The team receiving."), amount: Ge("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: ye(["budget"], U.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: Ge("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: ye(["budget"], U.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn; on a poll a tally, a reveal of notes after an answer, or a card to write in). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: ye(["lanes", "pipeline"], U.noRules)
  },
  {
    kind: "set_rule",
    summary: "Change a rule: on, severity, max (a limit), to (a path), show (a tally), notes (a reveal), or maxChars and private (a write rule).",
    intent: !1,
    fields: {
      rule: be(64, "The rule id."),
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
    refusals: ye(["lanes", "pipeline"], U.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: be(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: ye(["lanes", "pipeline"], U.noRules) },
  {
    kind: "set_quiz",
    summary: "Make a board of columns a knowledge check, or change its questions: practice or graded, the column answer chips start in (tray), and its questions, one per stage. Grade them with an answer rule; answers are kept apart from the board.",
    intent: !1,
    fields: {
      mode: { type: "choice", values: ["practice", "graded"], optional: !0, about: "practice: the board may warn while chips are placed; graded: it says nothing until the attempt is submitted." },
      tray: se("The column answer chips start in.", !0),
      questions: { type: "list", max: 12, optional: !0, about: "Its questions: [{qid, prompt, lanes (2 to 5 column ids), labels? (what each column says on this question), cards (its answer chip ids)}]." }
    },
    boards: ["lanes"],
    refusals: ye(["lanes"], "Only a board of plain columns can be a knowledge check.")
  },
  {
    kind: "set_appearance",
    summary: "Change how the board looks, on every kind of board; it moves nothing. Give one or more of the looks, or a lane with a color.",
    intent: !0,
    fields: {
      emphasis: At(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: At(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: At(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: At(["normal", "large"], "Header text size."),
      fill: At(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: At(["normal", "compact"], "Card size."),
      lane: se("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: At([...Object.keys(Ut), "none"], "With lane: its color, or none for its own.")
    },
    boards: Ue,
    refusals: {}
  }
];
function At(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function qn() {
  return { ...ye(["lanes"], U.businessLines), "release-plan": U.lines, "customer-interviews": U.lines, "experiment-budget": U.lines, map: U.lines };
}
const fa = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", ti = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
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
} }, ha = (e, t) => typeof e == "number" ? e : (t && e[t]) ?? e.default;
function pa(e, t) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: ha(e.max, t) }, e.nullable), description: e.about };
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
        kind: { enum: ti.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: n,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: n,
        to: { type: "array", items: n, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: n,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: n,
        ...ti.keys
      }, description: e.about };
  }
}
const Ri = (e) => "optional" in e && e.optional === !0;
function pd(e) {
  const t = e ? Jn(re(e)) : void 0;
  return Ho.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, l]) => !Ri(l)).map(([l]) => l)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([l, c]) => [l, pa(c, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const l = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !l, i.accepted || (i.refusal = l ? U.notPoints : n.refusals[t]);
    }
    return i;
  });
}
const zn = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function ma(e, t) {
  const n = !!e.lanes[0]?.station, r = Bo(e.lanes, n ? zn.step : zn.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = Bo(e.cards, n ? zn.token : zn.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
  if (!n) return { lanes: r, cards: o };
  const i = e.cards.filter((c) => !c.free), l = (c) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(c.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(c.trim()) ? e.cards[0] : null;
  return { lanes: r, cards: {
    find: (c) => l(c) ?? o.find(c),
    attempt: (c) => l(c) ?? o.attempt(c),
    rank: (c) => l(c) ? 0 : o.rank(c)
  } };
}
class H {
  constructor(t, n, r = null, o, i, l) {
    this.reason = t, this.code = n, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = l;
  }
}
function Zn(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function ni(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function V(e, t, n = null, r) {
  try {
    return re(e);
  } catch (o) {
    throw new H(Zn(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function wa(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (Ri(o)) continue;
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
        if (!i || typeof i != "object" || typeof i.src != "string" || typeof i.alt != "string" || Object.keys(i).some((c) => c !== "src" && c !== "alt")) return l + "{src, alt} or null.";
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
        if (!Array.isArray(i) || i.length > o.max || !i.every((c) => typeof c == "string")) return l + "a list of up to " + o.max + " words.";
        break;
      case "list":
        if (!Array.isArray(i) || i.length > o.max || !i.every((c) => c && typeof c == "object" && !Array.isArray(c))) return l + "a list of up to " + o.max + " objects.";
        break;
      case "rule":
        if (!i || typeof i != "object" || Array.isArray(i) || typeof i.kind != "string") return l + "an object with a kind.";
        break;
    }
  }
  return null;
}
function ga(e, t, n, r, o) {
  const i = structuredClone(e), l = n === "map", c = n === "release-plan", u = ma(i, r), w = { lane: l ? "step" : "lane", card: l ? "token" : "card" };
  function m(d, I, S, C, N = null) {
    if (typeof S == "object") {
      const P = d.find((B) => B.id === S.id);
      if (!P) throw new H("That " + C + " is no longer on the workshop.", "gone", N);
      return P;
    }
    const M = d.find((P) => P.id === S);
    if (M) return M;
    try {
      return I.find(S);
    } catch (P) {
      if (!(P instanceof Hn)) throw P;
      const B = P.reason === "ambiguous" ? "ambiguous_reference" : P.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new H(P.message, B, N, void 0, P.candidates.length ? P.candidates : void 0);
    }
  }
  const b = (d, I = null) => m(i.lanes, u.lanes, d, "lane", I), A = (d, I = null) => m(i.cards, u.cards, d, "card", I), T = (d) => {
    try {
      return b(d);
    } catch {
      return null;
    }
  }, x = (d, I, S = {}, C = !0) => ({ board: d, said: I, changed: C, ...S }), L = (d) => gt(i, d), O = (d) => l ? "The presentation opens with " + W(d[0].label) + "." : "The presentation now runs " + d.map((I) => W(I.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return $e().edit(i, t, o, {
      lane: (d) => b(d),
      card: (d) => A(d),
      done: (d, I, S) => x(d, I, S),
      refuse: (d, I = {}) => {
        throw new H(d, I.code ?? "refused", I.laneId ?? null, I.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: d, tray: I, ...S } = t;
    if (I === void 0 && !Object.keys(S).length) throw new H("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const C = i.quiz;
    if (!C && (I === void 0 || S.questions === void 0)) throw new H("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const N = { mode: S.mode ?? C?.mode ?? "practice", tray: I === void 0 ? C.tray : b(I).id, questions: S.questions ?? C.questions }, M = V({ ...i, quiz: N }, n), P = M.quiz.questions.length, B = JSON.stringify(M.quiz) !== JSON.stringify(C ?? null);
    return x(M, "The knowledge check has " + P + (P === 1 ? " question" : " questions") + ", " + (M.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, B);
  }
  if (t.kind === "set_appearance") {
    const { kind: d, lane: I, ...S } = t;
    if (!Object.keys(S).length) throw new H("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (S.color === void 0 != (I === void 0)) throw new H("A color is for one column: name the column and the color.", "invalid_edit");
    let C;
    if (I !== void 0) {
      const M = typeof I == "string" ? I.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", P = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(Yn).find(([R, D]) => (typeof I == "object" ? I.id : M) === R || M === R.slice(2) || M === D.toLowerCase()) : void 0, B = P ? null : b(I);
      C = P ? { key: P[0], label: P[1] } : { key: B.id, label: B.label };
    }
    const N = ra(i, S, C);
    return x(N.board, N.said, C && !C.key.startsWith("q-") ? { laneId: C.key } : {}, N.changed);
  }
  if (_i.includes(n)) {
    t.kind === "add_card" && oi(t, n, b(t.lane).id);
    const d = {
      card: (S) => A(S),
      lane: (S) => b(S),
      refuse: (S, C = {}) => {
        throw new H(S, C.code ?? "refused", C.laneId ?? null, C.cardId, void 0, C.limits);
      },
      settle: (S, C = null, N) => V(S, n, C, N),
      done: (S, C, N) => x(S, C, N),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, I = Ne(n).edit(i, t, d);
    if (I) return I;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const d = V(i, n);
      return x(d, "Renamed the " + (l ? "map" : "workshop") + " to " + W(d.title) + ".");
    }
    case "rename_lane": {
      const d = b(t.lane), I = d.label;
      d.label = t.label;
      const S = V(i, n, d.id);
      return x(S, "Renamed " + W(I) + " to " + W(S.lanes.find((C) => C.id === d.id).label) + ".", { laneId: d.id });
    }
    case "rename_card": {
      const d = A(t.card), I = d.label;
      d.label = t.label;
      const S = V(i, n, d.laneId, d.id);
      return x(S, "Renamed " + W(I) + " to " + W(S.cards.find((C) => C.id === d.id).label) + ".", { laneId: d.laneId, cardId: d.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new H("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new H("A lane can hold from 1 to 24 cards.", "refused");
      let d;
      try {
        d = Fl(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (S) {
        throw new H(Zn(S.message, n), "refused");
      }
      const I = d.lanes[d.lanes.length - 1];
      return x(d, "Added the lane " + W(I.label) + ".", { laneId: I.id });
    }
    case "remove_lane": {
      const d = b(t.lane), I = i.cards.filter((S) => S.laneId === d.id);
      if (l) {
        if (I.length) throw new H(W(I[0].label) + " is at " + W(d.label) + ". Move it to another step first.", "refused", d.id);
        if (i.lanes.length <= 2) throw new H("A map needs at least two steps.", "refused", d.id);
      } else {
        if (I.length) throw new H(W(d.label) + " holds " + I.length + (I.length === 1 ? " card" : " cards") + ". Move or remove " + (I.length === 1 ? "it" : "them") + " first.", "refused", d.id);
        if (i.lanes.length <= 2) throw new H("A workshop needs at least two columns.", "refused", d.id);
      }
      i.lanes = i.lanes.filter((S) => S !== d);
      for (const S of i.lanes) S.station && (S.station.next = S.station.next.filter((C) => C !== d.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((S) => S !== d.id));
      for (const S of i.cards) S.allowedLaneIds && (S.allowedLaneIds = S.allowedLaneIds.filter((C) => C !== d.id));
      return jn(i, (S) => S.laneId === d.id), i.behaviour && (i.behaviour = $e().dropLane(i.behaviour, d.id)), i.weigh && (i.weigh.for === d.id || i.weigh.against === d.id) && ni(i), x(V(i, n), "Removed the " + w.lane + " " + W(d.label) + ".", { laneId: d.id });
    }
    case "add_card": {
      const d = b(t.lane);
      if (l) {
        if (t.allowedLanes !== void 0) throw new H(U.mapCardLanes, "not_on_this_board", d.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new H("A workshop can have up to 24 cards. Remove one first.", "refused", d.id);
          const R = An(i, "card");
          i.cards.push({ id: R, label: so(t.label?.trim() || Mt(i)), laneId: d.id, free: !0 });
          const D = V(i, n, d.id);
          return x(D, "Added " + W(D.cards.find((ae) => ae.id === R).label) + " to " + W(d.label) + ".", { laneId: d.id, cardId: R });
        }
        let N = t.label;
        if (N === void 0) {
          let R = i.cards.length + 1;
          for (; i.cards.some((D) => D.label === "Token " + R); ) R++;
          N = "Token " + R;
        }
        const M = new Set([...i.lanes, ...i.cards].map((R) => R.id));
        let P = 1;
        for (; M.has("token-" + P); ) P++;
        i.cards.push({ id: "token-" + P, label: N, laneId: d.id });
        const B = V(i, n, d.id);
        return x(B, "Added " + W(B.cards[B.cards.length - 1].label) + " at " + W(d.label) + ".", { laneId: d.id, cardId: "token-" + P });
      }
      if (oi(t, n, d.id), i.cards.length >= 24) throw new H("A workshop can have up to 24 cards. Remove one first.", "refused", d.id);
      if (d.capacity !== void 0 && L(d.id) >= d.capacity)
        throw new H(W(d.label) + " is full: it holds " + d.capacity + (d.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", d.id);
      const I = t.allowedLanes && [...new Set(t.allowedLanes.map((N) => b(N).id))];
      let S;
      try {
        S = Hl(i, d.id, { label: t.label?.trim() || Mt(i), ...I && { allowedLaneIds: I } });
      } catch (N) {
        throw new H(Zn(N.message, n), "refused", d.id);
      }
      const C = S.cards[S.cards.length - 1];
      return x(S, "Added " + (C.label ? W(C.label) : "an empty card") + " to " + W(d.label) + ".", { laneId: d.id, cardId: C.id });
    }
    case "remove_card": {
      const d = A(t.card);
      if (l && !d.free && i.cards.filter((I) => !I.free).length === 1) throw new H("A map needs at least one token.", "refused", d.laneId, d.id);
      if (c && i.cards.length === 1) throw new H("A release plan needs at least one feature.", "refused", d.laneId, d.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new H("A launch plan needs at least one task.", "refused", d.laneId, d.id);
      if (i.behaviour?.rules.some((I) => I.kind === "write" && I.card === d.id))
        throw new H(W(d.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", d.laneId, d.id);
      i.cards = i.cards.filter((I) => I !== d);
      for (const I of i.cards)
        I.dependsOn?.includes(d.id) && (I.dependsOn = I.dependsOn.filter((S) => S !== d.id), I.dependsOn.length || delete I.dependsOn);
      return jn(i, (I) => I.cardId === d.id), x(V(Dl(i, d.id), n, d.laneId), "Removed the " + w.card + " " + W(d.label) + ".", { laneId: d.laneId, cardId: d.id });
    }
    case "move_card": {
      const d = typeof t.lane == "object" ? i.lanes.find((C) => C.id === t.lane.id) ?? null : T(t.lane), I = A(t.card, d?.id ?? null), S = b(t.lane, I.laneId);
      return _(I, S, t.override === !0);
    }
    case "advance_card": {
      const d = A(t.card), I = i.lanes.find((C) => C.id === d.laneId), S = I.station.next.map((C) => i.lanes.find((N) => N.id === C)).filter((C) => !!C);
      if (!S.length) throw new H(W(d.label) + " is at " + W(I.label) + ", and no path leads on from there.", "refused", I.id, d.id);
      if (S.length > 1)
        throw new H("From " + W(I.label) + " the path goes to " + S.map((C) => W(C.label)).join(" or ") + ". Say which, such as “Move " + d.label + " to " + S[0].label + "”.", "refused", I.id, d.id);
      return _(d, S[0]);
    }
    case "set_lane_capacity": {
      const d = b(t.lane), I = i.behaviour && $e().setLimit(i, d.id, t.capacity, o);
      if (typeof I == "string") throw new H(I, "refused", d.id);
      if (I) return x(I, W(d.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: d.id });
      const S = l ? "token" : c ? "point" : "card";
      if (t.capacity === null)
        return delete d.capacity, x(V(i, n, d.id), l ? "Removed the limit at " + W(d.label) + "." : W(d.label) + " now holds any number of " + S + "s.", { laneId: d.id });
      const C = c ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > C)
        throw new H((l ? "A step" : "A lane") + " can hold from 1 to " + C + " " + S + "s.", "refused", d.id);
      const N = c ? i.cards.reduce((M, P) => M + (P.laneId === d.id ? P.points ?? 1 : 0), 0) : L(d.id);
      if (N > t.capacity)
        throw new H(W(d.label) + " already holds " + N + " " + S + (N === 1 ? "" : "s") + ". Move some " + (l ? "on" : "out") + " first, or choose a higher " + (c ? "budget" : "number") + ".", "refused", d.id);
      return d.capacity = t.capacity, x(V(i, n, d.id), W(d.label) + " now holds up to " + t.capacity + " " + S + (t.capacity === 1 ? "" : "s") + ".", { laneId: d.id });
    }
    case "set_card_lanes": {
      const d = A(t.card);
      if (t.lanes === null)
        return delete d.allowedLaneIds, x(V(i, n, d.laneId, d.id), W(d.label) + " can now go in any lane.", { laneId: d.laneId, cardId: d.id });
      const I = [...new Set(t.lanes.map((C) => b(C)))], S = i.lanes.find((C) => C.id === d.laneId);
      if (!I.includes(S)) throw new H(W(d.label) + " is in " + W(S.label) + " now. Include " + W(S.label) + ", or move the card first.", "refused", S.id, d.id);
      return d.allowedLaneIds = I.map((C) => C.id), x(V(i, n, d.laneId, d.id), W(d.label) + " can now go only in " + Ct(I.map((C) => W(C.label))) + ".", { laneId: d.laneId, cardId: d.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new H("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (ni(i), x(V(i, n), "The board counts cards again: it no longer weighs one column against another.")) : x(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new H("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const d = b(t.for), I = b(t.against);
      if (d === I) throw new H("Weigh two different columns against each other.", "refused", d.id);
      return i.weigh?.for === d.id && i.weigh.against === I.id ? x(i, W(d.label) + " is already weighed against " + W(I.label) + ".", { laneId: d.id }, !1) : (i.weigh = { for: d.id, against: I.id }, x(V(i, n, d.id), "Weighing " + W(d.label) + " against " + W(I.label) + ": each card counts its weight (1 if it has none).", { laneId: d.id }));
    }
    case "set_card_points": {
      const d = A(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new H(U.notPoints, "not_on_this_board", d.laneId, d.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > kn) throw new H("A card weighs from 1 to " + kn + ".", "refused", d.laneId, d.id);
        const I = Hi(d) === t.points && d.points !== void 0;
        return d.points = t.points, x(V(i, n, d.laneId, d.id), W(d.label) + " now weighs " + t.points + ".", { laneId: d.laneId, cardId: d.id }, !I);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new H("A feature takes from 1 to 24 points.", "refused", d.laneId, d.id);
      return d.points = t.points, x(V(i, n, d.laneId, d.id), W(d.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: d.laneId, cardId: d.id });
    }
    case "set_card_dependencies": {
      const d = A(t.card), I = [...new Set(t.dependsOn.map((C) => A(C)))], S = { laneId: d.laneId, cardId: d.id };
      if (t.mode === "remove") {
        const C = I.filter((N) => d.dependsOn?.includes(N.id));
        if (!C.length) throw new H(W(d.label) + " does not depend on " + Ct(I.map((N) => W(N.label))) + ".", "refused", d.laneId, d.id);
        return d.dependsOn = d.dependsOn.filter((N) => !C.some((M) => M.id === N)), d.dependsOn.length || delete d.dependsOn, x(V(i, n, d.laneId, d.id), W(d.label) + " no longer depends on " + Ct(C.map((N) => W(N.label))) + ".", S);
      }
      if (!I.length) {
        if (t.mode === "add") throw new H("Name the features " + W(d.label) + " depends on.", "refused", d.laneId, d.id);
        return delete d.dependsOn, x(V(i, n, d.laneId, d.id), W(d.label) + " no longer depends on anything.", S);
      }
      if (I.includes(d)) throw new H("A feature can’t depend on itself.", "refused", d.laneId, d.id);
      return d.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? d.dependsOn ?? [] : [], ...I.map((C) => C.id)])], x(V(i, n, d.laneId, d.id), W(d.label) + " now depends on " + Ct(I.map((C) => W(C.label))) + ".", S);
    }
    case "set_outcome": {
      const d = A(t.card), I = b(t.lane), S = i.signals ?? (i.signals = []), C = t.label, N = C === void 0 ? S.filter((R) => R.cardId === d.id && R.laneId === I.id) : S.filter((R) => R.cardId === d.id && R.label.toLowerCase() === C.toLowerCase());
      if (C !== void 0 && N.length > 1) throw new H("Two outcomes on this card have that name.", "refused", I.id, d.id);
      if (!N.length && S.length >= 24) throw new H("A workshop can have up to 24 outcomes. Remove one first.", "refused", I.id, d.id);
      let M = 1;
      for (; S.some((R) => R.id === "signal-" + M); ) M++;
      const B = { label: C ?? N[0]?.label ?? (d.label + " in " + I.label).slice(0, 80).trim(), cardId: d.id, laneId: I.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return N.length ? Object.assign(N[0], B) : S.push({ id: "signal-" + M, ...B }), x(V(i, n, I.id, d.id), "When " + W(d.label) + " is in " + W(I.label) + " the workshop says " + W(t.whenPresent) + ". Otherwise it says " + W(t.whenAbsent) + ".", { laneId: I.id, cardId: d.id });
    }
    case "remove_outcome": {
      const d = A(t.card), I = (i.signals ?? []).filter((S) => S.cardId === d.id);
      if (t.outcome === void 0) {
        if (!I.length) throw new H(W(d.label) + " has no outcome to remove.", "refused", d.laneId, d.id);
        jn(i, (S) => S.cardId === d.id);
      } else {
        const S = m(I, Bo(I, "outcomes?", "outcome"), t.outcome, "outcome", d.laneId);
        jn(i, (C) => C.id === S.id);
      }
      return x(V(i, n, d.laneId, d.id), "Removed the outcome from " + W(d.label) + ".", { laneId: d.laneId, cardId: d.id });
    }
    case "set_presentation_order": {
      const d = t.lanes.map((I) => b(I));
      if (d.length !== i.lanes.length || new Set(d).size !== i.lanes.length) throw new H("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = d.map((I) => I.id), x(V(i, n), O(d));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new H("Say before or after, not both.", "invalid_edit");
      const d = b(t.lane), I = t.before ?? t.after, S = I === void 0 ? void 0 : b(I);
      if (S && S.id === d.id) throw new H("Choose two different scenes.", "refused", d.id);
      const C = gr(i).filter((N) => N.id !== d.id);
      return C.splice(S ? C.findIndex((N) => N.id === S.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, d), i.presentationOrder = C.map((N) => N.id), x(V(i, n, d.id), O(C), { laneId: d.id });
    }
    case "add_station": {
      const d = b(t.from);
      let I;
      try {
        I = Li(i, d.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (C) {
        throw new H(C.message, "refused", d.id);
      }
      const S = I.lanes[I.lanes.length - 1];
      return x(I, "Added a path from " + W(d.label) + " to " + W(S.label) + ".", { laneId: S.id });
    }
    case "insert_station": {
      const d = b(t.before), I = t.from === void 0 ? void 0 : b(t.from), S = I ? [I] : i.lanes.filter((M) => M.station.next.includes(d.id));
      if (I && !I.station.next.includes(d.id))
        throw new H("There is no path from " + W(I.label) + " to " + W(d.label) + ". Try “Add " + t.label + " after " + I.label + "”.", "refused", I.id);
      if (!S.length) throw new H("Nothing leads to " + W(d.label) + " yet. Try “Add " + t.label + " after " + d.label + "”.", "refused", d.id);
      let C;
      try {
        C = Li(i, S[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (M) {
        throw new H(M.message, "refused", d.id);
      }
      const N = C.lanes[C.lanes.length - 1];
      for (const M of C.lanes)
        S.some((P) => P.id === M.id) && (M.station.next = [...new Set(M.station.next.map((P) => P === d.id ? N.id : P))]);
      return N.station.next = [d.id], x(V(C, n, N.id), "Added " + W(N.label) + " before " + W(d.label) + ".", { laneId: N.id });
    }
    case "connect_stations": {
      const d = b(t.from), I = b(t.to);
      if (d.id === I.id) throw new H("Connect two different steps.", "refused", d.id);
      return d.station.next.includes(I.id) ? x(i, W(d.label) + " already leads to " + W(I.label) + ".", { laneId: d.id }, !1) : (d.station.next.push(I.id), x(V(i, n, d.id), "Connected " + W(d.label) + " to " + W(I.label) + ".", { laneId: d.id }));
    }
    case "disconnect_stations": {
      const d = b(t.from), I = b(t.to);
      if (!d.station.next.includes(I.id)) throw new H("There is no path between " + W(d.label) + " and " + W(I.label) + ".", "refused", d.id);
      return d.station.next = d.station.next.filter((S) => S !== I.id), x(V(i, n, d.id), "Removed the path from " + W(d.label) + " to " + W(I.label) + ".", { laneId: d.id });
    }
    case "set_station_outcome": {
      const d = b(t.station);
      return d.station.outcome = t.outcome, x(V(i, n, d.id), "Changed what happens at " + W(d.label) + ".", { laneId: d.id });
    }
    case "set_station_position": {
      const d = b(t.station);
      return Object.assign(d.station, { column: t.column, row: t.row }), x(V(i, n, d.id), "Moved " + W(d.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: d.id });
    }
    case "set_station_image": {
      const d = b(t.station);
      return t.image === null ? (delete d.station.image, x(V(i, n, d.id), "Removed the image at " + W(d.label) + ".", { laneId: d.id })) : (d.station.image = { src: t.image.src, alt: t.image.alt }, x(V(i, n, d.id), "Updated the image at " + W(d.label) + ".", { laneId: d.id }));
    }
    case "set_station_image_alt": {
      const d = b(t.station);
      if (!d.station.image) throw new H("Add a station image before changing its description.", "refused", d.id);
      return d.station.image.alt = t.alt, x(V(i, n, d.id), "Updated the image description at " + W(d.label) + ".", { laneId: d.id });
    }
    case "connect_cards":
    case "connect_note": {
      const d = A(t.card);
      let I = d.id, S, C;
      if (t.kind === "connect_cards") {
        const R = A(t.to, d.laneId);
        if (R.id === d.id) throw new H("A line joins two different cards.", "refused", d.laneId, d.id);
        S = R.id, C = W(R.label);
      } else {
        const R = t.note.trim();
        if (i.cards.some((D) => D.id === R) || i.lanes.some((D) => D.id === R))
          throw new H("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", d.laneId, d.id);
        S = R, C = "the note " + R, t.direction === "from_note" && ([I, S] = [S, I]);
      }
      const N = ys(i, I, S, t.label ? { label: t.label } : {}), M = gn(i, N);
      if (M) throw new H(M, "refused", d.laneId, d.id);
      const P = Kn(i, N), B = I === d.id;
      return x(
        P,
        B ? "Drew a line from " + W(d.label) + " to " + C + "." : "Drew a line from " + C + " to " + W(d.label) + ".",
        { laneId: d.laneId, cardId: d.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const d = A(t.card), I = t.kind === "disconnect_cards" ? A(t.to, d.laneId).id : t.note.trim(), S = t.kind === "disconnect_cards" ? W(i.cards.find((M) => M.id === I).label) : "the note " + I, C = (M) => M.parentId === d.id && M.childId === I || M.parentId === I && M.childId === d.id, N = i.lines ?? [];
      return N.some(C) ? (i.lines = N.filter((M) => !C(M)), x(V(i, n, d.laneId, d.id), "Took away the line between " + W(d.label) + " and " + S + ".", { laneId: d.laneId, cardId: d.id })) : x(e, W(d.label) + " and " + S + " are not joined by a line.", { laneId: d.laneId, cardId: d.id }, !1);
    }
  }
  throw new H("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function _(d, I, S = !1) {
    const C = { laneId: I.id, cardId: d.id };
    if (d.laneId === I.id)
      return x(e, W(d.label) + " is already " + (l ? "at " : "in ") + W(I.label) + ".", C, !1);
    const N = Lt(e, d.id, I.id);
    if (!N) {
      const M = nt(e, d.id, I.id) ?? "That move is not available.", P = xn(e, d.id, I.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (S && P) return x(V(P, n, I.id, d.id), "Moved " + W(d.label) + " to " + W(I.label) + " anyway. " + M, C);
      const B = new H(M, "refused", I.id, d.id);
      throw P && (B.overridable = !0), B;
    }
    return x(V(N, n, I.id, d.id), "Moved " + W(d.label) + " to " + W(I.label) + ".", C);
  }
}
function oi(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new H(r === "amount" ? U.notAmounts : U.notTasks, "not_on_this_board", n);
}
function jn(e, t) {
  e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function De(e, t, n = {}) {
  const r = (b) => ({ refused: { index: 0, kind: null, laneId: null, ...b } });
  let o;
  try {
    o = re(e);
  } catch (b) {
    return r({ reason: "The workshop cannot be read: " + (b instanceof Error ? b.message : String(b)), code: "invalid_board" });
  }
  if (!Array.isArray(t) || t.length < 1 || t.length > 50) return r({ reason: "Send 1 to 50 edits.", code: "invalid_edit" });
  const i = o, l = [], c = [], u = { by: (n.actor?.by ?? "an agent").slice(0, 80), at: n.now ?? (/* @__PURE__ */ new Date()).toISOString(), via: n.actor?.via ?? "exec" };
  for (const [b, A] of t.entries()) {
    const T = A?.kind, x = Ho.find((N) => N.kind === T);
    if (!A || typeof A != "object" || !x)
      return r({
        index: b,
        kind: typeof T == "string" ? T : null,
        code: "invalid_edit",
        reason: "There is no edit called " + W(String(T)) + ". The edits are " + Ct(Ho.map((N) => N.kind)) + "."
      });
    const L = wa(A, x);
    if (L) return r({ index: b, kind: x.kind, code: "invalid_edit", reason: L });
    const O = Jn(o);
    if (!x.boards.includes(O))
      return r({ index: b, kind: x.kind, code: "not_on_this_board", reason: x.refusals[O] ?? "This workshop does not take " + x.kind + "." });
    const _ = (A.kind === "move_card" || A.kind === "set_task" || A.kind === "nest_card" || A.kind === "place_tile") && A.override !== !0, d = (N, M) => {
      if (!_ || N !== "refused") return { reason: M };
      const P = De(o, [{ ...A, override: !0 }], n);
      return "refused" in P ? { reason: M } : { reason: P.report.overrides?.[0]?.sentence ?? M, overridable: !0 };
    };
    let I;
    try {
      I = ga(o, A, O, n.selection, u);
    } catch (N) {
      if (!(N instanceof H)) throw N;
      const M = N.overridable ? { reason: N.reason, overridable: !0 } : d(N.code, N.reason);
      return r({
        index: b,
        kind: x.kind,
        ...M,
        code: N.code,
        laneId: N.laneId,
        ...N.cardId && { cardId: N.cardId },
        ...N.candidates && { candidates: N.candidates },
        ...N.limits && { limits: N.limits }
      });
    }
    const S = o.behaviour && !fa(x.kind) && x.kind !== "set_appearance" ? $e().check(o, I.board) : null;
    if (S && "refused" in S)
      return r({ index: b, kind: x.kind, ...d("refused", S.refused.sentence), code: "refused", laneId: S.refused.laneId, cardId: S.refused.cardId });
    const C = ba(o, I.board);
    if (C) return r({ index: b, kind: x.kind, reason: C, code: "not_on_this_board", laneId: I.laneId ?? null });
    if (A.override === !0)
      for (const N of I.board.cards)
        N.override && $l(o, N) && c.push({ index: b, cardId: N.id, laneId: N.laneId, fromLaneId: N.override.from, sentence: N.override.sentence });
    o = I.board, l.push({
      index: b,
      kind: x.kind,
      said: I.said,
      changed: I.changed ?? !0,
      ...I.laneId && { laneId: I.laneId },
      ...I.cardId && { cardId: I.cardId }
    });
  }
  const w = new Map(i.cards.map((b) => [b.id, b.laneId])), m = o.cards.flatMap((b) => {
    const A = w.get(b.id);
    return A === void 0 || A === b.laneId ? [] : [{ cardId: b.id, fromLaneId: A, toLaneId: b.laneId }];
  });
  return { workshop: o, report: { edits: l, movedCards: m, ...c.length && { overrides: c } } };
}
function ya(e, t) {
  const n = ce(e);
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
    const i = Ne(n).fixed?.(e, t);
    if (i) return i;
    const l = e.lanes.find((c) => {
      const u = t.lanes.find((w) => w.id === c.id);
      return c.floor !== u.floor || c.cap !== u.cap || c.capacity !== u.capacity;
    });
    if (l) return `${l.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? U.launchLanes : n && Ne(n).fixed?.(e, t) || null;
}
const ka = {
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
function ba(e, t) {
  const n = re(e), r = Jn(n);
  let o;
  try {
    o = re(t);
  } catch (u) {
    return Zn(u instanceof Error ? u.message : String(u), r);
  }
  const i = Jn(o), l = (u, w) => u.lanes.length === w.lanes.length && u.lanes.every((m) => w.lanes.some((b) => b.id === m.id)), c = (u, w) => u.lanes.every((m, b) => w.lanes[b]?.id === m.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return l(n, o) ? U.keepsCards : U.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !c(n, o)) return U.keepsOrder;
  if (ce(n) && i === r && r !== "grid" && !(l(n, o) && c(n, o))) return Fo[r];
  if (ce(n) && i === r) {
    const u = ya(n, o);
    if (u) return u;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!l(n, o)) return U.releaseLanes;
    if (!c(n, o)) return U.releaseOrder;
    if (o.cards.some((u) => !n.cards.some((w) => w.id === u.id))) return U.releaseCards;
  }
  return r !== i ? "This board is a " + ka[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? $e().replacement(n, o) : null;
}
const va = ["single", "multi", "truefalse", "order", "match", "sort"], Te = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), xa = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, K = (e) => {
  throw new Error(e);
}, mt = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : K(t), ht = (e, t) => typeof e == "string" && xa.test(e) ? e : K(t);
function Go(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? K(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? K("Use plain text without control characters.") : e.trim();
}
const tt = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && K(n + " does not take " + r + ".");
}, Ia = (e) => e + (e % 10 === 1 && e % 100 !== 11 ? "st" : e % 10 === 2 && e % 100 !== 12 ? "nd" : e % 10 === 3 && e % 100 !== 13 ? "rd" : "th");
function Aa(e, t, n) {
  const r = mt(e, "A knowledge check’s questions are an object.");
  tt(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && K("A knowledge check is for practice or graded.");
  const o = ht(r.tray, "Name the column answer chips start in.");
  t.includes(o) || K("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > Te.questions) && K("A knowledge check has 1 to " + Te.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), c = r.questions.map((u, w) => {
    const m = mt(u, "A question is an object.");
    tt(m, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const b = ht(m.qid, "Question IDs are short alphanumeric slugs.");
    l.has(b) && K("Each question has its own ID."), l.add(b);
    const A = Go(m.prompt, Te.prompt, "Question " + (w + 1));
    (!Array.isArray(m.lanes) || m.lanes.length < 2 || m.lanes.length > Te.columns) && K("Question " + (w + 1) + " has 2 to " + Te.columns + " columns to answer in.");
    const T = m.lanes.map((L) => ht(L, "Name a question’s columns by their IDs."));
    new Set(T).size !== T.length && K("Question " + (w + 1) + " names each column once."), T.some((L) => !t.includes(L)) && K("Question " + (w + 1) + " names a column that is not on the board."), T.includes(o) && K("Answer chips start in " + o + ", so it is not a choice.");
    const x = { qid: b, prompt: A, lanes: T, cards: [] };
    return m.labels !== void 0 && ((!Array.isArray(m.labels) || m.labels.length !== T.length) && K("Question " + (w + 1) + " says what each of its columns says, one each."), x.labels = m.labels.map((L) => Go(L, Te.label, "A choice"))), (!Array.isArray(m.cards) || m.cards.length < 1 || m.cards.length > Te.sortCards) && K("Question " + (w + 1) + " has 1 to " + Te.sortCards + " answer chips."), x.cards = m.cards.map((L) => {
      const O = ht(L, "Name a question’s answer chips by their IDs.");
      return n.includes(O) || K("Question " + (w + 1) + " names an answer chip that is not on the board."), i.has(O) && K("Each answer chip answers one question."), i.add(O), O;
    }), x;
  });
  return { mode: r.mode, tray: o, questions: c };
}
function md(e, t) {
  const n = t.quiz ?? K("Make the board a knowledge check first: it needs its questions.");
  (!Array.isArray(e) || e.length < 1 || e.length > Te.questions) && K("An answer rule grades 1 to " + Te.questions + " questions.");
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  return e.map((i) => {
    const l = mt(i, "A question is an object.");
    ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs"].some((L) => L in l) && K("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), tt(l, ["qid", "type", "keyRef", "explain"], "A question");
    const c = ht(l.qid, "Question IDs are short alphanumeric slugs.");
    r.has(c) && K("The answer rule grades each question once."), r.add(c);
    const u = n.questions.find((L) => L.qid === c) ?? K("There is no question " + c + " on this board."), w = n.questions.indexOf(u) + 1;
    va.includes(l.type) || K("A question is single, multi, truefalse, order, match or sort.");
    const m = l.type, b = u.cards.length, A = u.lanes.length;
    (m === "single" || m === "truefalse") && b !== 1 && K("Question " + w + " takes one answer, so it has one answer chip."), m === "truefalse" && A !== 2 && K("Question " + w + " is true or false, so it has two columns."), (m === "multi" || m === "order") && b !== A && K("Question " + w + " has one answer chip for each of its " + A + " columns."), m === "match" && b > Te.matchCards && K("Question " + w + " matches 1 to " + Te.matchCards + " chips."), m === "sort" && (b < 2 || b > Te.sortCards) && K("Question " + w + " sorts 2 to " + Te.sortCards + " chips into its columns."), m !== "sort" && m !== "single" && m !== "multi" && A > 4 && K("Question " + w + " has 2 to 4 columns to answer in.");
    const T = ht(l.keyRef, "Name where a question’s answer is kept with a short slug.");
    o.has(T) && K("Each question keeps its answer under its own name."), o.add(T);
    const x = { qid: c, type: m, keyRef: T };
    return l.explain !== void 0 && (x.explain = Go(l.explain, Te.explain, "An explanation")), x;
  });
}
function Wi(e, t, n) {
  const r = mt(n, "An answer is an object."), o = (u) => typeof u == "string" && e.lanes.includes(u) ? u : K("An answer names one of the question’s own columns."), i = (u) => typeof u == "string" && e.cards.includes(u) ? u : K("An answer names the question’s own answer chips.");
  if (t === "single" || t === "truefalse")
    return tt(r, ["lane"], "This answer"), { lane: o(r.lane) };
  if (t === "multi") {
    tt(r, ["lanes"], "This answer"), (!Array.isArray(r.lanes) || r.lanes.length < 1 || r.lanes.length > e.lanes.length) && K("A choose-all answer names 1 to " + e.lanes.length + " columns.");
    const u = r.lanes.map(o);
    return new Set(u).size !== u.length && K("Name each column once."), { lanes: u };
  }
  if (t === "order") {
    tt(r, ["order"], "This answer"), (!Array.isArray(r.order) || r.order.length !== e.cards.length) && K("An order answer lists every chip once, first to last.");
    const u = r.order.map(i);
    return new Set(u).size !== u.length && K("An order answer lists every chip once, first to last."), { order: u };
  }
  if (t === "sort") {
    tt(r, ["lanes"], "This answer");
    const u = mt(r.lanes, "A sort answer puts every chip in one of the question’s columns.");
    Object.keys(u).length !== e.cards.length && K("A sort answer puts every chip in one of the question’s columns.");
    const w = {};
    for (const [m, b] of Object.entries(u)) w[i(m)] = o(b);
    return { lanes: w };
  }
  tt(r, ["pairs"], "This answer");
  const l = mt(r.pairs, "A match answer pairs every chip with a column.");
  Object.keys(l).length !== e.cards.length && K("A match answer pairs every chip with a column.");
  const c = {};
  for (const [u, w] of Object.entries(l)) c[i(u)] = o(w);
  return { pairs: c };
}
function oo(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
function wd(e, t) {
  const n = mt(t, "The answers are an object, by keyRef."), r = oo(e) ?? K("This board is not a knowledge check: it has no answer rule."), o = {};
  for (const [i, l] of Object.entries(n)) {
    const c = r.questions.find((w) => w.keyRef === i) ?? K("No question on this board keeps its answer under " + i + "."), u = e.quiz.questions.find((w) => w.qid === c.qid);
    o[i] = Wi(u, c.type, l);
  }
  return o;
}
function qi(e, t) {
  const n = e.quiz ?? K("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && K("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = mt(o, "A placement is an object.");
    tt(i, ["cardId", "laneId", "index"], "A placement");
    const l = ht(i.cardId, "A placement names a chip by its ID."), c = ht(i.laneId, "A placement names a column by its ID."), u = n.questions.find((m) => m.cards.includes(l)) ?? K("That chip is not an answer on this board.");
    r.has(l) && K("Place each chip once."), r.add(l), c !== n.tray && !u.lanes.includes(c) && K("That chip answers question " + (n.questions.indexOf(u) + 1) + ": put it in one of its columns.");
    const w = i.index === void 0 ? 0 : i.index;
    return (typeof w != "number" || !Number.isInteger(w) || w < 0 || w > 24) && K("A placement’s place is a whole number from 0 to 24."), { cardId: l, laneId: c, index: w };
  });
}
function gd(e, t) {
  const n = qi(e, t), r = new Map(n.map((u) => [u.cardId, u])), o = e.cards.map((u) => r.has(u.id) ? { ...u, laneId: r.get(u.id).laneId } : { ...u }), i = (u, w) => r.has(u.id) ? r.get(u.id).index : 25 + w, l = o.map((u, w) => ({ card: u, i: w, r: i(u, w) })), c = e.lanes.flatMap((u) => l.filter((w) => w.card.laneId === u.id).sort((w, m) => w.r - m.r || w.i - m.i).map((w) => w.card));
  return { ...e, cards: c };
}
function yd(e, t) {
  const n = e.quiz ?? K("This board is not a knowledge check."), r = n.questions.find((w) => w.qid === t) ?? K("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((w) => o.has(w.id)).map((w) => {
    const m = r.lanes.indexOf(w.id);
    return m >= 0 && r.labels ? { ...w, label: r.labels[m] } : { ...w };
  }), l = new Set(r.cards), c = oo(e), u = e.behaviour && c ? { ...e.behaviour, rules: e.behaviour.rules.map((w) => w.id === c.id ? { ...w, questions: c.questions.filter((m) => m.qid === t) } : w) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((w) => l.has(w.id)).map((w) => ({ ...w })),
    quiz: { ...n, questions: [{ ...r }] },
    ...u && { behaviour: u }
  };
}
const jt = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function kd(e, t, n) {
  const r = e.quiz ?? K("This board is not a knowledge check."), o = oo(e) ?? K("This board is not a knowledge check: it has no answer rule."), i = qi(e, t), l = new Map(i.filter((u) => u.laneId !== r.tray).map((u) => [u.cardId, u.laneId])), c = o.questions.map((u) => {
    const w = r.questions.find((S) => S.qid === u.qid), m = r.questions.indexOf(w) + 1, b = n[u.keyRef] ?? K("Question " + m + " has no answer kept yet. Ask an editor to set it."), A = Wi(w, u.type, b), T = {};
    let x = 0, L = 1, O = "";
    const _ = w.cards.filter((S) => l.has(S));
    if (u.type === "single" || u.type === "truefalse") {
      const S = A.lane;
      for (const C of _) T[C] = l.get(C) === S;
      x = _.length && T[_[0]] ? 1 : 0, _.length || (O = "No answer yet.");
    } else if (u.type === "multi") {
      const S = new Set(A.lanes), C = new Set(_.map((P) => l.get(P)));
      L = w.lanes.length, x = w.lanes.filter((P) => C.has(P) === S.has(P)).length;
      for (const P of _) T[P] = S.has(l.get(P));
      const N = [...S].filter((P) => !C.has(P)).length, M = [...C].filter((P) => !S.has(P)).length;
      x < L && (O = [M && jt(M, "choice") + " should not be chosen", N && jt(N, "more choice") + " to choose"].filter(Boolean).join(", ") + ".");
    } else if (u.type === "order") {
      const S = A.order;
      L = S.length, S.forEach((C, N) => {
        l.has(C) && (T[C] = l.get(C) === w.lanes[N], T[C] && (x += 1));
      }), x < L && (O = jt(x, "chip") + " of " + L + " in the right place.");
    } else if (u.type === "sort") {
      const S = A.lanes;
      L = w.cards.length;
      for (const C of w.cards)
        l.has(C) && (T[C] = l.get(C) === S[C], T[C] && (x += 1));
      x < L && (O = jt(x, "chip") + " of " + L + " sorted right.");
    } else {
      const S = A.pairs;
      L = w.cards.length;
      for (const C of w.cards)
        l.has(C) && (T[C] = l.get(C) === S[C], T[C] && (x += 1));
      x < L && (O = jt(x, "match", "matches") + " of " + L + " right.");
    }
    const d = x === L, I = [d ? "Question " + m + ": right." : "Question " + m + ": not quite. " + O, u.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    return { qid: u.qid, type: u.type, correct: d, points: x, max: L, sentence: I, marks: T };
  });
  return { score: c.reduce((u, w) => u + w.points, 0), max: c.reduce((u, w) => u + w.max, 0), perQuestion: c };
}
function bd(e) {
  return e.score + " of " + e.max;
}
const ri = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function vd(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? ri.right : ri.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
function xd(e) {
  return "Grades " + jt(e.questions.length, "question") + ". The answers are kept apart from the board.";
}
function Id(e, t, n) {
  const r = e.quiz;
  if (!r || r.mode !== "practice" || n.to === r.tray) return null;
  const o = r.questions.find((m) => m.cards.includes(n.card.id));
  if (!o) return null;
  const i = r.questions.indexOf(o) + 1, l = o.lanes.indexOf(n.to);
  if (l < 0) return { sentence: "That chip answers question " + i + ". Put it in one of its own columns." };
  const c = o.labels?.[l] ?? e.lanes.find((m) => m.id === n.to)?.label ?? Ia(l + 1), u = oo(e)?.questions.find((m) => m.qid === o.qid), w = t.cards.filter((m) => m.id !== n.card.id && m.laneId === n.to && o.cards.includes(m.id));
  return u && (u.type === "order" || u.type === "single" || u.type === "truefalse") && w.length ? { sentence: c + " already holds an answer to question " + i + "." } : null;
}
const Sa = ["after-answer", "always", "host"];
function Ad(e) {
  if (!Sa.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function Ca(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e, r = Object.keys(n).find((l) => l !== "counts" && l !== "viewer");
  if (r) throw new Error("A tally does not take " + r + ".");
  if (n.viewer !== void 0 && n.viewer !== "host") throw new Error("A tally’s viewer is the host or left out.");
  const o = n.viewer === "host" ? { viewer: "host" } : {};
  if (n.counts === void 0) return o;
  if (!n.counts || typeof n.counts != "object" || Array.isArray(n.counts)) throw new Error("A tally counts by column.");
  const i = {};
  for (const [l, c] of Object.entries(n.counts)) {
    if (!t.includes(l)) throw new Error("A tally counts a column that is not on the board.");
    if (typeof c != "number" || !Number.isInteger(c) || c < 0 || c > 1e9) throw new Error("A tally counts whole numbers.");
    i[l] = c;
  }
  return { ...o, counts: i };
}
function Sd(e) {
  return e.show === "always" ? "Each column shows what share of everyone chose it." : e.show === "host" ? "Only the host sees what share of everyone chose each column." : "Each column shows what share of everyone chose it, once you have answered.";
}
function Oa(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function zi(e) {
  const t = e.quiz;
  if (!t) return !0;
  const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
  return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function La(e) {
  const t = e.quiz?.tray, n = {};
  for (const r of e.lanes)
    r.id !== t && (n[r.id] = e.tally?.counts ? e.tally.counts[r.id] ?? 0 : e.cards.filter((o) => o.laneId === r.id).length);
  return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function Ta(e, t, n) {
  const r = new Set(e.behaviour?.rules.filter((b) => b.kind === "write" && b.on).map((b) => b.card) ?? []), o = e.cards.filter((b) => b.laneId === t);
  if (r.size && o.length && o.every((b) => r.has(b.id))) return n ? "Your answer" : "";
  const i = Oa(e);
  if (!i || t === e.quiz?.tray) return null;
  const l = e.tally?.viewer === "host";
  if (i.show === "host" && !l) return null;
  if (i.show === "after-answer" && !l && !zi(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: c, total: u } = La(e), w = c[t] ?? 0, m = u ? Math.round(100 * w / u) : 0;
  return n ? m + " percent, " + w + " of " + u : m + "% · " + w;
}
const Ma = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), Uo = (e) => {
  const [t, n, r] = e.map(Ma);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, Ea = (e, t) => {
  const [n, r] = [Uo(e), Uo(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function ji(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; Uo(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(Ea(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const ii = Object.freeze({
  backgroundColor: Lo.sticky.style.backgroundColor,
  textColor: Lo.sticky.style.foregroundColor,
  borderColor: ji(Lo.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), Cd = "#fffdf6", $a = 48, Dt = 44, un = 4, $o = 40, Di = 22, Na = 84, Pa = (e) => Math.min(Dt, Math.max(Di, Math.ceil(e * 1.45) + 14)), Bi = 98, _a = 88, Ra = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function Fi(e, t, n, r = 228, o = Di, i = !0) {
  if (!i) {
    const m = Math.min(r, n), b = t + Bi - un - o, A = { x: e + 8, y: t + 6, width: r, height: Math.max($o, b - un - (t + 6)) }, T = { x: e + 8 + Math.round((r - m) / 2), y: b, width: m, height: o };
    return { label: A, counter: T, strip: { x: e + 8, y: A.y + $o + un, width: r, height: Dt } };
  }
  const l = { x: e + 8, y: t + 6, width: r - $a, height: $o }, c = l.y + l.height + un, u = Math.min(Na, n), w = { x: e + 8 + r - Dt - un - u, y: c + (Dt - o) / 2, width: u, height: o };
  return { label: l, counter: w, strip: { x: e + 8, y: c, width: r, height: Dt } };
}
function si(e, t, n, r) {
  for (let w = t; w > 11; w--) {
    const m = Math.max(1, Math.floor(n / (w * 0.55)));
    if (e.split(`
`).reduce((A, T) => A + Math.max(1, Math.ceil(T.length / m)), 0) * w * 1.3 <= r) return { text: e, fontSize: w };
  }
  const o = Math.min(t, 11), l = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= l) return { text: e, fontSize: o };
  const c = e.slice(0, Math.max(1, l - 1)), u = c.lastIndexOf(" ");
  return { text: (u > l / 2 ? c.slice(0, u) : c).trimEnd() + "…", fontSize: o };
}
function Od(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function Wa(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), l = e.find((u) => u.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((u) => u.name === "caption-" + i) : void 0), c = l?.name.startsWith("lane-") ? e.find((u) => u.name === "caption-" + i && u.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...l && { label: r(l) }, ...c && { caption: r(c) } };
  }) };
}
const kn = 5, Hi = (e) => e.points ?? 1;
function Ko(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? Hi(r) : 0), 0);
}
function qa(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (u) => ({ laneId: u, label: e.lanes.find((w) => w.id === u)?.label ?? u, weight: Ko(e, u) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, l = i > 0 ? "for" : i < 0 ? "against" : "even", c = !r.weight && !o.weight ? "Nothing weighed yet" : l === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (l === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: l, score: i, words: c };
}
function za(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= kn ? { label: n[1].trim(), weight: r } : { label: t };
}
const Ld = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function Td(e) {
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
    let c = i.after;
    for (; c !== null; ) {
      if (l.has(c) || !r.has(c) || o.includes(i.id) && !o.includes(c)) return null;
      l.add(c), c = r.get(c).after;
    }
  }
  return { kind: "moon-gallery", version: 1, panels: n, hung: o };
}
function ja(e, t) {
  const n = e.panels.find((r) => r.id === t);
  return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function Md(e, t) {
  return ja(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const Gi = ["firstPrint", "secondPrint", "thirdPrint"], Ui = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function Ed(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const t = e;
  if (t.kind !== void 0 && t.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (t.version !== 1) throw new Error("Unknown darkroom version.");
  if (t.route !== null && t.route !== "start" && t.route !== "opener") throw new Error("Unknown return path.");
  const n = { ...Ui, route: t.route };
  for (const r of Gi) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function $d(e = new URLSearchParams()) {
  const t = { ...Ui };
  for (const r of Gi) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (t[r] = o);
  }
  const n = e.get("route");
  return (n === "start" || n === "opener") && (t.route = n), t;
}
function Nd(e) {
  const t = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + t;
}
const Ot = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), Da = /^[A-Za-z0-9][A-Za-z0-9_:.-]{0,127}$/;
function Pd(e) {
  if (e.after !== "answer") throw new Error("A reveal shows its notes after an answer.");
  if (!Array.isArray(e.notes) || e.notes.length < 1 || e.notes.length > Ot.revealNotes)
    throw new Error("A reveal shows 1 to " + Ot.revealNotes + " notes.");
  const t = e.notes.map((n) => {
    if (typeof n != "string" || !Da.test(n)) throw new Error("A reveal names its notes by their IDs.");
    return n;
  });
  if (new Set(t).size !== t.length) throw new Error("A reveal names each note once.");
  return { after: "answer", notes: t };
}
function _d(e, t) {
  if (typeof e.card != "string" || !t.cards.some((r) => r.id === e.card)) throw new Error("A write rule names a card that is on the board.");
  if (t.quiz?.questions.some((r) => r.cards.includes(e.card))) throw new Error("An answer chip moves; it is not written in. Name another card.");
  const n = e.maxChars;
  if (typeof n != "number" || !Number.isInteger(n) || n < Ot.writeMin || n > Ot.writeMax)
    throw new Error("A written answer has room for " + Ot.writeMin + " to " + Ot.writeMax + " characters.");
  if (e.private !== void 0 && typeof e.private != "boolean") throw new Error("A written answer is private or not.");
  return { card: e.card, maxChars: n, private: e.private !== !1 };
}
const Ba = (e, t) => e + " " + t + (e === 1 ? "" : "s");
function Rd(e) {
  return (e.notes.length === 1 ? "One note stays hidden" : Ba(e.notes.length, "note") + " stay hidden") + " until you answer.";
}
function Wd(e, t) {
  const n = t.cards.find((o) => o.id === e.card), r = t.lanes.find((o) => o.id === n?.laneId)?.label;
  return (r ? "The card in " + r : "The card") + " is yours to write in, up to " + e.maxChars + " characters" + (e.private ? "; only you see it." : ".");
}
function ai(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function Dn(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function li(e, t) {
  const n = String(t ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim(), r = e.private ? e.maxChars : Math.min(e.maxChars, Ot.cardLabel);
  return Array.from(n).slice(0, r).join("").trimEnd();
}
function Fa(e) {
  const t = { ...e };
  return e.xPos !== void 0 && t.x === void 0 && (t.x = e.xPos, delete t.xPos), e.yPos !== void 0 && t.y === void 0 && (t.y = e.yPos, delete t.yPos), e.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = e.foregroundColor, delete t.foregroundColor), e.shapeHint !== void 0 && t.shape === void 0 && (t.shape = Ua(e.shapeHint), delete t.shapeHint), e.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = e.svgString, delete t.svgString), e.blnStraight !== void 0 && (t.isStraightLine = e.blnStraight, delete t.blnStraight), Ga(t), t;
}
function Ha(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.width !== void 0 || t.height !== void 0;
}
function Ga(e) {
  return e && Ha(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function No(e) {
  const t = { ...e };
  return t.xPos = e.x, t.yPos = e.y, t.foregroundColor = e.fontColor, e.shape && (t.shapeHint = e.shape), e.svgContent && (t.svgString = e.svgContent), t;
}
function fn(e) {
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
function Ua(e) {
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
function hn() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
const Bt = {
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
}, Ka = "var(--slatebox-board-font, system-ui, sans-serif)", Yo = "http://www.w3.org/2000/svg", di = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function Ve(e, t, n) {
  const r = document.createElementNS(Yo, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", di(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", di(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
function Ft(e, t, n, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, l = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const c = [];
  for (const u of t)
    if (u.t === "line")
      e.appendChild(Ve("line", {
        x1: u.x1,
        y1: u.y1,
        x2: u.x2,
        y2: u.y2,
        "stroke-width": u.width ?? 1,
        ...u.dash ? { "stroke-dasharray": u.dash } : {}
      }, { stroke: u.color }));
    else if (u.t === "rect")
      e.appendChild(Ve("rect", {
        x: u.x,
        y: u.y,
        width: Math.max(0, u.w),
        height: Math.max(0, u.h),
        rx: u.rx ?? 0,
        ...u.opacity !== void 0 ? { opacity: u.opacity } : {},
        ...u.role ? { "data-board-layer": u.role } : {}
      }, { fill: u.color }));
    else if (u.t === "text") {
      const w = Ve("text", {
        x: u.x,
        y: u.y,
        "font-size": u.size ?? 13,
        "text-anchor": u.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...u.bold ? { "font-weight": 600 } : {},
        ...u.role ? { "data-board-layer": u.role } : {},
        ...u.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: u.color, ...u.halo ? { stroke: u.halo } : {} });
      w.style.setProperty("font-family", u.font ?? Ka), u.lines && u.lines.length > 1 ? u.lines.forEach((m, b) => {
        const A = Ve("tspan", { x: u.x, dy: b ? u.lineHeight ?? Math.round((u.size ?? 13) * 1.25) : 0 });
        A.textContent = b < u.lines.length - 1 ? m + " " : m, w.appendChild(A);
      }) : w.textContent = u.text, e.appendChild(w);
    } else {
      if (u.unlink && n) {
        const { cardId: w, waitsOn: m, label: b } = u.unlink, A = m + ">" + w, T = r?.armed === A, x = Ve("path", {
          d: u.d,
          fill: "none",
          "stroke-width": u.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": A,
          "aria-label": T ? b + ". " + (u.unlink.armed ?? "Tap again to remove it") + "." : b,
          role: "button",
          tabindex: 0,
          ...T ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: T ? Bt.refuse : "transparent" });
        let L = !1;
        x.addEventListener("pointerdown", (O) => {
          O.stopPropagation(), L = O.pointerType === "touch" || O.pointerType === "pen";
        }), x.addEventListener("click", (O) => {
          if (O.stopPropagation(), L && r && r.armed !== A) {
            r.arm(A);
            return;
          }
          r?.arm(null), n(w, m);
        }), x.addEventListener("keydown", (O) => {
          O.key !== "Enter" && O.key !== " " || (O.preventDefault(), O.stopPropagation(), n(w, m));
        }), x.addEventListener("focus", () => {
          x.style.setProperty("stroke", Bt.accept), x.setAttribute("opacity", "0.35");
        }), x.addEventListener("blur", () => {
          T || (x.style.setProperty("stroke", "transparent"), x.removeAttribute("opacity"));
        }), e.appendChild(x), c.push(x);
      } else if (u.pick && o) {
        const { key: w, label: m } = u.pick, b = Ve("path", {
          d: u.d,
          fill: "none",
          "stroke-width": u.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": w,
          "data-board-pick": "",
          "aria-label": m,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        b.addEventListener("pointerdown", (A) => A.stopPropagation()), b.addEventListener("click", (A) => {
          A.stopPropagation(), o(w);
        }), b.addEventListener("keydown", (A) => {
          A.key !== "Enter" && A.key !== " " || (A.preventDefault(), A.stopPropagation(), o(w));
        }), b.addEventListener("focus", () => {
          b.style.setProperty("stroke", Bt.accept), b.setAttribute("opacity", "0.35");
        }), b.addEventListener("blur", () => {
          b.style.setProperty("stroke", "transparent"), b.removeAttribute("opacity");
        }), e.appendChild(b), c.push(b);
      }
      if (e.appendChild(Ve(
        "path",
        {
          d: u.d,
          fill: "none",
          "stroke-width": u.width ?? 1.5,
          "pointer-events": "none",
          ...u.dash ? { "stroke-dasharray": u.dash } : {},
          ...u.role ? { "data-board-layer": u.role } : {},
          ...u.strokeOpacity !== void 0 ? { "stroke-opacity": u.strokeOpacity } : {},
          ...u.fill ? { "stroke-linecap": "round", "stroke-linejoin": "round" } : {}
        },
        { stroke: u.color === "none" ? "transparent" : u.color, ...u.fill && u.fill !== "none" ? { fill: u.fill } : {} }
      )), u.arrow) {
        const { x: w, y: m, angle: b } = u.arrow;
        e.appendChild(Ve("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${w} ${m}) rotate(${b})`, "pointer-events": "none" }, { fill: u.color }));
      }
      if (u.unlink && r?.armed === u.unlink.waitsOn + ">" + u.unlink.cardId && u.arrow) {
        const w = u.arrow.note ?? { x: u.arrow.x - 6, y: u.arrow.y - 14 }, m = Ve("text", {
          x: w.x,
          y: w.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: Bt.refuse });
        m.textContent = u.unlink.armed ?? "Tap again to remove this link", e.appendChild(m);
      }
    }
  l && c.find((u) => u.getAttribute("data-board-link") === l)?.focus({ preventScroll: !0 });
}
function ci(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function Ya(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(Yo, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(Yo, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let l = !1;
  const c = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !l && i.parentNode === r && ci(i) && r.appendChild(i);
  }) : null;
  c?.observe(r, { childList: !0 });
  let u = null, w;
  const m = {
    armed: null,
    arm(A) {
      clearTimeout(w), m.armed = A, A && (w = setTimeout(() => m.arm(null), 5e3), u?.[2].announce?.(u[2].boardFocused && u[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), u && b.draw(...u);
    }
  }, b = {
    draw(A, T, x) {
      if (l || !r) return;
      u = [A, T, x];
      const { origin: L } = x, O = t(T ?? A, x, A), _ = (S) => S.t === "text" && (S.role === "clamp" || S.role === "refusal") || S.t === "rect" && !!S.role?.startsWith("grip-");
      for (const S of [o, i])
        S.setAttribute("transform", `translate(${L.x} ${L.y})`), S.toggleAttribute("data-workshop-focused", !!x.boardFocused);
      Ft(o, O.filter((S) => !_(S)), x.onUnlink, m, x.onPick), Ft(i, O.filter(_));
      const d = x.above && x.above.parentNode === r ? x.above : null, I = d ? d.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== d) && r.insertBefore(o, I === o ? o.nextSibling : I), i.firstChild && (i.parentNode !== r || ci(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      l = !0, c?.disconnect(), clearTimeout(w), o.remove(), i.remove();
    }
  };
  return b;
}
const he = {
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
}, Bn = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, Qa = (e) => e.replace(/\.$/, ""), Ja = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function pr(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return Za(e);
  const t = [], n = qa(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const l = i.severity === "warn" || void 0, c = (u) => t.push(l ? { ...u, warn: l } : u);
    if (i.kind === "bin" && i.lane) c({ icon: "bin", text: Bn(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) c({ icon: "gate", text: Bn(e, i.into) + " needs " + (i.needs ?? []).map((u) => Ja[u] ?? u).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) c({ icon: "step", text: "One column at a time", seams: r.slice(1).map((u, w) => [r[w], u]) });
      else {
        const u = i.from, w = i.to.filter((m) => Math.abs(r.indexOf(m) - r.indexOf(u)) === 1).map((m) => [u, m]);
        c({ icon: "oneway", text: Bn(e, u) + " → " + i.to.map((m) => Bn(e, m)).join(" or ") + " only", seams: w });
      }
  }
  return t;
}
function Za(e) {
  if (!aa()) return [];
  let t;
  try {
    t = $e().lines(e);
  } catch {
    return [];
  }
  const n = [];
  for (const r of t) {
    const o = Qa(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, l = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    n.push({ icon: l, text: Xa(o), ...i && { warn: i } });
  }
  return n;
}
function Xa(e) {
  const t = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(t) ? "Weekends skipped" : /^A slip pushes the/i.test(t) ? "A slip pushes what waits" : / is a hard line/i.test(t) ? "Hard line" : /^Every task ends by (.*)$/i.test(t) ? t.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(t) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(t) ? "One stage at a time" : /^A won deal needs an amount$/i.test(t) ? "Won needs an amount" : t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, "") + "…" : t;
}
const pt = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function Ki(e, t, n, r, o = 12) {
  const i = o / 12, l = (u) => u.replace(/A(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)/g, (w, m, b) => `A${+m * i} ${+b * i}`).replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (w, m, b) => `${+(t + +m * i).toFixed(1)},${+(n + +b * i).toFixed(1)}`), c = (u, w = 1.6) => ({ t: "path", d: l(u), color: r, width: w * i });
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
const mr = (e, t, n, r, o) => `M${e + o},${t} H${e + n - o} A${o},${o} 0 0 1 ${e + n},${t + o} V${t + r - o} A${o},${o} 0 0 1 ${e + n - o},${t + r} H${e + o} A${o},${o} 0 0 1 ${e},${t + r - o} V${t + o} A${o},${o} 0 0 1 ${e + o},${t} Z`;
function Xn(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + pt(e.text, 13 * t, n) + 10 * t);
}
function pn(e, t, n, r, o = {}) {
  const i = 24 * r, l = 10 * r, c = n.icon ? 17 * r : 0, u = o.width ?? Xn(n, r, o.bold), w = o.ink ?? he.chipInk, m = [{
    t: "path",
    d: mr(e, t, u, i, i / 2),
    color: n.warn ? he.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? he.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && m.push(...Ki(n.icon, e + l, t + 6 * r, w, 12 * r));
  const b = o.width !== void 0 && !n.icon;
  return m.push({
    t: "text",
    x: b ? e + u / 2 : e + l + c,
    y: t + 16.5 * r,
    text: n.text,
    color: w,
    size: 13 * r,
    role: o.role ?? "legend",
    ...b && { anchor: "middle" },
    ...o.bold && { bold: !0 }
  }), m;
}
const Va = (e, t) => Math.round(24 * t + pt(e.toUpperCase(), 13 * t, !0) * 1.22);
function ui(e, t, n, r, o = Yi) {
  return [
    { t: "path", d: mr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...Ki(e, t - 6, n - 6, o.badgeInk)
  ];
}
const Yi = {
  title: he.title,
  chip: he.chip,
  chipInk: he.chipInk,
  kicker: he.focus,
  kickerInk: he.focusInk,
  badge: he.badge,
  badgeInk: he.badgeInk,
  badgeLine: he.badgeLine
};
function Qo(e) {
  const t = e.appearance?.palette;
  if (!t) return Yi;
  const n = $i(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const el = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function tl(e, t, n, r, o = !0) {
  const i = e.split(/\s+/).filter(Boolean), l = [];
  let c = "";
  for (const m of i) {
    const b = c ? c + " " + m : m;
    c && pt(b, t, o) > n ? (l.push(c), c = m) : c = b;
  }
  if (c && l.push(c), l.length <= r) return l;
  const u = l.slice(0, r);
  let w = u[r - 1];
  for (; w.length > 1 && pt(w + "…", t, o) > n; ) w = w.replace(/\s*\S+$/, "") || w.slice(0, -1);
  return u[r - 1] = w.replace(/[\s,.;:–-]+$/, "") + "…", u;
}
const nl = "Preview · not added yet", bn = 6, ol = 2.5, Jo = (e) => Math.round(Math.min(bn, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, Gn = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function Qi(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(bn, Math.max(1, n.scale ?? 1)), l = i > ol ? [] : pr(e), c = 18 * i, u = 30 * i, w = (Z, ne) => {
    const ve = (n.narrow && ne <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (pt(Z, 18 * ne, !0) <= ve) return Z;
    const We = Math.max(3, Math.floor(ve / (18 * ne * 0.58)) - 1);
    return Z.slice(0, We).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, m = e.callout, b = !m || !!m.text, A = Math.min(i, 1.6), T = 26 * A, x = Math.round(T * 1.24), L = 1.15 * A, O = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, _ = m ? tl(m.text ?? e.title, T, O, 4) : [], d = w(e.title, i), I = Math.max(t.width, n.narrow ? 0 : Math.min(640, t.width + 120)), S = [], C = [b ? 2 + pt(w(e.title, 1), 18, !0) + 14 : 2];
  n.narrow && l.length && (C[0] = 1 / 0, C.push(2));
  for (const Z of l) {
    const ne = Xn(Z, 1);
    let ve = C.findIndex((We) => We + ne <= I);
    ve < 0 && (C.push(2), ve = C.length - 1), S.push({ x: C[ve], row: ve, item: Z, width: ne }), C[ve] += ne + 6;
  }
  const N = S.map((Z) => ({ x: r + Math.round(Z.x * i), row: Z.row, item: Z.item, width: Xn(Z.item, i) })), M = !b && !N.length ? 0 : Math.max(1, ...N.map((Z) => Z.row + 1)), P = o - 14 * i - M * u, B = 24 * L, R = m ? P - (M ? 6 * i : 0) - _.length * x - 10 * A - B : P, D = m ? Va(m.kicker, L) : 0, ae = m ? r + 2 + Math.max(D, ..._.map((Z) => pt(Z, T, !0))) : r, xe = !!(n.focused || n.draft), Ae = n.narrow ? 8 : 16, Oe = xe ? { x: r - Ae, y: R - 18 * i, width: t.width + 2 * Ae, height: o + t.height + Ae - (R - 18 * i) } : null, J = Math.max(i, n.tagScale ?? i), ee = Oe ? Oe.y - 12 * J : R, Me = Math.max(b ? r + 2 + pt(d, c, !0) : r, ae);
  return {
    k: i,
    tagK: J,
    legend: l,
    placed: N,
    rows: M,
    title: d,
    titleShown: b,
    titleY: P,
    titleSize: c,
    titleRight: Me,
    rowH: u,
    frame: Oe,
    top: ee,
    callout: m ? { kicker: m.kicker, y: R, kickerK: L, kickerH: B, kickerWidth: D, prompt: _, promptSize: T, promptLead: x, promptScale: A } : null
  };
}
function Zo(e, t, n = {}) {
  const r = Qi(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((m) => m.x + m.width)), l = o ? o.x : 0, c = r.top, u = Math.max(o ? o.x + o.width : t.width, i), w = o ? o.y + o.height : t.height;
  return { x: l, y: c, width: u - l, height: w - c };
}
function fi(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: l, titleShown: c, titleY: u, titleSize: w, rowH: m, frame: b, callout: A } = Qi(e, t, n), T = t.x ?? 0, x = Qo(e), L = [];
  if (b) {
    const O = mr(b.x, b.y, b.width, b.height, 18);
    n.focused && L.push({ t: "path", d: O, color: he.focus, width: 12, strokeOpacity: 0.1, fill: he.focusTint, role: "focus-glow" }), L.push({
      t: "path",
      d: O,
      color: n.focused ? he.focus : he.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (A) {
    L.push(...pn(T + 2, A.y, { text: A.kicker.toUpperCase() }, A.kickerK, { fill: x.kicker, ink: x.kickerInk, bold: !0, role: "board-callout-kicker", width: A.kickerWidth }));
    const O = A.y + A.kickerH + 10 * A.promptScale + A.promptSize * 0.92;
    L.push({
      t: "text",
      x: T + 2,
      y: O,
      text: A.prompt.join(" "),
      lines: A.prompt,
      lineHeight: A.promptLead,
      color: x.title,
      size: A.promptSize,
      bold: !0,
      role: "board-callout",
      font: el
    });
  }
  c && L.push({ t: "text", x: T + 2, y: u + 19 * r, text: l, color: x.title, size: w, bold: !0, role: "board-title" });
  for (const O of i) L.push(...pn(O.x, u + O.row * m + 2 * r, O.item, r, { fill: x.chip, ink: x.chipInk }));
  if (b) {
    const O = b.y - 12 * o;
    if (n.focused) {
      const _ = { text: "Editing" };
      L.push(...pn(b.x + 18, O, _, o, { fill: he.focus, ink: he.focusInk, bold: !0, role: "focus-tag" })), L.push(...pn(
        b.x + 18 + Xn(_, o, !0) + 6 * o,
        O,
        { text: "Done" },
        o,
        { fill: he.halo, ink: he.focus, line: he.focus, bold: !0, role: "focus-done" }
      ));
    } else
      L.push(...pn(b.x + 18, O, { text: nl }, o, { fill: he.previewFill, ink: he.previewInk, bold: !0, role: "draft-tag" }));
  }
  return L;
}
function hi(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((l) => l.laneId === i);
  for (const i of pr(e)) {
    const l = i.lane ? o(i.lane) : void 0;
    if (l) {
      const { label: c, strip: u } = Fi(l.x, l.y, 0);
      r.push(...ui(i.icon, c.x + Dt / 2, u.y + u.height / 2, "badge-" + i.lane, Qo(e)));
    }
    for (const [c, u] of i.seams ?? []) {
      const w = o(c), m = o(u);
      !w || !m || w.row !== m.row || r.push(...ui(i.icon, (w.x + w.width + m.x) / 2, w.y + Bi + _a / 2, "seam-" + c + ">" + u, Qo(e)));
    }
  }
  return r;
}
function rl(e) {
  const t = pr(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const qd = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, pi = "http://www.w3.org/2000/svg";
function mi(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function il(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(pi, "g") : null, r = typeof document < "u" ? document.createElementNS(pi, "g") : null;
  for (const m of [n, r])
    m?.setAttribute("data-board-chrome", ""), m?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const l = (m) => ({ layout: m.layout, focused: m.focused, draft: m.draft, scale: m.scale, tagScale: m.tagScale, narrow: m.narrow, places: m.places, room: m.room }), c = (m, b) => {
    const A = Zo(m.board, m.size, b);
    return { x: m.origin.x + A.x, y: m.origin.y + A.y, width: A.width, height: A.height };
  }, u = (m) => ({ ...l(m), focused: !1, draft: !1, scale: 1, tagScale: 1 }), w = {
    get scope() {
      return i?.scope ?? "main";
    },
    get draft() {
      return !!i?.draft;
    },
    box(m) {
      if (!i) return null;
      const b = Math.min(i.maxScale ?? bn, Jo(m));
      return c(i, { ...l(i), scale: b, tagScale: i.maxScale === 1 ? 1 : Gn(m, !!(i.narrow && !i.draft), b) });
    },
    plainBox() {
      return i ? c(i, u(i)) : null;
    },
    paintPlain(m, b) {
      if (!i) return;
      const A = u(i);
      m.removeAttribute("data-workshop-focused"), Ft(m, fi(i.board, { width: i.size.width, height: i.size.height }, A)), b && (b.removeAttribute("data-workshop-focused"), Ft(b, hi(i.board, A)));
    }
  };
  return mi(e).add(w), {
    draw(m) {
      if (o || !t || !n || !r) return;
      i = m;
      const b = l(m);
      for (const x of [n, r])
        x.setAttribute("transform", `translate(${m.origin.x} ${m.origin.y})`), x.toggleAttribute("data-workshop-focused", !!m.focused), x.toggleAttribute("data-workshop-draft", !!m.draft), x.setAttribute("data-board-scope", m.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", rl(m.board)), Ft(n, fi(m.board, { width: m.size.width, height: m.size.height }, b)), Ft(r, hi(m.board, b));
      const A = n.querySelector('[data-board-layer="focus-done-box"]');
      if (A && m.onDone) {
        const x = m.onDone;
        A.setAttribute("role", "button"), A.setAttribute("tabindex", "0"), A.setAttribute("aria-label", "Done changing " + m.board.title), A.setAttribute("pointer-events", "all"), A.setAttribute("cursor", "pointer"), A.addEventListener("pointerdown", (L) => L.stopPropagation()), A.addEventListener("click", (L) => {
          L.stopPropagation(), x();
        }), A.addEventListener("keydown", (L) => {
          const O = L.key;
          O !== "Enter" && O !== " " || (L.preventDefault(), L.stopPropagation(), x());
        });
      }
      const T = m.under && m.under.parentNode === t ? m.under : null;
      T ? n.nextSibling !== T && t.insertBefore(n, T) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
    },
    pulse() {
      if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
      const m = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], b = m.length ? m : [...n.querySelectorAll('[data-board-layer="board-title"]')];
      let A = !1;
      for (const T of b)
        typeof T.animate == "function" && (T.style.setProperty("transform-box", "fill-box"), T.style.setProperty("transform-origin", "left center"), T.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), A = !0);
      return A;
    },
    destroy() {
      o = !0, mi(e).delete(w), n?.remove(), r?.remove();
    }
  };
}
const Xo = "handle-_link-", Vo = "handle-_route-", vn = 40, Ji = 44;
function Po(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(vn, Math.ceil(Ji / t)));
}
function Zi(e) {
  if (e.startsWith(Xo)) return { kind: "link", from: e.slice(Xo.length) };
  if (e.startsWith(Vo)) {
    const [t, n] = e.slice(Vo.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const Xi = (e) => !!e.lanes[0]?.station, wt = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function wr(e) {
  const { places: t } = et(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function wi(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, l = t.y - o, c = i ? e.width / 2 / Math.abs(i) : 1 / 0, u = l ? e.height / 2 / Math.abs(l) : 1 / 0, w = Math.min(c, u), m = Math.hypot(i, l) || 1;
  return { x: r + i * w + i / m * n, y: o + l * w + l / m * n };
}
function Vi(e) {
  if (!Xi(e)) return [];
  const t = wr(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const l = t.get(i);
        if (!l) continue;
        const c = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, u = { x: l.x + l.width / 2, y: l.y + l.height / 2 }, w = wi(o, u, -8), m = wi(l, c, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: w.x, y1: w.y, x2: m.x, y2: m.y });
      }
  }
  return n;
}
function sl(e, t) {
  for (const [n, r] of wr(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function es(e, t, n = vn) {
  if (!Xi(e)) return [];
  const r = wr(e), o = n / vn, i = (c, u, w, m, b) => ({ options: {
    id: c,
    name: m,
    text: b ? "+" : "",
    xPos: t.x + u - n / 2,
    yPos: t.y + w - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: ot(n, n, n / 2),
    backgroundColor: b ? "#2f5fd0" : "#fffef8",
    foregroundColor: b ? "#ffffff" : "#2f5fd0",
    borderColor: b ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), l = [];
  for (const c of e.lanes) {
    const u = r.get(c.id);
    u && l.push(i(Xo + c.id, u.x + u.width, u.y + u.height, "Draw a path from " + c.label, !0));
  }
  for (const c of Vi(e))
    l.push(i(Vo + c.from + "~" + c.to, c.x2, c.y2, "End of the path from " + wt(e, c.from) + " to " + wt(e, c.to), !1));
  return l;
}
function al(e, t) {
  const n = Zi(t);
  return n ? n.kind === "link" ? `Draw a path from ${wt(e, n.from)}: drag it onto another step.` : `End of the path from ${wt(e, n.from)} to ${wt(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function ll(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((l) => l.id === t.from);
  if (!r?.station || !e.lanes.some((l) => l.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${wt(e, n)}.` };
  const o = t.kind === "route" ? r.station.next.filter((l) => l !== t.to) : r.station.next, i = e.lanes.map((l) => l.id === r.id ? { ...l, station: { ...l.station, next: [...o, n] } } : l);
  return { next: { ...e, lanes: i } };
}
function dl(e, t) {
  const n = [], r = [];
  for (const o of t.lanes) {
    const i = e.lanes.find((c) => c.id === o.id)?.station?.next ?? [], l = o.station?.next ?? [];
    for (const c of i) l.includes(c) || n.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: c } });
    for (const c of l) i.includes(c) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: c } });
  }
  return [...n, ...r];
}
function cl(e, t) {
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? vn, i = Math.max(24, o * Ji / vn);
  for (const l of Vi(e)) {
    const c = wt(e, l.from) + " to " + wt(e, l.to), u = `M ${l.x1} ${l.y1} L ${l.x2} ${l.y2}`, w = !r && t.picked === l.key;
    n.push(r ? { t: "path", d: u, color: "transparent", width: 3, hit: i, unlink: { cardId: l.to, waitsOn: l.from, label: "Remove the path from " + c, armed: "Tap again to remove this path" } } : { t: "path", d: u, color: w ? Bt.accept : "transparent", width: w ? 5 : 3, hit: i, pick: { key: l.key, label: "Path from " + c + (w ? ", selected" : "") } });
  }
  if (t.clamp) {
    const l = es(e, { x: 0, y: 0 }, o).find((w) => w.options.id === t.clamp.name)?.options, c = l ? l.xPos + o + 6 : 0, u = l ? l.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: c, y: u, text: t.clamp.text, color: Bt.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let ts = null;
const er = /* @__PURE__ */ new Set();
function zd(e) {
  ts = e;
  for (const t of er) t();
}
const gi = "#1f7a5c", yi = "#5b9a85", _o = "#c2410c", ul = "#a8761b", fl = {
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
}, hl = { canMove: !1, canSelect: !1 }, Ro = "A card's line joins notes and cards on its own board.", mn = /* @__PURE__ */ new WeakMap();
function pl(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function jd(e, t, n = {}) {
  const r = Sn(n.scope);
  let o = re(t);
  const i = n.kit, l = (s) => !!ce(s) && !i;
  if (l(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const c = i?.layer(e) ?? (o.lanes[0]?.station ? Ya(e, cl) : void 0), u = n.chrome === !1 ? null : il(e);
  let w = 1, m = 1, b = null, A = null, T = /* @__PURE__ */ new Set(), x = null, L = null;
  const O = !!n.draft, _ = !!n.still, d = Number(n.chromeMaxScale), I = _ ? 1 : Math.min(bn, Math.max(1, Number.isFinite(d) ? d : bn));
  let S = !!n.readOnly || O || _;
  const C = !!n.answering, N = (s) => !!o.quiz?.questions.some((a) => a.cards.includes(s)), M = (s) => C && Dn(o).has(s), P = new Map(Object.entries(n.written ?? {}).filter(([, s]) => typeof s == "string").map(([s, a]) => [s, String(a)]));
  let B = S || l(o), R = !1;
  const D = /* @__PURE__ */ new Map(), ae = /* @__PURE__ */ new Map(), xe = /* @__PURE__ */ new Map(), Ae = /* @__PURE__ */ new Map(), Oe = /* @__PURE__ */ new Map();
  let J = null, ee = null, Me = null, Z = null, ne = null;
  const ve = /* @__PURE__ */ new Map(), We = /* @__PURE__ */ new Map(), yt = /* @__PURE__ */ new Map();
  let le = null, Ee = null;
  function kt(s, a) {
    Ee && clearTimeout(Ee.timer), Ee = { name: s, reason: a, timer: setTimeout(() => {
      Ee = null, R || G(L ?? o);
    }, 3e3) };
  }
  let we = Promise.resolve(), it = null, ue = bi(n.layout), Re = ue;
  const Cn = { ...n.style };
  let Fe = /* @__PURE__ */ new Map(), co = /* @__PURE__ */ new Set(), Ir = null, qe = !1, On = n.controls ?? "off", bt = null, uo = null;
  const Ar = () => _t();
  er.add(Ar);
  let Zt = Po(1), Ln = null, Xt = null, vt = null, Tn = !1;
  const Le = /* @__PURE__ */ new Map();
  Ze(o);
  const X = n.origin ? { x: n.origin.x, y: n.origin.y } : wl(e), Mn = r ? r + ":" : "", Pe = (s) => Oe.get(s) ?? (Mn ? s.startsWith(Mn) ? s.slice(Mn.length) : null : s), Sr = (s) => Ie(s)?.kind === "column" && !/^column-q-/.test(Pe(s) ?? ""), Ie = (s) => {
    const a = Pe(s);
    return a === null ? null : pl(a);
  };
  function ke(s) {
    const a = Ae.get(s);
    if (a) return a;
    const f = Mn + s;
    if (D.has(f) && !Oe.has(f) || !e.nodes.one?.(f)) return f;
    const p = As(f, (g) => !!e.nodes.one?.(g) || Oe.has(g));
    return Ae.set(s, p), Oe.set(p, s), console.warn(`WORKSHOP: the slate already has a note named "${f}". It stays the slate's own; the workshop draws its note as "${p}".`), p;
  }
  function Vt(s, a = 1) {
    let f = [];
    try {
      f = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", p);
    }
    return f.length ? Jl(s, f, a) : { x: s.x, y: s.y };
  }
  function Os(s) {
    if (!s?.dayWidth) return s;
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (h) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", h);
    }
    const { width: f, height: p } = i ? i.places(o, ue) : Ze(o);
    let g = 1 / 0;
    for (const h of a)
      [h.x, h.y, h.width, h.height].every(Number.isFinite) && h.x >= X.x + f && h.y < X.y + p && h.y + h.height > X.y && (g = Math.min(g, h.x - 32 - X.x));
    return Number.isFinite(g) ? { ...s, maxWidth: g } : s;
  }
  function Ls(s) {
    let a = [];
    try {
      a = n.avoid?.() ?? [];
    } catch (f) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", f);
    }
    return a.some((f) => [f.x, f.y, f.width, f.height].every(Number.isFinite) && s.x < f.x + f.width && s.x + s.width > f.x && s.y < f.y + f.height && s.y + s.height > f.y);
  }
  function Ts(s, a) {
    const f = [...mn.get(e) ?? []].filter((k) => k !== ho);
    if (!f.length) return null;
    const { id: p, note: g } = zr(s, a), h = { id: p, options: g }, y = zo(o, s).some((k) => o.cards.some((v) => v.id !== s && (v.id === k.parentId || v.id === k.childId)));
    for (const k of f) {
      let v = null;
      try {
        v = k.verdict(h, a);
      } catch (E) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", E);
      }
      if (v) return { board: k, ...v, reason: y ? Ro : v.reason };
    }
    return null;
  }
  function Ms(s, a, f, p) {
    const { added: g, answer: h } = Nn(a, f, "", !0), y = Vt(f), k = () => {
      if (!g || e.nodes.one(g.id) !== g) return;
      let v;
      try {
        v = s.take(g, p, y);
      } catch (q) {
        console.warn("WORKSHOP: another board could not take the card", q);
      }
      if (v === "taken") return;
      const E = Math.round(y.x), $ = Math.round(y.y);
      g.position?.(E, $, () => e.updateSelectionResizeRotate?.(), void 0, hn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [No({ ...g.options, x: E, y: $ })] });
    };
    !h || typeof h.then != "function" ? k() : h.then((v) => {
      v === !0 && !R && k();
    }, () => {
    });
  }
  const He = {
    governs(s) {
      if (D.get(s.id) !== s) return null;
      const a = Ie(s.id)?.kind;
      return a === "card" && C && M(Ie(s.id).key) ? { canMove: !1, canEditText: !B && !L, canConnect: !1, viewOnlyEdit: !0 } : a === "card" && C ? { canMove: !B && N(Ie(s.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : a === "card" ? { canMove: !B, canEditText: !B && !L && o.kind !== "release-plan", canConnect: rn() } : a === "lane" ? { canMove: !1, canEditText: !B && !L && !C } : a === "handle" ? { canMove: !B && !L && !C, canEditText: !1, ...!ue.narrow && { cursor: i ? "ew-resize" : "grab" }, ...ue.narrow && { edgePan: !1 } } : hl;
    },
    onStart(s, a) {
      const f = Ie(s.id), p = { x: a.x - (s.options.x ?? 0), y: a.y - (s.options.y ?? 0) };
      if (f.kind === "handle") {
        const y = B || L ? null : i ? i.handleDrag(o, Pe(s.id), p, ue) : Xs(Pe(s.id));
        return y ? (pe(), at(), Ee && (clearTimeout(Ee.timer), Ee = null), x = { name: Pe(s.id), follow: y, last: null }, !0) : !1;
      }
      const g = f.key;
      if (B || L || !o.cards.some((y) => y.id === g) || C && !N(g)) return !1;
      pe(), at();
      let h = null;
      try {
        h = (i?.chooser ?? n.chooseCandidate)?.(o, g, p, ue) ?? null;
      } catch (y) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", y);
      }
      return J = { cardId: g, evaluate: h, grab: p, outcome: { kind: "home" } }, G(o, { skip: g }), !0;
    },
    onMove(s, a) {
      if (x) {
        x.last = x.follow(lt(a)), G(x.last.next, { grip: x.name, layout: Os(x.last.layout) }), Y(n.onPreview, x.last.next === o ? null : x.last.next);
        return;
      }
      if (!J) return;
      const f = Mr(J.cardId, a, J.evaluate);
      if (ml(f, J.outcome)) return;
      J.outcome = f;
      const p = f.kind === "candidate" ? f.next : null;
      G(p ?? o, { skip: J.cardId }), Y(n.onPreview, p);
    },
    onEnd(s, a) {
      if (x) {
        const { follow: y, name: k } = x, v = y(lt(a));
        if (x = null, Y(n.onPreview, null), v.refusal) {
          kt(k, v.refusal), G(o), e.announce?.(v.refusal), Y(n.onRefuse, { laneId: null, reason: v.refusal });
          const $ = v.override && ki(v.override.edit);
          $ && ln($, o.cards.find((q) => q.id === $)?.laneId ?? "", v.refusal, v.override);
        } else Rn(v.next, {}) || G(o);
        const E = Co(o, Pe(s.id));
        return E ? { accept: !0, settle: E } : { accept: !1 };
      }
      if (!J) return { accept: !1 };
      const { cardId: f, evaluate: p } = J, g = Mr(f, a, p), h = o.cards.find((y) => y.id === f);
      if (J = null, Y(n.onPreview, null), g.kind === "candidate" && i) {
        if (!Rn(g.next, { cardId: f, laneId: g.laneId }, f))
          return G(o, { skip: f }), { accept: !1 };
        g.said && (kt("card-" + f, g.said), e.announce?.(g.said));
        const y = Co(o, Pe(s.id));
        return y ? { accept: !0, settle: y } : { accept: !0 };
      }
      if (g.kind === "candidate") {
        o = g.next, G(o, { skip: f });
        const y = o.lanes.find((v) => v.id === g.laneId);
        e.announce?.(`${te(h)} moved to ${y.label}. ${ut(o, y.id)}.`), Y(n.onChange, _e(o), { cardId: f, laneId: g.laneId });
        const k = Co(o, Pe(s.id));
        return k ? { accept: !0, settle: k } : { accept: !0 };
      }
      if (g.kind === "refused") {
        const y = g.override ? g.override.to ?? i?.overrideWords?.(o, g.override.edit) : void 0;
        Us(te(h), { cardId: f, laneId: g.laneId, reason: g.reason }, y ?? (i && g.laneId === h.laneId ? "there" : void 0)), g.near && kt("card-" + f, g.reason), i ? g.override && ln(f, g.laneId, g.reason, g.override) : g.near || ln(f, g.laneId, g.reason);
      } else if (g.kind === "outside" && qo() && !Ye() && !C) {
        const y = Un(o, f);
        if (!y) {
          const k = { x: s.options.x ?? 0, y: s.options.y ?? 0, width: s.options.width ?? 228, height: s.options.height ?? 76 }, v = Ts(f, a);
          if (v?.reason)
            return G(o, { skip: f }), v.board.flash(v.laneId, v.reason), e.announce?.(`${te(h)} can't go in ${v.laneLabel}. ${v.reason} It stays where it was.`), Y(n.onRefuse, { cardId: f, laneId: null, reason: v.reason }), { accept: !1 };
          if (v)
            return Ms(v.board, f, k, a), { accept: !0 };
          const E = Ls(k);
          return Nn(f, E ? Vt(k) : k, E ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        G(o, { skip: f }), e.announce?.(y), Y(n.onRefuse, { cardId: f, laneId: null, reason: y });
      } else
        G(o, { skip: f }), g.kind === "outside" && (e.announce?.(`${te(h)} was not dropped on a lane. It stays where it was.`), Y(n.onRefuse, { cardId: f, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(s) {
      if (x) {
        x = null, Y(n.onPreview, null), G(o);
        return;
      }
      const a = J && o.cards.find((f) => f.id === J.cardId);
      J = null, Y(n.onPreview, null), G(o, { skip: Ie(s.id)?.key }), a && e.announce?.(`Move cancelled. ${te(a)} stays where it was.`);
    },
    onTextCommit(s, a, f) {
      const p = Ie(s.id);
      if (p?.kind === "card" && M(p.key)) {
        if (B || L) return !1;
        const F = Dn(o).get(p.key), j = li(F, a === ko(p.key, !0) ? "" : a), oe = P.get(p.key) ?? "";
        return j === oe ? (G(o), !1) : (j ? P.set(p.key, j) : P.delete(p.key), e.announce?.(j ? F.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), Y(n.onChange, _e(o), { cardId: p.key, write: { cardId: p.key, text: j } }), G(o), ko(p.key));
      }
      if (!p || B || L || C) return !1;
      const g = p.kind === "card" ? sr(o.cards.find((F) => F.id === p.key) ?? {}) : null;
      g && (a = a.split(`
`).filter((F) => F.trim() !== g).join(`
`));
      let h = a.replace(/\s+/g, " ").trim();
      const y = p.kind === "card" ? Dn(o).get(p.key) : void 0;
      y && (h = li({ ...y, private: !1 }, h));
      const k = p.kind === "lane" ? o.lanes.find((F) => F.id === p.key)?.label : void 0;
      k && h.endsWith("…") && k !== h && k.startsWith(h.slice(0, -1).trimEnd()) && (h = k);
      const v = [], E = ce(o), $ = E && p.kind === "card" ? Ne(E).renamed(o, p.key, h) : null;
      $ && (h = $.label, v.push(...$.edits));
      const q = p.kind === "lane" ? { laneId: p.key, label: h } : { cardId: p.key, label: h };
      v.unshift(p.kind === "lane" ? { kind: "rename_lane", lane: { id: p.key }, label: h } : { kind: "rename_card", card: { id: p.key }, label: h });
      const Q = De(o, v);
      if ("refused" in Q) {
        const { reason: F } = Q.refused;
        return e.announce?.(`${f} keeps its name. ${F}`), Y(n.onRefuse, { ...p.kind === "lane" ? { laneId: p.key } : { cardId: p.key }, rename: q, reason: F }), !1;
      }
      if (JSON.stringify(Q.workshop) === JSON.stringify(o))
        return G(o), !1;
      const z = p.kind === "card";
      return z && e.beginHostStep?.(), o = Q.workshop, p.kind === "card" && We.set(p.key, h), z && e.endHostStep?.(), G(o), e.announce?.($ ? Q.report.edits.map((F) => F.said).join(" ") : `${f} renamed to ${h}.`), Y(n.onChange, _e(o), { rename: q, ...i ? { edits: v } : {} }), $ ? !1 : h;
    },
    onKeyDown(s, a) {
      const f = Ie(s.id);
      if (B || L || J || x || a.ctrlKey || a.metaKey || a.altKey) return !1;
      if (Z && (Z.node !== s.id || !["Enter", "Escape"].includes(a.key) && a.key.toLowerCase() !== Z.key) && $r(), Z && a.key === "Escape")
        return a.preventDefault(), $r(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (Z && a.key === "Enter") {
        a.preventDefault();
        const y = Z.choices[Z.at];
        return Z = null, Y(n.onPreview, null), o = y.next, G(o), e.announce?.(y.done), Y(n.onChange, _e(o), { ...f?.kind === "card" ? { cardId: f.key } : {}, edits: y.edits }), !0;
      }
      const p = i?.keyChoices?.(o, Pe(s.id), a.key);
      if (p) {
        a.preventDefault();
        const y = [], k = [];
        for (const $ of typeof p == "string" ? [] : p) {
          const q = De(o, $.edits);
          "refused" in q ? k.push(`${$.said}: ${q.refused.reason}`) : y.push({ ...$, next: q.workshop, done: q.report.edits.map((Q) => Q.said).join(" ") });
        }
        if (!y.length)
          return e.announce?.(typeof p == "string" ? p : k.join(" ")), !0;
        const v = Z && Z.node === s.id ? (Z.at + 1) % y.length : 0;
        Z = { node: s.id, key: a.key.toLowerCase(), choices: y, at: v }, G(y[v].next), Y(n.onPreview, y[v].next);
        const E = y.length > 1 ? ` (${v + 1} of ${y.length}). Press ${a.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${y[v].said}${E} Enter to make it, Escape to cancel.`), !0;
      }
      const g = i?.keyEdit?.(o, Pe(s.id), { key: a.key, shiftKey: a.shiftKey });
      if (g) {
        a.preventDefault();
        const y = De(o, g);
        if ("refused" in y) {
          e.announce?.(y.refused.reason), Y(n.onRefuse, { laneId: y.refused.laneId, ...f?.kind === "card" ? { cardId: f.key } : {}, reason: y.refused.reason });
          const k = g.length === 1 && y.refused.overridable ? ki(g[0]) : null;
          k && ln(k, o.cards.find((v) => v.id === k)?.laneId ?? "", y.refused.reason, { edit: g[0] });
        } else Rn(y.workshop, f?.kind === "card" ? { cardId: f.key } : {});
        return !0;
      }
      if (f?.kind !== "card") return !1;
      const h = o.cards.find((y) => y.id === f.key);
      if (!h) return !1;
      if (a.key === "ArrowLeft" || a.key === "ArrowRight")
        return a.preventDefault(), Er(h.id, a.key === "ArrowLeft" ? -1 : 1), !0;
      if ((a.key === "ArrowUp" || a.key === "ArrowDown") && Ns())
        return a.preventDefault(), Er(h.id, a.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (ee?.cardId !== h.id) return !1;
      if (a.key === "Enter") {
        a.preventDefault();
        const { laneId: y, next: k, spot: v } = ee;
        if (ee = null, y === null)
          return Y(n.onPreview, null), Nn(h.id, v), !0;
        const E = o;
        o = k, G(o), st(y), Y(n.onPreview, null);
        const $ = o.lanes.find((q) => q.id === y);
        return e.announce?.(`${te(h)} moved to ${$.label}. ${ut(o, y)}.`), Y(n.onChange, _e(o), { cardId: h.id, laneId: y, ...i ? { edits: i.editsBetween(E, o) } : {} }), !0;
      }
      return a.key === "Escape" ? (a.preventDefault(), at(), e.announce?.(`Move cancelled. ${te(h)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const s = (e.getSelectedNodes?.() ?? []).filter((a) => D.get(a.id) === a).map((a) => a.id);
      Tn = s.length === 1, D.clear(), ae.clear(), xe.clear(), Le.clear(), Ae.clear(), Oe.clear(), J = null, ee = null, G(L ?? o, { animate: !1 }), s.length === 1 && (we = we.then(() => {
        Tn = !1;
        const a = D.get(s[0]);
        if (!R && a && !(e.getSelectedNodes?.() ?? []).length) {
          const f = () => e.selectNodes?.([a]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
        }
        $t();
      }));
    }
  };
  He.onFreeMove = (s, a) => {
    if (!en() || s.options?.isComment) return po();
    const f = tn(a), p = nn(s), g = on(s), h = o.lanes.filter((v) => !g && St(o, v.id, p) === null).map((v) => v.id), y = f && i?.noteUnder?.(o, lt(a), ue);
    y && (p.under = y), Ao(p, a);
    const k = f ? g ?? St(o, f, p) : null;
    ne && ne.noteId === s.id && ne.laneId === f && ne.refusal === k || (ne = { noteId: s.id, laneId: f, refusal: k, open: h }, Qe());
  }, He.onFreeDrop = (s, a, f) => {
    if (po(), !en() || s.options?.isComment) return;
    const p = tn(a);
    if (!p) return;
    const g = nn(s), h = i?.noteUnder?.(o, lt(a), ue);
    h && (g.under = h), Io(g, a), Ao(g, a);
    const y = o.lanes.find((v) => v.id === p), k = on(s) ?? St(o, p, g);
    return k ? (pe(!1), le = { laneId: p, reason: k, timer: setTimeout(() => pe(), 1500) }, Qe(), e.announce?.(`${mo(g.label)} can't go in ${y.label}. ${k}`), Y(n.onRefuse, { noteId: s.id, laneId: p, reason: k }), "refused") : (yo([{ node: s, offer: g, from: f }], p), "taken");
  }, He.onFreeGroupDrop = (s, a, f) => {
    if (po(), !en() || s.some((k) => k.options?.isComment)) return;
    const p = tn(a);
    if (!p) return;
    const g = o.lanes.find((k) => k.id === p), h = s.map((k) => ({ node: k, offer: Io(nn(k), a) })), y = Rs(h, p);
    if (y) {
      pe(!1), le = { laneId: p, reason: y, timer: setTimeout(() => pe(), 1500) }, Qe(), e.announce?.(`${Nr(h.map((k) => mo(k.offer.label)))} can't go in ${g.label}. ${y}`);
      for (const { node: k } of h) Y(n.onRefuse, { noteId: k.id, laneId: p, reason: y });
      return "refused";
    }
    return yo(h.map((k, v) => ({ ...k, from: f?.[v] })), p), "taken";
  }, He.onFreeTextCommit = (s) => {
    if (!en() || s.options?.isComment || !e.nodes.one(s.id)) return;
    const a = s.options ?? {}, f = { x: (a.x ?? 0) + (a.width ?? 0) / 2, y: (a.y ?? 0) + (a.height ?? 0) / 2 }, p = tn(f);
    if (!p) return;
    const g = Io(nn(s), f), h = o.lanes.find((q) => q.id === p), y = on(s) ?? St(o, p, g);
    if (!y) {
      yo([{ node: s, offer: g }], p);
      return;
    }
    pe(!1), le = { laneId: p, reason: y, timer: setTimeout(() => pe(), 1500) }, Qe(), e.announce?.(`${mo(g.label)} can't go in ${h.label}. ${y} It is beside the board.`), Y(n.onRefuse, { noteId: s.id, laneId: p, reason: y });
    const { width: k } = Ze(o), v = Vt({ x: X.x + k + 32, y: a.y ?? X.y, width: a.width ?? 0, height: a.height ?? 0 }), E = Math.round(v.x), $ = Math.round(v.y);
    s.position(E, $, () => e.updateSelectionResizeRotate?.(), void 0, hn() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [No({ ...s.options, x: E, y: $ })] });
  }, He.undoState = () => ({ cards: o.cards.map((s) => ({ ...s })), pairs: [...ve], lines: (o.lines ?? []).map((s) => ({ ...s })) }), He.onUndoRestore = (s, a) => {
    if (R) return;
    const f = new Map((s?.cards ?? []).map((h) => [h.id, h])), p = new Map(s?.pairs ?? []), g = (h) => ve.get(h) ?? p.get(h) ?? h;
    for (const h of a.added) {
      const y = g(h), k = o.cards.find((E) => E.id === y);
      if (!k || f.has(y)) continue;
      o = re({ ...o, cards: o.cards.filter((E) => E !== k), lines: qt(o.lines, y, h) }), G(o);
      const v = Y(n.onChange, _e(o), { cardId: y, cardToNote: { noteId: h }, via: "undo" });
      e.holdTrade?.(h, v), Wo(v);
    }
    for (const h of a.removed) {
      const y = g(h), k = f.get(y);
      if (!k || o.cards.some((j) => j.id === y)) continue;
      const v = (s?.lines ?? []).filter((j) => j.parentId === y || j.childId === y), E = lr(o, k), $ = {
        id: y,
        label: E,
        ...k.look ? { look: k.look } : {},
        ...k.asNote ? { asNote: k.asNote } : {},
        ...v.length ? { lines: v } : {}
      }, q = [k.laneId, ...o.lanes.map((j) => j.id)].find((j) => wn(o, j, $));
      if (!q) {
        e.announce?.(`${te(k)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = Fs(wn(o, q, $), y, s?.cards ?? []), y !== h && ve.set(h, y), G(o);
      const Q = o.cards.findIndex((j) => j.id === y), z = o.cards.slice(Q + 1).find((j) => j.laneId === q)?.id, F = Y(n.onChange, _e(o), { cardId: y, laneId: q, noteToCard: {
        noteId: h,
        label: E,
        ...k.look ? { look: k.look } : {},
        ...k.asNote ? { asNote: k.asNote } : {},
        ...z ? { before: z } : {},
        ...v.length ? { lines: qt(v, y, h) } : {}
      }, via: "undo" });
      e.holdTrade?.(h, F), Wo(F);
    }
    for (const h of f.values()) {
      const y = o.cards.find((E) => E.id === h.id);
      if (!y || y.label === h.label || We.get(h.id) !== y.label) continue;
      const k = [{ kind: "rename_card", card: { id: h.id }, label: h.label }], v = De(o, k);
      "refused" in v || (o = v.workshop, We.set(h.id, h.label), G(o), e.announce?.(`${te(y)} is called ${te(h)} again.`), Y(n.onChange, _e(o), { rename: { cardId: h.id, label: h.label }, ...i ? { edits: k } : {}, via: "undo" }));
    }
    Array.isArray(s?.lines) && Bs(s.lines);
  };
  let fo = !1;
  He.onNodeAdded = (s) => {
    R || D.get(s.id) === s || (ai(o)?.notes.includes(s.id) && (Je.delete(s.id), queueMicrotask(() => {
      R || Promise.resolve(s.ready).then(() => {
        R || Dr(Pn ?? o);
      }, () => {
      });
    })), !fo && (o.lines ?? []).some((a) => a.parentId === s.id || a.childId === s.id) && (fo = !0, queueMicrotask(() => {
      fo = !1, R || Qe();
    })));
  }, He.onLine = (s, a) => {
    R || queueMicrotask(() => {
      R || js(s, a);
    });
  };
  const Es = e.setDragPolicy(He), ho = {
    verdict(s, a) {
      if (!en()) return null;
      const f = tn(a);
      if (!f) return null;
      const p = nn(s), g = i?.noteUnder?.(o, lt(a), ue);
      return g && (p.under = g), Ao(p, a), { laneId: f, laneLabel: o.lanes.find((h) => h.id === f).label, reason: on(s) ?? St(o, f, p) };
    },
    take: (s, a, f) => He.onFreeDrop?.(s, a, f),
    flash(s, a) {
      R || !o.lanes.some((f) => f.id === s) || (pe(!1), le = { laneId: s, reason: a, timer: setTimeout(() => pe(), 1500) }, Qe());
    }
  };
  mn.has(e) || mn.set(e, /* @__PURE__ */ new Set()), mn.get(e).add(ho);
  const $s = n.onSelect || c || n.onRuleEdit ? e.onSelectionChange?.(() => {
    $t(), Kr(), On === "selected" && _t();
  }) : void 0;
  let En = null;
  const Cr = (s) => {
    const f = s.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, p = f && D.has(f) ? Gr(f) : null;
    p !== En && (En = p, Kr());
  };
  c && e.element?.addEventListener?.("pointerover", Cr);
  const Or = (s) => {
    if (ee && at(), A && !s?.target?.closest?.("[data-board-pick]") && (A = null, ze && Rt(ze), queueMicrotask($t)), Xt = null, vt && (clearTimeout(vt), vt = null), !s || R || typeof e.clientToWorld != "function" || typeof s.button == "number" && s.button !== 0 || s.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const a = new Set(o.lanes.map((h) => ke(ie.lane(h.id))));
    if ((e.getSelectedNodes?.() ?? []).some((h) => !a.has(h?.id))) return;
    const f = o.lanes.flatMap((h) => [ie.caption(h.id), ie.column(h.id)]).map((h) => D.get(ke(h))).filter(Boolean), p = f.length ? e.hitTestNodes?.(e.clientToWorld({ x: s.clientX, y: s.clientY }), f, { padding: 0 }) : null, g = p ? Ie(p.id) : null;
    g && (Xt = { pointerId: s.pointerId, laneId: g.key, x: s.clientX, y: s.clientY });
  }, Lr = (s) => {
    const a = Xt;
    Xt = null, !(!a || s.pointerId !== a.pointerId || Math.hypot(s.clientX - a.x, s.clientY - a.y) > 6) && (vt = setTimeout(() => {
      if (vt = null, R || J || x || !o.lanes.some((p) => p.id === a.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const f = D.get(ke(ie.lane(a.laneId)));
      f && e.selectNodes?.([f]);
    }, 350));
  }, Tr = () => {
    Xt = null;
  };
  e.element?.addEventListener?.("pointerdown", Or, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", Lr, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", Tr, !0), Qs(), G(o, { animate: !1 });
  function Mr(s, a, f) {
    const p = o.cards.find(($) => $.id === s);
    if (!p) return { kind: "outside" };
    if (i) {
      const $ = lt(a), q = i.refusalAt(o, s, J?.grab ?? { x: 0, y: 0 }, $, ue);
      if (q && !q.lands) return { kind: "refused", laneId: q.laneId, reason: q.reason, ...q.override && { override: q.override } };
      const { width: Q, height: z } = Ze(o), F = $.y >= 0 && $.y <= z;
      if (q?.override && F && ($.x < -40 || $.x > Q + 40)) return { kind: "refused", laneId: q.laneId, reason: q.reason, override: q.override };
      if ($.x < -40 || $.y < -40 || $.x > Q + 40 || $.y > z + 40) return { kind: "outside" };
      let j = o;
      try {
        j = f?.($) ?? o;
      } catch (oe) {
        console.warn("WORKSHOP: the board kit's chooser threw", oe);
      }
      return JSON.stringify(j) === JSON.stringify(o) ? q ? { kind: "refused", laneId: q.laneId, reason: q.reason, near: !0, ...q.override && { override: q.override } } : { kind: "home" } : { kind: "candidate", laneId: j.cards.find((oe) => oe.id === s)?.laneId ?? p.laneId, next: j, ...q && { said: q.reason } };
    }
    const g = o.lanes.map(($) => D.get(ke(ie.column($.id)))).filter(Boolean), h = e.hitTestNodes(a, g, { padding: 6 }), y = h ? Ie(h.id).key : null;
    if (!y) return { kind: "outside" };
    if (y === p.laneId) return { kind: "home" };
    const k = Lt(o, s, y);
    if (!k) return { kind: "refused", laneId: y, reason: nt(o, s, y) ?? "That move is not available." };
    if (!f) return { kind: "candidate", laneId: y, next: k };
    let v = null;
    try {
      v = f({ x: a.x - X.x, y: a.y - X.y });
    } catch ($) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", $), { kind: "candidate", laneId: y, next: k };
    }
    const E = v?.cards.find(($) => $.id === s)?.laneId;
    return !v || !E || E === p.laneId ? { kind: "home" } : { kind: "candidate", laneId: E, next: v };
  }
  function Ns() {
    return i ? !1 : new Set(et(o, { layout: ue }).places.map((s) => s.row)).size > 1;
  }
  function Er(s, a, f = !1) {
    const p = o.cards.find((z) => z.id === s), g = xi(o, s), h = ee?.cardId === s && ee.laneId === null ? ee.side : void 0;
    if (h !== void 0) {
      if (f || a === h) return;
      const z = h > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (at(), z.id === p.laneId) {
        st(z.id, L ?? o), e.announce?.(`${te(p)} is back in ${z.label}.`);
        return;
      }
      if (g.includes(z)) {
        const j = Lt(o, s, z.id);
        ee = { cardId: s, laneId: z.id, next: j }, G(j), st(z.id, j), Y(n.onPreview, j), e.announce?.(`${te(p)} to ${z.label}: ${ut(j, z.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const F = nt(o, s, z.id) ?? "That move is not available.";
      pe(), le = { laneId: z.id, reason: F, timer: setTimeout(() => pe(), 1500) }, G(L ?? o), st(z.id, L ?? o), e.announce?.(`${te(p)} can't move to ${z.label}. ${F}`), Y(n.onRefuse, { cardId: s, laneId: z.id, reason: F });
      return;
    }
    const y = ee?.cardId === s ? ee.laneId : p.laneId;
    let k;
    if (f) {
      const { places: z } = et(o, { layout: ue }), F = z.find((j) => j.laneId === y);
      k = z.filter((j) => j.column === F.column && (j.row - F.row) * a > 0).sort((j, oe) => (j.row - oe.row) * a).map((j) => o.lanes.find((oe) => oe.id === j.laneId));
    } else {
      const z = o.lanes.findIndex((F) => F.id === y);
      k = a > 0 ? o.lanes.slice(z + 1) : o.lanes.slice(0, z).reverse();
    }
    const v = k[0] && !g.includes(k[0]) ? k[0] : null, E = v !== null && Me?.cardId === s && Me.laneId === v.id;
    if (Me = null, v && !E) {
      const z = nt(o, s, v.id) ?? "That move is not available.", F = i ? { edit: { kind: "move_card", card: { id: s }, lane: { id: v.id } } } : void 0;
      if (!!n.confirmOverride && !B && !L && !Ye() && !C && (i ? !("refused" in De(o, [{ ...F.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : xn(o, s, v.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        pe(), at(), le = { laneId: v.id, reason: z, timer: setTimeout(() => pe(), 1500) }, G(L ?? o), st(v.id, L ?? o), e.announce?.(`${te(p)} can't move to ${v.label} by this board's rules. ${z} Move it anyway? Cancel, then press the arrow again to pass over it.`), Me = { cardId: s, laneId: v.id }, ln(s, v.id, z, F);
        return;
      }
    }
    const $ = k.find((z) => g.includes(z)), q = v && $ ? `${te(p)} can't go in ${v.label}: ${nt(o, s, v.id) ?? "that move is not available."} ` : "";
    if (pe(), !$) {
      const z = k[0];
      if (!z) {
        if (!f && qo()) {
          const j = Un(o, s);
          if (j) {
            e.announce?.(j), Y(n.onRefuse, { cardId: s, laneId: null, reason: j });
            return;
          }
          Ps(p, a);
          return;
        }
        e.announce?.(`${te(p)} has no lane to move to on that side.`);
        return;
      }
      const F = nt(o, s, z.id) ?? "That move is not available.";
      le = { laneId: z.id, reason: F, timer: setTimeout(() => pe(), 1500) }, G(ee?.next ?? L ?? o), st(z.id, ee?.next ?? L ?? o), e.announce?.(`${te(p)} can't move to ${z.label}. ${F}`), Y(n.onRefuse, { cardId: s, laneId: z.id, reason: F });
      return;
    }
    if ($.id === p.laneId) {
      at(), st($.id, L ?? o), e.announce?.(`${te(p)} is back in ${$.label}.`);
      return;
    }
    const Q = Lt(o, s, $.id);
    ee = { cardId: s, laneId: $.id, next: Q }, G(Q), st($.id, Q), Y(n.onPreview, Q), e.announce?.(`${q}${te(p)} to ${$.label}: ${ut(Q, $.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function st(s, a = o) {
    const f = i ? Js(a, ie.column(s)) : et(a, { layout: ue, rows: Fr() }).places.find((v) => v.laneId === s), p = e.canvas?.viewbox?.();
    if (!f || !p || !(p.width > 0) || !(p.height > 0)) return;
    const g = 16, h = (v, E, $, q) => E + g * 2 >= q || v - g < $ ? v - g - $ : v + E + g > $ + q ? v + E + g - ($ + q) : 0, y = h(X.x + f.x, f.width, p.x, p.width), k = h(X.y + f.y, f.height, p.y, p.height);
    (y || k) && e.panBy?.({ x: y, y: k });
  }
  function $t() {
    if (!n.onSelect || Tn) return;
    const s = R ? [] : e.getSelectedNodes?.() ?? [], a = s.length === 1 && D.get(s[0].id) === s[0] ? Ie(s[0].id) : null;
    A && s.some((y) => !T.has(y.id)) && (A = null, ze && Rt(ze));
    const [f, p] = A ? A.split(">") : [], g = a?.kind === "card" ? { cardId: a.key } : a?.kind === "lane" ? { laneId: a.key } : f && p && !a ? { path: { from: f, to: p } } : null, h = g ? JSON.stringify(g) : null;
    h !== Ir && (Ir = h, Y(n.onSelect, g));
  }
  function $r() {
    Z && (Z = null, G(o), Y(n.onPreview, null));
  }
  function at() {
    ee && (ee = null, Y(n.onPreview, null), G(L ?? o));
  }
  function Ps(s, a) {
    const { width: f } = Ze(o), p = D.get(ke(ie.card(s.id)))?.options, g = p?.width ?? 228, h = Vt({
      x: a > 0 ? X.x + f + 32 : X.x - g - 32,
      y: p?.y ?? X.y,
      width: g,
      height: p?.height ?? 76
    }, a), y = Si(o, s.id);
    ee = { cardId: s.id, laneId: null, side: a, spot: h, next: o }, G(o), Y(n.onPreview, y), e.announce?.(`${te(s)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function Ye() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function en() {
    return !R && !B && !L && !J && !Ye() && !C && qo();
  }
  function po() {
    ne && (ne = null, R || Qe());
  }
  function tn(s) {
    const a = o.lanes.map((p) => D.get(ke(ie.column(p.id)))).filter(Boolean), f = e.hitTestNodes(s, a, { padding: 6 });
    return f ? Ie(f.id)?.key ?? null : null;
  }
  function nn(s) {
    const a = s.options ?? {}, f = is({
      backgroundColor: a.backgroundColor,
      textColor: a.fontColor,
      fontFamily: a.fontFamily,
      fontSize: a.fontSize,
      borderColor: a.borderColor,
      borderWidth: a.borderWidth
    }), p = String(a.text ?? ""), g = p.replace(/\s+/g, " ").trim(), h = {};
    p.trim() !== g && p.length <= 4e3 && (h.text = p.trim()), typeof a.shape == "string" && /^[a-z]{1,24}$/i.test(a.shape) && (h.shape = a.shape);
    for (const k of ["width", "height"]) Number.isFinite(a[k]) && a[k] >= 10 && a[k] <= 4e3 && (h[k] = Math.round(a[k]));
    if (or(a.image)) {
      h.image = { src: a.image };
      for (const [k, v] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(a[v]) && a[v] >= 1 && a[v] <= 2e4 && (h.image[k] = a[v]);
    }
    a.link?.data && vi({ ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} }) && (h.link = { ...a.link.type ? { type: a.link.type } : {}, data: a.link.data, ...typeof a.link.show == "boolean" ? { show: a.link.show } : {} });
    const y = _s(s);
    return { id: s.id, label: g, ...f ? { look: f } : {}, ...Object.keys(h).length ? { asNote: h } : {}, ...y.length ? { lines: y } : {} };
  }
  function _s(s) {
    const a = /* @__PURE__ */ new Map(), f = (p) => typeof p == "string" && !!D.get(p) && D.get(p) === e.nodes.one(p);
    for (const p of s.relationships?.getAssociations?.() ?? [])
      (p.targetPoint || !f(p.childId)) && a.set(p.id, sn(p));
    for (const p of e.nodes?.allNodes ?? [])
      if (!(p === s || f(p.id)))
        for (const g of p.relationships?.getAssociations?.() ?? [])
          g.childId === s.id && !g.targetPoint && a.set(g.id, sn(g));
    for (const p of zo(o, s.id)) a.set(p.id, p);
    return [...a.values()];
  }
  function Nr(s) {
    return s.length > 1 ? s.slice(0, -1).join(", ") + " and " + s.at(-1) : s[0] ?? "";
  }
  function Rs(s, a) {
    for (const { node: h } of s) {
      const y = on(h);
      if (y) return y;
    }
    const f = o.lanes.find((h) => h.id === a), p = gt(o, a);
    if (f.capacity !== void 0 && !f.station && p + s.length > f.capacity) {
      const h = f.capacity - p;
      return h > 0 ? `It has room for ${h} more ${h === 1 ? "card" : "cards"}.` : `It already holds ${p} of ${f.capacity} ${f.capacity === 1 ? "card" : "cards"}.`;
    }
    let g = o;
    for (const { offer: h } of s) {
      const y = St(g, a, h);
      if (y) return y;
      g = wn(g, a, h);
    }
    return null;
  }
  function on(s) {
    if (s.options?.image && !or(s.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const a = s.options?.link;
    return a?.data && !vi({ ...a.type ? { type: a.type } : {}, data: a.data }) ? "A note with this link stays a note." : Ws(s) ? Ro : null;
  }
  function Nt(s) {
    return !!s && D.get(s.id) !== s && !!e.isDerivedNode?.(s);
  }
  function Ws(s) {
    for (const a of s.relationships?.getAssociations?.() ?? [])
      if (!a.targetPoint && Nt(e.nodes.one(a.childId))) return !0;
    for (const a of e.nodes?.allNodes ?? [])
      if (!(a === s || !Nt(a))) {
        for (const f of a.relationships?.getAssociations?.() ?? []) if (f.childId === s.id && !f.targetPoint) return !0;
      }
    return !1;
  }
  const mo = (s) => s || "This note", te = (s) => s.label || "The empty card", Pr = (s) => {
    const a = String(s ?? "").toLowerCase();
    return a === "" || a === "rectangle" || a === "roundedrectangle" ? null : fl[a] ?? "shape";
  }, wo = (s) => (/^[aeiou]/i.test(s) ? "an " : "a ") + s, _r = (s) => {
    const a = s.flatMap((f) => {
      const p = Pr(f.asNote?.shape);
      return p ? [{ card: f, word: p }] : [];
    });
    if (!a.length) return "";
    if (s.length === 1) {
      const { word: f } = a[0];
      return f === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${wo(f)}: drag it off the board to get its ${f} back.`;
    }
    return " " + a.map(({ card: f, word: p }) => p === "shape" ? `${te(f)} had its own shape` : `${te(f)} was ${wo(p)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, qs = (s) => {
    const a = Pr(s);
    return a ? a === "shape" ? " It has its shape back." : ` It is ${wo(a)} again.` : "";
  };
  function rn() {
    return !R && !B && !L && !Ye() && !C && _l(o);
  }
  function sn(s) {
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
  function Rr(s, a) {
    const f = { ...s };
    return f.showParentArrow = a.showChildArrow ?? !0, f.showChildArrow = a.showParentArrow ?? !1, delete f.sourceAnchor, delete f.targetAnchor, a.targetAnchor && (f.sourceAnchor = a.targetAnchor), a.sourceAnchor && (f.targetAnchor = a.sourceAnchor), f;
  }
  function Wr(s) {
    if (!s || e.nodes.one(s.id) !== s) return null;
    if (D.get(s.id) === s) {
      const a = Ie(s.id);
      return a?.kind === "card" && o.cards.some((f) => f.id === a.key) ? a.key : null;
    }
    return s.options?.isComment || Nt(s) ? null : s.id;
  }
  function go(s, a) {
    if (s.cards.some((p) => p.id === a)) {
      const p = D.get(ke(ie.card(a)));
      return p?.relationships && p.svgGroup ? p : null;
    }
    const f = e.nodes.one(a);
    return f && D.get(a) !== f && !Nt(f) && f.svgGroup ? f : null;
  }
  function qr(s) {
    const a = [];
    for (const f of s) {
      const p = e.nodes.one(f.parentId);
      if (!p?.relationships || D.get(p.id) === p || p.relationships.hasAssociationId?.(f.id)) continue;
      if (f.targetPoint) {
        const y = p.relationships.addFloatingAssociation(f.targetPoint, fn(f));
        a.push({ type: "addRelationship", data: { ...y } });
        continue;
      }
      const g = e.nodes.one(f.childId);
      if (!g || D.get(g.id) === g) continue;
      const h = p.relationships.addAssociation(g, fn(f));
      a.push({ type: "addRelationship", data: { ...h } });
    }
    return a;
  }
  function zs(s) {
    const a = /* @__PURE__ */ new Set();
    for (const f of s.lines ?? []) {
      if (f.targetPoint) {
        const q = go(s, f.parentId);
        if (!q || D.get(q.id) !== q) continue;
        const Q = { ...f, parentId: q.id }, z = JSON.stringify(Q);
        a.add(f.id);
        const F = Le.get(f.id);
        if (F && F.key === z && F.holder === q && !F.other && q.relationships.hasAssociationId?.(f.id)) continue;
        F && e.nodes.one(F.holder.id) === F.holder && F.holder.relationships?.removeAssociation?.(f.id), q.relationships.addFloatingAssociation(f.targetPoint, fn(Q)), Le.set(f.id, { holder: q, other: null, swapped: !1, key: z });
        continue;
      }
      const p = go(s, f.parentId), g = go(s, f.childId);
      if (!p || !g || p === g) continue;
      const h = D.get(p.id) !== p, y = h ? g : p, k = h ? p : g, v = h ? Rr({ ...f, parentId: y.id, childId: k.id }, f) : { ...f, parentId: y.id, childId: k.id }, E = JSON.stringify(v);
      a.add(f.id);
      const $ = Le.get(f.id);
      $ && $.key === E && $.holder === y && $.other === k && y.relationships.hasAssociationId?.(f.id) || ($ && e.nodes.one($.holder.id) === $.holder && $.holder.relationships?.removeAssociation?.(f.id), y.relationships.addAssociation(k, fn(v)), Le.set(f.id, { holder: y, other: k, swapped: h, key: E }));
    }
    for (const [f, p] of [...Le])
      a.has(f) || (e.nodes.one(p.holder.id) === p.holder && p.holder.relationships?.hasAssociationId?.(f) && p.holder.relationships.removeAssociation(f), Le.delete(f));
  }
  function $n(s) {
    const a = s.parentId ? e.nodes.one(s.parentId) : null, f = s.id ?? s.childId;
    !a?.relationships || !f || e.withPolicyAuthority(() => {
      (a.relationships.hasAssociationId?.(f) || !s.id) && a.relationships.removeAssociation(f);
    });
  }
  let an = null;
  function js(s, a) {
    if (s === "addRelationship") {
      if (Le.get(a?.id)?.holder.id === a?.parentId) return;
      const f = !!a?.targetPoint, p = e.nodes.one(a?.parentId), g = f ? null : e.nodes.one(a?.childId), h = Wr(p), y = f ? null : Wr(g);
      if (Nt(p)) return;
      const k = an?.lineId === a?.id ? o.lines?.find((Q) => Q.id === a?.id) : void 0;
      k && (an = null);
      const v = (Q) => {
        $n(a), k && G(L ?? o), e.announce?.(Q), Y(n.onRefuse, { reason: Q, laneId: null });
      };
      if (!rn()) {
        $n(a), k && G(L ?? o);
        return;
      }
      if (Nt(g)) return v(Ro);
      if (!h || !y && !f) return v(k ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const E = f ? String(a.childId) : y;
      if (k) {
        const Q = o.cards.some((oe) => oe.id === h), z = !f && o.cards.some((oe) => oe.id === y);
        if (!Q && !z) return xt({ remove: k.id });
        const F = { ...sn(a), id: k.id, parentId: h, childId: E }, j = gn(o, F);
        if (j) return v(j);
        $n(a), xt({ set: F });
        return;
      }
      const $ = ys(o, h, E, sn(a)), q = gn(o, $);
      if (q) return v(q);
      $n(a), xt({ set: $ });
      return;
    }
    if (s === "removeRelationship") {
      const f = [...Le].find(([g, h]) => (g === a?.id || !a?.id && h.other?.id === a?.childId) && h.holder.id === a?.parentId)?.[0];
      if (!f) return;
      const p = Le.get(f);
      if (Le.delete(f), e.nodes.one(p.holder.id) !== p.holder || p.other && e.nodes.one(p.other.id) !== p.other || !rn())
        return rn() || R ? void 0 : G(L ?? o);
      an = { lineId: f }, queueMicrotask(() => {
        R || an?.lineId !== f || (an = null, xt({ remove: f }));
      });
      return;
    }
    if (s === "onLinePropertiesChanged")
      for (const f of Array.isArray(a) ? a : [a]) {
        const p = [...Le].find(([$, q]) => $ === f?.associationId && q.holder.id === f?.id);
        if (!p) continue;
        const [g, h] = p, y = o.lines?.find(($) => $.id === g), k = h.holder.relationships?.getAssociations?.().find(($) => $.id === g);
        if (!y || !k) continue;
        if (!rn()) {
          G(L ?? o);
          continue;
        }
        const v = sn(k), E = h.swapped ? Rr({ ...v, id: y.id, parentId: y.parentId, childId: y.childId }, v) : { ...v, id: y.id, parentId: y.parentId, childId: y.childId };
        JSON.stringify(Ds(E)) !== JSON.stringify(y) && (Le.set(g, { ...h, key: "" }), xt({ set: E }));
      }
  }
  function Ds(s) {
    return Kn({ ...o, lines: [] }, s)?.lines?.[0] ?? null;
  }
  function xt(s) {
    const a = o.lines?.find((k) => k.id === ("set" in s ? s.set.id : s.remove)), f = "set" in s ? Kn(o, s.set) : Ci(o, s.remove);
    if (!f || f === o) return;
    e.beginHostStep?.(), o = f, e.endHostStep?.(), G(L ?? o);
    const p = "set" in s ? s.set : a, g = [p.parentId, p.childId].map((k) => o.cards.find((v) => v.id === k)?.label ?? e.nodes.one(k)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), h = (k) => g[k] || (k === 1 && p.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in s ? a ? `The line from ${h(0)} to ${h(1)} changed.` : p.targetPoint ? `${h(0)} has a line to a point on the canvas.` : `${h(0)} is joined to ${h(1)}.` : `The line from ${h(0)} to ${h(1)} was taken away.`);
    const y = Y(n.onChange, _e(o), { line: s });
    Wo(y, () => {
      if (R || o !== f) return;
      const k = a ? Kn(o, a) : "set" in s ? Ci(o, s.set.id) : null;
      k && (o = k, G(L ?? o));
    });
  }
  function Bs(s) {
    const a = new Map(s.map((p) => [p.id, p])), f = new Map((o.lines ?? []).map((p) => [p.id, p]));
    for (const p of f.keys()) a.has(p) || xt({ remove: p });
    for (const [p, g] of a)
      JSON.stringify(f.get(p)) !== JSON.stringify(g) && gn(o, g) === null && xt({ set: g });
  }
  function yo(s, a) {
    let f = o;
    const p = /* @__PURE__ */ new Map(), g = s.map(({ node: v, offer: E, from: $ }) => {
      let q = E.lines;
      for (const [F, j] of p) q = qt(q, F, j);
      f = wn(f, a, { ...E, ...q ? { lines: q } : {} });
      const Q = f.cards[f.cards.length - 1];
      Q.id !== v.id && p.set(v.id, Q.id);
      const z = { ...v.options ?? {}, ...$ ? { x: $.x, y: $.y } : {} };
      return { node: v, card: Q, kept: z, lines: qt(q ?? [], v.id, Q.id), under: E.under, day: E.day };
    });
    e.beginHostStep?.(), o = f;
    let h = o;
    for (const { node: v, card: E } of g)
      E.id !== v.id && ve.set(v.id, E.id), yt.set(ke(ie.card(E.id)), { x: v.options?.x ?? 0, y: v.options?.y ?? 0 }), Pt(() => e.removeNode(v.id));
    e.endHostStep?.(), G(o), Hs(ke(ie.card(g[0].card.id)));
    const y = g.length === 1 && Ai(o, g[0].card) === "" && g[0].card.label ? g[0].card : null;
    y && Gs(ke(ie.card(y.id)), y.label);
    const k = o.lanes.find((v) => v.id === a);
    e.announce?.(g.length === 1 ? `${te(g[0].card)} is now a card in ${k.label}. ${ut(o, a)}.${_r([g[0].card])}` : `${Nr(g.map(({ card: v }) => te(v)))} are now cards in ${k.label}. ${ut(o, a)}.${_r(g.map(({ card: v }) => v))}`);
    for (const { node: v, card: E, kept: $, lines: q, under: Q, day: z } of g) {
      const F = { cardId: E.id, laneId: a, noteToCard: {
        noteId: v.id,
        label: lr(o, E),
        ...Q && { under: Q },
        ...z !== void 0 && { day: z },
        ...E.look ? { look: E.look } : {},
        ...E.asNote ? { asNote: E.asNote } : {},
        ...q.length ? { lines: q } : {}
      } }, j = () => {
        o !== h || !o.cards.some((de) => de.id === E.id) || (o = re({ ...o, cards: o.cards.filter((de) => de.id !== E.id), lines: qt(o.lines, E.id, v.id) }), h = o, G(o));
      }, oe = Y(n.onChange, _e(o), F);
      e.holdTrade?.(v.id, oe), jr(oe, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: v.id, isComment: !1 } }]);
      }, () => {
        if (!R) {
          if (j(), !e.nodes.one($.id)) {
            e.beginHostStep?.();
            const de = Pt(() => e.addNode({ ...$ }));
            de && (de.announcedByCreator = !0), e.endHostStep?.();
            const dt = qt(q, E.id, v.id).filter((fe) => !o.cards.some((ge) => ge.id === fe.parentId || ge.id === fe.childId));
            de?.ready?.then?.(() => {
              R || Pt(() => qr(dt));
            });
          }
          e.announce?.(`${te(E)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        R || (j(), e.keepTrade?.(v.id), e.announce?.(`Someone else put ${te(E)} on the board first.`));
      });
    }
  }
  function zr(s, a) {
    const f = o.cards.find(($) => $.id === s), p = ae.get(ke(ie.card(s))) ?? {}, g = ns(f), h = e.nodes.one(g) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : g, y = (Cn.cornerRadius ?? 0) > 0, k = f.asNote, v = Ai(o, f), E = {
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
    for (const $ of Object.keys(E)) E[$] === void 0 && delete E[$];
    return { id: h, note: E };
  }
  function Nn(s, a, f = "", p = !1) {
    const g = o.cards.find((fe) => fe.id === s), h = o.lanes.find((fe) => fe.id === g.laneId), y = o.cards.findIndex((fe) => fe.id === s), k = o.cards.slice(y + 1).find((fe) => fe.laneId === g.laneId)?.id, { id: v, note: E } = zr(s, a), $ = g.asNote, q = zo(o, s), { leave: Q } = zl(o, s, v), z = Si(o, s, v);
    e.beginHostStep?.(), o = z;
    const F = o;
    v !== s ? ve.set(v, s) : ve.delete(v);
    const j = Pt(() => e.addNode(E));
    j && (j.announcedByCreator = !0), e.endHostStep?.(), G(o);
    const oe = Promise.resolve(j?.ready).then(() => R || !j || e.nodes.one(v) !== j ? [] : Pt(() => qr(Q))).catch(() => []);
    j?.ready?.then?.(() => {
      if (R || e.nodes.one(v) !== j) return;
      const fe = () => e.selectNodes?.([j]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(fe) : fe();
    }), p || e.announce?.(`${te(g)} is now a note on the canvas.${f} ${h.label}: ${ut(o, h.id)}.${qs($?.shape)}`);
    const de = () => {
      e.nodes.one(v) === j && (e.beginHostStep?.(), Pt(() => e.removeNode(v)), e.endHostStep?.());
    }, dt = Y(n.onChange, _e(o), { cardId: s, cardToNote: { noteId: v } });
    return e.holdTrade?.(v, dt), jr(dt, () => {
      oe.then((fe) => {
        j && e.nodes.one(v) === j && e.sendHeld?.([{ type: "onNodeAdded", data: { id: v, nodeOptions: No(j.options) } }, ...fe]);
      });
    }, () => {
      if (!R) {
        if (de(), o === F && !o.cards.some((fe) => fe.id === s)) {
          const fe = {
            id: s,
            label: g.label,
            ...g.look ? { look: g.look } : {},
            ...g.asNote ? { asNote: g.asNote } : {},
            ...q.length ? { lines: q } : {}
          }, ge = wn(o, g.laneId, fe, k);
          ge && (o = ge, G(o));
        }
        e.announce?.(`${te(g)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      R || (de(), e.keepTrade?.(v), e.announce?.(`Someone else took ${te(g)} off the lanes first.`));
    }), { added: j, answer: dt };
  }
  function Fs(s, a, f) {
    const p = f.map((v) => v.id), g = p.indexOf(a), h = s.cards.find((v) => v.id === a);
    if (g < 0 || !h) return s;
    const y = s.cards.filter((v) => v !== h), k = y.findIndex((v) => p.indexOf(v.id) > g);
    return y.splice(k < 0 ? y.length : k, 0, h), re({ ...s, cards: y });
  }
  function Hs(s) {
    we = we.then(() => {
      const a = D.get(s);
      if (R || !a) return;
      const f = () => e.selectNodes?.([a]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
    });
  }
  function Gs(s, a) {
    we = we.then(() => {
      const f = D.get(s);
      R || B || C || !f?.editor?.startInline || f.editor.startInline({ text: a, caret: "all" });
    });
  }
  function Pt(s) {
    return typeof e.onlyHere == "function" ? e.onlyHere(s) : s();
  }
  function jr(s, a, f, p) {
    if (!s || typeof s.then != "function") return a();
    const g = s.then((h) => {
      h === !0 ? a() : h === !1 ? f() : h === "taken" && p();
    }, () => f());
    e.holdUntil?.(g);
  }
  function ln(s, a, f, p) {
    if (!n.confirmOverride || B || L || Ye() || C) return;
    const g = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, h = (z, F) => {
      if (!p) {
        const oe = xn(z, s, a, F);
        return oe && { next: oe };
      }
      const j = De(z, [{ ...p.edit, override: !0 }], { actor: { by: F.by, via: "chat" }, now: F.at });
      return "refused" in j ? null : { next: j.workshop, said: j.report.edits.map((oe) => oe.said).join(" ") };
    }, y = h(o, g);
    if (!y) return;
    const k = o.cards.find((z) => z.id === s), v = o.lanes.find((z) => z.id === a);
    if (!k) return;
    const E = y.next.cards.find((z) => z.id === s)?.override?.sentence ?? f, $ = p?.to ?? (p && i?.overrideWords?.(o, p.edit));
    let q;
    const Q = { cardId: s, laneId: a, card: k.label, lane: v?.label ?? "", reason: E, ...$ && { to: $ } };
    try {
      q = n.confirmOverride(Q);
    } catch (z) {
      console.error("WORKSHOP: confirmOverride threw", z);
      return;
    }
    Promise.resolve(q).then((z) => {
      if (z !== !0 || R || B || L || Ye()) return;
      const F = o.cards.find((de) => de.id === s), j = F && h(o, { by: Y(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!F || !j) {
        e.announce?.(`${F ? te(F) : "That card"} can't be moved ${$ ?? "to " + (v?.label ?? "there")} now.`);
        return;
      }
      o = j.next, G(o), e.announce?.(j.said ?? `${te(F)} moved to ${v?.label ?? ""} anyway. ${E}`);
      const oe = o.cards.find((de) => de.id === s)?.laneId ?? a;
      Y(n.onChange, _e(o), { cardId: s, laneId: oe, override: !0, reason: E, ...p && { edits: [{ ...p.edit, override: !0 }] } });
    }, () => {
    });
  }
  function Us(s, a, f) {
    pe(!1), le = { laneId: a.laneId, reason: a.reason, timer: setTimeout(() => pe(), 1500) }, G(o, { skip: a.cardId });
    const p = o.lanes.find((g) => g.id === a.laneId);
    e.announce?.(`${s || "The empty card"} can't move ${f ?? "to " + (p?.label ?? "that lane")}. ${a.reason}`), Y(n.onRefuse, a);
  }
  function pe(s = !0) {
    le && (clearTimeout(le.timer), le = null, s && !R && Qe());
  }
  function Qe() {
    G(J && J.outcome.kind === "candidate" ? J.outcome.next : ee?.next ?? L ?? o, { skip: J?.cardId });
  }
  function ko(s, a = !1) {
    const f = o.cards.find((p) => p.id === s)?.label ?? "";
    return a ? f : P.get(s) || f;
  }
  const Je = /* @__PURE__ */ new Map();
  function Dr(s) {
    const a = ai(s), f = new Set(R ? [] : a?.notes ?? []), p = C || B, g = zi(s), h = [];
    for (const k of /* @__PURE__ */ new Set([...Je.keys(), ...f])) {
      const v = e.nodes?.one?.(k);
      if (!v) {
        f.has(k) || Je.delete(k);
        continue;
      }
      const E = f.has(k) ? p ? g ? 1 : 0 : 0.55 : 1, $ = Je.get(k) ?? 1;
      E !== $ && (v.setNoteOpacity?.(E, { duration: $ === 0 && E === 1 && !hn() ? 420 : 0 }), $ === 0 && E === 1 && h.push(String(v.options?.text ?? "").trim())), v.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", f.has(k)), f.has(k) ? Je.set(k, E) : Je.delete(k);
    }
    const y = h.filter(Boolean).join(" ");
    y && e.announce?.("Revealed: " + y);
  }
  function Br(s) {
    const a = Yr(s, Fr()), f = new Map(a.map((h) => [h.options.id, h.options]));
    if (C) for (const h of Dn(s).keys()) {
      const y = f.get(ie.card(h));
      if (!y) continue;
      const k = P.get(h);
      if (y.text = ko(h), y.textYAlign = k ? "top" : "middle", y.textXAlign = k ? "left" : "center", !k) {
        y.textOpacity = 0.62;
        continue;
      }
      delete y.textOpacity;
      const v = s.cards.find((ge) => ge.id === h), E = s.cards.filter((ge) => ge.laneId === v?.laneId), $ = Math.max(13, Math.min(Number(y.fontSize) || 15, 15)), q = Number(y.width) || 0, Q = Number(y.height) || 0, z = Math.max(1, Math.floor((q - 24) / ($ * 0.47))), F = k.split(/\s+/).reduce((ge, cn) => {
        const Oo = ge[ge.length - 1];
        return Oo && (Oo + " " + cn).length <= z ? ge[ge.length - 1] = Oo + " " + cn : ge.push(cn), ge;
      }, []).reduce((ge, cn) => ge + Math.max(1, Math.ceil(cn.length / z)), 0), j = Math.ceil(F * $ * 1.3 + 24);
      if (y.fontSize = $, j <= Q || E[E.length - 1]?.id !== h) continue;
      const oe = (ge) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(ge ?? ""))?.[1] ?? 0);
      y.height = j, y.vectorPath && (y.vectorPath = ot(q, j, oe(y.vectorPath)));
      const de = v && f.get(ie.column(v.laneId));
      if (!de) continue;
      const dt = Number(y.yPos) + j + 10, fe = Number(de.yPos);
      dt > fe + Number(de.height) && (de.height = dt - fe, de.vectorPath && (de.vectorPath = ot(Number(de.width), de.height, oe(de.vectorPath))));
    }
    const p = (h, y, k, v = !1) => {
      const E = f.get(ie.column(h));
      E && (E.borderColor = y, E.borderWidth = k, delete E.borderStyle);
      const $ = v && f.get(ie.lane(h));
      $ && ($.borderColor = y, $.borderWidth = k);
    }, g = J?.cardId ?? ee?.cardId;
    if (Fe = /* @__PURE__ */ new Map(), g) {
      const h = o.cards.find((v) => v.id === g)?.laneId, y = xi(o, g);
      if (!i || i.laneCues)
        for (const v of y) v.id !== h && (p(v.id, yi, 2), Fe.set(v.id, "open"));
      if (i?.laneCues) {
        for (const v of o.lanes) if (!y.includes(v)) {
          const E = f.get(ie.column(v.id));
          E && (E.backgroundColor = "#e9e8e2"), Fe.set(v.id, "closed");
        }
      }
      const k = J ? J.outcome : ee?.laneId ? { kind: "candidate", laneId: ee.laneId } : null;
      k?.kind === "candidate" && (p(k.laneId, gi, 3, !0), Fe.set(k.laneId, "over")), k?.kind === "refused" && (p(k.laneId, _o, 3), Fe.set(k.laneId, "refused"));
    }
    if (ne && !g) {
      for (const h of ne.open) h !== ne.laneId && (p(h, yi, 2), Fe.set(h, "open"));
      ne.laneId && !ne.refusal && (p(ne.laneId, gi, 3, !0), Fe.set(ne.laneId, "over")), ne.laneId && ne.refusal && (p(ne.laneId, _o, 3), Fe.set(ne.laneId, "refused"));
    }
    if (ee?.laneId === null && ee.spot) {
      const h = f.get(ie.card(ee.cardId));
      h && (h.xPos = ee.spot.x, h.yPos = ee.spot.y);
    }
    if (le) {
      Fe.set(le.laneId, "refused"), p(le.laneId, _o, 3, !0);
      const h = f.get(ie.caption(le.laneId));
      if (h && (h.text = le.reason, h.foregroundColor = "#b42318", !i)) {
        const y = f.get(ie.column(le.laneId));
        y && (h.xPos = y.xPos + 6, h.width = y.width - 12, h.height = 30, h.vectorPath = ot(h.width, 30, 0), h.backgroundColor = "transparent");
      }
    }
    if (co = /* @__PURE__ */ new Set(), L && s === L) {
      const h = (k, v) => JSON.stringify(k) === JSON.stringify(v), y = (k) => {
        const v = f.get(k);
        v && (v.borderStyle = "dashed", v.borderColor = ul, v.borderWidth = 2, co.add(ke(k)));
      };
      for (const k of s.cards) h(k, o.cards.find((v) => v.id === k.id)) || y(ie.card(k.id));
      for (const k of s.lanes) h(k, o.lanes.find((v) => v.id === k.id)) || y(ie.lane(k.id));
    }
    for (const h of a) {
      h.options.id = ke(h.options.id);
      for (const y of h.relationships.associations)
        y.parentId = ke(y.parentId), y.childId = ke(y.childId);
    }
    return a;
  }
  function Fr() {
    return J || ee ? o.lanes.map((s) => o.cards.filter((a) => a.laneId === s.id).length) : void 0;
  }
  function G(s, a = {}) {
    if (R) return;
    Re = a.layout ?? ue, it = { model: s, skip: a.skip, grip: a.grip, animate: a.animate !== !1 };
    const f = Br(s), p = [];
    for (const { options: h } of f) {
      const y = h.id;
      if (D.has(y)) continue;
      const k = yt.get(y);
      yt.delete(y);
      const v = k && a.animate !== !1 && !hn() ? { ...h, xPos: k.x, yPos: k.y } : h, E = e.nodes.add(Fa(v));
      D.set(y, E), ae.set(y, { ...v }), E.ready && p.push(E.ready.then(() => {
        if (D.get(y) !== E) return;
        E.applyGovernance?.(), Sr(y) && E.toBack?.(!1), Ie(y)?.kind === "handle" && E.svgGroup?.front?.();
        const $ = Qr(it?.model ?? s, y);
        $ && E.svgGroup?.node?.setAttribute("aria-label", $);
      }).catch(() => {
      }));
    }
    const g = it;
    we = Promise.all([we, ...p]).then(() => {
      R || it !== g || Ks(Br(g.model), g);
    }).catch((h) => console.warn("WORKSHOP: could not draw the workshop", h));
  }
  function Ks(s, a) {
    const f = new Set(s.map((g) => g.options.id)), p = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [h, y] of [...D]) {
        if (f.has(h)) continue;
        for (const [v, E] of [...xe])
          E.parentId !== h && E.childId !== h || (E.parent.relationships?.removeAssociation(v), xe.delete(v));
        e.deselectNode?.(y), y.editor?.cancelInline?.(), D.delete(h), ae.delete(h);
        const k = Oe.get(h);
        k && (Oe.delete(h), Ae.delete(k)), e.nodes.remove(h);
      }
      for (const { options: h } of s) {
        const y = h.id, k = D.get(y);
        if (!k?.svgGroup) continue;
        const v = ae.get(y) ?? {}, E = k.editor?.isInlineEditing?.();
        (h.fontSize !== v.fontSize || h.foregroundColor !== v.foregroundColor || h.fontWeight !== v.fontWeight || h.textOpacity !== v.textOpacity || h.textYAlign !== v.textYAlign || h.textXAlign !== v.textXAlign) && (k.options.fontSize = h.fontSize, k.options.fontColor = h.foregroundColor, k.options.fontWeight = h.fontWeight, h.textOpacity !== v.textOpacity && (k.options.textOpacity = h.textOpacity ?? 1), h.textYAlign !== v.textYAlign && (k.options.textYAlign = h.textYAlign), h.textXAlign !== v.textXAlign && (k.options.textXAlign = h.textXAlign ?? "center"), k.applyTextStyle?.()), (h.width !== v.width || h.height !== v.height) && (h.vectorPath ? (k.options.width = h.width, k.options.height = h.height, k.setShape?.(k.options.shape, h.vectorPath), Sr(y) && k.toBack?.(!1)) : k.setSize?.(h.width, h.height)), h.text !== v.text && !E && k.setText?.(h.text), h.backgroundColor !== v.backgroundColor && k.setColors?.(h.backgroundColor), (h.borderColor !== v.borderColor || h.borderWidth !== v.borderWidth || h.borderStyle !== v.borderStyle) && (k.options.borderColor = h.borderColor, k.options.borderWidth = h.borderWidth, k.options.borderStyle = h.borderStyle, k.applyBorder?.());
        const $ = h.xPos !== v.xPos || h.yPos !== v.yPos || Math.abs((k.options.x ?? 0) - h.xPos) > 0.5 || Math.abs((k.options.y ?? 0) - h.yPos) > 0.5;
        if (y !== (a.skip && ke(ie.card(a.skip))) && y !== (a.grip && ke(a.grip)) && $) {
          const z = a.animate && !hn() ? 180 : 0, F = p.includes(k) ? () => {
            !R && D.get(y) === k && (e.getSelectedNodes?.() ?? []).includes(k) && e.updateSelectionResizeRotate?.();
          } : void 0;
          F && z && p.length === 1 && k.resizeRotate?.disable?.(), k.position(h.xPos, h.yPos, F, void 0, z);
        }
        const q = Qr(a.model, y);
        q && k.svgGroup.node.getAttribute("aria-label") !== q && k.svgGroup.node.setAttribute("aria-label", q), co.has(y) ? k.svgGroup.node.setAttribute("data-workshop-proposed", "") : k.svgGroup.node.removeAttribute("data-workshop-proposed"), k.svgGroup.node.toggleAttribute?.("data-workshop-focused", qe), k.svgGroup.node.toggleAttribute?.("data-workshop-draft", O);
        const Q = Ie(y);
        if (Q?.kind === "column") {
          const z = Fe.get(Q.key);
          z ? k.svgGroup.node.setAttribute("data-workshop-drop", z) : k.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        Q?.kind === "handle" && k.svgGroup.front?.(), ae.set(y, { ...h });
      }
      const g = /* @__PURE__ */ new Map();
      for (const h of s) for (const y of h.relationships.associations) g.set(y.id, y);
      for (const [h, y] of [...xe])
        g.has(h) && D.get(y.parentId) === y.parent && D.get(y.childId) === y.child || (y.parent.relationships?.removeAssociation(h), xe.delete(h));
      for (const [h, y] of g) {
        if (xe.has(h)) continue;
        const k = D.get(y.parentId), v = D.get(y.childId);
        !k?.relationships || !v?.svgGroup || (k.relationships.addAssociation(v, fn(y)), xe.set(h, { parentId: y.parentId, childId: y.childId, parent: k, child: v }));
      }
      zs(a.model);
    }), Rt(a.model), Pn = a.model, vo(), Dr(a.model), e.notifyNodeChanged?.();
  }
  let Pn = null;
  function dn() {
    return !!Re.narrow || Re.lanesPerRow === 1;
  }
  function bo() {
    let s;
    try {
      s = Ql(o, {}, i).width;
    } catch {
      s = void 0;
    }
    return { layout: Re, focused: qe, draft: O, scale: w, tagScale: m, narrow: dn(), room: s };
  }
  function Hr() {
    if (I === 1) return [1, 1];
    const s = So(), a = Math.min(I, Jo(s));
    return [a, Math.round(Gn(s, dn() && !O, a) * 20) / 20];
  }
  function vo() {
    if (!u || R) return;
    [w, m] = Hr();
    const s = Pn ?? o, a = i ? i.places(s, Re) : et(s, { layout: Re }), f = i || s.lanes[0]?.station ? void 0 : a.places;
    let p = null;
    for (const y of D.values()) {
      const k = y.svgGroup?.node;
      k?.parentNode && (!p || k.compareDocumentPosition(p) & 4) && (p = k);
    }
    u.draw({
      board: s,
      scope: r,
      origin: X,
      size: { width: a.width, height: a.height },
      ...bo(),
      places: f,
      under: p,
      maxScale: I,
      ...n.onFocusDone && { onDone: () => Y(n.onFocusDone) }
    });
    const g = i ? Wa(a.parts, a.width, a.height).places : void 0;
    uo = { places: f?.map((y) => ({ ...y, ...Cs(s, y, Cn) })) ?? g, width: a.width, height: a.height }, _t();
  }
  function Ys() {
    return (R ? [] : e.getSelectedNodes?.() ?? []).some((a) => D.get(a.id) === a);
  }
  function _t() {
    const s = ts, a = Pn ?? o;
    if (!!!(s && uo && !R && !B && !O && !_ && !L && !C && On !== "off" && (On === "always" || qe || Ys()))) {
      bt?.remove(), bt = null;
      return;
    }
    let p;
    try {
      p = s.controls(a, uo, { scale: Math.min(2, w), finger: dn() });
    } catch {
      p = [];
    }
    bt ? bt.update(p, X) : bt = s.draw(e, r ?? "main", p, {
      origin: X,
      announce: (g) => e.announce?.(g),
      onRuleEdit: (g, h) => {
        if (R || B || !n.onRuleEdit) return !1;
        const y = Y(n.onRuleEdit, g, h);
        return y instanceof Promise ? y.then(Boolean, () => !1) : !!y;
      }
    });
  }
  function Qs() {
    const s = e.canvas?.node, a = Hr;
    if ([w, m] = a(), I === 1 || !u || !s || typeof MutationObserver > "u") return;
    let f = null;
    const p = new MutationObserver(() => {
      f && clearTimeout(f), f = setTimeout(() => {
        f = null;
        const [g, h] = a();
        R || g === w && h === m || (w = g, m = h, vo());
      }, 120);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), b = () => {
      p.disconnect(), f && clearTimeout(f);
    };
  }
  let ze = null;
  function Gr(s) {
    const a = Ie(s);
    return a ? a.kind === "card" ? a.key : i?.cardOfPart?.(o, Pe(s)) ?? null : null;
  }
  function Ur() {
    if (x) return i?.cardOfPart?.(o, x.name) ?? null;
    if (J) return J.cardId;
    if (En) return En;
    const s = R ? [] : e.getSelectedNodes?.() ?? [];
    return s.length === 1 && D.get(s[0].id) === s[0] ? Gr(s[0].id) : null;
  }
  let xo = null;
  function Kr() {
    R || !c || !ze || Ur() !== xo && Rt(ze);
  }
  function Rt(s) {
    if (c) {
      ze = s, xo = Ur();
      const a = o.lanes.map((g) => D.get(ke(ie.column(g.id)))?.svgGroup?.node).reduce((g, h) => h && (!g || g.compareDocumentPosition(h) & 4) ? h : g, null), f = e.canvas?.viewbox?.(), p = f && [f.x, f.y, f.width, f.height].every(Number.isFinite) ? { x: f.x - X.x, y: f.y - X.y, width: f.width, height: f.height } : null;
      c.draw(o, s === o ? null : s, {
        origin: X,
        layout: Re,
        above: a,
        view: p,
        announce: (g) => e.announce?.(g),
        focus: xo,
        boardFocused: qe,
        picked: A,
        onPick: Vs,
        gripSize: Zt,
        clamp: x?.last?.clampedReason ? { name: x.name, text: x.last.clampedReason } : J?.outcome.kind === "candidate" && J.outcome.said ? { name: "card-" + J.cardId, text: J.outcome.said } : !x && Ee ? { name: Ee.name, text: Ee.reason } : null,
        refused: !!x?.last?.refusal || !x && !!Ee,
        onUnlink: (g, h) => {
          if (B || L || J || x || Ye()) return;
          const y = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: h }, to: { id: g } } : { kind: "unlink_tasks", card: { id: g }, waitsOn: { id: h } }, k = De(o, [y]);
          "refused" in k ? e.announce?.(k.refused.reason) : Rn(k.workshop, o.lanes[0]?.station ? { laneId: h } : { cardId: g });
        }
      });
    }
  }
  function lt(s) {
    return { x: s.x - X.x, y: s.y - X.y };
  }
  function Io(s, a) {
    const f = i?.noteDay?.(o, lt(a), Re);
    return typeof f == "number" && Number.isFinite(f) && (s.day = f), s;
  }
  function Ao(s, a) {
    const f = i?.noteCell?.(o, lt(a), Re);
    return f ? s.cell = f : delete s.cell, s;
  }
  function Ze(s) {
    return i ? i.places(s, Re) : { ...et(s, { layout: ue }), parts: [] };
  }
  function Js(s, a) {
    const f = i.places(s, Re).parts.find((p) => p.name === a);
    return f ? { x: f.x, y: f.y, width: f.width, height: f.height } : void 0;
  }
  function So() {
    try {
      const s = e.getZoom?.();
      return typeof s == "number" && s > 0 ? s : 1;
    } catch {
      return 1;
    }
  }
  function Zs() {
    Ln?.(), Ln = null, Zt = Po(So());
    const s = e.canvas?.node;
    if (!_n() || !s || typeof MutationObserver > "u") return;
    let a = null;
    const f = () => {
      if (a = null, R || !_n()) return;
      if (x || J) {
        a = setTimeout(f, 250);
        return;
      }
      const g = Po(So());
      Math.abs(g - Zt) < 2 || (Zt = g, G(L ?? o));
    }, p = new MutationObserver(() => {
      a && clearTimeout(a), a = setTimeout(f, 200);
    });
    p.observe(s, { attributes: !0, attributeFilter: ["viewBox"] }), Ln = () => {
      p.disconnect(), a && clearTimeout(a);
    };
  }
  function _n() {
    return !i && !!o.lanes[0]?.station && qe && !B && !L && !Ye();
  }
  function Xs(s) {
    const a = Zi(s);
    if (!a || !_n()) return null;
    const f = o;
    return (p) => {
      const g = sl(f, p), h = ll(f, a, a.kind === "link" && g === a.from ? null : g);
      return h.next ? { next: h.next } : { next: f, clampedReason: h.refusal, refusal: h.refusal };
    };
  }
  function Vs(s) {
    if (R || qe) return;
    const a = e.getSelectedNodes?.() ?? [];
    T = new Set(a.map((h) => h.id)), A = s, a.length && e.clearSelection?.(), ze && Rt(ze), $t();
    const [f, p] = s.split(">"), g = (h) => o.lanes.find((y) => y.id === h)?.label ?? h;
    e.announce?.(`Path from ${g(f)} to ${g(p)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function Yr(s, a) {
    if (!i) {
      const f = Yl(s, { native: !0, origin: X, rows: a, layout: ue, style: Cn }).nodes;
      return _n() ? [...f, ...es(o, X, Zt)] : f;
    }
    return i.notes(s, Re, X, Cn);
  }
  function Rn(s, a, f) {
    const p = i ? i.editsBetween(o, s) : dl(o, s);
    if (!p.length) return !1;
    const g = De(o, p);
    return "refused" in g ? (e.announce?.(g.refused.reason), Y(n.onRefuse, { ...a, laneId: g.refused.laneId, reason: g.refused.reason }), !1) : (o = g.workshop, G(o, { skip: f }), e.announce?.(g.report.edits.map((h) => h.said).join(" ")), Y(n.onChange, _e(o), { ...a, edits: p }), !0);
  }
  function Qr(s, a) {
    const f = Ie(a);
    if (f?.kind === "lane" || f?.kind === "caption") {
      if (f.kind === "caption" && s.lanes.some((g) => g.station)) return null;
      const p = s.lanes.find((g) => g.id === f.key);
      return p ? `${p.label}, ${ut(s, p.id)}` : null;
    }
    if (f?.kind === "card") {
      const p = s.cards.find((h) => h.id === f.key), g = p && s.lanes.find((h) => h.id === p.laneId);
      return p && g ? `${p.label || "Empty card"}, in ${g.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return f?.kind === "handle" ? i ? i.label?.(s, Pe(a)) ?? null : al(s, Pe(a)) : null;
  }
  function Co(s, a) {
    const f = Yr(s).find((p) => p.options.id === a)?.options;
    return f ? { x: f.xPos, y: f.yPos } : null;
  }
  function It() {
    (J || x) && e.cancelGovernedDrag?.("host"), J = null, x = null, ee && (ee = null, Y(n.onPreview, null)), pe(!1);
  }
  return {
    toCanvas(s) {
      if (R || B || Ye() || C) return "This workshop is view-only here.";
      if (!o.cards.some((h) => h.id === s)) return "That card is no longer on the board.";
      const a = Un(o, s);
      if (a) return a;
      ee && at(), L && (It(), L = null, G(o), e.refreshGovernance?.());
      const { width: f } = Ze(o), p = D.get(ke(ie.card(s)))?.options, g = o.cards.find((h) => h.id === s);
      return Nn(s, Vt({
        x: X.x + f + 32,
        y: p?.y ?? X.y,
        width: g?.asNote?.width ?? p?.width ?? 228,
        height: g?.asNote?.height ?? p?.height ?? 76
      })), null;
    },
    get value() {
      return o;
    },
    get origin() {
      return { ...X };
    },
    get layout() {
      return { ...ue };
    },
    get bounds() {
      const { width: s, height: a } = Ze(o);
      return { x: X.x, y: X.y, width: s, height: a };
    },
    get frame() {
      const { width: s, height: a } = Ze(o);
      if (!u) return { x: X.x, y: X.y, width: s, height: a };
      const f = Zo(o, { width: s, height: a }, { ...bo(), scale: 1, tagScale: Gn(1, dn() && !O) });
      return { x: X.x + f.x, y: X.y + f.y, width: f.width, height: f.height };
    },
    frameAt(s) {
      const { width: a, height: f } = Ze(o);
      if (!u) return { x: X.x, y: X.y, width: a, height: f };
      const p = Math.min(I, Jo(s)), g = Zo(o, { width: a, height: f }, { ...bo(), scale: p, tagScale: I === 1 ? 1 : Math.round(Gn(s, dn() && !O, p) * 20) / 20 });
      return { x: X.x + g.x, y: X.y + g.y, width: g.width, height: g.height };
    },
    get focused() {
      return qe;
    },
    setFocused(s) {
      if (R) return;
      const a = qe;
      qe = !!s;
      for (const f of D.values()) f.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", qe);
      a !== qe && (A && (A = null, queueMicrotask($t)), !i && o.lanes[0]?.station ? (It(), Zs(), G(L ?? o)) : ze && Rt(ze), vo());
    },
    pulse() {
      return !R && !!u?.pulse();
    },
    get written() {
      return Object.fromEntries(P);
    },
    setControls(s) {
      R || (On = s === "always" || s === "selected" ? s : "off", _t());
    },
    setLayout(s) {
      if (R) throw new Error("This workshop has been detached.");
      const a = bi(s);
      i ? i.places(o, a) : et(o, { layout: a }), JSON.stringify(a) !== JSON.stringify(ue) && (It(), ue = a, G(L ?? o));
    },
    whenDrawn: () => we,
    update(s) {
      if (R) throw new Error("This workshop has been detached.");
      const a = re(s);
      It(), o = a;
      const f = B;
      B = S || l(o), G(L ?? o), B !== f && e.refreshGovernance?.();
    },
    preview(s) {
      if (R) throw new Error("This workshop has been detached.");
      const a = s ? re(s) : null;
      It(), L = a, _t(), G(L ?? o), e.refreshGovernance?.();
    },
    refuse(s, a) {
      const f = o.lanes.find((p) => p.id === s);
      R || !f || (pe(!1), le = { laneId: s, reason: a, timer: setTimeout(() => pe(), 1500) }, Qe(), e.announce?.(`${f.label}: ${a}`));
    },
    setReadOnly(s) {
      S = !!s;
      const a = S || l(o);
      R || B === a || (It(), B = a, _t(), G(L ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!R) {
        It(), R = !0, mn.get(e)?.delete(ho), Ln?.(), b?.(), u?.destroy(), er.delete(Ar), bt?.remove(), bt = null, Ee && clearTimeout(Ee.timer), e.element?.removeEventListener?.("pointerdown", Or, !0), vt && clearTimeout(vt), e.element?.ownerDocument?.removeEventListener?.("pointerup", Lr, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", Tr, !0), $s?.();
        for (const [s, a] of Je) a !== 1 && e.nodes?.one?.(s)?.setNoteOpacity?.(1, { duration: 0 });
        for (const s of Je.keys()) e.nodes?.one?.(s)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        Je.clear(), c && e.element?.removeEventListener?.("pointerover", Cr), e.withPolicyAuthority(() => {
          for (const [s, a] of Le) e.nodes.one(a.holder.id) === a.holder && a.holder.relationships?.removeAssociation?.(s);
          for (const [s, a] of xe) a.parent.relationships?.removeAssociation(s);
          for (const [s, a] of D)
            e.deselectNode?.(a), a.editor?.cancelInline?.(), e.nodes.one(s) === a && e.nodes.remove(s);
        }), xe.clear(), Le.clear(), D.clear(), ae.clear(), Ae.clear(), Oe.clear(), Es(), c?.destroy(), Tn = !1, $t(), e.notifyNodeChanged?.();
      }
    }
  };
}
function _e(e) {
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
function Wo(e, t, n) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && t?.();
  }, () => {
  });
}
function ki(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function ml(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function bi(e) {
  const t = {};
  return e?.lanesPerRow !== void 0 && (t.lanesPerRow = e.lanesPerRow), e?.narrow && (t.narrow = !0), e?.width !== void 0 && (t.width = e.width), t;
}
function wl(e) {
  const t = e.nodes?.allNodes ?? [];
  if (!t.length) return { x: 40, y: 40 };
  let n = -1 / 0, r = 1 / 0;
  for (const o of t)
    n = Math.max(n, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(n + 80), y: Math.round(r) };
}
function gl(e) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s callout is an object.");
  const t = e, n = Object.keys(t).find((i) => i !== "kicker" && i !== "text");
  if (n) throw new Error("A board’s callout does not take " + n + ".");
  const r = (i, l, c) => {
    if (typeof i != "string" || !i.trim() || i.trim().length > l || /[\u0000-\u0008\u000b-\u001f\u007f]/.test(i)) throw new Error(c + " has 1 to " + l + " characters of plain text.");
    return i.replace(/\s+/g, " ").trim();
  }, o = { kicker: r(t.kicker, 24, "A callout’s kicker") };
  return t.text !== void 0 && (o.text = r(t.text, 300, "A callout’s prompt")), o;
}
const yl = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid"];
function ce(e) {
  return yl.includes(e.kind) ? e.kind : void 0;
}
function Ce(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Be(e, t = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > t)
    throw new Error(`Labels must contain 1 to ${t} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function kl(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const t = ro(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function ro(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function Fn(e) {
  const t = ce(e);
  return t ? Ne(t).cards[0] : as;
}
const io = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function tr(e) {
  if (typeof e != "string" || !io.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function ns(e) {
  return e.noteId ?? e.id;
}
function so(e) {
  const t = ro(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function os(e) {
  const t = Ce(e);
  let n;
  try {
    n = new URL(Be(t.src, 2048));
  } catch {
    throw new Error("Use a full HTTPS address for the image.");
  }
  if (n.protocol !== "https:" || n.username || n.password || n.href.length > 2048)
    throw new Error("Use an HTTPS image address without sign-in details.");
  return { src: n.href, alt: Be(t.alt, 240) };
}
function je(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const rs = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, bl = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function nr(e) {
  const t = Ce(e), n = {}, r = (i) => {
    if (typeof i != "string" || !rs.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, l, c) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < l || i > c) throw new Error("A card size is out of range.");
    return i;
  };
  if (t.backgroundColor !== void 0 && (n.backgroundColor = r(t.backgroundColor)), t.textColor !== void 0 && (n.textColor = r(t.textColor)), t.borderColor !== void 0 && (n.borderColor = r(t.borderColor)), t.fontFamily !== void 0) {
    if (typeof t.fontFamily != "string" || !bl.test(t.fontFamily)) throw new Error("Use a plain type family for a card.");
    n.fontFamily = t.fontFamily;
  }
  return t.fontSize !== void 0 && (n.fontSize = o(t.fontSize, 6, 200)), t.borderWidth !== void 0 && (n.borderWidth = o(t.borderWidth, 0, 20)), Object.keys(n).length ? n : void 0;
}
function is(e) {
  const t = {};
  for (const [n, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        nr({ [n]: r }) && (t[n] = r);
      } catch {
      }
  return nr(t);
}
function or(e) {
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
function vi(e) {
  try {
    return !!Vn({ link: e });
  } catch {
    return !1;
  }
}
function Vn(e) {
  const t = Ce(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = Ce(t.image);
    if (!or(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
const Kt = 96, vl = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, xl = ["solid", "dashed", "dotted"], Il = 1e7;
function Yt(e) {
  const t = Ce(e);
  if (typeof t.id != "string" || !vl.test(t.id)) throw new Error("A line needs a short id.");
  const n = { id: t.id, parentId: tr(t.parentId), childId: tr(t.childId) };
  if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, l) => {
    const c = t[o];
    if (c != null) {
      if (typeof c != "number" || !Number.isFinite(c) || c < i || c > l) throw new Error("A line's look is out of range.");
      n[o] = c;
    }
  };
  if (t.lineColor !== void 0 && t.lineColor !== null) {
    if (typeof t.lineColor != "string" || !rs.test(t.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    n.lineColor = t.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), t.lineDash !== void 0 && t.lineDash !== null) {
    if (!xl.includes(t.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = Ce(t.targetPoint), i = (l) => typeof l == "number" && Number.isFinite(l) && Math.abs(l) <= Il;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((l) => l !== "x" && l !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const l = Ce(i), c = (u) => typeof u == "number" && Number.isFinite(u) && u >= 0 && u <= 1;
    if (!c(l.x) || !c(l.y) || Object.keys(l).some((u) => u !== "x" && u !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: l.x, y: l.y };
  }
  return n;
}
function Al(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(Yt).map((r) => ss(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (ft(n.map((r) => r.id), "line ID"), n.length > Kt) throw new Error(`A workshop holds up to ${Kt} lines.`);
  return n;
}
function ss(e, t) {
  if (!e.targetPoint || !t.has(e.childId)) return e;
  const { targetPoint: n, ...r } = e;
  return r;
}
function ft(e, t) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${t}.`);
}
function gr({ lanes: e, presentationOrder: t }) {
  if (t === void 0) return e.slice();
  if (!Array.isArray(t) || t.length !== e.length || new Set(t).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(t, (n) => {
    const r = e.find((o) => o.id === n);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function Sl(e) {
  return (e.signals ?? []).map((t) => {
    const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
    return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
  });
}
const Gt = (e) => "lane-" + e, rt = (e) => "card-" + e, eo = (e) => "image-" + e;
function Dd(e, t = {}) {
  const n = Sl(e), r = ie.of(t.scope);
  return gr(e).map((o) => {
    const i = e.cards.filter((u) => u.laneId === o.id), l = n.filter((u) => u.laneId === o.id), c = [r.lane(o.id)];
    return o.station?.image && c.push(r.image(o.id)), { lane: o, cards: i, signals: l, nodeIds: [...c, ...i.map((u) => r.card(u.id))] };
  });
}
const yr = 5, as = 24, rr = 3;
function Cl(e, t, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (l, c) => typeof l == "string" && l.trim().length > 0 && l.length <= c && !/[\u0000-\u001f\u007f<>]/.test(l), i = r.was === void 0 ? void 0 : Ol(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !t.includes(r.from) || r.from === n && !i || Object.keys(r).some((l) => !["by", "at", "sentence", "from", "was"].includes(l)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function Ol(e) {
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
function re(e) {
  const t = Ce(e);
  if (t.version !== 1) throw new Error("Unsupported workshop version.");
  if (t.kind !== void 0 && t.kind !== "release-plan" && !ce(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = ce(t), o = r ? Ne(r) : void 0, i = { id: je }, l = Be(t.title, 120), c = t.quiz !== void 0 && t.quiz !== null, u = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((O) => O?.kind === "write");
  if (!Array.isArray(t.lanes) || t.lanes.length < (u ? 1 : 2) || t.lanes.length > yr + (c ? 1 : 0))
    throw new Error(c ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const w = o?.cards ?? [as, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > w[0]) throw new Error(w[1]);
  const m = t.lanes.map((O) => {
    const _ = Ce(O), d = { id: je(_.id), label: Be(_.label) };
    if (_.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (_.capacity !== void 0) {
      const I = n ? 576 : 24;
      if (typeof _.capacity != "number" || !Number.isInteger(_.capacity) || _.capacity < 1 || _.capacity > I)
        throw new Error(`Lane capacity must be a whole number from 1 to ${I}.`);
      d.capacity = _.capacity;
    }
    if (o?.readLane?.(_, d, i), _.station !== void 0) {
      const I = Ce(_.station), S = (N) => {
        if (typeof N != "number" || !Number.isInteger(N) || N < 0 || N >= rr)
          throw new Error("Use map coordinates from 0 to 2.");
        return N;
      };
      if (!Array.isArray(I.next) || I.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const C = I.next.map(je);
      ft(C, "onward stop"), d.station = { column: S(I.column), row: S(I.row), next: C, outcome: Be(I.outcome, 160) }, I.image !== void 0 && (d.station.image = os(I.image));
    }
    return d;
  }), b = m.map((O) => O.id);
  ft(b, "lane ID");
  const A = t.weigh === void 0 ? void 0 : Ll(t.weigh, b, !!(n || r || t.experience !== void 0 || m.some((O) => O.station)));
  if (r && m.some((O) => O.station)) throw new Error("A business board has no map stations.");
  if ((n || m.some((O) => O.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (m.some((O) => O.station) && t.cards.every((O) => O?.free === !0))
    throw new Error("A map needs at least one token.");
  if (m.some((O) => O.station)) {
    if (!m.every((O) => O.station)) throw new Error("Give every station on the map a position.");
    ft(m.map((O) => O.station.column + "," + O.station.row), "map position");
    for (const O of m)
      if (O.station.next.some((_) => _ === O.id || !b.includes(_))) throw new Error("Connect each stop to another station on this map.");
  }
  const T = t.cards.map((O) => {
    const _ = Ce(O), d = { id: je(_.id), label: r ? Be(_.label) : kl(_.label), laneId: je(_.laneId) };
    if (!b.includes(d.laneId)) throw new Error("Card refers to an unknown lane.");
    if (_.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      d.override = Cl(_.override, b, d.laneId);
    }
    if (_.allowedLaneIds !== void 0) {
      if (!Array.isArray(_.allowedLaneIds) || _.allowedLaneIds.length > m.length) throw new Error("Invalid allowed lanes.");
      if (d.allowedLaneIds = _.allowedLaneIds.map(je), ft(d.allowedLaneIds, "allowed lane"), !d.allowedLaneIds.includes(d.laneId) && !d.override || !d.allowedLaneIds.every((I) => b.includes(I)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (_.look !== void 0) {
      const I = nr(_.look);
      I && (d.look = I);
    }
    if (_.asNote !== void 0) {
      const I = Vn(_.asNote);
      I && (d.asNote = I);
    }
    if (_.noteId !== void 0 && _.noteId !== d.id && (d.noteId = tr(_.noteId)), _.free !== void 0) {
      if (_.free !== !0 || !m.some((I) => I.station)) throw new Error("Only a map’s cards can be free of its paths.");
      d.free = !0;
    }
    if (o?.readCard(_, d, i), A && _.points !== void 0 && (d.points = Tl(_.points)), n) {
      if (typeof _.points != "number" || !Number.isInteger(_.points) || _.points < 1 || _.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (d.points = _.points, _.dependsOn !== void 0) {
        if (!Array.isArray(_.dependsOn) || _.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        d.dependsOn = _.dependsOn.map(je), ft(d.dependsOn, "dependency");
      }
    }
    return d;
  });
  ft(T.map((O) => O.id), "card ID");
  const x = { version: 1, title: l, lanes: m, cards: T };
  if (A && (x.weigh = A), t.experience !== void 0) {
    const O = Ce(t.experience);
    if (O.version !== 1 || O.kind !== "customer-interviews" && O.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    x.experience = { version: 1, kind: O.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    x.signals = t.signals.map((O) => {
      const _ = Ce(O), d = je(_.cardId), I = je(_.laneId);
      if (!T.some((S) => S.id === d) || !b.includes(I))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: je(_.id),
        label: Be(_.label),
        cardId: d,
        laneId: I,
        whenPresent: Be(_.whenPresent, 160),
        whenAbsent: Be(_.whenAbsent, 160)
      };
    }), ft(x.signals.map((O) => O.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const O = Al(t.lines, new Set(T.map((_) => _.id)));
    O.length && (x.lines = O);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    x.presentationOrder = gr({ lanes: m, presentationOrder: t.presentationOrder }).map((O) => O.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    if (n || r || t.experience !== void 0 || m.some((O) => O.station)) throw new Error("Only a board of plain columns can be a knowledge check.");
    x.quiz = Aa(t.quiz, b, T.map((O) => O.id));
  }
  t.tally !== void 0 && t.tally !== null && (x.tally = Ca(t.tally, b));
  const L = gl(t.callout);
  if (L && (x.callout = L), t.behaviour !== void 0 && (x.behaviour = $e().validate(t.behaviour, { ...x, kind: t.kind })), t.appearance !== void 0) {
    const O = ta(t.appearance, na({ lanes: m, kind: t.kind, nest: t.nest }));
    O && (x.appearance = O);
  }
  if (n)
    return x.kind = "release-plan", ia(x), x;
  if (r && o) {
    x.kind = r, o.readBoard(t, x, i);
    const O = o.validate(x);
    if (O) throw new Error(O);
    return x;
  }
  for (const O of m)
    if (gt({ cards: T.filter((_) => !_.override) }, O.id) > (O.capacity ?? 1 / 0))
      throw new Error(`Lane "${O.label}" exceeds its capacity.`);
  return x;
}
function gt(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function Ll(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = Ce(e), o = (l) => {
    const c = je(l);
    if (!t.includes(c)) throw new Error("A board weighs two of its own columns.");
    return c;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function Tl(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > kn) throw new Error("A card weighs from 1 to " + kn + ".");
  return e;
}
const ls = 65536;
function Bd(e) {
  const t = JSON.stringify(re(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > ls) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function Fd(e) {
  if (e.length > ls) throw new Error("This workshop is too large to open from a link.");
  const t = new URLSearchParams(e.slice(1)), n = t.get("model");
  if (!e.startsWith("#") || !n || Array.from(t.keys()).length !== 1)
    throw new Error("This link needs one workshop model.");
  let r;
  try {
    r = JSON.parse(n);
  } catch {
    throw new Error("This link contains unreadable workshop data.");
  }
  return re(r);
}
function kr(e, t, n) {
  const r = ce(e);
  return r ? Ne(r).planMove(e, t, n) : void 0;
}
function to(e, t) {
  if (ce(e)) return e.lanes.filter((r) => kr(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => In(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && gt(e, r.id) < (r.capacity ?? 1 / 0));
}
function ir(e, t, n) {
  const r = e.cards.find((i) => i.id === t), o = kr(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const i = In(e, r, n);
    if (!i) throw new Error("Move is unavailable.");
    return i;
  }
  if (!r || !to(e, r).some((i) => i.id === n)) throw new Error("Move is unavailable.");
  return r.laneId === n ? e : { ...e, cards: e.cards.map((i) => i === r ? ao({ ...r, laneId: n }) : i) };
}
function Ml(e, t, n) {
  if (!t.cards.find((c) => c.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((c) => c.id === n ? ao(c) : c) };
  let i = !1;
  try {
    re(o);
  } catch {
    i = !0;
  }
  const l = ce(e);
  return !i && l && (i = Ne(l).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in $e().check(e, o)), i ? t : o;
}
function ao(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function Lt(e, t, n) {
  const r = br(e, t, n);
  if (!r || r === e) return r;
  const o = Ml(e, r, t);
  return e.behaviour && "refused" in $e().check(e, o) ? null : o;
}
function El(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function Hd(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function $l(e, t) {
  if (!t.override) return !1;
  const n = e.cards.find((r) => r.id === t.id)?.override;
  return !n || JSON.stringify(n) !== JSON.stringify(t.override);
}
function Gd(e, t) {
  const n = e.cards.find((o) => o.id === t.id)?.override;
  if (!n || t.override) return !1;
  const r = n.was ?? {};
  return t.laneId === n.from && (r.lag === void 0 || (t.lag ?? 0) === r.lag) && (r.duration === void 0 || t.duration === r.duration) && (r.parentId === void 0 || (t.parentId ?? null) === r.parentId);
}
function Ud(e, t) {
  return e.cards.some((n) => n.laneId === t && n.override !== void 0);
}
function Kd(e, t, n) {
  const r = e.cards.find((o) => o.id === t);
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || Lt(e, t, n) || xn(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : nt(e, t, n) ?? "That move is not available.";
}
function ds(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Nl(e, t, n, r) {
  return { ...ds(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function xn(e, t, n, r) {
  const o = e.cards.find((w) => w.id === t);
  if (!o || o.laneId === n || !e.lanes.some((w) => w.id === n) || !El(e) || Lt(e, t, n)) return null;
  const i = nt(e, t, n) ?? "That move is not available.", l = br(e, t, n), c = l && l !== e ? l : ce(e) ? { ...e, cards: [...e.cards.filter((w) => w.id !== t), o] } : e, u = Nl(o, i, r);
  try {
    return re({ ...c, cards: c.cards.map((w) => w.id === t ? { ...ao(w), laneId: n, override: u } : w) });
  } catch {
    return null;
  }
}
function Yd(e, t, n) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
  const o = t.cards.map((i) => {
    const l = r.get(i.id), c = ao(i);
    if (!l) return c;
    const u = l.laneId !== i.laneId, w = (l.lag ?? 0) !== (i.lag ?? 0) || l.duration !== i.duration || (l.parentId ?? null) !== (i.parentId ?? null);
    if (!u && !w) return l.override ? { ...c, override: l.override } : c;
    if (!i.override) return c;
    if (u && !w) {
      const x = xn(e, i.id, i.laneId, n)?.cards.find((L) => L.id === i.id)?.override;
      return x ? { ...c, override: x } : c;
    }
    const m = e.kind === "launch-plan" || e.kind === "hiring-plan", b = ce(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : m ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...u ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!b.length) return c;
    const A = De(e, b, { actor: { by: ds(n).by, via: "chat" }, now: n.at }), T = "refused" in A ? void 0 : A.workshop.cards.find((x) => x.id === i.id);
    return T?.override && T.laneId === i.laneId && (T.lag ?? 0) === (i.lag ?? 0) && T.duration === i.duration && (T.parentId ?? null) === (i.parentId ?? null) ? { ...c, override: T.override } : c;
  });
  return { ...t, cards: o };
}
const Pl = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function sr(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + Pl[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function br(e, t, n) {
  const r = e.cards.find((l) => l.id === t);
  if (!r || !e.lanes.some((l) => l.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return In(e, r, n);
  const o = kr(e, t, n);
  if (o !== void 0) return o;
  const i = Zl(e, t, n);
  return i || (n === "prototype" && Et(e) === "customer-interviews" ? null : to(e, r).some((l) => l.id === n) ? ir(e, t, n) : null);
}
function xi(e, t) {
  return e.lanes.filter((n) => Lt(e, t, n.id) !== null);
}
function nt(e, t, n) {
  const r = br(e, t, n);
  if (r !== null) {
    const b = r === e || !e.behaviour ? null : $e().check(e, r);
    return b && "refused" in b ? b.refused.sentence : null;
  }
  const o = e.cards.find((b) => b.id === t), i = e.lanes.find((b) => b.id === n);
  if (!o || !i) return "That move is not available.";
  const l = ce(e), c = l && Ne(l).refusal;
  if (c) return c(e, t, n);
  const u = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return u;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return u;
    const b = Tt(e, n), A = { ...e, lanes: e.lanes.map((x) => x === i ? { id: i.id, label: i.label } : x) }, T = In(A, o, n);
    return T ? `Needs ${Tt(T, n) - b} points. It already holds ${b} of ${i.capacity} points.` : u;
  }
  const w = e.lanes.find((b) => b.id === o.laneId);
  if (w?.station && !o.free && !w.station.next.includes(n)) return `${i.label} can't be reached from ${w.label}.`;
  const m = gt(e, n);
  if (i.capacity !== void 0 && m >= i.capacity && !(w?.station && o.free)) {
    const b = w?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${m} of ${i.capacity} ${b}.`;
  }
  return u;
}
function qo(e) {
  return !0;
}
function _l(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !Et(e);
}
function Rl(e) {
  const t = Et(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function Wl(e) {
  const t = ro(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const ql = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function Qt(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && ql.test(t) && !n.has(t) ? t : An(e, "card");
}
function St(e, t, n) {
  const r = e.lanes.find((c) => c.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = Rl(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= Fn(e) ? `This board is at its size limit of ${Fn(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : ps(e, t, n) ? null : nt(hs(e, t, n), Qt(e, n.id), t);
  if (ce(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const c = ms(e, t, n);
    return typeof c == "string" ? c : Ii(e, c);
  }
  if (e.cards.length >= Fn(e)) return `This board is at its size limit of ${Fn(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((c) => c.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const l = gt(e, t);
  if (r.capacity !== void 0 && !i && l >= r.capacity) return `It already holds ${l} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const c = us(n.lines);
    if (!c) return "A line of this note can't be joined to a card.";
    const u = new Set((e.lines ?? []).map((w) => w.id));
    if ((e.lines?.length ?? 0) + c.filter((w) => !u.has(w.id)).length > Kt)
      return `A workshop holds up to ${Kt} lines.`;
  }
  return Ii(e, { ...e, cards: [...e.cards, { id: Qt(e, n.id), label: so(vr(n) || Mt(e)), laneId: t }] });
}
function Ii(e, t) {
  if (!e.behaviour) return null;
  const n = $e().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function cs(e) {
  try {
    return e && typeof e == "object" ? is(e) : void 0;
  } catch {
    return;
  }
}
function ar(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      Vn({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? Vn(t) : void 0;
}
function us(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = Yt(r);
    } catch {
      const i = (c) => {
        const { id: u, parentId: w, childId: m, targetPoint: b } = Ce(r);
        return Yt({ id: u, parentId: w, childId: m, ...c ? { targetPoint: b } : {} });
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
function lo(e, t, n) {
  return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function qt(e, t, n) {
  return e && e.map((r) => lo(r, t, n));
}
function fs(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function wn(e, t, n, r) {
  if (St(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return ps(e, t, n, r);
  if (ce(e)) {
    const O = ms(e, t, n), _ = O.cards[O.cards.length - 1], d = r === void 0 ? -1 : e.cards.findIndex((I) => I.id === r && I.laneId === t);
    return d < 0 ? O : { ...O, cards: [...e.cards.slice(0, d), _, ...e.cards.slice(d)] };
  }
  const o = cs(n.look), i = vr(n), l = i || Mt(e);
  let c = ar(n.asNote);
  i || (c = { ...c, text: "" }), l.length > 80 && c?.text === void 0 && l.length <= 4e3 && (c = { ...c, text: l });
  const u = Qt(e, n.id), w = u !== n.id && typeof n.id == "string" && io.test(n.id) ? n.id : void 0, m = e.lanes.some((O) => O.station), b = e.weigh && !c?.text ? za(l) : void 0, A = {
    id: u,
    label: so(b?.weight ? b.label : l),
    laneId: t,
    ...b?.weight ? { points: b.weight } : {},
    ...o ? { look: o } : {},
    ...c ? { asNote: c } : {},
    ...w ? { noteId: w } : {},
    ...m ? { free: !0 } : {}
  }, T = r === void 0 ? -1 : e.cards.findIndex((O) => O.id === r && O.laneId === t), x = T < 0 ? [...e.cards, A] : [...e.cards.slice(0, T), A, ...e.cards.slice(T)], L = n.lines === void 0 ? void 0 : fs(e, us(n.lines).map((O) => lo(O, n.id, A.id)));
  return re({ ...e, cards: x, ...L ? { lines: L } : {} });
}
function hs(e, t, n, r) {
  const { label: o, points: i } = Wl(typeof n.label == "string" ? n.label : ""), l = Qt(e, n.id), c = l !== n.id && typeof n.id == "string" && io.test(n.id) ? n.id : void 0, u = { id: l, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...c ? { noteId: c } : {} }, w = r === void 0 ? -1 : e.cards.findIndex((m) => m.id === r && m.laneId === t);
  return { ...e, cards: w < 0 ? [...e.cards, u] : [...e.cards.slice(0, w), u, ...e.cards.slice(w)] };
}
function ps(e, t, n, r) {
  const o = hs(e, t, n, r), i = Qt(e, n.id), l = o.cards.find((u) => u.id === i);
  if (l.laneId === t) return re(o);
  const c = In(o, l, t);
  return c ? re(c) : null;
}
function ms(e, t, n) {
  const r = vr(n), o = Ne(ce(e)).fromNote(e, r, Mt(e, n.under), n);
  if (typeof o == "string") return o;
  const i = De(e, [{
    kind: "add_card",
    lane: { id: t },
    ...o,
    ...n.under && { under: { id: n.under } },
    ...n.cell && { row: n.cell.row, col: n.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const l = i.workshop.cards, c = Qt(e, n.id), u = c !== n.id && typeof n.id == "string" && io.test(n.id) ? n.id : void 0, w = cs(n.look), m = r ? ar(n.asNote) : { ...ar(n.asNote), text: "" };
  l[l.length - 1] = {
    ...l[l.length - 1],
    id: c,
    ...u ? { noteId: u } : {},
    ...w ? { look: w } : {},
    ...m ? { asNote: m } : {}
  };
  const b = Ne(ce(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && b.landNote ? b.landNote(i.workshop, c, n.day) : i.workshop;
}
function vr(e) {
  return typeof e?.label == "string" ? ro(e.label) : "";
}
function Ai(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === Mt(e, t.parentId) || t.label === Mt(e)) ? "" : n !== void 0 && n !== "" && so(n) === t.label ? n : lr(e, t);
}
function ws(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = sr(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = ce(e), r = sr(t), o = n ? Ne(n).cardText(e, t) : t.label;
  return r ? o + `
` + r : o;
}
function lr(e, t) {
  if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
  if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
  const n = ce(e);
  return n ? Ne(n).noteText(e, t) : t.label;
}
function Un(e, t) {
  const n = e.cards.find((r) => r.id === t);
  if (!n) return "That card is no longer on the board.";
  if (Et(e)) return "This card stays on the board.";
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
function Si(e, t, n = gs(e, t)) {
  if (Un(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const l = { ...i, dependsOn: i.dependsOn.filter((c) => c !== t) };
    return l.dependsOn.length || delete l.dependsOn, l;
  }), o = e.lines?.map((i) => lo(i, t, n));
  return re({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function zl(e, t, n = gs(e, t)) {
  const r = new Set(e.cards.filter((l) => l.id !== t).map((l) => l.id)), o = (e.lines ?? []).filter((l) => l.parentId === t || l.childId === t).map((l) => lo(l, t, n)), i = (l) => r.has(l.parentId) || r.has(l.childId);
  return { stay: o.filter(i), leave: o.filter((l) => !i(l)) };
}
function gs(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? ns(n) : t;
}
function zo(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function gn(e, t) {
  if (e.kind) return jl;
  let n;
  try {
    n = Yt(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = ss(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= Kt ? `A workshop holds up to ${Kt} lines.` : null;
}
const jl = "Lines join the cards of a lane workshop to notes and to each other.";
function Kn(e, t) {
  return gn(e, t) !== null ? null : re({ ...e, lines: fs(e, [Yt(t)]) });
}
function Ci(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? re({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function ys(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((l) => l.id));
  let i = `${t}->${n}`;
  for (let l = 2; o.has(i); l++) i = `${t}->${n}~${l}`;
  return Yt({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function Dl(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function ks(e, t) {
  return bs(e, t, !1);
}
function ut(e, t) {
  return bs(e, t, !0);
}
function bs(e, t, n) {
  const r = e.lanes.find((T) => T.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const T = Tt(e, t);
    return r.capacity ? T + (n ? " of " : " / ") + r.capacity + " points" : T + " points";
  }
  const o = ce(e);
  if (o) return Ne(o).caption(e, t);
  const i = Xl(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const l = Ta(e, t, n);
  if (l !== null) return l;
  const c = e.cards.filter((T) => T.laneId === t).length, u = e.behaviour ? $e().laneLimit(e, t) : r.capacity, w = gt(e, t), m = (T) => T + (T === 1 ? " card" : " cards");
  if (n) {
    const T = Oi(e, t) ? ", weighing " + Ko(e, t) : "";
    return u !== void 0 && w !== c ? w + " of " + u + " · " + m(c - w) + T : (u !== void 0 ? c + " of " + u : m(c)) + T;
  }
  const b = u !== void 0 && w !== c ? w + " / " + u + " · +" + (c - w) : u !== void 0 ? c + " / " + u : String(c);
  if (!Oi(e, t)) return b;
  const A = (e.weigh.for === t ? "+" : "−") + Ko(e, t);
  return u !== void 0 ? b + " · " + A : A;
}
const Oi = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function Bl(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || ce(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? $e().laneLimit(e, t) : n.capacity;
  return r !== void 0 && gt(e, t) >= r;
}
const Jt = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, Ke = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function vs(e, t = Jt, n = 28, r) {
  const { pitch: o, row: i, top: l } = t, c = !!e.lanes[0].station, u = e.lanes.map((b) => e.cards.filter((A) => A.laneId === b.id).length), w = l + Math.max(1, ...r ?? u) * i + 36, m = e.lanes.map((b, A) => ({
    x: c ? b.station.column * (o + n) : A * o,
    y: c ? b.station.row * w : 0
  }));
  return {
    points: m,
    width: Math.max(...m.map((b) => b.x)) + o,
    height: Math.max(...m.map((b, A) => b.y + l + (c ? Math.max(1, u[A]) : u[A] + 1) * i))
  };
}
function Qd() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function An(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; n.has(t + "-" + r); ) r++;
  return t + "-" + r;
}
function xs(e) {
  const t = re(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function Fl(e, t) {
  const n = xs(e), r = An(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), re(n);
}
function Hl(e, t, n) {
  const r = xs(e);
  return r.cards.push({
    id: An(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), re(r);
}
function Jd() {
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
function Li(e, t, n) {
  const r = re(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((m) => m.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= yr) throw new Error("A map can have up to five stations.");
  const i = Be(n?.label), l = Be(n?.outcome, 160), c = An(r, "station");
  let u, w = 1 / 0;
  for (let m = 0; m < rr; m++)
    for (let b = 0; b < rr; b++) {
      if (r.lanes.some((T) => T.station.column === b && T.station.row === m)) continue;
      const A = Math.abs(o.station.column - b) + Math.abs(o.station.row - m);
      A < w && (w = A, u = { column: b, row: m });
    }
  if (!u) throw new Error("There is no free station position.");
  return o.station.next.push(c), r.lanes.push({ id: c, label: i, station: { ...u, next: [], outcome: l, ...n.image === void 0 ? {} : { image: os(n.image) } } }), r.presentationOrder?.push(c), r;
}
const Zd = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, dr = (e) => "caption-" + e, Ht = (e) => "column-" + e, Ti = "rules-board";
function Sn(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function Xd(e, t) {
  const n = Sn(t);
  return n ? n + ":" + e : e;
}
const ie = {
  lane: Gt,
  card: rt,
  image: eo,
  caption: dr,
  column: Ht,
  rules: Ti,
  of(e) {
    const t = Sn(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(Gt(r)),
      card: (r) => n(rt(r)),
      image: (r) => n(eo(r)),
      caption: (r) => n(dr(r)),
      column: (r) => n(Ht(r)),
      rules: n(Ti)
    };
  }
};
function Is(e, t) {
  if (!t) return;
  const n = (r) => t + ":" + r;
  for (const r of e) {
    r.options.id = n(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
  }
}
function As(e, t) {
  let n = 2;
  for (; t(`${e}--${n}`); ) n++;
  return `${e}--${n}`;
}
function ot(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function Mi(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function Ei(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((c, u) => c + Math.max(1, Math.ceil(u.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const Ss = 152, cr = Ss + 12, Gl = 12;
function Ul(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function et(e, t = {}) {
  const n = re(e), { pitch: r, row: o, top: i } = Jt, l = n.lanes.map((A) => n.cards.filter((T) => T.laneId === A.id).length), c = (A) => Math.max(l[A], (Array.isArray(t.rows) ? t.rows[A] : t.rows) ?? 0), u = !!n.lanes[0].station, w = n.lanes.some((A) => A.station?.image), m = Ul(t.layout, n.lanes.length), b = [];
  if (u) {
    const { points: A } = vs(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach((T, x) => b.push({
      laneId: T.id,
      x: A[x].x,
      y: A[x].y + (w ? T.station.row * cr : 0),
      width: r,
      height: i + (T.station.image ? cr : 0) + Math.max(1, c(x)) * o,
      column: T.station.column,
      row: T.station.row
    }));
  } else {
    let A = 0;
    for (let T = 0; T < n.lanes.length; T += m) {
      const x = n.lanes.slice(T, T + m), L = i + (Math.max(...x.map((O, _) => c(T + _))) + 1) * o;
      x.forEach((O, _) => b.push({ laneId: O.id, x: _ * r, y: A, width: r, height: L, column: _, row: T / m })), A += L + Gl;
    }
  }
  return { places: b, width: Math.max(...b.map((A) => A.x + A.width)), height: Math.max(...b.map((A) => A.y + A.height)) };
}
function Cs(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? zt.fontSize) - 1), o = ks(e, t.laneId), { label: i, counter: l } = Fi(t.x, t.y, Math.max(40, Math.ceil(o.length * r * 0.6) + 24), Jt.width, Pa(r), Ra(e));
  return { label: i, value: l };
}
function Kl(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: l } = Jt, c = t.origin ?? { x: 0, y: 0 }, u = !!e.lanes[0].station, { places: w } = et(e, t), m = t.style ?? {}, b = m.textColor ?? zt.fontColor, A = m.borderColor ?? zt.borderColor, T = m.borderWidth ?? zt.borderWidth, x = m.cornerRadius ?? 0, L = m.fontSize ?? zt.fontSize, O = m.laneFontSize ?? L + 2, _ = m.captionFontSize ?? Math.max(11, L - 1), d = [], I = /* @__PURE__ */ new Map(), S = Object.fromEntries(Object.entries({
    backgroundColor: m.backgroundColor,
    textColor: m.textColor,
    fontFamily: m.fontFamily,
    borderColor: m.borderColor,
    borderWidth: m.borderWidth,
    cornerRadius: m.cornerRadius
  }).filter(([, M]) => M !== void 0));
  S.backgroundColor && !S.borderColor && (S.borderColor = ji(S.backgroundColor) ?? ii.borderColor);
  const C = (M) => {
    const P = { options: {
      shapeHint: "rectangle",
      vectorPath: ot(M.width, M.height, x),
      foregroundColor: b,
      borderColor: A,
      borderWidth: T,
      ...m.fontFamily ? { fontFamily: m.fontFamily } : {},
      ...M
    }, relationships: { associations: [] } };
    return d.push(P), P;
  };
  if (e.lanes.forEach((M, P) => {
    const B = w[P], R = c.x + B.x, D = c.y + B.y, ae = M.station?.image;
    C({
      id: Ht(M.id),
      text: "",
      name: M.label,
      xPos: R + 2,
      yPos: D,
      width: n - 4,
      height: B.height,
      vectorPath: ot(n - 4, B.height, x ? x + 2 : 0),
      backgroundColor: u ? "#fcf9ed" : Mi(Ke[P % Ke.length], 0.6),
      borderColor: u ? "#a8b5aa" : Mi(Ke[P % Ke.length], 0.1),
      borderWidth: 1,
      ...u ? { borderStyle: "dashed" } : {}
    });
    const xe = u ? null : Cs(e, B, m), Ae = xe?.label ?? { x: R + 8 - c.x, y: D + 6 - c.y, width: r, height: 58 }, Oe = si(M.label, O, Ae.width - 16, Ae.height - 8);
    C({
      id: Gt(M.id),
      text: Oe.text,
      name: M.label,
      xPos: c.x + Ae.x,
      yPos: c.y + Ae.y,
      width: Ae.width,
      height: Ae.height,
      backgroundColor: Ke[P % Ke.length],
      fontSize: Oe.fontSize
    });
    const J = u ? "" : ks(e, M.id), ee = _, Me = xe?.value ?? { x: R + 8 - c.x, y: D + 68 - c.y, width: r, height: 22 };
    C({
      id: dr(M.id),
      text: J,
      name: M.label,
      xPos: c.x + Me.x,
      yPos: c.y + Me.y,
      width: Me.width,
      height: Me.height,
      vectorPath: ot(Me.width, Me.height, u ? 0 : Math.round(Me.height / 2)),
      backgroundColor: u ? "transparent" : Bl(e, M.id) ? Ke[P % Ke.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: ee
    }), ae && d.push({ options: {
      id: eo(M.id),
      name: ae.alt,
      text: "",
      xPos: R + 8,
      yPos: D + l,
      width: r,
      height: Ss,
      shapeHint: "rectangle",
      image: ae.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), e.cards.filter((Z) => Z.laneId === M.id).forEach((Z, ne) => {
      const ve = ws(e, Z), We = u ? r - 20 : r, yt = u ? i - 6 : i, le = u && !Z.free, kt = !le && !Z.look && !m.card && !m.plainCards ? { ...ii, ...S } : m.card, we = le ? {} : { ...kt, ...Z.look }, it = le ? x : kt?.cornerRadius ?? x, ue = le || Z.look ? void 0 : kt?.effect;
      I.set(rt(Z.id), it), C({
        id: rt(Z.id),
        text: ve,
        name: Z.label,
        xPos: R + (u ? 18 : 8),
        yPos: D + l + (ae ? cr : 0) + ne * o,
        width: We,
        height: yt,
        ...it !== x ? { vectorPath: ot(We, yt, it) } : {},
        backgroundColor: le ? "#ffda75" : we.backgroundColor ?? m.backgroundColor ?? zt.backgroundColor,
        ...we.textColor ? { foregroundColor: we.textColor } : {},
        ...we.fontFamily ? { fontFamily: we.fontFamily } : {},
        ...we.borderColor ? { borderColor: we.borderColor } : {},
        ...we.borderWidth !== void 0 ? { borderWidth: we.borderWidth } : {},
        ...ue ? { filters: { vect: ue } } : {},
        fontSize: Ei(ve, we.fontSize ?? L, We - 16, yt - 8)
      });
    });
  }), e.appearance) for (const { options: M } of d) {
    const P = oa(e.appearance, M.id, {
      fill: M.backgroundColor,
      line: M.borderColor,
      lineWidth: M.borderWidth,
      fontSize: M.fontSize,
      height: M.height
    });
    if (P.height !== M.height && (M.vectorPath = ot(M.width, P.height, I.get(M.id) ?? m.card?.cornerRadius ?? x), P.fontSize = Ei(String(M.text ?? ""), P.fontSize ?? L, M.width - 16, P.height - 8)), /^lane-/.test(M.id) && P.fontSize !== M.fontSize && P.fontSize) {
      const B = si(String(M.name ?? M.text ?? ""), P.fontSize, M.width - 16, M.height - 8);
      P.fontSize = B.fontSize, M.text = B.text;
    }
    Object.assign(
      M,
      { backgroundColor: P.fill, borderColor: P.line, borderWidth: P.lineWidth, fontSize: P.fontSize, height: P.height },
      P.weight && { fontWeight: P.weight },
      P.ink && { foregroundColor: P.ink }
    );
  }
  for (const { options: M } of d) /^caption-/.test(M.id) && !String(M.text ?? "").trim() && (M.backgroundColor = "transparent");
  const N = new Map(d.map((M) => [M.options.id, M]));
  for (const M of e.lanes)
    M.station && (N.get(Ht(M.id)).relationships.associations = M.station.next.map((P) => ({
      id: M.id + "-to-" + P,
      parentId: Ht(M.id),
      childId: Ht(P),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const M of e.cards)
      for (const P of M.dependsOn ?? []) {
        const B = rt(P), R = rt(M.id);
        N.get(B).relationships.associations.push({
          id: `dependency-${P.length}-${P}-${M.id}`,
          parentId: B,
          childId: R,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (Is(d, Sn(t.scope)), t.beside) {
    const M = new Set(t.beside), P = new Set(d.map((D) => D.options.id)), B = /* @__PURE__ */ new Map();
    for (const D of [...P]) {
      if (!M.has(D)) continue;
      const ae = As(D, (xe) => M.has(xe) || P.has(xe));
      P.add(ae), B.set(D, ae);
    }
    const R = (D) => B.get(D) ?? D;
    for (const D of d) {
      D.options.id = R(D.options.id);
      for (const ae of D.relationships.associations)
        ae.parentId = R(ae.parentId), ae.childId = R(ae.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: d };
}
function Vd(e, t, n = {}) {
  return e.behaviour ? $e().note(e, t, n) : null;
}
function Yl(e, t) {
  const n = re(e), r = Sn(t?.scope);
  if (t?.native) return Kl(n, t);
  const { width: o, row: i, height: l, top: c } = Jt, u = [];
  function w(x, L, O, _, d, I) {
    u.push({ options: {
      id: x,
      text: L,
      name: L,
      xPos: O,
      yPos: _,
      width: o,
      height: d,
      shapeHint: "rectangle",
      backgroundColor: I,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: m } = vs(n), b = 152, A = b + 12, T = n.lanes.some((x) => x.station?.image);
  n.lanes.forEach((x, L) => {
    const O = m[L].x, _ = m[L].y + (T ? (x.station?.row ?? 0) * A : 0), d = x.station?.image, I = n.kind === "release-plan" ? x.label + `
` + (x.capacity ? Tt(n, x.id) + " / " + x.capacity + " points" : Tt(n, x.id) + " points") : x.label;
    w(Gt(x.id), I, O, _, c - 12, Ke[L % Ke.length]), d && u.push({ options: {
      id: eo(x.id),
      name: d.alt,
      text: "",
      xPos: O,
      yPos: _ + c,
      width: o,
      height: b,
      shapeHint: "rectangle",
      image: d.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((S) => S.laneId === x.id).forEach((S, C) => w(rt(S.id), ws(n, S), O, _ + c + (d ? A : 0) + C * i, l, "#fffdf6"));
  });
  for (const x of n.lanes) {
    if (!x.station) continue;
    const L = u.find((O) => O.options.id === Gt(x.id));
    L.relationships.associations = x.station.next.map((O) => ({ id: x.id + "-to-" + O, parentId: L.options.id, childId: Gt(O), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), L.options.text = x.label + `
` + x.station.outcome, L.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const x = new Map(u.map((L) => [L.options.id, L]));
    for (const L of n.cards)
      for (const O of L.dependsOn ?? []) {
        const _ = rt(O), d = rt(L.id);
        x.get(_).relationships.associations.push({
          id: `dependency-${O.length}-${O}-${L.id}`,
          parentId: _,
          childId: d,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return Is(u, r), { options: { name: n.title }, shareId: "", nodes: u };
}
function Ql(e, t = {}, n) {
  const r = re(e), o = t.narrow ? void 0 : t.width;
  if (ce(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: c, height: u } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(c, o ?? 0), height: u };
  }
  const { width: i, height: l } = et(r, {});
  return { width: Math.max(yr * Jt.pitch, i), height: l };
}
function Jl(e, t, n = 1, r = 32) {
  let o = e.x;
  const i = t.filter((l) => [l.x, l.y, l.width, l.height].every(Number.isFinite));
  for (let l = 0; l <= i.length; l++) {
    const c = i.find((u) => o < u.x + u.width + r && o + e.width > u.x - r && e.y < u.y + u.height + r && e.y + e.height > u.y - r);
    if (!c) break;
    o = n > 0 ? c.x + c.width + r : c.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const ec = {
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
}, ur = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], xr = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function tc() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: ur.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: ur.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
  };
}
function nc() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...xr.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
    cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function Et(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...xr.map((r) => r.id)];
  if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => ur.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return t;
}
function Zl(e, t, n) {
  const r = Et(e), o = e.cards.find((l) => l.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const l = e.cards.find((c) => c.laneId === n);
    if (l) {
      if (!to(e, l).some((c) => c.id === "interviews")) return null;
      i = ir(e, l.id, "interviews");
    }
  }
  return to(i, o).some((l) => l.id === n) ? ir(i, t, n) : null;
}
function Xl(e, t) {
  if (Et(e) !== "experiment-budget") return null;
  const n = xr.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  ol as CHROME_CHIPS_MAX_SCALE,
  bn as CHROME_MAX_SCALE,
  ii as DEFAULT_CARD_LOOK,
  zt as DEFAULT_NOTE_STYLE,
  nl as DRAFT_TAG,
  $a as H,
  $o as L,
  Cd as PLAIN_CARD_FILL,
  Pi as WORKSHOP_BOARD_KINDS,
  Hn as WorkshopReferenceError,
  Id as a,
  Li as addWorkshopBranch,
  Hl as addWorkshopCard,
  Fl as addWorkshopLane,
  ld as appearanceChips,
  ad as appearanceEditsBetween,
  na as appearanceKeys,
  oa as appearanceLook,
  Ut as appearancePalette,
  Yn as appearanceQuadrants,
  gd as applyPlacements,
  De as applyWorkshopEdits,
  jd as attachWorkshop,
  to as availableLanes,
  xd as b,
  Vd as behaviourNote,
  ct as blend,
  hi as boardBadgeShapes,
  Zo as boardChromeBox,
  rl as boardChromeLabel,
  Qi as boardChromeLayout,
  fi as boardChromeShapes,
  qd as boardChromeStyles,
  pr as boardLegend,
  $i as boardPalette,
  yl as businessBoardKinds,
  ce as businessKind,
  Dt as c,
  ja as canHangPanel,
  ji as cardEdge,
  xr as channels,
  ba as checkWorkshopReplacement,
  he as chromeInk,
  Jo as chromeScaleAt,
  Gn as chromeTagScaleAt,
  Do as contrast,
  da as countWord,
  Ya as createBoardLayer,
  nc as createBudgetWorkshop,
  tc as createInterviewWorkshop,
  Qd as createLaneWorkshop,
  Jd as createWorkshopMap,
  un as d,
  Fd as decodeWorkshopFragment,
  Nd as describeFocusDarkroom,
  pd as describeWorkshopEdits,
  Od as e,
  Bd as encodeWorkshopFragment,
  si as f,
  kd as gradeQuiz,
  rd as handoffSummary,
  Md as hangGalleryPanel,
  ec as industrialWorkshop,
  $d as initialFocusDarkroom,
  ur as interviews,
  fa as isRuleEdit,
  Ra as l,
  Ke as laneColors,
  Bt as layerInk,
  Ot as learnRuleLimits,
  Ct as listed,
  Wn as listeningRoom,
  sd as listeningRoomCaption,
  jo as luminance,
  vd as markQuizResults,
  kn as maxCardWeight,
  as as maxWorkshopCards,
  Kt as maxWorkshopLines,
  Se as mix,
  Ld as moonGallery,
  ir as moveWorkshopCard,
  hd as named,
  An as nextWorkshopId,
  Zd as nightTransfer,
  Ed as normalizeFocusDarkroom,
  id as normalizeListeningRoom,
  Td as normalizeMoonGallery,
  td as normalizeOfflineHandoff,
  ed as offlineHandoff,
  Zl as planStartupMove,
  ca as pointing,
  Gi as printFields,
  oo as quizAnswerRule,
  Te as quizLimits,
  ri as quizMarkLook,
  va as quizQuestionTypes,
  bd as quizScoreText,
  yd as quizStageBoard,
  Wa as r,
  md as readAnswerQuestions,
  ta as readAppearance,
  gl as readCallout,
  qi as readPlacements,
  Aa as readQuiz,
  wd as readQuizKey,
  Wi as readQuizKeyEntry,
  Pd as readRevealBody,
  Ca as readTally,
  Ad as readTallyShow,
  _d as readWriteBody,
  Jr as readableOn,
  zd as registerRuleControls,
  fd as registerRulebook,
  cd as registerWorkshopRules,
  Tt as releaseLoad,
  dd as releasePlan,
  Ft as renderLayerShapes,
  od as resolveHandoff,
  Sl as resolveWorkshopSignals,
  ai as revealRule,
  Rd as revealRuleSentence,
  nd as reviewHandoff,
  ot as roundedBox,
  $e as rulebook,
  aa as rulebookLoaded,
  W as said,
  Et as startupExperienceKind,
  zi as tallyAnswered,
  Ta as tallyCaption,
  La as tallyCounts,
  Oa as tallyRule,
  Sd as tallyRuleSentence,
  Sa as tallyShows,
  fr as unquoted,
  re as validateWorkshop,
  ra as withAppearance,
  Jn as workshopBoardKind,
  Sn as workshopBoardScope,
  Xl as workshopBudgetResult,
  Lt as workshopCandidate,
  Si as workshopCardAsNote,
  Un as workshopCardAsNoteRefusal,
  so as workshopCardLabelOf,
  zl as workshopCardLines,
  is as workshopCardLookOf,
  lr as workshopCardNoteText,
  Ai as workshopCardNoteWords,
  ws as workshopCardText,
  Hi as workshopCardWeight,
  xi as workshopDestinations,
  Ho as workshopEditKinds,
  Bo as workshopFinder,
  Jl as workshopFreeSpot,
  $l as workshopFreshOverride,
  Kd as workshopHardLimit,
  Hd as workshopHasMarks,
  vi as workshopKeepsLink,
  or as workshopKeepsPicture,
  ks as workshopLaneCaption,
  Bl as workshopLaneFull,
  Cs as workshopLaneHeader,
  gt as workshopLaneHeld,
  Ud as workshopLaneOverridden,
  et as workshopLanePlaces,
  ut as workshopLaneSpoken,
  Ko as workshopLaneWeight,
  Jt as workshopLayout,
  qa as workshopLean,
  gn as workshopLineRefusal,
  zo as workshopLinesOf,
  jl as workshopLinesSentence,
  Mt as workshopNewCardName,
  ys as workshopNewLine,
  ie as workshopNodeIds,
  wn as workshopNoteCandidate,
  ns as workshopNoteIdOf,
  St as workshopNoteRefusal,
  xn as workshopOverrideCandidate,
  sr as workshopOverrideLine,
  Nl as workshopOverrideMark,
  Gd as workshopOverrideUndone,
  vs as workshopPositions,
  gr as workshopPresentationLanes,
  Dd as workshopPresentationScenes,
  ma as workshopReferences,
  nt as workshopRefusal,
  qt as workshopRenamedLines,
  Ql as workshopReserve,
  ti as workshopRuleSchema,
  Ne as workshopRules,
  ud as workshopRulesLoaded,
  Xd as workshopScopedId,
  Ml as workshopShedMark,
  Yd as workshopStampOverrides,
  As as workshopStandInId,
  _l as workshopTakesLines,
  qo as workshopTakesNotes,
  Yl as workshopToSlate,
  za as workshopWeightOf,
  Kn as workshopWithLine,
  Dl as workshopWithoutCardLines,
  Ci as workshopWithoutLine,
  Wd as writeRuleSentence,
  Dn as writeRules,
  li as writtenText
};
