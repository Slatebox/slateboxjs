import { N as Go, D as qt } from "./NoteDefaults-BjVBa8YH.mjs";
const Id = {
  kind: "offline-handoff",
  version: 1,
  stage: "queued",
  choice: null,
  fieldNote: "Visitor badge rejected at Gate B.",
  deskNote: "Visitor access ready at Gate B.",
  fallback: "Use the staffed lane after 17:00."
};
function Sd(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, stage: r, choice: o, fieldNote: i, deskNote: s, fallback: c } = e, l = (h) => typeof h == "string" && h.trim().length > 0 && h.trim().length <= 240 && !/[<>\u0000-\u001f]/u.test(h);
  return t !== "offline-handoff" || n !== 1 || r !== "queued" && r !== "review" && r !== "resolved" || (r === "resolved" ? o !== "field" && o !== "desk" : o !== null) || o === void 0 || !l(i) || !l(s) || !l(c) ? null : { kind: t, version: n, stage: r, choice: o, fieldNote: i.trim(), deskNote: s.trim(), fallback: c.trim() };
}
function Od(e) {
  return { ...e, stage: "review", choice: null };
}
function Cd(e, t) {
  return e.stage === "review" ? { ...e, stage: "resolved", choice: t } : e;
}
function Md(e) {
  return e.stage === "resolved" ? (e.choice === "field" ? e.fieldNote : e.deskNote) + " " + e.fallback : e.stage === "queued" ? "One edit waiting to sync." : "Which result should the crew use?";
}
const Zn = {
  kind: "listening-room",
  version: 1,
  mix: 0.15,
  leftLabel: "Copper rain",
  rightLabel: "Glass chimes"
};
function Td(e) {
  if (!e || typeof e != "object") return null;
  const { kind: t, version: n, mix: r, leftLabel: o, rightLabel: i } = e, s = (c) => typeof c == "string" && c.trim().length > 0 && c.trim().length <= 80 && !/[<>\u0000-\u001f]/u.test(c);
  return t !== "listening-room" || n !== 1 || typeof r != "number" || !Number.isFinite(r) || r < 0 || r > 1 || !s(o) || !s(i) ? null : { kind: t, version: n, mix: r, leftLabel: o.trim(), rightLabel: i.trim() };
}
function Ld({ mix: e, leftLabel: t, rightLabel: n }) {
  return e < 0.32 ? t === Zn.leftLabel ? "Rain ticks on the copper roof." : "You hear " + t + "." : e > 0.68 ? n === Zn.rightLabel ? "Glass chimes ring, then fade." : "You hear " + n + "." : t === Zn.leftLabel && n === Zn.rightLabel ? "Rain and glass chimes overlap." : t + " and " + n + " overlap.";
}
const tn = {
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
}, lo = { "q-do-now": "Do now", "q-plan": "Plan it", "q-later": "Later", "q-skip": "Skip" }, ja = { borders: ["subtle", "strong"], headers: ["subtle", "strong"], headerSize: ["large"], fill: ["soft", "strong"], density: ["compact"] };
function za(e, t) {
  if (e == null) return;
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A board’s appearance is an object.");
  const n = e, r = {};
  for (const [o, i] of Object.entries(ja))
    if (n[o] !== void 0) {
      if (!i.includes(n[o])) throw new Error(`A board’s ${o} is ${i.join(" or ")}.`);
      r[o] = n[o];
    }
  if (n.palette !== void 0 && n.palette !== null) {
    const o = n.palette;
    if (!o || typeof o != "object" || Array.isArray(o)) throw new Error("A board’s palette is its ink, paper and accent.");
    const i = Object.keys(o).find((s) => !["ink", "paper", "accent"].includes(s));
    if (i) throw new Error("A board’s palette does not take " + i + ".");
    for (const s of ["ink", "paper", "accent"]) if (!En(o[s])) throw new Error("A board’s palette gives its ink, paper and accent as #rrggbb.");
    r.palette = { ink: o.ink.toLowerCase(), paper: o.paper.toLowerCase(), accent: o.accent.toLowerCase() };
  }
  if (n.lines !== void 0 && typeof n.lines != "boolean") throw new Error("A board’s lines are on or off.");
  if (n.lines && (r.lines = !0), n.colors !== void 0) {
    if (!n.colors || typeof n.colors != "object" || Array.isArray(n.colors)) throw new Error("A board’s colors are by column.");
    const o = {};
    for (const [i, s] of Object.entries(n.colors))
      if (t.includes(i)) {
        if (typeof s != "string" || !tn[s]) throw new Error("Use a color such as " + Object.keys(tn).slice(0, 4).join(", ") + ".");
        o[i] = s;
      }
    Object.keys(o).length && (r.colors = o);
  }
  return Object.keys(r).length ? r : void 0;
}
function Wa(e) {
  return [...e.lanes.map((t) => t.id), ...e.kind === "nest" && e.nest?.layout === "matrix" ? Object.keys(lo) : []];
}
const En = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e);
function bt(e, t) {
  if (!En(e)) return e;
  const n = t > 0 ? 255 : 0, r = Math.abs(t), o = (i) => Math.round(parseInt(e.slice(i, i + 2), 16) * (1 - r) + n * r).toString(16).padStart(2, "0");
  return "#" + o(1) + o(3) + o(5);
}
function Ne(e, t, n) {
  if (!En(e) || !En(t)) return e;
  const r = (o) => Math.round(parseInt(e.slice(o, o + 2), 16) * (1 - n) + parseInt(t.slice(o, o + 2), 16) * n).toString(16).padStart(2, "0");
  return "#" + r(1) + r(3) + r(5);
}
function rr(e) {
  if (!En(e)) return 1;
  const t = (n) => {
    const r = parseInt(e.slice(n, n + 2), 16) / 255;
    return r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * t(1) + 0.7152 * t(3) + 0.0722 * t(5);
}
function ir(e, t) {
  const [n, r] = [rr(e), rr(t)].sort((o, i) => i - o);
  return (n + 0.05) / (r + 0.05);
}
function gi(e, ...t) {
  return t.reduce((n, r) => ir(r, e) > ir(n, e) ? r : n, t[0]);
}
function is(e) {
  const t = rr(e.paper) < 0.18, n = t ? Ne(e.paper, e.ink, 0.06) : Ne(e.paper, e.accent, 0.05), r = t ? Ne(e.paper, e.ink, 0.15) : Ne(e.paper, e.accent, 0.15), o = t ? Ne(e.ink, "#ffffff", 0.35) : Ne(e.paper, "#ffffff", 0.75), i = (s) => {
    const c = gi(s, e.ink, e.paper);
    return ir(c, s) >= 4.5 ? c : gi(s, "#111111", "#ffffff");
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
function Da(e, t, n) {
  const r = e && /^(column|lane|caption|card)-(.+)$/.exec(t);
  if (!r) return n;
  const o = e, [, i, s] = r, c = { ...n };
  if (o.palette) {
    const h = is(o.palette);
    return i === "column" ? Object.assign(c, { fill: h.column, line: h.columnLine, lineWidth: o.borders === "strong" ? 2.5 : 1.5 }) : i === "lane" ? Object.assign(c, { fill: h.header, ink: h.headerInk, line: h.headerLine, lineWidth: o.headers === "subtle" ? 0 : 1 }, o.headers === "strong" && { weight: "bold" }) : i === "caption" && !/^q-|^axis-/.test(s) ? Object.assign(c, { fill: h.counter, ink: h.counterInk, lineWidth: 0 }) : i === "caption" ? Object.assign(c, { ink: h.title }) : i === "card" && Object.assign(c, { fill: h.card, ink: h.cardInk, line: h.cardLine }), i === "lane" && o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3))), i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
  }
  const l = o.colors?.[s] && tn[o.colors[s]];
  return i === "column" ? (l ? (c.fill = bt(l, o.fill === "soft" ? 0.75 : o.fill === "strong" ? 0.3 : 0.55), c.line = bt(l, -0.25)) : o.fill && (c.fill = bt(c.fill, o.fill === "soft" ? 0.5 : -0.1)), o.borders === "strong" && (c.lineWidth = 3, c.line = bt(c.line ?? c.fill, -0.45)), o.borders === "subtle" && (c.lineWidth = 1, c.line = bt(c.line, 0.6)), o.lines && (c.lineWidth = Math.max(2, c.lineWidth ?? 1), c.line = "#4b5a55")) : i === "lane" || i === "caption" && /^q-|^axis-/.test(s) ? (l && i === "lane" && (c.fill = l), o.headers === "strong" && (c.weight = "bold", i === "lane" && (c.fill = bt(c.fill, -0.12), c.lineWidth = 2, c.line = bt(c.fill, -0.4))), o.headers === "subtle" && i === "lane" && (c.fill = bt(c.fill, 0.5), c.lineWidth = 0), o.headerSize && c.fontSize && (c.fontSize = Math.min(36, Math.round(c.fontSize * 1.3)))) : i === "card" && o.density && c.height && (c.height = Math.max(28, Math.round(c.height * 0.72)), c.fontSize && (c.fontSize = Math.max(11, c.fontSize - 2))), c;
}
const yi = {
  borders: { strong: "stronger column borders", subtle: "lighter column borders", normal: "standard column borders" },
  headers: { strong: "bolder headers", subtle: "quieter headers", normal: "standard headers" },
  headerSize: { large: "bigger headers", normal: "standard-size headers" },
  fill: { strong: "deeper column colors", soft: "a softer background", normal: "standard column colors" },
  lines: { true: "grid lines", false: "no grid lines" },
  density: { compact: "compact cards", normal: "roomy cards" }
};
function Ba(e, t, n) {
  const r = { ...e.appearance, colors: { ...e.appearance?.colors } }, o = { ...t };
  t.emphasis && (o.borders ?? (o.borders = t.emphasis), o.headers ?? (o.headers = t.emphasis), o.fill ?? (o.fill = t.emphasis === "subtle" ? "soft" : t.emphasis));
  const i = [];
  for (const y of Object.keys(yi)) {
    const C = o[y];
    C !== void 0 && (i.push(yi[y][String(C)]), C === "normal" || C === !1 ? delete r[y] : r[y] = C);
  }
  const s = r.colors;
  t.color !== void 0 && n && (t.color === "none" ? (delete s[n.key], i.push(n.label + " in its own color")) : (s[n.key] = t.color, i.push(n.label + " in " + t.color))), Object.keys(s).length || delete r.colors;
  const c = JSON.stringify(e.appearance ?? {}), l = Object.keys(r).length ? r : void 0, h = JSON.stringify(l ?? {}) !== c, w = { ...e, appearance: l };
  l || delete w.appearance;
  const g = i.length < 2 ? i.join("") : i.slice(0, -1).join(", ") + " and " + i.at(-1);
  return { board: w, changed: h, said: h ? "The board now has " + g + "." : "The board already has " + g + "." };
}
function Ed(e, t) {
  const n = e.appearance ?? {}, r = t.appearance ?? {}, o = {};
  for (const s of ["borders", "headers", "headerSize", "fill", "density"]) n[s] !== r[s] && (o[s] = r[s] ?? "normal");
  !!n.lines != !!r.lines && (o.lines = !!r.lines);
  const i = Object.keys(o).length ? [{ kind: "set_appearance", ...o }] : [];
  for (const s of /* @__PURE__ */ new Set([...Object.keys(n.colors ?? {}), ...Object.keys(r.colors ?? {})]))
    n.colors?.[s] !== r.colors?.[s] && i.push({ kind: "set_appearance", lane: { id: s }, color: r.colors?.[s] ?? "none" });
  return i;
}
function Nd(e, t) {
  const n = e.appearance ?? {}, r = n.borders === "strong" && n.headers === "strong", o = (s, c, l, h, w) => ({ id: "look:" + s, label: c, on: l, said: h + ". " + c + " now.", edit: { kind: "set_appearance", ...w } }), i = Object.keys(tn);
  return {
    rail: [
      o("emphasis", r ? "Look: strong" : "Look: standard", r, r ? "Standard columns" : "Stronger columns", { emphasis: r ? "normal" : "strong" }),
      o("density", n.density ? "Cards: compact" : "Cards: roomy", !!n.density, n.density ? "Roomy cards" : "Compact cards", { density: n.density ? "normal" : "compact" }),
      o("lines", n.lines ? "Lines: on" : "Lines: off", !!n.lines, n.lines ? "No grid lines" : "Grid lines", { lines: !n.lines })
    ],
    swatches: t.flatMap((s) => {
      const c = e.lanes.find((w) => w.id === s)?.label ?? lo[s], l = n.colors?.[s], h = i[i.indexOf(l) + 1];
      return c && (e.nest?.layout !== "matrix" || lo[s]) ? [{
        key: s,
        now: l ?? null,
        swatch: l ? tn[l] : "#ffffff",
        sentence: c + ": " + (l ?? "own color"),
        said: c + " in " + (h ?? "its own color") + ". Now " + (l ?? "its own color") + ".",
        edit: { kind: "set_appearance", lane: { id: s }, color: h ?? "none" }
      }] : [];
    })
  };
}
function Dt(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? r.points ?? 1 : 0), 0);
}
function Fa(e) {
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
    if (Dt(e, s.id) > (s.capacity ?? 1 / 0)) throw new Error(`Release "${s.label}" exceeds its point budget.`);
  }
}
function jn(e, t, n) {
  if (n === t.laneId) return e;
  const r = new Map(e.lanes.map((g, y) => [g.id, y])), o = r.get(n);
  if (o === void 0) return null;
  const i = o < r.get(t.laneId), s = /* @__PURE__ */ new Set([t.id]), c = [t];
  for (; c.length; ) {
    const g = c.pop();
    for (const y of e.cards) {
      if (s.has(y.id)) continue;
      const C = r.get(y.laneId);
      (i ? C > o && g.dependsOn?.includes(y.id) : C < o && y.dependsOn?.includes(g.id)) && (s.add(y.id), c.push(y));
    }
  }
  if (e.cards.filter((g) => s.has(g.id)).some((g) => g.allowedLaneIds && !g.allowedLaneIds.includes(n))) return null;
  const h = { ...e, cards: e.cards.map((g) => s.has(g.id) ? { ...g, laneId: n } : g) }, w = e.lanes[o].capacity;
  return w !== void 0 && Dt(h, n) > w ? null : h;
}
const $d = {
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
}, bo = /* @__PURE__ */ new Map(), Ha = { "launch-plan": "launch plan", pipeline: "sales pipeline", budget: "budget", "hiring-plan": "hiring plan", nest: "nested board", grid: "grid sheet", axis: "axis board" };
function Pd(e) {
  bo.set(e.kind, e);
}
function Rd(e) {
  return typeof e == "string" && bo.has(e);
}
function Bt(e, t) {
  const n = e.kind && e.kind !== "release-plan" ? bo.get(e.kind) : void 0;
  return n ? "New " + n.newCard(e, t) : e.kind === "release-plan" ? "New feature" : e.lanes.some((r) => r.station) ? "New stop" : "New card";
}
function Fe(e) {
  const t = bo.get(e);
  if (!t) throw new Error(`The ${Ha[e] ?? e} rules have not loaded. Load slateboxjs/boards (in a browser) or slateboxjs/workshops/rules (on a server) first.`);
  return t;
}
let co = null;
function _d(e) {
  co = e;
}
function Ga() {
  return co !== null;
}
function je() {
  if (!co) throw new Error("This board has rules, and they have not loaded. Load slateboxjs/workshops/behaviour first.");
  return co;
}
const R = (e) => "“" + e.replace(/[“”]/g, '"') + "”", jt = (e) => e.length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], ki = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Er = (e) => e.trim().replace(/^["'“‘](.+)["'”’]$/, "$1").trim(), Nr = (e) => e.trim().replace(/([^.…])[.!]$/, "$1"), qd = (e) => Er(Nr(e)), Ua = [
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
], Qa = (e) => /^\d+$/.test(e) ? Number(e) : /^an?$|^a single$/i.test(e) ? 1 : Ua.indexOf(e.toLowerCase()), Ka = /^(?:this|it|that|here|there|this one|that one|(?:this|that|the selected|the current) (?:lane|column|card|feature|step|station|stop|token|one))$/i;
function ss(e, t) {
  const n = /* @__PURE__ */ new Set(), r = (o) => {
    const i = Er(o);
    i && n.add(i);
  };
  r(e), r(Nr(e));
  for (const o of [...n]) r(o.replace(/^(?:the|my|our)\s+/i, ""));
  for (const o of [...n]) r(o.replace(new RegExp("^(?:" + t + ")\\s+(?:(?:called|named)\\s+)?", "i"), ""));
  for (const o of [...n]) r(o.replace(new RegExp("\\s+(?:" + t + ")$", "i"), ""));
  return [...n];
}
const Uo = "[^\\p{L}\\p{N}]", bi = [
  (e, t) => e === t,
  // “Customer calls” for “Customer calls · $50 per call”.
  (e, t) => e.startsWith(t + " · "),
  (e, t) => t.length > 1 && new RegExp("^" + ki(t) + "(?:$|" + Uo + ")", "u").test(e),
  (e, t) => t.length > 2 && new RegExp("(?:^|" + Uo + ")" + ki(t) + "(?:$|" + Uo + ")", "u").test(e)
], vi = ["first", "second", "third", "fourth", "fifth"];
function Ya(e, t, n) {
  const r = new RegExp("^(?:the\\s+)?(?:(" + vi.join("|") + "|last)\\s+(?:" + n + ")|(?:" + n + ")\\s+(\\d|one|two|three|four|five))$", "i").exec(Er(Nr(t)));
  if (!r) return null;
  const o = (r[1] ?? r[2]).toLowerCase(), i = o === "last" ? e.length - 1 : r[1] ? vi.indexOf(o) : Qa(o) - 1;
  return e[i] ?? null;
}
function Qo(e, t, n, r, o) {
  const i = ss(t, n);
  if (i.some((c) => Ka.test(c))) {
    const c = r && e.find((l) => l.id === r);
    return c ? { item: c, rank: 0 } : { pointing: !0 };
  }
  for (const c of i) {
    if (!c.startsWith("@")) continue;
    const l = e.find((h) => h.id === c.slice(1));
    if (l) return { item: l, rank: 0 };
  }
  for (const [c, l] of bi.entries())
    for (const h of i) {
      const w = e.filter((g) => l(g.label.toLowerCase(), h.toLowerCase()));
      if (w.length === 1) return { item: w[0], rank: c };
      if (w.length > 1) return { several: w };
    }
  const s = o ? Ya(e, t, n) : null;
  return s ? { item: s, rank: bi.length } : {};
}
class ro extends Error {
  /** `unknown`: nothing has that name; `ambiguous`: several things do; `no-selection`: “this” with nothing selected. */
  constructor(t, n, r = []) {
    super(t), this.reason = n, this.candidates = r;
  }
}
function sr(e, t, n, r, o = !1) {
  return { find: (l) => {
    const h = Qo(e, l, t, r, o);
    if (h.item) return h.item;
    const w = ss(l, t), g = w[w.length - 1];
    if (h.pointing) throw new ro("Select a " + n + " on the canvas first, or use its name.", "no-selection");
    if (h.several) {
      const C = [...new Set(h.several.map((A) => A.label))];
      throw new ro(C.length === 1 ? h.several.length + " " + n + "s are called " + R(C[0]) + ". Select the one you mean on the canvas and say “this " + n + "”." : "More than one " + n + " matches " + R(g) + ": " + jt(C.slice(0, 6).map(R)) + ". Use the whole name.", "ambiguous", h.several.map((A) => A.id));
    }
    const y = e.map((C) => C.label);
    throw new ro("There is no " + n + " called " + R(g) + " here." + (y.length && y.length <= 6 ? " The " + n + "s are " + jt(y.map(R)) + "." : y.length ? "" : " There are no " + n + "s yet."), "unknown", e.map((C) => C.id));
  }, attempt: (l) => Qo(e, l, t, r, o).item ?? null, rank: (l) => Qo(e, l, t, r, o).rank ?? 1 / 0 };
}
const xn = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", Ja = (e) => typeof e == "string" && /^[0-9A-Za-z]{0,47}[1-9A-Za-z]$/.test(e);
function ar(e, t) {
  if (t !== null) {
    let o = 0;
    for (; (e[o] ?? "0") === t[o]; ) o++;
    if (o > 0) return t.slice(0, o) + ar(e.slice(o), t.slice(o));
  }
  const n = e ? xn.indexOf(e[0]) : 0, r = t !== null ? xn.indexOf(t[0]) : xn.length;
  return r - n > 1 ? xn[Math.round((n + r) / 2)] : t && t.length > 1 ? t.slice(0, 1) : xn[n] + ar(e.slice(1), null);
}
function as(e, t) {
  if (e && t && e >= t) throw new Error("Order keys out of order.");
  return ar(e ?? "", t ?? null);
}
const ls = (e, t) => (e.order ?? "") < (t.order ?? "") ? -1 : (e.order ?? "") > (t.order ?? "") ? 1 : e.id < t.id ? -1 : e.id > t.id ? 1 : 0;
function Za(e) {
  const t = [];
  for (let n = 0; n < e; n++) t.push(as(t[n - 1] ?? null, null));
  return t;
}
const lr = Object.freeze({ items: 12, top: 12, minClass: 3 }), uo = Object.freeze({ slots: 6, columns: 6, pieces: 10, caption: 160 }), fe = (e) => {
  throw new Error(e);
};
function Va(e, t, n) {
  (!e || typeof e != "object" || Array.isArray(e)) && fe("A ranking says which column it orders.");
  const r = e, o = Object.keys(r).find((s) => s !== "lane" && s !== "top");
  o && fe("A ranking does not take " + o + "."), (typeof r.lane != "string" || !t.includes(r.lane)) && fe("A ranking orders one of the board’s own columns."), r.lane === n && fe("Cards start in the tray, so the tray is not the ranking.");
  const i = { lane: r.lane };
  return r.top !== void 0 && ((typeof r.top != "number" || !Number.isInteger(r.top) || r.top < 1 || r.top > lr.top) && fe("A ranking counts its top 1 to " + lr.top + "."), i.top = r.top), i;
}
function Xa(e) {
  return Ja(e) ? e : fe("A card’s place is a short key.");
}
function pt(e) {
  return e.rank ? e.cards.filter((t) => t.laneId === e.rank.lane).sort(ls).map((t) => t.id) : [];
}
function fo(e, t, n) {
  const r = e.rank ?? fe("This board is not a ranking."), o = e.cards.find((y) => y.id === t) ?? fe("That card is not on this board."), i = pt(e), s = i.filter((y) => y !== t), c = Math.max(0, Math.min(s.length, Math.floor(n)));
  if (o.laneId === r.lane && i.indexOf(t) === c && o.order) return e;
  const l = new Map(e.cards.map((y) => [y.id, y])), h = /* @__PURE__ */ new Map();
  if (s.some((y) => !l.get(y).order)) Za(s.length).forEach((y, C) => h.set(s[C], y));
  else for (const y of s) h.set(y, l.get(y).order);
  const w = as(c > 0 ? h.get(s[c - 1]) : null, c < s.length ? h.get(s[c]) : null);
  h.set(t, w);
  const g = e.cards.map((y) => h.has(y.id) ? { ...y, laneId: r.lane, order: h.get(y.id) } : y);
  return { ...e, cards: tl(g, r.lane) };
}
function el(e, t, n) {
  return { ...e, cards: e.cards.map((r) => {
    if (r.id !== t) return r;
    const { order: o, ...i } = r;
    return { ...i, laneId: n };
  }) };
}
function tl(e, t) {
  return [...e.filter((n) => n.laneId !== t), ...e.filter((n) => n.laneId === t).sort(ls)];
}
function nl(e, t, n) {
  return Math.max(0, Math.min(n, Math.round(e / Math.max(1, t))));
}
function ol(e, t, n) {
  if (!e.rank || t.laneId !== e.rank.lane) return n;
  const r = pt(e), o = r.indexOf(t.id), i = String(o + 1) + ". ", s = il(e, t.id, r);
  return i + n + (s ? `
` + s : "");
}
function rl(e, t, n, r) {
  if (!e.rank) return null;
  const o = e.cards.filter((c) => c.laneId === t).length;
  if (t !== e.rank.lane) return r ? o + (o === 1 ? " card" : " cards") : String(o);
  const i = cs(e).length ? e.tally?.n ?? 0 : 0, s = n !== void 0 ? o + (r ? " of " : " / ") + n : String(o);
  return i ? r ? s + " ranked; the class order is from " + i + " answers" : "class of " + i : r ? s + " ranked" : s;
}
function il(e, t, n = pt(e)) {
  const r = cs(e);
  if (!r.length) return "";
  const o = n.indexOf(t), i = r.indexOf(t);
  if (o < 0 || i < 0) return "";
  const s = o - i;
  return "Class: " + al(i + 1) + (s === 0 ? " (same)" : s > 0 ? " (▲" + s + ")" : " (▼" + -s + ")");
}
function cs(e) {
  const t = e.tally;
  if (!e.rank || t?.as !== "rank" || !t.points) return [];
  const n = e.behaviour?.rules.find((s) => s.kind === "tally" && s.on);
  if (!n) return [];
  const r = t.viewer === "host";
  if (n.show === "host" && !r) return [];
  if ((t.n ?? 0) < lr.minClass) return [];
  if (n.show === "after-answer" && !r && !sl(e)) return [];
  const o = t.points;
  return e.cards.filter((s) => o[s.id] !== void 0).map((s) => s.id).map((s, c) => ({ id: s, i: c, p: o[s] })).sort((s, c) => c.p - s.p || s.i - c.i).map((s) => s.id);
}
function sl(e) {
  if (!e.rank) return !1;
  if (e.quiz?.mode === "graded") return e.truth?.t === "order";
  const t = e.quiz ? new Set(e.quiz.questions.flatMap((n) => n.cards)).size : e.cards.length;
  return pt(e).length >= Math.min(t, e.rank.top ?? t);
}
const al = (e) => e + (e % 10 === 1 && e % 100 !== 11 ? "st" : e % 10 === 2 && e % 100 !== 12 ? "nd" : e % 10 === 3 && e % 100 !== 13 ? "rd" : "th");
function ds(e) {
  return !!(e.quiz && e.lanes.some((t) => t.station));
}
function ll(e) {
  if (!ds(e)) return [];
  const t = new Set(e.quiz.questions.flatMap((n) => n.lanes));
  return e.lanes.filter((n) => t.has(n.id)).map((n) => n.id);
}
function us(e, t) {
  return !!t.free || ds(e) && e.quiz.questions.some((n) => n.cards.includes(t.id));
}
function cl(e, t) {
  const n = e.truth;
  return !n || n.t !== "slots" || !ll(e).includes(t) ? "" : n.captions?.[t] ?? "";
}
function dl(e, t) {
  (!e || typeof e != "object" || Array.isArray(e)) && fe("The truth is an object.");
  const n = e, r = new Set(t.cards.map((s) => s.id)), o = new Set(t.lanes.map((s) => s.id)), i = (s, c) => s && typeof s == "object" && !Array.isArray(s) ? Object.entries(s) : fe(c);
  if (n.t === "parents") {
    const s = {};
    for (const [c, l] of i(n.parent, "A tree’s truth puts each card under a card on the board."))
      (!r.has(c) || l !== null && (typeof l != "string" || !r.has(l))) && fe("A tree’s truth puts each card under a card on the board."), s[c] = l;
    return { t: "parents", parent: s };
  }
  if (n.t === "order")
    return (!Array.isArray(n.order) || n.order.some((s) => typeof s != "string" || !r.has(s))) && fe("A ranking’s truth lists cards on the board."), { t: "order", order: [...new Set(n.order)] };
  if (n.t === "values") {
    const s = {}, c = {};
    for (const [l, h] of i(n.at, "An axis’s truth gives cards their values."))
      (!r.has(l) || typeof h != "number" || !Number.isFinite(h)) && fe("An axis’s truth gives cards their values."), s[l] = h;
    for (const [l, h] of i(n.close ?? {}, "An axis’s truth says how near each card came."))
      (!r.has(l) || h !== "full" && h !== "half" && h !== "off") && fe("An axis’s truth says how near each card came."), c[l] = h;
    return { t: "values", at: s, close: c };
  }
  if (n.t === "slots") {
    const s = {};
    for (const [l, h] of i(n.slot, "A pipeline’s truth puts a card on each slot."))
      (!o.has(l) || typeof h != "string" || !r.has(h)) && fe("A pipeline’s truth puts a card on each slot."), s[l] = h;
    const c = { t: "slots", slot: s };
    if (n.captions !== void 0) {
      c.captions = {};
      for (const [l, h] of i(n.captions, "A slot’s caption is plain words."))
        (!o.has(l) || typeof h != "string" || !h.trim() || h.length > uo.caption || /[\u0000-\u001f<>]/.test(h)) && fe("A slot’s caption is 1 to " + uo.caption + " characters of plain words."), c.captions[l] = h.trim();
    }
    return c;
  }
  return fe("The truth is a ranking’s order, a tree’s parents, an axis’s values or a pipeline’s slots.");
}
function ul(e, t) {
  const n = Object.keys(e).find((i) => !["as", "points", "n", "viewer"].includes(i));
  n && fe("A ranking’s tally does not take " + n + "."), e.viewer !== void 0 && e.viewer !== "host" && fe("A tally’s viewer is the host or left out."), (!e.points || typeof e.points != "object" || Array.isArray(e.points)) && fe("A ranking’s tally gives each card its points.");
  const r = {};
  for (const [i, s] of Object.entries(e.points))
    t.includes(i) || fe("A ranking’s tally names a card that is not on the board."), (typeof s != "number" || !Number.isInteger(s) || s < 0 || s > 1e9) && fe("A ranking’s tally counts whole points."), r[i] = s;
  const o = e.n;
  return (typeof o != "number" || !Number.isInteger(o) || o < 0 || o > 1e9) && fe("A ranking’s tally says how many answered."), { as: "rank", points: r, n: o, ...e.viewer === "host" && { viewer: "host" } };
}
const fs = ["lanes", "release-plan", "customer-interviews", "experiment-budget", "map", "launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"], et = [...fs], Yt = ["lanes", "release-plan", "customer-interviews", "experiment-budget"], hs = fs.slice(5);
function ho(e) {
  if (e.lanes[0]?.station) return "map";
  const t = ue(e);
  return t || (e.kind === "release-plan" ? "release-plan" : Ft(e) ?? "lanes");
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
}, cr = {
  "launch-plan": Y.launchLanes,
  pipeline: Y.pipelineLanes,
  budget: Y.budgetLanes,
  "hiring-plan": Y.launchLanes.replace("launch", "hiring").replace("tasks", "hires"),
  nest: "This board keeps its two areas. You can rename them.",
  grid: "A grid sheet keeps its tray first. Add a page, or remove one, instead."
}, xe = (e, t) => Object.fromEntries(et.filter((n) => !e.includes(n)).map((n) => [n, t])), Ie = (e, t, n = !1) => ({ type: "text", max: e, about: t, ...n && { optional: n } }), ce = (e, t = !1) => ({ type: "ref", of: "lane", about: e, ...t && { optional: t } }), ye = (e) => ({ type: "ref", of: "card", about: e }), Ko = (e) => ({ map: e }), ct = xe(["map"], Y.notMap), Xe = (e, t = 1e9, n = 0, r = !1) => ({ type: "integer", min: n, max: t, about: e, ...r && { optional: r } }), dr = [
  {
    kind: "rename_workshop",
    summary: "Rename the workshop or map. The slate takes the same name.",
    intent: !0,
    fields: { title: Ie(120, "The new name, 1 to 120 characters of plain text.") },
    boards: et,
    refusals: {}
  },
  {
    kind: "rename_lane",
    summary: "Rename a lane, or a step on a map.",
    intent: !0,
    fields: { lane: ce("The lane or step."), label: Ie(80, "The new name, 1 to 80 characters of plain text.") },
    boards: et,
    refusals: {}
  },
  {
    kind: "rename_card",
    summary: "Rename a card, a feature or a token.",
    intent: !0,
    fields: { card: ye("The card or token."), label: { type: "text", max: 80, min: 0, about: "The new words, up to 80 characters of plain text. Empty makes an empty card, except on a launch plan, pipeline, budget, hiring plan or nest board, where a card is named: 1 to 80 characters." } },
    boards: et,
    refusals: {}
  },
  {
    kind: "add_lane",
    summary: "Add a lane at the end, optionally with how many cards it holds. A workshop has up to five lanes.",
    intent: !1,
    fields: { label: Ie(80, "The lane’s name."), capacity: { type: "integer", min: 1, max: 24, optional: !0, about: "How many cards it holds, 1 to 24. Leave it out for any number." } },
    boards: ["lanes"],
    refusals: { "release-plan": Y.releaseLanes, "customer-interviews": Y.keepsLanes, "experiment-budget": Y.keepsLanes, map: Y.mapAddLane, ...cr }
  },
  {
    kind: "remove_lane",
    summary: "Remove an empty lane, or a step no token is at, with everything that pointed at it. Two always stay.",
    intent: !1,
    fields: { lane: ce("The lane or step.") },
    boards: ["lanes", "map", "grid"],
    refusals: { "release-plan": Y.releaseLanes, "customer-interviews": Y.keepsLanes, "experiment-budget": Y.keepsLanes, ...cr }
  },
  {
    kind: "add_card",
    summary: "Add a card to a lane that has room, or a token at a step. A workshop has up to 24 cards.",
    intent: !1,
    fields: {
      lane: ce("The lane or step it starts in."),
      label: Ie(80, "What the card says. Left out, the card takes the board’s name for a new item: “New card”, “New hire”, “New task”, “New deal” (on a map, a token is numbered; a free card is “New stop”).", !0),
      allowedLanes: { type: "refs", of: "lane", min: 1, max: 5, optional: !0, about: "Lane boards only: the lanes it may go in, including the one it starts in. Leave it out for any lane." },
      duration: Xe("Launch plan: days, 1 to 60 (2).", 60, 1, !0),
      lag: Xe("Launch plan: days it waits.", 120, 0, !0),
      waitsOn: { type: "refs", of: "card", min: 0, max: 3, optional: !0, about: "Launch plan: what it waits on." },
      amount: Xe("Pipeline or budget: the amount.", 1e9, 0, !0),
      free: { type: "flag", optional: !0, about: "Map: true for a card the paths don’t constrain, as a note dropped on a step becomes; left out, a token." }
    },
    boards: ["lanes", "experiment-budget", "map", ...hs],
    refusals: { "release-plan": Y.releaseCards, "customer-interviews": Y.keepsCards }
  },
  {
    kind: "remove_card",
    summary: "Remove a card or token, with the dependencies and outcomes that named it.",
    intent: !1,
    fields: { card: ye("The card or token.") },
    boards: et,
    refusals: {}
  },
  {
    kind: "move_card",
    summary: "Move a card to a lane, or a token to a step, by the board’s rules. A release plan brings the features that must move with it.",
    intent: !0,
    fields: {
      card: ye("The card or token."),
      lane: ce("Where it goes."),
      override: { type: "flag", optional: !0, about: "True to move it anyway when a rule refuses it, once the person agreed to break that rule (every board but release plans and startup experiences). The card shows who moved it anyway and when." },
      index: { type: "integer", min: 0, max: 24, optional: !0, about: "A ranking: the place it takes in the ranked column, 0 first (a card already there is reordered). Left out, it goes last." }
    },
    boards: et,
    refusals: {}
  },
  {
    kind: "advance_card",
    summary: "Move a token on along the one path that leads on from its step.",
    intent: !0,
    fields: { card: ye("The token.") },
    boards: ["map"],
    refusals: ct
  },
  {
    kind: "set_lane_capacity",
    summary: "Set how many cards (on a release plan, points; on a map, tokens) a lane holds, or null for any number.",
    intent: !1,
    fields: { lane: ce("The lane or step."), capacity: { type: "integer", min: 1, max: { default: 24, "release-plan": 576 }, nullable: !0, about: "The limit, or null to remove it." } },
    boards: et.filter((e) => e !== "launch-plan" && e !== "budget"),
    refusals: { "launch-plan": Y.launchLanes, budget: Y.budgetLanes }
  },
  {
    kind: "set_card_lanes",
    summary: "Say which lanes a card may go in (including the one it is in), or null for any lane.",
    intent: !1,
    fields: { card: ye("The card."), lanes: { type: "refs", of: "lane", min: 1, max: 5, nullable: !0, about: "The lanes, or null for any lane." } },
    boards: Yt,
    refusals: { ...Ko(Y.mapCardLanes), ...xe([...Yt, "map"], Y.businessCards) }
  },
  {
    kind: "set_card_points",
    summary: "On a release plan, set a feature’s effort, 1 to 24 points. On a board that weighs two columns (pros and cons), set a card’s weight, 1 to 5.",
    intent: !1,
    fields: { card: ye("The feature or card."), points: { type: "integer", min: 1, max: { default: 24, lanes: 5 }, about: "Its points (a release plan) or its weight (a board that weighs)." } },
    boards: ["release-plan", "lanes"],
    refusals: { ...xe(["release-plan", "lanes"], Y.notPoints), map: Y.mapPoints }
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
    refusals: xe(["lanes"], Y.notWeighing)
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
    refusals: { ...xe(["release-plan"], Y.notDepends), "launch-plan": "On a launch plan, link and unlink tasks instead." }
  },
  {
    kind: "set_outcome",
    summary: "Set what the workshop says when a card is in a lane, and when it is not. A label names the outcome; the same label on the same card replaces it.",
    intent: !1,
    fields: {
      card: ye("The card."),
      lane: ce("The lane."),
      whenPresent: Ie(160, "What it says when the card is there."),
      whenAbsent: Ie(160, "What it says otherwise."),
      label: Ie(80, "The outcome’s name. Left out, it is “CARD in LANE”, and an outcome for that card and lane is replaced.", !0)
    },
    boards: Yt,
    refusals: { ...Ko(Y.mapOutcome), ...xe([...Yt, "map"], Y.businessCards) }
  },
  {
    kind: "remove_outcome",
    summary: "Remove one outcome from a card, or all of them.",
    intent: !1,
    fields: { card: ye("The card."), outcome: { type: "ref", of: "outcome", optional: !0, about: "The outcome. Left out, every outcome of the card goes." } },
    boards: Yt,
    refusals: { ...Ko(Y.mapOutcome), ...xe([...Yt, "map"], Y.businessCards) }
  },
  {
    kind: "set_presentation_order",
    summary: "Set the order the lanes or steps are presented in: each once.",
    intent: !1,
    fields: { lanes: { type: "refs", of: "lane", min: 2, max: 5, about: "Every lane or step, once, in order." } },
    boards: et,
    refusals: {}
  },
  {
    kind: "present_lane",
    summary: "Present one lane or step first, or just before or after another, keeping the rest in order.",
    intent: !1,
    fields: { lane: ce("The lane or step."), before: ce("Present it just before this one.", !0), after: ce("Present it just after this one.", !0) },
    boards: et,
    refusals: {}
  },
  {
    kind: "add_station",
    summary: "Add a step after another on a map, at the nearest free place. A map has up to five steps.",
    intent: !1,
    fields: { from: ce("The step it follows."), label: Ie(80, "The new step’s name."), outcome: Ie(160, "What it says when a token arrives. Left out, its name.", !0) },
    boards: ["map"],
    refusals: ct
  },
  {
    kind: "insert_station",
    summary: "Put a new step in front of another: whatever led there (or only `from`) now leads to the new step, and it leads on.",
    intent: !1,
    fields: {
      before: ce("The step it goes in front of."),
      from: ce("Only the path from this step is taken over.", !0),
      label: Ie(80, "The new step’s name."),
      outcome: Ie(160, "What it says when a token arrives. Left out, its name.", !0)
    },
    boards: ["map"],
    refusals: ct
  },
  {
    kind: "connect_stations",
    summary: "Open a path from one step to another.",
    intent: !1,
    fields: { from: ce("Where the path starts."), to: ce("Where it leads.") },
    boards: ["map"],
    refusals: ct
  },
  {
    kind: "disconnect_stations",
    summary: "Remove the path between two steps.",
    intent: !1,
    fields: { from: ce("Where the path starts."), to: ce("Where it leads.") },
    boards: ["map"],
    refusals: ct
  },
  {
    kind: "set_station_outcome",
    summary: "Set what a step says when a token arrives.",
    intent: !1,
    fields: { station: ce("The step."), outcome: Ie(160, "What it says.") },
    boards: ["map"],
    refusals: ct
  },
  {
    kind: "set_station_position",
    summary: "Place a step on the map’s 3 by 3 grid (column and row from 0 to 2), on a free place.",
    intent: !1,
    fields: { station: ce("The step."), column: { type: "integer", min: 0, max: 2, about: "Column, 0 to 2." }, row: { type: "integer", min: 0, max: 2, about: "Row, 0 to 2." } },
    boards: ["map"],
    refusals: ct
  },
  {
    kind: "set_station_image",
    summary: "Put a picture (an HTTPS address and a description) on a step, or null to remove it.",
    intent: !1,
    fields: { station: ce("The step."), image: { type: "image", about: "{src, alt}: an HTTPS address and what the picture shows; or null." } },
    boards: ["map"],
    refusals: ct
  },
  {
    kind: "set_station_image_alt",
    summary: "Change the description of a step’s picture.",
    intent: !1,
    fields: { station: ce("The step."), alt: Ie(240, "What the picture shows.") },
    boards: ["map"],
    refusals: ct
  },
  {
    kind: "connect_cards",
    summary: "Draw a line from one card to another, as a person draws a connector between two notes. The line stays with both cards wherever they move, on or off the lanes.",
    intent: !1,
    fields: { card: ye("The card the line starts at."), to: ye("The card it points to."), label: Ie(200, "Words on the line.", !0) },
    boards: ["lanes"],
    refusals: Vn()
  },
  {
    kind: "disconnect_cards",
    summary: "Take away the lines between two cards.",
    intent: !1,
    fields: { card: ye("One card."), to: ye("The other card.") },
    boards: ["lanes"],
    refusals: Vn()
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
    refusals: Vn()
  },
  {
    kind: "disconnect_note",
    summary: "Take away the lines between a card and an ordinary note of the slate.",
    intent: !1,
    fields: { card: ye("The card."), note: Ie(64, "The id of the note.") },
    boards: ["lanes"],
    refusals: Vn()
  },
  {
    kind: "set_task",
    summary: "Set a task's days, or the days it waits. Every task ends by launch.",
    intent: !1,
    fields: {
      card: ye("The task."),
      duration: Xe("Its days, 1 to 60.", 60, 1, !0),
      lag: Xe("Days it waits after what it waits on ends, 0 or more (below 0, with override: it starts before what it waits on ends).", 120, -120, !0),
      override: { type: "flag", optional: !0, about: "True to set it anyway when a rule refuses it (a lock, a freeze, an overlap, the line, what it waits on), once the person agreed to break that rule. The task shows who moved it anyway and when." }
    },
    boards: ["launch-plan"],
    refusals: xe(["launch-plan"], Y.notTasks)
  },
  {
    kind: "link_tasks",
    summary: "Make a task wait on another.",
    intent: !1,
    fields: { card: ye("The task that waits."), waitsOn: ye("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: xe(["launch-plan"], Y.notTasks)
  },
  {
    kind: "unlink_tasks",
    summary: "Stop a task waiting on another.",
    intent: !1,
    fields: { card: ye("The task that waits."), waitsOn: ye("The task it waits on.") },
    boards: ["launch-plan"],
    refusals: xe(["launch-plan"], Y.notTasks)
  },
  {
    kind: "set_launch_day",
    summary: "Set launch day. Every task ends by it.",
    intent: !1,
    fields: { day: Xe("Launch day.", 120, 5) },
    boards: ["launch-plan"],
    refusals: xe(["launch-plan"], Y.notTasks)
  },
  {
    kind: "set_amount",
    summary: "Set a deal's amount or a line item's cost.",
    intent: !1,
    fields: { card: ye("The deal or line item."), amount: Xe("Whole currency units.") },
    boards: ["pipeline", "budget"],
    refusals: xe(["pipeline", "budget"], Y.notAmounts)
  },
  {
    kind: "set_target",
    summary: "Set a pipeline's forecast target.",
    intent: !1,
    fields: { amount: Xe("Whole currency units.", 1e9, 1) },
    boards: ["pipeline"],
    refusals: xe(["pipeline"], Y.notTarget)
  },
  {
    kind: "shift_budget",
    summary: "Move money between teams. The total stays.",
    intent: !1,
    fields: { from: ce("The team giving."), to: ce("The team receiving."), amount: Xe("Whole currency units.", 1e9, 1) },
    boards: ["budget"],
    refusals: xe(["budget"], Y.notBudget)
  },
  {
    kind: "set_budget_total",
    summary: "Grow or shrink the budget’s total at one edge of the envelope: the team at that edge gains or gives the difference, then the next teams in, each within its cap and never below its floor or what it commits.",
    intent: !1,
    fields: { amount: Xe("The new total, in whole currency units.", 1e9, 1), edge: { type: "choice", values: ["end", "start"], optional: !0, about: "Which edge moves: end (the last team’s side, the default) or start (the first team’s)." } },
    boards: ["budget"],
    refusals: xe(["budget"], Y.notBudget)
  },
  {
    kind: "add_rule",
    summary: 'Add a rule (capacity, path from a lane or "any", gate or bin; refuse or warn; on a poll a tally, a reveal of notes after an answer, or a card to write in). It moves no card.',
    intent: !1,
    fields: { rule: { type: "rule", about: "The rule, lanes by id or name." } },
    boards: ["lanes", "pipeline"],
    refusals: xe(["lanes", "pipeline"], Y.noRules)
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
    refusals: xe(["lanes", "pipeline"], Y.noRules)
  },
  { kind: "remove_rule", summary: "Remove a rule.", intent: !1, fields: { rule: Ie(64, "The rule id.") }, boards: ["lanes", "pipeline"], refusals: xe(["lanes", "pipeline"], Y.noRules) },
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
      emphasis: Rt(["subtle", "normal", "strong"], "Borders, headers and fills together."),
      borders: Rt(["subtle", "normal", "strong"], "The columns’ outlines."),
      headers: Rt(["subtle", "normal", "strong"], "Column headers: strong is bold with a deeper fill."),
      headerSize: Rt(["normal", "large"], "Header text size."),
      fill: Rt(["soft", "normal", "strong"], "The columns’ fills: soft is a softer background."),
      lines: { type: "flag", optional: !0, about: "Grid lines between the columns (a 2 by 2’s quadrant lines)." },
      density: Rt(["normal", "compact"], "Card size."),
      lane: ce("With color: the lane (on a 2 by 2, also a quadrant by name).", !0),
      color: Rt([...Object.keys(tn), "none"], "With lane: its color, or none for its own.")
    },
    boards: et,
    refusals: {}
  }
];
function Rt(e, t) {
  return { type: "choice", values: e, optional: !0, about: t };
}
function Vn() {
  return { ...xe(["lanes"], Y.businessLines), "release-plan": Y.lines, "customer-interviews": Y.lines, "experiment-budget": Y.lines, map: Y.lines };
}
const fl = (e) => e === "add_rule" || e === "set_rule" || e === "remove_rule", xi = { kinds: ["capacity", "path", "gate", "bin", "answer", "tally", "reveal", "write"], keys: {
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
} }, hl = (e, t) => typeof e == "number" ? e : (t && e[t]) ?? e.default;
function pl(e, t) {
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
      return { ...r({ type: "integer", minimum: e.min, maximum: hl(e.max, t) }, e.nullable), description: e.about };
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
        kind: { enum: xi.kinds },
        severity: { enum: ["refuse", "warn"] },
        where: n,
        max: { type: "integer", minimum: 1, maximum: 24 },
        from: n,
        to: { type: "array", items: n, minItems: 1, maxItems: 4 },
        noSkip: { const: !0 },
        into: n,
        needs: { type: "array", items: { type: "string", maxLength: 40 }, minItems: 1, maxItems: 3 },
        lane: n,
        ...xi.keys
      }, description: e.about };
  }
}
const ps = (e) => "optional" in e && e.optional === !0;
function jd(e) {
  const t = e ? ho(ie(e)) : void 0;
  return dr.map((n) => {
    const r = Object.entries(n.fields), o = {
      type: "object",
      additionalProperties: !1,
      description: n.summary,
      required: ["kind", ...r.filter(([, s]) => !ps(s)).map(([s]) => s)],
      properties: { kind: { const: n.kind }, ...Object.fromEntries(r.map(([s, c]) => [s, pl(c, t)])) }
    }, i = { kind: n.kind, summary: n.summary, intent: n.intent, boards: [...n.boards], schema: o };
    if (t) {
      const s = n.kind === "set_card_points" && t === "lanes" && !e.weigh;
      i.accepted = n.boards.includes(t) && !s, i.accepted || (i.refusal = s ? Y.notPoints : n.refusals[t]);
    }
    return i;
  });
}
const Xn = {
  lane: "lanes?|columns?|lists?|stages?|windows?|releases?|teams?",
  card: "cards?|features?|notes?|items?|tasks?|deals?|line items?|piles?|themes?",
  step: "steps?|stations?|stops?|stages?|places?",
  token: "tokens?|cards?|pieces?|markers?"
};
function ml(e, t) {
  const n = !!e.lanes[0]?.station, r = sr(e.lanes, n ? Xn.step : Xn.lane, n ? "step" : "lane", t?.kind === "lane" ? t.id : void 0, !0), o = sr(e.cards, n ? Xn.token : Xn.card, n ? "token" : "card", t?.kind === "card" ? t.id : void 0);
  if (!n) return { lanes: r, cards: o };
  const i = e.cards.filter((c) => !c.free), s = (c) => i.length === 1 && /^(?:(?:the|our|my)\s+)?(?:token|piece|marker)$/i.test(c.trim()) ? i[0] : e.cards.length === 1 && /^(?:(?:the|our|my)\s+)?card$/i.test(c.trim()) ? e.cards[0] : null;
  return { lanes: r, cards: {
    find: (c) => s(c) ?? o.find(c),
    attempt: (c) => s(c) ?? o.attempt(c),
    rank: (c) => s(c) ? 0 : o.rank(c)
  } };
}
class U {
  constructor(t, n, r = null, o, i, s) {
    this.reason = t, this.code = n, this.laneId = r, this.cardId = o, this.candidates = i, this.limits = s;
  }
}
function po(e, t) {
  return t === "map" ? e : /acyclic/.test(e) ? "Those features would end up waiting on each other. Choose a dependency that does not lead back." : /same window as its feature or earlier/.test(e) ? "A feature can only depend on one planned in the same release or an earlier one. Move one of them first." : /exceeds its (?:capacity|point budget)/.test(e) ? e.replace(/^(?:Lane|Release) "(.+)" exceeds its (?:capacity|point budget)\.$/, "“$1” would hold more than its limit. Raise the limit or move something out first.") : /2 to 5 lanes/.test(e) ? "A workshop has from two to five lanes." : /effort points/.test(e) ? "A feature takes from 1 to 24 points." : e;
}
function Ai(e) {
  delete e.weigh;
  for (const t of e.cards) delete t.points;
}
function ne(e, t, n = null, r) {
  try {
    return ie(e);
  } catch (o) {
    throw new U(po(o instanceof Error ? o.message : String(o), t), "refused", n, r);
  }
}
function wl(e, t) {
  for (const r of Object.keys(e)) if (r !== "kind" && !Object.prototype.hasOwnProperty.call(t.fields, r)) return t.kind + " does not take " + r + ".";
  const n = (r) => typeof r == "string" && r.trim().length > 0 || !!r && typeof r == "object" && !Array.isArray(r) && typeof r.id == "string" && Object.keys(r).length === 1;
  for (const [r, o] of Object.entries(t.fields)) {
    const i = e[r];
    if (i === void 0) {
      if (ps(o)) continue;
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
function gl(e, t, n, r, o) {
  const i = structuredClone(e), s = n === "map", c = n === "release-plan", l = ml(i, r), h = { lane: s ? "step" : "lane", card: s ? "token" : "card" };
  function w(u, I, S, M, N = null) {
    if (typeof S == "object") {
      const W = u.find((_) => _.id === S.id);
      if (!W) throw new U("That " + M + " is no longer on the workshop.", "gone", N);
      return W;
    }
    const F = u.find((W) => W.id === S);
    if (F) return F;
    try {
      return I.find(S);
    } catch (W) {
      if (!(W instanceof ro)) throw W;
      const _ = W.reason === "ambiguous" ? "ambiguous_reference" : W.reason === "no-selection" ? "no_selection" : "unknown_reference";
      throw new U(W.message, _, N, void 0, W.candidates.length ? W.candidates : void 0);
    }
  }
  const g = (u, I = null) => w(i.lanes, l.lanes, u, "lane", I), y = (u, I = null) => w(i.cards, l.cards, u, "card", I), C = (u) => {
    try {
      return g(u);
    } catch {
      return null;
    }
  }, A = (u, I, S = {}, M = !0) => ({ board: u, said: I, changed: M, ...S }), O = (u) => mt(i, u), $ = (u) => s ? "The presentation opens with " + R(u[0].label) + "." : "The presentation now runs " + u.map((I) => R(I.label)).join(", then ") + ".";
  if (t.kind === "add_rule" || t.kind === "set_rule" || t.kind === "remove_rule")
    return je().edit(i, t, o, {
      lane: (u) => g(u),
      card: (u) => y(u),
      done: (u, I, S) => A(u, I, S),
      refuse: (u, I = {}) => {
        throw new U(u, I.code ?? "refused", I.laneId ?? null, I.cardId);
      }
    });
  if (t.kind === "set_quiz") {
    const { kind: u, tray: I, ...S } = t;
    if (I === void 0 && !Object.keys(S).length) throw new U("Say what to change: practice or graded, the tray, or the questions.", "invalid_edit");
    const M = i.quiz;
    if (!M && (I === void 0 || S.questions === void 0)) throw new U("A new knowledge check needs its tray and its questions.", "invalid_edit");
    const N = { mode: S.mode ?? M?.mode ?? "practice", tray: I === void 0 ? M.tray : g(I).id, questions: S.questions ?? M.questions }, F = ne({ ...i, quiz: N }, n), W = F.quiz.questions.length, _ = JSON.stringify(F.quiz) !== JSON.stringify(M ?? null);
    return A(F, "The knowledge check has " + W + (W === 1 ? " question" : " questions") + ", " + (F.quiz.mode === "graded" ? "graded" : "for practice") + ".", {}, _);
  }
  if (t.kind === "set_appearance") {
    const { kind: u, lane: I, ...S } = t;
    if (!Object.keys(S).length) throw new U("Say how the board should look: stronger borders, bolder headers, grid lines, compact cards or a column’s color.", "invalid_edit");
    if (S.color === void 0 != (I === void 0)) throw new U("A color is for one column: name the column and the color.", "invalid_edit");
    let M;
    if (I !== void 0) {
      const F = typeof I == "string" ? I.trim().toLowerCase().replace(/^the\s+|\s+(?:quadrant|square|column|lane)$/g, "") : "", W = i.kind === "nest" && i.nest?.layout === "matrix" ? Object.entries(lo).find(([B, te]) => (typeof I == "object" ? I.id : F) === B || F === B.slice(2) || F === te.toLowerCase()) : void 0, _ = W ? null : g(I);
      M = W ? { key: W[0], label: W[1] } : { key: _.id, label: _.label };
    }
    const N = Ba(i, S, M);
    return A(N.board, N.said, M && !M.key.startsWith("q-") ? { laneId: M.key } : {}, N.changed);
  }
  if (hs.includes(n)) {
    t.kind === "add_card" && Ii(t, n, g(t.lane).id);
    const u = {
      card: (S) => y(S),
      lane: (S) => g(S),
      refuse: (S, M = {}) => {
        throw new U(S, M.code ?? "refused", M.laneId ?? null, M.cardId, void 0, M.limits);
      },
      settle: (S, M = null, N) => ne(S, n, M, N),
      done: (S, M, N) => A(S, M, N),
      who: { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() }
    }, I = Fe(n).edit(i, t, u);
    if (I) return I;
  }
  switch (t.kind) {
    case "rename_workshop": {
      i.title = t.title;
      const u = ne(i, n);
      return A(u, "Renamed the " + (s ? "map" : "workshop") + " to " + R(u.title) + ".");
    }
    case "rename_lane": {
      const u = g(t.lane), I = u.label;
      u.label = t.label;
      const S = ne(i, n, u.id);
      return A(S, "Renamed " + R(I) + " to " + R(S.lanes.find((M) => M.id === u.id).label) + ".", { laneId: u.id });
    }
    case "rename_card": {
      const u = y(t.card), I = u.label;
      u.label = t.label;
      const S = ne(i, n, u.laneId, u.id);
      return A(S, "Renamed " + R(I) + " to " + R(S.cards.find((M) => M.id === u.id).label) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "add_lane": {
      if (i.lanes.length >= 5) throw new U("A workshop can have up to five lanes. Remove one first.", "refused");
      if (t.capacity !== void 0 && (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > 24))
        throw new U("A lane can hold from 1 to 24 cards.", "refused");
      let u;
      try {
        u = cd(i, { label: t.label, ...t.capacity !== void 0 && { capacity: t.capacity } });
      } catch (S) {
        throw new U(po(S.message, n), "refused");
      }
      const I = u.lanes[u.lanes.length - 1];
      return A(u, "Added the lane " + R(I.label) + ".", { laneId: I.id });
    }
    case "remove_lane": {
      const u = g(t.lane), I = i.cards.filter((S) => S.laneId === u.id);
      if (s) {
        if (I.length) throw new U(R(I[0].label) + " is at " + R(u.label) + ". Move it to another step first.", "refused", u.id);
        if (i.lanes.length <= 2) throw new U("A map needs at least two steps.", "refused", u.id);
      } else {
        if (I.length) throw new U(R(u.label) + " holds " + I.length + (I.length === 1 ? " card" : " cards") + ". Move or remove " + (I.length === 1 ? "it" : "them") + " first.", "refused", u.id);
        if (i.lanes.length <= 2) throw new U("A workshop needs at least two columns.", "refused", u.id);
      }
      i.lanes = i.lanes.filter((S) => S !== u);
      for (const S of i.lanes) S.station && (S.station.next = S.station.next.filter((M) => M !== u.id));
      i.presentationOrder && (i.presentationOrder = i.presentationOrder.filter((S) => S !== u.id));
      for (const S of i.cards) S.allowedLaneIds && (S.allowedLaneIds = S.allowedLaneIds.filter((M) => M !== u.id));
      return eo(i, (S) => S.laneId === u.id), i.behaviour && (i.behaviour = je().dropLane(i.behaviour, u.id)), i.weigh && (i.weigh.for === u.id || i.weigh.against === u.id) && Ai(i), A(ne(i, n), "Removed the " + h.lane + " " + R(u.label) + ".", { laneId: u.id });
    }
    case "add_card": {
      const u = g(t.lane);
      if (s) {
        if (t.allowedLanes !== void 0) throw new U(Y.mapCardLanes, "not_on_this_board", u.id);
        if (t.free) {
          if (i.cards.length >= 24) throw new U("A workshop can have up to 24 cards. Remove one first.", "refused", u.id);
          const B = Wn(i, "card");
          i.cards.push({ id: B, label: Ao(t.label?.trim() || Bt(i)), laneId: u.id, free: !0 });
          const te = ne(i, n, u.id);
          return A(te, "Added " + R(te.cards.find((V) => V.id === B).label) + " to " + R(u.label) + ".", { laneId: u.id, cardId: B });
        }
        let N = t.label;
        if (N === void 0) {
          let B = i.cards.length + 1;
          for (; i.cards.some((te) => te.label === "Token " + B); ) B++;
          N = "Token " + B;
        }
        const F = new Set([...i.lanes, ...i.cards].map((B) => B.id));
        let W = 1;
        for (; F.has("token-" + W); ) W++;
        i.cards.push({ id: "token-" + W, label: N, laneId: u.id });
        const _ = ne(i, n, u.id);
        return A(_, "Added " + R(_.cards[_.cards.length - 1].label) + " at " + R(u.label) + ".", { laneId: u.id, cardId: "token-" + W });
      }
      if (Ii(t, n, u.id), i.cards.length >= 24) throw new U("A workshop can have up to 24 cards. Remove one first.", "refused", u.id);
      if (u.capacity !== void 0 && O(u.id) >= u.capacity)
        throw new U(R(u.label) + " is full: it holds " + u.capacity + (u.capacity === 1 ? " card" : " cards") + ". Add the card to another column, or raise the limit.", "refused", u.id);
      const I = t.allowedLanes && [...new Set(t.allowedLanes.map((N) => g(N).id))];
      let S;
      try {
        S = dd(i, u.id, { label: t.label?.trim() || Bt(i), ...I && { allowedLaneIds: I } });
      } catch (N) {
        throw new U(po(N.message, n), "refused", u.id);
      }
      const M = S.cards[S.cards.length - 1];
      return A(S, "Added " + (M.label ? R(M.label) : "an empty card") + " to " + R(u.label) + ".", { laneId: u.id, cardId: M.id });
    }
    case "remove_card": {
      const u = y(t.card);
      if (s && !u.free && i.cards.filter((I) => !I.free).length === 1) throw new U("A map needs at least one token.", "refused", u.laneId, u.id);
      if (c && i.cards.length === 1) throw new U("A release plan needs at least one feature.", "refused", u.laneId, u.id);
      if (n === "launch-plan" && i.cards.length === 1) throw new U("A launch plan needs at least one task.", "refused", u.laneId, u.id);
      if (i.behaviour?.rules.some((I) => I.kind === "write" && I.card === u.id))
        throw new U(R(u.label) + " is the card to write in. " + (i.lanes.length < 2 ? "Add a column, then remove its rule" : "Remove its rule") + " before you remove it.", "refused", u.laneId, u.id);
      i.cards = i.cards.filter((I) => I !== u);
      for (const I of i.cards)
        I.dependsOn?.includes(u.id) && (I.dependsOn = I.dependsOn.filter((S) => S !== u.id), I.dependsOn.length || delete I.dependsOn);
      return eo(i, (I) => I.cardId === u.id), A(ne(ad(i, u.id), n, u.laneId), "Removed the " + h.card + " " + R(u.label) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "move_card": {
      const u = typeof t.lane == "object" ? i.lanes.find((M) => M.id === t.lane.id) ?? null : C(t.lane), I = y(t.card, u?.id ?? null), S = g(t.lane, I.laneId);
      if (t.index !== void 0 && i.rank?.lane === S.id) {
        const M = (W) => fo(W, I.id, t.index);
        if (I.laneId === S.id) {
          const W = M(e), _ = pt(W).indexOf(I.id) + 1;
          return A(W, W === e ? R(I.label) + " is already number " + _ + "." : "Moved " + R(I.label) + " to number " + _ + " in " + R(S.label) + ".", { laneId: S.id, cardId: I.id }, W !== e);
        }
        const N = T(I, S, t.override === !0), F = M(N.board);
        return { ...N, board: F, said: N.said.replace(/\.$/, ", number " + (pt(F).indexOf(I.id) + 1) + ".") };
      }
      return T(I, S, t.override === !0);
    }
    case "advance_card": {
      const u = y(t.card), I = i.lanes.find((M) => M.id === u.laneId), S = I.station.next.map((M) => i.lanes.find((N) => N.id === M)).filter((M) => !!M);
      if (!S.length) throw new U(R(u.label) + " is at " + R(I.label) + ", and no path leads on from there.", "refused", I.id, u.id);
      if (S.length > 1)
        throw new U("From " + R(I.label) + " the path goes to " + S.map((M) => R(M.label)).join(" or ") + ". Say which, such as “Move " + u.label + " to " + S[0].label + "”.", "refused", I.id, u.id);
      return T(u, S[0]);
    }
    case "set_lane_capacity": {
      const u = g(t.lane), I = i.behaviour && je().setLimit(i, u.id, t.capacity, o);
      if (typeof I == "string") throw new U(I, "refused", u.id);
      if (I) return A(I, R(u.label) + (t.capacity === null ? " now holds any number of cards." : " now holds up to " + t.capacity + " cards."), { laneId: u.id });
      const S = s ? "token" : c ? "point" : "card";
      if (t.capacity === null)
        return delete u.capacity, A(ne(i, n, u.id), s ? "Removed the limit at " + R(u.label) + "." : R(u.label) + " now holds any number of " + S + "s.", { laneId: u.id });
      const M = c ? 576 : 24;
      if (!Number.isInteger(t.capacity) || t.capacity < 1 || t.capacity > M)
        throw new U((s ? "A step" : "A lane") + " can hold from 1 to " + M + " " + S + "s.", "refused", u.id);
      const N = c ? i.cards.reduce((F, W) => F + (W.laneId === u.id ? W.points ?? 1 : 0), 0) : O(u.id);
      if (N > t.capacity)
        throw new U(R(u.label) + " already holds " + N + " " + S + (N === 1 ? "" : "s") + ". Move some " + (s ? "on" : "out") + " first, or choose a higher " + (c ? "budget" : "number") + ".", "refused", u.id);
      return u.capacity = t.capacity, A(ne(i, n, u.id), R(u.label) + " now holds up to " + t.capacity + " " + S + (t.capacity === 1 ? "" : "s") + ".", { laneId: u.id });
    }
    case "set_card_lanes": {
      const u = y(t.card);
      if (t.lanes === null)
        return delete u.allowedLaneIds, A(ne(i, n, u.laneId, u.id), R(u.label) + " can now go in any lane.", { laneId: u.laneId, cardId: u.id });
      const I = [...new Set(t.lanes.map((M) => g(M)))], S = i.lanes.find((M) => M.id === u.laneId);
      if (!I.includes(S)) throw new U(R(u.label) + " is in " + R(S.label) + " now. Include " + R(S.label) + ", or move the card first.", "refused", S.id, u.id);
      return u.allowedLaneIds = I.map((M) => M.id), A(ne(i, n, u.laneId, u.id), R(u.label) + " can now go only in " + jt(I.map((M) => R(M.label))) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "set_weighing": {
      if (t.off) {
        if (t.for !== void 0 || t.against !== void 0) throw new U("Either name the two columns to weigh, or stop weighing: not both.", "invalid_edit");
        return i.weigh ? (Ai(i), A(ne(i, n), "The board counts cards again: it no longer weighs one column against another.")) : A(i, "This board does not weigh its columns.", {}, !1);
      }
      if (t.for === void 0 || t.against === void 0) throw new U("Name the two columns to weigh, for example “Weigh Pros against Cons”.", "invalid_edit");
      const u = g(t.for), I = g(t.against);
      if (u === I) throw new U("Weigh two different columns against each other.", "refused", u.id);
      return i.weigh?.for === u.id && i.weigh.against === I.id ? A(i, R(u.label) + " is already weighed against " + R(I.label) + ".", { laneId: u.id }, !1) : (i.weigh = { for: u.id, against: I.id }, A(ne(i, n, u.id), "Weighing " + R(u.label) + " against " + R(I.label) + ": each card counts its weight (1 if it has none).", { laneId: u.id }));
    }
    case "set_card_points": {
      const u = y(t.card);
      if (n === "lanes") {
        if (!i.weigh) throw new U(Y.notPoints, "not_on_this_board", u.laneId, u.id);
        if (!Number.isInteger(t.points) || t.points < 1 || t.points > Pn) throw new U("A card weighs from 1 to " + Pn + ".", "refused", u.laneId, u.id);
        const I = Cs(u) === t.points && u.points !== void 0;
        return u.points = t.points, A(ne(i, n, u.laneId, u.id), R(u.label) + " now weighs " + t.points + ".", { laneId: u.laneId, cardId: u.id }, !I);
      }
      if (!Number.isInteger(t.points) || t.points < 1 || t.points > 24) throw new U("A feature takes from 1 to 24 points.", "refused", u.laneId, u.id);
      return u.points = t.points, A(ne(i, n, u.laneId, u.id), R(u.label) + " now takes " + t.points + (t.points === 1 ? " point." : " points."), { laneId: u.laneId, cardId: u.id });
    }
    case "set_card_dependencies": {
      const u = y(t.card), I = [...new Set(t.dependsOn.map((M) => y(M)))], S = { laneId: u.laneId, cardId: u.id };
      if (t.mode === "remove") {
        const M = I.filter((N) => u.dependsOn?.includes(N.id));
        if (!M.length) throw new U(R(u.label) + " does not depend on " + jt(I.map((N) => R(N.label))) + ".", "refused", u.laneId, u.id);
        return u.dependsOn = u.dependsOn.filter((N) => !M.some((F) => F.id === N)), u.dependsOn.length || delete u.dependsOn, A(ne(i, n, u.laneId, u.id), R(u.label) + " no longer depends on " + jt(M.map((N) => R(N.label))) + ".", S);
      }
      if (!I.length) {
        if (t.mode === "add") throw new U("Name the features " + R(u.label) + " depends on.", "refused", u.laneId, u.id);
        return delete u.dependsOn, A(ne(i, n, u.laneId, u.id), R(u.label) + " no longer depends on anything.", S);
      }
      if (I.includes(u)) throw new U("A feature can’t depend on itself.", "refused", u.laneId, u.id);
      return u.dependsOn = [.../* @__PURE__ */ new Set([...t.mode === "add" ? u.dependsOn ?? [] : [], ...I.map((M) => M.id)])], A(ne(i, n, u.laneId, u.id), R(u.label) + " now depends on " + jt(I.map((M) => R(M.label))) + ".", S);
    }
    case "set_outcome": {
      const u = y(t.card), I = g(t.lane), S = i.signals ?? (i.signals = []), M = t.label, N = M === void 0 ? S.filter((B) => B.cardId === u.id && B.laneId === I.id) : S.filter((B) => B.cardId === u.id && B.label.toLowerCase() === M.toLowerCase());
      if (M !== void 0 && N.length > 1) throw new U("Two outcomes on this card have that name.", "refused", I.id, u.id);
      if (!N.length && S.length >= 24) throw new U("A workshop can have up to 24 outcomes. Remove one first.", "refused", I.id, u.id);
      let F = 1;
      for (; S.some((B) => B.id === "signal-" + F); ) F++;
      const _ = { label: M ?? N[0]?.label ?? (u.label + " in " + I.label).slice(0, 80).trim(), cardId: u.id, laneId: I.id, whenPresent: t.whenPresent, whenAbsent: t.whenAbsent };
      return N.length ? Object.assign(N[0], _) : S.push({ id: "signal-" + F, ..._ }), A(ne(i, n, I.id, u.id), "When " + R(u.label) + " is in " + R(I.label) + " the workshop says " + R(t.whenPresent) + ". Otherwise it says " + R(t.whenAbsent) + ".", { laneId: I.id, cardId: u.id });
    }
    case "remove_outcome": {
      const u = y(t.card), I = (i.signals ?? []).filter((S) => S.cardId === u.id);
      if (t.outcome === void 0) {
        if (!I.length) throw new U(R(u.label) + " has no outcome to remove.", "refused", u.laneId, u.id);
        eo(i, (S) => S.cardId === u.id);
      } else {
        const S = w(I, sr(I, "outcomes?", "outcome"), t.outcome, "outcome", u.laneId);
        eo(i, (M) => M.id === S.id);
      }
      return A(ne(i, n, u.laneId, u.id), "Removed the outcome from " + R(u.label) + ".", { laneId: u.laneId, cardId: u.id });
    }
    case "set_presentation_order": {
      const u = t.lanes.map((I) => g(I));
      if (u.length !== i.lanes.length || new Set(u).size !== i.lanes.length) throw new U("Include each scene once in the presentation order.", "refused");
      return i.presentationOrder = u.map((I) => I.id), A(ne(i, n), $(u));
    }
    case "present_lane": {
      if (t.before !== void 0 && t.after !== void 0) throw new U("Say before or after, not both.", "invalid_edit");
      const u = g(t.lane), I = t.before ?? t.after, S = I === void 0 ? void 0 : g(I);
      if (S && S.id === u.id) throw new U("Choose two different scenes.", "refused", u.id);
      const M = zr(i).filter((N) => N.id !== u.id);
      return M.splice(S ? M.findIndex((N) => N.id === S.id) + (t.after !== void 0 ? 1 : 0) : 0, 0, u), i.presentationOrder = M.map((N) => N.id), A(ne(i, n, u.id), $(M), { laneId: u.id });
    }
    case "add_station": {
      const u = g(t.from);
      let I;
      try {
        I = ts(i, u.id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (M) {
        throw new U(M.message, "refused", u.id);
      }
      const S = I.lanes[I.lanes.length - 1];
      return A(I, "Added a path from " + R(u.label) + " to " + R(S.label) + ".", { laneId: S.id });
    }
    case "insert_station": {
      const u = g(t.before), I = t.from === void 0 ? void 0 : g(t.from), S = I ? [I] : i.lanes.filter((F) => F.station.next.includes(u.id));
      if (I && !I.station.next.includes(u.id))
        throw new U("There is no path from " + R(I.label) + " to " + R(u.label) + ". Try “Add " + t.label + " after " + I.label + "”.", "refused", I.id);
      if (!S.length) throw new U("Nothing leads to " + R(u.label) + " yet. Try “Add " + t.label + " after " + u.label + "”.", "refused", u.id);
      let M;
      try {
        M = ts(i, S[0].id, { label: t.label, outcome: t.outcome ?? t.label });
      } catch (F) {
        throw new U(F.message, "refused", u.id);
      }
      const N = M.lanes[M.lanes.length - 1];
      for (const F of M.lanes)
        S.some((W) => W.id === F.id) && (F.station.next = [...new Set(F.station.next.map((W) => W === u.id ? N.id : W))]);
      return N.station.next = [u.id], A(ne(M, n, N.id), "Added " + R(N.label) + " before " + R(u.label) + ".", { laneId: N.id });
    }
    case "connect_stations": {
      const u = g(t.from), I = g(t.to);
      if (u.id === I.id) throw new U("Connect two different steps.", "refused", u.id);
      return u.station.next.includes(I.id) ? A(i, R(u.label) + " already leads to " + R(I.label) + ".", { laneId: u.id }, !1) : (u.station.next.push(I.id), A(ne(i, n, u.id), "Connected " + R(u.label) + " to " + R(I.label) + ".", { laneId: u.id }));
    }
    case "disconnect_stations": {
      const u = g(t.from), I = g(t.to);
      if (!u.station.next.includes(I.id)) throw new U("There is no path between " + R(u.label) + " and " + R(I.label) + ".", "refused", u.id);
      return u.station.next = u.station.next.filter((S) => S !== I.id), A(ne(i, n, u.id), "Removed the path from " + R(u.label) + " to " + R(I.label) + ".", { laneId: u.id });
    }
    case "set_station_outcome": {
      const u = g(t.station);
      return u.station.outcome = t.outcome, A(ne(i, n, u.id), "Changed what happens at " + R(u.label) + ".", { laneId: u.id });
    }
    case "set_station_position": {
      const u = g(t.station);
      return Object.assign(u.station, { column: t.column, row: t.row }), A(ne(i, n, u.id), "Moved " + R(u.label) + " to column " + (t.column + 1) + ", row " + (t.row + 1) + ".", { laneId: u.id });
    }
    case "set_station_image": {
      const u = g(t.station);
      return t.image === null ? (delete u.station.image, A(ne(i, n, u.id), "Removed the image at " + R(u.label) + ".", { laneId: u.id })) : (u.station.image = { src: t.image.src, alt: t.image.alt }, A(ne(i, n, u.id), "Updated the image at " + R(u.label) + ".", { laneId: u.id }));
    }
    case "set_station_image_alt": {
      const u = g(t.station);
      if (!u.station.image) throw new U("Add a station image before changing its description.", "refused", u.id);
      return u.station.image.alt = t.alt, A(ne(i, n, u.id), "Updated the image description at " + R(u.label) + ".", { laneId: u.id });
    }
    case "connect_cards":
    case "connect_note": {
      const u = y(t.card);
      let I = u.id, S, M;
      if (t.kind === "connect_cards") {
        const B = y(t.to, u.laneId);
        if (B.id === u.id) throw new U("A line joins two different cards.", "refused", u.laneId, u.id);
        S = B.id, M = R(B.label);
      } else {
        const B = t.note.trim();
        if (i.cards.some((te) => te.id === B) || i.lanes.some((te) => te.id === B))
          throw new U("That id is a card or a lane of the workshop. Use connect_cards for two cards.", "refused", u.laneId, u.id);
        S = B, M = "the note " + B, t.direction === "from_note" && ([I, S] = [S, I]);
      }
      const N = ta(i, I, S, t.label ? { label: t.label } : {}), F = Ln(i, N);
      if (F) throw new U(F, "refused", u.laneId, u.id);
      const W = ao(i, N), _ = I === u.id;
      return A(
        W,
        _ ? "Drew a line from " + R(u.label) + " to " + M + "." : "Drew a line from " + M + " to " + R(u.label) + ".",
        { laneId: u.laneId, cardId: u.id }
      );
    }
    case "disconnect_cards":
    case "disconnect_note": {
      const u = y(t.card), I = t.kind === "disconnect_cards" ? y(t.to, u.laneId).id : t.note.trim(), S = t.kind === "disconnect_cards" ? R(i.cards.find((F) => F.id === I).label) : "the note " + I, M = (F) => F.parentId === u.id && F.childId === I || F.parentId === I && F.childId === u.id, N = i.lines ?? [];
      return N.some(M) ? (i.lines = N.filter((F) => !M(F)), A(ne(i, n, u.laneId, u.id), "Took away the line between " + R(u.label) + " and " + S + ".", { laneId: u.laneId, cardId: u.id })) : A(e, R(u.label) + " and " + S + " are not joined by a line.", { laneId: u.laneId, cardId: u.id }, !1);
    }
  }
  throw new U("This workshop does not take " + t.kind + ".", "not_on_this_board");
  function T(u, I, S = !1) {
    const M = { laneId: I.id, cardId: u.id };
    if (u.laneId === I.id)
      return A(e, R(u.label) + " is already " + (s ? "at " : "in ") + R(I.label) + ".", M, !1);
    const N = Ot(e, u.id, I.id);
    if (!N) {
      const F = ut(e, u.id, I.id) ?? "That move is not available.", W = qn(e, u.id, I.id, { by: o?.by ?? "an agent", at: o?.at ?? (/* @__PURE__ */ new Date()).toISOString() });
      if (S && W) return A(ne(W, n, I.id, u.id), "Moved " + R(u.label) + " to " + R(I.label) + " anyway. " + F, M);
      const _ = new U(F, "refused", I.id, u.id);
      throw W && (_.overridable = !0), _;
    }
    return A(ne(N, n, I.id, u.id), "Moved " + R(u.label) + " to " + R(I.label) + ".", M);
  }
}
function Ii(e, t, n) {
  const r = ["duration", "lag", "waitsOn", "amount", "band"].find((o) => e[o] !== void 0 && !(t === "launch-plan" || t === "hiring-plan" ? o !== "amount" && (o !== "band" || t === "hiring-plan") : (t === "pipeline" || t === "budget") && o === "amount"));
  if (r) throw new U(r === "amount" ? Y.notAmounts : Y.notTasks, "not_on_this_board", n);
}
function eo(e, t) {
  e.signals && (e.signals = e.signals.filter((n) => !t(n)), e.signals.length || delete e.signals);
}
function Ke(e, t, n = {}) {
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
    const C = y?.kind, A = dr.find((N) => N.kind === C);
    if (!y || typeof y != "object" || !A)
      return r({
        index: g,
        kind: typeof C == "string" ? C : null,
        code: "invalid_edit",
        reason: "There is no edit called " + R(String(C)) + ". The edits are " + jt(dr.map((N) => N.kind)) + "."
      });
    const O = wl(y, A);
    if (O) return r({ index: g, kind: A.kind, code: "invalid_edit", reason: O });
    const $ = ho(o);
    if (!A.boards.includes($))
      return r({ index: g, kind: A.kind, code: "not_on_this_board", reason: A.refusals[$] ?? "This workshop does not take " + A.kind + "." });
    const T = (y.kind === "move_card" || y.kind === "set_task" || y.kind === "nest_card" || y.kind === "place_tile") && y.override !== !0, u = (N, F) => {
      if (!T || N !== "refused") return { reason: F };
      const W = Ke(o, [{ ...y, override: !0 }], n);
      return "refused" in W ? { reason: F } : { reason: W.report.overrides?.[0]?.sentence ?? F, overridable: !0 };
    };
    let I;
    try {
      I = gl(o, y, $, n.selection, l);
    } catch (N) {
      if (!(N instanceof U)) throw N;
      const F = N.overridable ? { reason: N.reason, overridable: !0 } : u(N.code, N.reason);
      return r({
        index: g,
        kind: A.kind,
        ...F,
        code: N.code,
        laneId: N.laneId,
        ...N.cardId && { cardId: N.cardId },
        ...N.candidates && { candidates: N.candidates },
        ...N.limits && { limits: N.limits }
      });
    }
    const S = o.behaviour && !fl(A.kind) && A.kind !== "set_appearance" ? je().check(o, I.board) : null;
    if (S && "refused" in S)
      return r({ index: g, kind: A.kind, ...u("refused", S.refused.sentence), code: "refused", laneId: S.refused.laneId, cardId: S.refused.cardId });
    const M = bl(o, I.board);
    if (M) return r({ index: g, kind: A.kind, reason: M, code: "not_on_this_board", laneId: I.laneId ?? null });
    if (y.override === !0)
      for (const N of I.board.cards)
        N.override && Vc(o, N) && c.push({ index: g, cardId: N.id, laneId: N.laneId, fromLaneId: N.override.from, sentence: N.override.sentence });
    o = I.board, s.push({
      index: g,
      kind: A.kind,
      said: I.said,
      changed: I.changed ?? !0,
      ...I.laneId && { laneId: I.laneId },
      ...I.cardId && { cardId: I.cardId }
    });
  }
  const h = new Map(i.cards.map((g) => [g.id, g.laneId])), w = o.cards.flatMap((g) => {
    const y = h.get(g.id);
    return y === void 0 || y === g.laneId ? [] : [{ cardId: g.id, fromLaneId: y, toLaneId: g.laneId }];
  });
  return { workshop: o, report: { edits: s, movedCards: w, ...c.length && { overrides: c } } };
}
function yl(e, t) {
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
    const i = Fe(n).fixed?.(e, t);
    if (i) return i;
    const s = e.lanes.find((c) => {
      const l = t.lanes.find((h) => h.id === c.id);
      return c.floor !== l.floor || c.cap !== l.cap || c.capacity !== l.capacity;
    });
    if (s) return `${s.label} keeps its floor and cap. Move money between teams instead.`;
  }
  return n === "launch-plan" && e.lanes.some((r) => r.capacity !== t.lanes.find((o) => o.id === r.id).capacity) ? Y.launchLanes : n && Fe(n).fixed?.(e, t) || null;
}
const kl = {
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
function bl(e, t) {
  const n = ie(e), r = ho(n);
  let o;
  try {
    o = ie(t);
  } catch (l) {
    return po(l instanceof Error ? l.message : String(l), r);
  }
  const i = ho(o), s = (l, h) => l.lanes.length === h.lanes.length && l.lanes.every((w) => h.lanes.some((g) => g.id === w.id)), c = (l, h) => l.lanes.every((w, g) => h.lanes[g]?.id === w.id);
  if ((r === "customer-interviews" || r === "experiment-budget") && i !== r)
    return s(n, o) ? Y.keepsCards : Y.keepsLanes;
  if ((r === "customer-interviews" || r === "experiment-budget") && !c(n, o)) return Y.keepsOrder;
  if (ue(n) && i === r && r !== "grid" && !(s(n, o) && c(n, o))) return cr[r];
  if (ue(n) && i === r) {
    const l = yl(n, o);
    if (l) return l;
  }
  if (r === "release-plan" && i === "release-plan") {
    if (!s(n, o)) return Y.releaseLanes;
    if (!c(n, o)) return Y.releaseOrder;
    if (o.cards.some((l) => !n.cards.some((h) => h.id === l.id))) return Y.releaseCards;
  }
  return r !== i ? "This board is a " + kl[r] + ", and it stays one. Put another kind of workshop on a board of its own." : n.behaviour || o.behaviour ? je().replacement(n, o) : null;
}
const vl = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function zd(e, t) {
  return e.scale === "log" ? (Math.log10(t) - Math.log10(e.min)) / (Math.log10(e.max) - Math.log10(e.min)) : (t - e.min) / (e.max - e.min);
}
function Wd(e, t) {
  const n = Math.min(1, Math.max(0, t));
  return e.scale === "log" ? 10 ** (Math.log10(e.min) + n * (Math.log10(e.max) - Math.log10(e.min))) : e.min + n * (e.max - e.min);
}
function Dd(e, t, n) {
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
function Si(e) {
  const t = Math.abs(e), n = (r, o) => Number(r.toPrecision(3)) + o;
  return t >= 1e12 ? n(e / 1e12, " trillion") : t >= 1e9 ? n(e / 1e9, " billion") : t >= 1e6 ? n(e / 1e6, " million") : t >= 1e4 ? Math.round(e).toLocaleString("en-US") : String(Number(e.toPrecision(4)));
}
function Bd(e, t) {
  if (e.unit === "year") return String(Math.round(t));
  if (e.unit === "month") {
    const n = Math.round(t);
    return vl[(n % 12 + 12) % 12] + " " + Math.floor(n / 12);
  }
  return e.unit === "day" ? new Date(Math.round(t) * 864e5).toISOString().slice(0, 10) : e.unit === "percent" || e.format === "percent" ? (t > 0 && e.min < 0 ? "+" : "") + Number(t.toPrecision(4)) + "%" : e.format === "money" ? (t < 0 ? "-" : "") + (e.currency ?? "$") + Si(Math.abs(t)) : Si(t);
}
function ms(e, t, n) {
  return e.scale === "log" ? Math.abs(Math.log10(t) - Math.log10(n)) : Math.abs(t - n);
}
const xl = ["single", "multi", "truefalse", "order", "match", "sort"], Al = ["place", "estimate", "rank", "tree", "slot"], ws = ["connect", "quadrant", "spot", "band", "route"], Nn = (e) => xl.includes(e), gs = (e) => Al.includes(e), Il = ["placements", "values", "ranges", "order", "parents", "edges", "points", "flags", "route"], Se = Object.freeze({ questions: 12, prompt: 300, explain: 300, label: 60, matchCards: 6, sortCards: 8, columns: 5 }), Sl = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/, P = (e) => {
  throw new Error(e);
}, Oe = (e, t) => e && typeof e == "object" && !Array.isArray(e) ? e : P(t), Ge = (e, t) => typeof e == "string" && Sl.test(e) ? e : P(t);
function $n(e, t, n) {
  return typeof e != "string" || !e.trim() || e.trim().length > t ? P(n + " has 1 to " + t + " characters.") : /[\u0000-\u0008\u000b-\u001f\u007f]/.test(e) ? P("Use plain text without control characters.") : e.trim();
}
const ke = (e, t, n) => {
  const r = Object.keys(e).find((o) => !t.includes(o));
  r && P(n + " does not take " + r + ".");
}, Ol = (e) => e + (e % 10 === 1 && e % 100 !== 11 ? "st" : e % 10 === 2 && e % 100 !== 12 ? "nd" : e % 10 === 3 && e % 100 !== 13 ? "rd" : "th");
function Cl(e, t, n) {
  const r = Oe(e, "A knowledge check’s questions are an object.");
  ke(r, ["mode", "tray", "questions"], "A knowledge check"), r.mode !== "practice" && r.mode !== "graded" && P("A knowledge check is for practice or graded.");
  const o = Ge(r.tray, "Name the column answer chips start in.");
  t.includes(o) || P("The column answer chips start in is not on the board."), (!Array.isArray(r.questions) || r.questions.length < 1 || r.questions.length > Se.questions) && P("A knowledge check has 1 to " + Se.questions + " questions.");
  const i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), c = r.questions.map((l, h) => {
    const w = Oe(l, "A question is an object.");
    ke(w, ["qid", "prompt", "lanes", "labels", "cards"], "A question");
    const g = Ge(w.qid, "Question IDs are short alphanumeric slugs.");
    s.has(g) && P("Each question has its own ID."), s.add(g);
    const y = $n(w.prompt, Se.prompt, "Question " + (h + 1));
    (!Array.isArray(w.lanes) || w.lanes.length < 1 || w.lanes.length > Se.columns) && P("Question " + (h + 1) + " has 2 to " + Se.columns + " columns to answer in.");
    const C = w.lanes.map((O) => Ge(O, "Name a question’s columns by their IDs."));
    new Set(C).size !== C.length && P("Question " + (h + 1) + " names each column once."), C.some((O) => !t.includes(O)) && P("Question " + (h + 1) + " names a column that is not on the board."), C.includes(o) && P("Answer chips start in " + o + ", so it is not a choice.");
    const A = { qid: g, prompt: y, lanes: C, cards: [] };
    return w.labels !== void 0 && ((!Array.isArray(w.labels) || w.labels.length !== C.length) && P("Question " + (h + 1) + " says what each of its columns says, one each."), A.labels = w.labels.map((O) => $n(O, Se.label, "A choice"))), (!Array.isArray(w.cards) || w.cards.length < 1 || w.cards.length > Se.sortCards) && P("Question " + (h + 1) + " has 1 to " + Se.sortCards + " answer chips."), A.cards = w.cards.map((O) => {
      const $ = Ge(O, "Name a question’s answer chips by their IDs.");
      return n.includes($) || P("Question " + (h + 1) + " names an answer chip that is not on the board."), i.has($) && P("Each answer chip answers one question."), i.add($), $;
    }), A;
  });
  return { mode: r.mode, tray: o, questions: c };
}
function Fd(e, t) {
  if ((Array.isArray(e) ? e.map((s) => s && typeof s == "object" ? s.type : void 0) : []).some((s) => typeof s == "string" && !Nn(s) && (gs(s) || ws.includes(s))))
    return El(e, t);
  const r = t.quiz ?? P("Make the board a knowledge check first: it needs its questions.");
  (!Array.isArray(e) || e.length < 1 || e.length > Se.questions) && P("An answer rule grades 1 to " + Se.questions + " questions.");
  const o = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  return e.map((s) => {
    const c = Oe(s, "A question is an object.");
    ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs"].some(($) => $ in c) && P("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), ke(c, ["qid", "type", "keyRef", "explain"], "A question");
    const l = Ge(c.qid, "Question IDs are short alphanumeric slugs.");
    o.has(l) && P("The answer rule grades each question once."), o.add(l);
    const h = r.questions.find(($) => $.qid === l) ?? P("There is no question " + l + " on this board."), w = r.questions.indexOf(h) + 1;
    Nn(c.type) || P("A question is single, multi, truefalse, order, match or sort, or place, estimate, rank, tree or slot.");
    const g = c.type, y = h.cards.length, C = h.lanes.length;
    C < 2 && P("Question " + w + " has 2 to " + Se.columns + " columns to answer in."), (g === "single" || g === "truefalse") && y !== 1 && P("Question " + w + " takes one answer, so it has one answer chip."), g === "truefalse" && C !== 2 && P("Question " + w + " is true or false, so it has two columns."), (g === "multi" || g === "order") && y !== C && P("Question " + w + " has one answer chip for each of its " + C + " columns."), g === "match" && y > Se.matchCards && P("Question " + w + " matches 1 to " + Se.matchCards + " chips."), g === "sort" && (y < 2 || y > Se.sortCards) && P("Question " + w + " sorts 2 to " + Se.sortCards + " chips into its columns."), g !== "sort" && g !== "single" && g !== "multi" && C > 4 && P("Question " + w + " has 2 to 4 columns to answer in.");
    const A = Ge(c.keyRef, "Name where a question’s answer is kept with a short slug.");
    i.has(A) && P("Each question keeps its answer under its own name."), i.add(A);
    const O = { qid: l, type: g, keyRef: A };
    return c.explain !== void 0 && (O.explain = $n(c.explain, Se.explain, "An explanation")), O;
  });
}
function ys(e, t, n) {
  const r = Oe(n, "An answer is an object."), o = (l) => typeof l == "string" && e.lanes.includes(l) ? l : P("An answer names one of the question’s own columns."), i = (l) => typeof l == "string" && e.cards.includes(l) ? l : P("An answer names the question’s own answer chips.");
  if (t === "single" || t === "truefalse")
    return ke(r, ["lane"], "This answer"), { lane: o(r.lane) };
  if (t === "multi") {
    ke(r, ["lanes"], "This answer"), (!Array.isArray(r.lanes) || r.lanes.length < 1 || r.lanes.length > e.lanes.length) && P("A choose-all answer names 1 to " + e.lanes.length + " columns.");
    const l = r.lanes.map(o);
    return new Set(l).size !== l.length && P("Name each column once."), { lanes: l };
  }
  if (t === "order") {
    ke(r, ["order"], "This answer"), (!Array.isArray(r.order) || r.order.length !== e.cards.length) && P("An order answer lists every chip once, first to last.");
    const l = r.order.map(i);
    return new Set(l).size !== l.length && P("An order answer lists every chip once, first to last."), { order: l };
  }
  if (t === "sort") {
    ke(r, ["lanes"], "This answer");
    const l = Oe(r.lanes, "A sort answer puts every chip in one of the question’s columns.");
    Object.keys(l).length !== e.cards.length && P("A sort answer puts every chip in one of the question’s columns.");
    const h = {};
    for (const [w, g] of Object.entries(l)) h[i(w)] = o(g);
    return { lanes: h };
  }
  ke(r, ["pairs"], "This answer");
  const s = Oe(r.pairs, "A match answer pairs every chip with a column.");
  Object.keys(s).length !== e.cards.length && P("A match answer pairs every chip with a column.");
  const c = {};
  for (const [l, h] of Object.entries(s)) c[i(l)] = o(h);
  return { pairs: c };
}
function zn(e) {
  return e.behaviour?.rules.find((n) => n.kind === "answer") ?? null;
}
function Hd(e, t) {
  const n = Oe(t, "The answers are an object, by keyRef."), r = zn(e) ?? P("This board is not a knowledge check: it has no answer rule."), o = {};
  for (const [i, s] of Object.entries(n)) {
    const c = r.questions.find((h) => h.keyRef === i) ?? P("No question on this board keeps its answer under " + i + ".");
    if (!Nn(c.type)) {
      o[i] = bs(e, c, s);
      continue;
    }
    const l = e.quiz.questions.find((h) => h.qid === c.qid);
    o[i] = ys(l, c.type, s);
  }
  return o;
}
function $r(e, t) {
  const n = e.quiz ?? P("This board is not a knowledge check.");
  (!Array.isArray(t) || t.length > 24) && P("Send up to 24 placements.");
  const r = /* @__PURE__ */ new Set();
  return t.map((o) => {
    const i = Oe(o, "A placement is an object.");
    ke(i, ["cardId", "laneId", "index"], "A placement");
    const s = Ge(i.cardId, "A placement names a chip by its ID."), c = Ge(i.laneId, "A placement names a column by its ID."), l = n.questions.find((w) => w.cards.includes(s)) ?? P("That chip is not an answer on this board.");
    r.has(s) && P("Place each chip once."), r.add(s), c !== n.tray && !l.lanes.includes(c) && P("That chip answers question " + (n.questions.indexOf(l) + 1) + ": put it in one of its columns.");
    const h = i.index === void 0 ? 0 : i.index;
    return (typeof h != "number" || !Number.isInteger(h) || h < 0 || h > 24) && P("A placement’s place is a whole number from 0 to 24."), { cardId: s, laneId: c, index: h };
  });
}
function Gd(e, t) {
  const n = $r(e, t), r = new Map(n.map((l) => [l.cardId, l])), o = e.cards.map((l) => r.has(l.id) ? { ...l, laneId: r.get(l.id).laneId } : { ...l }), i = (l, h) => r.has(l.id) ? r.get(l.id).index : 25 + h, s = o.map((l, h) => ({ card: l, i: h, r: i(l, h) })), c = e.lanes.flatMap((l) => s.filter((h) => h.card.laneId === l.id).sort((h, w) => h.r - w.r || h.i - w.i).map((h) => h.card));
  return { ...e, cards: c };
}
function Ud(e, t) {
  const n = e.quiz ?? P("This board is not a knowledge check."), r = n.questions.find((h) => h.qid === t) ?? P("There is no question " + t + " on this board."), o = /* @__PURE__ */ new Set([n.tray, ...r.lanes]), i = e.lanes.filter((h) => o.has(h.id)).map((h) => {
    const w = r.lanes.indexOf(h.id);
    return w >= 0 && r.labels ? { ...h, label: r.labels[w] } : { ...h };
  }), s = new Set(r.cards), c = zn(e), l = e.behaviour && c ? { ...e.behaviour, rules: e.behaviour.rules.map((h) => h.id === c.id ? { ...h, questions: c.questions.filter((w) => w.qid === t) } : h) } : e.behaviour;
  return {
    ...e,
    title: r.prompt.slice(0, 120),
    lanes: i,
    cards: e.cards.filter((h) => s.has(h.id)).map((h) => ({ ...h })),
    quiz: { ...n, questions: [{ ...r }] },
    ...l && { behaviour: l }
  };
}
const Je = (e, t, n = t + "s") => e + " " + (e === 1 ? t : n);
function Qd(e, t, n) {
  return $l(e, { t: "placements", placements: t }, n);
}
function Ml(e, t, n) {
  const r = e.quiz ?? P("This board is not a knowledge check."), o = zn(e) ?? P("This board is not a knowledge check: it has no answer rule."), i = $r(e, t), s = new Map(i.filter((l) => l.laneId !== r.tray).map((l) => [l.cardId, l.laneId])), c = o.questions.map((l) => {
    const h = r.questions.find((S) => S.qid === l.qid), w = r.questions.indexOf(h) + 1, g = n[l.keyRef] ?? P("Question " + w + " has no answer kept yet. Ask an editor to set it.");
    Nn(l.type) || P("Question " + w + " is answered on its own board, not with chips in columns.");
    const y = ys(h, l.type, g), C = {};
    let A = 0, O = 1, $ = "";
    const T = h.cards.filter((S) => s.has(S));
    if (l.type === "single" || l.type === "truefalse") {
      const S = y.lane;
      for (const M of T) C[M] = s.get(M) === S;
      A = T.length && C[T[0]] ? 1 : 0, T.length || ($ = "No answer yet.");
    } else if (l.type === "multi") {
      const S = new Set(y.lanes), M = new Set(T.map((W) => s.get(W)));
      O = h.lanes.length, A = h.lanes.filter((W) => M.has(W) === S.has(W)).length;
      for (const W of T) C[W] = S.has(s.get(W));
      const N = [...S].filter((W) => !M.has(W)).length, F = [...M].filter((W) => !S.has(W)).length;
      A < O && ($ = [F && Je(F, "choice") + " should not be chosen", N && Je(N, "more choice") + " to choose"].filter(Boolean).join(", ") + ".");
    } else if (l.type === "order") {
      const S = y.order;
      O = S.length, S.forEach((M, N) => {
        s.has(M) && (C[M] = s.get(M) === h.lanes[N], C[M] && (A += 1));
      }), A < O && ($ = Je(A, "chip") + " of " + O + " in the right place.");
    } else if (l.type === "sort") {
      const S = y.lanes;
      O = h.cards.length;
      for (const M of h.cards)
        s.has(M) && (C[M] = s.get(M) === S[M], C[M] && (A += 1));
      A < O && ($ = Je(A, "chip") + " of " + O + " sorted right.");
    } else {
      const S = y.pairs;
      O = h.cards.length;
      for (const M of h.cards)
        s.has(M) && (C[M] = s.get(M) === S[M], C[M] && (A += 1));
      A < O && ($ = Je(A, "match", "matches") + " of " + O + " right.");
    }
    const u = A === O, I = [u ? "Question " + w + ": right." : "Question " + w + ": not quite. " + $, l.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    return { qid: l.qid, type: l.type, correct: u, points: A, max: O, sentence: I, marks: C };
  });
  return { score: c.reduce((l, h) => l + h.points, 0), max: c.reduce((l, h) => l + h.max, 0), perQuestion: c };
}
function Kd(e) {
  return e.score + " of " + e.max;
}
const Oi = Object.freeze({ right: { borderColor: "#2e7d32", borderWidth: 3, icon: "✓" }, wrong: { borderColor: "#c62828", borderWidth: 3, icon: "✗" } });
function Yd(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t.perQuestion) for (const [o, i] of Object.entries(r.marks)) n.set(o, i);
  return {
    ...e,
    cards: e.cards.map((r) => {
      if (!n.has(r.id)) return r;
      const o = n.get(r.id) ? Oi.right : Oi.wrong;
      return { ...r, label: (o.icon + " " + r.label).slice(0, 80), look: { ...r.look, borderColor: o.borderColor, borderWidth: o.borderWidth } };
    })
  };
}
function Jd(e) {
  return "Grades " + Je(e.questions.length, "question") + ". The answers are kept apart from the board.";
}
function Zd(e, t, n) {
  const r = e.quiz;
  if (!r || r.mode !== "practice" || n.to === r.tray) return null;
  const o = r.questions.find((w) => w.cards.includes(n.card.id));
  if (!o) return null;
  const i = r.questions.indexOf(o) + 1, s = o.lanes.indexOf(n.to);
  if (s < 0) return { sentence: "That chip answers question " + i + ". Put it in one of its own columns." };
  const c = o.labels?.[s] ?? e.lanes.find((w) => w.id === n.to)?.label ?? Ol(s + 1), l = zn(e)?.questions.find((w) => w.qid === o.qid), h = t.cards.filter((w) => w.id !== n.card.id && w.laneId === n.to && o.cards.includes(w.id));
  return l && (l.type === "order" || l.type === "single" || l.type === "truefalse") && h.length ? { sentence: c + " already holds an answer to question " + i + "." } : null;
}
const Tl = {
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
function Ll(e, t) {
  return t === "place" ? e.axis?.mode === "place" ? null : "A timeline question is answered on a timeline: a board of kind axis that places chips." : t === "estimate" ? e.axis?.mode === "estimate" ? null : "An estimate is answered on an estimate board: a board of kind axis that takes a number." : t === "tree" ? e.kind === "nest" && e.nest?.layout === "tree" ? null : "A tree question is answered on a nested board drawn as a tree." : t === "slot" ? e.lanes?.some((n) => n.station) ? null : "A flow is answered on a board of stations (its slots)." : (e.cards?.length ?? 0) >= 2 ? null : "A ranking needs 2 or more cards to put in order.";
}
function El(e, t) {
  e.length !== 1 && P("A timeline, estimate, ranking, tree or flow is one question on its own board.");
  const n = Oe(e[0], "A question is an object.");
  ["key", "answer", "answers", "correct", "lane", "lanes", "order", "pairs", "at", "value", "parent", "slot"].some((s) => s in n) && P("A question’s answer is kept apart from the board. Send it as key, and Slatebox keeps it in the answer store."), ke(n, ["qid", "type", "keyRef", "explain"], "A question");
  const r = n.type;
  ws.includes(r) && P(Tl[r] + " is not available yet.");
  const o = Ll(t, r);
  o && P(o);
  const i = { qid: Ge(n.qid, "Question IDs are short alphanumeric slugs."), type: r, keyRef: Ge(n.keyRef, "Name where a question’s answer is kept with a short slug.") };
  return n.explain !== void 0 && (i.explain = $n(n.explain, Se.explain, "An explanation")), [i];
}
const ur = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : P(t), Mn = (e, t, n) => {
  const r = ur(t, n + " is a number.");
  return (r < e.min || r > e.max || e.scale === "log" && r <= 0) && P(n + " is on the axis, from " + e.min + " to " + e.max + "."), r;
}, ks = (e) => new Set((e.cards ?? []).map((t) => t.id));
function Tn(e) {
  const t = new Set(e.behaviour?.rules.filter((n) => n.kind === "locked" && n.on).flatMap((n) => n.cards) ?? []);
  return (e.cards ?? []).map((n) => n.id).filter((n) => !t.has(n));
}
function bs(e, t, n) {
  const r = Oe(n, "An answer is an object."), o = ks(e), i = (w) => typeof w == "string" && o.has(w) ? w : P("An answer names the board’s own cards."), s = (w, g) => {
    const y = Oe(w, "A tolerance says how near counts: full and half.");
    ke(y, g ? ["kind", "full", "half"] : ["full", "half"], "A tolerance");
    const C = ur(y.full, "A tolerance’s full mark is a number."), A = ur(y.half, "A tolerance’s half mark is a number.");
    return (C < 0 || A < C) && P("A tolerance’s half mark is at least its full mark, and neither is below 0."), g && y.kind !== "ratio" && y.kind !== "abs" && P("A tolerance is ratio or abs."), g ? { kind: y.kind, full: C, half: A } : { full: C, half: A };
  };
  if (t.type === "place") {
    const w = e.axis ?? P("A timeline question needs its axis.");
    ke(r, ["at", "tolerance"], "This answer");
    const g = Oe(r.at, "A timeline answer gives each chip its true value."), y = Tn(e);
    Object.keys(g).length !== y.length && P("A timeline answer gives every chip its true value.");
    const C = { at: {} };
    for (const [A, O] of Object.entries(g))
      y.includes(A) || P("A timeline answer names the board’s own chips."), C.at[A] = Mn(w, O, "A chip’s true value");
    return r.tolerance !== void 0 && (C.tolerance = s(r.tolerance, !1)), C;
  }
  if (t.type === "estimate") {
    const w = e.axis ?? P("An estimate needs its axis.");
    ke(r, ["value", "tolerance"], "This answer");
    const g = { value: Mn(w, r.value, "The true number") };
    return r.tolerance !== void 0 && (g.tolerance = s(r.tolerance, !0)), g;
  }
  if (t.type === "rank") {
    ke(r, ["order"], "This answer"), (!Array.isArray(r.order) || r.order.length < 2 || r.order.length > Se.sortCards) && P("A ranking answer lists 2 to " + Se.sortCards + " cards, first to last.");
    const w = r.order.map(i);
    return new Set(w).size !== w.length && P("A ranking answer lists each card once."), { order: w };
  }
  if (t.type === "tree") {
    ke(r, ["parent"], "This answer");
    const w = Oe(r.parent, "A tree answer gives each card its parent.");
    Object.keys(w).length || P("A tree answer gives each card its parent.");
    const g = {};
    for (const [y, C] of Object.entries(w))
      i(y), C === y && P("A card does not sit under itself."), g[y] = C === null ? null : i(C);
    return vs(e, g) && P("A tree answer has no loops: a card is never under its own branch."), { parent: g };
  }
  ke(r, ["slot", "captions"], "This answer");
  const c = Oe(r.slot, "A flow answer gives each slot its card.");
  Object.keys(c).length || P("A flow answer gives each slot its card.");
  const l = {};
  for (const [w, g] of Object.entries(c))
    e.lanes?.some((y) => y.id === w && y.station) || P("A flow answer names the board’s own slots."), l[w] = i(g);
  if (new Set(Object.values(l)).size !== Object.values(l).length && P("A flow answer puts each card in one slot."), r.captions === void 0) return { slot: l };
  const h = {};
  for (const [w, g] of Object.entries(Oe(r.captions, "A slot’s caption is plain words.")))
    w in l || P("A caption names one of the flow’s own slots."), h[w] = $n(g, 160, "A slot’s caption");
  return { slot: l, captions: h };
}
function vs(e, t) {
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
function Nl(e) {
  return e.behaviour?.rules.find((n) => n.kind === "rangeWidth" && n.on) ?? null;
}
function Vd(e, t) {
  if (Array.isArray(t)) return { t: "placements", placements: Ci(e, t) };
  const n = Oe(t, "An answer is an object or a list of placements."), r = n.t;
  Il.includes(r) || P("An answer is placements, values, ranges, order or parents.");
  const o = ks(e), i = (c, l = "An answer") => typeof c == "string" && o.has(c) ? c : P(l + " names the board’s own cards.");
  if (r === "placements")
    return ke(n, ["t", "placements"], "This answer"), { t: r, placements: Ci(e, n.placements) };
  if (r === "values" || r === "ranges") {
    ke(n, ["t", "at"], "This answer");
    const c = e.axis ?? P("This board has no axis to place values on.");
    r === "values" && c.range && P("This estimate takes a range: a low and a high end."), r === "ranges" && (!c.range || c.mode !== "estimate") && P("This board takes values, not ranges.");
    const l = Oe(n.at, "Values are given by card.");
    Object.keys(l).length > 24 && P("Send up to 24 values.");
    const h = new Set(c ? (e.cards ?? []).map((y) => y.id).filter((y) => !Tn(e).includes(y)) : []);
    if (r === "values") {
      const y = {};
      for (const [C, A] of Object.entries(l))
        i(C), h.has(C) && P("That card is fixed on the axis."), y[C] = Mn(c, A, "A value");
      return { t: r, at: y };
    }
    const w = Nl(e), g = {};
    for (const [y, C] of Object.entries(l)) {
      i(y), (!Array.isArray(C) || C.length !== 2) && P("A range is a low and a high end.");
      const A = C, O = Mn(c, A[0], "A range’s low end"), $ = Mn(c, A[1], "A range’s high end");
      O > $ && P("A range’s low end is at most its high end.");
      const T = ms(c, O, $);
      w?.min !== void 0 && T < w.min - 1e-9 && P("This range is narrower than the board allows."), w?.max !== void 0 && T > w.max + 1e-9 && P("This range is wider than the board allows: commit to a narrower band."), g[y] = [O, $];
    }
    return { t: r, at: g };
  }
  if (r === "order") {
    ke(n, ["t", "order"], "This answer"), (!Array.isArray(n.order) || n.order.length < 1 || n.order.length > 24) && P("A ranking lists 1 to 24 cards, first to last.");
    const c = n.order.map((l) => i(l, "A ranking"));
    return new Set(c).size !== c.length && P("A ranking lists each card once."), { t: r, order: c };
  }
  if (r === "parents") {
    ke(n, ["t", "parent"], "This answer");
    const c = Oe(n.parent, "A tree answer gives cards their parents.");
    Object.keys(c).length > 40 && P("Send up to 40 parents.");
    const l = {};
    for (const [h, w] of Object.entries(c))
      i(h, "A tree answer"), w === h && P("A card does not sit under itself."), l[h] = w === null ? null : i(w, "A tree answer");
    return vs(e, l) && P("A card can’t sit under its own branch."), { t: r, parent: l };
  }
  return P({ edges: "Connecting cards", points: "Placing cards on a 2 by 2", flags: "Flagging a picture", route: "Choosing a path" }[r] + " is not answered on a board yet.");
}
function Ci(e, t) {
  if (e.quiz) return $r(e, t);
  e.lanes.some((r) => r.station) || P("This board is not answered with placements."), (!Array.isArray(t) || t.length > 24) && P("Send up to 24 placements.");
  const n = /* @__PURE__ */ new Set();
  return t.map((r) => {
    const o = Oe(r, "A placement is an object.");
    ke(o, ["cardId", "laneId", "index"], "A placement");
    const i = Ge(o.cardId, "A placement names a card by its ID."), s = Ge(o.laneId, "A placement names a slot by its ID.");
    e.cards.some((l) => l.id === i) || P("That card is not on this board."), e.lanes.some((l) => l.id === s) || P("That slot is not on this board."), n.has(i) && P("Place each card once."), n.add(i);
    const c = o.index === void 0 ? 0 : o.index;
    return (typeof c != "number" || !Number.isInteger(c) || c < 0 || c > 24) && P("A placement’s place is a whole number from 0 to 24."), { cardId: i, laneId: s, index: c };
  });
}
const Yo = (e) => Math.round(e * 1e3) / 1e3, Mi = { place: ["values"], estimate: ["values", "ranges"], rank: ["order"], tree: ["parents"], slot: ["placements"] };
function $l(e, t, n) {
  const r = Array.isArray(t) ? { t: "placements", placements: t } : t, o = zn(e) ?? P("This board is not a knowledge check: it has no answer rule.");
  if (r.t === "placements" && e.quiz && o.questions.every((s) => Nn(s.type))) return Ml(e, r.placements, n);
  const i = o.questions.map((s, c) => {
    const l = c + 1;
    gs(s.type) || P("Question " + l + " is answered with chips in columns.");
    const h = s.type;
    Mi[h].includes(r.t) || P("Question " + l + " takes " + Mi[h].join(" or ") + ", not " + r.t + ".");
    const w = n[s.keyRef] ?? P("Question " + l + " has no answer kept yet. Ask an editor to set it."), g = bs(e, s, w), y = h === "place" ? Pl(e, r, g) : h === "estimate" ? ql(e, r, g) : h === "rank" ? zl(r, g) : h === "tree" ? Wl(e, r, g) : Dl(r, g), C = y.points >= y.max - 1e-9, O = [C ? "Question " + l + ": right." : y.points > 0 ? "Question " + l + ": close." : "Question " + l + ": not quite.", y.note, s.explain ?? ""].filter(Boolean).join(" ").replace(/\s+/g, " ").trim(), $ = { qid: s.qid, type: h, correct: C, points: Yo(y.points), max: y.max, sentence: O, marks: y.marks, partial: y.max ? Yo(y.points / y.max) : 0 };
    return y.truth && ($.truth = y.truth), $;
  });
  return { score: Yo(i.reduce((s, c) => s + c.points, 0)), max: i.reduce((s, c) => s + c.max, 0), perQuestion: i };
}
function Pl(e, t, n) {
  const r = e.axis, o = n.tolerance ?? { full: 0, half: 1 }, i = {}, s = {};
  let c = 0, l = 0, h = 0;
  const w = Object.keys(n.at);
  for (const C of w) {
    if (!(C in t.at)) {
      s[C] = "off";
      continue;
    }
    const A = ms(r, t.at[C], n.at[C]);
    s[C] = A <= o.full + 1e-9 ? "full" : A <= o.half + 1e-9 ? "half" : "off", i[C] = s[C] === "full", s[C] === "full" ? (c += 1, l++) : s[C] === "half" && (c += 0.5, h++);
  }
  const g = w.filter((C) => C in t.at).length, y = l === w.length ? "" : (g < w.length ? Je(w.length - g, "chip") + " not placed yet. " : "") + Je(l, "chip") + " of " + w.length + " on the spot" + (h ? ", " + h + " close" : "") + ".";
  return { points: c, max: w.length, note: y, marks: i, truth: { t: "values", at: { ...n.at }, close: s } };
}
function Rl(e, t, n, r) {
  return t === "abs" ? Math.abs(n - r) : e.scale === "log" ? Math.max(n / r, r / n) - 1 : r === 0 ? Math.abs(n) : Math.abs(n - r) / Math.abs(r);
}
function _l(e, t, n, r, o) {
  return t === "abs" ? r - n : e.scale === "log" ? r / n - 1 : o === 0 ? r - n : (r - n) / Math.abs(o);
}
function ql(e, t, n) {
  const r = e.axis, o = r.max - r.min, i = n.tolerance ?? (r.scale === "log" ? { kind: "ratio", full: 0.25, half: 1 } : { kind: "abs", full: o * 0.02, half: o * 0.1 }), s = Object.keys(t.at), c = s[0] ?? "guess";
  s.length > 1 && P("An estimate takes one answer.");
  const l = {};
  let h = 0, w = "", g = "off";
  if (!s.length) w = "No estimate yet.";
  else if (t.t === "values") {
    const y = t.at[c], C = Rl(r, i.kind, y, n.value);
    g = C <= i.full + 1e-9 ? "full" : C <= i.half + 1e-9 ? "half" : "off", h = g === "full" ? 1 : g === "half" ? 0.5 : 0, w = g === "full" ? "Spot on." : g === "half" ? "Near, a little " + (y > n.value ? "high" : "low") + "." : "Your estimate was too " + (y > n.value ? "high" : "low") + ".", l[c] = g === "full";
  } else {
    const [y, C] = t.at[c], A = y <= n.value + 1e-9 && n.value <= C + 1e-9, O = _l(r, i.kind, y, C, n.value), $ = O <= i.full + 1e-9, T = i.kind === "ratio" && r.scale === "log" ? (1 + i.half) ** 2 - 1 : 2 * i.half, u = O <= T + 1e-9;
    g = A ? $ ? "full" : u ? "half" : "off" : "off", h = g === "full" ? 1 : g === "half" ? 0.5 : 0, w = A ? $ ? "Your range held the answer, and it was narrow: well calibrated." : u ? "Your range held the answer. Narrower next time?" : "Your range held the answer, but it was too wide to count. Commit to a narrower band." : "The answer was outside your range. Widen it when you are unsure.", l[c] = g === "full";
  }
  return { points: h, max: 1, note: w, marks: l, truth: { t: "values", at: { [c]: n.value }, close: { [c]: g } } };
}
function jl(e, t) {
  const n = new Map(e.map((o, i) => [o, i]));
  let r = 0;
  for (let o = 0; o < t.length; o++) for (let i = o + 1; i < t.length; i++) {
    const s = n.get(t[o]), c = n.get(t[i]);
    (s === void 0 || c === void 0 || s > c) && r++;
  }
  return r;
}
function zl(e, t) {
  const n = t.order.length, r = n * (n - 1) / 2, o = jl(e.order, t.order), i = r ? n * (1 - o / r) : n, s = e.order.filter((h) => t.order.includes(h)), c = {};
  s.forEach((h, w) => {
    c[h] = t.order[w] === h;
  });
  const l = o === 0 ? "" : Je(o, "pair") + " of " + r + " the other way round.";
  return { points: i, max: n, note: l, marks: c, truth: { t: "order", order: [...t.order] } };
}
function Wl(e, t, n) {
  const r = (y) => y ? e.cards.find((C) => C.id === y)?.parentId ?? null : null, o = (y) => y === null ? null : y in t.parent ? t.parent[y] : r(y), i = (y) => y === null ? null : y in n.parent ? n.parent[y] : r(y), s = {};
  let c = 0, l = 0, h = 0;
  const w = Object.keys(n.parent);
  for (const y of w) {
    const C = o(y), A = n.parent[y];
    if (C === A) {
      c += 1, l++, s[y] = !0;
      continue;
    }
    y in t.parent && (s[y] = !1), C !== null && A !== null && (o(C) === A || C === i(A)) && (c += 0.5, h++);
  }
  const g = l === w.length ? "" : Je(l, "card") + " of " + w.length + " under the right parent" + (h ? ", " + h + " on the right branch" : "") + ".";
  return { points: c, max: w.length, note: g, marks: s, truth: { t: "parents", parent: { ...n.parent } } };
}
function Dl(e, t) {
  const n = new Map(e.placements.map((l) => [l.cardId, l.laneId])), r = new Map(e.placements.map((l) => [l.laneId, l.cardId])), o = {};
  for (const l of e.placements) l.laneId in t.slot && (o[l.cardId] = t.slot[l.laneId] === l.cardId);
  const i = Object.keys(t.slot), s = i.filter((l) => r.get(l) === t.slot[l] && n.get(t.slot[l]) === l).length, c = s === i.length ? "" : Je(s, "slot") + " of " + i.length + " filled right.";
  return { points: s, max: i.length, note: c, marks: o, truth: { t: "slots", slot: { ...t.slot }, ...t.captions && { captions: { ...t.captions } } } };
}
const Bl = ["after-answer", "always", "host"], Fl = ["counts", "distribution", "rank", "heat", "edges"];
function Hl(e) {
  if (!Bl.includes(e)) throw new Error("A tally shows always, after-answer or host.");
  return e;
}
function xs(e, t) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A tally is an object.");
  const n = e;
  if (n.as === "distribution") return Gl(n);
  if (n.as !== void 0 && n.as !== "counts") throw new Error("A tally is counts or a distribution.");
  if (n.as === "counts") {
    const { as: s, ...c } = n;
    return xs(c, t);
  }
  const r = Object.keys(n).find((s) => s !== "counts" && s !== "viewer");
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
function Gl(e) {
  const t = Object.keys(e).find((s) => !["as", "bins", "n", "median", "viewer"].includes(s));
  if (t) throw new Error("A distribution does not take " + t + ".");
  if (!Array.isArray(e.bins) || e.bins.length < 2 || e.bins.length > 40) throw new Error("A distribution has 2 to 40 bins.");
  const n = (s) => typeof s == "number" && Number.isInteger(s) && s >= 0 && s <= 1e9 ? s : (() => {
    throw new Error("A distribution counts whole numbers.");
  })(), r = e.bins.map(n), o = n(e.n);
  if (r.reduce((s, c) => s + c, 0) > o) throw new Error("A distribution’s bins hold at most everyone who answered.");
  const i = { as: "distribution", bins: r, n: o };
  if (e.median !== void 0) {
    if (typeof e.median != "number" || !Number.isFinite(e.median)) throw new Error("A distribution’s median is a number.");
    i.median = e.median;
  }
  if (e.viewer !== void 0 && e.viewer !== "host") throw new Error("A tally’s viewer is the host or left out.");
  return e.viewer === "host" && (i.viewer = "host"), i;
}
function Xd(e, t) {
  const n = Hl(e.show);
  if (e.as === void 0 || e.as === "counts") return e.as === "counts" ? { show: n, as: "counts" } : { show: n };
  if (!Fl.includes(e.as)) throw new Error("A tally shows counts or a distribution.");
  if (e.as === "distribution") {
    if (t !== "axis") throw new Error("A distribution is drawn under a line: it is for a timeline, an estimate or a spectrum.");
    return { show: n, as: "distribution" };
  }
  throw new Error("A tally as " + e.as + " is not available yet.");
}
function eu(e) {
  return e.as === "distribution" ? e.show === "always" ? "Under the line, everyone’s answers show as a spread." : e.show === "host" ? "Only the host sees everyone’s answers as a spread under the line." : "Under the line, everyone’s answers show as a spread, once you have answered." : e.show === "always" ? "Each column shows what share of everyone chose it." : e.show === "host" ? "Only the host sees what share of everyone chose each column." : "Each column shows what share of everyone chose it, once you have answered.";
}
function Ul(e) {
  return e.behaviour?.rules.find((n) => n.kind === "tally" && n.on) ?? null;
}
function As(e) {
  const t = e.quiz;
  if (!t) return !0;
  const n = new Set(e.cards.filter((r) => r.laneId !== t.tray).map((r) => r.id));
  return t.questions.every((r) => r.cards.some((o) => n.has(o)));
}
function Ql(e) {
  const t = e.quiz?.tray, n = {};
  for (const r of e.lanes) {
    if (r.id === t) continue;
    const o = e.tally && e.tally.as !== "distribution" ? e.tally : void 0;
    n[r.id] = o?.counts ? o.counts[r.id] ?? 0 : e.cards.filter((i) => i.laneId === r.id).length;
  }
  return { counts: n, total: Object.values(n).reduce((r, o) => r + o, 0) };
}
function Kl(e, t, n) {
  const r = new Set(e.behaviour?.rules.filter((g) => g.kind === "write" && g.on).map((g) => g.card) ?? []), o = e.cards.filter((g) => g.laneId === t);
  if (r.size && o.length && o.every((g) => r.has(g.id))) return n ? "Your answer" : "";
  const i = Ul(e);
  if (!i || t === e.quiz?.tray) return null;
  const s = e.tally?.viewer === "host";
  if (i.show === "host" && !s) return null;
  if (i.show === "after-answer" && !s && !As(e)) return n ? "Answer to see how everyone chose" : "";
  const { counts: c, total: l } = Ql(e), h = c[t] ?? 0, w = l ? Math.round(100 * h / l) : 0;
  return n ? w + " percent, " + h + " of " + l : w + "% · " + h;
}
const Yl = (e) => (e /= 255, e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4), fr = (e) => {
  const [t, n, r] = e.map(Yl);
  return 0.2126 * t + 0.7152 * n + 0.0722 * r;
}, Jl = (e, t) => {
  const [n, r] = [fr(e), fr(t)];
  return (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
};
function Is(e) {
  const t = /^#([0-9a-f]{6})$/i.exec(String(e ?? "").trim());
  if (!t) return;
  const n = t[1].match(/../g).map((o) => parseInt(o, 16));
  let r = n.map((o) => Math.round(o * 0.62));
  for (let o = 62; fr(n) >= 0.18 && o >= 20 && (r = n.map((i) => Math.round(i * o / 100)), !(Jl(r, n) >= 3)); o--)
    ;
  return "#" + r.map((o) => o.toString(16).padStart(2, "0")).join("");
}
const Ti = Object.freeze({
  backgroundColor: Go.sticky.style.backgroundColor,
  textColor: Go.sticky.style.foregroundColor,
  borderColor: Is(Go.sticky.style.backgroundColor),
  borderWidth: 2,
  cornerRadius: 10,
  /** The filter (Filters.ts) a plain card wears. */
  effect: "dropShadow"
}), tu = "#fffdf6", Zl = 48, zt = 44, At = 4, It = 40, Pr = 22, Ss = 84, Li = (e) => Math.min(zt, Math.max(Pr, Math.ceil(e * 1.45) + 14)), Rr = 98, Vl = 88, Xl = (e) => !(e.kind || e.experience || e.lanes.some((t) => t.station));
function Os(e, t, n, r = 228, o = Pr, i = !0) {
  if (!i) {
    const w = Math.min(r, n), g = t + Rr - At - o, y = { x: e + 8, y: t + 6, width: r, height: Math.max(It, g - At - (t + 6)) }, C = { x: e + 8 + Math.round((r - w) / 2), y: g, width: w, height: o };
    return { label: y, counter: C, strip: { x: e + 8, y: y.y + It + At, width: r, height: zt } };
  }
  const s = { x: e + 8, y: t + 6, width: r - Zl, height: It }, c = s.y + s.height + At, l = Math.min(Ss, n), h = { x: e + 8 + r - zt - At - l, y: c + (zt - o) / 2, width: l, height: o };
  return { label: s, counter: h, strip: { x: e + 8, y: c, width: r, height: zt } };
}
function ec(e, t, n, r = 228, o = Pr, i = It) {
  const s = Math.min(Ss, n), c = Math.max(It, Math.min(i, Rr - 6 - At)), l = { x: e + 8, y: t + 6, width: r - s - At, height: c }, h = { x: e + 8 + r - s, y: t + 6 + Math.max(0, Math.round((It - o) / 2)), width: s, height: o };
  return { label: l, counter: h, strip: { x: e + 8, y: l.y + It + At, width: r, height: zt } };
}
function tc(e, t, n) {
  const r = Math.max(1, Math.floor(n / (t * 0.55)));
  return e.split(`
`).reduce((o, i) => o + Math.max(1, Math.ceil(i.length / r)), 0);
}
function Ei(e, t, n, r) {
  for (let h = t; h > 11; h--) {
    const w = Math.max(1, Math.floor(n / (h * 0.55)));
    if (e.split(`
`).reduce((y, C) => y + Math.max(1, Math.ceil(C.length / w)), 0) * h * 1.3 <= r) return { text: e, fontSize: h };
  }
  const o = Math.min(t, 11), s = Math.max(1, Math.floor(n / (o * 0.55))) * Math.max(1, Math.floor(r / (o * 1.3)));
  if (e.length <= s) return { text: e, fontSize: o };
  const c = e.slice(0, Math.max(1, s - 1)), l = c.lastIndexOf(" ");
  return { text: (l > s / 2 ? c.slice(0, l) : c).trimEnd() + "…", fontSize: o };
}
function nu(e, t) {
  return e.x < t.x + t.width && t.x < e.x + e.width && e.y < t.y + t.height && t.y < e.y + e.height;
}
function nc(e, t, n) {
  const r = (o) => o && { x: o.x, y: o.y, width: o.width, height: o.height };
  return { width: t, height: n, places: e.filter((o) => o.name.startsWith("column-")).map((o) => {
    const i = o.name.slice(7), s = e.find((l) => l.name === "lane-" + i) ?? (i.startsWith("q-") ? e.find((l) => l.name === "caption-" + i) : void 0), c = s?.name.startsWith("lane-") ? e.find((l) => l.name === "caption-" + i && l.text) : void 0;
    return { laneId: i, x: o.x, y: o.y, width: o.width, height: o.height, row: 0, ...s && { label: r(s) }, ...c && { caption: r(c) } };
  }) };
}
const Pn = 5, Cs = (e) => e.points ?? 1;
function hr(e, t) {
  return e.cards.reduce((n, r) => n + (r.laneId === t ? Cs(r) : 0), 0);
}
function oc(e) {
  const t = e.weigh;
  if (!t) return null;
  const n = (l) => ({ laneId: l, label: e.lanes.find((h) => h.id === l)?.label ?? l, weight: hr(e, l) }), r = n(t.for), o = n(t.against), i = r.weight - o.weight, s = i > 0 ? "for" : i < 0 ? "against" : "even", c = !r.weight && !o.weight ? "Nothing weighed yet" : s === "even" ? "Even, " + r.weight + " to " + o.weight : "Leans " + (s === "for" ? r.label : o.label) + ", " + Math.max(r.weight, o.weight) + " to " + Math.min(r.weight, o.weight);
  return { for: r, against: o, leans: s, score: i, words: c };
}
function rc(e) {
  const t = String(e ?? "").replace(/\s+/g, " ").trim(), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?\(?\s*weigh(?:s|t)?\s*:?\s*(\d)\s*\)?\.?$/i.exec(t);
  if (!n || !n[1].trim()) return { label: t };
  const r = Number(n[2]);
  return r >= 1 && r <= Pn ? { label: n[1].trim(), weight: r } : { label: t };
}
const ou = {
  kind: "moon-gallery",
  version: 1,
  panels: [
    { id: "dunes", label: "Dunes", artwork: "dunes", after: null },
    { id: "moon", label: "Moon", artwork: "moon", after: "dunes" },
    { id: "coast", label: "Coast", artwork: "coast", after: "moon" }
  ],
  hung: ["dunes"]
};
function ru(e) {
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
function ic(e, t) {
  const n = e.panels.find((r) => r.id === t);
  return !!n && !e.hung.includes(t) && (n.after === null || e.hung.includes(n.after));
}
function iu(e, t) {
  return ic(e, t) ? { ...e, hung: [...e.hung, t] } : e;
}
const Ms = ["firstPrint", "secondPrint", "thirdPrint"], Ts = {
  kind: "focus-darkroom",
  version: 1,
  firstPrint: "Fern",
  secondPrint: "Silk moth",
  thirdPrint: "Sea fan",
  route: null
};
function su(e) {
  if (!e || typeof e != "object") throw new Error("Expected a darkroom.");
  const t = e;
  if (t.kind !== void 0 && t.kind !== "focus-darkroom") throw new Error("Expected a darkroom.");
  if (t.version !== 1) throw new Error("Unknown darkroom version.");
  if (t.route !== null && t.route !== "start" && t.route !== "opener") throw new Error("Unknown return path.");
  const n = { ...Ts, route: t.route };
  for (const r of Ms) {
    const o = t[r];
    if (typeof o != "string" || !o.trim() || o.trim().length > 48)
      throw new Error("Give each print a name of up to 48 characters.");
    n[r] = o.trim();
  }
  return n;
}
function au(e = new URLSearchParams()) {
  const t = { ...Ts };
  for (const r of Ms) {
    const o = e.get(r)?.trim();
    o && o.length <= 48 && (t[r] = o);
  }
  const n = e.get("route");
  return (n === "start" || n === "opener") && (t.route = n), t;
}
function lu(e) {
  const t = e.route === "start" ? "Every viewer returns to the first print." : e.route === "opener" ? "Each viewer returns to the print that opened it." : "No wire attached. The viewer uses its native return path.";
  return [e.firstPrint, e.secondPrint, e.thirdPrint].join(" · ") + ". " + t;
}
const sc = ["answer", "arrive", "all-placed", "host"], Wt = Object.freeze({ revealNotes: 8, writeMin: 20, writeMax: 2e3, cardLabel: 80 }), ac = /^[A-Za-z0-9][A-Za-z0-9_:.-]{0,127}$/;
function cu(e) {
  if (!sc.includes(e.after)) throw new Error("A reveal shows its notes after an answer, as a token arrives, once all are placed, or when the host says.");
  if (e.truth !== void 0 && typeof e.truth != "boolean") throw new Error("A reveal draws the truth or not: truth is true or false.");
  const t = { after: e.after };
  if (e.notes !== void 0 || e.truth !== !0) {
    if (!Array.isArray(e.notes) || e.notes.length < 1 || e.notes.length > Wt.revealNotes)
      throw new Error("A reveal shows 1 to " + Wt.revealNotes + " notes, or draws the truth.");
    const n = e.notes.map((r) => {
      if (typeof r != "string" || !ac.test(r)) throw new Error("A reveal names its notes by their IDs.");
      return r;
    });
    if (new Set(n).size !== n.length) throw new Error("A reveal names each note once.");
    t.notes = n;
  }
  return e.truth === !0 && (t.truth = !0), t;
}
function du(e, t) {
  if (typeof e.card != "string" || !t.cards.some((r) => r.id === e.card)) throw new Error("A write rule names a card that is on the board.");
  if (t.quiz?.questions.some((r) => r.cards.includes(e.card))) throw new Error("An answer chip moves; it is not written in. Name another card.");
  const n = e.maxChars;
  if (typeof n != "number" || !Number.isInteger(n) || n < Wt.writeMin || n > Wt.writeMax)
    throw new Error("A written answer has room for " + Wt.writeMin + " to " + Wt.writeMax + " characters.");
  if (e.private !== void 0 && typeof e.private != "boolean") throw new Error("A written answer is private or not.");
  return { card: e.card, maxChars: n, private: e.private !== !1 };
}
const lc = (e, t) => e + " " + t + (e === 1 ? "" : "s");
function uu(e) {
  const t = e.after === "arrive" ? " until you arrive" : e.after === "all-placed" ? " until every chip is placed" : e.after === "host" ? " until the host shows " + (e.notes?.length === 1 && !e.truth ? "it" : "them") : " until you answer", n = e.notes?.length ? e.notes.length === 1 ? "One note stays hidden" : lc(e.notes.length, "note") + " stay hidden" : "";
  return e.truth ? n ? n + t + "; then the true answers show beside yours." : "The true answers show beside yours" + (e.after === "answer" ? " once you answer" : t.replace(" until", " once")) + "." : n + t + ".";
}
function fu(e, t) {
  const n = t.cards.find((o) => o.id === e.card), r = t.lanes.find((o) => o.id === n?.laneId)?.label;
  return (r ? "The card in " + r : "The card") + " is yours to write in, up to " + e.maxChars + " characters" + (e.private ? "; only you see it." : ".");
}
function Ni(e) {
  return e.behaviour?.rules.find((n) => n.kind === "reveal" && n.on) ?? null;
}
function to(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.behaviour?.rules ?? []) n.kind === "write" && n.on && t.set(n.card, n);
  return t;
}
function $i(e, t) {
  const n = String(t ?? "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim(), r = e.private ? e.maxChars : Math.min(e.maxChars, Wt.cardLabel);
  return Array.from(n).slice(0, r).join("").trimEnd();
}
function cc(e) {
  const t = { ...e };
  return e.xPos !== void 0 && t.x === void 0 && (t.x = e.xPos, delete t.xPos), e.yPos !== void 0 && t.y === void 0 && (t.y = e.yPos, delete t.yPos), e.foregroundColor !== void 0 && t.fontColor === void 0 && (t.fontColor = e.foregroundColor, delete t.foregroundColor), e.shapeHint !== void 0 && t.shape === void 0 && (t.shape = fc(e.shapeHint), delete t.shapeHint), e.svgString !== void 0 && t.svgContent === void 0 && (t.svgContent = e.svgString, delete t.svgString), e.blnStraight !== void 0 && (t.isStraightLine = e.blnStraight, delete t.blnStraight), uc(t), t;
}
function dc(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.width !== void 0 || t.height !== void 0;
}
function uc(e) {
  return e && dc(e.textOffset) && (e.textOffset = { x: 0, y: 0 }), e;
}
function Jo(e) {
  const t = { ...e };
  return t.xPos = e.x, t.yPos = e.y, t.foregroundColor = e.fontColor, e.shape && (t.shapeHint = e.shape), e.svgContent && (t.svgString = e.svgContent), t;
}
function An(e) {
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
function fc(e) {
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
function In() {
  try {
    return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}
const Zt = {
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
}, hc = "var(--slatebox-board-font, system-ui, sans-serif)", pr = "http://www.w3.org/2000/svg", Pi = (e) => /var\([^,]+,\s*([^)]+)\)/.exec(e)?.[1].trim() ?? e;
function dt(e, t, n) {
  const r = document.createElementNS(pr, e);
  for (const [o, i] of Object.entries(t)) r.setAttribute(o, String(i));
  return n?.fill && (r.setAttribute("fill", Pi(n.fill)), r.style.setProperty("fill", n.fill)), n?.stroke && (r.setAttribute("stroke", Pi(n.stroke)), r.style.setProperty("stroke", n.stroke)), r;
}
const Ri = /* @__PURE__ */ new WeakMap();
function pc() {
  try {
    return !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  } catch {
    return !1;
  }
}
function Zo(e, t, n) {
  if (!n) return;
  const r = Ri.get(e) ?? /* @__PURE__ */ new Set();
  if (Ri.set(e, r), t.setAttribute("data-board-anim", n.kind), r.has(n.key) || (r.add(n.key), pc() || typeof t.animate != "function")) return;
  const o = n.delay ?? 0;
  try {
    if (n.kind === "drop")
      t.style.transformBox = "fill-box", t.animate(
        [{ translate: "0 -46px", opacity: 0 }, { translate: "0 6px", opacity: 1, offset: 0.6 }, { translate: "0 -3px", offset: 0.8 }, { translate: "0 0", opacity: 1 }],
        { duration: 720, delay: o, easing: "cubic-bezier(.2,.9,.3,1.2)", fill: "backwards" }
      );
    else if (n.kind === "pulse")
      t.style.transformBox = "fill-box", t.style.transformOrigin = "center", t.animate([{ scale: "1" }, { scale: "1.6", offset: 0.35 }, { scale: "1" }], { duration: 900, delay: o, easing: "ease-out", iterations: 2 });
    else {
      const i = Number(t.getTotalLength?.()) || 400;
      t.animate(
        [{ strokeDasharray: i + " " + i, strokeDashoffset: i }, { strokeDasharray: i + " " + i, strokeDashoffset: 0 }],
        { duration: 640, delay: o, easing: "ease-out", fill: "backwards" }
      );
    }
  } catch {
  }
}
function Vt(e, t, n, r, o) {
  const i = typeof document < "u" ? document.activeElement : null, s = i && e.contains(i) ? i.getAttribute("data-board-link") : null;
  for (; e.firstChild; ) e.removeChild(e.firstChild);
  const c = [];
  for (const l of t)
    if (l.t === "line") {
      const h = dt("line", {
        x1: l.x1,
        y1: l.y1,
        x2: l.x2,
        y2: l.y2,
        "stroke-width": l.width ?? 1,
        ...l.dash ? { "stroke-dasharray": l.dash } : {},
        ...l.role ? { "data-board-layer": l.role } : {}
      }, { stroke: l.color });
      e.appendChild(h), Zo(e, h, l.anim);
    } else if (l.t === "rect") {
      const h = dt("rect", {
        x: l.x,
        y: l.y,
        width: Math.max(0, l.w),
        height: Math.max(0, l.h),
        rx: l.rx ?? 0,
        ...l.opacity !== void 0 ? { opacity: l.opacity } : {},
        ...l.role ? { "data-board-layer": l.role } : {}
      }, { fill: l.color });
      e.appendChild(h), Zo(e, h, l.anim);
    } else if (l.t === "text") {
      const h = dt("text", {
        x: l.x,
        y: l.y,
        "font-size": l.size ?? 13,
        "text-anchor": l.anchor ?? "start",
        "font-family": "system-ui, sans-serif",
        ...l.bold ? { "font-weight": 600 } : {},
        ...l.role ? { "data-board-layer": l.role } : {},
        ...l.halo ? { "stroke-width": 4, "stroke-linejoin": "round", "paint-order": "stroke" } : {}
      }, { fill: l.color, ...l.halo ? { stroke: l.halo } : {} });
      h.style.setProperty("font-family", l.font ?? hc), l.lines && l.lines.length > 1 ? l.lines.forEach((w, g) => {
        const y = dt("tspan", { x: l.x, dy: g ? l.lineHeight ?? Math.round((l.size ?? 13) * 1.25) : 0 });
        y.textContent = g < l.lines.length - 1 ? w + " " : w, h.appendChild(y);
      }) : h.textContent = l.text, e.appendChild(h);
    } else {
      if (l.unlink && n) {
        const { cardId: w, waitsOn: g, label: y } = l.unlink, C = g + ">" + w, A = r?.armed === C, O = dt("path", {
          d: l.d,
          fill: "none",
          "stroke-width": l.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": C,
          "aria-label": A ? y + ". " + (l.unlink.armed ?? "Tap again to remove it") + "." : y,
          role: "button",
          tabindex: 0,
          ...A ? { "data-armed": "", opacity: 0.3 } : {}
        }, { stroke: A ? Zt.refuse : "transparent" });
        let $ = !1;
        O.addEventListener("pointerdown", (T) => {
          T.stopPropagation(), $ = T.pointerType === "touch" || T.pointerType === "pen";
        }), O.addEventListener("click", (T) => {
          if (T.stopPropagation(), $ && r && r.armed !== C) {
            r.arm(C);
            return;
          }
          r?.arm(null), n(w, g);
        }), O.addEventListener("keydown", (T) => {
          T.key !== "Enter" && T.key !== " " || (T.preventDefault(), T.stopPropagation(), n(w, g));
        }), O.addEventListener("focus", () => {
          O.style.setProperty("stroke", Zt.accept), O.setAttribute("opacity", "0.35");
        }), O.addEventListener("blur", () => {
          A || (O.style.setProperty("stroke", "transparent"), O.removeAttribute("opacity"));
        }), e.appendChild(O), c.push(O);
      } else if (l.pick && o) {
        const { key: w, label: g } = l.pick, y = dt("path", {
          d: l.d,
          fill: "none",
          "stroke-width": l.hit ?? 24,
          "stroke-linecap": "round",
          "pointer-events": "stroke",
          cursor: "pointer",
          "data-board-link": w,
          "data-board-pick": "",
          "aria-label": g,
          role: "button",
          tabindex: 0
        }, { stroke: "transparent" });
        y.addEventListener("pointerdown", (C) => C.stopPropagation()), y.addEventListener("click", (C) => {
          C.stopPropagation(), o(w);
        }), y.addEventListener("keydown", (C) => {
          C.key !== "Enter" && C.key !== " " || (C.preventDefault(), C.stopPropagation(), o(w));
        }), y.addEventListener("focus", () => {
          y.style.setProperty("stroke", Zt.accept), y.setAttribute("opacity", "0.35");
        }), y.addEventListener("blur", () => {
          y.style.setProperty("stroke", "transparent"), y.removeAttribute("opacity");
        }), e.appendChild(y), c.push(y);
      }
      const h = dt(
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
      );
      if (e.appendChild(h), Zo(e, h, l.anim), l.arrow) {
        const { x: w, y: g, angle: y } = l.arrow;
        e.appendChild(dt("path", { d: "M0 0 L-8 -4.5 L-8 4.5 Z", transform: `translate(${w} ${g}) rotate(${y})`, "pointer-events": "none" }, { fill: l.color }));
      }
      if (l.unlink && r?.armed === l.unlink.waitsOn + ">" + l.unlink.cardId && l.arrow) {
        const w = l.arrow.note ?? { x: l.arrow.x - 6, y: l.arrow.y - 14 }, g = dt("text", {
          x: w.x,
          y: w.y,
          "font-size": 13,
          "font-weight": 600,
          "text-anchor": "end",
          "font-family": "system-ui, sans-serif",
          "pointer-events": "none",
          "data-board-layer": "unlink-armed"
        }, { fill: Zt.refuse });
        g.textContent = l.unlink.armed ?? "Tap again to remove this link", e.appendChild(g);
      }
    }
  s && c.find((l) => l.getAttribute("data-board-link") === s)?.focus({ preventScroll: !0 });
}
function _i(e) {
  for (let t = e.nextSibling; t; t = t.nextSibling)
    if (!(t instanceof Element && t.hasAttribute("data-board-layer-top"))) return !0;
  return !1;
}
function mc(e, t, n = {}) {
  const r = e?.canvas?.node, o = document.createElementNS(pr, "g");
  o.setAttribute("data-board-layer", ""), n.exportNever && o.setAttribute("data-export-never", ""), o.setAttribute("pointer-events", "none");
  const i = document.createElementNS(pr, "g");
  i.setAttribute("data-board-layer-top", ""), i.setAttribute("pointer-events", "none");
  let s = !1;
  const c = typeof MutationObserver == "function" && r ? new MutationObserver(() => {
    !s && i.parentNode === r && _i(i) && r.appendChild(i);
  }) : null;
  c?.observe(r, { childList: !0 });
  let l = null, h;
  const w = {
    armed: null,
    arm(y) {
      clearTimeout(h), w.armed = y, y && (h = setTimeout(() => w.arm(null), 5e3), l?.[2].announce?.(l[2].boardFocused && l[0].lanes[0]?.station ? "Path selected. Tap it again to remove it." : "Link selected. Tap it again to remove it.")), l && g.draw(...l);
    }
  }, g = {
    draw(y, C, A) {
      if (s || !r) return;
      l = [y, C, A];
      const { origin: O } = A, $ = t(C ?? y, A, y), T = (S) => S.t === "text" && (S.role === "clamp" || S.role === "refusal") || S.t === "rect" && !!S.role?.startsWith("grip-");
      for (const S of [o, i])
        S.setAttribute("transform", `translate(${O.x} ${O.y})`), S.toggleAttribute("data-workshop-focused", !!A.boardFocused);
      Vt(o, $.filter((S) => !T(S)), A.onUnlink, w, A.onPick), Vt(i, $.filter(T));
      const u = A.above && A.above.parentNode === r ? A.above : null, I = u ? u.nextSibling : r.firstChild;
      (o.parentNode !== r || o.previousSibling !== u) && r.insertBefore(o, I === o ? o.nextSibling : I), i.firstChild && (i.parentNode !== r || _i(i)) ? r.appendChild(i) : !i.firstChild && i.parentNode && i.remove();
    },
    destroy() {
      s = !0, c?.disconnect(), clearTimeout(h), o.remove(), i.remove();
    }
  };
  return g;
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
}, no = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t, wc = (e) => e.replace(/\.$/, ""), gc = { amount: "an amount", owner: "an owner", due: "a date", estimate: "an estimate" };
function _r(e) {
  if (e.lanes[0]?.station) return [];
  if (e.kind) return yc(e);
  const t = [], n = oc(e);
  n && t.push({ icon: "flag", text: n.words });
  const r = e.lanes.map((i) => i.id), o = (e.behaviour?.rules ?? []).filter((i) => i.on !== !1);
  for (const i of o) {
    const s = i.severity === "warn" || void 0, c = (l) => t.push(s ? { ...l, warn: s } : l);
    if (i.kind === "bin" && i.lane) c({ icon: "bin", text: no(e, i.lane) + " is a bin", lane: i.lane });
    else if (i.kind === "gate" && i.into) c({ icon: "gate", text: no(e, i.into) + " needs " + (i.needs ?? []).map((l) => gc[l] ?? l).join(" and "), lane: i.into });
    else if (i.kind === "path" && i.from)
      if (!i.to) c({ icon: "step", text: "One column at a time", seams: r.slice(1).map((l, h) => [r[h], l]) });
      else {
        const l = i.from, h = i.to.filter((w) => Math.abs(r.indexOf(w) - r.indexOf(l)) === 1).map((w) => [l, w]);
        c({ icon: "oneway", text: no(e, l) + " → " + i.to.map((w) => no(e, w)).join(" or ") + " only", seams: h });
      }
  }
  return t;
}
function yc(e) {
  if (!Ga()) return [];
  let t;
  try {
    t = je().lines(e);
  } catch {
    return [];
  }
  const n = [];
  for (const r of t) {
    const o = wc(r);
    if (/ holds \d+$/.test(o) || / holds cards not placed yet/.test(o)) continue;
    const i = / \(a warning only\)$/.test(o) || void 0, s = /weekend|working day|whole week/i.test(o) ? "clock" : /slip|push/i.test(o) ? "push" : /hard line|ends by|launch|go-live/i.test(o) ? "flag" : /lock/i.test(o) ? "lock" : /one stage at a time/i.test(o) ? "step" : "rule";
    n.push({ icon: s, text: kc(o), ...i && { warn: i } });
  }
  return n;
}
function kc(e) {
  const t = e.replace(/ \(a warning only\)$/, "");
  return /^Days are working days/i.test(t) ? "Weekends skipped" : /^A slip pushes the/i.test(t) ? "A slip pushes what waits" : / is a hard line/i.test(t) ? "Hard line" : /^Every task ends by (.*)$/i.test(t) ? t.replace(/^Every task ends by (.*)$/i, "Ends by $1") : /^Hires snap to whole weeks$/i.test(t) ? "Whole weeks" : /^Deals move one stage at a time$/i.test(t) ? "One stage at a time" : /^A won deal needs an amount$/i.test(t) ? "Won needs an amount" : t.length > 46 ? t.slice(0, 44).replace(/\s+\S*$/, "") + "…" : t;
}
const St = (e, t, n = !1) => Math.ceil(e.length * t * (n ? 0.58 : 0.52));
function Ls(e, t, n, r, o = 12) {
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
const qr = (e, t, n, r, o) => `M${e + o},${t} H${e + n - o} A${o},${o} 0 0 1 ${e + n},${t + o} V${t + r - o} A${o},${o} 0 0 1 ${e + n - o},${t + r} H${e + o} A${o},${o} 0 0 1 ${e},${t + r - o} V${t + o} A${o},${o} 0 0 1 ${e + o},${t} Z`;
function mo(e, t, n = !1) {
  return Math.round(10 * t + (e.icon ? 17 * t : 0) + St(e.text, 13 * t, n) + 10 * t);
}
function Sn(e, t, n, r, o = {}) {
  const i = 24 * r, s = 10 * r, c = n.icon ? 17 * r : 0, l = o.width ?? mo(n, r, o.bold), h = o.ink ?? pe.chipInk, w = [{
    t: "path",
    d: qr(e, t, l, i, i / 2),
    color: n.warn ? pe.preview : o.line ?? "none",
    width: 1,
    fill: o.fill ?? pe.chip,
    ...n.warn && { dash: "3 3" },
    ...o.role && { role: o.role + "-box" }
  }];
  n.icon && w.push(...Ls(n.icon, e + s, t + 6 * r, h, 12 * r));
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
const bc = (e, t) => Math.round(24 * t + St(e.toUpperCase(), 13 * t, !0) * 1.22);
function qi(e, t, n, r, o = Es) {
  return [
    { t: "path", d: qr(t - 11, n - 11, 22, 22, 11), color: o.badgeLine, width: 1, fill: o.badge, role: r },
    ...Ls(e, t - 6, n - 6, o.badgeInk)
  ];
}
const Es = {
  title: pe.title,
  chip: pe.chip,
  chipInk: pe.chipInk,
  kicker: pe.focus,
  kickerInk: pe.focusInk,
  badge: pe.badge,
  badgeInk: pe.badgeInk,
  badgeLine: pe.badgeLine
};
function mr(e) {
  const t = e.appearance?.palette;
  if (!t) return Es;
  const n = is(t);
  return { title: n.title, chip: n.chip, chipInk: n.chipInk, kicker: n.kicker, kickerInk: n.kickerInk, badge: n.badge, badgeInk: n.badgeInk, badgeLine: n.badgeLine };
}
const vc = "var(--slatebox-board-display-font, var(--slatebox-board-font, system-ui, sans-serif))";
function xc(e, t, n, r, o = !0) {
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
const Ac = "Preview · not added yet", Rn = 6, Ic = 2.5, wr = (e) => Math.round(Math.min(Rn, Math.max(1, 0.75 / (e > 0 ? e : 1))) * 20) / 20, io = (e, t = !1, n = 1) => Math.max(n, (t ? 40 / 24 : 1) / (e > 0 ? e : 1));
function Ns(e, t, n = {}) {
  const r = t.x ?? 0, o = t.y ?? 0, i = Math.min(Rn, Math.max(1, n.scale ?? 1)), s = i > Ic ? [] : _r(e), c = 18 * i, l = 30 * i, h = (Q, X) => {
    const Pe = (n.narrow && X <= 1 ? t.width : Math.max(t.width, n.room ?? 0)) - 4;
    if (St(Q, 18 * X, !0) <= Pe) return Q;
    const be = Math.max(3, Math.floor(Pe / (18 * X * 0.58)) - 1);
    return Q.slice(0, be).replace(/\s+\S*$/, "").replace(/[\s,.;:–-]+$/, "") + "…";
  }, w = e.callout, g = !w || !!w.text, y = Math.min(i, 1.6), C = 26 * y, A = Math.round(C * 1.24), O = 1.15 * y, $ = Math.max(t.width, Math.min(640, n.room ?? 0), 360) - 4, T = w ? xc(w.text ?? e.title, C, $, 4) : [], u = h(e.title, i), I = Math.max(t.width, n.narrow ? 0 : Math.min(640, t.width + 120)), S = [], M = [g ? 2 + St(h(e.title, 1), 18, !0) + 14 : 2];
  n.narrow && s.length && (M[0] = 1 / 0, M.push(2));
  for (const Q of s) {
    const X = mo(Q, 1);
    let Pe = M.findIndex((be) => be + X <= I);
    Pe < 0 && (M.push(2), Pe = M.length - 1), S.push({ x: M[Pe], row: Pe, item: Q, width: X }), M[Pe] += X + 6;
  }
  const N = S.map((Q) => ({ x: r + Math.round(Q.x * i), row: Q.row, item: Q.item, width: mo(Q.item, i) })), F = !g && !N.length ? 0 : Math.max(1, ...N.map((Q) => Q.row + 1)), W = o - 14 * i - F * l, _ = 24 * O, B = w ? W - (F ? 6 * i : 0) - T.length * A - 10 * y - _ : W, te = w ? bc(w.kicker, O) : 0, V = w ? r + 2 + Math.max(te, ...T.map((Q) => St(Q, C, !0))) : r, D = !!(n.focused || n.draft), G = n.narrow ? 8 : 16, Ce = D ? { x: r - G, y: B - 18 * i, width: t.width + 2 * G, height: o + t.height + G - (B - 18 * i) } : null, Ee = Math.max(i, n.tagScale ?? i), Ze = Ce ? Ce.y - 12 * Ee : B, Me = Math.max(g ? r + 2 + St(u, c, !0) : r, V);
  return {
    k: i,
    tagK: Ee,
    legend: s,
    placed: N,
    rows: F,
    title: u,
    titleShown: g,
    titleY: W,
    titleSize: c,
    titleRight: Me,
    rowH: l,
    frame: Ce,
    top: Ze,
    callout: w ? { kicker: w.kicker, y: B, kickerK: O, kickerH: _, kickerWidth: te, prompt: T, promptSize: C, promptLead: A, promptScale: y } : null
  };
}
function gr(e, t, n = {}) {
  const r = Ns(e, t, n), o = r.frame, i = Math.max(t.width, r.titleRight, ...r.placed.map((w) => w.x + w.width)), s = o ? o.x : 0, c = r.top, l = Math.max(o ? o.x + o.width : t.width, i), h = o ? o.y + o.height : t.height;
  return { x: s, y: c, width: l - s, height: h - c };
}
function ji(e, t, n = {}) {
  const { k: r, tagK: o, placed: i, title: s, titleShown: c, titleY: l, titleSize: h, rowH: w, frame: g, callout: y } = Ns(e, t, n), C = t.x ?? 0, A = mr(e), O = [];
  if (g) {
    const $ = qr(g.x, g.y, g.width, g.height, 18);
    n.focused && O.push({ t: "path", d: $, color: pe.focus, width: 12, strokeOpacity: 0.1, fill: pe.focusTint, role: "focus-glow" }), O.push({
      t: "path",
      d: $,
      color: n.focused ? pe.focus : pe.preview,
      width: 2,
      ...!n.focused && { dash: "8 6" },
      role: n.focused ? "focus-frame" : "draft-frame"
    });
  }
  if (y) {
    O.push(...Sn(C + 2, y.y, { text: y.kicker.toUpperCase() }, y.kickerK, { fill: A.kicker, ink: A.kickerInk, bold: !0, role: "board-callout-kicker", width: y.kickerWidth }));
    const $ = y.y + y.kickerH + 10 * y.promptScale + y.promptSize * 0.92;
    O.push({
      t: "text",
      x: C + 2,
      y: $,
      text: y.prompt.join(" "),
      lines: y.prompt,
      lineHeight: y.promptLead,
      color: A.title,
      size: y.promptSize,
      bold: !0,
      role: "board-callout",
      font: vc
    });
  }
  c && O.push({ t: "text", x: C + 2, y: l + 19 * r, text: s, color: A.title, size: h, bold: !0, role: "board-title" });
  for (const $ of i) O.push(...Sn($.x, l + $.row * w + 2 * r, $.item, r, { fill: A.chip, ink: A.chipInk }));
  if (g) {
    const $ = g.y - 12 * o;
    if (n.focused) {
      const T = { text: "Editing" };
      O.push(...Sn(g.x + 18, $, T, o, { fill: pe.focus, ink: pe.focusInk, bold: !0, role: "focus-tag" })), O.push(...Sn(
        g.x + 18 + mo(T, o, !0) + 6 * o,
        $,
        { text: "Done" },
        o,
        { fill: pe.halo, ink: pe.focus, line: pe.focus, bold: !0, role: "focus-done" }
      ));
    } else
      O.push(...Sn(g.x + 18, $, { text: Ac }, o, { fill: pe.previewFill, ink: pe.previewInk, bold: !0, role: "draft-tag" }));
  }
  return O;
}
function zi(e, t = {}) {
  const n = t.places;
  if (!n?.length || e.kind || e.lanes[0]?.station) return [];
  const r = [], o = (i) => n.find((s) => s.laneId === i);
  for (const i of _r(e)) {
    const s = i.lane ? o(i.lane) : void 0;
    if (s) {
      const { label: c, strip: l } = Os(s.x, s.y, 0);
      r.push(...qi(i.icon, c.x + zt / 2, l.y + l.height / 2, "badge-" + i.lane, mr(e)));
    }
    for (const [c, l] of i.seams ?? []) {
      const h = o(c), w = o(l);
      !h || !w || h.row !== w.row || r.push(...qi(i.icon, (h.x + h.width + w.x) / 2, h.y + Rr + Vl / 2, "seam-" + c + ">" + l, mr(e)));
    }
  }
  return r;
}
function Sc(e) {
  const t = _r(e).map((r) => r.text), n = e.callout ? e.callout.kicker + ": " + (e.callout.text ? e.callout.text + " " + e.title : e.title) : e.title;
  return t.length ? n + ": " + t.join(", ") : n;
}
const hu = `
.focusing [data-node-id]:not([data-workshop-focused]),
.focusing g[data-board-layer=""]:not([data-workshop-focused]),
.focusing g[data-board-layer-top]:not([data-workshop-focused]),
.focusing g[data-board-chrome]:not([data-workshop-focused]) { opacity: .32; transition: opacity .2s ease; }
[data-node-id][data-workshop-draft] { opacity: .78; }
@media (prefers-reduced-motion: reduce) { .focusing [data-node-id] { transition: none; } }
`, Wi = "http://www.w3.org/2000/svg";
function Di(e) {
  return e ? (e.boardChromes instanceof Set || (e.boardChromes = /* @__PURE__ */ new Set()), e.boardChromes) : /* @__PURE__ */ new Set();
}
function Oc(e) {
  const t = e?.canvas?.node, n = typeof document < "u" ? document.createElementNS(Wi, "g") : null, r = typeof document < "u" ? document.createElementNS(Wi, "g") : null;
  for (const w of [n, r])
    w?.setAttribute("data-board-chrome", ""), w?.setAttribute("pointer-events", "none");
  r?.setAttribute("data-board-badges", "");
  let o = !1, i = null;
  const s = (w) => ({ layout: w.layout, focused: w.focused, draft: w.draft, scale: w.scale, tagScale: w.tagScale, narrow: w.narrow, places: w.places, room: w.room }), c = (w, g) => {
    const y = gr(w.board, w.size, g);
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
      const g = Math.min(i.maxScale ?? Rn, wr(w));
      return c(i, { ...s(i), scale: g, tagScale: i.maxScale === 1 ? 1 : io(w, !!(i.narrow && !i.draft), g) });
    },
    plainBox() {
      return i ? c(i, l(i)) : null;
    },
    paintPlain(w, g) {
      if (!i) return;
      const y = l(i);
      w.removeAttribute("data-workshop-focused"), Vt(w, ji(i.board, { width: i.size.width, height: i.size.height }, y)), g && (g.removeAttribute("data-workshop-focused"), Vt(g, zi(i.board, y)));
    }
  };
  return Di(e).add(h), {
    draw(w) {
      if (o || !t || !n || !r) return;
      i = w;
      const g = s(w);
      for (const A of [n, r])
        A.setAttribute("transform", `translate(${w.origin.x} ${w.origin.y})`), A.toggleAttribute("data-workshop-focused", !!w.focused), A.toggleAttribute("data-workshop-draft", !!w.draft), A.setAttribute("data-board-scope", w.scope ?? "main");
      n.setAttribute("role", "group"), n.setAttribute("aria-label", Sc(w.board)), Vt(n, ji(w.board, { width: w.size.width, height: w.size.height }, g)), Vt(r, zi(w.board, g));
      const y = n.querySelector('[data-board-layer="focus-done-box"]');
      if (y && w.onDone) {
        const A = w.onDone;
        y.setAttribute("role", "button"), y.setAttribute("tabindex", "0"), y.setAttribute("aria-label", "Done changing " + w.board.title), y.setAttribute("pointer-events", "all"), y.setAttribute("cursor", "pointer"), y.addEventListener("pointerdown", (O) => O.stopPropagation()), y.addEventListener("click", (O) => {
          O.stopPropagation(), A();
        }), y.addEventListener("keydown", (O) => {
          const $ = O.key;
          $ !== "Enter" && $ !== " " || (O.preventDefault(), O.stopPropagation(), A());
        });
      }
      const C = w.under && w.under.parentNode === t ? w.under : null;
      C ? n.nextSibling !== C && t.insertBefore(n, C) : n.parentNode !== t && t.insertBefore(n, t.firstChild), r.firstChild ? t.lastChild !== r && t.appendChild(r) : r.parentNode && r.remove();
    },
    pulse() {
      if (o || !n || typeof window > "u" || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return !1;
      const w = [...n.querySelectorAll('[data-board-layer="board-callout-kicker-box"], [data-board-layer="board-callout-kicker"], [data-board-layer="board-callout"]')], g = w.length ? w : [...n.querySelectorAll('[data-board-layer="board-title"]')];
      let y = !1;
      for (const C of g)
        typeof C.animate == "function" && (C.style.setProperty("transform-box", "fill-box"), C.style.setProperty("transform-origin", "left center"), C.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 520, iterations: 2, easing: "ease-in-out" }), y = !0);
      return y;
    },
    destroy() {
      o = !0, Di(e).delete(h), n?.remove(), r?.remove();
    }
  };
}
const yr = "handle-_link-", kr = "handle-_route-", _n = 40, $s = 44;
function Vo(e) {
  const t = Number.isFinite(e) && e > 0 ? e : 1;
  return Math.min(160, Math.max(_n, Math.ceil($s / t)));
}
function Ps(e) {
  if (e.startsWith(yr)) return { kind: "link", from: e.slice(yr.length) };
  if (e.startsWith(kr)) {
    const [t, n] = e.slice(kr.length).split("~");
    return t && n ? { kind: "route", from: t, to: n } : null;
  }
  return null;
}
const Rs = (e) => !!e.lanes[0]?.station, Ct = (e, t) => e.lanes.find((n) => n.id === t)?.label ?? t;
function jr(e) {
  const { places: t } = nt(e);
  return new Map(t.map((n) => [n.laneId, { x: n.x + 2, y: n.y, width: n.width - 4, height: n.height }]));
}
function Bi(e, t, n = 4) {
  const r = e.x + e.width / 2, o = e.y + e.height / 2, i = t.x - r, s = t.y - o, c = i ? e.width / 2 / Math.abs(i) : 1 / 0, l = s ? e.height / 2 / Math.abs(s) : 1 / 0, h = Math.min(c, l), w = Math.hypot(i, s) || 1;
  return { x: r + i * h + i / w * n, y: o + s * h + s / w * n };
}
function _s(e) {
  if (!Rs(e)) return [];
  const t = jr(e), n = [];
  for (const r of e.lanes) {
    const o = t.get(r.id);
    if (o)
      for (const i of r.station.next) {
        const s = t.get(i);
        if (!s) continue;
        const c = { x: o.x + o.width / 2, y: o.y + o.height / 2 }, l = { x: s.x + s.width / 2, y: s.y + s.height / 2 }, h = Bi(o, l, -8), w = Bi(s, c, -8);
        n.push({ key: r.id + ">" + i, from: r.id, to: i, x1: h.x, y1: h.y, x2: w.x, y2: w.y });
      }
  }
  return n;
}
function Cc(e, t) {
  for (const [n, r] of jr(e))
    if (t.x >= r.x && t.x <= r.x + r.width && t.y >= r.y && t.y <= r.y + r.height) return n;
  return null;
}
function qs(e, t, n = _n) {
  if (!Rs(e)) return [];
  const r = jr(e), o = n / _n, i = (c, l, h, w, g) => ({ options: {
    id: c,
    name: w,
    text: g ? "+" : "",
    xPos: t.x + l - n / 2,
    yPos: t.y + h - n / 2,
    width: n,
    height: n,
    shapeHint: "rectangle",
    vectorPath: ft(n, n, n / 2),
    backgroundColor: g ? "#2f5fd0" : "#fffef8",
    foregroundColor: g ? "#ffffff" : "#2f5fd0",
    borderColor: g ? "#ffffff" : "#2f5fd0",
    borderWidth: Math.round(3 * o),
    fontSize: Math.round(22 * o)
  }, relationships: { associations: [] } }), s = [];
  for (const c of e.lanes) {
    const l = r.get(c.id);
    l && s.push(i(yr + c.id, l.x + l.width, l.y + l.height, "Draw a path from " + c.label, !0));
  }
  for (const c of _s(e))
    s.push(i(kr + c.from + "~" + c.to, c.x2, c.y2, "End of the path from " + Ct(e, c.from) + " to " + Ct(e, c.to), !1));
  return s;
}
function Mc(e, t) {
  const n = Ps(t);
  return n ? n.kind === "link" ? `Draw a path from ${Ct(e, n.from)}: drag it onto another step.` : `End of the path from ${Ct(e, n.from)} to ${Ct(e, n.to)}: drag it onto another step to move the path there.` : null;
}
function Tc(e, t, n) {
  if (n === null || t.kind === "route" && n === t.to) return { next: e };
  const r = e.lanes.find((s) => s.id === t.from);
  if (!r?.station || !e.lanes.some((s) => s.id === n)) return { next: e };
  if (n === r.id) return { next: null, refusal: "A path joins two different steps." };
  if (r.station.next.includes(n)) return { next: null, refusal: `${r.label} already leads to ${Ct(e, n)}.` };
  const o = t.kind === "route" ? r.station.next.filter((s) => s !== t.to) : r.station.next, i = e.lanes.map((s) => s.id === r.id ? { ...s, station: { ...s.station, next: [...o, n] } } : s);
  return { next: { ...e, lanes: i } };
}
function Lc(e, t) {
  const n = [], r = [];
  for (const o of t.lanes) {
    const i = e.lanes.find((c) => c.id === o.id)?.station?.next ?? [], s = o.station?.next ?? [];
    for (const c of i) s.includes(c) || n.push({ kind: "disconnect_stations", from: { id: o.id }, to: { id: c } });
    for (const c of s) i.includes(c) || r.push({ kind: "connect_stations", from: { id: o.id }, to: { id: c } });
  }
  return [...n, ...r];
}
function Ec(e, t) {
  const n = [], r = !!t.boardFocused, o = t.gripSize ?? _n, i = Math.max(24, o * $s / _n);
  for (const s of _s(e)) {
    const c = Ct(e, s.from) + " to " + Ct(e, s.to), l = `M ${s.x1} ${s.y1} L ${s.x2} ${s.y2}`, h = !r && t.picked === s.key;
    n.push(r ? { t: "path", d: l, color: "transparent", width: 3, hit: i, unlink: { cardId: s.to, waitsOn: s.from, label: "Remove the path from " + c, armed: "Tap again to remove this path" } } : { t: "path", d: l, color: h ? Zt.accept : "transparent", width: h ? 5 : 3, hit: i, pick: { key: s.key, label: "Path from " + c + (h ? ", selected" : "") } });
  }
  if (t.clamp) {
    const s = qs(e, { x: 0, y: 0 }, o).find((h) => h.options.id === t.clamp.name)?.options, c = s ? s.xPos + o + 6 : 0, l = s ? s.yPos + o / 2 + 5 : 0;
    n.push({ t: "text", x: c, y: l, text: t.clamp.text, color: Zt.refuse, size: 13, bold: !0, role: "clamp" });
  }
  return n;
}
let js = null;
const br = /* @__PURE__ */ new Set();
function pu(e) {
  js = e;
  for (const t of br) t();
}
const Fi = "#1f7a5c", Hi = "#5b9a85", Xo = "#c2410c", Nc = "#a8761b", $c = {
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
}, Gi = { canMove: !1, canSelect: !1 }, er = "A card's line joins notes and cards on its own board.", On = /* @__PURE__ */ new WeakMap();
function Pc(e) {
  const t = /^(lane|card|caption|column|image|handle|gauge)-(.+)$/.exec(e);
  return t ? { kind: t[1], key: t[2] } : null;
}
function mu(e, t, n = {}) {
  const r = Dn(n.scope);
  let o = ie(t);
  const i = n.kit, s = (a) => !!ue(a) && !i;
  if (s(o) && !n.readOnly && !n.draft && !n.still) throw new Error(`A ${o.kind} board needs its kit: pass kit: kitFor('${o.kind}') from slateboxjs/boards.`);
  const c = i?.layer(e) ?? (o.lanes[0]?.station ? mc(e, Ec) : void 0), l = n.chrome === !1 ? null : Oc(e);
  let h = 1, w = 1, g = null, y = null, C = /* @__PURE__ */ new Set(), A = null, O = null;
  const $ = !!n.draft, T = !!n.still, u = Number(n.chromeMaxScale), I = T ? 1 : Math.min(Rn, Math.max(1, Number.isFinite(u) ? u : Rn));
  let S = !!n.readOnly || $ || T;
  const M = !!n.answering, N = (a) => !!o.quiz?.questions.some((d) => d.cards.includes(a)) || o.kind === "axis" && Tn(o).includes(a);
  let F = n.release ?? null;
  const W = n.earlier ?? null, _ = (a) => M && !!i?.cardOfPart && N(i.cardOfPart(o, a) ?? ""), B = (a) => M && to(o).has(a), te = new Map(Object.entries(n.written ?? {}).filter(([, a]) => typeof a == "string").map(([a, d]) => [a, String(d)]));
  let V = S || s(o), D = !1;
  const G = /* @__PURE__ */ new Map(), Ce = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new Map(), Ze = /* @__PURE__ */ new Map(), Me = /* @__PURE__ */ new Map();
  let Q = null, X = null, Pe = null, be = null, ae = null;
  const ot = /* @__PURE__ */ new Map(), Re = /* @__PURE__ */ new Map(), sn = /* @__PURE__ */ new Map();
  let me = null, Te = null;
  function Mt(a, d) {
    Te && clearTimeout(Te.timer), Te = { name: a, reason: d, timer: setTimeout(() => {
      Te = null, D || K(O ?? o);
    }, 3e3) };
  }
  let _e = Promise.resolve(), Ht = null, le = Qi(n.layout), We = le;
  const wt = { ...n.style };
  let we = /* @__PURE__ */ new Map(), Tt = /* @__PURE__ */ new Set(), an = null, Ue = !1, Bn = n.controls ?? "off", Lt = null, Oo = null;
  const Ur = () => Kt();
  br.add(Ur);
  let ln = Vo(1), Fn = null, cn = null, Et = null, Hn = !1;
  const qe = /* @__PURE__ */ new Map();
  lt(o);
  const ee = n.origin ? { x: n.origin.x, y: n.origin.y } : _c(e), Gn = r ? r + ":" : "", De = (a) => Me.get(a) ?? (Gn ? a.startsWith(Gn) ? a.slice(Gn.length) : null : a), Qr = (a) => Le(a)?.kind === "column" && !/^column-q-/.test(De(a) ?? ""), Le = (a) => {
    const d = De(a);
    return d === null ? null : Pc(d);
  };
  function Ae(a) {
    const d = Ze.get(a);
    if (d) return d;
    const f = Gn + a;
    if (G.has(f) && !Me.has(f) || !e.nodes.one?.(f)) return f;
    const m = aa(f, (b) => !!e.nodes.one?.(b) || Me.has(b));
    return Ze.set(a, m), Me.set(m, a), console.warn(`WORKSHOP: the slate already has a note named "${f}". It stays the slate's own; the workshop draws its note as "${m}".`), m;
  }
  function dn(a, d = 1) {
    let f = [];
    try {
      f = n.avoid?.() ?? [];
    } catch (m) {
      console.warn("WORKSHOP: avoid threw; the note goes just beside the board", m);
    }
    return f.length ? bd(a, f, d) : { x: a.x, y: a.y };
  }
  function ua(a) {
    if (!a?.dayWidth) return a;
    let d = [];
    try {
      d = n.avoid?.() ?? [];
    } catch (p) {
      console.warn("WORKSHOP: avoid threw; the plan grows as it is held", p);
    }
    const { width: f, height: m } = i ? i.places(o, le) : lt(o);
    let b = 1 / 0;
    for (const p of d)
      [p.x, p.y, p.width, p.height].every(Number.isFinite) && p.x >= ee.x + f && p.y < ee.y + m && p.y + p.height > ee.y && (b = Math.min(b, p.x - 32 - ee.x));
    return Number.isFinite(b) ? { ...a, maxWidth: b } : a;
  }
  function fa(a) {
    let d = [];
    try {
      d = n.avoid?.() ?? [];
    } catch (f) {
      console.warn("WORKSHOP: avoid threw; the note stays where it was let go", f);
    }
    return d.some((f) => [f.x, f.y, f.width, f.height].every(Number.isFinite) && a.x < f.x + f.width && a.x + a.width > f.x && a.y < f.y + f.height && a.y + a.height > f.y);
  }
  function ha(a, d) {
    const f = [...On.get(e) ?? []].filter((x) => x !== Mo);
    if (!f.length) return null;
    const { id: m, note: b } = li(a, d), p = { id: m, options: b }, k = or(o, a).some((x) => o.cards.some((v) => v.id !== a && (v.id === x.parentId || v.id === x.childId)));
    for (const x of f) {
      let v = null;
      try {
        v = x.verdict(p, d);
      } catch (L) {
        console.warn("WORKSHOP: another board could not say whether it takes the card", L);
      }
      if (v) return { board: x, ...v, reason: k ? er : v.reason };
    }
    return null;
  }
  function pa(a, d, f, m) {
    const { added: b, answer: p } = Kn(d, f, "", !0), k = dn(f), x = () => {
      if (!b || e.nodes.one(b.id) !== b) return;
      let v;
      try {
        v = a.take(b, m, k);
      } catch (q) {
        console.warn("WORKSHOP: another board could not take the card", q);
      }
      if (v === "taken") return;
      const L = Math.round(k.x), E = Math.round(k.y);
      b.position?.(L, E, () => e.updateSelectionResizeRotate?.(), void 0, In() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Jo({ ...b.options, x: L, y: E })] });
    };
    !p || typeof p.then != "function" ? x() : p.then((v) => {
      v === !0 && !D && x();
    }, () => {
    });
  }
  const Ve = {
    governs(a) {
      if (G.get(a.id) !== a) return null;
      const d = Le(a.id)?.kind;
      return d === "card" && M && B(Le(a.id).key) ? { canMove: !1, canEditText: !V && !O, canConnect: !1, viewOnlyEdit: !0 } : d === "card" && M ? { canMove: !V && N(Le(a.id).key), canEditText: !1, canConnect: !1, viewOnlyMove: !0 } : d === "card" ? { canMove: !V, canEditText: !V && !O && o.kind !== "release-plan", canConnect: mn() } : d === "lane" ? { canMove: !1, canEditText: !V && !O && !M } : d === "handle" && M ? _(De(a.id)) ? { canMove: !V && !O, canEditText: !1, canConnect: !1, viewOnlyMove: !0, cursor: "ew-resize", edgePan: !1 } : Gi : d === "handle" ? { canMove: !V && !O && !M, canEditText: !1, ...!le.narrow && { cursor: i ? "ew-resize" : "grab" }, ...le.narrow && { edgePan: !1 } } : Gi;
    },
    onStart(a, d) {
      const f = Le(a.id), m = { x: d.x - (a.options.x ?? 0), y: d.y - (a.options.y ?? 0) };
      if (f.kind === "handle") {
        const k = V || O ? null : i ? i.handleDrag(o, De(a.id), m, le) : _a(De(a.id));
        return k ? (ge(), yt(), Te && (clearTimeout(Te.timer), Te = null), A = { name: De(a.id), follow: k, last: null }, !0) : !1;
      }
      const b = f.key;
      if (V || O || !o.cards.some((k) => k.id === b) || M && !N(b)) return !1;
      ge(), yt();
      let p = null;
      try {
        p = (i?.chooser ?? n.chooseCandidate)?.(o, b, m, le) ?? null;
      } catch (k) {
        console.warn("WORKSHOP: chooseCandidate threw; using the lane under the pointer", k);
      }
      return Q = { cardId: b, evaluate: p, grab: m, outcome: { kind: "home" } }, K(o, { skip: b }), !0;
    },
    onMove(a, d) {
      if (A) {
        A.last = A.follow(at(d)), K(A.last.next, { grip: A.name, layout: ua(A.last.layout) }), J(n.onPreview, A.last.next === o ? null : A.last.next);
        return;
      }
      if (!Q) return;
      const f = Vr(Q.cardId, d, Q.evaluate);
      if (Rc(f, Q.outcome)) return;
      Q.outcome = f;
      const m = f.kind === "candidate" ? f.next : null;
      K(m ?? o, { skip: Q.cardId }), J(n.onPreview, m);
    },
    onEnd(a, d) {
      if (A) {
        const { follow: k, name: x } = A, v = k(at(d));
        if (A = null, J(n.onPreview, null), v.refusal) {
          Mt(x, v.refusal), K(o), e.announce?.(v.refusal), J(n.onRefuse, { laneId: null, reason: v.refusal });
          const E = v.override && Ui(v.override.edit);
          E && yn(E, o.cards.find((q) => q.id === E)?.laneId ?? "", v.refusal, v.override);
        } else Jn(v.next, {}) || K(o);
        const L = Fo(o, De(a.id));
        return L ? { accept: !0, settle: L } : { accept: !1 };
      }
      if (!Q) return { accept: !1 };
      const { cardId: f, evaluate: m } = Q, b = Vr(f, d, m), p = o.cards.find((k) => k.id === f);
      if (Q = null, J(n.onPreview, null), b.kind === "candidate" && i) {
        if (!Jn(b.next, { cardId: f, laneId: b.laneId }, f))
          return K(o, { skip: f }), { accept: !1 };
        b.said && (Mt("card-" + f, b.said), e.announce?.(b.said));
        const k = Fo(o, De(a.id));
        return k ? { accept: !0, settle: k } : { accept: !0 };
      }
      if (b.kind === "candidate") {
        o = b.next, K(o, { skip: f });
        const k = o.lanes.find((L) => L.id === b.laneId);
        e.announce?.(`${oe(p)} moved to ${k.label}. ${vt(o, k.id)}.`);
        const x = o.rank?.lane === b.laneId ? { index: pt(o).indexOf(f) } : {};
        J(n.onChange, Be(o), { cardId: f, laneId: b.laneId, ...x });
        const v = Fo(o, De(a.id));
        return v ? { accept: !0, settle: v } : { accept: !0 };
      }
      if (b.kind === "refused") {
        const k = b.override ? b.override.to ?? i?.overrideWords?.(o, b.override.edit) : void 0;
        La(oe(p), { cardId: f, laneId: b.laneId, reason: b.reason }, k ?? (i && b.laneId === p.laneId ? "there" : void 0)), b.near && Mt("card-" + f, b.reason), i ? b.override && yn(f, b.laneId, b.reason, b.override) : b.near || yn(f, b.laneId, b.reason);
      } else if (b.kind === "outside" && nr() && !rt() && !M) {
        const k = so(o, f);
        if (!k) {
          const x = { x: a.options.x ?? 0, y: a.options.y ?? 0, width: a.options.width ?? 228, height: a.options.height ?? 76 }, v = ha(f, d);
          if (v?.reason)
            return K(o, { skip: f }), v.board.flash(v.laneId, v.reason), e.announce?.(`${oe(p)} can't go in ${v.laneLabel}. ${v.reason} It stays where it was.`), J(n.onRefuse, { cardId: f, laneId: null, reason: v.reason }), { accept: !1 };
          if (v)
            return pa(v.board, f, x, d), { accept: !0 };
          const L = fa(x);
          return Kn(f, L ? dn(x) : x, L ? " It was let go on another board, so it waits just past that board." : ""), { accept: !0 };
        }
        K(o, { skip: f }), e.announce?.(k), J(n.onRefuse, { cardId: f, laneId: null, reason: k });
      } else
        K(o, { skip: f }), b.kind === "outside" && (e.announce?.(`${oe(p)} was not dropped on a lane. It stays where it was.`), J(n.onRefuse, { cardId: f, laneId: null, reason: "" }));
      return { accept: !1 };
    },
    onCancel(a) {
      if (A) {
        A = null, J(n.onPreview, null), K(o);
        return;
      }
      const d = Q && o.cards.find((f) => f.id === Q.cardId);
      Q = null, J(n.onPreview, null), K(o, { skip: Le(a.id)?.key }), d && e.announce?.(`Move cancelled. ${oe(d)} stays where it was.`);
    },
    onTextCommit(a, d, f) {
      const m = Le(a.id);
      if (m?.kind === "card" && B(m.key)) {
        if (V || O) return !1;
        const H = to(o).get(m.key), z = $i(H, d === Po(m.key, !0) ? "" : d), re = te.get(m.key) ?? "";
        return z === re ? (K(o), !1) : (z ? te.set(m.key, z) : te.delete(m.key), e.announce?.(z ? H.private ? "Your answer is kept for you alone." : "Your answer is kept." : "Your answer is cleared."), J(n.onChange, Be(o), { cardId: m.key, write: { cardId: m.key, text: z } }), K(o), Po(m.key));
      }
      if (!m || V || O || M) return !1;
      const b = m.kind === "card" ? Sr(o.cards.find((H) => H.id === m.key) ?? {}) : null;
      b && (d = d.split(`
`).filter((H) => H.trim() !== b).join(`
`));
      let p = d.replace(/\s+/g, " ").trim();
      const k = m.kind === "card" ? to(o).get(m.key) : void 0;
      k && (p = $i({ ...k, private: !1 }, p));
      const x = m.kind === "lane" ? o.lanes.find((H) => H.id === m.key)?.label : void 0;
      x && p.endsWith("…") && x !== p && x.startsWith(p.slice(0, -1).trimEnd()) && (p = x);
      const v = [], L = ue(o), E = L && m.kind === "card" ? Fe(L).renamed(o, m.key, p) : null;
      E && (p = E.label, v.push(...E.edits));
      const q = m.kind === "lane" ? { laneId: m.key, label: p } : { cardId: m.key, label: p };
      v.unshift(m.kind === "lane" ? { kind: "rename_lane", lane: { id: m.key }, label: p } : { kind: "rename_card", card: { id: m.key }, label: p });
      const Z = Ke(o, v);
      if ("refused" in Z) {
        const { reason: H } = Z.refused;
        return e.announce?.(`${f} keeps its name. ${H}`), J(n.onRefuse, { ...m.kind === "lane" ? { laneId: m.key } : { cardId: m.key }, rename: q, reason: H }), !1;
      }
      if (JSON.stringify(Z.workshop) === JSON.stringify(o))
        return K(o), !1;
      const j = m.kind === "card";
      return j && e.beginHostStep?.(), o = Z.workshop, m.kind === "card" && Re.set(m.key, p), j && e.endHostStep?.(), K(o), e.announce?.(E ? Z.report.edits.map((H) => H.said).join(" ") : `${f} renamed to ${p}.`), J(n.onChange, Be(o), { rename: q, ...i ? { edits: v } : {} }), E ? !1 : p;
    },
    onKeyDown(a, d) {
      const f = Le(a.id);
      if (V || O || Q || A || d.ctrlKey || d.metaKey || d.altKey) return !1;
      if (be && (be.node !== a.id || !["Enter", "Escape"].includes(d.key) && d.key.toLowerCase() !== be.key) && ti(), be && d.key === "Escape")
        return d.preventDefault(), ti(), e.announce?.("Cancelled. Nothing changed."), !0;
      if (be && d.key === "Enter") {
        d.preventDefault();
        const k = be.choices[be.at];
        return be = null, J(n.onPreview, null), o = k.next, K(o), e.announce?.(k.done), J(n.onChange, Be(o), { ...f?.kind === "card" ? { cardId: f.key } : {}, edits: k.edits }), !0;
      }
      const m = i?.keyChoices?.(o, De(a.id), d.key);
      if (m) {
        d.preventDefault();
        const k = [], x = [];
        for (const E of typeof m == "string" ? [] : m) {
          const q = Ke(o, E.edits);
          "refused" in q ? x.push(`${E.said}: ${q.refused.reason}`) : k.push({ ...E, next: q.workshop, done: q.report.edits.map((Z) => Z.said).join(" ") });
        }
        if (!k.length)
          return e.announce?.(typeof m == "string" ? m : x.join(" ")), !0;
        const v = be && be.node === a.id ? (be.at + 1) % k.length : 0;
        be = { node: a.id, key: d.key.toLowerCase(), choices: k, at: v }, K(k[v].next), J(n.onPreview, k[v].next);
        const L = k.length > 1 ? ` (${v + 1} of ${k.length}). Press ${d.key.toUpperCase()} for the next,` : ". Press";
        return e.announce?.(`${k[v].said}${L} Enter to make it, Escape to cancel.`), !0;
      }
      const b = i?.keyEdit?.(o, De(a.id), { key: d.key, shiftKey: d.shiftKey });
      if (b) {
        d.preventDefault();
        const k = Ke(o, b);
        if ("refused" in k) {
          e.announce?.(k.refused.reason), J(n.onRefuse, { laneId: k.refused.laneId, ...f?.kind === "card" ? { cardId: f.key } : {}, reason: k.refused.reason });
          const x = b.length === 1 && k.refused.overridable ? Ui(b[0]) : null;
          x && yn(x, o.cards.find((v) => v.id === x)?.laneId ?? "", k.refused.reason, { edit: b[0] });
        } else Jn(k.workshop, f?.kind === "card" ? { cardId: f.key } : {});
        return !0;
      }
      if (f?.kind !== "card") return !1;
      const p = o.cards.find((k) => k.id === f.key);
      if (!p) return !1;
      if (d.key === "ArrowLeft" || d.key === "ArrowRight")
        return d.preventDefault(), ei(p.id, d.key === "ArrowLeft" ? -1 : 1), !0;
      if ((d.key === "ArrowUp" || d.key === "ArrowDown") && o.rank?.lane === p.laneId && !Xr()) {
        d.preventDefault();
        const k = pt(o), x = k.indexOf(p.id) + (d.key === "ArrowUp" ? -1 : 1);
        return x < 0 || x >= k.length ? (e.announce?.(oe(p) + (x < 0 ? " is first." : " is last.")), !0) : (o = fo(o, p.id, x), K(o), e.announce?.(oe(p) + " is number " + (x + 1) + " of " + k.length + "."), J(n.onChange, Be(o), { cardId: p.id, laneId: p.laneId, index: x }), !0);
      }
      if ((d.key === "ArrowUp" || d.key === "ArrowDown") && Xr())
        return d.preventDefault(), ei(p.id, d.key === "ArrowUp" ? -1 : 1, !0), !0;
      if (X?.cardId !== p.id) return !1;
      if (d.key === "Enter") {
        d.preventDefault();
        const { laneId: k, next: x, spot: v } = X;
        if (X = null, k === null)
          return J(n.onPreview, null), Kn(p.id, v), !0;
        const L = o;
        o = x, K(o), gt(k), J(n.onPreview, null);
        const E = o.lanes.find((q) => q.id === k);
        return e.announce?.(`${oe(p)} moved to ${E.label}. ${vt(o, k)}.`), J(n.onChange, Be(o), { cardId: p.id, laneId: k, ...i ? { edits: i.editsBetween(L, o) } : {} }), !0;
      }
      return d.key === "Escape" ? (d.preventDefault(), yt(), e.announce?.(`Move cancelled. ${oe(p)} stays where it was.`), !0) : !1;
    },
    onNotesReplaced() {
      const a = (e.getSelectedNodes?.() ?? []).filter((d) => G.get(d.id) === d).map((d) => d.id);
      Hn = a.length === 1, G.clear(), Ce.clear(), Ee.clear(), qe.clear(), Ze.clear(), Me.clear(), Q = null, X = null, K(O ?? o, { animate: !1 }), a.length === 1 && (_e = _e.then(() => {
        Hn = !1;
        const d = G.get(a[0]);
        if (!D && d && !(e.getSelectedNodes?.() ?? []).length) {
          const f = () => e.selectNodes?.([d]);
          typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
        }
        Gt();
      }));
    }
  };
  Ve.onFreeMove = (a, d) => {
    if (!un() || a.options?.isComment) return To();
    const f = fn(d), m = hn(a), b = pn(a), p = o.lanes.filter((v) => !b && _t(o, v.id, m) === null).map((v) => v.id), k = f && i?.noteUnder?.(o, at(d), le);
    k && (m.under = k), Do(m, d);
    const x = f ? b ?? _t(o, f, m) : null;
    ae && ae.noteId === a.id && ae.laneId === f && ae.refusal === x || (ae = { noteId: a.id, laneId: f, refusal: x, open: p }, it());
  }, Ve.onFreeDrop = (a, d, f) => {
    if (To(), !un() || a.options?.isComment) return;
    const m = fn(d);
    if (!m) return;
    const b = hn(a), p = i?.noteUnder?.(o, at(d), le);
    p && (b.under = p), Wo(b, d), Do(b, d);
    const k = o.lanes.find((v) => v.id === m), x = pn(a) ?? _t(o, m, b);
    return x ? (ge(!1), me = { laneId: m, reason: x, timer: setTimeout(() => ge(), 1500) }, it(), e.announce?.(`${Lo(b.label)} can't go in ${k.label}. ${x}`), J(n.onRefuse, { noteId: a.id, laneId: m, reason: x }), "refused") : ($o([{ node: a, offer: b, from: f }], m), "taken");
  }, Ve.onFreeGroupDrop = (a, d, f) => {
    if (To(), !un() || a.some((x) => x.options?.isComment)) return;
    const m = fn(d);
    if (!m) return;
    const b = o.lanes.find((x) => x.id === m), p = a.map((x) => ({ node: x, offer: Wo(hn(x), d) })), k = ba(p, m);
    if (k) {
      ge(!1), me = { laneId: m, reason: k, timer: setTimeout(() => ge(), 1500) }, it(), e.announce?.(`${ni(p.map((x) => Lo(x.offer.label)))} can't go in ${b.label}. ${k}`);
      for (const { node: x } of p) J(n.onRefuse, { noteId: x.id, laneId: m, reason: k });
      return "refused";
    }
    return $o(p.map((x, v) => ({ ...x, from: f?.[v] })), m), "taken";
  }, Ve.onFreeTextCommit = (a) => {
    if (!un() || a.options?.isComment || !e.nodes.one(a.id)) return;
    const d = a.options ?? {}, f = { x: (d.x ?? 0) + (d.width ?? 0) / 2, y: (d.y ?? 0) + (d.height ?? 0) / 2 }, m = fn(f);
    if (!m) return;
    const b = Wo(hn(a), f), p = o.lanes.find((q) => q.id === m), k = pn(a) ?? _t(o, m, b);
    if (!k) {
      $o([{ node: a, offer: b }], m);
      return;
    }
    ge(!1), me = { laneId: m, reason: k, timer: setTimeout(() => ge(), 1500) }, it(), e.announce?.(`${Lo(b.label)} can't go in ${p.label}. ${k} It is beside the board.`), J(n.onRefuse, { noteId: a.id, laneId: m, reason: k });
    const { width: x } = lt(o), v = dn({ x: ee.x + x + 32, y: d.y ?? ee.y, width: d.width ?? 0, height: d.height ?? 0 }), L = Math.round(v.x), E = Math.round(v.y);
    a.position(L, E, () => e.updateSelectionResizeRotate?.(), void 0, In() ? 0 : 180), e.broadcast?.("onNodesMove", { nodeOptions: [Jo({ ...a.options, x: L, y: E })] });
  }, Ve.undoState = () => ({ cards: o.cards.map((a) => ({ ...a })), pairs: [...ot], lines: (o.lines ?? []).map((a) => ({ ...a })) }), Ve.onUndoRestore = (a, d) => {
    if (D) return;
    const f = new Map((a?.cards ?? []).map((p) => [p.id, p])), m = new Map(a?.pairs ?? []), b = (p) => ot.get(p) ?? m.get(p) ?? p;
    for (const p of d.added) {
      const k = b(p), x = o.cards.find((L) => L.id === k);
      if (!x || f.has(k)) continue;
      o = ie({ ...o, cards: o.cards.filter((L) => L !== x), lines: Jt(o.lines, k, p) }), K(o);
      const v = J(n.onChange, Be(o), { cardId: k, cardToNote: { noteId: p }, via: "undo" });
      e.holdTrade?.(p, v), tr(v);
    }
    for (const p of d.removed) {
      const k = b(p), x = f.get(k);
      if (!x || o.cards.some((z) => z.id === k)) continue;
      const v = (a?.lines ?? []).filter((z) => z.parentId === k || z.childId === k), L = Cr(o, x), E = {
        id: k,
        label: L,
        ...x.look ? { look: x.look } : {},
        ...x.asNote ? { asNote: x.asNote } : {},
        ...v.length ? { lines: v } : {}
      }, q = [x.laneId, ...o.lanes.map((z) => z.id)].find((z) => Cn(o, z, E));
      if (!q) {
        e.announce?.(`${oe(x)} could not go back on the board: there is no room for it.`);
        continue;
      }
      o = Ca(Cn(o, q, E), k, a?.cards ?? []), k !== p && ot.set(p, k), K(o);
      const Z = o.cards.findIndex((z) => z.id === k), j = o.cards.slice(Z + 1).find((z) => z.laneId === q)?.id, H = J(n.onChange, Be(o), { cardId: k, laneId: q, noteToCard: {
        noteId: p,
        label: L,
        ...x.look ? { look: x.look } : {},
        ...x.asNote ? { asNote: x.asNote } : {},
        ...j ? { before: j } : {},
        ...v.length ? { lines: Jt(v, k, p) } : {}
      }, via: "undo" });
      e.holdTrade?.(p, H), tr(H);
    }
    for (const p of f.values()) {
      const k = o.cards.find((L) => L.id === p.id);
      if (!k || k.label === p.label || Re.get(p.id) !== k.label) continue;
      const x = [{ kind: "rename_card", card: { id: p.id }, label: p.label }], v = Ke(o, x);
      "refused" in v || (o = v.workshop, Re.set(p.id, p.label), K(o), e.announce?.(`${oe(k)} is called ${oe(p)} again.`), J(n.onChange, Be(o), { rename: { cardId: p.id, label: p.label }, ...i ? { edits: x } : {}, via: "undo" }));
    }
    Array.isArray(a?.lines) && Oa(a.lines);
  };
  let Co = !1;
  Ve.onNodeAdded = (a) => {
    D || G.get(a.id) === a || (Ni(o)?.notes?.includes(a.id) && (st.delete(a.id), queueMicrotask(() => {
      D || Promise.resolve(a.ready).then(() => {
        D || Ro(kn ?? o);
      }, () => {
      });
    })), !Co && (o.lines ?? []).some((d) => d.parentId === a.id || d.childId === a.id) && (Co = !0, queueMicrotask(() => {
      Co = !1, D || it();
    })));
  }, Ve.onLine = (a, d) => {
    D || queueMicrotask(() => {
      D || Ia(a, d);
    });
  };
  const ma = e.setDragPolicy(Ve), Mo = {
    verdict(a, d) {
      if (!un()) return null;
      const f = fn(d);
      if (!f) return null;
      const m = hn(a), b = i?.noteUnder?.(o, at(d), le);
      return b && (m.under = b), Do(m, d), { laneId: f, laneLabel: o.lanes.find((p) => p.id === f).label, reason: pn(a) ?? _t(o, f, m) };
    },
    take: (a, d, f) => Ve.onFreeDrop?.(a, d, f),
    flash(a, d) {
      D || !o.lanes.some((f) => f.id === a) || (ge(!1), me = { laneId: a, reason: d, timer: setTimeout(() => ge(), 1500) }, it());
    }
  };
  On.has(e) || On.set(e, /* @__PURE__ */ new Set()), On.get(e).add(Mo);
  const wa = n.onSelect || c || n.onRuleEdit ? e.onSelectionChange?.(() => {
    Gt(), pi(), Bn === "selected" && Kt();
  }) : void 0;
  let Un = null;
  const Kr = (a) => {
    const f = a.target?.closest?.("[data-node-id]")?.getAttribute("data-node-id") ?? null, m = f && G.has(f) ? fi(f) : null;
    m !== Un && (Un = m, pi());
  };
  c && e.element?.addEventListener?.("pointerover", Kr);
  const Yr = (a) => {
    if (X && yt(), y && !a?.target?.closest?.("[data-board-pick]") && (y = null, He && $t(He), queueMicrotask(Gt)), cn = null, Et && (clearTimeout(Et), Et = null), !a || D || typeof e.clientToWorld != "function" || typeof a.button == "number" && a.button !== 0 || a.target?.closest?.("[data-node-id], [data-connection-id]") || e.getSelectedLine?.()) return;
    const d = new Set(o.lanes.map((p) => Ae(se.lane(p.id))));
    if ((e.getSelectedNodes?.() ?? []).some((p) => !d.has(p?.id))) return;
    const f = o.lanes.flatMap((p) => [se.caption(p.id), se.column(p.id)]).map((p) => G.get(Ae(p))).filter(Boolean), m = f.length ? e.hitTestNodes?.(e.clientToWorld({ x: a.clientX, y: a.clientY }), f, { padding: 0 }) : null, b = m ? Le(m.id) : null;
    b && (cn = { pointerId: a.pointerId, laneId: b.key, x: a.clientX, y: a.clientY });
  }, Jr = (a) => {
    const d = cn;
    cn = null, !(!d || a.pointerId !== d.pointerId || Math.hypot(a.clientX - d.x, a.clientY - d.y) > 6) && (Et = setTimeout(() => {
      if (Et = null, D || Q || A || !o.lanes.some((m) => m.id === d.laneId) || (e.getSelectedNodes?.() ?? []).length || e.getSelectedLine?.() || e.element?.ownerDocument?.querySelector?.(".sb-inline-editor")) return;
      const f = G.get(Ae(se.lane(d.laneId)));
      f && e.selectNodes?.([f]);
    }, 350));
  }, Zr = () => {
    cn = null;
  };
  e.element?.addEventListener?.("pointerdown", Yr, !0), e.element?.ownerDocument?.addEventListener?.("pointerup", Jr, !0), e.element?.ownerDocument?.addEventListener?.("pointercancel", Zr, !0), $a(), K(o, { animate: !1 });
  function Vr(a, d, f) {
    const m = o.cards.find((E) => E.id === a);
    if (!m) return { kind: "outside" };
    if (i) {
      const E = at(d), q = i.refusalAt(o, a, Q?.grab ?? { x: 0, y: 0 }, E, le);
      if (q && !q.lands) return { kind: "refused", laneId: q.laneId, reason: q.reason, ...q.override && { override: q.override } };
      const { width: Z, height: j } = lt(o), H = E.y >= 0 && E.y <= j;
      if (q?.override && H && (E.x < -40 || E.x > Z + 40)) return { kind: "refused", laneId: q.laneId, reason: q.reason, override: q.override };
      if (E.x < -40 || E.y < -40 || E.x > Z + 40 || E.y > j + 40) return { kind: "outside" };
      let z = o;
      try {
        z = f?.(E) ?? o;
      } catch (re) {
        console.warn("WORKSHOP: the board kit's chooser threw", re);
      }
      return JSON.stringify(z) === JSON.stringify(o) ? q ? { kind: "refused", laneId: q.laneId, reason: q.reason, near: !0, ...q.override && { override: q.override } } : { kind: "home" } : { kind: "candidate", laneId: z.cards.find((re) => re.id === a)?.laneId ?? m.laneId, next: z, ...q && { said: q.reason } };
    }
    const b = o.lanes.map((E) => G.get(Ae(se.column(E.id)))).filter(Boolean), p = e.hitTestNodes(d, b, { padding: 6 }), k = p ? Le(p.id).key : null;
    if (!k) return { kind: "outside" };
    if (o.rank?.lane === k) {
      const E = ga(a, k, d);
      if (k === m.laneId) return E === o ? { kind: "home" } : { kind: "candidate", laneId: k, next: E };
      if (E) return { kind: "candidate", laneId: k, next: E };
    }
    if (k === m.laneId) return { kind: "home" };
    const x = Ot(o, a, k);
    if (!x) return { kind: "refused", laneId: k, reason: ut(o, a, k) ?? "That move is not available." };
    if (!f) return { kind: "candidate", laneId: k, next: x };
    let v = null;
    try {
      v = f({ x: d.x - ee.x, y: d.y - ee.y });
    } catch (E) {
      return console.warn("WORKSHOP: the candidate chooser threw; using the lane under the pointer", E), { kind: "candidate", laneId: k, next: x };
    }
    const L = v?.cards.find((E) => E.id === a)?.laneId;
    return !v || !L || L === m.laneId ? { kind: "home" } : { kind: "candidate", laneId: L, next: v };
  }
  function ga(a, d, f) {
    const m = o.cards.find((v) => v.id === a).laneId === d ? o : Ot(o, a, d);
    if (!m) return null;
    const b = nt(o, { layout: le, rows: _o() }).places.find((v) => v.laneId === d);
    if (!b) return m;
    const p = pt(m).filter((v) => v !== a).length, k = nl(at(f).y - b.y - ze.top - ze.height / 2, ze.row, p), x = fo(m, a, k);
    return x === m && m !== o ? m : x;
  }
  function Xr() {
    return i ? !1 : new Set(nt(o, { layout: le }).places.map((a) => a.row)).size > 1;
  }
  function ei(a, d, f = !1) {
    const m = o.cards.find((j) => j.id === a), b = Yi(o, a), p = X?.cardId === a && X.laneId === null ? X.side : void 0;
    if (p !== void 0) {
      if (f || d === p) return;
      const j = p > 0 ? o.lanes[o.lanes.length - 1] : o.lanes[0];
      if (yt(), j.id === m.laneId) {
        gt(j.id, O ?? o), e.announce?.(`${oe(m)} is back in ${j.label}.`);
        return;
      }
      if (b.includes(j)) {
        const z = Ot(o, a, j.id);
        X = { cardId: a, laneId: j.id, next: z }, K(z), gt(j.id, z), J(n.onPreview, z), e.announce?.(`${oe(m)} to ${j.label}: ${vt(z, j.id)}. Press Enter to move it, Escape to cancel.`);
        return;
      }
      const H = ut(o, a, j.id) ?? "That move is not available.";
      ge(), me = { laneId: j.id, reason: H, timer: setTimeout(() => ge(), 1500) }, K(O ?? o), gt(j.id, O ?? o), e.announce?.(`${oe(m)} can't move to ${j.label}. ${H}`), J(n.onRefuse, { cardId: a, laneId: j.id, reason: H });
      return;
    }
    const k = X?.cardId === a ? X.laneId : m.laneId;
    let x;
    if (f) {
      const { places: j } = nt(o, { layout: le }), H = j.find((z) => z.laneId === k);
      x = j.filter((z) => z.column === H.column && (z.row - H.row) * d > 0).sort((z, re) => (z.row - re.row) * d).map((z) => o.lanes.find((re) => re.id === z.laneId));
    } else {
      const j = o.lanes.findIndex((H) => H.id === k);
      x = d > 0 ? o.lanes.slice(j + 1) : o.lanes.slice(0, j).reverse();
    }
    const v = x[0] && !b.includes(x[0]) ? x[0] : null, L = v !== null && Pe?.cardId === a && Pe.laneId === v.id;
    if (Pe = null, v && !L) {
      const j = ut(o, a, v.id) ?? "That move is not available.", H = i ? { edit: { kind: "move_card", card: { id: a }, lane: { id: v.id } } } : void 0;
      if (!!n.confirmOverride && !V && !O && !rt() && !M && (i ? !("refused" in Ke(o, [{ ...H.edit, override: !0 }], { actor: { by: "check", via: "chat" } })) : qn(o, a, v.id, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) !== null)) {
        ge(), yt(), me = { laneId: v.id, reason: j, timer: setTimeout(() => ge(), 1500) }, K(O ?? o), gt(v.id, O ?? o), e.announce?.(`${oe(m)} can't move to ${v.label} by this board's rules. ${j} Move it anyway? Cancel, then press the arrow again to pass over it.`), Pe = { cardId: a, laneId: v.id }, yn(a, v.id, j, H);
        return;
      }
    }
    const E = x.find((j) => b.includes(j)), q = v && E ? `${oe(m)} can't go in ${v.label}: ${ut(o, a, v.id) ?? "that move is not available."} ` : "";
    if (ge(), !E) {
      const j = x[0];
      if (!j) {
        if (!f && nr()) {
          const z = so(o, a);
          if (z) {
            e.announce?.(z), J(n.onRefuse, { cardId: a, laneId: null, reason: z });
            return;
          }
          ya(m, d);
          return;
        }
        e.announce?.(`${oe(m)} has no lane to move to on that side.`);
        return;
      }
      const H = ut(o, a, j.id) ?? "That move is not available.";
      me = { laneId: j.id, reason: H, timer: setTimeout(() => ge(), 1500) }, K(X?.next ?? O ?? o), gt(j.id, X?.next ?? O ?? o), e.announce?.(`${oe(m)} can't move to ${j.label}. ${H}`), J(n.onRefuse, { cardId: a, laneId: j.id, reason: H });
      return;
    }
    if (E.id === m.laneId) {
      yt(), gt(E.id, O ?? o), e.announce?.(`${oe(m)} is back in ${E.label}.`);
      return;
    }
    const Z = Ot(o, a, E.id);
    X = { cardId: a, laneId: E.id, next: Z }, K(Z), gt(E.id, Z), J(n.onPreview, Z), e.announce?.(`${q}${oe(m)} to ${E.label}: ${vt(Z, E.id)}. Press Enter to move it, Escape to cancel.`);
  }
  function gt(a, d = o) {
    const f = i ? Pa(d, se.column(a)) : nt(d, { layout: le, rows: _o() }).places.find((v) => v.laneId === a), m = e.canvas?.viewbox?.();
    if (!f || !m || !(m.width > 0) || !(m.height > 0)) return;
    const b = 16, p = (v, L, E, q) => L + b * 2 >= q || v - b < E ? v - b - E : v + L + b > E + q ? v + L + b - (E + q) : 0, k = p(ee.x + f.x, f.width, m.x, m.width), x = p(ee.y + f.y, f.height, m.y, m.height);
    (k || x) && e.panBy?.({ x: k, y: x });
  }
  function Gt() {
    if (!n.onSelect || Hn) return;
    const a = D ? [] : e.getSelectedNodes?.() ?? [], d = a.length === 1 && G.get(a[0].id) === a[0] ? Le(a[0].id) : null;
    y && a.some((k) => !C.has(k.id)) && (y = null, He && $t(He));
    const [f, m] = y ? y.split(">") : [], b = d?.kind === "card" ? { cardId: d.key } : d?.kind === "lane" ? { laneId: d.key } : f && m && !d ? { path: { from: f, to: m } } : null, p = b ? JSON.stringify(b) : null;
    p !== an && (an = p, J(n.onSelect, b));
  }
  function ti() {
    be && (be = null, K(o), J(n.onPreview, null));
  }
  function yt() {
    X && (X = null, J(n.onPreview, null), K(O ?? o));
  }
  function ya(a, d) {
    const { width: f } = lt(o), m = G.get(Ae(se.card(a.id)))?.options, b = m?.width ?? 228, p = dn({
      x: d > 0 ? ee.x + f + 32 : ee.x - b - 32,
      y: m?.y ?? ee.y,
      width: b,
      height: m?.height ?? 76
    }, d), k = Vi(o, a.id);
    X = { cardId: a.id, laneId: null, side: d, spot: p, next: o }, K(o), J(n.onPreview, k), e.announce?.(`${oe(a)} to the canvas, outside the lanes: it becomes an ordinary note. Press Enter to move it, Escape to cancel.`);
  }
  function rt() {
    return !!(e.isReadOnly?.() || e.isCommentOnly?.());
  }
  function un() {
    return !D && !V && !O && !Q && !rt() && !M && nr();
  }
  function To() {
    ae && (ae = null, D || it());
  }
  function fn(a) {
    const d = o.lanes.map((m) => G.get(Ae(se.column(m.id)))).filter(Boolean), f = e.hitTestNodes(a, d, { padding: 6 });
    return f ? Le(f.id)?.key ?? null : null;
  }
  function hn(a) {
    const d = a.options ?? {}, f = Bs({
      backgroundColor: d.backgroundColor,
      textColor: d.fontColor,
      fontFamily: d.fontFamily,
      fontSize: d.fontSize,
      borderColor: d.borderColor,
      borderWidth: d.borderWidth
    }), m = String(d.text ?? ""), b = m.replace(/\s+/g, " ").trim(), p = {};
    m.trim() !== b && m.length <= 4e3 && (p.text = m.trim()), typeof d.shape == "string" && /^[a-z]{1,24}$/i.test(d.shape) && (p.shape = d.shape);
    for (const x of ["width", "height"]) Number.isFinite(d[x]) && d[x] >= 10 && d[x] <= 4e3 && (p[x] = Math.round(d[x]));
    if (Ar(d.image)) {
      p.image = { src: d.image };
      for (const [x, v] of [["width", "imageOrigWidth"], ["height", "imageOrigHeight"]])
        Number.isFinite(d[v]) && d[v] >= 1 && d[v] <= 2e4 && (p.image[x] = d[v]);
    }
    d.link?.data && Ki({ ...d.link.type ? { type: d.link.type } : {}, data: d.link.data, ...typeof d.link.show == "boolean" ? { show: d.link.show } : {} }) && (p.link = { ...d.link.type ? { type: d.link.type } : {}, data: d.link.data, ...typeof d.link.show == "boolean" ? { show: d.link.show } : {} });
    const k = ka(a);
    return { id: a.id, label: b, ...f ? { look: f } : {}, ...Object.keys(p).length ? { asNote: p } : {}, ...k.length ? { lines: k } : {} };
  }
  function ka(a) {
    const d = /* @__PURE__ */ new Map(), f = (m) => typeof m == "string" && !!G.get(m) && G.get(m) === e.nodes.one(m);
    for (const m of a.relationships?.getAssociations?.() ?? [])
      (m.targetPoint || !f(m.childId)) && d.set(m.id, wn(m));
    for (const m of e.nodes?.allNodes ?? [])
      if (!(m === a || f(m.id)))
        for (const b of m.relationships?.getAssociations?.() ?? [])
          b.childId === a.id && !b.targetPoint && d.set(b.id, wn(b));
    for (const m of or(o, a.id)) d.set(m.id, m);
    return [...d.values()];
  }
  function ni(a) {
    return a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a.at(-1) : a[0] ?? "";
  }
  function ba(a, d) {
    for (const { node: p } of a) {
      const k = pn(p);
      if (k) return k;
    }
    const f = o.lanes.find((p) => p.id === d), m = mt(o, d);
    if (f.capacity !== void 0 && !f.station && m + a.length > f.capacity) {
      const p = f.capacity - m;
      return p > 0 ? `It has room for ${p} more ${p === 1 ? "card" : "cards"}.` : `It already holds ${m} of ${f.capacity} ${f.capacity === 1 ? "card" : "cards"}.`;
    }
    let b = o;
    for (const { offer: p } of a) {
      const k = _t(b, d, p);
      if (k) return k;
      b = Cn(b, d, p);
    }
    return null;
  }
  function pn(a) {
    if (a.options?.image && !Ar(a.options.image)) return "A note with a picture kept in the page itself stays a note.";
    const d = a.options?.link;
    return d?.data && !Ki({ ...d.type ? { type: d.type } : {}, data: d.data }) ? "A note with this link stays a note." : va(a) ? er : null;
  }
  function Ut(a) {
    return !!a && G.get(a.id) !== a && !!e.isDerivedNode?.(a);
  }
  function va(a) {
    for (const d of a.relationships?.getAssociations?.() ?? [])
      if (!d.targetPoint && Ut(e.nodes.one(d.childId))) return !0;
    for (const d of e.nodes?.allNodes ?? [])
      if (!(d === a || !Ut(d))) {
        for (const f of d.relationships?.getAssociations?.() ?? []) if (f.childId === a.id && !f.targetPoint) return !0;
      }
    return !1;
  }
  const Lo = (a) => a || "This note", oe = (a) => a.label || "The empty card", oi = (a) => {
    const d = String(a ?? "").toLowerCase();
    return d === "" || d === "rectangle" || d === "roundedrectangle" ? null : $c[d] ?? "shape";
  }, Eo = (a) => (/^[aeiou]/i.test(a) ? "an " : "a ") + a, ri = (a) => {
    const d = a.flatMap((f) => {
      const m = oi(f.asNote?.shape);
      return m ? [{ card: f, word: m }] : [];
    });
    if (!d.length) return "";
    if (a.length === 1) {
      const { word: f } = d[0];
      return f === "shape" ? " It had its own shape: drag it off the board to get it back." : ` It was ${Eo(f)}: drag it off the board to get its ${f} back.`;
    }
    return " " + d.map(({ card: f, word: m }) => m === "shape" ? `${oe(f)} had its own shape` : `${oe(f)} was ${Eo(m)}`).join("; ") + ": drag a card off the board to get its shape back.";
  }, xa = (a) => {
    const d = oi(a);
    return d ? d === "shape" ? " It has its shape back." : ` It is ${Eo(d)} again.` : "";
  };
  function mn() {
    return !D && !V && !O && !rt() && !M && td(o);
  }
  function wn(a) {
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
      const b = a[m];
      b != null && b !== "" && (d[m] = b);
    }
    for (const m of ["sourceAnchor", "targetAnchor"]) {
      const b = a[m];
      b && Number.isFinite(b.x) && Number.isFinite(b.y) && (d[m] = { x: b.x, y: b.y });
    }
    const f = a.targetPoint;
    return f && Number.isFinite(f.x) && Number.isFinite(f.y) && (d.targetPoint = { x: f.x, y: f.y }, delete d.targetAnchor), d;
  }
  function ii(a, d) {
    const f = { ...a };
    return f.showParentArrow = d.showChildArrow ?? !0, f.showChildArrow = d.showParentArrow ?? !1, delete f.sourceAnchor, delete f.targetAnchor, d.targetAnchor && (f.sourceAnchor = d.targetAnchor), d.sourceAnchor && (f.targetAnchor = d.sourceAnchor), f;
  }
  function si(a) {
    if (!a || e.nodes.one(a.id) !== a) return null;
    if (G.get(a.id) === a) {
      const d = Le(a.id);
      return d?.kind === "card" && o.cards.some((f) => f.id === d.key) ? d.key : null;
    }
    return a.options?.isComment || Ut(a) ? null : a.id;
  }
  function No(a, d) {
    if (a.cards.some((m) => m.id === d)) {
      const m = G.get(Ae(se.card(d)));
      return m?.relationships && m.svgGroup ? m : null;
    }
    const f = e.nodes.one(d);
    return f && G.get(d) !== f && !Ut(f) && f.svgGroup ? f : null;
  }
  function ai(a) {
    const d = [];
    for (const f of a) {
      const m = e.nodes.one(f.parentId);
      if (!m?.relationships || G.get(m.id) === m || m.relationships.hasAssociationId?.(f.id)) continue;
      if (f.targetPoint) {
        const k = m.relationships.addFloatingAssociation(f.targetPoint, An(f));
        d.push({ type: "addRelationship", data: { ...k } });
        continue;
      }
      const b = e.nodes.one(f.childId);
      if (!b || G.get(b.id) === b) continue;
      const p = m.relationships.addAssociation(b, An(f));
      d.push({ type: "addRelationship", data: { ...p } });
    }
    return d;
  }
  function Aa(a) {
    const d = /* @__PURE__ */ new Set();
    for (const f of a.lines ?? []) {
      if (f.targetPoint) {
        const q = No(a, f.parentId);
        if (!q || G.get(q.id) !== q) continue;
        const Z = { ...f, parentId: q.id }, j = JSON.stringify(Z);
        d.add(f.id);
        const H = qe.get(f.id);
        if (H && H.key === j && H.holder === q && !H.other && q.relationships.hasAssociationId?.(f.id)) continue;
        H && e.nodes.one(H.holder.id) === H.holder && H.holder.relationships?.removeAssociation?.(f.id), q.relationships.addFloatingAssociation(f.targetPoint, An(Z)), qe.set(f.id, { holder: q, other: null, swapped: !1, key: j });
        continue;
      }
      const m = No(a, f.parentId), b = No(a, f.childId);
      if (!m || !b || m === b) continue;
      const p = G.get(m.id) !== m, k = p ? b : m, x = p ? m : b, v = p ? ii({ ...f, parentId: k.id, childId: x.id }, f) : { ...f, parentId: k.id, childId: x.id }, L = JSON.stringify(v);
      d.add(f.id);
      const E = qe.get(f.id);
      E && E.key === L && E.holder === k && E.other === x && k.relationships.hasAssociationId?.(f.id) || (E && e.nodes.one(E.holder.id) === E.holder && E.holder.relationships?.removeAssociation?.(f.id), k.relationships.addAssociation(x, An(v)), qe.set(f.id, { holder: k, other: x, swapped: p, key: L }));
    }
    for (const [f, m] of [...qe])
      d.has(f) || (e.nodes.one(m.holder.id) === m.holder && m.holder.relationships?.hasAssociationId?.(f) && m.holder.relationships.removeAssociation(f), qe.delete(f));
  }
  function Qn(a) {
    const d = a.parentId ? e.nodes.one(a.parentId) : null, f = a.id ?? a.childId;
    !d?.relationships || !f || e.withPolicyAuthority(() => {
      (d.relationships.hasAssociationId?.(f) || !a.id) && d.relationships.removeAssociation(f);
    });
  }
  let gn = null;
  function Ia(a, d) {
    if (a === "addRelationship") {
      if (qe.get(d?.id)?.holder.id === d?.parentId) return;
      const f = !!d?.targetPoint, m = e.nodes.one(d?.parentId), b = f ? null : e.nodes.one(d?.childId), p = si(m), k = f ? null : si(b);
      if (Ut(m)) return;
      const x = gn?.lineId === d?.id ? o.lines?.find((Z) => Z.id === d?.id) : void 0;
      x && (gn = null);
      const v = (Z) => {
        Qn(d), x && K(O ?? o), e.announce?.(Z), J(n.onRefuse, { reason: Z, laneId: null });
      };
      if (!mn()) {
        Qn(d), x && K(O ?? o);
        return;
      }
      if (Ut(b)) return v(er);
      if (!p || !k && !f) return v(x ? "A card's line ends on a note or another card, so that end went back." : "A line from a card ends on a note or another card.");
      const L = f ? String(d.childId) : k;
      if (x) {
        const Z = o.cards.some((re) => re.id === p), j = !f && o.cards.some((re) => re.id === k);
        if (!Z && !j) return Nt({ remove: x.id });
        const H = { ...wn(d), id: x.id, parentId: p, childId: L }, z = Ln(o, H);
        if (z) return v(z);
        Qn(d), Nt({ set: H });
        return;
      }
      const E = ta(o, p, L, wn(d)), q = Ln(o, E);
      if (q) return v(q);
      Qn(d), Nt({ set: E });
      return;
    }
    if (a === "removeRelationship") {
      const f = [...qe].find(([b, p]) => (b === d?.id || !d?.id && p.other?.id === d?.childId) && p.holder.id === d?.parentId)?.[0];
      if (!f) return;
      const m = qe.get(f);
      if (qe.delete(f), e.nodes.one(m.holder.id) !== m.holder || m.other && e.nodes.one(m.other.id) !== m.other || !mn())
        return mn() || D ? void 0 : K(O ?? o);
      gn = { lineId: f }, queueMicrotask(() => {
        D || gn?.lineId !== f || (gn = null, Nt({ remove: f }));
      });
      return;
    }
    if (a === "onLinePropertiesChanged")
      for (const f of Array.isArray(d) ? d : [d]) {
        const m = [...qe].find(([E, q]) => E === f?.associationId && q.holder.id === f?.id);
        if (!m) continue;
        const [b, p] = m, k = o.lines?.find((E) => E.id === b), x = p.holder.relationships?.getAssociations?.().find((E) => E.id === b);
        if (!k || !x) continue;
        if (!mn()) {
          K(O ?? o);
          continue;
        }
        const v = wn(x), L = p.swapped ? ii({ ...v, id: k.id, parentId: k.parentId, childId: k.childId }, v) : { ...v, id: k.id, parentId: k.parentId, childId: k.childId };
        JSON.stringify(Sa(L)) !== JSON.stringify(k) && (qe.set(b, { ...p, key: "" }), Nt({ set: L }));
      }
  }
  function Sa(a) {
    return ao({ ...o, lines: [] }, a)?.lines?.[0] ?? null;
  }
  function Nt(a) {
    const d = o.lines?.find((x) => x.id === ("set" in a ? a.set.id : a.remove)), f = "set" in a ? ao(o, a.set) : Xi(o, a.remove);
    if (!f || f === o) return;
    e.beginHostStep?.(), o = f, e.endHostStep?.(), K(O ?? o);
    const m = "set" in a ? a.set : d, b = [m.parentId, m.childId].map((x) => o.cards.find((v) => v.id === x)?.label ?? e.nodes.one(x)?.options?.text?.replace(/\s+/g, " ").trim() ?? ""), p = (x) => b[x] || (x === 1 && m.targetPoint ? "a point on the canvas" : "a note");
    e.announce?.("set" in a ? d ? `The line from ${p(0)} to ${p(1)} changed.` : m.targetPoint ? `${p(0)} has a line to a point on the canvas.` : `${p(0)} is joined to ${p(1)}.` : `The line from ${p(0)} to ${p(1)} was taken away.`);
    const k = J(n.onChange, Be(o), { line: a });
    tr(k, () => {
      if (D || o !== f) return;
      const x = d ? ao(o, d) : "set" in a ? Xi(o, a.set.id) : null;
      x && (o = x, K(O ?? o));
    });
  }
  function Oa(a) {
    const d = new Map(a.map((m) => [m.id, m])), f = new Map((o.lines ?? []).map((m) => [m.id, m]));
    for (const m of f.keys()) d.has(m) || Nt({ remove: m });
    for (const [m, b] of d)
      JSON.stringify(f.get(m)) !== JSON.stringify(b) && Ln(o, b) === null && Nt({ set: b });
  }
  function $o(a, d) {
    let f = o;
    const m = /* @__PURE__ */ new Map(), b = a.map(({ node: v, offer: L, from: E }) => {
      let q = L.lines;
      for (const [H, z] of m) q = Jt(q, H, z);
      f = Cn(f, d, { ...L, ...q ? { lines: q } : {} });
      const Z = f.cards[f.cards.length - 1];
      Z.id !== v.id && m.set(v.id, Z.id);
      const j = { ...v.options ?? {}, ...E ? { x: E.x, y: E.y } : {} };
      return { node: v, card: Z, kept: j, lines: Jt(q ?? [], v.id, Z.id), under: L.under, day: L.day };
    });
    e.beginHostStep?.(), o = f;
    let p = o;
    for (const { node: v, card: L } of b)
      L.id !== v.id && ot.set(v.id, L.id), sn.set(Ae(se.card(L.id)), { x: v.options?.x ?? 0, y: v.options?.y ?? 0 }), Qt(() => e.removeNode(v.id));
    e.endHostStep?.(), K(o), Ma(Ae(se.card(b[0].card.id)));
    const k = b.length === 1 && Zi(o, b[0].card) === "" && b[0].card.label ? b[0].card : null;
    k && Ta(Ae(se.card(k.id)), k.label);
    const x = o.lanes.find((v) => v.id === d);
    e.announce?.(b.length === 1 ? `${oe(b[0].card)} is now a card in ${x.label}. ${vt(o, d)}.${ri([b[0].card])}` : `${ni(b.map(({ card: v }) => oe(v)))} are now cards in ${x.label}. ${vt(o, d)}.${ri(b.map(({ card: v }) => v))}`);
    for (const { node: v, card: L, kept: E, lines: q, under: Z, day: j } of b) {
      const H = { cardId: L.id, laneId: d, noteToCard: {
        noteId: v.id,
        label: Cr(o, L),
        ...Z && { under: Z },
        ...j !== void 0 && { day: j },
        ...L.look ? { look: L.look } : {},
        ...L.asNote ? { asNote: L.asNote } : {},
        ...q.length ? { lines: q } : {}
      } }, z = () => {
        o !== p || !o.cards.some((de) => de.id === L.id) || (o = ie({ ...o, cards: o.cards.filter((de) => de.id !== L.id), lines: Jt(o.lines, L.id, v.id) }), p = o, K(o));
      }, re = J(n.onChange, Be(o), H);
      e.holdTrade?.(v.id, re), ci(re, () => {
        e.sendHeld?.([{ type: "onNodeDeleted", data: { id: v.id, isComment: !1 } }]);
      }, () => {
        if (!D) {
          if (z(), !e.nodes.one(E.id)) {
            e.beginHostStep?.();
            const de = Qt(() => e.addNode({ ...E }));
            de && (de.announcedByCreator = !0), e.endHostStep?.();
            const kt = Jt(q, L.id, v.id).filter((he) => !o.cards.some((ve) => ve.id === he.parentId || ve.id === he.childId));
            de?.ready?.then?.(() => {
              D || Qt(() => ai(kt));
            });
          }
          e.announce?.(`${oe(L)} could not be saved as a card. It is a note on the canvas again.`);
        }
      }, () => {
        D || (z(), e.keepTrade?.(v.id), e.announce?.(`Someone else put ${oe(L)} on the board first.`));
      });
    }
  }
  function li(a, d) {
    const f = o.cards.find((E) => E.id === a), m = Ce.get(Ae(se.card(a))) ?? {}, b = zs(f), p = e.nodes.one(b) ? "node_" + Math.random().toString(36).slice(2, 11) + "_" + Date.now() : b, k = (wt.cornerRadius ?? 0) > 0, x = f.asNote, v = Zi(o, f), L = {
      id: p,
      x: Math.round(d.x),
      y: Math.round(d.y),
      width: x?.width ?? m.width ?? 228,
      height: x?.height ?? m.height ?? 76,
      text: v,
      shape: x?.shape ?? (k ? "roundedrectangle" : "rectangle"),
      backgroundColor: f.look?.backgroundColor ?? m.backgroundColor,
      fontColor: f.look?.textColor ?? m.foregroundColor,
      fontSize: f.look?.fontSize ?? m.fontSize,
      borderColor: f.look?.borderColor ?? m.borderColor,
      borderWidth: f.look?.borderWidth ?? m.borderWidth,
      ...f.look?.fontFamily ?? m.fontFamily ? { fontFamily: f.look?.fontFamily ?? m.fontFamily } : {}
    };
    x?.image && Object.assign(L, {
      image: x.image.src,
      ...x.image.width ? { imageOrigWidth: x.image.width } : {},
      ...x.image.height ? { imageOrigHeight: x.image.height } : {}
    }), x?.link && (L.link = { ...x.link });
    for (const E of Object.keys(L)) L[E] === void 0 && delete L[E];
    return { id: p, note: L };
  }
  function Kn(a, d, f = "", m = !1) {
    const b = o.cards.find((he) => he.id === a), p = o.lanes.find((he) => he.id === b.laneId), k = o.cards.findIndex((he) => he.id === a), x = o.cards.slice(k + 1).find((he) => he.laneId === b.laneId)?.id, { id: v, note: L } = li(a, d), E = b.asNote, q = or(o, a), { leave: Z } = id(o, a, v), j = Vi(o, a, v);
    e.beginHostStep?.(), o = j;
    const H = o;
    v !== a ? ot.set(v, a) : ot.delete(v);
    const z = Qt(() => e.addNode(L));
    z && (z.announcedByCreator = !0), e.endHostStep?.(), K(o);
    const re = Promise.resolve(z?.ready).then(() => D || !z || e.nodes.one(v) !== z ? [] : Qt(() => ai(Z))).catch(() => []);
    z?.ready?.then?.(() => {
      if (D || e.nodes.one(v) !== z) return;
      const he = () => e.selectNodes?.([z]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(he) : he();
    }), m || e.announce?.(`${oe(b)} is now a note on the canvas.${f} ${p.label}: ${vt(o, p.id)}.${xa(E?.shape)}`);
    const de = () => {
      e.nodes.one(v) === z && (e.beginHostStep?.(), Qt(() => e.removeNode(v)), e.endHostStep?.());
    }, kt = J(n.onChange, Be(o), { cardId: a, cardToNote: { noteId: v } });
    return e.holdTrade?.(v, kt), ci(kt, () => {
      re.then((he) => {
        z && e.nodes.one(v) === z && e.sendHeld?.([{ type: "onNodeAdded", data: { id: v, nodeOptions: Jo(z.options) } }, ...he]);
      });
    }, () => {
      if (!D) {
        if (de(), o === H && !o.cards.some((he) => he.id === a)) {
          const he = {
            id: a,
            label: b.label,
            ...b.look ? { look: b.look } : {},
            ...b.asNote ? { asNote: b.asNote } : {},
            ...q.length ? { lines: q } : {}
          }, ve = Cn(o, b.laneId, he, x);
          ve && (o = ve, K(o));
        }
        e.announce?.(`${oe(b)} could not be saved as a note. It is a card again.`);
      }
    }, () => {
      D || (de(), e.keepTrade?.(v), e.announce?.(`Someone else took ${oe(b)} off the lanes first.`));
    }), { added: z, answer: kt };
  }
  function Ca(a, d, f) {
    const m = f.map((v) => v.id), b = m.indexOf(d), p = a.cards.find((v) => v.id === d);
    if (b < 0 || !p) return a;
    const k = a.cards.filter((v) => v !== p), x = k.findIndex((v) => m.indexOf(v.id) > b);
    return k.splice(x < 0 ? k.length : x, 0, p), ie({ ...a, cards: k });
  }
  function Ma(a) {
    _e = _e.then(() => {
      const d = G.get(a);
      if (D || !d) return;
      const f = () => e.selectNodes?.([d]);
      typeof e.withoutAnnouncements == "function" ? e.withoutAnnouncements(f) : f();
    });
  }
  function Ta(a, d) {
    _e = _e.then(() => {
      const f = G.get(a);
      D || V || M || !f?.editor?.startInline || f.editor.startInline({ text: d, caret: "all" });
    });
  }
  function Qt(a) {
    return typeof e.onlyHere == "function" ? e.onlyHere(a) : a();
  }
  function ci(a, d, f, m) {
    if (!a || typeof a.then != "function") return d();
    const b = a.then((p) => {
      p === !0 ? d() : p === !1 ? f() : p === "taken" && m();
    }, () => f());
    e.holdUntil?.(b);
  }
  function yn(a, d, f, m) {
    if (!n.confirmOverride || V || O || rt() || M) return;
    const b = { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }, p = (j, H) => {
      if (!m) {
        const re = qn(j, a, d, H);
        return re && { next: re };
      }
      const z = Ke(j, [{ ...m.edit, override: !0 }], { actor: { by: H.by, via: "chat" }, now: H.at });
      return "refused" in z ? null : { next: z.workshop, said: z.report.edits.map((re) => re.said).join(" ") };
    }, k = p(o, b);
    if (!k) return;
    const x = o.cards.find((j) => j.id === a), v = o.lanes.find((j) => j.id === d);
    if (!x) return;
    const L = k.next.cards.find((j) => j.id === a)?.override?.sentence ?? f, E = m?.to ?? (m && i?.overrideWords?.(o, m.edit));
    let q;
    const Z = { cardId: a, laneId: d, card: x.label, lane: v?.label ?? "", reason: L, ...E && { to: E } };
    try {
      q = n.confirmOverride(Z);
    } catch (j) {
      console.error("WORKSHOP: confirmOverride threw", j);
      return;
    }
    Promise.resolve(q).then((j) => {
      if (j !== !0 || D || V || O || rt()) return;
      const H = o.cards.find((de) => de.id === a), z = H && p(o, { by: J(n.overrideBy) || "You", at: (/* @__PURE__ */ new Date()).toISOString() });
      if (!H || !z) {
        e.announce?.(`${H ? oe(H) : "That card"} can't be moved ${E ?? "to " + (v?.label ?? "there")} now.`);
        return;
      }
      o = z.next, K(o), e.announce?.(z.said ?? `${oe(H)} moved to ${v?.label ?? ""} anyway. ${L}`);
      const re = o.cards.find((de) => de.id === a)?.laneId ?? d;
      J(n.onChange, Be(o), { cardId: a, laneId: re, override: !0, reason: L, ...m && { edits: [{ ...m.edit, override: !0 }] } });
    }, () => {
    });
  }
  function La(a, d, f) {
    ge(!1), me = { laneId: d.laneId, reason: d.reason, timer: setTimeout(() => ge(), 1500) }, K(o, { skip: d.cardId });
    const m = o.lanes.find((b) => b.id === d.laneId);
    e.announce?.(`${a || "The empty card"} can't move ${f ?? "to " + (m?.label ?? "that lane")}. ${d.reason}`), J(n.onRefuse, d);
  }
  function ge(a = !0) {
    me && (clearTimeout(me.timer), me = null, a && !D && it());
  }
  function it() {
    K(Q && Q.outcome.kind === "candidate" ? Q.outcome.next : X?.next ?? O ?? o, { skip: Q?.cardId });
  }
  function Po(a, d = !1) {
    const f = o.cards.find((m) => m.id === a)?.label ?? "";
    return d ? f : te.get(a) || f;
  }
  const st = /* @__PURE__ */ new Map();
  function Ro(a) {
    const d = Ni(a), f = new Set(D ? [] : d?.notes ?? []), m = M || V, b = a.kind === "axis" ? Tn(a).every((v) => a.cards.find((L) => L.id === v)?.at !== void 0) : a.quiz ? a.quiz.questions.every((v) => v.cards.every((L) => a.cards.find((E) => E.id === L)?.laneId !== a.quiz.tray)) : !0, p = d?.after === "host" ? !!F : d?.after === "all-placed" ? b : a.kind === "axis" ? Tn(a).some((v) => a.cards.find((L) => L.id === v)?.at !== void 0) && b : As(a), k = [];
    for (const v of /* @__PURE__ */ new Set([...st.keys(), ...f])) {
      const L = e.nodes?.one?.(v);
      if (!L) {
        f.has(v) || st.delete(v);
        continue;
      }
      const E = f.has(v) ? m ? p ? 1 : 0 : 0.55 : 1, q = st.get(v) ?? 1;
      E !== q && (L.setNoteOpacity?.(E, { duration: q === 0 && E === 1 && !In() ? 420 : 0 }), q === 0 && E === 1 && k.push(String(L.options?.text ?? "").trim())), L.svgGroup?.node?.toggleAttribute?.("data-workshop-reveal", f.has(v)), f.has(v) ? st.set(v, E) : st.delete(v);
    }
    const x = k.filter(Boolean).join(" ");
    x && e.announce?.("Revealed: " + x);
  }
  function di(a) {
    const d = mi(a, _o()), f = new Map(d.map((p) => [p.options.id, p.options]));
    if (M) for (const p of to(a).keys()) {
      const k = f.get(se.card(p));
      if (!k) continue;
      const x = te.get(p);
      if (k.text = Po(p), k.textYAlign = x ? "top" : "middle", k.textXAlign = x ? "left" : "center", !x) {
        k.textOpacity = 0.62;
        continue;
      }
      delete k.textOpacity;
      const v = a.cards.find((ve) => ve.id === p), L = a.cards.filter((ve) => ve.laneId === v?.laneId), E = Math.max(13, Math.min(Number(k.fontSize) || 15, We.writeCardHeight ? 20 : 15)), q = Number(k.width) || 0, Z = Number(k.height) || 0, j = Math.max(1, Math.floor((q - 24) / (E * 0.47))), H = x.split(/\s+/).reduce((ve, vn) => {
        const Ho = ve[ve.length - 1];
        return Ho && (Ho + " " + vn).length <= j ? ve[ve.length - 1] = Ho + " " + vn : ve.push(vn), ve;
      }, []).reduce((ve, vn) => ve + Math.max(1, Math.ceil(vn.length / j)), 0), z = Math.ceil(H * E * 1.3 + 24);
      if (k.fontSize = E, z <= Z || L[L.length - 1]?.id !== p) continue;
      const re = (ve) => Number(/^M\s*([\d.]+)\s+0\s+H/.exec(String(ve ?? ""))?.[1] ?? 0);
      k.height = z, k.vectorPath && (k.vectorPath = ft(q, z, re(k.vectorPath)));
      const de = v && f.get(se.column(v.laneId));
      if (!de) continue;
      const kt = Number(k.yPos) + z + 10, he = Number(de.yPos);
      kt > he + Number(de.height) && (de.height = kt - he, de.vectorPath && (de.vectorPath = ft(Number(de.width), de.height, re(de.vectorPath))));
    }
    const m = (p, k, x, v = !1) => {
      const L = f.get(se.column(p));
      L && (L.borderColor = k, L.borderWidth = x, delete L.borderStyle);
      const E = v && f.get(se.lane(p));
      E && (E.borderColor = k, E.borderWidth = x);
    }, b = Q?.cardId ?? X?.cardId;
    if (we = /* @__PURE__ */ new Map(), b) {
      const p = o.cards.find((v) => v.id === b)?.laneId, k = Yi(o, b);
      if (!i || i.laneCues)
        for (const v of k) v.id !== p && (m(v.id, Hi, 2), we.set(v.id, "open"));
      if (i?.laneCues) {
        for (const v of o.lanes) if (!k.includes(v)) {
          const L = f.get(se.column(v.id));
          L && (L.backgroundColor = "#e9e8e2"), we.set(v.id, "closed");
        }
      }
      const x = Q ? Q.outcome : X?.laneId ? { kind: "candidate", laneId: X.laneId } : null;
      x?.kind === "candidate" && (m(x.laneId, Fi, 3, !0), we.set(x.laneId, "over")), x?.kind === "refused" && (m(x.laneId, Xo, 3), we.set(x.laneId, "refused"));
    }
    if (ae && !b) {
      for (const p of ae.open) p !== ae.laneId && (m(p, Hi, 2), we.set(p, "open"));
      ae.laneId && !ae.refusal && (m(ae.laneId, Fi, 3, !0), we.set(ae.laneId, "over")), ae.laneId && ae.refusal && (m(ae.laneId, Xo, 3), we.set(ae.laneId, "refused"));
    }
    if (X?.laneId === null && X.spot) {
      const p = f.get(se.card(X.cardId));
      p && (p.xPos = X.spot.x, p.yPos = X.spot.y);
    }
    if (me) {
      we.set(me.laneId, "refused"), m(me.laneId, Xo, 3, !0);
      const p = f.get(se.caption(me.laneId));
      if (p && (p.text = me.reason, p.foregroundColor = "#b42318", !i)) {
        const k = f.get(se.column(me.laneId));
        k && (p.xPos = k.xPos + 6, p.width = k.width - 12, p.height = 30, p.vectorPath = ft(p.width, 30, 0), p.backgroundColor = "transparent");
      }
    }
    if (Tt = /* @__PURE__ */ new Set(), O && a === O) {
      const p = (x, v) => JSON.stringify(x) === JSON.stringify(v), k = (x) => {
        const v = f.get(x);
        v && (v.borderStyle = "dashed", v.borderColor = Nc, v.borderWidth = 2, Tt.add(Ae(x)));
      };
      for (const x of a.cards) p(x, o.cards.find((v) => v.id === x.id)) || k(se.card(x.id));
      for (const x of a.lanes) p(x, o.lanes.find((v) => v.id === x.id)) || k(se.lane(x.id));
    }
    for (const p of d) {
      p.options.id = Ae(p.options.id);
      for (const k of p.relationships.associations)
        k.parentId = Ae(k.parentId), k.childId = Ae(k.childId);
    }
    return d;
  }
  function _o() {
    return Q || X ? o.lanes.map((a) => o.cards.filter((d) => d.laneId === a.id).length) : void 0;
  }
  function K(a, d = {}) {
    if (D) return;
    We = d.layout ?? le, Ht = { model: a, skip: d.skip, grip: d.grip, animate: d.animate !== !1 };
    const f = di(a), m = [];
    for (const { options: p } of f) {
      const k = p.id;
      if (G.has(k)) continue;
      const x = sn.get(k);
      sn.delete(k);
      const v = x && d.animate !== !1 && !In() ? { ...p, xPos: x.x, yPos: x.y } : p, L = e.nodes.add(cc(v));
      G.set(k, L), Ce.set(k, { ...v }), L.ready && m.push(L.ready.then(() => {
        if (G.get(k) !== L) return;
        L.applyGovernance?.(), Qr(k) && L.toBack?.(!1), Le(k)?.kind === "handle" && L.svgGroup?.front?.();
        const E = wi(Ht?.model ?? a, k);
        E && L.svgGroup?.node?.setAttribute("aria-label", E);
      }).catch(() => {
      }));
    }
    const b = Ht;
    _e = Promise.all([_e, ...m]).then(() => {
      D || Ht !== b || Ea(di(b.model), b);
    }).catch((p) => console.warn("WORKSHOP: could not draw the workshop", p));
  }
  function Ea(a, d) {
    const f = new Set(a.map((b) => b.options.id)), m = e.getSelectedNodes?.() ?? [];
    e.withPolicyAuthority(() => {
      for (const [p, k] of [...G]) {
        if (f.has(p)) continue;
        for (const [v, L] of [...Ee])
          L.parentId !== p && L.childId !== p || (L.parent.relationships?.removeAssociation(v), Ee.delete(v));
        e.deselectNode?.(k), k.editor?.cancelInline?.(), G.delete(p), Ce.delete(p);
        const x = Me.get(p);
        x && (Me.delete(p), Ze.delete(x)), e.nodes.remove(p);
      }
      for (const { options: p } of a) {
        const k = p.id, x = G.get(k);
        if (!x?.svgGroup) continue;
        const v = Ce.get(k) ?? {}, L = x.editor?.isInlineEditing?.();
        (p.fontSize !== v.fontSize || p.foregroundColor !== v.foregroundColor || p.fontWeight !== v.fontWeight || p.textOpacity !== v.textOpacity || p.textYAlign !== v.textYAlign || p.textXAlign !== v.textXAlign) && (x.options.fontSize = p.fontSize, x.options.fontColor = p.foregroundColor, x.options.fontWeight = p.fontWeight, p.textOpacity !== v.textOpacity && (x.options.textOpacity = p.textOpacity ?? 1), p.textYAlign !== v.textYAlign && (x.options.textYAlign = p.textYAlign), p.textXAlign !== v.textXAlign && (x.options.textXAlign = p.textXAlign ?? "center"), x.applyTextStyle?.()), (p.width !== v.width || p.height !== v.height) && (p.vectorPath ? (x.options.width = p.width, x.options.height = p.height, x.setShape?.(x.options.shape, p.vectorPath), Qr(k) && x.toBack?.(!1)) : x.setSize?.(p.width, p.height)), p.text !== v.text && !L && x.setText?.(p.text), p.backgroundColor !== v.backgroundColor && x.setColors?.(p.backgroundColor), (p.borderColor !== v.borderColor || p.borderWidth !== v.borderWidth || p.borderStyle !== v.borderStyle) && (x.options.borderColor = p.borderColor, x.options.borderWidth = p.borderWidth, x.options.borderStyle = p.borderStyle, x.applyBorder?.());
        const E = p.xPos !== v.xPos || p.yPos !== v.yPos || Math.abs((x.options.x ?? 0) - p.xPos) > 0.5 || Math.abs((x.options.y ?? 0) - p.yPos) > 0.5;
        if (k !== (d.skip && Ae(se.card(d.skip))) && k !== (d.grip && Ae(d.grip)) && E) {
          const j = d.animate && !In() ? 180 : 0, H = m.includes(x) ? () => {
            !D && G.get(k) === x && (e.getSelectedNodes?.() ?? []).includes(x) && e.updateSelectionResizeRotate?.();
          } : void 0;
          H && j && m.length === 1 && x.resizeRotate?.disable?.(), x.position(p.xPos, p.yPos, H, void 0, j);
        }
        const q = wi(d.model, k);
        q && x.svgGroup.node.getAttribute("aria-label") !== q && x.svgGroup.node.setAttribute("aria-label", q), Tt.has(k) ? x.svgGroup.node.setAttribute("data-workshop-proposed", "") : x.svgGroup.node.removeAttribute("data-workshop-proposed"), x.svgGroup.node.toggleAttribute?.("data-workshop-focused", Ue), x.svgGroup.node.toggleAttribute?.("data-workshop-draft", $);
        const Z = Le(k);
        if (Z?.kind === "column") {
          const j = we.get(Z.key);
          j ? x.svgGroup.node.setAttribute("data-workshop-drop", j) : x.svgGroup.node.removeAttribute("data-workshop-drop");
        }
        Z?.kind === "handle" && x.svgGroup.front?.(), Ce.set(k, { ...p });
      }
      const b = /* @__PURE__ */ new Map();
      for (const p of a) for (const k of p.relationships.associations) b.set(k.id, k);
      for (const [p, k] of [...Ee])
        b.has(p) && G.get(k.parentId) === k.parent && G.get(k.childId) === k.child || (k.parent.relationships?.removeAssociation(p), Ee.delete(p));
      for (const [p, k] of b) {
        if (Ee.has(p)) continue;
        const x = G.get(k.parentId), v = G.get(k.childId);
        !x?.relationships || !v?.svgGroup || (x.relationships.addAssociation(v, An(k)), Ee.set(p, { parentId: k.parentId, childId: k.childId, parent: x, child: v }));
      }
      Aa(d.model);
    }), $t(d.model), kn = d.model, jo(), Ro(d.model), e.notifyNodeChanged?.();
  }
  let kn = null;
  function bn() {
    return !!We.narrow || We.lanesPerRow === 1;
  }
  function qo() {
    let a;
    try {
      a = kd(o, {}, i).width;
    } catch {
      a = void 0;
    }
    return { layout: We, focused: Ue, draft: $, scale: h, tagScale: w, narrow: bn(), room: a };
  }
  function ui() {
    if (I === 1) return [1, 1];
    const a = Bo(), d = Math.min(I, wr(a));
    return [d, Math.round(io(a, bn() && !$, d) * 20) / 20];
  }
  function jo() {
    if (!l || D) return;
    [h, w] = ui();
    const a = kn ?? o, d = i ? i.places(a, We) : nt(a, { layout: We }), f = i || a.lanes[0]?.station ? void 0 : d.places;
    let m = null;
    for (const k of G.values()) {
      const x = k.svgGroup?.node;
      x?.parentNode && (!m || x.compareDocumentPosition(m) & 4) && (m = x);
    }
    l.draw({
      board: a,
      scope: r,
      origin: ee,
      size: { width: d.width, height: d.height },
      ...qo(),
      places: f,
      under: m,
      maxScale: I,
      ...n.onFocusDone && { onDone: () => J(n.onFocusDone) }
    });
    const b = i ? nc(d.parts, d.width, d.height).places : void 0;
    Oo = { places: f?.map((k) => ({ ...k, ...da(a, k, wt) })) ?? b, width: d.width, height: d.height }, Kt();
  }
  function Na() {
    return (D ? [] : e.getSelectedNodes?.() ?? []).some((d) => G.get(d.id) === d);
  }
  function Kt() {
    const a = js, d = kn ?? o;
    if (!!!(a && Oo && !D && !V && !$ && !T && !O && !M && Bn !== "off" && (Bn === "always" || Ue || Na()))) {
      Lt?.remove(), Lt = null;
      return;
    }
    let m;
    try {
      m = a.controls(d, Oo, { scale: Math.min(2, h), finger: bn() });
    } catch {
      m = [];
    }
    Lt ? Lt.update(m, ee) : Lt = a.draw(e, r ?? "main", m, {
      origin: ee,
      announce: (b) => e.announce?.(b),
      onRuleEdit: (b, p) => {
        if (D || V || !n.onRuleEdit) return !1;
        const k = J(n.onRuleEdit, b, p);
        return k instanceof Promise ? k.then(Boolean, () => !1) : !!k;
      }
    });
  }
  function $a() {
    const a = e.canvas?.node, d = ui;
    if ([h, w] = d(), I === 1 || !l || !a || typeof MutationObserver > "u") return;
    let f = null;
    const m = new MutationObserver(() => {
      f && clearTimeout(f), f = setTimeout(() => {
        f = null;
        const [b, p] = d();
        D || b === h && p === w || (h = b, w = p, jo());
      }, 120);
    });
    m.observe(a, { attributes: !0, attributeFilter: ["viewBox"] }), g = () => {
      m.disconnect(), f && clearTimeout(f);
    };
  }
  let He = null;
  function fi(a) {
    const d = Le(a);
    return d ? d.kind === "card" ? d.key : i?.cardOfPart?.(o, De(a)) ?? null : null;
  }
  function hi() {
    if (A) return i?.cardOfPart?.(o, A.name) ?? null;
    if (Q) return Q.cardId;
    if (Un) return Un;
    const a = D ? [] : e.getSelectedNodes?.() ?? [];
    return a.length === 1 && G.get(a[0].id) === a[0] ? fi(a[0].id) : null;
  }
  let zo = null;
  function pi() {
    D || !c || !He || hi() !== zo && $t(He);
  }
  function $t(a) {
    if (c) {
      He = a, zo = hi();
      const d = o.lanes.map((b) => G.get(Ae(se.column(b.id)))?.svgGroup?.node).reduce((b, p) => p && (!b || b.compareDocumentPosition(p) & 4) ? p : b, null), f = e.canvas?.viewbox?.(), m = f && [f.x, f.y, f.width, f.height].every(Number.isFinite) ? { x: f.x - ee.x, y: f.y - ee.y, width: f.width, height: f.height } : null;
      c.draw(o, a === o ? null : a, {
        origin: ee,
        layout: We,
        above: d,
        view: m,
        announce: (b) => e.announce?.(b),
        focus: zo,
        boardFocused: Ue,
        picked: y,
        onPick: qa,
        gripSize: ln,
        release: F,
        earlier: W,
        answering: M,
        clamp: A?.last?.clampedReason ? { name: A.name, text: A.last.clampedReason } : Q?.outcome.kind === "candidate" && Q.outcome.said ? { name: "card-" + Q.cardId, text: Q.outcome.said } : !A && Te ? { name: Te.name, text: Te.reason } : null,
        refused: !!A?.last?.refusal || !A && !!Te,
        onUnlink: (b, p) => {
          if (V || O || Q || A || rt()) return;
          const k = o.lanes[0]?.station ? { kind: "disconnect_stations", from: { id: p }, to: { id: b } } : { kind: "unlink_tasks", card: { id: b }, waitsOn: { id: p } }, x = Ke(o, [k]);
          "refused" in x ? e.announce?.(x.refused.reason) : Jn(x.workshop, o.lanes[0]?.station ? { laneId: p } : { cardId: b });
        }
      });
    }
  }
  function at(a) {
    return { x: a.x - ee.x, y: a.y - ee.y };
  }
  function Wo(a, d) {
    const f = i?.noteDay?.(o, at(d), We);
    return typeof f == "number" && Number.isFinite(f) && (a.day = f), a;
  }
  function Do(a, d) {
    const f = i?.noteCell?.(o, at(d), We);
    return f ? a.cell = f : delete a.cell, a;
  }
  function lt(a) {
    return i ? i.places(a, We) : { ...nt(a, { layout: le }), parts: [] };
  }
  function Pa(a, d) {
    const f = i.places(a, We).parts.find((m) => m.name === d);
    return f ? { x: f.x, y: f.y, width: f.width, height: f.height } : void 0;
  }
  function Bo() {
    try {
      const a = e.getZoom?.();
      return typeof a == "number" && a > 0 ? a : 1;
    } catch {
      return 1;
    }
  }
  function Ra() {
    Fn?.(), Fn = null, ln = Vo(Bo());
    const a = e.canvas?.node;
    if (!Yn() || !a || typeof MutationObserver > "u") return;
    let d = null;
    const f = () => {
      if (d = null, D || !Yn()) return;
      if (A || Q) {
        d = setTimeout(f, 250);
        return;
      }
      const b = Vo(Bo());
      Math.abs(b - ln) < 2 || (ln = b, K(O ?? o));
    }, m = new MutationObserver(() => {
      d && clearTimeout(d), d = setTimeout(f, 200);
    });
    m.observe(a, { attributes: !0, attributeFilter: ["viewBox"] }), Fn = () => {
      m.disconnect(), d && clearTimeout(d);
    };
  }
  function Yn() {
    return !i && !!o.lanes[0]?.station && Ue && !V && !O && !rt();
  }
  function _a(a) {
    const d = Ps(a);
    if (!d || !Yn()) return null;
    const f = o;
    return (m) => {
      const b = Cc(f, m), p = Tc(f, d, d.kind === "link" && b === d.from ? null : b);
      return p.next ? { next: p.next } : { next: f, clampedReason: p.refusal, refusal: p.refusal };
    };
  }
  function qa(a) {
    if (D || Ue) return;
    const d = e.getSelectedNodes?.() ?? [];
    C = new Set(d.map((p) => p.id)), y = a, d.length && e.clearSelection?.(), He && $t(He), Gt();
    const [f, m] = a.split(">"), b = (p) => o.lanes.find((k) => k.id === p)?.label ?? p;
    e.announce?.(`Path from ${b(f)} to ${b(m)}. A map's paths stay as they are; change this board to edit them.`);
  }
  function mi(a, d) {
    if (!i) {
      const f = yd(a, { native: !0, origin: ee, rows: d, layout: le, style: wt }).nodes;
      return Yn() ? [...f, ...qs(o, ee, ln)] : f;
    }
    return i.notes(a, We, ee, wt);
  }
  function Jn(a, d, f) {
    const m = i ? i.editsBetween(o, a) : Lc(o, a);
    if (!m.length) return !1;
    const b = Ke(o, m);
    return "refused" in b ? (e.announce?.(b.refused.reason), J(n.onRefuse, { ...d, laneId: b.refused.laneId, reason: b.refused.reason }), !1) : (o = b.workshop, K(o, { skip: f }), e.announce?.(b.report.edits.map((p) => p.said).join(" ")), J(n.onChange, Be(o), { ...d, edits: m }), !0);
  }
  function wi(a, d) {
    const f = Le(d);
    if (f?.kind === "lane" || f?.kind === "caption") {
      if (f.kind === "caption" && a.lanes.some((b) => b.station)) return null;
      const m = a.lanes.find((b) => b.id === f.key);
      return m ? `${m.label}, ${vt(a, m.id)}` : null;
    }
    if (f?.kind === "card") {
      const m = a.cards.find((k) => k.id === f.key), b = m && i?.cardName?.(a, m.id);
      if (b) return b;
      const p = m && a.lanes.find((k) => k.id === m.laneId);
      return m && p ? `${m.label || "Empty card"}, in ${p.label}${i?.cardKeys ? ". " + i.cardKeys : ""}` : null;
    }
    return f?.kind === "handle" ? i ? i.label?.(a, De(d)) ?? null : Mc(a, De(d)) : null;
  }
  function Fo(a, d) {
    const f = mi(a).find((m) => m.options.id === d)?.options;
    return f ? { x: f.xPos, y: f.yPos } : null;
  }
  function Pt() {
    (Q || A) && e.cancelGovernedDrag?.("host"), Q = null, A = null, X && (X = null, J(n.onPreview, null)), ge(!1);
  }
  return {
    toCanvas(a) {
      if (D || V || rt() || M) return "This workshop is view-only here.";
      if (!o.cards.some((p) => p.id === a)) return "That card is no longer on the board.";
      const d = so(o, a);
      if (d) return d;
      X && yt(), O && (Pt(), O = null, K(o), e.refreshGovernance?.());
      const { width: f } = lt(o), m = G.get(Ae(se.card(a)))?.options, b = o.cards.find((p) => p.id === a);
      return Kn(a, dn({
        x: ee.x + f + 32,
        y: m?.y ?? ee.y,
        width: b?.asNote?.width ?? m?.width ?? 228,
        height: b?.asNote?.height ?? m?.height ?? 76
      })), null;
    },
    get value() {
      return o;
    },
    get origin() {
      return { ...ee };
    },
    get layout() {
      return { ...le };
    },
    get bounds() {
      const { width: a, height: d } = lt(o);
      return { x: ee.x, y: ee.y, width: a, height: d };
    },
    get frame() {
      const { width: a, height: d } = lt(o);
      if (!l) return { x: ee.x, y: ee.y, width: a, height: d };
      const f = gr(o, { width: a, height: d }, { ...qo(), scale: 1, tagScale: io(1, bn() && !$) });
      return { x: ee.x + f.x, y: ee.y + f.y, width: f.width, height: f.height };
    },
    frameAt(a) {
      const { width: d, height: f } = lt(o);
      if (!l) return { x: ee.x, y: ee.y, width: d, height: f };
      const m = Math.min(I, wr(a)), b = gr(o, { width: d, height: f }, { ...qo(), scale: m, tagScale: I === 1 ? 1 : Math.round(io(a, bn() && !$, m) * 20) / 20 });
      return { x: ee.x + b.x, y: ee.y + b.y, width: b.width, height: b.height };
    },
    get focused() {
      return Ue;
    },
    setRelease(a) {
      D || (F = a ?? null, Ro(kn ?? o), He && $t(He));
    },
    setFocused(a) {
      if (D) return;
      const d = Ue;
      Ue = !!a;
      for (const f of G.values()) f.svgGroup?.node?.toggleAttribute?.("data-workshop-focused", Ue);
      d !== Ue && (y && (y = null, queueMicrotask(Gt)), !i && o.lanes[0]?.station ? (Pt(), Ra(), K(O ?? o)) : He && $t(He), jo());
    },
    pulse() {
      return !D && !!l?.pulse();
    },
    get written() {
      return Object.fromEntries(te);
    },
    setControls(a) {
      D || (Bn = a === "always" || a === "selected" ? a : "off", Kt());
    },
    setLayout(a) {
      if (D) throw new Error("This workshop has been detached.");
      const d = Qi(a);
      i ? i.places(o, d) : nt(o, { layout: d }), JSON.stringify(d) !== JSON.stringify(le) && (Pt(), le = d, K(O ?? o));
    },
    whenDrawn: () => _e,
    update(a) {
      if (D) throw new Error("This workshop has been detached.");
      const d = ie(a);
      Pt(), o = d;
      const f = V;
      V = S || s(o), K(O ?? o), V !== f && e.refreshGovernance?.();
    },
    preview(a) {
      if (D) throw new Error("This workshop has been detached.");
      const d = a ? ie(a) : null;
      Pt(), O = d, Kt(), K(O ?? o), e.refreshGovernance?.();
    },
    refuse(a, d) {
      const f = o.lanes.find((m) => m.id === a);
      D || !f || (ge(!1), me = { laneId: a, reason: d, timer: setTimeout(() => ge(), 1500) }, it(), e.announce?.(`${f.label}: ${d}`));
    },
    setReadOnly(a) {
      S = !!a;
      const d = S || s(o);
      D || V === d || (Pt(), V = d, Kt(), K(O ?? o), e.refreshGovernance?.());
    },
    destroy() {
      if (!D) {
        Pt(), D = !0, On.get(e)?.delete(Mo), Fn?.(), g?.(), l?.destroy(), br.delete(Ur), Lt?.remove(), Lt = null, Te && clearTimeout(Te.timer), e.element?.removeEventListener?.("pointerdown", Yr, !0), Et && clearTimeout(Et), e.element?.ownerDocument?.removeEventListener?.("pointerup", Jr, !0), e.element?.ownerDocument?.removeEventListener?.("pointercancel", Zr, !0), wa?.();
        for (const [a, d] of st) d !== 1 && e.nodes?.one?.(a)?.setNoteOpacity?.(1, { duration: 0 });
        for (const a of st.keys()) e.nodes?.one?.(a)?.svgGroup?.node?.removeAttribute?.("data-workshop-reveal");
        st.clear(), c && e.element?.removeEventListener?.("pointerover", Kr), e.withPolicyAuthority(() => {
          for (const [a, d] of qe) e.nodes.one(d.holder.id) === d.holder && d.holder.relationships?.removeAssociation?.(a);
          for (const [a, d] of Ee) d.parent.relationships?.removeAssociation(a);
          for (const [a, d] of G)
            e.deselectNode?.(d), d.editor?.cancelInline?.(), e.nodes.one(a) === d && e.nodes.remove(a);
        }), Ee.clear(), qe.clear(), G.clear(), Ce.clear(), Ze.clear(), Me.clear(), ma(), c?.destroy(), Hn = !1, Gt(), e.notifyNodeChanged?.();
      }
    }
  };
}
function Be(e) {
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
function tr(e, t, n) {
  !e || typeof e.then != "function" || e.then((r) => {
    r === !1 && t?.();
  }, () => {
  });
}
function Ui(e) {
  const t = "card" in e ? e.card : null;
  return t && typeof t == "object" && typeof t.id == "string" ? t.id : null;
}
function Rc(e, t) {
  return e.kind === "candidate" && t.kind === "candidate" ? e.said === t.said && (e.next === t.next || JSON.stringify(e.next) === JSON.stringify(t.next)) : e.kind === t.kind && e.laneId === t.laneId && e.reason === t.reason;
}
function Qi(e) {
  const t = {};
  return e?.lanesPerRow !== void 0 && (t.lanesPerRow = e.lanesPerRow), e?.narrow && (t.narrow = !0), e?.width !== void 0 && (t.width = e.width), e?.laneWidth !== void 0 && (t.laneWidth = e.laneWidth), e?.writeCardHeight !== void 0 && (t.writeCardHeight = e.writeCardHeight), t;
}
function _c(e) {
  const t = e.nodes?.allNodes ?? [];
  if (!t.length) return { x: 40, y: 40 };
  let n = -1 / 0, r = 1 / 0;
  for (const o of t)
    n = Math.max(n, (o.options.x ?? 0) + (o.options.width ?? 0)), r = Math.min(r, o.options.y ?? 0);
  return { x: Math.round(n + 80), y: Math.round(r) };
}
function qc(e) {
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
const jc = ["launch-plan", "pipeline", "budget", "hiring-plan", "nest", "grid", "axis"];
function ue(e) {
  return jc.includes(e.kind) ? e.kind : void 0;
}
function $e(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("Expected a workshop object.");
  return e;
}
function Ye(e, t = 80) {
  if (typeof e != "string" || !e.trim() || e.trim().length > t)
    throw new Error(`Labels must contain 1 to ${t} characters.`);
  if (/[<>\u0000-\u001f]/.test(e)) throw new Error("Use plain text without markup or control characters.");
  return e.trim();
}
function zc(e) {
  if (e == null) return "";
  if (typeof e != "string") throw new Error("Labels must contain 1 to 80 characters.");
  const t = vo(e);
  if (t.length > 80) throw new Error("A card holds up to 80 characters.");
  return t;
}
function vo(e) {
  return e.replace(/[\t\n\r\f\v]/g, " ").replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim();
}
function oo(e) {
  const t = ue(e);
  return t ? Fe(t).cards[0] : Hs;
}
const xo = /^(?!\$)[^\u0000-\u001f\u007f]{1,200}$/;
function vr(e) {
  if (typeof e != "string" || !xo.test(e)) throw new Error("A line names its notes by their ids.");
  return e;
}
function zs(e) {
  return e.noteId ?? e.id;
}
function Ao(e) {
  const t = vo(String(e ?? ""));
  if (t.length <= 80) return t;
  const n = t.slice(0, 79), r = n.lastIndexOf(" ");
  return (r > 40 ? n.slice(0, r) : n).trimEnd() + "…";
}
function Ws(e) {
  const t = $e(e);
  let n;
  try {
    n = new URL(Ye(t.src, 2048));
  } catch {
    throw new Error("Use a full HTTPS address for the image.");
  }
  if (n.protocol !== "https:" || n.username || n.password || n.href.length > 2048)
    throw new Error("Use an HTTPS image address without sign-in details.");
  return { src: n.href, alt: Ye(t.alt, 240) };
}
function Qe(e) {
  if (typeof e != "string" || !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(e))
    throw new Error("IDs must be short alphanumeric slugs.");
  return e;
}
const Ds = /^(?:#[0-9a-fA-F]{3,8}|rgba?\(\s*[\d.]+%?\s*,\s*[\d.]+%?\s*,\s*[\d.]+%?\s*(?:,\s*[\d.]+%?\s*)?\)|transparent|[a-zA-Z]{3,20})$/, Wc = /^[A-Za-z0-9 ,'"_-]{1,120}$/;
function xr(e) {
  const t = $e(e), n = {}, r = (i) => {
    if (typeof i != "string" || !Ds.test(i)) throw new Error("Use a colour such as #f0f0f0 for a card.");
    return i;
  }, o = (i, s, c) => {
    if (typeof i != "number" || !Number.isFinite(i) || i < s || i > c) throw new Error("A card size is out of range.");
    return i;
  };
  if (t.backgroundColor !== void 0 && (n.backgroundColor = r(t.backgroundColor)), t.textColor !== void 0 && (n.textColor = r(t.textColor)), t.borderColor !== void 0 && (n.borderColor = r(t.borderColor)), t.fontFamily !== void 0) {
    if (typeof t.fontFamily != "string" || !Wc.test(t.fontFamily)) throw new Error("Use a plain type family for a card.");
    n.fontFamily = t.fontFamily;
  }
  return t.fontSize !== void 0 && (n.fontSize = o(t.fontSize, 6, 200)), t.borderWidth !== void 0 && (n.borderWidth = o(t.borderWidth, 0, 20)), Object.keys(n).length ? n : void 0;
}
function Bs(e) {
  const t = {};
  for (const [n, r] of Object.entries(e ?? {}))
    if (r !== void 0)
      try {
        xr({ [n]: r }) && (t[n] = r);
      } catch {
      }
  return xr(t);
}
function Ar(e) {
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
function Ki(e) {
  try {
    return !!wo({ link: e });
  } catch {
    return !1;
  }
}
function wo(e) {
  const t = $e(e), n = {};
  if (t.text !== void 0) {
    if (typeof t.text != "string") throw new Error("A card keeps the note's words as text.");
    const r = t.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
    if (r.length > 4e3) throw new Error("A card keeps up to 4000 characters of the note's words.");
    n.text = r;
  }
  if (t.image !== void 0) {
    const r = $e(t.image);
    if (!Ar(r.src)) throw new Error("A card keeps a picture by its web address only.");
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
    const r = $e(t.link), o = r.data;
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
const nn = 96, Dc = /^[A-Za-z0-9_][A-Za-z0-9_.:~>-]{0,159}$/, Bc = ["solid", "dashed", "dotted"], Fc = 1e7;
function on(e) {
  const t = $e(e);
  if (typeof t.id != "string" || !Dc.test(t.id)) throw new Error("A line needs a short id.");
  const n = { id: t.id, parentId: vr(t.parentId), childId: vr(t.childId) };
  if (n.parentId === n.childId) throw new Error("A line joins two different notes.");
  const r = (o, i, s) => {
    const c = t[o];
    if (c != null) {
      if (typeof c != "number" || !Number.isFinite(c) || c < i || c > s) throw new Error("A line's look is out of range.");
      n[o] = c;
    }
  };
  if (t.lineColor !== void 0 && t.lineColor !== null) {
    if (typeof t.lineColor != "string" || !Ds.test(t.lineColor)) throw new Error("Use a colour such as #666666 for a line.");
    n.lineColor = t.lineColor;
  }
  if (r("lineOpacity", 0, 1), r("lineWidth", 0, 40), r("lineCurviness", -10, 10), t.lineDash !== void 0 && t.lineDash !== null) {
    if (!Bc.includes(t.lineDash)) throw new Error("A line is solid, dashed or dotted.");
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
    const o = $e(t.targetPoint), i = (s) => typeof s == "number" && Number.isFinite(s) && Math.abs(s) <= Fc;
    if (!i(o.x) || !i(o.y) || Object.keys(o).some((s) => s !== "x" && s !== "y"))
      throw new Error("A free line end is a point on the canvas.");
    n.targetPoint = { x: Math.round(o.x * 100) / 100, y: Math.round(o.y * 100) / 100 };
  }
  for (const o of ["sourceAnchor", "targetAnchor"]) {
    if (o === "targetAnchor" && n.targetPoint) continue;
    const i = t[o];
    if (i == null) continue;
    const s = $e(i), c = (l) => typeof l == "number" && Number.isFinite(l) && l >= 0 && l <= 1;
    if (!c(s.x) || !c(s.y) || Object.keys(s).some((l) => l !== "x" && l !== "y")) throw new Error("A pinned line end is a spot on its note's edge.");
    n[o] = { x: s.x, y: s.y };
  }
  return n;
}
function Hc(e, t) {
  if (!Array.isArray(e)) throw new Error("A workshop's lines are a list.");
  const n = e.map(on).map((r) => Fs(r, t)).filter((r) => r.targetPoint ? t.has(r.parentId) : t.has(r.parentId) || t.has(r.childId));
  if (xt(n.map((r) => r.id), "line ID"), n.length > nn) throw new Error(`A workshop holds up to ${nn} lines.`);
  return n;
}
function Fs(e, t) {
  if (!e.targetPoint || !t.has(e.childId)) return e;
  const { targetPoint: n, ...r } = e;
  return r;
}
function xt(e, t) {
  if (new Set(e).size !== e.length) throw new Error(`Duplicate ${t}.`);
}
function zr({ lanes: e, presentationOrder: t }) {
  if (t === void 0) return e.slice();
  if (!Array.isArray(t) || t.length !== e.length || new Set(t).size !== e.length)
    throw new Error("Presentation order must include every lane exactly once.");
  return Array.from(t, (n) => {
    const r = e.find((o) => o.id === n);
    if (!r) throw new Error("Presentation order refers to an unknown lane.");
    return r;
  });
}
function Gc(e) {
  return (e.signals ?? []).map((t) => {
    const n = e.cards.some((r) => r.id === t.cardId && r.laneId === t.laneId);
    return { ...t, present: n, text: n ? t.whenPresent : t.whenAbsent };
  });
}
const en = (e) => "lane-" + e, ht = (e) => "card-" + e, go = (e) => "image-" + e;
function wu(e, t = {}) {
  const n = Gc(e), r = se.of(t.scope);
  return zr(e).map((o) => {
    const i = e.cards.filter((l) => l.laneId === o.id), s = n.filter((l) => l.laneId === o.id), c = [r.lane(o.id)];
    return o.station?.image && c.push(r.image(o.id)), { lane: o, cards: i, signals: s, nodeIds: [...c, ...i.map((l) => r.card(l.id))] };
  });
}
const Wr = 5, Hs = 24, yo = 3;
function Uc(e, t, n) {
  if (!e || typeof e != "object" || Array.isArray(e)) throw new Error("A move made anyway says who made it, when, and past which rule.");
  const r = e, o = (s, c) => typeof s == "string" && s.trim().length > 0 && s.length <= c && !/[\u0000-\u001f\u007f<>]/.test(s), i = r.was === void 0 ? void 0 : Qc(r.was);
  if (!o(r.by, 80) || !o(r.at, 40) || Number.isNaN(Date.parse(r.at)) || !o(r.sentence, 300) || typeof r.from != "string" || !t.includes(r.from) || r.from === n && !i || Object.keys(r).some((s) => !["by", "at", "sentence", "from", "was"].includes(s)))
    throw new Error("A move made anyway says who made it, when, past which rule, and the lane it came from.");
  return { by: r.by, at: r.at, sentence: r.sentence, from: r.from, ...i && { was: i } };
}
function Qc(e) {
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
  const t = $e(e);
  if (t.version !== 1) throw new Error("Unsupported workshop version.");
  if (t.kind !== void 0 && t.kind !== "release-plan" && !ue(t)) throw new Error("Unsupported workshop kind.");
  const n = t.kind === "release-plan", r = ue(t), o = r ? Fe(r) : void 0, i = { id: Qe }, s = Ye(t.title, 120), c = t.quiz !== void 0 && t.quiz !== null, l = !t.kind && Array.isArray(t.behaviour?.rules) && t.behaviour.rules.some((T) => T?.kind === "write"), h = c && Array.isArray(t.lanes) && t.lanes.some((T) => T?.station !== void 0);
  if (!Array.isArray(t.lanes) || t.lanes.length < (l ? 1 : 2) || t.lanes.length > (h ? uo.slots + 1 : Wr + (c ? 1 : 0)))
    throw new Error(c ? "A knowledge check has its tray and 1 to 5 columns." : "A workshop needs 2 to 5 lanes.");
  const w = o?.cards ?? [Hs, "A workshop supports up to 24 cards."];
  if (!Array.isArray(t.cards) || t.cards.length > w[0]) throw new Error(w[1]);
  const g = t.lanes.map((T) => {
    const u = $e(T), I = { id: Qe(u.id), label: Ye(u.label) };
    if (u.capacity !== void 0 && r && r !== "pipeline") throw new Error("Only a pipeline's stages hold a set number of cards.");
    if (u.capacity !== void 0) {
      const S = n ? 576 : 24;
      if (typeof u.capacity != "number" || !Number.isInteger(u.capacity) || u.capacity < 1 || u.capacity > S)
        throw new Error(`Lane capacity must be a whole number from 1 to ${S}.`);
      I.capacity = u.capacity;
    }
    if (o?.readLane?.(u, I, i), u.station !== void 0) {
      const S = $e(u.station), M = h ? uo.columns : yo, N = (W, _ = yo) => {
        if (typeof W != "number" || !Number.isInteger(W) || W < 0 || W >= _)
          throw new Error("Use map coordinates from 0 to " + (_ - 1) + ".");
        return W;
      };
      if (!Array.isArray(S.next) || S.next.length > 4) throw new Error("A station needs a list of onward stops.");
      const F = S.next.map(Qe);
      xt(F, "onward stop"), I.station = { column: N(S.column, M), row: N(S.row), next: F, outcome: Ye(S.outcome, 160) }, S.image !== void 0 && (I.station.image = Ws(S.image));
    }
    return I;
  }), y = g.map((T) => T.id);
  xt(y, "lane ID");
  const C = t.weigh === void 0 ? void 0 : Kc(t.weigh, y, !!(n || r || t.experience !== void 0 || g.some((T) => T.station)));
  if (r && g.some((T) => T.station)) throw new Error("A business board has no map stations.");
  if ((n || g.some((T) => T.station)) && !t.cards.length)
    throw new Error("Maps and release plans need at least one card.");
  if (g.some((T) => T.station) && t.cards.every((T) => T?.free === !0))
    throw new Error("A map needs at least one token.");
  if (g.some((T) => T.station)) {
    if (!g.every((T) => T.station)) throw new Error("Give every station on the map a position.");
    xt(g.map((T) => T.station.column + "," + T.station.row), "map position");
    for (const T of g)
      if (T.station.next.some((u) => u === T.id || !y.includes(u))) throw new Error("Connect each stop to another station on this map.");
  }
  const A = t.cards.map((T) => {
    const u = $e(T), I = { id: Qe(u.id), label: r ? Ye(u.label) : zc(u.label), laneId: Qe(u.laneId) };
    if (!y.includes(I.laneId)) throw new Error("Card refers to an unknown lane.");
    if (u.override !== void 0) {
      if (n || t.experience !== void 0) throw new Error("A release plan’s and a startup experience’s cards are never moved past a rule.");
      I.override = Uc(u.override, y, I.laneId);
    }
    if (u.allowedLaneIds !== void 0) {
      if (!Array.isArray(u.allowedLaneIds) || u.allowedLaneIds.length > g.length) throw new Error("Invalid allowed lanes.");
      if (I.allowedLaneIds = u.allowedLaneIds.map(Qe), xt(I.allowedLaneIds, "allowed lane"), !I.allowedLaneIds.includes(I.laneId) && !I.override || !I.allowedLaneIds.every((S) => y.includes(S)))
        throw new Error("Allowed lanes must exist and include the starting lane.");
    }
    if (u.look !== void 0) {
      const S = xr(u.look);
      S && (I.look = S);
    }
    if (u.asNote !== void 0) {
      const S = wo(u.asNote);
      S && (I.asNote = S);
    }
    if (u.noteId !== void 0 && u.noteId !== I.id && (I.noteId = vr(u.noteId)), u.free !== void 0) {
      if (u.free !== !0 || !g.some((S) => S.station)) throw new Error("Only a map’s cards can be free of its paths.");
      I.free = !0;
    }
    if (o?.readCard(u, I, i), !r && t.rank !== void 0 && t.rank !== null && u.order !== void 0 && (I.order = Xa(u.order)), C && u.points !== void 0 && (I.points = Yc(u.points)), n) {
      if (typeof u.points != "number" || !Number.isInteger(u.points) || u.points < 1 || u.points > 24)
        throw new Error("Give each feature 1 to 24 effort points.");
      if (I.points = u.points, u.dependsOn !== void 0) {
        if (!Array.isArray(u.dependsOn) || u.dependsOn.length > 23) throw new Error("Invalid release dependencies.");
        I.dependsOn = u.dependsOn.map(Qe), xt(I.dependsOn, "dependency");
      }
    }
    return I;
  });
  xt(A.map((T) => T.id), "card ID");
  const O = { version: 1, title: s, lanes: g, cards: A };
  if (C && (O.weigh = C), t.experience !== void 0) {
    const T = $e(t.experience);
    if (T.version !== 1 || T.kind !== "customer-interviews" && T.kind !== "experiment-budget")
      throw new Error("Unsupported workshop experience.");
    O.experience = { version: 1, kind: T.kind };
  }
  if (t.signals !== void 0) {
    if (!Array.isArray(t.signals) || t.signals.length > 24) throw new Error("A workshop supports up to 24 placement outcomes.");
    O.signals = t.signals.map((T) => {
      const u = $e(T), I = Qe(u.cardId), S = Qe(u.laneId);
      if (!A.some((M) => M.id === I) || !y.includes(S))
        throw new Error("Each placement outcome must refer to a card and lane on this board.");
      return {
        id: Qe(u.id),
        label: Ye(u.label),
        cardId: I,
        laneId: S,
        whenPresent: Ye(u.whenPresent, 160),
        whenAbsent: Ye(u.whenAbsent, 160)
      };
    }), xt(O.signals.map((T) => T.id), "placement outcome ID");
  }
  if (t.lines !== void 0 && !r) {
    const T = Hc(t.lines, new Set(A.map((u) => u.id)));
    T.length && (O.lines = T);
  }
  if (t.presentationOrder !== void 0) {
    if (!Array.isArray(t.presentationOrder)) throw new Error("Presentation order must be a list of lane IDs.");
    O.presentationOrder = zr({ lanes: g, presentationOrder: t.presentationOrder }).map((T) => T.id);
  }
  if (t.quiz !== void 0 && t.quiz !== null) {
    const T = r === "nest" && t.nest?.layout === "tree";
    if (n || r && !T || t.experience !== void 0) throw new Error("Only a board of plain columns can be a knowledge check.");
    O.quiz = Cl(t.quiz, y, A.map((u) => u.id));
  }
  if (t.rank !== void 0 && t.rank !== null) {
    if (n || r || t.experience !== void 0 || g.some((T) => T.station)) throw new Error("Only a board of plain columns can be a ranking.");
    O.rank = Va(t.rank, y, O.quiz?.tray);
  }
  if (O.quiz?.questions.some((T) => T.lanes.length < 2) && !O.rank && r !== "nest")
    throw new Error("Question " + (O.quiz.questions.findIndex((T) => T.lanes.length < 2) + 1) + " has 2 to 5 columns to answer in.");
  if (t.truth !== void 0 && t.truth !== null && (O.truth = dl(t.truth, O)), t.tally !== void 0 && t.tally !== null) {
    const T = O.rank && t.tally.as === "rank";
    O.tally = T ? ul(t.tally, A.map((u) => u.id)) : xs(t.tally, y);
  }
  const $ = qc(t.callout);
  if ($ && (O.callout = $), t.behaviour !== void 0) {
    const T = r === "nest" && t.nest && typeof t.nest == "object" ? { nest: { layout: t.nest.layout } } : {};
    O.behaviour = je().validate(t.behaviour, { ...O, ...T, kind: t.kind });
  }
  if (t.appearance !== void 0) {
    const T = za(t.appearance, Wa({ lanes: g, kind: t.kind, nest: t.nest }));
    T && (O.appearance = T);
  }
  if (O.rank?.top !== void 0) {
    const T = O.rank.lane;
    if ((O.behaviour?.rules.find((S) => S.on && S.kind === "capacity" && S.where === T)?.max ?? g.find((S) => S.id === T).capacity) !== O.rank.top) throw new Error("A top " + O.rank.top + " ranking holds " + O.rank.top + ": give its column that limit.");
  }
  if (n)
    return O.kind = "release-plan", Fa(O), O;
  if (r && o) {
    O.kind = r, o.readBoard(t, O, i);
    const T = o.validate(O);
    if (T) throw new Error(T);
    return O;
  }
  for (const T of g)
    if (mt({ cards: A.filter((u) => !u.override) }, T.id) > (T.capacity ?? 1 / 0))
      throw new Error(`Lane "${T.label}" exceeds its capacity.`);
  return O;
}
function mt(e, t) {
  return e.cards.filter((n) => n.laneId === t && !n.free).length;
}
function Kc(e, t, n) {
  if (n) throw new Error("Only a board of plain columns weighs one column against another.");
  const r = $e(e), o = (s) => {
    const c = Qe(s);
    if (!t.includes(c)) throw new Error("A board weighs two of its own columns.");
    return c;
  }, i = { for: o(r.for), against: o(r.against) };
  if (i.for === i.against) throw new Error("A board weighs two different columns against each other.");
  return i;
}
function Yc(e) {
  if (typeof e != "number" || !Number.isInteger(e) || e < 1 || e > Pn) throw new Error("A card weighs from 1 to " + Pn + ".");
  return e;
}
const Gs = 65536;
function gu(e) {
  const t = JSON.stringify(ie(e)), n = "#" + new URLSearchParams({ model: t }).toString();
  if (n.length > Gs) throw new Error("This workshop is too large to open from a link.");
  return n;
}
function yu(e) {
  if (e.length > Gs) throw new Error("This workshop is too large to open from a link.");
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
function Dr(e, t, n) {
  const r = ue(e);
  return r ? Fe(r).planMove(e, t, n) : void 0;
}
function ko(e, t) {
  if (ue(e)) return e.lanes.filter((r) => Dr(e, t.id, r.id));
  if (e.kind === "release-plan") return e.lanes.filter((r) => jn(e, t, r.id) !== null);
  const n = e.lanes.find((r) => r.id === t.laneId)?.station;
  return n && t.free ? e.lanes : n && us(e, t) ? e.lanes.filter((r) => r.id === t.laneId || mt(e, r.id) < (r.capacity ?? 1 / 0)) : e.lanes.filter((r) => r.id === t.laneId || (!n || n.next.includes(r.id)) && (!t.allowedLaneIds || t.allowedLaneIds.includes(r.id)) && mt(e, r.id) < (r.capacity ?? 1 / 0));
}
function Ir(e, t, n) {
  const r = e.cards.find((s) => s.id === t), o = Dr(e, t, n);
  if (o !== void 0) {
    if (!o) throw new Error("Move is unavailable.");
    return o;
  }
  if (r && e.kind === "release-plan") {
    const s = jn(e, r, n);
    if (!s) throw new Error("Move is unavailable.");
    return s;
  }
  if (!r || !ko(e, r).some((s) => s.id === n)) throw new Error("Move is unavailable.");
  if (r.laneId === n) return e;
  const i = { ...e, cards: e.cards.map((s) => s === r ? Io({ ...r, laneId: n }) : s) };
  return e.rank?.lane === n ? fo(i, t, 1 / 0) : e.rank?.lane === r.laneId ? el(i, t, n) : i;
}
function Jc(e, t, n) {
  if (!t.cards.find((c) => c.id === n)?.override) return t;
  const o = { ...t, cards: t.cards.map((c) => c.id === n ? Io(c) : c) };
  let i = !1;
  try {
    ie(o);
  } catch {
    i = !0;
  }
  const s = ue(e);
  return !i && s && (i = Fe(s).pastRule?.(o, n) ?? !1), !i && e.behaviour && (i = "refused" in je().check(e, o)), i ? t : o;
}
function Io(e) {
  if (!e.override) return e;
  const { override: t, ...n } = e;
  return n;
}
function Ot(e, t, n) {
  const r = Br(e, t, n);
  if (!r || r === e) return r;
  const o = Jc(e, r, t);
  return e.behaviour && "refused" in je().check(e, o) ? null : o;
}
function Zc(e) {
  return e.kind !== "release-plan" && !e.experience;
}
function ku(e, t) {
  return e.cards.some((n) => n.override) || t.cards.some((n) => n.override);
}
function Vc(e, t) {
  if (!t.override) return !1;
  const n = e.cards.find((r) => r.id === t.id)?.override;
  return !n || JSON.stringify(n) !== JSON.stringify(t.override);
}
function bu(e, t) {
  const n = e.cards.find((o) => o.id === t.id)?.override;
  if (!n || t.override) return !1;
  const r = n.was ?? {};
  return t.laneId === n.from && (r.lag === void 0 || (t.lag ?? 0) === r.lag) && (r.duration === void 0 || t.duration === r.duration) && (r.parentId === void 0 || (t.parentId ?? null) === r.parentId);
}
function vu(e, t) {
  return e.cards.some((n) => n.laneId === t && n.override !== void 0);
}
function xu(e, t, n) {
  const r = e.cards.find((o) => o.id === t);
  return !r || !e.lanes.some((o) => o.id === n) ? "That card or lane is no longer on the board." : r.laneId === n || Ot(e, t, n) || qn(e, t, n, { by: "check", at: (/* @__PURE__ */ new Date(0)).toISOString() }) ? null : ut(e, t, n) ?? "That move is not available.";
}
function Us(e) {
  return { by: String(e.by || "Someone").replace(/[\u0000-\u001f\u007f<>]/g, "").slice(0, 80) || "Someone", at: e.at };
}
function Xc(e, t, n, r) {
  return { ...Us(n), sentence: (t || "That move is not available.").slice(0, 300), from: e.laneId, ...r && { was: r } };
}
function qn(e, t, n, r) {
  const o = e.cards.find((h) => h.id === t);
  if (!o || o.laneId === n || !e.lanes.some((h) => h.id === n) || !Zc(e) || Ot(e, t, n)) return null;
  const i = ut(e, t, n) ?? "That move is not available.", s = Br(e, t, n), c = s && s !== e ? s : ue(e) ? { ...e, cards: [...e.cards.filter((h) => h.id !== t), o] } : e, l = Xc(o, i, r);
  try {
    return ie({ ...c, cards: c.cards.map((h) => h.id === t ? { ...Io(h), laneId: n, override: l } : h) });
  } catch {
    return null;
  }
}
function Au(e, t, n) {
  const r = new Map(e.cards.map((i) => [i.id, i]));
  if (!t.cards.some((i) => i.override || r.get(i.id)?.override)) return t;
  const o = t.cards.map((i) => {
    const s = r.get(i.id), c = Io(i);
    if (!s) return c;
    const l = s.laneId !== i.laneId, h = (s.lag ?? 0) !== (i.lag ?? 0) || s.duration !== i.duration || (s.parentId ?? null) !== (i.parentId ?? null);
    if (!l && !h) return s.override ? { ...c, override: s.override } : c;
    if (!i.override) return c;
    if (l && !h) {
      const A = qn(e, i.id, i.laneId, n)?.cards.find((O) => O.id === i.id)?.override;
      return A ? { ...c, override: A } : c;
    }
    const w = e.kind === "launch-plan" || e.kind === "hiring-plan", g = ue(e) === "nest" ? [{ kind: "nest_card", card: { id: i.id }, ...i.parentId ? { under: { id: i.parentId } } : { lane: { id: i.laneId } }, override: !0 }] : w ? [
      { kind: "set_task", card: { id: i.id }, lag: i.lag ?? 0, duration: i.duration ?? 1, override: !0 },
      ...l ? [{ kind: "move_card", card: { id: i.id }, lane: { id: i.laneId }, override: !0 }] : []
    ] : [];
    if (!g.length) return c;
    const y = Ke(e, g, { actor: { by: Us(n).by, via: "chat" }, now: n.at }), C = "refused" in y ? void 0 : y.workshop.cards.find((A) => A.id === i.id);
    return C?.override && C.laneId === i.laneId && (C.lag ?? 0) === (i.lag ?? 0) && C.duration === i.duration && (C.parentId ?? null) === (i.parentId ?? null) ? { ...c, override: C.override } : c;
  });
  return { ...t, cards: o };
}
const ed = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Sr(e) {
  if (!e.override) return null;
  const t = new Date(e.override.at), n = Number.isNaN(t.getTime()) ? "" : " · " + ed[t.getMonth()] + " " + t.getDate();
  return "Moved anyway by " + e.override.by + n;
}
function Br(e, t, n) {
  const r = e.cards.find((s) => s.id === t);
  if (!r || !e.lanes.some((s) => s.id === n)) return null;
  if (r.laneId === n) return e;
  if (e.kind === "release-plan") return jn(e, r, n);
  const o = Dr(e, t, n);
  if (o !== void 0) return o;
  const i = vd(e, t, n);
  return i || (n === "prototype" && Ft(e) === "customer-interviews" ? null : ko(e, r).some((s) => s.id === n) ? Ir(e, t, n) : null);
}
function Yi(e, t) {
  return e.lanes.filter((n) => Ot(e, t, n.id) !== null);
}
function ut(e, t, n) {
  const r = Br(e, t, n);
  if (r !== null) {
    const g = r === e || !e.behaviour ? null : je().check(e, r);
    return g && "refused" in g ? g.refused.sentence : null;
  }
  const o = e.cards.find((g) => g.id === t), i = e.lanes.find((g) => g.id === n);
  if (!o || !i) return "That move is not available.";
  const s = ue(e), c = s && Fe(s).refusal;
  if (c) return c(e, t, n);
  const l = `This card can't go in ${i.label}.`;
  if (o.allowedLaneIds && !o.allowedLaneIds.includes(n)) return l;
  if (e.kind === "release-plan") {
    if (i.capacity === void 0) return l;
    const g = Dt(e, n), y = { ...e, lanes: e.lanes.map((A) => A === i ? { id: i.id, label: i.label } : A) }, C = jn(y, o, n);
    return C ? `Needs ${Dt(C, n) - g} points. It already holds ${g} of ${i.capacity} points.` : l;
  }
  const h = e.lanes.find((g) => g.id === o.laneId);
  if (h?.station && !us(e, o) && !h.station.next.includes(n)) return `${i.label} can't be reached from ${h.label}.`;
  const w = mt(e, n);
  if (i.capacity !== void 0 && w >= i.capacity && !(h?.station && o.free)) {
    const g = h?.station ? i.capacity === 1 ? "token" : "tokens" : i.capacity === 1 ? "card" : "cards";
    return `It already holds ${w} of ${i.capacity} ${g}.`;
  }
  return l;
}
function nr(e) {
  return !0;
}
function td(e) {
  return !e.kind && !e.lanes.some((t) => t.station) && !Ft(e);
}
function nd(e) {
  const t = Ft(e);
  return t ? "This workshop keeps the cards it came with: " + (t === "customer-interviews" ? "its cards are its interviews." : "each card is $200 of its budget.") + " Keep the note beside it." : null;
}
function od(e) {
  const t = vo(e), n = /^(.*?)\s*(?:[·•,:;–—-]\s*)?(\d{1,2})\s*(?:pts?|points?)\.?$/i.exec(t), r = n ? Number(n[2]) : 1;
  return { label: (n ? n[1] : t).trim().slice(0, 80) || "Feature", points: Math.min(24, Math.max(1, r)) };
}
const rd = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
function rn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((r) => r.id));
  return typeof t == "string" && rd.test(t) && !n.has(t) ? t : Wn(e, "card");
}
function _t(e, t, n) {
  const r = e.lanes.find((c) => c.id === t);
  if (!r) return "That lane is no longer on the board.";
  const o = nd(e);
  if (o) return o;
  if (e.kind === "release-plan")
    return e.cards.length >= oo(e) ? `This board is at its size limit of ${oo(e)} cards. Remove a card to make room.` : (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0) ? "A note joined to other notes by lines stays a note on this board." : Zs(e, t, n) ? null : ut(Js(e, t, n), rn(e, n.id), t);
  if (ue(e)) {
    if (Array.isArray(n.lines) ? n.lines.length : n.lines !== void 0) return "A note joined to other notes by lines stays a note on this board.";
    const c = Vs(e, t, n);
    return typeof c == "string" ? c : Ji(e, c);
  }
  if (e.cards.length >= oo(e)) return `This board is at its size limit of ${oo(e)} cards. Remove a card to make room.`;
  const i = e.lanes.some((c) => c.station);
  if (i && (Array.isArray(n?.lines) ? n.lines.length : n?.lines !== void 0)) return "A note joined to other notes by lines stays a note on a map: a map’s lines are its paths.";
  const s = mt(e, t);
  if (r.capacity !== void 0 && !i && s >= r.capacity) return `It already holds ${s} of ${r.capacity} ${r.capacity === 1 ? "card" : "cards"}.`;
  if (n.lines !== void 0) {
    const c = Ks(n.lines);
    if (!c) return "A line of this note can't be joined to a card.";
    const l = new Set((e.lines ?? []).map((h) => h.id));
    if ((e.lines?.length ?? 0) + c.filter((h) => !l.has(h.id)).length > nn)
      return `A workshop holds up to ${nn} lines.`;
  }
  return Ji(e, { ...e, cards: [...e.cards, { id: rn(e, n.id), label: Ao(Fr(n) || Bt(e)), laneId: t }] });
}
function Ji(e, t) {
  if (!e.behaviour) return null;
  const n = je().check(e, t);
  return "refused" in n ? n.refused.sentence : null;
}
function Qs(e) {
  try {
    return e && typeof e == "object" ? Bs(e) : void 0;
  } catch {
    return;
  }
}
function Or(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const t = {};
  for (const [n, r] of Object.entries(e))
    try {
      wo({ [n]: r }) && (t[n] = r);
    } catch {
    }
  return Object.keys(t).length ? wo(t) : void 0;
}
function Ks(e) {
  const t = Array.isArray(e) ? e : [e], n = [];
  for (const r of t) {
    let o = null;
    try {
      o = on(r);
    } catch {
      const i = (c) => {
        const { id: l, parentId: h, childId: w, targetPoint: g } = $e(r);
        return on({ id: l, parentId: h, childId: w, ...c ? { targetPoint: g } : {} });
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
function So(e, t, n) {
  return t === n || e.parentId !== t && e.childId !== t ? e : { ...e, parentId: e.parentId === t ? n : e.parentId, childId: e.childId === t ? n : e.childId };
}
function Jt(e, t, n) {
  return e && e.map((r) => So(r, t, n));
}
function Ys(e, t) {
  const n = new Map(t.map((r) => [r.id, r]));
  return [...(e.lines ?? []).filter((r) => !n.has(r.id)), ...n.values()];
}
function Cn(e, t, n, r) {
  if (_t(e, t, n) !== null) return null;
  if (e.kind === "release-plan") return Zs(e, t, n, r);
  if (ue(e)) {
    const $ = Vs(e, t, n), T = $.cards[$.cards.length - 1], u = r === void 0 ? -1 : e.cards.findIndex((I) => I.id === r && I.laneId === t);
    return u < 0 ? $ : { ...$, cards: [...e.cards.slice(0, u), T, ...e.cards.slice(u)] };
  }
  const o = Qs(n.look), i = Fr(n), s = i || Bt(e);
  let c = Or(n.asNote);
  i || (c = { ...c, text: "" }), s.length > 80 && c?.text === void 0 && s.length <= 4e3 && (c = { ...c, text: s });
  const l = rn(e, n.id), h = l !== n.id && typeof n.id == "string" && xo.test(n.id) ? n.id : void 0, w = e.lanes.some(($) => $.station), g = e.weigh && !c?.text ? rc(s) : void 0, y = {
    id: l,
    label: Ao(g?.weight ? g.label : s),
    laneId: t,
    ...g?.weight ? { points: g.weight } : {},
    ...o ? { look: o } : {},
    ...c ? { asNote: c } : {},
    ...h ? { noteId: h } : {},
    ...w ? { free: !0 } : {}
  }, C = r === void 0 ? -1 : e.cards.findIndex(($) => $.id === r && $.laneId === t), A = C < 0 ? [...e.cards, y] : [...e.cards.slice(0, C), y, ...e.cards.slice(C)], O = n.lines === void 0 ? void 0 : Ys(e, Ks(n.lines).map(($) => So($, n.id, y.id)));
  return ie({ ...e, cards: A, ...O ? { lines: O } : {} });
}
function Js(e, t, n, r) {
  const { label: o, points: i } = od(typeof n.label == "string" ? n.label : ""), s = rn(e, n.id), c = s !== n.id && typeof n.id == "string" && xo.test(n.id) ? n.id : void 0, l = { id: s, label: o, laneId: e.lanes[e.lanes.length - 1].id, points: i, ...c ? { noteId: c } : {} }, h = r === void 0 ? -1 : e.cards.findIndex((w) => w.id === r && w.laneId === t);
  return { ...e, cards: h < 0 ? [...e.cards, l] : [...e.cards.slice(0, h), l, ...e.cards.slice(h)] };
}
function Zs(e, t, n, r) {
  const o = Js(e, t, n, r), i = rn(e, n.id), s = o.cards.find((l) => l.id === i);
  if (s.laneId === t) return ie(o);
  const c = jn(o, s, t);
  return c ? ie(c) : null;
}
function Vs(e, t, n) {
  const r = Fr(n), o = Fe(ue(e)).fromNote(e, r, Bt(e, n.under), n);
  if (typeof o == "string") return o;
  const i = Ke(e, [{
    kind: "add_card",
    lane: { id: t },
    ...o,
    ...n.under && { under: { id: n.under } },
    ...n.cell && { row: n.cell.row, col: n.cell.col }
  }]);
  if ("refused" in i) return i.refused.reason;
  const s = i.workshop.cards, c = rn(e, n.id), l = c !== n.id && typeof n.id == "string" && xo.test(n.id) ? n.id : void 0, h = Qs(n.look), w = r ? Or(n.asNote) : { ...Or(n.asNote), text: "" };
  s[s.length - 1] = {
    ...s[s.length - 1],
    id: c,
    ...l ? { noteId: l } : {},
    ...h ? { look: h } : {},
    ...w ? { asNote: w } : {}
  };
  const g = Fe(ue(e));
  return typeof n.day == "number" && Number.isFinite(n.day) && g.landNote ? g.landNote(i.workshop, c, n.day) : i.workshop;
}
function Fr(e) {
  return typeof e?.label == "string" ? vo(e.label) : "";
}
function Zi(e, t) {
  const n = t.asNote?.text;
  return n === "" && (t.label === Bt(e, t.parentId) || t.label === Bt(e)) ? "" : n !== void 0 && n !== "" && Ao(n) === t.label ? n : Cr(e, t);
}
function Xs(e, t) {
  if (e.kind === "release-plan") return t.label + `
` + t.points + " points";
  if (e.weigh && t.points !== void 0) {
    const i = Sr(t);
    return t.label + `
weight ` + t.points + (i ? `
` + i : "");
  }
  const n = ue(e), r = Sr(t), o = n ? Fe(n).cardText(e, t) : ol(e, t, t.label);
  return r ? o + `
` + r : o;
}
function Cr(e, t) {
  if (e.kind === "release-plan") return t.label + " · " + t.points + (t.points === 1 ? " point" : " points");
  if (e.weigh && t.points !== void 0) return t.label + " · weight " + t.points;
  const n = ue(e);
  return n ? Fe(n).noteText(e, t) : t.label;
}
function so(e, t) {
  const n = e.cards.find((r) => r.id === t);
  if (!n) return "That card is no longer on the board.";
  if (Ft(e)) return "This card stays on the board.";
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
function Vi(e, t, n = ea(e, t)) {
  if (so(e, t) !== null) return null;
  const r = e.cards.filter((i) => i.id !== t).map((i) => {
    if (!i.dependsOn?.includes(t)) return i;
    const s = { ...i, dependsOn: i.dependsOn.filter((c) => c !== t) };
    return s.dependsOn.length || delete s.dependsOn, s;
  }), o = e.lines?.map((i) => So(i, t, n));
  return ie({ ...e, cards: r, ...o ? { lines: o } : {} });
}
function id(e, t, n = ea(e, t)) {
  const r = new Set(e.cards.filter((s) => s.id !== t).map((s) => s.id)), o = (e.lines ?? []).filter((s) => s.parentId === t || s.childId === t).map((s) => So(s, t, n)), i = (s) => r.has(s.parentId) || r.has(s.childId);
  return { stay: o.filter(i), leave: o.filter((s) => !i(s)) };
}
function ea(e, t) {
  const n = e.cards.find((r) => r.id === t);
  return n ? zs(n) : t;
}
function or(e, t) {
  return (e.lines ?? []).filter((n) => n.parentId === t || n.childId === t);
}
function Ln(e, t) {
  if (e.kind) return sd;
  let n;
  try {
    n = on(t);
  } catch (i) {
    return i instanceof Error ? i.message : "That line can't be drawn.";
  }
  const r = new Set(e.cards.map((i) => i.id));
  return n = Fs(n, r), (n.targetPoint ? !r.has(n.parentId) : !r.has(n.parentId) && !r.has(n.childId)) ? "That card is no longer on the board." : e.lanes.some((i) => i.id === n.parentId || i.id === n.childId) ? "A line joins notes and cards, not lanes." : !(e.lines ?? []).some((i) => i.id === n.id) && (e.lines?.length ?? 0) >= nn ? `A workshop holds up to ${nn} lines.` : null;
}
const sd = "Lines join the cards of a lane workshop to notes and to each other.";
function ao(e, t) {
  return Ln(e, t) !== null ? null : ie({ ...e, lines: Ys(e, [on(t)]) });
}
function Xi(e, t) {
  return (e.lines ?? []).some((n) => n.id === t) ? ie({ ...e, lines: e.lines.filter((n) => n.id !== t) }) : e;
}
function ta(e, t, n, r = {}) {
  const o = new Set((e.lines ?? []).map((s) => s.id));
  let i = `${t}->${n}`;
  for (let s = 2; o.has(i); s++) i = `${t}->${n}~${s}`;
  return on({ showChildArrow: !0, ...r, id: i, parentId: t, childId: n });
}
function ad(e, t) {
  const n = (e.lines ?? []).filter((r) => r.parentId !== t && r.childId !== t);
  return n.length === (e.lines?.length ?? 0) ? e : { ...e, lines: n };
}
function na(e, t) {
  return oa(e, t, !1);
}
function vt(e, t) {
  return oa(e, t, !0);
}
function oa(e, t, n) {
  const r = e.lanes.find((A) => A.id === t);
  if (!r) return "";
  if (e.kind === "release-plan") {
    const A = Dt(e, t);
    return r.capacity ? A + (n ? " of " : " / ") + r.capacity + " points" : A + " points";
  }
  const o = ue(e);
  if (o) return Fe(o).caption(e, t);
  const i = xd(e, t);
  if (i) return "$" + i.amount + " · " + i.description;
  const s = rl(e, t, e.behaviour ? je().laneLimit(e, t) : r.capacity, n);
  if (s !== null) return s;
  const c = Kl(e, t, n);
  if (c !== null) return c;
  const l = e.cards.filter((A) => A.laneId === t).length, h = e.behaviour ? je().laneLimit(e, t) : r.capacity, w = mt(e, t), g = (A) => A + (A === 1 ? " card" : " cards");
  if (n) {
    const A = es(e, t) ? ", weighing " + hr(e, t) : "";
    return h !== void 0 && w !== l ? w + " of " + h + " · " + g(l - w) + A : (h !== void 0 ? l + " of " + h : g(l)) + A;
  }
  const y = h !== void 0 && w !== l ? w + " / " + h + " · +" + (l - w) : h !== void 0 ? l + " / " + h : String(l);
  if (!es(e, t)) return y;
  const C = (e.weigh.for === t ? "+" : "−") + hr(e, t);
  return h !== void 0 ? y + " · " + C : C;
}
const es = (e, t) => !!(e.weigh && (e.weigh.for === t || e.weigh.against === t));
function ld(e, t) {
  const n = e.lanes.find((o) => o.id === t);
  if (!n || n.station || ue(e) || e.kind === "release-plan") return !1;
  const r = e.behaviour ? je().laneLimit(e, t) : n.capacity;
  return r !== void 0 && mt(e, t) >= r;
}
const ze = { pitch: 244, width: 228, row: 88, height: 76, top: 98 }, tt = ["#d5e9e3", "#fbdfac", "#dedef4", "#dcebf3", "#efd7dc"];
function ra(e, t = ze, n = 28, r) {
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
function Iu() {
  return {
    version: 1,
    title: "Untitled workshop",
    lanes: [{ id: "lane-1", label: "Lane 1" }, { id: "lane-2", label: "Lane 2" }],
    cards: []
  };
}
function Wn(e, t) {
  const n = new Set([...e.lanes, ...e.cards, ...e.signals ?? []].map((o) => o.id));
  let r = 1;
  for (; n.has(t + "-" + r); ) r++;
  return t + "-" + r;
}
function ia(e) {
  const t = ie(e);
  if (t.kind || t.lanes[0].station) throw new Error("Choose a lane workshop to add lanes or cards.");
  return t;
}
function cd(e, t) {
  const n = ia(e), r = Wn(n, "lane");
  return n.lanes.push({ id: r, label: t.label, ...t.capacity === void 0 ? {} : { capacity: t.capacity } }), n.presentationOrder?.push(r), ie(n);
}
function dd(e, t, n) {
  const r = ia(e);
  return r.cards.push({
    id: Wn(r, "card"),
    label: n.label,
    laneId: t,
    ...n.allowedLaneIds === void 0 ? {} : { allowedLaneIds: n.allowedLaneIds }
  }), ie(r);
}
function Su() {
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
function ts(e, t, n) {
  const r = ie(e);
  if (r.kind || !r.lanes[0].station) throw new Error("Add branches to an interactive map.");
  const o = r.lanes.find((w) => w.id === t);
  if (!o?.station) throw new Error("Choose a station on this map.");
  if (r.lanes.length >= Wr) throw new Error("A map can have up to five stations.");
  const i = Ye(n?.label), s = Ye(n?.outcome, 160), c = Wn(r, "station");
  let l, h = 1 / 0;
  for (let w = 0; w < yo; w++)
    for (let g = 0; g < yo; g++) {
      if (r.lanes.some((C) => C.station.column === g && C.station.row === w)) continue;
      const y = Math.abs(o.station.column - g) + Math.abs(o.station.row - w);
      y < h && (h = y, l = { column: g, row: w });
    }
  if (!l) throw new Error("There is no free station position.");
  return o.station.next.push(c), r.lanes.push({ id: c, label: i, station: { ...l, next: [], outcome: s, ...n.image === void 0 ? {} : { image: Ws(n.image) } } }), r.presentationOrder?.push(c), r;
}
const Ou = {
  version: 1,
  title: "Can the last train meet the shuttle?",
  lanes: [
    { id: "platform", label: "Last train", station: { column: 0, row: 0, next: ["stairs", "lift"], outcome: "The platform closes at 23:40. Find a step-free transfer before the last shuttle leaves." } },
    { id: "stairs", label: "East stairs", station: { column: 1, row: 0, next: ["platform"], outcome: "The east doors open onto the closed platform. Follow the signs back to the lift." } },
    { id: "lift", label: "Market St lift", station: { column: 0, row: 1, next: ["shuttle"], outcome: "The lift opens on Market Street. The marked path leads to shuttle bay B." } },
    { id: "shuttle", label: "Shuttle · Bay B", station: { column: 1, row: 1, next: [], outcome: "The rider makes the connection. Run it again to try the other exit." } }
  ],
  cards: [{ id: "rider", label: "Last rider", laneId: "platform" }]
}, Mr = (e) => "caption-" + e, Xt = (e) => "column-" + e, ns = "rules-board";
function Dn(e) {
  if (!(e == null || e === "main")) {
    if (typeof e != "string" || !/^[a-z0-9]{1,12}$/.test(e)) throw new Error("A board scope is 1 to 12 lowercase letters and digits.");
    return e;
  }
}
function Cu(e, t) {
  const n = Dn(t);
  return n ? n + ":" + e : e;
}
const se = {
  lane: en,
  card: ht,
  image: go,
  caption: Mr,
  column: Xt,
  rules: ns,
  of(e) {
    const t = Dn(e), n = (r) => t ? t + ":" + r : r;
    return {
      lane: (r) => n(en(r)),
      card: (r) => n(ht(r)),
      image: (r) => n(go(r)),
      caption: (r) => n(Mr(r)),
      column: (r) => n(Xt(r)),
      rules: n(ns)
    };
  }
};
function sa(e, t) {
  if (!t) return;
  const n = (r) => t + ":" + r;
  for (const r of e) {
    r.options.id = n(r.options.id);
    for (const o of r.relationships.associations)
      o.id !== void 0 && (o.id = n(o.id)), o.parentId = n(o.parentId), o.childId = n(o.childId);
  }
}
function aa(e, t) {
  let n = 2;
  for (; t(`${e}--${n}`); ) n++;
  return `${e}--${n}`;
}
function ft(e, t, n) {
  const r = Math.max(0, Math.min(n, e / 2, t / 2)), o = e, i = t;
  return r ? `M ${r} 0 H ${o - r} Q ${o} 0 ${o} ${r} V ${i - r} Q ${o} ${i} ${o - r} ${i} H ${r} Q 0 ${i} 0 ${i - r} V ${r} Q 0 0 ${r} 0 Z` : `M 0 0 H ${o} V ${i} H 0 Z`;
}
function os(e, t) {
  const n = (r) => Math.round(parseInt(e.slice(r, r + 2), 16) * (1 - t) + 255 * t).toString(16).padStart(2, "0");
  return "#" + n(1) + n(3) + n(5);
}
function rs(e, t, n, r) {
  for (let o = t; o > 11; o--) {
    const i = Math.max(1, Math.floor(n / (o * 0.55)));
    if (e.split(`
`).reduce((c, l) => c + Math.max(1, Math.ceil(l.length / i)), 0) * o * 1.3 <= r) return o;
  }
  return Math.min(t, 11);
}
const la = 152, Tr = la + 12, ud = 12;
function fd(e, t) {
  const n = e?.lanesPerRow;
  if (n === void 0) return t;
  if (typeof n != "number" || !Number.isInteger(n) || n < 1) throw new Error("lanesPerRow must be a whole number, 1 or more.");
  return Math.min(n, t);
}
function hd(e) {
  const t = e?.laneWidth;
  if (t === void 0) return ze.pitch;
  if (typeof t != "number" || !Number.isFinite(t) || t < 160 || t > 800) throw new Error("laneWidth must be a number from 160 to 800.");
  return Math.round(t);
}
function ca(e) {
  const t = e?.writeCardHeight;
  if (t === void 0) return 0;
  if (typeof t != "number" || !Number.isFinite(t) || t < 76 || t > 600) throw new Error("writeCardHeight must be a number from 76 to 600.");
  return Math.round(t);
}
function Hr(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e.behaviour?.rules ?? []) {
    const r = n;
    r.kind === "write" && r.on && typeof r.card == "string" && t.add(r.card);
  }
  return t;
}
function pd(e, t, n, r = Hr(e)) {
  return !n || !r.size ? 0 : e.cards.some((o) => o.laneId === t && r.has(o.id)) ? Math.max(0, n - ze.height) : 0;
}
function nt(e, t = {}) {
  const n = ie(e), { row: r, top: o } = ze, i = !!n.lanes[0].station, s = i ? ze.pitch : hd(t.layout), c = i ? 0 : ca(t.layout), l = Hr(n), h = n.lanes.map((O) => n.cards.filter(($) => $.laneId === O.id).length), w = (O) => Math.max(h[O], (Array.isArray(t.rows) ? t.rows[O] : t.rows) ?? 0), g = !!n.lanes[0].station, y = n.lanes.some((O) => O.station?.image), C = fd(t.layout, n.lanes.length), A = [];
  if (g) {
    const { points: O } = ra(n, void 0, void 0, Array.isArray(t.rows) ? t.rows : void 0);
    n.lanes.forEach(($, T) => A.push({
      laneId: $.id,
      x: O[T].x,
      y: O[T].y + (y ? $.station.row * Tr : 0),
      width: s,
      height: o + ($.station.image ? Tr : 0) + Math.max(1, w(T)) * r,
      column: $.station.column,
      row: $.station.row
    }));
  } else {
    let O = 0;
    for (let $ = 0; $ < n.lanes.length; $ += C) {
      const T = n.lanes.slice($, $ + C), u = o + (Math.max(...T.map((I, S) => w($ + S))) + 1) * r + Math.max(0, ...T.map((I) => pd(n, I.id, c, l)));
      T.forEach((I, S) => A.push({ laneId: I.id, x: S * s, y: O, width: s, height: u, column: S, row: $ / C })), O += u + ud;
    }
  }
  return { places: A, width: Math.max(...A.map((O) => O.x + O.width)), height: Math.max(...A.map((O) => O.y + O.height)) };
}
function da(e, t, n = {}) {
  const r = n.captionFontSize ?? Math.max(11, (n.fontSize ?? qt.fontSize) - 1), o = na(e, t.laneId), i = (t.width ?? ze.pitch) - (ze.pitch - ze.width), s = Math.max(40, Math.ceil(o.length * r * 0.6) + 24);
  if (n.laneNames === "wrap") {
    const { label: h, counter: w } = ec(t.x, t.y, s, i, Li(r), wd(e, n, i));
    return { label: h, value: w };
  }
  const { label: c, counter: l } = Os(t.x, t.y, s, i, Li(r), Xl(e));
  return { label: c, value: l };
}
const md = ze.top - 6 - 4;
function wd(e, t, n) {
  const r = t.laneFontSize ?? (t.fontSize ?? qt.fontSize) + 2, o = n - 40 - 4 - 16, i = Math.min(3, Math.max(1, ...e.lanes.map((s) => tc(s.label, r, o))));
  return i > 1 ? Math.min(md, Math.ceil(i * r * 1.3 + 10)) : It;
}
function gd(e, t) {
  const { pitch: n, width: r, row: o, height: i, top: s } = ze, c = t.origin ?? { x: 0, y: 0 }, l = !!e.lanes[0].station, { places: h } = nt(e, t), w = t.style ?? {}, g = w.textColor ?? qt.fontColor, y = w.borderColor ?? qt.borderColor, C = w.borderWidth ?? qt.borderWidth, A = w.cornerRadius ?? 0, O = w.fontSize ?? qt.fontSize, $ = w.laneFontSize ?? O + 2, T = w.captionFontSize ?? Math.max(11, O - 1), u = l ? 0 : ca(t.layout), I = Hr(e), S = [], M = /* @__PURE__ */ new Map(), N = Object.fromEntries(Object.entries({
    backgroundColor: w.backgroundColor,
    textColor: w.textColor,
    fontFamily: w.fontFamily,
    borderColor: w.borderColor,
    borderWidth: w.borderWidth,
    cornerRadius: w.cornerRadius
  }).filter(([, _]) => _ !== void 0));
  N.backgroundColor && !N.borderColor && (N.borderColor = Is(N.backgroundColor) ?? Ti.borderColor);
  const F = (_) => {
    const B = { options: {
      shapeHint: "rectangle",
      vectorPath: ft(_.width, _.height, A),
      foregroundColor: g,
      borderColor: y,
      borderWidth: C,
      ...w.fontFamily ? { fontFamily: w.fontFamily } : {},
      ..._
    }, relationships: { associations: [] } };
    return S.push(B), B;
  };
  if (e.lanes.forEach((_, B) => {
    const te = h[B], V = c.x + te.x, D = c.y + te.y, G = _.station?.image, Ce = l ? n : te.width, Ee = l ? r : Ce - (n - r);
    F({
      id: Xt(_.id),
      text: "",
      name: _.label,
      xPos: V + 2,
      yPos: D,
      width: Ce - 4,
      height: te.height,
      vectorPath: ft(Ce - 4, te.height, A ? A + 2 : 0),
      backgroundColor: l ? "#fcf9ed" : os(tt[B % tt.length], 0.6),
      borderColor: l ? "#a8b5aa" : os(tt[B % tt.length], 0.1),
      borderWidth: 1,
      ...l ? { borderStyle: "dashed" } : {}
    });
    const Ze = l ? null : da(e, te, w), Me = Ze?.label ?? { x: V + 8 - c.x, y: D + 6 - c.y, width: Ee, height: 58 }, Q = l ? cl(e, _.id) : "", X = Ei(Q ? _.label + `
` + Q : _.label, $, Me.width - 16, Me.height - 8);
    F({
      id: en(_.id),
      text: X.text,
      name: _.label,
      xPos: c.x + Me.x,
      yPos: c.y + Me.y,
      width: Me.width,
      height: Me.height,
      backgroundColor: tt[B % tt.length],
      fontSize: X.fontSize
    });
    const Pe = l ? "" : na(e, _.id), be = T, ae = Ze?.value ?? { x: V + 8 - c.x, y: D + 68 - c.y, width: Ee, height: 22 };
    F({
      id: Mr(_.id),
      text: Pe,
      name: _.label,
      xPos: c.x + ae.x,
      yPos: c.y + ae.y,
      width: ae.width,
      height: ae.height,
      vectorPath: ft(ae.width, ae.height, l ? 0 : Math.round(ae.height / 2)),
      backgroundColor: l ? "transparent" : ld(e, _.id) ? tt[B % tt.length] : "rgba(255,255,255,0.72)",
      borderWidth: 0,
      fontSize: be
    }), G && S.push({ options: {
      id: go(_.id),
      name: G.alt,
      text: "",
      xPos: V + 8,
      yPos: D + s,
      width: r,
      height: la,
      shapeHint: "rectangle",
      image: G.src,
      borderWidth: 0
    }, relationships: { associations: [] } });
    let ot = 0;
    e.cards.filter((Re) => Re.laneId === _.id).forEach((Re, sn) => {
      const me = Xs(e, Re), Te = u > i && I.has(Re.id), Mt = l ? r - 20 : Ee, _e = l ? i - 6 : Te ? u : i, Ht = ot;
      Te && (ot += u - i);
      const le = l && !Re.free, wt = !le && !Re.look && !w.card && !w.plainCards ? { ...Ti, ...N } : w.card, we = le ? {} : { ...wt, ...Re.look }, Tt = le ? A : wt?.cornerRadius ?? A, an = le || Re.look ? void 0 : wt?.effect;
      M.set(ht(Re.id), Tt), F({
        id: ht(Re.id),
        text: me,
        name: Re.label,
        xPos: V + (l ? 18 : 8),
        yPos: D + s + (G ? Tr : 0) + sn * o + Ht,
        width: Mt,
        height: _e,
        ...Tt !== A ? { vectorPath: ft(Mt, _e, Tt) } : {},
        backgroundColor: le ? "#ffda75" : we.backgroundColor ?? w.backgroundColor ?? qt.backgroundColor,
        ...we.textColor ? { foregroundColor: we.textColor } : {},
        ...we.fontFamily ? { fontFamily: we.fontFamily } : {},
        ...we.borderColor ? { borderColor: we.borderColor } : {},
        ...we.borderWidth !== void 0 ? { borderWidth: we.borderWidth } : {},
        ...an ? { filters: { vect: an } } : {},
        // a roomy write card keeps its words off its edges, as a page has margins
        ...Te ? { textInset: { left: 0.025, right: 0.025, top: 18 / _e, bottom: 12 / _e } } : {},
        fontSize: rs(me, we.fontSize ?? O, Mt - 16, _e - 8)
      });
    });
  }), e.appearance) for (const { options: _ } of S) {
    const B = Da(e.appearance, _.id, {
      fill: _.backgroundColor,
      line: _.borderColor,
      lineWidth: _.borderWidth,
      fontSize: _.fontSize,
      height: _.height
    });
    if (B.height !== _.height && (_.vectorPath = ft(_.width, B.height, M.get(_.id) ?? w.card?.cornerRadius ?? A), B.fontSize = rs(String(_.text ?? ""), B.fontSize ?? O, _.width - 16, B.height - 8)), /^lane-/.test(_.id) && B.fontSize !== _.fontSize && B.fontSize) {
      const te = Ei(String(_.name ?? _.text ?? ""), B.fontSize, _.width - 16, _.height - 8);
      B.fontSize = te.fontSize, _.text = te.text;
    }
    Object.assign(
      _,
      { backgroundColor: B.fill, borderColor: B.line, borderWidth: B.lineWidth, fontSize: B.fontSize, height: B.height },
      B.weight && { fontWeight: B.weight },
      B.ink && { foregroundColor: B.ink }
    );
  }
  for (const { options: _ } of S) /^caption-/.test(_.id) && !String(_.text ?? "").trim() && (_.backgroundColor = "transparent");
  const W = new Map(S.map((_) => [_.options.id, _]));
  for (const _ of e.lanes)
    _.station && (W.get(Xt(_.id)).relationships.associations = _.station.next.map((B) => ({
      id: _.id + "-to-" + B,
      parentId: Xt(_.id),
      childId: Xt(B),
      lineType: "straight",
      lineColor: "#506b61",
      lineWidth: 2,
      showChildArrow: !0
    })));
  if (e.kind === "release-plan")
    for (const _ of e.cards)
      for (const B of _.dependsOn ?? []) {
        const te = ht(B), V = ht(_.id);
        W.get(te).relationships.associations.push({
          id: `dependency-${B.length}-${B}-${_.id}`,
          parentId: te,
          childId: V,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  if (sa(S, Dn(t.scope)), t.beside) {
    const _ = new Set(t.beside), B = new Set(S.map((D) => D.options.id)), te = /* @__PURE__ */ new Map();
    for (const D of [...B]) {
      if (!_.has(D)) continue;
      const G = aa(D, (Ce) => _.has(Ce) || B.has(Ce));
      B.add(G), te.set(D, G);
    }
    const V = (D) => te.get(D) ?? D;
    for (const D of S) {
      D.options.id = V(D.options.id);
      for (const G of D.relationships.associations)
        G.parentId = V(G.parentId), G.childId = V(G.childId);
    }
  }
  return { options: { name: e.title }, shareId: "", nodes: S };
}
function Mu(e, t, n = {}) {
  return e.behaviour ? je().note(e, t, n) : null;
}
function yd(e, t) {
  const n = ie(e), r = Dn(t?.scope);
  if (t?.native) return gd(n, t);
  const { width: o, row: i, height: s, top: c } = ze, l = [];
  function h(A, O, $, T, u, I) {
    l.push({ options: {
      id: A,
      text: O,
      name: O,
      xPos: $,
      yPos: T,
      width: o,
      height: u,
      shapeHint: "rectangle",
      backgroundColor: I,
      foregroundColor: "#18302d",
      fontSize: 18,
      borderColor: "#667872",
      borderWidth: 1
    }, relationships: { associations: [] } });
  }
  const { points: w } = ra(n), g = 152, y = g + 12, C = n.lanes.some((A) => A.station?.image);
  n.lanes.forEach((A, O) => {
    const $ = w[O].x, T = w[O].y + (C ? (A.station?.row ?? 0) * y : 0), u = A.station?.image, I = n.kind === "release-plan" ? A.label + `
` + (A.capacity ? Dt(n, A.id) + " / " + A.capacity + " points" : Dt(n, A.id) + " points") : A.label;
    h(en(A.id), I, $, T, c - 12, tt[O % tt.length]), u && l.push({ options: {
      id: go(A.id),
      name: u.alt,
      text: "",
      xPos: $,
      yPos: T + c,
      width: o,
      height: g,
      shapeHint: "rectangle",
      image: u.src,
      borderWidth: 0
    }, relationships: { associations: [] } }), n.cards.filter((S) => S.laneId === A.id).forEach((S, M) => h(ht(S.id), Xs(n, S), $, T + c + (u ? y : 0) + M * i, s, "#fffdf6"));
  });
  for (const A of n.lanes) {
    if (!A.station) continue;
    const O = l.find(($) => $.options.id === en(A.id));
    O.relationships.associations = A.station.next.map(($) => ({ id: A.id + "-to-" + $, parentId: O.options.id, childId: en($), lineType: "straight", lineColor: "#506b61", lineWidth: 2, showChildArrow: !0 })), O.options.text = A.label + `
` + A.station.outcome, O.options.fontSize = 13;
  }
  if (n.kind === "release-plan") {
    const A = new Map(l.map((O) => [O.options.id, O]));
    for (const O of n.cards)
      for (const $ of O.dependsOn ?? []) {
        const T = ht($), u = ht(O.id);
        A.get(T).relationships.associations.push({
          id: `dependency-${$.length}-${$}-${O.id}`,
          parentId: T,
          childId: u,
          lineType: "straight",
          lineColor: "#566a67",
          lineWidth: 2,
          showChildArrow: !0
        });
      }
  }
  return sa(l, r), { options: { name: n.title }, shareId: "", nodes: l };
}
function kd(e, t = {}, n) {
  const r = ie(e), o = t.narrow ? void 0 : t.width;
  if (ue(r)) {
    if (!n) throw new Error(`A ${r.kind} board's room needs its kit: pass kitFor('${r.kind}') from slateboxjs/boards.`);
    const { width: c, height: l } = n.places(r, o !== void 0 ? { width: o } : {});
    return { width: Math.max(c, o ?? 0), height: l };
  }
  const { width: i, height: s } = nt(r, {});
  return { width: Math.max(Wr * ze.pitch, i), height: s };
}
function bd(e, t, n = 1, r = 32) {
  let o = e.x;
  const i = t.filter((s) => [s.x, s.y, s.width, s.height].every(Number.isFinite));
  for (let s = 0; s <= i.length; s++) {
    const c = i.find((l) => o < l.x + l.width + r && o + e.width > l.x - r && e.y < l.y + l.height + r && e.y + e.height > l.y - r);
    if (!c) break;
    o = n > 0 ? c.x + c.width + r : c.x - r - e.width;
  }
  return { x: Math.round(o), y: Math.round(e.y) };
}
const Tu = {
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
}, Lr = [
  { id: "preview", who: "Jo · agency owner", quote: "“Will this email every client on my list?”", action: "Show a ten-row preview", signal: "Mara will test whether Jo can import a list without contacting a client." },
  { id: "duplicate", who: "Bea · studio manager", quote: "“I already added half these clients by hand.”", action: "Review matching clients", signal: "Imani will test whether Bea can keep the existing client and skip its duplicate." },
  { id: "undo", who: "Sam · founder", quote: "“I’d try it if I could take the whole import back.”", action: "Undo the last import", signal: "Dev will test whether Sam can restore the original list without support." }
], Gr = [
  { id: "calls", label: "Customer calls", unit: "customer calls", single: "customer call", per: 4, rate: "$50 per call" },
  { id: "newsletter", label: "Partner newsletter", unit: "placements", single: "placement", per: 1, rate: "$200 per placement" },
  { id: "pilot", label: "Concierge onboarding", unit: "assisted imports", single: "assisted import", per: 2, rate: "$100 per import" }
];
function Lu() {
  return {
    version: 1,
    experience: { version: 1, kind: "customer-interviews" },
    title: "Design partner interviews · first client import",
    lanes: [{ id: "interviews", label: "Customer interviews" }, { id: "prototype", label: "Prototype to test", capacity: 1 }],
    presentationOrder: ["prototype", "interviews"],
    cards: Lr.map(({ id: e, who: t, quote: n }) => ({ id: e, label: t + " · " + n, laneId: e === "preview" ? "prototype" : "interviews" })),
    signals: Lr.map(({ id: e, action: t, signal: n }) => ({ id: "test-" + e, label: t, cardId: e, laneId: "prototype", whenPresent: n, whenAbsent: "Still in the interview notes." }))
  };
}
function Eu() {
  return {
    version: 1,
    experience: { version: 1, kind: "experiment-budget" },
    title: "Design partner pilot · $600 launch budget",
    lanes: [{ id: "reserve", label: "Unallocated" }, ...Gr.map(({ id: e, label: t, rate: n }) => ({ id: e, label: t + " · " + n }))],
    cards: ["First", "Second", "Third"].map((e, t) => ({ id: "fund-" + t, label: e + " $200", laneId: t === 0 ? "calls" : "reserve" })),
    presentationOrder: ["calls", "newsletter", "pilot", "reserve"]
  };
}
function Ft(e) {
  if (e.experience?.version !== 1 || e.kind || e.lanes.some((r) => r.station)) return;
  const t = e.experience.kind, n = t === "customer-interviews" ? ["interviews", "prototype"] : ["reserve", ...Gr.map((r) => r.id)];
  if (!(e.lanes.length !== n.length || !e.lanes.every((r) => n.includes(r.id))) && !(t === "customer-interviews" && (!e.cards.every((r) => Lr.some((o) => o.id === r.id)) || e.cards.filter((r) => r.laneId === "prototype").length > 1)))
    return t;
}
function vd(e, t, n) {
  const r = Ft(e), o = e.cards.find((s) => s.id === t);
  if (!r || !o || o.laneId === n) return null;
  let i = e;
  if (r === "customer-interviews") {
    if (n !== "prototype") return null;
    const s = e.cards.find((c) => c.laneId === n);
    if (s) {
      if (!ko(e, s).some((c) => c.id === "interviews")) return null;
      i = Ir(e, s.id, "interviews");
    }
  }
  return ko(i, o).some((s) => s.id === n) ? Ir(i, t, n) : null;
}
function xd(e, t) {
  if (Ft(e) !== "experiment-budget") return null;
  const n = Gr.find((i) => i.id === t), r = e.cards.filter((i) => i.laneId === t).length, o = r * (n?.per ?? 0);
  return { amount: r * 200, description: n ? o + " " + (o === 1 ? n.single : n.unit) : "unallocated" };
}
export {
  Ic as CHROME_CHIPS_MAX_SCALE,
  Rn as CHROME_MAX_SCALE,
  Ti as DEFAULT_CARD_LOOK,
  qt as DEFAULT_NOTE_STYLE,
  Ac as DRAFT_TAG,
  Zl as H,
  It as L,
  tu as PLAIN_CARD_FILL,
  fs as WORKSHOP_BOARD_KINDS,
  ro as WorkshopReferenceError,
  Zd as a,
  ts as addWorkshopBranch,
  dd as addWorkshopCard,
  cd as addWorkshopLane,
  Nd as appearanceChips,
  Ed as appearanceEditsBetween,
  Wa as appearanceKeys,
  Da as appearanceLook,
  tn as appearancePalette,
  lo as appearanceQuadrants,
  Gd as applyPlacements,
  Ke as applyWorkshopEdits,
  mu as attachWorkshop,
  ko as availableLanes,
  Tn as axisAnswerCards,
  ms as axisDistance,
  zd as axisFraction,
  Dd as axisSnapValue,
  Wd as axisValueAt,
  Bd as axisValueText,
  Jd as b,
  Mu as behaviourNote,
  bt as blend,
  zi as boardBadgeShapes,
  gr as boardChromeBox,
  Sc as boardChromeLabel,
  Ns as boardChromeLayout,
  ji as boardChromeShapes,
  hu as boardChromeStyles,
  _r as boardLegend,
  is as boardPalette,
  jc as businessBoardKinds,
  ue as businessKind,
  as as c,
  ic as canHangPanel,
  Is as cardEdge,
  Gr as channels,
  bl as checkWorkshopReplacement,
  pe as chromeInk,
  wr as chromeScaleAt,
  io as chromeTagScaleAt,
  ir as contrast,
  Qa as countWord,
  mc as createBoardLayer,
  Eu as createBudgetWorkshop,
  Lu as createInterviewWorkshop,
  Iu as createLaneWorkshop,
  Su as createWorkshopMap,
  ls as d,
  yu as decodeWorkshopFragment,
  lu as describeFocusDarkroom,
  jd as describeWorkshopEdits,
  zt as e,
  gu as encodeWorkshopFragment,
  At as f,
  us as freeOfPaths,
  nu as g,
  Qd as gradeQuiz,
  $l as gradeResponse,
  Ei as h,
  Md as handoffSummary,
  iu as hangGalleryPanel,
  Ja as i,
  Tu as industrialWorkshop,
  au as initialFocusDarkroom,
  Lr as interviews,
  ds as isPipeline,
  fl as isRuleEdit,
  jl as kendallTauDistance,
  Xl as l,
  tt as laneColors,
  ws as laterQuestionTypes,
  Zt as layerInk,
  Wt as learnRuleLimits,
  jt as listed,
  Zn as listeningRoom,
  Ld as listeningRoomCaption,
  rr as luminance,
  Yd as markQuizResults,
  Pn as maxCardWeight,
  Hs as maxWorkshopCards,
  nn as maxWorkshopLines,
  Ne as mix,
  ou as moonGallery,
  Ir as moveWorkshopCard,
  qd as named,
  Wn as nextWorkshopId,
  Ou as nightTransfer,
  su as normalizeFocusDarkroom,
  Td as normalizeListeningRoom,
  ru as normalizeMoonGallery,
  Sd as normalizeOfflineHandoff,
  Za as o,
  Id as offlineHandoff,
  cl as pipelineCaption,
  uo as pipelineLimits,
  ll as pipelineSlots,
  vd as planStartupMove,
  Ka as pointing,
  Ms as printFields,
  zn as quizAnswerRule,
  Se as quizLimits,
  Oi as quizMarkLook,
  xl as quizQuestionTypes,
  Il as quizResponseTags,
  Kd as quizScoreText,
  Ud as quizStageBoard,
  nc as r,
  tl as rankArranged,
  ol as rankCardText,
  cs as rankClassOrder,
  nl as rankIndexAt,
  lr as rankLimits,
  pt as rankOrder,
  fo as rankPlace,
  el as rankRemove,
  il as rankVersus,
  Fd as readAnswerQuestions,
  za as readAppearance,
  qc as readCallout,
  $r as readPlacements,
  Cl as readQuiz,
  Hd as readQuizKey,
  ys as readQuizKeyEntry,
  Va as readRank,
  Vd as readResponse,
  bs as readResponseKeyEntry,
  cu as readRevealBody,
  xs as readTally,
  Xd as readTallyBody,
  Hl as readTallyShow,
  dl as readTruth,
  du as readWriteBody,
  gi as readableOn,
  pu as registerRuleControls,
  _d as registerRulebook,
  Pd as registerWorkshopRules,
  Dt as releaseLoad,
  $d as releasePlan,
  Vt as renderLayerShapes,
  Cd as resolveHandoff,
  Gc as resolveWorkshopSignals,
  Al as responseQuestionTypes,
  sc as revealAfters,
  Ni as revealRule,
  uu as revealRuleSentence,
  Od as reviewHandoff,
  ft as roundedBox,
  je as rulebook,
  Ga as rulebookLoaded,
  R as said,
  Ft as startupExperienceKind,
  As as tallyAnswered,
  Fl as tallyAses,
  Kl as tallyCaption,
  Ql as tallyCounts,
  Ul as tallyRule,
  eu as tallyRuleSentence,
  Bl as tallyShows,
  Er as unquoted,
  ie as validateWorkshop,
  Ba as withAppearance,
  ho as workshopBoardKind,
  Dn as workshopBoardScope,
  xd as workshopBudgetResult,
  Ot as workshopCandidate,
  Vi as workshopCardAsNote,
  so as workshopCardAsNoteRefusal,
  Ao as workshopCardLabelOf,
  id as workshopCardLines,
  Bs as workshopCardLookOf,
  Cr as workshopCardNoteText,
  Zi as workshopCardNoteWords,
  Xs as workshopCardText,
  Cs as workshopCardWeight,
  Yi as workshopDestinations,
  dr as workshopEditKinds,
  sr as workshopFinder,
  bd as workshopFreeSpot,
  Vc as workshopFreshOverride,
  xu as workshopHardLimit,
  ku as workshopHasMarks,
  Ki as workshopKeepsLink,
  Ar as workshopKeepsPicture,
  na as workshopLaneCaption,
  ld as workshopLaneFull,
  da as workshopLaneHeader,
  mt as workshopLaneHeld,
  vu as workshopLaneOverridden,
  nt as workshopLanePlaces,
  vt as workshopLaneSpoken,
  hr as workshopLaneWeight,
  ze as workshopLayout,
  oc as workshopLean,
  Ln as workshopLineRefusal,
  or as workshopLinesOf,
  sd as workshopLinesSentence,
  Bt as workshopNewCardName,
  ta as workshopNewLine,
  se as workshopNodeIds,
  Cn as workshopNoteCandidate,
  zs as workshopNoteIdOf,
  _t as workshopNoteRefusal,
  qn as workshopOverrideCandidate,
  Sr as workshopOverrideLine,
  Xc as workshopOverrideMark,
  bu as workshopOverrideUndone,
  ra as workshopPositions,
  zr as workshopPresentationLanes,
  wu as workshopPresentationScenes,
  ml as workshopReferences,
  ut as workshopRefusal,
  Jt as workshopRenamedLines,
  kd as workshopReserve,
  xi as workshopRuleSchema,
  Fe as workshopRules,
  Rd as workshopRulesLoaded,
  Cu as workshopScopedId,
  Jc as workshopShedMark,
  Au as workshopStampOverrides,
  aa as workshopStandInId,
  td as workshopTakesLines,
  nr as workshopTakesNotes,
  yd as workshopToSlate,
  rc as workshopWeightOf,
  ao as workshopWithLine,
  ad as workshopWithoutCardLines,
  Xi as workshopWithoutLine,
  fu as writeRuleSentence,
  to as writeRules,
  $i as writtenText
};
